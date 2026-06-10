**2.10 Cognición Avanzada como Habilidad Aprendida y Procesamiento Paralelo:**
La arquitectura del MP es lo suficientemente potente como para que capacidades como el manejo de la **sintaxis recursiva compleja** y el **razonamiento lógico-formal** no necesiten ser módulos innatos o separados. En su lugar, se postulan como **habilidades cognitivas sofisticadas que el agente aprende a ejecutar** a través de la experiencia y la instrucción. El pensamiento no opera en modos discretos que se encienden o apagan, sino a través de **dos flujos que procesan en paralelo constantemente**: un flujo **reactivo, asociativo-afectivo** y un flujo **deliberativo, lógico-estructural**. El **Control Ejecutivo** modula la intensidad y el peso de cada flujo en la decisión final, basándose en la "intensidad de la necesidad".

* La capacidad para la **sintaxis recursiva** se aprende como una **estrategia de gestión atencional** (una "pila" conceptual) dentro del flujo deliberativo.
* La capacidad para el **razonamiento lógico** se aprende al internalizar **reglas lógicas como Perceptemas ($P_{regla\_logica}$)** y al aprender a ejecutar una **búsqueda de doble vía**: una vía constreñida por la lógica y otra guiada por el afecto (ESFU). La decisión final del agente sobre qué "creer" (la conclusión lógica o la conclusión que "se siente mejor") se modela como el resultado de un **cálculo de Meta-Utilidad**, donde se pondera la validez formal de una conclusión contra su alineación con el bienestar afectivo (su ESFU). Esto permite modelar fenómenos complejos como la disonancia cognitiva y el autoengaño.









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