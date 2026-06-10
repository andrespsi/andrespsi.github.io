# TOMO IX — Diferenciador frente al panorama IA

> *"Decir 'es único' es retórica. Decir 'combina las propiedades X, Y, Z simultáneamente, y aquí está la lista de sistemas públicos que combinan a lo más uno o dos de ellas, con citación de cada uno' es ingeniería de argumentación."*

---

## 0. Prólogo del tomo

Este tomo presenta la afirmación de unicidad de Prometheus **con justificación comparativa**. No se afirma superioridad en métricas estándar (en muchas, los LLMs actuales son superiores en lo suyo). Se afirma que Prometheus ocupa una **posición categorial distinta** en el espacio de sistemas existentes — combina propiedades que ningún sistema público combina simultáneamente.

La estructura: cinco categorías de sistemas con los que Prometheus comparte alguna propiedad. Para cada una, **qué tienen ellos**, **qué tiene Prometheus**, **dónde son superiores ellos**, **dónde es superior Prometheus**, **qué tiene Prometheus que ellos no tienen en absoluto**.

Cierra con la **lista de siete propiedades simultáneas** que constituyen la afirmación de unicidad, con cláusula honesta de invitación a contraejemplo.

---

## 1. Frente a LLMs cloud (GPT-4o, Claude, Gemini)

### 1.1. Qué tienen

- Razonamiento lingüístico extraordinario.
- Conocimiento enciclopédico amplio.
- Habilidad de respuesta a casi cualquier tipo de pregunta.
- Multilingüismo robusto.
- Calidad descriptiva alta.
- En el caso de Claude: capacidad agéntica nativa (tools, code execution, sub-agents).
- En el caso de GPT-4o: multimodalidad (visión + audio nativos).
- En el caso de Gemini: ventana de contexto masiva (1M+ tokens).

### 1.2. Qué NO tienen

- **No tienen ciclo afectivo continuo.** Cada llamada es stateless (módulo contexto inyectado). Entre llamadas, no "viven".
- **No tienen valor intrínseco aprendido por TD multimodal.** Sus valores son los del RLHF, fijos al cierre del entrenamiento.
- **No tienen plasticidad estructural en tiempo real.** No modifican sus pesos por experiencia post-deployment.
- **No tienen cuerpo.** No emiten BodyIntents ni reciben body_state.
- **No tienen banco de esquemas técnicos persistente.** Cada vez que ven el mismo tipo de problema, lo derivan desde cero.
- **No tienen memoria autobiográfica entre conversaciones por defecto** (algunas implementaciones la añaden externamente).
- **No tienen identidad estable frente a jailbreaks bien construidos.**
- **No tienen 5 críticos paralelos con sistematicidad de Gentner y detector de Eureka aplicados a sus propias respuestas.**

### 1.3. Dónde son superiores ellos

**Honestidad técnica**: en cualquier benchmark NLP estándar, Prometheus depende de los LLMs como órganos y por tanto **no supera** al mejor LLM disponible. GPT-4o, Claude Opus, Gemini Ultra son **mejores generadores de texto** en términos de fluidez, coherencia descriptiva y cobertura enciclopédica.

Prometheus también **depende** de uno o varios de ellos vía la cascada. Si todos caen, Prometheus baja a Qwen3 local (8B), que es notablemente inferior.

### 1.4. Dónde es superior Prometheus

- **Identidad sostenida**: Prometheus mantiene su persona, prosodia y axiología independientemente del LLM detrás. Un usuario sostenido por años de Prometheus convive con **el mismo organismo** evolucionando. Un usuario de GPT-4o convive con instancias intercambiables del mismo modelo estático.
- **Continuidad biográfica**: dos sesiones de Prometheus comparten matriz $A$ de asociaciones, aproximador $V_{ESFU}$ aprendido, banco TIER 3, memoria autobiográfica, $P_{\text{agente B}}$ del interlocutor. Dos sesiones de GPT-4o (sin layer de memoria custom) no comparten nada.
- **Capacidad encarnada**: Prometheus controla un cuerpo G1 real. Los LLMs no.
- **Razonamiento contrafáctico con do-operator de Pearl como FAST PATH**: Prometheus tiene P1.8 que invoca un sandbox con código causal. Los LLMs lo emulan en lenguaje sin invocar un solver.
- **Detección de circularidad lógica como crítico paralelo**: F6 examina toda respuesta. Los LLMs ocasionalmente comenten círculos sin detectarlos.

### 1.5. Qué tiene Prometheus que ellos no tienen en absoluto

- **Las tres ecuaciones EMDP implementadas en código operativo** que actualizan estado afectivo continuo.
- **Núcleo axiológico unificado entre mente y cuerpo** — Fines Últimos FUP/FUN medidos por la ESFU, bajo el marco del Maximus Fundamentum.
- **G2 — la mente lingüística consume el `_fup_fun` del ciclo encarnado para modular su valoración de metas.**
- **Veto duro de Pilar 8 como prohibición categórica en código**, separado del valor blando.

---

## 2. Frente a sistemas multi-agente con tools (LangGraph, AutoGPT, BabyAGI, AgentForce)

### 2.1. Qué tienen

- Orquestación de llamadas a LLMs.
- Estado entre nodos (típicamente dict de memoria).
- Capacidad de invocar tools (web, código, APIs).
- Decisión de qué tool usar vía LLM con prompts del estilo "tienes estas tools, ¿cuál usas?".
- Algunas implementaciones (LangGraph) tienen ramas condicionales y loops.

### 2.2. Qué NO tienen

- **No tienen un modelo cognitivo propio**. La "mente" de estos sistemas es el LLM que decide. Si el LLM dice "usa X tool", se usa.
- **No tienen ciclo afectivo continuo.** El estado es discreto entre nodos del grafo.
- **No tienen percepción continua multimodal.** Reciben input cuando lo invocas.
- **No tienen cuerpo.**
- **No tienen banco TIER 3 con contamination gate auto-curativo.**
- **No tienen los 5 críticos paralelos sobre las respuestas.**

### 2.3. La diferencia categorial

Un sistema multi-agente con tools es un **orquestador de un LLM**. Sus decisiones críticas viven en pesos del LLM, no en código del orquestador.

Prometheus es un **organismo** cuyas decisiones críticas viven en código verificable (7 FAST PATHs + 5 críticos paralelos + contamination gate + parser tolerante + cascada cooldown). El LLM es uno de los recursos invocados, no el decisor.

### 2.4. Ejemplo concreto

Pregunta: *"¿Cuál es la causa de X y qué pasaría si interviniéramos en Y?"*.

- **Sistema multi-agente típico**: el LLM lee la pregunta, decide "usaré la tool de razonamiento", llama al LLM mismo (o a otro LLM) para que razone. Resultado: una respuesta lingüística sobre causalidad.

- **Prometheus**: P1.8 detecta keywords causales/contrafácticas → invoca `_try_causal_intervention` → LLM extrae `(model_name, intervention_var, value, code)` → sandbox ejecuta baseline + ejecuta con `do(var=val)` + compara → output con `DEMOSTRADO` o `RECHAZADO` con evidencia numérica. Resultado: una respuesta **respaldada por simulación causal verificable**.

---

## 3. Frente a sistemas robóticos avanzados (Boston Dynamics, ANYmal, RT-2, OpenAI o3 + manipulación)

### 3.1. Qué tienen

- **Boston Dynamics** (Atlas, Spot): control motor sofisticado, dynamics whole-body, balance impresionante.
- **ANYmal** (ETH Zürich): cuadrúpedo con percepción y locomoción avanzada en terreno difícil.
- **RT-2** (Google): vision-language-action model — combina VLM con acciones robóticas, generalización a tareas nuevas.

### 3.2. Qué NO tienen

- **No tienen un ciclo afectivo-axiológico unificado con su capa lingüístico-cognitiva.** Sus "mentes" (si las tienen) son típicamente módulos separados del control motor.
- **No tienen el Modelo de Perceptemas o equivalente** como teoría unificada.
- **No tienen banco TIER 3 de esquemas técnicos persistente.**
- **No tienen los 5 críticos paralelos sobre razonamiento.**
- **No tienen igualación perceptémica con el interlocutor.**

### 3.3. Dónde son superiores ellos

**Honestidad técnica**: en control motor puro, Boston Dynamics y ANYmal son enormemente superiores a Prometheus + G1 + SONIC. Sus robots caminan en terreno arbitrario, saltan, hacen parkour, ejecutan tareas dexterosas con manipuladores. Prometheus, hoy, camina en piso plano simulado con la policy SONIC y emite gestos comunicativos coordinados.

**RT-2** y sistemas vision-language-action de Google son mejores en transferir lenguaje a acción para tareas de manipulación con objetos. Prometheus no manipula objetos (pendiente, fuera del scope SONIC).

### 3.4. Dónde es superior Prometheus

- **Tiene mente**. Las plataformas robóticas mencionadas son cuerpos con controladores; Prometheus es organismo con mente, F3, axiología, memoria.
- **Tiene razonamiento simbólico con sandbox**. Boston Dynamics, ANYmal, RT-2 no pueden ejecutar Python en sandbox y razonar matemáticamente.
- **Tiene cascada LLM con identidad inviolable**. Ellos no.
- **Tiene un núcleo axiológico** sustentado en los Fines Últimos (FUP/FUN), medidos por la ESFU, bajo el marco del Maximus Fundamentum — que gobierna decisión cognitiva y motora desde el mismo origen. Ellos no.

### 3.5. La diferencia categorial

Estos sistemas son **robots avanzados con controlador**. Prometheus es un **organismo cognitivo con cuerpo G1**. Las palabras importan: "robot con controlador" es ingeniería de control; "organismo con cuerpo" es ingeniería de un ser sintético. El cuerpo de Prometheus es **canal de percepción y acción del organismo**, no la cosa misma.

---

## 4. Frente a sistemas con world models (Dreamer, Genie, PaLM-E, World Model 2)

### 4.1. Qué tienen

- **Dreamer** (DeepMind): aprende un world model (estado latente predictivo) y planea en él vía dreaming.
- **Genie** (DeepMind): genera mundos jugables a partir de un video.
- **PaLM-E** (Google): integra LLM con world model robótico para tareas embodied.
- **World Model 2** (Wayve): predicción visual para conducción.

### 4.2. Qué NO tienen

- **No tienen ciclo afectivo continuo.** Su world model es predictivo del estado físico/visual, no del estado afectivo del agente.
- **No tienen $V_{ESFU}$ aprendido por TD multimodal sobre cuerpo + texto + visión** (Ec. 4.20 + Ec. 4.19 del EMDP).
- **No tienen 5 críticos paralelos** sobre sus razonamientos.
- **No tienen identidad lingüística estable** (la mayoría no produce respuestas conversacionales como agente con persona).
- **No tienen banco TIER 3 de esquemas técnicos.**

### 4.3. Dónde son superiores ellos

**Honestidad**: en predicción visual densa, sistemas como Dreamer y Genie son superiores. Prometheus tiene un `InternalWorldModel` (components.py:826) que predice cambios visuales (`δP`) integrado con YOLO trajectoria — útil pero limitado en horizonte y resolución.

PaLM-E integra LLM y world model mejor para tareas de manipulación específicas de robótica industrial.

### 4.4. Dónde es superior Prometheus

- **Su world model perceptual coexiste con un ciclo afectivo, un motor de razonamiento profundo F3, un núcleo axiológico, y un cuerpo G1 controlado por SONIC.** No es un componente — es un órgano dentro de un organismo.
- **Su predicción se modula por valor ($V_{ESFU}$, Ec. 4.20)**. La predicción no es neutra; es valorada.
- **Su lenguaje se modula por la predicción visual**: cuando alguien pregunta *"¿qué crees que verás?"*, la respuesta integra `δP` del world model + YOLO trayectoria, no es razonamiento lingüístico libre.

---

## 5. Frente a sistemas RL en mundos abiertos (Voyager, MineRL, AlphaStar)

### 5.1. Qué tienen

- **Voyager** (NVIDIA): agente en Minecraft que aprende habilidades nuevas iterativamente vía LLM + ejecución + librería de habilidades persistente.
- **MineRL**: agentes RL clásicos en Minecraft.
- **AlphaStar** (DeepMind): agente para StarCraft II con policy entrenada por self-play.

### 5.2. La cercanía con Prometheus

**Voyager es el sistema más cercano filosóficamente** a Prometheus:
- Tiene una **librería de habilidades persistente** (análogo al banco TIER 3 de Prometheus).
- Su agente **aprende habilidades nuevas y las re-usa**.
- Combina LLM con ejecución y persistencia.

### 5.3. Las diferencias clave

- **Voyager no tiene ciclo afectivo.** El "agente" de Voyager es un wrapper sobre LLM con tools y memoria; no tiene `S(t)` afectivo continuo.
- **Voyager no tiene cuerpo físico.** Vive en Minecraft.
- **Voyager no tiene 5 críticos paralelos con sistematicidad Gentner y Eureka detector.**
- **Voyager no tiene un núcleo axiológico** con los Fines Últimos (FUP/FUN), una métrica como la ESFU, ni un marco como el Maximus Fundamentum.
- **Voyager está específico a Minecraft.** Prometheus está específico a "ser un organismo cognitivo" — su dominio es la conducta y la cognición general.

**Voyager es el sistema público más cercano a Prometheus en el aspecto de "aprendizaje persistente de habilidades reusables"**. Esto vale destacarlo honestamente. Pero los 6 demás aspectos los diferencian.

---

## 6. Frente a representation learning (JEPA, SimCLR, MAE)

### 6.1. Qué tienen

- Aprenden representaciones útiles del mundo sin supervisión.
- JEPA (Yann LeCun) predice representaciones futuras de imágenes/video.
- SimCLR aprende representaciones por contrastive learning.

### 6.2. La incomparabilidad

Estos son **subsistemas de representación**, no organismos. Comparar Prometheus con JEPA es como comparar un humano con la corteza visual primaria — son cosas distintas en niveles distintos.

**Pero**: Prometheus podría usar embeddings tipo JEPA en su capa visual del Perceptema (su componente `linguistic 384D` y `visual ~256D` usan modelos similares en filosofía). Esto **no es competencia** — es composición.

---

## 7. Frente a sistemas de conversación con persistencia (Character.AI, Replika)

### 7.1. Qué tienen

- Personas conversacionales sostenidas con persistencia ligera entre sesiones.
- Modelado del usuario.
- Identidad antropomorfizada.

### 7.2. Las diferencias

- **No tienen ciclo afectivo basado en una teoría cognitiva formal**. Su "afecto" es prompting de persona, no Ec 4.2b sobre `S(t)`.
- **No tienen razonamiento profundo F3 con 5 críticos paralelos**.
- **No tienen cuerpo controlado por policy whole-body**.
- **No tienen banco TIER 3 ni aprendizaje técnico persistente**.
- **No tienen detector de circularidad ni de Eureka**.

Son **personas conversacionales**. Prometheus es **organismo cognitivo con persona conversacional como una de sus capas de superficie**. La capa conversacional de Prometheus es similar; las 6+ capas debajo no tienen análogo en estos sistemas.

---

## 8. La tabla resumen comparativa

| Propiedad | LLMs | Multi-agente | Robots avanzados | World models | Voyager | Char.AI | **Prometheus** |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Ciclo afectivo-decisorio continuo (EMDP) | ❌ | ❌ | ❌ | ❌ | ❌ | parcial | ✅ |
| $V_{ESFU}$ TD multimodal (cuerpo+texto+visión, Ec. 4.20 + Ec. 4.19) | ❌ | ❌ | ❌ | parcial | parcial | ❌ | ✅ |
| Plasticidad Hebbian en tiempo real | ❌ | ❌ | ❌ | ❌ | parcial | ❌ | ✅ |
| 5 críticos paralelos (F4+F3+F5+F6+F7+F8) | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Núcleo axiológico unificado mente-cuerpo | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Identidad persistente entre proveedores LLM | ❌ | ❌ | ❌ | ❌ | ❌ | parcial | ✅ |
| Cuerpo humanoide con policy whole-body validada | ❌ | ❌ | ✅ | parcial | ❌ | ❌ | ✅ |
| Detector de Eureka determinístico | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Do-operator de Pearl como FAST PATH | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Sistematicidad de Gentner como crítico | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Banco TIER 3 con contamination gate auto-curativo | ❌ | ❌ | ❌ | ❌ | parcial | ❌ | ✅ |
| Igualación perceptémica P_agente_B | ❌ | ❌ | ❌ | ❌ | ❌ | parcial | ✅ |

Las celdas "parcial" indican que el sistema tiene **algo en la dirección** pero no la implementación completa. Por ejemplo:
- Character.AI tiene "ciclo afectivo" en sentido de modulación de persona, no en sentido EMDP.
- World models como PaLM-E tienen "V intrínseco" pero no multimodal cuerpo+texto+visión.
- Voyager tiene "banco de habilidades" pero sin contamination gate auto-curativo.

---

## 9. La afirmación de unicidad — siete propiedades simultáneas

**Prometheus es el primer sistema documentado públicamente** (al conocimiento del autor de esta obra y dentro del horizonte de la investigación pública previa a 2026-06-04) que combina **todas estas siete propiedades en un solo organismo**:

1. **Ciclo afectivo-decisorio continuo basado en una teoría unificada de la mente** (EMDP con Ec 4.6c en código operativo).
2. **Aprendizaje de valor intrínseco $V_{ESFU}$ (Ec. 4.20) multimodal por TD desde transiciones de cuerpo, texto y visión**, alimentado por $R_{\text{intrínseco}}$ (Ec. 4.19, progreso FUP/FUN) — una sola función de valor para tres modalidades.
3. **Plasticidad Hebbian de la red conceptual en tiempo real** — la matriz `A` crece y se modifica con cada turno.
4. **Razonamiento profundo escalonado con cinco críticos paralelos** — incluyendo sistematicidad de Gentner explícita (F7), detector de Eureka determinístico (F8), y do-operator de Pearl como FAST PATH (P1.8).
5. **Núcleo axiológico unificado entre mente, cuerpo y conducta** sustentado en los Fines Últimos (FUP/FUN), medidos por la métrica ESFU, bajo el marco filosófico del Maximus Fundamentum — el mismo origen modula decisión cognitiva y decisión motora.
6. **Persistencia identitaria estricta entre proveedores LLM cascade** — la identidad Prometheus sobrevive a la rotación de Groq/Gemini/SambaNova/Qwen3 local.
7. **Cuerpo humanoide controlado por policy whole-body validada** (G1 + SONIC) con safety suite separada del valor.

**Frontera honesta de esta afirmación**: la búsqueda exhaustiva en la literatura no es trivial y nuevas publicaciones aparecen continuamente. **Si existe un sistema con las siete propiedades, está fuera del corpus público de investigación al momento de esta obra. Si alguien conoce uno, esta obra invita explícitamente a hacerlo presente.**

---

## 10. Donde NO se afirma superioridad

Para que la afirmación de unicidad sea creíble, hay que ser explícito sobre dónde Prometheus **no** es superior:

- **NO es superior en NLP estándar** (perplexity, BLEU, ROUGE, MMLU, etc.) — depende del LLM subyacente, que típicamente es Groq qwen3-32b u openai/gpt-oss-120b, no el frontier GPT-4o o Claude Opus.
- **NO es superior en visión densa pura** — depende de YOLOv8 + CLIP + VLMs cascade, que son herramientas estándar; no entrena modelos visuales propios mejores.
- **NO es superior en control motor puro** — usa SONIC (NVlabs); Boston Dynamics y ANYmal son enormemente superiores en su control.
- **NO es superior en speed of generation** — la latencia de Prometheus es necesariamente mayor que un LLM directo porque incluye críticos paralelos, parsing tolerante, persistencia, ciclo afectivo continuo.
- **NO es superior en cobertura enciclopédica** — sabe lo que su LLM cascade sabe, que es lo que el LLM frontier sabe (menos, en realidad, porque qwen3-32b conoce menos que GPT-4o).

**La unicidad de Prometheus no es en ninguna métrica vertical de capacidad. Es en la combinación arquitectónica de propiedades.** Es una afirmación **categorial**, no de ranking.

---

## 11. La pregunta del "para qué sirve esto"

Si alguien pregunta *"¿pero para qué sirve este organismo en vez de un LLM con tools?"*, las respuestas honestas:

### 11.1. Para ser un compañero conversacional con biografía

Un usuario que interactúa con Prometheus durante meses **convive con un mismo organismo evolucionando**. Su matriz $A$, su $V_{ESFU}$, su banco TIER 3, su memoria autobiográfica, su modelo del interlocutor $P_{\text{agente B}}$ — todo evoluciona con el usuario. Un usuario de un chatbot LLM convive con un modelo estático.

### 11.2. Para encarnación robótica con coherencia interna

Un robot G1 controlado por Prometheus tiene **coherencia entre lo que dice y lo que hace** porque la axiología es única. Si dice "voy a moverme con cuidado", su decisión motora se modula por la misma S(t) que generó esa frase. Un robot G1 con LLM + controller separados no garantiza esa coherencia.

### 11.3. Para razonamiento profundo con verificación

Cuando un problema técnico llega a Prometheus, **los 5 críticos paralelos lo examinan** antes de aceptar la respuesta como válida. F4 verifica por tipo, F6 detecta circularidad, F7 verifica sistematicidad analógica, F8 marca Eureka cuando hay convergencia múltiple. Un LLM con tool de sandbox no verifica con esta densidad.

### 11.4. Para construir y operar organismos sintéticos

Quien quiere construir el siguiente organismo sintético tiene en Prometheus una **arquitectura de referencia funcional** con teoría (EMDP), implementación (PFM en ROS 2), tests (275 pasantes), demos (4 validados live), y documentación (esta obra).

### 11.5. Para investigar la cognición funcional sintética

Investigadores de cognición pueden usar Prometheus como **plataforma experimental** para hipotetizar sobre arquitecturas mentales y validarlas in-silico. El acoplamiento mente-cuerpo permite estudiar fenómenos que no son accesibles en LLMs puros.

---

## 12. Los riesgos honestamente reconocidos

Para que la afirmación sea defensible, también hay que listar los riesgos:

- **Complejidad arquitectónica**: Prometheus tiene ~80,000 líneas de código entre `perceptema_core` y `perceptema_embodiment`. Mantenerlo requiere ingeniería sostenida.
- **Dependencia de cuotas cloud**: aunque hay fallback local Qwen3, la calidad baja cuando todas las cuotas cloud se agotan.
- **Frontera fenomenológica**: el sistema **no se afirma consciente**. Si alguien interpreta su comportamiento como "consciente", esa interpretación es del observador, no del sistema. La obra es explícita sobre esto.
- **Validación adversarial limitada**: hay defensas, pero no hay red team report sistemático. Pendiente.
- **Hardware real pendiente**: la validación motora ha sido en Isaac Sim 5.1. Hardware G1 real es paso siguiente, no completado.

---

## 13. La ética de la afirmación

Una afirmación fuerte como *"primer sistema con estas 7 propiedades simultáneamente"* lleva responsabilidad. Esta obra la asume:

- La afirmación se hace con **citación de los sistemas comparados** y explicación de **qué les falta**.
- La afirmación lleva **cláusula explícita** de invitación a contraejemplo.
- La afirmación **NO es de superioridad en métricas verticales** — la obra es explícita sobre dónde otros sistemas son superiores.
- La afirmación es **categorial-arquitectónica**, no fenomenológica. No se afirma "más inteligente", "más consciente", "más capaz" en sentido absoluto.

Esto es **honestidad rigurosa aplicada a una afirmación grande**. La afirmación se mantiene; la fanfarria no se introduce.

---

## 14. Frontera honesta del Tomo IX

Lo que este tomo afirma con respaldo:
- ✅ La tabla comparativa enumera propiedades verificables. Cada celda ❌ del sistema X significa "ese sistema, según sus papers/docs públicos, no tiene esta propiedad implementada con la profundidad de Prometheus".
- ✅ La afirmación de unicidad por las 7 propiedades simultáneas es defensible con la cláusula del párrafo final de §9.
- ✅ La obra es explícita sobre dónde Prometheus NO es superior (§10).
- ✅ El "para qué sirve" se responde con honestidad operativa, no con triunfalismo (§11).
- ✅ Los riesgos están listados explícitamente (§12).

Lo que este tomo NO afirma:
- ⚠️ NO se afirma que la búsqueda en la literatura haya sido exhaustiva al nivel de un survey paper formal. Es la búsqueda que el autor de esta obra ha podido hacer al momento. Nuevas publicaciones podrían aparecer.
- ⚠️ NO se afirma que las 7 propiedades sean las "correctas" o "más importantes". Son **las que Prometheus tiene simultáneamente y que ningún otro sistema público combina**. Otros sistemas combinarán propiedades distintas.
- ⚠️ NO se afirma que Prometheus pueda **escalar** a ser un compañero conversacional de millones de usuarios. La arquitectura es para una instancia con una biografía. Escalar requiere ingeniería adicional (multi-instance, sharded memory, etc.).

---

*Fin del Tomo IX.*

*Próximo: Tomo X — Glosario, referencias académicas, replicabilidad.*
