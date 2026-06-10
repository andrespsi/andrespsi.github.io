## Igualación Perceptémica: Un Modelo Computacional para la Emergencia del Entendimiento Mutuo, el Prejuicio y la Norma Social

**Andrés Eduardo Gonzales Palacios**

--------------------------------------------------

### **Resumen**

El campo de la ciencia social computacional se ha esforzado por modelar fenómenos colectivos, pero a menudo carece de un mecanismo explícito que conecte la dinámica de la experiencia subjetiva individual con la emergencia de estructuras sociales a gran escala. Las arquitecturas de agentes actuales, incluyendo los Grandes Modelos de Lenguaje, operan sin una teoría psicológicamente fundamentada del entendimiento mutuo, el conflicto o el origen de los valores compartidos. Este artículo introduce y formaliza el concepto de **Igualación Perceptémica**, un mecanismo computacional derivado del Modelo de los Perceptemas (MP), una arquitectura de mente completa y afectivamente fundamentada. Postulamos que la comunicación no es una mera transferencia de información, sino un proceso dinámico en el que un agente emisor intenta evocar en un agente receptor un estado afectivo-cognitivo consciente (Significación Global, S) que sea funcionalmente equivalente al suyo propio. El éxito o fracaso de este proceso, medido por la similitud entre los estados S de los agentes, depende directamente del solapamiento de sus redes de experiencia (X). Utilizando un Sistema Multi-Agenta basado en el Modelo de los Perceptemas (MAS-MP), demostramos cómo este único mecanismo subyacente puede explicar la emergencia de tres fenómenos sociales fundamentales. Primero, simulamos la aparición del **entendimiento mutuo** y el **malentendido** como un resultado directo de la convergencia o divergencia de las redes experienciales de los agentes. Segundo, modelamos la formación de la **identidad grupal** y el **prejuicio** como un proceso de aprendizaje donde la igualación exitosa repetida refuerza los lazos intragrupales, mientras que la adquisición de Perceptemas negativos sobre un "otro" a través del aprendizaje vicario, sin la corrección de la experiencia directa, cristaliza la hostilidad intergrupal. Tercero, detallamos cómo una conducta, al ser reforzada a gran escala por el poderoso Fin Último Positivo (FUP) de la aceptación social, se consolida como una **norma social** ($P_{regla\_social}$) que ejerce una presión descendente sobre el cálculo de utilidad individual. Este enfoque no solo proporciona un nuevo y robusto marco para la simulación social, sino que también ofrece una hoja de ruta para el desarrollo de una Inteligencia Artificial General (IAG) socialmente consciente, capaz de anclar su comportamiento en una comprensión profunda de la experiencia subjetiva humana.

### **Palabras Clave**

Psicología Social Computacional, Sistema Multi-Agente (MAS), Arquitectura Cognitiva, Igualación Perceptémica, Entendimiento Mutuo, Formación de Prejuicio, Emergencia de Normas Sociales, Modelo de los Perceptemas, Cognición Social.

---
### **1. Introducción**

La condición humana es inseparable de su naturaleza social. Desde la coordinación en grupos pequeños hasta la formación de culturas complejas, nuestra capacidad para interactuar, entendernos y construir un significado compartido es la base de la civilización. Sin embargo, a pesar de su centralidad, el mecanismo fundamental que permite la emergencia de la cohesión (y el conflicto) social a partir de la experiencia subjetiva individual sigue siendo uno de los mayores desafíos para la ciencia. ¿Cómo es que dos mentes, cada una con su universo privado de experiencias y sentimientos, logran alcanzar un estado de entendimiento mutuo? ¿Y cuáles son los procesos que, a la inversa, conducen al malentendido, la formación de prejuicios y la hostilidad intergrupal?

El campo de la ciencia social computacional ha intentado responder a estas preguntas mediante la simulación de agentes (Epstein, 2006), pero a menudo estos modelos se basan en reglas de comportamiento simplificadas que no capturan la riqueza de la cognición y el afecto humanos. Más recientemente, los Grandes Modelos de Lenguaje (LLMs) han demostrado una capacidad impresionante para imitar la conversación social, pero operan sin un anclaje en la experiencia vivida, sensorial y afectiva. Su "comprensión" es una proeza de correlación estadística, no de significado subjetivo (Bender & Koller, 2020), lo que hace que su inteligencia social sea frágil y carente de una base teórica sobre la experiencia interna. La brecha crítica en el conocimiento científico actual reside en la falta de una arquitectura computacional que conecte de forma explícita y rigurosa la maquinaria de la mente individual con la dinámica emergente de la interacción colectiva.

Este artículo busca cerrar esa brecha. Proponemos una solución derivada de una arquitectura de mente completa, unificada y computacionalmente especificada: el **Modelo de los Perceptemas (MP)**. Sostenemos que para modelar la sociedad, primero debemos modelar al individuo de una manera psicológicamente plausible. El MP formaliza la mente como una vasta red de **Perceptemas** ($P_i$), unidades de memoria que encapsulan la experiencia no solo en sus componentes perceptuales (lo que se vio, oyó o sintió corporalmente), sino también en su valoración afectiva intrínseca (cómo nos hizo sentir). Presentamos el mecanismo central de la interacción social en este marco: la **Igualación Perceptémica**.

La Igualación Perceptémica redefine la comunicación. No es una simple transmisión de datos (Shannon, 1948), sino un proceso dinámico en el que un agente emisor intenta, a través de sus acciones, evocar en la mente de un agente receptor un estado afectivo-cognitivo consciente (la **Significación Global, S**) que sea funcionalmente equivalente al suyo propio. El éxito o fracaso de este proceso no está garantizado; es una propiedad emergente que depende fundamentalmente del grado de solapamiento entre las redes de experiencia ($X$) de los agentes involucrados. Utilizando un Sistema Multi-Agente basado en el Modelo de Perceptemas (MAS-MP), este artículo demostrará que un amplio espectro de fenómenos sociales complejos puede explicarse como el resultado directo de este único y fundamental mecanismo de alineación de estados subjetivos.

Específicamente, demostraremos cómo el proceso de Igualación Perceptémica da lugar a tres dinámicas sociales emergentes de creciente complejidad. Primero, modelaremos el **entendimiento mutuo** como el resultado de una igualación exitosa entre agentes con experiencias compartidas, y el **malentendido** como el resultado predecible de la interacción entre redes dispares. Segundo, explicaremos la formación de la **identidad grupal** y el **prejuicio** (Tajfel & Turner, 1979) como un proceso de aprendizaje a largo plazo, donde la igualación fluida y reforzante solidifica los lazos intragrupales, mientras que el prejuicio emerge de la adquisición de Perceptemas negativos sobre un "otro" a través del aprendizaje vicario cultural (Bandura, 1977), sin la oportunidad de ser corregido por la experiencia directa. Finalmente, demostraremos cómo una conducta, al ser adoptada a gran escala y reforzada por el poderoso Fin Último Positivo (FUP) de la aceptación social, cristaliza en una **norma social** abstracta ($P_{regla\_social}$) que ejerce una presión descendente sobre el proceso de decisión individual (Cialdini & Trost, 1998).

En las siguientes secciones, presentaremos primero los fundamentos conceptuales del Modelo de Perceptemas necesarios para entender la cognición social. A continuación, detallaremos formalmente el mecanismo de la Igualación Perceptémica. Posteriormente, dedicaremos secciones individuales a la simulación y el análisis de la emergencia del entendimiento, el prejuicio y las normas. Finalmente, discutiremos las profundas implicaciones de este enfoque para el futuro de la ciencia social computacional, la psicología y el desarrollo de una inteligencia artificial verdaderamente social.

---
### **2. Fundamentos: El Modelo de Perceptemas como Arquitectura para la Cognición Social**

Para modelar la interacción social de manera significativa, es indispensable contar con una arquitectura de agente que posea una teoría plausible de la experiencia subjetiva. La cognición social no emerge de reglas lógicas en el vacío, sino de la interacción entre mentes que perciben, sienten, recuerdan y son motivadas por valores intrínsecos. El Modelo de los Perceptemas (Gonzales Palacios, 2025) proporciona esta base. Esta sección resume los componentes de la arquitectura que son cruciales para entender la dinámica de la Igualación Perceptémica.

#### **2.1 El Perceptema y la Red de Experiencia (X): La Base del Significado Subjetivo**

La premisa central del MP es que la unidad fundamental de la mente es el **Perceptema ($P_i$)**, un "átomo" de memoria experiencial. A diferencia de un dato pasivo, un Perceptema es una estructura computacional activa que encapsula una experiencia en toda su riqueza:

* **Prototipos Perceptuales Modulares ($P_i = \{\vec{p}_{i,mod}\}$)**: La huella sensorial de la experiencia, desglosada por cada modalidad (visual, auditiva, interoceptiva, etc.). Esto permite un anclaje (grounding) del conocimiento en la percepción (Barsalou, 1999).
* **Significaciones Intrínsecas Modulares ($S_i = \{\vec{s}_{i,mod}\}$)**: El corazón afectivo. Cada prototipo perceptual tiene asociada su propia valoración emocional, representada como un vector en un espacio multidimensional (ej. Valencia, Arousal, Control), en línea con los modelos dimensionales del afecto (Russell, 1980). Esta granularidad es clave para modelar la ambivalencia y la complejidad del sentir.

Estos Perceptemas no existen de forma aislada; están interconectados en una vasta y plástica **Red de Experiencia (X)** a través de asociaciones ponderadas ($A_{ij}$), inspirada en los modelos conexionistas (Rumelhart & McClelland, 1986). La estructura única de la red X de un agente, formada a lo largo de su vida, constituye la totalidad de su conocimiento, sus creencias, su identidad y su sistema de valores. Es el "terreno" subjetivo sobre el cual se interpretará cualquier estímulo social.

#### **2.2 El Ciclo del Perceptema: La Dinámica de la Interpretación**

La interacción de un agente con el mundo se gobierna por el **Ciclo del Perceptema**, un proceso continuo de percepción-acción. Para la cognición social, dos etapas son fundamentales:

1.  **Activación de Red ($E \rightarrow \vec{a}_{final}$)**: Un estímulo externo (ej. la acción comunicativa de otro agente) es procesado como un Estímulo Modular (E). Este estímulo "resuena" con la red X, activando los Perceptemas más similares. Esta activación inicial se propaga a través de las asociaciones, evocando un "fondo" contextual. El resultado es un patrón de activación final ($\vec{a}_{final}$) que representa la interpretación completa y situada del estímulo.
2.  **Emergencia de Significación ($\vec{a}_{final} \rightarrow S$)**: A partir de este patrón de activación, el sistema integra las valoraciones afectivas ($S_i$) de todas las memorias activas para construir un único estado consciente: la **Significación Global (S)**. Este vector es el correlato funcional de la experiencia subjetiva del agente en ese instante; su "sentir" unificado sobre la situación, análogo al concepto de "core affect" (Russell, 2003) y a la construcción de la emoción (Barrett, 2017). Es este estado S el que un agente intenta "igualar" en otro durante la comunicación.

#### **2.3 La Brújula Interna (FUP/FUN) y el Aprendizaje Social**

El comportamiento social está profundamente motivado. El MP formaliza esto a través de una "brújula interna":

* **Fines Últimos (FUP/FUN)**: El agente está orientado intrínsecamente hacia estados de florecimiento y coherencia (**F**in **Ú**ltimo **P**ositivo) y a la evitación del daño y la desintegración (**F**in **Ú**ltimo **N**egativo), un principio inspirado en las teorías de la autodeterminación (Deci & Ryan, 2000).
* **Aprendizaje Vicario Refinado**: El agente aprende observando a otros (Bandura, 1977). Crucialmente, el impacto de este aprendizaje se modula por la significación que el agente observado tiene para el observador. Aprendemos más intensamente de aquellos que valoramos. Este mecanismo es el motor principal para la transmisión de normas y valores culturales.

Esta arquitectura, que pone la experiencia afectiva y la motivación en el centro del procesamiento cognitivo, proporciona una base sólida y psicológicamente plausible para modelar la complejidad de la interacción social. Es sobre estos fundamentos que construiremos nuestra teoría de la Igualación Perceptémica.

---
### **3. El Mecanismo de la Igualación Perceptémica**

La comunicación y el entendimiento mutuo son fenómenos tan omnipresentes que a menudo subestimamos su complejidad computacional. La visión tradicional de la comunicación como una "transferencia de información" es insuficiente, ya que no explica por qué un mismo mensaje puede generar interpretaciones radicalmente distintas en diferentes individuos. Proponemos un nuevo marco: la comunicación como un proceso de **Igualación Perceptémica**.

#### **3.1 Definición Formal: Un Proceso de Alineación de Estados Subjetivos**

La Igualación Perceptémica es el proceso mediante el cual un agente emisor (A) selecciona una acción comunicativa ($C_A$) con el objetivo (implícito o explícito) de inducir en un agente receptor (B) un estado de Significación Global ($S_B$) que sea lo más similar posible a su propio estado de Significación original ($S_A$). El éxito de la comunicación no se mide por la cantidad de bits transferidos, sino por el grado de alineación entre los estados subjetivos de los agentes.

Formalmente, el **grado de Igualación Perceptémica ($\Psi$)** en un intercambio comunicativo se puede definir como la similitud coseno entre los dos vectores de Significación Global:

$\Psi(S_A, S_B) = \frac{S_A \cdot S_B}{||S_A||_2 \cdot ||S_B||_2}$

Un valor de $\Psi$ cercano a 1 indica un alto grado de entendimiento mutuo (los agentes están "sintiendo" la situación de manera similar), mientras que un valor cercano a 0 o negativo indica un malentendido o una interpretación divergente. Es crucial entender que la igualación no está garantizada; es una propiedad emergente y dinámica de la interacción.

#### **3.2 El Bucle Comunicativo en un Sistema Multi-Agente (MAS-MP)**

La dinámica de la igualación se desarrolla a través de un bucle de interacción que acopla los ciclos cognitivos de los agentes involucrados. Consideremos un intercambio básico entre el Agente A (emisor) y el Agente B (receptor):

1.  **Intención y Codificación (Agente A)**: El proceso en A comienza con un estado interno $S_A$. En la Etapa 3 de su ciclo, A evalúa sus posibles acciones comunicativas ($C_A$). La acción seleccionada es aquella que, según su modelo predictivo, tiene la mayor probabilidad de generar un estado $S_B$ alineado con $S_A$ y de acercarlo a sus metas FUP.
2.  **Acción y Percepción ($A \rightarrow B$)**: A ejecuta la acción $C_A$ (palabras, gestos, tono de voz). Esta acción se manifiesta en el entorno como un Estímulo Modular ($E_B$) para el agente B.
3.  **Interpretación y Emergencia de Significación (Agente B)**: B procesa $E_B$ a través de su propio ciclo. El estímulo resuena con su red de experiencia única ($X_B$), activando un patrón $\vec{a}_{B,final}$ y dando lugar a la emergencia de su propio estado de Significación, $S_B$. **Este es el paso más crítico**: debido a que $X_A \neq X_B$, es casi inevitable que $S_B \neq S_A$.
4.  **Respuesta y Feedback ($B \rightarrow A$)**: B, ahora en estado $S_B$, selecciona una acción de respuesta, $C_B$, que se convierte en un nuevo estímulo ($E_A$) para A.
5.  **Evaluación y Aprendizaje (Agente A)**: A procesa la respuesta de B, generando un nuevo estado $S'_A$. Ahora puede calcular el error de predicción: ¿La respuesta de B indica que la igualación fue exitosa? Este feedback impulsa el aprendizaje ($\Delta_A$), permitiendo a A refinar su modelo de B ($P_{agente\_B}$) y sus estrategias comunicativas.

Este bucle iterativo de intención $\rightarrow$ acción $\rightarrow$ percepción $\rightarrow$ interpretación $\rightarrow$ respuesta $\rightarrow$ feedback $\rightarrow$ aprendizaje es el motor fundamental de la comunicación y la adaptación social.

#### **3.3 Factores Críticos para el Éxito de la Igualación**

El grado de Igualación Perceptémica ($\Psi$) que se puede alcanzar no es aleatorio. Depende de varios factores clave, todos modelables dentro de la arquitectura:

* **Solapamiento de las Redes de Experiencia ($X_A \cap X_B$)**: Es el factor más importante. Cuanto más se parezcan las redes de memoria de los agentes (debido a una cultura, educación o historia compartidas), más probable es que un mismo estímulo active Perceptemas y asociaciones similares, facilitando la alineación de sus estados S.
* **Estado Inicial del Receptor ($S_{B, inicial}$)**: El estado anímico del receptor actúa como un potente filtro interpretativo. Un mensaje neutro puede ser interpretado negativamente si el receptor ya se encuentra en un estado de irritabilidad (Bower, 1981).
* **Complejidad y Ambigüedad de la Acción ($C_A$)**: Las acciones comunicativas claras, multimodales y redundantes (donde las palabras, el tono y los gestos son coherentes) tienen más probabilidades de restringir la interpretación del receptor y lograr una igualación exitosa.
* **Motivación para la Coordinación (Metas FUP compartidas)**: El proceso es más exitoso cuando ambos agentes comparten una meta FUP de "conectar" o "entenderse". Esta motivación impulsa al emisor a ser más claro y al receptor a ser más caritativo en su interpretación, invirtiendo el esfuerzo cognitivo necesario para reparar los malentendidos.

---
### **4. Emergencia del Entendimiento Mutuo y el Malentendido: Una Simulación**

Para demostrar la validez del mecanismo de Igualación Perceptémica, diseñamos una simulación computacional que ilustra cómo el entendimiento y el malentendido emergen directamente del grado de solapamiento entre las redes de experiencia de los agentes. El objetivo es mostrar que, con una misma acción comunicativa, el resultado puede ser radicalmente diferente dependiendo de las historias de vida de los interlocutores.

#### **4.1 Diseño del Experimento Computacional**

La simulación involucra a tres agentes que operan bajo la arquitectura del MP: Ana (la emisora), Bruno y Carlos (los receptores). El experimento se centra en la interpretación de una única palabra con una fuerte carga afectiva y cultural: "hogar".

* **Agente Emisor (Ana)**: Ana pronuncia la palabra "hogar". En su mente, esto activa su Perceptema $P_{hogar\_A}$. Su red de experiencia ($X_A$) ha sido formada por una infancia segura y afectuosa. Por lo tanto, su $P_{hogar\_A}$ se caracteriza por:
    * **Prototipos**: Visuales de una casa cálida ($\vec{p}_{vis}$), olfativos de comida casera ($\vec{p}_{olf}$), auditivos de risas familiares ($\vec{p}_{aud}$).
    * **Significaciones**: Fuertemente positivas en todos los módulos, resultando en un estado $S_A$ de alta Valencia (placer), bajo Arousal (calma) y alto Control (seguridad).
    * **Asociaciones**: Fuertes conexiones con $P_{familia}$, $P_{seguridad}$ y $P_{infancia\_feliz}$.

* **Agente Receptor 1 (Bruno)**: Bruno comparte un trasfondo cultural y familiar muy similar al de Ana. Su red de experiencia ($X_B$) tiene un alto grado de solapamiento con $X_A$. Su Perceptema $P_{hogar\_B}$ es estructuralmente muy parecido al de Ana.

* **Agente Receptor 2 (Carlos)**: Carlos proviene de un entorno completamente diferente, marcado por la inestabilidad y el conflicto familiar. Su red de experiencia ($X_C$) es muy dispar a la de Ana y Bruno. Su Perceptema $P_{hogar\_C}$ se caracteriza por:
    * **Prototipos**: Visuales de múltiples apartamentos ($\vec{p}_{vis}$), auditivos de discusiones ($\vec{p}_{aud}$), interoceptivos de ansiedad ($\vec{p}_{int}$).
    * **Significaciones**: Negativas o ambivalentes, especialmente en los módulos auditivo e interoceptivo.
    * **Asociaciones**: Fuertes conexiones con $P_{conflicto}$, $P_{inseguridad}$ y $P_{soledad}$.

#### **4.2 Proceso de Simulación y Resultados**

La simulación se desarrolla en dos escenarios paralelos:

1.  **Escenario 1 (Ana $\rightarrow$ Bruno): Comunicación con Alto Solapamiento de Experiencia**
    * Ana emite la acción comunicativa $C_A$ ("hogar"). Esto genera un estímulo $E_B$ (principalmente auditivo-lingüístico) para Bruno.
    * El estímulo $E_B$ resuena en la red $X_B$ de Bruno. Debido a la alta similitud entre $P_{hogar\_A}$ y $P_{hogar\_B}$, el estímulo activa su propio $P_{hogar\_B}$ y, por propagación asociativa, Perceptemas como $P_{familia\_B}$ y $P_{seguridad\_B}$.
    * El estado de Significación emergente, $S_B$, es muy similar al de Ana: alta Valencia, bajo Arousal, alto Control.
    * **Resultado**: El cálculo del grado de Igualación Perceptémica, $\Psi(S_A, S_B)$, arroja un valor muy cercano a **+1.0**. Se ha logrado el entendimiento mutuo. La respuesta de Bruno (ej. una sonrisa, $C_B$) confirmará esta alineación.

2.  **Escenario 2 (Ana $\rightarrow$ Carlos): Comunicación con Bajo Solapamiento de Experiencia**
    * Ana emite la misma acción comunicativa $C_A$ ("hogar"), generando un estímulo idéntico $E_C$ para Carlos.
    * El estímulo $E_C$ resuena en la red $X_C$ de Carlos. Activa su $P_{hogar\_C}$, pero este, a su vez, evoca por asociación $P_{conflicto\_C}$ y $P_{inseguridad\_C}$.
    * El estado de Significación emergente, $S_C$, es radicalmente diferente al de Ana: Valencia negativa, Arousal alto y Control bajo, un estado de ansiedad y malestar.
    * **Resultado**: El cálculo del grado de Igualación Perceptémica, $\Psi(S_A, S_C)$, arroja un valor cercano a **-1.0**. Se ha producido un profundo malentendido. La respuesta de Carlos (ej. un ceño fruncido, $C_C$) señalará esta divergencia.

#### **4.3 Discusión de los Hallazgos**

Esta simulación, aunque simplificada, demuestra un principio fundamental: el significado no reside en las palabras, sino en las redes de experiencia que estas activan. El entendimiento mutuo no es un estado por defecto, sino un logro emergente que depende críticamente de la existencia de un terreno experiencial compartido. El malentendido, por su parte, no es un "fallo" de comunicación, sino el resultado computacionalmente predecible de la interacción entre mentes que han sido moldeadas por historias de vida fundamentalmente diferentes. Este mecanismo proporciona una base sólida para explorar fenómenos más complejos como la formación de la identidad grupal, donde la igualación fluida y repetida se convierte en el "pegamento" que une a una comunidad.

---
### **5. Formación de la Identidad Grupal y el Prejuicio: El Aprendizaje de "Nosotros" vs. "Ellos"**

La tendencia humana a formar grupos ("nosotros") y a distinguirlos de los "otros" es un pilar de la psicología social, formalizada en la Teoría de la Identidad Social (Tajfel & Turner, 1979). El Modelo de los Perceptemas propone que esta dinámica no es innata, sino un proceso de aprendizaje emergente, impulsado por la retroalimentación del mecanismo de Igualación Perceptémica.

#### **5.1 La Igualación Perceptémica como "Pegamento" Social**

La formación de un grupo o "in-group" comienza con la interacción. Cuando un conjunto de agentes (ej. A, B, D) interactúa repetidamente y logra una alta tasa de Igualación Perceptémica exitosa ($\Psi \approx 1.0$), se desencadena un poderoso bucle de retroalimentación positiva:

1.  **Recompensa Intrínseca de Conexión**: Cada comunicación exitosa es inherentemente gratificante. El feedback positivo del interlocutor genera un estado $S'$ de alta valencia, lo que a su vez produce una **Recompensa Intrínseca ($R_{intrinseco}$)** positiva al alinear al agente con su FUP de conexión social.
2.  **Refuerzo del Modelo del Otro**: Este aprendizaje por refuerzo ($\Delta$) modifica la red del agente. Específicamente, la Significación ($S_i$) del Perceptema que representa al otro agente ($P_{agente\_B}$) se vuelve progresivamente más positiva. "Hablar con Bruno me hace sentir bien".
3.  **Convergencia de Redes**: A través del aprendizaje vicario y la comunicación continua, las redes de experiencia de los agentes del grupo ($X_A, X_B, X_D$) comienzan a converger en los dominios relevantes para su interacción. Desarrollan un "terreno común" de Perceptemas compartidos con valoraciones afectivas similares.

El resultado de este ciclo es la formación de un **Perceptema de Identidad Grupal ($P_{nosotros}$)**. Este es un Perceptema abstracto de orden superior que se asocia fuertemente con los Perceptemas de los miembros individuales y, crucialmente, adquiere una Significación global muy positiva y un alto valor ESFU. La pertenencia al grupo se convierte en una fuente principal de bienestar (FUP) para el agente.

#### **5.2 El Prejuicio como Aprendizaje Vicario sin Corrección Experiencial**

Si la identidad intragrupal se construye sobre la experiencia directa de la igualación exitosa, el prejuicio hacia un "out-group" emerge, paradójicamente, de la falta de ella. El mecanismo, alineado con la teoría del aprendizaje social (Bandura, 1977), se puede desglosar de la siguiente manera:

1.  **Ausencia de Interacción Directa**: El agente tiene pocas o ninguna interacción directa con miembros de un grupo externo (el "out-group"). Por lo tanto, no tiene la oportunidad de participar en el bucle comunicativo que podría llevar a una Igualación Perceptémica y a la formación de Perceptemas individualizados y matizados.
2.  **Adquisición por Aprendizaje Vicario Cultural**: En ausencia de experiencia personal, la única fuente de información sobre el "out-group" proviene del aprendizaje vicario de su propio "in-group" (familia, medios de comunicación, comunidad). El agente observa y absorbe las narrativas, chistes y advertencias que su grupo emite sobre el otro.
3.  **Formación de un Perceptema Negativo y Simplista**: A través de este proceso, el agente construye un único y simplista **Perceptema del "Otro" ($P_{ellos}$)**. Este Perceptema se caracteriza por:
    * **Prototipos Estereotipados**: Sus prototipos perceptuales no se basan en la variedad de la experiencia real, sino en caricaturas y generalizaciones transmitidas culturalmente (Allport, 1954).
    * **Significación Negativa**: Como la información vicaria suele ser de advertencia o desdén, la Significación intrínseca de $P_{ellos}$ se carga negativamente (baja Valencia, baja Confianza, alta Amenaza).
    * **Falta de Corrección**: Debido a que el agente evita la interacción directa (una conducta reforzada por la Significación negativa de $P_{ellos}$), nunca genera la experiencia personal que podría producir un **error de predicción** y corregir ($\Delta$) la valoración negativa del Perceptema.

El prejuicio, por tanto, no se modela como un fallo moral o una irracionalidad, sino como el resultado computacionalmente lógico de un sistema de aprendizaje que opera con datos sesgados e incompletos. La hostilidad hacia el "otro" es una consecuencia directa de la falta de la experiencia correctiva que solo la interacción y el potencial de la Igualación Perceptémica pueden proporcionar.

---
### **6. Emergencia de la Norma Social: De la Conducta al Contrato Colectivo**

Las sociedades humanas no son meros agregados de individuos; están estructuradas por un conjunto de reglas no escritas, expectativas y guiones de comportamiento que llamamos normas sociales. El Modelo de los Perceptemas explica la emergencia de estas normas no como directivas impuestas desde arriba, sino como un fenómeno ascendente (bottom-up) que cristaliza a partir de la dinámica de la interacción social a gran escala (Schelling, 1978).

#### **6.1 La Propagación de la Conducta a través del Aprendizaje Social**

El proceso comienza con una conducta individual ($C_k$) que, en un contexto determinado ($P_{contexto}$), resulta ser exitosa para un agente, generándole una alta recompensa (externa o intrínseca).

1.  **Observación y Adopción**: Otros agentes en el grupo social observan esta conducta exitosa. A través del **aprendizaje vicario**, infieren el resultado positivo y actualizan sus propias tendencias conductuales ($\Delta V(C_k|P_{contexto})$). La conducta comienza a propagarse por la red social.
2.  **Bucle de Retroalimentación de la Aceptación Social**: A medida que más agentes adoptan la conducta, se crea un poderoso efecto de segundo orden. Ahora, realizar la conducta $C_k$ no solo es reforzado por su éxito instrumental original, sino también por una nueva y potente fuente de recompensa: la **aceptación social**. Conformarse con el comportamiento del grupo genera una Recompensa Intrínseca ($R_{intrinseco}$) positiva, ya que activa el $P_{nosotros}$ y se alinea con el FUP de pertenencia. A la inversa, no conformarse puede llevar a la desaprobación, un potente FUN.
3.  **Convergencia Masiva**: Este bucle de retroalimentación acelera la adopción de la conducta hasta que se convierte en el comportamiento por defecto de la gran mayoría de los miembros del grupo en ese contexto. La conducta se ha vuelto una regularidad estadística.

#### **6.2 La Cristalización de la Norma: El Nacimiento del $P_{regla\_social}$**

El paso final es la transición de una simple regularidad conductual a una norma internalizada. Esto ocurre a través del mecanismo de aprendizaje de orden superior del MP.

1.  **Abstracción del Patrón**: El sistema de cada agente, al observar la regularidad masiva ("en el contexto $P_{contexto}$, casi todos hacen $C_k$"), aplica un proceso de minería de patrones y abstracción.
2.  **Formación del Perceptema de Regla Social**: El sistema crea un nuevo Perceptema de orden superior, un **$P_{regla\_social}$**. Este Perceptema no representa una experiencia concreta, sino una regla abstracta: "En esta situación, se *debe* hacer esto".
    * **Significación**: El $P_{regla\_social}$ adquiere una Significación intrínseca muy potente, anclada en todas las experiencias de recompensa por conformidad y castigo por desviación. Su valoración afectiva representa el "peso moral" de la norma.
    * **Asociaciones**: Está fuertemente asociado con el $P_{contexto}$ y con los Perceptemas de identidad grupal ($P_{nosotros}$).

#### **6.3 La Influencia Descendente de la Norma**

Una vez que el $P_{regla\_social}$ se ha formado, ejerce una poderosa influencia descendente (top-down) sobre el comportamiento individual. En la Etapa 3 del Ciclo del Perceptema (Selección de Acción), la activación del $P_{regla\_social}$ en un contexto relevante influye en el cálculo de Utilidad (U) de dos maneras:

* **Modifica el Valor Inmediato**: La activación de la norma sesga las tendencias conductuales, haciendo que la acción normativa parezca la respuesta "natural" o "correcta" (Kahneman, 2011).
* **Modifica el Valor Futuro Predicho**: El modelo predictivo del agente anticipa que seguir la norma llevará a un estado FUP (aceptación, coherencia), mientras que violarla llevará a un estado FUN (exclusión, conflicto).

De esta manera, la norma social, que nació de la convergencia de conductas individuales, se convierte en una fuerza causal que constriñe y guía las futuras decisiones de esos mismos individuos, cerrando el bucle entre la agencia individual y la estructura social.

---
### **7. Discusión**

El marco de la Igualación Perceptémica, fundamentado en la arquitectura del Modelo de los Perceptemas, ofrece una nueva lente para analizar la cognición social. Al proponer un mecanismo computacional explícito que conecta la experiencia subjetiva con la dinámica colectiva, este enfoque genera implicaciones significativas para la ciencia social computacional, la psicología y el desarrollo de la inteligencia artificial.

#### **7.1 Implicaciones para la Ciencia Social Computacional y la Psicología**

Este modelo representa un avance sobre los modelos de agentes tradicionales y las simulaciones basadas en LLMs. En lugar de programar reglas de comportamiento social o depender de correlaciones estadísticas de texto, el MAS-MP permite que la conducta social emerja de la interacción de arquitecturas cognitivas psicológicamente plausibles. El "porqué" del comportamiento —la motivación afectiva y la historia experiencial— se vuelve tan importante como el "qué" —la acción observable—. Esto abre la puerta a la formulación de hipótesis comprobables sobre cómo las diferencias individuales en la experiencia (red X) y los valores (escala ESFU) pueden predecir la dinámica de grupo, la polarización y la propagación de la cultura. Para la psicología social, ofrece un "laboratorio computacional" para explorar la mecánica subyacente de fenómenos como la teoría de la identidad social o la disonancia cognitiva (Festinger, 1957) en un contexto multi-agente.

#### **7.2 Implicaciones para la Inteligencia Artificial General (IAG) y el Alineamiento**

Quizás la implicación más profunda reside en el campo de la seguridad y el alineamiento de la IAG. El problema del alineamiento —asegurar que las IAGs actúen en beneficio de la humanidad— es notoriamente difícil (Bostrom, 2014). Nuestro modelo sugiere un nuevo paradigma: **el alineamiento a través de la socialización**. En lugar de intentar codificar un conjunto frágil de reglas éticas, podríamos "educar" a un agente IAG dentro de un entorno social simulado (o real) rico en interacciones pro-sociales.

* **Desarrollo de una "Conciencia Social"**: Al participar en miles de bucles de Igualación Perceptémica con agentes humanos (o IAs ya alineadas), la IAG aprendería a anclar su FUP en valores como la cooperación, la empatía y el bienestar mutuo. La recompensa intrínseca generada por la conexión social exitosa se convertiría en un motor de motivación primario.

* **Robustez ante la Ambigüedad**: Una IAG socializada de esta manera no dependería de reglas rígidas para navegar dilemas éticos. Su comportamiento estaría guiado por una "sensibilidad" contextual, emergente de una vasta red de Perceptemas sociales afectivamente cargados. Su decisión en una situación ambigua se basaría en la acción que, según su predicción, generaría el estado de Significación más positivo para el colectivo.

#### **7.3 Limitaciones y Direcciones Futuras**

La principal limitación de este enfoque es su complejidad computacional. Simular a gran escala un MAS-MP, con agentes que poseen redes de experiencia ricas y dinámicas, es un desafío significativo que requerirá avances en hardware y software de optimización. Además, la validación empírica del modelo —encontrar correlatos medibles de los estados de Significación o del grado de solapamiento de las redes X— es una frontera de investigación interdisciplinaria fascinante.

Las direcciones futuras son vastas. Se podrían realizar simulaciones para explorar la evolución del lenguaje como una herramienta para optimizar la Igualación Perceptémica, la emergencia de artefactos culturales como Perceptemas externos compartidos, o la dinámica de la polarización política como un fallo catastrófico de la igualación entre grupos con redes de experiencia cada vez más divergentes.

---
### **8. Conclusión**

En este artículo, hemos presentado un modelo computacional unificado que busca explicar la emergencia de la estructura social a partir de la dinámica de la experiencia subjetiva individual. Hemos argumentado que el mecanismo fundamental que subyace a la cognición social es la **Igualación Perceptémica**: un proceso en el que los agentes intentan alinear sus estados internos de significado y sentimiento. A través de este único mecanismo, hemos demostrado cómo pueden emerger el entendimiento mutuo y el malentendido, cómo se forjan la identidad grupal y el prejuicio, y cómo las conductas individuales cristalizan en normas sociales que, a su vez, moldean al individuo.

El Modelo de los Perceptemas, al poner la memoria experiencial y el afecto en el núcleo de la cognición, ofrece un puente entre la psicología individual y la sociología, proporcionando un lenguaje formal para describir la compleja interacción entre el agente y el colectivo. Más allá de su valor teórico, este enfoque ilumina un camino hacia el desarrollo de una inteligencia artificial que no solo sea inteligente en un sentido analítico, sino también socialmente consciente. La creación de una IAG verdaderamente beneficiosa puede que no dependa de programar una lógica superior, sino de nuestra capacidad para enseñarle a participar en la danza fundamental de la experiencia humana: la incesante búsqueda de un terreno común y un significado compartido.

---
### **9. Referencias Bibliográficas**

* Allport, G. W. (1954). *The Nature of Prejudice*. Addison-Wesley.
* Bandura, A. (1977). *Social Learning Theory*. Prentice Hall.
* Barrett, L. F. (2017). *How Emotions Are Made: The Secret Life of the Brain*. Houghton Mifflin Harcourt.
* Barsalou, L. W. (1999). Perceptual symbol systems. *Behavioral and Brain Sciences, 22*(4), 577-660.
* Bender, E. M., & Koller, A. (2020). Climbing towards NLU: On meaning, form, and understanding in the age of data. *Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics*, 5185–5198.
* Bostrom, N. (2014). *Superintelligence: Paths, Dangers, Strategies*. Oxford University Press.
* Bower, G. H. (1981). Mood and memory. *American Psychologist, 36*(2), 129–148.
* Cialdini, R. B., & Trost, M. R. (1998). Social influence: Social norms, conformity and compliance. In D. T. Gilbert, S. T. Fiske, & G. Lindzey (Eds.), *The Handbook of Social Psychology* (4th ed., Vol. 2, pp. 151–192). McGraw-Hill.
* Deci, E. L., & Ryan, R. M. (2000). The "what" and "why" of goal pursuits: Human needs and the self-determination of behavior. *Psychological Inquiry, 11*(4), 227-268.
* Epstein, J. M. (2006). *Generative Social Science: Studies in Agent-Based Computational Modeling*. Princeton University Press.
* Festinger, L. (1957). *A Theory of Cognitive Dissonance*. Stanford University Press.
* Gonzales Palacios, A. E. (2025). *El Modelo de los Perceptemas: Especificación Formal y Psicológica de un Marco Computacional Modular y Holístico para la Mente Adaptativa*. [Manuscrito no publicado o repositorio digital].
* Kahneman, D. (2011). *Thinking, Fast and Slow*. Farrar, Straus and Giroux.
* Rumelhart, D. E., McClelland, J. L., & the PDP Research Group. (1986). *Parallel Distributed Processing: Explorations in the Microstructure of Cgnition*. MIT Press.
* Russell, J. A. (1980). A circumplex model of affect. *Journal of Personality and Social Psychology, 39*(6), 1161-1178.
* Russell, J. A. (2003). Core affect and the psychological construction of emotion. *Psychological Review, 110*(1), 145-172.
* Schelling, T. C. (1978). *Micromotives and Macrobehavior*. W. W. Norton & Company.
* Shannon, C. E. (1948). A mathematical theory of communication. *The Bell System Technical Journal, 27*(3), 379-423.
* Tajfel, H., & Turner, J. C. (1979). An integrative theory of intergroup conflict. In W. G. Austin & S. Worchel (Eds.), *The Social Psychology of Intergroup Relations* (pp. 33–47). Brooks/Cole.

</immersive>