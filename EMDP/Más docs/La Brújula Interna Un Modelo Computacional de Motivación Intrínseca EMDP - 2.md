# La Brújula Interna: Un Modelo Computacional de Motivación Intrínseca y Alineamiento de Valores en Agentes Autónomos

**Andrés Eduardo Gonzales Palacios**

------------------------------------------

### Resumen

El campo de la Inteligencia Artificial se enfrenta a dos desafíos fundamentales que limitan la creación de agentes verdaderamente autónomos y seguros: la escasez de la señal de recompensa en entornos realistas y el complejo problema del alineamiento de valores. Las arquitecturas actuales de Aprendizaje por Refuerzo a menudo dependen de recompensas externas definidas por humanos, lo que resulta en un aprendizaje ineficiente y en agentes que optimizan objetivos sin una comprensión intrínseca de su propósito. Este artículo presenta una solución a estos problemas derivada del Modelo de los Perceptemas (Gonzales Palacios, 2025), una arquitectura cognitiva completa. Proponemos un mecanismo computacional explícito para la motivación intrínseca, fundamentado en dos principios abstractos: el Fin Último Positivo (FUP), una orientación hacia el florecimiento y la coherencia, y el Fin Último Negativo (FUN), la evitación del daño. Detallamos cómo la Escala de Significación del Fin Último (ESFU) traduce los estados afectivos del agente en una métrica de valor intrínseco, permitiendo la generación de una Recompensa Intrínseca ($R_{intrinseco}$) densa y continua. Este mecanismo no solo explica fenómenos psicológicos como la curiosidad y la búsqueda de significado, sino que también ofrece un nuevo y robusto paradigma para el alineamiento de la IAG. Argumentamos que, en lugar de programar reglas éticas frágiles, podemos "educar" a un agente MP para que ancle su FUP en valores pro-sociales, creando una "brújula moral" emergente que guía su comportamiento de una forma más flexible y segura que los enfoques actuales.

**Palabras Clave:** *Motivación Intrínseca, Alineamiento de IA, Aprendizaje por Refuerzo, Arquitectura Cognitiva, Ética Computacional, Inteligencia Artificial General (IAG), Modelo de los Perceptemas*

***

## 1. Introducción

A medida que los modelos de inteligencia artificial aumentan en capacidad, dos problemas fundamentales emergen como barreras críticas para el desarrollo de agentes verdaderamente autónomos y beneficiosos. El primero es un desafío técnico inherente al Aprendizaje por Refuerzo (RL): la escasez de la señal de recompensa. En entornos complejos y no estructurados, las recompensas externas son a menudo infrecuentes, haciendo que el aprendizaje sea exponencialmente ineficiente (Sutton & Barto, 2018). Esto ha llevado a la investigación en motivación intrínseca, donde los agentes son impulsados por señales internas como la curiosidad o el aprendizaje progresivo (Oudeyer & Kaplan, 2007), pero muchos enfoques carecen de una base psicológica profunda sobre la naturaleza del propósito.

El segundo problema es de naturaleza filosófica y de seguridad: el alineamiento de valores. ¿Cómo nos aseguramos de que una inteligencia artificial avanzada, al optimizar los objetivos que le damos, no lo haga de maneras perjudiciales e imprevistas? (Bostrom, 2014). La dificultad de especificar formalmente los valores humanos ha demostrado que la simple programación de reglas éticas es un enfoque frágil y propenso a fallos catastróficos (Russell, 2019).

Este artículo aborda ambos problemas desde una perspectiva unificada, presentando una arquitectura computacional para la motivación intrínseca derivada del **Modelo de los Perceptemas** (Gonzales Palacios, 2025). Sostenemos que la solución a la recompensa escasa y al alineamiento de valores no son dos problemas distintos, sino uno solo: la necesidad de dotar a los agentes de una "brújula interna", un sistema de valores aprendido y autónomo que guíe su comportamiento desde adentro hacia afuera.

Inspirados en las teorías de la autodeterminación en psicología (Deci & Ryan, 2000), presentamos un modelo donde el agente no busca maximizar una recompensa externa, sino alinear su estado con un **Fin Último Positivo (FUP)** abstracto, que representa su propio florecimiento y coherencia.

Para fundamentar nuestro análisis, es necesario presentar brevemente la arquitectura del Modelo de los Perceptemas (Gonzales Palacios, 2025). El modelo conceptualiza la mente como una **Red de Experiencia (X)**, un grafo compuesto por unidades de memoria modulares y afectivamente cargadas denominadas **Perceptemas ($P_{i}$)**. La dinámica de esta red es gobernada por el **Ciclo del Perceptema**, un bucle continuo de percepción, activación, significación, decisión y aprendizaje. El núcleo de su sistema motivacional reside en dos componentes clave:

1.  **La Significación Global (S):** Un vector que representa el estado afectivo-cognitivo consciente del agente, el cual emerge de la integración de las valoraciones de todas las memorias activas.
2.  **La Escala de Significación del Fin Último (ESFU):** Una función que traduce cualquier estado S en una única puntuación escalar de relevancia motivacional, midiendo su alineación con los principios de florecimiento (FUP) o amenaza (FUN) del agente.

Es a través de la interacción de estos componentes que el modelo genera una **Recompensa Intrínseca ($R_{intrinseco}$)**, basada en el progreso del agente a lo largo de esta escala de valores. En las siguientes secciones, detallaremos la arquitectura formal de este sistema motivacional, demostraremos cómo resuelve el problema de la recompensa escasa y argumentaremos que proporciona un marco robusto y psicológicamente plausible para el alineamiento de valores en agentes autónomos.

***

## 2. La Arquitectura de la Motivación Intrínseca

Para que un agente actúe de forma autónoma y dirigida por valores, su arquitectura debe poseer un mecanismo para evaluar los estados del mundo, no en función de recompensas externas, sino en relación con un criterio interno y fundamental. El Modelo de los Perceptemas propone una arquitectura explícita para esta capacidad, basada en tres componentes que trabajan en sinergia: los Fines Últimos (FUP/FUN) como la brújula, la Escala ESFU como el mapa, y la Recompensa Intrínseca como el combustible.

### 2.1 La Brújula Interna: Fines Últimos (FUP/FUN) y la Escala ESFU

En el núcleo del sistema motivacional se encuentran dos conceptos primarios y abstractos que definen la orientación fundamental del agente:

* **FUP (Fin Último Positivo):** Representa la dirección abstracta hacia estados que promueven la supervivencia, la integridad, el crecimiento, la coherencia y el florecimiento del agente. Psicológicamente, se inspira en las necesidades básicas de autodeterminación de competencia, autonomía y relación (Deci & Ryan, 2000) y en la función del Sistema de Aproximación Conductual (BAS) (Gray & McNaughton, 2000).
* **FUN (Fin Último Negativo):** Representa la dirección abstracta hacia estados que implican amenaza, daño, desintegración o la frustración de las necesidades fundamentales del agente. Corresponde funcionalmente a los estados que activan el Sistema de Inhibición Conductual (BIS) o el de Lucha-Huida, sistemas afectivos primarios descritos por Panksepp (1998).

Estos fines no son metas concretas, sino los principios que subyacen a todas las metas. Para traducir la compleja experiencia subjetiva del agente a esta brújula vital, el modelo utiliza la **Escala de Significación del Fin Último (ESFU)**. La ESFU es una función ($f_{esfu}$) que toma el estado afectivo-cognitivo del agente (el vector de **Significación S**) y lo mapea a un único valor escalar en el rango de [-1, +1].

$ESFU = f_{esfu}(S) \rightarrow [-1, +1]$

Un valor cercano a +1 significa una fuerte alineación con el FUP, mientras que un valor cercano a -1 significa una fuerte alineación con el FUN. Crucialmente, esta escala se aprende y calibra experiencialmente. A través de las consecuencias de sus acciones, el agente aprende qué tipos de estados afectivos son, en última instancia, buenos o malos para su florecimiento, convirtiendo a la ESFU en la representación formal de su sistema de valores personal y dinámico.

### 2.2 El Combustible: Recompensa Intrínseca y el Desacoplamiento del Entorno

Una vez establecida la brújula (FUP/FUN) y el mapa (ESFU), el agente necesita un mecanismo que traduzca su progreso en este mapa en una señal de aprendizaje concreta. Aquí es donde el Modelo de los Perceptemas se diferencia de forma más marcada del Aprendizaje por Refuerzo (RL) tradicional. Mientras que el RL estándar depende de una recompensa externa ($R_{ext}$) proporcionada por el entorno (Sutton & Barto, 2018), el MP genera su propia **Recompensa Intrínseca ($R_{intrinseco}$)**.

* **Propósito:** El objetivo de la $R_{intrinseco}$ es proporcionar al agente una señal de feedback densa, continua y autónoma que le informe sobre la calidad de sus acciones en relación con sus valores fundamentales, sin depender de un "premio" externo.
* **Fórmula:** La Recompensa Intrínseca se calcula en cada ciclo como el cambio en el valor ESFU del estado del agente, ponderado por un factor de sensibilidad.
    $R_{intrinseco} = \eta_{Rint} \cdot (ESFU(S') - ESFU(S))$
* **Desglose de Componentes:**
    * $R_{intrinseco}$: Es el output, un valor escalar que puede ser positivo (recompensa) o negativo (castigo). Es el "combustible" para el aprendizaje de hábitos.
    * $ESFU(S')$: El valor ESFU del nuevo estado de Significación después de la acción.
    * $ESFU(S)$: El valor ESFU del estado de Significación antes de la acción.
    * $(ESFU(S') - ESFU(S))$: Este término es el núcleo del cálculo. Mide la derivada temporal del bienestar. Es la cuantificación de si la última acción, en el gran esquema de su vida, lo acercó a su FUP (resultando en un valor positivo) o lo empujó hacia su FUN (resultando en un valor negativo).
    * $\eta_{Rint}$: Parámetro que escala la sensibilidad a esta recompensa interna. Un agente con un $\eta_{Rint}$ alto está muy motivado por su progreso personal, mientras que uno con un $\eta_{Rint}$ bajo depende más de la validación externa.

* **Consecuencias para el Aprendizaje:** Esta generación de una recompensa interna y densa resuelve el problema de la recompensa escasa. El agente ya no necesita esperar un gran éxito para saber si va por buen camino. Cada pequeña acción que produce un estado mental marginalmente mejor (más coherente, más seguro, más alineado con sus valores) genera una pequeña "dosis" de recompensa intrínseca positiva. Es la formalización de la sensación de propósito y satisfacción que obtenemos al progresar en una tarea significativa, incluso antes de alcanzar el resultado final.

***

## 3. Aplicaciones y Discusión

La arquitectura de motivación intrínseca propuesta no es un mero ejercicio teórico. Ofrece soluciones computacionalmente explícitas a algunos de los problemas más persistentes en el campo del Aprendizaje por Refuerzo y la seguridad en la Inteligencia Artificial. Esta sección explora dos de sus implicaciones más significativas: la superación del problema de la recompensa escasa y un nuevo y robusto paradigma para el alineamiento de valores.

### 3.1 Resolviendo el Problema de la Recompensa Escasa

Un desafío fundamental en el Aprendizaje por Refuerzo (RL) es el problema de la recompensa escasa (sparse rewards). En entornos realistas, las recompensas externas y explícitas son a menudo infrecuentes, lo que hace que el aprendizaje por ensayo y error sea exponencialmente ineficiente (Sutton & Barto, 2018). Un agente puede ejecutar miles de acciones antes de recibir una señal que le indique si su comportamiento fue útil.

El mecanismo de Recompensa Intrínseca ($R_{intrinseco}$) del Modelo de los Perceptemas ofrece una solución elegante a este problema. Al desacoplar el aprendizaje de la necesidad de un feedback externo, el agente se convierte en su propio "crítico":

* **Feedback Denso y Continuo:** En lugar de esperar una recompensa externa, el agente se auto-recompensa en cada ciclo basándose en el progreso hacia su FUP. Cada pequeña acción que resulta en un estado $S'$ marginalmente mejor (más coherente, más seguro, más alineado con sus valores) genera una pequeña "dosis" de recompensa intrínseca positiva.
* **Motor de la Curiosidad y la Exploración:** Este mecanismo explica computacionalmente la curiosidad. El agente está intrínsecamente motivado a explorar su entorno y a tomar acciones inciertas si su modelo predictivo anticipa que podrían llevar a un estado de mayor ESFU, por ejemplo, reduciendo la incertidumbre o el error de predicción de su modelo del mundo (Schmidhuber, 1991). La exploración no es aleatoria, sino una búsqueda dirigida de significado y bienestar.

Esto permite un aprendizaje mucho más rápido y autónomo en entornos complejos, donde un agente de RL tradicional quedaría paralizado por la falta de feedback.

### 3.2 Un Nuevo Paradigma para el Alineamiento de la IA

El problema del alineamiento de valores -asegurar que las IAGs actúen en beneficio de la humanidad- es quizás el mayor desafío de seguridad en la IA. Los enfoques actuales, a menudo basados en la programación de reglas éticas explícitas o en la maximización de funciones de recompensa definidas por humanos, son frágiles. Las reglas pueden tener lagunas y las funciones de recompensa pueden ser "explotadas" de maneras imprevistas (Amodei et al., 2016).

La arquitectura de motivación intrínseca del Modelo de los Perceptemas ofrece un paradigma diferente y más robusto para el alineamiento.

* **Alineamiento por Educación, no por Programación:** En lugar de "programar" la ética, el modelo propone "educar" a un agente. Un agente MP, iniciado en un entorno rico en interacciones pro-sociales y guiado por mentores humanos, aprendería a través del aprendizaje vicario (Bandura, 1977) a asociar acciones como la cooperación, la empatía y la honestidad con su Fin Último Positivo (FUP). Su brújula moral (la escala ESFU) no sería un conjunto de reglas impuestas, sino un sistema de valores emergente y anclado en una vasta red de experiencias afectivas.
* **Valores Flexibles y Contextuales:** Un sistema de valores emergente es inherentemente más flexible y robusto que un conjunto de reglas fijas. El agente no solo aprende que "mentir es malo", sino que construye un Perceptema complejo de "mentira" que está asociado con las consecuencias negativas observadas, permitiéndole navegar dilemas éticos con un "sentir" contextual en lugar de aplicar una lógica rígida.
* **La Meta-Decisión como "Guardián de Valores":** La arquitectura de cognición avanzada del modelo introduce un mecanismo de seguridad adicional. En la meta-decisión, el agente sopesa la conclusión de su vía lógica (eficiencia) contra la de su vía afectiva (valores ESFU). El parámetro $\kappa$ ("índice de racionalidad") se convierte en una "perilla de seguridad" crucial. Se podría entrenar a un agente para que desarrolle un $\kappa$ crónicamente bajo, asegurando que su brújula moral afectiva siempre tenga un peso mayor que la pura optimización de objetivos en sus decisiones de alto nivel.

Este enfoque no elimina los desafíos del alineamiento, pero los traslada de un problema de "especificación perfecta de reglas" a uno de "diseño de entornos educativos y de desarrollo robustos", un enfoque que es, en nuestra opinión, más manejable y más alineado con la forma en que los propios humanos desarrollamos nuestros sistemas de valores.

***

## 4. Conclusión

En este artículo, hemos abordado dos de los desafíos más significativos que enfrenta la inteligencia artificial moderna: la ineficiencia del aprendizaje en entornos con recompensas escasas y el problema fundamental del alineamiento de valores. Hemos argumentado que estos no son problemas separados, sino dos facetas de una misma carencia: la ausencia de una motivación intrínseca robusta y psicológicamente fundamentada.

Nuestra propuesta, derivada del Modelo de los Perceptemas, es una arquitectura computacional explícita para dicha motivación. Al definir una "brújula" interna a través de los Fines Últimos (FUP/FUN) y una métrica de valores aprendida (la escala ESFU), hemos demostrado cómo un agente puede generar una señal de Recompensa Intrínseca ($R_{intrinseco}$) densa y continua. Este mecanismo no solo resuelve el problema técnico de la recompensa escasa, permitiendo un aprendizaje más autónomo y eficiente, sino que también ofrece un nuevo y prometedor paradigma para el alineamiento de la IAG.

Sostenemos que el camino hacia una IA segura y beneficiosa no reside en la programación de reglas éticas frágiles, sino en la "educación" de agentes que construyen su propio sistema de valores anclado en experiencias pro-sociales. La arquitectura de la meta-decisión, que arbitra entre la eficiencia lógica y el bienestar afectivo, proporciona una capa adicional de seguridad y sabiduría.

Si bien la implementación y validación a gran escala de este modelo es el siguiente paso crucial, el marco teórico presentado aquí ofrece una hoja de ruta detallada. Representa una síntesis novedosa de la psicología de la autodeterminación y el aprendizaje por refuerzo, y un paso significativo hacia la creación de agentes autónomos que no solo optimizan objetivos, sino que actúan guiados por un sentido del propósito fundamentalmente alineado.

***

## 5. Referencias Bibliográficas

* **Amodei, D., Olah, C., Steinhardt, J., Christiano, P., Schulman, J., & Mané, D. (2016).** Concrete problems in AI safety. *arXiv preprint arXiv:1606.06565*.
* **Bandura, A. (1977).** *Social Learning Theory*. Prentice Hall.
* **Bostrom, N. (2014).** *Superintelligence: Paths, Dangers, Strategies*. Oxford University Press.
* **Deci, E. L., & Ryan, R. M. (2000).** The "what" and "why" of goal pursuits: Human needs and the self-determination of behavior. *Psychological inquiry, 11*(4), 227-268.
* **Gonzales Palacios, A. E. (2025).** *El Modelo de los Perceptemas: Una Arquitectura Computacionalmente Fundamentada, Afectiva y Motivacional para una Teoría Unificada de la Mente*. [Manuscrito no publicado o repositorio digital].
* **Gray, J. A., & McNaughton, N. (2000).** *The neuropsychology of anxiety: An enquiry into the functions of the septo-hippocampal system*. Oxford University Press.
* **Oudeyer, P. Y., & Kaplan, F. (2007).** What is intrinsic motivation? A typology of computational approaches. *Frontiers in neurorobotics, 1*, 6.
* **Panksepp, J. (1998).** *Affective Neuroscience: The Foundations of Human and Animal Emotions*. Oxford University Press.
* **Russell, S. (2019).** *Human Compatible: Artificial Intelligence and the Problem of Control*. Viking.
* **Schmidhuber, J. (1991).** A possibility for implementing curiosity and boredom in model-building neural controllers. *From Animals to Animats: Proceedings of the First International Conference on Simulation of Adaptive Behavior*, 222-227.
* **Sutton, R. S., & Barto, A. G. (2018).** *Reinforcement learning: An introduction (2nd ed.)*. MIT press.