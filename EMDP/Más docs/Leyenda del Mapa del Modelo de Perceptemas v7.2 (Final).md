## Leyenda Detallada y Explicación Funcional del Mapa del Modelo de Perceptemas v7.2 (Final)

**Introducción General al Diagrama**

Este mapa visualiza el Modelo de Perceptemas como un sistema completo. Se divide en tres áreas principales: el **Entorno Externo/Social** (arriba y abajo), el **Agente** (la gran caja central que contiene los procesos mentales) y el **Detalle del Proceso de Aprendizaje** (la caja a la derecha). El flujo principal, representado por las flechas negras sólidas, sigue el **Ciclo Reactivo** por defecto. Las flechas punteadas representan las interacciones internas más complejas del **Modo Deliberativo**.

---
### Desglose Detallado del Flujo y los Componentes

* **1. Estímulo Modular (E):** Es el punto de partida. Representa el flujo de información multisensorial que el agente recibe del **ENTORNO**. No es un dato único, sino un conjunto de vectores ($\mathbf{E} = \{E_{visual}, E_{auditivo}, \dots\}$) que codifican lo que el agente percibe a través de cada uno de sus sentidos en un instante.

* **ETAPA 1: PERCEPCIÓN Y ACTIVACIÓN**
    * **2. Resonancia y Comparación:** El estímulo $\mathbf{E}$ "resuena" a través de la **MEMORIA A LARGO PLAZO (4)**. Este es un proceso masivo y paralelo donde el sistema compara el estímulo actual con todas las memorias (Perceptemas) almacenadas, calculando similitudes ($\text{sim}_{i,mod}$). La **Atención ($W_{att}$)**, guiada por la intensidad y la relevancia, pondera estas similitudes. Es la pregunta fundamental de la mente: "¿A qué se parece esto que estoy viviendo?".
    * **3. Patrón de Activación Final ($\vec{a}_{final}$):** Es el resultado de la Etapa 1. La activación inicial se propaga por la red de asociaciones ($\mathbf{A}$), evocando un contexto de pensamientos y recuerdos relacionados. Este vector representa esta constelación completa de Perceptemas activos, el "contenido de la conciencia de trabajo" del agente en ese momento.

* **ETAPA 2: EMERGENCIA DE SIGNIFICACIÓN**
    * **7. Estado Afectivo Consciente ($S$):** A partir del patrón de activación $\vec{a}_{final}$, el sistema integra las valoraciones afectivas ($\mathbf{S}_i$) de todas las memorias activas. El resultado es el vector de Significación Global $S$, el cual representa el "sentir" subjetivo, unificado y consciente del agente. Es la respuesta a "¿cómo me siento sobre lo que estoy pensando?".

* **ETAPA 3: EVALUACIÓN Y DECISIÓN**
    * **8. Acción Seleccionada ($C$):** Este nodo representa la acción final que el agente ejecutará. Puede ser una **Acción Reactiva**, producto directo de esta etapa, o una **Acción Deliberada**, que es el resultado del complejo proceso del Modo Deliberativo.
    * **Cálculo de Utilidad (U):** Dentro de esta etapa, el agente calcula la Utilidad de las acciones reactivas, balanceando el impulso inmediato con el valor futuro predicho.

* **MODO DELIBERATIVO (Procesamiento Paralelo)**
    * **9. Disparador (Intensidad de la Necesidad):** Este no es un simple interruptor. Cuando el estado $S$ es muy negativo, conflictivo, o la utilidad de las acciones reactivas es baja (alta incertidumbre), se genera una "necesidad" que intensifica la asignación de recursos al pensamiento deliberativo.
    * **Vía Afectiva:** Representa una de las dos búsquedas internas en paralelo. Utiliza la heurística del **ESFU** para encontrar un camino de pensamiento que "se sienta bien" y lleve a un estado de bienestar.
    * **Vía Lógica:** Es la segunda búsqueda en paralelo. Utiliza las **reglas aprendidas ($P_{regla}$)** y una heurística de validez formal para encontrar una conclusión lógicamente coherente.
    * **Meta-Decisión:** Este es el punto de arbitraje final. Aquí, el Control Ejecutivo evalúa las conclusiones de ambas vías (la afectiva y la lógica) usando la **Ecuación de Meta-Utilidad Deliberativa ($U_{final}$)**, que está ponderada por el parámetro de personalidad **$\kappa$ (índice de racionalidad)**. Es la formalización de la "lucha entre la cabeza y el corazón".
    * **10. Activa/Guía:** El Modo Deliberativo utiliza activamente los **RECURSOS DE ORDEN SUPERIOR (6)**, como el Control Ejecutivo y las estrategias aprendidas, para guiar su búsqueda.

* **ESTRUCTURAS DE CONOCIMIENTO Y RECURSOS COGNITIVOS:**
    * **4. MEMORIA A LARGO PLAZO:** Es la red $X$ completa. Es el "hardware" estático (aunque plástico) sobre el que corre el ciclo.
    * **5. MODELOS INTERNOS:** Son representaciones abstractas que el agente aprende, como la función de valor $V_{ESFU}$ y los Perceptemas de meta-emoción y de reglas.
    * **6. RECURSOS DE ORDEN SUPERIOR:** Representa las capacidades del Control Ejecutivo y el repertorio de **estrategias cognitivas aprendidas** (como el "pimponeo" recursivo o el manejo de una "pila" sintáctica conceptual).

* **ETAPA 4 (implícita en el flujo)**
    * **13. Acción sobre el Entorno:** La acción final seleccionada $C$ se ejecuta en el mundo real o social.
    * **14. Feedback:** El entorno reacciona, proporcionando un nuevo estímulo $\mathbf{E}'$ y una recompensa externa $R_{ext}$.

* **ETAPA 5: APRENDIZAJE ADAPTATIVO ($\Delta$)**
    * **Detalle del Proceso de Aprendizaje:**
        * **15. Cálculo de Errores:** El sistema compara sus predicciones con el feedback recibido y calcula las señales de error: $\delta_S$, $\delta_R$ y $\delta_P$.
        * **16. Actualización Paramétrica:** El error impulsa la modificación de los parámetros de los Perceptemas activos.
        * **17. Actualización de Modelos:** El aprendizaje también refina los modelos internos y puede cambiar la estructura misma de la red (plasticidad).
    * **11. y 12. Flechas de Aprendizaje ($\Delta$):** Estas flechas gruesas representan cómo la Etapa 5 modifica y reconfigura toda la base de conocimiento del agente, tanto la memoria a largo plazo **(4)** como los modelos internos abstractos **(5)**, cerrando así el ciclo y preparando al agente para la siguiente interacción.