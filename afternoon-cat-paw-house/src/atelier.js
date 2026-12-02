/* Hand-painted 2.5D close-ups. Coordinates on the workbench run from 0 to 420.
   The material art, hit test, gesture marks and wrist use one sheet transform. */
(() => {
  "use strict";
  const W = 420;
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const noise = (n) => {
    const k = Math.sin(n * 91.17 + 1.32) * 41323.77;
    return k - Math.floor(k);
  };
  function gradient(ctx, x1, y1, x2, y2, stops) {
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    stops.forEach(([at, color]) => g.addColorStop(at, color));
    return g;
  }
  function box(c, x, y, w, h, r, fill, edge = null) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fillStyle = fill;
    c.fill();
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = 1;
      c.stroke();
    }
  }
  function oval(c, x, y, rx, ry, color, angle = 0) {
    c.beginPath();
    c.ellipse(
      x,
      y,
      Math.max(0.1, rx),
      Math.max(0.1, ry),
      angle,
      0,
      Math.PI * 2,
    );
    c.fillStyle = color;
    c.fill();
  }
  function line(c, points, color, width = 1) {
    c.beginPath();
    c.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2)
      c.lineTo(points[i], points[i + 1]);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.stroke();
  }
  function path(c, svg, fill, stroke, width = 1) {
    const p = new Path2D(svg);
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke(p);
    }
  }
  function surface(width, height, ratio = 1) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(width * ratio);
    canvas.height = Math.ceil(height * ratio);
    const c = canvas.getContext("2d");
    c.scale(ratio, ratio);
    return { canvas, c };
  }
  function makeGrain() {
    const { canvas, c } = surface(120, 120);
    for (let i = 0; i < 1700; i++) {
      const x = noise(i) * 120,
        y = noise(i + 378) * 120;
      c.fillStyle = i % 3 ? "#53391910" : "#fff8d522";
      c.fillRect(x, y, 0.5 + noise(i + 225) * 1.1, 0.5 + noise(i + 7) * 0.7);
    }
    return canvas;
  }
  const grain = makeGrain();
  function speckle(c, x, y, w, h) {
    c.fillStyle = c.createPattern(grain, "repeat");
    c.fillRect(x, y, w, h);
  }
  function blossoms(c, x, y, scale) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    for (let i = 0; i < 9; i++) {
      const dx = (noise(i + 2) - 0.48) * 86,
        dy = -38 - noise(i + 17) * 47;
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(dx * 0.3, dy * 0.53, dx, dy);
      c.strokeStyle = "#677859";
      c.lineWidth = 1.2;
      c.stroke();
      oval(c, dx * 0.6 - 3, dy * 0.6, 7, 2.6, "#879775", -0.48);
      oval(c, dx * 0.78 + 3, dy * 0.78, 6, 2.4, "#657f69", 0.42);
      for (let j = 0; j < 6; j++) {
        const a = (j * Math.PI) / 3;
        oval(
          c,
          dx + Math.cos(a) * 3.7,
          dy + Math.sin(a) * 3.7,
          4,
          2.7,
          ["#fff0d0", "#e9aa90", "#ffcfad"][i % 3],
          a,
        );
      }
      oval(c, dx, dy, 2.3, 2.3, "#b47e4f");
    }
    path(
      c,
      "M-11 -24 Q0 -21 11 -24 L10 -15 Q25 11 18 20 Q4 28 -17 20 Q-24 5 -10 -15Z",
      gradient(c, -19, 0, 19, 0, [
        [0, "#a3b5a2"],
        [0.3, "#e4efcc"],
        [0.76, "#a5c4b0"],
        [1, "#849e92"],
      ]),
      "#879c89",
    );
    line(c, [-12, -22, 11, -22], "#f6ead0", 2.5);
    c.restore();
  }
  function backdrop(c, h) {
    const sill = h * 0.285,
      desk = h * 0.33;
    c.fillStyle = gradient(c, 0, 0, W, sill, [
      [0, "#f4e5cf"],
      [0.52, "#f6e8d6"],
      [1, "#c9c9b6"],
    ]);
    c.fillRect(0, 0, W, h);

    for (let i = 0; i < W; i += 24) {
      c.fillStyle = "#af8d5e12";
      c.fillRect(i, 0, 0.9, desk);
      c.fillStyle = "#fff4dc80";
      c.fillRect(i + 1, 0, 1.3, desk);
    }
    const wx = -24,
      wy = -30,
      ww = 250,
      wh = sill + 21;
    box(c, wx + 4, wy + 9, ww, wh, 15, "#84745b54");
    box(c, wx, wy, ww, wh, 14, "#ae8966");
    box(c, wx + 4, wy + 3, ww - 8, wh - 7, 12, "#f8e4b5");
    box(
      c,
      wx + 11,
      wy + 10,
      ww - 22,
      wh - 20,
      8,
      gradient(c, 0, 0, 90, sill, [
        [0, "#86bcbc"],
        [0.62, "#cde1c2"],
        [1, "#f7e1b4"],
      ]),
    );
    c.save();
    c.beginPath();
    c.roundRect(wx + 11, wy + 10, ww - 22, wh - 20, 8);
    c.clip();
    oval(c, 143, sill * 0.28, 19, 19, "#fff3c2");
    for (let i = 0; i < 32; i++) {
      let x = (i * 39) % 252,
        y = sill - 38 - noise(i + 16) * 21;
      oval(
        c,
        x + 5,
        y + 28,
        31 + noise(i) * 18,
        23,
        i % 3 ? "#9eb89b" : "#7ca797",
      );
    }
    for (let i = 0; i < 15; i++) {
      const x = i * 18 - 7;
      line(
        c,
        [x, sill - 18, x - 4, sill - 39, x + 2, sill - 51],
        "#67878188",
        1.5,
      );
    }
    c.restore();
    for (const xp of [75, 169]) {
      box(c, xp, -10, 7, sill, 2, "#b49170");
      box(c, xp - 1, -10, 4, sill, 1, "#ffe6ba");
    }
    box(c, -6, sill * 0.47, 220, 5, 2, "#e6c599");
    box(c, -7, sill * 0.47, 220, 1, 1, "#fff1d0");
    box(c, -10, sill - 14, 244, 12, 3, "#b78d65");
    box(c, -11, sill - 16, 246, 7, 3, "#ffebc9");
    // Short linen curtain with a scalloped hem in the upper left.
    for (let i = 0; i < 6; i++) {
      c.save();
      c.translate(i * 11 - 12, 0);
      const hem = sill * (0.54 - i * 0.048);
      path(
        c,
        `M0 0H15L11 ${hem}Q6 ${hem + 5} 0 ${hem}Z`,
        i % 2 ? "#f7d9bf" : "#eed0ae",
        "#dab995",
        0.55,
      );
      c.restore();
    }
    c.save();
    c.translate(322, sill * 0.43);
    c.rotate(0.055);
    box(c, -32, -32, 65, 67, 4, "#957a5c");
    box(c, -30, -31, 61, 63, 3, "#dfbb86");
    box(c, -26, -27, 53, 55, 2, "#fff3d7");
    // Botanical print with hand-inked stems.
    line(c, [-5, 18, 0, 7, 2, -2, 11, -14], "#839379", 1.5);
    for (const [x, y, a] of [
      [-3, 9, -0.7],
      [3, 2, 0.5],
      [5, -5, -0.8],
      [8, -10, 0.65],
    ])
      oval(c, x, y, 5.8, 2.2, "#889e82", a);
    oval(c, 12, -17, 4.4, 4.4, "#dba47f");
    c.restore();
    box(c, 0, desk - 8, W, 13, 0, "#a88b70");
    box(c, 0, desk - 7, W, 5, 0, "#f6dfbe");
    c.fillStyle = gradient(c, 0, desk, W, h, [
      [0, "#efd1a7"],
      [0.53, "#e6bd93"],
      [1, "#c39879"],
    ]);
    c.fillRect(0, desk, W, h - desk);
    for (let i = 0; i < 9; i++) {
      let y = desk + 26 + i * 78;
      line(c, [-4, y, W + 3, y - 12], "#ac7e5e55", 1.2);
      for (let j = 0; j < 4; j++) {
        let x = noise(i * 9 + j) * W;
        c.beginPath();
        c.moveTo(x - 33, y + 18 + j * 6);
        c.bezierCurveTo(
          x - 7,
          y + 22 + j * 6,
          x + 18,
          y + 12 + j * 6,
          x + 56,
          y + 15 + j * 6,
        );
        c.strokeStyle = "#bb8f692d";
        c.lineWidth = 1;
        c.stroke();
      }
    }
    c.fillStyle = "#fff3c947";
    c.beginPath();
    c.moveTo(0, sill);
    c.lineTo(114, sill);
    c.lineTo(329, h);
    c.lineTo(114, h);
    c.fill();
    blossoms(c, 368, desk - 22, 0.77);
    speckle(c, 0, 0, W, h);
  }
  function makeCardPattern(c) {
    const { canvas, c: p } = surface(99, 77, 2);
    p.fillStyle = "#e6bf83";
    p.fillRect(0, 0, 99, 77);
    for (let i = 0; i < 18; i++) {
      const x = i * 5.5;
      p.beginPath();
      p.moveTo(x, -3);
      p.bezierCurveTo(x + 3, 20, x - 3, 47, x, 79);
      p.strokeStyle = i % 3 ? "#c3935c" : "#c89d65";
      p.lineWidth = 1.3;
      p.stroke();
      p.translate(1.25, 0);
      p.strokeStyle = "#ffe6ab";
      p.lineWidth = 0.95;
      p.stroke();
      p.translate(-1.25, 0);
    }
    for (let i = 0; i < 240; i++) {
      let x = noise(i + 21) * 99,
        y = noise(i + 51) * 77;
      line(p, [x, y, x + noise(i) * 2, y + 1.8], "#97653526", 0.54);
    }
    const pattern = c.createPattern(canvas, "repeat");
    pattern.setTransform(new DOMMatrix().scale(0.5));
    return pattern;
  }
  function makeCorePattern(c) {
    const { canvas, c: p } = surface(16, 12, 2);
    p.fillStyle = "#9b6b44";
    p.fillRect(0, 0, 16, 12);
    for (let i = -1; i < 3; i++) {
      let x = i * 8;
      path(p, `M${x} 0q4 1 4 5t4 6`, null, "#e6c184", 2);
      path(p, `M${x + 2} -1q4 2 4 6t4 6`, null, "#855836", 0.8);
    }
    const pattern = c.createPattern(canvas, "repeat");
    pattern.setTransform(new DOMMatrix().scale(0.5));
    return pattern;
  }
  function workbenchBase(c, layout, kind) {
    const { bw, bh } = layout;
    c.save();
    c.transform(1, -0.025, 0, 1, layout.x, layout.y);
    c.shadowColor = "#71513b55";
    c.shadowBlur = 18;
    c.shadowOffsetY = 10;
    box(c, -13, -15, bw + 26, bh + 40, 23, "#d0b294");
    c.shadowBlur = 0;
    c.shadowOffsetY = 0;
    box(c, -13, -18, bw + 26, bh + 28, 22, "#b6b79b");
    box(c, -13, -22, bw + 26, bh + 29, 22, "#dbe0bb");
    c.save();
    c.beginPath();
    c.roundRect(-13, -22, bw + 26, bh + 29, 22);
    c.clip();
    for (let x = -10; x < bw + 20; x += 15) {
      line(c, [x, -22, x, bh + 12], "#a6ad8745", 4);
    }
    for (let y = -18; y < bh + 10; y += 15) {
      line(c, [-13, y, bw + 13, y], "#a6ad8740", 4);
    }
    c.setLineDash([3, 4]);
    c.strokeStyle = "#829375";
    c.lineWidth = 0.9;
    c.beginPath();
    c.roundRect(-8, -17, bw + 16, bh + 19, 18);
    c.stroke();
    c.restore();
    const paper = kind === "card";
    box(c, -5, -4, bw + 10, bh + 16, 13, paper ? "#a3754e" : "#769e9a");
    box(c, -5, -7, bw + 10, bh + 17, 13, paper ? "#d5a46e" : "#a0c0b8");
    for (let i = 0; i < 3; i++)
      line(
        c,
        [3, bh + 3 + i * 2, bw - 3, bh + 3 + i * 2],
        paper ? "#b27d4f" : "#84afa8",
        0.8,
      );
    box(c, -5, -8, bw + 10, bh + 13, 13, paper ? "#f1d1a1" : "#e1ede0");
    c.restore();
  }
  function paintWrist(c, tipX, tipY, baseX, baseY, side, press, phase) {
    const dx = baseX - tipX,
      dy = baseY - tipY,
      len = Math.hypot(dx, dy),
      angle = Math.atan2(-dx, dy);
    c.save();
    c.translate(tipX, tipY);
    c.rotate(angle);
    const breadth = side < 0 ? 1 : 0.98;
    c.scale(breadth * (1 + 0.07 * press), 1 - 0.035 * press);
    const length = Math.max(52, len);
    const coat = gradient(c, -23, 0, 25, length * 0.7, [
      [0, "#bc7543"],
      [0.23, "#e3a45d"],
      [0.57, "#f8c479"],
      [0.8, "#eda760"],
      [1, "#c7824c"],
    ]);
    const arm = `M-19 4 Q-20 33 -16 ${length * 0.45} Q-15 ${length * 0.76} -25 ${length + 7} Q0 ${length + 21} 24 ${length + 4} Q20 ${length * 0.74} 19 ${length * 0.5} Q26 34 21 6Z`;
    path(c, arm, coat, "#a16c494d", 1.1);
    c.save();
    c.clip(new Path2D(arm));
    for (let j = 0; j < 3; j++) {
      const y = 27 + j * 17;
      path(c, `M-23 ${y}q15 -2 24 8q-17 -4 -24 1Z`, "#c17a4590");
    }
    for (let j = 0; j < 66; j++) {
      let x = (noise(j) - 0.5) * 45,
        y = noise(j + 51) * length;
      line(c, [x, y, x - 1.1, y + 2.5], "#fff1cd39", 0.8);
    }
    c.restore();
    c.save();
    c.scale(1 + 0.1 * press, 1 - 0.12 * press);
    c.rotate(0.1 * side * (1 - press) + 0.025 * Math.sin(phase));
    const mitten = gradient(c, -21, -18, 17, 22, [
      [0, "#f8dcb4"],
      [0.32, "#fff0cf"],
      [0.64, "#f8dbad"],
      [1, "#dca56f"],
    ]);
    path(
      c,
      "M-21 9Q-25 4 -22 -6Q-23 -14 -17 -18Q-12 -22 -8 -19Q-4 -27 3 -24Q8 -25 12 -19Q18 -21 21 -15Q26 -8 23 1Q24 14 14 20Q2 28 -12 20Q-20 16 -21 9Z",
      mitten,
      "#ae805764",
      1.1,
    );
    path(
      c,
      "M-11 -18q-4 5 -3 11M4 -23q-4 5 -3 12M15 -18q-4 2 -4 8",
      null,
      "#c5977188",
      1.25,
    );
    for (let i = 0; i < 13; i++) {
      let x = (noise(80 + i) - 0.5) * 30,
        y = 4 + noise(i + 7) * 9;
      line(c, [x, y, x + 1, y - 2], "#fff6d7aa", 1);
    }
    if (press > 0.45) {
      for (let i = -1; i < 2; i++)
        path(
          c,
          `M${i * 10 - 2} ${-17 - Math.cos(i) * 4}q1 -3 4 -5q0 3 -2 5Z`,
          "#fff5d9",
          "#bc978366",
          0.6,
        );
    }
    c.restore();
    c.restore();
  }
  class ScratchAtelier {
    constructor(canvas) {
      this.canvas = canvas;
      this.c = canvas.getContext("2d");
      this.kind = null;
      this.kitten = document.getElementById("roomKitten_away");
      this.sizeKey = "";
      this.pops = new Map();
      this.flakes = [];
      this.lastTime = 0;
      this.held = false;
      this.side = 1;
      this.grain = grain;
    }
    supports(kind) {
      return kind === "card" || kind === "bubble";
    }
    setMaterial(kind) {
      this.kind = this.supports(kind) ? kind : null;
      this.canvas.hidden = !this.kind;
      this.canvas.parentElement.dataset.atelier = this.kind || "";
      this.sizeKey = "";
      this.renew();
      this.lastTime = 0;
      this.held = false;
      this.cursor = null;
      this.lastContact = -Infinity;
      this.press = 0;
      this.target = null;
    }
    renew() {
      this.pops.clear();
      this.flakes = [];
      this.paperImage = null;
      this.markCount = -1;
      this.lastTrail = null;
    }
    release() {
      this.held = false;
      this.lastTrail = null;
    }
    layout(zoom = 1) {
      const cw = this.canvas.clientWidth,
        ch = this.canvas.clientHeight;
      if (cw < 2 || ch < 2) return;
      const h = (ch * W) / cw,
        ratio = Math.min(2, window.devicePixelRatio || 1),
        key = [cw, ch, ratio, this.kind, zoom.toFixed(3)].join("/");
      if (key === this.sizeKey) return;
      this.sizeKey = key;
      const w = 354 * zoom,
        bh = Math.min(365, Math.max(194, h * 0.39)) * zoom;
      this.l = {
        cw,
        ch,
        h,
        bw: w,
        bh,
        x: (W - w) / 2,
        y: h * 0.53 - bh * 0.44,
      };
      if (
        this.canvas.width !== Math.round(cw * ratio) ||
        this.canvas.height !== Math.round(ch * ratio)
      ) {
        this.canvas.width = Math.round(cw * ratio);
        this.canvas.height = Math.round(ch * ratio);
      }
      const r = this.canvas.width / W,
        background = surface(W, h, r);
      backdrop(background.c, h);
      workbenchBase(background.c, this.l, this.kind);
      this.background = background.canvas;
      this.paperImage = null;
      this.markCount = -1;
      this.paperPattern = makeCardPattern(this.c);
      this.corePattern = makeCorePattern(this.c);
    }
    pick(px, py) {
      if (!this.l) this.layout();
      const l = this.l;
      if (!l) return null;
      const x = (px * W) / l.cw - l.x,
        y = (py * W) / l.cw - l.y + x * 0.025;
      if (x < 0 || y < 0 || x >= l.bw || y >= l.bh) return null;
      return [(x / l.bw) * 2 - 1, (y / l.bh) * 2 - 1];
    }
    aim(x, y, contact, start) {
      if (!this.l) return;
      const scale = W / this.l.cw;
      if (start || !this.target) {
        this.side = x < this.l.cw * 0.5 ? -1 : 1;
      }
      this.target = [x * scale, y * scale];
      this.held = contact;
      if (contact) this.lastContact = performance.now();
    }
    tear(state, from, to, halfX, halfZ) {
      const a = [from[0] / halfX, from[2] / halfZ],
        b = [to[0] / halfX, to[2] / halfZ];
      const last = state.marks.at(-1);
      if (
        last &&
        this.lastTrail === last &&
        Math.hypot(last[2] - a[0], last[3] - a[1]) < 0.04
      ) {
        const dx = last[2] - last[0],
          dy = last[3] - last[1],
          ex = b[0] - a[0],
          ey = b[1] - a[1];
        if (Math.hypot(dx, dy) < 0.13 && dx * ex + dy * ey >= 0) {
          last[2] = b[0];
          last[3] = b[1];
          this.markCount = -1;
          return;
        }
      }
      const item = [a[0], a[1], b[0], b[1]];
      state.marks.push(item);
      this.lastTrail = item;
      if (state.marks.length > 1400) {
        state.marks.splice(0, 1);
        this.markCount = -1;
      }
      if (Math.random() < 0.55 && this.target) {
        for (let i = 0; i < 2; i++)
          this.flakes.push({
            x: this.target[0],
            y: this.target[1],
            vx: (Math.random() - 0.5) * 86,
            vy: -22 - Math.random() * 69,
            t: 0,
            life: 0.35 + Math.random() * 0.32,
            rot: Math.random() * 5,
          });
      }
      if (this.flakes.length > 42)
        this.flakes.splice(0, this.flakes.length - 42);
    }
    pop(i) {
      this.pops.set(i, performance.now());
    }
    paper(c, state) {
      const { bw, bh } = this.l,
        r = Math.min(2, this.canvas.width / W);
      if (
        !this.paperImage ||
        this.markCount < 0 ||
        this.markCount > state.marks.length
      ) {
        this.paperImage = surface(bw, bh, r);
        this.markCount = 0;
        const p = this.paperImage.c;
        box(p, 0, 0, bw, bh, 8, this.paperPattern);
        speckle(p, 0, 0, bw, bh);
        for (let i = 0; i < 6; i++)
          line(
            p,
            [7, bh - 2 - i * 0.82, bw - 6, bh - 2 - i * 0.82],
            i % 2 ? "#8f613955" : "#fff0ba88",
            0.7,
          );
      }
      const p = this.paperImage.c;
      for (let i = this.markCount; i < state.marks.length; i++) {
        const [ax, ay, bx, by] = state.marks[i];
        const x = ((ax + 1) * bw) / 2,
          y = ((ay + 1) * bh) / 2,
          xx = ((bx + 1) * bw) / 2,
          yy = ((by + 1) * bh) / 2;
        const length = Math.hypot(xx - x, yy - y);
        if (length < 0.07) continue;
        const nx = -(yy - y) / length,
          ny = (xx - x) / length;
        for (let tine = -1; tine <= 1; tine++) {
          const offset = tine * 4.8,
            xa = x + nx * offset,
            ya = y + ny * offset,
            xb = xx + nx * offset,
            yb = yy + ny * offset;
          const ribbon = new Path2D();
          const pieces = Math.max(2, Math.ceil(length / 3.7));
          let edge = [];
          for (let j = 0; j <= pieces; j++) {
            let t = j / pieces,
              fray = 1.4 + noise(i * 13 + j + tine) * 1.8;
            edge.push([mix(xa, xb, t) + nx * fray, mix(ya, yb, t) + ny * fray]);
          }
          edge.forEach(([u, v], j) =>
            j ? ribbon.lineTo(u, v) : ribbon.moveTo(u, v),
          );
          ribbon.lineTo(xb - nx * 2.1, yb - ny * 2.1);
          ribbon.lineTo(xa - nx * 2.1, ya - ny * 2.1);
          ribbon.closePath();
          p.fillStyle = this.corePattern;
          p.fill(ribbon);
          line(p, edge.flat(), "#fff0c8", 1.15);
          if (i % 4 === 0 && tine === 1)
            line(p, [xb, yb, xb + nx * 3 + 1, yb + ny * 3 - 2], "#f7dfa9", 1.1);
        }
      }
      this.markCount = state.marks.length;
      c.drawImage(this.paperImage.canvas, 0, 0, bw, bh);
    }
    bubbles(c, state, now) {
      const { bw, bh } = this.l;
      box(
        c,
        0,
        0,
        bw,
        bh,
        9,
        gradient(c, 0, 0, bw, bh, [
          [0, "#c1d7ce"],
          [0.44, "#a6c8bc"],
          [1, "#79a89e"],
        ]),
        "#8bafa3",
      );
      const cw = bw / 10,
        ch = bh / 8,
        rx = cw * 0.416,
        ry = Math.min(ch * 0.415, rx * 1.13);
      for (let i = 0; i < 80; i++) {
        const x = ((i % 10) + 0.5) * cw,
          y = (Math.floor(i / 10) + 0.5) * ch;
        const done = state.cells[i] >= 1,
          age = this.pops.has(i) ? (now - this.pops.get(i)) / 1000 : 1;
        const height = done ? Math.pow(1 - clamp(age / 0.16), 2) : 1;
        if (done && age > 0.45) this.pops.delete(i);
        oval(c, x, y + 2, rx + 0.5, ry + 0.8, done ? "#92afa3" : "#779e92");
        if (height < 0.7) {
          oval(c, x, y, rx * 0.93, ry * 0.93, "#abc3b4");
          oval(c, x + 0.4, y + 0.6, rx * 0.76, ry * 0.72, "#9eb9aa");
          const rot = noise(i) * 6;
          for (let k = 0; k < 5; k++) {
            let a = rot + k * 1.257;
            line(
              c,
              [
                x + Math.cos(a) * rx * 0.84,
                y + Math.sin(a) * ry * 0.81,
                x + Math.cos(a + 0.32) * rx * 0.41,
                y + Math.sin(a + 0.32) * ry * 0.39,
                x + Math.cos(a + 1.1) * rx * 0.09,
                y + Math.sin(a + 1.1) * ry * 0.15,
              ],
              k % 2 ? "#d0d9bd" : "#7e9f91",
              0.8,
            );
          }
        }
        if (height > 0.01) {
          let yy = y - 2.3 * height;
          const g = c.createRadialGradient(
            x - rx * 0.34,
            yy - ry * 0.45,
            1,
            x,
            yy,
            rx * 1.18,
          );
          g.addColorStop(0, "#f8ffe9");
          g.addColorStop(0.27, "#c5e4d7");
          g.addColorStop(0.6, i % 4 === 0 ? "#accaca" : "#afd8cb");
          g.addColorStop(0.87, "#83aaa2");
          g.addColorStop(1, "#d6e6cf");
          oval(c, x, yy, rx, ry * (0.84 + 0.16 * height), g);
          oval(
            c,
            x - rx * 0.34,
            yy - ry * 0.42,
            rx * 0.31,
            ry * 0.12,
            "#ffffffc9",
            -0.38,
          );
          oval(
            c,
            x + rx * 0.38,
            yy + ry * 0.46,
            rx * 0.2,
            ry * 0.07,
            "#f9e6c888",
            -0.38,
          );
        }
        if (done && age < 0.21) {
          c.strokeStyle = "rgba(255,248,212," + 0.75 * (1 - age / 0.21) + ")";
          c.lineWidth = 1.5;
          c.beginPath();
          c.ellipse(
            x,
            y,
            rx * (1 + age * 2),
            ry * (1 + age * 2),
            0,
            0,
            Math.PI * 2,
          );
          c.stroke();
        }
      }
    }
    draw(state, zoom) {
      this.layout(zoom);
      if (!this.l) return;
      const now = performance.now(),
        dt = Math.min(0.06, (now - this.lastTime) / 1000 || 0.016);
      this.lastTime = now;
      const c = this.c,
        { h, x, y, bw, bh } = this.l,
        ratio = this.canvas.width / W;
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
      c.drawImage(this.background, 0, 0, W, h);
      c.save();
      c.transform(1, -0.025, 0, 1, x, y);
      if (this.kind === "card") this.paper(c, state);
      else this.bubbles(c, state, now);
      c.restore();
      // Move the kitten's shoulders with the working paw. Its reach stays short,
      // even when the player sweeps from the far left to the far right.
      const working =
        this.target && (this.held || now - this.lastContact < 135);
      const follow = 1 - Math.exp(-dt * (working ? 36 : 9));
      const restY = y + bh + 42;
      const tip = (this.cursor ??= [W * 0.59, restY]);
      const tx = working ? this.target[0] : W * 0.59;
      const ty = working ? this.target[1] + 10 : restY;
      tip[0] = mix(tip[0], tx, follow);
      tip[1] = mix(tip[1], ty, follow);
      const side = working ? this.side : 1;
      const cx = clamp(tip[0] - side * 41, 54, W - 54);
      const cy = tip[1] + (working ? 30 : 27) + Math.sin(now * 0.002) * 1.4;
      this.press = mix(
        this.press || 0,
        working ? 1 : 0,
        1 - Math.exp(-dt * 20),
      );
      oval(c, cx + 6, cy + 80, 54, 12, "#69503722");
      for (const hand of [-1, 1]) {
        const active = hand === side;
        const px = active ? tip[0] : cx + hand * 35,
          py = active ? tip[1] : cy + 20;
        oval(c, px + 2, py + 3, 14, 5, "#73563839", hand * 0.13);
        c.save();
        c.translate(px, py);
        c.scale(0.68, 0.68);
        paintWrist(
          c,
          0,
          0,
          (cx + hand * 25 - px) / 0.68,
          (cy + 55 - py) / 0.68,
          hand,
          active ? this.press : 0,
          now * 0.003,
        );
        c.restore();
      }
      if (this.kitten.complete && this.kitten.naturalWidth) {
        c.save();
        c.translate(cx, cy + 37);
        c.rotate((working ? side * -0.065 : 0) + Math.sin(now * 0.002) * 0.014);
        c.drawImage(this.kitten, -49, -48, 104, 130);
        c.restore();
      } else {
        oval(c, cx, cy + 30, 39, 42, "#e5a561");
      }
      for (const flake of this.flakes) {
        flake.t += dt;
        flake.x += flake.vx * dt;
        flake.y += flake.vy * dt;
        flake.vy += 220 * dt;
        c.save();
        c.globalAlpha = clamp((flake.life - flake.t) * 9);
        c.translate(flake.x, flake.y);
        c.rotate(flake.rot + flake.t * 6);
        path(c, "M-3 0L0 -2L4 -1L1 1.5Z", "#ffe6ae", "#bd905e", 0.5);
        c.restore();
      }
      this.flakes = this.flakes.filter((f) => f.t < f.life);
    }
  }
  window.ScratchAtelier = ScratchAtelier;
})();
