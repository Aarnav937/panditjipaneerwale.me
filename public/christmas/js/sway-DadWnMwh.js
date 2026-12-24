import { M as x, S as T, nn as M, ot as k } from "./three.core-Cu-uvPdq.js";
var S = 1024, l = new Float32Array(S), y = new Float32Array(S), d = (a) => 0.06 * (1 - Math.exp(-a / 0.06)), n = new T(l, S, 1, M, x);
n.minFilter = n.magFilter = k;
n.needsUpdate = !0;
var u = {
  uSwayT: { value: 0 },
  uShake: { value: 0 },
  uCalm: { value: 1 },
  uDroop: { value: n }
}, g = `
#ifndef SWAY
#define SWAY
uniform float uSwayT, uShake, uCalm;
uniform highp sampler2D uDroop;
vec3 swayOffset(vec3 p) {
  float r = length(p.xz);
  float w = r * r * 0.9 + r * 0.12;
  float a = atan(p.z, p.x + 1e-5);
  vec3 o;
  o.x = sin(uSwayT * 0.55 + p.y * 2.3 + sin(a) * 1.7);
  o.y = sin(uSwayT * 0.71 + p.y * 3.1 + cos(a) * 2.3) * 0.7;
  o.z = cos(uSwayT * 0.47 + p.y * 1.9 + sin(a) * 2.1);
  vec3 q = o * w * 0.0075 * uCalm;
  float lean = p.y * p.y * 0.012;
  vec3 s = vec3(sin(uSwayT * 9.0 + p.y * 1.1), sin(uSwayT * 13.0 + a * 2.0) * 0.8, sin(uSwayT * 7.6 + p.y * 1.7 + 1.0));
  q += s * vec3(w * 0.045 + lean, w * 0.055, w * 0.045 + lean) * uShake;
  return q;
}
vec3 droopOffset(float branch, float s) {
  float d = texelFetch(uDroop, ivec2(int(branch + 0.5), 0), 0).r;
  return vec3(0.0, -d * s * s, 0.0);
}
#endif
`, r = Math.sin, c = Math.cos;
function z(a, t, o = -1, f = 0) {
  const e = u.uSwayT.value, s = u.uShake.value, m = u.uCalm.value, h = Math.hypot(a.x, a.z), i = h * h * 0.9 + h * 0.12, v = Math.atan2(a.z, a.x + 1e-5), p = i * 75e-4 * m, w = a.y * a.y * 0.012;
  return t.set(r(e * 0.55 + a.y * 2.3 + r(v) * 1.7) * p + r(e * 9 + a.y * 1.1) * (i * 0.045 + w) * s, r(e * 0.71 + a.y * 3.1 + c(v) * 2.3) * 0.7 * p + r(e * 13 + v * 2) * 0.8 * i * 0.055 * s, c(e * 0.47 + a.y * 1.9 + r(v) * 2.1) * p + r(e * 7.6 + a.y * 1.7 + 1) * (i * 0.045 + w) * s), o >= 0 && (t.y -= l[o] * f * f), t;
}
function A(a, t, o = !1) {
  a < 0 || a >= 1024 || (y[a] = Math.max(0, t), o && (l[a] = d(y[a]), n.needsUpdate = !0));
}
var C = (a, t, o = !1) => A(a, D(a) + t, o), D = (a) => y[a] ?? 0;
function W(a = 1) {
  u.uShake.value = Math.min(1.2, u.uShake.value + a);
}
function Y(a, t) {
  u.uSwayT.value = a, u.uShake.value *= Math.exp(-t * 1.5), u.uShake.value < 2e-3 && (u.uShake.value = 0);
  let o = !1;
  const f = 1 - Math.exp(-t * 4);
  for (let e = 0; e < S; e++) {
    const s = d(y[e]) - l[e];
    Math.abs(s) > 1e-5 && (l[e] += s * f, o = !0);
  }
  o && (n.needsUpdate = !0);
}
export {
  z as a,
  W as i,
  g as n,
  Y as o,
  C as r,
  u as t
};
