/* ============================================================
   Red de Experiencia viva (hero) — nodos perceptema + pulsos
   Contenedor: #viz-network
   Los nodos altos tienden a dorado (FUP) y los bajos a rojo (FUN):
   la red es también el mapa motivacional del agente.
   ============================================================ */
(function () {
  'use strict';
  var el = document.getElementById('viz-network');
  if (!el || typeof THREE === 'undefined' || !window.VizCore) return;

  var V = window.VizCore, PAL = V.PAL;
  var api = V.createScene(el, { camZ: 34, camY: 4, fogDensity: 0.012 });

  var N = 130;
  var nodes = [];
  var group = new THREE.Group();
  api.scene.add(group);

  /* ---------- nodos ---------- */
  function nodeColor(y, rnd) {
    // gradiente motivacional: arriba FUP dorado, abajo FUN rojo, centro cian/violeta
    var c = new THREE.Color();
    var t = (y + 10) / 20; // 0..1
    if (t > 0.62) c.lerpColors(new THREE.Color(PAL.violet), new THREE.Color(PAL.gold), (t - 0.62) / 0.38);
    else if (t < 0.34) c.lerpColors(new THREE.Color(PAL.red), new THREE.Color(PAL.violet), t / 0.34);
    else c.lerpColors(new THREE.Color(PAL.cyan), new THREE.Color(PAL.violet), (t - 0.34) / 0.28);
    if (rnd < 0.12) c.set(PAL.cyan);
    return c;
  }

  for (var i = 0; i < N; i++) {
    // nube elipsoidal con clusters
    var r = 8 + Math.random() * 9;
    var th = Math.random() * Math.PI * 2;
    var ph = Math.acos(2 * Math.random() - 1);
    var p = new THREE.Vector3(
      r * Math.sin(ph) * Math.cos(th) * 1.45,
      (r * Math.cos(ph)) * 0.72,
      r * Math.sin(ph) * Math.sin(th)
    );
    var col = nodeColor(p.y, Math.random());
    var size = 0.5 + Math.random() * 0.85;
    var spr = V.glowSprite(col, size, 0.85);
    spr.position.copy(p);
    group.add(spr);
    nodes.push({
      sprite: spr, pos: p, base: size, color: col,
      act: 0,                       // nivel de activación 0..1
      phase: Math.random() * Math.PI * 2,
      links: []
    });
  }

  /* ---------- aristas (vecinos cercanos) ---------- */
  var edges = [];
  var maxD = 6.4;
  for (var a = 0; a < N; a++) {
    for (var b = a + 1; b < N; b++) {
      var d = nodes[a].pos.distanceTo(nodes[b].pos);
      if (d < maxD && Math.random() < 0.5) {
        edges.push([a, b]);
        nodes[a].links.push(b);
        nodes[b].links.push(a);
      }
    }
  }
  var ePos = new Float32Array(edges.length * 6);
  var eCol = new Float32Array(edges.length * 6);
  edges.forEach(function (e, k) {
    var A = nodes[e[0]], B = nodes[e[1]];
    ePos.set([A.pos.x, A.pos.y, A.pos.z, B.pos.x, B.pos.y, B.pos.z], k * 6);
    eCol.set([A.color.r, A.color.g, A.color.b, B.color.r, B.color.g, B.color.b], k * 6);
  });
  var eGeo = new THREE.BufferGeometry();
  eGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
  eGeo.setAttribute('color', new THREE.BufferAttribute(eCol, 3));
  var eMat = new THREE.LineBasicMaterial({
    vertexColors: true, transparent: true, opacity: 0.12,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  group.add(new THREE.LineSegments(eGeo, eMat));

  /* ---------- pulsos de activación viajando por aristas ---------- */
  var pulses = [];
  var PULSES = 26;
  for (var q = 0; q < PULSES; q++) {
    var s = V.glowSprite(0xffffff, 0.55, 0.95);
    group.add(s);
    pulses.push({ sprite: s, from: 0, to: 0, t: 2 + Math.random() * 2, speed: 0.5 });
    resetPulse(pulses[q], true);
  }
  function resetPulse(p, randomStart) {
    var from = (Math.random() * N) | 0;
    var tries = 0;
    while (!nodes[from].links.length && tries++ < 30) from = (Math.random() * N) | 0;
    if (!nodes[from].links.length) return;
    var to = nodes[from].links[(Math.random() * nodes[from].links.length) | 0];
    p.from = from; p.to = to;
    p.t = randomStart ? Math.random() : 0;
    p.speed = 0.35 + Math.random() * 0.5;
    p.sprite.material.color.copy(nodes[to].color).lerp(new THREE.Color(0xffffff), 0.55);
  }

  /* ---------- interacción: parallax con el ratón ---------- */
  var mx = 0, my = 0;
  window.addEventListener('pointermove', function (e) {
    mx = (e.clientX / window.innerWidth - 0.5);
    my = (e.clientY / window.innerHeight - 0.5);
  });

  api.start(function (t, dt) {
    group.rotation.y += dt * 0.045;
    group.rotation.x += ((my * 0.22) - group.rotation.x) * 0.03;
    group.rotation.z += ((mx * 0.1) - group.rotation.z) * 0.03;

    // respiración + decaimiento de activación
    for (var i = 0; i < N; i++) {
      var n = nodes[i];
      n.act = Math.max(0, n.act - dt * 0.8);
      var s = n.base * (1 + 0.14 * Math.sin(t * 1.4 + n.phase)) * (1 + n.act * 1.7);
      n.sprite.scale.set(s, s, 1);
      n.sprite.material.opacity = 0.62 + 0.25 * Math.sin(t * 1.1 + n.phase) * 0.5 + n.act * 0.5;
    }

    // pulsos
    for (var k = 0; k < pulses.length; k++) {
      var p = pulses[k];
      p.t += dt * p.speed;
      if (p.t >= 1) {
        nodes[p.to].act = Math.min(1, nodes[p.to].act + 0.9);   // el pulso "enciende" la memoria destino
        var nf = p.to;
        if (nodes[nf].links.length && Math.random() < 0.75) {   // sigue propagándose
          p.from = nf;
          p.to = nodes[nf].links[(Math.random() * nodes[nf].links.length) | 0];
          p.t = 0;
        } else resetPulse(p);
        continue;
      }
      var Apos = nodes[p.from].pos, Bpos = nodes[p.to].pos;
      p.sprite.position.lerpVectors(Apos, Bpos, p.t);
      var ps = 0.45 + 0.35 * Math.sin(p.t * Math.PI);
      p.sprite.scale.set(ps, ps, 1);
    }

    api.camera.position.x += (mx * 3 - api.camera.position.x) * 0.02;
    api.camera.position.y += (4 - my * 3 - api.camera.position.y) * 0.02;
    api.camera.lookAt(0, 0, 0);
  });
})();
