import { $ as $e, An as j, B as Ye, C as pe, D as Ze, I as He, K as Qe, L as Xe, M as Re, N as Je, S as me, St as et, Tn as tt, U as ot, Z as ne, a as at, et as ue, hn as nt, ht as st, in as rt, it as qe, j as lt, jn as ie, kn as De, o as it, ot as ct, p as ee, pn as Ge, u as ft, xt as ye, y as dt, z as ut } from "./three.core-Cu-uvPdq.js";
import { a as Ie, i as We, n as Ee, t as Q } from "./lightfield-Ci2WEv4r.js";
import { n as Ve, t as vt } from "./sway-DadWnMwh.js";
var ge = [
  "autumn",
  "blush",
  "golden",
  "silver",
  "rainbow",
  "sunset"
], le = (o, t) => new ee(o).multiplyScalar(t), Ft = {
  autumn: {
    id: "autumn",
    label: "Autumn",
    mood: "Rust, embers and one last warm walk",
    swatch: [
      "#b8661c",
      "#74241a",
      "#cfa85c"
    ],
    tint: le("#c0703a", 0.5)
  },
  blush: {
    id: "blush",
    label: "Blush",
    mood: "Dusty pink, like cheeks in the cold",
    swatch: [
      "#b67c80",
      "#e8d0c0",
      "#8a5058"
    ],
    tint: le("#d8a0a0", 0.5)
  },
  golden: {
    id: "golden",
    label: "Golden",
    mood: "Old brass and honey by the fire",
    swatch: [
      "#9c742a",
      "#d9b56c",
      "#5a3f14"
    ],
    tint: le("#d0a050", 0.5)
  },
  silver: {
    id: "silver",
    label: "Silver",
    mood: "Frost on the needles, very quiet",
    swatch: [
      "#46685a",
      "#cddcdc",
      "#24382c"
    ],
    tint: le("#90b0c0", 0.5)
  },
  rainbow: {
    id: "rainbow",
    label: "Rainbow",
    mood: "Every colour, half asleep",
    swatch: [
      "#a86274",
      "#6d9a78",
      "#6f78ac"
    ],
    tint: le("#b0a0b0", 0.5)
  },
  sunset: {
    id: "sunset",
    label: "Sunset",
    mood: "Violet below, the last orange on top",
    swatch: [
      "#5a3d86",
      "#c65c6c",
      "#e09040"
    ],
    tint: le("#d08070", 0.5)
  }
}, Oe = {
  autumn: {
    deep: [
      "#33290f",
      "#2c2a14",
      "#38220f",
      "#30200f"
    ],
    mid: [
      "#dca030",
      "#c86a20",
      "#8a3020",
      "#dcae4c",
      "#b4642a",
      "#8a6a44",
      "#d8841f",
      "#9c4224"
    ],
    tip: [
      "#f2bc58",
      "#e69440",
      "#b85030",
      "#ecc87c",
      "#d6844a",
      "#c0a478",
      "#f0a840",
      "#cc6a3c"
    ],
    flow: [
      0.1,
      0,
      0.95,
      0.6
    ],
    under: "#c89c68",
    wood: "#4a3222",
    dead: "#7a5832",
    sheenCol: "#ffd0a0",
    len: 0.98,
    curl: 1.5,
    spread: 1.04,
    width: 1,
    tipAmount: 0.6,
    frost: 0,
    sparkle: 0,
    sheen: 0.6,
    deadShare: 0.11,
    bare: 0.085,
    amb: "#fff0d8",
    ambient: 0.66,
    pale: 0.55,
    old: 0.8
  },
  blush: {
    deep: [
      "#3a2c28",
      "#40302c",
      "#342c26"
    ],
    mid: [
      "#cf8490",
      "#dc98a0",
      "#c47684",
      "#d68e92"
    ],
    tip: [
      "#f2d8cc",
      "#f6e0d2",
      "#eec8c4",
      "#f4dccc"
    ],
    flow: [
      0.2,
      0,
      0.5,
      0.5
    ],
    under: "#ecc8c4",
    wood: "#5a4238",
    dead: "#a47c68",
    sheenCol: "#ffe8e0",
    len: 0.94,
    curl: 0.7,
    spread: 0.96,
    width: 1.02,
    tipAmount: 0.85,
    frost: 0,
    sparkle: 0.06,
    sheen: 0.75,
    deadShare: 0.015,
    bare: 0,
    amb: "#fff0f2",
    ambient: 0.95,
    pale: 0.8,
    old: 0.6
  },
  golden: {
    deep: [
      "#3a300f",
      "#423410",
      "#34300f"
    ],
    mid: [
      "#d69a30",
      "#e2aa42",
      "#c28424",
      "#d8a23a"
    ],
    tip: [
      "#f6d28a",
      "#fadb9e",
      "#eec472",
      "#f4d08e"
    ],
    flow: [
      0.18,
      0,
      0.5,
      0.5
    ],
    under: "#e2c88c",
    wood: "#46341f",
    dead: "#7a5a28",
    sheenCol: "#ffe2a6",
    len: 1,
    curl: 1,
    spread: 1,
    width: 1,
    tipAmount: 0.75,
    frost: 0,
    sparkle: 1,
    sheen: 1.3,
    deadShare: 0.02,
    bare: 0,
    amb: "#ffecd2",
    ambient: 0.9,
    pale: 0.55,
    old: 0.6
  },
  silver: {
    deep: [
      "#16241a",
      "#1a2a1e",
      "#142218"
    ],
    mid: [
      "#4e7860",
      "#5a8470",
      "#466c54",
      "#527e78"
    ],
    tip: [
      "#a2c0b4",
      "#b2cac0",
      "#94b6a8",
      "#aec8c2"
    ],
    flow: [
      0.15,
      0,
      0.45,
      0.6
    ],
    under: "#a8c4bc",
    wood: "#4c4238",
    dead: "#6a6250",
    sheenCol: "#dcf0f0",
    len: 0.92,
    curl: 1.6,
    spread: 0.96,
    width: 1.04,
    tipAmount: 0.7,
    frost: 1,
    sparkle: 0.35,
    sheen: 0.85,
    deadShare: 0.015,
    bare: 0,
    amb: "#fffbdc",
    ambient: 0.78,
    pale: 0.75,
    old: 0.8
  },
  rainbow: {
    deep: [
      "#30281f",
      "#322e1c",
      "#22301f",
      "#1f2e24",
      "#24302a",
      "#262c30",
      "#2e2830"
    ],
    mid: [
      "#d47088",
      "#dc9058",
      "#d0b850",
      "#6cb468",
      "#4cacb0",
      "#6c80d0",
      "#ac74c8"
    ],
    tip: [
      "#f4b8c4",
      "#f8ccaa",
      "#f0e2a4",
      "#bce4b4",
      "#acdee0",
      "#bcc6f4",
      "#e0bcee"
    ],
    flow: [
      0.9,
      1,
      0.06,
      0.08
    ],
    cyclic: !0,
    under: "#d8d4d4",
    wood: "#4c4038",
    dead: "#8a7460",
    sheenCol: "#fff0f4",
    len: 0.97,
    curl: 0.9,
    spread: 1,
    width: 1,
    tipAmount: 0.55,
    frost: 0,
    sparkle: 0.12,
    sheen: 0.7,
    deadShare: 0.01,
    bare: 0,
    amb: "#f6f2ff",
    ambient: 0.95,
    pale: 0.85,
    old: 0.6
  },
  sunset: {
    deep: [
      "#221f30",
      "#2a2030",
      "#33222a",
      "#38261c",
      "#3c2c12"
    ],
    mid: [
      "#6c3fa8",
      "#a04a9c",
      "#d85c7c",
      "#ea7c50",
      "#f29a28"
    ],
    tip: [
      "#a684d8",
      "#d08ccc",
      "#f4a0ac",
      "#f8b488",
      "#fccc6c"
    ],
    flow: [
      1,
      0,
      0.09,
      0.1
    ],
    under: "#d8b0b0",
    wood: "#48342c",
    dead: "#8a5a40",
    sheenCol: "#ffd8c0",
    len: 1.02,
    curl: 0.8,
    spread: 1.03,
    width: 1,
    tipAmount: 0.5,
    frost: 0,
    sparkle: 0.05,
    sheen: 0.75,
    deadShare: 0.01,
    bare: 0,
    amb: "#fff2f0",
    ambient: 0.95,
    pale: 0.8,
    old: 0.6
  }
}, de = 64;
function ht() {
  const o = ge.length * 3, t = new Uint16Array(de * o * 4), i = new ee(), n = new ee();
  ge.forEach((c, M) => {
    const B = Oe[c];
    [
      B.deep,
      B.mid,
      B.tip
    ].forEach((q, k) => {
      for (let z = 0; z < de; z++) {
        const S = q.length, H = B.cyclic ? z / de * S : z / 63 * (S - 1), N = Math.floor(H), D = H - N, A = D * D * (3 - 2 * D);
        i.set(q[N % S]).lerp(n.set(q[(N + 1) % S]), A);
        const h = ((M * 3 + k) * de + z) * 4;
        t[h] = pe.toHalfFloat(i.r), t[h + 1] = pe.toHalfFloat(i.g), t[h + 2] = pe.toHalfFloat(i.b), t[h + 3] = pe.toHalfFloat(1);
      }
    });
  });
  const w = new me(t, de, o, ye, Xe);
  return w.minFilter = w.magFilter = Qe, w.wrapS = rt, w.needsUpdate = !0, w;
}
function xe(o) {
  const t = Oe[o], i = (n, w) => {
    const c = new ee(n);
    return new ie(c.r, c.g, c.b, w);
  };
  return [
    new ie(...t.flow),
    new ie(t.len, t.curl, t.spread, t.width),
    new ie(t.tipAmount, t.frost, t.sparkle, t.sheen),
    new ie(t.deadShare, t.bare, ge.indexOf(o), t.cyclic ? 1 : 0),
    i(t.under, t.pale),
    i(t.wood, t.old),
    i(t.dead, 0),
    i(t.sheenCol, 0),
    i(t.amb, t.ambient)
  ];
}
var _e = `
#ifndef SKIN
#define SKIN
uniform vec4 uSkA[9], uSkB[9];   // current and previous
uniform float uSkFront;          // the change runs up the tree as a spiral; 9 = done
uniform sampler2D uPal;
float skHash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
float skNoise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float n = dot(i, vec3(1.0, 57.0, 113.0));
  return mix(mix(mix(skHash(n), skHash(n + 1.0), f.x), mix(skHash(n + 57.0), skHash(n + 58.0), f.x), f.y),
             mix(mix(skHash(n + 113.0), skHash(n + 114.0), f.x), mix(skHash(n + 170.0), skHash(n + 171.0), f.x), f.y), f.z);
}
/** x: 0 old skin, 1 new skin. y: glow and ruffle in the passing front */
vec2 skWave(vec3 p) {
  if (uSkFront > 8.0) return vec2(1.0, 0.0);
  float a = atan(p.z, p.x) / 6.28318 + 0.5;
  float h = (p.y - 0.25) / 1.85 + 0.20 * a + 0.03 * sin(p.y * 23.0 + a * 40.0);
  float d = uSkFront - h;
  return vec2(smoothstep(-0.02, 0.07, d), exp(-pow((d - 0.03) * 9.0, 2.0)));
}
float skCoord(vec4 flow, float cyc, vec3 p, float rnd, float n) {
  float y = clamp((p.y - 0.33) / 1.62, 0.0, 1.0);
  float a = atan(p.z, p.x) / 6.28318;
  float g = cyc > 0.5 ? y * flow.x + a * flow.y : mix(0.5, y, flow.x);
  g += (rnd - 0.5) * flow.z + n * flow.w;
  return cyc > 0.5 ? g : clamp(g, 0.01, 0.99);
}
/** needle colour: depth 0 inside..1 outside, fresh 0..1 toward the growing tip */
vec3 skNeedle(vec4 flow, vec4 who, float tipAmt, vec3 p, float rnd, float n, float depth, float fresh) {
  float g = skCoord(flow, who.w, p, rnd, n), row = who.z * 3.0;
  vec3 de = textureLod(uPal, vec2(g, (row + 0.5) / 18.0), 0.0).rgb;
  vec3 mi = textureLod(uPal, vec2(g, (row + 1.5) / 18.0), 0.0).rgb;
  vec3 ti = textureLod(uPal, vec2(g, (row + 2.5) / 18.0), 0.0).rgb;
  return mix(mix(de, mi, depth), ti, fresh * tipAmt);
}
#endif
`;
function ke(o) {
  return () => {
    o |= 0, o = o + 1831565813 | 0;
    let t = Math.imul(o ^ o >>> 15, 1 | o);
    return t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var te = (o) => {
  const t = Math.hypot(...o) || 1;
  return [
    o[0] / t,
    o[1] / t,
    o[2] / t
  ];
}, we = (o, t) => [
  o[1] * t[2] - o[2] * t[1],
  o[2] * t[0] - o[0] * t[2],
  o[0] * t[1] - o[1] * t[0]
], Ke = (o, t) => o[0] * t[0] + o[1] * t[1] + o[2] * t[2];
function pt(o, t) {
  const i = ke(900 + o * 77), n = [], w = o === 2 || o === 3, c = () => i() + i() + i() - 1.5;
  for (let M = 0; M < t; M++) {
    const B = 0.01 + 0.97 * ((M * 0.61803399 + 0.13) % 1) + c() * 0.01, q = M % 2 ? 1 : -1, k = i(), z = q * (k < 0.56 ? 78 + c() * 20 : k < 0.88 ? 38 + c() * 24 : 116 + c() * 16) * (Math.PI / 180), S = w ? ne.smoothstep(B, 0.72, 1) : 0, H = (ne.lerp(61, 33, S) + c() * 19) * (Math.PI / 180), N = [
      Math.sin(z),
      0,
      Math.cos(z)
    ], D = te([
      N[0],
      0,
      N[2] + 0.26
    ]), A = te([
      D[0] * Math.sin(H),
      Math.cos(H),
      D[2] * Math.sin(H)
    ]);
    let h = 0.0245 * (1 + c() * 0.34) * (Math.abs(z) < 0.9 ? 0.8 : 1);
    w && (h *= 1 - 0.36 * S), o === 4 && (h *= 0.88);
    const F = te([
      N[0] * 0.25,
      0.1,
      1
    ]), l = Ke(F, A), g = c() * 0.45;
    let r = te([
      F[0] - A[0] * l,
      F[1] - A[1] * l,
      F[2] - A[2] * l
    ]);
    const u = we(A, r), f = i() < 0.05 ? 1.4 : 1;
    r = te([
      r[0] + u[0] * g * f,
      r[1] + u[1] * g * f,
      r[2] + u[2] * g * f
    ]), n.push({
      t: B,
      rad: N,
      dir: A,
      L: h,
      w: 7e-4 * (1 + c() * 0.12),
      bend: [
        c() * 0.14,
        0.12 + c() * 0.1,
        0.23 + c() * 0.18
      ],
      face: r,
      rnd: i()
    });
  }
  return n;
}
function mt(o, t, i, n, w) {
  const c = [], M = [], B = [], q = [], k = [], z = [], S = (l, g, r, u, f) => (c.push(...l), M.push(...g), B.push(...r), q.push(...u), k.push(...f), c.length / 4 - 1), H = i === 3 ? [
    [0, 0.55],
    [0.15, 1],
    [0.62, 1],
    [0.9, 0.82],
    [1, 0.22]
  ] : i === 2 ? [
    [0, 0.62],
    [0.66, 1.05],
    [1, 0.34]
  ] : [[0, 0.95], [1, 0.56]];
  for (const l of pt(o, t)) {
    let g = null;
    for (const [r, u] of H) {
      const f = [
        0,
        1,
        2
      ].map((d) => l.dir[d] * l.L * r + l.bend[d] * l.L * r * r), b = te([
        0,
        1,
        2
      ].map((d) => l.dir[d] + 2 * l.bend[d] * r)), U = Ke(l.face, b), x = te([
        0,
        1,
        2
      ].map((d) => l.face[d] - b[d] * U)), O = we(b, x), v = l.w * u * n, G = [
        O[0] * v,
        O[1] * v,
        O[2] * v
      ], W = [
        l.t,
        l.rad[0],
        l.rad[2],
        0
      ], T = w ? [
        S(W, f, [
          -G[0],
          -G[1],
          -G[2]
        ], x, [
          -1,
          r,
          l.rnd
        ]),
        S(W, [
          f[0] - x[0] * 2e-4,
          f[1] - x[1] * 2e-4,
          f[2] - x[2] * 2e-4
        ], [
          0,
          0,
          0
        ], x, [
          0,
          r,
          l.rnd
        ]),
        S(W, f, G, x, [
          1,
          r,
          l.rnd
        ])
      ] : [S(W, f, [
        -G[0],
        -G[1],
        -G[2]
      ], x, [
        -1,
        r,
        l.rnd
      ]), S(W, f, G, x, [
        1,
        r,
        l.rnd
      ])];
      if (g) for (let d = 0; d < T.length - 1; d++) z.push(g[d], g[d + 1], T[d], g[d + 1], T[d + 1], T[d]);
      g = T;
    }
  }
  const N = i === 3 ? 11 : i === 2 ? 5 : 3, D = i === 3 ? 6 : 2;
  let A = null;
  for (let l = 0; l < D; l++) {
    const g = l / (D - 1), r = [];
    for (let u = 0; u <= N; u++) {
      const f = u / N * 6.28318, b = Math.sin(f), U = Math.cos(f);
      r.push(S([
        g,
        b,
        U,
        1
      ], [
        0,
        0,
        0
      ], [
        0,
        0,
        0
      ], [
        b,
        0,
        U
      ], [
        u / N * 2 - 1,
        g,
        0.5
      ]));
    }
    if (A) for (let u = 0; u < N; u++) z.push(A[u + 1], A[u], r[u], A[u + 1], r[u], r[u + 1]);
    A = r;
  }
  if (o === 2 || o === 3) {
    const l = ke(40 + o), g = i === 1 ? 1 : o === 2 ? 4 : 3, r = i === 3 ? 8 : i === 2 ? 5 : 3, u = i === 3 ? [
      [0, 0.6],
      [0.2, 0.95],
      [0.42, 1],
      [0.7, 0.74],
      [0.9, 0.36],
      [1, 0.06]
    ] : [
      [0, 0.7],
      [0.45, 1],
      [1, 0.1]
    ];
    for (let f = 0; f < g; f++) {
      const b = f * 2.3 + l(), U = f ? 0.75 + l() * 0.3 : 0.05, x = te([
        Math.sin(b) * Math.sin(U),
        Math.cos(U),
        Math.cos(b) * Math.sin(U)
      ]), O = te(we(x, Math.abs(x[2]) < 0.9 ? [
        0,
        0,
        1
      ] : [
        1,
        0,
        0
      ])), v = we(O, x), G = f ? 34e-4 : 48e-4, W = G * 0.36;
      let T = null;
      for (const [d, X] of u) {
        const Y = [];
        for (let L = 0; L <= r; L++) {
          const R = L / r * 6.28318, _ = [
            0,
            1,
            2
          ].map(($) => O[$] * Math.sin(R) + v[$] * Math.cos(R));
          Y.push(S([
            1,
            0,
            0,
            2
          ], [
            0,
            1,
            2
          ].map(($) => x[$] * G * d + _[$] * W * X), [
            0,
            0,
            0
          ], te([
            _[0] + x[0] * (d - 0.4),
            _[1] + x[1] * (d - 0.4),
            _[2] + x[2] * (d - 0.4)
          ]), [
            L / r * 2 - 1,
            d,
            l()
          ]));
        }
        if (T) for (let L = 0; L < r; L++) z.push(T[L + 1], T[L], Y[L], T[L + 1], Y[L], Y[L + 1]);
        T = Y;
      }
    }
  }
  const h = new Ye(), F = (l, g) => new at(new Float32Array(l), g);
  return h.setAttribute("aRoot", F(c, 4)), h.setAttribute("aOff", F(M, 3)), h.setAttribute("aSide", F(B, 3)), h.setAttribute("aNrm", F(q, 3)), h.setAttribute("aUv", F(k, 3)), h.setAttribute("position", h.getAttribute("aOff")), h.setIndex(z), h.boundingSphere = new nt(new j(0, 1.1, 0), 3), h;
}
var wt = `
precision highp float;
precision highp int;
${Ee}
${Ve}
${_e}
uniform highp usampler2D uTw;
uniform highp sampler2D uBulbs;
uniform float uPx;       // metres per pixel at distance 1
uniform vec3 uFill;      // faint light bounced around the room by the tree itself
uniform float uNeedleGain;
uniform highp sampler2D uBodies; // hanging things: place and radius, then half height
uniform vec4 uClear; // what is being looked at, and how wide the way to it must be
uniform float uClearAmt;
/** 1 = stays, 0 = steps aside: things between the eye and uClear.xyz, each with its own threshold so the edge is loose */
float clearKeep(vec3 p, float h) {
  if (uClearAmt <= 0.0) return 1.0;
  vec3 a = uClear.xyz - cameraPosition; float T = length(a); a /= T;
  vec3 v = p - cameraPosition; float t = dot(v, a), d = length(v - a * t);
  float ins = (1.0 - smoothstep(0.80, 1.25, d / (uClear.w * clamp(t / T, 0.45, 1.0)))) * (1.0 - smoothstep(T - 0.014, T + 0.004, t));
  return smoothstep(0.0, 0.25, h + 0.25 - ins * uClearAmt * 1.25);
}
attribute float aId;
attribute vec4 aRoot;
attribute vec3 aOff, aSide, aNrm, aUv;
varying vec3 vAlb, vUnder, vFront, vBack, vN, vP, vL, vLi, vUv;
varying vec4 vFx; // frost, sparkle, sheen, kind
vec3 qrot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }

float gPale;
vec3 tame(vec3 c) { // red light on a pale tree would only paint it red
  float red = clamp((c.r - max(c.g, c.b)) / max(c.r, 1e-5) * 1.6, 0.0, 1.0);
  return mix(c, dot(c, vec3(0.45, 0.42, 0.13)) * vec3(1.12, 0.98, 0.80), gPale * red);
}
void bulbAt(int i, vec3 p, vec3 n, inout vec3 fr, inout vec3 bk, inout vec3 li, inout vec3 ld) {
  vec4 b = texelFetch(uBulbs, ivec2(i, 0), 0);
  vec3 v = b.xyz - p;
  float d2 = dot(v, v), d = sqrt(d2) + 1e-5;
  float f = 0.00125 / (d2 + 0.00022) * exp(-d2 / 0.0036);
  if (f < 0.004) return;
  vec3 l = v / d, c = texelFetch(uBulbs, ivec2(i, 1), 0).rgb * f;
  if (d < 0.024) c = mix(c, texelFetch(uBulbs, ivec2(i, 2), 0).rgb * f, smoothstep(0.024, 0.009, d) * 0.7 * (1.0 - 0.6 * gPale)); // pure bulb colour only right beside it
  c = tame(c);
  float k = dot(n, l);
  fr += c * max(0.0, (k + 0.35) / 1.35);
  bk += c * max(0.0, (0.35 - k) / 1.35);
  li += c; ld += l * f;
}

void main() {
  ivec2 at = ivec2((int(aId) & 511) * 3, int(aId) >> 9);
  uvec4 A = texelFetch(uTw, at, 0), B = texelFetch(uTw, at + ivec2(1, 0), 0), C = texelFetch(uTw, at + ivec2(2, 0), 0);
  vec3 pos = uintBitsToFloat(A.xyz);
  float branch = float(A.w & 0xffffu), s0 = float(A.w >> 16) / 50000.0;
  vec4 q = normalize(vec4(unpackSnorm2x16(B.x), unpackSnorm2x16(B.y)));
  vec2 sc = unpackUnorm2x16(B.z) * vec2(0.16, 1.6), st = unpackUnorm2x16(B.w) * vec2(0.012, 1.31);
  vec4 look = vec4(float(C.x & 255u), float((C.x >> 8) & 255u), float((C.x >> 16) & 255u), float(C.x >> 24)) / 255.0; // tint, age, open, bare roll
  int b0 = int(C.y & 0xffffu), b1 = int(C.y >> 16);
  float rnd = float(C.z & 0xffffu) / 65535.0;

  float t = aRoot.x, kind = aRoot.w, nr = fract(aUv.z + rnd * 7.31);
  vec2 wv = skWave(pos);
  vec4 shape = mix(uSkB[1], uSkA[1], wv.x), fx = mix(uSkB[2], uSkA[2], wv.x), share = mix(uSkB[3], uSkA[3], wv.x);

  gPale = mix(uSkB[4].w, uSkA[4].w, wv.x);
  vec4 amb = mix(uSkB[8], uSkA[8], wv.x);

  // --- shape
  vec3 off = aOff, side = aSide, nl = aNrm;
  float along = aUv.y;
  if (kind < 0.5) {
    float ruffle = wv.y * sin(uTime * 21.0 + nr * 19.0 + t * 9.0);
    off.xz *= shape.z * (1.0 + ruffle * 0.16);
    off *= shape.x * sc.y * (0.88 + 0.24 * nr);
    off.z += (shape.y - 1.0) * 0.0042 * along * along + ruffle * 0.003 * along;
    side *= shape.w * mix(1.0, sc.y, 0.6);
    if (look.w < share.y) { float keep = step(nr, 0.10); off *= keep; side *= keep; }      // bare russet twigs
    if (skHash(nr * 53.0 + rnd) < 0.03) { off *= 0.0; side *= 0.0; }                        // missing needles
  }
  if (kind > 1.5) off *= rnd < 0.3 ? 0.42 : 0.72 + 0.62 * fract(rnd * 37.0);
  vec3 lp = vec3(aRoot.y, 0.0, aRoot.z) * st.x * (kind < 1.5 && kind > 0.5 ? 1.0 : 0.8) + vec3(0.0, t * sc.x, 0.0) + off;
  lp.x += (rnd - 0.5) * 0.5 * t * (1.0 - t) * sc.x;
  vec3 p = pos + qrot(q, lp), n = normalize(qrot(q, nl)), sd = qrot(q, side);
  vec3 rest = p;
  p += swayOffset(p) + droopOffset(branch, mix(s0, st.y, t));

  if (C.w > 0u && kind < 0.5) { // needles do not grow through what hangs here: they end at its surface
    vec4 b = texelFetch(uBodies, ivec2(int(C.w) - 1, 0), 0); float hh = texelFetch(uBodies, ivec2(int(C.w) - 1, 1), 0).x;
    vec3 e = rest - b.xyz; float k = max(length(e.xz) / b.w, abs(e.y) / hh);
    if (k < 1.0) { vec3 hub = pos + qrot(q, vec3(0.0, t * sc.x, 0.0)); p += hub - rest; rest = hub; sd *= 0.0; }
  }
  if (uClearAmt > 0.0) { // the way to what is looked at: whole needles and thin shoots shrink onto the wood
    vec3 sw = p - rest, hub = pos + qrot(q, vec3(0.0, t * sc.x, 0.0));
    float keep = min(clearKeep(pos + qrot(q, vec3(0.0, sc.x * 0.5, 0.0)) + sw, rnd), min(clearKeep(pos + sw, rnd), clearKeep(pos + qrot(q, vec3(0.0, sc.x, 0.0)) + sw, rnd)));
    p = mix(hub + sw, p, keep); sd *= keep;
  }

  // needles never get thinner than a pixel can hold; what they gain in width they lose in light
  float dist = distance(cameraPosition, p), hw = length(sd), dim = 1.0;
  if (hw > 1e-6) {
    float want = uPx * dist * 0.62, k = clamp(want / hw, 1.0, 3.0);
    sd *= k; dim = pow(k, -0.45);
  }
  p += sd; rest += sd;

  // --- light, evaluated per vertex: a blade is only a few pixels wide
  vec4 vol = lfSample(rest);
  float open = vol.b * vol.b * (3.0 - 2.0 * vol.b);
  float ao = mix(0.03, 1.0, pow(smoothstep(0.07, 0.64, vol.b), 1.9)) * mix(0.22, 1.0, kind < 0.5 ? smoothstep(0.0, 0.7, along) : 0.6);
  vec3 fr = vec3(0.0), bk = vec3(0.0), li = vec3(0.0), ld = vec3(0.0);
  bulbAt(b0, rest, n, fr, bk, li, ld);
  bulbAt(b1, rest, n, fr, bk, li, ld);
  vec3 wide = tame((vol.r * vol.r * castColor(rest, 0.0, vol.r) + vol.g * vol.g * castColor(rest, 1.0, vol.g)) * bulbLevel(rest));
  amb.w *= 1.0 + 1.3 * (1.0 - smoothstep(0.55, 1.10, rest.y)); // the pale rug throws light up into the lower branches
  vec3 outw = normalize(vec3(rest.x, 0.12, rest.z));
  float up = 0.5 + 0.5 * n.y, o = 0.55 + 0.45 * dot(n, outw), o2 = 0.55 - 0.45 * dot(n, outw);
  fr += wide * 0.42 * o + (uAmbient * (0.5 + up) * 5.0 + uFill * (0.7 + 0.6 * up)) * amb.rgb * (amb.w * ao);
  bk += wide * 0.42 * o2 + (uAmbient * (1.5 - up) * 3.4 + uFill * 0.7) * amb.rgb * (amb.w * ao);
  float self = mix(0.38, 1.0, kind < 0.5 ? smoothstep(0.0, 0.55, along) : 0.7);
  vFront = fr * self * dim * uNeedleGain; vBack = bk * self * dim * uNeedleGain;
  vLi = li * dim; vL = ld + outw * 0.02;

  // --- colour
  float spray = skHash(branch * 1.7 + floor(s0 * 4.5) * 5.3 + 0.7);              // shoots of one spray share a colour
  float depth = clamp(smoothstep(0.05, 0.5, look.z) * 0.45 + smoothstep(0.14, 0.52, look.y + (spray - 0.5) * 0.2) * 0.68, 0.0, 1.0);
  depth = smoothstep(0.12, 0.88, depth) * mix(0.72, 1.0, smoothstep(0.0, 0.45, along + step(0.5, kind)));
  float fresh = smoothstep(0.45, 1.0, look.y) * smoothstep(0.35, 1.0, t * 0.55 + along * 0.6) * smoothstep(0.1, 0.5, look.z);
  depth = 1.0 - (1.0 - depth) * mix(uSkB[5].w, uSkA[5].w, wv.x);
  float hue = mix(spray, rnd, 0.22);
  float patchy = skNoise(pos * 4.3 + 7.0) - 0.5;
  vec3 alb = skNeedle(uSkA[0], uSkA[3], uSkA[2].x, rest, hue, patchy, depth, fresh);
  if (wv.x < 1.0) alb = mix(skNeedle(uSkB[0], uSkB[3], uSkB[2].x, rest, hue, patchy, depth, fresh), alb, wv.x);
  vec4 under = mix(uSkB[4], uSkA[4], wv.x), wood = mix(uSkB[5], uSkA[5], wv.x), dead = mix(uSkB[6], uSkA[6], wv.x);
  alb *= (0.74 + 0.34 * nr + 0.2 * (look.x - 0.5)) * (0.82 + 0.38 * fract(spray * 17.0));
  alb = mix(alb, vec3(dot(alb, vec3(0.35, 0.5, 0.15))), 0.18 * skHash(nr * 11.0 + 3.0));
  float dd = skHash(nr * 71.0 + rnd * 5.0);
  if (dd < share.x * (1.6 - look.z)) alb = dead.rgb * (0.7 + 0.6 * nr);
  if (kind > 0.5) alb = kind < 1.5 ? wood.rgb * mix(vec3(3.3, 3.1, 2.3), vec3(1.5, 1.4, 1.2), clamp(st.x / 0.0045, 0.0, 1.0)) * (0.8 + 0.4 * look.x) : vec3(0.125, 0.062, 0.030) * (0.75 + 0.5 * aUv.z);
  vAlb = alb;
  vUnder = under.rgb * (0.35 + 0.65 * smoothstep(0.1, 0.6, look.z));
  vAlb += 0.0;
  vFront += vec3(1.0, 0.78, 0.5) * wv.y * 0.55 * ao; vBack += vec3(1.0, 0.7, 0.45) * wv.y * 0.35 * ao;
  vN = n; vP = p; vUv = vec3(aUv.xy, nr);
  vFx = vec4(fx.y * smoothstep(0.18, 0.55, look.z) * (0.5 + 0.5 * up) * mix(0.35, 1.15, smoothstep(0.3, 0.85, look.y)), fx.z, fx.w, kind);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`, bt = `
precision highp float;
uniform float uTime;
uniform vec3 uSheen;
uniform float uPx;
varying vec3 vAlb, vUnder, vFront, vBack, vN, vP, vL, vLi, vUv;
varying vec4 vFx;
float h21(vec2 p) { p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  bool top = gl_FrontFacing || vFx.w > 0.5;
  vec3 V = normalize(cameraPosition - vP), N = normalize(vN);
  if (!top) N = -N;
  vec3 E = top ? vFront : vBack, Eo = top ? vBack : vFront, alb = vAlb, L = normalize(vL);
  float x = vUv.x, gloss = 0.0, detail = smoothstep(1.4, 0.45, distance(cameraPosition, vP));
  if (vFx.w < 0.5) {
    if (top) {
      alb *= mix(1.0, 0.84 + 0.17 * smoothstep(0.02, 0.16, abs(x)), detail);           // fine midrib on a plain waxy top
      gloss = step(0.42, vUv.z) * (0.35 + 0.65 * fract(vUv.z * 13.0));
    } else {
      float band = smoothstep(0.10, 0.26, abs(x)) * (1.0 - smoothstep(0.58, 0.80, abs(x))) * smoothstep(1.0, 0.86, vUv.y);
      alb = mix(alb, vUnder, mix(0.17, 0.05 + band * 0.27, detail));                     // two pale lines underneath
      gloss = 0.15;
    }
    float fr = vFx.x;
    if (fr > 0.01) { // frost sits on tips, edges and upper faces, in grains
      float gr = mix(0.5, vnoise(vec2(x * 1.7 + vUv.z * 60.0, vUv.y * 9.0 + vUv.z * 31.0)) * 0.7 + vnoise(vec2(x * 5.0 + vUv.z * 90.0, vUv.y * 40.0)) * 0.3, detail);
      float m = fr * (0.95 * smoothstep(0.30, 1.0, vUv.y) + 0.40 * x * x * smoothstep(0.05, 0.5, vUv.y)) * (top ? 1.0 : 0.45);
      m = smoothstep(0.16, 0.95, m + (gr - 0.5) * 0.55 * smoothstep(0.05, 0.4, m)) * 0.8;
      alb = mix(alb, vec3(0.72, 0.77, 0.77), m); gloss *= 1.0 - m * 0.7;
    }
  } else if (vFx.w < 1.5) {
    vec2 g = vec2(x * 5.5, vUv.y * 13.0); g.x += mod(floor(g.y), 2.0) * 0.5;               // round scars where needles sat, in a spiral
    vec2 c = fract(g) - 0.5; float scar = smoothstep(0.30, 0.16, length(c * vec2(1.0, 1.5)));
    float b = vnoise(vec2(x * 9.0, vUv.y * 5.0)) * 0.6 + vnoise(vec2(x * 21.0, vUv.y * 16.0)) * 0.4;
    alb *= mix(1.0, (0.72 + 0.55 * b) * (1.0 - 0.30 * scar + 0.25 * smoothstep(0.38, 0.28, abs(length(c * vec2(1.0, 1.5)) - 0.0) ) * (1.0 - scar)), detail);
  } else {
    gloss = 0.8; alb *= 0.75 + 0.4 * smoothstep(0.3, 0.6, fract(vUv.y * 4.0));            // resinous bud scales
  }
  vec3 Nr = normalize(N + (top ? 0.35 : 0.0) * x * cross(N, normalize(cross(N, V) + 1e-4)));
  vec3 H = normalize(L + V);
  float nh = max(0.0, dot(Nr, H)), fre = 0.04 + 0.5 * pow(1.0 - max(0.0, dot(N, V)), 5.0);
  float sp = (pow(nh, 46.0) * 1.5 + pow(nh, 9.0) * 0.10) * gloss * vFx.z;
  vec3 col = alb * E + alb * vec3(1.05, 1.0, 0.55) * Eo * 0.42;                           // light through the blade
  col += uSheen * (vLi * sp * 0.30 + E * fre * 0.10 * vFx.z);
  if (vFx.y > 0.01 && vFx.w < 0.5) { // rare tiny facets that catch the light as you move
    float k = h21(vec2(vUv.z * 91.7, floor(vUv.y * 5.0)));
    float sy = fract(vUv.y * 5.0) - 0.5, soft = mix(1.0, exp(-(sy * sy * 40.0 + x * x * 5.0)), detail);
    float tw = soft * pow(max(0.0, sin(dot(V, vec3(41.0, 37.0, 53.0)) * 2.2 + k * 80.0)), 40.0) * step(0.80, k);
    col += uSheen * tw * vFx.y * (vLi + E * 0.8) * 0.9;
  }
  gl_FragColor = vec4(col, 1.0);
}`, xt = `
precision highp float;
${Ve}
uniform vec4 uClear; // what is being looked at, and how wide the way to it must be
uniform float uClearAmt;
/** 1 = stays, 0 = steps aside: things between the eye and uClear.xyz, each with its own threshold so the edge is loose */
float clearKeep(vec3 p, float h) {
  if (uClearAmt <= 0.0) return 1.0;
  vec3 a = uClear.xyz - cameraPosition; float T = length(a); a /= T;
  vec3 v = p - cameraPosition; float t = dot(v, a), d = length(v - a * t);
  float ins = (1.0 - smoothstep(0.80, 1.25, d / (uClear.w * clamp(t / T, 0.45, 1.0)))) * (1.0 - smoothstep(T - 0.014, T + 0.004, t));
  return smoothstep(0.0, 0.25, h + 0.25 - ins * uClearAmt * 1.25);
}
attribute float aBranch, aS;
attribute vec3 aW; // around, along in metres, radius
varying vec3 vP, vR, vN, vT, vW;
varying float vGone;
attribute vec3 aTan;
void main() {
  vec3 p = position; vR = p;
  p += swayOffset(p) + (aBranch < 2000.0 ? droopOffset(aBranch, aS) : vec3(0.0));
  float keep = aW.z < 0.0046 ? clearKeep(p, 0.35) : 1.0; vGone = 1.0 - keep;
  p -= normal * aW.z * (1.0 - keep);
  vP = p; vN = normal; vT = aTan; vW = aW;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`, yt = `
precision highp float;
${Ee}
${_e}
uniform vec3 uFill;
varying vec3 vP, vR, vN, vT, vW;
varying float vGone;
float bark(vec2 q, float r) {
  float big = clamp(r / 0.02, 0.0, 1.0);
  vec3 a = vec3(q * vec2(1.0, mix(34.0, 42.0, big)), r * 9.0);
  float ridge = abs(skNoise(vec3(a.x * mix(3.0, 7.0, big), a.y * 0.55, 1.0)) - 0.5) * 2.0;
  return ridge * 0.6 + skNoise(vec3(a.x * 9.0, a.y * 2.2, 4.0)) * 0.3 + skNoise(vec3(a.x * 22.0, a.y * 5.0, 9.0)) * 0.15;
}
void main() {
  if (vGone > 0.5) discard; // no slivers where a thin branch has stepped aside
  vec3 N = normalize(vN), T = normalize(vT), B = normalize(cross(N, T)), V = normalize(cameraPosition - vP);
  float r = vW.z, h = bark(vW.xy, r), e = 0.0007;
  float hx = bark(vW.xy + vec2(e / max(r, 0.001) * 0.8, 0.0), r) - h, hy = bark(vW.xy + vec2(0.0, e), r) - h;
  vec3 n = normalize(N - (B * hx + T * hy) * 1.1);
  vec2 wv = skWave(vR);
  vec3 wood = mix(uSkB[5].rgb, uSkA[5].rgb, wv.x);
  float young = 1.0 - smoothstep(0.0014, 0.0045, r);
  vec3 alb = wood * mix(vec3(0.95), vec3(3.0, 2.8, 2.1), young) * (0.45 + 0.85 * h);
  float lich = smoothstep(0.60, 0.74, skNoise(vR * 38.0) * 0.7 + skNoise(vR * 120.0) * 0.3) * (1.0 - young);
  alb = mix(alb, vec3(0.20, 0.235, 0.17) * (0.6 + 0.6 * h), lich * 0.6);
  float resin = smoothstep(0.74, 0.80, skNoise(vR * 61.0 + 9.0)) * (1.0 - young);
  alb = mix(alb, vec3(0.16, 0.075, 0.02), resin * 0.7);
  vec4 vol = lfSample(vR); vol.rg *= vol.rg;
  float open = mix(0.05, 1.0, smoothstep(0.05, 0.6, vol.b));
  vec3 Lg = treeLightDir(vR), E = (vol.r * castColor(vR, 0.0, vol.r) + vol.g * castColor(vR, 1.0, vol.g)) * bulbLevel(vR);
  float d = max(0.0, (dot(n, Lg) + 0.25) / 1.25);
  vec3 col = alb * (E * (0.22 + 1.3 * d) + (uAmbient * (1.2 + n.y) * 2.0 + uFill * 0.5) * open * (0.4 + 0.8 * h));
  col += E * pow(max(0.0, dot(n, normalize(Lg + V))), 24.0) * (0.03 + resin * 0.35);
  col += vec3(1.0, 0.75, 0.45) * wv.y * 0.12 * alb * 6.0 * open;
  gl_FragColor = vec4(col, 1.0);
}`;
function gt(o, t, i) {
  const n = [], w = [], c = [], M = [], B = [], q = [], k = [], z = o.woodPos, S = o.woodRad, H = o.woodS, N = o.woodLen, D = o.woodBranch;
  let A = 0;
  const h = new j(), F = new j(), l = new j(), g = new j(), r = new j(), u = new j();
  for (let U = 0; U < N.length; U++) {
    const x = N[U], O = D[U] === 65535;
    if (S[A] >= t) {
      const v = O ? i ? 22 : 14 : S[A] > 6e-3 ? i ? 12 : 6 : i ? 8 : 3;
      let G = 0, W = -1;
      F.set(0, 0, 0);
      for (let T = 0; T < x; T++) {
        const d = A + T, X = A + Math.max(0, T - 1), Y = A + Math.min(x - 1, T + 1);
        g.fromArray(z, X * 3), r.fromArray(z, Y * 3), h.subVectors(r, g).normalize(), T || (u.set(0, 1, 0), Math.abs(h.y) > 0.8 && u.set(1, 0, 0), F.crossVectors(h, u).normalize()), F.addScaledVector(h, -F.dot(h)).normalize(), l.crossVectors(F, h), r.fromArray(z, d * 3), g.fromArray(z, X * 3), G += g.distanceTo(r);
        const L = n.length / 3;
        for (let R = 0; R <= v; R++) {
          const _ = R / v * 6.28318, $ = Math.cos(_), re = Math.sin(_), ve = F.x * $ + l.x * re, ce = F.y * $ + l.y * re, fe = F.z * $ + l.z * re, se = S[d] * (O ? 1 + 0.05 * Math.sin(_ * 3 + G * 9) : 1);
          n.push(r.x + ve * se, r.y + ce * se, r.z + fe * se), w.push(ve, ce, fe), c.push(h.x, h.y, h.z), M.push(R / v, G + U * 0.37, S[d]), B.push(D[U]), q.push(H[d]);
        }
        if (W >= 0) for (let R = 0; R < v; R++) k.push(W + R, L + R, W + R + 1, W + R + 1, L + R, L + R + 1);
        W = L;
      }
    }
    A += x;
  }
  const f = new it(), b = (U, x) => new lt(U, x);
  return f.setAttribute("position", b(n, 3)), f.setAttribute("normal", b(w, 3)), f.setAttribute("aTan", b(c, 3)), f.setAttribute("aW", b(M, 3)), f.setAttribute("aBranch", b(B, 1)), f.setAttribute("aS", b(q, 1)), f.setIndex(k), f;
}
function kt(o) {
  const t = new He(), i = [
    [0, 0],
    [0.185, 0],
    [0.192, 6e-3],
    [0.19, 0.016],
    [0.165, 0.03],
    [0.118, 0.075],
    [0.104, 0.118],
    [0.104, 0.15],
    [0.109, 0.155],
    [0.108, 0.162],
    [0.1, 0.163],
    [0.097, 0.155],
    [0.095, 0.12],
    [0, 0.118]
  ].map(([c, M]) => new De(c, M)), n = Ie(new qe({
    color: "#16241c",
    roughness: 0.42,
    metalness: 0.25,
    envMap: o,
    envMapIntensity: 0.25
  })), w = Ie(new qe({
    color: "#5a544a",
    roughness: 0.5,
    metalness: 0.7,
    envMap: o,
    envMapIntensity: 0.3
  }));
  t.add(new ue(new ot(i, 48), n));
  for (let c = 0; c < 3; c++) {
    const M = c * 2.094 + 0.5, B = new j(Math.cos(M), 0, Math.sin(M)), q = new ue(new dt(38e-4, 38e-4, 0.1, 8), w);
    q.position.copy(B).multiplyScalar(0.088).setY(0.14), q.quaternion.setFromUnitVectors(new j(0, 1, 0), B);
    const k = new ue(new ft(4e-3, 0.022, 3, 8), w);
    k.position.copy(B).multiplyScalar(0.139).setY(0.14), t.add(q, k);
  }
  return t;
}
var St = 5;
async function Bt(o) {
  const { tree: t, quality: i } = o, n = t.twigs.buffers, w = Math.min(t.twigs.count, Math.ceil(t.twigs.count * ne.clamp(i.twigFraction, 0.25, 1))), c = i.tier === "low", M = i.tier === "high", B = 1536, q = Math.ceil(w / 512), k = new Uint32Array(B * q * 4), z = new Float32Array(k.buffer), S = (e) => Math.round(ne.clamp(e, -1, 1) * 32767) & 65535, H = (e) => Math.round(ne.clamp(e, 0, 1) * 65535), N = (e) => Math.round(ne.clamp(e, 0, 1) * 255), D = ke(5), A = new Float32Array(w), h = new Float32Array(w), F = new Float32Array(w), l = Math.pow(1 / Math.max(0.3, w / t.twigs.count), 0.28), g = new st(), r = new j();
  for (let e = 0; e < w; e++) {
    const a = (Math.floor(e / 512) * B + e % 512 * 3) * 4;
    z[a] = n.pos[e * 3], z[a + 1] = n.pos[e * 3 + 1], z[a + 2] = n.pos[e * 3 + 2], k[a + 3] = (n.branch[e] | Math.round(n.s[e * 2] * 5e4) << 16) >>> 0, k[a + 4] = (S(n.quat[e * 4]) | S(n.quat[e * 4 + 1]) << 16) >>> 0, k[a + 5] = (S(n.quat[e * 4 + 2]) | S(n.quat[e * 4 + 3]) << 16) >>> 0, k[a + 6] = (H(n.scale[e * 3]) | H(n.scale[e * 3 + 1] * l) << 16) >>> 0, k[a + 7] = (H(n.scale[e * 3 + 2]) | H(n.s[e * 2 + 1] / 1.31) << 16) >>> 0;
    const s = n.type[e] === 2 || n.type[e] === 3 ? D() : 1;
    k[a + 8] = (N(n.look[e * 3]) | N(n.look[e * 3 + 1]) << 8 | N(n.look[e * 3 + 2]) << 16 | N(s) << 24) >>> 0, k[a + 9] = (n.bulb[e * 2] | n.bulb[e * 2 + 1] << 16) >>> 0, k[a + 10] = Math.floor(D() * 65536), g.fromArray(n.quat, e * 4), r.set(0, n.scale[e * 3] * 0.08, 0).applyQuaternion(g), A[e] = n.pos[e * 3] + r.x, h[e] = n.pos[e * 3 + 1] + r.y, F[e] = n.pos[e * 3 + 2] + r.z;
  }
  const u = new me(k, B, q, et, tt);
  u.internalFormat = "RGBA32UI", u.minFilter = u.magFilter = ct, u.needsUpdate = !0;
  const f = t.bulbs.length, b = new Float32Array(f * 12);
  t.bulbs.forEach((e, a) => {
    r.copy(e.pos).addScaledVector(e.dir, 0.014).toArray(b, a * 4), b[a * 4 + 3] = e.set;
  });
  const U = new me(b, f, 3, ye, Re);
  U.needsUpdate = !0;
  const x = /* @__PURE__ */ new Float32Array(2048), O = new me(x, 256, 2, ye, Re);
  O.needsUpdate = !0;
  const v = {
    uTw: { value: u },
    uBulbs: { value: U },
    uPx: { value: 1e-3 },
    uFill: { value: new ee() },
    uNeedleGain: { value: 0.8 },
    uPal: { value: ht() },
    uSkA: { value: xe("silver") },
    uSkB: { value: xe("silver") },
    uSkFront: { value: 9 },
    uClear: { value: new ie(0, 1, 0, 0.09) },
    uClearAmt: { value: 0 },
    uBodies: { value: O },
    uSheen: { value: new ee(1, 1, 1) }
  }, G = {
    ...Q,
    ...vt,
    ...v
  }, W = new Ge({
    uniforms: G,
    vertexShader: wt,
    fragmentShader: bt,
    side: 2
  }), T = new Ge({
    uniforms: G,
    vertexShader: xt,
    fragmentShader: yt
  }), d = new He();
  d.name = "fir";
  const X = [
    {
      n: M ? 134 : 116,
      segs: 3,
      widen: 1,
      groove: !0
    },
    {
      n: M ? 80 : 64,
      segs: 2,
      widen: M ? 1.42 : 1.6,
      groove: !1
    },
    {
      n: M ? 40 : c ? 30 : 34,
      segs: 1,
      widen: 2.25,
      groove: !1
    }
  ].map((e) => Array.from({ length: St }, (a, s) => {
    const y = mt(s, Math.round(e.n * (s === 4 ? 0.5 : 1)), e.segs, e.widen, e.groove), C = new ut(new Float32Array(w), 1);
    C.setUsage(Ze), y.setAttribute("aId", C), y.instanceCount = 0;
    const P = new ue(y, W);
    return P.frustumCulled = !1, P.renderOrder = -1, d.add(P), {
      m: P,
      g: y,
      ids: C,
      tris: y.index.count / 3,
      n: 0
    };
  })), Y = new ue(gt(n, c ? 16e-4 : 0, !c), T);
  Y.frustumCulled = !1, d.add(Y), d.add(kt(o.env)), o.scene.add(d);
  const L = typeof matchMedia == "function" && matchMedia("(pointer: coarse)").matches, R = {
    near: c ? 70 : L ? 120 : M ? 260 : 150,
    mid: c ? 700 : L ? 1500 : M ? 9e3 : 2400
  }, _ = new Float32Array(w), $ = new Uint32Array(w), re = new Je(), ve = new $e(), ce = new j(1e3, 0, 0), fe = new j(), se = new j(), Se = new De();
  let Ae = 0, Me = 0;
  function ze(e = !1) {
    const a = o.camera;
    a.updateMatrixWorld(), a.getWorldDirection(se);
    const s = a.projectionMatrix.elements[0] * 97 + a.projectionMatrix.elements[5];
    if (!e && ce.distanceToSquared(a.position) < 9e-4 && fe.dot(se) > 0.9995 && Ae === s) return;
    ce.copy(a.position), fe.copy(se), Ae = s, re.setFromProjectionMatrix(ve.multiplyMatrices(a.projectionMatrix, a.matrixWorldInverse));
    const y = a.position, C = Math.hypot(y.x, y.z) || 1, P = y.x / C, I = y.z / C;
    let E = 0;
    for (let p = 0; p < w; p++) {
      const m = A[p], K = h[p], V = F[p];
      let ae = !0;
      for (const he of re.planes) if (he.normal.x * m + he.normal.y * K + he.normal.z * V + he.constant < -0.085) {
        ae = !1;
        break;
      }
      if (!ae) continue;
      const Pe = -(m * P + V * I);
      Pe > 0.1 && n.look[p * 3 + 2] < (c ? 0.4 : 0.25) || (_[p] = Math.hypot(m - y.x, K - y.y, V - y.z) + (Pe > 0.05 ? 0.6 : 0), $[E++] = p);
    }
    const Z = $.subarray(0, E).sort((p, m) => _[p] - _[m]);
    for (const p of X) for (const m of p) m.n = 0;
    for (let p = 0; p < E; p++) {
      const m = Z[p], K = _[m], V = K < 0.95 && p < R.near ? 0 : K < 2.9 && p < R.mid ? 1 : 2, ae = X[V][n.type[m]];
      ae.ids.array[ae.n++] = m;
    }
    for (const p of X) for (const m of p)
      m.g.instanceCount = m.n, m.m.visible = m.n > 0, m.n && (m.ids.clearUpdateRanges(), m.ids.addUpdateRange(0, m.n), m.ids.needsUpdate = !0);
    Me = E;
  }
  const oe = new ee(), Fe = new ee(), Be = [
    [
      0.1,
      0.95,
      0.38
    ],
    [
      0.04,
      0.72,
      0.8
    ],
    [
      0.46,
      0.2,
      1
    ],
    [
      1,
      0.24,
      0.62
    ]
  ];
  function Ue(e, a, s, y, C, P) {
    if (e < 0.5) return C ? P.setRGB(1, 0.74, 0.46) : P.setRGB(1.15, 0.115, 0.063);
    if (e < 1.5) return C ? P.setRGB(0.36, 0.64, 1) : P.setRGB(0.86, 0.94, 1);
    const I = Q.uTime.value, E = Math.atan2(y, a), Z = ((s * 2.1 + Math.sin(E * 2 + I * 0.23) * 0.7 + Math.sin(E - I * 0.31 + s * 1.7) * 0.8 + I * 0.16 + C * 0.55) * 0.25 % 1 + 1) % 1 * 4, p = Math.floor(Z) % 4, m = Z - Math.floor(Z), K = m * m * (3 - 2 * m), V = Be[p], ae = Be[(p + 1) % 4];
    return P.setRGB((V[0] + (ae[0] - V[0]) * K) * 1.25, (V[1] + (ae[1] - V[1]) * K) * 1.25, (V[2] + (ae[2] - V[2]) * K) * 1.25);
  }
  function Ce() {
    const e = Q.uTime.value, a = Q.uFront.value, s = Q.uPower.value * Q.uBoost.value, y = Q.uModeMix.value;
    for (let C = 0; C < f; C++) {
      const P = b[C * 4], I = b[C * 4 + 1], E = b[C * 4 + 2], Z = b[C * 4 + 3];
      Ue(Q.uModeA.value, P, I, E, Z, oe), y < 0.999 && oe.lerp(Ue(Q.uModeB.value, P, I, E, Z, Fe), 1 - y);
      const p = s * (1 - ne.smoothstep(I, a - 0.1, a + 0.02) + (a < 5 ? Math.exp(-(((I - a) * 7) ** 2)) * 0.8 : 0)) * (0.93 + 0.07 * Math.sin(e * 0.9 + P * 5 + I * 3 + E * 4)), m = (f + C) * 4, K = (f * 2 + C) * 4;
      b[K] = oe.r * p, b[K + 1] = oe.g * p, b[K + 2] = oe.b * p;
      const V = Z ? 0 : (Q.uModeA.value < 0.5 ? y : 0) + (Q.uModeB.value < 0.5 ? 1 - y : 0);
      oe.lerp(Fe.setRGB(0.42, 0.126, 0.038), V), b[m] = oe.r * p, b[m + 1] = oe.g * p, b[m + 2] = oe.b * p;
    }
    U.needsUpdate = !0;
  }
  let Ne = "silver", J = 9;
  const Te = new ee(1, 1, 1), be = new ee(1, 1, 1);
  function Le(e, a = !1) {
    if (e === Ne && J > 8) return;
    v.uSkB.value = v.uSkA.value, v.uSkA.value = xe(e), Ne = e;
    const s = v.uSkA.value[7];
    Te.copy(v.uSheen.value), be.setRGB(s.x, s.y, s.z), a ? (v.uSkB.value = v.uSkA.value, J = 9, v.uSheen.value.copy(be)) : J = -0.12, v.uSkFront.value = J;
  }
  {
    const e = v.uSkA.value[7];
    v.uSheen.value.setRGB(e.x, e.y, e.z);
  }
  const je = o.bus.on("skin", (e) => Le(e.id, e.instant || i.reducedMotion));
  return v.uPx.value = 1e-3, We(v.uFill.value).multiplyScalar(0.1), Ce(), ze(!0), {
    setSkin: Le,
    debug: v,
    setBodies(e) {
      const a = Math.min(256, e.length);
      x.fill(0);
      for (let s = 0; s < a; s++)
        e[s].pos.toArray(x, s * 4), x[s * 4 + 3] = e[s].radius, x[(256 + s) * 4] = e[s].halfHeight;
      for (let s = 0; s < w; s++) {
        let y = 0, C = 1;
        for (let P = 0; P < a; P++) {
          const I = e[P], E = 0.032 + n.scale[s * 3] * 0.08, Z = A[s] - I.pos.x, p = F[s] - I.pos.z, m = Math.max(Math.hypot(Z, p) / (I.radius + E), Math.abs(h[s] - I.pos.y) / (I.halfHeight + E));
          m < C && (C = m, y = P + 1);
        }
        k[(Math.floor(s / 512) * B + s % 512 * 3) * 4 + 11] = y;
      }
      O.needsUpdate = !0, u.needsUpdate = !0;
    },
    setClear(e, a) {
      e && v.uClear.value.set(e.x, e.y, e.z, 0.09), v.uClearAmt.value = e ? ne.clamp(a, 0, 1) : 0;
    },
    stats: () => ({
      twigs: Me,
      tris: Math.round(X.flat().reduce((e, a) => e + a.n * a.tris, 0) + Y.geometry.index.count / 3),
      draws: X.flat().filter((e) => e.n).length + 1
    }),
    update(e, a) {
      if (J < 8) {
        J += a * 0.584;
        const s = ne.clamp(J / 1.3, 0, 1);
        v.uSheen.value.copy(Te).lerp(be, s), J > 1.34 && (J = 9, v.uSkB.value = v.uSkA.value), v.uSkFront.value = J;
      }
      o.renderer.getDrawingBufferSize(Se), v.uPx.value = 2 * Math.tan(o.camera.fov * Math.PI / 360) / Math.max(1, Se.y);
      {
        const s = We(v.uFill.value), y = s.r * 0.3 + s.g * 0.5 + s.b * 0.2;
        s.setRGB(s.r * 0.35 + y * 0.6, s.g * 0.35 + y * 0.74, s.b * 0.35 + y * 0.66).multiplyScalar(0.2);
      }
      Ce(), ze();
    },
    dispose() {
      je(), o.scene.remove(d), d.traverse((e) => {
        var a;
        return (a = e.geometry) === null || a === void 0 ? void 0 : a.dispose();
      }), W.dispose(), T.dispose(), u.dispose(), U.dispose(), v.uPal.value.dispose();
    }
  };
}
export {
  Bt as default
};
