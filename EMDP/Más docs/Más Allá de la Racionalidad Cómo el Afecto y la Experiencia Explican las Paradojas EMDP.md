## Más Allá de la Racionalidad: Cómo el Afecto y la Experiencia Explican las Paradojas de Decisión Económica

**Andrés Eduardo Gonzales Palacios**

## **Resumen**

La teoría económica clásica se ha construido sobre el axioma del *Homo economicus*, un agente puramente racional que maximiza su utilidad. Sin embargo, décadas de investigación en economía conductual, iniciadas por los trabajos pioneros de Kahneman y Tversky, han demostrado empíricamente que la toma de decisiones humana está sistemáticamente plagada de sesgos y paradojas, como la aversión a la pérdida o los efectos de encuadre. Si bien estas anomalías han sido extensamente descritas, a menudo carecen de un modelo cognitivo unificado que explique, desde primeros principios computacionales, por qué emergen. Este artículo busca cerrar esa brecha, proponiendo que estos sesgos no son "errores" de un sistema lógico, sino el resultado natural y predecible de una arquitectura de mente diseñada para evaluar el mundo a través de la lente de la experiencia afectiva. Utilizamos el Modelo de los Perceptemas (MP) para demostrarlo. Sostenemos que la toma de decisiones no opera sobre valores objetivos, sino sobre la activación de Perceptemas ($P_i$), unidades de memoria que encapsulan tanto los datos de una experiencia como su valoración afectiva intrínseca ($S_i$). Detallamos cómo el cálculo de Utilidad (U) del modelo está inherentemente sesgado por la Significación (S) emergente de estas memorias activadas. A través de simulaciones conceptuales, demostramos cómo la aversión a la pérdida emerge directamente de la mayor intensidad afectiva (valor FUN) de los Perceptemas asociados a experiencias negativas en comparación con los positivos (FUP). Explicamos los efectos de encuadre como el resultado de cómo diferentes presentaciones de un problema pre-activan distintos fondos contextuales en la red, alterando el estado S y, por tanto, la decisión final. Finalmente, utilizamos la Ecuación de Meta-Utilidad Deliberativa para modelar el conflicto entre una opción lógicamente óptima y una afectivamente preferida, explicando la tensión entre el "inversor racional" y el "inversor emocional". Este trabajo ofrece un puente entre la economía conductual y la ciencia cognitiva computacional, y proporciona un plano para construir agentes de IA con una capacidad de decisión más humanamente realista.

### **Palabras Clave**

Economía Conductual, Toma de Decisiones, Sesgos Cognitivos, Aversión a la Pérdida, Teoría de la Perspectiva (Prospect Theory), Computación Afectiva, Arquitecturas Cognitivas, Modelo de los Perceptemas, Neuroeconomía.

---
### **1. Introducción**

Durante gran parte del siglo XX, el estudio de la decisión económica estuvo dominado por el paradigma del agente racional, el *Homo economicus* (Persky, 1995). Este modelo, de una elegancia matemática innegable, postula un individuo que toma decisiones consistentes, basadas en un cálculo de utilidad que busca maximizar sus ganancias de forma objetiva. Sin embargo, la revolución de la economía conductual, liderada por las investigaciones seminales de Daniel Kahneman y Amos Tversky (1979), demostró de forma concluyente que este modelo idealizado falla sistemáticamente al predecir el comportamiento humano real. Lejos de ser calculadores lógicos, los seres humanos exhibimos una serie de sesgos cognitivos y paradojas en nuestras decisiones: valoramos más una pérdida que una ganancia equivalente (aversión a la pérdida), nuestras elecciones cambian dependiendo de cómo se nos presenta la misma información (efectos de encuadre), y somos influenciados por anclas irrelevantes.

Si bien la economía conductual ha sido extraordinariamente exitosa en *describir* y *catalogar* estas "anomalías" de la racionalidad (Thaler, 2015), ha dejado en gran medida sin responder una pregunta más profunda: ¿cuál es el **mecanismo cognitivo subyacente** que las genera? ¿Son estos sesgos simples "errores" o "fallos" en un sistema de razonamiento que debería ser lógico, o son, por el contrario, el resultado coherente y predecible de una arquitectura mental que opera bajo un conjunto de principios diferente?

Este artículo argumenta a favor de esta segunda visión. Proponemos un modelo computacional que busca explicar estas paradojas de la decisión, no como desviaciones de la racionalidad, sino como la consecuencia natural de una mente que toma decisiones basándose en la **experiencia afectiva acumulada**. Para ello, utilizamos la arquitectura de mente completa del **Modelo de los Perceptemas (MP)** (Gonzales Palacios, 2025). Nuestra tesis central es que la toma de decisiones no opera sobre un cálculo de valores abstractos y objetivos, sino sobre la **simulación de experiencias futuras**, una simulación que está intrínsecamente coloreada por el valor afectivo de nuestras memorias pasadas.

Sostenemos que el "valor" de una opción no es un número, sino el estado de Significación Global (S) —un estado afectivo-cognitivo consciente— que su simulación evoca en la red de experiencia del agente. A través de este marco, demostraremos cómo:

1.  La **aversión a la pérdida** emerge directamente de la asimetría fundamental en la intensidad afectiva de las experiencias negativas (FUN) frente a las positivas (FUP).
2.  Los **efectos de encuadre** son el resultado de cómo diferentes formulaciones lingüísticas activan distintos "fondos" contextuales en la red de memoria, alterando el estado S inicial y, por tanto, sesgando la evaluación de las opciones.
3.  El conflicto entre la decisión "racional" y la "emocional" puede ser modelado explícitamente a través de la **Ecuación de Meta-Utilidad Deliberativa**, que arbitra entre una vía lógica y una vía afectiva.

Este trabajo busca tender un puente entre la economía conductual y la ciencia cognitiva computacional, ofreciendo un modelo mecanicista que no solo predice los sesgos, sino que explica su origen en la propia arquitectura de una mente experiencial y afectiva.

---
### **2. Fundamentos: Una Arquitectura para la Decisión Afectiva**

Para explicar las paradojas de la decisión económica, es necesario abandonar el modelo del agente racional y adoptar una arquitectura que coloque la experiencia y el afecto en el centro del proceso. El Modelo de los Perceptemas (MP) proporciona esta arquitectura. En lugar de un cálculo lógico sobre valores objetivos, el MP postula que la decisión es una respuesta a un estado interno, afectivo y consciente, que emerge de la resonancia de la situación actual con la totalidad de la experiencia pasada del agente. Esta sección resume los componentes del modelo que son cruciales para entender este proceso.

#### **2.1 La Experiencia como Moneda: El Rol del Perceptema**

En el MP, la unidad fundamental del conocimiento no es un hecho o un número, sino el **Perceptema ($P_i$)**, la encapsulación de una experiencia vivida. Cada Perceptema contiene no solo la información perceptual de un evento (lo que se vio, oyó, etc.), sino también su **Significación intrínseca ($S_i$)**, que es su valoración afectiva. Este diseño es clave: el "valor" no es una propiedad externa del mundo, sino una cualidad aprendida e intrínseca a nuestras memorias. Una memoria de "ganar 100 dólares" ($P_{ganancia}$) y una de "perder 100 dólares" ($P_{perdida}$) no son simétricas; el $P_{perdida}$ contendrá una Significación con una intensidad afectiva (arousal, valencia negativa) mucho mayor, un principio alineado con la neurociencia del afecto que muestra una mayor reactividad cerebral a los estímulos negativos (Cacioppo & Berntson, 1994).

#### **2.2 La Decisión como Simulación: El Cálculo de Utilidad (U)**

La selección de una acción en el MP no es una simple elección de la opción con el mayor "pago" esperado. Es un proceso de simulación sofisticado, formalizado en el cálculo de **Utilidad (U)**. El agente evalúa cada opción posible simulando internamente el estado mental futuro ($S'$) al que conduciría y evaluando ese estado, un enfoque consistente con la hipótesis del marcador somático (Damasio, 1994). Este cálculo integra dos componentes:

1.  **El Valor Inmediato:** Representa la influencia del hábito y del estado afectivo actual (S). Es la parte más rápida e impulsiva de la decisión, respondiendo a la pregunta: "¿Qué se siente bien hacer ahora, basado en lo que ha funcionado en el pasado?".
2.  **El Valor Futuro Predicho:** Representa la capacidad del agente para la planificación a largo plazo. El sistema simula el estado futuro ($S'$) y lo evalúa usando la **Escala de Significación del Fin Último (ESFU)**, que mide si ese estado futuro alinea al agente con su meta abstracta de bienestar y florecimiento (FUP). Responde a la pregunta: "¿Esta opción, a largo plazo, es buena para mí?".

La decisión final emerge de un balance entre estas two "voces", la del presente y la del futuro.

#### **2.3 El Contexto como Molde: El Fondo Asociativo**

Ninguna decisión se toma en un vacío. El MP modela el contexto a través de la **propagación de la activación** en la Red de Experiencia (X). Cuando se presenta un problema de decisión, los Perceptemas que representan sus elementos se activan, pero esta activación se propaga a un "fondo" de memorias asociadas. Este fondo contextual pre-activa la red y genera el estado de Significación inicial (S) desde el cual se evaluarán las opciones. Como veremos, este mecanismo es la clave para explicar los **efectos de encuadre**: diferentes formas de presentar el mismo problema activan diferentes fondos asociativos, llevando a diferentes estados S iniciales y, por lo tanto, a diferentes decisiones. La "racionalidad" de una elección es, por tanto, inseparable del contexto experiencial que la propia descripción del problema evoca en la mente del decisor.

---
### **3. Modelando las Paradojas de la Decisión**

Con la arquitectura del MP establecida, ahora podemos demostrar cómo esta da lugar a los sesgos sistemáticos observados en la economía conductual. Esta sección utiliza simulaciones conceptuales para explicar la aversión a la pérdida y los efectos de encuadre, no como fallos de la lógica, sino como el producto coherente de un sistema de decisión afectivo y experiencial.

#### **3.1 Aversión a la Pérdida como Asimetría Afectiva**

La aversión a la pérdida es el principio, central en la Teoría de la Perspectiva (Kahneman & Tversky, 1979), que postula que el impacto psicológico de una pérdida es aproximadamente el doble de intenso que el de una ganancia de la misma magnitud. El MP explica esta asimetría a nivel de la representación de la memoria.

* **Simulación Conceptual:**
    1.  **Experiencia de Ganancia:** Un agente gana 100 dólares. Esta experiencia novedosa crea un Perceptema, $P_{ganar100}$. Su Significación intrínseca ($S_{ganar100}$) tendrá una valencia positiva, alineada con el FUP.
    2.  **Experiencia de Pérdida:** El mismo agente pierde 100 dólares. Se crea un Perceptema, $P_{perder100}$. Su Significación ($S_{perder100}$) tendrá una valencia negativa, alineada con el FUN.
    3.  **La Asimetría Clave:** Debido a un sesgo evolutivo de negatividad (los estímulos amenazantes requieren una respuesta más urgente para la supervivencia), la intensidad afectiva (Arousal) codificada en $S_{perder100}$ es significativamente mayor que la de $S_{ganar100}$ (Baumeister et al., 2001). El "dolor" de la pérdida se graba en la memoria con más fuerza que el "placer" de la ganancia.

* **El Impacto en la Decisión:**
    Consideremos ahora una apuesta: 50% de probabilidad de ganar 100 dólares, 50% de perder 100 dólares. Un agente racional vería el valor esperado como cero y podría ser indiferente. Un agente MP, sin embargo, al evaluar la opción, simula ambos futuros:
    * La simulación de "ganar" activa el $P_{ganar100}$, evocando un estado $S'_{ganancia}$ moderadamente positivo.
    * La simulación de "perder" activa el $P_{perder100}$, evocando un estado $S'_{perdida}$ **intensamente** negativo.

Al promediar estas dos simulaciones en su cálculo de Utilidad (U), el impacto desproporcionadamente negativo de la pérdida simulada hace que la utilidad total de la apuesta sea negativa. El agente **siente** que la apuesta es mala y la rechaza. La aversión a la pérdida no es un error de cálculo, sino una predicción afectiva precisa basada en la asimetría de sus experiencias pasadas.

#### **3.2 Efectos de Encuadre como Sesgo Contextual de la Red**

Los efectos de encuadre (`framing effects`) ocurren cuando diferentes presentaciones de la misma información llevan a decisiones diferentes (Tversky & Kahneman, 1981). El MP explica esto como un proceso de **cegado (`priming`) asociativo**.

* **Simulación Conceptual (El Problema de la Enfermedad Asiática):**
    A los participantes se les pide que elijan entre dos programas para combatir una enfermedad que se espera que mate a 600 personas.

    * **Encuadre 1 (Vidas Salvadas):**
        * Programa A: "Se salvarán 200 personas".
        * Programa B: "Hay 1/3 de probabilidad de que se salven 600 personas y 2/3 de que no se salve nadie".
        La mayoría de la gente elige el Programa A (aversión al riesgo).

    * **Encuadre 2 (Vidas Perdidas):**
        * Programa C: "Morirán 400 personas".
        * Programa D: "Hay 1/3 de probabilidad de que nadie muera y 2/3 de que mueran 600 personas".
        La mayoría de la gente elige el Programa D (búsqueda de riesgo).

    Aunque A=C y B=D en términos lógicos, las decisiones se invierten.

* **Explicación en el MP:**
    1.  **Encuadre 1 ("Salvar"):** La palabra "salvar" activa un Perceptema de palabra, $P_{palabra\_"salvar"}$. Este, a su vez, activa por asociación un fondo contextual de Perceptemas con valencia positiva ($P_{ayuda}$, $P_{vida}$, $P_{seguridad}$). El estado de Significación inicial (S) desde el que se evalúan las opciones es positivo (FUP). En un contexto de ganancias, el agente prefiere la opción segura (Programa A) para asegurar un resultado FUP.
    2.  **Encuadre 2 ("Morir"):** La palabra "morir" activa un $P_{palabra\_"morir"}$, que evoca un fondo contextual de Perceptemas con valencia negativa ($P_{perdida}$, $P_{dolor}$, $P_{amenaza}$). El estado S inicial es negativo (FUN). En un contexto de pérdidas, la opción segura (Programa C) significa aceptar una pérdida segura, lo cual es afectivamente muy aversivo. Por lo tanto, el agente se vuelve propenso al riesgo, prefiriendo la opción incierta (Programa D) que ofrece una posibilidad, aunque sea pequeña, de evitar por completo el estado FUN.

El efecto de encuadre no es un fallo de la lógica, sino una demostración de que la decisión está **situada en un contexto afectivo**. El lenguaje del problema no solo transmite datos; moldea el estado emocional del decisor, y es desde ese estado emocional que se evalúa el futuro.

---
### **4. El Inversor Racional vs. el Emocional: Modelando el Conflicto Interno**

Los sesgos como la aversión a la pérdida operan a menudo de forma rápida e intuitiva, a través del flujo reactivo del pensamiento (Sistema 1). Sin embargo, muchas decisiones económicas importantes, como las de inversión, involucran una deliberación más consciente (Sistema 2). Es aquí donde el conflicto entre la "razón" y la "emoción" se vuelve explícito. El MP modela este conflicto a través de la interacción de sus dos flujos de pensamiento y la **Ecuación de Meta-Utilidad Deliberativa**.

* **Escenario de Conflicto:** Un inversor ve que una de sus acciones ha caído un 20%.
    * **Flujo Reactivo:** La percepción de la pérdida activa inmediatamente el $P_{perdida}$ y Perceptemas asociados al pánico. El estado S es de alta ansiedad (FUN). La acción impulsiva con mayor Utilidad inmediata es "vender ahora para detener el dolor".
    * **Flujo Deliberativo:** El estado de ansiedad crea una alta "intensidad de necesidad", intensificando la deliberación.
        * **Vía Lógica:** El agente activa Perceptemas de regla abstractos ($P_{regla\_inversion}$) como "comprar barato, vender caro" o "no vender en pánico". Analiza los fundamentos de la empresa y concluye que la caída es temporal. La conclusión lógica es $C_{logico}$ = "mantener o incluso comprar más".
        * **Vía Afectiva:** La búsqueda guiada por el afecto simula el futuro. La simulación de "vender" lleva a un estado de alivio inmediato (un FUP a corto plazo). La simulación de "mantener" prolonga el estado de ansiedad y abre la posibilidad de una pérdida aún mayor (un FUN catastrófico). La conclusión afectiva es $C_{afectivo}$ = "vender".
    * **Meta-Decisión:** El inversor se enfrenta a dos conclusiones opuestas. La decisión final dependerá de su **"índice de racionalidad" ($\kappa$)**:
        * Un **inversor experimentado** puede haber aprendido a tener un $\kappa$ alto en contextos financieros. Dará más peso a la $ValidezFormal$ de la vía lógica y decidirá "mantener", ejerciendo autocontrol sobre su pánico.
        * Un **inversor novato** puede tener un $\kappa$ bajo, siendo dominado por el miedo a la pérdida. Dará más peso al $ESFU$ del estado simulado de alivio y decidirá "vender", sucumbiendo a la presión emocional.

Este mecanismo no solo explica las decisiones subóptimas, sino que modela la **tensión psicológica** de la deliberación económica como una competencia computacional entre la coherencia lógica y el bienestar afectivo.

---
### **5. Discusión**

El Modelo de los Perceptemas, aplicado al dominio de la decisión económica, ofrece un cambio de paradigma. En lugar de ver los sesgos como "errores" que se desvían de una norma racional, los redefine como el resultado coherente de una arquitectura cognitiva diseñada para navegar un mundo incierto basándose en la experiencia afectiva.

#### **5.1 Implicaciones para la Economía Conductual y la Neuroeconomía**

Este modelo proporciona un **mecanismo unificador** para muchos de los sesgos descritos por la Teoría de la Perspectiva y otros marcos de la economía conductual. La aversión a la pérdida, los efectos de encuadre y las decisiones impulsivas pueden ser vistos como diferentes manifestaciones del mismo proceso subyacente: la evaluación de opciones a través de la simulación de estados afectivos futuros. Para la neuroeconomía, el modelo genera hipótesis comprobables: las decisiones enmarcadas en términos de "pérdidas" deberían correlacionarse con una mayor activación en áreas cerebrales asociadas a la amenaza (como la amígdala) (De Martino et al., 2006), mientras que el ejercicio del autocontrol financiero (un $\kappa$ alto) debería implicar una mayor activación de la corteza prefrontal, asociada al control ejecutivo (McClure et al., 2004).

#### **5.2 Implicaciones para la Inteligencia Artificial**

Construir agentes de IA que tomen decisiones en dominios económicos o sociales requiere ir más allá de la optimización lógica. Un agente puramente racional sería un mal predictor del comportamiento humano y un mal colaborador en equipos mixtos humano-IA. El MP ofrece un plano para una **IA con una toma de decisiones más humanamente realista**:

* **Agentes Predictivos:** Un agente MP podría predecir con mayor precisión las decisiones de los consumidores o los movimientos del mercado, ya que su modelo incorpora los sesgos afectivos que realmente impulsan el comportamiento humano.
* **Asesores Financieros de IA:** Un asesor de IA basado en el MP podría entender por qué un usuario está a punto de tomar una decisión de pánico. En lugar de simplemente presentar datos lógicos, podría enmarcar su consejo de una manera que reconozca y module el estado afectivo del usuario, siendo un comunicador más efectivo.

---
### **6. Conclusión**

Hemos argumentado que las paradojas de la decisión económica no son una prueba de la "irracionalidad" humana, sino de que la mente opera con una racionalidad diferente: una **racionalidad afectiva y experiencial**. El Modelo de los Perceptemas formaliza esta idea, presentando una arquitectura donde el valor no es un número objetivo, sino un sentimiento que emerge de la interacción entre la situación presente y la historia de vida del individuo.

Al demostrar cómo la asimetría afectiva de nuestras memorias genera la aversión a la pérdida, y cómo el contexto lingüístico moldea nuestras decisiones a través del cebado asociativo, hemos ofrecido un modelo mecanicista que unifica una serie de sesgos bien documentados. La capacidad del modelo para formalizar el conflicto interno entre la lógica y la emoción subraya aún más su poder explicativo.

Este enfoque representa un paso importante para cerrar la brecha entre la economía conductual y la ciencia cognitiva computacional. Más allá de la teoría, ofrece una visión para el futuro de la IA: la creación de agentes que puedan entender y participar en nuestro mundo económico y social, no como calculadores perfectos, sino como entidades que comprenden que, para los humanos, el valor de las cosas es inseparable de cómo nos hacen sentir.

---
### **7. Referencias Bibliográficas**

* Baumeister, R. F., Bratslavsky, E., Finkenauer, C., & Vohs, K. D. (2001). Bad is stronger than good. *Review of General Psychology, 5*(4), 323–370.
* Cacioppo, J. T., & Berntson, G. G. (1994). Relationship between attitudes and evaluative space: A critical review, with emphasis on the separability of positive and negative substrates. *Psychological Bulletin, 115*(3), 401–423.
* Damasio, A. R. (1994). *Descartes' Error: Emotion, Reason, and the Human Brain*. G.P. Putnam's Sons.
* De Martino, B., Kumaran, D., Seymour, B., & Dolan, R. J. (2006). Frames, biases, and rational decision-making in the human brain. *Science, 313*(5787), 684–687.
* Gonzales Palacios, A. E. (2025). *El Modelo de los Perceptemas: Especificación Formal y Psicológica de un Marco Computacional Modular y Holístico para la Mente Adaptativa*. [Manuscrito no publicado o repositorio digital].
* Kahneman, D., & Tversky, A. (1979). Prospect theory: An analysis of decision under risk. *Econometrica, 47*(2), 263–291.
* McClure, S. M., Laibson, D. I., Loewenstein, G., & Cohen, J. D. (2004). Separate neural systems value immediate and delayed monetary rewards. *Science, 306*(5695), 503–507.
* Persky, J. (1995). The ethology of Homo economicus. *Journal of Economic Perspectives, 9*(2), 221–231.
* Thaler, R. H. (2015). *Misbehaving: The Making of Behavioral Economics*. W. W. Norton & Company.
* Tversky, A., & Kahneman, D. (1981). The framing of decisions and the psychology of choice. *Science, 211*(4481), 453–458.