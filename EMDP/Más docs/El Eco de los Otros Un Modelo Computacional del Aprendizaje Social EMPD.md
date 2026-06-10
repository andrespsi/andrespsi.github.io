# El Eco de los Otros: Un Modelo Computacional del Aprendizaje Social y la Emergencia de la Norma a través del Aprendizaje Vicario en el Modelo de los Perceptemas

**Andrés Eduardo Gonzales Palacios**

--------------------------------------------

### Resumen

La transmisión de conductas sociales es un pilar de la inteligencia colectiva, pero los mecanismos computacionales que permiten a un agente aprender observando a otros permanecen poco especificados. Este artículo presenta un modelo detallado del aprendizaje social vicario dentro de la arquitectura del **Modelo de los Perceptemas (MP)**. Trazamos la trayectoria cognitiva de un agente observador ("Leo") mientras aprende una norma prosocial —compartir— no a través de su propia experiencia de ensayo y error, sino al presenciar la interacción entre otro agente ("Ana") y una figura de autoridad ("Cuidador"). El análisis desglosa el mecanismo de **Aprendizaje Vicario Refinado**, demostrando cómo el observador conecta una acción que no ha ejecutado con una recompensa social que no ha recibido. Crucialmente, el modelo formaliza cómo la inferencia empática permite al observador estimar el valor afectivo (**FUP**) del refuerzo social, creando un **Perceptema de Norma** predictivo. La conducta social emerge, por tanto, no como una imitación ciega, sino como una decisión racional guiada por la **Utilidad** de alcanzar un estado de bienestar social anticipado. Este trabajo ofrece un plano explícito de cómo las normas culturales pueden propagarse, sentando las bases para una IA verdaderamente social.

**Palabras Clave:** *Aprendizaje Social, Aprendizaje Vicario, Normas Sociales, Modelo de los Perceptemas, Teoría de la Mente Computacional, Cognición Social, Transmisión Cultural, Psicología del Desarrollo.*

***

## 1. Introducción 👨‍👩‍👧‍👦

Gran parte del repertorio conductual humano no se adquiere a través de la ardua tarea del descubrimiento individual, sino a través de un atajo cognitivo de inmenso poder: observar a los demás. Desde usar cubiertos hasta respetar el turno en una fila, aprendemos las complejas reglas de nuestra sociedad escuchando, imitando y, sobre todo, viendo las consecuencias de las acciones de otros. Este proceso, conocido como aprendizaje social o vicario (Bandura, 1977), es la base de la cultura. Sin embargo, ¿cuál es el algoritmo que permite que la experiencia de una mente remodele la arquitectura de otra?

Los modelos computacionales de la mente a menudo se han centrado en el aprendizaje por experiencia directa, donde un agente es reforzado por los resultados de *sus propias* acciones. Pero, ¿cómo puede un agente aprender el valor de una acción que nunca ha realizado? ¿Cómo se representa internamente la "recompensa" que recibe otra persona para que motive nuestro comportamiento futuro?

Este artículo aborda estas preguntas utilizando el marco del **Modelo de los Perceptemas (MP)**. Sostenemos que el aprendizaje social no es una función separada, sino una aplicación sofisticada de la arquitectura afectiva y experiencial del modelo. Proponemos un análisis detallado del **Aprendizaje Vicario Refinado**, un mecanismo central del MP que permite a un agente no solo observar una secuencia de \[acción → consecuencia\], sino también inferir su valor afectivo y actualizar su propia red de conocimiento en consecuencia.

Para ilustrarlo, trazaremos la simulación conceptual de un agente infantil ("Leo") mientras aprende la norma social de "compartir". Desglosaremos su **Ciclo del Perceptema** mientras observa a otra niña ser recompensada por un acto prosocial, mostrando paso a paso cómo esa observación externa se traduce en una motivación interna que, finalmente, da a luz a una nueva conducta social.

***

## 2. Fundamentos Teóricos: La Arquitectura del Aprendizaje Social

Para modelar el aprendizaje vicario, no basta con tener un agente que observe. Se requiere una arquitectura que le permita *interpretar* y *sentir* el valor de las experiencias ajenas. El Modelo de los Perceptemas proporciona esta arquitectura a través de tres mecanismos interconectados.

### 2.1. El Perceptema y la Red de Experiencia 🧠

Como base, recordamos que todo el conocimiento del agente reside en su **Red de Experiencia (X)**, una vasta red de memorias multisensoriales y afectivas llamadas **Perceptemas ($P_i$)**. La estructura única de esta red, formada por la historia de vida del agente, es el lienzo sobre el cual se pintará el nuevo aprendizaje social. Un agente no puede aprender una norma social si no tiene Perceptemas preexistentes para los conceptos involucrados (ej. "juguete", "sonrisa", "otro niño").

### 2.2. La Inferencia Empática y la Brújula FUP/FUN 🧭

El aprendizaje social no es un registro pasivo de eventos. El agente observador debe ser capaz de estimar el estado interno del agente observado. Esto se logra a través de un proceso de **inferencia empática**, donde el observador utiliza su propia red de experiencia para simular el "sentir" del otro, un proceso consistente con la teoría de la simulación de la cognición social (Gallese & Goldman, 1998).

Cuando nuestro agente aprendiz ("Leo") ve al Cuidador sonreírle a la niña que compartió ("Ana"), Leo activa su propio **Perceptema** de "recibir una sonrisa" y la **Significación** afectiva positiva asociada. Esto le permite inferir que Ana está experimentando un estado de alto **Fin Último Positivo (FUP)**. Esta capacidad de "resonar" con el estado afectivo de otros es el puente que permite que la experiencia ajena tenga un impacto interno.

### 2.3. El Mecanismo Clave: Aprendizaje Vicario Refinado 👨‍🏫

Este es el motor computacional del aprendizaje social en el MP. El **Aprendizaje Vicario Refinado** es el algoritmo mediante el cual el agente actualiza su propia red basándose en una secuencia de \[acción observada → consecuencia observada\].

El proceso se puede desglosar en los siguientes pasos:

1.  **Observación y Segmentación:** El agente observa a otro (el "modelo") ejecutar una acción ($C_{modelo}$) en un contexto específico ($P_{contexto}$).
2.  **Observación de la Consecuencia:** El agente observa el resultado de esa acción, típicamente una reacción de un tercero (ej. una sonrisa de aprobación, $C_{refuerzo}$).
3.  **Inferencia Afectiva:** Usando la inferencia empática, el agente estima el valor **FUP/FUN** de esa consecuencia para el modelo.
4.  **Creación del Enlace Predictivo:** El sistema de aprendizaje ($\Delta$) del observador forja una nueva conexión asociativa en *su propia* red. Asocia el **Perceptema** de la acción observada ($P_{acción\_observada}$) con la **Significación** afectiva inferida de la consecuencia.
5.  **Modulación por Significación del Modelo:** El "refinamiento" del mecanismo reside aquí. La fuerza de este nuevo aprendizaje ($\Delta$) no es fija; es modulada por la **Significación** que el modelo tiene para el observador. Aprendemos de forma mucho más intensa de personas que son importantes para nosotros (padres, líderes, amigos), cuyos **Perceptemas ($P_{agente\_modelo}$)** tienen un alto valor **FUP** en nuestra propia red.

Con esta arquitectura, un agente puede aprender qué acciones conducen al bienestar social sin necesidad de arriesgarse a ejecutar él mismo todas las conductas posibles.

***

## 3. Simulación Conceptual: Aprendiendo a Compartir

Para ilustrar el mecanismo de aprendizaje vicario en acción, diseñamos una simulación conceptual que involucra a tres agentes en un escenario social común y formativo: un niño aprendiendo a compartir un juguete.

### 3.1. Los Participantes 👨‍👧‍👦

* **Leo (El Aprendiz):** Es nuestro agente principal, una instancia del MP en su etapa infantil. Leo posee una **Red de Experiencia (X)** funcional, con **Perceptemas** para objetos, personas y acciones básicas, pero aún no ha formado un concepto o norma sobre la conducta de "compartir". Su motivación principal es maximizar su propio bienestar (**FUP**), lo que incluye jugar con juguetes que le gustan.
* **Ana (El Modelo):** Es una niña un poco mayor que Leo. En su red ya existe un **Perceptema de Norma** bien consolidado sobre los beneficios de compartir. Servirá como el modelo de conducta para Leo.
* **El Cuidador (La Fuente de Refuerzo Social):** Es un agente adulto (padre, madre o maestro). Crucialmente, el **Perceptema** que representa al Cuidador en la red de Leo ($P_{cuidador}$) tiene una **Significación** intrínseca muy positiva y un alto valor **FUP**. Esto es fundamental, ya que sus reacciones (sonrisas, elogios) serán interpretadas por Leo como recompensas de alto valor, activando así el mecanismo de **Aprendizaje Vicario Refinado**.

### 3.2. El Entorno y la Situación Social 🧸

* **El Entorno:** La interacción tiene lugar en una sala de juegos simple, con varios juguetes atractivos.
* **La Situación Social:** La simulación se inicia en un momento de conflicto social leve. Ana está jugando con un juguete deseable. Otro niño (un agente secundario) se acerca y muestra señales de querer el juguete, llegando a llorar. Leo está presente y observa toda la escena.

### 3.3. La Norma Social a Emerger 🤝

El objetivo es trazar la emergencia de una conducta prosocial compleja: **compartir un objeto valioso para aliviar el malestar de otro y obtener aprobación social**. No se trata de una simple imitación, sino del aprendizaje de una estrategia social que implica una gratificación diferida (renunciar al juguete ahora por una recompensa social posterior).

### 3.4. Metodología del Análisis 🔬

Analizaremos el proceso siguiendo el **Ciclo del Perceptema** de Leo a través de cuatro "momentos" clave. Para cada momento, desglosaremos la percepción, la interpretación (la **Significación Global S** que emerge) y el aprendizaje ($\Delta$) que ocurre en la mente de Leo. Los momentos son:

1.  **La Observación del Conflicto y la Empatía Inicial.**
2.  **La Observación del Acto Prosocial y el Refuerzo Vicario.**
3.  **El Aprendizaje Interno: La Formación de la Predicción.**
4.  **La Primera Ejecución y el Refuerzo Directo.**

Este análisis nos permitirá ver cómo una experiencia puramente observacional se convierte en una nueva política de acción para el agente.

***

## 4. La Emergencia de la Conducta Social: Un Análisis en Cuatro Momentos

A continuación, nos adentramos en la mente de Leo, nuestro agente aprendiz, para desglosar el proceso computacional que le permite adquirir una norma social a través de la observación.

### Momento 1: La Observación del Conflicto y la Empatía Inicial 😟

* **Contexto:** Leo observa a un niño llorando porque desea un juguete que Ana tiene.
* **Percepción de Leo ($E$):** Los estímulos clave para Leo son las señales de malestar del otro niño: el estímulo visual de un rostro lloroso ($\vec{p}_{visual}$) y el estímulo auditivo del llanto ($\vec{p}_{auditivo}$).
* **Activación de Red ($X_{Leo}$):** Estos estímulos resuenan en la red de Leo, activando sus propios **Perceptemas** asociados a experiencias pasadas de malestar (ej. $P_{mi\_llanto}$, $P_{tristeza}$). No está entendiendo lógicamente la situación, sino que está "resonando" afectivamente con ella.
* **Emergencia de Significación ($S$):** Como resultado de esta activación, emerge en Leo una **Significación Global (S)** de valencia ligeramente negativa. Es un estado de disonancia o empatía rudimentaria, un eco del malestar ajeno. Este leve estado **FUN** crea una motivación interna para que la situación se resuelva.

### Momento 2: La Observación del Acto Prosocial y el Refuerzo Vicario ✨

* **Contexto:** Leo observa cómo Ana le da voluntariamente el juguete al niño que llora. Inmediatamente después, ve al Cuidador sonreír y elogiar a Ana.
* **Percepción de Leo ($E$):** Leo percibe una secuencia compleja de eventos: \[Acción de Ana: $C_{dar\_juguete}$\] ➔ \[Resultado Inmediato: Cesa el llanto\] ➔ \[Consecuencia Social: $C_{elogio\_cuidador}$\].
* **Activación de Red ($X_{Leo}$):** Su sistema segmenta y procesa esta secuencia, activando los **Perceptemas** correspondientes a cada elemento: $P_{acción\_dar}$, $P_{sonrisa}$, $P_{cuidador}$, etc. Estos nodos se co-activan en un breve lapso de tiempo.

### Momento 3: El Aprendizaje Interno: La Formación de la Predicción 💡

* **Contexto:** Este momento es puramente interno. Es el proceso de aprendizaje ($\Delta$) que ocurre en la red de Leo inmediatamente después de la observación.
* **El Algoritmo de Aprendizaje Vicario en Acción:**
    1.  **Inferencia Afectiva:** Leo percibe el elogio del Cuidador hacia Ana. En su propia red, el $P_{cuidador}$ está fuertemente asociado con estados de alto **FUP** (seguridad, afecto). Por inferencia empática, el sistema de Leo estima que Ana está experimentando una intensa recompensa social, un estado de alto **FUP**.
    2.  **Creación del Enlace Predictivo:** El mecanismo de aprendizaje de Leo forja una nueva y poderosa asociación. Conecta el **Perceptema** de la acción observada ($P_{acción\_compartir}$) con la **Significación** del resultado afectivo inferido (el alto **FUP** de la aprobación social).
    3.  **Modulación por Relevancia:** Dado que el refuerzo provino del Cuidador (un agente de alto valor **FUP** para Leo), el aprendizaje es especialmente fuerte. No fue una observación cualquiera; fue una lección impartida por una fuente significativa.
* **Resultado Cognitivo:** Se ha formado un nuevo **Perceptema de Norma** abstracto en la red de Leo: $P_{norma\_compartir}$. Este Perceptema no es una regla verbal, sino una predicción afectiva: "la acción de compartir, en este contexto, conduce a un estado de alto bienestar social (**FUP**)".

### Momento 4: La Primera Ejecución y el Refuerzo Directo ✅

* **Contexto:** Tiempo después, Leo se encuentra en una situación análoga. Él tiene un juguete deseable y otro niño muestra interés.
* **Percepción y Activación:** El contexto situacional (juguete + otro niño) activa el recién formado $P_{norma\_compartir}$.
* **Emergencia de Significación ($S$):** El estado de Leo es ahora un conflicto complejo. Por un lado, la posesión del juguete le da un **FUP** directo. Por otro, el $P_{norma\_compartir}$ activado genera una **predicción de un FUP social** aún mayor si realiza la acción de compartir.
* **Selección de Acción ($C$):** El sistema de cálculo de **Utilidad (U)** de Leo sopesa ambas opciones. La promesa de una potente recompensa social (un **FUP** mayor) inclina la balanza. Leo selecciona la acción $C_{compartir}$.
* **Refuerzo Directo:** Leo comparte el juguete. El Cuidador lo ve y lo elogia directamente. Leo ahora experimenta en carne propia el estado de alto **FUP** que antes solo había inferido. Esta experiencia directa y poderosa consolida masivamente el $P_{norma\_compartir}$, convirtiendo una conducta tentativa en un hábito social robusto.

***

## 5. Discusión 💬

El análisis del aprendizaje de Leo nos permite ir más allá de la simple idea de "imitación" para proponer un mecanismo computacional robusto para la transmisión cultural.

### 5.1. Más Allá de la Imitación: Aprendizaje como Inferencia Afectiva

Es crucial destacar que Leo no está simplemente copiando la conducta de Ana. Si fuera una imitación ciega, no habría garantía de que la repitiera en el futuro o la adaptara a nuevos contextos. El modelo del MP propone un proceso mucho más profundo:

* **La Imitación es Motivada:** Leo elige realizar la acción de compartir porque su propio cálculo de **Utilidad** interna, modificado por el aprendizaje vicario, ahora predice que esta acción le conducirá a un estado de alto bienestar (**FUP**). La conducta no es un reflejo, sino una decisión racional basada en una predicción afectiva.
* **El Aprendizaje Precede a la Acción:** El momento más importante del aprendizaje (Momento 3) ocurrió de forma puramente interna, *antes* de que Leo ejecutara la conducta por primera vez. Esto demuestra cómo el MP puede modelar la adquisición de conocimiento social de forma proactiva, no solo reactiva. El agente aprende "lecciones de vida" sin tener que sufrir todas las consecuencias directamente.

### 5.2. Implicaciones para la Psicología Social y la IA

Este modelo ofrece un puente entre la teoría del aprendizaje social (Bandura, 1977) y una arquitectura cognitiva explícita. Permite formalizar cómo la presencia de **modelos a seguir** (role models), especialmente aquellos que el agente valora (padres, pares), es fundamental para la internalización de normas. El mismo mecanismo que explica el aprendizaje de una norma prosocial como "compartir" podría explicar también la adquisición de un **prejuicio** (Tajfel & Turner, 1979), si el agente observa a un modelo valorado ser recompensado por una conducta discriminatoria.

Para la Inteligencia Artificial, esto traza una hoja de ruta hacia agentes socialmente conscientes. En lugar de programarles reglas sociales rígidas, se les podría dotar de la arquitectura del MP y permitirles aprender las normas de un grupo a través de la observación. Una IA podría aprender a "ser educada" o "cooperativa" no porque se le ordene, sino porque infiere que esas conductas maximizan el **FUP** colectivo y, por ende, su propia coherencia dentro del grupo social.

***

## 6. Conclusión ✅

En este artículo, hemos detallado un modelo computacional de cómo una conducta social emerge en un agente no a través de la experiencia directa, sino del eco de las acciones de otros. Hemos desglosado el proceso de **Aprendizaje Vicario Refinado**, mostrando que su núcleo no es la imitación, sino la **inferencia afectiva**: la capacidad de un agente para observar una interacción, estimar el estado emocional resultante en los demás y forjar una predicción que guiará su propio comportamiento futuro.

El análisis de Leo aprendiendo a compartir ilustra que, en el Modelo de los Perceptemas, la base de la cultura y la norma social es la misma que la del aprendizaje individual: la brújula incesante que busca el bienestar (**FUP**) y evita el malestar (**FUN**). La inteligencia social, por tanto, no es la memorización de un manual de etiqueta, sino la habilidad de sentir y predecir el paisaje afectivo de la interacción humana. Este principio ofrece un camino prometedor para entender nuestras propias sociedades y para construir inteligencias artificiales que puedan, algún día, formar parte de ellas de manera genuina y constructiva.

***

## 7. Referencias Bibliográficas 📚

* **Bandura, A. (1977).** *Social Learning Theory*. Prentice Hall.
* **Cooley, C. H. (1.902).** *Human Nature and the Social Order*. Scribner's.
* **Gallese, V., & Goldman, A. (1998).** Mirror neurons and the simulation theory of mind-reading. *Trends in cognitive sciences, 2*(12), 493-501.
* **Gonzales Palacios, A. E. (2025).** *El Modelo de los Perceptemas: Especificación Formal y Psicológica de un Marco Computacional Modular y Holístico para la Mente Adaptativa*. \[Manuscrito no publicado o repositorio digital\].
* **Gonzales Palacios, A. E. (2025).** *Igualación Perceptémica: Un Modelo Computacional para la Emergencia del Entendimiento Mutuo, el Prejuicio y la Norma Social*. \[Manuscrito no publicado o repositorio digital\].
* **Mead, G. H. (1934).** *Mind, Self, and Society*. University of Chicago Press.
* **Tajfel, H., & Turner, J. C. (1979).** An integrative theory of intergroup conflict. In W. G. Austin & S. Worchel (Eds.), *The social psychology of intergroup relations* (pp. 33-47). Brooks/Cole.
* **Vygotsky, L. S. (1978).** *Mind in society: The development of higher psychological processes*. Harvard University Press.