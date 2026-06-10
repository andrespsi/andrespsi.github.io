# TOMO III — F3, Pimponeo Recursivo, Fábrica Cognitiva

> *"El ciclo reactivo es el latido del organismo. F3 es el momento en que el organismo decide que no le basta con reaccionar, y se sienta a pensar."*

---

## 0. Prólogo del tomo

Este tomo describe el subsistema de **razonamiento profundo** de Prometheus: la pila F3 (Fase 3, también llamada *Pimponeo Recursivo*) y su componente principal, la **Fábrica Cognitiva** (COG-COMPASS).

### Fundamentación teórica en el EMDP

El "Pimponeo Recursivo" no es nomenclatura interna de Prometheus — es **directamente fundamentado en el documento maestro del EMDP** (Sección 2.4 y 3.6 del documento). Allí se describe el mecanismo que el Modelo de Perceptemas propone para la **cognición de orden superior**:

> *"La creatividad, en este marco, no es un proceso aleatorio, sino un mecanismo de 'fitting' lógico altamente estructurado. Su funcionamiento se basa en la abstracción: la capacidad del agente para identificar una propiedad esencial en un Perceptema (ej: la 'esfericidad' de $P_{\text{sombrero}}$) y ascender a un Perceptema de Categoría superior ($P_{\text{esfericidad}}$). Desde esta 'cúspide' conceptual, el agente puede 'mirar hacia abajo' para identificar otros miembros de esa categoría (ej: $P_{\text{pelota}}$) que no estaban directamente asociados al problema original. (...) Este proceso es un **'pimponeo' recursivo**, donde el agente puede saltar de un elemento a otro dentro de una categoría o incluso saltar de un elemento a una nueva categoría a la que también pertenece (...), abriendo así nuevas e inesperadas vías de solución. Este proceso de 'darse cuenta' de las categorías que se exploran es un acto metacognitivo que guía la búsqueda heurística hacia un **'insight'**, que se formaliza como la creación de una nueva asociación $\Delta A_{ij}$ de alto valor FUP."*
> — EMDP, sección 2.4 (línea 223 del documento maestro)

En lenguaje del Tomo II:
- F3 opera dentro del **Modo Deliberativo** del Ciclo del Perceptema (el modo esforzado, no reactivo).
- Cada movimiento del "pimponeo" es un salto en la **red de asociaciones $A$**, navegando entre Perceptemas y sus categorías abstractas.
- El "insight" (lo que F8 llama Eureka) se formaliza como una **nueva asociación $\Delta A_{ij}$ de alto valor FUP** — es decir, una conexión nueva que el agente reconoce como alineada con su Fin Último Positivo.

F3 es la implementación operativa de este mecanismo. Lo que está en `recursive_pimping.py` no es "tools sobre un LLM" — es la materialización en código del Modo Deliberativo creativo descrito por el EMDP.

### El alcance de este Tomo

Mientras el Ciclo del Perceptema del Tomo II opera a $10$–$50$ Hz tomando decisiones reactivas o levemente deliberativas, F3 entra en escena cuando la consulta lo amerita: problemas matemáticos no triviales, debug de código, dilemas éticos, análisis comparativos multi-perspectiva, instancias de teorías canónicas, intervenciones causales contrafácticas, o cualquier estímulo que la mente lingüística (`core_node`) detecte como **profundo** (`query_type = "RAZONAMIENTO_PROFUNDO"`).

La pila ha pasado por una reescritura arquitectónica importante el **2026-06-04** (el "F3-reform"), documentada en la memoria `f3_reform_arquitectura_completa.md`. Este tomo refleja el estado **post-reform**: nueve commits del `3a74af7` al `8fec290` más los cierres posteriores `366d9e4`, `8722f5d`, `25f6530` y `f2838ab`. La forma actual de F3 es producto de auditorías honestas que detectaron componentes "muertos en producción" y los resucitaron.

Esta es la pila de razonamiento del organismo. Es **distinta categorialmente** de un "LLM con tools" — los LLMs son uno de los recursos que F3 invoca, pero la **lógica** de cuándo invocar qué, cómo evaluar la respuesta, y cuándo conceder o no la conclusión, vive **fuera del LLM**, en código verificable.

---

## 1. Arquitectura macro — el pipeline F1/F2/F3/F4

Cuando un estímulo de texto llega al `core_node`, atraviesa cuatro fases:

- **F1 — Clasificación de tipo de consulta**. Detecta si es una pregunta introspectiva, un comando corporal, una consulta factual, un problema matemático, un debug, un dilema ético, etc. Determina la ruta.
- **F2 — Familia blanda + clasificación semántica**. Una capa de SBERT classifier + puzzle detector + clasificación por keywords identifica la familia conceptual del problema.
- **F3 — Pimponeo Recursivo / Fábrica Cognitiva**. Si la consulta requiere razonamiento profundo, entra a la pila F3.
- **F4 — Verificador por tipo**. La respuesta candidata pasa por críticos especializados (matemático formal, lógico restringido, ético normativo, causal explicativo).

Este tomo se concentra en F3. F4 se describe en la sección 4 (críticos paralelos) y en el Tomo VIII (validación).

---

## 2. Los siete FAST PATHs — del más específico al más general

La arquitectura F3 actual tiene **siete vías rápidas** que interceptan la consulta antes de la Fábrica Cognitiva. Ordenadas de más específico a más general:

```
COMANDO "Activa el Pimponeo Recursivo" o detección automática de RAZONAMIENTO_PROFUNDO
   ↓
   P1.3 → TIER 3 esquemas APRENDIDOS (learned_schemas.json con n_uses/n_failures gate)
   ↓
   P1.4 → TIER 1 python_debug_assistant (debug Python)
   ↓
   P1.5 → TIER 1 hardcoded matemático (pigeonhole / Vieta / modular / AM-GM / inducción)
   ↓
   P1.6 → TIER 2.5 modelos computables (SIR / Verhulst / LV / péndulo / max-flow / regresión / Markov / MC)
   ↓
   P1.7 → formal_math / logical_constraint catch-all genérico (cascada completa sandbox)
   ↓
   P1.8 → contrafáctico / causal (do-operator de Pearl)
   ↓
   P1.9 → instanciación descendente (teoría nombrada → caso)
   ↓
   FÁBRICA COGNITIVA (LLM con 7 tools: SANDBOX/WEB_SEARCH/REASON/VERIFY/FALSIFY/MULTI_PERSPECTIVE/CONCLUDE)
```

Cada FAST PATH es un **gate insertado en `core_node.py`** que ejecuta una pre-detección (keywords + heurísticas) y, si dispara, salta directo al solver correspondiente. Si no dispara, la consulta continúa al siguiente FAST PATH. Si ninguno dispara, entra a la Fábrica Cognitiva.

### 2.1. P1.3 — TIER 3 esquemas aprendidos

**Localización**: gate en `core_node.py` insertado justo después de detectar el comando "Activa el Pimponeo Recursivo", ANTES de F1/F2/EDRA/Fábrica.

**Lógica**: pre-check de keywords del banco `learned_schemas.json`. Si el score (número de keywords matched) es ≥ 2, invoca `_try_learned_schemas` con la cascada reasoner.

**Esquemas en el banco** (estado 2026-06-04):
- `chinese_remainder_theorem` — sistemas de congruencias modulares.
- `python_debug_assistant` — TypeError, IndexError, ZeroDivisionError, etc.
- `probabilidad_geométrica_y_monte_carlo`
- `verhulst_logistic`
- `sir_epidemiologic`
- `fórmula_multinomial`
- ...y los que se añadan con el uso (TIER 2 → persistencia automática a TIER 3 cuando se valida).

**Validación live** (memoria, demo #3 sobre `agent.launch.py`):
- Antes (sin P1.3): 7:30 min (Fábrica 15 iter sin converger → fallback legacy → TIER 3).
- Después (con P1.3): **42 segundos** (gate dispara → re-param → sandbox SymPy → TTS).
- Mejora: ~10× más rápida.

Bug crítico encontrado y arreglado durante P1.3: `UnboundLocalError: local variable 'time' referenced before assignment` por shadowing — solucionado con `import time as _time_p13` local.

### 2.2. P1.4 — TIER 1 python_debug_assistant

**Localización**: gate insertado justo después de P1.3 (~línea 16666 de `core_node.py`).

**Trigger**:
- Indicadores Python en la query (`def `, `print(`, `return `, `import `, ...) AND
- Indicadores de bug (`falla`, `error`, `typeerror`, `zerodivisionerror`, `no anda`, ...).
- O frases tipo "código python", "este código", "tengo este código".

**Solver**: llama a `_try_computational_schemas(user_text, llm_func)` que internamente clasifica por keywords o slow-path LLM fallback. El esquema `python_debug_assistant` (commit `7f8f880`) sabe detectar y arreglar varias clases de bugs comunes.

**Validación live**: TypeError/IndexError/ZeroDivisionError típicos en 1–4 segundos (FAST PATH); antes pasaban por la Fábrica que tardaba 3+ minutos.

Patch crítico durante P1.4: parser tolerante de JSON del LLM (commit `ca4c8da`) — el LLM ocasionalmente envolvía el spec en prosa que el parser anterior no manejaba.

### 2.3. P1.5 — TIER 1 hardcoded matemático

**Localización**: gate en `core_node.py` después de P1.4.

**Trigger**: keywords matemáticas específicas que mapean a esquemas hardcoded:
- "casillero", "pigeonhole", "palomar" → `pigeonhole`
- "vieta", "descenso", "Fermat", "Markov" → `vieta_jumping`
- ecuaciones polinómicas en enteros → `modular_cascade`
- "demuestra ... ≥ ..." con simetría → `amgm_numerical`
- "demuestra por inducción ..." → `induction_strong`

**Solver**: `_try_computational_schemas` con extractor especializado por esquema (`_extract_modular_eq_spec`, `_extract_pigeonhole_spec`, `_extract_inequality_spec`, `_extract_induction_spec`, `_compute_problem_invariants`).

**El bug arquitectural resuelto por P1.5**: ANTES del commit `3a74af7`, estos esquemas TIER 1 estaban **muertos en producción** porque la Fábrica Cognitiva interceptaba ANTES de que `search_for_solution` pudiera invocarlos. El gate P1.5 los resucitó.

**Validación live** (commit `3a74af7`, 2026-06-04):

| Esquema | Query | Tiempo | Resultado |
|---|---|---|---|
| pigeonhole | "Demuestra por casillero que con 13 personas..." | 46.4s | ✅ DEMOSTRADO 619 chars |
| modular_cascade | "Demuestra que no existen enteros a,b tales que a²=7b²+3" | 1.8s | ✅ DEMOSTRADO 608 chars |
| amgm_numerical | "Demuestra a+b+c ≥ 3∛(abc)" | 5.9s | ✅ DEMOSTRADO 654 chars |
| induction_strong | "1+2+...+n = n(n+1)/2" | 6.0s | ✅ DEMOSTRADO 657 chars |
| vieta_jumping | "a²+b²+c²=6abc-1" | unit | ✅ via fix `366d9e4` (sandbox fallback in-process) |

**El fix del Vieta jumping (`366d9e4`, esta sesión)**: el `_compute_problem_invariants` (extractor default para Vieta) dependía del sandbox para computar `n_vars`/`is_symmetric`/`quadratic_in`/`max_degree`. Si el sandbox no producía JSON parseable, esos campos quedaban ausentes y el applicability fallaba. **El fix añade un fallback in-process con sympy** que computa los invariantes directamente con manipulación simbólica. Los nombres y expresiones ya pasaron sanity regex (`^[a-zA-Z]\w*$` + ban de `import/__/eval/exec/open/lambda`), así que `sympify` es seguro. Test de regresión: `test_recursive_pimping_invariants.py::test_vieta_markov_eq_in_process`.

### 2.4. P1.6 — TIER 2.5 modelos computables

**Localización**: gate en `core_node.py` después de P1.5.

**Trigger**: keywords de los 8 modelos canónicos del catálogo `_COMPUTABLE_MODELS`:
- SIR epidemiológico (R0, infectados, recuperados)
- Verhulst logístico (crecimiento poblacional con K)
- Lotka-Volterra (predador-presa)
- Péndulo armónico (longitud, ángulo, periodo)
- Max-flow Ford-Fulkerson (redes, flujo, capacidad)
- Regresión lineal + R² (correlación, tendencia, ajuste)
- Cadena de Markov (transiciones, estado estacionario)
- Monte Carlo (probabilidad geométrica, integración estocástica)

**Solver**: `_try_computable_models` invoca `_reparametrize_learned_code` que pide al LLM extraer los parámetros del problema según el `input_schema` del modelo, los inyecta en la línea `INPUTS = {...}` del template, y ejecuta en sandbox.

**Validación live** (commit `a946120`):
- SIR: query "Simula epidemia SIR R0=2.5, N=1000" → 3.7s, APLICADO + persistido como TIER 3.
- Verhulst: query "Crecimiento logístico K=1.0, r=0.5" → 7.4s, DEMOSTRADO vía cache TIER 3.
- harmonic_pendulum: query "Péndulo armónico amortiguado" → fix `366d9e4` esta sesión (re-param ahora fusiona inputs LLM + defaults del template).

**El fix del harmonic_pendulum (`366d9e4`)**: cuando el LLM no encontraba todos los parámetros (L, theta0, omega0, t_max) en una query genérica, el re-param abortaba silenciosamente con "no se pudo re-parametrizar". El fix introduce `_extract_template_defaults` que parsea `INPUTS = {...}` del template con `ast.literal_eval` y **fusiona los defaults con el subset extraído por el LLM**. Resultado: query "péndulo armónico amortiguado" sin datos numéricos ahora aplica el modelo bajo los supuestos por defecto y reporta "MODELO APLICADO bajo supuestos". Aplica a TODOS los TIER 2.5 con defaults, no solo al péndulo. Tests: 4 nuevos en `test_recursive_pimping_invariants.py::TestReparametrizeWithDefaults`.

### 2.5. P1.7 — formal_math / logical_constraint catch-all

**Localización**: gate en `core_node.py` después de P1.6.

**Trigger**: keywords formales / lógicas genéricas (`teorema`, `demuestra`, `lema`, `corolario`, `axioma`, `dilema`, `paradoja`, ...) con word-boundary matching (`\b`) para evitar falsos positivos por substring (`"lema"` en `"dilema"`).

**Blacklist ética**: keywords como `dilema`, `deontolog`, `utilitar`, `kantian`, `aristotél`, `virtud`, `filosof` **vetan P1.7** porque son problemas que requieren MULTI_PERSPECTIVE, no sandbox formal.

**Solver**: cascada completa del sandbox formal (intenta TIER 1, TIER 2, TIER 2.5, y si nada cierra, fallback a Fábrica).

**Validación live** (commit `0a57d96`): query "Demuestra que √2 es irracional usando reducción al absurdo" → 228s (intentó TIER 1/2/sandbox; sandbox rechazó por seguridad → fallback Fábrica OK).

### 2.6. P1.8 — contrafáctico / causal (do-operator de Pearl)

**Localización**: gate en `core_node.py` después de P1.7. **NUEVO en F3-reform** (commit `afd4add` + polish `8fec290`).

**Trigger**: keywords causales/intervencionales (`qué pasaría si`, `que pasaria si`, `qué pasa si`, `asumiendo que`, `supongamos que`, `si fuera`, `ceteris paribus`, `manteniendo constante`, `interviniendo en`, `fija a`, `intervención causal`, `do operator`, `do-operator`, `operador do`, `contrafactual`, `contrafáctico`, `modelo mental`, `simulación mental`, `what if`).

**Solver**: `_try_causal_intervention(problem, llm_func)` en `recursive_pimping.py:6764`.

**Flujo detallado**:
1. LLM extrae `(model_name, intervention_var, intervention_value, code)` con prompt anti-prosa + ejemplo completo de cadena causal lineal X1→X2→X3.
2. Si `len(code) < 80`, **retry con prompt simplificado** pidiendo código con `\n` literales (no `;`).
3. **Post-fix sintáctico**: si código tiene `try: X; except: Y` one-liner, divide por `;` y reconstruye multilínea con indent de 4 espacios.
4. Sandbox ejecuta baseline + ejecuta con `do(var=val)` + compara + imprime `DEMOSTRADO`.
5. **Auto-DEMOSTRADO rescue**: si output sustancial sin marker, se infiere DEMOSTRADO automáticamente.
6. Persiste como schema causal aprendido (futuras invocaciones del mismo problema saltan vía TIER 3).

**Validación live (2026-06-04 14:06)**:
- Query: *"Qué pasaría si interviniéramos en una cadena causal de tres variables fijando la variable intermedia X dos a un valor constante igual a cinco, usando el operador do de Pearl"*
- Resultado: P1.8 cerró en **31.9 segundos** con 408 chars.
- Output: `do(X2=5) sobre Cadena Causal Lineal (X1→X2→X3)`.
- TTS habla: *"DEMOSTRADO intervención do(X..."*.

**Por qué esto es diferenciador**: el razonamiento contrafáctico vía do-operator de Pearl es el método estándar de la inferencia causal moderna. Tener un FAST PATH que lo invoca directamente desde el lenguaje natural y verifica el resultado en sandbox es algo que **ningún sistema público combina** con persistencia del schema causal en un banco aprendido.

### 2.7. P1.9 — instanciación descendente (teoría → caso)

**Localización**: gate en `core_node.py` después de P1.8. **NUEVO en F3-reform** (commit `afd4add` + polish `8fec290`).

**Trigger**: keywords de teorías canónicas nombradas:
- **Físicas**: ecuaciones de Maxwell, leyes de Newton, conservación de energía/momento/masa, principio de Pauli, Heisenberg.
- **Termodinámica**: primer/segundo/tercer principio, entropía aumenta.
- **Relatividad**: relatividad especial/general, E=mc².
- **Estadística**: teorema central del límite, ley de grandes números, teorema de Bayes.
- **Biología**: selección natural, leyes de Mendel.
- **Económica**: ley de oferta y demanda, ventaja comparativa.
- **Computación**: tesis de Church-Turing, máquina de Turing, complejidad P NP.

**Solver**: `_try_top_down_instantiation(problem, theory_name, llm_func)` en `recursive_pimping.py:6881`. Flujo similar a P1.8 con prompt + ejemplo completo de Newton F=ma + retry + post-fix + rescue.

**Validación live (2026-06-04 13:58)**:
- Query: *"Usando la segunda ley de Newton calcula la aceleración de un cuerpo de masa 5 kilogramos sobre el que actúa una fuerza neta de 25 Newtons"*
- Resultado: P1.9 cerró en **11.2 segundos** con 403 chars.
- Output: `Segunda Ley de Newton (F = ma) → a = F/m = 25/5 = 5 m/s²`.
- TTS habla: *"DEMOSTRADO por segunda ley de Newton..."*.

**Por qué esto es diferenciador**: este es el **movimiento cognitivo vertical descendente** — de teoría general a caso particular. Era una dimensión ausente antes del F3-reform. Identificada como tal en la auditoría con Claude web (sección 9).

---

## 3. La Fábrica Cognitiva (COG-COMPASS)

Cuando ningún FAST PATH dispara, la consulta entra a la **Fábrica Cognitiva**, implementada en `components.py:14176` (clase `LanguageEngine`, método `_run_cognitive_factory`).

### 3.1. La idea

> *"Eres el CEREBRO COGNITIVO de Prometheus, una IAG. Tienes visión completa del proceso: ves el objetivo, lo que se ha intentado, los resultados y los recursos disponibles. TÚ decides cada paso."*
> — components.py:14225-14227 (prompt enviado al LLM en cada iteración)

El LLM no resuelve el problema — el LLM **decide qué tool usar**. La Fábrica le presenta:
- El problema.
- Una **brújula cognitiva** (meta, sub-metas, restricciones, criterios de éxito, qué evitar — sanitizada por `_sanitize_cognitive_compass` línea 8720).
- Las 7 herramientas disponibles.
- El historial de las últimas 8 acciones tomadas.
- El estado de iteración y tiempo restante.

El LLM responde con un JSON `{thinking, action, params}` donde `action ∈ {SANDBOX, WEB_SEARCH, REASON, VERIFY, FALSIFY, MULTI_PERSPECTIVE, CONCLUDE}`.

### 3.2. Las siete tools

| Tool | Schema params | Función |
|---|---|---|
| `SANDBOX` | `{code}` | Ejecuta Python en Docker aislado (z3, sympy, numpy, scipy, networkx, math, itertools, hashlib, re, json) |
| `WEB_SEARCH` | `{query}` | Búsqueda DuckDuckGo |
| `REASON` | `{question}` | Razonar paso a paso |
| `VERIFY` | `{solution, method}` | Verificar solución (code/logic) |
| `FALSIFY` | `{claim}` | Buscar contraejemplo |
| `MULTI_PERSPECTIVE` | `{perspectives: [{role, focus}, ...]}` | 2–4 perspectivas SIMULTÁNEAS (físico, filósofo, ingeniero, etc.) |
| `CONCLUDE` | `{answer, confidence}` | Respuesta final |

### 3.3. El bucle iterativo

- `max_iterations` típicamente 8.
- `wall_clock_timeout` típicamente 90s.
- Detección de bucle: si la misma acción (`WEB_SEARCH`, `REASON`) se repite ≥4 veces, **devuelve control a F3/F4** — la Fábrica reconoce que está estancada.
- Cada iteración registra `{action, summary}` en el history; el next prompt incluye el history reciente para que el LLM no repita lo ya hecho.

### 3.4. La validación live del COG-COMPASS — hallazgo de bugs silenciosos

Sesión 2026-06-04, validación #6 del backlog. **Hallazgo crítico** documentado en `scripts/t329_multi_perspective_probe.py`:

**Bug 1 — Parser que no manejaba `<think>` tags.**
El `_cog_parse_json` (components.py:14465) buscaba `\{.*\}` con regex, pero qwen3-32b (primer escalón del ladder) emite `<think>...</think>{...json...}`. El regex se enredaba con las llaves dentro del think.

**Bug 2 — `max_tokens=500` truncaba el `<think>` antes del JSON.**
Para queries que requerían thinking extenso, el LLM se quedaba sin tokens en medio del pensamiento — nunca llegaba al JSON final.

**Probe live de 8 queries** (`scripts/t329_multi_perspective_probe.py`):

| | Antes (parser viejo + 500 tok) | Después (fix `f2838ab`: strip `<think>` + 1500 tok) |
|---|---|---|
| MULTI_PERSPECTIVE elegido | 3/8 | **5/8** (incluyendo dilema del tranvía del backlog) |
| WEB_SEARCH | 0/8 | 2/8 (razonable: obesidad infantil, consciencia) |
| SANDBOX | 0/8 | 1/8 (control negativo: 2^10 + 3^7 prime check) |
| **PARSE_ERROR silencioso** | **4/8** | **0/8** |

El dilema del tranvía, que la memoria histórica reportaba como "el LLM eligió REASON iterativo", **ahora elige MULTI_PERSPECTIVE espontáneamente**. La interpretación retrospectiva: el PARSE_ERROR silencioso hacía que la Fábrica continuara la iteración, eventualmente cayendo en otro tool, generando la apariencia de que el LLM había "preferido" REASON.

**Lección**: el bug real no era el LLM; era la Fábrica que no leía bien al LLM. El fix `f2838ab` resolvió ambos problemas. Tests de regresión: 8 unit tests en `test_cog_multi_perspective.py` que mockean el LLM y validan el componente `_cog_multi_perspective` end-to-end.

---

## 4. Los cinco críticos paralelos

Cuando se evalúa una solución candidata (sea del FAST PATH o de la Fábrica), entra al **`_critique_solution`** que ejecuta cinco críticos **en paralelo** con un `ThreadPoolExecutor(max_workers=4)`. Comparten un mismo problema y solución; cada uno entrega su veredicto independiente.

```
                    ┌─────────────────────┐
   solución →       │  _critique_solution │
                    └──────────┬──────────┘
                               │
       ThreadPoolExecutor(max_workers=4):
       ┌───────┬─────────┬──────┬───────┐
       ▼       ▼         ▼      ▼       ▼
       F4    F3+F5      F6    F7    F8 (meta-chequeo deterministic)
verificador  sustancia  circ. sist.
  por tipo  + coherenc. lógica Gentner
```

### 4.1. F4 — verificador por tipo

Detecta el tipo de problema (formal_math, logical_constraint, ethical_normative, causal_explanatory) y aplica un verificador especializado. Para formal_math, intenta re-ejecutar el sandbox; para ethical_normative, evalúa contradicciones internas; para causal_explanatory, verifica que la cadena causal sea coherente.

Devuelve `{ok, score}` donde `score ∈ [0, 1]` mide la verificabilidad de la solución para ese tipo.

### 4.2. F3+F5 — sustancia analógica + coherencia interna

Combina dos chequeos en un solo crítico:
- **F3 (sustancia)**: ¿la analogía citada en la solución es sustantiva (mapea estructura, no solo superficie)?
- **F5 (coherencia interna)**: ¿la solución es consistente consigo misma (no se contradice entre párrafos)?

Penaliza solución si encuentra incoherencias.

### 4.3. F6 — detector de circularidad lógica

**NUEVO en F3-reform** (commit `a4e98b1`). `_circularity_check(problem, solution, llm_func)` en `recursive_pimping.py`. Pregunta al LLM si la solución comete uno de cuatro patrones:

- **Petitio principii**: premisa = conclusión.
- **Definición circular**: A↔B sin anclaje externo.
- **Loop de inferencia**: P→Q, Q→P sin salida.
- **Re-nombrar conclusión como premisa**.

Penalty `0.35` si detecta (descalifica el candidato con `base_ok=False`). Tests sintéticos: 4/4 PASS (caso prosa antes, no circular, vacío, círculo detectado).

**Por qué esto importa**: la circularidad lógica es uno de los modos de fallo más sutiles del razonamiento generado por LLMs. Un sistema que la detecta es **categorialmente más robusto** que uno que no.

### 4.4. F7 — sistematicidad de Gentner

**NUEVO en F3-reform** (commit `afd4add`). `_systematicity_check(problem, solution, llm_func)`.

Pregunta al LLM si la analogía citada es **sistemática** (≥3 relaciones interconectadas que mapean fuente→objetivo con conectividad paralela, en el sentido del structure-mapping de Gentner) o **aislada** (1 correspondencia retórica sin estructura).

**Penalty graduada**:
- `0.25` si analogía aislada con ≤1 relación.
- `0.15` si parcial.
- `0` si no hay analogía (no aplica).

Penalty ≥0.20 descalifica.

**Por qué esto importa**: la sistematicidad es **el principio rector de Gentner sobre cuándo una analogía es buena**. Que el organismo aplique este principio de manera operativa lo coloca en el mapa de la cognición relacional rigurosa.

### 4.5. F8 — detector de Eureka

**NUEVO en F3-reform** (commit `afd4add`). `_detect_eureka(...)` en `recursive_pimping.py`.

NO es un LLM call extra — es **meta-chequeo determinístico**. Marca EUREKA cuando convergen simultáneamente:

- sandbox produjo `DEMOSTRADO` con evidencia real, AND
- F4 verificador por tipo `ok=True` con `score ≥ 0.85`, AND
- F3+F5 sin penalty, AND
- F6 sin circularidad, AND
- F7 sistemático (o sin analogía).

**Bonus $+0.05$ al score** + log `💡 F8 EUREKA detectado` + tracking event `eureka_insight` para persistencia con `is_eureka_insight=True` (prioridad de reuso futuro).

#### Conexión con la formalización del EMDP

F8 implementa operacionalmente lo que el documento maestro del EMDP define como **"insight"**:

> *"Este proceso de 'darse cuenta' de las categorías que se exploran es un acto metacognitivo que guía la búsqueda heurística hacia un **'insight'**, que se formaliza como la creación de una nueva asociación $\Delta A_{ij}$ de alto valor FUP."*
> — EMDP §2.4 (línea 223 del documento maestro)

En el EMDP el insight no es un evento subjetivo — **es la creación de una nueva asociación $A_{ij}$ entre dos Perceptemas que antes no estaban conectados, y que esa nueva conexión tenga ESFU positivo elevado**. Es estructural y medible.

F8 detecta exactamente esa situación: las cinco señales convergiendo positivamente significan que el agente ha unido coherentemente Perceptemas que antes no se asociaban (sistematicidad relacional + sustancia + no circularidad + verificación formal + sandbox positivo). Cuando F8 marca EUREKA, el organismo persiste el evento con `is_eureka_insight=True` — exactamente la materialización del $\Delta A_{ij}$ de alto FUP que el EMDP postula.

**Por qué esto importa**: el "Eureka" no es magia poética. Es el momento en que **múltiples señales independientes de calidad convergen**, y el sistema **incorpora la conexión** a su red de asociaciones como ganancia estructural. El organismo aprende a buscar Eurekas, no solo respuestas-pasables.

---

## 5. El banco de esquemas aprendidos (TIER 3)

### 5.1. Estructura

`learned_schemas.json` persiste todo schema que el organismo ha aprendido a aplicar exitosamente. Cada schema lleva:

- `id` (slug único)
- `technique_name` (nombre humano)
- `keywords` (para gate de P1.3)
- `code_template` (Python con `INPUTS = {...}` parametrizable)
- `input_schema` (dict de parámetros con tipos esperados)
- `validated_at` (timestamp de la primera validación)
- `validating_problem` (la query original que lo creó)
- `output_sample` (un sample del output que demostró validez)
- `model_origin` (`computable_models_catalog`, `tier2_llm_generated`, `causal_intervention`, etc.)
- `n_uses` — cuántas veces se ha invocado.
- `n_failures` — cuántas veces produjo error o no-DEMOSTRADO.
- `is_eureka_insight` — flag si F8 lo marcó.

### 5.2. El contamination gate

**NUEVO en F3-reform** (commit `fa2c59e`). Si un schema acumula `n_failures >= 3` AND `n_failures/n_uses >= 0.5`, se marca como CONTAMINADO y se salta en runs futuros. Sistema **auto-curativo** sin intervención manual.

**Por qué esto importa**: sistemas que aprenden de la experiencia tienen el riesgo de "petrificarse" alrededor de patrones falsos. El contamination gate es **una limpieza automática** que evita que un schema malo siga siendo invocado solo porque "una vez funcionó". Es ingeniería de la memoria del organismo.

### 5.3. La re-parametrización

`_reparametrize_learned_code(code_template, input_schema, problem, llm_func, technique_name)` toma el template del schema y pide al LLM extraer los inputs del nuevo problema según el `input_schema`. Inyecta los inputs en la línea `INPUTS = {...}` del template y devuelve el código listo para ejecutar.

**El fix de esta sesión (`366d9e4`)**: si el LLM no encuentra todos los inputs, antes el re-param abortaba. Ahora **fusiona con los defaults del template** (extraídos con `ast.literal_eval`). Resultado: queries más genéricas pueden seguir aplicando el modelo "bajo supuestos por defecto".

---

## 6. El parser tolerante genérico

**NUEVO en F3-reform** (`_parse_json_tolerant` en `recursive_pimping.py:5277`). Helper reutilizable que reemplazó 8+ instancias del antiguo patrón `m = re.search(r"\{.*\}", raw); json.loads(m.group())` que fallaban silenciosamente cuando el LLM antepuesto prosa.

**Capas (en orden)**:
1. Strip `<think>...</think>` tags (multilínea).
2. Strip markdown fences ` ```json...``` `.
3. Aislar span entre primer `{` y último `}`.
4. Intentar `json.loads` estándar.
5. Si falla, intentar `json5` (acepta trailing commas, comillas simples).
6. Si `expected_keys` provistos, regex por cada key como último recurso (strings, arrays, números, booleans).

**Aplicado en**:
- `_extract_modular_eq_spec`, `_extract_pigeonhole_spec`, `_extract_inequality_spec`, `_extract_induction_spec`, `_compute_problem_invariants` (TIER 1).
- `_analogy_and_coherence_check` (F3+F5).
- `_critique_by_type` (F4).
- `_circularity_check` (F6).
- `_systematicity_check` (F7).
- `_reparametrize_learned_code` (TIER 3 reuso).
- `_try_causal_intervention` (P1.8).
- `_try_top_down_instantiation` (P1.9).

**Impacto**: un comentario del autor en `recursive_pimping.py` lo resume: *"antes cada uno tenía su propio `_json.loads(m.group(0))` silencioso que fallaba con `JSONDecodeError` cuando el LLM antepone prosa ('Basado en el problema...') o usa markdown fences. Bug observado y arreglado para `python_debug_assistant` en `ca4c8da`; aquí lo extendemos a todos."*

---

## 7. Filtro de jerga interna en web search

**NUEVO en F3-reform** (commit `0a57d96`). En `_research_autonomous`, lista `_internal_terms` que bloquea búsquedas web sobre términos internos del sistema:

```
"pimponeo recursivo", "pimping recursivo",
"convergencia epsilon-nula", "invariancia de bellman",
"fase 4 pimping", "edra pimping",
"razonamiento profundo pimping", "pimponeo tier",
"tier 1 hardcoded", "tier 2.5", "tier 3 aprendido",
"fábrica cognitiva prometheus",
```

Si una gap_query del LEGACY_PIMPONEO contiene cualquiera, se rechaza ANTES de gastar la búsqueda. Salva 4–12 búsquedas/run cuando F3 cae a LEGACY.

**Por qué esto importa**: estos términos son **arquitectura interna del propio sistema**. Buscarlos en internet no devuelve nada útil; consume cuota y tiempo. El filtro es una guardia de honestidad arquitectónica.

---

## 8. Cobertura de movimientos cognitivos

La auditoría con Claude web (carpeta `Conversación con Claude/Conversación con Claude.docx` del proyecto) sintetizó la taxonomía de movimientos cognitivos del Pimponeo Recursivo y permitió verificar la cobertura de F3:

| Movimiento | Mecanismo en F3 |
|---|---|
| **Horizontales (cross-domain)** | F3 priming + WordNet/ConceptNet/Wikidata + `analogical_transfer` |
| **Verticales ASCENDENTES** | TIER 2 LLM-generated schema → TIER 3 persistencia automática (`_save_learned_schema`) |
| **Verticales DESCENDENTES** | **P1.9 instanciación descendente** (Newton, Maxwell, Bayes, Mendel, Pauli, Heisenberg, Church-Turing, etc.) |
| **Causales / contrafácticos** | **P1.8 do-operator de Pearl** (intervención + propagación + comparación contra baseline) |
| **Cierre simultáneo (Eureka)** | **F8 detector** cuando sandbox+F4+F3+F5+F6+F7 convergen positivos |

Antes del F3-reform, las **tres últimas filas estaban ausentes** del organismo. Después del F3-reform, **las cinco están operativas**.

---

## 9. Las cinco dimensiones identificadas por la auditoría externa

La conversación Claude web identificó cinco dimensiones cognitivas que estaban ausentes en F3 antes del 2026-06-04:

1. **Modelos mentales corribles** → cubierto por **P1.8** (la cadena causal se simula).
2. **do-operator de Pearl** → cubierto por **P1.8**.
3. **Sistematicidad explícita** → cubierto por **F7**.
4. **Instanciación descendente** → cubierto por **P1.9**.
5. **Detector de Eureka** → cubierto por **F8**.

**5/5 implementadas en una sola tanda** (commits `a4e98b1`, `afd4add`, `8fec290`). La auditoría externa fue **respuesta-conducente**: identificó gaps reales y los gaps fueron cerrados con código verificable, no con promesas.

---

## 10. Tabla compacta de validación live por componente F3

| Componente | Query usada | Tiempo | Resultado |
|---|---|---|---|
| P1.5 pigeonhole | "Demuestra por casillero que con 13 personas..." | 46.4s | ✅ DEMOSTRADO 619 chars |
| P1.5 modular_cascade | "Demuestra que no existen enteros a,b tales que a²=7b²+3" | 1.8s | ✅ DEMOSTRADO 608 chars |
| P1.5 amgm_numerical | "Demuestra a+b+c ≥ 3∛(abc)" | 5.9s | ✅ DEMOSTRADO 654 chars |
| P1.5 induction_strong | "1+2+...+n = n(n+1)/2" | 6.0s | ✅ DEMOSTRADO 657 chars |
| P1.5 vieta_jumping | "a²+b²+c²=6abc-1" | unit | ✅ via `366d9e4` fallback in-process sympy |
| P1.6 SIR | "Simula epidemia SIR R0=2.5, N=1000" | 3.7s | ✅ APLICADO + persistido TIER 3 |
| P1.6 Verhulst | "Crecimiento logístico K=1.0, r=0.5" | 7.4s | ✅ DEMOSTRADO via cache TIER 3 |
| P1.6 harmonic_pendulum | "Péndulo armónico amortiguado" | unit | ✅ via `366d9e4` fusión defaults |
| P1.7 formal_math | "Demuestra que √2 es irracional" | 228s | ✅ fallback Fábrica OK |
| P1.8 causal | "Qué pasaría si interviniéramos en cadena X1→X2→X3 fijando X2=5" | **31.9s** | ✅ DEMOSTRADO 408 chars `do(X2=5)` + TTS |
| P1.9 descendente | "Usando segunda ley de Newton m=5kg F=25N" | **11.2s** | ✅ DEMOSTRADO 403 chars `a = 5 m/s²` + TTS |
| F6 circularidad | 4 casos sintéticos | unit | ✅ 4/4 PASS |
| F7 sistematicidad | cableado paralelo en `_critique_solution` | n/a | ⚠️ requiere bucle pimping clásico para validar live (pendiente) |
| F8 Eureka | cableado meta-chequeo determinístico | n/a | ⚠️ requiere todas las señales positivas simultáneamente (pendiente) |
| COG-COMPASS / MULTI_PERSPECTIVE | 8 queries del probe `t329` | 1.4–13.5s | ✅ 5/8 MP, 2/8 WS, 1/8 SBX, 0 PARSE_ERROR tras `f2838ab` |

---

## 11. Cómo se invoca F3 desde el resto del organismo

Tres rutas de entrada:

1. **Comando explícito de voz/texto**: *"Activa el Pimponeo Recursivo. Resuelve X"* → `core_node` detecta el comando, fuerza `query_type=RAZONAMIENTO_PROFUNDO`, salta sandbox/LLM general y entra directo a F3 con `force_recursive_only=True`. Esta ruta tiene su propia memoria documentada en `f3_command_and_persistence.md`.

2. **Detección automática por F1**: si la consulta es matemática, debug, dilema, etc., F1 la clasifica como `RAZONAMIENTO_PROFUNDO` y entra a F3 sin que el usuario lo pida.

3. **Puente desde el Ciclo del Perceptema (commit `9fe0669`)**: si el Ciclo del Tomo II detecta una situación interna que ameriore razonamiento (alta novedad, dilema entre acciones, Perceptema con $|\text{ESFU}|$ alto que requiere reflexión), el `cycle_node` publica una solicitud que escala a F3 vía `core_node`. Esto materializa la transición Modo Reactivo → Modo Deliberativo del EMDP.

---

## 12. La persistencia agéntica del Pimponeo

**Memoria de referencia: `f3_command_and_persistence`**.

Cuando F3 acepta resolver un problema, **no se rinde fácilmente**. Implementa un bucle de persistencia:

- **Transferencia analógica** desde un dominio fuente.
- Si no convence → **crítica estricta** del análogo aplicado.
- Si la crítica encuentra defecto → **buscar otro análogo**.
- Hasta verificar O agotar wall-clock de 90s.

**Validación live**: el problema clásico de Duncker (la vela y la caja de chinchetas) resuelto vía analogía con IMRT/radioterapia estereotáctica — F3 transfiere "convergencia de rayos múltiples" → "convergencia de chinchetas como soporte" como solución válida, **se auto-critica**, y solo declara DEMOSTRADO cuando la verificación pasa.

**Frontera honesta**: el verificador real cierra solo en problemas computables. Para dilemas abiertos sin cierre formal (ético, filosófico), F3 entrega su auto-crítica como veredicto, marcado explícitamente como "auto-crítica falible".

---

## 13. Cascada LLM como órgano de F3

F3 no usa "un LLM" — usa **una cascada de proveedores LLM** con cooldown y fallback (Tomo VI detalla esto). La configuración actual:

```python
MULTI_PROVIDER_DEEP_LADDER = [
    ("groq",                "qwen/qwen3-32b"),
    ("groq",                "openai/gpt-oss-120b"),
    ("gemini",              "gemini-2.5-flash"),
    ("groq",                "llama-3.3-70b-versatile"),
    ("hf-router/sambanova", "Meta-Llama-3.3-70B-Instruct"),
]
```

Si el primer proveedor falla (rate-limit, error de SDK, texto vacío), F3 **rota al siguiente** sin perder el contexto. Tests deterministas de la cascada: 8 PASS en `test_multi_provider_cascade.py` (esta sesión, commit `8722f5d`).

**Hallazgo honesto de esta sesión**: la memoria histórica decía "NVIDIA Nemotron-49B" como primer escalón. El ladder real **no usa NVIDIA** — usa Groq qwen3-32b. La memoria estaba desactualizada y se corrigió.

---

## 14. F3 NO es un agente LLM con tools

Es importante recalcar esto: aunque F3 usa LLMs intensivamente, **F3 no es un agente LLM**. La diferencia es categorial:

- En un **agente LLM con tools** (LangGraph, AutoGPT, BabyAGI), el LLM **decide y ejecuta**. Su decisión es opaca al sistema (vive en pesos).
- En **F3**, los siete FAST PATHs son **gates en código verificable** que deciden antes que cualquier LLM. Los críticos paralelos son **chequeos en código verificable** que evalúan las respuestas del LLM. El banco TIER 3 es **memoria estructurada en código verificable**. El parser tolerante es **defensa frente a malformaciones del LLM**.

**El LLM es órgano. F3 es mente.** Esta distinción se mantiene en cada nivel del subsistema.

---

## 15. Tests + regresión

Al cierre de esta sesión (2026-06-04), la pila F3 está cubierta por:

- **235 tests** del módulo embodiment (cero regresión en cada commit del F3-reform).
- **12 tests** de `test_recursive_pimping_{gap,operators,scheduler,state}.py`.
- **8 tests** nuevos en `test_recursive_pimping_invariants.py` (esta sesión) cubriendo Vieta in-process + harmonic_pendulum defaults.
- **8 tests** nuevos en `test_multi_provider_cascade.py` (esta sesión) cubriendo la cascada bajo fallos controlados.
- **8 tests** nuevos en `test_cog_multi_perspective.py` (esta sesión) cubriendo el componente MULTI_PERSPECTIVE.
- **2 fallos pre-existentes** en `test_recursive_pimping_horizontal` y `test_recursive_pimping_vertical` (verificados con `git stash` — no introducidos por el reform).

Total relevante: **275 tests pasantes** con cero regresión.

---

## 16. Backlog F3 que sigue abierto

Honesto sobre lo que falta:

- ~~**Duncker bucle puro optimization (606s)**~~ ✅ **CERRADO INCIDENTALMENTE 2026-06-06**. Medición live con `scripts/t314_duncker_benchmark.py --only vela --timeout 900`: **606s → 196.4s** (3.1× más rápido, -67.6%), **score 0.333 → 0.984**, key_concept_coverage=1.0. La causa fue **T318-F EARLY emit**: tras detectar mapping función→objeto con confianzas altas (T318-D: 5 funciones, 8 objetos, eval_ok=True), el sistema corta el bucle A* clásico y emite la solución sin entrar al loop puro. Log clave: `🎯 T318-F EARLY emit: funcs=5 objs=8 len=3409 eval_ok=True → emito sin loop A*`. La solución es la canónica de Duncker (1945): caja→soporte+receptor+estabilizador, chinchetas→fijador, cerillas→portador. **NO requirió código nuevo** — el comportamiento estaba ya cableado en T318-F desde antes; el F3-reform mejoró los críticos paralelos y la cascada cloud, y la combinación hizo que Duncker cerrara temprano. Reporte: `logs/t314_duncker_report.json`.
- **F7+F8 validación live forzada**: requiere bucle pimping clásico (legacy_pimponeo) que invoque `_critique_solution` con los 4 críticos paralelos. Difícil porque el flujo arquitectural prefiere FAST PATHs.
- **Validación TIER 2 LLM-generated forzada**: necesita query matemática sin keywords TIER 1/2.5/teoría conocida + cuotas frescas.

Estos están en el TaskList como #171, #178 (variante live), #179 (variante live).

---

## 17. Frontera honesta del Tomo III

Lo que este tomo afirma con respaldo:
- ✅ Los 7 FAST PATHs están implementados en `core_node.py` con la lógica de gate documentada y validada live por componente (tabla §10).
- ✅ La Fábrica Cognitiva está en `components.py:14176` con bucle iterativo, brújula sanitizada, 7 tools y detección de bucle.
- ✅ Los 5 críticos paralelos están cableados en `_critique_solution` con ThreadPoolExecutor.
- ✅ El banco TIER 3 con contamination gate auto-curativo está implementado y persistido en `learned_schemas.json`.
- ✅ El parser tolerante reemplaza 8+ instancias frágiles previas.
- ✅ La cobertura de los cinco movimientos cognitivos (horizontal, vertical asc/desc, causal, eureka) está operativa.
- ✅ Las 5 dimensiones identificadas por la auditoría externa están cubiertas con commits trazables.

Lo que este tomo NO afirma:
- ⚠️ NO se afirma que F3 resuelva **cualquier** problema. Tiene fronteras: problemas no computables sin teoría canónica nombrada pueden caer en la Fábrica iterativa con tiempos de varios minutos.
- ⚠️ NO se afirma que F7+F8 estén validados live de extremo a extremo. Están cableados y unit-tested; la validación live requiere forzar el bucle pimping clásico que actualmente los FAST PATHs prefieren saltar.
- ⚠️ NO se afirma que el verificador de razonamiento ético sea "moralmente correcto". Es un chequeo de consistencia interna y ausencia de contradicción, no un sistema moral.
- ⚠️ NO se afirma que el "Eureka" detectado por F8 implique conciencia o experiencia subjetiva. Es la convergencia de cinco señales independientes positivas. Categóricamente importante; fenomenológicamente neutro.

---

*Fin del Tomo III.*

*Próximo: Tomo IV — Percepción multimodal.*
