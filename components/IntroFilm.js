/* Scroll-scrubbed intro film (the golden AFFLUENT HUB monolith, flying through the "U" into the jungle).
   96 pre-rendered frames are fetched coarse-to-fine (every 6th first, so scrubbing works almost at once),
   kept as compressed blobs, and decoded on demand into a small bitmap cache. The canvas always shows the
   nearest decoded frame, blending the two neighbours of the current position, so it never goes blank. */

import { XF_D, XF_M } from './introXf';

function pad(i) { return ('0000' + i).slice(-4); }

export default class IntroFilm {
  constructor(canvas, o) {
    this.c = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.n = o.count || 96;
    this.dir = o.dir;                       /* e.g. /intro/d/ */
    this.xf = o.portrait ? (XF_M || XF_D) : XF_D;
    this.max = o.max || 30;                 /* decoded frames kept in memory */
    this.onReady = o.onReady || null;
    this.blobs = new Array(this.n + 1);
    this.bmp = new Map();
    this.pend = {};
    this.want = 0;                          /* target position 0..1 (from scroll) */
    this.f = 0;                             /* eased position 0..1 (what is drawn) */
    this.px = 0; this.py = 0; this.tpx = 0; this.tpy = 0;
    this.visible = true;
    this.dead = false;
    this.ready = false;
    this.lastKey = '';
    this.W = 0; this.H = 0;
    this.fetchAll();
  }

  url(i) { return this.dir + 'f_' + pad(i) + '.webp'; }

  fetchAll() {
    var self = this, n = this.n, order = [1], i;
    for (i = 7; i <= n; i += 6) order.push(i);
    for (i = 2; i <= n; i++) if (order.indexOf(i) < 0) order.push(i);
    var k = 0, active = 0, MAXC = 4;
    function next() {
      while (!self.dead && active < MAXC && k < order.length) {
        (function (idx) {
          active++;
          fetch(self.url(idx)).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) {
            active--;
            if (b && !self.dead) {
              self.blobs[idx] = b;
              self.loaded = (self.loaded || 0) + 1;   /* how many frames have arrived (autoplay waits for enough of them) */
              if (idx === 1) { self.ready = true; if (self.onReady) { try { self.onReady(); } catch (e) {} } }
              if (self.visible && Math.abs(idx - (1 + self.f * (self.n - 1))) < 9) self.decode(idx);   /* the rest decode when the playhead nears them */
            }
            next();
          }).catch(function () { active--; next(); });
        })(order[k++]);
      }
    }
    next();
  }

  decode(i) {
    var self = this;
    if (this.dead || i < 1 || i > this.n || this.bmp.has(i) || this.pend[i] || !this.blobs[i]) return;
    this.pend[i] = 1;
    createImageBitmap(this.blobs[i]).then(function (b) {
      delete self.pend[i];
      if (self.dead) { try { b.close(); } catch (e) {} return; }
      self.bmp.set(i, b);
      self.evict();
      self.lastKey = '';                    /* force a redraw with the new frame */
      if (self.onDecoded) self.onDecoded();
    }).catch(function () { delete self.pend[i]; });
  }

  evict() {
    if (this.bmp.size <= this.max) return;
    var cur = 1 + this.f * (this.n - 1), self = this;
    var keys = Array.from(this.bmp.keys()).sort(function (a, b) { return Math.abs(b - cur) - Math.abs(a - cur); });
    while (this.bmp.size > this.max && keys.length) {
      var k = keys.shift();
      if (Math.abs(k - cur) < 4) break;
      var b = this.bmp.get(k);
      this.bmp.delete(k);
      try { b.close(); } catch (e) {}
    }
  }

  nearest(i) {
    if (this.bmp.has(i)) return this.bmp.get(i);
    for (var d = 1; d < this.n; d++) {
      if (this.bmp.has(i - d)) return this.bmp.get(i - d);
      if (this.bmp.has(i + d)) return this.bmp.get(i + d);
    }
    return null;
  }

  size(w, h, dpr) {
    var cw = Math.max(2, Math.round(w * dpr)), ch = Math.max(2, Math.round(h * dpr));
    if (cw !== this.c.width || ch !== this.c.height) { this.c.width = cw; this.c.height = ch; this.lastKey = ''; }
    this.W = cw; this.H = ch;
  }

  set(p) { this.want = p < 0 ? 0 : p > 1 ? 1 : p; }

  pointer(x, y) { this.tpx = x; this.tpy = y; }

  /* hide frames we do not need while the film is far off screen */
  setVisible(v) {
    if (v === this.visible) return;
    this.visible = v;
    if (!v) {
      this.bmp.forEach(function (b) { try { b.close(); } catch (e) {} });
      this.bmp.clear();
      this.lastKey = '';
    }
  }

  /* one frame of work; returns true while it still has something to animate */
  step(dt) {
    if (this.dead || !this.visible || !this.W) return false;
    var k = 1 - Math.exp(-dt * 11);
    this.f += (this.want - this.f) * k;
    if (Math.abs(this.want - this.f) < 0.0004) this.f = this.want;
    this.px += (this.tpx - this.px) * (1 - Math.exp(-dt * 4));
    this.py += (this.tpy - this.py) * (1 - Math.exp(-dt * 4));
    var pos = 1 + this.f * (this.n - 1);
    var i0 = Math.floor(pos), fr = pos - i0;
    if (i0 >= this.n) { i0 = this.n; fr = 0; }
    var i1 = Math.min(this.n, i0 + 1);
    /* decode a window around the playhead, a little further ahead in the direction of travel */
    var ahead = this.want >= this.f ? 1 : -1, j;
    for (j = -2; j <= 6; j++) this.decode(Math.round(pos) + j * ahead);
    var key = i0 + ':' + Math.round(fr * 40) + ':' + this.bmp.size + ':' + this.W + ':' + this.H + ':' + Math.round(this.px * 20) + ':' + Math.round(this.py * 20);
    if (key !== this.lastKey) { this.lastKey = key; this.draw(pos, i0, i1, fr); }
    return this.f !== this.want || Math.abs(this.tpx - this.px) > 0.004 || Math.abs(this.tpy - this.py) > 0.004 || Object.keys(this.pend).length > 0;
  }

  draw(pos, i0, i1, fr) {
    /* Between two decoded frames, zoom each toward the other (the camera is a steady dolly) and cross-fade the
       residue, so the letters stay sharp instead of ghosting. With only one frame decoded, show the nearest. */
    var a = this.bmp.get(i0), b = this.bmp.get(i1), tween = !!(a && b && i1 !== i0 && fr > 0.015);
    if (!tween) a = a || (fr > 0.5 && b) || this.nearest(Math.round(pos));
    if (!a) return;
    var ctx = this.ctx, W = this.W, H = this.H;
    var iw = a.width, ih = a.height;
    var sc = Math.max(W / iw, H / ih) * 1.045;
    var dx = (W - iw * sc) / 2 + this.px * W * 0.012, dy = (H - ih * sc) / 2 + this.py * H * 0.012;
    var t = this.xf[i0 - 1] || [1, 0.5, 0.5];
    var s = t[0], Fx = t[1] * iw, Fy = t[2] * ih;
    var za = tween ? Math.pow(s, fr) : 1;
    ctx.globalAlpha = 1;
    ctx.drawImage(a, dx + sc * Fx * (1 - za), dy + sc * Fy * (1 - za), iw * sc * za, ih * sc * za);
    if (tween) {
      var zb = Math.pow(s, fr - 1);
      ctx.globalAlpha = fr;
      ctx.drawImage(b, dx + sc * Fx * (1 - zb), dy + sc * Fy * (1 - zb), iw * sc * zb, ih * sc * zb);
      ctx.globalAlpha = 1;
    }
  }

  dispose() {
    this.dead = true;
    this.bmp.forEach(function (b) { try { b.close(); } catch (e) {} });
    this.bmp.clear();
    this.blobs = [];
  }
}
