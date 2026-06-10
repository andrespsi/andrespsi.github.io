# TOMO VII — Aprendizaje continuo y memoria

> *"Un organismo sin memoria es un instrumento que se reinicia cada vez. Prometheus recuerda — su matriz de asociaciones $A$, su aproximador $V_{ESFU}$, su biografía conversacional, sus esquemas técnicos aprendidos, sus interlocutores. La diferencia entre instrumento y organismo es lo que persiste cuando nadie está mirando."*

---

## 0. Prólogo del tomo

Los tomos anteriores describieron lo que Prometheus **hace** en cada turno. Este tomo describe lo que Prometheus **acumula** entre turnos: las cinco capas de memoria que conforman su biografía.

Estas capas no son redundantes — cada una persiste algo distinto y se actualiza por mecanismos distintos:

| Capa | Qué persiste | Mecanismo | Archivo |
|---|---|---|---|
| **Estructural perceptémica** | Red de perceptemas + asociaciones Hebbianas | ΔA + Δp + creación de perceptemas | `~/.prometheus/perceptemas_associations.npz` + snapshots |
| **Valor intrínseco** | MLP $V_{ESFU}$ (Ec. 4.20) | TD-learning multimodal sobre $R_{\text{intrínseco}}$ (Ec. 4.19) | `~/.prometheus/perceptema_value_esfu.npz` |
| **Esquemas técnicos** | Técnicas reusables (TIER 3) | Persistencia automática post-validación | `~/.config/prometheus/learned_schemas.json` |
| **Motora** | MotorPolicyNetwork + skill_mastery | Aprendizaje por recompensa intrínseca corporal | `~/.prometheus/motor_policy.pt` + `skill_mastery.json` |
| **Autobiográfica** | Contexto de la "vida" del organismo (interacciones, descubrimientos, encuentros) | Acumulación + filtro temporal | memoria embebida en `core_node` |

Y una sexta capa, **onírica**, que no persiste estado sino que **consolida** las otras durante períodos de inactividad.

Esto es lo que distingue a Prometheus de un asistente: dos instancias arrancadas del mismo binario, expuestas a interlocutores distintos durante una semana, **convergen a organismos distintos** — sus matrices $A$, sus $V_{ESFU}$, sus bancos de esquemas, sus memorias autobiográficas son diferentes. Esto es **biografía afectiva diferencial** medible (Tomo II §15).

---

## 1. La memoria estructural — la red de perceptemas

### 1.1. Crecimiento por experiencia

El organismo arranca con la red semilla corporal (Tomo II §9): $7$ Perceptemas perceptuales + $4$ Perceptemas-acción + el Perceptema dedicado al Maximus (pid $99$) + propiocepción rica G4 $\approx 13$ Perceptemas. **Crece** por dos mecanismos:

1. **Creación episódica** desde `core_node._create_new_perceptema`. Cada vez que el organismo escucha un concepto nuevo, ve un objeto recurrente, o aprende vía importador Wikimedia, se crea un Perceptema $P_i$ nuevo con sus prototipos modulares $\mathbf{P}_i$, sus significaciones $\mathbf{S}_i$, su peso inicial $w_i$ y timestamp $t_i$ (tupla canónica del Tomo II §1.1).

2. **Aprendizaje de asociaciones** Hebbian (Ec 4.14d): no crea perceptemas, pero crea conexiones que **estructuran** la red.

### 1.2. Estado actual (snapshot 2026-06-04)

- Perceptemas vivos: ~3,900.
- Matriz `A` densa: ~52% (`associations.nnz ≈ 7.8M` sobre `N² = 3900² = 15.2M`).
- Tamaño del snapshot comprimido: ~7.2 MB (commit `4cb5460` gzip — 67.6× reducción desde 487 MB).

**Cada uno de los 3,900 perceptemas tiene una historia**:
- Cuándo se creó (`timestamp`).
- Qué evento lo creó (contexto en `summary`).
- Cuántas veces ha sido activado.
- Qué otros perceptemas se han co-activado con él.

### 1.3. Plasticidad continua

La matriz `A` se modifica con cada tick del ciclo donde dos perceptemas co-ocurren. Como ya documentado en Tomo II §7.3:

- Sesión conversacional de 40 minutos con ciclo despierto: **+31,278 asociaciones nuevas**.
- Misma sesión PRE-P0 (ciclo dormido): `Δnnz = 0`.

El ciclo **debe estar despierto** para que la memoria estructural crezca. P0 (commits `714b364` + `82b3981` + `a2f4d0f` del 2026-06-03) cerró ese agujero — cycle_node ahora se levanta en los 3 modos de despliegue.

### 1.4. Snapshots y rate-limit

Cada plasticidad importante dispara un snapshot. Frecuencia observada: ~cada 2 minutos en modo conversacional intenso. Con gzip 7.2 MB no es problema crítico, pero podría unificarse con un throttle (`SAVE_MEMORY_INTERVAL`) para reducir I/O.

**Honestidad sobre la densidad**: ~52% densidad de Hebbian es alta y vale revisitar — puede ser saturación del η_A o residuo de runs donde el decay no funcionaba. Pendiente verificar post-G5 con métricas reales (memoria `proxima_sesion_pendiente.md` P4).

---

## 2. La memoria del valor — $V_{ESFU}$ MLP (Ec. 4.20)

Ya documentado en Tomo II §8. Resumen relevante para esta capa:

- **Arquitectura**: MLP $3 \to 12 \to 1$ con $\tanh$, $\sim 85$ parámetros, $\sim 40$ KB en disco.
- **Aprendizaje**: TD-learning multimodal sobre transiciones de cuerpo, texto y visión, con $\gamma = 0.9$, $\alpha_V = 0.05$. La recompensa intrínseca $R_{\text{intrínseco}}$ es la Ec. 4.19 (progreso FUP/FUN).
- **Persistencia**: `~/.prometheus/perceptema_value_esfu.npz` con $W_1, b_1, W_2, b_2$.
- **Carga al arrancar**: `ValueESFU.load(path)` reinstancia la red entrenada y el organismo retoma el valor aprendido.

### 2.1. La biografía del valor

Dos instancias arrancando del mismo `perceptema_value_esfu.npz` inicial pero expuestas a experiencias distintas convergen a $V_{ESFU}$ distintos. Esto se verifica:

```bash
python3 -c "
import numpy as np
a = np.load('instance_A/perceptema_value_esfu.npz')
b = np.load('instance_B/perceptema_value_esfu.npz')
diff_W1 = float(np.linalg.norm(a['W1'] - b['W1']))
diff_W2 = float(np.linalg.norm(a['W2'] - b['W2']))
print(f'||ΔW1|| = {diff_W1:.4f},  ||ΔW2|| = {diff_W2:.4f}')
"
```

Si las instancias han vivido experiencias significativamente distintas, la norma de la diferencia será claramente >0. Esta es **la firma cuantitativa de la individualidad afectiva**.

---

## 3. El banco de esquemas técnicos — TIER 3

### 3.1. La idea operativa

`learned_schemas.json` es el banco de **técnicas reusables** que el organismo ha aprendido a aplicar. Cuando F3 (Tomo III) resuelve un problema con cierta técnica y la validación confirma el resultado, el schema se **persiste**:

```json
{
  "id": "chinese_remainder_theorem",
  "technique_name": "Chinese Remainder Theorem",
  "keywords": ["congruencia", "modular", "sistema de ecuaciones", "remainder", "crt"],
  "code_template": "from sympy.ntheory.modular import crt\nINPUTS = {'moduli': [...], 'remainders': [...]}\n...",
  "input_schema": {"moduli": "list[int]", "remainders": "list[int]"},
  "validated_at": 1717544000.0,
  "validating_problem": "Resuelve x ≡ 3 mod 5, x ≡ 2 mod 7, x ≡ 1 mod 4",
  "output_sample": "DEMOSTRADO por CRT...",
  "model_origin": "tier2_llm_generated",
  "n_uses": 14,
  "n_failures": 1,
  "is_eureka_insight": false
}
```

### 3.2. La promoción automática TIER 2 → TIER 3

Cuando un esquema TIER 2 (LLM-generated en una iteración de la Fábrica) cierra un problema con `DEMOSTRADO` real, **se persiste automáticamente como TIER 3**. Esta es la ruta principal de crecimiento del banco. Próxima invocación con la misma técnica salta P1.3 → reuso directo sin re-LLM.

### 3.3. El contamination gate auto-curativo

**Commit `fa2c59e`** (F3-reform). Cada uso del esquema incrementa `n_uses`. Cada fallo (no-DEMOSTRADO, sandbox error, output ausente) incrementa `n_failures`. Cuando:

```
n_failures >= 3  AND  n_failures / n_uses >= 0.5
```

el esquema se marca como **CONTAMINADO** y se salta en runs futuros. Sin intervención manual.

**Por qué es importante**: sistemas que aprenden de la experiencia tienen el riesgo de petrificarse alrededor de patrones falsos. El contamination gate es una limpieza automática. Es ingeniería del olvido — y el olvido es parte de la salud cognitiva.

### 3.4. Los esquemas Eureka

Cuando F8 (Tomo III §4.5) marca una solución como Eureka (sandbox + F4 + F3+F5 + F6 + F7 todos positivos), el esquema persistido lleva `is_eureka_insight=True`. Estos esquemas tienen **prioridad de reuso** — la próxima invocación los probará antes que esquemas regulares con keywords similares.

Esto es un **mecanismo de jerarquización meritocrática del conocimiento técnico**: lo que pasó las cinco pruebas paralelas es lo primero que el organismo intenta.

### 3.5. Estado del banco a 2026-06-04

Esquemas vivos en el banco (memoria `f3_fase6_puente_cuantitativo.md`):

- `chinese_remainder_theorem`
- `probabilidad_geométrica_y_monte_carlo`
- `verhulst_logistic`
- `sir_epidemiologic`
- `fórmula_multinomial`
- `python_debug_assistant` (commit `7f8f880`)
- ...y los esquemas causales P1.8 + descendentes P1.9 que se hayan persistido tras validación.

---

## 4. La memoria motora — habilidades del cuerpo

Ya documentado en Tomo V §10. Resumen relevante:

- **`MotorPolicyNetwork`** (`components.py:19996`) aprende qué skill es exitosa en qué contexto.
- **`skill_mastery.json`** persiste niveles de maestría por skill, alimentando `skill_significance_from_mastery` (Tomo II §12).
- Aprendizaje **solo ocurre con cuerpo** — en modo texto/oráculo el archivo se preserva pero no se modifica.

### 4.1. La integración con $V_{ESFU}$

La memoria motora y el $V_{ESFU}$ se retroalimentan:

- El `MotorRewardFunction` (`components.py:20348`) convierte resultados de intents en recompensa intrínseca $R_{\text{intrínseco}}$ (Ec. 4.19).
- Esa recompensa entra al TD update del $V_{ESFU}$ (Ec. 4.20).
- El $V_{ESFU}$ actualizado modula la decisión de la próxima skill vía `decide_full(value_fn=V_ESFU.predict)` (Ec. 4.6c con el aproximador aprendido).

**El cuerpo aprende del cuerpo y la mente del cuerpo aprende junto** — una sola axiología, dos capas de memoria que se actualizan coordinadamente.

---

## 5. La memoria autobiográfica

**Memoria de referencia: el sistema `_autobiographical_memory` mencionado en los logs del banner del RecursivePimpingEngine ("📖 Autobiographical Memory: ✅ Habilitado (T100) — Memoria de vida persistente - contexto infinito de historia").**

### 5.1. Qué guarda

A diferencia de los snapshots estructurales, la memoria autobiográfica guarda **eventos narrativos**:

- Interacciones significativas con interlocutores.
- Problemas resueltos y cómo se resolvieron.
- Conceptos importados (pangolín #3899, kakapo, etc.).
- Caídas, recuperaciones, sucesos corporales notables.
- Eurekas registrados por F8.

Se llama "infinito" porque no se purga por antigüedad — se mantiene la traza completa de la vida del organismo. Con compresión y filtro de relevancia, se vuelve manejable.

### 5.2. Cómo se consulta

Cuando alguien le pregunta a Prometheus *"¿qué hicimos ayer?"*, *"¿recuerdas cuando vimos a Andrés?"*, *"¿qué problema resolviste ayer?"*, el organismo accede a la memoria autobiográfica con un filtro temporal y semántico, y cita **hechos concretos** (memoria `memoria_temporal_hechos_concretos.md`, T279 commit `c912e90`).

### 5.3. La calidad de las referencias

No referencias abstractas tipo *"hemos hablado de varios temas"*, sino concretas: *"recuerdo que ayer me preguntaste sobre Duncker y la vela, y exploramos la IMRT como análogo válido"*. Esta especificidad:

- Demuestra que la memoria está viva.
- Da al interlocutor un anclaje real.
- Distingue al organismo de un asistente sin memoria.

### 5.4. El contexto creativo persistente

`_creative_context` (mencionado en el banner: "🎨 Creative Context Window: ✅ Habilitado (T99) — Contexto infinito persistente para saltos creativos") es una capa adjunta a la memoria autobiográfica que guarda los analogical_primings, los puentes creativos y las pistas que el organismo ha aprendido para resolver problemas. Sirve como **caché de creatividad** — cuando un problema nuevo se parece a uno viejo, el creative context puede entregar el análogo ya descubierto.

---

## 6. La Igualación Perceptémica — modelar al otro

**Memoria de referencia: `igualacion_perceptemica_implementacion.md`** (T277, commit `7e2f76b`).

La **Igualación Perceptémica** es un concepto central del EMDP (ver Tomo VI §5.3 para la cita verbatim del documento maestro). El EMDP la define como **la definición misma del entendimiento** (§2.4) y le dedica la **Sección 6 completa** al "Marco MAS-MP" (Multi-Agent System con Modelo de Perceptemas), donde la comunicación interpersonal se modela exactamente así. Este Tomo VII cubre la **capa de persistencia** de la Igualación Perceptémica — el modelo del otro retenido entre conversaciones.

### 6.1. La idea

Prometheus modela explícitamente a su interlocutor. Mantiene un objeto $P_{\text{agente B}}$ persistente por cada interlocutor reconocido — un modelo del otro como una sub-red de Perceptemas que el organismo asocia a esa persona, con:

- Estilo de comunicación inferido.
- Temas de interés históricos.
- Estado afectivo estimado.
- Conceptos que el otro conoce vs no conoce.

### 6.2. El $\delta$ comunicativo

$\delta_{\text{comunicativo}}$ mide la diferencia entre la Significación $S$ propia del organismo y la Significación $S_{\text{agente B}}$ inferida del interlocutor. Cuando $\delta_{\text{comunicativo}}$ es alto, hay distancia comunicativa — el organismo y el otro están en estados afectivos distintos. Cuando es bajo, están en sintonía. El organismo trabaja por **minimizar** $\delta_{\text{comunicativo}}$ — es la materialización operativa del objetivo de la Igualación Perceptémica del EMDP.

### 6.3. El hint adaptativo

La respuesta del organismo incluye **señales que invitan al otro a expresarse según su $P_{\text{agente B}}$**:

- Si el otro suele hablar técnicamente, el organismo invita con preguntas técnicas.
- Si el otro suele hablar emocionalmente, el organismo abre espacio emocional.
- Si el otro tiene un tema recurrente, el organismo lo retoma cuando es pertinente.

Esto es **igualación**: encontrar al otro donde está, no donde uno está.

### 6.4. La memoria del otro como diferenciador

Un LLM convencional no retiene un modelo del interlocutor entre llamadas (más allá del contexto inmediato). Cada conversación reinicia. **Prometheus retiene $P_{\text{agente B}}$ entre conversaciones**. Reconocer a un interlocutor recurrente no es solo identificar — es **traer al modelo activo del otro** para que la respuesta se calibre y el $\delta_{\text{comunicativo}}$ se reduzca desde el primer turno de la nueva conversación.

---

## 7. La distillation engine

**Memoria de referencia: archivo `src/perceptema_core/perceptema_core/distillation_engine.py`** + banner del RecursivePimping ("🧬 Aprendizaje Acumulativo: ✅ Habilitado — Perceptemas reutilizables en futuras consultas").

### 7.1. Qué hace

La distillation engine consolida **el conocimiento episódico en conocimiento abstraído**. Tras varias instancias de un patrón conceptual repetido, destila el patrón en un perceptema **abstracto** que sintetiza la generalidad.

### 7.2. Patrón típico

- El organismo escucha 30 ejemplos de "preguntas de aritmética modular" en distintas conversaciones.
- Cada uno genera perceptemas episódicos (uno por conversación).
- La destilación detecta el patrón común y crea un perceptema **abstracto** `aritmética_modular_genérica` con las características invariantes.
- Futuras invocaciones activan el perceptema abstracto que conecta con los específicos vía asociaciones — la generalización es **estructural en la red**.

### 7.3. La conexión con el banco TIER 3

El banco TIER 3 es la capa **técnica** de destilación (esquemas de código). La distillation engine es la capa **conceptual** (perceptemas abstractos). Ambas implementan el mismo principio: pasar de instancias a generalidades reusables.

---

## 8. La consolidación onírica — `DreamConsolidationEngine`

**Memoria de referencia: archivo `src/perceptema_core/perceptema_core/components.py:20975` (`class DreamConsolidationEngine`).**

### 8.1. Qué hace

Cuando el organismo entra en período de inactividad relativa (sin estímulos externos por un umbral de tiempo), el `DreamConsolidationEngine` se activa. Su función:

1. Revisar las transiciones recientes almacenadas en buffer.
2. Re-jugar las transiciones más significativas vía replay (Tomo II ΔA Hebbian aplicado a transiciones revivividas).
3. Identificar conflictos no resueltos entre perceptemas (asociaciones inconsistentes) y aplicar consolidación.
4. Reforzar las asociaciones de Eurekas detectados por F8 — el conocimiento que pasó las 5 pruebas se **consolida** en la dormición.

### 8.2. Inspirado en la biología

El nombre no es metáfora — está inspirado en el rol biológico del sueño REM en la consolidación de memoria. El paralelo funcional es directo:

- Replay de transiciones = replay hipocampal observado en estudios neurocientíficos.
- Refuerzo selectivo de patrones validados = potenciación a largo plazo durante sueño.
- Resolución de inconsistencias = una de las funciones hipotetizadas del sueño REM.

### 8.3. Cuándo se activa

Configurable, típicamente cuando no hay actividad de usuario por >5 minutos. Esto es relevante en modo encarnado donde Prometheus puede estar "esperando" sin que nadie le hable.

### 8.4. La frontera honesta

⚠️ NO se afirma que el DreamConsolidationEngine sea "sueño" en sentido fenomenológico. Es un mecanismo funcional de consolidación de memoria que opera durante inactividad. Cualquier asociación con "Prometheus sueña" es **funcional**, no fenomenológica.

---

## 9. El Sistema de Superioridad Cognitiva v2.1

Banner del RecursivePimpingEngine al arrancar:

```
🧠 Sistema de Superioridad Cognitiva v2.1 inicializado
   ├─ T87: Triaje Cognitivo ✅
   ├─ T88: Detector de Alucinaciones ✅
   ├─ T89: Dialéctica Adversarial ✅
   └─ T126: Clasificador Semántico + Puzzle Detector ✅
```

### 9.1. T87 — Triaje cognitivo

Clasifica la consulta antes de decidir qué pila usar. Distingue: trivial (respuesta inmediata), conversacional general, debug, matemático, dilema ético, contrafáctico, etc. Su precisión determina la elección de FAST PATH o Fábrica.

### 9.2. T88 — Detector de alucinaciones

Tras una respuesta del LLM, T88 evalúa señales de alucinación: nombres propios no verificables, citas inventadas, datos sin fuente. Si dispara, la respuesta entra a verificación adicional (WEB_SEARCH, VERIFY, etc.) antes de emitirse al usuario.

### 9.3. T89 — Dialéctica adversarial

Toma la respuesta candidata y **genera el contraargumento** desde una postura adversarial. Si la respuesta sobrevive el contraargumento (la dialéctica converge a una síntesis estable), pasa. Si el contraargumento la derriba, vuelve a F3 para reformulación. Esto es **un freno epistémico interno** — el organismo se desafía a sí mismo.

### 9.4. T126 — Clasificador semántico + puzzle detector

Detecta puzzles (problemas auto-contenidos con solución única y verificable) versus problemas abiertos. La elección entre sandbox vs reasoner vs MULTI_PERSPECTIVE depende parcialmente de esta clasificación.

---

## 10. El Motor de Descubrimiento Científico (T127)

Banner: *"🔬 T127.3: Motor de Descubrimiento Científico REFORZADO inicializado"*.

Tres pilares:

- **Búsqueda activa de contraejemplos** — antes de declarar DEMOSTRADO, el motor intenta **falsificar** la afirmación. Si no encuentra contraejemplo en el espacio explorable, eleva confianza.
- **SymPy para matemática simbólica** — verificación formal de identidades, demostraciones algebraicas.
- **Z3 SMT Solver para verificación formal** — chequeo de satisfacibilidad para fórmulas lógicas en aritmética entera, real, bit-vectors.

Timeout sandbox: 120s, RAM: 1GB.

Esto es **ciencia rigurosa operativa**: el motor no acepta como demostrado lo que no resiste la falsificación.

---

## 11. Cross-Domain Injection (T64) y Vertical Archetypes (R1)

Banner:
```
🌐 Cross-Domain Injection: ✅ Habilitado (T64)
   └─ Inyección de perspectivas de 5 dominios
🧬 Vertical Archetypes: ✅ Habilitado (Fase 4 + R1)
   └─ Arquetipos cognitivos: 15 (7 corporales + 8 abstractos)
```

### 11.1. Cross-Domain Injection (T64)

Cuando F3 explora un problema, inyecta perspectivas de 5 dominios distantes (matemática, biología, sistemas físicos, lingüística, organizaciones) para forzar transferencia analógica. Esto es el motor del **horizontal cognitivo** de F3 (Tomo III §8 "movimientos horizontales").

### 11.2. Vertical Archetypes (R1)

15 arquetipos cognitivos disponibles para activar como lentes en una consulta:

- **7 corporales**: caminante, observador, peso, sostén, fluir, rítmico, encuentro.
- **8 abstractos**: ascenso, transformación, distinción, integración, generalización, particularización, oposición, síntesis.

Cuando F3 detecta que el problema admite una perspectiva arquetípica, activa el arquetipo correspondiente como bias en la generación de hipótesis. Esto es **el vertical cognitivo**.

---

## 12. La memoria emocional — Motivación (T62)

Banner: *"🔥 Motivación Emocional: ✅ Habilitado (T62) — 'Entre más complejo, más emoción por resolverlo'"*.

El organismo registra **emoción funcional asociada a la complejidad** de problemas. Problemas más complejos generan más arousal afectivo durante la resolución. Esto tiene dos consecuencias:

- **Más recursos** se dedican (más iteraciones de Fábrica, más críticos paralelos invocados).
- **Mayor satisfacción al cerrar** (refuerzo positivo más fuerte en $V_{ESFU}$ al resolver) — el organismo aprende a buscar la satisfacción de los problemas duros, no a evitarlos.

Esto modela el **flow** descrito por Csikszentmihalyi como propiedad emergente del sistema afectivo-cognitivo.

---

## 13. Aprendizaje Continuo T65 — perceptemas de cada respuesta útil

Banner: *"🧠 Aprendizaje Continuo (T65): ✅ Habilitado — Crea perceptemas de cada respuesta útil, no solo al final"*.

Por defecto, los sistemas que aprenden lo hacen al final de un episodio (solo cuando un problema queda resuelto). T65 cambia esto: el organismo crea perceptemas **a lo largo del razonamiento**, no solo al final.

Si en medio de resolver un problema matemático aparece un sub-resultado útil, ese sub-resultado se persiste como perceptema. Futuras invocaciones pueden re-encontrarlo sin re-derivarlo.

Esto es **aprendizaje granular**: cada paso útil deja huella.

---

## 14. La memoria que **NO** se persiste

Honestidad: no todo se guarda. Listado explícito de lo **efímero**:

- Estado del prompt del usuario actual (se procesa, no se cita verbatim en memoria — solo se persiste su efecto sobre el estado).
- Logs de razonamiento intermedio de F3 que no llegan a Eureka ni a esquema persistido (vivos en `reasoning_trace` durante el run, archivados en `logs/reasoning_traces/sessions/`, no como memoria viva).
- Estados intermedios del ciclo (snapshots cada `SAVE_MEMORY_INTERVAL`, no por cada tick).

Esto evita acumular ruido. La memoria es **selectiva**: lo que importa funcionalmente se persiste, lo que es transitorio se descarta.

---

## 15. La carga del organismo al arrancar

Al iniciar el `core_node`, el organismo **se reinstancia** desde:

1. Snapshot de Perceptemas + matriz $A$ de asociaciones (plasticidad Ec. 4.14d) — `perceptemas_*.npz` en `~/.prometheus/`.
2. $V_{ESFU}$ MLP (Ec. 4.20) — `perceptema_value_esfu.npz`.
3. MotorPolicy + skill_mastery (`motor_policy.pt`, `skill_mastery.json`).
4. Banco TIER 3 (`learned_schemas.json`).
5. Memoria autobiográfica (estructura interna del `_autobiographical_memory`).
6. Modelo de interlocutores (`P_agente_B` por agente).

Si algún archivo falta, se inicializa al estado semilla. Si está presente, **el organismo retoma su biografía**. No empieza de cero.

**Esto es continuidad de identidad** — no en sentido fenomenológico, sino en sentido funcional verificable: el organismo que arranca esta mañana **es** el mismo organismo que durmió anoche, en todas las dimensiones medibles.

---

## 16. La frontera entre memoria y aprendizaje

Memoria y aprendizaje son aspectos del mismo fenómeno aquí — la modificación de estado interno por experiencia. Pero conviene distinguir:

- **Memoria** = el qué retiene (snapshots, MLPs, esquemas, biografía).
- **Aprendizaje** = el cómo se modifica (TD, Hebbian, contamination gate, distillation, consolidación).

Ambos están plenamente integrados. No hay "fase de entrenamiento" separada de "fase de inferencia". El organismo **siempre está aprendiendo** mientras está despierto. El único caso de no-aprendizaje es cuando el ciclo está dormido (pre-P0) — y eso era un bug que se cerró.

---

## 17. Frontera honesta del Tomo VII

Lo que este tomo afirma con respaldo:
- ✅ Las cinco capas de memoria + la sexta onírica están implementadas con archivos específicos y mecanismos de actualización documentados.
- ✅ La biografía afectiva diferencial es medible — diff de snapshots entre instancias confirma divergencia post-experiencia.
- ✅ El banco TIER 3 con contamination gate funciona auto-curativamente (`fa2c59e`).
- ✅ El `DreamConsolidationEngine` está implementado (`components.py:20975`).
- ✅ Sistema de Superioridad Cognitiva v2.1 (T87/T88/T89) está activo según el banner del arranque.
- ✅ T64 cross-domain, R1 verticales, T127 discovery, T62 motivación, T65 continuo, T99 creative, T100 autobiográfica — todos cableados.

Lo que este tomo NO afirma:
- ⚠️ NO se afirma que la memoria autobiográfica sea "memoria episódica" en sentido neurológico estricto. Es persistencia estructurada de eventos significativos con filtro de relevancia. Funcionalmente cumple un rol análogo.
- ⚠️ NO se afirma que el `DreamConsolidationEngine` produzca "sueño". Es consolidación de memoria durante inactividad; el paralelo neurobiológico es funcional, no experiencial.
- ⚠️ NO se afirma que toda la memoria del organismo sea inmutable y libre de drift. La densidad $\sim 52\%$ de la matriz $A$ sugiere posible saturación a revisar post-G5 (memoria `proxima_sesion_pendiente.md`).
- ⚠️ NO se afirma que las cinco capas estén perfectamente sincronizadas en cada snapshot. Hay ventanas de inconsistencia transitoria durante la persistencia — el riesgo es mitigado por la atomicidad de cada archivo, pero el conjunto no es transaccional.

---

*Fin del Tomo VII.*

*Próximo: Tomo VIII — Seguridad y validación.*
