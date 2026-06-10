/* ============================================================
   Igualación Perceptémica — dos agentes MAS-MP comunicándose
   Contenedor: #viz-agents  (+ opcional #viz-agents-label)
   El agente A (izq.) emite una acción comunicativa C_A; el
   agente B (der.) la interpreta con SU red X_B. El color del
   orbe S_B se acerca al de S_A solo en parte: la igualación
   se co-construye iterativamente, nunca está garantizada.
   ============================================================ */
(function () {
  'use strict';
  var el = document.getElementById('viz-agents');
  if (!el || typeof THREE === 'undefined' || !window.VizCore) return;
  var V = window.VizCore, PAL = V.PAL;
  var EN = window.VIZ_LANG === 'en';
  var lblEl = document.getElementById('viz-agents-label');

  var api = V.createScene(el, { camZ: 27, camY: 5, fogDensity: 0.005 });
  var orbit = V.dragOrbit(api, { radius: 27, autoRotate: 0.03, phi: 1.25 });
  var root = new THREE.Group();
  api.scene.add(root);

  function buildAgent(cx, tint, name) {
    var g = new THREE.Group();
    g.position.x = cx;
    root.add(g);
    var nodes = [];
    for (var i = 0; i < 16; i++) {
      var p = new THREE.Vector3(
        (Math.random() - 0.5) * 7.5,
        (Math.random() - 0.5) * 6.5 - 1.5,
        (Math.random() - 0.5) * 6
      );
      var col = new THREE.Color(tint).lerp(new THREE.Color(PAL.violet), Math.random() * 0.6);
      var s = V.glowSprite(col.getHex(), 0.7 + Math.random() * 0.7, 0.75);
      s.position.copy(p);
      g.add(s);
      nodes.push({ s: s, p: p, base: s.scale.x, act: 0, ph: Math.random() * 6.28 });
    }
    // aristas internas
    for (var a = 0; a < nodes.length; a++) {
      for (var b = a + 1; b < nodes.length; b++) {
        if (nodes[a].p.distanceTo(nodes[b].p) < 4.2 && Math.random() < 0.55) {
          var geo = new THREE.BufferGeometry().setFromPoints([nodes[a].p, nodes[b].p]);
          g.add(new THREE.Line(geo, new THREE.LineBasicMaterial({
            color: tint, transparent: true, opacity: 0.10, blending: THREE.AdditiveBlending, depthWrite: false
          })));
        }
      }
    }
    // orbe S sobre el agente
    var sOrb = V.glowSprite(0xffffff, 3.0, 0.9);
    sOrb.position.set(0, 6.4, 0);
    g.add(sOrb);
    var nm = V.textSprite(name, { color: '#ffffff', fontSize: 34, scale: 1.05, bold: true, bg: 'rgba(8,12,28,.78)' });
    nm.position.set(0, -6.6, 0);
    g.add(nm);
    var sl = V.textSprite('S', { color: '#e9edfb', fontSize: 30, scale: 0.7 });
    sl.position.set(0, 8.6, 0);
    g.add(sl);
    return { g: g, nodes: nodes, sOrb: sOrb, cx: cx };
  }

  var A = buildAgent(-11, PAL.cyan, EN ? 'Agent A · sender (network X_A)' : 'Agente A · emisor (red X_A)');
  var B = buildAgent(11, PAL.magenta, EN ? 'Agent B · receiver (network X_B)' : 'Agente B · receptor (red X_B)');

  // mensajes (acción comunicativa C_A → estímulo E_B)
  var MSG = 7;
  var msgs = [];
  for (var i = 0; i < MSG; i++) {
    var m = V.glowSprite(0xffffff, 0.7, 0);
    root.add(m);
    msgs.push({ s: m, u: -i * 0.14 });
  }
  var msgCurve = V.curveBetween(new THREE.Vector3(-7.5, 1.5, 0), new THREE.Vector3(7.5, 1.5, 0), 3.4);
  var msgLbl = V.textSprite('C_A  →  E_B (multimodal)', { color: '#cfd6ff', fontSize: 28, scale: 0.85, opacity: 0.9 });
  msgLbl.position.set(0, 6.0, 0);
  root.add(msgLbl);

  // estado del episodio
  var sA = new THREE.Color().setHSL(Math.random(), 0.7, 0.6);
  var sB = new THREE.Color().setHSL(Math.random(), 0.7, 0.6);
  var round = 0, timer = 0, ROUND_T = 4.2;
  var match = 0;

  function newTopic() {
    sA.setHSL(Math.random(), 0.75, 0.62);
    sB.setHSL(Math.random(), 0.75, 0.62);
    round = 0;
  }

  api.start(function (t, dt) {
    orbit(t, dt);
    timer += dt;
    if (timer > ROUND_T) {
      timer = 0; round++;
      // B se acerca al estado de A (aprendizaje + reinterpretación)
      sB.lerp(sA, 0.45);
      if (round > 4) newTopic();
    }
    var phase = timer / ROUND_T;

    // mensajes viajan en la primera mitad de cada ronda
    msgs.forEach(function (m, i) {
      var u = phase * 2.2 - i * 0.12;
      if (u > 0 && u < 1) {
        m.s.position.copy(msgCurve.getPoint(u));
        m.s.material.opacity = Math.sin(u * Math.PI) * 0.95;
        m.s.material.color.copy(sA).lerp(new THREE.Color(0xffffff), 0.4);
      } else m.s.material.opacity = 0;
    });

    // red de B se ilumina al recibir (segunda mitad)
    var recv = phase > 0.45 && phase < 0.8;
    B.nodes.forEach(function (n, i) {
      var target = recv && (i % 3 !== 0) ? 0.9 : 0;
      n.act += (target - n.act) * dt * 3;
      var s = n.base * (1 + n.act * 1.1 + 0.1 * Math.sin(t * 1.6 + n.ph));
      n.s.scale.set(s, s, 1);
    });
    A.nodes.forEach(function (n) {
      var target = phase < 0.3 ? 0.7 : 0;
      n.act += (target - n.act) * dt * 3;
      var s = n.base * (1 + n.act * 0.9 + 0.1 * Math.sin(t * 1.6 + n.ph));
      n.s.scale.set(s, s, 1);
    });

    // orbes S
    A.sOrb.material.color.lerp(sA, 0.08);
    B.sOrb.material.color.lerp(sB, 0.08);
    var pa = 3.0 * (1 + 0.08 * Math.sin(t * 2.0));
    A.sOrb.scale.set(pa, pa, 1);
    B.sOrb.scale.set(pa, pa, 1);

    // similitud S_A ↔ S_B (distancia de color como proxy)
    var d = Math.sqrt(
      Math.pow(A.sOrb.material.color.r - B.sOrb.material.color.r, 2) +
      Math.pow(A.sOrb.material.color.g - B.sOrb.material.color.g, 2) +
      Math.pow(A.sOrb.material.color.b - B.sOrb.material.color.b, 2)
    ) / Math.sqrt(3);
    match += ((1 - d) * 100 - match) * 0.05;
    if (lblEl) lblEl.textContent = EN
      ? 'Perceptemic Matching S_A ↔ S_B: ' + match.toFixed(0) + '%  ·  exchange ' + (round + 1) + ' of 5'
      : 'Igualación perceptémica S_A ↔ S_B: ' + match.toFixed(0) + '%  ·  intercambio ' + (round + 1) + ' de 5';
  });
})();
