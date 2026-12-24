var l = Uint8Array, s = Uint16Array, hr = Int32Array, er = new l([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  0,
  0,
  0
]), nr = new l([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  0,
  0
]), br = new l([
  16,
  17,
  18,
  0,
  8,
  7,
  9,
  6,
  10,
  5,
  11,
  4,
  12,
  3,
  13,
  2,
  14,
  1,
  15
]), ir = function(r, a) {
  for (var e = new s(31), v = 0; v < 31; ++v) e[v] = a += 1 << r[v - 1];
  for (var i = new hr(e[30]), v = 1; v < 30; ++v) for (var h = e[v]; h < e[v + 1]; ++h) i[h] = h - e[v] << 5 | v;
  return {
    b: e,
    r: i
  };
}, vr = ir(er, 2), fr = vr.b, kr = vr.r;
fr[28] = 258, kr[258] = 28;
var or = ir(nr, 0), mr = or.b, Fr = or.r, R = new s(32768);
for (var o = 0; o < 32768; ++o) {
  var y = (o & 43690) >> 1 | (o & 21845) << 1;
  y = (y & 52428) >> 2 | (y & 13107) << 2, y = (y & 61680) >> 4 | (y & 3855) << 4, R[o] = ((y & 65280) >> 8 | (y & 255) << 8) >> 1;
}
var F = (function(r, a, e) {
  for (var v = r.length, i = 0, h = new s(a); i < v; ++i) r[i] && ++h[r[i] - 1];
  var k = new s(a);
  for (i = 1; i < a; ++i) k[i] = k[i - 1] + h[i - 1] << 1;
  var g;
  if (e) {
    g = new s(1 << a);
    var z = 15 - a;
    for (i = 0; i < v; ++i) if (r[i])
      for (var T = i << 4 | r[i], b = a - r[i], n = k[r[i] - 1]++ << b, f = n | (1 << b) - 1; n <= f; ++n) g[R[n] >> z] = T;
  } else
    for (g = new s(v), i = 0; i < v; ++i) r[i] && (g[i] = R[k[r[i] - 1]++] >> 15 - r[i]);
  return g;
}), B = new l(288);
for (var o = 0; o < 144; ++o) B[o] = 8;
for (var o = 144; o < 256; ++o) B[o] = 9;
for (var o = 256; o < 280; ++o) B[o] = 7;
for (var o = 280; o < 288; ++o) B[o] = 8;
var lr = new l(32);
for (var o = 0; o < 32; ++o) lr[o] = 5;
var pr = /* @__PURE__ */ F(B, 9, 1), yr = /* @__PURE__ */ F(lr, 5, 1), P = function(r) {
  for (var a = r[0], e = 1; e < r.length; ++e) r[e] > a && (a = r[e]);
  return a;
}, c = function(r, a, e) {
  var v = a / 8 | 0;
  return (r[v] | r[v + 1] << 8) >> (a & 7) & e;
}, Q = function(r, a) {
  var e = a / 8 | 0;
  return (r[e] | r[e + 1] << 8 | r[e + 2] << 16) >> (a & 7);
}, zr = function(r) {
  return (r + 7) / 8 | 0;
}, Tr = function(r, a, e) {
  return (a == null || a < 0) && (a = 0), (e == null || e > r.length) && (e = r.length), new l(r.subarray(a, e));
}, Er = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  "no callback",
  "invalid UTF-8 data",
  "invalid extra field",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data",
  "comment too long"
], w = function(r, a, e) {
  var v = new Error(a || Er[r]);
  if (v.code = r, Error.captureStackTrace && Error.captureStackTrace(v, w), !e) throw v;
  return v;
}, Mr = function(r, a, e, v) {
  var i = r.length, h = v ? v.length : 0, k = i * 8, g = !e, z = a.i, T = g || z != 2, b = a.f || 0, n = a.p || 0, f = a.b || 0, m = a.l, I = a.d, A = a.m, S = a.n;
  if (!i || b && !m) return g ? new l(0) : e.subarray(0, a.b || 0);
  g && (e = new l(i * 3));
  var _ = function(d) {
    var rr = e.length;
    if (d > rr) {
      var ar = new l(Math.max(rr * 2, d));
      ar.set(e), e = ar;
    }
  };
  do {
    if (!m) {
      b = c(r, n, 1);
      var q = c(r, n + 1, 3);
      if (n += 3, q)
        if (q == 1) m = pr, I = yr, A = 9, S = 5;
        else if (q == 2) {
          var G = c(r, n, 31) + 257, V = c(r, n + 10, 15) + 4, W = G + c(r, n + 5, 31) + 1;
          n += 14;
          for (var U = new l(W), H = new l(19), t = 0; t < V; ++t) H[br[t]] = c(r, n + t * 3, 7);
          n += V * 3;
          for (var X = P(H), tr = (1 << X) - 1, ur = F(H, X, 1), t = 0; t < W; ) {
            var Y = ur[c(r, n, tr)];
            n += Y & 15;
            var u = Y >> 4;
            if (u < 16) U[t++] = u;
            else {
              var E = 0, O = 0;
              for (u == 16 ? (O = 3 + c(r, n, 3), n += 2, E = U[t - 1]) : u == 17 ? (O = 3 + c(r, n, 7), n += 3) : u == 18 && (O = 11 + c(r, n, 127), n += 7); O--; ) U[t++] = E;
            }
          }
          var Z = U.subarray(0, G), p = U.subarray(G);
          A = P(Z), S = P(p), m = F(Z, A, 1), I = F(p, S, 1);
        } else w(1);
      else {
        var u = zr(n) + 4, x = r[u - 4] | r[u - 3] << 8, C = u + x;
        if (C > i) {
          z && w(0);
          break;
        }
        T && _(f + x), e.set(r.subarray(u, Math.min(C, u + e.length - f)), f), a.b = f += x, a.p = n = C * 8, a.f = b;
        continue;
      }
      if (n > k) {
        z && w(0);
        break;
      }
    }
    T && _(f + 131072);
    for (var cr = (1 << A) - 1, wr = (1 << S) - 1, J = n; ; J = n) {
      var E = m[Q(r, n) & cr], M = E >> 4;
      if (n += E & 15, n > k) {
        z && w(0);
        break;
      }
      if (E || w(2), M < 256) e[f++] = M;
      else if (M == 256) {
        J = n, m = null;
        break;
      } else {
        var $ = M - 254;
        if (M > 264) {
          var t = M - 257, D = er[t];
          $ = c(r, n, (1 << D) - 1) + fr[t], n += D;
        }
        var K = I[Q(r, n) & wr], N = K >> 4;
        K || w(3), n += K & 15;
        var p = mr[N];
        if (N > 3) {
          var D = nr[N];
          p += Q(r, n) & (1 << D) - 1, n += D;
        }
        if (n > k) {
          z && w(0);
          break;
        }
        T && _(f + 131072);
        var j = f + $;
        if (f < p) {
          var L = h - p, gr = Math.min(p, j);
          for (L + f < 0 && w(3); f < gr; ++f) e[f] = v[L + f];
        }
        for (; f < j; ++f) e[f] = e[f - p];
      }
    }
    a.l = m, a.p = J, a.b = f, a.f = b, m && (b = 1, a.m = A, a.d = I, a.n = S);
  } while (!b && (T || f < e.length));
  return f != e.length && g ? Tr(e, 0, f) : e.subarray(0, f);
}, sr = /* @__PURE__ */ new l(0), Ar = function(r) {
  (r[0] != 31 || r[1] != 139 || r[2] != 8) && w(6, "invalid gzip data");
  var a = r[3], e = 10;
  a & 4 && (e += (r[10] | r[11] << 8) + 2);
  for (var v = (a >> 3 & 1) + (a >> 4 & 1); v > 0; v -= !r[e++]) ;
  return e + (a & 2);
}, Sr = function(r) {
  var a = r.length;
  return (r[a - 4] | r[a - 3] << 8 | r[a - 2] << 16 | r[a - 1] << 24) >>> 0;
};
function Br(r, a) {
  var e = Ar(r), v = r.length - e - 8, i = Sr(r);
  return (v < 0 || i > v * 1032) && w(6, "invalid gzip data"), Mr(r.subarray(e, -8), { i: 2 }, a && a.out || new l(i), a && a.dictionary);
}
var Ur = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), Dr = 0;
try {
  Ur.decode(sr, { stream: !0 }), Dr = 1;
} catch {
}
export {
  Br as gunzipSync
};
