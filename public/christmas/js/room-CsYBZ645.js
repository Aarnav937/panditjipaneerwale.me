import { An as y, K as U, _n as K, a as j, et as H, i as J, in as N, jn as Q, mt as k, o as X, p as A, pn as R, q as Y } from "./three.core-Cu-uvPdq.js";
import { i as Z, n as ee, t as D } from "./lightfield-Ci2WEv4r.js";
var n = {
  half: 4.5,
  height: 3,
  eye: 1.2,
  window: {
    x: -2.25,
    width: 2.1,
    sill: 0.72,
    head: 2.56,
    z: -4.5
  }
}, oe = {
  tree: 0.045,
  treeCeiling: 0.018,
  treeFloor: 0.053,
  poolFar: 0.38,
  moon: 6.2,
  moonCeiling: 2.6,
  moonFloor: 1.4,
  moonOff: 0.7,
  grey: 0.55,
  outside: 0.13,
  sheen: 0.24,
  snow: 0.13,
  dust: 0.08
}, f = [
  0.39501953125,
  0.455078125,
  0.478515625,
  0.625
], te = {
  autumn: [
    1.05,
    0.99,
    0.92
  ],
  blush: [
    1.05,
    0.97,
    1
  ],
  golden: [
    1.05,
    1,
    0.9
  ],
  silver: [
    0.97,
    1,
    1.05
  ],
  rainbow: [
    1,
    1,
    1
  ],
  sunset: [
    1.06,
    0.96,
    0.96
  ]
}, I = `
vec2 panoUv(vec3 p) { vec3 d = normalize(p - vec3(0.0, ${n.eye.toFixed(2)}, 0.0)); return vec2(0.5 + atan(d.x, -d.z) * 0.15915494, 0.5 + asin(clamp(d.y, -1.0, 1.0)) * 0.31830989); }
uniform sampler2D tGlass;
/* how much open glass is seen at a point of the window plane: frame, bars, curtains and plant are cut out */
float glassAt(vec3 p) {
  vec2 q = (panoUv(p) - vec2(${f[0]}, ${f[1]})) / vec2(${f[2] - f[0]}, ${f[3] - f[1]});
  vec2 e = step(vec2(0.0), q) * step(q, vec2(1.0));
  return e.x * e.y * textureLod(tGlass, q, 0.0).r;
}
`, ae = `
varying vec3 vP;
void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`, re = `
precision highp float;
varying vec3 vP;
uniform sampler2D tTree, tMoon, tOut, tFloor, tBoards;
uniform vec3 uAvg, uTint, uMirror;
uniform float uTreeG, uTreeC, uTreeF, uFar, uMoonG, uMoonC, uMoonF, uOut, uSheen, uT;
${ee}
${I}
float h1(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }

/* the tree as one soft glowing cone, seen by a ray: x = brightness, y = height where it is met */
vec2 glowCone(vec3 o, vec3 d, float soft) {
  float k = max(dot(d.xz, d.xz), 1e-4), t = max(0.0, -dot(o.xz, d.xz) / k);
  vec3 q = o + d * t;
  float R = 0.10 + 0.62 * clamp((2.15 - q.y) / 1.75, 0.0, 1.0);
  float m = length(q.xz) / (R * 0.8 + soft * t);
  float v = smoothstep(0.05 - soft * t, 0.6, q.y) * (1.0 - smoothstep(1.7, 2.35 + soft * t, q.y));
  return vec2(exp(-m * m) * v, q.y);
}
void main() {
  vec2 n = vec2(h1(gl_FragCoord.xy), h1(gl_FragCoord.yx + 71.3)) - 0.5;
  vec2 uv = panoUv(vP) + n * vec2(0.9 / 2048.0, 0.9 / 1024.0);   /* jitter hides 8-bit steps */
  vec3 tree = pow(textureLod(tTree, uv, 0.0).rgb, vec3(2.4)) * 1.2;
  vec3 moon = pow(textureLod(tMoon, uv, 0.0).rgb, vec3(2.8)) * 0.06 * vec3(0.80, 1.06, 1.20);
  vec3 V = normalize(vP - cameraPosition);
  vec3 col;
  if (vP.y < 0.002) {
    float r = length(vP.xz);
    vec2 fuv = vP.xz / vec2(2.24, 4.48);
    /* planks: crisp by the tree, melting into the soft far floor */
    float far = smoothstep(1.5, 4.2, r);
    vec3 a = texture(tFloor, fuv, far * 2.5).rgb; a = a * a * 2.0;
    float bare = textureLod(tBoards, vec2(uv.x, uv.y * 2.0), 0.0).r;   /* 0 where the picture shows furniture instead of boards */
    bare *= mix(0.62, 1.0, smoothstep(0.0, 0.8, 4.5 - max(abs(vP.x), abs(vP.z))));   /* floor and wall meet softly */
    vec3 wood = mix(vec3(1.0), a, bare * (1.0 - smoothstep(2.6, 4.4, r)));
    float lum = dot(wood, vec3(0.333));
    /* light spilling out of the lowest branches keeps the bulbs' own colours */
    vec3 spill = treeLight(vec3(vP.x, 0.10, vP.z)) * (1.0 - smoothstep(0.5, 1.15, r));
    float pool = mix(uFar, 1.0, exp(-r * r / 3.4));
    float ao = mix(0.55, 1.0, smoothstep(0.05, 0.95, r));
    vec2 e = (vP.xz - vec2(0.0, 0.35)) / vec2(1.15, 1.05);
    ao *= 1.0 - 0.30 * exp(-pow(max(0.0, length(e) - 0.92) * 6.0, 2.0));
    col = (tree * uAvg * mix(uTreeG, uTreeF * pool, bare) + vec3(0.170, 0.122, 0.090) * spill * 0.05) * wood * ao;
    col += moon * mix(uMoonG, uMoonF, bare) * mix(vec3(1.0), wood, 0.85) * mix(ao, 1.0, 0.5);
    /* waxed boards: a soft smear of the glow, stretched toward the viewer */
    vec3 N = normalize(vec3((lum - 1.0) * 0.05, 1.0, 0.0));
    vec3 R = reflect(V, N);
    vec2 g = glowCone(vP, R, 0.10);
    float c = clamp(-V.y, 0.0, 1.0), F = 0.05 + 0.95 * pow(1.0 - c, 4.0);
    float lvl = bulbLevel(vec3(0.0, clamp(g.y, 0.3, 2.0), 0.0));
    vec3 gc = mix(uAvg, (bulbColor(vec3(R.x, g.y, R.z) * vec3(-0.5, 1.0, -0.5), 0.0) + bulbColor(vec3(-R.x, g.y, -R.z), 1.0)) * 0.5 * lvl, 0.5);
    col += gc * g.x * F * uSheen * (0.45 + 0.55 * lum) * ao * bare;
  } else {
    float up = smoothstep(2.90, 3.0, vP.y);
    col = tree * uAvg * mix(uTreeG, uTreeC, up) + moon * mix(uMoonG, uMoonC, up);
    col *= mix(0.72, 1.0, smoothstep(0.0, 0.30, vP.y));
    if (vP.z < -4.49) {
      float glass = glassAt(vP);
      if (glass > 0.002 && V.z < -0.01) {
        vec3 q = vP + V * (10.0 / -V.z);
        vec3 o = pow(texture(tOut, (q.xy - vec2(-17.0, -1.6)) / vec2(22.0, 8.25)).rgb, vec3(2.2));
        /* frost creeping in from the corners of every pane */
        vec2 cell = vec2((vP.x - ${(n.window.x - n.window.width / 2).toFixed(3)}) / ${(n.window.width / 4).toFixed(4)}, (vP.y - ${n.window.sill}) / ${((n.window.head - n.window.sill) / 4).toFixed(4)});
        vec2 f = abs(fract(cell) - 0.5) * 2.0;
        float nz = vn(vP.xy * 26.0) * 0.6 + vn(vP.xy * 61.0) * 0.4;
        float corner = f.x * f.x * f.y * f.y * (fract(cell.y) < 0.5 ? 1.0 : 0.55) * (0.7 + 0.6 * h1(floor(cell) + 3.0));
        float frost = smoothstep(0.22, 0.95, corner + (nz - 0.5) * 0.45);
        o = mix(o, vec3(0.42, 0.56, 0.80) * (0.75 + 0.5 * nz), frost * 0.55) + vec3(0.42, 0.56, 0.80) * frost * uAvg * 0.35;
        /* and the tree itself, faintly, in the dark glass */
        vec2 g = glowCone(vP + vec3(0.0, 0.0, 9.0), vec3(V.xy, V.z), 0.01);
        o *= uOut;
        g = glowCone(vec3(vP.x, vP.y, vP.z + 0.0), vec3(V.x, V.y, -V.z), 0.02);
        o += uAvg * g.x * 0.006;
        col += o * glass;
      }
    }
  }
  col *= uTint;
  /* triangular noise of about one display step, in linear light */
  vec3 s = pow(max(col, vec3(1e-6)), vec3(0.545));
  col += (n.x + n.y) * s * 0.012;
  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`, ne = `
attribute vec4 aSeed;
uniform float uT, uPx, uFall;
varying vec3 vC; varying float vR, vA; varying vec2 vS;
void main() {
  vec3 lo = vec3(-9.5, -1.0, -11.5), sz = vec3(13.5, 5.4, 6.7);
  float sp = mix(0.32, 0.62, aSeed.w) * uFall;
  vec3 p = lo + aSeed.xyz * sz;
  p.y = lo.y + mod(aSeed.y * sz.y - uT * sp, sz.y);
  float w = aSeed.x * 40.0;
  p.x += sin(uT * 0.45 + w) * 0.16 + sin(uT * 0.21 + w * 1.7) * 0.22; p.z += cos(uT * 0.33 + w) * 0.12;
  vR = mix(0.026, 0.075, pow(fract(aSeed.w * 7.3), 2.0));
  vC = p; vA = 0.55 + 0.45 * fract(aSeed.w * 13.7);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float px = 2.0 * vR * projectionMatrix[1][1] * uPx / max(0.1, -mv.z);
  float q = max(px, 2.6); vA *= px * px / (q * q); vR *= q / px;
  gl_PointSize = q;
  /* only what can be seen through the window */
  vec3 d = p - cameraPosition; vec2 hit = cameraPosition.xy + d.xy * ((-4.5 - cameraPosition.z) / d.z);
  vS = hit;
  if (cameraPosition.z < -4.3 || abs(hit.x - ${n.window.x}) > 1.15 || hit.y < 0.65 || hit.y > 2.65) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`, ie = `
precision highp float;
varying vec3 vC; varying float vR, vA; varying vec2 vS;
uniform vec3 uCol, uRight, uUp;
${I}
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0; float d = dot(q, q);
  if (d > 1.0) discard;
  vec3 w = vC + (uRight * q.x - uUp * q.y) * vR, r = w - cameraPosition;
  vec3 hit = cameraPosition + r * ((-4.5 - cameraPosition.z) / r.z);
  float a = (1.0 - d); a *= a * a * vA * smoothstep(0.30, 0.85, glassAt(hit));
  gl_FragColor = vec4(uCol * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`, le = `
attribute vec4 aSeed;
uniform float uT, uPx;
varying float vA;
void main() {
  float a = aSeed.x * 6.2832 + uT * mix(0.010, 0.028, aSeed.w), r = mix(0.72, 1.75, sqrt(aSeed.z));
  float y = 0.15 + 2.2 * fract(aSeed.y + uT * mix(-0.004, 0.006, fract(aSeed.w * 5.1)));
  vec3 p = vec3(cos(a) * r, y, sin(a) * r);
  p += 0.09 * vec3(sin(uT * 0.17 + aSeed.y * 30.0), sin(uT * 0.13 + aSeed.x * 40.0), cos(uT * 0.19 + aSeed.z * 30.0));
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float dist = max(0.05, -mv.z), px = 0.0042 * projectionMatrix[1][1] * uPx / dist, q = max(px, 3.0);
  float edge = smoothstep(0.15, 0.4, y) * (1.0 - smoothstep(1.9, 2.3, y));
  vA = px * px / (q * q) * edge * exp(-(r - 0.7) * 1.3) * (0.45 + 0.55 * sin(uT * mix(0.3, 0.8, aSeed.w) + aSeed.z * 50.0)) * smoothstep(0.25, 0.8, dist);
  gl_PointSize = min(q, 14.0);
}`, se = `
precision highp float; varying float vA; uniform vec3 uCol;
void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float d = 1.0 - dot(q, q); if (d < 0.0) discard;
  gl_FragColor = vec4(uCol * d * d * max(vA, 0.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`, W = {
  transparent: !0,
  depthWrite: !1,
  blending: 5,
  blendSrc: 201,
  blendDst: 201
};
function E(p, x) {
  let g = x;
  const d = () => (g = g * 16807 % 2147483647) / 2147483647, i = new X(), m = new Float32Array(p * 4);
  for (let l = 0; l < m.length; l++) m[l] = d();
  return i.setAttribute("aSeed", new j(m, 4)), i.setAttribute("position", new j(new Float32Array(p * 3), 3)), i;
}
async function ce(p) {
  const { scene: x, renderer: g, bus: d, quality: i } = p, m = new K(), l = async (r, u = !1) => {
    const t = await m.loadAsync(`/christmas/assets/room/${r}.webp`);
    return t.colorSpace = "", t.generateMipmaps = u, t.minFilter = u ? Y : U, t.magFilter = U, u && (t.wrapS = t.wrapT = N, t.anisotropy = Math.min(i.tier === "low" ? 4 : 8, g.capabilities.getMaxAnisotropy())), t;
  }, [P, b, S, _, F, O] = await Promise.all([
    l("tree"),
    l("moon"),
    l("glass"),
    l("outside"),
    l("boards"),
    l("floor", !0)
  ]);
  P.wrapS = b.wrapS = F.wrapS = N;
  const a = new A(), z = new y(1, 1, 1), T = new y(1, 1, 1), h = { value: 0 }, M = { value: 1e3 }, e = oe, G = new R({
    vertexShader: ae,
    fragmentShader: re,
    side: 1,
    depthWrite: !1,
    uniforms: {
      ...D,
      tTree: { value: P },
      tMoon: { value: b },
      tGlass: { value: S },
      tOut: { value: _ },
      tFloor: { value: O },
      tBoards: { value: F },
      uAvg: { value: a },
      uTint: { value: z },
      uT: h,
      uTreeG: { value: 0 },
      uTreeC: { value: 0 },
      uTreeF: { value: 0 },
      uFar: { value: 0 },
      uMoonG: { value: 0 },
      uMoonC: { value: 0 },
      uMoonF: { value: 0 },
      uOut: { value: 0 },
      uSheen: { value: 0 }
    }
  }), L = n.half, c = new H(new J(L * 2, n.height, L * 2).translate(0, n.height / 2, 0), G);
  c.name = "room", c.frustumCulled = !1, c.renderOrder = 50, c.raycast = () => {
  };
  const w = new R({
    vertexShader: ne,
    fragmentShader: ie,
    ...W,
    uniforms: {
      tGlass: { value: S },
      uT: h,
      uPx: M,
      uFall: { value: i.reducedMotion ? 0.35 : 1 },
      uCol: { value: new A() },
      uRight: { value: new y() },
      uUp: { value: new y() }
    }
  }), s = new k(E(i.tier === "low" ? 420 : i.tier === "mid" ? 700 : 950, 4711), w);
  s.name = "window-snow", s.frustumCulled = !1, s.renderOrder = -5, s.raycast = () => {
  };
  const V = new Q();
  s.onBeforeRender = (r, u, t) => {
    r.getCurrentViewport(V), M.value = V.w * 0.5;
    const o = t.matrixWorld.elements;
    w.uniforms.uRight.value.set(o[0], o[1], o[2]), w.uniforms.uUp.value.set(o[4], o[5], o[6]);
  };
  const $ = new R({
    vertexShader: le,
    fragmentShader: se,
    ...W,
    uniforms: {
      uT: h,
      uPx: M,
      uCol: { value: new A() }
    }
  }), v = new k(E(i.tier === "low" ? 26 : 48, 99), $);
  v.name = "dust", v.frustumCulled = !1, v.renderOrder = 30, v.raycast = () => {
  }, v.visible = !i.reducedMotion, x.add(c, s, v);
  const C = d == null ? void 0 : d.on("skin", ({ id: r, instant: u }) => {
    T.fromArray(te[r] ?? [
      1,
      1,
      1
    ]), u && z.copy(T);
  }), B = (r, u) => {
    h.value = r, Z(a);
    const t = a.r * 0.3 + a.g * 0.55 + a.b * 0.15;
    a.r += (t - a.r) * e.grey, a.g += (t - a.g) * e.grey, a.b += (t - a.b) * e.grey, z.lerp(T, 1 - Math.exp(-u * 1.5));
    const o = G.uniforms, q = e.moonOff + (1 - e.moonOff) * Math.min(1, D.uPower.value);
    o.uTreeG.value = e.tree, o.uTreeC.value = e.treeCeiling, o.uTreeF.value = e.treeFloor, o.uFar.value = e.poolFar, o.uMoonG.value = e.moon * q, o.uMoonC.value = e.moonCeiling * q, o.uMoonF.value = e.moonFloor * q, o.uOut.value = e.outside, o.uSheen.value = e.sheen, w.uniforms.uCol.value.setRGB(0.62, 0.78, 1).multiplyScalar(e.snow), $.uniforms.uCol.value.copy(a).multiplyScalar(e.dust);
  };
  return B(0, 1), {
    update: B,
    dispose() {
      C == null || C(), x.remove(c, s, v);
      for (const r of [
        c,
        s,
        v
      ])
        r.geometry.dispose(), r.material.dispose();
      for (const r of [
        P,
        b,
        S,
        _,
        F,
        O
      ]) r.dispose();
    }
  };
}
export {
  n as ROOM,
  oe as ROOM_LOOK,
  ce as default
};
