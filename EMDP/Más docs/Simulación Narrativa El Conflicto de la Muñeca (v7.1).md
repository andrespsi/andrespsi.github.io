### Simulación Narrativa: "El Conflicto de la Muñeca" (v7.1)

#### Escena 1: Estado Base y Juego Tranquilo

* **Descripción Narrativa:**
    Ana está sentada en el suelo de su habitación, una tarde soleada. Está completamente absorta jugando con su muñeca nueva, un regalo de cumpleaños reciente que adora. La peina, le habla en susurros y la mece suavemente. Su estado es de calma, seguridad y felicidad contenida. Este es nuestro estado de equilibrio inicial.

---
* **Análisis del Ciclo del Perceptema (v7.1):**

    En este estado de juego tranquilo, el ciclo de Ana opera de forma estable y de bajo consumo energético.

    * **Etapa 1: Percepción y Activación de Red Priorizada ($\mathbf{E} \rightarrow \vec{a}_{final}$)**
        * **Estímulo Modular ($\mathbf{E}$):** El input sensorial es constante y coherente.
            * $E_{visual}$: El patrón visual de su muñeca favorita.
            * $E_{táctil}$: La sensación de la ropa suave de la muñeca y el plástico de su pelo.
            * $E_{auditivo}$: El silencio relativo de la habitación, su propia voz suave.
            * $E_{interoceptivo}$: Un estado de calma fisiológica (ritmo cardíaco bajo, respiración regular).
        * **Activación:** El estímulo resuena potentemente con el Perceptema $P_{muñeca}$.
            * $\text{sim}_{2, visual}$ y $\text{sim}_{2, táctil}$ son muy altos.
            * $P_{muñeca}$ tiene un peso ($w_2$) y una relevancia motivacional ($|ESFU(P_2)|$) muy altos.
            * Por lo tanto, la activación base $a_2^{(0)}$ para $P_{muñeca}$ es máxima.
            * La propagación asociativa ($\mathbf{A}$) activa débilmente otros Perceptemas positivos relacionados, como $P_{jugar}$, $P_{mi\_habitación}$ y $P_{sentirse\_segura}$.
            * El **vector de activación final ($\vec{a}_{final}$)** está dominado por un pico muy alto en el nodo de $P_{muñeca}$, con una activación menor en los nodos de su "cluster" de bienestar. Perceptemas como $P_{leo}$ o $P_{conflicto}$ están completamente inactivos ($a_1=0, a_3=0$).

    * **Etapa 2: Emergencia de Significación Global ($S$)**
        * El estado $S$ se calcula integrando las significaciones de los Perceptemas activos. Como $\vec{a}_{final}$ está dominado por $P_{muñeca}$ y sus asociados positivos, el resultado es la integración de sus muy positivas **significaciones modulares ($\mathbf{S}_2$)**.
        * El **vector $S$** resultante representa un estado de alto bienestar:
            * `Valencia`: Muy positiva (placer, alegría).
            * `Arousal`: Bajo-moderado (calma, compromiso enfocado).
            * `Control/Amenaza`: Muy alto control, nula amenaza.
        * La puntuación **ESFU($S$)** de este estado es muy alta, cercana a +1, indicando una alineación perfecta con el FUP del agente.

    * **Etapa 3: Evaluación Motivacional y Selección de Acción ($C$)**
        * El agente evalúa sus acciones posibles. El estado $S$ actual ya es altamente deseable (alto ESFU).
        * La **predicción asociativa ($S'_{pred}$)** para la acción "continuar jugando" anticipa un estado muy similar al actual, manteniendo el alto valor FUP. La predicción para acciones disruptivas (ej: "gritar", "levantarse") anticiparía estados menos deseables.
        * Por lo tanto, la **Utilidad ($U$)** de la acción "continuar jugando" es la más alta. El agente selecciona esta acción ($C_{jugar}$).

    * **Etapa 4 y 5: Feedback y Aprendizaje ($\Delta$)**
        * Como la acción es mantener el estado, el nuevo estado $S'$ es casi idéntico al anterior $S$.
        * Los **errores de predicción ($\delta_S, \delta_R, \delta_P$) son prácticamente cero**. La realidad coincide perfectamente con las expectativas.
        * **Consecuencia:** No hay una señal de aprendizaje significativa. El sistema está en un **equilibrio homeostático**. Las conexiones y valoraciones existentes simplemente se refuerzan muy levemente, consolidando el estado de bienestar asociado a esta actividad.

#### Escena 2: El Estímulo Perturbador y la Interpretación

* **Descripción Narrativa:**
    Mientras Ana juega, la puerta de su habitación se abre. Su primo Leo entra y se queda de pie, observándola en silencio. Ana levanta la vista, lo ve, y su semblante cambia instantáneamente. Su juego se detiene. Aunque no ha pasado nada objetivamente amenazante, el ambiente de calma se ha roto por completo. El estado interno de Ana ha sufrido una transformación drástica.

---
* **Análisis del Ciclo del Perceptema (v7.1):**

    Este es un ciclo clave que modela la interpretación de una amenaza potencial basada en la experiencia pasada.

    * **Etapa 1: Percepción y Activación de Red Priorizada ($\mathbf{E} \rightarrow \vec{a}_{final}$)**
        * **Estímulo Modular ($\mathbf{E}$):** El input sensorial cambia drásticamente. El nuevo estímulo dominante es:
            * $E_{visual}$: El patrón visual del rostro y la figura de Leo en la puerta.
        * **Activación:**
            * La similitud entre $E_{visual}$ y el prototipo $\vec{p}_{1,vis}$ de $P_{leo}$ es altísima ($\text{sim}_{1, vis} \approx 1.0$).
            * El Perceptema de Leo ($P_{leo}$) tiene una alta relevancia motivacional aprendida (alto $|ESFU|$), por lo que la atención ($W_{att}$) se focaliza masivamente en él.
            * La combinación de alta similitud atendida y alto peso ($w_1=0.9$) produce una **activación base ($a_1^{(0)}$) para $P_{leo}$ muy fuerte**.
        * **Propagación Asociativa (El Corazón de la Anticipación):** Aquí ocurre el paso crucial. La intensa activación de $P_{leo}$ se propaga inmediatamente a través de la fuerte conexión asociativa ($A_{1,3}$) que la experiencia ha forjado con el Perceptema $P_{conflicto}$.
            * **Aunque no hay un conflicto real todavía, la sola presencia de Leo evoca la memoria afectiva de conflictos pasados.**
            * El **vector de activación final ($\vec{a}_{final}$)** ahora muestra tres picos de alta activación: $P_{muñeca}$ (que sigue en el campo visual), $P_{leo}$ (el estímulo nuevo y saliente) y, de forma crítica, $P_{conflicto}$ (evocado por asociación).

    * **Etapa 2: Emergencia de Significación Global ($S$)**
        * El estado de calma se rompe. El sistema ahora integra las significaciones de los Perceptemas dominantes.
        * La significación fuertemente positiva de $P_{muñeca}$ es ahora "contaminada" por la significación negativa de $P_{leo}$ y la **muy fuertemente negativa de $P_{conflicto}$**.
        * El **vector $S$** resultante sufre una transformación radical. La Valencia se desploma a territorio negativo, el Arousal se dispara debido a la activación del Perceptema de conflicto, y la dimensión de Control/Amenaza se inclina bruscamente hacia "amenaza".
        * El **ESFU($S$)** de este nuevo estado es ahora muy negativo. Ana ya no está en un estado FUP, sino en uno que presagia un posible FUN. Psicológicamente, está experimentando **aprehensión, ansiedad y una tensión defensiva**.

    * **Etapa 3: Evaluación Motivacional y Selección de Acción ($C$)**
        * El nuevo estado $S$ negativo crea una fuerte motivación para actuar y salir de él.
        * Sin embargo, Leo aún no ha hecho nada explícito. La acción "proteger la muñeca" tiene una alta Utilidad ($U$) debido a la activación del hábito en $P_{conflicto}$, pero el sistema también puede evaluar acciones de bajo coste.
        * La acción seleccionada ($C$) en este ciclo podría ser una sutil pero significativa: **Ana deja de jugar, retira la muñeca de la vista de Leo y la abraza contra su pecho**. Es una acción de protección preventiva, guiada por la anticipación del conflicto.

    * **Etapa 4 y 5: Feedback y Aprendizaje ($\Delta$)**
        * La acción de Ana (proteger la muñeca) cambia la situación, pero no hay un feedback externo claro todavía. El estado $S'$ resultante sigue siendo de tensión.
        * El aprendizaje en este ciclo es menor, pero significativo: la co-activación de la presencia de Leo y el sentimiento de amenaza refuerza, una vez más, la conexión $A_{1,3}$ entre $P_{leo}$ y $P_{conflicto}$, haciendo que la anticipación de Ana sea aún más rápida y fuerte en el futuro.

#### Escena 3: El Conflicto, la Predicción y la Decisión

* **Descripción Narrativa:**
    Leo, viendo que Ana ha abrazado la muñeca, da un paso adelante y dice con un tono demandante y fuerte: "¡Quiero esa muñeca!". La amenaza latente se ha vuelto explícita. Para Ana, este es un momento crítico que exige una decisión inmediata. Su mente entra en un ciclo de alta velocidad para evaluar la situación y seleccionar una respuesta.

---
* **Análisis del Ciclo del Perceptema (v7.1):**

    Este es un ciclo de decisión bajo presión, donde la predicción y la motivación fundamental juegan un papel determinante.

    * **Etapa 1: Percepción y Activación de Red Priorizada ($\mathbf{E} \rightarrow \vec{a}_{final}$)**
        * **Estímulo Modular ($\mathbf{E}$):** El input sensorial se actualiza con la amenaza verbal.
            * $E_{visual}$: El patrón de Leo, ahora más cercano y con una expresión facial amenazante.
            * $E_{auditivo}$: El patrón acústico de la frase "¡Quiero esa muñeca!", con una prosodia de alta intensidad y baja valencia.
            * $E_{interoceptivo}$: Se intensifica la sensación de tensión interna de Ana.
        * **Activación:**
            * El estímulo auditivo ahora tiene una altísima similitud con el prototipo $\vec{p}_{3,aud}$ del Perceptema $P_{conflicto}$.
            * El **Perceptema de Conflicto ($P_3$)** recibe ahora una activación masiva tanto por la vía asociativa (desde $P_{leo}$) como por la vía perceptual directa (el tono de voz y las palabras).
            * El **vector de activación final ($\vec{a}_{final}$)** se reconfigura: la activación en el nodo de $P_{conflicto}$ alcanza su máximo, convirtiéndose en el concepto absolutamente dominante en la mente de Ana. La activación de $P_{leo}$ y $P_{muñeca}$ permanece alta, pero ahora contextualizada por el conflicto.

    * **Etapa 2: Emergencia de Significación Global ($S$)**
        * Con $P_{conflicto}$ dominando la activación, su significación intrínseca, que es fuertemente negativa ($\vec{s}_{3,global}$ con ESFU de -0.9), se convierte en el principal contribuyente al estado global.
        * El **vector $S$** resultante representa un estado de **alarma máxima**:
            * `Valencia`: Muy negativa.
            * `Arousal`: Muy alto (respuesta de lucha o huida).
            * `Control/Amenaza`: Nivel de amenaza máximo, sensación de control mínima.
        * El **ESFU($S$)** de este estado es extremadamente negativo, una señal clara de que el agente está en una situación FUN que debe resolver urgentemente.

    * **Etapa 3: Evaluación Motivacional y Selección de Acción ($C$)**
        * **El Núcleo de la Decisión:** El sistema evalúa las acciones posibles, principalmente "Ceder la muñeca" vs. "Protegerla/No cederla".
        * **Predicción de Consecuencias (Proceso Asociativo Emergente):**
            * **Si $C = \text{ceder\_muñeca}$:** La simulación interna \[Ec. 4.17] activaría el $P_{agente\_A}$ (Ana) junto a $P_{pérdida}$ y $P_{tristeza}$. El estado futuro predicho, $S'_{ceder}$, tendría una valencia muy negativa. Su valor estratégico a largo plazo, $V_{ESFU}(S'_{ceder})$, sería extremadamente bajo, ya que implica la frustración de una meta FUP (posesión, seguridad).
            * **Si $C = \text{proteger\_muñeca}$:** La simulación activaría la continuación de $P_{conflicto}$ pero también la preservación de $P_{muñeca}$. El estado futuro predicho, $S'_{proteger}$, seguiría siendo negativo por el conflicto, pero **significativamente menos negativo** que el de la pérdida. Su valor $V_{ESFU}(S'_{proteger})$ sería mayor que el de la otra opción.
        * **Cálculo de Utilidad:**
            * El **Valor Inmediato** de "proteger la muñeca" es altísimo, ya que es el hábito más fuerte ($V(C|P_i)$) asociado a $P_{conflicto}$, que ahora domina el estado mental.
            * El **Valor Futuro Meta** de "proteger la muñeca" es también superior, ya que evita el peor resultado posible (la pérdida).
        * **Selección de Acción:** La **Utilidad ($U$)** de la acción "proteger" es, por tanto, abrumadoramente mayor. El sistema selecciona esta acción de forma casi determinista. La conducta externa de Ana sería aferrarse con fuerza a la muñeca y probablemente gritar "¡NO!".

    * **Etapa 4 y 5: Feedback y Aprendizaje ($\Delta$)**
        * La acción de Ana ("¡NO!") y la reacción de Leo (intentar quitársela) crean la nueva situación que será procesada en la siguiente escena. El aprendizaje principal ocurrirá después de que se resuelva esta tensión.

#### Escena 4: La Consecuencia y el Aprendizaje Adaptativo

* **Descripción Narrativa:**
    El grito de Ana ("¡NO!") alerta a su madre, que entra en la habitación. Al ver la situación, interviene, regañando a Leo por intentar quitarle un juguete a su prima y pidiéndole que salga. Leo se va, enfurruñado. La madre consuela a Ana, le devuelve la muñeca y le asegura que está a salvo. El conflicto ha terminado, y el resultado ha sido favorable para Ana.

---
* **Análisis del Ciclo del Perceptema (v7.1):**

    Este es el ciclo final del episodio, centrado en el feedback y la consolidación del aprendizaje.

    * **Etapa 4: Ejecución, Interacción y Feedback ( $C \rightarrow R_{ext}, S'$ )**
        * **Acción Ejecutada ($C$):** La acción de Ana fue "proteger la muñeca / gritar".
        * **Consecuencia Externa:** La intervención de la madre, la retirada de Leo y la recuperación segura de la muñeca.
        * **Generación de Feedback:**
            * **Recompensa Externa ($R_{ext}$):** El sistema de Ana procesa la intervención de su madre y la resolución a su favor como un evento explícitamente positivo, generando un $R_{ext}$ alto.
            * **Nuevo Estímulo ($\mathbf{E}'$):** El entorno sensorial cambia drásticamente. Ahora consiste en $E'_{visual}$ (el rostro calmado de la madre, la ausencia de Leo) y $E'_{auditivo}$ (la voz tranquilizadora de la madre).
            * **Nuevo Estado de Significación ($S'$):** Al procesar este nuevo estímulo $\mathbf{E}'$, la red de Ana activa Perceptemas como $P_{madre}$, $P_{seguridad}$, $P_{alivio}$. La **Significación Global ($S'$)** resultante es ahora un vector con **Valencia muy positiva, Arousal bajo y Control muy alto**. Es un estado de profundo alivio y seguridad, fuertemente alineado con FUP.

    * **Etapa 5: Aprendizaje y Adaptación ($\Delta$)**
        * **Cálculo de Señales de Error ($\delta$):**
            * **Recompensa Intrínseca ($R_{intrínseco}$):** Se calcula como $\eta_{Rint} \cdot (ESFU(S'_{alivio}) - ESFU(S_{miedo}))$. Dado que la transición fue de un estado FUN muy negativo a un estado FUP muy positivo, el valor de $R_{intrínseco}$ es **muy grande y positivo**.
            * **Error de Valor ($\delta_R$):** Se calcula como $(R_{ext} + R_{intrínseco}) - U(C_{proteger}, \dots)$. Como el resultado real (recompensa externa + inmensa recompensa intrínseca) fue muchísimo mejor que la utilidad esperada (que era solo la de "evitar el peor mal"), el error $\delta_R$ es **extremadamente positivo**. Es una "sorpresa agradable" de gran magnitud.
            * **Error Afectivo ($\delta_S$):** También es un vector grande que refleja el cambio masivo de un estado de miedo a uno de alivio.
            * **Disonancia Perceptémica ($\delta_P$):** El error perceptual es alto en los módulos que no se esperaban, principalmente en la aparición del $P_{madre}$.

        * **Aplicación de Reglas de Aprendizaje ($\Delta$):**
            La enorme señal de error positivo $\delta_R$ y $\delta_S$ impulsa una reconfiguración significativa de la red $X$ de Ana:
            * **Ajuste de Valor de Acción ($\Delta V(C | P_i)$):** El valor de la estrategia "proteger y vocalizar la negativa" en el contexto de $P_{conflicto}$ ($V(C_{proteger}|P_{conflicto})$) se ve **fuertemente reforzado**. Ana ha aprendido que esta conducta, aunque estresante, es extremadamente efectiva para resolver este tipo de amenaza.
            * **Ajuste de Significación Modular ($\Delta \vec{s}_{i, mod}$):** El Perceptema de conflicto, $P_{conflicto}$, que se co-activó con el resultado positivo, puede ver su valencia negativa ligeramente atenuada. El sistema aprende que, aunque el conflicto es malo, puede tener una resolución FUP.
            * **Ajuste Asociativo ($\Delta A_{ij}$):** Se crean y/o refuerzan potentemente nuevas asociaciones. La más importante es la que vincula $P_{conflicto}$ con $P_{madre}$ y $P_{alivio}$. Se ha formado un nuevo "guion" en la mente de Ana: "Conflicto con Leo $\rightarrow$ Protestar $\rightarrow$ Mamá interviene $\rightarrow$ Seguridad".

*(Este ciclo completo ilustra cómo una única experiencia significativa puede consolidar una estrategia de comportamiento, re-evaluar el significado de una situación y crear nuevas rutas de pensamiento que guiarán las acciones futuras de Ana, haciéndola más adaptativa a su entorno social).*