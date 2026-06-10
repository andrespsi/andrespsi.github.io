/* ============================================================
   La mente de Marco en vivo — activación y propagación (Anexo 3)
   Contenedor: #viz-propagation  (+ opcional #viz-propagation-phase)
   Usa los números REALES de la simulación "El Mecánico Ansioso":
   a⁰ = [0, 0.66, 0.54, 0]  →  a_final = [0.675, 0.671, 0.647, 0.378]
   A(1,2)=0.7 · A(1,3)=0.5 · A(1,4)=0.2 · A(2,3)=0.1
   S = [Val −0.47, Aro +0.57, Ctl −0.17]
   ============================================================ */
(function () {
  'use strict';
  var el = document.getElementById('viz-propagation');
  if (!el || typeof THREE === 'undefined' || !window.VizCore) return;
  var V = window.VizCore, PAL = V.PAL;
  var EN = window.VIZ_LANG === 'en';
  var phaseEl = document.getElementById('viz-propagation-phase');

  var api = V.createScene(el, { camZ: 23, camY: 7, fogDensity: 0.004 });
  var orbit = V.dragOrbit(api, { radius: 24, autoRotate: 0.04, phi: 1.12 });
  var root = new THREE.Group();
  api.scene.add(root);

  var NODES = [
    { id: EN ? 'P₁ Knocking' : 'P₁ Golpeteo',   p: new THREE.Vector3(0, 4.6, 0),    c: PAL.cyan,   a0: 0.0,  af: 0.675 },
    { id: EN ? 'P₂ Belt' : 'P₂ Correa',         p: new THREE.Vector3(-8.4, -1.6, 2),c: PAL.violet, a0: 0.66, af: 0.671 },
    { id: EN ? 'P₃ Water Pump' : 'P₃ Bomba',    p: new THREE.Vector3(8.4, -1.6, 2), c: PAL.gold,   a0: 0.54, af: 0.647 },
    { id: EN ? 'P₄ Client' : 'P₄ Cliente',      p: new THREE.Vector3(0, -0.6, -8.6),c: PAL.red,    a0: 0.0,  af: 0.378 }
  ];
  var EDGES = [
    { a: 0, b: 1, w: 0.7 }, { a: 0, b: 2, w: 0.5 },
    { a: 0, b: 3, w: 0.2 }, { a: 1, b: 2, w: 0.1 }
  ];

  var nodes = NODES.map(function (n) {
    var orb = V.glowSprite(n.c, 2.2, 0.85);
    orb.position.copy(n.p); root.add(orb);
    var lbl = V.textSprite(n.id, { color: '#ffffff', fontSize: 32, scale: 1.0, bold: true, bg: 'rgba(8,12,28,.78)' });
    lbl.position.copy(n.p).add(new THREE.Vector3(0, 2.2, 0)); root.add(lbl);
    var val = V.textSprite('a = 0.00', { color: '#9fe9ff', fontSize: 30, scale: 0.8 });
    val.position.copy(n.p).add(new THREE.Vector3(0, -2.0, 0)); root.add(val);
    return { d: n, orb: orb, val: val, act: 0, lastTxt: '' };
  });

  function setVal(node, num) {
    var txt = 'a = ' + num.toFixed(2);
    if (txt === node.lastTxt) return;
    node.lastTxt = txt;
    var np = node.val.position.clone();
    root.remove(node.val);
    node.val = V.textSprite(txt, { color: '#9fe9ff', fontSize: 30, scale: 0.8 });
    node.val.position.copy(np);
    root.add(node.val);
  }

  EDGES.forEach(function (e) {
    var ln = V.lineFromCurve(V.curveBetween(NODES[e.a].p, NODES[e.b].p, 1.0), 0x8b7bff, 0.10 + e.w * 0.5, 24);
    root.add(ln);
    var mid = V.curveBetween(NODES[e.a].p, NODES[e.b].p, 1.6).getPoint(0.5);
    var wl = V.textSprite('A=' + e.w.toFixed(1), { color: '#cfd6ff', fontSize: 26, scale: 0.62, opacity: 0.85 });
    wl.position.copy(mid); root.add(wl);
  });

  // estímulo entrante (el sonido del motor)
  var stim = V.glowSprite(0xffffff, 1.4, 1);
  root.add(stim);
  var stimLbl = V.textSprite(EN ? 'Auditory E [0.75, 0.65, 0.88]' : 'E auditivo [0.75, 0.65, 0.88]', { color: '#aef0ff', fontSize: 28, scale: 0.8, bg: 'rgba(8,12,28,.78)' });
  root.add(stimLbl);

  // orbe S (emerge en la fase final)
  var sOrb = V.glowSprite(PAL.red, 3.4, 0.0);
  sOrb.position.set(0, 1.2, 0); root.add(sOrb);
  var sLbl = V.textSprite(EN ? 'S = [−0.47, +0.57, −0.17] · anxious concentration' : 'S = [−0.47, +0.57, −0.17] · concentración ansiosa', { color: '#ffd1d6', fontSize: 28, scale: 0.85, bg: 'rgba(8,12,28,.8)', opacity: 0 });
  sLbl.position.set(0, 8.2, 0); root.add(sLbl);

  // pulsos de propagación P2→P1, P3→P1, P1→P4
  var PULSE_PATHS = [
    [NODES[1].p, NODES[0].p], [NODES[2].p, NODES[0].p], [NODES[0].p, NODES[3].p]
  ];
  var pulses = PULSE_PATHS.map(function (pp) {
    var s = V.glowSprite(0xffffff, 0.8, 0);
    root.add(s);
    return { s: s, from: pp[0], to: pp[1] };
  });

  var PHASES = EN ? [
    { t: 2.6, txt: 'Phase 1 · The stimulus arrives: the metallic knocking (auditory E). Similarity matching (Eq. 4.1) + attention (Eq. 4.1.1b–4.1.2).' },
    { t: 2.6, txt: 'Phase 2 · Base activation a⁰ (Eq. 4.3e): the hypotheses "wake up" — Belt 0.66, Water Pump 0.54.' },
    { t: 3.4, txt: 'Phase 3 · Associative propagation (Eq. 4.4): thought flows through matrix A and evokes the context (Knocking 0.675, Client 0.378).' },
    { t: 3.0, txt: 'Phase 4 · Emergence of S (Eq. 4.5c): from the a_final pattern, the felt state is born — anxious concentration.' }
  ] : [
    { t: 2.6, txt: 'Fase 1 · Llega el estímulo: el golpeteo metálico (E auditivo). Matching por similitud (Ec. 4.1) + atención (Ec. 4.1.1b–4.1.2).' },
    { t: 2.6, txt: 'Fase 2 · Activación base a⁰ (Ec. 4.3e): las hipótesis "despiertan" — Correa 0.66, Bomba 0.54.' },
    { t: 3.4, txt: 'Fase 3 · Propagación asociativa (Ec. 4.4): el pensamiento fluye por la matriz A y evoca el contexto (Golpeteo 0.675, Cliente 0.378).' },
    { t: 3.0, txt: 'Fase 4 · Emergencia de S (Ec. 4.5c): del patrón a_final nace el sentir — concentración ansiosa.' }
  ];
  var TOTAL = PHASES.reduce(function (s, p) { return s + p.t; }, 0);

  api.start(function (t, dt) {
    orbit(t, dt);
    var tt = t % TOTAL;
    var acc = 0, phase = 0, local = 0;
    for (var i = 0; i < PHASES.length; i++) {
      if (tt < acc + PHASES[i].t) { phase = i; local = (tt - acc) / PHASES[i].t; break; }
      acc += PHASES[i].t;
    }
    if (phaseEl && phaseEl.textContent !== PHASES[phase].txt) phaseEl.textContent = PHASES[phase].txt;

    // estímulo: viaja hacia P2/P3 en fase 0, luego se desvanece
    if (phase === 0) {
      var sp = new THREE.Vector3(-16, 9, 8).lerp(new THREE.Vector3(0, 1.5, 4), Math.min(local * 1.4, 1));
      stim.position.copy(sp);
      stim.material.opacity = 1;
      stimLbl.material.opacity = 0.95;
      stimLbl.position.copy(sp).add(new THREE.Vector3(0, 1.6, 0));
    } else {
      stim.material.opacity = Math.max(0, stim.material.opacity - dt * 2);
      stimLbl.material.opacity = Math.max(0, stimLbl.material.opacity - dt * 2);
    }

    // activaciones objetivo por fase
    nodes.forEach(function (n) {
      var target = 0;
      if (phase === 0) target = 0;
      else if (phase === 1) target = n.d.a0;
      else target = n.d.af;
      n.act += (target - n.act) * Math.min(1, dt * 3);
      var sc = 2.2 * (0.65 + n.act * 1.25) * (1 + 0.05 * Math.sin(t * 2 + n.d.p.x));
      n.orb.scale.set(sc, sc, 1);
      n.orb.material.opacity = 0.35 + n.act * 0.6;
      setVal(n, n.act);
    });

    // pulsos visibles en fase 2
    pulses.forEach(function (p, i) {
      if (phase === 2) {
        var u = (local * 1.6 + i * 0.23) % 1;
        p.s.position.lerpVectors(p.from, p.to, u);
        p.s.material.opacity = Math.sin(u * Math.PI);
      } else p.s.material.opacity = Math.max(0, p.s.material.opacity - dt * 3);
    });

    // S emerge en fase 3
    var sTarget = phase === 3 ? 0.85 : 0;
    sOrb.material.opacity += (sTarget - sOrb.material.opacity) * dt * 3;
    sLbl.material.opacity += ((phase === 3 ? 1 : 0) - sLbl.material.opacity) * dt * 3;
    var so = 3.4 * (1 + 0.1 * Math.sin(t * 2.5));
    sOrb.scale.set(so, so, 1);
  });
})();
