import { An as B, B as Oe, D as be, I as qe, U as Te, a as Q, d as Ae, et as ye, kn as Ge, o as _e, pn as X, pt as Ie, z as E } from "./three.core-Cu-uvPdq.js";
import { n as F, r as Ye, t as f } from "./lightfield-Ci2WEv4r.js";
import { n as Se, t as je } from "./sway-DadWnMwh.js";
var Me = [
  "candy",
  "ice",
  "aurora"
], Y = 8.4, re = 7e-4, ie = `
${Se}
attribute vec3 iPos, iDir;
attribute vec4 iA; // t along the wire, colour set, seed, roll
attribute vec4 iB; // branch a, branch b, s a, s b
attribute float iM;
#ifdef LOD
attribute float iNear; // 1 while the detailed copy is drawn instead
#endif
vec3 attachOffset(vec3 p) {
  return swayOffset(p) + mix(droopOffset(max(iB.x, 0.0), iB.z), droopOffset(max(iB.y, 0.0), iB.w), iM);
}
mat3 frame(vec3 y, float roll) {
  vec3 u = abs(y.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 x = normalize(cross(u, y)), z = cross(x, y);
  float c = cos(roll), s = sin(roll);
  return mat3(x * c + z * s, y, z * c - x * s);
}
uniform float uMorph, uGrow;
float bloomScale(float t) {
  float x = clamp((uMorph * 1.5 - t) / 0.5, 0.0, 1.0);
  if (uGrow < 0.5) return 1.0 - smoothstep(0.0, 0.45, x);
  x = clamp((x - 0.35) / 0.65, 0.0, 1.0);
  float e = 1.0 - pow(1.0 - x, 3.0);
  return e + sin(x * 3.14159) * 0.16 * x;
}
`, se = `
uniform float uTwinkle, uEmber;
float h11(float x) { return fract(sin(x * 91.345) * 47453.5453); }
float twinkle(float seed) {
  return 1.0 + uTwinkle * (0.06 * sin(uTime * (1.1 + seed * 1.9) + seed * 40.0) + 0.05 * sin(uTime * (2.7 + seed * 2.3) + seed * 91.0));
}
/** no two bulbs burn alike: about four to one from the brightest to the dimmest */
float strength(float seed) { return exp2(mix(-1.05, 0.90, h11(seed * 31.7 + 0.3))); }
/** now and then one of them catches the light */
float sparkle(float seed, float odds) {
  float k = uTime * 0.32 + seed * 23.0, x = fract(k) - 0.5;
  return uTwinkle * step(h11(floor(k) + seed * 7.0), odds) * exp(-x * x * 260.0);
}
/** what stays warm for a moment after the light has gone */
float ember(vec3 p) { float e = clamp((uEmber - p.y) / 1.1, 0.0, 1.0); return e * e; }
`, Ne = `
/** what glass sees: a dim room, a moonlit window, the glowing tree */
vec3 roomReflect(vec3 r, vec3 p) {
  vec3 c = mix(vec3(0.016, 0.012, 0.010), vec3(0.010, 0.013, 0.022), r.y * 0.5 + 0.5);
  const vec3 w = vec3(-0.585, 0.390, 0.711);
  float d = dot(r, w);
  if (d > 0.0) {
    vec3 q = r / d - w;
    vec2 a = vec2(dot(q, vec3(0.772, 0.0, 0.635)), dot(q, vec3(0.248, 0.920, -0.302)));
    vec2 e = smoothstep(vec2(0.36, 0.46), vec2(0.18, 0.28), abs(a));
    float bars = mix(0.35, 1.0, smoothstep(0.0, 0.05, abs(a.x)) * smoothstep(0.0, 0.05, abs(a.y - 0.05)));
    c += vec3(0.42, 0.54, 0.80) * 1.5 * e.x * e.y * bars;
  }
  return c + treeLight(p + r * 0.10) * 0.55;
}
`, _ = `
#include <tonemapping_fragment>
#include <colorspace_fragment>
`, Ue = `
${F}
${ie}
${se}
varying vec3 vL, vN, vW, vWN;
varying vec3 vCam, vP, vCol;
varying vec4 vS; // level, set, seed, ember
uniform float uRadius, uSmall;
varying float vSpark, vPaint;
void main() {
  vPaint = step(h11(iA.z * 13.7), 0.42);
  float k = bloomScale(iA.x) * (0.94 + 0.12 * iA.z);
  mat3 R = frame(iDir, iA.w);
  vec3 seat = iPos + attachOffset(iPos);
  // from across the room a bulb keeps a minimum size: about a quarter of a percent of the picture height
  float want = uSmall * distance(cameraPosition, seat) / projectionMatrix[1][1];
  k *= clamp(want / uRadius, 1.0, 2.0);
  vec3 base = seat + iDir * ${(Y * re).toFixed(5)};
  float mm = ${re.toFixed(5)} * max(k, 1e-3);
  vec3 w = base + R * position * mm;
  vL = position; vN = normal; vW = w; vWN = R * normal;
  vCam = transpose(R) * (cameraPosition - base) / mm;
  vP = iPos;
  vCol = bulbColor(iPos, iA.y);
  vS = vec4(bulbLevel(iPos + vec3(0.0, (iA.z - 0.5) * 0.09, 0.0)) * twinkle(iA.z) * strength(iA.z), iA.y, iA.z, ember(iPos));
  vSpark = sparkle(iA.z, 0.16);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  if (k < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  #ifdef LOD
  if (iNear > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  #endif
}`, he = `
${F}
${se}
${Ne}
varying vec3 vL, vN, vW, vWN;
varying vec3 vCam, vP, vCol;
varying vec4 vS;
varying float vSpark, vPaint;
/** distance between the ray (o, d unit) and the segment a-b; y = distance along the ray */
vec3 raySeg(vec3 o, vec3 d, vec3 a, vec3 b) {
  vec3 u = b - a, w = o - a;
  float uu = dot(u, u), ud = dot(u, d), uw = dot(u, w), dw = dot(d, w);
  float s = clamp((uw - ud * dw) / max(uu - ud * ud, 1e-4), 0.0, 1.0);
  float t = s * ud - dw;
  return vec3(length(w + d * t - u * s), t, s);
}
/** a glowing coil round the segment a-b: x = nearest distance to its axis, y = how much of the wire is hit */
vec2 coil(vec3 o, vec3 d, vec3 a, vec3 b, float px) {
  vec3 u = b - a, w = o - a;
  float uu = dot(u, u), ud = dot(u, d), uw = dot(u, w), dw = dot(d, w);
  float s = clamp((uw - ud * dw) / max(uu - ud * ud, 1e-4), 0.0, 1.0);
  vec3 c = w + d * (s * ud - dw) - u * s;
  float D = length(c);
  const float R = 0.46;
  float x = dot(c, normalize(cross(u, d))) / R;
  float solid = (1.0 - smoothstep(R - px, R + px, D)) * 0.62;
  float fine = 0.0;
  if (abs(x) < 1.12) {
    float phi = asin(clamp(x, -1.0, 1.0)), turn = s * sqrt(uu) * 6.28318 / 0.62;
    float w1 = 0.34 + px * 3.0;
    float f1 = abs(fract((turn - phi) / 6.28318) - 0.5) * 6.28318, f2 = abs(fract((turn - 3.14159 + phi) / 6.28318) - 0.5) * 6.28318;
    fine = max(1.0 - smoothstep(w1, w1 + 0.7, f1), 0.6 * (1.0 - smoothstep(w1, w1 + 0.7, f2))) * (1.0 - smoothstep(1.0, 1.12, abs(x)));
    fine = max(fine, 0.30) * (1.0 - smoothstep(R, R + 0.12, D)); // the far turns fill the gaps with light
  }
  return vec2(D, mix(fine, solid * min(1.0, R / px), smoothstep(0.07, 0.17, px)));
}
/** a wire of radius r seen with a pixel footprint px: thin wires dim instead of breaking up */
float wireMask(float d, float r, float px) {
  float w = max(r, px * 0.75);
  return (1.0 - smoothstep(w * 0.55, w * 1.25, d)) * r / w;
}
`, He = `
${he}
void main() {
  vec3 rd = normalize(vL - vCam), N = normalize(vN), WN = normalize(vWN), V = normalize(cameraPosition - vW);
  float ndv = clamp(dot(-rd, N), 0.0, 1.0);
  float px = length(fwidth(vL)) * 0.7;
  float red = 1.0 - vS.y, lv = vS.x * mix(1.0, 0.62, red);
  float fres = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);

  // filament: a little arch of coiled tungsten held by two posts
  vec2 f = vec2(1e3, 0.0), g;
  #if SEGS > 2
  g = coil(vL, rd, vec3(-2.5, 11.4, 0.0), vec3(-1.1, 13.7, 0.5), px); f = vec2(min(f.x, g.x), max(f.y, g.y));
  g = coil(vL, rd, vec3(-1.1, 13.7, 0.5), vec3(1.1, 13.7, -0.5), px); f = vec2(min(f.x, g.x), max(f.y, g.y));
  g = coil(vL, rd, vec3(1.1, 13.7, -0.5), vec3(2.5, 11.4, 0.0), px); f = vec2(min(f.x, g.x), max(f.y, g.y));
  #else
  f = coil(vL, rd, vec3(-2.0, 12.8, 0.0), vec3(2.0, 12.8, 0.0), px);
  #endif
  float d = f.x;
  float post = min(raySeg(vL, rd, vec3(-1.2, 0.0, 0.0), vec3(-2.5, 11.4, 0.0)).x, raySeg(vL, rd, vec3(1.2, 0.0, 0.0), vec3(2.5, 11.4, 0.0)).x);
  vec3 st = raySeg(vL, rd, vec3(0.0), vec3(0.0, 6.0, 0.0));
  float fil = f.y;
  float halo = 1.0 / (1.0 + d * d * 1.5);
  float near = 1.0 / (1.0 + d * d * 0.20);

  vec3 glassTint = mix(vec3(1.0, 0.93, 0.84), vec3(0.70, 0.012, 0.010), red);
  float coat = mix(0.05, 0.66, red);
  float wall = pow(1.0 - ndv, 2.6);
  // the thickness of the glass: a dark outline with a thin bright line just inside it
  float edge = smoothstep(0.42, 0.16, ndv), lineIn = smoothstep(0.36, 0.44, ndv) * smoothstep(0.58, 0.46, ndv);
  float low = mix(0.55, 1.0, smoothstep(0.0, 9.0, vL.y));

  // the glass itself: clear for the warm ones, a red lacquer that glows for the others
  vec3 tone = mix(vCol * vec3(1.0, 0.74, 0.44), vCol * vec3(1.0, 0.32, 0.28), red);
  float body = mix(0.010 + 0.15 * near * near, 0.060 + 0.55 * near * near, red) * low;
  vec3 col = tone * lv * (body + wall * mix(0.20, 0.10, red));
  col += tone * lv * lineIn * 0.05;
  col *= 1.0 - 0.72 * edge;

  // filament and the bloom of light right round it
  float heat = clamp(lv, 0.0, 2.0);
  vec3 hot = mix(vec3(1.0, 0.16, 0.025), vec3(1.0, 0.64, 0.27), smoothstep(0.12, 0.85, heat));
  vec3 through = mix(vec3(1.0), vec3(1.0, 0.20, 0.085), red);
  float afar = smoothstep(0.25, 1.2, px); // when the coil is far below a pixel, its light still has to arrive
  vec3 white = mix(hot, vec3(1.0, 0.86, 0.66), smoothstep(0.3, 1.0, heat));
  col += white * mix(vec3(1.0), vec3(1.0, 0.42, 0.24), red) * heat * fil * 15.0;
  col += hot * through * heat * (halo * halo * mix(2.6, 1.9, red) + halo * 0.10 + afar * near * near * mix(2.2, 1.6, red));
  col += white * mix(vec3(1.0), vec3(1.0, 0.16, 0.07), red) * heat * afar * near * near * near * mix(11.0, 5.0, red);
  col += vec3(1.0, 0.10, 0.012) * mix(1.0, 0.8, red) * vS.w * (1.0 - smoothstep(0.0, 0.5, lv)) * (fil * 3.2 + halo * halo * 0.12);

  // room light on glass, posts and stem
  vec3 amb = uAmbient * 2.2 + treeLight(vP + WN * 0.02) * 0.35;
  col += glassTint * coat * amb * 0.5;
  float metal = wireMask(post, 0.15, px) * (1.0 - fil);
  float cane = 1.0 - smoothstep(1.0, 1.25, st.x);
  float caneEdge = cane * smoothstep(0.65, 1.1, st.x);
  col += (amb * 0.8 + hot * heat * 0.32) * vec3(0.8, 0.76, 0.7) * (metal * 0.8 + cane * 0.10 + caneEdge * 0.25) * mix(1.0, 0.25, red);
  float alpha = max(coat, max(metal * 0.8, caneEdge * 0.3));
  alpha = max(alpha, wall * mix(0.35, 0.9, red));
  alpha = max(alpha, edge * 0.62);
  alpha = max(alpha, near * near * mix(0.12, 0.8, red) * clamp(lv, 0.0, 1.0));

  // painted peppermint twist on some of them
  #ifdef STRIPES
  if (vPaint > 0.5) {
    float a = atan(vL.z, vL.x) / 6.28318 * 3.0 + vL.y * 0.115;
    float sf = abs(fract(a) - 0.5), aa = min(fwidth(a) < 0.5 ? fwidth(a) : 0.02, 0.25);
    float paint = (1.0 - smoothstep(0.155 - aa, 0.155 + aa, sf)) * smoothstep(2.0, 4.0, vL.y) * (1.0 - smoothstep(25.5, 27.5, vL.y));
    vec3 pc = mix(vec3(0.74, 0.022, 0.018), vec3(0.93, 0.88, 0.80), red);
    vec3 warm = vec3(1.0, 0.74, 0.46);
    vec3 pl = pc * (warm * lv * (0.035 + 0.62 * near * near) * low * mix(1.2, 0.8, red) * mix(0.45, 1.0, smoothstep(0.1, 0.6, ndv)) + amb * 0.6);
    col = mix(col, pl, paint * 0.93);
    alpha = mix(alpha, 1.0, paint * 0.95);
  }
  #endif

  // reflections on the outer wall, and a softer one from the inner wall
  vec3 refl = roomReflect(reflect(-V, WN), vW);
  vec3 inner = normalize(2.0 * dot(WN, V) * V - WN); // the far wall is a hollow mirror: same room, upside down
  col += refl * (fres * 0.55 + 0.11) + roomReflect(reflect(-V, inner), vW) * 0.035 * (1.0 - red * 0.7);
  alpha = clamp(alpha + fres * 0.6, 0.0, 1.0);
  gl_FragColor = vec4(col, alpha);
  ${_}
}`, Qe = `
${he}
void main() {
  vec3 rd = normalize(vL - vCam), N = normalize(vN), WN = normalize(vWN), V = normalize(cameraPosition - vW);
  float ndv = clamp(dot(-rd, N), 0.0, 1.0);
  float px = length(fwidth(vL)) * 0.7;
  float lv = vS.x;
  float fres = 0.05 + 0.95 * pow(1.0 - ndv, 5.0);

  // solid clear acrylic: every facet bends the view of the LED its own way
  vec3 r1 = refract(rd, N, 0.69);
  float die = raySeg(vL, r1, vec3(0.0, 3.0, 0.0), vec3(0.0, 4.4, 0.0)).x;
  float axis = raySeg(vL, r1, vec3(0.0, 4.4, 0.0), vec3(0.0, 15.5, 0.0)).x;
  // the ray after one bounce off the far side
  vec3 ex = vL + r1 * (2.0 * max(0.0, -dot(vL.xz, r1.xz)) / max(dot(r1.xz, r1.xz), 0.05));
  vec3 en = -normalize(vec3(ex.x, 0.9, ex.z));
  float ang = atan(ex.z, ex.x) * 1.27324;
  en = normalize(en + 0.35 * vec3(sin(floor(ang) * 2.4), 0.3 * cos(floor(ex.y * 0.42) * 3.1), cos(floor(ang) * 1.7)));
  vec3 r2 = reflect(r1, en);
  float die2 = raySeg(ex, r2, vec3(0.0, 3.0, 0.0), vec3(0.0, 6.0, 0.0)).x;

  float core = wireMask(die, 0.95, px);
  float catchA = 1.0 / (1.0 + die * die * 0.22), catchB = 1.0 / (1.0 + die2 * die2 * 0.35);
  float beam = 1.0 / (1.0 + axis * axis * 1.1);
  float up = exp(-vL.y * 0.055);
  vec3 white = mix(vCol, vec3(1.0), 0.40);
  vec3 col = vCol * lv * (0.025 + 0.26 * beam * up + 0.80 * catchB);
  col += white * lv * (catchA * catchA * 1.0 + smoothstep(0.25, 1.2, px) * beam * (0.9 + beam * 6.5) + core * 4.0 + catchB * catchB * 0.8);
  // light collects in the tip
  col += white * lv * smoothstep(13.0, 18.5, vL.y) * 0.30;
  col += vCol * vS.w * (1.0 - smoothstep(0.0, 0.5, lv)) * (core * 0.5 + catchA * 0.05);

  vec3 R = reflect(-V, WN);
  vec3 seen = treeLight(vP - WN * 0.05 + refract(-V, WN, 0.72) * 0.05) * 0.07 + uAmbient * 0.7;
  col += seen + roomReflect(R, vW) * (fres + 0.05);
  col += vec3(0.85, 0.94, 1.0) * vSpark * (0.25 + lv) * (0.5 + 2.5 * catchB) * 0.9;
  float edge = pow(1.0 - ndv, 1.5);
  gl_FragColor = vec4(col, clamp(0.16 + 0.50 * edge + 0.5 * catchA, 0.0, 1.0));
  ${_}
}`, Xe = `
${he}
void main() {
  vec3 rd = normalize(vL - vCam), N = normalize(vN), WN = normalize(vWN), V = normalize(cameraPosition - vW);
  float ndv = clamp(dot(-rd, N), 0.0, 1.0);
  float lv = vS.x;
  // the LED sits low inside; frosted glass blurs it into a soft bright heart
  vec3 c0 = vec3(0.0, 8.5, 0.0) - vL;
  float d = length(c0 - rd * dot(c0, rd));
  float heart = exp(-d * d * 0.16), wide = exp(-d * d * 0.040);
  float px = length(fwidth(vL));
  vec3 cell = floor(vL * 7.0);
  float g = (h11(cell.x + cell.y * 17.0 + cell.z * 131.0) - 0.5) * (1.0 - smoothstep(0.06, 0.18, px));
  // blasted glass is a shell: light leaves it more softly toward the edge, then catches in its thickness
  float limb = mix(0.34, 1.0, smoothstep(0.0, 0.75, ndv));
  float rim = smoothstep(0.42, 0.10, ndv) * smoothstep(0.0, 0.08, ndv);
  float low = mix(0.50, 1.0, smoothstep(-1.0, 7.0, vL.y)), tip = 1.0 - 0.38 * smoothstep(12.0, 22.0, vL.y);
  vec3 deep = vCol * vCol / max(max(vCol.r, max(vCol.g, vCol.b)), 0.2);
  vec3 col = mix(deep, vCol, wide) * lv * (0.10 + 0.56 * wide) * limb * low * tip;
  col += deep * lv * rim * 0.22;
  col += mix(vCol, vec3(1.0, 0.98, 0.95), 0.40) * lv * (heart * 1.6 + smoothstep(0.25, 1.2, px) * wide * (1.2 + wide * wide * 6.0));
  col *= 1.0 + g * 0.10;
  col += vCol * vS.w * (1.0 - smoothstep(0.0, 0.5, lv)) * heart * 0.25;

  vec3 L = treeLightDir(vP);
  vec3 amb = uAmbient * (1.3 + 0.7 * WN.y) + treeLight(vP + WN * 0.02) * (0.20 + 0.35 * max(0.0, dot(WN, L)));
  col += vec3(0.80, 0.84, 0.88) * amb * 0.5;
  vec3 H = normalize(normalize(vec3(-0.585, 0.390, 0.711)) + V);
  float nh = max(0.0, dot(normalize(WN + g * 0.10), H));
  col += vec3(0.42, 0.54, 0.80) * (pow(nh, 22.0) * 0.22 + pow(nh, 160.0) * 0.30);
  col += roomReflect(reflect(-V, WN), vW) * (0.02 + pow(1.0 - ndv, 4.0) * 0.40);
  gl_FragColor = vec4(col, 0.97);
  ${_}
}`, Ke = `
${F}
${ie}
${se}
varying vec3 vW, vWN, vP;
varying float vY, vLv, vSpark;
void main() {
  // iDir.x = length, iDir.y = thickness (metres), iDir.z = lean
  float k = bloomScale(iA.x);
  vec3 base = iPos + attachOffset(iPos);
  float y = position.y; // 0 at the wire, 1 at the tip
  float rip = 1.0 + 0.16 * sin(y * (17.0 + iA.z * 14.0) + iA.z * 30.0) * smoothstep(0.02, 0.2, y);
  vec3 q = vec3(position.x * rip * iDir.y, -y * iDir.x, position.z * rip * iDir.y) * k;
  float c = cos(iA.w), s = sin(iA.w);
  q.xz = mat2(c, -s, s, c) * q.xz;
  q.xz += vec2(c, s) * iDir.z * y * y * iDir.x * k;
  vec3 n = vec3(normal.x, normal.y * iDir.y / iDir.x, normal.z);
  n.xz = mat2(c, -s, s, c) * n.xz;
  vWN = normalize(n + vec3(0.0, 0.35 * cos(y * (17.0 + iA.z * 14.0) + iA.z * 30.0) * smoothstep(0.02, 0.2, y), 0.0));
  vW = base + q; vP = iPos + q; vY = y;
  vLv = bulbLevel(iPos);
  vSpark = sparkle(iA.z, 0.20) * smoothstep(0.35, 0.0, abs(y - 0.25 - 0.5 * iA.z));
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
  if (k < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`, Ze = `
${F}
${Ne}
varying vec3 vW, vWN, vP;
varying float vY, vLv, vSpark;
void main() {
  vec3 N = normalize(vWN), V = normalize(cameraPosition - vW);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = 0.03 + 0.97 * pow(1.0 - ndv, 5.0);
  // a rod of ice is a strong lens: the scene inside it is flipped side to side and squeezed
  vec3 side = normalize(cross(V, vec3(0.0, 1.0, 0.0)));
  float u = dot(N, side);
  vec3 r = normalize(-V - side * u * 1.5 + vec3(0.0, N.y * 0.4, 0.0));
  vec3 L0 = treeLight(vP), seen = treeLight(vP + r * 0.05 - side * u * 0.03);
  float band = smoothstep(0.55, 0.74, abs(u)) * (1.0 - smoothstep(0.80, 0.95, abs(u)));
  float dark = smoothstep(0.88, 1.0, abs(u));
  // clear in the body, with thin wandering threads of light where the ripples focus it
  float w1 = u * 5.0 + 0.9 * sin(vY * 13.0 + vP.x * 90.0) + 0.5 * sin(vY * 31.0 + vP.z * 70.0);
  float thread = pow(0.5 + 0.5 * sin(w1), 14.0) * (0.35 + 0.65 * sin(vY * 9.0 + vP.y * 50.0) * sin(vY * 9.0 + vP.y * 50.0));
  float knot = pow(max(0.0, N.y), 2.0) * (1.0 - smoothstep(0.03, 0.12, vY));
  vec3 col = seen * (0.018 + 0.20 * band) + L0 * (thread * 0.34 + knot * 0.25);
  col += L0 * smoothstep(0.90, 1.0, vY) * 0.30; // drop at the tip
  col += uAmbient * (0.25 + 1.3 * band) + roomReflect(reflect(-V, N), vP) * (fres * 0.8 + 0.035);
  col += vec3(0.88, 0.95, 1.0) * vSpark * (0.15 + vLv) * (0.4 + 2.4 * (1.0 - smoothstep(0.0, 0.3, abs(u - 0.2))));
  gl_FragColor = vec4(col, clamp(0.10 + 0.22 * band + 0.55 * dark + 0.5 * thread + fres * 0.25, 0.0, 1.0));
  ${_}
}`, ke = `
/** dark green PVC under string light */
vec3 plastic(vec3 albedo, vec3 p, vec3 N, vec3 V, vec3 local, float gloss) {
  vec3 L = treeLightDir(p), E = treeLight(p);
  float o = mix(0.35, 1.0, treeOpen(p));
  float d = max(0.0, (dot(N, L) + 0.35) / 1.35);
  vec3 c = albedo * (E * (0.30 + 1.1 * d) + uAmbient * (1.1 + 0.7 * N.y) * o + local);
  float s = pow(max(0.0, dot(N, normalize(L + V))), gloss);
  c += E * s * 0.10 + local * 0.035;
  vec3 H = normalize(vec3(-0.585, 0.390, 0.711) + V);
  c += vec3(0.42, 0.54, 0.80) * pow(max(0.0, dot(N, H)), gloss * 1.5) * 0.05 * o;
  return c;
}
`, Je = `
${F}
${ie}
varying vec3 vW, vWN, vP, vLight;
varying float vY;
void main() {
  mat3 R = frame(iDir, iA.w);
  vec3 q = R * position * ${re.toFixed(5)};
  vW = iPos + attachOffset(iPos) + q;
  vWN = R * normal; vP = iPos + q; vY = position.y;
  vLight = bulbColor(iPos, iA.y) * bulbLevel(iPos);
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
  #ifdef LOD
  if (iNear > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  #endif
}`, et = `
${F}
${ke}
varying vec3 vW, vWN, vP, vLight;
varying float vY;
void main() {
  vec3 N = normalize(vWN), V = normalize(cameraPosition - vW);
  float lip = smoothstep(7.0, ${Y.toFixed(1)}, vY);
  vec3 c = plastic(vec3(0.0095, 0.0290, 0.0155), vP, N, V, vLight * (0.10 + 0.9 * lip * lip), 28.0);
  gl_FragColor = vec4(c, 1.0);
  ${_}
}`, tt = `
${F}
${Se}
attribute vec3 aT; // strand tangent
attribute vec4 aB; // branch a, branch b, s a, s b
attribute vec4 aX; // side, blend, distance to the nearest bulb (m), its colour set
varying vec3 vP, vV, vSide, vFace, vLight;
varying float vU;
void main() {
  vec3 o = swayOffset(position) + mix(droopOffset(max(aB.x, 0.0), aB.z), droopOffset(max(aB.y, 0.0), aB.w), aX.y);
  vec3 c = position + o, V = normalize(cameraPosition - c);
  vec3 side = normalize(cross(aT, V));
  vec3 w = c + side * aX.x * 0.00092;
  vU = aX.x; vSide = side; vFace = normalize(cross(side, aT)); vV = V; vP = position;
  if (dot(vFace, V) < 0.0) vFace = -vFace;
  vLight = bulbColor(position, aX.w) * bulbLevel(position) * 0.00010 / (aX.z * aX.z + 0.00030);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`, at = `
${F}
${ke}
varying vec3 vP, vV, vSide, vFace, vLight;
varying float vU;
void main() {
  float u = clamp(vU, -1.0, 1.0);
  vec3 N = normalize(normalize(vSide) * u + normalize(vFace) * sqrt(max(0.0, 1.0 - u * u)));
  vec3 c = plastic(vec3(0.0075, 0.0235, 0.0125), vP, N, normalize(vV), vLight, 40.0);
  c *= mix(1.0, 0.45, u * u * u * u);
  gl_FragColor = vec4(c, 1.0);
  ${_}
}`, ot = `
${F}
${ie}
${se}
uniform float uHalo;
varying vec2 vQ;
varying vec3 vC;
varying float vStar;
void main() {
  vec3 base = iPos + attachOffset(iPos) + iDir * 0.0140;
  vec3 toCam = cameraPosition - base;
  float dist = length(toCam);
  toCam /= dist;
  float lv = bulbLevel(iPos) * twinkle(iA.z) * strength(iA.z);
  // up close the bulb speaks for itself; deep inside the tree the needles swallow it
  float fade = smoothstep(0.30, 1.6, dist) * mix(0.7, 1.0, smoothstep(0.1, 0.7, treeOpen(iPos)));
  vec3 outw = normalize(vec3(iPos.x, 0.15, iPos.z));
  fade *= smoothstep(-0.45, 0.25, dot(outw, toCam));
  float star = sparkle(iA.z, 0.16) * smoothstep(0.5, 1.5, uHalo) * smoothstep(0.3, 0.9, dist);
  float size = 0.021 * (1.0 + star * 0.8);
  vec3 r = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]));
  vec3 u = normalize(vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]));
  vec3 w = base + toCam * 0.005 + (r * position.x + u * position.y) * size;
  vQ = position.xy;
  vC = bulbColor(iPos, iA.y) * lv * fade * 0.50;
  vStar = star * lv;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  if (lv * fade < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`, rt = `
varying vec2 vQ;
varying vec3 vC;
varying float vStar;
void main() {
  float r = length(vQ);
  if (r > 1.0) discard;
  float e = 1.0 - r;
  float g = e * e * (0.16 + 0.84 * exp(-r * r * 16.0));
  vec3 c = vC * g;
  float ray = exp(-abs(vQ.x) * 46.0) * exp(-abs(vQ.y) * 4.5) + exp(-abs(vQ.y) * 46.0) * exp(-abs(vQ.x) * 4.5);
  c += vec3(0.85, 0.94, 1.0) * vStar * ray * e * 0.9;
  gl_FragColor = vec4(c, 1.0);
  ${_}
}`;
function j(r, l, s = !1) {
  let n = new Te(r.map(([i, h]) => new Ge(i, h)), l);
  return n.deleteAttribute("uv"), s && (n = n.toNonIndexed(), n.computeVertexNormals()), n;
}
function ze(r, l) {
  return new Ae(r.map(([s, n]) => new B(s, n, 0)), !1, "centripetal").getPoints(l).map((s, n) => [n === l ? 1e-3 : Math.max(1e-3, s.x), s.y]);
}
function Pe(r, l, s) {
  return r === "candy" ? j(ze([
    [3, -1.2],
    [3.15, 0.5],
    [5.4, 5],
    [7, 10.5],
    [6.5, 16],
    [4.5, 21.6],
    [2.4, 25.6],
    [1.05, 27.4],
    [0.62, 28.6],
    [0, 29.3]
  ], s), l) : r === "ice" ? j([
    [2.7, -1],
    [2.9, 1],
    [4.3, 4],
    [4.55, 7.5],
    [3.3, 13.5],
    [1.7, 17.2],
    [1e-3, 19.5]
  ], 8, !0) : j(ze([
    [3, -1.2],
    [3.2, 0.6],
    [6, 4.2],
    [7.7, 10],
    [7, 15.6],
    [4.3, 19.9],
    [1.7, 21.6],
    [0.7, 22.2],
    [0, 22.7]
  ], s), l);
}
function it(r) {
  const l = r === "low" ? 6 : 9, s = r === "low" ? 9 : 18, n = [];
  for (let i = 0; i <= s; i++) {
    const h = i / s, c = Math.sqrt(Math.min(1, h * 7));
    n.push([i === s || i === 0 ? 5e-4 : c * (0.9 * Math.pow(1 - h, 0.8) + 0.1 * Math.sqrt(1 - h)), h]);
  }
  return j(n, l);
}
var Le = (r) => r ? j([
  [0.01, -2.6],
  [2.5, -2.5],
  [3.1, -1.6],
  [3.1, 0.6],
  [3.55, 1],
  [3.55, 2],
  [3.1, 2.4],
  [3.3, 6.8],
  [3.95, 7.4],
  [3.95, 8.1],
  [3.7, Y],
  [3, Y],
  [2.6, 6.9]
], 32) : j([
  [0.01, -2.6],
  [3.1, -1.8],
  [3.4, 1.5],
  [3.3, 6.8],
  [3.95, 7.4],
  [3.95, Y],
  [2.8, Y]
], 7);
function st(r, l) {
  const s = new Ae(r.map((g) => g.pos), !1, "centripetal"), n = r.length - 1, i = [];
  let h = 0;
  for (let g = 0; g < n; g++) {
    const M = r[g], b = r[g + 1], z = M.pos.distanceTo(b.pos), p = Math.max(1, Math.round(z / l));
    for (let y = 0; y < p; y++) {
      const $ = y / p, P = s.getPoint((g + $) / n), L = i[i.length - 1];
      L && (h += L.pos.distanceTo(P)), i.push({
        pos: P,
        ba: M.branch,
        bb: b.branch,
        sa: M.branch < 0 ? 0 : M.s,
        sb: b.branch < 0 ? 0 : b.s,
        mix: $,
        tan: new B(),
        arc: h
      });
    }
  }
  const c = r[n];
  return i.push({
    pos: c.pos.clone(),
    ba: c.branch,
    bb: c.branch,
    sa: c.s,
    sb: c.s,
    mix: 0,
    tan: new B(),
    arc: h + l
  }), i.forEach((g, M) => g.tan.subVectors(i[Math.min(i.length - 1, M + 1)].pos, i[Math.max(0, M - 1)].pos).normalize()), i;
}
function nt(r, l) {
  const s = r.length, n = 0.0165, i = 88e-5, h = new Float32Array(s * 12), c = new Float32Array(s * 12), g = new Float32Array(s * 16), M = new Float32Array(s * 16), b = new Uint32Array((s - 1) * 12), z = new B(0, 1, 0), p = new B(), y = [[], []];
  for (const d of r) {
    z.addScaledVector(d.tan, -z.dot(d.tan)), z.lengthSq() < 1e-6 && z.set(1, 0, 0).addScaledVector(d.tan, -d.tan.x), z.normalize(), p.crossVectors(d.tan, z);
    for (const u of [0, 1]) {
      const S = d.arc / n * Math.PI * 2 + u * Math.PI;
      y[u].push(d.pos.clone().addScaledVector(z, Math.cos(S) * i).addScaledVector(p, Math.sin(S) * i));
    }
  }
  const $ = new B();
  let P = 0;
  for (let d = 0; d < s; d++) {
    const u = r[d];
    for (; P < l.length - 1 && Math.abs(l[P + 1].arc - u.arc) < Math.abs(l[P].arc - u.arc); ) P++;
    const S = l.length ? Math.abs(l[P].arc - u.arc) : 9, O = l.length ? l[P].set : 0;
    for (const k of [0, 1]) {
      const A = y[k][d];
      $.subVectors(y[k][Math.min(s - 1, d + 1)], y[k][Math.max(0, d - 1)]).normalize();
      for (const w of [0, 1]) {
        const q = d * 4 + k * 2 + w;
        A.toArray(h, q * 3), $.toArray(c, q * 3), g.set([
          u.ba,
          u.bb,
          u.sa,
          u.sb
        ], q * 4), M.set([
          w * 2 - 1,
          u.mix,
          S,
          O
        ], q * 4);
      }
      if (d < s - 1) {
        const w = d * 4 + k * 2;
        b.set([
          w,
          w + 1,
          w + 4,
          w + 1,
          w + 5,
          w + 4
        ], (d * 2 + k) * 6);
      }
    }
  }
  const L = new _e();
  return L.setAttribute("position", new Q(h, 3)), L.setAttribute("aT", new Q(c, 3)), L.setAttribute("aB", new Q(g, 4)), L.setAttribute("aX", new Q(M, 4)), L.setIndex(new Q(b, 1)), L;
}
var V = (r) => {
  const l = Math.sin(r * 127.1 + 11.7) * 43758.5453;
  return l - Math.floor(l);
};
function oe(r, l, s) {
  const n = new Oe();
  n.index = r.index;
  for (const i in r.attributes) n.setAttribute(i, r.attributes[i]);
  for (const i in l) n.setAttribute(i, l[i]);
  return n.instanceCount = s, n;
}
var R = (r) => Math.min(1, Math.max(0, r)), K = (r) => r * r * (3 - 2 * r);
async function ft(r) {
  const { tree: l, bus: s, quality: n } = r, i = n.tier, h = new qe();
  h.name = "lights";
  const c = st(l.wire, i === "low" ? 42e-4 : i === "mid" ? 3e-3 : 21e-4), g = c[c.length - 1].arc;
  let M = 0;
  const b = l.bulbs.map((e, t) => {
    const o = Math.round(e.t * (c.length - 1));
    let m = -1, a = 1 / 0;
    const v = (C, ae) => {
      for (let D = Math.max(0, C); D < Math.min(c.length, ae); D++) {
        const G = c[D].pos.distanceToSquared(e.pos);
        G < a && (a = G, m = D);
      }
    };
    return v(o - 240, o + 240), a > 1e-4 && v(M, c.length), a > 1e-4 && v(0, c.length), M = m, {
      b: e,
      i: t,
      spot: c[m],
      gap: Math.sqrt(a)
    };
  }), z = Math.max(0, ...b.map((e) => e.gap));
  z > 0.012 && console.warn(`[lights] a bulb is ${(z * 1e3).toFixed(0)} mm from the wire; seated on the wire instead`);
  const p = b.length, y = new Float32Array(p * 3), $ = new Float32Array(p * 3), P = new Float32Array(p * 4), L = new Float32Array(p * 4), d = new Float32Array(p);
  b.forEach(({ b: e, spot: t }, o) => {
    t.pos.toArray(y, o * 3), e.dir.clone().normalize().toArray($, o * 3), P.set([
      e.t,
      e.set,
      V(o),
      V(o + 500) * Math.PI * 2
    ], o * 4), L.set([
      t.ba,
      t.bb,
      t.sa,
      t.sb
    ], o * 4), d[o] = t.mix;
  });
  const u = {
    iPos: new E(y, 3),
    iDir: new E($, 3),
    iA: new E(P, 4),
    iB: new E(L, 4),
    iM: new E(d, 1)
  }, S = {
    uTwinkle: { value: n.reducedMotion ? 0 : 1 },
    uEmber: { value: -9 },
    uHalo: { value: 0 }
  }, O = {
    ...f,
    ...je,
    ...S
  }, k = {
    uMorph: { value: 1 },
    uGrow: { value: 1 }
  }, A = Me.map(() => ({
    uMorph: { value: 1 },
    uGrow: { value: 1 }
  })), w = (e, t, o, m) => {
    const a = new ye(e, t);
    return a.frustumCulled = !1, a.renderOrder = o, a.name = m, a.matrixAutoUpdate = !1, h.add(a), a;
  };
  w(nt(c, b.map((e) => ({
    arc: e.spot.arc,
    set: e.b.set
  })).sort((e, t) => e.arc - t.arc)), new X({
    vertexShader: tt,
    fragmentShader: at,
    uniforms: { ...O },
    side: 2
  }), 0, "wire");
  const q = i === "low" ? 6 : 12, We = 0.55, U = new E(new Float32Array(p), 1);
  U.setUsage(be);
  const Ce = {
    ...u,
    iNear: U
  }, ne = Object.fromEntries(Object.entries(u).map(([e, t]) => {
    const o = new E(new Float32Array(q * t.itemSize), t.itemSize);
    return o.setUsage(be), [e, o];
  })), ue = [], pe = (e, t, o, m, a) => {
    const v = oe(t, ne, 0);
    return ue.push(v), [w(oe(e, Ce, p), o({ LOD: 1 }), m, a), w(v, o({}), m, `${a}-close`)];
  };
  pe(Le(!1), Le(!0), (e) => new X({
    vertexShader: Je,
    fragmentShader: et,
    uniforms: {
      ...O,
      ...k
    },
    defines: e,
    side: 2
  }), 0, "sockets");
  const Ve = [
    He,
    Qe,
    Xe
  ], Fe = Me.map((e, t) => pe(Pe(e, i === "low" ? 8 : 12, i === "low" ? 7 : 10), Pe(e, 56, 44), (o) => new X({
    vertexShader: Ue,
    fragmentShader: Ve[t],
    uniforms: {
      ...O,
      ...A[t],
      uRadius: { value: [
        7,
        4.55,
        7.7
      ][t] * re },
      uSmall: { value: [
        46e-4,
        4e-3,
        44e-4
      ][t] }
    },
    defines: {
      ...o,
      SEGS: "LOD" in o && i === "low" ? 2 : 4,
      STRIPES: 1
    },
    transparent: !0,
    premultipliedAlpha: !0,
    depthWrite: !0
  }), 2, `bulbs-${e}`));
  let we = "";
  const $e = () => {
    const e = r.camera.position, t = [];
    for (let a = 0; a < p; a++) {
      const v = Math.hypot(y[a * 3] - e.x, y[a * 3 + 1] - e.y, y[a * 3 + 2] - e.z);
      v < We && t.push([v, a]);
    }
    t.sort((a, v) => a[0] - v[0]), t.length = Math.min(t.length, q);
    const o = t.map((a) => a[1]), m = o.slice().sort((a, v) => a - v).join();
    if (m !== we) {
      we = m, U.array.fill(0), o.forEach((a, v) => {
        U.array[a] = 1;
        for (const C of Object.keys(u)) {
          const ae = u[C], D = ae.itemSize;
          for (let G = 0; G < D; G++) ne[C].array[v * D + G] = ae.array[a * D + G];
        }
      }), U.needsUpdate = !0;
      for (const a of Object.values(ne)) a.needsUpdate = !0;
      for (const a of ue) a.instanceCount = o.length;
    }
  }, Z = [];
  for (let e = 0; e < p - 1; e++) {
    if (V(e + 900) > (i === "low" ? 0.3 : 0.4)) continue;
    const t = b[e].spot.arc, o = b[e + 1].spot.arc;
    if (Math.abs(o - t) < 0.03 || Math.abs(o - t) > 0.4) continue;
    const m = t + (o - t) * (0.3 + 0.4 * V(e + 1300)), a = c[Math.min(c.length - 1, Math.max(0, lt(c, m)))], v = 0.022 + 0.046 * Math.pow(V(e + 1700), 1.6);
    l.anchors.some((C) => Math.hypot(C.pos.x - a.pos.x, C.pos.z - a.pos.z) < 0.05 && a.pos.y > C.pos.y - 0.14 && a.pos.y - v < C.pos.y + 0.02) || Z.push([
      a.pos.x,
      a.pos.y - 2e-4,
      a.pos.z,
      v,
      16e-4 + 1e-3 * V(e + 2100),
      (V(e + 2500) - 0.5) * 0.12,
      a.arc / g,
      0,
      V(e + 2900),
      V(e + 3300) * 6.283,
      a.ba,
      a.bb,
      a.sa,
      a.sb,
      a.mix
    ]);
  }
  const H = (e, t) => new E(new Float32Array(Z.flatMap((o) => o.slice(e, e + t))), t), De = w(oe(it(i), {
    iPos: H(0, 3),
    iDir: H(3, 3),
    iA: H(6, 4),
    iB: H(10, 4),
    iM: H(14, 1)
  }, Z.length), new X({
    vertexShader: Ke,
    fragmentShader: Ze,
    uniforms: {
      ...O,
      ...A[1]
    },
    transparent: !0,
    premultipliedAlpha: !0,
    depthWrite: !0
  }), 1, "icicles"), le = new Ie(2, 2);
  le.deleteAttribute("uv"), le.deleteAttribute("normal"), w(oe(le, u, p), new X({
    vertexShader: ot,
    fragmentShader: rt,
    uniforms: {
      ...O,
      ...k
    },
    transparent: !0,
    depthWrite: !1,
    blending: 2
  }), 4, "halos"), r.scene.add(h);
  let x = Math.max(0, Math.min(2, Math.round(f.uModeA.value))), N = -1, W = 1, I = -1, ce = 1;
  const ve = () => {
    Fe.forEach((e, t) => e.forEach((o) => {
      o.visible = t === x || t === N;
    })), De.visible = (x === 1 || N === 1) && Z.length > 0, S.uHalo.value = x === 1 ? 2 * W : N === 1 ? 2 * (1 - W) : 0;
  }, me = () => {
    N = -1, W = 1, ce = 1, f.uModeA.value = f.uModeB.value = x, f.uModeMix.value = 1, A[x].uMorph.value = 1, A[x].uGrow.value = 1, ve();
  }, xe = (e) => {
    N = x, x = e, W = 0, f.uModeB.value = N, f.uModeA.value = x, f.uModeMix.value = 0, A[N].uGrow.value = 0, A[N].uMorph.value = 0, A[x].uGrow.value = 1, A[x].uMorph.value = 0, ve();
  };
  me();
  let J = "none", ee = 0, T = f.uPower.value > 0.5, fe = !1, ge = 1;
  const de = () => {
    J = "none", f.uPower.value = T ? 1 : 0, f.uFront.value = T ? 9 : -0.5, f.uBoost.value = 1, S.uEmber.value = -9;
  }, te = [
    [0, 0],
    [0.09, 0],
    [0.11, 0.75],
    [0.16, 0.12],
    [0.24, 0.1],
    [0.27, 0.9],
    [0.32, 0.35],
    [0.38, 0.45],
    [0.46, 1]
  ], Ee = (e) => {
    for (let t = 1; t < te.length; t++) if (e < te[t][0]) {
      const [o, m] = te[t - 1], [a, v] = te[t];
      return m + (v - m) * ((e - o) / (a - o));
    }
    return 1;
  }, Re = [s.on("lights", ({ id: e, instant: t }) => {
    const o = Ye[e];
    if (o !== void 0) {
      if (t) {
        I = -1, x = o, me();
        return;
      }
      if (N >= 0) {
        I = o, ce = 2.6;
        return;
      }
      o !== x && xe(o);
    }
  }), s.on("power", (e) => {
    if (e.instant) {
      T = e.on, de();
      return;
    }
    e.on !== T && (T = e.on, ee = 0, fe = !1, ge = f.uPower.value, J = T ? "on" : "off", s.emit("sound", {
      name: "switch",
      at: new B(0.3, 0.05, 0.4)
    }), T || (S.uEmber.value = 3.4));
  })], Be = (e) => {
    if (J !== "none")
      if (ee += e, J === "on") {
        const t = ee, o = n.reducedMotion;
        S.uEmber.value = -9, f.uPower.value = o ? K(R(t / 0.6)) : Ee(t);
        const m = R((t - 0.42) / 1.33);
        !fe && t > 0.42 && (fe = !0, s.emit("sound", {
          name: "shimmer",
          at: new B(0, 1.1, 0.4)
        }));
        const a = 0.42 + 1.98 * (0.35 * m + 0.65 * m * m * (2 - m));
        f.uFront.value = o ? 9 : m < 1 ? a : 2.4 + (t - 1.75) * 9;
        const v = R((t - 1.45) / 1.15);
        f.uBoost.value = o ? 1 : 1 + 0.2 * Math.sin(v * Math.PI * 1.5) * Math.pow(1 - v, 1.4), t > 2.62 && de();
      } else {
        const t = ee, o = R(t / 0.75);
        f.uPower.value = ge * (1 - 0.45 * K(R(t / 0.18))) * (1 - K(R((t - 0.5) / 0.3))), f.uFront.value = Math.min(f.uFront.value, 2.35 - 2.75 * K(o)), f.uBoost.value += (1 - f.uBoost.value) * Math.min(1, e * 10), S.uEmber.value = 3.4 - 3.6 * R(t / 1.7), t > 1.75 && de();
      }
  };
  return {
    update(e, t) {
      const o = Math.min(t, 0.1);
      $e(), Be(o), N >= 0 && (W = R(W + o * ce / (n.reducedMotion ? 0.7 : 1.9)), A[N].uMorph.value = A[x].uMorph.value = W, f.uModeMix.value = K(W), ve(), W >= 1 && (me(), I >= 0 && I !== x && xe(I), I = -1));
    },
    dispose() {
      Re.forEach((e) => e()), r.scene.remove(h), h.traverse((e) => {
        e instanceof ye && (e.geometry.dispose(), e.material.dispose());
      });
    }
  };
}
function lt(r, l) {
  let s = 0, n = r.length - 1;
  for (; s < n; ) {
    const i = s + n >> 1;
    r[i].arc < l ? s = i + 1 : n = i;
  }
  return s;
}
export {
  ft as create,
  ft as default
};
