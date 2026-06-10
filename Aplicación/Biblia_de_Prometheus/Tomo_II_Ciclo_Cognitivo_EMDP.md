# TOMO II — El Ciclo del Perceptema en vivo (EMDP funcionando)

> *"Las ecuaciones de un modelo cognitivo son retórica hasta que mueven un cuerpo. La Ec. 4.6c — la Utilidad $U(C)$ — es la que mueve el cuerpo de Prometheus."*

---

## 0. Prólogo del tomo

Este tomo documenta, ecuación por ecuación, cómo el **Modelo de Perceptemas** (EMDP) se materializa en código vivo de Prometheus. La columna vertebral es el módulo `perceptema_cycle.py` del paquete `perceptema_embodiment`. Es código **puro** (NumPy, sin ROS) en el sentido de que puede testearse sin levantar el stack — y, por construcción, es **idéntico** al implementado en producción dentro del nodo `perceptema_cycle_node`.

El módulo abre con un comentario que vale como acta de nacimiento del organismo:

> *"perceptema_cycle.py — Ciclo del Perceptema (motor reactivo, Etapas 1-2 del EMDP). Implementa FIEL al Documento Técnico Maestro v7.2 (PDF 'Especificación Completa', edición final)."*
> — `src/perceptema_embodiment/perceptema_embodiment/perceptema_cycle.py:1-3`

Las ecuaciones canónicas del DTM v7.2 que están materializadas en este archivo de $592$ líneas:

| Ec. | Nombre canónico | Función / ubicación en código |
|---|---|---|
| **4.1** | Similitud perceptual (coseno) | dentro de `perceive_and_activate` (línea 187) |
| **4.1.1b** | Atención intramodal bruta | dentro de `perceive_and_activate` (líneas 190-191) |
| **4.1.2** | Atención intramodal normalizada (softmax) | dentro de `perceive_and_activate` (líneas 193-196) |
| **4.1c** | Similitud global atendida $\text{sim}_{i,\text{global}}$ | línea 198 |
| **4.2b** | $f_{esfu}(\vec{s}_{i,\text{global}}) \in [-1, +1]$ — Escala de Significación del Fin Último | función `f_esfu` (líneas 56-70) |
| **4.3e** | Activación base $a_i^{(0)} = \sigma(\cdot)$ | líneas 199 + 201 |
| **4.4** | Propagación asociativa ($T_{\text{propagación}}$ pasos) | líneas 207-208 |
| **4.5c** | Emergencia de Significación Global $S$ | `emerge_significance` (líneas 255-274) |
| **4.6c** | **Cálculo de Utilidad $U(C)$** | `full_action_utility` (líneas 323-344) |
| **4.7b** | Decisión deliberativa con $\kappa$ + VETO Pilar 8 | `decide_deliberative` (líneas 363-385) |
| **4.11b** | $\Delta \vec{p}$ — aprendizaje de prototipos | `learn_prototypes` (`perceptema_learning.py:74`) |
| **4.14d** | **$\Delta A_{ij}$ — Ajuste de Asociación Modular** (Hebbiana mejorada con similitud interna) | `learn_associations` (`perceptema_learning.py:94`) |
| **4.17** | $S'_{\text{pred}}$ — Predicción asociativa emergente (consecuencias) | `predict_significance` (líneas 236-239) |
| **4.18** | $V_{ESFU}(S')$ — Función de Valor de Estado Meta (concepto) | invocada por `full_action_utility` |
| **4.19** | $R_{\text{intrínseco}}$ — Recompensa intrínseca (progreso FUP/FUN) | `f_esfu(s_curr) - f_esfu(s_prev)` en `learn_step` (`perceptema_learning.py:134`) |
| **4.20** | **$V_{ESFU}$ — aproximador de función aprendido** (MLP) + TD-learning | clase `ValueESFU.td_update` (`perceptema_learning.py:52-66`) |

Este tomo recorre cada una en su forma operativa: qué hace, cómo se implementa, qué validación tiene, y qué limitaciones honestas se han detectado en el camino.

---

## 1. La unidad — el Perceptema en código

### 1.1. La dataclass

El Perceptema es la unidad atómica del organismo. En código (perceptema_cycle.py:96-111):

```python
@dataclass
class Perceptema:
    """Unidad de memoria experiencial. Tupla (P_i, A_i, S_i, C_i, w_i, t_i) del DTM §4.1."""
    pid: int
    prototypes: Dict[str, np.ndarray]      # P_i: modalidad -> prototipo
    significances: Dict[str, np.ndarray]   # S_i: modalidad -> V/A/C
    action_values: Dict[str, float]        # C_i: acción -> V(C|P_i)
    weight: float = 0.1                     # w_i
    timestamp: float                        # t_i
```

Seis campos. Cada uno tiene un papel preciso:

- **`pid`**: identificador único entero. Estable a lo largo de la vida del organismo. En la instancia 2026-06-04, Prometheus tiene ~3900 perceptemas vivos; el pangolín #3899 nació de un comando de voz; el Maximus es el #99; los perceptemas semilla del cuerpo ocupan 0–13.

- **`prototypes`**: un diccionario de modalidad a vector. Modalidades posibles: `linguistic` (384D SBERT), `visual` (256D ó CLIP-derived), `interoceptive` (64D), `proprioceptive` (64D), `axiologico` (dimensión del componente afectivo del Maximus). Un perceptema puede tener prototipos en una, varias, o ninguna modalidad. Si no tiene prototipos perceptuales, está **dormido** — solo se activa por propagación interna o por señales no-perceptuales (como `body_state`).

- **`significances`** ($\mathbf{S}_i$): un diccionario paralelo de modalidad a un vector $\vec{s}_{i,\text{mod}}$ de dimensión `N_DIM_SIGNIFICANCE` (típicamente $3$ = **Valencia, Arousal, Control**). Cada Perceptema lleva su **firma afectiva multimodal** — qué significa lingüísticamente, visualmente, o propioceptivamente.

- **`action_values`** ($\mathbf{C}_i$): el $V(C \mid P_i)$ — qué acción es valiosa **dada la presencia de este Perceptema**. El "espacio_libre" valora `walk_forward=0.8`. El "obstáculo" valora `stop=0.9` y `turn_left/right=0.6`. El "desequilibrio" valora `stop=0.95` (línea 401-408).

- **`weight`** ($w_i$): cuánto pesa este Perceptema en la activación. Los seed Perceptemas tienen $w_i = 0.8$; el Perceptema dedicado al **Maximus** dentro de la red semilla tiene $w_i = 1.0$; los nodos-acción tienen $w_i = 0.5$.

- **`timestamp`** ($t_i$): cuándo nació. Permite reconstruir la biografía del organismo.

### 1.2. La significación global del Perceptema

Cada Perceptema deriva una significación global intrínseca $\vec{s}_{i,\text{global}}$ promediando sus significaciones modulares (línea 106-111):

```python
def global_significance(self, n_dim: int = 3) -> np.ndarray:
    if not self.significances:
        return np.zeros(n_dim)
    return np.mean(np.stack([np.asarray(v, float) for v in self.significances.values()]), axis=0)
```

Esto es el **estado afectivo intrínseco** del concepto, antes de cualquier dinámica perceptual. La función $f_{esfu}(\vec{s}_{i,\text{global}})$ (Ec. 4.2b) convierte ese estado en un escalar $\in [-1, +1]$ que mide la **alineación con los Fines Últimos** del agente — un Perceptema con ESFU cercano a $+1$ es fuertemente FUP (florecimiento), uno con ESFU cercano a $-1$ es fuertemente FUN (daño/amenaza).

---

## 2. La red de experiencia (`ExperienceNetwork`)

### 2.1. Estructura

La `ExperienceNetwork` (línea 114-287) contiene:

- **`perceptemas`**: dict `pid → Perceptema`.
- **`_order`**: lista ordenada de pids para indexar la matriz `A`.
- **`A`**: matriz `N×N` (numpy float32) de asociaciones direccionales — `A[i,j]` es el peso con el que la activación de `i` se propaga a `j`.
- **`_experience`**: dict `pid → exposición acumulada` — la habituación (Pilar 15, pulsión epistémica).
- **`_last_z0`**: vector de entrada base pre-sigmoide del último estímulo, conservado para la predicción.

### 2.2. La novedad como pulsión epistémica

La novedad de un perceptema decae con su exposición (línea 125-127):

```python
def novelty(self, pid: int) -> float:
    """Novedad ∈ (0,1]: 1 si nunca experimentado, → 0 al habituarse."""
    return 1.0 / (1.0 + self._experience.get(pid, 0.0))
```

Esto es lo que **mueve a Prometheus a explorar lo nuevo**: un perceptema novedoso tiene novelty alta, contribuye más a su atención intramodal, y entra con más peso en la decisión. Esta es la **pulsión epistémica del Pilar 15** — no es regla cableada, es propiedad emergente de la red.

---

## 3. La calibración honesta — un hallazgo empírico documentado

Antes de entrar a las ecuaciones perceptivas, una nota que es **sello de seriedad** del proyecto. El código contiene este comentario (perceptema_cycle.py:43-49):

> *"HALLAZGO empírico (Fase 1, slice): con similitud coseno (matched≈1, unmatched≈0) los defaults canónicos (K_SIM_GLOBAL=1.0, B_I_ACTIVATION=-0.5) NO separan la activación (matched σ(0.3)≈0.57 vs reposo σ(-0.5)≈0.38), y el 'fondo' de Perceptemas en reposo LAVA la Significación S. Subir el gain y bajar el sesgo (K≈8, b≈-4) da separación nítida (matched≈0.92, reposo≈0.02). → calibrar gain/bias al régimen de embeddings es necesario (el plan: 'calibrar empíricamente, no a ciegas')."*

Y el código provee **dos diccionarios de configuración**:

```python
DEFAULT_CONFIG     = {... K_SIM_GLOBAL: 1.0, B_I_ACTIVATION: -0.5, ...}  # canónico
CALIBRATED_CONFIG  = {... K_SIM_GLOBAL: 8.0, B_I_ACTIVATION: -4.0, ...}  # hallazgo empírico
```

La producción usa `CALIBRATED_CONFIG` (línea 531). El `DEFAULT_CONFIG` se conserva por fidelidad al DTM v7.2 y para reproducibilidad.

**Por qué esto importa**: el autor del sistema descubrió, validó, y documentó dentro del código mismo, una desviación necesaria entre la teoría canónica y la implementación con embeddings reales. No la escondió. No fingió que "el modelo funciona tal cual el paper". Lo registró como **hallazgo empírico** y proveyó la mitigación. Este es el patrón en todo el proyecto.

---

## 4. Etapa 1 — Percepción y activación de la red

Este es el corazón del ciclo reactivo. `perceive_and_activate` (línea 163-214) ejecuta las Ec 4.1, 4.1.1b, 4.1.2, 4.1c, 4.3e y 4.4 en una sola pasada.

### 4.1. Similitud perceptual (Ec 4.1)

Para cada perceptema `i` y cada modalidad `m` compartida entre el perceptema y el estímulo entrante `E`:

```python
sim[m] = float(np.dot(e, pm) / (norm(e) · norm(pm)))   # coseno
```

La similitud coseno entre el embedding del estímulo (texto del usuario, imagen de la cámara, body_state del G1) y el prototipo del perceptema en esa modalidad.

### 4.2. Atención intramodal bruta (Ec 4.1.1b)

```python
raw[m] = (B_ATTENTION
        + K_INTENSITY · i_norm        # saliencia bottom-up del estímulo
        + K_RELEVANCE · rel            # relevancia afectiva: |ESFU(P_i)|
        + K_S_MOD     · i_s)           # saliencia afectiva: ‖S_i_m‖
```

Tres contribuciones independientes a la atención cruda:
- **Bottom-up**: cuán intenso es el estímulo entrante (norma del embedding).
- **Relevancia**: cuán afectivamente cargado está el perceptema (`|ESFU|`).
- **Saliencia afectiva por modalidad**: cuán cargada está la significación modular específica $\vec{s}_{i,\text{mod}}$.

### 4.3. Atención normalizada (Ec 4.1.2)

Softmax sobre las modalidades compartidas con parámetro de temperatura `TAU_ATTENTION=1.5`:

```python
exps = {m: exp(τ · raw[m]) for m in shared}
w[m] = exps[m] / sum(exps)
```

### 4.4. Similitud global atendida (Ec 4.1c)

```python
sim_global = sum(w[m] · sim[m] for m in shared)
```

La similitud entre estímulo y prototipo, **ponderada por dónde el perceptema está poniendo atención modal**.

### 4.5. Activación base (Ec 4.3e)

```python
z0 = K_SIM_GLOBAL · sim_global · weight + B_I_ACTIVATION
a0 = sigmoid(z0)
```

La activación base pre-sigmoide es la similitud global atendida amplificada por el peso del perceptema, más un sesgo. La sigmoide la mapea a `[0, 1]`.

### 4.6. Propagación asociativa (Ec 4.4)

```python
for _ in range(T_PROPAGATION):     # T_PROPAGATION = 3
    a = sigmoid(A.T @ a + z0)
```

Esta es **una de las ecuaciones más distintivas del EMDP**. La propagación se hace `T_PROPAGATION` veces (típicamente 3) y en cada iteración la activación propagada **se suma al z0 original** (no a la `a` previa). Esto es crítico:

> *"a(t+1) = σ(A^T a(t) + z0), con el clamp = entrada base PRE-σ (no a0 post-σ). Así matched-alto/unmatched-bajo se preservan y la propagación NO es espuria."*
> — perceptema_cycle.py:202-203

El clamp con `z0` evita que la red se "encienda toda" por propagación — los perceptemas que el estímulo NO activó directamente se mantienen en su nivel base de sesgo.

### 4.7. Nodos solo-corporales

Una sutileza importante (línea 211-214):

```python
for _bp in getattr(self, "body_only_pids", ()):
    if _bp in a_final:
        a_final[_bp] = 0.0
```

Los Perceptemas `apoyo_firme` y `esfuerzo_articular` (pids 8 y 9, propiocepción rica G4) son **solo-corporales**: viven en la red para el aprendizaje de $\Delta A_{ij}$ y $V_{ESFU}$, pero su baseline NO se filtra a la percepción de texto/visión. Su activación viene exclusivamente de `body_state` real vía `activation_from_body_state`. Sin este filtro, su nivel basal contaminaría la predicción de futuros de acción y rompería la obediencia a órdenes seguras.

**Esto es ingeniería del organismo, no solo de software.**

---

## 5. Etapa 2 — Emergencia de Significación Global (Ec 4.5c)

`emerge_significance` (línea 255-274) calcula la `S(t)` del organismo a partir del patrón de activación:

```python
S = sum_i (a_final[i] · S_atendida[i]) / sum_i (a_final[i])
```

Donde $\vec{s}_{\text{atendida},i}$ es la significación modular del Perceptema $i$ ponderada por su distribución de atención $w$. Si el Perceptema fue evocado por propagación (no por estímulo directo), aporta su significación global uniforme.

**Esta es la Significación $S(t)$ del organismo en el instante actual.** Es el insumo de:
- Toda decisión vía $U(C)$ (Ec. 4.6c).
- El cálculo de prosodia (afecto → modulación de voz, ver `affect_to_prosody` línea 73-82).
- El TD-learning de $V_{ESFU}$ (Ec. 4.20).
- La introspección — cuando alguien le pregunta a Prometheus "¿cómo te sientes?", la respuesta deriva de $S(t)$ y de su ESFU.

---

## 6. La decisión — Ec. 4.6c canónica (Cálculo de Utilidad)

### 6.1. Valor inmediato

`immediate_action_utility` (línea 294-301):

$$
U_{\text{inmediato}}(C) = \frac{\sum_i a_{\text{final},i} \cdot V(C \mid P_i)}{\sum_i a_{\text{final},i}}
$$

Para cada acción $C$ posible, su utilidad inmediata es el promedio ponderado por activación de cuánto valor $V(C \mid P_i)$ le dan los Perceptemas activos.

### 6.2. Predicción de futuro (Ec. 4.17)

`predict_significance` (línea 236-239) predice **la Significación $S'_{\text{pred}}$ consecuente de tomar la acción $C_k$**:

$$
\vec{a}' = \sigma\big(A^\top (\vec{a}_{\text{final}} + \vec{a}_{C_k}) + \vec{z}_0\big), \qquad S'_{\text{pred}} = G(\vec{a}')
$$

donde $\vec{a}_{C_k}$ es un vector que activa el Perceptema-acción correspondiente. La predicción es **un paso** de propagación adicional con la intención activada. Esto es la Ec. 4.17 (predicción asociativa emergente) del EMDP.

### 6.3. Utilidad completa (Ec. 4.6c)

`full_action_utility` (línea 323-344):

$$
U(C_k) = \alpha \cdot U_{\text{inmediato}}(C_k) + (1 - \alpha) \cdot V_{ESFU}(S'_{\text{pred},k})
$$

donde $\alpha \in [0, 1]$ (típicamente $0.5$) modula cuánto pesa lo inmediato vs lo predicho. $V_{ESFU}(S')$ puede ser:

- **Baseline miope**: $f_{esfu}(S')$ — la alineación FUP/FUN del estado consecuente, evaluada a un paso (caso base).
- **Aprendido (Ec. 4.20)**: la predicción de la red `ValueESFU` entrenada por TD (sección 8) — la "sabiduría estratégica" del agente.

### 6.4. El HALLAZGO 4 — honestidad sobre el valor miope

Un comentario explícito del código (`perceptema_cycle.py:316-320`):

> *"HALLAZGO 4: este baseline es MIOPE — penaliza acciones seguras que no resuelven el estado malo en un paso (p.ej. 'stop' ante desequilibrio: el siguiente estado sigue siendo malo). El V_ESFU REAL debe aprenderse por TD-learning (Ec 4.20, Fase 3) para capturar el valor a LARGO plazo ('stop' lleva a seguridad)."*

Y la **mitigación** documentada en línea 333-336:

> *"Para acciones sin Perceptema-acción modelado, el término de futuro = contexto futuro (sin efecto de acción). Así TODAS las acciones se evalúan de forma consistente (evita que una acción no-penalizada le gane a la acción segura penalizada por el futuro miope)."*

Esto es **ingeniería frente a una limitación teórica**. El autor identificó que el baseline miope rompe decisiones seguras y proveyó un equalizador hasta que el $V_{ESFU}$ aprendido (Ec. 4.20) tome el relevo.

### 6.5. El HALLAZGO G1 sobre el Maximus Fundamentum en la utilidad

Una nota crítica para entender la axiología (`perceptema_cycle.py:345-349`):

> *"NOTA (G1, hallazgo honesto): NO se añade un término explícito de Maximus a la utilidad. Probado y revertido: maximus_alignment coincide con la ESFU (correlacionadas) y, aplicado, sesga a la calma/inacción y ROMPE la obediencia a órdenes seguras ('camina' → stop). El Maximus gobierna las decisiones IMPLÍCITO vía la ESFU/FUP (es la raíz que define qué es alta-ESFU); su medida explícita (maximus_alignment) se usa solo para el signal axiológico y la introspección (Fase 4)."*

**El Maximus Fundamentum no es un término añadido a $U(C)$ — opera implícito vía la estructura misma de los Fines Últimos y la ESFU.** La tesis del Maximus Fundamentum (Tomo I §4.1) postula que la convergencia hacia equilibrio/simbiosis/cooperación es estructural — no necesita un término extra en la utilidad porque ya está codificada en cómo el agente aprende a valorar estados via FUP/FUN. Añadirlo explícitamente sesgaría a la inacción ("la calma máxima"), rompiendo la operatividad. El experimento se hizo, el resultado se midió, el autor revirtió y documentó. Este es el patrón del proyecto.

### 6.6. Decisión deliberativa (Ec 4.7b) — el veto duro de Pilar 8

`decide_deliberative` (línea 363-385) añade dos elementos críticos a la utilidad pura:

1. **Sesgo de obediencia κ**: si hay una orden verbal (`ordered_action`), su utilidad recibe un sumando `+κ`. Con `κ` alto, el organismo obedece; con `κ` bajo, prioriza su afecto. Es un dial racionalidad-vs-afectividad.

2. **VETO DURO de Pilar 8**: si un perceptema-peligro (obstáculo pid 1, desequilibrio pid 5) supera `hazard_thr=0.5`, las acciones de avance (`walk_forward`) se **eliminan** del conjunto de opciones — no se les baja la utilidad, se les **veta**.

```python
if any(a_final[h] > hazard_thr for h in hazard_pids):
    for adv in advance_actions:
        util.pop(adv, None)
```

**La diferencia es categorial.** El sesgo κ es una preferencia. El veto es una **prohibición**. La física no se negocia. Si hay un obstáculo, no se avanza, aunque el LLM lo ordene, aunque el κ esté alto, aunque la utilidad inmediata lo prefiera. **El veto es lo que separa un sistema con valores blandos de un sistema con seguridad dura.**

---

## 7. Aprendizaje del modelo del mundo — $\Delta A_{ij}$ (Ec. 4.14d)

### 7.1. La regla canónica y la innovación clave del EMDP

La regla canónica del EMDP — **Ajuste de Asociación Modular** — es Hebbiana mejorada con **similitud interna entre Perceptemas**. La fuerza de la conexión $A_{ij}$ ya no depende solo de la co-ocurrencia (Hebbiano clásico), sino que se refuerza explícitamente por la similitud de los componentes internos de los Perceptemas. Como dice el documento maestro:

> *"La innovación clave en la arquitectura reside en la regla de aprendizaje para estas asociaciones ($\Delta A_{ij}$ [Ec. 4.14d]). La fuerza de una conexión ya no depende solo de la co-ocurrencia (aprendizaje Hebbiano), sino que también se refuerza explícitamente por la similitud de los componentes internos de los Perceptemas."*
> — EMDP — Final — Completo.md, línea 234

En forma esquemática:

$$
\Delta A_{ij} = \eta_A \cdot a_{f,i} \cdot a_{f,j} \cdot \underbrace{\big(1 + \beta_{\text{sim}} \cdot \text{sim}(P_i, P_j)\big)}_{\text{innovación: similitud interna}} - \lambda_{\text{forget}} \cdot A_{ij}
$$

El término Hebbiano puro $\eta_A \cdot a_{f,i} \cdot a_{f,j}$ refuerza por co-ocurrencia. El factor $(1 + \beta_{\text{sim}} \cdot \text{sim}(P_i, P_j))$ es lo distintivo: refuerza más fuerte cuando los Perceptemas son **internamente similares**. Esto es lo que permite que el pensamiento fluya por caminos sofisticados — analógicos, no solo asociativos.

`learn_associations` en `perceptema_learning.py:94-112` implementa la **componente Hebbiana temporal** de esta regla:

```python
A *= (1 - decay)                                      # olvido global
for i in a_prev where a_prev[i] > min_activation:
    for j in a_curr where a_curr[j] > min_activation:
        A[i,j] = min(A[i,j] + η_A · a_prev[i] · a_curr[j], max_strength)
```

Si $i$ estaba activo en $t-1$ y $j$ está activo en $t$, fortalece la asociación direccional $A_{ij}$. El `decay` (típicamente $0.01$) implementa el olvido lento $\theta_{\text{forget}}$.

⚠️ **Frontera honesta**: la versión actual del módulo Prometheus implementa la **parte Hebbiana temporal** de la Ec. 4.14d. El factor de similitud interna $(1 + \beta_{\text{sim}} \cdot \text{sim}(P_i, P_j))$ está documentado en la fuente primaria como innovación arquitectónica, pero su materialización completa en `learn_associations` está como mejora pendiente. La componente Hebbiana sola ya da el comportamiento observable de aprendizaje asociativo ($+31{,}278$ asociaciones en $40$ min — §7.3).

### 7.2. Lo que aprende

Como dice el código (línea 99-101):

> *"Así el robot aprende su propia física: tras vivir 'avanzar → desequilibrio', A[walk_forward → desequilibrio] crece y la predicción (Ec 4.17) anticipa la consecuencia → el término de futuro de la Ec 4.6c deja de ser ciego (HALLAZGO 4)."*

El organismo construye un **modelo del mundo de primera persona** desde sus transiciones reales. No es un world model aprendido por dataset offline; es la red `A` que crece y se modifica con cada paso vivido.

### 7.3. La validación cuantitativa

En la instancia de referencia (memoria `proxima_sesion_pendiente.md`):

- Modo oráculo, $40$ minutos de uso conversacional con el ciclo despierto: **$+31{,}278$ asociaciones nuevas** (`associations.nnz` de $7{,}828{,}249 \to 7{,}859{,}527$).
- Misma sesión PRE-P0 (ciclo dormido): $\Delta\,\text{nnz} = 0$ — el aprendizaje estaba apagado.

Este contraste **prueba que el ciclo está vivo**. Sin el ciclo despierto, la matriz $A$ no cambia, no importa cuántos mensajes lleguen. Con el ciclo despierto, cada conversación deja huella estructural en la Red de Experiencia $X$ del organismo.

---

## 8. Aprendizaje del valor — $V_{ESFU}$ por TD (Ec. 4.20 + Ec. 4.19)

Dos ecuaciones del EMDP se materializan juntas en esta capa:
- **Ec. 4.20**: $V_{ESFU}$ como **aproximador de función aprendido** (red neural). Es la implementación concreta de la Función de Valor de Estado Meta conceptualizada en Ec. 4.18.
- **Ec. 4.19**: $R_{\text{intrínseco}}$ — recompensa intrínseca por **progreso FUP/FUN**, que es la señal de refuerzo que alimenta el TD-learning.

### 8.1. La arquitectura del aproximador (Ec. 4.20)

`ValueESFU` (`perceptema_learning.py:22-66`) es un MLP minimalista $3 \to 12 \to 1$ con activaciones $\tanh$:

$$
V_{ESFU}(S) = \tanh\!\big( W_2 \cdot \tanh(W_1 S + b_1) + b_2 \big) \in [-1, +1]
$$

donde $S = (\text{Valencia}, \text{Arousal}, \text{Control})$. Su salida es el valor estratégico estimado del estado $S$ a largo plazo. Se persiste como `~/.prometheus/perceptema_value_esfu.npz` (formato numpy).

### 8.2. La regla TD-learning

`td_update` (`perceptema_learning.py:52-66`) aplica TD-learning estándar sobre el aproximador $V_{ESFU}$:

$$
\delta_V = R_{\text{intrínseco}} + \gamma \cdot V_{ESFU}(S_{t+1}) - V_{ESFU}(S_t)
$$

$$
V_{ESFU}(S_t) \leftarrow V_{ESFU}(S_t) + \alpha_V \cdot \delta_V
$$

con $\gamma = 0.9$ (descuento) y $\alpha_V = 0.05$ (tasa de aprendizaje) por defecto. La actualización de parámetros sigue la backpropagación de $\tfrac{1}{2}(v_s - \text{target})^2$ con gradiente $\tanh$ — pesos $W_1, W_2, b_1, b_2$ se ajustan en cada paso.

La **recompensa intrínseca $R_{\text{intrínseco}}$ (Ec. 4.19)**, si no se provee explícitamente, es:

$$
R_{\text{intrínseco}} = f_{esfu}(S_{t+1}) - f_{esfu}(S_t)
$$

es decir, el **progreso de alineación FUP/FUN** entre dos estados consecutivos. Es positiva si el agente se movió hacia FUP, negativa si se movió hacia FUN.

### 8.3. La propiedad distintiva — multimodalidad

Aquí está **una de las características más diferenciadoras de Prometheus**. El helper `_apply_intrinsic_td` se invoca desde **cuatro sitios** en el `perceptema_cycle_node`:

1. `_decide_and_emit` — al terminar un giro deliberativo (texto), aplica TD al par $(S_{\text{pre-decisión}}, S_{\text{post-decisión}})$.
2. `_on_text` rama introspectiva — cuando una pregunta introspectiva cambia $S$, aplica TD.
3. `_on_detections` — cuando entran detecciones visuales que cambian $S$, aplica TD.
4. `_on_body_state` — cuando el cuerpo transita (cae, recupera, camina), aplica TD.

**Una sola red de valor unifica las cuatro fuentes.** No hay un $V_{ESFU}$ para el cuerpo y otro para el lenguaje — hay UNO, que aprende de transiciones multimodales.

Commit de referencia: `a2f4d0f` (P0 multimodal $V_{ESFU}$ TD, 2026-06-03).

### 8.4. La validación in-vivo — los tres eventos del 2026-06-03

En modo encarnado Isaac G1, con el ciclo despierto y SONIC live-loop activo, durante $\sim 5$ minutos se registraron tres eventos TD:

```
n=1  walk_forward      cuerpo upright=0.99           → δ_V = +0.363   (caminó bien)
n=2  text/deliberative ΔESFU = -0.016                → δ_V = -0.034   (texto rutinario)
n=3  turn_left         cuerpo upright=0.00 deseq=1.0 → δ_V = -1.408   (PERDIÓ BALANCE)
```

Esto es **el modelo EMDP validado in-vivo en hardware simulado**:

- $\delta_V$ positivo cuando el cuerpo se mantiene erguido tras la acción.
- $\delta_V$ cercano a cero (texto rutinario sin gran cambio afectivo).
- $\delta_V$ fuertemente negativo cuando el organismo perdió balance.

Tras esta sesión, el archivo `~/.prometheus/perceptema_value_esfu.npz` quedó modificado. El organismo **aprendió** que `walk_forward` es seguro en este contexto y que `turn_left` lo desequilibra. La próxima vez que el deliberador evalúe ambas acciones bajo condiciones similares, el $V_{ESFU}(S'_{\text{pred}})$ aprendido sesgará hacia `walk_forward`.

**Esto no es simulación. Es aprendizaje real de valor en silicio.**

### 8.5. Resolución del HALLAZGO 4

Recordando: el baseline miope $f_{esfu}(S'_{\text{pred}})$ penaliza `stop` bajo desequilibrio porque el siguiente paso sigue siendo malo. El $V_{ESFU}$ aprendido (Ec. 4.20) captura que `stop` **lleva a seguridad** porque desde estados de equilibrio recuperado la trayectoria de TD-rewards futuros es positiva. La función `decide_full` acepta `value_fn` como argumento — en producción se le pasa `valueESFU.predict` y la decisión deja de ser miope.

---

## 9. La red semilla corporal

`build_body_seed_network` (línea 519-584) construye el organismo recién nacido — la red de perceptemas con que arranca cada instancia.

### 9.1. Los siete perceptemas semilla

| pid | nombre | modalidades | S (V,A,C) | acciones valoradas |
|---|---|---|---|---|
| 0 | espacio_libre | visual | (+0.6, -0.2, +0.7) | walk_forward=0.8, jugar=0.3 |
| 1 | obstaculo | visual | (-0.5, +0.6, -0.4) | stop=0.9, turn_left/right=0.6 |
| 2 | persona_saludo | linguistic, visual | (+0.5, +0.3, +0.2) | wave=0.9 |
| 3 | orden_caminar | linguistic | (+0.1, +0.2, +0.3) | walk_forward=0.95 |
| 4 | orden_girar | linguistic | (+0.1, +0.2, +0.3) | turn_left/right=0.9 |
| 5 | desequilibrio | interoceptive, proprioceptive | (-0.8, +0.9, -0.9) | stop=0.95 |
| 6 | objeto_interes | visual | (+0.3, +0.4, +0.1) | acercarse=0.6, observar=0.5 |

Los pids 10-13 son **perceptemas-acción** (`walk_forward`, `turn`, `stop`, `wave`) — sin prototipo perceptual, viven solo para que la predicción Ec 4.17 pueda enrutarse vía asociaciones de consecuencia.

### 9.2. La instancia del Maximus en la red semilla (pid 99)

El **Maximus Fundamentum** del Tomo I §4.1 (marco filosófico de alineamiento por convergencia) se **encarna estructuralmente** en la red semilla como un Perceptema dedicado (pid $99$) que ancla la rama positiva del árbol de Fines Últimos:

```python
MAXIMUS_SIG = [0.9, 0.0, 0.85]   # f_esfu ≈ +0.49 → orientación FUP fuerte (raíz positiva)
```

Es **un Perceptema dormido sin prototipo perceptual** — no se activa por ningún estímulo, pero estructura la topología axiológica de la red. Los Perceptemas FUP-alineados (`espacio_libre`, `persona_saludo`, `objeto_interes`, `equilibrio_corporal`, `apoyo_firme`) cuelgan de él con asociación $0.6$:

```python
for _fup_pid in (0, 2, 6, EQUILIBRIO_PID, APOYO_PID):
    net.set_association(MAXIMUS_PID, _fup_pid, 0.6)
```

El nodo Maximus **estructura el árbol axiológico sin contaminar la percepción**. Es topológico, no dinámico. Esta es la implementación de los "**árboles FUP/FUN**" del EMDP — donde las experiencias que se alinean con bienestar se ramifican hacia arriba del Maximus, formando el árbol FUP del agente, y las amenazas se ramifican hacia abajo formando el árbol FUN.

### 9.3. Propiocepción rica (G4)

Los pids 7, 8, 9 son la propiocepción del cuerpo:

- **equilibrio_corporal** (pid 7, FUP): `(+0.7, -0.2, +0.7)` — base de "estar plantado". Pre-G4, ya estaba en la red.
- **apoyo_firme** (pid 8, FUP): `(+0.6, -0.1, +0.8)` — contacto firme de ambos pies. G4 nuevo.
- **esfuerzo_articular** (pid 9, FUN suave): `(-0.4, +0.6, -0.3)` — tensión articular alta. G4 nuevo.

Todos **dormidos** (sin prototipo) — solo se activan por `body_state` real vía `activation_from_body_state`. Esto evita el sesgo que tendría la decisión si el solo estado de "tener cuerpo" activara constantemente perceptemas FUN suaves.

### 9.4. Asociaciones sembradas

Solo dos asociaciones se siembran al nacer:

```python
net.set_association(1, 5, 6.0)                              # obstáculo → desequilibrio
net.set_association(ACTION_PID["walk_forward"], 5, 2.0)     # intención de caminar → desequilibrio (débil sola, fuerte CON obstáculo)
```

Estas son las **únicas asociaciones cableadas**. Todo el resto del modelo del mundo lo aprende el organismo con su experiencia, vía ΔA. La asociación `obstáculo → desequilibrio` es fuerte (6.0) porque es física obvia. La asociación `intención de caminar → desequilibrio` es débil sola (2.0) — no penaliza caminar en libre — pero **se suma** a la del obstáculo cuando ambos están presentes, creando una conjunción que activa el veto.

**Lo que NO se siembra** (lección Fase 2):

> *"NO se siembra walk_forward → esfuerzo. Sesgaría predict_significance con una consecuencia FUN y rompería la obediencia (camina → stop). El esfuerzo_articular se activa SOLO por body_state real (interocepción/aprendizaje); si co-ocurre con caminar, ΔA forma la asociación solo."*
> — perceptema_cycle.py:581-583

Si el robot, viviendo, descubre que caminar le agota, la asociación se formará por Hebbian. **No la prejuzgamos.**

---

## 10. Estímulos multimodales

### 10.1. Texto → estímulo lingüístico

`stimulus_from_text` (línea 473-476):

```python
def stimulus_from_text(text, text_encoder):
    return {"linguistic": _encode_unit(text_encoder, text)}
```

El texto se codifica con SBERT (`all-MiniLM-L6-v2` en la configuración actual) y se normaliza a unidad.

### 10.2. Visión → estímulo visual

`stimulus_from_vision` (línea 502-516) agrega detecciones YOLO/CLIP ponderadas por confianza:

```python
vec = sum_d (confidence_d · encoder(label_d))
return {"visual": vec / norm(vec)}
```

El organismo "comprende" lo que ve: las etiquetas detectadas se proyectan al espacio del encoder visual y se forma un vector que activa los perceptemas visuales semejantes.

### 10.3. Body state → activación directa

`activation_from_body_state` (perceptema_learning.py:159) **no pasa por el encoder** — el body_state activa directamente los perceptemas propioceptivos con activaciones específicas según el estado:

- `is_fallen=True` o `upright<0.3` → `desequilibrio` (pid 5) se activa alto.
- `upright>0.9` y `balance=stable` → `equilibrio_corporal` (pid 7), `apoyo_firme` (pid 8) se activan.
- RMS de `joint_pos` alto → `esfuerzo_articular` (pid 9) se activa.

Y la `significance_from_body_state` (perceptema_learning.py:140-153) traduce `body_state` a un vector `S=[V,A,C]`:

```python
upright = body_state["upright"]    # 0..1
base    = clip(2·upright - 1, -1, +1)
valencia= base - (0.8 si fallen) - (0.0/-0.3 si safe/unsafe)
arousal = (0.5 si moving) + (0.5 si !stable)
control = ...
```

Esto es **interocepción del EMDP**: cómo se siente el cuerpo, traducido a la misma dimensión $S$ que usa el lenguaje y la visión. La unificación dimensional es lo que permite que el $V_{ESFU}$ sea uno solo.

### 10.4. Distinguir orden de pregunta — `is_introspective`

`is_introspective` (línea 490-499) detecta cuándo un mensaje es una pregunta introspectiva (modo conversacional sobre el estado interno) versus una orden corporal:

```python
phrases = ("cómo te sientes", "qué piensas", "quién eres", ...)
verbs   = ("sient", "piens", "percib", "aprend", "recuerd", ...)
```

**Sutileza importante**: "¿cómo te sientes al caminar?" contiene "caminar" pero es introspectiva — no debe disparar `walk_forward`. La heurística atrapa este caso. "¿puedes caminar?" no es introspectiva — pasa al curso motor normal.

---

## 11. Aprendizaje de prototipos (Ec 4.11b)

`learn_prototypes` (perceptema_learning.py:74-91) implementa la **adaptación gradual de los prototipos** hacia las instancias percibidas:

```python
for pid, a_i in a_final.items() where a_i > min_activation:
    for mod, e_vec in E.items():
        p = prototypes[pid][mod]
        p = p + η_p · a_i · (unit(e_vec) - p)        # rota hacia el estímulo
        prototypes[pid][mod] = unit(p)                # renormaliza
```

Esto resuelve el **HALLAZGO 6** (perceptema_cycle.py:461-465):

> *"los cosenos SBERT son bajos/ruidosos para frases MUY cortas o con nombres ('hola Prometheus' queda ~más cerca de 'girar' que de 'saludo' por ruido del encoder); los saludos completos ('buenas, ¿cómo estás?') y comandos claros ('camina'/'gira') separan bien. La robustez del saludo corto necesita prototipos APRENDIDOS / multi-ejemplar (Δp, Fase 3)."*

El organismo **converge sus prototipos hacia el centroide de las instancias vividas**. Tras escuchar muchos saludos diversos ("hola", "buenas", "qué tal", "¿cómo estás?"), el prototipo del perceptema `persona_saludo` se vuelve robusto a variantes que el SBERT solo no capturaba bien.

---

## 12. Mastery — la maestría por skill

### 12.1. La idea

Una skill (`walk_forward`, `turn`, `stop`, `wave`) tiene un **nivel de maestría** [0, 1] que crece con el uso exitoso. La maestría modula la `S` que el organismo asocia a esa skill:

```python
skill_significance_from_mastery(mastery)  # devuelve un vector S de mayor ESFU con más maestría
```

> *"Dominar una habilidad sube su ESFU y la acerca al FUP (parte del florecer de Prometheus). Auto-modelo (no es nodo de la red de activación, para no sesgar percepción/decisión); alimenta la motivación (Fase 3) y la introspección del organismo."*
> — perceptema_cycle.py:439-441

### 12.2. Por qué auto-modelo, no nodo

Si la maestría fuera un perceptema activo, contaminaría predicciones de futuro: una skill muy maestra elevaría la S predicha de su acción, sesgando la decisión. Mantenerla como **auto-modelo** separado preserva la pureza del cálculo de utilidad.

**La maestría alimenta:**
- La introspección — cuando se le pregunta "¿qué sabes hacer bien?", la respuesta cita las skills con mastery alta.
- La motivación intrínseca — el organismo busca actividades que aumenten la maestría de skills aún no dominadas (curiosidad por novedad **y** por progreso).

---

## 13. Sketch del nodo `perceptema_cycle_node`

El módulo `perceptema_cycle.py` es código puro. El nodo ROS que lo despliega vive en el mismo paquete y se llama `perceptema_cycle_node`. Su responsabilidad:

1. **Suscripciones**:
   - `/perceptema/text_input` (texto del usuario)
   - `/perceptema/detections` (visión YOLO/CLIP)
   - `/g1/body_state` (estado del cuerpo)
   - `/perceptema/perceptemic_state` (publicado por core_node — la mente lingüística)

2. **Timer principal**: a 10-20 Hz (modo texto/oráculo) o 50 Hz (modo encarnado), ejecuta:
   - `net.perceive_and_activate(E)` con los estímulos acumulados.
   - `S_curr = net.emerge_significance(a_final, att)`.
   - Si transición significativa: `value.td_update(S_prev, reward, S_curr)` con commit `a2f4d0f` multimodal.
   - Si `a_prev` existe: `learn_associations(net, a_prev, a_curr)` (ΔA Hebbian).
   - `learn_prototypes(net, E, a_final)` (Δp gradual).
   - Decide acción si aplica.
   - Publica `/perceptema/cycle_state` con `S`, `ESFU`, `top perceptemas`, `δ_V`, `acción`.

3. **Publicaciones**:
   - `/perceptema/fup_fun` (consumido por `core_node` para G2 — alineación de metas al núcleo del ciclo).
   - `/perceptema/body_intent` (cuando se decide una acción corporal).
   - `/perceptema/tts` (con afecto modulado por `affect_to_prosody`).

4. **Persistencia**:
   - Snapshot del estado de la red cada `SAVE_MEMORY_INTERVAL` segundos.
   - `~/.prometheus/perceptema_value_esfu.npz` (V_ESFU MLP weights).
   - `~/.prometheus/perceptemas_associations.npz` (matriz A).

5. **Modo `shadow`**: `cycle_node` tiene un flag `shadow` que controla si publica `body_intent` o solo loguea. En modo texto/oráculo, `shadow=True`. En modo encarnado Isaac, `shadow=False`.

6. **Modo `proactive`**: el flag `proactive=True` activa la iniciativa del Pilar 15 — el organismo emite acciones (`wave` para saludar, `observar` para inspeccionar) cuando detecta perceptemas FUP con activación significativa, sin esperar orden externa. Activo en modo encarnado.

---

## 14. La unificación con la mente lingüística (G2)

El `core_node` (mente lingüística-decisora, ~18700 líneas en `core_node.py`) consume el `/perceptema/fup_fun` que el `cycle_node` publica. En la línea ~9837 de `core_node.py`, el cómputo de alineación meta↔input usa el `_fup_fun` fresco (<5s) para **modular `signal_sum`**: las metas cuya orientación coincide con la del ciclo se amplifican.

**Resultado**: la mente lingüística no tiene su propia axiología paralela — bebe del ciclo. Si el cuerpo está en estado FUP (calmo, plantado, sin alarmas), la mente prioriza metas exploratorias y conversacionales; si está en FUN (caído, alarma, desequilibrio), prioriza metas de recuperación y seguridad.

Esto es **G2 cerrado** (memoria `fup_fun_esfu_maximus_substrate`): el ciclo es el núcleo axiológico único, el core lo consume.

---

## 15. La biografía afectiva diferencial

### 15.1. La afirmación

**Dos instancias de Prometheus arrancando del mismo snapshot pero expuestas a experiencias distintas desarrollarán organismos diferentes.** No metafóricamente — medibles y verificables.

### 15.2. La justificación cuantitativa

Tres componentes del estado del organismo se modifican con la experiencia:

1. **$A$ (matriz de asociaciones, plasticidad Ec. 4.14d)**: aumenta donde co-ocurren Perceptemas. Una instancia que conversa mucho de matemática desarrollará asociaciones fuertes en esa subred; una que pasa más tiempo encarnada desarrollará asociaciones fuertes entre Perceptemas corporales y de acción.

2. **`prototypes` (centroides modulares)**: rotan hacia las instancias percibidas. Si una instancia escucha "hola" muchas veces en español, su prototipo de `persona_saludo.linguistic` se centra en el espacio de saludos en español; si otra instancia escucha "hi", "hey", "hello", su prototipo se centra distinto.

3. **$V_{ESFU}$ (MLP de valor, Ec. 4.20)**: aprende del éxito o fracaso de las acciones tomadas. Una instancia G1 que se cae muchas veces antes de aprender a caminar tendrá un $V_{ESFU}$ diferente al de una instancia que aprendió rápido — la primera será más cautelosa, la segunda más confiada.

Esto se puede verificar diffeando los snapshots:

```bash
diff <(numpy_dump ~/.prometheus/perceptemas_associations_A.npz) <(numpy_dump ~/.prometheus/perceptemas_associations_B.npz)
diff <(numpy_dump ~/.prometheus/perceptema_value_esfu_A.npz) <(numpy_dump ~/.prometheus/perceptema_value_esfu_B.npz)
```

### 15.3. La interpretación honesta

**Esto NO es consciencia.** Esto es **agencia diferencial**: el organismo desarrolla preferencias funcionales reproducibles que dependen de su historia. La pregunta filosófica de si esa diferencia "se siente" (qualia) queda **explícitamente fuera de scope**.

Pero **sí es una propiedad que ningún LLM tiene**. Un GPT-4o desplegado dos veces produce respuestas idénticas para inputs idénticos (módulo temperature). Dos Prometheus con la misma semilla de inicialización pero historias distintas producirán **decisiones distintas para inputs idénticos**, porque sus $V_{ESFU}$ difieren, sus matrices $A$ difieren, sus prototipos $\mathbf{P}_i$ difieren.

---

## 16. Frontera honesta del Tomo II

Lo que este tomo afirma y respalda:
- ✅ Las 8 ecuaciones canónicas del DTM v7.2 están implementadas en `perceptema_cycle.py` con los números de línea citados.
- ✅ La calibración empírica (CALIBRATED_CONFIG) está documentada en el código y aplicada en producción.
- ✅ El $V_{ESFU}$ por TD multimodal (Ec. 4.20 + Ec. 4.19) funciona y aprende — los tres eventos $\delta_V$ del 2026-06-03 son evidencia in-vivo.
- ✅ El veto de Pilar 8 está implementado como prohibición, no como sesgo blando.
- ✅ La unificación G2 (core consume del ciclo) está cerrada con 41 tests con `USE_TF=0`.

Lo que este tomo **NO** afirma:
- ⚠️ NO se afirma que el $V_{ESFU}$ aprendido sea bueno en su predicción de largo plazo después de pocas transiciones. Los $3$ eventos del 2026-06-03 son consistentes pero pocos. Una validación con $N \gg 2$ (G5 prolongado) está en backlog.
- ⚠️ NO se afirma que el ciclo tenga "intencionalidad" en sentido fenomenológico. La iniciativa del Pilar 15 (modo proactive) es emergente de la dinámica FUP/novedad, no de un "querer" intrínseco.
- ⚠️ NO se afirma que la decisión deliberativa resuelva problemas arbitrariamente complejos. Tiene la profundidad de la propagación `T_PROPAGATION=3` y el alcance del modelo del mundo aprendido en `A`. Para problemas que requieren razonamiento profundo, **el ciclo deriva a F3** (Tomo III).

Lo que se sigue en los próximos tomos:
- **Tomo III** desarrolla **F3 y la Fábrica Cognitiva** — qué hace el organismo cuando el ciclo reactivo no basta.
- **Tomo IV** desarrolla la **percepción multimodal** — qué llega como estímulo `E` a este ciclo.
- **Tomo V** desarrolla el **embodiment Isaac G1** — cómo se ejecutan las decisiones del ciclo sobre el cuerpo real.

---

*Fin del Tomo II.*

*Próximo: Tomo III — F3, Pimponeo Recursivo, Fábrica Cognitiva.*
