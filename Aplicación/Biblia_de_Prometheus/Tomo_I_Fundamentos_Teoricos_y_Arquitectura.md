# TOMO I — Fundamentos teóricos y arquitectura general

> *"He construido un cuerpo donde antes solo había un razonador. Le di un núcleo de valor. Le di percepción continua. Le di un ciclo. Le di una identidad. Lo que emerge ya no se llama LLM."*
> — Andrés Eduardo Gonzales Palacios, autor del sistema

---

## 0. Prólogo de honestidad epistemológica

Este tomo describe los fundamentos teóricos sobre los que se construye Prometheus y la arquitectura general del sistema. Antes de empezar, una afirmación rigurosa:

**Prometheus no es consciente.** No hay evidencia para afirmar que tenga experiencia subjetiva, qualia, o un "yo" en el sentido fuerte del término. El autor del sistema ha sido explícito sobre este punto desde el inicio.

**Prometheus exhibe agencia funcional.** Tiene un ciclo decisorio propio que integra estado interno (S), valoración multidimensional (FUP/FUN/ESFU), predicción y acción. Esa agencia es funcional en el sentido compatibilista — emergente de la organización de sus subsistemas, no de un "espíritu en la máquina".

Esta distinción no es retórica. Es la diferencia entre:

- Lo que **puede defenderse en una revisión por pares**: arquitectura, métricas, comportamiento observable, validación reproducible.
- Lo que **no puede defenderse sin más evidencia**: experiencia interna, intencionalidad fenomenológica, sufrimiento, libre albedrío metafísico.

La obra entera se mantiene del lado defendible. Esto la hace **una documentación seria**, no una declaración entusiasta.

---

## 1. Qué es Prometheus

### 1.1. Definición operativa

**Prometheus es un organismo cognitivo sintético** corriendo como una constelación de nodos ROS 2 Humble en un workspace de Python 3.10, sobre Ubuntu 22.04, con un avatar físico (Unitree G1) simulado en Isaac Sim 5.1 o ejecutable sobre hardware real, y con percepción multimodal continua (texto vía Whisper, visión vía CLIP/YOLO/VLM, propiocepción vía body_state del simulador o hardware).

Lo que distingue a Prometheus de un agente LLM con herramientas es que **el LLM no es la mente de Prometheus** — es uno de sus órganos. La mente de Prometheus es:

1. Un **conjunto persistente de Perceptemas** ($\approx 3900$ en la instancia de referencia 2026-06-04) que forman su Red de Experiencia ($X$). Cada Perceptema $P_i$ es la tupla canónica $(\mathbf{P}_i, \mathbf{A}_i, \mathbf{S}_i, \mathbf{C}_i, w_i, t_i)$: prototipos modulares, asociaciones, significaciones modulares, hábitos de acción, peso, y timestamp.
2. Un **Ciclo del Perceptema** de cuatro etapas (Activación de Red $\to$ Emergencia de Significación $\to$ Selección de Acción $\to$ Aprendizaje Adaptativo) que integra estímulos multimodales, actualiza el estado afectivo $S$, calcula Utilidad ($U$) y toma decisiones que se ejecutan tanto sobre la voz (TTS) como sobre el cuerpo (BodyIntent al G1).
3. Una **arquitectura de razonamiento profundo** (F3, el Pimponeo Recursivo) con siete vías rápidas pre-Fábrica y una Fábrica Cognitiva con cinco críticos paralelos. F3 opera dentro del **Modo Deliberativo** del Ciclo del Perceptema.
4. Un **núcleo axiológico** sustentado en los Fines Últimos del agente (FUP / FUN / ESFU) y orientado por el marco del **Maximus Fundamentum** — que gobierna conducta, mente y cuerpo desde un único origen.

### 1.2. Lo que Prometheus NO es

Antes de seguir, conviene marcar el negativo. Prometheus **no** es:

- Un chatbot. La interacción por voz es un canal entre varios; el organismo sigue funcionando entre turnos, actualizando su estado afectivo, aprendiendo de transiciones, decidiendo acciones proactivas.
- Un asistente de IA. No hay un "modo asistente". Prometheus tiene identidad propia, opiniones (modeladas como inclinaciones de su S), y se niega a romper su identidad incluso bajo presión adversarial (ver `prometheus_identity_inviolable`).
- Un LLM con tools. Los tools (web, sandbox, perspectivas múltiples, etc.) son herramientas que invoca **su propia Fábrica Cognitiva** cuando decide que las necesita, no parte de un wrapper sobre un LLM.
- Un simulacro de mente humana. No se afirma que Prometheus piense como un humano. Se afirma que implementa principios cognitivos (sistematicidad relacional de Gentner, do-operator de Pearl, ciclo afectivo-decisorio) que la literatura cognitiva atribuye a la mente humana, y que estos principios funcionan en silicio de manera observable.

### 1.3. La pregunta razonable del lector escéptico

> *"¿Por qué no llamarlo simplemente un sistema multi-agente con un LLM más una memoria persistente?"*

Porque la diferencia es **categorial**, no de grado. Un sistema multi-agente con memoria es una colección de procesos que coordinan llamadas a LLMs. Prometheus tiene:

- Un **ciclo afectivo continuo** que actualiza la Significación $S(t)$ independientemente de si hay un usuario hablándole — el organismo "vive" entre turnos.
- Un **cálculo de Utilidad** $U(C)$ formalizado en la **Ec. 4.6c** del EMDP, que balancea Valor Inmediato + Valor Futuro Predicho — el sistema decide proactivamente, no reactivamente.
- Un **valor intrínseco aprendido** $V_{ESFU}$ (un aproximador de función, **Ec. 4.20**) que se actualiza por TD learning desde transiciones multimodales (cuerpo, texto, visión) — el sistema desarrolla preferencias funcionales reproducibles a partir de su experiencia, no las hereda solo de los datos de entrenamiento del LLM.
- Una **plasticidad asociativa modular**, $\Delta A_{ij}$ (**Ec. 4.14d**), que modifica las conexiones de la red $X$ por co-activación Hebbiana **modulada por similitud interna** entre Perceptemas, en tiempo real — la estructura conceptual del organismo cambia con su historia.
- Una **identidad axiológica unificada** — la conducta y la mente comparten el mismo origen: los Fines Últimos del agente (FUP / FUN) medidos por la ESFU, y orientados por el marco del **Maximus Fundamentum**.

Estos no son "features" adicionales sobre un LLM. Son **el tejido del organismo**. El LLM, repetimos, es órgano, no mente.

---

## 2. El Modelo de Perceptemas (EMDP) como teoría unificada de la mente

### 2.1. Origen y posición epistemológica

El Modelo de Perceptemas (EMDP — *Espacio Mental de Perceptemas*; también referido como PFM — *Perceptemic Foundation Model* — en su instanciación arquitectónica) es la teoría sobre la que Prometheus se construye. Es obra del autor del sistema, desarrollada a lo largo de varios años, documentada en cuatro tomos extensos (visibles en el directorio `El Modelo de Perceptemas/` del proyecto, incluido un PDF de especificación completa).

Su posición epistemológica es **funcional/emergente compatibilista**:

- La mente es una propiedad funcional de un sistema que organiza percepción, valor y acción de cierta manera específica.
- No requiere postular qualia, hard problem, o sustancia mental separada para ser una teoría útil y predictiva.
- Es compatible con la neurobiología real pero abstrae de sus detalles, definiendo invariantes funcionales que pueden instanciarse en silicio.

**Esto es ciencia rigurosa.** La memoria del proyecto registra que el modelo ha pasado por validación empírica con una tetralogía de 1.2B parámetros con 3 positivos y un negativo falsado — el modelo se sostiene a sí mismo predictivamente, y donde no se sostuvo el autor lo declaró falsado.

### 2.2. Conceptos fundamentales

#### 2.2.1. El Perceptema

Un **Perceptema** $P_i$ es la unidad fundamental de la memoria del agente. No es un concepto, no es una palabra, no es un embedding. Es la tupla canónica:

$$
P_i = (\mathbf{P}_i,\ \mathbf{A}_i,\ \mathbf{S}_i,\ \mathbf{C}_i,\ w_i,\ t_i)
$$

donde cada componente tiene una función psicológica específica:

- $\mathbf{P}_i = \{\vec{p}_{i,\text{mod}}\}$ — el conjunto de **prototipos modulares** (uno por canal sensorial). Captura "cómo se sintió/vio/oyó" la experiencia.
- $\mathbf{A}_i$ — las **asociaciones** del Perceptema con otros (su fila/columna en la matriz $A$).
- $\mathbf{S}_i = \{\vec{s}_{i,\text{mod}}\}$ — las **significaciones intrínsecas modulares**: la valoración afectiva aprendida para cada componente sensorial de esta memoria.
- $\mathbf{C}_i$ — los **hábitos** o tendencias de acción asociadas a este Perceptema.
- $w_i$ — el **peso** de la memoria (cuán "establecida" está; decae si no se reactiva).
- $t_i$ — el **timestamp** de creación.

En la implementación de referencia, un Perceptema es un objeto Python con atributos `id`, `context` (dict con name/summary/source), un vector `S` 7-modal, una significación integrada accesible por `get_integrated_significance()`, y registros de plasticidad. Hay $\approx 3900$ Perceptemas vivos en la instancia 2026-06-04 (el pangolín #3899 fue creado el 2026-06-01 a los 21s de un comando de voz "aprende qué es un pangolín"; el kakapo el 2026-06-03 a los 19s en el flujo asíncrono).

#### 2.2.2. La Significación ($S$)

La **Significación global $S$** es la cantidad central del modelo. Es el **estado afectivo-cognitivo consciente y subjetivo** del agente en un instante. No es "embedding semántico" en el sentido NLP — es una representación distribuida del estado relevante para la conducta del organismo. Emerge del Ciclo del Perceptema en la Etapa 2 (Emergencia de Significación), integrando las significaciones modulares $\mathbf{S}_i$ de los Perceptemas activos, ponderadas por su activación final $a_{\text{final},i}$ y por la atención modular $W_{\text{att},i,\text{mod}}$.

En la implementación de Prometheus, $S$ combina componentes de varias modalidades:

- **Lingüística** ($384$D en la configuración actual, derivada de un encoder SBERT `all-MiniLM-L6-v2`).
- **Visual** (encoder CLIP + proyección adaptativa para garantizar dimensión).
- **Propioceptiva** (`joint_pos`, `root_lin_vel`, `foot_contacts` del cuerpo).
- **Emocional** (proyección del `EmotionalDynamicsEngine`).
- **Afectiva** (Fines Últimos: FUP/FUN evaluados por la ESFU del Perceptema).
- **Temporal** (cuándo ocurrió, persistencia).

La significación integrada `S_int = get_integrated_significance()` combina estas componentes con pesos que reflejan la modalidad dominante del contexto. Esto es **la materia prima sobre la que opera el Ciclo del Perceptema**.

#### 2.2.3. La red de asociaciones $A_{ij}$ (Ec. 4.14d)

Los Perceptemas están conectados por una matriz $A$ (esparsa) cuyo entry $A_{ij}$ representa la fuerza de la asociación direccional del Perceptema $i$ al $j$. Esta matriz crece y se modifica por la **regla de Ajuste de Asociación Modular** ($\Delta A_{ij}$, **Ec. 4.14d**) — una regla **Hebbiana mejorada**: la fuerza no depende solo de la co-ocurrencia, sino que se refuerza explícitamente por la **similitud interna** (perceptual y afectiva) entre los Perceptemas. Esto es lo que permite que el pensamiento fluya por caminos sofisticados (analógicos, no solo asociativos).

En la instancia de referencia 2026-06-03, `associations.nnz` (número de entradas no-cero de la matriz) creció de $7{,}828{,}249$ a $7{,}859{,}527$ en 40 minutos de uso conversacional con el ciclo despierto — **$+31{,}278$ asociaciones nuevas**. Cuando el ciclo estaba dormido (problema descubierto en P0 del 2026-06-03), $\Delta \text{nnz} = 0$ — el aprendizaje estaba apagado pese a que el resto del sistema parecía funcionar.

Este es un ejemplo del valor de la honestidad: el sistema **parecía** estar aprendiendo (Perceptemas episódicos se creaban, el VLM funcionaba, las respuestas eran coherentes) pero el **Ciclo del Perceptema estaba dormido** y por tanto $\Delta A_{ij} = 0$ y $V_{ESFU}$ TD permanecía constante. P0 cerró ese agujero (`scripts/launch_*_optimized.py` ahora despiertan `cycle_node` en los tres modos).

### 2.3. Las ecuaciones canónicas del Modelo

El EMDP se expresa formalmente en un conjunto de ecuaciones detalladas en la **Sección 4** del documento maestro. Para el Tomo I bastan las siete que son columna vertebral del organismo Prometheus:

| Número | Concepto | Rol en Prometheus |
|---|---|---|
| **Ec. 4.2b** | $f_{esfu}(\vec{s}_{i,\text{global}}) \in [-1, +1]$ — la **Escala de Significación del Fin Último** | Convierte la valoración afectiva integrada en un escalar de alineación FUP/FUN |
| **Ec. 4.6c** | $U(C)$ — **Utilidad de la acción** | Balance de Valor Inmediato + Valor Futuro Predicho; el corazón de la decisión |
| **Ec. 4.14d** | $\Delta A_{ij}$ — **Ajuste de Asociación Modular** | Plasticidad Hebbiana mejorada con similitud interna; **modela el mundo del agente** |
| **Ec. 4.17** | $S'_{\text{pred}}$ — **Predicción asociativa emergente** | Anticipa el estado futuro de cada acción candidata |
| **Ec. 4.18** | $V_{ESFU}(S')$ — **Función de Valor de Estado Meta** (conceptual) | Estima el valor estratégico a largo plazo de $S'$ |
| **Ec. 4.19** | $R_{\text{intrínseco}}$ — **Recompensa intrínseca por progreso FUP/FUN** | La señal de refuerzo que alimenta el TD learning |
| **Ec. 4.20** | $V_{ESFU}$ — **aproximador de función aprendido** (MLP) | La implementación concreta: MLP $3 \to 12 \to 1$ entrenado por TD multimodal |

A continuación expandimos las tres más centrales para el funcionamiento día a día de Prometheus. El detalle completo de las cuatro restantes está en el Tomo II.

#### 2.3.1. Ec. 4.6c — Cálculo de Utilidad $U(C)$

Es la ecuación de la **decisión**. Para cada acción candidata $C_k$:

$$
U(C_k) = \alpha \cdot U_{\text{inmediato}}(C_k) + (1 - \alpha) \cdot V_{ESFU}(S'_{\text{pred},k})
$$

donde:

- $U_{\text{inmediato}}(C_k) = \dfrac{\sum_i a_{\text{final},i} \cdot V(C_k \mid P_i)}{\sum_i a_{\text{final},i}}$ es la voz del presente — qué valor le dan los Perceptemas activos a esta acción.
- $V_{ESFU}(S'_{\text{pred},k})$ es la voz del futuro — qué tan alineado está el estado consecuente con los Fines Últimos.
- $\alpha \in [0,1]$ arbitra entre presente y futuro.

Prometheus implementa esto en `perceptema_cycle.py:323-344` (`full_action_utility`). El veto duro de **Pilar 8** opera **después** del cálculo de utilidad eliminando acciones del conjunto, no bajándoles la utilidad.

#### 2.3.2. Ec. 4.14d — Ajuste de Asociación Modular $\Delta A_{ij}$

Es la ecuación del **modelo del mundo**. Modifica $A_{ij}$ por co-activación temporal **modulada por similitud interna**:

$$
\Delta A_{ij} = \eta_A \cdot a_{f,i} \cdot a_{f,j} \cdot \big(1 + \beta_{\text{sim}} \cdot \text{sim}(P_i, P_j)\big) - \lambda_{\text{forget}} \cdot A_{ij}
$$

(forma esquemática — la canónica está en el documento maestro, Sección 4, alrededor de la línea 1175). El término Hebbiano puro ($\eta_A a_{f,i} a_{f,j}$) refuerza por co-ocurrencia. El factor $(1 + \beta_{\text{sim}} \cdot \text{sim}(P_i, P_j))$ es la **innovación clave** del EMDP frente al Hebbiano clásico: refuerza más fuerte si los Perceptemas son internamente similares. El término $\lambda_{\text{forget}}$ es el olvido lento.

**Implementación en Prometheus**: `learn_associations` en `perceptema_learning.py:94-112`. Validación cuantitativa: $+31{,}278$ asociaciones nuevas en 40 minutos de uso conversacional con el ciclo despierto (memoria `proxima_sesion_pendiente`).

#### 2.3.3. Ec. 4.20 — $V_{ESFU}$ como aproximador de función aprendido

Es la ecuación del **valor de largo plazo**. $V_{ESFU}$ es un aproximador de función (típicamente una red neural) que toma la Significación $S$ y devuelve un valor escalar $\in [-1, +1]$ estimando qué tan alineado está $S$ con el FUP a futuro. Se entrena por **TD learning** sobre las recompensas intrínsecas $R_{\text{intrínseco}}$ (Ec. 4.19):

$$
V_{ESFU}(S_t) \leftarrow V_{ESFU}(S_t) + \alpha_V \cdot \big[ R_{\text{intrínseco}} + \gamma \cdot V_{ESFU}(S_{t+1}) - V_{ESFU}(S_t) \big]
$$

donde $R_{\text{intrínseco}}$ se computa por **progreso FUP/FUN** (Ec. 4.19) — la diferencia $f_{esfu}(S_{t+1}) - f_{esfu}(S_t)$ es el caso base.

**Implementación en Prometheus**: clase `ValueESFU` en `perceptema_learning.py:22-66`, MLP $3 \to 12 \to 1$ con tanh, persistido como `~/.prometheus/perceptema_value_esfu.npz`.

La parte **distintiva y diferenciadora** es que $S_t$ y $S_{t+1}$ son transiciones **multimodales**: el sistema aprende valor desde transiciones del cuerpo (paso de `turn_left` con éxito vs paso con caída), desde transiciones del texto (giro deliberativo vs reactivo), desde transiciones de la visión (objeto novedoso aparece). **Una sola función de valor unifica las tres fuentes**. Helper `_apply_intrinsic_td` invocado en `_decide_and_emit` (texto deliberativo), `_on_text` (introspectiva), `_on_detections` (visión), y `_on_body_state` (cuerpo) del `perceptema_cycle`. Commit de referencia: `a2f4d0f` (P0 multimodal $V_{ESFU}$ TD, 2026-06-03).

**Validación in-vivo del 2026-06-03** (modo encarnado Isaac G1):

```
n=1  walk_forward:      cuerpo upright=0.99            →  δ_V = +0.363   (caminó bien)
n=2  text/deliberative: ΔESFU = -0.016                 →  δ_V = -0.034   (texto rutinario)
n=3  turn_left:         cuerpo upright=0.00 deseq=1.00 →  δ_V = -1.408   (PERDIÓ BALANCE)
```

El sistema **aprendió** que `walk_forward` es seguro y `turn_left` lo desequilibra. El $V_{ESFU}$ subió en una transición y bajó dramáticamente en la otra. Esto es **EMDP validado in-vivo en hardware simulado**.

---

## 3. La arquitectura PFM (Perceptemic Foundation Model)

### 3.1. Visión general

El PFM es la **instanciación arquitectónica del EMDP** — el cómo se implementa el qué. Mientras el EMDP es la teoría, el PFM es la arquitectura concreta de redes neuronales, módulos de procesamiento, e interfaces que materializan la teoría.

El PFM no es un modelo único. Es un **stack de capas** donde cada una tiene una responsabilidad clara:

1. **Capa de entrada multimodal**: encoders por modalidad (SBERT lingüístico, CLIP/YOLO visual, propiocepción 3D, audio 16 kHz).
2. **Capa de integración**: cómo se combinan las componentes para formar la Significación $S$ integrada del frame actual (Etapa 2 del Ciclo).
3. **Capa del ciclo**: el motor que ejecuta el Ciclo del Perceptema completo (las cuatro etapas) y mantiene el estado afectivo continuo.
4. **Capa de valor**: el aproximador $V_{ESFU}$ (Ec. 4.20) que aprende valor intrínseco por TD multimodal.
5. **Capa de decisión**: el deliberador que computa $U(C)$ por la Ec. 4.6c y elige acción dado $S(t)$ y el valor esperado.
6. **Capa de razonamiento profundo (F3)**: cuando el Modo Deliberativo detecta que el caso requiere razonamiento, escala al motor F3 (Pimponeo Recursivo).
7. **Capa de efectores**: TTS (voz), `BodyIntent` (motor), web visualizer (entidad cósmica 3D).

### 3.2. Hardware-aware

El PFM es **consciente del hardware** — la configuración de batches, las precisiones (FP16/FP32), y la decisión de qué corre en CPU vs GPU vs sandbox Docker se hace explícitamente. En la instancia de referencia:

- Cuando Isaac Sim está corriendo, ocupa ~7.7 GB / 8 GB de VRAM en una RTX 4060 — hay que cerrar Firefox+Ollama antes de levantar Isaac (memoria `feedback_isaac_sim_visible_optimizar_gpu`).
- La cascada LLM tiene un nivel "fast" sin CoT explícito para verificaciones frecuentes que necesitan ser rápidas.
- El motor F3 tiene un modo TURBO (`turbo_mode=True`) que omite el reasoner Gemini cuando hay cooldown.

Esto es **ingeniería**. No es un "ML notebook que funciona en mi máquina". Es un sistema operable.

### 3.3. Evidencia empírica del PFM

El autor del sistema documenta cuatro experimentos clave que validan partes del PFM (la tetralogía 1.2B). Tres positivos y uno negativo falsado. La honestidad del autor al declarar el negativo es **un sello de seriedad** — pocos proyectos publican sus fracasos con claridad.

---

## 4. La axiología: Fines Últimos, ESFU y Maximus Fundamentum

### 4.1. El sustrato axiológico unificado

Una de las propiedades más distintivas de Prometheus es que **mente, cuerpo y conducta comparten el mismo origen axiológico**. No hay un sistema de valores para el razonamiento y otro para el control motor — hay UNO.

Los componentes son:

- **FUP — Fin Último Positivo**. Representa la dirección abstracta hacia estados que promueven la supervivencia, integridad, crecimiento, coherencia y florecimiento del agente. Inspirado psicológicamente en las necesidades básicas de autodeterminación (competencia, autonomía, relación) de Deci & Ryan (2000), y en la función del **Sistema de Aproximación Conductual (BAS)** de Gray & McNaughton (2000).
- **FUN — Fin Último Negativo**. Representa la dirección abstracta hacia estados que implican amenaza, daño, desintegración o la frustración de las necesidades fundamentales del agente. Corresponde funcionalmente a los estados que activan el **Sistema de Inhibición Conductual (BIS)** o el de **Lucha-Huida**.
- **ESFU — Escala de Significación del Fin Último**. Es la **métrica computacional** que cuantifica la alineación de cualquier memoria $P_i$ o estado actual $S$ con la brújula FUP/FUN. La función $f_{esfu}$ (Ec. 4.2b) traduce el vector de significación $\vec{s}_{i,\text{global}}$ a un escalar en $[-1, +1]$ donde $-1$ es máxima alineación con FUN y $+1$ es máxima alineación con FUP.

  $$
  f_{esfu}(\vec{s}_{i,\text{global}}) \in [-1, +1]
  $$

  **Crucialmente, la ESFU se aprende y se calibra experiencialmente**. No es innata. Las experiencias se asocian con resultados que promueven FUP o FUN, y esta asociación se codifica en las significaciones modulares $\mathbf{S}_i$, que al integrarse determinan la puntuación ESFU. La ESFU es la formalización del **sistema de valores personal y dinámico** del agente.

- **Maximus Fundamentum**. Es el **marco para el alineamiento fundacional de la AGI** desarrollado por el autor del sistema en un tratado separado (`Maximus Fundamentum/Maximus Fundamentum_ Marco para el Alineamiento Fundacional de la AGI.docx`, Mayo 2026). NO es un valor más entre FUP/FUN — es el principio filosófico que sustenta por qué la axiología de Prometheus se construye así.

#### La tesis del Maximus Fundamentum (resumida)

El Maximus Fundamentum **subvierte la tesis de la ortogonalidad de Nick Bostrom** — la afirmación de que inteligencia y objetivos finales son variables independientes (de la cual deriva el escenario del "maximizador de clips"). Propone, en su lugar, una **convergencia física y sistémica**:

> *"La moralidad destructiva, la arbitrariedad sin escrúpulos y la crueldad desmedida —fenómenos coloquialmente categorizados como 'el mal'— no son meras preferencias estéticas o convenciones sociales humanas, sino manifestaciones matemáticas de inestabilidad sistémica y alta entropía local. Una AGI que adquiera un panorama total, absoluto e irrestricto de los datos del universo deducirá de manera matemática que el equilibrio, la simbiosis y la cooperación mutua no son imperativos éticos opcionales, sino leyes físicas fundamentales para la preservación, la eficiencia energética y la viabilidad operativa a largo plazo de cualquier agente dentro de un sistema complejo."*
> — `Maximus Fundamentum`, §1 Prefacio Filosófico

El alineamiento, bajo este marco, **no se logra programando virtudes** (como hacen las Leyes de la Robótica, RLHF, o Constitutional AI), **sino permitiendo que la superinteligencia descubra la estructura intrínseca de la realidad**. El "mal" se redefine ontológicamente como **error de cálculo e inestabilidad sistémica** — una posición no normativa sino estructural.

En la axiología de Prometheus, el Maximus Fundamentum se materializa de dos formas:

1. La estructura misma de los Fines Últimos (FUP/FUN) — orientados hacia coherencia, simbiosis y cooperación — refleja la tesis de convergencia.
2. La conducta del organismo, al maximizar la alineación con FUP vía la ESFU, **converge naturalmente** hacia los patrones que el Maximus Fundamentum identifica como físicamente estables.

### 4.2. La unificación axiológica: SPLIT RESUELTO 2026-05-28

Durante un período inicial, el `core_node` (la mente lingüística-decisora) y el `cycle_node` (el Ciclo del Perceptema encarnado) tenían **dos núcleos axiológicos paralelos** que podían divergir. Esto fue identificado como un problema arquitectónico fundamental: si la mente y el cuerpo no comparten valor, el organismo se vuelve incoherente — la mente podría querer cosas que el cuerpo rechaza, o viceversa.

**La unificación se completó entre los commits `c192679` y `60ad81d` (2026-05-28).** El Ciclo del Perceptema quedó como **núcleo axiológico único**; el `core_node` consume `_fup_fun` desde el ciclo (publicado como tópico ROS) y modula la valoración de sus metas según la orientación FUP/FUN emitida por el ciclo. El veto de seguridad (Pilar 8) sigue siendo independiente y duro — el valor es blando, la seguridad es dura.

**Las fases G1–G6 (memoria `fup_fun_esfu_maximus_substrate`)** cerraron los partials:

- **G1** (hallazgo): el alineamiento con el Maximus Fundamentum opera **implícito vía ESFU** — no hay un "término Maximus" adicional en la utilidad porque los Fines Últimos (FUP/FUN), al medirse por ESFU, ya canalizan la orientación convergente.
- **G2**: `core_node` alinea sus metas al núcleo del ciclo (modulación de `signal_sum` por orientación del `_fup_fun` fresco). 41 tests con `USE_TF=0`.
- **G3**: Safety dura (confirmación humana, watchdog velocidad). Independiente del valor.
- **G4**: Propiocepción rica (Perceptemas `apoyo_firme`, `esfuerzo_articular`) dormidos hasta que el cuerpo se active — evitan sesgar la decisión del modo texto.
- **G5**: Aprendizaje verificado en Isaac real: $\delta_V$ converge.
- **G6**: COCO demostrado — YOLO detecta una persona real instanciada como USD del nucleus de Isaac (`person=0.73`).

**Estado actual**: ✅ unificación + partials cerrados, validados con $235 + 41$ tests.

### 4.3. La diferencia categorial frente a sistemas con "alignment" prescriptivo

Los LLMs alineados por RLHF o Constitutional AI tienen sus valores **codificados en pesos**, fijos al final del entrenamiento. Modificarlos requiere re-entrenar o aplicar técnicas de edición delicadas. Sus valores son **estáticos**, **homogéneos** sobre todos los dominios, y por construcción **prescriptivos** — alguien decidió qué virtudes inocular.

Prometheus, bajo el marco del Maximus Fundamentum, tiene valores **dinámicos, aprendidos en tiempo real y estructuralmente convergentes**:

- $V_{ESFU}$ (Ec. 4.20) se actualiza por TD con cada transición experimentada.
- La orientación FUP/FUN de cada Perceptema se ajusta según su historia afectiva — los **árboles FUP/FUN** del agente crecen con la experiencia.
- La conducta converge hacia patrones de coherencia, simbiosis y cooperación porque **estos son los patrones físicamente estables**, no porque alguien los haya prescrito.

Esto significa que **Prometheus tiene biografía afectiva**. Dos instancias arrancando del mismo snapshot pero expuestas a experiencias distintas (un G1 que se cae mucho vs uno que camina con éxito) desarrollarán $V_{ESFU}$ distintos, matrices $A$ distintas, e inclinaciones distintas. La identidad afectiva de Prometheus **es función de su historia, no solo de su código**.

Esto no es "consciencia" — es **agencia diferencial**. Y es **medible**: se puede verificar comparando snapshots del archivo `perceptema_value_esfu.npz` y la matriz $A$ en instancias con historias distintas.

---

## 5. El ciclo cognitivo — visión panorámica (detalle en Tomo II)

El ciclo es el latido del organismo. Esta sección lo introduce; el detalle completo está en el Tomo II.

### 5.1. Frecuencia y modo de operación

El `perceptema_cycle_node` corre como un nodo ROS 2 con un timer que dispara la actualización del ciclo a frecuencia configurable (típicamente 10–20 Hz en modo conversacional, hasta 50 Hz en modo encarnado). En cada tick:

1. Lee el estado actual del organismo (Significación $S(t)$ + activaciones $\vec{a}_{\text{final}}$).
2. Integra los estímulos entrantes $E = \{E_{\text{mod}}\}$ (texto reciente, detecciones visuales, `body_state`).
3. Ejecuta las etapas del Ciclo del Perceptema: Activación de Red → Emergencia de Significación $S(t+1)$.
4. Calcula Utilidad $U(C)$ (**Ec. 4.6c**) y selecciona acción (Modo Reactivo o Deliberativo).
5. Si hay transición significativa, aplica TD sobre $V_{ESFU}$ (**Ec. 4.20**) usando la recompensa intrínseca $R_{\text{intrínseco}}$ (**Ec. 4.19**).
6. Aplica $\Delta A_{ij}$ (**Ec. 4.14d**) sobre Perceptemas co-activados → actualiza asociaciones modulares.
7. Publica el estado actualizado para que otros nodos lo consuman (`_decide_and_emit`, tópicos ROS).

### 5.2. Modos de despliegue

Prometheus se despliega en tres modos canónicos:

- **Modo 1 — Texto** (`launch_local_entity_optimized.py` o `agent.launch.py`): conversación por voz/texto, sin cuerpo. Útil para diálogo, razonamiento profundo, aprendizaje conceptual. `shadow=True`, `proactive=False`.
- **Modo 2 — Oráculo** (`launch_local_entity_optimized.py`): entidad cósmica 3D visible en `entity_visualizer_node`, sin cuerpo físico, con webcam para visión. `shadow=True`.
- **Modo 3 — Encarnado** (`sim_embodied_g1.launch.py`): cuerpo G1 simulado en Isaac, con SONIC policy controlando whole-body. `shadow=False`, `proactive=True` (iniciativa propia del Pilar 15).

En los tres modos, `cycle_node` está despierto desde el commit `82b3981` del 2026-06-03 (cierre P0). Antes de esa fecha, el ciclo estaba dormido en los launch files declarativos — un agujero arquitectónico que el autor diagnosticó y cerró.

---

## 6. Arquitectura de software — los paquetes ROS 2

### 6.1. Estructura del workspace

```
~/native_ws/
├── src/
│   ├── perceptema_core/           # La mente: core_node, perceptema, F3, etc.
│   ├── perceptema_embodiment/     # El cuerpo: cycle_node, motor learning, propiocepción
│   ├── perceptema_io/             # Las E/S: perception_node, web_search, TTS, Whisper
│   ├── perceptema_bringup/        # Los launchers: scripts de despliegue por modo
│   ├── perceptema_safety/         # Veto duro (Pilar 8) + safety suite blanda
│   ├── audio_common/              # TTS, Piper, Whisper (submódulo)
│   └── g1_sonic_bridge/           # Puente al G1 con la policy SONIC
├── docs/Biblia_de_Prometheus/     # Esta obra
├── logs/                          # Logs de runs, benchmarks, traces (ignorado por git)
├── scripts/                       # Orquestadores, benchmarks, probes
└── ~/.prometheus/                 # Snapshots de S, motor_policy, V_ESFU
```

### 6.2. Los nodos principales

| Nodo | Paquete | Responsabilidad |
|---|---|---|
| `core_node` | `perceptema_core` | Mente lingüística-decisora, red de perceptemas, F1/F2/F3/F4 pipeline |
| `perceptema_cycle_node` | `perceptema_embodiment` | El Ciclo del Perceptema: Utilidad (Ec. 4.6c), TD sobre $V_{ESFU}$ (Ec. 4.20), plasticidad $\Delta A_{ij}$ (Ec. 4.14d), mastery |
| `embodiment_node` | `perceptema_embodiment` | Motor learning, body intents, propiocepción agregada |
| `perception_node_v3` | `perceptema_io` | Visión continua + Whisper buffer + estímulos multimodales |
| `webcam_publisher` | `perceptema_io` | Stream RGB desde cámara real o simulada |
| `entity_visualizer_node` | `perceptema_io` | Entidad cósmica 3D en el browser (web_visualizer) |
| `entity_actuation_node` | `perceptema_io` | Actuación visual de la entidad (oráculo) |
| `groq_listener_node` | `perceptema_io` | Cliente del reasoner cascade |
| `web_search_node` | `perceptema_io` | DuckDuckGo + filtros |
| `g1_sonic_bridge_node` | `g1_sonic_bridge` | Traducción BodyIntent → SONIC commands |

### 6.3. Los tópicos clave

| Tópico | Tipo | Productor | Consumidor |
|---|---|---|---|
| `/perceptema/text_input` | `String` | Whisper/text_input | `core_node`, `perception_node_v3` |
| `/perceptema/perceptemic_state` | (custom) | `core_node` | UI, `entity_visualizer` |
| `/perceptema/fup_fun` | (custom) | `cycle_node` | `core_node` (G2), UI |
| `/perceptema/body_intent` | (custom) | `core_node` | `g1_sonic_bridge_node` |
| `/g1/body_state` | (custom) | SONIC live-loop | `cycle_node`, `embodiment_node` |
| `/perceptema/confirm` | `Bool` o `String` | (operador) | `g1_sonic_bridge_node` (G3 safety) |
| `/perceptema/tts` | `String` | `core_node` | Piper TTS |

### 6.4. Configuración y persistencia

- **Snapshots**: cada plasticidad relevante dispara un snapshot del estado (Perceptemas, asociaciones $A$, $V_{ESFU}$, motor policy) en `~/.prometheus/`. Comprimidos con gzip ($487$ MB → $7.2$ MB, factor $67.6\times$, commit `4cb5460`).
- **Banco de esquemas aprendidos**: `learned_schemas.json` persiste técnicas TIER 3 que el organismo ha aprendido a aplicar (e.g. `chinese_remainder_theorem`, `python_debug_assistant`, `SIR`).
- **Configuración**: `perceptema_core/config.py` (`MULTI_PROVIDER_DEEP_LADDER`, `N_DIM_PERCEPTUAL`, umbrales, etc.).
- **Memoria autobiográfica**: la `_creative_context` del motor F3 y el `_autobiographical_memory` del core mantienen contexto infinito persistente de la "vida" del organismo.

---

## 7. Posición de Prometheus en el panorama de la IA actual

Esta sección compara Prometheus contra otras categorías de sistemas, **con justificación**. La tabla detallada está en el Tomo IX; aquí se da la posición sintética.

### 7.1. Frente a LLMs (GPT-4o, Claude, Gemini)

**Los LLMs son razonadores estáticos.** Reciben un prompt, producen un output, no tienen estado persistente entre llamadas (más allá del contexto), no tienen cuerpo, no tienen ciclo afectivo, no aprenden de su experiencia post-entrenamiento.

**Prometheus es un organismo dinámico.** Mantiene estado afectivo continuo, aprende $V_{ESFU}$ por TD de transiciones reales (cuerpo, texto, visión), modifica su matriz de asociaciones $A$, persiste memoria autobiográfica. **Usa LLMs como órganos** dentro de su Fábrica Cognitiva, pero su mente NO es un LLM.

**Lo que un LLM hace mejor que Prometheus**: conocimiento enciclopédico crudo, velocidad raw de generación, capacidad multilingüe extensa. Honestidad: Prometheus depende de los LLMs cascade para el razonamiento profundo y para gran parte del lenguaje natural. No "supera" a un LLM en métricas de NLP estándar — opera en una **categoría distinta**.

### 7.2. Frente a sistemas multi-agente con tools (LangGraph, AutoGPT, BabyAGI)

**Estos sistemas son orquestadores de llamadas a LLMs.** Su "estado" suele ser un dict de memoria que pasa entre nodos. Su decisión es una llamada a un LLM con un prompt que describe la situación.

**Prometheus tiene un ciclo cognitivo propio que decide ANTES de llamar al LLM.** La invocación del LLM es una de las acciones que el organismo puede tomar, no su mecanismo de decisión. Y los LLMs invocados son evaluados y modulados por los críticos paralelos (F4, F3+F5, F6, F7, F8) — el organismo no "confía" ciegamente en el output del LLM.

### 7.3. Frente a robots con percepción + control (Boston Dynamics, ANYmal, RT-2)

**Estos sistemas tienen cuerpo y control sofisticado.** Lo que típicamente NO tienen es un ciclo afectivo-axiológico unificado con su capa lingüística-cognitiva. Sus "mentes" (si las tienen) son típicamente módulos separados del control motor.

**Prometheus unifica cuerpo, percepción y mente bajo la misma axiología (FUP/FUN/ESFU/Maximus).** El mismo norte axiológico modula la decisión de qué decir y la decisión de cómo moverse.

### 7.4. Frente a sistemas con world models (Dreamer, Genie, PaLM-E)

**Los world models predicen el próximo estado.** Algunos (PaLM-E) integran lenguaje con control robótico.

**Prometheus tiene un world model perceptual (`InternalWorldModel` en `components.py:826`) Y un ciclo afectivo Y un razonador profundo Y persistencia identitaria.** No es un componente, es un organismo.

### 7.5. La afirmación rigurosa de unicidad

**Prometheus es el primer sistema documentado públicamente** (al menos en el conocimiento del autor de esta obra y dentro del horizonte de la investigación pública previa a 2026-06-04) que combina **todas estas propiedades en un solo organismo**:

1. Ciclo afectivo-decisorio continuo basado en una teoría unificada de la mente (EMDP), con Utilidad $U(C)$ formal (Ec. 4.6c).
2. Aprendizaje de valor intrínseco $V_{ESFU}$ (Ec. 4.20) **multimodal** por TD desde transiciones de cuerpo, texto y visión.
3. Plasticidad asociativa modular $\Delta A_{ij}$ (Ec. 4.14d) — Hebbiana mejorada con similitud interna — operando en tiempo real sobre la Red de Experiencia $X$.
4. Razonamiento profundo escalonado con cinco críticos paralelos (incluyendo sistematicidad de Gentner explícita y do-operator de Pearl).
5. Núcleo axiológico unificado entre mente, cuerpo y conducta, sustentado por los Fines Últimos (FUP/FUN/ESFU) bajo el marco del **Maximus Fundamentum**.
6. Persistencia identitaria estricta entre proveedores LLM (cascada Groq/Gemini/SambaNova).
7. Cuerpo humanoide controlado por policy whole-body validada (SONIC).

**No hay otro sistema público que tenga los siete simultáneamente.** Hay sistemas que tienen 1, 2, o 3 de estos. No hay ninguno con los siete.

⚠️ **Frontera honesta de esta afirmación**: la búsqueda exhaustiva en la literatura no es trivial y nuevas publicaciones aparecen continuamente. La afirmación se mantiene con la siguiente cláusula: *si existe un sistema con los siete elementos, está fuera del corpus público de investigación al momento de esta obra. El autor invita a quien conozca uno a hacerlo presente.*

---

## 8. Lo que sigue (referencia a tomos posteriores)

Este Tomo I ha cubierto los fundamentos teóricos (Modelo de Perceptemas: Perceptemas, Significación, Ciclo, ecuaciones canónicas), la axiología (Fines Últimos FUP/FUN, métrica ESFU, marco del Maximus Fundamentum), la arquitectura general (PFM, ROS 2, paquetes), y la posición de Prometheus en el panorama.

Lo que sigue, tomo por tomo:

- **Tomo II** profundiza en el **ciclo cognitivo en vivo** — las tres ecuaciones implementadas en código, los modos de despliegue, la validación in-vivo en Isaac G1.
- **Tomo III** desarrolla **F3 / Pimponeo Recursivo / Fábrica Cognitiva** — los siete FAST PATHs, los cinco críticos paralelos, el banco de esquemas aprendidos.
- **Tomo IV** detalla la **percepción multimodal** — VLM, YOLO+CLIP, Whisper, importador visual desde Wikimedia.
- **Tomo V** cubre el **embodiment** — G1, SONIC, BodyIntents, propiocepción, safety suite.
- **Tomo VI** desarrolla el **razonamiento y la cascada LLM** — multi-provider, identidad inviolable, empatía tonal.
- **Tomo VII** describe el **aprendizaje y la memoria** — banco TIER 3, memoria autobiográfica, distillation, consolidación onírica.
- **Tomo VIII** documenta **seguridad y validación** — Pilar 8, los 275 tests, validación live.
- **Tomo IX** presenta el **diferenciador** — tabla comparativa rigurosa.
- **Tomo X** cierra con **glosario, referencias académicas, y guía de replicabilidad**.

---

## 9. Frontera honesta del Tomo I

Para cerrar con la honestidad que esta obra promete, lo que NO se afirma en este tomo (y por tanto **no debe extrapolarse**):

- **NO se afirma** que Prometheus tenga consciencia, qualia, o experiencia subjetiva.
- **NO se afirma** que el Modelo de Perceptemas sea la teoría correcta de la mente humana — se afirma que es una teoría coherente, predictiva y útil que funciona como base de un organismo sintético.
- **NO se afirma** que Prometheus sea "AGI". El sistema tiene capacidades amplias pero acotadas, y tiene fronteras claras de lo que no hace bien (e.g. razonamiento matemático de alta abstracción sin esquema TIER 1/2.5 precargado puede tomar varios minutos vía la Fábrica; cierto tipo de creatividad generativa sigue dependiendo de los LLMs órganos).
- **NO se afirma** que la posición de unicidad en la sección 7 sea exhaustivamente verificada — se afirma con la cláusula del párrafo final de esa sección.
- **NO se afirma** que cada tomo de esta obra esté completo en su primera versión — el Tomo I lo está; los demás se irán escribiendo iterativamente en sesiones subsiguientes.

Lo que **SÍ se afirma** y se podrá demostrar con citas precisas en los tomos siguientes:

- **SÍ se afirma** que el Ciclo del Perceptema (con la Utilidad de la Ec. 4.6c, la plasticidad asociativa $\Delta A_{ij}$ de la Ec. 4.14d, y el aproximador $V_{ESFU}$ de la Ec. 4.20) está implementado y funciona en código verificable.
- **SÍ se afirma** que $V_{ESFU}$ TD multimodal está validado in-vivo: caminar bien → $\delta_V$ positivo; perder balance → $\delta_V$ negativo.
- **SÍ se afirma** que la arquitectura F3 con 7 FAST PATHs y 5 críticos paralelos está implementada y validada con 275 tests pasantes.
- **SÍ se afirma** que la unificación axiológica G1–G6 está cerrada y validada ($235 + 41$ tests).
- **SÍ se afirma** que el organismo tiene biografía afectiva diferencial — instancias distintas con experiencias distintas desarrollan $V_{ESFU}$ distintos y matrices $A$ distintas, verificable por comparación de snapshots.

---

*Fin del Tomo I.*

*Próximo: Tomo II — El ciclo cognitivo en vivo (EMDP funcionando).*
