var or, hr, lr, cr, ur, dr, pr, fr, mr;
var ds = 1e3, oe = 1001, ps = 1002, ft = 1003, Ro = 1004, ko = 1005, Ki = 1006, Eo = 1007, Lr = 1008, yr = 1009, Wr = 1010, Gr = 1011, qr = 1012, Hr = 1013, gi = 1014, ze = 1015, Jr = 1016, Xr = 1017, Yr = 1018, Po = 1020, Zr = 35902, $r = 35899, Qr = 1021, Kr = 1022, pi = 1023, gr = 1026, Vo = 1027, xr = 1028, vr = 1029, jr = 1030, tn = 1031, en = 1033, sn = 33776, rn = 33777, nn = 33778, an = 33779, on = 35840, hn = 35841, ln = 35842, cn = 35843, un = 36196, dn = 37492, pn = 37496, fn = 37488, mn = 37489, yn = 37490, gn = 37491, xn = 37808, vn = 37809, bn = 37810, Mn = 37811, _n = 37812, wn = 37813, Sn = 37814, Tn = 37815, An = 37816, zn = 37817, Cn = 37818, In = 37819, Bn = 37820, Rn = 37821, kn = 36492, En = 36494, Pn = 36495, Vn = 36283, Fn = 36284, Dn = 36285, On = 36286, fi = 2300, ji = 2301, Mi = 2302, fs = 2303, ms = 2400, ys = 2401, gs = 2402, Nn = 3200;
var dt = "srgb", xs = "srgb-linear", vs = "linear", Un = "srgb", _i = 7680;
var Ln = 35044, Fo = 35048, Do = "300 es", Ce = 2e3;
function Wn(t) {
  for (let e = t.length - 1; e >= 0; --e) if (t[e] >= 65535) return !0;
  return !1;
}
function bs(t, e) {
  let i = t.length;
  for (t.push(e); i > 0; ) {
    const s = i - 1 >> 1;
    if (t[s] <= e) break;
    t[i] = t[s], i = s;
  }
  t[i] = e;
}
function Ms(t) {
  const e = t[0], i = t.pop(), s = t.length;
  if (s === 0) return e;
  let r = 0, n;
  for (; (n = 2 * r + 1) < s && (n + 1 < s && t[n + 1] < t[n] && n++, !(t[n] >= i)); )
    t[r] = t[n], r = n;
  return t[r] = i, e;
}
var Gn = {
  Int8Array,
  Uint8Array,
  Uint8ClampedArray,
  Int16Array,
  Uint16Array,
  Int32Array,
  Uint32Array,
  Float32Array,
  Float64Array
};
typeof Float16Array < "u" && (Gn.Float16Array = Float16Array);
function qn(t) {
  return ArrayBuffer.isView(t) && !(t instanceof DataView);
}
function mi(t) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", t);
}
function Oo() {
  const t = mi("canvas");
  return t.style.display = "block", t;
}
var _s = {}, le = null;
function No(...t) {
  const e = "THREE." + t.shift();
  le ? le("log", e, ...t) : console.log(e, ...t);
}
function br(t) {
  const e = t[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const i = t[1];
    i && i.isStackTrace ? t[0] += " " + i.getLocation() : t[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return t;
}
function D(...t) {
  t = br(t);
  const e = "THREE." + t.shift();
  if (le) le("warn", e, ...t);
  else {
    const i = t[0];
    i && i.isStackTrace ? console.warn(i.getError(e)) : console.warn(e, ...t);
  }
}
function V(...t) {
  t = br(t);
  const e = "THREE." + t.shift();
  if (le) le("error", e, ...t);
  else {
    const i = t[0];
    i && i.isStackTrace ? console.error(i.getError(e)) : console.error(e, ...t);
  }
}
function Ut(...t) {
  const e = t.join(" ");
  e in _s || (_s[e] = !0, D(...t));
}
function Uo(t, e, i) {
  return new Promise(function(s, r) {
    function n() {
      switch (t.clientWaitSync(e, t.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case t.WAIT_FAILED:
          r();
          break;
        case t.TIMEOUT_EXPIRED:
          setTimeout(n, i);
          break;
        default:
          s();
      }
    }
    setTimeout(n, i);
  });
}
var Lo = {
  0: 0,
  2: 6,
  4: 4,
  3: 5,
  1: 1,
  6: 2,
  7: 7,
  5: 3
}, ue = class {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    const i = this._listeners;
    i[t] === void 0 && (i[t] = []), i[t].indexOf(e) === -1 && i[t].push(e);
  }
  hasEventListener(t, e) {
    const i = this._listeners;
    return i === void 0 ? !1 : i[t] !== void 0 && i[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    const i = this._listeners;
    if (i === void 0) return;
    const s = i[t];
    if (s !== void 0) {
      const r = s.indexOf(e);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    const e = this._listeners;
    if (e === void 0) return;
    const i = e[t.type];
    if (i !== void 0) {
      t.target = this;
      const s = i.slice(0);
      for (let r = 0, n = s.length; r < n; r++) s[r].call(this, t);
      t.target = null;
    }
  }
}, H = [
  "00",
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "0a",
  "0b",
  "0c",
  "0d",
  "0e",
  "0f",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "1a",
  "1b",
  "1c",
  "1d",
  "1e",
  "1f",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "2a",
  "2b",
  "2c",
  "2d",
  "2e",
  "2f",
  "30",
  "31",
  "32",
  "33",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "3a",
  "3b",
  "3c",
  "3d",
  "3e",
  "3f",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
  "49",
  "4a",
  "4b",
  "4c",
  "4d",
  "4e",
  "4f",
  "50",
  "51",
  "52",
  "53",
  "54",
  "55",
  "56",
  "57",
  "58",
  "59",
  "5a",
  "5b",
  "5c",
  "5d",
  "5e",
  "5f",
  "60",
  "61",
  "62",
  "63",
  "64",
  "65",
  "66",
  "67",
  "68",
  "69",
  "6a",
  "6b",
  "6c",
  "6d",
  "6e",
  "6f",
  "70",
  "71",
  "72",
  "73",
  "74",
  "75",
  "76",
  "77",
  "78",
  "79",
  "7a",
  "7b",
  "7c",
  "7d",
  "7e",
  "7f",
  "80",
  "81",
  "82",
  "83",
  "84",
  "85",
  "86",
  "87",
  "88",
  "89",
  "8a",
  "8b",
  "8c",
  "8d",
  "8e",
  "8f",
  "90",
  "91",
  "92",
  "93",
  "94",
  "95",
  "96",
  "97",
  "98",
  "99",
  "9a",
  "9b",
  "9c",
  "9d",
  "9e",
  "9f",
  "a0",
  "a1",
  "a2",
  "a3",
  "a4",
  "a5",
  "a6",
  "a7",
  "a8",
  "a9",
  "aa",
  "ab",
  "ac",
  "ad",
  "ae",
  "af",
  "b0",
  "b1",
  "b2",
  "b3",
  "b4",
  "b5",
  "b6",
  "b7",
  "b8",
  "b9",
  "ba",
  "bb",
  "bc",
  "bd",
  "be",
  "bf",
  "c0",
  "c1",
  "c2",
  "c3",
  "c4",
  "c5",
  "c6",
  "c7",
  "c8",
  "c9",
  "ca",
  "cb",
  "cc",
  "cd",
  "ce",
  "cf",
  "d0",
  "d1",
  "d2",
  "d3",
  "d4",
  "d5",
  "d6",
  "d7",
  "d8",
  "d9",
  "da",
  "db",
  "dc",
  "dd",
  "de",
  "df",
  "e0",
  "e1",
  "e2",
  "e3",
  "e4",
  "e5",
  "e6",
  "e7",
  "e8",
  "e9",
  "ea",
  "eb",
  "ec",
  "ed",
  "ee",
  "ef",
  "f0",
  "f1",
  "f2",
  "f3",
  "f4",
  "f5",
  "f6",
  "f7",
  "f8",
  "f9",
  "fa",
  "fb",
  "fc",
  "fd",
  "fe",
  "ff"
], ws = 1234567, Te = Math.PI / 180, yi = 180 / Math.PI;
function de() {
  const t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, i = Math.random() * 4294967295 | 0, s = Math.random() * 4294967295 | 0;
  return (H[t & 255] + H[t >> 8 & 255] + H[t >> 16 & 255] + H[t >> 24 & 255] + "-" + H[e & 255] + H[e >> 8 & 255] + "-" + H[e >> 16 & 15 | 64] + H[e >> 24 & 255] + "-" + H[i & 63 | 128] + H[i >> 8 & 255] + "-" + H[i >> 16 & 255] + H[i >> 24 & 255] + H[s & 255] + H[s >> 8 & 255] + H[s >> 16 & 255] + H[s >> 24 & 255]).toLowerCase();
}
function B(t, e, i) {
  return Math.max(e, Math.min(i, t));
}
function ss(t, e) {
  return (t % e + e) % e;
}
function Hn(t, e, i, s, r) {
  return s + (t - e) * (r - s) / (i - e);
}
function Jn(t, e, i) {
  return t !== e ? (i - t) / (e - t) : 0;
}
function Ae(t, e, i) {
  return (1 - i) * t + i * e;
}
function Xn(t, e, i, s) {
  return Ae(t, e, 1 - Math.exp(-i * s));
}
function Yn(t, e = 1) {
  return e - Math.abs(ss(t, e * 2) - e);
}
function Zn(t, e, i) {
  return t <= e ? 0 : t >= i ? 1 : (t = (t - e) / (i - e), t * t * (3 - 2 * t));
}
function $n(t, e, i) {
  return t <= e ? 0 : t >= i ? 1 : (t = (t - e) / (i - e), t * t * t * (t * (t * 6 - 15) + 10));
}
function Qn(t, e) {
  return t + Math.floor(Math.random() * (e - t + 1));
}
function Kn(t, e) {
  return t + Math.random() * (e - t);
}
function jn(t) {
  return t * (0.5 - Math.random());
}
function ta(t) {
  t !== void 0 && (ws = t);
  let e = ws += 1831565813;
  return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
}
function ea(t) {
  return t * Te;
}
function ia(t) {
  return t * yi;
}
function sa(t) {
  return t > 0 && Number.isInteger(t) && 2 ** Math.round(Math.log2(t)) === t;
}
function ra(t) {
  return Math.pow(2, Math.ceil(Math.log2(t)));
}
function na(t) {
  return Math.pow(2, Math.floor(Math.log2(t)));
}
function aa(t, e, i, s, r) {
  const n = Math.cos, a = Math.sin, h = n(i / 2), o = a(i / 2), l = n((e + s) / 2), c = a((e + s) / 2), u = n((e - s) / 2), d = a((e - s) / 2), p = n((s - e) / 2), f = a((s - e) / 2);
  switch (r) {
    case "XYX":
      t.set(h * c, o * u, o * d, h * l);
      break;
    case "YZY":
      t.set(o * d, h * c, o * u, h * l);
      break;
    case "ZXZ":
      t.set(o * u, o * d, h * c, h * l);
      break;
    case "XZX":
      t.set(h * c, o * f, o * p, h * l);
      break;
    case "YXY":
      t.set(o * p, h * c, o * f, h * l);
      break;
    case "ZYZ":
      t.set(o * f, o * p, h * c, h * l);
      break;
    default:
      D("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + r);
  }
}
function rs(t) {
  switch (t.constructor) {
    case Uint32Array:
      return 4294967295;
    case Uint16Array:
      return 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return 255;
    case Int32Array:
      return 2147483647;
    case Int16Array:
      return 32767;
    case Int8Array:
      return 127;
    default:
      return;
  }
}
function Mr(t, e) {
  if (e.constructor === Float32Array || typeof Float16Array < "u" && e.constructor === Float16Array) return t;
  const i = rs(e);
  if (i === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.max(t / i, -1);
}
function _r(t, e) {
  if (e.constructor === Float32Array || typeof Float16Array < "u" && e.constructor === Float16Array) return t;
  const i = rs(e);
  if (i === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.round(t * i);
}
var Wo = {
  DEG2RAD: Te,
  RAD2DEG: yi,
  generateUUID: de,
  clamp: B,
  euclideanModulo: ss,
  mapLinear: Hn,
  inverseLerp: Jn,
  lerp: Ae,
  damp: Xn,
  pingpong: Yn,
  smoothstep: Zn,
  smootherstep: $n,
  randInt: Qn,
  randFloat: Kn,
  randFloatSpread: jn,
  seededRandom: ta,
  degToRad: ea,
  radToDeg: ia,
  isPowerOfTwo: sa,
  ceilPowerOfTwo: ra,
  floorPowerOfTwo: na,
  setQuaternionFromProperEuler: aa,
  normalize: _r,
  denormalize: Mr
};
pr = Symbol.iterator;
var P = class {
  constructor(t = 0, e = 0) {
    this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    const e = this.x, i = this.y, s = t.elements;
    return this.x = s[0] * e + s[3] * i + s[6], this.y = s[1] * e + s[4] * i + s[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = B(this.x, t.x, e.x), this.y = B(this.y, t.y, e.y), this;
  }
  clampScalar(t, e) {
    return this.x = B(this.x, t, e), this.y = B(this.y, t, e), this;
  }
  clampLength(t, e) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(B(i, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const i = this.dot(t) / e;
    return Math.acos(B(i, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, i = this.y - t.y;
    return e * e + i * i;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, i) {
    return this.x = t.x + (e.x - t.x) * i, this.y = t.y + (e.y - t.y) * i, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    const i = Math.cos(e), s = Math.sin(e), r = this.x - t.x, n = this.y - t.y;
    return this.x = r * i - n * s + t.x, this.y = r * s + n * i + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[pr]() {
    yield this.x, yield this.y;
  }
};
or = P;
or.prototype.isVector2 = !0;
var Lt = class {
  constructor(t = 0, e = 0, i = 0, s = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = i, this._w = s;
  }
  static slerpFlat(t, e, i, s, r, n, a) {
    let h = i[s + 0], o = i[s + 1], l = i[s + 2], c = i[s + 3], u = r[n + 0], d = r[n + 1], p = r[n + 2], f = r[n + 3];
    if (c !== f || h !== u || o !== d || l !== p) {
      let m = h * u + o * d + l * p + c * f;
      m < 0 && (u = -u, d = -d, p = -p, f = -f, m = -m);
      let M = 1 - a;
      if (m < 0.9995) {
        const b = Math.acos(m), g = Math.sin(b);
        M = Math.sin(M * b) / g, a = Math.sin(a * b) / g, h = h * M + u * a, o = o * M + d * a, l = l * M + p * a, c = c * M + f * a;
      } else {
        h = h * M + u * a, o = o * M + d * a, l = l * M + p * a, c = c * M + f * a;
        const b = 1 / Math.sqrt(h * h + o * o + l * l + c * c);
        h *= b, o *= b, l *= b, c *= b;
      }
    }
    t[e] = h, t[e + 1] = o, t[e + 2] = l, t[e + 3] = c;
  }
  static multiplyQuaternionsFlat(t, e, i, s, r, n) {
    const a = i[s], h = i[s + 1], o = i[s + 2], l = i[s + 3], c = r[n], u = r[n + 1], d = r[n + 2], p = r[n + 3];
    return t[e] = a * p + l * c + h * d - o * u, t[e + 1] = h * p + l * u + o * c - a * d, t[e + 2] = o * p + l * d + a * u - h * c, t[e + 3] = l * p - a * c - h * u - o * d, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, i, s) {
    return this._x = t, this._y = e, this._z = i, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = !0) {
    const i = t._x, s = t._y, r = t._z, n = t._order, a = Math.cos, h = Math.sin, o = a(i / 2), l = a(s / 2), c = a(r / 2), u = h(i / 2), d = h(s / 2), p = h(r / 2);
    switch (n) {
      case "XYZ":
        this._x = u * l * c + o * d * p, this._y = o * d * c - u * l * p, this._z = o * l * p + u * d * c, this._w = o * l * c - u * d * p;
        break;
      case "YXZ":
        this._x = u * l * c + o * d * p, this._y = o * d * c - u * l * p, this._z = o * l * p - u * d * c, this._w = o * l * c + u * d * p;
        break;
      case "ZXY":
        this._x = u * l * c - o * d * p, this._y = o * d * c + u * l * p, this._z = o * l * p + u * d * c, this._w = o * l * c - u * d * p;
        break;
      case "ZYX":
        this._x = u * l * c - o * d * p, this._y = o * d * c + u * l * p, this._z = o * l * p - u * d * c, this._w = o * l * c + u * d * p;
        break;
      case "YZX":
        this._x = u * l * c + o * d * p, this._y = o * d * c + u * l * p, this._z = o * l * p - u * d * c, this._w = o * l * c - u * d * p;
        break;
      case "XZY":
        this._x = u * l * c - o * d * p, this._y = o * d * c - u * l * p, this._z = o * l * p + u * d * c, this._w = o * l * c + u * d * p;
        break;
      default:
        D("Quaternion: .setFromEuler() encountered an unknown order: " + n);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const i = e / 2, s = Math.sin(i);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(i), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, i = e[0], s = e[4], r = e[8], n = e[1], a = e[5], h = e[9], o = e[2], l = e[6], c = e[10], u = i + a + c;
    if (u > 0) {
      const d = 0.5 / Math.sqrt(u + 1);
      this._w = 0.25 / d, this._x = (l - h) * d, this._y = (r - o) * d, this._z = (n - s) * d;
    } else if (i > a && i > c) {
      const d = 2 * Math.sqrt(1 + i - a - c);
      this._w = (l - h) / d, this._x = 0.25 * d, this._y = (s + n) / d, this._z = (r + o) / d;
    } else if (a > c) {
      const d = 2 * Math.sqrt(1 + a - i - c);
      this._w = (r - o) / d, this._x = (s + n) / d, this._y = 0.25 * d, this._z = (h + l) / d;
    } else {
      const d = 2 * Math.sqrt(1 + c - i - a);
      this._w = (n - s) / d, this._x = (r + o) / d, this._y = (h + l) / d, this._z = 0.25 * d;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let i = t.dot(e) + 1;
    return i < 1e-8 ? (i = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = i) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = i)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = i), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(B(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    const i = this.angleTo(t);
    if (i === 0) return this;
    const s = Math.min(1, e / i);
    return this.slerp(t, s), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    const i = t._x, s = t._y, r = t._z, n = t._w, a = e._x, h = e._y, o = e._z, l = e._w;
    return this._x = i * l + n * a + s * o - r * h, this._y = s * l + n * h + r * a - i * o, this._z = r * l + n * o + i * h - s * a, this._w = n * l - i * a - s * h - r * o, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    let i = t._x, s = t._y, r = t._z, n = t._w, a = this.dot(t);
    a < 0 && (i = -i, s = -s, r = -r, n = -n, a = -a);
    let h = 1 - e;
    if (a < 0.9995) {
      const o = Math.acos(a), l = Math.sin(o);
      h = Math.sin(h * o) / l, e = Math.sin(e * o) / l, this._x = this._x * h + i * e, this._y = this._y * h + s * e, this._z = this._z * h + r * e, this._w = this._w * h + n * e, this._onChangeCallback();
    } else
      this._x = this._x * h + i * e, this._y = this._y * h + s * e, this._z = this._z * h + r * e, this._w = this._w * h + n * e, this.normalize();
    return this;
  }
  slerpQuaternions(t, e, i) {
    return this.copy(t).slerp(e, i);
  }
  random() {
    const t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), i = Math.random(), s = Math.sqrt(1 - i), r = Math.sqrt(i);
    return this.set(s * Math.sin(t), s * Math.cos(t), r * Math.sin(e), r * Math.cos(e));
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
};
fr = Symbol.iterator;
var y = class {
  constructor(t = 0, e = 0, i = 0) {
    this.x = t, this.y = e, this.z = i;
  }
  set(t, e, i) {
    return i === void 0 && (i = this.z), this.x = t, this.y = e, this.z = i, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(Ss.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Ss.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, i = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * i + r[6] * s, this.y = r[1] * e + r[4] * i + r[7] * s, this.z = r[2] * e + r[5] * i + r[8] * s, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, i = this.y, s = this.z, r = t.elements, n = 1 / (r[3] * e + r[7] * i + r[11] * s + r[15]);
    return this.x = (r[0] * e + r[4] * i + r[8] * s + r[12]) * n, this.y = (r[1] * e + r[5] * i + r[9] * s + r[13]) * n, this.z = (r[2] * e + r[6] * i + r[10] * s + r[14]) * n, this;
  }
  applyQuaternion(t) {
    const e = this.x, i = this.y, s = this.z, r = t.x, n = t.y, a = t.z, h = t.w, o = 2 * (n * s - a * i), l = 2 * (a * e - r * s), c = 2 * (r * i - n * e);
    return this.x = e + h * o + n * c - a * l, this.y = i + h * l + a * o - r * c, this.z = s + h * c + r * l - n * o, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    const e = this.x, i = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * i + r[8] * s, this.y = r[1] * e + r[5] * i + r[9] * s, this.z = r[2] * e + r[6] * i + r[10] * s, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = B(this.x, t.x, e.x), this.y = B(this.y, t.y, e.y), this.z = B(this.z, t.z, e.z), this;
  }
  clampScalar(t, e) {
    return this.x = B(this.x, t, e), this.y = B(this.y, t, e), this.z = B(this.z, t, e), this;
  }
  clampLength(t, e) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(B(i, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, i) {
    return this.x = t.x + (e.x - t.x) * i, this.y = t.y + (e.y - t.y) * i, this.z = t.z + (e.z - t.z) * i, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    const i = t.x, s = t.y, r = t.z, n = e.x, a = e.y, h = e.z;
    return this.x = s * h - r * a, this.y = r * n - i * h, this.z = i * a - s * n, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const i = t.dot(this) / e;
    return this.copy(t).multiplyScalar(i);
  }
  projectOnPlane(t) {
    return wi.copy(this).projectOnVector(t), this.sub(wi);
  }
  reflect(t) {
    return this.sub(wi.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const i = this.dot(t) / e;
    return Math.acos(B(i, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, i = this.y - t.y, s = this.z - t.z;
    return e * e + i * i + s * s;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, i) {
    const s = Math.sin(e) * t;
    return this.x = s * Math.sin(i), this.y = Math.cos(e) * t, this.z = s * Math.cos(i), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, i) {
    return this.x = t * Math.sin(e), this.y = i, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(), i = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = i, this.z = s, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, i = Math.sqrt(1 - e * e);
    return this.x = i * Math.cos(t), this.y = e, this.z = i * Math.sin(t), this;
  }
  *[fr]() {
    yield this.x, yield this.y, yield this.z;
  }
};
hr = y;
hr.prototype.isVector3 = !0;
var wi = /* @__PURE__ */ new y(), Ss = /* @__PURE__ */ new Lt(), zt = class {
  constructor(t, e, i, s, r, n, a, h, o) {
    this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, i, s, r, n, a, h, o);
  }
  set(t, e, i, s, r, n, a, h, o) {
    const l = this.elements;
    return l[0] = t, l[1] = s, l[2] = a, l[3] = e, l[4] = r, l[5] = h, l[6] = i, l[7] = n, l[8] = o, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(t) {
    const e = this.elements, i = t.elements;
    return e[0] = i[0], e[1] = i[1], e[2] = i[2], e[3] = i[3], e[4] = i[4], e[5] = i[5], e[6] = i[6], e[7] = i[7], e[8] = i[8], this;
  }
  extractBasis(t, e, i) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    const e = t.elements;
    return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const i = t.elements, s = e.elements, r = this.elements, n = i[0], a = i[3], h = i[6], o = i[1], l = i[4], c = i[7], u = i[2], d = i[5], p = i[8], f = s[0], m = s[3], M = s[6], b = s[1], g = s[4], x = s[7], v = s[2], T = s[5], _ = s[8];
    return r[0] = n * f + a * b + h * v, r[3] = n * m + a * g + h * T, r[6] = n * M + a * x + h * _, r[1] = o * f + l * b + c * v, r[4] = o * m + l * g + c * T, r[7] = o * M + l * x + c * _, r[2] = u * f + d * b + p * v, r[5] = u * m + d * g + p * T, r[8] = u * M + d * x + p * _, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], i = t[1], s = t[2], r = t[3], n = t[4], a = t[5], h = t[6], o = t[7], l = t[8];
    return e * n * l - e * a * o - i * r * l + i * a * h + s * r * o - s * n * h;
  }
  invert() {
    const t = this.elements, e = t[0], i = t[1], s = t[2], r = t[3], n = t[4], a = t[5], h = t[6], o = t[7], l = t[8], c = l * n - a * o, u = a * h - l * r, d = o * r - n * h, p = e * c + i * u + s * d;
    if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const f = 1 / p;
    return t[0] = c * f, t[1] = (s * o - l * i) * f, t[2] = (a * i - s * n) * f, t[3] = u * f, t[4] = (l * e - s * h) * f, t[5] = (s * r - a * e) * f, t[6] = d * f, t[7] = (i * h - o * e) * f, t[8] = (n * e - i * r) * f, this;
  }
  transpose() {
    let t;
    const e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    const e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, i, s, r, n, a) {
    const h = Math.cos(r), o = Math.sin(r);
    return this.set(i * h, i * o, -i * (h * n + o * a) + n + t, -s * o, s * h, -s * (-o * n + h * a) + a + e, 0, 0, 1), this;
  }
  scale(t, e) {
    return Ut("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(Si.makeScale(t, e)), this;
  }
  rotate(t) {
    return Ut("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(Si.makeRotation(-t)), this;
  }
  translate(t, e) {
    return Ut("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(Si.makeTranslation(t, e)), this;
  }
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this;
  }
  makeRotation(t) {
    const e = Math.cos(t), i = Math.sin(t);
    return this.set(e, -i, 0, i, e, 0, 0, 0, 1), this;
  }
  makeScale(t, e) {
    return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this;
  }
  equals(t) {
    const e = this.elements, i = t.elements;
    for (let s = 0; s < 9; s++) if (e[s] !== i[s]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let i = 0; i < 9; i++) this.elements[i] = t[i + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const i = this.elements;
    return t[e] = i[0], t[e + 1] = i[1], t[e + 2] = i[2], t[e + 3] = i[3], t[e + 4] = i[4], t[e + 5] = i[5], t[e + 6] = i[6], t[e + 7] = i[7], t[e + 8] = i[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
};
lr = zt;
lr.prototype.isMatrix3 = !0;
var Si = /* @__PURE__ */ new zt(), Ts = /* @__PURE__ */ new zt().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), As = /* @__PURE__ */ new zt().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function oa() {
  const t = {
    enabled: !0,
    workingColorSpace: xs,
    spaces: {},
    convert: function(r, n, a) {
      return this.enabled === !1 || n === a || !n || !a || (this.spaces[n].transfer === "srgb" && (r.r = St(r.r), r.g = St(r.g), r.b = St(r.b)), this.spaces[n].primaries !== this.spaces[a].primaries && (r.applyMatrix3(this.spaces[n].toXYZ), r.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === "srgb" && (r.r = he(r.r), r.g = he(r.g), r.b = he(r.b))), r;
    },
    workingToColorSpace: function(r, n) {
      return this.convert(r, this.workingColorSpace, n);
    },
    colorSpaceToWorking: function(r, n) {
      return this.convert(r, n, this.workingColorSpace);
    },
    getPrimaries: function(r) {
      return this.spaces[r].primaries;
    },
    getTransfer: function(r) {
      return r === "" ? vs : this.spaces[r].transfer;
    },
    getToneMappingMode: function(r) {
      return this.spaces[r].outputColorSpaceConfig.toneMappingMode || "standard";
    },
    getLuminanceCoefficients: function(r, n = this.workingColorSpace) {
      return r.fromArray(this.spaces[n].luminanceCoefficients);
    },
    define: function(r) {
      Object.assign(this.spaces, r);
    },
    _getMatrix: function(r, n, a) {
      return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[n].toXYZ);
    },
    _getDrawingBufferColorSpace: function(r) {
      return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function(r = this.workingColorSpace) {
      return this.spaces[r].workingColorSpaceConfig.unpackColorSpace;
    }
  }, e = [
    0.64,
    0.33,
    0.3,
    0.6,
    0.15,
    0.06
  ], i = [
    0.2126,
    0.7152,
    0.0722
  ], s = [0.3127, 0.329];
  return t.define({
    [xs]: {
      primaries: e,
      whitePoint: s,
      transfer: vs,
      toXYZ: Ts,
      fromXYZ: As,
      luminanceCoefficients: i,
      workingColorSpaceConfig: { unpackColorSpace: dt },
      outputColorSpaceConfig: { drawingBufferColorSpace: dt }
    },
    [dt]: {
      primaries: e,
      whitePoint: s,
      transfer: Un,
      toXYZ: Ts,
      fromXYZ: As,
      luminanceCoefficients: i,
      outputColorSpaceConfig: { drawingBufferColorSpace: dt }
    }
  }), t;
}
var K = /* @__PURE__ */ oa();
function St(t) {
  return t < 0.04045 ? t * 0.0773993808 : Math.pow(t * 0.9478672986 + 0.0521327014, 2.4);
}
function he(t) {
  return t < 31308e-7 ? t * 12.92 : 1.055 * Math.pow(t, 0.41666) - 0.055;
}
var Wt, ha = class {
  static getDataURL(t, e = "image/png") {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
    let i;
    if (t instanceof HTMLCanvasElement) i = t;
    else {
      Wt === void 0 && (Wt = mi("canvas")), Wt.width = t.width, Wt.height = t.height;
      const s = Wt.getContext("2d");
      t instanceof ImageData ? s.putImageData(t, 0, 0) : s.drawImage(t, 0, 0, t.width, t.height), i = Wt;
    }
    return i.toDataURL(e);
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = mi("canvas");
      e.width = t.width, e.height = t.height;
      const i = e.getContext("2d");
      i.drawImage(t, 0, 0, t.width, t.height);
      const s = i.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let n = 0; n < r.length; n++) r[n] = St(r[n] / 255) * 255;
      return i.putImageData(s, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let i = 0; i < e.length; i++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[i] = Math.floor(St(e[i] / 255) * 255) : e[i] = St(e[i]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return D("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}, la = 0, ns = class {
  constructor(t = null) {
    this.isTextureSource = !0, Object.defineProperty(this, "id", { value: la++ }), this.uuid = de(), this.data = t, this.dataReady = !0, this.version = 0;
  }
  getSize(t) {
    const e = this.data;
    return typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement ? t.set(e.videoWidth, e.videoHeight, 0) : typeof VideoFrame < "u" && e instanceof VideoFrame ? t.set(e.displayWidth, e.displayHeight, 0) : e !== null ? t.set(e.width || 0, e.height || 0, e.depth || 0) : t.set(0, 0, 0), t;
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
    const i = {
      uuid: this.uuid,
      url: ""
    }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let n = 0, a = s.length; n < a; n++) s[n].isDataTexture ? r.push(Ti(s[n].image)) : r.push(Ti(s[n]));
      } else r = Ti(s);
      i.url = r;
    }
    return e || (t.images[this.uuid] = i), i;
  }
};
function Ti(t) {
  return typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap ? ha.getDataURL(t) : t.data ? {
    data: Array.from(t.data),
    width: t.width,
    height: t.height,
    type: t.data.constructor.name
  } : (D("Texture: Unable to serialize Texture."), {});
}
var ca = 0, Ai = /* @__PURE__ */ new y(), et = class ui extends ue {
  constructor(e = ui.DEFAULT_IMAGE, i = ui.DEFAULT_MAPPING, s = oe, r = oe, n = Ki, a = Lr, h = pi, o = yr, l = ui.DEFAULT_ANISOTROPY, c = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: ca++ }), this.uuid = de(), this.name = "", this.source = new ns(e), this.mipmaps = [], this.mapping = i, this.channel = 0, this.wrapS = s, this.wrapT = r, this.magFilter = n, this.minFilter = a, this.anisotropy = l, this.format = h, this.internalFormat = null, this.type = o, this.offset = new P(0, 0), this.repeat = new P(1, 1), this.center = new P(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new zt(), this.generateMipmaps = !0, this.mipmapsAutoUpdate = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = c, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = !1, this.normalized = !1;
  }
  get width() {
    return this.source.getSize(Ai).x;
  }
  get height() {
    return this.source.getSize(Ai).y;
  }
  get depth() {
    return this.source.getSize(Ai).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(e, i) {
    this.updateRanges.push({
      start: e,
      count: i
    });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.mipmapsAutoUpdate = e.mipmapsAutoUpdate, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isPMREMTexture = e.isPMREMTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
  }
  setValues(e) {
    for (const i in e) {
      const s = e[i];
      if (s === void 0) {
        D(`Texture.setValues(): parameter '${i}' has value of undefined.`);
        continue;
      }
      const r = this[i];
      if (r === void 0) {
        D(`Texture.setValues(): property '${i}' does not exist.`);
        continue;
      }
      r && s && r.isVector2 && s.isVector2 || r && s && r.isVector3 && s.isVector3 || r && s && r.isMatrix3 && s.isMatrix3 ? r.copy(s) : this[i] = s;
    }
  }
  toJSON(e) {
    const i = e === void 0 || typeof e == "string";
    if (!i && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
    const s = {
      metadata: {
        version: 4.7,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(e).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      normalized: this.normalized,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      mipmapsAutoUpdate: this.mipmapsAutoUpdate,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (s.userData = this.userData), i || (e.textures[this.uuid] = s), s;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== 300) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
      case ds:
        e.x = e.x - Math.floor(e.x);
        break;
      case oe:
        e.x = e.x < 0 ? 0 : 1;
        break;
      case ps:
        Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
    }
    if (e.y < 0 || e.y > 1) switch (this.wrapT) {
      case ds:
        e.y = e.y - Math.floor(e.y);
        break;
      case oe:
        e.y = e.y < 0 ? 0 : 1;
        break;
      case ps:
        Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
    }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    e === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  set needsPMREMUpdate(e) {
    e === !0 && this.pmremVersion++;
  }
};
et.DEFAULT_IMAGE = null;
et.DEFAULT_MAPPING = 300;
et.DEFAULT_ANISOTROPY = 1;
mr = Symbol.iterator;
var At = class {
  constructor(t = 0, e = 0, i = 0, s = 1) {
    this.x = t, this.y = e, this.z = i, this.w = s;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, i, s) {
    return this.x = t, this.y = e, this.z = i, this.w = s, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    const e = this.x, i = this.y, s = this.z, r = this.w, n = t.elements;
    return this.x = n[0] * e + n[4] * i + n[8] * s + n[12] * r, this.y = n[1] * e + n[5] * i + n[9] * s + n[13] * r, this.z = n[2] * e + n[6] * i + n[10] * s + n[14] * r, this.w = n[3] * e + n[7] * i + n[11] * s + n[15] * r, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    const e = B(t.w, -1, 1);
    this.w = 2 * Math.acos(e);
    const i = Math.sqrt(1 - e * e);
    return i < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / i, this.y = t.y / i, this.z = t.z / i), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, i, s, r;
    const h = t.elements, o = h[0], l = h[4], c = h[8], u = h[1], d = h[5], p = h[9], f = h[2], m = h[6], M = h[10];
    if (Math.abs(l - u) < 0.01 && Math.abs(c - f) < 0.01 && Math.abs(p - m) < 0.01) {
      if (Math.abs(l + u) < 0.1 && Math.abs(c + f) < 0.1 && Math.abs(p + m) < 0.1 && Math.abs(o + d + M - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const g = (o + 1) / 2, x = (d + 1) / 2, v = (M + 1) / 2, T = (l + u) / 4, _ = (c + f) / 4, z = (p + m) / 4;
      return g > x && g > v ? g < 0.01 ? (i = 0, s = 0.707106781, r = 0.707106781) : (i = Math.sqrt(g), s = T / i, r = _ / i) : x > v ? x < 0.01 ? (i = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(x), i = T / s, r = z / s) : v < 0.01 ? (i = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(v), i = _ / r, s = z / r), this.set(i, s, r, e), this;
    }
    let b = Math.sqrt((m - p) * (m - p) + (c - f) * (c - f) + (u - l) * (u - l));
    return Math.abs(b) < 1e-3 && (b = 1), this.x = (m - p) / b, this.y = (c - f) / b, this.z = (u - l) / b, this.w = Math.acos((o + d + M - 1) / 2), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = B(this.x, t.x, e.x), this.y = B(this.y, t.y, e.y), this.z = B(this.z, t.z, e.z), this.w = B(this.w, t.w, e.w), this;
  }
  clampScalar(t, e) {
    return this.x = B(this.x, t, e), this.y = B(this.y, t, e), this.z = B(this.z, t, e), this.w = B(this.w, t, e), this;
  }
  clampLength(t, e) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(B(i, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, i) {
    return this.x = t.x + (e.x - t.x) * i, this.y = t.y + (e.y - t.y) * i, this.z = t.z + (e.z - t.z) * i, this.w = t.w + (e.w - t.w) * i, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[mr]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
};
cr = At;
cr.prototype.isVector4 = !0;
var ua = class extends ue {
  constructor(t = 1, e = 1, i = {}) {
    super(), i = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: Ki,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveColorBuffer: !0,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      storeMultisampledColorBuffer: !0,
      storeMultisampledDepthBuffer: !0,
      storeMultisampledStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1,
      depth: 1,
      multiview: !1,
      useArrayDepthTexture: !1
    }, i), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = i.depth, this.scissor = new At(0, 0, t, e), this.scissorTest = !1, this.viewport = new At(0, 0, t, e), this.textures = [];
    const s = i.count;
    for (let r = 0; r < s; r++)
      this.textures[r] = new et({
        width: t,
        height: e,
        depth: i.depth
      }), this.textures[r].isRenderTargetTexture = !0, this.textures[r].renderTarget = this;
    this._setTextureOptions(i), this.depthBuffer = i.depthBuffer, this.stencilBuffer = i.stencilBuffer, this.resolveColorBuffer = i.resolveColorBuffer, this.resolveDepthBuffer = i.resolveDepthBuffer, this.resolveStencilBuffer = i.resolveStencilBuffer, this.storeMultisampledColorBuffer = i.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = i.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = i.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = i.depthTexture, this.samples = i.samples, this.multiview = i.multiview, this.useArrayDepthTexture = i.useArrayDepthTexture;
  }
  _setTextureOptions(t = {}) {
    const e = {
      minFilter: Ki,
      generateMipmaps: !1,
      flipY: !1,
      internalFormat: null
    };
    t.mapping !== void 0 && (e.mapping = t.mapping), t.wrapS !== void 0 && (e.wrapS = t.wrapS), t.wrapT !== void 0 && (e.wrapT = t.wrapT), t.wrapR !== void 0 && (e.wrapR = t.wrapR), t.magFilter !== void 0 && (e.magFilter = t.magFilter), t.minFilter !== void 0 && (e.minFilter = t.minFilter), t.format !== void 0 && (e.format = t.format), t.type !== void 0 && (e.type = t.type), t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy), t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace), t.flipY !== void 0 && (e.flipY = t.flipY), t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps), t.mipmapsAutoUpdate !== void 0 && (e.mipmapsAutoUpdate = t.mipmapsAutoUpdate), t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat);
    for (let i = 0; i < this.textures.length; i++) this.textures[i].setValues(e);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  set depthTexture(t) {
    this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), t !== null && t.renderTarget === null && (t.renderTarget = this), this._depthTexture = t;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(t, e, i = 1) {
    if (this.width !== t || this.height !== e || this.depth !== i) {
      this.width = t, this.height = e, this.depth = i;
      for (let r = 0, n = this.textures.length; r < n; r++) {
        const a = this.textures[r], h = a.images ? a.images[0] : a.image;
        h.width = t, h.height = e, h.depth = i, a.isData3DTexture !== !0 && (a.isArrayTexture = h.depth > 1);
      }
      const s = this._depthTexture;
      this.textures.length === 0 && s !== null && s.renderTarget === this && (s.image.width = t, s.image.height = e, s.image.depth = i), this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let e = 0, i = t.textures.length; e < i; e++) {
      this.textures[e] = t.textures[e].clone(), this.textures[e].isRenderTargetTexture = !0, this.textures[e].renderTarget = this;
      const s = Object.assign({}, t.textures[e].image);
      this.textures[e].source = new ns(s);
    }
    if (this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveColorBuffer = t.resolveColorBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, this.storeMultisampledColorBuffer = t.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = t.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = t.storeMultisampledStencilBuffer, t.depthTexture !== null)
      if (t.depthTexture.renderTarget === t) {
        const e = t.depthTexture.clone();
        e.renderTarget = null, this.depthTexture = e;
      } else this.depthTexture = t.depthTexture;
    else this.depthTexture = null;
    return this.samples = t.samples, this.multiview = t.multiview, this.useArrayDepthTexture = t.useArrayDepthTexture, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, Go = class extends ua {
  constructor(t = 1, e = 1, i = {}) {
    super(t, e, i), this.isWebGLRenderTarget = !0;
  }
}, qo = class extends et {
  constructor(t = null, e = 1, i = 1, s = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = {
      data: t,
      width: e,
      height: i,
      depth: s
    }, this.magFilter = ft, this.minFilter = ft, this.wrapR = oe, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  copy(t) {
    return super.copy(t), this.wrapR = t.wrapR, this;
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}, Ho = class extends et {
  constructor(t = null, e = 1, i = 1, s = 1) {
    super(null), this.isData3DTexture = !0, this.image = {
      data: t,
      width: e,
      height: i,
      depth: s
    }, this.magFilter = ft, this.minFilter = ft, this.wrapR = oe, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
  copy(t) {
    return super.copy(t), this.wrapR = t.wrapR, this;
  }
}, N = class wr {
  constructor(e, i, s, r, n, a, h, o, l, c, u, d, p, f, m, M) {
    this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, i, s, r, n, a, h, o, l, c, u, d, p, f, m, M);
  }
  set(e, i, s, r, n, a, h, o, l, c, u, d, p, f, m, M) {
    const b = this.elements;
    return b[0] = e, b[4] = i, b[8] = s, b[12] = r, b[1] = n, b[5] = a, b[9] = h, b[13] = o, b[2] = l, b[6] = c, b[10] = u, b[14] = d, b[3] = p, b[7] = f, b[11] = m, b[15] = M, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new wr().fromArray(this.elements);
  }
  copy(e) {
    const i = this.elements, s = e.elements;
    return i[0] = s[0], i[1] = s[1], i[2] = s[2], i[3] = s[3], i[4] = s[4], i[5] = s[5], i[6] = s[6], i[7] = s[7], i[8] = s[8], i[9] = s[9], i[10] = s[10], i[11] = s[11], i[12] = s[12], i[13] = s[13], i[14] = s[14], i[15] = s[15], this;
  }
  copyPosition(e) {
    const i = this.elements, s = e.elements;
    return i[12] = s[12], i[13] = s[13], i[14] = s[14], this;
  }
  setFromMatrix3(e) {
    const i = e.elements;
    return this.set(i[0], i[3], i[6], 0, i[1], i[4], i[7], 0, i[2], i[5], i[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(e, i, s) {
    return this.determinantAffine() === 0 ? (e.set(1, 0, 0), i.set(0, 1, 0), s.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), i.setFromMatrixColumn(this, 1), s.setFromMatrixColumn(this, 2), this);
  }
  makeBasis(e, i, s) {
    return this.set(e.x, i.x, s.x, 0, e.y, i.y, s.y, 0, e.z, i.z, s.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(e) {
    if (e.determinantAffine() === 0) return this.identity();
    const i = this.elements, s = e.elements, r = 1 / Gt.setFromMatrixColumn(e, 0).length(), n = 1 / Gt.setFromMatrixColumn(e, 1).length(), a = 1 / Gt.setFromMatrixColumn(e, 2).length();
    return i[0] = s[0] * r, i[1] = s[1] * r, i[2] = s[2] * r, i[3] = 0, i[4] = s[4] * n, i[5] = s[5] * n, i[6] = s[6] * n, i[7] = 0, i[8] = s[8] * a, i[9] = s[9] * a, i[10] = s[10] * a, i[11] = 0, i[12] = 0, i[13] = 0, i[14] = 0, i[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    const i = this.elements, s = e.x, r = e.y, n = e.z, a = Math.cos(s), h = Math.sin(s), o = Math.cos(r), l = Math.sin(r), c = Math.cos(n), u = Math.sin(n);
    if (e.order === "XYZ") {
      const d = a * c, p = a * u, f = h * c, m = h * u;
      i[0] = o * c, i[4] = -o * u, i[8] = l, i[1] = p + f * l, i[5] = d - m * l, i[9] = -h * o, i[2] = m - d * l, i[6] = f + p * l, i[10] = a * o;
    } else if (e.order === "YXZ") {
      const d = o * c, p = o * u, f = l * c, m = l * u;
      i[0] = d + m * h, i[4] = f * h - p, i[8] = a * l, i[1] = a * u, i[5] = a * c, i[9] = -h, i[2] = p * h - f, i[6] = m + d * h, i[10] = a * o;
    } else if (e.order === "ZXY") {
      const d = o * c, p = o * u, f = l * c, m = l * u;
      i[0] = d - m * h, i[4] = -a * u, i[8] = f + p * h, i[1] = p + f * h, i[5] = a * c, i[9] = m - d * h, i[2] = -a * l, i[6] = h, i[10] = a * o;
    } else if (e.order === "ZYX") {
      const d = a * c, p = a * u, f = h * c, m = h * u;
      i[0] = o * c, i[4] = f * l - p, i[8] = d * l + m, i[1] = o * u, i[5] = m * l + d, i[9] = p * l - f, i[2] = -l, i[6] = h * o, i[10] = a * o;
    } else if (e.order === "YZX") {
      const d = a * o, p = a * l, f = h * o, m = h * l;
      i[0] = o * c, i[4] = m - d * u, i[8] = f * u + p, i[1] = u, i[5] = a * c, i[9] = -h * c, i[2] = -l * c, i[6] = p * u + f, i[10] = d - m * u;
    } else if (e.order === "XZY") {
      const d = a * o, p = a * l, f = h * o, m = h * l;
      i[0] = o * c, i[4] = -u, i[8] = l * c, i[1] = d * u + m, i[5] = a * c, i[9] = p * u - f, i[2] = f * u - p, i[6] = h * c, i[10] = m * u + d;
    }
    return i[3] = 0, i[7] = 0, i[11] = 0, i[12] = 0, i[13] = 0, i[14] = 0, i[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(da, e, pa);
  }
  lookAt(e, i, s) {
    const r = this.elements;
    return $.subVectors(e, i), $.lengthSq() === 0 && ($.z = 1), $.normalize(), Ct.crossVectors(s, $), Ct.lengthSq() === 0 && (Math.abs(s.z) === 1 ? $.x += 1e-4 : $.z += 1e-4, $.normalize(), Ct.crossVectors(s, $)), Ct.normalize(), Ee.crossVectors($, Ct), r[0] = Ct.x, r[4] = Ee.x, r[8] = $.x, r[1] = Ct.y, r[5] = Ee.y, r[9] = $.y, r[2] = Ct.z, r[6] = Ee.z, r[10] = $.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, i) {
    const s = e.elements, r = i.elements, n = this.elements, a = s[0], h = s[4], o = s[8], l = s[12], c = s[1], u = s[5], d = s[9], p = s[13], f = s[2], m = s[6], M = s[10], b = s[14], g = s[3], x = s[7], v = s[11], T = s[15], _ = r[0], z = r[4], A = r[8], w = r[12], S = r[1], I = r[5], C = r[9], k = r[13], E = r[2], R = r[6], G = r[10], Y = r[14], j = r[3], O = r[7], W = r[11], q = r[15];
    return n[0] = a * _ + h * S + o * E + l * j, n[4] = a * z + h * I + o * R + l * O, n[8] = a * A + h * C + o * G + l * W, n[12] = a * w + h * k + o * Y + l * q, n[1] = c * _ + u * S + d * E + p * j, n[5] = c * z + u * I + d * R + p * O, n[9] = c * A + u * C + d * G + p * W, n[13] = c * w + u * k + d * Y + p * q, n[2] = f * _ + m * S + M * E + b * j, n[6] = f * z + m * I + M * R + b * O, n[10] = f * A + m * C + M * G + b * W, n[14] = f * w + m * k + M * Y + b * q, n[3] = g * _ + x * S + v * E + T * j, n[7] = g * z + x * I + v * R + T * O, n[11] = g * A + x * C + v * G + T * W, n[15] = g * w + x * k + v * Y + T * q, this;
  }
  multiplyScalar(e) {
    const i = this.elements;
    return i[0] *= e, i[4] *= e, i[8] *= e, i[12] *= e, i[1] *= e, i[5] *= e, i[9] *= e, i[13] *= e, i[2] *= e, i[6] *= e, i[10] *= e, i[14] *= e, i[3] *= e, i[7] *= e, i[11] *= e, i[15] *= e, this;
  }
  determinant() {
    const e = this.elements, i = e[0], s = e[4], r = e[8], n = e[12], a = e[1], h = e[5], o = e[9], l = e[13], c = e[2], u = e[6], d = e[10], p = e[14], f = e[3], m = e[7], M = e[11], b = e[15], g = o * p - l * d, x = h * p - l * u, v = h * d - o * u, T = a * p - l * c, _ = a * d - o * c, z = a * u - h * c;
    return i * (m * g - M * x + b * v) - s * (f * g - M * T + b * _) + r * (f * x - m * T + b * z) - n * (f * v - m * _ + M * z);
  }
  determinantAffine() {
    const e = this.elements, i = e[0], s = e[4], r = e[8], n = e[1], a = e[5], h = e[9], o = e[2], l = e[6], c = e[10];
    return i * (a * c - h * l) - s * (n * c - h * o) + r * (n * l - a * o);
  }
  transpose() {
    const e = this.elements;
    let i;
    return i = e[1], e[1] = e[4], e[4] = i, i = e[2], e[2] = e[8], e[8] = i, i = e[6], e[6] = e[9], e[9] = i, i = e[3], e[3] = e[12], e[12] = i, i = e[7], e[7] = e[13], e[13] = i, i = e[11], e[11] = e[14], e[14] = i, this;
  }
  setPosition(e, i, s) {
    const r = this.elements;
    return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = i, r[14] = s), this;
  }
  invert() {
    const e = this.elements, i = e[0], s = e[1], r = e[2], n = e[3], a = e[4], h = e[5], o = e[6], l = e[7], c = e[8], u = e[9], d = e[10], p = e[11], f = e[12], m = e[13], M = e[14], b = e[15], g = i * h - s * a, x = i * o - r * a, v = i * l - n * a, T = s * o - r * h, _ = s * l - n * h, z = r * l - n * o, A = c * m - u * f, w = c * M - d * f, S = c * b - p * f, I = u * M - d * m, C = u * b - p * m, k = d * b - p * M, E = g * k - x * C + v * I + T * S - _ * w + z * A;
    if (E === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const R = 1 / E;
    return e[0] = (h * k - o * C + l * I) * R, e[1] = (r * C - s * k - n * I) * R, e[2] = (m * z - M * _ + b * T) * R, e[3] = (d * _ - u * z - p * T) * R, e[4] = (o * S - a * k - l * w) * R, e[5] = (i * k - r * S + n * w) * R, e[6] = (M * v - f * z - b * x) * R, e[7] = (c * z - d * v + p * x) * R, e[8] = (a * C - h * S + l * A) * R, e[9] = (s * S - i * C - n * A) * R, e[10] = (f * _ - m * v + b * g) * R, e[11] = (u * v - c * _ - p * g) * R, e[12] = (h * w - a * I - o * A) * R, e[13] = (i * I - s * w + r * A) * R, e[14] = (m * x - f * T - M * g) * R, e[15] = (c * T - u * x + d * g) * R, this;
  }
  scale(e) {
    const i = this.elements, s = e.x, r = e.y, n = e.z;
    return i[0] *= s, i[4] *= r, i[8] *= n, i[1] *= s, i[5] *= r, i[9] *= n, i[2] *= s, i[6] *= r, i[10] *= n, i[3] *= s, i[7] *= r, i[11] *= n, this;
  }
  getMaxScaleOnAxis() {
    const e = this.elements, i = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], s = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(i, s, r));
  }
  makeTranslation(e, i, s) {
    return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, i, 0, 0, 1, s, 0, 0, 0, 1), this;
  }
  makeRotationX(e) {
    const i = Math.cos(e), s = Math.sin(e);
    return this.set(1, 0, 0, 0, 0, i, -s, 0, 0, s, i, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e) {
    const i = Math.cos(e), s = Math.sin(e);
    return this.set(i, 0, s, 0, 0, 1, 0, 0, -s, 0, i, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e) {
    const i = Math.cos(e), s = Math.sin(e);
    return this.set(i, -s, 0, 0, s, i, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e, i) {
    const s = Math.cos(i), r = Math.sin(i), n = 1 - s, a = e.x, h = e.y, o = e.z, l = n * a, c = n * h;
    return this.set(l * a + s, l * h - r * o, l * o + r * h, 0, l * h + r * o, c * h + s, c * o - r * a, 0, l * o - r * h, c * o + r * a, n * o * o + s, 0, 0, 0, 0, 1), this;
  }
  makeScale(e, i, s) {
    return this.set(e, 0, 0, 0, 0, i, 0, 0, 0, 0, s, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, i, s, r, n, a) {
    return this.set(1, s, n, 0, e, 1, a, 0, i, r, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, i, s) {
    const r = this.elements, n = i._x, a = i._y, h = i._z, o = i._w, l = n + n, c = a + a, u = h + h, d = n * l, p = n * c, f = n * u, m = a * c, M = a * u, b = h * u, g = o * l, x = o * c, v = o * u, T = s.x, _ = s.y, z = s.z;
    return r[0] = (1 - (m + b)) * T, r[1] = (p + v) * T, r[2] = (f - x) * T, r[3] = 0, r[4] = (p - v) * _, r[5] = (1 - (d + b)) * _, r[6] = (M + g) * _, r[7] = 0, r[8] = (f + x) * z, r[9] = (M - g) * z, r[10] = (1 - (d + m)) * z, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
  }
  decompose(e, i, s) {
    const r = this.elements;
    e.x = r[12], e.y = r[13], e.z = r[14];
    const n = this.determinantAffine();
    if (n === 0)
      return s.set(1, 1, 1), i.identity(), this;
    let a = Gt.set(r[0], r[1], r[2]).length();
    const h = Gt.set(r[4], r[5], r[6]).length(), o = Gt.set(r[8], r[9], r[10]).length();
    n < 0 && (a = -a), it.copy(this);
    const l = 1 / a, c = 1 / h, u = 1 / o;
    return it.elements[0] *= l, it.elements[1] *= l, it.elements[2] *= l, it.elements[4] *= c, it.elements[5] *= c, it.elements[6] *= c, it.elements[8] *= u, it.elements[9] *= u, it.elements[10] *= u, i.setFromRotationMatrix(it), s.x = a, s.y = h, s.z = o, this;
  }
  makePerspective(e, i, s, r, n, a, h = Ce, o = !1) {
    const l = this.elements, c = 2 * n / (i - e), u = 2 * n / (s - r), d = (i + e) / (i - e), p = (s + r) / (s - r);
    let f, m;
    if (o)
      f = n / (a - n), m = a * n / (a - n);
    else if (h === 2e3)
      f = -(a + n) / (a - n), m = -2 * a * n / (a - n);
    else if (h === 2001)
      f = -a / (a - n), m = -a * n / (a - n);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + h);
    return l[0] = c, l[4] = 0, l[8] = d, l[12] = 0, l[1] = 0, l[5] = u, l[9] = p, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = f, l[14] = m, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(e, i, s, r, n, a, h = Ce, o = !1) {
    const l = this.elements, c = 2 / (i - e), u = 2 / (s - r), d = -(i + e) / (i - e), p = -(s + r) / (s - r);
    let f, m;
    if (o)
      f = 1 / (a - n), m = a / (a - n);
    else if (h === 2e3)
      f = -2 / (a - n), m = -(a + n) / (a - n);
    else if (h === 2001)
      f = -1 / (a - n), m = -n / (a - n);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + h);
    return l[0] = c, l[4] = 0, l[8] = 0, l[12] = d, l[1] = 0, l[5] = u, l[9] = 0, l[13] = p, l[2] = 0, l[6] = 0, l[10] = f, l[14] = m, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(e) {
    const i = this.elements, s = e.elements;
    for (let r = 0; r < 16; r++) if (i[r] !== s[r]) return !1;
    return !0;
  }
  fromArray(e, i = 0) {
    for (let s = 0; s < 16; s++) this.elements[s] = e[s + i];
    return this;
  }
  toArray(e = [], i = 0) {
    const s = this.elements;
    return e[i] = s[0], e[i + 1] = s[1], e[i + 2] = s[2], e[i + 3] = s[3], e[i + 4] = s[4], e[i + 5] = s[5], e[i + 6] = s[6], e[i + 7] = s[7], e[i + 8] = s[8], e[i + 9] = s[9], e[i + 10] = s[10], e[i + 11] = s[11], e[i + 12] = s[12], e[i + 13] = s[13], e[i + 14] = s[14], e[i + 15] = s[15], e;
  }
};
ur = N;
ur.prototype.isMatrix4 = !0;
var Gt = /* @__PURE__ */ new y(), it = /* @__PURE__ */ new N(), da = /* @__PURE__ */ new y(0, 0, 0), pa = /* @__PURE__ */ new y(1, 1, 1), Ct = /* @__PURE__ */ new y(), Ee = /* @__PURE__ */ new y(), $ = /* @__PURE__ */ new y(), zs = /* @__PURE__ */ new N(), Cs = /* @__PURE__ */ new Lt(), ce = class Sr {
  constructor(e = 0, i = 0, s = 0, r = Sr.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = i, this._z = s, this._order = r;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, i, s, r = this._order) {
    return this._x = e, this._y = i, this._z = s, this._order = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, i = this._order, s = !0) {
    const r = e.elements, n = r[0], a = r[4], h = r[8], o = r[1], l = r[5], c = r[9], u = r[2], d = r[6], p = r[10];
    switch (i) {
      case "XYZ":
        this._y = Math.asin(B(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(-c, p), this._z = Math.atan2(-a, n)) : (this._x = Math.atan2(d, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-B(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._y = Math.atan2(h, p), this._z = Math.atan2(o, l)) : (this._y = Math.atan2(-u, n), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(B(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, p), this._z = Math.atan2(-a, l)) : (this._y = 0, this._z = Math.atan2(o, n));
        break;
      case "ZYX":
        this._y = Math.asin(-B(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, p), this._z = Math.atan2(o, n)) : (this._x = 0, this._z = Math.atan2(-a, l));
        break;
      case "YZX":
        this._z = Math.asin(B(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-c, l), this._y = Math.atan2(-u, n)) : (this._x = 0, this._y = Math.atan2(h, p));
        break;
      case "XZY":
        this._z = Math.asin(-B(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(d, l), this._y = Math.atan2(h, n)) : (this._x = Math.atan2(-c, p), this._y = 0);
        break;
      default:
        D("Euler: .setFromRotationMatrix() encountered an unknown order: " + i);
    }
    return this._order = i, s === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, i, s) {
    return zs.makeRotationFromQuaternion(e), this.setFromRotationMatrix(zs, i, s);
  }
  setFromVector3(e, i = this._order) {
    return this.set(e.x, e.y, e.z, i);
  }
  reorder(e) {
    return Cs.setFromEuler(this), this.setFromQuaternion(Cs, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], i = 0) {
    return e[i] = this._x, e[i + 1] = this._y, e[i + 2] = this._z, e[i + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
};
ce.DEFAULT_ORDER = "XYZ";
var Tr = class {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}, fa = 0, Is = /* @__PURE__ */ new y(), qt = /* @__PURE__ */ new Lt(), xt = /* @__PURE__ */ new N(), Pe = /* @__PURE__ */ new y(), ve = /* @__PURE__ */ new y(), ma = /* @__PURE__ */ new y(), ya = /* @__PURE__ */ new Lt(), Bs = /* @__PURE__ */ new y(1, 0, 0), Rs = /* @__PURE__ */ new y(0, 1, 0), ks = /* @__PURE__ */ new y(0, 0, 1), Es = { type: "added" }, ga = { type: "removed" }, Ht = {
  type: "childadded",
  child: null
}, zi = {
  type: "childremoved",
  child: null
}, Ci = !0, Ii = !0, kt = class Ar extends ue {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: fa++ }), this.uuid = de(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Ar.DEFAULT_UP.clone();
    const e = new y(), i = new ce(), s = new Lt(), r = new y(1, 1, 1);
    function n() {
      s.setFromEuler(i, !1);
    }
    function a() {
      i.setFromQuaternion(s, void 0, !1);
    }
    i._onChange(n), s._onChange(a), Object.defineProperties(this, {
      position: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: i
      },
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: s
      },
      scale: {
        configurable: !0,
        enumerable: !0,
        value: r
      },
      modelViewMatrix: { value: new N() },
      normalMatrix: { value: new zt() }
    }), this.matrix = new N(), this.matrixWorld = new N(), this.matrixAutoUpdate = Ci, this.matrixWorldAutoUpdate = Ii, this.matrixWorldNeedsUpdate = !1, this.layers = new Tr(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null;
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale), this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, i) {
    this.quaternion.setFromAxisAngle(e, i);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, i) {
    return qt.setFromAxisAngle(e, i), this.quaternion.multiply(qt), this;
  }
  rotateOnWorldAxis(e, i) {
    return qt.setFromAxisAngle(e, i), this.quaternion.premultiply(qt), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(Bs, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Rs, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(ks, e);
  }
  translateOnAxis(e, i) {
    return Is.copy(e).applyQuaternion(this.quaternion), this.position.add(Is.multiplyScalar(i)), this;
  }
  translateX(e) {
    return this.translateOnAxis(Bs, e);
  }
  translateY(e) {
    return this.translateOnAxis(Rs, e);
  }
  translateZ(e) {
    return this.translateOnAxis(ks, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(xt.copy(this.matrixWorld).invert());
  }
  lookAt(e, i, s) {
    e.isVector3 ? Pe.copy(e) : Pe.set(e, i, s);
    const r = this.parent;
    this.updateWorldMatrix(!0, !1), ve.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? xt.lookAt(ve, Pe, this.up) : xt.lookAt(Pe, ve, this.up), this.quaternion.setFromRotationMatrix(xt), r && (xt.extractRotation(r.matrixWorld), qt.setFromRotationMatrix(xt), this.quaternion.premultiply(qt.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let i = 0; i < arguments.length; i++) this.add(arguments[i]);
      return this;
    }
    return e === this ? (V("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Es), Ht.child = e, this.dispatchEvent(Ht), Ht.child = null) : V("Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let s = 0; s < arguments.length; s++) this.remove(arguments[s]);
      return this;
    }
    const i = this.children.indexOf(e);
    return i !== -1 && (e.parent = null, this.children.splice(i, 1), e.dispatchEvent(ga), zi.child = e, this.dispatchEvent(zi), zi.child = null), this;
  }
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(!0, !1), xt.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), xt.multiply(e.parent.matrixWorld)), e.applyMatrix4(xt), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(Es), Ht.child = e, this.dispatchEvent(Ht), Ht.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, i) {
    if (this[e] === i) return this;
    for (let s = 0, r = this.children.length; s < r; s++) {
      const n = this.children[s].getObjectByProperty(e, i);
      if (n !== void 0) return n;
    }
  }
  getObjectsByProperty(e, i, s = []) {
    this[e] === i && s.push(this);
    const r = this.children;
    for (let n = 0, a = r.length; n < a; n++) r[n].getObjectsByProperty(e, i, s);
    return s;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ve, e, ma), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ve, ya, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    const i = this.matrixWorld.elements;
    return e.set(i[8], i[9], i[10]).normalize();
  }
  raycast() {
  }
  intersectsFrustum() {
    return !0;
  }
  traverse(e) {
    e(this);
    const i = this.children;
    for (let s = 0, r = i.length; s < r; s++) i[s].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const i = this.children;
    for (let s = 0, r = i.length; s < r; s++) i[s].traverseVisible(e);
  }
  traverseAncestors(e) {
    const i = this.parent;
    i !== null && (e(i), i.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    const e = this.pivot;
    if (e !== null) {
      const i = e.x, s = e.y, r = e.z, n = this.matrix.elements;
      n[12] += i - n[0] * i - n[4] * s - n[8] * r, n[13] += s - n[1] * i - n[5] * s - n[9] * r, n[14] += r - n[2] * i - n[6] * s - n[10] * r;
    }
    this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
    const i = this.children;
    for (let s = 0, r = i.length; s < r; s++) i[s].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, i, s = !1) {
    const r = this.parent;
    if (e === !0 && r !== null && r.updateWorldMatrix(!0, !1) === !0 && (s = !0), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || s) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, s = !0), i === !0) {
      const n = this.children;
      for (let a = 0, h = n.length; a < h; a++) n[a].updateWorldMatrix(!1, !0, s);
    }
    return s;
  }
  toJSON(e) {
    const i = e === void 0 || typeof e == "string", s = {};
    i && (e = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, s.metadata = {
      version: 4.7,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const r = {};
    r.uuid = this.uuid, r.type = this.type, r.name = this.name, r.castShadow = this.castShadow, r.receiveShadow = this.receiveShadow, r.visible = this.visible, r.frustumCulled = this.frustumCulled, r.renderOrder = this.renderOrder, r.static = this.static, r.matrixAutoUpdate = this.matrixAutoUpdate, r.matrixWorldAutoUpdate = this.matrixWorldAutoUpdate, Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.pivot !== null && (r.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (r.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (r.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isMesh && (r.count = this.count), this.isInstancedMesh && (r.type = "InstancedMesh", r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON()), this.morphTexture !== null && (r.morphTexture = this.morphTexture.toJSON(e))), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map((h) => ({
      ...h,
      boundingBox: h.boundingBox ? h.boundingBox.toJSON() : void 0,
      boundingSphere: h.boundingSphere ? h.boundingSphere.toJSON() : void 0
    })), r.instanceInfo = this._instanceInfo.map((h) => ({ ...h })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
    function n(h, o) {
      return h[o.uuid] === void 0 && (h[o.uuid] = o.toJSON(e)), o.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      r.geometry = n(e.geometries, this.geometry);
      const h = this.geometry.parameters;
      if (h !== void 0 && h.shapes !== void 0) {
        const o = h.shapes;
        if (Array.isArray(o)) for (let l = 0, c = o.length; l < c; l++) {
          const u = o[l];
          n(e.shapes, u);
        }
        else n(e.shapes, o);
      }
    }
    if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (n(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const h = [];
        for (let o = 0, l = this.material.length; o < l; o++) h.push(n(e.materials, this.material[o]));
        r.material = h;
      } else r.material = n(e.materials, this.material);
    if (this.children.length > 0) {
      r.children = [];
      for (let h = 0; h < this.children.length; h++) r.children.push(this.children[h].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      r.animations = [];
      for (let h = 0; h < this.animations.length; h++) {
        const o = this.animations[h];
        r.animations.push(n(e.animations, o));
      }
    }
    if (i) {
      const h = a(e.geometries), o = a(e.materials), l = a(e.textures), c = a(e.images), u = a(e.shapes), d = a(e.skeletons), p = a(e.animations), f = a(e.nodes);
      h.length > 0 && (s.geometries = h), o.length > 0 && (s.materials = o), l.length > 0 && (s.textures = l), c.length > 0 && (s.images = c), u.length > 0 && (s.shapes = u), d.length > 0 && (s.skeletons = d), p.length > 0 && (s.animations = p), f.length > 0 && (s.nodes = f);
    }
    return s.object = r, s;
    function a(h) {
      const o = [];
      for (const l in h) {
        const c = h[l];
        delete c.metadata, o.push(c);
      }
      return o;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, i = !0) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), i === !0) for (let s = 0; s < e.children.length; s++) {
      const r = e.children[s];
      this.add(r.clone());
    }
    return this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  static get DEFAULT_MATRIX_AUTO_UPDATE() {
    return Ut('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'), Ci;
  }
  static set DEFAULT_MATRIX_AUTO_UPDATE(e) {
    Ut('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'), Ci = e;
  }
  static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE() {
    return Ut('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'), Ii;
  }
  static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e) {
    Ut('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'), Ii = e;
  }
};
kt.DEFAULT_UP = /* @__PURE__ */ new y(0, 1, 0);
var Ve = class extends kt {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}, xa = { type: "move" }, Jo = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Ve(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Ve(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new y(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new y()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Ve(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new y(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new y(), this._grip.eventsEnabled = !1), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  connect(t) {
    if (t && t.hand) {
      const e = this._hand;
      if (e) for (const i of t.hand.values()) this._getHandJoint(e, i);
    }
    return this.dispatchEvent({
      type: "connected",
      data: t
    }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({
      type: "disconnected",
      data: t
    }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(t, e, i) {
    let s = null, r = null, n = null;
    const a = this._targetRay, h = this._grip, o = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (o && t.hand) {
        n = !0;
        for (const d of t.hand.values()) {
          const p = e.getJointPose(d, i), f = this._getHandJoint(o, d);
          p !== null && (f.matrix.fromArray(p.transform.matrix), f.matrix.decompose(f.position, f.quaternion, f.scale), f.matrixWorldNeedsUpdate = !0, f.jointRadius = p.radius), f.visible = p !== null;
        }
        const l = o.joints["index-finger-tip"], c = o.joints["thumb-tip"], u = l.position.distanceTo(c.position);
        o.inputState.pinching && u > 0.025 ? (o.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !o.inputState.pinching && u <= 0.015 && (o.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else h !== null && t.gripSpace && (r = e.getPose(t.gripSpace, i), r !== null && (h.matrix.fromArray(r.transform.matrix), h.matrix.decompose(h.position, h.quaternion, h.scale), h.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (h.hasLinearVelocity = !0, h.linearVelocity.copy(r.linearVelocity)) : h.hasLinearVelocity = !1, r.angularVelocity ? (h.hasAngularVelocity = !0, h.angularVelocity.copy(r.angularVelocity)) : h.hasAngularVelocity = !1, h.eventsEnabled && h.dispatchEvent({
        type: "gripUpdated",
        data: t,
        target: this
      })));
      a !== null && (s = e.getPose(t.targetRaySpace, i), s === null && r !== null && (s = r), s !== null && (a.matrix.fromArray(s.transform.matrix), a.matrix.decompose(a.position, a.quaternion, a.scale), a.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(s.linearVelocity)) : a.hasLinearVelocity = !1, s.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(s.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(xa)));
    }
    return a !== null && (a.visible = s !== null), h !== null && (h.visible = r !== null), o !== null && (o.visible = n !== null), this;
  }
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const i = new Ve();
      i.matrixAutoUpdate = !1, i.visible = !1, t.joints[e.jointName] = i, t.add(i);
    }
    return t.joints[e.jointName];
  }
}, zr = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, st = {
  h: 0,
  s: 0,
  l: 0
}, Et = {
  h: 0,
  s: 0,
  l: 0
};
function Bi(t, e, i) {
  return i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6 ? t + (e - t) * 6 * i : i < 0.5 ? e : i < 2 / 3 ? t + (e - t) * 6 * (2 / 3 - i) : t;
}
var mt = class {
  constructor(t, e, i) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, i);
  }
  set(t, e, i) {
    if (e === void 0 && i === void 0) {
      const s = t;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else this.setRGB(t, e, i);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = dt) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, K.colorSpaceToWorking(this, e), this;
  }
  setRGB(t, e, i, s = K.workingColorSpace) {
    return this.r = t, this.g = e, this.b = i, K.colorSpaceToWorking(this, s), this;
  }
  setHSL(t, e, i, s = K.workingColorSpace) {
    if (t = ss(t, 1), e = B(e, 0, 1), i = B(i, 0, 1), e === 0) this.r = this.g = this.b = i;
    else {
      const r = i <= 0.5 ? i * (1 + e) : i + e - i * e, n = 2 * i - r;
      this.r = Bi(n, r, t + 1 / 3), this.g = Bi(n, r, t), this.b = Bi(n, r, t - 1 / 3);
    }
    return K.colorSpaceToWorking(this, s), this;
  }
  setStyle(t, e = dt) {
    function i(r) {
      r !== void 0 && parseFloat(r) < 1 && D("Color: Alpha component of " + t + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r;
      const n = s[1], a = s[2];
      switch (n) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))
            return i(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e);
          if (r = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))
            return i(r[4]), this.setRGB(Math.min(100, parseFloat(r[1])) / 100, Math.min(100, parseFloat(r[2])) / 100, Math.min(100, parseFloat(r[3])) / 100, e);
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))
            return i(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e);
          break;
        default:
          D("Color: Unknown color model " + t);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const r = s[1], n = r.length;
      if (n === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, e);
      if (n === 6) return this.setHex(parseInt(r, 16), e);
      D("Color: Invalid hex color " + t);
    } else if (t && t.length > 0) return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = dt) {
    const i = zr[t.toLowerCase()];
    return i !== void 0 ? this.setHex(i, e) : D("Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = St(t.r), this.g = St(t.g), this.b = St(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = he(t.r), this.g = he(t.g), this.b = he(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = dt) {
    return K.workingToColorSpace(J.copy(this), t), Math.round(B(J.r * 255, 0, 255)) * 65536 + Math.round(B(J.g * 255, 0, 255)) * 256 + Math.round(B(J.b * 255, 0, 255));
  }
  getHexString(t = dt) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = K.workingColorSpace) {
    K.workingToColorSpace(J.copy(this), e);
    const i = J.r, s = J.g, r = J.b, n = Math.max(i, s, r), a = Math.min(i, s, r);
    let h, o;
    const l = (a + n) / 2;
    if (a === n)
      h = 0, o = 0;
    else {
      const c = n - a;
      switch (o = l <= 0.5 ? c / (n + a) : c / (2 - n - a), n) {
        case i:
          h = (s - r) / c + (s < r ? 6 : 0);
          break;
        case s:
          h = (r - i) / c + 2;
          break;
        case r:
          h = (i - s) / c + 4;
      }
      h /= 6;
    }
    return t.h = h, t.s = o, t.l = l, t;
  }
  getRGB(t, e = K.workingColorSpace) {
    return K.workingToColorSpace(J.copy(this), e), t.r = J.r, t.g = J.g, t.b = J.b, t;
  }
  getStyle(t = dt) {
    K.workingToColorSpace(J.copy(this), t);
    const e = J.r, i = J.g, s = J.b;
    return t !== "srgb" ? `color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(i * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, i) {
    return this.getHSL(st), this.setHSL(st.h + t, st.s + e, st.l + i);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, i) {
    return this.r = t.r + (e.r - t.r) * i, this.g = t.g + (e.g - t.g) * i, this.b = t.b + (e.b - t.b) * i, this;
  }
  lerpHSL(t, e) {
    this.getHSL(st), t.getHSL(Et), st.s === 0 && (st.h = Et.h), Et.s === 0 && (Et.h = st.h);
    const i = Ae(st.h, Et.h, e), s = Ae(st.s, Et.s, e), r = Ae(st.l, Et.l, e);
    return this.setHSL(i, s, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    const e = this.r, i = this.g, s = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * i + r[6] * s, this.g = r[1] * e + r[4] * i + r[7] * s, this.b = r[2] * e + r[5] * i + r[8] * s, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}, J = /* @__PURE__ */ new mt();
mt.NAMES = zr;
var Xo = class extends kt {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new ce(), this.environmentIntensity = 1, this.environmentRotation = new ce(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), this.background = t.background !== null ? t.background.clone() : null, this.environment = t.environment !== null ? t.environment.clone() : null, this.fog = t.fog !== null ? t.fog.clone() : null, this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), this.overrideMaterial = t.overrideMaterial !== null ? t.overrideMaterial.clone() : null, this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), e.object.backgroundBlurriness = this.backgroundBlurriness, e.object.backgroundIntensity = this.backgroundIntensity, e.object.backgroundRotation = this.backgroundRotation.toArray(), e.object.environmentIntensity = this.environmentIntensity, e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}, rt = /* @__PURE__ */ new y(), vt = /* @__PURE__ */ new y(), Ri = /* @__PURE__ */ new y(), bt = /* @__PURE__ */ new y(), Jt = /* @__PURE__ */ new y(), Xt = /* @__PURE__ */ new y(), Ps = /* @__PURE__ */ new y(), ki = /* @__PURE__ */ new y(), Ei = /* @__PURE__ */ new y(), Pi = /* @__PURE__ */ new y(), Vi = /* @__PURE__ */ new At(), Fi = /* @__PURE__ */ new At(), Di = /* @__PURE__ */ new At(), Vs = class ne {
  constructor(e = new y(), i = new y(), s = new y()) {
    this.a = e, this.b = i, this.c = s;
  }
  static getNormal(e, i, s, r) {
    r.subVectors(s, i), rt.subVectors(e, i), r.cross(rt);
    const n = r.lengthSq();
    return n > 0 ? r.multiplyScalar(1 / Math.sqrt(n)) : r.set(0, 0, 0);
  }
  static getBarycoord(e, i, s, r, n) {
    rt.subVectors(r, i), vt.subVectors(s, i), Ri.subVectors(e, i);
    const a = rt.dot(rt), h = rt.dot(vt), o = rt.dot(Ri), l = vt.dot(vt), c = vt.dot(Ri), u = a * l - h * h;
    if (u === 0)
      return n.set(0, 0, 0), null;
    const d = 1 / u, p = (l * o - h * c) * d, f = (a * c - h * o) * d;
    return n.set(1 - p - f, f, p);
  }
  static containsPoint(e, i, s, r) {
    return this.getBarycoord(e, i, s, r, bt) === null ? !1 : bt.x >= 0 && bt.y >= 0 && bt.x + bt.y <= 1;
  }
  static getInterpolation(e, i, s, r, n, a, h, o) {
    return this.getBarycoord(e, i, s, r, bt) === null ? (o.x = 0, o.y = 0, "z" in o && (o.z = 0), "w" in o && (o.w = 0), null) : (o.setScalar(0), o.addScaledVector(n, bt.x), o.addScaledVector(a, bt.y), o.addScaledVector(h, bt.z), o);
  }
  static getInterpolatedAttribute(e, i, s, r, n, a) {
    return Vi.setScalar(0), Fi.setScalar(0), Di.setScalar(0), Vi.fromBufferAttribute(e, i), Fi.fromBufferAttribute(e, s), Di.fromBufferAttribute(e, r), a.setScalar(0), a.addScaledVector(Vi, n.x), a.addScaledVector(Fi, n.y), a.addScaledVector(Di, n.z), a;
  }
  static isFrontFacing(e, i, s, r) {
    return rt.subVectors(s, i), vt.subVectors(e, i), rt.cross(vt).dot(r) < 0;
  }
  set(e, i, s) {
    return this.a.copy(e), this.b.copy(i), this.c.copy(s), this;
  }
  setFromPointsAndIndices(e, i, s, r) {
    return this.a.copy(e[i]), this.b.copy(e[s]), this.c.copy(e[r]), this;
  }
  setFromAttributeAndIndices(e, i, s, r) {
    return this.a.fromBufferAttribute(e, i), this.b.fromBufferAttribute(e, s), this.c.fromBufferAttribute(e, r), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return rt.subVectors(this.c, this.b), vt.subVectors(this.a, this.b), rt.cross(vt).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return ne.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, i) {
    return ne.getBarycoord(e, this.a, this.b, this.c, i);
  }
  getInterpolation(e, i, s, r, n) {
    return ne.getInterpolation(e, this.a, this.b, this.c, i, s, r, n);
  }
  containsPoint(e) {
    return ne.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return ne.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, i) {
    const s = this.a, r = this.b, n = this.c;
    let a, h;
    Jt.subVectors(r, s), Xt.subVectors(n, s), ki.subVectors(e, s);
    const o = Jt.dot(ki), l = Xt.dot(ki);
    if (o <= 0 && l <= 0) return i.copy(s);
    Ei.subVectors(e, r);
    const c = Jt.dot(Ei), u = Xt.dot(Ei);
    if (c >= 0 && u <= c) return i.copy(r);
    const d = o * u - c * l;
    if (d <= 0 && o >= 0 && c <= 0 && o - c > 0)
      return a = o / (o - c), i.copy(s).addScaledVector(Jt, a);
    Pi.subVectors(e, n);
    const p = Jt.dot(Pi), f = Xt.dot(Pi);
    if (f >= 0 && p <= f) return i.copy(n);
    const m = p * l - o * f;
    if (m <= 0 && l >= 0 && f <= 0)
      return h = l / (l - f), i.copy(s).addScaledVector(Xt, h);
    const M = c * f - p * u;
    if (M <= 0 && u - c >= 0 && p - f >= 0)
      return Ps.subVectors(n, r), h = (u - c) / (u - c + (p - f)), i.copy(r).addScaledVector(Ps, h);
    const b = 1 / (M + m + d);
    return a = m * b, h = d * b, i.copy(s).addScaledVector(Jt, a).addScaledVector(Xt, h);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}, at = class {
  constructor(t = new y(1 / 0, 1 / 0, 1 / 0), e = new y(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, i = t.length; e < i; e += 3) this.expandByPoint(nt.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, i = t.count; e < i; e++) this.expandByPoint(nt.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, i = t.length; e < i; e++) this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const i = nt.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(i), this.max.copy(t).add(i), this;
  }
  setFromObject(t, e = !1) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = !1) {
    t.updateWorldMatrix(!1, !1);
    const i = t.geometry;
    if (i !== void 0) {
      const r = i.getAttribute("position");
      if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0 && t.isBatchedMesh !== !0) for (let n = 0, a = r.count; n < a; n++)
        t.isMesh === !0 ? t.getVertexPosition(n, nt) : nt.fromBufferAttribute(r, n), nt.applyMatrix4(t.matrixWorld), this.expandByPoint(nt);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Fe.copy(t.boundingBox)) : (i.boundingBox === null && i.computeBoundingBox(), Fe.copy(i.boundingBox)), Fe.applyMatrix4(t.matrixWorld), this.union(Fe);
    }
    const s = t.children;
    for (let r = 0, n = s.length; r < n; r++) this.expandByObject(s[r], e);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return t.isEmpty() ? !1 : (this.clampPoint(t.center, nt), nt.distanceToSquared(t.center) <= t.radius * t.radius);
  }
  intersectsPlane(t) {
    let e, i;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, i = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, i = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, i += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, i += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, i += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, i += t.normal.z * this.min.z), e <= -t.constant && i >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty() || (this.getCenter(be), De.subVectors(this.max, be), Yt.subVectors(t.a, be), Zt.subVectors(t.b, be), $t.subVectors(t.c, be), !Oi(va, Yt, Zt, $t, De))) return !1;
    It.subVectors(Zt, Yt), Bt.subVectors($t, Zt), Pt.subVectors(Yt, $t);
    let e = [
      0,
      -It.z,
      It.y,
      0,
      -Bt.z,
      Bt.y,
      0,
      -Pt.z,
      Pt.y,
      It.z,
      0,
      -It.x,
      Bt.z,
      0,
      -Bt.x,
      Pt.z,
      0,
      -Pt.x,
      -It.y,
      It.x,
      0,
      -Bt.y,
      Bt.x,
      0,
      -Pt.y,
      Pt.x,
      0
    ];
    return Oi(e, Yt, Zt, $t, De) ? (Oe.crossVectors(It, Bt), e = [
      Oe.x,
      Oe.y,
      Oe.z
    ], Oi(e, Yt, Zt, $t, De)) : !1;
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, nt).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(nt).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Mt[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Mt[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Mt[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Mt[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Mt[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Mt[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Mt[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Mt[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Mt), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
  toJSON() {
    return {
      min: this.min.toArray(),
      max: this.max.toArray()
    };
  }
  fromJSON(t) {
    return this.min.fromArray(t.min), this.max.fromArray(t.max), this;
  }
}, Mt = [
  /* @__PURE__ */ new y(),
  /* @__PURE__ */ new y(),
  /* @__PURE__ */ new y(),
  /* @__PURE__ */ new y(),
  /* @__PURE__ */ new y(),
  /* @__PURE__ */ new y(),
  /* @__PURE__ */ new y(),
  /* @__PURE__ */ new y()
], nt = /* @__PURE__ */ new y(), Fe = /* @__PURE__ */ new at(), Yt = /* @__PURE__ */ new y(), Zt = /* @__PURE__ */ new y(), $t = /* @__PURE__ */ new y(), It = /* @__PURE__ */ new y(), Bt = /* @__PURE__ */ new y(), Pt = /* @__PURE__ */ new y(), be = /* @__PURE__ */ new y(), De = /* @__PURE__ */ new y(), Oe = /* @__PURE__ */ new y(), Vt = /* @__PURE__ */ new y(), va = [
  1,
  0,
  0,
  0,
  1,
  0,
  0,
  0,
  1
];
function Oi(t, e, i, s, r) {
  for (let n = 0, a = t.length - 3; n <= a; n += 3) {
    Vt.fromArray(t, n);
    const h = r.x * Math.abs(Vt.x) + r.y * Math.abs(Vt.y) + r.z * Math.abs(Vt.z), o = e.dot(Vt), l = i.dot(Vt), c = s.dot(Vt);
    if (Math.max(-Math.max(o, l, c), Math.min(o, l, c)) > h) return !1;
  }
  return !0;
}
var U = /* @__PURE__ */ new y(), Ne = /* @__PURE__ */ new P(), ba = 0, Tt = class extends ue {
  constructor(t, e, i = !1) {
    if (super(), Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: ba++ }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = i, this.usage = Ln, this.updateRanges = [], this.gpuType = ze, this.version = 0, this._normalizationScale = t !== void 0 ? rs(t) : void 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({
      start: t,
      count: e
    });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this._normalizationScale = t._normalizationScale, this;
  }
  copyAt(t, e, i) {
    t *= this.itemSize, i *= e.itemSize;
    for (let s = 0, r = this.itemSize; s < r; s++) this.array[t + s] = e.array[i + s];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2) for (let e = 0, i = this.count; e < i; e++)
      Ne.fromBufferAttribute(this, e), Ne.applyMatrix3(t), this.setXY(e, Ne.x, Ne.y);
    else if (this.itemSize === 3) for (let e = 0, i = this.count; e < i; e++)
      U.fromBufferAttribute(this, e), U.applyMatrix3(t), this.setXYZ(e, U.x, U.y, U.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, i = this.count; e < i; e++)
      U.fromBufferAttribute(this, e), U.applyMatrix4(t), this.setXYZ(e, U.x, U.y, U.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, i = this.count; e < i; e++)
      U.fromBufferAttribute(this, e), U.applyNormalMatrix(t), this.setXYZ(e, U.x, U.y, U.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, i = this.count; e < i; e++)
      U.fromBufferAttribute(this, e), U.transformDirection(t), this.setXYZ(e, U.x, U.y, U.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let i = this.array[t * this.itemSize + e];
    return this.normalized && (i = this._denormalize(i)), i;
  }
  setComponent(t, e, i) {
    return this.normalized && (i = this._normalize(i)), this.array[t * this.itemSize + e] = i, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = this._denormalize(e)), e;
  }
  setX(t, e) {
    return this.normalized && (e = this._normalize(e)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = this._denormalize(e)), e;
  }
  setY(t, e) {
    return this.normalized && (e = this._normalize(e)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = this._denormalize(e)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = this._normalize(e)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = this._denormalize(e)), e;
  }
  setW(t, e) {
    return this.normalized && (e = this._normalize(e)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, i) {
    return t *= this.itemSize, this.normalized && (e = this._normalize(e), i = this._normalize(i)), this.array[t + 0] = e, this.array[t + 1] = i, this;
  }
  setXYZ(t, e, i, s) {
    return t *= this.itemSize, this.normalized && (e = this._normalize(e), i = this._normalize(i), s = this._normalize(s)), this.array[t + 0] = e, this.array[t + 1] = i, this.array[t + 2] = s, this;
  }
  setXYZW(t, e, i, s, r) {
    return t *= this.itemSize, this.normalized && (e = this._normalize(e), i = this._normalize(i), s = this._normalize(s), r = this._normalize(r)), this.array[t + 0] = e, this.array[t + 1] = i, this.array[t + 2] = s, this.array[t + 3] = r, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const t = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return t.name = this.name, t.usage = this.usage, t.gpuType = this.gpuType, t;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  _denormalize(t) {
    const e = this._normalizationScale;
    return e !== void 0 ? Math.max(t / e, -1) : Mr(t, this.array);
  }
  _normalize(t) {
    const e = this._normalizationScale;
    return e !== void 0 ? Math.round(t * e) : _r(t, this.array);
  }
}, Ma = class extends Tt {
  constructor(t, e, i) {
    super(new Uint16Array(t), e, i);
  }
}, _a = class extends Tt {
  constructor(t, e, i) {
    super(new Uint32Array(t), e, i);
  }
}, L = class extends Tt {
  constructor(t, e, i) {
    super(new Float32Array(t), e, i);
  }
}, wa = /* @__PURE__ */ new at(), Me = /* @__PURE__ */ new y(), Ni = /* @__PURE__ */ new y(), pt = class {
  constructor(t = new y(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const i = this.center;
    e !== void 0 ? i.copy(e) : wa.setFromPoints(t).getCenter(i);
    let s = 0;
    for (let r = 0, n = t.length; r < n; r++) s = Math.max(s, i.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(s), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return this.radius >= 0 && t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    if (this.isEmpty() || t.isEmpty()) return !1;
    const e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    const i = this.center.distanceToSquared(t);
    return e.copy(t), i > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty())
      return this.center.copy(t), this.radius = 0, this;
    Me.subVectors(t, this.center);
    const e = Me.lengthSq();
    if (e > this.radius * this.radius) {
      const i = Math.sqrt(e), s = (i - this.radius) * 0.5;
      this.center.addScaledVector(Me, s / i), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (Ni.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Me.copy(t.center).add(Ni)), this.expandByPoint(Me.copy(t.center).sub(Ni))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return {
      radius: this.radius,
      center: this.center.toArray()
    };
  }
  fromJSON(t) {
    return this.radius = t.radius, this.center.fromArray(t.center), this;
  }
}, Sa = 0, tt = /* @__PURE__ */ new N(), Ui = /* @__PURE__ */ new kt(), Qt = /* @__PURE__ */ new y(), Q = /* @__PURE__ */ new at(), _e = /* @__PURE__ */ new at(), ht = /* @__PURE__ */ new y(), Ue = /* @__PURE__ */ new y(), Le = /* @__PURE__ */ new y(), ot = class Cr extends ue {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Sa++ }), this.uuid = de(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
      start: 0,
      count: 1 / 0
    }, this.userData = {}, this._transformed = !1;
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (Wn(e) ? _a : Ma)(e, 1) : this.index = e, this;
  }
  setIndirect(e, i = 0) {
    return this.indirect = e, this.indirectOffset = i, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, i) {
    return this.attributes[e] = i, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, i, s = 0) {
    this.groups.push({
      start: e,
      count: i,
      materialIndex: s
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, i) {
    this.drawRange.start = e, this.drawRange.count = i;
  }
  applyMatrix4(e) {
    const i = this.attributes.position;
    i !== void 0 && (i.applyMatrix4(e), i.needsUpdate = !0);
    const s = this.attributes.normal;
    if (s !== void 0) {
      const n = new zt().getNormalMatrix(e);
      s.applyNormalMatrix(n), s.needsUpdate = !0;
    }
    const r = this.attributes.tangent;
    return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this;
  }
  applyQuaternion(e) {
    return tt.makeRotationFromQuaternion(e), this.applyMatrix4(tt), this;
  }
  rotateX(e) {
    return tt.makeRotationX(e), this.applyMatrix4(tt), this;
  }
  rotateY(e) {
    return tt.makeRotationY(e), this.applyMatrix4(tt), this;
  }
  rotateZ(e) {
    return tt.makeRotationZ(e), this.applyMatrix4(tt), this;
  }
  translate(e, i, s) {
    return tt.makeTranslation(e, i, s), this.applyMatrix4(tt), this;
  }
  scale(e, i, s) {
    return tt.makeScale(e, i, s), this.applyMatrix4(tt), this;
  }
  lookAt(e) {
    return Ui.lookAt(e), Ui.updateMatrix(), this.applyMatrix4(Ui.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Qt).negate(), this.translate(Qt.x, Qt.y, Qt.z), this;
  }
  setFromPoints(e) {
    const i = this.getAttribute("position");
    if (i === void 0) {
      const s = [];
      for (let r = 0, n = e.length; r < n; r++) {
        const a = e[r];
        s.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new L(s, 3));
    } else {
      const s = Math.min(e.length, i.count);
      for (let r = 0; r < s; r++) {
        const n = e[r];
        i.setXYZ(r, n.x, n.y, n.z || 0);
      }
      e.length > i.count && D("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), i.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new at());
    const e = this.attributes.position, i = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      V("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new y(-1 / 0, -1 / 0, -1 / 0), new y(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), i) for (let s = 0, r = i.length; s < r; s++) {
        const n = i[s];
        Q.setFromBufferAttribute(n), this.morphTargetsRelative ? (Ue.addVectors(this.boundingBox.min, Q.min), Le.addVectors(this.boundingBox.max, Q.max), this.boundingBox.expandByPoint(Ue), this.boundingBox.expandByPoint(Le)) : (this.boundingBox.expandByPoint(Q.min), this.boundingBox.expandByPoint(Q.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && V('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new pt());
    const e = this.attributes.position, i = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      V("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new y(), 1 / 0);
      return;
    }
    if (e) {
      const s = this.boundingSphere.center;
      if (Q.setFromBufferAttribute(e), i) for (let n = 0, a = i.length; n < a; n++) {
        const h = i[n];
        _e.setFromBufferAttribute(h), this.morphTargetsRelative ? (Ue.addVectors(Q.min, _e.min), Le.addVectors(Q.max, _e.max), Q.expandByPoint(Ue), Q.expandByPoint(Le)) : (Q.expandByPoint(_e.min), Q.expandByPoint(_e.max));
      }
      Q.getCenter(s);
      let r = 0;
      for (let n = 0, a = e.count; n < a; n++)
        ht.fromBufferAttribute(e, n), r = Math.max(r, s.distanceToSquared(ht));
      if (i) for (let n = 0, a = i.length; n < a; n++) {
        const h = i[n], o = this.morphTargetsRelative;
        for (let l = 0, c = h.count; l < c; l++)
          ht.fromBufferAttribute(h, l), o && (Qt.fromBufferAttribute(e, l), ht.add(Qt)), r = Math.max(r, s.distanceToSquared(ht));
      }
      this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && V('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const e = this.index, i = this.attributes;
    if (e === null || i.position === void 0 || i.normal === void 0 || i.uv === void 0) {
      V("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const s = i.position, r = i.normal, n = i.uv;
    let a = this.getAttribute("tangent");
    (a === void 0 || a.count !== s.count) && (a = new Tt(new Float32Array(4 * s.count), 4), this.setAttribute("tangent", a));
    const h = [], o = [], l = new Uint8Array(s.count);
    for (let w = 0; w < s.count; w++)
      h[w] = new y(), o[w] = new y();
    const c = new y(), u = new y(), d = new y(), p = new P(), f = new P(), m = new P(), M = new y(), b = new y();
    function g(w, S, I) {
      l[w] = l[S] = l[I] = 1, c.fromBufferAttribute(s, w), u.fromBufferAttribute(s, S), d.fromBufferAttribute(s, I), p.fromBufferAttribute(n, w), f.fromBufferAttribute(n, S), m.fromBufferAttribute(n, I), u.sub(c), d.sub(c), f.sub(p), m.sub(p);
      const C = 1 / (f.x * m.y - m.x * f.y);
      isFinite(C) && (M.copy(u).multiplyScalar(m.y).addScaledVector(d, -f.y).multiplyScalar(C), b.copy(d).multiplyScalar(f.x).addScaledVector(u, -m.x).multiplyScalar(C), h[w].add(M), h[S].add(M), h[I].add(M), o[w].add(b), o[S].add(b), o[I].add(b));
    }
    let x = this.groups;
    x.length === 0 && (x = [{
      start: 0,
      count: e.count
    }]);
    for (let w = 0, S = x.length; w < S; ++w) {
      const I = x[w], C = I.start, k = I.count;
      for (let E = C, R = Math.min(e.count, C + k); E < R; E += 3) g(e.getX(E + 0), e.getX(E + 1), e.getX(E + 2));
    }
    const v = new y(), T = new y(), _ = new y(), z = new y();
    function A(w) {
      _.fromBufferAttribute(r, w), z.copy(_);
      const S = h[w];
      v.copy(S), v.sub(_.multiplyScalar(_.dot(S))).normalize(), v.lengthSq() === 0 && (Math.abs(z.x) < 0.9 ? v.set(1, 0, 0) : v.set(0, 1, 0), v.crossVectors(z, v).normalize()), T.crossVectors(z, S);
      const I = T.dot(o[w]) < 0 ? -1 : 1;
      a.setXYZW(w, v.x, v.y, v.z, I);
    }
    for (let w = 0, S = s.count; w < S; ++w) l[w] && A(w);
    this._transformed = !0;
  }
  computeVertexNormals() {
    const e = this.index, i = this.getAttribute("position");
    if (i !== void 0) {
      let s = this.getAttribute("normal");
      if (s === void 0 || s.count !== i.count)
        s = new Tt(new Float32Array(i.count * 3), 3), this.setAttribute("normal", s);
      else for (let d = 0, p = s.count; d < p; d++) s.setXYZ(d, 0, 0, 0);
      const r = new y(), n = new y(), a = new y(), h = new y(), o = new y(), l = new y(), c = new y(), u = new y();
      if (e) for (let d = 0, p = e.count; d < p; d += 3) {
        const f = e.getX(d + 0), m = e.getX(d + 1), M = e.getX(d + 2);
        r.fromBufferAttribute(i, f), n.fromBufferAttribute(i, m), a.fromBufferAttribute(i, M), c.subVectors(a, n), u.subVectors(r, n), c.cross(u), h.fromBufferAttribute(s, f), o.fromBufferAttribute(s, m), l.fromBufferAttribute(s, M), h.add(c), o.add(c), l.add(c), s.setXYZ(f, h.x, h.y, h.z), s.setXYZ(m, o.x, o.y, o.z), s.setXYZ(M, l.x, l.y, l.z);
      }
      else for (let d = 0, p = i.count; d < p; d += 3)
        r.fromBufferAttribute(i, d + 0), n.fromBufferAttribute(i, d + 1), a.fromBufferAttribute(i, d + 2), c.subVectors(a, n), u.subVectors(r, n), c.cross(u), s.setXYZ(d + 0, c.x, c.y, c.z), s.setXYZ(d + 1, c.x, c.y, c.z), s.setXYZ(d + 2, c.x, c.y, c.z);
      this.normalizeNormals(), s.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let i = 0, s = e.count; i < s; i++)
      ht.fromBufferAttribute(e, i), ht.normalize(), e.setXYZ(i, ht.x, ht.y, ht.z);
  }
  toNonIndexed() {
    function e(h, o) {
      const l = h.array, c = h.itemSize, u = h.normalized, d = new l.constructor(o.length * c);
      let p = 0, f = 0;
      for (let m = 0, M = o.length; m < M; m++) {
        h.isInterleavedBufferAttribute ? p = o[m] * h.data.stride + h.offset : p = o[m] * c;
        for (let b = 0; b < c; b++) d[f++] = l[p++];
      }
      return new Tt(d, c, u);
    }
    if (this.index === null)
      return D("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const i = new Cr(), s = this.index.array, r = this.attributes;
    for (const h in r) {
      const o = e(r[h], s);
      i.setAttribute(h, o);
    }
    const n = this.morphAttributes;
    for (const h in n) {
      const o = [], l = n[h];
      for (let c = 0, u = l.length; c < u; c++) {
        const d = e(l[c], s);
        o.push(d);
      }
      i.morphAttributes[h] = o;
    }
    i.morphTargetsRelative = this.morphTargetsRelative;
    const a = this.groups;
    for (let h = 0, o = a.length; h < o; h++) {
      const l = a[h];
      i.addGroup(l.start, l.count, l.materialIndex);
    }
    return i;
  }
  toJSON() {
    const e = { metadata: {
      version: 4.7,
      type: "BufferGeometry",
      generator: "BufferGeometry.toJSON"
    } };
    if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== !0) {
      const o = this.parameters;
      for (const l in o) o[l] !== void 0 && (e[l] = o[l]);
      return e;
    }
    e.data = { attributes: {} };
    const i = this.index;
    i !== null && (e.data.index = {
      type: i.array.constructor.name,
      array: Array.prototype.slice.call(i.array)
    });
    const s = this.attributes;
    for (const o in s) {
      const l = s[o];
      e.data.attributes[o] = l.toJSON(e.data);
    }
    const r = {};
    let n = !1;
    for (const o in this.morphAttributes) {
      const l = this.morphAttributes[o], c = [];
      for (let u = 0, d = l.length; u < d; u++) {
        const p = l[u];
        c.push(p.toJSON(e.data));
      }
      c.length > 0 && (r[o] = c, n = !0);
    }
    n && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const a = this.groups;
    a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
    const h = this.boundingSphere;
    return h !== null && (e.data.boundingSphere = h.toJSON()), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const i = {};
    this.name = e.name;
    const s = e.index;
    s !== null && this.setIndex(s.clone());
    const r = e.attributes;
    for (const l in r) {
      const c = r[l];
      this.setAttribute(l, c.clone(i));
    }
    const n = e.morphAttributes;
    for (const l in n) {
      const c = [], u = n[l];
      for (let d = 0, p = u.length; d < p; d++) c.push(u[d].clone(i));
      this.morphAttributes[l] = c;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const a = e.groups;
    for (let l = 0, c = a.length; l < c; l++) {
      const u = a[l];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const h = e.boundingBox;
    h !== null && (this.boundingBox = h.clone());
    const o = e.boundingSphere;
    return o !== null && (this.boundingSphere = o.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, Li = /* @__PURE__ */ new y(), Ta = /* @__PURE__ */ new y(), Aa = /* @__PURE__ */ new zt(), Ot = class {
  constructor(t = new y(1, 0, 0), e = 0) {
    this.isPlane = !0, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, i, s) {
    return this.normal.set(t, e, i), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, i) {
    const s = Li.subVectors(i, e).cross(Ta.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    const t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e, i = !0) {
    const s = t.delta(Li), r = this.normal.dot(s);
    if (r === 0)
      return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const n = -(t.start.dot(this.normal) + this.constant) / r;
    return i === !0 && (n < 0 || n > 1) ? null : e.copy(t.start).addScaledVector(s, n);
  }
  intersectsLine(t) {
    const e = this.distanceToPoint(t.start), i = this.distanceToPoint(t.end);
    return e < 0 && i > 0 || i < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    const i = e || Aa.getNormalMatrix(t), s = this.coplanarPoint(Li).applyMatrix4(t), r = this.normal.applyMatrix3(i).normalize();
    return this.constant = -s.dot(r), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return {
      normal: this.normal.toArray(),
      constant: this.constant
    };
  }
  fromJSON(t) {
    return this.normal.fromArray(t.normal), this.constant = t.constant, this;
  }
}, za = 0, pe = class extends ue {
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: za++ }), this.uuid = de(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new mt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = _i, this.stencilZFail = _i, this.stencilZPass = _i, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0)
      for (const e in t) {
        const i = t[e];
        if (i === void 0) {
          D(`Material: parameter '${e}' has value of undefined.`);
          continue;
        }
        const s = this[e];
        if (s === void 0) {
          D(`Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        s && s.isColor ? s.set(i) : s && s.isVector2 && i && i.isVector2 || s && s.isEuler && i && i.isEuler || s && s.isVector3 && i && i.isVector3 ? s.copy(i) : this[e] = i;
      }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    e && (t = {
      textures: {},
      images: {}
    });
    const i = { metadata: {
      version: 4.7,
      type: "Material",
      generator: "Material.toJSON"
    } };
    i.uuid = this.uuid, i.type = this.type, i.blending = this.blending, i.side = this.side, i.shadowSide = this.shadowSide, i.vertexColors = this.vertexColors, i.opacity = this.opacity, i.transparent = this.transparent, i.blendSrc = this.blendSrc, i.blendDst = this.blendDst, i.blendEquation = this.blendEquation, i.blendSrcAlpha = this.blendSrcAlpha, i.blendDstAlpha = this.blendDstAlpha, i.blendEquationAlpha = this.blendEquationAlpha, i.blendColor = this.blendColor.getHex(), i.blendAlpha = this.blendAlpha, i.depthFunc = this.depthFunc, i.depthTest = this.depthTest, i.depthWrite = this.depthWrite, i.colorWrite = this.colorWrite, i.clipIntersection = this.clipIntersection, i.clipShadows = this.clipShadows, i.stencilWriteMask = this.stencilWriteMask, i.stencilFunc = this.stencilFunc, i.stencilRef = this.stencilRef, i.stencilFuncMask = this.stencilFuncMask, i.stencilFail = this.stencilFail, i.stencilZFail = this.stencilZFail, i.stencilZPass = this.stencilZPass, i.stencilWrite = this.stencilWrite, i.polygonOffset = this.polygonOffset, i.polygonOffsetFactor = this.polygonOffsetFactor, i.polygonOffsetUnits = this.polygonOffsetUnits, i.dithering = this.dithering, i.alphaTest = this.alphaTest, i.alphaHash = this.alphaHash, i.alphaToCoverage = this.alphaToCoverage, i.premultipliedAlpha = this.premultipliedAlpha, i.forceSinglePass = this.forceSinglePass, i.allowOverride = this.allowOverride, i.visible = this.visible, i.toneMapped = this.toneMapped, i.name = this.name, this.color && this.color.isColor && (i.color = this.color.getHex()), this.roughness !== void 0 && (i.roughness = this.roughness), this.metalness !== void 0 && (i.metalness = this.metalness), this.sheen !== void 0 && (i.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (i.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (i.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (i.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (i.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (i.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (i.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (i.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (i.shininess = this.shininess), this.clearcoat !== void 0 && (i.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (i.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (i.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (i.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(t).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (i.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (i.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, i.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (i.sheenColorMap = this.sheenColorMap.toJSON(t).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (i.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid), this.dispersion !== void 0 && (i.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (i.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (i.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (i.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (i.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (i.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (i.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (i.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (i.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (i.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (i.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (i.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (i.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (i.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (i.lightMap = this.lightMap.toJSON(t).uuid, i.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (i.aoMap = this.aoMap.toJSON(t).uuid, i.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (i.bumpMap = this.bumpMap.toJSON(t).uuid, i.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (i.normalMap = this.normalMap.toJSON(t).uuid, i.normalMapType = this.normalMapType, i.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (i.displacementMap = this.displacementMap.toJSON(t).uuid, i.displacementScale = this.displacementScale, i.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (i.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (i.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (i.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (i.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (i.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (i.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (i.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (i.combine = this.combine)), this.envMapRotation !== void 0 && (i.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (i.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (i.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (i.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (i.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (i.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (i.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (i.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (i.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && (i.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (i.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (i.size = this.size), this.sizeAttenuation !== void 0 && (i.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (i.clippingPlanes = this.clippingPlanes.map((r) => r.toJSON())), this.rotation !== void 0 && (i.rotation = this.rotation), this.depthPacking !== void 0 && (i.depthPacking = this.depthPacking), this.linewidth !== void 0 && (i.linewidth = this.linewidth), this.linecap !== void 0 && (i.linecap = this.linecap), this.linejoin !== void 0 && (i.linejoin = this.linejoin), this.dashSize !== void 0 && (i.dashSize = this.dashSize), this.gapSize !== void 0 && (i.gapSize = this.gapSize), this.scale !== void 0 && (i.scale = this.scale), this.wireframe !== void 0 && (i.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (i.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (i.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (i.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (i.flatShading = this.flatShading), this.fog !== void 0 && (i.fog = this.fog), Object.keys(this.userData).length > 0 && (i.userData = this.userData);
    function s(r) {
      const n = [];
      for (const a in r) {
        const h = r[a];
        delete h.metadata, n.push(h);
      }
      return n;
    }
    if (e) {
      const r = s(t.textures), n = s(t.images);
      r.length > 0 && (i.textures = r), n.length > 0 && (i.images = n);
    }
    return i;
  }
  fromJSON(t, e) {
    if (t.uuid !== void 0 && (this.uuid = t.uuid), t.name !== void 0 && (this.name = t.name), t.color !== void 0 && this.color !== void 0 && this.color.setHex(t.color), t.roughness !== void 0 && (this.roughness = t.roughness), t.metalness !== void 0 && (this.metalness = t.metalness), t.sheen !== void 0 && (this.sheen = t.sheen), t.sheenColor !== void 0 && (this.sheenColor = new mt().setHex(t.sheenColor)), t.sheenRoughness !== void 0 && (this.sheenRoughness = t.sheenRoughness), t.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(t.emissive), t.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(t.specular), t.specularIntensity !== void 0 && (this.specularIntensity = t.specularIntensity), t.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(t.specularColor), t.shininess !== void 0 && (this.shininess = t.shininess), t.clearcoat !== void 0 && (this.clearcoat = t.clearcoat), t.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = t.clearcoatRoughness), t.diffuseRoughness !== void 0 && (this.diffuseRoughness = t.diffuseRoughness), t.dispersion !== void 0 && (this.dispersion = t.dispersion), t.retroreflectivity !== void 0 && (this.retroreflectivity = t.retroreflectivity), t.iridescence !== void 0 && (this.iridescence = t.iridescence), t.iridescenceIOR !== void 0 && (this.iridescenceIOR = t.iridescenceIOR), t.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = t.iridescenceThicknessMinimum), t.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = t.iridescenceThicknessMaximum), t.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = t.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = t.iridescenceThicknessRange[1]), t.transmission !== void 0 && (this.transmission = t.transmission), t.thickness !== void 0 && (this.thickness = t.thickness), t.attenuationDistance !== void 0 && (this.attenuationDistance = t.attenuationDistance === null ? 1 / 0 : t.attenuationDistance), t.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(t.attenuationColor), t.anisotropy !== void 0 && (this.anisotropy = t.anisotropy), t.anisotropyRotation !== void 0 && (this.anisotropyRotation = t.anisotropyRotation), t.fog !== void 0 && (this.fog = t.fog), t.flatShading !== void 0 && (this.flatShading = t.flatShading), t.blending !== void 0 && (this.blending = t.blending), t.combine !== void 0 && (this.combine = t.combine), t.side !== void 0 && (this.side = t.side), t.shadowSide !== void 0 && (this.shadowSide = t.shadowSide), t.opacity !== void 0 && (this.opacity = t.opacity), t.transparent !== void 0 && (this.transparent = t.transparent), t.alphaTest !== void 0 && (this.alphaTest = t.alphaTest), t.alphaHash !== void 0 && (this.alphaHash = t.alphaHash), t.depthFunc !== void 0 && (this.depthFunc = t.depthFunc), t.depthTest !== void 0 && (this.depthTest = t.depthTest), t.depthWrite !== void 0 && (this.depthWrite = t.depthWrite), t.colorWrite !== void 0 && (this.colorWrite = t.colorWrite), t.clippingPlanes !== void 0 && (this.clippingPlanes = t.clippingPlanes.map((i) => new Ot().fromJSON(i))), t.clipIntersection !== void 0 && (this.clipIntersection = t.clipIntersection), t.clipShadows !== void 0 && (this.clipShadows = t.clipShadows), t.depthPacking !== void 0 && (this.depthPacking = t.depthPacking), t.blendSrc !== void 0 && (this.blendSrc = t.blendSrc), t.blendDst !== void 0 && (this.blendDst = t.blendDst), t.blendEquation !== void 0 && (this.blendEquation = t.blendEquation), t.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = t.blendSrcAlpha), t.blendDstAlpha !== void 0 && (this.blendDstAlpha = t.blendDstAlpha), t.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = t.blendEquationAlpha), t.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(t.blendColor), t.blendAlpha !== void 0 && (this.blendAlpha = t.blendAlpha), t.stencilWriteMask !== void 0 && (this.stencilWriteMask = t.stencilWriteMask), t.stencilFunc !== void 0 && (this.stencilFunc = t.stencilFunc), t.stencilRef !== void 0 && (this.stencilRef = t.stencilRef), t.stencilFuncMask !== void 0 && (this.stencilFuncMask = t.stencilFuncMask), t.stencilFail !== void 0 && (this.stencilFail = t.stencilFail), t.stencilZFail !== void 0 && (this.stencilZFail = t.stencilZFail), t.stencilZPass !== void 0 && (this.stencilZPass = t.stencilZPass), t.stencilWrite !== void 0 && (this.stencilWrite = t.stencilWrite), t.wireframe !== void 0 && (this.wireframe = t.wireframe), t.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = t.wireframeLinewidth), t.wireframeLinecap !== void 0 && (this.wireframeLinecap = t.wireframeLinecap), t.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = t.wireframeLinejoin), t.rotation !== void 0 && (this.rotation = t.rotation), t.linewidth !== void 0 && (this.linewidth = t.linewidth), t.linecap !== void 0 && (this.linecap = t.linecap), t.linejoin !== void 0 && (this.linejoin = t.linejoin), t.dashSize !== void 0 && (this.dashSize = t.dashSize), t.gapSize !== void 0 && (this.gapSize = t.gapSize), t.scale !== void 0 && (this.scale = t.scale), t.polygonOffset !== void 0 && (this.polygonOffset = t.polygonOffset), t.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = t.polygonOffsetFactor), t.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = t.polygonOffsetUnits), t.dithering !== void 0 && (this.dithering = t.dithering), t.alphaToCoverage !== void 0 && (this.alphaToCoverage = t.alphaToCoverage), t.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = t.premultipliedAlpha), t.forceSinglePass !== void 0 && (this.forceSinglePass = t.forceSinglePass), t.allowOverride !== void 0 && (this.allowOverride = t.allowOverride), t.visible !== void 0 && (this.visible = t.visible), t.toneMapped !== void 0 && (this.toneMapped = t.toneMapped), t.userData !== void 0 && (this.userData = t.userData), t.vertexColors !== void 0 && (typeof t.vertexColors == "number" ? this.vertexColors = t.vertexColors > 0 : this.vertexColors = t.vertexColors), t.size !== void 0 && (this.size = t.size), t.sizeAttenuation !== void 0 && (this.sizeAttenuation = t.sizeAttenuation), t.map !== void 0 && (this.map = e[t.map] || null), t.matcap !== void 0 && (this.matcap = e[t.matcap] || null), t.alphaMap !== void 0 && (this.alphaMap = e[t.alphaMap] || null), t.bumpMap !== void 0 && (this.bumpMap = e[t.bumpMap] || null), t.bumpScale !== void 0 && (this.bumpScale = t.bumpScale), t.normalMap !== void 0 && (this.normalMap = e[t.normalMap] || null), t.normalMapType !== void 0 && (this.normalMapType = t.normalMapType), t.normalScale !== void 0) {
      let i = t.normalScale;
      Array.isArray(i) === !1 && (i = [i, i]), this.normalScale = new P().fromArray(i);
    }
    return t.displacementMap !== void 0 && (this.displacementMap = e[t.displacementMap] || null), t.displacementScale !== void 0 && (this.displacementScale = t.displacementScale), t.displacementBias !== void 0 && (this.displacementBias = t.displacementBias), t.roughnessMap !== void 0 && (this.roughnessMap = e[t.roughnessMap] || null), t.metalnessMap !== void 0 && (this.metalnessMap = e[t.metalnessMap] || null), t.emissiveMap !== void 0 && (this.emissiveMap = e[t.emissiveMap] || null), t.emissiveIntensity !== void 0 && (this.emissiveIntensity = t.emissiveIntensity), t.specularMap !== void 0 && (this.specularMap = e[t.specularMap] || null), t.specularIntensityMap !== void 0 && (this.specularIntensityMap = e[t.specularIntensityMap] || null), t.specularColorMap !== void 0 && (this.specularColorMap = e[t.specularColorMap] || null), t.envMap !== void 0 && (this.envMap = e[t.envMap] || null), t.envMapRotation !== void 0 && this.envMapRotation.fromArray(t.envMapRotation), t.envMapIntensity !== void 0 && (this.envMapIntensity = t.envMapIntensity), t.reflectivity !== void 0 && (this.reflectivity = t.reflectivity), t.refractionRatio !== void 0 && (this.refractionRatio = t.refractionRatio), t.lightMap !== void 0 && (this.lightMap = e[t.lightMap] || null), t.lightMapIntensity !== void 0 && (this.lightMapIntensity = t.lightMapIntensity), t.aoMap !== void 0 && (this.aoMap = e[t.aoMap] || null), t.aoMapIntensity !== void 0 && (this.aoMapIntensity = t.aoMapIntensity), t.gradientMap !== void 0 && (this.gradientMap = e[t.gradientMap] || null), t.clearcoatMap !== void 0 && (this.clearcoatMap = e[t.clearcoatMap] || null), t.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = e[t.clearcoatRoughnessMap] || null), t.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = e[t.clearcoatNormalMap] || null), t.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new P().fromArray(t.clearcoatNormalScale)), t.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = e[t.diffuseRoughnessMap] || null), t.iridescenceMap !== void 0 && (this.iridescenceMap = e[t.iridescenceMap] || null), t.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = e[t.iridescenceThicknessMap] || null), t.transmissionMap !== void 0 && (this.transmissionMap = e[t.transmissionMap] || null), t.thicknessMap !== void 0 && (this.thicknessMap = e[t.thicknessMap] || null), t.anisotropyMap !== void 0 && (this.anisotropyMap = e[t.anisotropyMap] || null), t.sheenColorMap !== void 0 && (this.sheenColorMap = e[t.sheenColorMap] || null), t.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = e[t.sheenRoughnessMap] || null), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    const e = t.clippingPlanes;
    let i = null;
    if (e !== null) {
      const s = e.length;
      i = new Array(s);
      for (let r = 0; r !== s; ++r) i[r] = e[r].clone();
    }
    return this.clippingPlanes = i, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.allowOverride = t.allowOverride, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
}, _t = /* @__PURE__ */ new y(), Wi = /* @__PURE__ */ new y(), We = /* @__PURE__ */ new y(), Ge = /* @__PURE__ */ new y(), as = class {
  constructor(t = new y(), e = new y(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, _t)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    const i = e.dot(this.direction);
    return i < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, i);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    const e = _t.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (_t.copy(this.origin).addScaledVector(this.direction, e), _t.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, i, s) {
    Wi.copy(t).add(e).multiplyScalar(0.5), We.copy(e).sub(t).normalize(), Ge.copy(this.origin).sub(Wi);
    const r = t.distanceTo(e) * 0.5, n = -this.direction.dot(We), a = Ge.dot(this.direction), h = -Ge.dot(We), o = Ge.lengthSq(), l = Math.abs(1 - n * n);
    let c, u, d, p;
    if (l > 0)
      if (c = n * h - a, u = n * a - h, p = r * l, c >= 0)
        if (u >= -p)
          if (u <= p) {
            const f = 1 / l;
            c *= f, u *= f, d = c * (c + n * u + 2 * a) + u * (n * c + u + 2 * h) + o;
          } else
            u = r, c = Math.max(0, -(n * u + a)), d = -c * c + u * (u + 2 * h) + o;
        else
          u = -r, c = Math.max(0, -(n * u + a)), d = -c * c + u * (u + 2 * h) + o;
      else u <= -p ? (c = Math.max(0, -(-n * r + a)), u = c > 0 ? -r : Math.min(Math.max(-r, -h), r), d = -c * c + u * (u + 2 * h) + o) : u <= p ? (c = 0, u = Math.min(Math.max(-r, -h), r), d = u * (u + 2 * h) + o) : (c = Math.max(0, -(n * r + a)), u = c > 0 ? r : Math.min(Math.max(-r, -h), r), d = -c * c + u * (u + 2 * h) + o);
    else
      u = n > 0 ? -r : r, c = Math.max(0, -(n * u + a)), d = -c * c + u * (u + 2 * h) + o;
    return i && i.copy(this.origin).addScaledVector(this.direction, c), s && s.copy(Wi).addScaledVector(We, u), d;
  }
  intersectSphere(t, e) {
    if (t.radius < 0) return null;
    _t.subVectors(t.center, this.origin);
    const i = _t.dot(this.direction), s = _t.dot(_t) - i * i, r = t.radius * t.radius;
    if (s > r) return null;
    const n = Math.sqrt(r - s), a = i - n, h = i + n;
    return h < 0 ? null : a < 0 ? this.at(h, e) : this.at(a, e);
  }
  intersectsSphere(t) {
    return t.radius < 0 ? !1 : this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    const e = t.normal.dot(this.direction);
    if (e === 0)
      return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    const i = -(this.origin.dot(t.normal) + t.constant) / e;
    return i >= 0 ? i : null;
  }
  intersectPlane(t, e) {
    const i = this.distanceToPlane(t);
    return i === null ? null : this.at(i, e);
  }
  intersectsPlane(t) {
    const e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let i, s, r, n, a, h;
    const o = 1 / this.direction.x, l = 1 / this.direction.y, c = 1 / this.direction.z, u = this.origin;
    return o >= 0 ? (i = (t.min.x - u.x) * o, s = (t.max.x - u.x) * o) : (i = (t.max.x - u.x) * o, s = (t.min.x - u.x) * o), l >= 0 ? (r = (t.min.y - u.y) * l, n = (t.max.y - u.y) * l) : (r = (t.max.y - u.y) * l, n = (t.min.y - u.y) * l), i > n || r > s || ((r > i || isNaN(i)) && (i = r), (n < s || isNaN(s)) && (s = n), c >= 0 ? (a = (t.min.z - u.z) * c, h = (t.max.z - u.z) * c) : (a = (t.max.z - u.z) * c, h = (t.min.z - u.z) * c), i > h || a > s) || ((a > i || i !== i) && (i = a), (h < s || s !== s) && (s = h), s < 0) ? null : this.at(i >= 0 ? i : s, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, _t) !== null;
  }
  intersectTriangle(t, e, i, s, r) {
    const n = this.origin, a = this.direction, h = a.x, o = a.y, l = a.z, c = t.x - n.x, u = t.y - n.y, d = t.z - n.z, p = e.x - n.x, f = e.y - n.y, m = e.z - n.z, M = i.x - n.x, b = i.y - n.y, g = i.z - n.z, x = Math.abs(h), v = Math.abs(o), T = Math.abs(l);
    let _, z, A, w, S, I, C, k, E, R, G, Y;
    if (x >= v && x >= T ? (A = h, I = c, E = p, Y = M, h >= 0 ? (_ = o, z = l, w = u, S = d, C = f, k = m, R = b, G = g) : (_ = l, z = o, w = d, S = u, C = m, k = f, R = g, G = b)) : v >= T ? (A = o, I = u, E = f, Y = b, o >= 0 ? (_ = l, z = h, w = d, S = c, C = m, k = p, R = g, G = M) : (_ = h, z = l, w = c, S = d, C = p, k = m, R = M, G = g)) : (A = l, I = d, E = m, Y = g, l >= 0 ? (_ = h, z = o, w = c, S = u, C = p, k = f, R = M, G = b) : (_ = o, z = h, w = u, S = c, C = f, k = p, R = b, G = M)), A === 0) return null;
    const j = _ / A, O = z / A, W = 1 / A, q = w - j * I, gt = S - O * I, fe = C - j * E, ke = k - O * E, me = R - j * Y, us = G - O * Y, ye = me * ke - us * fe, ge = q * us - gt * me, xe = fe * gt - ke * q;
    if (s) {
      if (ye < 0 || ge < 0 || xe < 0) return null;
    } else if ((ye < 0 || ge < 0 || xe < 0) && (ye > 0 || ge > 0 || xe > 0)) return null;
    const vi = ye + ge + xe;
    if (vi === 0) return null;
    const bi = W * (ye * I + ge * E + xe * Y);
    return (vi > 0 ? bi < 0 : bi > 0) ? null : this.at(bi / vi, r);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, Ca = class extends pe {
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new mt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new ce(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}, Fs = /* @__PURE__ */ new N(), Ft = /* @__PURE__ */ new as(), qe = /* @__PURE__ */ new pt(), Ds = /* @__PURE__ */ new y(), He = /* @__PURE__ */ new y(), Je = /* @__PURE__ */ new y(), Xe = /* @__PURE__ */ new y(), Os = /* @__PURE__ */ new y(), Ns = /* @__PURE__ */ new y(), Us = /* @__PURE__ */ new y(), Ye = /* @__PURE__ */ new P(), Ze = /* @__PURE__ */ new P(), $e = /* @__PURE__ */ new P(), Gi = /* @__PURE__ */ new At(), Qe = /* @__PURE__ */ new At(), Ls = /* @__PURE__ */ new y(), Ke = /* @__PURE__ */ new y(), xi = class extends kt {
  constructor(t = new ot(), e = new Ca()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = t.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, t.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this.count = t.count, this;
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, e = Object.keys(t);
    if (e.length > 0) {
      const i = t[e[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, r = i.length; s < r; s++) {
          const n = i[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[n] = s;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    return this.getVertexAttribute("position", t, e);
  }
  getVertexAttribute(t, e, i) {
    const s = this.geometry, r = s.attributes[t], n = s.morphAttributes[t], a = s.morphTargetsRelative;
    i.fromBufferAttribute(r, e);
    const h = this.morphTargetInfluences;
    if (n && h) {
      Qe.setScalar(0);
      for (let o = 0, l = n.length; o < l; o++) {
        const c = h[o];
        c !== 0 && (Gi.fromBufferAttribute(n[o], e), a ? Qe.addScaledVector(Gi, c) : Qe.addScaledVector(Gi.sub(i), c));
      }
      i.add(Qe);
    }
    return i;
  }
  intersectsFrustum(t) {
    return t.intersectsObject(this);
  }
  raycast(t, e) {
    const i = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (i.boundingSphere === null && i.computeBoundingSphere(), qe.copy(i.boundingSphere), qe.applyMatrix4(r), Ft.copy(t.ray).recast(t.near), !(qe.containsPoint(Ft.origin) === !1 && (Ft.intersectSphere(qe, Ds) === null || Ft.origin.distanceToSquared(Ds) > (t.far - t.near) ** 2)) && (Fs.copy(r).invert(), Ft.copy(t.ray).applyMatrix4(Fs), !(i.boundingBox !== null && Ft.intersectsBox(i.boundingBox) === !1) && this._computeIntersections(t, e, Ft)));
  }
  _computeIntersections(t, e, i) {
    let s;
    const r = this.geometry, n = this.material, a = r.index, h = r.attributes.position, o = r.attributes.uv, l = r.attributes.uv1, c = r.attributes.normal, u = r.groups, d = r.drawRange;
    if (a !== null)
      if (Array.isArray(n)) for (let p = 0, f = u.length; p < f; p++) {
        const m = u[p], M = n[m.materialIndex], b = Math.max(m.start, d.start), g = Math.min(a.count, Math.min(m.start + m.count, d.start + d.count));
        for (let x = b, v = g; x < v; x += 3) {
          const T = a.getX(x), _ = a.getX(x + 1), z = a.getX(x + 2);
          s = je(this, M, t, i, o, l, c, T, _, z), s && (s.faceIndex = Math.floor(x / 3), s.face.materialIndex = m.materialIndex, e.push(s));
        }
      }
      else {
        const p = Math.max(0, d.start), f = Math.min(a.count, d.start + d.count);
        for (let m = p, M = f; m < M; m += 3) {
          const b = a.getX(m), g = a.getX(m + 1), x = a.getX(m + 2);
          s = je(this, n, t, i, o, l, c, b, g, x), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
        }
      }
    else if (h !== void 0)
      if (Array.isArray(n)) for (let p = 0, f = u.length; p < f; p++) {
        const m = u[p], M = n[m.materialIndex], b = Math.max(m.start, d.start), g = Math.min(h.count, Math.min(m.start + m.count, d.start + d.count));
        for (let x = b, v = g; x < v; x += 3) {
          const T = x, _ = x + 1, z = x + 2;
          s = je(this, M, t, i, o, l, c, T, _, z), s && (s.faceIndex = Math.floor(x / 3), s.face.materialIndex = m.materialIndex, e.push(s));
        }
      }
      else {
        const p = Math.max(0, d.start), f = Math.min(h.count, d.start + d.count);
        for (let m = p, M = f; m < M; m += 3) {
          const b = m, g = m + 1, x = m + 2;
          s = je(this, n, t, i, o, l, c, b, g, x), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
        }
      }
  }
};
function Ia(t, e, i, s, r, n, a, h) {
  let o;
  if (e.side === 1 ? o = s.intersectTriangle(a, n, r, !0, h) : o = s.intersectTriangle(r, n, a, e.side === 0, h), o === null) return null;
  Ke.copy(h), Ke.applyMatrix4(t.matrixWorld);
  const l = i.ray.origin.distanceTo(Ke);
  return l < i.near || l > i.far ? null : {
    distance: l,
    point: Ke.clone(),
    object: t
  };
}
function je(t, e, i, s, r, n, a, h, o, l) {
  t.getVertexAttribute("position", h, He), t.getVertexAttribute("position", o, Je), t.getVertexAttribute("position", l, Xe);
  const c = Ia(t, e, i, s, He, Je, Xe, Ls);
  if (c) {
    const u = new y();
    Vs.getBarycoord(Ls, He, Je, Xe, u), r && (t.getVertexAttribute("uv", h, Ye), t.getVertexAttribute("uv", o, Ze), t.getVertexAttribute("uv", l, $e), c.uv = new P().addScaledVector(Ye, u.x).addScaledVector(Ze, u.y).addScaledVector($e, u.z)), n && (t.getVertexAttribute("uv1", h, Ye), t.getVertexAttribute("uv1", o, Ze), t.getVertexAttribute("uv1", l, $e), c.uv1 = new P().addScaledVector(Ye, u.x).addScaledVector(Ze, u.y).addScaledVector($e, u.z)), a && (t.getVertexAttribute("normal", h, Os), t.getVertexAttribute("normal", o, Ns), t.getVertexAttribute("normal", l, Us), c.normal = new y().addScaledVector(Os, u.x).addScaledVector(Ns, u.y).addScaledVector(Us, u.z), c.normal.dot(s.direction) > 0 && c.normal.multiplyScalar(-1));
    const d = {
      a: h,
      b: o,
      c: l,
      normal: new y(),
      materialIndex: 0
    };
    Vs.getNormal(He, Je, Xe, d.normal), c.face = d, c.barycoord = u;
  }
  return c;
}
var di = class extends et {
  constructor(t = null, e = 1, i = 1, s, r, n, a, h, o = ft, l = ft, c, u) {
    super(null, n, a, h, o, l, s, r, c, u), this.isDataTexture = !0, this.image = {
      data: t,
      width: e,
      height: i
    }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}, Ws = class extends Tt {
  constructor(t, e, i, s = 1) {
    super(t, e, i), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = s;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = !0, t;
  }
}, Kt = /* @__PURE__ */ new N(), Gs = /* @__PURE__ */ new N(), ti = [], qs = /* @__PURE__ */ new at(), Ba = /* @__PURE__ */ new N(), we = /* @__PURE__ */ new xi(), Se = /* @__PURE__ */ new pt(), Yo = class extends xi {
  constructor(t, e, i) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new Ws(new Float32Array(i * 16), 16), this.instanceColor = null, this.morphTexture = null, this.previousMorphTexture = null, this.count = i, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < i; s++) this.setMatrixAt(s, Ba);
  }
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new at()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let i = 0; i < e; i++)
      this.getMatrixAt(i, Kt), qs.copy(t.boundingBox).applyMatrix4(Kt), this.boundingBox.union(qs);
  }
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new pt()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let i = 0; i < e; i++)
      this.getMatrixAt(i, Kt), Se.copy(t.boundingSphere).applyMatrix4(Kt), this.boundingSphere.union(Se);
  }
  copy(t, e) {
    return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), this.morphTexture = t.morphTexture !== null ? t.morphTexture.clone() : null, this.instanceColor = t.instanceColor !== null ? t.instanceColor.clone() : null, this.count = t.count, this.boundingBox = t.boundingBox !== null ? t.boundingBox.clone() : null, this.boundingSphere = t.boundingSphere !== null ? t.boundingSphere.clone() : null, this;
  }
  getColorAt(t, e) {
    return this.instanceColor === null ? e.setRGB(1, 1, 1) : e.fromArray(this.instanceColor.array, t * 3);
  }
  getMatrixAt(t, e) {
    return e.fromArray(this.instanceMatrix.array, t * 16);
  }
  getMorphAt(t, e) {
    const i = e.morphTargetInfluences, s = this.morphTexture.source.data.data, r = t * (i.length + 1) + 1;
    for (let n = 0; n < i.length; n++) i[n] = s[r + n];
  }
  raycast(t, e) {
    const i = this.matrixWorld, s = this.count;
    if (we.geometry = this.geometry, we.material = this.material, we.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Se.copy(this.boundingSphere), Se.applyMatrix4(i), t.ray.intersectsSphere(Se) !== !1))
      for (let r = 0; r < s; r++) {
        this.getMatrixAt(r, Kt), Gs.multiplyMatrices(i, Kt), we.matrixWorld = Gs, we.raycast(t, ti);
        for (let n = 0, a = ti.length; n < a; n++) {
          const h = ti[n];
          h.instanceId = r, h.object = this, e.push(h);
        }
        ti.length = 0;
      }
  }
  setColorAt(t, e) {
    return this.instanceColor === null && (this.instanceColor = new Ws(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3), this;
  }
  setMatrixAt(t, e) {
    return e.toArray(this.instanceMatrix.array, t * 16), this;
  }
  setMorphAt(t, e) {
    const i = e.morphTargetInfluences, s = i.length + 1;
    this.morphTexture === null && (this.morphTexture = new di(new Float32Array(s * this.count), s, this.count, xr, ze));
    const r = this.morphTexture.source.data.data;
    let n = 0;
    for (let o = 0; o < i.length; o++) n += i[o];
    const a = this.geometry.morphTargetsRelative ? 1 : 1 - n, h = s * t;
    return r[h] = a, r.set(i, h + 1), this;
  }
  updateMorphTargets() {
  }
  dispose() {
    super.dispose(), this.instanceMatrix.dispose(), this.instanceColor !== null && this.instanceColor.dispose(), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this.previousMorphTexture !== null && (this.previousMorphTexture.dispose(), this.previousMorphTexture = null);
  }
}, Dt = /* @__PURE__ */ new pt(), Ra = /* @__PURE__ */ new P(0.5, 0.5), ei = /* @__PURE__ */ new y(), ts = class {
  constructor(t = new Ot(), e = new Ot(), i = new Ot(), s = new Ot(), r = new Ot(), n = new Ot()) {
    this.planes = [
      t,
      e,
      i,
      s,
      r,
      n
    ];
  }
  set(t, e, i, s, r, n) {
    const a = this.planes;
    return a[0].copy(t), a[1].copy(e), a[2].copy(i), a[3].copy(s), a[4].copy(r), a[5].copy(n), this;
  }
  copy(t) {
    const e = this.planes;
    for (let i = 0; i < 6; i++) e[i].copy(t.planes[i]);
    return this;
  }
  setFromProjectionMatrix(t, e = Ce, i = !1) {
    const s = this.planes, r = t.elements, n = r[0], a = r[1], h = r[2], o = r[3], l = r[4], c = r[5], u = r[6], d = r[7], p = r[8], f = r[9], m = r[10], M = r[11], b = r[12], g = r[13], x = r[14], v = r[15];
    if (s[0].setComponents(o - n, d - l, M - p, v - b).normalize(), s[1].setComponents(o + n, d + l, M + p, v + b).normalize(), s[2].setComponents(o + a, d + c, M + f, v + g).normalize(), s[3].setComponents(o - a, d - c, M - f, v - g).normalize(), i)
      s[4].setComponents(h, u, m, x).normalize(), s[5].setComponents(o - h, d - u, M - m, v - x).normalize();
    else if (s[4].setComponents(o - h, d - u, M - m, v - x).normalize(), e === 2e3) s[5].setComponents(o + h, d + u, M + m, v + x).normalize();
    else if (e === 2001) s[5].setComponents(h, u, m, x).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), Dt.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), Dt.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(Dt);
  }
  intersectsSprite(t) {
    Dt.center.set(0, 0, 0);
    const e = Ra.distanceTo(t.center);
    return Dt.radius = 0.7071067811865476 + e, Dt.applyMatrix4(t.matrixWorld), this.intersectsSphere(Dt);
  }
  intersectsSphere(t) {
    const e = this.planes, i = t.center, s = -t.radius;
    for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(i) < s) return !1;
    return !0;
  }
  intersectsBox(t) {
    const e = this.planes;
    for (let i = 0; i < 6; i++) {
      const s = e[i];
      if (ei.x = s.normal.x > 0 ? t.max.x : t.min.x, ei.y = s.normal.y > 0 ? t.max.y : t.min.y, ei.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(ei) < 0) return !1;
    }
    return !0;
  }
  containsPoint(t) {
    const e = this.planes;
    for (let i = 0; i < 6; i++) if (e[i].distanceToPoint(t) < 0) return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, Hs = /* @__PURE__ */ new N(), ka = class Ir {
  constructor() {
    this.coordinateSystem = Ce, this._frustums = [], this._count = 0;
  }
  setFromArrayCamera(e) {
    const i = e.cameras, s = this._frustums;
    for (let r = 0; r < i.length; r++) {
      const n = i[r];
      Hs.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), s[r] === void 0 && (s[r] = new ts()), s[r].setFromProjectionMatrix(Hs, n.coordinateSystem, n.reversedDepth);
    }
    return this._count = i.length, this;
  }
  getFrustum(e) {
    return this._frustums[e];
  }
  intersectsObject(e) {
    const i = this._frustums;
    for (let s = 0; s < this._count; s++) if (i[s].intersectsObject(e)) return !0;
    return !1;
  }
  intersectsSprite(e) {
    const i = this._frustums;
    for (let s = 0; s < this._count; s++) if (i[s].intersectsSprite(e)) return !0;
    return !1;
  }
  intersectsSphere(e) {
    const i = this._frustums;
    for (let s = 0; s < this._count; s++) if (i[s].intersectsSphere(e)) return !0;
    return !1;
  }
  intersectsBox(e) {
    const i = this._frustums;
    for (let s = 0; s < this._count; s++) if (i[s].intersectsBox(e)) return !0;
    return !1;
  }
  containsPoint(e) {
    const i = this._frustums;
    for (let s = 0; s < this._count; s++) if (i[s].containsPoint(e)) return !0;
    return !1;
  }
  copy(e) {
    this.coordinateSystem = e.coordinateSystem;
    const i = this._frustums, s = e._frustums;
    for (let r = 0; r < e._count; r++)
      i[r] === void 0 && (i[r] = new ts()), i[r].copy(s[r]);
    return this._count = e._count, this;
  }
  clone() {
    return new Ir().copy(this);
  }
};
function Ea(t, e) {
  return t - e;
}
function Pa(t, e) {
  return t.z - e.z;
}
function Va(t, e) {
  return e.z - t.z;
}
var Fa = class {
  constructor() {
    this.index = 0, this.pool = [], this.list = [];
  }
  push(t, e, i, s) {
    const r = this.pool, n = this.list;
    this.index >= r.length && r.push({
      start: -1,
      count: -1,
      z: -1,
      index: -1
    });
    const a = r[this.index];
    n.push(a), this.index++, a.start = t, a.count = e, a.z = i, a.index = s;
  }
  reset() {
    this.list.length = 0, this.index = 0;
  }
}, Z = /* @__PURE__ */ new N(), Da = /* @__PURE__ */ new mt(1, 1, 1), Oa = /* @__PURE__ */ new ts(), Na = /* @__PURE__ */ new ka(), ii = /* @__PURE__ */ new at(), lt = /* @__PURE__ */ new pt(), qi = /* @__PURE__ */ new y(), Js = /* @__PURE__ */ new y(), Xs = /* @__PURE__ */ new y(), Ua = /* @__PURE__ */ new y(), Hi = /* @__PURE__ */ new Fa(), X = /* @__PURE__ */ new xi(), si = [];
function La(t, e, i = 0) {
  const s = e.itemSize;
  if (t.isInterleavedBufferAttribute || t.array.constructor !== e.array.constructor) {
    const r = t.count;
    for (let n = 0; n < r; n++) for (let a = 0; a < s; a++) e.setComponent(n + i, a, t.getComponent(n, a));
  } else e.array.set(t.array, i * s);
  e.needsUpdate = !0;
}
function ct(t, e) {
  if (t.constructor !== e.constructor) {
    const i = Math.min(t.length, e.length);
    for (let s = 0; s < i; s++) e[s] = t[s];
  } else {
    const i = Math.min(t.length, e.length);
    e.set(new t.constructor(t.buffer, 0, i));
  }
}
var Zo = class extends xi {
  constructor(t, e, i = e * 2, s) {
    super(new ot(), s), this.isBatchedMesh = !0, this.perObjectFrustumCulled = !0, this.sortObjects = !0, this.boundingBox = null, this.boundingSphere = null, this.customSort = null, this._instanceInfo = [], this._geometryInfo = [], this._availableInstanceIds = [], this._availableGeometryIds = [], this._nextIndexStart = 0, this._nextVertexStart = 0, this._geometryCount = 0, this._visibilityChanged = !0, this._geometryInitialized = !1, this._maxInstanceCount = t, this._maxVertexCount = e, this._maxIndexCount = i, this._multiDrawCounts = new Int32Array(t), this._multiDrawStarts = new Int32Array(t), this._multiDrawCount = 0, this._multiDrawBytesPerElement = 1, this._mergedDrawCounts = new Int32Array(t), this._mergedDrawStarts = new Int32Array(t), this._mergedDrawInstanceCounts = new Int32Array(t), this._mergedDrawCount = 0, this._matricesTexture = null, this._colorsTexture = null, this._indirectTexture = this._createIndirectTexture(), this._indirectTextures = [], this._previousMatricesTexture = null, this._initMatricesTexture();
  }
  get maxInstanceCount() {
    return this._maxInstanceCount;
  }
  get instanceCount() {
    return this._instanceInfo.length - this._availableInstanceIds.length;
  }
  get unusedVertexCount() {
    return this._maxVertexCount - this._nextVertexStart;
  }
  get unusedIndexCount() {
    return this._maxIndexCount - this._nextIndexStart;
  }
  _getIndirectTexture(t) {
    if (t === 0) return this._indirectTexture;
    const e = this._indirectTextures;
    let i = e[t - 1];
    return i === void 0 && (i = this._createIndirectTexture(), e[t - 1] = i), i;
  }
  _createIndirectTexture() {
    let t = Math.sqrt(this._maxInstanceCount);
    t = Math.ceil(t);
    const e = new Uint32Array(t * t);
    return new di(e, t, t, vr, gi);
  }
  _initMatricesTexture() {
    let t = Math.sqrt(this._maxInstanceCount * 4);
    t = Math.ceil(t / 4) * 4, t = Math.max(t, 4);
    const e = new Float32Array(t * t * 4), i = new di(e, t, t, pi, ze);
    this._matricesTexture = i;
  }
  _initColorsTexture() {
    let t = Math.sqrt(this._maxInstanceCount);
    t = Math.ceil(t);
    const e = new Float32Array(t * t * 4).fill(1), i = new di(e, t, t, pi, ze);
    i.colorSpace = K.workingColorSpace, this._colorsTexture = i;
  }
  _initializeGeometry(t) {
    const e = this.geometry, i = this._maxVertexCount, s = this._maxIndexCount;
    if (this._geometryInitialized === !1) {
      for (const r in t.attributes) {
        const { array: n, itemSize: a, normalized: h } = t.getAttribute(r), o = new n.constructor(i * a), l = new Tt(o, a, h);
        e.setAttribute(r, l);
      }
      if (t.getIndex() !== null) {
        const r = i > 65535 ? new Uint32Array(s) : new Uint16Array(s);
        e.setIndex(new Tt(r, 1));
      }
      this._geometryInitialized = !0;
    }
  }
  _validateGeometry(t) {
    const e = this.geometry;
    if (!!t.getIndex() != !!e.getIndex()) throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');
    for (const i in e.attributes) {
      if (!t.hasAttribute(i)) throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);
      const s = t.getAttribute(i), r = e.getAttribute(i);
      if (s.itemSize !== r.itemSize || s.normalized !== r.normalized) throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`);
    }
  }
  validateInstanceId(t) {
    const e = this._instanceInfo;
    if (t < 0 || t >= e.length || e[t].active === !1) throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`);
  }
  validateGeometryId(t) {
    const e = this._geometryInfo;
    if (t < 0 || t >= e.length || e[t].active === !1) throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`);
  }
  setCustomSort(t) {
    return this.customSort = t, this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new at());
    const t = this.boundingBox, e = this._instanceInfo;
    t.makeEmpty();
    for (let i = 0, s = e.length; i < s; i++) {
      if (e[i].active === !1) continue;
      const r = e[i].geometryIndex;
      this.getMatrixAt(i, Z), this.getBoundingBoxAt(r, ii).applyMatrix4(Z), t.union(ii);
    }
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new pt());
    const t = this.boundingSphere, e = this._instanceInfo;
    t.makeEmpty();
    for (let i = 0, s = e.length; i < s; i++) {
      if (e[i].active === !1) continue;
      const r = e[i].geometryIndex;
      this.getMatrixAt(i, Z), this.getBoundingSphereAt(r, lt).applyMatrix4(Z), t.union(lt);
    }
  }
  addInstance(t) {
    if (this._instanceInfo.length >= this.maxInstanceCount && this._availableInstanceIds.length === 0) throw new Error("THREE.BatchedMesh: Maximum item count reached.");
    const e = {
      visible: !0,
      active: !0,
      geometryIndex: t
    };
    let i = null;
    this._availableInstanceIds.length > 0 ? (i = Ms(this._availableInstanceIds), this._instanceInfo[i] = e) : (i = this._instanceInfo.length, this._instanceInfo.push(e));
    const s = this._matricesTexture;
    Z.identity().toArray(s.image.data, i * 16), s.needsUpdate = !0;
    const r = this._colorsTexture;
    return r && (Da.toArray(r.image.data, i * 4), r.needsUpdate = !0), this._visibilityChanged = !0, i;
  }
  addGeometry(t, e = -1, i = -1) {
    this._initializeGeometry(t), this._validateGeometry(t);
    const s = {
      vertexStart: -1,
      vertexCount: -1,
      reservedVertexCount: -1,
      indexStart: -1,
      indexCount: -1,
      reservedIndexCount: -1,
      start: -1,
      count: -1,
      boundingBox: null,
      boundingSphere: null,
      active: !0
    }, r = this._geometryInfo;
    s.vertexStart = this._nextVertexStart, s.reservedVertexCount = e === -1 ? t.getAttribute("position").count : e;
    const n = t.getIndex();
    if (n !== null && (s.indexStart = this._nextIndexStart, s.reservedIndexCount = i === -1 ? n.count : i), s.indexStart !== -1 && s.indexStart + s.reservedIndexCount > this._maxIndexCount || s.vertexStart + s.reservedVertexCount > this._maxVertexCount) throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");
    let a;
    return this._availableGeometryIds.length > 0 ? (a = Ms(this._availableGeometryIds), r[a] = s) : (a = this._geometryCount, this._geometryCount++, r.push(s)), this.setGeometryAt(a, t), this._nextIndexStart = s.indexStart + s.reservedIndexCount, this._nextVertexStart = s.vertexStart + s.reservedVertexCount, a;
  }
  setGeometryAt(t, e) {
    if (t >= this._geometryCount) throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");
    this._validateGeometry(e);
    const i = this.geometry, s = i.getIndex() !== null, r = i.getIndex(), n = e.getIndex(), a = this._geometryInfo[t];
    if (s && n.count > a.reservedIndexCount || e.attributes.position.count > a.reservedVertexCount) throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");
    const h = a.vertexStart, o = a.reservedVertexCount;
    a.vertexCount = e.getAttribute("position").count;
    for (const l in i.attributes) {
      const c = e.getAttribute(l), u = i.getAttribute(l);
      La(c, u, h);
      const d = c.itemSize;
      for (let p = c.count, f = o; p < f; p++) {
        const m = h + p;
        for (let M = 0; M < d; M++) u.setComponent(m, M, 0);
      }
      u.needsUpdate = !0, u.addUpdateRange(h * d, o * d);
    }
    if (s) {
      const l = a.indexStart, c = a.reservedIndexCount;
      a.indexCount = e.getIndex().count;
      for (let u = 0; u < n.count; u++) r.setX(l + u, h + n.getX(u));
      for (let u = n.count, d = c; u < d; u++) r.setX(l + u, h);
      r.needsUpdate = !0, r.addUpdateRange(l, a.reservedIndexCount);
    }
    return a.start = s ? a.indexStart : a.vertexStart, a.count = s ? a.indexCount : a.vertexCount, a.boundingBox = null, e.boundingBox !== null && (a.boundingBox = e.boundingBox.clone()), a.boundingSphere = null, e.boundingSphere !== null && (a.boundingSphere = e.boundingSphere.clone()), this._visibilityChanged = !0, t;
  }
  deleteGeometry(t) {
    const e = this._geometryInfo;
    if (t >= e.length || e[t].active === !1) return this;
    const i = this._instanceInfo;
    for (let s = 0, r = i.length; s < r; s++) i[s].active && i[s].geometryIndex === t && this.deleteInstance(s);
    return e[t].active = !1, bs(this._availableGeometryIds, t), this._visibilityChanged = !0, this;
  }
  deleteInstance(t) {
    return this.validateInstanceId(t), this._instanceInfo[t].active = !1, bs(this._availableInstanceIds, t), this._visibilityChanged = !0, this;
  }
  optimize() {
    let t = 0, e = 0;
    const i = this._geometryInfo, s = i.map((n, a) => a).sort((n, a) => i[n].vertexStart - i[a].vertexStart), r = this.geometry;
    for (let n = 0, a = i.length; n < a; n++) {
      const h = i[s[n]];
      if (h.active !== !1) {
        if (r.index !== null) {
          if (h.indexStart !== e) {
            const { indexStart: o, vertexStart: l, reservedIndexCount: c } = h, u = r.index, d = u.array, p = t - l;
            for (let f = o; f < o + c; f++) d[f] = d[f] + p;
            u.array.copyWithin(e, o, o + c), u.addUpdateRange(e, c), u.needsUpdate = !0, h.indexStart = e;
          }
          e += h.reservedIndexCount;
        }
        if (h.vertexStart !== t) {
          const { vertexStart: o, reservedVertexCount: l } = h, c = r.attributes;
          for (const u in c) {
            const d = c[u], { array: p, itemSize: f } = d;
            p.copyWithin(t * f, o * f, (o + l) * f), d.addUpdateRange(t * f, l * f), d.needsUpdate = !0;
          }
          h.vertexStart = t;
        }
        t += h.reservedVertexCount, h.start = r.index ? h.indexStart : h.vertexStart;
      }
    }
    return this._nextIndexStart = e, this._nextVertexStart = t, this._visibilityChanged = !0, this;
  }
  getBoundingBoxAt(t, e) {
    if (t >= this._geometryCount) return null;
    const i = this.geometry, s = this._geometryInfo[t];
    if (s.boundingBox === null) {
      const r = new at(), n = i.index, a = i.attributes.position;
      for (let h = s.start, o = s.start + s.count; h < o; h++) {
        let l = h;
        n && (l = n.getX(l)), r.expandByPoint(qi.fromBufferAttribute(a, l));
      }
      s.boundingBox = r;
    }
    return e.copy(s.boundingBox), e;
  }
  getBoundingSphereAt(t, e) {
    if (t >= this._geometryCount) return null;
    const i = this.geometry, s = this._geometryInfo[t];
    if (s.boundingSphere === null) {
      const r = new pt();
      this.getBoundingBoxAt(t, ii), ii.getCenter(r.center);
      const n = i.index, a = i.attributes.position;
      let h = 0;
      for (let o = s.start, l = s.start + s.count; o < l; o++) {
        let c = o;
        n && (c = n.getX(c)), qi.fromBufferAttribute(a, c), h = Math.max(h, r.center.distanceToSquared(qi));
      }
      r.radius = Math.sqrt(h), s.boundingSphere = r;
    }
    return e.copy(s.boundingSphere), e;
  }
  setMatrixAt(t, e) {
    this.validateInstanceId(t);
    const i = this._matricesTexture, s = this._matricesTexture.image.data;
    return e.toArray(s, t * 16), i.needsUpdate = !0, this;
  }
  getMatrixAt(t, e) {
    return this.validateInstanceId(t), e.fromArray(this._matricesTexture.image.data, t * 16);
  }
  setColorAt(t, e) {
    return this.validateInstanceId(t), this._colorsTexture === null && this._initColorsTexture(), e.toArray(this._colorsTexture.image.data, t * 4), this._colorsTexture.needsUpdate = !0, this;
  }
  getColorAt(t, e) {
    return this.validateInstanceId(t), this._colorsTexture === null ? e.isVector4 ? e.set(1, 1, 1, 1) : e.setRGB(1, 1, 1) : e.fromArray(this._colorsTexture.image.data, t * 4);
  }
  setVisibleAt(t, e) {
    return this.validateInstanceId(t), this._instanceInfo[t].visible === e ? this : (this._instanceInfo[t].visible = e, this._visibilityChanged = !0, this);
  }
  getVisibleAt(t) {
    return this.validateInstanceId(t), this._instanceInfo[t].visible;
  }
  setGeometryIdAt(t, e) {
    return this.validateInstanceId(t), this.validateGeometryId(e), this._instanceInfo[t].geometryIndex = e, this._visibilityChanged = !0, this;
  }
  getGeometryIdAt(t) {
    return this.validateInstanceId(t), this._instanceInfo[t].geometryIndex;
  }
  getGeometryRangeAt(t, e = {}) {
    this.validateGeometryId(t);
    const i = this._geometryInfo[t];
    return e.vertexStart = i.vertexStart, e.vertexCount = i.vertexCount, e.reservedVertexCount = i.reservedVertexCount, e.indexStart = i.indexStart, e.indexCount = i.indexCount, e.reservedIndexCount = i.reservedIndexCount, e.start = i.start, e.count = i.count, e;
  }
  setInstanceCount(t) {
    const e = this._availableInstanceIds, i = this._instanceInfo;
    for (e.sort(Ea); e[e.length - 1] === i.length - 1; )
      i.pop(), e.pop();
    if (t < i.length) throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);
    const s = new Int32Array(t), r = new Int32Array(t);
    ct(this._multiDrawCounts, s), ct(this._multiDrawStarts, r), this._multiDrawCounts = s, this._multiDrawStarts = r;
    const n = new Int32Array(t), a = new Int32Array(t), h = new Int32Array(t);
    ct(this._mergedDrawCounts, n), ct(this._mergedDrawStarts, a), ct(this._mergedDrawInstanceCounts, h), this._mergedDrawCounts = n, this._mergedDrawStarts = a, this._mergedDrawInstanceCounts = h, this._maxInstanceCount = t;
    const o = this._indirectTexture, l = this._matricesTexture, c = this._colorsTexture;
    o.dispose(), this._indirectTexture = this._createIndirectTexture(), ct(o.image.data, this._indirectTexture.image.data), this._disposeIndirectTextures(), l.dispose(), this._initMatricesTexture(), ct(l.image.data, this._matricesTexture.image.data), c && (c.dispose(), this._initColorsTexture(), ct(c.image.data, this._colorsTexture.image.data)), this._previousMatricesTexture !== null && (this._previousMatricesTexture.dispose(), this._previousMatricesTexture = null);
  }
  setGeometrySize(t, e) {
    const i = [...this._geometryInfo].filter((n) => n.active);
    if (Math.max(...i.map((n) => n.vertexStart + n.reservedVertexCount)) > t) throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);
    if (this.geometry.index && Math.max(...i.map((n) => n.indexStart + n.reservedIndexCount)) > e)
      throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);
    const s = this.geometry;
    s.dispose(), this._maxVertexCount = t, this._maxIndexCount = e, this._geometryInitialized && (this._geometryInitialized = !1, this.geometry = new ot(), this._initializeGeometry(s));
    const r = this.geometry;
    s.index && ct(s.index.array, r.index.array);
    for (const n in s.attributes) ct(s.attributes[n].array, r.attributes[n].array);
    this._visibilityChanged = !0;
  }
  raycast(t, e) {
    const i = this._instanceInfo, s = this._geometryInfo, r = this.matrixWorld, n = this.geometry;
    if (this.boundingSphere === null && this.computeBoundingSphere(), lt.copy(this.boundingSphere), lt.applyMatrix4(r), t.ray.intersectsSphere(lt) !== !1) {
      X.material = this.material, X.geometry.index = n.index, X.geometry.attributes = n.attributes, X.geometry.boundingBox === null && (X.geometry.boundingBox = new at()), X.geometry.boundingSphere === null && (X.geometry.boundingSphere = new pt());
      for (let a = 0, h = i.length; a < h; a++) {
        if (!i[a].visible || !i[a].active) continue;
        const o = i[a].geometryIndex, l = s[o];
        X.geometry.setDrawRange(l.start, l.count), this.getMatrixAt(a, X.matrixWorld).premultiply(r), this.getBoundingBoxAt(o, X.geometry.boundingBox), this.getBoundingSphereAt(o, X.geometry.boundingSphere), X.raycast(t, si);
        for (let c = 0, u = si.length; c < u; c++) {
          const d = si[c];
          d.object = this, d.batchId = a, e.push(d);
        }
        si.length = 0;
      }
      X.material = null, X.geometry.index = null, X.geometry.attributes = {}, X.geometry.setDrawRange(0, 1 / 0);
    }
  }
  copy(t, e) {
    return super.copy(t, e), this.geometry = t.geometry.clone(), this.perObjectFrustumCulled = t.perObjectFrustumCulled, this.sortObjects = t.sortObjects, this.boundingBox = t.boundingBox !== null ? t.boundingBox.clone() : null, this.boundingSphere = t.boundingSphere !== null ? t.boundingSphere.clone() : null, this.customSort = t.customSort, this._geometryInfo = t._geometryInfo.map((i) => ({
      ...i,
      boundingBox: i.boundingBox !== null ? i.boundingBox.clone() : null,
      boundingSphere: i.boundingSphere !== null ? i.boundingSphere.clone() : null
    })), this._instanceInfo = t._instanceInfo.map((i) => ({ ...i })), this._availableInstanceIds = t._availableInstanceIds.slice(), this._availableGeometryIds = t._availableGeometryIds.slice(), this._nextIndexStart = t._nextIndexStart, this._nextVertexStart = t._nextVertexStart, this._geometryCount = t._geometryCount, this._visibilityChanged = !0, this._maxInstanceCount = t._maxInstanceCount, this._maxVertexCount = t._maxVertexCount, this._maxIndexCount = t._maxIndexCount, this._geometryInitialized = t._geometryInitialized, this._multiDrawCounts = t._multiDrawCounts.slice(), this._multiDrawStarts = t._multiDrawStarts.slice(), this._multiDrawBytesPerElement = t._multiDrawBytesPerElement, this._mergedDrawCounts = t._mergedDrawCounts.slice(), this._mergedDrawStarts = t._mergedDrawStarts.slice(), this._mergedDrawInstanceCounts = t._mergedDrawInstanceCounts.slice(), this._multiDrawCount = t._multiDrawCount, this._mergedDrawCount = t._mergedDrawCount, this._indirectTexture = t._indirectTexture.clone(), this._indirectTexture.image.data = this._indirectTexture.image.data.slice(), this._matricesTexture = t._matricesTexture.clone(), this._matricesTexture.image.data = this._matricesTexture.image.data.slice(), t._colorsTexture !== null ? (this._colorsTexture = t._colorsTexture.clone(), this._colorsTexture.image.data = this._colorsTexture.image.data.slice()) : this._colorsTexture = null, this;
  }
  dispose() {
    super.dispose(), this.geometry.dispose(), this._matricesTexture.dispose(), this._matricesTexture = null, this._indirectTexture.dispose(), this._indirectTexture = null, this._colorsTexture !== null && (this._colorsTexture.dispose(), this._colorsTexture = null), this._previousMatricesTexture !== null && (this._previousMatricesTexture.dispose(), this._previousMatricesTexture = null), this._disposeIndirectTextures();
  }
  _disposeIndirectTextures() {
    for (const t of this._indirectTextures) t !== void 0 && t.dispose();
    this._indirectTextures = [];
  }
  _updateDrawParameters(t, e, i, s = "multiDraw", r = this._indirectTexture) {
    if (!this._visibilityChanged && !this.perObjectFrustumCulled && !this.sortObjects) return;
    const n = e.getIndex();
    let a = n === null ? 1 : n.array.BYTES_PER_ELEMENT, h = 1;
    i.wireframe && (h = 2, a = e.attributes.position.count > 65535 ? 4 : 2);
    const o = this._instanceInfo, l = this._multiDrawStarts, c = this._multiDrawCounts, u = this._mergedDrawStarts, d = this._mergedDrawCounts, p = this._mergedDrawInstanceCounts, f = this._geometryInfo, m = this.perObjectFrustumCulled, M = r.image.data, b = t.isArrayCamera ? Na : Oa;
    m && (t.isArrayCamera ? b.setFromArrayCamera(t) : (Z.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse).multiply(this.matrixWorld), b.setFromProjectionMatrix(Z, t.coordinateSystem, t.reversedDepth)));
    let g = 0, x = 0;
    if (this.sortObjects) {
      Z.copy(this.matrixWorld).invert(), Js.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Z), Xs.set(0, 0, -1).transformDirection(t.matrixWorld).transformDirection(Z);
      for (let _ = 0, z = o.length; _ < z; _++) if (o[_].visible && o[_].active) {
        const A = o[_].geometryIndex;
        this.getMatrixAt(_, Z), this.getBoundingSphereAt(A, lt).applyMatrix4(Z);
        let w = !1;
        if (m && (w = !b.intersectsSphere(lt)), !w) {
          const S = f[A], I = Ua.subVectors(lt.center, Js).dot(Xs);
          Hi.push(S.start, S.count, I, _);
        }
      }
      const v = Hi.list, T = this.customSort;
      T === null ? v.sort(i.transparent ? Va : Pa) : T.call(this, v, t);
      for (let _ = 0, z = v.length; _ < z; _++) {
        const A = v[_], w = A.start * a * h, S = A.count * h;
        s === "merged" ? x > 0 && u[x - 1] === w && d[x - 1] === S ? p[x - 1]++ : (u[x] = w, d[x] = S, p[x] = 1, x++) : (l[g] = w, c[g] = S), M[g] = A.index, g++;
      }
      Hi.reset();
    } else for (let v = 0, T = o.length; v < T; v++) if (o[v].visible && o[v].active) {
      const _ = o[v].geometryIndex;
      let z = !1;
      if (m && (this.getMatrixAt(v, Z), this.getBoundingSphereAt(_, lt).applyMatrix4(Z), z = !b.intersectsSphere(lt)), !z) {
        const A = f[_], w = A.start * a * h, S = A.count * h;
        s === "merged" ? x > 0 && u[x - 1] === w && d[x - 1] === S ? p[x - 1]++ : (u[x] = w, d[x] = S, p[x] = 1, x++) : (l[g] = w, c[g] = S), M[g] = v, g++;
      }
    }
    r.needsUpdate = !0, this._multiDrawCount = g, this._mergedDrawCount = x, this._multiDrawBytesPerElement = a, this._visibilityChanged = !1;
  }
  onBeforeRender(t, e, i, s, r) {
    t.isWebGPURenderer === !0 ? (this._visibilityChanged || this.perObjectFrustumCulled || this.sortObjects) && (this._indirectTexture.needsUpdate = !0) : this._updateDrawParameters(i, s, r);
  }
  onBeforeShadow(t, e, i, s, r, n) {
    t.isWebGPURenderer !== !0 && this._updateDrawParameters(s, r, n);
  }
}, Wa = class extends pe {
  constructor(t) {
    super(), this.isPointsMaterial = !0, this.type = "PointsMaterial", this.color = new mt(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}, Ys = /* @__PURE__ */ new N(), es = /* @__PURE__ */ new as(), ri = /* @__PURE__ */ new pt(), ni = /* @__PURE__ */ new y(), $o = class extends kt {
  constructor(t = new ot(), e = new Wa()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = t.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, t.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  intersectsFrustum(t) {
    return t.intersectsObject(this);
  }
  raycast(t, e) {
    const i = this.geometry, s = this.matrixWorld, r = t.params.Points.threshold, n = i.drawRange;
    if (i.boundingSphere === null && i.computeBoundingSphere(), ri.copy(i.boundingSphere), ri.applyMatrix4(s), ri.radius += r, t.ray.intersectsSphere(ri) === !1) return;
    Ys.copy(s).invert(), es.copy(t.ray).applyMatrix4(Ys);
    const a = r / s.getMaxScaleOnAxis(), h = a * a, o = i.index, l = i.attributes.position;
    if (o !== null) {
      const c = Math.max(0, n.start), u = Math.min(o.count, n.start + n.count);
      for (let d = c, p = u; d < p; d++) {
        const f = o.getX(d);
        ni.fromBufferAttribute(l, f), Zs(ni, f, h, s, t, e, this);
      }
    } else {
      const c = Math.max(0, n.start), u = Math.min(l.count, n.start + n.count);
      for (let d = c, p = u; d < p; d++)
        ni.fromBufferAttribute(l, d), Zs(ni, d, h, s, t, e, this);
    }
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, e = Object.keys(t);
    if (e.length > 0) {
      const i = t[e[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, r = i.length; s < r; s++) {
          const n = i[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[n] = s;
        }
      }
    }
  }
};
function Zs(t, e, i, s, r, n, a) {
  const h = es.distanceSqToPoint(t);
  if (h < i) {
    const o = new y();
    es.closestPointToPoint(t, o), o.applyMatrix4(s);
    const l = r.ray.origin.distanceTo(o);
    if (l < r.near || l > r.far) return;
    n.push({
      distance: l,
      distanceToRay: Math.sqrt(h),
      point: o,
      index: e,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: a
    });
  }
}
var Qo = class extends et {
  constructor(t = [], e = 301, i, s, r, n, a, h, o, l) {
    super(t, e, i, s, r, n, a, h, o, l), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}, Ko = class extends et {
  constructor(t, e, i, s, r, n, a, h, o) {
    super(t, e, i, s, r, n, a, h, o), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}, Ga = class extends et {
  constructor(t, e, i = gi, s, r, n, a = ft, h = ft, o, l = gr, c = 1) {
    if (l !== 1026 && l !== 1027) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    super({
      width: t,
      height: e,
      depth: c
    }, s, r, n, a, h, l, i, o), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.source = new ns(Object.assign({}, t.image)), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.compareFunction = this.compareFunction, e;
  }
}, jo = class extends Ga {
  constructor(t, e = gi, i = 301, s, r, n = ft, a = ft, h, o = gr) {
    const l = {
      width: t,
      height: t,
      depth: 1
    }, c = [
      l,
      l,
      l,
      l,
      l,
      l
    ];
    super(t, t, e, i, s, r, n, a, h, o), this.image = c, this.isCubeDepthTexture = !0, this.isCubeTexture = !0;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}, th = class extends et {
  constructor(t = null) {
    super(), this.sourceTexture = t, this.isExternalTexture = !0;
  }
  copy(t) {
    return super.copy(t), this.sourceTexture = t.sourceTexture, this;
  }
}, eh = class Br extends ot {
  constructor(e = 1, i = 1, s = 1, r = 1, n = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: e,
      height: i,
      depth: s,
      widthSegments: r,
      heightSegments: n,
      depthSegments: a
    };
    const h = this;
    r = Math.floor(r), n = Math.floor(n), a = Math.floor(a);
    const o = [], l = [], c = [], u = [];
    let d = 0, p = 0;
    f("z", "y", "x", -1, -1, s, i, e, a, n, 0), f("z", "y", "x", 1, -1, s, i, -e, a, n, 1), f("x", "z", "y", 1, 1, e, s, i, r, a, 2), f("x", "z", "y", 1, -1, e, s, -i, r, a, 3), f("x", "y", "z", 1, -1, e, i, s, r, n, 4), f("x", "y", "z", -1, -1, e, i, -s, r, n, 5), this.setIndex(o), this.setAttribute("position", new L(l, 3)), this.setAttribute("normal", new L(c, 3)), this.setAttribute("uv", new L(u, 2));
    function f(m, M, b, g, x, v, T, _, z, A, w) {
      const S = v / z, I = T / A, C = v / 2, k = T / 2, E = _ / 2, R = z + 1, G = A + 1;
      let Y = 0, j = 0;
      const O = new y();
      for (let W = 0; W < G; W++) {
        const q = W * I - k;
        for (let gt = 0; gt < R; gt++)
          O[m] = (gt * S - C) * g, O[M] = q * x, O[b] = E, l.push(O.x, O.y, O.z), O[m] = 0, O[M] = 0, O[b] = _ > 0 ? 1 : -1, c.push(O.x, O.y, O.z), u.push(gt / z), u.push(1 - W / A), Y += 1;
      }
      for (let W = 0; W < A; W++) for (let q = 0; q < z; q++) {
        const gt = d + q + R * W, fe = d + q + R * (W + 1), ke = d + (q + 1) + R * (W + 1), me = d + (q + 1) + R * W;
        o.push(gt, fe, me), o.push(fe, ke, me), j += 6;
      }
      h.addGroup(p, j, w), p += j, d += Y;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Br(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}, ih = class Rr extends ot {
  constructor(e = 1, i = 1, s = 4, r = 8, n = 1) {
    super(), this.type = "CapsuleGeometry", this.parameters = {
      radius: e,
      height: i,
      capSegments: s,
      radialSegments: r,
      heightSegments: n
    }, i = Math.max(0, i), s = Math.max(1, Math.floor(s)), r = Math.max(3, Math.floor(r)), n = Math.max(1, Math.floor(n));
    const a = [], h = [], o = [], l = [], c = i / 2, u = Math.PI / 2 * e, d = i, p = 2 * u + d, f = s * 2 + n, m = r + 1, M = new y(), b = new y();
    for (let g = 0; g <= f; g++) {
      let x = 0, v = 0, T = 0, _ = 0;
      if (g <= s) {
        const w = g / s, S = w * Math.PI / 2;
        v = -c - e * Math.cos(S), T = e * Math.sin(S), _ = -e * Math.cos(S), x = w * u;
      } else if (g <= s + n) {
        const w = (g - s) / n;
        v = -c + w * i, T = e, _ = 0, x = u + w * d;
      } else {
        const w = (g - s - n) / s, S = w * Math.PI / 2;
        v = c + e * Math.sin(S), T = e * Math.cos(S), _ = e * Math.sin(S), x = u + d + w * u;
      }
      const z = Math.max(0, Math.min(1, x / p));
      let A = 0;
      g === 0 ? A = -0.5 / r : g === f && (A = 0.5 / r);
      for (let w = 0; w <= r; w++) {
        const S = w / r, I = S * Math.PI * 2, C = Math.sin(I), k = Math.cos(I);
        b.x = -T * k, b.y = v, b.z = T * C, h.push(b.x, b.y, b.z), M.set(-T * k, _, T * C), M.normalize(), o.push(M.x, M.y, M.z), l.push(S + A, z);
      }
      if (g > 0) {
        const w = (g - 1) * m;
        for (let S = 0; S < r; S++) {
          const I = w + S, C = w + S + 1, k = g * m + S, E = g * m + S + 1;
          a.push(I, C, k), a.push(C, E, k);
        }
      }
    }
    this.setIndex(a), this.setAttribute("position", new L(h, 3)), this.setAttribute("normal", new L(o, 3)), this.setAttribute("uv", new L(l, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Rr(e.radius, e.height, e.capSegments, e.radialSegments, e.heightSegments);
  }
}, sh = class kr extends ot {
  constructor(e = 1, i = 1, s = 1, r = 32, n = 1, a = !1, h = 0, o = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: e,
      radiusBottom: i,
      height: s,
      radialSegments: r,
      heightSegments: n,
      openEnded: a,
      thetaStart: h,
      thetaLength: o
    };
    const l = this;
    r = Math.floor(r), n = Math.floor(n);
    const c = [], u = [], d = [], p = [];
    let f = 0;
    const m = [], M = s / 2;
    let b = 0;
    g(), a === !1 && (e > 0 && x(!0), i > 0 && x(!1)), this.setIndex(c), this.setAttribute("position", new L(u, 3)), this.setAttribute("normal", new L(d, 3)), this.setAttribute("uv", new L(p, 2));
    function g() {
      const v = new y(), T = new y();
      let _ = 0;
      const z = (i - e) / s;
      for (let A = 0; A <= n; A++) {
        const w = [], S = A / n, I = S * (i - e) + e;
        for (let C = 0; C <= r; C++) {
          const k = C / r, E = k * o + h, R = Math.sin(E), G = Math.cos(E);
          T.x = I * R, T.y = -S * s + M, T.z = I * G, u.push(T.x, T.y, T.z), v.set(R, z, G).normalize(), d.push(v.x, v.y, v.z), p.push(k, 1 - S), w.push(f++);
        }
        m.push(w);
      }
      for (let A = 0; A < r; A++) for (let w = 0; w < n; w++) {
        const S = m[w][A], I = m[w + 1][A], C = m[w + 1][A + 1], k = m[w][A + 1];
        (e > 0 || w !== 0) && (c.push(S, I, k), _ += 3), (i > 0 || w !== n - 1) && (c.push(I, C, k), _ += 3);
      }
      l.addGroup(b, _, 0), b += _;
    }
    function x(v) {
      const T = f, _ = new P(), z = new y();
      let A = 0;
      const w = v === !0 ? e : i, S = v === !0 ? 1 : -1;
      for (let C = 1; C <= r; C++)
        u.push(0, M * S, 0), d.push(0, S, 0), p.push(0.5, 0.5), f++;
      const I = f;
      for (let C = 0; C <= r; C++) {
        const k = C / r * o + h, E = Math.cos(k), R = Math.sin(k);
        z.x = w * R, z.y = M * S, z.z = w * E, u.push(z.x, z.y, z.z), d.push(0, S, 0), _.x = E * 0.5 + 0.5, _.y = R * 0.5 * S + 0.5, p.push(_.x, _.y), f++;
      }
      for (let C = 0; C < r; C++) {
        const k = T + C, E = I + C;
        v === !0 ? c.push(E, E + 1, k) : c.push(E + 1, E, k), A += 3;
      }
      l.addGroup(b, A, v === !0 ? 1 : 2), b += A;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new kr(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}, qa = class Er extends ot {
  constructor(e = [], i = [], s = 1, r = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = {
      vertices: e,
      indices: i,
      radius: s,
      detail: r
    };
    const n = [], a = [];
    h(r), l(s), c(), this.setAttribute("position", new L(n, 3)), this.setAttribute("normal", new L(n.slice(), 3)), this.setAttribute("uv", new L(a, 2)), r === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function h(g) {
      const x = new y(), v = new y(), T = new y();
      for (let _ = 0; _ < i.length; _ += 3)
        p(i[_ + 0], x), p(i[_ + 1], v), p(i[_ + 2], T), o(x, v, T, g);
    }
    function o(g, x, v, T) {
      const _ = T + 1, z = [];
      for (let A = 0; A <= _; A++) {
        z[A] = [];
        const w = g.clone().lerp(v, A / _), S = x.clone().lerp(v, A / _), I = _ - A;
        for (let C = 0; C <= I; C++) C === 0 && A === _ ? z[A][C] = w : z[A][C] = w.clone().lerp(S, C / I);
      }
      for (let A = 0; A < _; A++) for (let w = 0; w < 2 * (_ - A) - 1; w++) {
        const S = Math.floor(w / 2);
        w % 2 === 0 ? (d(z[A][S + 1]), d(z[A + 1][S]), d(z[A][S])) : (d(z[A][S + 1]), d(z[A + 1][S + 1]), d(z[A + 1][S]));
      }
    }
    function l(g) {
      const x = new y();
      for (let v = 0; v < n.length; v += 3)
        x.x = n[v + 0], x.y = n[v + 1], x.z = n[v + 2], x.normalize().multiplyScalar(g), n[v + 0] = x.x, n[v + 1] = x.y, n[v + 2] = x.z;
    }
    function c() {
      const g = new y();
      for (let x = 0; x < n.length; x += 3) {
        g.x = n[x + 0], g.y = n[x + 1], g.z = n[x + 2];
        const v = M(g) / 2 / Math.PI + 0.5, T = b(g) / Math.PI + 0.5;
        a.push(v, 1 - T);
      }
      f(), u();
    }
    function u() {
      for (let g = 0; g < a.length; g += 6) {
        const x = a[g + 0], v = a[g + 2], T = a[g + 4];
        Math.max(x, v, T) > 0.9 && Math.min(x, v, T) < 0.1 && (x < 0.2 && (a[g + 0] += 1), v < 0.2 && (a[g + 2] += 1), T < 0.2 && (a[g + 4] += 1));
      }
    }
    function d(g) {
      n.push(g.x, g.y, g.z);
    }
    function p(g, x) {
      const v = g * 3;
      x.x = e[v + 0], x.y = e[v + 1], x.z = e[v + 2];
    }
    function f() {
      const g = new y(), x = new y(), v = new y(), T = new y(), _ = new P(), z = new P(), A = new P();
      for (let w = 0, S = 0; w < n.length; w += 9, S += 6) {
        g.set(n[w + 0], n[w + 1], n[w + 2]), x.set(n[w + 3], n[w + 4], n[w + 5]), v.set(n[w + 6], n[w + 7], n[w + 8]), _.set(a[S + 0], a[S + 1]), z.set(a[S + 2], a[S + 3]), A.set(a[S + 4], a[S + 5]), T.copy(g).add(x).add(v).divideScalar(3);
        const I = M(T);
        m(_, S + 0, g, I), m(z, S + 2, x, I), m(A, S + 4, v, I);
      }
    }
    function m(g, x, v, T) {
      T < 0 && g.x === 1 && (a[x] = g.x - 1), v.x === 0 && v.z === 0 && (a[x] = T / 2 / Math.PI + 0.5);
    }
    function M(g) {
      return Math.atan2(g.z, -g.x);
    }
    function b(g) {
      return Math.atan2(-g.y, Math.sqrt(g.x * g.x + g.z * g.z));
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Er(e.vertices, e.indices, e.radius, e.detail);
  }
}, Pr = class {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
  }
  getPoint() {
    D("Curve: .getPoint() not implemented.");
  }
  getPointAt(t, e) {
    const i = this.getUtoTmapping(t);
    return this.getPoint(i, e);
  }
  getPoints(t = 5) {
    const e = [];
    for (let i = 0; i <= t; i++) e.push(this.getPoint(i / t));
    return e;
  }
  getSpacedPoints(t = 5) {
    const e = [];
    for (let i = 0; i <= t; i++) e.push(this.getPointAt(i / t));
    return e;
  }
  getLength() {
    const t = this.getLengths();
    return t[t.length - 1];
  }
  getLengths(t = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = !1;
    const e = [];
    let i, s = this.getPoint(0), r = 0;
    e.push(0);
    for (let n = 1; n <= t; n++)
      i = this.getPoint(n / t), r += i.distanceTo(s), e.push(r), s = i;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  getUtoTmapping(t, e = null) {
    const i = this.getLengths();
    let s = 0;
    const r = i.length;
    let n;
    e ? n = e : n = t * i[r - 1];
    let a = 0, h = r - 1, o;
    for (; a <= h; )
      if (s = Math.floor(a + (h - a) / 2), o = i[s] - n, o < 0) a = s + 1;
      else if (o > 0) h = s - 1;
      else {
        h = s;
        break;
      }
    if (s = h, i[s] === n) return s / (r - 1);
    const l = i[s], c = i[s + 1] - l, u = (n - l) / c;
    return (s + u) / (r - 1);
  }
  getTangent(t, e) {
    let s = t - 1e-4, r = t + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    const n = this.getPoint(s), a = this.getPoint(r), h = e || (n.isVector2 ? new P() : new y());
    return h.copy(a).sub(n).normalize(), h;
  }
  getTangentAt(t, e) {
    const i = this.getUtoTmapping(t);
    return this.getTangent(i, e);
  }
  computeFrenetFrames(t, e = !1) {
    const i = new y(), s = [], r = [], n = [], a = new y(), h = new N();
    for (let d = 0; d <= t; d++) {
      const p = d / t;
      s[d] = this.getTangentAt(p, new y());
    }
    r[0] = new y(), n[0] = new y();
    let o = Number.MAX_VALUE;
    const l = Math.abs(s[0].x), c = Math.abs(s[0].y), u = Math.abs(s[0].z);
    l <= o && (o = l, i.set(1, 0, 0)), c <= o && (o = c, i.set(0, 1, 0)), u <= o && i.set(0, 0, 1), a.crossVectors(s[0], i).normalize(), r[0].crossVectors(s[0], a), n[0].crossVectors(s[0], r[0]);
    for (let d = 1; d <= t; d++) {
      if (r[d] = r[d - 1].clone(), n[d] = n[d - 1].clone(), a.crossVectors(s[d - 1], s[d]), a.length() > Number.EPSILON) {
        a.normalize();
        const p = Math.acos(B(s[d - 1].dot(s[d]), -1, 1));
        r[d].applyMatrix4(h.makeRotationAxis(a, p));
      }
      n[d].crossVectors(s[d], r[d]);
    }
    if (e === !0) {
      let d = Math.acos(B(r[0].dot(r[t]), -1, 1));
      d /= t, s[0].dot(a.crossVectors(r[0], r[t])) > 0 && (d = -d);
      for (let p = 1; p <= t; p++)
        r[p].applyMatrix4(h.makeRotationAxis(s[p], d * p)), n[p].crossVectors(s[p], r[p]);
    }
    return {
      tangents: s,
      normals: r,
      binormals: n
    };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this.cacheArcLengths = null, this;
  }
  toJSON() {
    const t = { metadata: {
      version: 4.7,
      type: "Curve",
      generator: "Curve.toJSON"
    } };
    return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
  }
  fromJSON(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this.cacheArcLengths = null, this;
  }
};
function os() {
  let t = 0, e = 0, i = 0, s = 0;
  function r(n, a, h, o) {
    t = n, e = h, i = -3 * n + 3 * a - 2 * h - o, s = 2 * n - 2 * a + h + o;
  }
  return {
    initCatmullRom: function(n, a, h, o, l) {
      r(a, h, l * (h - n), l * (o - a));
    },
    initNonuniformCatmullRom: function(n, a, h, o, l, c, u) {
      let d = (a - n) / l - (h - n) / (l + c) + (h - a) / c, p = (h - a) / c - (o - a) / (c + u) + (o - h) / u;
      d *= c, p *= c, r(a, h, d, p);
    },
    calc: function(n) {
      const a = n * n, h = a * n;
      return t + e * n + i * a + s * h;
    }
  };
}
var $s = /* @__PURE__ */ new y(), Qs = /* @__PURE__ */ new y(), Ji = /* @__PURE__ */ new os(), Xi = /* @__PURE__ */ new os(), Yi = /* @__PURE__ */ new os(), rh = class extends Pr {
  constructor(t = [], e = !1, i = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = i, this.tension = s;
  }
  getPoint(t, e = new y()) {
    const i = e, s = this.points, r = s.length, n = (r - (this.closed ? 0 : 1)) * t;
    let a = Math.floor(n), h = n - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / r) + 1) * r : h === 0 && a === r - 1 && (a = r - 2, h = 1);
    let o, l;
    this.closed || a > 0 ? o = s[(a - 1) % r] : (Qs.subVectors(s[0], s[1]).add(s[0]), o = Qs);
    const c = s[a % r], u = s[(a + 1) % r];
    if (this.closed || a + 2 < r ? l = s[(a + 2) % r] : ($s.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), l = $s), this.curveType === "centripetal" || this.curveType === "chordal") {
      const d = this.curveType === "chordal" ? 0.5 : 0.25;
      let p = Math.pow(o.distanceToSquared(c), d), f = Math.pow(c.distanceToSquared(u), d), m = Math.pow(u.distanceToSquared(l), d);
      f < 1e-4 && (f = 1), p < 1e-4 && (p = f), m < 1e-4 && (m = f), Ji.initNonuniformCatmullRom(o.x, c.x, u.x, l.x, p, f, m), Xi.initNonuniformCatmullRom(o.y, c.y, u.y, l.y, p, f, m), Yi.initNonuniformCatmullRom(o.z, c.z, u.z, l.z, p, f, m);
    } else this.curveType === "catmullrom" && (Ji.initCatmullRom(o.x, c.x, u.x, l.x, this.tension), Xi.initCatmullRom(o.y, c.y, u.y, l.y, this.tension), Yi.initCatmullRom(o.z, c.z, u.z, l.z, this.tension));
    return i.set(Ji.calc(h), Xi.calc(h), Yi.calc(h)), i;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, i = t.points.length; e < i; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, i = this.points.length; e < i; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, i = t.points.length; e < i; e++) {
      const s = t.points[e];
      this.points.push(new y().fromArray(s));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
};
function Ha(t, e) {
  const i = 1 - t;
  return i * i * i * e;
}
function Ja(t, e) {
  const i = 1 - t;
  return 3 * i * i * t * e;
}
function Xa(t, e) {
  return 3 * (1 - t) * t * t * e;
}
function Ya(t, e) {
  return t * t * t * e;
}
function Zi(t, e, i, s, r) {
  return Ha(t, e) + Ja(t, i) + Xa(t, s) + Ya(t, r);
}
var nh = class extends Pr {
  constructor(t = new y(), e = new y(), i = new y(), s = new y()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = i, this.v3 = s;
  }
  getPoint(t, e = new y()) {
    const i = e, s = this.v0, r = this.v1, n = this.v2, a = this.v3;
    return i.set(Zi(t, s.x, r.x, n.x, a.x), Zi(t, s.y, r.y, n.y, a.y), Zi(t, s.z, r.z, n.z, a.z)), i;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}, ah = class Vr extends qa {
  constructor(e = 1, i = 0) {
    const s = (1 + Math.sqrt(5)) / 2, r = [
      -1,
      s,
      0,
      1,
      s,
      0,
      -1,
      -s,
      0,
      1,
      -s,
      0,
      0,
      -1,
      s,
      0,
      1,
      s,
      0,
      -1,
      -s,
      0,
      1,
      -s,
      s,
      0,
      -1,
      s,
      0,
      1,
      -s,
      0,
      -1,
      -s,
      0,
      1
    ];
    super(r, [
      0,
      11,
      5,
      0,
      5,
      1,
      0,
      1,
      7,
      0,
      7,
      10,
      0,
      10,
      11,
      1,
      5,
      9,
      5,
      11,
      4,
      11,
      10,
      2,
      10,
      7,
      6,
      7,
      1,
      8,
      3,
      9,
      4,
      3,
      4,
      2,
      3,
      2,
      6,
      3,
      6,
      8,
      3,
      8,
      9,
      4,
      9,
      5,
      2,
      4,
      11,
      6,
      2,
      10,
      8,
      6,
      7,
      9,
      8,
      1
    ], e, i), this.type = "IcosahedronGeometry", this.parameters = {
      radius: e,
      detail: i
    };
  }
  static fromJSON(e) {
    return new Vr(e.radius, e.detail);
  }
}, oh = class Fr extends ot {
  constructor(e = [
    new P(0, -0.5),
    new P(0.5, 0),
    new P(0, 0.5)
  ], i = 12, s = 0, r = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: e,
      segments: i,
      phiStart: s,
      phiLength: r
    }, i = Math.floor(i), r = B(r, 0, Math.PI * 2);
    const n = [], a = [], h = [], o = [], l = [], c = 1 / i, u = new y(), d = new P(), p = new y(), f = new y(), m = new y();
    let M = 0, b = 0;
    for (let g = 0; g <= e.length - 1; g++) switch (g) {
      case 0:
        M = e[g + 1].x - e[g].x, b = e[g + 1].y - e[g].y, p.x = b * 1, p.y = -M, p.z = b * 0, m.copy(p), p.normalize(), o.push(p.x, p.y, p.z);
        break;
      case e.length - 1:
        m.normalize(), o.push(m.x, m.y, m.z);
        break;
      default:
        M = e[g + 1].x - e[g].x, b = e[g + 1].y - e[g].y, p.x = b * 1, p.y = -M, p.z = b * 0, f.copy(p), p.x += m.x, p.y += m.y, p.z += m.z, p.normalize(), o.push(p.x, p.y, p.z), m.copy(f);
    }
    for (let g = 0; g <= i; g++) {
      const x = s + g * c * r, v = Math.sin(x), T = Math.cos(x);
      for (let _ = 0; _ <= e.length - 1; _++) {
        u.x = e[_].x * v, u.y = e[_].y, u.z = e[_].x * T, a.push(u.x, u.y, u.z), d.x = g / i, d.y = _ / (e.length - 1), h.push(d.x, d.y);
        const z = o[3 * _ + 0] * v, A = o[3 * _ + 1], w = o[3 * _ + 0] * T;
        l.push(z, A, w);
      }
    }
    for (let g = 0; g < i; g++) for (let x = 0; x < e.length - 1; x++) {
      const v = x + g * e.length, T = v, _ = v + e.length, z = v + e.length + 1, A = v + 1;
      n.push(T, _, A), n.push(z, A, _);
    }
    this.setIndex(n), this.setAttribute("position", new L(a, 3)), this.setAttribute("uv", new L(h, 2)), this.setAttribute("normal", new L(l, 3));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Fr(e.points, e.segments, e.phiStart, e.phiLength);
  }
}, hh = class Dr extends ot {
  constructor(e = 1, i = 1, s = 1, r = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: e,
      height: i,
      widthSegments: s,
      heightSegments: r
    };
    const n = e / 2, a = i / 2, h = Math.floor(s), o = Math.floor(r), l = h + 1, c = o + 1, u = e / h, d = i / o, p = [], f = [], m = [], M = [];
    for (let b = 0; b < c; b++) {
      const g = b * d - a;
      for (let x = 0; x < l; x++) {
        const v = x * u - n;
        f.push(v, -g, 0), m.push(0, 0, 1), M.push(x / h), M.push(1 - b / o);
      }
    }
    for (let b = 0; b < o; b++) for (let g = 0; g < h; g++) {
      const x = g + l * b, v = g + l * (b + 1), T = g + 1 + l * (b + 1), _ = g + 1 + l * b;
      p.push(x, v, _), p.push(v, T, _);
    }
    this.setIndex(p), this.setAttribute("position", new L(f, 3)), this.setAttribute("normal", new L(m, 3)), this.setAttribute("uv", new L(M, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Dr(e.width, e.height, e.widthSegments, e.heightSegments);
  }
};
function hs(t) {
  const e = {};
  for (const i in t) {
    e[i] = {};
    for (const s in t[i]) {
      const r = t[i][s];
      if (Ks(r))
        r.isRenderTargetTexture ? (D("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[i][s] = null) : e[i][s] = r.clone();
      else if (Array.isArray(r))
        if (Ks(r[0])) {
          const n = [];
          for (let a = 0, h = r.length; a < h; a++) n[a] = r[a].clone();
          e[i][s] = n;
        } else e[i][s] = r.slice();
      else e[i][s] = r;
    }
  }
  return e;
}
function Za(t) {
  const e = {};
  for (let i = 0; i < t.length; i++) {
    const s = hs(t[i]);
    for (const r in s) e[r] = s[r];
  }
  return e;
}
function Ks(t) {
  return t && (t.isColor || t.isMatrix3 || t.isMatrix4 || t.isVector2 || t.isVector3 || t.isVector4 || t.isTexture || t.isQuaternion);
}
function $a(t) {
  const e = [];
  for (let i = 0; i < t.length; i++) e.push(t[i].clone());
  return e;
}
function lh(t) {
  const e = t.getRenderTarget();
  return e === null ? t.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : K.workingColorSpace;
}
var ch = {
  clone: hs,
  merge: Za
}, Qa = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Ka = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, ja = class extends pe {
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Qa, this.fragmentShader = Ka, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      multiDraw: !1
    }, this.defaultAttributeValues = {
      color: [
        1,
        1,
        1
      ],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = hs(t.uniforms), this.uniformsGroups = $a(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.linewidth = t.linewidth, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this.defaultAttributeValues = Object.assign({}, t.defaultAttributeValues), this.index0AttributeName = t.index0AttributeName, this.uniformsNeedUpdate = t.uniformsNeedUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const s in this.uniforms) {
      const r = this.uniforms[s].value;
      r && r.isTexture ? e.uniforms[s] = {
        type: "t",
        value: r.toJSON(t).uuid
      } : r && r.isColor ? e.uniforms[s] = {
        type: "c",
        value: r.getHex()
      } : r && r.isVector2 ? e.uniforms[s] = {
        type: "v2",
        value: r.toArray()
      } : r && r.isVector3 ? e.uniforms[s] = {
        type: "v3",
        value: r.toArray()
      } : r && r.isVector4 ? e.uniforms[s] = {
        type: "v4",
        value: r.toArray()
      } : r && r.isMatrix3 ? e.uniforms[s] = {
        type: "m3",
        value: r.toArray()
      } : r && r.isMatrix4 ? e.uniforms[s] = {
        type: "m4",
        value: r.toArray()
      } : e.uniforms[s] = { value: r };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const i = {};
    for (const s in this.extensions) this.extensions[s] === !0 && (i[s] = !0);
    return Object.keys(i).length > 0 && (e.extensions = i), e;
  }
  fromJSON(t, e) {
    if (super.fromJSON(t, e), t.uniforms !== void 0) for (const i in t.uniforms) {
      const s = t.uniforms[i];
      switch (this.uniforms[i] = {}, s.type) {
        case "t":
          this.uniforms[i].value = e[s.value] || null;
          break;
        case "c":
          this.uniforms[i].value = new mt().setHex(s.value);
          break;
        case "v2":
          this.uniforms[i].value = new P().fromArray(s.value);
          break;
        case "v3":
          this.uniforms[i].value = new y().fromArray(s.value);
          break;
        case "v4":
          this.uniforms[i].value = new At().fromArray(s.value);
          break;
        case "m3":
          this.uniforms[i].value = new zt().fromArray(s.value);
          break;
        case "m4":
          this.uniforms[i].value = new N().fromArray(s.value);
          break;
        default:
          this.uniforms[i].value = s.value;
      }
    }
    if (t.defines !== void 0 && (this.defines = t.defines), t.vertexShader !== void 0 && (this.vertexShader = t.vertexShader), t.fragmentShader !== void 0 && (this.fragmentShader = t.fragmentShader), t.glslVersion !== void 0 && (this.glslVersion = t.glslVersion), t.extensions !== void 0) for (const i in t.extensions) this.extensions[i] = t.extensions[i];
    return t.lights !== void 0 && (this.lights = t.lights), t.clipping !== void 0 && (this.clipping = t.clipping), this;
  }
}, uh = class extends ja {
  constructor(t) {
    super(t), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial";
  }
}, dh = class extends pe {
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new mt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new mt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new P(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new ce(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}, ph = class extends pe {
  constructor(t) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = Nn, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}, fh = class extends pe {
  constructor(t) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
};
function jt(t, e) {
  return !t || t.constructor === e ? t : typeof e.BYTES_PER_ELEMENT == "number" ? new e(t) : Array.prototype.slice.call(t);
}
function ai(t) {
  return t !== void 0 && t.inTangents !== void 0 && t.outTangents !== void 0;
}
var Ie = class {
  constructor(t, e, i, s) {
    this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = s !== void 0 ? s : new e.constructor(i), this.sampleValues = e, this.valueSize = i, this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(t) {
    const e = this.parameterPositions;
    let i = this._cachedIndex, s = e[i], r = e[i - 1];
    i: {
      t: {
        let n;
        e: {
          s: if (!(t < s)) {
            for (let a = i + 2; ; ) {
              if (s === void 0) {
                if (t < r) break s;
                return i = e.length, this._cachedIndex = i, this.copySampleValue_(i - 1);
              }
              if (i === a) break;
              if (r = s, s = e[++i], t < s) break t;
            }
            n = e.length;
            break e;
          }
          if (!(t >= r)) {
            const a = e[1];
            t < a && (i = 2, r = a);
            for (let h = i - 2; ; ) {
              if (r === void 0)
                return this._cachedIndex = 0, this.copySampleValue_(0);
              if (i === h) break;
              if (s = r, r = e[--i - 1], t >= r) break t;
            }
            n = i, i = 0;
            break e;
          }
          break i;
        }
        for (; i < n; ) {
          const a = i + n >>> 1;
          t < e[a] ? n = a : i = a + 1;
        }
        if (s = e[i], r = e[i - 1], r === void 0)
          return this._cachedIndex = 0, this.copySampleValue_(0);
        if (s === void 0)
          return i = e.length, this._cachedIndex = i, this.copySampleValue_(i - 1);
      }
      this._cachedIndex = i, this.intervalChanged_(i, r, s);
    }
    return this.interpolate_(i, r, t, s);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(t) {
    const e = this.resultBuffer, i = this.sampleValues, s = this.valueSize, r = t * s;
    for (let n = 0; n !== s; ++n) e[n] = i[r + n];
    return e;
  }
  interpolate_() {
    throw new Error("THREE.Interpolant: Call to abstract method.");
  }
  intervalChanged_() {
  }
}, to = class extends Ie {
  constructor(t, e, i, s) {
    super(t, e, i, s), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
      endingStart: ms,
      endingEnd: ms
    };
  }
  intervalChanged_(t, e, i) {
    const s = this.parameterPositions;
    let r = t - 2, n = t + 1, a = s[r], h = s[n];
    if (a === void 0) switch (this.getSettings_().endingStart) {
      case ys:
        r = t, a = 2 * e - i;
        break;
      case gs:
        r = s.length - 2, a = e + s[r] - s[r + 1];
        break;
      default:
        r = t, a = i;
    }
    if (h === void 0) switch (this.getSettings_().endingEnd) {
      case ys:
        n = t, h = 2 * i - e;
        break;
      case gs:
        n = 1, h = i + s[1] - s[0];
        break;
      default:
        n = t - 1, h = e;
    }
    const o = (i - e) * 0.5, l = this.valueSize;
    this._weightPrev = o / (e - a), this._weightNext = o / (h - i), this._offsetPrev = r * l, this._offsetNext = n * l;
  }
  interpolate_(t, e, i, s) {
    const r = this.resultBuffer, n = this.sampleValues, a = this.valueSize, h = t * a, o = h - a, l = this._offsetPrev, c = this._offsetNext, u = this._weightPrev, d = this._weightNext, p = (i - e) / (s - e), f = p * p, m = f * p, M = -u * m + 2 * u * f - u * p, b = (1 + u) * m + (-1.5 - 2 * u) * f + (-0.5 + u) * p + 1, g = (-1 - d) * m + (1.5 + d) * f + 0.5 * p, x = d * m - d * f;
    for (let v = 0; v !== a; ++v) r[v] = M * n[l + v] + b * n[o + v] + g * n[h + v] + x * n[c + v];
    return r;
  }
}, eo = class extends Ie {
  constructor(t, e, i, s) {
    super(t, e, i, s);
  }
  interpolate_(t, e, i, s) {
    const r = this.resultBuffer, n = this.sampleValues, a = this.valueSize, h = t * a, o = h - a, l = (i - e) / (s - e), c = 1 - l;
    for (let u = 0; u !== a; ++u) r[u] = n[o + u] * c + n[h + u] * l;
    return r;
  }
}, io = class extends Ie {
  constructor(t, e, i, s) {
    super(t, e, i, s);
  }
  interpolate_(t) {
    return this.copySampleValue_(t - 1);
  }
}, so = class extends Ie {
  interpolate_(t, e, i, s) {
    const r = this.resultBuffer, n = this.sampleValues, a = this.valueSize, h = t * a, o = h - a, l = this.inTangents, c = this.outTangents;
    if (!l || !c) {
      const p = (i - e) / (s - e), f = 1 - p;
      for (let m = 0; m !== a; ++m) r[m] = n[o + m] * f + n[h + m] * p;
      return r;
    }
    const u = a * 2, d = t - 1;
    for (let p = 0; p !== a; ++p) {
      const f = n[o + p], m = n[h + p], M = d * u + p * 2, b = c[M], g = c[M + 1], x = t * u + p * 2, v = l[x], T = l[x + 1], _ = no(i, e, b, v, s);
      r[p] = Or(_, f, g, T, m);
    }
    return r;
  }
};
function Or(t, e, i, s, r) {
  const n = 1 - t;
  return n * n * n * e + 3 * n * n * t * i + 3 * n * t * t * s + t * t * t * r;
}
function ro(t, e, i, s, r) {
  const n = 1 - t;
  return 3 * n * n * (i - e) + 6 * n * t * (s - i) + 3 * t * t * (r - s);
}
function no(t, e, i, s, r) {
  let n = (t - e) / (r - e);
  for (let a = 0; a < 8; a++) {
    const h = Or(n, e, i, s, r) - t;
    if (Math.abs(h) < 1e-10) break;
    const o = ro(n, e, i, s, r);
    if (Math.abs(o) < 1e-10) break;
    n = Math.max(0, Math.min(1, n - h / o));
  }
  return n;
}
var yt = class {
  constructor(t, e, i, s) {
    if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
    this.name = t, this.times = jt(e, this.TimeBufferType), this.values = jt(i, this.ValueBufferType), this.setInterpolation(s || this.DefaultInterpolation);
  }
  static toJSON(t) {
    const e = t.constructor;
    let i;
    if (e.toJSON !== this.toJSON) i = e.toJSON(t);
    else {
      i = {
        name: t.name,
        times: jt(t.times, Array),
        values: jt(t.values, Array)
      };
      const s = t.getInterpolation();
      s !== t.DefaultInterpolation && (i.interpolation = s), ai(t.settings) && (i.settings = {
        inTangents: jt(t.settings.inTangents, Array),
        outTangents: jt(t.settings.outTangents, Array)
      });
    }
    return i.type = t.ValueTypeName, i;
  }
  InterpolantFactoryMethodDiscrete(t) {
    return new io(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodLinear(t) {
    return new eo(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodSmooth(t) {
    return new to(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodBezier(t) {
    const e = new so(this.times, this.values, this.getValueSize(), t);
    return this.settings && (e.inTangents = this.settings.inTangents, e.outTangents = this.settings.outTangents), e;
  }
  setInterpolation(t) {
    let e;
    switch (t) {
      case fi:
        e = this.InterpolantFactoryMethodDiscrete;
        break;
      case ji:
        e = this.InterpolantFactoryMethodLinear;
        break;
      case Mi:
        e = this.InterpolantFactoryMethodSmooth;
        break;
      case fs:
        e = this.InterpolantFactoryMethodBezier;
    }
    if (e === void 0) {
      const i = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0)
        if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
        else throw new Error(i);
      return D("KeyframeTrack:", i), this;
    }
    return this.createInterpolant = e, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return fi;
      case this.InterpolantFactoryMethodLinear:
        return ji;
      case this.InterpolantFactoryMethodSmooth:
        return Mi;
      case this.InterpolantFactoryMethodBezier:
        return fs;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(t) {
    if (t !== 0) {
      const e = this.times;
      for (let i = 0, s = e.length; i !== s; ++i) e[i] += t;
      ai(this.settings) && (js(this.settings.inTangents, t), js(this.settings.outTangents, t));
    }
    return this;
  }
  scale(t) {
    if (t !== 1) {
      const e = this.times;
      for (let i = 0, s = e.length; i !== s; ++i) e[i] *= t;
      ai(this.settings) && (tr(this.settings.inTangents, t), tr(this.settings.outTangents, t));
    }
    return this;
  }
  trim(t, e) {
    const i = this.times, s = i.length;
    let r = 0, n = s - 1;
    for (; r !== s && i[r] < t; ) ++r;
    for (; n !== -1 && i[n] > e; ) --n;
    if (++n, r !== 0 || n !== s) {
      r >= n && (n = Math.max(n, 1), r = n - 1);
      const a = this.getValueSize();
      this.times = i.slice(r, n), this.values = this.values.slice(r * a, n * a);
    }
    return this;
  }
  validate() {
    let t = !0;
    const e = this.getValueSize();
    e - Math.floor(e) !== 0 && (V("KeyframeTrack: Invalid value size in track.", this), t = !1);
    const i = this.times, s = this.values, r = i.length;
    r === 0 && (V("KeyframeTrack: Track is empty.", this), t = !1);
    let n = null;
    for (let a = 0; a !== r; a++) {
      const h = i[a];
      if (typeof h == "number" && isNaN(h)) {
        V("KeyframeTrack: Time is not a valid number.", this, a, h), t = !1;
        break;
      }
      if (n !== null && n > h) {
        V("KeyframeTrack: Out of order keys.", this, a, h, n), t = !1;
        break;
      }
      n = h;
    }
    if (s !== void 0 && qn(s))
      for (let a = 0, h = s.length; a !== h; ++a) {
        const o = s[a];
        if (isNaN(o)) {
          V("KeyframeTrack: Value is not a valid number.", this, a, o), t = !1;
          break;
        }
      }
    return t;
  }
  optimize() {
    const t = this.times.slice(), e = this.values.slice(), i = this.getValueSize(), s = this.getInterpolation() === Mi, r = t.length - 1;
    let n = 1;
    for (let a = 1; a < r; ++a) {
      let h = !1;
      const o = t[a];
      if (o !== t[a + 1] && (a !== 1 || o !== t[0]))
        if (s)
          h = !0;
        else {
          const l = a * i, c = l - i, u = l + i;
          for (let d = 0; d !== i; ++d) {
            const p = e[l + d];
            if (p !== e[c + d] || p !== e[u + d]) {
              h = !0;
              break;
            }
          }
        }
      if (h) {
        if (a !== n) {
          t[n] = t[a];
          const l = a * i, c = n * i;
          for (let u = 0; u !== i; ++u) e[c + u] = e[l + u];
        }
        ++n;
      }
    }
    if (r > 0) {
      t[n] = t[r];
      for (let a = r * i, h = n * i, o = 0; o !== i; ++o) e[h + o] = e[a + o];
      ++n;
    }
    return n !== t.length ? (this.times = t.slice(0, n), this.values = e.slice(0, n * i)) : (this.times = t, this.values = e), this;
  }
  clone() {
    const t = this.times.slice(), e = this.values.slice(), i = new this.constructor(this.name, t, e);
    return i.createInterpolant = this.createInterpolant, ai(this.settings) && (i.settings = {
      inTangents: this.settings.inTangents.slice(),
      outTangents: this.settings.outTangents.slice()
    }), i;
  }
};
function js(t, e) {
  for (let i = 0, s = t.length; i !== s; i += 2) t[i] += e;
}
function tr(t, e) {
  for (let i = 0, s = t.length; i !== s; i += 2) t[i] *= e;
}
yt.prototype.ValueTypeName = "";
yt.prototype.TimeBufferType = Float32Array;
yt.prototype.ValueBufferType = Float32Array;
yt.prototype.DefaultInterpolation = ji;
var Be = class extends yt {
  constructor(t, e, i) {
    super(t, e, i);
  }
};
Be.prototype.ValueTypeName = "bool";
Be.prototype.ValueBufferType = Array;
Be.prototype.DefaultInterpolation = fi;
Be.prototype.InterpolantFactoryMethodLinear = void 0;
Be.prototype.InterpolantFactoryMethodSmooth = void 0;
var ao = class extends yt {
  constructor(t, e, i, s) {
    super(t, e, i, s);
  }
};
ao.prototype.ValueTypeName = "color";
var oo = class extends yt {
  constructor(t, e, i, s) {
    super(t, e, i, s);
  }
};
oo.prototype.ValueTypeName = "number";
var ho = class extends Ie {
  constructor(t, e, i, s) {
    super(t, e, i, s);
  }
  interpolate_(t, e, i, s) {
    const r = this.resultBuffer, n = this.sampleValues, a = this.valueSize, h = (i - e) / (s - e);
    let o = t * a;
    for (let l = o + a; o !== l; o += 4) Lt.slerpFlat(r, 0, n, o - a, n, o, h);
    return r;
  }
}, Nr = class extends yt {
  constructor(t, e, i, s) {
    super(t, e, i, s);
  }
  InterpolantFactoryMethodLinear(t) {
    return new ho(this.times, this.values, this.getValueSize(), t);
  }
};
Nr.prototype.ValueTypeName = "quaternion";
Nr.prototype.InterpolantFactoryMethodSmooth = void 0;
var Re = class extends yt {
  constructor(t, e, i) {
    super(t, e, i);
  }
};
Re.prototype.ValueTypeName = "string";
Re.prototype.ValueBufferType = Array;
Re.prototype.DefaultInterpolation = fi;
Re.prototype.InterpolantFactoryMethodLinear = void 0;
Re.prototype.InterpolantFactoryMethodSmooth = void 0;
var lo = class extends yt {
  constructor(t, e, i, s) {
    super(t, e, i, s);
  }
};
lo.prototype.ValueTypeName = "vector";
var $i = {
  enabled: !1,
  files: {},
  add: function(t, e) {
    this.enabled !== !1 && (er(t) || (this.files[t] = e));
  },
  get: function(t) {
    if (this.enabled !== !1 && !er(t))
      return this.files[t];
  },
  remove: function(t) {
    delete this.files[t];
  },
  clear: function() {
    this.files = {};
  }
};
function er(t) {
  try {
    const e = t.slice(t.indexOf(":") + 1);
    return new URL(e).protocol === "blob:";
  } catch {
    return !1;
  }
}
var co = class {
  constructor(t, e, i) {
    const s = this;
    let r = !1, n = 0, a = 0, h;
    const o = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = i, this._abortController = null, this.itemStart = function(l) {
      a++, r === !1 && s.onStart !== void 0 && s.onStart(l, n, a), r = !0;
    }, this.itemEnd = function(l) {
      n++, s.onProgress !== void 0 && s.onProgress(l, n, a), n === a && (r = !1, s.onLoad !== void 0 && s.onLoad());
    }, this.itemError = function(l) {
      s.onError !== void 0 && s.onError(l);
    }, this.resolveURL = function(l) {
      return l = l.normalize("NFC"), h ? h(l) : l;
    }, this.setURLModifier = function(l) {
      return h = l, this;
    }, this.addHandler = function(l, c) {
      return o.push(l, c), this;
    }, this.removeHandler = function(l) {
      const c = o.indexOf(l);
      return c !== -1 && o.splice(c, 2), this;
    }, this.getHandler = function(l) {
      for (let c = 0, u = o.length; c < u; c += 2) {
        const d = o[c], p = o[c + 1];
        if (d.global && (d.lastIndex = 0), d.test(l)) return p;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this._abortController = null, this;
    };
  }
  get abortController() {
    return this._abortController || (this._abortController = new AbortController()), this._abortController;
  }
}, uo = /* @__PURE__ */ new co(), ls = class {
  constructor(t) {
    this.manager = t !== void 0 ? t : uo, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {}, this.priority = "auto", this.cache = "default", typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  load() {
  }
  loadAsync(t, e) {
    const i = this;
    return new Promise(function(s, r) {
      i.load(t, s, e, r);
    });
  }
  parse() {
  }
  setCrossOrigin(t) {
    return this.crossOrigin = t, this;
  }
  setWithCredentials(t) {
    return this.withCredentials = t, this;
  }
  setPath(t) {
    return this.path = t, this;
  }
  setResourcePath(t) {
    return this.resourcePath = t, this;
  }
  setRequestHeader(t) {
    return this.requestHeader = t, this;
  }
  setPriority(t) {
    return this.priority = t, this;
  }
  setCache(t) {
    return this.cache = t, this;
  }
  abort() {
    return this;
  }
};
ls.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var te = /* @__PURE__ */ new WeakMap(), po = class extends ls {
  constructor(t) {
    super(t);
  }
  load(t, e, i, s) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const r = this, n = $i.get(`image:${t}`);
    if (n !== void 0) {
      if (n.complete === !0)
        r.manager.itemStart(t), setTimeout(function() {
          e && e(n), r.manager.itemEnd(t);
        }, 0);
      else {
        let c = te.get(n);
        c === void 0 && (c = [], te.set(n, c)), c.push({
          onLoad: e,
          onError: s
        });
      }
      return n;
    }
    const a = mi("img");
    function h() {
      l(), e && e(this);
      const c = te.get(this) || [];
      for (let u = 0; u < c.length; u++) {
        const d = c[u];
        d.onLoad && d.onLoad(this);
      }
      te.delete(this), r.manager.itemEnd(t);
    }
    function o(c) {
      l(), s && s(c), $i.remove(`image:${t}`);
      const u = te.get(this) || [];
      for (let d = 0; d < u.length; d++) {
        const p = u[d];
        p.onError && p.onError(c);
      }
      te.delete(this), r.manager.itemError(t), r.manager.itemEnd(t);
    }
    function l() {
      a.removeEventListener("load", h, !1), a.removeEventListener("error", o, !1);
    }
    return a.addEventListener("load", h, !1), a.addEventListener("error", o, !1), t.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (a.crossOrigin = this.crossOrigin), $i.add(`image:${t}`, a), r.manager.itemStart(t), a.fetchPriority = this.priority, a.src = t, a;
  }
}, mh = class extends ls {
  constructor(t) {
    super(t);
  }
  load(t, e, i, s) {
    const r = new et(), n = new po(this.manager);
    return n.setPriority(this.priority), n.setCache(this.cache), n.setCrossOrigin(this.crossOrigin), n.setPath(this.path), n.load(t, function(a) {
      r.image = a, r.needsUpdate = !0, e !== void 0 && e(r);
    }, i, s), r;
  }
}, oi = /* @__PURE__ */ new y(), hi = /* @__PURE__ */ new Lt(), ut = /* @__PURE__ */ new y(), Ur = class extends kt {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new N(), this.projectionMatrix = new N(), this.projectionMatrixInverse = new N(), this.coordinateSystem = Ce, this._reversedDepth = !1;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorld.decompose(oi, hi, ut), ut.x === 1 && ut.y === 1 && ut.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(oi, hi, ut.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(t, e, i = !1) {
    const s = super.updateWorldMatrix(t, e, i);
    return this.matrixWorld.decompose(oi, hi, ut), ut.x === 1 && ut.y === 1 && ut.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(oi, hi, ut.set(1, 1, 1)).invert(), s;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, Rt = /* @__PURE__ */ new y(), ir = /* @__PURE__ */ new P(), sr = /* @__PURE__ */ new P(), Nt = class extends Ur {
  constructor(t = 50, e = 1, i = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = i, this.far = s, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  setFocalLength(t) {
    const e = 0.5 * this.getFilmHeight() / t;
    this.fov = yi * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  getFocalLength() {
    const t = Math.tan(Te * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return yi * 2 * Math.atan(Math.tan(Te * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(t, e, i) {
    Rt.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(Rt.x, Rt.y).multiplyScalar(-t / Rt.z), Rt.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), i.set(Rt.x, Rt.y).multiplyScalar(-t / Rt.z);
  }
  getViewSize(t, e) {
    return this.getViewBounds(t, ir, sr), e.subVectors(sr, ir);
  }
  setViewOffset(t, e, i, s, r, n) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = i, this.view.offsetY = s, this.view.width = r, this.view.height = n, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(Te * 0.5 * this.fov) / this.zoom, i = 2 * e, s = this.aspect * i, r = -0.5 * s;
    const n = this.view;
    if (this.view !== null && this.view.enabled) {
      const h = n.fullWidth, o = n.fullHeight;
      r += n.offsetX * s / h, e -= n.offsetY * i / o, s *= n.width / h, i *= n.height / o;
    }
    const a = this.filmOffset;
    a !== 0 && (r += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - i, t, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}, yh = class extends Ur {
  constructor(t = -1, e = 1, i = 1, s = -1, r = 0.1, n = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = i, this.bottom = s, this.near = r, this.far = n, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, i, s, r, n) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = i, this.view.offsetY = s, this.view.width = r, this.view.height = n, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), i = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2;
    let r = i - t, n = i + t, a = s + e, h = s - e;
    if (this.view !== null && this.view.enabled) {
      const o = (this.right - this.left) / this.view.fullWidth / this.zoom, l = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += o * this.view.offsetX, n = r + o * this.view.width, a -= l * this.view.offsetY, h = a - l * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, n, a, h, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}, gh = class extends ot {
  constructor() {
    super(), this.isInstancedBufferGeometry = !0, this.type = "InstancedBufferGeometry", this.instanceCount = 1 / 0;
  }
  copy(t) {
    return super.copy(t), this.instanceCount = t.instanceCount, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.instanceCount = this.instanceCount, t.isInstancedBufferGeometry = !0, t;
  }
}, ee = -90, ie = 1, xh = class extends kt {
  constructor(t, e, i) {
    super(), this.type = "CubeCamera", this.renderTarget = i, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const s = new Nt(ee, ie, t, e);
    s.layers = this.layers, this.add(s);
    const r = new Nt(ee, ie, t, e);
    r.layers = this.layers, this.add(r);
    const n = new Nt(ee, ie, t, e);
    n.layers = this.layers, this.add(n);
    const a = new Nt(ee, ie, t, e);
    a.layers = this.layers, this.add(a);
    const h = new Nt(ee, ie, t, e);
    h.layers = this.layers, this.add(h);
    const o = new Nt(ee, ie, t, e);
    o.layers = this.layers, this.add(o);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [i, s, r, n, a, h] = e;
    for (const o of e) this.remove(o);
    if (t === 2e3)
      i.up.set(0, 1, 0), i.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), n.up.set(0, 0, 1), n.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), h.up.set(0, 1, 0), h.lookAt(0, 0, -1);
    else if (t === 2001)
      i.up.set(0, -1, 0), i.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), n.up.set(0, 0, -1), n.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), h.up.set(0, -1, 0), h.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const o of e)
      this.add(o), o.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: i, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, n, a, h, o, l] = this.children, c = t.getRenderTarget(), u = t.getActiveCubeFace(), d = t.getActiveMipmapLevel(), p = t.xr.enabled;
    t.xr.enabled = !1;
    const f = i.texture.mipmapsAutoUpdate;
    i.texture.mipmapsAutoUpdate = !1;
    let m = !1;
    t.isWebGLRenderer === !0 ? m = t.state.buffers.depth.getReversed() : m = t.reversedDepthBuffer, t.setRenderTarget(i, 0, s), m && t.autoClear === !1 && t.clearDepth(), t.render(e, r), t.setRenderTarget(i, 1, s), m && t.autoClear === !1 && t.clearDepth(), t.render(e, n), t.setRenderTarget(i, 2, s), m && t.autoClear === !1 && t.clearDepth(), t.render(e, a), t.setRenderTarget(i, 3, s), m && t.autoClear === !1 && t.clearDepth(), t.render(e, h), t.setRenderTarget(i, 4, s), m && t.autoClear === !1 && t.clearDepth(), t.render(e, o), i.texture.mipmapsAutoUpdate = f, t.setRenderTarget(i, 5, s), m && t.autoClear === !1 && t.clearDepth(), t.render(e, l), t.setRenderTarget(c, u, d), t.xr.enabled = p, i.texture.needsPMREMUpdate = !0;
  }
}, vh = class extends Nt {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = t, this.perCameraFrustumCulled = !1;
  }
}, fo = "\\[\\]\\.:\\/", mo = /* @__PURE__ */ new RegExp("[\\[\\]\\.:\\/]", "g"), cs = "[^\\[\\]\\.:\\/]", yo = "[^" + fo.replace("\\.", "") + "]", go = /* @__PURE__ */ /((?:WC+[\/:])*)/.source.replace("WC", cs), xo = /* @__PURE__ */ /(WCOD+)?/.source.replace("WCOD", yo), vo = /* @__PURE__ */ /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", cs), bo = /* @__PURE__ */ /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", cs), Mo = new RegExp("^" + go + xo + vo + bo + "$"), _o = [
  "material",
  "materials",
  "bones",
  "map"
], li = [
  "__proto__",
  "constructor",
  "prototype"
], wo = class {
  constructor(t, e, i) {
    const s = i || F.parseTrackName(e);
    this._targetGroup = t, this._bindings = t.subscribe_(e, s);
  }
  getValue(t, e) {
    this.bind();
    const i = this._targetGroup.nCachedObjects_, s = this._bindings[i];
    s !== void 0 && s.getValue(t, e);
  }
  setValue(t, e) {
    const i = this._bindings;
    for (let s = this._targetGroup.nCachedObjects_, r = i.length; s !== r; ++s) i[s].setValue(t, e);
  }
  bind() {
    const t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, i = t.length; e !== i; ++e) t[e].bind();
  }
  unbind() {
    const t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, i = t.length; e !== i; ++e) t[e].unbind();
  }
}, F = class ae {
  constructor(e, i, s) {
    this.path = i, this.parsedPath = s || ae.parseTrackName(i), this.node = ae.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
  static create(e, i, s) {
    return e && e.isAnimationObjectGroup ? new ae.Composite(e, i, s) : new ae(e, i, s);
  }
  static sanitizeNodeName(e) {
    return e.replace(/\s/g, "_").replace(mo, "");
  }
  static parseTrackName(e) {
    const i = Mo.exec(e);
    if (i === null) throw new Error("THREE.PropertyBinding: Cannot parse trackName: " + e);
    const s = {
      nodeName: i[2],
      objectName: i[3],
      objectIndex: i[4],
      propertyName: i[5],
      propertyIndex: i[6]
    }, r = s.nodeName && s.nodeName.lastIndexOf(".");
    if (r !== void 0 && r !== -1) {
      const n = s.nodeName.substring(r + 1);
      _o.indexOf(n) !== -1 && (s.nodeName = s.nodeName.substring(0, r), s.objectName = n);
    }
    if (s.propertyName === null || s.propertyName.length === 0) throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + e);
    return s;
  }
  static findNode(e, i) {
    if (i === void 0 || i === "" || i === "." || i === -1 || i === e.name || i === e.uuid) return e;
    if (e.skeleton) {
      const s = e.skeleton.getBoneByName(i);
      if (s !== void 0) return s;
    }
    if (e.children) {
      const s = function(n) {
        for (let a = 0; a < n.length; a++) {
          const h = n[a];
          if (h.name === i || h.uuid === i) return h;
          const o = s(h.children);
          if (o) return o;
        }
        return null;
      }, r = s(e.children);
      if (r) return r;
    }
    return null;
  }
  _getValue_unavailable() {
  }
  _setValue_unavailable() {
  }
  _getValue_direct(e, i) {
    e[i] = this.targetObject[this.propertyName];
  }
  _getValue_array(e, i) {
    const s = this.resolvedProperty;
    for (let r = 0, n = s.length; r !== n; ++r) e[i++] = s[r];
  }
  _getValue_arrayElement(e, i) {
    e[i] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(e, i) {
    this.resolvedProperty.toArray(e, i);
  }
  _setValue_direct(e, i) {
    this.targetObject[this.propertyName] = e[i];
  }
  _setValue_direct_setNeedsUpdate(e, i) {
    this.targetObject[this.propertyName] = e[i], this.targetObject.needsUpdate = !0;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(e, i) {
    this.targetObject[this.propertyName] = e[i], this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _setValue_array(e, i) {
    const s = this.resolvedProperty;
    for (let r = 0, n = s.length; r !== n; ++r) s[r] = e[i++];
  }
  _setValue_array_setNeedsUpdate(e, i) {
    const s = this.resolvedProperty;
    for (let r = 0, n = s.length; r !== n; ++r) s[r] = e[i++];
    this.targetObject.needsUpdate = !0;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(e, i) {
    const s = this.resolvedProperty;
    for (let r = 0, n = s.length; r !== n; ++r) s[r] = e[i++];
    this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _setValue_arrayElement(e, i) {
    this.resolvedProperty[this.propertyIndex] = e[i];
  }
  _setValue_arrayElement_setNeedsUpdate(e, i) {
    this.resolvedProperty[this.propertyIndex] = e[i], this.targetObject.needsUpdate = !0;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, i) {
    this.resolvedProperty[this.propertyIndex] = e[i], this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _setValue_fromArray(e, i) {
    this.resolvedProperty.fromArray(e, i);
  }
  _setValue_fromArray_setNeedsUpdate(e, i) {
    this.resolvedProperty.fromArray(e, i), this.targetObject.needsUpdate = !0;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(e, i) {
    this.resolvedProperty.fromArray(e, i), this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _getValue_unbound(e, i) {
    this.bind(), this.getValue(e, i);
  }
  _setValue_unbound(e, i) {
    this.bind(), this.setValue(e, i);
  }
  bind() {
    let e = this.node;
    const i = this.parsedPath, s = i.objectName, r = i.propertyName;
    let n = i.propertyIndex;
    if (e || (e = ae.findNode(this.rootNode, i.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !e) {
      D("PropertyBinding: No target node found for track: " + this.path + ".");
      return;
    }
    if (li.includes(s) || li.includes(i.objectIndex) || li.includes(r) || li.includes(n)) {
      V("PropertyBinding: Can not bind to unsafe property for track: " + this.path + ".");
      return;
    }
    if (s) {
      let l = i.objectIndex;
      switch (s) {
        case "materials":
          if (!e.material) {
            V("PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!e.material.materials) {
            V("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            return;
          }
          e = e.material.materials;
          break;
        case "bones":
          if (!e.skeleton) {
            V("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            return;
          }
          e = e.skeleton.bones;
          for (let c = 0; c < e.length; c++) if (e[c].name === l) {
            l = c;
            break;
          }
          break;
        case "map":
          if ("map" in e) {
            e = e.map;
            break;
          }
          if (!e.material) {
            V("PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!e.material.map) {
            V("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            return;
          }
          e = e.material.map;
          break;
        default:
          if (e[s] === void 0) {
            V("PropertyBinding: Can not bind to objectName of node undefined.", this);
            return;
          }
          e = e[s];
      }
      if (l !== void 0) {
        if (e[l] === void 0) {
          V("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
          return;
        }
        e = e[l];
      }
    }
    const a = e[r];
    if (a === void 0) {
      V("PropertyBinding: Trying to update property for track: " + i.nodeName + "." + r + " but it wasn't found.", e);
      return;
    }
    let h = this.Versioning.None;
    this.targetObject = e, e.isMaterial === !0 ? h = this.Versioning.NeedsUpdate : e.isObject3D === !0 && (h = this.Versioning.MatrixWorldNeedsUpdate);
    let o = this.BindingType.Direct;
    if (n !== void 0) {
      if (r === "morphTargetInfluences") {
        if (!e.geometry) {
          V("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          return;
        }
        if (!e.geometry.morphAttributes) {
          V("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
          return;
        }
        e.morphTargetDictionary[n] !== void 0 && (n = e.morphTargetDictionary[n]);
      }
      if (a[n] === void 0) {
        V("PropertyBinding: Trying to update property index for track: " + this.path + " but it wasn't found.", e);
        return;
      }
      o = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = n;
    } else a.fromArray !== void 0 && a.toArray !== void 0 ? (o = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (o = this.BindingType.EntireArray, this.resolvedProperty = a) : this.propertyName = r;
    this.getValue = this.GetterByBindingType[o], this.setValue = this.SetterByBindingTypeAndVersioning[o][h];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
F.Composite = wo;
F.prototype.BindingType = {
  Direct: 0,
  EntireArray: 1,
  ArrayElement: 2,
  HasFromToArray: 3
};
F.prototype.Versioning = {
  None: 0,
  NeedsUpdate: 1,
  MatrixWorldNeedsUpdate: 2
};
F.prototype.GetterByBindingType = [
  F.prototype._getValue_direct,
  F.prototype._getValue_array,
  F.prototype._getValue_arrayElement,
  F.prototype._getValue_toArray
];
F.prototype.SetterByBindingTypeAndVersioning = [
  [
    F.prototype._setValue_direct,
    F.prototype._setValue_direct_setNeedsUpdate,
    F.prototype._setValue_direct_setMatrixWorldNeedsUpdate
  ],
  [
    F.prototype._setValue_array,
    F.prototype._setValue_array_setNeedsUpdate,
    F.prototype._setValue_array_setMatrixWorldNeedsUpdate
  ],
  [
    F.prototype._setValue_arrayElement,
    F.prototype._setValue_arrayElement_setNeedsUpdate,
    F.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
  ],
  [
    F.prototype._setValue_fromArray,
    F.prototype._setValue_fromArray_setNeedsUpdate,
    F.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
  ]
];
var rr = /* @__PURE__ */ new N(), bh = class {
  constructor(t, e, i = 0, s = 1 / 0) {
    this.ray = new as(t, e), this.near = i, this.far = s, this.camera = null, this.layers = new Tr(), this.params = {
      Mesh: {},
      Line: { threshold: 1 },
      LOD: {},
      Points: { threshold: 1 },
      Sprite: {}
    };
  }
  set(t, e) {
    this.ray.set(t, e);
  }
  setFromCamera(t, e) {
    e.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(t.x, t.y, 0.5).unproject(e).sub(this.ray.origin).normalize(), this.camera = e) : e.isOrthographicCamera ? (this.ray.origin.set(t.x, t.y, e.projectionMatrix.elements[14]).unproject(e), this.ray.direction.set(0, 0, -1).transformDirection(e.matrixWorld), this.camera = e) : V("Raycaster: Unsupported camera type: " + e.type);
  }
  setFromXRController(t) {
    return rr.identity().extractRotation(t.matrixWorld), this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(rr), this;
  }
  intersectObject(t, e = !0, i = []) {
    return is(t, this, i, e), i.sort(nr), i;
  }
  intersectObjects(t, e = !0, i = []) {
    for (let s = 0, r = t.length; s < r; s++) is(t[s], this, i, e);
    return i.sort(nr), i;
  }
};
function nr(t, e) {
  return t.distance - e.distance;
}
function is(t, e, i, s) {
  let r = !0;
  if (t.layers.test(e.layers) && t.raycast(e, i) === !1 && (r = !1), r === !0 && s === !0) {
    const n = t.children;
    for (let a = 0, h = n.length; a < h; a++) is(n[a], e, i, !0);
  }
}
var So = class {
  constructor(t, e, i, s) {
    this.elements = [
      1,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, i, s);
  }
  identity() {
    return this.set(1, 0, 0, 1), this;
  }
  fromArray(t, e = 0) {
    for (let i = 0; i < 4; i++) this.elements[i] = t[i + e];
    return this;
  }
  set(t, e, i, s) {
    const r = this.elements;
    return r[0] = t, r[2] = e, r[1] = i, r[3] = s, this;
  }
};
dr = So;
dr.prototype.isMatrix2 = !0;
var ar = /* @__PURE__ */ new y(), ci = /* @__PURE__ */ new y(), se = /* @__PURE__ */ new y(), re = /* @__PURE__ */ new y(), Qi = /* @__PURE__ */ new y(), To = /* @__PURE__ */ new y(), Ao = /* @__PURE__ */ new y(), Mh = class {
  constructor(t = new y(), e = new y()) {
    this.start = t, this.end = e;
  }
  set(t, e) {
    return this.start.copy(t), this.end.copy(e), this;
  }
  copy(t) {
    return this.start.copy(t.start), this.end.copy(t.end), this;
  }
  getCenter(t) {
    return t.addVectors(this.start, this.end).multiplyScalar(0.5);
  }
  delta(t) {
    return t.subVectors(this.end, this.start);
  }
  distanceSq() {
    return this.start.distanceToSquared(this.end);
  }
  distance() {
    return this.start.distanceTo(this.end);
  }
  at(t, e) {
    return this.delta(e).multiplyScalar(t).add(this.start);
  }
  closestPointToPointParameter(t, e) {
    ar.subVectors(t, this.start), ci.subVectors(this.end, this.start);
    const i = ci.dot(ci);
    if (i === 0) return 0;
    let s = ci.dot(ar) / i;
    return e && (s = B(s, 0, 1)), s;
  }
  closestPointToPoint(t, e, i) {
    const s = this.closestPointToPointParameter(t, e);
    return this.delta(i).multiplyScalar(s).add(this.start);
  }
  distanceSqToLine3(t, e = To, i = Ao) {
    const s = 10000000000000001e-32;
    let r, n;
    const a = this.start, h = t.start, o = this.end, l = t.end;
    se.subVectors(o, a), re.subVectors(l, h), Qi.subVectors(a, h);
    const c = se.dot(se), u = re.dot(re), d = re.dot(Qi);
    if (c <= s && u <= s)
      return e.copy(a), i.copy(h), e.distanceToSquared(i);
    if (c <= s)
      r = 0, n = d / u, n = B(n, 0, 1);
    else {
      const p = se.dot(Qi);
      if (u <= s)
        n = 0, r = B(-p / c, 0, 1);
      else {
        const f = se.dot(re), m = c * u - f * f;
        m !== 0 ? r = B((f * d - p * u) / m, 0, 1) : r = 0, n = (f * r + d) / u, n < 0 ? (n = 0, r = B(-p / c, 0, 1)) : n > 1 && (n = 1, r = B((f - p) / c, 0, 1));
      }
    }
    return e.copy(a).addScaledVector(se, r), i.copy(h).addScaledVector(re, n), e.distanceToSquared(i);
  }
  applyMatrix4(t) {
    return this.start.applyMatrix4(t), this.end.applyMatrix4(t), this;
  }
  equals(t) {
    return t.start.equals(this.start) && t.end.equals(this.end);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, wt = /* @__PURE__ */ zo();
function zo() {
  const t = /* @__PURE__ */ new ArrayBuffer(4), e = new Float32Array(t), i = new Uint32Array(t), s = /* @__PURE__ */ new Uint32Array(512), r = /* @__PURE__ */ new Uint32Array(512);
  for (let o = 0; o < 256; ++o) {
    const l = o - 127;
    l < -27 ? (s[o] = 0, s[o | 256] = 32768, r[o] = 24, r[o | 256] = 24) : l < -14 ? (s[o] = 1024 >> -l - 14, s[o | 256] = 1024 >> -l - 14 | 32768, r[o] = -l - 1, r[o | 256] = -l - 1) : l <= 15 ? (s[o] = l + 15 << 10, s[o | 256] = l + 15 << 10 | 32768, r[o] = 13, r[o | 256] = 13) : l < 128 ? (s[o] = 31744, s[o | 256] = 64512, r[o] = 24, r[o | 256] = 24) : (s[o] = 31744, s[o | 256] = 64512, r[o] = 13, r[o | 256] = 13);
  }
  const n = /* @__PURE__ */ new Uint32Array(2048), a = /* @__PURE__ */ new Uint32Array(64), h = /* @__PURE__ */ new Uint32Array(64);
  for (let o = 1; o < 1024; ++o) {
    let l = o << 13, c = 0;
    for (; (l & 8388608) === 0; )
      l <<= 1, c -= 8388608;
    l &= -8388609, c += 947912704, n[o] = l | c;
  }
  for (let o = 1024; o < 2048; ++o) n[o] = 939524096 + (o - 1024 << 13);
  for (let o = 1; o < 31; ++o) a[o] = o << 23;
  a[31] = 1199570944, a[32] = 2147483648;
  for (let o = 33; o < 63; ++o) a[o] = 2147483648 + (o - 32 << 23);
  a[63] = 3347054592;
  for (let o = 1; o < 64; ++o) o !== 32 && (h[o] = 1024);
  return {
    floatView: e,
    uint32View: i,
    baseTable: s,
    shiftTable: r,
    mantissaTable: n,
    exponentTable: a,
    offsetTable: h
  };
}
function Co(t) {
  Math.abs(t) > 65504 && D("DataUtils.toHalfFloat(): Value out of range."), t = B(t, -65504, 65504), wt.floatView[0] = t;
  const e = wt.uint32View[0], i = e >> 23 & 511;
  return wt.baseTable[i] + ((e & 8388607) >> wt.shiftTable[i]);
}
function Io(t) {
  const e = t >> 10;
  return wt.uint32View[0] = wt.mantissaTable[wt.offsetTable[e] + (t & 1023)] + wt.exponentTable[e], wt.floatView[0];
}
var _h = class {
  static toHalfFloat(t) {
    return Co(t);
  }
  static fromHalfFloat(t) {
    return Io(t);
  }
};
function wh(t, e, i, s) {
  const r = Bo(s);
  switch (i) {
    case Qr:
      return t * e;
    case xr:
      return t * e / r.components * r.byteLength;
    case vr:
      return t * e / r.components * r.byteLength;
    case jr:
      return t * e * 2 / r.components * r.byteLength;
    case tn:
      return t * e * 2 / r.components * r.byteLength;
    case Kr:
      return t * e * 3 / r.components * r.byteLength;
    case pi:
      return t * e * 4 / r.components * r.byteLength;
    case en:
      return t * e * 4 / r.components * r.byteLength;
    case sn:
    case rn:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case nn:
    case an:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case hn:
    case cn:
      return Math.max(t, 16) * Math.max(e, 8) / 4;
    case on:
    case ln:
      return Math.max(t, 8) * Math.max(e, 8) / 2;
    case un:
    case dn:
    case fn:
    case mn:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case pn:
    case yn:
    case gn:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case xn:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case vn:
      return Math.floor((t + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case bn:
      return Math.floor((t + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Mn:
      return Math.floor((t + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case _n:
      return Math.floor((t + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case wn:
      return Math.floor((t + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Sn:
      return Math.floor((t + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case Tn:
      return Math.floor((t + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case An:
      return Math.floor((t + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case zn:
      return Math.floor((t + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case Cn:
      return Math.floor((t + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case In:
      return Math.floor((t + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Bn:
      return Math.floor((t + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Rn:
      return Math.floor((t + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case kn:
    case En:
    case Pn:
      return Math.ceil(t / 4) * Math.ceil(e / 4) * 16;
    case Vn:
    case Fn:
      return Math.ceil(t / 4) * Math.ceil(e / 4) * 8;
    case Dn:
    case On:
      return Math.ceil(t / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${i} format.`);
}
function Bo(t) {
  switch (t) {
    case yr:
    case Wr:
      return {
        byteLength: 1,
        components: 1
      };
    case qr:
    case Gr:
    case Jr:
      return {
        byteLength: 2,
        components: 1
      };
    case Xr:
    case Yr:
      return {
        byteLength: 2,
        components: 4
      };
    case gi:
    case Hr:
    case ze:
      return {
        byteLength: 4,
        components: 1
      };
    case Zr:
    case $r:
      return {
        byteLength: 4,
        components: 3
      };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "188" } }));
typeof window < "u" && (window.__THREE__ ? D("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "188");
export {
  N as $,
  tn as $t,
  th as A,
  y as An,
  vn as At,
  gh as B,
  wh as Bn,
  ln as Bt,
  _h as C,
  Po as Cn,
  In as Ct,
  Fo as D,
  Yr as Dn,
  Bn as Dt,
  Ga as E,
  Xr as En,
  Cn as Et,
  Do as F,
  hs as Fn,
  Sn as Ft,
  Mh as G,
  D as Gn,
  En as Gt,
  Hr as H,
  No as Hn,
  nn as Ht,
  Ve as I,
  Oo as In,
  Tn as It,
  Eo as J,
  dn as Jt,
  Ki as K,
  Ut as Kn,
  Pn as Kt,
  Jr as L,
  mi as Ln,
  kn as Lt,
  ze as M,
  Ce as Mn,
  Mn as Mt,
  ts as N,
  Go as Nn,
  _n as Nt,
  ce as O,
  qr as On,
  Rn as Ot,
  ka as P,
  Jo as Pn,
  wn as Pt,
  zt as Q,
  jr as Qt,
  ah as R,
  V as Rn,
  pn as Rt,
  di as S,
  $r as Sn,
  en as St,
  Vo as T,
  gi as Tn,
  zn as Tt,
  oh as U,
  Za as Un,
  an as Ut,
  Yo as V,
  lh as Vn,
  rn as Vt,
  Tr as W,
  Uo as Wn,
  Kr as Wt,
  vs as X,
  on as Xt,
  xs as Y,
  hn as Yt,
  Wo as Z,
  sn as Zt,
  Qo as _,
  mh as _n,
  yi as _t,
  Tt as a,
  Lo as an,
  ps as at,
  Ho as b,
  ch as bn,
  yn as bt,
  Ur as c,
  Fn as cn,
  Ro as ct,
  rh as d,
  Un as dn,
  Nt as dt,
  uh as en,
  xi as et,
  oe as f,
  Xo as fn,
  Ot as ft,
  jo as g,
  et as gn,
  fn as gt,
  xh as h,
  pt as hn,
  Lt as ht,
  eh as i,
  ds as in,
  dh as it,
  L as j,
  At as jn,
  bn as jt,
  ue as k,
  P as kn,
  xn as kt,
  Ko as l,
  gn as ln,
  kt as lt,
  K as m,
  Gr as mn,
  $o as mt,
  vh as n,
  xr as nn,
  ph as nt,
  ot as o,
  mn as on,
  ft as ot,
  mt as p,
  ja as pn,
  hh as pt,
  Lr as q,
  un as qt,
  Zo as r,
  vr as rn,
  fh as rt,
  Wr as s,
  On as sn,
  ko as st,
  Qr as t,
  bh as tn,
  Ca as tt,
  ih as u,
  dt as un,
  yh as ut,
  nh as v,
  Ma as vn,
  Dn as vt,
  gr as w,
  Zr as wn,
  An as wt,
  qo as x,
  yr as xn,
  pi as xt,
  sh as y,
  _a as yn,
  Vn as yt,
  Ws as z,
  na as zn,
  cn as zt
};
