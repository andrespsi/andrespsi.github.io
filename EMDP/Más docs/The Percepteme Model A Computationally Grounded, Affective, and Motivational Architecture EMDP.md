### **The Percepteme Model: A Computationally Grounded, Affective, and Motivational Architecture for a Unified Theory of Mind**

**Andrés Eduardo Gonzales Palacios**

----------------------------------------

**Abstract**

The fragmentation of cognitive science has produced a multitude of specific models for isolated mental functions but has failed to deliver a unified theory of mind. A key missing component is a formal architecture that treats cognition, affect, and motivation not as separate modules, but as deeply intertwined facets of a single dynamic system. This paper introduces the Percepteme Model, a holistic and computationally specified architecture designed to close this gap. We define the **Percepteme ($P_{i}$)** as the fundamental unit of experiential memory, featuring a modular structure for both perceptual prototypes ($P_{i}$) and, crucially, for affective valuations or significances ($S_{i}$). The model's dynamics are governed by the **Percepteme Cycle**, a continuous loop of perception, activation, signification, decision, and learning. We detail how a conscious and subjective state of **Signification (S)** emerges from the activated network, how it guides action selection through a predictive utility function (U) that balances immediate rewards with long-term motivational goals (**UPE/UNE**), and how the system learns and restructures itself through a novel mechanism of **Perceptemic Dissonance ($\delta_{P}$)**. Additionally, we propose that advanced cognition, such as recursive syntax and formal logic, emerges as learned strategies within a dual-pathway deliberative process that constantly arbitrates between an affective and a logical processing stream. The Percepteme Model offers a parsimonious yet powerful framework for simulating a wide range of psychological phenomena, from decision biases to the emergence of the self, providing a robust foundation for the development of a more autonomous and aligned Artificial General Intelligence.

**Keywords:** *Cognitive Architecture, Unified Theory of Cognition, Computational Psychology, Affective Computing, Intrinsic Motivation, Artificial General Intelligence (AGI), Percepteme*

---
**1. Introduction**

For decades, the quest to understand the mind has followed a path of fragmentation. Cognitive psychology has developed sophisticated models of memory and reasoning (Newell & Simon, 1972), affective neuroscience has mapped the circuits of emotion (LeDoux, 1996), and artificial intelligence has built powerful yet narrow expert systems. While invaluable, these efforts often operate in conceptual silos, leaving the fundamental question unanswered: how do all these functions integrate to produce a coherent subjective experience and adaptive behavior? What is the architecture that allows a memory to evoke an emotion, an emotion to guide a decision (Damasio, 1994), and the result of that decision to re-cable the original memory? The absence of a unified and computationally explicit framework that treats cognition and affect as inseparable has been a significant barrier to progress, both in creating a comprehensive science of the mind and in developing a true Artificial General Intelligence (AGI).

To address this challenge, we propose the Percepteme Model (PM), a holistic cognitive architecture whose central premise is that the fundamental unit of the mind is not a symbol, a rule, or a statistical pattern, but the affectively charged and multimodal experience. This article presents the complete specification of the model (v7.2), detailing its structure, its dynamic cycle of operation, and its mechanisms for learning and advanced cognition. We will argue that by placing affect and intrinsic motivation at the very core of the cognitive process, the model offers a more parsimonious and psychologically plausible path towards a unified theory of mind (Newell, 1990). The complete algorithmic specification of each component, including the sub-routines of the Deliberative Mode and the meta-learning mechanisms, is detailed in the complementary Master Technical Document (Gonzales Palacios, 2025), available at www.scribd.com.

The PM's architecture conceptualizes the agent as a situated system whose internal dynamics are governed by an **Experience Network (X)**, a weighted graph composed of N nodes called **Perceptemes ($P_{i}$)**. Each Percepteme is the fundamental unit of memory, representing an event, concept, or learned pattern. A crucial architectural decision is the adoption of a modular structure for representing experience. The perceptual information of an experience *i* is encoded in a set of modular prototypes, $P_{i}=\{\vec{p}_{i,mod}\}$, and its affective valuation is encoded in a set of also modular intrinsic significances, $S_{i}=\{\vec{s}_{i,mod}\}$.

The system's dynamics are described by the **Percepteme Cycle**, a computational process that models the flow of thought. This cycle integrates:

1.  **Network Activation ($E\rightarrow\vec{a}_{final}$):** A modular sensory input (E) is compared with the network's prototypes ($P_{i}$). Intramodal attention ($W_{att,i,mod}$) weights the similarity. Activation propagates through associations (A), resulting in a final pattern ($\vec{a}_{final}$).
2.  **Emergence of Signification (S):** From $\vec{a}_{final}$, the Global Signification (S) emerges, representing the agent's conscious affective state.
3.  **Action Selection (C):** An action is selected based on a Utility (U) that integrates Immediate Value and Predicted Future Value, guided by the Ultimate Ends (UPE/UNE).
4.  **Adaptive Learning ($\Delta$):** The cycle closes with learning, which includes structural plasticity: the network's ability to create new Perceptemes and eliminate those that fall into disuse.

Furthermore, the model posits that advanced cognition emerges from a dual-pathway deliberative process, where an Executive Control modulates the competition between a logical-structural and an associative-affective processing stream. This integrated architecture allows for modeling a broad spectrum of mental functions, from perception and affect to creativity, the self, and communication.

---
**2. Conceptual Foundations of the Model**

The Percepteme Model is founded on a synthesis of principles drawn from cognitive science, affective neuroscience, and artificial intelligence. This section details the theoretical framework that justifies the model's key architectural decisions, explaining how each formal component is grounded in an observed psychological function.

**2.1 The Modular Percepteme and Distributed Signification**

The central unit of the model is the **Percepteme ($P_{i}$)**, conceived as the fundamental unit of experiential memory. Its design is explicitly modular, an architectural decision justified by the functional specialization of the cerebral cortex (Felleman & Van Essen, 1991). A Percepteme does not store a monolithic "snapshot" of an event, but a set of perceptual prototypes ($P_{i}=\{\vec{p}_{i,mod}\}$) for each sensory modality (visual, auditory, interoceptive, etc.).

The key theoretical contribution of the model is to extend this modularity to the affective domain, postulating also modular intrinsic significances ($S_{i}=\{\vec{s}_{i,mod}\}$). This distributed signification structure is based on the psychological observation that we can have different and even contradictory affective reactions to the different components of the same experience. This allows the model to formally capture intra-memory affective ambivalence, an omnipresent feature of human experience. Despite this internal granularity, the Percepteme operates as a functionally integrated unit, with a single vector of behavioral tendencies ($C_{i}$) and a single memory weight ($w_{i}$).

**2.2 Affective Signification and the Construction of Emotion**

The model adopts a dimensional and constructivist view of affect and emotion, aligned with theorists such as Russell (1980) and Barrett (2017). Emotions are not pre-programmed entities but complex states that emerge from the network's dynamics. The agent's conscious emotional state, the **Global Signification (S)**, is a vector in a multidimensional **Signification Space ($\mathcal{S}$)** (whose axes include Valence, Arousal, and Control).

This state S is constructed in real-time from the weighted integration of the modular significances ($\vec{s}_{i,mod}$) of all activated memories. Functionally, this S vector acts as a computational somatic marker (Damasio, 1994), summarizing the relevance and value of the current situation for the agent. It is not a mere epiphenomenon but a crucial internal signal that informs decision-making and guides learning. This architecture also allows for a formal distinction between the internal felt state (S) and the external expressive behavior ($C_{expressive}$), thus explaining the capacity for emotional regulation.

**2.3 Intrinsic Motivation and Life Orientation (UPE/UNE & UESS)**

To explain long-term directed behavior, the model posits an intrinsic motivation system. It is based on two primary and abstract concepts: the Ultimate Positive End (UPE) and the Ultimate Negative End (UNE). These represent the agent's fundamental orientation towards flourishing and the avoidance of harm, respectively. Psychologically, they are inspired by theories such as self-determination (cf. Deci & Ryan, 2000) and the neurobiological systems of approach/avoidance (cf. Gray & McNaughton, 2000).

The **Ultimate End Signification Scale (UESS)** is the computational metric that quantifies the alignment of any memory ($P_{i}$) or state (S) with this vital compass. The UESS value of a Percepteme is learned experientially and represents its long-term motivational relevance, forming the basis of the agent's personal value system.

**2.4 Understanding, Prediction, and Advanced Cognition**

The model defines understanding as a process of **Perceptemic Matching**: the resonance between current perception and the memory network. Prediction is conceived as an emergent property of the associative network, a "latent activation" of possibilities. **Perceptemic Dissonance ($\delta_{P}$)** is the perceptual prediction error that identifies the source of surprise and directs learning.

Advanced cognition emerges from a dual-pathway deliberative process that operates in parallel to the reactive flow. An Executive Control modulates the intensity of this flow based on the "need" of the moment. Capabilities like creativity are explained as a logic of recursive abstraction (a "ping-pong" between categories and examples), while logical reasoning and complex syntax are explained as learned skills that the system deploys within this deliberative mode.

**2.5 Representation of Similarity and "Resemblance"**

The ability to perceive similarities is fundamental to cognition. The PM v7.1 distinguishes two mechanisms:
1.  **Modular Perceptual Resemblance ($sim_{i,mod}$):** This is the direct sensory matching between a stimulus and a memory prototype. It is the basis of recognition.
2.  **Intermodal Associative Resemblance:** This emerges from the structure of the network A. Crucially, the associative learning rule ($\Delta A_{ij}$) is reinforced not only by co-occurrence but also by the similarity between the internal components of Perceptemes, both in their perceptual modules ($P_{i}, P_{j}$) and, novelly, in their signification modules ($S_{i}, S_{j}$). This allows for the formation of abstract categories and analogical thinking (cf. Hofstadter & Sander, 2013), where two experiences that are different on the surface can be connected because they "feel" the same way.

**2.6 Language and Rules**

The model approaches language from a grounded cognition perspective (cf. Barsalou, 1999). Words ($P_{word}$) acquire meaning through their associations (A) with the perceptual and signification modules ($P_{i}, S_{i}$) of concrete experiences. Pragmatics emerge from the influence of the activated context on the final Global Signification (S). Rules ($P_{rule}$) are defined as abstractions of functional patterns (linguistic, social, physical) whose observance is validated and socially reinforced, as following the rule leads to UPE states (successful communication, social acceptance, etc.).

**2.7 Social Learning and the Hierarchy of Experience**

Vicarious learning [Eq. 4.16] is fundamental to culture (cf. Bandura, 1977). The model refines this mechanism by positing that its intensity is modulated by the significance of the observed agent ($|UESS(P_{agent})|$). Furthermore, a learning hierarchy is established through a reality factor ($\lambda$), where direct experience has the greatest impact on network plasticity ($\lambda_{real}$), followed by observed ($\lambda_{vicarious}$) and finally simulated experience in the Deliberative Mode ($\lambda_{simulated}$).

**2.8 Self-Reference and Emotional Awareness**

The Self-Concept ($X_{self}$) is a dynamic sub-network of self-referential Perceptemes ($P_{self}$). Self-Esteem is the affective valuation of this sub-network, updated by UPE/UNE achievements and social feedback. Emotional awareness emerges from the system's ability to take its own state S (grounded in interoception) as an input, allowing for the formation of Meta-Emotion Perceptemes ($P_{meta-emotion}$) that categorize and value its own patterns of feeling.

**2.9 Structural Plasticity and the Lifecycle of Memory**

Adaptive learning, as described in the PM, is not limited to modifying the parameters of existing memory structures (parametric learning). A truly plastic and efficient mind must also be able to alter its own structure, creating new representations for novel experiences and eliminating those that have become irrelevant. The model formalizes this through structural plasticity, which defines the complete lifecycle of a Percepteme: its birth and its eventual forgetting.

* **Creation of New Perceptemes (Novelty Learning):** When an agent faces a radically new stimulus or situation, for which no pre-existing memory offers a good match, it is not efficient to simply force the modification of a distantly similar memory. Psychologically, this corresponds to forming a memory of a unique event or learning a completely new concept, the basis of episodic memory (Tulving, 1972). The model handles this through a novelty detection mechanism. After Stage 1 of the cycle, if the attended global similarity ($sim_{i,global}$) for the best-matching Percepteme does not reach a novelty threshold ($\theta_{novelty}$), the system interprets the experience as new enough to warrant its own representation. In this case, a new Percepteme, $P_{new}$, is created, born isolated and neutral, waiting to acquire its full meaning through future associations.

* **Elimination of Perceptemes (Structural Forgetting by Disuse):** Forgetting is not a system failure, but a crucial adaptive feature that prevents resource saturation and maintains memory retrieval efficiency. In the model, structural forgetting is based on a "use what matters, or lose it" principle. The strength or accessibility of each memory ($w_{i}$) is continuously modulated by the motivated weight adjustment rule [Eq. 4.13b], which includes a decay term ($-\eta_{w_{decay}}\cdot w_{i}$). Perceptemes that are not activated for long periods see their weight gradually decrease. If it falls below a forgetting threshold ($\theta_{forget}$), the system "prunes" it, eliminating the node and its connections.

---
**3. Psychological Functioning of the Model: An Integrated Guide**

*(This section describes the operational flow of the PM from a functional and psychological perspective, using analogies to illustrate the computational dynamics detailed in Section 4. It is a narrative guide to how a Percepteme-based agent "thinks" and "feels").*

**3.1 The Flow of Experience: From Attended Modular Perception to Nuanced Meaning**

Every experience begins with perception. Information enters as a multisensory stream, represented by the **Modular Stimulus (E)**. Immediately, this input resonates with our vast network of past experiences (X), and the system calculates the similarity ($sim_{i,mod}$) between the present and the past in each sensory channel.

However, the mind does not process everything equally. This is where **selective intramodal attention ($W_{att,i,mod}$)** intervenes, acting as an internal "spotlight" that is dynamically aimed to illuminate what is important. What attracts this focus?

1.  **Sensory Salience (Bottom-up):** The intensity of the sensory signal ($I(E_{mod})$)—a loud horn, a bright light—captures attention automatically.
2.  **Learned Relevance (Top-down):** More crucially, the focus is directed by our learned goals and emotions. The mind performs a very rapid appraisal of the stimulus's relevance to the agent's well-being (Lazarus, 1991). If a candidate memory to be evoked ($P_{i}$) is highly relevant to our vital goals (high $|UESS(P_{i})|$) or if a specific sensory module of that memory has a very strong intrinsic emotional charge ($I_{s}(\vec{s}_{i,mod})$), attention is intensified on that modality. This affective valuation acts as a somatic marker (Damasio, 1994) that guides attention.

The system then integrates these modular similarities weighted by attention to obtain an **attended global similarity ($sim_{i,global}$)**. This value, along with the memory's strength ($w_{i}$), determines the **base activation ($a_{i}^{(0)}$)**. Only memories that are sufficiently similar (in the attended aspects) and sufficiently strong are initially "awakened," forming the first layer of our interpretation of the moment.

**3.2 The Fabric of Thought: Evocation of the Associative Background**

The initial activation of the most relevant Perceptemes ($\vec{a}^{(0)}$) is just the spark that ignites the engine of thought. The human mind does not simply recognize an object or situation; it immediately places it in a context, evokes related memories, and weaves a web of meanings. This process, analogous to the stream of consciousness or "train of thought," is modeled in the PM through the propagation of activation across the associative network.

The initial activation pattern is not static. As soon as it forms, it begins to propagate like a wave through the associative connections (A) that link Perceptemes in the X network, following the dynamics formalized in Eq. 4.4. The Perceptemes initially activated by the perception of the "figure" (what is directly present in the stimulus) begin to "awaken" their neighbors, the Perceptemes that represent the contextual "ground."

It is crucial to understand the nature of these connections $A_{ij}$. In the PM, they do not just reflect that two experiences occurred together in time (Hebbian learning) (Hebb, 1949). Their strength is also learned and modulated by the internal similarity (perceptual and affective) between the Perceptemes, as detailed in Eq. 4.14d. This means that thought can flow along surprisingly sophisticated paths:

* An experience can evoke another not because they occurred in the same place, but because they both shared a similar visual component.
* A memory can connect with another, seemingly unrelated one, because they both generated the same interoceptive feeling of calm or because their auditory component shared a similar affective resonance. This mechanism is the basis of analogical thinking (Hofstadter & Sander, 2013).

This intermodal and affective associative propagation is what allows a simple sensory perception to trigger a cascade of memories, ideas, and feelings, constructing a rich and deeply personal interpretation. The process continues until the activation in the network stabilizes into a coherent pattern, the **final activation vector ($\vec{a}_{final}$)**. This pattern no longer just represents the initial perception, but the complete and contextualized interpretation of the situation, the total content that is "in focus" in the agent's mind.

**3.3 The Heart of Feeling: The Emergent Signification (S)**

Once the network has "resonated" and reached a stable activation state ($\vec{a}_{final}$), the mind has completed its contextual interpretation of the situation. But how is this distributed neural activation pattern translated into the unified and subjective experience of "feeling"? This stage describes the emergence of the agent's conscious affective-cognitive state, the **Global Signification (S)**.

The Percepteme Model proposes that this state S is dynamically constructed, not retrieved from a single location. It is a synthesis or complex composition of all the affective valuations contained in the memories that have been activated. The process, formalized in Eq. 4.5c, is a weighted integration of the modular significances ($\vec{s}_{i,mod}$) of all active Perceptemes, drawing on work on the construction of emotion (Barrett, 2017) and dimensional models of affect (Russell, 1980).

This weighting process occurs at two levels:

1.  **Weighting by Percepteme Activation ($a_{final,i}$):** Memories that are more central or relevant to the current situation (the most active in $\vec{a}_{final}$) have a greater influence on shaping the global feeling.
2.  **Weighting by Modular Attention ($W_{att,i,mod}$):** Within each active memory, the sensory components that received more attention during the initial perception have a greater weight in that memory's affective contribution.

It is crucial to note that the intensity of the global feeling is modulated by resemblance (similarity) through activation. If a memory only vaguely resembles the current situation, it will be weakly activated ($a_{final,i}$ is low), and therefore, its emotional charge (positive or negative) will contribute only minimally to the overall state S. A vague reminder of something sad grieves us less than reliving it clearly because its Percepteme is activated less strongly.

The most important consequence of this modular integration mechanism is the model's ability to generate mixed or ambivalent affective states. Since S is a mixture of multiple $\vec{s}_{i,mod}$ (some positive, others negative, of high or low arousal), the resulting state can be incredibly rich and nuanced, faithfully reflecting the complexity of human emotional experience (e.g., simultaneously feeling the joy and sadness of a nostalgic farewell).

**3.4 The Internal Compass: Motivation by Ultimate Ends (UPE/UNE & UESS)**

Once the agent has constructed a state of feeling (S), what drives it to act? The Percepteme Model argues that behavior is not just a reaction to immediate pleasure or pain. It is guided by a deeper system of intrinsic motivation, an "internal compass" that orients the agent toward long-term life goals (Deci & Ryan, 2000).

This system is defined by two abstract and fundamental poles, analogous to the neurobiological systems of approach and avoidance (Gray & McNaughton, 2000):

* **UPE (Ultimate Positive End):** Represents the general direction toward states of flourishing, well-being, security, coherence, growth, and fulfillment.
* **UNE (Ultimate Negative End):** Represents the opposite direction, toward states of threat, suffering, disintegration, and harm.

To visualize this motivational structure, we can use the metaphor of the "UPE/UNE trees." The agent's existence begins at a motivational "zero point" or common trunk. From there, experiences that align with well-being branch upward, forming a lush UPE tree. Those experiences associated with harm branch downward, forming a UNE tree. Each memory and concept in the X network finds its place on one of these branches.

The **Ultimate End Signification Scale (UESS)** is the computational mechanism that measures the position of any state or memory on this map. The function $f_{uess}$ [Eq. 4.2b] takes the affective valuation of an experience ($\vec{s}_{i,global}$) or a current state (S) and translates it into a single scalar value between -1 (maximum alignment with UNE) and +1 (maximum alignment with UPE).

This UESS value quantifies the fundamental motivational relevance of an experience. An event with a high UESS is one that has had a profound impact on the agent's trajectory toward well-being or suffering. As we saw in Stage 1, this relevance is a crucial factor that directs attention, making vitally important memories (both traumatic and ecstatic) much more accessible and salient than neutral ones. This scale is, in essence, the formalization of the agent's personal and learned value system.

**3.5 Proactive Decision: Reacting to the Internal State and Anticipating the Future**

The selection of an Action (C) in the Percepteme Model is one of its most sophisticated functions. It is not a simple reflexive reaction to the original stimulus, but a direct and considered response to the complete internal state ($S, \vec{a}_{final}$) that has emerged from the interpretation of the situation. Psychologically, this models how our decisions are mediated by our current feelings, memories, and thoughts, not just by raw sensory input.

The core of this process is the calculation of a **Utility (U)** for each possible action in the agent's repertoire. Utility, formalized in Eq. 4.6c, is a metric that estimates the "desirability" of an action, and it does so by intelligently integrating two internal "voices" that are often in tension: the voice of the present and the voice of the future. This approach is inspired by decision theories that analyze how agents evaluate future prospects under uncertainty (Kahneman & Tversky, 1979).

1.  **The Immediate Value (The Voice of Habit and Impulse):** This part of the utility is influenced by the current state S (through the Perceptemes it activates, $\vec{a}_{final}$) and by learned habits ($V(C|P_{i})$). It represents the accumulated wisdom of past reinforcement learning ("what worked before in situations like this?") and the inclination to act according to the feeling of the moment. It is the fastest, most efficient, and sometimes impulsive component of the decision.
2.  **The Predicted Future Value (The Voice of Strategy and Values):** This part endows the agent with proactivity and long-term vision. The system uses its emergent associative prediction mechanism [Eq. 4.17] to internally simulate the most likely future state ($S'$) that each candidate action would lead to. It then evaluates this predicted future state not for its immediate pleasure, but for its strategic value, using the **Meta-State Value Function ($V_{UESS}$)** [Eq. 4.20]. This function, which embodies the agent's learned "wisdom," estimates whether that future state is a good stepping stone on the path toward the Ultimate Positive End (UPE).

The agent balances these two voices through the parameter $\alpha$. An $\alpha$ close to 1 indicates an impulsive personality, while an $\alpha$ close to 0 indicates a forward-thinking personality. Finally, the action is not chosen deterministically, but probabilistically (via Softmax, [Eq. 4.7]), which allows for flexible behavior that can exploit the best option or, at times, explore other alternatives.

**3.6 Action and Modular, Associative, Affective, and Motivational Learning**

Once the agent has acted (C) and perceived the consequences of its action, the most fundamental stage for adaptation begins: **learning ($\Delta$)**. Psychologically, this is the process of "drawing lessons" from experience. Learning in the PM is driven by "surprise," formalized as prediction errors ($\delta$), a central principle in modern learning theories (Rescorla & Wagner, 1972; Sutton & Barto, 2018). The system compares what happened with what it expected to happen at multiple levels:

1.  **Affective Error ($\delta_{S}$):** The difference between the resulting and the expected emotional state.
2.  **Value Error ($\delta_{R}$):** The difference between the total value obtained (including the **Intrinsic Reward**, $R_{intrinsic}$) and the expected value.
3.  **Perceptual Error or Perceptemic Dissonance ($\delta_{P}$):** The difference between the actual and the expected sensory perception.

These errors drive a holistic learning process that modifies the X network comprehensively, affecting perception ($\Delta\vec{p}_{i,mod}$), affect ($\Delta\vec{s}_{i,mod}$), habits ($\Delta V(C|P_{i})$), memory relevance ($\Delta w_{i}$), and conceptual connections ($\Delta A_{ij}$). In essence, this mechanism models the continuous plasticity of the mind, where each experience simultaneously refines our model of the world.

**3.7 Social Learning: Learning from Others**

Learning does not occur in a social vacuum. One of the most efficient and powerful adaptation pathways is **vicarious learning**, that is, learning by observing the experiences of others (Bandura, 1977). This mechanism, fundamental for cultural transmission, allows the agent to acquire knowledge, skills, and social norms without needing to go through the costly process of individual trial and error.

The Percepteme Model integrates this capacity through a refined process of inference and modulated learning [Eq. 4.16]. The psychological functioning is as follows:

1.  **Observation and Empathic Inference:** The agent perceives another's action and, crucially, infers the affective outcome of that action ($R_{observed}$). This inference is not a cold calculation but a process of "empathic simulation": the agent interprets the other's expressive behavior through its own emotional Perceptemes to estimate whether the experience was positive (UPE) or negative (UNE).
2.  **Modulated Learning:** The impact of this observation is not uniform. The model posits two key modulations:
    * **Significance of the Model:** We learn more from people who matter to us. The vicarious learning rate ($\eta'_{V}$) is amplified by the motivational relevance (UESS) of the Percepteme representing the observed person.
    * **Hierarchy of Experience:** The model formalizes the intuition that not all experiences carry the same weight. Learning is weighted by a reality factor ($\lambda$), where direct experience ($\lambda_{real}=1.0$) is always more potent than observed ($\lambda_{vicarious} \approx 0.5$), which in turn is stronger than merely imagined experience in the Deliberative Mode ($\lambda_{simulated} \approx 0.1$).
3.  **Internal Update:** The inferred and modulated information is used to update the observer's own behavioral tendencies ($V(C_{own}|P_{i})$) and also to reinforce the associations ($A_{ij}$) that form learned social "scripts."

This mechanism explains how we can quickly learn which behaviors are appropriate or dangerous in a culture, simply by watching how others are rewarded or punished.

**3.8 Active Thought and Advanced Cognition**

The mind, in the model, is never still. At all times, two streams of thought flow in parallel. The first is the reactive, associative, and affective stream, which generates our intuitions and quick responses. The second is the deliberative stream, which analyzes structure, logic, and rules in the background. Psychologically, this duality is analogous to the distinction between "System 1" and "System 2" thinking (Kahneman, 2011).

Active thought and problem-solving are not a "mode" that is switched on, but an increase in the intensity of the deliberative stream. When we face a need—be it a threat, a complex question, an ambitious goal, or a mixed emotion that requires understanding—the agent's **Executive Control** allocates more attentional resources to this second stream. Concentration intensifies in direct proportion to the intensity of the need.

In this state of high concentration, the agent can perform the deep and recursive exploration we call creativity. It can "ascend" from a Percepteme to an abstract category, "look down" to find analogs, and then "jump" to another category, in a constant "ping-pong" that opens new possibilities. The solution or "insight" emerges when the agent finds a path of thought that resolves the initial need, generating a state of high coherence and alignment with UPE, often after an internal competition between the logical conclusion and the affectively preferred one.

The result of this process is not necessarily a single action, but often two candidate conclusions: one that is logically coherent and another that is affectively desirable. The final act of volition is the **meta-decision** where the agent weighs these two options. The result can be:

* A **Deliberate Action ($C_{deliberate}$)**: The final action chosen after this second-order evaluation.
* An **Insight**: The creation of a new and valuable association ($\Delta A_{ij}$) that reconciles both pathways.
* **Self-understanding**: A re-evaluation of the Self-Perceptemes ($\Delta\vec{s}_{self,mod}$) that arises from the conflict between what logic dictates and what is felt.

This mode is, therefore, the agent's mental laboratory, the basis of its capacity for strategic reasoning, creativity, and introspection.

**3.9 The Emergent Self and the Lifecycle of Memory**

Finally, the model addresses one of the most profound aspects of the mind: the sense of "I" or self. This is not conceived as a fixed entity or a central "pilot," but as an emergent and dynamic structure that is continuously built and rebuilt from experience.

The **Self-Concept ($X_{self}$)** is modeled as a functional sub-network within the global network X. It is organized around a set of **Self-Perceptemes ($P_{self}$)** which integrate our autobiographical memory, our body schema (grounded in interoception), our social roles, and the crucial internalized social valuation (how we believe others see us).

**Self-Esteem** is, then, the net affective valuation ($\vec{s}_{self,global}$) that emerges when this self sub-network is active. It is not a static trait, but a dynamic state that is continuously updated through learning ($\Delta\vec{s}_{self,mod}$), being positively reinforced by achievements that bring us closer to UPE and weakened by failures or negative social feedback, in line with Sociometer Theory (Leary & Baumeister, 2000).

Crucially, this network that gives rise to the self is in a state of perpetual flux, thanks to the model's structural plasticity. This defines a lifecycle for each memory:

1.  **Birth (Novelty):** When an experience is sufficiently novel ($sim_{global} < \theta_{novelty}$), a new "zero" Percepteme is created. This is analogous to the encoding of a new episodic memory (Tulving, 1972). It is born isolated and neutral, waiting to acquire meaning through future connections.
2.  **Integration (Association):** Through learning, this new Percepteme connects with others, integrating into the fabric of the X network and finding its place in the motivational "trees" of UPE or UNE.
3.  **Forgetting (Disuse):** Perceptemes that are not activated or are not relevant see their weight ($w_{i}$) gradually decay. If it falls below a threshold ($\theta_{forget}$), the memory is "pruned" from the network, fading away to make room for new learning.

Thus, the self is an emergent structure, a coherent pattern that forms from a memory network that is, itself, in a constant process of birth, growth, and forgetting, reflecting the dynamic and adaptive nature of human identity throughout life.

---
**4. Formal Specification of the Model**

*(This section presents the formal architecture and computational dynamics of the PM. Each component is defined mathematically and its function and psychological justification are explained in depth to ensure a complete understanding).*

**4.1 Fundamental Definitions and Data Structures**

The following defines the essential components that constitute the agent's architecture, explaining the "why" behind each design decision.

* **Vector Spaces:** The model operates on mathematical spaces that allow for the representation of complex concepts like perception and emotion.
    * **Modular Perceptual Space ($\mathcal{E}_{mod} = \mathbb{R}^{n_{mod}}$):** For each sensory modality (mod) in the set of senses M (e.g., visual, auditory, interoceptive), there is a dedicated vector space. Psychologically, this reflects the specialization of the brain's cortical areas. A vector in this space encodes the specific features of a sensory channel.
    * **Signification Space ($\mathcal{S} = \mathbb{R}^{m}$):** This is the "space of feelings," a multidimensional map (m dimensions) where all possible affective-evaluative valuations reside (e.g., Valence, Arousal, Control). Its structure is inspired by dimensional models of affect (Russell, 1980). An emotional state is a vector in this space.
    * **Activation Space ($[0,1]^{N}$):** A vector where each component indicates the activation level (from 0 to 1) of one of the N Perceptemes in memory, representing the focus of working consciousness.
* **Sets:**
    * **Set of Actions ($\mathcal{A}_{ctions} = \{C_{1}, ..., C_{L}\}$):** The repertoire of L discrete behaviors the agent can execute.
    * **Set of Perceptemes ($X = \{P_{1}, ..., P_{N}\}$):** The collection of all the agent's experiential memory units, which compose the memory network.
* **Modular Stimulus (E):**
Represented as $E = \{E_{mod}\}$. It is the current sensory input, decomposed by modality. Each $E_{mod}$ is a vector in its corresponding perceptual space that captures the relevant features perceived through that channel.
* **Modular Percepteme ($P_{i}$):**
  This is the fundamental unit of memory, formally defined by the tuple $P_{i} = (P_{i}, A_{i}, S_{i}, C_{i}, w_{i}, t_{i})$.
    * **Modular Prototypes ($P_{i} = \{\vec{p}_{i,mod}\}$):** The sensory footprint of the memory. Each vector $\vec{p}_{i,mod}$ is the prototype of how experience *i* was perceived through sense *mod*.
    * **Modular Intrinsic Significances ($S_{i} = \{\vec{s}_{i,mod}\}$):** The affective heart of the memory. Each vector $\vec{s}_{i,mod}$ encodes the learned emotional valuation for the perceptual aspect of that specific module, allowing for affective ambivalence.
    * **Associations ($A_{i}$, A):** The weighted connections ($A_{ij}$) that link Percepteme $P_{i}$ to others. They form an associative network whose learning is based on connectionist principles (Rumelhart, McClelland, & the PDP Research Group, 1986).
    * **Behavioral Tendencies ($C_{i}$):** The learned values ($V(C_{k}|P_{i})$) that represent habits. The notation $V(C|P)$ is adopted from the field of Reinforcement Learning, where it represents the expected value of taking an action C in a given state P (Sutton & Barto, 2018).
    * **Weight ($w_{i}$):** The strength or accessibility of the memory, learned based on use and motivational relevance.
    * **Timestamp ($t_{i}$):** The temporal marker of the last update, allowing for recency effects.
* **Dynamic State Variables:**
    * **Activation Vector ($\vec{a}$):** Represents the activation level of each Percepteme in the network at a given moment.
    * **Global Signification (S):** A vector in $\mathcal{S}$ that represents the net affective-cognitive state of the agent.
* **Motivational Framework UPE/UNE & UESS:**
    * **Ultimate Ends (UPE/UNE):** The abstract principles guiding the agent: the pursuit of well-being (Ultimate Positive End) and the avoidance of harm (Ultimate Negative End).
    * **$UESS(P_{i})$ and $UESS(S)$:** The Ultimate End Signification Scale is a function [Eq. 4.2b] that translates a signification vector into a scalar value between -1 and +1, quantifying its motivational relevance.
* **Additional Conceptual Components:**
    * **$P_{self}, X_{self}$:** The Self-Percepteme and the Self-Concept sub-network.
    * **$P_{meta-emotion}, P_{rule}$:** Higher-order Perceptemes to represent categories of emotions and abstract rules.
    * **Executive Control:** Control function that manages the Deliberative Mode.
    * **Predictive Function ($M_{pred}$):** Emergent associative process that anticipates future states.
    * **Meta-State Value Function ($V_{UESS}$):** Function approximator (e.g., MLP) that learns the long-term value of being in a state S.
    * **Plasticity Parameters:** $\theta_{novelty}$ (threshold for creating a new Percepteme) and $\theta_{forget}$ (weight threshold for eliminating a Percepteme).

---
**4.2 Computational Dynamics: The Percepteme Cycle**

*(This section details the processing flow of a complete cycle of the Percepteme Model. Each stage is described formally, and each equation is broken down to explain the meaning of its components and its psychological function).*

**4.2.1 Stage 1: Perception and Prioritized Network Activation ($E \rightarrow \vec{a}$)**

**Psychological Interpretation of the Stage:** This is the stage of recognition and initial evocation. It models how the brain, faced with a present stimulus, searches its vast memory for past experiences that resemble it. It is not a passive search; it is an active process where attention (influenced by the stimulus's salience and by our own learned motivations and emotions) filters and prioritizes information to build a coherent first interpretation. The stage culminates in a pattern of "awakened" memories that will form the basis of conscious thought and feeling.

* **Sub-step 1.1: Modular Similarity**
    * **Purpose:** To calculate the degree of perceptual resemblance or "resonance" between each sensory component of the current stimulus and the corresponding memory traces.
    
    $sim_{i,mod} = \frac{E_{mod} \cdot \vec{p}_{i,mod}}{max(||E_{mod}||_{2} \cdot ||\vec{p}_{i,mod}||_{2}, \epsilon)}$ [Eq. 4.1]

    * **Component Breakdown:**
        * $E_{mod}$: Vector representing the current stimulus in modality *mod*.
        * $\vec{p}_{i,mod}$: Stored prototype vector in memory $P_{i}$ for modality *mod*.
        * $\cdot$: Dot product, measuring the alignment between the two vectors.
        * $||\cdot||_{2}$: Euclidean norm, normalizing the comparison to focus on structural resemblance.
        * $\epsilon$: A very small constant to prevent division by zero.
        * $sim_{i,mod}$: The resulting similarity value, a scalar between 0 and 1.

* **Sub-step 1.2: Weighted Intramodal Attention**
    * **Purpose:** To calculate an attentional weight ($W_{att,i,mod}$) for each modality, determining how "important" the similarity calculated in that sensory channel is.

    $RawW_{att,i,mod} = b_{att} + k_{int} \cdot I_{norm}(E_{mod}) + k_{rel} \cdot Rel_{norm}(P_{i}) + k_{s,mod} \cdot I_{s}(\vec{s}_{i,mod})$ [Eq. 4.1.1b]

    * **Component Breakdown:**
        * $I_{norm}(E_{mod})$: Normalized intensity of the stimulus (bottom-up salience).
        * $Rel_{norm}(P_{i})$: Normalized motivational relevance, based on $|UESS(P_{i})|$ (global top-down relevance).
        * $I_{s}(\vec{s}_{i,mod})$: Intensity of the stored significance for the module (affective top-down salience).
        * $b_{att}, k_{int}, k_{rel}, k_{s\_mod}$: Parameters controlling sensitivity to each factor.
        * $RawW_{att,i,mod}$: The raw attentional weight.

    These raw weights are normalized to obtain an attention distribution:

    $W_{att,i,mod} = \frac{e^{\tau \cdot RawW_{att,i,mod}}}{\sum_{m' \in \mathcal{M}} e^{\tau \cdot RawW_{att,i,m'}} + \epsilon}$ [Eq. 4.1.2]

    * $W_{att,i,mod} \in [0,1]$: Final attentional weight, with $\sum_{mod} W_{att,i,mod} = 1$.
    * $\tau$ (tau): Temperature parameter that controls the "sharpness" of attention.

* **Sub-step 1.3: Calculation of Attended Global Similarity**
    * **Purpose:** To integrate the modular similarities into a single value of "relevant resemblance" for each Percepteme.

    $sim_{i,global} = \sum_{mod \in \mathcal{M}} W_{att,i,mod} \cdot sim_{i,mod}$ [Eq. 4.1c]

    * **Component Breakdown:**
        * $W_{att,i,mod}$: The final attentional weight.
        * $sim_{i,mod}$: The perceptual similarity value.
        * $sim_{i,global}$: The final similarity value of stimulus E with memory $P_{i}$, after filtering by attention.

* **Sub-step 1.4: Calculation of Base Activation ($a^{(0)}$)**
    * **Purpose:** To determine the initial activation level of each Percepteme, based on its relevant resemblance and its general accessibility.

    $a_{i}^{(0)} = \sigma(k_{sim\_global} \cdot sim_{i,global} \cdot w_{i} + b_{i})$ [Eq. 4.3e]

    * $w_{i}$: The weight or accessibility strength of memory $P_{i}$.
    * $k_{sim\_global}, b_{i}$: Scaling and bias parameters.
    * $\sigma(\cdot)$: Sigmoid function that clamps the activation to the range [0, 1].
    * $a_{i}^{(0)}$: The initial activation of Percepteme i.

* **Sub-step 1.5: Associative Propagation ($\vec{a}_{final}$)**
    * **Purpose:** To simulate the flow of thought, where the initial activation spreads to evoke a context. The use of an association matrix and activation propagation are fundamental principles of connectionism and Parallel Distributed Processing models (Rumelhart, McClelland, & the PDP Research Group, 1986).

    $\vec{a}(t+1) = \sigma(A^{T}\vec{a}(t) + \vec{a}^{(0)})$ [Eq. 4.4]

    * $\vec{a}(t)$: The activation vector of the entire network at time step t.
    * $A^{T}$: The transposed matrix of associative connections.
    * $\vec{a}^{(0)}$: The base activation vector, which acts as a constant input ("clamp") maintaining the influence of the current perception.
    * $\vec{a}_{final} = \vec{a}(T_{prop})$: The stable activation pattern of the network after $T_{prop}$ propagation steps.

**4.2.2 Stage 2: Emergence of Global Signification ($\vec{a} \rightarrow S$)**

**Psychological Interpretation of the Stage:** Once the mind has interpreted the situation by activating a network of relevant memories and concepts ($\vec{a}_{final}$), this stage calculates the net, conscious "feeling" of the moment. It is not a simple emotion but represents the birth of subjective and affective experience. It is the process by which the system synthesizes the complex, distributed pattern of neural activation into a single, coherent state that answers the question: "What does all this mean to me, right now?". It is the heart of the model's functional consciousness.

* **Sub-step 2.1: Calculation of Global Signification**
The Global Signification vector (S) is calculated by integrating the modular significances ($\vec{s}_{i,mod}$) of all active Perceptemes ($P_{i}$), weighted by both the final activation of the Percepteme and the attention each of its modules received during the initial perception. This constructivist approach aligns with modern theories of emotion, which see it as a state built from more basic components like core affect (Barrett, 2017; Russell, 2003).

$S = \frac{\sum_{i=1}^{N} a_{final,i} \left( \sum_{mod \in \mathcal{M}} W_{att,i,mod} \cdot \vec{s}_{i,mod} \right)}{\sum_{i=1}^{N} a_{final,i} + \epsilon}$ [Eq. 4.5c]

* **Component Breakdown:**
    * $S \in \mathcal{S}$: This is the output, the resulting Global Signification vector. It is a point in the m-dimensional signification space that represents the agent's affective-cognitive state.
    * $a_{final,i}$: The final activation of Percepteme i, which acts as the main weight.
    * $W_{att,i,mod}$: The attentional weight for the module *mod* of Percepteme i, which acts as a second level of weighting.
    * $\vec{s}_{i,mod}$: The intrinsic significance vector stored for the module *mod* of Percepteme i.
    * $\sum_{i=1}^{N} a_{final,i} + \epsilon$: The normalization term, which ensures the result S is a weighted average.
* **Psychological Argument and Justification:**
This formula is the recipe for constructing a complex feeling. The global emotional state is not monolithic but a composition or "cocktail" of the feelings associated with all evoked memories. This architecture elegantly explains why we can feel mixed or ambivalent emotions. When looking at an old photograph, Perceptemes of happy moments (with a positive $\vec{s}_{visual}$) and Perceptemes about the loss of that time (with a negative $\vec{s}_{conceptual}$) can be activated, resulting in a single state S of bittersweet nostalgia.

**4.2.3 Stage 3: Motivational Evaluation and Action Selection ($S \rightarrow C$)**

**Psychological Interpretation of the Stage:** This is the stage of volition and decision. Once the mind has constructed a state of meaning and feeling about the current situation ($S, \vec{a}_{final}$), it must decide what to do. This is not a random choice, but a sophisticated evaluation process. The agent weighs its options, considering both immediate gratification or relief (the voice of "impulse" and "habit") and the long-term consequences in relation to its deepest values and goals (the voice of "wisdom" or "strategy"). This stage models the constant crossroads between acting based on how we feel now and acting for who we want to be in the future.

* **Sub-step 3.1: Reactive Mode**
Most of our daily decisions are made quickly and almost automatically. The Reactive Mode models this efficient process. Its core is the calculation of a Utility (U) for each candidate action, an approach inspired by decision theories that analyze how agents evaluate future prospects under uncertainty (Kahneman & Tversky, 1979).

* **3.1.1 Prediction of Consequences (Emergent Associative Process)**
    * **Purpose:** Before evaluating an action, the agent must anticipate its outcome. This process is formalized as a function $M_{pred}: (\mathcal{S}, \mathcal{A}_{ctions}) \rightarrow \mathcal{S}$ that emerges from the network's dynamics.

    $S'_{pred,k} = G(\sigma(A^{T}(\vec{a}_{final} + \vec{a}_{C_{k}})), \{S_{i}\})$ [Eq. 4.17]

    * **Component Breakdown:**
        * $\vec{a}_{final}$: The stable activation vector of the current state. It represents the complete context ("figure" + "ground") of the agent's thought before the decision.
        * $\vec{a}_{C_{k}}$: An artificial activation vector representing the "intention" to perform action $C_{k}$. Typically, it is a vector of zeros with a positive value at the index of the Percepteme that represents that action ($P_{action\_k}$).
        * $S'_{pred,k}$: The predicted Global Signification vector. It is the model's estimate of how the situation would "feel" if action $C_{k}$ were executed.
    * *(Psychological Interpretation: This formula is the formalization of a "hunch" or "intuition." It is a quick and unconscious mental simulation that anticipates how we will feel if we take an action, based on the sequence of events our experience has learned through the connections in A).*

* **3.1.2 Calculation of Utility (U)**
    * **Purpose:** The Utility U is calculated for each action $C_{k}$, balancing the present and the predicted future.

    $U(C_{k}, ...) = \alpha \cdot \left( \frac{\sum_{i} a_{final,i} V(C_{k}|P_{i})}{\sum_{i} a_{final,i} + \epsilon} \right) + (1-\alpha) \cdot V_{UESS}(S'_{pred,k})$ [Eq. 4.6c]

    * **Component Breakdown:**
        * $\alpha \in [0,1]$: Temporal balance parameter. It represents a trait of the agent's personality. An $\alpha$ close to 1 indicates an impulsive personality, while an $\alpha$ close to 0 indicates a forward-thinking personality.
        * $\frac{\sum a_{final,i} V(C_{k}|P_{i})}{\sum a_{final,i} + \epsilon}$: This is the **Immediate Value**. It is the average value of action $C_{k}$ based on the habits ($V(C_{k}|P_{i})$) associated with all currently active Perceptemes ($\vec{a}_{final}$).
        * $V_{UESS}(S'_{pred,k})$: This is the **Predicted Future Value**. The function $V_{UESS}$ [Eq. 4.20], a learned function approximator (e.g., MLP), takes the predicted future state $S'_{pred,k}$ and estimates its long-term strategic value on the UESS scale.
    * *(Psychological Interpretation: Models the internal deliberation between "I want this now" (Immediate Value) and "this is good for me in the long run" (Predicted Future Value). The parameter $\alpha$ decides which voice has more weight in the final decision).*

* **3.1.3 Action Selection (C)**
    * **Purpose:** The final selection is not deterministic, but probabilistic, to allow for exploration. The Softmax function is used.

    $P(C=C_{k}|...) = \frac{exp(\beta \cdot U(C_{k}, ...))}{\sum_{j=1}^{L} exp(\beta \cdot U(C_{j}, ...))}$ [Eq. 4.7]

    * **Component Breakdown:**
        * $\beta$: Inverse temperature parameter. Controls the exploration/exploitation balance. A high $\beta$ means the agent will almost always choose the action with the maximum utility (exploitation). A low $\beta$ makes the probabilities flatter (exploration).
    * Finally, a reactive action $C_{reactive}$ is chosen by sampling from this probability distribution.

* **Sub-step 3.2: Deliberative Mode and Advanced Cognition**
    * **Psychological Interpretation:**
    When the reactive flow is insufficient, the agent's Executive Control intensifies the deliberative processing stream. This mode is analogous to "System 2" thinking (Kahneman, 2011): it is slower, effortful, and conscious. The model posits that this process involves a parallel dual-pathway search: the system simultaneously explores a solution based on logical-formal coherence and another based on affective well-being (UESS). The final decision emerges from the arbitration between these two candidate conclusions.
    * **High-Level Conceptual Algorithm (RunDeliberativeProcess):** This function orchestrates the entire deliberation process.
    ```python
    function RunDeliberativeProcess(start_state, goal_description, initial_concentration):
        # 1. Initiate the two searches in parallel (or sequentially)
        # Search guided by logic and formal coherence
        path_logical = HeuristicSearch(start_state, strategy="logical", goal=goal_description, concentration=initial_concentration)
        # Search guided by affect and well-being (UESS)
        path_affective = HeuristicSearch(start_state, strategy="affective", goal=goal_description, concentration=initial_concentration)
    
        # 2. Extract candidate actions and their predicted states
        C_logical, S_logical_predicted = GetResultsFromPath(path_logical)
        C_affective, S_affective_predicted = GetResultsFromPath(path_affective)
    
        # 3. Make the Meta-Decision with the Meta-Utility Equation
        U_final_logical = CalculateMetaUtility(C_logical, S_logical_predicted, is_valid=True)
        U_final_affective = CalculateMetaUtility(C_affective, S_affective_predicted, is_valid=False)
    
        # 4. Select the final action based on the meta-utility
        final_action = SelectActionSoftmax([C_logical, C_affective], [U_final_logical, U_final_affective])
        return final_action
    ```
    * **Sub-step 3.2.1: Generic Heuristic Search:** The search algorithm, inspired by classical AI problem-solving methods (Newell & Simon, 1972), is generalized to accept different strategies.
    ```python
    function HeuristicSearch(start_state, strategy, goal, concentration):
        # Logic for Frontier (PriorityQueue) and Explored (set) is the same.
        # ...
        while not frontier.is_empty():
            # ...
            # The success condition NOW depends on the strategy
            if IsGoal(current_node.state, goal, strategy):
                return Success(current_node.path)
    
            # The generation of actions NOW depends on the strategy
            possible_actions = GetPossibleInternalActions(current_node, strategy, concentration)
            for action in possible_actions:
                # ... simulate and add to the frontier, using the strategy's heuristic
                heuristic_value = CalculateHeuristic(next_state, strategy)
                frontier.push(..., priority=heuristic_value)
        return Failure()
    ```
    * **Sub-step 3.2.2: Meta-Decision and Selection of Deliberate Action**
        * **Purpose:** To formalize the Executive Control's arbitration process between the conclusions of the logical and affective pathways.
        * **Deliberative Meta-Utility Formula:**
        $U_{final}(C_{cand}) = (1-\kappa) \cdot UESS(S'_{cand}) + \kappa \cdot ValidityFormal(C_{cand})$ [Eq. 4.7b]
        * **Component Breakdown:**
            * $C_{cand}$: The candidate action to be evaluated (either $C_{logical}$ or $C_{affective}$).
            * $S'_{cand}$: The predicted future state if that action is taken.
            * $UESS(S'_{cand})$: The score from the affective pathway.
            * $ValidityFormal(C_{cand})$: The score from the logical pathway.
            * $\kappa$ (kappa): A parameter of the agent in the range [0, 1], representing its "rationality index."
        * *(Psychological Interpretation: This equation is the formalization of the internal conflict between "the head and the heart," allowing for the modeling of everything from rational decision to self-deception).*

**4.2.4 Stage 4: Execution, Interaction, and Feedback ($C \rightarrow R_{ext}, S'$)**

**Psychological Interpretation of the Stage:** This is the stage of action and confrontation with reality. Here, the purely internal process of deliberation and decision translates into an observable behavior that interacts with the world. It is the moment when our intentions materialize and the environment "responds." This stage is the indispensable bridge that connects the mind with the world and closes the perception-action loop, a central concept in theories of situated and enactive cognition.

**Formal and Functional Breakdown:**
Although this stage does not introduce new state calculation equations, it is fundamental to the cycle's dynamics, as it formalizes the transition from the agent's internal state to a new interaction with the environment.

* **Sub-step 4.1: Execution of the Action (C):**
The action C selected in Stage 3 is translated into a series of commands for the agent's effectors, causing a transition in the state of the world from $W_{t}$ to $W_{t+1}$.
* **Sub-step 4.2: Reception of the New Sensory Flow ($E'$):**
As a result of the change in the world's state, the agent is exposed to a new set of stimuli, which are formalized as a new Modular Stimulus, $E'=\{E'_{mod}\}$. This $E'$ is the sensory input that will initiate the next cognitive cycle.
* **Sub-step 4.3: Generation of Feedback for Learning:**
From this new perception $E'$, the system generates two types of feedback that will be crucial for Stage 5:
    * **External Feedback ($R_{ext}$):**
This is a scalar value representing a salient and explicitly recognized consequence from the environment. Psychologically, it corresponds to the rewards or punishments that are the cornerstone of reinforcement learning (Sutton & Barto, 2018).
    * **Internal Feedback (New State of Signification, $S'$):**
This is the richest, densest, and most continuous feedback. To generate it, the agent processes the new stimulus $E'$ through Stages 1 and 2, generating a new Global Signification state, $S'$. This new vector $S'$ represents the agent's subjective "feeling" after the action. It acts as an internal feedback signal, in line with appraisal theories of emotion, where the affective state is the result of a continuous evaluation of the situation in relation to the agent's well-being (Lazarus, 1991; Scherer, 2001).

**4.2.5 Stage 5: Learning and Adaptation ($\Delta P_{i}, \Delta A_{ij}$)**

**Psychological Interpretation of the Stage:** This is the stage of plasticity, introspection, and growth. After acting and experiencing the consequences, the mind does not simply move on to the next task but reconfigures itself. This process, which we here call adaptive learning ($\Delta$), is analogous to brain neuroplasticity. It is based on "surprise" or prediction error, a central principle in modern learning theories (Rescorla & Wagner, 1972; Sutton & Barto, 2018). The difference between what the agent expected to happen and what actually happened is the most fundamental teacher, driving adjustments in our perceptions, our emotional valuations, our habits, and our beliefs.

* **Sub-step 5.1: Calculation of Error Signals ($\delta$)**
The first step of learning is to quantify the "surprise" of the experience at multiple levels.
    * **Intrinsic Reward ($R_{intrinsic}$)**
        * **Purpose:** To measure the agent's internal motivational progress, regardless of external rewards.
        
        $R_{intrinsic} = \eta_{Rint} \cdot (UESS(S') - UESS(S))$ [Eq. 4.19]
        
        * **Component Breakdown:**
            * $\eta_{Rint}$: Parameter that scales the sensitivity to internal reward.
            * $(UESS(S') - UESS(S))$: The change in the agent's fundamental well-being.
            * $R_{intrinsic}$: The reward (positive) or punishment (negative) that the agent gives itself for having improved or worsened its situation in terms of its vital goals.
    * **Affective Error ($\delta_{S}$)**
        * **Purpose:** To measure the discrepancy between the expected and the actual emotional state. It is the signal for affective re-evaluation.

        $\delta_{S} = S' - S$ [Eq. 4.8]

        * **Component Breakdown:**
            * $S'$: The Global Signification vector the agent experienced *after* the action.
            * $S$: The Global Signification vector the agent had *before* the action.
            * $\delta_{S} \in \mathcal{S}$: The resulting affective error vector.
    * **Value Error ($\delta_{R}$)**
        * **Purpose:** To evaluate if the action was "good" or "bad" in a broader sense, including the perspective of life goals.

        $\delta_{R} = (R_{external} + R_{intrinsic}) - U(C, S, Goals)$ [Eq. 4.9]

        * **Component Breakdown:**
            * $R_{external}$: Tangible reward or punishment received from the environment.
            * $U(C, S, Goals)$: The Utility that was estimated for action C before executing it.
            * $\delta_{R}$: Value prediction error.
    * **Perceptual Prediction Error (Perceptemic Dissonance) ($\delta_{P}$)**
        * **Purpose:** To measure the discrepancy between the expected and the actual sensory perception, identifying the modular source of the surprise.

        $\delta_{P,mod} = ||E'_{real,mod} - \vec{p}'_{pred,k,mod}||_{2}$ [Eq. 4.21]

        * **Component Breakdown:**
            * $E'_{real,mod}$: The vector of the stimulus actually perceived in modality *mod* after the action.
            * $\vec{p}'_{pred,k,mod}$: The expected prototype vector for that modality.
            * $\delta_{P,mod}$: A scalar representing the magnitude of the "surprise" in that modality.

* **Sub-step 5.2: Application of Learning Rules ($\Delta$)**
    **Psychological Interpretation:** Once the system has quantified its "surprise" through the error signals, the reconfiguration process begins. This is not a generic update, but a set of specific and targeted learning rules that modify the different aspects of memory. Each rule has a clear psychological function, modeling how experience refines our perception, our feelings, our habits, and our beliefs. Learning is applied to the Perceptemes that were active during the experience ($a_{final,i} > \theta_{learn}$).

    * **Modular Significance Adjustment (guided by Perceptemic Dissonance):**
        * **Purpose:** To re-evaluate the "emotional color" of a memory's components, assigning the change to the source of the surprise.
        * **Step 1: Calculate Credit Assignment Weights.** Weights are calculated to distribute the global affective error $\delta_{S}$ to the module that caused the perceptual surprise.
        
        $W''_{learn,mod} = \frac{\delta_{P,mod}}{\sum_{m' \in \mathcal{M}} \delta_{P,m'} + \epsilon}$ [Eq. 4.22]

        * $W''_{learn,mod}$: A normalized weight representing the "culpability" of each sensory module to the total perceptual surprise. It allows for precise credit assignment.
        * **Step 2: Update Modular Significance.**
        
        $\vec{s}_{i,mod} \leftarrow \vec{s}_{i,mod} + \eta_{s} \cdot a_{final,i} \cdot W''_{learn,mod} \cdot \delta_{S}$ [Eq. 4.10c]

        * $\eta_{s}$: Affective learning rate.
        * *(Psychological Interpretation: If a meal ($P_{i}$) generated unexpected discomfort ($\delta_{S}$ negative) and the perceptual dissonance was mainly in the smell ($\delta_{P,olfactory}$ high), then the affective valuation of that meal's smell ($\vec{s}_{i,olfactory}$) will become more negative. It's a precise and directed affective learning).*

    * **Modular Prototype Adjustment:**
        * **Purpose:** To update our "mental images" to more closely resemble the reality we experience.
        
        $\vec{p}_{i,mod} \leftarrow \vec{p}_{i,mod} + \eta_{p} \cdot a_{final,i} \cdot (E_{mod} - \vec{p}_{i,mod})$ [Eq. 4.11b]
        
        * **Exhaustive Breakdown:**
            * $\eta_{p}$: The perceptual learning rate. Represents the plasticity of our sensory memories. A high value means that memories adapt quickly to new perceptions.
            * $(E_{mod} - \vec{p}_{i,mod})$: The perceptual error vector. This vector "pulls" the stored prototype to move slightly in the direction of the new experience.

    * **Action Value Adjustment (Habits):**
        * **Purpose:** To reinforce or weaken the tendencies to act in a certain way in a given context.
        
        $V(C|P_{i}) \leftarrow V(C|P_{i}) + \eta_{C} \cdot a_{final,i} \cdot \delta_{R}$ [Eq. 4.12]
        
        * **Exhaustive Breakdown:**
            * $\eta_{C}$: The learning rate for action values (habits). Represents how quickly we form or break habits.
            * $\delta_{R}$: The total value error. It is the reinforcement signal. If it is positive, the action was better than expected and the habit is reinforced. If it is negative, it was worse than expected and the habit is weakened.
        * *(Psychological Interpretation: If an action in a context ($P_{i}$) was better than expected ($\delta_{R} > 0$), our tendency to repeat it in that context increases. It is the formalization of reinforcement learning).*

    * **Motivated Weight Adjustment (Memory Strength):**
        * **Purpose:** To modulate the accessibility of memories, strengthening those that are important and letting irrelevant ones fade over time.
        
        $w_{i} \leftarrow max(\epsilon_{w}, w_{i} + (\eta_{w_{use}} + \eta_{w_{uess}} \cdot |UESS(P_{i})|) \cdot a_{final,i} - \eta_{w_{decay}} \cdot w_{i})$ [Eq. 4.13b]
        
        * **Component Breakdown:**
            * $(\eta_{w_{use}} + \eta_{w_{uess}} \cdot |UESS(P_{i})|) \cdot a_{final,i}$: This is the reinforcement term. A memory is strengthened simply by being used (controlled by $\eta_{w_{use}}$), but it is reinforced much more if it is motivationally relevant (high $|UESS(P_{i})|$), controlled by $\eta_{w_{uess}}$.
            * $-\eta_{w_{decay}} \cdot w_{i}$: This is the decay term. It models passive forgetting, where non-activated memories gradually lose their strength.
            * $max(\epsilon_{w}, ...)$: Ensures that the weight never falls below a minimum value $\epsilon_{w}$.
        * *(Psychological Interpretation: Memories are strengthened with use and, especially, if they are emotionally significant, while they fade with time).*

    * **Modular Association Adjustment:**
        * **Purpose:** To create and reinforce the connections that form the fabric of our knowledge, based on co-occurrence and similarity, a fundamental principle of connectionism (Hebb, 1949; Rumelhart, McClelland, & the PDP Research Group, 1986).
        
        $\Delta A_{ij} = \eta_{A}a_{fi}a_{fj} + \eta_{simP}\sum W''_{mod}f(sim(\vec{p}_{im},\vec{p}_{jm})) + \eta_{simS}\sum W'''_{mod}g(sim(\vec{s}_{im},\vec{s}_{jm})) - \eta_{decayA}A_{ij}$ [Eq. 4.14d]
        
        * **Component Breakdown:**
            * $\eta_{A}a_{fi}a_{fj}$: The Hebbian term. Reinforces the connection if the two Perceptemes are activated together.
            * $\eta_{simP}\Sigma...$: The perceptual similarity term. Reinforces the connection if the perceptual prototypes are similar.
            * $\eta_{simS}\Sigma...$: The affective similarity term. Reinforces the connection if the significances are similar, the basis of "emotional resonance."
            * $-\eta_{decayA}A_{ij}$: The decay term that weakens connections that are not used.

    * **Vicarious Learning:**
        * **Purpose:** To learn from the experiences of others, a central concept of social learning theory (Bandura, 1977).
        
        $\Delta V(C_{own}|P_{i}) = \lambda_{vicarious} \cdot \eta'_{V} \cdot a_{obs,i} \cdot \delta_{R,vicarious}$ [Eq. 4.16]
        
        * **Component Breakdown:**
            * $\lambda_{vicarious}$: The reality factor ($\in [0,1]$). It attenuates the impact of observed learning.
            * $\eta'_{V}$: The effective vicarious learning rate, modulated by the significance of the observed agent.
            * $a_{obs,i}$: The activation level of Percepteme $P_{i}$ in the observer's mind.
            * $\delta_{R,vicarious}$: The vicarious value error [Eq. 4.15], which is the observer's "surprise."

    * **Learning of Internal and Higher-Order Models**
        * **Psychological Interpretation:** Besides learning about the external world, a sophisticated mind learns about itself and the regularities of its own operation. This section details the meta-learning mechanisms that allow the agent to refine its internal models. It is the process that allows the agent to go from being a simple actor in the world to a strategist and an observer of its own mind.
        * **Learning of the Predictive Model ($M_{pred}$):**
            * **Fundamental Principle:** In the PM's architecture, the ability to predict is an emergent property of the associative network (A). Therefore, the "learning" of $M_{pred}$ is, in fact, the continuous learning of the associative connections [Eq. 4.14d] that represent sequences of events.
        * **Learning of the Meta-State Value Function ($V_{UESS}$):**
            * **Fundamental Principle:** The function $V_{UESS}(S)$ learns the long-term strategic value of being in an affective-cognitive state S through Temporal Difference Learning (TD-Learning), a cornerstone of reinforcement learning (Sutton & Barto, 2018).
            * **Algorithmic Mechanism:** After each transition $S \rightarrow S'$, the weights of the function approximator $V_{UESS}$ (e.g., an MLP neural network) are updated to minimize the value prediction error ($\delta_{V_{UESS}}$). *(Psychological Interpretation: This is learning "strategic wisdom." It is the mechanism that allows us to value effort and sacrifice).*
        * **Learning of $P_{meta-emotion}$ (Affective Clustering):**
            * **Fundamental Principle:** Models the development of emotional intelligence. Through experience, we learn to recognize and categorize our own complex affective patterns.
            * **Algorithmic Mechanism:**
                1. **Data Collection:** The system maintains a history of the most significant S states ($S_{history}$).
                2. **Clustering:** Periodically, it applies a clustering algorithm (e.g., DBSCAN) to $S_{history}$ to identify recurring "emotional climates."
                3. **Formation of $P_{meta-emotion}$:** For each significant cluster, a new $P_{meta-emotion,k}$ is created, whose prototype ($\vec{p}_{meta,k,int}$) is the cluster's centroid.
        * **Learning of $P_{rule}$ (Sequence Mining):**
            * **Fundamental Principle:** Models how we learn the rules of the world (from grammar to social norms) by induction.
            * **Algorithmic Mechanism:**
                1. **Collection and Categorization:** The system stores traces of activation sequences and, in parallel, learns to categorize them through contextual clustering.
                2. **Pattern Mining:** A sequence mining algorithm analyzes the traces of categories to find frequent and reliable patterns.
                3. **Formation of $P_{rule}$:** When a pattern exceeds a set of statistical thresholds, the system abstracts this regularity and creates a new $P_{rule}$.
    * **Structural Plasticity (Creation and Forgetting of Perceptemes)**
        * **Psychological Interpretation:** A truly adaptive mind not only refines its existing knowledge but also alters the very structure of its memory. Structural plasticity models two fundamental processes: the ability to learn something completely new and the ability to forget what is no longer relevant.
        * **Creation of New Perceptemes (Novelty Learning):**
            * **Fundamental Principle:** Models how we form memories for unique experiences or learn concepts that do not fit into our existing categories, the basis of episodic memory (Tulving, 1972).
            * **Algorithmic Mechanism:**
                1. **Novelty Detection:** If the global similarity of the current stimulus with the best-matching Percepteme does not reach a novelty threshold ($\theta_{novelty}$).
                2. **Creation Process:** A new "zero" Percepteme ($P_{new}$) is created with its prototypes and significances initialized from the current stimulus and state, but with few connections, waiting to be integrated into the network through future associations.
        * **Elimination of Perceptemes (Structural Forgetting by Disuse):**
            * **Fundamental Principle:** Models forgetting as an adaptive "cleaning" mechanism.
            * **Algorithmic Mechanism:**
                1. **Weight Decay:** The weight ($w_{i}$) of unused Perceptemes gradually decays.
                2. **Pruning Condition:** If the weight of a Percepteme falls below a forgetting threshold ($\theta_{forget}$), the system "prunes" it, eliminating the node and its connections.

---
**5. Simulation Example: "The Doll Conflict" (Technical Analysis)**

*(This section illustrates the integrated functioning of the Percepteme Cycle through a narrative example. The goal is to show how the formal mechanisms described in Section 4 combine to produce complex and psychologically plausible behavior).*

**5.1 Scenario and Initial Setup**

* **Agent:** Ana, a 7-year-old girl. Her UPE motivational system is oriented towards security, play, affective connection, and possession of valuable objects. Her UNE is oriented to avoid pain, loss, and social conflict.
* **Context:** Ana is in her room playing quietly with her new favorite doll. Her cousin, Leo (8 years old), with whom she has had previous disputes over toys, enters the room.
* **Initial State of Ana's X Network:**
For this simulation, we will focus on a subset of key Perceptemes that we assume exist in Ana's network and are relevant to the situation.

    * **$P_{1}$: Percepteme of "Leo" ($P_{leo}$)**
        * **Description:** Represents the general concept Ana has of her cousin Leo, formed from past interactions, many of them conflicting.
        * **Prototypes $P_{1}$:** Contains a strong visual prototype of Leo's face ($\vec{p}_{1,vis}$) and an auditory prototype of his often demanding tone of voice ($\vec{p}_{1,aud}$).
        * **Significances $S_{1}$:** Its modular significances reflect ambivalence. The visual may be neutral-negative ($\vec{s}_{1,vis}$), but the auditory is clearly negative ($\vec{s}_{1,aud}$ with low Valence and Control).
        * **$UESS(P_{1})$:** Moderately negative (e.g., -0.6).
        * **Weight ($w_{1}$):** High (e.g., 0.9).
        * **Tendencies $C_{1}$:** High value for defensive actions like "ignore" or "protect my things."

    * **$P_{2}$: Percepteme of "My New Doll" ($P_{doll}$)**
        * **Description:** Represents her current favorite toy.
        * **Prototypes $P_{2}$:** Very detailed prototypes in the visual ($\vec{p}_{2,vis}$) and tactile ($\vec{p}_{2,tac}$) modules.
        * **Significances $S_{2}$:** All its modules have a strongly positive significance.
        * **$UESS(P_{2})$:** Very high and positive (e.g., +0.8).
        * **Weight ($w_{2}$):** High (e.g., 0.8).
        * **Tendencies $C_{2}$:** High value for actions like "hug," "care for," "play."

    * **$P_{3}$: Percepteme of "Toy Conflict" ($P_{conflict}$)**
        * **Description:** A generalized episodic memory of past situations where she has had to dispute a toy.
        * **Prototypes $P_{3}$:** Strong prototypes in interoceptive ($\vec{p}_{3,int}$) and proprioceptive ($\vec{p}_{3,pro}$) modules.
        * **Significances $S_{3}$:** Strongly negative modular significances in all aspects.
        * **$UESS(P_{3})$:** Very high and negative (e.g., -0.9).
        * **Weight ($w_{3}$):** Very high (e.g., 0.95).
        * **Tendencies $C_{3}$:** Very high value for the action "protect/don't let go."

* **Associations (A):** There is a strong learned bidirectional associative connection between $P_{leo}$ and $P_{conflict}$ ($A_{1,3}$ and $A_{3,1}$ are high).

**5.2 Cycle Trace: "I want that doll!"**

*(Next, a complete cycle of the model is traced, from perception to learning, following Ana's experience. This version illustrates the constant interaction between the reactive-affective flow and the deliberative-logical flow).*

* **Scene 1: Quiet Play**
    * **Narrative:** Ana plays happily. Her cycle operates in equilibrium. The Modular Stimulus E is dominated by the prototypes of her doll, activating mainly $P_{doll}$.
    * **Internal Analysis:** The resulting Signification state S has a high positive Valence and low Arousal (calm, UPE well-being). The "intensity of need" is practically nil. Therefore, although the deliberative flow is latent, its "volume" is minimal. The decision to "continue playing" is made by the reactive system smoothly and efficiently.

* **Scene 2: The Disturbing Stimulus and Interpretation**
    * **Narrative:** Leo enters. Her expression changes and her play stops.
    * **Internal Analysis:** Leo's presence triggers the massive activation of $P_{leo}$, which in turn evokes $P_{conflict}$ by association. The emergent state S becomes negative and of high arousal (anxiety). This drastic change creates an intense "need" to resolve the uncertainty. In response, Ana's Executive Control increases the intensity of the deliberative flow. Her mind not only "feels" fear but begins to actively simulate in the background: "What does he want? Is he coming for my doll?".

* **Scene 3: The Conflict and the Dual-Pathway Decision**
    * **Narrative:** Leo says, "I want that doll!". The threat is explicit.
    * **Internal Analysis:** The auditory stimulus maximizes the activation of $P_{conflict}$. The state S is of maximum alarm (high UNE). The Executive Control orchestrates a parallel dual-pathway search:
        1.  **The Affective Pathway:** Guided by the UESS, it simulates the immense pain of losing the doll ($P_{doll}$ is a huge UPE). The conclusion of this pathway is a visceral and protective response: the action $C_{affective}$ is "protect and shout NO!".
        2.  **The Logical (Social) Pathway:** In parallel, the system activates learned social rules, such as $P_{rule\_"sharing\_is\_good"}$. The simulation of this pathway could lead to the conclusion "I should consider sharing," which would be the action $C_{logical}$.
    * **Meta-Decision:** Ana experiences an internal conflict. Her Executive Control must arbitrate between the two conclusions. The Deliberative Meta-Utility ($U_{final}$) is calculated [Eq. 4.7b]. The enormous negative UESS predicted for the loss of the doll makes the utility of the affective pathway overwhelmingly greater. The selected action is $C$ = "protect the doll."

* **Scene 4: Consequence and Adaptive Learning**
    * **Narrative:** Ana shouts, "It's mine!". The mother intervenes, resolving the conflict in her favor.
    * **Internal Analysis:** The outcome is a strongly positive feedback (high $R_{ext}$ and $R_{intrinsic}$). The value error $\delta_{R}$ is massively positive. The learning ($\Delta$) is profound:
        * **First-Order Learning:** The value of the "protect and vocalize" strategy ($V(C_{protect}|P_{conflict})$) is strongly reinforced.
        * **Second-Order Learning (Meta-learning):** The system learns that, in this context, the strategy of giving more weight to the conclusion of the affective pathway was successful. This could subtly recalibrate the parameter $\kappa$ (rationality index) for future similar interactions.

---
**6. Interpersonal Communication as Perceptemic Matching (MAS-MP Framework)**

*(This section details how the architecture of the Percepteme Model naturally extends to explain communication and social interaction. It introduces the concept of "Perceptemic Matching" as the fundamental process underlying mutual understanding).*

**6.1 Foundation: From the Individual Agent to the Multi-Agent System (MAS-MP)**

So far, we have detailed the architecture and dynamics of an individual mind. However, human intelligence is inseparable from its social nature. To address this domain, the Percepteme Model is extended to a Multi-Agent System (MAS-MP). The fundamental premise is that no new cognitive mechanisms are needed to explain social interaction; instead, complex social phenomena, such as communication, the formation of norms, and culture, emerge from the dynamic interaction between multiple agents, each of whom operates according to the principles of the Percepteme Cycle. The interaction between two or more PM agents becomes a coupled system, where the action ($C_{A}$) of an agent A becomes part of the stimulus ($E_{B}$) for an agent B. The response of B ($C_{B}$) becomes, in turn, a stimulus for A ($E_{A}$), creating a continuous feedback loop.

The fundamental purpose of communication in this framework is not the simple transmission of information, but a process of **Perceptemic Matching**: an attempt for the signification state ($S_{B}$) generated in B from A's message to be as similar as possible to A's original signification state ($S_{A}$). The success or failure of this process, measured through prediction errors and intrinsic rewards, drives social learning and adaptation.

**6.2 The Basic Communicative Process in MAS-MP**

To illustrate the dynamics, let's consider a fundamental exchange between two agents, A (the sender) and B (the receiver). The process unfolds in a feedback loop that intertwines their individual cognitive cycles, a central concept in cybernetics and communication theory (Wiener, 1948).

1.  **Communicative Intention (Agent A's Internal Cycle):**
    * The process in A begins with an internal state $S_{A}$ and a UPE goal. In Stage 3, it evaluates its communicative actions and selects the one that maximizes Utility (U).
2.  **Execution and Perception ($A \rightarrow B$):**
    * A executes the action $C_{A}$, which manifests in the shared environment as a Modular Stimulus ($E_{B}$) for B.
3.  **Subjective Interpretation (Agent B's Internal Cycle):**
    * B processes $E_{B}$ through its own unique network of Perceptemes $X_{B}$. A Global Signification $S_{B}$ emerges, which is B's subjective interpretation of A's message.
4.  **Response (Agent B's Internal Cycle):**
    * B, in its state $S_{B}$, selects a response action $C_{B}$ based on its own utility calculation.
5.  **Feedback and Learning ($B \rightarrow A$):**
    * B's action, $C_{B}$, becomes a new stimulus $E_{A}$ for A, closing the loop. A processes this feedback, calculates prediction errors ($\delta$), and applies learning ($\Delta$), modifying its network.

This iterative loop is the fundamental engine of communication and social adaptation in the MAS-MP framework.

**6.3 Perceptemic Matching as an Emergent Process**

The fundamental purpose of communication, in the PM framework, is not a simple transfer of data, but a much deeper and more complex process: **Perceptemic Matching**. This concept is defined as the degree of similarity or alignment between the Global Signification states of the sender ($S_{A}$) and the receiver ($S_{B}$) with respect to the topic of communication. Successful mutual understanding occurs when the communicative action of A ($C_{A}$) manages to evoke in B an internal state ($S_{B}$) that is functionally equivalent or very similar to A's original state.

It is crucial to understand that this matching is not guaranteed; it is an emergent and dynamic property of the interaction. It is not something that is "sent," but something that is "co-constructed" and negotiated through the communicative loop. The success or failure of this process depends on several key factors, all modelable within the architecture:

1.  **Similarity of Experience Networks ($X_{A}$ vs. $X_{B}$):** The more the agents' memory networks resemble each other—due to shared experiences, a common culture, an identical language, or a close relationship—the more likely it is that the same stimulus (E) will activate similar Perceptemes and associations in both, facilitating the alignment of their S states.
2.  **Clarity of the Communicative Action ($C_{A}$):** Ambiguous, vague, or contradictory communicative actions (e.g., words that do not match non-verbal language) are more difficult to interpret, which increases the probability that $S_{B}$ will diverge from $S_{A}$.
3.  **Receiver's State and Attentional Focus:** The receiver's internal state ($S_{B,initial}$) before the communication acts as a "filter." If B is already in a state of anger or distraction, their interpretation of A's message will be strongly biased by that pre-existing state.
4.  **Motivation for Coordination:** The matching process is more successful when both agents share a UPE goal of "connecting" or "coordinating." This motivation drives the sender to be clearer and the receiver to be more charitable in their interpretation, and both to invest the necessary cognitive effort to repair misunderstandings.

The key mechanism for achieving long-term matching is adaptive learning ($\Delta$). Through repeated interactions, the constant feedback on the success or failure of communication allows agents to refine their internal models. Agent A learns which communicative actions are most effective at evoking the desired state in B, while B refines its model of agent A ($P_{agent\_A}$), learning to better interpret their intentions and communication patterns. Over time, this mutual learning can lead to a convergence of their relevant representations, making communication increasingly fluid and efficient.

**6.4 Implications**

The conceptualization of communication as a process of Perceptemic Matching has profound implications.

* **Joint Construction of Meaning:** It formally demonstrates that meaning is not a static property but a phenomenon that is dynamically negotiated and co-constructed in interaction.
* **Analysis of Misunderstandings:** It offers a precise vocabulary for diagnosing the sources of communication failures (differences in X, $S_{initial}$, or UESS).
* **Modeling Persuasion and Influence:** Persuasion is modeled as the strategic act of activating Perceptemes with high UPE value in the receiver's network and associating them with a new idea.
* **Foundations for Computational Empathy and Theory of Mind:** Empathy can be formalized. Cognitive empathy, analogous to "Theory of Mind" (Baron-Cohen, 1995), would be the ability of A to use its $P_{agent\_B}$ to simulate in its Deliberative Mode the likely activation chain that a situation would generate in B. Affective empathy would be the degree to which the resulting state of that simulation ($S'_{sim,B}$) influences A's own state ($S_{A}$).
* **Relationship Dynamics:** The model allows for the simulation of the evolution of long-term relationships, where the history of successful or failed interactions continuously updates the significance of the Percepteme representing the other.

---
**7. Notes on Computational Implementation**

*(This section discusses practical considerations for translating the formal architecture of the PM into functional software. It does not present complete code but a guide on the structure and challenges of a possible reference implementation).*

**7.1 Reference to the Python Module**

To make the formal specification concrete, reference is made to a conceptual implementation module in Python named `percepteme_model_v7.2_conceptual.py`. This module is not intended to be an optimized production library, but a "scaffold" or "blueprint in code" that translates the theoretical architecture into Python classes and functions. Its purpose is to serve as a clear guide for developers and researchers who wish to implement and experiment with the model.

The structure of this hypothetical module would be based on two main classes:

1.  **`class Percepteme:`**
    * Represents a single node $P_{i}$ in the network.
    * **Attributes:** Its attributes would correspond directly to the components defined in Section 4.1.
2.  **`class ExperienceNetwork:`**
    * Represents the complete network X and manages the dynamics of the cycle.
    * **Main Methods:** It would implement the stages of the cycle.

This module would serve as the reference implementation for validating and experimenting with the dynamics of the PM.

**7.2 Implementation Status**

It is fundamental to clarify the current state of the Percepteme Model's implementation. The entirety of the architecture described in this document is a detailed conceptual and algorithmic specification, not an already functional and optimized software library. It constitutes a complete engineering blueprint ready to be implemented, but the implementation itself is a substantial research and development project.

The status can be broken down as follows:

* **Components with Directly Implementable Algorithms:** The basic Reactive Cycle (Stages 1-5) is defined with equations that can be translated into code relatively directly.
* **Components with Advanced Algorithmic Proposals (Implementation Challenges):** The implementation of higher-order components (the $V_{UESS}$ function, the dual-pathway Deliberative Mode, vicarious learning, and meta-learning) is more complex and constitutes a rich area for future research and development.

In summary, the PM has moved beyond being a mere conceptual theory. It is now a detailed algorithmic design, but the transition from this design to robust, scalable, and validated software is the main future work.

**7.3 Considerations**

The implementation of the Percepteme Model presents a series of practical considerations and challenges.

* **Profound Complexity:** The model's architecture is massively complex (structurally, computationally, and parametrically), which poses challenges for large-scale simulations and requires extensive systematic experimentation for calibration.
* **Empirical Validation:** Validating the model's internal states against neural or psychological correlates is a demanding task that requires interdisciplinary experimental designs.
* **Long-Term Learning Stability:** The interconnection of multiple learning loops introduces the risk of instability, requiring rigorous mathematical analysis to ensure long-term convergence.
* **Biological Abstraction:** The PM is a functional model, not biologically literal. Its goal is functional plausibility, not detailed neural emulation.
* **The "Hard Problem" of Consciousness:** The model formalizes the functional correlates of consciousness but does not claim to solve the "hard problem" of why we have a subjective experience (qualia).

---
**8. Discussion**

*(This section analyzes the value and positioning of the Percepteme Model in the current scientific and technological landscape, discussing its contributions, comparing it with other approaches, and acknowledging its limitations and future directions).*

**8.1 Formal and Computational Contributions**

The Percepteme Model's main contributions are: its **Holistic and Integrated Architecture** that unifies cognition and affect; its **Granular Representation of Experience** that captures affective ambivalence; its **Intrinsic Motivation Mechanism (UPE/UNE)** that allows for autonomous, value-driven agents; its conception of **Prediction as an Emergent Process** from the associative network; its **Learning Driven by Perceptemic Dissonance** for precise credit assignment; its **Detailed Model of Higher-Order Cognition** as learned skills; and its **Complete Structural Plasticity** that defines a full lifecycle for memory.

**8.2 Technical Comparison with Existing Models**

* **vs. Classical Cognitive Architectures (e.g., ACT-R, SOAR):** The PM differs by placing affect and motivation at the core of the system, rather than as secondary modules.
* **vs. Deep Neural Networks (Deep Learning):** The PM proposes a structured architecture where knowledge is grounded in multisensory and affectively charged experiences, unlike the statistical correlation learning of most NNs.
* **vs. Deep Reinforcement Learning (Deep RL):** The PM solves the sparse reward problem by generating a dense, continuous intrinsic reward signal based on its UPE/UNE value scale.
* **vs. Free Energy Principle / Predictive Brain (FEP):** The PM can be seen as a higher-level functional architecture that specifies psychologically plausible components and algorithms that could implement the first-principle ideas of FEP.

**8.3 Limitations and Computational/Formal Challenges**

The primary challenges are its **Profound Complexity** (structural, computational, parametric), the difficulty of **Empirical Validation** of its internal states, ensuring **Long-Term Learning Stability**, its **Biological Abstraction**, and the fact that it does not address the **"Hard Problem" of Consciousness**.

**8.4 Future Directions for Formal/Computational Research**

Future work should focus on: **Algorithm Implementation and Validation** in software; **Formal Analysis of Stability and Convergence** of its learning dynamics; **Optimization and Scalability** for large-scale simulations; **Automatic Parameter Calibration** using meta-learning techniques; **Integration with Deep Learning Models** for perceptual front-ends; and the **Development of Rich and Social Simulation Environments**.

**8.5 Technological and Ethical Implications**

* **Technological Implications:** The PM offers a blueprint for a new generation of AI with **Affective and Social Understanding**, greater **Autonomy and Robustness**, and inherent **Explainability (XAI)**.
* **Ethical Considerations:** The development of such agents raises crucial ethical challenges, including **Value Alignment**, the potential for **Affective Manipulation**, the **Moral Status and Synthetic Suffering** of the agents, ensuring fairness and mitigating **Bias**, and the problem of **Autonomy and Control**.

---
**9. Conclusion**

The Percepteme Model, as detailed in this document, represents a proposal for a unified and computationally specified architecture for an adaptive artificial mind. Its development has been motivated by the need to overcome the fragmentation of current approaches in psychology, neuroscience, and artificial intelligence, proposing a framework where cognition, affect, and motivation are intrinsically interdependent processes.

The architecture is founded on the Percepteme ($P_{i}$) as the unit of experiential memory, whose modular structure ($P_{i}, S_{i}$) allows for a rich and granular representation of perceived and felt reality. The system's dynamics, governed by the Percepteme Cycle, describe a continuous flow of perception, interpretation, prediction, decision, and learning.

While the PM is an advanced conceptual specification and its implementation and empirical validation constitute a significant challenge, it offers a detailed blueprint and a coherent roadmap for future research. By placing affective experience at the core of cognitive processing, the Percepteme Model not only seeks to answer the question of how a general intelligence might work, but also why, for that intelligence, experience "matters." It represents, therefore, a significant step toward a more integrated science of the mind and an artificial intelligence more aligned with the nature of human cognition.

---
**10. Bibliographical References**

*(This list contains the academic works cited in this document that have served as fundamental inspiration or with which the model engages in a significant dialogue).*

* Bandura, A. (1977). *Social learning theory*. Prentice Hall.
* Baron-Cohen, S. (1995). *Mindblindness: An essay on autism and theory of mind*. MIT Press.
* Barrett, L. F. (2017). *How emotions are made: The secret life of the brain*. Houghton Mifflin Harcourt.
* Barsalou, L. W. (1999). Perceptual symbol systems. *Behavioral and brain sciences, 22*(4), 577-660.
* Chalmers, D. J. (1995). Facing up to the problem of consciousness. *Journal of consciousness studies, 2*(3), 200-219.
* Clark, A. (2013). Whatever next? Predictive brains, situated agents, and the future of cognitive science. *Behavioral and brain sciences, 36*(3), 181-204.
* Damasio, A. R. (1994). *Descartes' error: Emotion, reason, and the human brain*. G.P. Putnam's Sons.
* Deci, E. L., & Ryan, R. M. (2000). The "what" and "why" of goal pursuits: Human needs and the self-determination of behavior. *Psychological inquiry, 11*(4), 227-268.
* Felleman, D. J., & Van Essen, D. C. (1991). Distributed hierarchical processing in the primate cerebral cortex. *Cerebral cortex, 1*(1), 1-47.
* Friston, K. (2010). The free-energy principle: a unified brain theory? *Nature reviews neuroscience, 11*(2), 127-138.
* Gray, J. A., & McNaughton, N. (2000). *The neuropsychology of anxiety: An enquiry into the functions of the septo-hippocampal system*. Oxford University Press.
* Hebb, D. O. (1949). *The organization of behavior: A neuropsychological theory*. Wiley.
* Hofstadter, D., & Sander, E. (2013). *Surfaces and essences: Analogy as the fuel and fire of thinking*. Basic Books.
* Kahneman, D. (2011). *Thinking, fast and slow*. Farrar, Straus and Giroux.
* Kahneman, D., & Tversky, A. (1979). Prospect theory: An analysis of decision under risk. *Econometrica, 47*(2), 263–291.
* Lazarus, R. S. (1991). *Emotion and adaptation*. Oxford University Press.
* Leary, M. R., & Baumeister, R. F. (2000). The nature and function of self-esteem: Sociometer theory. In *Advances in experimental social psychology* (Vol. 32, pp. 1-62). Academic Press.
* Newell, A., & Simon, H. A. (1972). *Human problem solving*. Prentice-Hall.
* Rescorla, R. A., & Wagner, A. R. (1972). A theory of Pavlovian conditioning: Variations in the effectiveness of reinforcement and nonreinforcement. In A. H. Black & W. F. Prokasy (Eds.), *Classical conditioning II: Current research and theory* (pp. 64–99). Appleton-Century-Crofts.
* Rumelhart, D. E., McClelland, J. L., & the PDP Research Group. (1986). *Parallel distributed processing: Explorations in the microstructure of cognition*. MIT Press.
* Russell, J. A. (1980). A circumplex model of affect. *Journal of personality and social psychology, 39*(6), 1161.
* Scherer, K. R. (2001). Appraisal considered as a process of multilevel sequential checking. In K. R. Scherer, A. Schorr, & T. Johnstone (Eds.), *Appraisal processes in emotion: Theory, methods, research* (pp. 92–120). Oxford University Press.
* Sutton, R. S., & Barto, A. G. (2018). *Reinforcement learning: An introduction* (2nd ed.). MIT press.
* Tulving, E. (1972). Episodic and semantic memory. In E. Tulving & W. Donaldson (Eds.), *Organization of Memory* (pp. 381–403). Academic Press.
* Wiener, N. (1948). *Cybernetics: Or Control and Communication in the Animal and the Machine*. MIT Press.