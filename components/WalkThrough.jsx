'use client';
/* "Welcome to the jungle" — the scroll-driven walk that opens the home page.
   Above the canopy at sunrise -> down through the mist -> along the forest path -> through the
   leaves to the lion, which is the first frame of the hero, so the walk dissolves straight into it.
   Drawn with WebGL (depth-map parallax on still photographs), no video. */
import React, { useEffect, useRef } from 'react';
import WaIcon from './WaIcon';

const ART = {
  canopy: { src: '/assets/img/canopy.webp', dm: '/assets/walk/dm_walk_canopy.webp', a: 1920 / 1076 },
  path: { src: '/assets/img/plate.webp', dm: '/assets/walk/dm_plate.webp', a: 1920 / 1084 },
  pathM: { src: '/assets/img/plateM.webp', dm: '/assets/walk/dm_plateM.webp', a: 608 / 1080 },
  lion: { src: '/assets/walk/walk_lion.webp', dm: '/assets/walk/dm_walk_lion.webp', a: 1280 / 720 },
  lionM: { src: '/assets/walk/walk_lionM.webp', dm: '/assets/walk/dm_walk_lionM.webp', a: 432 / 768 },
};

const LINES = [
  { t: 'Every living thing here has a purpose.', a: 0.34, b: 0.47 },
  { t: 'Every path is chosen. Nothing grows by accident.', a: 0.5, b: 0.63 },
  { t: 'Out here, strategy, creativity and data grow together.', a: 0.66, b: 0.77 },
  { t: 'Come closer. The guardian has something to tell you.', a: 0.885, b: 0.985 },
];

/* foliage that slides past at the edges while walking: side, start, end, x, y, size, tilt, kind */
const PASS = [
  [-1, 0.33, 0.47, 16, 104, 58, -14, 0], [1, 0.36, 0.5, 84, 106, 62, 18, 1],
  [-1, 0.44, 0.58, 20, 108, 54, -24, 1], [1, 0.49, 0.63, 80, 104, 58, 22, 0],
  [-1, 0.55, 0.69, 14, 106, 64, -8, 1], [1, 0.6, 0.74, 86, 108, 60, 12, 1],
  [-1, 0.66, 0.79, 18, 104, 56, -20, 0], [1, 0.7, 0.82, 82, 106, 62, 10, 0],
];

function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function ss(a, b, v) { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }
function mix(a, b, t) { return a + (b - a) * t; }

/* a fern frond as one filled path (stem plus tapering leaflets), drawn pointing up from (0,0) */
function frond(len, lean, seed) {
  let r = seed;
  const rnd = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
  const pts = [];
  const n = 26;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push([lean * t * t * len, -t * len]);
  }
  let d = '';
  for (let i = 1; i < n; i++) {
    const t = i / n, [x, y] = pts[i];
    const [nx, ny] = pts[i + 1];
    const ang = Math.atan2(ny - y, nx - x);
    const w = len * 0.2 * Math.sin(Math.PI * Math.min(1, t * 1.15)) * (1 - t * 0.55);
    for (const side of [-1, 1]) {
      const a = ang + side * (1.05 + rnd() * 0.15) - side * t * 0.35;
      const ex = x + Math.cos(a) * w, ey = y + Math.sin(a) * w;
      const ca = ang + side * 0.45, cw = w * 0.42;
      const c1x = x + Math.cos(ca) * cw * 1.2, c1y = y + Math.sin(ca) * cw * 1.2;
      const c2x = (x + ex) / 2 + Math.cos(a + side * 0.9) * w * 0.16, c2y = (y + ey) / 2 + Math.sin(a + side * 0.9) * w * 0.16;
      d += `M${x.toFixed(1)} ${y.toFixed(1)}Q${c1x.toFixed(1)} ${c1y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}Q${c2x.toFixed(1)} ${c2y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}Z`;
    }
  }
  const sw = Math.max(2, len * 0.012);
  d += `M${-sw} 0`;
  for (let i = 0; i <= n; i++) d += `L${(pts[i][0] - sw * (1 - i / n)).toFixed(1)} ${pts[i][1].toFixed(1)}`;
  for (let i = n; i >= 0; i--) d += `L${(pts[i][0] + sw * (1 - i / n)).toFixed(1)} ${pts[i][1].toFixed(1)}`;
  return d + 'Z';
}

const FRONDS = [frond(400, 0.18, 7), frond(400, -0.26, 19)];
const CURTAIN = [frond(400, 0.32, 31), frond(400, -0.3, 43), frond(400, 0.05, 59)];

const VS = 'attribute vec2 p;varying vec2 vS;void main(){vS=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;
varying vec2 vS;
uniform sampler2D uImg,uDep;
uniform vec2 uRes,uF,uOff,uL;
uniform float uIA,uZ,uDz,uT,uFog,uRay,uExp,uVig,uWarm;
uniform vec3 uFogC;
vec2 cover(vec2 s){float sa=uRes.x/uRes.y;vec2 uv=s;if(sa>uIA)uv.y=.5+(s.y-.5)*(uIA/sa);else uv.x=.5+(s.x-.5)*(sa/uIA);return uv;}
void main(){
  vec2 s=vS;
  vec2 sp=uF+(s-uF)/uZ;
  float d=texture2D(uDep,cover(sp)).r;
  for(int i=0;i<3;i++){sp=uF+(s-uF)/(uZ*(1.+uDz*d))+uOff*(d-.5);d=texture2D(uDep,cover(sp)).r;}
  vec3 c=texture2D(uImg,cover(sp)).rgb;
  float far=(1.-d)*(1.-d);
  c=mix(c,uFogC,uFog*far);
  vec2 q=s-uL;float ar=uRes.x/uRes.y;float r=length(vec2(q.x*ar,q.y));
  float an=atan(q.y,q.x*ar);
  float st=.5+.5*sin(an*9.+sin(an*3.+uT*.18)*1.6+uT*.06);
  st=st*st*(.62+.38*sin(an*4.-uT*.05));
  float ray=uRay*st*smoothstep(1.3,.05,r)*smoothstep(-.02,.3,q.y)*(1.-d*.6);
  c+=vec3(1.,.86,.62)*ray*.32;
  c=mix(c,c*vec3(1.08,.98,.86),uWarm);
  c*=uExp;
  vec2 v=s-.5;c*=1.-uVig*dot(v,v)*1.7;
  gl_FragColor=vec4(c,1.);
}`;

function makeGL(cv) {
  let gl = null;
  try { gl = cv.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' }); } catch (err) { gl = null; }
  if (!gl) return null;
  function sh(type, src) {
    const o = gl.createShader(type);
    gl.shaderSource(o, src); gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { throw new Error(gl.getShaderInfoLog(o) || 'shader'); }
    return o;
  }
  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  } catch (err) { return null; }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {};
  ['uImg', 'uDep', 'uRes', 'uF', 'uOff', 'uL', 'uIA', 'uZ', 'uDz', 'uT', 'uFog', 'uRay', 'uExp', 'uVig', 'uWarm', 'uFogC'].forEach((n) => { U[n] = gl.getUniformLocation(prog, n); });
  gl.uniform1i(U.uImg, 0);
  gl.uniform1i(U.uDep, 1);
  return { gl, U, prog, buf };
}

function texFrom(gl, img) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  return t;
}

function loadImg(src) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.decoding = 'async';
    im.onload = () => { (im.decode ? im.decode() : Promise.resolve()).then(() => res(im), () => res(im)); };
    im.onerror = rej;
    im.src = src;
  });
}

/* camera for every point of the walk (p = 0..1 over the walk) */
function shot(p, t, portrait) {
  const out = { layer: 'canopy', Z: 1, Dz: 0, F: [0.5, 0.5], off: [0, 0], fog: 0, fogC: [0.78, 0.72, 0.6], ray: 0, L: [0.5, 0.2], exp: 1, vig: 0.35, warm: 0 };
  const breathe = [Math.sin(t * 0.43) * 0.004, Math.sin(t * 0.31 + 1.3) * 0.003];
  if (p < 0.295) {
    // above the canopy at sunrise, then dropping into it
    const q = clamp(p / 0.295), e = q * q * (3 - 2 * q);
    out.layer = 'canopy';
    out.Z = 1.03 + e * 1.25 + q * q * q * 0.9;
    out.Dz = 0.15 + e * 0.9;
    out.F = [0.5, mix(0.52, 0.8, e)];
    out.off = [breathe[0] + Math.sin(t * 0.2) * 0.006, breathe[1] - e * 0.02];
    out.fog = 0.25 + e * 0.5; out.fogC = [0.93, 0.8, 0.62];
    out.ray = 0.22 * (1 - e); out.L = portrait ? [0.5, 0.16] : [0.72, 0.17];
    out.exp = 1.02; out.warm = 0.25 * (1 - e); out.vig = 0.4;
  } else if (p < 0.865) {
    // walking the forest path: steady dolly forward with footsteps
    const q = clamp((p - 0.295) / (0.865 - 0.295));
    const steps = q * 15;
    const bob = Math.abs(Math.sin(steps * Math.PI)) * 0.006;
    out.layer = 'path';
    out.Z = 1.06 + q * 1.05;
    out.Dz = 0.55 + q * 0.25;
    out.F = portrait ? [0.56, 0.5] : [0.62, 0.48];
    out.off = [breathe[0] + Math.sin(steps * Math.PI * 0.5) * 0.006, breathe[1] - bob];
    out.fog = 0.45 * (1 - q * 0.5); out.fogC = [0.62, 0.68, 0.48];
    out.ray = 0.75; out.L = portrait ? [0.62, 0.08] : [0.74, 0.06];
    out.exp = 1.0; out.warm = 0.12; out.vig = 0.55;
  } else {
    // through the leaves to the lion, settling exactly on the hero's first frame
    const q = clamp((p - 0.865) / (1 - 0.865)), e = 1 - Math.pow(1 - q, 3);
    const k = 1 - e;
    out.layer = 'lion';
    out.Z = 1.02 + 0.2 * k;
    out.Dz = 0.3 * k;
    out.F = [0.5, 0.42];
    out.off = [breathe[0] * k, breathe[1] * k];
    out.fog = 0.25 * k; out.fogC = [0.6, 0.66, 0.5];
    out.ray = 0.45 * k; out.L = portrait ? [0.6, 0.05] : [0.7, 0.04];
    out.exp = 1; out.warm = 0; out.vig = 0.4 * k;
  }
  return out;
}

export default function WalkThrough({ live, reduce, wa }) {
  const secRef = useRef(null);
  const pinRef = useRef(null);
  const cvRef = useRef(null);
  const anim = !!live && !reduce;

  useEffect(() => {
    if (!anim) return undefined;
    const sec = secRef.current, pin = pinRef.current, cv = cvRef.current;
    if (!sec || !pin || !cv) return undefined;
    let alive = true, raf = 0, visible = true, last = '';
    const portraitNow = () => window.innerWidth / Math.max(1, window.innerHeight) < 0.9;
    let portrait = portraitNow();
    const G = makeGL(cv);
    const tex = {};
    const want = () => (portrait ? ['canopy', 'pathM', 'lionM'] : ['canopy', 'path', 'lion']);
    const imgs = {};
    const layerEls = {};
    pin.querySelectorAll('[data-layer]').forEach((el) => { layerEls[el.getAttribute('data-layer')] = el; });
    const pass = Array.prototype.slice.call(pin.querySelectorAll('.walk-pass'));
    const curtain = Array.prototype.slice.call(pin.querySelectorAll('.walk-cur'));
    const lines = Array.prototype.slice.call(pin.querySelectorAll('.walk-line'));
    const bar = pin.querySelector('.walk-bar i');

    function load(key) {
      if (imgs[key]) return;
      const A = ART[key];
      imgs[key] = Promise.all([loadImg(A.src), loadImg(A.dm)]).then(([im, dm]) => {
        if (!alive || !G) return;
        tex[key] = { im: texFrom(G.gl, im), dm: texFrom(G.gl, dm), a: A.a };
        last = '';
        kick();
      }).catch(() => { imgs[key] = null; });
    }
    want().forEach(load);

    function put(el, prop, val) { if (el && el.style.getPropertyValue(prop) !== val) el.style.setProperty(prop, val); }

    function draw(now) {
      const t = now / 1000;
      const vh = pin.offsetHeight || window.innerHeight;
      const r = sec.getBoundingClientRect();
      const C = Math.max(1, sec.offsetHeight - 2 * vh);
      const y = -r.top;
      const p = clamp(y / C);
      const fade = clamp((y - C) / vh);
      const pt = portraitNow();
      if (pt !== portrait) { portrait = pt; want().forEach(load); }

      // DOM layers: title, mist, captions, foliage, progress
      put(pin, 'opacity', fade > 0 ? (1 - fade).toFixed(3) : '');
      pin.classList.toggle('gone', fade >= 0.999);
      put(pin, '--title', (1 - ss(0.035, 0.13, p)).toFixed(3));
      const mist = Math.max(ss(0.18, 0.285, p) * (1 - ss(0.3, 0.43, p)), 0);
      put(pin, '--mist', mist.toFixed(3));
      const cIn = ss(0.775, 0.85, p), cOut = ss(0.875, 0.965, p);
      put(pin, '--dark', (cIn * (1 - cOut) * 0.92).toFixed(3));
      if (bar) put(bar, 'transform', 'scaleX(' + p.toFixed(4) + ')');
      put(pin, '--ui', (ss(0.02, 0.06, p) * (1 - ss(0.95, 1, p))).toFixed(3));
      put(pin, '--vigo', (1 - ss(0.88, 0.99, p)).toFixed(3));
      put(pin, '--foot', (1 - ss(0.955, 0.995, p)).toFixed(3));
      put(pin, '--p', p.toFixed(4));
      for (let i = 0; i < lines.length; i++) {
        const L = LINES[i], a = ss(L.a, L.a + 0.03, p) * (1 - ss(L.b - 0.03, L.b, p));
        put(lines[i], 'opacity', a.toFixed(3));
        put(lines[i], 'transform', 'translate3d(0,' + ((1 - a) * (p < L.a + 0.03 ? 18 : -18)).toFixed(1) + 'px,0)');
      }
      for (let i = 0; i < pass.length; i++) {
        const [side, a, b, , , , tilt] = PASS[i];
        const q = clamp((p - a) / (b - a));
        const on = p > a - 0.01 && p < b + 0.01;
        if (!on) { put(pass[i], 'visibility', 'hidden'); continue; }
        put(pass[i], 'visibility', 'visible');
        const sc = 0.45 + q * q * 2.4;
        const tx = side * q * q * 42;
        const op = ss(0, 0.12, q) * (1 - ss(0.88, 1, q));
        put(pass[i], 'opacity', op.toFixed(3));
        put(pass[i], 'transform', 'translate3d(' + tx.toFixed(2) + 'vw,' + (q * q * 10).toFixed(2) + 'vh,0) rotate(' + (tilt + side * q * 18).toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')');
      }
      for (let i = 0; i < curtain.length; i++) {
        const side = i === 0 ? -1 : i === 1 ? 1 : 0;
        const k = cIn * (1 - cOut);
        if (k <= 0.001) { put(curtain[i], 'visibility', 'hidden'); continue; }
        put(curtain[i], 'visibility', 'visible');
        const away = cOut > 0 ? cOut : 0;
        const x = side === 0 ? 0 : side * (1 - cIn) * 60 + side * away * 70;
        const yv = side === 0 ? (1 - cIn) * 70 + away * 80 : 0;
        put(curtain[i], 'transform', 'translate3d(' + x.toFixed(2) + 'vw,' + yv.toFixed(2) + 'vh,0) rotate(' + (side * (18 - cIn * 10)).toFixed(1) + 'deg)');
      }

      // the scene
      const S = shot(p, t, portrait);
      const key = S.layer === 'canopy' ? 'canopy' : S.layer === 'path' ? (portrait ? 'pathM' : 'path') : (portrait ? 'lionM' : 'lion');
      if (G && tex[key]) {
        const gl = G.gl, U = G.U;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        let W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr);
        const maxPx = 2.4e6;
        if (W * H > maxPx) { const kk = Math.sqrt(maxPx / (W * H)); W = Math.round(W * kk); H = Math.round(H * kk); }
        if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
        const T = tex[key];
        gl.viewport(0, 0, W, H);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.im);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T.dm);
        gl.uniform2f(U.uRes, W, H);
        gl.uniform1f(U.uIA, T.a);
        gl.uniform2f(U.uF, S.F[0], S.F[1]);
        gl.uniform1f(U.uZ, S.Z);
        gl.uniform1f(U.uDz, S.Dz);
        gl.uniform2f(U.uOff, S.off[0], S.off[1]);
        gl.uniform1f(U.uT, t);
        gl.uniform1f(U.uFog, S.fog);
        gl.uniform3f(U.uFogC, S.fogC[0], S.fogC[1], S.fogC[2]);
        gl.uniform1f(U.uRay, S.ray);
        gl.uniform2f(U.uL, S.L[0], S.L[1]);
        gl.uniform1f(U.uExp, S.exp);
        gl.uniform1f(U.uVig, S.vig);
        gl.uniform1f(U.uWarm, S.warm);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (!pin.classList.contains('gl-on')) pin.classList.add('gl-on');
      } else {
        // no WebGL (or textures still loading): the photographs themselves, scaled with CSS
        if (pin.classList.contains('gl-on')) pin.classList.remove('gl-on');
        const lk = S.layer;
        Object.keys(layerEls).forEach((k) => {
          const on = k === lk;
          put(layerEls[k], 'opacity', on ? '1' : '0');
          if (on) put(layerEls[k], 'transform', 'scale(' + S.Z.toFixed(4) + ')');
          if (on) put(layerEls[k], 'transform-origin', (S.F[0] * 100).toFixed(1) + '% ' + (S.F[1] * 100).toFixed(1) + '%');
        });
      }
      return p;
    }

    function tick(now) {
      raf = 0;
      if (!alive) return;
      draw(now);
      if (visible && !document.hidden) raf = requestAnimationFrame(tick);
    }
    function kick() { if (!raf && alive) raf = requestAnimationFrame(tick); }

    let io = null;
    if (typeof IntersectionObserver === 'function') {
      io = new IntersectionObserver((ents) => {
        visible = ents.some((e) => e.isIntersecting);
        if (visible) kick();
      }, { rootMargin: '120px 0px' });
      io.observe(sec);
    }
    const onScroll = () => kick();
    const onVis = () => { if (!document.hidden) kick(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    document.addEventListener('visibilitychange', onVis);
    kick();
    return () => {
      alive = false;
      if (raf) cancelAnimationFrame(raf);
      if (io) io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('visibilitychange', onVis);
      if (G) {
        const gl = G.gl;
        Object.keys(tex).forEach((k) => { gl.deleteTexture(tex[k].im); gl.deleteTexture(tex[k].dm); });
        const ext = gl.getExtension('WEBGL_lose_context');
        if (ext) ext.loseContext();
      }
    };
  }, [anim]);

  const sign = (
    <a className="wood-btn wa-sign sm walk-wa" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Contact Us on WhatsApp">
      <WaIcon />
      <span>Contact Us</span>
    </a>
  );
  const title = (
    <div className="walk-title">
      <p className="walk-kick">Affluent Hub</p>
      <h2 className="walk-h" id="walk-h">
        <span className="walk-w" style={{ '--i': 0 }}>Welcome</span>{' '}
        <span className="walk-w" style={{ '--i': 1 }}>to</span>{' '}
        <span className="walk-w" style={{ '--i': 2 }}>the</span>{' '}
        <span className="walk-w walk-gold" style={{ '--i': 3 }}>jungle</span>
      </h2>
      <p className="walk-sub">Take a walk with us. Scroll to step inside.</p>
      <span className="walk-cue" aria-hidden="true"><i /></span>
    </div>
  );

  if (!anim) {
    return (
      <section id="walk" className="walk walk-static" aria-labelledby="walk-h">
        <div className="walk-pin">
          <img className="walk-img" src={ART.canopy.src} alt="" fetchPriority="high" decoding="async" />
          <div className="walk-shade" />
          {title}
          <div className="walk-foot">
            {sign}
            <a className="walk-skip" href="/" data-go="top">Step inside</a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="walk" className="walk walk-on" ref={secRef} aria-labelledby="walk-h">
      <div className="walk-pin" ref={pinRef}>
        <img className="walk-img" data-layer="canopy" src={ART.canopy.src} alt="" decoding="async" />
        <img className="walk-img" data-layer="path" src={ART.path.src} alt="" decoding="async" style={{ opacity: 0 }} />
        <img className="walk-img" data-layer="lion" src={ART.lion.src} alt="" decoding="async" style={{ opacity: 0 }} />
        <canvas className="walk-gl" ref={cvRef} aria-hidden="true" />
        <div className="walk-mist" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="walk-leaves" aria-hidden="true">
          {PASS.map((l, i) => (
            <svg key={i} className="walk-pass" viewBox="-200 -400 400 420" preserveAspectRatio="xMidYMax meet"
              style={{ left: l[3] + '%', top: l[4] + '%', width: l[5] + 'vmin', height: l[5] * 1.05 + 'vmin', visibility: 'hidden' }}>
              <path d={FRONDS[l[7]]} />
            </svg>
          ))}
          {CURTAIN.map((d, i) => (
            <svg key={'c' + i} className={'walk-cur walk-cur' + i} viewBox="-200 -400 400 420" preserveAspectRatio="xMidYMax meet" style={{ visibility: 'hidden' }}>
              <path d={d} />
            </svg>
          ))}
        </div>
        <div className="walk-dark" aria-hidden="true" />
        <div className="walk-vig" aria-hidden="true" />
        {title}
        <div className="walk-lines">
          {LINES.map((l, i) => <p key={i} className="walk-line" style={{ opacity: 0 }}>{l.t}</p>)}
        </div>
        <div className="walk-foot">
          {sign}
          <div className="walk-prog" aria-hidden="true"><span className="walk-bar"><i /></span></div>
          <a className="walk-skip" href="/" data-go="top">Skip the walk</a>
        </div>
      </div>
    </section>
  );
}
