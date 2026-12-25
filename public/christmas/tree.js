import { $ as Kn, $t as Gr, A as tr, An as we, Bn as di, Cn as ei, Dn as Hr, E as at, En as Vr, F as zr, Fn as Wt, G as ir, Gn as Je, Hn as hi, I as rr, In as kr, J as Wr, K as Bn, Kn as ar, L as Gn, Ln as Xr, M as or, Mn as pi, N as sr, Nn as Ln, O as qr, On as Yr, P as Kr, Pn as Nt, Q as We, Qt as Xt, R as Zr, Rn as fn, S as $r, St as Qr, T as At, Tn as Rt, Un as bn, V as mi, Vn as lr, W as jr, Wn as Jr, X as cr, Y as ea, Z as Qn, _ as fr, _n as na, _t as ta, a as rt, an as ia, at as ra, b as aa, bn as oa, c as sa, ct as vi, dn as qt, dt as Et, en as la, et as yn, f as Yt, fn as ni, ft as ur, g as dr, gn as ca, h as Pt, ht as fa, i as ct, in as ua, it as _i, j as gi, jn as Cn, k as da, kn as hn, l as ha, lt as Tt, m as dn, n as pa, nt as ma, o as ot, ot as qn, p as an, pn as kn, pt as Lt, q as ti, r as va, rn as _a, rt as ga, st as Sa, tn as hr, tt as pr, un as st, ut as Ma, vn as Ea, w as Kt, x as mr, xn as Yn, xt as Si, y as Ta, yn as xa, zn as Zt } from "./js/three.core-Cu-uvPdq.js";
import { a as Mi, n as Aa, o as Ra, t as wt } from "./js/lightfield-Ci2WEv4r.js";
import { a as Ei, i as vr, o as wa, r as ba, t as Ca } from "./js/sway-DadWnMwh.js";
var Ti = Object.defineProperty, Pa = (e, t) => {
  let n = Object.setPrototypeOf({}, null);
  for (var i in e)
    Ti(n, i, {
      get: e[i],
      enumerable: !0
    });
  return t & 1 || Ti(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
};
function _r() {
  let e = null, t = !1, n = null, i = null;
  function a(r, l) {
    i = e.requestAnimationFrame(a), n(r, l);
  }
  return {
    start: function() {
      t !== !0 && n !== null && e !== null && (i = e.requestAnimationFrame(a), t = !0);
    },
    stop: function() {
      e !== null && e.cancelAnimationFrame(i), t = !1;
    },
    setAnimationLoop: function(r) {
      n = r;
    },
    setContext: function(r) {
      e = r;
    }
  };
}
function La(e) {
  const t = /* @__PURE__ */ new WeakMap();
  function n(v, S) {
    const C = v.array, P = v.usage, M = C.byteLength, T = e.createBuffer();
    e.bindBuffer(S, T), e.bufferData(S, C, P), v.onUploadCallback();
    let R;
    if (C instanceof Float32Array) R = e.FLOAT;
    else if (typeof Float16Array < "u" && C instanceof Float16Array) R = e.HALF_FLOAT;
    else if (C instanceof Uint16Array) R = e.UNSIGNED_SHORT;
    else if (C instanceof Int16Array) R = e.SHORT;
    else if (C instanceof Uint32Array) R = e.UNSIGNED_INT;
    else if (C instanceof Int32Array) R = e.INT;
    else if (C instanceof Int8Array) R = e.BYTE;
    else if (C instanceof Uint8Array) R = e.UNSIGNED_BYTE;
    else if (C instanceof Uint8ClampedArray) R = e.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + C);
    return {
      buffer: T,
      type: R,
      bytesPerElement: C.BYTES_PER_ELEMENT,
      version: v.version,
      size: M
    };
  }
  function i(v, S, C) {
    const P = S.array, M = S.updateRanges;
    if (e.bindBuffer(C, v), M.length === 0) e.bufferSubData(C, 0, P);
    else {
      M.sort(a);
      let T = 0;
      for (let R = 1; R < M.length; R++) {
        const F = M[T], d = M[R];
        d.start <= F.start + F.count + 1 ? F.count = Math.max(F.count, d.start + d.count - F.start) : (++T, M[T] = d);
      }
      M.length = T + 1;
      for (let R = 0, F = M.length; R < F; R++) {
        const d = M[R];
        e.bufferSubData(C, d.start * P.BYTES_PER_ELEMENT, P, d.start, d.count);
      }
      S.clearUpdateRanges();
    }
    S.onUploadCallback();
  }
  function a(v, S) {
    return v.start - S.start;
  }
  function r(v) {
    return v.isInterleavedBufferAttribute && (v = v.data), t.get(v);
  }
  function l(v) {
    v.isInterleavedBufferAttribute && (v = v.data);
    const S = t.get(v);
    S && (e.deleteBuffer(S.buffer), t.delete(v));
  }
  function _(v, S) {
    if (v.isInterleavedBufferAttribute && (v = v.data), v.isGLBufferAttribute) {
      const P = t.get(v);
      (!P || P.version < v.version) && t.set(v, {
        buffer: v.buffer,
        type: v.type,
        bytesPerElement: v.elementSize,
        version: v.version
      });
      return;
    }
    const C = t.get(v);
    if (C === void 0) t.set(v, n(v, S));
    else if (C.version < v.version) {
      if (C.size !== v.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      i(C.buffer, v, S), C.version = v.version;
    }
  }
  return {
    get: r,
    remove: l,
    update: _
  };
}
var Ge = {
  alphahash_fragment: `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
  alphahash_pars_fragment: `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
  alphamap_fragment: `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
  alphamap_pars_fragment: `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  alphatest_fragment: `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
  alphatest_pars_fragment: `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
  aomap_fragment: `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,
  aomap_pars_fragment: `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
  batching_pars_vertex: `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,
  batching_vertex: `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
  begin_vertex: `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
  beginnormal_vertex: `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
  bsdfs: `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
  iridescence_fragment: `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
  bumpmap_pars_fragment: `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
  clipping_planes_fragment: `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
  clipping_planes_pars_fragment: `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
  clipping_planes_pars_vertex: `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
  clipping_planes_vertex: `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
  color_fragment: `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,
  color_pars_fragment: `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,
  color_pars_vertex: `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,
  color_vertex: `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,
  common: `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
  defaultnormal_vertex: `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,
  displacementmap_pars_vertex: `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
  displacementmap_vertex: `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
  emissivemap_fragment: `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
  emissivemap_pars_fragment: `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
  colorspace_fragment: "gl_FragColor = linearToOutputTexel( gl_FragColor );",
  colorspace_pars_fragment: `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
  envmap_fragment: `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,
  envmap_common_pars_fragment: `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,
  envmap_pars_fragment: `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
  envmap_pars_vertex: `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
  envmap_physical_pars_fragment: `#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,
  envmap_vertex: `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
  fog_vertex: `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
  fog_pars_vertex: `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
  fog_fragment: `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
  fog_pars_fragment: `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
  gradientmap_pars_fragment: `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
  lightmap_pars_fragment: `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
  lights_lambert_fragment: `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
  lights_lambert_pars_fragment: `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
  lights_pars_begin: `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,
  lights_toon_fragment: `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
  lights_toon_pars_fragment: `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
  lights_phong_fragment: `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
  lights_phong_pars_fragment: `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
  lights_physical_fragment: `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
  lights_physical_pars_fragment: `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,
  lights_fragment_begin: `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  lights_fragment_maps: `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  lights_fragment_end: `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
  lightprobes_pars_fragment: `#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,
  logdepthbuf_fragment: `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
  logdepthbuf_pars_fragment: `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  logdepthbuf_pars_vertex: `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  logdepthbuf_vertex: `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
  map_fragment: `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
  map_pars_fragment: `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
  map_particle_fragment: `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
  map_particle_pars_fragment: `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  metalnessmap_fragment: `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
  metalnessmap_pars_fragment: `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
  morphinstance_vertex: `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
  morphcolor_vertex: `#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
  morphnormal_vertex: `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  morphtarget_pars_vertex: `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
  morphtarget_vertex: `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  normal_fragment_begin: `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
  normal_fragment_maps: `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
  normal_pars_fragment: `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  normal_pars_vertex: `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  normal_vertex: `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,
  normalmap_pars_fragment: `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
  clearcoat_normal_fragment_begin: `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
  clearcoat_normal_fragment_maps: `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
  clearcoat_pars_fragment: `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
  iridescence_pars_fragment: `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
  opaque_fragment: `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
  packing: `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,
  premultiplied_alpha_fragment: `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
  project_vertex: `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
  dithering_fragment: `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
  dithering_pars_fragment: `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
  roughnessmap_fragment: `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
  roughnessmap_pars_fragment: `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
  shadowmap_pars_fragment: `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,
  shadowmap_pars_vertex: `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
  shadowmap_vertex: `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
  shadowmask_pars_fragment: `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
  skinbase_vertex: `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
  skinning_pars_vertex: `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
  skinning_vertex: `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
  skinnormal_vertex: `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
  specularmap_fragment: `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
  specularmap_pars_fragment: `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
  tonemapping_fragment: `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
  tonemapping_pars_fragment: `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
  transmission_fragment: `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
  transmission_pars_fragment: `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
  uv_pars_fragment: `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  uv_pars_vertex: `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  uv_vertex: `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
  worldpos_vertex: `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
  background_vert: `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
  background_frag: `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  backgroundCube_vert: `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  backgroundCube_frag: `uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  cube_vert: `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  cube_frag: `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  depth_vert: `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
  depth_frag: `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
  distance_vert: `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
  distance_frag: `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,
  equirect_vert: `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
  equirect_frag: `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  linedashed_vert: `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  linedashed_frag: `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  meshbasic_vert: `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
  meshbasic_frag: `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  meshlambert_vert: `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  meshlambert_frag: `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  meshmatcap_vert: `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
  meshmatcap_frag: `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  meshnormal_vert: `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
  meshnormal_frag: `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
  meshphong_vert: `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  meshphong_frag: `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  meshphysical_vert: `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
  meshphysical_frag: `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  meshtoon_vert: `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  meshtoon_frag: `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  points_vert: `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
  points_frag: `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  shadow_vert: `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  shadow_frag: `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  sprite_vert: `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  sprite_frag: `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`
}, ii = class extends Ln {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = !0;
    const n = {
      width: e,
      height: e,
      depth: 1
    }, i = [
      n,
      n,
      n,
      n,
      n,
      n
    ];
    this.texture = new fr(i), this._setTextureOptions(t), this.texture.isRenderTargetTexture = !0;
  }
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const n = {
      uniforms: { tEquirect: { value: null } },
      vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
      fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
    }, i = new ct(5, 5, 5), a = new kn({
      name: "CubemapFromEquirect",
      uniforms: Wt(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    a.uniforms.tEquirect.value = t;
    const r = new yn(i, a), l = t.minFilter;
    return t.minFilter === 1008 && (t.minFilter = Bn), new Pt(1, 10, this).update(e, r), t.minFilter = l, r.geometry.dispose(), r.material.dispose(), this;
  }
  clear(e, t = !0, n = !0, i = !0) {
    const a = e.getRenderTarget();
    for (let r = 0; r < 6; r++)
      e.setRenderTarget(this, r), e.clear(t, n, i);
    e.setRenderTarget(a);
  }
}, gr = class {
  constructor(e, t) {
    this._renderer = e, this._name = t, this._cubeCamera = new Pt(1, 10, null), this._boxMesh = new yn(new ct(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null;
  }
  fromTexture(e, t) {
    let n;
    return e.mapping === 301 || e.mapping === 302 ? (this._cubemapMaterial === null && (this._cubemapMaterial = Ai(this._name)), n = this._cubemapMaterial, n.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = xi(this._name)), n = this._equirectMaterial), n.uniforms.envMap.value = e, this.render(t, 0, n), t;
  }
  render(e, t, n) {
    const i = this._boxMesh, a = this._cubeCamera;
    i.material = n, a.renderTarget = e, a.activeMipmapLevel = t;
    const r = e.width >> t;
    e.viewport.set(0, 0, r, r), a.update(this._renderer, i), e.viewport.set(0, 0, e.width, e.height);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Ai(this._name), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = xi(this._name), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._boxMesh.geometry.dispose();
  }
  _compileMaterial(e) {
    this._boxMesh.material = e, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
  }
};
function bt(e, t, n) {
  return new ii(e, {
    minFilter: ti,
    generateMipmaps: t,
    type: Gn,
    colorSpace: ea,
    depthBuffer: n
  });
}
function jn(e, t, n) {
  return new kn({
    name: e,
    uniforms: t,
    vertexShader: Ge.cube_vert,
    fragmentShader: n,
    side: 1,
    blending: 0,
    depthTest: !1,
    depthWrite: !1
  });
}
function xi(e) {
  return jn(e + "EquirectangularToCubemap", { envMap: { value: null } }, `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`);
}
function Ai(e) {
  return jn(e + "CubemapToCubemap", {
    envMap: { value: null },
    flipEnvMap: { value: -1 }
  }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`);
}
var ya = 256, Ri = 256, Da = 512, Ua = class {
  constructor(e) {
    this._cubeMapGenerator = new gr(e, "BackgroundBlur"), this._sourceTarget = null, this._blurMaterial = null;
  }
  fromTexture(e, t, n = null) {
    const i = t * 9 - 1, a = (i < 0 ? Math.max(i + 1, 0) : Math.pow(2, i)) / 64, r = Math.min(Math.max(Zt(6 / a), 16), ya), l = Math.min(2 * r, Ri), _ = 2 / l, v = 2 / r, S = Math.max(Math.sqrt(Math.max(a * a - v * v / 3 - _ * _ / 6, 0)), 0.25 * v);
    n !== null && n.width !== r && (n.dispose(), n = null), n === null && (n = bt(r, !1, !1), n.texture.minFilter = Bn);
    const C = this._getSourceTarget(e);
    this._blurMaterial === null && (this._blurMaterial = Na());
    const P = this._blurMaterial.uniforms;
    return P.envMap.value = C.texture, P.falloff.value = -0.5 / (S * S), P.level.value = Math.log2(C.width / l), P.sourceSize.value = l, P.radius.value = r > 16 ? Math.ceil(4 * S / _) : 0, this._cubeMapGenerator.render(n, 0, this._blurMaterial), n;
  }
  dispose() {
    this._sourceTarget !== null && this._sourceTarget.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._cubeMapGenerator.dispose();
  }
  _getSourceTarget(e) {
    const t = e.image, n = e.mapping === 301 || e.mapping === 302 ? t[0].width || t[0].image.width : t.width / 8, i = Math.min(Math.max(Zt(n), Ri), Da);
    return this._sourceTarget !== null && this._sourceTarget.width !== i && (this._sourceTarget.dispose(), this._sourceTarget = null), this._sourceTarget === null && (this._sourceTarget = bt(i, !0, !1)), this._cubeMapGenerator.fromTexture(e, this._sourceTarget), this._sourceTarget;
  }
};
function Na() {
  return jn("BackgroundBlur", {
    envMap: { value: null },
    falloff: { value: 0 },
    level: { value: 0 },
    sourceSize: { value: 0 },
    radius: { value: 0 }
  }, `

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`);
}
var Ae = {
  common: {
    diffuse: { value: /* @__PURE__ */ new an(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new We() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new We() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new We() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new We() },
    reflectivity: { value: 1 },
    ior: { value: 1.5 },
    refractionRatio: { value: 0.98 },
    dfgLUT: { value: null }
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new We() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new We() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new We() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new We() },
    normalScale: { value: /* @__PURE__ */ new hn(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new We() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new We() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new We() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new We() }
  },
  gradientmap: { gradientMap: { value: null } },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new an(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    sunLights: {
      value: [],
      properties: {
        direction: {},
        color: {}
      }
    },
    sunLightShadows: {
      value: [],
      properties: {
        shadowIntensity: 1,
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {}
      }
    },
    sunShadowMatrix: { value: [] },
    sunShadowCascade: { value: [] },
    directionalLights: {
      value: [],
      properties: {
        direction: {},
        color: {}
      }
    },
    directionalLightShadows: {
      value: [],
      properties: {
        shadowIntensity: 1,
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {}
      }
    },
    directionalShadowMatrix: { value: [] },
    spotLights: {
      value: [],
      properties: {
        color: {},
        position: {},
        direction: {},
        distance: {},
        coneCos: {},
        penumbraCos: {},
        decay: {}
      }
    },
    spotLightShadows: {
      value: [],
      properties: {
        shadowIntensity: 1,
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {}
      }
    },
    spotLightMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: {
      value: [],
      properties: {
        color: {},
        position: {},
        decay: {},
        distance: {}
      }
    },
    pointLightShadows: {
      value: [],
      properties: {
        shadowIntensity: 1,
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {},
        shadowCameraNear: {},
        shadowCameraFar: {}
      }
    },
    pointShadowMatrix: { value: [] },
    hemisphereLights: {
      value: [],
      properties: {
        direction: {},
        skyColor: {},
        groundColor: {}
      }
    },
    rectAreaLights: {
      value: [],
      properties: {
        color: {},
        position: {},
        width: {},
        height: {}
      }
    },
    ltc_1: { value: null },
    ltc_2: { value: null },
    probesSH: { value: [] },
    probesMin: { value: [] },
    probesMax: { value: [] },
    probesResolution: { value: [] },
    probesIntensity: { value: [] }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new an(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new We() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new We() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new an(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new hn(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new We() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new We() },
    alphaTest: { value: 0 }
  }
}, Fn = {
  basic: {
    uniforms: /* @__PURE__ */ bn([
      Ae.common,
      Ae.specularmap,
      Ae.envmap,
      Ae.aomap,
      Ae.lightmap,
      Ae.fog
    ]),
    vertexShader: Ge.meshbasic_vert,
    fragmentShader: Ge.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ bn([
      Ae.common,
      Ae.specularmap,
      Ae.envmap,
      Ae.aomap,
      Ae.lightmap,
      Ae.emissivemap,
      Ae.bumpmap,
      Ae.normalmap,
      Ae.displacementmap,
      Ae.fog,
      Ae.lights,
      {
        emissive: { value: /* @__PURE__ */ new an(0) },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Ge.meshlambert_vert,
    fragmentShader: Ge.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ bn([
      Ae.common,
      Ae.specularmap,
      Ae.envmap,
      Ae.aomap,
      Ae.lightmap,
      Ae.emissivemap,
      Ae.bumpmap,
      Ae.normalmap,
      Ae.displacementmap,
      Ae.fog,
      Ae.lights,
      {
        emissive: { value: /* @__PURE__ */ new an(0) },
        specular: { value: /* @__PURE__ */ new an(1118481) },
        shininess: { value: 30 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Ge.meshphong_vert,
    fragmentShader: Ge.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ bn([
      Ae.common,
      Ae.envmap,
      Ae.aomap,
      Ae.lightmap,
      Ae.emissivemap,
      Ae.bumpmap,
      Ae.normalmap,
      Ae.displacementmap,
      Ae.roughnessmap,
      Ae.metalnessmap,
      Ae.fog,
      Ae.lights,
      {
        emissive: { value: /* @__PURE__ */ new an(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Ge.meshphysical_vert,
    fragmentShader: Ge.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ bn([
      Ae.common,
      Ae.aomap,
      Ae.lightmap,
      Ae.emissivemap,
      Ae.bumpmap,
      Ae.normalmap,
      Ae.displacementmap,
      Ae.gradientmap,
      Ae.fog,
      Ae.lights,
      { emissive: { value: /* @__PURE__ */ new an(0) } }
    ]),
    vertexShader: Ge.meshtoon_vert,
    fragmentShader: Ge.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ bn([
      Ae.common,
      Ae.bumpmap,
      Ae.normalmap,
      Ae.displacementmap,
      Ae.fog,
      { matcap: { value: null } }
    ]),
    vertexShader: Ge.meshmatcap_vert,
    fragmentShader: Ge.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ bn([Ae.points, Ae.fog]),
    vertexShader: Ge.points_vert,
    fragmentShader: Ge.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ bn([
      Ae.common,
      Ae.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Ge.linedashed_vert,
    fragmentShader: Ge.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ bn([Ae.common, Ae.displacementmap]),
    vertexShader: Ge.depth_vert,
    fragmentShader: Ge.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ bn([
      Ae.common,
      Ae.bumpmap,
      Ae.normalmap,
      Ae.displacementmap,
      { opacity: { value: 1 } }
    ]),
    vertexShader: Ge.meshnormal_vert,
    fragmentShader: Ge.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ bn([Ae.sprite, Ae.fog]),
    vertexShader: Ge.sprite_vert,
    fragmentShader: Ge.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new We() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Ge.background_vert,
    fragmentShader: Ge.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new We() }
    },
    vertexShader: Ge.backgroundCube_vert,
    fragmentShader: Ge.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Ge.cube_vert,
    fragmentShader: Ge.cube_frag
  },
  equirect: {
    uniforms: { tEquirect: { value: null } },
    vertexShader: Ge.equirect_vert,
    fragmentShader: Ge.equirect_frag
  },
  distance: {
    uniforms: /* @__PURE__ */ bn([
      Ae.common,
      Ae.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new we() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Ge.distance_vert,
    fragmentShader: Ge.distance_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ bn([
      Ae.lights,
      Ae.fog,
      {
        color: { value: /* @__PURE__ */ new an(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Ge.shadow_vert,
    fragmentShader: Ge.shadow_frag
  }
};
Fn.physical = {
  uniforms: /* @__PURE__ */ bn([Fn.standard.uniforms, {
    clearcoat: { value: 0 },
    clearcoatMap: { value: null },
    clearcoatMapTransform: { value: /* @__PURE__ */ new We() },
    clearcoatNormalMap: { value: null },
    clearcoatNormalMapTransform: { value: /* @__PURE__ */ new We() },
    clearcoatNormalScale: { value: /* @__PURE__ */ new hn(1, 1) },
    clearcoatRoughness: { value: 0 },
    clearcoatRoughnessMap: { value: null },
    clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new We() },
    diffuseRoughness: { value: 0 },
    diffuseRoughnessMap: { value: null },
    diffuseRoughnessMapTransform: { value: /* @__PURE__ */ new We() },
    dispersion: { value: 0 },
    retroreflectivity: { value: 0 },
    iridescence: { value: 0 },
    iridescenceMap: { value: null },
    iridescenceMapTransform: { value: /* @__PURE__ */ new We() },
    iridescenceIOR: { value: 1.3 },
    iridescenceThicknessMinimum: { value: 100 },
    iridescenceThicknessMaximum: { value: 400 },
    iridescenceThicknessMap: { value: null },
    iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new We() },
    sheen: { value: 0 },
    sheenColor: { value: /* @__PURE__ */ new an(0) },
    sheenColorMap: { value: null },
    sheenColorMapTransform: { value: /* @__PURE__ */ new We() },
    sheenRoughness: { value: 1 },
    sheenRoughnessMap: { value: null },
    sheenRoughnessMapTransform: { value: /* @__PURE__ */ new We() },
    transmission: { value: 0 },
    transmissionMap: { value: null },
    transmissionMapTransform: { value: /* @__PURE__ */ new We() },
    transmissionSamplerSize: { value: /* @__PURE__ */ new hn() },
    transmissionSamplerMap: { value: null },
    thickness: { value: 0 },
    thicknessMap: { value: null },
    thicknessMapTransform: { value: /* @__PURE__ */ new We() },
    attenuationDistance: { value: 0 },
    attenuationColor: { value: /* @__PURE__ */ new an(0) },
    specularColor: { value: /* @__PURE__ */ new an(1, 1, 1) },
    specularColorMap: { value: null },
    specularColorMapTransform: { value: /* @__PURE__ */ new We() },
    specularIntensity: { value: 1 },
    specularIntensityMap: { value: null },
    specularIntensityMapTransform: { value: /* @__PURE__ */ new We() },
    anisotropyVector: { value: /* @__PURE__ */ new hn() },
    anisotropyMap: { value: null },
    anisotropyMapTransform: { value: /* @__PURE__ */ new We() }
  }]),
  vertexShader: Ge.meshphysical_vert,
  fragmentShader: Ge.meshphysical_frag
};
var mt = {
  r: 0,
  b: 0,
  g: 0
}, Ia = /* @__PURE__ */ new Kn(), Sr = /* @__PURE__ */ new We();
Sr.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Oa(e, t, n, i, a, r) {
  const l = new an(0);
  let _ = a === !0 ? 0 : 1, v, S, C = null, P = 0, M = null, T = /* @__PURE__ */ new WeakMap(), R = null;
  function F(y) {
    let x = y.isScene === !0 ? y.background : null;
    if (x && x.isTexture) {
      const s = x.mapping;
      (s === 301 || s === 302 || s === 303 || s === 304) && y.backgroundBlurriness > 0 && x.isPMREMTexture === !1 ? x = d(y) : x = t.get(x);
    }
    return x;
  }
  function d(y) {
    const x = y.background;
    let s = T.get(y);
    s === void 0 && (s = {
      texture: null,
      version: 0,
      blurriness: 0,
      renderTarget: null,
      onTextureDispose: function() {
        s.texture.removeEventListener("dispose", s.onTextureDispose), s.texture = null, s.renderTarget.dispose(), s.renderTarget = null;
      }
    }, T.set(y, s));
    const g = y.backgroundBlurriness;
    if (s.texture !== x || s.version !== x.pmremVersion || s.blurriness !== g) {
      const V = x.image;
      if (!(V && (x.isCubeTexture === !0 ? V.length === 6 && V.includes(void 0) === !1 : V.height > 0))) return null;
      R === null && (R = new Ua(e)), s.renderTarget = R.fromTexture(x, g, s.renderTarget), s.texture !== x && (s.texture !== null && s.texture.removeEventListener("dispose", s.onTextureDispose), x.addEventListener("dispose", s.onTextureDispose), s.texture = x), s.version = x.pmremVersion, s.blurriness = g;
    }
    return s.renderTarget.texture;
  }
  function u(y) {
    let x = !1;
    const s = F(y);
    s === null ? B(l, _) : s && s.isColor && (B(s, 1), x = !0);
    const g = e.xr.getEnvironmentBlendMode();
    g === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, r) : g === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, r), (e.autoClear || x) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil));
  }
  function A(y, x) {
    const s = F(x);
    s && s.isCubeTexture ? (S === void 0 && (S = new yn(new ct(1, 1, 1), new kn({
      name: "BackgroundCubeMaterial",
      uniforms: Wt(Fn.backgroundCube.uniforms),
      vertexShader: Fn.backgroundCube.vertexShader,
      fragmentShader: Fn.backgroundCube.fragmentShader,
      side: 1,
      depthTest: !1,
      depthWrite: !1,
      fog: !1,
      allowOverride: !1
    })), S.geometry.deleteAttribute("normal"), S.geometry.deleteAttribute("uv"), S.onBeforeRender = function(g, V, j) {
      this.matrixWorld.copyPosition(j.matrixWorld);
    }, Object.defineProperty(S.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), i.update(S)), S.material.uniforms.envMap.value = s, S.material.uniforms.backgroundBlurriness.value = x.backgroundBlurriness, S.material.uniforms.backgroundIntensity.value = x.backgroundIntensity, S.material.uniforms.backgroundRotation.value.setFromMatrix4(Ia.makeRotationFromEuler(x.backgroundRotation)).transpose(), s.isRenderTargetTexture === !1 && S.material.uniforms.backgroundRotation.value.premultiply(Sr), S.material.toneMapped = dn.getTransfer(s.colorSpace) !== qt, (C !== s || P !== s.version || M !== e.toneMapping) && (S.material.needsUpdate = !0, C = s, P = s.version, M = e.toneMapping), S.layers.enableAll(), y.unshift(S, S.geometry, S.material, 0, 0, null)) : s && s.isTexture && (v === void 0 && (v = new yn(new Lt(2, 2), new kn({
      name: "BackgroundMaterial",
      uniforms: Wt(Fn.background.uniforms),
      vertexShader: Fn.background.vertexShader,
      fragmentShader: Fn.background.fragmentShader,
      side: 0,
      depthTest: !1,
      depthWrite: !1,
      fog: !1,
      allowOverride: !1
    })), v.geometry.deleteAttribute("normal"), Object.defineProperty(v.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), i.update(v)), v.material.uniforms.t2D.value = s, v.material.uniforms.backgroundIntensity.value = x.backgroundIntensity, v.material.toneMapped = dn.getTransfer(s.colorSpace) !== qt, s.matrixAutoUpdate === !0 && s.updateMatrix(), v.material.uniforms.uvTransform.value.copy(s.matrix), (C !== s || P !== s.version || M !== e.toneMapping) && (v.material.needsUpdate = !0, C = s, P = s.version, M = e.toneMapping), v.layers.enableAll(), y.unshift(v, v.geometry, v.material, 0, 0, null));
  }
  function B(y, x) {
    y.getRGB(mt, lr(e)), n.buffers.color.setClear(mt.r, mt.g, mt.b, x, r);
  }
  function E() {
    S !== void 0 && (S.geometry.dispose(), S.material.dispose(), S = void 0), v !== void 0 && (v.geometry.dispose(), v.material.dispose(), v = void 0), T = /* @__PURE__ */ new WeakMap(), R !== null && (R.dispose(), R = null);
  }
  return {
    getClearColor: function() {
      return l;
    },
    setClearColor: function(y, x = 1) {
      l.set(y), _ = x, B(l, _);
    },
    getClearAlpha: function() {
      return _;
    },
    setClearAlpha: function(y) {
      _ = y, B(l, _);
    },
    render: u,
    addToRenderList: A,
    dispose: E
  };
}
function Fa(e, t) {
  const n = e.getParameter(e.MAX_VERTEX_ATTRIBS), i = {}, a = M(null);
  let r = a, l = !1;
  function _(q, ie, G, Q, te) {
    let ee = !1;
    const U = P(q, Q, G, ie);
    r !== U && (r = U, S(r.object)), ee = T(q, Q, G, te), ee && R(q, Q, G, te), te !== null && t.update(te, e.ELEMENT_ARRAY_BUFFER), (ee || l) && (l = !1, E(q, ie, G, Q), te !== null && e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, t.get(te).buffer));
  }
  function v() {
    return e.createVertexArray();
  }
  function S(q) {
    return e.bindVertexArray(q);
  }
  function C(q) {
    return e.deleteVertexArray(q);
  }
  function P(q, ie, G, Q) {
    const te = Q.wireframe === !0;
    let ee = i[ie.id];
    ee === void 0 && (ee = {}, i[ie.id] = ee);
    const U = q.isInstancedMesh === !0 ? q.id : 0;
    let fe = ee[U];
    fe === void 0 && (fe = {}, ee[U] = fe);
    let $ = fe[G.id];
    $ === void 0 && ($ = {}, fe[G.id] = $);
    let re = $[te];
    return re === void 0 && (re = M(v()), $[te] = re), re;
  }
  function M(q) {
    const ie = [], G = [], Q = [];
    for (let te = 0; te < n; te++)
      ie[te] = 0, G[te] = 0, Q[te] = 0;
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: ie,
      enabledAttributes: G,
      attributeDivisors: Q,
      object: q,
      attributes: {},
      index: null
    };
  }
  function T(q, ie, G, Q) {
    const te = r.attributes, ee = ie.attributes;
    let U = 0;
    const fe = G.getAttributes();
    for (const $ in fe) if (fe[$].location >= 0) {
      const re = te[$];
      let Ce = ee[$];
      if (Ce === void 0 && ($ === "instanceMatrix" && q.instanceMatrix && (Ce = q.instanceMatrix), $ === "instanceColor" && q.instanceColor && (Ce = q.instanceColor)), re === void 0 || re.attribute !== Ce || Ce && re.data !== Ce.data) return !0;
      U++;
    }
    return r.attributesNum !== U || r.index !== Q;
  }
  function R(q, ie, G, Q) {
    const te = {}, ee = ie.attributes;
    let U = 0;
    const fe = G.getAttributes();
    for (const $ in fe) if (fe[$].location >= 0) {
      let re = ee[$];
      re === void 0 && ($ === "instanceMatrix" && q.instanceMatrix && (re = q.instanceMatrix), $ === "instanceColor" && q.instanceColor && (re = q.instanceColor));
      const Ce = {};
      Ce.attribute = re, re && re.data && (Ce.data = re.data), te[$] = Ce, U++;
    }
    r.attributes = te, r.attributesNum = U, r.index = Q;
  }
  function F() {
    const q = r.newAttributes;
    for (let ie = 0, G = q.length; ie < G; ie++) q[ie] = 0;
  }
  function d(q) {
    u(q, 0);
  }
  function u(q, ie) {
    const G = r.newAttributes, Q = r.enabledAttributes, te = r.attributeDivisors;
    G[q] = 1, Q[q] === 0 && (e.enableVertexAttribArray(q), Q[q] = 1), te[q] !== ie && (e.vertexAttribDivisor(q, ie), te[q] = ie);
  }
  function A() {
    const q = r.newAttributes, ie = r.enabledAttributes;
    for (let G = 0, Q = ie.length; G < Q; G++) ie[G] !== q[G] && (e.disableVertexAttribArray(G), ie[G] = 0);
  }
  function B(q, ie, G, Q, te, ee, U) {
    U === !0 ? e.vertexAttribIPointer(q, ie, G, te, ee) : e.vertexAttribPointer(q, ie, G, Q, te, ee);
  }
  function E(q, ie, G, Q) {
    F();
    const te = Q.attributes, ee = G.getAttributes(), U = ie.defaultAttributeValues;
    for (const fe in ee) {
      const $ = ee[fe];
      if ($.location >= 0) {
        let re = te[fe];
        if (re === void 0 && (fe === "instanceMatrix" && q.instanceMatrix && (re = q.instanceMatrix), fe === "instanceColor" && q.instanceColor && (re = q.instanceColor)), re !== void 0) {
          const Ce = re.normalized, Ue = re.itemSize, le = t.get(re);
          if (le === void 0) continue;
          const pe = le.buffer, Te = le.type, De = le.bytesPerElement, Ne = Te === e.INT || Te === e.UNSIGNED_INT || re.gpuType === 1013;
          if (re.isInterleavedBufferAttribute) {
            const Me = re.data, He = Me.isInterleavedBuffer === !0 ? Me.stride : Me.itemSize, ze = re.offset;
            if (Me.isInstancedInterleavedBuffer || Me.isInstancedBufferAttribute) {
              for (let Se = 0; Se < $.locationSize; Se++) u($.location + Se, Me.meshPerAttribute);
              q.isInstancedMesh !== !0 && Q._maxInstanceCount === void 0 && (Q._maxInstanceCount = Me.meshPerAttribute * Me.count);
            } else for (let Se = 0; Se < $.locationSize; Se++) d($.location + Se);
            e.bindBuffer(e.ARRAY_BUFFER, pe);
            for (let Se = 0; Se < $.locationSize; Se++) B($.location + Se, Ue / $.locationSize, Te, Ce, He * De, (ze + Ue / $.locationSize * Se) * De, Ne);
          } else {
            if (re.isInstancedBufferAttribute) {
              for (let Me = 0; Me < $.locationSize; Me++) u($.location + Me, re.meshPerAttribute);
              q.isInstancedMesh !== !0 && Q._maxInstanceCount === void 0 && (Q._maxInstanceCount = re.meshPerAttribute * re.count);
            } else for (let Me = 0; Me < $.locationSize; Me++) d($.location + Me);
            e.bindBuffer(e.ARRAY_BUFFER, pe);
            for (let Me = 0; Me < $.locationSize; Me++) B($.location + Me, Ue / $.locationSize, Te, Ce, Ue * De, Ue / $.locationSize * Me * De, Ne);
          }
        } else if (U !== void 0) {
          const Ce = U[fe];
          if (Ce !== void 0) switch (Ce.length) {
            case 2:
              e.vertexAttrib2fv($.location, Ce);
              break;
            case 3:
              e.vertexAttrib3fv($.location, Ce);
              break;
            case 4:
              e.vertexAttrib4fv($.location, Ce);
              break;
            default:
              e.vertexAttrib1fv($.location, Ce);
          }
        }
      }
    }
    A();
  }
  function y() {
    V();
    for (const q in i) {
      const ie = i[q];
      for (const G in ie) {
        const Q = ie[G];
        for (const te in Q) {
          const ee = Q[te];
          for (const U in ee)
            C(ee[U].object), delete ee[U];
          delete Q[te];
        }
      }
      delete i[q];
    }
  }
  function x(q) {
    if (i[q.id] === void 0) return;
    const ie = i[q.id];
    for (const G in ie) {
      const Q = ie[G];
      for (const te in Q) {
        const ee = Q[te];
        for (const U in ee)
          C(ee[U].object), delete ee[U];
        delete Q[te];
      }
    }
    delete i[q.id];
  }
  function s(q) {
    for (const ie in i) {
      const G = i[ie];
      for (const Q in G) {
        const te = G[Q];
        if (te[q.id] === void 0) continue;
        const ee = te[q.id];
        for (const U in ee)
          C(ee[U].object), delete ee[U];
        delete te[q.id];
      }
    }
  }
  function g(q) {
    for (const ie in i) {
      const G = i[ie], Q = q.isInstancedMesh === !0 ? q.id : 0, te = G[Q];
      if (te !== void 0) {
        for (const ee in te) {
          const U = te[ee];
          for (const fe in U)
            C(U[fe].object), delete U[fe];
          delete te[ee];
        }
        delete G[Q], Object.keys(G).length === 0 && delete i[ie];
      }
    }
  }
  function V() {
    j(), l = !0, r !== a && (r = a, S(r.object));
  }
  function j() {
    a.geometry = null, a.program = null, a.wireframe = !1;
  }
  return {
    setup: _,
    reset: V,
    resetDefaultState: j,
    dispose: y,
    releaseStatesOfGeometry: x,
    releaseStatesOfObject: g,
    releaseStatesOfProgram: s,
    initAttributes: F,
    enableAttribute: d,
    disableUnusedAttributes: A
  };
}
function Ba(e, t, n) {
  let i;
  function a(v) {
    i = v;
  }
  function r(v, S) {
    e.drawArrays(i, v, S), n.update(S, i, 1);
  }
  function l(v, S, C) {
    C !== 0 && (e.drawArraysInstanced(i, v, S, C), n.update(S, i, C));
  }
  function _(v, S, C) {
    if (C === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, v, 0, S, 0, C);
    let P = 0;
    for (let M = 0; M < C; M++) P += S[M];
    n.update(P, i, 1);
  }
  this.setMode = a, this.render = r, this.renderInstances = l, this.renderMultiDraw = _;
}
function Ga(e, t, n, i) {
  let a;
  function r() {
    if (a !== void 0) return a;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const s = t.get("EXT_texture_filter_anisotropic");
      a = e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else a = 0;
    return a;
  }
  function l(s) {
    return !(s !== 1023 && i.convert(s) !== e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function _(s) {
    const g = s === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(s !== 1009 && s !== 1015 && !g && i.convert(s) !== e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function v(s) {
    if (s === "highp") {
      if (e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.HIGH_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.HIGH_FLOAT).precision > 0) return "highp";
      s = "mediump";
    }
    return s === "mediump" && e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.MEDIUM_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let S = n.precision !== void 0 ? n.precision : "highp";
  const C = v(S);
  C !== S && (Je("WebGLRenderer:", S, "not supported, using", C, "instead."), S = C);
  const P = n.reversedDepthBuffer === !0 && t.has("EXT_clip_control"), M = n.logarithmicDepthBuffer === !0 && P === !1;
  n.reversedDepthBuffer === !0 && P === !1 && Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), n.logarithmicDepthBuffer === !0 && P === !0 && Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");
  const T = e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS), R = e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS), F = e.getParameter(e.MAX_TEXTURE_SIZE), d = e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE), u = e.getParameter(e.MAX_VERTEX_ATTRIBS), A = e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS), B = e.getParameter(e.MAX_VARYING_VECTORS), E = e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS), y = e.getParameter(e.MAX_SAMPLES), x = e.getParameter(e.SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: r,
    getMaxPrecision: v,
    textureFormatReadable: l,
    textureTypeReadable: _,
    precision: S,
    logarithmicDepthBuffer: M,
    reversedDepthBuffer: P,
    maxTextures: T,
    maxVertexTextures: R,
    maxTextureSize: F,
    maxCubemapSize: d,
    maxAttributes: u,
    maxVertexUniforms: A,
    maxVaryings: B,
    maxFragmentUniforms: E,
    maxSamples: y,
    samples: x
  };
}
function Ha(e) {
  const t = this;
  let n = null, i = 0, a = !1, r = !1;
  const l = new ur(), _ = new We(), v = {
    value: null,
    needsUpdate: !1
  };
  this.uniform = v, this.numPlanes = 0, this.numIntersection = 0, this.init = function(P, M) {
    const T = P.length !== 0 || M || i !== 0 || a;
    return a = M, i = P.length, T;
  }, this.beginShadows = function() {
    r = !0, C(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(P, M) {
    n = C(P, M, 0);
  }, this.setState = function(P, M, T) {
    const R = P.clippingPlanes, F = P.clipIntersection, d = P.clipShadows, u = e.get(P);
    if (!a || R === null || R.length === 0 || r && !d)
      r ? C(null) : S();
    else {
      const A = r ? 0 : i, B = A * 4;
      let E = u.clippingState || null;
      v.value = E, E = C(R, M, B, T);
      for (let y = 0; y !== B; ++y) E[y] = n[y];
      u.clippingState = E, this.numIntersection = F ? this.numPlanes : 0, this.numPlanes += A;
    }
  };
  function S() {
    v.value !== n && (v.value = n, v.needsUpdate = i > 0), t.numPlanes = i, t.numIntersection = 0;
  }
  function C(P, M, T, R) {
    const F = P !== null ? P.length : 0;
    let d = null;
    if (F !== 0) {
      if (d = v.value, R !== !0 || d === null) {
        const u = T + F * 4, A = M.matrixWorldInverse;
        _.getNormalMatrix(A), (d === null || d.length < u) && (d = new Float32Array(u));
        for (let B = 0, E = T; B !== F; ++B, E += 4)
          l.copy(P[B]).applyMatrix4(A, _), l.normal.toArray(d, E), d[E + 3] = l.constant;
      }
      v.value = d, v.needsUpdate = !0;
    }
    return t.numPlanes = F, t.numIntersection = 0, d;
  }
}
var wi = 256, Va = 3, za = 20, Mr = 256, Er = 16, ka = 3, Wa = /* @__PURE__ */ new we(), Xa = /* @__PURE__ */ new an(), $t = class Tr {
  constructor(t) {
    this._renderer = t, this._cubeSize = 0, this._sourceTarget = null, this._cubeMapGenerator = new gr(t, "PMREM"), this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
  }
  fromScene(t, n = 0, i = 0.1, a = 100, r = {}) {
    const { size: l = 256, position: _ = Wa } = r, v = this._renderer;
    this._setSize(l);
    const S = this._allocateTarget(), C = this._getSourceTarget(!0);
    n > 0 && (C.texture.mipmapsAutoUpdate = !1);
    const P = v.autoClear, M = v.autoClearColor, T = v.autoClearDepth, R = v.autoClearStencil, F = t.background;
    v.autoClear = !0, v.autoClearColor = !0, v.autoClearDepth = !0, v.autoClearStencil = !0, F === null && (t.background = v.getClearColor(Xa));
    const d = new Pt(i, a, C);
    return d.position.copy(_), d.update(v, t), v.autoClear = P, v.autoClearColor = M, v.autoClearDepth = T, v.autoClearStencil = R, t.background = F, n > 0 && (C.texture.mipmapsAutoUpdate = !0, this._blur(S, n)), this._applyPMREM(S), S;
  }
  fromEquirectangular(t, n = null) {
    return this._fromTexture(t, n);
  }
  fromCubemap(t, n = null) {
    return this._fromTexture(t, n);
  }
  compileCubemapShader() {
    this._cubeMapGenerator.compileCubemapShader();
  }
  compileEquirectangularShader() {
    this._cubeMapGenerator.compileEquirectangularShader();
  }
  dispose() {
    this._sourceTarget !== null && this._sourceTarget.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._integrationMaterial !== null && this._integrationMaterial.dispose(), this._cubeMapGenerator.dispose();
  }
  static lodToRoughness(t, n) {
    return n > 0 ? 1 - Math.sqrt(1 - t / n) : 0;
  }
  _setSize(t) {
    this._cubeSize = Math.max(wi, Zt(t));
  }
  _fromTexture(t, n) {
    t.mapping === 301 || t.mapping === 302 ? this._setSize(t.image.length === 0 ? wi : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4);
    const i = n || this._allocateTarget();
    return this._cubeMapGenerator.fromTexture(t, this._getSourceTarget()), this._applyPMREM(i), i;
  }
  _allocateTarget() {
    const t = this._cubeSize, n = bt(t, !1, !1), i = Math.log2(t) - Va;
    for (let a = 0; a <= i; a++) n.texture.mipmaps.push({
      width: t >> a,
      height: t >> a
    });
    return n.texture.name = "PMREM", n.texture.isPMREMTexture = !0, n;
  }
  _getSourceTarget(t = !1) {
    const n = this._cubeSize, i = this._sourceTarget;
    return (i === null || i.width !== n || t && i.depthBuffer === !1) && (i !== null && i.dispose(), this._sourceTarget = bt(n, !0, t)), this._sourceTarget;
  }
  _applyPMREM(t) {
    this._ggxMaterial === null && (this._ggxMaterial = qa(), this._integrationMaterial = Ya());
    const n = this._cubeSize, i = t.texture.mipmaps.length - 1, a = this._ggxMaterial.uniforms;
    a.envMap.value = this._sourceTarget.texture;
    const r = this._integrationMaterial.uniforms;
    r.envMap.value = this._sourceTarget.texture, r.sourceLod.value = Math.log2(n / Er);
    for (let l = 0; l <= i; l++) {
      const _ = Tr.lodToRoughness(l, i);
      if (l > i - ka)
        r.roughness.value = _, this._cubeMapGenerator.render(t, l, this._integrationMaterial);
      else {
        const v = _ > 0 ? Math.log2(n) + 0.5 * Math.log2(6 / (Mr * Math.pow(_, 4))) + 0.5 : 0;
        a.roughness.value = _, a.lodBias.value = v, this._cubeMapGenerator.render(t, l, this._ggxMaterial);
      }
    }
  }
  _blur(t, n) {
    this._blurMaterial === null && (this._blurMaterial = Ka());
    const i = this._blurMaterial, a = i.uniforms, r = this._sourceTarget;
    a.sigma.value = Math.min(n, Math.PI) / Math.SQRT2, a.envMap.value = r.texture, this._cubeMapGenerator.render(t, 0, i), a.envMap.value = t.texture, this._cubeMapGenerator.render(r, 0, i);
  }
};
function qa() {
  return jn("PMREMGGXConvolution", {
    envMap: { value: null },
    roughness: { value: 0 },
    lodBias: { value: 0 }
  }, `

		#define GGX_SAMPLES ${Mr}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function Ya() {
  return jn("PMREMGGXIntegration", {
    envMap: { value: null },
    roughness: { value: 0 },
    sourceLod: { value: 0 },
    sourceSize: { value: Er }
  }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function Ka() {
  return jn("PMREMSphericalGaussianBlur", {
    envMap: { value: null },
    sigma: { value: 0 }
  }, `

		#define SAMPLES ${za}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`);
}
function Za(e) {
  let t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), i = null;
  function a(M, T = !1) {
    return M == null ? null : T ? l(M) : r(M);
  }
  function r(M) {
    if (M && M.isTexture) {
      const T = M.mapping;
      if (T === 303 || T === 304) {
        if (t.has(M)) return _(t.get(M).texture, M.mapping);
        {
          const R = M.image;
          if (R && R.height > 0) {
            const F = new ii(R.height);
            return F.fromEquirectangularTexture(e, M), t.set(M, F), M.addEventListener("dispose", S), _(F.texture, M.mapping);
          } else return null;
        }
      }
    }
    return M;
  }
  function l(M) {
    if (M && M.isTexture && M.isPMREMTexture !== !0) {
      const T = M.mapping, R = T === 303 || T === 304, F = T === 301 || T === 302;
      if (R || F) {
        let d = n.get(M);
        const u = d !== void 0 ? d.texture.pmremVersion : 0;
        if (M.isRenderTargetTexture && M.pmremVersion !== u)
          return i === null && (i = new $t(e)), d = R ? i.fromEquirectangular(M, d) : i.fromCubemap(M, d), d.texture.pmremVersion = M.pmremVersion, n.set(M, d), d.texture;
        if (d !== void 0) return d.texture;
        {
          const A = M.image;
          return R && A && A.height > 0 || F && A && v(A) ? (i === null && (i = new $t(e)), d = R ? i.fromEquirectangular(M) : i.fromCubemap(M), d.texture.pmremVersion = M.pmremVersion, n.set(M, d), M.addEventListener("dispose", C), d.texture) : null;
        }
      }
    }
    return M;
  }
  function _(M, T) {
    return T === 303 ? M.mapping = 301 : T === 304 && (M.mapping = 302), M;
  }
  function v(M) {
    let T = 0;
    const R = 6;
    for (let F = 0; F < R; F++) M[F] !== void 0 && T++;
    return T === R;
  }
  function S(M) {
    const T = M.target;
    T.removeEventListener("dispose", S);
    const R = t.get(T);
    R !== void 0 && (t.delete(T), R.dispose());
  }
  function C(M) {
    const T = M.target;
    T.removeEventListener("dispose", C);
    const R = n.get(T);
    R !== void 0 && (n.delete(T), R.dispose());
  }
  function P() {
    t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), i !== null && (i.dispose(), i = null);
  }
  return {
    get: a,
    dispose: P
  };
}
function $a(e) {
  const t = {};
  function n(i) {
    if (t[i] !== void 0) return t[i];
    const a = e.getExtension(i);
    return t[i] = a, a;
  }
  return {
    has: function(i) {
      return n(i) !== null;
    },
    init: function() {
      n("EXT_color_buffer_float"), n("WEBGL_clip_cull_distance"), n("OES_texture_float_linear"), n("EXT_color_buffer_half_float"), n("WEBGL_multisampled_render_to_texture"), n("WEBGL_render_shared_exponent");
    },
    get: function(i) {
      const a = n(i);
      return a === null && ar("WebGLRenderer: " + i + " extension not supported."), a;
    }
  };
}
function Qa(e, t, n, i) {
  const a = {}, r = /* @__PURE__ */ new WeakMap(), l = new FinalizationRegistry((R) => delete a[R]);
  function _(R) {
    v(R.target);
  }
  function v(R) {
    R.index !== null && t.remove(R.index);
    for (const d in R.attributes) t.remove(R.attributes[d]);
    R.removeEventListener("dispose", _), delete a[R.id], l.unregister(R);
    const F = r.get(R);
    F && (t.remove(F), r.delete(R)), i.releaseStatesOfGeometry(R), R.isInstancedBufferGeometry === !0 && delete R._maxInstanceCount, n.memory.geometries--;
  }
  function S(R, F) {
    return a[F.id] !== void 0 || (F.addEventListener("dispose", _), a[F.id] = new WeakRef(F), l.register(F, F.id, F), n.memory.geometries++), F;
  }
  function C(R) {
    const F = R.attributes;
    for (const d in F) t.update(F[d], e.ARRAY_BUFFER);
  }
  function P(R) {
    const F = R.index, d = R.attributes.position;
    let u = 0;
    if (d === void 0) return;
    const A = F !== null ? F.count : d.count - 1, B = new (d.count >= 65535 ? xa : Ea)(Math.ceil(A / 3) * 6, 1), E = B.array;
    if (F !== null) {
      const x = F.array;
      u = F.version;
      for (let s = 0, g = 0; s < A; s += 3) {
        const V = x[s + 0], j = x[s + 1], q = x[s + 2];
        E[g++] = V, E[g++] = j, E[g++] = j, E[g++] = q, E[g++] = q, E[g++] = V;
      }
    } else {
      u = d.version;
      for (let x = 0, s = 0; x < A; x += 3) {
        const g = x + 0, V = x + 1, j = x + 2;
        E[s++] = g, E[s++] = V, E[s++] = V, E[s++] = j, E[s++] = j, E[s++] = g;
      }
    }
    B.version = u;
    const y = r.get(R);
    y && t.remove(y), r.set(R, B);
  }
  function M(R) {
    const F = r.get(R);
    if (F) {
      const d = R.index;
      d !== null && F.version < d.version && P(R);
    } else P(R);
    return r.get(R);
  }
  function T() {
    for (const R in a) {
      const F = a[R].deref();
      F !== void 0 && v(F);
    }
  }
  return {
    get: S,
    update: C,
    getWireframeAttribute: M,
    dispose: T
  };
}
function ja(e, t, n) {
  let i;
  function a(P) {
    i = P;
  }
  let r, l;
  function _(P) {
    r = P.type, l = P.bytesPerElement;
  }
  function v(P, M) {
    e.drawElements(i, M, r, P * l), n.update(M, i, 1);
  }
  function S(P, M, T) {
    T !== 0 && (e.drawElementsInstanced(i, M, r, P * l, T), n.update(M, i, T));
  }
  function C(P, M, T) {
    if (T === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, M, 0, r, P, 0, T);
    let R = 0;
    for (let F = 0; F < T; F++) R += M[F];
    n.update(R, i, 1);
  }
  this.setMode = a, this.setIndex = _, this.render = v, this.renderInstances = S, this.renderMultiDraw = C;
}
function Ja(e) {
  const t = {
    geometries: 0,
    textures: 0
  }, n = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function i(r, l, _) {
    switch (n.calls++, l) {
      case e.TRIANGLES:
        n.triangles += _ * (r / 3);
        break;
      case e.LINES:
        n.lines += _ * (r / 2);
        break;
      case e.LINE_STRIP:
        n.lines += _ * (r - 1);
        break;
      case e.LINE_LOOP:
        n.lines += _ * r;
        break;
      case e.POINTS:
        n.points += _ * r;
        break;
      default:
        fn("WebGLInfo: Unknown draw mode:", l);
    }
  }
  function a() {
    n.calls = 0, n.triangles = 0, n.points = 0, n.lines = 0;
  }
  return {
    memory: t,
    render: n,
    programs: null,
    autoReset: !0,
    reset: a,
    update: i
  };
}
function eo(e, t, n) {
  const i = /* @__PURE__ */ new WeakMap(), a = new Cn();
  function r(l, _, v) {
    const S = l.morphTargetInfluences, C = _.morphAttributes.position || _.morphAttributes.normal || _.morphAttributes.color, P = C !== void 0 ? C.length : 0;
    let M = i.get(_);
    if (M === void 0 || M.count !== P) {
      let V = function() {
        s.dispose(), i.delete(_), _.removeEventListener("dispose", V);
      };
      M !== void 0 && M.texture.dispose();
      const T = _.morphAttributes.position !== void 0, R = _.morphAttributes.normal !== void 0, F = _.morphAttributes.color !== void 0, d = _.morphAttributes.position || [], u = _.morphAttributes.normal || [], A = _.morphAttributes.color || [];
      let B = 0;
      T === !0 && (B = 1), R === !0 && (B = 2), F === !0 && (B = 3);
      let E = _.attributes.position.count * B, y = 1;
      E > t.maxTextureSize && (y = Math.ceil(E / t.maxTextureSize), E = t.maxTextureSize);
      const x = new Float32Array(E * y * 4 * P), s = new mr(x, E, y, P);
      s.type = or, s.needsUpdate = !0;
      const g = B * 4;
      for (let j = 0; j < P; j++) {
        const q = d[j], ie = u[j], G = A[j], Q = E * y * 4 * j;
        for (let te = 0; te < q.count; te++) {
          const ee = te * g;
          T === !0 && (a.fromBufferAttribute(q, te), x[Q + ee + 0] = a.x, x[Q + ee + 1] = a.y, x[Q + ee + 2] = a.z, x[Q + ee + 3] = 0), R === !0 && (a.fromBufferAttribute(ie, te), x[Q + ee + 4] = a.x, x[Q + ee + 5] = a.y, x[Q + ee + 6] = a.z, x[Q + ee + 7] = 0), F === !0 && (a.fromBufferAttribute(G, te), x[Q + ee + 8] = a.x, x[Q + ee + 9] = a.y, x[Q + ee + 10] = a.z, x[Q + ee + 11] = G.itemSize === 4 ? a.w : 1);
        }
      }
      M = {
        count: P,
        texture: s,
        size: new hn(E, y)
      }, i.set(_, M), _.addEventListener("dispose", V);
    }
    if (l.isInstancedMesh === !0 && l.morphTexture !== null) v.getUniforms().setValue(e, "morphTexture", l.morphTexture, n);
    else {
      let T = 0;
      for (let F = 0; F < S.length; F++) T += S[F];
      const R = _.morphTargetsRelative ? 1 : 1 - T;
      v.getUniforms().setValue(e, "morphTargetBaseInfluence", R), v.getUniforms().setValue(e, "morphTargetInfluences", S);
    }
    v.getUniforms().setValue(e, "morphTargetsTexture", M.texture, n), v.getUniforms().setValue(e, "morphTargetsTextureSize", M.size);
  }
  return { update: r };
}
function no(e, t, n, i, a) {
  let r = /* @__PURE__ */ new WeakMap();
  function l(S) {
    const C = a.render.frame, P = S.geometry, M = t.get(S, P);
    if (r.get(M) !== C && (t.update(M), r.set(M, C)), S.isInstancedMesh && (S.hasEventListener("dispose", v) === !1 && S.addEventListener("dispose", v), r.get(S) !== C && (n.update(S.instanceMatrix, e.ARRAY_BUFFER), S.instanceColor !== null && n.update(S.instanceColor, e.ARRAY_BUFFER), r.set(S, C))), S.isSkinnedMesh) {
      const T = S.skeleton;
      r.get(T) !== C && (T.update(), r.set(T, C));
    }
    return M;
  }
  function _() {
    r = /* @__PURE__ */ new WeakMap();
  }
  function v(S) {
    const C = S.target;
    C.removeEventListener("dispose", v), i.releaseStatesOfObject(C), n.remove(C.instanceMatrix), C.instanceColor !== null && n.remove(C.instanceColor);
  }
  return {
    update: l,
    dispose: _
  };
}
var to = {
  1: "LINEAR_TONE_MAPPING",
  2: "REINHARD_TONE_MAPPING",
  3: "CINEON_TONE_MAPPING",
  4: "ACES_FILMIC_TONE_MAPPING",
  6: "AGX_TONE_MAPPING",
  7: "NEUTRAL_TONE_MAPPING",
  5: "CUSTOM_TONE_MAPPING"
};
function io(e, t, n, i, a, r) {
  const l = new Ln(t, n, {
    type: e,
    depthBuffer: a,
    stencilBuffer: r,
    samples: i ? 4 : 0,
    storeMultisampledDepthBuffer: !1,
    storeMultisampledStencilBuffer: !1,
    resolveDepthBuffer: !1,
    resolveStencilBuffer: !1
  });
  let _ = null, v = null, S = null;
  const C = new ot();
  C.setAttribute("position", new gi([
    -1,
    3,
    0,
    -1,
    -1,
    0,
    3,
    -1,
    0
  ], 3)), C.setAttribute("uv", new gi([
    0,
    2,
    0,
    0,
    2,
    0
  ], 2));
  const P = new la({
    uniforms: { tDiffuse: { value: null } },
    vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,
    fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,
    depthTest: !1,
    depthWrite: !1
  }), M = new yn(C, P), T = new Ma(-1, 1, 1, -1, 0, 1);
  let R = null, F = null, d = !1, u, A = null, B = [], E = !1, y = performance.now();
  this.setSize = function(x, s) {
    l.setSize(x, s), _ !== null && _.setSize(x, s), v !== null && v.setSize(x, s);
    for (let g = 0; g < B.length; g++) {
      const V = B[g];
      V.setSize && V.setSize(x, s);
    }
  }, this.setEffects = function(x) {
    B = x, E = B.length > 0 && B[0].isRenderPass === !0;
    const s = l.width, g = l.height;
    B.length > 0 && _ === null && (_ = new Ln(s, g, {
      type: Gn,
      depthBuffer: !1,
      stencilBuffer: !1
    }), v = new Ln(s, g, {
      type: Gn,
      depthBuffer: !1,
      stencilBuffer: !1
    }));
    const V = a === !0 && B.some((j) => j.needsDepthTexture === !0);
    V !== (l.depthTexture !== null) && (V === !0 && S === null && (S = new at(s, g), r === !0 && (S.format = At, S.type = ei)), l.dispose(), l.depthTexture = V ? S : null, l.resolveDepthBuffer = V, l.storeMultisampledDepthBuffer = V);
    for (let j = 0; j < B.length; j++) {
      const q = B[j];
      q.setSize && q.setSize(s, g), V && q.needsDepthTexture === !0 && q.setDepthTexture && q.setDepthTexture(S);
    }
  }, this.begin = function(x, s) {
    if (d || x.toneMapping === 0 && B.length === 0) return !1;
    if (A = s, s !== null) {
      const g = s.width, V = s.height;
      (l.width !== g || l.height !== V) && this.setSize(g, V);
    }
    return E === !1 && x.setRenderTarget(l), u = x.toneMapping, x.toneMapping = 0, !0;
  }, this.hasRenderPass = function() {
    return E;
  }, this.end = function(x) {
    x.toneMapping = u, d = !0;
    const s = performance.now(), g = (s - y) / 1e3;
    y = s;
    let V = l, j = _;
    for (let q = 0; q < B.length; q++) {
      const ie = B[q];
      ie.enabled !== !1 && (ie.render(x, j, V, g), ie.needsSwap !== !1 && (V = j, j = j === _ ? v : _));
    }
    if (R !== x.outputColorSpace || F !== x.toneMapping) {
      R = x.outputColorSpace, F = x.toneMapping, P.defines = {}, dn.getTransfer(R) === "srgb" && (P.defines.SRGB_TRANSFER = "");
      const q = to[F];
      q && (P.defines[q] = ""), P.needsUpdate = !0;
    }
    P.uniforms.tDiffuse.value = V.texture, x.setRenderTarget(A), x.render(M, T), A = null, d = !1;
  }, this.isCompositing = function() {
    return d;
  }, this.dispose = function() {
    l.dispose(), _ !== null && _.dispose(), v !== null && v.dispose(), S !== null && S.dispose(), C.dispose(), P.dispose();
  };
}
var xr = /* @__PURE__ */ new ca(), Ar = /* @__PURE__ */ new at(1, 1), Rr = /* @__PURE__ */ new dr(1), wr = /* @__PURE__ */ new mr(), br = /* @__PURE__ */ new aa(), Cr = /* @__PURE__ */ new fr(), bi = [], Ci = [], Pi = /* @__PURE__ */ new Float32Array(16), Li = /* @__PURE__ */ new Float32Array(9), yi = /* @__PURE__ */ new Float32Array(4);
function Jn(e, t, n) {
  const i = e[0];
  if (i <= 0 || i > 0) return e;
  const a = t * n;
  let r = bi[a];
  if (r === void 0 && (r = new Float32Array(a), bi[a] = r), t !== 0) {
    i.toArray(r, 0);
    for (let l = 1, _ = 0; l !== t; ++l)
      _ += n, e[l].toArray(r, _);
  }
  return r;
}
function _n(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0, i = e.length; n < i; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function gn(e, t) {
  for (let n = 0, i = t.length; n < i; n++) e[n] = t[n];
}
function yt(e, t) {
  let n = Ci[t];
  n === void 0 && (n = new Int32Array(t), Ci[t] = n);
  for (let i = 0; i !== t; ++i) n[i] = e.allocateTextureUnit();
  return n;
}
function ro(e, t) {
  const n = this.cache;
  n[0] !== t && (e.uniform1f(this.addr, t), n[0] = t);
}
function ao(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y) && (e.uniform2f(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
  else {
    if (_n(n, t)) return;
    e.uniform2fv(this.addr, t), gn(n, t);
  }
}
function oo(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3f(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
  else if (t.r !== void 0)
    (n[0] !== t.r || n[1] !== t.g || n[2] !== t.b) && (e.uniform3f(this.addr, t.r, t.g, t.b), n[0] = t.r, n[1] = t.g, n[2] = t.b);
  else {
    if (_n(n, t)) return;
    e.uniform3fv(this.addr, t), gn(n, t);
  }
}
function so(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4f(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
  else {
    if (_n(n, t)) return;
    e.uniform4fv(this.addr, t), gn(n, t);
  }
}
function lo(e, t) {
  const n = this.cache, i = t.elements;
  if (i === void 0) {
    if (_n(n, t)) return;
    e.uniformMatrix2fv(this.addr, !1, t), gn(n, t);
  } else {
    if (_n(n, i)) return;
    yi.set(i), e.uniformMatrix2fv(this.addr, !1, yi), gn(n, i);
  }
}
function co(e, t) {
  const n = this.cache, i = t.elements;
  if (i === void 0) {
    if (_n(n, t)) return;
    e.uniformMatrix3fv(this.addr, !1, t), gn(n, t);
  } else {
    if (_n(n, i)) return;
    Li.set(i), e.uniformMatrix3fv(this.addr, !1, Li), gn(n, i);
  }
}
function fo(e, t) {
  const n = this.cache, i = t.elements;
  if (i === void 0) {
    if (_n(n, t)) return;
    e.uniformMatrix4fv(this.addr, !1, t), gn(n, t);
  } else {
    if (_n(n, i)) return;
    Pi.set(i), e.uniformMatrix4fv(this.addr, !1, Pi), gn(n, i);
  }
}
function uo(e, t) {
  const n = this.cache;
  t = Number(t), n[0] !== t && (e.uniform1i(this.addr, t), n[0] = t);
}
function ho(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y) && (e.uniform2i(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
  else {
    if (_n(n, t)) return;
    e.uniform2iv(this.addr, t), gn(n, t);
  }
}
function po(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3i(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
  else {
    if (_n(n, t)) return;
    e.uniform3iv(this.addr, t), gn(n, t);
  }
}
function mo(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4i(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
  else {
    if (_n(n, t)) return;
    e.uniform4iv(this.addr, t), gn(n, t);
  }
}
function vo(e, t) {
  const n = this.cache;
  n[0] !== t && (e.uniform1ui(this.addr, t), n[0] = t);
}
function _o(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y) && (e.uniform2ui(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
  else {
    if (_n(n, t)) return;
    e.uniform2uiv(this.addr, t), gn(n, t);
  }
}
function go(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3ui(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
  else {
    if (_n(n, t)) return;
    e.uniform3uiv(this.addr, t), gn(n, t);
  }
}
function So(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4ui(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
  else {
    if (_n(n, t)) return;
    e.uniform4uiv(this.addr, t), gn(n, t);
  }
}
function Dt(e) {
  return e.version === 0 && (e.compareFunction = 519, e.needsUpdate = !0), e;
}
function Mo(e, t, n) {
  const i = this.cache, a = n.allocateTextureUnit();
  i[0] !== a && (e.uniform1i(this.addr, a), i[0] = a);
  let r;
  this.type === e.SAMPLER_2D_SHADOW ? r = Dt(Ar) : r = xr, n.setTexture2D(t || r, a);
}
function Eo(e, t, n) {
  const i = this.cache, a = n.allocateTextureUnit();
  i[0] !== a && (e.uniform1i(this.addr, a), i[0] = a), n.setTexture3D(t || br, a);
}
function To(e, t, n) {
  const i = this.cache, a = n.allocateTextureUnit();
  i[0] !== a && (e.uniform1i(this.addr, a), i[0] = a);
  let r;
  this.type === e.SAMPLER_CUBE_SHADOW ? r = Dt(Rr) : r = Cr, n.setTextureCube(t || r, a);
}
function xo(e, t, n) {
  const i = this.cache, a = n.allocateTextureUnit();
  i[0] !== a && (e.uniform1i(this.addr, a), i[0] = a), n.setTexture2DArray(t || wr, a);
}
function Ao(e) {
  switch (e) {
    case 5126:
      return ro;
    case 35664:
      return ao;
    case 35665:
      return oo;
    case 35666:
      return so;
    case 35674:
      return lo;
    case 35675:
      return co;
    case 35676:
      return fo;
    case 5124:
    case 35670:
      return uo;
    case 35667:
    case 35671:
      return ho;
    case 35668:
    case 35672:
      return po;
    case 35669:
    case 35673:
      return mo;
    case 5125:
      return vo;
    case 36294:
      return _o;
    case 36295:
      return go;
    case 36296:
      return So;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Mo;
    case 35679:
    case 36299:
    case 36307:
      return Eo;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return To;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return xo;
  }
}
function Ro(e, t) {
  e.uniform1fv(this.addr, t);
}
function wo(e, t) {
  const n = Jn(t, this.size, 2);
  e.uniform2fv(this.addr, n);
}
function bo(e, t) {
  const n = Jn(t, this.size, 3);
  e.uniform3fv(this.addr, n);
}
function Co(e, t) {
  const n = Jn(t, this.size, 4);
  e.uniform4fv(this.addr, n);
}
function Po(e, t) {
  const n = Jn(t, this.size, 4);
  e.uniformMatrix2fv(this.addr, !1, n);
}
function Lo(e, t) {
  const n = Jn(t, this.size, 9);
  e.uniformMatrix3fv(this.addr, !1, n);
}
function yo(e, t) {
  const n = Jn(t, this.size, 16);
  e.uniformMatrix4fv(this.addr, !1, n);
}
function Do(e, t) {
  e.uniform1iv(this.addr, t);
}
function Uo(e, t) {
  e.uniform2iv(this.addr, t);
}
function No(e, t) {
  e.uniform3iv(this.addr, t);
}
function Io(e, t) {
  e.uniform4iv(this.addr, t);
}
function Oo(e, t) {
  e.uniform1uiv(this.addr, t);
}
function Fo(e, t) {
  e.uniform2uiv(this.addr, t);
}
function Bo(e, t) {
  e.uniform3uiv(this.addr, t);
}
function Go(e, t) {
  e.uniform4uiv(this.addr, t);
}
function Ho(e, t, n) {
  const i = this.cache, a = t.length, r = yt(n, a);
  _n(i, r) || (e.uniform1iv(this.addr, r), gn(i, r));
  let l;
  this.type === e.SAMPLER_2D_SHADOW ? l = Dt(Ar) : l = xr;
  for (let _ = 0; _ !== a; ++_) n.setTexture2D(t[_] || l, r[_]);
}
function Vo(e, t, n) {
  const i = this.cache, a = t.length, r = yt(n, a);
  _n(i, r) || (e.uniform1iv(this.addr, r), gn(i, r));
  for (let l = 0; l !== a; ++l) n.setTexture3D(t[l] || br, r[l]);
}
function zo(e, t, n) {
  const i = this.cache, a = t.length, r = yt(n, a);
  _n(i, r) || (e.uniform1iv(this.addr, r), gn(i, r));
  let l;
  this.type === e.SAMPLER_CUBE_SHADOW ? l = Dt(Rr) : l = Cr;
  for (let _ = 0; _ !== a; ++_) n.setTextureCube(t[_] || l, r[_]);
}
function ko(e, t, n) {
  const i = this.cache, a = t.length, r = yt(n, a);
  _n(i, r) || (e.uniform1iv(this.addr, r), gn(i, r));
  for (let l = 0; l !== a; ++l) n.setTexture2DArray(t[l] || wr, r[l]);
}
function Wo(e) {
  switch (e) {
    case 5126:
      return Ro;
    case 35664:
      return wo;
    case 35665:
      return bo;
    case 35666:
      return Co;
    case 35674:
      return Po;
    case 35675:
      return Lo;
    case 35676:
      return yo;
    case 5124:
    case 35670:
      return Do;
    case 35667:
    case 35671:
      return Uo;
    case 35668:
    case 35672:
      return No;
    case 35669:
    case 35673:
      return Io;
    case 5125:
      return Oo;
    case 36294:
      return Fo;
    case 36295:
      return Bo;
    case 36296:
      return Go;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Ho;
    case 35679:
    case 36299:
    case 36307:
      return Vo;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return zo;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return ko;
  }
}
var Xo = class {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = Ao(t.type);
  }
}, qo = class {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = Wo(t.type);
  }
}, Yo = class {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    const i = this.seq;
    for (let a = 0, r = i.length; a !== r; ++a) {
      const l = i[a];
      l.setValue(e, t[l.id], n);
    }
  }
}, It = /(\w+)(\])?(\[|\.)?/g;
function Di(e, t) {
  e.seq.push(t), e.map[t.id] = t;
}
function Ko(e, t, n) {
  const i = e.name, a = i.length;
  for (It.lastIndex = 0; ; ) {
    const r = It.exec(i), l = It.lastIndex;
    let _ = r[1];
    const v = r[2] === "]", S = r[3];
    if (v && (_ = _ | 0), S === void 0 || S === "[" && l + 2 === a) {
      Di(n, S === void 0 ? new Xo(_, e, t) : new qo(_, e, t));
      break;
    } else {
      let C = n.map[_];
      C === void 0 && (C = new Yo(_), Di(n, C)), n = C;
    }
  }
}
var xt = class {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let r = 0; r < n; ++r) {
      const l = e.getActiveUniform(t, r);
      Ko(l, e.getUniformLocation(t, l.name), this);
    }
    const i = [], a = [];
    for (const r of this.seq) r.type === e.SAMPLER_2D_SHADOW || r.type === e.SAMPLER_CUBE_SHADOW || r.type === e.SAMPLER_2D_ARRAY_SHADOW ? i.push(r) : a.push(r);
    i.length > 0 && (this.seq = i.concat(a));
  }
  setValue(e, t, n, i) {
    const a = this.map[t];
    a !== void 0 && a.setValue(e, n, i);
  }
  setOptional(e, t, n) {
    const i = t[n];
    i !== void 0 && this.setValue(e, n, i);
  }
  static upload(e, t, n, i) {
    for (let a = 0, r = t.length; a !== r; ++a) {
      const l = t[a], _ = n[l.id];
      _.needsUpdate !== !1 && l.setValue(e, _.value, i);
    }
  }
  static seqWithValue(e, t) {
    const n = [];
    for (let i = 0, a = e.length; i !== a; ++i) {
      const r = e[i];
      r.id in t && n.push(r);
    }
    return n;
  }
};
function Ui(e, t, n) {
  const i = e.createShader(t);
  return e.shaderSource(i, n), e.compileShader(i), i;
}
var Zo = 37297, $o = 0;
function Qo(e, t) {
  const n = e.split(`
`), i = [], a = Math.max(t - 6, 0), r = Math.min(t + 6, n.length);
  for (let l = a; l < r; l++) {
    const _ = l + 1;
    i.push(`${_ === t ? ">" : " "} ${_}: ${n[l]}`);
  }
  return i.join(`
`);
}
var Ni = /* @__PURE__ */ new We();
function jo(e) {
  dn._getMatrix(Ni, dn.workingColorSpace, e);
  const t = `mat3( ${Ni.elements.map((n) => n.toFixed(4))} )`;
  switch (dn.getTransfer(e)) {
    case cr:
      return [t, "LinearTransferOETF"];
    case qt:
      return [t, "sRGBTransferOETF"];
    default:
      return Je("WebGLProgram: Unsupported color space: ", e), [t, "LinearTransferOETF"];
  }
}
function Ii(e, t, n) {
  const i = e.getShaderParameter(t, e.COMPILE_STATUS), a = (e.getShaderInfoLog(t) || "").trim();
  if (i && a === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(a);
  if (r) {
    const l = parseInt(r[1]);
    return n.toUpperCase() + `

` + a + `

` + Qo(e.getShaderSource(t), l);
  } else return a;
}
function Jo(e, t) {
  const n = jo(t);
  return [
    `vec4 ${e}( vec4 value ) {`,
    `	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,
    "}"
  ].join(`
`);
}
var es = {
  1: "Linear",
  2: "Reinhard",
  3: "Cineon",
  4: "ACESFilmic",
  6: "AgX",
  7: "Neutral",
  5: "Custom"
};
function ns(e, t) {
  const n = es[t];
  return n === void 0 ? (Je("WebGLProgram: Unsupported toneMapping:", t), "vec3 " + e + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + e + "( vec3 color ) { return " + n + "ToneMapping( color ); }";
}
var vt = /* @__PURE__ */ new we();
function ts() {
  return dn.getLuminanceCoefficients(vt), [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${vt.x.toFixed(4)}, ${vt.y.toFixed(4)}, ${vt.z.toFixed(4)} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function is(e) {
  return [e.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", e.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(tt).join(`
`);
}
function rs(e) {
  const t = [];
  for (const n in e) {
    const i = e[n];
    i !== !1 && t.push("#define " + n + " " + i);
  }
  return t.join(`
`);
}
function as(e, t) {
  const n = {}, i = e.getProgramParameter(t, e.ACTIVE_ATTRIBUTES);
  for (let a = 0; a < i; a++) {
    const r = e.getActiveAttrib(t, a), l = r.name;
    let _ = 1;
    r.type === e.FLOAT_MAT2 && (_ = 2), r.type === e.FLOAT_MAT3 && (_ = 3), r.type === e.FLOAT_MAT4 && (_ = 4), n[l] = {
      type: r.type,
      location: e.getAttribLocation(t, l),
      locationSize: _
    };
  }
  return n;
}
function tt(e) {
  return e !== "";
}
function Oi(e, t) {
  const n = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return e.replace(/NUM_SUN_LIGHTS/g, t.numSunLights).replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, n).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, t.numLightProbeGrids);
}
function Fi(e, t) {
  return e.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var os = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Qt(e) {
  return e.replace(os, ss);
}
function ss(e, t) {
  const n = Ge[t];
  if (n === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + t + ">");
  return Qt(n);
}
var ls = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Bi(e) {
  return e.replace(ls, cs);
}
function cs(e, t, n, i) {
  let a = "";
  for (let r = parseInt(t); r < parseInt(n); r++) a += i.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return a;
}
function Gi(e) {
  let t = `precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;
  return e.precision === "highp" ? t += `
#define HIGH_PRECISION` : e.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : e.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
var fs = {
  1: "SHADOWMAP_TYPE_PCF",
  3: "SHADOWMAP_TYPE_VSM"
};
function us(e) {
  return fs[e.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
var ds = { 302: "ENVMAP_MODE_REFRACTION" };
function hs(e) {
  return e.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : ds[e.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
var ps = {
  0: "ENVMAP_BLENDING_MULTIPLY",
  1: "ENVMAP_BLENDING_MIX",
  2: "ENVMAP_BLENDING_ADD"
};
function ms(e) {
  return e.envMap === !1 ? "ENVMAP_BLENDING_NONE" : ps[e.combine] || "ENVMAP_BLENDING_NONE";
}
function vs(e, t, n, i) {
  const a = e.getContext(), r = n.defines;
  let l = n.vertexShader, _ = n.fragmentShader;
  const v = us(n), S = n.envMapPMREM === !0 ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE", C = hs(n), P = ms(n), M = is(n), T = rs(r), R = a.createProgram();
  let F, d, u = n.glslVersion ? "#version " + n.glslVersion + `
` : "";
  n.isRawShaderMaterial ? (F = [
    "#define SHADER_TYPE " + n.shaderType,
    "#define SHADER_NAME " + n.shaderName,
    T
  ].filter(tt).join(`
`), F.length > 0 && (F += `
`), d = [
    "#define SHADER_TYPE " + n.shaderType,
    "#define SHADER_NAME " + n.shaderName,
    T
  ].filter(tt).join(`
`), d.length > 0 && (d += `
`)) : (F = [
    Gi(n),
    "#define SHADER_TYPE " + n.shaderType,
    "#define SHADER_NAME " + n.shaderName,
    T,
    n.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    n.batching ? "#define USE_BATCHING" : "",
    n.batchingColor ? "#define USE_BATCHING_COLOR" : "",
    n.instancing ? "#define USE_INSTANCING" : "",
    n.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    n.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
    n.useFog && n.fog ? "#define USE_FOG" : "",
    n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
    n.map ? "#define USE_MAP" : "",
    n.envMap ? "#define USE_ENVMAP" : "",
    n.envMap ? "#define " + C : "",
    n.lightMap ? "#define USE_LIGHTMAP" : "",
    n.aoMap ? "#define USE_AOMAP" : "",
    n.bumpMap ? "#define USE_BUMPMAP" : "",
    n.normalMap ? "#define USE_NORMALMAP" : "",
    n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    n.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    n.anisotropy ? "#define USE_ANISOTROPY" : "",
    n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    n.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "",
    n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    n.specularMap ? "#define USE_SPECULARMAP" : "",
    n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    n.metalnessMap ? "#define USE_METALNESSMAP" : "",
    n.alphaMap ? "#define USE_ALPHAMAP" : "",
    n.alphaHash ? "#define USE_ALPHAHASH" : "",
    n.transmission ? "#define USE_TRANSMISSION" : "",
    n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    n.mapUv ? "#define MAP_UV " + n.mapUv : "",
    n.alphaMapUv ? "#define ALPHAMAP_UV " + n.alphaMapUv : "",
    n.lightMapUv ? "#define LIGHTMAP_UV " + n.lightMapUv : "",
    n.aoMapUv ? "#define AOMAP_UV " + n.aoMapUv : "",
    n.emissiveMapUv ? "#define EMISSIVEMAP_UV " + n.emissiveMapUv : "",
    n.bumpMapUv ? "#define BUMPMAP_UV " + n.bumpMapUv : "",
    n.normalMapUv ? "#define NORMALMAP_UV " + n.normalMapUv : "",
    n.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + n.displacementMapUv : "",
    n.metalnessMapUv ? "#define METALNESSMAP_UV " + n.metalnessMapUv : "",
    n.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + n.roughnessMapUv : "",
    n.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + n.anisotropyMapUv : "",
    n.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + n.clearcoatMapUv : "",
    n.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + n.clearcoatNormalMapUv : "",
    n.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + n.clearcoatRoughnessMapUv : "",
    n.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + n.diffuseRoughnessMapUv : "",
    n.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + n.iridescenceMapUv : "",
    n.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + n.iridescenceThicknessMapUv : "",
    n.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + n.sheenColorMapUv : "",
    n.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + n.sheenRoughnessMapUv : "",
    n.specularMapUv ? "#define SPECULARMAP_UV " + n.specularMapUv : "",
    n.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + n.specularColorMapUv : "",
    n.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + n.specularIntensityMapUv : "",
    n.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + n.transmissionMapUv : "",
    n.thicknessMapUv ? "#define THICKNESSMAP_UV " + n.thicknessMapUv : "",
    n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "",
    n.vertexNormals ? "#define HAS_NORMAL" : "",
    n.vertexColors ? "#define USE_COLOR" : "",
    n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    n.vertexUv1s ? "#define USE_UV1" : "",
    n.vertexUv2s ? "#define USE_UV2" : "",
    n.vertexUv3s ? "#define USE_UV3" : "",
    n.pointsUvs ? "#define USE_POINTS_UV" : "",
    n.flatShading ? "#define FLAT_SHADED" : "",
    n.skinning ? "#define USE_SKINNING" : "",
    n.morphTargets ? "#define USE_MORPHTARGETS" : "",
    n.morphNormals && n.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    n.morphColors ? "#define USE_MORPHCOLORS" : "",
    n.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + n.morphTextureStride : "",
    n.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + n.morphTargetsCount : "",
    n.doubleSided ? "#define DOUBLE_SIDED" : "",
    n.flipSided ? "#define FLIP_SIDED" : "",
    n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    n.shadowMapEnabled ? "#define " + v : "",
    n.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    n.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
    n.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "#ifdef USE_INSTANCING_MORPH",
    "	uniform sampler2D morphTexture;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(tt).join(`
`), d = [
    Gi(n),
    "#define SHADER_TYPE " + n.shaderType,
    "#define SHADER_NAME " + n.shaderName,
    T,
    n.useFog && n.fog ? "#define USE_FOG" : "",
    n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
    n.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    n.map ? "#define USE_MAP" : "",
    n.matcap ? "#define USE_MATCAP" : "",
    n.envMap ? "#define USE_ENVMAP" : "",
    n.envMap ? "#define " + S : "",
    n.envMap ? "#define " + C : "",
    n.envMap ? "#define " + P : "",
    n.envMapPMREM ? "#define ENVMAP_MAX_LOD " + n.envMapMaxLod + ".0" : "",
    n.envMapPMREM ? "#define ENVMAP_SIZE " + n.envMapSize + ".0" : "",
    n.lightMap ? "#define USE_LIGHTMAP" : "",
    n.aoMap ? "#define USE_AOMAP" : "",
    n.bumpMap ? "#define USE_BUMPMAP" : "",
    n.normalMap ? "#define USE_NORMALMAP" : "",
    n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    n.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "",
    n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    n.anisotropy ? "#define USE_ANISOTROPY" : "",
    n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    n.clearcoat ? "#define USE_CLEARCOAT" : "",
    n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    n.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "",
    n.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "",
    n.dispersion ? "#define USE_DISPERSION" : "",
    n.retroreflection ? "#define USE_RETROREFLECTION" : "",
    n.iridescence ? "#define USE_IRIDESCENCE" : "",
    n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    n.specularMap ? "#define USE_SPECULARMAP" : "",
    n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    n.metalnessMap ? "#define USE_METALNESSMAP" : "",
    n.alphaMap ? "#define USE_ALPHAMAP" : "",
    n.alphaTest ? "#define USE_ALPHATEST" : "",
    n.alphaHash ? "#define USE_ALPHAHASH" : "",
    n.sheen ? "#define USE_SHEEN" : "",
    n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    n.transmission ? "#define USE_TRANSMISSION" : "",
    n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "",
    n.vertexColors || n.instancingColor ? "#define USE_COLOR" : "",
    n.vertexAlphas || n.batchingColor ? "#define USE_COLOR_ALPHA" : "",
    n.vertexUv1s ? "#define USE_UV1" : "",
    n.vertexUv2s ? "#define USE_UV2" : "",
    n.vertexUv3s ? "#define USE_UV3" : "",
    n.pointsUvs ? "#define USE_POINTS_UV" : "",
    n.gradientMap ? "#define USE_GRADIENTMAP" : "",
    n.flatShading ? "#define FLAT_SHADED" : "",
    n.doubleSided ? "#define DOUBLE_SIDED" : "",
    n.flipSided ? "#define FLIP_SIDED" : "",
    n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    n.shadowMapEnabled ? "#define " + v : "",
    n.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    n.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    n.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
    n.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
    n.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    n.toneMapping !== 0 ? "#define TONE_MAPPING" : "",
    n.toneMapping !== 0 ? Ge.tonemapping_pars_fragment : "",
    n.toneMapping !== 0 ? ns("toneMapping", n.toneMapping) : "",
    n.dithering ? "#define DITHERING" : "",
    n.opaque ? "#define OPAQUE" : "",
    Ge.colorspace_pars_fragment,
    Jo("linearToOutputTexel", n.outputColorSpace),
    ts(),
    n.useDepthPacking ? "#define DEPTH_PACKING " + n.depthPacking : "",
    `
`
  ].filter(tt).join(`
`)), l = Qt(l), l = Oi(l, n), l = Fi(l, n), _ = Qt(_), _ = Oi(_, n), _ = Fi(_, n), l = Bi(l), _ = Bi(_), n.isRawShaderMaterial !== !0 && (u = `#version 300 es
`, F = [
    M,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + F, d = [
    "#define varying in",
    n.glslVersion === "300 es" ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    n.glslVersion === "300 es" ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + d);
  const A = u + F + l, B = u + d + _, E = Ui(a, a.VERTEX_SHADER, A), y = Ui(a, a.FRAGMENT_SHADER, B);
  a.attachShader(R, E), a.attachShader(R, y), n.index0AttributeName !== void 0 ? a.bindAttribLocation(R, 0, n.index0AttributeName) : n.hasPositionAttribute === !0 && a.bindAttribLocation(R, 0, "position"), a.linkProgram(R);
  function x(j) {
    if (e.debug.checkShaderErrors) {
      const q = a.getProgramInfoLog(R) || "", ie = a.getShaderInfoLog(E) || "", G = a.getShaderInfoLog(y) || "", Q = q.trim(), te = ie.trim(), ee = G.trim();
      let U = !0, fe = !0;
      if (a.getProgramParameter(R, a.LINK_STATUS) === !1)
        if (U = !1, typeof e.debug.onShaderError == "function") e.debug.onShaderError(a, R, E, y);
        else {
          const $ = Ii(a, E, "vertex"), re = Ii(a, y, "fragment");
          fn("WebGLProgram: Shader Error " + a.getError() + " - VALIDATE_STATUS " + a.getProgramParameter(R, a.VALIDATE_STATUS) + `

Material Name: ` + j.name + `
Material Type: ` + j.type + `

Program Info Log: ` + Q + `
` + $ + `
` + re);
        }
      else Q !== "" ? Je("WebGLProgram: Program Info Log:", Q) : (te === "" || ee === "") && (fe = !1);
      fe && (j.diagnostics = {
        runnable: U,
        programLog: Q,
        vertexShader: {
          log: te,
          prefix: F
        },
        fragmentShader: {
          log: ee,
          prefix: d
        }
      });
    }
    a.deleteShader(E), a.deleteShader(y), s = new xt(a, R), g = as(a, R);
  }
  let s;
  this.getUniforms = function() {
    return s === void 0 && x(this), s;
  };
  let g;
  this.getAttributes = function() {
    return g === void 0 && x(this), g;
  };
  let V = n.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return V === !1 && (V = a.getProgramParameter(R, Zo)), V;
  }, this.destroy = function() {
    i.releaseStatesOfProgram(this), a.deleteProgram(R), this.program = void 0;
  }, this.type = n.shaderType, this.name = n.shaderName, this.id = $o++, this.cacheKey = t, this.usedTimes = 1, this.program = R, this.vertexShader = E, this.fragmentShader = y, this;
}
var _s = 0, gs = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e, t, n) {
    const i = this._getShaderCacheForMaterial(e);
    return i.has(t) === !1 && (i.add(t), t.usedTimes++), i.has(n) === !1 && (i.add(n), n.usedTimes++), this;
  }
  remove(e) {
    const t = this.materialCache.get(e);
    for (const n of t)
      n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderStage(e) {
    return this._getShaderStage(e.vertexShader);
  }
  getFragmentShaderStage(e) {
    return this._getShaderStage(e.fragmentShader);
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    const t = this.materialCache;
    let n = t.get(e);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
  }
  _getShaderStage(e) {
    const t = this.shaderCache;
    let n = t.get(e);
    return n === void 0 && (n = new Ss(e), t.set(e, n)), n;
  }
}, Ss = class {
  constructor(e) {
    this.id = _s++, this.code = e, this.usedTimes = 0;
  }
};
function Ms(e) {
  return e === 1030 || e === 37490 || e === 36285;
}
function Es(e, t, n, i, a, r) {
  const l = new jr(), _ = new gs(), v = /* @__PURE__ */ new Set(), S = [], C = /* @__PURE__ */ new Map(), P = i.logarithmicDepthBuffer, M = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distance",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function T(s) {
    return v.add(s), s === 0 ? "uv" : `uv${s}`;
  }
  function R(s, g, V, j, q, ie) {
    const G = j.fog, Q = q.geometry, te = s.isMeshStandardMaterial || s.isMeshLambertMaterial || s.isMeshPhongMaterial ? j.environment : null, ee = s.isMeshStandardMaterial || s.isMeshLambertMaterial && !s.envMap || s.isMeshPhongMaterial && !s.envMap, U = t.get(s.envMap || te, ee), fe = M[s.type];
    let $ = i.precision;
    s.precision !== null && ($ = i.getMaxPrecision(s.precision), $ !== s.precision && Je("WebGLProgram.getParameters:", s.precision, "not supported, using", $, "instead."));
    const re = Q.morphAttributes.position || Q.morphAttributes.normal || Q.morphAttributes.color, Ce = re !== void 0 ? re.length : 0;
    let Ue = 0;
    Q.morphAttributes.position !== void 0 && (Ue = 1), Q.morphAttributes.normal !== void 0 && (Ue = 2), Q.morphAttributes.color !== void 0 && (Ue = 3);
    let le, pe, Te, De;
    if (fe) {
      const ue = Fn[fe];
      le = ue.vertexShader, pe = ue.fragmentShader;
    } else {
      le = s.vertexShader, pe = s.fragmentShader;
      const ue = _.getVertexShaderStage(s), Le = _.getFragmentShaderStage(s);
      _.update(s, ue, Le), Te = ue.id, De = Le.id;
    }
    const Ne = e.getRenderTarget(), Me = e.state.buffers.depth.getReversed(), He = q.isInstancedMesh === !0, ze = q.isBatchedMesh === !0, Se = !!s.map, Ze = !!s.matcap, on = !!U, Oe = on && U.isPMREMTexture === !0, ke = !!s.aoMap, tn = !!s.lightMap, Mn = !!s.bumpMap && s.wireframe === !1, en = !!s.normalMap, $e = !!s.displacementMap, sn = !!s.emissiveMap, Qe = !!s.metalnessMap, ln = !!s.roughnessMap, L = s.anisotropy > 0, pn = s.clearcoat > 0, Fe = s.diffuseRoughness > 0, cn = s.dispersion > 0, h = s.retroreflectivity > 0, W = s.iridescence > 0, I = s.sheen > 0, O = s.transmission > 0, se = L && !!s.anisotropyMap, c = pn && !!s.clearcoatMap, o = pn && !!s.clearcoatNormalMap, D = pn && !!s.clearcoatRoughnessMap, ne = Fe && !!s.diffuseRoughnessMap, Z = W && !!s.iridescenceMap, de = W && !!s.iridescenceThicknessMap, me = I && !!s.sheenColorMap, w = I && !!s.sheenRoughnessMap, m = !!s.specularMap, Y = !!s.specularColorMap, oe = !!s.specularIntensityMap, p = O && !!s.transmissionMap, X = O && !!s.thicknessMap, N = !!s.gradientMap, ae = !!s.alphaMap, he = s.alphaTest > 0, z = !!s.alphaHash, J = !!s.extensions;
    let ve = 0;
    s.toneMapped && (Ne === null || Ne.isXRRenderTarget === !0) && (ve = e.toneMapping);
    const be = Oe ? U.isCompressedCubeTexture ? U.image[0].mipmaps : U.mipmaps : null, _e = {
      shaderID: fe,
      shaderType: s.type,
      shaderName: s.name,
      vertexShader: le,
      fragmentShader: pe,
      defines: s.defines,
      customVertexShaderID: Te,
      customFragmentShaderID: De,
      isRawShaderMaterial: s.isRawShaderMaterial === !0,
      glslVersion: s.glslVersion,
      precision: $,
      batching: ze,
      batchingColor: ze && q._colorsTexture !== null,
      instancing: He,
      instancingColor: He && q.instanceColor !== null,
      instancingMorph: He && q.morphTexture !== null,
      outputColorSpace: Ne === null ? e.outputColorSpace : Ne.isXRRenderTarget === !0 ? Ne.texture.colorSpace : dn.workingColorSpace,
      alphaToCoverage: !!s.alphaToCoverage,
      map: Se,
      matcap: Ze,
      envMap: on,
      envMapMode: on && U.mapping,
      envMapPMREM: Oe,
      envMapMaxLod: Oe ? be.length - 1 : null,
      envMapSize: Oe ? be[0].width : null,
      aoMap: ke,
      lightMap: tn,
      bumpMap: Mn,
      normalMap: en,
      displacementMap: $e,
      emissiveMap: sn,
      normalMapObjectSpace: en && s.normalMapType === 1,
      normalMapTangentSpace: en && s.normalMapType === 0,
      packedNormalMap: en && s.normalMapType === 0 && Ms(s.normalMap.format),
      metalnessMap: Qe,
      roughnessMap: ln,
      anisotropy: L,
      anisotropyMap: se,
      clearcoat: pn,
      clearcoatMap: c,
      clearcoatNormalMap: o,
      clearcoatRoughnessMap: D,
      diffuseRoughness: Fe,
      diffuseRoughnessMap: ne,
      dispersion: cn,
      retroreflection: h,
      iridescence: W,
      iridescenceMap: Z,
      iridescenceThicknessMap: de,
      sheen: I,
      sheenColorMap: me,
      sheenRoughnessMap: w,
      specularMap: m,
      specularColorMap: Y,
      specularIntensityMap: oe,
      transmission: O,
      transmissionMap: p,
      thicknessMap: X,
      gradientMap: N,
      opaque: s.transparent === !1 && s.blending === 1 && s.alphaToCoverage === !1,
      alphaMap: ae,
      alphaTest: he,
      alphaHash: z,
      combine: s.combine,
      mapUv: Se && T(s.map.channel),
      aoMapUv: ke && T(s.aoMap.channel),
      lightMapUv: tn && T(s.lightMap.channel),
      bumpMapUv: Mn && T(s.bumpMap.channel),
      normalMapUv: en && T(s.normalMap.channel),
      displacementMapUv: $e && T(s.displacementMap.channel),
      emissiveMapUv: sn && T(s.emissiveMap.channel),
      metalnessMapUv: Qe && T(s.metalnessMap.channel),
      roughnessMapUv: ln && T(s.roughnessMap.channel),
      anisotropyMapUv: se && T(s.anisotropyMap.channel),
      clearcoatMapUv: c && T(s.clearcoatMap.channel),
      clearcoatNormalMapUv: o && T(s.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: D && T(s.clearcoatRoughnessMap.channel),
      diffuseRoughnessMapUv: ne && T(s.diffuseRoughnessMap.channel),
      iridescenceMapUv: Z && T(s.iridescenceMap.channel),
      iridescenceThicknessMapUv: de && T(s.iridescenceThicknessMap.channel),
      sheenColorMapUv: me && T(s.sheenColorMap.channel),
      sheenRoughnessMapUv: w && T(s.sheenRoughnessMap.channel),
      specularMapUv: m && T(s.specularMap.channel),
      specularColorMapUv: Y && T(s.specularColorMap.channel),
      specularIntensityMapUv: oe && T(s.specularIntensityMap.channel),
      transmissionMapUv: p && T(s.transmissionMap.channel),
      thicknessMapUv: X && T(s.thicknessMap.channel),
      alphaMapUv: ae && T(s.alphaMap.channel),
      vertexTangents: !!Q.attributes.tangent && (en || L),
      vertexNormals: !!Q.attributes.normal,
      vertexColors: s.vertexColors,
      vertexAlphas: s.vertexColors === !0 && !!Q.attributes.color && Q.attributes.color.itemSize === 4,
      pointsUvs: q.isPoints === !0 && !!Q.attributes.uv && (Se || ae),
      fog: !!G,
      useFog: s.fog === !0,
      fogExp2: !!G && G.isFogExp2,
      flatShading: s.wireframe === !1 && (s.flatShading === !0 || Q.attributes.normal === void 0 && en === !1 && (s.isMeshLambertMaterial || s.isMeshPhongMaterial || s.isMeshStandardMaterial || s.isMeshPhysicalMaterial)),
      sizeAttenuation: s.sizeAttenuation === !0,
      logarithmicDepthBuffer: P,
      reversedDepthBuffer: Me,
      skinning: q.isSkinnedMesh === !0,
      hasPositionAttribute: Q.attributes.position !== void 0,
      morphTargets: Q.morphAttributes.position !== void 0,
      morphNormals: Q.morphAttributes.normal !== void 0,
      morphColors: Q.morphAttributes.color !== void 0,
      morphTargetsCount: Ce,
      morphTextureStride: Ue,
      numSunLights: g.sun.length,
      numDirLights: g.directional.length,
      numPointLights: g.point.length,
      numSpotLights: g.spot.length,
      numSpotLightMaps: g.spotLightMap.length,
      numRectAreaLights: g.rectArea.length,
      numHemiLights: g.hemi.length,
      numSunLightShadows: g.sunShadowMap.length,
      numDirLightShadows: g.directionalShadowMap.length,
      numPointLightShadows: g.pointShadowMap.length,
      numSpotLightShadows: g.spotShadowMap.length,
      numSpotLightShadowsWithMaps: g.numSpotLightShadowsWithMaps,
      numLightProbeGrids: ie.filter((ue) => ue.texture !== null).length,
      numClippingPlanes: r.numPlanes,
      numClipIntersection: r.numIntersection,
      dithering: s.dithering,
      shadowMapEnabled: e.shadowMap.enabled && V.length > 0,
      shadowMapType: e.shadowMap.type,
      toneMapping: ve,
      decodeVideoTexture: Se && s.map.isVideoTexture === !0 && dn.getTransfer(s.map.colorSpace) === "srgb",
      decodeVideoTextureEmissive: sn && s.emissiveMap.isVideoTexture === !0 && dn.getTransfer(s.emissiveMap.colorSpace) === "srgb",
      premultipliedAlpha: s.premultipliedAlpha,
      doubleSided: s.side === 2,
      flipSided: s.side === 1,
      useDepthPacking: s.depthPacking >= 0,
      depthPacking: s.depthPacking || 0,
      index0AttributeName: s.index0AttributeName,
      extensionClipCullDistance: J && s.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (J && s.extensions.multiDraw === !0 || ze) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: s.customProgramCacheKey()
    };
    return _e.vertexUv1s = v.has(1), _e.vertexUv2s = v.has(2), _e.vertexUv3s = v.has(3), v.clear(), _e;
  }
  function F(s) {
    const g = [];
    if (s.shaderID ? g.push(s.shaderID) : (g.push(s.customVertexShaderID), g.push(s.customFragmentShaderID)), s.defines !== void 0) for (const V in s.defines)
      g.push(V), g.push(s.defines[V]);
    return s.isRawShaderMaterial === !1 && (d(g, s), u(g, s)), g.push(s.customProgramCacheKey), g.join();
  }
  function d(s, g) {
    s.push(g.precision), s.push(g.outputColorSpace), s.push(g.envMapMode), s.push(g.envMapPMREM), s.push(g.envMapMaxLod), s.push(g.envMapSize), s.push(g.mapUv), s.push(g.alphaMapUv), s.push(g.lightMapUv), s.push(g.aoMapUv), s.push(g.bumpMapUv), s.push(g.normalMapUv), s.push(g.displacementMapUv), s.push(g.emissiveMapUv), s.push(g.metalnessMapUv), s.push(g.roughnessMapUv), s.push(g.anisotropyMapUv), s.push(g.clearcoatMapUv), s.push(g.clearcoatNormalMapUv), s.push(g.clearcoatRoughnessMapUv), s.push(g.diffuseRoughnessMapUv), s.push(g.iridescenceMapUv), s.push(g.iridescenceThicknessMapUv), s.push(g.sheenColorMapUv), s.push(g.sheenRoughnessMapUv), s.push(g.specularMapUv), s.push(g.specularColorMapUv), s.push(g.specularIntensityMapUv), s.push(g.transmissionMapUv), s.push(g.thicknessMapUv), s.push(g.combine), s.push(g.fogExp2), s.push(g.sizeAttenuation), s.push(g.morphTargetsCount), s.push(g.numSunLights), s.push(g.numDirLights), s.push(g.numPointLights), s.push(g.numSpotLights), s.push(g.numSpotLightMaps), s.push(g.numHemiLights), s.push(g.numRectAreaLights), s.push(g.numSunLightShadows), s.push(g.numDirLightShadows), s.push(g.numPointLightShadows), s.push(g.numSpotLightShadows), s.push(g.numSpotLightShadowsWithMaps), s.push(g.numLightProbeGrids), s.push(g.shadowMapType), s.push(g.toneMapping), s.push(g.numClippingPlanes), s.push(g.numClipIntersection), s.push(g.depthPacking);
  }
  function u(s, g) {
    l.disableAll(), g.instancing && l.enable(0), g.instancingColor && l.enable(1), g.instancingMorph && l.enable(2), g.matcap && l.enable(3), g.envMap && l.enable(4), g.normalMapObjectSpace && l.enable(5), g.normalMapTangentSpace && l.enable(6), g.clearcoat && l.enable(7), g.iridescence && l.enable(8), g.alphaTest && l.enable(9), g.vertexColors && l.enable(10), g.vertexAlphas && l.enable(11), g.vertexUv1s && l.enable(12), g.vertexUv2s && l.enable(13), g.vertexUv3s && l.enable(14), g.vertexTangents && l.enable(15), g.anisotropy && l.enable(16), g.alphaHash && l.enable(17), g.batching && l.enable(18), g.dispersion && l.enable(19), g.retroreflection && l.enable(24), g.diffuseRoughness && l.enable(25), g.batchingColor && l.enable(20), g.gradientMap && l.enable(21), g.packedNormalMap && l.enable(22), g.vertexNormals && l.enable(23), s.push(l.mask), l.disableAll(), g.fog && l.enable(0), g.useFog && l.enable(1), g.flatShading && l.enable(2), g.logarithmicDepthBuffer && l.enable(3), g.reversedDepthBuffer && l.enable(4), g.skinning && l.enable(5), g.morphTargets && l.enable(6), g.morphNormals && l.enable(7), g.morphColors && l.enable(8), g.premultipliedAlpha && l.enable(9), g.shadowMapEnabled && l.enable(10), g.doubleSided && l.enable(11), g.flipSided && l.enable(12), g.useDepthPacking && l.enable(13), g.dithering && l.enable(14), g.transmission && l.enable(15), g.sheen && l.enable(16), g.opaque && l.enable(17), g.pointsUvs && l.enable(18), g.decodeVideoTexture && l.enable(19), g.decodeVideoTextureEmissive && l.enable(20), g.alphaToCoverage && l.enable(21), g.numLightProbeGrids > 0 && l.enable(22), g.hasPositionAttribute && l.enable(23), s.push(l.mask);
  }
  function A(s) {
    const g = M[s.type];
    let V;
    if (g) {
      const j = Fn[g];
      V = oa.clone(j.uniforms);
    } else V = s.uniforms;
    return V;
  }
  function B(s, g) {
    let V = C.get(g);
    return V !== void 0 ? ++V.usedTimes : (V = new vs(e, g, s, a), S.push(V), C.set(g, V)), V;
  }
  function E(s) {
    if (--s.usedTimes === 0) {
      const g = S.indexOf(s);
      S[g] = S[S.length - 1], S.pop(), C.delete(s.cacheKey), s.destroy();
    }
  }
  function y(s) {
    _.remove(s);
  }
  function x() {
    _.dispose();
  }
  return {
    getParameters: R,
    getProgramCacheKey: F,
    getUniforms: A,
    acquireProgram: B,
    releaseProgram: E,
    releaseShaderCache: y,
    programs: S,
    dispose: x
  };
}
function Ts() {
  let e = /* @__PURE__ */ new WeakMap();
  function t(l) {
    return e.has(l);
  }
  function n(l) {
    let _ = e.get(l);
    return _ === void 0 && (_ = {}, e.set(l, _)), _;
  }
  function i(l) {
    e.delete(l);
  }
  function a(l, _, v) {
    e.get(l)[_] = v;
  }
  function r() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: t,
    get: n,
    remove: i,
    update: a,
    dispose: r
  };
}
function xs(e, t) {
  return e.groupOrder !== t.groupOrder ? e.groupOrder - t.groupOrder : e.renderOrder !== t.renderOrder ? e.renderOrder - t.renderOrder : e.material.id !== t.material.id ? e.material.id - t.material.id : e.materialVariant !== t.materialVariant ? e.materialVariant - t.materialVariant : e.z !== t.z ? e.z - t.z : e.id - t.id;
}
function Hi(e, t) {
  return e.groupOrder !== t.groupOrder ? e.groupOrder - t.groupOrder : e.renderOrder !== t.renderOrder ? e.renderOrder - t.renderOrder : e.z !== t.z ? t.z - e.z : e.id - t.id;
}
function Vi() {
  const e = [];
  let t = 0;
  const n = [], i = [], a = [];
  function r() {
    t = 0, n.length = 0, i.length = 0, a.length = 0;
  }
  function l(M) {
    let T = 0;
    return M.isInstancedMesh && (T += 2), M.isSkinnedMesh && (T += 1), T;
  }
  function _(M, T, R, F, d, u) {
    let A = e[t];
    return A === void 0 ? (A = {
      id: M.id,
      object: M,
      geometry: T,
      material: R,
      materialVariant: l(M),
      groupOrder: F,
      renderOrder: M.renderOrder,
      z: d,
      group: u
    }, e[t] = A) : (A.id = M.id, A.object = M, A.geometry = T, A.material = R, A.materialVariant = l(M), A.groupOrder = F, A.renderOrder = M.renderOrder, A.z = d, A.group = u), t++, A;
  }
  function v(M, T, R, F, d, u, A) {
    A.reversedDepth === !0 && (d = -d);
    const B = _(M, T, R, F, d, u);
    R.transmission > 0 ? i.push(B) : R.transparent === !0 ? a.push(B) : n.push(B);
  }
  function S(M, T, R, F, d, u) {
    const A = _(M, T, R, F, d, u);
    R.transmission > 0 ? i.unshift(A) : R.transparent === !0 ? a.unshift(A) : n.unshift(A);
  }
  function C(M, T) {
    n.length > 1 && n.sort(M || xs), i.length > 1 && i.sort(T || Hi), a.length > 1 && a.sort(T || Hi);
  }
  function P() {
    for (let M = t, T = e.length; M < T; M++) {
      const R = e[M];
      if (R.id === null) break;
      R.id = null, R.object = null, R.geometry = null, R.material = null, R.group = null;
    }
  }
  return {
    opaque: n,
    transmissive: i,
    transparent: a,
    init: r,
    push: v,
    unshift: S,
    finish: P,
    sort: C
  };
}
function As() {
  let e = /* @__PURE__ */ new WeakMap();
  function t(i, a) {
    const r = e.get(i);
    let l;
    return r === void 0 ? (l = new Vi(), e.set(i, [l])) : a >= r.length ? (l = new Vi(), r.push(l)) : l = r[a], l;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: n
  };
}
function Rs() {
  const e = {};
  return { get: function(t) {
    if (e[t.id] !== void 0) return e[t.id];
    let n;
    switch (t.type) {
      case "SunLight":
      case "DirectionalLight":
        n = {
          direction: new we(),
          color: new an()
        };
        break;
      case "SpotLight":
        n = {
          position: new we(),
          direction: new we(),
          color: new an(),
          distance: 0,
          coneCos: 0,
          penumbraCos: 0,
          decay: 0
        };
        break;
      case "PointLight":
        n = {
          position: new we(),
          color: new an(),
          distance: 0,
          decay: 0
        };
        break;
      case "HemisphereLight":
        n = {
          direction: new we(),
          skyColor: new an(),
          groundColor: new an()
        };
        break;
      case "RectAreaLight":
        n = {
          color: new an(),
          position: new we(),
          halfWidth: new we(),
          halfHeight: new we()
        };
    }
    return e[t.id] = n, n;
  } };
}
function ws() {
  const e = {};
  return { get: function(t) {
    if (e[t.id] !== void 0) return e[t.id];
    let n;
    switch (t.type) {
      case "SunLight":
      case "DirectionalLight":
        n = {
          shadowIntensity: 1,
          shadowBias: 0,
          shadowNormalBias: 0,
          shadowRadius: 1,
          shadowMapSize: new hn()
        };
        break;
      case "SpotLight":
        n = {
          shadowIntensity: 1,
          shadowBias: 0,
          shadowNormalBias: 0,
          shadowRadius: 1,
          shadowMapSize: new hn()
        };
        break;
      case "PointLight":
        n = {
          shadowIntensity: 1,
          shadowBias: 0,
          shadowNormalBias: 0,
          shadowRadius: 1,
          shadowMapSize: new hn(),
          shadowCameraNear: 1,
          shadowCameraFar: 1e3
        };
    }
    return e[t.id] = n, n;
  } };
}
var bs = 0;
function Cs(e, t) {
  return (t.castShadow ? 2 : 0) - (e.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (e.map ? 1 : 0);
}
function Ps(e) {
  const t = new Rs(), n = ws(), i = {
    version: 0,
    hash: {
      sunLength: -1,
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numSunShadows: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1
    },
    ambient: [
      0,
      0,
      0
    ],
    sun: [],
    sunShadow: [],
    sunShadowMap: [],
    sunShadowMatrix: [],
    sunShadowCascade: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0
  }, a = new we(), r = new Kn(), l = new Kn();
  function _(S) {
    let C = 0, P = 0, M = 0, T = 0, R = 0, F = 0, d = 0, u = 0, A = 0, B = 0, E = 0, y = 0, x = 0, s = 0, g = 0, V = 0;
    S.sort(Cs);
    for (let q = 0, ie = S.length; q < ie; q++) {
      const G = S[q], Q = G.color, te = G.intensity, ee = G.distance;
      let U = null;
      if (G.shadow && G.shadow.map && (G.shadow.map.texture.format === 1030 ? U = G.shadow.map.texture : U = G.shadow.map.depthTexture || G.shadow.map.texture), G.isAmbientLight)
        C += Q.r * te, P += Q.g * te, M += Q.b * te;
      else if (G.isSunLight) {
        const fe = t.get(G);
        if (fe.color.copy(G.color).multiplyScalar(G.intensity), G.castShadow) {
          const $ = G.shadow, re = n.get(G);
          re.shadowIntensity = $.intensity, re.shadowBias = $.bias, re.shadowNormalBias = $.normalBias, re.shadowRadius = $.radius, re.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()), i.sunShadow[R] = re, i.sunShadowMap[R] = U;
          const Ce = $.getViewportCount();
          for (let Ue = 0; Ue < Ce; Ue++)
            i.sunShadowMatrix[F + Ue] = $.getMatrix(Ue), i.sunShadowCascade[F + Ue] = $._cascadeData[Ue];
          F += Ce, R++;
        }
        i.sun[T] = fe, T++;
      } else if (G.isDirectionalLight) {
        const fe = t.get(G);
        if (fe.color.copy(G.color).multiplyScalar(G.intensity), G.castShadow) {
          const $ = G.shadow, re = n.get(G);
          re.shadowIntensity = $.intensity, re.shadowBias = $.bias, re.shadowNormalBias = $.normalBias, re.shadowRadius = $.radius, re.shadowMapSize = $.mapSize, i.directionalShadow[d] = re, i.directionalShadowMap[d] = U, i.directionalShadowMatrix[d] = G.shadow.matrix, y++;
        }
        i.directional[d] = fe, d++;
      } else if (G.isSpotLight) {
        const fe = t.get(G);
        fe.position.setFromMatrixPosition(G.matrixWorld), fe.color.copy(Q).multiplyScalar(te), fe.distance = ee, fe.coneCos = Math.cos(G.angle), fe.penumbraCos = Math.cos(G.angle * (1 - G.penumbra)), fe.decay = G.decay, i.spot[A] = fe;
        const $ = G.shadow;
        if (G.map && (i.spotLightMap[g] = G.map, g++, $.updateMatrices(G), G.castShadow && V++), i.spotLightMatrix[A] = $.matrix, G.castShadow) {
          const re = n.get(G);
          re.shadowIntensity = $.intensity, re.shadowBias = $.bias, re.shadowNormalBias = $.normalBias, re.shadowRadius = $.radius, re.shadowMapSize = $.mapSize, i.spotShadow[A] = re, i.spotShadowMap[A] = U, s++;
        }
        A++;
      } else if (G.isRectAreaLight) {
        const fe = t.get(G);
        fe.color.copy(Q).multiplyScalar(te), fe.halfWidth.set(G.width * 0.5, 0, 0), fe.halfHeight.set(0, G.height * 0.5, 0), i.rectArea[B] = fe, B++;
      } else if (G.isPointLight) {
        const fe = t.get(G);
        if (fe.color.copy(G.color).multiplyScalar(G.intensity), fe.distance = G.distance, fe.decay = G.decay, G.castShadow) {
          const $ = G.shadow, re = n.get(G);
          re.shadowIntensity = $.intensity, re.shadowBias = $.bias, re.shadowNormalBias = $.normalBias, re.shadowRadius = $.radius, re.shadowMapSize = $.mapSize, re.shadowCameraNear = $.camera.near, re.shadowCameraFar = $.camera.far, i.pointShadow[u] = re, i.pointShadowMap[u] = U, i.pointShadowMatrix[u] = G.shadow.matrix, x++;
        }
        i.point[u] = fe, u++;
      } else if (G.isHemisphereLight) {
        const fe = t.get(G);
        fe.skyColor.copy(G.color).multiplyScalar(te), fe.groundColor.copy(G.groundColor).multiplyScalar(te), i.hemi[E] = fe, E++;
      }
    }
    B > 0 && (e.has("OES_texture_float_linear") === !0 ? (i.rectAreaLTC1 = Ae.LTC_FLOAT_1, i.rectAreaLTC2 = Ae.LTC_FLOAT_2) : (i.rectAreaLTC1 = Ae.LTC_HALF_1, i.rectAreaLTC2 = Ae.LTC_HALF_2)), i.ambient[0] = C, i.ambient[1] = P, i.ambient[2] = M;
    const j = i.hash;
    (j.sunLength !== T || j.directionalLength !== d || j.pointLength !== u || j.spotLength !== A || j.rectAreaLength !== B || j.hemiLength !== E || j.numSunShadows !== R || j.numDirectionalShadows !== y || j.numPointShadows !== x || j.numSpotShadows !== s || j.numSpotMaps !== g) && (i.sun.length = T, i.directional.length = d, i.spot.length = A, i.rectArea.length = B, i.point.length = u, i.hemi.length = E, i.sunShadow.length = R, i.sunShadowMap.length = R, i.sunShadowMatrix.length = F, i.sunShadowCascade.length = F, i.directionalShadow.length = y, i.directionalShadowMap.length = y, i.directionalShadowMatrix.length = y, i.pointShadow.length = x, i.pointShadowMap.length = x, i.pointShadowMatrix.length = x, i.spotShadow.length = s, i.spotShadowMap.length = s, i.spotLightMatrix.length = s + g - V, i.spotLightMap.length = g, i.numSpotLightShadowsWithMaps = V, j.sunLength = T, j.directionalLength = d, j.pointLength = u, j.spotLength = A, j.rectAreaLength = B, j.hemiLength = E, j.numSunShadows = R, j.numDirectionalShadows = y, j.numPointShadows = x, j.numSpotShadows = s, j.numSpotMaps = g, i.version = bs++);
  }
  function v(S, C) {
    let P = 0, M = 0, T = 0, R = 0, F = 0, d = 0;
    const u = C.matrixWorldInverse;
    for (let A = 0, B = S.length; A < B; A++) {
      const E = S[A];
      if (E.isSunLight) {
        const y = i.sun[P];
        y.direction.setFromMatrixPosition(E.matrixWorld), y.direction.transformDirection(u), P++;
      } else if (E.isDirectionalLight) {
        const y = i.directional[M];
        y.direction.setFromMatrixPosition(E.matrixWorld), a.setFromMatrixPosition(E.target.matrixWorld), y.direction.sub(a), y.direction.transformDirection(u), M++;
      } else if (E.isSpotLight) {
        const y = i.spot[R];
        y.position.setFromMatrixPosition(E.matrixWorld), y.position.applyMatrix4(u), y.direction.setFromMatrixPosition(E.matrixWorld), a.setFromMatrixPosition(E.target.matrixWorld), y.direction.sub(a), y.direction.transformDirection(u), R++;
      } else if (E.isRectAreaLight) {
        const y = i.rectArea[F];
        y.position.setFromMatrixPosition(E.matrixWorld), y.position.applyMatrix4(u), l.identity(), r.copy(E.matrixWorld), r.premultiply(u), l.extractRotation(r), y.halfWidth.set(E.width * 0.5, 0, 0), y.halfHeight.set(0, E.height * 0.5, 0), y.halfWidth.applyMatrix4(l), y.halfHeight.applyMatrix4(l), F++;
      } else if (E.isPointLight) {
        const y = i.point[T];
        y.position.setFromMatrixPosition(E.matrixWorld), y.position.applyMatrix4(u), T++;
      } else if (E.isHemisphereLight) {
        const y = i.hemi[d];
        y.direction.setFromMatrixPosition(E.matrixWorld), y.direction.transformDirection(u), d++;
      }
    }
  }
  return {
    setup: _,
    setupView: v,
    state: i
  };
}
function zi(e) {
  const t = new Ps(e), n = [], i = [], a = [];
  function r(P) {
    C.camera = P, n.length = 0, i.length = 0, a.length = 0;
  }
  function l(P) {
    P.isLightProbeGrid ? a.push(P) : n.push(P);
  }
  function _(P) {
    i.push(P);
  }
  function v() {
    t.setup(n), a.sort((P, M) => P.priority - M.priority || P.id - M.id);
  }
  function S(P) {
    t.setupView(n, P);
  }
  const C = {
    lightsArray: n,
    shadowsArray: i,
    lightProbeGridArray: a,
    camera: null,
    lights: t,
    transmissionRenderTarget: {},
    textureUnits: 0
  };
  return {
    init: r,
    state: C,
    setupLights: v,
    setupLightsView: S,
    pushLight: l,
    pushShadow: _
  };
}
function Ls(e) {
  let t = /* @__PURE__ */ new WeakMap();
  function n(a, r = 0) {
    const l = t.get(a);
    let _;
    return l === void 0 ? (_ = new zi(e), t.set(a, [_])) : r >= l.length ? (_ = new zi(e), l.push(_)) : _ = l[r], _;
  }
  function i() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: i
  };
}
var ys = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Ds = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`, Us = [
  /* @__PURE__ */ new we(1, 0, 0),
  /* @__PURE__ */ new we(-1, 0, 0),
  /* @__PURE__ */ new we(0, 1, 0),
  /* @__PURE__ */ new we(0, -1, 0),
  /* @__PURE__ */ new we(0, 0, 1),
  /* @__PURE__ */ new we(0, 0, -1)
], Ns = [
  /* @__PURE__ */ new we(0, -1, 0),
  /* @__PURE__ */ new we(0, -1, 0),
  /* @__PURE__ */ new we(0, 0, 1),
  /* @__PURE__ */ new we(0, 0, -1),
  /* @__PURE__ */ new we(0, -1, 0),
  /* @__PURE__ */ new we(0, -1, 0)
], ki = /* @__PURE__ */ new Kn(), nt = /* @__PURE__ */ new we(), Ot = /* @__PURE__ */ new we();
function Is(e, t, n) {
  let i = new sr();
  const a = new hn(), r = new hn(), l = new Cn(), _ = new ma(), v = new ga(), S = {}, C = n.maxTextureSize, P = {
    0: 1,
    1: 0,
    2: 2
  }, M = new kn({
    defines: { VSM_SAMPLES: 8 },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new hn() },
      radius: { value: 4 }
    },
    vertexShader: ys,
    fragmentShader: Ds
  }), T = M.clone();
  T.defines.HORIZONTAL_PASS = 1;
  const R = new ot();
  R.setAttribute("position", new rt(new Float32Array([
    -1,
    -1,
    0.5,
    3,
    -1,
    0.5,
    -1,
    3,
    0.5
  ]), 3));
  const F = new yn(R, M), d = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let u = this.type;
  this.render = function(x, s, g) {
    if (d.enabled === !1 || d.autoUpdate === !1 && d.needsUpdate === !1 || x.length === 0) return;
    this.type === 2 && (Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = 1);
    const V = e.getRenderTarget(), j = e.getActiveCubeFace(), q = e.getActiveMipmapLevel(), ie = e.state;
    ie.setBlending(0), ie.buffers.depth.getReversed() === !0 ? ie.buffers.color.setClear(0, 0, 0, 0) : ie.buffers.color.setClear(1, 1, 1, 1), ie.buffers.depth.setTest(!0), ie.setScissorTest(!1);
    const G = u !== this.type;
    G && s.traverse(function(Q) {
      Q.material && (Array.isArray(Q.material) ? Q.material.forEach((te) => te.needsUpdate = !0) : Q.material.needsUpdate = !0);
    });
    for (let Q = 0, te = x.length; Q < te; Q++) {
      const ee = x[Q], U = ee.shadow;
      if (U === void 0) {
        Je("WebGLShadowMap:", ee, "has no shadow.");
        continue;
      }
      if (U.autoUpdate === !1 && U.needsUpdate === !1) continue;
      a.copy(U.mapSize);
      const fe = U.getFrameExtents();
      a.multiply(fe), r.copy(U.mapSize), (a.x > C || a.y > C) && (a.x > C && (r.x = Math.floor(C / fe.x), a.x = r.x * fe.x, U.mapSize.x = r.x), a.y > C && (r.y = Math.floor(C / fe.y), a.y = r.y * fe.y, U.mapSize.y = r.y));
      const $ = e.state.buffers.depth.getReversed();
      if (U.camera._reversedDepth = $, U.map === null || G === !0) {
        if (U.map !== null && (U.map.depthTexture !== null && (U.map.depthTexture.dispose(), U.map.depthTexture = null), U.map.dispose()), this.type === 3) {
          if (ee.isPointLight) {
            Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          U.map = new Ln(a.x, a.y, {
            format: Xt,
            type: Gn,
            minFilter: Bn,
            magFilter: Bn,
            generateMipmaps: !1
          }), U.map.texture.name = ee.name + ".shadowMap", U.map.depthTexture = new at(a.x, a.y, or), U.map.depthTexture.name = ee.name + ".shadowMapDepth", U.map.depthTexture.format = Kt, U.map.depthTexture.compareFunction = null, U.map.depthTexture.minFilter = qn, U.map.depthTexture.magFilter = qn;
        } else
          ee.isPointLight ? (U.map = new ii(a.x), U.map.depthTexture = new dr(a.x, Rt)) : (U.map = new Ln(a.x, a.y), U.map.depthTexture = new at(a.x, a.y, Rt)), U.map.depthTexture.name = ee.name + ".shadowMap", U.map.depthTexture.format = Kt, this.type === 1 ? (U.map.depthTexture.compareFunction = $ ? 518 : 515, U.map.depthTexture.minFilter = Bn, U.map.depthTexture.magFilter = Bn) : (U.map.depthTexture.compareFunction = null, U.map.depthTexture.minFilter = qn, U.map.depthTexture.magFilter = qn);
        U.camera.updateProjectionMatrix();
      }
      U.map.isWebGLCubeRenderTarget !== !0 && (U.map.width !== a.x || U.map.height !== a.y) && U.map.setSize(a.x, a.y);
      const re = U.map.isWebGLCubeRenderTarget ? 6 : U.getViewportCount();
      ee.isPointLight !== !0 && U.updateMatrices(ee, g);
      const Ce = (U.camera.layers.mask & 4294967294) !== 0 ? U.camera.layers : g.layers;
      for (let Ue = 0; Ue < re; Ue++) {
        const le = U.getCamera(Ue);
        if (ee.isPointLight) {
          const pe = U.camera, Te = U.matrix, De = ee.distance || pe.far;
          De !== pe.far && (pe.far = De, pe.updateProjectionMatrix()), nt.setFromMatrixPosition(ee.matrixWorld), pe.position.copy(nt), Ot.copy(pe.position), Ot.add(Us[Ue]), pe.up.copy(Ns[Ue]), pe.lookAt(Ot), pe.updateMatrixWorld(), Te.makeTranslation(-nt.x, -nt.y, -nt.z), ki.multiplyMatrices(pe.projectionMatrix, pe.matrixWorldInverse), U._frustum.setFromProjectionMatrix(ki, pe.coordinateSystem, pe.reversedDepth);
        }
        if (U.map.isWebGLCubeRenderTarget)
          e.setRenderTarget(U.map, Ue), e.clear();
        else {
          Ue === 0 && (e.setRenderTarget(U.map), e.clear());
          const pe = U.getViewport(Ue);
          l.set(r.x * pe.x, r.y * pe.y, r.x * pe.z, r.y * pe.w), ie.viewport(l);
        }
        i = U.getFrustum(Ue), E(s, g, le, ee, Ce, this.type);
      }
      U.isPointLightShadow !== !0 && this.type === 3 && A(U, g), U.needsUpdate = !1;
    }
    u = this.type, d.needsUpdate = !1, e.setRenderTarget(V, j, q);
  };
  function A(x, s) {
    const g = t.update(F);
    M.defines.VSM_SAMPLES !== x.blurSamples && (M.defines.VSM_SAMPLES = x.blurSamples, T.defines.VSM_SAMPLES = x.blurSamples, M.needsUpdate = !0, T.needsUpdate = !0), x.mapPass === null ? x.mapPass = new Ln(a.x, a.y, {
      format: Xt,
      type: Gn
    }) : (x.mapPass.width !== x.map.width || x.mapPass.height !== x.map.height) && x.mapPass.setSize(x.map.width, x.map.height), M.uniforms.shadow_pass.value = x.map.depthTexture, M.uniforms.resolution.value.set(x.map.width, x.map.height), M.uniforms.radius.value = x.radius, e.setRenderTarget(x.mapPass), e.clear(), e.renderBufferDirect(s, null, g, M, F, null), T.uniforms.shadow_pass.value = x.mapPass.texture, T.uniforms.resolution.value.set(x.map.width, x.map.height), T.uniforms.radius.value = x.radius, e.setRenderTarget(x.map), e.clear(), e.renderBufferDirect(s, null, g, T, F, null);
  }
  function B(x, s, g, V) {
    let j = null;
    const q = g.isPointLight === !0 ? x.customDistanceMaterial : x.customDepthMaterial;
    if (q !== void 0) j = q;
    else if (j = g.isPointLight === !0 ? v : _, e.localClippingEnabled && s.clipShadows === !0 && Array.isArray(s.clippingPlanes) && s.clippingPlanes.length !== 0 || s.displacementMap && s.displacementScale !== 0 || s.alphaMap && s.alphaTest > 0 || s.map && s.alphaTest > 0 || s.alphaToCoverage === !0) {
      const ie = j.uuid, G = s.uuid;
      let Q = S[ie];
      Q === void 0 && (Q = {}, S[ie] = Q);
      let te = Q[G];
      te === void 0 && (te = j.clone(), Q[G] = te, s.addEventListener("dispose", y)), j = te;
    }
    if (j.visible = s.visible, j.wireframe = s.wireframe, V === 3 ? j.side = s.shadowSide !== null ? s.shadowSide : s.side : j.side = s.shadowSide !== null ? s.shadowSide : P[s.side], j.alphaMap = s.alphaMap, j.alphaTest = s.alphaToCoverage === !0 ? 0.5 : s.alphaTest, j.map = s.map, j.clipShadows = s.clipShadows, j.clippingPlanes = s.clippingPlanes, j.clipIntersection = s.clipIntersection, j.displacementMap = s.displacementMap, j.displacementScale = s.displacementScale, j.displacementBias = s.displacementBias, j.wireframeLinewidth = s.wireframeLinewidth, j.linewidth = s.linewidth, g.isPointLight === !0 && j.isMeshDistanceMaterial === !0) {
      const ie = e.properties.get(j);
      ie.light = g;
    }
    return j;
  }
  function E(x, s, g, V, j, q) {
    if (x.visible === !1) return;
    if (x.layers.test(j) && (x.isMesh || x.isLine || x.isPoints) && (x.castShadow || x.receiveShadow && q === 3) && (!x.frustumCulled || x.intersectsFrustum(i))) {
      x.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse, x.matrixWorld);
      const G = t.update(x), Q = x.material;
      if (Array.isArray(Q)) {
        const te = G.groups;
        for (let ee = 0, U = te.length; ee < U; ee++) {
          const fe = te[ee], $ = Q[fe.materialIndex];
          if ($ && $.visible) {
            const re = B(x, $, V, q);
            x.onBeforeShadow(e, x, s, g, G, re, fe), e.renderBufferDirect(g, null, G, re, x, fe), x.onAfterShadow(e, x, s, g, G, re, fe);
          }
        }
      } else if (Q.visible) {
        const te = B(x, Q, V, q);
        x.onBeforeShadow(e, x, s, g, G, te, null), e.renderBufferDirect(g, null, G, te, x, null), x.onAfterShadow(e, x, s, g, G, te, null);
      }
    }
    const ie = x.children;
    for (let G = 0, Q = ie.length; G < Q; G++) E(ie[G], s, g, V, j, q);
  }
  function y(x) {
    x.target.removeEventListener("dispose", y);
    for (const s in S) {
      const g = S[s], V = x.target.uuid;
      V in g && (g[V].dispose(), delete g[V]);
    }
  }
}
function Os(e, t) {
  function n() {
    let p = !1;
    const X = new Cn();
    let N = null;
    const ae = new Cn(0, 0, 0, 0);
    return {
      setMask: function(he) {
        N !== he && !p && (e.colorMask(he, he, he, he), N = he);
      },
      setLocked: function(he) {
        p = he;
      },
      setClear: function(he, z, J, ve, be) {
        be === !0 && (he *= ve, z *= ve, J *= ve), X.set(he, z, J, ve), ae.equals(X) === !1 && (e.clearColor(he, z, J, ve), ae.copy(X));
      },
      reset: function() {
        p = !1, N = null, ae.set(-1, 0, 0, 0);
      }
    };
  }
  function i() {
    let p = !1, X = !1, N = null, ae = null, he = null;
    return {
      setReversed: function(z) {
        if (X !== z) {
          const J = t.get("EXT_clip_control");
          z ? J.clipControlEXT(J.LOWER_LEFT_EXT, J.ZERO_TO_ONE_EXT) : J.clipControlEXT(J.LOWER_LEFT_EXT, J.NEGATIVE_ONE_TO_ONE_EXT), X = z;
          const ve = he;
          he = null, this.setClear(ve);
        }
      },
      getReversed: function() {
        return X;
      },
      setTest: function(z) {
        z ? Me(e.DEPTH_TEST) : He(e.DEPTH_TEST);
      },
      setMask: function(z) {
        N !== z && !p && (e.depthMask(z), N = z);
      },
      setFunc: function(z) {
        if (X && (z = ia[z]), ae !== z) {
          switch (z) {
            case 0:
              e.depthFunc(e.NEVER);
              break;
            case 1:
              e.depthFunc(e.ALWAYS);
              break;
            case 2:
              e.depthFunc(e.LESS);
              break;
            case 3:
              e.depthFunc(e.LEQUAL);
              break;
            case 4:
              e.depthFunc(e.EQUAL);
              break;
            case 5:
              e.depthFunc(e.GEQUAL);
              break;
            case 6:
              e.depthFunc(e.GREATER);
              break;
            case 7:
              e.depthFunc(e.NOTEQUAL);
              break;
            default:
              e.depthFunc(e.LEQUAL);
          }
          ae = z;
        }
      },
      setLocked: function(z) {
        p = z;
      },
      setClear: function(z) {
        he !== z && (he = z, X && (z = 1 - z), e.clearDepth(z));
      },
      reset: function() {
        p = !1, N = null, ae = null, he = null, X = !1;
      }
    };
  }
  function a() {
    let p = !1, X = null, N = null, ae = null, he = null, z = null, J = null, ve = null, be = null;
    return {
      setTest: function(_e) {
        p || (_e ? Me(e.STENCIL_TEST) : He(e.STENCIL_TEST));
      },
      setMask: function(_e) {
        X !== _e && !p && (e.stencilMask(_e), X = _e);
      },
      setFunc: function(_e, ue, Le) {
        (N !== _e || ae !== ue || he !== Le) && (e.stencilFunc(_e, ue, Le), N = _e, ae = ue, he = Le);
      },
      setOp: function(_e, ue, Le) {
        (z !== _e || J !== ue || ve !== Le) && (e.stencilOp(_e, ue, Le), z = _e, J = ue, ve = Le);
      },
      setLocked: function(_e) {
        p = _e;
      },
      setClear: function(_e) {
        be !== _e && (e.clearStencil(_e), be = _e);
      },
      reset: function() {
        p = !1, X = null, N = null, ae = null, he = null, z = null, J = null, ve = null, be = null;
      }
    };
  }
  const r = new n(), l = new i(), _ = new a();
  let v = {};
  const S = /* @__PURE__ */ new WeakMap();
  let C = {}, P = {}, M = {}, T = /* @__PURE__ */ new WeakMap(), R = [], F = null, d = !1, u = null, A = null, B = null, E = null, y = null, x = null, s = null, g = new an(0, 0, 0), V = 0, j = !1, q = null, ie = null, G = null, Q = null, te = null;
  const ee = e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let U = !1, fe = 0;
  const $ = e.getParameter(e.VERSION);
  $.indexOf("WebGL") !== -1 ? (fe = parseFloat(/^WebGL (\d)/.exec($)[1]), U = fe >= 1) : $.indexOf("OpenGL ES") !== -1 && (fe = parseFloat(/^OpenGL ES (\d)/.exec($)[1]), U = fe >= 2);
  let re = null, Ce = {};
  const Ue = e.getParameter(e.SCISSOR_BOX), le = e.getParameter(e.VIEWPORT), pe = new Cn().fromArray(Ue), Te = new Cn().fromArray(le);
  function De(p, X, N, ae) {
    const he = /* @__PURE__ */ new Uint8Array(4), z = e.createTexture();
    e.bindTexture(p, z), e.texParameteri(p, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(p, e.TEXTURE_MAG_FILTER, e.NEAREST);
    for (let J = 0; J < N; J++) p === e.TEXTURE_3D || p === e.TEXTURE_2D_ARRAY ? e.texImage3D(X, 0, e.RGBA, 1, 1, ae, 0, e.RGBA, e.UNSIGNED_BYTE, he) : e.texImage2D(X + J, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, he);
    return z;
  }
  const Ne = {};
  Ne[e.TEXTURE_2D] = De(e.TEXTURE_2D, e.TEXTURE_2D, 1), Ne[e.TEXTURE_CUBE_MAP] = De(e.TEXTURE_CUBE_MAP, e.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Ne[e.TEXTURE_2D_ARRAY] = De(e.TEXTURE_2D_ARRAY, e.TEXTURE_2D_ARRAY, 1, 1), Ne[e.TEXTURE_3D] = De(e.TEXTURE_3D, e.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), l.setClear(1), _.setClear(0), Me(e.DEPTH_TEST), l.setFunc(3), en(!1), $e(1), Me(e.CULL_FACE), tn(0);
  function Me(p) {
    C[p] !== !0 && (e.enable(p), C[p] = !0);
  }
  function He(p) {
    C[p] !== !1 && (e.disable(p), C[p] = !1);
  }
  function ze(p, X) {
    return p === e.FRAMEBUFFER ? M[e.DRAW_FRAMEBUFFER] === X && M[e.READ_FRAMEBUFFER] === X ? !1 : (e.bindFramebuffer(e.FRAMEBUFFER, X), M[e.DRAW_FRAMEBUFFER] = X, M[e.READ_FRAMEBUFFER] = X, !0) : M[p] === X ? !1 : (e.bindFramebuffer(p, X), M[p] = X, !0);
  }
  function Se(p) {
    return p === e.FRAMEBUFFER && (p = e.DRAW_FRAMEBUFFER), M[p] || null;
  }
  function Ze(p, X) {
    let N = R, ae = !1;
    if (p) {
      N = T.get(X), N === void 0 && (N = [], T.set(X, N));
      const he = p.textures;
      if (N.length !== he.length || N[0] !== e.COLOR_ATTACHMENT0) {
        for (let z = 0, J = he.length; z < J; z++) N[z] = e.COLOR_ATTACHMENT0 + z;
        N.length = he.length, ae = !0;
      }
    } else N[0] !== e.BACK && (N[0] = e.BACK, ae = !0);
    ae && e.drawBuffers(N);
  }
  function on(p) {
    return F !== p ? (e.useProgram(p), F = p, !0) : !1;
  }
  const Oe = {
    100: e.FUNC_ADD,
    101: e.FUNC_SUBTRACT,
    102: e.FUNC_REVERSE_SUBTRACT
  };
  Oe[103] = e.MIN, Oe[104] = e.MAX;
  const ke = {
    200: e.ZERO,
    201: e.ONE,
    202: e.SRC_COLOR,
    204: e.SRC_ALPHA,
    210: e.SRC_ALPHA_SATURATE,
    208: e.DST_COLOR,
    206: e.DST_ALPHA,
    203: e.ONE_MINUS_SRC_COLOR,
    205: e.ONE_MINUS_SRC_ALPHA,
    209: e.ONE_MINUS_DST_COLOR,
    207: e.ONE_MINUS_DST_ALPHA,
    211: e.CONSTANT_COLOR,
    212: e.ONE_MINUS_CONSTANT_COLOR,
    213: e.CONSTANT_ALPHA,
    214: e.ONE_MINUS_CONSTANT_ALPHA
  };
  function tn(p, X, N, ae, he, z, J, ve, be, _e) {
    if (p === 0) {
      d === !0 && (He(e.BLEND), d = !1);
      return;
    }
    if (d === !1 && (Me(e.BLEND), d = !0), p !== 5) {
      if (p !== u || _e !== j) {
        if ((A !== 100 || y !== 100) && (e.blendEquation(e.FUNC_ADD), A = 100, y = 100), _e) switch (p) {
          case 1:
            e.blendFuncSeparate(e.ONE, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
            break;
          case 2:
            e.blendFunc(e.ONE, e.ONE);
            break;
          case 3:
            e.blendFuncSeparate(e.ZERO, e.ONE_MINUS_SRC_COLOR, e.ZERO, e.ONE);
            break;
          case 4:
            e.blendFuncSeparate(e.DST_COLOR, e.ONE_MINUS_SRC_ALPHA, e.ZERO, e.ONE);
            break;
          default:
            fn("WebGLState: Invalid blending: ", p);
        }
        else switch (p) {
          case 1:
            e.blendFuncSeparate(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
            break;
          case 2:
            e.blendFuncSeparate(e.SRC_ALPHA, e.ONE, e.ONE, e.ONE);
            break;
          case 3:
            fn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case 4:
            fn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            fn("WebGLState: Invalid blending: ", p);
        }
        B = null, E = null, x = null, s = null, g.set(0, 0, 0), V = 0, u = p, j = _e;
      }
      return;
    }
    he = he || X, z = z || N, J = J || ae, (X !== A || he !== y) && (e.blendEquationSeparate(Oe[X], Oe[he]), A = X, y = he), (N !== B || ae !== E || z !== x || J !== s) && (e.blendFuncSeparate(ke[N], ke[ae], ke[z], ke[J]), B = N, E = ae, x = z, s = J), (ve.equals(g) === !1 || be !== V) && (e.blendColor(ve.r, ve.g, ve.b, be), g.copy(ve), V = be), u = p, j = !1;
  }
  function Mn(p, X) {
    p.side === 2 ? He(e.CULL_FACE) : Me(e.CULL_FACE);
    let N = p.side === 1;
    X && (N = !N), en(N), p.blending === 1 && p.transparent === !1 ? tn(0) : tn(p.blending, p.blendEquation, p.blendSrc, p.blendDst, p.blendEquationAlpha, p.blendSrcAlpha, p.blendDstAlpha, p.blendColor, p.blendAlpha, p.premultipliedAlpha), l.setFunc(p.depthFunc), l.setTest(p.depthTest), l.setMask(p.depthWrite), r.setMask(p.colorWrite);
    const ae = p.stencilWrite;
    _.setTest(ae), ae && (_.setMask(p.stencilWriteMask), _.setFunc(p.stencilFunc, p.stencilRef, p.stencilFuncMask), _.setOp(p.stencilFail, p.stencilZFail, p.stencilZPass)), Qe(p.polygonOffset, p.polygonOffsetFactor, p.polygonOffsetUnits), p.alphaToCoverage === !0 ? Me(e.SAMPLE_ALPHA_TO_COVERAGE) : He(e.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function en(p) {
    q !== p && (p ? e.frontFace(e.CW) : e.frontFace(e.CCW), q = p);
  }
  function $e(p) {
    p !== 0 ? (Me(e.CULL_FACE), p !== ie && (p === 1 ? e.cullFace(e.BACK) : p === 2 ? e.cullFace(e.FRONT) : e.cullFace(e.FRONT_AND_BACK))) : He(e.CULL_FACE), ie = p;
  }
  function sn(p) {
    p !== G && (U && e.lineWidth(p), G = p);
  }
  function Qe(p, X, N) {
    p ? (Me(e.POLYGON_OFFSET_FILL), (Q !== X || te !== N) && (Q = X, te = N, l.getReversed() && (X = -X, N = -N), e.polygonOffset(X, N))) : He(e.POLYGON_OFFSET_FILL);
  }
  function ln(p) {
    p ? Me(e.SCISSOR_TEST) : He(e.SCISSOR_TEST);
  }
  function L(p) {
    p === void 0 && (p = e.TEXTURE0 + ee - 1), re !== p && (e.activeTexture(p), re = p);
  }
  function pn(p, X, N) {
    N === void 0 && (re === null ? N = e.TEXTURE0 + ee - 1 : N = re);
    let ae = Ce[N];
    ae === void 0 && (ae = {
      type: void 0,
      texture: void 0
    }, Ce[N] = ae), (ae.type !== p || ae.texture !== X) && (re !== N && (e.activeTexture(N), re = N), e.bindTexture(p, X || Ne[p]), ae.type = p, ae.texture = X);
  }
  function Fe() {
    const p = Ce[re];
    p !== void 0 && p.type !== void 0 && (e.bindTexture(p.type, null), p.type = void 0, p.texture = void 0);
  }
  function cn() {
    try {
      e.compressedTexImage2D(...arguments);
    } catch (p) {
      fn("WebGLState:", p);
    }
  }
  function h() {
    try {
      e.compressedTexImage3D(...arguments);
    } catch (p) {
      fn("WebGLState:", p);
    }
  }
  function W() {
    try {
      e.texSubImage2D(...arguments);
    } catch (p) {
      fn("WebGLState:", p);
    }
  }
  function I() {
    try {
      e.texSubImage3D(...arguments);
    } catch (p) {
      fn("WebGLState:", p);
    }
  }
  function O() {
    try {
      e.compressedTexSubImage2D(...arguments);
    } catch (p) {
      fn("WebGLState:", p);
    }
  }
  function se() {
    try {
      e.compressedTexSubImage3D(...arguments);
    } catch (p) {
      fn("WebGLState:", p);
    }
  }
  function c() {
    try {
      e.texStorage2D(...arguments);
    } catch (p) {
      fn("WebGLState:", p);
    }
  }
  function o() {
    try {
      e.texStorage3D(...arguments);
    } catch (p) {
      fn("WebGLState:", p);
    }
  }
  function D() {
    try {
      e.texImage2D(...arguments);
    } catch (p) {
      fn("WebGLState:", p);
    }
  }
  function ne() {
    try {
      e.texImage3D(...arguments);
    } catch (p) {
      fn("WebGLState:", p);
    }
  }
  function Z(p) {
    return P[p] !== void 0 ? P[p] : e.getParameter(p);
  }
  function de(p, X) {
    P[p] !== X && (e.pixelStorei(p, X), P[p] = X);
  }
  function me(p) {
    pe.equals(p) === !1 && (e.scissor(p.x, p.y, p.z, p.w), pe.copy(p));
  }
  function w(p) {
    Te.equals(p) === !1 && (e.viewport(p.x, p.y, p.z, p.w), Te.copy(p));
  }
  function m(p, X) {
    let N = S.get(X);
    N === void 0 && (N = /* @__PURE__ */ new WeakMap(), S.set(X, N));
    let ae = N.get(p);
    ae === void 0 && (ae = e.getUniformBlockIndex(X, p.name), e.uniformBlockBinding(X, ae, ae), N.set(p, ae));
  }
  function Y(p, X, N) {
    const ae = S.get(X).get(p);
    v[ae] !== N && (e.bindBufferBase(e.UNIFORM_BUFFER, ae, N), v[ae] = N);
  }
  function oe() {
    e.disable(e.BLEND), e.disable(e.CULL_FACE), e.disable(e.DEPTH_TEST), e.disable(e.POLYGON_OFFSET_FILL), e.disable(e.SCISSOR_TEST), e.disable(e.STENCIL_TEST), e.disable(e.SAMPLE_ALPHA_TO_COVERAGE), e.blendEquation(e.FUNC_ADD), e.blendFunc(e.ONE, e.ZERO), e.blendFuncSeparate(e.ONE, e.ZERO, e.ONE, e.ZERO), e.blendColor(0, 0, 0, 0), e.colorMask(!0, !0, !0, !0), e.clearColor(0, 0, 0, 0), e.depthMask(!0), e.depthFunc(e.LESS), l.setReversed(!1), e.clearDepth(1), e.stencilMask(4294967295), e.stencilFunc(e.ALWAYS, 0, 4294967295), e.stencilOp(e.KEEP, e.KEEP, e.KEEP), e.clearStencil(0), e.cullFace(e.BACK), e.frontFace(e.CCW), e.polygonOffset(0, 0), e.activeTexture(e.TEXTURE0), e.bindFramebuffer(e.FRAMEBUFFER, null), e.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), e.bindFramebuffer(e.READ_FRAMEBUFFER, null), e.useProgram(null), e.lineWidth(1), e.scissor(0, 0, e.canvas.width, e.canvas.height), e.viewport(0, 0, e.canvas.width, e.canvas.height), e.pixelStorei(e.PACK_ALIGNMENT, 4), e.pixelStorei(e.UNPACK_ALIGNMENT, 4), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.BROWSER_DEFAULT_WEBGL), e.pixelStorei(e.PACK_ROW_LENGTH, 0), e.pixelStorei(e.PACK_SKIP_PIXELS, 0), e.pixelStorei(e.PACK_SKIP_ROWS, 0), e.pixelStorei(e.UNPACK_ROW_LENGTH, 0), e.pixelStorei(e.UNPACK_IMAGE_HEIGHT, 0), e.pixelStorei(e.UNPACK_SKIP_PIXELS, 0), e.pixelStorei(e.UNPACK_SKIP_ROWS, 0), e.pixelStorei(e.UNPACK_SKIP_IMAGES, 0), C = {}, P = {}, re = null, Ce = {}, M = {}, v = {}, T = /* @__PURE__ */ new WeakMap(), R = [], F = null, d = !1, u = null, A = null, B = null, E = null, y = null, x = null, s = null, g = new an(0, 0, 0), V = 0, j = !1, q = null, ie = null, G = null, Q = null, te = null, pe.set(0, 0, e.canvas.width, e.canvas.height), Te.set(0, 0, e.canvas.width, e.canvas.height), r.reset(), l.reset(), _.reset();
  }
  return {
    buffers: {
      color: r,
      depth: l,
      stencil: _
    },
    enable: Me,
    disable: He,
    bindFramebuffer: ze,
    getBoundFramebuffer: Se,
    drawBuffers: Ze,
    useProgram: on,
    setBlending: tn,
    setMaterial: Mn,
    setFlipSided: en,
    setCullFace: $e,
    setLineWidth: sn,
    setPolygonOffset: Qe,
    setScissorTest: ln,
    activeTexture: L,
    bindTexture: pn,
    unbindTexture: Fe,
    compressedTexImage2D: cn,
    compressedTexImage3D: h,
    texImage2D: D,
    texImage3D: ne,
    pixelStorei: de,
    getParameter: Z,
    updateUBOMapping: m,
    uniformBlockBinding: Y,
    texStorage2D: c,
    texStorage3D: o,
    texSubImage2D: W,
    texSubImage3D: I,
    compressedTexSubImage2D: O,
    compressedTexSubImage3D: se,
    scissor: me,
    viewport: w,
    reset: oe
  };
}
function Fs(e, t, n, i, a, r, l) {
  const _ = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, v = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), S = new hn(), C = /* @__PURE__ */ new WeakMap(), P = /* @__PURE__ */ new Set();
  let M;
  const T = /* @__PURE__ */ new WeakMap(), R = /* @__PURE__ */ new Set(), F = new FinalizationRegistry((c) => R.delete(c));
  let d = !1;
  try {
    d = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function u(c, o) {
    return d ? new OffscreenCanvas(c, o) : Xr("canvas");
  }
  function A(c, o, D) {
    let ne = 1;
    const Z = se(c);
    if ((Z.width > D || Z.height > D) && (ne = D / Math.max(Z.width, Z.height)), ne < 1)
      if (typeof HTMLImageElement < "u" && c instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && c instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && c instanceof ImageBitmap || typeof VideoFrame < "u" && c instanceof VideoFrame) {
        const de = Math.floor(ne * Z.width), me = Math.floor(ne * Z.height);
        M === void 0 && (M = u(de, me));
        const w = o ? u(de, me) : M;
        return w.width = de, w.height = me, w.getContext("2d").drawImage(c, 0, 0, de, me), Je("WebGLRenderer: Texture has been resized from (" + Z.width + "x" + Z.height + ") to (" + de + "x" + me + ")."), w;
      } else
        return "data" in c && Je("WebGLRenderer: Image in DataTexture is too big (" + Z.width + "x" + Z.height + ")."), c;
    return c;
  }
  function B(c) {
    return c.type === 1015 && (t.has("OES_texture_float_linear") === !1 || t.has("EXT_color_buffer_float") === !1) ? !1 : c.generateMipmaps;
  }
  function E(c) {
    e.generateMipmap(c);
  }
  function y(c) {
    return c.isWebGLCubeRenderTarget ? e.TEXTURE_CUBE_MAP : c.isWebGL3DRenderTarget ? e.TEXTURE_3D : c.isWebGLArrayRenderTarget || c.isCompressedArrayTexture ? e.TEXTURE_2D_ARRAY : e.TEXTURE_2D;
  }
  function x(c, o, D, ne, Z, de = !1) {
    if (c !== null) {
      if (e[c] !== void 0) return e[c];
      Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + c + "'");
    }
    let me;
    ne && (me = t.get("EXT_texture_norm16"), me || Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let w = o;
    if (o === e.RED && (D === e.FLOAT && (w = e.R32F), D === e.HALF_FLOAT && (w = e.R16F), D === e.UNSIGNED_BYTE && (w = e.R8), D === e.UNSIGNED_SHORT && me && (w = me.R16_EXT), D === e.SHORT && me && (w = me.R16_SNORM_EXT)), o === e.RED_INTEGER && (D === e.UNSIGNED_BYTE && (w = e.R8UI), D === e.UNSIGNED_SHORT && (w = e.R16UI), D === e.UNSIGNED_INT && (w = e.R32UI), D === e.BYTE && (w = e.R8I), D === e.SHORT && (w = e.R16I), D === e.INT && (w = e.R32I)), o === e.RG && (D === e.FLOAT && (w = e.RG32F), D === e.HALF_FLOAT && (w = e.RG16F), D === e.UNSIGNED_BYTE && (w = e.RG8), D === e.UNSIGNED_SHORT && me && (w = me.RG16_EXT), D === e.SHORT && me && (w = me.RG16_SNORM_EXT)), o === e.RG_INTEGER && (D === e.UNSIGNED_BYTE && (w = e.RG8UI), D === e.UNSIGNED_SHORT && (w = e.RG16UI), D === e.UNSIGNED_INT && (w = e.RG32UI), D === e.BYTE && (w = e.RG8I), D === e.SHORT && (w = e.RG16I), D === e.INT && (w = e.RG32I)), o === e.RGB_INTEGER && (D === e.UNSIGNED_BYTE && (w = e.RGB8UI), D === e.UNSIGNED_SHORT && (w = e.RGB16UI), D === e.UNSIGNED_INT && (w = e.RGB32UI), D === e.BYTE && (w = e.RGB8I), D === e.SHORT && (w = e.RGB16I), D === e.INT && (w = e.RGB32I)), o === e.RGBA_INTEGER && (D === e.UNSIGNED_BYTE && (w = e.RGBA8UI), D === e.UNSIGNED_SHORT && (w = e.RGBA16UI), D === e.UNSIGNED_INT && (w = e.RGBA32UI), D === e.BYTE && (w = e.RGBA8I), D === e.SHORT && (w = e.RGBA16I), D === e.INT && (w = e.RGBA32I)), o === e.RGB && (D === e.UNSIGNED_SHORT && me && (w = me.RGB16_EXT), D === e.SHORT && me && (w = me.RGB16_SNORM_EXT), D === e.UNSIGNED_INT_5_9_9_9_REV && (w = e.RGB9_E5), D === e.UNSIGNED_INT_10F_11F_11F_REV && (w = e.R11F_G11F_B10F)), o === e.RGBA) {
      const m = de ? cr : dn.getTransfer(Z);
      D === e.FLOAT && (w = e.RGBA32F), D === e.HALF_FLOAT && (w = e.RGBA16F), D === e.UNSIGNED_BYTE && (w = m === "srgb" ? e.SRGB8_ALPHA8 : e.RGBA8), D === e.UNSIGNED_SHORT && me && (w = me.RGBA16_EXT), D === e.SHORT && me && (w = me.RGBA16_SNORM_EXT), D === e.UNSIGNED_SHORT_4_4_4_4 && (w = e.RGBA4), D === e.UNSIGNED_SHORT_5_5_5_1 && (w = e.RGB5_A1);
    }
    return (w === e.R16F || w === e.R32F || w === e.RG16F || w === e.RG32F || w === e.RGBA16F || w === e.RGBA32F) && t.get("EXT_color_buffer_float"), w;
  }
  function s(c, o) {
    let D;
    return c ? o === null || o === 1014 || o === 1020 ? D = e.DEPTH24_STENCIL8 : o === 1015 ? D = e.DEPTH32F_STENCIL8 : o === 1012 && (D = e.DEPTH24_STENCIL8, Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : o === null || o === 1014 || o === 1020 ? D = e.DEPTH_COMPONENT24 : o === 1015 ? D = e.DEPTH_COMPONENT32F : o === 1012 && (D = e.DEPTH_COMPONENT16), D;
  }
  function g(c, o) {
    return B(c) === !0 || c.isFramebufferTexture && c.minFilter !== 1003 && c.minFilter !== 1006 ? Math.log2(Math.max(o.width, o.height)) + 1 : c.mipmaps.length > 0 ? c.mipmaps.length : c.isCompressedTexture && Array.isArray(c.image) ? o.mipmaps.length : 1;
  }
  function V(c) {
    const o = new WeakRef(c);
    i.get(c).__ref = o, R.add(o), F.register(c, o, o);
  }
  function j(c) {
    const o = i.get(c).__ref;
    o !== void 0 && (R.delete(o), F.unregister(o));
  }
  function q(c) {
    G(c.target);
  }
  function ie(c) {
    Q(c.target);
  }
  function G(c) {
    c.removeEventListener("dispose", q), j(c), ee(c), c.isVideoTexture && C.delete(c), c.isHTMLTexture && P.delete(c);
  }
  function Q(c) {
    c.removeEventListener("dispose", ie), j(c), fe(c);
  }
  function te() {
    for (const c of R) {
      const o = c.deref();
      o !== void 0 && (o.isRenderTarget === !0 ? Q(o) : G(o));
    }
    R.clear(), P.clear();
  }
  function ee(c) {
    const o = i.get(c);
    if (o.__webglInit === void 0) return;
    const D = c.source, ne = T.get(D);
    if (ne) {
      const Z = ne[o.__cacheKey];
      Z.usedTimes--, Z.usedTimes === 0 && U(c), Object.keys(ne).length === 0 && T.delete(D);
    }
    i.remove(c);
  }
  function U(c) {
    const o = i.get(c);
    e.deleteTexture(o.__webglTexture);
    const D = c.source, ne = T.get(D);
    delete ne[o.__cacheKey], l.memory.textures--;
  }
  function fe(c) {
    const o = i.get(c);
    o.__depthDisposeCallback && o.__depthDisposeCallback();
    const D = c.depthTexture;
    if (D && D.renderTarget === c && G(D), c.isWebGLCubeRenderTarget) for (let Z = 0; Z < 6; Z++) {
      if (Array.isArray(o.__webglFramebuffer[Z])) for (let de = 0; de < o.__webglFramebuffer[Z].length; de++) e.deleteFramebuffer(o.__webglFramebuffer[Z][de]);
      else e.deleteFramebuffer(o.__webglFramebuffer[Z]);
      o.__webglDepthbuffer && e.deleteRenderbuffer(o.__webglDepthbuffer[Z]);
    }
    else {
      if (Array.isArray(o.__webglFramebuffer)) for (let Z = 0; Z < o.__webglFramebuffer.length; Z++) e.deleteFramebuffer(o.__webglFramebuffer[Z]);
      else e.deleteFramebuffer(o.__webglFramebuffer);
      if (o.__webglDepthbuffer && e.deleteRenderbuffer(o.__webglDepthbuffer), o.__webglMultisampledFramebuffer && e.deleteFramebuffer(o.__webglMultisampledFramebuffer), o.__webglColorRenderbuffer)
        for (let Z = 0; Z < o.__webglColorRenderbuffer.length; Z++) o.__webglColorRenderbuffer[Z] && e.deleteRenderbuffer(o.__webglColorRenderbuffer[Z]);
      o.__webglDepthRenderbuffer && e.deleteRenderbuffer(o.__webglDepthRenderbuffer);
    }
    const ne = c.textures;
    for (let Z = 0, de = ne.length; Z < de; Z++) {
      const me = i.get(ne[Z]);
      me.__webglTexture && (e.deleteTexture(me.__webglTexture), l.memory.textures--), i.remove(ne[Z]);
    }
    i.remove(c);
  }
  let $ = 0;
  function re() {
    $ = 0;
  }
  function Ce() {
    return $;
  }
  function Ue(c) {
    $ = c;
  }
  function le() {
    const c = $;
    return c >= a.maxTextures && Je("WebGLTextures: Trying to use " + (c + 1) + " texture units while this GPU supports only " + a.maxTextures), $ += 1, c;
  }
  function pe(c) {
    const o = [];
    return o.push(c.wrapS), o.push(c.wrapT), o.push(c.wrapR || 0), o.push(c.magFilter), o.push(c.minFilter), o.push(c.anisotropy), o.push(c.internalFormat), o.push(c.format), o.push(c.type), o.push(c.generateMipmaps), o.push(c.mipmapsAutoUpdate), o.push(c.premultiplyAlpha), o.push(c.flipY), o.push(c.unpackAlignment), o.push(c.colorSpace), o.join();
  }
  function Te(c, o) {
    const D = i.get(c);
    if (c.isVideoTexture && I(c), c.isRenderTargetTexture === !1 && c.isExternalTexture !== !0 && c.version > 0 && D.__version !== c.version) {
      const ne = c.image;
      if (ne === null) Je("WebGLRenderer: Texture marked for update but no image data found.");
      else if (ne.complete === !1) Je("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        tn(D, c, o);
        return;
      }
    } else c.isExternalTexture && (D.__webglTexture = c.sourceTexture ? c.sourceTexture : null);
    n.bindTexture(e.TEXTURE_2D, D.__webglTexture, e.TEXTURE0 + o);
  }
  function De(c, o) {
    const D = i.get(c);
    if (c.isRenderTargetTexture === !1 && c.version > 0 && D.__version !== c.version) {
      tn(D, c, o);
      return;
    } else c.isExternalTexture && (D.__webglTexture = c.sourceTexture ? c.sourceTexture : null);
    n.bindTexture(e.TEXTURE_2D_ARRAY, D.__webglTexture, e.TEXTURE0 + o);
  }
  function Ne(c, o) {
    const D = i.get(c);
    if (c.isRenderTargetTexture === !1 && c.version > 0 && D.__version !== c.version) {
      tn(D, c, o);
      return;
    }
    n.bindTexture(e.TEXTURE_3D, D.__webglTexture, e.TEXTURE0 + o);
  }
  function Me(c, o) {
    const D = i.get(c);
    if (c.version > 0 && D.__version !== c.version) {
      Mn(D, c, o);
      return;
    }
    n.bindTexture(e.TEXTURE_CUBE_MAP, D.__webglTexture, e.TEXTURE0 + o);
  }
  const He = {
    [ua]: e.REPEAT,
    [Yt]: e.CLAMP_TO_EDGE,
    [ra]: e.MIRRORED_REPEAT
  }, ze = {
    [qn]: e.NEAREST,
    [vi]: e.NEAREST_MIPMAP_NEAREST,
    [Sa]: e.NEAREST_MIPMAP_LINEAR,
    [Bn]: e.LINEAR,
    [Wr]: e.LINEAR_MIPMAP_NEAREST,
    [ti]: e.LINEAR_MIPMAP_LINEAR
  }, Se = {
    512: e.NEVER,
    519: e.ALWAYS,
    513: e.LESS,
    515: e.LEQUAL,
    514: e.EQUAL,
    518: e.GEQUAL,
    516: e.GREATER,
    517: e.NOTEQUAL
  };
  function Ze(c, o) {
    let D = o.magFilter, ne = o.minFilter;
    if (o.type === 1015 && o.format !== 1026 && o.format !== 1027 && t.has("OES_texture_float_linear") === !1 && ((D !== 1003 || ne !== 1003 && ne !== 1004) && ar("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."), D = qn, ne = ne !== 1003 && ne !== 1006 && o.mipmaps.length > 0 ? vi : qn), e.texParameteri(c, e.TEXTURE_WRAP_S, He[o.wrapS]), e.texParameteri(c, e.TEXTURE_WRAP_T, He[o.wrapT]), (c === e.TEXTURE_3D || c === e.TEXTURE_2D_ARRAY) && e.texParameteri(c, e.TEXTURE_WRAP_R, He[o.wrapR]), e.texParameteri(c, e.TEXTURE_MAG_FILTER, ze[D]), e.texParameteri(c, e.TEXTURE_MIN_FILTER, ze[ne]), o.compareFunction && (e.texParameteri(c, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(c, e.TEXTURE_COMPARE_FUNC, Se[o.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (o.magFilter === 1003 || o.minFilter !== 1005 && o.minFilter !== 1008 || o.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
      if (o.anisotropy > 1 || i.get(o).__currentAnisotropy) {
        const Z = t.get("EXT_texture_filter_anisotropic");
        e.texParameterf(c, Z.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(o.anisotropy, a.getMaxAnisotropy())), i.get(o).__currentAnisotropy = o.anisotropy;
      }
    }
  }
  function on(c, o) {
    let D = !1;
    c.__webglInit === void 0 && (c.__webglInit = !0, o.addEventListener("dispose", q), V(o));
    const ne = o.source;
    let Z = T.get(ne);
    Z === void 0 && (Z = {}, T.set(ne, Z));
    const de = pe(o);
    if (de !== c.__cacheKey) {
      Z[de] === void 0 && (Z[de] = {
        texture: e.createTexture(),
        usedTimes: 0
      }, l.memory.textures++, D = !0), Z[de].usedTimes++;
      const me = Z[c.__cacheKey];
      me !== void 0 && (Z[c.__cacheKey].usedTimes--, me.usedTimes === 0 && U(o)), c.__cacheKey = de, c.__webglTexture = Z[de].texture;
    }
    return D;
  }
  function Oe(c, o, D) {
    return Math.floor(Math.floor(c / D) / o);
  }
  function ke(c, o, D, ne) {
    const de = c.updateRanges;
    if (de.length === 0) n.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, o.width, o.height, D, ne, o.data);
    else {
      de.sort((oe, p) => oe.start - p.start);
      let me = 0;
      for (let oe = 1; oe < de.length; oe++) {
        const p = de[me], X = de[oe], N = p.start + p.count, ae = Oe(X.start, o.width, 4), he = Oe(p.start, o.width, 4);
        X.start <= N + 1 && ae === he && Oe(X.start + X.count - 1, o.width, 4) === ae ? p.count = Math.max(p.count, X.start + X.count - p.start) : (++me, de[me] = X);
      }
      de.length = me + 1;
      const w = n.getParameter(e.UNPACK_ROW_LENGTH), m = n.getParameter(e.UNPACK_SKIP_PIXELS), Y = n.getParameter(e.UNPACK_SKIP_ROWS);
      n.pixelStorei(e.UNPACK_ROW_LENGTH, o.width);
      for (let oe = 0, p = de.length; oe < p; oe++) {
        const X = de[oe], N = Math.floor(X.start / 4), ae = Math.ceil(X.count / 4), he = N % o.width, z = Math.floor(N / o.width), J = ae, ve = 1;
        n.pixelStorei(e.UNPACK_SKIP_PIXELS, he), n.pixelStorei(e.UNPACK_SKIP_ROWS, z), n.texSubImage2D(e.TEXTURE_2D, 0, he, z, J, ve, D, ne, o.data);
      }
      c.clearUpdateRanges(), n.pixelStorei(e.UNPACK_ROW_LENGTH, w), n.pixelStorei(e.UNPACK_SKIP_PIXELS, m), n.pixelStorei(e.UNPACK_SKIP_ROWS, Y);
    }
  }
  function tn(c, o, D) {
    let ne = e.TEXTURE_2D;
    (o.isDataArrayTexture || o.isCompressedArrayTexture) && (ne = e.TEXTURE_2D_ARRAY), o.isData3DTexture && (ne = e.TEXTURE_3D);
    const Z = on(c, o), de = o.source;
    n.bindTexture(ne, c.__webglTexture, e.TEXTURE0 + D);
    const me = i.get(de);
    if (de.version !== me.__version || Z === !0) {
      if (n.activeTexture(e.TEXTURE0 + D), !(typeof ImageBitmap < "u" && o.image instanceof ImageBitmap)) {
        const J = dn.getPrimaries(dn.workingColorSpace), ve = o.colorSpace === "" ? null : dn.getPrimaries(o.colorSpace), be = o.colorSpace === "" || J === ve ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
        n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, o.flipY), n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, o.premultiplyAlpha), n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, be);
      }
      n.pixelStorei(e.UNPACK_ALIGNMENT, o.unpackAlignment);
      let w = A(o.image, !1, a.maxTextureSize);
      w = O(o, w);
      const m = r.convert(o.format, o.colorSpace), Y = r.convert(o.type);
      let oe = x(o.internalFormat, m, Y, o.normalized, o.colorSpace, o.isVideoTexture);
      Ze(ne, o);
      let p;
      const X = o.mipmaps, N = o.isVideoTexture !== !0, ae = me.__version === void 0 || Z === !0, he = de.dataReady, z = g(o, w);
      if (o.isDepthTexture)
        oe = s(o.format === At, o.type), ae && (N ? n.texStorage2D(e.TEXTURE_2D, 1, oe, w.width, w.height) : n.texImage2D(e.TEXTURE_2D, 0, oe, w.width, w.height, 0, m, Y, null));
      else if (o.isDataTexture)
        if (X.length > 0) {
          N && ae && n.texStorage2D(e.TEXTURE_2D, z, oe, X[0].width, X[0].height);
          for (let J = 0, ve = X.length; J < ve; J++)
            p = X[J], N ? he && n.texSubImage2D(e.TEXTURE_2D, J, 0, 0, p.width, p.height, m, Y, p.data) : n.texImage2D(e.TEXTURE_2D, J, oe, p.width, p.height, 0, m, Y, p.data);
          o.generateMipmaps = !1;
        } else N ? (ae && n.texStorage2D(e.TEXTURE_2D, z, oe, w.width, w.height), he && ke(o, w, m, Y)) : n.texImage2D(e.TEXTURE_2D, 0, oe, w.width, w.height, 0, m, Y, w.data);
      else if (o.isCompressedTexture)
        if (o.isCompressedArrayTexture) {
          N && ae && n.texStorage3D(e.TEXTURE_2D_ARRAY, z, oe, X[0].width, X[0].height, w.depth);
          for (let J = 0, ve = X.length; J < ve; J++)
            if (p = X[J], o.format !== 1023)
              if (m !== null)
                if (N) {
                  if (he)
                    if (o.layerUpdates.size > 0) {
                      const be = di(p.width, p.height, o.format, o.type);
                      for (const _e of o.layerUpdates) {
                        const ue = p.data.subarray(_e * be / p.data.BYTES_PER_ELEMENT, (_e + 1) * be / p.data.BYTES_PER_ELEMENT);
                        n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, J, 0, 0, _e, p.width, p.height, 1, m, ue);
                      }
                    } else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, J, 0, 0, 0, p.width, p.height, w.depth, m, p.data);
                } else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY, J, oe, p.width, p.height, w.depth, 0, p.data, 0, 0);
              else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else N ? he && n.texSubImage3D(e.TEXTURE_2D_ARRAY, J, 0, 0, 0, p.width, p.height, w.depth, m, Y, p.data) : n.texImage3D(e.TEXTURE_2D_ARRAY, J, oe, p.width, p.height, w.depth, 0, m, Y, p.data);
          o.layerUpdates.size > 0 && o.clearLayerUpdates();
        } else {
          N && ae && n.texStorage2D(e.TEXTURE_2D, z, oe, X[0].width, X[0].height);
          for (let J = 0, ve = X.length; J < ve; J++)
            p = X[J], o.format !== 1023 ? m !== null ? N ? he && n.compressedTexSubImage2D(e.TEXTURE_2D, J, 0, 0, p.width, p.height, m, p.data) : n.compressedTexImage2D(e.TEXTURE_2D, J, oe, p.width, p.height, 0, p.data) : Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : N ? he && n.texSubImage2D(e.TEXTURE_2D, J, 0, 0, p.width, p.height, m, Y, p.data) : n.texImage2D(e.TEXTURE_2D, J, oe, p.width, p.height, 0, m, Y, p.data);
        }
      else if (o.isDataArrayTexture)
        if (N) {
          if (ae && n.texStorage3D(e.TEXTURE_2D_ARRAY, z, oe, w.width, w.height, w.depth), he)
            if (o.layerUpdates.size > 0) {
              const J = di(w.width, w.height, o.format, o.type);
              for (const ve of o.layerUpdates) {
                const be = w.data.subarray(ve * J / w.data.BYTES_PER_ELEMENT, (ve + 1) * J / w.data.BYTES_PER_ELEMENT);
                n.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, ve, w.width, w.height, 1, m, Y, be);
              }
              o.clearLayerUpdates();
            } else n.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, 0, w.width, w.height, w.depth, m, Y, w.data);
        } else n.texImage3D(e.TEXTURE_2D_ARRAY, 0, oe, w.width, w.height, w.depth, 0, m, Y, w.data);
      else if (o.isData3DTexture)
        N ? (ae && n.texStorage3D(e.TEXTURE_3D, z, oe, w.width, w.height, w.depth), he && n.texSubImage3D(e.TEXTURE_3D, 0, 0, 0, 0, w.width, w.height, w.depth, m, Y, w.data)) : n.texImage3D(e.TEXTURE_3D, 0, oe, w.width, w.height, w.depth, 0, m, Y, w.data);
      else if (o.isFramebufferTexture) {
        if (ae)
          if (N) n.texStorage2D(e.TEXTURE_2D, z, oe, w.width, w.height);
          else {
            let J = w.width, ve = w.height;
            for (let be = 0; be < z; be++)
              n.texImage2D(e.TEXTURE_2D, be, oe, J, ve, 0, m, Y, null), J >>= 1, ve >>= 1;
          }
      } else if (o.isHTMLTexture) {
        if (typeof e.texElementSubImage2D == "function") {
          const J = e.canvas;
          if (J.getAttribute("content") !== "drawable" && J.setAttribute("content", "drawable"), w.hasAttribute("drawable") || w.setAttribute("drawable", ""), w.parentNode !== J) {
            J.appendChild(w), P.add(o), J.onpaint = (ue) => {
              const Le = ue.changedElements;
              for (const Ve of P) Le.includes(Ve.image) && (Ve.needsUpdate = !0);
            }, J.requestPaint();
            return;
          }
          let ve;
          try {
            ve = J.getElementImageDefaultSize(w);
          } catch (ue) {
            if (ue.name !== "InvalidStateError") throw ue;
            J.requestPaint();
            return;
          }
          const be = Math.ceil(ve.width), _e = Math.ceil(ve.height);
          if (be === 0 || _e === 0) return;
          (ae || c.__width !== be || c.__height !== _e) && (n.texImage2D(e.TEXTURE_2D, 0, e.RGBA8, be, _e, 0, e.RGBA, e.UNSIGNED_BYTE, null), c.__width = be, c.__height = _e), e.texElementSubImage2D(e.TEXTURE_2D, 0, 0, 0, w, {
            width: be,
            height: _e
          }), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
        }
      } else if (X.length > 0) {
        if (N && ae) {
          const J = se(X[0]);
          n.texStorage2D(e.TEXTURE_2D, z, oe, J.width, J.height);
        }
        for (let J = 0, ve = X.length; J < ve; J++)
          p = X[J], N ? he && n.texSubImage2D(e.TEXTURE_2D, J, 0, 0, m, Y, p) : n.texImage2D(e.TEXTURE_2D, J, oe, m, Y, p);
        o.generateMipmaps = !1;
      } else if (N) {
        if (ae) {
          const J = se(w);
          n.texStorage2D(e.TEXTURE_2D, z, oe, J.width, J.height);
        }
        he && n.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, m, Y, w);
      } else n.texImage2D(e.TEXTURE_2D, 0, oe, m, Y, w);
      B(o) && o.mipmapsAutoUpdate === !0 && E(ne), me.__version = de.version, o.onUpdate && o.onUpdate(o);
    }
    c.__version = o.version;
  }
  function Mn(c, o, D) {
    if (o.image.length !== 6) return;
    const ne = on(c, o), Z = o.source;
    n.bindTexture(e.TEXTURE_CUBE_MAP, c.__webglTexture, e.TEXTURE0 + D);
    const de = i.get(Z);
    if (Z.version !== de.__version || ne === !0) {
      n.activeTexture(e.TEXTURE0 + D);
      const me = dn.getPrimaries(dn.workingColorSpace), w = o.colorSpace === "" ? null : dn.getPrimaries(o.colorSpace), m = o.colorSpace === "" || me === w ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
      n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, o.flipY), n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, o.premultiplyAlpha), n.pixelStorei(e.UNPACK_ALIGNMENT, o.unpackAlignment), n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, m);
      const Y = o.isCompressedTexture || o.image[0].isCompressedTexture, oe = o.image[0] && o.image[0].isDataTexture, p = [];
      for (let ue = 0; ue < 6; ue++)
        !Y && !oe ? p[ue] = A(o.image[ue], !0, a.maxCubemapSize) : p[ue] = oe ? o.image[ue].image : o.image[ue], p[ue] = O(o, p[ue]);
      const X = p[0], N = r.convert(o.format, o.colorSpace), ae = r.convert(o.type);
      let he = x(o.internalFormat, N, ae, o.normalized, o.colorSpace);
      const z = o.isVideoTexture !== !0, J = de.__version === void 0 || ne === !0, ve = Z.dataReady;
      let be = g(o, X);
      Ze(e.TEXTURE_CUBE_MAP, o);
      let _e;
      if (o.isDepthTexture) {
        if (he = s(o.format === At, o.type), J)
          if (z) n.texStorage2D(e.TEXTURE_CUBE_MAP, 1, he, X.width, X.height);
          else for (let ue = 0; ue < 6; ue++) n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, 0, he, X.width, X.height, 0, N, ae, null);
      } else if (Y) {
        z && J && n.texStorage2D(e.TEXTURE_CUBE_MAP, be, he, X.width, X.height);
        for (let ue = 0; ue < 6; ue++) {
          _e = p[ue].mipmaps;
          for (let Le = 0; Le < _e.length; Le++) {
            const Ve = _e[Le];
            o.format !== 1023 ? N !== null ? z ? ve && n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, Le, 0, 0, Ve.width, Ve.height, N, Ve.data) : n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, Le, he, Ve.width, Ve.height, 0, Ve.data) : Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : z ? ve && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, Le, 0, 0, Ve.width, Ve.height, N, ae, Ve.data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, Le, he, Ve.width, Ve.height, 0, N, ae, Ve.data);
          }
        }
      } else {
        if (_e = o.mipmaps, z && J) {
          _e.length > 0 && be++;
          const ue = se(p[0]);
          n.texStorage2D(e.TEXTURE_CUBE_MAP, be, he, ue.width, ue.height);
        }
        for (let ue = 0; ue < 6; ue++) if (oe) {
          z ? ve && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, 0, 0, 0, p[ue].width, p[ue].height, N, ae, p[ue].data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, 0, he, p[ue].width, p[ue].height, 0, N, ae, p[ue].data);
          for (let Le = 0; Le < _e.length; Le++) {
            const Ve = _e[Le].image[ue].image;
            z ? ve && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, Le + 1, 0, 0, Ve.width, Ve.height, N, ae, Ve.data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, Le + 1, he, Ve.width, Ve.height, 0, N, ae, Ve.data);
          }
        } else {
          z ? ve && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, 0, 0, 0, N, ae, p[ue]) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, 0, he, N, ae, p[ue]);
          for (let Le = 0; Le < _e.length; Le++) {
            const Ve = _e[Le];
            z ? ve && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, Le + 1, 0, 0, N, ae, Ve.image[ue]) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + ue, Le + 1, he, N, ae, Ve.image[ue]);
          }
        }
      }
      B(o) && o.mipmapsAutoUpdate === !0 && E(e.TEXTURE_CUBE_MAP), de.__version = Z.version, o.onUpdate && o.onUpdate(o);
    }
    c.__version = o.version;
  }
  function en(c, o, D, ne, Z, de) {
    const me = r.convert(D.format, D.colorSpace), w = r.convert(D.type), m = x(D.internalFormat, me, w, D.normalized, D.colorSpace), Y = i.get(o), oe = i.get(D);
    if (oe.__renderTarget = o, !Y.__hasExternalTextures) {
      const p = Math.max(1, o.width >> de), X = Math.max(1, o.height >> de);
      Z === e.TEXTURE_3D || Z === e.TEXTURE_2D_ARRAY ? n.texImage3D(Z, de, m, p, X, o.depth, 0, me, w, null) : n.texImage2D(Z, de, m, p, X, 0, me, w, null);
    }
    n.bindFramebuffer(e.FRAMEBUFFER, c), W(o) ? _.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, ne, Z, oe.__webglTexture, 0, h(o)) : (Z === e.TEXTURE_2D || Z >= e.TEXTURE_CUBE_MAP_POSITIVE_X && Z <= e.TEXTURE_CUBE_MAP_NEGATIVE_Z) && e.framebufferTexture2D(e.FRAMEBUFFER, ne, Z, oe.__webglTexture, de), n.bindFramebuffer(e.FRAMEBUFFER, null);
  }
  function $e(c, o, D) {
    if (e.bindRenderbuffer(e.RENDERBUFFER, c), o.depthBuffer) {
      const ne = o.depthTexture, Z = ne && ne.isDepthTexture ? ne.type : null, de = s(o.stencilBuffer, Z), me = o.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
      W(o) ? _.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, h(o), de, o.width, o.height) : D ? e.renderbufferStorageMultisample(e.RENDERBUFFER, h(o), de, o.width, o.height) : e.renderbufferStorage(e.RENDERBUFFER, de, o.width, o.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, me, e.RENDERBUFFER, c);
    } else {
      const ne = o.textures;
      for (let Z = 0; Z < ne.length; Z++) {
        const de = ne[Z], me = r.convert(de.format, de.colorSpace), w = r.convert(de.type), m = x(de.internalFormat, me, w, de.normalized, de.colorSpace);
        W(o) ? _.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, h(o), m, o.width, o.height) : D ? e.renderbufferStorageMultisample(e.RENDERBUFFER, h(o), m, o.width, o.height) : e.renderbufferStorage(e.RENDERBUFFER, m, o.width, o.height);
      }
    }
    e.bindRenderbuffer(e.RENDERBUFFER, null);
  }
  function sn(c, o, D) {
    const ne = o.isWebGLCubeRenderTarget === !0;
    if (n.bindFramebuffer(e.FRAMEBUFFER, c), !(o.depthTexture && o.depthTexture.isDepthTexture)) throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    const Z = i.get(o.depthTexture);
    Z.__renderTarget = o;
    const de = ne ? o.depthTexture.image[0] : o.depthTexture.image;
    (!Z.__webglTexture || de.width !== o.width || de.height !== o.height) && (de.width = o.width, de.height = o.height, o.depthTexture.needsUpdate = !0), ne ? Me(o.depthTexture, 0) : Te(o.depthTexture, 0);
    const me = Z.__webglTexture, w = h(o), m = ne ? e.TEXTURE_CUBE_MAP_POSITIVE_X + D : e.TEXTURE_2D, Y = o.depthTexture.format === 1027 ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
    if (o.depthTexture.format === 1026)
      W(o) ? _.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, Y, m, me, 0, w) : e.framebufferTexture2D(e.FRAMEBUFFER, Y, m, me, 0);
    else if (o.depthTexture.format === 1027)
      W(o) ? _.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, Y, m, me, 0, w) : e.framebufferTexture2D(e.FRAMEBUFFER, Y, m, me, 0);
    else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function Qe(c) {
    const o = i.get(c), D = c.isWebGLCubeRenderTarget === !0;
    if (o.__boundDepthTexture !== c.depthTexture) {
      const ne = c.depthTexture;
      if (o.__depthDisposeCallback && o.__depthDisposeCallback(), ne) {
        const Z = () => {
          delete o.__boundDepthTexture, delete o.__depthDisposeCallback, ne.removeEventListener("dispose", Z);
        };
        ne.addEventListener("dispose", Z), o.__depthDisposeCallback = Z;
      }
      o.__boundDepthTexture = ne;
    }
    if (c.depthTexture && !o.__autoAllocateDepthBuffer)
      if (D) for (let ne = 0; ne < 6; ne++) sn(o.__webglFramebuffer[ne], c, ne);
      else c.texture.mipmaps.length > 0 ? sn(o.__webglFramebuffer[0], c, 0) : sn(o.__webglFramebuffer, c, 0);
    else if (D) {
      o.__webglDepthbuffer = [];
      for (let ne = 0; ne < 6; ne++)
        if (n.bindFramebuffer(e.FRAMEBUFFER, o.__webglFramebuffer[ne]), o.__webglDepthbuffer[ne] === void 0)
          o.__webglDepthbuffer[ne] = e.createRenderbuffer(), $e(o.__webglDepthbuffer[ne], c, !1);
        else {
          const Z = c.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, de = o.__webglDepthbuffer[ne];
          e.bindRenderbuffer(e.RENDERBUFFER, de), e.framebufferRenderbuffer(e.FRAMEBUFFER, Z, e.RENDERBUFFER, de);
        }
    } else if (c.texture.mipmaps.length > 0 ? n.bindFramebuffer(e.FRAMEBUFFER, o.__webglFramebuffer[0]) : n.bindFramebuffer(e.FRAMEBUFFER, o.__webglFramebuffer), o.__webglDepthbuffer === void 0)
      o.__webglDepthbuffer = e.createRenderbuffer(), $e(o.__webglDepthbuffer, c, !1);
    else {
      const ne = c.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, Z = o.__webglDepthbuffer;
      e.bindRenderbuffer(e.RENDERBUFFER, Z), e.framebufferRenderbuffer(e.FRAMEBUFFER, ne, e.RENDERBUFFER, Z);
    }
    n.bindFramebuffer(e.FRAMEBUFFER, null);
  }
  function ln(c, o, D) {
    const ne = i.get(c);
    o !== void 0 && en(ne.__webglFramebuffer, c, c.texture, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, 0), D !== void 0 && Qe(c);
  }
  function L(c) {
    const o = c.texture, D = i.get(c), ne = i.get(o);
    c.addEventListener("dispose", ie), V(c);
    const Z = c.textures, de = c.isWebGLCubeRenderTarget === !0, me = Z.length > 1;
    if (me || (ne.__webglTexture === void 0 && (ne.__webglTexture = e.createTexture()), ne.__version = o.version, l.memory.textures++), de) {
      D.__webglFramebuffer = [];
      for (let w = 0; w < 6; w++) if (o.mipmaps.length > 0) {
        D.__webglFramebuffer[w] = [];
        for (let m = 0; m < o.mipmaps.length; m++) D.__webglFramebuffer[w][m] = e.createFramebuffer();
      } else D.__webglFramebuffer[w] = e.createFramebuffer();
    } else {
      if (o.mipmaps.length > 0) {
        D.__webglFramebuffer = [];
        for (let w = 0; w < o.mipmaps.length; w++) D.__webglFramebuffer[w] = e.createFramebuffer();
      } else D.__webglFramebuffer = e.createFramebuffer();
      if (me) for (let w = 0, m = Z.length; w < m; w++) {
        const Y = i.get(Z[w]);
        Y.__webglTexture === void 0 && (Y.__webglTexture = e.createTexture(), l.memory.textures++);
      }
      if (c.samples > 0 && W(c) === !1) {
        D.__webglMultisampledFramebuffer = e.createFramebuffer(), D.__webglColorRenderbuffer = [], n.bindFramebuffer(e.FRAMEBUFFER, D.__webglMultisampledFramebuffer);
        for (let w = 0; w < Z.length; w++) {
          const m = Z[w];
          D.__webglColorRenderbuffer[w] = e.createRenderbuffer(), e.bindRenderbuffer(e.RENDERBUFFER, D.__webglColorRenderbuffer[w]);
          const Y = r.convert(m.format, m.colorSpace), oe = r.convert(m.type), p = x(m.internalFormat, Y, oe, m.normalized, m.colorSpace, c.isXRRenderTarget === !0), X = h(c);
          e.renderbufferStorageMultisample(e.RENDERBUFFER, X, p, c.width, c.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + w, e.RENDERBUFFER, D.__webglColorRenderbuffer[w]);
        }
        e.bindRenderbuffer(e.RENDERBUFFER, null), c.depthBuffer && (D.__webglDepthRenderbuffer = e.createRenderbuffer(), $e(D.__webglDepthRenderbuffer, c, !0)), n.bindFramebuffer(e.FRAMEBUFFER, null);
      }
    }
    if (de) {
      n.bindTexture(e.TEXTURE_CUBE_MAP, ne.__webglTexture), Ze(e.TEXTURE_CUBE_MAP, o);
      for (let w = 0; w < 6; w++) if (o.mipmaps.length > 0) for (let m = 0; m < o.mipmaps.length; m++) en(D.__webglFramebuffer[w][m], c, o, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + w, m);
      else en(D.__webglFramebuffer[w], c, o, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + w, 0);
      B(o) ? E(e.TEXTURE_CUBE_MAP) : o.mipmaps.length > 0 && e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MAX_LEVEL, o.mipmaps.length - 1), n.unbindTexture();
    } else if (me) {
      for (let w = 0, m = Z.length; w < m; w++) {
        const Y = Z[w], oe = i.get(Y);
        let p = e.TEXTURE_2D;
        (c.isWebGL3DRenderTarget || c.isWebGLArrayRenderTarget) && (p = c.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), n.bindTexture(p, oe.__webglTexture), Ze(p, Y), en(D.__webglFramebuffer, c, Y, e.COLOR_ATTACHMENT0 + w, p, 0), B(Y) && E(p);
      }
      n.unbindTexture();
    } else {
      let w = e.TEXTURE_2D;
      if ((c.isWebGL3DRenderTarget || c.isWebGLArrayRenderTarget) && (w = c.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), n.bindTexture(w, ne.__webglTexture), Ze(w, o), o.mipmaps.length > 0) for (let m = 0; m < o.mipmaps.length; m++) en(D.__webglFramebuffer[m], c, o, e.COLOR_ATTACHMENT0, w, m);
      else en(D.__webglFramebuffer, c, o, e.COLOR_ATTACHMENT0, w, 0);
      B(o) ? E(w) : o.mipmaps.length > 0 && e.texParameteri(w, e.TEXTURE_MAX_LEVEL, o.mipmaps.length - 1), n.unbindTexture();
    }
    c.depthBuffer && Qe(c);
  }
  function pn(c) {
    const o = c.textures;
    for (let D = 0, ne = o.length; D < ne; D++) {
      const Z = o[D];
      if (B(Z) && Z.mipmapsAutoUpdate === !0) {
        const de = y(c), me = i.get(Z).__webglTexture;
        n.bindTexture(de, me), E(de), n.unbindTexture();
      }
    }
  }
  const Fe = [];
  function cn(c) {
    if (c.samples > 0) {
      if (W(c) === !1) {
        const o = c.textures, D = c.width, ne = c.height;
        let Z = e.COLOR_BUFFER_BIT;
        const de = c.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, me = i.get(c), w = o.length > 1;
        if (w) for (let m = 0; m < o.length; m++)
          n.bindFramebuffer(e.FRAMEBUFFER, me.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + m, e.RENDERBUFFER, null), n.bindFramebuffer(e.FRAMEBUFFER, me.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + m, e.TEXTURE_2D, null, 0);
        n.bindFramebuffer(e.READ_FRAMEBUFFER, me.__webglMultisampledFramebuffer), c.texture.mipmaps.length > 0 ? n.bindFramebuffer(e.DRAW_FRAMEBUFFER, me.__webglFramebuffer[0]) : n.bindFramebuffer(e.DRAW_FRAMEBUFFER, me.__webglFramebuffer);
        for (let m = 0; m < o.length; m++) {
          if (c.resolveDepthBuffer && (c.depthBuffer && (Z |= e.DEPTH_BUFFER_BIT), c.stencilBuffer && c.resolveStencilBuffer && (Z |= e.STENCIL_BUFFER_BIT)), w) {
            e.framebufferRenderbuffer(e.READ_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.RENDERBUFFER, me.__webglColorRenderbuffer[m]);
            const Y = i.get(o[m]).__webglTexture;
            e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, Y, 0);
          }
          e.blitFramebuffer(0, 0, D, ne, 0, 0, D, ne, Z, e.NEAREST), v === !0 && (Fe.length = 0, Fe.push(e.COLOR_ATTACHMENT0 + m), c.depthBuffer && c.storeMultisampledDepthBuffer === !1 && Fe.push(de), e.invalidateFramebuffer(e.READ_FRAMEBUFFER, Fe));
        }
        if (n.bindFramebuffer(e.READ_FRAMEBUFFER, null), n.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), w) for (let m = 0; m < o.length; m++) {
          n.bindFramebuffer(e.FRAMEBUFFER, me.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + m, e.RENDERBUFFER, me.__webglColorRenderbuffer[m]);
          const Y = i.get(o[m]).__webglTexture;
          n.bindFramebuffer(e.FRAMEBUFFER, me.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + m, e.TEXTURE_2D, Y, 0);
        }
        n.bindFramebuffer(e.DRAW_FRAMEBUFFER, me.__webglMultisampledFramebuffer);
      } else if (c.depthBuffer && c.storeMultisampledDepthBuffer === !1 && v) {
        const o = c.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
        e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER, [o]);
      }
    }
  }
  function h(c) {
    return Math.min(a.maxSamples, c.samples);
  }
  function W(c) {
    const o = i.get(c);
    return c.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && o.__useRenderToTexture !== !1;
  }
  function I(c) {
    const o = l.render.frame;
    C.get(c) !== o && (C.set(c, o), c.update());
  }
  function O(c, o) {
    const D = c.colorSpace, ne = c.format, Z = c.type;
    return c.isCompressedTexture === !0 || c.isVideoTexture === !0 || D !== "srgb-linear" && D !== "" && (dn.getTransfer(D) === "srgb" ? (ne !== 1023 || Z !== 1009) && Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : fn("WebGLTextures: Unsupported texture color space:", D)), o;
  }
  function se(c) {
    return typeof HTMLImageElement < "u" && c instanceof HTMLImageElement ? (S.width = c.naturalWidth || c.width, S.height = c.naturalHeight || c.height) : typeof VideoFrame < "u" && c instanceof VideoFrame ? (S.width = c.displayWidth, S.height = c.displayHeight) : (S.width = c.width, S.height = c.height), S;
  }
  this.allocateTextureUnit = le, this.resetTextureUnits = re, this.getTextureUnits = Ce, this.setTextureUnits = Ue, this.setTexture2D = Te, this.setTexture2DArray = De, this.setTexture3D = Ne, this.setTextureCube = Me, this.rebindTextures = ln, this.setupRenderTarget = L, this.updateRenderTargetMipmap = pn, this.updateMultisampleRenderTarget = cn, this.setupDepthRenderbuffer = Qe, this.setupFrameBufferTexture = en, this.useMultisampledRTT = W, this.dispose = te;
}
function Bs(e, t) {
  function n(i, a = "") {
    let r;
    const l = dn.getTransfer(a);
    if (i === 1009) return e.UNSIGNED_BYTE;
    if (i === 1017) return e.UNSIGNED_SHORT_4_4_4_4;
    if (i === 1018) return e.UNSIGNED_SHORT_5_5_5_1;
    if (i === 35902) return e.UNSIGNED_INT_5_9_9_9_REV;
    if (i === 35899) return e.UNSIGNED_INT_10F_11F_11F_REV;
    if (i === 1010) return e.BYTE;
    if (i === 1011) return e.SHORT;
    if (i === 1012) return e.UNSIGNED_SHORT;
    if (i === 1013) return e.INT;
    if (i === 1014) return e.UNSIGNED_INT;
    if (i === 1015) return e.FLOAT;
    if (i === 1016) return e.HALF_FLOAT;
    if (i === 1021) return e.ALPHA;
    if (i === 1022) return e.RGB;
    if (i === 1023) return e.RGBA;
    if (i === 1026) return e.DEPTH_COMPONENT;
    if (i === 1027) return e.DEPTH_STENCIL;
    if (i === 1028) return e.RED;
    if (i === 1029) return e.RED_INTEGER;
    if (i === 1030) return e.RG;
    if (i === 1031) return e.RG_INTEGER;
    if (i === 1033) return e.RGBA_INTEGER;
    if (i === 33776 || i === 33777 || i === 33778 || i === 33779)
      if (l === "srgb")
        if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
          if (i === 33776) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (i === 33777) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (i === 33778) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (i === 33779) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
        if (i === 33776) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (i === 33777) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (i === 33778) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (i === 33779) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (i === 35840 || i === 35841 || i === 35842 || i === 35843)
      if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
        if (i === 35840) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (i === 35841) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (i === 35842) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (i === 35843) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (i === 36196 || i === 37492 || i === 37496 || i === 37488 || i === 37489 || i === 37490 || i === 37491)
      if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
        if (i === 36196 || i === 37492) return l === "srgb" ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (i === 37496) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
        if (i === 37488) return r.COMPRESSED_R11_EAC;
        if (i === 37489) return r.COMPRESSED_SIGNED_R11_EAC;
        if (i === 37490) return r.COMPRESSED_RG11_EAC;
        if (i === 37491) return r.COMPRESSED_SIGNED_RG11_EAC;
      } else return null;
    if (i === 37808 || i === 37809 || i === 37810 || i === 37811 || i === 37812 || i === 37813 || i === 37814 || i === 37815 || i === 37816 || i === 37817 || i === 37818 || i === 37819 || i === 37820 || i === 37821)
      if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (i === 37808) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (i === 37809) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (i === 37810) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (i === 37811) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (i === 37812) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (i === 37813) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (i === 37814) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (i === 37815) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (i === 37816) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (i === 37817) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (i === 37818) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (i === 37819) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (i === 37820) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (i === 37821) return l === "srgb" ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (i === 36492 || i === 36494 || i === 36495)
      if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
        if (i === 36492) return l === "srgb" ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (i === 36494) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (i === 36495) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (i === 36283 || i === 36284 || i === 36285 || i === 36286)
      if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
        if (i === 36283) return r.COMPRESSED_RED_RGTC1_EXT;
        if (i === 36284) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (i === 36285) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (i === 36286) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return i === 1020 ? e.UNSIGNED_INT_24_8 : e[i] !== void 0 ? e[i] : null;
  }
  return { convert: n };
}
var Gs = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Hs = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`, Vs = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (this.texture === null) {
      const n = new tr(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, n = new kn({
        vertexShader: Gs,
        fragmentShader: Hs,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: t.z },
          depthHeight: { value: t.w }
        }
      });
      this.mesh = new yn(new Lt(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}, zs = class extends da {
  constructor(e, t) {
    super();
    const n = this;
    let i = null, a = 1, r = null, l = "local-floor", _ = 1, v = null, S = null, C = null, P = null, M = null, T = null;
    const R = typeof XRWebGLBinding < "u", F = new Vs(), d = {}, u = t.getContextAttributes();
    let A = null, B = null;
    const E = [], y = [], x = new hn();
    let s = null, g = null;
    const V = new Et();
    V.viewport = new Cn();
    const j = new Et();
    j.viewport = new Cn();
    const q = [V, j], ie = new pa();
    let G = null, Q = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(le) {
      let pe = E[le];
      return pe === void 0 && (pe = new Nt(), E[le] = pe), pe.getTargetRaySpace();
    }, this.getControllerGrip = function(le) {
      let pe = E[le];
      return pe === void 0 && (pe = new Nt(), E[le] = pe), pe.getGripSpace();
    }, this.getHand = function(le) {
      let pe = E[le];
      return pe === void 0 && (pe = new Nt(), E[le] = pe), pe.getHandSpace();
    };
    function te(le) {
      const pe = y.indexOf(le.inputSource);
      if (pe === -1) return;
      const Te = E[pe];
      Te !== void 0 && (Te.update(le.inputSource, le.frame, v || r), Te.dispatchEvent({
        type: le.type,
        data: le.inputSource
      }));
    }
    function ee() {
      i.removeEventListener("select", te), i.removeEventListener("selectstart", te), i.removeEventListener("selectend", te), i.removeEventListener("squeeze", te), i.removeEventListener("squeezestart", te), i.removeEventListener("squeezeend", te), i.removeEventListener("end", ee), i.removeEventListener("inputsourceschange", U);
      for (let le = 0; le < E.length; le++) {
        const pe = y[le];
        pe !== null && (y[le] = null, E[le].disconnect(pe));
      }
      G = null, Q = null, F.reset();
      for (const le in d) delete d[le];
      if (e.setRenderTarget(A), M = null, P = null, C = null, i = null, B = null, Ue.stop(), n.isPresenting = !1, e.setPixelRatio(s), e.setSize(x.width, x.height, !1), g !== null) {
        const le = g.camera;
        le.fov = g.fov, le.zoom = g.zoom, le.updateProjectionMatrix(), g = null;
      }
      n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(le) {
      a = le, n.isPresenting === !0 && Je("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(le) {
      l = le, n.isPresenting === !0 && Je("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return v || r;
    }, this.setReferenceSpace = function(le) {
      v = le;
    }, this.getBaseLayer = function() {
      return P !== null ? P : M;
    }, this.getBinding = function() {
      return C === null && R && (C = new XRWebGLBinding(i, t)), C;
    }, this.getFrame = function() {
      return T;
    }, this.getSession = function() {
      return i;
    }, this.setSession = async function(le) {
      if (i = le, i !== null) {
        if (A = e.getRenderTarget(), i.addEventListener("select", te), i.addEventListener("selectstart", te), i.addEventListener("selectend", te), i.addEventListener("squeeze", te), i.addEventListener("squeezestart", te), i.addEventListener("squeezeend", te), i.addEventListener("end", ee), i.addEventListener("inputsourceschange", U), u.xrCompatible !== !0 && await t.makeXRCompatible(), s = e.getPixelRatio(), e.getSize(x), R && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let pe = null, Te = null, De = null;
          u.depth && (De = u.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, pe = u.stencil ? At : Kt, Te = u.stencil ? ei : Rt);
          const Ne = {
            colorFormat: t.RGBA8,
            depthFormat: De,
            scaleFactor: a
          };
          C = this.getBinding(), P = C.createProjectionLayer(Ne), i.updateRenderState({ layers: [P] }), e.setPixelRatio(1), e.setSize(P.textureWidth, P.textureHeight, !1), B = new Ln(P.textureWidth, P.textureHeight, {
            format: Si,
            type: Yn,
            depthTexture: new at(P.textureWidth, P.textureHeight, Te, void 0, void 0, void 0, void 0, void 0, void 0, pe),
            stencilBuffer: u.stencil,
            colorSpace: e.outputColorSpace,
            samples: u.antialias ? 4 : 0,
            resolveDepthBuffer: P.ignoreDepthValues === !1,
            resolveStencilBuffer: P.ignoreDepthValues === !1,
            storeMultisampledDepthBuffer: P.ignoreDepthValues === !1,
            storeMultisampledStencilBuffer: P.ignoreDepthValues === !1
          });
        } else {
          const pe = {
            antialias: u.antialias,
            alpha: !0,
            depth: u.depth,
            stencil: u.stencil,
            framebufferScaleFactor: a
          };
          M = new XRWebGLLayer(i, t, pe), i.updateRenderState({ baseLayer: M }), e.setPixelRatio(1), e.setSize(M.framebufferWidth, M.framebufferHeight, !1), B = new Ln(M.framebufferWidth, M.framebufferHeight, {
            format: Si,
            type: Yn,
            colorSpace: e.outputColorSpace,
            stencilBuffer: u.stencil,
            resolveDepthBuffer: M.ignoreDepthValues === !1,
            resolveStencilBuffer: M.ignoreDepthValues === !1,
            storeMultisampledDepthBuffer: M.ignoreDepthValues === !1,
            storeMultisampledStencilBuffer: M.ignoreDepthValues === !1
          });
        }
        B.isXRRenderTarget = !0, this.setFoveation(_), v = null, r = await i.requestReferenceSpace(l), Ue.setContext(i), Ue.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (i !== null) return i.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return F.getDepthTexture();
    };
    function U(le) {
      for (let pe = 0; pe < le.removed.length; pe++) {
        const Te = le.removed[pe], De = y.indexOf(Te);
        De >= 0 && (y[De] = null, E[De].disconnect(Te));
      }
      for (let pe = 0; pe < le.added.length; pe++) {
        const Te = le.added[pe];
        let De = y.indexOf(Te);
        if (De === -1) {
          for (let Me = 0; Me < E.length; Me++) if (Me >= y.length) {
            y.push(Te), De = Me;
            break;
          } else if (y[Me] === null) {
            y[Me] = Te, De = Me;
            break;
          }
          if (De === -1) break;
        }
        const Ne = E[De];
        Ne && Ne.connect(Te);
      }
    }
    function fe(le, pe) {
      pe === null ? le.matrixWorld.copy(le.matrix) : le.matrixWorld.multiplyMatrices(pe.matrixWorld, le.matrix), le.matrixWorldInverse.copy(le.matrixWorld).invert();
    }
    this.updateCamera = function(le) {
      if (i === null) return;
      let pe = le.near, Te = le.far;
      F.texture !== null && (F.depthNear > 0 && (pe = F.depthNear), F.depthFar > 0 && (Te = F.depthFar)), ie.near = j.near = V.near = pe, ie.far = j.far = V.far = Te, (G !== ie.near || Q !== ie.far) && (i.updateRenderState({
        depthNear: ie.near,
        depthFar: ie.far
      }), G = ie.near, Q = ie.far), ie.layers.mask = le.layers.mask | 6, V.layers.mask = ie.layers.mask & -5, j.layers.mask = ie.layers.mask & -3;
      const De = le.parent, Ne = ie.cameras;
      fe(ie, De);
      for (let Me = 0; Me < Ne.length; Me++) fe(Ne[Me], De);
      ie.projectionMatrix.copy(V.projectionMatrix), ie.projectionMatrixInverse.copy(V.projectionMatrixInverse), g === null && le.isPerspectiveCamera && (g = {
        camera: le,
        fov: le.fov,
        zoom: le.zoom
      }), $(le, ie, De);
    };
    function $(le, pe, Te) {
      Te === null ? le.matrix.copy(pe.matrixWorld) : (le.matrix.copy(Te.matrixWorld), le.matrix.invert(), le.matrix.multiply(pe.matrixWorld)), le.matrix.decompose(le.position, le.quaternion, le.scale), le.updateMatrixWorld(!0), le.projectionMatrix.copy(pe.projectionMatrix), le.projectionMatrixInverse.copy(pe.projectionMatrixInverse), le.isPerspectiveCamera && (le.fov = ta * 2 * Math.atan(1 / le.projectionMatrix.elements[5]), le.zoom = 1);
    }
    this.getCamera = function() {
      return ie;
    }, this.getFoveation = function() {
      if (!(P === null && M === null))
        return _;
    }, this.setFoveation = function(le) {
      _ = le, P !== null && (P.fixedFoveation = le), M !== null && M.fixedFoveation !== void 0 && (M.fixedFoveation = le);
    }, this.hasDepthSensing = function() {
      return F.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return F.getMesh(ie);
    }, this.getCameraTexture = function(le) {
      return d[le];
    };
    let re = null;
    function Ce(le, pe) {
      if (S = pe.getViewerPose(v || r), T = pe, S !== null) {
        const Te = S.views;
        M !== null && (e.setRenderTargetFramebuffer(B, M.framebuffer), e.setRenderTarget(B));
        let De = !1;
        Te.length !== ie.cameras.length && (ie.cameras.length = 0, De = !0);
        for (let Me = 0; Me < Te.length; Me++) {
          const He = Te[Me];
          let ze = null;
          if (M !== null) ze = M.getViewport(He);
          else {
            const Ze = C.getViewSubImage(P, He);
            ze = Ze.viewport, Me === 0 && (e.setRenderTargetTextures(B, Ze.colorTexture, Ze.depthStencilTexture), e.setRenderTarget(B));
          }
          let Se = q[Me];
          Se === void 0 && (Se = new Et(), Se.layers.enable(Me), Se.viewport = new Cn(), q[Me] = Se), Se.matrix.fromArray(He.transform.matrix), Se.matrix.decompose(Se.position, Se.quaternion, Se.scale), Se.projectionMatrix.fromArray(He.projectionMatrix), Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(), Se.viewport.set(ze.x, ze.y, ze.width, ze.height), Me === 0 && (ie.matrix.copy(Se.matrix), ie.matrix.decompose(ie.position, ie.quaternion, ie.scale)), De === !0 && ie.cameras.push(Se);
        }
        const Ne = i.enabledFeatures;
        if (Ne && Ne.includes("depth-sensing") && i.depthUsage == "gpu-optimized" && R) {
          C = n.getBinding();
          const Me = C.getDepthInformation(Te[0]);
          Me && Me.isValid && Me.texture && F.init(Me, i.renderState);
        }
        if (Ne && Ne.includes("camera-access") && R) {
          e.state.unbindTexture(), C = n.getBinding();
          for (let Me = 0; Me < Te.length; Me++) {
            const He = Te[Me].camera;
            if (He) {
              let ze = d[He];
              ze || (ze = new tr(), d[He] = ze);
              const Se = C.getCameraImage(He);
              ze.sourceTexture = Se;
            }
          }
        }
      }
      for (let Te = 0; Te < E.length; Te++) {
        const De = y[Te], Ne = E[Te];
        De !== null && Ne !== void 0 && Ne.update(De, pe, v || r);
      }
      re && re(le, pe), pe.detectedPlanes && n.dispatchEvent({
        type: "planesdetected",
        data: pe
      }), T = null;
    }
    const Ue = new _r();
    Ue.setAnimationLoop(Ce), this.setAnimationLoop = function(le) {
      re = le;
    }, this.dispose = function() {
    };
  }
}, ks = /* @__PURE__ */ new Kn(), Pr = /* @__PURE__ */ new We();
Pr.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Ws(e, t) {
  function n(d, u) {
    d.matrixAutoUpdate === !0 && d.updateMatrix(), u.value.copy(d.matrix);
  }
  function i(d, u) {
    u.color.getRGB(d.fogColor.value, lr(e)), u.isFog ? (d.fogNear.value = u.near, d.fogFar.value = u.far) : u.isFogExp2 && (d.fogDensity.value = u.density);
  }
  function a(d, u, A, B, E) {
    u.isNodeMaterial ? u.uniformsNeedUpdate = !1 : u.isMeshBasicMaterial ? r(d, u) : u.isMeshLambertMaterial ? (r(d, u), u.envMap && (d.envMapIntensity.value = u.envMapIntensity)) : u.isMeshToonMaterial ? (r(d, u), P(d, u)) : u.isMeshPhongMaterial ? (r(d, u), C(d, u), u.envMap && (d.envMapIntensity.value = u.envMapIntensity)) : u.isMeshStandardMaterial ? (r(d, u), M(d, u), u.isMeshPhysicalMaterial && T(d, u, E)) : u.isMeshMatcapMaterial ? (r(d, u), R(d, u)) : u.isMeshDepthMaterial ? r(d, u) : u.isMeshDistanceMaterial ? (r(d, u), F(d, u)) : u.isMeshNormalMaterial ? r(d, u) : u.isLineBasicMaterial ? (l(d, u), u.isLineDashedMaterial && _(d, u)) : u.isPointsMaterial ? v(d, u, A, B) : u.isSpriteMaterial ? S(d, u) : u.isShadowMaterial ? (d.color.value.copy(u.color), d.opacity.value = u.opacity) : u.isShaderMaterial && (u.uniformsNeedUpdate = !1);
  }
  function r(d, u) {
    d.opacity.value = u.opacity, u.color && d.diffuse.value.copy(u.color), u.emissive && d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity), u.map && (d.map.value = u.map, n(u.map, d.mapTransform)), u.alphaMap && (d.alphaMap.value = u.alphaMap, n(u.alphaMap, d.alphaMapTransform)), u.bumpMap && (d.bumpMap.value = u.bumpMap, n(u.bumpMap, d.bumpMapTransform), d.bumpScale.value = u.bumpScale, u.side === 1 && (d.bumpScale.value *= -1)), u.normalMap && (d.normalMap.value = u.normalMap, n(u.normalMap, d.normalMapTransform), d.normalScale.value.copy(u.normalScale), u.side === 1 && d.normalScale.value.negate()), u.displacementMap && (d.displacementMap.value = u.displacementMap, n(u.displacementMap, d.displacementMapTransform), d.displacementScale.value = u.displacementScale, d.displacementBias.value = u.displacementBias), u.emissiveMap && (d.emissiveMap.value = u.emissiveMap, n(u.emissiveMap, d.emissiveMapTransform)), u.specularMap && (d.specularMap.value = u.specularMap, n(u.specularMap, d.specularMapTransform)), u.alphaTest > 0 && (d.alphaTest.value = u.alphaTest);
    const A = t.get(u), B = A.envMap, E = A.envMapRotation;
    B && (d.envMap.value = B, d.envMapRotation.value.setFromMatrix4(ks.makeRotationFromEuler(E)).transpose(), B.isCubeTexture && B.isRenderTargetTexture === !1 && d.envMapRotation.value.premultiply(Pr), d.reflectivity.value = u.reflectivity, d.ior.value = u.ior, d.refractionRatio.value = u.refractionRatio), u.lightMap && (d.lightMap.value = u.lightMap, d.lightMapIntensity.value = u.lightMapIntensity, n(u.lightMap, d.lightMapTransform)), u.aoMap && (d.aoMap.value = u.aoMap, d.aoMapIntensity.value = u.aoMapIntensity, n(u.aoMap, d.aoMapTransform));
  }
  function l(d, u) {
    d.diffuse.value.copy(u.color), d.opacity.value = u.opacity, u.map && (d.map.value = u.map, n(u.map, d.mapTransform));
  }
  function _(d, u) {
    d.dashSize.value = u.dashSize, d.totalSize.value = u.dashSize + u.gapSize, d.scale.value = u.scale;
  }
  function v(d, u, A, B) {
    d.diffuse.value.copy(u.color), d.opacity.value = u.opacity, d.size.value = u.size * A, d.scale.value = B * 0.5, u.map && (d.map.value = u.map, n(u.map, d.uvTransform)), u.alphaMap && (d.alphaMap.value = u.alphaMap, n(u.alphaMap, d.alphaMapTransform)), u.alphaTest > 0 && (d.alphaTest.value = u.alphaTest);
  }
  function S(d, u) {
    d.diffuse.value.copy(u.color), d.opacity.value = u.opacity, d.rotation.value = u.rotation, u.map && (d.map.value = u.map, n(u.map, d.mapTransform)), u.alphaMap && (d.alphaMap.value = u.alphaMap, n(u.alphaMap, d.alphaMapTransform)), u.alphaTest > 0 && (d.alphaTest.value = u.alphaTest);
  }
  function C(d, u) {
    d.specular.value.copy(u.specular), d.shininess.value = Math.max(u.shininess, 1e-4);
  }
  function P(d, u) {
    u.gradientMap && (d.gradientMap.value = u.gradientMap);
  }
  function M(d, u) {
    d.metalness.value = u.metalness, u.metalnessMap && (d.metalnessMap.value = u.metalnessMap, n(u.metalnessMap, d.metalnessMapTransform)), d.roughness.value = u.roughness, u.roughnessMap && (d.roughnessMap.value = u.roughnessMap, n(u.roughnessMap, d.roughnessMapTransform)), u.envMap && (d.envMapIntensity.value = u.envMapIntensity);
  }
  function T(d, u, A) {
    d.ior.value = u.ior, u.diffuseRoughness > 0 && (d.diffuseRoughness.value = u.diffuseRoughness, u.diffuseRoughnessMap && (d.diffuseRoughnessMap.value = u.diffuseRoughnessMap, n(u.diffuseRoughnessMap, d.diffuseRoughnessMapTransform))), u.sheen > 0 && (d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen), d.sheenRoughness.value = u.sheenRoughness, u.sheenColorMap && (d.sheenColorMap.value = u.sheenColorMap, n(u.sheenColorMap, d.sheenColorMapTransform)), u.sheenRoughnessMap && (d.sheenRoughnessMap.value = u.sheenRoughnessMap, n(u.sheenRoughnessMap, d.sheenRoughnessMapTransform))), u.clearcoat > 0 && (d.clearcoat.value = u.clearcoat, d.clearcoatRoughness.value = u.clearcoatRoughness, u.clearcoatMap && (d.clearcoatMap.value = u.clearcoatMap, n(u.clearcoatMap, d.clearcoatMapTransform)), u.clearcoatRoughnessMap && (d.clearcoatRoughnessMap.value = u.clearcoatRoughnessMap, n(u.clearcoatRoughnessMap, d.clearcoatRoughnessMapTransform)), u.clearcoatNormalMap && (d.clearcoatNormalMap.value = u.clearcoatNormalMap, n(u.clearcoatNormalMap, d.clearcoatNormalMapTransform), d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale), u.side === 1 && d.clearcoatNormalScale.value.negate())), u.dispersion > 0 && (d.dispersion.value = u.dispersion), u.retroreflectivity > 0 && (d.retroreflectivity.value = u.retroreflectivity), u.iridescence > 0 && (d.iridescence.value = u.iridescence, d.iridescenceIOR.value = u.iridescenceIOR, d.iridescenceThicknessMinimum.value = u.iridescenceThicknessMinimum, d.iridescenceThicknessMaximum.value = u.iridescenceThicknessMaximum, u.iridescenceMap && (d.iridescenceMap.value = u.iridescenceMap, n(u.iridescenceMap, d.iridescenceMapTransform)), u.iridescenceThicknessMap && (d.iridescenceThicknessMap.value = u.iridescenceThicknessMap, n(u.iridescenceThicknessMap, d.iridescenceThicknessMapTransform))), u.transmission > 0 && (d.transmission.value = u.transmission, d.transmissionSamplerMap.value = A.texture, d.transmissionSamplerSize.value.set(A.width, A.height), u.transmissionMap && (d.transmissionMap.value = u.transmissionMap, n(u.transmissionMap, d.transmissionMapTransform)), d.thickness.value = u.thickness, u.thicknessMap && (d.thicknessMap.value = u.thicknessMap, n(u.thicknessMap, d.thicknessMapTransform)), d.attenuationDistance.value = u.attenuationDistance, d.attenuationColor.value.copy(u.attenuationColor)), u.anisotropy > 0 && (d.anisotropyVector.value.set(u.anisotropy * Math.cos(u.anisotropyRotation), u.anisotropy * Math.sin(u.anisotropyRotation)), u.anisotropyMap && (d.anisotropyMap.value = u.anisotropyMap, n(u.anisotropyMap, d.anisotropyMapTransform))), d.specularIntensity.value = u.specularIntensity, d.specularColor.value.copy(u.specularColor), u.specularColorMap && (d.specularColorMap.value = u.specularColorMap, n(u.specularColorMap, d.specularColorMapTransform)), u.specularIntensityMap && (d.specularIntensityMap.value = u.specularIntensityMap, n(u.specularIntensityMap, d.specularIntensityMapTransform));
  }
  function R(d, u) {
    u.matcap && (d.matcap.value = u.matcap);
  }
  function F(d, u) {
    const A = t.get(u).light;
    d.referencePosition.value.setFromMatrixPosition(A.matrixWorld), d.nearDistance.value = A.shadow.camera.near, d.farDistance.value = A.shadow.camera.far;
  }
  return {
    refreshFogUniforms: i,
    refreshMaterialUniforms: a
  };
}
function Xs(e, t, n, i) {
  let a = {}, r = {};
  function l(A, B) {
    const E = B.program;
    i.uniformBlockBinding(A, E, a[A.id]);
  }
  function _(A, B) {
    let E = a[A.id];
    E === void 0 && (R(A), E = v(A), a[A.id] = E, A.addEventListener("dispose", d));
    const y = B.program;
    i.updateUBOMapping(A, y);
    const x = t.render.frame;
    r[A.id] !== x && (S(A), r[A.id] = x);
  }
  function v(A) {
    const B = e.createBuffer(), E = A.__size, y = A.usage;
    return e.bindBuffer(e.UNIFORM_BUFFER, B), e.bufferData(e.UNIFORM_BUFFER, E, y), e.bindBuffer(e.UNIFORM_BUFFER, null), B;
  }
  function S(A) {
    const B = a[A.id], E = A.uniforms, y = A.__cache;
    e.bindBuffer(e.UNIFORM_BUFFER, B);
    for (let x = 0, s = E.length; x < s; x++) {
      const g = E[x];
      if (Array.isArray(g)) for (let V = 0, j = g.length; V < j; V++) C(g[V], x, V, y);
      else C(g, x, 0, y);
    }
    e.bindBuffer(e.UNIFORM_BUFFER, null);
  }
  function C(A, B, E, y) {
    if (M(A, B, E, y) === !0) {
      const x = A.__offset, s = A.value;
      if (Array.isArray(s)) {
        let g = 0;
        for (let V = 0; V < s.length; V++) {
          const j = s[V], q = F(j, !0);
          P(j, A.__data, g), g += q.storage / Float32Array.BYTES_PER_ELEMENT;
        }
      } else P(s, A.__data, 0);
      e.bufferSubData(e.UNIFORM_BUFFER, x, A.__data);
    }
  }
  function P(A, B, E) {
    typeof A == "number" || typeof A == "boolean" ? B[E] = A : A.isMatrix3 ? (B[E] = A.elements[0], B[E + 1] = A.elements[1], B[E + 2] = A.elements[2], B[E + 3] = 0, B[E + 4] = A.elements[3], B[E + 5] = A.elements[4], B[E + 6] = A.elements[5], B[E + 7] = 0, B[E + 8] = A.elements[6], B[E + 9] = A.elements[7], B[E + 10] = A.elements[8], B[E + 11] = 0) : ArrayBuffer.isView(A) ? B.set(A.subarray(0, B.length - E), E) : A.toArray(B, E);
  }
  function M(A, B, E, y) {
    const x = A.value, s = B + "_" + E;
    if (Array.isArray(x)) {
      y[s] === void 0 && (y[s] = []);
      const g = y[s];
      let V = !1;
      for (let j = 0; j < x.length; j++) T(x[j], g, j) === !0 && (V = !0);
      return V;
    }
    return T(x, y, s);
  }
  function T(A, B, E) {
    if (B[E] === void 0)
      return typeof A == "number" || typeof A == "boolean" ? B[E] = A : ArrayBuffer.isView(A) ? B[E] = A.slice() : B[E] = A.clone(), !0;
    {
      const y = B[E];
      if (typeof A == "number" || typeof A == "boolean") {
        if (y !== A)
          return B[E] = A, !0;
      } else {
        if (ArrayBuffer.isView(A)) return !0;
        if (y.equals(A) === !1)
          return y.copy(A), !0;
      }
    }
    return !1;
  }
  function R(A) {
    const B = A.uniforms;
    let E = 0;
    const y = 16;
    for (let s = 0, g = B.length; s < g; s++) {
      const V = Array.isArray(B[s]) ? B[s] : [B[s]];
      for (let j = 0, q = V.length; j < q; j++) {
        const ie = V[j], G = Array.isArray(ie.value) ? ie.value : [ie.value], Q = Array.isArray(B[s]) || Array.isArray(ie.value);
        let te = E;
        for (let ee = 0, U = G.length; ee < U; ee++) {
          const fe = F(G[ee], Q), $ = E % y, re = $ % fe.boundary, Ce = $ + re;
          E += re, Ce !== 0 && y - Ce < fe.storage && (E += y - Ce), ee === 0 && (te = E), E += fe.storage;
        }
        ie.__data = new (ie.type === "int" ? Int32Array : ie.type === "uint" ? Uint32Array : Float32Array)((E - te) / Float32Array.BYTES_PER_ELEMENT), ie.__offset = te;
      }
    }
    const x = E % y;
    return x > 0 && (E += y - x), A.__size = E, A.__cache = {}, this;
  }
  function F(A, B) {
    const E = {
      boundary: 0,
      storage: 0
    };
    return typeof A == "number" || typeof A == "boolean" ? (E.boundary = 4, E.storage = 4) : A.isVector2 ? (E.boundary = 8, E.storage = 8) : A.isVector3 || A.isColor ? (E.boundary = 16, E.storage = 12) : A.isVector4 ? (E.boundary = 16, E.storage = 16) : A.isMatrix3 ? (E.boundary = 16, E.storage = 48) : A.isMatrix4 ? (E.boundary = 16, E.storage = 64) : A.isTexture ? Je("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(A) ? (E.boundary = 16, E.storage = A.byteLength) : Je("WebGLRenderer: Unsupported uniform value type.", A), B === !0 && (E.boundary = 16, E.storage = Math.ceil(E.storage / 16) * 16), E;
  }
  function d(A) {
    const B = A.target;
    B.removeEventListener("dispose", d), e.deleteBuffer(a[B.id]), delete a[B.id], delete r[B.id];
  }
  function u() {
    for (const A in a) e.deleteBuffer(a[A]);
    a = {}, r = {};
  }
  return {
    bind: l,
    update: _,
    dispose: u
  };
}
var qs = new Uint16Array([
  12469,
  15057,
  12620,
  14925,
  13266,
  14620,
  13807,
  14376,
  14323,
  13990,
  14545,
  13625,
  14713,
  13328,
  14840,
  12882,
  14931,
  12528,
  14996,
  12233,
  15039,
  11829,
  15066,
  11525,
  15080,
  11295,
  15085,
  10976,
  15082,
  10705,
  15073,
  10495,
  13880,
  14564,
  13898,
  14542,
  13977,
  14430,
  14158,
  14124,
  14393,
  13732,
  14556,
  13410,
  14702,
  12996,
  14814,
  12596,
  14891,
  12291,
  14937,
  11834,
  14957,
  11489,
  14958,
  11194,
  14943,
  10803,
  14921,
  10506,
  14893,
  10278,
  14858,
  9960,
  14484,
  14039,
  14487,
  14025,
  14499,
  13941,
  14524,
  13740,
  14574,
  13468,
  14654,
  13106,
  14743,
  12678,
  14818,
  12344,
  14867,
  11893,
  14889,
  11509,
  14893,
  11180,
  14881,
  10751,
  14852,
  10428,
  14812,
  10128,
  14765,
  9754,
  14712,
  9466,
  14764,
  13480,
  14764,
  13475,
  14766,
  13440,
  14766,
  13347,
  14769,
  13070,
  14786,
  12713,
  14816,
  12387,
  14844,
  11957,
  14860,
  11549,
  14868,
  11215,
  14855,
  10751,
  14825,
  10403,
  14782,
  10044,
  14729,
  9651,
  14666,
  9352,
  14599,
  9029,
  14967,
  12835,
  14966,
  12831,
  14963,
  12804,
  14954,
  12723,
  14936,
  12564,
  14917,
  12347,
  14900,
  11958,
  14886,
  11569,
  14878,
  11247,
  14859,
  10765,
  14828,
  10401,
  14784,
  10011,
  14727,
  9600,
  14660,
  9289,
  14586,
  8893,
  14508,
  8533,
  15111,
  12234,
  15110,
  12234,
  15104,
  12216,
  15092,
  12156,
  15067,
  12010,
  15028,
  11776,
  14981,
  11500,
  14942,
  11205,
  14902,
  10752,
  14861,
  10393,
  14812,
  9991,
  14752,
  9570,
  14682,
  9252,
  14603,
  8808,
  14519,
  8445,
  14431,
  8145,
  15209,
  11449,
  15208,
  11451,
  15202,
  11451,
  15190,
  11438,
  15163,
  11384,
  15117,
  11274,
  15055,
  10979,
  14994,
  10648,
  14932,
  10343,
  14871,
  9936,
  14803,
  9532,
  14729,
  9218,
  14645,
  8742,
  14556,
  8381,
  14461,
  8020,
  14365,
  7603,
  15273,
  10603,
  15272,
  10607,
  15267,
  10619,
  15256,
  10631,
  15231,
  10614,
  15182,
  10535,
  15118,
  10389,
  15042,
  10167,
  14963,
  9787,
  14883,
  9447,
  14800,
  9115,
  14710,
  8665,
  14615,
  8318,
  14514,
  7911,
  14411,
  7507,
  14279,
  7198,
  15314,
  9675,
  15313,
  9683,
  15309,
  9712,
  15298,
  9759,
  15277,
  9797,
  15229,
  9773,
  15166,
  9668,
  15084,
  9487,
  14995,
  9274,
  14898,
  8910,
  14800,
  8539,
  14697,
  8234,
  14590,
  7790,
  14479,
  7409,
  14367,
  7067,
  14178,
  6621,
  15337,
  8619,
  15337,
  8631,
  15333,
  8677,
  15325,
  8769,
  15305,
  8871,
  15264,
  8940,
  15202,
  8909,
  15119,
  8775,
  15022,
  8565,
  14916,
  8328,
  14804,
  8009,
  14688,
  7614,
  14569,
  7287,
  14448,
  6888,
  14321,
  6483,
  14088,
  6171,
  15350,
  7402,
  15350,
  7419,
  15347,
  7480,
  15340,
  7613,
  15322,
  7804,
  15287,
  7973,
  15229,
  8057,
  15148,
  8012,
  15046,
  7846,
  14933,
  7611,
  14810,
  7357,
  14682,
  7069,
  14552,
  6656,
  14421,
  6316,
  14251,
  5948,
  14007,
  5528,
  15356,
  5942,
  15356,
  5977,
  15353,
  6119,
  15348,
  6294,
  15332,
  6551,
  15302,
  6824,
  15249,
  7044,
  15171,
  7122,
  15070,
  7050,
  14949,
  6861,
  14818,
  6611,
  14679,
  6349,
  14538,
  6067,
  14398,
  5651,
  14189,
  5311,
  13935,
  4958,
  15359,
  4123,
  15359,
  4153,
  15356,
  4296,
  15353,
  4646,
  15338,
  5160,
  15311,
  5508,
  15263,
  5829,
  15188,
  6042,
  15088,
  6094,
  14966,
  6001,
  14826,
  5796,
  14678,
  5543,
  14527,
  5287,
  14377,
  4985,
  14133,
  4586,
  13869,
  4257,
  15360,
  1563,
  15360,
  1642,
  15358,
  2076,
  15354,
  2636,
  15341,
  3350,
  15317,
  4019,
  15273,
  4429,
  15203,
  4732,
  15105,
  4911,
  14981,
  4932,
  14836,
  4818,
  14679,
  4621,
  14517,
  4386,
  14359,
  4156,
  14083,
  3795,
  13808,
  3437,
  15360,
  122,
  15360,
  137,
  15358,
  285,
  15355,
  636,
  15344,
  1274,
  15322,
  2177,
  15281,
  2765,
  15215,
  3223,
  15120,
  3451,
  14995,
  3569,
  14846,
  3567,
  14681,
  3466,
  14511,
  3305,
  14344,
  3121,
  14037,
  2800,
  13753,
  2467,
  15360,
  0,
  15360,
  1,
  15359,
  21,
  15355,
  89,
  15346,
  253,
  15325,
  479,
  15287,
  796,
  15225,
  1148,
  15133,
  1492,
  15008,
  1749,
  14856,
  1882,
  14685,
  1886,
  14506,
  1783,
  14324,
  1608,
  13996,
  1398,
  13702,
  1183
]), In = null;
function Ys() {
  return In === null && (In = new $r(qs, 16, 16, Xt, Gn), In.name = "DFG_LUT", In.minFilter = Bn, In.magFilter = Bn, In.wrapS = Yt, In.wrapT = Yt, In.generateMipmaps = !1, In.needsUpdate = !0), In;
}
var Ks = class {
  constructor(e = {}) {
    const { canvas: t = kr(), context: n = null, depth: i = !0, stencil: a = !1, alpha: r = !1, antialias: l = !1, premultipliedAlpha: _ = !0, preserveDrawingBuffer: v = !1, powerPreference: S = "default", failIfMajorPerformanceCaveat: C = !1, reversedDepthBuffer: P = !1, outputBufferType: M = Yn } = e;
    this.isWebGLRenderer = !0;
    let T;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      T = n.getContextAttributes().alpha;
    } else T = r;
    const R = M, F = /* @__PURE__ */ new Set([
      Qr,
      Gr,
      _a
    ]), d = /* @__PURE__ */ new Set([
      Yn,
      Rt,
      Yr,
      ei,
      Vr,
      Hr
    ]), u = /* @__PURE__ */ new Uint32Array(4), A = /* @__PURE__ */ new Int32Array(4), B = {
      textures: [],
      min: [],
      max: [],
      resolution: [],
      intensity: []
    };
    let E = null, y = null;
    const x = [], s = [];
    let g = null;
    this.domElement = t, this.debug = {
      checkShaderErrors: !0,
      diagnostics: { keywords: !1 },
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = 0, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const V = this;
    let j = !1, q = null, ie = null, G = null, Q = null;
    this._outputColorSpace = st;
    let te = 0, ee = 0, U = null, fe = -1, $ = null;
    const re = new Cn(), Ce = new Cn();
    let Ue = null;
    const le = new an(0);
    let pe = 0, Te = t.width, De = t.height, Ne = 1, Me = null, He = null;
    const ze = new Cn(0, 0, Te, De), Se = new Cn(0, 0, Te, De);
    let Ze = !1;
    const on = new sr(), Oe = new Kr();
    let ke = !1, tn = !1;
    const Mn = new Kn(), en = new we(), $e = new Cn(), sn = {
      background: null,
      fog: null,
      environment: null,
      overrideMaterial: null,
      isScene: !0
    };
    let Qe = !1;
    function ln() {
      return U === null ? Ne : 1;
    }
    let L = n;
    function pn(f, b) {
      return t.getContext(f, b);
    }
    let Fe, cn, h, W, I, O, se, c, o, D, ne, Z, de, me, w, m, Y, oe, p, X, N, ae, he;
    try {
      const f = {
        alpha: !0,
        depth: i,
        stencil: a,
        antialias: l,
        premultipliedAlpha: _,
        preserveDrawingBuffer: v,
        powerPreference: S,
        failIfMajorPerformanceCaveat: C
      };
      if ("setAttribute" in t && t.setAttribute("data-engine", "three.js r188"), t.addEventListener("webglcontextlost", ve, !1), t.addEventListener("webglcontextrestored", be, !1), t.addEventListener("webglcontextcreationerror", _e, !1), L === null) {
        const b = "webgl2";
        if (L = pn(b, f), L === null)
          throw pn(b) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
      z();
    } catch (f) {
      throw t.removeEventListener("webglcontextlost", ve, !1), t.removeEventListener("webglcontextrestored", be, !1), t.removeEventListener("webglcontextcreationerror", _e, !1), fn("WebGLRenderer: " + f.message), f;
    }
    function z() {
      Fe = new $a(L), Fe.init(), N = new Bs(L, Fe), cn = new Ga(L, Fe, e, N), h = new Os(L, Fe), cn.reversedDepthBuffer && P && h.buffers.depth.setReversed(!0), ie = L.createFramebuffer(), G = L.createFramebuffer(), Q = L.createFramebuffer(), W = new Ja(L), I = new Ts(), O = new Fs(L, Fe, h, I, cn, N, W), se = new Za(V), c = new La(L), ae = new Fa(L, c), o = new Qa(L, c, W, ae), D = new no(L, o, c, ae, W), oe = new eo(L, cn, O), w = new Ha(I), ne = new Es(V, se, Fe, cn, ae, w), Z = new Ws(V, I), de = new As(), me = new Ls(Fe), Y = new Oa(V, se, h, D, T, _), m = new Is(V, D, cn), he = new Xs(L, W, cn, h), p = new Ba(L, Fe, W), X = new ja(L, Fe, W), W.programs = ne.programs, V.capabilities = cn, V.extensions = Fe, V.properties = I, V.renderLists = de, V.shadowMap = m, V.state = h, V.info = W;
    }
    R !== 1009 && (g = new io(R, t.width, t.height, l, i, a));
    const J = new zs(V, L);
    this.xr = J, this.getContext = function() {
      return L;
    }, this.getContextAttributes = function() {
      return L.getContextAttributes();
    }, this.forceContextLoss = function() {
      const f = Fe.get("WEBGL_lose_context");
      f && f.loseContext();
    }, this.forceContextRestore = function() {
      const f = Fe.get("WEBGL_lose_context");
      f && f.restoreContext();
    }, this.getPixelRatio = function() {
      return Ne;
    }, this.setPixelRatio = function(f) {
      f === void 0 || f === Ne || (Ne = f, this.setSize(Te, De, !1));
    }, this.getSize = function(f) {
      return f.set(Te, De);
    }, this.setSize = function(f, b, K = !0) {
      if (J.isPresenting) {
        Je("WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      Te = f, De = b, t.width = Math.floor(f * Ne), t.height = Math.floor(b * Ne), K === !0 && (t.style.width = f + "px", t.style.height = b + "px"), g !== null && g.setSize(t.width, t.height), this.setViewport(0, 0, f, b);
    }, this.getDrawingBufferSize = function(f) {
      return f.set(Te * Ne, De * Ne).floor();
    }, this.setDrawingBufferSize = function(f, b, K) {
      Te = f, De = b, Ne = K, t.width = Math.floor(f * K), t.height = Math.floor(b * K), g !== null && g.setSize(t.width, t.height), this.setViewport(0, 0, f, b);
    }, this.setEffects = function(f) {
      if (R === 1009) {
        fn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
        return;
      }
      if (f) {
        for (let b = 0; b < f.length; b++) if (f[b].isOutputPass === !0) {
          Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
          break;
        }
      }
      g.setEffects(f || []);
    }, this.getCurrentViewport = function(f) {
      return f.copy(re);
    }, this.getViewport = function(f) {
      return f.copy(ze);
    }, this.setViewport = function(f, b, K, k) {
      f.isVector4 ? ze.set(f.x, f.y, f.z, f.w) : ze.set(f, b, K, k), h.viewport(re.copy(ze).multiplyScalar(ln()).round());
    }, this.getScissor = function(f) {
      return f.copy(Se);
    }, this.setScissor = function(f, b, K, k) {
      f.isVector4 ? Se.set(f.x, f.y, f.z, f.w) : Se.set(f, b, K, k), h.scissor(Ce.copy(Se).multiplyScalar(ln()).round());
    }, this.getScissorTest = function() {
      return Ze;
    }, this.setScissorTest = function(f) {
      h.setScissorTest(Ze = f);
    }, this.setOpaqueSort = function(f) {
      Me = f;
    }, this.setTransparentSort = function(f) {
      He = f;
    }, this.getClearColor = function(f) {
      return f.copy(Y.getClearColor());
    }, this.setClearColor = function() {
      Y.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Y.getClearAlpha();
    }, this.setClearAlpha = function() {
      Y.setClearAlpha(...arguments);
    }, this.clear = function(f = !0, b = !0, K = !0) {
      let k = 0;
      if (f) {
        let H = !1;
        if (U !== null) {
          const ge = U.texture.format;
          H = F.has(ge);
        }
        if (H) {
          const ge = U.texture.type, xe = d.has(ge), Ee = Y.getClearColor(), Re = Y.getClearAlpha(), Ie = Ee.r, Be = Ee.g, Xe = Ee.b;
          xe ? (u[0] = Ie, u[1] = Be, u[2] = Xe, u[3] = Re, L.clearBufferuiv(L.COLOR, 0, u)) : (A[0] = Ie, A[1] = Be, A[2] = Xe, A[3] = Re, L.clearBufferiv(L.COLOR, 0, A));
        } else k |= L.COLOR_BUFFER_BIT;
      }
      b && (k |= L.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(!0)), K && (k |= L.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), k !== 0 && L.clear(k);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.setNodesHandler = function(f) {
      f.setRenderer(this), q = f;
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", ve, !1), t.removeEventListener("webglcontextrestored", be, !1), t.removeEventListener("webglcontextcreationerror", _e, !1), g !== null && g.dispose(), Y.dispose(), de.dispose(), me.dispose(), O.dispose(), I.dispose(), se.dispose(), D.dispose(), o.dispose(), ae.dispose(), he.dispose(), ne.dispose(), J.dispose(), J.removeEventListener("sessionstart", ut), J.removeEventListener("sessionend", dt), Un.stop();
    };
    function ve(f) {
      f.preventDefault(), hi("WebGLRenderer: Context Lost."), j = !0;
    }
    function be() {
      hi("WebGLRenderer: Context Restored."), j = !1;
      const f = W.autoReset, b = m.enabled, K = m.autoUpdate, k = m.needsUpdate, H = m.type;
      z(), W.autoReset = f, m.enabled = b, m.autoUpdate = K, m.needsUpdate = k, m.type = H;
    }
    function _e(f) {
      fn("WebGLRenderer: A WebGL context could not be created. Reason: ", f.statusMessage);
    }
    function ue(f) {
      const b = f.target;
      b.removeEventListener("dispose", ue), Le(b);
    }
    function Le(f) {
      Ve(f), I.remove(f);
    }
    function Ve(f) {
      const b = I.get(f).programs;
      b !== void 0 && (b.forEach(function(K) {
        ne.releaseProgram(K);
      }), (f.isShaderMaterial || f.isNodeMaterial) && ne.releaseShaderCache(f));
    }
    this.renderBufferDirect = function(f, b, K, k, H, ge) {
      b === null && (b = sn);
      const xe = H.isMesh && H.matrixWorld.determinantAffine() < 0, Ee = Or(f, b, K, k, H);
      h.setMaterial(k, xe);
      let Re = K.index, Ie = 1;
      if (k.wireframe === !0) {
        if (Re = o.getWireframeAttribute(K), Re === void 0) return;
        Ie = 2;
      }
      const Be = K.drawRange, Xe = K.attributes.position;
      let Pe = Be.start * Ie, Ye = (Be.start + Be.count) * Ie;
      ge !== null && (Pe = Math.max(Pe, ge.start * Ie), Ye = Math.min(Ye, (ge.start + ge.count) * Ie)), Re !== null ? (Pe = Math.max(Pe, 0), Ye = Math.min(Ye, Re.count)) : Xe != null && (Pe = Math.max(Pe, 0), Ye = Math.min(Ye, Xe.count));
      const un = Ye - Pe;
      if (un < 0 || un === 1 / 0) return;
      ae.setup(H, k, Ee, K, Re);
      let rn, Ke = p;
      if (Re !== null && (rn = c.get(Re), Ke = X, Ke.setIndex(rn)), H.isMesh)
        k.wireframe === !0 ? (h.setLineWidth(k.wireframeLinewidth * ln()), Ke.setMode(L.LINES)) : Ke.setMode(L.TRIANGLES);
      else if (H.isLine) {
        let En = k.linewidth;
        En === void 0 && (En = 1), h.setLineWidth(En * ln()), H.isLineSegments ? Ke.setMode(L.LINES) : H.isLineLoop ? Ke.setMode(L.LINE_LOOP) : Ke.setMode(L.LINE_STRIP);
      } else H.isPoints ? Ke.setMode(L.POINTS) : H.isSprite && Ke.setMode(L.TRIANGLES);
      if (H.isBatchedMesh)
        if (Fe.get("WEBGL_multi_draw"))
          Ke.renderMultiDraw(H._multiDrawStarts, H._multiDrawCounts, H._multiDrawCount);
        else {
          const En = H._multiDrawStarts, ye = H._multiDrawCounts, Pn = H._multiDrawCount, je = Re ? c.get(Re).bytesPerElement : 1, Wn = I.get(k).currentProgram.getUniforms();
          for (let Tn = 0; Tn < Pn; Tn++)
            Wn.setValue(L, "_gl_DrawID", Tn), Ke.render(En[Tn] / je, ye[Tn]);
        }
      else if (H.isInstancedMesh) Ke.renderInstances(Pe, un, H.count);
      else if (K.isInstancedBufferGeometry) {
        const En = K._maxInstanceCount !== void 0 ? K._maxInstanceCount : 1 / 0, ye = Math.min(K.instanceCount, En);
        Ke.renderInstances(Pe, un, ye);
      } else Ke.render(Pe, un);
    };
    function mn(f, b, K, k) {
      q !== null && f.isNodeMaterial && q.setObject(k, f), ke === !0 && w.setState(f, K, !1), f.transparent === !0 && f.side === 2 && f.forceSinglePass === !1 ? (f.side = 1, f.needsUpdate = !0, et(f, b, k), f.side = 0, f.needsUpdate = !0, et(f, b, k), f.side = 2) : et(f, b, k);
    }
    this.compile = function(f, b, K = null) {
      K === null && (K = f), q !== null && q.renderStart(f, b, K), y = me.get(K), y.init(b), s.push(y), K.traverseVisible(function(H) {
        H.isLight && H.layers.test(b.layers) && (y.pushLight(H), H.castShadow && y.pushShadow(H));
      }), f !== K && f.traverseVisible(function(H) {
        H.isLight && H.layers.test(b.layers) && (y.pushLight(H), H.castShadow && y.pushShadow(H));
      }), y.setupLights(), q !== null && q.updateLights(y.state.lightsArray), tn = this.localClippingEnabled, ke = w.init(this.clippingPlanes, tn), ke === !0 && w.setGlobalState(this.clippingPlanes, b), q !== null && m.render(y.state.shadowsArray, K, b);
      const k = /* @__PURE__ */ new Set();
      return f.traverse(function(H) {
        if (!(H.isMesh || H.isPoints || H.isLine || H.isSprite)) return;
        const ge = H.material;
        if (ge)
          if (Array.isArray(ge)) for (let xe = 0; xe < ge.length; xe++) {
            const Ee = ge[xe];
            mn(Ee, K, b, H), k.add(Ee);
          }
          else
            mn(ge, K, b, H), k.add(ge);
      }), y = s.pop(), q !== null && q.renderEnd(), k;
    }, this.compileAsync = function(f, b, K = null) {
      const k = this.compile(f, b, K);
      return new Promise((H) => {
        function ge() {
          if (k.forEach(function(xe) {
            const Ee = I.get(xe).currentProgram;
            (Ee === void 0 || Ee.isReady()) && k.delete(xe);
          }), k.size === 0) {
            H(f);
            return;
          }
          setTimeout(ge, 10);
        }
        Fe.get("KHR_parallel_shader_compile") !== null ? ge() : setTimeout(ge, 10);
      });
    };
    let Hn = null;
    function ft(f) {
      Hn && Hn(f);
    }
    function ut() {
      Un.stop();
    }
    function dt() {
      Un.start();
    }
    const Un = new _r();
    Un.setAnimationLoop(ft), typeof self < "u" && Un.setContext(self), this.setAnimationLoop = function(f) {
      Hn = f, J.setAnimationLoop(f), f === null ? Un.stop() : Un.start();
    }, J.addEventListener("sessionstart", ut), J.addEventListener("sessionend", dt), this.render = function(f, b) {
      if (b !== void 0 && b.isCamera !== !0) {
        fn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (j === !0) return;
      q !== null && q.renderStart(f, b);
      const K = J.enabled === !0 && J.isPresenting === !0, k = g !== null && (U === null || K) && g.begin(V, U);
      if (f.matrixWorldAutoUpdate === !0 && f.updateMatrixWorld(), b.parent === null && b.matrixWorldAutoUpdate === !0 && b.updateMatrixWorld(), J.enabled === !0 && J.isPresenting === !0 && (g === null || g.isCompositing() === !1) && (J.cameraAutoUpdate === !0 && J.updateCamera(b), b = J.getCamera()), f.isScene === !0 && f.onBeforeRender(V, f, b, U), y = me.get(f, s.length), y.init(b), y.state.textureUnits = O.getTextureUnits(), s.push(y), Mn.multiplyMatrices(b.projectionMatrix, b.matrixWorldInverse), b.isArrayCamera ? Oe.setFromArrayCamera(b) : on.setFromProjectionMatrix(Mn, pi, b.reversedDepth), tn = this.localClippingEnabled, ke = w.init(this.clippingPlanes, tn), E = de.get(f, x.length), E.init(), x.push(E), this.info.render.frame++, J.enabled === !0 && J.isPresenting === !0) {
        const ge = V.xr.getDepthSensingMesh();
        ge !== null && Ut(ge, b, -1 / 0, V.sortObjects);
      }
      Ut(f, b, 0, V.sortObjects), E.finish(), q !== null && q.updateLights(y.state.lightsArray), V.sortObjects === !0 && E.sort(Me, He), Qe = J.enabled === !1 || J.isPresenting === !1 || J.hasDepthSensing() === !1, Qe && Y.addToRenderList(E, f), this.info.autoReset === !0 && this.info.reset(), ke === !0 && w.beginShadows();
      const H = y.state.shadowsArray;
      if (m.render(H, f, b), ke === !0 && w.endShadows(), (k && g.hasRenderPass()) === !1) {
        const ge = E.opaque, xe = E.transmissive;
        if (y.setupLights(), b.isArrayCamera) {
          const Ee = b.cameras;
          if (xe.length > 0) for (let Re = 0, Ie = Ee.length; Re < Ie; Re++) ai(ge, xe, f, Ee[Re]);
          Qe && Y.render(f);
          for (let Re = 0, Ie = Ee.length; Re < Ie; Re++) {
            const Be = Ee[Re];
            ri(E, f, Be, Be.viewport);
          }
        } else
          xe.length > 0 && ai(ge, xe, f, b), Qe && Y.render(f), ri(E, f, b);
      }
      U !== null && ee === 0 && (O.updateMultisampleRenderTarget(U), O.updateRenderTargetMipmap(U)), k && g.end(V), f.isScene === !0 && f.onAfterRender(V, f, b), ae.resetDefaultState(), fe = -1, $ = null, s.pop(), s.length > 0 ? (y = s[s.length - 1], O.setTextureUnits(y.state.textureUnits), ke === !0 && w.setGlobalState(V.clippingPlanes, y.state.camera)) : y = null, x.pop(), x.length > 0 ? E = x[x.length - 1] : E = null, q !== null && q.renderEnd();
    };
    function Ut(f, b, K, k) {
      if (f.visible === !1) return;
      if (f.layers.test(b.layers)) {
        if (f.isGroup) K = f.renderOrder;
        else if (f.isLOD)
          f.autoUpdate === !0 && f.update(b);
        else if (f.isLight)
          y.pushLight(f), f.castShadow && y.pushShadow(f);
        else if (f.isSprite) {
          const ge = b.isArrayCamera ? Oe : on;
          if (!f.frustumCulled || f.intersectsFrustum(ge)) {
            k && $e.setFromMatrixPosition(f.matrixWorld).applyMatrix4(Mn);
            const xe = D.update(f), Ee = f.material;
            Ee.visible && E.push(f, xe, Ee, K, $e.z, null, b);
          }
        } else if (f.isMesh || f.isLine || f.isPoints) {
          const ge = b.isArrayCamera ? Oe : on;
          if (!f.frustumCulled || f.intersectsFrustum(ge)) {
            const xe = D.update(f), Ee = f.material;
            if (k && (f.boundingSphere !== void 0 ? (f.boundingSphere === null && f.computeBoundingSphere(), $e.copy(f.boundingSphere.center)) : (xe.boundingSphere === null && xe.computeBoundingSphere(), $e.copy(xe.boundingSphere.center)), $e.applyMatrix4(f.matrixWorld).applyMatrix4(Mn)), Array.isArray(Ee)) {
              const Re = xe.groups;
              for (let Ie = 0, Be = Re.length; Ie < Be; Ie++) {
                const Xe = Re[Ie], Pe = Ee[Xe.materialIndex];
                Pe && Pe.visible && E.push(f, xe, Pe, K, $e.z, Xe, b);
              }
            } else Ee.visible && E.push(f, xe, Ee, K, $e.z, null, b);
          }
        }
      }
      const H = f.children;
      for (let ge = 0, xe = H.length; ge < xe; ge++) Ut(H[ge], b, K, k);
    }
    function ri(f, b, K, k) {
      const { opaque: H, transmissive: ge, transparent: xe } = f;
      y.setupLightsView(K), ke === !0 && w.setGlobalState(V.clippingPlanes, K), k && h.viewport(re.copy(k)), H.length > 0 && ht(H, b, K), ge.length > 0 && ht(ge, b, K), xe.length > 0 && ht(xe, b, K), h.buffers.depth.setTest(!0), h.buffers.depth.setMask(!0), h.buffers.color.setMask(!0), h.setPolygonOffset(!1);
    }
    function ai(f, b, K, k) {
      if ((K.isScene === !0 ? K.overrideMaterial : null) !== null) return;
      if (y.state.transmissionRenderTarget[k.id] === void 0) {
        const Xe = Fe.has("EXT_color_buffer_half_float") || Fe.has("EXT_color_buffer_float");
        y.state.transmissionRenderTarget[k.id] = new Ln(1, 1, {
          generateMipmaps: !0,
          type: Xe ? Gn : Yn,
          minFilter: ti,
          samples: Math.max(4, cn.samples),
          stencilBuffer: a,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          storeMultisampledDepthBuffer: !1,
          storeMultisampledStencilBuffer: !1,
          colorSpace: dn.workingColorSpace
        });
      }
      const H = y.state.transmissionRenderTarget[k.id], ge = k.viewport || re;
      H.setSize(ge.z * V.transmissionResolutionScale, ge.w * V.transmissionResolutionScale);
      const xe = V.getRenderTarget(), Ee = V.getActiveCubeFace(), Re = V.getActiveMipmapLevel();
      V.setRenderTarget(H), V.getClearColor(le), pe = V.getClearAlpha(), pe < 1 && V.setClearColor(16777215, 0.5), V.clear(), Qe && Y.render(K);
      const Ie = V.toneMapping;
      V.toneMapping = 0;
      const Be = k.viewport;
      if (k.viewport !== void 0 && (k.viewport = void 0), y.setupLightsView(k), ke === !0 && w.setGlobalState(V.clippingPlanes, k), ht(f, K, k), O.updateMultisampleRenderTarget(H), O.updateRenderTargetMipmap(H), Fe.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Xe = !1;
        for (let Pe = 0, Ye = b.length; Pe < Ye; Pe++) {
          const { object: un, geometry: rn, material: Ke, group: En } = b[Pe];
          if (Ke.side === 2 && un.layers.test(k.layers)) {
            const ye = Ke.side;
            Ke.side = 1, Ke.needsUpdate = !0, oi(un, K, k, rn, Ke, En), Ke.side = ye, Ke.needsUpdate = !0, Xe = !0;
          }
        }
        Xe === !0 && (O.updateMultisampleRenderTarget(H), O.updateRenderTargetMipmap(H));
      }
      V.setRenderTarget(xe, Ee, Re), V.setClearColor(le, pe), Be !== void 0 && (k.viewport = Be), V.toneMapping = Ie;
    }
    function ht(f, b, K) {
      const k = b.isScene === !0 ? b.overrideMaterial : null;
      for (let H = 0, ge = f.length; H < ge; H++) {
        const xe = f[H], { object: Ee, geometry: Re, group: Ie } = xe;
        let Be = xe.material;
        Be.allowOverride === !0 && k !== null && (Be = k), Ee.layers.test(K.layers) && oi(Ee, b, K, Re, Be, Ie);
      }
    }
    function oi(f, b, K, k, H, ge) {
      q !== null && H.isNodeMaterial && q.setObject(f, H), f.onBeforeRender(V, b, K, k, H, ge), f.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse, f.matrixWorld), f.normalMatrix.getNormalMatrix(f.modelViewMatrix), H.onBeforeRender(V, b, K, k, f, ge), H.transparent === !0 && H.side === 2 && H.forceSinglePass === !1 ? (H.side = 1, H.needsUpdate = !0, V.renderBufferDirect(K, b, k, H, f, ge), H.side = 0, H.needsUpdate = !0, V.renderBufferDirect(K, b, k, H, f, ge), H.side = 2) : V.renderBufferDirect(K, b, k, H, f, ge), f.onAfterRender(V, b, K, k, H, ge);
    }
    function si(f) {
      let b = 0;
      for (const K of f) K.texture !== null && b++;
      return b;
    }
    function et(f, b, K) {
      b.isScene !== !0 && (b = sn);
      const k = I.get(f), H = y.state.lights, ge = y.state.shadowsArray, xe = H.state.version, Ee = ne.getParameters(f, H.state, ge, b, K, y.state.lightProbeGridArray), Re = ne.getProgramCacheKey(Ee);
      let Ie = k.programs;
      k.environment = f.isMeshStandardMaterial || f.isMeshLambertMaterial || f.isMeshPhongMaterial ? b.environment : null, k.fog = b.fog;
      const Be = f.isMeshStandardMaterial || f.isMeshLambertMaterial && !f.envMap || f.isMeshPhongMaterial && !f.envMap;
      k.envMap = se.get(f.envMap || k.environment, Be), k.envMapRotation = k.environment !== null && f.envMap === null ? b.environmentRotation : f.envMapRotation, Ie === void 0 && (f.addEventListener("dispose", ue), Ie = /* @__PURE__ */ new Map(), k.programs = Ie, k.programVariants = /* @__PURE__ */ new Map());
      let Xe = Ie.get(Re);
      if (Xe !== void 0) {
        if (k.currentProgram === Xe && k.lightsStateVersion === xe)
          return ci(f, Ee), Xe;
      } else
        Ee.uniforms = ne.getUniforms(f), q !== null && f.isNodeMaterial && q.build(f, K, Ee), f.onBeforeCompile(Ee, V), Xe = ne.acquireProgram(Ee, Re), Ie.set(Re, Xe), k.uniforms = Ee.uniforms;
      const Pe = k.uniforms;
      return (!f.isShaderMaterial && !f.isRawShaderMaterial || f.clipping === !0) && (Pe.clippingPlanes = w.uniform), ci(f, Ee), k.needsLights = Br(f), k.lightsStateVersion = xe, k.needsLights && (Pe.ambientLightColor.value = H.state.ambient, Pe.sunLights.value = H.state.sun, Pe.sunLightShadows.value = H.state.sunShadow, Pe.directionalLights.value = H.state.directional, Pe.directionalLightShadows.value = H.state.directionalShadow, Pe.spotLights.value = H.state.spot, Pe.spotLightShadows.value = H.state.spotShadow, Pe.rectAreaLights.value = H.state.rectArea, Pe.ltc_1.value = H.state.rectAreaLTC1, Pe.ltc_2.value = H.state.rectAreaLTC2, Pe.pointLights.value = H.state.point, Pe.pointLightShadows.value = H.state.pointShadow, Pe.hemisphereLights.value = H.state.hemi, Pe.sunShadowMatrix.value = H.state.sunShadowMatrix, Pe.sunShadowCascade.value = H.state.sunShadowCascade, Pe.directionalShadowMatrix.value = H.state.directionalShadowMatrix, Pe.spotLightMatrix.value = H.state.spotLightMatrix, Pe.spotLightMap.value = H.state.spotLightMap, Pe.pointShadowMatrix.value = H.state.pointShadowMatrix), k.numLightProbeGrids = si(y.state.lightProbeGridArray), k.currentProgram = Xe, k.uniformsList = null, Xe;
    }
    function Ir(f, b, K, k, H) {
      const ge = I.get(f), xe = ge.currentProgram.id + "," + k + "," + H;
      let Ee = ge.programVariants.get(xe);
      return Ee === void 0 ? (Ee = et(f, b, K), ge.programVariants.set(xe, Ee)) : (ge.currentProgram = Ee, ge.uniformsList = null, ge.outputColorSpace = k, ge.toneMapping = H), Ee;
    }
    function li(f) {
      if (f.uniformsList === null) {
        const b = f.currentProgram.getUniforms();
        f.uniformsList = xt.seqWithValue(b.seq, f.uniforms);
      }
      return f.uniformsList;
    }
    function ci(f, b) {
      const K = I.get(f);
      K.outputColorSpace = b.outputColorSpace, K.batching = b.batching, K.batchingColor = b.batchingColor, K.instancing = b.instancing, K.instancingColor = b.instancingColor, K.instancingMorph = b.instancingMorph, K.skinning = b.skinning, K.morphTargets = b.morphTargets, K.morphNormals = b.morphNormals, K.morphColors = b.morphColors, K.morphTargetsCount = b.morphTargetsCount, K.numClippingPlanes = b.numClippingPlanes, K.numIntersection = b.numClipIntersection, K.vertexAlphas = b.vertexAlphas, K.vertexTangents = b.vertexTangents, K.toneMapping = b.toneMapping;
    }
    function Or(f, b, K, k, H) {
      b.isScene !== !0 && (b = sn), O.resetTextureUnits();
      const ge = b.fog, xe = k.isMeshStandardMaterial || k.isMeshLambertMaterial || k.isMeshPhongMaterial ? b.environment : null, Ee = U === null ? V.outputColorSpace : U.isXRRenderTarget === !0 ? U.texture.colorSpace : dn.workingColorSpace, Re = k.isMeshStandardMaterial || k.isMeshLambertMaterial && !k.envMap || k.isMeshPhongMaterial && !k.envMap, Ie = se.get(k.envMap || xe, Re), Be = k.vertexColors === !0 && !!K.attributes.color && K.attributes.color.itemSize === 4, Xe = !!K.attributes.tangent && (!!k.normalMap || k.anisotropy > 0), Pe = !!K.morphAttributes.position, Ye = !!K.morphAttributes.normal, un = !!K.morphAttributes.color;
      let rn = 0;
      k.toneMapped && (U === null || U.isXRRenderTarget === !0) && (rn = V.toneMapping);
      const Ke = K.morphAttributes.position || K.morphAttributes.normal || K.morphAttributes.color, En = Ke !== void 0 ? Ke.length : 0, ye = I.get(k), Pn = y.state.lights;
      if (ke === !0 && (tn === !0 || f !== $)) {
        const nn = f === $ && k.id === fe;
        w.setState(k, f, nn);
      }
      let je = !1, Wn = !1;
      k.version === ye.__version ? ye.needsLights && ye.lightsStateVersion !== Pn.state.version || H.isBatchedMesh && ye.batching === !1 || !H.isBatchedMesh && ye.batching === !0 || H.isBatchedMesh && ye.batchingColor === !0 && H._colorsTexture === null || H.isBatchedMesh && ye.batchingColor === !1 && H._colorsTexture !== null || H.isInstancedMesh && ye.instancing === !1 || !H.isInstancedMesh && ye.instancing === !0 || H.isSkinnedMesh && ye.skinning === !1 || !H.isSkinnedMesh && ye.skinning === !0 || H.isInstancedMesh && ye.instancingColor === !0 && H.instanceColor === null || H.isInstancedMesh && ye.instancingColor === !1 && H.instanceColor !== null || H.isInstancedMesh && ye.instancingMorph === !0 && H.morphTexture === null || H.isInstancedMesh && ye.instancingMorph === !1 && H.morphTexture !== null || ye.envMap !== Ie || k.fog === !0 && ye.fog !== ge || ye.numClippingPlanes !== void 0 && (ye.numClippingPlanes !== w.numPlanes || ye.numIntersection !== w.numIntersection) || ye.vertexAlphas !== Be || ye.vertexTangents !== Xe || ye.morphTargets !== Pe || ye.morphNormals !== Ye || ye.morphColors !== un || ye.morphTargetsCount !== En || ye.numLightProbeGrids !== si(y.state.lightProbeGridArray) ? je = !0 : (ye.outputColorSpace !== Ee || ye.toneMapping !== rn) && (Wn = !0) : (je = !0, ye.__version = k.version);
      let Tn = ye.currentProgram;
      (je === !0 || Wn === !0) && (Tn = Wn === !0 ? Ir(k, b, H, Ee, rn) : et(k, b, H), q && k.isNodeMaterial && q.onUpdateProgram(k, Tn, ye));
      let pt = !1, Vn = !1, Xn = !1;
      const qe = Tn.getUniforms(), Sn = ye.uniforms;
      if (h.useProgram(Tn.program) && (pt = !0, Vn = !0, Xn = !0), k.id !== fe && (fe = k.id, Vn = !0), pt || $ !== f) {
        h.buffers.depth.getReversed() && f.reversedDepth !== !0 && (f._reversedDepth = !0, f.updateProjectionMatrix()), qe.setValue(L, "projectionMatrix", f.projectionMatrix), qe.setValue(L, "viewMatrix", f.matrixWorldInverse);
        const nn = qe.map.cameraPosition;
        nn !== void 0 && nn.setValue(L, en.setFromMatrixPosition(f.matrixWorld)), cn.logarithmicDepthBuffer && qe.setValue(L, "logDepthBufFC", 2 / (Math.log(f.far + 1) / Math.LN2)), (k.isMeshPhongMaterial || k.isMeshToonMaterial || k.isMeshLambertMaterial || k.isMeshBasicMaterial || k.isMeshStandardMaterial || k.isShaderMaterial) && qe.setValue(L, "isOrthographic", f.isOrthographicCamera === !0), $ !== f && ($ = f, Vn = !0, Xn = !0);
      }
      if (ye.needsLights && (Pn.state.sunShadowMap.length > 0 && qe.setValue(L, "sunShadowMap", Pn.state.sunShadowMap, O), Pn.state.directionalShadowMap.length > 0 && qe.setValue(L, "directionalShadowMap", Pn.state.directionalShadowMap, O), Pn.state.spotShadowMap.length > 0 && qe.setValue(L, "spotShadowMap", Pn.state.spotShadowMap, O), Pn.state.pointShadowMap.length > 0 && qe.setValue(L, "pointShadowMap", Pn.state.pointShadowMap, O)), H.isSkinnedMesh) {
        qe.setOptional(L, H, "bindMatrix"), qe.setOptional(L, H, "bindMatrixInverse");
        const nn = H.skeleton;
        nn && (nn.boneTexture === null && nn.computeBoneTexture(), qe.setValue(L, "boneTexture", nn.boneTexture, O));
      }
      H.isBatchedMesh && (qe.setOptional(L, H, "batchingTexture"), qe.setValue(L, "batchingTexture", H._matricesTexture, O), qe.setOptional(L, H, "batchingIdTexture"), qe.setValue(L, "batchingIdTexture", H._indirectTexture, O), qe.setOptional(L, H, "batchingColorTexture"), H._colorsTexture !== null && qe.setValue(L, "batchingColorTexture", H._colorsTexture, O));
      const Dn = K.morphAttributes;
      if ((Dn.position !== void 0 || Dn.normal !== void 0 || Dn.color !== void 0) && oe.update(H, K, Tn), (Vn || ye.receiveShadow !== H.receiveShadow) && (ye.receiveShadow = H.receiveShadow, qe.setValue(L, "receiveShadow", H.receiveShadow)), (k.isMeshStandardMaterial || k.isMeshLambertMaterial || k.isMeshPhongMaterial) && k.envMap === null && b.environment !== null && (Sn.envMapIntensity.value = b.environmentIntensity), Sn.dfgLUT !== void 0 && (Sn.dfgLUT.value = Ys()), Vn) {
        if (qe.setValue(L, "toneMappingExposure", V.toneMappingExposure), ye.needsLights && Fr(Sn, Xn), ge && k.fog === !0 && Z.refreshFogUniforms(Sn, ge), Z.refreshMaterialUniforms(Sn, k, Ne, De, y.state.transmissionRenderTarget[f.id]), ye.needsLights && ye.numLightProbeGrids > 0) {
          const nn = B;
          let xn = 0;
          for (const Nn of y.state.lightProbeGridArray)
            Nn.texture !== null && (nn.textures[xn] = Nn.texture, nn.min[xn] = Nn.boundingBox.min, nn.max[xn] = Nn.boundingBox.max, nn.resolution[xn] = Nn.resolution, nn.intensity[xn] = Nn.intensity, xn++);
          for (const Nn in nn) nn[Nn].length = xn;
          Sn.probesSH.value = nn.textures, Sn.probesMin.value = nn.min, Sn.probesMax.value = nn.max, Sn.probesResolution.value = nn.resolution, Sn.probesIntensity.value = nn.intensity;
        }
        xt.upload(L, li(ye), Sn, O);
      }
      if (k.isShaderMaterial && k.uniformsNeedUpdate === !0 && (xt.upload(L, li(ye), Sn, O), k.uniformsNeedUpdate = !1), k.isSpriteMaterial && qe.setValue(L, "center", H.center), qe.setValue(L, "modelViewMatrix", H.modelViewMatrix), qe.setValue(L, "normalMatrix", H.normalMatrix), qe.setValue(L, "modelMatrix", H.matrixWorld), k.uniformsGroups !== void 0) {
        const nn = k.uniformsGroups;
        for (let xn = 0, Nn = nn.length; xn < Nn; xn++) {
          const ui = nn[xn];
          he.update(ui, Tn), he.bind(ui, Tn);
        }
      }
      return Tn;
    }
    function Fr(f, b) {
      f.ambientLightColor.needsUpdate = b, f.sunLights.needsUpdate = b, f.sunLightShadows.needsUpdate = b, f.directionalLights.needsUpdate = b, f.directionalLightShadows.needsUpdate = b, f.pointLights.needsUpdate = b, f.pointLightShadows.needsUpdate = b, f.spotLights.needsUpdate = b, f.spotLightShadows.needsUpdate = b, f.rectAreaLights.needsUpdate = b, f.hemisphereLights.needsUpdate = b;
    }
    function Br(f) {
      return f.isMeshLambertMaterial || f.isMeshToonMaterial || f.isMeshPhongMaterial || f.isMeshStandardMaterial || f.isShadowMaterial || f.isShaderMaterial && f.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return te;
    }, this.getActiveMipmapLevel = function() {
      return ee;
    }, this.getRenderTarget = function() {
      return U;
    }, this.setRenderTargetTextures = function(f, b, K) {
      const k = I.get(f);
      k.__autoAllocateDepthBuffer = f.resolveDepthBuffer === !1, k.__autoAllocateDepthBuffer === !1 && (k.__useRenderToTexture = !1), I.get(f.texture).__webglTexture = b, I.get(f.depthTexture).__webglTexture = k.__autoAllocateDepthBuffer ? void 0 : K, k.__hasExternalTextures = !0;
    }, this.setRenderTargetFramebuffer = function(f, b) {
      const K = I.get(f);
      K.__webglFramebuffer = b, K.__useDefaultFramebuffer = b === void 0;
    }, this.setRenderTarget = function(f, b = 0, K = 0) {
      U = f, te = b, ee = K;
      let k = null, H = !1, ge = !1;
      if (f) {
        const xe = I.get(f);
        if (xe.__useDefaultFramebuffer !== void 0) {
          h.bindFramebuffer(L.FRAMEBUFFER, xe.__webglFramebuffer), re.copy(f.viewport), Ce.copy(f.scissor), Ue = f.scissorTest, h.viewport(re), h.scissor(Ce), h.setScissorTest(Ue), fe = -1;
          return;
        } else if (xe.__webglFramebuffer === void 0) O.setupRenderTarget(f);
        else if (xe.__hasExternalTextures) O.rebindTextures(f, I.get(f.texture).__webglTexture, I.get(f.depthTexture).__webglTexture);
        else if (f.depthBuffer) {
          const Ie = f.depthTexture;
          if (xe.__boundDepthTexture !== Ie) {
            if (Ie !== null && I.has(Ie) && (f.width !== Ie.image.width || f.height !== Ie.image.height)) throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            O.setupDepthRenderbuffer(f);
          }
        }
        const Ee = f.texture;
        (Ee.isData3DTexture || Ee.isDataArrayTexture || Ee.isCompressedArrayTexture) && (ge = !0);
        const Re = I.get(f).__webglFramebuffer;
        f.isWebGLCubeRenderTarget ? (Array.isArray(Re[b]) ? k = Re[b][K] : k = Re[b], H = !0) : f.samples > 0 && O.useMultisampledRTT(f) === !1 ? k = I.get(f).__webglMultisampledFramebuffer : Array.isArray(Re) ? k = Re[K] : k = Re, re.copy(f.viewport), Ce.copy(f.scissor), Ue = f.scissorTest;
      } else
        re.copy(ze).multiplyScalar(Ne).round(), Ce.copy(Se).multiplyScalar(Ne).round(), Ue = Ze;
      if (K !== 0 && (k = ie), h.bindFramebuffer(L.FRAMEBUFFER, k) && h.drawBuffers(f, k), h.viewport(re), h.scissor(Ce), h.setScissorTest(Ue), H) {
        const xe = I.get(f.texture);
        L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_CUBE_MAP_POSITIVE_X + b, xe.__webglTexture, K);
      } else if (ge) {
        const xe = b;
        for (let Ee = 0; Ee < f.textures.length; Ee++) {
          const Re = I.get(f.textures[Ee]);
          L.framebufferTextureLayer(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0 + Ee, Re.__webglTexture, K, xe);
        }
      } else if (f !== null && K !== 0) {
        const xe = I.get(f.texture);
        L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, xe.__webglTexture, K);
      }
      fe = -1;
    };
    function fi(f) {
      const b = I.get(f);
      return (b.__readFormat !== f.format || b.__readType !== f.type) && (b.__readFormat = f.format, b.__readType = f.type, b.__formatReadable = cn.textureFormatReadable(f.format), b.__typeReadable = cn.textureTypeReadable(f.type)), b;
    }
    this.readRenderTargetPixels = function(f, b, K, k, H, ge, xe, Ee = 0) {
      if (!(f && f.isWebGLRenderTarget)) {
        fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Re = I.get(f).__webglFramebuffer;
      if (f.isWebGLCubeRenderTarget && xe !== void 0 && (Re = Re[xe]), Array.isArray(Re) && (Re = Re[0]), Re) {
        const Ie = h.getBoundFramebuffer(L.READ_FRAMEBUFFER);
        h.bindFramebuffer(L.READ_FRAMEBUFFER, Re);
        try {
          const Be = f.textures[Ee], Xe = Be.format, Pe = Be.type;
          f.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + Ee);
          const Ye = fi(Be);
          if (Ye.__formatReadable === !1) {
            fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (Ye.__typeReadable === !1) {
            fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          b >= 0 && b <= f.width - k && K >= 0 && K <= f.height - H && L.readPixels(b, K, k, H, N.convert(Xe), N.convert(Pe), ge);
        } finally {
          h.bindFramebuffer(L.READ_FRAMEBUFFER, Ie);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(f, b, K, k, H, ge, xe, Ee = 0) {
      if (!(f && f.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Re = I.get(f).__webglFramebuffer;
      if (f.isWebGLCubeRenderTarget && xe !== void 0 && (Re = Re[xe]), Array.isArray(Re) && (Re = Re[0]), Re)
        if (b >= 0 && b <= f.width - k && K >= 0 && K <= f.height - H) {
          const Ie = h.getBoundFramebuffer(L.READ_FRAMEBUFFER);
          h.bindFramebuffer(L.READ_FRAMEBUFFER, Re);
          const Be = f.textures[Ee], Xe = Be.format, Pe = Be.type;
          f.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + Ee);
          const Ye = fi(Be);
          if (Ye.__formatReadable === !1) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (Ye.__typeReadable === !1) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          const un = L.createBuffer();
          L.bindBuffer(L.PIXEL_PACK_BUFFER, un), L.bufferData(L.PIXEL_PACK_BUFFER, ge.byteLength, L.STREAM_READ), L.readPixels(b, K, k, H, N.convert(Xe), N.convert(Pe), 0), L.bindBuffer(L.PIXEL_PACK_BUFFER, null), h.bindFramebuffer(L.READ_FRAMEBUFFER, Ie);
          const rn = L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return L.flush(), await Jr(L, rn, 4), L.bindBuffer(L.PIXEL_PACK_BUFFER, un), L.getBufferSubData(L.PIXEL_PACK_BUFFER, 0, ge), L.bindBuffer(L.PIXEL_PACK_BUFFER, null), L.deleteBuffer(un), L.deleteSync(rn), ge;
        } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(f, b = null, K = 0) {
      const k = Math.pow(2, -K), H = Math.floor(f.image.width * k), ge = Math.floor(f.image.height * k), xe = b !== null ? b.x : 0, Ee = b !== null ? b.y : 0;
      O.setTexture2D(f, 0), h.activeTexture(L.TEXTURE0), L.copyTexSubImage2D(L.TEXTURE_2D, K, 0, 0, xe, Ee, H, ge), h.unbindTexture();
    }, this.copyTextureToTexture = function(f, b, K = null, k = null, H = 0, ge = 0) {
      let xe, Ee, Re, Ie, Be, Xe, Pe, Ye, un;
      const rn = f.isCompressedTexture ? f.mipmaps[ge] : f.image;
      if (K !== null)
        xe = K.max.x - K.min.x, Ee = K.max.y - K.min.y, Re = K.isBox3 ? K.max.z - K.min.z : 1, Ie = K.min.x, Be = K.min.y, Xe = K.isBox3 ? K.min.z : 0;
      else {
        const qe = Math.pow(2, -H);
        xe = Math.floor(f.width * qe), Ee = Math.floor(f.height * qe), f.isDataArrayTexture ? Re = rn.depth : f.isData3DTexture ? Re = Math.floor(rn.depth * qe) : Re = 1, Ie = 0, Be = 0, Xe = 0;
      }
      k !== null ? (Pe = k.x, Ye = k.y, un = k.z) : (Pe = 0, Ye = 0, un = 0);
      const Ke = N.convert(b.format), En = N.convert(b.type);
      let ye;
      b.isData3DTexture ? (O.setTexture3D(b, 0), ye = L.TEXTURE_3D) : b.isDataArrayTexture || b.isCompressedArrayTexture ? (O.setTexture2DArray(b, 0), ye = L.TEXTURE_2D_ARRAY) : (O.setTexture2D(b, 0), ye = L.TEXTURE_2D), h.activeTexture(L.TEXTURE0), h.pixelStorei(L.UNPACK_FLIP_Y_WEBGL, b.flipY), h.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, b.premultiplyAlpha), h.pixelStorei(L.UNPACK_ALIGNMENT, b.unpackAlignment);
      const Pn = h.getParameter(L.UNPACK_ROW_LENGTH), je = h.getParameter(L.UNPACK_IMAGE_HEIGHT), Wn = h.getParameter(L.UNPACK_SKIP_PIXELS), Tn = h.getParameter(L.UNPACK_SKIP_ROWS), pt = h.getParameter(L.UNPACK_SKIP_IMAGES);
      h.pixelStorei(L.UNPACK_ROW_LENGTH, rn.width), h.pixelStorei(L.UNPACK_IMAGE_HEIGHT, rn.height), h.pixelStorei(L.UNPACK_SKIP_PIXELS, Ie), h.pixelStorei(L.UNPACK_SKIP_ROWS, Be), h.pixelStorei(L.UNPACK_SKIP_IMAGES, Xe);
      const Vn = f.isDataArrayTexture || f.isData3DTexture, Xn = b.isDataArrayTexture || b.isData3DTexture;
      if (f.isDepthTexture) {
        const qe = I.get(f), Sn = I.get(b), Dn = I.get(qe.__renderTarget), nn = I.get(Sn.__renderTarget);
        h.bindFramebuffer(L.READ_FRAMEBUFFER, Dn.__webglFramebuffer), h.bindFramebuffer(L.DRAW_FRAMEBUFFER, nn.__webglFramebuffer);
        for (let xn = 0; xn < Re; xn++)
          Vn && (L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, I.get(f).__webglTexture, H, Xe + xn), L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, I.get(b).__webglTexture, ge, un + xn)), L.blitFramebuffer(Ie, Be, Ie + xe, Be + Ee, Pe, Ye, Pe + xe, Ye + Ee, L.DEPTH_BUFFER_BIT, L.NEAREST);
        h.bindFramebuffer(L.READ_FRAMEBUFFER, null), h.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
      } else if (H !== 0 || f.isRenderTargetTexture || I.has(f)) {
        const qe = I.get(f), Sn = I.get(b);
        h.bindFramebuffer(L.READ_FRAMEBUFFER, G), h.bindFramebuffer(L.DRAW_FRAMEBUFFER, Q);
        for (let Dn = 0; Dn < Re; Dn++)
          Vn ? L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, qe.__webglTexture, H, Xe + Dn) : L.framebufferTexture2D(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, qe.__webglTexture, H), Xn ? L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, Sn.__webglTexture, ge, un + Dn) : L.framebufferTexture2D(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, Sn.__webglTexture, ge), H !== 0 ? L.blitFramebuffer(Ie, Be, Ie + xe, Be + Ee, Pe, Ye, Pe + xe, Ye + Ee, L.COLOR_BUFFER_BIT, L.NEAREST) : Xn ? L.copyTexSubImage3D(ye, ge, Pe, Ye, un + Dn, Ie, Be, xe, Ee) : L.copyTexSubImage2D(ye, ge, Pe, Ye, Ie, Be, xe, Ee);
        h.bindFramebuffer(L.READ_FRAMEBUFFER, null), h.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
      } else Xn ? f.isDataTexture || f.isData3DTexture ? L.texSubImage3D(ye, ge, Pe, Ye, un, xe, Ee, Re, Ke, En, rn.data) : b.isCompressedArrayTexture ? L.compressedTexSubImage3D(ye, ge, Pe, Ye, un, rn.width, rn.height, Re, Ke, rn.data) : L.texSubImage3D(ye, ge, Pe, Ye, un, xe, Ee, Re, Ke, En, rn) : f.isDataTexture ? L.texSubImage2D(L.TEXTURE_2D, ge, Pe, Ye, xe, Ee, Ke, En, rn.data) : f.isCompressedTexture ? L.compressedTexSubImage2D(L.TEXTURE_2D, ge, Pe, Ye, rn.width, rn.height, Ke, rn.data) : L.texSubImage2D(L.TEXTURE_2D, ge, Pe, Ye, xe, Ee, Ke, En, rn);
      h.pixelStorei(L.UNPACK_ROW_LENGTH, Pn), h.pixelStorei(L.UNPACK_IMAGE_HEIGHT, je), h.pixelStorei(L.UNPACK_SKIP_PIXELS, Wn), h.pixelStorei(L.UNPACK_SKIP_ROWS, Tn), h.pixelStorei(L.UNPACK_SKIP_IMAGES, pt), ge === 0 && b.generateMipmaps === !0 && b.mipmapsAutoUpdate === !0 && L.generateMipmap(ye), h.unbindTexture();
    }, this.initRenderTarget = function(f) {
      I.get(f).__webglFramebuffer === void 0 && O.setupRenderTarget(f);
    }, this.initTexture = function(f) {
      f.isCubeTexture ? O.setTextureCube(f, 0) : f.isData3DTexture ? O.setTexture3D(f, 0) : f.isDataArrayTexture || f.isCompressedArrayTexture ? O.setTexture2DArray(f, 0) : O.setTexture2D(f, 0), h.unbindTexture();
    }, this.resetState = function() {
      te = 0, ee = 0, U = null, h.reset(), ae.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return pi;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorSpace = dn._getDrawingBufferColorSpace(e), t.unpackColorSpace = dn._getUnpackColorSpace();
  }
};
function Zs() {
  const e = /* @__PURE__ */ new Map();
  return {
    on(t, n) {
      let i = e.get(t);
      return i || e.set(t, i = /* @__PURE__ */ new Set()), i.add(n), () => {
        i.delete(n);
      };
    },
    emit(t, n) {
      var i;
      (i = e.get(t)) === null || i === void 0 || i.forEach((a) => {
        try {
          a(n);
        } catch (r) {
          console.error(`bus ${String(t)}`, r);
        }
      });
    }
  };
}
function lt(e) {
  "@babel/helpers - typeof";
  return lt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, lt(e);
}
function $s(e, t) {
  if (lt(e) != "object" || !e) return e;
  var n;
  if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
    var i = n.call(e, t || "default");
    if (lt(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Qs(e) {
  var t = $s(e, "string");
  return lt(t) == "symbol" ? t : t + "";
}
function ce(e, t, n) {
  return (t = Qs(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var js = `
out vec2 vUv;
void main() { vUv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(vUv * 2.0 - 1.0, 0.0, 1.0); }`, Js = `
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThreshold;
vec4 s(vec2 d) {
  vec3 c = min(texture(tSrc, vUv + d * uTexel).rgb, vec3(24.0));
  float l = max(c.r, max(c.g, c.b));
  if (!(l >= 0.0 && l < 25.0 && c.r + c.g + c.b > -1.0)) return vec4(0.0, 0.0, 0.0, 1.0); // one bad pixel must not become a bright square
  float k = clamp(l - uThreshold + 0.35, 0.0, 0.7); k = k * k / 1.4;
  c *= max(k, l - uThreshold) / max(l, 1e-4);
  float w = 1.0 / (1.0 + l * 0.35);
  return vec4(c * w, w);
}
void main() { vec4 a = s(vec2(-1.0,-1.0)) + s(vec2(1.0,-1.0)) + s(vec2(-1.0,1.0)) + s(vec2(1.0,1.0)); o = vec4(a.rgb / max(a.a, 1e-4), 1.0); }`, el = `
precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D tSrc; uniform vec2 uTexel;
void main() {
  vec3 c = texture(tSrc, vUv).rgb * 4.0;
  c += texture(tSrc, vUv + uTexel * vec2(-1.0,-1.0)).rgb + texture(tSrc, vUv + uTexel * vec2(1.0,-1.0)).rgb;
  c += texture(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c / 8.0, 1.0);
}`, nl = `
precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uGain;
void main() {
  vec2 h = uTexel;
  vec3 c = texture(tSrc, vUv + vec2(-h.x * 2.0, 0.0)).rgb + texture(tSrc, vUv + vec2(h.x * 2.0, 0.0)).rgb
         + texture(tSrc, vUv + vec2(0.0, -h.y * 2.0)).rgb + texture(tSrc, vUv + vec2(0.0, h.y * 2.0)).rgb;
  c += 2.0 * (texture(tSrc, vUv + vec2(-h.x, h.y)).rgb + texture(tSrc, vUv + h).rgb + texture(tSrc, vUv - h).rgb + texture(tSrc, vUv + vec2(h.x, -h.y)).rgb);
  o = vec4(c / 12.0 * uGain, 1.0);
}`, tl = `
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D tSrc, tBloom; uniform float uBloom, uExposure, uVignette, uGrain, uSeed, uFade, uLook; uniform vec2 uAspect;

/* AgX (Troy Sobotka, polynomial by Benjamin Wrensch), with a warm, slightly punchy look */
vec3 agx(vec3 c) {
  const mat3 IN = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051,
                       0.0784335999999992, 0.878468636469772, 0.0784336,
                       0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  const mat3 OUT = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438,
                       -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
                       -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  c = IN * max(c, vec3(0.0));
  c = clamp((log2(max(c, vec3(1e-10))) + 12.47393) / 16.5, 0.0, 1.0);
  vec3 x2 = c * c, x4 = x2 * x2;
  c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + 0.4298 * x2 + 0.1191 * c - 0.00232;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = pow(max(c, vec3(0.0)), vec3(1.2));
  c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.2);
  return max(OUT * c, vec3(0.0)); /* already display-encoded */
}
vec3 aces(vec3 c) {
  const mat3 A = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
  const mat3 B = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
  c = A * c; c = (c * (c + 0.0245786) - 0.000090537) / (c * (0.983729 * c + 0.4329510) + 0.238081);
  c = clamp(B * c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec3 c = texture(tSrc, vUv).rgb;
  if (!(c.r + c.g + c.b > -1e4 && c.r + c.g + c.b < 1e6)) c = vec3(0.0);
  c = max(c, vec3(0.0));
  if (uBloom > 0.0) c += texture(tBloom, vUv).rgb * uBloom;
  vec2 d = (vUv - 0.5) * uAspect;
  c *= mix(1.0, smoothstep(1.05, 0.25, length(d)), uVignette) * uExposure * uFade;
  c = uLook < 0.5 ? agx(c) : aces(c);
  float n = h(gl_FragCoord.xy + uSeed) + h(gl_FragCoord.xy * 1.37 + uSeed + 61.7) - 1.0;
  float l = dot(c, vec3(0.33));
  c += n * (1.0 / 255.0 + uGrain * (1.0 - l) * smoothstep(0.0, 0.10, l + 0.02));
  o = vec4(clamp(c, 0.0, 1.0), 1.0);
}`, _t = (e, t, n = 0) => new kn({
  glslVersion: zr,
  vertexShader: js,
  fragmentShader: e,
  uniforms: t,
  depthTest: !1,
  depthWrite: !1,
  blending: n,
  toneMapped: !1
}), il = class {
  constructor(e, t) {
    ce(this, "r", void 0), ce(this, "q", void 0), ce(this, "look", {
      exposure: 1.95,
      bloom: 0.1,
      threshold: 1.3,
      vignette: 0.28,
      grain: 0.012,
      look: "agx"
    }), ce(this, "adapt", 1), ce(this, "fade", 1), ce(this, "hdr", void 0), ce(this, "rt", void 0), ce(this, "chain", []), ce(this, "w", 0), ce(this, "h", 0), ce(this, "tri", void 0), ce(this, "qs", new ni()), ce(this, "cam", new sa()), ce(this, "pre", _t(Js, {
      tSrc: { value: null },
      uTexel: { value: new hn() },
      uThreshold: { value: 1 }
    })), ce(this, "down", _t(el, {
      tSrc: { value: null },
      uTexel: { value: new hn() }
    })), ce(this, "up", _t(nl, {
      tSrc: { value: null },
      uTexel: { value: new hn() },
      uGain: { value: 1 }
    }, 2)), ce(this, "comp", _t(tl, {
      tSrc: { value: null },
      tBloom: { value: null },
      uBloom: { value: 0 },
      uExposure: { value: 1 },
      uVignette: { value: 0 },
      uGrain: { value: 0 },
      uSeed: { value: 0 },
      uFade: { value: 1 },
      uLook: { value: 0 },
      uAspect: { value: new hn(1, 1) }
    })), this.r = e, this.q = t;
    const n = e.getContext();
    this.hdr = !!(n.getExtension("EXT_color_buffer_float") || n.getExtension("EXT_color_buffer_half_float")), n.getExtension("OES_texture_float_linear"), e.toneMapping = 0, e.outputColorSpace = st;
    const i = new ot();
    i.setAttribute("position", new rt(/* @__PURE__ */ new Float32Array(9), 3)), this.tri = new yn(i, this.comp), this.tri.frustumCulled = !1, this.qs.add(this.tri);
  }
  makeScene(e, t, n) {
    const i = new Ln(e, t, {
      type: this.hdr ? Gn : Yn,
      colorSpace: this.hdr ? "" : st,
      samples: n,
      depthBuffer: !0,
      stencilBuffer: !1,
      generateMipmaps: !1
    });
    return i.texture.minFilter = i.texture.magFilter = Bn, i;
  }
  makeChain(e, t) {
    const n = [];
    let i = Math.max(2, Math.round(e / 4)), a = Math.max(2, Math.round(t / 4));
    const r = 5;
    for (let l = 0; l < r && Math.min(i, a) >= 4; l++)
      n.push(new Ln(i, a, {
        type: Gn,
        depthBuffer: !1,
        generateMipmaps: !1
      })), i = Math.max(2, i >> 1), a = Math.max(2, a >> 1);
    return n;
  }
  setSize(e, t) {
    var n;
    e = Math.max(2, Math.floor(e)), t = Math.max(2, Math.floor(t)), !(e === this.w && t === this.h) && (this.w = e, this.h = t, (n = this.rt) === null || n === void 0 || n.dispose(), this.chain.forEach((i) => i.dispose()), this.rt = this.makeScene(e, t, this.q.msaa), this.chain = this.q.bloom && this.hdr ? this.makeChain(e, t) : []);
  }
  pass(e, t) {
    this.tri.material = e, this.r.setRenderTarget(t), this.r.render(this.qs, this.cam);
  }
  run(e, t, n, i, a, r, l) {
    var _;
    const { r: v, look: S } = this, C = v.autoClear;
    if (v.setRenderTarget(n), v.autoClear = !0, v.render(e, t), v.autoClear = !1, i.length) {
      this.pre.uniforms.tSrc.value = n.texture, this.pre.uniforms.uTexel.value.set(1 / r, 1 / l), this.pre.uniforms.uThreshold.value = S.threshold, this.pass(this.pre, i[0]);
      for (let T = 1; T < i.length; T++)
        this.down.uniforms.tSrc.value = i[T - 1].texture, this.down.uniforms.uTexel.value.set(1 / i[T - 1].width, 1 / i[T - 1].height), this.pass(this.down, i[T]);
      for (let T = i.length - 1; T > 0; T--)
        this.up.uniforms.tSrc.value = i[T].texture, this.up.uniforms.uTexel.value.set(0.5 / i[T].width, 0.5 / i[T].height), this.up.uniforms.uGain.value = 0.9, this.pass(this.up, i[T - 1]);
    }
    const P = this.comp.uniforms;
    P.tSrc.value = n.texture, P.tBloom.value = ((_ = i[0]) === null || _ === void 0 ? void 0 : _.texture) ?? null, P.uBloom.value = i.length ? S.bloom : 0, P.uExposure.value = S.exposure * this.adapt, P.uVignette.value = S.vignette, P.uGrain.value = S.grain, P.uSeed.value = this.q.reducedMotion ? 7 : performance.now() * 0.061 % 97, P.uFade.value = this.fade, P.uLook.value = S.look === "agx" ? 0 : 1;
    const M = Math.min(r, l);
    P.uAspect.value.set(Math.pow(r / M, 0.45), Math.pow(l / M, 0.45)), this.pass(this.comp, a), v.autoClear = C;
  }
  render(e, t) {
    if (!this.rt) {
      const n = this.r.getDrawingBufferSize(new hn());
      this.setSize(n.x, n.y);
    }
    this.run(e, t, this.rt, this.chain, null, this.w, this.h);
  }
  async still(e, t, n, i, a = 2) {
    const r = this.r.capabilities.maxTextureSize, l = Math.max(1, Math.min(a, r / n, r / i)), _ = Math.round(n * l), v = Math.round(i * l), S = this.makeScene(_, v, this.hdr ? this.q.msaa : 0), C = this.hdr ? this.makeChain(_, v) : [], P = new Ln(_, v, {
      type: Yn,
      depthBuffer: !1
    }), M = new Uint8Array(_ * v * 4), T = this.fade, R = this.adapt;
    this.fade = this.adapt = 1;
    try {
      this.run(e, t, S, C, P, _, v), this.r.setRenderTarget(null), await this.r.readRenderTargetPixelsAsync(P, 0, 0, _, v, M);
    } finally {
      this.fade = T, this.adapt = R, this.r.setRenderTarget(null), S.dispose(), P.dispose(), C.forEach((E) => E.dispose());
    }
    const F = new ImageData(_, v), d = _ * 4;
    for (let E = 0; E < v; E++) F.data.set(M.subarray((v - 1 - E) * d, (v - E) * d), E * d);
    const u = document.createElement("canvas");
    if (u.width = _, u.height = v, u.getContext("2d").putImageData(F, 0, 0), l === 1) return u;
    const A = document.createElement("canvas");
    A.width = n, A.height = i;
    const B = A.getContext("2d");
    return B.imageSmoothingEnabled = !0, B.imageSmoothingQuality = "high", B.drawImage(u, 0, 0, n, i), A;
  }
  async warm(e, t, n, i = "seen") {
    const a = [], r = /* @__PURE__ */ new Set(), l = e.visible;
    if (e.visible = !0, e.traverseVisible((C) => {
      r.add(C);
    }), e.visible = l, e.traverse((C) => {
      (r.has(C) && C.layers.mask !== 0) === (i === "seen") && a.push(C);
    }), !a.length) return;
    const _ = new Tt();
    _.traverse = (C) => a.forEach(C), e = _;
    const v = this.r.getRenderTarget();
    this.r.setRenderTarget(this.rt ?? null);
    let S;
    try {
      document.hidden ? this.r.compile(e, t, n ?? null) : S = this.r.compileAsync(e, t, n ?? null);
    } finally {
      this.r.setRenderTarget(v);
    }
    await S;
  }
  get bytes() {
    const e = this.w * this.h, t = this.hdr ? 8 : 4, n = this.q.msaa;
    return e * (t + (n ? n * (t + 4) : 4)) + this.chain.reduce((i, a) => i + a.width * a.height * 8, 0);
  }
  get size() {
    return [this.w, this.h];
  }
  reset() {
    const { w: e, h: t } = this;
    this.w = this.h = 0, e && this.setSize(e, t);
  }
  dispose() {
    var e;
    (e = this.rt) === null || e === void 0 || e.dispose(), this.chain.forEach((t) => t.dispose()), this.tri.geometry.dispose();
  }
}, rl = {
  candy: [
    [
      1,
      0.13,
      0.07
    ],
    [
      1,
      0.74,
      0.46
    ],
    [
      1,
      0.74,
      0.46
    ]
  ],
  ice: [[
    0.86,
    0.94,
    1
  ], [
    0.36,
    0.64,
    1
  ]],
  aurora: [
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
  ]
}, al = (e) => () => {
  e = e + 1831565813 | 0;
  let t = Math.imul(e ^ e >>> 15, 1 | e);
  return t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
};
function ol(e, t) {
  const n = new ni(), i = (S, C, P, M = 0) => new pr({
    color: new an().setRGB(S, C, P),
    side: M,
    toneMapped: !1
  }), a = t ? 1 : 0.12, r = e === "candy" ? [
    1,
    0.55,
    0.32
  ] : e === "ice" ? [
    0.6,
    0.78,
    1
  ] : [
    0.5,
    0.62,
    0.8
  ], l = (S) => i(4e-3 + r[0] * S * a, 4e-3 + r[1] * S * a, 6e-3 + r[2] * S * a, 1);
  n.add(new yn(new ct(6, 3.4, 6), [
    l(0.014),
    l(0.011),
    l(0.02),
    l(0.03),
    l(0.012),
    l(0.01)
  ]));
  const _ = new Lt(0.42, 0.62), v = i(0.2, 0.3, 0.5);
  for (const [S, C] of [
    [-0.23, 0.33],
    [0.23, 0.33],
    [-0.23, -0.33],
    [0.23, -0.33]
  ]) {
    const P = new yn(_, v);
    P.position.set(-2.95, 0.55 + C, -0.9 + S), P.rotation.y = Math.PI / 2, n.add(P);
  }
  if (t) {
    const S = al(20261225), C = new Zr(1, 1), P = rl[e].map((T) => i(T[0] * 9, T[1] * 9, T[2] * 9)), M = 110;
    for (let T = 0; T < M; T++) {
      const R = T * 0.61 + S() * 0.35, F = -1.05 + 2.1 * Math.pow(T / M, 1.25) + (S() - 0.5) * 0.16, d = 1.55 + S() * 0.9, u = new yn(C, P[T % P.length]);
      u.position.set(Math.cos(R) * d, F, Math.sin(R) * d), u.scale.setScalar(0.016 + S() * 0.018), n.add(u);
    }
  }
  return n;
}
function sl(e) {
  e.traverse((t) => {
    const n = t;
    n.isMesh && (n.geometry.dispose(), (Array.isArray(n.material) ? n.material : [n.material]).forEach((i) => i.dispose()));
  });
}
var ll = class {
  constructor(e, t = "candy") {
    ce(this, "r", void 0), ce(this, "id", void 0), ce(this, "texture", void 0), ce(this, "live", void 0), ce(this, "a", null), ce(this, "b", null), ce(this, "k", 1), ce(this, "speed", 1), ce(this, "box", void 0), ce(this, "mat", void 0), ce(this, "cubeCam", void 0), ce(this, "on", !0), this.r = e, this.id = t, this.live = this.make(t, !0), this.texture = this.live.texture, this.mat = new kn({
      side: 1,
      depthTest: !1,
      depthWrite: !1,
      blending: 0,
      toneMapped: !1,
      uniforms: {
        tA: { value: null },
        tB: { value: null },
        uK: { value: 0 },
        uLod: { value: 0 }
      },
      vertexShader: "varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: "uniform samplerCube tA, tB; uniform float uK, uLod; varying vec3 vD; void main(){ gl_FragColor = mix(textureLod(tA, vD, uLod), textureLod(tB, vD, uLod), uK); }"
    }), this.box = new yn(new ct(5, 5, 5), this.mat), this.cubeCam = new Pt(1, 10, this.live);
  }
  make(e, t) {
    const n = new $t(this.r), i = ol(e, t), a = this.r.getRenderTarget(), r = n.fromScene(i, 0.012, 0.05, 20);
    return this.r.setRenderTarget(a), n.dispose(), sl(i), r;
  }
  write(e, t, n, i) {
    var a;
    const r = this.mat.uniforms, l = this.r.getRenderTarget();
    r.tA.value = t.texture, r.tB.value = n.texture, r.uK.value = i;
    const _ = Math.max(1, ((a = e.texture.mipmaps) === null || a === void 0 ? void 0 : a.length) ?? 1);
    this.cubeCam.renderTarget = e;
    for (let v = 0; v < _; v++)
      r.uLod.value = v, this.cubeCam.activeMipmapLevel = v, e.viewport.set(0, 0, e.width >> v, e.width >> v), this.cubeCam.update(this.r, this.box);
    e.viewport.set(0, 0, e.width, e.height), this.r.setRenderTarget(l);
  }
  set(e, t, n = 1.2) {
    var i, a;
    if (e === this.id && t === this.on) return;
    this.id = e, this.on = t;
    const r = this.make(e, t), l = n > 0 ? this.make(e, t) : null;
    l && this.write(l, this.live, this.live, 1), (i = this.a) === null || i === void 0 || i.dispose(), (a = this.b) === null || a === void 0 || a.dispose(), this.a = l, this.b = r, l ? (this.k = 0, this.speed = 1 / n) : (this.k = 1, this.write(this.live, r, r, 1));
  }
  update(e) {
    this.k >= 1 || !this.a || !this.b || (this.k = Math.min(1, this.k + e * this.speed), this.write(this.live, this.a, this.b, this.k * this.k * (3 - 2 * this.k)), this.k >= 1 && (this.a.dispose(), this.b.dispose(), this.a = this.b = null));
  }
  restore() {
    const e = this.make(this.id, this.on);
    this.a = this.b = null, this.k = 1, this.write(this.live, e, e, 1), e.dispose();
  }
}, Wi = [
  "az",
  "el",
  "dist",
  "u",
  "y",
  "v"
], vn = Qn.clamp, Rn = Qn.lerp, On = Qn.smoothstep, gt = (e) => e < 0.2 || e > 2.12 ? 0.04 : Math.max(0.05, 0.74 * (1 - (e - 0.45) / 1.68)) * On(e, 0.2, 0.4), cl = new we(0, 1.12, 0), Xi = 0.12, fl = class {
  constructor(e, t, n = {}) {
    ce(this, "camera", void 0), ce(this, "dom", void 0), ce(this, "enabled", !0), ce(this, "onTap", null), ce(this, "onHover", null), ce(this, "onUserMove", null), ce(this, "pick", null), ce(this, "pose", void 0), ce(this, "goal", void 0), ce(this, "pivot", new we()), ce(this, "homePose", void 0), ce(this, "vAz", 0), ce(this, "vEl", 0), ce(this, "vY", 0), ce(this, "idle", 0), ce(this, "drift", 0), ce(this, "driftT", 0), ce(this, "cineOn", !1), ce(this, "cineT", 0), ce(this, "tween", null), ce(this, "ptr", /* @__PURE__ */ new Map()), ce(this, "pinch", null), ce(this, "lastTap", {
      t: 0,
      x: 0,
      y: 0,
      used: !1
    }), ce(this, "lastMove", 0), ce(this, "w", 1), ce(this, "h", 1), ce(this, "insetB", 0), ce(this, "insetT", 0), ce(this, "inB", 0), ce(this, "inT", 0), ce(this, "ray", new hr()), ce(this, "off", []), ce(this, "free", void 0), ce(this, "fixedFov", void 0), ce(this, "fixedDist", void 0), ce(this, "home", void 0), ce(this, "calm", void 0), ce(this, "insetR", 0), ce(this, "inR", 0), ce(this, "exact", !1), ce(this, "peek", null), ce(this, "obstacles", null), this.camera = e, this.dom = t, this.free = !!n.free, this.fixedFov = n.fov, this.fixedDist = n.distance, this.calm = !!n.reducedMotion, this.home = (n.target ?? cl).clone(), this.free && this.pivot.set(this.home.x, 0, this.home.z), this.homePose = {
      az: 0,
      el: this.free ? 0.2 : 0.055,
      dist: n.distance ?? 4,
      u: this.home.x - this.pivot.x,
      y: this.home.y,
      v: this.home.z - this.pivot.z
    }, this.pose = { ...this.homePose }, this.goal = { ...this.homePose }, this.listen(), this.resize(t.clientWidth || innerWidth, t.clientHeight || innerHeight), this.apply();
  }
  resize(e, t) {
    this.w = Math.max(1, e), this.h = Math.max(1, t);
    const n = this.w / this.h, i = this.camera, a = this.homePose.dist;
    if (i.aspect = n, i.fov = this.fixedFov ?? (n < 1 ? Rn(47, 38, On(n, 0.46, 1)) : 34), !this.free && !this.fixedDist) {
      const l = Math.tan(i.fov * Math.PI / 360), _ = (n < 1 ? 1.5 : 1.36) / l, v = 0.9 / (l * n);
      this.homePose.dist = vn(Math.max(_, v) + 0.12, 2.6, 6), this.homePose.y = n < 1 ? 1.06 : 1.13;
    }
    const r = this.homePose.dist / a;
    if (!this.free && Math.abs(r - 1) > 1e-4)
      for (const l of [this.pose, this.goal]) l.dist > a * 0.6 && (l.dist *= r, l.y = Rn(l.y, this.homePose.y, On(l.dist, 1.5, 3)));
    i.updateProjectionMatrix();
  }
  get homeDistance() {
    return this.homePose.dist;
  }
  get homeView() {
    return { ...this.homePose };
  }
  get still() {
    return !this.tween;
  }
  get touched() {
    return this.ptr.size > 0;
  }
  get isFree() {
    return this.free;
  }
  get atHome() {
    return this.goal.dist > this.homePose.dist * 0.8;
  }
  setInsets(e = 0, t = 0, n = 0) {
    this.insetB = e, this.insetT = t, this.insetR = n;
  }
  go(e, t) {
    var n;
    (n = this.tween) === null || n === void 0 || n.done(), this.tween = null, this.vAz = this.vEl = this.vY = 0, this.settleDrift();
    const i = { ...this.pose }, a = {
      ...this.pose,
      ...e
    }, r = a.az - i.az;
    return a.az = i.az + Math.atan2(Math.sin(r), Math.cos(r)), this.calm && (t = Math.min(t, 0.35)), this.idle = 0, new Promise((l) => {
      this.tween = {
        from: i,
        to: a,
        t: 0,
        dur: Math.max(0.01, t),
        done: l
      };
    });
  }
  goHome(e = 1.2) {
    return this.exact = !1, this.go({
      ...this.homePose,
      az: this.pose.az
    }, e);
  }
  focusOn(e, t = 0.42, n = {}) {
    const i = e.x - this.pivot.x, a = e.z - this.pivot.z, r = Math.hypot(i, a), l = n.az ?? (r > 0.04 ? Math.atan2(i, a) : this.pose.az), _ = Math.abs(Math.log(this.pose.dist / t)) + Math.abs(Math.atan2(Math.sin(l - this.pose.az), Math.cos(l - this.pose.az))) * 0.4, v = this.focusPose(e, t, l, n.el);
    return n.exact || this.limit(v), this.exact = !!n.exact, this.go(v, n.dur ?? vn(0.65 + _ * 0.3, 0.7, 1.7));
  }
  setPose(e) {
    var t;
    (t = this.tween) === null || t === void 0 || t.done(), this.tween = null, Object.assign(this.pose, e), Object.assign(this.goal, this.pose), this.vAz = this.vEl = this.vY = 0, this.idle = 0, this.drift = 0, this.apply();
  }
  cinematic(e) {
    e !== this.cineOn && (this.cineOn = e, this.cineT = 0, e ? (this.ptr.clear(), this.pinch = null, this.go({
      ...this.homePose,
      az: this.pose.az,
      dist: this.homePose.dist * 0.97
    }, 3.2)) : this.goHome(1.6));
  }
  previewFocus(e, t, n) {
    const i = this.focusPose(e, t, n);
    this.limit(i);
    const a = this.frame(i.az);
    return this.pivot.clone().addScaledVector(a.dir, i.v + i.dist * Math.cos(i.el)).addScaledVector(a.right, i.u).setY(i.y + i.dist * Math.sin(i.el));
  }
  focusPose(e, t, n, i) {
    const a = e.x - this.pivot.x, r = e.z - this.pivot.z, l = Math.hypot(a, r), _ = Math.atan2(a, r) - n;
    return {
      az: n,
      el: i ?? (e.y < 0.3 ? 0.42 : vn((1.35 - e.y) * 0.12, -0.12, 0.2)),
      dist: t,
      u: l * Math.sin(_),
      v: l * Math.cos(_),
      y: e.y
    };
  }
  zoomAt(e, t, n) {
    const i = this.goal, a = this.free ? 0.05 : Xi, r = this.free ? 12 : this.homePose.dist * 1.06, l = vn(i.dist * e, a, r);
    if (e = l / i.dist, !(Math.abs(e - 1) < 1e-5)) {
      if (e < 1) {
        const _ = this.pointAt(t, n);
        if (_) {
          const v = this.frame(i.az), S = this.targetOf(i).lerp(_, 1 - e);
          i.y = S.y, S.sub(this.pivot), i.u = S.dot(v.right), i.v = S.dot(v.dir);
        }
        i.dist = l;
      } else {
        const _ = Math.max(1e-3, this.homePose.dist - i.dist), v = vn((l - i.dist) / _, 0, 1);
        i.u = Rn(i.u, this.homePose.u, v), i.v = Rn(i.v, this.homePose.v, v), i.y = Rn(i.y, this.homePose.y, v), i.el = Rn(i.el, this.homePose.el, v * 0.7), i.dist = l;
      }
      this.limit(i);
    }
  }
  pointAt(e, t) {
    var n;
    const i = (n = this.pick) === null || n === void 0 ? void 0 : n.call(this, e, t);
    if (i) return i;
    const a = this.dom.getBoundingClientRect();
    this.ray.setFromCamera(new hn((e - a.left) / a.width * 2 - 1, 1 - (t - a.top) / a.height * 2), this.camera);
    const { origin: r, direction: l } = this.ray.ray, _ = new we();
    if (!this.free) for (let S = 0.05; S < 9; S += 0.02) {
      if (_.copy(l).multiplyScalar(S).add(r), _.y <= 0.03) {
        if (Math.hypot(_.x, _.z) < 1.7) return _.clone();
        break;
      }
      if (_.y > 0.28 && _.y < 2.34 && Math.hypot(_.x, _.z) < Math.max(_.y > 2.05 ? 0.09 : 0, gt(_.y))) return _.clone();
    }
    const v = new we();
    return this.camera.getWorldDirection(v), this.ray.ray.intersectPlane(new ur().setFromNormalAndCoplanarPoint(v, this.targetOf(this.goal)), _);
  }
  frame(e) {
    return {
      dir: new we(Math.sin(e), 0, Math.cos(e)),
      right: new we(Math.cos(e), 0, -Math.sin(e))
    };
  }
  targetOf(e) {
    const t = this.frame(e.az);
    return this.pivot.clone().addScaledVector(t.dir, e.v).addScaledVector(t.right, e.u).setY(e.y);
  }
  lowest(e, t) {
    var n;
    const i = Rn(0.44, 0.36, On(Math.hypot(e, t - 0.35), 1.1, 1.5)), a = Math.abs(e) / 0.72, r = Math.abs(t - 0.95) / 0.62, l = Rn(0.57, 0.36, On(Math.hypot(a, r), 0.8, 1.25));
    return Math.max(i, l, ((n = this.obstacles) === null || n === void 0 ? void 0 : n.call(this, e, t)) ?? 0);
  }
  limit(e) {
    if (this.free) {
      e.el = vn(e.el, -1.3, 1.45);
      return;
    }
    e.y = vn(e.y, 0.05, 2.3), e.u = vn(e.u, -1, 1), e.v = vn(e.v, -0.9, 1.2), e.dist = vn(e.dist, Xi, this.homePose.dist * 1.06);
    const t = () => e.y + e.dist * Math.sin(e.el), n = () => {
      const r = this.frame(e.az), l = e.v + e.dist * Math.cos(e.el);
      return this.lowest(this.pivot.x + r.dir.x * l + r.right.x * e.u, this.pivot.z + r.dir.z * l + r.right.z * e.u);
    };
    e.el = vn(e.el, -0.3, Rn(1.05, 0.62, On(e.dist, 1, 3)));
    for (let r = 0; r < 3; r++) {
      const l = n();
      if (t() >= l - 2e-3) break;
      e.el = vn(Math.asin(vn((l - e.y) / e.dist, -1, 1)), e.el, 1.05), t() < l - 2e-3 && (e.dist = (l - e.y) / Math.sin(e.el));
    }
    const i = Math.hypot(e.v + e.dist * Math.cos(e.el), e.u), a = gt(t()) + 0.07;
    i < a && (e.dist += (a - i) / Math.max(0.4, Math.cos(e.el)));
  }
  listen() {
    const e = this.dom, t = (a, r, l) => {
      e.addEventListener(a, r, l), this.off.push(() => e.removeEventListener(a, r, l));
    };
    e.style.touchAction = "none", t("pointerdown", (a) => {
      if (!(!this.enabled || this.cineOn || a.pointerType === "mouse" && a.button !== 0)) {
        try {
          e.setPointerCapture(a.pointerId);
        } catch {
        }
        if (this.ptr.set(a.pointerId, {
          x: a.clientX,
          y: a.clientY,
          x0: a.clientX,
          y0: a.clientY,
          t0: performance.now(),
          moved: !1
        }), this.vAz = this.vEl = this.vY = 0, this.idle = 0, this.ptr.size === 2) {
          var r;
          for (const l of this.ptr.values()) l.moved = !0;
          this.pinch = this.span(), this.take(), (r = this.onUserMove) === null || r === void 0 || r.call(this);
        }
      }
    }), t("pointermove", (a) => {
      const r = this.ptr.get(a.pointerId);
      if (!r) {
        var l;
        a.pointerType === "mouse" && ((l = this.onHover) === null || l === void 0 || l.call(this, a.clientX, a.clientY));
        return;
      }
      const _ = a.clientX - r.x, v = a.clientY - r.y;
      if (r.x = a.clientX, r.y = a.clientY, this.idle = 0, this.ptr.size >= 2) {
        const C = this.span();
        this.pinch && C.d > 8 && (this.zoomAt(this.pinch.d / C.d, C.x, C.y), this.slide(C.x - this.pinch.x, C.y - this.pinch.y, !0)), this.pinch = C;
        return;
      }
      if (!r.moved) {
        var S;
        if (Math.hypot(r.x - r.x0, r.y - r.y0) < (a.pointerType === "mouse" ? 5 : 9)) return;
        r.moved = !0, this.take(), (S = this.onUserMove) === null || S === void 0 || S.call(this);
        return;
      }
      this.slide(_, v, !1);
    });
    const n = (a) => {
      const r = this.ptr.get(a.pointerId);
      r && (this.ptr.delete(a.pointerId), this.ptr.size < 2 && (this.pinch = null), performance.now() - this.lastMove > 60 && (this.vAz = this.vEl = this.vY = 0), a.type === "pointerup" && !r.moved && performance.now() - r.t0 < 450 && this.tap(a.clientX, a.clientY));
    };
    t("pointerup", n), t("pointercancel", n), t("wheel", (a) => {
      var r;
      if (a.preventDefault(), !this.enabled || this.cineOn) return;
      this.take(), this.idle = 0, (r = this.onUserMove) === null || r === void 0 || r.call(this);
      const l = a.deltaMode === 1 ? a.deltaY * 32 : a.deltaMode === 2 ? a.deltaY * 400 : a.deltaY;
      this.zoomAt(Math.exp(vn(l, -240, 240) * (a.ctrlKey ? 9e-3 : 16e-4)), a.clientX, a.clientY);
    }, { passive: !1 });
    const i = (a) => a.preventDefault();
    for (const a of [
      "gesturestart",
      "gesturechange",
      "contextmenu"
    ])
      e.addEventListener(a, i), this.off.push(() => e.removeEventListener(a, i));
  }
  take() {
    if (this.exact = !1, this.settleDrift(), this.tween) {
      const e = this.tween.done;
      this.tween = null, Object.assign(this.goal, this.pose), e();
    }
  }
  settleDrift() {
    const e = this.driftNow();
    this.pose.az += e, this.goal.az += e, this.drift = 0, this.driftT = 0;
  }
  span() {
    const [e, t] = [...this.ptr.values()];
    return {
      d: Math.hypot(e.x - t.x, e.y - t.y),
      x: (e.x + t.x) / 2,
      y: (e.y + t.y) / 2
    };
  }
  slide(e, t, n) {
    const i = this.goal, a = performance.now(), r = vn((a - this.lastMove) / 1e3, 4e-3, 0.05);
    this.lastMove = a;
    const l = 2 * i.dist * Math.tan(this.camera.fov * Math.PI / 360) / this.h, _ = this.free ? 0 : 1 - On(i.dist, 0.7, 2.2), v = Math.max(0.16, Math.hypot(i.v, i.u) + i.dist * 0.12, 0.62 * (1 - _)), S = this.free ? -e / this.w * 5 : vn(-e * l / v, -0.5, 0.5), C = n ? 0 : t / this.h * (this.free ? 3 : 1.7) * (1 - _ * 0.88), P = this.free ? n ? t * l : 0 : t * l * (n ? 1 : _);
    i.az += S, i.el += C, this.rise(i, P), this.limit(i), this.vAz = Rn(this.vAz, S / r, 0.45), this.vEl = Rn(this.vEl, C / r, 0.45), this.vY = Rn(this.vY, P / r, 0.45);
  }
  rise(e, t) {
    if (!t) return;
    if (this.free) {
      e.y += t;
      return;
    }
    const n = e.y;
    e.y = vn(e.y + t, 0.05, 2.3), e.v > 0.02 && (e.v = Math.max(0, e.v + (gt(Math.max(0.45, e.y)) - gt(Math.max(0.45, n))) * On(e.v, 0, 0.2)));
  }
  tap(e, t) {
    var n;
    const i = performance.now(), a = this.lastTap;
    if (i - a.t < 330 && Math.hypot(e - a.x, t - a.y) < 32 && !a.used) {
      if (a.t = 0, this.goal.dist < this.homePose.dist * 0.55) {
        this.goHome(1);
        return;
      }
      const r = this.pointAt(e, t);
      r && this.focusOn(r, this.free ? this.pose.dist * 0.45 : 0.75, { az: this.pose.az + Math.sin(Math.atan2(r.x, r.z) - this.pose.az) * 0.6 });
      return;
    }
    a.t = i, a.x = e, a.y = t, a.used = !!(!((n = this.onTap) === null || n === void 0) && n.call(this, e, t));
  }
  driftNow() {
    return this.drift * Math.sin(this.driftT * 0.21) * 0.13;
  }
  update(e) {
    const t = this.pose, n = this.goal;
    if (this.tween) {
      const r = this.tween;
      r.t = Math.min(1, r.t + e / r.dur);
      const l = r.t * r.t * r.t * (r.t * (r.t * 6 - 15) + 10);
      for (const _ of Wi) t[_] = _ === "dist" ? Math.exp(Rn(Math.log(r.from.dist), Math.log(r.to.dist), l)) : Rn(r.from[_], r.to[_], l);
      Object.assign(n, t), r.t >= 1 && (this.tween = null, r.done());
    } else {
      !this.ptr.size && Math.abs(this.vAz) + Math.abs(this.vEl) + Math.abs(this.vY) > 1e-3 && (this.vAz = vn(this.vAz, -3.2, 3.2), n.az += this.vAz * e, n.el += this.vEl * e, this.rise(n, this.vY * e), this.limit(n), this.vAz *= Math.exp(-e * (this.calm ? 9 : 2.9)), this.vEl *= Math.exp(-e * 6), this.vY *= Math.exp(-e * 5)), this.cineOn && (this.cineT += e, n.az += e * 0.085 * On(this.cineT, 0, 4) * (this.calm ? 0 : 1), n.el = this.homePose.el + 0.05 * Math.sin(this.cineT * 0.11));
      const r = 1 - Math.exp(-e * 16);
      for (const l of Wi) t[l] += (n[l] - t[l]) * r;
    }
    this.idle += e;
    const i = !this.calm && !this.cineOn && !this.free && !this.tween && this.idle > 5 && t.dist > 2 ? 1 : 0;
    this.drift += (i - this.drift) * (1 - Math.exp(-e * (i ? 0.35 : 3))), this.drift > 1e-3 ? this.driftT += e : this.driftT = 0;
    const a = 1 - Math.exp(-e * 7);
    this.inB += (this.insetB - this.inB) * a, this.inT += (this.insetT - this.inT) * a, this.inR += (this.insetR - this.inR) * a, this.apply();
  }
  apply() {
    var e;
    const t = this.pose, n = this.camera, i = this.frame(t.az + this.driftNow()), a = this.pivot.clone().addScaledVector(i.dir, t.v).addScaledVector(i.right, t.u).setY(t.y);
    if (n.position.copy(a).addScaledVector(i.dir, t.dist * Math.cos(t.el)), n.position.y += t.dist * Math.sin(t.el), this.free || (n.position.y = Math.max(this.exact ? 0.07 : this.lowest(n.position.x, n.position.z), n.position.y)), n.lookAt(a), n.near = vn(t.dist * 0.12, 8e-3, 0.12), n.far = 24, this.peek) {
      const l = this.peek, _ = a.copy(l.point).sub(n.position).dot(n.getWorldDirection(new we())) - l.gap;
      _ > n.near && (n.near = Rn(n.near, _, l.amount * (1 - On(_, 0.46, 0.85))));
    }
    const r = (this.inB - this.inT) / 2;
    Math.abs(r) > 0.5 || this.inR > 0.5 ? n.setViewOffset(this.w, this.h, this.inR / 2, r, this.w, this.h) : !((e = n.view) === null || e === void 0) && e.enabled && n.clearViewOffset(), n.updateProjectionMatrix(), n.updateMatrixWorld();
  }
  dispose() {
    var e;
    this.off.forEach((t) => t()), (e = this.tween) === null || e === void 0 || e.done();
  }
}, qi = {
  low: {
    dpr: 1.25,
    twigFraction: 0.5,
    msaa: 2,
    bloom: !1,
    furLayers: 8
  },
  mid: {
    dpr: 1.75,
    twigFraction: 0.78,
    msaa: 4,
    bloom: !0,
    furLayers: 14
  },
  high: {
    dpr: 2,
    twigFraction: 1,
    msaa: 4,
    bloom: !0,
    furLayers: 22
  }
};
function ul(e) {
  try {
    const t = e.getContext(), n = t.getExtension("WEBGL_debug_renderer_info");
    return String(t.getParameter(n ? n.UNMASKED_RENDERER_WEBGL : t.RENDERER) ?? "");
  } catch {
    return "";
  }
}
function dl(e) {
  const t = e.toLowerCase();
  let n;
  if (/swiftshader|llvmpipe|software|basic render/.test(t)) return "low";
  if (n = /adreno[^0-9]*(\d{3})/.exec(t)) {
    const i = +n[1];
    return i >= 800 || i >= 730 ? "high" : i >= 640 && i < 700 || i >= 700 || i >= 618 ? "mid" : "low";
  }
  if (n = /mali-g(\d+)/.exec(t)) {
    const i = +n[1];
    return i >= 700 ? "high" : i === 610 || i === 615 || i >= 76 && i < 100 || i === 68 || i === 57 ? "mid" : "low";
  }
  return /immortalis|xclipse/.test(t) ? "high" : /mali|powervr|videocore/.test(t) ? "low" : /apple/.test(t) || /rtx|radeon rx|geforce gtx 1[0-9]|arc/.test(t) ? "high" : /geforce|radeon|iris|uhd|intel/.test(t) ? "mid" : null;
}
function hl(e) {
  const t = new URLSearchParams(location.search).get("tier"), n = navigator, i = n.hardwareConcurrency || 4, a = n.deviceMemory ?? 4, r = matchMedia("(pointer: coarse)").matches;
  let l = dl(ul(e)) ?? (i >= 8 && a >= 6 || i >= 6 ? "mid" : "low");
  (a <= 3 || i <= 3) && (l = "low"), l === "high" && r && a < 6 && n.deviceMemory !== void 0 && (l = "mid"), t && t in qi && (l = t);
  const _ = matchMedia("(prefers-reduced-motion: reduce)").matches;
  Ca.uCalm.value = _ ? 0 : 1;
  const v = qi[l];
  return {
    tier: l,
    reducedMotion: _,
    ...v,
    dpr: Math.min(v.dpr, window.devicePixelRatio || 1)
  };
}
var pl = class {
  constructor(e, t) {
    ce(this, "q", void 0), ce(this, "apply", void 0), ce(this, "acc", 0), ce(this, "n", 0), ce(this, "good", 0), ce(this, "cool", 1.5), ce(this, "ceiling", void 0), ce(this, "late", 21.5), ce(this, "tried", null), ce(this, "futile", 0), ce(this, "min", void 0), ce(this, "frozen", !1), ce(this, "fps", 60), this.q = e, this.apply = t, this.ceiling = e.dpr, this.min = Math.min(e.dpr, e.tier === "low" ? 0.8 : 1);
  }
  tick(e) {
    if (this.frozen || e > 0.25 || e <= 0) return;
    if (this.acc += e, this.n++, this.cool > 0) {
      this.cool -= e, this.cool <= 0 && (this.acc = this.n = 0);
      return;
    }
    if (this.acc < 0.8) return;
    const t = this.acc / this.n * 1e3, n = this.q;
    if (this.fps = 1e3 / t, this.acc = this.n = 0, this.tried && t > this.tried.ms * 0.93) {
      if (++this.futile >= 2) {
        this.late = t * 1.2, this.ceiling = this.tried.from, this.set(this.tried.from), this.tried = null, this.futile = 0;
        return;
      }
    } else this.tried && (this.tried = null, this.futile = 0);
    if (t > this.late && n.dpr > this.min) {
      this.tried ?? (this.tried = {
        from: n.dpr,
        ms: t
      });
      const i = Math.max(this.min, n.dpr * Math.max(0.72, Math.sqrt(17.5 / t)));
      this.ceiling = Math.max(this.min, n.dpr * 0.96), this.set(i), this.good = 0;
    } else t < 17.6 && n.dpr < this.ceiling - 0.02 ? ++this.good >= 6 && (this.set(Math.min(this.ceiling, n.dpr * 1.08)), this.good = 0) : this.good = 0;
  }
  set(e) {
    this.q.dpr = e, this.cool = 0.6, this.apply(e);
  }
}, ml = class {
  constructor(e = {}) {
    ce(this, "renderer", void 0), ce(this, "scene", new ni()), ce(this, "camera", new Et(36, 1, 0.05, 24)), ce(this, "bus", Zs()), ce(this, "quality", void 0), ce(this, "post", void 0), ce(this, "env", void 0), ce(this, "rig", void 0), ce(this, "governor", void 0), ce(this, "time", 0), ce(this, "frames", 0), ce(this, "worst", {
      gap: 0,
      cpu: 0
    }), ce(this, "fns", /* @__PURE__ */ new Set()), ce(this, "running", !1), ce(this, "raf", 0), ce(this, "last", 0), ce(this, "lost", !1), ce(this, "lostTimer", 0), ce(this, "box", void 0), ce(this, "ro", void 0), ce(this, "vis", () => {
      cancelAnimationFrame(this.raf), this.running && !document.hidden && !this.lost && this.loop();
    }), ce(this, "frame", (n) => {
      if (!this.running || this.lost) return;
      this.raf = requestAnimationFrame(this.frame);
      const i = (n - this.last) / 1e3;
      this.last = n, i < 5 && (this.worst.gap = Math.max(this.worst.gap, i * 1e3));
      const a = performance.now();
      this.governor.tick(i), this.step(Math.min(0.05, Math.max(0, i))), this.draw(), this.worst.cpu = Math.max(this.worst.cpu, performance.now() - a);
    }), ce(this, "gate", null), ce(this, "aside", []), this.box = e.container ?? document.getElementById("app") ?? document.body;
    const t = document.createElement("canvas");
    t.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;outline:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent", this.renderer = new Ks({
      canvas: t,
      antialias: !1,
      alpha: !1,
      depth: !1,
      stencil: !1,
      powerPreference: "high-performance"
    }), this.renderer.setClearColor(0, 1), this.renderer.shadowMap.enabled = !1, this.renderer.info.autoReset = !1, this.box.prepend(t), this.quality = hl(this.renderer), this.post = new il(this.renderer, this.quality), this.post.hdr || (this.quality.bloom = !1), this.env = new ll(this.renderer, e.lights), this.scene.environment = this.env.texture, this.scene.background = new an().setRGB(35e-4, 3e-3, 35e-4), this.rig = new fl(this.camera, t, {
      reducedMotion: this.quality.reducedMotion,
      ...e.rig
    }), this.governor = new pl(this.quality, () => this.resize()), this.resize(), this.ro = new ResizeObserver(() => {
      this.resize(), this.frames && !this.lost && this.draw();
    }), this.ro.observe(this.box), document.addEventListener("visibilitychange", this.vis), t.addEventListener("webglcontextlost", (n) => {
      var i;
      n.preventDefault(), this.lost = !0, this.box.style.visibility = "hidden", cancelAnimationFrame(this.raf), (i = e.onContext) === null || i === void 0 || i.call(e, "lost"), this.lostTimer = window.setTimeout(() => {
        var a;
        this.lost && ((a = e.onContext) === null || a === void 0 || a.call(e, "dead"));
      }, 3e3);
    }), t.addEventListener("webglcontextrestored", () => {
      var n;
      clearTimeout(this.lostTimer), this.lost = !1, this.post.reset(), this.env.restore(), (n = e.onContext) === null || n === void 0 || n.call(e, "restored"), this.draw(), this.box.style.visibility = "", this.running && !document.hidden && this.loop();
    });
  }
  ctx(e) {
    return {
      renderer: this.renderer,
      scene: this.scene,
      camera: this.camera,
      quality: this.quality,
      tree: e,
      bus: this.bus,
      env: this.env.texture
    };
  }
  onFrame(e) {
    return this.fns.add(e), () => {
      this.fns.delete(e);
    };
  }
  resize() {
    const e = this.box.clientWidth || innerWidth, t = this.box.clientHeight || innerHeight, n = {
      low: 9e5,
      mid: 17e5,
      high: 32e5
    }[this.quality.tier];
    this.renderer.setPixelRatio(Math.min(this.quality.dpr, Math.sqrt(n / (e * t)))), this.renderer.setSize(e, t, !1);
    const i = this.renderer.getDrawingBufferSize(new hn());
    this.post.setSize(i.x, i.y), this.rig.resize(e, t);
  }
  start() {
    this.running || (this.running = !0, document.hidden || this.loop());
  }
  stop() {
    this.running = !1, cancelAnimationFrame(this.raf);
  }
  loop() {
    cancelAnimationFrame(this.raf), this.last = performance.now(), this.raf = requestAnimationFrame(this.frame);
  }
  step(e) {
    this.time += e, wt.uTime.value = this.time, wa(this.time, e), this.rig.update(e), this.env.update(e), this.rig.isFree || (this.post.adapt = 1 + 0.35 * (1 - Qn.smoothstep(this.rig.pose.dist, 0.3, 2)));
    for (const t of this.fns) try {
      t(this.time, e);
    } catch (n) {
      this.fns.delete(t), console.error("frame callback removed", n);
    }
  }
  draw() {
    this.renderer.info.reset(), this.post.render(this.scene, this.camera), this.frames++;
  }
  async idle(e = 3e3) {
    const t = this.renderer.getContext(), n = t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0);
    if (!n) return;
    t.flush();
    const i = performance.now();
    for (; performance.now() - i < e && !this.lost && t.clientWaitSync(n, 0, 0) === t.TIMEOUT_EXPIRED; )
      await new Promise((a) => setTimeout(a, 4));
    t.deleteSync(n);
  }
  closeGate() {
    this.gate = [], this.scene.add = (...e) => {
      for (const t of e) {
        if (!this.gate) {
          Tt.prototype.add.call(this.scene, t);
          continue;
        }
        const n = new rr();
        n.name = "~", n.visible = !1, n.add(t), Tt.prototype.add.call(this.scene, n), this.gate.push(n);
      }
      return this.scene;
    };
  }
  openGate() {
    const e = this.gate ?? [];
    this.gate = null;
    for (const t of e) t.visible = !0;
  }
  setAside(e) {
    var t;
    for (const n of this.gate ?? []) ((t = n.children[0]) === null || t === void 0 ? void 0 : t.name) === e && n.traverse((i) => {
      const a = i, r = a.geometry;
      r && i.layers.mask && (r.isInstancedBufferGeometry ? r.instanceCount === 0 : a.isInstancedMesh && a.count === 0) && (this.aside.push({
        o: i,
        mask: i.layers.mask
      }), i.layers.mask = 0);
    });
  }
  async bringBack() {
    const e = this.aside;
    this.aside = [], await Promise.all(e.map(async ({ o: t, mask: n }) => {
      await this.post.warm(t, this.camera, this.scene, "hidden").catch(() => {
      }), t.layers.mask = n;
    }));
  }
  prepare() {
    for (const e of this.gate ?? []) this.post.warm(e, this.camera, this.scene).catch(() => {
    });
  }
  async introduce(e, t, n) {
    const i = (this.gate ?? []).map((a, r) => ({
      h: a,
      o: a.children[0],
      i: r
    })).filter((a) => a.o);
    this.gate && (this.gate = []), i.sort((a, r) => e(a.o.name) - e(r.o.name) || a.i - r.i);
    for (const { h: a, o: r } of i) {
      const l = performance.now();
      await Promise.race([this.post.warm(a, this.camera, this.scene).catch(() => {
      }), new Promise((v) => setTimeout(v, 8e3))]);
      const _ = performance.now();
      a.visible = !0, !this.lost && r.visible && (this.running ? await new Promise((v) => setTimeout(v, 20)) : (this.step(1e-4), this.draw()), document.hidden || await this.idle()), n == null || n(r), t == null || t(r.name || r.type, Math.round(_ - l), Math.round(performance.now() - _));
    }
  }
  async warmHidden() {
    const e = [], t = /* @__PURE__ */ new Set();
    this.scene.traverseVisible((n) => {
      t.add(n);
    }), this.scene.traverse((n) => {
      n.material && !t.has(n) && e.push(n);
    });
    for (const n of e) {
      const i = new Tt();
      i.traverse = (a) => a(n), i.traverseVisible = (a) => a(n), await this.post.warm(i, this.camera, this.scene).catch(() => {
      }), await new Promise((a) => setTimeout(a, 60));
    }
  }
  usage() {
    var e;
    const t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
    let i = 0, a = 0;
    this.scene.traverse((v) => {
      const S = v;
      if (S.geometry) {
        if (!t.has(S.geometry)) {
          t.add(S.geometry);
          const P = /* @__PURE__ */ new Set();
          for (const M of [...Object.values(S.geometry.attributes), S.geometry.index]) {
            var C;
            const T = (M == null || (C = M.data) === null || C === void 0 ? void 0 : C.array) ?? (M == null ? void 0 : M.array);
            T && !P.has(T) && (P.add(T), i += T.byteLength);
          }
        }
        S.instanceMatrix && (i += S.instanceMatrix.array.byteLength);
        for (const P of Array.isArray(S.material) ? S.material : [S.material]) for (const M of [...Object.values(P), ...Object.values(P.uniforms ?? {}).map((T) => T == null ? void 0 : T.value)]) M != null && M.isTexture && n.add(M);
      }
    });
    for (const v of n) {
      var r;
      const S = v.image;
      if (!S || v.isRenderTargetTexture) continue;
      const C = (S.width || 0) * (S.height || 0) * (S.depth || 1);
      a += ((r = S.data) === null || r === void 0 ? void 0 : r.byteLength) ?? C * 4 * (v.generateMipmaps ? 1.33 : 1);
    }
    const l = (v) => +(v / 1048576).toFixed(1), _ = this.renderer.info;
    return {
      geometryMB: l(i),
      textureMB: l(a),
      targetsMB: l(this.post.bytes),
      target: this.post.size,
      programs: ((e = _.programs) === null || e === void 0 ? void 0 : e.length) ?? 0,
      geometries: _.memory.geometries,
      textures: _.memory.textures,
      calls: _.render.calls,
      tris: _.render.triangles,
      worstGap: Math.round(this.worst.gap),
      worstCpu: Math.round(this.worst.cpu)
    };
  }
  dispose() {
    this.stop(), this.ro.disconnect(), document.removeEventListener("visibilitychange", this.vis), this.rig.dispose(), this.post.dispose(), this.renderer.dispose(), this.renderer.domElement.remove();
  }
};
function vl() {
  let e = 7;
  const t = () => (e = Math.imul(e, 1664525) + 1013904223 >>> 0, e / 4294967296), n = (u) => Math.max(0.05, 0.74 * (1 - (u - 0.45) / 1.68)), i = [], a = [], r = [], l = [], _ = 110;
  for (let u = 0; u < _; u++) {
    const A = 0.4 + 1.6 * Math.pow(u / _, 1.15), B = u * 2.39996, E = n(A);
    i.push({
      id: u,
      base: new we(0, A + 0.02, 0),
      tip: new we(Math.cos(B) * E, A, Math.sin(B) * E),
      length: E,
      parent: -1
    });
  }
  const v = (u, A, B) => {
    for (let E = 0; E < A; E++) {
      const y = i[Math.floor((E + B) / A * 98)], x = u === "letter" ? 0.86 : 0.95, s = y.base.clone().lerp(y.tip, x);
      a.push({
        slot: a.length,
        kind: u,
        pos: s,
        out: new we(s.x, 0, s.z).normalize(),
        branch: y.id,
        s: x,
        clearance: 0.12
      });
    }
  };
  v("ornament", 44, 0.2), v("letter", 44, 0.7);
  const S = 260;
  for (let u = 0; u < S; u++) {
    const A = u / 259, B = 0.42 + 1.62 * A, E = A * Math.PI * 2 * 9, y = n(B) * (0.94 + 0.05 * t()), x = new we(Math.cos(E) * y, B, Math.sin(E) * y);
    let s = 0, g = 9;
    for (const V of i) {
      const j = V.tip.distanceTo(x);
      j < g && (g = j, s = V.id);
    }
    l.push({
      pos: x,
      branch: s,
      s: 0.9
    }), r.push({
      pos: x.clone(),
      dir: new we(x.x, 0.2 + t() * 0.5, x.z).normalize(),
      set: u % 2,
      t: A,
      branch: s,
      s: 0.9
    });
  }
  const C = 32, P = 40, M = 32, T = new Uint8Array(1280 * M * 4), R = new we(-1.2, -0.1, -1.2), F = new we(2.4, 2.6, 2.4), d = new we();
  for (let u = 0, A = 0; u < M; u++) for (let B = 0; B < P; B++) for (let E = 0; E < C; E++, A += 4) {
    d.set(R.x + (E + 0.5) / C * F.x, R.y + (B + 0.5) / P * F.y, R.z + (u + 0.5) / M * F.z);
    let y = 0, x = 0;
    for (const V of r) {
      const j = 32e-4 / (3e-3 + V.pos.distanceToSquared(d));
      V.set ? x += j : y += j;
    }
    T[A] = Math.min(255, y * 90), T[A + 1] = Math.min(255, x * 90);
    const s = Math.hypot(d.x, d.z) / n(d.y), g = d.y > 0.3 && d.y < 2.1;
    T[A + 2] = g ? 255 * Math.min(1, Math.max(0.08, (s - 0.35) / 0.6)) : 255;
  }
  return {
    branches: i,
    anchors: a,
    bulbs: r,
    wire: l,
    twigs: {
      count: 0,
      buffers: {}
    },
    volume: {
      data: T,
      size: [
        C,
        P,
        M
      ],
      min: R,
      extent: F
    }
  };
}
var Ft = /* @__PURE__ */ Object.assign({
  "./scene/fir.ts": () => import("./js/fir-FZgd9TP5.js"),
  "./scene/lights.ts": () => import("./js/lights-C0_BLqnY.js"),
  "./scene/moments.ts": () => import("./js/moments-B4EsWAPR.js"),
  "./scene/room.ts": () => import("./js/room-CsYBZ645.js")
}), _l = /* @__PURE__ */ Object.assign({ "./scene/treeData.ts": () => Promise.resolve().then(() => Tl) }), Yi = {}, Bt = [
  "fir",
  "lights",
  "room"
], Gt = ["rug", "topper"], gl = [
  "ornaments",
  "letters",
  "gifts",
  "moments",
  "tags"
], Sl = 4800, Ht = {
  ornament: 0.29,
  letter: 0.35,
  gift: 0.95
}, Ki = {
  ornament: 0.075,
  letter: 0.045,
  gift: 0
}, Zi = {
  ornament: "ornaments",
  letter: "letters",
  gift: "gifts"
}, it = (e) => new Promise((t) => setTimeout(t, e)), Vt = (e, t) => Promise.race([e, it(t)]);
function Ml(e = {}) {
  const t = new ml({
    container: e.container,
    onContext: e.onContext
  }), { bus: n, rig: i, quality: a } = t;
  t.governor.frozen = !0;
  const r = {}, l = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Set(), v = new we();
  let S = null, C, P = Promise.resolve(), M = 0, T = null, R = !1, F = !1, d = 0;
  const u = Bt.length * 2 + Gt.length + 2, A = () => {
    var h;
    return (h = e.onProgress) === null || h === void 0 ? void 0 : h.call(e, Math.min(1, ++d / u));
  }, B = {}, E = (h) => {
    B[h] = Math.round(performance.now());
    try {
      performance.mark(`catmas: ${h}`);
    } catch {
    }
  }, y = () => document.hidden ? Promise.resolve() : new Promise((h) => setTimeout(h, 24)), x = async (h) => {
    if (e.only && !e.only.includes(h)) return;
    const W = performance.now(), I = Ft[`./scene/${h}.ts`];
    if (I)
      try {
        const O = await (await I()).default(C);
        r[h] = O, O.update && t.onFrame((se, c) => O.update(se, c)), E(`${h} built in ${Math.round(performance.now() - W)}`), h === "lights" && t.setAside("lights"), t.prepare();
      } catch (O) {
        if (console.error(`${h} did not load`, O), h === "fir") throw O;
      }
  }, s = [
    /^fir/,
    /^light/,
    /^room/,
    /^rug/,
    /^topper/
  ], g = (h) => {
    const W = s.findIndex((I) => I.test(h));
    return W < 0 ? 9 : W;
  }, V = (h) => t.introduce(g, (W, I, O) => E(`${W} shown, compile ${I} draw ${O}`), h ? j : void 0);
  function j(h) {
    if (a.reducedMotion || !/^(rug|topper)/.test(h.name)) return;
    const W = h.parent, I = h.name.startsWith("rug");
    let O = 0;
    const se = t.onFrame((c, o) => {
      O = Math.min(1, O + o / 0.8);
      const D = 1 - Math.pow(1 - O, 3);
      if (I) W.position.y = -0.06 * (1 - D);
      else {
        const ne = 1e-3 + 0.999 * D;
        W.scale.setScalar(ne), W.position.y = 2.06 * (1 - ne);
      }
      O >= 1 && se();
    });
  }
  let q;
  const ie = new Promise((h) => {
    q = h;
  });
  let G = "", Q = "";
  function te(h) {
    const W = `${h.skin} ${h.lights} ${h.lightsOn}`;
    W !== G && (G = W, n.emit("skin", {
      id: h.skin,
      instant: !0
    }), n.emit("lights", {
      id: h.lights,
      instant: !0
    }), n.emit("power", {
      on: h.lightsOn,
      instant: !0
    }), t.env.set(h.lights, h.lightsOn, 0));
  }
  async function ee() {
    const h = r.topper;
    if (!(h != null && h.setTopper) || !S) return;
    const W = `${S.topper} ${S.topperUrl ?? ""}`;
    W !== Q && (Q = W, await Vt(Promise.resolve(h.setTopper(S.topper, S.topperUrl, !0)).catch((I) => {
      Q = "", console.error("topper", I);
    }), 5e3));
  }
  t.closeGate();
  const U = (async () => {
    var h, W, I;
    E("engine");
    for (const c of [...Bt, ...Gt]) (h = Ft[`./scene/${c}.ts`]) === null || h === void 0 || h.call(Ft).catch(() => {
    });
    const O = _l["./scene/treeData.ts"];
    let se;
    if (O) try {
      se = await (await O()).loadTree();
    } catch (c) {
      throw c;
    }
    se ?? (se = vl()), Ra(se.volume), C = t.ctx(se), E("tree data"), A(), await Promise.all(Bt.map((c) => x(c).then(A))), await Vt(ie, 1500), E("state known"), S && te(S), await t.introduce(g, (c, o, D) => {
      E(`${c} shown, compile ${o} draw ${D}`), A();
    }), t.step(1e-4), t.draw(), await t.idle(), B["needle shoots in the first frame"] = ((W = r.fir) === null || W === void 0 || (I = W.stats) === null || I === void 0 ? void 0 : I.call(W).twigs) ?? -1, E("core shown");
  })();
  let fe = !1;
  const $ = U.then(async () => {
    for (const h of Gt)
      await x(h), h === "topper" && await ee(), await V(fe), A(), await y();
    E("rug and topper shown");
  }), re = U.then(async () => {
    await Promise.race([$, it(Math.max(0, Sl - performance.now()))]), fe = !0, A(), t.start(), E("visible"), t.bringBack().then(() => E("close-up shaders"));
  }), Ce = Promise.all([$, re]).then(async () => {
    for (const se of gl)
      await y(), await x(se), await V(!0);
    t.openGate();
    for (const se of [
      "ornaments",
      "letters",
      "gifts"
    ]) {
      var h, W;
      const c = r[se];
      c != null && c.tagPoint && ((h = r.tags) === null || h === void 0 || (W = h.addProvider) === null || W === void 0 || W.call(h, c));
    }
    E("all modules");
    let I = null, O = 0;
    t.onFrame((se) => {
      const c = r.fir, o = r.ornaments;
      !(c != null && c.setBodies) || !(o != null && o.bodies) || se - O < 0.4 || (O = se, o.bodiesVersion !== I && (I = o.bodiesVersion, c.setBodies(o.bodies())));
    }), P.then(() => t.warmHidden()).then(() => E("spare shaders")), setTimeout(() => {
      t.governor.frozen = !1;
    }, 1500);
  });
  Ce.catch((h) => console.error("later parts", h)), re.catch(() => {
  });
  const Ue = (h) => r[Zi[h.kind]];
  async function le(h, W) {
    var I, O;
    const se = l.get(h.id);
    l.set(h.id, h);
    const c = Ue(h);
    try {
      var o;
      se && se.slot !== h.slot && (c != null && c.move) ? await c.move(h.id, h.slot) : await (c == null || (o = c.add) === null || o === void 0 ? void 0 : o.call(c, h, W));
    } catch (D) {
      console.error("item not shown", D);
    }
    (I = r.tags) === null || I === void 0 || (O = I.set) === null || O === void 0 || O.call(I, h, W), n.emit("itemAdded", {
      item: h,
      fresh: W
    });
  }
  function pe(h, W) {
    S = { ...h }, q(), P = (async () => {
      await U, S && te(S), await $, await ee(), await Ce;
      const I = new Set(W.map((O) => O.id));
      for (const O of [...l.keys()]) I.has(O) || await Te(O);
      for (let O = 0; O < W.length; O += 4)
        await Vt(Promise.all(W.slice(O, O + 4).map((se) => le(se, !1))).then(() => {
        }), 4e3), await y();
      E("items");
    })(), P.catch((I) => console.error("state", I));
  }
  async function Te(h) {
    var W, I, O, se;
    const c = l.get(h);
    c && (l.delete(h), (W = r.tags) === null || W === void 0 || (I = W.unset) === null || I === void 0 || I.call(W, h), await ((O = Ue(c)) === null || O === void 0 || (se = O.remove) === null || se === void 0 ? void 0 : se.call(O, h)), n.emit("itemRemoved", { id: h }));
  }
  function De(h, W) {
    var I;
    const O = Ue(h);
    if (!O) return !1;
    if (O.focusPoint) return O.focusPoint(h.id, W);
    const se = (I = O.bounds) === null || I === void 0 ? void 0 : I.call(O, h.id);
    return se ? (W.copy(se.center), !0) : !1;
  }
  const Ne = new hr();
  function Me(h, W) {
    var I;
    const O = t.renderer.domElement.getBoundingClientRect(), se = [], c = (ne, Z) => {
      const de = ne ? l.get(ne) : void 0;
      if (!de) return;
      let me = 60;
      De(de, v) && (v.project(t.camera), me = Math.hypot((v.x + 1) / 2 * O.width + O.left - h, (1 - v.y) / 2 * O.height + O.top - W)), se.push({
        item: de,
        d: me
      });
    };
    Ne.setFromCamera(new hn((h - O.left) / O.width * 2 - 1, 1 - (W - O.top) / O.height * 2), t.camera);
    for (const ne of [
      "ornaments",
      "letters",
      "gifts"
    ]) {
      var o;
      const Z = r[ne];
      if (Z) {
        if (Z.pickAt) c(Z.pickAt(h, W), Z);
        else if (Z.pick) c(Z.pick(Ne), Z);
        else if (!((o = Z.pickables) === null || o === void 0) && o.length) for (const de of Ne.intersectObjects(Z.pickables, !0)) {
          var D;
          let me = de.object, w;
          for (; me && !(w = me.userData.itemId ?? (de.instanceId !== void 0 ? (D = me.userData.itemIds) === null || D === void 0 ? void 0 : D[de.instanceId] : void 0)); ) me = me.parent;
          if (w) {
            c(w, Z);
            break;
          }
        }
      }
    }
    return se.sort((ne, Z) => ne.d - Z.d), ((I = se[0]) === null || I === void 0 ? void 0 : I.item) ?? null;
  }
  i.onTap = (h, W) => {
    var I, O;
    if (R || F || T) return !0;
    const se = Me(h, W);
    return se ? (n.emit("sound", {
      name: "tap",
      gain: 0.5
    }), _.forEach((c) => c(se)), !0) : !!(!((I = r.topper) === null || I === void 0 || (O = I.tapAt) === null || O === void 0) && O.call(I, h, W));
  }, i.obstacles = (h, W) => {
    let I = 0;
    const O = r.gifts;
    if (!(O != null && O.bounds)) return I;
    for (const se of l.values()) if (se.kind === "gift") {
      const c = O.bounds(se.id);
      c && Math.hypot(c.center.x - h, c.center.z - W) < c.radius + 0.14 && (I = Math.max(I, c.center.y + c.radius + 0.12));
    }
    return I;
  };
  let He = 0;
  i.onHover = (h, W) => {
    const I = performance.now();
    I - He < 70 || (He = I, t.renderer.domElement.style.cursor = !R && !F && (T || Me(h, W)) ? "pointer" : "grab");
  };
  function ze(h, W) {
    var I, O;
    const se = l.get(h);
    if (!se) return !1;
    if (De(se, W) || !((I = Ue(se)) === null || I === void 0 || (O = I.tagPoint) === null || O === void 0) && O.call(I, h, W)) return !0;
    const c = C.tree.anchors.find((o) => o.kind === se.kind && o.slot === se.slot);
    return c ? (W.copy(c.pos).addScaledVector(c.out, 0.03), W.y -= 0.06, !0) : !1;
  }
  let Se = null, Ze = 0;
  const on = new we(), Oe = new we();
  function ke(h, W = 0) {
    if (Se = h ? h.clone() : null, h) {
      var I;
      on.copy(h), W ? i.peek = {
        point: on,
        gap: W,
        amount: ((I = i.peek) === null || I === void 0 ? void 0 : I.amount) ?? 0
      } : tn = !1;
    }
    tn = !!h && W > 0;
  }
  let tn = !1;
  i.onUserMove = () => {
    tn = !1;
  };
  function Mn(h, W, I) {
    var O, se;
    const c = Math.atan2(I.x, I.z), o = Ht[h.kind], D = Ki[h.kind], ne = [];
    for (const N of l.values()) {
      if (N.id === h.id || N.kind === "gift" || N.slot < 0) continue;
      const ae = new we();
      De(N, ae) && ae.distanceTo(W) < 0.45 && ne.push({
        c: ae,
        r: N.kind === "letter" ? 0.04 : 0.046
      });
    }
    const Z = h.kind === "letter" ? (O = Ue(h)) === null || O === void 0 || (se = O.debug) === null || se === void 0 || (se = se.call(O).find((N) => N.id === h.id)) === null || se === void 0 ? void 0 : se.matrix : void 0, de = new we(Math.cos(c), 0, -Math.sin(c)), me = new we(0, 1, 0), w = [];
    Z && (de.setFromMatrixColumn(Z, 0).normalize(), me.setFromMatrixColumn(Z, 1).normalize());
    for (let N = -2; N <= 2; N++) for (let ae = -1; ae <= 1; ae++) w.push(W.clone().addScaledVector(de, N * 0.018).addScaledVector(me, ae * 0.024));
    const m = new ir(), Y = new we(), oe = new we();
    let p = c, X = -1;
    for (const N of [!1, !0]) for (const ae of [
      0,
      25,
      -25,
      50,
      -50
    ]) {
      const he = c + ae * Math.PI / 180, z = i.previewFocus(W, o, he);
      oe.copy(W).sub(z);
      const J = oe.length();
      oe.normalize();
      const ve = ne.filter((ue) => {
        const Le = Y.copy(ue.c).sub(z).dot(oe);
        return Le + ue.r > (N ? J - D : 0.03) && Le < J + 0.05;
      });
      let be = 0;
      for (const ue of w)
        m.set(z, ue), ve.some((Le) => m.closestPointToPoint(Le.c, !0, Y).distanceTo(Le.c) < Le.r) || be++;
      const _e = be / w.length;
      if (_e > X + 0.01 && (X = _e, p = he), _e >= 0.8) return {
        az: he,
        cut: N
      };
    }
    return {
      az: p,
      cut: !0
    };
  }
  t.onFrame((h, W) => {
    var I, O;
    if (i.peek) {
      const c = tn && i.still;
      i.peek.amount = c ? Math.min(1, i.peek.amount + W / 0.3) : Math.max(0, i.peek.amount - W / 0.12), !tn && i.peek.amount <= 0 && (i.peek = null);
    }
    if (Se) {
      Oe.copy(t.camera.position);
      const c = Math.atan2(Oe.x, Oe.z) - Math.atan2(Se.x, Se.z);
      i.still && (Math.cos(c) < 0.72 || Oe.distanceTo(Se) > 2) && (Se = null);
    }
    const se = Se ? 1 : 0;
    Ze !== se && (Ze = se ? Math.min(1, Ze + W / 0.5) : Math.max(0, Ze - W / 0.5), (I = r.fir) === null || I === void 0 || (O = I.setClear) === null || O === void 0 || O.call(I, Ze > 0 ? on : null, Ze * Ze * (3 - 2 * Ze)));
  });
  function en(h) {
    const W = C.tree.anchors.find((c) => c.kind === "ornament" && c.slot === h);
    if (!W) return;
    const I = W.pos.clone();
    I.y -= 0.06, ke(I);
    const O = Math.atan2(I.x, I.z), se = Math.atan2(Math.sin(O - i.pose.az), Math.cos(O - i.pose.az));
    i.focusOn(I, Math.min(Math.max(i.pose.dist, 0.95), 1.4), {
      az: i.pose.az + se * 0.75,
      dur: 0.85
    });
  }
  let $e = !1, sn = 0;
  function Qe() {
    const h = t.renderer.domElement.clientWidth, W = t.renderer.domElement.clientHeight;
    let I = 0, O = 0, se = 0;
    document.querySelectorAll(".k-layer[data-open] .k-sheet").forEach((c) => {
      c.offsetWidth > h * 0.7 ? O = Math.max(O, Math.min(c.offsetHeight, W * 0.6)) : c.offsetHeight > W * 0.7 && (se = Math.max(se, c.offsetWidth));
    }), document.querySelectorAll("header:not(.k-sheet-head), .o-name").forEach((c) => {
      const o = c.getBoundingClientRect();
      o.height && o.bottom < W * 0.3 && +getComputedStyle(c).opacity > 0.1 && (I = Math.max(I, o.bottom));
    }), i.setInsets(O + (O ? 0.1 * (W - I - O) : 0), I, se);
  }
  t.onFrame((h) => {
    $e && h - sn > 0.2 && (sn = h, !Se && i.still && i.atHome ? ($e = !1, i.setInsets()) : Qe());
  });
  let ln = 0;
  function L(h) {
    clearTimeout(ln), ln = window.setTimeout(() => {
      !T && !R && !F && !i.touched && (ke(null), i.goHome(1.3));
    }, h);
  }
  const pn = (h) => {
    const W = r[Zi[h]];
    if (W != null && W.freeSlot) return W.freeSlot();
    const I = new Set([...l.values()].filter((o) => o.kind === h).map((o) => o.slot));
    if (h === "gift") {
      let o = 0;
      for (; I.has(o); ) o++;
      return o;
    }
    const O = t.camera.position.clone().setY(0).normalize();
    let se = -1, c = -9;
    for (const o of C.tree.anchors) {
      if (o.kind !== h || I.has(o.slot)) continue;
      const D = o.out.x * O.x + o.out.z * O.z - Math.abs(o.pos.y - 1.05) * 0.6;
      D > c && (c = D, se = o.slot);
    }
    return se;
  }, Fe = async () => {
    try {
      var h;
      return await ((h = Yi["./scene/story.ts"]) === null || h === void 0 ? void 0 : h.call(Yi));
    } catch (W) {
      console.error("story", W);
      return;
    }
  }, cn = {
    engine: t,
    modules: r,
    ready: re,
    bus: n,
    marks: B,
    settled: async () => {
      await re, await Ce, await P;
    },
    items: () => [...l.values()],
    state: () => S,
    setState: pe,
    async setSkin(h) {
      S && (S.skin = h), G = "", await U, n.emit("skin", { id: h }), await it(a.reducedMotion ? 300 : 1600);
    },
    async setLights(h) {
      S && (S.lights = h), G = "", await U, n.emit("lights", { id: h }), t.env.set(h, (S == null ? void 0 : S.lightsOn) ?? !0, 1.6), await it(a.reducedMotion ? 500 : 1900);
    },
    async setPower(h) {
      S && (S.lightsOn = h), G = "", await U, n.emit("power", { on: h }), t.env.set((S == null ? void 0 : S.lights) ?? "candy", h, h ? 1.6 : 0.8), await it(h ? 1800 : 900);
    },
    async setTopper(h, W) {
      S && (S.topper = h, S.topperUrl = W), await $, Q = `${h} ${W ?? ""}`;
      const I = r.topper;
      I != null && I.setTopper ? await I.setTopper(h, W) : n.emit("topper", {
        id: h,
        url: W
      });
    },
    shake() {
      const h = r.moments;
      h != null && h.shake ? h.shake(0.7) : (vr(0.6), n.emit("shake", { strength: 0.6 }), n.emit("sound", { name: "jingle" }));
    },
    beginPlacing(h, W, I) {
      M++;
      const O = T = {
        id: I,
        slot: null
      };
      clearTimeout(ln), i.pose.dist < 0.8 && i.goHome(1), Ce.then(() => {
        if (T !== O) return;
        const se = r.ornaments;
        if (!(se != null && se.beginPlacing)) {
          T = null, W(null);
          return;
        }
        let c = !0;
        se.beginPlacing(h, (o) => {
          O.slot = o, W(o), !c && T === O && o !== null && en(o);
        }, I), c = !1;
      });
    },
    endPlacing(h) {
      var W, I;
      const O = T;
      if (T = null, h || ke(null), h ? (O == null ? void 0 : O.slot) != null && L(3200) : i.goHome(1), (W = r.ornaments) === null || W === void 0 || (I = W.endPlacing) === null || I === void 0 || I.call(W, h), h && (O != null && O.id) && O.slot !== null) {
        const o = l.get(O.id);
        if (o) {
          var se, c;
          l.set(o.id, {
            ...o,
            slot: O.slot
          }), (se = r.tags) === null || se === void 0 || (c = se.set) === null || c === void 0 || c.call(se, {
            ...o,
            slot: O.slot
          }), n.emit("itemMoved", {
            id: o.id,
            slot: O.slot
          });
        }
      }
    },
    freeSlot: pn,
    async addItem(h, W) {
      await Ce, W && h.kind === "gift" && h.slot >= 0 && i.atHome === !1 && await i.goHome(0.9), await le(h, W);
    },
    async flyLetter(h, W) {
      var I, O;
      await Ce;
      const se = r.letters;
      if (!(se != null && se.fly)) return le(h, !0);
      l.set(h.id, h), i.goHome(0.7);
      try {
        await se.fly(h, W);
      } catch (o) {
        var c;
        console.error("letter flight", o), await ((c = se.add) === null || c === void 0 ? void 0 : c.call(se, h, !1));
      }
      (I = r.tags) === null || I === void 0 || (O = I.set) === null || O === void 0 || O.call(I, h, !0), n.emit("itemAdded", {
        item: h,
        fresh: !0
      });
    },
    removeItem: Te,
    onItemTap(h) {
      return _.add(h), () => {
        _.delete(h);
      };
    },
    async focusItem(h) {
      clearTimeout(ln);
      const W = ++M;
      if (h === null)
        return ke(null), $e = !1, i.setInsets(), i.goHome();
      const I = new we();
      if (!ze(h, I) && (await Promise.race([Ce.then(() => P), new Promise((Z) => setTimeout(Z, 1e4))]).catch(() => {
      }), W !== M || R || F || !ze(h, I)))
        return;
      const O = l.get(h), se = O.kind === "gift" ? void 0 : C.tree.anchors.find((Z) => Z.kind === O.kind && Z.slot === O.slot);
      $e = !R, Qe();
      const { az: c, cut: o } = se ? Mn(O, I, se.out) : {
        az: Math.atan2(I.x, I.z),
        cut: !1
      }, D = o || O.kind === "letter" ? Ki[O.kind] : 0;
      O.kind !== "gift" && ke(I, D), await i.focusOn(I, Ht[O.kind], { az: c });
      const ne = new we();
      Se && !i.touched && i.still && ze(h, ne) && ne.distanceTo(I) > 4e-3 && (ke(ne, D), await i.focusOn(ne, Ht[O.kind], {
        az: c,
        dur: 0.4
      }));
    },
    async openGift(h) {
      var W, I;
      const O = r.gifts;
      M++, R = !0, ke(null), $e = !1, i.setInsets(), i.enabled = !1, (W = r.tags) === null || W === void 0 || (I = W.setMode) === null || I === void 0 || I.call(W, "off");
      const se = () => {
        var c, o;
        R = !1, i.enabled = !0, (c = r.tags) === null || c === void 0 || (o = c.setMode) === null || o === void 0 || o.call(c, "auto");
      };
      try {
        const c = O != null && O.openGift ? await O.openGift(h, { focus: (o, D, ne) => i.focusOn(o, D, {
          ...ne,
          exact: !0
        }) }) : null;
        return { async close() {
          try {
            var o;
            await (c == null || (o = c.close) === null || o === void 0 ? void 0 : o.call(c));
          } finally {
            se(), i.goHome(1.4);
          }
        } };
      } catch (c) {
        throw se(), c;
      }
    },
    async midnight() {
      var h, W;
      M++, await Ce, (h = r.tags) === null || h === void 0 || (W = h.setMode) === null || W === void 0 || W.call(h, "off"), i.goHome(1.6);
      try {
        var I, O;
        await ((I = r.moments) === null || I === void 0 || (O = I.midnight) === null || O === void 0 ? void 0 : O.call(I));
      } finally {
        var se, c;
        F || (se = r.tags) === null || se === void 0 || (c = se.setMode) === null || c === void 0 || c.call(se, "auto"), S && (S.lightsOn = !0), t.env.set((S == null ? void 0 : S.lights) ?? "candy", !0, 1);
      }
    },
    enterFinal() {
      F = !0, M++, ke(null), Fe().then((h) => {
        if (F)
          if (h != null && h.enterFinal) h.enterFinal({
            engine: t,
            modules: r
          });
          else {
            var W, I;
            i.cinematic(!0), (W = r.tags) === null || W === void 0 || (I = W.setMode) === null || I === void 0 || I.call(W, "off");
          }
      });
    },
    exitFinal() {
      F = !1, Fe().then((h) => {
        if (h != null && h.exitFinal) h.exitFinal({
          engine: t,
          modules: r
        });
        else {
          var W, I;
          i.cinematic(!1), (W = r.tags) === null || W === void 0 || (I = W.setMode) === null || I === void 0 || I.call(W, "auto");
        }
      });
    },
    async storyPicture() {
      var h;
      const W = (h = await Fe()) === null || h === void 0 ? void 0 : h.storyPicture;
      return W ? W({
        ctx: C,
        engine: t,
        post: t.post,
        state: S,
        world: cn,
        modules: r
      }) : El(t);
    }
  };
  return cn;
}
async function El(e) {
  const t = e.camera.clone();
  t.clearViewOffset(), t.aspect = 0.5625, t.fov = 45, t.position.set(0, 1.35, 4.2), t.lookAt(0, 1.08, 0), t.updateProjectionMatrix(), t.updateMatrixWorld();
  const n = await e.post.still(e.scene, t, 1080, 1920, 2);
  return new Promise((i, a) => n.toBlob((r) => r ? i(r) : a(/* @__PURE__ */ new Error("The picture could not be made.")), "image/png"));
}
var Tl = /* @__PURE__ */ Pa({
  LETTER_SLOT_FIRST: () => 200,
  anchorOf: () => xl,
  loadTree: () => Lr
});
var $i = /* @__PURE__ */ new WeakMap();
function xl(e, t) {
  let n = $i.get(e);
  return n || $i.set(e, n = new Map(e.anchors.map((i) => [i.slot, i]))), n.get(t);
}
var Al = {
  Int16Array,
  Uint16Array,
  Int8Array,
  Uint8Array,
  Float32Array
};
async function Rl(e) {
  const t = new Uint8Array(e);
  if (t[0] !== 31 || t[1] !== 139) return e;
  if (typeof DecompressionStream < "u") try {
    return await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  } catch {
  }
  const { gunzipSync: n } = await import("./js/fflate.module-249_xAwW.js");
  return n(t).slice().buffer;
}
var zt = null;
function Lr(e = "/christmas/assets/tree.bin") {
  return zt ?? (zt = wl(e).catch((t) => {
    throw zt = null, t;
  }));
}
async function wl(e) {
  const t = await fetch(e);
  if (!t.ok) throw new Error(`tree.bin ${t.status}`);
  const n = await Rl(await t.arrayBuffer()), i = new DataView(n).getUint32(4, !0), a = JSON.parse(new TextDecoder().decode(new Uint8Array(n, 8, i))), r = 8 + i, l = new Map(a.sections.map((ee) => [ee.name, ee])), _ = (ee) => {
    const U = l.get(ee);
    return new Al[U.type](n, r + U.off, U.count * U.comps);
  }, v = (ee) => {
    const U = l.get(ee), fe = _(ee), $ = new Float32Array(fe.length);
    for (let re = 0; re < U.comps; re++) for (let Ce = 0; Ce < U.count; Ce++) $[Ce * U.comps + re] = fe[re * U.count + Ce] * U.scale;
    return $;
  }, S = (ee, U) => new we(ee[U * 3], ee[U * 3 + 1], ee[U * 3 + 2]), C = v("brBase"), P = v("brTip"), M = Array.from(v("brLen"), (ee, U) => ({
    id: U,
    base: S(C, U),
    tip: S(P, U),
    length: ee,
    parent: -1
  })), T = v("anPos"), R = v("anOut"), F = _("anKind"), d = _("anSlot"), u = _("anBranch"), A = v("anS"), B = Array.from(v("anClear"), (ee, U) => ({
    slot: d[U],
    kind: F[U] ? "letter" : "ornament",
    pos: S(T, U),
    out: S(R, U).normalize(),
    branch: u[U],
    s: A[U],
    clearance: ee
  })), E = v("buPos"), y = v("buDir"), x = _("buSet"), s = _("buBranch"), g = v("buS"), V = Array.from(v("buT"), (ee, U) => ({
    pos: S(E, U),
    dir: S(y, U).normalize(),
    set: x[U] ? 1 : 0,
    t: ee,
    branch: s[U],
    s: g[U]
  })), j = v("wiPos"), q = _("wiBranch"), ie = Array.from(v("wiS"), (ee, U) => ({
    pos: S(j, U),
    branch: q[U],
    s: ee
  })), G = a.vol.size, Q = G[0] * G[1] * G[2], te = new Uint8Array(Q * 4).fill(255);
  for (let ee = 0; ee < 3; ee++) {
    const U = _("vol" + ee);
    let fe = 0;
    for (let $ = 0; $ < Q; $++)
      fe = $ % G[0] ? fe + U[$] & 255 : U[$], te[$ * 4 + ee] = fe;
  }
  return {
    branches: M,
    anchors: B,
    bulbs: V,
    wire: ie,
    twigs: {
      count: l.get("twType").count,
      buffers: {
        pos: v("twPos"),
        quat: v("twQuat"),
        scale: v("twScale"),
        type: _("twType"),
        branch: _("twBranch"),
        s: v("twS"),
        look: v("twLook"),
        bulb: v("twBulb"),
        woodPos: v("wdPos"),
        woodRad: v("wdRad"),
        woodS: v("wdS"),
        woodLen: _("wdLen"),
        woodBranch: _("wdBranch")
      }
    },
    volume: {
      data: te,
      size: G,
      min: new we(...a.vol.min),
      extent: new we(...a.vol.ext)
    }
  };
}
var bl, Nc = new Promise((e) => {
  bl = e;
}), yr = `
uniform vec4 uRect;
varying vec2 vRoot; varying vec3 vWorld, vN, vT, vE, vL; varying vec3 vMisc; // height along the hair, ao, seed
vec2 rugUv(vec2 p) { return (p - uRect.xy) / uRect.zw; }
`, Dr = `
${Aa}
uniform sampler2D uDent;
${yr}
uniform vec3 uAvg; uniform float uGlow;
#define RUG_DIM 0.44 /* the tree is the star: the rug must not outshine it, and its chin is furthest from the light */
/* the whole tree as one soft lamp: a pool that starts just outside the lowest branches, dim beneath them */
vec3 pool(vec3 p) { float r = length(p.xz); return uAvg * uGlow * mix(0.30, 1.0, smoothstep(0.10, 0.80, r)) / (1.0 + pow(r / 1.15, 4.0)); }
`, Cl = `
uniform vec3 uAmbient;
uniform sampler2D uPaint;
vec3 furShade(vec3 alb, float h, float tone) {
  vec3 N = normalize(vN), T = normalize(vT), V = normalize(cameraPosition - vWorld), L = normalize(vL);
  float tl = dot(T, L), sinTL = sqrt(max(0.0, 1.0 - tl * tl));
  float wrap = clamp((dot(N, L) + 0.55) / 1.55, 0.0, 1.0);
  float occ = mix(0.16, 1.0, smoothstep(0.0, 0.95, h)) * vMisc.y;
  vec3 H = normalize(L + V); float th = dot(T, H);
  float sheen = pow(max(0.0, 1.0 - th * th), 24.0) * 0.10 * h;
  float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0) * h * 0.38;
  // light that has bounced between pale hairs picks up their colour
  vec3 deep = mix(alb * alb, alb, 0.6 + 0.4 * h);
  vec3 c = deep * vE * (0.34 + 1.10 * wrap * mix(0.55, 1.0, sinTL)) * tone;
  c += vE * mix(vec3(1.0), alb, 0.7) * (sheen + rim);
  c += alb * uAmbient * vec3(1.0, 0.76, 0.56) * (0.75 + 0.6 * rim); // warm wool, never lilac
  return c * occ;
}
`, Ic = `
attribute vec3 aN; attribute vec4 aFur; // comb xz, length, crease
uniform float uLayers, uBase; ${Dr}
void main() {
  // solid underwool up to CORE, so fur behind a rise never shows through it; hairs from there to the tips
  float h = uBase > 0.5 ? CORE : mix(CORE, 1.0, (float(gl_InstanceID) + 1.0) / uLayers);
  vRoot = position.xz;
  vec4 dent = texture2D(uDent, rugUv(vRoot)); vec2 part = (dent.yz * 255.0 - 128.0) / 127.0;
  float len = aFur.z * mix(1.0, 0.34, dent.x);
  vec3 F = vec3(aFur.x + part.x * 1.5, 0.0, aFur.y + part.y * 1.5);
  F -= aN * dot(F, aN);
  float lean = 0.62;
  vec3 p = position + aN * len * (h - 0.22 * h * h) + F * len * lean * pow(h, 1.7);
  p.y = max(p.y, 0.003 + 0.010 * h);
  vT = normalize(aN * (1.0 - 0.44 * h) + F * lean * 1.7 * pow(h, 0.7));
  vN = aN; vWorld = (modelMatrix * vec4(p, 1.0)).xyz;
  float trunk = smoothstep(0.02, 0.42, length(vWorld.xz));
  vMisc = vec3(h, (1.0 - 0.72 * dent.w) * mix(0.45, 1.0, trunk) * (1.0 - 0.30 * aFur.w), 0.0);
  { vec3 lp = vWorld + aN * 0.02; vE = (treeLight(lp) + pool(lp)) * RUG_DIM * mix(1.0, 0.6, smoothstep(0.55, 1.25, lp.z)); vL = treeLightDir(lp); }
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}`, Oc = `
uniform sampler2D uStrand, uClump; uniform float uBase; ${yr} ${Cl}
void main() {
  float h = vMisc.x;
  vec2 cu = mat2(0.86, 0.51, -0.51, 0.86) * vRoot;
  vec4 c1 = texture2D(uClump, cu * 1.55 + 0.018 * sin(vRoot.yx * 47.0) + 0.010 * sin(vRoot.xy * 113.0));
  vec4 c2 = texture2D(uClump, vRoot * 3.9 + 0.37);
  // hairs of a lock lean together toward its tip
  vec2 o1 = mat2(0.86, -0.51, 0.51, 0.86) * ((c1.xy - 0.5) * 2.5 / (20.0 * 1.55)), o2 = (c2.xy - 0.5) * 2.5 / (20.0 * 3.9);
  vec2 q = vRoot + (o1 * 0.34 + o2 * 0.46) * h * h;
  vec2 su = q * uFine;
  vec4 s = texture2D(uStrand, su);
  float px = min(length(dFdx(vRoot)), length(dFdy(vRoot))) * 1.4 * uFine * 128.0; // strands per pixel
  float far = smoothstep(0.5, 2.4, px);
  float lock = 0.62 * c1.z + 0.38 * c2.z;
  float tip = mix(s.x * 1.18, 0.62, far) * (0.72 + 0.44 * lock) + 0.14 * (c1.w - 0.5);
  float w = mix(0.07, 0.30, far) + 1.0 / uLayers2;
  float a = uBase > 0.5 ? 1.0 : smoothstep(h - w, h + w * 0.6, tip);
  if (a < 0.02) discard;
  vec3 alb = texture2D(uPaint, rugUv(vRoot + (o1 + o2) * 0.25 * h)).rgb;
  float tone = mix(0.80 + 0.36 * s.y, 0.98, far) * (0.76 + 0.42 * lock) * (0.93 + 0.14 * c1.w);
  gl_FragColor = vec4(furShade(alb, h, tone), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("uniform sampler2D uStrand", "uniform float uLayers2, uFine; uniform sampler2D uStrand"), Fc = `
attribute vec3 iPos, iN; attribute vec4 iFur, iVar; // comb xz, length, ao | width, seed, curl, fin
varying vec2 vUv2; ${Dr}
void main() {
  float t = position.y; vRoot = iPos.xz;
  vec4 dent = texture2D(uDent, rugUv(vRoot)); vec2 part = (dent.yz * 255.0 - 128.0) / 127.0;
  float len = iFur.z * mix(1.0, 0.30, dent.x);
  vec3 F = vec3(iFur.x + part.x * 1.3, 0.0, iFur.y + part.y * 1.3); F -= iN * dot(F, iN);
  vec3 S = normalize(cross(iN, F + 1e-4));
  float lean = 0.80;
  vec3 p = iPos + iN * len * (t - 0.36 * t * t) + F * len * lean * pow(t, 1.7) + S * len * iVar.z * t * t;
  vec3 T = normalize(iN * (1.0 - 0.72 * t) + F * lean * 1.7 * pow(t + 0.01, 0.7) + S * iVar.z * 2.0 * t);
  p.y = max(p.y, 0.003 + 0.012 * t);
  vec3 V = normalize(cameraPosition - p), side = normalize(cross(T, V));
  p += side * position.x * iVar.x;
  vT = T; vN = iN; vWorld = p;
  vUv2 = vec2((floor(iVar.y * 4.0) + 0.5 + position.x * 0.96) * 0.25, t);
  float trunk = smoothstep(0.02, 0.42, length(p.xz));
  vMisc = vec3(t, (1.0 - 0.72 * dent.w) * mix(0.45, 1.0, trunk) * iFur.w, fract(iVar.y * 37.0));
  { vec3 lp = iPos + iN * 0.03; vE = (treeLight(lp) + pool(lp)) * RUG_DIM * mix(1.0, 0.6, smoothstep(0.55, 1.25, lp.z)); vL = treeLightDir(lp); }
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`, jt = (e = 0, t = 0, n = 0) => new we(e, t, n), Jt = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e));
var zn = (e, t, n, i) => {
  const a = Jt(Math.min(e, n) / 0.17, 0.8, 1.12);
  return {
    w: e,
    h: t,
    d: n,
    seed: i,
    lid: Jt(t * 0.27, 0.026, 0.05),
    bow: a,
    band: 0.021 * a,
    tag: Math.min(0.05, t * 0.56),
    tagX: e * (i % 2 ? 0.27 : -0.27)
  };
}, Qi = [
  zn(0.24, 0.15, 0.2, 1),
  zn(0.17, 0.165, 0.168, 2),
  zn(0.295, 0.082, 0.21, 3),
  zn(0.15, 0.225, 0.146, 4),
  zn(0.275, 0.12, 0.155, 5),
  zn(0.2, 0.108, 0.196, 6),
  zn(0.222, 0.19, 0.182, 7),
  zn(0.142, 0.1, 0.132, 8)
], Pl = (e) => 0.7 + 0.3 / (1 + Math.max(0, e - 7) / 46), Bc = jt(0, 0, 1.66), Ll = "-640,460,340,0,-1 630,460,-360,6,-1 -250,260,150,1,-1 270,250,-180,1,-1 690,750,-400,3,-1 -690,750,300,7,-1 -930,530,700,4,-1 950,500,-800,2,-1 -567,166,-1234,4,-1 601,145,788,0,-1 -593,-113,-1595,6,-1 -384,81,-870,7,-1 603,-119,1058,7,-1 -849,853,-734,7,-1 -836,126,-1285,5,-1 760,967,710,4,-1 -513,-357,-1565,0,-1 -1088,400,-882,6,-1 392,92,979,7,-1 734,279,941,7,-1 810,618,741,7,-1 -638,459,394,5,0 -953,985,-544,4,-1 691,748,-409,7,4 547,-361,1726,6,-1 -681,966,-487,7,-1 -690,750,300,7,5 623,1153,638,7,-1 760,965,765,7,15 -1091,687,-819,4,-1 894,85,972,0,-1 623,1153,638,7,27 -697,286,-1051,7,-1 -247,258,132,7,2 -840,660,-883,7,-1 -658,1183,-558,5,-1 -660,1184,-550,7,35 -451,1342,-590,0,-1 -441,1345,-544,7,37 474,1286,503,7,-1 1040,185,1116,7,-1 474,1286,503,7,39 -972,-103,-1057,5,-1 946,502,-710,4,7 868,-183,1608,0,-1 -863,-327,-1793,6,-1 -681,966,-487,7,25 902,806,938,7,-1 -1100,677,-939,7,29 -1154,2,-1248,5,-1 1184,286,1244,4,-1 902,806,938,7,47 -676,-636,-1998,6,-1 -840,660,-883,7,34 811,-395,1180,7,-1 454,265,917,7,-1 597,149,777,5,9 989,953,872,4,-1 -917,518,611,7,6 -435,-713,-2114,6,-1 -1050,-265,-1400,7,-1 -849,853,-734,7,13 -1216,207,-1383,7,-1 -836,126,-1285,5,14 428,-123,1471,4,-1 1083,-85,1458,0,-1 810,618,741,7,20 -778,-497,-1943,7,-1 987,962,766,7,57 -952,301,-840,7,-1 1065,718,897,5,-1 1067,718,804,1,70 698,-622,2052,0,-1 -942,991,-450,7,22 470,-716,2189,7,-1 -1063,176,-715,7,-1 630,465,-511,7,1 255,-772,1946,5,-1 -576,148,-1377,7,8 -176,-726,-2481,0,-1 -344,-176,-1856,6,-1 272,253,-93,7,3 997,-352,1343,7,-1 -697,286,-1051,7,32 33,-790,2263,5,-1 364,-529,1671,4,-1 1040,185,1116,7,40 828,1121,736,6,-1 454,265,917,7,55 -1204,526,-861,7,-1 1198,528,837,7,-1 -1154,2,-1248,5,49 -266,-379,-1835,4,-1 824,1123,765,1,87 162,-461,1789,6,-1 -788,-105,-1301,7,-1 -1090,397,-954,7,17 -719,-288,-1708,7,-1 896,82,930,5,30 -980,-108,-1112,7,42 347,-1042,2941,0,-1 1084,-83,1439,6,65 -820,1134,-428,7,-1 -820,1134,-428,7,102 734,279,941,7,19 274,-278,1521,5,-1 -952,301,-840,7,69 -33,-573,-2143,0,-1 392,92,979,7,18 -384,81,-870,7,11 -67,-381,-1884,7,-1 1198,528,837,7,90 -1391,-325,-1455,5,-1 1184,285,1023,7,50 603,-119,1058,7,12 -1546,91,-1634,6,-1 -1204,526,-861,7,89 -489,-524,-1537,7,-1 -1216,207,-1383,7,62 868,-179,1643,5,44 1302,-498,1867,4,-1 -1548,79,-1539,7,115 -1307,1267,-499,6,-1 -1313,1267,-413,1,122 -1063,176,-715,7,75 688,-234,1138,7,-1 -1391,-325,-1455,5,112 -643,-989,-2338,4,-1 -788,-105,-1301,7,95 427,-131,1394,7,64 885,304,722,7,-1 688,-234,1138,7,125 753,-3,1158,7,-1 885,304,722,7,130 753,-3,1158,7,132 745,1657,86,0,-1 742,1658,42,6,135 -409,289,-421,7,-1 -409,289,-421,7,137 -587,-122,-1631,7,10 -769,1580,-241,5,-1 -776,1571,-116,7,140 725,1386,529,0,-1 727,1385,506,6,142 -719,-288,-1708,7,97 547,-535,1928,7,-1 -1050,-265,-1400,7,60 -1254,-691,-1948,5,-1 -861,-319,-1935,7,45 1298,-503,1947,7,120 -507,1539,-127,6,-1 -519,1546,47,7,150 -818,381,-738,7,-1 -818,381,-738,7,152 -513,-353,-1559,5,16 -1057,-654,-2198,4,-1 997,-352,1343,7,82 1163,1326,822,6,-1 1154,1332,840,7,157 -1046,-665,-2009,7,155", kt = null;
function yl() {
  if (kt) return kt;
  const e = [];
  for (const t of Ll.split(" ")) {
    const [n, i, a, r, l] = t.split(",").map(Number);
    e.push({
      x: n / 1e3,
      z: i / 1e3,
      yaw: a / 1e3,
      s: r,
      level: l < 0 ? 0 : e[l].level + 1,
      base: l
    });
  }
  return kt = e;
}
function Dl(e, t = 160) {
  const n = yl(), i = n[Jt(Math.floor(e), 0, 159)], a = Pl(t), r = Qi[i.s];
  let l = 0;
  for (let _ = i.base; _ >= 0; _ = n[_].base) l += Qi[n[_].s].h * a;
  return {
    position: jt(i.x, l, i.z),
    yaw: i.yaw,
    size: jt(r.w * a, r.h * a, r.d * a),
    shape: i.s,
    scale: a,
    level: i.level,
    base: i.base
  };
}
var wn = 2.33, Ct = (e, t, n = 0) => e.map(([i, a, r]) => r ? [
  i + t,
  a + n,
  1
] : [i + t, a + n]), Ur = [[
  [0.62, wn],
  [0.63, 1.5],
  [0.61, 0.95],
  [0.48, 0.7],
  [0.31, 0.8],
  [0.27, 0.99],
  [0.45, 1.06],
  [0.9, 1.05],
  [1.79, 1.05]
], [[1.79, wn], [1.79, 0]]], Nr = [
  [3.06, wn],
  [3.24, 1.88],
  [3.25, 1.5],
  [3.08, 1.18],
  [2.8, 1.12],
  [2.58, 1.26],
  [
    2.44,
    1.47,
    1
  ],
  [2.75, 0.95],
  [3.1, 0.5],
  [3.55, 0.05]
], ji = [
  Ct(Nr, 1.38),
  [[4.42, 1.2], [5.55, 1.22]],
  [[5.55, wn], [5.55, 0]]
], Ul = [
  ...Ur,
  [
    [0.5, 3],
    [0.95, 3.01],
    [1.28, 2.82],
    [1.79, wn]
  ],
  [
    [0.6, 3.56],
    [1.02, 3.55],
    [1.32, 3.24],
    [1.57, 2.8],
    [1.79, wn]
  ],
  Nr,
  [
    [3.33, wn],
    [3.13, 2.74],
    [3.1, 3],
    [3.28, 3.24],
    [3.55, 3.29],
    [3.85, 3.14],
    [4.08, 2.78],
    [
      4.18,
      wn,
      1
    ],
    [4.18, 0]
  ],
  [[-0.08, wn], [4.66, wn]]
], Nl = [
  [
    [2.42, wn],
    [1.95, 2.78],
    [1.45, 3.12],
    [0.9, 3.28],
    [0.5, 3.16],
    [0.34, 2.85],
    [
      0.43,
      wn,
      1
    ],
    [0.43, 0]
  ],
  [[2.26, wn], [2.26, 0]],
  [
    [2.26, 1.32],
    [2, 1.58],
    [1.65, 1.68],
    [1.3, 1.5],
    [1.14, 1.13],
    [1.3, 0.74],
    [1.65, 0.57],
    [2, 0.72],
    [2.2, 1.02],
    [2.34, 1.35],
    [2.6, 1.6],
    [2.9, 1.68],
    [3.2, 1.55],
    [3.32, 1.2],
    [3.18, 0.83],
    [2.82, 0.5]
  ],
  [[2.24, 0.76], [1.2, 0.04]],
  ...ji,
  ...Ur.map((e) => Ct(e, 5.94)),
  ...ji.map((e) => Ct(e, 4.5)),
  [[-0.08, wn], [10.52, wn]]
], Il = [...Ul.map((e) => Ct(e, 5.22 - 2.29, 4.25)), ...Nl], An = {
  dark: 1.2,
  ignite: 1.3,
  up: 2.8,
  top: 10,
  leave: 11.6,
  end: 32,
  en: {
    write: 13.6,
    done: 18.4,
    gone: 20.8
  },
  hi: {
    write: 22.8,
    done: 27.8,
    gone: 30.4
  }
}, Ol = [
  {
    t: 0,
    az: -3.86,
    el: 0.14,
    dist: 2.3,
    y: 0.56
  },
  {
    t: 2.8,
    az: -3.6,
    el: 0.08,
    dist: 1.95,
    y: 0.44
  },
  {
    t: 6.2,
    az: -2.35,
    el: 0.03,
    dist: 1.72,
    y: 0.92
  },
  {
    t: 9.2,
    az: -0.85,
    el: -0.1,
    dist: 1.5,
    y: 1.72
  },
  {
    t: 10.6,
    az: -0.5,
    el: -0.13,
    dist: 1.38,
    y: 1.98
  },
  {
    t: 11.5,
    az: -0.36,
    el: -0.11,
    dist: 1.42,
    y: 1.98
  },
  {
    t: 14.4,
    az: 0,
    el: 0.055,
    dist: 1,
    wide: !0,
    y: null
  },
  {
    t: 20.8,
    az: 0.035,
    el: 0.055,
    dist: 0.965,
    wide: !0,
    y: null
  },
  {
    t: 22.6,
    az: 0.02,
    el: 0.055,
    dist: 0.985,
    wide: !0,
    y: null
  },
  {
    t: 30.4,
    az: -0.03,
    el: 0.055,
    dist: 0.96,
    wide: !0,
    y: null
  },
  {
    t: 32,
    az: 0,
    el: 0.055,
    dist: 1,
    wide: !0,
    y: null
  }
];
function Ji(e, t) {
  const n = Ol, i = (v, S) => S === 0 ? v.az : S === 1 ? v.el : S === 2 ? Math.log(v.wide ? v.dist * t.dist : v.dist) : v.y ?? t.y;
  let a = 0;
  for (; a < n.length - 2 && e > n[a + 1].t; ) a++;
  const r = n[a + 1].t - n[a].t, l = Math.min(1, Math.max(0, (e - n[a].t) / r)), _ = (v) => {
    const S = (T) => (i(n[T + 1], v) - i(n[T], v)) / (n[T + 1].t - n[T].t), C = (T) => {
      if (T === 0 || T === n.length - 1) return 0;
      const R = S(T - 1), F = S(T);
      return R * F <= 0 ? 0 : 2 * R * F / (R + F);
    }, P = l * l, M = P * l;
    return (2 * M - 3 * P + 1) * i(n[a], v) + (M - 2 * P + l) * r * C(a) + (3 * P - 2 * M) * i(n[a + 1], v) + (M - P) * r * C(a + 1);
  };
  return {
    az: _(0),
    el: _(1),
    dist: Math.exp(_(2)),
    y: _(3),
    u: 0,
    v: 0
  };
}
var St = "/christmas/data/", er = 0.013, Fl = 0.096, nr = 0.1, Bl = 3, Mt = 1.55, Gl = wt.uAmbient.value.clone(), Zn = Qn.clamp, $n = (e) => e * e * (3 - 2 * e);
async function Gc(e, t) {
  let n = () => {
  };
  try {
    return await Hl(e, t, (i) => {
      n = i;
    });
  } catch (i) {
    throw n(), i;
  }
}
async function Hl(e, t, n) {
  var i, a, r, l;
  let _ = !1;
  wt.uAmbient.value.copy(Gl);
  const v = Ml({
    container: e,
    only: [
      "fir",
      "lights",
      "room",
      "moments"
    ],
    onProgress: (m) => {
      var Y;
      return (Y = t.onProgress) === null || Y === void 0 ? void 0 : Y.call(t, m * 0.8);
    },
    onContext: (m) => {
      var Y;
      m === "dead" && ((Y = t.onLost) === null || Y === void 0 || Y.call(t));
    }
  });
  v.setState({
    slug: "panditji",
    name: "Panditji",
    skin: "silver",
    lights: "candy",
    lightsOn: !1,
    topper: "cat",
    unlockAt: "2026-12-25T00:00:00+04:00"
  }, []);
  const S = v.settled();
  S.catch(() => {
  });
  const C = (m) => performance.mark("catmas: " + m), P = () => v.modules.moments, { engine: M } = v, { scene: T, rig: R, camera: F } = M, d = M.quality.reducedMotion, u = () => {
    _ = !0;
    try {
      M.dispose();
    } catch {
    }
  };
  n(u);
  const A = new na(), [B, E, y, x] = await Promise.all([
    fetch(St + "packs.json").then((m) => {
      if (!m.ok) throw new Error("packs.json " + m.status);
      return m.json();
    }),
    fetch(St + "packs.bin").then((m) => {
      if (!m.ok) throw new Error("packs.bin " + m.status);
      return m.arrayBuffer();
    }),
    A.loadAsync(St + "atlas.webp"),
    Lr()
  ]);
  if (_) return null;
  C("packs here"), y.colorSpace = st, y.anisotropy = 4;
  const s = B.packs, g = new Map(s.map((m, Y) => [m.id, Y]));
  function V(m, Y) {
    const oe = new Int16Array(E, m.at, m.v * 3), p = m.at + Math.ceil(m.v * 6 / 4) * 4, X = new Uint16Array(E, p, m.v * 2), N = new Uint16Array(E, p + m.v * 4, m.i), ae = m.fit = Math.min(Fl / m.size[0], nr / m.size[1]), he = new Float32Array(m.v * 3), z = new Float32Array(m.v * 2), J = m.tile % B.cols, ve = Math.floor(m.tile / B.cols);
    for (let _e = 0; _e < m.v; _e++) {
      he[_e * 3] = oe[_e * 3] / 32767 / 2 * m.size[0] * ae, he[_e * 3 + 1] = (oe[_e * 3 + 1] / 32767 / 2 - 0.5) * m.size[1] * ae, he[_e * 3 + 2] = oe[_e * 3 + 2] / 32767 / 2 * m.size[2] * ae;
      const ue = X[_e * 2] / 65535, Le = X[_e * 2 + 1] / 65535;
      z[_e * 2] = Y ? (J + ue) * B.tw : ue, z[_e * 2 + 1] = Y ? 1 - (ve + 1 - Le) * B.th : Le;
    }
    const be = new ot();
    return be.setAttribute("position", new rt(he, 3)), be.setAttribute("uv", new rt(z, 2)), be.setIndex(new rt(Uint16Array.from(N), 1)), be.computeVertexNormals(), be;
  }
  function j(m, Y) {
    const oe = Mi(new _i({
      map: m,
      roughness: 0.55,
      emissive: 16772310,
      emissiveMap: m,
      emissiveIntensity: Y
    }), {
      gain: 1.15,
      wrap: 0.6
    }), p = oe.onBeforeCompile;
    return oe.onBeforeCompile = (X, N) => {
      p.call(oe, X, N), X.vertexShader = X.vertexShader.replace("vLfPos = (modelMatrix * lfP).xyz;", `
#ifdef USE_BATCHING
lfP = batchingMatrix * lfP;
#endif
vLfPos = (modelMatrix * lfP).xyz;`);
    }, oe;
  }
  const q = (m) => m.clone().setY(0).normalize(), ie = (m, Y, oe, p, X, N) => ({
    a: m,
    pos: Y,
    out: oe,
    yaw: p,
    room: X,
    seed: N * 0.618034 % 1,
    p: -1,
    next: -1,
    s: 0,
    v: 0,
    want: 0,
    wait: 0,
    kick: 0,
    hidden: !1,
    mid: Y.clone()
  }), G = x.anchors.map((m, Y) => ie(m, m.pos, m.out.lengthSq() > 0.1 && Math.hypot(m.out.x, m.out.z) > 0.2 ? q(m.out) : q(m.pos), 0, Math.min(1, (m.clearance + 4e-3 - er) / nr), Y));
  for (const m of G)
    m.yaw = Math.atan2(m.out.x, m.out.z) + (m.seed - 0.5) * 0.3, ba(m.a.branch, 5e-3, !0);
  const Q = [];
  for (const m of Array.from({ length: 160 }, (Y, oe) => Dl(oe)).filter((Y) => Y.base < 0).sort((Y, oe) => Y.position.length() - oe.position.length()))
    Math.hypot(m.position.x, m.position.z) < 0.42 || Q.some((Y) => Y.pos.distanceTo(m.position) < 0.19) || Q.push(ie(null, m.position.clone(), q(m.position), Math.atan2(m.position.x, m.position.z) + (m.yaw % 0.5 - 0.1) * 0.5, 1, Q.length));
  const te = ie(null, new we(0, 2.1, 0), new we(0, 0, 1), 0, 1, 7), ee = [
    ...G,
    ...Q,
    te
  ], U = ee.length - 1, fe = new rr();
  fe.name = "products", fe.visible = !1;
  const $ = new va(ee.length, s.reduce((m, Y) => m + Y.v, 0), s.reduce((m, Y) => m + Y.i, 0), j(y, 0.26));
  $.sortObjects = !1, $.frustumCulled = !1, $.name = "packs";
  for (const m of s) {
    const Y = V(m, !0);
    m.geo = $.addGeometry(Y), Y.dispose();
  }
  const re = ee.map(() => $.addInstance(s[0].geo));
  re.forEach((m) => $.setVisibleAt(m, !1));
  const Ce = Mi(new _i({
    color: 15121772,
    roughness: 0.45,
    metalness: 0.3,
    emissive: 5913616,
    emissiveIntensity: 0.4
  })), Ue = new mi(new Ta(7e-4, 7e-4, 0.015, 5).translate(0, -75e-4, 0), Ce, G.length);
  Ue.frustumCulled = !1;
  const le = document.createElement("canvas");
  le.width = le.height = 64;
  {
    const m = le.getContext("2d"), Y = m.createRadialGradient(32, 32, 3, 32, 32, 32);
    Y.addColorStop(0, "rgba(0,0,0,.8)"), Y.addColorStop(1, "rgba(0,0,0,0)"), m.fillStyle = Y, m.fillRect(0, 0, 64, 64);
  }
  const pe = new mi(new Lt(1, 1).rotateX(-Math.PI / 2), new pr({
    map: new ha(le),
    transparent: !0,
    depthWrite: !1
  }), Q.length);
  pe.frustumCulled = !1, pe.renderOrder = 1;
  const Te = new yn(new ot(), j(y, 0.36));
  Te.visible = !1, Te.frustumCulled = !1, fe.add($, Ue, pe, Te), fe.visible = !0;
  const De = M.post.warm(fe, F, T).catch(() => {
  });
  if (C("packs built"), await S, _ || ((i = t.onProgress) === null || i === void 0 || i.call(t, 0.92), C("tree stands"), await De, fe.visible = !1, T.add(fe), C("packs ready"), (a = v.modules.fir) === null || a === void 0 || (r = a.setBodies) === null || r === void 0 || r.call(a, [...G].sort((m, Y) => Math.hypot(Y.pos.x, Y.pos.z) - Math.hypot(m.pos.x, m.pos.z)).slice(0, 256).map((m) => ({
    pos: new we(m.pos.x + m.out.x * 0.01, m.pos.y - er - 0.045, m.pos.z + m.out.z * 0.01),
    radius: 0.034,
    halfHeight: 0.036
  }))), _)) return null;
  let Ne = [];
  const Me = () => Math.atan2(F.position.x, F.position.z);
  function He(m, Y, oe) {
    const p = Me(), X = Math.min(m.length, oe), N = (ve) => Math.cos(Math.atan2(ve.out.x, ve.out.z) - p), ae = X < m.length ? [...m].sort((ve, be) => N(be) - Math.abs(be.pos.y - 1) * 0.5 - (N(ve) - Math.abs(ve.pos.y - 1) * 0.5)).slice(0, X) : m, he = new Set(ae), z = new Map(Y.map((ve) => [ve, []])), J = [...ae].sort((ve, be) => N(be) + be.seed * 0.7 - N(ve) - ve.seed * 0.7);
    for (const ve of J) {
      let be = Y[0], _e = -1 / 0;
      for (const ue of Y) {
        const Le = z.get(ue);
        let Ve = 1.5;
        for (const Hn of Le) Ve = Math.min(Ve, Hn.pos.distanceTo(ve.pos));
        const mn = Ve - Le.length * 4 + (ve.seed * 97 + ue * 0.618034) % 1 * 0.3;
        mn > _e && (_e = mn, be = ue);
      }
      z.get(be).push(ve), ve.next = be;
    }
    for (const ve of m) he.has(ve) || (ve.next = -1);
  }
  function ze(m, Y = !1) {
    const oe = [...new Set(m)].map((N) => g.get(N)).filter((N) => N !== void 0), p = oe.length > 90;
    if (Ne = oe, oe.length) He(G, oe, p ? 1 / 0 : oe.length * 6), He(Q, p ? [...oe].reverse() : oe, p ? 1 / 0 : oe.length * 2);
    else
      for (const N of [...G, ...Q]) N.next = -1;
    te.next = g.get(Bl) ?? -1;
    const X = Me();
    for (const N of ee) {
      if (N.next === N.p) {
        N.want = N.p < 0 ? 0 : 1;
        continue;
      }
      N.wait = Y || d ? 0 : 0.05 + Math.abs(Math.atan2(Math.sin(Math.atan2(N.pos.x, N.pos.z) - X), Math.cos(Math.atan2(N.pos.x, N.pos.z) - X))) * 0.09 + N.pos.y * 0.12 + N.seed * 0.1, (Y || N.p < 0) && (N.p = N.next, N.p >= 0 && $.setGeometryIdAt(re[ee.indexOf(N)], s[N.p].geo), N.s = 0), N.want = N.p === N.next && N.p >= 0 ? 1 : 0;
    }
  }
  ze(t.ids, !0);
  let Se = -1, Ze = null, on = !1, Oe = null, ke = 0, tn = 0;
  const Mn = new we(), en = (m) => {
    if (Ze !== m) {
      var Y;
      Ze = m, C("film " + m), (Y = t.onStage) === null || Y === void 0 || Y.call(t, m);
    }
  }, $e = new we(), sn = new qr(0, 0, 0, "YXZ"), Qe = new fa(), ln = new Kn(), L = new we(), pn = new we(), Fe = new we(), cn = new ir(), h = new we(), W = () => {
    var m;
    return (m = P()) === null || m === void 0 ? void 0 : m.sparkles;
  }, I = { ...M.post.look }, O = () => {
    const m = R.homeView;
    return d ? m : {
      ...m,
      dist: m.dist * (F.aspect > 1 ? 1.2 : 1.03)
    };
  };
  function se() {
    const m = F.clone(), Y = O();
    return m.clearViewOffset(), m.position.set(0, Y.y + Y.dist * Math.sin(Y.el), Y.dist * Math.cos(Y.el)), m.lookAt(0, Y.y, 0), m.updateProjectionMatrix(), m.updateMatrixWorld(!0), m;
  }
  const c = {
    T: An,
    titles: [An.en, {
      ...An.hi,
      strokes: Il,
      slant: 0.07
    }],
    from: 0.42,
    turns: 1.65,
    soft: 0.6,
    fade: 1.7,
    flare: 0.95,
    high: 0.54,
    frame: se
  };
  M.onFrame((m, Y) => {
    if (Se >= 0) {
      if (Se = Math.max(Se, P().time), de && P().playing && (de = !1, me()), !d) {
        const z = Ji(Se, O()), J = 1 - $n(Zn((Se - 11) / 3, 0, 1));
        z.az += Math.sin(Se * 0.9) * 8e-3 * J, z.el += Math.sin(Se * 1.27 + 1) * 5e-3 * J, R.setPose(z);
        const ve = $n(Zn(Se / 2, 0, 1)) * (1 - $n(Zn((Se - An.hi.gone) / 1.6, 0, 1))), be = $n(Zn((Se - An.en.write + 1) / 2, 0, 1)) * (1 - $n(Zn((Se - An.hi.gone) / 1.4, 0, 1)));
        $.material.emissiveIntensity = 0.26 - 0.17 * be, M.post.look.bloom = I.bloom + 0.07 * ve, M.post.look.vignette = I.vignette + 0.2 * ve;
      }
      if (Se > An.up && en(Se < An.top ? "climb" : Se < An.en.write - 0.9 ? "top" : Se < An.en.gone ? "english" : Se < An.hi.write - 0.9 ? "between" : Se < An.hi.gone ? "hindi" : "gone"), !tn && Se > An.top + 0.25 && (tn = 1, !d))
        for (let z = 0; z < 6; z++) {
          var oe;
          const J = z / 6 * Math.PI * 2;
          (oe = W()) === null || oe === void 0 || oe.emit(h.set(Math.cos(J) * 0.12, 2.2, Math.sin(J) * 0.12), {
            count: 16,
            spread: 0.6,
            size: 0.011,
            life: 3.6,
            rise: 0.05,
            over: 0.7
          });
        }
    }
    const p = on ? 99 : Se > An.up ? d ? 99 : wt.uFront.value : -1, X = d ? 0 : 1;
    ee.forEach((z, J) => {
      const ve = re[J];
      if (z.want && !on && p < (z.a ? z.pos.y : z === te ? 2.06 : 0.12 + z.seed * 0.5)) {
        $.setVisibleAt(ve, !1), J < G.length ? Ue.setMatrixAt(J, ln.makeScale(0, 0, 0)) : z !== te && pe.setMatrixAt(J - G.length, ln.makeScale(0, 0, 0));
        return;
      }
      if (z.wait > 0) z.wait -= Y;
      else {
        const mn = z.hidden ? 0 : z.want;
        if (d) z.s += (mn - z.s) * Math.min(1, Y * 8);
        else {
          if (mn && z.s === 0) {
            var be;
            z.kick = 1, !on && J % 5 === 0 && ((be = W()) === null || be === void 0 || be.emit(z.pos, {
              count: 3,
              spread: 0.09,
              size: 7e-3,
              life: 0.9
            }));
          }
          const Hn = Math.min(Y, 0.033), ft = mn && !on, ut = ft ? z === te ? 9 : 26 : mn ? 150 : 260, dt = ft ? z === te ? 4.6 : 6.4 : mn ? 13 : 32;
          for (let Un = 0; Un < 2; Un++)
            z.v += ((mn - z.s) * ut - z.v * dt) * (Hn / 2), z.s += z.v * (Hn / 2);
        }
        !mn && z.s < 0.02 && (z.s = z.v = 0, z.p !== z.next && (z.p = z.next, z.p >= 0 && ($.setGeometryIdAt(ve, s[z.p].geo), z.want = 1, z.wait = d ? 0 : 0.06 + z.seed * 0.12)));
      }
      z.kick *= Math.exp(-Y * 2.1);
      const _e = Math.max(0, z.s), ue = z.p >= 0 ? s[z.p] : null, Le = z.seed * 40;
      if (z.a) {
        Ei(z.pos, $e, z.a.branch, z.a.s).add(z.pos).addScaledVector(z.out, 9e-3);
        const mn = z === Oe ? 0.25 : 1;
        sn.set((Math.sin(m * 1.15 + Le) * 0.03 + Math.sin(m * 7.5 + Le) * 0.34 * z.kick) * X, z.yaw + (Math.sin(m * 0.33 + Le) * 0.13 + Math.sin(m * 0.19 + Le * 2) * 0.07) * mn * X + (1 - Math.min(1, _e)) * 2.2 * X, (Math.sin(m * 0.93 + Le * 1.7) * 0.035 + Math.sin(m * 6.8 + Le * 2) * 0.3 * z.kick) * X), Qe.setFromEuler(sn), pn.set(0, -0.013, 0).applyQuaternion(Qe).add($e), L.setScalar(_e * z.room), Ue.setMatrixAt(J, ln.compose($e, Qe, h.setScalar(Math.min(1, _e))));
      } else if (z === te)
        Ei(h.set(0, 2.06, 0), $e), sn.set(0, Math.sin(m * 0.42) * 0.16 * X + (1 - Math.min(1, _e)) * 6 * X, 0), Qe.setFromEuler(sn), pn.set(0, 2.095 + (ue ? ue.size[1] * ue.fit * 2.5 * _e : 0), 0).add($e), L.setScalar(_e * 2.5);
      else {
        sn.set(-0.09, z.yaw + (1 - Math.min(1, _e)) * 1.5 * X, 0), Qe.setFromEuler(sn), L.setScalar(_e * Mt);
        const mn = ue ? ue.size[1] * ue.fit * Mt : 0.1;
        pn.copy(z.pos), pn.y = mn * _e * Math.cos(0.09) + Math.max(0, z.kick - 0.35) * 0.1 * X, ln.compose(h.copy(z.pos).setY(4e-3), Qe.setFromAxisAngle(Fe.set(0, 1, 0), z.yaw), new we(Math.max(1e-4, (ue ? ue.size[0] * ue.fit * Mt * 1.4 : 0.1) * _e), 1, Math.max(1e-4, 0.12 * _e))), pe.setMatrixAt(J - G.length, ln), Qe.setFromEuler(sn);
      }
      ln.compose(pn, Qe, L), $.setMatrixAt(ve, ln), ue && z.mid.set(0, -0.5 * ue.size[1] * ue.fit, 0).multiply(L).applyQuaternion(Qe).add(pn);
      const Ve = z === Oe && Te.visible;
      Ve && (Te.position.copy(pn), Te.quaternion.copy(Qe), Te.scale.copy(L)), $.setVisibleAt(ve, !!ue && _e > 0.01 && !Ve);
    }), Ue.instanceMatrix.needsUpdate = pe.instanceMatrix.needsUpdate = !0;
    const N = Oe ? 1 : 0;
    if (ke !== N || Oe) {
      var ae, he;
      ke = Zn(ke + (N ? Y : -Y) / 0.5, 0, 1), Oe && Mn.copy(Oe.mid), (ae = v.modules.fir) === null || ae === void 0 || (he = ae.setClear) === null || he === void 0 || he.call(ae, ke > 0 ? Mn : null, $n(ke));
    }
    if (Oe) {
      cn.set(Fe.copy(F.position), Oe.mid);
      for (const z of ee) z !== Oe && (z.hidden = !!(Oe.a && z.mid.distanceTo(Oe.mid) < 0.6 && Fe.distanceTo(z.mid) < Fe.distanceTo(Oe.mid) - 0.02 && cn.closestPointToPoint(z.mid, !0, h).distanceTo(z.mid) < 0.085) || z.hidden && R.still && z.mid.distanceTo(Oe.mid) < 0.6);
    }
  });
  const o = (m) => {
    const Y = M.renderer.domElement.getBoundingClientRect();
    return h.copy(m).project(F), {
      x: Y.left + (h.x + 1) / 2 * Y.width,
      y: Y.top + (1 - h.y) / 2 * Y.height,
      z: h.z
    };
  }, D = (m) => (Fe.copy(F.position).sub(m.mid).normalize(), m.a ? Fe.dot(m.out) : m === te ? 1 : m.mid.z * Fe.z + m.mid.x * Fe.x + 0.3);
  function ne(m) {
    Oe = m;
    const Y = s[m.p], oe = m.p, p = m.a ? 0.4 : m === te ? 0.95 : 0.62;
    for (const X of ee) X.hidden = !1;
    R.focusOn(m.mid, p, {
      az: m === te ? Me() : m.a ? m.yaw : Math.atan2(m.pos.x, m.pos.z),
      el: m.a || m === te ? void 0 : 0.16
    }), Te.visible = !1, A.load(`${St}p/${Y.id}.webp`, (X) => {
      if (_ || Oe !== m || m.p !== oe) {
        X.dispose();
        return;
      }
      X.colorSpace = st, X.anisotropy = 8;
      const N = Te.material.map;
      Te.geometry.dispose(), Te.geometry = V(Y, !1), Te.material.map = Te.material.emissiveMap = X, N && N !== y && N.dispose(), Te.visible = !0;
    });
  }
  function Z() {
    Oe = null, Te.visible = !1;
    for (const m of ee) m.hidden = !1;
    R.goHome(1.2);
  }
  R.onTap = (m, Y) => {
    if (!on) return !0;
    F.updateMatrixWorld();
    let oe = null, p = 1 / 0;
    const X = M.renderer.domElement.clientHeight / (2 * Math.tan(Qn.degToRad(F.fov) / 2));
    for (const he of ee) {
      if (he.p < 0 || he.s < 0.5 || he.hidden || D(he) < 0.08) continue;
      const z = he === te ? 2.5 : he.a ? he.room : Mt, J = s[he.p], ve = F.position.distanceTo(he.mid), be = o(he.mid), _e = Math.abs(be.x - m), ue = Math.abs(be.y - Y), Le = J.size[0] * J.fit * z * X / ve / 2 + 7, Ve = J.size[1] * J.fit * z * X / ve / 2 + 7;
      if (_e < Le && ue < Ve) {
        const mn = ve + (_e / Le + ue / Ve) * 0.12;
        mn < p && (p = mn, oe = he);
      }
    }
    if (oe) {
      var N;
      return ne(oe), (N = t.onPick) === null || N === void 0 || N.call(t, s[oe.p].id), !0;
    }
    if (Oe) {
      var ae;
      return Z(), (ae = t.onPick) === null || ae === void 0 || ae.call(t, null), !0;
    }
    return !1;
  };
  let de = !1;
  function me() {
    Se = An.end, R.setPose(O()), P().seek(An.end - 0.01), P().seek(null);
  }
  function w() {
    on = !0, Se = -1, d || R.goHome(1.8), Object.assign(M.post.look, I), $.material.emissiveIntensity = 0.26, M.env.set("candy", !0, 0.6), en("shop");
  }
  return (l = t.onProgress) === null || l === void 0 || l.call(t, 1), C("shop ready"), {
    async intro() {
      fe.visible = !0, Se = 0, d || R.setPose(Ji(0, O())), R.enabled = !1, M.env.set("candy", !0, 9), en("dark");
      try {
        await P().midnight(c);
      } finally {
        R.enabled = !0, _ || w();
      }
    },
    skip() {
      var m;
      Se < 0 || (!((m = P()) === null || m === void 0) && m.playing ? me() : de = !0);
    },
    hold(m) {
      Se >= 0 && (m !== null && (Se = m), P().seek(m));
    },
    writing(m) {
      const Y = M.renderer.domElement.getBoundingClientRect(), oe = se();
      let p = 1 / 0, X = -1 / 0;
      for (const N of P().title(m)) {
        const ae = Y.top + (1 - h.copy(N).project(oe).y) / 2 * Y.height;
        p = Math.min(p, ae), X = Math.max(X, ae);
      }
      return Number.isFinite(p) ? {
        top: p,
        bottom: X
      } : null;
    },
    show(m) {
      Oe && Z(), ze(m, !on), on && !d && vr(0.12);
    },
    focus(m) {
      const Y = g.get(m);
      let oe = null, p = -1 / 0;
      for (const X of G) if (X.next === Y) {
        const N = D(X) - Math.abs(X.pos.y - 1.05) * 0.3 + X.room * 0.4;
        N > p && (p = N, oe = X);
      }
      for (const X of Q) !oe && X.next === Y && (oe = X);
      return oe ? (oe.p !== Y && (oe.p = oe.next, $.setGeometryIdAt(re[ee.indexOf(oe)], s[oe.p].geo), oe.s = 0.3, oe.want = 1, oe.wait = 0), ne(oe), !0) : !1;
    },
    home: Z,
    insets(m, Y = 0, oe = 0) {
      R.setInsets(m, Y, oe);
    },
    spot() {
      return Oe ? o(Oe.mid) : null;
    },
    has: (m) => g.has(m),
    stats: () => ({
      hooks: G.length,
      floor: Q.length,
      shown: Ne.length,
      hung: ee.filter((m) => m.p >= 0).length,
      products: new Set(ee.map((m) => m.p).filter((m) => m >= 0)).size,
      bodies: U,
      ...M.usage()
    }),
    dispose: u
  };
}
export {
  Gc as mountTree
};
