/* ============================================================
   VizCore — utilidades Three.js compartidas por las escenas 3D
   (THREE r128 UMD; scripts clásicos para funcionar desde file://)
   ============================================================ */
(function () {
  'use strict';
  if (typeof THREE === 'undefined') { console.warn('THREE no disponible'); return; }

  var PAL = {
    bg: 0x04060f,
    cyan: 0x38e1ff,
    violet: 0x8b7bff,
    magenta: 0xff5fa8,
    gold: 0xffc857,
    red: 0xff5e6c,
    green: 0x3ddc97,
    ink: 0xe9edfb,
    dim: 0x67718f
  };

  /* --- textura radial reutilizable para glow --- */
  var _glowTex = null;
  function glowTexture() {
    if (_glowTex) return _glowTex;
    var c = document.createElement('canvas');
    c.width = c.height = 128;
    var g = c.getContext('2d');
    var grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(0.25, 'rgba(255,255,255,.85)');
    grd.addColorStop(0.5, 'rgba(255,255,255,.25)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    _glowTex = new THREE.CanvasTexture(c);
    return _glowTex;
  }

  function glowSprite(color, size, opacity) {
    var m = new THREE.SpriteMaterial({
      map: glowTexture(),
      color: color,
      transparent: true,
      opacity: opacity === undefined ? 1 : opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    var s = new THREE.Sprite(m);
    s.scale.set(size, size, 1);
    return s;
  }

  /* --- sprite de texto (etiquetas) --- */
  function textSprite(text, opts) {
    opts = opts || {};
    var fs = opts.fontSize || 44;
    var font = (opts.bold ? '600 ' : '500 ') + fs + 'px "Space Grotesk", "Inter", sans-serif';
    var pad = 18;
    var c = document.createElement('canvas');
    var g = c.getContext('2d');
    g.font = font;
    var w = Math.ceil(g.measureText(text).width) + pad * 2;
    var h = fs + pad * 2;
    c.width = w * 2; c.height = h * 2;           // x2 para nitidez
    g = c.getContext('2d');
    g.scale(2, 2);
    g.font = font;
    g.textBaseline = 'middle';
    if (opts.bg) {
      g.fillStyle = opts.bg;
      g.beginPath();
      var r = 12;
      g.moveTo(r, 0); g.lineTo(w - r, 0); g.quadraticCurveTo(w, 0, w, r);
      g.lineTo(w, h - r); g.quadraticCurveTo(w, h, w - r, h);
      g.lineTo(r, h); g.quadraticCurveTo(0, h, 0, h - r);
      g.lineTo(0, r); g.quadraticCurveTo(0, 0, r, 0);
      g.fill();
    }
    g.fillStyle = opts.color || '#e9edfb';
    g.fillText(text, pad, h / 2 + 1);
    var tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    var mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: opts.opacity === undefined ? 1 : opts.opacity });
    var sp = new THREE.Sprite(mat);
    var scale = opts.scale || 1;
    sp.scale.set((w / h) * scale, scale, 1);
    return sp;
  }

  /* --- escena estándar --- */
  function createScene(container, opts) {
    opts = opts || {};
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (e) {
      // WebGL no disponible: degradar con elegancia, sin romper la página
      var msg = document.createElement('div');
      msg.style.cssText = 'display:flex;align-items:center;justify-content:center;height:100%;color:#67718f;font-size:.9rem;padding:2rem;text-align:center';
      msg.textContent = 'Visualización 3D no disponible (este navegador no soporta WebGL).';
      container.appendChild(msg);
      var noop = function () { return noop; };
      return { scene: { add: noop }, camera: { position: { set: noop, length: function () { return 30; } }, lookAt: noop }, renderer: { domElement: msg, setAnimationLoop: noop }, container: container, start: noop, disabled: true };
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    if (opts.fog !== false) scene.fog = new THREE.FogExp2(PAL.bg, opts.fogDensity || 0.016);

    var camera = new THREE.PerspectiveCamera(
      opts.fov || 50,
      container.clientWidth / container.clientHeight,
      0.1, 600
    );
    camera.position.set(0, opts.camY === undefined ? 6 : opts.camY, opts.camZ === undefined ? 30 : opts.camZ);
    camera.lookAt(0, 0, 0);

    function onResize() {
      var w = container.clientWidth, h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', onResize);

    /* render solo cuando es visible (varias escenas por página) */
    var visible = true;
    if ('IntersectionObserver' in window) {
      visible = false;
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { visible = e.isIntersecting; });
      }, { threshold: 0.02 }).observe(container);
    }

    var clock = new THREE.Clock();
    var api = {
      scene: scene, camera: camera, renderer: renderer, container: container,
      onFrame: null,
      start: function (fn) {
        api.onFrame = fn;
        renderer.setAnimationLoop(function () {
          if (!visible) return;
          var dt = Math.min(clock.getDelta(), 0.05);
          var t = clock.elapsedTime;
          if (api.onFrame) api.onFrame(t, dt);
          renderer.render(scene, camera);
        });
      }
    };
    return api;
  }

  /* --- órbita por arrastre, simple y suave --- */
  function dragOrbit(api, opts) {
    opts = opts || {};
    var el = api.renderer.domElement;
    var radius = opts.radius || api.camera.position.length();
    var theta = opts.theta === undefined ? 0 : opts.theta;
    var phi = opts.phi === undefined ? 1.25 : opts.phi;      // ~desde arriba ligero
    var targetTheta = theta, targetPhi = phi;
    var auto = opts.autoRotate === undefined ? 0.06 : opts.autoRotate;
    var down = false, px = 0, py = 0;
    var minPhi = opts.minPhi || 0.35, maxPhi = opts.maxPhi || 2.6;
    var target = opts.target || new THREE.Vector3(0, 0, 0);

    el.style.cursor = 'grab';
    el.addEventListener('pointerdown', function (e) { down = true; px = e.clientX; py = e.clientY; el.style.cursor = 'grabbing'; });
    window.addEventListener('pointerup', function () { down = false; el.style.cursor = 'grab'; });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      targetTheta -= (e.clientX - px) * 0.005;
      targetPhi -= (e.clientY - py) * 0.004;
      targetPhi = Math.max(minPhi, Math.min(maxPhi, targetPhi));
      px = e.clientX; py = e.clientY;
    });
    el.addEventListener('wheel', function (e) {
      if (opts.zoom === false) return;
      e.preventDefault();
      radius *= (1 + Math.sign(e.deltaY) * 0.07);
      radius = Math.max(opts.minR || 8, Math.min(opts.maxR || 90, radius));
    }, { passive: false });

    return function update(t, dt) {
      if (!down) targetTheta += auto * dt;
      theta += (targetTheta - theta) * 0.08;
      phi += (targetPhi - phi) * 0.08;
      api.camera.position.set(
        target.x + radius * Math.sin(phi) * Math.sin(theta),
        target.y + radius * Math.cos(phi),
        target.z + radius * Math.sin(phi) * Math.cos(theta)
      );
      api.camera.lookAt(target);
    };
  }

  /* --- línea curva entre dos puntos (arco suave) --- */
  function curveBetween(a, b, lift) {
    var mid = a.clone().add(b).multiplyScalar(0.5);
    var dir = mid.clone().normalize();
    mid.add(dir.multiplyScalar(lift === undefined ? 1.2 : lift));
    return new THREE.QuadraticBezierCurve3(a, mid, b);
  }

  function lineFromCurve(curve, color, opacity, segments) {
    var pts = curve.getPoints(segments || 24);
    var geo = new THREE.BufferGeometry().setFromPoints(pts);
    var mat = new THREE.LineBasicMaterial({
      color: color, transparent: true,
      opacity: opacity === undefined ? 0.35 : opacity,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    return new THREE.Line(geo, mat);
  }

  window.VizCore = {
    PAL: PAL,
    createScene: createScene,
    glowSprite: glowSprite,
    textSprite: textSprite,
    dragOrbit: dragOrbit,
    curveBetween: curveBetween,
    lineFromCurve: lineFromCurve
  };
})();
