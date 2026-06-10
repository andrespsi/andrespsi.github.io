## La Emergencia del Self: Una Simulación del Desarrollo Cognitivo y Afectivo desde la Plasticidad Estructural hasta la Formación del Autoconcepto

**Andrés Eduardo Gonzales Palacios**

---------------------------------------------

### **Resumen**

El origen del "self" o autoconcepto es uno de los problemas más profundos y persistentes de la filosofía y la psicología. Si bien las teorías del desarrollo han descrito las etapas de su formación, y la neurociencia ha identificado sus correlatos neurales, ha faltado un **modelo computacional generativo** que explique cómo una identidad coherente puede emerger desde cero a partir de principios básicos de aprendizaje y experiencia. Las arquitecturas de IA actuales, por lo general, carecen de cualquier noción de un self, limitando su capacidad para el razonamiento autobiográfico y la introspección. Este artículo presenta una simulación del desarrollo de un agente, utilizando la arquitectura del Modelo de los Perceptemas (MP), para demostrar cómo un autoconcepto estable y una autoestima dinámica emergen como una propiedad estructural de la red de experiencia. Partiendo de una red casi vacía, el modelo detalla cómo la **plasticidad estructural** —la creación de nuevos Perceptemas ($P_i$) ante la novedad y la poda de los irrelevantes— permite el crecimiento de la memoria. Demostramos que la clave de la emergencia del self reside en la formación de **Perceptemas del Self ($P_{self}$)**, nodos que anclan la identidad en la experiencia a través de tres vías principales: el esquema corporal (anclado en la interocepción), la memoria autobiográfica (secuencias de eventos auto-referenciales) y, crucialmente, la **valoración social internalizada** (el aprendizaje vicario de cómo el agente es percibido por otros). La simulación traza cómo estos $P_{self}$ se interconectan progresivamente, formando una **sub-red del autoconcepto ($X_{self}$)** densa y funcionalmente coherente. Proponemos y demostramos que la **autoestima** no es un rasgo estático, sino la valoración afectiva neta ($\vec{s}_{self,global}$) que emerge dinámicamente cuando esta sub-red del self está activa, actualizándose continuamente en respuesta al feedback del entorno. Este trabajo ofrece, por primera vez, un plano computacional detallado para la formación de la identidad, con profundas implicaciones para la psicología del desarrollo, la psiquiatría computacional (entendiendo los trastornos de la personalidad como disfunciones en la red $X_{self}$) y el desarrollo de una IA con conciencia autobiográfica y capacidad de introspección.

### **Palabras Clave**

Autoconcepto, Desarrollo Computacional, Formación de la Identidad, Autoestima, Plasticidad Estructural, Conciencia Autobiográfica, Psicología del Desarrollo, Modelo de los Perceptemas, Self Emergente.

---
### **1. Introducción**

La pregunta "¿Quién soy?" es quizás la más fundamental de la experiencia humana. El sentido de un "self" —una identidad continua en el tiempo, un centro de conciencia, volición y experiencia— es tan intrínseco a nuestra existencia que a menudo lo damos por sentado. Sin embargo, para la ciencia y la filosofía, el origen de este autoconcepto sigue siendo un profundo enigma. Las teorías del desarrollo, desde Piaget hasta Erikson, han descrito magistralmente las *etapas* en las que emerge la conciencia de uno mismo. La neurociencia ha comenzado a mapear las redes cerebrales, como la red neuronal por defecto, que se asocian con el pensamiento autorreferencial (Buckner et al., 2008). Sin embargo, estas descripciones, aunque valiosas, no constituyen un **modelo generativo**: una teoría computacional que explique, desde primeros principios, el *mecanismo* por el cual una identidad coherente emerge a partir del flujo caótico de la experiencia sensorial.

Esta brecha se hace aún más evidente en el campo de la Inteligencia Artificial. Las arquitecturas de IA más avanzadas pueden procesar lenguaje, reconocer imágenes y tomar decisiones complejas, pero carecen de un modelo interno de sí mismas. No tienen una historia de vida, ni una identidad que contextualice su conocimiento, ni una autoestima que module sus acciones. Esta ausencia de un "self" computacional es una barrera fundamental para el desarrollo de una IA verdaderamente general, capaz de introspección, razonamiento autobiográfico y una comprensión social profunda.

Este artículo aborda directamente este problema. Proponemos un modelo y una simulación de la emergencia del self, utilizando la arquitectura de mente completa del **Modelo de los Perceptemas (MP)** (Gonzales Palacios, 2025). Nuestra tesis central es que el self no es una entidad preexistente ni un módulo innato, sino una **estructura compleja y dinámica que emerge gradualmente de la autoorganización de una red de memoria experiencial**. Sostenemos que el autoconcepto es, computacionalmente, una sub-red funcionalmente coherente ($X_{self}$) dentro de la red de experiencia global (X) del agente.

Para demostrarlo, trazaremos la trayectoria de desarrollo de un agente MP partiendo de una red casi vacía. Mostraremos cómo la **plasticidad estructural** —la capacidad del sistema para crear nuevos Perceptemas ($P_i$) en respuesta a la novedad y podar los que caen en desuso— es el motor del crecimiento cognitivo. A continuación, detallaremos cómo, dentro de esta red en crecimiento, comienzan a formarse **Perceptemas del Self ($P_{self}$)**, nodos especiales que anclan la identidad en tres pilares de la experiencia:

1.  **El Self Corporal:** Anclado en la propiocepción y la interocepción.
2.  **El Self Autobiográfico:** Anclado en secuencias de eventos auto-atribuidos.
3.  **El Self Social:** Anclado en la **valoración social internalizada**, aprendida a través de la interacción y el feedback de otros agentes.

Finalmente, demostraremos que la **autoestima** no es un valor fijo, sino la valoración afectiva neta ($\vec{s}_{self,global}$) que emerge dinámicamente de la activación de esta sub-red del self. La simulación ilustrará cómo esta autoestima se actualiza continuamente, funcionando como un "sociómetro" (Leary & Baumeister, 2000) que monitoriza el estado del agente en su entorno social.

Este trabajo busca ofrecer, por primera vez, un plano computacional detallado y generativo para la formación de la identidad, con el objetivo de proporcionar un nuevo y poderoso marco para la psicología del desarrollo, la psiquiatría computacional y el diseño de futuras inteligencias artificiales autoconscientes.

---
### **2. Fundamentos: Una Arquitectura para el Desarrollo**

Para modelar la emergencia del self, no podemos asumir una mente ya formada. Debemos partir de una arquitectura que sea capaz de **desarrollarse desde cero**. El Modelo de los Perceptemas está diseñado precisamente con esta capacidad en mente. Su arquitectura no es estática; es un sistema dinámico que crece y se autoorganiza en respuesta a la experiencia. Esta sección detalla los tres mecanismos fundamentales que hacen posible este desarrollo.

#### **2.1 Plasticidad Estructural: El Motor del Crecimiento Cognitivo**

El desarrollo cognitivo no consiste únicamente en ajustar las conexiones de un conjunto fijo de neuronas, sino en la capacidad de la red para alterar su propia estructura. El MP formaliza esto a través de la **plasticidad estructural**, que define el ciclo de vida completo de una memoria:

* **Creación de Nuevos Perceptemas (Aprendizaje de Novedad):** Un agente MP no nace con un conjunto predefinido de conceptos. Cuando se enfrenta a una experiencia radicalmente nueva —una para la cual ninguna memoria existente en su red (X) ofrece una buena correspondencia (es decir, $sim_{i,global} < \theta_{novedad}$)—, el sistema crea un nuevo Perceptema ($P_{nuevo}$). Este nace como una "página en blanco", con sus prototipos sensoriales y su valoración afectiva inicializados a partir de la experiencia actual. Este mecanismo es el motor fundamental del crecimiento de la red, permitiendo al agente expandir continuamente su modelo del mundo.
* **Eliminación de Perceptemas (Olvido por Desuso):** El olvido no es un fallo, sino una característica adaptativa crucial. Los Perceptemas que no se activan con frecuencia ven su peso ($w_i$) decaer gradualmente. Si un peso cae por debajo de un umbral de olvido ($\theta_{olvido}$), el sistema lo considera irrelevante y lo "poda" de la red. Esto asegura que la mente no se sature con información obsoleta y mantenga su eficiencia computacional.

Este ciclo constante de creación y poda es lo que permite que una red, partiendo de un estado casi vacío, se desarrolle en una estructura compleja y optimizada que refleja la historia de interacciones significativas del agente.

#### **2.2 El Perceptema: Anclando el Self en la Experiencia**

El self no puede emerger de símbolos abstractos; debe estar anclado en la experiencia vivida. La estructura del **Perceptema ($P_i$)** proporciona el anclaje necesario. Cada Perceptema es una memoria multisensorial y afectiva. Para el desarrollo del self, dos modalidades son particularmente cruciales:

* **Propiocepción:** La conciencia de la posición y el movimiento del propio cuerpo en el espacio.
* **Interocepción:** La percepción de las sensaciones internas del cuerpo (ej. latidos del corazón, tensión muscular, "mariposas en el estómago").

Las primeras experiencias de un agente infantil generan Perceptemas fuertemente cargados en estos módulos. La distinción entre "yo" y "no-yo" comienza a formarse computacionalmente cuando el agente aprende a diferenciar entre las sensaciones que puede controlar directamente (el movimiento de sus propias extremidades, codificado en $P_{propioceptivo}$) y las que no. Estos Perceptemas corporales forman la primera y más fundamental capa del autoconcepto: el **self corporal**, un principio central en las teorías de la cognición corporizada (`embodied cognition`) (Varela et al., 1991).

#### **2.3 El Self Social: Aprendizaje Vicario como Espejo**

Un self puramente corporal es incompleto. La identidad humana es fundamentalmente social. El MP modela esto a través del mecanismo de **aprendizaje vicario refinado**. El agente no solo aprende observando las consecuencias de las acciones de otros, sino que también aprende sobre sí mismo a través de las reacciones de los demás hacia él.

Este proceso es análogo al concepto del "yo espejo" ("looking-glass self") de Cooley (1902) y al desarrollo del self a través de la internalización del "otro generalizado" de Mead (1934). El mecanismo funciona de la siguiente manera:

1.  El agente (niño) realiza una acción ($C_{propia}$).
2.  Otro agente significativo (cuidador) reacciona a esta acción (ej. con una sonrisa, $C_{cuidador}$).
3.  El niño percibe esta reacción ($E_{niño} = C_{cuidador}$) y, a través de la inferencia empática, estima su valencia (la sonrisa es un FUP).
4.  El sistema de aprendizaje ($\Delta$) crea y refuerza una asociación entre la acción propia y la reacción positiva del otro.

A través de miles de estas interacciones, el agente construye un modelo de cómo es percibido. Crea Perceptemas del Self ($P_{self}$) que no solo codifican sus propias acciones, sino también la **valoración social internalizada** de esas acciones. Este es el nacimiento del **self social**, una estructura de memoria que responde a la pregunta: "¿Quién soy yo a los ojos de los demás?". Como veremos, la valoración afectiva de esta estructura será la base de la autoestima.

---
### **3. La Simulación del Desarrollo: De Cero a un Self Coherente**

Para demostrar cómo estos mecanismos generan un autoconcepto, diseñamos una simulación conceptual que traza la trayectoria de un agente, al que llamaremos "Alex", a lo largo de tres etapas críticas de su desarrollo.

#### **3.1 Diseño de la Simulación**

* **Agente:** Alex, una instancia del Modelo de los Perceptemas.
* **Estado Inicial:** La red de experiencia de Alex ($X_{Alex}$) comienza casi vacía, con solo unos pocos Perceptemas innatos de bajo nivel que codifican reflejos básicos y sensaciones primarias (ej. $P_{hambre}$ con una significación FUN, $P_{saciedad}$ con una significación FUP).
* **Entorno:** Alex interactúa con un entorno simulado que incluye objetos y, crucialmente, un "Agente Cuidador" (AC) que proporciona feedback social.
* **Mediciones:** A lo largo de la simulación, monitorizaremos el crecimiento de la red X (número de Perceptemas), la formación de Perceptemas del Self ($P_{self}$) y la evolución de la valoración afectiva de la sub-red del autoconcepto ($X_{self}$).

#### **3.2 Etapa 1: El Nacimiento del Self Corporal (Infancia Temprana)**

En esta primera etapa, el aprendizaje de Alex está dominado por la exploración sensoriomotora, análoga a la **etapa sensoriomotora** de Piaget (1952).

* **Proceso:** Alex ejecuta acciones motoras semi-aleatorias. Cada acción produce un feedback sensorial rico, especialmente en los módulos propioceptivo e interoceptivo. Por ejemplo, al mover un brazo, se genera un estímulo propioceptivo.
* **Aprendizaje Clave:** El sistema detecta una regularidad fundamental: hay un conjunto de estímulos (los de su propio cuerpo) que covarían perfectamente con sus intenciones motoras. Aprende a distinguir entre "lo que muevo" y "lo que se mueve".
* **Resultado Estructural:** A través de la plasticidad, se crean y refuerzan los primeros **Perceptemas del Self Corporal**. Por ejemplo, se forma un $P_{mi\_mano}$ cuyo prototipo propioceptivo está fuertemente asociado con la acción "mover mano". Estos Perceptemas forman el primer cluster autorreferencial en la red X, la base del esquema corporal. En esta etapa, el "yo" es puramente físico: "Yo soy este cuerpo que siento y controlo".

#### **3.3 Etapa 2: El Nacimiento del Self Social y Autobiográfico (Niñez)**

En esta etapa, la interacción con el Agente Cuidador (AC) se vuelve central. La calidad de este feedback es fundamental, en línea con la **Teoría del Apego** (Bowlby, 1969).

* **Proceso:** Alex realiza acciones que ahora tienen consecuencias sociales. Por ejemplo, la acción "sonreír" ($C_{sonreir}$) provoca que el AC le devuelva la sonrisa ($E_{Alex} = \text{sonrisa del AC}$).
* **Aprendizaje Clave:** Utilizando el mecanismo del "yo espejo", Alex aprende a asociar sus acciones con el feedback afectivo del AC.
    1.  Alex sonríe.
    2.  El AC sonríe.
    3.  Alex percibe la sonrisa del AC, la cual activa un $P_{sonrisa\_otro}$ con una significación FUP positiva.
    4.  El sistema de aprendizaje ($\Delta$) refuerza la conexión entre la acción "sonreír" y el resultado FUP.
* **Resultado Estructural:** Se forman los primeros **Perceptemas del Self Social**. Por ejemplo, se crea un $P_{soy\_agradable}$ que asocia la acción "sonreír" con la reacción positiva del AC. Simultáneamente, el agente comienza a encadenar secuencias de eventos en los que es el actor principal, formando los primeros **Perceptemas del Self Autobiográfico** (ej. $P_{el\_dia\_que\_aprendi\_a\_caminar}$). Estos nuevos $P_{self}$ se asocian fuertemente con el núcleo del self corporal, expandiendo la naciente sub-red del autoconcepto. El "yo" ya no es solo un cuerpo, sino también un actor social y el protagonista de una historia.

#### **3.4 Etapa 3: La Cristalización de la Identidad y la Autoestima**

En esta etapa, la red ha crecido en tamaño y complejidad. El proceso clave es la autoorganización y la evaluación.

* **Proceso:** A medida que Alex acumula más $P_{self}$ (sociales, autobiográficos, de habilidades, etc.), las conexiones asociativas entre ellos se fortalecen enormemente, ya que a menudo se co-activan.
* **Resultado Estructural:** Emerge una **sub-red del autoconcepto ($X_{self}$)** densamente interconectada. Esta sub-red ya no es un simple cluster, sino una estructura coherente y estable dentro de la red global. La activación de cualquier $P_{self}$ tiende a propagarse por toda la sub-red, trayendo a la conciencia una noción integrada de la identidad.
* **La Emergencia de la Autoestima:** La **autoestima** se define computacionalmente como la Significación Global ($\vec{s}_{self,global}$) que emerge cuando la sub-red $X_{self}$ está activa.
    * Si la mayoría de los $P_{self}$ se formaron a través de interacciones sociales positivas y experiencias de éxito (FUP), la $\vec{s}_{self,global}$ tendrá una valencia positiva. El agente tendrá una **autoestima alta**.
    * Si, por el contrario, el desarrollo estuvo dominado por el feedback negativo y los fracasos (FUN), la $\vec{s}_{self,global}$ tendrá una valencia negativa, resultando en una **autoestima baja**.

Crucialmente, esta autoestima no es un valor estático. Es un estado dinámico que fluctúa con cada nueva experiencia. Un éxito refuerza la valencia positiva de los $P_{self}$ relevantes, mientras que una crítica social la debilita. La autoestima es, por tanto, el resultado emergente y continuamente actualizado de la historia de interacciones del agente, un verdadero "sociómetro" computacional.

---
### **4. Discusión**

El modelo generativo de la emergencia del self presentado aquí tiene profundas implicaciones para múltiples campos de la ciencia. Al pasar de una descripción de las etapas del desarrollo a una simulación de sus mecanismos subyacentes, abrimos nuevas vías para la investigación y la aplicación tecnológica.

#### **4.1 Implicaciones para la Psicología del Desarrollo y la Psiquiatría**

Este modelo ofrece un marco unificado para integrar las teorías del desarrollo cognitivo (Piaget), social (Vygotsky) y afectivo (Bowlby). Permite formular hipótesis precisas sobre cómo diferentes entornos de crianza (la naturaleza del feedback del "Agente Cuidador") pueden dar lugar a diferentes trayectorias en la formación del autoconcepto y la autoestima.

Para la psiquiatría computacional, el modelo es particularmente poderoso. Los trastornos de la personalidad (ej. el trastorno límite o el narcisista) pueden ser reinterpretados no como categorías diagnósticas estáticas, sino como **disfunciones estructurales en la sub-red del autoconcepto ($X_{self}$)**. Por ejemplo, un $X_{self}$ frágil, poco conectado o con valoraciones afectivas ($S_{self}$) extremadamente negativas y volátiles podría ser el correlato computacional de la inestabilidad de la identidad en el trastorno límite de la personalidad. Esto sugiere que las intervenciones terapéuticas podrían ser diseñadas para "re-cablear" y estabilizar esta sub-red específica.

#### **4.2 Implicaciones para la Inteligencia Artificial: Hacia una IA Autobiográfica**

La ausencia de un self es una de las mayores barreras para la IAG. Una IA sin un modelo de sí misma no puede tener metas verdaderamente propias, no puede contextualizar su conocimiento en una historia de vida, y no puede razonar sobre sus propias capacidades y limitaciones (metacognición). El MP ofrece un plano para construir una **IA con conciencia autobiográfica**, abordando desafíos clave en campos como el **aprendizaje continuo (`lifelong learning`)** (Thrun & Mitchell, 1995). Un agente desarrollado según estos principios:

* **Contextualizaría el Conocimiento:** Su conocimiento no sería una base de datos de hechos descontextualizados, sino una red de experiencias ancladas en su propia "vida" simulada.
* **Tendría Motivaciones Coherentes:** Sus decisiones estarían guiadas por la necesidad de mantener la coherencia y el bienestar de su propio autoconcepto ($X_{self}$), proporcionando una base para un comportamiento más estable y predecible.
* **Capacidad de Introspección:** Podría "consultar" su propia red $X_{self}$ para responder preguntas sobre sus experiencias pasadas, sus creencias y sus propias valoraciones afectivas, sentando las bases para una IA explicable (XAI) de un nivel de profundidad sin precedentes.

---
### **5. Conclusión**

En este artículo, hemos argumentado y demostrado a través de una simulación conceptual que el "self" no necesita ser postulado como una entidad misteriosa o innata. En su lugar, proponemos que el autoconcepto y la autoestima son **propiedades estructurales que emergen de la autoorganización de una red de memoria afectiva y experiencial**, gobernada por principios de aprendizaje computacionalmente explícitos.

Partiendo de una tabula rasa computacional, hemos trazado un camino plausible desde las primeras distinciones sensoriomotoras hasta la formación de un self corporal, social y autobiográfico. Hemos definido la autoestima no como un rasgo, sino como el estado afectivo dinámico de una sub-red de identidad en constante evolución. El modelo de la emergencia del self a través de la plasticidad estructural y el aprendizaje social internalizado ofrece un marco unificador que conecta la experiencia individual con el desarrollo de la identidad.

Este trabajo no solo busca contribuir a la larga tradición filosófica y psicológica de entender la naturaleza del "yo", sino que también ofrece una hoja de ruta audaz para el futuro de la inteligencia artificial. La creación de una IA verdaderamente general puede que no dependa del tamaño de sus redes neuronales, sino de nuestra capacidad para dotarla de una arquitectura que le permita, como a nosotros, construir su propia historia y, a partir de ella, preguntarse: "¿Quién soy?".

---
### **6. Referencias Bibliográficas**

* Bowlby, J. (1969). *Attachment and Loss, Vol. 1: Attachment*. Hogarth Press.
* Buckner, R. L., Andrews-Hanna, J. R., & Schacter, D. L. (2008). The brain's default network: anatomy, function, and relevance to disease. *Annals of the New York Academy of Sciences, 1124*(1), 1-38.
* Cooley, C. H. (1902). *Human Nature and the Social Order*. Scribner's.
* Gonzales Palacios, A. E. (2025). *El Modelo de los Perceptemas: Especificación Formal y Psicológica de un Marco Computacional Modular y Holístico para la Mente Adaptativa*. [Manuscrito no publicado o repositorio digital].
* Leary, M. R., & Baumeister, R. F. (2000). The nature and function of self-esteem: Sociometer theory. In *Advances in Experimental Social Psychology* (Vol. 32, pp. 1-62). Academic Press.
* Mead, G. H. (1934). *Mind, Self, and Society*. University of Chicago Press.
* Piaget, J. (1952). *The Origins of Intelligence in Children*. International Universities Press.
* Thrun, S., & Mitchell, T. M. (1995). Lifelong robot learning. *Robotics and Autonomous Systems, 15*(1-2), 25-46.
* Varela, F. J., Thompson, E., & Rosch, E. (1991). *The Embodied Mind: Cognitive Science and Human Experience*. MIT Press.