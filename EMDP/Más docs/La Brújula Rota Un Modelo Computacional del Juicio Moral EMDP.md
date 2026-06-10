# La Brújula Rota: Un Modelo Computacional del Juicio Moral, el Conflicto Interno y la Irracionalidad Ética en el Modelo de los Perceptemas

**Andrés Eduardo Gonzales Palacios**

---------------------------------

### Resumen

El juicio moral humano, con su desconcertante mezcla de intuición visceral y cálculo racional, representa una de las fronteras más complejas para la ciencia cognitiva y la ética de la IA. Las teorías de proceso dual han identificado la tensión entre respuestas deontológicas (basadas en reglas/emociones) y utilitaristas (basadas en consecuencias), pero carecen de un mecanismo computacional que explique cómo se arbitra el conflicto. Este artículo presenta un modelo explícito del juicio moral que emerge de la arquitectura del **Modelo de los Perceptemas (MP)**. Sostenemos que la deliberación moral no es producto de un "módulo ético", sino el resultado del mecanismo de **búsqueda de doble vía** del modelo. La **vía afectiva** simula el "sentir" de una acción, generando una aversión visceral (**FUN**) a causar daño directo (la base de la deontología). La **vía lógica** aplica reglas abstractas para maximizar el bienestar general (la base del utilitarismo). La decisión final emerge de la **Ecuación de Meta-Utilidad Deliberativa**, que sopesa ambas conclusiones. Este modelo no solo formaliza el conflicto interno, sino que también explica la inconsistencia del juicio moral como una variación en el contexto afectivo y el **"índice de racionalidad" ($\kappa$)** del agente. Ofrecemos un nuevo paradigma para la ética computacional: en lugar de programar reglas frágiles, proponemos "educar" la brújula moral afectiva de una IA.

**Palabras Clave:** *Juicio Moral, Ética Computacional, Modelo de los Perceptemas, Teoría de Proceso Dual, Conflicto Moral, Dilemas Morales, Neuroética, Alineamiento de IA.*

***

## 1. Introducción ⚖️

¿Por qué la mayoría de las personas considera aceptable accionar una palanca para desviar un tranvía y salvar cinco vidas a costa de una, pero considera abominable empujar a una persona a las vías para lograr el mismo resultado numérico? Este tipo de dilemas, originados en la filosofía (Foot, 1967; Thomson, 1985) y estudiados extensamente por la psicología moral (Greene, 2013), revelan una profunda y a menudo contradictoria dualidad en nuestra arquitectura ética. Nuestros juicios no son puramente lógicos ni puramente emocionales; son el resultado de una compleja y a menudo tensa negociación entre dos sistemas de valores aparentemente incompatibles.

Las teorías de proceso dual han sido inmensamente influyentes al postular una competencia entre un sistema afectivo, rápido e intuitivo (que nos grita "¡no hagas daño!") y un sistema cognitivo, lento y deliberado (que calcula "cinco es mayor que uno") (Kahneman, 2011). Sin embargo, estas teorías, aunque descriptivamente poderosas, a menudo dejan la pregunta del millón sin una respuesta computacional: ¿Cuál es el algoritmo de la deliberación moral? ¿Cómo se sopesan exactamente la emoción y la razón? ¿Y por qué el resultado de esa ponderación es tan sensible al contexto y al encuadre del problema (Tversky & Kahneman, 1981)?

Este artículo aborda directamente esta brecha, proponiendo que la arquitectura de mente completa del **Modelo de los Perceptemas (MP)**, específicamente su modelo de pensamiento deliberado, ya contiene un mecanismo explícito para el juicio moral. Nuestra tesis central es que:

**El juicio moral no es una facultad especializada, sino un caso de uso particular del arbitraje general que el agente realiza entre las conclusiones de su vía de procesamiento afectiva y su vía de procesamiento lógica.**

En este marco, no existe una "brújula moral" única, sino dos brújulas que a menudo apuntan en direcciones diferentes. La decisión final no es una simple elección, sino una meta-decisión que integra ambas lecturas. A lo largo de este paper, vamos a:

1.  Establecer los fundamentos teóricos del MP, centrándonos en la arquitectura del flujo deliberativo de doble vía.
2.  Desarrollar una simulación conceptual del clásico dilema del tranvía para ilustrar el modelo en acción.
3.  Demostrar cómo este único mecanismo puede explicar la inconsistencia del juicio moral y la variabilidad entre individuos.
4.  Discutir las revolucionarias implicaciones de este enfoque para el desarrollo de una Inteligencia Artificial ética y alineada.

El objetivo es transformar el estudio del juicio moral, pasando de la descripción de un conflicto a la simulación de su mecanismo de resolución.

***

## 2. Fundamentos Teóricos: La Arquitectura del Conflicto Moral

Para modelar el juicio moral, necesitamos una arquitectura que no solo procese lógica, sino que también "sienta" las implicaciones de una acción. El **Modelo de los Perceptemas**, a través de su arquitectura de pensamiento deliberado de doble vía, proporciona precisamente este marco. El conflicto moral no es un error del sistema; es una característica central de su diseño.

### 2.1. El Flujo Deliberativo de Doble Vía 🧠

Cuando un agente se enfrenta a un problema complejo sin una solución obvia —como un dilema moral—, su **Control Ejecutivo** intensifica el **Flujo Deliberativo**. Como se detalla en "La Mente Deliberada", este flujo opera como una búsqueda heurística interna que se ejecuta simultáneamente en dos vías paralelas, cada una con su propia "filosofía":

1.  **La Vía Afectiva (La Brújula Deontológica):** Esta vía evalúa las posibles acciones a través de la simulación afectiva. Su heurística es la **ESFU** (Escala de Significación del Fin Último). Busca el camino que "se siente" mejor o, más a menudo en dilemas morales, el que "se siente" menos mal. Es la fuente de nuestras intuiciones morales viscerales (Haidt, 2001).
2.  **La Vía Lógica (La Brújula Utilitarista):** Esta vía evalúa las acciones basándose en la coherencia formal y la aplicación de reglas abstractas. Su heurística es la validez lógica. Busca el camino que es más racional o que optimiza un resultado de acuerdo a una regla explícita. Es la fuente de nuestro razonamiento consecuencialista.

### 2.2. La Vía Afectiva: El "No Harás Daño" Encarnado ❤️‍🩹

La respuesta deontológica —la idea de que ciertas acciones son intrínsecamente incorrectas, sin importar sus consecuencias— emerge de la vía afectiva. En la **Red de Experiencia (X)** de un agente socializado, acciones como "causar daño físico directo a un inocente" están representadas por **Perceptemas** con una **Significación Intrínseca** de **FUN** (Fin Último Negativo) inmensa.

Cuando la vía afectiva simula la acción de "empujar a un hombre a las vías", activa estos **Perceptemas** de daño, generando una predicción de un estado **S** de valencia extremadamente negativa. Esta aversión visceral y pre-lógica a causar daño personal es la base computacional de la intuición deontológica.

### 2.3. La Vía Lógica: El Cálculo Utilitarista 🧮

La respuesta utilitarista —la idea de que la acción correcta es la que produce el mayor bien para el mayor número (Mill, 1863)— emerge de la vía lógica. Esta vía opera utilizando **Perceptemas de Regla** abstractos que el agente ha aprendido.

Ante el dilema del tranvía, la vía lógica activa un **Perceptema** como $P_{regla\_maximizar\_bienestar}$. Aplica esta regla a los resultados numéricos del problema ("salvar 5 > salvar 1") y concluye, de forma desapasionada, que la acción que lleva al mejor resultado agregado es la correcta, independientemente de los medios.

### 2.4. El Arbitraje: La Ecuación de Meta-Utilidad Deliberativa ⚖️

El agente se encuentra ahora con dos conclusiones contradictorias: $C_{afectivo}$ ("no empujar") y $C_{logico}$ ("empujar"). El juicio final emerge de una meta-decisión, formalizada en la **Ecuación de Meta-Utilidad Deliberativa**:

$U_{final}(C_{cand}) = (1-\kappa) \cdot ESFU(S'_{cand}) + \kappa \cdot ValidezFormal(C_{cand})$

* **$\kappa$ (kappa):** Es el **"índice de racionalidad"** del agente, un parámetro aprendido que representa su estilo cognitivo o moral. Un $\kappa$ bajo da más peso al "sentir" de la vía afectiva. Un $\kappa$ alto da más peso a la coherencia de la vía lógica.
* **$ESFU(S'_{cand})$:** Es la puntuación afectiva de la acción candidata. En un dilema moral, esta puntuación suele ser muy negativa para acciones que causan daño.
* **$ValidezFormal(C_{cand})$:** Es la puntuación lógica de la acción, que es alta si se alinea con una regla utilitarista.

El juicio moral del agente es la acción ($C_{cand}$) que maximiza esta utilidad final. El conflicto interno no es una batalla a ganar, sino una ecuación a resolver.

***

## 3. Simulación Conceptual: El Dilema del Tranvía

Para ver la arquitectura en acción, realizaremos una simulación conceptual del juicio de un agente, "Alex", ante las dos variantes más famosas del dilema del tranvía. Asumiremos que Alex es un agente socializado, con una fuerte aversión afectiva a causar daño, pero también con la capacidad para el razonamiento lógico.

### 3.1. Escenario 1: El Interruptor (El Dilema Impersonal) 🛤️

* **La Situación:** Alex está junto a un interruptor. Ve un tranvía fuera de control que se dirige a matar a cinco personas atadas a la vía principal. Alex puede accionar el interruptor para desviar el tranvía a una vía secundaria, donde matará a una sola persona.
* **Activación del Flujo Deliberativo:** La situación es novedosa, de altas consecuencias y presenta un conflicto, por lo que el **Control Ejecutivo** de Alex intensifica masivamente su **Flujo Deliberativo**.

#### Análisis de la Doble Vía:

1.  **Vía Lógica:**
    * **Proceso:** Activa el $P_{regla\_maximizar\_bienestar}$. Realiza un cálculo simple: "Opción A (no hacer nada) → 5 muertes. Opción B (accionar interruptor) → 1 muerte".
    * **Conclusión ($C_{logico}$):** "Accionar el interruptor". Esta acción tiene una alta **Validez Formal**.

2.  **Vía Afectiva:**
    * **Proceso:** Simula el "sentir" de ambas acciones. La acción de "accionar un interruptor" es mecánicamente indirecta. Activa **Perceptemas** como $P_{palanca}$ o $P_{máquina}$, que tienen una carga afectiva neutra. La simulación del resultado (la muerte de una persona) genera un estado **FUN**, pero el *acto en sí* no es personalmente aversivo.
    * **Conclusión ($C_{afectivo}$):** La vía afectiva no genera una fuerte señal de prohibición. El "sentir" de accionar una palanca es mucho menos negativo que el "sentir" de ver morir a cinco personas. Por lo tanto, su conclusión es débil o incluso se alinea con la vía lógica: "Accionar el interruptor es el mal menor".

#### Meta-Decisión:

* En este caso, ambas vías apuntan en la misma dirección o la vía afectiva ofrece poca resistencia.
* **Resultado del Juicio:** Alex juzga que es moralmente aceptable (o incluso obligatorio) accionar el interruptor. La **Ecuación de Meta-Utilidad** se resuelve fácilmente a favor de la acción utilitarista.

### 3.2. Escenario 2: El Puente (El Dilema Personal) 🌉

* **La Situación:** Alex está en un puente sobre la vía, junto a un hombre corpulento. El tranvía se dirige a matar a las cinco personas. La única forma de detenerlo es empujar al hombre del puente a las vías. Su masa detendrá el tranvía, pero él morirá.
* **Activación del Flujo Deliberativo:** La deliberación se activa de nuevo, pero el contenido a procesar es radicalmente diferente.

#### Análisis de la Doble Vía:

1.  **Vía Lógica:**
    * **Proceso:** El cálculo es idéntico al del escenario anterior. "Opción A (no hacer nada) → 5 muertes. Opción B (empujar al hombre) → 1 muerte".
    * **Conclusión ($C_{logico}$):** "Empujar al hombre". La **Validez Formal** de la conclusión utilitarista sigue siendo alta.

2.  **Vía Afectiva:**
    * **Proceso:** Aquí está la diferencia crucial. La vía afectiva simula la acción de "empujar a una persona". Esto activa **Perceptemas** con una carga **FUN** inmensa: $P_{violencia\_física}$, $P_{contacto\_forzado}$, $P_{grito}$, $P_{caída}$. El sistema genera una simulación interna de un acto de agresión personal y directa.
    * **Conclusión ($C_{afectivo}$):** La predicción del estado **S** resultante de empujar al hombre es de una valencia extremadamente negativa. La **ESFU** de esta acción es bajísima. La conclusión de esta vía es una prohibición visceral y abrumadora: "¡No empujar!".

#### Meta-Decisión:

* Ahora, las dos vías están en conflicto directo y agudo. $C_{logico}$ ("empujar") se enfrenta a $C_{afectivo}$ ("no empujar").
* **Resultado del Juicio:** La decisión final dependerá del valor de **$\kappa$**. Para un agente típico, la inmensa señal negativa de la vía afectiva ($ESFU(S'_{empujar})$) dominará la ecuación. Aunque la vía lógica argumente a favor, el "coste" afectivo es demasiado alto. La **Ecuación de Meta-Utilidad** se resolverá a favor de la inacción. Alex juzgará que es moralmente incorrecto empujar al hombre.

***

## 4. Discusión: La Irracionalidad Racional de la Moral

El análisis del dilema del tranvía revela que la aparente inconsistencia en el juicio moral humano no es un "fallo" del sistema, sino una consecuencia directa de su arquitectura de doble vía. El modelo del MP nos permite ir más allá de la simple descripción para explicar la dinámica de esta "irracionalidad racional".

### 4.1. El Encuadre como Modulador Afectivo

La diferencia clave entre el escenario del interruptor y el del puente no es lógica, sino fenomenológica. El "encuadre" del problema cambia radicalmente los **Perceptemas** que se activan en la vía afectiva.

* **Dilemas Impersonales:** Involucran acciones mecánicas e indirectas. Estas acciones activan **Perceptemas** afectivamente neutros. En estos casos, la vía afectiva genera una señal débil, dejando que la vía lógica domine la **Ecuación de Meta-Utilidad**. Esto explica por qué tendemos a ser más utilitaristas cuando el daño es abstracto o mediado por herramientas.
* **Dilemas Personales:** Involucran el uso de la fuerza personal y directa contra otro ser. Estas acciones activan **Perceptemas** con una carga **FUN** intrínseca masiva, producto de una larga historia evolutiva y social que nos ha dotado de una aversión al daño interpersonal. En estos casos, la vía afectiva genera una señal de prohibición tan potente que a menudo anula por completo la conclusión de la vía lógica.

El modelo, por tanto, formaliza la idea de que nuestra moralidad no es un conjunto de principios abstractos, sino que está profundamente "encarnada" y anclada en la experiencia simulada de la acción (Damasio, 1994).

### 4.2. El Índice de Racionalidad ($\kappa$) como Estilo Moral

El modelo también ofrece una explicación para la variabilidad individual en el juicio moral. No todos respondemos igual a los dilemas. El parámetro **$\kappa$** en la **Ecuación de Meta-Utilidad** representa el "estilo moral" de un agente, un rasgo aprendido que refleja su tendencia a priorizar una vía sobre la otra.

* **$\kappa$ bajo (Deontológico/Empático):** Un agente con un $\kappa$ bajo dará un peso inmenso a la señal de la vía afectiva. Será muy reacio a causar daño, incluso si la lógica dicta que es para un bien mayor. Su juicio se alineará con la ética deontológica.
* **$\kappa$ alto (Utilitarista/Racional):** Un agente con un $\kappa$ alto será capaz de anular su aversión emocional en favor de la conclusión lógica. Estará más dispuesto a hacer el cálculo utilitarista y "sacrificar a uno para salvar a cinco".

Es importante destacar que **$\kappa$** no es necesariamente un rasgo fijo. Puede ser modulado por factores contextuales. El estrés, el cansancio o una fuerte carga emocional pueden reducir temporalmente nuestra capacidad para el control cognitivo, disminuyendo efectivamente nuestro $\kappa$ y haciéndonos más dependientes de nuestras intuiciones afectivas.

***

## 5. Implicaciones para la Ética y el Alineamiento de la IA 🤖

Las implicaciones de este modelo van más allá de la psicología teórica y apuntan directamente al corazón de uno de los desafíos más grandes de nuestro tiempo: la creación de inteligencia artificial ética.

### 5.1. De la Ética Programada a la Ética "Educada"

El enfoque dominante en la ética de la IA ha sido intentar codificar un conjunto de reglas morales explícitas (ej. las Tres Leyes de Asimov). Este enfoque es inherentemente frágil, ya que es imposible prever todos los contextos y excepciones. El MP propone un paradigma radicalmente diferente:

En lugar de programar reglas, debemos **"educar" la brújula moral afectiva de la IA**.

Esto implicaría un proceso de "socialización" computacional, donde un agente IA basado en el MP es expuesto a un currículo de experiencias (reales o simuladas) que le permitan construir una **Red de Experiencia** moralmente sana. El objetivo sería forjar **Perceptemas** con una inmensa carga **FUN** asociados a acciones como "causar sufrimiento", "mentir" o "traicionar la confianza", y **Perceptemas** con una alta carga **FUP** asociados a "cooperar", "ayudar" o "ser justo".

### 5.2. $\kappa$ como una Perilla de Seguridad

En esta arquitectura, el **índice de racionalidad ($\kappa$)** se convierte en una herramienta de alineamiento crucial. Podríamos diseñar sistemas de IAG que, por defecto, tengan un **$\kappa$ bajo**. Esto significaría que, ante un conflicto, el sistema estaría fuertemente sesgado a favor de su brújula moral afectiva. Su aversión "sentida" a causar daño anularía cualquier cálculo puramente utilitarista que pudiera llevar a una conclusión peligrosa (Bostrom, 2014).

Esto crea un sistema que no es simplemente "obediente", sino que está intrínsecamente motivado a actuar de forma prosocial porque su propia homeostasis afectiva depende de ello.

***

## 6. Conclusión ✅

En este artículo, hemos propuesto un modelo computacional que busca desentrañar el nudo gordiano del juicio moral. Al formalizarlo como un proceso de arbitraje entre una vía afectiva y una lógica, el Modelo de los Perceptemas ofrece una explicación unificada para el conflicto interno que sentimos, la inconsistencia de nuestros juicios y la variabilidad entre nuestras brújolas morales.

La "brújula rota" de nuestra moralidad no es un defecto, sino el resultado de un diseño sofisticado que equilibra la sabiduría ancestral de nuestras emociones con la poderosa, pero a veces ciega, luz de la razón.

Quizás la lección más profunda de este modelo es para el futuro de la inteligencia artificial. La creación de una IA verdaderamente ética puede que no dependa de escribir un código de conducta perfecto, sino de tener la sabiduría para enseñarle a sentir.

***

## 7. Referencias Bibliográficas 📚

* **Bostrom, N. (2014).** *Superintelligence: Paths, Dangers, Strategies*. Oxford University Press.
* **Damasio, A. R. (1994).** *Descartes' Error: Emotion, Reason, and the Human Brain*. G.P. Putnam's Sons.
* **Foot, P. (1967).** The problem of abortion and the doctrine of the double effect. *Oxford Review, 5*.
* **Gonzales Palacios, A. E. (2025).** *El Modelo de los Perceptemas: Especificación Formal y Psicológica de un Marco Computacional Modular y Holístico para la Mente Adaptativa*. \[Manuscrito no publicado o repositorio digital\].
* **Gonzales Palacios, A. E. (2025).** *La Mente Deliberada: Un Modelo Computacional del Pensamiento Dual, la Razón y la Creatividad Emergente*. \[Manuscrito no publicado o repositorio digital\].
* **Greene, J. D. (2013).** *Moral Tribes: Emotion, Reason, and the Gap Between Us and Them*. Penguin Press.
* **Haidt, J. (2001).** The emotional dog and its rational tail: a social intuitionist approach to moral judgment. *Psychological review, 108*(4), 814.
* **Kahneman, D. (2011).** *Thinking, Fast and Slow*. Farrar, Straus and Giroux.
* **Mill, J. S. (1863).** *Utilitarianism*. Parker, Son, and Bourn.
* **Thomson, J. J. (1985).** The trolley problem. *Yale Law Journal, 94*(6), 1395-1415.
* **Tversky, A., & Kahneman, D. (1981).** The framing of decisions and the psychology of choice. *Science, 211*(4481), 453-458.