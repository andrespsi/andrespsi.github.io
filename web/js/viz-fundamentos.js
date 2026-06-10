/* ============================================================
   Escenas de Fundamentos:
   #viz-space — Espacio de Significación S (Valencia/Arousal/Control)
   #viz-trees — Árboles motivacionales FUP / FUN
   ============================================================ */
(function () {
  'use strict';
  if (typeof THREE === 'undefined' || !window.VizCore) return;
  var V = window.VizCore, PAL = V.PAL;
  var EN = window.VIZ_LANG === 'en';

  /* ==================== ESPACIO S ==================== */
  (function () {
    var el = document.getElementById('viz-space');
    if (!el) return;
    var api = V.createScene(el, { camZ: 26, camY: 8, fogDensity: 0.004 });
    var orbit = V.dragOrbit(api, { radius: 26, autoRotate: 0.07, phi: 1.18, theta: 0.6 });
    var root = new THREE.Group();
    api.scene.add(root);
    var S = 9; // medio-lado del cubo (escala 1.0 = 9 unidades)

    function axis(dir, color, label) {
      var pts = [dir.clone().multiplyScalar(-S), dir.clone().multiplyScalar(S)];
      var geo = new THREE.BufferGeometry().setFromPoints(pts);
      root.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: 0.7 })));
      var lbl = V.textSprite(label, { color: '#' + new THREE.Color(color).getHexString(), fontSize: 34, scale: 1.05, bold: true });
      lbl.position.copy(dir.clone().multiplyScalar(S + 1.8));
      root.add(lbl);
      var tip = V.glowSprite(color, 0.9, 0.9);
      tip.position.copy(dir.clone().multiplyScalar(S));
      root.add(tip);
    }
    axis(new THREE.Vector3(1, 0, 0), PAL.gold, EN ? 'Valence +' : 'Valencia +');
    axis(new THREE.Vector3(0, 1, 0), PAL.cyan, 'Arousal +');
    axis(new THREE.Vector3(0, 0, 1), PAL.green, 'Control +');

    // rejilla tenue en el plano Valencia-Control
    var grid = new THREE.GridHelper(S * 2, 10, 0x223055, 0x16203d);
    grid.material.transparent = true; grid.material.opacity = 0.35;
    root.add(grid);

    // emociones como puntos [valencia, arousal, control]
    var EMOS = EN ? [
      ['serenity',  +0.6, -0.5, +0.7, PAL.green],
      ['euphoria',  +0.9, +0.8, +0.5, PAL.gold],
      ['curiosity', +0.5, +0.4, +0.3, PAL.cyan],
      ['nostalgia', +0.25, -0.4, +0.1, 0xf0abfc],
      ['boredom',   -0.25, -0.7, +0.2, 0x94a3b8],
      ['sadness',   -0.6, -0.55, -0.3, 0x60a5fa],
      ['anger',     -0.7, +0.8, +0.4, 0xfb7185],
      ['anxiety',   -0.5, +0.7, -0.6, PAL.red],
      ['panic',     -0.9, +0.95, -0.9, 0xff2d55],
      ['awe',       +0.7, +0.6, -0.2, PAL.violet]
    ] : [
      ['serenidad',   +0.6, -0.5, +0.7, PAL.green],
      ['euforia',     +0.9, +0.8, +0.5, PAL.gold],
      ['curiosidad',  +0.5, +0.4, +0.3, PAL.cyan],
      ['nostalgia',   +0.25, -0.4, +0.1, 0xf0abfc],
      ['aburrimiento',-0.25, -0.7, +0.2, 0x94a3b8],
      ['tristeza',    -0.6, -0.55, -0.3, 0x60a5fa],
      ['ira',         -0.7, +0.8, +0.4, 0xfb7185],
      ['ansiedad',    -0.5, +0.7, -0.6, PAL.red],
      ['pánico',      -0.9, +0.95, -0.9, 0xff2d55],
      ['asombro',     +0.7, +0.6, -0.2, PAL.violet]
    ];
    EMOS.forEach(function (e) {
      var p = new THREE.Vector3(e[1] * S, e[2] * S, e[3] * S);
      var orb = V.glowSprite(e[4], 1.5, 0.95);
      orb.position.copy(p);
      root.add(orb);
      var lbl = V.textSprite(e[0], { color: '#dfe6ff', fontSize: 30, scale: 0.85 });
      lbl.position.copy(p).add(new THREE.Vector3(0, 1.1, 0));
      root.add(lbl);
      // sombra vertical hasta el plano (lectura de profundidad)
      var sh = new THREE.BufferGeometry().setFromPoints([p, new THREE.Vector3(p.x, 0, p.z)]);
      root.add(new THREE.Line(sh, new THREE.LineBasicMaterial({ color: 0x3b4a78, transparent: true, opacity: 0.3 })));
    });

    // Trayectoria del episodio de Marco: estado S inicial → S' tras actuar
    var sA = new THREE.Vector3(-0.47 * S, 0.57 * S, -0.17 * S);  // concentración ansiosa
    var sB = new THREE.Vector3(+0.20 * S, 0.30 * S, +0.80 * S);  // alivio y control
    var curve = V.curveBetween(sA, sB, 2.2);
    root.add(V.lineFromCurve(curve, 0xffffff, 0.5, 50));
    var mk = V.glowSprite(0xffffff, 1.7, 1);
    root.add(mk);
    var la = V.textSprite(EN ? 'S (before)' : 'S (antes)', { color: '#ffb4bb', fontSize: 30, scale: 0.85, bg: 'rgba(10,14,30,.7)' });
    la.position.copy(sA).add(new THREE.Vector3(0, 1.3, 0)); root.add(la);
    var lb = V.textSprite(EN ? "S′ (after)" : "S′ (después)", { color: '#b1f4d8', fontSize: 30, scale: 0.85, bg: 'rgba(10,14,30,.7)' });
    lb.position.copy(sB).add(new THREE.Vector3(0, 1.3, 0)); root.add(lb);

    api.start(function (t, dt) {
      orbit(t, dt);
      var k = (Math.sin(t * 0.6) + 1) / 2;
      mk.position.copy(curve.getPoint(k));
      var s = 1.4 + 0.5 * Math.sin(t * 3);
      mk.scale.set(s, s, 1);
    });
  })();

  /* ==================== ÁRBOLES FUP / FUN ==================== */
  (function () {
    var el = document.getElementById('viz-trees');
    if (!el) return;
    var api = V.createScene(el, { camZ: 30, camY: 2, fogDensity: 0.010 });
    var orbit = V.dragOrbit(api, { radius: 30, autoRotate: 0.09, phi: 1.45 });
    var root = new THREE.Group();
    api.scene.add(root);

    // origen ("punto cero" motivacional)
    var origin = V.glowSprite(0xffffff, 2.6, 1);
    root.add(origin);
    var oLbl = V.textSprite(EN ? 'origin · neutral percepteme' : 'origen · perceptema neutro', { color: '#cfd6ff', fontSize: 30, scale: 0.9, bg: 'rgba(10,14,30,.7)' });
    oLbl.position.set(0, 0, 4.5);
    root.add(oLbl);

    var fupLbl = V.textSprite(EN ? 'UPE — well-being · growth' : 'FUP — bienestar · crecimiento', { color: '#ffd97a', fontSize: 36, scale: 1.2, bold: true });
    fupLbl.position.set(0, 13.4, 0); root.add(fupLbl);
    var funLbl = V.textSprite(EN ? 'UNE — threat · harm' : 'FUN — amenaza · daño', { color: '#ff8b96', fontSize: 36, scale: 1.2, bold: true });
    funLbl.position.set(0, -13.4, 0); root.add(funLbl);

    var nodesT = [];
    function branch(from, dirY, depth, colorA, colorB) {
      if (depth > 4) return;
      var kids = depth === 0 ? 3 : (1 + (Math.random() * 2.4 | 0));
      for (var i = 0; i < kids; i++) {
        var len = 3.4 - depth * 0.45 + Math.random() * 1.1;
        var ang = Math.random() * Math.PI * 2;
        var spread = 0.5 + depth * 0.35;
        var to = from.clone().add(new THREE.Vector3(
          Math.cos(ang) * spread * len * 0.55,
          dirY * len * (0.75 + Math.random() * 0.3),
          Math.sin(ang) * spread * len * 0.55
        ));
        var col = new THREE.Color(colorA).lerp(new THREE.Color(colorB), depth / 4);
        var line = V.lineFromCurve(V.curveBetween(from, to, 0.5), col.getHex(), 0.4, 14);
        root.add(line);
        var esfu = Math.min(1, (depth + 1) / 4 + Math.random() * 0.25); // |ESFU| crece hacia las ramas extremas
        var orb = V.glowSprite(col.getHex(), 0.8 + esfu * 1.1, 0.55 + esfu * 0.4);
        orb.position.copy(to);
        root.add(orb);
        nodesT.push({ s: orb, base: 0.8 + esfu * 1.1, ph: Math.random() * 6.28 });
        branch(to, dirY, depth + 1, colorA, colorB);
      }
    }
    var O = new THREE.Vector3(0, 0, 0);
    branch(O, +1, 0, PAL.violet, PAL.gold);   // árbol FUP
    branch(O, -1, 0, PAL.violet, PAL.red);    // árbol FUN

    api.start(function (t, dt) {
      orbit(t, dt);
      root.rotation.y += dt * 0.02;
      for (var i = 0; i < nodesT.length; i++) {
        var n = nodesT[i];
        var s = n.base * (1 + 0.16 * Math.sin(t * 1.5 + n.ph));
        n.s.scale.set(s, s, 1);
      }
      var os = 2.6 * (1 + 0.08 * Math.sin(t * 2));
      origin.scale.set(os, os, 1);
    });
  })();
})();
