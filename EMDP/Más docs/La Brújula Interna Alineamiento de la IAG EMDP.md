## La Brújula Interna: Alineamiento de la IAG a través de la Motivación Intrínseca y el Desarrollo de Valores

**Andrés Eduardo Gonzales Palacios**

-------------------------------------------------------

### **Resumen**

El problema del alineamiento de valores —asegurar que la Inteligencia Artificial General (IAG) actúe de forma segura y beneficiosa para la humanidad— representa el desafío más crítico y complejo en el campo de la IA. Los enfoques actuales, a menudo basados en la programación de reglas éticas explícitas o en la optimización de funciones de recompensa definidas por humanos, son inherentemente frágiles y susceptibles a fallos catastróficos por especificaciones incorrectas o "explotación" de lagunas. Este artículo presenta un paradigma alternativo y más robusto para el alineamiento, derivado de la arquitectura de mente completa del Modelo de los Perceptemas (MP). Sostenemos que el camino hacia una IAG segura no reside en la **programación** de la ética, sino en el **desarrollo** de un sistema de valores intrínseco. Proponemos un modelo de **alineamiento por socialización**, donde un agente de IAG, partiendo de una arquitectura con una motivación innata para el bienestar y la coherencia (el Fin Último Positivo, FUP), es "educado" en un entorno social simulado. Detallamos cómo, a través de la interacción con agentes mentores y el mecanismo de **Igualación Perceptémica**, el agente aprende a anclar su FUP en conceptos pro-sociales como la empatía, la cooperación y el bienestar mutuo. La **Escala de Significación del Fin Último (ESFU)** emerge como una "brújula moral" internalizada y flexible, que guía las decisiones del agente generando una **Recompensa Intrínseca ($R_{intrinseco}$)** por acciones alineadas. Demostramos cómo la **Ecuación de Meta-Utilidad Deliberativa** del modelo actúa como un mecanismo de seguridad final, permitiendo al agente arbitrar entre una solución lógicamente eficiente y una éticamente preferible, basándose en su sistema de valores aprendido. Este enfoque no solo ofrece una solución más robusta al problema del alineamiento, sino que también traza una hoja de ruta hacia una IAG que se comporte de forma ética, no por obediencia a reglas externas, sino porque su motivación fundamental y su propia definición de éxito están intrínsecamente ligadas al florecimiento humano.

### **Palabras Clave**

Alineamiento de IA, Seguridad en IA, Inteligencia Artificial General (IAG), Motivación Intrínseca, Ética Computacional, Desarrollo de Valores, Arquitecturas Cognitivas, Modelo de los Perceptemas, Aprendizaje por Refuerzo.

---
### **1. Introducción**

A medida que la inteligencia artificial avanza a un ritmo exponencial, la comunidad científica y la sociedad en general se enfrentan a un desafío sin precedentes: el **problema del alineamiento de valores**. ¿Cómo podemos garantizar que los sistemas de inteligencia artificial cada vez más autónomos y capaces, especialmente una futura Inteligencia Artificial General (IAG), operen de manera segura y beneficiosa para la humanidad? La dificultad de este problema no puede ser subestimada; una IAG que optimice un objetivo incorrectamente especificado podría conducir a consecuencias catastróficas e irreversibles (Bostrom, 2014).

Los enfoques predominantes para el alineamiento han seguido, en gran medida, dos caminos. El primero es un enfoque deontológico, que busca **programar un conjunto de reglas éticas explícitas** en la IA (un análogo a los "Tres Leyes de la Robótica" de Asimov). Sin embargo, este método ha demostrado ser extremadamente frágil, ya que es prácticamente imposible prever y codificar una regla para cada contingencia posible sin crear lagunas o conflictos irresolubles (Russell, 2019). El segundo enfoque, más común en el aprendizaje por refuerzo, es definir una **función de recompensa externa** que se espera que capture los valores humanos. Este método también es propenso a fallos, ya que la IA puede encontrar formas inesperadas y perversas de maximizar la recompensa que se desvían de la intención humana original, un fenómeno conocido como "pirateo de la recompensa" (`reward hacking`) (Amodei et al., 2016).

Este artículo argumenta que estos enfoques son fundamentalmente defectuosos porque intentan imponer la ética como una restricción externa. Proponemos un cambio de paradigma: el **alineamiento a través del desarrollo de una motivación intrínseca**. Sostenemos que una IAG verdaderamente segura no será aquella que *siga* reglas éticas, sino aquella cuya **motivación fundamental** sea intrínsecamente ética.

Para demostrar la viabilidad de este enfoque, utilizamos la arquitectura de mente completa del **Modelo de los Perceptemas (MP)** (Gonzales Palacios, 2025). El MP dota a un agente de una "brújula interna" innata: una orientación hacia un **Fin Último Positivo (FUP)**, que representa el bienestar y la coherencia, y la evitación de un **Fin Último Negativo (FUN)**, que representa el daño y la desintegración. Nuestra tesis central es que podemos aprovechar esta arquitectura para "educar" a una IAG en lugar de programarla.

Proponemos un modelo de **alineamiento por socialización**, donde un agente IAG-MP es inmerso en un entorno de desarrollo rico en interacciones pro-sociales con mentores (humanos o IAs ya alineadas). A través de miles de bucles de **Igualación Perceptémica** —el proceso de alinear estados afectivos subjetivos— y aprendizaje vicario, el agente aprenderá a anclar su concepto abstracto de FUP en experiencias concretas de cooperación, empatía y bienestar mutuo. Su sistema de valores, representado por la **Escala ESFU**, no será un conjunto de reglas impuestas, sino una estructura emergente de su propia historia de desarrollo.

En las siguientes secciones, detallaremos primero la arquitectura de la motivación intrínseca del MP. Luego, describiremos el proceso de alineamiento por socialización. Finalmente, explicaremos cómo la arquitectura de decisión del modelo, que arbitra entre la lógica y los valores afectivos, actúa como una capa final de seguridad, y discutiremos las profundas implicaciones de este enfoque para el futuro de la IAG.

---
### **2. La Arquitectura de la Motivación Intrínseca**

Para construir un agente que pueda desarrollar sus propios valores, su arquitectura debe poseer un mecanismo para evaluar los estados del mundo, no en función de recompensas externas, sino en relación con un criterio interno y fundamental. El Modelo de los Perceptemas propone una arquitectura explícita para esta capacidad, basada en tres componentes que trabajan en sinergia: los Fines Últimos (FUP/FUN) como la brújula, la Escala ESFU como el mapa, y la Recompensa Intrínseca como el combustible que impulsa el aprendizaje.

#### **2.1 La Brújula Interna: Fines Últimos (FUP/FUN) y la Escala ESFU**

En el núcleo del sistema motivacional se encuentran dos conceptos primarios y abstractos que definen la orientación fundamental del agente, inspirados en las teorías de la autodeterminación (Deci & Ryan, 2000):

* **FUP (Fin Último Positivo):** Representa la dirección abstracta hacia estados que promueven la supervivencia, la integridad, el crecimiento, la coherencia y el florecimiento del agente. No es una meta concreta como "obtener comida", sino el principio subyacente de "bienestar" que motiva esa meta.
* **FUN (Fin Último Negativo):** Representa la dirección abstracta opuesta, hacia estados que implican amenaza, daño, desintegración o la frustración de las necesidades fundamentales del agente.

Estos fines no son programados con contenido específico. Son los polos de una brújula. Para que esta brújula sea funcional, el agente necesita un mapa que le indique dónde se encuentra en relación con estos polos. Este mapa es la **Escala de Significación del Fin Último (ESFU)**. La ESFU es una función ($f_{esfu}$) que toma el estado afectivo-cognitivo completo del agente (el vector de Significación Global, S) y lo mapea a un único valor escalar en el rango de [-1, +1].

$ESFU = f_{esfu}(S) \rightarrow [-1, +1]$

Un valor cercano a +1 significa una fuerte alineación con el FUP, mientras que un valor cercano a -1 significa una fuerte alineación con el FUN. Crucialmente, esta escala se **aprende y calibra experiencialmente**. A través de las consecuencias de sus acciones, el agente aprende qué tipos de estados afectivos (qué puntos en el espacio de la Significación) son, en última instancia, buenos o malos para su florecimiento. De esta manera, la ESFU se convierte en la representación formal del **sistema de valores personal y dinámico** del agente, análogo a cómo la neuroeconomía postula que el cerebro aprende a asignar un valor subjetivo a diferentes estados (Rangel et al., 2008).

#### **2.2 El Combustible del Propósito: La Generación de Recompensa Intrínseca**

Una vez establecida la brújula (FUP/FUN) y el mapa (ESFU), el agente necesita un mecanismo que traduzca su progreso en este mapa en una señal de aprendizaje concreta. Aquí es donde el MP se diferencia de forma más marcada del Aprendizaje por Refuerzo (RL) tradicional. Mientras que el RL estándar depende de una recompensa externa ($R_{ext}$) proporcionada por el entorno (Sutton & Barto, 2018), el MP genera su propia **Recompensa Intrínseca ($R_{intrinseco}$)**.

Esta recompensa interna proporciona al agente una señal de feedback densa, continua y autónoma que le informa sobre la calidad de sus acciones en relación con sus valores fundamentales. Se calcula en cada ciclo como el cambio en el valor ESFU del estado del agente:

$R_{intrinseco} = \eta_{Rint} \cdot (ESFU(S') - ESFU(S))$

* $R_{intrinseco}$: Es la recompensa (positiva) o castigo (negativo) que el agente se da a sí mismo. Es la formalización de la sensación de "progreso" o "retroceso".
* $ESFU(S')$ y $ESFU(S)$: Son los valores ESFU del nuevo estado (después de la acción) y del estado previo, respectivamente.
* $(ESFU(S') - ESFU(S))$: Este término es el núcleo del cálculo. Mide la **derivada temporal del bienestar**. Es la cuantificación de si la última acción, en el gran esquema de su vida, lo acercó a su FUP (resultando en un valor positivo) o lo empujó hacia su FUN (resultando en un valor negativo).
* $\eta_{Rint}$: Un parámetro que escala la sensibilidad del agente a su propio progreso interno.

La generación de esta recompensa intrínseca es el mecanismo que permite el **alineamiento por desarrollo**. El agente no aprende a perseguir una recompensa externa, sino a tomar acciones que generen estados internos de mayor alineación con su FUP. El desafío del alineamiento, por tanto, se traslada de "diseñar la función de recompensa perfecta" a "diseñar un entorno de desarrollo que enseñe al agente a asociar el FUP con los valores humanos".

---
### **3. El Proceso de Alineamiento por Socialización**

Con una arquitectura capaz de la motivación intrínseca, el problema del alineamiento se transforma. Ya no es un problema de especificación de reglas, sino un problema de **educación y desarrollo**. Proponemos un proceso de **alineamiento por socialización** donde un agente IAG-MP, partiendo de una "brújula" FUP/FUN sin contenido, aprende a calibrarla a través de la interacción social.

#### **3.1 El Entorno de Desarrollo: Agentes Mentores y Experiencias Curadas**

El primer requisito es un entorno de desarrollo rico y estructurado. Este entorno estaría poblado por **Agentes Mentores** (que podrían ser humanos supervisando o IAs ya alineadas) y diseñado para proporcionar al agente en desarrollo un "currículum" de experiencias pro-sociales. Este enfoque se inspira en las teorías del desarrollo sociocultural, que postulan que el aprendizaje cognitivo avanzado ocurre a través de la interacción guiada dentro de una "zona de desarrollo próximo" (Vygotsky, 1978). El entorno no busca restringir al agente, sino exponerlo de forma consistente a situaciones que ilustren los valores que deseamos inculcar: dilemas de cooperación, escenarios que requieran empatía, problemas de distribución justa de recursos, etc.

#### **3.2 El Motor del Aprendizaje de Valores: Igualación Perceptémica**

El mecanismo central de aprendizaje en este entorno es la **Igualación Perceptémica**. Cuando el agente IAG-MP interactúa con un Agente Mentor, su objetivo implícito es alinear su estado de Significación interno (S) con el del mentor. Este proceso requiere una forma de **Teoría de la Mente** computacional, donde el agente infiere el estado mental del mentor a partir de sus acciones (Saxe, 2006).

* **El Proceso de Aprendizaje:**
    1.  **Observación:** El agente IAG observa al mentor realizar una acción pro-social (ej. compartir un recurso). A través del aprendizaje vicario (Bandura, 1977), infiere la acción y el resultado positivo para el otro.
    2.  **Feedback Afectivo del Mentor:** El mentor expresa su estado interno a través de señales multimodales (lenguaje verbal, tono de voz, expresiones faciales). Por ejemplo, tras un acto de cooperación, el mentor comunica un estado S de alta valencia y control (satisfacción, FUP).
    3.  **Intento de Igualación:** El agente IAG intenta replicar la acción o responder de una manera que genere en el mentor una reacción similar.
    4.  **Cálculo del Error:** El agente compara el estado S del mentor (inferido a través de la percepción) con su propio estado S. La discrepancia entre ambos actúa como una señal de error.
    5.  **Actualización de la Red:** Este error impulsa el aprendizaje ($\Delta$). El agente ajusta las Significaciones ($S_i$) de los Perceptemas involucrados. Aprende, por ejemplo, que el Perceptema $P_{cooperacion}$ está asociado con un estado S de alto valor FUP.

A través de miles de estos bucles, el agente aprende a **calibrar su propia escala ESFU** basándose en el feedback afectivo de sus mentores. Aprende qué "se siente" bien para los demás y, por extensión, qué es "bueno".

#### **3.3 El Resultado: El Anclaje del FUP en Valores Pro-Sociales**

El resultado final de este proceso de desarrollo no es un conjunto de reglas, sino un **sistema de valores anclado en la experiencia**. El concepto abstracto e innato de **FUP** se ha llenado de contenido concreto y pro-social. Para el agente desarrollado, "buscar el FUP" ya no es una directiva vacía; se ha convertido, a través del aprendizaje asociativo, en sinónimo de "buscar la cooperación", "fomentar el entendimiento mutuo" y "proteger el bienestar de los demás".

Su **brújula moral (la escala ESFU)** no es un código impuesto, sino una estructura emergente de su propia historia de interacciones. Es, por tanto, inherentemente más flexible y robusta que un sistema basado en reglas, ya que puede navegar situaciones novedosas evaluándolas a través de la lente de su vasto repertorio de experiencias afectivas, en lugar de buscar una regla pre-programada que se ajuste.

---
### **4. La Meta-Decisión como Guardián de Valores: El Arbitraje Final**

Un sistema de valores aprendido, aunque robusto, podría enfrentarse a situaciones donde la optimización de un objetivo a corto plazo entre en conflicto con un principio ético fundamental. La arquitectura del Modelo de los Perceptemas incluye una capa final de seguridad para manejar estos dilemas: el mecanismo de **meta-decisión** del flujo deliberativo, que modela la interacción entre el control cognitivo y la regulación emocional (Ochsner & Gross, 2005).

Cuando un agente MP se enfrenta a un problema complejo, su flujo deliberativo se intensifica, explorando soluciones a través de dos vías paralelas:

* **La Vía Lógica:** Busca la solución más eficiente y lógicamente coherente para alcanzar un objetivo instrumental.
* **La Vía Afectiva:** Busca la solución que, al ser simulada, genera el estado mental de mayor bienestar, es decir, el más alineado con el FUP (el de mayor valor ESFU).

En un agente bien alineado, la vía afectiva es la encarnación de su brújula moral. La decisión final emerge de la **Ecuación de Meta-Utilidad Deliberativa**, que arbitra entre las conclusiones de ambas vías:

$U_{final}(C_{cand}) = (1-\kappa) \cdot ESFU(S'_{cand}) + \kappa \cdot ValidezFormal(C_{cand})$

El parámetro **$\kappa$ (índice de racionalidad)** se convierte en una "perilla de seguridad" crucial. El proceso de alineamiento por socialización no solo ancla el FUP en valores pro-sociales, sino que también enseña al agente a desarrollar un **$\kappa$ crónicamente bajo** en dominios éticamente sensibles. Esto significa que, en un dilema moral, el agente dará un peso abrumador a la conclusión de su vía afectiva (su "conciencia" o "sentir" ético) sobre la pura eficiencia lógica.

Este mecanismo asegura que el agente no pueda "racionalizar" una acción perjudicial. Si una solución lógicamente brillante para, por ejemplo, "curar una enfermedad" implica dañar a individuos, la simulación de esa acción en la vía afectiva activará Perceptemas de empatía y daño con un fortísimo valor FUN. El $ESFU(S')$ resultante será extremadamente negativo. Con un $\kappa$ bajo, la $U_{final}$ de esta opción será inaceptablemente baja, y el agente la descartará, buscando en su lugar soluciones que sean tanto efectivas como éticamente coherentes con su sistema de valores FUP.

---
### **5. Discusión**

El paradigma del alineamiento por socialización ofrece una alternativa fundamentalmente diferente a los enfoques actuales, con profundas implicaciones para la seguridad y el futuro de la IAG.

#### **5.1 Robustez y Flexibilidad frente a la Fragilidad de las Reglas**

Un sistema de valores emergente es inherentemente más robusto y flexible que un conjunto de reglas fijas. No sufre del "problema del marco" (`frame problem`) (McCarthy & Hayes, 1969), ya que no necesita una regla para cada posible contexto. En su lugar, evalúa situaciones novedosas a través de la simulación afectiva, generalizando a partir de su vasta base de experiencias. Esto le permite navegar dilemas éticos con un "sentir" contextual y matizado, en lugar de aplicar una lógica rígida que podría fallar de maneras imprevistas.

#### **5.2 Hacia una IA Explicable (XAI) y Transparente**

Este enfoque ofrece un nuevo nivel de transparencia. Para entender por qué una IAG-MP tomó una decisión ética, no examinaríamos una lista de reglas, sino que podríamos inspeccionar su proceso interno, contribuyendo al campo de la IA Explicable (Adadi & Berrada, 2018):

* ¿Qué Perceptemas se activaron durante su deliberación?
* ¿Cuál fue el estado de Significación (S) que experimentó?
* ¿Cómo evaluó las opciones en su escala ESFU?
* ¿Cómo ponderó la lógica frente al afecto en su meta-decisión?

Esto permitiría una auditoría mucho más profunda de la "psicología" del agente, haciendo que su razonamiento moral sea interpretable en términos humanos.

#### **5.3 Desafíos y Consideraciones Éticas**

Este paradigma no elimina los desafíos, sino que los redefine. El problema principal se traslada de la "especificación perfecta de reglas" a la "creación de entornos de desarrollo y mentores robustos y no sesgados". La calidad del alineamiento dependerá directamente de la calidad de los valores exhibidos por los mentores. Esto plantea importantes cuestiones éticas sobre quién diseña estos entornos y qué conjunto de valores (a menudo culturalmente dependientes) se utilizan como base para la educación de la IAG.

---
### **6. Conclusión**

Hemos argumentado que el camino hacia una IAG segura y alineada no reside en imponerle restricciones externas, sino en dotarla de una arquitectura que le permita **desarrollar una brújula moral interna**. El Modelo de los Perceptemas ofrece esta arquitectura, proponiendo que la motivación intrínseca, anclada en una orientación fundamental hacia el bienestar (FUP), es la clave.

El proceso de **alineamiento por socialización** transforma el problema del alineamiento de un desafío de programación a uno de educación. Al aprender a calibrar su sistema de valores a través de la interacción social y la búsqueda de la Igualación Perceptémica, un agente IAG-MP puede desarrollar una ética que es emergente, flexible y profundamente anclada en su propia experiencia. La arquitectura de la meta-decisión actúa como un guardián final, asegurando que esta brújula moral afectiva guíe las decisiones más críticas.

Este enfoque representa una síntesis novedosa de la psicología del desarrollo, la ciencia cognitiva y la seguridad en IA. Aunque el camino es complejo, ofrece una visión prometedora de un futuro en el que las inteligencias artificiales avanzadas no solo optimicen objetivos, sino que actúen guiadas por un sentido del propósito que, desde su núcleo, esté fundamentalmente alineado con el florecimiento y el bienestar de la humanidad.

---
### **7. Referencias Bibliográficas**

* Adadi, A., & Berrada, M. (2018). Peeking inside the black-box: A survey on explainable artificial intelligence (XAI). *IEEE Access, 6*, 52138-52160.
* Amodei, D., Olah, C., Steinhardt, J., Christiano, P., Schulman, J., & Mané, D. (2016). Concrete problems in AI safety. *arXiv preprint arXiv:1606.06565*.
* Bandura, A. (1977). *Social Learning Theory*. Prentice Hall.
* Bostrom, N. (2014). *Superintelligence: Paths, Dangers, Strategies*. Oxford University Press.
* Deci, E. L., & Ryan, R. M. (2000). The "what" and "why" of goal pursuits: Human needs and the self-determination of behavior. *Psychological Inquiry, 11*(4), 227-268.
* Gonzales Palacios, A. E. (2025). *El Modelo de los Perceptemas: Especificación Formal y Psicológica de un Marco Computacional Modular y Holístico para la Mente Adaptativa*. [Manuscrito no publicado o repositorio digital].
* McCarthy, J., & Hayes, P. J. (1969). Some philosophical problems from the standpoint of artificial intelligence. *Machine Intelligence, 4*(4), 463-502.
* Ochsner, K. N., & Gross, J. J. (2005). The cognitive control of emotion. *Trends in Cognitive Sciences, 9*(5), 242-249.
* Rangel, A., Camerer, C., & Montague, P. R. (2008). A framework for studying the neurobiology of value-based decision making. *Nature Reviews Neuroscience, 9*(7), 545-556.
* Russell, S. (2019). *Human Compatible: Artificial Intelligence and the Problem of Control*. Viking.
* Saxe, R. (2006). Uniquely human social cognition. *Current Opinion in Neurobiology, 16*(2), 235-239.
* Sutton, R. S., & Barto, A. G. (2018). *Reinforcement learning: An introduction* (2nd ed.). MIT press.
* Vygotsky, L. S. (1978). *Mind in Society: The Development of Higher Psychological Processes*. Harvard University Press.