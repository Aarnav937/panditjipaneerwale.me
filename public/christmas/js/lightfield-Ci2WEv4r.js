import { An as h, K as b, Z as w, b as L, f as V, p as m, xn as T, xt as C } from "./three.core-Cu-uvPdq.js";
function S() {
  const r = new Uint8Array(73728);
  for (let a = 0; a < 24; a++) for (let u = 0; u < 32; u++) for (let c = 0; c < 24; c++) {
    const n = ((c + 0.5) / 24 - 0.5) * 2.4, i = (u + 0.5) / 32 * 2.6 - 0.1, M = ((a + 0.5) / 24 - 0.5) * 2.4, f = Math.hypot(n, M), v = Math.max(0.02, 0.74 * (1 - (i - 0.32) / 1.8)), d = i > 0.3 && i < 2.1, x = d ? Math.abs(f - v) : Math.hypot(Math.max(0, f - 0.6), Math.min(Math.abs(i - 0.3), Math.abs(i - 2.1))), y = 0.5 / (1 + x * x * 14), s = (a * 32 * 24 + u * 24 + c) * 4;
    r[s] = r[s + 1] = y * 255, r[s + 2] = d ? 255 * Math.min(1, Math.max(0.08, (f - v * 0.35) / (v * 0.6))) : 255, r[s + 3] = 0;
  }
  return g(r, [
    24,
    32,
    24
  ]);
}
function g(e, o) {
  const t = new L(e, o[0], o[1], o[2]);
  return t.format = C, t.type = T, t.minFilter = t.magFilter = b, t.wrapS = t.wrapT = t.wrapR = V, t.unpackAlignment = 1, t.needsUpdate = !0, t;
}
var A = {
  candy: 0,
  ice: 1,
  aurora: 2
}, l = {
  uVol: { value: S() },
  uVolMin: { value: new h(-1.2, -0.1, -1.2) },
  uVolExt: { value: new h(2.4, 2.6, 2.4) },
  uTime: { value: 0 },
  uModeA: { value: 0 },
  uModeB: { value: 0 },
  uModeMix: { value: 1 },
  uPower: { value: 1 },
  uFront: { value: 9 },
  uBoost: { value: 1 },
  uAmbient: { value: new m(0.012, 0.014, 0.022) }
};
function P(e) {
  l.uVol.value.dispose(), l.uVol.value = g(e.data, e.size), l.uVolMin.value.copy(e.min), l.uVolExt.value.copy(e.extent);
}
var z = `
#ifndef LIGHTFIELD
#define LIGHTFIELD
precision highp sampler3D;
uniform sampler3D uVol;
uniform vec3 uVolMin, uVolExt;
uniform float uTime, uModeA, uModeB, uModeMix, uPower, uFront, uBoost;
uniform vec3 uAmbient;

/** magenta back to green through violet and teal, never through grey */
vec3 lfReturn(float j, vec3 g, vec3 t, vec3 v, vec3 m) {
  return j < 1.0 ? mix(m, v, smoothstep(0.0, 1.0, j)) : j < 2.0 ? mix(v, t, smoothstep(0.0, 1.0, j - 1.0)) : mix(t, g, smoothstep(0.0, 1.0, j - 2.0));
}
vec3 lfAurora(vec3 p, float set) {
  float a = atan(p.z, p.x);
  float ax = smoothstep(0.0, 0.45, length(p.xz)); // no pinwheel where surfaces cross the axis
  float w = p.y * 2.1 + (sin(a * 2.0 + uTime * 0.23) * 0.7 + sin(a - uTime * 0.31 + p.y * 1.7) * 0.8) * ax + uTime * 0.16 + set * 0.55;
  float k = fract(w * 0.25) * 4.0;
  vec3 g = vec3(0.10, 0.95, 0.38), t = vec3(0.04, 0.72, 0.80), v = vec3(0.46, 0.20, 1.00), m = vec3(1.00, 0.24, 0.62);
  vec3 c = k < 1.0 ? mix(g, t, smoothstep(0.0, 1.0, k)) : k < 2.0 ? mix(t, v, smoothstep(0.0, 1.0, k - 1.0))
         : k < 3.0 ? mix(v, m, smoothstep(0.0, 1.0, k - 2.0)) : lfReturn((k - 3.0) * 3.0, g, t, v, m);
  return c * 1.25;
}
vec3 lfMode(float mode, vec3 p, float set) {
  if (mode < 0.5) return set < 0.5 ? vec3(1.00, 0.10, 0.055) * 1.15 : vec3(1.00, 0.66, 0.34);
  if (mode < 1.5) return set < 0.5 ? vec3(0.86, 0.94, 1.00) : vec3(0.36, 0.64, 1.00);
  return lfAurora(p, set);
}
/** Light a bulb throws, as opposed to how it looks: green needles reflect little red, so painted red bulbs light weakly and warmly. */
vec3 lfCast(float mode, vec3 p, float set) {
  if (mode < 0.5 && set < 0.5) return vec3(1.00, 0.30, 0.09) * 0.42;
  return lfMode(mode, p, set);
}
vec3 bulbColor(vec3 p, float set);
vec3 castColor(vec3 p, float set, float near) {
  vec3 c = lfCast(uModeA, p, set);
  if (uModeMix < 0.999) c = mix(lfCast(uModeB, p, set), c, uModeMix);
  return mix(c, bulbColor(p, set), smoothstep(0.80, 1.0, near) * 0.7);
}
/** colour of the bulbs of one set around p */
vec3 bulbColor(vec3 p, float set) {
  vec3 c = lfMode(uModeA, p, set);
  if (uModeMix < 0.999) c = mix(lfMode(uModeB, p, set), c, uModeMix);
  return c;
}
/** 0..1+: power, switch-on wave, slow breathing */
float bulbLevel(vec3 p) {
  float w = 1.0 - smoothstep(uFront - 0.10, uFront + 0.02, p.y);
  float flash = exp(-pow((p.y - uFront) * 7.0, 2.0)) * step(uFront, 5.0) * 0.8;
  float b = 0.93 + 0.07 * sin(uTime * 0.9 + p.x * 5.0 + p.y * 3.0 + p.z * 4.0);
  return uPower * (w + flash) * b * uBoost;
}
vec4 lfSample(vec3 p) { return texture(uVol, (p - uVolMin) / uVolExt); }
/** irradiance arriving at p from the string lights (linear, colour) */
vec3 treeLight(vec3 p) {
  vec4 v = lfSample(p);
  vec3 q = (p - uVolMin) / uVolExt;
  vec3 o = max(vec3(0.0), max(-q, q - 1.0)) * uVolExt;
  float fall = 1.0 / (1.0 + dot(o, o) * 3.0);
  return (v.r * castColor(p, 0.0, v.r) + v.g * castColor(p, 1.0, v.g)) * bulbLevel(p) * fall;
}
/** unit direction toward the brightest nearby bulbs */
vec3 treeLightDir(vec3 p) {
  const float e = 0.045;
  vec4 c = lfSample(p);
  float b = c.r + c.g;
  vec4 x = lfSample(p + vec3(e, 0.0, 0.0)), y = lfSample(p + vec3(0.0, e, 0.0)), z = lfSample(p + vec3(0.0, 0.0, e));
  vec3 g = vec3(x.r + x.g, y.r + y.g, z.r + z.g) - b;
  vec3 toAxis = vec3(-p.x, 0.25 + 0.6 * (1.0 - p.y), -p.z);
  return normalize(g * 8.0 + normalize(toAxis) * 0.35 + 1e-5);
}
float treeOpen(vec3 p) { return lfSample(p).b; }
#endif
`;
function B(e, o = {}) {
  const t = o.gain ?? 1, r = o.wrap ?? 0.35, a = e.onBeforeCompile;
  e.onBeforeCompile = (n, i) => {
    a == null || a.call(e, n, i), Object.assign(n.uniforms, l), n.vertexShader = n.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vLfPos;`).replace("#include <project_vertex>", `#include <project_vertex>
        { vec4 lfP = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          lfP = instanceMatrix * lfP;
        #endif
        vLfPos = (modelMatrix * lfP).xyz; }`), n.fragmentShader = n.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vLfPos;
${z}`).replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
        { vec3 lfN = inverseTransformDirection(normal, viewMatrix);
          vec3 lfL = treeLightDir(vLfPos);
          vec3 lfE = treeLight(vLfPos) * ${t.toFixed(3)};
          float lfD = max(0.0, (dot(lfN, lfL) + ${r.toFixed(3)}) / (1.0 + ${r.toFixed(3)}));
          vec3 lfV = inverseTransformDirection(normalize(vViewPosition), viewMatrix);
          vec3 lfH = normalize(lfL + lfV);
          float lfR = max(0.08, material.roughness);
          float lfS = pow(max(0.0, dot(lfN, lfH)), 2.0 / (lfR * lfR)) * (1.0 - lfR) * 0.9;
          reflectedLight.indirectDiffuse += material.diffuseColor * (lfE * (0.30 + 1.25 * lfD) + uAmbient * (0.6 + 0.4 * lfN.y));
          reflectedLight.directSpecular += lfE * lfS * (material.specularColor + 0.04); }`);
  };
  const u = `lf${t}${r}`, c = e.customProgramCacheKey.bind(e);
  return e.customProgramCacheKey = () => c() + u, e;
}
var p = (e, o, t) => new m().setRGB(e, o, t);
function D(e = new m()) {
  const o = (r) => {
    if (r === 0) return p(1, 0.45, 0.27);
    if (r === 1) return p(0.62, 0.8, 1);
    const a = l.uTime.value * 0.16;
    return p(0.42 + 0.2 * Math.sin(a), 0.5 + 0.2 * Math.sin(a + 2.1), 0.72);
  };
  e.copy(o(l.uModeB.value)).lerp(o(l.uModeA.value), l.uModeMix.value);
  const t = w.clamp((l.uFront.value - 0.3) / 1.9, 0, 1);
  return e.multiplyScalar(l.uPower.value * t * l.uBoost.value);
}
export {
  B as a,
  D as i,
  z as n,
  P as o,
  A as r,
  l as t
};
