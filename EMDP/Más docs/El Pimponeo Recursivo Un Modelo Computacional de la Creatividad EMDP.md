### **El Pimponeo Recursivo: Un Modelo Computacional de la Creatividad Basado en la Búsqueda Horizontal y Vertical dentro de la Arquitectura de Perceptemas**

**Andrés Eduardo Gonzales Palacios**

-------------------------------------------

**Resumen (Abstract)**

La creatividad, particularmente la capacidad de generar soluciones novedosas a través del razonamiento analógico, sigue siendo uno de los mayores desafíos para las arquitecturas cognitivas y la inteligencia artificial. Los modelos existentes a menudo luchan por unificar la fluidez asociativa con el razonamiento estructural abstracto. Este artículo presenta un mecanismo computacional para la creatividad, denominado "Pimponeo Recursivo", que emerge de la arquitectura fundamental del Modelo de los Perceptemas (MP). Proponemos que el proceso creativo no es una función monolítica, sino una danza dinámica y recursiva entre dos procesos de búsqueda complementarios: una **Búsqueda Horizontal** basada en la similitud perceptual y afectiva entre experiencias concretas, y una **Búsqueda Vertical** que navega la jerarquía de abstracción de la red de memoria. El modelo formaliza cómo la interacción de estas dos búsquedas, orquestada por el Control Ejecutivo y guiada por la heurística afectiva del Fin Último (FUP/FUN), permite a un agente descubrir analogías distantes y construir soluciones innovadoras. Este mecanismo ofrece una explicación unificada y psicológicamente plausible para el pensamiento analógico, el "insight" y la combinación conceptual.

---

**1. Introducción**

El estudio de la creatividad humana ha revelado una tensión fundamental entre el pensamiento asociativo, fluido y rico en matices, y el pensamiento lógico, estructurado y abstracto. Las teorías cognitivas han intentado capturar esta dualidad, desde los modelos de pensamiento dual (Kahneman, 2011) hasta las teorías de la analogía como núcleo de la cognición (Hofstadter & Sander, 2013). Sin embargo, la formalización de un mecanismo que integre ambos modos de manera fluida en una arquitectura computacional sigue siendo un problema abierto, un desafío central para los modelos computacionales de la creatividad (Boden, 2004).

El Modelo de los Perceptemas (MP) ofrece un marco único para abordar este desafío. Al postular el **Perceptema (𝑃𝑖)** —una estructura de datos que encapsula una experiencia multisensorial (𝑃𝑖) y su valoración afectiva (𝑆𝑖)— como la unidad fundamental de la memoria, el modelo ya integra de forma nativa la información perceptual y el significado subjetivo, alineándose con las teorías de la cognición anclada o "grounded" (Barsalou, 1999). La creatividad, en este contexto, no es un módulo añadido, sino una propiedad emergente de la forma en que el sistema navega su **Red de Experiencia (𝑋)**.

Este artículo se centra en detallar el algoritmo central de la creatividad en el MP: el **Pimponeo Recursivo**. Argumentamos que este proceso dinámico, que combina una búsqueda por "parecencia" entre elementos concretos (horizontal) con una navegación entre niveles de abstracción (vertical), constituye el motor del descubrimiento analógico y la resolución de problemas novedosos.

---

**2. Los Fundamentos de la Búsqueda en la Red de Experiencia**

Para entender el proceso creativo, primero debemos definir los dos modos fundamentales de navegación a través de la Red de Experiencia (𝑋).

**2.1. Búsqueda Horizontal: El Fitting por Parecencia**

La Búsqueda Horizontal es el proceso más fundamental de la cognición reactiva, análogo a los modelos de propagación de la activación en redes semánticas (Collins & Loftus, 1975). Opera a nivel de los Perceptemas concretos (memorias de eventos, objetos o personas específicas) y se basa en el principio de similitud. Cuando el sistema se enfrenta a un estímulo o un problema, la búsqueda horizontal explora la red en busca de otros Perceptemas que sean "parecidos".

Esta "parecencia" no es meramente estructural, sino que se basa en un cálculo de similitud ponderado por características contextuales, un concepto explorado en profundidad por Tversky (1977). En el MP, se calcula utilizando la **Similitud Global Atendida (sim𝑖,𝑔𝑙𝑜𝑏𝑎𝑙)**:

**sim𝑖,𝑔𝑙𝑜𝑏𝑎𝑙 = ∑𝑚𝑜𝑑∈𝑀 𝑊𝑎𝑡𝑡,𝑖,𝑚𝑜𝑑 ⋅ sim𝑖,𝑚𝑜𝑑** (Ec. 4.1c)

Donde `sim𝑖,𝑚𝑜𝑑` es la similitud perceptual objetiva en una modalidad sensorial y `𝑊𝑎𝑡𝑡,𝑖,𝑚𝑜𝑑` es el peso atencional que el sistema asigna a esa modalidad en el contexto actual.

* **Función:** Este mecanismo es responsable del reconocimiento de patrones, la evocación de recuerdos directos y el pensamiento asociativo básico. Es rápido, eficiente y constituye la base del "flujo reactivo".
* **Limitación:** Por sí sola, la búsqueda horizontal es insuficiente para la creatividad genuina. Puede encontrar soluciones a problemas que son muy similares a problemas pasados, pero falla cuando se requiere un salto conceptual o una analogía distante, un fenómeno conocido como fijación de diseño (Jansson & Smith, 1991).

**2.2. Búsqueda Vertical: El Ascenso y Descenso por la Abstracción**

La Búsqueda Vertical es el acto de navegar a través de la jerarquía de la Red de Experiencia. La red no es plana; los Perceptemas se organizan en niveles de abstracción, desde instancias concretas hasta categorías de orden superior ($P_{regla}$), reflejando los principios de la teoría de prototipos y la organización categórica del conocimiento (Rosch, 1975).

* **Ascenso Vertical (Abstracción):** Ocurre cuando el sistema se mueve desde un Perceptema concreto hacia su categoría padre. Por ejemplo, al activarse $P_{mi-perro-Fido}$, el sistema puede ascender a $P_{perro}$, luego a $P_{mamífero}$. Este ascenso se logra siguiendo las conexiones asociativas (A) que han sido reforzadas por el aprendizaje de categorías.
* **Descenso Vertical (Instanciación):** Es el proceso inverso. El sistema se mueve desde un Perceptema de categoría (ej: $P_{herramienta}$) hacia uno de sus miembros concretos (ej: $P_{martillo}$).

* **Función:** La búsqueda vertical es la base del razonamiento simbólico y la categorización. Permite al sistema pensar en términos de conceptos generales en lugar de estar atado a instancias específicas.

---

**3. El Pimponeo Recursivo: La Danza Dinámica de la Creatividad**

La creatividad emerge cuando el Control Ejecutivo, ante un problema que el flujo reactivo no puede resolver, orquesta una interacción dinámica y recursiva entre las búsquedas horizontal y vertical. Este proceso, que llamamos "Pimponeo Recursivo", es el núcleo del Modo Deliberativo y comparte similitudes conceptuales con modelos generativos de la creatividad como el modelo Geneplore (Finke, Ward, & Smith, 1992), que postula una fase generativa seguida de una fase exploratoria.

**3.1. Algoritmo Conceptual: `RecursivePingPong`**

Imaginemos un problema que requiere una solución creativa, como el clásico problema de la vela de Duncker (1945): **"¿Cómo fijar una vela a la pared si solo tienes la vela, una caja de chinchetas y cerillas?"**. El problema es superar la fijación funcional de la caja como un mero contenedor.

`RecursivePingPong(P_actual, P_objetivo, profundidad_actual, profundidad_max)`

1.  **Evaluación Afectiva (Heurística ESFU):** Se evalúa el estado actual `P_actual` usando la `ESFU`. Si es suficientemente positivo o la `profundidad_actual` excede `profundidad_max`, el proceso termina. Esta heurística evita que la búsqueda se extienda indefinidamente.

2.  **Ascenso Vertical (Abstracción Funcional):** El sistema realiza una búsqueda vertical ascendente desde el objeto problemático, $P_{caja-de-chinchetas}$, para identificar su categoría funcional abstracta. En lugar de "contenedor", el sistema debe abstraer a una función más general. *Ejemplo:* $P_{objeto-con-superficie-plana}$.

3.  **Búsqueda Horizontal (Analogía Abstracta):** En este nuevo nivel de abstracción, el sistema realiza una búsqueda horizontal. No busca otros contenedores, sino **conceptos que cumplan una función análoga**. *Ejemplo:* Busca otras categorías que encajen en $P_{objeto-con-superficie-plana}$, como $P_{estante}$ o $P_{plataforma}$.

4.  **Descenso Vertical (Re-contextualización):** El sistema, al encontrar una categoría funcional prometedora como $P_{plataforma}$, realiza un descenso vertical de vuelta al objeto original, pero ahora re-contextualizado. La $P_{caja-de-chinchetas}$ ya no es solo un "contenedor", sino una instancia de "plataforma".

5.  **Llamada Recursiva (Combinación y Refinamiento):** El sistema ahora tiene un nuevo candidato a solución: la caja como plataforma. Llama a `RecursivePingPong` para combinarla con otros elementos. El sistema puede ahora relacionar $P_{chincheta}$ con $P_{caja-como-plataforma}$ para generar la acción final: "fijar la caja a la pared con una chincheta y poner la vela encima".

Este "pimponeo" entre lo concreto (la caja) y lo abstracto (su función como plataforma) es lo que permite al sistema romper con las fijaciones funcionales (Duncker, 1945) y descubrir soluciones verdaderamente novedosas.

---

**4. Discusión y Formalización**

El mecanismo de Pimponeo Recursivo no es una función aislada, sino que está profundamente integrado con la arquitectura global del MP.

* **Iniciación y Control:** El proceso es iniciado por el **Control Ejecutivo**, una función análoga al ejecutivo central en los modelos de memoria de trabajo (Baddeley, 2000). Se activa cuando la utilidad (U) de las acciones disponibles es baja o cuando el estado de Significación (S) es de alto conflicto (FUN), asignando los recursos atencionales necesarios para el proceso.
* **Guía Afectiva:** La búsqueda no es a ciegas. La **función ESFU** actúa como una poderosa heurística, en línea con la hipótesis del marcador somático (Damasio, 1994), que postula que las decisiones racionales están guiadas por señales emocionales. El sistema simula internamente el "sentimiento" de una posible solución ($S_{pred,k'}$), y las vías que se sienten más alineadas con el bienestar (FUP) son exploradas con prioridad.
* **Comparación con Otros Modelos:** A diferencia de los modelos puramente simbólicos (Newell & Simon, 1972), el Pimponeo Recursivo está anclado en la experiencia perceptual (Barsalou, 1999). A diferencia de los modelos puramente conexionistas, posee una estructura explícita de abstracción que permite el razonamiento simbólico. Ofrece, por tanto, una síntesis, explicando cómo el pensamiento lógico-estructural emerge y opera sobre un sustrato asociativo y afectivo.

---

**5. Conclusión**

Hemos presentado el Pimponeo Recursivo, un mecanismo computacional detallado que explica el proceso creativo como una propiedad emergente del Modelo de los Perceptemas. Al formalizar la creatividad como una danza dinámica entre una búsqueda horizontal por parecencia y una búsqueda vertical por abstracción, el modelo ofrece una explicación unificada y plausible para el razonamiento analógico y la resolución de problemas novedosos.

Este enfoque subraya que la creatividad no es un don misterioso, sino una habilidad computacional que depende de una rica red de memoria experiencial, la capacidad de abstraer y encontrar patrones funcionales, y una brúcula motivacional afectiva que guíe la exploración de un vasto espacio de posibilidades.

La investigación futura se centrará en la implementación de este algoritmo en simulaciones de agentes MP, la calibración de sus parámetros y la validación de su comportamiento contra datos de la cognición creativa humana. El objetivo final es construir agentes artificiales que no solo resuelvan problemas, sino que lo hagan con la flexibilidad, el ingenio y la profundidad que caracterizan a la mente humana.

---

**6. Referencias**

* Baddeley, A. D. (2000). The episodic buffer: a new component of working memory? *Trends in cognitive sciences, 4*(11), 417-423.
* Barsalou, L. W. (1999). Perceptual symbol systems. *Behavioral and brain sciences, 22*(4), 577-660.
* Boden, M. A. (2004). *The Creative Mind: Myths and Mechanisms*. Routledge.
* Collins, A. M., & Loftus, E. F. (1975). A spreading-activation theory of semantic processing. *Psychological review, 82*(6), 407.
* Damasio, A. R. (1994). *Descartes' error: Emotion, reason, and the human brain*. G.P. Putnam's Sons.
* Duncker, K. (1945). On problem-solving. *Psychological monographs, 58*(5), i-113.
* Finke, R. A., Ward, T. B., & Smith, S. M. (1992). *Creative cognition: Theory, research, and applications*. MIT press.
* Hofstadter, D., & Sander, E. (2013). *Surfaces and essences: Analogy as the fuel and fire of thinking*. Basic Books.
* Jansson, D. G., & Smith, S. M. (1991). Design fixation. *Design studies, 12*(1), 3-11.
* Kahneman, D. (2011). *Thinking, fast and slow*. Farrar, Straus and Giroux.
* Newell, A., & Simon, H. A. (1972). *Human problem solving*. Prentice-Hall.
* Rosch, E. (1975). Cognitive representations of semantic categories. *Journal of experimental psychology: General, 104*(3), 192.
* Tversky, A. (1977). Features of similarity. *Psychological review, 84*(4), 327.