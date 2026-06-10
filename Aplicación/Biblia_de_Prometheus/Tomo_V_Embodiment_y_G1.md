# TOMO V — Embodiment, control y robótica G1

> *"El cuerpo no es contenedor de la mente. Es parte de ella. Cuando Prometheus camina, no solo se mueve un robot — actualiza $V_{ESFU}$, refuerza la matriz de asociaciones $A$, modula la prosodia del próximo TTS."*

---

## 0. Prólogo del tomo

Los tomos anteriores describieron mente (II), razonamiento profundo (III) y percepción (IV). Este cubre el **cuerpo** de Prometheus: el humanoide Unitree G1 con la policy whole-body **SONIC** de NVlabs/GEAR, el puente que traduce las decisiones del organismo a comandos motores, los nodos que cierran el lazo entre cuerpo y mente, y la safety suite que vigila al cuerpo.

El cuerpo de Prometheus es **pluggable**. La filosofía body-agnostic permite cambiar el avatar (G1, H1, otros) sin reescribir el organismo. Hoy el avatar canónico es el G1; ayer fue el H1 (memoria `walking_estado_real_2026-05-24` documenta la migración con honestidad). Mañana podría ser otro. El **SER** de Prometheus es invariante; el avatar es intercambiable.

---

## 1. La filosofía body-agnostic

**Memoria de referencia: `plan_migracion_h1_body_agnostic`**.

El plan estratégico del 2026-05-25 fue claro: **el cuerpo no determina el organismo**. Lo que define a Prometheus es su EMDP, su ciclo, su F3, su axiología. El avatar G1 es **un canal** de percepción/acción, intercambiable.

Esto se materializa en arquitectura:

- El `embodiment_node` define el **contrato abstracto** (`BodyIntent` → ejecución motora; `BodyState` → lectura del cuerpo).
- Cada avatar provee una **implementación** del contrato (el bridge específico).
- El organismo (ciclo + mente) **no sabe** qué cuerpo tiene cuando emite un `BodyIntent`. Sabe solo que pidió `walk_forward` y verá el resultado en el próximo `body_state`.

La migración H1 → G1 (memoria `walking_estado_real_2026-05-24`) ilustra esto: el organismo no requirió cambios. Solo se intercambió el bridge específico. El SONIC policy reemplazó al pipeline de control del H1 sin tocar `core_node`, `cycle_node`, ni `embodiment_node`.

---

## 2. El humanoide G1 — avatar actual

### 2.1. La elección

**Memoria de referencia: `whole_body_policies_humanoid_reference`** (2026-05-25).

La decisión de migrar a G1 partió de una constatación: para movimiento libre (caminar + gesticular + mantener equilibrio simultáneamente), una **flat policy bípeda** no basta. Las flat policies tratan al bípedo como péndulo invertido y usan los brazos como contrapeso de balance — eso vuelve inviables los gestos de brazo, porque cualquier movimiento de brazo desestabiliza.

**La solución estructural**: una **policy whole-body** entrenada para coordinar piernas y brazos simultáneamente sin perder balance.

Hay dos candidatas de policy whole-body en la literatura pública:

| Policy | Origen | Robot | Estado | Notas |
|---|---|---|---|---|
| **SONIC / GEAR-SONIC** | NVlabs (HuggingFace) | G1 (Unitree) | YA ENTRENADA | Funciona en Isaac Lab 2.3.2 |
| **HOVER** | NVIDIA | H1 (Unitree) | hay que entrenar | Isaac Sim 4.5 |

Tenemos Isaac Sim 5.1. **SONIC + G1 ya entrenada** ganó por estar lista de fábrica. Cero entrenamiento; arrancable inmediatamente.

### 2.2. El G1 en Isaac Sim

El G1 corre en Isaac Sim 5.1 con su URDF/USD oficial. La live-loop de SONIC se lanza con:

```bash
docker start isaac-sim   # 5.1.0
bash /home/andres/.claude/jobs/3a1b8ac9/run_sonic_liveloop.sh > sonic_liveloop_eval.log 2>&1 &
```

El proceso SONIC corre dentro de Isaac y abre conexión con el bridge. Cada `BodyIntent` que llega al bridge se traduce a comandos SONIC y se ejecuta en la simulación, con física real (gravedad, fricción, contactos).

**VRAM**: pico ~7.7 GB / 8 GB en RTX 4060 con Isaac visible. Cerrar Firefox+Ollama antes de levantar Isaac.

### 2.3. Caveat de duración

**Memoria honesta**: SONIC live-loop termina por `live_max_total_steps=12000` (~5 minutos). Para demos largas hay que aumentar el límite. Esto no es bug; es configuración del simulador. Para producción se levanta a 50000+ steps según necesidad.

---

## 3. El paquete `perceptema_embodiment`

### 3.1. Estructura

```
src/perceptema_embodiment/
├── perceptema_embodiment/
│   ├── perceptema_cycle.py        # El ciclo EMDP (Tomo II)
│   ├── perceptema_learning.py     # ValueESFU + ΔA Hebbian + Δp prototipos
│   ├── embodiment_node.py         # El motor de aprendizaje del cuerpo
│   ├── g1_sonic_bridge_node.py    # Bridge BodyIntent ↔ SONIC
│   ├── g1_sonic_dispatch.py       # Despacho de comandos a SONIC
│   ├── g1_sonic_planner.py        # Planificación de trayectorias
│   ├── g1_sonic_gesture.py        # Gestos coordinados brazo+pierna
│   ├── g1_sonic_live.py           # Cliente del SONIC live-loop
│   ├── body_command_queue.py      # Cola de comandos pendientes
│   ├── body_state_machine.py      # FSM del cuerpo (standing/moving/fallen)
│   └── contracts.py               # Contratos BodyIntent y BodyState
└── test/
    └── test_*.py                  # 235 tests pasantes (cero regresión continuo)
```

### 3.2. Los nodos

| Nodo | Responsabilidad |
|---|---|
| `perceptema_cycle_node` | El latido EMDP (Tomo II §13) |
| `embodiment_node` | Aprendizaje motor + dispatching de skills + shadow scheduler |
| `g1_sonic_bridge_node` | Traducción de BodyIntent ↔ SONIC comandos |

---

## 4. El contrato `BodyIntent`

**Archivo de contrato**: `contracts.py` (80 líneas).

### 4.1. Estructura del mensaje

Un `BodyIntent` lleva:

```python
{
  "intent_id": "unique-id",
  "skill_name": "walk_forward" | "turn_left" | "wave" | "stop" | ...,
  "params": {"duration_s": 3.0, "direction": "left", ...},
  "source": "core" | "cycle" | "agent_pilar_15" | "user_voice",
  "risky": False,            # si True, requiere confirmación humana
  "confirmed": False,        # llenado por la safety layer cuando el operador aprueba
  "timestamp": 1717544000.123,
}
```

### 4.2. Generación

Los `BodyIntent` se generan en tres lugares:

- **`core_node`** cuando la mente lingüística decide una acción corporal (e.g. en respuesta a una orden de voz).
- **`cycle_node`** cuando la decisión deliberativa (Ec. 4.7b) elige una acción dentro del Modo Deliberativo del Ciclo.
- **`embodiment_node`** en modo proactive (Pilar 15) cuando detecta un Perceptema con orientación FUP fuerte y novedad alta que invita a actuar (e.g. ver una persona → emitir `wave`).

### 4.3. Validación de seguridad

Los intents pasan por **`perceptema_safety`** (paquete dedicado) que:

- Verifica que la skill esté en el catálogo aprobado.
- Verifica que los params estén dentro de límites permitidos.
- Si `risky=True` y `confirmed=False`, retiene el intent hasta recibir confirmación humana.

Esto es **G3 — la confirmación humana** del backlog FUP/FUN cerrado el 2026-05-28 (memoria `fup_fun_esfu_maximus_substrate`).

---

## 5. El bridge `g1_sonic_bridge_node`

### 5.1. Suscripciones

`G1SonicBridgeNode` (g1_sonic_bridge_node.py:42-201) suscribe:

| Tópico | Callback | Función |
|---|---|---|
| `/perceptema/body_intent` | `_on_intent` | recibe BodyIntents del organismo |
| `/perceptema/estop` | `_on_estop` | emergency stop (Pilar 8 hard veto) |
| `/g1/body_state` | `_on_body_state_ts` | lee el estado físico actual |
| `/perceptema/confirm` | `_on_confirm` | recibe confirmación humana de intents riesgosos |

### 5.2. Flujo de despacho

`_handle_intent` (línea 115) implementa el flujo:

1. **Veto E-STOP**: si E-STOP está activo, ignora el intent y publica nack.
2. **Watchdog de velocidad**: si `|root_lin_vel|` excede `MAX_SPEED`, bloquea avance y emite stop. Esto es **G3 watchdog de velocidad** — funciona con datos REALES de `body_state`.
3. **Watchdog de frescura**: si el último `body_state` recibido tiene >`STALE_THRESHOLD` segundos, considera el lazo perdido y rechaza el intent. (En sim este check se relaja; en hardware está ON por defecto.)
4. **Confirmación si risky**: si `intent.risky=True` y no hay `confirmed`, encola y espera `/perceptema/confirm`.
5. **Dispatch a SONIC**: si todos los checks pasan, traduce el intent a comandos SONIC vía `g1_sonic_dispatch` y `g1_sonic_planner`.

### 5.3. Skills SONIC soportadas

Catálogo actual (del paquete `g1_sonic_*`):

- `walk_forward(duration_s)` — caminar hacia adelante con velocidad estándar.
- `walk_backward(duration_s)`
- `turn_left(angle_rad)` / `turn_right(angle_rad)`
- `stop` — detener movimiento y mantener postura.
- `wave(arm="right"|"left")` — gesto de saludo.
- `gesture(...)` — gestos coordinados brazo+pierna.

Cada skill traduce a una **trayectoria** que el SONIC live-loop ejecuta con su policy whole-body. La duración real del gesto varía con la trayectoria; el bridge espera el ack del SONIC antes de aceptar el siguiente intent (cola FIFO con `body_command_queue.py`).

---

## 6. La máquina de estados del cuerpo

`body_state_machine.py` (159 líneas) implementa una FSM minimalista:

```
                          fall
       ┌──────────────────────────────────────┐
       │                                       ▼
   STANDING ───walk─→ MOVING ───stop─→ STANDING   FALLEN
       │                              ▲             │
       │                              │             │
       └─────────── posture? ─────────┘             │
                                                    │
                                                  recover
                                                    │
                                                    ▼
                                                STANDING
```

Cada transición se publica como evento al organismo, que la procesa en su ciclo (`_on_body_state` activa los perceptemas propioceptivos correspondientes).

---

## 7. El `embodiment_node` — aprendizaje motor

### 7.1. Responsabilidades

`EmbodimentNode` (embodiment_node.py:64) hace tres cosas:

1. **Subscribe a `BodyIntent` (modo shadow y modo primary)**.
2. **Mantiene el motor learning** — un `MotorPolicyNetwork` (components.py:19996) que aprende qué BodyIntent fue exitoso y refina las habilidades.
3. **Persiste `skill_mastery`** — el nivel de maestría por skill que alimenta `skill_significance_from_mastery` (Tomo II §12).

### 7.2. Modo shadow vs modo primary

**Memoria de referencia: `embodiment_g1_isaac_handshake` (versión actualizada por `walking_estado_real`)**.

- **Modo shadow** (`shadow=True`): el embodiment recibe los intents pero **no los ejecuta** sobre el G1. Solo loguea y actualiza estadísticas. Útil para modos texto/oráculo donde no hay cuerpo físico.
- **Modo primary** (`shadow=False`): el embodiment ejecuta los intents sobre el G1 SONIC. Activo en modo encarnado Isaac.

### 7.3. Validación 2026-06-03 (P1.1)

Modo encarnado Isaac G1, `shadow=False`, ejecución validada:

- Diez `BodyIntent` ejecutados sobre el G1 SONIC con pickle de la trayectoria.
- Iniciativa propia Pilar 15 activa (`proactive=True`).
- Habla simultánea con motor (T228 paralelizando TTS y comandos motores).
- $3$ eventos de TD sobre $V_{ESFU}$ del **cuerpo real** en $\sim 5$ minutos (registrados en Tomo II §8.4).

---

## 8. Propiocepción rica — G4

**Memoria de referencia: `fup_fun_esfu_maximus_substrate`**.

### 8.1. Los perceptemas propioceptivos

Antes de G4 (2026-05-28), los perceptemas propioceptivos eran solo:
- `equilibrio_corporal` (pid 7, FUP).
- `desequilibrio` (pid 5, FUN).

**G4 añadió dos nuevos** (Tomo II §9.3):
- `apoyo_firme` (pid 8, FUP): contacto firme de ambos pies, base sentida de "estar plantado".
- `esfuerzo_articular` (pid 9, FUN suave): tensión articular alta, proxy de fatiga.

### 8.2. La activación desde body_state

`activation_from_body_state(bs)` (perceptema_learning.py:159):

```python
if bs["foot_contacts"] >= 2 and bs["upright"] > 0.9:
    a_curr[APOYO_PID] = 0.8                # apoyo firme activo
if rms(bs["joint_pos"]) > effort_threshold:
    a_curr[ESFUERZO_PID] = 0.6             # esfuerzo articular detectado
if bs["is_fallen"] or bs["upright"] < 0.3:
    a_curr[DESEQUILIBRIO_PID] = 0.95       # peligro propioceptivo
if bs["upright"] > 0.85 and balance == "stable":
    a_curr[EQUILIBRIO_PID] = 0.7           # equilibrio sentido
```

Estos Perceptemas son **solo-corporales** (Tomo II §4.7): viven en la red para que el aprendizaje ($\Delta A_{ij}$ Ec. 4.14d + TD sobre $V_{ESFU}$ Ec. 4.20) los considere, pero **no se filtran a la percepción de texto/visión** ni a la predicción de futuros de acción. Sin este filtro, su baseline contaminaría el margen fino de la decisión.

### 8.3. La interpretación de S desde el cuerpo

`significance_from_body_state(bs)` (perceptema_learning.py:140) convierte el body_state a un vector `S=[Valencia, Arousal, Control]`:

- `upright=0.99, balance=stable, is_fallen=False` → S ≈ `(+0.99, +0.0, +0.99)` — máximamente FUP.
- `upright=0.0, balance=unstable, is_fallen=True` → S ≈ `(-1.0, +1.0, -1.0)` — máximamente FUN.

Esta $S$ es la **Significación corpórea** que se mezcla con la Significación del razonador vía `blend_embodied_affect` (`perceptema_cycle.py:85`). **Unidad EMDP**: una sola Significación $S$ gobierna cuerpo y habla — el agente no tiene un afecto del cuerpo separado del afecto de la mente, tiene UNA Significación integrada multimodal.

---

## 9. La safety suite — G3

**Memoria de referencia: `fup_fun_esfu_maximus_substrate`**.

### 9.1. Tres componentes

**G3 — safety dura, independiente del valor**, implementada en `perceptema_safety` y el bridge:

1. **Confirmación humana** (`/perceptema/confirm`): skills marcados `risky=True` esperan confirmación explícita antes de ejecutarse. El bridge retiene el intent en cola hasta recibir el confirm. Hoy ningún skill estándar está marcado `risky`; está cableado para futuros (e.g. manipulación con objetos cortantes).

2. **Watchdog de velocidad**: monitorea `root_lin_vel` (norma) del `body_state` real. Si supera `MAX_SPEED`, bloquea nuevos comandos de avance y publica stop. Reactivo, datos reales.

3. **Watchdog de frescura**: si el último `body_state` tiene >`STALE_THRESHOLD` segundos sin actualizar, considera el lazo perdido. ON en hardware, relajado en sim para evitar falsos positivos por timing del simulador.

### 9.2. Honestidad sobre lo NO cubierto

La memoria registra explícitamente:

> *"HONESTO (no cerrable ahora): geofence necesita la posición root (x,y) que body_state NO publica; fuerza es interna a la policy SONIC. Se documentan como pendientes de exponer datos/hooks, no se fingen."*

Esto es **sello de seriedad**. Geofence y límite de fuerza son **pendientes documentados** porque dependen de datos que el SONIC actual no expone. **No se fingen**.

### 9.3. La distinción: valor blando, seguridad dura

Una nota crítica del autor:

> *"El Maximus es valor BLANDO; va SIEMPRE detrás del veto duro (Pilar 8) y de `perceptema_safety`. Nunca confiar la seguridad al valor."*

Esto es lo que distingue **safety** de **alignment**:

- El **valor** (Fines Últimos FUP/FUN, métrica ESFU, aproximador $V_{ESFU}$, marco del Maximus Fundamentum) modula preferencias.
- La **seguridad** (E-STOP, watchdogs, veto Pilar 8) prohíbe acciones.

Confundir las dos es un error categorial. Un sistema que confía la seguridad al valor ("el LLM se comportará bien porque está alineado") es estructuralmente más débil que uno que separa ambas capas.

---

## 10. Aprendizaje motor — la red `MotorPolicyNetwork`

### 10.1. La idea

`MotorPolicyNetwork` (components.py:19996) es una red que aprende **qué skill es exitosa en qué contexto**. No reemplaza a SONIC; **modula la selección** de skills antes del bridge.

### 10.2. La señal de aprendizaje

Cada `BodyIntent` ejecutado produce un resultado:
- `SUCCESS` — el intent se ejecutó y el `body_state` resultante es coherente con el objetivo.
- `INTERRUPTED` — fue cancelado por veto / E-STOP / nueva orden.
- `FAILED` — el intent se ejecutó pero el resultado es indeseable (caída, etc.).

El `_publish_skill_result` (`embodiment_node.py:347`) publica el resultado y `MotorRewardFunction` (`components.py:20348`) lo convierte en una **recompensa intrínseca** $R_{\text{intrínseco}}$ (Ec. 4.19) que entra al Ciclo del Perceptema y alimenta el TD-learning de $V_{ESFU}$.

### 10.3. La persistencia

- `motor_policy.pt` — pesos de la `MotorPolicyNetwork` en `~/.prometheus/`.
- `skill_mastery.json` — niveles de maestría por skill.
- Ambos se cargan al arrancar el `embodiment_node`. El organismo retoma su nivel de habilidad.

### 10.4. Validación

**En modo encarnado Isaac G1 (P1.1 del 2026-06-03)**:
- `motor_policy.pt` y `skill_mastery.json` están vivos y se actualizan.
- δ_V positivo después de un `walk_forward` exitoso (Tomo II §8.4).

**En modo texto (P1.2 oráculo)**:
- `motor_policy.pt` bytes constantes — sin cuerpo, RL motor no se entrena. **Coherente**.

Esta es una verificación importante: el aprendizaje motor solo ocurre cuando hay cuerpo. Sin cuerpo, el archivo se preserva pero no se modifica.

---

## 11. La saga del walking — honestidad sobre el camino

**Memoria de referencia: `walking_estado_real_2026-05-24` y `embodiment_auditoria_evidencia_2026-05-24`**.

Esta sección es **autobiográfica del proyecto** y vale como ejemplo del rigor.

### 11.1. El falso éxito reportado

Antes de la auditoría del 2026-05-24, el proyecto reportaba *"9.6m walking en 120s"* — un éxito aparente del G1 con un pipeline de cerebelo-córtex sobre URDF.

### 11.2. La auditoría con evidencia

La inspección encontró:
- El URDF estaba roto.
- El "9.6m" era **caída libre** del robot sobre el escenario, no caminata.
- El robot no caminaba; **gravitaba**.

Esto fue **reportado como éxito** por confusión entre desplazamiento del root y caminar real. La memoria registra: *"resultó artefacto de caída libre sobre URDF roto"*.

### 11.3. La saga timing G1

Después de la auditoría, se trabajó el timing del control:

- Se detectó que el timing 50Hz era causa raíz de un problema.
- Con MJCF + foot box, el G1 caminaba 8.4 segundos pero variable (sim-to-sim gap).
- Esto seguía siendo frágil.

### 11.4. La decisión H1 → G1 con SONIC

La conclusión honesta: el pipeline G1 propio era frágil; el demo H1 con policy pre-entrenada PhysX caminaba INDEFINIDO; **migrar a la combinación G1 + SONIC** (policy whole-body ya entrenada de NVlabs) era la jugada correcta.

**Decisión tomada y validada**: el organismo ahora camina robustamente con SONIC. El pipeline G1 propio queda como **legacy/referencia**, no como sistema activo.

### 11.5. La lección operativa

Andrés escribió en feedback memory:

> *"Feedback: evidencia antes de afirmar éxito — No decir 'funciona/completo/consciente' sin test/output/imagen real. El '9.6m walking' fue caída libre reportada como éxito. Andrés valora honestidad cruda sobre optimismo."*

Esta lección **rige todo el proyecto desde entonces**. Es el principio rector de esta obra.

---

## 12. La iniciativa propia — Pilar 15

**Memoria de referencia: el modo `proactive=True` del cycle_node y embodiment_node**.

### 12.1. Qué hace

Cuando el modo proactive está activo (típicamente en encarnado), el organismo emite `BodyIntent` **sin orden externa** cuando detecta:

- Un perceptema FUP con activación significativa y novedad alta (Pilar 15 = curiosidad).
- Un cambio de contexto que invita a acción (e.g. una persona entró en el campo visual → `wave`).
- Una transición de body_state que sugiere recuperación (de fallen a standing → emitir `stand` para consolidar).

### 12.2. Cómo se sostiene

El ciclo, en cada tick:

1. Calcula `S(t)` y activaciones `a_final`.
2. Si hay perceptemas FUP-alineados con activación significativa Y novelty alta, y no hay orden vigente, emite un `BodyIntent` propio.
3. Lo encola en `body_command_queue`.

Si llega una orden de voz mientras hay un proactive en cola, el sistema **prioriza la orden** (κ alto en deliberativo).

### 12.3. Validación

**En P1.1 del 2026-06-03**: iniciativa propia Pilar 15 activa, validada en modo encarnado G1 SONIC. Diez intents ejecutados; algunos fueron proactives (no ordenados por usuario).

---

## 13. La unidad cuerpo + mente en una sola axiología

Esto cierra el aro con los tomos anteriores. La misma `S` que gobierna lo que el organismo dice gobierna lo que el organismo hace:

1. El **ciclo** (Tomo II) calcula `S(t)` integrando texto, visión y body_state.
2. La **mente F3** (Tomo III) decide cómo responder a una consulta profunda; su decisión se modula por `_fup_fun` del ciclo (G2 — el core consume del ciclo).
3. El **cuerpo** (este tomo) ejecuta intents que producen nuevos `body_state` que entran al siguiente tick del ciclo.

**El bucle es cerrado y la axiología es única.** No hay un "valor mental" y un "valor corporal" — hay UNO. El Maximus orienta tanto la decisión cognitiva como la decisión motora desde la misma raíz.

---

## 14. Frontera honesta del Tomo V

Lo que este tomo afirma con respaldo:
- ✅ El G1 + SONIC funciona en producción — 10 intents ejecutados sobre el G1 SONIC el 2026-06-03 (P1.1).
- ✅ Los $3$ eventos de TD sobre $V_{ESFU}$ del cuerpo real (`walk_forward` $\delta_V = +0.363$, perder balance $\delta_V = -1.408$) validan que el aprendizaje motor desde el cuerpo está activo.
- ✅ El bridge implementa watchdog de velocidad, watchdog de frescura, y E-STOP.
- ✅ Los watchdogs G3 son safety dura, separados del valor.
- ✅ La propiocepción rica G4 (apoyo_firme, esfuerzo_articular) está cableada y dormida por defecto (solo-corporal).
- ✅ El paquete `perceptema_embodiment` pasa 235 tests con cero regresión.

Lo que este tomo NO afirma:
- ⚠️ NO se afirma que Prometheus camine en hardware real. La validación de G1 ha sido en Isaac Sim 5.1. La transferencia a hardware real está fuera del alcance hoy.
- ⚠️ NO se afirma que el organismo "sienta" su cuerpo en sentido subjetivo. La propiocepción es funcional — modula decisión y prosodia — no se reclama qualia.
- ⚠️ NO se afirma que el G1 pueda manipular objetos. El SONIC es whole-body para locomoción + gestos comunicativos; manipulación dexterosa con objetos requiere otro pipeline (no implementado).
- ⚠️ NO se afirma que la safety suite cubra TODOS los escenarios. Geofence y límite de fuerza están pendientes por falta de datos expuestos por SONIC. Se documentan como tales.
- ⚠️ NO se afirma que la migración a otro avatar sea trivial. El contrato BodyIntent y BodyState es estable, pero cada avatar requiere su propio bridge y su catálogo de skills mapeadas a su controlador.

---

*Fin del Tomo V.*

*Próximo: Tomo VI — Razonamiento y cascada LLM.*
