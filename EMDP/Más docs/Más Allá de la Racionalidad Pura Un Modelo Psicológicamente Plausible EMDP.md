# Más Allá de la Racionalidad Pura: Un Modelo Psicológicamente Plausible de la Teoría de Juegos Basado en la Arquitectura Afectiva del Modelo de los Perceptemas

**Andrés Eduardo Gonzales Palacios**

-------------------------------------------------------

### Resumen

La Teoría de Juegos clásica ofrece un marco matemático robusto para el análisis de la interacción estratégica, pero sus predicciones a menudo fallan en contextos humanos al asumir una racionalidad perfecta ("homo economicus"). Este artículo propone una síntesis entre la Teoría de Juegos y el **Modelo de los Perceptemas (MP)** para crear un modelo de toma de decisiones más realista y psicológicamente fundamentado. Reemplazamos al jugador abstracto por un Agente MP completo, cuya deliberación no busca maximizar un pago numérico externo, sino una "Utilidad Afectiva" interna. Esta utilidad se define como el valor **FUP/FUN** (Fin Último Positivo/Negativo) del estado de **Significación Global (S)** que el agente predice que experimentará como resultado de cada desenlace. El modelo incorpora el **Perceptema del oponente** ($P_{oponente}$), una representación afectiva basada en la experiencia previa que modela la confianza y la reputación, influyendo directamente en la estrategia. Demostramos, a través de simulaciones conceptuales del Dilema del Prisionero y el Juego del Ultimátum, cómo esta arquitectura explica de forma natural conductas "irracionales" como la cooperación altruista y el rechazo de ofertas injustas. Este enfoque ofrece un puente entre la economía matemática y la cognición afectiva, con profundas implicaciones para la ciencia social computacional y el diseño de IA capaces de una interacción social sofisticada.

**Palabras Clave:** *Teoría de Juegos Conductual, Economía Conductual, Modelo de los Perceptemas, Toma de Decisiones Afectiva, Confianza Computacional, Dilema del Prisionero, Juego del Ultimátum, Ciencia Social Computacional, Racionalidad Limitada.*

***

## 1. Introducción 🎲

Desde sus inicios con von Neumann y Morgenstern (1944), la Teoría de Juegos ha sido una de las herramientas intelectuales más poderosas del último siglo, ofreciendo un lenguaje formal para analizar la estrategia en la economía, la política y la biología. Su elegancia reside en su capacidad para predecir el comportamiento en situaciones de interdependencia, asumiendo que cada "jugador" es un *homo economicus*: un actor perfectamente racional que busca infaliblemente maximizar su propia utilidad.

Sin embargo, décadas de investigación en economía conductual y psicología han demostrado una y otra vez que esta suposición es, en el mejor de los casos, una aproximación incompleta. Los seres humanos, en su interacción diaria, se desvían constantemente de la estrategia "óptima". Cooperamos cuando la lógica dicta traicionar en el Dilema del Prisionero. Rechazamos ofertas injustas en el Juego del Ultimátum, prefiriendo no ganar nada a aceptar una ofensa. Nuestras decisiones están teñidas de confianza, rencor, justicia, empatía y una miríada de otros factores que el modelo clásico ignora (Kahneman & Tversky, 1979).

Si bien la economía conductual ha sido experta en catalogar estas "anomalías", a menudo carece de un modelo computacional unificado que explique *por qué* surgen. ¿Cuál es el mecanismo cognitivo que nos lleva a preferir la equidad sobre el beneficio? ¿Cómo se representa la "confianza" en una arquitectura mental para que influya en una decisión estratégica?

Este artículo propone una respuesta a estas preguntas, presentando una fusión entre el marco estratégico de la Teoría de Juegos y la arquitectura cognitiva del **Modelo de los Perceptemas (MP)**. Nuestra tesis central es la siguiente:

**Las desviaciones humanas de la racionalidad pura en los juegos estratégicos no son "fallos" o "sesgos", sino el resultado lógico de un sistema de toma de decisiones que ha evolucionado para maximizar una utilidad más profunda y fundamental: el bienestar afectivo y la coherencia interna, representados por la Significación Global (S).**

Proponemos reemplazar al *homo economicus* por un *homo sentiens*: un Agente MP cuya racionalidad está limitada por su experiencia y guiada por sus sentimientos. A lo largo de este paper, vamos a:

1.  Establecer los fundamentos teóricos de la toma de decisiones en el MP, introduciendo el concepto de "Utilidad Afectiva".
2.  Desarrollar una simulación conceptual que aplique a Agentes MP a los juegos clásicos.
3.  Demostrar cómo conceptos como la confianza, la justicia y el rencor emergen naturalmente de la dinámica de los **Perceptemas**.
4.  Discutir las implicaciones para crear simulaciones sociales más realistas y agentes de IA capaces de una verdadera sagacidad social.

El objetivo es construir un puente entre la matemática de la estrategia y la psicología de la experiencia, forjando un modelo de decisión más completo y, en última instancia, más humano.

***

## 2. Fundamentos Teóricos: De Pagos Numéricos a Sentimientos Simulados

Para integrar la Teoría de Juegos con el MP, debemos realizar una traducción fundamental: reemplazar el concepto de "pago" (payoff) por el de "sentimiento predicho". Un Agente MP no optimiza números en una matriz; optimiza su propio estado afectivo futuro.

### 2.1. La Utilidad Afectiva: El Verdadero "Pago" 💖

En la Teoría de Juegos clásica, la utilidad es un número que representa una preferencia. En el MP, la utilidad es una función del estado subjetivo del agente. Introducimos el concepto de **Utilidad Afectiva**, que se define como el valor **ESFU** del estado de **Significación Global (S)** que el agente predice que experimentará como resultado de una acción.

El proceso de decisión de un Agente MP en un juego es el siguiente:

1.  **Simulación Interna:** Para cada posible jugada, el agente simula el desenlace. Esto no es solo un cálculo de resultados, sino una simulación experiencial.
2.  **Predicción Afectiva:** La simulación activa una constelación de **Perceptemas** relevantes (ej. $P_{ganancia}$, $P_{traición}$, $P_{justicia}$), cada uno con su carga afectiva. De esta activación, emerge un estado de **Significación (S')** predicho.
3.  **Cálculo de Utilidad Afectiva:** El agente evalúa este estado **S'** predicho usando su brújula motivacional, la **ESFU**.
4.  **Selección de Acción:** El agente elige la jugada que, según su simulación, le llevará al estado con el valor **ESFU** más alto (el mayor **FUP** o el menor **FUN**).

Un pago de "+10" no tiene un valor intrínseco. Su valor real es el "sentimiento" que el agente asocia con obtenerlo en ese contexto específico, un principio alineado con la hipótesis del marcador somático (Damasio, 1994).

### 2.2. El Perceptema del Oponente: Modelando la Confianza y la Reputación 🤝

Un Agente MP no juega en un vacío social. Construye y mantiene un modelo interno de los otros jugadores. Este modelo no es una lista de sus posibles jugadas, sino un **Perceptema del Oponente (**$P_{oponente}$**)**. Este **Perceptema** es una rica estructura de datos que encapsula todas las experiencias pasadas con ese jugador y, crucialmente, está cargado con una **Significación** afectiva.

* **Confianza:** Si las interacciones pasadas con un jugador han sido cooperativas y han llevado a resultados **FUP**, el $P_{oponente}$ adquirirá una **Significación** positiva. Esto es, computacionalmente, la **confianza**. Cuando este **Perceptema** se active durante la deliberación, sesgará las predicciones del agente hacia resultados más cooperativos.
* **Desconfianza/Rencor:** Si las interacciones pasadas han implicado traición y han resultado en estados **FUN**, el $P_{oponente}$ se cargará con una **Significación** negativa. Esto es la **desconfianza** o el **rencor**. Su activación sesgará las predicciones hacia resultados más conflictivos y motivará al agente a tomar decisiones defensivas o punitivas.

### 2.3. La Racionalidad Limitada y Anclada

La "racionalidad" de un Agente MP es, por tanto, **limitada** y **anclada**, en línea con el concepto de racionalidad limitada de Herbert Simon (1955):

* **Limitada:** El agente no puede computar todas las posibilidades infinitas. Su búsqueda de la mejor jugada está guiada (y restringida) por las asociaciones en su **Red de Experiencia (X)**.
* **Anclada:** Sus decisiones no se basan en una lógica abstracta, sino que están ancladas en el "sentir" de sus experiencias pasadas. Un agente que ha sido traicionado repetidamente "sentirá" que la deserción es la jugada correcta, incluso si la cooperación podría ofrecer un pago mayor.

Esta arquitectura nos permite ahora analizar los juegos clásicos no desde la perspectiva de un matemático, sino desde la perspectiva de un agente con una historia, sentimientos y un modelo afectivo de sus congéneres.

***

## 3. Simulaciones Conceptuales: Humanizando los Juegos Clásicos

Para demostrar el poder explicativo de este modelo, lo aplicaremos a dos de los juegos más estudiados en la economía conductual: el Dilema del Prisionero y el Juego del Ultimátum.

### 3.1. El Dilema del Prisionero: El "Sentir" de la Cooperación ⛓️

* **El Juego:** Dos jugadores son arrestados y no pueden comunicarse. Si ambos cooperan (permanecen en silencio), ambos reciben una pena menor. Si uno deserta (confiesa) y el otro coopera, el desertor queda libre y el cooperador recibe la pena máxima. Si ambos desertan, ambos reciben una pena intermedia. La estrategia lógicamente dominante es siempre desertar (Axelrod, 1984).
* **El Agente MP ("Alex"):** Alex debe decidir si coopera o deserta. Su decisión no se basará en la matriz de pagos, sino en la **Utilidad Afectiva** que predice para cada opción.

#### Análisis de la Decisión:

1.  **Simulación de la Deserción (**$C_{desertar}$**):**
    * **Activación de Perceptemas:** Esta opción activa **Perceptemas** como $P_{ganancia\_personal}$ (FUP), pero también $P_{traición}$, $P_{culpa}$ o $P_{romper\_confianza}$, los cuales tienen una fuerte carga **FUN** en un agente socializado. Si el $P_{oponente}$ es de un amigo, la carga **FUN** será aún mayor.
    * **Predicción Afectiva:** El estado **S'** predicho es ambivalente: una mezcla de beneficio egoísta y malestar social. Su valor **ESFU** puede ser solo moderadamente positivo o incluso negativo.

2.  **Simulación de la Cooperación (**$C_{cooperar}$**):**
    * **Activación de Perceptemas:** Esta opción activa **Perceptemas** como $P_{lealtad}$, $P_{confianza}$, $P_{integridad}$ y $P_{bienestar\_grupal}$, todos con una fuerte carga **FUP**. También activa el riesgo de ser traicionado, un **FUN** potencial.
    * **Predicción Afectiva:** El estado **S'** predicho es de alto riesgo pero de alta recompensa social. Si el agente confía en su oponente (el $P_{oponente}$ es positivo), la probabilidad del **FUN** se percibe como baja, y el valor **ESFU** de la cooperación puede ser muy alto.

#### Resultado:

Un Agente MP **cooperará si la Utilidad Afectiva predicha de la cooperación supera a la de la deserción**. Esto ocurre cuando el valor **FUP** de mantener la coherencia social y la confianza es mayor que la suma del **FUP** del beneficio egoísta y el **FUN** de la culpa. El modelo explica por qué estamos más dispuestos a cooperar con amigos (alto valor FUP del $P_{oponente}$) que con extraños.

### 3.2. El Juego del Ultimátum: El "Sabor" de la Injusticia 💰

* **El Juego:** El Jugador 1 (Proponente) recibe una suma de dinero (ej. $100) y propone una división al Jugador 2 (Receptor). Si el Receptor acepta, la división se realiza. Si rechaza, nadie recibe nada. La estrategia racional es que el Proponente ofrezca el mínimo posible (ej. $1) y el Receptor siempre acepte, ya que $1 es mejor que $0 (Güth, Schmittberger, & Schwarze, 1982).
* **El Agente MP ("Alex" como Receptor):** A Alex le ofrecen "$1 de $100".

#### Análisis de la Decisión:

1.  **Simulación de Aceptar (**$C_{aceptar}$**):**
    * **Activación de Perceptemas:** Esta opción activa $P_{ganar\_\$1}$ (un FUP muy bajo), pero predominantemente activa **Perceptemas** de $P_{injusticia}$, $P_{ser\_menospreciado}$, $P_{abuso\_de\_poder}$, todos con una carga **FUN** masiva.
    * **Predicción Afectiva:** El estado **S'** predicho es de intensa negatividad. Aunque hay una pequeña ganancia, el "sentimiento" es de ofensa y humillación. El valor **ESFU** es muy bajo (alto **FUN**).

2.  **Simulación de Rechazar (**$C_{rechazar}$**):**
    * **Activación de Perceptemas:** Esta opción activa $P_{perder\_\$1}$ (un FUN muy bajo), pero crucialmente activa **Perceptemas** como $P_{castigar\_injusticia}$, $P_{defender\_dignidad}$, $P_{restaurar\_equidad}$. Estos son **Perceptemas de Norma** con una carga **FUP** muy alta, ya que refuerzan el autoconcepto del agente como alguien que no se deja pisotear.
    * **Predicción Afectiva:** El estado **S'** predicho es de empoderamiento y rectitud moral. Aunque se pierde $1, el "sentimiento" es de justicia restaurada. El valor **ESFU** es alto (alto **FUP**).

#### Resultado:

Un Agente MP **rechazará la oferta si la Utilidad Afectiva de castigar la injusticia es mayor que la Utilidad Afectiva de aceptar un trato humillante**. El modelo explica por qué los humanos estamos dispuestos a pagar un coste personal para hacer cumplir una norma social de equidad. No estamos maximizando dinero; estamos maximizando nuestra propia coherencia y bienestar afectivo.

***

## 4. Discusión: Hacia una Ciencia Social Computacional Afectiva

La integración del Modelo de los Perceptemas con la Teoría de Juegos no es un mero ejercicio de añadir "emoción" a las ecuaciones. Es un cambio de paradigma que nos permite construir modelos de interacción social más ricos, dinámicos y predictivos.

### 4.1. La Utilidad Afectiva como Puente

El concepto de **Utilidad Afectiva** es el puente que conecta la racionalidad económica con la realidad psicológica. El modelo no descarta la idea de que los agentes intentan maximizar su utilidad; la redefine. La "racionalidad" de un Agente MP es una racionalidad afectiva: es perfectamente racional que un agente rechace $1 si el "pago" en bienestar interno por defender su dignidad es de un valor **FUP** superior.

Esto resuelve la aparente paradoja del comportamiento "irracional" al mostrar que es completamente racional desde la perspectiva de un sistema cuyo objetivo principal es mantener su propia homeostasis afectiva y su coherencia identitaria.

### 4.2. La Dinámica de la Confianza y la Reputación

Este modelo permite que la confianza y la reputación dejen de ser variables estáticas o externas para convertirse en propiedades emergentes y dinámicas de la interacción. El **Perceptema del Oponente** ($P_{oponente}$) es un registro vivo de la historia de interacciones.

* **Construcción de Confianza:** Cada acto de cooperación exitosa refuerza la valencia **FUP** del $P_{oponente}$, haciendo que la cooperación futura sea aún más probable en un bucle de retroalimentación positiva.
* **Destrucción de Confianza:** Un único acto de traición puede "dañar" catastróficamente la **Significación** del $P_{oponente}$, cargándolo con un **FUN** tan intenso que pueden ser necesarias muchas interacciones positivas para repararlo. Esto modela la fragilidad de la confianza en el mundo real.

### 4.3. Implicaciones para la Simulación Social y la IA

Las implicaciones de este enfoque son vastas:

* **Simulaciones Multi-Agente Realistas:** Podemos crear simulaciones sociales donde la cooperación, la formación de normas de equidad y la aparición de conflictos no se programan, sino que emergen orgánicamente de la interacción de Agentes MP que aprenden y actualizan sus modelos afectivos de los demás.
* **IA con Sagacidad Social:** Podemos diseñar agentes de IA que naveguen dilemas sociales complejos. Una IA negociadora no solo optimizaría el resultado económico, sino que también gestionaría la **Significación** de su $P_{oponente}$ para construir una relación de confianza a largo plazo, sabiendo que a veces una pequeña pérdida económica es una buena inversión para ganar un aliado.

***

## 5. Conclusión ✅

Este artículo ha propuesto un matrimonio entre dos campos tradicionalmente distantes: la fría matemática de la Teoría de Juegos y la cálida complejidad de la cognición afectiva. Al reemplazar al jugador racional abstracto por un Agente MP psicológicamente plausible, hemos demostrado que el comportamiento humano "irracional" en los juegos estratégicos no es una anomalía, sino la expresión de una forma de racionalidad más profunda y anclada en la experiencia.

El concepto de **Utilidad Afectiva** nos permite unificar la toma de decisiones económicas y sociales bajo un mismo principio: la incesante búsqueda del bienestar interno (**FUP**) y la evitación del malestar (**FUN**). La confianza, la justicia y la cooperación dejan de ser factores externos para convertirse en elementos computables dentro de la arquitectura de la mente.

El camino a seguir es claro. La próxima generación de modelos económicos y sociales no debe temer la complejidad de la mente humana, sino abrazarla. Al construir agentes que "sienten" el peso de sus decisiones, no solo crearemos simulaciones más precisas, sino que también sentaremos las bases para una inteligencia artificial que pueda participar en nuestro mundo social no como un autómata calculador, sino como un verdadero socio estratégico.

***

## 6. Referencias Bibliográficas 📚

* **Axelrod, R. (1984).** *The Evolution of Cooperation*. Basic Books.
* **Damasio, A. R. (1994).** *Descartes' Error: Emotion, Reason, and the Human Brain*. G.P. Putnam's Sons.
* **Gonzales Palacios, A. E. (2025).** *El Modelo de los Perceptemas: Especificación Formal y Psicológica de un Marco Computacional Modular y Holístico para la Mente Adaptativa*. \[Manuscrito no publicado o repositorio digital\].
* **Gonzales Palacios, A. E. (2025).** *La Mente Deliberada: Un Modelo Computacional del Pensamiento Dual, la Razón y la Creatividad Emergente*. \[Manuscrito no publicado o repositorio digital\].
* **Güth, W., Schmittberger, R., & Schwarze, B. (1982).** An experimental analysis of ultimatum bargaining. *Journal of economic behavior & organization, 3*(4), 367-388.
* **Kahneman, D., & Tversky, A. (1979).** Prospect theory: An analysis of decision under risk. *Econometrica, 47*(2), 263-291.
* **Simon, H. A. (1955).** A behavioral model of rational choice. *The quarterly journal of economics, 69*(1), 99-118.
* **Von Neumann, J., & Morgenstern, O. (1944).** *Theory of Games and Economic Behavior*. Princeton University Press.