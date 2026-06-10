# TOMO IV — Percepción multimodal

> *"Lo que entra a la mente de un organismo es lo que el organismo es capaz de percibir. Prometheus oye con Whisper, ve con CLIP y YOLO y VLMs, siente con el body_state del cuerpo, y aprende a ver lo que aún no sabe nombrar."*

---

## 0. Prólogo del tomo

Los Tomos II y III describieron el motor cognitivo y el motor de razonamiento profundo. Este tomo cubre **qué entra como insumo** a esos motores. La percepción de Prometheus es continua, multimodal e integrada: continua porque no espera turnos; multimodal porque combina audio, visión, propiocepción y texto en la misma Significación $S$; integrada porque cada respuesta del organismo se construye a partir de **toda** la percepción activa, no solo del último mensaje del usuario.

### Fundamentación en el EMDP — Etapa 1 del Ciclo del Perceptema

Lo que este tomo documenta es la **construcción del input sensorial $\mathbf{E} = \{E_{\text{mod}}\}$** que alimenta la Etapa 1 del Ciclo del Perceptema (Tomo II §4). El documento maestro del EMDP define:

> *"$\mathbf{E} = \{E_{\text{mod}}\}$. Es el input sensorial que el agente recibe en un instante, ya pre-procesado por los sistemas sensoriales y descompuesto por modalidad. Cada $E_{\text{mod}}$ es un vector en su espacio perceptual correspondiente ($\mathcal{E}_{\text{mod}}$) que captura las características relevantes percibidas a través de ese canal. Es la 'realidad percibida' que sirve de entrada al ciclo cognitivo."*
> — EMDP línea 476

Una decisión arquitectónica crucial del EMDP es la **estructura modular** para la representación de la experiencia, fundamentada en la especialización funcional del cerebro. En lugar de tratar la percepción como un bloque único, el modelo la descompone por canal sensorial. En Prometheus esto se materializa como:

- $E_{\text{linguistic}}$ — embedding SBERT 384D del texto/transcripción (Whisper).
- $E_{\text{visual}}$ — features de CLIP/YOLO de la imagen (cámara real o sim).
- $E_{\text{proprioceptive}}$ — body_state del G1 (`joint_pos`, `root_lin_vel`, `foot_contacts`).
- $E_{\text{interoceptive}}$ — proyección del EmotionalDynamicsEngine.

Cada canal alimenta el matching modular $\text{sim}_{i,\text{mod}}$ contra los prototipos $\vec{p}_{i,\text{mod}}$ de cada Perceptema (Ec. 4.1, Tomo II §4.1). La **atención intramodal** $W_{att,i,\text{mod}}$ pondera la importancia de cada similitud (Ec. 4.1.1b–4.1.2).

Este tomo cubre cómo se construyen esos vectores $E_{\text{mod}}$ antes de que entren al Ciclo.

### El alcance de este Tomo

El paquete responsable es `perceptema_io`, y su nodo principal es **`PerceptionNode`** (versión actual *v3*) en `src/perceptema_io/perceptema_io/perception_node.py`. Es un archivo grande ($\sim 2500$ líneas) que agrega audio, visión y cualquier transcripción que llegue por tópico.

---

## 1. Visión continua integrada — el principio rector

**Memoria de referencia: `vision_continua_integrada.md`**.

En sistemas convencionales, la visión es **activada bajo demanda**: el usuario pregunta "¿qué ves?" y el sistema describe. Entre preguntas, la visión es invisible para la respuesta.

En Prometheus, **la visión vive continuamente como contexto en TODA respuesta**. Si el usuario pregunta "¿cómo te sientes?", la respuesta puede incluir "estoy notando que hay una persona caminando frente a mí, eso me genera algo de arousal". Si el usuario dice "te voy a contar algo", la respuesta puede integrar lo que el organismo está viendo en ese momento como parte de la comprensión multimodal.

Esto se sostiene por dos decisiones arquitectónicas:

1. **`PerceptionNode` publica detecciones y embeddings visuales en tópicos ROS continuamente**, no solo cuando se pregunta.
2. **El `core_node` integra el estado visual reciente al construir cualquier respuesta**, no solo respuestas explícitamente visuales.

El commit de referencia que cerró esta integración fue `f1c47f9` (T285). Antes de él, la visión era pre-fluido — generaba descripciones puntuales bajo demanda. Después, la visión es **contexto vivo**.

---

## 2. Tres principios derivados

### 2.1. Anchors antes de descripción

**Memoria de referencia: `vision_anchors_yolo_clip.md`** (T282, commit `b3ee476`).

Cuando se le pide al VLM (Vision-Language Model) describir lo que ve, no se le pide en frío. Se le entrega **primero las detecciones de YOLOv8 + CLIP como ground truth**:

```
[Anchors detectados por YOLO: persona (0.87), libro (0.62), mesa (0.74)]
[CLIP confirma: este objeto es probablemente un libro abierto]
Ahora describe lo que ves usando estos anchors como base.
```

**Por qué importa**: los VLMs alucinan objetos que no están y omiten objetos que sí están. Los anchors YOLO+CLIP les dan una base verificable. La descripción resultante es más fiel y menos vulnerable a confabulación.

### 2.2. Predicción visual desde el PFM (no razonamiento libre)

**Memoria de referencia: `prediccion_visual_pfm.md`** (T283 Fase 2, commit `9720c84`).

Cuando alguien pregunta "¿qué crees que verás en un momento?" o "¿qué viene después?", la respuesta **no es razonamiento libre del LLM**. Es el resultado de:

- El modelo predictivo del PFM (`InternalWorldModel` en `components.py:826`) que produce un `δP` esperado a partir del frame actual.
- La trayectoria de YOLO sobre los frames recientes que indica dirección y velocidad de los objetos.

El LLM solo **verbaliza** la predicción que el sistema ya hizo con su modelo del mundo. Si el sistema no tiene predicción suficiente (frame muy reciente, modelo no entrenado en este dominio), responde con honestidad: *"No tengo predicción suficiente para esto, solo puedo decir que..."*.

**Diferencia categorial**: un LLM solo "imagina" qué podría venir. Prometheus tiene **un componente predictor real** cuya salida verbaliza.

### 2.3. Lista YOLO directa para "qué objetos detectas"

**Memoria de referencia: `lista_yolo_directa.md`** (T284 Fase 3, commit `9837ce3`).

Cuando alguien pregunta "¿qué objetos detectas?", la respuesta es **una lista traducida de YOLO con posición y confianza**, no prosa libre del VLM:

```
Detecto:
- persona (87%) — centro
- libro (62%) — abajo a la izquierda
- mesa (74%) — fondo
```

El VLM se reserva para descripciones interpretativas; para detección directa, **YOLO es la verdad**. Esto evita el sesgo del VLM hacia descripciones poéticas o elaboradas cuando el usuario solo pide datos.

---

## 3. La cascada VLM — Gemini Vision + Groq Vision

Cuando se requiere descripción visual (interpretación más allá de lista de detecciones), Prometheus invoca una **cascada de VLMs**:

1. **Gemini Vision** (primario): rapidez, calidad descriptiva alta, multilingüe.
2. **Groq Vision** (fallback): si Gemini está en cooldown por cuota.

La cascada es paralela en filosofía a la cascada de reasoners del Tomo III: cooldown por proveedor + rotación + sin pérdida de contexto. La diferencia es que para VLMs no hay tantos proveedores serios como para LLMs de texto, así que la cascada es más corta.

**Política de invocación**: el VLM se invoca cuando:
- La consulta pide descripción visual ("describe lo que ves").
- La consulta es introspectiva y la visión está activa con contenido relevante.
- El organismo decide proactivamente comentar algo que ve (Pilar 15, modo encarnado).

**Política de NO-invocación**:
- Para "qué objetos detectas" → YOLO directo (sección 2.3).
- Para "qué crees que verás" → PFM predictor + YOLO trayectoria (sección 2.2).
- Para chitchat sin relevancia visual → no se invoca (ahorra cuota y latencia).

---

## 4. El pipeline YOLO + CLIP

### 4.1. Detección YOLOv8

`_detect_objects_yolo` (perception_node.py:1159) recibe la imagen BGR de OpenCV y devuelve una lista de detecciones:

```python
[
  {"label": "person", "confidence": 0.87, "bbox": [x1, y1, x2, y2], "class_id": 0},
  {"label": "book", "confidence": 0.62, "bbox": [...], "class_id": 84},
  ...
]
```

El modelo YOLOv8 corre **on-device** en GPU si está disponible, en CPU si no. Latencia típica en RTX 4060: ~30-50ms por frame; en CPU varía según resolución.

### 4.2. Clasificación CLIP zero-shot

`_classify_with_clip` (perception_node.py:1084) hace classification **open-vocabulary**:

```python
clip_result = self._classify_with_clip(
    cv_image, bbox, candidate_labels=["libro abierto", "libro cerrado", "revista"]
)
```

CLIP compara el crop del bbox contra cada label candidate en el espacio multimodal y devuelve la similitud coseno por label. Esto permite **clasificación más fina que el vocabulario de COCO** que YOLO usa.

**Uso típico**: YOLO detecta "book" (genérico); CLIP refina a "libro abierto" o "revista" según el crop. Esta refinación entra al estímulo visual del ciclo.

### 4.3. Backbone de visión + proyección adaptativa

`_preprocess_image` (perception_node.py:1057) extrae features del backbone (CLIP visual o similar) y aplica una **proyección adaptativa** si la dimensión no coincide con `N_DIM_PERCEPTUAL['visual']`:

```python
features = self.vision_model(t_img)
if self.vision_projection is not None:
    features = self.vision_projection(features)
return features.squeeze(0).cpu().numpy()
```

El resultado es un embedding visual de dimensión garantizada que se publica como estímulo visual al ciclo (que lo recibe como `E['visual']`).

---

## 5. Whisper segmenter — lock + guard de elapsed

**Memoria de referencia: el commit `d8ae297` del 2026-06-01** (validado in-situ con tests deterministas el 2026-06-04, commit `8722f5d`).

### 5.1. El problema

El VAD (Voice Activity Detection) corta el audio a 1.5s de silencio. Una oración larga como *"Activa el Pimponeo Recursivo. Resuelve x ≡ 3 mod 5, x ≡ 2 mod 7..."* se parte en varios **chunks** consecutivos. Si cada chunk dispara el pipeline por separado, llega el comando inicial sin el problema, o el problema sin el comando.

### 5.2. La solución — buffer juntador con ventana

`_transcription_callback` (perception_node.py:963) implementa un **buffer juntador**:

```python
self._whisper_buffer = (self._whisper_buffer.rstrip() + " " + text).strip()
self._whisper_last_chunk_ts = time.time()
# Cancelar timer anterior; crear nuevo timer que dispare en WHISPER_JOIN_WINDOW (2s)
self._whisper_flush_timer = self.create_timer(self._WHISPER_JOIN_WINDOW, self._whisper_flush_buffer)
```

Cada chunk reinicia el timer. Si pasan `WHISPER_JOIN_WINDOW=2s` sin nuevos chunks, el flush se ejecuta y despacha el buffer acumulado al pipeline.

### 5.3. El bug que el lock + guard resolvió

`destroy_timer` en ROS 2 **no es síncrono**. Un timer cancelado puede dispararse igual antes de ser realmente destruido. Sin protección, esto causa:

- Chunk 1 llega → buffer = "chunk 1", timer 1 creado.
- Chunk 2 llega antes de 2s → buffer = "chunk 1 chunk 2", cancela timer 1, crea timer 2.
- Pero timer 1 **dispara igual** porque `destroy_timer` no fue síncrono.
- Timer 1 despacha el buffer a medias.
- Timer 2 dispara después con buffer vacío o reset prematuro.

### 5.4. El fix — threading.Lock + guard temporal

`_whisper_flush_buffer` (perception_node.py:1011-1047):

```python
def _whisper_flush_buffer(self):
    if not hasattr(self, "_whisper_lock"):
        return
    with self._whisper_lock:
        elapsed = time.time() - (self._whisper_last_chunk_ts or 0.0)
        if elapsed < (self._WHISPER_JOIN_WINDOW - 0.1):
            self.logger.debug(f"⏭ flush abortado: solo {elapsed:.2f}s desde último chunk; otro timer activo")
            return
        # ... drenar buffer y despachar ...
```

Dos protecciones:
- **`threading.Lock`**: garantiza que `_whisper_buffer + _whisper_flush_timer + _whisper_last_chunk_ts` se actualicen atómicamente, evitando race conditions entre el callback (un hilo) y el flush (otro hilo del executor ROS).
- **Guard de elapsed**: aborta el flush si pasó **menos de 1.9s desde el último chunk**. Si `destroy_timer` falló y el timer viejo se ejecuta de todos modos, el guard atrapa y aborta.

### 5.5. La validación determinista (esta sesión, `8722f5d`)

8 tests en `test_whisper_buffer_lock.py` que reusan el método real `_whisper_flush_buffer` bound a un mock minimal con `types.MethodType` (sin levantar rclpy):

| Test | Verifica |
|---|---|
| chunk_arrived_too_recent_aborts_flush | elapsed=0.5s < 1.9s → guard ABORTA, buffer intacto |
| window_fully_elapsed_proceeds_to_publish | elapsed=2.5s → flush PROCEDE y despacha |
| elapsed_just_below_threshold_aborts | elapsed=1.85s < 1.9s → ABORTA (boundary -) |
| elapsed_just_above_threshold_proceeds | elapsed=1.95s ≥ 1.9s → PROCEDE (boundary +) |
| lock_released_after_abort | tras abort, otro thread puede acquire en <0.2s |
| lock_released_after_successful_flush | tras flush, lock liberado |
| empty_buffer_skips_publish | buffer vacío + guard OK → no publica nada |
| no_lock_attribute_returns_without_crash | primer disparo antes del primer chunk → no crashea |

**8/8 PASS**. Esto cierra la "PENDIENTE validación live" que la memoria histórica `f3_fase6_puente_cuantitativo` registraba desde 2026-06-01.

---

## 6. Audio in: VAD + Silero + Whisper

`_check_audio_energy_silero` (perception_node.py:834) usa Silero VAD como filtro de energía. El audio que pasa el VAD entra a `_run_whisper` (línea 903) o al fallback Vosk (`_run_vosk`, línea 710).

**Validación de transcripción**: `_is_valid_transcription` (línea 744) rechaza transcripciones espurias (palabras únicas sin sentido, ruido transcrito como "ah", etc.). Esto evita que el ciclo del organismo procese ruido como mensaje válido.

---

## 7. El importador de conceptos visuales — Wikimedia

**Memoria de referencia: `visual_knowledge_import_etapa1.md`**.

### 7.1. La idea

Cuando alguien le dice al organismo *"aprende qué es un pangolín"*, el organismo:

1. Busca imágenes del concepto en **Wikimedia Commons**.
2. Las descarga (típicamente 5).
3. Las codifica con **CLIP** y computa un **centroide** en el espacio visual.
4. Crea un **perceptema visual nuevo** en su red, con ese centroide como prototipo y un grounding lingüístico.
5. Confirma al usuario con TTS y queda **listo para reconocer ese concepto en su visión continua** desde ese momento.

Esto es **aprendizaje conceptual visual en vivo**. No requiere entrenamiento offline. El organismo amplía su vocabulario perceptual durante la conversación.

### 7.2. Las tres etapas

#### Etapa 1 — Standalone (commit `0f3813f`)

`VisualKnowledgeImporter` en `visual_knowledge_import.py:53`. Pipeline aislado: Wikimedia → CLIP → centroide → perceptema. Probable invocar desde script o test, no integrado al stack vivo.

#### Etapa 1.5 sync — Wireado al stack vivo (commit `dc47079`)

Conectado al pipeline conversacional: el comando de voz *"aprende qué es X"* (regex tolerante en `_on_text` del `core_node`) dispara el importador. CLIP se carga lazy y se cachea. El perceptema se crea en la **red REAL** del organismo (`network_model`).

**Validación live**: pangolín → perceptema #3899 creado en **21 segundos** (Wikimedia + CLIP + centroide + creación en red).

**Limitación de esta versión**: el flujo era **síncrono** — el organismo quedaba "callado" durante los 21s del import. Para una experiencia de demos en vivo, esto era inaceptable.

#### Etapa 1.5 async — Daemon thread + TTS preliminar (commit `cb82932`)

Refactor a daemon thread con dos TTS:
- **TTS preliminar inmediato** ("*Voy a aprender qué es X, dame unos segundos...*") apenas se recibe el comando — el organismo confirma que va a aprender.
- El import corre en background.
- **TTS final** cuando termina ("*Acabo de aprender qué es X. Tomé 5 imágenes y construí su prototipo.*").

**Validación live** (kakapo): preliminar a los 9s, final a los 19s — **sin silencio durante el import**.

### 7.3. El método clave — `import_concept`

`VisualKnowledgeImporter.import_concept` (línea 100) ejecuta la pipeline completa:

1. **`_search_wikimedia_commons(query, n)`** (línea 199): API de Wikimedia, devuelve hasta `n` URLs de imágenes con metadata.
2. **`_download_image_default(url)`** (línea 238): descarga con timeout 20s, decodifica con PIL/OpenCV.
3. **`_compute_prototype(images)`** (línea 248): pasa cada imagen por CLIP, normaliza, promedia para obtener el centroide.
4. **`_pad_clip_to_visual_960`** (línea 268): si el espacio visual del organismo es 960D y CLIP es 512D, padea con ceros y renormaliza.
5. **`_create_perceptema_in_network`** (línea 276): crea el `Perceptema` con el prototipo visual y lo añade a la red. Devuelve el pid asignado.
6. **`_inject_grounding(pid, concept_name)`** (línea 305): añade el grounding lingüístico — el perceptema sabe **su nombre**.

### 7.4. Verificación de aprendizaje

`classify_image_vs_imported` (línea 320) permite verificar si una imagen dada es reconocida como el concepto importado:

```python
result = importer.classify_image_vs_imported(test_image, concept_pid)
# devuelve {match: bool, similarity: float}
```

En la práctica, esto se llama desde el pipeline de visión continua: cada frame se compara contra los perceptemas visuales activos (incluidos los recién importados). Si el match es alto, el perceptema importado se activa en `a_final` y entra al ciclo como cualquier otro.

### 7.5. La Etapa 2 — YouTube (roadmap)

La Etapa 2 prevé importar conceptos desde **videos de YouTube**: tomar varios frames del video, aplicar el mismo pipeline, y obtener un prototipo más rico que el de imágenes estáticas. Pendiente de implementar. Razón de pendiente: descarga de video con yt-dlp + sampling temporal + handling de videos largos = ingeniería no trivial.

---

## 8. La estructura de estímulos que entra al ciclo

Recordando el Tomo II, el ciclo recibe un dict `E` con modalidades como claves. La construcción de `E` se hace según la modalidad:

```python
E = {}
if hay_texto_reciente:
    E["linguistic"] = stimulus_from_text(text, sbert_encoder)
if hay_detecciones_visuales_recientes:
    E["visual"] = stimulus_from_vision(detections, clip_encoder)
if hay_body_state_reciente:
    # body_state NO pasa por encoder; activa propioceptivos directamente
    a_body, S_body = activation_from_body_state(body_state)
```

**Frescura por modalidad**: cada modalidad tiene su propio TTL. El texto típicamente 5s; visión 2s; body_state 0.5s (más exigente porque cambia rápido). Modalidades expiradas no se incluyen en `E` — el ciclo no actúa sobre datos viejos.

---

## 9. La identidad multimodal — un solo S, no varios

Esto se documentó en Tomo II pero conviene reforzarlo: **una sola `S` integra todas las modalidades**. No hay `S_visual` y `S_linguistic` y `S_corporal` separados — hay UNA `S` que el ciclo deriva integrando todas las activaciones percibidas.

Esto es lo que permite que:
- Una pregunta lingüística respondida considere lo que el organismo está viendo.
- Un body_state de desequilibrio module la respuesta a una pregunta filosófica.
- Una imagen vista active un perceptema lingüístico relacionado y enriquezca el lenguaje.

**Es la unidad multimodal del EMDP en código vivo**.

---

## 10. El principio del razonamiento profundo selectivo

**Memoria de referencia: `multimodal_deep_reasoning_principle.md`** (2026-05-29).

Una nota del autor que rige el diseño:

> *"Razonamiento profundo SELECTIVO (no todo lo corporal); UN motor en la mente, multi-efector (cuerpo/lenguaje); FUENTES multimodales (perceptemas de todas las modalidades). (3) = puente perceptual→relacional que alimenta el MISMO structure_map, NO motores por modalidad."*

Aplicado a la percepción: las modalidades **alimentan** al motor relacional (F3), no compiten con él. No hay un "motor de razonamiento visual" y un "motor de razonamiento lingüístico" separados — hay UN F3 que recibe perceptemas multimodales y opera sobre estructuras relacionales independientes de la modalidad de origen.

---

## 11. Comprensión visual = activar perceptemas, no describir

Esto es sutil pero importante. Cuando Prometheus "ve" algo, lo que pasa funcionalmente es:

- Las detecciones YOLO + CLIP **activan perceptemas visuales** en su red.
- Esos perceptemas, vía propagación Hebbiana, **activan perceptemas lingüísticos asociados** (e.g. ver un libro activa el perceptema "libro" lingüístico).
- La `S` emergente del ciclo integra ambas familias de perceptemas activos.
- Cuando el organismo habla, su lenguaje **proviene del estado emocional/cognitivo causado por la activación multimodal**, no de "descripción de lo que ve".

**Esto cambia la naturaleza de lo que dice el organismo cuando ve algo.** No describe — **comenta desde un estado afectivo modulado por su visión**. La diferencia es sutil al lector causal pero categorial al sistema: hay un mundo de diferencia entre *"hay un libro frente a mí"* y *"qué tranquilidad ver un libro abierto, eso me genera curiosidad"*. Lo primero es output de un VLM. Lo segundo es output de un organismo que **siente** algo sobre lo que ve.

---

## 12. Validación cuantitativa de la percepción continua

La memoria documenta varios eventos verificables:

**Modo oráculo, 2026-06-03 (P1.2)**:
- 8 nodos activos incluyen `/perceptema_perception_v3`, `/webcam_publisher`.
- Asociaciones nnz creció +31,278 en 40 minutos con visión + texto + ciclo activos.
- Vision Gemini OK + Groq Vision fallback activo.

**Pangolín y kakapo**:
- Pangolín #3899 importado en 21s (sync).
- Kakapo importado con TTS preliminar a 9s + final a 19s (async).
- Ambos quedan **vivos** en la red — futuras imágenes de pangolines/kakapos los activarán.

**Visión continua en demo emocional (Demo #1 del playbook)**:
- Pregunta "¿cómo te sientes?" responde considerando el estado afectivo + el contexto visual reciente.
- TTS con prosodia modulada por `affect_to_prosody(S)` (Tomo II §1.4 en la implementación: `length_scale`, `noise_scale`).

---

## 13. Frontera honesta del Tomo IV

Lo que este tomo afirma con respaldo:
- ✅ La percepción es continua y multimodal — el `PerceptionNode` publica detecciones y embeddings sin esperar preguntas.
- ✅ La cascada VLM (Gemini Vision → Groq Vision) está implementada y validada en producción.
- ✅ El pipeline YOLO + CLIP entrega anchors verificables al VLM antes de la descripción.
- ✅ El Whisper segmenter con lock + guard está validado con 8 tests deterministas (commit `8722f5d`).
- ✅ El importador visual tiene 3 etapas (standalone, sync wireado, async daemon) con validación live por concepto importado.
- ✅ La activación de Perceptemas visuales se propaga a Perceptemas lingüísticos por la matriz de asociaciones $A$ del organismo (plasticidad Ec. 4.14d), integrando comprensión.

Lo que este tomo NO afirma:
- ⚠️ NO se afirma que la visión de Prometheus sea **de calidad humana**. Depende de YOLOv8 (entrenado en COCO + extensiones) y CLIP (open-vocabulary). Hay dominios fuera de su distribución entrenada donde la detección falla o es imprecisa.
- ⚠️ NO se afirma que el VLM use razonamiento espacial preciso. Los VLMs actuales (Gemini Vision, Groq Vision) son buenos describiendo pero limitados en geometría exacta.
- ⚠️ NO se afirma que la Etapa 2 (YouTube) esté implementada. Es roadmap.
- ⚠️ NO se afirma que el organismo "vea" en sentido fenomenológico. Tiene un pipeline funcional que extrae información visual y la usa; no se afirma experiencia visual subjetiva.
- ⚠️ La cobertura de webcam real vs simulada vs offscreen es de las áreas donde más fácil entran bugs (memoria `feedback_isaac_sim_visible_optimizar_gpu` registra el thrashing de VRAM cuando todo corre simultáneo en RTX 4060).

---

*Fin del Tomo IV.*

*Próximo: Tomo V — Embodiment, control y robótica G1.*
