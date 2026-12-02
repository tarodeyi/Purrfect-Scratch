/* Local adaptation of the game logic in the supplied v20 playable build. */
(function () {
  "use strict";
  const Vt = () => {},
    Fn = {
      clear: Vt,
      clearColor: Vt,
      viewport: Vt,
      depthMask: Vt,
      uniform3fv: Vt,
      uniform2f: Vt,
    };
  function Sa(f, v) {
    if (f.isContextLost()) throw Error(`WebGL context lost during ${v}`);
    const z = f.getError();
    if (z !== f.NO_ERROR) throw Error(`WebGL ${v}: error 0x${z.toString(16)}`);
  }
  function jn(f, v, z) {
    const p = f.getContext("webgl", {
      antialias: true,
      alpha: false,
      preserveDrawingBuffer: false,
    });
    if (!p) throw Error("WebGL context creation returned null");
    const x = [],
      R = [];
    let y = null;
    function Z(M = false) {
      var Q;
      for (const q of x) p.deleteShader(q);
      for (const q of R) p.deleteBuffer(q);
      (y && p.deleteProgram(y),
        (x.length = R.length = 0),
        (y = null),
        M &&
          !p.isContextLost() &&
          ((Q = p.getExtension("WEBGL_lose_context")) == null ||
            Q.loseContext()));
    }
    function H(M, Q, q) {
      const F = p.createShader(M);
      if (!F) throw Error(`WebGL could not allocate the ${q} shader`);
      if (
        (x.push(F),
        p.shaderSource(F, Q),
        p.compileShader(F),
        !p.getShaderParameter(F, p.COMPILE_STATUS))
      )
        throw Error(
          `WebGL ${q} shader compilation failed: ${p.getShaderInfoLog(F) || "no compiler message"}`,
        );
      return F;
    }
    try {
      if ((Sa(p, "context creation"), (y = p.createProgram()), !y))
        throw Error("WebGL could not allocate its shader program");
      if (
        (p.attachShader(y, H(p.VERTEX_SHADER, v, "vertex")),
        p.attachShader(y, H(p.FRAGMENT_SHADER, z, "fragment")),
        p.linkProgram(y),
        !p.getProgramParameter(y, p.LINK_STATUS))
      )
        throw Error(
          `WebGL program linking failed: ${p.getProgramInfoLog(y) || "no linker message"}`,
        );
      for (const F of x) (p.detachShader(y, F), p.deleteShader(F));
      ((x.length = 0), p.useProgram(y));
      const M = {};
      for (const F of [
        "Pos",
        "Scale",
        "X",
        "Y",
        "Z",
        "Eye",
        "Right",
        "Up",
        "Forward",
        "Size",
        "Color",
        "Gloss",
        "Pattern",
        "Alpha",
      ])
        if (((M[F] = p.getUniformLocation(y, `u${F}`)), M[F] === null))
          throw Error(`WebGL uniform u${F} is unavailable`);
      const Q = p.getAttribLocation(y, "aPos"),
        q = p.getAttribLocation(y, "aNor");
      if (Q < 0 || q < 0) throw Error("WebGL mesh attributes are unavailable");
      return (
        p.enableVertexAttribArray(Q),
        p.enableVertexAttribArray(q),
        p.enable(p.DEPTH_TEST),
        p.enable(p.BLEND),
        p.blendFunc(p.SRC_ALPHA, p.ONE_MINUS_SRC_ALPHA),
        Sa(p, "program setup"),
        {
          gl: p,
          U: M,
          ap: Q,
          pickMaterialPoint: q,
          release: Z,
          upload(F) {
            const U = p.createBuffer();
            if (!U) throw Error("WebGL could not allocate a mesh buffer");
            return (
              R.push(U),
              p.bindBuffer(p.ARRAY_BUFFER, U),
              p.bufferData(p.ARRAY_BUFFER, F, p.STATIC_DRAW),
              Sa(p, "mesh upload"),
              U
            );
          },
        }
      );
    } catch (M) {
      throw (Z(true), M);
    }
  }
  function En(f, v) {
    var p;
    const z = f.cloneNode(false);
    f.replaceWith(z);
    try {
      const x = z.getContext("2d", { alpha: false });
      if (!x || ((p = x.isContextLost) != null && p.call(x)))
        throw Error("Canvas 2D context is unavailable");
      return { canvas: z, ctx: x, gl: Fn };
    } catch (x) {
      throw Error(
        `Neither cottage renderer could start. ${String(v)}; ${String(x)}`,
        { cause: x },
      );
    }
  }
  const fa = Math.PI * 2,
    Tt = (f, v = 0, z = 1) => Math.max(v, Math.min(z, f)),
    it = (f, v, z) => f + (v - f) * z,
    ua = (f) => ((f = Tt(f)), f * f * (3 - 2 * f)),
    wr = [
      [25.5, 29, 0.65, 0.88, 159, 0.22, 5.85],
      [27.8, 23.2, 0.82, 0.89, 191, 0.18, 6.63],
      [23.4, 26.7, 0.95, 1.19, 142, 0.29, 7.35],
      [24.6, 21.4, 1.02, 1.12, 157, 0.24, 7.82],
      [22, 20.6, 1.14, 1.26, 126, 0.34, 8.51],
      [20.5, 24.2, 0.97, 1.43, 147, 0.39, 9.03],
      [28, 24.1, 0.7, 1.07, 180, 0.26, 6.97],
      [21.9, 19.2, 1.13, 1.52, 133, 0.35, 9.38],
    ],
    Zt = [
      {
        name: "Curious",
        bed: 0.014,
        touch: 0.27,
        rate: 1.09,
        shade: 950,
        voice: 0.31,
        takes: [0, 1, 6],
      },
      {
        name: "Comfortable",
        bed: 0.066,
        touch: 0.39,
        rate: 1.04,
        shade: 865,
        voice: 0.37,
        takes: [0, 2, 3, 6],
      },
      {
        name: "Relaxed",
        bed: 0.119,
        touch: 0.51,
        rate: 0.98,
        shade: 750,
        voice: 0.42,
        takes: [2, 3, 4, 5],
      },
      {
        name: "Very Happy",
        bed: 0.178,
        touch: 0.63,
        rate: 0.98,
        shade: 825,
        voice: 0.6,
        takes: [2, 4, 5, 6, 7],
      },
      {
        name: "Blissful",
        bed: 0.245,
        touch: 0.74,
        rate: 0.94,
        shade: 710,
        voice: 0.66,
        takes: [3, 4, 5, 7],
      },
    ];
  function kr(f) {
    let v = f | 0 || 17;
    return () => (
      (v ^= v << 13),
      (v ^= v >>> 17),
      (v ^= v << 5),
      (v >>> 0) / 4294967296
    );
  }
  function Ln(f, v, z = 0) {
    const [p, x, R, y, Z, H, M] = wr[v],
      Q = Math.min(24e3, f.sampleRate),
      q = f.createBuffer(1, Math.round(Q * M), Q),
      F = q.getChannelData(0),
      U = kr(1327065643 + (v + 1) * 7853 + z * 67);
    let I = 0,
      $ = 0.52 + U() * 0.48,
      ke = z % 2 === 1,
      ve = 0.22,
      Y = 0,
      Me = 0.041,
      Ee = 0.18,
      Ce = 0,
      A = 0,
      B = 0,
      W = 0,
      oe = 0.6,
      b = 0.6,
      re = U() * fa,
      g = U() * 4,
      ne = 0,
      le = 0;
    for (let ye = 0; ye < F.length; ye++) {
      const C = ye / Q,
        ee = 1 / Q;
      ((I += ee),
        (Y += ee),
        I > $ &&
          ((I -= $),
          (ke = !ke),
          ($ = (ke ? R : y) * it(0.79, 1.23, U())),
          (ve = ve * 0.6 + 0.4 * U())));
      const xe = Tt(I / $),
        X = Math.sin(Math.PI * xe) ** 0.68,
        P = 0.21 + X * (ke ? 0.58 : 0.76) + ve * 0.1;
      if (Y > Me) {
        ((Y -= Me), (ne = it(ne, (U() - 0.5) * 0.16, 0.42)));
        const nr =
          (ke ? x : p) * (1 + ne + 0.057 * Math.sin(C * 2.2 + g) + 0.038 * X);
        ((Me = (0.88 + U() * 0.24) / nr),
          (Ee = 0.15 + U() * 0.17),
          (b = 0.78 + U() * 0.29));
      }
      oe += (b - oe) * 0.0035;
      const j = Tt(Y / Me),
        ce =
          Math.exp(-((j - Ee) ** 2) * 23) * 0.75 +
          Math.exp(-((j - 0.56) ** 2) * 13) * 0.19,
        N = U() * 2 - 1;
      ((Ce += 0.26 * (N - Ce)),
        (A += 0.057 * (Ce - A)),
        (B += 0.009 * (Ce - B)),
        (re += (fa * (60 + p * 0.95 + 6 * ne + 5 * X)) / Q),
        (W += (fa * (Z * (1 + ne * 0.47) + 12 * X)) / Q));
      const zt =
          0.11 * Math.sin(re) +
          0.105 * Math.sin(re * 1.58 + 0.55 * Math.sin(W)) +
          0.073 * Math.sin(re * 2.21),
        ie = ce * oe * (0.5 * A + 0.18 * Ce + 0.59 * B),
        Le =
          (Math.sin(W) * 0.084 + Math.sin(W * 2.17) * 0.027) *
          (0.23 + ce * 0.66),
        Be = (A * 0.24 + (Ce - A) * 0.072) * H * (ke ? 0.9 : 0.58) * X,
        pa = (zt * (0.16 + ce * 0.84) + ie + Le) * P + Be;
      le += 0.002 * (pa - le);
      const qa = Math.min(ua(C / 0.105), ua((M - C) / 0.14));
      F[ye] = Math.tanh((pa - le) * 2.18) * qa;
    }
    return q;
  }
  const Zn = [
    [392, 0.58, 1],
    [325, 0.73, 1],
    [528, 0.34, 2],
    [466, 0.44, 2],
    [211, 0.61, 3],
    [264, 0.54, 3],
    [168, 0.88, 4],
    [187, 0.74, 4],
  ];
  function In(f, v) {
    const [z, p, x] = Zn[v],
      R = Math.min(24e3, f.sampleRate),
      y = f.createBuffer(1, Math.round(R * p), R),
      Z = y.getChannelData(0),
      H = kr(33221 + v * 991);
    let M = 0,
      Q = 0,
      q = 0,
      F = 0;
    for (let U = 0; U < Z.length; U++) {
      const I = U / R,
        $ = I / p,
        ke = H() * 2 - 1;
      ((Q += 0.12 * (ke - Q)),
        (q += 0.035 * (Q - q)),
        (F += 0.0025 * (ke - F)));
      const ve =
        x === 1
          ? 0.68 + 0.42 * Math.sin(Math.PI * $ ** 0.65)
          : x === 2
            ? 0.91 +
              0.25 * Math.sin(Math.PI * $) +
              0.11 * Math.sin($ * fa * 1.8)
            : 1.12 - 0.37 * $;
      M += (fa * z * (ve + 0.12 * F + 0.023 * Math.sin(I * 30))) / R;
      const Y = ua($ / (x === 2 ? 0.11 : 0.25)) * ua((1 - $) / 0.47),
        Me =
          x === 2
            ? 0.5 + 0.5 * Math.sin(I * 26) ** 2
            : x === 3
              ? 0.63 + 0.37 * Math.sin(I * 37) ** 2
              : 1,
        Ee =
          0.62 * Math.sin(M) +
          0.24 * Math.sin(M * 2 + 0.33 * Math.sin(M)) +
          0.1 * Math.sin(M * 3.02);
      Z[U] =
        Y *
        Me *
        (x === 4
          ? 0.035 * Ee + q * 0.27 + Q * 0.034
          : 0.178 * Ee + 0.04 * Q + 0.017 * q);
    }
    return y;
  }
  function Nn(f, v) {
    const z = 4 * (1 - Math.exp(-Math.max(0, f) / 104)) + 0.4 * Tt(v);
    return Tt(z, 0, 4);
  }
  const Bn = new Float32Array(28).map((f, v) =>
      Math.sin((v / 27) * Math.PI * 0.5),
    ),
    Mr = new Float32Array(28).map((f, v) => Math.cos((v / 27) * Math.PI * 0.5));
  function On(f, v) {
    const z = f.createBiquadFilter(),
      p = f.createBiquadFilter(),
      x = f.createDynamicsCompressor(),
      R = f.createGain();
    ((z.type = "highpass"),
      (z.frequency.value = 54),
      (z.Q.value = 0.62),
      (p.type = "lowpass"),
      (p.frequency.value = 900),
      (p.Q.value = 0.36),
      (x.threshold.value = -17),
      (x.knee.value = 19),
      (x.ratio.value = 2.1),
      (x.attack.value = 0.022),
      (x.release.value = 0.32),
      (R.gain.value = 0),
      z.connect(p),
      p.connect(x),
      x.connect(R),
      R.connect(v));
    const y = [],
      Z = [],
      H = new Set();
    let M = 0,
      Q = 0,
      q = 0,
      F = 0,
      U = 0,
      I = null,
      $ = -1,
      ke = 0,
      ve = -1;
    function Y(W) {
      return y[W] || (y[W] = Ln(f, W, ++ke));
    }
    function Me(W) {
      const oe = W
        ? 4
        : Math.min(4, Math.round(M + 0.75 * (Math.random() - 0.5)));
      let b = Zt[oe].takes.filter((g) => !Z.includes(g));
      b.length || (b = wr.map((g, ne) => ne).filter((g) => !Z.includes(g)));
      const re = b[Math.floor(Math.random() * b.length)];
      return (Z.push(re), Z.length > 3 && Z.shift(), re);
    }
    function Ee(W = false, oe = false) {
      const b = f.currentTime;
      if (oe && I && I.end > b && (U - b < 1.24 || b - I.at < 1.07)) return;
      const re = Me(W),
        g = f.createBufferSource(),
        ne = f.createGain(),
        le = Y(re),
        ye = Math.min(4, Math.floor(M)),
        C = M - ye,
        ee =
          (W ? 0.94 : it(Zt[ye].rate, Zt[Math.min(4, ye + 1)].rate, C)) *
          (0.984 + Math.random() * 0.032),
        xe = 0.94,
        X = oe ? b + 0.045 : Math.max(b + 0.045, U),
        P = le.duration / ee;
      if (
        ((g.buffer = le),
        (g.playbackRate.value = ee),
        g.connect(ne),
        ne.connect(z),
        (ne.gain.value = 0),
        ne.gain.setValueCurveAtTime(Bn, X, xe),
        I && I.end > X)
      ) {
        const ce = Math.min(xe, I.end - X);
        if (
          (oe || !I.fadePlanned) &&
          (I.fade.gain.cancelScheduledValues(X),
          I.fade.gain.setValueCurveAtTime(Mr, X, ce),
          oe)
        )
          try {
            I.source.stop(X + ce + 0.005);
          } catch {}
      }
      ((U = X + P - xe), ne.gain.setValueCurveAtTime(Mr, U, xe));
      const j = { source: g, fade: ne, at: X, end: X + P, fadePlanned: true };
      ((I = j),
        H.add(j),
        (g.onended = () => {
          (g.disconnect(), ne.disconnect(), H.delete(j), I === j && (I = null));
        }),
        g.start(X));
    }
    function Ce(W = 5.6) {
      ((F = f.currentTime + W), Ee(true, true));
    }
    function A(W, { total: oe, mode: b, active: re, speed: g, bliss: ne }) {
      const le = f.currentTime;
      Q = Tt(Q + (re ? W * (0.085 + 0.065 * g) : -W * 0.091));
      const ye = le < F,
        C = ne || ye;
      M = it(M, Nn(oe, Q), 1 - Math.exp(-W * 0.62));
      const ee = Math.min(4, Math.floor(M)),
        xe = M - ee,
        X = Zt[ee],
        P = Zt[Math.min(4, ee + 1)],
        j = it(X.bed, P.bed, xe),
        ce = it(
          0.33 + 0.67 * ua(Math.sin(le * 0.88 + 0.23) * 0.5 + 0.5),
          1,
          Tt(M * 0.76),
        ),
        N = j * ce * (b === "home" ? 0.18 : b === "room" ? 0.68 : 1),
        zt =
          it(X.touch, P.touch, xe) * Tt((re ? 0.52 + 0.19 * g : 0) + Q * 0.45),
        ie = C ? 0.81 : Math.max(N, zt);
      if (
        ((q = it(q, ie, 1 - Math.exp(-W * (ie > q ? 1.6 : 0.54)))),
        f.state !== "running")
      )
        return q;
      if (((q > 0.009 || ye) && (!I || le + 0.13 >= U) && Ee(C), le >= $)) {
        $ = le + 0.065;
        const Le = it(X.shade, P.shade, xe) + g * 44 - (C ? 52 : 0);
        (p.frequency.setTargetAtTime(Le, le, 0.4),
          R.gain.setTargetAtTime(q * 0.91, le, ye ? 0.22 : 0.33));
      }
      return q;
    }
    function B(W = false) {
      const b = (
        W
          ? [2, 3, 4, 5, 6, 7]
          : M < 1.6
            ? [0, 1, 2, 3, 6]
            : M < 2.8
              ? [1, 3, 4, 5, 6, 7]
              : [0, 2, 3, 4, 5, 6, 7]
      ).filter((re) => re !== ve);
      return ((ve = b[Math.floor(Math.random() * b.length)]), ve);
    }
    return {
      tick: A,
      audition: Ce,
      pickExpression: B,
      voiceAmount: () =>
        it(Zt[Math.floor(M)].voice, Zt[Math.ceil(M)].voice, M % 1),
      dispose() {
        for (const W of H) {
          try {
            W.source.stop();
          } catch {}
          (W.source.disconnect(), W.fade.disconnect());
        }
        (H.clear(), R.disconnect());
      },
    };
  }
  const Yt = [
      [-0.76, 0.93, 2.02],
      [0.76, 0.93, 2.02],
    ],
    Pa = (f, v, z) => Math.max(v, Math.min(z, f)),
    It = (f, v, z) => f + (v - f) * z,
    Tr = (f) => ((f = Pa(f, 0, 1)), f * f * (3 - 2 * f));
  function rr(f, v, z, p) {
    const x = (f ? -0.14 : 0.14) + p * 0.095,
      R = 0.3 - z * 0.19,
      y = Math.cos(x),
      Z = Math.sin(x),
      H = Math.cos(R),
      M = Math.sin(R);
    return {
      point: v,
      basis: [
        [y, 0, -Z],
        [Z * M, H, y * M],
        [Z * H, -M, y * H],
      ],
      press: z,
    };
  }
  function Dn() {
    const f = Yt.map((q, F) => rr(F, q, 0, 0)),
      v = [...Yt[1]],
      z = Yt.map((q) => q.slice());
    let p = 1,
      x = -9,
      R = 0,
      y = false,
      Z = 0,
      H = [0, 0],
      M = null;
    function Q(q, F) {
      const U = Pa(q - Z || 0.016, 0.008, 0.075);
      Z = q;
      const I = q - x,
        $ = I < 0.2 || y,
        ke =
          I > 0.19 && I < 0.48
            ? Math.sin(((I - 0.19) / 0.29) * Math.PI) * 0.095
            : 0,
        ve =
          F === "plastic"
            ? [1.15, 1.83]
            : F === "soap" || F === "sand"
              ? [1.02, 1.98]
              : [0.93, 2.02];
      for (let Y = 0; Y < 2; Y++) {
        const Me =
            0.5 +
            0.5 * Math.sin(R + (Y === p ? Math.PI * 0.45 : -Math.PI * 0.55)),
          Ee = Y === p ? 1 : Tr((Me - 0.3) * 1.5) * Tr((R - 0.6) * 0.36) * 0.67,
          Ce = $ ? Ee : 0,
          A = Ce * (0.25 + Me * 0.75),
          B = Yt[Y][0],
          W = It(
            B,
            Pa(
              v[0] + (Y === p ? 0 : Y === 0 ? -0.7 : 0.7),
              Y === 0 ? -1.42 : 0.22,
              Y === 0 ? -0.22 : 1.42,
            ),
            Ce * 0.86,
          ),
          oe = It(
            ve[0] +
              Math.sin(q * 2.6 + Y * 0.85) * 0.023 +
              ke * (Y === p ? 1 : 0.5),
            v[1] + 0.185 + 0.083 * (1 - A),
            Ce,
          ),
          b = It(
            ve[1],
            Pa(
              v[2] + 0.4 + (1 - Me) * 0.16,
              F === "plastic" ? 1.03 : 0.63,
              2.28,
            ),
            Ce,
          ),
          re = 1 - Math.exp(-U * ($ ? 25 : 12));
        ((z[Y][0] = It(z[Y][0], W, re)),
          (z[Y][1] = It(z[Y][1], oe, re)),
          (z[Y][2] = It(z[Y][2], b, re)),
          (H[Y] = It(H[Y], A, 1 - Math.exp(-U * 31))),
          (f[Y] = rr(Y, z[Y].slice(), H[Y], Ce * (Me - 0.5))));
      }
      return ((y = false), f);
    }
    return {
      poses: f,
      sample: Q,
      begin(q) {
        ((p = q), (M = null), (R = 0));
      },
      aim(q, F = 0) {
        const [U, I, $] = q.p;
        ((R += M
          ? Math.min(0.95, Math.hypot(U - M[0], $ - M[2], I - M[1]) * 11)
          : 0),
          (M = q.p),
          (v[0] = U),
          (v[1] = I),
          (v[2] = $),
          (x = F),
          (y = true));
      },
      end(q = false) {
        ((M = null), q && ((y = false), (x = -9)));
      },
      reset(q = 0) {
        ((x = -9), (R = 0), (y = false), (M = null), (Z = q));
        for (let F = 0; F < 2; F++)
          ((z[F] = Yt[F].slice()), (H[F] = 0), (f[F] = rr(F, Yt[F], 0, 0)));
      },
    };
  }
  const Ca = (f, v, z) => Math.min(z, Math.max(v, f)),
    Ra = (f, v, z) => f + (v - f) * z,
    Gn = (f) => ((f = Ca(f, 0, 1)), f * f * (3 - 2 * f)),
    zr = {
      card: [3.06, 1.17, 3.14],
      chalk: [3.05, 1.15, 3.27],
      rope: [3.04, 1.21, 3.26],
      slime: [2.97, 1.21, 3.1],
      plastic: [2.7, 1.73, 2.51],
      velvet: [3.04, 1.21, 3.14],
      soap: [3.03, 1.32, 3.35],
      bubble: [3.05, 1.12, 3.18],
      sand: [3.04, 1.27, 3.37],
    };
  function closeupCamera(f, v, z = 1) {
    const [p, x, R] = zr[f] || zr.card,
      y = Gn(v / 0.48);
    return {
      at: [0, x, 0],
      eye: [0, x + Ra(R + 0.54, R, y), Ra(8, 7.4, y)],
      size: (p * Ra(1.29, 1, y)) / z,
    };
  }
  function Wn() {
    let f = 1,
      v = 1,
      z = false,
      p = 0;
    const x = new Map();
    function R() {
      const [y, Z] = x.values();
      return y && Z ? Math.hypot(y[0] - Z[0], y[1] - Z[1]) : 0;
    }
    return {
      add(y, Z, H) {
        return (
          x.size < 2 && x.set(y, [Z, H]),
          x.size === 2 && !z && ((z = true), (p = R())),
          z
        );
      },
      move(y, Z, H) {
        if ((x.has(y) && x.set(y, [Z, H]), z && x.size === 2)) {
          const M = R();
          (M > 8 && p > 8 && (f = Ca((f * M) / p, 0.82, 1.28)), (p = M));
        }
        return z;
      },
      remove(y) {
        const Z = z;
        return (x.delete(y), x.size || ((z = false), (p = 0)), Z);
      },
      get pinching() {
        return z;
      },
      get value() {
        return v;
      },
      wheel(y) {
        f = Ca(f * Math.exp(-Ca(y, -260, 260) * 0.0024), 0.82, 1.28);
      },
      tick(y) {
        return (
          (v = Ra(v, f, 1 - Math.exp(-y * 15))),
          Math.abs(v - f) < 0.001 && (v = f),
          v
        );
      },
      clear() {
        (x.clear(), (z = false), (p = 0));
      },
      reset() {
        (this.clear(), (f = 1), (v = 1));
      },
    };
  }
  function startCottage(f, v) {
    const atelier = new ScratchAtelier(f.querySelector("#atelier"));
    const z = new AbortController(),
      p = new Set();
    let x = null,
      R = null,
      y = false,
      Z = v.paused,
      H = false,
      M = "",
      Q = false;
    function q(e, t) {
      window.addEventListener(e, t, { signal: z.signal });
    }
    function F(e, t) {
      const a = window.setTimeout(() => {
        (p.delete(a), e());
      }, t);
      return (p.add(a), a);
    }
    function U(e) {
      (p.delete(e), window.clearTimeout(e));
    }
    function I() {
      const e = !Z && !H && !Ue && M === O && (O === "room" || O === "scratch");
      e !== Q && ((Q = e), v.onReady(e));
    }
    function $() {
      x !== null && (window.cancelAnimationFrame(x), (x = null));
    }
    function ke() {
      x === null && !y && !Z && !H && (x = window.requestAnimationFrame(Ce));
    }
    function ve(e) {
      H ||
        y ||
        ((H = true),
        $(),
        jt(),
        Fe.clear(),
        R == null || R.abort(),
        k && k.suspend().catch(() => {}),
        I(),
        v.onError(e));
    }
    function Y() {
      (R == null || R.abort(), (R = new AbortController()));
      const e = { signal: R.signal };
      (P.addEventListener("pointerdown", rs, e),
        P.addEventListener("pointermove", ns, e));
      for (const t of ["pointerup", "pointercancel", "lostpointercapture"])
        P.addEventListener(t, os, e);
      (P.addEventListener("wheel", ss, { ...e, passive: false }),
        N
          ? P.addEventListener(
              "contextlost",
              () => ve(Error("Canvas 2D context lost")),
              e,
            )
          : P.addEventListener(
              "webglcontextlost",
              () => Me(Error("WebGL context lost")),
              e,
            ));
    }
    function Me(e) {
      if (!(y || H)) {
        if (N) {
          ve(e);
          return;
        }
        (jt(),
          Fe.clear(),
          (ta = -1),
          R == null || R.abort(),
          (M = ""),
          (vr = -99),
          I());
        try {
          (or(e), Y(), ke());
        } catch (t) {
          ve(t);
        }
      }
    }
    function Ee(e, t) {
      try {
        renderScene(e, t);
      } catch (a) {
        Me(a);
      }
    }
    function Ce(e) {
      if (((x = null), !(y || Z || H))) {
        try {
          ds(e);
        } catch (t) {
          ve(t);
        }
        ke();
      }
    }
    const A = (e) => f.querySelector("#" + e),
      B = (e, t, a) => Math.max(t, Math.min(a, e)),
      W = (e, t, a) => e + (t - e) * a,
      oe = (e, t) => e + Math.random() * (t - e),
      b = (e, t) => e.map((a, r) => a + t[r]),
      re = (e, t) => e.map((a, r) => a - t[r]),
      g = (e, t) => e.map((a) => a * t),
      ne = (e, t) => e.reduce((a, r, n) => a + r * t[n], 0),
      le = (e, t) => [
        e[1] * t[2] - e[2] * t[1],
        e[2] * t[0] - e[0] * t[2],
        e[0] * t[1] - e[1] * t[0],
      ],
      ye = (e) => Math.hypot(...e),
      C = (e) => g(e, 1 / (ye(e) || 1)),
      ee = (e, t, a) => e.map((r, n) => W(r, t[n], a)),
      xe = (e) => {
        let t = parseInt(e.replace("#", ""), 16);
        return [
          ((t >> 16) & 255) / 255,
          ((t >> 8) & 255) / 255,
          (t & 255) / 255,
        ];
      },
      X = (e) => (typeof e == "string" ? xe(e) : e);
    let P = A("stage"),
      j,
      ce,
      N = false,
      zt = [],
      ie = 0,
      Le = null,
      Be = {},
      pa = 0,
      qa = 0;
    const nr =
        "attribute vec3 aPos,aNor;uniform vec3 uPos,uScale,uX,uY,uZ,uRight,uUp,uForward;uniform mediump vec3 uEye;uniform vec2 uSize;varying mediump vec3 vN,vP,vLocal;void main(){vLocal=aPos;vec3 p=aPos*uScale;vec3 w=uPos+uX*p.x+uY*p.y+uZ*p.z;vec3 n=aNor/max(abs(uScale),vec3(.0001));vN=normalize(uX*n.x+uY*n.y+uZ*n.z);vP=w;vec3 d=w-uEye;gl_Position=vec4(dot(d,uRight)/uSize.x,dot(d,uUp)/uSize.y,(dot(d,uForward)-16.)/18.,1.);}",
      eo = `precision mediump float;
varying mediump vec3 vN,vP,vLocal;
uniform mediump vec3 uEye;
uniform vec3 uColor;
uniform float uGloss,uPattern,uAlpha;
float grain(vec3 p){vec3 q=fract(p*.1031);q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
void main(){
  vec3 n=normalize(vN), v=normalize(uEye-vP), p=vLocal, sunlight=normalize(vec3(-.47,.85,.53));
  float facing=max(dot(n,v),0.), direct=max(dot(n,sunlight),0.), sky=n.y*.5+.5;
  float fill=max(0.,dot(n,normalize(vec3(.67,.46,-.62))));
  float rim=(1.-facing)*(1.-facing), gloss=uGloss, a=uAlpha;
  vec3 base=uColor;
  if(uPattern>.5&&uPattern<1.5){
    float flow=p.x*37.+3.1*sin(p.z*4.1+p.x*7.)+1.3*sin(p.z*9.3);
    float g=sin(flow)+.34*sin(flow*2.07+sin(p.z*7.));
    base*=.97+g*.040+.035*sin(p.x*7.5+p.z*.7);
  }else if(uPattern<2.5&&uPattern>1.5){
    float knit=sin(p.x*57.+sin(p.z*58.)*.67)*sin(p.z*67.+sin(p.x*23.));
    base*=.965+knit*.055;
    gloss+=rim*.05;
  }else if(uPattern<3.5&&uPattern>2.5){
    float twist=sin(p.x*42.+p.y*28.+sin(p.z*27.)*.89);
    float fiber=sin(p.x*119.+p.z*16.+p.y*72.);
    base*=1.+twist*.102+fiber*.056;
  }else if(uPattern>=3.5&&uPattern<5.5){
    float strand=sin(p.x*125.+p.z*61.+sin(p.y*15.+p.x*5.)*2.1);
    float tufts=sin(p.x*24.+p.y*8.+p.z*19.);
    if(uPattern<4.5){
      float tabby=sin(p.z*13.5+sin(p.y*4.8)*1.68-p.x*p.x*3.4);
      base=mix(base,base*vec3(.73,.55,.47),smoothstep(.30,.84,tabby)*smoothstep(-.77,-.30,p.y)*.67);
      base=mix(base,vec3(.995,.79,.56),smoothstep(.03,.87,-p.y)*.40);
    }
    base*=.993+strand*.009+tufts*.015;
    gloss=max(.13,gloss*.70);
  }else if(uPattern<6.5&&uPattern>5.5){
    float speck=grain(floor(p*vec3(131.,37.,109.)));
    base*=.975+.104*speck;
    gloss=.024;
  }else if(uPattern<7.5&&uPattern>6.5){
    base=mix(base,vec3(.93,.95,.88),rim*.60);
    a*=.64+.36*rim;
    gloss=max(gloss,.77);
  }else if(uPattern<9.5&&uPattern>7.5){
    float dir=uPattern<8.5?1.:-1.;
    float pile=sin(p.z*73.+sin(p.x*56.)*.45);
    base*=1.+pile*.042+rim*.23+direct*.062*dir;
    base=mix(base,vec3(.93,.73,.83),rim*.15);
    gloss=.09;
  }else if(uPattern<10.5&&uPattern>9.5){
    float seed=grain(floor(p*vec3(48.,31.,45.)));
    float grain2=grain(floor(p*vec3(85.,67.,92.)+.5));
    base*=.86+seed*.22+grain2*.14;
    gloss=.025;
  }else if(uPattern<11.5&&uPattern>10.5){
    base=mix(base,vec3(1.,.91,.80),rim*.24+.035*sin(vP.y*66.));
    gloss=.25;
  }else if(uPattern<12.5&&uPattern>11.5){
    float pulp=sin(p.x*57.+sin(p.z*38.)*.71)*sin(p.z*47.+p.x*9.);
    float pleat=sin(p.x*14.2+sin(p.z*3.4)*.61);
    float ply=sin(vP.y*89.+sin(p.x*33.))* .065*(1.-abs(n.y));
    base*=.97+pulp*.050+ply+.088*pleat+grain(floor(p*41.))*.046;
    gloss=.053;
  }else if(uPattern<13.5&&uPattern>12.5){
    base=mix(base,vec3(.97,.88,.99),rim*.37+sky*.054);
    gloss=.82;
  }else if(uPattern<14.5&&uPattern>13.5){
    float radius=length(p.xy), spokes=sin(atan(p.y,p.x)*21.+radius*6.);
    base*=1.10+.11*spokes*(1.-radius)-smoothstep(.79,.98,radius)*.27;
    gloss=.75;
  }else if(uPattern<15.5&&uPattern>14.5){
    base*=.98+.028*grain(floor(vP*52.));
  }else if(uPattern<16.5&&uPattern>15.5){
    float d=dot(p.xz,p.xz);
    gl_FragColor=vec4(base,uAlpha*(1.-smoothstep(.06,1.,d)));
    return;
  }else if(uPattern<17.5&&uPattern>16.5){
    float border=max(abs(p.x),abs(p.z));
    gl_FragColor=vec4(base,uAlpha*(1.-smoothstep(.69,1.,border)));
    return;
  }else if(uPattern>=19.5){
    float limb=step(20.5,uPattern);
    vec3 f=p*mix(vec3(1.),vec3(3.7,3.2,1.32),limb);
    float nap=f.x*139.+f.y*101.+sin(f.z*10.+f.y*6.)*3.4;
    float strands=sin(nap)*sin(f.z*24.+sin(nap*.23)*1.2);
    float fluff=.50+.50*sin(f.x*24.+f.y*13.+f.z*12.+2.*sin(f.y*18.-f.z*8.));
    base*=.96+strands*.080+.075*fluff;
    base=mix(base,vec3(1.,.90,.76),rim*(.17+.13*fluff));
    gloss=.085;
  }else if(uPattern>=18.5){
    float ripple=.50+.50*sin(p.x*2.65+p.z*1.18);
    base=mix(base,vec3(1.,.73,.89),ripple*.27);
    base=mix(base,vec3(1.,.96,.61),smoothstep(-.1,.92,-p.x)*.28);
    base=mix(base,vec3(.93,1.,.99),rim*.40);
    gloss=max(gloss,.88);
  }else if(uPattern>=17.5){
    base=mix(base,vec3(1.,.93,1.),rim*.16+sky*.028);
    gloss=max(gloss,.64);
  }
  float ground=1.-smoothstep(.03,.43,vP.y);
  float occlusion=1.-ground*.095*(1.-sky*.67);
  vec3 light=vec3(.57,.55,.57)+vec3(.13,.145,.151)*sky+vec3(.35,.30,.235)*direct+vec3(.08,.094,.113)*fill;
  vec3 halfDir=normalize(sunlight+v);
  float ndh=max(0.,dot(n,halfDir));
  float sheen=(pow(ndh,mix(10.,54.,gloss))*.38+pow(ndh,9.)*.098+rim*.078)*gloss;
  vec3 bounce=normalize(vec3(.62,.66,.57)+v);
  float second=pow(max(0.,dot(n,bounce)),25.)*gloss*.102;
  vec3 lit=base*light*occlusion+vec3(1.,.96,.90)*sheen+vec3(.73,.85,1.)*second;
  if(uPattern>=3.5&&uPattern<5.5)lit+=vec3(.078,.047,.023)*rim*sky;
  if(uPattern>=19.5)lit+=vec3(.123,.086,.054)*rim*(.40+sky*.60);
  gl_FragColor=vec4(clamp(lit,0.,1.),a);
}`;
    function or(e) {
      var a;
      (Le == null || Le.release(true), (Le = null));
      const t = En(P, e);
      ((P = t.canvas),
        (ce = t.ctx),
        (j = t.gl),
        (N = true),
        (f.dataset.renderer = "software-3d"),
        (a = v.onFallback) == null || a.call(v, e));
    }
    try {
      ((Le = jn(P, nr, eo)),
        ({ gl: j, U: Be, ap: pa, pickMaterialPoint: qa } = Le),
        (f.dataset.renderer = "webgl"));
    } catch (e) {
      or(e);
    }
    function Xt(e, t) {
      const a = new Float32Array(e.length * 2);
      for (let n = 0; n < e.length; n += 3)
        (a.set(e.slice(n, n + 3), n * 2), a.set(t.slice(n, n + 3), n * 2 + 3));
      let r = null;
      if (Le)
        try {
          r = Le.upload(a);
        } catch (n) {
          or(n);
        }
      return { b: r, count: e.length / 3, vertices: a };
    }
    function ct(e, t, a, r = 0, n = 1, o = 0, s = 1) {
      let i = [],
        c = [];
      for (let h = 0; h < t; h++)
        for (let d = 0; d < a; d++) {
          let l = e(W(r, n, h / t), W(o, s, d / a)),
            u = e(W(r, n, (h + 1) / t), W(o, s, d / a)),
            _ = e(W(r, n, (h + 1) / t), W(o, s, (d + 1) / a)),
            T = e(W(r, n, h / t), W(o, s, (d + 1) / a));
          for (let S of [l, u, _, l, _, T]) (i.push(...S[0]), c.push(...S[1]));
        }
      return Xt(i, c);
    }
    function Nt(e, t) {
      let a = e * Math.PI * 2,
        r = t * Math.PI,
        n = [Math.sin(r) * Math.cos(a), Math.cos(r), Math.sin(r) * Math.sin(a)];
      return [n, n];
    }
    let sr = ct(Nt, N ? 20 : 28, N ? 12 : 18),
      to = ct(Nt, N ? 10 : 14, N ? 7 : 10),
      Sr = [],
      Pr = [];
    const Jt = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ];
    for (let e = 0; e < 3; e++)
      for (let t of [-1, 1]) {
        let a = Jt[e].map((s) => s * t),
          r = Jt[(e + 1) % 3],
          n = Jt[(e + 2) % 3],
          o = [b(a, b(r, n)), b(a, re(r, n)), re(a, b(r, n)), b(a, re(n, r))];
        for (let s of [0, 1, 2, 0, 2, 3]) (Sr.push(...o[s]), Pr.push(...a));
      }
    let ir = Xt(Sr, Pr);
    function ao() {
      let e = [],
        t = [],
        a = N ? 12 : 28;
      for (let r = 0; r < a; r++) {
        let n = (r / a) * Math.PI * 2,
          o = ((r + 1) / a) * Math.PI * 2,
          s = [Math.cos(n), 0, Math.sin(n)],
          i = [Math.cos(o), 0, Math.sin(o)],
          c = [
            b(s, [0, -1, 0]),
            b(i, [0, -1, 0]),
            b(i, [0, 1, 0]),
            b(s, [0, 1, 0]),
          ];
        for (let h of [0, 1, 2, 0, 2, 3])
          (e.push(...c[h]), t.push(...(h === 0 || h === 3 ? s : i)));
        for (let h of [-1, 1])
          for (let d of [[0, h, 0], b(s, [0, h, 0]), b(i, [0, h, 0])])
            (e.push(...d), t.push(0, h, 0));
      }
      return Xt(e, t);
    }
    let ro = ao();
    function no() {
      let e = [],
        t = [];
      for (let a = 0; a < 20; a++) {
        let r = (a / 20) * 6.283,
          n = ((a + 1) / 20) * 6.283,
          o = [Math.cos(r), -1, Math.sin(r)],
          s = [Math.cos(n), -1, Math.sin(n)];
        for (let i of [o, s, [0, 1, 0]])
          (e.push(...i),
            t.push(
              ...C([
                i[0] || Math.cos((r + n) / 2),
                0.5,
                i[2] || Math.sin((r + n) / 2),
              ]),
            ));
        for (let i of [[0, -1, 0], o, s]) (e.push(...i), t.push(0, -1, 0));
      }
      return Xt(e, t);
    }
    no();
    const D = [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1],
      ],
      gt = (e) => [
        [Math.cos(e), 0, -Math.sin(e)],
        [0, 1, 0],
        [Math.sin(e), 0, Math.cos(e)],
      ];
    function cr(e, t = [0, 0, 1]) {
      e = C(e);
      let a = C(le(e, t));
      return (ye(a) < 0.1 && (a = C(le(e, [1, 0, 0]))), [a, e, C(le(a, e))]);
    }
    let lt = { eye: [8, 12, 13], at: [0, 0, 0], size: 7 },
      At,
      ha,
      dt,
      Qt,
      St;
    function oo() {
      ((dt = C(re(lt.at, lt.eye))),
        (At = C(le(dt, [0, 1, 0]))),
        (ha = C(le(At, dt))),
        (St = lt.size),
        (Qt = (St * P.width) / P.height));
      for (let [e, t] of Object.entries({
        Eye: lt.eye,
        Right: At,
        Up: ha,
        Forward: dt,
      }))
        j.uniform3fv(Be[e], t);
      j.uniform2f(Be.Size, Qt, St);
    }
    let lr = null;
    function ue(e, t, a, r, n = 0, o = D, s = 0, i = 1) {
      if (!a.some((c) => c <= 0)) {
        if (N) {
          so(e, t, a, r, n, o, i, s);
          return;
        }
        (e !== lr &&
          (j.bindBuffer(j.ARRAY_BUFFER, e.b),
          j.vertexAttribPointer(pa, 3, j.FLOAT, false, 24, 0),
          j.vertexAttribPointer(qa, 3, j.FLOAT, false, 24, 12),
          (lr = e)),
          j.uniform3fv(Be.Pos, t),
          j.uniform3fv(Be.Scale, a),
          j.uniform3fv(Be.Color, X(r)),
          j.uniform3fv(Be.X, o[0]),
          j.uniform3fv(Be.Y, o[1]),
          j.uniform3fv(Be.Z, o[2]),
          j.uniform1f(Be.Gloss, n),
          j.uniform1f(Be.Pattern, s),
          j.uniform1f(Be.Alpha, i),
          j.drawArrays(j.TRIANGLES, 0, e.count));
      }
    }
    function so(e, t, a, r, n, o, s, i) {
      let c = e.vertices,
        h = X(r),
        d = -0.44,
        l = 0.79,
        u = 0.43,
        _ = At,
        T = ha,
        S = dt,
        L = lt.eye,
        J = P.width / 2,
        pe = P.height / 2,
        he = t[0] - L[0],
        we = t[1] - L[1],
        Ke = t[2] - L[2],
        pt = J + ((he * _[0] + we * _[1] + Ke * _[2]) / Qt) * J,
        ht = pe - ((he * T[0] + we * T[1] + Ke * T[2]) / St) * pe,
        Lt = he * S[0] + we * S[1] + Ke * S[2],
        bt = [],
        Qe = [],
        ot = [];
      for (let G = 0; G < 3; G++)
        ((bt[G] = (ne(o[G], _) * a[G] * J) / Qt),
          (Qe[G] = (-ne(o[G], T) * a[G] * pe) / St),
          (ot[G] = ne(o[G], S) * a[G]));
      for (let G = 0; G < c.length; G += 18) {
        let Ae = [
            (c[G + 3] + c[G + 9] + c[G + 15]) / a[0],
            (c[G + 4] + c[G + 10] + c[G + 16]) / a[1],
            (c[G + 5] + c[G + 11] + c[G + 17]) / a[2],
          ],
          kt = o[0][0] * Ae[0] + o[1][0] * Ae[1] + o[2][0] * Ae[2],
          Ve = o[0][1] * Ae[0] + o[1][1] * Ae[1] + o[2][1] * Ae[2],
          Re = o[0][2] * Ae[0] + o[1][2] * Ae[1] + o[2][2] * Ae[2],
          Ge = 1 / (Math.hypot(kt, Ve, Re) || 1);
        if (
          ((kt *= Ge),
          (Ve *= Ge),
          (Re *= Ge),
          kt * S[0] + Ve * S[1] + Re * S[2] > 0.12)
        )
          continue;
        let _e = [],
          Mt = 0;
        for (let et = 0; et < 3; et++) {
          let He = G + et * 6,
            Se = c[He],
            Pe = c[He + 1],
            se = c[He + 2];
          (_e.push(
            pt + bt[0] * Se + bt[1] * Pe + bt[2] * se,
            ht + Qe[0] * Se + Qe[1] * Pe + Qe[2] * se,
          ),
            (Mt += Lt + ot[0] * Se + ot[1] * Pe + ot[2] * se));
        }
        if (
          Math.max(_e[0], _e[2], _e[4]) < 0 ||
          Math.min(_e[0], _e[2], _e[4]) > P.width ||
          Math.max(_e[1], _e[3], _e[5]) < 0 ||
          Math.min(_e[1], _e[3], _e[5]) > P.height
        )
          continue;
        let da = Math.max(0, kt * d + Ve * l + Re * u),
          mt = 0.5 + 0.5 * Ve,
          V =
            (1 - Math.min(1, Math.abs(kt * S[0] + Ve * S[1] + Re * S[2]))) ** 2,
          de = 0.69 + 0.153 * mt + 0.23 * da,
          me = n * (0.19 * Math.pow(da, 6) + 0.065 * V),
          fe = 1;
        if (i > 0.5) {
          const et = c[G] * 39.1 + c[G + 1] * 23.6 + c[G + 2] * 52.9,
            He = Math.sin(et);
          if (i === 1) fe += 0.045 * He;
          else if (i === 3 || i === 12 || i === 10) fe += 0.11 * He;
          else if (i === 4) {
            const Se = Math.sin(
              c[G + 2] * 13.5 + Math.sin(c[G + 1] * 4.8) * 1.68,
            );
            ((fe -= Math.max(0, Se - 0.29) * 0.23),
              (fe += 0.028 * He),
              (me += V * 0.047 * mt));
          } else if (i === 5) ((fe += 0.032 * He), (me += V * 0.032 * mt));
          else if (i === 7) me += V * 0.13;
          else if (i === 8 || i === 9)
            fe += V * 0.17 + da * (i === 8 ? 0.053 : -0.045);
          else if (i === 11 || i === 13 || i === 14) me += V * 0.075;
          else if (i === 18 || i === 19)
            me += 0.066 * V + Math.pow(da, 8) * 0.18;
          else if (i === 20 || i === 21) {
            const Se =
                ((c[G] + c[G + 6] + c[G + 12]) / 3) * (i === 21 ? 3.7 : 1),
              Pe =
                ((c[G + 1] + c[G + 7] + c[G + 13]) / 3) * (i === 21 ? 3.2 : 1),
              se =
                ((c[G + 2] + c[G + 8] + c[G + 14]) / 3) * (i === 21 ? 1.32 : 1),
              st =
                0.5 +
                0.5 *
                  Math.sin(
                    Se * 24 +
                      Pe * 13 +
                      se * 12 +
                      2 * Math.sin(Pe * 18 - se * 8),
                  );
            ((fe =
              0.969 +
              0.075 * st +
              0.059 *
                Math.sin(
                  Se * 101 + Pe * 71 + 3.4 * Math.sin(se * 10 + Pe * 6),
                )),
              (me += 0.111 * V * (0.4 + mt * 0.6) + 0.012 * st));
          } else (i === 2 || i === 6 || i === 15) && (fe += 0.035 * He);
        }
        t[1] < 0.4 && (de -= 0.043 * (1 - mt * 0.65));
        let je = Math.round(B(h[0] * de * fe + me, 0, 1) * 255),
          Ze = Math.round(B(h[1] * (de - 0.018) * fe + me * 0.92, 0, 1) * 255),
          Ie = Math.round(B(h[2] * (de + 0.012) * fe + me * 0.88, 0, 1) * 255);
        zt.push([Mt / 3, _e, `rgb(${je},${Ze},${Ie})`, s, ie]);
      }
    }
    function io() {
      ((ce.fillStyle = "#f7ebd3"),
        ce.fillRect(0, 0, P.width, P.height),
        zt.sort((e, t) => e[4] - t[4] || t[0] - e[0]),
        (ce.lineWidth = 0.65),
        (ce.lineJoin = "round"));
      for (let [e, t, a, r] of zt)
        ((ce.globalAlpha = r),
          (ce.fillStyle = a),
          (ce.strokeStyle = a),
          ce.beginPath(),
          ce.moveTo(t[0], t[1]),
          ce.lineTo(t[2], t[3]),
          ce.lineTo(t[4], t[5]),
          ce.closePath(),
          ce.fill(),
          r > 0.99 && ce.stroke());
      ((ce.globalAlpha = 1), (zt.length = 0));
    }
    const ea = (e, t, a, r = 0, n = D, o = 0) => ue(sr, e, t, a, r, n, o),
      E = (e, t, a, r = 0, n = D, o = 0, s = 1) => ue(to, e, t, a, r, n, o, s),
      Bt = (e, t, a, r = D, n = 0) => ue(ir, e, t, a, 0, r, n),
      Pt = (e, t, a, r = 0, n = D, o = 0) => ue(ro, e, t, a, r, n, o);
    function ft(e, t, a, r, n = 0, o = 0) {
      let s = re(t, e);
      ye(s) < 0.001 || Pt(ee(e, t, 0.5), [a, ye(s) / 2, a], r, n, cr(s), o);
    }
    function Fa(e, t, a, r, n = 0.025) {
      let o = ie;
      ((ie = -1),
        j.depthMask(false),
        N
          ? (ue(sr, [e, n, t], [a, 0.009, r], "#7d6599", 0, D, 0, 0.085),
            ue(
              sr,
              [e, n + 0.001, t],
              [a * 0.64, 0.008, r * 0.62],
              "#80658c",
              0,
              D,
              0,
              0.065,
            ))
          : ue(ir, [e, n, t], [a, 0.002, r], "#8f78ab", 0, D, 16, 0.22),
        j.depthMask(true),
        (ie = o));
    }
    function ba(e) {
      let t = re(e, lt.eye);
      return [
        (ne(t, At) / Qt + 1) * 0.5 * P.clientWidth,
        (1 - ne(t, ha) / St) * 0.5 * P.clientHeight,
      ];
    }
    function Cr(e, t) {
      let a = ((e / P.clientWidth) * 2 - 1) * Qt,
        r = (1 - (t / P.clientHeight) * 2) * St;
      return { o: b(lt.eye, b(g(At, a), g(ha, r))), d: dt };
    }
    function ma(e, t) {
      if (Math.abs(e.d[1]) < 1e-4) return null;
      let a = (t - e.o[1]) / e.d[1];
      return a > 0 ? b(e.o, g(e.d, a)) : null;
    }
    function Rr(e, t, a) {
      let r = re(e.o, t),
        n = ne(r, e.d),
        o = n * n - ne(r, r) + a * a;
      if (o < 0) return null;
      let s = -n - Math.sqrt(o);
      return s > 0 ? b(e.o, g(e.d, s)) : null;
    }
    const co = [
        "#F5A9CE",
        "#FFE58A",
        "#A8E8D3",
        "#A9D9F4",
        "#D5C5F5",
        "#FFB47F",
      ],
      stations = [
        {
          name: "瓦楞纸板",
          short: "Scratch the paper",
          kind: "card",
          pos: [-3.15, -2.65],
          col: "#c79c67",
          sound: "card",
          hint: "按住纸板，慢慢划开",
        },
        {
          name: "粉笔板",
          short: "Soft scraping",
          kind: "chalk",
          pos: [0, -3.55],
          col: "#6d8774",
          sound: "chalk",
          hint: "轻划，留下粉末印",
        },
        {
          name: "剑麻绳",
          short: "Pull the fibers",
          kind: "rope",
          pos: [3.05, -2.75],
          col: "#d4b587",
          sound: "rope",
          hint: "勾住麻绳，向外拉",
        },
        {
          name: "薄荷软泥",
          short: "Stretch & squish",
          kind: "slime",
          pos: [-3.25, -0.15],
          col: "#b8a0df",
          sound: "slime",
          hint: "按住软泥，拉长再松手",
        },
        {
          name: "彩壳球",
          short: "Peel & tear",
          kind: "plastic",
          pos: [3.05, -0.1],
          col: "#f1a2b9",
          sound: "plastic",
          hint: "顺着球壳撕下一层",
        },
        {
          name: "绒布",
          short: "Brush the soft fabric",
          kind: "velvet",
          pos: [-3.1, 2.35],
          col: "#d69eb9",
          sound: "velvet",
          hint: "来回抚平绒毛",
        },
        {
          name: "彩虹香皂",
          short: "Carve rainbow shavings",
          kind: "soap",
          pos: [-0.95, 3.65],
          col: "#f3b8c2",
          sound: "soap",
          hint: "滑动刨下皂屑",
        },
        {
          name: "气泡膜",
          short: "Pop every bubble",
          kind: "bubble",
          pos: [1.2, 3.65],
          col: "#c2e0e2",
          sound: "bubble",
          hint: "点一下，或一口气划一排",
        },
        {
          name: "动力沙",
          short: "Dig & crumble",
          kind: "sand",
          pos: [3.15, 2.25],
          col: "#e9c38b",
          sound: "sand",
          hint: "拖动挖开彩砂",
        },
      ];
    function freshMaterial(e) {
      return {
        cells: new Array(80).fill(0),
        layer: 0,
        colors: co.slice().sort(() => Math.random() - 0.5),
        damage: 0,
        count: 0,
        regen: 0,
        marks: [],
        rotation: 0,
      };
    }
    let materialStates = stations.map((e, t) => freshMaterial()),
      activeStation = -1,
      O = "home",
      w = { x: 0, z: 0, angle: 0, walk: 0, path: [], target: -1 },
      m = 0,
      Ea = 0,
      K = null,
      ta = -1,
      Te = 0,
      La = 0,
      at = 0,
      purrPercent = 0,
      dr = 1,
      Ue = false;
    try {
      let e = JSON.parse(
        localStorage.getItem("purrfect-atelier-local-v1") || "null",
      );
      e &&
        Number.isFinite(e.total) &&
        ((at = e.total),
        (dr = 1 + Math.floor(at / 100)),
        (purrPercent = at % 100),
        Array.isArray(e.mats) &&
          e.mats.length === 9 &&
          (materialStates = e.mats.map((t, a) => ({
            ...freshMaterial(a),
            ...t,
            regen: 0,
            marks: (t.marks || []).slice(
              stations[a].kind === "card" ? -1400 : -100,
            ),
            finishedAt: null,
          }))));
    } catch {}
    function saveProgress() {
      try {
        localStorage.setItem(
          "purrfect-atelier-local-v1",
          JSON.stringify({
            total: at,
            mats: materialStates.map((e, index) => ({
              ...e,
              regen: 0,
              marks: e.marks.slice(
                stations[index].kind === "card" ? -1400 : -100,
              ),
              finishedAt: null,
            })),
            audio: rt,
          }),
        );
      } catch {}
    }
    let rt = {
      material: 0.9,
      purr: 0.9,
      voice: 0.95,
      music: 0.23,
      ambience: 0.12,
      mute: false,
    };
    try {
      Object.assign(
        rt,
        JSON.parse(localStorage.getItem("purrfect-atelier-local-v1") || "{}")
          .audio || {},
      );
    } catch {}
    let _t = { o: [0, 0, 0], s: 1 };
    const lo = ue;
    ue = function (e, t, a, r, n = 0, o = D, s = 0, i = 1) {
      lo(e, b(_t.o, g(t, _t.s)), g(a, _t.s), r, n, o, s, i);
    };
    function Ia(e, t, a) {
      let r = _t;
      _t = { o: b(r.o, g(e, r.s)), s: r.s * t };
      try {
        a();
      } finally {
        _t = r;
      }
    }
    let qr = [],
      Fr = [];
    for (let e = 0; e < 3; e++)
      for (let t of [-1, 1]) {
        const a = N
            ? [-1, -0.76, 0.76, 1]
            : [-1, -0.96, -0.86, -0.75, 0.75, 0.86, 0.96, 1],
          r = (n, o) => {
            let s = b(
                g(Jt[e], t),
                b(g(Jt[(e + 1) % 3], n), g(Jt[(e + 2) % 3], o)),
              ),
              i = s.map((h) => B(h, -0.76, 0.76)),
              c = C(re(s, i));
            return [b(i, g(c, 0.24)), c];
          };
        for (let n = 0; n < a.length - 1; n++)
          for (let o = 0; o < a.length - 1; o++)
            for (let s of [
              r(a[n], a[o]),
              r(a[n + 1], a[o]),
              r(a[n + 1], a[o + 1]),
              r(a[n], a[o]),
              r(a[n + 1], a[o + 1]),
              r(a[n], a[o + 1]),
            ])
              (qr.push(...s[0]), Fr.push(...s[1]));
      }
    let fo = Xt(qr, Fr);
    const te = (e, t, a, r = 0, n = D, o = 0) => ue(fo, e, t, a, r, n, o);
    function jr(e, t, a, r, n = "#efc8c0") {
      let o = ie;
      ((ie = -2), Pt([e, 0.035, t], [a, 0.035, r], n, 0, D, 2));
      for (let s = 0; s < 36; s++) {
        let i = (s / 36) * 6.283;
        E(
          [e + a * 0.94 * Math.cos(i), 0.073, t + r * 0.94 * Math.sin(i)],
          [0.06, 0.015, 0.045],
          "#f6e2d4",
        );
      }
      ie = o;
    }
    function Er(e, t, a, r = 0) {
      (te(e, t, a, 0, gt(r), 2),
        E(
          [e[0], e[1] + t[1] * 0.84, e[2]],
          [t[0] * 0.55, 0.024, t[2] * 0.6],
          a,
        ));
    }
    const ze = "#fff9f0",
      aa = "#a8e8d3",
      $e = "#f5a9ce",
      ra = "#d5c5f5",
      Ct = "#a9d9f4",
      Rt = "#ffe58a";
    function Lr(e) {
      let t = null;
      return () => {
        if (!t) {
          t = [];
          const r = ue,
            n = ie;
          ue = (o, s, i, ...c) =>
            t.push([ie, [o, b(_t.o, g(s, _t.s)), g(i, _t.s), ...c]]);
          try {
            e();
          } finally {
            ((ue = r), (ie = n));
          }
        }
        const a = ie;
        for (const [r, n] of t) ((ie = r), ue(...n));
        ie = a;
      };
    }
    function Zr(e, t, a, r) {
      for (let n = 0; n < 3; n++)
        E(
          [e + (n - 1) * 0.215 * r, t + Math.sin(n * 1.57) * 0.11 * r, a],
          [0.28 * r, 0.173 * r, 0.039],
          ze,
          0.24,
        );
    }
    function Ir(e, t, a, r) {
      Ia([e, t, a], r, () => {
        (te([0, 0, 0], [1.48, 1.1, 0.1], ze, 0.44),
          te([0, 0.015, 0.103], [1.32, 0.94, 0.037], Ct, 0.32),
          E([0.73, 0.43, 0.152], [0.205, 0.21, 0.014], Rt, 0.4),
          Zr(-0.59, 0.3, 0.151, 0.85),
          Zr(0.55, -0.44, 0.152, 0.66));
        for (let n = 0; n < 4; n++)
          E(
            [-1.03 + n * 0.68, -0.71, 0.155],
            [0.48, 0.22, 0.022],
            n % 2 ? "#c9f0df" : "#b5ead5",
            0.23,
          );
        (te([0, 0, 0.182], [0.039, 0.94, 0.034], ze, 0.3),
          te([0, 0, 0.182], [1.298, 0.034, 0.031], ze, 0.3),
          te([0, -1.09, 0.103], [1.6, 0.065, 0.24], ra, 0.38));
        for (let n of [-1, 1])
          for (let o = 0; o < 4; o++) {
            const s = n * (1.3 + o * 0.098);
            E(
              [s, 0.025, 0.24 + Math.sin(o * 1.5) * 0.022],
              [0.102, 1.02, 0.12],
              o % 2 ? "#efb8de" : "#f6c6df",
              0.13,
              D,
              2,
            );
          }
      });
    }
    const uo = Lr(() => {
      ((ie = -6),
        te([0, -0.22, 0], [4.58, 0.24, 4.9], ra, 0.32),
        Bt([0, 0.012, 0], [4.42, 0.031, 4.76], ze),
        (ie = -5),
        Bt([0, 1.55, -4.77], [4.47, 1.55, 0.12], "#e4dcf8"),
        Bt([-4.49, 1.54, 0], [0.12, 1.55, 4.78], "#d4f3e8"),
        te([0, 0.38, -4.63], [4.4, 0.39, 0.058], "#f3eafa", 0.18),
        te([-4.35, 0.38, 0], [0.055, 0.39, 4.71], "#e4f9f1", 0.2),
        te([0, 0.81, -4.6], [4.43, 0.042, 0.08], ze, 0.42),
        te([-4.33, 0.81, 0], [0.079, 0.042, 4.69], ze, 0.42),
        te([0, 3.1, -4.72], [4.54, 0.083, 0.155], ze, 0.41),
        te([-4.48, 3.1, 0], [0.157, 0.083, 4.78], ze, 0.4),
        (ie = -4),
        Ir(-1.42, 1.9, -4.48, 0.91));
      for (let e = 0; e < 8; e++) {
        const t = 0.38 + e * 0.49,
          a = 2.82 - 0.17 * Math.sin((e / 7) * Math.PI);
        (e &&
          ft(
            [t - 0.49, 2.82 - 0.17 * Math.sin(((e - 1) / 7) * Math.PI), -4.44],
            [t, a, -4.44],
            0.013,
            "#beaadf",
          ),
          E(
            [t, a - 0.056, -4.39],
            [0.059, 0.066, 0.059],
            [Rt, $e, aa, Ct][e % 4],
            0.7,
            D,
            18,
          ));
      }
      ((ie = 0), te([3.53, 0.7, -4.24], [0.72, 0.66, 0.34], ra, 0.35));
      for (let e = 0; e < 2; e++)
        (te(
          [3.53, 0.42 + e * 0.57, -3.99],
          [0.59, 0.21, 0.19],
          e ? $e : aa,
          0.36,
        ),
          E([3.53, 0.42 + e * 0.57, -3.795], [0.145, 0.05, 0.023], ze, 0.43));
      (Er([3.22, 1.37, -4.15], [0.34, 0.13, 0.27], Rt, 0.12),
        E([3.8, 1.57, -4.08], [0.21, 0.23, 0.21], Ct, 0.75, D, 18),
        te([-4.23, 2.06, -0.87], [0.1, 0.48, 0.57], ze, 0.39),
        E([-4.114, 2.01, -0.86], [0.013, 0.143, 0.181], $e, 0.3));
      for (let e = 0; e < 4; e++)
        E(
          [-4.113, 2.15 + Math.sin((e + 0.4) * 0.8) * 0.085, -1.07 + e * 0.136],
          [0.014, 0.052, 0.065],
          $e,
          0.34,
        );
      te([-4.19, 1.82, 1.05], [0.247, 0.062, 0.8], ze, 0.39);
      for (let e = 0; e < 4; e++)
        te(
          [-4.17, 1.97, 0.49 + e * 0.31],
          [0.165, 0.101, 0.122],
          [$e, aa, Ct, Rt][e],
          0.37,
        );
      (te([-3.63, 0.25, 3.81], [0.58, 0.22, 0.62], $e, 0.28, D, 2),
        E([-3.63, 0.45, 3.81], [0.51, 0.14, 0.55], ze, 0.24, D, 2),
        Er([-3.68, 0.53, 3.95], [0.28, 0.15, 0.27], ra, -0.12),
        Pt([4.02, 0.19, 3.91], [0.288, 0.14, 0.288], aa, 0.42),
        ft([4.02, 0.31, 3.91], [4.02, 1.2, 3.91], 0.052, ze, 0.45),
        E([4.02, 1.26, 3.91], [0.312, 0.254, 0.312], Rt, 0.46),
        jr(0, 0.18, 2.43, 2.27, "#f1d6e7"),
        (ie = -1.8),
        Vr(0, 0.079, 0.37, 4.6, "#faeaf4"),
        (ie = 0));
      for (const [e, t, a, r] of [
        [-3.83, -3.92, $e, 0.25],
        [3.94, -0.95, Ct, 0.26],
        [-3.9, 3.36, aa, 0.19],
        [4.08, 3.61, ra, 0.18],
      ])
        E([e, r + 0.06, t], [r, r, r], a, 0.82, D, 18);
    });
    function po() {
      if ((uo(), !N))
        for (let e = 0; e < 3; e++) {
          const t = -3.77 + e * 2.98,
            a = -3.82 + 0.27 * Math.sin(e * 1.8),
            r = m * 1.2 + e * 1.9;
          yr(
            t,
            1.65 + Math.sin(r) * 0.24,
            a,
            0.052 + (0.5 + 0.5 * Math.sin(r * 1.1)) * 0.038,
            r * 0.18,
            e % 2 ? Rt : ze,
          );
        }
    }
    const Na = A("roomKitten"),
      Nr = ["front", "step", "away"],
      kittenSprites = Object.fromEntries(
        Nr.map((e) => [e, A("roomKitten_" + e)]),
      );
    let Ot = "front",
      Br = 1,
      Or = -1,
      na = 0;
    function ho(e) {
      for (const t of Nr) {
        const a = kittenSprites[t],
          r = e[t];
        r && a.getAttribute("src") !== r
          ? ((a.onerror = () => a.removeAttribute("src")), (a.src = r))
          : !r && a.hasAttribute("src") && a.removeAttribute("src");
      }
    }
    function bo(e) {
      const t = w.x,
        a = w.z;
      if (e) {
        const S = [Math.sin(w.angle), 0, Math.cos(w.angle)],
          L = -ne(S, dt) / Math.hypot(dt[0], dt[2]),
          J = Ot === "front" ? 0.46 : 0.62,
          pe = Ot === "away" ? -0.5 : -0.67;
        ((Ot = L > J ? "front" : L < pe ? "away" : "step"),
          Ot === "step" && (Br = ne(S, At) < 0 ? -1 : 1),
          (Or = m));
      } else m - Or > 0.2 && (Ot = "front");
      const r = (S) =>
          kittenSprites[S].complete && kittenSprites[S].naturalWidth > 0,
        n = r(Ot) ? Ot : r("front") ? "front" : "drawn",
        o = kittenSprites[n],
        s = n === "step" ? Br : 1,
        i = m * 18;
      na += ((e ? 1 : 0) - na) * 0.34;
      const c =
          0.075 * Math.abs(Math.sin(i)) * na +
          (Te > m && !e ? 0.1 * Math.abs(Math.sin(m * 8)) : 0),
        h = (1 - na) * Math.sin(m * 2.7) * 0.016,
        d = 0.045 * Math.sin(i) * na + 0.017 * Math.sin(m * 2.2) * (1 - na),
        l = ba([t, 0.078, a]),
        u = P.clientHeight / (2 * St),
        _ = (n === "step" ? 1.66 : 1.87) * u * (1 + h),
        T = _ * (o ? o.naturalWidth / o.naturalHeight : 100 / 114);
      ((Na.dataset.pose = n),
        (Na.style.height = _.toFixed(2) + "px"),
        (Na.style.width = T.toFixed(2) + "px"),
        (Na.style.transform =
          "translate3d(" +
          (l[0] - T * 0.5).toFixed(2) +
          "px," +
          (l[1] - _ - c * u).toFixed(2) +
          "px,0) rotate(" +
          d.toFixed(4) +
          "rad) scaleX(" +
          s +
          ")"),
        Fa(t, a, 0.49 - c * 0.6, 0.37 - c * 0.5, 0.078));
    }
    function mo(e) {
      if (sa > 0.13 || Te > m) {
        const t = 0.5 + 0.5 * Math.sin(m * 3.5),
          a = Te > m ? 0.21 : 0.11 * sa;
        if (
          (j.depthMask(false),
          N
            ? E(
                [w.x, 0.089, w.z],
                [0.4 + t * 0.125, 0.003, 0.42 + t * 0.14],
                "#efb5df",
                0.1,
                D,
                0,
                a,
              )
            : ue(
                ir,
                [w.x, 0.089, w.z],
                [0.47 + t * 0.15, 0.002, 0.46 + t * 0.14],
                "#f4a4d4",
                0,
                D,
                16,
                a,
              ),
          j.depthMask(true),
          Te > m)
        )
          for (let r = 0; r < 3; r++) {
            const n = m * 1.9 + r * 2.094;
            yr(
              w.x + Math.cos(n) * 0.46,
              0.72 + Math.sin(n * 1.5) * 0.19,
              w.z + Math.sin(n) * 0.44,
              0.057,
              m * 0.5,
              "#fff1a2",
            );
          }
      }
      bo(e);
    }
    const Dr = ct(
        (e, t) => {
          const [a] = Nt(e, t),
            [r, n, o] = a,
            s = 0.84 - 0.6 * n;
          return [
            [r * s, n, o * s],
            C([r / s, n + (0.6 * (r * r + o * o)) / s, o / s]),
          ];
        },
        N ? 12 : 22,
        N ? 10 : 18,
      ),
      Gr = ct(
        (e, t) => {
          const [a] = Nt(e, t),
            [r, n, o] = a,
            s = 0.84 + 0.38 * n;
          return [[r * s, n, o], C([r / s, n - (0.38 * r * r) / s, o])];
        },
        N ? 12 : 20,
        N ? 9 : 14,
      ),
      go = ct(
        (e, t) => {
          const a = [
              -0.025 - 0.71 * Math.sin(t * 1.62),
              0.37 + 0.64 * t ** 1.31,
              -0.48 - 0.26 * Math.sin(t * 2.55),
            ],
            r = [
              -1.15 * Math.cos(t * 1.62),
              0.84 * t ** 0.31,
              -0.66 * Math.cos(t * 2.55),
            ],
            [n, , o] = cr(r),
            s = -e * Math.PI * 2,
            i = b(g(n, Math.cos(s)), g(o, Math.sin(s))),
            c = B((t - 0.8) / 0.2, 0, 1),
            h = (0.153 - t * 0.021) * Math.sqrt(1 - c * c);
          return [b(a, g(i, h)), C(b(g(i, Math.sqrt(1 - c * c)), g(C(r), c)))];
        },
        N ? 10 : 16,
        N ? 12 : 22,
      ),
      ga = [0.56, 0.455, 0.444];
    function Hr(e, t) {
      return (
        ga[2] * Math.sqrt(Math.max(0, 1 - (e / ga[0]) ** 2 - (t / ga[1]) ** 2))
      );
    }
    const _o = ct(
      (e, t) => {
        const a = W(-0.118, 0.376, t),
          r = B((t - 0.84) / 0.16, 0, 1),
          n = (0.026 + 0.122 * (1 - t) ** 1.8) * Math.sqrt(1 - r * r),
          o = (e * 2 - 1) * n,
          s = Hr(o, a);
        return [[o, a, s + 0.0038], C([o, a, s].map((i, c) => i / ga[c] ** 2))];
      },
      N ? 6 : 12,
      N ? 12 : 20,
    );
    function yo(e = [0, 0.08, 0], t = 1, a = 0, r = 0, n = false, o = false) {
      Ia(e, t, () => {
        const s = "#FFA63A",
          i = "#FFF2D5",
          c = "#F5919E",
          h = (V, de) => b(b(g(V[0], de[0]), g(V[1], de[1])), g(V[2], de[2])),
          d = gt(a),
          l = (V) => h(d, V),
          u = Te > m ? B((Te - m) * 1.6, 0, 1) : 0,
          _ = o ? 0.72 : w.target >= 0 ? 1 : 0.12,
          T =
            !o && !n && w.target < 0
              ? Math.max(0, Math.sin(r * 0.26 - 0.91)) ** 15
              : 0,
          S = B((sa - 0.16) * 2, 0, 0.78),
          L = Math.max(u, S * 0.38, B(((at % 100) - 55) * 0.012, 0, 0.48)),
          J = Math.sin(r * 2.36),
          pe = Math.max(T, S * 0.63),
          he = n
            ? 0.028 * Math.sin(r * 11)
            : 0.014 * J - 0.079 * pe + 0.034 * u * Math.max(0, Math.sin(r * 8)),
          we = (V, de, me, fe = 0.51) => ea(l(V), de, me, fe, d);
        Fa(0, 0, 0.58, 0.73, 0.006);
        const Ke = gt(0.12 * Math.sin(r * 1.78) + 0.08 * L).map((V) => l(V));
        if (
          (ue(go, l([0, he, 0]), [1, 1 - pe * 0.19, 1], s, 0.73, Ke),
          we(
            [0, 0.475 + he, -0.1],
            [0.401 + J * 0.009, 0.389 + J * 0.01, 0.518],
            s,
            0.61,
          ),
          we([0, 0.443 + he, 0.28], [0.303, 0.353, 0.34], i, 0.46),
          o)
        )
          for (const V of [-1, 1]) {
            const de = 0.034 * Math.sin(r * 2.25 + V * 0.42) + he * 0.53,
              me = gt(V * 0.15),
              fe = (je, Ze, Ie) =>
                l([V * 0.403 + je, 0.56 + de + Ze, 0.606 + Ie]);
            (ea(fe(0, -0.16, -0.115), [0.116, 0.18, 0.14], s, 0.59, me),
              ea(fe(0, 0, 0), [0.187, 0.173, 0.108], i, 0.49, me),
              E(fe(0, -0.047, 0.09), [0.103, 0.069, 0.028], c, 0.59, me, 18));
            for (let je = 0; je < 4; je++) {
              const Ze = (je - 1.5) * 0.082,
                Ie = 0.12 + Math.sin((je + 0.5) * 0.81) * 0.033;
              (E(fe(Ze, Ie, -0.004), [0.063, 0.067, 0.08], i, 0.49, me),
                E(fe(Ze, Ie, 0.067), [0.034, 0.037, 0.019], c, 0.58, me, 18));
            }
          }
        for (let V of [-1, 1])
          for (let de of o ? [-1] : [-1, 1]) {
            const me = r * 10 + (V === de ? 0 : Math.PI),
              fe = n ? Math.sin(me) * 0.18 : 0,
              je = n ? Math.max(0, Math.cos(me)) * 0.09 : 0,
              Ze = V * 0.263,
              Ie = de * 0.38 + fe;
            if (
              (we([Ze, 0.235 + he * 0.46 + je, Ie], [0.152, 0.229, 0.148], s),
              we([Ze, 0.105 + je, Ie + 0.08], [0.158, 0.105, 0.188], i, 0.45),
              !N || o)
            )
              for (let et of [-1, 1])
                E(
                  l([Ze + et * 0.066, 0.095 + je, Ie + 0.222]),
                  [0.061, 0.07, 0.057],
                  i,
                  0.41,
                  d,
                );
          }
        const pt =
            (n ? 0.018 : 0.065 + _ * 0.038) * Math.sin(r * 0.95 + 0.5) +
            0.04 * L,
          ht = 0.027 * Math.sin(r * 1.27) + 0.11 * pe - 0.061 * L,
          Lt = gt((n ? 0.019 : 0.087) * Math.sin(r * 0.75 + 0.44)),
          bt = Math.cos(pt),
          Qe = Math.sin(pt),
          ot = Math.cos(ht),
          G = Math.sin(ht),
          Ae = [
            [bt, Qe, 0],
            [-Qe * ot, bt * ot, G],
            [Qe * G, -bt * G, ot],
          ].map((V) => l(h(Lt, V))),
          kt = l([0, 0.975 + he, 0.51]),
          Ve = (V) => b(kt, h(Ae, V)),
          Re = (V, de, me, fe = 0, je = Ae) => E(Ve(V), de, me, fe, je),
          Ge = (V, de, me, fe) => ft(Ve(V), Ve(de), me, fe, 0.34),
          _e = "#603725";
        (ea(kt, ga, s, 0.72, Ae),
          ue(_o, kt, [1, 1, 1], i, 0.5, Ae),
          Re([0, -0.245, 0.348], [0.378, 0.193, 0.203], i, 0.49));
        const Mt = B(0.93 + 0.13 * u - 0.45 * S - 0.96 * T, 0.12, 1.06);
        Mt > 0.29
          ? (ue(
              Gr,
              Ve([0, -0.224 - 0.037 * Mt, 0.56]),
              [0.152, 0.133 * Mt, 0.059],
              "#581D14",
              0.24,
              Ae,
            ),
            Re(
              [0, -0.236 - 0.079 * Mt, 0.609],
              [0.074, 0.037 * Mt, 0.023],
              "#FF5D61",
              0.67,
            ),
            o &&
              Re(
                [-0.019, -0.231 - 0.079 * Mt, 0.628],
                [0.032, 0.01, 0.008],
                "#FF8B88",
                0.28,
              ))
          : (Ge([-0.075, -0.228, 0.589], [0, -0.25, 0.604], 0.011, _e),
            Ge([0, -0.25, 0.604], [0.075, -0.228, 0.589], 0.011, _e));
        const da =
            Math.max(0, Math.cos(r * 1.58 + 0.6 * Math.sin(r * 0.33) - 1.1)) **
            88,
          mt = 1 - Math.max(0.97 * da, 0.74 * u, 0.97 * T, 0.56 * S);
        for (let V of [-1, 1]) {
          const de = (se, st, ar) => [V * se, st, ar],
            me = Math.max(0, Math.sin(r * 2.33 + V * 1.8)) ** 16 * 0.105,
            fe = cr(
              h(Ae, de(0.39 + me + pe * 0.1 + L * 0.07, 1, -0.045)),
              Ae[2],
            ),
            je = Ve(de(0.371, 0.354, 0.007));
          (ue(Dr, je, [0.229, 0.333, 0.155], s, 0.65, fe),
            ue(
              Dr,
              b(je, h(fe, [0, 0.018, 0.109])),
              [0.161, 0.258, 0.079],
              c,
              0.42,
              fe,
            ),
            Re(de(0.25, -0.152, 0.355), [0.277, 0.196, 0.197], i, 0.47),
            Re(de(0.119, -0.135, 0.472), [0.16, 0.109, 0.118], i, 0.49),
            Re(
              de(0.375, -0.141, 0.522),
              [0.081, 0.045, 0.02],
              "#FFBEA8",
              0.28,
            ));
          for (let se = 0; se < 2; se++) {
            const st = -0.145 + se * 0.069,
              ar = de(0.505, st + se * 0.01, 0.465),
              Cn = de(0.631 + se * 0.015, st + (se ? 0.023 : -0.027), 0.399);
            (Ge(de(0.378, st - 0.006, 0.525), ar, 0.009 - se * 0.001, _e),
              Ge(ar, Cn, 0.008 - se * 0.001, _e),
              Re(Cn, [0.007, 0.007, 0.007], _e, 0.3));
          }
          const Ze = 0.234,
            Ie = 0.239 + 0.014 * _,
            et = (se, st) => de(se, st, Hr(se, st) + 0.006);
          (Ge(et(Ze - 0.036, Ie - 0.004), et(Ze, Ie + 0.009), 0.013, "#BD5F26"),
            Ge(
              et(Ze, Ie + 0.009),
              et(Ze + 0.037, Ie + 0.004),
              0.011,
              "#BD5F26",
            ));
          const He = gt(V * 0.17).map((se) => h(Ae, se)),
            Se = V * 0.221,
            Pe = 0.074;
          if (mt > 0.26) {
            const se = Math.sin(r * 0.77) * 0.009;
            (Re(
              [Se, Pe, 0.408],
              [0.115, 0.127 * mt + 0.007, 0.06],
              "#8B4B28",
              0.28,
              He,
            ),
              Re(
                [Se + se, Pe + 0.001, 0.429],
                [0.106, 0.119 * mt, 0.068],
                "#211419",
                0.91,
                He,
              ),
              mt > 0.48 &&
                (Re(
                  [Se + se + 0.031, Pe + 0.041, 0.49],
                  [0.025, 0.022, 0.01],
                  "#FFFAF3",
                  0.26,
                  He,
                ),
                Re(
                  [Se + se - 0.027, Pe - 0.042, 0.491],
                  [0.01, 0.01, 0.007],
                  "#B98765",
                  0.32,
                  He,
                )));
          } else {
            const se = T > 0.55 ? -0.019 : 0.032;
            (Ge(
              [Se - 0.094, Pe - 0.007, 0.421],
              [Se - 0.039, Pe + se, 0.444],
              0.012,
              _e,
            ),
              Ge(
                [Se - 0.039, Pe + se, 0.444],
                [Se + 0.038, Pe + se, 0.444],
                0.012,
                _e,
              ),
              Ge(
                [Se + 0.038, Pe + se, 0.444],
                [Se + 0.094, Pe - 0.007, 0.421],
                0.012,
                _e,
              ));
          }
        }
        (Ge([0, -0.101, 0.607], [0, -0.171, 0.592], 0.009, _e),
          ue(
            Gr,
            Ve([0, -0.08, 0.575]),
            [0.069, 0.042, 0.04],
            "#EC4E53",
            0.89,
            Ae,
          ),
          Re([-0.014, -0.061, 0.611], [0.023, 0.01, 0.006], "#FF9E97", 0.46));
      });
    }
    function Wr(e, t) {
      let a = e * Math.PI * 2,
        r = (t * Math.PI) / 2,
        n = [Math.cos(a) * Math.sin(r), Math.sin(a) * Math.sin(r), Math.cos(r)];
      return [n, n];
    }
    let Ur = [];
    for (let e = 0; e < 8; e++)
      for (let t = 0; t < 10; t++)
        Ur.push(ct(Wr, 4, 3, t / 10, (t + 1) / 10, e / 8, (e + 1) / 8));
    let vo = ct(Wr, 20, 12, 0, 1, 1, 2);
    const xo = 10,
      wo = 8,
      _a = 1.48,
      ya = 1.14,
      va = (2 * _a) / xo,
      Oa = (2 * ya) / wo;
    function yt(e) {
      return [
        -_a + ((e % 10) + 0.5) * va,
        -ya + (Math.floor(e / 10) + 0.5) * Oa,
      ];
    }
    function xa(e, t) {
      return e < -_a || e > _a || t < -ya || t > ya
        ? -1
        : B(Math.floor((e + _a) / va), 0, 9) +
            10 * B(Math.floor((t + ya) / Oa), 0, 7);
    }
    const vt = [0, 1.62, 0],
      $r = (e) => 1.34 - e.layer * 0.105;
    let De = [
      [1, 0, 0],
      [0, 0.89, -0.46],
      [0, 0.46, 0.89],
    ];
    function ko(e) {
      let t = C(re(e, vt)),
        a = ne(t, De[0]),
        r = ne(t, De[1]),
        n = ne(t, De[2]);
      if (n < -0.035) return -1;
      let o = (Math.atan2(r, a) / 6.283185 + 1) % 1,
        s = Math.acos(B(n, 0, 1)) / (Math.PI / 2);
      return B(Math.floor(o * 10), 0, 9) + 10 * B(Math.floor(s * 8), 0, 7);
    }
    const wa = [
        "#F5A9CE",
        "#FFE58A",
        "#A8E8D3",
        "#A9D9F4",
        "#D5C5F5",
        "#FFB47F",
      ],
      Ye = "#FFF9F0",
      Mo = {
        card: 0,
        chalk: 2,
        rope: 3,
        slime: 0,
        plastic: 4,
        velvet: 4,
        soap: 0,
        bubble: 3,
        sand: 1,
      };
    function To(e) {
      const t = wa[Mo[e] ?? 0];
      (Fa(0, 0, 1.73, 1.39, 0.015),
        te([0, 0.215, 0], [1.67, 0.173, 1.34], t, 0.33),
        te([0, 0.404, 0], [1.62, 0.054, 1.3], Ye, 0.56),
        E([0, 0.237, 1.33], [0.31, 0.08, 0.021], Ye, 0.36),
        E([0, 0.242, 1.35], [0.065, 0.041, 0.008], t, 0.42));
    }
    function zo(e, t) {
      const a = $r(e),
        r = Math.max(0.53, a - 0.083),
        n = (e.colors[0] || "#000000").slice(1, 3),
        o = (e.layer + ((parseInt(n, 16) || 0) % 6)) % 6;
      if (
        (Pt([0, 0.18, 0], [1.43, 0.164, 1.28], "#d7c1f0", 0.42),
        Pt([0, 0.337, 0], [1.37, 0.039, 1.23], Ye, 0.64),
        Fa(0, 0, 1.56, 1.32, 0.012),
        ea(
          vt,
          [r, r, r],
          e.layer >= 5 ? "#fff5a1" : wa[(o + 3) % 6],
          0.91,
          D,
          18,
        ),
        e.layer >= 6)
      ) {
        if (t)
          for (let s = 0; s < 5; s++) {
            const i = m * 0.72 + s * 1.256,
              c = 0.76 + 0.06 * Math.sin(m * 3 + s);
            E(
              b(vt, [Math.cos(i) * c, Math.sin(i) * c, 0.21]),
              [0.055, 0.082, 0.029],
              Ye,
              0.72,
            );
          }
        return;
      }
      ue(
        vo,
        vt,
        [a - 0.009, a - 0.009, a - 0.009],
        wa[(o + 2) % 6],
        0.84,
        De,
        18,
      );
      for (let s = 0; s < 80; s++) {
        const i = e.cells[s];
        if (i >= 1) continue;
        const c = s % 10,
          h = Math.floor(s / 10),
          d = Math.floor(c / 2),
          l = wa[(d + Math.floor(h / 4) + o) % 6],
          u = (c + 0.5) * Math.PI * 0.2,
          _ = ((h + 0.5) * Math.PI) / 16,
          T = b(
            b(
              g(De[0], Math.cos(u) * Math.sin(_)),
              g(De[1], Math.sin(u) * Math.sin(_)),
            ),
            g(De[2], Math.cos(_)),
          ),
          S = t ? Math.max(0, i - 0.26) ** 1.39 * 0.265 : 0,
          L = t ? Math.max(0, i - 0.45) * 0.32 : 0,
          J = b(vt, g(T, S)),
          pe = a - (c % 2 === 0 ? 0.01 : 0) - L * 0.06,
          he =
            L > 0
              ? gt(L * (c % 2 === 0 ? 1 : -1)).map((we) =>
                  b(b(g(De[0], we[0]), g(De[1], we[1])), g(De[2], we[2])),
                )
              : De;
        if (
          (ue(
            Ur[s],
            J,
            [pe, pe, pe],
            i > 0.29 ? ee(X(l), X(Ye), i * 0.25) : l,
            0.96,
            he,
            18,
          ),
          t && i > 0.2)
        ) {
          const we = b(J, g(T, pe + 0.019)),
            Ke = C(le(T, De[1])),
            pt = b(we, g(Ke, -0.15 * i)),
            ht = b(we, g(De[1], 0.082 * i)),
            Lt = b(we, g(Ke, 0.21 * i));
          (ft(pt, ht, 0.009 + Kr(i), Ye, 0.42),
            ft(ht, Lt, 0.006 + Kr(i), Ye, 0.65));
        }
      }
    }
    function Kr(e) {
      return 0.006 * e;
    }
    function Vr(e, t, a, r, n) {
      E([e, t, a + 0.042 * r], [0.107 * r, 0.012, 0.069 * r], n, 0.14);
      for (let o = 0; o < 4; o++)
        E(
          [
            e + (o - 1.5) * 0.068 * r,
            t,
            a - (0.047 + Math.sin((o + 0.5) * 0.79) * 0.03) * r,
          ],
          [0.026 * r, 0.011, 0.037 * r],
          n,
          0.2,
        );
    }
    function drawToyModel(e, t = true) {
      const a = materialStates[e],
        r = stations[e].kind,
        n = a.regen - m,
        o = n > 0 ? B(1 - n / 0.42, 0, 1) : 1;
      if (t && n > 0.1)
        for (let s = 0; s < 7; s++) {
          const i = s * 2.399 + o * 2,
            c = 1.58 - 0.48 * o;
          E(
            [Math.cos(i) * c, 1.18 + Math.sin(s) * 0.36, Math.sin(i) * c],
            [0.034, 0.049, 0.034],
            wa[s % 6],
            0.55,
          );
        }
      Ia([0, 0, 0], 0.9 + 0.1 * (1 - (1 - o) ** 2), () => {
        if (r === "plastic") {
          zo(a, t);
          return;
        }
        if ((To(r), r === "chalk")) {
          (te([0, 0.61, 0], [1.62, 0.14, 1.25], Ye, 0.4),
            te([0, 0.75, 0], [1.46, 0.058, 1.14], "#88ceb4", 0.1, D, 6),
            Vr(-1.27, 0.813, -0.89, 0.75, "#c3e8d6"),
            te([1.2, 0.585, 1.235], [0.39, 0.059, 0.107], "#d5c5f5", 0.36),
            E([1.19, 0.656, 1.234], [0.225, 0.047, 0.054], Ye, 0.23, gt(0.23)));
          for (const d of a.marks.slice(t ? -105 : -12))
            d.length === 4 &&
              ft(
                [d[0], 0.818, d[1]],
                [d[2], 0.818, d[3]],
                0.014,
                "#fffbea",
                0.05,
              );
          return;
        }
        if (r === "slime") {
          const d = t ? Math.sin(m * 3.2) * 0.01 : 0;
          ea([0, 0.73, 0], [1.5, 0.33 + d, 1.12], "#a3e9ca", 0.95, D, 19);
          for (let l = 0; l < (t ? 7 : 3); l++) {
            const u = l * 2.399,
              _ = Math.cos(u) * 0.9,
              T = Math.sin(u) * 0.7;
            E(
              [_, 0.875 + 0.045 * Math.sin(m * 1.4 + l) * Number(t), T],
              [0.073 + (l % 2) * 0.032, 0.028, 0.062],
              l % 3 === 0 ? "#f8cce3" : l % 3 === 1 ? "#ffefb7" : "#d8faed",
              0.7,
              D,
              18,
            );
          }
          if (t) {
            for (let l = 0; l < 80; l++)
              if (a.cells[l] > 0.06) {
                const [u, _] = yt(l),
                  T = a.cells[l];
                if ((u / 1.5) ** 2 + (_ / 1.12) ** 2 > 0.9) continue;
                E(
                  [
                    u,
                    0.83 +
                      Math.sqrt(
                        Math.max(0, 1 - (u / 1.5) ** 2 - (_ / 1.12) ** 2),
                      ) *
                        0.18 -
                      T * 0.064,
                    _,
                  ],
                  [0.112, 0.016 + T * 0.019, 0.1],
                  ee(X("#9eead6"), X("#acd4f5"), T),
                  0.78,
                  D,
                  19,
                );
              }
            if (K && ae.contact) {
              const l = ae.target,
                u = B(ye(ae.velocity) * 3, 0, 1),
                _ = b(l, g(C(ae.velocity), 0.1 + u * 0.27));
              (E(
                [l[0], l[1] + 0.004, l[2]],
                [0.24, 0.025 + u * 0.07, 0.16],
                "#b3eed8",
                0.93,
                D,
                19,
              ),
                u > 0.08 &&
                  ft(
                    l,
                    [_[0], _[1] + u * 0.15, _[2]],
                    0.064,
                    "#d8f5c4",
                    0.88,
                    19,
                  ));
            }
          }
          return;
        }
        if (r === "rope") {
          te([0, 0.645, 0], [1.56, 0.15, 1.19], "#fff0bd", 0.12, D, 3);
          const d = ["#a8e8d3", "#ffe8b1", "#f5a9ce", "#fff3dd"];
          for (let l = 0; l < 8; l++) {
            const u = yt(l * 10)[1],
              _ = d[l % 4];
            if (!t) {
              E([0, 0.83, u], [1.51, 0.155, 0.14], _, 0.22, D, 3);
              continue;
            }
            for (let T = 0; T < 10; T++) {
              const S = l * 10 + T,
                L = a.cells[S],
                [J] = yt(S),
                pe = 0.825 - L * 0.106;
              if (
                (E([J, pe, u], [0.187, 0.169 - L * 0.048, 0.15], _, 0.21, D, 3),
                L > 0.24)
              ) {
                const he = 0.055 + L * 0.13;
                ft(
                  [J, pe + 0.06, u],
                  [J + Math.sin(S * 2) * he, pe + 0.13 + he, u + 0.076],
                  0.01,
                  S % 2 ? "#fff6df" : _,
                  0.14,
                  3,
                );
              }
            }
          }
          return;
        }
        if (r === "bubble") {
          te([0, 0.605, 0], [1.58, 0.07, 1.22], "#c3e9fb", 0.69);
          const d = ["#acdffa", "#eec3ee", "#a8e8d3"];
          for (let l = 0; l < 80; l++) {
            const [u, _] = yt(l),
              T = a.cells[l],
              S = T >= 1,
              L = d[(Math.floor(l / 10) + Math.floor((l % 10) / 3)) % 3],
              J = t && K && ae.contact && ae.lastIndex === l ? 0.7 : 1;
            (E(
              [u, 0.698, _],
              [0.135, S ? 0.018 : (0.09 - T * 0.038) * J, 0.135],
              S ? "#bcd7f0" : L,
              0.9,
              D,
              S ? 18 : 7,
              S ? 1 : 0.84,
            ),
              t &&
                !S &&
                l % 2 === 0 &&
                E(
                  [u - 0.043, 0.747 + (0.023 - T * 0.023) * J, _ + 0.04],
                  [0.04, 0.009, 0.026],
                  Ye,
                  0.72,
                ));
          }
          return;
        }
        if (r === "velvet") {
          te([0, 0.704, 0], [1.55, 0.192, 1.2], "#d5c5f5", 0.14, D, 2);
          for (const d of [-1, 1])
            ft(
              [-1.34, 0.78, d * 1.138],
              [1.34, 0.78, d * 1.138],
              0.038,
              "#f5a9ce",
              0.25,
              2,
            );
          for (let d = 0; d < 80; d++) {
            const [l, u] = yt(d),
              _ = a.cells[d],
              T = ee(X("#f4b5e6"), X("#c4befa"), (d % 10) / 9);
            (t || d % 2 === 0) &&
              E(
                [l, 0.874 - Math.abs(_ - 0.5) * 0.027, u],
                [t ? 0.195 : 0.3, 0.022, 0.184],
                ee(
                  T,
                  X(_ > 0.5 ? "#fbe1ed" : "#9faddf"),
                  Math.abs(_ - 0.5) * 0.66,
                ),
                0.16,
                D,
                _ > 0.5 ? 8 : 9,
              );
          }
          return;
        }
        if (r === "card") {
          (te([0, 0.589, 0], [1.61, 0.107, 1.24], "#f4a5c7", 0.37),
            te([0, 0.705, 0], [1.55, 0.07, 1.19], Ye, 0.24));
          for (let d = 0; d < 8; d++) {
            if (!t) {
              const l = yt(d * 10)[1];
              te(
                [0, 0.81, l],
                [1.5, 0.105, 0.144],
                d % 2 ? "#ffd17e" : "#ffdb94",
                0.13,
                D,
                12,
              );
              continue;
            }
            for (let l = 0; l < 10; l++) {
              const u = d * 10 + l,
                _ = a.cells[u],
                [T, S] = yt(u);
              if (_ > 0.99) continue;
              const L = 0.807 - _ * 0.076;
              (Bt(
                [T, L, S],
                [0.143, 0.101 * (1 - 0.75 * _), 0.14],
                ee(X(l % 2 ? "#ffe1a0" : "#ffd087"), X("#e8a56a"), _ * 0.41),
                D,
                12,
              ),
                _ > 0.25 &&
                  ft(
                    [T - 0.05, L + 0.097, S - 0.06],
                    [T + 0.079, L + 0.068 + _ * 0.055, S + 0.077],
                    0.012,
                    _ > 0.58 ? "#f3b86f" : "#fff0bb",
                    0.05,
                    12,
                  ));
            }
          }
          return;
        }
        const s = r === "soap",
          i = s
            ? ["#abdcf3", "#abead3", "#ffe58a", "#f5a9ce"]
            : ["#a9e6d4", "#ffe8a1", "#d5c5f5", "#ffb8d1"];
        te(
          [0, 0.633, 0],
          [1.53, 0.07, 1.19],
          s ? "#d5c5f5" : "#f9cb95",
          s ? 0.66 : 0.12,
          D,
          s ? 11 : 10,
        );
        const c = s ? 11 : 10,
          h = s ? 0.64 : 0.055;
        if (!s)
          for (let d = 0; d < 7; d++) {
            const l = 12 + d * 8,
              u = a.cells[l],
              [_, T] = yt(l);
            u < 0.18 &&
              E(
                [_, 0.7 + 0.56 * (1 - u) - 0.018, T],
                [0.19, 0.043, 0.16],
                i[(d + 2) % 4],
                0.055,
                D,
                10,
              );
          }
        for (let d = 0; d < 4; d++) {
          const l = d * 0.25,
            u = l + 0.25;
          if (!t || a.cells.every((_) => 1 - _ >= u)) {
            te(
              [0, 0.7 + (l + u) * 0.28, 0],
              [1.505, 0.07, 1.146],
              i[d],
              h,
              D,
              c,
            );
            continue;
          }
          for (let _ = 0; _ < 8; _++)
            for (let T = 0; T < 10;) {
              const S = _ * 10 + T,
                L = Math.min(u, 1 - a.cells[S]);
              if (L <= l) {
                T++;
                continue;
              }
              let J = 1;
              for (
                ;
                T + J < 10 &&
                Math.abs(Math.min(u, 1 - a.cells[S + J]) - L) < 1e-4;
              )
                J++;
              const [pe, he] = yt(S),
                we = pe + va * (J - 1) * 0.5,
                Ke = 0.7 + (L + l) * 0.28;
              (s && J <= 2 && L < u
                ? E(
                    [we, Ke + 0.013, he],
                    [va * 0.54 * J, (L - l) * 0.28 + 0.01, Oa * 0.56],
                    i[d],
                    h,
                    D,
                    c,
                  )
                : Bt(
                    [we, Ke, he],
                    [va * 0.5 * J, (L - l) * 0.28, Oa * 0.5],
                    i[d],
                    D,
                    c,
                  ),
                (T += J));
            }
        }
      });
    }
    function Ao(e = -1) {
      for (let t = 0; t < stations.length; t++) {
        if (t === e) continue;
        let a = stations[t];
        Ia([a.pos[0], 0.065, a.pos[1]], 0.48, () => drawToyModel(t, false));
      }
    }
    let Dt = [];
    const Xr = Array.from({ length: 72 }, () => ({
      p: [0, 0, 0],
      v: [0, 0, 0],
      life: 0,
      max: 1,
      size: 0,
      c: Ye,
      kind: "card",
      angle: 0,
    }));
    let So = 0;
    const Jr = ct(
      (e, t) => {
        const [a] = Nt(e, t),
          [r, n, o] = a,
          s = 0.84 * r * r;
        return [
          [r, n + s, o * (1 - 0.22 * r * r)],
          C([r - 1.68 * r * n, n, o]),
        ];
      },
      N ? 8 : 12,
      N ? 6 : 9,
    );
    function Gt(e, t, a, r = 4) {
      const n = Math.min(r, N ? 6 : 10);
      for (let o = 0; o < n; o++) {
        const s = Xr[So++ % Xr.length];
        (s.life > 0 && Dt.includes(s)) ||
          ((s.p[0] = e[0]),
          (s.p[1] = e[1]),
          (s.p[2] = e[2]),
          (s.v[0] = oe(-0.86, 0.86)),
          (s.v[1] = oe(0.38, 1.47)),
          (s.v[2] = oe(-0.76, 0.76)),
          (s.max = s.life = oe(0.28, 0.63)),
          (s.size = oe(0.024, a === "plastic" ? 0.091 : 0.063)),
          (s.c = t),
          (s.kind = a),
          (s.angle = oe(0, 6.28)),
          Dt.push(s));
      }
    }
    function Po(e) {
      let t = 0;
      for (const a of Dt) {
        if (((a.life -= e), a.life <= 0)) continue;
        ((Dt[t++] = a), (a.v[1] -= 2.8 * e));
        for (let o = 0; o < 3; o++) a.p[o] += a.v[o] * e;
        a.p[1] < 0.11 &&
          ((a.p[1] = 0.11),
          (a.v[1] *= -0.14),
          (a.v[0] *= 0.7),
          (a.v[2] *= 0.7));
        const r = a.size * B(a.life / 0.18, 0.04, 1),
          n = gt(a.angle + a.life * 6.9);
        a.kind === "plastic"
          ? ue(
              Jr,
              a.p,
              [r * 1.53, r * 0.38, r * 1.12],
              ee(X(a.c), X("#fff6f5"), 0.17),
              0.87,
              n,
              18,
            )
          : a.kind === "soap"
            ? ue(Jr, a.p, [r * 1.79, r * 0.47, r * 0.65], a.c, 0.59, n, 11)
            : a.kind === "card" || a.kind === "rope"
              ? E(a.p, [r * 1.63, r * 0.38, r * 0.51], a.c, 0.12, n, 12)
              : E(
                  a.p,
                  [r, r * 0.8, r],
                  a.c,
                  a.kind === "bubble" ? 0.75 : 0.21,
                  n,
                  a.kind === "sand" ? 10 : a.kind === "bubble" ? 18 : 0,
                );
      }
      Dt.length = t;
    }
    const Da = Array.from({ length: 10 }, () => ({
      p: null,
      n: null,
      at: -9,
      kind: "",
    }));
    let Co = 0,
      fr = -9;
    function Qr() {
      fr = -9;
      for (const e of Da) ((e.p = null), (e.at = -9));
    }
    function Ro(e) {
      if (m - fr < 0.064) return;
      fr = m;
      const t = Da[Co++ % Da.length];
      ((t.p = e.p),
        (t.n = e.n),
        (t.at = m),
        (t.kind = stations[activeStation].kind));
    }
    function qo() {
      for (const e of Da) {
        const t = (m - e.at) / 0.21;
        if (!e.p || t >= 1) continue;
        const a = b(e.p, g(e.n, 0.037 + t * 0.07)),
          r = le(e.n, dt),
          n = C(ye(r) > 0.06 ? r : le(e.n, At)),
          o = (1 - t) * 0.095,
          s = C(le(n, e.n)),
          i = [n, e.n, s];
        (E(
          b(a, g(n, o * 0.15)),
          [o, 0.012, 0.016],
          "#fff9f0",
          0.62,
          i,
          18,
          0.89 * (1 - t),
        ),
          N ||
            E(
              b(a, g(s, 0.052 + t * 0.029)),
              [0.017, 0.016, o * 0.65],
              e.kind === "plastic" ? "#f5c0e8" : "#fff2b5",
              0.59,
              i,
              18,
              0.73 * (1 - t),
            ));
      }
    }
    const Ht = Dn();
    let ae = {
      contact: false,
      target: [0, 0.8, 0.6],
      velocity: [0, 0, 0],
      lastPoint: null,
      lastIndex: -1,
    };
    function ur(e, t, a, r, n) {
      const o = [],
        s = [],
        i = (c, h, d) => {
          for (const [l, u] of [c, h, d]) (o.push(...l), s.push(...u));
        };
      for (let c = 0; c < t; c++)
        for (let h = 0; h < a; h++) {
          const d = e(c / t, h / a),
            l = e((c + 1) / t, h / a),
            u = e((c + 1) / t, (h + 1) / a),
            _ = e(c / t, (h + 1) / a);
          (i(d, l, u), i(d, u, _));
        }
      for (let c = 0; c < r; c++) {
        const h = (c * 0.61803399 + 0.314) % 1,
          d = (c + 0.55) / r,
          [l, u] = e(h, 0.09 + 0.82 * d),
          _ = Math.sin(c * 2.399 + 0.85),
          T = n * (0.76 + 0.31 * _ * _),
          S = [0.3 * _, -0.11, -1],
          L = C(re(S, g(u, ne(S, u)))),
          J = C(le(u, L)),
          pe = b(l, g(u, -T * 0.16)),
          he = b(b(l, g(u, T * 0.75)), g(L, T * 0.7)),
          we = b(b(l, g(u, T * 0.91)), g(L, T * 1.62));
        for (const Ke of [-1, 1]) {
          const pt = g(J, Ke),
            ht = C(b(u, g(pt, 0.42))),
            Lt = [b(pe, g(pt, T * 0.46)), ht],
            bt = [pe, u],
            Qe = [he, u],
            ot = [b(b(he, g(pt, T * 0.27)), g(u, -T * 0.24)), ht],
            G = [we, u];
          (i(Lt, bt, Qe), i(Lt, Qe, ot), i(ot, Qe, G));
        }
      }
      return Xt(o, s);
    }
    const Fo = ur(
        (e, t) => {
          const a = e * Math.PI * 2,
            r = Math.cos(a),
            n = Math.sin(a),
            o = B((t - 0.81) / 0.19, 0, 1),
            s = Math.sqrt(Math.max(0, 1 - o * o)),
            i =
              1 +
              0.045 * Math.sin(7 * a + t * 17) +
              0.031 * Math.sin(11 * a - t * 34),
            c = (0.152 + 0.082 * t) * s * i;
          return [
            [r * c, n * c * 0.83 - 0.37 * t * t, 1.22 * t],
            C([r * s, (n * s) / 0.83, 0.61 * t * n * s + o]),
          ];
        },
        N ? 12 : 22,
        N ? 14 : 24,
        N ? 44 : 144,
        0.046,
      ),
      en = (e, t) => {
        const [a] = Nt(e, t),
          [r, n, o] = a,
          s =
            1 +
            0.04 * Math.sin(13 * r + 10 * o) * Math.sin(13 * n - 5 * o) +
            0.018 * Math.cos(28 * r - 17 * n + 9 * o);
        return [g(a, s), a];
      },
      tn = ur(en, N ? 12 : 21, N ? 8 : 13, N ? 24 : 88, 0.21),
      jo = ur(en, N ? 9 : 15, N ? 6 : 10, N ? 11 : 34, 0.24),
      Eo = ct(
        (e, t) => {
          const [a] = Nt(e, t),
            [r, n, o] = a,
            s = 0.65 + 0.31 * o,
            i = -0.1425 * (1 - o) ** 2;
          return [
            [r * s, n * s + i, o],
            C([
              r / s,
              n / s,
              o - (0.31 * (r * r + n * n) + 0.285 * (1 - o) * n) / s,
            ]),
          ];
        },
        N ? 8 : 12,
        N ? 7 : 10,
      );
    function pickMaterialPoint(e, t) {
      if (
        activeStation >= 0 &&
        atelier.supports(stations[activeStation].kind)
      ) {
        const hit = atelier.pick(e, t);
        if (!hit || materialStates[activeStation].regen > m) return null;
        const [x, z] = hit;
        return {
          p: [x * _a, 0.9, z * ya],
          n: [0, 1, 0],
          i: xa(x * _a * 0.99999, z * ya * 0.99999),
        };
      }
      if (activeStation < 0) return null;
      let a = materialStates[activeStation],
        r = stations[activeStation].kind,
        n = Cr(e, t);
      if (a.regen > m) return null;
      if (r === "plastic") {
        if (a.layer >= 6) return null;
        let h = Rr(n, vt, $r(a));
        if (!h) return null;
        let d = ko(h);
        return d < 0 || a.cells[d] >= 1
          ? null
          : { p: h, n: C(re(h, vt)), i: d };
      }
      if (r === "slime") {
        let h = Rr(
          {
            o: [n.o[0] / 1.5, (n.o[1] - 0.73) / 0.34, n.o[2] / 1.12],
            d: C([n.d[0] / 1.5, n.d[1] / 0.34, n.d[2] / 1.12]),
          },
          [0, 0, 0],
          1,
        );
        if (!h) return null;
        let d = [h[0] * 1.5, h[1] * 0.34 + 0.73, h[2] * 1.12],
          l = xa(d[0], d[2]);
        return l < 0
          ? null
          : { p: d, n: C([h[0] / 1.5, h[1] / 0.34, h[2] / 1.12]), i: l };
      }
      let s = ma(
        n,
        r === "soap" || r === "sand"
          ? 1.26
          : r === "velvet"
            ? 0.9
            : r === "card"
              ? 0.92
              : r === "rope"
                ? 1.02
                : 0.81,
      );
      if (!s) return null;
      let i = xa(s[0], s[2]);
      if (i < 0) return null;
      let c = a.cells[i];
      if (r === "soap" || r === "sand") {
        for (let h = 0; h < 3; h++)
          if (
            ((s = ma(n, 0.7 + 0.56 * (1 - a.cells[i]))),
            !s || ((i = xa(s[0], s[2])), i < 0))
          )
            return null;
        if (((c = a.cells[i]), c >= 0.98)) return null;
      } else if (r === "card") {
        if (
          ((s = ma(n, 0.91 - c * 0.17)),
          !s || ((i = xa(s[0], s[2])), i < 0 || a.cells[i] > 0.99))
        )
          return null;
      } else if (r === "rope") {
        if (
          ((s = ma(n, 1.01 - c * 0.19)),
          !s || ((i = xa(s[0], s[2])), i < 0 || a.cells[i] > 0.99))
        )
          return null;
      } else if (r === "bubble" && c >= 1) return null;
      return { p: s, n: [0, 1, 0], i };
    }
    function drawThreeDPaws() {
      const e = "#FFA63A",
        t = "#FFF2D5";
      for (const { point: a, basis: restBasis, press: n } of Ht.sample(
        m,
        stations[activeStation].kind,
      )) {
        const roll = (a[0] < 0 ? -1 : 1) * (0.19 + 0.45 * (1 - n));
        const co = Math.cos(roll),
          si = Math.sin(roll);
        const r = [
          b(g(restBasis[0], co), g(restBasis[1], si)),
          b(g(restBasis[1], co), g(restBasis[0], -si)),
          restBasis[2],
        ];
        const o = (d, l, u) => b(a, b(b(g(r[0], d), g(r[1], l)), g(r[2], u))),
          s = (d, l, u, _, T, S, L) => E(o(d, l, u), _, T, S, r, L),
          i = (d, l, u, _, T, S) => ue(d, o(l, u, _), T, S, 0.09, r, 20),
          c = C(b(r[2], g(r[0], Math.sign(a[0]) * 0.29))),
          h = [C(le(r[1], c)), r[1], c];
        (ue(Fo, o(0, -0.021, 0.086), [1, 1, 1], e, 0.09, h, 21),
          i(tn, 0, -0.002, 0.039, [0.264, 0.159, 0.27], e),
          i(tn, 0, 0.064, -0.034, [0.254, 0.132, 0.237], t),
          s(0, 0.146, 0.016, [0.144, 0.032, 0.113], t, 0.14, 20),
          s(-0.025, 0.166, 0.061, [0.085, 0.017, 0.087], e, 0.12, 20));
        for (let d = 0; d < 4; d++) {
          const l = (d - 1.5) * 0.127,
            u = Math.abs(l) > 0.14 ? -0.17 : -0.224;
          (i(jo, l, 0.026, u, [0.082, 0.086, 0.106], t),
            s(l, -0.044, u - 0.07, [0.042, 0.019, 0.047], "#E6A3A5", 0.28, 18),
            n > 0.13 &&
              ue(
                Eo,
                o(l, -0.01, u - 0.075 - n * 0.042),
                [0.022, 0.041, 0.059],
                t,
                0.47,
                r,
              ));
        }
      }
    }
    let k = null,
      oa = null,
      Xe = {},
      qt = null,
      Ga = null,
      ka = null,
      Ft = null,
      Je = null,
      nt = null,
      sa = 0,
      Ma = null,
      Ha = null,
      Wt = 0,
      pr = 0,
      hr = 0,
      lastAudioMixTime = -1,
      Wa = 0,
      Ua = 0,
      ia = 0,
      br = 0,
      nn = [
        48, 55, 60, 64, 57, 60, 64, 67, 53, 60, 65, 69, 55, 62, 67, 71, 48, 55,
        60, 64, 57, 64, 69, 72, 53, 60, 65, 69, 55, 59, 62, 67,
      ];
    function startAudio() {
      try {
        if (!k) {
          ((k = new (window.AudioContext || window.webkitAudioContext)()),
            (oa = k.createGain()),
            (oa.gain.value = 0),
            (qt = k.createDynamicsCompressor()),
            (qt.threshold.value = -9),
            (qt.knee.value = 17),
            (qt.ratio.value = 4),
            (qt.attack.value = 0.006),
            (qt.release.value = 0.28),
            oa.connect(qt),
            qt.connect(k.destination));
          for (let t of ["material", "purr", "voice", "music", "ambience"])
            ((Xe[t] = k.createGain()),
              (Xe[t].gain.value = 0),
              Xe[t].connect(oa));
          Ga = k.createBuffer(1, k.sampleRate * 2, k.sampleRate);
          let e = Ga.getChannelData(0);
          for (let t = 0; t < e.length; t++) e[t] = Math.random() * 2 - 1;
          (Zo(), (nt = On(k, Xe.purr)), (ia = k.currentTime + 0.12));
        }
        (k.state === "suspended" && k.resume().catch(() => {}), Ut());
      } catch (e) {
        console.warn("Audio unavailable", e);
      }
    }
    function xt(e, t, a = 0.12) {
      !k ||
        !e ||
        (e.gain.cancelScheduledValues(k.currentTime),
        e.gain.setTargetAtTime(t, k.currentTime, a));
    }
    function Ut(e = false) {
      if (!k || !oa) return;
      const t = k.currentTime;
      if (!e && t < lastAudioMixTime) return;
      ((lastAudioMixTime = t + 0.075), xt(oa, rt.mute ? 0 : 0.82, 0.08));
      const a = Te > m,
        r = Wa > t;
      for (const n in Xe) {
        let o = 1;
        (n === "music" &&
          (o =
            1 - (a ? 0.3 : Math.max(r ? 0.15 : 0, Math.min(0.23, sa * 0.35)))),
          n === "material" && (o = a ? 0.64 : r ? 0.88 : 1));
        const s = Number(rt[n]);
        xt(
          Xe[n],
          B(Number.isFinite(s) ? s : 0, 0, 1) * o,
          n === "music" ? 0.38 : 0.17,
        );
      }
    }
    function Zo() {
      ((ka = k.createBufferSource()),
        (ka.buffer = Ga),
        (ka.loop = true),
        (Ft = k.createBiquadFilter()),
        (Ft.type = "bandpass"),
        (Ft.frequency.value = 600),
        (Ft.Q.value = 0.6),
        (Je = k.createGain()),
        (Je.gain.value = 0),
        ka.connect(Ft),
        Ft.connect(Je),
        Je.connect(Xe.material),
        ka.start());
    }
    const on = [];
    function za(e = false, t = false) {
      if (!k || !nt || (!e && (k.currentTime < Wa || Te > m))) return;
      const a = nt.pickExpression(t),
        r = on[a] || (on[a] = In(k, a)),
        n = k.currentTime + 0.045,
        o = k.createBufferSource(),
        s = k.createGain(),
        i = k.createBiquadFilter();
      if (Ma && Ha) {
        Ha.gain.setTargetAtTime(0, k.currentTime, 0.052);
        try {
          Ma.stop(k.currentTime + 0.18);
        } catch {}
      }
      return (
        (i.type = "lowpass"),
        (i.frequency.value = a >= 6 ? 680 : 1770),
        (i.Q.value = 0.35),
        (o.buffer = r),
        (o.playbackRate.value = 0.968 + Math.random() * 0.063),
        (s.gain.value = 0),
        s.gain.setTargetAtTime(
          (t ? 0.92 : nt.voiceAmount()) * (e && !t ? 1.24 : 1),
          n,
          0.054,
        ),
        o.connect(i),
        i.connect(s),
        s.connect(Xe.voice),
        (Ma = o),
        (Ha = s),
        (o.onended = () => {
          (o.disconnect(),
            i.disconnect(),
            s.disconnect(),
            Ma === o && ((Ma = null), (Ha = null)));
        }),
        o.start(n),
        (Wa = n + r.duration + 0.18),
        Ut(true),
        a
      );
    }
    function sn(e = false) {
      (e && startAudio(),
        nt && (nt.audition(), za(true, true), e && (Te = m + 5.5), Ut(true)));
    }
    function $a(e, t = 0.8, a = 0.025, r = 0, n = "music") {
      if (!k) return;
      let o = k.currentTime + r,
        s = k.createOscillator(),
        i = k.createGain(),
        c = k.createOscillator(),
        h = k.createGain();
      ((s.type = "sine"),
        (s.frequency.value = e),
        (c.type = "triangle"),
        (c.frequency.value = e * 2),
        i.gain.setValueAtTime(1e-4, o),
        i.gain.exponentialRampToValueAtTime(a, o + 0.025),
        i.gain.exponentialRampToValueAtTime(1e-4, o + t),
        h.gain.setValueAtTime(1e-4, o),
        h.gain.exponentialRampToValueAtTime(a * 0.14, o + 0.012),
        h.gain.exponentialRampToValueAtTime(1e-4, o + t * 0.38),
        s.connect(i),
        c.connect(h),
        i.connect(Xe[n]),
        h.connect(Xe[n]),
        s.start(o),
        c.start(o),
        s.stop(o + t + 0.03),
        c.stop(o + t + 0.03));
    }
    function Io() {
      if (!(!k || k.state !== "running"))
        for (; ia < k.currentTime + 0.14;) {
          let e = nn[br % nn.length],
            t = Math.max(0, ia - k.currentTime);
          ($a(440 * 2 ** ((e - 69) / 12), 1.85, 0.065, t),
            br % 4 === 0 && $a(440 * 2 ** ((e - 12 - 69) / 12), 2.6, 0.042, t),
            br++,
            (ia += 0.52),
            ia < k.currentTime - 0.5 && (ia = k.currentTime + 0.1));
        }
    }
    const cn = {
      card: [780, 0.85, 0.3],
      chalk: [1550, 1.3, 0.18],
      rope: [410, 0.65, 0.34],
      plastic: [2400, 0.8, 0.24],
      slime: [285, 1.9, 0.32],
      soap: [1140, 1.2, 0.25],
      bubble: [1900, 0.7, 0.1],
      velvet: [540, 0.6, 0.17],
      sand: [950, 0.55, 0.29],
    };
    function No(e, t = 1) {
      if (!k) return;
      let a = cn[e] || cn.card;
      (Ft.frequency.setTargetAtTime(
        a[0] + Math.min(450, t * 45),
        k.currentTime,
        0.07,
      ),
        Ft.Q.setTargetAtTime(a[1], k.currentTime, 0.09),
        xt(Je, B(t * 0.06, 0.035, a[2]), 0.055));
    }
    let ln = -99;
    function playMaterialSound(e, t = false) {
      if (!k || m - ln < 0.025) return;
      ln = m;
      let a = k.currentTime,
        r = t ? 0.2 : e === "bubble" ? 0.075 : 0.11,
        n = k.createBufferSource();
      n.buffer = Ga;
      let o = k.createBiquadFilter();
      ((o.type = "bandpass"),
        (o.frequency.value =
          e === "bubble"
            ? 1150
            : e === "plastic"
              ? 2800
              : e === "slime"
                ? 250
                : e === "soap"
                  ? 1700
                  : e === "sand"
                    ? 650
                    : 850),
        (o.Q.value = e === "bubble" ? 1.7 : 0.7));
      let s = k.createGain();
      if (
        (s.gain.setValueAtTime(0.001, a),
        s.gain.exponentialRampToValueAtTime(t ? 0.55 : 0.3, a + 0.008),
        s.gain.exponentialRampToValueAtTime(0.001, a + r),
        n.connect(o),
        o.connect(s),
        s.connect(Xe.material),
        n.start(a, Math.random() * 1.4, r + 0.02),
        e === "bubble" || e === "slime")
      ) {
        let i = k.createOscillator(),
          c = k.createGain();
        (i.frequency.setValueAtTime(e === "bubble" ? 620 : 190, a),
          i.frequency.exponentialRampToValueAtTime(
            e === "bubble" ? 130 : 74,
            a + r,
          ),
          c.gain.setValueAtTime(0.2, a),
          c.gain.exponentialRampToValueAtTime(0.001, a + r),
          i.connect(c),
          c.connect(Xe.material),
          i.start(a),
          i.stop(a + r));
      }
    }
    let mr = 0,
      dn = 0,
      fn = -99,
      un = 0;
    const Bo = ["有点好奇", "渐渐放松", "爪爪开心", "好舒服", "呼噜不停"];
    function $t() {
      let e = m < mr ? 100 : B(purrPercent, 0, 100);
      if (
        ((A("fill").style.width = e + "%"),
        A("fill").style.setProperty(
          "--full",
          A("fill").parentElement.clientWidth + "px",
        ),
        (A("pct").textContent = Math.floor(e) + "%"),
        (A("level").textContent = "LV. " + dr),
        (A("mood").textContent =
          m < mr ? "呼噜满格" : Bo[Math.min(4, Math.floor(purrPercent / 20))]),
        (A("total").textContent = "累计 " + Math.floor(at)),
        A("game").classList.toggle("bliss", Te > m),
        O === "scratch" && activeStation >= 0)
      ) {
        let t = materialStates[activeStation],
          a = stations[activeStation],
          r = ["slime", "velvet"].includes(a.kind);
        ((A("materialName").textContent = a.name),
          A("minibar").classList.toggle("hidden", r));
        let n = Math.round(t.damage * 100);
        ((A("detail").textContent =
          a.kind === "plastic"
            ? `第 ${Math.min(t.layer + 1, 6)} / 6 层 · ${n}% 已剥`
            : a.kind === "bubble"
              ? `${t.cells.filter((o) => o >= 1).length} / 80 颗已捏破`
              : r
                ? a.kind === "slime"
                  ? "拉长、轻捏、松手"
                  : "顺毛逆毛，来回轻抚"
                : `${n}% · 已换 ${t.count} 次`),
          (A("minifill").style.width = B(n, 0, 100) + "%"));
      }
    }
    function Ka(e, t = "", a = 1.7, r = false) {
      if (!r && Te > m) return;
      U(dn);
      let n = A("toast");
      ((n.innerHTML = r
        ? `<b>${e}</b><small>${t}</small>`
        : e + (t ? `<br><small>${t}</small>` : "")),
        n.classList.add("show"),
        (dn = F(() => n.classList.remove("show"), a * 1e3)));
    }
    function pn(e, t = 50, a = 55, r = 18) {
      let n = document.createElement("span");
      ((n.className = e === "✧" ? "float candy-star" : "float"),
        (n.textContent = e),
        (n.style.cssText = `left:${t}%;top:${a}%;font-size:${r}px`),
        A("fx").append(n),
        F(() => n.remove(), 1600));
    }
    function hn() {
      ((Te = m + 5.6),
        (mr = m + 1.15),
        Ka("呼噜满格！", "小猫更亲近你了", 3.1, true));
      for (let e = 0; e < 12; e++)
        F(
          () => pn(["♡", "♥", "✧"][e % 3], oe(12, 85), oe(42, 73), oe(17, 28)),
          e * 95,
        );
      (k &&
        ($a(523.25, 0.9, 0.029, 0, "voice"),
        $a(659.25, 1.2, 0.024, 0.16, "voice"),
        sn(false),
        Ut()),
        $t());
    }
    function addPurr(e) {
      if (!(e > 0)) return;
      let t = Math.floor(at / 100);
      at += e;
      let a = Math.floor(at / 100);
      ((purrPercent = at - a * 100),
        (dr = a + 1),
        a > t && ((La += a - t), Te <= m && (La--, hn())),
        $t());
    }
    function measureProgress(e, t) {
      return t === "slime" || t === "velvet"
        ? e.cells.reduce((a, r) => a + r, 0) / 80
        : t === "plastic" || t === "bubble"
          ? e.cells.filter((a) => a >= 1).length / 80
          : e.cells.reduce((a, r) => a + Math.min(1, r), 0) / 80;
    }
    function renewMaterial(e) {
      let t = materialStates[e],
        a = stations[e].kind;
      if (!(t.regen > m)) {
        if (a === "plastic" && t.layer < 5)
          (t.layer++,
            t.cells.fill(0),
            (t.damage = 0),
            (t.marks = []),
            (t.regen = m + 0.08),
            playMaterialSound(a, true),
            Gt(vt, t.colors[t.layer - 1], a, 12),
            addPurr(8),
            Ka("剥开一层", "试试下一层颜色"));
        else {
          let r = t.colors[Math.min(t.layer, 5)],
            n = t.count;
          t.colors;
          let o = freshMaterial();
          ((o.count = n + 1),
            (o.regen = m + 0.42),
            (materialStates[e] = o),
            atelier.renew(),
            playMaterialSound(a, true),
            Gt(a === "plastic" ? vt : [0, 1, 0], r, a, 12),
            addPurr(a === "plastic" ? 20 : 12),
            Ka(a === "chalk" ? "焕然一新" : "好舒服呀", "新玩具到啦"));
        }
        ((ae.contact = false),
          (ae.lastPoint = null),
          (ae.lastIndex = -1),
          $t(),
          saveProgress());
      }
    }
    function checkRenewal(e) {
      let t = materialStates[e],
        a = stations[e].kind;
      t.damage = measureProgress(t, a);
      let r = {
        card: 0.77,
        chalk: 0.71,
        rope: 0.77,
        plastic: 0.64,
        soap: 0.82,
        bubble: 1,
        sand: 0.78,
      };
      if (r[a] === undefined || t.damage < r[a]) return;
      if (!atelier.supports(a)) {
        renewMaterial(e);
        return;
      }
      // Leave the last pop or tear on the desk for a beat before replacing it.
      if (!Number.isFinite(t.finishedAt)) t.finishedAt = m;
    }
    let bn = -99;
    function applyMaterialContact(e, t, a, r = false) {
      if (!e || activeStation < 0) return;
      let n = materialStates[activeStation],
        o = stations[activeStation].kind;
      if (n.regen > m) return;
      let s = e.i,
        i = e.p,
        c = a,
        h = n.cells[s],
        d = B(0.11 + c * 0.026, 0.12, 0.39),
        l = false;
      if (o === "bubble") {
        if (h >= 1) return;
        atelier.pop(s);
        ((n.cells[s] = 1),
          addPurr(1.1),
          playMaterialSound(o),
          Gt(i, "#d5e8e7", o, 3));
      } else if (o === "velvet") {
        let u = t ? Math.sign(i[0] - t[0] + 0.4 * (i[2] - t[2])) : 1;
        ((n.cells[s] = u >= 0 ? 1 : 0), !r && a > 0.1 && addPurr(a * 0.028));
      } else if (o === "slime")
        ((n.cells[s] = Math.min(1, h + 0.14)),
          !r && a > 0.1 && addPurr(a * 0.035),
          Math.random() < 0.055 &&
            (playMaterialSound(o), Gt(i, "#d8bde9", o, 2)));
      else if (o === "chalk")
        (t &&
          a > 0.1 &&
          (n.marks.push([t[0], t[2], i[0], i[2]]),
          n.marks.length > 200 && n.marks.shift()),
          (n.cells[s] = Math.min(1, h + d * 1.35)),
          !r && a > 0.1 && addPurr(a * 0.029),
          Math.random() < 0.17 && Gt(i, "#dce5cf", o, 2));
      else {
        if (h >= 1) return;
        ((n.cells[s] = Math.min(1, h + d * (o === "plastic" ? 1.3 : 1))),
          !r && a > 0.1 && addPurr(a * 0.028),
          (l = n.cells[s] >= 1 && h < 1),
          l
            ? (addPurr(o === "plastic" ? 0.7 : 0.4),
              playMaterialSound(o),
              Gt(
                i,
                o === "plastic"
                  ? n.colors[n.layer]
                  : o === "card"
                    ? "#d9b47f"
                    : o === "rope"
                      ? "#c4aa7e"
                      : n.colors[Math.max(0, 3 - Math.floor(h * 4))],
                o,
                o === "plastic" ? 5 : 3,
              ))
            : Math.random() < 0.15 &&
              Gt(
                i,
                o === "card"
                  ? "#e0c399"
                  : o === "rope"
                    ? "#d2b180"
                    : o === "plastic"
                      ? n.colors[n.layer]
                      : n.colors[0],
                o,
                2,
              ));
      }
      if (
        (r &&
          o !== "bubble" &&
          o !== "slime" &&
          o !== "velvet" &&
          addPurr(0.09),
        m - fn > 0.65 && a > 0)
      ) {
        fn = m;
        let u = ba(i);
        pn(
          "♡",
          (u[0] / P.clientWidth) * 100,
          (u[1] / P.clientHeight) * 100,
          14,
        );
      }
      (checkRenewal(activeStation), (bn = m));
    }
    function sampleStroke(e, t, a, r = false) {
      r && Ht.begin(e < P.clientWidth * 0.5 ? 0 : 1);
      let n = pickMaterialPoint(e, t);
      if (
        activeStation >= 0 &&
        atelier.supports(stations[activeStation].kind)
      ) {
        atelier.aim(e, t, !!n, r);
        if (
          n &&
          stations[activeStation].kind === "card" &&
          ae.lastPoint &&
          !r &&
          a > 0.12
        )
          atelier.tear(
            materialStates[activeStation],
            ae.lastPoint,
            n.p,
            _a,
            ya,
          );
      }
      if (!n) {
        ((ae.contact = false), (ae.lastPoint = null));
        return;
      }
      (Ht.aim(n, m),
        (r || a > 0.12) && Ro(n),
        (ae.contact = true),
        (ae.target = n.p),
        (ae.normal = n.n),
        (ae.velocity = ae.lastPoint ? re(n.p, ae.lastPoint) : [0, 0, 0]),
        (r || a > 0.12) &&
          (applyMaterialContact(n, ae.lastPoint, a, r),
          (ae.lastPoint = n.p.slice()),
          (ae.lastIndex = n.i)));
    }
    const Wo = stations
      .map((e) => ({ x: e.pos[0], z: e.pos[1], rx: 0.8, rz: 0.68 }))
      .concat([
        { x: 3.55, z: -4.1, rx: 0.8, rz: 0.45 },
        { x: -3.63, z: 3.8, rx: 0.62, rz: 0.72 },
        { x: 4, z: 3.91, rx: 0.35, rz: 0.36 },
      ]);
    function isWalkable(e, t) {
      if (e < -3.92 || e > 3.92 || t < -4.22 || t > 4.22) return false;
      for (let a of Wo)
        if (Math.abs(e - a.x) < a.rx + 0.12 && Math.abs(t - a.z) < a.rz + 0.12)
          return false;
      return true;
    }
    function findWalkingPath(e, t) {
      ((e = B(e, -3.85, 3.85)), (t = B(t, -4.15, 4.15)));
      let a = 0.3,
        r = [],
        n = (l, u) => l + 27 * u;
      for (let l = 0; l < 29; l++)
        for (let u = 0; u < 27; u++)
          r.push({ x: -3.9 + u * a, z: -4.2 + l * a });
      let o = (l, u) => {
          let _ = -1,
            T = 1e9;
          for (let S = 0; S < r.length; S++) {
            let L = r[S];
            if (!isWalkable(L.x, L.z)) continue;
            let J = (L.x - l) ** 2 + (L.z - u) ** 2;
            J < T && ((_ = S), (T = J));
          }
          return _;
        },
        s = o(w.x, w.z),
        i = o(e, t);
      if (s < 0 || i < 0) return [];
      let c = [s],
        h = new Int32Array(r.length).fill(-1);
      h[s] = s;
      for (let l = 0; l < c.length; l++) {
        let u = c[l];
        if (u === i) break;
        let _ = u % 27,
          T = Math.floor(u / 27);
        for (let [S, L] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
          [1, 1],
          [1, -1],
          [-1, 1],
          [-1, -1],
        ]) {
          let J = _ + S,
            pe = T + L;
          if (J < 0 || J >= 27 || pe < 0 || pe >= 29) continue;
          let he = n(J, pe);
          h[he] !== -1 ||
            !isWalkable(r[he].x, r[he].z) ||
            (S &&
              L &&
              (!isWalkable(r[n(_ + S, T)].x, r[n(_ + S, T)].z) ||
                !isWalkable(r[n(_, T + L)].x, r[n(_, T + L)].z))) ||
            ((h[he] = u), c.push(he));
        }
      }
      if (h[i] < 0) return [];
      let d = [];
      for (let l = i; l !== s; l = h[l]) d.unshift([r[l].x, r[l].z]);
      return (d.length || d.push([r[i].x, r[i].z]), d);
    }
    function walkToToy(e) {
      if (e < 0 || e >= 9 || O !== "room") return;
      let t = stations[e],
        a = t.pos[0],
        r = t.pos[1],
        n = Math.hypot(a, r) || 1,
        o = [a - (a / n) * 1.1, r - (r / n) * 1.1];
      if (((w.target = e), (w.path = findWalkingPath(...o)), !w.path.length)) {
        enterToy(e);
        return;
      }
      (ut("正走向" + t.name + "…"),
        updateActions(),
        k && k.currentTime >= Wa && Math.random() < 0.48 && za());
    }
    function Aa() {
      let e = -1,
        t = 1.68;
      for (let a = 0; a < 9; a++) {
        let r = stations[a].pos,
          n = Math.hypot(w.x - r[0], w.z - r[1]);
        n < t && ((t = n), (e = a));
      }
      return e;
    }
    function $o(e) {
      let t = w.path.length > 0;
      if (t) {
        let a = e * 3.8;
        for (; a > 0 && w.path.length;) {
          let r = w.path[0],
            n = r[0] - w.x,
            o = r[1] - w.z,
            s = Math.hypot(n, o);
          if (s < 0.02) {
            w.path.shift();
            continue;
          }
          let i = Math.atan2(n, o),
            c = Math.atan2(Math.sin(i - w.angle), Math.cos(i - w.angle));
          ((w.angle += B(c, -e * 10, e * 10)),
            s <= a
              ? ((w.x = r[0]), (w.z = r[1]), (a -= s), w.path.shift())
              : ((w.x += (n / s) * a), (w.z += (o / s) * a), (a = 0)));
        }
        if (!w.path.length)
          if (w.target >= 0) {
            let r = w.target;
            ((w.target = -1), enterToy(r));
          } else (ut("点地板散步，点玩具开玩"), updateActions());
      }
      return (t && (w.walk += e), t);
    }
    const la = {
      room: '<svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10H5V10m5 10v-6h4v6"/></svg>',
      reset:
        '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2-5M4 4v6h6"/></svg>',
      sound:
        '<svg viewBox="0 0 24 24"><path d="M4 10h4l5-5v14l-5-5H4zM16 8q4 4 0 8m3-11q6 7 0 14"/></svg>',
      paw: '<svg viewBox="0 0 24 24"><ellipse cx="5" cy="8" rx="2" ry="3"/><ellipse cx="11" cy="5" rx="2" ry="3"/><ellipse cx="17" cy="7" rx="2" ry="3"/><path d="M6 18q0-3 4-6 3-3 6 0 5 3 3 6-2 4-7 1-5 3-6-1Z"/></svg>',
      back: '<svg viewBox="0 0 24 24"><path d="m10 5-7 7 7 7M3 12h18"/></svg>',
    };
    function ut(e) {
      ((A("hint").textContent = e),
        A("hint").classList.toggle("hidden", !e || O === "home"));
    }
    const toyFiles = [
      "cardboard",
      "chalk",
      "rope",
      "slime",
      "ball",
      "velvet",
      "soap",
      "bubble",
      "sand",
    ];
    stations.forEach((station, index) => {
      const button = document.createElement("button");
      const image = document.createElement("img");
      const label = document.createElement("span");
      image.src = "assets/toys/" + toyFiles[index] + ".webp";
      image.alt = "";
      label.textContent = station.name;
      button.append(image, label);
      button.addEventListener("click", () => {
        A("toyDrawer").close();
        enterToy(index);
      });
      A("toyGrid").append(button);
    });
    A("closeDrawer").onclick = () => A("toyDrawer").close();
    A("allToys").onclick = () => A("toyDrawer").showModal();
    A("toyDrawer").addEventListener("keydown", (event) =>
      event.stopPropagation(),
    );
    function updateActions() {
      let e = A("bottom");
      if (O === "home") {
        e.classList.add("hidden");
        return;
      }
      if ((e.classList.remove("hidden"), O === "room")) {
        let t = Aa(),
          a = t >= 0 ? "玩" + stations[t].name : "挑个玩具";
        ((e.innerHTML = `<button id="goHome" class="btn small" title="首页">${la.room}</button><button id="playNear" class="btn grow primary">${la.paw}<span>${a}</span></button><button id="soundBtn" class="btn small" title="声音">${la.sound}</button>`),
          (A("goHome").onclick = _n),
          (A("playNear").onclick = () => {
            let r = Aa();
            r >= 0 ? enterToy(r) : A("toyDrawer").showModal();
          }),
          (A("soundBtn").onclick = gr));
      } else
        ((e.innerHTML = `<button id="back" class="btn grow">${la.back} 猫屋</button><button id="reset" class="btn grow">${la.reset} 换新</button><button id="soundBtn" class="btn grow">${la.sound} 声音</button>`),
          (A("back").onclick = returnToRoom),
          (A("reset").onclick = () => {
            let t = materialStates[activeStation].count;
            ((materialStates[activeStation] = freshMaterial()),
              (materialStates[activeStation].count = t),
              atelier.renew(),
              Qr(),
              Ht.reset(m),
              (Dt = []),
              (ae.contact = false),
              Ka("换好啦"),
              $t(),
              saveProgress());
          }),
          (A("soundBtn").onclick = gr));
    }
    function changeScene(e) {
      atelier.setMaterial(
        e === "scratch" && activeStation >= 0
          ? stations[activeStation].kind
          : null,
      );
      (jt(),
        Fe.clear(),
        (O = e),
        (f.dataset.scene = e),
        pinchZoom.reset(),
        e === "scratch" && (Tn = m),
        I(),
        A("home").classList.toggle("hidden", e !== "home"),
        A("hud").classList.toggle("hidden", e === "home"),
        A("titlechip").classList.toggle("hidden", e !== "scratch"),
        (A("labels").innerHTML = ""),
        (K = null),
        (ae.contact = false),
        (ae.lastPoint = null),
        Ht.reset(m),
        Qr(),
        (Dt = []),
        (Wt = 0),
        k && Je && xt(Je, 0),
        updateActions(),
        $t());
    }
    function _n() {
      ((w.path = []),
        (w.target = -1),
        (activeStation = -1),
        changeScene("home"),
        ut(""),
        saveProgress());
    }
    function Ko() {
      Z ||
        H ||
        M !== O ||
        (startAudio(),
        (activeStation = -1),
        (w.path = []),
        (w.target = -1),
        changeScene("room"),
        ut("点玩具，小猫就会走过去"),
        (Ua = m + oe(4, 10)),
        za(true),
        saveProgress(),
        v.onStart());
    }
    function enterToy(e) {
      e < 0 ||
        e >= 9 ||
        ((activeStation = e),
        (w.path = []),
        (w.target = -1),
        changeScene("scratch"),
        ut(stations[e].hint),
        (Ua = m + oe(4, 9)),
        saveProgress());
    }
    function returnToRoom() {
      er = 0;
      let e = activeStation;
      if (e >= 0) {
        let t = stations[e],
          a = Math.hypot(...t.pos) || 1,
          r = t.pos[0] - (t.pos[0] / a) * 1.2,
          n = t.pos[1] - (t.pos[1] / a) * 1.2;
        (isWalkable(r, n) && ((w.x = r), (w.z = n)),
          (w.angle = Math.atan2(t.pos[0] - w.x, t.pos[1] - w.z)));
      }
      ((activeStation = -1),
        changeScene("room"),
        ut("挑一件想摸的玩具"),
        saveProgress());
    }
    function gr() {
      Z ||
        H ||
        (startAudio(),
        (Ue = true),
        jt(),
        Fe.clear(),
        I(),
        A("settings").classList.remove("hidden"),
        xn(),
        k && xt(Je, 0));
    }
    function vn() {
      ((Ue = false),
        I(),
        A("settings").classList.add("hidden"),
        saveProgress());
    }
    function xn() {
      let e = [
        ["material", "材质声"],
        ["purr", "呼噜声"],
        ["voice", "猫咪叫声"],
        ["music", "轻音乐"],
        ["ambience", "环境声"],
      ];
      ((A("sliders").innerHTML = e
        .map(
          ([t, a]) =>
            `<label class="sl"><span>${a}<b id="v-${t}">${Math.round(rt[t] * 100)}%</b></span><input aria-label="${a}" data-key="${t}" type="range" min="0" max="100" value="${Math.round(rt[t] * 100)}"></label>`,
        )
        .join("")),
        A("sliders")
          .querySelectorAll("input")
          .forEach(
            (t) =>
              (t.oninput = () => {
                let a = t.dataset.key;
                ((rt[a] = t.value / 100),
                  (A("v-" + a).textContent = t.value + "%"),
                  Ut(true),
                  saveProgress());
              }),
          ),
        (A("mute").textContent = rt.mute ? "打开声音" : "全部静音"),
        A("mute").classList.toggle("muted", rt.mute));
    }
    A("tryPaper").onclick = () => {
      if (O === "room" && !Ue) enterToy(0);
    };
    A("tryBubbles").onclick = () => {
      if (O === "room" && !Ue) enterToy(7);
    };
    ((A("start").onclick = Ko),
      (A("homeSound").onclick = gr),
      (A("closeSettings").onclick = vn),
      (A("mute").onclick = () => {
        ((rt.mute = !rt.mute), xn(), Ut(true), saveProgress());
      }),
      (A("testCat").onclick = () => {
        (startAudio(), za(true));
      }),
      (A("testPurr").onclick = () => {
        Te <= m && sn(true);
      }));
    function Ja(e) {
      let t = P.getBoundingClientRect();
      return [e.clientX - t.left, e.clientY - t.top];
    }
    function wn(e, t) {
      let a = -1,
        r = 1e9;
      for (let n = 0; n < 9; n++) {
        let o = stations[n],
          s = ba([
            o.pos[0],
            o.kind === "plastic" ? 1.02 : o.kind === "rope" ? 0.85 : 0.55,
            o.pos[1],
          ]),
          i = ba([o.pos[0], 0.1, o.pos[1]]),
          c = Math.max(23, P.clientWidth * 0.068),
          h = B(t, Math.min(s[1], i[1]) - 14, Math.max(s[1], i[1]) + 12) - t,
          d = Math.hypot(e - s[0], h);
        d < c && d < r && ((a = n), (r = d));
      }
      return a;
    }
    const pressPointer = (e) => {
      if (Z || H || Ue || O === "home" || M !== O || K || e.button !== 0)
        return;
      startAudio();
      let [t, a] = Ja(e);
      if (O === "room") {
        let r = wn(t, a);
        if (r >= 0) {
          walkToToy(r);
          return;
        }
        let n = ma(Cr(t, a), 0.08);
        n && ((w.target = -1), (w.path = findWalkingPath(n[0], n[2])), ut(""));
        return;
      }
      if (O === "scratch") {
        try {
          P.setPointerCapture(e.pointerId);
        } catch {}
        ((K = {
          id: e.pointerId,
          x: t,
          y: a,
          prevX: t,
          prevY: a,
          lastMove: m,
          initial: true,
        }),
          (pr = e.timeStamp),
          (hr = m),
          (Wt = 0),
          (K.queued = e.pointerType === "touch"),
          K.queued || _r(t, a));
      }
    };
    function _r(e, t) {
      (sampleStroke(e, t, 0, true),
        ae.contact &&
          (ut(""), playMaterialSound(stations[activeStation].kind)));
    }
    const movePointer = (e) => {
      if (Z || H || Ue || M !== O) return;
      let [t, a] = Ja(e);
      if (O === "room") {
        ((ta = wn(t, a)), (P.style.cursor = ta >= 0 ? "pointer" : "default"));
        return;
      }
      if (!K || K.id !== e.pointerId || O !== "scratch") return;
      let r = t - K.x,
        n = a - K.y,
        o = Math.hypot(r, n),
        s = 400 / P.clientWidth;
      if (o > (K.queued ? 3 : 0.1)) {
        K.queued && ((K.queued = false), _r(K.x, K.y));
        let i = Math.min(80, Math.max(1, Math.ceil((o * s) / 5)));
        const c = B(e.timeStamp - pr, 8, 150);
        ((pr = e.timeStamp),
          (hr = m),
          (Wt += (B(((o * s) / c) * 0.86, 0, 1) - Wt) * 0.58));
        let h = K.x,
          d = K.y;
        for (let l = 1; l <= i; l++)
          sampleStroke(h + (r * l) / i, d + (n * l) / i, (o * s) / i, false);
        ((K.x = t), (K.y = a), (K.lastMove = m), (K.initial = false));
      }
    };
    function jt(e) {
      if (!e || !K || K.id === e.pointerId) atelier.release();
      if ((e || pinchZoom.clear(), !K || (e && K.id !== e.pointerId))) return;
      Ht.end(!e || e.type !== "pointerup");
      const t = K.id;
      ((K = null), (ae.contact = false), (ae.lastPoint = null));
      try {
        P.hasPointerCapture(t) && P.releasePointerCapture(t);
      } catch {}
      k && xt(Je, 0, 0.05);
    }
    q("blur", () => {
      (jt(), Fe.clear());
    });
    let Fe = new Set();
    (q("keydown", (e) => {
      var a, r;
      if (Z || H || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") {
        if (Ue) vn();
        else if (O === "scratch") returnToRoom();
        else if (O === "room") _n();
        else return;
        e.preventDefault();
        return;
      }
      if (
        Ue ||
        O !== "room" ||
        M !== O ||
        ((r = (a = e.target) == null ? void 0 : a.closest) != null &&
          r.call(a, "input, button, textarea, select, [contenteditable]"))
      )
        return;
      const t = e.key.toLowerCase();
      if (t === "enter") {
        let n = Aa();
        n >= 0 && (e.preventDefault(), enterToy(n));
        return;
      }
      [
        "arrowup",
        "arrowdown",
        "arrowleft",
        "arrowright",
        "w",
        "a",
        "s",
        "d",
      ].includes(t) && (e.preventDefault(), Fe.add(t));
    }),
      q("keyup", (e) => Fe.delete(e.key.toLowerCase())));
    function Xo(e) {
      if (O !== "room" || Ue) return false;
      let t =
          (Fe.has("arrowright") || Fe.has("d") ? 1 : 0) -
          (Fe.has("arrowleft") || Fe.has("a") ? 1 : 0),
        a =
          (Fe.has("arrowdown") || Fe.has("s") ? 1 : 0) -
          (Fe.has("arrowup") || Fe.has("w") ? 1 : 0);
      if (!t && !a) return false;
      ((w.path = []), (w.target = -1));
      let r = C([t, 0, a]),
        n = w.x + r[0] * 3.3 * e,
        o = w.z + r[2] * 3.3 * e;
      (isWalkable(n, w.z) && (w.x = n), isWalkable(w.x, o) && (w.z = o));
      let s = Math.atan2(t, a),
        i = Math.atan2(Math.sin(s - w.angle), Math.cos(s - w.angle));
      return ((w.angle += B(i, -e * 10, e * 10)), true);
    }
    let kn = -2,
      Qa = "",
      Mn = -2;
    function updateRoomLabels() {
      let e = A("labels");
      if (O !== "room") {
        Qa !== "" && ((e.innerHTML = ""), (Qa = ""));
        return;
      }
      let t = w.target >= 0 ? w.target : ta >= 0 ? ta : Aa();
      if (
        ((t !== kn || Qa !== "room") &&
          ((e.innerHTML =
            t >= 0
              ? `<div class="stationlabel">${stations[t].name}</div>`
              : ""),
          (kn = t),
          (Qa = "room")),
        t >= 0 && e.firstChild)
      ) {
        let r = stations[t],
          n = ba([
            r.pos[0],
            r.kind === "plastic" ? 1.44 : r.kind === "rope" ? 1.15 : 0.92,
            r.pos[1],
          ]);
        ((e.firstChild.style.left =
          B(
            n[0],
            e.firstChild.offsetWidth * 0.5 + 8,
            P.clientWidth - e.firstChild.offsetWidth * 0.5 - 8,
          ) + "px"),
          (e.firstChild.style.top =
            B(n[1], P.clientHeight * 0.165, P.clientHeight * 0.83) + "px"));
      }
      let a = Aa();
      a !== Mn && !w.path.length && ((Mn = a), updateActions());
    }
    function resizeStage() {
      let e = P.getBoundingClientRect(),
        t = N
          ? 1
          : Math.min(
              window.devicePixelRatio || 1,
              1.65,
              Math.sqrt(76e4 / Math.max(1, e.width * e.height)),
            ),
        a = Math.round(e.width * t),
        r = Math.round(e.height * t);
      return a !== P.width || r !== P.height
        ? ((P.width = a), (P.height = r), j.viewport(0, 0, a, r), true)
        : false;
    }
    const pinchZoom = Wn();
    let Tn = -1,
      er = 0,
      zn = [0, 0.65, 0];
    function updateCamera() {
      if (O === "room") {
        const e = er,
          t = ee([0, 0.65, 0], zn, e);
        lt = {
          eye: b(t, [4.1, 11.45, 15]),
          at: t,
          size:
            W(5.85, 3.7, e) *
            Math.max(1, (0.98 * P.clientHeight) / P.clientWidth),
        };
      } else
        O === "scratch"
          ? ((lt = closeupCamera(
              stations[activeStation].kind,
              m - Tn,
              pinchZoom.value,
            )),
            (lt.size *= Math.max(
              0.88,
              (0.59 * P.clientHeight) / P.clientWidth,
            )),
            (De = [
              [1, 0, 0],
              [0, 0.915, -0.402],
              [0, 0.402, 0.915],
            ]))
          : (lt = { eye: [0.3, 3.35, 8.7], at: [0, 2.16, 0.12], size: 3.11 });
    }
    function ts(e) {
      if (O === "scratch") pinchZoom.tick(e);
      else if (O === "room") {
        const t = stations[w.target];
        let a = 0;
        (t &&
          ((zn = [t.pos[0], 0.65, t.pos[1]]),
          (a =
            0.76 *
            (1 -
              B(
                (Math.hypot(w.x - t.pos[0], w.z - t.pos[1]) - 1.1) / 3.5,
                0,
                1,
              )))),
          (er += (a - er) * (1 - Math.exp(-e * 7))));
      }
    }
    function tr() {
      return !Z && !H && !Ue && O === "scratch" && M === O;
    }
    function as() {
      (Ht.end(true),
        (K = null),
        (ae.contact = false),
        (ae.lastPoint = null),
        (Wt = 0),
        k && xt(Je, 0, 0.07));
    }
    function rs(e) {
      if (e.pointerType === "touch" && tr()) {
        const [t, a] = Ja(e);
        try {
          P.setPointerCapture(e.pointerId);
        } catch {}
        if (pinchZoom.add(e.pointerId, t, a)) {
          as();
          return;
        }
      }
      pressPointer(e);
    }
    function ns(e) {
      if (e.pointerType === "touch" && tr()) {
        const [t, a] = Ja(e);
        if (pinchZoom.move(e.pointerId, t, a)) return;
      }
      movePointer(e);
    }
    function os(e) {
      (e.pointerType === "touch" && pinchZoom.remove(e.pointerId)) ||
        (e.type === "pointerup" &&
          (K == null ? void 0 : K.id) === e.pointerId &&
          K.queued &&
          tr() &&
          ((K.queued = false), _r(K.x, K.y)),
        jt(e));
    }
    function ss(e) {
      tr() &&
        (e.cancelable && e.preventDefault(),
        pinchZoom.wheel(
          e.deltaY *
            (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? P.clientHeight : 1),
        ));
    }
    const An = Lr(() => {
      ((ie = -7),
        Bt([0, 0.006, 0], [8, 0.037, 8], ze),
        (ie = -6),
        Bt([0, 1.95, -5.68], [7.5, 2.34, 0.12], "#ede3fb"),
        (ie = -5),
        te([0, 0.36, -5.49], [7.4, 0.36, 0.06], "#d0f3e5", 0.25),
        te([0, 0.76, -5.44], [7.4, 0.044, 0.089], ze, 0.4),
        Ir(-1.38, 2.01, -5.43, 1.17),
        te([2.83, 1.05, -5.31], [1.06, 0.061, 0.24], ze, 0.4));
      for (let e = 0; e < 3; e++)
        E(
          [2.17 + e * 0.61, 1.32, -5.28],
          [0.229, 0.229, 0.214],
          [Ct, Rt, $e][e],
          0.81,
          D,
          18,
        );
      ((ie = 0), jr(0, 0.06, 2.52, 2.2, "#eed9ef"), (ie = 0));
    });
    function is() {
      An();
    }
    const Sn = [
      [-1.55, 1.07, 0.98, 0.305, aa],
      [1.48, 1.58, 0.1, 0.295, $e],
      [-1.32, 2.66, -0.8, 0.161, Ct],
      [1.34, 2.97, -1.08, 0.16, Rt],
      [1.65, 0.64, 1.03, 0.175, Ct],
      [-1.52, 0.48, 1.2, 0.18, $e],
    ];
    function yr(e, t, a, r, n, o) {
      const s = [
        [Math.cos(n), Math.sin(n), 0],
        [-Math.sin(n), Math.cos(n), 0],
        [0, 0, 1],
      ];
      (E([e, t, a], [r * 0.21, r, 0.026], o, 0.42, s),
        E([e, t, a], [r, r * 0.21, 0.026], o, 0.42, s));
    }
    function Pn(e, t, a, r) {
      (E(
        [e - r * 0.34, t + r * 0.13, a],
        [r * 0.53, r * 0.46, r * 0.31],
        $e,
        0.61,
        D,
        18,
      ),
        E(
          [e + r * 0.34, t + r * 0.13, a],
          [r * 0.53, r * 0.46, r * 0.31],
          $e,
          0.61,
          D,
          18,
        ),
        E(
          [e, t - r * 0.13, a],
          [r * 0.55, r * 0.59, r * 0.31],
          $e,
          0.61,
          D,
          18,
        ));
    }
    function cs() {
      (An(),
        (ie = -0.8),
        Pt([0, 0.17, 0.08], [1.38, 0.17, 1.33], ra, 0.41),
        Pt([0, 0.355, 0.08], [1.29, 0.038, 1.25], ze, 0.57),
        (ie = 0),
        yo([0, 0.38, 0.07], 2.06, 0.035, m, false, true));
      for (let e = 0; e < Sn.length; e++) {
        const [t, a, r, n, o] = Sn[e];
        E(
          [t, a + Math.sin(m * 1.55 + e) * 0.082, r],
          [n, n, n],
          o,
          0.93,
          D,
          18,
        );
      }
      for (let e = 0; e < 5; e++) {
        const t = e % 2 ? 1 : -1,
          a = t * (1.2 + e * 0.08),
          r = 1.9 + (e % 3) * 0.44 + Math.sin(m * 1.8 + e) * 0.06;
        yr(
          a,
          r,
          0.49 + e * 0.021,
          0.084 + 0.032 * Math.sin(m * 2 + e),
          e * 0.5,
          e % 2 ? "#fff9f0" : "#fff0a5",
        );
      }
      (Pn(-1.33, 2.43, 0.57, 0.105), Pn(1.38, 2.12, 0.39, 0.112));
    }
    let vr = -99;
    function renderScene(e, t) {
      if (O === "home" && f.dataset.cover === "storybook") {
        ((M = O), I());
        return;
      }
      const a = resizeStage();
      if (!P.isConnected || P.width < 2 || P.height < 2) {
        ((M = ""), I());
        return;
      }
      if (O === "scratch" && atelier.supports(stations[activeStation].kind)) {
        const material = materialStates[activeStation];
        if (
          material.damage >=
          (stations[activeStation].kind === "bubble" ? 1 : 0.77)
        ) {
          if (!Number.isFinite(material.finishedAt)) material.finishedAt = m;
          if (m - material.finishedAt >= 0.75) renewMaterial(activeStation);
        }
        atelier.draw(materialStates[activeStation], pinchZoom.value);
        M = O;
        I();
        return;
      }
      if (!(N && !a && M === O && m - vr < 0.085)) {
        if (
          ((vr = m),
          j.clearColor(0.969, 0.921, 0.829, 1),
          j.clear(j.COLOR_BUFFER_BIT | j.DEPTH_BUFFER_BIT),
          (lr = null),
          updateCamera(),
          oo(),
          O === "home")
        )
          cs();
        else if (O === "room") {
          if ((po(), Ao(), mo(t), w.target >= 0)) {
            let r = stations[w.target];
            Pt(
              [r.pos[0], 0.076, r.pos[1]],
              [0.84, 0.012, 0.7],
              "#f4d29a",
              0,
              D,
              0,
            );
          }
        } else
          O === "scratch" &&
            (is(),
            drawToyModel(activeStation, true),
            Po(e),
            qo(),
            drawThreeDPaws());
        (N ? io() : (M !== O || a) && Sa(j, "first draw or resize"),
          updateRoomLabels(),
          (M = O),
          I());
      }
    }
    function ds(e) {
      let t = Ea ? Math.min(0.25, (e - Ea) / 1e3) : 0.016,
        a = Math.min(0.065, t);
      ((Ea = e), (m += t));
      let r = false;
      if (
        (O === "room" && !Ue && (r = Xo(a) || $o(a)),
        O === "scratch" && activeStation >= 0 && !Ue)
      ) {
        let n = stations[activeStation].kind,
          o = materialStates[activeStation];
        if (n === "slime")
          for (let s = 0; s < 80; s++)
            o.cells[s] = Math.max(0, o.cells[s] - a * 0.38);
        if (K && !K.queued) {
          let s = m - K.lastMove < 0.16 ? 1 : 0;
          if (o.regen <= m && !ae.contact) {
            let i = pickMaterialPoint(K.x, K.y);
            i &&
              ((ae.contact = true),
              (ae.target = i.p),
              (ae.normal = i.n),
              (ae.lastPoint = i.p.slice()));
          }
          k && (ae.contact && s ? No(n, 2.4) : xt(Je, 0, 0.07));
        } else k && xt(Je, 0, 0.07);
      }
      if (k) {
        Io();
        const n = O === "scratch" && !Ue && !!K && ae.contact && m - hr < 0.34;
        (n || (Wt *= Math.exp(-a * 4)),
          nt &&
            (sa = nt.tick(a, {
              total: at,
              mode: O,
              active: n,
              speed: Wt,
              bliss: Te > m,
            })),
          m >= Ua &&
            O !== "home" &&
            !Ue &&
            (Te <= m &&
              (O === "room" || m - bn < 6) &&
              Math.random() < 0.37 + sa * 0.85 &&
              za(),
            (Ua = m + (O === "room" ? oe(12, 23) : oe(7, 15)))),
          Ut());
      }
      (Te > 0 && m >= Te && ((Te = 0), La > 0 ? (La--, hn()) : $t()),
        m - un > 3 && ((un = m), saveProgress()),
        ts(a),
        Ee(a, r));
    }
    return (
      q("beforeunload", saveProgress),
      q("pagehide", saveProgress),
      (f.dataset.scene = O),
      $t(),
      ut(""),
      Y(),
      ke(),
      {
        setPaused(e) {
          y ||
            e === Z ||
            ((Z = e),
            e
              ? ($(),
                (Ea = 0),
                jt(),
                Fe.clear(),
                (ta = -1),
                saveProgress(),
                k && k.suspend().catch(() => {}))
              : H || ((M = ""), k && k.resume().catch(() => {}), ke()),
            I());
        },
        setKittenArt: ho,
        dispose() {
          if (!y) {
            ((y = true),
              saveProgress(),
              $(),
              z.abort(),
              jt(),
              R == null || R.abort(),
              Fe.clear(),
              Le == null || Le.release(true));
            for (const e of p) window.clearTimeout(e);
            (p.clear(),
              nt == null || nt.dispose(),
              k && k.close().catch(() => {}));
          }
        },
      }
    );
  }
  window.startCottage = startCottage;
})();
