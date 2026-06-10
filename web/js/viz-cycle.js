/* ============================================================
   El Ciclo del Perceptema en 3D — 5 etapas + flujo de partículas
   Contenedor: #viz-cycle
   El orbe central es S (la Significación Global): su color
   cambia según la etapa activa. Las partículas son información
   fluyendo: E → a⃗ → S → C → Δ → (mundo) → E′ ...
   ============================================================ */
(function () {
  'use strict';
  var el = document.getElementById('viz-cycle');
  if (!el || typeof THREE === 'undefined' || !window.VizCore) return;
  var V = window.VizCore, PAL = V.PAL;

  var api = V.createScene(el, { camZ: 26, camY: 10, fogDensity: 0.006 });
  var orbit = V.dragOrbit(api, { radius: 27, autoRotate: 0.05, phi: 1.0 });
  var root = new THREE.Group();
  api.scene.add(root);

  var EN = window.VIZ_LANG === 'en';
  var R = 11;
  var STAGES = EN ? [
    { n: '1 · Perception & Activation', io: 'E → a⃗', c: PAL.cyan },
    { n: '2 · Signification', io: 'a⃗ → S', c: PAL.violet },
    { n: '3 · Decision', io: 'S → C', c: PAL.magenta },
    { n: '4 · Action & Feedback', io: 'C → R, S′', c: PAL.gold },
    { n: '5 · Learning Δ', io: 'δ → ΔP, ΔA', c: PAL.green }
  ] : [
    { n: '1 · Percepción y Activación', io: 'E → a⃗', c: PAL.cyan },
    { n: '2 · Significación', io: 'a⃗ → S', c: PAL.violet },
    { n: '3 · Decisión', io: 'S → C', c: PAL.magenta },
    { n: '4 · Acción y Feedback', io: 'C → R, S′', c: PAL.gold },
    { n: '5 · Aprendizaje Δ', io: 'δ → ΔP, ΔA', c: PAL.green }
  ];

  var stageObjs = STAGES.map(function (s, i) {
    var ang = -i / STAGES.length * Math.PI * 2 + Math.PI / 2;
    var p = new THREE.Vector3(Math.cos(ang) * R, 0, Math.sin(ang) * R);
    var orb = V.glowSprite(s.c, 2.6, 0.9);
    orb.position.copy(p); root.add(orb);
    var ring = V.glowSprite(s.c, 4.4, 0.0);
    ring.position.copy(p); root.add(ring);
    var l1 = V.textSprite(s.n, { color: '#ffffff', fontSize: 32, scale: 1.0, bold: true, bg: 'rgba(8,12,28,.78)' });
    l1.position.copy(p).add(new THREE.Vector3(0, 2.5, 0)); root.add(l1);
    var l2 = V.textSprite(s.io, { color: '#9fe9ff', fontSize: 28, scale: 0.8 });
    l2.position.copy(p).add(new THREE.Vector3(0, 1.35, 0)); root.add(l2);
    return { p: p, orb: orb, ring: ring, c: s.c };
  });

  // anillo del ciclo
  var ringPts = [];
  for (var i = 0; i <= 120; i++) {
    var a = -i / 120 * Math.PI * 2 + Math.PI / 2;
    ringPts.push(new THREE.Vector3(Math.cos(a) * R, 0, Math.sin(a) * R));
  }
  var ringGeo = new THREE.BufferGeometry().setFromPoints(ringPts);
  root.add(new THREE.Line(ringGeo, new THREE.LineBasicMaterial({
    color: PAL.violet, transparent: true, opacity: 0.30, blending: THREE.AdditiveBlending, depthWrite: false
  })));

  // orbe central S
  var sOrb = V.glowSprite(PAL.violet, 4.6, 0.95);
  root.add(sOrb);
  var sCore = V.glowSprite(0xffffff, 1.8, 0.95);
  root.add(sCore);
  var sLbl = V.textSprite(EN ? "S — the agent's felt state" : 'S — el sentir del agente', { color: '#e9edfb', fontSize: 30, scale: 0.95, bg: 'rgba(8,12,28,.78)' });
  sLbl.position.set(0, -3.1, 0); root.add(sLbl);

  // radios centro ↔ etapas
  stageObjs.forEach(function (s) {
    var g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), s.p]);
    root.add(new THREE.Line(g, new THREE.LineBasicMaterial({
      color: s.c, transparent: true, opacity: 0.10, blending: THREE.AdditiveBlending, depthWrite: false
    })));
  });

  // partículas circulando
  var parts = [];
  for (var q = 0; q < 40; q++) {
    var sp = V.glowSprite(0xffffff, 0.5, 0.85);
    root.add(sp);
    parts.push({ s: sp, u: Math.random(), v: 0.05 + Math.random() * 0.05 });
  }

  var STAGE_T = 2.6; // segundos por etapa

  api.start(function (t, dt) {
    orbit(t, dt);
    var k = (t / STAGE_T) % STAGES.length;
    var active = k | 0;
    var frac = k - active;

    stageObjs.forEach(function (s, i) {
      var on = i === active;
      var target = on ? 1 : 0;
      s.ring.material.opacity += (target * (0.5 - 0.25 * frac) - s.ring.material.opacity) * 0.12;
      var rs = 4.4 + (on ? Math.sin(frac * Math.PI) * 1.6 : 0);
      s.ring.scale.set(rs, rs, 1);
      var os = 2.6 * (on ? 1.22 : 1);
      s.orb.scale.set(os, os, 1);
    });

    // color de S = color de la etapa activa (mezcla suave)
    var cur = new THREE.Color(stageObjs[active].c);
    sOrb.material.color.lerp(cur, 0.05);
    var ss = 4.6 * (1 + 0.07 * Math.sin(t * 2.2));
    sOrb.scale.set(ss, ss, 1);

    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.u = (p.u + p.v * dt) % 1;
      var a = -p.u * Math.PI * 2 + Math.PI / 2;
      var wob = Math.sin(t * 2 + i) * 0.5;
      p.s.position.set(Math.cos(a) * (R + wob), Math.sin(t * 1.3 + i * 2) * 0.5, Math.sin(a) * (R + wob));
      p.s.material.color.copy(new THREE.Color(stageObjs[(p.u * 5) | 0].c).lerp(new THREE.Color(0xffffff), 0.5));
    }
  });
})();
