import { An as K, B as st, D as $e, I as Je, Z as Ee, a as rt, d as lt, et as fe, kn as Qe, p as ge, pn as xe, pt as ut, v as He, z as oe } from "./three.core-Cu-uvPdq.js";
import { n as ct, t as Z } from "./lightfield-Ci2WEv4r.js";
import { i as vt, t as ft } from "./sway-DadWnMwh.js";
var dt = {
  low: 700,
  mid: 1200,
  high: 2e3
}, mt = {
  low: 360,
  mid: 640,
  high: 1e3
}, ht = `
${ct}
uniform float uT, uVh, uFocus;
varying vec2 vUv;
varying vec3 vCol;
varying float vA, vSoft, vSeed;

/** centre p in world space, diameter size in metres */
void flake(vec3 p, float size, float alpha, float seed, float spin) {
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float d = max(-mv.z, 0.05);
  float px = projectionMatrix[1][1] * 0.5 * uVh / d;
  float coc = 0.024 * max(0.0, abs(d - uFocus) / uFocus - 0.10);
  float dia = sqrt(size * size + coc * coc);
  float small = max(dia, 2.1 / px);
  float keep = pow(size * size / (small * small), 0.72);
  vSoft = clamp(coc / dia, 0.0, 1.0);
  vSeed = seed;
  // tumbling: a flake turns its edge to us now and then
  float tum = uT * (1.1 + 2.3 * fract(seed * 7.13)) + seed * 40.0;
  float edge = mix(0.68 + 0.32 * abs(cos(tum)), 1.0, vSoft);
  float cr = cos(spin), sr = sin(spin);
  vec2 q = position.xy * vec2(edge, 1.0);
  q = vec2(q.x * cr - q.y * sr, q.x * sr + q.y * cr);
  mv.xy += q * small;
  vUv = position.xy * 2.0;
  vec3 e = treeLight(p) * mix(0.45, 1.0, treeOpen(p));
  float lum = dot(e, vec3(0.3, 0.55, 0.15));
  float glint = pow(abs(sin(tum * 1.7 + seed * 11.0)), 22.0);
  vec3 white = mix(e, vec3(lum), 0.22);
  vCol = white * (2.0 + glint * 8.0 * smoothstep(0.05, 0.45, lum)) + uAmbient * 3.4;
  vA = alpha * keep * smoothstep(0.35, 0.95, d);
  gl_Position = projectionMatrix * mv;
  if (vA < 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`, pt = `
varying vec2 vUv;
varying vec3 vCol;
varying float vA, vSoft, vSeed;
void main() {
  float r = length(vUv);
  float an = atan(vUv.y, vUv.x);
  // small clumps of crystals, not discs
  r *= 1.0 + (0.07 * sin(an * 3.0 + vSeed * 31.0) + 0.06 * sin(an * 5.0 - vSeed * 57.0)) * (1.0 - vSoft);
  float a = mix(exp(-r * r * 3.2) * smoothstep(1.05, 0.7, r), smoothstep(1.0, 0.45, r) * 0.8, vSoft);
  a *= vA;
  if (a < 0.002) discard;
  // mostly adds light, only slightly covers: dim flakes never read as dark specks on the tree
  gl_FragColor = vec4(vCol * a, a * 0.30);
}
`, wt = `
attribute vec4 aSeed;
uniform float uFrom, uUntil, uAmount;
const float TOP = 3.05;
void main() {
  float v = mix(0.13, 0.30, aSeed.z);
  float run = aSeed.y * TOP + uT * v;
  float cyc = floor(run / TOP);
  float gone = run - cyc * TOP;
  float y = TOP - gone;
  float born = uT - gone / v;
  float h1 = fract(sin(cyc * 12.9898 + aSeed.x * 78.233) * 43758.5453);
  float ang = (aSeed.x + h1) * 6.2831853;
  float rad = 2.75 * sqrt(fract(aSeed.w * 1.7 + h1 * 3.1));
  vec3 p = vec3(cos(ang) * rad, y, sin(ang) * rad);
  float ph = aSeed.x * 50.0;
  float sw = mix(0.6, 1.5, aSeed.w);
  p.x += 0.055 * sin(uT * sw + ph) + 0.10 * sin(uT * 0.17 + p.y * 1.3);
  p.z += 0.055 * cos(uT * sw * 0.83 + ph * 1.7) + 0.08 * cos(uT * 0.13 + p.y * 1.1);
  p.y += 0.022 * sin(uT * sw * 2.0 + ph);
  float size = mix(0.0085, 0.0250, aSeed.w * aSeed.w * aSeed.w);
  // the first snow arrives as a soft edge coming down; the last flakes finish their fall
  float edge = TOP - (uT - uFrom) * 0.85;
  float a = smoothstep(edge - 0.1, edge + 0.7, y);
  a *= step(born, uUntil);
  a *= smoothstep(0.0, 0.12, uAmount - fract(aSeed.z * 13.7 + aSeed.x));
  a *= smoothstep(0.05, 0.42, y) * smoothstep(TOP, TOP - 0.35, y);
  flake(p, size, a * 0.95, aSeed.x, ph + uT * 0.4);
}
`, gt = `
attribute vec4 aOrigin; // xyz, time of birth
attribute vec4 aVel;    // push, terminal speed
attribute vec4 aMisc;   // size, seed, flutter, haze
void main() {
  float t = uT - aOrigin.w;
  if (t < 0.0 || t > 9.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; return; }
  float tau = mix(0.32, 0.55, aMisc.y);
  float k = 1.0 - exp(-t / tau);
  vec3 p = aOrigin.xyz + aVel.xyz * tau * k;
  p.y -= aVel.w * (t - tau * k);
  float ph = aMisc.y * 60.0, w = 1.6 + 2.4 * aMisc.y;
  float f = aMisc.z * smoothstep(0.0, 1.2, t);
  p.x += f * sin(t * w + ph);
  p.z += f * cos(t * w * 0.8 + ph);
  float a = smoothstep(0.0, 0.10, t) * smoothstep(0.03, 0.34, p.y);
  if (aMisc.w > 0.5) a *= 0.028 * exp(-t * 1.8);
  flake(p, aMisc.x * (1.0 + aMisc.w * t * 1.3), a, aMisc.y, ph);
}
`;
function Xe(t, a) {
  return new xe({
    uniforms: {
      ...Z,
      uT: { value: 0 },
      uVh: { value: 800 },
      uFocus: { value: 4 },
      ...a
    },
    vertexShader: ht + t,
    fragmentShader: pt,
    transparent: !0,
    depthWrite: !1,
    blending: 5,
    blendSrc: 201,
    blendDst: 205,
    blendSrcAlpha: 200,
    blendDstAlpha: 201
  });
}
var xt = new Qe();
function Pe(t) {
  const a = t.getRenderTarget();
  return a ? a.height : t.getDrawingBufferSize(xt).y;
}
function de() {
  const t = new st();
  return t.setAttribute("position", new rt(new Float32Array([
    -0.5,
    -0.5,
    0,
    0.5,
    -0.5,
    0,
    0.5,
    0.5,
    0,
    -0.5,
    0.5,
    0
  ]), 3)), t.setIndex([
    0,
    1,
    2,
    0,
    2,
    3
  ]), t;
}
function yt(t) {
  const a = Math.random, c = new Je();
  c.name = "snow", t.scene.add(c);
  let r = 0;
  const m = t.quality.reducedMotion, i = new K(), n = new K(), o = dt[t.quality.tier], u = new Float32Array(o * 4).map(() => a()), y = de();
  y.setAttribute("aSeed", new oe(u, 4)), y.instanceCount = o;
  const h = Xe(wt, {
    uFrom: { value: 1e6 },
    uUntil: { value: 1e6 },
    uAmount: { value: 0 }
  }), x = new fe(y, h), v = mt[t.quality.tier], C = new oe(new Float32Array(v * 4).fill(-1e3), 4), F = new oe(new Float32Array(v * 4), 4), L = new oe(new Float32Array(v * 4), 4);
  for (const f of [
    C,
    F,
    L
  ]) f.setUsage($e);
  const b = de();
  b.setAttribute("aOrigin", C), b.setAttribute("aVel", F), b.setAttribute("aMisc", L), b.instanceCount = v;
  const p = Xe(gt, {}), j = new fe(b, p), H = new K(0, 1.15, 0.35);
  for (const f of [x, j])
    f.frustumCulled = !1, f.visible = !1, f.renderOrder = 20, f.onBeforeRender = (P, T, S) => {
      const W = f.material.uniforms;
      W.uVh.value = Pe(P), W.uFocus.value = Math.max(0.6, S.getWorldPosition(i).distanceTo(H));
    }, c.add(f);
  const B = t.tree.branches.filter((f) => f.length > 0.08 && f.tip.y > 0.3);
  let X = 0, ne = -1, V = 0, N = 0, Y = !1;
  function ie(f, P) {
    if (B.length > 8) {
      let T = B[a() * B.length | 0];
      if (a() < 0.45) {
        const S = B[a() * B.length | 0];
        S.tip.y > T.tip.y && (T = S);
      }
      f.lerpVectors(T.base, T.tip, 0.68 + 0.36 * a()), f.x += (a() - 0.5) * 0.05, f.z += (a() - 0.5) * 0.05, f.y += 0.012 + a() * 0.02;
    } else {
      const T = 0.35 + 1.7 * a() ** 1.3, S = a() * Math.PI * 2, W = 0.74 * (1 - (T - 0.32) / 1.8) * (0.75 + 0.25 * a());
      f.set(Math.cos(S) * W, T, Math.sin(S) * W);
    }
    P.set(f.x, 0, f.z), P.lengthSq() < 1e-5 && P.set(0, 0, 1), P.normalize();
  }
  return {
    get falling() {
      return Y;
    },
    burst(f = 1) {
      const P = Math.min(Math.floor(v * 0.62), Math.round(v * 0.6 * f * (m ? 0.35 : 1)));
      for (let T = 0; T < P; T++) {
        const S = X;
        X = (X + 1) % v, ie(i, n);
        const W = a(), R = W > 0.985, Q = !R && W > 0.8, O = (R ? 0.1 : 0.14 + 0.42 * a()) * (0.6 + 0.5 * f);
        C.setXYZW(S, i.x, i.y, i.z, r + a() ** 1.6 * 0.75), F.setXYZW(S, n.x * O + (a() - 0.5) * 0.22, 0.05 + a() * 0.3, n.z * O + (a() - 0.5) * 0.22, R ? 0.1 : Q ? 0.5 + 0.3 * a() : 0.22 + 0.3 * a()), L.setXYZW(S, R ? 0.07 + 0.08 * a() : Q ? 0.017 + 0.012 * a() : 75e-4 + 75e-4 * a(), a(), Q ? 0.012 : 0.02 + 0.045 * a(), R ? 1 : 0);
      }
      C.needsUpdate = F.needsUpdate = L.needsUpdate = !0, ne = r + 9.8, j.visible = !0;
    },
    fall(f, P = 0.6) {
      f ? (N = Ee.clamp(P, 0, 1) * (m ? 0.35 : 1), Y || (x.visible || (h.uniforms.uFrom.value = r, V = N), h.uniforms.uUntil.value = 1e6), Y = !0, x.visible = !0) : Y && (Y = !1, h.uniforms.uUntil.value = r);
    },
    settle() {
      h.uniforms.uFrom.value = r - 60, V = N, h.uniforms.uAmount.value = V * 1.12;
    },
    hide() {
      Y = !1, x.visible = !1, h.uniforms.uUntil.value = r;
    },
    update(f, P) {
      r += Math.min(P, 0.25), x.visible && (V += (N - V) * (1 - Math.exp(-P * 0.7)), h.uniforms.uAmount.value = V * 1.12, h.uniforms.uT.value = r, !Y && r - h.uniforms.uUntil.value > 25 && (x.visible = !1)), j.visible && (p.uniforms.uT.value = r, r > ne && (j.visible = !1));
    },
    dispose() {
      c.removeFromParent(), y.dispose(), b.dispose(), h.dispose(), p.dispose();
    }
  };
}
var we = 320;
function bt(t) {
  const a = Math.random, c = new oe(new Float32Array(we * 4).fill(-1e3), 4), r = new oe(new Float32Array(we * 4), 4), m = new oe(new Float32Array(we * 4), 4), i = de();
  i.setAttribute("aA", c), i.setAttribute("aB", r), i.setAttribute("aC", m), i.instanceCount = we;
  const n = new xe({
    uniforms: {
      uT: { value: 0 },
      uVh: { value: 800 }
    },
    transparent: !0,
    depthWrite: !1,
    blending: 5,
    blendSrc: 201,
    blendDst: 201,
    vertexShader: `
      attribute vec4 aA, aB, aC;
      uniform float uT, uVh;
      varying vec2 vUv; varying vec3 vCol;
      void main() {
        float t = (uT - aA.w) / max(aB.w, 0.01);
        if (t <= 0.0 || t >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float seed = fract(aA.x * 91.7 + aA.y * 37.3 + aB.x * 511.0);
        float e = 1.0 - pow(1.0 - t, 2.4);
        vec3 p = aA.xyz + aB.xyz * e;
        p.x += 0.008 * sin(uT * 2.0 + seed * 40.0);
        float env = smoothstep(0.0, 0.10, t) * pow(1.0 - t, 1.6);
        float tw = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uT * (9.0 + 9.0 * seed) + seed * 50.0), 3.0);
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float px = projectionMatrix[1][1] * 0.5 * uVh / max(-mv.z, 0.05);
        float s = aC.w * (0.55 + 0.45 * env), sp = max(s, 3.0 / px);
        mv.xy += position.xy * sp;
        vUv = position.xy * 2.0;
        vCol = aC.rgb * env * tw * 3.2 * min(1.0, s * s / (sp * sp));
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec2 vUv; varying vec3 vCol;
      void main() {
        float r = length(vUv);
        float core = exp(-r * r * 34.0) * 1.6 + exp(-r * r * 7.0) * 0.18;
        float ray = exp(-abs(vUv.x) * 30.0) * exp(-abs(vUv.y) * 5.0) + exp(-abs(vUv.y) * 30.0) * exp(-abs(vUv.x) * 5.0);
        gl_FragColor = vec4(vCol * (core + ray * 0.35) * smoothstep(1.0, 0.6, r), 0.0);
      }`
  }), o = new fe(i, n);
  o.name = "sparkles", o.frustumCulled = !1, o.visible = !1, o.renderOrder = 21, o.onBeforeRender = (b) => {
    n.uniforms.uVh.value = Pe(b);
  }, t.scene.add(o);
  let u = 0, y = 0, h = -1;
  const x = new ge(), v = new K(), C = new ge(1, 0.72, 0.36), F = /* @__PURE__ */ new WeakMap(), L = {
    emit(b, p = {}, j) {
      const H = Math.min(64, Math.round((p.count ?? 14) * (t.quality.reducedMotion ? 0.5 : 1))), B = p.spread ?? 0.1, X = p.life ?? 1.4, ne = p.rise ?? 0.05, V = p.over ?? 0.35;
      p.color === void 0 ? x.copy(C) : x.set(p.color);
      for (let N = 0; N < H; N++) {
        const Y = y;
        y = (y + 1) % we, v.copy(b), j && v.lerp(j, a());
        const ie = a() * Math.PI * 2, f = a() * 2 - 1, P = Math.sqrt(1 - f * f), T = B * (0.35 + 0.65 * a()), S = Math.cos(ie) * P, W = f, R = Math.sin(ie) * P;
        c.setXYZW(Y, v.x + S * T * 0.35, v.y + W * T * 0.35, v.z + R * T * 0.35, u + a() * V), r.setXYZW(Y, S * T * 0.65, W * T * 0.65 + ne * (0.5 + a()), R * T * 0.65, X * (0.6 + 0.6 * a()));
        const Q = 0.7 + 0.5 * a();
        m.setXYZW(Y, x.r * Q, x.g * Q, x.b * Q, (p.size ?? 0.01) * (0.7 + 1.3 * a() ** 2) * 2.2);
      }
      c.needsUpdate = r.needsUpdate = m.needsUpdate = !0, h = Math.max(h, u + V + X * 1.25), o.visible = !0;
    },
    trail(b, p, j = {}) {
      const H = j.every ?? 0.035, B = F.get(b);
      if (!B) {
        F.set(b, p.clone());
        return;
      }
      const X = B.distanceTo(p);
      if (X > 1) {
        B.copy(p);
        return;
      }
      X < H || (L.emit(B, {
        size: 7e-3,
        spread: 0.02,
        life: 0.9,
        rise: -0.03,
        over: 0.05,
        ...j,
        count: Math.min(6, Math.floor(X / H))
      }, p), B.copy(p));
    },
    update(b, p) {
      u += Math.min(p, 0.25), o.visible && (n.uniforms.uT.value = u, u > h && (o.visible = !1));
    },
    dispose() {
      o.removeFromParent(), i.dispose(), n.dispose();
    }
  };
  return L;
}
var Ye = /* @__PURE__ */ new WeakMap();
function Mt(t) {
  let a = Ye.get(t.scene);
  return a || Ye.set(t.scene, a = bt(t)), a;
}
var ve = Ee.clamp, J = Ee.lerp, d = (t, a, c) => {
  const r = ve((c - t) / (a - t), 0, 1);
  return r * r * (3 - 2 * r);
}, At = {
  M: {
    w: 2.72,
    p: [
      [-0.42, 0.42],
      [-0.36, 0.06],
      [-0.02, 0],
      [0.28, 0.55],
      [0.5, 1.5],
      [
        0.72,
        2.28,
        1
      ],
      [0.8, 1.35],
      [
        0.98,
        0.1,
        1
      ],
      [1.3, 0.95],
      [
        1.78,
        2.3,
        1
      ],
      [1.74, 1.25],
      [1.86, 0.28],
      [2.14, 0],
      [2.5, 0.22]
    ]
  },
  C: {
    w: 1.62,
    p: [
      [1.02, 1.62],
      [1.2, 1.78],
      [1.3, 2.08],
      [1.05, 2.32],
      [0.62, 2.16],
      [0.22, 1.55],
      [0.06, 0.82],
      [0.22, 0.2],
      [0.64, -0.04],
      [1.1, 0.1],
      [1.46, 0.42]
    ]
  },
  e: {
    w: 0.92,
    p: [
      [0.22, 0.42],
      [0.52, 0.68],
      [0.56, 0.96],
      [0.36, 1.02],
      [0.17, 0.7],
      [0.17, 0.3],
      [0.38, 0],
      [0.7, 0.08]
    ]
  },
  r: {
    w: 0.9,
    p: [
      [0.12, 0.62],
      [
        0.24,
        1.12,
        1
      ],
      [0.42, 0.93],
      [0.66, 0.95],
      [0.63, 0.5],
      [0.6, 0.18],
      [0.74, 0],
      [0.9, 0.1]
    ]
  },
  y: {
    w: 1.2,
    p: [
      [0.12, 0.72],
      [0.24, 1],
      [0.24, 0.55],
      [0.3, 0.12],
      [0.55, 0.02],
      [0.8, 0.4],
      [
        0.92,
        1,
        1
      ],
      [0.86, 0.2],
      [0.76, -0.7],
      [0.5, -1.22],
      [0.18, -1.12],
      [0.22, -0.66],
      [0.8, -0.2],
      [1.7, 0.18],
      [2.7, 0.34]
    ]
  },
  h: {
    w: 1.14,
    p: [
      [0.22, 0.66],
      [0.54, 1.5],
      [0.64, 2.12],
      [0.46, 2.42],
      [0.26, 2],
      [0.2, 1],
      [
        0.2,
        0,
        1
      ],
      [0.3, 0.62],
      [0.56, 1],
      [0.76, 0.86],
      [0.76, 0.35],
      [0.86, 0.02],
      [1.08, 0.1]
    ]
  },
  i: {
    w: 0.56,
    p: [
      [0.12, 0.6],
      [
        0.24,
        1,
        1
      ],
      [0.2, 0.42],
      [0.3, 0.02],
      [0.52, 0.12]
    ],
    after: [[[0.36, 1.52], [0.4, 1.58]]]
  },
  s: {
    w: 0.86,
    p: [
      [0.18, 0.62],
      [
        0.4,
        1.14,
        1
      ],
      [0.44, 0.84],
      [0.62, 0.5],
      [0.56, 0.1],
      [0.3, -0.03],
      [
        0.12,
        0.12,
        1
      ],
      [0.4, 0],
      [0.74, 0.1]
    ]
  },
  t: {
    w: 0.68,
    p: [
      [0.16, 0.7],
      [
        0.36,
        1.78,
        1
      ],
      [0.27, 0.9],
      [0.26, 0.24],
      [0.4, 0],
      [0.64, 0.12]
    ],
    after: [[
      [-0.06, 1.2],
      [0.3, 1.24],
      [0.74, 1.34]
    ]]
  },
  m: {
    w: 1.5,
    p: [
      [0.1, 0.72],
      [0.22, 1],
      [0.24, 0.5],
      [
        0.2,
        0,
        1
      ],
      [0.32, 0.68],
      [0.54, 1],
      [0.7, 0.8],
      [
        0.66,
        0,
        1
      ],
      [0.8, 0.7],
      [1.02, 1],
      [1.18, 0.8],
      [1.14, 0.3],
      [1.24, 0],
      [1.46, 0.12]
    ]
  },
  a: {
    w: 1.02,
    p: [
      [0.4, 0.66],
      [
        0.7,
        0.92,
        1
      ],
      [0.44, 1.02],
      [0.18, 0.72],
      [0.14, 0.25],
      [0.34, 0],
      [0.58, 0.26],
      [
        0.72,
        0.96,
        1
      ],
      [0.66, 0.36],
      [0.76, 0],
      [0.98, 0.12]
    ]
  }
}, Tt = 0.2;
function We(t, a, c, r = Tt) {
  let m = 0;
  for (let i = 1; i < t.length; i++) {
    if (i < t.length - 1 && !t[i][2]) continue;
    const n = t.slice(m, i + 1).map(([y, h]) => new K(y, h, 0));
    m = i;
    const o = new lt(n, !1, "centripetal"), u = Math.max(2, Math.ceil(o.getLength() / a));
    for (let y = c.length ? 1 : 0; y <= u; y++) {
      const h = o.getPointAt(y / u);
      c.push(new Qe(h.x + h.y * r, h.y));
    }
  }
}
var Le = null;
function Ze() {
  if (Le) return Le;
  const t = [], a = [[
    "Merry",
    0,
    3.1
  ], [
    "Christmas",
    0,
    0
  ]], c = (m, i, n) => {
    m.forEach((o, u) => t.push({
      x: o.x + i,
      y: o.y + n,
      w: 1,
      t: 0,
      ink: u > 0
    }));
  };
  for (const [m, i, n] of a) {
    let o = 0;
    const u = [], y = [];
    for (const x of m) {
      var r;
      const v = At[x];
      for (const [C, F, L] of v.p) u.push(L ? [
        C + o,
        F,
        1
      ] : [C + o, F]);
      (r = v.after) === null || r === void 0 || r.forEach((C) => y.push(C.map(([F, L]) => [F + o, L]))), o += v.w;
    }
    const h = [];
    We(u, 0.1, h), c(h, i - o / 2, n);
    for (const x of y) {
      const v = [];
      We(x, 0.05, v), c(v, i - o / 2, n);
    }
  }
  return Le = et(t);
}
function Rt(t, a) {
  const c = [];
  for (const r of t) {
    const m = [];
    We(r, 0.08, m, a), m.forEach((i, n) => c.push({
      x: i.x,
      y: i.y,
      w: 1,
      t: 0,
      ink: n > 0
    }));
  }
  return et(c);
}
function et(t) {
  let a = 0;
  t.forEach((o, u) => {
    const y = t[u - 1];
    if (!y) return;
    const h = o.x - y.x, x = o.y - y.y, v = Math.hypot(h, x);
    a += o.ink ? v : v * 0.35, o.t = a, o.ink && (o.w = J(0.58, 1.38, d(-0.5, 0.95, -x / Math.max(v, 1e-5))));
  });
  for (let o = 0; o < 4; o++) for (let u = 1; u < t.length - 1; u++) t[u].ink && t[u + 1].ink && (t[u].w = (t[u - 1].w + t[u].w + t[u + 1].w) / 3);
  let c = 0;
  for (let o = 1; o <= t.length; o++)
    if (!(o < t.length && t[o].ink)) {
      if (o - c > 12) for (let u = 0; u < 9; u++) {
        const y = 0.35 + 0.65 * d(0, 9, u);
        t[c + u].w *= y, t[o - 1 - u].w *= y;
      }
      c = o;
    }
  const r = t.map((o) => o.x), m = t.map((o) => o.y), i = (Math.min(...r) + Math.max(...r)) / 2, n = (Math.min(...m) + Math.max(...m)) / 2;
  for (const o of t)
    o.x -= i, o.y -= n, o.t /= a;
  return t;
}
function Be(t, a) {
  if (!a || t <= 0 || t >= 1) return t;
  let c = 0, r = 1;
  for (let m = 0; m < 18; m++) {
    const i = (c + r) / 2;
    J(i, d(0, 1, i), a) < t ? c = i : r = i;
  }
  return (c + r) / 2;
}
var Re = {
  dark: 0.95,
  ignite: 1,
  up: 1.35,
  top: 3.2,
  write: 3.72,
  done: 6.9,
  gone: 8.25,
  end: 9.8
}, ze = {
  T: Re,
  titles: [{
    write: Re.write,
    done: Re.done,
    gone: Re.gone
  }]
}, zt = {
  low: 520,
  mid: 950,
  high: 1500
}, tt = "const vec3 HOT = vec3(1.0, 0.80, 0.50), GOLD = vec3(1.0, 0.55, 0.17);", Pt = `
attribute vec4 aA, aB;   // xyz, moment it is written
attribute vec4 aK;       // width at a, width at b, kind (0 letter, 1 comet trail), dissolve moment
uniform float uT, uReach, uVh, uFade;
varying vec2 vP; varying float vLen, vTa, vTb, vWa, vWb, vKind, vGone, vPx;
void main() {
  vec4 a = modelViewMatrix * vec4(aA.xyz, 1.0), b = modelViewMatrix * vec4(aB.xyz, 1.0);
  vec2 d = b.xy - a.xy;
  float l = length(d);
  vec2 u = l > 1e-6 ? d / l : vec2(1.0, 0.0), n = vec2(-u.y, u.x);
  float along = position.x > 0.0 ? 1.0 : 0.0;
  vec4 m = mix(a, b, along);
  m.xy += u * (along * 2.0 - 1.0) * uReach + n * position.y * 2.0 * uReach;
  vP = vec2(along * l + (along * 2.0 - 1.0) * uReach, position.y * 2.0 * uReach);
  vPx = max(-m.z, 0.05) / (projectionMatrix[1][1] * 0.5 * uVh); // metres per pixel here
  vLen = l; vTa = aA.w; vTb = aB.w; vWa = aK.x; vWb = aK.y; vKind = aK.z; vGone = aK.w;
  gl_Position = projectionMatrix * m;
  if (uT < aA.w || (aK.z > 0.5 && uT > aB.w + 6.0 / uFade) || (aK.z < 0.5 && uT > aK.w + 0.7)) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`, St = `
${tt}
uniform float uT, uCore, uReach, uShow, uFade;
varying vec2 vP; varying float vLen, vTa, vTb, vWa, vWb, vKind, vGone, vPx;
void main() {
  // the stroke ends exactly where the light is now
  float grown = clamp((uT - vTa) / max(vTb - vTa, 1e-4), 0.0, 1.0);
  float len = vLen * grown;
  float x = clamp(vP.x, 0.0, len);
  float k = vLen > 1e-5 ? x / vLen : 0.0;
  float d = length(vec2(vP.x - x, vP.y));
  float age = uT - mix(vTa, vTb, k);
  float w = uCore * mix(vWa, vWb, k);
  float edge = smoothstep(uReach, uReach * 0.8, d);
  vec3 c;
  if (vKind > 0.5) {
    float f = max(0.0, exp(-age * uFade) - 0.035), want = w * (0.30 + 0.80 * f), have = max(want, vPx * 1.1);
    c = mix(GOLD, HOT, f) * (exp(-pow(d / have, 2.0)) * 5.0 * want / have + pow(max(0.0, 1.0 - d / uReach), 5.0) * 0.40 * f) * f;
  } else {
    float heat = exp(-age * 2.4);
    float off = 1.0 - smoothstep(vGone, vGone + 0.6, uT);
    float thin = mix(0.45, 1.0, off);
    // a live wire: the brightness runs along it and never sits still
    float at = mix(vTa, vTb, k);
    float shimmer = 0.80 + 0.13 * sin(at * 61.0 - uT * 5.0) + 0.09 * sin(at * 173.0 + uT * 8.3);
    float z = d / (w * thin);
    c = (GOLD * exp(-z * z * 0.62) * 1.5 + mix(GOLD, HOT, 0.75) * exp(-z * z * 2.2) * mix(2.6, 5.5, heat)) * shimmer;
    c += GOLD * pow(max(0.0, 1.0 - d / uReach), 4.0) * (0.17 + 0.5 * heat);
    c *= off * uShow;
  }
  gl_FragColor = vec4(c * edge, 0.0);
}`, kt = `
attribute vec4 aP; // xyz, birth
attribute vec4 aR; // random
attribute float aKind; // 0 thrown off while writing, 1 what the letters become, above 2 a glint on the wire until that second
uniform float uT, uVh;
varying vec2 vP; varying float vLen, vR, vI, vHeat;
vec3 path(float t) {
  float th = aR.x * 6.2831853, z = aR.y * 2.0 - 1.0, q = sqrt(1.0 - z * z);
  vec3 dir = vec3(cos(th) * q, z, sin(th) * q);
  if (aKind > 2.0) return aP.xyz + dir * 0.0075 * aR.z;
  if (aKind < 0.5) {
    float tau = 0.22, k = 1.0 - exp(-t / tau);
    vec3 p = aP.xyz + dir * mix(0.12, 0.62, aR.z * aR.z) * tau * k;
    p.y -= 0.42 * t * t;
    return p;
  }
  float k = 1.0 - exp(-t / 0.7);
  vec3 p = aP.xyz + dir * vec3(1.0, 0.7, 1.0) * mix(0.02, 0.13, aR.z) * k;
  p.x += 0.020 * sin(t * 2.1 + aR.x * 40.0) * k;
  p.z += 0.016 * cos(t * 1.7 + aR.y * 40.0) * k;
  p.y += 0.035 * k - 0.045 * t * t * (0.5 + aR.w);
  return p;
}
void main() {
  float life = aKind < 0.5 ? mix(0.22, 0.75, aR.w) : mix(0.8, 2.3, aR.w);
  float t = uT - aP.w, s = aKind > 2.0 ? clamp(t / (aKind - aP.w), 0.0, 1.0) : t / life;
  if (s <= 0.0 || s >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec4 a = modelViewMatrix * vec4(path(max(0.0, t - (aKind < 0.5 ? 0.022 : 0.010))), 1.0), b = modelViewMatrix * vec4(path(t), 1.0);
  float px = 1.0 / (projectionMatrix[1][1] * 0.5 * uVh / max(-b.z, 0.05));
  float r = aKind < 0.5 ? mix(0.0009, 0.0018, aR.z) : mix(0.0012, 0.0030, aR.z * aR.y);
  float rr = max(r, px * 0.7);
  float tw = aKind < 0.5 ? 1.0 : 0.25 + 0.75 * pow(0.5 + 0.5 * sin(uT * (7.0 + 9.0 * aR.x) + aR.y * 60.0), 2.0);
  vI = min(1.0, (r * r) / (rr * rr) * 1.6) * tw * (aKind < 0.5 ? pow(1.0 - s, 1.3) : smoothstep(0.0, 0.08, s) * pow(1.0 - s, 1.4));
  if (aKind > 2.0) vI = min(1.0, (r * r) / (rr * rr) * 1.6) * 1.5 * pow(0.5 + 0.5 * sin(uT * (2.0 + 4.0 * aR.x) + aR.y * 60.0), 14.0) * smoothstep(0.0, 0.05, s);
  vHeat = 1.0 - s;
  vec2 d = b.xy - a.xy; float l = length(d);
  vec2 u = l > 1e-6 ? d / l : vec2(1.0, 0.0), n = vec2(-u.y, u.x);
  float along = position.x > 0.0 ? 1.0 : 0.0, R = rr * 3.2;
  vec4 m = mix(a, b, along);
  m.xy += u * (along * 2.0 - 1.0) * R + n * position.y * 2.0 * R;
  vP = vec2(along * l + (along * 2.0 - 1.0) * R, position.y * 2.0 * R);
  vLen = l; vR = rr;
  gl_Position = projectionMatrix * m;
}`, Ft = `
${tt}
varying vec2 vP; varying float vLen, vR, vI, vHeat;
void main() {
  float d = length(vec2(vP.x - clamp(vP.x, 0.0, vLen), vP.y)) / vR;
  float tail = mix(0.12, 1.0, clamp(vP.x / max(vLen, 1e-5), 0.0, 1.0)); // brightest at the front
  float a = (exp(-d * d * 1.2) + 0.10 * exp(-d * 1.1)) * (vLen > vR ? tail : 1.0);
  gl_FragColor = vec4(mix(GOLD, HOT, vHeat) * a * smoothstep(3.2, 2.2, d) * vI * 5.0, 0.0);
}`, Ut = `
uniform float uSize; varying vec2 vUv;
void main() { vUv = position.xy * 2.0; vec4 m = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); m.xy += position.xy * uSize; gl_Position = projectionMatrix * m; }`, Ct = `
uniform vec3 uColor; uniform float uPoint; varying vec2 vUv;
void main() {
  float r = length(vUv);
  float halo = (exp(-r * 4.6) - 0.01) * smoothstep(1.0, 0.45, r);
  float core = exp(-r * r * 420.0) * 9.0 + exp(-r * r * 60.0) * 0.55;
  float ray = (exp(-abs(vUv.y) * 90.0) * exp(-abs(vUv.x) * 7.0) + exp(-abs(vUv.x) * 90.0) * exp(-abs(vUv.y) * 7.0)) * 0.9;
  float v = mix(halo, core + halo * 0.10 + ray * smoothstep(1.0, 0.3, r), uPoint);
  gl_FragColor = vec4(uColor * v, 0.0);
}`, Ne = {
  transparent: !0,
  depthWrite: !1,
  blending: 5,
  blendSrc: 201,
  blendDst: 201
};
async function Et(t) {
  const a = t.quality.reducedMotion, c = yt(t), r = Mt(t), m = new Je();
  m.name = "midnight", m.visible = !1, t.scene.add(m);
  let i = ze, n = ze.T, o = [Ze()], u = 150;
  const y = 110, h = () => u + o.reduce((e, s) => e + s.length + y, 0);
  let x = h();
  const v = (e, s) => {
    const l = new oe(new Float32Array(e * s), s);
    return l.setUsage($e), l;
  };
  let C = v(x, 4), F = v(x, 4), L = v(x, 4), b = de();
  b.setAttribute("aA", C), b.setAttribute("aB", F), b.setAttribute("aK", L);
  const p = new xe({
    uniforms: {
      uT: { value: 0 },
      uCore: { value: 36e-4 },
      uReach: { value: 0.045 },
      uShow: { value: 1 },
      uVh: { value: 800 },
      uFade: { value: 5 }
    },
    vertexShader: Pt,
    fragmentShader: St,
    transparent: !0,
    depthWrite: !1,
    blending: 5,
    blendEquation: 104,
    blendEquationAlpha: 100,
    blendSrc: 201,
    blendDst: 201,
    blendSrcAlpha: 200,
    blendDstAlpha: 201
  }), j = new fe(b, p);
  j.onBeforeRender = (e) => {
    p.uniforms.uVh.value = Pe(e);
  };
  const H = a ? 0 : zt[t.quality.tier], B = v(Math.max(1, H), 4), X = v(Math.max(1, H), 4), ne = v(Math.max(1, H), 1);
  for (let e = 0; e < X.array.length; e++) X.array[e] = Math.random();
  const V = de();
  V.setAttribute("aP", B), V.setAttribute("aR", X), V.setAttribute("aKind", ne), V.instanceCount = H;
  const N = new xe({
    uniforms: {
      uT: { value: 0 },
      uVh: { value: 800 }
    },
    vertexShader: kt,
    fragmentShader: Ft,
    ...Ne
  }), Y = new fe(V, N);
  Y.onBeforeRender = (e) => {
    N.uniforms.uVh.value = Pe(e);
  };
  const ie = new ut(1, 1), f = (e, s) => new fe(ie, new xe({
    uniforms: {
      uSize: { value: e },
      uColor: { value: new ge(0, 0, 0) },
      uPoint: { value: s }
    },
    vertexShader: Ut,
    fragmentShader: Ct,
    ...Ne
  })), P = f(0.3, 1), T = f(1.35, 0), S = (e) => e.material.uniforms.uColor.value;
  [
    j,
    Y,
    T,
    P
  ].forEach((e, s) => {
    e.frustumCulled = !1, e.renderOrder = 22 + s, m.add(e);
  });
  const W = t.camera, R = new K(), Q = new K(0, 2.2, 0);
  let O = 0, le = 0.1, Ve = 0;
  function at(e) {
    i = e, n = {
      ...ze.T,
      write: e.titles[0].write,
      done: e.titles[e.titles.length - 1].done,
      gone: e.titles[e.titles.length - 1].gone,
      ...e.T
    }, o = e.titles.map((s) => s.strokes ? Rt(s.strokes, s.slant ?? 0) : Ze()), p.uniforms.uFade.value = e.fade ?? 5, u = e.frame ? 520 : 150, !(h() <= x) && (x = h(), b.dispose(), b = de(), j.geometry = b, C = v(x, 4), F = v(x, 4), L = v(x, 4), b.setAttribute("aA", C), b.setAttribute("aB", F), b.setAttribute("aK", L));
  }
  const _e = new K(1e9, 0, 0), Se = 0.98, nt = 1.16, ye = (e, s, l) => {
    const w = O + e * le / Se;
    return l.set(Math.sin(w) * Se, nt + s * le, Math.cos(w) * Se);
  }, g = [], ue = (e, s, l = "trail") => g.push({
    p: e,
    t: s,
    k: l,
    w0: 1,
    w: 1,
    gone: 0,
    n: -1
  });
  function ot(e, s) {
    let l = 0.02, w = 0.142;
    const E = (k) => {
      le = k;
      let D = 0, I = 0;
      for (let ae = 0; ae < e.length; ae += 3)
        ye(e[ae].x, e[ae].y, R).project(s), D = Math.max(D, Math.abs(R.x)), I = Math.max(I, Math.abs(R.y));
      return D < 0.86 && I < (i.high ?? 0.62);
    };
    if (E(w)) l = w;
    else for (let k = 0; k < 12; k++) {
      const D = (l + w) / 2;
      E(D) ? l = D : w = D;
    }
    return l;
  }
  function ke() {
    var e, s;
    Ve = W.aspect;
    const l = ((e = (s = i).frame) === null || e === void 0 ? void 0 : e.call(s)) ?? W;
    l.updateMatrixWorld(), l.getWorldPosition(R), _e.copy(R), O = Math.atan2(R.x, R.z);
    const w = o.map((M) => ot(M, l));
    le = w[0];
    const E = o[0], k = i.soft ?? 0, D = ve(le / 0.1, 0.62, 1.15);
    p.uniforms.uCore.value = 37e-4 * D, g.length = 0;
    const I = ye(E[0].x, E[0].y, new K());
    if (!a) {
      const M = Math.round(u * (i.frame ? 0.7 : 0.8)), U = i.turns ?? 2.3;
      for (let q = 0; q <= M; q++) {
        const te = q / M, pe = J(i.from ?? 0.1, Q.y + 0.02, te), qe = J(0.98, 0.1, Math.pow(te, 0.92)) + 0.03 * Math.sin(te * 9), je = O + 0.5 - (1 - te) * U * Math.PI * 2;
        ue(new K(Math.sin(je) * qe, pe, Math.cos(je) * qe), J(n.up, n.top, Be(te, k)));
      }
      const A = g[g.length - 1].p, z = u - M, G = A.clone().add(new K(Math.sin(O) * 0.35, 0.3, Math.cos(O) * 0.35)), $ = I.clone().add(new K(Math.sin(O - 1.2) * 0.22, 0.42, Math.cos(O - 1.2) * 0.22)), ce = new He(A.clone(), G, $, I);
      n.leave && ue(A.clone(), n.leave, "none");
      for (let q = 1; q <= z; q++) {
        const te = q / z;
        ue(ce.getPoint(te), J(n.leave ?? n.top + 0.12, n.write, Be(te, k)));
      }
    }
    const ae = !!i.frame;
    i.titles.forEach((M, U) => {
      const A = o[U];
      if (le = w[U], U && !a) {
        const z = g[g.length - 1].p, G = ye(A[0].x, A[0].y, new K()), $ = M.write - 1.5, ce = new He(z.clone(), z.clone().add(new K(Math.sin(O) * 0.3, 0.5, Math.cos(O) * 0.3)), G.clone().add(new K(Math.sin(O - 1.2) * 0.25, 0.42, Math.cos(O - 1.2) * 0.25)), G);
        ue(z.clone(), $, "none");
        for (let q = 1; q < y; q++) ue(ce.getPoint(q / 109), J($, M.write, Be(q / 109, k)));
      }
      A.forEach((z, G) => {
        ue(ye(z.x, z.y, new K()), J(M.write, M.done, z.t), G && z.ink ? "ink" : "none");
        const $ = g[g.length - 1];
        $.n = U, $.w0 = G ? A[G - 1].w : 1, $.w = z.w, $.gone = it(z, G, M.gone);
      });
    });
    let se = 0;
    const re = [];
    function it(M, U, A) {
      return A + (M.x / 14 + 0.5) * 0.55 + (0.5 + 0.3 * Math.sin(U * 0.61) + 0.2 * Math.sin(U * 0.23 + 1)) * 0.45;
    }
    for (let M = 1; M < g.length; M++) {
      const U = g[M - 1], A = g[M], z = A.k === "ink";
      if (A.k === "none") continue;
      const G = ae && z ? i.titles[A.n].write - 1 : -1;
      C.setXYZW(se, U.p.x, U.p.y, U.p.z, a ? G : U.t), F.setXYZW(se, A.p.x, A.p.y, A.p.z, a ? G + 0.1 : A.t), L.setXYZW(se, A.w0, A.w, z ? 0 : 1, a ? ae ? i.titles[A.n].gone + 0.1 : 1e5 : A.gone), z && re.push({
        a: M,
        g: A.gone
      }), se++;
    }
    b.instanceCount = se, C.needsUpdate = F.needsUpdate = L.needsUpdate = !0;
    for (let M = 0; M < H; M++) {
      const U = M < H * 0.42, A = M > H * 0.86;
      let z, G = 0, $ = 1;
      if (U)
        z = 1 + (Math.random() * (g.length - 1) | 0), g[z].k === "none" && (z = 1);
      else {
        const pe = re[Math.random() * re.length | 0];
        z = pe.a, G = A ? g[z].t : pe.g + Math.random() * 0.45, A && ($ = pe.g);
      }
      const ce = g[z - 1], q = g[z], te = Math.random();
      U && (G = J(ce.t, q.t, te)), R.lerpVectors(ce.p, q.p, te), B.setXYZW(M, R.x, R.y, R.z, G), ne.setX(M, U ? 0 : $);
    }
    B.needsUpdate = ne.needsUpdate = !0;
  }
  function Ge(e, s) {
    let l = 0, w = g.length - 1;
    if (e <= g[0].t) return s.copy(g[0].p);
    if (e >= g[w].t) return s.copy(g[w].p);
    for (; w - l > 1; ) {
      const E = l + w >> 1;
      g[E].t <= e ? l = E : w = E;
    }
    return s.lerpVectors(g[l].p, g[w].p, ve((e - g[l].t) / Math.max(1e-5, g[w].t - g[l].t), 0, 1));
  }
  let _ = -1, be = null, Me = null, me = null, he = 1, ee = -1, Ae = 0, Fe = !1, Ue = !1;
  const Te = Z.uAmbient.value.clone(), Ce = new ge(), Ke = new ge(0.016, 95e-4, 35e-4);
  function Oe(e) {
    m.visible = e >= 0 && e < n.end + 1.5, p.uniforms.uT.value = N.uniforms.uT.value = e;
    let s, l = 9, w, E;
    if (a && i.frame) {
      s = Math.max(he, d(0, 2, e));
      const k = i.titles.reduce((D, I) => Math.max(D, d(I.write, I.write + 1.4, e) * (1 - d(I.gone - 1.2, I.gone, e))), 0);
      p.uniforms.uShow.value = k, E = k, w = 1 - 0.34 * d(n.write - 1, n.write + 1, e) * (1 - d(n.gone - 1, n.gone + 0.6, e)), S(P).setRGB(0, 0, 0), S(T).setRGB(0, 0, 0);
    } else if (a) {
      s = Math.max(he, d(0, 1.5, e)), w = J(1, 0.72, d(0.5, 2, e)) + 0.34 * d(7.8, 9.6, e), p.uniforms.uShow.value = d(1.4, 3, e) * (1 - d(7.8, 9.4, e)), S(P).setRGB(0, 0, 0);
      const k = 0.3 * d(0.8, 2.4, e) * (1 - 0.7 * d(7.8, 9.6, e));
      S(T).setRGB(k, k * 0.52, k * 0.17), E = d(1.4, 3, e) * (1 - d(7.8, 9.4, e));
    } else {
      s = e < n.up ? J(he, 0, d(0, n.dark, e)) : 1, e >= n.up && e < n.top + 0.25 && (l = e < n.top ? Ge(e, R).y - 0.02 : J(2.2, 3.4, (e - n.top) / 0.25)), w = 1 + d(n.up, n.top, e) * 0.3 * (1 - d(n.top + 0.1, n.write + 0.5, e)) - 0.6 * d(n.top + 0.2, n.write + 0.7, e) * (1 - d(n.gone, n.end, e)) + 0.08 * d(n.gone, n.end, e), p.uniforms.uShow.value = 1;
      let k = d(n.ignite, n.ignite + 0.3, e);
      i.titles.forEach((ae, se) => {
        const re = i.titles[se + 1];
        k *= 1 - d(ae.done, ae.done + 0.45, e) + (re ? d(re.write - 1.7, re.write - 1.1, e) : 0);
      });
      const D = k * (0.86 + 0.14 * Math.sin(e * 41) * Math.sin(e * 23.7));
      S(P).setRGB(D, D * 0.74, D * 0.42), g.length && Ge(e, P.position);
      const I = 0.52 * Math.exp(-Math.pow((e - n.top - (i.flare ? i.flare * 0.35 : 0.12)) / (i.flare ?? 0.34), 2)) + 0.17 * d(n.top, n.top + 0.5, e) * (1 - 0.65 * d(n.gone, n.end + 1, e));
      S(T).setRGB(I, I * 0.52, I * 0.17), E = k * 0.55 + d(n.write, n.done, e) * (1 - d(n.gone, n.end - 0.3, e)) * 0.6;
    }
    Z.uPower.value = s, Z.uFront.value = l, Z.uBoost.value = w, T.position.copy(Q), Ce.copy(Ke).multiplyScalar(ve(E, 0, 1)), Z.uAmbient.value.copy(Te).add(Ce);
  }
  function De() {
    he = Z.uPower.value, ee < 0 && Te.copy(Z.uAmbient.value), ee = -1, Fe = Ue = !1, _ = 0, ke();
  }
  function Ie() {
    _ = -1, m.visible = !1, Z.uFront.value = 9, Z.uPower.value = 1, he < 0.5 && t.bus.emit("power", {
      on: !0,
      instant: !0
    }), ee = 0, Ae = 1;
    const e = Me;
    Me = null, me = null, e == null || e();
  }
  return {
    snow: c,
    sparkles: r,
    get playing() {
      return _ >= 0;
    },
    get time() {
      return _;
    },
    title(e) {
      return g.filter((s) => s.n === e).map((s) => s.p);
    },
    shake(e = 0.7) {
      const s = ft.uShake.value, l = e * ve(1.15 - s, 0.12, 1);
      vt(a ? l * 0.25 : l * 0.8), c.burst(0.35 + 0.75 * l), t.bus.emit("shake", { strength: l }), t.bus.emit("sound", {
        name: "jingle",
        gain: 0.35 + 0.65 * l
      }), t.bus.emit("sound", {
        name: "snow",
        gain: 0.3 + 0.4 * l
      });
    },
    midnight(e = ze) {
      return me || (at(e), me = new Promise((s) => {
        Me = s;
        const l = () => {
          document.removeEventListener("visibilitychange", w), De(), t.bus.emit("midnight", {}), t.bus.emit("sound", { name: "midnight" });
        }, w = () => {
          document.hidden || (document.removeEventListener("visibilitychange", w), setTimeout(l, 350));
        };
        document.hidden ? document.addEventListener("visibilitychange", w) : l();
      }), me);
    },
    seek(e) {
      if (be = e, e === null) {
        _ >= 0 && !Me && Ie();
        return;
      }
      _ < 0 && De(), _ = e, Oe(e);
    },
    update(e, s) {
      const l = Math.min(s, 0.1);
      if (_ >= 0) {
        be === null ? _ += l : _ = be, (!i.frame && _ < n.up && _e.distanceTo(W.getWorldPosition(R)) > 0.04 || Math.abs(W.aspect - Ve) > 0.01) && ke(), W.getWorldPosition(R);
        const w = Math.atan2(R.x, R.z) - O, E = Math.atan2(Math.sin(w), Math.cos(w));
        m.rotation.y = i.frame ? 0 : E - ve(E, -0.1, 0.1), Oe(_), !Ue && _ > n.top - 0.5 && (Ue = !0, c.fall(!0, 0.62)), !Fe && _ > n.top && _ < n.top + 1 && (Fe = !0, r.emit(Q, {
          count: a ? 0 : 26,
          spread: 0.3,
          size: 9e-3,
          life: 1.7,
          rise: -0.05,
          over: 0.3
        })), _ >= n.end && be === null && Ie();
      } else ee >= 0 && (ee += l, Ae = 1 - d(150, 200, ee), Z.uBoost.value = 1 + 0.08 * Ae, Z.uAmbient.value.copy(Te).add(Ce.copy(Ke).multiplyScalar(0.35 * Ae * d(0, 3, ee))), ee - l < 0.01 && c.fall(!0, 0.34), ee > 140 && c.fall(!1), ee > 200 && (ee = -1, Z.uBoost.value = 1, Z.uAmbient.value.copy(Te)));
      c.update(e, s), r.update(e, s);
    },
    dispose() {
      m.removeFromParent(), [
        b,
        V,
        ie
      ].forEach((e) => e.dispose()), [
        p,
        N,
        P.material,
        T.material
      ].forEach((e) => e.dispose()), c.dispose(), r.dispose();
    }
  };
}
export {
  bt as createSparkles,
  Et as default,
  Mt as sparklesFor
};
