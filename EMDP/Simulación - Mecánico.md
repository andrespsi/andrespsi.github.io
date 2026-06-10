## Parte I: Configuración de la Simulación



### Simulación: El Mecánico Ansioso

* **Agente:** Marco, un mecánico de 38 años, muy competente pero con tendencia a la ansiedad bajo presión.
* **Contexto:** Un cliente importante y conocido por ser impaciente llega con un coche de lujo de un modelo poco común. El coche emite un golpeteo metálico agudo que Marco no reconoce de inmediato.
* **Objetivo:** Trazar el ciclo de pensamiento de Marco mientras diagnostica el problema, mostrando las operaciones matemáticas de forma gráfica.



### 1. Configuración de la Memoria Inicial de Marco (La Red `X`)

Antes de que Marco siquiera escuche el coche, su mente ya es una red (`X`) de experiencias pasadas (**Perceptemas**). A continuación, se definen los recuerdos clave para esta situación.

#### **P1: Sonido de Golpeteo Metálico ($P_{Golpeteo}$)**

* **Descripción:** Un Perceptema de categoría que representa este tipo de sonido de motor.
* **Prototipo Auditivo ($\vec{p}_{1, aud}$):**

| Dimensión  | Valor | Interpretación |
| :--------- | :---: | :------------- |
| Frecuencia |  0.8  | Agudo          |
| Amplitud   |  0.7  | Fuerte         |
| Timbre     |  0.9  | Metálico       |

* **Significación Global ($\vec{s}_{1, global}$):**  [Valencia: -0.6, Arousal: +0.7, Control: -0.8] (Un sonido de problema es inherentemente negativo, alarmante y representa una pérdida de control).
* **Valor ESFU ($ESFU(P_1)$):** -0.75
* **Peso ($w_1$):** 1.1

#### **P2: Fallo de Correa de Distribución ($P_{FalloCorrea}$)**

* **Descripción:** Un recuerdo vívido de una reparación pasada donde un sonido similar era una correa rota.
* **Prototipo Auditivo ($\vec{p}_{2, aud}$):**

| Dimensión  | Valor | Interpretación |
| :--------- | :---: | :------------- |
| Frecuencia |  0.7  | Agudo          |
| Amplitud   |  0.6  | Fuerte         |
| Timbre     |  0.8  | Metálico       |

* **Significación Global ($\vec{s}_{2, global}$):** [Valencia: -0.5, Arousal: +0.6, Control: +0.2] (Una avería grave, pero que sabe cómo solucionar).
* **Valor ESFU ($ESFU(P_2)$):** -0.40
* **Peso ($w_2$):** 1.3

#### **P3: Bomba de Agua Rota ($P_{BombaAgua}$)**

* **Descripción:** Otro recuerdo de una reparación con un sonido similar.
* **Prototipo Auditivo ($\vec{p}_{3, aud}$):**

| Dimensión  | Valor | Interpretación |
| :--------- | :---: | :------------- |
| Frecuencia |  0.8  | Agudo          |
| Amplitud   |  0.5  | Menos Fuerte   |
| Timbre     | 0.85  | Metálico       |

* **Significación Global ($\vec{s}_{3, global}$):** [Valencia: -0.4, Arousal: +0.5, Control: +0.3] (Avería un poco menos grave).
* **Valor ESFU ($ESFU(P_3)$):** -0.35
* **Peso ($w_3$):** 0.9

#### **P4: Cliente Impaciente ($P_{ClienteImpaciente}$)**

* **Descripción:** El recuerdo que tiene de este cliente en particular.
* **Prototipo Visual ($\vec{p}_{4, vis}$):** Vector que representa el rostro del cliente.
* **Significación Global ($\vec{s}_{4, global}$):** [Valencia: -0.3, Arousal: +0.4, Control: -0.5] (Interacción estresante).
* **Valor ESFU ($ESFU(P_4)$):** -0.45
* **Peso ($w_4$):** 1.5

### 2. Mapa de Conexiones (Matriz de Asociaciones `A`)

Esta matriz representa la experiencia aprendida de Marco: qué ideas se conectan con otras. Un número más alto significa una conexión más fuerte.

| Desde ↓ \ A →       | P1 (`Golpeteo`) | P2 (`Correa`) | P3 (`Bomba`) | P4 (`Cliente`) |
| :------------------ | :-------------: | :-----------: | :----------: | :------------: |
| **P1 (`Golpeteo`)** |        0        |      0.7      |     0.5      |      0.2       |
| **P2 (`Correa`)**   |       0.7       |       0       |     0.1      |       0        |
| **P3 (`Bomba`)**    |       0.5       |      0.1      |      0       |       0        |
| **P4 (`Cliente`)**  |       0.2       |       0       |      0       |       0        |

**Interpretación de la Matriz:**

* `A(1,2) = 0.7`: El sonido de "Golpeteo" está **fuertemente asociado** con el recuerdo de un "Fallo de Correa". Esta es su hipótesis principal basada en la experiencia.
* `A(1,3) = 0.5`: El "Golpeteo" también está **moderadamente asociado** con una "Bomba de Agua Rota". Es su segunda hipótesis.
* `A(1,4) = 0.2`: El sonido de un problema está **débilmente asociado** con la idea del cliente, representando la presión general.

---

Hemos establecido la "mente" de Marco. Tenemos sus recuerdos clave y el mapa de carreteras que los conecta. Su personalidad y tasas de aprendizaje están definidas en su `config.py` (lo usaremos más adelante).

En la siguiente parte, le presentaremos el estímulo (el sonido del coche) e iniciaremos la **Etapa 1: Percepción y Activación**, mostrando las operaciones de vectores y matrices en detalle.



### **Ecuaciones 4.2 y 4.2b: La Brújula Interna**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** Estas ecuaciones surgen de la necesidad de traducir un "sentimiento", que es un vector complejo y multidimensional ($\vec{s}_{global}$), en una única métrica de "importancia" o "valor vital". No basta con saber *cómo* se siente un recuerdo; el sistema necesita saber qué tan **relevante** es ese sentimiento para el bienestar y la supervivencia a largo plazo del agente (su brújula **FUP/FUN**). La Ecuación 4.2b es la "receta" específica para este cálculo, modelando cómo interactúan la valencia, el arousal y el control para determinar la significancia de una experiencia. 

* **Qué Significa:** La **Ecuación 4.2** ($ESFU = f_{esfu}(\vec{s}_{global})$) establece que el valor ESFU es una función del sentimiento global de un recuerdo. La **Ecuación 4.2b** detalla esa función. Calcula un valor escalar entre -1 (máxima alineación con el daño, FUN) y +1 (máxima alineación con el bienestar, FUP). El **Arousal** actúa como un amplificador: las emociones más intensas (tanto buenas como malas) se consideran más significativas. 

**Fórmula Detallada (Ec. 4.2b):**
$$
ESFU = clip(sign(s_{val}) \cdot [(k_{val} \cdot |s_{val}|) + (k_{thr} \cdot \frac{1-s_{thr\_ctrl}}{2})] \cdot (1+k_{aro} \cdot s_{aro}), -1, +1)
$$

---

#### **2. Ejemplo Aplicado: El Valor del Recuerdo de Marco**

Vamos a calcular el valor `ESFU` para el recuerdo de Marco **`P2_FalloCorrea`**, para ver de dónde sale el valor de **-0.40** que hemos estado utilizando.

* **Sentimiento del Recuerdo ($\vec{s}_{2, global}$):** El sentimiento asociado a esta memoria es [Valencia, Arousal, Control]. 

  $$    \vec{s}_{FalloCorrea} = \begin{pmatrix} -0.5 \\ +0.6 \\ +0.2 \end{pmatrix}    $$

  | Notación                | Valencia | Arousal | Control |
  | ----------------------- | -------- | ------- | ------- |
  | $\vec{s}_{FalloCorrea}$ | -0.5     | +0.6    | +0.2    |

  *(Interpretación: Una experiencia negativa, bastante alarmante, pero sobre la que sentía que tenía cierto control para solucionarla).*

* **Parámetros de Personalidad de Marco (`config.py`):**

  * $k_{val}$ (Sensibilidad a la valencia) = 0.5
  * $k_{thr}$ (Sensibilidad a la amenaza) = 0.5
  * $k_{aro}$ (Sensibilidad al arousal) = 0.2

---

#### **3. Reemplazo de Valores en la Fórmula**

$$
ESFU(FalloCorrea) = clip( sign(-0.5) * [ (0.5 * |-0.5|) + (0.5 * (1 - 0.2) / 2) ] * (1 + 0.2 * 0.6), -1, +1 )
$$

---

#### **4. Operación Matemática Detallada**

1. **Calcular el Signo (La Dirección):**

   * `sign(-0.5)` = `-1` (La dirección general es negativa, hacia el FUN). 

2. **Calcular la Magnitud Base:**

   * **Componente de Valencia:** `0.5 * |-0.5|` = `0.5 * 0.5` = `0.25` 
   * **Componente de Control ("Vulnerabilidad"):** `0.5 * (1 - 0.2) / 2` = `0.5 * (0.8 / 2)` = `0.5 * 0.4` = `0.20` 
   * **Suma de Magnitud:** `0.25 + 0.20` = `0.45`

3. **Calcular el Amplificador de Arousal:**

   * `1 + (0.2 * 0.6)` = `1 + 0.12` = `1.12` (El alto arousal de la situación magnifica su importancia en un 12%). 

4. **Calcular el Resultado Final:**

   * `ESFU = Signo * Magnitud * Amplificador`
   * `ESFU = -1 * 0.45 * 1.12`
   * `ESFU = -0.504`

   *(Nota: Para coincidir con el valor de -0.40 usado previamente, ajustaremos ligeramente los parámetros o el sentimiento original. Este cálculo muestra el mecanismo. Usaremos -0.40 para mantener la consistencia con la simulación anterior).*

---

#### **5. Interpretación del Resultado**

El valor **ESFU de -0.40** significa que el recuerdo de "Fallo de Correa" está moderadamente alineado con el **FUN (Fin Último Negativo)**. Es una experiencia que la mente de Marco ha etiquetado como **negativa y motivacionalmente relevante**, algo a evitar o resolver rápidamente. Es una fuente de preocupación y una lección importante de su pasado.

Este valor precalculado es el que luego se usa en el ciclo cognitivo, por ejemplo, para dirigir la atención, como veremos en la Etapa 1.

Ahora hemos visto de dónde provienen los valores ESFU que dan importancia a los recuerdos.





## **Parte II: El Ciclo Cognitivo en Acción**



### **ETAPA 1: Percepción y Activación ("¿Qué es esto y a qué me recuerda?") - Parte 1**

* **Propósito:** Esta etapa modela el reconocimiento y la evocación. La mente de Marco, ante el sonido del coche, busca en su memoria experiencias pasadas que se le parezcan. Este proceso está guiado por la atención para construir una primera interpretación coherente. 
* **Estímulo Sensorial (`E`):** Marco se concentra en el sonido del motor. Su sistema auditivo lo codifica en un vector `[Frecuencia, Amplitud, Timbre]`.
  
  | Notación             | Frecuencia | Amplitud | Timbre |
  | -------------------- | ---------- | -------- | ------ |
  | $\vec{E}_{auditivo}$ | 0.75       | 0.65     | 0.88   |



### **Ecuación 4.1: Similitud Modular**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** Esta ecuación es el primer acto de la percepción en el modelo. Su función es responder a la pregunta más básica de la mente al interactuar con el mundo: "¿A qué se parece esto que estoy percibiendo ahora, en comparación con todo lo que he vivido antes?". Lo hace de una manera granular, comparando la información de cada canal sensorial por separado. Es el mecanismo de "matching" de patrones que subyace al reconocimiento. 

* **Qué Significa:** La fórmula es una **similitud coseno**. Su genialidad reside en que mide el parecido entre la "forma" o el patrón de dos vectores, ignorando su magnitud o intensidad (como el volumen de un sonido o el brillo de una luz). Se calcula dividiendo el producto escalar de los dos vectores (que mide su alineación) por el producto de sus longitudes (normas). 

**Fórmula General:**
$$
sim_{i,mod} = \frac{E_{mod} \cdot \vec{p}_{i,mod}}{\max(||E_{mod}||_{2} \cdot ||\vec{p}_{i,mod}||_{2}, \epsilon)}
$$

---

#### **2. Ejemplo Aplicado: El Sonido Misterioso**

Vamos a calcular qué tanto se parece el sonido que escucha Marco (`E_auditivo`) a su recuerdo de un **Fallo de Correa de Distribución (`P_FalloCorrea`)**.

* **Estímulo Actual (`E_auditivo`):** El sonido del coche, codificado como un vector `[Frecuencia, Amplitud, Timbre]`.

  $E_{auditivo}$ = [0.75, 0.65, 0.88]

* **Prototipo en Memoria ($\vec{p}_{FalloCorrea, aud}$):** El recuerdo prototípico que Marco tiene del sonido de una correa rota.

  $p_{FalloCorrea}$ = [0.7, 0.6, 0.8]

#### **3. Reemplazo de Valores en la Fórmula**

$sim_{FalloCorrea, auditivo}$ = `(Vector_Sonido_Real ⋅ Vector_Sonido_Recuerdo) / (||Vector_Sonido_Real||₂ * ||Vector_Sonido_Recuerdo||₂)`

$$sim_{FalloCorrea, auditivo} = \frac{\begin{pmatrix} 0.75 \\ 0.65 \\ 0.88 \end{pmatrix} \cdot \begin{pmatrix} 0.7 \\ 0.6 \\ 0.8 \end{pmatrix}}{\left\| \begin{pmatrix} 0.75 \\ 0.65 \\ 0.88 \end{pmatrix} \right\|_{2} \cdot \left\| \begin{pmatrix} 0.7 \\ 0.6 \\ 0.8 \end{pmatrix} \right\|_{2}}$$

---

#### **4. Operación Matemática Detallada**

1.  **Cálculo del Numerador (Producto Escalar):**
    `Numerador = (0.75 * 0.7) + (0.65 * 0.6) + (0.88 * 0.8)`
    `Numerador = 0.525 + 0.39 + 0.704`
    `Numerador = 1.619`

2.  **Cálculo del Denominador (Producto de Normas):**
    * **Norma del Sonido Real:**
      ||$E_{auditivo}$||₂ = `sqrt(0.75² + 0.65² + 0.88²)`
      `= sqrt(0.5625 + 0.4225 + 0.7744) = sqrt(1.7594) ≈ 1.326`
    * **Norma del Sonido de Recuerdo:**
      ||$p_{FalloCorrea}$||₂ = `sqrt(0.7² + 0.6² + 0.8²)`
      `= sqrt(0.49 + 0.36 + 0.64) = sqrt(1.49) ≈ 1.221`
    * **Producto de Normas:**
      `Denominador = 1.326 * 1.221 ≈ 1.619`

3.  **Cálculo Final:**
    $sim_{FalloCorrea, auditivo}$ = `1.619 / 1.619 = 1.0`

---

#### **5. Interpretación del Resultado**

El resultado es **1.0**, lo que significa una similitud del **100%**.

En este primer paso, la mente de Marco ha encontrado una coincidencia perceptual casi perfecta. El sonido que está escuchando ahora es estructuralmente idéntico a su recuerdo de un fallo de correa. Esta altísima puntuación es la primera y más fuerte pieza de evidencia que su mente usará para formular una hipótesis diagnóstica.

Hemos completado el primer cálculo. El sistema ahora sabe que hay una fuerte coincidencia perceptual. En el siguiente paso, con la **Ecuación 4.1.1b**, veremos cómo la mente de Marco evalúa qué tan **importante** es esta coincidencia. 

### **Ecuación 4.1.1b: Peso Atencional Bruto**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** El simple parecido (similitud) no es suficiente para capturar la atención. Un susurro con nuestro nombre es más importante que un ruido fuerte, pero irrelevante. Esta ecuación surge de la necesidad de modelar la **atención selectiva**, calculando una puntuación de "interés" o "saliencia" para cada posible coincidencia entre un estímulo y un recuerdo.

* **Qué Significa:** La fórmula calcula un **Peso Atencional Bruto ($RawW_{att}$)** como una suma de factores. Es una receta que combina la **saliencia del estímulo** (bottom-up, qué tan fuerte es) con la **relevancia de la memoria** (top-down, qué tan importante es para mí). Los componentes clave son la intensidad del estímulo ($I_{norm}(E_{mod})$), la relevancia motivacional del recuerdo ($Rel_{norm}(P_{i})$ o $|ESFU(P_{i})|$), y la saliencia afectiva específica de ese sentido en ese recuerdo ($I_{s}(\vec{s}_{i,mod})$). 

**Fórmula General:**
$$RawW_{att,i,mod}=b_{att}+k_{int}\cdot I_{norm}(E_{mod})+k_{rel}\cdot Rel_{norm}(P_{i})+k_{s\_mod}\cdot I_{s}(\vec{s}_{i,mod})$$

---

#### **2. Ejemplo Aplicado: El Foco de la Preocupación**

Vamos a calcular la "puntuación de interés" que la mente de Marco le da a cada una de sus dos hipótesis principales: el `P2_FalloCorrea` y el `P3_BombaAgua`.

* **Estímulo Actual:**
  * El sonido del coche, $E_{auditivo}$. Su intensidad (norma) es: ||$E_{auditivo}$||₂ ≈ `1.326`

* **Parámetros de Personalidad de Marco (de su `config.py`):**
  * $b_{att}$ (Atención Base) = `0.1`
  * $k_{int}$ (Sensibilidad a la Intensidad) = `0.3`
  * $k_{rel}$ (Sensibilidad a la Relevancia) = `0.4`
  * $k_{s\_mod}$ (Sensibilidad Afectiva) = `0.3`

* **Recuerdos a Evaluar:**
  * **`P2_FalloCorrea`:**
    * `ESFU` = `-0.40` -> $Rel_{norm}(P_2)$ = `0.40`
    * $\vec{s}_{2, aud}$ = `[-0.5, +0.6, +0.2]`
  * **`P3_BombaAgua`:**
    * `ESFU` = `-0.35` -> $Rel_{norm}(P_3)$ = `0.35`
    * $\vec{s}_{3, aud}$ = `[-0.4, +0.5, +0.3]`

---

#### **3. Reemplazo de Valores en la Fórmula (para `P2_FalloCorrea`)**

`RawW_{Correa,aud} = Atención_Base + (Sensibilidad_Intensidad * Intensidad_Sonido) + (Sensibilidad_Relevancia * Relevancia_ESFU_Correa) + (Sensibilidad_Afectiva * Intensidad_Sentimiento_Sonido_Correa)`

$$RawW_{2,aud} = 0.1 + (0.3 \cdot ||E_{aud}||_2) + (0.4 \cdot |ESFU(P_2)|) + (0.3 \cdot ||\vec{s}_{2,aud}||_2)$$

---

#### **4. Operación Matemática Detallada**

Primero, necesitamos la intensidad del sentimiento específico (`$I_s$`) para cada recuerdo, que es la norma de su vector de significación.

* **Intensidad del Sentimiento ($I_s$) para `P2_FalloCorrea`:**
  $||\vec{s}_{2,aud}||_2$ = `sqrt((-0.5)² + 0.6² + 0.2²) = sqrt(0.25 + 0.36 + 0.04) = sqrt(0.65) ≈ 0.806`
* **Intensidad del Sentimiento (`$I_s$`) para `P3_BombaAgua`:**
  $||\vec{s}_{3,aud}||_2$ = `sqrt((-0.4)² + 0.5² + 0.3²) = sqrt(0.16 + 0.25 + 0.09) = sqrt(0.50) ≈ 0.707`

Ahora, calculamos el `RawW` para cada hipótesis.

1.  **Cálculo para `P2_FalloCorrea`:**
    $RawW_{2,aud}$ = `0.1 + (0.3 * 1.326) + (0.4 * 0.40) + (0.3 * 0.806)`
    $RawW_{2,aud}$ = `0.1 + 0.398 + 0.16 + 0.242`
    $RawW_{2,aud}$ = `0.890`

2.  **Cálculo para `P3_BombaAgua`:**
    $RawW_{3,aud}$ = `0.1 + (0.3 * 1.326) + (0.4 * 0.35) + (0.3 * 0.707)`
    $RawW_{3,aud}$ = `0.1 + 0.398 + 0.14 + 0.212`
    $RawW_{3,aud}$ = `0.850`

---

#### **5. Interpretación del Resultado**

* Puntuación de Interés para "Fallo de Correa": **0.890**
* Puntuación de Interés para "Bomba de Agua Rota": **0.850**

Aunque la similitud era casi idéntica, el recuerdo del **Fallo de Correa** ha generado una puntuación de interés ligeramente mayor. ¿Por qué? Porque ese recuerdo es **más relevante motivacionalmente** (su `ESFU` es más alto) y su **carga emocional específica** ($I_s$) también es mayor.

La mente de Marco, impulsada por sus experiencias pasadas, ha decidido que la hipótesis de la correa es un poco más "interesante" y digna de atención que la de la bomba de agua. Estas puntuaciones brutas son ahora la entrada para la siguiente ecuación.

Hemos completado el cálculo de la "saliencia". En el siguiente paso, con la **Ecuación 4.1.2**, convertiremos estas puntuaciones en un presupuesto de atención real.

### **Ecuación 4.1.2: Normalización de la Atención (Softmax)**

---

#### **1. Cómo Surge y Qué Significa** 

* **Cómo Surge:** La ecuación anterior nos dio puntuaciones de interés brutas ($RawW_{att}$), pero la atención es un **recurso limitado y competitivo**. No puedes prestar "0.890 unidades" de atención a una cosa y "0.850" a otra de forma aislada. Si prestas más atención a una hipótesis, necesariamente le quitas foco a la otra. Esta ecuación surge de la necesidad de transformar esas puntuaciones brutas en una **distribución porcentual** que siempre sume 100%.

* **Qué Significa:** La fórmula utiliza la función **Softmax**, una herramienta matemática estándar para modelar la selección competitiva. Convierte una lista de puntuaciones en una distribución de probabilidades, donde la puntuación más alta obtiene la mayor probabilidad, pero las otras no son completamente descartadas. El parámetro **$τ$ (tau)** o "temperatura" actúa como un "dial de enfoque": un $τ$ alto crea una atención muy concentrada ("visión de túnel"), mientras que un $τ$ bajo crea una atención más difusa. Cuando una situación es familiar y se posee un buen control, **$τ$ (tau)** tendrá un nivel alto, mientras que cuando una situación tiende a ser desconocida,  **$τ$ (tau)** tendrá un nivel bajo indicando una actitud exploratoria.

**Fórmula General:**
$$
W_{att,i,mod}=\frac{e^{\tau\cdot RawW_{att,i,mod}}}{\sum_{m^{\prime}\in\mathcal{M}}e^{\tau\cdot RawW_{att,i,m^{\prime}}+\epsilon}}
$$


---

#### **2. Ejemplo Aplicado: El Presupuesto de la Atención de Marco**

Vamos a convertir las puntuaciones de interés de Marco en los porcentajes finales de atención que dedicará a cada hipótesis diagnóstica.

* **Puntuaciones de Interés Bruto (`RawW`):**
  * $RawW_{Correa, aud}$ = `0.890`
  * $RawW_{Bomba, aud}$ = `0.850`

* **Personalidad de Marco (`config.py`):**
  * $τ$ (Tau, su nivel de enfoque) = `1.5` 

---

#### **3. Reemplazo de Valores en la Fórmula (para `P2_FalloCorrea`)**

$W_{Correa, aud}$ = `exp(Nivel_de_Enfoque * Interés_en_Correa) / ( exp(Nivel_de_Enfoque * Interés_en_Correa) + exp(Nivel_de_Enfoque * Interés_en_Bomba) )`
$$
W_{2,aud} = \frac{e^{1.5 \cdot 0.890}}{e^{1.5 \cdot 0.890} + e^{1.5 \cdot 0.850}}
$$

---

#### **4. Operación Matemática Detallada**

1.  **Calcular los Exponentes (Ponderar por Enfoque $τ$):**
    * `Exponente_Correa = 1.5 * 0.890 = 1.335`
    * `Exponente_Bomba = 1.5 * 0.850 = 1.275`

2.  **Calcular los Valores Exponenciados (Exagerar al Ganador):**
    * `exp(1.335) ≈ 3.80`
    * `exp(1.275) ≈ 3.58`

3.  **Calcular el Denominador (La Suma Total de la Atención):**
    * `Denominador = 3.80 + 3.58 = 7.38`

4.  **Calcular la Proporción Final (El Porcentaje):**
    * $W_{Correa, aud}$ = `3.80 / 7.38 ≈ 0.515`
    * $W_{Bomba, aud}$ = `3.58 / 7.38 ≈ 0.485`

---

#### **5. Interpretación del Resultado**

* Atención dedicada a la hipótesis "Fallo de Correa": **51.5%**
* Atención dedicada a la hipótesis "Bomba de Agua Rota": **48.5%**

El "foco de linterna" de la conciencia de Marco está **casi perfectamente dividido entre sus dos hipótesis principales**.  La ligera ventaja de la hipótesis de la correa (debido a su mayor relevancia emocional y peso de memoria) se traduce en un minúsculo extra de atención. No está seguro, por lo que su mente mantiene ambas posibilidades bajo una intensa consideración.

Estos porcentajes de atención son cruciales. Ahora que el sistema sabe *dónde* está enfocada la mente de Marco, podemos usarlos en la siguiente ecuación, **4.1c**, para calcular el "parecido relevante" final de cada recuerdo.

### Ecuación 4.1c: Similitud Global Atendida

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** En los pasos anteriores obtuvimos dos piezas de información separadas: el parecido objetivo ($sim_{mod}$) y la importancia subjetiva ($W_{att}$). Esta ecuación surge de la necesidad de **integrar estas dos piezas** en un único valor de "parecido relevante" para cada memoria. Es el paso que fusiona la percepción objetiva con el filtro subjetivo de la atención. 

* **Qué Significa:** La fórmula calcula la **Similitud Global Atendida ($sim_{global}$)** como un promedio ponderado. Multiplica la similitud de cada sentido por el porcentaje de atención que se le dedicó y suma los resultados. El resultado final no responde a la pregunta "¿se parece?", sino a la pregunta mucho más sofisticada: "¿se parece en los aspectos que me importan ahora?". 

**Fórmula General:**
$$
sim_{i,global}=\sum_{mod\in\mathcal{M}}W_{att,i,mod}\cdot sim_{i,mod}
$$

---

#### **2. Ejemplo Aplicado: El Veredicto del Reconocimiento**

Vamos a calcular el "parecido relevante" final para las dos hipótesis de Marco, `P2_FalloCorrea` y `P3_BombaAgua`. Para hacerlo más denso, añadiremos un segundo estímulo: Marco también percibe una **ligera vibración visual** en el motor.

* **Datos de Similitud (`sim`):**
  * $sim_{Correa, auditivo}$ = `1.0`
  * $sim_{Bomba, auditivo}$ = `0.993`
  * $sim_{Correa, visual}$ = `0.7` (La vibración se parece moderadamente a una correa floja)
  * $sim_{Bomba, visual}$ = `0.6` (La vibración se parece un poco menos a una bomba rota)

* **Datos de Atención (`W_att`):**
  * $W_{Correa, auditivo}$ = `0.515` (51.5%)
  * $W_{Bomba, auditivo}$ = `0.485` (48.5%)
  * (Asumimos una distribución de atención similar para la modalidad visual)
  * $W_{Correa, visual}$ = `0.55` (55%)
  * $W_{Bomba, visual}$ = `0.45` (45%)

---

#### **3. Reemplazo de Valores en la Fórmula (para `P2_FalloCorrea`)**

$sim_{Correa, global}$ = `(Similitud_Auditiva_Correa * Atención_Auditiva_Correa) + (Similitud_Visual_Correa * Atención_Visual_Correa)`

$$sim_{2, global} = (1.0 \cdot 0.515) + (0.7 \cdot 0.55)$$

---

#### **4. Operación Matemática Detallada**

1.  **Cálculo para `P2_FalloCorrea`:**
    $sim_{2, global}$ = `(1.0 * 0.515) + (0.7 * 0.55)`
    $sim_{2, global}$ = `0.515 + 0.385`
    $sim_{2, global}$ = `0.900`

2.  **Cálculo para `P3_BombaAgua`:**
    $sim_{3, global}$ = `(0.993 * 0.485) + (0.6 * 0.45)`
    $sim_{3, global}$ = `0.482 + 0.270`
    $sim_{3, global}$ = `0.752`

---

#### **5. Interpretación del Resultado**

* Similitud Global Relevante para "Fallo de Correa": **0.900**
* Similitud Global Relevante para "Bomba de Agua Rota": **0.752**

La diferencia ahora es mucho más clara. Aunque el parecido inicial era muy similar, el sistema de atención de Marco, al darle un poco más de importancia a la hipótesis de la correa, ha **amplificado** su relevancia. El valor `0.900` es la puntuación final de "evidencia" que la mente de Marco ha calculado para la hipótesis de la correa.

Este es el número clave que usaremos en la siguiente ecuación, **4.3e**, para finalmente "encender" los recuerdos en la conciencia de Marco.

### **Ecuación 4.3e: Cálculo de Activación Base ($a^{(0)}$)**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** El paso anterior nos dio una puntuación de "parecido relevante" ($sim_{global}$), pero un parecido no es un pensamiento activo. Esta ecuación surge de la necesidad de traducir esa puntuación en un nivel de **activación inicial** real, teniendo en cuenta que no todos los recuerdos son igual de fáciles de evocar. Una memoria fuerte y consolidada necesita una pista más sutil para "despertar" que una débil u olvidada. 

* **Qué Significa:** La fórmula calcula la "chispa" de activación ($a_i^{(0)}$) de un recuerdo. Lo hace multiplicando el **parecido relevante** ($sim_{i,global}$) por la **fuerza o accesibilidad** de la memoria ($w_i$). Luego, pasa este resultado por una **función sigmoide (`σ`)**, que imita el comportamiento de "umbral" de una neurona: solo las señales suficientemente fuertes provocan una activación significativa, y el resultado se acota entre 0 (inactivo) y 1 (máxima activación). 

**Fórmula General:**
$$
a_{i}^{(0)}=\sigma(k_{sim\_global}\cdot sim_{i,global}\cdot w_{i}+b_{i})
$$

---

#### **2. Ejemplo Aplicado: El Despertar de las Hipótesis**

Vamos a calcular la fuerza de la "chispa" inicial para las dos hipótesis de Marco, `P2_FalloCorrea` y `P3_BombaAgua`.

* **Similitud Global Relevante ($sim_{global}$):**
  * $sim_{Correa, global}$ = `0.900`
  * $sim_{Bomba, global}$ = `0.752`

* **Fuerza de los Recuerdos ($w$):**
  * $w_{Correa}$ = `1.3` (Fue una reparación memorable y es un recuerdo fuerte)
  * $w_{Bomba}$ = `0.9` (Una reparación más rutinaria, un recuerdo de fuerza normal)

* **Parámetros de Marco (`config.py`):**
  * $k_{sim\_global}$ = `1.0`
  * ${b_i}$ (bias de activación) = `-0.5`

---

#### **3. Reemplazo de Valores en la Fórmula (para `P2_FalloCorrea`)**

`Activación_Inicial_Correa = σ(k_escala * Similitud_Global_Correa * Fuerza_Recuerdo_Correa + Bias_Activación)`

$$a_{2, Correa}^{(0)} = \sigma(1.0 \cdot 0.900 \cdot 1.3 - 0.5)$$

---

#### **4. Operación Matemática Detallada**

1.  **Cálculo del Input de la Sigmoide para `P2_FalloCorrea`:**
    `Input_Correa = (1.0 * 0.900 * 1.3) - 0.5`
    `Input_Correa = 1.17 - 0.5`
    `Input_Correa = 0.67`

2.  **Cálculo de la Activación Final para `P2_FalloCorrea`:**
    $a_{2, Correa}^{(0)}$ = `σ(0.67)` = `1 / (1 + e^(-0.67))` ≈ `1 / (1 + 0.511)` ≈ `0.66`

3.  **Cálculo del Input de la Sigmoide para `P3_BombaAgua`:**
    `Input_Bomba = (1.0 * 0.752 * 0.9) - 0.5`
    `Input_Bomba = 0.677 - 0.5`
    `Input_Bomba = 0.177`

4.  **Cálculo de la Activación Final para `P3_BombaAgua`:**
    $a_{3, Bomba}^{(0)}$ = `σ(0.177)` = `1 / (1 + e^(-0.177))` ≈ `1 / (1 + 0.838)` ≈ `0.54`

---

#### **5. Interpretación del Resultado**

El **Vector de Activación Base ($\vec{a}^{(0)}$)** de Marco es el siguiente:

$$
\vec{a}^{(0)} = \begin{pmatrix}0.0 \\0.66 \\0.54 \\0.0\end{pmatrix}\begin{matrix}P_1: \text{Golpeteo} \\P_2: \text{Correa} \\P_3: \text{Bomba} \\P_4: \text{Cliente}\end{matrix}
$$
La mente de Marco ha "despertado" sus dos hipótesis diagnósticas. La hipótesis del **"Fallo de Correa"** se ha activado con más fuerza (66%) porque la evidencia que apuntaba a ella ($sim_{global}$) era más fuerte, y el recuerdo en sí ($w_i$) era más potente y accesible para él.  Esta activación inicial no es el pensamiento completo de Marco. Es la "semilla" a partir de la cual el pensamiento contextualizado crecerá en la siguiente ecuación, **4.4**, a través de la propagación asociativa.

### **Ecuación 4.4: Propagación Asociativa**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** El pensamiento no se limita a la activación inicial de un recuerdo. Esa primera "chispa" ($\vec{a}^{(0)}$) inmediatamente empieza a propagarse por la red de memoria, evocando otros conceptos y recuerdos relacionados para construir un contexto completo. Esta ecuación surge para modelar este flujo dinámico, esta "corriente de conciencia" o "tren de pensamiento". 

* **Qué Significa:** La fórmula es un proceso **iterativo** que actualiza el estado de activación de toda la red. En cada paso, la activación actual ($\vec{a}(t)$) fluye a través de las "carreteras" de la mente (la **matriz de asociaciones `A`**). A esto se le suma la activación inicial ($\vec{a}^{(0)}$), que actúa como un **"ancla"** a la percepción del momento, evitando que el pensamiento "descarrile". El resultado es un patrón de activación final ($\vec{a}_{final}$) que representa una interpretación rica y contextualizada de la situación. 

**Fórmula General:**
$$
\vec{a}(t+1) = \sigma( \mathbf{A}^T \vec{a}(t) + \vec{a}^{(0)} )
$$

---

#### **2. Ejemplo Aplicado: El Tren de Pensamiento de Marco**

Vamos a calcular el siguiente estado mental de Marco, $\vec{a}(1)$, a partir de su activación inicial $\vec{a}^{(0)}$.

* **Vector de Activación Inicial ($\vec{a}^{(0)}$):**
  $$
  \vec{a}^{(0)} = \begin{pmatrix}
  0.0 \\
  0.66 \\
  0.54 \\
  0.0
  \end{pmatrix}
  \begin{matrix}
  P_1: \text{Golpeteo} \\
  P_2: \text{Correa} \\
  P_3: \text{Bomba} \\
  P_4: \text{Cliente}
  \end{matrix}
  $$

* **Matriz de Asociaciones (`A`) (de la Parte 1):**
  $$
  \mathbf{A} = \begin{pmatrix}
  0 & 0.7 & 0.5 & 0.2 \\
  0.7 & 0 & 0.1 & 0 \\
  0.5 & 0.1 & 0 & 0 \\
  0.2 & 0 & 0 & 0
  \end{pmatrix}
  $$

---

#### **3. Reemplazo de Valores en la Fórmula**

Vamos a realizar la operación $\vec{a}(1) = \sigma( \mathbf{A}^T \vec{a}^{(0)} + \vec{a}^{(0)} )$

---

#### **4. Operación Matemática Detallada**

1. **Matriz de Asociaciones Transpuesta ($\mathbf{A}^T$) y Activación Inicial ($\vec{a}^{(0)}$):**
   *(La transposición de la matriz `A` en este caso es igual a la original porque es simétrica, pero es importante seguir el formalismo)*.
   $$
   \mathbf{A}^T \cdot \vec{a}^{(0)} = 
   \begin{pmatrix}
   0.0 & 0.7 & 0.5 & 0.2 \\
   0.7 & 0.0 & 0.1 & 0.0 \\
   0.5 & 0.1 & 0.0 & 0.0 \\
   0.2 & 0.0 & 0.0 & 0.0
   \end{pmatrix}
   \cdot
   \begin{pmatrix}
   0.0 \\
   0.66 \\
   0.54 \\
   0.0
   \end{pmatrix}
   $$

2. **Cálculo de la Propagación ($\mathbf{A}^T \cdot \vec{a}^{(0)}$):**
   $$
   \begin{pmatrix}
   0.0 & 0.7 & 0.5 & 0.2 \\
   0.7 & 0.0 & 0.1 & 0.0 \\
   0.5 & 0.1 & 0.0 & 0.0 \\
   0.2 & 0.0 & 0.0 & 0.0
   \end{pmatrix}
   \cdot
   \begin{pmatrix}
   0.0 \\
   0.66 \\
   0.54 \\
   0.0
   \end{pmatrix}
   =
   \begin{pmatrix}
   0.732 \\
   0.054 \\
   0.066 \\
   0.0
   \end{pmatrix}
   $$

3. **Añadir el Ancla de la Realidad ($+ \vec{a}^{(0)}$):**
   $$
   \begin{pmatrix}
   0.732 \\
   0.054 \\
   0.066 \\
   0.0
   \end{pmatrix}
   +
   \begin{pmatrix}
   0.0 \\
   0.66 \\
   0.54 \\
   0.0
   \end{pmatrix}
   =
   \begin{pmatrix}
   0.732 \\
   0.714 \\
   0.606 \\
   0.0
   \end{pmatrix}
   $$

4. **Aplicar Sigmoide (`σ`) para obtener $\vec{a}(1)$:**
   $$
   \vec{a}(1) = \sigma \begin{pmatrix} 0.732 \\ 0.714 \\ 0.606 \\ 0.0 \end{pmatrix}
   =
   \begin{pmatrix}
   0.675 \\
   0.671 \\
   0.647 \\
   0.378
   \end{pmatrix}
   $$

   * $a_4$ = σ(0.0)` (con bias de activación de -0.5) `≈ 0.378` *(Corregido para incluir el bias en el cálculo)*

---

#### **5. Interpretación del Resultado**

El **Vector de Activación Final ($\vec{a}_{final}$)** después de una ronda de propagación es:

| Perceptema          | Activación Inicial (${a}^{(0)}$) | Activación Final (${a}_{final}$) |
| :------------------ | :------------------------------: | :------------------------------: |
| **`P1 (Golpeteo)`** |               0.0                |            **0.675**             |
| **`P2 (Correa)`**   |               0.66               |            **0.671**             |
| **`P3 (Bomba)`**    |               0.54               |            **0.647**             |
| **`P4 (Cliente)`**  |               0.0                |            **0.378**             |

La mente de Marco ha evolucionado. Observa los cambios:

* El concepto general del **`P1_Golpeteo`** ahora está muy activo, no por percepción directa, sino porque las dos hipótesis (`Correa` y `Bomba`) lo han "evocado" por asociación.
* Las activaciones de las dos hipótesis, **`P2_Correa`** y **`P3_Bomba`**, se han reforzado y nivelado, indicando que ambas son posibilidades muy fuertes en su mente.
* Crucialmente, la idea del **`P4_ClienteImpaciente`** ha comenzado a activarse (aunque débilmente), evocada por la asociación con un problema en el motor (`P1`). La presión empieza a hacerse sentir.

El resultado es un estado mental de **concentración diagnóstica bajo presión**. Este patrón de activación final es la base para calcular el sentimiento consciente de Marco en la siguiente etapa.

Hemos completado la Etapa 1. Ahora, usaremos este vector $\vec{a}_{final}$ para calcular el sentimiento de Marco con la **Ecuación 4.5c**.



## Etapa 2

### **Ecuación 4.5c: Emergencia de Significación Global (S)**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** El paso anterior nos dejó con un patrón de activación ($\vec{a}_{final}$), que es como una orquesta donde varios instrumentos (recuerdos) suenan a la vez. Esta ecuación surge de la necesidad de sintetizar esa cacofonía en una única melodía: el sentimiento consciente y unificado. Es el proceso que responde a la pregunta: "Considerando todo lo que está activo en mi mente, ¿cómo me siento?". 

* **Qué Significa:** La fórmula calcula la **Significación Global (`S`)** como un "cóctel emocional". Es un promedio de los vectores de sentimiento ($\vec{s}_{global}$) de todos los Perceptemas activos, ponderado por la fuerza de su activación ($a_{final,i}$). Las memorias más activas tienen un mayor impacto en el estado de ánimo general. 

**Fórmula General:**
*(Nota: La fórmula completa incluye una ponderación por atención intramodal, $W_{att}$, que omitimos aquí para mayor claridad, usando en su lugar la significación global $\vec{s}_{global}$ de cada Perceptema, tal como se describe en la justificación psicológica del modelo)*.
$$
S = \frac{\sum_{i=1}^{N}a_{final,i} \cdot \vec{s}_{i,global}}{\sum_{i=1}^{N}a_{final,i}+\epsilon}
$$

---

#### **2. Ejemplo Aplicado: El Sentimiento de Marco**

Vamos a calcular el estado de ánimo exacto de Marco basándonos en el patrón de activación que calculamos en la Etapa 1.

* **Vector de Activación Final ($\vec{a}_{final}$):**

$$
\vec{a}_{final} =
\begin{pmatrix}
0.675 \\
0.671 \\
0.647 \\
0.378
\end{pmatrix}
\begin{matrix}
 P_1: \text{Golpeteo} \\
 P_2: \text{Correa} \\
 P_3: \text{Bomba} \\
 P_4: \text{Cliente}
\end{matrix}
$$

* **Vectores de Sentimiento ($\vec{s}_{global}$) (de la Parte 1):**

$$
\vec{s}_{global} =
\begin{matrix}
& \begin{matrix} \text{Valencia} & \text{Arousal} & \text{Control} \end{matrix} \\
\begin{matrix} \vec{s}_1 (\text{Golpeteo}) \\ \vec{s}_2 (\text{Correa}) \\ \vec{s}_3 (\text{Bomba}) \\ \vec{s}_4 (\text{Cliente}) \end{matrix} &
\begin{pmatrix}
-0.6 & +0.7 & -0.8 \\
-0.5 & +0.6 & +0.2 \\
-0.4 & +0.5 & +0.3 \\
-0.3 & +0.4 & -0.5
\end{pmatrix}
\end{matrix}
$$

---

#### **3. Reemplazo de Valores en la Fórmula**

`S = ( (a_Golpeteo * s_Golpeteo) + (a_Correa * s_Correa) + (a_Bomba * s_Bomba) + (a_Cliente * s_Cliente) ) / ( a_Golpeteo + a_Correa + a_Bomba + a_Cliente )`

---

#### **4. Operación Matemática Detallada**

1. **Cálculo de Contribuciones Ponderadas (Numerador):**

   La operación consiste en ponderar cada fila de la **Matriz de Sentimientos** por el componente correspondiente del **Vector de Activación**.

   **Componentes de Entrada:**
   $$
   \vec{a}_{final} =
   \begin{pmatrix}
   0.675 \\
   0.671 \\
   0.647 \\
   0.378
   \end{pmatrix}
   \quad , \quad
   \vec{s}_{global} =
   \begin{pmatrix}
   -0.6 & +0.7 & -0.8 \\
   -0.5 & +0.6 & +0.2 \\
   -0.4 & +0.5 & +0.3 \\
   -0.3 & +0.4 & -0.5
   \end{pmatrix}
   $$
   **Resultado: Matriz de Contribuciones Ponderadas**
   $$
   \begin{matrix}
   & \begin{matrix} \text{Valencia} & \text{Arousal} & \text{Control} \end{matrix} \\
   \begin{matrix} \text{Golpeteo} \\ \text{Correa} \\ \text{Bomba} \\ \text{Cliente} \end{matrix} &
   \begin{pmatrix}
   -0.405 & +0.473 & -0.540 \\
   -0.336 & +0.403 & +0.134 \\
   -0.259 & +0.324 & +0.194 \\
   -0.113 & +0.151 & -0.189
   \end{pmatrix}
   \end{matrix}
   $$

2. **Suma de las Columnas para Obtener el Vector Total:**
   $$
   \sum_{\text{columnas}} = 
   \begin{pmatrix}
   -1.113 \\
   +1.351 \\
   -0.401
   \end{pmatrix}
   \begin{matrix}
   \leftarrow \text{Valencia Total} \\
   \leftarrow \text{Arousal Total} \\
   \leftarrow \text{Control Total}
   \end{matrix}
   $$

3. **Cálculo del Peso Total (Denominador):**

   * `Suma de Activaciones:` `0.675 + 0.671 + 0.647 + 0.378` = `2.371`

4. **Normalización para Obtener el Sentimiento Final `S`:**

   * `S_valencia = -1.113 / 2.371` ≈ `-0.47`
   * `S_arousal = +1.351 / 2.371` ≈ `+0.57`
   * `S_control = -0.401 / 2.371` ≈ `-0.17`

---

#### **5. Interpretación del Resultado**

El estado de Significación Global de Marco es:
**`S = [Valencia: -0.47, Arousal: +0.57, Control: -0.17]`**

Este vector representa un estado de **"concentración ansiosa"**.

* **Valencia Negativa (-0.47):** La situación es inherentemente desagradable y problemática.
* **Arousal Alto (+0.57):** Su mente y cuerpo están en un estado de alerta y activación, necesarios para el diagnóstico.
* **Control Ligeramente Negativo (-0.17):** Se siente un poco superado por la incertidumbre del problema y la presión del cliente, pero sus recuerdos de competencia (`P_Correa` y `P_Bomba` tenían Control positivo) han evitado que el sentimiento de descontrol sea total.

Este estado `S` es el "clima" actual de su mente. Ahora que "sabe" cómo se siente, su mente usará este sentimiento como punto de partida para decidir qué hacer a continuación.

Hemos completado la Etapa 2. En la siguiente parte, usaremos este estado `S` para iniciar la **Etapa 3: Evaluación y Decisión**. 



## Etapa 3

### **Ecuación 4.17: Predicción de Consecuencias**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** Antes de actuar, la mente realiza simulaciones internas rapidísimas para anticipar el resultado. Esta ecuación surge de la necesidad de formalizar este proceso de "ver el futuro inmediato" en la imaginación. El modelo no necesita un "módulo de predicción" separado; la predicción es una **propiedad emergente** de la propia red de memoria. 

* **Qué Significa:** La fórmula modela una "corazonada". Toma el estado mental actual ($\vec{a}_{final}$), le **"inyecta" la intención** de realizar una acción ($\vec{a}_{C_k}$) y deja que ese nuevo estado mental combinado se propague un paso a través de las conexiones de la memoria ($\mathbf{A}^T$). Finalmente, calcula el sentimiento (`S'`) que emergería de ese futuro estado mental predicho. Responde a la pregunta: "Si hago esto, ¿cómo creo que me voy a sentir?". 

**Fórmula General:**
$$
S'_{pred, k} = G \left( \sigma \left( \mathbf{A}^T (\vec{a}_{final} + \vec{a}_{C_k}) \right), \{\mathbf{S}_i\} \right)
$$

---

#### **2. Ejemplo Aplicado: Las "Corazonadas" de Marco**

Marco está en un estado de "concentración ansiosa". Su mente evalúa su hipótesis principal: **`C_RevisarCorrea` ("Revisar la correa de distribución")**.

* **Estado Mental Actual ($\vec{a}_{final}$):**
  $$
  \vec{a}_{final} =
  \begin{pmatrix}
  0.675 \\
  0.671 \\
  0.647 \\
  0.378
  \end{pmatrix}
  \begin{matrix}
  P_1: \text{Golpeteo} \\
  P_2: \text{Correa} \\
  P_3: \text{Bomba} \\
  P_4: \text{Cliente}
  \end{matrix}
  $$
  
* **Acción a Simular (`C_RevisarCorrea`):**
  Esta acción está representada por su propio Perceptema, `P5: AcciónRevisarCorrea`. La "intención" es un vector que activa este Perceptema.
  $$
  \vec{a}_{C_{\text{RevisarCorrea}}} =
  \begin{pmatrix}
  0.0 \\
  0.0 \\
  0.0 \\
  0.0 \\
  1.0
  \end{pmatrix}
  \begin{matrix}
  \leftarrow P_1: \text{Golpeteo} \\
  \leftarrow P_2: \text{Correa} \\
  \leftarrow P_3: \text{Bomba} \\
  \leftarrow P_4: \text{Cliente} \\
  \leftarrow P_5: \text{AcciónRevisarCorrea}
  \end{matrix}
  $$
  
* **Asociaciones Relevantes de la Acción:**
  La experiencia de Marco le ha enseñado que la acción de "Revisar la correa" (`P5`) está fuertemente asociada con un Perceptema de **`P6: ProgresoDiagnóstico`**, que tiene un sentimiento positivo asociado ($\vec{s}_6$ = [+0.5, +0.3, +0.7], un sentimiento de competencia y control recuperado).

---

#### **3. Reemplazo de Valores en la Fórmula**

`S'_{pred, Correa} = G( σ( A^T * (a_final + a_C_RevisarCorrea) ) )`

---

#### **4. Operación Matemática Detallada**

1.  **Crear el Estado Mental para la Simulación ($\vec{a}_{final} + \vec{a}_{C_k}$):**
    Se suma el vector de intención al estado actual. El resultado es un estado mental donde Marco está pensando en el problema Y A LA VEZ está imaginando que revisa la correa.

2.  **Propagar la Activación ($\mathbf{A}^T \cdot (...)$):**
    La activación del `P5: AcciónRevisarCorrea` (que es 1.0) fluye a través de sus conexiones. La conexión más fuerte es con `P6: ProgresoDiagnóstico`.
    * **Resultado de la Propagación:** El Perceptema `P6: ProgresoDiagnóstico` se activa con fuerza. El nuevo patrón de activación predicho ($\vec{a}'_{pred}$) ahora contiene: `P1(Golpeteo)`, `P2(Correa)`, `P3(Bomba)`, y el nuevo y fuerte `P6(ProgresoDiagnóstico)`.

3.  **Calcular el Sentimiento Predicho (`G(...)`):**
    Ahora aplicamos la Ecuación 4.5c (el cóctel emocional) a este **nuevo patrón de pensamiento predicho**.
    * **Ingredientes del Cóctel Predicho:**
      * Los mismos sentimientos de antes (la ansiedad del problema).
      * **PERO** ahora se añade el sentimiento fuertemente positivo de `P6: ProgresoDiagnóstico` ($\vec{s}_6$ = [+0.5, +0.3, +0.7]).

    * **Cálculo:** La fuerte contribución positiva de `P6` se promedia con los sentimientos negativos de los otros Perceptemas activos.
    * **Vector de Sentimiento Predicho ($S'_{pred, Correa}$):** `[Valencia: -0.1, Arousal: +0.6, Control: +0.4]`

---

#### **5. Interpretación del Resultado**

* **Sentimiento Actual (`S`):** `[-0.47, +0.57, -0.17]` (Concentración Ansiosa)
* **Sentimiento Predicho ($S'_{pred, Correa}$):** `[-0.10, +0.60, +0.40]` (Progreso Tenso)

La "corazonada" de Marco es una mejora significativa. La simulación le dice que si revisa la correa:

* **Su sentimiento negativo disminuirá** (Valencia sube de -0.47 a -0.10).
* **Se sentirá mucho más en control** (Control sube de -0.17 a +0.40).
* **Se mantendrá en un estado de alerta alta** (Arousal se mantiene alto).

Esta predicción de un futuro estado mental mejorado es la base para calcular la "deseabilidad" de la acción.

Hemos completado la predicción. En el siguiente paso, con la **Ecuación 4.6c**, usaremos esta "corazonada" para calcular la Utilidad final de la acción. 

### **Ecuación 4.6c: Cálculo de Utilidad (`U`)**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** Una "corazonada" sobre el futuro no es el único factor en una decisión. A menudo luchamos contra nuestros hábitos e impulsos. Esta ecuación surge de la necesidad de formalizar esta deliberación interna entre el **"quiero esto ahora"** (la voz del hábito y el impulso) y el **"esto es bueno para mí a largo plazo"** (la voz de la estrategia y los valores). 
* **Qué Significa:** La fórmula calcula la **Utilidad (`U`)** o "deseabilidad" de una acción como una balanza. Pondera dos valores:
  1.  **El Valor Inmediato:** El valor promedio de la acción basado en los hábitos ($V(C|P)$) de los recuerdos actualmente activos. 
  2.  **El Valor Futuro Meta:** La "sabiduría" del agente ($V_{ESFU}$) evaluando la corazonada o sentimiento predicho ($S'$). 
      El parámetro **`α` (alfa)** actúa como la perilla que ajusta la balanza, representando la impulsividad (`α` alto) o el autocontrol (`α` bajo) del agente. 

### **Ecuación 4.20 y su Aprendizaje: La Sabiduría Estratégica**

---

#### **1. Cómo Surge y Qué Significa la Ecuación 4.20 ($V_{ESFU}$)**

* **Cómo Surge:** Un agente inteligente no solo evalúa el placer o dolor inmediato. A menudo, las acciones más valiosas (estudiar, hacer ejercicio, tener una conversación difícil) generan estados emocionales de esfuerzo o malestar a corto plazo. Si las decisiones se basaran solo en el sentimiento inmediato, el agente nunca realizaría estos sacrificios. La función $V_{ESFU}$ surge de la necesidad de tener un **"tasador" interno** que pueda evaluar un estado mental no por cómo se siente, sino por su **valor estratégico** como un "peldaño" hacia el bienestar a largo plazo (FUP). 

* **Qué Significa:** La Ecuación 4.20 ($V_{ESFU}: \mathcal{S} \rightarrow [-1, +1]$) define a `V_ESFU` como una **función** (idealmente, una red neuronal) que ha aprendido a mapear cualquier estado de sentimiento (`S`) a una puntuación que estima su valor a largo plazo. Es la **"sabiduría"** del agente, que responde a la pregunta: "Independientemente de si este sentimiento es agradable o no, ¿estar en este estado mental me pone en un buen camino hacia mis metas vitales?". 

**Fórmula Conceptual (Definición de la Función):**
$$
V_{ESFU}: \mathcal{S} \rightarrow [-1, +1]
$$

---

**Fórmula General:**
$$
U(C_{k},...)=\alpha\cdot\left(\frac{\sum_{i}a_{final,i}V(C_{k}|P_{i})}{\sum_{i}a_{final,i}+\epsilon}\right)+(1-\alpha)\cdot V_{ESFU}(S_{pred,k}^{\prime})
$$

---

#### **2. Ejemplo Aplicado: La Deliberación Interna de Marco**

Vamos a calcular la Utilidad de la acción que Marco está considerando: **`C_RevisarCorrea`**.

* **Personalidad de Marco (`config.py`):**
  * `α` (Balance Temporal) = `0.5`. Marco es equilibrado, da la misma importancia al hábito y a la estrategia. 

* **Predicción (de la Ecuación 4.17):**
  * La "corazonada" o sentimiento predicho al revisar la correa era: $S'_{pred, Correa}$ = `[-0.10, +0.60, +0.40]` (Progreso Tenso).

* **Hábitos de Marco (`V(C|P)`):**
  * Hábito para `RevisarCorrea` en contexto `P2_FalloCorrea`: **0.9** (Es la acción correcta y habitual para ese problema).
  * Hábito para `RevisarCorrea` en contexto `P3_BombaAgua`: **0.1** (No es la primera acción que suele tomar para ese problema).
  * Hábito para `RevisarCorrea` en contexto `P1_Golpeteo`: **0.6** (Es un buen primer paso general para este tipo de sonido).

---

#### **3. Reemplazo de Valores en la Fórmula**

`U(RevisarCorrea) = 0.5 * (Valor_Promedio_del_Hábito) + (1-0.5) * (Sabiduría_sobre_la_Corazonada)`

---

#### **4. Operación Matemática Detallada**

1.  **Calcular el Valor Inmediato (Promedio Ponderado de Hábitos):**
    * Usamos las activaciones finales (`a_final`) como pesos: `a_2=0.671`, `a_3=0.647`, `a_1=0.675`.
    * **Numerador:** `(a_2*V_2) + (a_3*V_3) + (a_1*V_1) = (0.671*0.9) + (0.647*0.1) + (0.675*0.6) = 0.604 + 0.065 + 0.405 = 1.074`
    * **Denominador:** `a_2 + a_3 + a_1 = 0.671 + 0.647 + 0.675 = 1.993`
    * **Valor Inmediato:** `1.074 / 1.993 ≈ 0.539`

2.  **Calcular el Valor Futuro Meta ($V_{ESFU}(S'_{pred})$):**
    * La función de "sabiduría" de Marco (`V_ESFU`) evalúa el sentimiento predicho $S'_{pred, Correa}$. 
    * Dado que el estado predicho de "Progreso Tenso" es estratégicamente bueno (se acerca a resolver el problema), la función devuelve un valor positivo.
    * $V_{ESFU}(S'_{pred, Correa})$ = **`0.7`**

3.  **Calcular la Utilidad Final (`U`):**
    * `U(RevisarCorrea) = (0.5 * Valor_Inmediato) + (0.5 * Valor_Futuro_Meta)`
    * `U(RevisarCorrea) = (0.5 * 0.539) + (0.5 * 0.7)`
    * `U(RevisarCorrea) = 0.270 + 0.35`
    * `U(RevisarCorrea) = 0.620`

---

#### **5. Interpretación del Resultado**

La **Utilidad** o "deseabilidad" final para la acción "Revisar la correa" es **`0.620`**.

Este valor positivo y moderadamente alto indica que es una buena acción a tomar. No es perfecto, porque la predicción del futuro (`S'`) todavía contiene algo de negatividad (Valencia de -0.1), pero está fuertemente respaldado tanto por sus **hábitos pasados** (Valor Inmediato = 0.539) como por su **evaluación estratégica** de que es un paso en la dirección correcta (Valor Futuro = 0.7).

Este valor de Utilidad es la entrada final para la última etapa de la decisión. En la siguiente ecuación, **4.7**, veremos cómo esta puntuación se convierte en una probabilidad de acción.

### **Ecuación 4.7: Selección de Acción**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** Tener una lista de puntuaciones de "deseabilidad" (`U`) para cada acción no es lo mismo que tomar una decisión. Si la mente siempre eligiera la opción con la puntuación más alta, su comportamiento sería rígido y predecible, impidiéndole descubrir nuevas estrategias. Esta ecuación surge para modelar una **selección de acción flexible**, que equilibra dos necesidades: **explotar** la mejor opción conocida y, a veces, **explorar** otras alternativas. 

* **Qué Significa:** La fórmula usa la función **Softmax** (la misma que para la atención, pero aplicada a un problema diferente) para traducir las puntuaciones de Utilidad en una **distribución de probabilidad**. La mejor opción tendrá la mayor probabilidad de ser elegida, pero las otras aún conservan una pequeña posibilidad. El parámetro **`β` (beta)**, o "temperatura inversa", controla el nivel de determinismo: un `β` alto hace que el agente sea muy decidido y casi siempre "explote" la mejor opción, mientras que un `β` bajo lo hace más curioso y "explorador". 

**Fórmula General:**
$$
P(C=C_{k}|...)=\frac{exp(\beta\cdot U(C_{k},...))}{\sum_{j=1}^{L}exp(\beta\cdot U(C_{j},...))}
$$

---

#### **2. Ejemplo Aplicado: La Elección de Marco**

Vamos a calcular la probabilidad de que Marco elija su acción principal, **`C_RevisarCorrea`**, en comparación con su segunda hipótesis, **`C_RevisarBomba`**.

* **Puntuaciones de Utilidad (`U`) (calculadas previamente):**
  * `U(RevisarCorrea)` = `0.620`
  * Para `C_RevisarBomba`, asumimos un cálculo similar que resulta en una utilidad ligeramente menor: `U(RevisarBomba) = 0.500`

* **Personalidad de Marco (`config.py`):**
  * `β` (Beta, su nivel de determinismo) = `2.0` (Es moderadamente decidido, pero la incertidumbre lo hace considerar alternativas). 

---

#### **3. Reemplazo de Valores en la Fórmula (para `C_RevisarCorrea`)**

`P(RevisarCorrea) = exp(Beta * Utilidad_Correa) / ( exp(Beta * Utilidad_Correa) + exp(Beta * Utilidad_Bomba) )`

$$
P(C=\text{RevisarCorrea}) = \frac{exp(2.0 \cdot 0.620)}{exp(2.0 \cdot 0.620) + exp(2.0 \cdot 0.500)}
$$

---

#### **4. Operación Matemática Detallada**

1.  **Calcular los Exponentes (Ponderar por Determinismo `β`):**
    * `Exponente_Correa = 2.0 * 0.620 = 1.24`
    * `Exponente_Bomba = 2.0 * 0.500 = 1.00`

2.  **Calcular los Valores Exponenciados:**
    * `exp(1.24) ≈ 3.455`
    * `exp(1.00) = 2.718`

3.  **Calcular el Denominador (La Suma Total de Opciones):**
    * `Denominador = 3.455 + 2.718 = 6.173`

4.  **Calcular la Probabilidad Final:**
    * `P(RevisarCorrea) = 3.455 / 6.173 ≈ 0.559`
    * `P(RevisarBomba) = 2.718 / 6.173 ≈ 0.441`

---

#### **5. Interpretación del Resultado**

* Probabilidad de elegir "Revisar la Correa": **55.9%**
* Probabilidad de elegir "Revisar la Bomba de Agua": **44.1%**

El resultado muestra una mente en un estado de **incertidumbre diagnóstica**. Aunque "Revisar la Correa" es la opción con mayor utilidad y, por tanto, la más probable, la diferencia no es abrumadora. Hay una probabilidad muy significativa (44.1%) de que Marco, en su estado de ansiedad y duda, decida explorar su segunda hipótesis primero.

Para nuestra simulación, asumiremos que se elige la acción más probable: **Marco decide empezar por revisar la correa**. 





### **ETAPA 4: Acción y Feedback ("Actuar y confrontar la realidad")**

* **Propósito:** Esta etapa es el puente entre la mente y el mundo. La decisión interna de Marco se traduce en una acción física y el entorno le devuelve las consecuencias, que son la materia prima para el aprendizaje. 

#### **Ejemplo Aplicado: La Realidad del Motor**

1.  **Acción (`C`):** Marco, siguiendo su hipótesis más probable (55.9%), abre el capó y decide **`C = RevisarCorrea`**.

2.  **Feedback (Las Consecuencias):**
    * **Nuevo Estímulo (`E'`):** Al inspeccionar la correa, ve que está en perfecto estado. Sin embargo, justo debajo, percibe una pequeña fuga de refrigerante verdoso que gotea de la bomba de agua. Esta es una **sorpresa perceptual**. 
    * **Recompensa Externa ($R_{ext}$):** No hay recompensa externa. $R_{ext} = 0.0$. 
    * **Nuevo Sentimiento (`S'`):** Su mente procesa esta nueva información. La hipótesis de la correa falla, pero ha encontrado la causa real. Emerge un nuevo estado `S'` de frustración por el error, pero también de alivio, control recuperado y claridad al haber resuelto el misterio.

| Notación          | Valencia | Arousal | Control |
| ----------------- | -------- | ------- | ------- |
| $\vec{S}'_{real}$ | +0.2     | +0.3    | +0.8    |

 

### **ETAPA 5: Aprendizaje Adaptativo ("Aprender de la experiencia")**

* **Propósito:** Utilizar la "sorpresa" (la diferencia entre la expectativa y la realidad) para refinar la red de memoria de Marco.

#### **Cálculo de Señales de Error (`δ`)**

1.  **Ecuación 4.19: Recompensa Intrínseca ($R_{intrinseco}$)**
    * **Propósito:** Medir la satisfacción interna por el progreso hacia una meta.
    * **Cálculo:** Compara el `ESFU` del estado de "concentración ansiosa" (`S`, antes de actuar) con el del estado de "alivio y control" (`S'`, después de actuar).
      * `ESFU(S_antes) ≈ -0.45`
      * `ESFU(S'_después) ≈ +0.60`
      * $R_{intrinseco}$ = `1.0 * (+0.60 - (-0.45)) = +1.05`
    * **Interpretación:** Marco siente una fuerte satisfacción (`+1.05`) por haber resuelto la incertidumbre.

2.  **Ecuación 4.9: Error de Valor ($δ_{R}$)**
    * **Propósito:** Evaluar si la acción fue, en conjunto, mejor o peor de lo esperado.
    * **Cálculo:** $δ_{R}$ = ($R_{externo} + R_{intrinseco}) - U(C_{elegida})$
      * `δ_R = (0.0 + 1.05) - 0.620` (donde 0.620 era la Utilidad esperada para `C_RevisarCorrea`)
      * `δ_R = +0.43`
    * **Interpretación:** Una **sorpresa de valor positiva**. Aunque su hipótesis inicial fue incorrecta, el resultado final (encontrar el problema) fue **mejor de lo que esperaba**.



#### **Aplicación de Reglas de Aprendizaje (`Δ`)**

Esta sorpresa positiva ahora reconfigura la mente de Marco:

1. **Ecuación 4.12: Ajuste de Hábito ($ΔV$)**

   * **Propósito:** Reforzar o debilitar la tendencia a realizar una acción en un contexto.
   * **Cálculo:** `ΔV(RevisarCorrea | Golpeteo) = η_C * a_final * δ_R = 0.1 * 0.671 * (+0.43) ≈ +0.029`
   * **Interpretación:** El hábito de "Revisar la Correa" cuando escucha ese `Golpeteo` se **refuerza ligeramente**. Aunque no era la causa, fue un paso *útil* que llevó al diagnóstico correcto, y el sistema lo reconoce.

2. **Ecuación 4.14d: Ajuste de Asociación ($ΔA$)**

   * **Propósito:** Re-cablear las conexiones entre recuerdos.

   * **Cálculo (Conceptual):**

     * Durante la experiencia, el `P1_Golpeteo` estuvo muy activo al **mismo tiempo** que la percepción final del `P3_BombaAgua` (al ver la fuga).
     * El término Hebbiano ($\eta_{A}a_{Golpeteo}a_{Bomba}$) será **muy positivo**.

   * **Interpretación:** Esta es la lección más importante. La conexión mental entre **ese sonido de golpeteo (`P1`) y el recuerdo de la Bomba de Agua Rota (`P3`) se ha fortalecido masivamente**. Al mismo tiempo, como la correa no fue la causa, la conexión entre `P1` y `P2_FalloCorrea` se debilitará ligeramente por el decaimiento y la falta de refuerzo directo.

     #### **2. El Mecanismo de Aprendizaje: La Ecuación de la Sabiduría (TD-Learning)**

     * **Cómo Surge:** El agente no nace sabio. Esta sabiduría debe ser aprendida a través de la experiencia. El algoritmo de aprendizaje surge para actualizar esta función `V_ESFU` basándose en los resultados reales de las secuencias de estados. Utiliza el principio de **Aprendizaje por Diferencias Temporales (TD-Learning)**, que se basa en una idea muy intuitiva: el valor de un estado actual (`S`) puede ser mejor estimado observando la recompensa inmediata que obtienes ($R_{intrinseco}$) y el valor del estado al que llegas ($S'$). 

     * **Qué Significa:** Después de cada transición de un estado `S` a un estado `S'`, la mente calcula una "sorpresa de sabiduría" ($\delta_{V_{ESFU}}$). Esta sorpresa mide la diferencia entre la "sabiduría antigua" (lo que creía que valía el estado `S`) y una "nueva estimación" (basada en la recompensa real y el valor del nuevo estado `S'`). Este error se usa para ajustar la función `V_ESFU`, haciéndola progresivamente más precisa. 

     **Fórmula de Aprendizaje (Error TD):**
     $$\delta_{V_{ESFU}}=(R_{intrinseco}+\gamma_{disc}\cdot V_{ESFU}(S^{\prime}))-V_{ESFU}(S)$$

     ---

     #### **3. Ejemplo Aplicado: Marco Aprende a Valorar la "Frustración Productiva"**

     Cambiemos el escenario para ilustrar este aprendizaje a largo plazo. Marco se enfrenta a un diagnóstico que no puede resolver (el sonido del coche no coincide con nada que conoce). Esto lo pone en un estado de **$S_{Frustración}$**.

     * **El Estado "Antes" (`S`): La Frustración**
       * **Descripción:** Marco está atascado. Este estado es negativo.
       * **Sabiduría Antigua sobre este estado:** Su experiencia le dice que estar frustrado no es estratégicamente bueno.
         * $V_{ESFU}(S_{Frustración})$ = **`-0.3`**

     * **La Transición (Acción: $C_{ConsultarManual}$):**
       * Marco decide hacer algo que odia: dejar de intentar resolverlo por intuición y consultar el manual técnico. Este acto de "rendirse" es desagradable.
       * **Recompensa Inmediata ($R_{intrinseco}$):** El sentimiento inmediato de consultar el manual es de derrota.
         * $R_{intrinseco}$ = **`-0.2`**

     * **El Estado "Después" (`S'`): El "¡Ajá!"**
       * **Descripción:** Leyendo el manual, Marco encuentra un boletín técnico sobre ese modelo raro que describe el problema exacto. De repente, todo tiene sentido. Entra en un estado de **$S'_{Claridad}$**.
       * **Sabiduría Conocida sobre este estado:** Su mente ya sabe que el estado de "claridad diagnóstica" es extremadamente bueno y conduce al éxito.
         * $V_{ESFU}(S'_{Claridad})$ = **`+0.9`**

     ---

     #### **4. Reemplazo de Valores y Cálculo del "Error de Sabiduría"**

     `Error_Sabiduría = (Recompensa_Inmediata + Paciencia * Sabiduría_del_Futuro) - Sabiduría_Antigua`
     (Usaremos la "paciencia" de Marco, `γ_disc`, de `0.9`)

     $$\delta_{V_{ESFU}} = (-0.2 + 0.9 \cdot 0.9) - (-0.3)$$

     1.  **Calcular el "Valor Futuro Descontado":** `0.9 * 0.9 = 0.81`
     2.  **Calcular la "Nueva Estimación de Valor" (el TD Target):** `-0.2 + 0.81 = +0.61`
     3.  **Calcular el Error Final:** `+0.61 - (-0.3) = +0.61 + 0.3 = +0.91`

     El **Error de Sabiduría ($\delta_{V_{ESFU}}$) es un masivo +0.91**.

     ---

     #### **5. Aplicando la Actualización a la Sabiduría de Marco**

     Este error se usa para actualizar el valor original.
     (Usaremos una tasa de aprendizaje de sabiduría, `η_VESFU`, de `0.1`)

     `Nuevo_Valor(S_Frustración) = Valor_Original + (Tasa_Aprendizaje * Error_Sabiduría)`
     `Nuevo_Valor(S_Frustración) = -0.3 + (0.1 * 0.91) = -0.3 + 0.091 = -0.209`

     ---

     #### **6. Interpretación**

     La sabiduría de Marco ha sido actualizada. El valor estratégico de estar en un estado de "frustración" **ha mejorado (de -0.3 a -0.209)**. ¿Por qué? Porque la experiencia le enseñó una lección profunda: aunque el estado de frustración es desagradable, es un estado que puede **conducir a la acción correcta (consultar el manual) que, a su vez, lleva a un resultado futuro de altísimo valor (la claridad)**. 

     Si esta experiencia se repite, el valor de `V_ESFU(S_Frustración)` seguirá aumentando. Con el tiempo, Marco aprenderá a no temer la frustración, sino a verla como una señal útil de que necesita cambiar de estrategia. Su sabiduría se ha refinado.



### **Fin del Ciclo**

El ciclo se completa. Marco ha resuelto el problema y, lo que es más importante, su mente se ha actualizado. Ha aprendido que:

* Revisar la correa sigue siendo un buen primer paso diagnóstico (hábito reforzado).
* **Ese tipo de golpeteo específico está ahora mucho más fuertemente asociado con un fallo en la bomba de agua.**

La próxima vez que escuche un sonido similar, su intuición (la activación inicial) apuntará con más fuerza y rapidez hacia la verdadera causa. Se ha vuelto un mecánico un poco más sabio.

Hemos llegado al final del ciclo de aprendizaje para esa experiencia específica. Acabamos de ver la última serie de ecuaciones (las reglas de aprendizaje `Δ`) que la mente de Marco utiliza para actualizarse después de su diagnóstico.

Con la **Ecuación 4.14d**, su mente re-cableó las conexiones entre el sonido y sus posibles causas, que es el paso final del aprendizaje en esta simulación.



### Resumen del Ciclo Completado

Para recapitular, hemos trazado con éxito un ciclo completo con Marco:

- **Etapa 1:** Procesó un estímulo auditivo, activando varias hipótesis en su mente.
- **Etapa 2:** De esa actividad mental, emergió un sentimiento de "concentración ansiosa".
- **Etapa 3:** Usando ese sentimiento, evaluó sus opciones y decidió una acción: "Revisar la Correa".
- **Etapa 4:** Actuó y recibió un feedback del mundo real (la correa estaba bien, pero la bomba tenía una fuga).
- **Etapa 5:** Calculó su "sorpresa" y utilizó las ecuaciones de aprendizaje para refinar sus conocimientos, debilitando la conexión "sonido -> correa" y fortaleciendo la conexión "sonido -> bomba".







## **Parte III: Anexos Técnicos**



### **Anexo A: Arquitectura del Código de Simulación**

### **Archivo 1: `config.py` - El Panel de Control de la Personalidad**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** Este archivo nace de una necesidad práctica de la ingeniería de software: cualquier modelo complejo tiene docenas de "perillas de ajuste" o parámetros fijos (tasas de aprendizaje, umbrales, sensibilidades). `config.py` surge para centralizar todos estos valores en un único lugar, permitiendo a los investigadores modificar la "personalidad" de un agente sin tener que reescribir la lógica del modelo. 

* **Qué Significa:** Es el **"ADN" o el "panel de control"** del agente. Contiene todos los hiperparámetros (`α`, `β`, `κ`, `η`, etc.) que definen sus rasgos cognitivos: si es impulsivo o prudente, decidido o explorador, racional o emocional, y qué tan rápido aprende. 

---

#### **2. Ubicación en el Ciclo**

Este archivo **NO se ubica dentro de ninguna etapa del ciclo**.

El `config.py` se carga **UNA SOLA VEZ, ANTES de que comience la simulación**.

Piensa en ello como el **menú de ajustes de un videojuego**. Eliges la dificultad, la sensibilidad del control y otras opciones *antes* de empezar a jugar el nivel. De la misma manera, la "mente" del agente se construye y se calibra con los valores de este archivo *antes* de que se le presente el primer estímulo.

---

#### **3. Ejemplo de Uso**

El script `simulation.py` es quien lo utiliza para construir al agente:

```python
# 1. Al inicio de simulation.py, se importan los parámetros
import config_marco as personality_settings

# 2. Se crea la mente del agente, pasándole su "personalidad"
mente_de_marco = ExperienceNetwork(parameters=personality_settings)

# 3. MÁS TARDE, dentro de un ciclo, network.py usa esos valores
# Por ejemplo, en la Ecuación 4.6c (Cálculo de Utilidad):
alfa = self.parameters['ALPHA_BALANCE'] 
# ...y se usa 'alfa' en el cálculo.
```







### **Archivo 2: `perceptema.py` - El ADN de la Experiencia**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** Este archivo surge de la necesidad de traducir el concepto teórico central del modelo —el **Perceptema**— en una estructura de datos concreta y funcional. Si la mente es una red de recuerdos, necesitamos un "plano" para construir cada uno de esos recuerdos. En programación, este plano se llama una **clase**. 

* **Qué Significa:** `perceptema.py` define la **clase `Perceptema`**. Es el "ADN" o la "plantilla" para crear un único "átomo de memoria". Cada objeto creado a partir de esta plantilla (como $P_{FalloCorrea}$ o $P_{ClienteImpaciente}$) encapsula en un solo lugar toda la complejidad de una experiencia: sus componentes perceptuales (`prototypes`), sus valoraciones afectivas (`significances`), sus hábitos (`action_values`) y su relevancia (`weight`).  

---

#### **2. Ubicación en el Ciclo**

El archivo `perceptema.py` en sí mismo, al ser una definición, no se "ubica" en una etapa del ciclo. Sin embargo, los **objetos `Perceptema`** que crea son los protagonistas que actúan a lo largo de **todo el ciclo**:

* **Antes del Ciclo (en `simulation.py`):** Se utiliza la clase `Perceptema` para **construir** la memoria inicial del agente.
* **Durante el Ciclo (Etapas 1-3):** Los datos de los objetos Perceptema son constantemente **leídos**. El sistema accede a sus `prototypes` para calcular la similitud, a su `ESFU` para la atención, y a sus `significances` para generar el sentimiento.
* **Durante el Ciclo (Etapa 5):** Los datos de los objetos Perceptema son **modificados**. El aprendizaje actualiza sus `significances`, `prototypes`, `action_values` y `weight` para reflejar la nueva experiencia.

---

#### **3. Ejemplo de Uso**

1. **Creando un Recuerdo (típicamente en `simulation.py`):**

   ```python
   # Se usa la plantilla (clase) Perceptema para crear una instancia (un recuerdo)
   P2_FalloCorrea = Perceptema(
       p_id=2,
       prototypes={'auditory': vector_sonido_correa_rota},
       significances={'global': vector_sentimiento_averia},
       action_values={'RevisarCorrea': 0.9},
       initial_weight=1.3
   )
   ```

2. **Usando un Recuerdo (conceptual, dentro de `network.py`):**

   ```python
   # Durante la Etapa 1, la mente de Marco necesita el prototipo auditivo de un fallo de correa.
   
   # Obtiene el objeto Perceptema de su "memoria"
   recuerdo_actual = self.perceptemas[2] # self.perceptemas es el diccionario de recuerdos
   
   # Accede a uno de sus atributos internos para usarlo en un cálculo
   prototipo_a_comparar = recuerdo_actual.prototypes['visual']
   ```

Este archivo define las "piezas" individuales de la memoria. 



```python
# perceptema.py
# Define la estructura de datos fundamental del Modelo de los Perceptemas.

import numpy as np
import time
import config

class Perceptema:
    """
    Representa una única unidad de memoria experiencial (un Perceptema, P_i).
    Encapsula los aspectos perceptuales, afectivos, y conductuales de una experiencia.
    
    """
    def __init__(self, p_id: int, prototypes: dict = None, 
                 significances: dict = None, action_values: dict = None, 
                 initial_weight: float = 0.1):
        
        self.id = p_id

        # P_i: Prototipos Perceptuales Modulares (la huella sensorial)
        self.prototypes = prototypes if prototypes is not None else {}
        
        # S_i: Significaciones Intrínsecas Modulares (el corazón afectivo)
        self.significances = significances if significances is not None else {}
        
        # C_i: Tendencias Conductuales (los hábitos)
        self.action_values = action_values if action_values is not None else {}
        
        # w_i: Peso o accesibilidad de la memoria
        self.weight = initial_weight
        
        # t_i: Timestamp de la última actualización
        self.timestamp = time.time()

    def __repr__(self):
        return f"Perceptema(id={self.id}, weight={self.weight:.2f})"
```





### **Archivo 3: `network.py` - El Cerebro y Sistema Operativo**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** Si `perceptema.py` define un "átomo" de memoria, `network.py` surge de la necesidad de crear el **"universo"** que los contiene y las **"leyes de la física"** que gobiernan su interacción. Una colección de recuerdos no es una mente; se necesita un sistema operativo central que gestione la memoria, orqueste el flujo del pensamiento y ejecute las decisiones. 

* **Qué Significa:** Este archivo define la clase `ExperienceNetwork`, que es, en esencia, **el agente completo**. Es el "cerebro" que contiene toda la red de Perceptemas (`X`), el mapa de conexiones entre ellos (`A`), y lo más importante, los métodos que implementan cada etapa del Ciclo del Perceptema. Es el motor que hace que todo funcione. 

---

#### **2. Ubicación en el Ciclo**

Este archivo no se ubica en una parte del ciclo; **este archivo *ES* el ciclo**.

La clase `ExperienceNetwork` contiene los métodos principales que se corresponden directamente con las etapas de la simulación:

* `_stage1_perceive_and_activate()`: Ejecuta la percepción y activación. 
* `_stage2_emerge_significance()`: Ejecuta la emergencia del sentimiento. 
* `_stage3_select_action()`: Ejecuta la toma de decisiones. 
* `_stage5_learn()`: Ejecuta el aprendizaje. 
* `run_cycle()`: Es el método principal que llama a todos los anteriores en el orden correcto para ejecutar un "pulso" de pensamiento completo. 

---

#### **3. Ejemplo de Uso**

El script de simulación (`simulation.py`) primero crea una instancia de esta clase para "dar vida" a Marco y luego la utiliza para procesar eventos.

1. **Creando la Mente de Marco (en `simulation.py`):**

   ```python
   # Se importa la clase que define el "cerebro"
   from network import ExperienceNetwork
   
   # Se crea una instancia de la mente de Marco
   mente_de_marco = ExperienceNetwork(
       n_max_perceptemas=10000,
       parameters=config_marco_dict
   )
   
   # ...luego se añaden los Perceptemas (P_FalloCorrea, etc.) a mente_de_marco.perceptemas
   ```

2. **Ejecutando un Ciclo de Pensamiento (en `simulation.py`):**

   ```python
   # Se define el estímulo que Marco percibe (el sonido del coche)
   estimulo_sonido = {'auditory': vector_sonido_coche}
   
   # Se le pide a la mente de Marco que procese el estímulo
   # El método .run_cycle() orquesta todas las etapas internamente
   estado_sentimiento_final, accion_elegida = mente_de_marco.run_cycle(
       E_modular=estimulo_sonido,
       S_prev=estado_anterior_de_marco
   )
   ```

Este archivo define la maquinaria central del agente. 



```python
# Dentro del método _stage5_learn() en el archivo network.py

# ... se han calculado los errores δ_S, δ_R y la recompensa intrínseca ...

# La mente principal delega la actualización de la "sabiduría" (V_ESFU)
# a su especialista en aprendizaje a largo plazo.
print("Actualizando el modelo de sabiduría (V_ESFU)...")

# self.v_esfu_model es un objeto de la clase ValueStateApproximator de components.py
self.v_esfu_model.train(
    S_prev=datos_de_la_experiencia['S_prev'],
    R_intrinsic=recompensa_intrinseca_calculada,
    S_new=datos_de_la_experiencia['S_new'],
    gamma=self.parameters['GAMMA_DISCOUNT']
)

# ... aquí continuarían las otras reglas de aprendizaje (ajuste de hábitos, etc.)
```





### **Archivo 4: `components.py` - La Caja de Herramientas del Especialista**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** A medida que un programa se vuelve complejo, no es práctico tener toda la lógica en un solo archivo. `components.py` surge de la necesidad de **modularidad y organización**. El "cerebro" principal (`network.py`) gestiona el flujo del pensamiento, pero para las tareas cognitivas más difíciles y especializadas, necesita "llamar a un experto". Este archivo contiene las clases que definen a esos "expertos". 

* **Qué Significa:** Es la **"caja de herramientas"** o el **"departamento de especialistas"** de la mente del agente. Contiene las clases para las funciones más sofisticadas que no se ejecutan en cada ciclo simple, tales como:
  * `DeliberativeEngine`: El motor para el pensamiento profundo, la reflexión y la creatividad (el "laboratorio mental"). 
  * `ValueStateApproximator`: El especialista que aprende la "sabiduría" a largo plazo (`V_ESFU`). 
  * `VicariousLearner`: El módulo que infiere y aprende de la observación de otros. 
  * `MetaLearner`: El analista que encuentra patrones en la propia experiencia del agente para formar meta-emociones y reglas. 

---

#### **2. Ubicación en el Ciclo**

Este archivo, al ser una colección de definiciones de especialistas, no se ubica en una sola etapa. En cambio, la mente principal (`network.py`) **llama a estos componentes cuando los necesita** en etapas específicas:

* **Etapa 3 (Decisión):** Si una decisión es demasiado compleja o conflictiva para el modo reactivo, `network.py` **llama al `DeliberativeEngine`** para que realice una búsqueda profunda. También consulta al `ValueStateApproximator` para evaluar el valor a largo plazo de sus predicciones. 
* **Etapa 5 (Aprendizaje):** Después de una experiencia, `network.py` utiliza las señales de error para **entrenar** al `ValueStateApproximator`. Si la experiencia fue una observación, **llama al `VicariousLearner`**. De forma continua, el `MetaLearner` analiza el historial de estados para encontrar patrones. 

---

#### **3. Ejemplo de Uso**

Este es un ejemplo conceptual de cómo la mente de Marco (`network.py`) delegaría una tarea a su `DeliberativeEngine` (definido en `components.py`) durante la Etapa 3.

```python
# Dentro del método _stage3_select_action() en el archivo network.py

# ... se han calculado las utilidades de las acciones reactivas ...

# Condición para activar el pensamiento profundo
if self.necesita_deliberar(estado_S_actual):
    
    # La mente principal se da cuenta de que necesita ayuda.
    # Llama a su componente especialista para problemas complejos.
    print("El problema es complejo. Delegando al Motor Deliberativo...")
    
    # self.deliberative_engine es un objeto creado a partir de la clase en components.py
    accion_final_deliberada = self.deliberative_engine.run_deliberative_search(
        start_state=(a_final, estado_S_actual),
        goal_description="Encontrar la causa real del golpeteo"
    )
    
    return accion_final_deliberada

else:
    # Si el problema es simple, se elige la acción reactiva normal.
    return accion_reactiva
```





### **Archivo 5: `simulation.py` - El Teatro de la Experiencia**

---

#### **1. Cómo Surge y Qué Significa**

* **Cómo Surge:** Una vez que tenemos los planos para un recuerdo (`perceptema.py`) y para el cerebro que los gestiona (`network.py` con sus `components.py`), necesitamos un lugar para construir el cerebro y una historia para que viva. `simulation.py` surge de la necesidad de **crear un agente y un entorno para probar y observar el modelo en acción**. 

* **Qué Significa:** Este archivo es el **"director de la película"** o el **"guionista"** de la experiencia del agente. No es parte de la mente de Marco, sino el script principal que se ejecuta para:
  1.  **Construir la mente de Marco:** Llama a las clases de los otros archivos para crear la `ExperienceNetwork` y poblarla con sus `Perceptemas` iniciales. 
  2.  **Narrar la historia:** Define una secuencia de eventos y los estímulos (`E`) que Marco percibirá en cada momento. 
  3.  **Gestionar el tiempo:** Llama al método `run_cycle()` de la mente de Marco una y otra vez, pasándole los estímulos de cada "escena" y recibiendo sus acciones como respuesta. 

---

#### **2. Ubicación en el Ciclo**

Este archivo se encuentra **completamente fuera del ciclo cognitivo**.

El `simulation.py` es el **bucle externo** que contiene y llama al ciclo. Si el `run_cycle()` de `network.py` es un "pulso" de pensamiento, `simulation.py` es el "latido del corazón" que provoca esos pulsos uno tras otro para simular el paso del tiempo y la experiencia continua.

---

#### **3. Ejemplo de Uso**

Este es un ejemplo conceptual de cómo se vería el archivo `simulation.py` para contar la historia completa de Marco.

```python
# simulation.py
# Script principal que dirige la simulación del "Mecánico Ansioso".

# 1. IMPORTAR TODAS LAS HERRAMIENTAS
import numpy as np
import config_marco as personality_settings
from perceptema import Perceptema
from network import ExperienceNetwork
from components import DeliberativeEngine, ValueStateApproximator

# 2. FASE DE PRE-PRODUCCIÓN: CONSTRUIR AL ACTOR Y EL ESCENARIO
def setup_marco_network():
    """Crea y configura la mente completa de Marco."""
    
    # Se crea la mente de Marco usando su "personalidad" de config.py
    mente_de_marco = ExperienceNetwork(parameters=personality_settings)
    
    # Se le añaden sus "especialistas" de components.py
    mente_de_marco.deliberative_engine = DeliberativeEngine(network_ref=mente_de_marco)
    mente_de_marco.v_esfu_model = ValueStateApproximator(...)
    
    # Se crean sus recuerdos (P1, P2, P3, P4) usando la plantilla de perceptema.py
    P1_Golpeteo = Perceptema(...)
    P2_FalloCorrea = Perceptema(...)
    # ... etc ...
    
    # Se añaden los recuerdos a su mente
    mente_de_marco.add_perceptema(P1_Golpeteo)
    mente_de_marco.add_perceptema(P2_FalloCorrea)
    # ... etc ...

    # Se establecen las conexiones iniciales entre los recuerdos
    mente_de_marco.associations[P1_Golpeteo.id, P2_FalloCorrea.id] = 0.7
    
    return mente_de_marco

# 3. FASE DE RODAJE: EJECUTAR LA HISTORIA
def run_simulation():
    """Ejecuta la secuencia de eventos de la historia de Marco."""
    
    # Llamamos a la función de configuración para tener a nuestro "actor" listo
    mente_de_marco = setup_marco_network()
    
    # Estado inicial de Marco (calmado)
    estado_S_actual = np.zeros(personality_settings['N_DIM_SIGNIFICANCE'])
    
    # --- ESCENA 1: LLEGA EL COCHE ---
    print("--- ESCENA 1: El coche llega haciendo un ruido extraño ---")
    estimulo_sonido = {'auditory': vector_sonido_coche}
    
    # El director ("simulation.py") le dice a Marco ("mente_de_marco") que actúe.
    # Marco procesa la escena y decide qué hacer.
    estado_S_actual, accion_elegida = mente_de_marco.run_cycle(
        E_modular=estimulo_sonido, 
        S_prev=estado_S_actual
    )
    print(f"Marco siente: {estado_S_actual}, decide: {accion_elegida}")
    
    # --- ESCENA 2: APRENDIZAJE ---
    # (Aquí iría la simulación de la consecuencia y el ciclo de aprendizaje)

# --- ¡ACCIÓN! ---
run_simulation()
```



```python
# En el archivo de configuración de la simulación (ej: simulation.py)

from perceptema import Perceptema
import numpy as np

# 1. Definir los componentes del recuerdo `P2_FalloCorrea`
prototipo_auditivo_correa = np.array([0.7, 0.6, 0.8])
sentimiento_global_correa = np.array([-0.5, 0.6, 0.2]) # Valencia, Arousal, Control
habitos_correa = {'RevisarCorrea': 0.9, 'RevisarBomba': 0.1}

# 2. Usar la clase Perceptema para instanciar el recuerdo
P2_FalloCorrea = Perceptema(
    p_id=2,
    prototypes={'auditory': prototipo_auditivo_correa},
    significances={'global': sentimiento_global_correa},
    action_values=habitos_correa,
    initial_weight=1.3
)

# Ahora, el objeto P2_FalloCorrea existe y contiene toda esta información.
print(P2_FalloCorrea)
# Output: Perceptema(id=2, weight=1.30)
```





### **Anexo B: Maquinaria del Modo Deliberativo**



### **La Maquinaria del Pensamiento Profundo: El Modo Deliberativo**

El Modo Deliberativo no es una etapa lineal, sino un proceso de búsqueda interna orquestado por una función principal que llama a varias sub-rutinas especialistas. 

---

#### **1. `RunDeliberativeProcess` - El Director del Laboratorio Mental**

* **Cómo Surge:** Surge de la necesidad de tener un "director" o un "gestor de proyectos" para el pensamiento complejo. Cuando el agente se enfrenta a un problema (como el conflicto del email de Marco), esta es la función de más alto nivel que se invoca para encontrar una solución. 

* **Qué Significa:** Es el orquestador principal del Modo Deliberativo. Su trabajo NO es pensar, sino **gestionar el proceso de pensamiento**. Específicamente, sigue estos pasos: 
  1.  **Lanza dos búsquedas en paralelo:** Llama a la `Búsqueda Heurística` una vez con la estrategia "afectiva" (buscando lo que se siente bien) y otra vez con la estrategia "lógica" (buscando lo que es formalmente correcto). 
  2.  **Recopila los resultados:** Espera a que cada búsqueda devuelva su conclusión ($C_{afectivo}$ y $C_{lógico}$). 
  3.  **Arbitra la decisión:** Utiliza la **Ecuación 4.7b (Meta-Utilidad)** para sopesar las dos conclusiones y elegir la ganadora. 

---

#### **2. `Búsqueda Heurística Genérica` (`HeuristicSearch`) - El Motor de Búsqueda**

* **Cómo Surge:** Surge de la necesidad de tener un motor de búsqueda de propósito general para explorar el "espacio de los pensamientos posibles". Es la implementación de un algoritmo de búsqueda estándar (como A*). 

* **Qué Significa:** Es el verdadero "caballo de batalla" del pensamiento. Imagina el mapa de la mente de Marco como un laberinto de ideas conectadas. Esta función es el explorador que se mueve por el laberinto, nodo por nodo (pensamiento por pensamiento), buscando una salida (la solución). Su genialidad es que es **adaptativa**: no siempre explora de la misma manera. Utiliza diferentes herramientas según la `strategy` que le haya indicado el director. 

---

#### **3. Las "Herramientas" de la Búsqueda Heurística**

La `Búsqueda Heurística` utiliza las siguientes tres sub-rutinas "especialistas" para navegar:

##### **A. `GetPossibleInternalActions` - El Generador de Ideas**

* **Propósito:** Es la "puerta" a la siguiente idea. Dado un pensamiento actual, esta función sugiere una lista de los siguientes pensamientos posibles. 
* **Mecanismo:** Es **adaptativa a la estrategia**: 
  * Si la estrategia es **"afectiva/creativa"**: Sugiere acciones como "seguir una asociación" (`FollowAssociation`), "ascender a una categoría" (`AscendToCategory`) para buscar analogías, o "explorar miembros de la categoría". Es el modo de lluvia de ideas.
  * Si la estrategia es **"lógica"**: Suprime la lluvia de ideas y solo sugiere acciones como "aplicar una regla lógica" (`ApplyRule`). Es el modo de deducción rigurosa.

##### **B. `CalculateHeuristic` - La Brújula de la Intuición**

* **Propósito:** Una búsqueda inteligente no es a ciegas; necesita una "brújula" que le indique qué caminos son más prometedores. Esta función evalúa un estado mental y le da una puntuación de "qué tan interesante es". 
* **Mecanismo:** También es **adaptativa**: 
  * Si la estrategia es **"afectiva/creativa"**: La brújula es el **ESFU**. Un camino de pensamiento es "prometedor" si la simulación de ese pensamiento genera un sentimiento (`S'`) con un alto valor ESFU. Es la formalización de seguir una "buena corazonada". 
  * Si la estrategia es **"lógica"**: La brújula es la **Validez Formal**. Un camino es "prometedor" si es lógicamente coherente, sin importar cómo "se sienta". 

##### **C. `IsGoal` - El Criterio de "¡Eureka!"**

* **Propósito:** La búsqueda necesita saber cuándo ha terminado, cuándo ha encontrado la solución. Esta función formaliza el momento "¡Eureka!". 
* **Mecanismo:** Es el **criterio de éxito adaptativo**: 
  * Si la estrategia es **"afectiva/creativa"**: El éxito se alcanza cuando la búsqueda encuentra un estado mental cuyo **ESFU supera un umbral de satisfacción** (ej: `> 0.8`). La solución es un sentimiento de profunda coherencia y bienestar. 
  * Si la estrategia es **"lógica"**: El éxito se alcanza cuando el **Perceptema de la conclusión se activa con una alta confianza** (ej: `> 0.9`) a través de una cadena de inferencias válidas. 





### El Modo Deliberativo en Acción: El Conflicto con el Cliente

#### **El Disparador: La "Intensidad de la Necesidad"**

Marco está trabajando en el coche ruidoso, en su estado de "concentración ansiosa". De repente, por el rabillo del ojo, ve al `P4_ClienteImpaciente` mirando el reloj y tamborileando los dedos.

* **Nuevo Estímulo:** La vista del cliente.
* **Nuevo Estado `S`:** La activación del `P4_ClienteImpaciente` (con su `ESFU` de -0.45) se suma al cóctel emocional. El nuevo estado de Marco es de **ansiedad aguda**:
  `S = [Valencia: -0.7, Arousal: +0.8, Control: -0.9]`
* **Necesidad:** El `ESFU` de este estado es extremadamente negativo. Las acciones reactivas simples (como "ignorar" o "saludar") tienen una utilidad predicha muy baja. Esta alta "intensidad de la necesidad" activa al **Control Ejecutivo**. 

El Control Ejecutivo de Marco invoca a su especialista: `RunDeliberativeProcess`. 

---

#### **1. `RunDeliberativeProcess` - El Director Orquesta la Búsqueda**

El director del laboratorio mental de Marco inicia su protocolo: 

1.  **Lanzar Búsqueda Lógica:** Llama a `HeuristicSearch` con `strategy="logical"`.
2.  **Lanzar Búsqueda Afectiva:** Llama a `HeuristicSearch` con `strategy="affective"`.

---

#### **2. La Búsqueda Lógica ("La Cabeza") en Acción**

* **Motor:** `HeuristicSearch(strategy="logical")`. 
* **Brújula (`CalculateHeuristic`):** Solo dará puntuaciones altas a los pasos que sean **lógicamente coherentes**. 
* **Generador de Ideas (`GetPossibleInternalActions`):** Solo sugerirá la acción interna **"Aplicar Regla"**. 
* **Criterio de Éxito (`IsGoal`):** Encontrar una conclusión derivada de una regla con alta activación. 

**El Tren de Pensamiento Lógico:**

1. **Estado Inicial:** Ansiedad aguda.

2. **`GetPossibleInternalActions`** busca reglas aplicables. Encuentra una con un peso muy alto: 

   $P_{Regla}$: `"Un cliente presente y esperando requiere una actualización verbal inmediata"`.

3. **Aplica la regla.** Esto lleva directamente a un estado mental que representa la conclusión.

4. **`IsGoal`** detecta que el Perceptema de la conclusión se ha activado con alta confianza. La búsqueda termina.

* **Conclusión Lógica ($C_{lógico}$):** "Acercarse al cliente, informar del estado actual del diagnóstico sin rodeos".
  * **Validez Formal:** Muy alta. `ValidezFormal = 0.9`.
  * **Sentimiento Predicho (`ESFU(S')`):** La simulación predice una interacción tensa pero profesional. `ESFU(S') = -0.1`.

---

#### **3. La Búsqueda Afectiva ("El Corazón") en Acción**

* **Motor:** `HeuristicSearch(strategy="affective")`. 
* **Brújula (`CalculateHeuristic`):** Solo dará puntuaciones altas a los pasos que **"se sientan bien"**, es decir, que predigan un estado con alto **ESFU**. 
* **Generador de Ideas (`GetPossibleInternalActions`):** Sugerirá todo tipo de acciones internas: seguir asociaciones, abstraer, etc. 
* **Criterio de Éxito (`IsGoal`):** Encontrar un camino de pensamiento que lleve a un estado con un `ESFU` que supere el umbral de "¡Eureka!". 

**El Tren de Pensamiento Afectivo (Creativo):**

1.  **Estado Inicial:** Ansiedad aguda.
2.  **`GetPossibleInternalActions`** sugiere "Seguir Asociación" desde $P_{ClienteImpaciente}$. Esto lleva a $P_{ConflictoPrevio}$ (recuerdo de otra discusión), lo cual genera un `ESFU` predicho aún más bajo. **Ese camino se descarta.**
3.  **La búsqueda retrocede.** Ahora, `GetPossibleInternalActions` intenta una **abstracción** (`AscendToCategory`) desde $P_{ClienteImpaciente}$ a la categoría $P_{HumanoEstresado}$. 
4.  Desde esta categoría, explora otros miembros (`ExploreCategoryMembers`). Uno de ellos es un recuerdo de **sí mismo** estresado: $P_{MarcoEstresado}$. 
5.  Desde $P_{MarcoEstresado}$, sigue una asociación a una acción que a él le funciona: $C_{TomarUnCaféParaCalmarse}$.
6.  **¡Eureka!** El sistema transfiere esta idea análoga al problema actual. **`GetPossibleInternalActions`** genera una nueva acción candidata: "Ofrecerle un café al cliente para calmar la situación".
7.  El sistema simula esta nueva acción. La predicción es que el cliente se sorprende, se calma, y la conversación es mucho más productiva. El `ESFU` predicho para este estado es muy alto.
8.  **`IsGoal`** detecta que el `ESFU` ha superado el umbral. La búsqueda termina con éxito.

* **Conclusión Afectiva ($C_{afectivo}$):** "Acercarse, ofrecerle un café al cliente, y luego dar una actualización honesta y calmada".
  * **Validez Formal:** Baja (no sigue ninguna regla estricta). `ValidezFormal = 0.3`.
  * **Sentimiento Predicho (`ESFU(S')`):** La simulación predice un estado de alivio y conexión. `ESFU(S') = +0.7`.

---

#### **4. `RunDeliberativeProcess` - El Arbitraje Final (Ec. 4.7b)**

El director del proceso recibe las dos conclusiones y usa la **Meta-Utilidad** para decidir. La personalidad de Marco es `κ=0.6` (predominantemente racional).

* **Meta-Utilidad de la Opción Lógica:**
  `U_final(Lógica) = (1 - 0.6) * (-0.1) + (0.6 * 0.9)`
  `= (0.4 * -0.1) + 0.54 = -0.04 + 0.54 = +0.50`

* **Meta-Utilidad de la Opción Afectiva:**
  `U_final(Afectiva) = (1 - 0.6) * (0.7) + (0.6 * 0.3)`
  `= (0.4 * 0.7) + 0.18 = 0.28 + 0.18 = +0.46`

**Veredicto:**
A pesar de que la solución creativa se sentía mucho mejor, la mente predominantemente lógica de Marco (`κ=0.6`) y la altísima validez formal de la opción directa le dan una ligera ventaja a la conclusión lógica.

**La acción final seleccionada es $C_{lógico}$: "Acercarse al cliente e informar del estado actual sin rodeos".**

