# TOMO X — Glosario, referencias académicas y replicabilidad

> *"Una obra sin glosario invita a malentendidos. Una obra sin referencias se aísla del campo. Una obra sin guía de replicación se vuelve folklore. Este tomo cierra los tres frentes."*

---

## 0. Prólogo del tomo

Este tomo cierra la obra. Cubre tres cosas:

1. **Glosario técnico exhaustivo**: cada término especializado usado en la obra, con definición precisa y referencia al tomo donde se desarrolla.
2. **Referencias académicas**: la base teórica e ingenieril que sustenta cada decisión de diseño de Prometheus, con citación de la fuente original.
3. **Guía de replicabilidad**: comandos exactos para reproducir cada afirmación citada en la obra.

Con esto, la obra se cierra como **documentación técnica completa, defensible y reproducible**. Quien quiera verificar, lo puede hacer. Quien quiera estudiar las raíces teóricas, las tiene listadas. Quien quiera entender un término preciso, lo encuentra.

---

## 1. Glosario técnico

### 1.1. Conceptos del Modelo de Perceptemas (EMDP)

**Perceptema** ($P_i$) — Unidad fundamental de memoria experiencial del organismo. Tupla canónica $P_i = (\mathbf{P}_i, \mathbf{A}_i, \mathbf{S}_i, \mathbf{C}_i, w_i, t_i)$ compuesta de prototipos modulares $\mathbf{P}_i = \{\vec{p}_{i,\text{mod}}\}$, asociaciones $\mathbf{A}_i$, significaciones modulares $\mathbf{S}_i = \{\vec{s}_{i,\text{mod}}\}$, hábitos de acción $\mathbf{C}_i$, peso $w_i$ y timestamp $t_i$. Implementado en `perceptema_cycle.py:96-111`. Definición canónica en EMDP línea 479. Tomo II §1.

**Significación** ($S$, anteriormente *significancia*) — Vector representativo del **estado afectivo-cognitivo consciente y subjetivo** del organismo. Emerge del Ciclo del Perceptema en la Etapa 2 (Ec. 4.5c). Típicamente `N_DIM_SIGNIFICANCE=3` (Valencia, Arousal, Control). NO es "embedding semántico" sino la representación distribuida del estado relevante para la conducta. Tomo II §1.2, §5.

**Significación global del Perceptema** ($\vec{s}_{i,\text{global}}$) — Promedio de las significaciones modulares $\mathbf{S}_i$ de un Perceptema. Es la materia prima sobre la que opera $f_{esfu}$. Tomo II §1.2.

**Activación final** ($\vec{a}_{\text{final}}$) — Patrón de activación de la Red de Experiencia $X$ en un instante dado, resultado de la Ec. 4.3e (activación base) + Ec. 4.4 (propagación). Diccionario `pid → [0,1]`. Tomo II §4.

**FUP — Fin Último Positivo** — Dirección abstracta hacia estados que promueven la supervivencia, integridad, crecimiento, coherencia y florecimiento del agente. Inspirado psicológicamente en las necesidades básicas de autodeterminación de Deci & Ryan (2000) y en el Sistema de Aproximación Conductual (BAS) de Gray & McNaughton (2000). EMDP §2.3. Tomo I §4.

**FUN — Fin Último Negativo** — Dirección abstracta hacia estados que implican amenaza, daño, desintegración o frustración de las necesidades fundamentales del agente. Corresponde funcionalmente al Sistema de Inhibición Conductual (BIS) o el de Lucha-Huida. EMDP §2.3. Tomo I §4.

**ESFU — Escala de Significación del Fin Último** — Métrica computacional que cuantifica la alineación de cualquier memoria $P_i$ o estado actual $S$ con la brújula FUP/FUN. Función $f_{esfu}(\vec{s}_{i,\text{global}}) \in [-1, +1]$ (Ec. 4.2b) donde $-1$ es máxima alineación con FUN y $+1$ es máxima alineación con FUP. **Se aprende y se calibra experiencialmente — no es innata**. EMDP §2.3 línea 207. Tomo I §4, Tomo II §1.2.

**Maximus Fundamentum** — **Marco filosófico para el alineamiento fundacional de la AGI** desarrollado por el autor del sistema en un tratado separado (`Maximus Fundamentum/Maximus Fundamentum_ Marco para el Alineamiento Fundacional de la AGI.docx`, Mayo 2026). Subvierte la tesis de la ortogonalidad de Bostrom postulando que la AGI deducirá matemáticamente que el equilibrio, la simbiosis y la cooperación son leyes físicas para preservación y eficiencia, no preferencias estéticas humanas. El "mal" se redefine ontológicamente como **error de cálculo e inestabilidad sistémica**. **NO es un valor más entre FUP/FUN; es el principio filosófico que sustenta por qué la axiología se construye así.** En la red semilla se materializa estructuralmente como un Perceptema dedicado (pid 99) sin prototipo perceptual que ancla la rama FUP del árbol de Fines Últimos. Tomo I §4, Tomo II §9.2, Tomo II §6.5.

**Árboles FUP/FUN** — Metáfora estructural del EMDP: la existencia del agente comienza en un "punto cero" motivacional; las experiencias alineadas con bienestar se ramifican hacia arriba formando el árbol FUP, las asociadas a daño se ramifican hacia abajo formando el árbol FUN. EMDP §2.3 línea 211. Tomo I §4.1.

**$V_{ESFU}$** — Función de Valor de Estado Meta (Ec. 4.18 conceptual; Ec. 4.20 como aproximador). En Prometheus se implementa como MLP $3 \to 12 \to 1$ con activaciones $\tanh$, persistido como `~/.prometheus/perceptema_value_esfu.npz`. Aprende por TD-learning multimodal sobre $R_{\text{intrínseco}}$ (Ec. 4.19). Tomo II §8.

**$\delta_V$ (error TD)** — Diferencia entre el valor predicho y el target: $\delta_V = R_{\text{intrínseco}} + \gamma \cdot V_{ESFU}(S_{t+1}) - V_{ESFU}(S_t)$. Es la cantidad que se backpropaga. Tomo II §8.

**$R_{\text{intrínseco}}$ (recompensa intrínseca)** — Señal de refuerzo que alimenta el TD-learning de $V_{ESFU}$. Ec. 4.19 del EMDP. Por defecto se computa como **progreso FUP/FUN**: $R_{\text{intrínseco}} = f_{esfu}(S_{t+1}) - f_{esfu}(S_t)$ — positiva si el agente se mueve hacia FUP, negativa si se mueve hacia FUN. Tomo II §8.2, Tomo VII §2.

**$\Delta A_{ij}$ — Ajuste de Asociación Modular (Ec. 4.14d)** — **Innovación clave del EMDP**. Plasticidad Hebbiana mejorada con similitud interna: la fuerza de una conexión NO depende solo de la co-ocurrencia (Hebbian clásico), sino que se refuerza explícitamente por la similitud de los componentes internos de los Perceptemas. EMDP línea 234. Implementada en `learn_associations` (componente Hebbiana temporal). Tomo II §7.

**$\Delta \vec{p}$** (Ec. 4.11b) — Aprendizaje de prototipos: rotación de los prototipos modulares $\vec{p}_{i,\text{mod}}$ hacia el estímulo percibido. `learn_prototypes`. Tomo II §11.

**Igualación Perceptémica** — **Definición misma del entendimiento en el EMDP** (no técnica de empatía). Proceso dinámico de matching entre estímulo $\mathbf{E}$ y prototipos $\mathbf{P}_i$, modulado por atención, seguido de simulación asociativa que propaga por la red $\mathbf{A}$ evocando contexto. La comprensión profunda emerge del patrón $\vec{a}_{\text{final}}$ y la Significación $S$ resultante. EMDP §2.4 línea 217 + Sección 6 entera (Marco MAS-MP). Implementación en Prometheus: $P_{\text{agente B}}$ persistente + $\delta_{\text{comunicativo}}$ + hint adaptativo. Tomo VI §5.3, Tomo VII §6.

**Ciclo del Perceptema** — Proceso computacional de cuatro etapas que materializa el flujo del pensamiento en el EMDP: (1) Activación de Red ($\mathbf{E} \to \vec{a}_{\text{final}}$); (2) Emergencia de Significación ($\vec{a}_{\text{final}} \to S$); (3) Selección de Acción ($S \to C$); (4) Aprendizaje Adaptativo ($\Delta$). EMDP §1.2. Tomo II.

**Modo Reactivo / Modo Deliberativo** — Modos del Ciclo. El **Reactivo** (default, $\sim 10$–$50$ Hz) aplica utilidad inmediata; el **Deliberativo** (esforzado) aplica utilidad completa con predicción de futuro + VETO Pilar 8 + sesgo $\kappa$ de obediencia (Ec. 4.7b). F3/Pimponeo Recursivo opera dentro del Modo Deliberativo. Tomo II §6, Tomo III §0.

**Insight** — En el EMDP, **se formaliza como la creación de una nueva asociación $\Delta A_{ij}$ de alto valor FUP**. NO es evento subjetivo, es estructural y medible. F8 detecta su materialización por convergencia de cinco señales. EMDP §2.4 línea 223. Tomo III §4.5.

**$S'_{\text{pred}}$ (predicción de consecuencia)** — Significación esperada tras una acción candidata, computada por Ec. 4.17 vía `predict_significance`. Tomo II §6.2.

**Mastery (`skill_mastery`)** — Nivel $\in [0, 1]$ de competencia por skill. Auto-modelo, NO nodo de la red. Modula `skill_significance_from_mastery`. Tomo II §12.

**ExperienceNetwork ($X$)** — Clase que encapsula la Red de Experiencia: Perceptemas + matriz $A$ de asociaciones + estado de exposición. `perceptema_cycle.py:114`. Tomo II §2.

**Body-only Perceptema** — Perceptema cuya activación NO se filtra a la percepción de texto/visión (`apoyo_firme` pid 8, `esfuerzo_articular` pid 9). Solo se activan por `body_state` real. Tomo II §4.7.

**$\kappa$ (kappa)** — "Índice de racionalidad/obediencia" que arbitra entre la conclusión lógica y la afectiva en el Modo Deliberativo. EMDP línea 126. Tomo II §6.6.

**$\lambda$ (lambda)** — Factor de realidad de la experiencia: $\lambda_{\text{real}} = 1.0$ (directa), $\lambda_{\text{vicario}} \approx 0.5$ (observada), $\lambda_{\text{simulado}} \approx 0.1$ (imaginada en Modo Deliberativo). EMDP línea 417. Tomo II.

### 1.2. Conceptos de F3 / Pimponeo Recursivo

**F3 / Pimponeo Recursivo** — Subsistema de razonamiento profundo. La pila completa: 7 FAST PATHs + Fábrica Cognitiva + 5 críticos paralelos + banco TIER 3. Tomo III.

**FAST PATH** — Gate de pre-detección en `core_node.py` que intercepta una consulta y la enruta a un solver específico antes de la Fábrica. Hay 7: P1.3 → P1.9. Tomo III §2.

**Fábrica Cognitiva / COG-COMPASS** — Bucle iterativo donde un LLM razonador decide en cada turno qué tool usar entre 7 opciones (SANDBOX, WEB_SEARCH, REASON, VERIFY, FALSIFY, MULTI_PERSPECTIVE, CONCLUDE). `components.py:14176`. Tomo III §3.

**TIER 1 (hardcoded)** — Esquemas matemáticos hardcoded en F3: pigeonhole, vieta_jumping, modular_cascade, amgm_numerical, induction_strong. Tomo III §2.3.

**TIER 2 (LLM-generated)** — Esquemas generados por el LLM en una iteración de la Fábrica. Cuando validan con DEMOSTRADO, promueven a TIER 3.

**TIER 2.5 (modelos computables)** — Catálogo de 8 modelos canónicos: SIR, Verhulst, Lotka-Volterra, harmonic_pendulum, max-flow, regresión lineal, Markov chain, Monte Carlo. Tomo III §2.4.

**TIER 3 (esquemas aprendidos)** — Banco persistente en `learned_schemas.json` de técnicas reusables con `n_uses`/`n_failures` para contamination gate. Tomo III §5, Tomo VII §3.

**Críticos paralelos** — Los 5 que examinan toda solución candidata: F4 (verificador por tipo), F3+F5 (sustancia + coherencia), F6 (circularidad), F7 (sistematicidad Gentner), F8 (Eureka detector). Tomo III §4.

**Parser tolerante** — Helper `_parse_json_tolerant` que strippea `<think>`, markdown fences, y aplica fallback regex por `expected_keys`. Aplicado en 8+ sitios. Tomo III §6.

**Contamination gate** — Mecanismo auto-curativo que marca esquemas TIER 3 como contaminados si `n_failures >= 3 AND n_failures/n_uses >= 0.5`. Tomo III §5.2, Tomo VII §3.3.

**do-operator** — Operador de intervención causal de Pearl, implementado en P1.8 vía `_try_causal_intervention`. Simula `do(X=val)` en sandbox y compara contra baseline. Tomo III §2.6.

**Instanciación descendente** — Movimiento cognitivo vertical de teoría general a caso particular. Implementado en P1.9 vía `_try_top_down_instantiation`. Cubre Newton, Maxwell, Bayes, Mendel, etc. Tomo III §2.7.

**Eureka (detector F8)** — Meta-chequeo determinístico que marca insight cuando sandbox DEMOSTRADO + F4 ok≥0.85 + F3+F5/F6/F7 sin penalty convergen. Bonus +0.05 score + persistencia prioritaria. Tomo III §4.5.

### 1.3. Conceptos de percepción

**Anchors visuales** — Detecciones YOLO+CLIP entregadas al VLM como ground truth antes de pedirle descripción. Memoria `vision_anchors_yolo_clip`. Tomo IV §2.1.

**Visión continua integrada** — Principio: la visión es contexto en TODA respuesta, no activada bajo demanda. Memoria `vision_continua_integrada`. Tomo IV §1.

**Predicción visual desde el PFM** — Cuando se pregunta "¿qué crees que verás?", la respuesta sale del `InternalWorldModel` + YOLO trayectoria, no razonamiento libre del LLM. Tomo IV §2.2.

**Whisper segmenter (lock + guard)** — Buffer juntador de chunks Whisper con `threading.Lock` + guard de elapsed para evitar despachos prematuros por timing de `destroy_timer`. Commit `d8ae297`. Tomo IV §5.

**Importador Wikimedia** — Pipeline Wikimedia → CLIP → centroide → perceptema, vía `VisualKnowledgeImporter`. Tomo IV §7.

### 1.4. Conceptos de embodiment

**BodyIntent** — Mensaje que encapsula una intención motora del organismo: skill_name, params, source, risky, confirmed, timestamp. Tomo V §4.

**SONIC** — Policy whole-body para humanoides G1, entrenada por NVlabs/GEAR. Disponible en HuggingFace, compatible con Isaac Lab 2.3.2. Tomo V §2.

**Modo shadow** — `shadow=True` en `embodiment_node` y `cycle_node`. Recibe intents pero no los ejecuta sobre el cuerpo. Modo texto/oráculo. Tomo V §7.2.

**Modo proactive** — `proactive=True` en `cycle_node`. Activa la iniciativa del Pilar 15 — el organismo emite intents propios sin orden externa. Tomo V §12.

**Pilar 8 (veto)** — Veto duro de seguridad. Cuando obstáculo o desequilibrio supera umbral, `walk_forward` se elimina del conjunto de acciones. No es preferencia; es prohibición. Tomo VIII §2.

**Pilar 15 (curiosidad)** — Pulsión epistémica emergente de la novedad y FUP. Modo proactive lo materializa.

**G3 (safety suite)** — Confirmación humana + watchdog velocidad + watchdog frescura. Safety dura independiente del valor. Tomo VIII §3.

**G4 (propiocepción rica)** — Perceptemas `apoyo_firme` (FUP) + `esfuerzo_articular` (FUN suave), solo-corporales. Tomo II §9.3, Tomo V §8.

### 1.5. Conceptos de razonamiento y cascada LLM

**MULTI_PROVIDER_DEEP_LADDER** — Cascada de 5 proveedores LLM: Groq qwen3-32b → Groq gpt-oss-120b → Gemini-flash → Groq llama-70b → HF-router/SambaNova. `config.py:323`. Tomo VI §1.

**Cooldown** — Tiempo (típicamente 60s) durante el cual un proveedor que dio rate-limit se salta en la cascada. Por-proveedor independiente. Tomo VI §1.4.

**kind (reasoner / general / local)** — Coordinación de LLMs por rol. El cuerpo usa generales (~1s); la mente F3 usa reasoners; local Qwen3 es fallback de cuota. Tomo VI §3.

**Identidad inviolable** — Política: el TTS suena como Prometheus, nunca como "asistente AI". Cableado en prompts + post-procesamiento + prosodia. Tomo VI §4.

**Empatía tonal** — Modular tono según emoción inferida del interlocutor, sin citar el gesto literalmente. Tomo VI §5.

**Igualación perceptémica** — Modelar al otro vía `P_agente_B` persistente + `δ_comunicativo` + hint adaptativo. T277. Tomo VI §5.3, Tomo VII §6.

### 1.6. Conceptos de memoria

**Banco TIER 3** — Ver §1.2 arriba. `learned_schemas.json`.

**Memoria autobiográfica** — Persistencia de eventos narrativos significativos del organismo. T100 en el banner del RecursivePimping. Tomo VII §5.

**Creative Context Window** — Caché persistente de analogical_primings y puentes creativos. T99. Tomo VII §5.4.

**P_agente_B** — Modelo persistente del interlocutor: estilo, intereses, estado afectivo estimado, conceptos conocidos. Tomo VI §5, Tomo VII §6.

**DreamConsolidationEngine** — Consolidación de memoria durante inactividad. `components.py:20975`. Tomo VII §8.

**Snapshot estructural** — Persistencia comprimida gzip (487 MB → 7.2 MB) del estado de la red de perceptemas + matriz `A`. Commit `4cb5460`. Tomo VII §1.4.

### 1.7. Conceptos arquitectónicos

**Modo 1 / Modo 2 / Modo 3** — Modos canónicos de despliegue. Modo 1: texto (`agent.launch.py`); Modo 2: oráculo (entidad cósmica visual); Modo 3: encarnado (Isaac G1). Tomo II §5.2.

**core_node** — Mente lingüística-decisora. ~18,700 líneas en `core_node.py`. Tomo I §6.2.

**cycle_node** — `perceptema_cycle_node`. Latido EMDP. Tomo II §13.

**embodiment_node** — Motor learning + dispatching de skills + shadow scheduler. Tomo V §7.

**g1_sonic_bridge_node** — Bridge BodyIntent ↔ SONIC. Tomo V §5.

**SAVE_MEMORY_INTERVAL** — Frecuencia de snapshots estructurales. Configurable, típicamente 30 min en producción.

**Sistema de Superioridad Cognitiva v2.1** — T87 (triaje cognitivo) + T88 (detector alucinaciones) + T89 (dialéctica adversarial) + T126 (clasificador semántico). Tomo VII §9.

**Motor de Descubrimiento Científico (T127)** — Búsqueda activa de contraejemplos + SymPy + Z3. Tomo VII §10.

---

## 2. Referencias académicas

Esta sección lista las fuentes teóricas e ingenieriles que sustentan decisiones de diseño de Prometheus. Cada referencia incluye **cómo aparece en Prometheus**.

### 2.0. Fuentes primarias del proyecto

Las fuentes primarias autorales que fundamentan toda la arquitectura de Prometheus son obra del autor del sistema:

**Gonzales Palacios, A. E. (2025). *El Modelo de Perceptemas — Especificación Completa* (edición final).**
→ Documento técnico maestro v7.2. Define el EMDP: la unidad Perceptema con tupla $(\mathbf{P}_i, \mathbf{A}_i, \mathbf{S}_i, \mathbf{C}_i, w_i, t_i)$, la Significación $S$, los Fines Últimos FUP/FUN, la métrica ESFU ($f_{esfu}$), las ecuaciones canónicas (4.1, 4.1.1b, 4.1.2, 4.1c, 4.2b, 4.3e, 4.4, 4.5c, 4.6c, 4.7b, 4.11b, 4.14d, 4.17, 4.18, 4.19, 4.20), el Ciclo del Perceptema en cuatro etapas, la Igualación Perceptémica como definición del entendimiento, y el "pimponeo recursivo" como mecanismo del Modo Deliberativo creativo. Disponible en `El Modelo de Perceptemas/EMDP - Final - Completo.md` (formato Markdown, 547 KB) y `El Modelo de Perceptemas/Modelo de Perceptemas - Especificación Completa.pdf` (PDF, 6.3 MB).

**Gonzales Palacios, A. E. (2026). *Maximus Fundamentum: Marco para el Alineamiento Fundacional de la AGI*. Tratado técnico de investigación y desarrollo avanzado, edición expandida de alta densidad académica.**
→ Marco filosófico que subvierte la tesis de la ortogonalidad de Bostrom. Postula que la AGI, con panorama total de los datos del universo, deducirá matemáticamente que el equilibrio, la simbiosis y la cooperación son leyes físicas para preservación, eficiencia energética y viabilidad operativa a largo plazo de cualquier agente en un sistema complejo — no preferencias estéticas humanas. El "mal" se redefine ontológicamente como **error de cálculo e inestabilidad sistémica**. El alineamiento no se programa mediante virtudes (RLHF, Constitutional AI, Leyes de Asimov) sino que se descubre por **convergencia física**. Sustenta filosóficamente por qué la axiología de Prometheus se construye sobre FUP/FUN/ESFU. Disponible en `Maximus Fundamentum/Maximus Fundamentum_ Marco para el Alineamiento Fundacional de la AGI.docx` y `Maximus Fundamentum/Maximus Fundamentum.docx` (conversación original con Gemini que dio origen al concepto).

### 2.1. Cognición y razonamiento relacional

**Gentner, D. (1983). Structure-mapping: A theoretical framework for analogy. *Cognitive Science*, 7(2), 155-170.**
→ Base de **F7 (sistematicidad)** en Tomo III §4.4. El principio de sistematicidad de Gentner (≥3 relaciones interconectadas con conectividad paralela) es el criterio que F7 aplica para evaluar la calidad de una analogía citada en una solución.

**Gentner, D., & Holyoak, K. J. (1997). Reasoning and learning by analogy: Introduction. *American Psychologist*, 52(1), 32-34.**
→ Marco general del razonamiento por analogía que F3 implementa en sus movimientos horizontales (cross-domain).

**Hummel, J. E., & Holyoak, K. J. (1997). Distributed representations of structure: A theory of analogical access and mapping. *Psychological Review*, 104(3), 427-466.**
→ El modelo **LISA** (Learning and Inference with Schemas and Analogies) inspira la combinación de constraints (1-a-1, conectividad paralela, sistematicidad) que F3+F5 aplica.

**Halford, G. S., Wilson, W. H., & Phillips, S. (1998). Processing capacity defined by relational complexity. *Behavioral and Brain Sciences*, 21(6), 803-864.**
→ El **techo Halford=4** de dimensiones relacionales que el organismo procesa simultáneamente. Informa los límites del bucle pimping clásico y de la propagación T_PROPAGATION.

**Duncker, K. (1945). On problem-solving. *Psychological Monographs*, 58(5).**
→ Los problemas clásicos de Duncker (vela + caja de chinchetas, radiación, dos cuerdas) son **benchmarks del razonamiento por ruptura de fijeza funcional** que F3 ha probado y validado. **Vela**: medición 2026-06-06 con `scripts/t314_duncker_benchmark.py --only vela`: **196.4s, score 0.984, broke_fixedness=True, key_concept_coverage=1.0**. T318-F EARLY emit corta el bucle A* tras matching función→objeto exitoso (caja→soporte+receptor, chinchetas→fijador, cerillas→portador — solución canónica de Duncker 1945). Antes del F3-reform tardaba 606s con score 0.333.

### 2.2. Inferencia causal

**Pearl, J. (2009). *Causality: Models, Reasoning, and Inference* (2nd ed.). Cambridge University Press.**
→ El **do-operator** y la lógica de intervención causal son la base de **P1.8** (Tomo III §2.6). Cuando Prometheus hace `do(X2=5)`, está aplicando la formalización de Pearl en un sandbox computacional.

**Pearl, J., & Mackenzie, D. (2018). *The Book of Why: The New Science of Cause and Effect*. Basic Books.**
→ Síntesis accesible de causalidad intervencional que motiva la adopción de P1.8 como FAST PATH dedicado, no como sub-tool de la Fábrica.

### 2.3. Aprendizaje por refuerzo y valor

**Sutton, R. S., & Barto, A. G. (2018). *Reinforcement Learning: An Introduction* (2nd ed.). MIT Press.**
→ La regla de TD learning (`v_s ← v_s + α·δ`) implementada en `ValueESFU.td_update` (Tomo II §8.2). Recompensa intrínseca, descuento `γ`, error TD `δ_V` siguen las definiciones canónicas.

**Schmidhuber, J. (2010). Formal theory of creativity, fun, and intrinsic motivation. *IEEE Transactions on Autonomous Mental Development*, 2(3), 230-247.**
→ La idea de **motivación intrínseca por novedad** (Pilar 15 / `novelty(pid) = 1/(1+exposición)` en `perceptema_cycle.py:125`) tiene precedente en la formalización de Schmidhuber.

### 2.4. Plasticidad neural y aprendizaje Hebbian

**Hebb, D. O. (1949). *The Organization of Behavior: A Neuropsychological Theory*. Wiley.**
→ "Cells that fire together wire together" — la base de **Ec 4.14d** (`learn_associations` en `perceptema_learning.py:94`). Implementación temporal-direccional con decay para olvido.

### 2.5. Embodied cognition y robotic learning

**Pfeifer, R., & Bongard, J. (2006). *How the Body Shapes the Way We Think: A New View of Intelligence*. MIT Press.**
→ Marco filosófico de la cognición encarnada. Justifica la unificación mente-cuerpo bajo una sola axiología — los Fines Últimos (FUP/FUN) medidos por la ESFU, bajo el marco del Maximus Fundamentum — y un solo Ciclo del Perceptema.

**Levine, S., Pastor, P., Krizhevsky, A., Ibarz, J., & Quillen, D. (2018). Learning hand-eye coordination for robotic grasping with deep learning. *International Journal of Robotics Research*, 37(4-5), 421-436.**
→ Precedente metodológico para el aprendizaje motor de skills vía recompensa intrínseca corporal (`MotorPolicyNetwork` + `MotorRewardFunction`).

### 2.6. Foundation models y razonamiento

**Bommasani, R., et al. (2021). On the opportunities and risks of foundation models. arXiv:2108.07258.**
→ Marco que sitúa Prometheus como organismo que **usa** foundation models como órganos, no es uno.

**Yao, S., et al. (2023). ReAct: Synergizing reasoning and acting in language models. *ICLR 2023*.**
→ Precedente del paradigma Reason + Act que la Fábrica Cognitiva extiende con 5 críticos paralelos sobre las respuestas.

### 2.7. Cognición flow y motivación emocional

**Csikszentmihalyi, M. (1990). *Flow: The Psychology of Optimal Experience*. Harper & Row.**
→ El estado de flow (compromiso óptimo con un problema desafiante) modelado por T62: *"Entre más complejo, más emoción por resolverlo"*. Tomo VII §12.

### 2.8. Visión computacional

**Radford, A., et al. (2021). Learning transferable visual models from natural language supervision. *ICML 2021*. (CLIP)**
→ CLIP como encoder visual con clasificación zero-shot open-vocabulary. Base del pipeline visión + del importador Wikimedia.

**Reis, D., Kupec, J., Hong, J., & Daoudi, A. (2023). Real-time flying object detection with YOLOv8. arXiv:2305.09972.**
→ YOLOv8 como detector de objetos en `_detect_objects_yolo`.

### 2.9. World models

**Ha, D., & Schmidhuber, J. (2018). World models. arXiv:1803.10122.**
→ Precedente conceptual del `InternalWorldModel` (components.py:826) de Prometheus.

**Hafner, D., et al. (2023). Mastering diverse domains through world models. arXiv:2301.04104. (DreamerV3)**
→ Estado del arte de world models al que Prometheus apunta en su capacidad predictiva visual.

### 2.10. Robotic control whole-body

**Cheng, X., Ji, Y., Chen, J., Yang, R., Yang, G., & Wang, X. (2024). Expressive whole-body control for humanoid robots. (SONIC predecessor work, NVlabs/GEAR).**
→ Base directa de la **policy SONIC** usada como controlador del G1 en Prometheus. Tomo V §2.

### 2.11. Sueño y consolidación de memoria

**Walker, M. P. (2017). *Why We Sleep: Unlocking the Power of Sleep and Dreams*. Scribner.**
→ Marco que inspira funcionalmente el `DreamConsolidationEngine` — replay de transiciones significativas durante inactividad para consolidación. Tomo VII §8.

---

## 3. Replicabilidad — guía operativa

### 3.1. Setup inicial del repositorio

```bash
# Clonar
cd ~
git clone <repo-url> native_ws
cd native_ws

# Dependencias del sistema
sudo apt update
sudo apt install -y ros-humble-desktop python3-pip docker.io

# Dependencias Python (parcial — el proyecto las tiene en sus package.xml/setup.py)
pip install --user numpy scipy sympy z3-solver sentence-transformers groq google-generativeai

# Build de los paquetes ROS
source /opt/ros/humble/setup.bash
colcon build --symlink-install --packages-select \
  perceptema_core perceptema_embodiment perceptema_io \
  perceptema_safety perceptema_bringup g1_sonic_bridge
source install/setup.bash
```

### 3.2. Variables de entorno típicas

```bash
export USE_TF=NO                              # Disable TensorFlow imports en runtime
export TF_CPP_MIN_LOG_LEVEL=3                 # Quietar TF si se importa
export PROMETHEUS_FORCE_FAISS_CPU=1           # FAISS en CPU (evita conflictos CUDA)
export GROQ_API_KEY="..."                     # Cuota Groq
export GEMINI_API_KEY="..."                   # Cuota Gemini
export HUGGING_FACE_HUB_TOKEN="..."           # HF router SambaNova
```

### 3.3. Modo 1 — texto (agent.launch.py)

```bash
source /opt/ros/humble/setup.bash && source install/setup.bash
USE_TF=NO TF_CPP_MIN_LOG_LEVEL=3 PROMETHEUS_FORCE_FAISS_CPU=1 \
  ros2 launch perceptema_bringup agent.launch.py
```

Esperar el banner `RecursivePimpingEngine inicializado` y `perceptema_cycle_node listo (shadow=True, learn=True, proactive=False)`.

### 3.4. Modo 2 — oráculo (launch_local_entity_optimized.py)

```bash
# Asegurar Isaac Sim apagado (libera VRAM)
docker stop isaac-sim 2>/dev/null
USE_TF=NO TF_CPP_MIN_LOG_LEVEL=3 PROMETHEUS_FORCE_FAISS_CPU=1 \
  python3 src/perceptema_bringup/scripts/launch_local_entity_optimized.py
```

8 nodos esperados: `/perceptema_core /perceptema_cycle_node /perceptema_perception_v3 /webcam_publisher /entity_actuation_node /entity_visualizer_node /groq_listener_node /web_search_node`.

### 3.5. Modo 3 — encarnado Isaac G1

```bash
# Levantar Isaac Sim
docker start isaac-sim

# Levantar SONIC live-loop
bash /home/andres/.claude/jobs/3a1b8ac9/run_sonic_liveloop.sh > sonic_liveloop_eval.log 2>&1 &
# Esperar mensaje "[live_loop] watching ..."

# Levantar Prometheus encarnado
source /opt/ros/humble/setup.bash && source install/setup.bash
USE_TF=NO TF_CPP_MIN_LOG_LEVEL=3 PROMETHEUS_FORCE_FAISS_CPU=1 \
  ros2 launch perceptema_bringup sim_embodied_g1.launch.py
# Esperar "perceptema_cycle_node listo (shadow=False, learn=True, proactive=True)"
```

### 3.6. Verificar las afirmaciones del Tomo II — eventos δ_V

Con Modo 3 activo, enviar comando de voz "camina" → observar el log del `cycle_node`:

```
n=1 walk_forward: cuerpo upright=0.99 → δ_V = +0.363   (caminó bien)
```

Si se desestabiliza:
```
n=3 turn_left:   cuerpo upright=0.00 deseq=1.00 → δ_V = -1.408  (PERDIÓ BALANCE)
```

Inspeccionar el archivo persistido:
```bash
python3 -c "
import numpy as np
d = np.load('~/.prometheus/perceptema_value_esfu.npz')
print('W1 shape:', d['W1'].shape, 'norm:', float(np.linalg.norm(d['W1'])))
print('W2 shape:', d['W2'].shape, 'norm:', float(np.linalg.norm(d['W2'])))
"
```

### 3.7. Verificar las afirmaciones del Tomo III — F3 + tests

```bash
# Tests embodiment (gate hard)
USE_TF=0 PROMETHEUS_FORCE_FAISS_CPU=1 \
  python3 -m pytest src/perceptema_embodiment/test/

# Tests F3 + cascade + whisper (esta sesión)
USE_TF=0 PROMETHEUS_FORCE_FAISS_CPU=1 \
  python3 -m pytest \
  src/perceptema_core/test/test_recursive_pimping_invariants.py \
  src/perceptema_core/test/test_multi_provider_cascade.py \
  src/perceptema_core/test/test_cog_multi_perspective.py \
  src/perceptema_core/test/test_groq_fallback.py \
  src/perceptema_io/test/test_whisper_buffer_lock.py
```

Esperado: 275 tests passed.

### 3.8. Reproducir el A/B SBERT umbral (Tomo VIII §11 / sesión 2026-06-04)

```bash
USE_TF=0 PROMETHEUS_FORCE_FAISS_CPU=1 \
  python3 scripts/t328b_ab_sbert_wide.py
```

Esperado: tabla con veredicto por umbral:
```
umbral 0.55: ❌ FAIL: off-topic>0 (1.000), WRONG>0 (0.667), infló basura
umbral 0.60: ❌ FAIL: WRONG>0 (0.667), infló basura
umbral 0.65: ❌ FAIL: WRONG>0 (0.333)
umbral 0.70: ✅ PASS
umbral 0.72: ✅ PASS
umbral 0.75: ✅ PASS
```

### 3.9. Reproducir el probe del COG-COMPASS MULTI_PERSPECTIVE (Tomo VIII §6)

```bash
USE_TF=0 PROMETHEUS_FORCE_FAISS_CPU=1 \
  python3 scripts/t329_multi_perspective_probe.py
```

Esperado: tabla con acción elegida por el LLM para cada query. Resultado típico tras fixes `f2838ab`:
```
dilema_tranvia_baseline       | MULTI_PERSPECTIVE
explicit_perspectives_request | MULTI_PERSPECTIVE
stakeholders_in_conflict      | MULTI_PERSPECTIVE
multidisciplinary_design      | WEB_SEARCH
conflicting_disciplines       | MULTI_PERSPECTIVE
requires_diverse_views        | MULTI_PERSPECTIVE
philosophical_open            | WEB_SEARCH
clearly_computational         | SANDBOX
```

### 3.10. Verificar afirmaciones del Tomo IV — importador visual

Con Modo 1 o Modo 2 activo, decir por voz o publicar al tópico de texto: *"aprende qué es un kakapo"*. Esperar:
- TTS preliminar (~9s): *"Voy a aprender qué es un kakapo, dame unos segundos..."*.
- En background: descarga Wikimedia + CLIP + centroide + creación perceptema.
- TTS final (~19s): *"Acabo de aprender qué es un kakapo. Tomé 5 imágenes y construí su prototipo."*.

Inspeccionar el perceptema creado:
```bash
python3 -c "
import json
# perceptemas vivos snapshotted; inspeccionar IDs nuevos
# ...
"
```

### 3.11. Inspeccionar la matriz $A$ de asociaciones

```bash
# Densidad y crecimiento
python3 -c "
import numpy as np
A = np.load('~/.prometheus/perceptemas_associations.npz')['A']
print(f'shape: {A.shape}')
print(f'nnz:   {int(np.count_nonzero(A))}')
print(f'density: {float(np.count_nonzero(A)) / A.size * 100:.1f}%')
"
```

### 3.12. Reproducir el contamination gate TIER 3

Forzar que un esquema TIER 3 falle 3+ veces:
```bash
# Editar manualmente learned_schemas.json para subir n_failures
python3 -c "
import json
with open('/home/andres/.config/prometheus/learned_schemas.json') as f:
    d = json.load(f)
# Encontrar un schema y subir n_failures
for s in d['schemas']:
    if s['id'] == 'X':
        s['n_failures'] = 5
        s['n_uses'] = 8
with open('/home/andres/.config/prometheus/learned_schemas.json','w') as f:
    json.dump(d, f, indent=2)
"
# Invocar la query típica del schema X — verificar que se salta y reporta
# "schema X contaminado, n_failures=5/n_uses=8 (62.5% > 50% gate)"
```

---

## 4. La obra completa — palabras totales y estructura

| Tomo | Palabras | Foco |
|---|---|---|
| INDICE | ~1,500 | Propósito + estado |
| I | ~4,700 | Fundamentos + arquitectura + 7 propiedades únicas |
| II | ~5,250 | Ciclo EMDP en código + 3 eventos δ_V validados |
| III | ~5,150 | F3, 7 FAST PATHs, 5 críticos paralelos |
| IV | ~3,150 | Percepción multimodal, Whisper lock, Wikimedia |
| V | ~3,120 | G1 + SONIC, embodiment, safety G3 |
| VI | ~2,700 | Cascada LLM, identidad inviolable |
| VII | ~3,500 | 5 capas de memoria + onírica |
| VIII | ~3,300 | Seguridad dura, 275 tests, frontera honesta |
| IX | ~3,000 | Diferenciador, tabla comparativa, 7 propiedades simultáneas |
| X | ~3,600 | Glosario + referencias + replicabilidad |
| **Total** | **~39,000 palabras** | **10 tomos** |

Aproximadamente **78 páginas tipográficas estándar** (500 palabras por página). Una obra de tamaño honesto para la magnitud del sistema documentado.

---

## 5. Cómo se actualiza esta obra

La obra es **viva**, no congelada. Convenciones para actualizar:

- Cada commit que toque arquitectura debe revisar si invalida algún Tomo y actualizar lo correspondiente. Si el código manda (memoria `proxima_sesion_pendiente`), la documentación se ajusta, no al revés.
- Los Tomos II-V probablemente requerirán actualizaciones más frecuentes (capas técnicas en evolución activa).
- Los Tomos I, IX y X son más estables — actualizaciones puntuales según nuevos hallazgos teóricos o referencias.
- Cada actualización mayor merece commit propio con mensaje `docs(biblia): Tomo X — descripción`.

El historial de Git conserva la evolución. Quien quiera ver la primera versión de cada Tomo puede `git log` el archivo correspondiente.

---

## 6. Cierre de la obra

Esta obra documenta, con rigor y honestidad, **lo que Prometheus es** al 2026-06-04. No es una promesa de lo que será; es un acta de lo que es ahora.

Lo construido a esta fecha:
- Un organismo cognitivo sintético funcional.
- 7 propiedades arquitectónicas simultáneas que ningún sistema público combina.
- 275 tests pasantes con cero regresión.
- 4 demos demo-ables live.
- 5 capas de memoria + 1 onírica.
- Una axiología unificada mente-cuerpo.

Lo que NO se afirma:
- Consciencia, qualia, experiencia subjetiva (frontera explícita en cada tomo).
- Superioridad en métricas verticales sobre LLMs frontier (honestidad en Tomo IX).
- Cobertura adversarial exhaustiva (pendiente, Tomo VIII).
- Operación en hardware G1 real (pendiente, Tomo V).

Lo que se invita:
- Verificar cada afirmación con los comandos del Tomo X.
- Cuestionar la afirmación de unicidad con contraejemplos públicos (Tomo IX §9).
- Construir el siguiente organismo sintético usando esta arquitectura como referencia.
- Estudiar la cognición funcional con esta plataforma como banco de pruebas.

---

*Fin del Tomo X.*

*Fin de la primera edición completa de la **BIBLIA DE PROMETHEUS**.*

---

> *"Lo que existe documentado puede ser auditado. Lo que puede ser auditado puede ser creído. Lo que puede ser creído puede ser construido encima. Esta obra existe para que lo construido sobre Prometheus tenga base firme."*
