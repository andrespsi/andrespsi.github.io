/* ============================================================
   Calculadora interactiva del Modelo de Perceptemas
   Módulo 1 — ESFU/UESS (Ec. 4.2b)
   Módulo 2 — Utilidad (Ec. 4.6c) + selección softmax (Ec. 4.7)
   Módulo 3 — Meta-decisión deliberativa (Ec. 4.7b)
   Bilingüe: lee <html lang>. Sin dependencias.
   ============================================================ */
(function () {
  'use strict';
  var EN = (document.documentElement.lang || 'es').slice(0, 2) === 'en';
  var ESFU_NAME = EN ? 'UESS' : 'ESFU';

  function $(id) { return document.getElementById(id); }
  function val(id) { return parseFloat($(id).value); }
  function clip(x, lo, hi) { return Math.max(lo, Math.min(hi, x)); }
  function sign(x) { return x > 0 ? 1 : (x < 0 ? -1 : 0); }
  function f2(x) { return (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(2); }
  function f3(x) { return (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(3); }

  /* ============ MÓDULO 1 · ESFU ============ */
  var M1 = ['sv', 'sa', 'sc', 'kv', 'kt', 'ka'];

  function esfuVerdict(e) {
    if (EN) {
      if (e <= -0.6) return 'Strongly aligned with the <b>UNE</b>: a vitally threatening state or memory — maximum avoidance relevance.';
      if (e <= -0.2) return 'Moderately <b>UNE</b>-aligned: negative and motivationally relevant — something to resolve or avoid.';
      if (e < 0.2) return 'Motivationally <b>neutral</b> zone: low vital relevance; it will attract little attention and consolidate weakly.';
      if (e < 0.6) return 'Moderately <b>UPE</b>-aligned: a positive state worth approaching and consolidating.';
      return 'Strongly aligned with the <b>UPE</b>: deep flourishing — maximum positive relevance for the agent’s compass.';
    }
    if (e <= -0.6) return 'Fuertemente alineado con el <b>FUN</b>: un estado o recuerdo vitalmente amenazante — máxima relevancia de evitación.';
    if (e <= -0.2) return 'Moderadamente alineado con el <b>FUN</b>: negativo y motivacionalmente relevante — algo a resolver o evitar.';
    if (e < 0.2) return 'Zona <b>neutra</b>: poca relevancia vital; atraerá poca atención y se consolidará débilmente.';
    if (e < 0.6) return 'Moderadamente alineado con el <b>FUP</b>: un estado positivo que conviene aproximar y consolidar.';
    return 'Fuertemente alineado con el <b>FUP</b>: florecimiento profundo — máxima relevancia positiva para la brújula del agente.';
  }

  function calcESFU() {
    if (!$('sv')) return;
    var sv = val('sv'), sa = val('sa'), sc = val('sc');
    var kv = val('kv'), kt = val('kt'), ka = val('ka');
    M1.forEach(function (id) { $('o-' + id).textContent = (id[0] === 's' ? f2(val(id)) : val(id).toFixed(2)); });

    var sg = sign(sv);
    var magV = kv * Math.abs(sv);
    var magT = kt * (1 - sc) / 2;
    var mag = magV + magT;
    var amp = 1 + ka * sa;
    var esfu = clip(sg * mag * amp, -1, 1);

    $('esfu-value').textContent = f3(esfu);
    $('esfu-needle').style.left = ((esfu + 1) / 2 * 100) + '%';
    $('esfu-verdict').innerHTML = esfuVerdict(esfu);
    $('esfu-steps').innerHTML = (EN
      ? 'sign(s_val)              = <b>' + sg + '</b>\n' +
        'magnitude  = k_val·|s_val| + k_thr·(1−s_ctl)/2\n' +
        '           = ' + magV.toFixed(3) + ' + ' + magT.toFixed(3) + ' = <b>' + mag.toFixed(3) + '</b>\n' +
        'amplifier  = 1 + k_aro·s_aro = <b>' + amp.toFixed(3) + '</b>\n' +
        ESFU_NAME + ' = clip( ' + sg + ' × ' + mag.toFixed(3) + ' × ' + amp.toFixed(3) + ' ) = <b>' + f3(esfu) + '</b>'
      : 'sign(s_val)              = <b>' + sg + '</b>\n' +
        'magnitud   = k_val·|s_val| + k_thr·(1−s_ctl)/2\n' +
        '           = ' + magV.toFixed(3) + ' + ' + magT.toFixed(3) + ' = <b>' + mag.toFixed(3) + '</b>\n' +
        'amplificador = 1 + k_aro·s_aro = <b>' + amp.toFixed(3) + '</b>\n' +
        'ESFU = clip( ' + sg + ' × ' + mag.toFixed(3) + ' × ' + amp.toFixed(3) + ' ) = <b>' + f3(esfu) + '</b>');
  }

  function setPresetESFU(p) {
    $('sv').value = p[0]; $('sa').value = p[1]; $('sc').value = p[2];
    calcESFU();
  }

  /* ============ MÓDULO 2 · UTILIDAD + SOFTMAX ============ */
  var M2 = ['alpha', 'a-hab', 'a-fut', 'b-hab', 'b-fut', 'beta'];

  function calcU() {
    if (!$('alpha')) return;
    var a = val('alpha'), beta = val('beta');
    var Ua = a * val('a-hab') + (1 - a) * val('a-fut');
    var Ub = a * val('b-hab') + (1 - a) * val('b-fut');
    M2.forEach(function (id) { $('o-' + id).textContent = val(id).toFixed(2); });

    $('ua-val').textContent = f3(Ua);
    $('ub-val').textContent = f3(Ub);
    $('ua-bar').style.width = ((Ua + 1) / 2 * 100) + '%';
    $('ub-bar').style.width = ((Ub + 1) / 2 * 100) + '%';

    var ea = Math.exp(beta * Ua), eb = Math.exp(beta * Ub);
    var pa = ea / (ea + eb), pb = 1 - pa;
    $('pa-val').textContent = (pa * 100).toFixed(1) + '%';
    $('pb-val').textContent = (pb * 100).toFixed(1) + '%';
    $('pa-bar').style.width = (pa * 100) + '%';
    $('pb-bar').style.width = (pb * 100) + '%';

    $('u-note').innerHTML = EN
      ? (a >= 0.75 ? 'High α: the agent listens almost only to <b>habit and impulse</b> — present-driven (impulsive profile).'
        : a <= 0.25 ? 'Low α: the agent listens almost only to the <b>predicted future</b> — value-driven (foresighted profile).'
        : 'Balanced α: present and future negotiate each decision.') +
        (beta >= 3.5 ? ' High β: nearly deterministic choice (<b>exploitation</b>).' : beta <= 1 ? ' Low β: flat probabilities (<b>exploration</b>).' : '')
      : (a >= 0.75 ? 'α alto: el agente escucha casi solo al <b>hábito y al impulso</b> — perfil impulsivo, mandato del presente.'
        : a <= 0.25 ? 'α bajo: el agente escucha casi solo al <b>futuro predicho</b> — perfil previsor, mandato de los valores.'
        : 'α equilibrado: presente y futuro negocian cada decisión.') +
        (beta >= 3.5 ? ' β alto: elección casi determinista (<b>explotación</b>).' : beta <= 1 ? ' β bajo: probabilidades planas (<b>exploración</b>).' : '');
  }

  /* ============ MÓDULO 3 · META-DECISIÓN ============ */
  var M3 = ['kappa', 'l-validez', 'l-esfu', 'f-validez', 'f-esfu'];

  function calcMeta() {
    if (!$('kappa')) return;
    var k = val('kappa');
    var Ul = (1 - k) * val('l-esfu') + k * val('l-validez');
    var Uf = (1 - k) * val('f-esfu') + k * val('f-validez');
    M3.forEach(function (id) { $('o-' + id).textContent = val(id).toFixed(2); });

    $('ul-val').textContent = f3(Ul);
    $('uf-val').textContent = f3(Uf);
    $('ul-bar').style.width = ((clip(Ul, -1, 1) + 1) / 2 * 100) + '%';
    $('uf-bar').style.width = ((clip(Uf, -1, 1) + 1) / 2 * 100) + '%';

    var wl = $('win-l'), wf = $('win-f');
    var tie = Math.abs(Ul - Uf) < 0.005;
    wl.style.display = (!tie && Ul > Uf) ? 'inline-block' : 'none';
    wf.style.display = (!tie && Uf > Ul) ? 'inline-block' : 'none';
    $('meta-note').innerHTML = tie
      ? (EN ? 'Technical tie: the softmax will practically flip a coin — felt as genuine indecision.' : 'Empate técnico: el softmax prácticamente lanzará una moneda — se vive como indecisión genuina.')
      : (EN
        ? 'With κ = ' + k.toFixed(2) + ', the <b>' + (Ul > Uf ? 'logical path' : 'affective path') + '</b> wins' + (Math.abs(Ul - Uf) < 0.08 ? ' — by a hair. A slightly different κ flips the decision: same mind, same options, different person.' : '.')
        : 'Con κ = ' + k.toFixed(2) + ', gana la <b>' + (Ul > Uf ? 'vía lógica' : 'vía afectiva') + '</b>' + (Math.abs(Ul - Uf) < 0.08 ? ' — por un pelo. Un κ ligeramente distinto invierte la decisión: misma mente, mismas opciones, otra persona.' : '.'));
  }

  /* ============ wiring ============ */
  document.addEventListener('DOMContentLoaded', function () {
    M1.concat(M2, M3).forEach(function (id) {
      var e = $(id);
      if (e) e.addEventListener('input', function () { calcESFU(); calcU(); calcMeta(); });
    });
    document.querySelectorAll('[data-esfu-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setPresetESFU(JSON.parse(btn.getAttribute('data-esfu-preset')));
      });
    });
    document.querySelectorAll('[data-set]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = JSON.parse(btn.getAttribute('data-set'));
        Object.keys(m).forEach(function (id) { if ($(id)) $(id).value = m[id]; });
        calcESFU(); calcU(); calcMeta();
      });
    });
    calcESFU(); calcU(); calcMeta();
  });
})();
