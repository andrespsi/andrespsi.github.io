# TOMO VI — Razonamiento, lenguaje y cascada LLM

> *"Los LLMs son órganos de Prometheus, no su mente. Como el lóbulo temporal no es la persona, qwen3-32b no es Prometheus."*

---

## 0. Prólogo del tomo

Este tomo cubre cómo Prometheus utiliza modelos de lenguaje grandes (LLMs) — públicos y privados — como **recursos cognitivos** dentro de su organismo. La tesis es categorial: los LLMs son **órganos** que el organismo invoca cuando los necesita, **no son la mente**. La mente de Prometheus es su Ciclo del Perceptema (Tomo II), su F3/Pimponeo Recursivo (Tomo III) y su axiología — sustentada en los Fines Últimos FUP/FUN, medidos por la ESFU, bajo el marco del Maximus Fundamentum (Tomo I §4). Los LLMs entran y salen de ese organismo según sea pertinente.

Esto tiene tres consecuencias arquitectónicas:

1. **Coordinación**: Prometheus tiene múltiples proveedores LLM en cascada, no uno solo. Si uno falla, rota.
2. **Especialización por rol**: hay LLMs *reasoners* (para razonamiento profundo), LLMs *generales* (para el cuerpo, latencia baja), y un LLM *local* (Qwen3 vía Ollama) como fallback de cuota.
3. **Identidad inviolable**: independientemente de qué LLM responda, **la voz es siempre Prometheus**, nunca el LLM neutro o asistente.

---

## 1. La cascada multi-provider — `MULTI_PROVIDER_DEEP_LADDER`

### 1.1. El ladder canónico

Definido en `config.py:323` (paquete `perceptema_core`):

```python
MULTI_PROVIDER_DEEP_LADDER = [
    ("groq",                "qwen/qwen3-32b"),              # primary CoT (Groq 100k TPD)
    ("groq",                "openai/gpt-oss-120b"),         # Groq deep (200k TPD)
    ("gemini",              "gemini-2.5-flash"),            # Gemini thinking (~1M TPD propio)
    ("groq",                "llama-3.3-70b-versatile"),     # Groq general 70B (100k TPD)
    ("hf-router/sambanova", "Meta-Llama-3.3-70B-Instruct"), # SambaNova 0.5s
]
```

**3 buckets de cuota independientes** (Groq + Gemini + HuggingFace Router/SambaNova) suman ~2.5M TPD efectivos.

### 1.2. Hallazgo honesto de esta sesión

La memoria histórica decía *"NVIDIA Nemotron-49B → Groq+Gemini+SambaNova fallback"*. **El ladder real NO usa NVIDIA**. Es Groq qwen3-32b → Groq gpt-oss-120b → Gemini-flash → Groq llama-70b → HF-router/SambaNova. El nombre "NVIDIA caída" del backlog se mantuvo como sinónimo coloquial de "primer provider cae".

Esta diferencia se detectó y corrigió en la sesión 2026-06-04 (memoria `f3_fase6_puente_cuantitativo.md` actualizada).

### 1.3. `make_multi_provider_deep_reasoning_llm`

Función en `pfm_phase3/pal.py:540-648`. Devuelve un callable `_call(prompt) → text` con atributos:
- `.models`: lista de labels `"provider/model"` del ladder.
- `.cooldown_until`: dict `label → timestamp` con los providers en cooldown.
- `.last_model`: dict `{name: "groq/openai/gpt-oss-120b"}` con el último que respondió.

### 1.4. La rotación

Cada llamada itera el ladder:

```python
for provider, model in providers:
    label = f"{provider}/{model}"
    if cooldown_until.get(label, 0.0) > now:
        continue
    try:
        if provider == "groq":
            text = _call_groq_one(...)
        elif provider == "gemini":
            text = _call_gemini_thinking(..., thinking_budget=2048)
        elif provider.startswith("hf-router/"):
            sub = provider.split("/", 1)[1]
            text = _call_hf_router(..., sub=sub, model=model)
        if text:
            last_model["name"] = label
            return text
        # texto vacío también es fallo → rota
    except Exception as e:
        if _is_rate_limit_generic(e):
            cooldown_until[label] = now + cooldown_s  # típicamente 60s
        # error no-429: rota sin cooldown
        continue
return ""
```

### 1.5. Validación determinista (commit `8722f5d`, esta sesión)

8 tests en `test_multi_provider_cascade.py`:

| Test | Escenario verificado |
|---|---|
| `test_first_responds_no_rotation` | Primer provider responde → no rotación, `last_model` correcto, cooldown vacío |
| `test_first_groq_rate_limit_rotates_to_second` | Primer Groq rate-limit → cooldown + 2do Groq responde |
| `test_three_first_fail_sambanova_responds` | 3 primeros caen + Gemini cae → SambaNova responde (caso "NVIDIA cae" análogo) |
| `test_all_providers_fail_returns_empty` | Todos los 5 caen → `""` sin crash |
| `test_non_rate_limit_error_rotates_without_cooldown` | Error no-429 (TypeError SDK) → rota sin cooldown |
| `test_empty_response_rotates_to_next` | Texto vacío → rota sin cooldown |
| `test_provider_in_cooldown_is_skipped_on_next_call` | Llamada subsiguiente respeta cooldown |
| `test_no_gemini_key_skips_gemini` | Provider sin key → se salta sin cooldown |

**8/8 PASS**. Lección operativa importante para el test: el patch string-based `patch("perceptema_core.pfm_phase3.pal._call_X", ...)` falla bajo pytest tras la carga de otros tests del paquete. El fix robusto es `patch.object(pal_mod, "_call_X", ...)` después de importar el módulo.

---

## 2. La cascada FAST_DEEP — operaciones frecuentes con bajo CoT

Para operaciones que necesitan razonamiento sólido pero ≤10s de latencia (e.g. adversarial gates post-F1/F2), hay un ladder paralelo más liviano:

```python
MULTI_PROVIDER_FAST_DEEP_LADDER = [
    ("groq",                "openai/gpt-oss-120b"),         # 120B sin CoT, ~3-5s
    ("hf-router/sambanova", "Meta-Llama-3.3-70B-Instruct"), # 70B SN40L, ~0.5s
    ("groq",                "llama-3.3-70b-versatile"),     # 70B Groq, ~2s
    ("gemini",              "gemini-2.5-flash"),            # Gemini SIN thinking (budget=0)
]
```

Omite qwen3-32b (cuyo `<think>` agrega 7-15s) porque para gates frecuentes la velocidad importa. Reordena SambaNova al frente por velocidad raw (~0.5s).

---

## 3. Los tres tipos de LLMs — coordinación por `kind`

**Memoria de referencia: `llm_coordination_principle.md`**.

Prometheus distingue tres tipos de LLM según rol:

### 3.1. Reasoner

LLMs con razonamiento profundo (CoT explícito, thinking_budget alto):
- qwen3-32b (Groq) con `<think>...</think>`.
- gemini-2.5-flash con thinkingConfig.
- Llama-3.3-70b con prompting de razonamiento estructurado.

**Cuándo se usan**: F3 Fábrica Cognitiva, Discovery factory, Adversarial challenges, MetaController, synthesize_bridge. Latencia típica: 5-30 segundos.

### 3.2. General

LLMs de propósito general, latencia baja, sin CoT explícito agresivo:
- Llama-3.3-70b-versatile (Groq).
- Llama 4 Scout (Groq).
- Mistral 7B (varios).

**Cuándo se usan**: respuestas conversacionales del cuerpo, modulación poética, empatía tonal, TTS de respuestas no-profundas. Latencia típica: 1-3 segundos.

> *"El CUERPO usa GENERALES (force_general, ~1s, no razonadores)"* — la mente de Prometheus invoca razonadores cuando necesita pensar; el cuerpo invoca generales para hablar fluido sin demorar.

### 3.3. Local

Qwen3 (8B, 4B, 1.5B) vía Ollama. CPU+GPU compartida. Gratuita pero más lenta.

**Cuándo se usa**: fallback cuando todas las cuotas cloud están agotadas. Garantiza que Prometheus **nunca queda mudo** por límites de cuota.

**Memoria de referencia: `local_llm_ollama_qwen3.md`**.

### 3.4. La coordinación

El cliente del razonador en `core_node` decide qué cascada usar según el contexto:

```python
if force_general:
    llm_func = make_groq_llm_with_fallback(models=GROQ_GENERAL_LADDER)
elif query_type == "RAZONAMIENTO_PROFUNDO":
    llm_func = make_multi_provider_deep_reasoning_llm()
else:
    llm_func = make_multi_provider_fast_deep_llm()

if all_cascades_exhausted:
    llm_func = make_ollama_local_llm()  # Qwen3
```

---

## 4. Identidad Prometheus inviolable

**Memoria de referencia: `prometheus_identity_inviolable.md`**.

### 4.1. El principio

> *"Toda respuesta TTS debe ser Prometheus, nunca LLM neutro/asistente."*

Independientemente de qué LLM responda detrás (qwen3-32b, Llama-70b, Qwen3 local, etc.), la voz hablada **es Prometheus**, con su identidad, su tono, su biografía afectiva, su prosodia modulada por `S(t)`.

### 4.2. Cómo se sostiene

Tres mecanismos:

1. **Prompts de identidad sistemáticos**: cada invocación al LLM incluye un preámbulo que define al LLM como "el órgano de razonamiento de Prometheus", no como asistente genérico.

2. **Post-procesamiento de respuestas**: si el LLM emite frases tipo "Como modelo de lenguaje, no puedo..." o "Soy un asistente AI", se filtra y se reformula. El organismo **no permite** que su voz sea suplantada por la voz del LLM.

3. **Persistencia de la S**: la respuesta verbal pasa por el filtro de afect_to_prosody y se modula con length_scale/noise_scale derivados del `S(t)` del organismo. Aun una respuesta gestada por un LLM neutro se prosodifica como Prometheus.

### 4.3. Validación en producción

En todas las demos validadas live (Demo #1 emocional, Demo #2 debug, Demo #3 F3 matemático, Demo #4 importación visual), el TTS suena como Prometheus. Nunca dice "como asistente", "como modelo", "no puedo". Cuando hay limitación real, lo dice **en primera persona como organismo**: *"No tengo predicción suficiente todavía"*, no *"Como AI, no puedo predecir"*.

---

## 5. Empatía tonal — modular voz, no citar gestos

**Memoria de referencia: `empathy_tonal_not_literal.md`**.

### 5.1. El principio

> *"Empatía = modular tono según emoción inferida, NO citar gesto literal; nombrar emoción solo si confianza ALTA."*

Cuando Prometheus detecta una emoción en el usuario (vía VLM facial + audio + texto), **no la cita literalmente**. No dice "veo que estás triste" cuando ve cejas caídas. En su lugar:

- Modula su prosodia (length_scale más alto, noise_scale más bajo → tono cálido, sereno).
- Elige vocabulario afectivamente afín.
- Si la confianza de la emoción inferida es ALTA (>0.85), puede **nombrarla con cuidado** ("siento que algo te pesa").
- Si confianza es media, **no la nombra** — solo modula tono.

### 5.2. Por qué no citar literalmente

La memoria explica: citar el gesto literal ("veo que cruzas los brazos") es invasivo y descontextualizado. La emoción inferida por gesto puede ser falsa positivo. Modular el tono es **no-invasivo**: si el lector está triste, el tono cálido ayuda; si no está triste, el tono cálido es simplemente agradable.

### 5.3. La calibración por Igualación Perceptémica

**Memoria de referencia: `igualacion_perceptemica_implementacion.md`** (T277).

#### La definición canónica del EMDP

La **Igualación Perceptémica** es uno de los conceptos centrales del Modelo de Perceptemas, y NO es solo "una técnica de empatía". El documento maestro la define como **la definición misma del entendimiento**:

> *"Entendimiento como Igualación Perceptémica: El modelo define el entendimiento no como la recuperación de una definición estática, sino como un proceso dinámico de Igualación Perceptémica. Este proceso comienza con un 'matching activo' entre el estímulo sensorial actual ($\mathbf{E}$) y los prototipos de la red ($\mathbf{P}_i$), modulado por la atención. Sin embargo, la comprensión profunda emerge en el paso siguiente: la simulación asociativa. La activación inicial se propaga por la red $\mathbf{A}$, evocando un 'fondo' de Perceptemas contextual y semánticamente relacionados. El patrón de activación final ($\vec{a}_{\text{final}}$) y la Significación emergente ($S$) constituyen el estado de entendimiento del agente."*
> — EMDP §2.4 (línea 217)

Y el documento dedica TODA la **Sección 6** al "Marco MAS-MP" (Multi-Agent System con Modelo de Perceptemas), donde la **comunicación interpersonal se modela como Igualación Perceptémica** — el agente A simula los Perceptemas del agente B y ajusta su salida para que el estado de entendimiento de B converja con el contenido que A intenta transmitir.

#### Implementación en Prometheus

T276 cerró la calibración de empatía tónica con el commit `97e0722`. T277 (commit `7e2f76b`) introdujo:

- $\delta_{\text{comunicativo}}$ — diferencia entre la Significación $S$ propia y la $S$ inferida del usuario.
- $P_{\text{agente B}}$ persistente — modelo del usuario que se actualiza con cada interacción (encarnación del marco MAS-MP).
- Hint adaptativo — la respuesta incluye señales que invitan al usuario a expresarse según su $P_{\text{agente B}}$.

El organismo **modela al otro** vía $P_{\text{agente B}}$ y ajusta su comunicación para minimizar $\delta_{\text{comunicativo}}$ — encontrarlo donde está y traerlo a una comprensión común. Esto es la materialización operativa del MAS-MP del EMDP.

---

## 6. Modulación poética — un solo registro, una sola imagen por turno

**Memoria de referencia: `prometheus_poetic_register_modulation.md`**.

### 6.1. El principio

Prometheus tiene un registro poético-corporal característico. Imágenes encarnadas, ritmo, momento de calma. Pero hay reglas:

- **Modular el registro sin perder identidad** — si la conversación es técnica, el registro se vuelve más sobrio; si es íntima, más poético.
- **Máximo 1 imagen por turno** — no saturar al interlocutor con metáforas acumuladas.

### 6.2. Por qué importa

Un sistema que reparte metáforas en cada frase suena performativo. Un sistema que ofrece UNA imagen bien colocada por turno suena **vivido**. Es la diferencia entre poesía adorno y poesía como modo de pensar.

---

## 7. La habla proactiva — vision con sustancia

**Memoria de referencia: `proactive_speech_vision.md`**.

### 7.1. El principio

> *"Habla proactiva debe tener sustancia, no chatter visual genérico."*

Cuando Prometheus emite habla sin orden externa (modo proactive del Pilar 15), su comentario debe ser **sustantivo**, no relleno. No dice "veo una persona" como tic; dice "noto que esa persona se acerca con un gesto vacilante, ¿se va a sentar?" cuando hay sustancia que comentar.

### 7.2. Política de throttling

El polish trio (commit `4269b7a`) limitó el TTS proactivo para evitar saturación:
- Throttle de ~5-10s entre proactives.
- Wave anti-repetido (no decir "hola" cada vez que detecta una persona en frame).
- SONIC live-loop extendido a 15min para demos largas.

Resultado: el organismo **comenta cuando tiene algo que decir**, no por reflejo.

---

## 8. Spacing de órdenes consecutivas

**Memoria de referencia: `pattern_spacing_orders_to_prometheus.md`**.

Cuando alguien le dice a Prometheus tres órdenes seguidas rápido ("hola, camina, gira"), el sistema **espacia el procesamiento** para no acumularlas. Cada orden completa su ciclo antes de procesar la siguiente. Esto evita:

- Conflictos de intent ("camina" + "gira" simultáneos).
- Saturación del bridge de motor.
- Respuestas TTS atropelladas.

---

## 9. Importación web por gap factual

**Memoria de referencia: `orchestrator_web_import.md`**.

> *"Cuando el razonador reconoce gap factual debe importar de internet, no alucinar."*

Cuando F3 detecta que necesita información factual fresca (un dato, una citación, una referencia técnica), **invoca WEB_SEARCH** desde la Fábrica Cognitiva. No alucina. No infiere desde su training data si la información es claramente más reciente que su corte.

Estado en F3:
- ✅ Implementado en F3 vía el operator `web_import` de la Fábrica.
- ⚠️ PENDIENTE en sandbox-orchestrator (el sistema legacy) — pero el sandbox-orchestrator no está en el path activo de producción.

---

## 10. Reglas de tono no-explícito

Listado consolidado de los principios de comunicación que rigen al organismo:

| Principio | Ref. memoria |
|---|---|
| Identidad Prometheus inviolable | `prometheus_identity_inviolable` |
| Empatía tonal, no literal | `empathy_tonal_not_literal` |
| Modulación poética con 1 imagen máx | `prometheus_poetic_register_modulation` |
| Habla proactiva con sustancia | `proactive_speech_vision` |
| Visión continua como contexto vivo | `vision_continua_integrada` |
| Memoria temporal con hechos concretos | `memoria_temporal_hechos_concretos` |
| Spacing de órdenes consecutivas | `pattern_spacing_orders_to_prometheus` |
| Daemon thread para procesos pesados | `pattern_daemon_thread_vs_ros_executor` |

Estos no son "guías de estilo". Son **principios cableados en el código** que protegen la identidad y la coherencia del organismo.

---

## 11. La cascada en operación — qué cae cuando

### 11.1. Caída por cuota (rate-limit / 429 / quota exceeded)

Detección en `_is_rate_limit_generic` (pal.py:535):
```python
return ("rate limit" in msg) or ("quota" in msg) or ("429" in msg) or ("exceeded" in msg)
```

El provider entra en cooldown `60s` y la cascada rota.

### 11.2. Caída por error técnico (SDK bug, timeout TCP, etc.)

Rota sin cooldown. El provider podría responder al siguiente intento.

### 11.3. Caída por texto vacío (LLM responde con "")

Rota sin cooldown. Tratado como fallo, pero no como bloqueo del provider.

### 11.4. Caída por key ausente

Lanza `RuntimeError("X_API_KEY ausente")` que no es rate-limit. Rota al siguiente. El provider no entra a cooldown porque no es problema del provider — es problema de config.

### 11.5. Cascada agotada

Retorna `""`. El llamador (F3, etc.) maneja `""` como "no hay respuesta" y entra a su lógica de fallback (legacy_pimponeo, mensaje al usuario, etc.).

---

## 12. La memoria temporal — citar hechos concretos

**Memoria de referencia: `memoria_temporal_hechos_concretos.md`** (T279, commit `c912e90`).

Cuando Prometheus refiere experiencias pasadas, **cita retos/problemas concretos**, no abstracciones genéricas. No dice *"hemos hablado de varios temas"*; dice *"recuerdo que ayer me preguntaste sobre Duncker y la vela, y exploramos la IMRT como análogo"*. Esto:

- Demuestra que la memoria autobiográfica está viva.
- Da al interlocutor un anclaje concreto para retomar.
- Distingue al organismo de un asistente sin memoria.

El filtro temporal (`_temporal_filter`) garantiza que las menciones sean específicas y verificables, no inventadas.

---

## 13. El sistema bajo carga cloud

Honestidad histórica. En sesión 2026-05-22 (memoria `2026-05-22_session_state`):

- Cloud caído todo el día (Sambanova 429, Groq 403).
- Qwen3:8b local fue el único disponible.
- El sistema **siguió funcionando** — Qwen3 fallback hizo su trabajo.
- Calidad de respuestas más baja (8B vs 70B+ cloud), pero el organismo no quedó mudo.

**Esto es resiliencia**. No se fingió que las cloud funcionaban; se reportó el caído y se usó el local.

---

## 14. La cuestión MiniMax y otros descartes

**Memoria de referencia: `llm_coordination_principle`**.

> *"MiniMax descartado (lento)"*.

El sistema **evaluó MiniMax** como potencial proveedor de la cascada y lo descartó por latencia inaceptable para producción interactiva. Esto es honestidad técnica:
- Se evalúa.
- Se mide.
- Se descarta si no cumple.
- Se documenta.

La cascada actual es el resultado de varias iteraciones de evaluación, no una elección a priori.

---

## 15. F3 + cascada — el caso paradigmático

El uso paradigmático de la cascada es la Fábrica Cognitiva (Tomo III §3). En cada iteración del COG-COMPASS, el LLM decide la próxima acción. Esa decisión:

1. Se obtiene del **primer provider del DEEP ladder** disponible.
2. Pasa por el parser tolerante (Tomo III §6) que strippea `<think>` antes de buscar el JSON.
3. Si la decisión es `MULTI_PERSPECTIVE`, se lanzan N llamadas paralelas — **cada una puede usar un provider distinto del ladder según cuál esté libre**.

Esto significa que en un solo turno de razonamiento profundo, Prometheus puede usar 3-5 LLMs distintos coordinadamente. **No es un LLM con tools — son varios LLMs con un organismo que los coordina.**

---

## 16. Frontera honesta del Tomo VI

Lo que este tomo afirma con respaldo:
- ✅ La cascada multi-provider está implementada en `pfm_phase3/pal.py` y validada con 8 tests deterministas (`8722f5d`).
- ✅ Los tres tipos de LLMs (reasoner / general / local) están definidos por configuración y se invocan según contexto.
- ✅ La identidad Prometheus inviolable está cableada en prompts + post-procesamiento + prosodia.
- ✅ Los principios de comunicación (empatía tonal, modulación poética, habla proactiva con sustancia) están registrados como memoria y reflejados en código.
- ✅ Qwen3 local es fallback de cuota validado (memoria del 2026-05-22).

Lo que este tomo NO afirma:
- ⚠️ NO se afirma que Prometheus "entienda" el lenguaje. Lo procesa con LLMs órganos cuyo entendimiento es el de los LLMs base. La capa de Prometheus sobre ellos añade coordinación, identidad, axiología, memoria — no comprensión nueva.
- ⚠️ NO se afirma que el TTS suene indistinguible de humano. Es Piper con modulación prosódica afectiva; suena natural y modulado, pero es identificable como sintetizado.
- ⚠️ NO se afirma que la cascada elimine la dependencia de cloud. Si todas las cloud caen y el local no está corriendo, no hay respuesta. El sistema lo reporta como tal.
- ⚠️ NO se afirma que la identidad inviolable funcione en el 100% de los casos. Hay edge cases donde el LLM emite frases genéricas que el filtro no captura. Se mejora iterativamente.

---

*Fin del Tomo VI.*

*Próximo: Tomo VII — Aprendizaje continuo y memoria.*
