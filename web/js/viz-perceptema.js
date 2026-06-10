/* ============================================================
   Anatomía 3D de un Perceptema — núcleo + módulos sensoriales
   Contenedor: #viz-perceptema
   Cada módulo orbita el núcleo P_i. El halo de color de cada
   módulo es su significación intrínseca s⃗_(i,mod):
   dorado/verde = valencia positiva · rojo = negativa.
   Ejemplo cargado: la montaña rusa (ambivalencia afectiva).
   ============================================================ */
(function () {
  'use strict';
  var el = document.getElementById('viz-perceptema');
  if (!el || typeof THREE === 'undefined' || !window.VizCore) return;

  var V = window.VizCore, PAL = V.PAL;
  var EN = window.VIZ_LANG === 'en';
  var api = V.createScene(el, { camZ: 24, camY: 5, fogDensity: 0.008 });
  var orbit = V.dragOrbit(api, { radius: 24, autoRotate: 0.10, phi: 1.15 });

  var root = new THREE.Group();
  api.scene.add(root);

  /* ---------- núcleo P_i ---------- */
  var core = V.glowSprite(PAL.violet, 5.2, 0.95);
  root.add(core);
  var core2 = V.glowSprite(0xffffff, 2.0, 0.9);
  root.add(core2);
  var coreLabel = V.textSprite(EN ? 'Pᵢ  ·  the experience' : 'Pᵢ  ·  la experiencia', { color: '#ffffff', fontSize: 40, scale: 1.5, bold: true });
  coreLabel.position.set(0, -2.6, 0);
  root.add(coreLabel);

  /* ---------- módulos: [nombre, color, valencia s, radio órbita, velocidad] ----------
     Montaña rusa: visual positivo (vistas), auditivo positivo (risas),
     interoceptivo MUY negativo (vértigo, náusea), propioceptivo negativo leve. */
  var MODS = [
    { n: EN ? 'visual' : 'visual',                 c: PAL.cyan,    val: +0.7, r: 8.5,  sp: 0.30, y: 2.4 },
    { n: EN ? 'auditory' : 'auditivo',             c: PAL.violet,  val: +0.5, r: 9.5,  sp: -0.24, y: 0.6 },
    { n: EN ? 'tactile' : 'táctil',                c: 0x7dd3fc,    val: +0.2, r: 10.4, sp: 0.20, y: -1.4 },
    { n: EN ? 'olfactory' : 'olfativo',            c: 0xa78bfa,    val: 0.0,  r: 8.0,  sp: -0.34, y: -2.6 },
    { n: EN ? 'gustatory' : 'gustativo',           c: 0xf0abfc,    val: 0.0,  r: 9.0,  sp: 0.27, y: 3.4 },
    { n: EN ? 'interoceptive' : 'interoceptivo',   c: PAL.red,     val: -0.8, r: 10.8, sp: -0.18, y: -3.2 },
    { n: EN ? 'proprioceptive' : 'propioceptivo',  c: 0xfb923c,    val: -0.3, r: 9.8,  sp: 0.22, y: 1.6 },
    { n: EN ? 'conceptual' : 'conceptual',         c: PAL.gold,    val: +0.4, r: 11.6, sp: -0.15, y: 4.0 },
    { n: EN ? 'linguistic' : 'lingüístico',        c: PAL.green,   val: +0.1, r: 12.2, sp: 0.13, y: -4.2 }
  ];

  function valColor(v) {
    if (v > 0.05) return new THREE.Color(PAL.gold).lerp(new THREE.Color(PAL.green), 0.35);
    if (v < -0.05) return new THREE.Color(PAL.red);
    return new THREE.Color(PAL.dim);
  }

  var modules = MODS.map(function (m, i) {
    var g = new THREE.Group();
    // prototipo p⃗ (orbe del módulo)
    var orb = V.glowSprite(m.c, 2.0, 0.95);
    g.add(orb);
    // halo de significación s⃗ (anillo de color por valencia)
    var halo = V.glowSprite(valColor(m.val), 3.1 * (0.55 + Math.abs(m.val) * 0.8), 0.4 + Math.abs(m.val) * 0.45);
    g.add(halo);
    // etiqueta
    var sign = m.val > 0.05 ? ' +' : (m.val < -0.05 ? ' −' : ' ·');
    var lbl = V.textSprite(m.n + sign, { color: '#dfe6ff', fontSize: 34, scale: 0.95 });
    lbl.position.set(0, 1.55, 0);
    g.add(lbl);

    // línea al núcleo
    var geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
    var line = new THREE.Line(geo, new THREE.LineBasicMaterial({
      color: m.c, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    root.add(line);
    root.add(g);
    return { g: g, line: line, m: m, ang: (i / MODS.length) * Math.PI * 2, halo: halo, orb: orb };
  });

  /* ---------- satélites w, C, t ---------- */
  var meta = new THREE.Group();
  root.add(meta);
  var wLbl = V.textSprite(EN ? 'w = weight · accessibility' : 'w = peso · accesibilidad', { color: '#ffd97a', fontSize: 30, scale: 0.85, bg: 'rgba(10,14,30,.72)' });
  wLbl.position.set(0, 7.6, 0); meta.add(wLbl);
  var cLbl = V.textSprite(EN ? 'C = behavioral tendencies' : 'C = tendencias de acción', { color: '#aef0ff', fontSize: 30, scale: 0.85, bg: 'rgba(10,14,30,.72)' });
  cLbl.position.set(0, 6.4, 0); meta.add(cLbl);
  var tLbl = V.textSprite(EN ? 't = timestamp' : 't = marca temporal', { color: '#cfd6ff', fontSize: 30, scale: 0.85, bg: 'rgba(10,14,30,.72)' });
  tLbl.position.set(0, 5.2, 0); meta.add(tLbl);

  api.start(function (t, dt) {
    orbit(t, dt);
    var pulse = 1 + 0.06 * Math.sin(t * 1.6);
    core.scale.set(5.2 * pulse, 5.2 * pulse, 1);
    core2.scale.set(2.0 * pulse, 2.0 * pulse, 1);

    modules.forEach(function (mo) {
      mo.ang += mo.m.sp * dt * 0.55;
      var x = Math.cos(mo.ang) * mo.m.r;
      var z = Math.sin(mo.ang) * mo.m.r;
      var y = mo.m.y + Math.sin(t * 0.7 + mo.ang) * 0.35;
      mo.g.position.set(x, y, z);
      var pos = mo.line.geometry.attributes.position.array;
      pos[0] = 0; pos[1] = 0; pos[2] = 0;
      pos[3] = x; pos[4] = y; pos[5] = z;
      mo.line.geometry.attributes.position.needsUpdate = true;
      var hp = 1 + 0.12 * Math.sin(t * 2.1 + mo.ang * 3);
      var hs = 3.1 * (0.55 + Math.abs(mo.m.val) * 0.8) * hp;
      mo.halo.scale.set(hs, hs, 1);
    });
  });
})();
