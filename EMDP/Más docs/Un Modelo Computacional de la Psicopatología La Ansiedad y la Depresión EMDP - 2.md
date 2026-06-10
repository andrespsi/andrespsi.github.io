# Un Modelo Computacional de la Psicopatología: La Ansiedad y la Depresión como Dinámicas Emergentes de la Red de Experiencia

**Andrés Eduardo Gonzales Palacios**

---------------------------------------------------------

### Resumen

A pesar de los avances en neurociencia y psicología clínica, la psiquiatría carece de modelos computacionales que expliquen la mecánica subyacente de los trastornos mentales más allá de la descripción de síntomas. Este artículo busca cerrar esa brecha, proponiendo un modelo unificado para la ansiedad y la depresión basado en la arquitectura del **Modelo de los Perceptemas**. Argumentamos que estos trastornos no son "fallos" del sistema, sino patrones de funcionamiento estables y auto-reforzados que emergen de la dinámica de una red de memoria experiencial y afectiva. Detallamos cómo la ansiedad puede ser formalizada como un ciclo vicioso de hipervigilancia atencional, predicción catastrófica y aprendizaje por evitación, todo ello impulsado por Perceptemas de amenaza con un peso y una significación desproporcionados. En contraste, modelamos la depresión como un colapso sistémico de la arquitectura motivacional, caracterizado por un fallo en la generación de Recompensa Intrínseca (anhedonia), un flujo deliberativo "secuestrado" por la rumiación sobre un autoconcepto negativo, y una función de valor que ha aprendido la desesperanza. Finalmente, se discute cómo este enfoque mecanicista permite reinterpretar las intervenciones psicoterapéuticas (ej. TCC, exposición) como procesos de "re-cableado" computacional dirigidos a alterar la dinámica de la red. Este modelo ofrece un nuevo lenguaje para la psiquiatría computacional y una hoja de ruta para el desarrollo de diagnósticos y tratamientos más precisos y personalizados.

**Palabras Clave:** *Psicopatología Computacional, Ansiedad, Depresión, Arquitectura Cognitiva, Modelo de Perceptemas, Aprendizaje por Refuerzo, Computación Afectiva*

***

## 1. Introducción

Los trastornos de ansiedad y la depresión representan dos de las mayores cargas para la salud pública mundial. A pesar de décadas de investigación, su etiología sigue siendo compleja y los tratamientos, aunque a menudo eficaces, carecen de un modelo mecanicista unificado que explique por qué funcionan. La psiquiatría contemporánea, en su mayoría, se basa en la nosología descriptiva del DSM-5, que agrupa síntomas sin necesariamente explicar los procesos computacionales subyacentes que los generan. Esta carencia ha limitado el desarrollo de intervenciones más precisas y personalizadas (Insel & Cuthbert, 2015).

El campo emergente de la psiquiatría computacional busca abordar este problema aplicando modelos formales y rigurosos para entender los trastornos mentales como disfunciones en los mecanismos de inferencia y aprendizaje del cerebro (Montague, Dolan, Friston, & Dayan, 2012). En esta línea de investigación, presentamos un nuevo modelo unificado para la ansiedad y la depresión derivado de una arquitectura de mente completa: el **Modelo de los Perceptemas** (Gonzales Palacios, 2025).

Nuestra tesis central es que la ansiedad y la depresión no son "enfermedades" discretas en el sentido médico clásico, sino patrones de funcionamiento (atractores) estables y disfuncionales en los que puede caer una única arquitectura de aprendizaje afectivo. Argumentaremos que, al entender la mente como una red de memoria experiencial que opera a través de un ciclo continuo de percepción, significación, predicción y aprendizaje, podemos describir la mecánica de estos trastornos con una precisión sin precedentes. Este artículo detallará los patrones de funcionamiento específicos de la ansiedad (un sistema atrapado en la predicción de amenazas) y la depresión (un sistema cuyo motor motivacional intrínseco ha colapsado), y explorará las profundas implicaciones de este enfoque para la psicoterapia.

Para fundamentar nuestro análisis, es necesario presentar brevemente la arquitectura del Modelo de los Perceptemas. El modelo conceptualiza la mente como una **Red de Experiencia (X)**, un grafo compuesto por unidades de memoria modulares y afectivamente cargadas denominadas **Perceptemas ($P_{i}$)**. La dinámica de esta red es gobernada por el **Ciclo del Perceptema**, un bucle continuo de:

1.  **Percepción y Activación:** Un estímulo (E) activa un patrón de Perceptemas relevantes ($\vec{a}_{final}$) basándose en la similitud y la atención motivada.
2.  **Emergencia de Significación:** De este patrón de activación, emerge un estado afectivo consciente y unificado, la **Significación Global (S)**.
3.  **Decisión y Acción:** El estado S guía la selección de una acción (C) a través de un cálculo de utilidad que sopesa los impulsos inmediatos con las metas a largo plazo (FUP/FUN).
4.  **Aprendizaje:** Las consecuencias de la acción generan errores de predicción ($\delta$) que reconfiguran la red.

Crucialmente, el modelo postula que el pensamiento opera a través de dos flujos paralelos y continuos: un **flujo reactivo-afectivo** rápido y un **flujo deliberativo-lógico** más lento. Un **Control Ejecutivo** modula la intensidad de este último en respuesta a la "necesidad" del momento. Es a través de la disfunción y los bucles viciosos en esta arquitectura que propondremos que emergen los síndromes de la ansiedad y la depresión.

***

## 2. Un Modelo Computacional de la Ansiedad

El modelo propone que los trastornos de ansiedad no son la mera presencia de miedo, sino un patrón de funcionamiento sistémico en el que la red de experiencia del agente ha aprendido a priorizar, generalizar y reaccionar de forma desproporcionada a los estímulos potenciales de amenaza. Es un círculo vicioso computacional que se perpetúa a sí mismo. A continuación, desglosamos los componentes de este patrón.

### 2.1 La Arquitectura de la Vulnerabilidad: Una Red Sesgada hacia la Amenaza

El terreno sobre el que crece la ansiedad es una red de experiencia (X) que está estructuralmente sesgada hacia la amenaza. Este sesgo no es un error, sino el resultado de un aprendizaje adaptativo ante experiencias negativas pasadas.

* **El Perceptema Traumático ($P_{trauma}$):** En el corazón de la vulnerabilidad a la ansiedad se encuentran uno o más Perceptemas que codifican experiencias de peligro, fracaso o humillación. Estos se caracterizan por:
    1.  **Significaciones ($S_{i}$) extremas:** Poseen valoraciones con Valencia muy negativa, Arousal muy alto y, crucialmente, Control muy bajo.
    2.  **Peso ($w_{i}$) desproporcionado:** La intensidad emocional del evento original, magnificada por el Arousal, lleva a una consolidación de la memoria muy fuerte (un $w_{i}$ muy alto).
    3.  **ESFU muy negativo:** Representan una amenaza fundamental para el bienestar del agente.

* **Generalización del Miedo:** El problema se expande cuando el miedo se generaliza. Esto ocurre de dos maneras:
    1.  **Prototipos "Borrosos":** A menudo, los recuerdos traumáticos se codifican con prototipos perceptuales ($P_{i}$) poco detallados, capturando solo características muy generales (ej: "lugar cerrado", "ruido fuerte").
    2.  **Asociaciones Tóxicas ($A_{ij}$):** El aprendizaje Hebbiano (Hebb, 1949) conecta el $P_{trauma}$ con otros Perceptemas neutrales que estaban activos en ese momento por pura coincidencia, "contaminándolos" con la asociación de amenaza.

El resultado es una red donde una amplia gama de estímulos, a menudo ambiguos, pueden activar, por similitud o por propagación asociativa, el núcleo del miedo.

### 2.2 La Dinámica de la Ansiedad: Hipervigilancia y Predicción Catastrófica

Una vez que la red está estructuralmente sesgada hacia la amenaza, la dinámica del Ciclo del Perceptema comienza a operar de una manera que perpetúa y amplifica la ansiedad. Esto se manifiesta en dos procesos cognitivos centrales.

* **Hipervigilancia Atencional:**
    * **Fenómeno:** El estado mental de "estar siempre en guardia", donde la atención se ve capturada desproporcionadamente por estímulos ambiguos o potencialmente amenazantes.
    * **Mecanismo en el MP:** Este es un resultado directo de la Ecuación de Atención. Como los Perceptemas de amenaza ($P_{amenaza}$) tienen una relevancia motivacional extrema (un ESFU muy alto), el término de relevancia top-down domina el cálculo atencional. El sistema aprende un sesgo atencional, "sintonizándose" para detectar cualquier patrón que se asemeje mínimamente a los prototipos de amenaza. Este mecanismo se alinea con los modelos de sesgo atencional en la ansiedad, que proponen que los individuos ansiosos asignan recursos atencionales preferenciales a los estímulos amenazantes (Bar-Haim, Lamy, Pergamin, Bakermans-Kranenburg, & van IJzendoorn, 2007).

* **Predicción Catastrófica:**
    * **Fenómeno:** La tendencia a anticipar el peor resultado posible en situaciones inciertas.
    * **Mecanismo en el MP:** Este es un resultado directo del proceso de predicción asociativa emergente. Como la red está "cableada" para la amenaza (con fuertes asociaciones entre estímulos neutros y los $P_{amenaza}$), cuando el sistema simula el estado futuro ($S'_{pred}$), la activación fluye inevitablemente por estas "autopistas" del miedo. La mente, basándose en su experiencia aprendida, concluye que el resultado más probable de cualquier acción es uno que lleva a un estado FUN. Esta constante anticipación de un futuro negativo es el motor que alimenta el "sentir" crónico de la ansiedad.

### 2.3 La Dinámica del Mantenimiento: Decisión Evitativa y Refuerzo del Ciclo

Los procesos de hipervigilancia y predicción catastrófica culminan en un patrón de comportamiento que, paradójicamente, consolida y fortalece el trastorno: la evitación.

* **Decisión Evitativa:**
    * **Fenómeno:** La tendencia a eludir situaciones, personas o actividades que se perciben como amenazantes, limitando así la vida del individuo.
    * **Mecanismo en el MP:** Este es un resultado directo del cálculo de Utilidad. Como las predicciones para cualquier acción proactiva son consistentemente catastróficas (un Valor Futuro Meta muy negativo), la única acción que parece "racional" para el sistema es aquella que promete un alivio inmediato del estado de ansiedad. Las conductas de evitación o de búsqueda de seguridad ($C_{evitación}$) ganan en el cálculo de utilidad porque su futuro predicho es un estado de calma temporal, aunque sea a costa de no alcanzar metas FUP a largo plazo.

* **Refuerzo del Ciclo Vicioso:**
    * **Fenómeno:** El hecho de que, cuanto más evitamos algo que nos da miedo, más miedo nos da.
    * **Mecanismo en el MP:** Este es el mecanismo de aprendizaje que cierra y refuerza el bucle ansioso. Cuando el agente ejecuta $C_{evitación}$, el estado de ansiedad ($S_{ansiedad}$) efectivamente disminuye a corto plazo. Esta reducción del malestar actúa como una poderosa recompensa (un refuerzo negativo), generando un error de valor ($\delta_{R}$) positivo. El sistema de aprendizaje ($\Delta$) entonces refuerza masivamente el valor del hábito de la evitación ($V(C_{evitación}|P_{contexto})$). Crucialmente, al evitar la situación, el agente nunca se expone a evidencia que pueda desconfirmar sus predicciones catastróficas, por lo que los Perceptemas de amenaza originales nunca son corregidos.

El patrón completo -una red sesgada que lleva a una percepción hipersensible, que alimenta predicciones catastróficas, que motivan conductas de evitación, que al ser reforzadas impiden un nuevo aprendizaje- es la ansiedad, vista no como un estado, sino como una dinámica computacional estable y auto-perpetuada.

***

## 3. Un Modelo Computacional de la Depresión

A diferencia de la ansiedad, que es un sistema "hiperactivo" centrado en la predicción de amenazas, el modelo conceptualiza la depresión como un colapso sistémico de la arquitectura motivacional. Es un patrón de funcionamiento estable caracterizado por una incapacidad para generar estados FUP y una parálisis conductual. Este enfoque se alinea con las teorías cognitivas que ven la depresión como el resultado de una tríada de creencias negativas sobre el self, el mundo y el futuro (Beck, 1979). A continuación, desglosamos los componentes de este patrón.

### 3.1 El Colapso de la Motivación: Anhedonia y la Brújula Rota

El primer pilar del patrón depresivo es la anhedonia, la incapacidad de experimentar placer. En el modelo, esto se formaliza como un fallo en el sistema de **Recompensa Intrínseca ($R_{intrinseco}$)**.

* **Fenómeno:** El individuo realiza acciones que objetivamente deberían ser gratificantes (socializar, completar una tarea), pero no siente ninguna satisfacción.
* **Mecanismo en el MP:** El agente ejecuta una acción y el nuevo estado del mundo ($E'$) es objetivamente positivo. Sin embargo, al procesarlo, la red sesgada (ver siguiente punto) genera un nuevo estado de Significación ($S'$) que no es significativamente mejor que el anterior (S). Como resultado, el cálculo ($ESFU(S') - ESFU(S)$) es cercano a cero o incluso negativo.
* **Consecuencia:** Al no generarse una $R_{intrinseco}$ positiva, la señal de error de valor ($\delta_{R}$) no es lo suficientemente fuerte para reforzar el hábito. El aprendizaje por refuerzo no ocurre, y la motivación para realizar esas conductas se extingue. El mundo se vuelve "gris" porque las acciones ya no generan la señal interna de que "importan" para el florecimiento del agente.

### 3.2 La Dinámica Cognitiva: Rumiación y Desesperanza Aprendida

El colapso motivacional de la anhedonia se ve exacerbado y consolidado por dos patrones cognitivos disfuncionales que se apoderan del flujo de pensamiento del agente.

* **Rumiación (El Bucle Deliberativo Secuestrado):**
    * **Fenómeno:** El patrón de pensamiento repetitivo, pasivo y negativo centrado en los propios síntomas de malestar y sus posibles causas y consecuencias (Nolen-Hoeksema, 2000).
    * **Mecanismo en el MP:** La rumiación se modela como el Modo Deliberativo "secuestrado". En un estado saludable, el flujo deliberativo se utiliza para la resolución creativa de problemas. En la depresión, sin embargo, el Control Ejecutivo queda atrapado en un bucle de activación sobre una sub-red de Perceptemas de autoconcepto negativos ($X_{self}$), como $P_{soy\_un\_fracaso}$ o $P_{nadie\_me\_quiere}$. Cada ciclo de esta rumiación:
        1.  Refuerza el peso ($w_{i}$) y las asociaciones ($A_{ij}$) de estos Perceptemas negativos, haciéndolos aún más dominantes y accesibles.
        2.  Genera un estado de Significación (S) persistentemente negativo, lo que a su vez refuerza el estado de ánimo depresivo.

* **Desesperanza Aprendida (El Pronóstico Sombrío):**
    * **Fenómeno:** La creencia de que nada de lo que uno haga cambiará el resultado negativo de las cosas, llevando a la pasividad y la parálisis conductual.
    * **Mecanismo en el MP:** Este es un aprendizaje a nivel de la sabiduría estratégica. La combinación de la anhedonia (la falta de recompensa por las acciones) y la rumiación (la confirmación constante de la negatividad) "entrena" a la Función de Valor de Estado Meta ($V_{ESFU}$). Este oráculo interno, a través del aprendizaje por diferencias temporales, aprende a predecir que todos los estados futuros tienen un valor muy bajo. El agente aprende que ningún camino conduce al FUP. Esta predicción consistentemente negativa anula cualquier posible motivación para actuar, formalizando el concepto de desesperanza aprendida (Seligman, 1975) y resultando en la parálisis conductual.

El patrón completo -una brújula de recompensa rota que alimenta un pensamiento rumiante sobre el self negativo, que a su vez enseña al sistema predictivo que el futuro no tiene esperanza, llevando a la inacción que confirma todo lo anterior- es la depresión, vista como una dinámica computacional terriblemente estable.

***

## 4. Implicaciones Terapéuticas y Conclusión

Un modelo computacional de la psicopatología solo es verdaderamente útil si puede, además de explicar el trastorno, informar el tratamiento. El Modelo de los Perceptemas ofrece un marco unificador para reinterpretar las intervenciones psicoterapéuticas como procesos de "re-cableado" computacional dirigidos a modificar los patrones disfuncionales de la red de experiencia.

### 4.1 La Psicoterapia como un Proceso de Plasticidad Dirigida ($\Delta$)

Desde nuestra perspectiva, las diferentes escuelas de psicoterapia, que a menudo usan lenguajes distintos, pueden ser vistas como un conjunto de técnicas para inducir plasticidad ($\Delta$) en la red X del paciente. El terapeuta actúa como un "Control Ejecutivo" externo que ayuda al agente a generar nuevas experiencias y a re-procesar las antiguas para corregir los patrones de funcionamiento de la ansiedad y la depresión.

* **Terapia Cognitivo-Conductual (TCC):**
    * **Fenómeno:** La TCC se enfoca en identificar y modificar pensamientos automáticos negativos y conductas de evitación (Beck, 1979).
    * **Mecanismo en el MP:** La TCC es una intervención directa sobre las reglas de aprendizaje:
        * La **restructuración cognitiva** es un proceso deliberativo guiado que busca generar un error afectivo ($\delta_{S}$) y un error de valor ($\delta_{R}$), demostrando al paciente que sus predicciones catastróficas no se cumplen.
        * La **activación conductual** es una estrategia para romper el ciclo de la evitación. Al animar al paciente a realizar acciones FUP (a pesar de la falta de motivación), se busca generar nuevas experiencias que produzcan una Recompensa Intrínseca ($R_{intrinseco}$) positiva y así "despertar" la brújula motivacional rota.

* **Terapia de Esquemas y Terapias Humanistas:**
    * **Fenómeno:** Estas terapias se centran en patrones más profundos de la personalidad (esquemas) y en la búsqueda de la auto-realización.
    * **Mecanismo en el MP:**
        * La **Terapia de Esquemas** (Young, Klosko, & Weishaar, 2003) se puede ver como una intervención para modificar la significación de los Perceptemas del Self ($P_{self}$) más nucleares y negativos. El terapeuta crea un entorno seguro que permite activar estos esquemas dolorosos y asociarlos con un nuevo Perceptema de seguridad y aceptación ($P_{terapeuta\_seguro}$), re-cableando así las asociaciones ($\Delta A_{ij}$) del autoconcepto.
        * Las **terapias humanistas** trabajan directamente a nivel del sistema FUP/FUN, ayudando al paciente a reconectar con sus valores y a re-calibrar su escala ESFU.

* **Terapias de Procesamiento del Trauma (ej. Exposición, EMDR):**
    * **Fenómeno:** Estas terapias se enfocan en un problema muy específico: uno o varios Perceptemas ($P_{trauma}$) son tan tóxicos y están tan aislados o mal conectados que se disparan de forma descontrolada, "secuestrando" el estado consciente del agente.
    * **Mecanismo en el MP:** La clave de estas terapias es guiar al paciente para que reactive el $P_{trauma}$ en un entorno que es objetivamente seguro (Foa, Hembree, & Rothbaum, 2007). En el modelo, esto significa forzar la co-activación del $P_{trauma}$ (con su ESFU muy negativo) junto con un $P_{ambiente\_seguro}$ (con un ESFU muy positivo).
        * **Creación de Nuevas Asociaciones ($\Delta A_{ij}$):** Esta co-activación utiliza la regla de aprendizaje Hebbiano para crear un nuevo camino en la red: el recuerdo traumático ahora también está fuertemente conectado con la sensación de seguridad presente.
        * **Extinción del Miedo:** Al revivir la memoria sin que ocurra la consecuencia catastrófica temida, se genera un masivo error de predicción. El sistema esperaba una consecuencia FUN y no la hubo. Este error impulsa la actualización de la significación del $P_{trauma}$ ($\Delta\vec{s}_{i,mod}$), reduciendo gradualmente su valencia negativa y su arousal. La memoria no se borra, pero su "aguijón" emocional se neutraliza.

### 4.2 Conclusión Final

El Modelo de los Perceptemas ofrece un lenguaje unificado y computacional para pasar de la descripción de síndromes a la modelización de mecanismos. Al conceptualizar la ansiedad y la depresión no como estados estáticos, sino como dinámicas emergentes y auto-perpetuadas de una red de experiencia, abrimos nuevas vías para la investigación. Este enfoque sugiere que el futuro de la salud mental no reside solo en el desarrollo de nuevos fármacos o terapias, sino en la creación de herramientas que nos permitan entender y "depurar" el complejo y hermoso código de la experiencia humana. Las implicaciones para una psiquiatría más precisa, personalizada y mecanicista son profundas.

***

## Referencias Bibliográficas

* **Bar-Haim, Y., Lamy, D., Pergamin, L., Bakermans-Kranenburg, M. J., & van IJzendoorn, M. H. (2007).** Threat-related attentional bias in anxious and nonanxious individuals: a meta-analytic study. *Psychological bulletin, 133*(1), 1.
* **Beck, A. T. (1979).** *Cognitive therapy of depression*. Guilford Press.
* **Foa, E. B., Hembree, E. A., & Rothbaum, B. O. (2007).** *Prolonged exposure therapy for PTSD: Emotional processing of traumatic experiences, therapist guide*. Oxford University Press.
* **Gonzales Palacios, A. E. (2025).** *El Modelo de los Perceptemas: Una Arquitectura Computacionalmente Fundamentada, Afectiva y Motivacional para una Teoría Unificada de la Mente*. [Manuscrito no publicado o repositorio digital].
* **Hebb, D. O. (1949).** *The organization of behavior: A neuropsychological theory*. Wiley.
* **Insel, T. R., & Cuthbert, B. N. (2015).** Brain disorders? Precisely. *Science, 348*(6234), 499-500.
* **Montague, P. R., Dolan, R. J., Friston, K. J., & Dayan, P. (2012).** Computational psychiatry. *Trends in cognitive sciences, 16*(1), 72-80.
* **Nolen-Hoeksema, S. (2000).** The role of rumination in depressive disorders and mixed anxiety/depressive symptoms. *Journal of abnormal psychology, 109*(3), 504.
* **Seligman, M. E. (1975).** *Helplessness: On depression, development, and death*. W. H. Freeman.
* **Young, J. E., Klosko, J. S., & Weishaar, M. E. (2003).** *Schema therapy: A practitioner's guide*. Guilford press.