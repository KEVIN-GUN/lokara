/*!
 * Lokara PixelFX Micro-Celebration Engine
 * Built directly from the pixelfx two-buffer (color + additive light + 4x4 Bayer dither) engine.
 * Effects adapted from pixelfx `pickups/collect-burst` and `ui/confetti` (MIT License, pixelfx & Hugo Duprez / Sprite Fusion).
 * Recolored to Lokara's warm terracotta, amber, and forest sage brand palette. One-shot only; respects prefers-reduced-motion.
 */
(function (global) {
  "use strict";

  const TAU = Math.PI * 2;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, t0, t1) => clamp((t - t0) / (t1 - t0));
  const ease = {
    outCubic: (t) => 1 - Math.pow(1 - t, 3),
    outExpo: (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  };

  class Rng {
    constructor(seed = 1) { this.s = seed >>> 0 || 1; }
    next() {
      let t = (this.s = (this.s + 0x6d2b79f5) >>> 0);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    range(a, b) { return a + (b - a) * this.next(); }
    pick(list) { return list[Math.floor(this.next() * list.length)]; }
  }

  const rgb = (r, g, b) => (255 << 24) | ((b & 255) << 16) | ((g & 255) << 8) | (r & 255);
  const red = (c) => c & 255;
  const green = (c) => (c >>> 8) & 255;
  const blue = (c) => (c >>> 16) & 255;
  function hex(h) {
    if (typeof h === "number") return h;
    let s = h.replace("#", "");
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    const v = parseInt(s.slice(0, 6), 16);
    return rgb((v >> 16) & 255, (v >> 8) & 255, v & 255);
  }
  function mix(a, b, t) {
    t = clamp(t);
    return rgb(red(a) + (red(b) - red(a)) * t, green(a) + (green(b) - green(a)) * t, blue(a) + (blue(b) - blue(a)) * t);
  }
  const scale = (c, k) => rgb(Math.min(255, red(c) * k), Math.min(255, green(c) * k), Math.min(255, blue(c) * k));
  function fit(r, n) {
    r = r.map(hex);
    if (r.length === n) return r;
    return Array.from({ length: n }, (_, i) => r[Math.round((i * (r.length - 1)) / Math.max(1, n - 1))]);
  }
  const WHITE = hex("#fdfbf7");
  const INK = hex("#1f1b16");

  // 4x4 Bayer ordered dithering thresholds
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  const OUT = { c: 0, a: 1, l: 0, k: 0 };
  const call = (v, ...args) => (typeof v === "function" ? v(...args) : v);

  function createFrame(w, h, ox = 0, oy = 0) {
    return { w, h, ox, oy, color: new Uint32Array(w * h), light: new Uint32Array(w * h) };
  }
  function clearFrame(f) {
    f.color.fill(0);
    f.light.fill(0);
    return f;
  }

  class Painter {
    constructor(frame) {
      this.frame = frame;
      this.reset();
    }
    reset() {
      const f = this.frame;
      this.w = f.w; this.h = f.h; this.ox = f.ox | 0; this.oy = f.oy | 0;
      this.C = f.color; this.L = f.light;
      this.tx = 0; this.ty = 0; this.fx = 1; this.cs = 1; this.sn = 0;
      this.fade = 1; this.lightK = 0.65;
      return this;
    }
    place(x, y) { this.tx = x; this.ty = y; return this; }
    toX(x, y) { return this.tx + x * this.fx * this.cs - y * this.sn; }
    toY(x, y) { return this.ty + x * this.fx * this.sn + y * this.cs; }
    fromX(sx, sy) { return (sx - this.tx) * this.fx; }
    fromY(sx, sy) { return sy - this.ty; }
    cellX(x, y) { return Math.floor(this.toX(Math.floor(x) + 0.5, Math.floor(y) + 0.5)); }
    cellY(x, y) { return Math.floor(this.toY(Math.floor(x) + 0.5, Math.floor(y) + 0.5)); }

    put(sx, sy, c, a = 1) {
      if (!c) return;
      a *= this.fade;
      if (a < 1 && a <= BAYER[((sy & 3) << 2) | (sx & 3)]) return;
      const x = sx - this.ox, y = sy - this.oy;
      if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
      this.C[y * this.w + x] = c;
    }
    add(sx, sy, c, k = 1) {
      k *= this.fade * this.lightK;
      if (k <= 0.004) return;
      const x = sx - this.ox, y = sy - this.oy;
      if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
      const i = y * this.w + x, d = this.L[i];
      const r = Math.min(255, (d & 255) + (c & 255) * k) | 0;
      const g = Math.min(255, ((d >>> 8) & 255) + ((c >>> 8) & 255) * k) | 0;
      const b = Math.min(255, ((d >>> 16) & 255) + ((c >>> 16) & 255) * k) | 0;
      this.L[i] = (255 << 24) | (b << 16) | (g << 8) | r;
    }
    px(x, y, c) { this.put(this.cellX(x, y), this.cellY(x, y), c, 1); }
    dot(x, y, c, a = 1) { if (a > 0) this.put(this.cellX(x, y), this.cellY(x, y), c, a); }

    each(x0, y0, x1, y1, fn) {
      const sx0 = Math.max(Math.floor(this.toX(x0, y0)), this.ox);
      const sx1 = Math.min(Math.ceil(this.toX(x1, y1)), this.ox + this.w - 1);
      const sy0 = Math.max(Math.floor(this.toY(x0, y0)), this.oy);
      const sy1 = Math.min(Math.ceil(this.toY(x1, y1)), this.oy + this.h - 1);
      for (let sy = sy0; sy <= sy1; sy++) {
        for (let sx = sx0; sx <= sx1; sx++) {
          fn(this.fromX(sx + 0.5, sy + 0.5), this.fromY(sx + 0.5, sy + 0.5), sx, sy);
        }
      }
    }
    shade(x0, y0, x1, y1, fn) {
      const o = OUT;
      this.each(x0, y0, x1, y1, (lx, ly, sx, sy) => {
        o.c = 0; o.a = 1; o.l = 0; o.k = 0;
        const c = fn(lx, ly, o) || o.c;
        if (c) this.put(sx, sy, c, o.a);
        if (o.k > 0) this.add(sx, sy, o.l || c, o.k);
      });
    }
    line(x0, y0, x1, y1, c, a = 1) {
      let sx = this.cellX(x0, y0), sy = this.cellY(x0, y0);
      const ex = this.cellX(x1, y1), ey = this.cellY(x1, y1);
      const dx = Math.abs(ex - sx), dy = -Math.abs(ey - sy);
      const stepx = sx < ex ? 1 : -1, stepy = sy < ey ? 1 : -1;
      const n = Math.max(dx, -dy) || 1, fc = typeof c === "function", fa = typeof a === "function";
      let err = dx + dy, i = 0;
      for (;;) {
        const u = i++ / n;
        this.put(sx, sy, fc ? c(u) : c, fa ? a(u) : a);
        if (sx === ex && sy === ey) break;
        const e2 = 2 * err;
        if (e2 >= dy) { err += dy; sx += stepx; }
        if (e2 <= dx) { err += dx; sy += stepy; }
      }
    }
    circle(cx, cy, r, c, a = 1) {
      if (r < 0.6) return this.dot(cx, cy, call(c, 0, 0), call(a, 0, 0));
      this.shade(cx - r, cy - r, cx + r, cy + r, (x, y, o) => {
        const dx = x - cx, dy = y - cy, d2 = dx * dx + dy * dy;
        if (d2 > r * r) return;
        o.c = call(c, Math.sqrt(d2) / r, Math.atan2(dy, dx));
        o.a = call(a, Math.sqrt(d2) / r, Math.atan2(dy, dx));
      });
    }
    ring(cx, cy, r, w, c, a = 1) {
      const r0 = Math.max(0, r - w);
      this.shade(cx - r, cy - r, cx + r, cy + r, (x, y, o) => {
        const dx = x - cx, dy = y - cy, d2 = dx * dx + dy * dy;
        if (d2 > r * r || d2 < r0 * r0) return;
        const v = w > 0 ? (Math.sqrt(d2) - r0) / (r - r0 || 1) : 1;
        o.c = call(c, v, Math.atan2(dy, dx));
        o.a = call(a, v, Math.atan2(dy, dx));
      });
    }
    glow(x, y, r, c, k = 0.35) {
      if (r < 1 || k <= 0.004) return;
      const cx = this.toX(x, y), cy = this.toY(x, y);
      for (let sy = Math.floor(cy - r); sy <= Math.ceil(cy + r); sy++) {
        const dy = (sy + 0.5 - cy) / r;
        for (let sx = Math.floor(cx - r); sx <= Math.ceil(cx + r); sx++) {
          const dx = (sx + 0.5 - cx) / r, d = dx * dx + dy * dy;
          if (d >= 1) continue;
          const f = 1 - Math.sqrt(d);
          this.add(sx, sy, c, f * f * k);
        }
      }
    }
    glowRing(x, y, R, r, c, k = 0.3) {
      if (r < 1 || k <= 0.004) return;
      const cx = this.toX(x, y), cy = this.toY(x, y), E = R + r;
      for (let sy = Math.floor(cy - E); sy <= Math.ceil(cy + E); sy++) {
        for (let sx = Math.floor(cx - E); sx <= Math.ceil(cx + E); sx++) {
          const d = Math.abs(Math.hypot(sx + 0.5 - cx, sy + 0.5 - cy) - R) / r;
          if (d >= 1) continue;
          const f = 1 - d;
          this.add(sx, sy, c, f * f * k);
        }
      }
    }
  }

  class Lights {
    constructor() { this.list = []; }
    add(x, y, r, col, k = 0.5, life = 0.25) {
      this.list.push({ x, y, r, col: hex(col), k, life, max: life });
    }
    update(dt) {
      for (let i = this.list.length - 1; i >= 0; i--) {
        if ((this.list[i].life -= dt) <= 0) this.list.splice(i, 1);
      }
    }
    draw(p) {
      for (const l of this.list) {
        const k = l.life / l.max;
        p.glow(l.x, l.y, l.r * (0.7 + 0.3 * k), l.col, l.k * k);
      }
    }
  }

  function glint(p, x, y, arm, c, k = 0.3, tip = scale(c, 0.8)) {
    const n = Math.round(arm), X = Math.floor(x), Y = Math.floor(y);
    if (n < 0) return;
    for (let d = 1; d <= n; d++) {
      const cc = d === n && n > 1 ? tip : c;
      p.px(X + d, Y, cc); p.px(X - d, Y, cc); p.px(X, Y + d, cc); p.px(X, Y - d, cc);
    }
    p.px(X, Y, n > 0 ? WHITE : c);
    p.glow(X + 0.5, Y + 0.5, 2 + n * 2, c, k);
  }

  function composite(f, out) {
    const n = f.w * f.h, C = f.color, L = f.light;
    for (let i = 0; i < n; i++) {
      const c = C[i], l = L[i] & 0xffffff;
      let r = c & 255, g = (c >>> 8) & 255, b = (c >>> 16) & 255, a = c >>> 24;
      if (l) {
        const lr = (l & 255) * 0.75, lg = ((l >>> 8) & 255) * 0.75, lb = ((l >>> 16) & 255) * 0.75;
        if (a < 255) {
          const pa = a / 255, pr = r * pa + lr, pg = g * pa + lg, pb = b * pa + lb;
          const na = Math.min(1, Math.max(pa, Math.max(lr, lg, lb) / 255));
          if (na > 0) {
            r = Math.min(255, pr / na); g = Math.min(255, pg / na); b = Math.min(255, pb / na);
            a = na * 255;
          }
        } else {
          r = Math.min(255, r + lr); g = Math.min(255, g + lg); b = Math.min(255, b + lb);
        }
      }
      const j = i * 4;
      out[j] = r; out[j + 1] = g; out[j + 2] = b; out[j + 3] = a;
    }
    return out;
  }

  // Effect 1: Check-In Collect Burst (adapted from pixelfx pickups/collect-burst)
  const LOKARA_TERRACOTTA_RAMP = ["#3b1508", "#6b2710", "#a8421f", "#c95b2d", "#df8642", "#efc068", "#fae3b0", "#fdfbf7"];
  const LOKARA_SAGE_RAMP = ["#0d2618", "#18472c", "#1f6e43", "#2f8f5b", "#59b57e", "#95d9ad", "#d4f2df", "#fdfbf7"];

  function createCollectBurst(palette, seed) {
    const C = fit(palette, 8), R = new Rng(seed || 7), lights = new Lights();
    lights.add(0, 0, 26, C[4], 0.55, 0.28);
    lights.add(0, 0, 12, WHITE, 0.5, 0.08);
    const stars = Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * TAU + R.range(-0.2, 0.2);
      const sp = R.range(105, 168) * (i % 3 === 0 ? 1.1 : 0.85);
      return {
        x: 0, y: 0, a, sp, turn: (i % 2 ? 1 : -1) * R.range(2.2, 4.4),
        life: R.range(0.65, 1.05), age: 0, size: i % 3 === 0 ? 2.4 : R.range(1.1, 1.8),
        tr: [], c: i % 4 === 0 ? C[6] : i % 2 ? C[4] : C[2], ph: R.range(0, TAU)
      };
    });
    const motes = Array.from({ length: 6 }, () => ({
      x: R.range(-8, 8), y: R.range(-5, 5), vy: -R.range(12, 26),
      life: R.range(0.45, 0.85), d: R.range(0.05, 0.22), w: R.range(0, TAU)
    }));
    let t = 0;
    const duration = 1.25;
    return {
      duration,
      update(dt) {
        t += dt;
        for (const s of stars) {
          if (s.age > s.life) continue;
          s.age += dt;
          s.tr.unshift([s.x, s.y]);
          if (s.tr.length > 4) s.tr.pop();
          s.a += s.turn * dt * Math.max(0, 1 - s.age * 1.5);
          s.sp -= s.sp * 4.5 * dt;
          s.x += Math.cos(s.a) * s.sp * dt;
          s.y += Math.sin(s.a) * s.sp * dt + 5 * s.age * dt;
        }
        lights.update(dt);
      },
      draw(p) {
        if (t < 0.06) p.circle(0, 0, 4.5 * (1 - t / 0.06) + 1, WHITE);
        if (t < 0.15) {
          const k = 1 - t / 0.15;
          const L = 20 * ease.outCubic(Math.min(1, t / 0.03 + 0.4)) * k;
          for (const [dx, dy, l] of [[1, 0, 1], [-1, 0, 1], [0, 1, 0.65], [0, -1, 0.65]]) {
            p.line(0, 0, dx * L * l, dy * L * l, (u) => (u < 0.3 ? WHITE : u < 0.65 ? C[5] : C[3]), (u) => (u < 0.5 ? 1 : (1 - u) * 2) * (0.5 + k));
          }
        }
        const u1 = t / 0.3;
        if (u1 < 1) {
          const r = 3 + 19 * ease.outExpo(u1);
          p.ring(0, 0, r, 1, u1 < 0.3 ? C[6] : C[3], 1.2 - u1 * 1.1);
          p.glowRing(0, 0, r, 3, C[4], 0.3 * (1 - u1));
        }
        const u2 = (t - 0.04) / 0.48;
        if (u2 > 0 && u2 < 1) {
          const r = 2 + 13 * ease.outCubic(u2);
          p.ring(0, 0, r, Math.max(1, 2.2 * (1 - u2)), C[2], 1 - u2);
        }
        for (const s of stars) {
          if (s.age > s.life) continue;
          const k = 1 - s.age / s.life, tw = 0.65 + 0.35 * Math.sin(s.age * 24 + s.ph);
          s.tr.forEach(([x, y], i) => i > 0 && p.dot(x, y, i < 2 ? C[4] : C[2], (1 - i / 4) * k * 1.2));
          if (k < 0.3 && Math.sin(s.age * 36 + s.ph) < 0) continue;
          glint(p, s.x, s.y, Math.round(s.size * tw * Math.min(1, k * 2.4)), s.c, 0.35 * k);
        }
        for (const m of motes) {
          const a = t - m.d;
          if (a < 0 || a > m.life) continue;
          const k = 1 - a / m.life;
          p.dot(m.x + Math.sin(a * 6 + m.w) * 1.4, m.y + m.vy * a, k > 0.5 ? C[5] : C[3], k * 1.4);
        }
        lights.draw(p);
      },
      done() { return t >= duration; }
    };
  }

  // Effect 2: Booking Celebratory Confetti (adapted from pixelfx ui/confetti, earthy Lokara palette)
  const LOKARA_CONFETTI_PAL = ["#a8421f", "#d16a3d", "#e3a84b", "#1f6e43", "#2b6f7a", "#b87952", "#5e554a"];
  function createBookingConfetti(seed) {
    const C = LOKARA_CONFETTI_PAL.map(hex), R = new Rng(seed || 11);
    const bits = [];
    const duration = 2.4;
    let t = 0;
    for (const side of [-1, 1]) {
      const mx = side * 46, my = 22, baseAngle = -Math.PI / 2 - side * 0.52;
      for (let i = 0; i < 26; i++) {
        const an = baseAngle + R.range(-0.42, 0.42), sp = R.range(130, 240);
        bits.push({
          x: mx, y: my, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp,
          c: R.pick(C), w: R.range(2, 3), h: R.range(2.6, 4),
          ang: R.range(0, TAU), spin: R.range(-12, 12), flip: R.range(0, TAU), fs: R.range(5, 11),
          ph: R.range(0, TAU), amp: R.range(4, 10), fw: R.range(2, 3.2), x0: 0, mode: 0, fall: R.range(22, 36)
        });
      }
    }
    return {
      duration,
      update(dt) {
        t += dt;
        for (const b of bits) {
          b.flip += b.fs * dt;
          if (b.mode === 0) {
            b.vx -= b.vx * 3.4 * dt;
            b.vy -= b.vy * 3.4 * dt - 125 * dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.ang += b.spin * dt;
            if (Math.hypot(b.vx, b.vy) < 34) { b.mode = 1; b.x0 = b.x - Math.sin(b.ph) * b.amp; }
          } else {
            b.ph += b.fw * dt;
            b.x0 += b.vx * dt;
            b.vx -= b.vx * 2 * dt;
            b.x = b.x0 + Math.sin(b.ph) * b.amp;
            b.y += b.fall * (0.4 + 0.85 * Math.abs(Math.cos(b.ph))) * dt;
            b.ang = Math.cos(b.ph) * 0.85;
          }
        }
      },
      draw(p) {
        const fade = 1 - seg(t, duration - 0.5, duration);
        for (const b of bits) {
          const fw = Math.cos(b.flip), w = Math.max(0.6, Math.abs(fw) * b.w);
          const ca = Math.cos(b.ang), sa = Math.sin(b.ang);
          const col = fw >= 0 ? b.c : scale(b.c, 0.68);
          p.shade(b.x - 4, b.y - 4, b.x + 4, b.y + 4, (x, y, out) => {
            const dx = x - b.x, dy = y - b.y, u = dx * ca + dy * sa, v = -dx * sa + dy * ca;
            if (Math.abs(u) > w / 2 + 0.2 || Math.abs(v) > b.h / 2) return;
            out.a = fade;
            return Math.abs(fw) > 0.92 && v < -b.h / 2 + 1 ? WHITE : col;
          });
        }
      },
      done() { return t >= duration; }
    };
  }

  function playEffectAt(anchorEl, kind) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isConfetti = kind === "confetti";
    const W = isConfetti ? 160 : 96;
    const H = isConfetti ? 100 : 96;
    const SCALE = 2;

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.position = "fixed";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9999";
    canvas.style.imageRendering = "pixelated";
    canvas.style.width = (W * SCALE) + "px";
    canvas.style.height = (H * SCALE) + "px";

    if (anchorEl && anchorEl.getBoundingClientRect) {
      const rect = anchorEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      canvas.style.left = Math.round(cx - (W * SCALE) / 2) + "px";
      canvas.style.top = Math.round(cy - (H * SCALE) / 2) + "px";
    } else {
      canvas.style.left = Math.round((window.innerWidth - W * SCALE) / 2) + "px";
      canvas.style.top = Math.round((window.innerHeight - H * SCALE) / 2 - 40) + "px";
    }
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const img = ctx.createImageData(W, H);
    const frame = createFrame(W, H, -Math.floor(W / 2), -Math.floor(H / 2));
    const painter = new Painter(frame);
    const seed = (Date.now() & 0xffff) || 7;
    const fx = isConfetti
      ? createBookingConfetti(seed)
      : createCollectBurst(kind === "sage" ? LOKARA_SAGE_RAMP : LOKARA_TERRACOTTA_RAMP, seed);

    let last = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const steps = Math.max(1, Math.ceil(dt * 90));
      for (let i = 0; i < steps; i++) fx.update(dt / steps);
      clearFrame(frame);
      painter.reset().place(0, 0);
      fx.draw(painter);
      composite(frame, img.data);
      ctx.putImageData(img, 0, 0);
      if (fx.done()) {
        canvas.remove();
      } else {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  global.LokaraPixelFx = {
    playCheckIn: (el) => playEffectAt(el, "sage"),
    playStamp: (el) => playEffectAt(el, "terracotta"),
    playBookingConfetti: (el) => playEffectAt(el, "confetti"),
  };
})(window);
