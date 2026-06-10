```python
# config.py
# Archivo de Configuración para el Modelo de Perceptemas v7.2 (Final)
# Contiene todos los hiperparámetros del modelo para facilitar su ajuste y calibración.

# --- Parámetros de la Red y Espacios ---
N_MAX_PERCEPTEMAS = 10000 # Tamaño máximo de la red (N)
N_DIM_SIGNIFICANCE = 3    # Dimensiones del espacio de significación S (ej: Valencia, Arousal, Control)
# Un diccionario para definir dimensiones por modalidad perceptual
N_DIM_PERCEPTUAL = {
    'visual': 256,
    'auditory': 128,
    'tactile': 64,
    'olfactory': 32,
    'gustatory': 32,
    'interoceptive': 64,
    'proprioceptive': 64,
    'conceptual': 128, # Para conceptos abstractos
    'linguistic': 128  # Para representaciones de palabras
}
MODALITIES = list(N_DIM_PERCEPTUAL.keys())
EPSILON = 1e-8 # Constante pequeña para evitar divisiones por cero

# --- Parámetros del Ciclo del Perceptema ---
T_PROPAGATION = 3 # Número de pasos de propagación de activación en la Etapa 1

# --- Parámetros de Activación y Atención (Etapa 1) ---
K_SIM_GLOBAL = 1.0    # Factor de escala para la similitud global en la activación base
B_I_ACTIVATION = -0.5 # Sesgo (bias) en la función de activación base

# Parámetros de la fórmula de Atención Intramodal (RawW_att)
B_ATTENTION = 0.1     # Atención base
K_INTENSITY = 0.3     # Ponderación de la intensidad del estímulo (bottom-up)
K_RELEVANCE = 0.4     # Ponderación de la relevancia motivacional |ESFU| (top-down)
K_S_MOD = 0.3         # Ponderación de la saliencia afectiva modular (top-down)
TAU_ATTENTION = 1.5   # Temperatura para la función Softmax que normaliza la atención

# --- Parámetros de Selección de Acción (Etapa 3) ---
ALPHA_BALANCE = 0.5   # Balance entre Valor Inmediato (alfa) y Valor Futuro Meta (1-alfa).
BETA_SOFTMAX = 2.0    # Temperatura inversa para la selección de acción. Valores altos = más determinista.

# --- Parámetros de Aprendizaje (Etapa 5) ---
# Tasas de aprendizaje (eta)
ETA_SIGNIFICANCE = 0.01
ETA_PROTOTYPE = 0.05
ETA_ACTION_VALUE = 0.1
ETA_WEIGHT_USE = 0.01
ETA_WEIGHT_ESFU = 0.05
ETA_WEIGHT_DECAY = 0.001
ETA_ASSOCIATION_HEBB = 0.1
ETA_ASSOCIATION_SIM_P = 0.05
ETA_ASSOCIATION_SIM_S = 0.05
ETA_ASSOCIATION_DECAY = 0.001
LEARN_THRESHOLD_ACTIVATION = 0.1 # Nivel de activación mínimo para que un Perceptema aprenda.

# --- Parámetros de Aprendizaje de Modelos Internos ---
ETA_R_INTRINSIC = 1.0
ETA_V_ESFU = 0.05
GAMMA_DISCOUNT = 0.9

# --- Parámetros de Aprendizaje Vicario ---
ETA_V_BASE = 0.1
K_SIG_VICARIOUS = 0.5
# Factores de realidad para la jerarquía de la experiencia
LAMBDA_REAL = 1.0
LAMBDA_VICARIOUS = 0.5
LAMBDA_SIMULATED = 0.1

# --- Parámetros de Plasticidad Estructural ---
THETA_NOVELTY = 0.4
THETA_FORGET = 0.01

# --- Parámetros del Modo Deliberativo ---
THETA_PROBLEM = -0.6
THETA_UTILITY = 0.2
THETA_SUCCESS_AFFECTIVE = 0.8 # Umbral de ESFU para un "insight" en la vía afectiva
THETA_SUCCESS_LOGICAL = 0.9 # Umbral de activación para una conclusión en la vía lógica
THETA_PRUNING = -0.5
KAPPA_RATIONALITY = 0.5 # Parámetro Kappa para la Meta-Utilidad Deliberativa. 0.5=equilibrado.

# --- Lista de Acciones Posibles ---
ACTIONS = [
    "idle", "observar", "acercarse", "alejarse", "hablar", "proteger_juguetes", "jugar", "abrazar",
    "pedir_ayuda", "llorar", "ignorar"
]
```

```python
# perceptema.py
# Define la estructura de datos fundamental del Modelo de los Perceptemas: la clase Perceptema.

import numpy as np
import time
from typing import Dict, Any

# Importamos las configuraciones para tener acceso a las dimensiones por defecto
import config

class Perceptema:
    """
    Representa una única unidad de memoria experiencial (un Perceptema, P_i).

    Cada Perceptema es una estructura de datos compleja que encapsula los aspectos
    perceptuales, afectivos, asociativos y conductuales de una experiencia,
    concepto o patrón aprendido.
    """

    def __init__(self,
                 p_id: int,
                 prototypes: Dict[str, np.ndarray] = None,
                 significances: Dict[str, np.ndarray] = None,
                 action_values: Dict[str, float] = None,
                 initial_weight: float = config.THETA_FORGET + config.EPSILON):
        """
        Inicializa un objeto Perceptema.

        Args:
            p_id (int): El identificador único para este Perceptema.
            prototypes (Dict[str, np.ndarray], optional): Un diccionario que mapea
                nombres de modalidad (ej: 'visual') a sus vectores prototipo.
                Corresponde a la P mayúscula en el DTM.
            significances (Dict[str, np.ndarray], optional): Un diccionario que mapea
                nombres de modalidad a sus vectores de significación modular.
                Corresponde a la S mayúscula en el DTM.
            action_values (Dict[str, float], optional): Un diccionario que mapea
                nombres de acciones a su valor aprendido V(C|Pi). Corresponde a C_i.
            initial_weight (float, optional): El peso inicial w_i. Se inicializa ligeramente
                                            por encima del umbral de olvido por defecto.
        """
        self.id: int = p_id

        # --- Componentes Modulares ---
        # P_i: Prototipos Perceptuales Modulares
        self.prototypes: Dict[str, np.ndarray] = prototypes if prototypes is not None else {}
        # S_i: Significaciones Intrínsecas Modulares
        self.significances: Dict[str, np.ndarray] = significances if significances is not None else {}

        # --- Componentes Globales ---
        # C_i: Tendencias Conductuales
        self.action_values: Dict[str, float] = action_values if action_values is not None else {}
        # w_i: Peso o accesibilidad de la memoria
        self.weight: float = initial_weight
        # t_i: Timestamp de la última actualización significativa
        self.timestamp: float = time.time()

    def update_timestamp(self) -> None:
        """Actualiza el timestamp a la hora actual."""
        self.timestamp = time.time()

    def get_global_significance(self) -> np.ndarray:
        """
        Calcula la significación global intrínseca (s_i, global) de este Perceptema.
        
        Este método implementa la función Aggregate(S_i) descrita en el DTM.
        Como primera aproximación, se implementa como un promedio simple de todas
        las significaciones modulares. Una versión más avanzada podría usar un
        promedio ponderado por una relevancia aprendida para cada módulo.

        Returns:
            np.ndarray: Un vector en el espacio S que representa el "sentir" general
                        de esta memoria.
        """
        if not self.significances:
            return np.zeros(config.N_DIM_SIGNIFICANCE)

        # Suma todos los vectores de significación modular
        total_significance = np.sum(list(self.significances.values()), axis=0)
        
        # Devuelve el promedio
        num_modalities = len(self.significances)
        return total_significance / num_modalities if num_modalities > 0 else np.zeros(config.N_DIM_SIGNIFICANCE)

    def get_esfu(self, esfu_function: callable) -> float:
        """
        Calcula la puntuación ESFU para este Perceptema usando una función externa.

        Args:
            esfu_function (callable): La función (f_esfu) que toma un vector de 
                                      significación global y devuelve un escalar [-1, 1].

        Returns:
            float: La puntuación ESFU de este Perceptema.
        """
        s_global = self.get_global_significance()
        return esfu_function(s_global)

    def __repr__(self) -> str:
        """Representación formal del objeto, útil para debugging."""
        return (f"Perceptema(id={self.id}, weight={self.weight:.2f}, "
                f"prototypes={list(self.prototypes.keys())}, "
                f"significances={list(self.significances.keys())})")

    def __str__(self) -> str:
        """Representación legible del objeto."""
        return self.__repr__()

# --- Ejemplo de uso ---
if __name__ == '__main__':
    # Este bloque solo se ejecuta si corres este archivo directamente
    
    print("--- Creando un Perceptema de ejemplo: 'Fresa' ---")
    p_fresa = Perceptema(
        p_id=1,
        prototypes={
            'visual': np.random.rand(config.N_DIM_PERCEPTUAL['visual']),
            'gustatory': np.random.rand(config.N_DIM_PERCEPTUAL.get('gustatory', 32))
        },
        significances={
            'visual': np.array([0.6, 0.3, 0.1]), # Valencia+, Arousal+, Control+
            'gustatory': np.array([0.9, 0.4, 0.0]) # Valencia++, Arousal+, Control neutral
        },
        action_values={'comer': 0.8, 'oler': 0.3},
        initial_weight=0.7
    )

    print("Perceptema Creado:")
    print(p_fresa)

    s_global_fresa = p_fresa.get_global_significance()
    print(f"\nSignificación Global (promedio de módulos): {s_global_fresa.round(2)}")

    # Definimos una función de ejemplo para ESFU (como en el DTM)
    def ejemplo_f_esfu(s_global_vector):
        s_val, s_aro, s_thr_ctrl = s_global_vector
        # Usamos la fórmula completa para el ejemplo
        k_val, k_thr, k_aro = 0.5, 0.5, 0.2
        sign = np.sign(s_val)
        magnitude = (k_val * abs(s_val)) + (k_thr * (1 - s_thr_ctrl) / 2)
        amplifier = (1 + k_aro * s_aro)
        return np.clip(sign * magnitude * amplifier, -1, 1)

    esfu_fresa = p_fresa.get_esfu(ejemplo_f_esfu)
    print(f"Puntuación ESFU calculada: {esfu_fresa:.2f}")
```

```python
# network.py
# Define la clase ExperienceNetwork, el motor principal del Modelo de los Perceptemas.
# Orquesta el Ciclo del Perceptema completo: percepción, activación, significación,
# decisión y aprendizaje.

import numpy as np
import time
from scipy.sparse import lil_matrix, csr_matrix
from typing import Dict, List, Tuple, Any

# Importamos las clases y configuraciones necesarias
import config
from perceptema import Perceptema
# En una implementación real, importaríamos los componentes avanzados
# from components import ValueStateApproximator, DeliberativeEngine, etc.

class ExperienceNetwork:
    """
    Representa la red de memoria experiencial completa (X) y gestiona la
    dinámica del Ciclo del Perceptema v7.2.
    """

    def __init__(self, n_max_perceptemas: int, parameters: dict):
        """
        Inicializa la red de experiencia.
        """
        self.N_MAX: int = n_max_perceptemas
        self.params: dict = parameters
        
        self.perceptemas: Dict[int, Perceptema] = {}
        # Usamos una matriz dispersa (lil_matrix) por eficiencia para las asociaciones.
        # Es ideal para modificaciones incrementales.
        self.associations: lil_matrix = lil_matrix((self.N_MAX, self.N_MAX), dtype=np.float32)
        
        self.next_p_id: int = 0
        
        # Placeholder para los modelos internos avanzados
        self.v_esfu_model = None # Debería ser una instancia de ValueStateApproximator
        self.deliberative_engine = None # Debería ser una instancia de DeliberativeEngine

    # --- Métodos de Gestión de la Red ---

    def add_perceptema(self, p: Perceptema) -> None:
        """Añade un Perceptema predefinido a la red."""
        if p.id < self.N_MAX:
            self.perceptemas[p.id] = p
            self.next_p_id = max(self.next_p_id, p.id + 1)
        else:
            print(f"Error: ID del Perceptema {p.id} excede el tamaño máximo de la red.")

    def _create_new_perceptema(self, E_modular: Dict[str, np.ndarray], S: np.ndarray) -> Perceptema:
        """Crea un nuevo Perceptema basado en la novedad (Plasticidad Estructural)."""
        if self.next_p_id >= self.N_MAX:
            print("Advertencia: Red llena. No se pueden crear nuevos perceptemas.")
            return None
            
        new_p = Perceptema(p_id=self.next_p_id)
        
        # Inicializar desde el estímulo y la significación actuales
        for mod, vec in E_modular.items():
            if mod in config.N_DIM_PERCEPTUAL:
                new_p.prototypes[mod] = vec.copy()
                # La significación inicial se basa en el estado S que la novedad provocó
                # pero con una intensidad reducida, ya que aún no está consolidada.
                new_p.significances[mod] = S.copy() * 0.5 
            
        self.add_perceptema(new_p)
        print(f"PLASTICIDAD: Creado nuevo Perceptema {new_p.id} debido a la alta novedad.")
        return new_p

    def _prune_network(self) -> None:
        """Poda la red eliminando Perceptemas con peso muy bajo (Olvido Estructural)."""
        ids_to_prune = [pid for pid, p in self.perceptemas.items() if p.weight < self.params['THETA_FORGET']]
        for pid in ids_to_prune:
            del self.perceptemas[pid]
            # Eliminar conexiones de la matriz de asociaciones
            self.associations[pid, :] = 0
            self.associations[:, pid] = 0
            print(f"PLASTICIDAD: Perceptema {pid} olvidado por desuso.")

    # --- Funciones de Cálculo Internas ---

    def _f_esfu(self, s_global_vector: np.ndarray) -> float:
        """Implementa Ec. 4.2b para calcular la puntuación ESFU de un vector S."""
        s_val, s_aro, s_thr_ctrl = s_global_vector
        k_val = self.params.get('K_VAL', 0.5)
        k_thr = self.params.get('K_THR', 0.5)
        k_aro = self.params.get('K_ARO', 0.2)

        sign = np.sign(s_val)
        if sign == 0: return 0.0
        
        vulnerability = (1 - s_thr_ctrl) / 2
        magnitude = (k_val * abs(s_val)) + (k_thr * vulnerability)
        amplifier = (1 + k_aro * s_aro)
        
        return np.clip(sign * magnitude * amplifier, -1.0, 1.0)

    # --- Etapas del Ciclo del Perceptema ---

    def _stage1_perceive_and_activate(self, E_modular: Dict[str, np.ndarray]) -> Tuple[np.ndarray, np.ndarray]:
        """Implementa la Etapa 1: Percepción, Atención y Activación."""
        num_p = len(self.perceptemas)
        if num_p == 0:
            return np.zeros(self.N_MAX), np.zeros((self.N_MAX, len(self.params['MODALITIES'])))

        p_indices = list(self.perceptemas.keys())
        sim_matrix = np.zeros((self.N_MAX, len(self.params['MODALITIES'])))
        att_weights_matrix = np.zeros((self.N_MAX, len(self.params['MODALITIES'])))

        for i in p_indices:
            p = self.perceptemas[i]
            raw_att_weights = np.zeros(len(self.params['MODALITIES']))
            p_esfu = p.get_esfu(self._f_esfu)

            for mod_idx, mod_name in enumerate(self.params['MODALITIES']):
                if mod_name in E_modular and mod_name in p.prototypes:
                    e_mod, p_mod = E_modular[mod_name], p.prototypes[mod_name]
                    dot = np.dot(e_mod, p_mod)
                    norm = np.linalg.norm(e_mod) * np.linalg.norm(p_mod)
                    sim_matrix[i, mod_idx] = dot / (norm + self.params['EPSILON'])

                    # Ec. 4.1.1b
                    raw_att_weights[mod_idx] = (self.params['B_ATTENTION'] + 
                                              self.params['K_INTENSITY'] * np.linalg.norm(e_mod) +
                                              self.params['K_RELEVANCE'] * abs(p_esfu) +
                                              self.params['K_S_MOD'] * np.linalg.norm(p.significances.get(mod_name, 0)))
            
            # Ec. 4.1.2
            exp_raw = np.exp(self.params['TAU_ATTENTION'] * raw_att_weights)
            att_weights_matrix[i, :] = exp_raw / (np.sum(exp_raw) + self.params['EPSILON'])

        # Ec. 4.1c
        sim_global = np.sum(att_weights_matrix * sim_matrix, axis=1)
        max_sim = np.max(sim_global) if sim_global.size > 0 else 0
        if max_sim < self.params['THETA_NOVELTY']:
            self._create_new_perceptema(E_modular, np.zeros(self.params['N_DIM_SIGNIFICANCE']))
            
        # Ec. 4.3e
        weights_vec = np.array([self.perceptemas.get(i, type('obj', (object,), {'weight': 0})).weight for i in range(self.N_MAX)])
        a_base_input = self.params['K_SIM_GLOBAL'] * sim_global * weights_vec + self.params['B_I_ACTIVATION']
        a_base = 1 / (1 + np.exp(-a_base_input))

        # Ec. 4.4
        a_current = a_base.copy()
        A_matrix_csr = self.associations.tocsr()
        for _ in range(self.params['T_PROPAGATION']):
            propagation_input = A_matrix_csr.T.dot(a_current) + a_base
            a_current = 1 / (1 + np.exp(-propagation_input))

        return a_current, att_weights_matrix

    def _stage2_emerge_significance(self, a_final: np.ndarray, att_weights_matrix: np.ndarray) -> np.ndarray:
        """Implementa la Etapa 2: Emergencia de la Significación Global S."""
        # Ec. 4.5c
        numerator = np.zeros(self.params['N_DIM_SIGNIFICANCE'])
        denominator = np.sum(a_final) + self.params['EPSILON']

        for i, p in self.perceptemas.items():
            if a_final[i] > 0:
                attended_s_i = np.zeros(self.params['N_DIM_SIGNIFICANCE'])
                for mod_idx, mod_name in enumerate(self.params['MODALITIES']):
                    if mod_name in p.significances:
                        attended_s_i += att_weights_matrix[i, mod_idx] * p.significances[mod_name]
                numerator += a_final[i] * attended_s_i
        
        return numerator / denominator

    # Las etapas 3 y 5 se mantienen como placeholders conceptuales.
    def _stage3_select_action(self, S: np.ndarray, a_final: np.ndarray) -> str:
        """Etapa 3: Placeholder para la selección de acción."""
        # En una implementación real, aquí iría el cálculo de Utilidad (Ec. 4.6c)
        # que incluye la predicción (Ec. 4.17) y la llamada a V_ESFU.
        # Y la bifurcación al Modo Deliberativo (Ec. 4.7b).
        action_utilities = {action: 0.0 for action in self.params['ACTIONS']}
        active_p_count = 0
        for i, p in self.perceptemas.items():
            if a_final[i] > self.params['LEARN_THRESHOLD_ACTIVATION']:
                active_p_count += a_final[i]
                for action, value in p.action_values.items():
                    action_utilities[action] += a_final[i] * value
        
        if active_p_count > 0:
            for action in action_utilities:
                action_utilities[action] /= active_p_count

        best_action = max(action_utilities, key=action_utilities.get) if any(action_utilities.values()) else "idle"
        return best_action

    def _stage5_learn(self, transition_data: Dict):
        """Etapa 5: Placeholder para el ciclo de aprendizaje."""
        print(f"--- Ciclo de Aprendizaje (Conceptual) ---")
        print(f"Evento: S_prev -> C -> S_new con R_ext={transition_data['R_ext']}")
        print("Actualizando pesos, significaciones, asociaciones, V_ESFU, etc. ...")
    
    def run_cycle(self, E_modular: Dict[str, np.ndarray], S_prev: np.ndarray, R_ext: float = 0.0) -> Tuple[np.ndarray, str]:
        """Ejecuta un ciclo completo del Modelo de Perceptemas."""
        print(f"\n===== INICIO DEL CICLO (t={time.time():.0f}) =====")
        
        # Etapa 1
        a_final, att_weights_matrix = self._stage1_perceive_and_activate(E_modular)
        
        # Etapa 2
        S_current = self._stage2_emerge_significance(a_final, att_weights_matrix)
        
        # Etapa 3
        action = self._stage3_select_action(S_current, a_final)
        
        # Etapa 4 es implícita: la acción se ejecuta, el entorno devuelve E_new y R_ext_new
        
        # Etapa 5
        transition = {'S_prev': S_prev, 'S_new': S_current, 'a_final': a_final, 'C': action, 'R_ext': R_ext}
        self._stage5_learn(transition)
        
        print(f"===== FIN DEL CICLO | Estado S: {S_current.round(2)}, Acción C: {action} =====")
        return S_current, action
```

```python
# components.py
# Define las clases para los componentes algorítmicos complejos del Modelo de los Perceptemas.
# Incluye el motor para el Modo Deliberativo, el aproximador de V_ESFU,
# y los módulos para el aprendizaje vicario y de meta-representaciones.

import numpy as np
from typing import Dict, List, Tuple, Any, TYPE_CHECKING

# Importamos las clases y configuraciones necesarias
import config
from perceptema import Perceptema

# Usamos TYPE_CHECKING para evitar la importación circular con network.py
if TYPE_CHECKING:
    from network import ExperienceNetwork

class ValueStateApproximator:
    """
    Implementa la Función de Valor de Estado Meta (V_ESFU) como un aproximador de función.
    
    Esta clase es un placeholder para una red neuronal (MLP) que aprende a predecir
    el valor a largo plazo de un estado de significación S.
    """
    def __init__(self, input_dim: int, learning_rate: float):
        self.input_dim = input_dim
        self.learning_rate = learning_rate
        # En una implementación real, aquí se definiría la arquitectura de la red neuronal
        # (ej: con PyTorch o TensorFlow/Keras).
        # self.model = ...
        print("Inicializado el Aproximador de Función V_ESFU (conceptual).")

    def predict(self, S: np.ndarray) -> float:
        """
        Estima el valor V_ESFU para un estado S dado.
        
        Args:
            S (np.ndarray): El vector de significación global.

        Returns:
            float: El valor estimado en el rango [-1, 1].
        """
        # Placeholder: devuelve un valor basado en una regla simple para demostración.
        # Una implementación real haría un forward pass: self.model.predict(S)
        return np.clip(S[0], -1.0, 1.0) # Usa la valencia como una aproximación simple

    def train(self, S_prev: np.ndarray, R_intrinsic: float, S_new: np.ndarray, gamma: float):
        """
        Actualiza el modelo usando una regla de aprendizaje por diferencias temporales (TD).
        
        Args:
            S_prev (np.ndarray): El estado de significación previo.
            R_intrinsic (float): La recompensa intrínseca recibida.
            S_new (np.ndarray): El nuevo estado de significación.
            gamma (float): El factor de descuento.
        """
        # Este es el algoritmo de aprendizaje detallado en la Sec. 4.2.5 del DTM.
        
        # 1. Calcular el valor del estado siguiente
        v_s_new = self.predict(S_new)
        
        # 2. Calcular el TD Target
        td_target = R_intrinsic + gamma * v_s_new
        
        # 3. Calcular el valor del estado previo y el error TD
        v_s_prev = self.predict(S_prev)
        td_error = td_target - v_s_prev
        
        # 4. Actualizar los pesos de la red
        # En una implementación real, aquí se realizaría la retropropagación (backpropagation)
        # para minimizar el error cuadrático (td_error**2).
        print(f"Entrenando V_ESFU: S_prev -> S_new. Error TD: {td_error:.4f} (Placeholder)")
        # self.model.fit(S_prev, td_target) # Ejemplo conceptual de entrenamiento

class DeliberativeEngine:
    """
    Implementa el Modo Deliberativo/Creativo/Reflexivo.
    
    Realiza una búsqueda heurística interna en la red de experiencia para encontrar
    soluciones a problemas complejos, generar ideas creativas o realizar introspección.
    """
    def __init__(self, network_ref: 'ExperienceNetwork'):
        self.network = network_ref # Referencia a la ExperienceNetwork principal
        print("Inicializado el Motor Deliberativo (conceptual).")

    def deliberative_search(self, start_state: Tuple, goal_description: Any) -> List:
        """
        Ejecuta el algoritmo de búsqueda heurística detallado en la Sec. 4.2.3.
        
        Args:
            start_state (Tuple): El estado mental inicial (a_final, S).
            goal_description (Any): Una descripción de la meta.

        Returns:
            List: Un camino de acciones internas si se encuentra una solución, o una lista vacía.
        """
        # Este es un placeholder para el pseudocódigo complejo de búsqueda heurística.
        # Implementaría la lógica de Frontera, Nodos Explorados, y las llamadas a
        # las sub-rutinas que definimos en el DTM.
        print(f"Iniciando búsqueda deliberativa desde el estado S={start_state[1].round(2)}...")
        
        # Simulación de un resultado para fines de demostración
        if np.random.rand() > 0.5:
            print("Búsqueda deliberativa encontró un 'insight' simulado.")
            return ["Focus(P_1)", "FollowAssociation(P_1, P_5)"] # Devuelve un plan de ejemplo
        else:
            print("Búsqueda deliberativa no encontró solución.")
            return []

class VicariousLearner:
    """
    Implementa los algoritmos de inferencia para el aprendizaje vicario.
    """
    def __init__(self):
        # En una implementación real, aquí se cargarían modelos pre-entrenados
        # para reconocimiento de acciones y emociones.
        print("Inicializado el Módulo de Aprendizaje Vicario (conceptual).")

    def infer_action(self, E_obs: Dict[str, np.ndarray]) -> str:
        """Infiere la acción realizada por otro agente. Placeholder."""
        # Implementaría el matching de patrones motores.
        return np.random.choice(config.ACTIONS)

    def infer_outcome(self, E_obs: Dict[str, np.ndarray]) -> float:
        """Infiere el resultado (recompensa/castigo) para otro agente. Placeholder."""
        # Implementaría el algoritmo basado en conducta expresiva.
        return np.random.uniform(-1, 1)

class MetaLearner:
    """
    Implementa el aprendizaje de orden superior (meta-emociones y reglas).
    """
    def __init__(self):
        print("Inicializado el Módulo de Meta-Aprendizaje (conceptual).")
    
    def learn_meta_emotions(self, s_history: List[np.ndarray]):
        """Aplica clustering para encontrar y formar P_meta-emotion. Placeholder."""
        # Implementaría el algoritmo de clustering (ej: DBSCAN).
        print(f"Analizando {len(s_history)} estados emocionales para formar meta-emociones...")
        if len(s_history) > 10:
            return {"new_meta_emotion_1": np.mean(s_history[-5:], axis=0)}
        return {}

    def learn_rules(self, trace_history: List[List[int]]):
        """Aplica minería de secuencias para encontrar y formar P_regla. Placeholder."""
        # Implementaría la categorización y la minería de patrones.
        print(f"Analizando {len(trace_history)} trazas de activación para inducir reglas...")
        if len(trace_history) > 5:
            return {"new_rule_1": "ARTICULO -> SUSTANTIVO"}
        return {}
```

```python
# simulation.py
# Script principal para ejecutar una simulación del Modelo de los Perceptemas v7.2.
# Utiliza las clases y configuraciones definidas en los otros módulos para
# instanciar un agente y trazar su ciclo cognitivo ante una secuencia de eventos.

import numpy as np
import time

# Importamos las clases y configuraciones de nuestro proyecto
import config
from perceptema import Perceptema
from network import ExperienceNetwork
# Importamos los componentes avanzados
from components import ValueStateApproximator, DeliberativeEngine, VicariousLearner, MetaLearner

def setup_ana_network() -> ExperienceNetwork:
    """
    Configura y devuelve una instancia de ExperienceNetwork para la simulación de Ana.
    """
    print("--- CONFIGURANDO LA RED DE EXPERIENCIA DE 'ANA' ---")
    
    # Usar los parámetros definidos en config.py como un diccionario
    params = {key: value for key, value in config.__dict__.items() if not key.startswith('__')}
    
    # Instanciar la red y los componentes avanzados
    net = ExperienceNetwork(n_max_perceptemas=10, parameters=params)
    net.v_esfu_model = ValueStateApproximator(input_dim=config.N_DIM_SIGNIFICANCE, learning_rate=config.ETA_V_ESFU)
    net.deliberative_engine = DeliberativeEngine(network_ref=net)
    net.vicarious_learner = VicariousLearner()
    net.meta_learner = MetaLearner()

    # --- Definición de Perceptemas Clave ---
    # Creamos prototipos consistentes para el ejemplo
    prototipo_visual_leo = np.random.rand(config.N_DIM_PERCEPTUAL['visual'])
    prototipo_aud_leo_demandante = np.random.rand(config.N_DIM_PERCEPTUAL['auditory'])
    prototipo_visual_muneca = np.random.rand(config.N_DIM_PERCEPTUAL['visual'])
    prototipo_tactil_muneca = np.random.rand(config.N_DIM_PERCEPTUAL['tactile'])
    prototipo_int_conflicto = np.random.rand(config.N_DIM_PERCEPTUAL['interoceptive'])
    prototipo_visual_madre = np.random.rand(config.N_DIM_PERCEPTUAL['visual'])
    
    p_leo = Perceptema(
        p_id=0,
        prototypes={'visual': prototipo_visual_leo, 'auditory': prototipo_aud_leo_demandante},
        significances={'visual': np.array([-0.3, 0.2, -0.2]), 'auditory': np.array([-0.6, 0.7, -0.5])},
        action_values={'ignorar': 0.6, 'proteger_juguetes': 0.7},
        initial_weight=0.9
    )

    p_muneca = Perceptema(
        p_id=1,
        prototypes={'visual': prototipo_visual_muneca, 'tactile': prototipo_tactil_muneca},
        significances={'visual': np.array([0.8, 0.4, 0.7]), 'tactile': np.array([0.9, 0.2, 0.8])},
        action_values={'jugar': 0.9, 'abrazar': 0.8},
        initial_weight=0.8
    )

    p_conflicto = Perceptema(
        p_id=2,
        prototypes={'interoceptive': prototipo_int_conflicto, 'auditory': prototipo_aud_leo_demandante},
        significances={'interoceptive': np.array([-0.9, 0.8, -0.9]), 'auditory': np.array([-0.7, 0.8, -0.6])},
        action_values={'proteger_juguetes': 0.95, 'llorar': 0.5},
        initial_weight=0.95
    )
    
    p_madre = Perceptema(
        p_id=3,
        prototypes={'visual': prototipo_visual_madre},
        significances={'visual': np.array([0.9, -0.2, 0.9])}, # Valencia+, Arousal bajo, Control+
        action_values={'pedir_ayuda': 0.8},
        initial_weight=0.98
    )
    
    # Añadir perceptemas a la red
    net.add_perceptema(p_leo)
    net.add_perceptema(p_muneca)
    net.add_perceptema(p_conflicto)
    net.add_perceptema(p_madre)

    # --- Definición de Asociaciones Clave (Matriz A) ---
    # Fuerte asociación entre Leo y Conflicto
    net.associations[p_leo.id, p_conflicto.id] = 0.8
    
    print("Red de 'Ana' configurada.\n")
    return net

def run_simulation():
    """
    Ejecuta la simulación completa del escenario "El Conflicto de la Muñeca".
    """
    ana_network = setup_ana_network()
    
    # Estado inicial: Ana está tranquila
    S_t = np.zeros(config.N_DIM_SIGNIFICANCE)
    
    # --- Escena 1: Juego Tranquilo ---
    print("--- ESCENA 1: ANA JUEGA CON SU MUÑECA ---")
    E_juego = {
        'visual': ana_network.perceptemas[1].prototypes['visual'], # Ve la muñeca
        'tactile': ana_network.perceptemas[1].prototypes['tactile'] # Toca la muñeca
    }
    S_t, _ = ana_network.run_cycle(E_juego, S_t)
    
    time.sleep(1) # Pausa para legibilidad

    # --- Escena 2: Estímulo Perturbador ---
    print("\n--- ESCENA 2: LEO ENTRA EN LA HABITACIÓN ---")
    E_llega_leo = {
        'visual': ana_network.perceptemas[0].prototypes['visual'], # Ve a Leo
        'auditory': np.random.rand(config.N_DIM_PERCEPTUAL['auditory']) # Sonido ambiental
    }
    S_t, _ = ana_network.run_cycle(E_llega_leo, S_t)

    time.sleep(1)

    # --- Escena 3: Conflicto y Decisión ---
    print("\n--- ESCENA 3: LEO DEMANDA LA MUÑECA ---")
    E_amenaza = {
        'visual': ana_network.perceptemas[0].prototypes['visual'],
        'auditory': ana_network.perceptemas[0].prototypes['auditory'] # Oye la voz demandante
    }
    S_t, action_taken = ana_network.run_cycle(E_amenaza, S_t)

    time.sleep(1)

    # --- Escena 4: Consecuencia y Aprendizaje ---
    print("\n--- ESCENA 4: LA MADRE INTERVIENE ---")
    # El resultado es positivo para Ana
    R_ext_t = 1.0 # La intervención de la madre es una fuerte recompensa externa
    E_resolucion = {
        'visual': ana_network.perceptemas[3].prototypes['visual'], # Ve a su madre
        'auditory': np.random.rand(config.N_DIM_PERCEPTUAL['auditory']) # Oye una voz calmada
    }
    # El aprendizaje se basa en la transición del estado anterior (S_t) a este nuevo estado
    ana_network.run_cycle(E_resolucion, S_t, R_ext_t)

if __name__ == "__main__":
    run_simulation()
```

