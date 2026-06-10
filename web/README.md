# Web del Modelo de Perceptemas · Percepteme Model Website

Sitio estático bilingüe (ES/EN) que explica a profundidad el Modelo de Perceptemas (MP/EMDP): fundamentos, arquitectura, ciclo cognitivo, todas las ecuaciones, simulaciones numéricas, calculadora interactiva, marco social MAS-MP, ecosistema de aplicaciones EMDP y la implementación encarnada Prometheus.

## Cómo verla / How to view

**Opción A (recomendada):** servidor local

```bash
cd web
python3 -m http.server 8000
# abrir http://localhost:8000  (español)
# open  http://localhost:8000/en/  (English)
```

**Opción B:** abrir `index.html` directamente en el navegador (doble clic). Todo funciona también desde `file://` porque las librerías están incluidas localmente y no se usan módulos ES.

No hay paso de build ni dependencias que instalar. El botón **EN/ES** de la barra de navegación cambia de idioma manteniendo la página equivalente.

## Estructura

```
web/
├── index.html            Portada ES (hero con red de experiencia 3D viva)
├── fundamentos.html      Bases psicológicas (+ espacio S 3D, árboles FUP/FUN 3D)
├── arquitectura.html     La tupla del perceptema (+ anatomía 3D)
├── ciclo.html            Las 5 etapas + modo deliberativo (+ ciclo 3D animado)
├── matematicas.html      Las 24+ ecuaciones con desglose e interpretación
├── simulacion.html       "El Mecánico Ansioso" con números reales (+ red de Marco 3D)
├── calculadora.html      Calculadora interactiva: ESFU · Utilidad+softmax · meta-decisión κ
├── mente-social.html     MAS-MP, igualación perceptémica (+ 2 agentes 3D)
├── aplicaciones.html     Ecosistema EMDP: clínica, psicometría, IA, marketing, papers
├── prometheus.html       La implementación encarnada (G1 + PFM + evidencia)
├── glosario.html         Glosario, símbolos y referencias
├── en/                   Versión en inglés completa (11 páginas):
│   ├── index.html, foundations.html, architecture.html, cycle.html,
│   ├── mathematics.html, simulation.html, calculator.html, social-mind.html,
│   └── applications.html, prometheus.html, glossary.html
├── css/main.css          Sistema de diseño (dark, glass, gradientes, calculadora)
├── js/main.js            Nav bilingüe + conmutador ES/EN, KaTeX, reveal, TOC automático
├── js/calculator.js      Motor de la calculadora (Ec. 4.2b, 4.6c, 4.7, 4.7b) — bilingüe
├── js/viz-core.js        Utilidades Three.js compartidas
├── js/viz-*.js           Las 7 escenas 3D (etiquetas ES/EN vía window.VIZ_LANG)
└── vendor/               Three.js r128 + KaTeX 0.16 (local, funciona offline)
```

## Terminología ES ↔ EN

La versión inglesa usa la terminología canónica de "The Percepteme Model — Full Specification":
Perceptema→Percepteme · ESFU→UESS · FUP/FUN→UPE/UNE · Significación Global→Global Signification ·
Igualación Perceptémica→Perceptemic Matching · parecencia→resemblance · pimponeo recursivo→recursive ping-pong ·
V_ESFU→V_UESS (Meta-State Value Function) · Disonancia Perceptémica→Perceptemic Dissonance.

## Notas técnicas

- **Idioma:** se detecta de `<html lang>`; `js/main.js` construye nav/footer/botones por idioma y el enlace ES↔EN mapea páginas equivalentes por índice. Para añadir una página, registrarla en los arrays `I18N.es.pages` y `I18N.en.pages` (mismo orden).
- **Etiquetas 3D:** las páginas EN definen `window.VIZ_LANG='en'` antes de cargar las escenas.
- **Las escenas 3D** se pausan fuera del viewport (IntersectionObserver) y degradan con un mensaje si no hay WebGL.
- **Ecuaciones:** KaTeX auto-render con delimitadores `$...$` y `$$...$$`.
- **Tipografías** (Space Grotesk / Inter / JetBrains Mono) desde Google Fonts; sin internet caen a las del sistema.

Autor del modelo: Andrés E. Gonzales Palacios · andresgp.psi@gmail.com
