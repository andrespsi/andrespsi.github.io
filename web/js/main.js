/* ============================================================
   Base compartida: nav, footer, KaTeX, reveal, TOC — bilingüe.
   El idioma se detecta de <html lang="...">; las páginas EN
   viven en /en/ y comparten css/js/vendor vía rutas relativas.
   (scripts clásicos, sin módulos: funciona desde file://)
   ============================================================ */
(function () {
  'use strict';

  var I18N = {
    es: {
      pages: [
        ['index.html', 'Inicio'],
        ['fundamentos.html', 'Fundamentos'],
        ['arquitectura.html', 'Arquitectura'],
        ['ciclo.html', 'El Ciclo'],
        ['matematicas.html', 'Matemáticas'],
        ['simulacion.html', 'Simulación'],
        ['calculadora.html', 'Calculadora'],
        ['mente-social.html', 'Mente Social'],
        ['aplicaciones.html', 'Aplicaciones'],
        ['prometheus.html', 'Prometheus'],
        ['glosario.html', 'Glosario']
      ],
      brand: 'Modelo de <span class="grad">Perceptemas</span>',
      toc: 'En esta página',
      prev: '← Anterior', next: 'Siguiente →',
      langBtn: 'EN', langTitle: 'Read in English', otherDir: 'en/',
      foot1: '<b>El Modelo de Perceptemas (MP / EMDP)</b><br>Especificación formal y psicológica de un marco computacional<br>modular y holístico para la mente adaptativa.',
      foot2: '<b>Autor del modelo</b><br>Andrés E. Gonzales Palacios<br><a href="mailto:andresgp.psi@gmail.com">andresgp.psi@gmail.com</a>',
      foot3: '<b>Esta web</b><br>Explicación interactiva del Documento Técnico Maestro,<br>el ecosistema EMDP y la implementación Prometheus.'
    },
    en: {
      pages: [
        ['index.html', 'Home'],
        ['foundations.html', 'Foundations'],
        ['architecture.html', 'Architecture'],
        ['cycle.html', 'The Cycle'],
        ['mathematics.html', 'Mathematics'],
        ['simulation.html', 'Simulation'],
        ['calculator.html', 'Calculator'],
        ['social-mind.html', 'Social Mind'],
        ['applications.html', 'Applications'],
        ['prometheus.html', 'Prometheus'],
        ['glossary.html', 'Glossary']
      ],
      brand: 'Percepteme <span class="grad">Model</span>',
      toc: 'On this page',
      prev: '← Previous', next: 'Next →',
      langBtn: 'ES', langTitle: 'Leer en español', otherDir: '../',
      foot1: '<b>The Percepteme Model (PM / EMDP)</b><br>Formal and psychological specification of a modular and holistic<br>computational framework for the adaptive mind.',
      foot2: '<b>Author of the model</b><br>Andrés E. Gonzales Palacios<br><a href="mailto:andresgp.psi@gmail.com">andresgp.psi@gmail.com</a>',
      foot3: '<b>This website</b><br>An interactive explanation of the Master Technical Document,<br>the EMDP ecosystem and the Prometheus implementation.'
    }
  };

  var LANG = (document.documentElement.lang || 'es').slice(0, 2) === 'en' ? 'en' : 'es';
  var T = I18N[LANG];
  var OTHER = I18N[LANG === 'es' ? 'en' : 'es'];

  var LOGO_SVG =
    '<svg width="30" height="30" viewBox="0 0 32 32" fill="none">' +
    '<defs><linearGradient id="lg" x1="0" y1="0" x2="32" y2="32">' +
    '<stop offset="0" stop-color="#38e1ff"/><stop offset=".5" stop-color="#8b7bff"/><stop offset="1" stop-color="#ff5fa8"/>' +
    '</linearGradient></defs>' +
    '<circle cx="16" cy="16" r="5" fill="url(#lg)"/>' +
    '<circle cx="5" cy="8" r="2.4" fill="#38e1ff"/><circle cx="27" cy="7" r="2.4" fill="#8b7bff"/>' +
    '<circle cx="26" cy="25" r="2.4" fill="#ff5fa8"/><circle cx="6" cy="26" r="2.4" fill="#ffc857"/>' +
    '<path d="M7 9.5 13 13.5 M25.2 8.6 19.5 12.6 M24.5 23.6 19.6 19.5 M8 24.6 13 19.5" stroke="url(#lg)" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>' +
    '</svg>';

  function current() {
    var p = location.pathname.split('/').pop();
    return p === '' ? 'index.html' : p;
  }
  function pageIndex() {
    var c = current();
    for (var i = 0; i < T.pages.length; i++) if (T.pages[i][0] === c) return i;
    return -1;
  }

  function buildNav() {
    var nav = document.createElement('nav');
    nav.className = 'nav';
    var links = T.pages.map(function (pg) {
      var act = pg[0] === current() ? ' class="active"' : '';
      return '<a href="' + pg[0] + '"' + act + '>' + pg[1] + '</a>';
    }).join('');
    // conmutador de idioma → misma página en el otro idioma
    var idx = pageIndex();
    var target = T.otherDir + (idx >= 0 ? OTHER.pages[idx][0] : OTHER.pages[0][0]);
    links += '<a class="lang-switch" href="' + target + '" title="' + T.langTitle + '">' + T.langBtn + '</a>';
    nav.innerHTML =
      '<div class="nav-inner">' +
      '<a class="nav-logo" href="index.html">' + LOGO_SVG +
      '<span>' + T.brand + '</span></a>' +
      '<button class="nav-burger" aria-label="Menu">☰</button>' +
      '<div class="nav-links">' + links + '</div></div>';
    document.body.prepend(nav);
    nav.querySelector('.nav-burger').addEventListener('click', function () {
      nav.querySelector('.nav-links').classList.toggle('open');
    });
  }

  function buildFooter() {
    var f = document.createElement('footer');
    f.className = 'site';
    f.innerHTML = '<div class="wrap"><div>' + T.foot1 + '</div><div>' + T.foot2 + '</div><div>' + T.foot3 + '</div></div>';
    document.body.appendChild(f);
  }

  function buildPageNav() {
    var holder = document.querySelector('[data-pagenav]');
    if (!holder) return;
    var idx = pageIndex();
    if (idx < 0) return;
    var html = '';
    if (idx > 0) {
      var pv = T.pages[idx - 1];
      html += '<a class="prev" href="' + pv[0] + '">' + T.prev + '<b>' + pv[1] + '</b></a>';
    }
    if (idx < T.pages.length - 1) {
      var nx = T.pages[idx + 1];
      html += '<a class="next" href="' + nx[0] + '">' + T.next + '<b>' + nx[1] + '</b></a>';
    }
    holder.className = 'page-nav';
    holder.innerHTML = html;
  }

  function initKatex() {
    if (typeof renderMathInElement !== 'function') return;
    renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\[', right: '\\]', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false
    });
  }

  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) { obs.observe(e); });
  }

  /* TOC automático: recoge h2[id] y h3[id] dentro de [data-toc-source] */
  function initToc() {
    var toc = document.querySelector('[data-toc]');
    var src = document.querySelector('[data-toc-source]');
    if (!toc || !src) return;
    var heads = src.querySelectorAll('h2[id], h3[id]');
    if (!heads.length) { toc.style.display = 'none'; return; }
    var html = '<div class="toc-title">' + T.toc + '</div>';
    heads.forEach(function (h) {
      var cls = h.tagName === 'H3' ? ' class="sub"' : '';
      html += '<a href="#' + h.id + '"' + cls + ' data-t="' + h.id + '">' + h.textContent + '</a>';
    });
    toc.innerHTML = html;

    var links = toc.querySelectorAll('a');
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('data-t')] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.remove('active'); });
          var a = map[en.target.id];
          if (a) a.classList.add('active');
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    heads.forEach(function (h) { spy.observe(h); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildNav();
    buildPageNav();
    buildFooter();
    initKatex();
    initReveal();
    initToc();
  });
})();
