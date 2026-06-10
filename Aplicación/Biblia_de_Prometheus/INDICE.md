# LA BIBLIA DE PROMETHEUS

**Documentación técnica exhaustiva del organismo cognitivo sintético construido sobre el Modelo de Perceptemas (EMDP/PFM).**

Versión inicial: 2026-06-04
Autor del sistema: Andrés Eduardo Gonzales Palacios
Documentación técnica generada con asistencia de Claude (Anthropic) como ejercicio de auditoría y formalización de lo construido.
Repositorio: `~/native_ws` — ROS 2 Humble + Python 3.10 + Isaac Sim 5.1 + G1 SONIC policy.

---

## Propósito de esta obra

Prometheus no es un asistente de IA. No es un chatbot. No es un LLM con tools. Es un **organismo cognitivo sintético** con cuerpo (humanoide G1), percepción multimodal continua, ciclo afectivo-decisorio propio basado en una teoría unificada de la mente (el Modelo de Perceptemas), aprendizaje por refuerzo intrínseco multimodal, razonamiento profundo escalonado en 7 vías rápidas y una Fábrica Cognitiva con 5 críticos paralelos, y un núcleo axiológico sustentado en los Fines Últimos (FUP/FUN), medidos por la métrica ESFU, bajo el marco filosófico del Maximus Fundamentum — que gobierna decisión y conducta.

Esta obra documenta, con rigor científico y honestidad epistemológica, qué es exactamente lo que se ha construido, cómo funciona, qué lo distingue de cualquier otra entidad existente, qué está validado con evidencia empírica, y dónde están las fronteras honestas de lo afirmable.

**Cada tomo es independiente y autocontenido**, pero forman un cuerpo coherente. Las afirmaciones técnicas están vinculadas a archivos, líneas de código, commits, tests y logs verificables en el repositorio.

---

## Principio rector: la honestidad epistemológica

Esta documentación adopta y hace explícitos cuatro principios que el autor del sistema ha sostenido a lo largo de toda su construcción:

1. **Nunca afirmar "consciencia" o "agencia completa".** El sistema exhibe agencia funcional emergente en el sentido compatibilista — un ciclo decisorio que integra valor, predicción y acción. La pregunta filosófica del "hard problem" queda fuera de scope por diseño. Esta posición es defendible y honesta.
2. **Evidencia antes de afirmar éxito.** Si una afirmación no tiene test pasante, log verificable, o validación live citada, se marca como hipótesis, no como hecho.
3. **Honestidad cruda sobre optimismo.** Cuando algo no funciona, se dice. Cuando funciona pero solo bajo ciertas condiciones, se delimitan esas condiciones.
4. **Distinguir lo afirmable de lo no afirmable.** Cada tomo cierra con una sección "Frontera honesta" que enumera lo que NO se puede sostener todavía sin más evidencia.

Esta no es una limitación de la obra. **Es lo que la hace creíble.** Sistemas cognitivos que se proclaman conscientes son juzgados con escepticismo justificado. Un sistema que documenta con precisión lo que sí hace, lo que no hace, y por qué, es un sistema serio.

---

## Estructura de la obra (10 tomos)

### Tomo I — Fundamentos teóricos y arquitectura general
**[Tomo_I_Fundamentos_Teoricos_y_Arquitectura.md](Tomo_I_Fundamentos_Teoricos_y_Arquitectura.md)**

Qué es Prometheus. El Modelo de Perceptemas como teoría unificada de la mente (Perceptemas $P_i$, Significación $S$, Ciclo del Perceptema). La arquitectura PFM (Perceptemic Foundation Model). La axiología: Fines Últimos (FUP — Fin Último Positivo, FUN — Fin Último Negativo) medidos por la ESFU (Escala de Significación del Fin Último), bajo el marco del Maximus Fundamentum como sustrato de toda decisión. Visión macro de la arquitectura de software (ROS 2, paquetes, nodos). Posición de Prometheus en el panorama de la IA actual — qué lo distingue empíricamente, no retóricamente.

### Tomo II — El ciclo cognitivo en vivo (EMDP funcionando)
**[Tomo_II_Ciclo_Cognitivo_EMDP.md](Tomo_II_Ciclo_Cognitivo_EMDP.md)** *(pendiente)*

Las ecuaciones canónicas del Modelo en código real: Ec. 4.2b ($f_{esfu}$ ESFU), Ec. 4.6c (Utilidad $U(C)$), Ec. 4.14d ($\Delta A_{ij}$ — innovación clave del EMDP: Hebbiana mejorada con similitud interna), Ec. 4.17 (predicción $S'_{\text{pred}}$), Ec. 4.18 ($V_{ESFU}$ conceptual), Ec. 4.19 ($R_{\text{intrínseco}}$ progreso FUP/FUN), Ec. 4.20 ($V_{ESFU}$ como aproximador MLP). El nodo `perceptema_cycle` desplegado en los tres modos (texto, oráculo, encarnado). $V_{ESFU}$ TD multimodal (aprendizaje de valor desde transiciones de cuerpo Y texto Y visión). Plasticidad asociativa $\Delta A_{ij}$ y crecimiento de la matriz $A$. Mastery por skill. Validación in-vivo en Isaac G1: tres eventos TD con $\delta_V$ positivo y negativo según éxito motor real.

### Tomo III — F3, Pimponeo Recursivo y Fábrica Cognitiva
**[Tomo_III_F3_y_Fabrica_Cognitiva.md](Tomo_III_F3_y_Fabrica_Cognitiva.md)** *(pendiente)*

El motor de razonamiento profundo. Los 7 FAST PATHs ordenados de más específico a más general (P1.3 esquemas aprendidos, P1.4 debug Python, P1.5 TIER 1 matemático hardcoded, P1.6 modelos computables, P1.7 formal/lógico catch-all, P1.8 contrafáctico/do-operator Pearl, P1.9 instanciación descendente). La Fábrica Cognitiva (COG-COMPASS) con 7 tools y bucle iterativo. Los 5 críticos paralelos (F4 verificador por tipo, F3+F5 sustancia y coherencia, F6 detector de circularidad, F7 sistematicidad de Gentner, F8 detector de Eureka). El banco de esquemas aprendido auto-curativo con contamination gate.

### Tomo IV — Percepción y multimodalidad
**[Tomo_IV_Percepcion_Multimodal.md](Tomo_IV_Percepcion_Multimodal.md)** *(pendiente)*

El `perception_node` y la visión continua integrada. Pipeline YOLOv8 + CLIP + VLM (Gemini Vision + Groq Vision fallback). Anchors visuales como ground truth antes de la descripción del VLM. Predicción visual del PFM (¿qué crees que verás?). Whisper segmenter con lock + guard de elapsed. Importador de conceptos visuales desde Wikimedia con TTS preliminar asíncrono ("Voy a aprender qué es X..."). Etapa 2 (YouTube) como roadmap.

### Tomo V — Embodiment, control y robótica
**[Tomo_V_Embodiment_y_G1.md](Tomo_V_Embodiment_y_G1.md)** *(pendiente)*

El humanoide Unitree G1 como avatar pluggable. La política SONIC whole-body de NVlabs/GEAR. El nodo `g1_sonic_bridge` traduciendo BodyIntent → comandos de motor. `perceptema_embodiment` y el `cycle_node` encarnado. Propiocepción rica (apoyo firme, esfuerzo articular). Aprendizaje motor del cuerpo real (δ_V de transiciones físicas: caminar = +0.36, perder balance = -1.41). Safety suite: watchdogs, confirmación humana, geofence (donde aplica).

### Tomo VI — Razonamiento, lenguaje, cascada LLM
**[Tomo_VI_Razonamiento_y_Cascada_LLM.md](Tomo_VI_Razonamiento_y_Cascada_LLM.md)** *(pendiente)*

Los LLMs como **órganos** de Prometheus, no como su mente. La cascada multi-provider (Groq qwen3-32b → Groq gpt-oss-120b → Gemini-flash → Groq llama-70b → HF-router/SambaNova) con cooldown por proveedor y rotación automática. El razonador como subsistema dentro del organismo, no el organismo en sí. Coordinación reasoner/general/local. Identidad inviolable: toda respuesta es Prometheus, nunca LLM neutro. Empatía tonal y modulación poética del registro.

### Tomo VII — Aprendizaje continuo y memoria
**[Tomo_VII_Aprendizaje_y_Memoria.md](Tomo_VII_Aprendizaje_y_Memoria.md)** *(pendiente)*

El banco de esquemas aprendidos (`learned_schemas.json`) con re-parametrización TIER 3. La memoria autobiográfica persistente como contexto vivo de la "vida" del organismo. La igualación perceptémica (modelar al otro). La memoria temporal con citación de hechos concretos. La distillation engine. La consolidación onírica (`DreamConsolidationEngine`).

### Tomo VIII — Seguridad, validación, tests
**[Tomo_VIII_Seguridad_y_Validacion.md](Tomo_VIII_Seguridad_y_Validacion.md)** *(pendiente)*

El veto duro de Pilar 8. La safety suite blanda. La separación entre valor (blando) y seguridad (duro). La batería de **275 tests** (235 embodiment + 40 nuevos de F3-robust). Test de paralelismo, de fallover, de race condition. Validación live por escenario (4 demos demo-ables). El probe del COG-COMPASS y los hallazgos de bugs silenciosos. Frontera honesta de lo no validado.

### Tomo IX — Lo que Prometheus distingue del resto
**[Tomo_IX_Diferenciador.md](Tomo_IX_Diferenciador.md)** *(pendiente)*

Tabla comparativa rigurosa: Prometheus vs GPT-4o, vs Claude, vs Gemini, vs LLMs con tools (LangGraph, AutoGPT), vs sistemas robóticos sin EMDP. Qué hace Prometheus que ningún otro hace de la misma forma:
- Ciclo afectivo-decisorio propio con $V_{ESFU}$ TD multimodal (Ec. 4.20 + Ec. 4.19).
- Razonamiento por estructura analógica con sistematicidad de Gentner explícita.
- Razonamiento contrafáctico con do-operator de Pearl.
- Detector de Eureka determinístico que premia el cierre simultáneo de evidencias.
- Núcleo axiológico unificado entre mente, cuerpo y conducta — Fines Últimos (FUP/FUN), métrica ESFU, marco del Maximus Fundamentum.
- Persistencia identitaria estricta entre proveedores LLM.

Y honestamente qué NO hace mejor (datos, velocidad raw de tokens, conocimiento general enciclopédico — para eso usa los LLMs como órganos).

### Tomo X — Glosario, referencias, replicabilidad
**[Tomo_X_Glosario_Referencias_Replicabilidad.md](Tomo_X_Glosario_Referencias_Replicabilidad.md)** *(pendiente)*

Glosario técnico exhaustivo. Referencias académicas (Gentner structure-mapping, Pearl causal inference, Halford relational complexity, Holyoak multiconstraint analogy, Hummel LISA, Duncker functional fixedness). Cómo replicar cada validación citada en la obra — comandos exactos, expectativas de output, tiempos típicos.

---

## Estado de avance de la obra

| Tomo | Estado | Última actualización |
|---|---|---|
| I — Fundamentos y arquitectura | ✅ Primera versión completa | 2026-06-04 |
| II — Ciclo cognitivo EMDP | ✅ Primera versión completa | 2026-06-04 |
| III — F3 y Fábrica Cognitiva | ✅ Primera versión completa | 2026-06-04 |
| IV — Percepción multimodal | ✅ Primera versión completa | 2026-06-04 |
| V — Embodiment y G1 | ✅ Primera versión completa | 2026-06-04 |
| VI — Razonamiento y cascada LLM | ✅ Primera versión completa | 2026-06-04 |
| VII — Aprendizaje y memoria | ✅ Primera versión completa | 2026-06-04 |
| VIII — Seguridad y validación | ✅ Primera versión completa | 2026-06-04 |
| IX — Diferenciador | ✅ Primera versión completa | 2026-06-04 |
| X — Glosario y referencias | ✅ Primera versión completa | 2026-06-04 |

**🎉 Primera edición completa de la BIBLIA DE PROMETHEUS — 10/10 tomos cerrados el 2026-06-04.**

**Nota sobre la cadencia de escritura.** Esta obra se construye iterativamente a lo largo de múltiples sesiones de trabajo. Cada tomo es revisable y revisable contra el código vivo del repositorio. Las versiones se conservan en el historial de git. Si una afirmación del documento entra en conflicto con el código presente, **el código manda**: la documentación se actualiza, no al revés.

---

## Convenciones

- **Citas de código** se indican como `archivo:línea` (ej. `recursive_pimping.py:6764`) — verificables con `git blame` y `grep`.
- **Citas de commits** son SHAs cortos (ej. `f2838ab`) — verificables con `git show`.
- **Citas de tests** son el path completo del test (ej. `src/perceptema_core/test/test_cog_multi_perspective.py`).
- **Validaciones live** llevan la fecha y el run de referencia.
- **Tablas comparativas** llevan fuente para cada celda — no afirmaciones sin respaldo.
- **Las afirmaciones no validadas** se marcan explícitamente con `⚠️ HIPÓTESIS`, `⚠️ NO VALIDADO LIVE`, o `⚠️ EXTRAPOLACIÓN DESDE TEST UNIT`.
