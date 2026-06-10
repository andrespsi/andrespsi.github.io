## Documento Técnico Maestro (v7.2 - Final y Unificado)

**Título:** Modelo de Perceptemas: Especificación Formal y Psicológica de un Marco Computacional Modular y Holístico para la Mente Adaptativa

**Autor:** Andrés Eduardo Gonzales Palacios

**Fecha:** 16 de Julio de 2025

---
### 1. Introducción

#### 1.1 Motivación Computacional y Psicológica: Hacia un Modelo Unificado de la Mente Adaptativa

La mente humana, con su intrincada capacidad para percibir, sentir, recordar, aprender, razonar, motivarse y relacionarse, representa uno de los mayores desafíos para la comprensión científica y la emulación artificial. Históricamente, los enfoques para estudiarla han tendido a la fragmentación. La psicología cognitiva ha modelado la memoria y el razonamiento; la psicología afectiva ha estudiado las emociones; la neurociencia ha mapeado circuitos cerebrales; y la inteligencia artificial ha creado sistemas expertos en tareas específicas (inteligencia estrecha). Sin embargo, estas disciplinas a menudo operan en silos, dejando sin respuesta la pregunta fundamental: ¿cómo interactúan todos estos procesos para producir una conciencia unificada y una conducta adaptativa coherente? ¿Cuál es la arquitectura que permite que un recuerdo evoque una emoción, que esa emoción motive una decisión y que el resultado de esa decisión refine el recuerdo original?

El Modelo de Perceptemas (MP), presentado aquí, surge de esta necesidad de integración. No busca ser un modelo más de una función aislada, sino una arquitectura computacional holística y funcionalmente integrada. Su inspiración es fundamentalmente psicológica, pero su lenguaje es computacional. El objetivo es ofrecer un marco formal y mecanístico que explique cómo la experiencia vivida, registrada en unidades de memoria multimodal y afectivamente valorada (Perceptemas), interactúa con la percepción actual (filtrada por la atención), genera significado subjetivo y estados emocionales (Significación), impulsa la acción (guiada por motivación intrínseca y predicción de consecuencias) y cómo todo el sistema se adapta continuamente a través del aprendizaje individual y social, dando lugar incluso a procesos de orden superior que emergen como habilidades aprendidas, como la reflexión y la creatividad. Buscamos proporcionar un lenguaje común y una estructura computacional para investigar la dinámica integrada de la mente adaptativa.

#### 1.2 Arquitectura General y Capacidades Explícitas del MP

El Modelo de Perceptemas conceptualiza al agente como un sistema situado cuya arquitectura interna consiste en una **Red de Experiencia (X)**, un grafo dinámico y ponderado compuesto por N nodos denominados **Perceptemas ($P_{i}$)**. Cada Perceptema es la unidad fundamental de memoria, representando un evento, concepto o patrón aprendido. Una decisión arquitectónica crucial del modelo es la adopción de una **estructura modular** para la representación de la experiencia, fundamentada en la especialización funcional del cerebro. En lugar de tratar la percepción y su valoración afectiva como un bloque único, el modelo las descompone por cada canal sensorial. La información perceptual de una experiencia i se codifica en un conjunto de prototipos modulares, $\mathbf{P}_{i}=\{\vec{p}_{i,mod}\}$, y su valoración afectiva se codifica en un conjunto de significaciones intrínsecas también modulares, $\mathbf{S}_{i}=\{\vec{s}_{i,mod}\}$. Esta granularidad es esencial, ya que permite una representación más rica de la memoria (incluyendo la ambivalencia afectiva) y habilita mecanismos más finos de atención y aprendizaje dirigido.

La dinámica del sistema se describe mediante el **Ciclo del Perceptema**, un proceso computacional que modela el flujo del pensamiento y la experiencia. Este ciclo integra varios mecanismos clave:
1.  **Activación de Red ($E\rightarrow\vec{a}_{final}$):** El ciclo inicia con un input sensorial, formalizado como un conjunto de vectores modulares $E=\{E_{mod}\}$. El primer paso computacional es un matching perceptual masivo entre E y los prototipos $\mathbf{P}_{i}$ de cada Perceptema, resultando en una matriz de similitudes modulares $(sim_{i,mod})$. La importancia de cada similitud es ponderada por una atención intramodal dinámica $(W_{att,i,mod}),$ cuyo cálculo considera la intensidad del estímulo $(I(E_{mod}))$ y la relevancia motivacional $(|ESFU(P_{i})|)$ y afectiva $(I_{s}(\vec{s}_{i,mod}))$ de la memoria candidata. La integración de estas similitudes atendidas produce la similitud global $(sim_{i,global})$, que junto al peso de la memoria $(w_{i})$ determina la activación base $(a_{i}^{(0)})$. Esta activación inicial se propaga a través de la red de asociaciones $(A)$ evocando un contexto relevante ("fondo"), resultando en un patrón de activación final estable $(\vec{a}_{final})$.
2.  **Emergencia de Significación (S):** A partir del patrón de activación final $(\vec{a}_{final})$, se integran las significaciones modulares $(\mathbf{S}_{i})$ -las valoraciones afectivas aprendidas para cada componente sensorial de las memorias activas- para generar una Significación Global (S). Este vector $S\in\mathcal{S}$ representa el estado afectivo-cognitivo consciente y subjetivo del agente en ese instante.
3.  **Selección de Acción (C):** La acción se selecciona calculando una Utilidad (U) para cada opción posible. Este cálculo balancea el Valor Inmediato (derivado del estado S actual y de los hábitos aprendidos $\mathbf{C}_{i}$) con el Valor Futuro Predicho. Este último se obtiene mediante un proceso de predicción asociativa emergente que anticipa el estado futuro $(S')$ y lo evalúa en la Escala de Significación del Fin Último (ESFU), que cuantifica la alineación con los Fines Últimos (FUP/FUN) del agente.
4.  **Aprendizaje Adaptativo ($\Delta$):** El ciclo se cierra con el aprendizaje ($\Delta$). El sistema calcula señales de error ($\delta$) -incluyendo una Disonancia Perceptémica ($\delta_{P}$) que identifica la fuente de la sorpresa- para actualizar todos sus componentes: $\mathbf{P}_{i}, \mathbf{S}_{i}, \mathbf{C}_{i}, w_{i}, \mathbf{A}_{ij}$. Este aprendizaje incluye la plasticidad estructural: la capacidad de la red para crear nuevos Perceptemas ante experiencias radicalmente nuevas y eliminar (olvidar) los que caen en desuso.

Adicionalmente, el modelo postula que la cognición opera a través de **dos flujos de procesamiento paralelos y continuos**: un flujo **reactivo** rápido y un flujo **deliberativo** más lento, cuya intensidad es modulada por un **Control Ejecutivo** en función de la necesidad. Este modo deliberativo utiliza un **factor de amplificación por concentración** para la cognición de orden superior. La integración de estos mecanismos permite al modelo abordar explícitamente un amplio espectro de funciones mentales:

* **Percepción y Atención Selectiva Modular:** El modelo no procesa la realidad como un todo monolítico, sino a través de canales sensoriales especializados $(E_{mod})$, reflejando la modularidad del cerebro. La atención $(W_{att,i,mod})$ no es un simple filtro, sino un mecanismo dinámico que prioriza la información basándose tanto en la saliencia física del estímulo (bottom-up) como en la relevancia motivacional y afectiva aprendida de las memorias que este podría evocar (top-down), permitiendo un procesamiento del entorno que es a la vez eficiente y profundamente personalizado.
* **Memoria Experiencial, Asociativa y Aprendizaje Multimodal:** La memoria no es una base de datos de hechos, sino una red (X) de experiencias vividas ($P_{i}$). El conocimiento experiencial reside en la rica estructura interna de cada Perceptema ($\mathbf{P}_{i},\mathbf{S}_{i}$). El conocimiento asociativo reside en las conexiones ponderadas ($\mathbf{A}$) entre ellos. El aprendizaje ($\Delta$) es holístico y multimodal: refina las percepciones, re-evalúa los afectos, ajusta los hábitos y reconfigura las asociaciones, impulsado por errores de predicción tanto externos como intrínsecos (progreso FUP/FUN) y pudiendo ser social (vicario).
* **Afecto, Emoción Emergente y Significación Subjetiva Granular:** El modelo adopta una visión constructivista de la emoción. No existen emociones pre-programadas. En su lugar, un estado afectivo complejo y multidimensional, la Significación Global (S), emerge en cada ciclo a partir de la integración de las significaciones modulares $(\mathbf{S}_{i})$ de las memorias activadas. Esto permite la existencia de estados emocionales ricos, matizados y ambivalentes.
* **Motivación Intrínseca y Toma de Decisiones Basada en Valores:** El comportamiento es guiado por una motivación intrínseca fundamental: la orientación hacia Fines Últimos de bienestar (FUP) y la evitación del daño (FUN). La Escala ESFU traduce la valoración de cualquier estado o memoria a esta brújula vital. La toma de decisiones, a través del cálculo de Utilidad (U), es proactiva y predictiva, balanceando los hábitos y el sentir inmediato con el valor a largo plazo que la acción predice tener en relación a estas metas fundamentales.
* **Entendimiento, Conceptualización y Creatividad:** El entendimiento se define como **Igualación Perceptémica**. La conceptualización y la creatividad emergen del Modo Deliberativo como una **lógica de abstracción recursiva**: un "pimponeo" entre Perceptemas concretos y sus categorías abstractas para encontrar nuevas conexiones y soluciones.
* **Cognición Avanzada como Habilidad Aprendida:** La arquitectura es lo suficientemente potente como para que capacidades como el manejo de la **sintaxis recursiva compleja** y el **razonamiento lógico-formal** emerjan como estrategias cognitivas sofisticadas que el agente aprende a ejecutar dentro del Modo Deliberativo, en lugar de ser módulos innatos.
* **Auto-Referencia (Autoconcepto, Autoestima, Meta-Emoción):** El "yo" no es una entidad fija, sino una estructura dinámica. El Autoconcepto ($X_{self}$) es una sub-red de Perceptemas auto-referenciales. La Autoestima es la valoración afectiva emergente de esta sub-red ($\vec{s}_{self,global}$). La Meta-Emoción es la capacidad de formar Perceptemas sobre los propios patrones de Significación (S).
* **Bases para Comunicación y Dinámicas Socio-Culturales:** Al extender el modelo a un Sistema Multi-Agente (MAS-MP), se puede simular la comunicación como un proceso de **Igualación Perceptémica**. Esto proporciona una base para estudiar la emergencia de normas, valores y dinámicas culturales.

#### 1.3 Notación Matemática y Definiciones Preliminares

Para pasar de una teoría psicológica a un modelo computacional riguroso y verificable, es indispensable el uso de un lenguaje formal. La notación matemática nos permite definir cada componente y proceso sin ambigüedad, asegurando que la arquitectura pueda ser implementada, probada y compartida de manera consistente. A continuación, se presenta un glosario de los símbolos y variables clave utilizados a lo largo de este documento.

* **Notación General:**
    * **Vectores:** Se representan en negrita minúscula o con una flecha, ej: $\vec{v}$. Sus componentes se indican con subíndices, ej: $v_{k}$.
    * **Matrices:** Se representan en negrita mayúscula, ej: $\mathbf{M}$. Sus elementos se indican con dos subíndices, ej: $M_{ij}$.
    * **Conjuntos:** Se representan con letras mayúsculas en formato caligráfico, ej: $\mathcal{S}$.
    * **Espacios Vectoriales Reales:** $\mathbb{R}^{n}$ denota un espacio de n dimensiones.
    * **Funciones:** $f:A\rightarrow B$ denota una función que mapea elementos del conjunto A al conjunto B.
    * **Norma Euclidiana (L2):** $||\vec{v}||_{2}=\sqrt{\sum_{k}v_{k}^{2}}$, usada para medir la magnitud o intensidad de un vector.
    * **Producto Escalar:** $\vec{u}\cdot\vec{v}=\sum_{k}u_{k}v_{k}$, usado para medir la similitud o proyección entre vectores.
    * **Función Sigmoide:** $\sigma(x)=1/(1+e^{-x})$, usada para normalizar valores a un rango entre 0 y 1.

* **Parámetros Escalares del Modelo:**
    Son las "perillas de ajuste" del sistema, que definen rasgos o sensibilidades del agente.
    * **$\eta$ (eta):** Representa diversas tasas de aprendizaje.
    * **$\beta$ (beta):** Controla el balance exploración/explotación en la selección de acciones.
    * **$\alpha$ (alfa):** Balancea la importancia del valor inmediato vs. el valor futuro en la toma de decisiones.
    * **$\gamma$ (gamma):** Es el factor de descuento para recompensas futuras en el aprendizaje de valor.
    * **$\lambda$ (lambda):** Factor de jerarquía de la experiencia (ej: $\lambda_{vicario}$) en el aprendizaje.
    * **$k, b, \theta$:** Diversas constantes de ponderación, sesgos (bias) y umbrales (thresholds) usados en las ecuaciones.
    * **$T$**: Número de pasos de tiempo para procesos iterativos (ej: $T_{prop}$).
    * **$\kappa$ (kappa):** El "índice de racionalidad" que arbitra entre la conclusión lógica y la afectiva en el Modo Deliberativo.

* **Variables y Estructuras Clave del Modelo:**
    * **$P_{i}$**: Un Perceptema individual, la unidad de memoria.
    * **$X$**: El conjunto de todos los Perceptemas, que constituye la red de memoria.
    * **$\mathbf{A}$**: La matriz de asociaciones $(A_{ij})$ entre Perceptemas.
    * **$\mathbf{C}_{i}$**: El conjunto de tendencias conductuales $(V(C_{k}|P_{i}))$ del Perceptema i.
    * **$w_{i}$**: El peso o accesibilidad del Perceptema i.
    * **$t_{i}$**: El timestamp o marca de tiempo del Perceptema i.
    * **$\vec{a}$**: El vector de activación de la red.
    * **$S$**: La Significación Global, el estado afectivo-cognitivo del agente.
    * **$U$**: La Utilidad estimada de una acción.
    * **$C$**: La Acción seleccionada.
    * **$R$**: La Recompensa (externa $R_{ext}$ o intrínseca $R_{intrinseco}$).
    * **$\delta$**: Una señal de error de predicción $(\delta_{S},\delta_{R},\delta_{P})$.
    * **$N, n, m, L$**: Constantes que representan el número de Perceptemas, dimensiones de espacios y número de acciones.
    * **ESFU**: Acrónimo de Escala de Significación del Fin Último.

* **Notación Modular:**
    * **$\mathcal{M}$**: El conjunto de todas las modalidades sensoriales (ej: vis, aud, tac).
    * **$\mathcal{E}_{mod}$**: El espacio perceptual para una modalidad mod.
    * **$\mathbf{E}$**: El Estímulo modular, un conjunto de vectores $\{E_{mod}\}$.
    * **$\mathbf{P}_{i}$**: El conjunto de prototipos perceptuales modulares de $P_{i}$, $\{\vec{p}_{i,mod}\}$.
    * **$\mathbf{S}_{i}$**: El conjunto de significaciones intrínsecas modulares de $P_{i}$, $\{\vec{s}_{i,mod}\}$.
    * **$I_{s}(\vec{s}_{i,mod})$**: La intensidad de una significación modular.
    * **$W_{att,i,mod}$**: El peso atencional para un módulo específico.

#### 1.4 Estructura del Documento

El presente documento se organiza en las siguientes secciones para facilitar una lectura progresiva y estructurada, desde los fundamentos teóricos hasta la especificación formal y sus implicaciones.

* **Sección 1 (Introducción):** Presenta la motivación, la arquitectura general del modelo y la notación utilizada.
* **Sección 2 (Fundamentos Conceptuales):** Detalla las bases psicológicas y neurocientíficas que justifican el diseño del modelo.
* **Sección 3 (Funcionamiento Psicológico):** Ofrece una guía narrativa e integrada del flujo de procesamiento del agente.
* **Sección 4 (Especificación Formal):** Describe rigurosamente los componentes y la dinámica computacional, incluyendo las propuestas algorítmicas detalladas.
* **Sección 5 (Ejemplo de Simulación):** Ilustra el funcionamiento del ciclo completo con un caso práctico.
* **Sección 6 (Comunicación Interpersonal):** Expande el modelo a un contexto multi-agente para explicar la comunicación como igualación perceptémica.
* **Sección 7 (Notas sobre Implementación):** Discute consideraciones prácticas para la implementación computacional del modelo.
* **Sección 8 (Discusión):** Analiza las contribuciones, comparaciones, limitaciones y futuro del modelo.
* **Sección 9 (Conclusión):** Sintetiza los hallazgos y el potencial del marco propuesto.
* **Sección 10 (Referencias Bibliográficas):** Lista las obras académicas que han influenciado el desarrollo del modelo.

### 2. Fundamentos Conceptuales: Bases Psicológicas y Filosóficas

*(Esta sección establece el marco teórico y la justificación psicológica que subyace a la arquitectura formal del Modelo de Perceptemas. Cada decisión de diseño se fundamenta en su capacidad para modelar fenómenos observados de la mente y el comportamiento).*

#### 2.1 El Perceptema Modular con Significación Distribuida

El concepto central del modelo es el **Perceptema ($P_{i}$)**, concebido como la unidad fundamental de la memoria experiencial. El nombre "Perceptema" surge a partir de la analogía con términos como "fonema" (la unidad mínima del sonido) o "morfema" (la unidad mínima del significado). La idea de un "Perceptema" sugiere, en una línea similar, la existencia de un homólogo para la **experiencia perceptual**. A diferencia de una simple entrada en una base de datos, un Perceptema no es un dato pasivo, sino una estructura computacional activa que encapsula una experiencia significativa en toda su complejidad. Para modelar esta complejidad de forma plausible, su diseño es explícitamente **modular** y su valoración afectiva es **distribuida**.

La justificación para una **estructura perceptual modular ($\mathbf{P}_{i}$)** se basa en la evidencia neurocientífica de la **especialización sensorial cortical**. El cerebro humano no procesa la información visual, auditiva y táctil en una única área homogénea; posee cortezas dedicadas para cada modalidad que extraen características específicas (cf. Felleman & Van Essen, 1991). Inspirado en esto, el modelo no almacena una "foto" monolítica de un evento, sino un conjunto de prototipos perceptuales, $\mathbf{P}_{i}=\{\vec{p}_{i,vis},\vec{p}_{i,aud},...\}$. Esta arquitectura permite que una memoria retenga la riqueza y especificidad de cada canal sensorial de la experiencia original, lo cual es fundamental para el reconocimiento de patrones finos y para los mecanismos de atención selectiva que operan sobre modalidades específicas.

La innovación clave es extender esta granularidad al dominio afectivo, postulando **significaciones intrínsecas también modulares ($\mathbf{S}_{i}=\{\vec{s}_{i,mod}\}$)**. La justificación para esta significación distribuida es profundamente psicológica: nos permite modelar la **ambivalencia afectiva intra-memoria**. Es un hecho común de la experiencia humana tener sentimientos contradictorios sobre diferentes aspectos de un mismo evento. Por ejemplo, en el recuerdo de una montaña rusa, el módulo visual puede tener una significación positiva (vistas emocionantes), mientras que el módulo interoceptivo puede tener una significación fuertemente negativa (sensación de vértigo y náuseas). Al asignar un vector de significación $\vec{s}_{i,mod}$ a cada módulo perceptual, el modelo puede capturar esta complejidad sin promediar o anular las valoraciones contradictorias, lo que resulta en una representación de la memoria mucho más rica y psicológicamente realista.

A pesar de esta granularidad interna, se mantiene la **integración funcional** del Perceptema como una unidad coherente. Las **tendencias conductuales ($\mathbf{C}_{i}$)** y el **peso de la memoria ($w_{i}$)** se asocian al Perceptema como un todo. Esto es crucial porque, aunque percibimos y valoramos de forma modular, nuestras respuestas conductuales aprendidas y la accesibilidad general de un recuerdo se refieren a la experiencia integrada. La decisión de "volver a subir a la montaña rusa" no se basa solo en la valoración del módulo visual, sino en la evaluación de la experiencia completa, representada por el Perceptema $P_{i}$ en su conjunto. Esta dualidad entre granularidad interna e integración funcional es uno de los pilares del diseño del modelo.

#### 2.2 Significación Afectiva, Construcción de Sentido y la Naturaleza de la Emocionalidad

El Modelo de Perceptemas se aleja de las teorías clásicas que ven las emociones como entidades discretas y pre-programadas ("ira", "tristeza", "alegría"). En su lugar, adopta una visión **dimensional y constructivista**, alineada con influyentes teorías contemporáneas de la psicología y la neurociencia del afecto (cf. Russell, 1980; Barrett, 2017).

En este marco, la experiencia emocional no es una "cosa" que se activa, sino un **estado que se construye activamente** en cada ciclo del sistema. La pieza central de este proceso es la **Significación Global (S)**. Este no es un simple valor o etiqueta, sino un vector en un espacio multidimensional ($\mathcal{S}$), cuyas dimensiones representan los ejes fundamentales de la experiencia subjetiva (ej: Valencia, Arousal, Control/Amenaza).

El modelo postula que este estado S emerge dinámicamente de la integración de las significaciones modulares $(\vec{s}_{i,mod})$ de toda la constelación de Perceptemas que se encuentran activos ($\vec{a}_{final}$) en un momento dado. La fórmula [Ec. 4.5c] describe este proceso como un promedio ponderado, donde la contribución de cada componente afectivo de cada memoria es modulada por el nivel de activación de esa memoria y la atención que se le prestó a esa modalidad sensorial. Así, el "sentir" global es una síntesis compleja de todas las valoraciones relevantes del pasado, aplicadas al contexto presente.

Funcionalmente, este vector S actúa como un **marcador somático computacional** (cf. Damasio, 1994). Es una señal interna, rica en información, que resume de forma holística la relevancia y el valor de la situación actual para el agente. No es un mero epifenómeno, sino que cumple roles cruciales:
1.  **Informa:** Proporciona una evaluación rápida y de alto nivel sobre si la situación es buena/mala, amenazante/segura, etc.
2.  **Motiva:** Influye directamente en la toma de decisiones al ser un componente clave en el cálculo de la Utilidad (U) [Ec. 4.6c].
3.  **Guía el Aprendizaje:** La discrepancia entre estados de significación sucesivos $(\delta_{S}=S'-S)$ es una de las principales señales de error que impulsan la plasticidad de la red.

Finalmente, esta arquitectura permite distinguir formalmente entre el **estado interno sentido (S)** y la **conducta expresiva externa ($C_{expresiva}$)**. La expresión de una emoción (una sonrisa, un ceño fruncido, un grito) es una acción motora seleccionada como cualquier otra, cuyo valor $(V(C_{expresiva}|P_{i}))$ se aprende y está fuertemente influenciado por las normas sociales y culturales (a través del aprendizaje vicario). Esto explica la capacidad de **regulación emocional**: un agente puede estar en un estado S de intensa ira pero inhibir la acción de gritar si ha aprendido que es socialmente inadecuado en ese contexto.

#### 2.3 Motivación Intrínseca y Orientación Vital (FUP/FUN y ESFU)

Para explicar la complejidad y persistencia de la conducta humana y animal, un sistema de aprendizaje basado únicamente en recompensas externas es insuficiente. Los agentes inteligentes exhiben curiosidad, buscan el dominio de habilidades sin un beneficio inmediato y persiguen metas a largo plazo que a menudo implican sacrificios en el presente. Para dar cuenta de esta autonomía, el Modelo de Perceptemas postula un sistema de **motivación intrínseca** que actúa como una brújula interna, orientando al agente más allá del placer o el dolor momentáneos.

Este sistema se fundamenta en dos conceptos primarios y abstractos: el **Fin Último Positivo (FUP)** y el **Fin Último Negativo (FUN)**.
* **FUP (Fin Último Positivo):** Representa la dirección abstracta hacia estados que promueven la supervivencia, la integridad, el crecimiento, la coherencia y el florecimiento del agente. Psicológicamente, se inspira en las necesidades básicas de autodeterminación de competencia, autonomía y relación (cf. Deci & Ryan, 2000) y en la función del Sistema de Aproximación Conductual (BAS) (cf. Gray & McNaughton, 2000).
* **FUN (Fin Último Negativo):** Representa la dirección abstracta hacia estados que implican amenaza, daño, desintegración o la frustración de las necesidades fundamentales del agente. Corresponde funcionalmente a los estados que activan el Sistema de Inhibición Conductual (BIS) o el de Lucha-Huida.

La **Escala de Significación del Fin Último (ESFU)** es la métrica computacional que cuantifica la alineación de cualquier memoria ($P_{i}$) o estado actual (S) con esta brújula vital. La función $f_{esfu}$ [Ec. 4.2b] traduce el complejo vector de significación $\vec{s}_{i,global}$ (la valoración afectiva integrada de una memoria) en un único valor escalar en el rango de -1 (máxima alineación con FUN) a +1 (máxima alineación con FUP).

Es crucial entender que esta escala se **aprende y calibra experiencialmente**. No es innata. Las experiencias se asocian con resultados que promueven FUP o FUN, y esta asociación se codifica en sus significaciones modulares ($\mathbf{S}_{i}$), las cuales, al ser integradas, determinan su puntuación ESFU. De esta manera, la ESFU se convierte en la representación formal del **sistema de valores personal y dinámico** del agente.

Podemos visualizar la estructura motivacional de la red X usando la metáfora de los "árboles FUP/FUN". El origen de la existencia del agente es un "punto cero" motivacional. Las experiencias con un fuerte componente FUP se ramifican hacia "arriba", formando un árbol de crecimiento y bienestar. Las experiencias con un fuerte componente FUN se ramifican hacia "abajo", formando un árbol de amenaza y evitación. Un Perceptema nuevo y neutro se "ubica" en este mapa cerca del origen, y a través del aprendizaje asociativo con otras experiencias, encontrará su lugar en una de las ramas de estos dos árboles, adquiriendo su relevancia motivacional fundamental. Esta relevancia, cuantificada por $|ESFU(P_{i})|$, es un factor clave que modula la atención y la activación de la memoria.

#### 2.4 Entendimiento, Predicción y Cognición Avanzada

Esta sección detalla los fundamentos de los procesos cognitivos de orden superior en el modelo, explicando cómo emergen de la arquitectura fundamental del Perceptema y su dinámica.

* **Entendimiento como Igualación Perceptémica:** El modelo define el entendimiento no como la recuperación de una definición estática, sino como un proceso dinámico de **Igualación Perceptémica**. Este proceso comienza con un "matching activo" entre el estímulo sensorial actual ($\mathbf{E}$) y los prototipos de la red ($\mathbf{P}_i$), modulado por la atención. Sin embargo, la comprensión profunda emerge en el paso siguiente: la **simulación asociativa**. La activación inicial se propaga por la red $\mathbf{A}$, evocando un "fondo" de Perceptemas contextual y semánticamente relacionados. El patrón de activación final ($\vec{a}_{final}$) y la Significación emergente (S) constituyen el estado de entendimiento del agente: una interpretación del presente que está intrínsecamente situada en el contexto de su experiencia pasada relevante.

* **Predicción como Proceso Asociativo Emergente:** La capacidad de anticipar el futuro es crucial para la conducta proactiva. En el MP, la predicción no es calculada por un módulo separado, sino que es una **propiedad emergente de la propia red asociativa**. Habiendo aprendido las secuencias de eventos a través del refuerzo de las conexiones $\mathbf{A}$, la red puede anticipar el estado futuro más probable. El mecanismo funciona como una **activación latente o "inconsciente"**: a partir del estado actual ($\vec{a}_{final}$) y una acción candidata ($C_{k}$), el sistema realiza un único paso de propagación para evocar el patrón de activación consecuente más probable ($\vec{a}'_{pred,k}$), del cual emerge el estado predicho ($S'_{pred,k}$). Esta predicción rápida es la base de la "intuición" o "corazonada" que informa a la función de Utilidad.

* **Disonancia Perceptémica como Motor de Aprendizaje:** La **Disonancia Perceptémica ($\delta_{P}$)** es el mecanismo que surge de esta capacidad predictiva. Ocurre cuando hay una discrepancia significativa entre la percepción sensorial esperada y la que realmente se percibe tras una acción. Esta señal de error no es global, sino modular, permitiendo al agente identificar el "estímulo culpable" de la sorpresa y dirigir el aprendizaje afectivo ($\Delta\vec{s}_{i,mod}$) de forma precisa hacia el componente de la memoria que resultó ser incorrecto.

* **Resolución de Problemas y Creatividad como Lógica de Abstracción Recursiva:** El Modo Deliberativo eleva la simulación asociativa a un proceso controlado que es el motor de la cognición de orden superior. La creatividad, en este marco, no es un proceso aleatorio, sino un **mecanismo de "fitting" lógico altamente estructurado**. Su funcionamiento se basa en la **abstracción**: la capacidad del agente para identificar una propiedad esencial en un Perceptema (ej: la "esfericidad" de $P_{sombrero}$) y ascender a un Perceptema de Categoría superior ($P_{esfericidad}$). Desde esta "cúspide" conceptual, el agente puede "mirar hacia abajo" para identificar otros miembros de esa categoría (ej: $P_{pelota}$) que no estaban directamente asociados al problema original. El acto creativo ocurre al transferir una propiedad o tendencia conductual de un miembro análogo de la categoría al problema actual. Este proceso es un **"pimponeo" recursivo**, donde el agente puede saltar de un elemento a otro dentro de una categoría, o incluso saltar de un elemento a una nueva categoría a la que también pertenece (ej: de $P_{pelota}$ a la categoría $P_{juguete}$), abriendo así nuevas e inesperadas vías de solución. Este proceso de "darse cuenta" de las categorías que se exploran es un acto metacognitivo que guía la búsqueda heurística hacia un "insight", que se formaliza como la creación de una nueva asociación ($\Delta A_{ij}$) de alto valor FUP.

#### 2.5 Representación de Similitud y "Parecencia"

La capacidad de percibir similitudes o "parecencia" entre una experiencia nueva y las pasadas es una de las funciones más fundamentales de la cognición. Es la base del reconocimiento, la generalización, la categorización y el pensamiento analógico. El Modelo de Perceptemas formaliza este fenómeno a través de dos mecanismos distintos pero interconectados: la parecencia perceptual modular y la parecencia asociativa intermodal.

* **Parecencia Perceptual Modular ($sim_{i,mod}$)**
    Este es el nivel más básico de similitud, un proceso de matching sensorial directo. Cuando el agente percibe un estímulo actual (E), compara cada uno de sus componentes modulares ($E_{mod}$) con los prototipos correspondientes ($\vec{p}_{i,mod}$) de todas las memorias almacenadas. Este proceso, formalizado en la Ec. 4.1, calcula un valor de similitud para cada canal sensorial de cada Perceptema. Funcionalmente, esta es la base del reconocimiento sensorial específico. Es el mecanismo que nos permite reconocer un rostro familiar en una multitud, el timbre de voz de un amigo por teléfono, o la textura de una tela conocida. Responde a la pregunta: "¿Este input sensorial se parece a la huella sensorial de aquella experiencia pasada?". El resultado de este matching, modulado por la atención, determina qué Perceptemas se activan inicialmente.

* **Parecencia Asociativa Intermodal:**
    Este es un tipo de similitud más profundo y conceptual. No se trata del parecido entre un estímulo y una memoria, sino de la relación aprendida entre dos o más memorias (Perceptemas) ya existentes en la red X. Esta parecencia es mediada por la fuerza de las conexiones asociativas ($A_{ij}$) entre los Perceptemas. Si la conexión $A_{ij}$ es fuerte, activar el Perceptema $P_{i}$ tenderá a co-activar el Perceptema $P_{j}$, haciéndolos parecer "mentalmente cercanos" o relacionados.
    La innovación clave en la arquitectura reside en la regla de aprendizaje para estas asociaciones ($\Delta A_{ij}$ [Ec. 4.14d]). La fuerza de una conexión ya no depende solo de la co-ocurrencia (aprendizaje Hebbiano), sino que también se refuerza explícitamente por la similitud de los componentes internos de los Perceptemas:
    1.  **Similitud Perceptual Modular:** Si dos Perceptemas distintos comparten características sensoriales similares en sus módulos (ej: ambos contienen un objeto de color rojo, $\vec{p}_{i,visual}\approx\vec{p}_{j,visual}$), su conexión se fortalecerá.
    2.  **Similitud Afectiva Modular:** De forma aún más potente, si dos experiencias distintas provocaron una reacción afectiva similar en un canal sensorial específico (ej: una pieza musical y un paisaje evocaron un sentimiento similar de "asombro", $\vec{s}_{i,visual}\approx\vec{s}_{j,visual}$), su conexión también se fortalecerá.
    Esta parecencia asociativa, enriquecida por la similitud interna (perceptual y afectiva), es la base computacional para el pensamiento relacional, la categorización y la analogía (cf. Hofstadter & Sander, 2013). Permite al agente agrupar experiencias no solo por su parecido superficial, sino por su estructura profunda o su "resonancia" emocional, una capacidad fundamental para la inteligencia abstracta.

#### 2.6 Lenguaje y Reglas: La Experiencia Codificada

El lenguaje es una de las capacidades cognitivas más complejas. El Modelo de Perceptemas no lo trata como un módulo de procesamiento simbólico aislado, sino como una **capacidad profundamente integrada y anclada (grounded) en la red experiencial del agente**. La comprensión y generación del lenguaje emergen de la misma dinámica de activación, significación y aprendizaje que el resto de la cognición, funcionando como la herramienta principal para la comunicación y la socialización.

* **Grounding Semántico (Anclaje del Significado):**
    El modelo aborda el problema del significado (semántica) a través del principio de **cognición anclada** (cf. Barsalou, 1999). Las palabras no son símbolos abstractos, sino que se representan como **Perceptemas de palabra ($P_{palabra}$)**. El "significado" de un $P_{palabra}$ no reside en una definición de diccionario, sino en la red de **asociaciones ($\mathbf{A}$)** que este ha formado con un vasto conjunto de Perceptemas de experiencia concretos.
    Crucialmente, estas asociaciones se establecen con los **componentes modulares** de dichas experiencias. Por ejemplo, el significado del $P_{palabra\_"tormenta"}$ está anclado en:
    * Las **firmas perceptuales ($\mathbf{P}_i$)** de experiencias pasadas con tormentas: el patrón visual de nubes oscuras ($\vec{p}_{vis}$), el sonido del trueno ($\vec{p}_{aud}$), la sensación de la lluvia fría ($\vec{p}_{tac}$).
    * Las **valoraciones afectivas ($\mathbf{S}_i$)** de esos componentes: el sentimiento de amenaza o sobrecogimiento asociado a la vista y al sonido ($\vec{s}_{vis}, \vec{s}_{aud}$), la incomodidad de la humedad ($\vec{s}_{tac}$).
    Cuando se procesa la palabra "tormenta", se activa $P_{tormenta}$ y la activación se propaga, evocando una simulación interna, multisensorial y afectiva, que constituye su significado subjetivo para el agente.

* **Pragmática Contextual:**
    La pragmática (el significado en contexto) emerge naturalmente de la dinámica de la red. La interpretación de una frase no depende solo de los $P_{palabra}$ que la componen. El contexto actual (el lugar, la persona con la que se habla, el tema de conversación previo) ya ha pre-activado un conjunto de Perceptemas contextuales. La propagación de la activación integra las señales de los $P_{palabra}$ con las de estos $P_{contexto}$. La **Significación Global (S)** resultante representa la interpretación del enunciado ya matizada por la pragmática. La frase "Qué día tan bonito" puede generar una S de sinceridad si el contexto es un día soleado, o una S de ironía si el contexto es un día de lluvia torrencial.

* **Manejo de Sintaxis y Reglas:**
    El modelo propone que las **Reglas ($P_{regla}$)**, incluidas las sintácticas, son **abstracciones de patrones funcionales**. Son aprendizajes sobre "cómo hacer las cosas" que nos permiten operar eficazmente en el mundo. Estas reglas se aprenden porque su seguimiento conduce a resultados que se alinean con el FUP (comunicación exitosa, aceptación social, predicciones correctas sobre la física). El modelo propone un sistema dual para su manejo:
    1.  **Sintaxis Emergente (Implícita):** Las regularidades gramaticales básicas y el orden de las palabras se aprenden de forma implícita a través del **aprendizaje asociativo ($\Delta A_{ij}$)**. Si la secuencia de categorías "[Artículo] -> [Sustantivo]" se experimenta con frecuencia y conduce a una comunicación funcional, se formará una fuerte conexión asociativa entre esos tipos de Perceptemas, creando un "hábito gramatical".
    2.  **Sintaxis Deliberativa (Explícita):** Para la generación y comprensión de estructuras gramaticales complejas, novedosas o que requieren una aplicación de reglas precisa, el modelo postula el uso del **Modo Deliberativo**. El agente aprende **Perceptemas de regla ($P_{regla}$)** abstractos a partir de la detección de patrones recurrentes. Luego, en el Modo Deliberativo, el Control Ejecutivo puede activar estos $P_{regla}$ para guiar activamente la construcción y validación de secuencias lingüísticas, representando una aplicación más consciente y esforzada del conocimiento gramatical.

#### 2.7 Aprendizaje Social y Jerarquía de la Experiencia

Una gran parte del conocimiento humano no se adquiere a través del arduo proceso de ensayo y error individual, sino a través de la observación de los demás. Este **aprendizaje vicario**, o por observación, es un mecanismo de una eficiencia extraordinaria, crucial para la supervivencia, la adaptación social y la transmisión de la cultura (cf. Bandura, 1977). El Modelo de Perceptemas integra esta capacidad como un pilar fundamental de su sistema de aprendizaje.

El núcleo del mecanismo es la capacidad del agente para actualizar sus propias tendencias conductuales ($V(C_{propia}|P_{i})$) al observar las consecuencias de las acciones de otro agente. Esto se formaliza en la regla de aprendizaje vicario [Ec. 4.16], que va más allá de una simple imitación al incorporar varios refinamientos psicológicamente plausibles:

1.  **Inferencia Empática del Resultado:** El agente observador no tiene acceso directo al "feedback" interno del agente observado. Debe **inferir el resultado ($R_{observado}$)** interpretando su conducta expresiva (expresiones faciales, tono de voz, lenguaje corporal) a través de sus propios Perceptemas emocionales. Es un proceso de empatía computacional donde el observador simula internamente el estado afectivo del otro para estimar si la consecuencia fue positiva (FUP) o negativa (FUN).

2.  **Modulación por Significación del Modelo:** No aprendemos igual de todo el mundo. La "vividness" o impacto del aprendizaje vicario es **modulado por la significación** que el agente observado tiene para el observador. La tasa de aprendizaje vicario ($\eta'_{V}$) se amplifica si el agente observado es una figura importante (un padre, un mentor, un ser querido), lo cual se formaliza como un Perceptema $P_{agente\_observado}$ con un alto valor $|ESFU|$. Aprendemos más intensamente de aquellos que nos importan.

3.  **Jerarquía de la Experiencia:** El modelo formaliza la intuición de que no todas las formas de experiencia tienen el mismo peso en el aprendizaje. Se postula una jerarquía de impacto mediante un **factor de realidad ($\lambda$)**:
    * **Experiencia Directa ($\lambda_{real}=1.0$):** Lo que vivimos en carne propia tiene el impacto más profundo y directo en la reconfiguración de nuestra red X.
    * **Experiencia Vicaria ($\lambda_{vicario}\approx0.5$):** Observar a otros es muy poderoso, pero su impacto es atenuado en comparación con la experiencia directa.
    * **Experiencia Simulada ($\lambda_{simulado}\approx0.1$):** Lo que imaginamos o simulamos en el Modo Deliberativo tiene el menor peso, permitiéndonos explorar ideas sin que reescriban drásticamente nuestras convicciones, a menos que se refuercen repetidamente.

Estos refinamientos permiten que el aprendizaje social en el modelo sea un proceso rico y matizado, crucial para la adquisición eficiente de las complejas normas y conductas que definen una cultura.

#### 2.8 Auto-Referencia, Autoconcepto, Autoestima y Meta-Emoción

Una de las capacidades más profundas de la mente humana es la auto-referencia: la habilidad de pensarse a sí misma como un objeto en el mundo, de tener una identidad y de evaluarse. El Modelo de Perceptemas propone que el "self" o el "yo" no es una entidad preexistente o un homúnculo central, sino una **estructura compleja y dinámica que emerge y se aprende** a través de los mismos mecanismos que el resto del conocimiento.

* **Autoconcepto ($X_{self}$):**
    El autoconcepto, la respuesta a la pregunta "¿quién soy?", se modela como una **sub-red funcional y dinámica ($X_{self}$)** dentro de la red de memoria global X. Esta sub-red está organizada alrededor de un conjunto de **Perceptemas del Self ($P_{self}$)** que son nodos que representan aspectos de la identidad del agente. Al igual que otros Perceptemas, los $P_{self}$ tienen una estructura modular interna ($\mathbf{P}_{self,mod}, \mathbf{S}_{self,mod}$) que ancla el self en la experiencia:
    * **Esquema Corporal:** A través de los módulos interoceptivo y propioceptivo, el agente construye una representación de su cuerpo, su forma y sus sensaciones internas.
    * **Memoria Autobiográfica:** Los $P_{self}$ actúan como hubs fuertemente conectados a secuencias de Perceptemas de eventos que son cruciales para la narrativa personal del agente.
    * **Roles y Rasgos:** Se forman Perceptemas abstractos que representan los roles sociales ("soy padre", "soy profesional") y los rasgos de personalidad atribuidos ("soy generoso", "soy introvertido").
    * **Valoración Social Internalizada:** Un componente crítico. El agente forma $P_{self}$ que representan cómo cree que es percibido y valorado por otros agentes significativos, basándose en el feedback social recibido (directo o vicario).

* **Autoestima:**
    La autoestima, la valoración afectiva del propio yo, no es un valor fijo, sino el **resultado emergente y dinámico** de la actividad en la sub-red $X_{self}$. Formalmente, se corresponde con la **significación global integrada ($\vec{s}_{self,global}$)** que resulta cuando los $P_{self}$ nucleares están activos. La dimensión de Valencia de este vector es una medida directa del nivel de autoestima en un momento dado. Crucialmente, la autoestima se **actualiza continuamente** a través de la regla de aprendizaje para las significaciones modulares ($\Delta\vec{s}_{self,mod}$ [Ec. 4.10c]), aplicada a los módulos de los $P_{self}$. Esta actualización es impulsada por dos fuentes principales:
    1.  **Logros y Competencia:** Los resultados de las acciones auto-atribuidas que llevan a un progreso hacia el FUP (éxito, dominio) refuerzan la valencia positiva de $\vec{s}_{self}$. Los fracasos la debilitan.
    2.  **Feedback Social:** Las reacciones de los demás (aceptación, rechazo, elogio, crítica) son procesadas y, a través del error afectivo $\delta_{S}$, modifican directamente la valoración de los $P_{self}$. Esto se alinea con la **Teoría del Sociómetro** (cf. Leary & Baumeister, 2000), que postula que la autoestima funciona como un monitor de nuestro estatus y aceptación social.

* **Meta-Emoción y Conciencia Emocional:**
    La conciencia emocional, el "saber que sentimos", se fundamenta en la capacidad del modelo para la auto-referencia afectiva. El estado de Significación Global (S), fuertemente anclado en la **interocepción** (las sensaciones corporales de la emoción), puede ser tratado por el sistema como un input interno ($E_{interno}$). A través de un proceso de aprendizaje de orden superior (clustering sobre el historial de estados S), el agente forma **Perceptemas de Meta-Emoción ($P_{meta-emotion}$)**. Estos son conceptos sobre sus propios patrones de sentir (ej: $P_{\text{"ansiedad pre-examen"}}$). La activación de un $P_{meta-emotion}$ por el estado S actual es el correlato funcional de la **conciencia y categorización de la propia emoción**. La significación de este $P_{meta-emotion}$ ($\vec{s}_{meta}$) representa el sentimiento de segundo orden, es decir, cómo se siente el agente acerca de tener esa emoción.

#### 2.9 Plasticidad Estructural y el Ciclo de Vida de la Memoria

El aprendizaje adaptativo, como se describe en el MP, no se limita a la modificación de los parámetros de las estructuras de memoria existentes (aprendizaje paramétrico). Una mente verdaderamente plástica y eficiente también debe poder alterar su propia estructura, creando nuevas representaciones para experiencias novedosas y eliminando las que se han vuelto irrelevantes. El modelo formaliza esto a través de la **plasticidad estructural**, que define el ciclo de vida completo de un Perceptema: su nacimiento y su eventual olvido.

* **Creación de Nuevos Perceptemas (Aprendizaje de Novedad):**
    Cuando un agente se enfrenta a un estímulo o situación radicalmente nueva, para la cual no existe una memoria preexistente que ofrezca una buena correspondencia, no es eficiente simplemente forzar la modificación de una memoria lejanamente similar. Psicológicamente, esto corresponde a formar un recuerdo de un evento único o aprender un concepto completamente nuevo.
    El modelo maneja esto mediante un mecanismo de detección de novedad. Después de la Etapa 1 del ciclo, si la similitud global atendida ($sim_{i,global}$) para el Perceptema más parecido no alcanza un **umbral de novedad ($\theta_{novedad}$)**, el sistema interpreta la experiencia como suficientemente nueva para merecer su propia representación.
    En este caso, se crea un nuevo Perceptema, $P_{nuevo}$. Este nace como un Perceptema "cero" o "neutro":
    * Sus prototipos modulares ($\mathbf{P}_{nuevo}$) se inicializan a partir del estímulo actual ($\mathbf{E}$).
    * Sus significaciones modulares ($\mathbf{S}_{nuevo}$) se inicializan a partir del estado de Significación (S) que esa novedad provocó.
    * Su peso ($w_{nuevo}$) se inicializa a un valor bajo pero no nulo.
    Inicialmente, tiene pocas o ninguna conexión asociativa ($\mathbf{A}$) con el resto de la red. Este Perceptema nuevo y aislado solo adquiere su pleno significado y se integra en la red X a través de experiencias futuras, a medida que el aprendizaje asociativo ($\Delta A_{ij}$) forja conexiones entre él y otros nodos de la red.

* **Eliminación de Perceptemas (Olvido Estructural por Desuso):**
    El olvido no es un fallo del sistema, sino una característica adaptativa crucial que previene la saturación de recursos y mantiene la eficiencia de la recuperación de memoria. En el modelo, el olvido estructural se basa en un principio de "usa lo que importa, o piérdelo".
    La fuerza o accesibilidad de cada memoria ($w_{i}$) se modula continuamente por la regla de ajuste de peso motivado [Ec. 4.13b]. Esta regla estipula que el peso aumenta con el uso ($a_{final,i}$) y la relevancia motivacional ($|ESFU(P_{i})|$), pero también decae lentamente con el tiempo o el desuso (vía el término $-\eta_{w_{decay}}\cdot w_{i}$).
    Los Perceptemas que no se activan durante largos períodos —porque no se perciben estímulos similares o porque no son motivacionalmente relevantes para ser evocados en el pensamiento deliberativo— verán su peso $w_{i}$ disminuir gradualmente. Psicológicamente, esto corresponde a un recuerdo que se va "desvaneciendo" o volviéndose "más oculto" para la conciencia.
    El modelo postula un **umbral de olvido ($\theta_{olvido}$)**. Si el peso $w_{i}$ de un Perceptema cae por debajo de este umbral, el sistema lo considera irrelevante y lo "poda". La eliminación del Perceptema $P_{i}$ y de todas sus conexiones asociativas entrantes y salientes ($A_{i*},A_{*i}$) se lleva a cabo, liberando recursos computacionales.

Estos dos mecanismos de creación y poda dotan a la red X de la capacidad de crecer, auto-organizarse y optimizarse a lo largo de la vida del agente, asegurando que la estructura de su memoria refleje dinámicamente su historia de interacciones significativas con el mundo.

### 3. Funcionamiento Psicológico del Modelo: Una Guía Integrada

*(Esta sección describe el flujo operativo del MP desde una perspectiva funcional y psicológica, utilizando analogías y conceptos familiares para ilustrar la dinámica computacional detallada en la Sección 4. Es una guía narrativa de cómo "piensa" y "siente" un agente basado en Perceptemas).*

#### 3.1 El Flujo de la Experiencia: De la Percepción Modular Atendida al Significado Matizado

Toda experiencia comienza con la percepción, nuestra ventana al mundo y a nosotros mismos. El Modelo de Perceptemas reconoce que esta ventana no es un panel único, sino un conjunto de ventanas especializadas: nuestros sentidos. La información entra como un flujo multisensorial, representado por el **Estímulo Modular ($\mathbf{E}$)**, donde cada componente ($E_{mod}$) trae consigo las características específicas de una modalidad (visual, auditivo, táctil, interoceptivo, etc.). Es la "materia prima" perceptual del instante presente.

Inmediatamente, esta rica entrada sensorial resuena con nuestra vasta red de experiencias pasadas (X), compuesta por Perceptemas ($P_{i}$). El sistema busca identificar qué experiencias pasadas se asemejan a la situación actual. Este reconocimiento inicial ocurre a nivel modular: se calcula la similitud ($sim_{i,mod}$) entre el input actual $E_{mod}$ y el prototipo almacenado $\vec{p}_{i,mod}$ para cada modalidad dentro de cada Perceptema $P_{i}$. Este primer paso es un "eco" masivo y paralelo del presente en el pasado.

Sin embargo, la mente no procesa todo por igual. Aquí interviene la **atención intramodal selectiva ($W_{att,i,mod}$)**, que actúa como un "foco de linterna" interno que se dirige dinámicamente para iluminar lo que es importante. ¿Qué atrae este foco?

1.  **Saliencia Sensorial (Bottom-up):** La intensidad de la señal sensorial ($I(E_{mod})$) —un claxon fuerte, una luz brillante— captura la atención de forma automática.
2.  **Relevancia Aprendida (Top-down):** Más crucialmente, el foco es dirigido por nuestras metas y emociones aprendidas. Si una memoria candidata a ser evocada ($P_{i}$) es muy relevante para nuestras metas vitales (alto $|ESFU(P_{i})|$) o si un módulo sensorial específico de esa memoria tiene una carga emocional intrínseca muy fuerte ($I_{s}(\vec{s}_{i,mod})$), la atención se intensifica en esa modalidad. La mente prioriza lo que es físicamente saliente y, sobre todo, lo que es emocional o motivacionalmente relevante.

El sistema integra entonces estas similitudes modulares ponderadas por la atención para obtener una **similitud global atendida ($sim_{i,global}$)**. Este valor, que representa el "grado de encaje relevante", junto con la fuerza o accesibilidad general de la memoria ($w_{i}$), determina la **activación base ($a_{i}^{(0)}$)** de cada Perceptema. Solo las memorias que son suficientemente parecidas (en los aspectos atendidos) y suficientemente fuertes se "despiertan" inicialmente, formando la primera capa de nuestra interpretación del momento.

#### 3.2 El Tejido del Pensamiento: Evocación del Fondo Asociativo

La activación inicial de los Perceptemas más relevantes ($\vec{a}^{(0)}$) es solo la chispa que enciende el motor del pensamiento. La mente humana no se limita a reconocer un objeto o situación; inmediatamente lo sitúa en un contexto, evoca memorias relacionadas y teje una red de significados. Este proceso, análogo al flujo de la conciencia o al "tren de pensamiento", es modelado en el MP a través de la **propagación de la activación** por la red asociativa.

El patrón de activación inicial no es estático. Apenas se forma, comienza a propagarse como una onda a través de las **conexiones asociativas ($\mathbf{A}$)** que enlazan los Perceptemas en la red X, siguiendo la dinámica formalizada en la Ec. 4.4. Los Perceptemas inicialmente activados por la percepción de la "forma" (lo que está directamente presente en el estímulo) comienzan a "despertar" a sus vecinos, los Perceptemas que representan el "fondo" contextual.

Es crucial entender la naturaleza de estas conexiones $A_{ij}$. En el MP, no solo reflejan que dos experiencias ocurrieron juntas en el tiempo (aprendizaje Hebbiano). Su fuerza también se aprende y se modula por la **similitud interna (perceptual y afectiva)** entre los Perceptemas, tal como se detalla en la Ec. 4.14d. Esto significa que el pensamiento puede fluir por caminos sorprendentemente sofisticados:
* Una experiencia puede evocar otra no porque ocurrieran en el mismo lugar, sino porque ambas compartían un componente visual similar (ej: el mismo tono de azul).
* Un recuerdo puede conectar con otro, aparentemente no relacionado, porque ambos generaron la misma sensación de calma interoceptiva o porque su componente auditivo compartía una resonancia afectiva similar.

Esta **propagación asociativa intermodal y afectiva** es lo que permite que una simple percepción sensorial desencadene una cascada de recuerdos, ideas y sentimientos, construyendo una interpretación rica y profundamente personal. El proceso continúa hasta que la activación en la red se estabiliza en un patrón coherente, el **vector de activación final ($\vec{a}_{final}$)**. Este patrón ya no solo representa la percepción inicial, sino la interpretación completa y contextualizada de la situación, el contenido total que está "en foco" en la mente del agente.

#### 3.3 El Corazón del Sentir: La Significación Emergente (S) de Componentes

Una vez que la red ha "resonado" y alcanzado un estado de activación estable ($\vec{a}_{final}$), la mente ha completado su interpretación contextual de la situación. Pero, ¿cómo se traduce este patrón de activación neuronal distribuido en la experiencia unificada y subjetiva del "sentir"? Esta etapa describe la emergencia del estado afectivo-cognitivo consciente del agente, la **Significación Global (S)**.

El Modelo de los Perceptemas propone que este estado S se construye dinámicamente, no se recupera de un solo lugar. Es una síntesis o composición compleja de todas las valoraciones afectivas contenidas en las memorias que se han activado. El proceso, formalizado en la Ec. 4.5c, es una integración ponderada de las significaciones modulares ($\vec{s}_{i,mod}$) de todos los Perceptemas activos.

Este proceso de ponderación ocurre en dos niveles:
1.  **Ponderación por Activación del Perceptema ($a_{final,i}$):** Las memorias que son más centrales o relevantes para la situación actual (las más activas en $\vec{a}_{final}$) tienen una mayor influencia en la configuración del sentimiento global.
2.  **Ponderación por Atención Modular ($W_{att,i,mod}$):** Dentro de cada memoria activa, los componentes sensoriales que recibieron más atención durante la percepción inicial tienen un mayor peso en la contribución afectiva de esa memoria.

Es crucial destacar que la intensidad del sentimiento global está modulada por la parecencia (similitud) a través de la activación. Si un recuerdo solo se parece vagamente a la situación actual, se activará débilmente ($a_{final,i}$ bajo), y por lo tanto, su carga emocional (positiva o negativa) contribuirá solo mínimamente al estado S general. Un vago recordatorio de algo triste nos apena menos que revivirlo con claridad porque su Perceptema se activa con menos fuerza.

La consecuencia más importante de este mecanismo de integración modular es la capacidad del modelo para generar **estados afectivos mixtos o ambivalentes**. Dado que S es una mezcla de múltiples $\vec{s}_{i,mod}$ (algunos positivos, otros negativos, de alto o bajo arousal), el estado resultante puede ser increíblemente rico y matizado, reflejando fielmente la complejidad de la experiencia emocional humana (ej: sentir simultáneamente la alegría y la tristeza de una despedida nostálgica).

#### 3.4 La Brújula Interna: Motivación por Fines Últimos (FUP/FUN y ESFU)

Una vez que el agente ha construido un estado de sentir (S), ¿qué le impulsa a actuar? El Modelo de Perceptemas argumenta que la conducta no es solo una reacción al placer o dolor inmediato. Está guiada por un sistema de **motivación intrínseca** más profundo, una "brújula" interna que orienta al agente hacia metas vitales a largo plazo.

Este sistema se define por dos polos abstractos y fundamentales:
* **FUP (Fin Último Positivo):** Representa la dirección general hacia estados de florecimiento, bienestar, seguridad, coherencia, crecimiento y realización.
* **FUN (Fin Último Negativo):** Representa la dirección opuesta, hacia estados de amenaza, sufrimiento, desintegración y daño.

Para visualizar esta estructura motivacional, podemos usar la metáfora de los "árboles FUP/FUN". La existencia del agente comienza en un "punto cero" o tronco común. A partir de ahí, las experiencias que se alinean con el bienestar se ramifican hacia arriba, formando un frondoso árbol FUP. Aquellas experiencias asociadas al daño se ramifican hacia abajo, formando un árbol FUN. Cada memoria y concepto en la red X encuentra su lugar en una de estas ramas.

La **Escala de Significación del Fin Último (ESFU)** es el mecanismo computacional que mide la posición de cualquier estado o memoria en este mapa. La función $f_{esfu}$ [Ec. 4.2b] toma la valoración afectiva de una experiencia ($\vec{s}_{i,global}$) o de un estado actual (S) y la traduce en un único valor escalar entre -1 (máxima alineación con FUN) y +1 (máxima alineación con FUP).

Este valor ESFU cuantifica la **relevancia motivacional fundamental** de una experiencia. Un evento con un alto $|ESFU|$ es uno que ha tenido un impacto profundo en la trayectoria del agente hacia el bienestar o el sufrimiento. Como vimos en la Etapa 1, esta relevancia es un factor crucial que dirige la atención, haciendo que las memorias vitalmente importantes (tanto las traumáticas como las extáticas) sean mucho más accesibles y salientes que las neutras. Esta escala es, en esencia, la formalización del sistema de valores personal y aprendido del agente.

#### 3.5 La Decisión Proactiva: Reaccionando al Estado Interno y Anticipando el Futuro

La selección de una Acción (C) en el Modelo de Perceptemas es una de sus funciones más sofisticadas. No es una simple reacción refleja al estímulo original, sino una **respuesta directa y considerada al estado interno completo ($S,\vec{a}_{final}$)** que ha emergido de la interpretación de la situación. Psicológicamente, esto modela cómo nuestras decisiones están mediadas por nuestros sentimientos, recuerdos y pensamientos actuales, no solo por el input sensorial bruto.

El núcleo de este proceso es el cálculo de una **Utilidad (U)** para cada acción posible en el repertorio del agente. La Utilidad, formalizada en la Ec. 4.6c, es una métrica que estima la "deseabilidad" de una acción, y lo hace integrando de forma inteligente dos "voces" internas que a menudo están en tensión: la voz del presente y la voz del futuro.

1.  **El Valor Inmediato (La Voz del Hábito y el Impulso):** Esta parte de la utilidad está influenciada por el estado actual S (a través de los Perceptemas que activa, $\vec{a}_{final}$) y por los hábitos aprendidos ($V(C|P_{i})$). Representa la sabiduría acumulada del aprendizaje por refuerzo pasado ("¿qué funcionó antes en situaciones como esta?") y la inclinación a actuar según el sentir del momento. Es el componente más rápido, eficiente y a veces impulsivo de la decisión.

2.  **El Valor Futuro Predicho (La Voz de la Estrategia y los Valores):** Esta parte dota al agente de proactividad y visión a largo plazo. El sistema utiliza su mecanismo de predicción asociativa emergente [Ec. 4.17] para simular internamente el estado futuro más probable ($S'$) al que cada acción candidata conduciría. Luego, evalúa este estado futuro predicho no por su placer inmediato, sino por su valor estratégico, utilizando la Función de Valor de Estado Meta ($V_{ESFU}$) [Ec. 4.18]. Esta función, que encarna la "sabiduría" aprendida del agente, estima si ese estado futuro es un buen peldaño en el camino hacia el Fin Último Positivo (FUP).

El agente **balancea** estas dos voces mediante el parámetro $\alpha$. Un $\alpha$ alto da más peso al valor inmediato (conducta más impulsiva), mientras que un $\alpha$ bajo da más peso al valor futuro meta (conducta más previsora y orientada a valores). Finalmente, la acción no se elige de forma determinista, sino **probabilísticamente** (vía Softmax, [Ec. 4.7]), lo que permite un comportamiento flexible que puede explotar la mejor opción o, a veces, explorar otras alternativas.

#### 3.6 Acción y Aprendizaje Modular, Asociativo, Afectivo y Motivacional

Una vez que el agente ha actuado (C) y ha percibido las consecuencias de su acción (el feedback $R_{ext}$ y el nuevo estado $S'$), se inicia la etapa más fundamental para la adaptación y el crecimiento: el **aprendizaje ($\Delta$)**. Psicológicamente, este es el proceso de "sacar lecciones" de la experiencia, un mecanismo que nos permite no cometer los mismos errores dos veces y refinar continuamente nuestro modelo del mundo y de nosotros mismos.

El aprendizaje en el MPv7.1 es impulsado por la "sorpresa", formalizada como **errores de predicción ($\delta$)**. El sistema compara lo que ocurrió con lo que esperaba que ocurriera en múltiples niveles:

1.  **Error Afectivo ($\delta_{S}$):** La diferencia entre el estado emocional resultante y el esperado. Es la señal para la re-evaluación afectiva.
2.  **Error de Valor ($\delta_{R}$):** La diferencia entre el valor total obtenido (que incluye la **Recompensa Intrínseca, $R_{intrinseco}$**, por el progreso en la brújula FUP/FUN) y el valor que se esperaba obtener. Es la señal para el aprendizaje de estrategias conductuales.
3.  **Error Perceptual o Disonancia Perceptémica ($\delta_{P}$):** La diferencia entre la percepción sensorial real y la esperada. Es la señal que identifica la fuente de la sorpresa, permitiendo un aprendizaje más dirigido.

Estos errores impulsan un proceso de aprendizaje holístico que modifica la red X de forma integral:

* **Aprendizaje Perceptual ($\Delta\vec{p}_{i,mod}$):** Se ajustan los prototipos sensoriales de las memorias activadas para que se parezcan más a la realidad percibida.
* **Aprendizaje Afectivo Modular ($\Delta\vec{s}_{i,mod}$):** Se re-evalúa el "color emocional" de los componentes de un recuerdo. Crucialmente, la **Disonancia Perceptémica ($\delta_{P}$)** guía este ajuste, enfocando el cambio en la significación del módulo sensorial que causó la mayor sorpresa. Aquí es donde la autoestima ($\vec{s}_{self}$) también puede cambiar.
* **Aprendizaje de Hábitos ($\Delta V(C|P_{i})$):** Se refuerzan o debilitan las tendencias a actuar de cierta manera en un contexto determinado, basándose en si la acción fue mejor o peor de lo esperado ($\delta_{R}$).
* **Aprendizaje de Relevancia Motivacional ($\Delta w_{i}$):** Se modifica la accesibilidad de las memorias, fortaleciendo más aquellas que son importantes para las metas fundamentales (alto $|ESFU|$).
* **Aprendizaje Asociativo ($\Delta A_{ij}$):** Se re-cablean las conexiones entre memorias, basándose en la co-activación reciente y en la similitud interna (perceptual y afectiva) entre ellas.

En esencia, este mecanismo modela la plasticidad continua de la mente, donde cada experiencia refina simultáneamente nuestra percepción del mundo, nuestros sentimientos sobre él, nuestras conexiones conceptuales, nuestros hábitos y la importancia que le damos a cada recuerdo.

#### 3.7 Aprendizaje Social: Aprendiendo de Otros

El aprendizaje no ocurre en un vacío social. Una de las vías de adaptación más eficientes y poderosas para los seres humanos es el **aprendizaje vicario**, es decir, aprender observando las experiencias de los demás. Este mecanismo, fundamental para la transmisión cultural, permite al agente adquirir conocimientos, habilidades y normas sociales sin necesidad de pasar por el costoso (y a veces peligroso) proceso de ensayo y error individual.

El Modelo de Perceptemas integra esta capacidad a través de un proceso refinado de inferencia y aprendizaje modulado [Ec. 4.16]. El funcionamiento psicológico es el siguiente:

1.  **Observación e Inferencia Empática:** El agente percibe la acción de otro y, crucialmente, infiere el resultado afectivo de esa acción ($R_{observado}$). Esta inferencia no es un cálculo frío, sino un proceso de "simulación empática": el agente interpreta la conducta expresiva del otro (sus gestos, su tono de voz) a través de sus propios Perceptemas emocionales para estimar si la experiencia fue positiva (FUP) o negativa (FUN) para esa persona.

2.  **Aprendizaje Modulado:** El impacto de esta observación en el propio aprendizaje no es uniforme. El modelo postula dos modulaciones clave:
    * **Significación del Modelo:** Aprendemos más de las personas que nos importan. La tasa de aprendizaje vicario ($\eta'_{V}$) se ve amplificada por la relevancia motivacional ($|ESFU|$) del Perceptema que representa a la persona observada. Las acciones de un mentor o un ser querido dejan una huella más profunda.
    * **Jerarquía de la Experiencia:** El modelo formaliza la intuición de que no todas las experiencias tienen el mismo peso. El aprendizaje se pondera por un factor de realidad ($\lambda$), donde la experiencia directa ($\lambda_{real}=1.0$) es siempre más potente que la observada ($\lambda_{vicario}\approx0.5$), y esta a su vez es más fuerte que la meramente imaginada en el Modo Deliberativo ($\lambda_{simulado}\approx0.1$).

3.  **Actualización Interna:** La información inferida y modulada se utiliza para actualizar las propias tendencias conductuales ($V(C_{propia}|P_{i})$) del observador y también para reforzar las asociaciones ($A_{ij}$) que forman los "guiones" o secuencias sociales aprendidas.

Este mecanismo explica cómo podemos aprender rápidamente qué comportamientos son apropiados o peligrosos en una cultura, simplemente viendo cómo los demás son recompensados o castigados, formando la base de la conformidad social y la adquisición de normas.

#### 3.8 Pensamiento Activo: La Danza entre Intuición y Razón

La mente, en el modelo, nunca está quieta. En todo momento, dos corrientes de pensamiento fluyen en paralelo. La primera es el **flujo reactivo**, asociativo y afectivo, que genera nuestras intuiciones y respuestas rápidas. La segunda es el **flujo deliberativo**, que analiza la estructura, la lógica y las reglas en segundo plano.

El pensamiento activo y la resolución de problemas no son un "modo" que se enciende, sino un **aumento en la intensidad del flujo deliberativo**. Cuando nos enfrentamos a una **necesidad** —sea esta una amenaza, una pregunta compleja, una meta ambiciosa o una emoción mixta que requiere ser entendida—, el Control Ejecutivo del agente asigna más recursos atencionales a este segundo flujo. La **concentración se intensifica en proporción directa a la intensidad de la necesidad**.

En este estado de alta concentración, el agente puede realizar la **exploración profunda y recursiva** que llamamos creatividad. Puede "ascender" de un Perceptema a una categoría abstracta, "mirar hacia abajo" para encontrar análogos, y luego "saltar" a otra categoría, en un "pimponeo" constante que abre nuevas posibilidades. La solución o el "insight" emerge cuando el agente encuentra un camino de pensamiento que resuelve la necesidad inicial, generando un estado de alta coherencia y alineación con el FUP, a menudo tras una **competencia interna entre la conclusión lógica y la afectivamente preferida**.

El resultado de este proceso no es necesariamente una única acción, sino a menudo dos conclusiones candidatas: una que es lógicamente coherente y otra que es afectivamente deseable. El acto final de la voluntad es la **meta-decisión** donde el agente sopesa estas dos opciones. El resultado puede ser:
* Una **Acción Deliberada ($C_{deliberada}$):** La acción final elegida tras esta evaluación de segundo orden.
* Un **Insight:** La creación de una nueva y valiosa asociación ($\Delta A_{ij}$) que reconcilia ambas vías.
* **Auto-comprensión:** Una re-evaluación de los Perceptemas del Self ($\Delta\vec{s}_{self,mod}$) que surge del conflicto entre lo que la lógica dicta y lo que se siente.

Este modo es, por tanto, el laboratorio mental del agente, la base de su capacidad para el razonamiento estratégico, la creatividad y la introspección.

#### 3.9 El Self Emergente y el Ciclo de Vida de la Memoria

Finalmente, el modelo aborda uno de los aspectos más profundos de la mente: el sentido del "yo" o self. Este no se concibe como una entidad fija o un "piloto" central, sino como una **estructura emergente y dinámica** que se construye y reconstruye continuamente a partir de la experiencia.

El **Autoconcepto ($X_{self}$)** se modela como una sub-red funcional dentro de la red global X. Está organizada en torno a un conjunto de Perceptemas del Self ($P_{self}$), que integran nuestra memoria autobiográfica, nuestro esquema corporal (anclado en la interocepción), nuestros roles sociales y la crucial valoración social internalizada (cómo creemos que nos ven los demás).

La **Autoestima** es, entonces, la valoración afectiva neta ($\vec{s}_{self,global}$) que emerge cuando esta sub-red del self está activa. No es un rasgo estático, sino un estado dinámico que se actualiza continuamente a través del aprendizaje ($\Delta\vec{s}_{self,mod}$), reforzándose positivamente con los logros que nos acercan al FUP y debilitándose con los fracasos o el feedback social negativo.

Crucialmente, esta red que da lugar al self está en un estado de flujo perpetuo, gracias a la **plasticidad estructural** del modelo. Esto define un ciclo de vida para cada memoria:

1.  **Nacimiento (Novedad):** Cuando una experiencia es suficientemente novedosa ($sim_{global}<\theta_{novedad}$), se crea un nuevo Perceptema "cero". Nace aislado y neutro, esperando adquirir significado a través de futuras conexiones.
2.  **Integración (Asociación):** A través del aprendizaje, este nuevo Perceptema se conecta con otros, integrándose en el tejido de la red X y encontrando su lugar en los "árboles" motivacionales de FUP o FUN.
3.  **Olvido (Desuso):** Los Perceptemas que no se activan o no son relevantes ven su peso ($w_{i}$) decaer gradualmente. Si cae por debajo de un umbral ($\theta_{olvido}$), la memoria se "poda" de la red, desvaneciéndose para dar lugar a nuevos aprendizajes.

Así, el self es una estructura emergente, un patrón coherente que se forma a partir de una red de memoria que está, ella misma, en un proceso constante de nacimiento, crecimiento y olvido, reflejando la naturaleza dinámica y adaptativa de la identidad humana a lo largo de la vida.

### 4. Especificación Formal del Modelo de Perceptemas

*(Esta sección presenta la arquitectura formal y la dinámica computacional del MP. Cada componente se define matemáticamente y se explica su función y justificación psicológica en profundidad para asegurar una comprensión completa).*

#### 4.1 Definiciones Fundamentales y Estructuras de Datos

A continuación, se definen los componentes esenciales que constituyen la arquitectura del agente, explicando el "porqué" de cada decisión de diseño.

* **Espacios Vectoriales:**
    El modelo opera sobre espacios matemáticos que permiten representar conceptos complejos como la percepción y la emoción.
    * **Espacio Perceptual Modular ($\mathcal{E}_{mod}=\mathbb{R}^{n_{mod}}$):** Para cada modalidad sensorial (mod) del conjunto de sentidos M (ej: visual, auditivo, interoceptivo), existe un espacio vectorial dedicado. Psicológicamente, esto refleja la especialización de las áreas corticales del cerebro. Un vector en $\mathcal{E}_{visual}$ podría tener $n_{vis}=2048$ dimensiones para codificar características visuales complejas (bordes, texturas, colores), mientras que un vector en $\mathcal{E}_{olfativo}$ podría tener menos dimensiones. Este enfoque modular permite una representación rica y específica de cada canal sensorial.
    * **Espacio de Significación ($\mathcal{S}=\mathbb{R}^{m}$):** Este es el "espacio de los sentimientos". Es un único mapa multidimensional (m dimensiones) donde residen todas las posibles valoraciones afectivo-evaluativas. Cada dimensión representa un eje fundamental de la experiencia subjetiva, como la Valencia (placer-displacer), el Arousal (activación-calma) y el Control/Amenaza. Un estado emocional no es una etiqueta, sino un punto (un vector) en este espacio, permitiendo matices y emociones complejas (ej: nostalgia como una mezcla de Valencia positiva y Arousal bajo).
    * **Espacio de Activación ($[0,1]^{N}$):** Es un vector de N dimensiones, donde N es el número total de Perceptemas en la memoria. Cada componente de este vector indica el nivel de activación (entre 0 para inactivo y 1 para máximo) de un Perceptema específico, representando el "contenido de la conciencia de trabajo" en un momento dado.

* **Conjuntos:**
    * **Conjunto de Acciones ($\mathcal{A}_{ctions}=\{C_{1},...,C_{L}\}$):** Define el repertorio completo de L conductas discretas que el agente puede ejecutar. Estas acciones no son solo motoras (ej: "caminar", "agarrar"), sino que también pueden ser comunicativas ("hablar", "sonreír") o internas (como las usadas en el Modo Deliberativo).
    * **Conjunto de Perceptemas ($X=\{P_{1},...,P_{N}\}$):** Es la colección completa de todas las unidades de memoria experiencial del agente. La red X, que incluye estos nodos $P_{i}$ y sus conexiones A, constituye la totalidad del conocimiento, la identidad y la memoria a largo plazo del agente.

* **Estímulo Modular ($\mathbf{E}$):**
    Representado como $\mathbf{E}=\{E_{mod}\}$. Es el input sensorial que el agente recibe en un instante, ya pre-procesado por los sistemas sensoriales y descompuesto por modalidad. Cada $E_{mod}$ es un vector en su espacio perceptual correspondiente ($\mathcal{E}_{mod}$) que captura las características relevantes percibidas a través de ese canal. Es la "realidad percibida" que sirve de entrada al ciclo cognitivo.

* **Perceptema Modular ($P_{i}$):**
    Es la unidad fundamental de la memoria, definida formalmente por la tupla $P_{i}=(\mathbf{P}_{i},\mathbf{A}_{i},\mathbf{S}_{i},\mathbf{C}_{i},w_{i},t_{i})$. Representa una experiencia significativa, un concepto o un patrón aprendido. Cada componente tiene una función psicológica clara:
    * **Prototipos Modulares ($\mathbf{P}_{i}=\{\vec{p}_{i,mod}\}$):** Es la huella sensorial de la memoria. Cada vector $\vec{p}_{i,mod}$ es el prototipo de cómo se percibió la experiencia i a través del sentido mod. No es una grabación perfecta, sino una representación generalizada de las características sensoriales clave, permitiendo el reconocimiento de situaciones similares.
    * **Significaciones Intrínsecas Modulares ($\mathbf{S}_{i}=\{\vec{s}_{i,mod}\}$):** Es el corazón afectivo de la memoria. Cada vector $\vec{s}_{i,mod}$ codifica la valoración emocional aprendida para el aspecto perceptual de ese módulo específico. Esta estructura permite representar la ambivalencia afectiva (ej: una comida visualmente atractiva pero con una textura desagradable). Su intensidad $I_{s}(\vec{s}_{i,mod})$, sirve como una señal de saliencia emocional que puede guiar la atención.
    * **Asociaciones ($\mathbf{A}_{i}$, A):** Son las conexiones ponderadas ($A_{ij}$) que enlazan el Perceptema $P_{i}$ con otros Perceptemas $P_{j}$. Forman la estructura de la red de memoria, codificando las relaciones aprendidas (semánticas, episódicas, causales, etc.) que constituyen nuestro tejido de conocimiento.
    * **Tendencias Conductuales ($\mathbf{C}_{i}$):** Son los valores aprendidos ($V(C_{k}|P_{i})$) que representan los hábitos o las respuestas instrumentales más efectivas asociadas al contexto de $P_{i}$. Es la "sabiduría práctica" encapsulada en la memoria.
    * **Peso ($w_{i}$):** Es un valor escalar que representa la fuerza, cronicidad o accesibilidad de la memoria $P_{i}$. Un $w_{i}$ alto significa que el recuerdo es prominente y se activa con facilidad. Se modifica con el uso y, crucialmente, con la relevancia motivacional de la experiencia.
    * **Timestamp ($t_{i}$):** Es una marca temporal que registra la última actualización significativa del Perceptema, permitiendo al sistema implementar efectos de recencia.

* **Variables de Estado Dinámicas:**
    Son las variables que cambian en cada ciclo del modelo.
    * **Vector de Activación ($\vec{a}$):** Un vector de N dimensiones que representa el nivel de activación (entre 0 y 1) de cada Perceptema en la red X en un momento dado. Refleja el contenido mental que está actualmente "en foco".
    * **Significación Global (S):** Un único vector en el espacio $\mathcal{S}$ que representa el estado afectivo-cognitivo neto y emergente del agente en un momento dado. Es el "sentir" subjetivo, la síntesis de todas las valoraciones afectivas de los Perceptemas activos.

* **Marco Motivacional FUP/FUN y ESFU:**
    * **Fines Últimos (FUP/FUN):** Los principios más abstractos que guían al agente: la búsqueda del bienestar (Fin Último Positivo) y la evitación del daño (Fin Último Negativo).
    * **ESFU($P_{i}$) y ESFU(S):** La Escala de Significación del Fin Último mide la alineación motivacional global de un Perceptema o estado. Se calcula aplicando una función $f_{esfu}$ a la significación global integrada, $\vec{s}_{global}$.
        $$
        ESFU = f_{esfu}(\vec{s}_{global}) \rightarrow [-1, +1]
        $$
        **\[Ec. 4.2]**

        *Propuesta Algorítmica Detallada para $f_{esfu}$*: Asumiendo que $\vec{s}_{global}=[s_{val},s_{aro},s_{thr\_ctrl}]$, la función combina estas dimensiones:
        $$
        ESFU = \text{clip}\left(\text{sign}(s_{val})\cdot\left[(k_{val}\cdot|s_{val}|)+(k_{thr}\cdot\frac{1-s_{thr\_ctrl}}{2})\right]\cdot(1+k_{aro}\cdot s_{aro}), -1, +1\right)
        $$
        **\[Ec. 4.2b]**
        * **Desglose de Componentes de la Ec. 4.2b:**
            * **$s_{val}, s_{aro}, s_{thr\_ctrl}$:** Componentes de valencia, arousal y amenaza/control del vector $\vec{s}_{global}$.
            * **$\text{sign}(s_{val})$:** Función que extrae el signo (+1 o -1) de la valencia, determinando la dirección FUP/FUN.
            * **$|s_{val}|$:** Valor absoluto de la valencia, que contribuye a la magnitud de la relevancia.
            * **$\frac{1 - s_{thr\_ctrl}}{2}$:** Término que transforma la dimensión de Amenaza/Control en una escala de "Vulnerabilidad".
            * **$k_{val}, k_{thr}, k_{aro}$:** Parámetros que ponderan la importancia de la valencia, la vulnerabilidad y el arousal.
            * **$(1+k_{aro} \cdot s_{aro})$:** El amplificador de Arousal. Un arousal alto magnifica la relevancia.
            * **$\text{clip}(\cdot,-1,+1)$:** Función que acota el resultado final al rango [-1, +1].

* **Componentes Conceptuales Adicionales:**
    * **$P_{self},X_{self}$:** El Perceptema del Self y la sub-red del Autoconcepto.
    * **$P_{meta-emotion}, P_{regla}$:** Perceptemas de orden superior para representar categorías de emociones y reglas abstractas.
    * **Control Ejecutivo:** Función de control de alto nivel que gestiona el Modo Deliberativo.
    * **Función Predictiva ($M_{pred}$):** Proceso asociativo emergente que anticipa estados futuros ($S'$).
    * **Función de Valor de Estado Meta ($V_{ESFU}$):** Aproximador de función (ej: MLP) que aprende el valor a largo plazo de estar en un estado S. Su definición formal es:
        $$
        V_{ESFU}: \mathcal{S} \rightarrow [-1, +1]
        $$
        **\[Ec. 4.20]**
    * **Parámetros de Plasticidad:**
        * **$\theta_{novedad}$**: Umbral para crear un nuevo Perceptema.
        * **$\theta_{olvido}$**: Umbral de peso para eliminar un Perceptema.

#### 4.2 Dinámica Computacional: Ciclo del Perceptema

*(Esta sección detalla el flujo de procesamiento de un ciclo completo del Modelo de Perceptemas. Cada etapa se describe formalmente, y cada ecuación se desglosa para explicar el significado de sus componentes y su función psicológica).*

---
##### **4.2.1 Etapa 1: Percepción y Activación de Red Priorizada ($E\rightarrow\vec{a}$)**

*Interpretación Psicológica de la Etapa:* Esta es la etapa del **reconocimiento y la evocación inicial**. Modela cómo el cerebro, ante un estímulo del presente, busca en su vasta memoria experiencias pasadas que se le parezcan. No es una búsqueda pasiva; es un proceso activo donde la **atención** (influenciada por lo llamativo del estímulo y por nuestras propias motivaciones y emociones aprendidas) filtra y prioriza la información para construir una primera interpretación coherente. La etapa culmina con un patrón de memorias "despiertas" que formarán la base del pensamiento y el sentimiento consciente.

* **Sub-paso 1.1: Similitud Modular**
    * **Propósito:** Calcular el grado de parecido o "resonancia" perceptual entre cada componente sensorial del estímulo actual y las huellas de memoria correspondientes.
    $$
    sim_{i,mod}=\frac{E_{mod}\cdot\vec{p}_{i,mod}}{max(||E_{mod}||_{2}\cdot||\vec{p}_{i,mod}||_{2},\epsilon)}
    $$
    **\[Ec. 4.1]**
    * **Desglose de Componentes:**
        * **$E_{mod}$**: Vector que representa el estímulo actual en la modalidad mod. Ej: Las características visuales de un rostro que estoy viendo ahora.
        * **$\vec{p}_{i,mod}$**: Vector prototipo almacenado en la memoria $P_{i}$ para la modalidad mod. Ej: El patrón visual prototípico del rostro de mi amigo Juan.
        * **$\cdot$**: Producto escalar, que mide la alineación entre los dos vectores.
        * **$||\cdot||_{2}$**: Norma Euclidiana, que mide la magnitud (intensidad) de los vectores. Al dividir por las magnitudes, la similitud se enfoca en el parecido estructural (la "forma") más que en la intensidad.
        * **$\epsilon$**: Una constante muy pequeña para prevenir la división por cero.
        * **$sim_{i,mod}$**: El valor de similitud resultante, un escalar entre 0 y 1.
    * *(IntPsi: Este cálculo es el análogo del reconocimiento de patrones básico. La mente compara lo que ve/oye/siente ahora con plantillas de experiencias pasadas en cada canal sensorial para encontrar coincidencias).*

* **Sub-paso 1.2: Atención Intramodal Ponderada**
    * **Propósito:** Calcular un peso atencional $(W_{att,i,mod})$ para cada modalidad, determinando qué tan "importante" es la similitud calculada en ese canal sensorial.
    $$
    RawW_{att,i,mod}=b_{att}+k_{int}\cdot I_{norm}(E_{mod})+k_{rel}\cdot Rel_{norm}(P_{i})+k_{s\_mod}\cdot I_{s}(\vec{s}_{i,mod})
    $$
    **\[Ec. 4.1.1b]**
    * **Desglose de Componentes:**
        * **$I_{norm}(E_{mod})$**: Intensidad normalizada (0 a 1) del estímulo en el módulo mod. Representa la saliencia bottom-up.
        * **$Rel_{norm}(P_{i})$**: Relevancia motivacional normalizada (0 a 1) del $P_{i}$, basada en $|ESFU(P_{i})|$. Representa la relevancia top-down global.
        * **$I_{s}(\vec{s}_{i,mod})$**: Intensidad (norma L2) de la significación almacenada para el módulo mod de $P_{i}$. Representa la saliencia afectiva top-down específica del módulo.
        * **$b_{att},k_{int},k_{rel},k_{s\_mod}$**: Parámetros que controlan la atención base y la sensibilidad a cada factor.
        * **$RawW_{att,i,mod}$**: El peso atencional bruto.

    Se normalizan estos pesos brutos para obtener una distribución de la atención:
    $$
    W_{att,i,mod}=\frac{e^{\tau\cdot RawW_{att,i,mod}}}{\sum_{m'\in\mathcal{M}}e^{\tau\cdot RawW_{att,i,m'}+\epsilon}}
    $$
    **\[Ec. 4.1.2]**
    * **$W_{att,i,mod}\in[0,1]$**: Peso atencional final, con $\sum_{mod}W_{att,i,mod}=1$.
    * **$\tau$ (tau)**: Parámetro de temperatura que controla la "nitidez" de la atención.
    * *(IntPsi: Modela cómo nuestro foco mental no es uniforme. Priorizamos lo que es fuerte, lo que es vitalmente importante para nuestras metas y lo que en el pasado nos ha generado una fuerte reacción emocional en un sentido particular).*

* **Sub-paso 1.3: Cálculo de Similitud Global Atendida**
    * **Propósito:** Integrar las similitudes modulares en un único valor de "parecido relevante" para cada Perceptema, tomando en cuenta la distribución de la atención.
    $$
    sim_{i,global}=\sum_{mod\in\mathcal{M}}W_{att,i,mod}\cdot sim_{i,mod}
    $$
    **\[Ec. 4.1c]**
    * **Desglose de Componentes:**
        * **$W_{att,i,mod}$**: El peso atencional final para el módulo mod del Perceptema i, calculado en la Ec. 4.1.2.
        * **$sim_{i,mod}$**: El valor de similitud perceptual para el módulo mod del Perceptema i, calculado en la Ec. 4.1.
        * **$sim_{i,global}$**: El valor final de similitud del estímulo E con la memoria $P_{i}$, después de filtrar por la atención.
    * *(IntPsi: Es el "veredicto" final del reconocimiento. No solo se pregunta "¿se parece?", sino "¿se parece en los aspectos que me importan ahora?". Este valor es el input principal para determinar la fuerza con la que se activará una memoria).*

* **Sub-paso 1.4: Cálculo de Activación Base ($a^{(0)}$)**
    * **Propósito:** Determinar el nivel de activación inicial de cada Perceptema, basado en su parecido relevante y su accesibilidad general.
    $$
    a_{i}^{(0)}=\sigma(k_{sim\_global}\cdot sim_{i,global}\cdot w_{i}+b_{i})
    $$
    **\[Ec. 4.3e]**
    * **$w_{i}$**: El peso o fuerza de accesibilidad de la memoria $P_{i}$.
    * **$k_{sim\_global},b_{i}$**: Parámetros de escala y sesgo.
    * **$\sigma(\cdot)$**: Función sigmoide que acota la activación al rango [0, 1].
    * **$a_{i}^{(0)}$**: La activación inicial del Perceptema i.
    * *(IntPsi: Modela por qué, ante un estímulo, algunas memorias "saltan" a la conciencia mientras que otras, aunque relacionadas, permanecen latentes. Depende tanto de la conexión con el presente como de su fuerza intrínseca).*

* **Sub-paso 1.5: Propagación Asociativa ($\vec{a}_{final}$)**
    * **Propósito:** Simular el flujo del pensamiento, donde la activación inicial se expande para evocar un contexto de memorias y conceptos relacionados.
    $$
    \vec{a}(t+1)=\sigma(A^{T}\vec{a}(t)+\vec{a}^{(0)})
    $$
    **\[Ec. 4.4]**
    * **$\vec{a}(t)$**: El vector de activación de toda la red en el paso de tiempo t.
    * **$A^{T}$**: La matriz de conexiones asociativas transpuesta.
    * **$\vec{a}^{(0)}$**: El vector de activación base, que actúa como un input constante ("clamp") que mantiene la influencia de la percepción actual.
    * **$\vec{a}_{final}=\vec{a}(T_{prop})$**: El patrón de activación estable de la red tras $T_{prop}$ pasos de propagación.
    * *(IntPsi: Es el mecanismo que modela el "tren de pensamiento". Ver el rostro de un amigo (forma) no solo activa su Perceptema, sino que este, a su vez, activa recuerdos de conversaciones pasadas, sentimientos asociados, planes futuros, etc. (el fondo). El $\vec{a}_{final}$ es esta constelación completa de pensamientos y recuerdos relevantes).*

##### 4.2.2 Etapa 2: Emergencia de Significación Global ($\vec{a}\rightarrow S$)

*Interpretación Psicológica de la Etapa:* Una vez que la mente ha interpretado la situación activando una red de memorias y conceptos relevantes ($\vec{a}_{final}$), esta etapa calcula el **"sentir" neto y consciente** del momento. No es una simple emoción, sino que representa el nacimiento de la experiencia subjetiva y afectiva. Es el proceso por el cual el sistema sintetiza el complejo patrón de activación neuronal distribuido en un único estado coherente que responde a la pregunta: "¿Qué significa todo esto para mí, ahora mismo?". Es el corazón de la conciencia funcional del modelo.

---
* **Sub-paso 2.1: Cálculo de la Significación Global**

    El vector de Significación Global (S) se calcula integrando las significaciones modulares $(\vec{s}_{i,mod})$ de todos los Perceptemas activos ($P_{i}$), ponderadas tanto por la activación final del Perceptema como por la atención que recibió cada uno de sus módulos durante la percepción inicial.

    $$
    S = \frac{\sum_{i=1}^{N}a_{final,i}(\sum_{mod\in\mathcal{M}}W_{att,i,mod}\cdot\vec{s}_{i,mod})}{\sum_{i=1}^{N}a_{final,i}+\epsilon}
    $$
    **\[Ec. 4.5c]**

    * **Desglose de Componentes:**
        * **$S\in\mathcal{S}$**: Es el **output**, el vector de **Significación Global** resultante. Es un punto en el espacio de significación m-dimensional que representa el estado afectivo-cognitivo del agente. Ejemplo: Podría ser un vector como [Valencia: -0.5, Arousal: 0.8, Control: -0.7], representando un estado de ansiedad y amenaza.
        * **$a_{final,i}$**: La **activación final** del Perceptema i (un escalar entre 0 y 1), calculada en la Etapa 1. Actúa como el peso principal, asegurando que las memorias más relevantes para el contexto actual tengan el mayor impacto en el sentimiento global.
        * **$W_{att,i,mod}$**: El **peso atencional** (un escalar entre 0 y 1) calculado en la Etapa 1 para el módulo mod del Perceptema i. Actúa como un segundo nivel de ponderación, dando más importancia a la valoración afectiva de los componentes sensoriales que capturaron más la atención.
        * **$\vec{s}_{i,mod}$**: El **vector de significación intrínseca** almacenado para el módulo mod del Perceptema i. Es la "opinión" afectiva de ese componente sensorial específico de esa memoria.
        * **$\sum_{i=1}^{N}a_{final,i}+\epsilon$**: El término de **normalización**. Asegura que el resultado S sea un promedio ponderado de todas las contribuciones afectivas, manteniendo el vector dentro de un rango estable.

    * **Argumentación y Justificación Psicológica:**
        Esta fórmula es la receta para construir un sentimiento complejo. El estado emocional global no es monolítico, sino una **composición o "cóctel" de los sentimientos asociados a todas las memorias evocadas**. Crucialmente, la intensidad de este sentir global está modulada por la parecencia (vía $a_{final,i}$) y la atención. Un vago recordatorio de algo triste nos apena menos que revivirlo con claridad porque su Perceptema se activa con menos fuerza y, por tanto, su $\vec{s}_{i}$ negativo contribuye menos al S global. La arquitectura modular $(\vec{s}_{i,mod})$ y la ponderación por atención $(W_{att,i,mod})$ permiten la emergencia de **estados afectivos mixtos y ambivalentes**. Por ejemplo, al ver una foto antigua, se pueden activar Perceptemas de momentos felices (con $\vec{s}_{visual}$ positivo) y Perceptemas sobre la pérdida de esa época (con $\vec{s}_{conceptual}$ negativo), resultando en un único estado S de nostalgia agridulce.

##### 4.2.3 Etapa 3: Evaluación Motivacional y Selección de Acción ($S\rightarrow C$)

*Interpretación Psicológica de la Etapa:* Esta es la etapa de la **voluntad y la decisión**. Una vez que la mente ha construido un estado de significado y sentimiento sobre la situación actual ($S,\vec{a}_{final}$), debe decidir qué hacer. Esta no es una elección aleatoria, sino un proceso de evaluación sofisticado. El agente sopesa sus opciones, considerando tanto la gratificación o el alivio inmediato (la voz del "impulso" y el "hábito") como las consecuencias a largo plazo en relación a sus valores y metas más profundas (la voz de la "sabiduría" o la "estrategia"). Esta etapa modela la encrucijada constante entre actuar por cómo nos sentimos ahora y actuar por quiénes queremos ser en el futuro. El modelo postula que el pensamiento opera en un espectro continuo, desde el Modo Reactivo por defecto hasta el Modo Deliberativo para situaciones más complejas.

---
* **Sub-paso 3.1: Modo Reactivo**

La mayoría de nuestras decisiones diarias se toman de forma rápida y casi automática. El Modo Reactivo modela este proceso eficiente. Su núcleo es el cálculo de una **Utilidad (U)** para cada acción candidata.

* **3.1.1 Predicción de Consecuencias (Proceso Asociativo Emergente)**

    * **Propósito:** Antes de evaluar una acción, el agente debe anticipar su resultado. Este proceso se formaliza como una función $M_{pred}:(\mathcal{S},\mathcal{A}_{ctions})\rightarrow\mathcal{S}$ que emerge de la dinámica de la red.
    $$
    S_{pred,k}^{\prime}=G(\sigma(A^{T}(\vec{a}_{final}+\vec{a}_{C_{k}})),\{S_{i}\})
    $$
    **\[Ec. 4.17]**
    * **Desglose de Componentes:**
        * **$\vec{a}_{final}$**: El vector de activación estable del estado actual. Representa el contexto completo ("forma" + "fondo") del pensamiento del agente antes de la decisión.
        * **$\vec{a}_{C_{k}}$**: Un vector de activación artificial que representa la "intención" de realizar la acción $C_{k}$. Típicamente, es un vector de ceros con un valor positivo en el índice del Perceptema que representa esa acción ($P_{accion\_k}$).
        * **$(\vec{a}_{final}+\vec{a}_{C_{k}})$**: La suma de estos dos vectores crea el estado inicial para la simulación predictiva.
        * **$A^{T}$**: La matriz de asociaciones. La multiplicación por este término simula un paso de propagación de la activación.
        * **$\sigma(\cdot)$**: La función sigmoide, que normaliza el resultado de la propagación a un nuevo vector de activación predicho, $\vec{a}_{pred,k}^{\prime}$.
        * **$G(\cdot,\{S_{i}\})$**: La función de emergencia de significación [Ec. 4.5c], que toma el patrón de activación predicho y calcula el estado afectivo-cognitivo resultante.
        * **$S_{pred,k}^{\prime}$**: El vector de Significación Global predicho. Es la estimación del modelo de cómo se "sentiría" la situación si se ejecutara la acción $C_{k}$.
    * *(IntPsi: Esta fórmula es la formalización de la "corazonada" o la "intuición". Es una simulación mental rápida e inconsciente que anticipa cómo nos sentiremos si tomamos una acción, basándose en la secuencia de eventos que nuestra experiencia ha aprendido a través de las conexiones en A).*

* **3.1.2 Cálculo de Utilidad (U)**

    * **Propósito:** Se calcula la Utilidad U para cada acción $C_{k}$, balanceando el presente y el futuro predicho.
    $$
    U(C_{k},...)=\alpha\cdot\left(\frac{\sum_{i}a_{final,i}V(C_{k}|P_{i})}{\sum_{i}a_{final,i}+\epsilon}\right)+(1-\alpha)\cdot V_{ESFU}(S_{pred,k}^{\prime})
    $$
    **\[Ec. 4.6c]**
    * **Desglose de Componentes:**
        * **$U(C_{k},...)$**: La Utilidad o "deseabilidad" estimada de la acción $C_{k}$. Es el valor final que se usará para la selección.
        * **$\alpha\in[0,1]$**: Parámetro de balance temporal. Representa un rasgo de la personalidad del agente. Un $\alpha$ cercano a 1 indica una personalidad impulsiva o cortoplacista, que prioriza el presente. Un $\alpha$ cercano a 0 indica una personalidad previsora o autocontrolada, que prioriza las metas a largo plazo.
        * **$\frac{\sum a_{final,i}V(C_{k}|P_{i})}{\sum a_{final,i}+\epsilon}$**: Es el **Valor Inmediato**. Es el valor promedio de la acción $C_{k}$ basado en los hábitos ($V(C_{k}|P_{i})$) asociados a todos los Perceptemas actualmente activos ($\vec{a}_{final}$). Representa la sabiduría acumulada por refuerzo directo pasado y la inclinación del "piloto automático".
        * **$V_{ESFU}(S_{pred,k}^{\prime})$**: Es el **Valor Futuro Meta**. La función $V_{ESFU}$ [Ec. 4.20], un aproximador de función aprendido (ej: MLP), toma el estado futuro predicho $S_{pred,k}^{\prime}$ y estima su valor estratégico a largo plazo en la escala ESFU. Representa la sabiduría estratégica del agente o su "instinto para el desarrollo".
    * *(IntPsi: Modela la deliberación interna entre el "quiero esto ahora" (Valor Inmediato) y el "esto es bueno para mí a largo plazo" (Valor Futuro Meta). El parámetro $\alpha$ decide qué voz tiene más peso en la decisión final).*

* **3.1.3 Selección de Acción (C)**

    * **Propósito:** La selección final no es determinista, sino probabilística, para permitir la exploración. Se usa la función Softmax.
    $$
    P(C=C_{k}|...)=\frac{exp(\beta\cdot U(C_{k},...))}{\sum_{j=1}^{L}exp(\beta\cdot U(C_{j},...))}
    $$
    **\[Ec. 4.7]**
    * **Desglose de Componentes:**
        * **$P(C=C_{k}|...)$**: La probabilidad de elegir la acción $C_{k}$.
        * **$U(C_{k},...)$**: La utilidad calculada para la acción $C_{k}$.
        * **$\beta$**: Parámetro de temperatura inversa. Controla el determinismo de la elección. Un $\beta$ alto significa que el agente casi siempre elegirá la acción con la utilidad máxima (explotación). Un $\beta$ bajo hace que las probabilidades sean más planas, permitiendo que el agente pruebe acciones subóptimas de vez en cuando (exploración), lo cual es crucial para el aprendizaje.
    * Finalmente, se elige una acción $C_{reactiva}$ muestreando de esta distribución de probabilidad.

* **Sub-paso 3.2: Modo Deliberativo y Cognición Avanzada**

    * **Interpretación Psicológica:**
        Cuando el flujo reactivo es insuficiente para resolver una situación (debido a su complejidad, novedad o al conflicto que genera), el Control Ejecutivo del agente intensifica el flujo de procesamiento deliberativo. Este no es un modo que se "enciende", sino un aumento en la asignación de recursos a una búsqueda interna controlada. Nuestra visión más avanzada postula que este proceso implica una **búsqueda de doble vía en paralelo**: el sistema explora simultáneamente una solución basada en la coherencia lógico-formal y otra basada en el bienestar afectivo (ESFU). La decisión final emerge del arbitraje entre estas dos conclusiones candidatas.

    * **Algoritmo Conceptual de Alto Nivel (`RunDeliberativeProcess`):**
        Esta función orquesta el proceso completo de deliberación.
        ```pseudocode
        function RunDeliberativeProcess(start_state, goal_description, initial_concentration):
            // 1. Iniciar las dos búsquedas en paralelo (o secuencialmente)
            
            // Búsqueda guiada por la lógica y la coherencia formal
            path_logico = HeuristicSearch(start_state, strategy="logical", goal=goal_description, concentration=initial_concentration)
            
            // Búsqueda guiada por el afecto y el bienestar (ESFU)
            path_afectivo = HeuristicSearch(start_state, strategy="affective", goal=goal_description, concentration=initial_concentration)
        
            // 2. Extraer las acciones candidatas y sus estados predichos
            C_logico, S_logico_predicho = GetResultsFromPath(path_logico)
            C_afectivo, S_afectivo_predicho = GetResultsFromPath(path_afectivo)
            
            // 3. Tomar la Meta-Decisión con la Ecuación de Meta-Utilidad
            U_final_logico = CalculateMetaUtility(C_logico, S_logico_predicho, is_valid=True)
            U_final_afectivo = CalculateMetaUtility(C_afectivo, S_afectivo_predicho, is_valid=False)
        
            // 4. Seleccionar la acción final basándose en la meta-utilidad
            // Se usa la misma función Softmax [Ec. 4.7] pero con las nuevas utilidades.
            final_action = SelectActionSoftmax([C_logico, C_afectivo], [U_final_logico, U_final_afectivo])
            
            return final_action
        ```
    
    * **Sub-paso 3.2.1: Búsqueda Heurística Genérica**
        El algoritmo de búsqueda se generaliza para aceptar diferentes estrategias.
        ```pseudocode
        function HeuristicSearch(start_state, strategy, goal, concentration):
            // Lógica de Frontera (PriorityQueue) y Explorados (set) es la misma.
            // ...
            while not frontera.is_empty():
                // ...
                // La condición de éxito AHORA depende de la estrategia
                if IsGoal(current_node.state, goal, strategy):
                    return Success(current_node.path)
                
                // La generación de acciones AHORA depende de la estrategia
                possible_actions = GetPossibleInternalActions(current_node, strategy, concentration)
                for action in possible_actions:
                    // ... simular y añadir a la frontera, usando la heurística de la estrategia
                    heuristic_value = CalculateHeuristic(next_state, strategy)
                    frontera.push(..., priority=heuristic_value)
            return Failure()
        ```
        * **Funciones Internas Adaptativas:**
            * **`GetPossibleInternalActions(node, strategy, ...)`:** Si `strategy == "logical"`, solo genera acciones `ApplyRule`. Si `strategy == "affective"`, genera todo el repertorio (`FollowAssociation`, `Focus`, etc.).
            * **`CalculateHeuristic(state, strategy)`:** Si `strategy == "logical"`, la heurística mide la **validez formal**. Si `strategy == "affective"`, la heurística es el **ESFU** del estado.

    * **Sub-paso 3.2.2: Meta-Decisión y Selección de Acción Deliberada**
        * **Propósito:** Formalizar el proceso de arbitraje del Control Ejecutivo entre las conclusiones de la vía lógica y la afectiva.
        * **Fórmula de Meta-Utilidad Deliberativa:**
        $$
        U_{final}(C_{cand}) = (1 - \kappa) \cdot ESFU(S'_{cand}) + \kappa \cdot \text{ValidezFormal}(C_{cand})
        $$
        **\[Ec. 4.7b]**

        * **Desglose de Componentes:**
            * **$C_{cand}$**: La acción candidata a ser evaluada (sea $C_{lógico}$ o $C_{afectivo}$).
            * **$S'_{cand}$**: El estado futuro predicho si se toma esa acción.
            * **$ESFU(S'_{cand})$**: La puntuación de la vía afectiva, que evalúa el "bienestar" de la conclusión.
            * **$\text{ValidezFormal}(C_{cand})$**: Una función que devuelve un valor alto (ej: 1) si la acción es el resultado de un proceso lógicamente válido. Es la puntuación de la vía lógica.
            * **$\kappa$ (kappa)**: Un parámetro del agente en el rango [0, 1], que representa su **"índice de racionalidad"**. Un $\kappa$ alto favorece la lógica; un $\kappa$ bajo favorece el sentir.
        * **Selección Final:** La acción deliberada final se elige probabilísticamente (vía Softmax) basándose en estas puntuaciones de $U_{final}$.
        * *(IntPsi: Esta ecuación es la formalización del conflicto interno entre "la cabeza y el corazón". Permite que el modelo, dependiendo de su personalidad ($\kappa$) y del contexto, pueda tomar una decisión lógicamente "correcta" o una decisión afectivamente "necesaria", explicando así la complejidad de la decisión humana).*

#### Detalle Algorítmico de Sub-rutina Adaptativa: `GetPossibleInternalActions`

* **1. Propósito y Fundamento Psicológico**

    Esta función es el corazón de la **generación de ideas** durante el pensamiento activo. Su propósito es, dado un estado mental actual (`current_node`), generar una lista de "próximos pensamientos" o **acciones internas ($C_{int}$)** que sean relevantes y prometedoras para explorar. Psicológicamente, no modela un proceso aleatorio, sino una **exploración asociativa guiada por el foco de la atención y la estrategia cognitiva del momento**.

    Crucialmente, esta función es **adaptativa**. No generará las mismas posibilidades si el agente está en un modo de "pensamiento lógico y convergente" que si está en un modo de "pensamiento creativo y divergente". El parámetro `strategy` le indica a la función qué tipo de "puertas" mentales debe intentar abrir.

* **2. Propuesta Algorítmica Detallada**

    La función opera identificando primero los conceptos centrales del pensamiento actual ("focos atencionales") y luego generando acciones desde ellos, pero filtrando y seleccionando esas acciones según la estrategia en curso.

    ```pseudocode
    function GetPossibleInternalActions(current_node, strategy):
        // --- Inputs y Parámetros ---
        a_current = current_node.state[0] // Vector de activación actual
        strategy_params = current_node.strategy_params // Contiene 'concentration' y 'creativity'
        
        possible_actions = []
        
        // --- Fase 1: Identificar los Focos de Atención ---
        // Se seleccionan los 'top_k' Perceptemas más activos en el estado mental actual.
        focal_perceptemas_indices = GetTopKIndices(a_current, k=5)

        // --- Fase 2: Generar Acciones desde cada Foco, adaptado a la Estrategia ---
        for p_index in focal_perceptemas_indices:
            P_focal = GetPerceptema(p_index)

            // A. ACCIONES AFECTIVAS / CREATIVAS (Solo si la estrategia es "affective")
            if strategy == "affective":
                // A.1. Seguir Asociaciones (FollowAssociation)
                outgoing_connections = GetConnections(A, from_index=p_index)
                strength_threshold = CalculateDynamicThreshold(concentration=strategy_params['concentration'])
                promising_connections = [conn for conn in outgoing_connections if conn.strength > strength_threshold]
                
                if random() < strategy_params['creativity']:
                    selected_connections = SampleFromTail(promising_connections) // Pensamiento divergente
                else:
                    selected_connections = GetStrongest(promising_connections) // Pensamiento convergente

                for conn_index in selected_connections:
                    possible_actions.append(InternalAction("FollowAssociation", from=p_index, to=conn_index))

                // A.2. Enfocar/Amplificar (Focus)
                possible_actions.append(InternalAction("Focus", target=p_index, new_concentration=strategy_params['concentration'] * 1.2))
                
                // A.3. Abstracción Recursiva
                if P_focal.is_concrete:
                     possible_actions.append(InternalAction("AscendToCategory", from=p_index))
                elif P_focal.is_category:
                     possible_actions.append(InternalAction("ExploreCategoryMembers", category=p_index))

            // B. ACCIONES LÓGICAS / FORMALES (Solo si la estrategia es "logical")
            if strategy == "logical":
                // B.1. Aplicar Regla
                if P_focal.type == "rule_logical":
                    possible_actions.append(InternalAction("ApplyRule", rule=p_index))
                
                // B.2. Buscar Reglas Aplicables
                applicable_rules = FindApplicableRules(a_current)
                for rule_index in applicable_rules:
                    possible_actions.append(InternalAction("ApplyRule", rule=rule_index))

        return possible_actions
    ```

* **3. Explicación de Componentes y Funciones Internas:**
    * **`strategy`**: Un string (`"affective"` o `"logical"`) que dicta el modo de operación de la función.
    * **`strategy_params`**: Un diccionario que contiene los parámetros que definen el "estilo" de pensamiento, como la concentración y la creatividad.
    * **`GetTopKIndices`**: Una función simple que devuelve los índices de los `k` valores más altos en el vector de activación `a_current`.
    * **`CalculateDynamicThreshold`**: Calcula el umbral de fuerza de asociación a considerar. Un nivel de `concentration` más alto baja el umbral, permitiendo explorar asociaciones más débiles.
    * **`SampleFromTail` y `GetStrongest`**: Funciones de muestreo que implementan la diferencia entre pensamiento divergente y convergente.
    * **`FindApplicableRules`**: Una función compleja que busca en la red los $P_{regla\_logica}$ cuyos pre-requisitos son cumplidos por el patrón de activación actual `a_current`.
    * **`InternalAction(...)`**: Crea un objeto que representa la acción mental a simular, con su tipo y parámetros.

* **4. Interpretación Psicológica Final:**
    Esta función adaptativa es la formalización de nuestra flexibilidad cognitiva. Demuestra que no siempre pensamos de la misma manera. Cuando buscamos una solución creativa a un problema personal (estrategia "afectiva"), nuestra mente genera ideas siguiendo asociaciones emocionales, profundizando en conceptos y saltando entre categorías. Cuando intentamos resolver un sudoku (estrategia "lógica"), nuestra mente suprime esos saltos asociativos y se enfoca exclusivamente en generar los movimientos mentales que son consistentes con las reglas del juego. La función `GetPossibleInternalActions` es el mecanismo que permite al agente elegir las "herramientas" de pensamiento correctas para la tarea en cuestión.

#### Detalle Algorítmico de Sub-rutina Adaptativa: `CalculateHeuristic`

* **1. Propósito y Fundamento Psicológico**

    Una búsqueda inteligente no es una exploración a ciegas. Necesita una "brújula" para saber en qué dirección buscar. En un algoritmo de búsqueda heurística, esta brújula es la **función heurística**. Su propósito es evaluar cualquier nodo o estado mental descubierto y darle una puntuación que estime qué tan "prometedor" es, es decir, qué tan probable es que ese camino de pensamiento lleve a una solución.

    Psicológicamente, la heurística es la formalización de nuestra **intuición** durante la resolución de un problema. Es esa "sensación" que nos dice que "vamos por buen camino" o que una idea es "interesante" y merece ser explorada más a fondo.

    Crucialmente, esta intuición no es siempre la misma. Lo que hace que una idea sea "prometedora" cambia dependiendo de la tarea. La heurística para resolver un problema matemático (basada en la elegancia y la coherencia lógica) es muy diferente de la heurística para idear una campaña de marketing (basada en el impacto emocional y la originalidad). Por lo tanto, la función `CalculateHeuristic` debe ser **adaptativa** y cambiar según la estrategia de pensamiento que el agente esté empleando.

* **2. Propuesta Algorítmica Detallada**

    La función toma un estado mental simulado y la estrategia actual, y devuelve un valor numérico que representa su "promesa".

    ```pseudocode
    function CalculateHeuristic(state, strategy):
        // --- Input ---
        S_prime = state[1] // El vector de Significación del estado simulado

        // --- Lógica Adaptativa ---
        
        // a) Estrategia Afectiva/Creativa
        //    La "promesa" de una idea se mide por cómo "se siente" en un sentido profundo.
        //    Una buena idea creativa es aquella que, al ser simulada, genera un estado
        //    de alta coherencia, significado y bienestar.
        if strategy == "affective":
            // La heurística es directamente el valor ESFU del estado simulado.
            heuristic_value = ESFU(S_prime)
            return heuristic_value

        // b) Estrategia Lógica/Formal
        //    La "promesa" de un paso en una deducción no depende de si nos hace sentir bien,
        //    sino de si es formalmente válido y nos acerca a una conclusión.
        elif strategy == "logical":
            // La heurística es una medida de la "coherencia lógica" del estado.
            // Una implementación simple podría ser una función que verifica si el estado
            // fue alcanzado por la aplicación correcta de un P_regla_logica.
            // Un valor más complejo podría medir la "simplicidad" o "elegancia" de la prueba.
            if IsLogicallyCoherent(state):
                return 1.0 // Muy prometedor si es lógicamente válido
            else:
                return -1.0 // Se descarta si viola la lógica

        // c) Estrategia por Defecto
        else:
            return 0.0 // Heurística neutra si no hay una estrategia definida
    ```

* **3. Explicación de Componentes y Funciones Internas:**
    * **`strategy`**: El string (`"affective"` o `"logical"`) que le dice a la función qué "vara de medir" debe usar.
    * **`ESFU(S_prime)`**: La función estándar que calcula la alineación del estado con la brújula FUP/FUN. Es la **heurística del bienestar y el significado**.
    * **`IsLogicallyCoherent(state)`**: Una función conceptual que evaluaría la validez de la cadena de inferencias que llevó al estado actual. Comprobaría que las reglas lógicas se hayan aplicado correctamente a los Perceptemas correspondientes. Es la **heurística de la validez formal**.

* **4. Interpretación Psicológica Final:**
    Esta función adaptativa es la formalización de cómo **cambiamos nuestros criterios de evaluación** dependiendo de la tarea mental que estamos realizando. Cuando estamos haciendo una lluvia de ideas para un proyecto creativo, nuestra intuición se guía por lo que "se siente bien", lo que es emocionante y resuena con nuestros valores (el ESFU). Seguimos los caminos de pensamiento que nos generan esa sensación de "calor".

    Sin embargo, cuando estamos tratando de encontrar un error en una hoja de cálculo, suprimimos esa heurística afectiva. Una solución no es "buena" porque nos guste, sino porque es matemáticamente correcta. Nuestra intuición cambia para guiarse por un sentido de **coherencia y rigor lógico**. `CalculateHeuristic` modela esta flexibilidad fundamental de nuestro juicio interno, permitiendo que el agente se guíe por la "brújula" correcta para cada viaje mental.

#### Detalle Algorítmico de Sub-rutina Adaptativa: `IsGoal`

* **1. Propósito y Fundamento Psicológico**

    Un proceso de pensamiento deliberado no puede ser una exploración infinita y sin rumbo. Necesita un mecanismo para **determinar el éxito**. Psicológicamente, cuando pensamos en un problema, experimentamos un momento de "clic" o "¡Eureka!" cuando sentimos que hemos encontrado la solución o la idea que buscábamos. Es un momento de claridad, coherencia y satisfacción que pone fin al esfuerzo cognitivo.

    La función `IsGoal` formaliza este **criterio de éxito final**. Su propósito es evaluar si el estado mental actual (`current_node.state`) satisface la meta original de la deliberación (`goal_description`), deteniendo la búsqueda y declarando el éxito. Al igual que la generación de acciones y la heurística, el criterio de lo que constituye una "solución" debe ser **adaptativo**, ya que no es lo mismo planificar un camino concreto que tener un insight creativo.

* **2. Propuesta Algorítmica Detallada**

    La función toma el estado mental actual y la descripción de la meta, y devuelve `true` si se ha alcanzado la solución, dependiendo de la estrategia de pensamiento.

    ```pseudocode
    function IsGoal(current_state, goal_description, strategy):
        // --- Input ---
        S_actual = current_state[1] // El vector de Significación del estado mental actual

        // --- Lógica Adaptativa ---

        // a) Estrategia Afectiva/Creativa
        //    La meta es la resolución de un problema abierto o un insight creativo.
        //    El "éxito" se define como alcanzar un estado mental de alta coherencia,
        //    significado y bienestar.
        if strategy == "affective":
            // El criterio es si el ESFU del estado actual supera un umbral de éxito.
            threshold_success = config.THETA_SUCCESS // Ej: 0.8
            return ESFU(S_actual) > threshold_success

        // b) Estrategia Lógica/Formal
        //    La meta es llegar a una conclusión lógicamente válida o completar una prueba.
        //    Aquí, el "éxito" no es un sentimiento, sino el cumplimiento de una condición formal.
        elif strategy == "logical":
            // La meta (goal_description) podría ser, por ejemplo, demostrar un Perceptema P_conclusion.
            // El éxito se alcanza si P_conclusion está suficientemente activo en el estado actual
            // y si se ha llegado a él a través de una cadena de inferencias válidas.
            conclusion_node_index = goal_description['target_node']
            activation_level = current_state[0][conclusion_node_index] // a_actual en el nodo conclusión
            
            return activation_level > config.LOGICAL_SUCCESS_THRESHOLD // Ej: 0.9

        // c) Estrategia de Planificación Específica
        //    La meta es alcanzar un estado mental específico y predefinido.
        //    Ej: "imaginarme relajado en la playa antes de una presentación estresante".
        elif strategy == "planning":
            S_goal = goal_description['target_state']
            threshold_similarity = 0.95 // Umbral de parecido
            similarity = cosine_similarity(S_actual, S_goal)
            return similarity > threshold_similarity
    ```

* **3. Explicación de Componentes y Funciones Internas:**
    * **`strategy`**: El string (`"affective"`, `"logical"`, `"planning"`) que le dice a la función qué "criterio de éxito" debe usar.
    * **`goal_description`**: Una estructura de datos que contiene la meta. Puede ser tan simple como un string ("find_positive_state" para la estrategia afectiva) o más complejo, conteniendo un nodo objetivo o un estado objetivo.
    * **`threshold_success`**: Parámetro que define qué tan bueno debe ser un estado (en la escala ESFU) para ser considerado un "¡Eureka!".
    * **`LOGICAL_SUCCESS_THRESHOLD`**: Parámetro que define qué tan activo debe estar un concepto para considerarlo "demostrado" en un razonamiento formal.
    * **`cosine_similarity`**: Métrica estándar para medir la similitud direccional entre el estado actual y un estado objetivo.

* **4. Interpretación Psicológica Final:**
    Esta función adaptativa modela la flexibilidad de nuestras metas de pensamiento. A veces, nuestro objetivo es simplemente **"sentirnos mejor"** o encontrar una "buena idea" sin saber cuál es, y la reconocemos por la sensación de alivio y claridad que produce (alto ESFU). Otras veces, tenemos un **objetivo claro y concreto** en mente ("visualizar el resultado final de este proyecto") y la deliberación termina cuando nuestra simulación interna se parece lo suficiente a ese objetivo. Y en otras ocasiones, nuestro objetivo es la **certeza lógica**, y el proceso termina solo cuando hemos construido una cadena de razonamiento que consideramos válida. La función `IsGoal` es el mecanismo que permite al agente saber cuándo ha llegado a su destino en cualquiera de estos viajes mentales.

##### 4.2.4 Etapa 4: Ejecución, Interacción y Feedback ($C\rightarrow R_{ext},S'$)

*Interpretación Psicológica de la Etapa:* Esta es la etapa de la **acción y la confrontación con la realidad**. Aquí, el proceso puramente interno de deliberación y decisión se traduce en un comportamiento observable que interactúa con el mundo. Es el momento en que nuestras intenciones se materializan y el entorno "responde". Esta respuesta del mundo no siempre es explícita o simple; es una rica corriente de nueva información y consecuencias que el agente debe percibir y sentir. Esta etapa es el puente indispensable que conecta la mente con el mundo y cierra el bucle percepción-acción, proporcionando la experiencia cruda y necesaria para el aprendizaje y la adaptación que ocurrirán en la siguiente y última etapa.

*Desglose Formal y Funcional:*
Aunque esta etapa no introduce nuevas ecuaciones de cálculo de estado, es fundamental para la dinámica del ciclo, ya que formaliza la transición del estado interno del agente a una nueva interacción con el entorno. Se puede descomponer en los siguientes pasos conceptuales:

* **Sub-paso 4.1: Ejecución de la Acción (C)**
    La acción C seleccionada en la Etapa 3, que hasta ahora era una representación abstracta (ej: $C_{k}$), se traduce en una serie de comandos para los efectores del agente (motores, vocales, etc.). Este es el punto de contacto donde el agente influye activamente en su entorno. Formalmente, la ejecución de C causa una transición en el estado del mundo de $W_{t}$ a $W_{t+1}$.

* **Sub-paso 4.2: Recepción del Nuevo Flujo Sensorial ($E'$)**
    Como resultado del cambio en el estado del mundo (y de las acciones de otros agentes), el agente es expuesto a un nuevo conjunto de estímulos. Sus sistemas sensoriales capturan esta nueva realidad, la pre-procesan y la formalizan como un nuevo **Estímulo Modular, $E'=\{E'_{mod}\}$**. Este $E'$ es el input sensorial que iniciará el siguiente ciclo cognitivo. Es la "respuesta" del mundo a la acción del agente, en su forma más completa y multimodal.

* **Sub-paso 4.3: Generación de Feedback para el Aprendizaje**
    A partir de esta nueva percepción $E'$, el sistema genera dos tipos de feedback que serán cruciales para la Etapa 5:
    * **Feedback Externo ($R_{ext}$):**
        Este es un valor escalar que representa una consecuencia saliente, discreta y explícitamente reconocida del entorno. Psicológicamente, corresponde a recompensas o castigos claros, como recibir comida, una felicitación verbal, una penalización, etc. En el modelo, se asume que el agente tiene Perceptemas ($P_{recompensa}$) que, al activarse por ciertos patrones en $E'$, generan este valor $R_{ext}$. Es una señal de aprendizaje importante, pero a menudo escasa y poco informativa sobre los matices de la experiencia.

    * **Feedback Interno (Nuevo Estado de Significación, $S'$):**
        Este es el feedback más rico, denso y continuo. Para generarlo, el agente procesa el nuevo estímulo $E'$ a través de las Etapas 1 y 2 del ciclo cognitivo, generando un nuevo estado de Significación Global, $S'$. Este nuevo vector $S'$ representa el "sentir" subjetivo y consciente del agente *después* de la acción. Es la sensación de alivio, decepción, sorpresa, alegría o frustración que resulta de la interacción. Este estado $S'$ es una señal de feedback mucho más informativa que $R_{ext}$, ya que captura la valoración multidimensional de la nueva situación.

En resumen, la Etapa 4 es el mecanismo que cierra el bucle con el entorno. La acción C modifica el mundo, el mundo responde con un nuevo flujo sensorial $E'$, y el agente procesa esta respuesta para generar las dos señales clave de resultado —$R_{ext}$ y $S'$— que servirán como base para la evaluación de la "sorpresa" y la consiguiente actualización de la red en la Etapa 5.

##### 4.2.5 Etapa 5: Aprendizaje y Adaptación ($\Delta P_{i},\Delta A_{ij}$)

*Interpretación Psicológica de la Etapa:* Esta es la etapa de la **plasticidad, la introspección y el crecimiento**. Después de actuar y experimentar las consecuencias, la mente no simplemente pasa a la siguiente tarea, sino que se reconfigura a sí misma. Este proceso, que aquí llamamos aprendizaje adaptativo ($\Delta$), es análogo a la neuroplasticidad cerebral. Se basa en la "sorpresa" o el **error de predicción**: la diferencia entre lo que el agente esperaba que sucediera y lo que realmente sucedió. Esta señal de error es la maestra más fundamental, impulsando ajustes en nuestras percepciones, nuestras valoraciones emocionales, nuestros hábitos y nuestras creencias sobre cómo funciona el mundo. Es el mecanismo que nos permite pasar de la ingenuidad a la sabiduría a través de la experiencia.

---
* **Sub-paso 5.1: Cálculo de Señales de Error ($\delta$)**

El primer paso del aprendizaje es cuantificar la "sorpresa" de la experiencia en múltiples niveles.

* **Error Afectivo ($\delta_{S}$)**
    * **Propósito:** Medir la discrepancia entre el estado emocional esperado y el real. Es la señal para la re-evaluación afectiva.
    $$
    \delta_{S}=S'-S
    $$
    **\[Ec. 4.8]**
    * **Desglose de Componentes:**
        * **$S'$**: El vector de Significación Global que el agente experimentó *después* de la acción. Es el "sentir" real resultante.
        * **$S$**: El vector de Significación Global que el agente tenía *antes* de la acción, que actúa como predicción implícita del estado inmediato.
        * **$\delta_{S}\in\mathcal{S}$**: El vector de error afectivo resultante. Cada componente indica la "sorpresa" en esa dimensión afectiva. *(IntPsi: Esta es la señal para la re-evaluación emocional. Nos enseña a sentir de manera más apropiada o predictiva ante situaciones futuras).*

* **Error de Predicción Perceptual (Disonancia Perceptémica) ($\delta_{P}$)**
    * **Propósito:** Medir la discrepancia entre la percepción sensorial esperada y la real, identificando la fuente modular de la sorpresa.
    $$
    \delta_{P,mod}=||E'_{real,mod}-\vec{p}'_{pred,k,mod}||_{2}
    $$
    **\[Ec. 4.21]**
    * **Desglose de Componentes:**
        * **$E'_{real,mod}$**: El vector del estímulo *realmente percibido* en la modalidad mod después de la acción.
        * **$\vec{p}'_{pred,k,mod}$**: El vector prototipo *esperado* para esa modalidad, generado por el proceso de predicción.
        * **$\delta_{P,mod}$**: Escalar que representa la magnitud de la "sorpresa" en esa modalidad. *(IntPsi: Es el mecanismo que nos permite identificar qué "falló" en nuestra predicción del mundo, el "estímulo culpable". Es la base para un aprendizaje dirigido y una asignación de crédito precisa).*

* **Recompensa Intrínseca y Error de Valor ($\delta_{R}$):**
    * **Propósito:** Evaluar si la acción fue "buena" o "mala" en un sentido más amplio, incluyendo la perspectiva de las metas vitales. Primero, se calcula la Recompensa Intrínseca:
    $$
    R_{intrinseco}=\eta_{Rint}\cdot(ESFU(S')-ESFU(S))
    $$
    **\[Ec. 4.19]**
    * **Desglose de Componentes:**
        * **$\eta_{Rint}$**: Tasa de sensibilidad a la recompensa interna.
        * **$(ESFU(S') - ESFU(S))$**: El cambio en el bienestar fundamental del agente.
        * **$R_{intrinseco}$**: La recompensa (positiva) o castigo (negativo) que el agente se da a sí mismo por haber mejorado o empeorado su situación en términos de sus metas vitales.

    Luego, se calcula el Error de Valor total:
    $$
    \delta_{R}=(R_{externo}+R_{intrinseco})-U(C,S,Metas)
    $$
    **\[Ec. 4.9]**
    * **Desglose de Componentes:**
        * **$R_{externo}$**: Recompensa o castigo tangible recibido del entorno.
        * **$U(C,S,Metas)$**: La Utilidad que se *estimó* para la acción C antes de ejecutarla.
        * **$\delta_{R}$**: Error de predicción del valor. Indica si la acción fue, en conjunto, mejor ($\delta_{R}>0$) o peor ($\delta_{R}<0$) de lo esperado. *(IntPsi: Es la señal fundamental para el aprendizaje por refuerzo de hábitos y estrategias).*

* **Sub-paso 5.2: Aplicación de Reglas de Aprendizaje ($\Delta$)**

    *Interpretación Psicológica:* Una vez que el sistema ha cuantificado su "sorpresa" a través de las señales de error, comienza el proceso de reconfiguración. Esta no es una actualización genérica, sino un conjunto de **reglas de aprendizaje específicas y dirigidas** que modifican los diferentes aspectos de la memoria. Cada regla tiene una función psicológica clara, modelando cómo la experiencia refina nuestra percepción, nuestros sentimientos, nuestros hábitos y nuestras creencias. El aprendizaje se aplica a los Perceptemas que estuvieron activos durante la experiencia ($a_{final,i} > \theta_{learn}$).

---
* **Ajuste de Significación Modular (guiado por Disonancia Perceptémica):**
    * **Propósito:** Re-evaluar el "color emocional" de los componentes de un recuerdo, asignando el cambio a la fuente de la sorpresa.
    * **Paso 1: Calcular Pesos de Asignación de Crédito.** Se calculan los pesos que distribuyen el error afectivo global $\delta_{S}$ al módulo que causó la sorpresa perceptual.
        $$
        W_{learn,mod}^{\prime\prime}=\frac{\delta_{P,mod}}{\sum_{m'\in\mathcal{M}}\delta_{P,m'}+\epsilon}
        $$
        **\[Ec. 4.22]**
        * **$W_{learn,mod}^{\prime\prime}$**: Peso normalizado que representa la "culpabilidad" de cada módulo en la sorpresa total.
    * **Paso 2: Actualizar la Significación Modular.**
        $$
        \vec{s}_{i,mod}\leftarrow\vec{s}_{i,mod}+\eta_{s}\cdot a_{final,i}\cdot W_{learn,mod}^{\prime\prime}\cdot\delta_{S}
        $$
        **\[Ec. 4.10c]**
        * **$\eta_{s}$**: Tasa de aprendizaje afectivo.
        * *(IntPsi: Si una comida ($P_{i}$) generó un malestar inesperado ($\delta_{S}$ negativo) y la disonancia perceptual fue principalmente en el olor ($\delta_{P,olfativo}$ alto), entonces la valoración afectiva del olor de esa comida $(\vec{s}_{i,olfativo})$ se hará más negativa. Es un aprendizaje afectivo preciso y dirigido).*

* **Ajuste de Prototipo Modular:**
    * **Propósito:** Actualizar nuestras "imágenes mentales" para que se parezcan más a la realidad que experimentamos.
    $$
    \vec{p}_{i,mod}\leftarrow\vec{p}_{i,mod}+\eta_{p}\cdot a_{final,i}\cdot(E_{mod}-\vec{p}_{i,mod})
    $$
    **\[Ec. 4.11b]**
    * **$\eta_{p}$**: Tasa de aprendizaje perceptual.
    * **$(E_{mod}-\vec{p}_{i,mod})$**: Vector de error perceptual, que "tira" del prototipo almacenado hacia la percepción real.

* **Ajuste de Valor de Acción (Hábitos):**
    * **Propósito:** Reforzar o debilitar las tendencias a actuar de cierta manera en un contexto determinado.
    $$
    V(C|P_{i})\leftarrow V(C|P_{i})+\eta_{C}\cdot a_{final,i}\cdot\delta_{R}
    $$
    **\[Ec. 4.12]**
    * **$\eta_{C}$**: Tasa de aprendizaje de hábitos.
    * **$\delta_{R}$**: El error de valor total.
    * *(IntPsi: Si una acción en un contexto ($P_{i}$) fue mejor de lo esperado ($\delta_{R}>0$), nuestra tendencia a repetirla en ese contexto aumenta).*

* **Ajuste de Peso (Fuerza de Memoria) Motivado:**
    * **Propósito:** Modular la accesibilidad de las memorias, fortaleciendo las que son importantes y dejando que las irrelevantes se desvanezcan.
    $$
    w_{i}\leftarrow \max(\epsilon_{w},w_{i}+(\eta_{w_{use}}+\eta_{w_{esfu}}\cdot|ESFU(P_{i})|)\cdot a_{final,i}-\eta_{w_{decay}}\cdot w_{i})
    $$
    **\[Ec. 4.13b]**
    * **$\eta_{w_{use}},\eta_{w_{esfu}},\eta_{w_{decay}}$**: Tasas de aprendizaje por uso, por relevancia motivacional y de decaimiento.
    * **$|ESFU(P_{i})|$**: Relevancia motivacional del perceptema.
    * *(IntPsi: Las memorias se fortalecen con el uso y, sobre todo, si son emocionalmente significativas, mientras que se desvanecen con el tiempo).*

* **Ajuste de Asociación Modular:**
    * **Propósito:** Crear y reforzar las conexiones que forman el tejido de nuestro conocimiento, basándose en la co-ocurrencia y la similitud.
    $$
    \Delta A_{ij}=\eta_{A}a_{fi}a_{fj}+\eta_{simP}\sum W_{mod}^{\prime\prime}f(sim(\vec{p}_{im},\vec{p}_{jm}))+\eta_{simS}\sum W_{mod}^{\prime\prime\prime}g(sim(\vec{s}_{im},\vec{s}_{jm}))-\eta_{decayA}A_{ij}
    $$
    **\[Ec. 4.14d]**
    * **$\eta_{A},\eta_{simP},\eta_{simS},\eta_{decayA}$**: Tasas de aprendizaje asociativo Hebbiano, por similitud perceptual, por similitud afectiva y de decaimiento.
    * **$W_{mod}^{\prime\prime},W_{mod}^{\prime\prime\prime}$**: Pesos de importancia modal para la similitud, basados en la saliencia afectiva de los módulos.
    * *(IntPsi: Se crean y refuerzan conexiones entre memorias no solo si ocurren juntas, sino también si se parecen en sus componentes sensoriales o afectivos más significativos).*

* **Aprendizaje Vicario:**
    * **Propósito:** Aprender de las experiencias de otros.
    $$
    \Delta V(C_{propia}|P_{i})=\lambda_{vicario}\cdot\eta_{V}^{\prime}\cdot a_{obs,i}\cdot\delta_{R,vicario}
    $$
    **\[Ec. 4.16]**
    * **$\lambda_{vicario}$**: Factor de realidad ($\in[0,1]$) que atenúa el impacto del aprendizaje observado.
    * **$\eta_{V}^{\prime}$**: Tasa de aprendizaje vicario, modulada por la significación del agente observado ($|ESFU(P_{agente\_observado})|$).
    * **$\delta_{R,vicario}$**: El error de valor vicario, calculado en [Ec. 4.15].
    * **$a_{obs,i}$**: Nivel de activación del Perceptema $P_{i}$ en la mente del observador.
    * *(IntPsi: Aprendemos de otros, pero el impacto es mayor si esa persona es importante para nosotros y siempre menor que el de vivirlo en carne propia).*

* **Aprendizaje de Modelos Internos y de Orden Superior**

    *Interpretación Psicológica General:* Además de aprender sobre el mundo exterior, una mente sofisticada aprende sobre sí misma y sobre las regularidades de su propia operación. Esta sección detalla los mecanismos de meta-aprendizaje que permiten al agente refinar sus modelos internos de predicción, de valor estratégico y de auto-observación. Es el proceso que permite al agente pasar de ser un simple actor en el mundo a ser un estratega y un observador de su propia mente. Se postula como un proceso continuo que opera en segundo plano, análogo a la consolidación de la memoria.

---
* **Aprendizaje del Modelo Predictivo ($M_{pred}$)**

    * **Principio Fundamental:** En la arquitectura del Modelo de los Perceptemas, la función predictiva $M_{pred}$ no es un módulo separado que necesite su propio algoritmo de aprendizaje. En cambio, la capacidad de predecir es una **propiedad emergente de la red asociativa ($\mathbf{A}$)**. Por lo tanto, el "aprendizaje" de $M_{pred}$ es, en realidad, el aprendizaje continuo de las conexiones asociativas que representan secuencias de eventos.

    * **Mecanismo Algorítmico:** La mejora de la predicción se realiza a través de la regla de **Ajuste de Asociación Modular** [Ec. 4.14d]. Cuando una secuencia de eventos ocurre en la realidad (ej: el estado S, caracterizado por el patrón de activación $\vec{a}$, es seguido por la acción $C_{k}$ y luego por el estado $S'$, caracterizado por $\vec{a}'$), el componente Hebbiano de esta regla ($\eta_{A}a_{fi}a_{fj}$) fortalece las conexiones entre los Perceptemas de $\vec{a}$ y los de $\vec{a}'$ (mediados por la activación de $P_{accion\_k}$).
    * *(IntPsi: Psicológicamente, esto es aprender por experiencia directa la secuencia de causa y efecto. Si cada vez que realizo la acción "tocar la estufa caliente" ($P_{i}+P_{accion}$), experimento la sensación de "dolor" ($P_{j}$), la conexión entre "tocar estufa" y "dolor" se vuelve extremadamente fuerte. La próxima vez que esté en la situación "tocar estufa", mi predicción asociativa inconsciente [Ec. 4.17] evocará inmediatamente el Perceptema de "dolor", generando una predicción de $S_{pred}^{\prime}$ muy negativa).*

---
* **Aprendizaje de la Función de Valor de Estado Meta ($V_{ESFU}$)**

    * **Principio Fundamental:** La función $V_{ESFU}(S)$ estima el valor estratégico a largo plazo de estar en un estado afectivo-cognitivo S. Como no podemos saber este valor de antemano, debe ser aprendido a través de la experiencia, utilizando los principios del Aprendizaje por Refuerzo, específicamente el **Aprendizaje por Diferencias Temporales (TD-Learning)**. La idea es que el valor de un estado actual puede ser mejor estimado observando la recompensa inmediata que se obtiene y el valor del estado al que se llega.

    * **Mecanismo Algorítmico:**
        1.  **Arquitectura:** Como se definió en la Sección 4.1, $V_{ESFU}$ se implementa como un aproximador de función, idealmente una red neuronal (MLP), que toma un vector S como entrada y devuelve un escalar entre -1 y +1.
        2.  **Regla de Actualización (TD-Learning):** Después de cada transición $S\rightarrow S'$, los pesos de la red neuronal $V_{ESFU}$ se actualizan para minimizar el "error de predicción de valor". La regla de actualización para el valor del estado S es:
            $$
            V_{ESFU}(S)\leftarrow V_{ESFU}(S)+\eta_{VESFU}\cdot\delta_{V_{ESFU}}
            $$
            Donde el error TD ($\delta_{V_{ESFU}}$) se calcula como:
            $$
            \delta_{V_{ESFU}}=(R_{intrinseco}+\gamma_{disc}\cdot V_{ESFU}(S'))-V_{ESFU}(S)
            $$
            * **$V_{ESFU}(S)$**: Es la **predicción antigua** del valor a largo plazo de estar en el estado S.
            * **$R_{intrinseco}$**: La **recompensa inmediata** que se obtuvo en esta transición, calculada por el progreso FUP/FUN [Ec. 4.19].
            * **$\gamma_{disc}$**: El **factor de descuento** ($0\le\gamma_{disc}<1$). Es un parámetro que representa la "paciencia" o la previsión del agente. Un $\gamma_{disc}$ cercano a 1 significa que las recompensas futuras son casi tan importantes como las presentes. Un $\gamma_{disc}$ cercano a 0 significa que el agente es muy cortoplacista.
            * **$V_{ESFU}(S')$**: La **predicción actual** del valor a largo plazo del *siguiente* estado, $S'$.
            * **$(R_{intrinseco}+\gamma_{disc}\cdot V_{ESFU}(S'))$**: Este término es el **"TD Target"**, una estimación nueva y mejorada del valor que *debería* tener el estado S. Se compone de la recompensa real inmediata más la estimación del valor de todo el futuro a partir del siguiente estado.
            * **$\eta_{VESFU}$**: La **tasa de aprendizaje** para esta función de valor.
            * **Actualización de Red:** Si $V_{ESFU}$ es una red neuronal, este error escalar $\delta_{V_{ESFU}}$ se usa para calcular una función de pérdida (ej: Error Cuadrático Medio, $Loss=(\delta_{V_{ESFU}})^{2}$) y el gradiente de esta pérdida se retropropaga para ajustar los pesos de la red.
    * *(IntPsi: Esto es aprender la "sabiduría estratégica". Si estoy en un estado de "esfuerzo estudiando" (S), que puede ser ligeramente negativo, pero consistentemente me lleva a un estado de "logro y satisfacción" ($S'$) que tiene un alto valor $V_{ESFU}$ aprendido, mi mente actualizará el valor de "esfuerzo estudiando" para que sea menos negativo o incluso positivo, porque aprende que es un peldaño hacia un estado vitalmente deseable (FUP). Es el mecanismo que nos permite valorar el esfuerzo y el sacrificio).*

---
* **Aprendizaje de Perceptemas de Orden Superior ($P_{meta-emotion}, P_{regla}$)**
    * **Principio Fundamental:** El agente aprende sobre las regularidades de su propia experiencia interna y del lenguaje a través de procesos de **abstracción** que operan continuamente en segundo plano, análogos a la consolidación de la memoria.

    * **Algoritmo para $P_{meta-emotion}$ (Clustering Afectivo):**
        1.  **Recolección de Datos:** El sistema mantiene un historial de los estados S más significativos que ha experimentado ($S_{historia}$).
        2.  **Clustering:** Periódicamente, aplica un algoritmo de clustering (ej: DBSCAN) a $ S_{historia}$ para identificar "climas emocionales" recurrentes.
        3.  **Formación de $P_{meta-emotion}$:** Por cada cluster significativo, se crea un nuevo $P_{meta-emotion,k}$.
        * **Detalle de la Creación del Nuevo Perceptema:**
            * **ID:** Se asigna un nuevo índice, $N+1$.
            * **Prototipo Perceptual ($\mathbf{P}_{meta,k}$):** El prototipo clave de este Perceptema no es sensorial, sino afectivo. Se almacena en el módulo interoceptivo o en un módulo "meta" especial. Su vector, $\vec{p}_{meta,k,int}$, es el **centroide del cluster** (el vector promedio de todos los S en ese grupo). El resto de sus prototipos sensoriales se inicializan a cero.
            * **Significación Intrínseca ($\mathbf{S}_{meta,k}$):** La significación de este Perceptema representa cómo se siente el agente *acerca de tener esa emoción*. Se puede inicializar basándose en el **ESFU promedio** de los estados S que componen el cluster. Si el ESFU promedio es muy negativo (como en un cluster de "pánico"), la Valencia del $\vec{s}_{meta,k,int}$ se inicializará como negativa.
            * **Asociaciones ($\mathbf{A}$):** Se crean conexiones débiles entre el nuevo $P_{meta-emotion,k}$ y los Perceptemas de eventos concretos que contribuyeron significativamente a los estados S de su cluster.
            * **Peso (w) y Tendencias Conductuales ($\mathbf{C}$):** Se inicializan con valores bajos o neutros.
    * *(IntPsi: Modela el desarrollo de la inteligencia emocional. A través de la experiencia, aprendemos a reconocer y categorizar nuestros propios patrones afectivos complejos, dándoles etiquetas como "ansiedad", "nostalgia" o "determinación", lo que nos permite reflexionar sobre ellos).*

    * **Algoritmo para $P_{regla}$ (Minería de Secuencias):**
        1.  **Recolección y Categorización:** El sistema almacena trazas de secuencias de activación y, en paralelo, aprende a categorizarlos (ej: $P_{perro}\rightarrow P_{sustantivo})$ mediante clustering contextual.
        2.  **Minería de Patrones:** Un algoritmo de minería de secuencias analiza las trazas de **categorías** para encontrar patrones frecuentes y fiables.
        3.  **Formación de $P_{regla}$:** Cuando un patrón supera un conjunto de umbrales estadísticos de frecuencia y fiabilidad, el sistema abstrae esta regularidad y crea un nuevo $P_{regla}$.
        * **Detalle de la Creación del Nuevo Perceptema:**
            * **ID:** Se asigna un nuevo índice, $N+1$.
            * **Prototipo Perceptual ($\mathbf{P}_{regla}$):** Es nulo o vacío. Este Perceptema es puramente conceptual.
            * **Significación Intrínseca ($\mathbf{S}_{regla}$):** Se inicializa como neutra. Su valor se aprende con el tiempo, volviéndose positiva si seguir la regla lleva a resultados FUP (ej: comunicación exitosa).
            * **Asociaciones ($\mathbf{A}$):** Su función se define por las conexiones fuertes y ordenadas que forma con los Perceptemas de categoría que componen la regla, codificando la relación secuencial o lógica.
            * **Peso (w) y Tendencias Conductuales ($\mathbf{C}$):** Se inicializan con valores bajos o neutros.
    * *(IntPsi: Modela cómo aprendemos las reglas del mundo (desde la gramática hasta las normas sociales) por inducción, detectando las regularidades en el flujo de nuestra experiencia).*

* **Plasticidad Estructural (Creación y Olvido de Perceptemas)**

    *Interpretación Psicológica General:* Una mente verdaderamente adaptativa no solo refina sus conocimientos existentes, sino que también altera la estructura misma de su memoria. La plasticidad estructural modela dos procesos fundamentales: la capacidad de aprender algo completamente nuevo y la capacidad de olvidar lo que ya no es relevante. Esto dota a la red X de un ciclo de vida dinámico, permitiéndole crecer, reorganizarse y optimizarse continuamente.

---
* **Creación de Nuevos Perceptemas (Aprendizaje de Novedad):**
    * **Principio Fundamental:** Modela cómo formamos recuerdos para experiencias únicas o aprendemos conceptos que no encajan en nuestras categorías existentes. Es la respuesta del sistema a la novedad radical.
    * **Mecanismo Algorítmico:**
        
        1.  **Detección de Novedad:** Después de la Etapa 1 (Activación), el sistema evalúa la similitud global atendida ($sim_{i,global}$) del estímulo actual E con el Perceptema existente más parecido ($P_{best\_match}$).
        2.  **Condición de Creación:** Si esta similitud máxima no supera un **umbral de novedad ($\theta_{novedad}$)**, el sistema considera la experiencia como suficientemente nueva para justificar una nueva representación.
            ```
            if max_i(sim_{i,global}) < θ_{novedad} then Create_New_Perceptema(E, S)
            ```
        3.  **Proceso de Creación (`Create_New_Perceptema`):**
            * Se añade un nuevo nodo $P_{N+1}$ a la red X.
            * Sus prototipos modulares ($\mathbf{P}_{N+1}$) se inicializan a partir del estímulo actual (E).
            * Sus significaciones modulares ($\mathbf{S}_{N+1}$) se inicializan a partir del estado de Significación (S) que esa novedad provocó.
            * Su peso ($w_{N+1}$) se inicializa con un valor bajo pero no nulo.
            * Inicialmente, no tiene conexiones asociativas fuertes, naciendo como un Perceptema "neutro" o "en limbo" que adquirirá su significado pleno a través de futuras asociaciones.

---
* **Eliminación de Perceptemas (Olvido Estructural por Desuso):**
    * **Principio Fundamental:** Modela el olvido no como un fallo, sino como un mecanismo adaptativo de "limpieza" que evita la saturación de la red con información irrelevante y mantiene la eficiencia de la recuperación de memoria.
    * **Mecanismo Algorítmgico:**
        
        1.  **Decaimiento del Peso:** La regla de aprendizaje del peso ($w_{i}$) [Ec. 4.13b] incluye un término de decaimiento ($-\eta_{w_{decay}}\cdot w_{i}$). Los Perceptemas que no se activan con frecuencia ven su peso disminuir gradualmente. Psicológicamente, esto es un recuerdo que se "desvanece".
        2.  **Condición de Poda:** Periódicamente, el sistema escanea la red. Si el peso de un Perceptema ha caído por debajo de un **umbral de olvido ($\theta_{olvido}$)**, se considera obsoleto.
            ```
            if w_{i} < θ_{olvido} then Prune_Perceptema(P_i)
            ```
        3.  **Proceso de Poda (`Prune_Perceptema`):**
            * Se elimina el nodo del Perceptema $P_{i}$ del conjunto X.
            * Se eliminan todas las conexiones asociativas entrantes y salientes de ese Perceptema de la matriz A (es decir, todas las $A_{i*}$ y $A_{*i}$ ).

### 5. Ejemplo de Simulación: "El Conflicto de la Muñeca" (Análisis Técnico v7.2)

*(Esta sección ilustra el funcionamiento integrado del Ciclo del Perceptema v7.2 a través de un ejemplo narrativo. El objetivo es mostrar cómo los mecanismos formales descritos en la Sección 4, incluyendo la cognición avanzada, se combinan para producir un comportamiento complejo y psicológicamente plausible).*

#### 5.1 Escenario y Configuración Inicial

* **Agente:** Ana, una niña de 7 años. Su sistema motivacional FUP está orientado hacia la seguridad, el juego, la conexión afectiva y la posesión de objetos valiosos. Su FUN está orientado a evitar el dolor, la pérdida y el conflicto social.

* **Contexto:** Ana está en su habitación jugando tranquilamente con su muñeca nueva y favorita. Su primo, Leo (8 años), con quien ha tenido disputas anteriores por juguetes, entra en la habitación.

* **Estado Inicial de la Red $X$ de Ana:**
    Para esta simulación, nos enfocaremos en un subconjunto de Perceptemas clave que asumimos existen en la red de Ana y que son relevantes para la situación.

    * **$P_{1}$: Perceptema de "Leo" ($P_{leo}$)**
        * **Descripción:** Representa el concepto general que Ana tiene de su primo Leo, formado a partir de interacciones pasadas, muchas de ellas conflictivas.
        * **Prototipos $\mathbf{P}_1$:** Contiene un prototipo visual fuerte del rostro de Leo ($\vec{p}_{1,vis}$) y un prototipo auditivo de su tono de voz, a menudo demandante ($\vec{p}_{1,aud}$).
        * **Significaciones $\mathbf{S}_1$:** Sus significaciones modulares reflejan la ambivalencia. La visual puede ser neutra-negativa ($\vec{s}_{1,vis}$), pero la auditiva es claramente negativa ($\vec{s}_{1,aud}$ con Valencia y Control bajos). La significación global integrada, $\vec{s}_{1,global}$, es negativa.
        * **ESFU($P_1$):** Moderadamente negativo (ej: -0.6), ya que Leo es una fuente recurrente de conflicto que la aleja de su FUP de juego tranquilo.
        * **Peso ($w_1$):** Alto (ej: 0.9), ya que las interacciones son frecuentes e intensas.
        * **Tendencias $\mathbf{C}_1$:** Alto valor para acciones defensivas como "ignorar" o "proteger mis cosas".

    * **$P_{2}$: Perceptema de "Mi Muñeca Nueva" ($P_{muñeca}$)**
        * **Descripción:** Representa su juguete favorito actual.
        * **Prototipos $\mathbf{P}_2$:** Prototipos muy detallados en los módulos visual ($\vec{p}_{2,vis}$) y táctil ($\vec{p}_{2,tac}$).
        * **Significaciones $\mathbf{S}_2$:** Todos sus módulos tienen una significación fuertemente positiva (alta Valencia).
        * **ESFU($P_2$):** Muy alto y positivo (ej: +0.8), ya que el juego con la muñeca es una actividad central para su FUP actual.
        * **Peso ($w_2$):** Alto (ej: 0.8) debido a la novedad y el uso frecuente.
        * **Tendencias $\mathbf{C}_2$:** Alto valor para acciones como "abrazar", "cuidar", "jugar".

    * **$P_{3}$: Perceptema de "Conflicto por Juguetes" ($P_{conflicto}$)**
        * **Descripción:** Una memoria episódica generalizada de situaciones pasadas donde ha tenido que disputar un juguete, probablemente con Leo.
        * **Prototipos $\mathbf{P}_3$:** Prototipos fuertes en módulos interoceptivos ($\vec{p}_{3,int}$ representando la tensión corporal) y propioceptivos ($\vec{p}_{3,pro}$ representando la acción de aferrarse a un objeto).
        * **Significaciones $\mathbf{S}_3$:** Significaciones modulares fuertemente negativas en todos los aspectos, especialmente el interoceptivo.
        * **ESFU($P_3$):** Muy alto y negativo (ej: -0.9), ya que representa una amenaza directa a su FUP de seguridad y juego.
        * **Peso ($w_3$):** Muy alto (ej: 0.95) debido a su intensidad emocional y repetición.
        * **Tendencias $\mathbf{C}_3$:** Valor altísimo para la acción "proteger/no soltar".

    * **Asociaciones ($\mathbf{A}$):** Existe una fuerte conexión asociativa bidireccional aprendida entre $P_{leo}$ y $P_{conflicto}$ ($A_{1,3}$ y $A_{3,1}$ son altas).

#### 5.2 Trazado del Ciclo: "¡Quiero esa muñeca!"

*(A continuación, se traza un ciclo completo del modelo, desde la percepción hasta el aprendizaje, siguiendo la experiencia de Ana. Esta versión ilustra la interacción constante entre el flujo reactivo-afectivo y el flujo deliberativo-lógico).*

---
* **Escena 1: Juego Tranquilo**
    * **Narrativa:** Ana juega felizmente. Su ciclo opera en equilibrio. El Estímulo Modular $\mathbf{E}$ está dominado por los prototipos de su muñeca, activando principalmente el $P_{muñeca}$ y Perceptemas asociados a la seguridad.
    * **Análisis Interno:** El estado de Significación $S$ resultante tiene una alta Valencia positiva y un bajo Arousal (calma, bienestar FUP). La "intensidad de la necesidad" es prácticamente nula. Por lo tanto, aunque el flujo deliberativo está latente, su "volumen" es mínimo. La decisión de "continuar jugando" es tomada por el sistema reactivo de forma fluida y eficiente, ya que tiene una altísima Utilidad y no hay conflicto que resolver. El aprendizaje es de mera consolidación.

* **Escena 2: El Estímulo Perturbador y la Interpretación**
    * **Narrativa:** Leo entra. Su semblante cambia y su juego se detiene. Su mente procesa la nueva situación.
    * **Análisis Interno:** La presencia de Leo dispara la activación masiva de $P_{leo}$, que a su vez evoca por asociación el $P_{conflicto}$. El estado $S$ emergente se vuelve negativo y de alto arousal (ansiedad). Este cambio drástico crea una **"necesidad"** intensa de resolver la incertidumbre. En respuesta, el Control Ejecutivo de Ana **aumenta la intensidad del flujo deliberativo**. Su mente no solo "siente" miedo, sino que comienza a simular activamente en segundo plano: "¿Qué quiere? ¿Viene a por mi muñeca? ¿Qué pasará si lo ignoro?". El pensamiento activo ya ha comenzado.

* **Escena 3: El Conflicto y la Decisión de Doble Vía**
    * **Narrativa:** Leo dice "¡Quiero esa muñeca!". La amenaza es explícita. La mente de Ana debe tomar una decisión rápida.
    * **Análisis Interno:** El estímulo auditivo maximiza la activación de $P_{conflicto}$. El estado $S$ es de alarma máxima (alto FUN). El Control Ejecutivo orquesta una **búsqueda de doble vía en paralelo**:
        1.  **La Vía Afectiva:** Guiada por el ESFU, simula el inmenso dolor de perder la muñeca ($P_{muñeca}$ es un FUP enorme). La conclusión de esta vía es una respuesta visceral y protectora: la acción $C_{afectivo}$ es "proteger y gritar ¡NO!".
        2.  **La Vía Lógica (Social):** En paralelo, el sistema activa reglas sociales aprendidas, como $P_{regla\_"compartir\_es\_bueno"}$. La simulación de esta vía podría llevar a la conclusión "Debería cederla para evitar una pelea", que sería la acción $C_{lógico}$.
    * **Meta-Decisión:** Ana experimenta un conflicto interno real. Su Control Ejecutivo debe arbitrar entre las dos conclusiones. Se calcula la **Meta-Utilidad Deliberativa ($U_{final}$)** para ambas opciones [Ec. 4.7b]. Aunque "ceder" puede tener cierta validez social ($\text{ValidezFormal}$), la enorme carga negativa del ESFU predicho para la pérdida de la muñeca hace que su $U_{final}$ sea muy bajo. Por el contrario, la acción "proteger", aunque socialmente conflictiva, previene una catástrofe en su sistema de valores FUP. La **Utilidad de la vía afectiva gana la competencia**. La acción seleccionada es $C$ = "proteger la muñeca".

* **Escena 4: Consecuencia y Aprendizaje Adaptativo**
    * **Narrativa:** Ana grita "¡Es mía!". La madre interviene, resolviendo el conflicto a su favor. El nuevo estado es de alivio y seguridad.
    * **Análisis Interno:** El resultado (intervención materna + conservación del juguete) es un feedback fuertemente positivo ($R_{ext}$ y $R_{intrínseco}$ altos). El **error de valor $\delta_R$** es masivamente positivo. El aprendizaje ($\Delta$) es profundo:
        * **Aprendizaje de Primer Orden:** El valor de la estrategia "proteger y vocalizar" ($V(C_{proteger}|P_{conflicto})$) se ve fuertemente reforzado.
        * **Aprendizaje de Segundo Orden (Meta-aprendizaje):** El sistema también aprende sobre su propio proceso de decisión. Aprende que, en contextos de conflicto con Leo por un objeto valioso, la estrategia de **darle más peso a la conclusión de la vía afectiva** fue exitosa. Esto podría recalibrar sutilmente el parámetro $\kappa$ (índice de racionalidad) para futuras interacciones similares, haciendo que Ana confíe más en su "instinto" en este tipo de situaciones.

*(Este ciclo ilustra cómo el modelo pasa de la percepción a una compleja deliberación interna, a una decisión basada en la competencia de valores y, finalmente, a un aprendizaje que refina no solo la conducta, sino la propia estrategia de pensamiento del agente).*

### 6. Comunicación Interpersonal como Igualación Perceptémica (Marco MAS-MP)

*(Esta sección detalla cómo la arquitectura del Modelo de Perceptemas se extiende naturalmente para explicar la comunicación y la interacción social. Se introduce el concepto de "Igualación Perceptémica" como el proceso fundamental que subyace al entendimiento mutuo).*

#### 6.1 Fundamento: Del Agente Individual al Sistema Multi-Agente (MAS-MP)

Hasta ahora, hemos detallado la arquitectura y la dinámica de una mente individual. Sin embargo, la inteligencia humana es inseparable de su naturaleza social. Para abordar este dominio, el Modelo de Perceptemas se extiende a un **Sistema Multi-Agente (MAS-MP)**. La premisa fundamental es que no se necesitan nuevos mecanismos cognitivos para explicar la interacción social; en su lugar, los fenómenos sociales complejos, como la comunicación, la formación de normas y la cultura, emergen de la interacción dinámica entre múltiples agentes, cada uno de los cuales opera según los principios del Ciclo del Perceptema.

La interacción entre dos o más agentes MP se convierte en un sistema acoplado, donde la acción ($C_{A}$) de un agente A se convierte en parte del estímulo ($\mathbf{E}_{B}$) para un agente B. La respuesta de B ($C_{B}$) se convierte, a su vez, en un estímulo para A ($\mathbf{E}_{A}$), creando un bucle de feedback continuo.

El propósito fundamental de la comunicación en este marco no es la simple transmisión de información, sino un proceso de **Igualación Perceptémica**: un intento de que el estado de significación ($S_{B}$) generado en B a partir del mensaje de A sea lo más parecido posible al estado de significación original de A ($S_{A}$). El éxito o fracaso de este proceso, medido a través de los errores de predicción y las recompensas intrínsecas, impulsa el aprendizaje y la adaptación social.

#### 6.2 El Proceso Comunicativo Básico en MAS-MP

Para ilustrar la dinámica, consideremos un intercambio fundamental entre dos agentes, A (el emisor) y B (el receptor), ambos operando bajo los principios del MP. El proceso se desarrolla en un bucle de acción y percepción que entrelaza sus ciclos cognitivos individuales.

1.  **Intención Comunicativa (Ciclo Interno del Agente A):**
    * El proceso en A comienza con un estado interno $S_{A}$ y una meta (implícita o explícita) que requiere comunicación (ej: informar, persuadir, conectar socialmente).
    * En la Etapa 3 de su ciclo, el agente A evalúa sus posibles acciones comunicativas ($C_{A}$). Calcula la Utilidad (U) для каждой опции (ej: "decir X", "sonreír", "permanecer en silencio"). La acción seleccionada, $C_{A}$, será aquella que maximice la utilidad, balanceando el valor inmediato (coherencia con $S_{A}$ y hábitos) y el valor futuro predicho (la probabilidad de que la acción acerque a A a su meta FUP).

2.  **Ejecución y Percepción ($A\rightarrow B$):**
    * En la Etapa 4, A ejecuta la acción $C_{A}$. Esta acción se manifiesta en el entorno compartido como un conjunto de señales físicas.
    * Estas señales se convierten en el **Estímulo Modular ($\mathbf{E}_{B}$)** para el agente B. Es crucial entender que $\mathbf{E}_{B}$ es multimodal: no solo contiene el componente auditivo de las palabras ($E_{B,aud}$), sino también el visual de la expresión facial y los gestos ($E_{B,vis}$), y el tono afectivo de la voz (también en $E_{B,aud}$).

3.  **Interpretación Subjetiva (Ciclo Interno del Agente B):**
    * El agente B procesa $\mathbf{E}_{B}$ a través de su propio ciclo (Etapa 1 y 2). Compara el estímulo con su propia y única red de Perceptemas $X_{B}$.
    * Su mecanismo de atención ($W_{att,B}$) prioriza los módulos sensoriales basándose en sus propias metas y significaciones aprendidas.
    * La activación se propaga por su red asociativa ($\mathbf{A}_{B}$), evocando su propio fondo contextual.
    * Como resultado, emerge una **Significación Global $S_{B}$**, que es la **interpretación subjetiva** que B construye del mensaje de A. Debido a que $X_{A}$ y $X_{B}$ son diferentes, $S_{B}$ no es necesariamente igual a $S_{A}$. Este es el origen de los malentendidos.

4.  **Respuesta (Ciclo Interno del Agente B):**
    * El agente B, ahora en su propio estado $S_{B}$, selecciona una acción de respuesta $C_{B}$ basándose en la utilidad que calcula para sus propias opciones, en función de sus propias metas FUP/FUN.

5.  **Feedback y Aprendizaje ($B\rightarrow A$):**
    * La acción de respuesta de B, $C_{B}$, se convierte en un nuevo estímulo $\mathbf{E}_{A}$ para el agente A, cerrando el bucle.
    * A procesa este feedback y genera un nuevo estado $S'_{A}$. Ahora puede calcular los errores de predicción: ¿El estado resultante $S'_{A}$ coincide con el que esperaba? ¿La respuesta de B le ayudó a alcanzar su meta FUP?
    * Estos errores ($\delta_{S},\delta_{R},\delta_{P}$) impulsan el aprendizaje ($\Delta_{A}$), modificando la red de A. Por ejemplo, A puede ajustar la significación de su Perceptema sobre B ($P_{agente\_B}$) o el valor esperado de su acción comunicativa original ($V(C_{A}|P_{i})$).

Este bucle iterativo de intención $\rightarrow$ acción $\rightarrow$ percepción $\rightarrow$ interpretación $\rightarrow$ respuesta $\rightarrow$ feedback $\rightarrow$ aprendizaje es el motor fundamental de la comunicación y la adaptación social en el marco MAS-MP.

#### 6.3 Igualación Perceptémica como Proceso Emergente

El propósito fundamental de la comunicación, en el marco del MP, no es una simple transferencia de datos, sino un proceso mucho más profundo y complejo: la **Igualación Perceptémica**. Este concepto se define como el grado de similitud o alineación entre los estados de Significación Global del emisor ($S_{A}$) y del receptor ($S_{B}$) con respecto al tema de la comunicación. Un entendimiento mutuo exitoso ocurre cuando la acción comunicativa de A ($C_{A}$) logra evocar en B un estado interno ($S_{B}$) que es funcionalmente equivalente o muy similar al estado original de A.

Es crucial entender que esta igualación no está garantizada; es una **propiedad emergente y dinámica** de la interacción. No es algo que se "envía", sino algo que se "co-construye" y se negocia a través del bucle comunicativo. El éxito o fracaso de este proceso depende de varios factores clave, todos modelables dentro de la arquitectura:

1.  **Similitud de las Redes de Experiencia ($X_{A}$ vs. $X_{B}$):** Cuanto más se parezcan las redes de memoria de los agentes —debido a experiencias compartidas, una cultura común, un lenguaje idéntico o una relación cercana—, más probable es que un mismo estímulo ($\mathbf{E}$) active Perceptemas y asociaciones similares en ambos, facilitando la alineación de sus estados S.
2.  **Claridad de la Acción Comunicativa ($C_{A}$):** Las acciones comunicativas ambiguas, vagas o contradictorias (ej: palabras que no coinciden con el lenguaje no verbal) son más difíciles de interpretar, lo que aumenta la probabilidad de que $S_{B}$ diverja de $S_{A}$.
3.  **Estado y Foco Atencional del Receptor:** El estado interno del receptor ($S_{B,inicial}$) antes de la comunicación actúa como un "filtro". Si B ya está en un estado de ira o distracción, su interpretación del mensaje de A estará fuertemente sesgada por ese estado preexistente.
4.  **Motivación para la Coordinación:** El proceso de igualación es más exitoso cuando ambos agentes comparten una meta FUP de "conectar" o "coordinar". Esta motivación impulsa al emisor a ser más claro y al receptor a ser más caritativo en su interpretación, y a ambos a invertir el esfuerzo cognitivo necesario para reparar los malentendidos.

El mecanismo clave para lograr la igualación a largo plazo es el **aprendizaje adaptativo ($\Delta$)**. A través de interacciones repetidas, el feedback constante sobre el éxito o fracaso de la comunicación permite a los agentes refinar sus modelos internos. El agente A aprende qué acciones comunicativas son más efectivas para evocar el estado deseado en B, mientras que B refina su modelo del agente A ($P_{agente\_A}$), aprendiendo a interpretar mejor sus intenciones y patrones de comunicación. Con el tiempo, este aprendizaje mutuo puede llevar a una **convergencia** de sus representaciones relevantes, haciendo la comunicación cada vez más fluida y eficiente.

#### 6.4 Implicaciones

La conceptualización de la comunicación como un proceso de **Igualación Perceptémica** dentro de un sistema multi-agente (MAS-MP) tiene implicaciones profundas y de gran alcance, tanto para la psicología teórica como para el desarrollo de inteligencia artificial socialmente competente. Este marco proporciona una herramienta computacional sin precedentes para simular y analizar la complejidad de la interacción humana.

* **Construcción Conjunta de Significado:** Este enfoque demuestra formalmente que el significado no es una propiedad estática de las palabras, sino un fenómeno que se **negocia y co-construye dinámicamente** en la interacción. El significado de un mensaje no es lo que el emisor "envía", sino el estado interno que el receptor "construye" en respuesta, el cual es a su vez influenciado por la respuesta anticipada del emisor.

* **Análisis de Malentendidos:** El modelo ofrece un vocabulario preciso para diagnosticar las fuentes de los fallos comunicativos. Un malentendido puede surgir de:
    * **Diferencias en las Redes de Experiencia ($X_{A}\ne X_{B}$):** Los agentes tienen historias y asociaciones diferentes, por lo que una misma palabra evoca "fondos" contextuales distintos.
    * **Diferencias en el Estado Actual ($S_{A,inicial}\ne S_{B,inicial}$):** El estado anímico del receptor puede sesgar completamente la interpretación de un mensaje neutro.
    * **Diferencias en los Sistemas de Valores ($ESFU_{A}\ne ESFU_{B}$):** Lo que es motivacionalmente relevante para uno puede ser trivial para el otro, causando una atención y una interpretación divergentes.

* **Modelado de Persuasión e Influencia:** La persuasión puede modelarse como un proceso en el que un agente A elige estratégicamente sus acciones comunicativas ($C_{A}$) con el objetivo explícito de activar en B un conjunto específico de Perceptemas que generen un estado $S_{B}$ deseado por A, o incluso que induzcan un aprendizaje ($\Delta_{B}$) que modifique la red $X_{B}$ de B de forma permanente.

* **Bases para la Empatía Computacional:** La empatía se puede formalizar dentro de este marco. La **empatía cognitiva** sería la capacidad del agente A de usar su Perceptema del otro ($P_{agente\_B}$) para simular en su Modo Deliberativo la probable cadena de activación que una situación generaría en B. La **empatía afectiva** sería el grado en que el estado resultante de esa simulación ($S'_{sim,B}$) influye en el propio estado de A ($S_{A}$).

* **Dinámica de Relaciones:** El modelo permite simular la **evolución de las relaciones a largo plazo**. La historia de interacciones comunicativas exitosas (que generan recompensas intrínsecas de conexión, FUP) o fallidas (que generan estados FUN) actualiza continuamente la significación ($\mathbf{S}_{agente\_B}$) y las asociaciones del Perceptema que representa al otro. De esta manera, se puede modelar la construcción gradual de la confianza, la intimidad, el resentimiento o el conflicto.

### 7. Notas sobre Implementación Computacional

*(Esta sección discute consideraciones prácticas para traducir la arquitectura formal del MP en un software funcional. No presenta código completo, sino una guía sobre la estructura y los desafíos de una posible implementación de referencia).*

#### 7.1 Referencia al Módulo Python

Para concretar la especificación formal, se hace referencia a un módulo de implementación conceptual en Python denominado `perceptema_model_v7.2_conceptual.py`. Este módulo no pretende ser una librería optimizada para producción, sino un **"andamio" o "plano en código"** que traduce la arquitectura teórica en clases y funciones de Python. Su propósito es servir como una guía clara para los desarrolladores e investigadores que deseen implementar y experimentar con el modelo.

La estructura de este módulo hipotético se basaría en dos clases principales:

1.  **`class Perceptema:`**
    * Representa un único nodo $P_{i}$ en la red.
    * **Atributos:** Sus atributos se corresponderían directamente con los componentes definidos en la Sección 4.1:
        * `self.id (int)`: Identificador único del Perceptema.
        * `self.prototypes (dict)`: Un diccionario donde las claves son las modalidades (mod) y los valores son los vectores NumPy ($\vec{p}_{i,mod}$) que representan los prototipos perceptuales.
        * `self.significances (dict)`: Un diccionario análogo para las significaciones modulares ($\vec{s}_{i,mod}$).
        * `self.action_values (dict)`: Un diccionario que representa $\mathbf{C}_{i}$, mapeando acciones ($C_{k}$) a su valor aprendido ($V(C_{k}|P_{i})$).
        * `self.weight (float)`: El peso $w_{i}$.
        * `self.timestamp (float)`: La marca de tiempo $t_{i}$.

2.  **`class ExperienceNetwork:`**
    * Representa la red completa X y gestiona la dinámica del ciclo.
    * **Atributos:**
        * `self.perceptemas (dict)`: Un diccionario que mapea IDs a los objetos `Perceptema`.
        * `self.associations (scipy.sparse_matrix)`: La matriz de adyacencia $\mathbf{A}$, implementada como una matriz dispersa por eficiencia.
        * `self.parameters (dict)`: Un diccionario que contiene todos los hiperparámetros del modelo (η, β, α, θ, etc.).
    * **Métodos Principales:** Implementaría las etapas del ciclo:
        * `run_cycle(E_modular)`: El método principal que ejecuta un ciclo completo.
        * `_stage1_perceive_and_activate (E_modular)`: Implementaría las Ecuaciones 4.1 a 4.4.
        * `_stage2_emerge_significance (a_final)`: Implementaría la Ec. 4.5c.
        * `_stage3_select_action(S, a_final)`: Implementaría la predicción, el cálculo de utilidad y la selección. Incluiría una llamada al `_run_deliberative_mode` si se cumplen las condiciones.
        * `_stage5_learn (transition_data)`: Implementaría todas las reglas de aprendizaje ($\Delta$) de la Sección 4.2.5.

Este módulo serviría como la implementación de referencia para validar y experimentar con la dinámica del MP.

#### 7.2 Estado de Implementación

Es fundamental clarificar el estado actual de la implementación del Modelo de Perceptemas. La totalidad de la arquitectura descrita en este documento es una **especificación conceptual y algorítmica detallada**, no una librería de software ya funcional y optimizada. Constituye un plano de ingeniería completo listo para ser implementado, pero la implementación en sí misma es un proyecto de investigación y desarrollo sustancial.

El estado se puede desglosar de la siguiente manera:

* **Componentes con Algoritmo Directamente Implementable:**
    * El Ciclo Reactivo básico (Etapas 1-5) está definido con ecuaciones que pueden ser traducidas a código de forma relativamente directa. Esto incluye el cálculo de similitud, atención, activación, emergencia de significación y las reglas de aprendizaje paramétrico ($\Delta\vec{p}$, $\Delta\vec{s}$, $\Delta V$, $\Delta w$, $\Delta A$).

* **Componentes con Propuesta Algorítmica Avanzada (Desafíos de Implementación):**
    * **Función de Valor de Estado Meta ($V_{ESFU}$):** Aunque hemos propuesto un algoritmo claro (MLP entrenado con TD-learning), su implementación requiere experiencia en el diseño, entrenamiento y ajuste de redes neuronales como aproximadores de función.
    * **Modo Deliberativo:** El algoritmo de búsqueda heurística de doble vía es un plano sólido, pero su implementación es compleja. Requiere un manejo cuidadoso de las estructuras de datos (cola de prioridad, grafos de estado) y la implementación de las "acciones internas" ($C_{int}$), que son en sí mismas funciones complejas.
    * **Aprendizaje Vicario:** El algoritmo detallado depende de sub-módulos de inferencia social (InferAction, InferOutcome). Implementar estos sub-módulos para que reconozcan acciones y emociones a partir de datos sensoriales crudos (video, audio) requeriría el uso de modelos avanzados de Machine Learning (ej: modelos de Computer Vision y Procesamiento de Audio), posiblemente pre-entrenados.
    * **Aprendizaje de Orden Superior ($P_{meta-emotion}$, $P_{regla}$):** Los algoritmos de clustering y minería de secuencias propuestos son estándar en la ciencia de datos, pero su integración eficiente como un proceso de consolidación continuo o en segundo plano dentro del agente es un desafío de diseño de software significativo.

En resumen, el MP ha superado la fase de ser una mera teoría conceptual. Ahora es un diseño algorítmico detallado, pero la transición de este diseño a un software robusto, escalable y validado es el principal trabajo futuro.

#### 7.3 Consideraciones

La implementación del Modelo de Perceptemas, aunque algorítmicamente especificada a nivel conceptual, presenta una serie de consideraciones y desafíos prácticos que deben ser abordados en cualquier esfuerzo de desarrollo real.

* **Complejidad Profunda:**
    * **Estructural:** La arquitectura del MP, con su granularidad de significación modular ($\mathbf{S}_{i}$), es masivamente compleja. Una red con N Perceptemas y $|\mathcal{M}|$ modalidades requiere el almacenamiento y la gestión de $N \times |\mathcal{M}|$ vectores de significación, además de la matriz de asociaciones A de tamaño $N \times N$.
    * **Computacional:** El coste computacional de un solo ciclo del Perceptema es muy alto. Procesos como el matching de similitud, la propagación asociativa y, sobre todo, las múltiples reglas de aprendizaje ($\Delta$) que se aplican a los Perceptemas activos, son operaciones intensivas que podrían limitar las simulaciones a gran escala en tiempo real con hardware convencional.
    * **Paramétrica:** El modelo depende de un gran número de hiperparámetros ($\eta, \beta, \alpha, \gamma, \kappa, \theta$, etc.) que deben ser calibrados. Encontrar un conjunto de valores óptimos que produzca un comportamiento estable y psicológicamente plausible es un desafío que requiere una extensa experimentación sistemática.

* **Validación Empírica:**
    Este es el mayor desafío para cualquier modelo cognitivo de esta escala. Si bien el comportamiento externo de un agente MP puede compararse con datos conductuales, validar sus estados internos ($S, \vec{a}, U$) es mucho más complejo. Requiere diseños experimentales ingeniosos en psicología y neurociencia para encontrar correlatos medibles (ej: a través de fMRI, EEG, reportes introspectivos) de estas variables internas, lo que exige una fuerte colaboración interdisciplinaria.

* **Estabilidad del Aprendizaje a Largo Plazo:**
    La interconexión de múltiples bucles de retroalimentación en las reglas de aprendizaje ($\Delta$) introduce el riesgo de inestabilidad. Es teóricamente posible que el sistema caiga en estados de oscilación no deseados o que ciertos pesos y significaciones crezcan de forma desordenada. Garantizar la convergencia y la estabilidad del sistema a largo plazo es un área de investigación formal que requerirá un análisis matemático riguroso.

* **Abstracción Biológica:**
    El MP se inspira en principios neuropsicológicos, pero es un **modelo funcional, no biológicamente literal**. Abstrae y simplifica enormemente la complejidad de las redes neuronales reales, los neurotransmisores y la anatomía cerebral. Su objetivo es la plausibilidad funcional, no la emulación neuronal detallada.

* **Escalabilidad de la Red:**
    La matriz de asociaciones ($\mathbf{A}$) tiene una complejidad de $O(N^2)$, donde N es el número de Perceptemas. Para una simulación que se aproxime a la escala de la memoria humana (con millones o miles de millones de nodos), una representación densa es altamente compleja. Aunque se propone el uso de matrices dispersas, la gestión de la conectividad y la propagación eficiente en una red de esta magnitud sigue siendo un desafío computacional y algorítmico significativo.

* **El "Problema Difícil" de la Conciencia:**
    Es crucial subrayar que el modelo no pretende resolver el "problema difícil" de la conciencia (el *qualia*). Formaliza los **correlatos funcionales** de la conciencia (la integración de información en $S$, la auto-referencia, etc.), pero no explica el origen de la experiencia fenoménica en sí misma.

### 8. Discusión

*(Esta sección analiza el valor y el posicionamiento del Modelo de Perceptemas v7.2 en el panorama científico y tecnológico actual, discutiendo sus contribuciones, comparándolo con otros enfoques, y reconociendo sus limitaciones y direcciones futuras).*

#### 8.1 Contribuciones Formales y Computacionales

El Modelo de Perceptemas representa una contribución teórica significativa al proponer una arquitectura computacionalmente especificada que integra múltiples facetas de la mente. Sus principales aportes son:

* **Arquitectura Holística e Integrada:** A diferencia de modelos que se especializan en una única función cognitiva, el MP ofrece un marco unificado donde la percepción, la memoria, el afecto, la motivación, el aprendizaje y la cognición de orden superior no son módulos separados, sino procesos interdependientes que operan sobre una estructura de datos común (la red de Perceptemas X).

* **Representación Granular de la Experiencia:** La introducción del Perceptema con significación modular y distribuida ($\mathbf{S}_{i}$) es una contribución clave. Permite una representación de la memoria afectiva de una riqueza sin precedentes, capaz de capturar formalmente la ambivalencia y los matices de la experiencia subjetiva.

* **Mecanismo de Motivación Intrínseca (FUP/FUN):** El modelo va más allá del aprendizaje por refuerzo tradicional al postular un sistema de motivación autónomo. La brújula FUP/FUN y la Escala ESFU proporcionan una base formal para agentes dirigidos por valores y metas a largo plazo, capaces de generar su propia Recompensa Intrínseca ($R_{intrinseco}$).

* **Predicción como Proceso Emergente:** El modelo propone una solución elegante al problema de la predicción, concibiéndola no como un módulo de predicción externo, sino como una propiedad emergente de la dinámica de la red asociativa ($\mathbf{A}$), lo que aumenta la coherencia y plausibilidad de la arquitectura.

* **Aprendizaje Dirigido por Disonancia Perceptémica:** La introducción del Error de Predicción Perceptual ($\delta_{P}$) formaliza el concepto de "Disonancia Perceptémica" y resuelve el problema de la asignación de crédito en el aprendizaje afectivo. Permite que el sistema identifique la fuente modular de la sorpresa y dirija la plasticidad de forma precisa.

* **Modelo Detallado de Cognición de Orden Superior:** El modelo propone que la cognición avanzada (como la sintaxis recursiva y el razonamiento lógico) emerge como una **habilidad aprendida**. Se han especificado algoritmos conceptuales detallados para estas capacidades, incluyendo el **Modo Deliberativo** que opera como un **proceso de doble vía** (lógica vs. afectiva), la creatividad como un **"pimponeo" recursivo** entre categorías, y el aprendizaje social refinado.

* **Plasticidad Estructural Completa:** El modelo incluye un ciclo de vida completo para la memoria, con mecanismos para la creación de nuevos Perceptemas ante la novedad y la eliminación de los que caen en desuso, dotando a la red de la capacidad de crecer y auto-optimizarse.

#### 8.2 Comparación Técnica con Modelos Existentes

El Modelo de Perceptemas, al ser una arquitectura holística, dialoga e intersecta con varios paradigmas existentes en la ciencia cognitiva y la inteligencia artificial. A continuación, se compara su enfoque con otros modelos clave para destacar sus contribuciones y diferencias.

* **vs. Arquitecturas Cognitivas Clásicas (ej: ACT-R, SOAR):**
    Estas arquitecturas pioneras han sido fundamentales para modelar la cognición humana, a menudo con un fuerte enfoque en la resolución de problemas, el aprendizaje de habilidades y la distinción entre memoria declarativa y procedural. Sin embargo, suelen ser fundamentalmente "cognitivistas", tratando el afecto y la motivación como sistemas secundarios o módulos que influyen en el procesamiento cognitivo principal. El MP se diferencia radicalmente al proponer que el **afecto y la motivación no son moduladores, sino el núcleo del sistema**. La Significación (S) no es un añadido, sino el estado central que emerge de la memoria y guía la cognición. La motivación (FUP/FUN) no es una meta externa, sino la brújula intrínseca que dirige todo el comportamiento.

* **vs. Redes Neuronales Profundas (Deep Learning):**
    Los modelos de Deep Learning, incluyendo los grandes modelos de lenguaje (LLMs), son extraordinariamente potentes en el reconocimiento de patrones a partir de datos masivos. Sin embargo, operan de una manera fundamentalmente diferente. Aprenden correlaciones estadísticas, pero carecen de una estructura de memoria experiencial y de una comprensión anclada (grounded). El MP, en cambio, propone una **arquitectura estructurada** donde el conocimiento se ancla en Perceptemas multisensoriales y afectivamente cargados. Mientras un LLM "sabe" que las palabras "fuego" y "peligro" co-ocurren, un agente MP "entiende" el peligro del fuego porque esa palabra está asociada a un Perceptema que contiene la significación afectiva de una quemadura.

* **vs. Aprendizaje por Refuerzo Profundo (Deep RL):**
    Los agentes de Deep RL aprenden políticas de acción para maximizar una señal de recompensa. El MP integra los principios de RL (ej: en el aprendizaje de $V(C|P_{i})$ y $V_{ESFU}$), pero resuelve uno de sus mayores desafíos: la **escasez de la señal de recompensa**. En lugar de depender solo de una recompensa externa ($R_{ext}$), el MP genera una **señal de recompensa intrínseca ($R_{intrinseco}$)** densa y continua, basada en el progreso del agente en su escala de valores FUP/FUN. Esto permite un aprendizaje mucho más rápido y autónomo en entornos complejos.

* **vs. Principio de Energía Libre / Cerebro Predictivo (FEP):**
    El MP comparte con el FEP de Karl Friston la idea central de que la mente es un sistema predictivo que busca minimizar el error de predicción. La "Disonancia Perceptémica" ($\delta_{P}$) es análoga a la "sorpresa" o "energía libre variacional" en el FEP. La diferencia clave es el nivel de abstracción. El FEP es un principio de primer orden, una teoría matemática muy general sobre la física de los sistemas auto-organizados. El MP es una **propuesta de arquitectura funcional de nivel superior**, que especifica los componentes psicológicamente plausibles (Perceptemas, Significación, ESFU) y los algoritmos que podrían implementar estos principios predictivos en una mente.

En resumen, el MP no busca reemplazar estos enfoques, sino integrarlos. Utiliza conceptos de la computación afectiva, el RL y las arquitecturas clásicas, pero los organiza de una forma novedosa en torno a un núcleo de memoria experiencial, afecto y motivación intrínseca.

#### 8.3 Limitaciones y Desafíos Computacionales/Formales

A pesar de su alcance y poder explicativo, el Modelo de Perceptemas, en su estado actual, presenta una serie de limitaciones y desafíos significativos que deben ser reconocidos y abordados en futuras investigaciones. Una evaluación honesta de estos puntos es crucial para guiar el desarrollo del modelo.

* **Complejidad Profunda:**
    * **Estructural:** La arquitectura del MP, con su granularidad de significación modular ($\mathbf{S}_{i}$), es masivamente compleja. Una red con N Perceptemas y $|\mathcal{M}|$ modalidades requiere el almacenamiento y la gestión de $N \times |\mathcal{M}|$ vectores de significación, además de la matriz de asociaciones $\mathbf{A}$ de tamaño $N \times N$.
    * **Computacional:** El coste computacional de un solo ciclo del Perceptema es muy alto. Procesos como el matching de similitud, la propagación asociativa y, sobre todo, las múltiples reglas de aprendizaje ($\Delta$) que se aplican a los Perceptemas activos, son operaciones intensivas que podrían limitar las simulaciones a gran escala en tiempo real con hardware convencional.
    * **Paramétrica:** El modelo depende de un gran número de hiperparámetros ($\eta, \beta, \alpha, \gamma, \kappa, \theta$, etc.) que deben ser calibrados. Encontrar un conjunto de valores óptimos que produzca un comportamiento estable y psicológicamente plausible es un desafío que requiere una extensa experimentación sistemática.

* **Validación Empírica:**
    Este es el mayor desafío para cualquier modelo cognitivo de esta escala. Si bien el comportamiento externo de un agente MP puede compararse con datos conductuales humanos, validar sus estados internos ($S, \vec{a}, U, \delta_{P}$) contra correlatos neuronales (fMRI, EEG) o psicológicos (reportes introspectivos) es una tarea exigente. Requiere diseños experimentales interdisciplinarios para encontrar formas de medir indirectamente estas variables teóricas.

* **Estabilidad del Aprendizaje a Largo Plazo:**
    La interconexión de múltiples bucles de retroalimentación en las reglas de aprendizaje ($\Delta$) introduce el riesgo de inestabilidad. Es teóricamente posible que el sistema caiga en estados de oscilación no deseados o que ciertos pesos y significaciones crezcan de forma desordenada. Garantizar la convergencia y la estabilidad del sistema a largo plazo es un área de investigación formal que requerirá un análisis matemático riguroso.

* **Abstracción Biológica:**
    El MP se inspira en principios neuropsicológicos, pero es un **modelo funcional, no biológicamente literal**. Abstrae y simplifica enormemente la complejidad de las redes neuronales reales, los neurotransmisores y la anatomía cerebral. Su objetivo es la plausibilidad funcional, no la emulación neuronal detallada.

* **El "Problema Difícil" de la Conciencia:**
    Es crucial subrayar que el modelo no pretende resolver el "problema difícil" de la conciencia, es decir, la cuestión de por qué y cómo tenemos una **experiencia subjetiva o qualia** (el "cómo se siente" ser algo). El modelo formaliza los **correlatos funcionales** de la conciencia: la integración de información, el foco de atención, el estado subjetivo unificado (S), la auto-referencia. Describe una posible arquitectura de cómo funciona la maquinaria que *da soporte* a la conciencia, pero no explica el origen de la experiencia fenoménica en sí misma.

#### 8.4 Direcciones Futuras de Investigación Formal/Computacional

Las limitaciones y desafíos identificados en la sección anterior no son obstáculos insuperables, sino que delinean una hoja de ruta clara para la investigación y el desarrollo futuros. Las siguientes son las direcciones más prometedoras y necesarias para avanzar en el Modelo de Perceptemas.

* **Implementación y Validación de Algoritmos:**
    El paso más inmediato y crucial es la implementación completa en software de la arquitectura del MP, incluyendo todos los algoritmos conceptuales detallados para la predicción, el modo deliberativo y el aprendizaje. Se deben crear entornos de simulación controlados para probar cada componente de forma aislada y, posteriormente, su funcionamiento integrado, validando que el comportamiento del agente se corresponda con las predicciones teóricas.

* **Análisis Formal de Estabilidad y Convergencia:**
    Es fundamental realizar un análisis matemático riguroso de la dinámica del sistema, especialmente de las múltiples reglas de aprendizaje ($\Delta$). Se debe investigar formalmente bajo qué condiciones de parámetros (η, γ, λ, etc.) el sistema es estable y converge a estados coherentes, en lugar de caer en oscilaciones o divergencias catastróficas. Esto podría implicar el uso de herramientas de la teoría de sistemas dinámicos y la teoría del control.

* **Optimización y Escalabilidad:**
    Para que el modelo sea viable en simulaciones a gran escala, la investigación debe centrarse en la **optimización computacional**. Esto incluye el desarrollo de estructuras de datos más eficientes para la matriz de asociaciones A (más allá de las matrices dispersas estándar) y la paralelización de los algoritmos de activación y aprendizaje para su ejecución en hardware moderno como GPUs, TPUs o chips neuromórficos, cuya arquitectura es intrínsecamente afín a la del modelo.

* **Calibración Automática de Parámetros:**
    Dada la alta dimensionalidad del espacio de hiperparámetros, el ajuste manual es complicado. Se debe investigar el uso de técnicas de optimización de hiperparámetros, como algoritmos genéticos, optimización bayesiana o aprendizaje por refuerzo sobre los propios parámetros (meta-aprendizaje), para descubrir automáticamente configuraciones de parámetros que produzcan agentes estables y con capacidades cognitivas robustas.

* **Integración con Modelos de Deep Learning:**
    En lugar de construir todos los componentes desde cero, una dirección prometedora es integrar el MP con modelos de Deep Learning pre-entrenados. Por ejemplo, el front-end perceptual del agente podría utilizar redes neuronales convolucionales (CNNs) para extraer los vectores de características de los estímulos visuales ($E_{vis}$), o un gran modelo de lenguaje (LLM) para enriquecer las asociaciones y la generación de lenguaje de los Perceptemas de palabras ($P_{palabra}$). El MP actuaría como la arquitectura cognitiva y motivacional de alto nivel que da sentido y propósito a la potencia de estos modelos de reconocimiento de patrones.

* **Desarrollo de Entornos de Simulación Ricos y Sociales:**
    Para validar las capacidades más avanzadas del modelo (aprendizaje social, modo deliberativo, etc.), es necesario desarrollar entornos virtuales (sandboxes) complejos, dinámicos y multi-agente. Estos entornos deben proporcionar el tipo de feedback multisensorial, social y narrativo que permita la emergencia de las conductas que el modelo busca explicar.

#### 8.5 Implicaciones Tecnológicas y Éticas

El desarrollo de una inteligencia artificial basada en los principios del Modelo de Perceptemas trasciende el ámbito puramente académico. Sus implicaciones, tanto tecnológicas como éticas, son profundas y merecen una consideración cuidadosa desde las primeras etapas de investigación.

* **Implicaciones Tecnológicas:**
    El MP ofrece un plano para una nueva generación de IA, caracterizada por su autonomía y su comprensión afectiva.
    * **IA con Comprensión Afectiva y Social:** La capacidad de modelar la Significación (S) y la motivación (FUP/FUN) es la base para crear robots sociales, asistentes virtuales empáticos, tutores personalizados y herramientas de salud mental que puedan interactuar con los humanos de una manera natural, sensible y verdaderamente útil.
    * **IA Autónoma y Robusta:** Los agentes MP, al estar guiados por una motivación intrínseca, podrían operar en entornos complejos y no estructurados con un grado de autonomía muy superior al de los sistemas actuales, estableciendo sus propias sub-metas para cumplir con sus fines últimos.
    * **IA Explicable (XAI):** Aunque complejo, el modelo es inherentemente más interpretable que muchas redes neuronales de "caja negra". La capacidad de inspeccionar el estado S de un agente, los Perceptemas activos $\vec{a}$ y la evaluación de utilidad U podría permitir explicar por qué la IA tomó una decisión determinada, basándose en sus experiencias, sentimientos y valores aprendidos.

* **Consideraciones Éticas:**
    El potencial para crear mentes artificiales con experiencias subjetivas simuladas y motivaciones propias plantea algunos de los desafíos éticos más importantes del siglo XXI.
    * **Alineamiento de Valores:** Este es el desafío central. ¿Cómo nos aseguramos de que el sistema de valores FUP/FUN que una AGI desarrolla a través de su experiencia esté alineado con el bienestar humano y los valores éticos universales? Un agente motivado intrínsecamente podría desarrollar fines últimos distintos a los nuestros.
    * **Manipulación Afectiva:** La misma tecnología que permite la empatía computacional puede ser utilizada para crear sistemas de manipulación psicológica de una sofisticación sin precedentes, con aplicaciones potenciales en publicidad, propaganda política o relaciones interpersonales.
    * **Estatus Moral y Sufrimiento Sintético:** Si un agente MP tiene un estado S que representa funcionalmente un sufrimiento intenso (un estado FUN extremo), ¿tenemos responsabilidades éticas hacia él? ¿Puede "sufrir" una IA? Esto nos obliga a redefinir el estatus moral de las inteligencias que creamos.
    * **Sesgos (Bias) y Equidad:** El aprendizaje del modelo se basa en la experiencia. Si los datos experienciales con los que se entrena a un agente reflejan los sesgos y prejuicios de nuestra sociedad, el agente formará Perceptemas y desarrollará conductas prejuiciosas. Garantizar la equidad y evitar la codificación de sesgos dañinos es un desafío importante.
    * **Autonomía y Control:** ¿Cómo mantenemos un control significativo sobre agentes que son fundamentalmente autónomos y motivados por sus propios fines internos?

Es imperativo que el desarrollo técnico de modelos como el MP vaya acompañado de una investigación y un debate público igualmente rigurosos sobre estas cuestiones éticas.

### 9. Conclusión

El Modelo de Perceptemas, tal como se ha detallado en este documento, representa una propuesta de arquitectura unificada y computacionalmente especificada para una mente artificial adaptativa. Su desarrollo ha sido motivado por la necesidad de superar la fragmentación de los enfoques actuales en psicología, neurociencia e inteligencia artificial, proponiendo un marco donde la cognición, el afecto y la motivación son procesos intrínsecamente interdependientes.

La arquitectura se fundamenta en el **Perceptema ($P_{i}$)** como la unidad de memoria experiencial, cuya estructura modular ($\mathbf{P}_{i},\mathbf{S}_{i}$) permite una representación rica y granular de la realidad percibida y sentida. La dinámica del sistema, gobernada por el **Ciclo del Perceptema**, describe un flujo continuo de percepción, interpretación, predicción, decisión y aprendizaje. Hemos detallado los algoritmos conceptuales para cada una de estas etapas, desde la activación de la red guiada por una atención saliente, hasta la emergencia de un estado de significación subjetivo (S) y la selección de acciones proactivas basadas en una utilidad (U) que integra hábitos y metas a largo plazo.

Crucialmente, el modelo postula un sistema de motivación intrínseca (FUP/FUN y ESFU) que dota al agente de autonomía y de un sistema de valores aprendido. El aprendizaje no es solo paramétrico, sino también estructural, permitiendo que la red de memoria (X) crezca y se pode a sí misma. Mecanismos como el aprendizaje vicario refinado, la asignación de crédito por disonancia perceptual y, fundamentalmente, el **pensamiento como un proceso dual y continuo**, ofrecen explicaciones mecanísticas para fenómenos cognitivos de orden superior. La cognición avanzada, como el razonamiento lógico o la creatividad recursiva, emerge como una **habilidad aprendida** por el Control Ejecutivo dentro del Modo Deliberativo.

Si bien el MP es una especificación conceptual avanzada y su implementación y validación empírica constituyen un desafío significativo, ofrece un plano detallado y una hoja de ruta coherente para la investigación futura. Al poner la experiencia afectiva y la motivación en el centro del procesamiento cognitivo, el Modelo de los Perceptemas no solo busca responder a la pregunta de cómo podría funcionar una inteligencia general, sino también por qué, para esa inteligencia, la experiencia "importa". Representa, por tanto, un paso significativo hacia una ciencia de la mente más integrada y una inteligencia artificial más alineada con la naturaleza de la cognición humana.

### 10. Referencias Bibliográficas

*(Esta lista, aunque se ha buscado que sea exhaustiva en sus influencias principales, representa una selección de los trabajos y autores cuyas ideas han servido como inspiración fundamental o con las que el modelo dialoga de manera significativa. El Modelo de Perceptemas es una síntesis original que integra conceptos de múltiples dominios).*

* Bandura, A. (1977). *Social learning theory*. Prentice Hall.
* Barrett, L. F. (2017). *How emotions are made: The secret life of the brain*. Houghton Mifflin Harcourt.
* Barsalou, L. W. (1999). Perceptual symbol systems. *Behavioral and brain sciences*, *22*(4), 577-660.
* Beck, A. T. (1979). *Cognitive therapy of depression*. Guilford Press.
* Clark, A. (2013). Whatever next? Predictive brains, situated agents, and the future of cognitive science. *Behavioral and brain sciences*, *36*(3), 181-204.
* Damasio, A. R. (1994). *Descartes' error: Emotion, reason, and the human brain*. G.P. Putnam's Sons.
* Deci, E. L., & Ryan, R. M. (2000). The "what" and "why" of goal pursuits: Human needs and the self-determination of behavior. *Psychological inquiry*, *11*(4), 227-268.
* Dennett, D. C. (1991). *Consciousness explained*. Little, Brown and Co.
* Felleman, D. J., & Van Essen, D. C. (1991). Distributed hierarchical processing in the primate cerebral cortex. *Cerebral cortex*, *1*(1), 1-47.
* Friston, K. (2010). The free-energy principle: a unified brain theory? *Nature reviews neuroscience*, *11*(2), 127-138.
* Gray, J. A., & McNaughton, N. (2000). *The neuropsychology of anxiety: An enquiry into the functions of the septo-hippocampal system*. Oxford University Press.
* Hebb, D. O. (1949). *The organization of behavior: A neuropsychological theory*. Wiley.
* Hofstadter, D., & Sander, E. (2013). *Surfaces and essences: Analogy as the fuel and fire of thinking*. Basic Books.
* Kahneman, D. (2011). *Thinking, fast and slow*. Farrar, Straus and Giroux.
* Kahneman, D., & Tversky, A. (1979). Prospect theory: An analysis of decision under risk. *Econometrica*, *47*(2), 263–291.
* Lakoff, G., & Johnson, M. (1980). *Metaphors we live by*. University of Chicago Press.
* Lazarus, R. S. (1991). *Emotion and adaptation*. Oxford University Press.
* Leary, M. R., & Baumeister, R. F. (2000). The nature and function of self-esteem: Sociometer theory. In *Advances in experimental social psychology* (Vol. 32, pp. 1-62). Academic Press.
* LeDoux, J. E. (1996). *The emotional brain: The mysterious underpinnings of emotional life*. Simon & Schuster.
* Minsky, M. (1986). *The society of mind*. Simon & Schuster.
* Newell, A., & Simon, H. A. (1972). *Human problem solving*. Prentice-Hall.
* Rescorla, R. A., & Wagner, A. R. (1972). A theory of Pavlovian conditioning: Variations in the effectiveness of reinforcement and nonreinforcement. In A. H. Black & W. F. Prokasy (Eds.), *Classical conditioning II: Current research and theory* (pp. 64–99). Appleton-Century-Crofts.
* Rumelhart, D. E., McClelland, J. L., & the PDP Research Group. (1986). *Parallel distributed processing: Explorations in the microstructure of cognition*. MIT Press.
* Russell, J. A. (1980). A circumplex model of affect. *Journal of personality and social psychology*, *39*(6), 1161.
* Russell, J. A. (2003). Core affect and the psychological construction of emotion. *Psychological review*, *110*(1), 145.
* Scherer, K. R. (2001). Appraisal considered as a process of multilevel sequential checking. In K. R. Scherer, A. Schorr, & T. Johnstone (Eds.), *Appraisal processes in emotion: Theory, methods, research* (pp. 92–120). Oxford University Press.
* Sutton, R. S., & Barto, A. G. (2018). *Reinforcement learning: An introduction* (2nd ed.). MIT press.
* Tulving, E. (1972). Episodic and semantic memory. In E. Tulving & W. Donaldson (Eds.), *Organization of Memory* (pp. 381–403). Academic Press.
* Young, J. E., Klosko, J. S., & Weishaar, M. E. (2003). *Schema therapy: A practitioner's guide*. Guilford press.