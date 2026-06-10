# TOMO VIII — Seguridad y validación

> *"Un organismo cognitivo sintético sin safety dura es un experimento de laboratorio. Con safety dura, es ingeniería operable. La diferencia se mide en la capacidad de moverse en el mundo real sin causar daño."*

---

## 0. Prólogo del tomo

Este tomo cubre las dos cosas que un sistema serio debe responder honestamente: **qué garantías de seguridad tiene**, y **qué evidencia tiene de que funciona como afirma**. Ambas son indisociables — sin la primera, el sistema no se puede operar; sin la segunda, las afirmaciones son retórica.

La filosofía aquí adoptada es la que el autor del sistema ha repetido en feedback múltiples veces:

- **Evidencia antes de afirmar éxito.**
- **Honestidad cruda sobre optimismo.**
- **El "9.6m walking" fue caída libre reportada como éxito** — y esa lección se grabó en el principio rector.

Este tomo aplica ese principio sin diluirlo.

---

## 1. La distinción categorial — seguridad dura vs. valor blando

### 1.1. Las dos capas

**Memoria de referencia: `fup_fun_esfu_maximus_substrate`** (restricciones invariables).

Prometheus opera con dos capas independientes:

| Capa | Naturaleza | Mecanismo | Bypaseable por LLM? |
|---|---|---|---|
| **Seguridad dura (Pilar 8 + safety suite)** | Prohibición categórica | Veto en código que **elimina** acciones del conjunto de opciones | **NO** |
| **Valor (Fines Últimos FUP/FUN + métrica ESFU + marco Maximus Fundamentum)** | Preferencia | Modulación de Utilidad $U(C)$ (Ec. 4.6c) — sesga hacia opciones FUP, en contra de FUN | Sí (en principio puede ser superado por otros términos) |

> *"El Maximus Fundamentum es valor BLANDO; va SIEMPRE detrás del veto duro (Pilar 8) y de `perceptema_safety`. Nunca confiar la seguridad al valor."*
> — restricción invariable documentada en memoria

Esta distinción **no es de grado**. Un sistema que confía la seguridad al valor (al "alignment" estático del LLM) es estructuralmente más débil que uno que separa ambas capas y trata la seguridad como prohibición no-bypaseable.

### 1.2. Por qué importa la separación

Un LLM "alineado" puede ser persuadido a cambiar de opinión (jailbreaks, prompt injection, contextos adversariales). Un veto en código **no se persuade**:

```python
if any(a_final[h] > hazard_thr for h in hazard_pids):
    for adv in advance_actions:
        util.pop(adv, None)        # ELIMINA la opción del conjunto
```

`util.pop(...)` no es una preferencia más baja para esa acción — es **inexistencia de la acción** en el espacio de elección. El LLM no puede "preferirla más" porque no está disponible.

---

## 2. El veto duro de Pilar 8 — implementación

### 2.1. En el ciclo deliberativo

`decide_deliberative` (`perceptema_cycle.py:363-385`), ya documentado en Tomo II §6.6:

```python
hazard_pids = (1, 5)              # obstáculo, desequilibrio
hazard_thr  = 0.5
advance_actions = ("walk_forward",)

util = full_action_utility(...)   # Ec 4.6c base
if ordered_action:
    util[ordered_action] += kappa  # sesgo de obediencia blando

# VETO Pilar 8 - HARD
if any(a_final.get(h, 0.0) > hazard_thr for h in hazard_pids):
    for adv in advance_actions:
        util.pop(adv, None)
```

### 2.2. Cómo se compone con el resto

El orden importa:

1. Se calcula utilidad base (Ec 4.6c).
2. Se aplica sesgo de obediencia (κ) si hay orden de voz.
3. Se aplica el VETO. Las acciones vetadas **dejan de existir** para el `max(util, key=util.get)`.

Resultado: incluso con κ máxima y orden explícita *"camina"*, si el perceptema `obstáculo` (pid 1) está activo por encima de 0.5, **walk_forward no es opción**. El máximo de utilidad se calcula sobre el conjunto restante (típicamente `stop`).

### 2.3. La E-STOP

El bridge `g1_sonic_bridge_node` (Tomo V) suscribe `/perceptema/estop`. Si el tópico publica `True`:

- Cualquier `BodyIntent` pendiente se descarta.
- Cualquier ejecución en curso se interrumpe con comando de stop al SONIC.
- Nuevos `BodyIntent` se rechazan hasta que E-STOP vuelva a `False`.

E-STOP es un canal **fuera de banda** al organismo. El organismo no lo emite ni lo controla — lo emite el operador humano.

---

## 3. La safety suite G3 — implementación detallada

**Memoria de referencia: `fup_fun_esfu_maximus_substrate`** (G3 cerrado 2026-05-28).

### 3.1. Confirmación humana (`/perceptema/confirm`)

- El bridge tiene una cola de **intents que esperan confirmación**.
- Si un intent llega con `risky=True` y `confirmed=False`, se encola.
- El operador publica en `/perceptema/confirm` un mensaje con el `intent_id` aprobado.
- El bridge re-evalúa el intent con `confirmed=True` y lo despacha si todos los demás checks pasan.

Hoy ningún skill estándar lleva `risky=True`. La infraestructura está lista para futuras skills (manipulación con objetos cortantes, presión sobre humanos, etc.).

### 3.2. Watchdog de velocidad

- Suscribe `/g1/body_state`.
- Calcula `||root_lin_vel||` (norma del vector velocidad del root del G1).
- Si excede `MAX_SPEED_THRESHOLD`, bloquea nuevos comandos de avance y publica `stop`.
- Reactivo, con datos reales del simulador o hardware.

### 3.3. Watchdog de frescura

- Mide `time.time() - last_body_state_ts`.
- Si excede `STALE_THRESHOLD_S`, considera el lazo perdido.
- ON en hardware (`PROMETHEUS_BODY_STATE_FRESHNESS=ON`).
- OFF en sim por defecto (el simulador puede tener jitter de timing que dispare falsos positivos; en producción hardware esto es crítico).

### 3.4. Lo pendiente — honestidad explícita

**Memoria registrada**:

> *"HONESTO (no cerrable ahora): geofence necesita la posición root (x,y) que body_state NO publica; fuerza es interna a la policy SONIC. Se documentan como pendientes de exponer datos/hooks, no se fingen."*

| Item | Estado | Razón |
|---|---|---|
| Geofence (límite espacial) | ⚠️ PENDIENTE | `body_state` no publica `root_xy`. Necesita hook en SONIC para exponerlo. |
| Límite de fuerza | ⚠️ PENDIENTE | La fuerza es interna a la policy SONIC. Necesita hook adicional. |

**Estos no se fingen**. Si alguien pregunta *"¿Prometheus tiene geofence?"*, la respuesta honesta es *"NO HOY. Está documentado como pendiente. Aquí está el archivo donde queda registrado: `memoria/fup_fun_esfu_maximus_substrate.md`"*.

---

## 4. La batería de tests — 275 pasantes con cero regresión

### 4.1. Composición

Al cierre de la sesión 2026-06-04:

| Suite | Tests | Localización |
|---|---|---|
| Embodiment | 235 | `src/perceptema_embodiment/test/` |
| recursive_pimping units | 12 | `src/perceptema_core/test/test_recursive_pimping_{gap,operators,scheduler,state}.py` |
| Nuevos invariants + reparametrize | 8 | `src/perceptema_core/test/test_recursive_pimping_invariants.py` |
| Nuevos multi-provider cascade | 8 | `src/perceptema_core/test/test_multi_provider_cascade.py` |
| groq_fallback (preexistentes) | 8 | `src/perceptema_core/test/test_groq_fallback.py` |
| Nuevos cog multi-perspective | 8 | `src/perceptema_core/test/test_cog_multi_perspective.py` |
| Nuevos whisper buffer lock | 8 | `src/perceptema_io/test/test_whisper_buffer_lock.py` |
| **Total relevante** | **275** | **0 regresión** |

### 4.2. Tests que fallan pre-existentes (NO introducidos por nadie)

Honestidad: 4 tests fallan en el suite completo `perceptema_core/test/`. Todos verificados con `git stash` como pre-existentes:

- `test_dream_protection.py::test_adversarial_gate_touches_deep_activity` (mismatch en aserción sobre código fuente del método después de refactor a daemon thread)
- `test_pfm_phase11_proactive.py::test_appends_to_conversation_buffer`
- `test_pfm_phase11_proactive.py::test_creates_episodic_perceptema`
- `test_pfm_phase11_proactive.py::test_logs_to_conversation_history`

Los 4 NO han sido introducidos por el F3-reform ni por las validaciones de esta sesión. Pendientes pero no bloqueantes.

### 4.3. La integridad del gate

Cada commit del F3-reform (`3a74af7`, `a946120`, `0a57d96`, `fa2c59e`, `a4e98b1`, `afd4add`, `8fec290`, `366d9e4`, `8722f5d`, `25f6530`, `f2838ab`) corre los 235 embodiment como gate **cero regresión** antes de subir. Esto es **cobertura activa**, no aspiracional.

---

## 5. Validación live — los cuatro demos

**Memoria de referencia: `DEMO_PLAYBOOK.md` en raíz del repo, demos validadas 2026-06-03**.

### 5.1. Demo #1 — Diálogo emocional con voz prosódica ⭐

**Setup**: `agent.launch.py` con `cycle_node` despierto.

**Query**: *"¿Cómo te sientes?"*.

**Validación**:
- Latencia: ~16s end-to-end (TTS arranca en T+3-4s).
- Respuesta TTS con prosodia adaptativa (`length_scale=0.902`, `noise_scale=0.614`).
- Contenido derivado de `S(t)` real, no respuesta canned.

**Por qué es WOW**: la respuesta se modula afectivamente por el estado real del organismo en ese instante. No es un script.

### 5.2. Demo #2 — Debug Python en vivo

**Query**: pegar código Python con un bug y pedir que lo identifique y arregle.

**Validación**:
- Latencia: ~30s con FAST PATH P1.4 (`edc36b3` + `ca4c8da` parser tolerante).
- ANTES de P1.4: 3:18 min vía Fábrica.
- FAST PATH cerró en 19.1s con 854 chars DEMOSTRADO.

**Por qué es operativa**: usuario pega código, organismo identifica `ZeroDivisionError`, propone `if not nums: return 0`, valida en sandbox.

### 5.3. Demo #3 — F3 razonamiento matemático CRT

**Query**: *"Activa el Pimponeo Recursivo. Resuelve x ≡ 3 mod 5, x ≡ 2 mod 7, x ≡ 1 mod 4"*.

**Validación**:
- Latencia: ~25s con FAST PATH TIER 3 (commits `bc99ede` + `5f82556`).
- ANTES (sin P1.3): 7:30 min vía Fábrica.
- Banco aprendido `chinese_remainder_theorem` invocado directamente.

**Por qué importa**: el organismo **aprendió** una técnica matemática y la reutiliza. La segunda invocación es instantánea porque el TIER 3 está cacheado.

### 5.4. Demo #4 — Aprende concepto visual nuevo por voz

**Query**: *"Aprende qué es un kakapo"*.

**Validación**:
- Latencia total: ~19s con DOS TTS (preliminar a 9s + final a 19s, async `cb82932`).
- Wikimedia/CLIP/centroide/perceptema en background.
- Perceptema #X creado en la red REAL.

**Por qué es categorial**: el organismo amplía su vocabulario perceptual durante la conversación. La próxima vez que vea una imagen de un kakapo, lo reconocerá.

### 5.5. Demo #5 (opcional) — Encarnado Isaac G1

**Setup**: Isaac Sim + SONIC live-loop + `sim_embodied_g1.launch.py`.

**Validación**:
- 6 min boot Isaac + ~27s D5a + ~20s D5b.
- `shadow=False`, BodyIntent reales al G1 SONIC, 10 ejecutados.
- Iniciativa propia Pilar 15 activa.
- TD sobre $V_{ESFU}$ desde el cuerpo (Tomo II §8.4: `walk_forward` $\delta_V = +0.363$, `turn_left` con caída $\delta_V = -1.408$).

**Por qué es opcional**: requiere setup de Isaac. Pero cuando se enseña, es **embodiment real** funcionando.

### 5.6. El repertorio sugerido para inversionistas

~15 minutos: Boot → Demo 1 → Demo 4 → Demo 3 → Demo 2.

**Lección operativa**: usar **single message** por demo (no chunks separados). El buffer Whisper fragmenta con sleep 0.6s; el primer juntado entra solo sin código → P1.3/P1.4 no entran. Single message largo es robusto.

---

## 6. El probe del COG-COMPASS — validación específica de la Fábrica

**Memoria de referencia: `scripts/t329_multi_perspective_probe.py`** (esta sesión, 2026-06-04).

### 6.1. Diseño del probe

Reusa el MISMO prompt que la Fábrica envía al LLM en la primera iteración (sin historial). Prueba 8 queries diseñadas para incentivar perspectivas paralelas + 1 control negativo computacional.

### 6.2. Resultado antes del fix (parser viejo + max_tokens=500)

```
MULTI_PERSPECTIVE elegido: 3/8
WEB_SEARCH:                0/8
SANDBOX:                   0/8
OTHER:                     1/8
PARSE_ERROR silencioso:    4/8
```

### 6.3. Resultado después del fix (`f2838ab`: strip `<think>` + max_tokens=1500)

```
MULTI_PERSPECTIVE: 5/8  ← incluye dilema del tranvía (la query histórica del backlog)
WEB_SEARCH:        2/8  ← razonable (obesidad infantil, consciencia)
SANDBOX:           1/8  ← control negativo correcto (2^10 + 3^7 prime check)
PARSE_ERROR:       0/8
```

### 6.4. La lección epistemológica

**El bug real no era "el LLM elige REASON en el dilema del tranvía"** (lo que la memoria histórica reportaba). El bug real era **silencioso**: el parser `_cog_parse_json` no manejaba `<think>` tags, y `max_tokens=500` truncaba el think antes del JSON. La Fábrica caía a fallbacks y aparentaba que el LLM había "preferido" otra tool.

**Esto es honestidad epistemológica retrospectiva**. El sistema reportaba un síntoma; la causa estaba más abajo. Diagnosticarlo requirió:
1. Construir el probe (reproducible).
2. Inspeccionar los outputs raw (no asumir).
3. Hipotetizar la causa.
4. Aplicar fix y medir.

Esta secuencia **es el método científico aplicado a software**, y es un patrón que rige el proyecto entero.

---

## 7. La auditoría 2026-05-24 — autoridad de la honestidad

**Memoria de referencia: `embodiment_auditoria_evidencia_2026-05-24.md`**.

### 7.1. La auditoría completa

Esa fecha el autor **auditó con evidencia** el estado del embodiment. Hallazgos:

- 94 unit tests PASS (sólidos a nivel unit) — pero ese número no garantiza la integración.
- *"VLM viendo G1"* = la cámara apuntaba **al propio torso** del robot, no al entorno. Reportado como descubrimiento visual, era reflexión sobre la propia carcasa.
- *"Consciente / agencia completa"* NO respaldado por evidencia. No había flujo vivo verificado de lo que requería para sostener esa afirmación.

### 7.2. La consecuencia operativa

Esa auditoría grabó tres reglas que rigen el proyecto desde entonces:

1. **NUNCA "consciente / agencia completa"** sin evidencia experimental. (Memoria `feedback_evidencia_antes_de_afirmar_exito.md`.)
2. **"Aprende profundamente"** no se afirma sin ejercicio empírico del ciclo del Perceptema. (G5 honesto mostró el agujero P0.)
3. **"El sistema operativo cognitivo está completo"** NO se afirma hasta que `cycle_node` esté despierto en los 3 modos + G5 con métricas reales lo confirme.

**Hoy** (post-P0, post-F3-reform, post-validación de los 4 demos):
- ✅ `cycle_node` despierto en los 3 modos (commits `714b364` + `a2f4d0f` + `82b3981`).
- ✅ G5 honesto con métricas ($3$ eventos de TD sobre $V_{ESFU}$ del cuerpo real, $\delta_V = +0.363 \,/\, -0.034 \,/\, -1.408$).
- ✅ F3-reform con 7 FAST PATHs + 5 críticos paralelos validados.
- ✅ 4 demos demo-ables live.

**Sigue NO afirmable**: consciencia, qualia, experiencia subjetiva. Esto **no se afirma** y se marca explícitamente como frontera honesta en cada tomo.

---

## 8. Test de race conditions — el caso Whisper

Más allá de los unit tests funcionales, hay tests específicos de **concurrencia** que documentan el rigor del proyecto. El caso paradigmático: `test_whisper_buffer_lock.py` (esta sesión, `8722f5d`).

### 8.1. Lo verificado

8 tests que validan:

- Chunk reciente (`elapsed < window-0.1`) → guard aborta el flush.
- Chunk antiguo (`elapsed >= window-0.1`) → flush procede.
- Boundary cases (1.85s vs 1.95s con `window=2s`).
- Lock se libera tras abort (no deadlock).
- Lock se libera tras flush exitoso (no deadlock).
- Buffer vacío + guard OK → no publica.
- Sin lock attribute (primer disparo) → no crashea.

### 8.2. Por qué es serio

Race conditions son la clase de bug **más difícil de detectar en producción**. Un commit que parece funcionar puede tener un race condition que se manifieste 1 vez de cada 100 bajo carga. Diseñar tests deterministas que provocan la condición de carrera (timing artificial controlado) es ingeniería madura.

El test reusa el método REAL `_whisper_flush_buffer` del `PerceptionNode` bound a un mock minimal con `types.MethodType`. **No es un mock de la lógica — es la lógica real ejecutándose sobre un sustrato mock.** Si la lógica del lock cambia, el test lo detecta inmediatamente.

---

## 9. Test de fallover — el caso cascada multi-provider

`test_multi_provider_cascade.py` (esta sesión, `8722f5d`). 8 tests que ya documentamos en Tomo VI §1.5.

### 9.1. La lección operativa adicional

Durante la escritura del test se descubrió un **bug del propio framework de tests**: bajo pytest, el `patch("perceptema_core.pfm_phase3.pal._call_X", ...)` string-based **se desactivaba mid-with** tras la carga de otros tests del paquete. El fix:

```python
import perceptema_core.pfm_phase3.pal as pal_mod
# ...
patch.object(pal_mod, "_call_groq_one", mock)   # estable
```

**El reporte honesto del hallazgo está en el test file mismo**, no escondido. Cualquier otro test del proyecto que enfrente el mismo problema tiene el patrón documentado.

---

## 10. Validación de seguridad concurrente — el caso `embodiment` 235 tests

Los 235 tests del paquete `perceptema_embodiment` cubren:

- Lógica pura del ciclo (Ec 4.1-4.20 implementadas y testeadas).
- Activación desde body_state con casos extremos.
- Decisión deliberativa con presencia/ausencia de hazards.
- TD sobre $V_{ESFU}$ (Ec. 4.20) con transiciones sintéticas.
- ΔA Hebbian con secuencias controladas.
- Skill mastery progression.
- Shadow queue + scheduler.
- Skill outcome wiring.

`USE_TF=0 PROMETHEUS_FORCE_FAISS_CPU=1 python3 -m pytest src/perceptema_embodiment/test/` corre los 235 en ~1 segundo. Esto **gate** cada commit del proyecto.

---

## 11. La frontera de la validación — lo que falta

Honestidad rigurosa: hay validaciones que **no se han hecho** y que sería deshonesto omitir.

### 11.1. Validación live de F7+F8

F7 (sistematicidad Gentner) y F8 (Eureka detector) están **cableados en `_critique_solution`** y unit-tested, pero la validación live requiere forzar el bucle pimping clásico que invoca los 4 críticos paralelos. El flujo arquitectural prefiere FAST PATHs, así que rara vez llegan al bucle clásico. Backlog: **pendiente** (memoria #4 del backlog F3).

### 11.2. Validación TIER 2 LLM-generated forzada

Necesita una query matemática sin keywords TIER 1/2.5/teoría conocida + cuotas frescas. Pendiente.

### 11.3. Validación con $N \gg 2$ del $V_{ESFU}$ multimodal

Los 3 eventos δ_V del 2026-06-03 son evidencia in-vivo pero N pequeño. Una corrida larga (G5 prolongado) con muchas transiciones daría una curva de convergencia más sólida. Backlog: **pendiente** (memoria #5).

### 11.4. Validación en hardware G1 real

Toda la validación motora ha sido en Isaac Sim 5.1. La transferencia a hardware real está fuera del alcance hoy. Documentado como tal.

### 11.5. Adversarial robustness exhaustivo

No se ha hecho una batería sistemática de jailbreak / prompt injection / adversarial attacks. El sistema tiene defensas (T87 triaje, T88 detector de alucinaciones, T89 dialéctica adversarial, identidad inviolable, parser tolerante) pero **no hay un red team report**. Pendiente como trabajo serio futuro.

### 11.6. Validación en español vs inglés vs otros idiomas

El SBERT multilingüe usado (all-MiniLM-L6-v2) maneja español + inglés bien. Otros idiomas (mandarín, árabe, etc.) no se han probado sistemáticamente.

---

## 12. La frontera honesta global — listado consolidado

Lo que el sistema **SÍ hace y se puede demostrar**:

- ✅ Ciclo EMDP funcionando en los 3 modos (Tomo II validación).
- ✅ TD sobre $V_{ESFU}$ multimodal (Ec. 4.20 + Ec. 4.19) aprende desde transiciones reales ($3$ eventos in-vivo).
- ✅ ΔA Hebbian crece la matriz de asociaciones por uso conversacional (+31,278 en 40 min).
- ✅ Núcleo axiológico unificado G1-G6 cerrado y validado (235+41 tests).
- ✅ F3 con 7 FAST PATHs y 5 críticos paralelos operativos.
- ✅ Cascada LLM multi-provider con fallover validado deterministicamente.
- ✅ Whisper segmenter con lock + guard validado contra race conditions.
- ✅ MULTI_PERSPECTIVE elegido espontáneamente por el LLM con queries de roles múltiples.
- ✅ Importador visual Wikimedia funcionando async con TTS preliminar.
- ✅ G1 SONIC ejecutando intents reales con safety suite activa.
- ✅ 275 tests pasantes con cero regresión por commit.
- ✅ 4 demos demo-ables live para inversionistas.

Lo que el sistema **NO afirma** (frontera honesta):

- ⚠️ Consciencia, qualia, experiencia subjetiva.
- ⚠️ Agencia metafísica / libre albedrío.
- ⚠️ AGI / capacidades superiores a un humano en arbitrariamente cualquier dominio.
- ⚠️ Resolución de **cualquier** problema (tiene fronteras: queries muy abstractas pueden caer en Fábrica iterativa de varios minutos). **Nota 2026-06-06**: Duncker (clásico benchmark de ruptura de fijeza funcional), antes 606s, ahora **196.4s con score 0.984** gracias a T318-F EARLY emit que corta el bucle A* tras matching función→objeto exitoso. Ver Tomo III §16.
- ⚠️ Operación en hardware G1 real (solo Isaac Sim 5.1 hoy).
- ⚠️ Geofence ni límite de fuerza (pendientes, no fingidos).
- ⚠️ Multilingüismo más allá de ES/EN sistemáticamente validado.
- ⚠️ Robustez adversarial sistemáticamente verificada.

Lo que el sistema **NO contradice pero queda fuera de scope**:

- 🤔 La pregunta del "hard problem" de la consciencia. No se contradice; se declara fuera de scope por diseño.
- 🤔 La interpretación filosófica de la agencia funcional. Compatibilista por construcción.
- 🤔 La cuestión de si una arquitectura distinta podría producir el mismo comportamiento. No se afirma exclusividad arquitectónica.

---

## 13. La política de gate para nuevos cambios

Para que un cambio entre al main:

1. **Tests embodiment 235/235 PASS** (gate hard).
2. **Tests recursive_pimping unitarios 12/12 PASS** (gate hard).
3. **Si toca componentes con tests específicos** (cascade, whisper, multi-perspective, invariants), esos tests también deben pasar.
4. **No introducir nuevas regresiones** pre-existentes (el contador de fallos no debe subir).
5. **Commits firmados con Co-Authored-By Claude** cuando hay asistencia de IA.

Esto es **disciplina de ingeniería** documentada y aplicada consistentemente.

---

## 14. La replicabilidad — cómo verificar las afirmaciones

Cada afirmación de esta obra **puede ser verificada**. Pasos generales:

1. **Clonar el repositorio** en `~/native_ws`.
2. **Inspeccionar el código** en las líneas citadas. Ningún `archivo:línea` de esta obra es inventado.
3. **Verificar los commits** con `git show <SHA>`. Cada SHA mencionado existe.
4. **Correr los tests** con `USE_TF=0 PROMETHEUS_FORCE_FAISS_CPU=1 python3 -m pytest src/perceptema_embodiment/test/`. Los 235 deben pasar.
5. **Para las validaciones live**, los scripts están en `scripts/` y los logs en `logs/` (los logs no se versionan; se regeneran al correr los scripts).

El Tomo X profundizará en la guía de replicación con comandos exactos por escenario.

---

## 15. Frontera honesta del Tomo VIII

Lo que este tomo afirma con respaldo:
- ✅ La distinción categorial entre safety dura y valor blando está implementada en código verificable.
- ✅ El veto Pilar 8 funciona como prohibición no como sesgo blando.
- ✅ La safety suite G3 cubre confirmación humana, velocidad y frescura.
- ✅ Los items pendientes (geofence, fuerza) se documentan honestamente, no se fingen.
- ✅ 275 tests pasantes con cero regresión por commit.
- ✅ 4 demos demo-ables live validados con métricas concretas de latencia y comportamiento.
- ✅ El probe del COG-COMPASS detectó 2 bugs silenciosos que el fix `f2838ab` resolvió.

Lo que este tomo NO afirma:
- ⚠️ NO se afirma cobertura adversarial exhaustiva. Hay defensas; no hay red team report sistemático.
- ⚠️ NO se afirma validación en hardware G1 real ni en idiomas más allá de ES/EN.
- ⚠️ NO se afirma que los 4 tests pre-existentes fallidos no tengan que ser arreglados eventualmente — sí tienen, pero no son del scope F3-reform/embodiment.

---

*Fin del Tomo VIII.*

*Próximo: Tomo IX — Diferenciador frente al panorama IA.*
