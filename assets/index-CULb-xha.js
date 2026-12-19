const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./core-CSf8FaVs.js","./core-BL3NQqEA.js","./event-BRvpqQoK.js","./mesh-tH6nAVJ8.js","./mesh-DwBmsLgE.js","./engine-protocol-DU2YWFpr.js","./engine-protocol-Cfi_4yh5.js"])))=>i.map(i=>d[i]);
import{$ as e,$t as t,A as n,At as r,B as i,Br as a,Bt as o,C as s,Cn as c,Cr as l,Ct as u,D as d,Dr as f,Dt as p,E as m,Et as h,F as g,Fr as _,Ft as v,G as y,Gr as b,H as x,Hr as S,Ht as C,I as w,Ir as T,It as E,J as D,Jr as O,Jt as k,K as A,Kr as ee,Kt as j,L as te,Lr as ne,Lt as M,M as N,Mr as P,Mt as re,N as ie,Nr as ae,Nt as oe,O as se,Ot as ce,P as le,Pr as ue,Pt as de,Q as fe,Qt as pe,R as me,Rr as he,Rt as F,S as ge,Sr as _e,St as ve,T as I,Tr as ye,Tt as be,U as xe,Ur as Se,Ut as Ce,V as we,Vr as Te,Vt as Ee,W as L,Wr as De,Wt as Oe,X as ke,Xr as Ae,Xt as je,Y as Me,Yr as Ne,Yt as Pe,Z as Fe,Zt as Ie,_n as Le,_r as Re,_t as ze,a as Be,an as Ve,ar as He,at as Ue,b as We,bn as Ge,br as Ke,bt as qe,cn as Je,ct as Ye,dn as Xe,dr as Ze,dt as Qe,en as $e,et,f as tt,fn as nt,fr as rt,gn as it,gr as at,gt as ot,hn as st,hr as ct,ht as lt,in as ut,ir as dt,it as ft,j as pt,jr as mt,jt as ht,k as gt,kt as _t,l as vt,ln as yt,lt as bt,mn as xt,mt as St,nn as Ct,nt as wt,on as Tt,ot as Et,pn as Dt,pr as Ot,pt as kt,q as At,qr as jt,qt as Mt,r as Nt,rn as Pt,rr as Ft,rt as It,sn as Lt,sr as Rt,st as zt,tn as Bt,tr as Vt,tt as Ht,un as Ut,ur as Wt,ut as Gt,vn as Kt,vr as qt,w as Jt,wn as Yt,wt as Xt,x as Zt,xr as Qt,xt as $t,y as en,yn as tn,yr as nn,yt as rn,z as an,zr as on,zt as sn}from"./mesh-DwBmsLgE.js";import{n as cn,r as ln}from"./engine-protocol-Cfi_4yh5.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function un({name:e=`Sample block`,kind:t=`sample`,scale:n=1,raw:r=null,hash:i,faces:a=[],selectedFace:o,chosen:s=[]}={}){return{name:e,kind:t,scale:n,raw:r,hash:i,faces:a,selectedFace:o,chosen:new Set(s.filter(e=>a[e])),chosenRanges(){return[...this.chosen].sort((e,t)=>e-t).map(e=>[a[e].first,a[e].last])},snapshot(i){let o={name:e,kind:t,scale:n};return a.length&&(o.faces=a,o.selectedFace=this.selectedFace,this.chosen.size&&(o.chosenFaces=[...this.chosen].sort((e,t)=>e-t))),{source:o,settings:i,positions:r}}}}function dn({openEdges:e,nonManifoldEdges:t,windingConflicts:n,degenerate:r}){return[[e,`open edges`],[t,`non-manifold edges`],[n,`winding conflicts`],[r,`degenerate faces`]].filter(([e])=>e).map(([e,t])=>`${e.toLocaleString()} ${t}`).join(`, `)}function fn(e,t,n,r){let i=({positions:e,indices:t,stats:n})=>({positions:e,indices:t,stats:{triangles:n.triangles,topology:n.topology,step:n.step}}),a=i(t),o=n===t?a:i(n),s=new Set([a.positions.buffer,a.indices.buffer,o.positions.buffer,o.indices.buffer]);return s.delete(e.positions.buffer),s.delete(e.indices.buffer),{data:{...r,preview:a,target:o},transfer:[...s]}}function pn(e){return[`positions`,`indices`,`normals`,`coarse`].reduce((t,n)=>t+(e?.[n]?.byteLength??0),0)}var mn=2e6;function hn(e,t=0){let n=e.max.map((t,n)=>t-e.min[n]),r=Math.max(t,Math.max(...n)/256,Math.cbrt(n.reduce((e,t)=>e*Math.max(t,1e-6),1)/mn)),i;for(;i=n.map(e=>Math.max(2,Math.ceil(e/r)+3)),!(i[0]*i[1]*i[2]<=mn);)r*=1.05;return{step:r,dims:i,points:i[0]*i[1]*i[2],origin:e.min.map(e=>e-r)}}function gn(e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r=0;r<e.length;r++){let i=e[r];t[r%3]=Math.min(t[r%3],i),n[r%3]=Math.max(n[r%3],i)}return{min:t,max:n}}function _n(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var yn={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},R={common:{diffuse:{value:new qe(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new qe(0xffffff)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},bn={basic:{uniforms:b([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.fog]),vertexShader:yn.meshbasic_vert,fragmentShader:yn.meshbasic_frag},lambert:{uniforms:b([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new qe(0)}}]),vertexShader:yn.meshlambert_vert,fragmentShader:yn.meshlambert_frag},phong:{uniforms:b([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:yn.meshphong_vert,fragmentShader:yn.meshphong_frag},standard:{uniforms:b([R.common,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.roughnessmap,R.metalnessmap,R.fog,R.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yn.meshphysical_vert,fragmentShader:yn.meshphysical_frag},toon:{uniforms:b([R.common,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.gradientmap,R.fog,R.lights,{emissive:{value:new qe(0)}}]),vertexShader:yn.meshtoon_vert,fragmentShader:yn.meshtoon_frag},matcap:{uniforms:b([R.common,R.bumpmap,R.normalmap,R.displacementmap,R.fog,{matcap:{value:null}}]),vertexShader:yn.meshmatcap_vert,fragmentShader:yn.meshmatcap_frag},points:{uniforms:b([R.points,R.fog]),vertexShader:yn.points_vert,fragmentShader:yn.points_frag},dashed:{uniforms:b([R.common,R.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yn.linedashed_vert,fragmentShader:yn.linedashed_frag},depth:{uniforms:b([R.common,R.displacementmap]),vertexShader:yn.depth_vert,fragmentShader:yn.depth_frag},normal:{uniforms:b([R.common,R.bumpmap,R.normalmap,R.displacementmap,{opacity:{value:1}}]),vertexShader:yn.meshnormal_vert,fragmentShader:yn.meshnormal_frag},sprite:{uniforms:b([R.sprite,R.fog]),vertexShader:yn.sprite_vert,fragmentShader:yn.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yn.background_vert,fragmentShader:yn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:yn.backgroundCube_vert,fragmentShader:yn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yn.cube_vert,fragmentShader:yn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yn.equirect_vert,fragmentShader:yn.equirect_frag},distanceRGBA:{uniforms:b([R.common,R.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yn.distanceRGBA_vert,fragmentShader:yn.distanceRGBA_frag},shadow:{uniforms:b([R.lights,R.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:yn.shadow_vert,fragmentShader:yn.shadow_frag}};bn.physical={uniforms:b([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:yn.meshphysical_vert,fragmentShader:yn.meshphysical_frag};var xn={r:0,b:0,g:0},Sn=new oe,Cn=new Ve;function wn(e,t,n,r,i,o,s){let c=new qe(0),l=o===!0?0:1,u,d,f=null,p=0,m=null;function h(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function g(t){let n=!1,i=h(t);i===null?v(c,l):i&&i.isColor&&(v(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,s):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(t,n){let r=h(n);r&&(r.isCubeTexture||r.mapping===306)?(d===void 0&&(d=new Tt(new lt(1,1,1),new Ot({name:`BackgroundCubeMaterial`,uniforms:a(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute(`normal`),d.geometry.deleteAttribute(`uv`),d.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Sn.copy(n.backgroundRotation),Sn.x*=-1,Sn.y*=-1,Sn.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Sn.y*=-1,Sn.z*=-1),d.material.uniforms.envMap.value=r,d.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Cn.makeRotationFromEuler(Sn)),d.material.toneMapped=$t.getTransfer(r.colorSpace)!==Ze,(f!==r||p!==r.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,f=r,p=r.version,m=e.toneMapping),d.layers.enableAll(),t.unshift(d,d.geometry,d.material,0,0,null)):r&&r.isTexture&&(u===void 0&&(u=new Tt(new Kt(2,2),new Ot({name:`BackgroundMaterial`,uniforms:a(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=r,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.toneMapped=$t.getTransfer(r.colorSpace)!==Ze,r.matrixAutoUpdate===!0&&r.updateMatrix(),u.material.uniforms.uvTransform.value.copy(r.matrix),(f!==r||p!==r.version||m!==e.toneMapping)&&(u.material.needsUpdate=!0,f=r,p=r.version,m=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null))}function v(t,n){t.getRGB(xn,De(e)),r.buffers.color.setClear(xn.r,xn.g,xn.b,n,s)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return c},setClearColor:function(e,t=1){c.set(e),l=t,v(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(e){l=e,v(c,l)},render:g,addToRenderList:_,dispose:y}}function Tn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function En(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function Dn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function On(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Le,s=new ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function kn(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new _(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var An=4,jn=[.125,.215,.35,.446,.526,.582],Mn=20,Nn=new st,Pn=new qe,Fn=null,In=0,Ln=0,Rn=!1,zn=(1+Math.sqrt(5))/2,Bn=1/zn,Vn=[new P(-zn,Bn,0),new P(zn,Bn,0),new P(-Bn,0,zn),new P(Bn,0,zn),new P(0,zn,-Bn),new P(0,zn,Bn),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Hn=new P,Un=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Hn}=i;Fn=this._renderer.getRenderTarget(),In=this._renderer.getActiveCubeFace(),Ln=this._renderer.getActiveMipmapLevel(),Rn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fn,In,Ln),this._renderer.xr.enabled=Rn,e.scissorTest=!1,Kn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fn=this._renderer.getRenderTarget(),In=this._renderer.getActiveCubeFace(),Ln=this._renderer.getActiveMipmapLevel(),Rn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:je,minFilter:je,generateMipmaps:!1,type:Ce,format:Yt,colorSpace:t,depthBuffer:!1},i=Gn(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gn(e,n,r);let{_lodMax:t}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wn(t)),this._blurMaterial=qn(t,e,n)}return i}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,Nn)}_sceneToCubeUV(e,t,n,r,i){let a=new it(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Pn),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new Lt({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new Tt(new lt,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(Pn),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Kn(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jn());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Kn(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Nn)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=Vn[(r-t-1)%Vn.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new Tt(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Mn;m>Mn&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mn}`);let h=[],g=0;for(let e=0;e<Mn;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Kn(t,3*v*(r>_-An?r-_+An:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Nn)}};function Wn(e){let t=[],n=[],r=[],i=e,a=e-An+1+jn.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-An?s=jn[o-e+An-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new ze;h.setAttribute(`position`,new ot(f,3)),h.setAttribute(`uv`,new ot(p,2)),h.setAttribute(`faceIndex`,new ot(m,1)),t.push(h),i>An&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function Gn(e,t,n){let r=new T(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Kn(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function qn(e,t,n){let r=new Float32Array(Mn),i=new P(0,1,0);return new Ot({name:`SphericalGaussianBlur`,defines:{n:Mn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Jn(){return new Ot({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Xn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yn(){return new Ot({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xn(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zn(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new Un(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new Un(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Qn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&jt(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function $n(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(on(n)?Qt:Ke)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function er(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function tr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function nr(e,t,n){let r=new WeakMap,i=new ae;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new h(g,p,m,u);_.type=F,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new mt(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function rr(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var ir=new nn,ar=new r(1,1),or=new h,sr=new be,cr=new u,lr=[],ur=[],dr=new Float32Array(16),fr=new Float32Array(9),pr=new Float32Array(4);function mr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=lr[i];if(a===void 0&&(a=new Float32Array(i),lr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function hr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function gr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _r(e,t){let n=ur[t];n===void 0&&(n=new Int32Array(t),ur[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function vr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function yr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hr(n,t))return;e.uniform2fv(this.addr,t),gr(n,t)}}function br(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(hr(n,t))return;e.uniform3fv(this.addr,t),gr(n,t)}}function xr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hr(n,t))return;e.uniform4fv(this.addr,t),gr(n,t)}}function Sr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),gr(n,t)}else{if(hr(n,r))return;pr.set(r),e.uniformMatrix2fv(this.addr,!1,pr),gr(n,r)}}function Cr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),gr(n,t)}else{if(hr(n,r))return;fr.set(r),e.uniformMatrix3fv(this.addr,!1,fr),gr(n,r)}}function wr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),gr(n,t)}else{if(hr(n,r))return;dr.set(r),e.uniformMatrix4fv(this.addr,!1,dr),gr(n,r)}}function Tr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hr(n,t))return;e.uniform2iv(this.addr,t),gr(n,t)}}function Dr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hr(n,t))return;e.uniform3iv(this.addr,t),gr(n,t)}}function Or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hr(n,t))return;e.uniform4iv(this.addr,t),gr(n,t)}}function kr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ar(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hr(n,t))return;e.uniform2uiv(this.addr,t),gr(n,t)}}function jr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hr(n,t))return;e.uniform3uiv(this.addr,t),gr(n,t)}}function Mr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hr(n,t))return;e.uniform4uiv(this.addr,t),gr(n,t)}}function Nr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(ar.compareFunction=515,a=ar):a=ir,n.setTexture2D(t||a,i)}function Pr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||sr,i)}function Fr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||cr,i)}function Ir(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||or,i)}function Lr(e){switch(e){case 5126:return vr;case 35664:return yr;case 35665:return br;case 35666:return xr;case 35674:return Sr;case 35675:return Cr;case 35676:return wr;case 5124:case 35670:return Tr;case 35667:case 35671:return Er;case 35668:case 35672:return Dr;case 35669:case 35673:return Or;case 5125:return kr;case 36294:return Ar;case 36295:return jr;case 36296:return Mr;case 35678:case 36198:case 36298:case 36306:case 35682:return Nr;case 35679:case 36299:case 36307:return Pr;case 35680:case 36300:case 36308:case 36293:return Fr;case 36289:case 36303:case 36311:case 36292:return Ir}}function Rr(e,t){e.uniform1fv(this.addr,t)}function zr(e,t){let n=mr(t,this.size,2);e.uniform2fv(this.addr,n)}function Br(e,t){let n=mr(t,this.size,3);e.uniform3fv(this.addr,n)}function Vr(e,t){let n=mr(t,this.size,4);e.uniform4fv(this.addr,n)}function Hr(e,t){let n=mr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ur(e,t){let n=mr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Wr(e,t){let n=mr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Gr(e,t){e.uniform1iv(this.addr,t)}function Kr(e,t){e.uniform2iv(this.addr,t)}function qr(e,t){e.uniform3iv(this.addr,t)}function Jr(e,t){e.uniform4iv(this.addr,t)}function Yr(e,t){e.uniform1uiv(this.addr,t)}function Xr(e,t){e.uniform2uiv(this.addr,t)}function Zr(e,t){e.uniform3uiv(this.addr,t)}function Qr(e,t){e.uniform4uiv(this.addr,t)}function $r(e,t,n){let r=this.cache,i=t.length,a=_r(n,i);hr(r,a)||(e.uniform1iv(this.addr,a),gr(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||ir,a[e])}function ei(e,t,n){let r=this.cache,i=t.length,a=_r(n,i);hr(r,a)||(e.uniform1iv(this.addr,a),gr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||sr,a[e])}function ti(e,t,n){let r=this.cache,i=t.length,a=_r(n,i);hr(r,a)||(e.uniform1iv(this.addr,a),gr(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||cr,a[e])}function ni(e,t,n){let r=this.cache,i=t.length,a=_r(n,i);hr(r,a)||(e.uniform1iv(this.addr,a),gr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||or,a[e])}function ri(e){switch(e){case 5126:return Rr;case 35664:return zr;case 35665:return Br;case 35666:return Vr;case 35674:return Hr;case 35675:return Ur;case 35676:return Wr;case 5124:case 35670:return Gr;case 35667:case 35671:return Kr;case 35668:case 35672:return qr;case 35669:case 35673:return Jr;case 5125:return Yr;case 36294:return Xr;case 36295:return Zr;case 36296:return Qr;case 35678:case 36198:case 36298:case 36306:case 35682:return $r;case 35679:case 36299:case 36307:return ei;case 35680:case 36300:case 36308:case 36293:return ti;case 36289:case 36303:case 36311:case 36292:return ni}}var ii=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lr(t.type)}},ai=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ri(t.type)}},oi=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},si=/(\w+)(\])?(\[|\.)?/g;function ci(e,t){e.seq.push(t),e.map[t.id]=t}function li(e,t,n){let r=e.name,i=r.length;for(si.lastIndex=0;;){let a=si.exec(r),o=si.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ci(n,l===void 0?new ii(s,e,t):new ai(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new oi(s),ci(n,e)),n=e}}}var ui=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);li(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function di(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fi=37297,pi=0;function mi(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var hi=new ut;function gi(e){$t._getMatrix(hi,$t.workingColorSpace,e);let t=`mat3( ${hi.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(e)){case $e:return[t,`LinearTransferOETF`];case Ze:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _i(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+mi(e.getShaderSource(t),r)}return i}function vi(e,t){let n=gi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function yi(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var bi=new P;function xi(){return $t.getLuminanceCoefficients(bi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${bi.x.toFixed(4)}, ${bi.y.toFixed(4)}, ${bi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Si(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ti).join(`
`)}function Ci(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function wi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ti(e){return e!==``}function Ei(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Di(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Oi=/^[ \t]*#include +<([\w\d./]+)>/gm;function ki(e){return e.replace(Oi,ji)}var Ai=new Map;function ji(e,t){let n=yn[t];if(n===void 0){let e=Ai.get(t);if(e!==void 0)n=yn[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return ki(n)}var Mi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ni(e){return e.replace(Mi,Pi)}function Pi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Fi(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function Ii(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Li(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function Ri(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function zi(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function Bi(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Vi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ii(n),l=Li(n),u=Ri(n),d=zi(n),f=Bi(n),p=Si(n),m=Ci(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ti).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ti).join(`
`),_.length>0&&(_+=`
`)):(g=[Fi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ti).join(`
`),_=[Fi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:yn.tonemapping_pars_fragment,n.toneMapping===0?``:yi(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,yn.colorspace_pars_fragment,vi(`linearToOutputTexel`,n.outputColorSpace),xi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ti).join(`
`)),o=ki(o),o=Ei(o,n),o=Di(o,n),s=ki(s),s=Ei(s,n),s=Di(s,n),o=Ni(o),s=Ni(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=di(i,i.VERTEX_SHADER,y),S=di(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=_i(i,x,`vertex`),n=_i(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new ui(i,h),T=wi(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,fi)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pi++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Hi=0,Ui=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wi(e),t.set(e,n)),n}},Wi=class{constructor(e){this.id=Hi++,this.code=e,this.usedTimes=0}};function Gi(e,n,r,i,a,o,s){let c=new j,l=new Ui,u=new Set,d=[],f=a.logarithmicDepthBuffer,p=a.vertexTextures,m=a.precision,h={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function g(e){return u.add(e),e===0?`uv`:`uv${e}`}function _(o,c,d,_,v){let y=_.fog,b=v.geometry,x=o.isMeshStandardMaterial?_.environment:null,S=(o.isMeshStandardMaterial?r:n).get(o.envMap||x),C=S&&S.mapping===306?S.image.height:null,w=h[o.type];o.precision!==null&&(m=a.getMaxPrecision(o.precision),m!==o.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,o.precision,`not supported, using`,m,`instead.`));let T=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,E=T===void 0?0:T.length,D=0;b.morphAttributes.position!==void 0&&(D=1),b.morphAttributes.normal!==void 0&&(D=2),b.morphAttributes.color!==void 0&&(D=3);let O,k,A,ee;if(w){let e=bn[w];O=e.vertexShader,k=e.fragmentShader}else O=o.vertexShader,k=o.fragmentShader,l.update(o),A=l.getVertexShaderID(o),ee=l.getFragmentShaderID(o);let j=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=v.isInstancedMesh===!0,M=v.isBatchedMesh===!0,N=!!o.map,P=!!o.matcap,re=!!S,ie=!!o.aoMap,ae=!!o.lightMap,oe=!!o.bumpMap,se=!!o.normalMap,ce=!!o.displacementMap,le=!!o.emissiveMap,ue=!!o.metalnessMap,de=!!o.roughnessMap,fe=o.anisotropy>0,pe=o.clearcoat>0,me=o.dispersion>0,he=o.iridescence>0,F=o.sheen>0,ge=o.transmission>0,_e=fe&&!!o.anisotropyMap,ve=pe&&!!o.clearcoatMap,I=pe&&!!o.clearcoatNormalMap,ye=pe&&!!o.clearcoatRoughnessMap,be=he&&!!o.iridescenceMap,xe=he&&!!o.iridescenceThicknessMap,Se=F&&!!o.sheenColorMap,Ce=F&&!!o.sheenRoughnessMap,we=!!o.specularMap,Te=!!o.specularColorMap,Ee=!!o.specularIntensityMap,L=ge&&!!o.transmissionMap,De=ge&&!!o.thicknessMap,Oe=!!o.gradientMap,ke=!!o.alphaMap,Ae=o.alphaTest>0,je=!!o.alphaHash,Me=!!o.extensions,Ne=0;o.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe={shaderID:w,shaderType:o.type,shaderName:o.name,vertexShader:O,fragmentShader:k,defines:o.defines,customVertexShaderID:A,customFragmentShaderID:ee,isRawShaderMaterial:o.isRawShaderMaterial===!0,glslVersion:o.glslVersion,precision:m,batching:M,batchingColor:M&&v._colorsTexture!==null,instancing:ne,instancingColor:ne&&v.instanceColor!==null,instancingMorph:ne&&v.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:t,alphaToCoverage:!!o.alphaToCoverage,map:N,matcap:P,envMap:re,envMapMode:re&&S.mapping,envMapCubeUVHeight:C,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:p&&ce,emissiveMap:le,normalMapObjectSpace:se&&o.normalMapType===1,normalMapTangentSpace:se&&o.normalMapType===0,metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:_e,clearcoat:pe,clearcoatMap:ve,clearcoatNormalMap:I,clearcoatRoughnessMap:ye,dispersion:me,iridescence:he,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:F,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:ge,transmissionMap:L,thicknessMap:De,gradientMap:Oe,opaque:o.transparent===!1&&o.blending===1&&o.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:je,combine:o.combine,mapUv:N&&g(o.map.channel),aoMapUv:ie&&g(o.aoMap.channel),lightMapUv:ae&&g(o.lightMap.channel),bumpMapUv:oe&&g(o.bumpMap.channel),normalMapUv:se&&g(o.normalMap.channel),displacementMapUv:ce&&g(o.displacementMap.channel),emissiveMapUv:le&&g(o.emissiveMap.channel),metalnessMapUv:ue&&g(o.metalnessMap.channel),roughnessMapUv:de&&g(o.roughnessMap.channel),anisotropyMapUv:_e&&g(o.anisotropyMap.channel),clearcoatMapUv:ve&&g(o.clearcoatMap.channel),clearcoatNormalMapUv:I&&g(o.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&g(o.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&g(o.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&g(o.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&g(o.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&g(o.sheenRoughnessMap.channel),specularMapUv:we&&g(o.specularMap.channel),specularColorMapUv:Te&&g(o.specularColorMap.channel),specularIntensityMapUv:Ee&&g(o.specularIntensityMap.channel),transmissionMapUv:L&&g(o.transmissionMap.channel),thicknessMapUv:De&&g(o.thicknessMap.channel),alphaMapUv:ke&&g(o.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(se||fe),vertexColors:o.vertexColors,vertexAlphas:o.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!b.attributes.uv&&(N||ke),fog:!!y,useFog:o.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:o.flatShading===!0&&o.wireframe===!1,sizeAttenuation:o.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:te,skinning:v.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:c.directional.length,numPointLights:c.point.length,numSpotLights:c.spot.length,numSpotLightMaps:c.spotLightMap.length,numRectAreaLights:c.rectArea.length,numHemiLights:c.hemi.length,numDirLightShadows:c.directionalShadowMap.length,numPointLightShadows:c.pointShadowMap.length,numSpotLightShadows:c.spotShadowMap.length,numSpotLightShadowsWithMaps:c.numSpotLightShadowsWithMaps,numLightProbes:c.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:o.dithering,shadowMapEnabled:e.shadowMap.enabled&&d.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:N&&o.map.isVideoTexture===!0&&$t.getTransfer(o.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&o.emissiveMap.isVideoTexture===!0&&$t.getTransfer(o.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:o.premultipliedAlpha,doubleSided:o.side===2,flipSided:o.side===1,useDepthPacking:o.depthPacking>=0,depthPacking:o.depthPacking||0,index0AttributeName:o.index0AttributeName,extensionClipCullDistance:Me&&o.extensions.clipCullDistance===!0&&i.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&o.extensions.multiDraw===!0||M)&&i.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:i.has(`KHR_parallel_shader_compile`),customProgramCacheKey:o.customProgramCacheKey()};return Pe.vertexUv1s=u.has(1),Pe.vertexUv2s=u.has(2),Pe.vertexUv3s=u.has(3),u.clear(),Pe}function v(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(y(n,t),b(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function y(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function b(e,t){c.disableAll(),t.supportsVertexTextures&&c.enable(0),t.instancing&&c.enable(1),t.instancingColor&&c.enable(2),t.instancingMorph&&c.enable(3),t.matcap&&c.enable(4),t.envMap&&c.enable(5),t.normalMapObjectSpace&&c.enable(6),t.normalMapTangentSpace&&c.enable(7),t.clearcoat&&c.enable(8),t.iridescence&&c.enable(9),t.alphaTest&&c.enable(10),t.vertexColors&&c.enable(11),t.vertexAlphas&&c.enable(12),t.vertexUv1s&&c.enable(13),t.vertexUv2s&&c.enable(14),t.vertexUv3s&&c.enable(15),t.vertexTangents&&c.enable(16),t.anisotropy&&c.enable(17),t.alphaHash&&c.enable(18),t.batching&&c.enable(19),t.dispersion&&c.enable(20),t.batchingColor&&c.enable(21),t.gradientMap&&c.enable(22),e.push(c.mask),c.disableAll(),t.fog&&c.enable(0),t.useFog&&c.enable(1),t.flatShading&&c.enable(2),t.logarithmicDepthBuffer&&c.enable(3),t.reversedDepthBuffer&&c.enable(4),t.skinning&&c.enable(5),t.morphTargets&&c.enable(6),t.morphNormals&&c.enable(7),t.morphColors&&c.enable(8),t.premultipliedAlpha&&c.enable(9),t.shadowMapEnabled&&c.enable(10),t.doubleSided&&c.enable(11),t.flipSided&&c.enable(12),t.useDepthPacking&&c.enable(13),t.dithering&&c.enable(14),t.transmission&&c.enable(15),t.sheen&&c.enable(16),t.opaque&&c.enable(17),t.pointsUvs&&c.enable(18),t.decodeVideoTexture&&c.enable(19),t.decodeVideoTextureEmissive&&c.enable(20),t.alphaToCoverage&&c.enable(21),e.push(c.mask)}function x(e){let t=h[e.type],n;if(t){let e=bn[t];n=_e.clone(e.uniforms)}else n=e.uniforms;return n}function S(t,n){let r;for(let e=0,t=d.length;e<t;e++){let t=d[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Vi(e,n,t,o),d.push(r)),r}function C(e){if(--e.usedTimes===0){let t=d.indexOf(e);d[t]=d[d.length-1],d.pop(),e.destroy()}}function w(e){l.remove(e)}function T(){l.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:C,releaseShaderCache:w,programs:d,dispose:T}}function Ki(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function qi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ji(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Yi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||qi),r.length>1&&r.sort(t||Ji),i.length>1&&i.sort(t||Ji)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function Xi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Yi,e.set(t,[i])):n>=r.length?(i=new Yi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Zi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new P,color:new qe};break;case`SpotLight`:n={position:new P,direction:new P,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new P,color:new qe,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new P,skyColor:new qe,groundColor:new qe};break;case`RectAreaLight`:n={color:new qe,position:new P,halfWidth:new P,halfHeight:new P}}return e[t.id]=n,n}}}function Qi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var $i=0;function ea(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ta(e){let t=new Zi,n=Qi(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new P);let i=new P,a=new Ve,o=new Ve;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(ea);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=R.LTC_FLOAT_1,r.rectAreaLTC2=R.LTC_FLOAT_2):(r.rectAreaLTC1=R.LTC_HALF_1,r.rectAreaLTC2=R.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=$i++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function na(e){let t=new ta(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function ra(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new na(e),t.set(n,[a])):r>=i.length?(a=new na(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ia=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aa=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function oa(e,t,n){let r=new sn,i=new mt,a=new mt,o=new ae,s=new Je({depthPacking:c}),l=new yt,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:ia,fragmentShader:aa}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new ze;h.setAttribute(`position`,new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Tt(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==3&&this.type===3,m=v===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let h=u.getFrameExtents();if(i.multiply(h),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,u.mapSize.y=a.y)),u.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:nt,magFilter:nt};u.map!==null&&u.map.dispose(),u.map=new T(i.x,i.y,e),u.map.texture.name=l.name+`.shadowMap`,u.camera.updateProjectionMatrix()}e.setRenderTarget(u.map),e.clear();let g=u.getViewportCount();for(let e=0;e<g;e++){let t=u.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),u.updateMatrices(l,e),r=u.getFrustum(),x(n,s,u.camera,l,this.type)}u.isPointLightShadow!==!0&&this.type===3&&y(u,s),u.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,u)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new T(i.x,i.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var sa={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function ca(e,t){function n(){let t=!1,n=new ae,r=null,i=new ae(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=sa[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new qe(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),j=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),j=te>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ae().fromArray(P),oe=new ae().fromArray(re);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),le(e.CULL_FACE),F(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return m!==t&&(e.useProgram(t),m=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function F(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(ue(e.BLEND),h=!1);else if(h===!1&&(le(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(me[n],me[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function ge(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?F(0):F(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function ve(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function I(t){t!==O&&(j&&e.lineWidth(t),O=t)}function ye(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(e.polygonOffset(n,r),k=n,A=r)):ue(e.POLYGON_OFFSET_FILL)}function be(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+ee-1),M!==t&&(e.activeTexture(t),M=t)}function Se(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+ee-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Ce(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function L(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ne(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ie(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},M=null,N={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new qe(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ie.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:F,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:I,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:je,texImage3D:Me,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Ee,texSubImage3D:L,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Ne,viewport:Pe,reset:Le}}function la(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):S(`canvas`)}function h(e,t,n){let r=1,i=F(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?$e:$t.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),T(t),t.isVideoTexture&&u.delete(t)}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),D(t)}function T(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&E(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function E(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function D(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let O=0;function k(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function A(t,i){let a=r.get(t);if(t.isVideoTexture&&me(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{re(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let ee={[Rt]:e.REPEAT,[rn]:e.CLAMP_TO_EDGE,[Xe]:e.MIRRORED_REPEAT},j={[nt]:e.NEAREST,[xt]:e.NEAREST_MIPMAP_NEAREST,[Dt]:e.NEAREST_MIPMAP_LINEAR,[je]:e.LINEAR,[pe]:e.LINEAR_MIPMAP_NEAREST,[Ie]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ee[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ee[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ee[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,j[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,j[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function M(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=k(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&E(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function N(e,t,n){return Math.floor(Math.floor(e/n)/t)}function P(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=N(n.start,r.width,4),c=N(t.start,r.width,4);n.start<=i+1&&a===c&&N(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function re(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=M(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=$t.getPrimaries($t.workingColorSpace),r=o.colorSpace===``?null:$t.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=he(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);ne(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===_t,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&P(o,p,m,v)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=Se(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=Se(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=F(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=F(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ie(t,o,s){if(o.image.length!==6)return;let c=M(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=$t.getPrimaries($t.workingColorSpace),r=o.colorSpace===``?null:$t.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v);ne(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=F(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ae(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=de(n);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=de(n);r&&fe(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),A(i.depthTexture,0);let o=a.__webglTexture,c=de(i);if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?se(i.__webglFramebuffer[0],t):se(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let le=[],ue=[];function de(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&($t.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function F(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=O;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),O+=1,e},this.resetTextureUnits=function(){O=0},this.setTexture2D=A,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ie(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ae(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ae(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ae(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ne(c,a),ae(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),g(a)&&_(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ne(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ae(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ae(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(le.length=0,ue.length=0,le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(le.push(l),ue.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ue)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=fe}function ua(e,t){function n(n,r=``){let i,a=$t.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var da=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fa=`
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

}`,pa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new v(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ot({vertexShader:da,fragmentShader:fa,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ma=class extends de{constructor(e,t){super();let n=this,i=null,a=1,o=null,s=`local-floor`,c=1,u=null,d=null,p=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,y=new pa,b={},x=t.getContextAttributes(),S=null,C=null,w=[],E=[],D=new mt,O=null,k=new it;k.viewport=new ae;let A=new it;A.viewport=new ae;let ee=[k,A],j=new kt,te=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new ne,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new ne,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new ne,w[e]=t),t.getHandSpace()};function N(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){i.removeEventListener(`select`,N),i.removeEventListener(`selectstart`,N),i.removeEventListener(`selectend`,N),i.removeEventListener(`squeeze`,N),i.removeEventListener(`squeezestart`,N),i.removeEventListener(`squeezeend`,N),i.removeEventListener(`end`,re),i.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<w.length;e++){let t=E[e];t!==null&&(E[e]=null,w[e].disconnect(t))}te=null,M=null,y.reset();for(let e in b)delete b[e];e.setRenderTarget(S),h=null,m=null,p=null,i=null,C=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(d){if(i=d,i!==null){if(S=e.getRenderTarget(),i.addEventListener(`select`,N),i.addEventListener(`selectstart`,N),i.addEventListener(`selectend`,N),i.addEventListener(`squeeze`,N),i.addEventListener(`squeezestart`,N),i.addEventListener(`squeezeend`,N),i.addEventListener(`end`,re),i.addEventListener(`inputsourceschange`,ie),x.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,o=null,s=null;x.depth&&(s=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=x.stencil?_t:ce,o=x.stencil?ye:f);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:a};p=this.getBinding(),m=p.createProjectionLayer(c),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new T(m.textureWidth,m.textureHeight,{format:Yt,type:l,depthTexture:new r(m.textureWidth,m.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new T(h.framebufferWidth,h.framebufferHeight,{format:Yt,type:l,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await i.requestReferenceSpace(s),me.setContext(i),me.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}let oe=new P,se=new P;function le(e,t,n){oe.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=oe.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ue(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),j.near=A.near=k.near=t,j.far=A.far=k.far=n,(te!==j.near||M!==j.far)&&(i.updateRenderState({depthNear:j.near,depthFar:j.far}),te=j.near,M=j.far),j.layers.mask=e.layers.mask|6,k.layers.mask=j.layers.mask&3,A.layers.mask=j.layers.mask&5;let r=e.parent,a=j.cameras;ue(j,r);for(let e=0;e<a.length;e++)ue(a[e],r);a.length===2?le(j,k,A):j.projectionMatrix.copy(k.projectionMatrix),de(e,j,r)};function de(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ge*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(m!==null||h!==null)return c},this.setFoveation=function(e){c=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(j)},this.getCameraTexture=function(e){return b[e]};let fe=null;function pe(t,r){if(d=r.getViewerPose(u||o),g=r,d!==null){let t=d.views;h!==null&&(e.setRenderTargetFramebuffer(C,h.framebuffer),e.setRenderTarget(C));let r=!1;t.length!==j.cameras.length&&(j.cameras.length=0,r=!0);for(let n=0;n<t.length;n++){let i=t[n],a=null;if(h!==null)a=h.getViewport(i);else{let t=p.getViewSubImage(m,i);a=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let o=ee[n];o===void 0&&(o=new it,o.layers.enable(n),o.viewport=new ae,ee[n]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),r===!0&&j.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){p=n.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&y.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),p=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=b[n];e||(e=new v,b[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=E[e],n=w[e];t!==null&&n!==void 0&&n.update(t,r,u||o)}fe&&fe(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),g=null}let me=new _n;me.setAnimationLoop(pe),this.setAnimationLoop=function(e){fe=e},this.dispose=function(){}}},ha=new oe,ga=new Ve;function _a(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,De(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,ha.copy(o),ha.x*=-1,ha.y*=-1,ha.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(ha.y*=-1,ha.z*=-1),e.envMapRotation.value.setFromMatrix4(ga.makeRotationFromEuler(ha)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function va(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var ya=class{constructor(e={}){let{canvas:n=Te(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=r.getContextAttributes().alpha}else m=o;let h=new Uint32Array(4),g=new Int32Array(4),_=null,v=null,y=[],b=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,S=!1;this._outputColorSpace=Wt;let C=0,w=0,E=null,D=-1,O=null,k=new ae,A=new ae,j=null,te=new qe(0),ne=0,M=n.width,N=n.height,re=1,ie=null,oe=null,se=new ae(0,0,M,N),ce=new ae(0,0,M,N),le=!1,de=new sn,fe=!1,pe=!1,me=new Ve,he=new P,F=new ae,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return E===null?re:1}let I=r;function ye(e,t){return n.getContext(e,t)}try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r180`),n.addEventListener(`webglcontextlost`,Xe,!1),n.addEventListener(`webglcontextrestored`,Ze,!1),n.addEventListener(`webglcontextcreationerror`,Qe,!1),I===null){let t=`webgl2`;if(I=ye(t,e),I===null)throw ye(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let be,xe,Se,we,Ee,L,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Le,Re,ze,Be,He,Ue,We,Ge,Ke;function Je(){be=new Qn(I),be.init(),We=new ua(I,be),xe=new Dn(I,be,e,We),Se=new ca(I,be),xe.reversedDepthBuffer&&p&&Se.buffers.depth.setReversed(!0),we=new tr(I),Ee=new Ki,L=new la(I,be,Se,Ee,xe,We,we),De=new kn(x),Oe=new Zn(x),ke=new vn(I),Ge=new Tn(I,ke),Ae=new $n(I,ke,we,Ge),je=new rr(I,Ae,ke,we),Be=new nr(I,xe,L),Le=new On(Ee),Me=new Gi(x,De,Oe,be,xe,Ge,Le),Ne=new _a(x,Ee),Pe=new Xi,Fe=new ra(be),ze=new wn(x,De,Oe,Se,je,m,c),Re=new oa(x,je,xe),Ke=new va(I,we,xe,Se),He=new En(I,be,we),Ue=new er(I,be,we),we.programs=Me.programs,x.capabilities=xe,x.extensions=be,x.properties=Ee,x.renderLists=Pe,x.shadowMap=Re,x.state=Se,x.info=we}Je();let Ye=new ma(x,I);this.xr=Ye,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(e){e!==void 0&&(re=e,this.setSize(M,N,!1))},this.getSize=function(e){return e.set(M,N)},this.setSize=function(e,t,r=!0){Ye.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(M=e,N=t,n.width=Math.floor(e*re),n.height=Math.floor(t*re),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(M*re,N*re).floor()},this.setDrawingBufferSize=function(e,t,r){M=e,N=t,re=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.getCurrentViewport=function(e){return e.copy(k)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),Se.viewport(k.copy(se).multiplyScalar(re).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),Se.scissor(A.copy(ce).multiplyScalar(re).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){Se.setScissorTest(le=e)},this.setOpaqueSort=function(e){ie=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=ze.getClearColor(),r=ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,I.clearBufferuiv(I.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,I.clearBufferiv(I.COLOR,0,g))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener(`webglcontextlost`,Xe,!1),n.removeEventListener(`webglcontextrestored`,Ze,!1),n.removeEventListener(`webglcontextcreationerror`,Qe,!1),ze.dispose(),Pe.dispose(),Fe.dispose(),Ee.dispose(),De.dispose(),Oe.dispose(),je.dispose(),Ge.dispose(),Ke.dispose(),Me.dispose(),Ye.dispose(),Ye.removeEventListener(`sessionstart`,at),Ye.removeEventListener(`sessionend`,ot),st.stop()};function Xe(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),S=!0}function Ze(){console.log(`THREE.WebGLRenderer: Context Restored.`),S=!1;let e=we.autoReset,t=Re.enabled,n=Re.autoUpdate,r=Re.needsUpdate,i=Re.type;Je(),we.autoReset=e,Re.enabled=t,Re.autoUpdate=n,Re.needsUpdate=r,Re.type=i}function Qe(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function $e(e){let t=e.target;t.removeEventListener(`dispose`,$e),et(t)}function et(e){tt(e),Ee.remove(e)}function tt(e){let t=Ee.get(e).programs;t!==void 0&&(t.forEach(function(e){Me.releaseProgram(e)}),e.isShaderMaterial&&Me.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=gt(e,t,n,r,i);Se.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ae.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ge.setup(i,r,s,n,c);let h,g=He;if(c!==null&&(h=ke.get(c),g=Ue,g.setIndex(h)),i.isMesh)r.wireframe===!0?(Se.setLineWidth(r.wireframeLinewidth*ve()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),Se.setLineWidth(e*ve()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)jt(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ke.get(c).bytesPerElement:1,o=Ee.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function nt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,pt(e,t,n),e.side=0,e.needsUpdate=!0,pt(e,t,n),e.side=2):pt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),v=Fe.get(n),v.init(t),b.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];nt(a,n,e),r.add(a)}else nt(t,n,e),r.add(t)}}),v=b.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){Ee.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let rt=null;function it(e){rt&&rt(e)}function at(){st.stop()}function ot(){st.start()}let st=new _n;st.setAnimationLoop(it),typeof self<`u`&&st.setContext(self),this.setAnimationLoop=function(e){rt=e,Ye.setAnimationLoop(e),e===null?st.stop():st.start()},Ye.addEventListener(`sessionstart`,at),Ye.addEventListener(`sessionend`,ot),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(S===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(t),t=Ye.getCamera()),e.isScene===!0&&e.onBeforeRender(x,e,t,E),v=Fe.get(e,b.length),v.init(t),b.push(v),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),de.setFromProjectionMatrix(me,ue,t.reversedDepth),pe=this.localClippingEnabled,fe=Le.init(this.clippingPlanes,pe),_=Pe.get(e,y.length),_.init(),y.push(_),Ye.enabled===!0&&Ye.isPresenting===!0){let e=x.xr.getDepthSensingMesh();e!==null&&ct(e,t,-1/0,x.sortObjects)}ct(e,t,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(ie,oe),_e=Ye.enabled===!1||Ye.isPresenting===!1||Ye.hasDepthSensing()===!1,_e&&ze.addToRenderList(_,e),this.info.render.frame++,fe===!0&&Le.beginShadows();let n=v.state.shadowsArray;Re.render(n,e,t),fe===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=_.opaque,i=_.transmissive;if(v.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)ut(r,i,e,n[t]);_e&&ze.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];lt(_,e,r,r.viewport)}}else i.length>0&&ut(r,i,e,t),_e&&ze.render(e),lt(_,e,t);E!==null&&w===0&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(x,e,t),Ge.resetDefaultState(),D=-1,O=null,b.pop(),b.length>0?(v=b[b.length-1],fe===!0&&Le.setGlobalState(x.clippingPlanes,v.state.camera)):v=null,y.pop(),_=y.length>0?y[y.length-1]:null};function ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||de.intersectsSprite(e)){r&&F.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let t=je.update(e),i=e.material;i.visible&&_.push(e,t,i,n,F.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||de.intersectsObject(e))){let t=je.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),F.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),F.copy(e.boundingSphere.center)),F.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,F.z,o)}}else i.visible&&_.push(e,t,i,n,F.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ct(i[e],t,n,r)}function lt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;v.setupLightsView(n),fe===!0&&Le.setGlobalState(x.clippingPlanes,n),r&&Se.viewport(k.copy(r)),i.length>0&&dt(i,t,n),a.length>0&&dt(a,t,n),o.length>0&&dt(o,t,n),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ut(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[r.id]===void 0&&(v.state.transmissionRenderTarget[r.id]=new T(1,1,{generateMipmaps:!0,type:be.has(`EXT_color_buffer_half_float`)||be.has(`EXT_color_buffer_float`)?Ce:l,minFilter:Ie,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let i=v.state.transmissionRenderTarget[r.id],o=r.viewport||k;i.setSize(o.z*x.transmissionResolutionScale,o.w*x.transmissionResolutionScale);let s=x.getRenderTarget(),c=x.getActiveCubeFace(),u=x.getActiveMipmapLevel();x.setRenderTarget(i),x.getClearColor(te),ne=x.getClearAlpha(),ne<1&&x.setClearColor(0xffffff,.5),x.clear(),_e&&ze.render(n);let d=x.toneMapping;x.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),v.setupLightsView(r),fe===!0&&Le.setGlobalState(x.clippingPlanes,r),dt(e,n,r),L.updateMultisampleRenderTarget(i),L.updateRenderTargetMipmap(i),be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,ft(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(i),L.updateRenderTargetMipmap(i))}x.setRenderTarget(s,c,u),x.setClearColor(te,ne),f!==void 0&&(r.viewport=f),x.toneMapping=d}function dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ft(o,t,n,s,l,c)}}function ft(e,t,n,r,i,a){e.onBeforeRender(x,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(x,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=2):x.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(x,t,n,r,i,a)}function pt(e,t,n){t.isScene!==!0&&(t=ge);let r=Ee.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=Me.getParameters(e,i.state,a,t,n),c=Me.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?Oe:De).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,$e),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ht(e,s),u}else s.uniforms=Me.getUniforms(e),e.onBeforeCompile(s,x),u=Me.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Le.uniform),ht(e,s),r.needsLights=vt(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ui.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ht(e,t){let n=Ee.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function gt(e,n,r,i,a){n.isScene!==!0&&(n=ge),L.resetTextureUnits();let o=n.fog,s=i.isMeshStandardMaterial?n.environment:null,c=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:t,l=(i.isMeshStandardMaterial?Oe:De).get(i.envMap||s),u=i.vertexColors===!0&&!!r.attributes.color&&r.attributes.color.itemSize===4,d=!!r.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),f=!!r.morphAttributes.position,p=!!r.morphAttributes.normal,m=!!r.morphAttributes.color,h=0;i.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(h=x.toneMapping);let g=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,_=g===void 0?0:g.length,y=Ee.get(i),b=v.state.lights;if(fe===!0&&(pe===!0||e!==O)){let t=e===O&&i.id===D;Le.setState(i,e,t)}let S=!1;i.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version?S=!0:y.outputColorSpace===c?a.isBatchedMesh&&y.batching===!1||!a.isBatchedMesh&&y.batching===!0||a.isBatchedMesh&&y.batchingColor===!0&&a.colorTexture===null||a.isBatchedMesh&&y.batchingColor===!1&&a.colorTexture!==null||a.isInstancedMesh&&y.instancing===!1||!a.isInstancedMesh&&y.instancing===!0||a.isSkinnedMesh&&y.skinning===!1||!a.isSkinnedMesh&&y.skinning===!0||a.isInstancedMesh&&y.instancingColor===!0&&a.instanceColor===null||a.isInstancedMesh&&y.instancingColor===!1&&a.instanceColor!==null||a.isInstancedMesh&&y.instancingMorph===!0&&a.morphTexture===null||a.isInstancedMesh&&y.instancingMorph===!1&&a.morphTexture!==null?S=!0:y.envMap===l?i.fog===!0&&y.fog!==o||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Le.numPlanes||y.numIntersection!==Le.numIntersection)?S=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===m&&y.toneMapping===h?y.morphTargetsCount!==_&&(S=!0):S=!0:S=!0:S=!0:(S=!0,y.__version=i.version);let C=y.currentProgram;S===!0&&(C=pt(i,n,a));let w=!1,T=!1,k=!1,A=C.getUniforms(),ee=y.uniforms;if(Se.useProgram(C.program)&&(w=!0,T=!0,k=!0),i.id!==D&&(D=i.id,T=!0),w||O!==e){Se.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,he.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),O!==e&&(O=e,T=!0,k=!0)}if(a.isSkinnedMesh){A.setOptional(I,a,`bindMatrix`),A.setOptional(I,a,`bindMatrixInverse`);let e=a.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,L))}a.isBatchedMesh&&(A.setOptional(I,a,`batchingTexture`),A.setValue(I,`batchingTexture`,a._matricesTexture,L),A.setOptional(I,a,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,a._indirectTexture,L),A.setOptional(I,a,`batchingColorTexture`),a._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,a._colorsTexture,L));let j=r.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Be.update(a,r,C),(T||y.receiveShadow!==a.receiveShadow)&&(y.receiveShadow=a.receiveShadow,A.setValue(I,`receiveShadow`,a.receiveShadow)),i.isMeshGouraudMaterial&&i.envMap!==null&&(ee.envMap.value=l,ee.flipEnvMap.value=l.isCubeTexture&&l.isRenderTargetTexture===!1?-1:1),i.isMeshStandardMaterial&&i.envMap===null&&n.environment!==null&&(ee.envMapIntensity.value=n.environmentIntensity),T&&(A.setValue(I,`toneMappingExposure`,x.toneMappingExposure),y.needsLights&&_t(ee,k),o&&i.fog===!0&&Ne.refreshFogUniforms(ee,o),Ne.refreshMaterialUniforms(ee,i,re,N,v.state.transmissionRenderTarget[e.id]),ui.upload(I,mt(y),ee,L)),i.isShaderMaterial&&i.uniformsNeedUpdate===!0&&(ui.upload(I,mt(y),ee,L),i.uniformsNeedUpdate=!1),i.isSpriteMaterial&&A.setValue(I,`center`,a.center),A.setValue(I,`modelViewMatrix`,a.modelViewMatrix),A.setValue(I,`normalMatrix`,a.normalMatrix),A.setValue(I,`modelMatrix`,a.matrixWorld),i.isShaderMaterial||i.isRawShaderMaterial){let e=i.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ke.update(n,C),Ke.bind(n,C)}}return C}function _t(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function vt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=Ee.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ee.get(e.texture).__webglTexture=t,Ee.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ee.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let yt=I.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,C=t,w=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=Ee.get(e);if(s.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(I.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(s.__hasExternalTextures)L.rebindTextures(e,Ee.get(e.texture).__webglTexture,Ee.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&Ee.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=Ee.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&L.useMultisampledRTT(e)===!1?Ee.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,k.copy(e.viewport),A.copy(e.scissor),j=e.scissorTest}else k.copy(se).multiplyScalar(re).floor(),A.copy(ce).multiplyScalar(re).floor(),j=le;if(n!==0&&(i=yt),Se.bindFramebuffer(I.FRAMEBUFFER,i)&&r&&Se.drawBuffers(e,i),Se.viewport(k),Se.scissor(A),Se.setScissorTest(j),a){let r=Ee.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ee.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ee.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ee.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){Se.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!xe.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!xe.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s),I.readPixels(t,n,r,i,We.convert(c),We.convert(l),a))}finally{let e=E===null?null:Ee.get(E).__webglFramebuffer;Se.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ee.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){Se.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!xe.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!xe.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,d),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s),I.readPixels(t,n,r,i,We.convert(l),We.convert(u),0);let f=E===null?null:Ee.get(E).__webglFramebuffer;Se.bindFramebuffer(I.FRAMEBUFFER,f);let p=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ee(I,p,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,d),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.deleteBuffer(d),I.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),Se.unbindTexture()};let bt=I.createFramebuffer(),xt=I.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(jt(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=We.convert(t.format),_=We.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(I.UNPACK_ROW_LENGTH),b=I.getParameter(I.UNPACK_IMAGE_HEIGHT),x=I.getParameter(I.UNPACK_SKIP_PIXELS),S=I.getParameter(I.UNPACK_SKIP_ROWS),C=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,l),I.pixelStorei(I.UNPACK_SKIP_ROWS,u),I.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ee.get(e),r=Ee.get(t),h=Ee.get(n.__renderTarget),g=Ee.get(r.__renderTarget);Se.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,o,s,f,p,o,s,I.DEPTH_BUFFER_BIT,I.NEAREST);Se.bindFramebuffer(I.READ_FRAMEBUFFER,null),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ee.has(e)){let n=Ee.get(e),r=Ee.get(t);Se.bindFramebuffer(I.READ_FRAMEBUFFER,bt),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,xt);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,o,s,f,p,o,s,I.COLOR_BUFFER_BIT,I.NEAREST);Se.bindFramebuffer(I.READ_FRAMEBUFFER,null),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(I.UNPACK_ROW_LENGTH,y),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(I.UNPACK_SKIP_PIXELS,x),I.pixelStorei(I.UNPACK_SKIP_ROWS,S),I.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&I.generateMipmap(v),Se.unbindTexture()},this.initRenderTarget=function(e){Ee.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),Se.unbindTexture()},this.resetState=function(){C=0,w=0,E=null,Se.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ue}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(e),t.unpackColorSpace=$t._getUnpackColorSpace()}};function ba(e,t,{transfer:n=[],onProgress:r,read:i=e=>e,retain:a=!1}={}){let o;return{promise:new Promise((s,c)=>{let l=(t,n)=>{e.onmessage=e.onerror=e.onmessageerror=null,a&&t!==c||e.terminate(),t(n)};o=()=>l(c,new DOMException(`Operation cancelled.`,`AbortError`)),e.onmessage=({data:e})=>{try{if(e.type===`progress`){r?.(e);return}l(s,i(e))}catch(e){l(c,e)}},e.onerror=e=>l(c,Error(e.message||`Geometry worker failed.`)),e.onmessageerror=()=>l(c,Error(`Could not read the geometry worker result.`));try{e.postMessage(t,n)}catch(e){l(c,e)}}),cancel:o}}var xa=[`pattern`,`surfaceRefinement`,`surfaceMaxEdge`,`surfaceOmitFlat`,`surfaceSeamAngle`,`surfaceMergeRuns`,`surfaceCoarsen`,`surfaceImproveTriangles`,`surfaceCollapseLength`,`surfaceCollapseCreaseAngle`,`surfaceTargetEdge`],Sa=new Set([...xa,`thickness`,`thicknessEnd`,`gradient`,`shell`,`shellCoverage`,`regions`,`cell`,`cellEnd`,`anchor`,`rotationZ`,`phase`,`quality`,`sampleSpacing`,`mesher`,`meshTolerance`,`meshMinFeature`,`voidProbeDiameter`,`removeLoosePieces`,`sharpEdges`]);function Ca(e){let{diameter:t,endDiameter:n,joints:r,quality:i,sampleSpacing:a,...o}=e;return JSON.stringify(o)}function wa(e,t){if(t){let{diameter:t,endDiameter:n,...r}=e;return t!==n||e.joints||e.diameterOverride?void 0:{key:JSON.stringify(r),radius:t/2}}if(!(!Qe(e.pattern)||e.shell||e.regions?.length||e.gradient!==`none`||Object.keys(e).some(e=>!Sa.has(e))||!Number.isFinite(e.thickness)||e.thickness<=0))return{key:JSON.stringify(e,xa),radius:e.thickness/2}}function Ta(e,t=()=>new Worker(new URL(new URL(`geometry.worker-GUBE6yRF.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),n=()=>null){let r=new Map,i,a,o,s,c,l;function u(){r.clear(),o?o.cancel():i?.terminate(),o=i=a=s=c=l=void 0}function d(e){if(r.get(`preview-field`)?.data.graph&&r.delete(`preview-field`),r.get(`preview-graph`)&&r.get(`preview-graph`).data.key!==e?.geometry&&r.delete(`preview-graph`),!o?.graph||e?.geometry&&o.geometry===e.geometry)return;let t=o.distances;e&&t&&t.key===e.key&&e.radius<=2*t.radius||(o.cancel(),o=i=a=void 0,h())}function f(e,t){return s?.part===e&&s.reach>=t?s.grid:void 0}function p(e,t){if(l?.part===e&&l.key===t)return l.graph}function m(e,t){if(t&&c?.part===e&&c.key===t.key&&t.radius<=c.maxRadius)return c.grid}async function h(){if(o||!r.size)return;let{data:u,done:d}=r.values().next().value,{type:g,part:_,reach:v}=u;r.delete(g);let y=g===`preview-part-distance`,b=g===`preview-graph`,x=y?f(_,v):b?p(_,u.key):m(_,u.distances);if(x)return d(x),h();let S;try{let e=g===`preview-field`&&!u.graph&&!u.distances?hn(gn(_),u.finest):null,r=e&&n(u.settings,_,e);if(r){S=o=r,S.rust=!0;let t=await S.promise;if(o!==S)return;if(t.status!==`built`)throw Error(t.message.replace(/^The native engine/,`The Rust engine`));d({values:t.positions,plan:e});return}i??=t();let f={...u,part:void 0,positions:a===_?void 0:_};a=_,S=o=ba(i,f,{retain:!0,read(e){if(e.type===`error`)throw Error(e.message);return e}}),S.graph=u.graph||b,S.distances=u.distances,S.geometry=b?u.key:void 0;let p=await S.promise;if(o!==S)return;if(b){l={part:_,key:u.key,graph:p.graph},d(p.graph);return}let{values:m,plan:h}=p,x={values:m,plan:h};u.distances&&(x.distances=!0,c={part:_,key:u.distances.key,maxRadius:2*u.distances.radius,grid:x}),y&&(s={part:_,reach:v,grid:x}),d(x)}catch(t){if(o!==S)return;if(S?.rust){e(t);return}i?.terminate(),i=a=void 0,e(t)}finally{o===S&&(o=void 0,h())}}return{reset:u,cancelGraph:d,gridFor:f,graphFor:m,geometryFor:p,queue(e,t){r.set(e.type,{data:e,done:t}),h()}}}var Ea=[{id:`model`,label:`Model`},{id:`design`,label:`Design`},{id:`analyze`,label:`Analyze`},{id:`output`,label:`Output`}],Da=new Map,Oa=new Set;function ka(e){if(!e?.id||!e.label)throw Error(`A panel needs an id and a label.`);if(e.group&&!Ea.some(t=>t.id===e.group))throw Error(`Unknown panel group ${e.group}.`);Da.set(e.id,{group:`design`,order:100,title:e.label,...e});for(let e of Oa)e()}function Aa(){let e=e=>Ea.findIndex(t=>t.id===e);return[...Da.values()].sort((t,n)=>e(t.group)-e(n.group)||t.order-n.order)}function ja(e){return Da.get(e)}function Ma(e){Oa.add(e)}var Na={openPanel:null,showInspectorTab:null};function Pa(e){Object.assign(Na,e)}function Fa(e){Na.openPanel?.(e)}function Ia(e){Na.showInspectorTab?.(e)}for(let e of[{id:`part`,label:`Part`,title:`Part`,group:`model`,order:10,icon:`cube`,hint:`Source geometry and units`},{id:`geometry`,view:`geometry`,label:`Lattice`,title:`Lattice`,group:`design`,order:10,icon:`lattice`,hint:`Type, size and cell geometry`},{id:`placement`,view:`placement`,label:`Placement`,title:`Placement`,group:`design`,order:20,icon:`placement`,hint:`Layout, spacing, rotation and phase`},{id:`variation`,view:`variation`,label:`Fields`,title:`Fields and grading`,group:`design`,order:30,icon:`variation`,hint:`Vary thickness, spacing or level across the part`},{id:`regions`,view:`regions`,label:`Regions`,title:`Shell and regions`,group:`design`,order:40,icon:`regions`,hint:`Outer shell, fill, preserve and exclude`},{id:`analysis`,view:`analysis`,label:`Analysis`,title:`Analysis`,group:`analyze`,order:10,icon:`analysis`,hint:`Density targets, field probe and slices`},{id:`tools`,view:`tools`,label:`Tools`,title:`Tools`,group:`output`,order:10,icon:`tools`,hint:`Quad skins, volume warp, presets and sweeps`}])ka(e);var La=e=>document.getElementById(e),Ra={lattice:`<path d="M4 4h16v16H4z"/><path d="M4 4l16 16M20 4 4 20M12 4v16M4 12h16" opacity=".55"/>`,cube:`<path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>`,open:`<path d="M3.5 7.5V18a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5V9a1.5 1.5 0 0 0-1.5-1.5h-7L10 5H5A1.5 1.5 0 0 0 3.5 6.5z"/><path d="M12 16.5v-6M9.5 13 12 10.5 14.5 13"/>`,save:`<path d="M5 3.5h11l3.5 3.5v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5z"/><path d="M7.5 3.5v5h8v-5M7.5 20.5v-6.5h9v6.5"/>`,undo:`<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>`,redo:`<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>`,help:`<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2.2-2.4 3.7M12 17.2v.1"/>`,"panel-left":`<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/>`,"panel-right":`<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M14.5 4.5v15"/>`,play:`<path d="M7 4.8v14.4L19 12z"/>`,fit:`<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`,projection:`<path d="M4 8h16M4 16h16"/><path d="M4 8v8M20 8v8" stroke-dasharray="2 2"/>`,measure:`<path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>`,wire:`<path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l16 9.2M20 7.4 4 16.6M12 2.8v18.4"/>`,download:`<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4.5 19.5h15"/>`,info:`<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.1"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,geometry:`<path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>`,placement:`<path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>`,variation:`<path d="M3 18c3-0 4-12 9-12s6 12 9 12"/><path d="M3 21h18"/>`,regions:`<rect x="3.5" y="3.5" width="11" height="11" rx="1.5"/><rect x="9.5" y="9.5" width="11" height="11" rx="1.5" stroke-dasharray="2.4 2"/>`,analysis:`<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>`,tools:`<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 1-2-2z"/>`};function za(e){let t=Ra[e];return t?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`:``}for(let e of document.querySelectorAll(`[data-icon]`))e.innerHTML=za(e.dataset.icon);if(/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent))for(let e of document.querySelectorAll(`kbd`))e.textContent.startsWith(`Ctrl`)&&(e.textContent=e.textContent.replace(`Ctrl`,`⌘`));var Ba=La(`settings-view`),Va=La(`panel-rail`),Ha=La(`sidebar`),Ua=`simplicit.ui.panel`,Wa=null;try{Wa=localStorage.getItem(Ua)}catch{}Wa||=`script`;var Ga=Ha?.dataset.panel||`geometry`;function Ka(){if(Wa&&ja(Wa)){let e=ja(Wa);Wa=null,Ga=e.id,e.view&&Ba.value!==e.view&&(Ba.value=e.view,Ba.dispatchEvent(new Event(`change`)))}Va.replaceChildren();let e=null;for(let t of Aa()){e!==null&&t.group!==e&&Va.append(Object.assign(document.createElement(`span`),{className:`rail-gap`})),e=t.group;let n=document.createElement(`button`);n.type=`button`,n.className=`rail-button`,n.dataset.panelTab=t.id,t.view&&(n.dataset.viewTab=t.view),n.innerHTML=`${Ra[t.icon]?za(t.icon):`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${t.icon??``}</svg>`}<span>${t.label}</span>`,n.addEventListener(`click`,()=>qa(t.id)),Va.append(n)}Ja()}function qa(e){let t=ja(e),n=Va.querySelector(`[data-panel-tab="${e}"]`);if(t&&!n?.disabled){Ga=e,Wa=null;try{localStorage.setItem(Ua,e)}catch{}La(`app`).classList.contains(`hide-sidebar`)&&so(`sidebar`,!0),t.view&&Ba.value!==t.view&&(Ba.value=t.view,Ba.dispatchEvent(new Event(`change`))),Ja(),La(`sidebar-scroll`).scrollTop=0}}function Ja(){let e=ja(Ga);(!e||e.view&&e.view!==Ba.value)&&(e=Aa().find(e=>e.view===Ba.value)??ja(`geometry`),Ga=e.id),Ha.dataset.panel=Ga;for(let e of Va.querySelectorAll(`.rail-button`)){let t=ja(e.dataset.panelTab),n=t.view&&[...Ba.options].find(e=>e.value===t.view),r=t.id===Ga;e.disabled=!!n?.disabled||(t.available?!t.available():!1),e.title=e.disabled?`${t.title} does not apply to this lattice type`:`${t.title}${t.hint?` · `+t.hint:``}`,e.classList.toggle(`active`,r),e.setAttribute(`aria-current`,r?`page`:`false`)}for(let e of document.querySelectorAll(`[data-panel-pane]`))e.classList.toggle(`is-off`,e.dataset.panelPane!==Ga);for(let t of[`lattice-core`,`settings-card`])La(t).classList.toggle(`is-off`,!e.view);La(`panel-title`).textContent=e.title,La(`panel-hint`).textContent=e.hint??``;let t=[...La(`settings-panel`).querySelectorAll(`:scope > [data-lattice-view]`)].some(e=>!e.hidden);La(`empty-tab`).hidden=t||!e.view}Ba&&Va&&(Va.addEventListener(`keydown`,e=>{if(![`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key))return;let t=[...Va.querySelectorAll(`.rail-button`)].filter(e=>!e.disabled),n=t.indexOf(document.activeElement);if(n<0)return;e.preventDefault();let r=e.key===`Home`?0:e.key===`End`?t.length-1:(n+(e.key===`ArrowDown`?1:-1)+t.length)%t.length;t[r].focus(),t[r].click()}),Ba.addEventListener(`settings-view-sync`,Ja),Pa({openPanel:qa,showInspectorTab:Xa}),Ma(Ka),Ka());var Ya=`simplicit.ui.inspector-tab`;function Xa(e){let t=[...document.querySelectorAll(`[data-inspector-tab]`)];if(t.some(t=>t.dataset.inspectorTab===e)){for(let n of t){let t=n.dataset.inspectorTab===e;n.setAttribute(`aria-selected`,String(t)),n.tabIndex=t?0:-1,La(n.getAttribute(`aria-controls`))?.classList.toggle(`is-off`,!t)}La(`inspector`).dataset.tab=e,La(`app`).classList.contains(`hide-inspector`)&&so(`inspector`,!0);try{localStorage.setItem(Ya,e)}catch{}}}for(let e of document.querySelectorAll(`[data-inspector-tab]`))e.addEventListener(`click`,()=>Xa(e.dataset.inspectorTab)),e.addEventListener(`keydown`,t=>{if(![`ArrowLeft`,`ArrowRight`].includes(t.key))return;let n=[...document.querySelectorAll(`[data-inspector-tab]`)],r=n[(n.indexOf(e)+(t.key===`ArrowRight`?1:n.length-1))%n.length];r.focus(),r.click()});{let e=null;try{e=localStorage.getItem(Ya)}catch{}Xa(e||`step`)}var Za=La(`model-dimensions`),Qa=()=>{La(`doc-dims`).textContent=Za.textContent};new MutationObserver(Qa).observe(Za,{childList:!0,characterData:!0,subtree:!0}),Qa();for(let e of document.querySelectorAll(`.sidebar .field > small`)){let t=e.parentElement.querySelector(`:scope > span:first-child`);if(!t)continue;let n=document.createElement(`span`);n.className=`tip`,n.textContent=`i`,n.title=e.textContent.trim(),n.setAttribute(`aria-hidden`,`true`),t.append(n),e.classList.add(`sr-only`)}var $a=La(`file-input`),eo=()=>La(`dropzone`).getAttribute(`aria-disabled`)===`true`||$a.disabled||!La(`legacy-controls`)||La(`legacy-controls`).hidden;function to(e){if(!e||eo())return;let t=new DataTransfer;t.items.add(e),$a.files=t.files,$a.dispatchEvent(new Event(`change`,{bubbles:!0}))}La(`open-button`)?.addEventListener(`click`,()=>{eo()||$a.click()});var no=document.querySelector(`.stage`),ro=La(`drop-overlay`),io=0,ao=e=>[...e.dataTransfer?.types??[]].includes(`Files`);no?.addEventListener(`dragenter`,e=>{ao(e)&&!eo()&&(io++,ro.hidden=!1)}),no?.addEventListener(`dragleave`,()=>{--io<=0&&(io=0,ro.hidden=!0)}),no?.addEventListener(`drop`,e=>{io=0,ro.hidden=!0,ao(e)&&(e.preventDefault(),to(e.dataTransfer.files[0]))});var oo=La(`app`);function so(e,t){oo.classList.toggle(`hide-${e}`,!t),La(`toggle-${e}`).setAttribute(`aria-pressed`,String(t));try{localStorage.setItem(`simplicit.ui.${e}`,t?`shown`:`hidden`)}catch{}}for(let e of[`sidebar`,`inspector`]){let t=null;try{t=localStorage.getItem(`simplicit.ui.${e}`)}catch{}t===`hidden`&&so(e,!1),La(`toggle-${e}`).addEventListener(`click`,()=>so(e,oo.classList.contains(`hide-${e}`)))}var co=e=>{let t=La(e);t&&!t.disabled&&!t.closest(`[hidden]`)&&t.click()},lo=e=>e instanceof HTMLElement&&(e.isContentEditable||e.matches(`input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]), textarea, select`));document.addEventListener(`keydown`,e=>{if(e.defaultPrevented||document.querySelector(`dialog[open]`))return;let t=e.ctrlKey||e.metaKey,n=e.key.toLowerCase(),r=La(`legacy-controls`)?.hidden;t&&n===`enter`?(e.preventDefault(),co(r?`fidget-generate`:`generate`)):t&&!e.altKey&&[`o`,`s`,`e`].includes(n)?(e.preventDefault(),n===`o`?La(`open-button`).click():co(n===`s`?`save-project`:r?`fidget-export`:`export`)):lo(e.target)||(t&&(n===`z`||n===`y`)?(e.preventDefault(),co(n===`y`||e.shiftKey?`redo-settings`:`undo-settings`)):t||e.altKey||(n===`f`?co(`fit-view`):n===`o`?co(`projection`):n===`m`?co(`measure-tool`):n===`w`?co(`wireframe`):[`1`,`2`,`3`].includes(n)?document.querySelectorAll(`.view-modes [data-view]`)[n-1]?.click():n===`[`?La(`toggle-sidebar`).click():n===`]`?La(`toggle-inspector`).click():e.key===`?`&&La(`help-button`).click()))});var uo=La(`legacy-controls`),fo=()=>La(`app`).classList.toggle(`fidget-mode`,uo.hidden);new MutationObserver(fo).observe(uo,{attributes:!0,attributeFilter:[`hidden`]}),fo();var po=class extends Bt{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new E(this.manager);a.setPath(this.path),a.setResponseType(`arraybuffer`),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(n){try{t(i.parse(n))}catch(t){r?r(t):console.error(t),i.manager.itemError(e)}},n,r)}parse(e){function t(e){let t=new DataView(e);if(84+t.getUint32(80,!0)*50===t.byteLength)return!0;let r=[115,111,108,105,100];for(let e=0;e<5;e++)if(n(r,t,e))return!1;return!0}function n(e,t,n){for(let r=0,i=e.length;r<i;r++)if(e[r]!==t.getUint8(n+r))return!1;return!0}function r(e){let t=new DataView(e),n=t.getUint32(80,!0),r,i,a,o=!1,s,c,l,u,d;for(let e=0;e<70;e++)t.getUint32(e,!1)==0x434f4c4f&&t.getUint8(e+4)==82&&t.getUint8(e+5)==61&&(o=!0,s=new Float32Array(n*3*3),c=t.getUint8(e+6)/255,l=t.getUint8(e+7)/255,u=t.getUint8(e+8)/255,d=t.getUint8(e+9)/255);let f=new ze,p=new Float32Array(n*3*3),m=new Float32Array(n*3*3),h=new qe;for(let e=0;e<n;e++){let n=84+e*50,d=t.getFloat32(n,!0),f=t.getFloat32(n+4,!0),g=t.getFloat32(n+8,!0);if(o){let e=t.getUint16(n+48,!0);e&32768?(r=c,i=l,a=u):(r=(e&31)/31,i=(e>>5&31)/31,a=(e>>10&31)/31)}for(let c=1;c<=3;c++){let l=n+c*12,u=e*3*3+(c-1)*3;p[u]=t.getFloat32(l,!0),p[u+1]=t.getFloat32(l+4,!0),p[u+2]=t.getFloat32(l+8,!0),m[u]=d,m[u+1]=f,m[u+2]=g,o&&(h.setRGB(r,i,a,Wt),s[u]=h.r,s[u+1]=h.g,s[u+2]=h.b)}}return f.setAttribute(`position`,new ot(p,3)),f.setAttribute(`normal`,new ot(m,3)),o&&(f.setAttribute(`color`,new ot(s,3)),f.hasColors=!0,f.alpha=d),f}function i(e){let t=new ze,n=/solid([\s\S]*?)endsolid/g,r=/facet([\s\S]*?)endfacet/g,i=/solid\s(.+)/,a=0,o=`[\\s]+([+-]?(?:\\d*)(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)`,s=RegExp(`vertex`+o+o+o,`g`),c=RegExp(`normal`+o+o+o,`g`),l=[],u=[],d=[],f=new P,p,m=0,h=0,g=0;for(;(p=n.exec(e))!==null;){h=g;let e=p[0],n=(p=i.exec(e))===null?``:p[1];for(d.push(n);(p=r.exec(e))!==null;){let e=0,t=0,n=p[0];for(;(p=c.exec(n))!==null;)f.x=parseFloat(p[1]),f.y=parseFloat(p[2]),f.z=parseFloat(p[3]),t++;for(;(p=s.exec(n))!==null;)l.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3])),u.push(f.x,f.y,f.z),e++,g++;t!==1&&console.error(`THREE.STLLoader: Something isn't right with the normal of face number `+a),e!==3&&console.error(`THREE.STLLoader: Something isn't right with the vertices of face number `+a),a++}let o=h,_=g-h;t.userData.groupNames=d,t.addGroup(o,_,m),m++}return t.setAttribute(`position`,new M(l,3)),t.setAttribute(`normal`,new M(u,3)),t}function a(e){return typeof e==`string`?e:new TextDecoder().decode(e)}function o(e){if(typeof e==`string`){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer||t}return e}let s=o(e);return t(s)?r(s):i(a(e))}};function mo(e,t=!1){return e.cylindrical||e.spherical?`Target density requires a Cartesian layout.`:Qe(e.pattern)?`Target density requires a repeating cell.`:e.beamSection?`Leave beams round to solve for a target density; a beam section changes how thickness maps to density.`:e.strutJoints?`Turn off strut joint shaping to solve for a target density; it changes how thickness maps to density.`:e.patternTransition?`Turn off the pattern transition to solve for a target density; the part has two sheets.`:!t&&(e.gradient!==`none`||e.radialThickness||e.tpmsOffsetGrade||e.csvThickness||e.thicknessFields)?`Turn off grading and imported thickness to calibrate a uniform thickness.`:null}function ho(e,{graded:t=!1,minThickness:n=.05}={}){let r=mo(e,t);if(r)throw Error(r);let i=e.cellDimensions??[e.cell,e.cell,e.cell],a=Math.min(e.cell,...i),o=a*.999;if(!Number.isFinite(a)||o<n)throw Error(`No valid thickness range. Increase cell size or reduce local thinning.`);let s=(n+o)/2,c=m({...e,thickness:s,thicknessEnd:s,regions:[],gradient:`none`,cellEnd:e.cell,radialThickness:void 0,tpmsOffsetGrade:void 0,csvThickness:void 0,thicknessFields:void 0,attachment:void 0,rotationZ:0,phase:[0,0,0],anchor:`min`},{min:[0,0,0],max:i}),l=new Float64Array(36**3),u=0;for(let e=0;e<36;e++)for(let t=0;t<36;t++)for(let n=0;n<36;n++)l[u++]=s+2*c((n+.5)*i[0]/36,(t+.5)*i[1]/36,(e+.5)*i[2]/36);return{thresholds:l,minThickness:n,maxThickness:o,resolution:36}}function go(e,t){let n=mo(e);if(n)throw Error(n);if(!Number.isFinite(t)||t<=0||t>=1)throw Error(`Enter a target density between 0% and 100%.`);let r=e.cellDimensions??[e.cell,e.cell,e.cell],i=Math.min(e.cell,...r),a=(e.regions??[]).filter(e=>e.mode===`thickness`),o=Math.max(0,...a.map(e=>-e.delta)),s=Math.max(.05,o+Math.max(1e-9,o*1e-8)),c=i*.999;if(!Number.isFinite(i)||c<s)throw Error(`No valid thickness range. Increase cell size or reduce local thinning.`);return{minThickness:s,maxThickness:c,baseline:(s+c)/2}}function _o(e,t,n){return Error(`Target is outside the sampled ${e} range of ${(t*100).toFixed(1)}–${(n*100).toFixed(1)}%.`)}function vo(e,t,n,r){I(t,{...e,thickness:n.thickness,thicknessEnd:n.thickness});let{thresholds:i,resolution:a}=ho(e,{minThickness:r});return{...n,closedAxes:yo(i,a,n.thickness)}}function yo(e,t,n){let r=[1,t,t*t],i=new Int32Array(e.length);function a(e,n){return Math.floor(e/r[n])%t}return[`X`,`Y`,`Z`].filter((o,s)=>{let c=new Uint8Array(e.length),l=0;for(let t=0;t<e.length;t++)a(t,s)===0&&e[t]>n&&(c[t]=1,i[l++]=t);for(let o=0;o<l;o++){let u=i[o];if(a(u,s)===t-1)return!1;for(let o=0;o<3;o++){let s=a(u,o);for(let a of[-1,1]){if(s+a<0||s+a>=t)continue;let d=u+a*r[o];!c[d]&&e[d]>n&&(c[d]=1,i[l++]=d)}}}return!0})}var bo={X:[1,0,0],Y:[0,1,0],Z:[0,0,1]},xo=(e,t)=>e.reduce((e,n,r)=>e+n*t[r],0);function So({min:e,max:t},n){let r=xo(e.map((e,r)=>n[r]<0?t[r]:e),n),i=xo(t.map((t,n)=>t-e[n]),n.map(Math.abs));return{at:e=>r+i*e/100,percent:e=>i?Math.max(0,Math.min(100,(e-r)*100/i)):50}}function Co(e,t,n,r){let i=r?1:-1;return{normal:t.map(e=>i*e),constant:-i*So(e,t).at(n)}}function wo(e){let t=new P().fromArray(e),n=new P().fromArray(e,3).sub(t).cross(new P().fromArray(e,6).sub(t)).normalize(),r=new P,i=0,a=0;for(let o=0;o<e.length;o+=3)r.fromArray(e,o).sub(t),i=Math.max(i,r.length()),a=Math.max(a,Math.abs(r.dot(n)));if(!n.lengthSq()||a>i*1e-7)throw Error(`Pick a flat STEP face in Part.`);return{axis:n.toArray(),point:t.toArray()}}function To(e,t,n,r){let i=e=>document.getElementById(`section-`+e),a=i(`enabled`),o=i(`position`),s=i(`mm`),c=i(`axis`),l=i(`flip`),u=i(`face`),d,f,p,m=()=>bo[c.value]??p,h=()=>So(d,m()),g=()=>f?0:xo(t(),m());function _(){if(!d)return;o.disabled=s.disabled=!a.checked;let t=h();s.min=t.at(0)+g(),s.max=t.at(100)+g(),s.value=Number((t.at(o.valueAsNumber)+g()).toFixed(6)),e.section(a.checked,o.valueAsNumber,m(),l.checked)}function v(e){a.checked=!0,o.value=h().percent(xo(e,m())),_(),o.focus()}function y(){u.hidden=f||!n(),c.value===`Face`&&(c.value=`Z`),_()}e?.watchSectionBounds((e,t)=>{d=e,t===f?_():(f=t,y())});for(let e of[a,o,c,l])e.addEventListener(`input`,_);return s.addEventListener(`change`,()=>{Number.isFinite(s.valueAsNumber)&&(o.value=h().percent(s.valueAsNumber-g())),_()}),u.addEventListener(`click`,()=>{try{let e=wo(n());p=e.axis,c.value=`Face`,v(e.point)}catch(e){r(e.message,!0)}}),{through:v,faceChanged:y}}var Eo={fill:7719679,preserve:0x9fea7a,exclude:0xff937b,reinforce:0xffd175,thickness:0xd2a9ff};function Do({shape:e,positions:t,size:n}){let r;e===`mesh`?r=new ze().setAttribute(`position`,new ot(Float32Array.from(t),3)):e===`sphere`?r=new at(n[0]/2,16,12):e===`cylinder`?(r=new Xt(n[0]/2,n[0]/2,n[1],24),r.rotateX(Math.PI/2)):r=new lt(...n);let i=e===`sphere`?new he(r):new re(r,1);r.dispose();let a=new Pe(i,new k({depthTest:!1}));return a.renderOrder=2,a}function Oo(e,t,n,r){let i=new Map;for(let t of e.children){let e=t.userData.outline;i.has(e)||i.set(e,[]),i.get(e).push(t)}let a=an(t);n&&t.forEach((t,o)=>{let{shape:s,center:c,size:l,mode:u}=t;if(s!==`mesh`&&(!c.every(Number.isFinite)||!l.every(e=>Number.isFinite(e)&&e>0)))return;let d=JSON.stringify([s,s===`mesh`?a[o].positions:l]),f=i.get(d)?.pop();f||(f=Do(t),f.userData.outline=d,e.add(f)),f.material.color.setHex(Eo[u]??0xffffff),f.material.clippingPlanes=r?[r]:[],s!==`mesh`&&f.position.fromArray(c.map((e,t)=>e+(n.min[t]+n.max[t])/2))});for(let t of i.values())for(let n of t)e.remove(n),n.geometry.dispose(),n.material.dispose()}var ko={type:`change`},Ao={type:`start`},jo={type:`end`},Mo=new Ft,No=new Le,Po=Math.cos(70*Pt.DEG2RAD),Fo=new P,Io=2*Math.PI,Lo={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ro=1e-6,zo=class extends ve{constructor(e,t=null){super(e,t),this.state=Lo.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:Ct.ROTATE,MIDDLE:Ct.DOLLY,RIGHT:Ct.PAN},this.touches={ONE:qt.ROTATE,TWO:qt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new tn,this._lastTargetPosition=new P,this._quat=new tn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Re,this._sphericalDelta=new Re,this._scale=1,this._panOffset=new P,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new P,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vo.bind(this),this._onPointerDown=Bo.bind(this),this._onPointerUp=Ho.bind(this),this._onContextMenu=Yo.bind(this),this._onMouseWheel=Go.bind(this),this._onKeyDown=Ko.bind(this),this._onTouchStart=qo.bind(this),this._onTouchMove=Jo.bind(this),this._onMouseDown=Uo.bind(this),this._onMouseMove=Wo.bind(this),this._interceptControlDown=Xo.bind(this),this._interceptControlUp=Zo.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ko),this.update(),this.state=Lo.NONE}update(e=null){let t=this.object.position;Fo.copy(t).sub(this.target),Fo.applyQuaternion(this._quat),this._spherical.setFromVector3(Fo),this.autoRotate&&this.state===Lo.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Io:n>Math.PI&&(n-=Io),r<-Math.PI?r+=Io:r>Math.PI&&(r-=Io),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Fo.setFromSpherical(this._spherical),Fo.applyQuaternion(this._quatInverse),t.copy(this.target).add(Fo),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Fo.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new P(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new P(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Fo.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Mo.origin.copy(this.object.position),Mo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Mo.direction))<Po?this.object.lookAt(this.target):(No.setFromNormalAndCoplanarPoint(this.object.up,this.target),Mo.intersectPlane(No,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Ro||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ro||this._lastTargetPosition.distanceToSquared(this.target)>Ro?(this.dispatchEvent(ko),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Io/60/60*this.autoRotateSpeed:Io/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Fo.setFromMatrixColumn(t,0),Fo.multiplyScalar(-e),this._panOffset.add(Fo)}_panUp(e,t){this.screenSpacePanning===!0?Fo.setFromMatrixColumn(t,1):(Fo.setFromMatrixColumn(t,0),Fo.crossVectors(this.object.up,Fo)),Fo.multiplyScalar(e),this._panOffset.add(Fo)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Fo.copy(r).sub(this.target);let i=Fo.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Io*this._rotateDelta.x/t.clientHeight),this._rotateUp(Io*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Io*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Io*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Io*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Io*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Io*this._rotateDelta.x/t.clientHeight),this._rotateUp(Io*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new mt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Bo(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener(`pointermove`,this._onPointerMove),this.domElement.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e)))}function Vo(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Ho(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(jo),this.state=Lo.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Uo(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Lo.DOLLY;break;case Ct.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Lo.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Lo.ROTATE}break;case Ct.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Lo.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Lo.PAN}break;default:this.state=Lo.NONE}this.state!==Lo.NONE&&this.dispatchEvent(Ao)}function Wo(e){switch(this.state){case Lo.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Lo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Lo.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Go(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Lo.NONE&&(e.preventDefault(),this.dispatchEvent(Ao),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(jo))}function Ko(e){this.enabled!==!1&&this._handleKeyDown(e)}function qo(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case qt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=Lo.TOUCH_ROTATE;break;case qt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=Lo.TOUCH_PAN;break;default:this.state=Lo.NONE}break;case 2:switch(this.touches.TWO){case qt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Lo.TOUCH_DOLLY_PAN;break;case qt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Lo.TOUCH_DOLLY_ROTATE;break;default:this.state=Lo.NONE}break;default:this.state=Lo.NONE}this.state!==Lo.NONE&&this.dispatchEvent(Ao)}function Jo(e){switch(this._trackPointer(e),this.state){case Lo.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Lo.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Lo.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Lo.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Lo.NONE}}function Yo(e){this.enabled!==!1&&e.preventDefault()}function Xo(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Zo(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var Qo={gyroid:0,diamond:1,primitive:2,honeycomb:3,cubic:4,iwp:6,neovius:7},$o=5,es=new Map;for(let e of[`cubic`,`bcc`,`fcc`,`octet`,`reinforced-bcc`,`octahedral`,`kelvin`]){let{nodes:t,beams:n}=Ht[e],r=n.filter(([e,n])=>t[e].every((e,r)=>{let i=t[n][r];return Math.min(e,i)<.5||e===.5&&i===.5}));es.set(Ht[e],{nodes:t,beams:r})}var ts=512,ns=32,rs=2048,is=4096,as=96**3,os=is*4096;function ss(e,t){if(e?.length!==108)return!1;for(let n=0;n<e.length;n++){let r=n%3;if(e[n]!==t.min[r]&&e[n]!==t.max[r])return!1}return!0}function cs(e){let t=e.radialThickness;if(!t?.path)return null;if(!t.smooth)return t.path;let n=t.target===`offset`?e.tpmsOffset??0:t.target===`shell`?e.shell:e.thickness;return g(t.path,(t.target===`offset`?t.radius:Math.min(t.radius,n,t.outer))/50)}function ls(e){let t=e.radialThickness,n=e.shell>0?Math.max(e.shell,t?.target===`shell`?Math.max(t.outer,t.minimum??0):0):0,r=Math.max(n,t?.surface?t.radius:0);return r>0?Math.ceil(r+.5):0}function us(e){let t=e.cylindrical||e.spherical,n=e.pattern===`cubic`&&!t&&!e.beamSection?null:et(e),r=e.pattern in Qo&&!e.beamSection||n&&n.beams.length<=ts,i=e.radialThickness,a=[[!r,`this lattice type has no closed formula`],[t&&e.pattern===`honeycomb`,`a honeycomb is not mapped onto conformal cells`],[e.cylindrical?.straight,`straight struts around a cylinder are not covered yet`],[e.regions?.length,`regions change the field locally`],[e.csvThickness,`an imported thickness map is not a formula`],[(i?.ramp?.length??0)>ns,`the grading ramp has too many points`],[i?.path&&cs(e).length-1>rs,`the grading path has too many points`],[e.thicknessFields,`thickness fields are not covered yet`],[e.shell>0&&(e.shellCoverage??`all`)!==`all`,`a partial shell follows selected faces`],[e.featureEdges,`edge struts follow the part's sharp edges`],[e.strutJoints,`shaped strut joints are not in the formula yet`],[e.shell>0&&e.shellBlend,`the lattice-to-shell blend is not in the formula yet`],[e.surfaceTies,`struts joining cut ends follow the part surface`],[e.patternTransition?.region,`a transition inside a region is not in the formula yet`],[e.cellPolicy,`the cells kept at the boundary depend on the part`]].find(([e])=>e)?.[1];return a?{mode:`sampled`,graph:en(e.pattern),reason:a}:{mode:`formula`}}function ds(e,t={box:!0}){let n=e.cylindrical||e.spherical,r=e.beamSection,i={};if(e.pattern in Qo&&!(n&&e.pattern===`cubic`)&&!r){let t=Qo[e.pattern];i.FIELD_KIND=t===3||t===4?t:0}else r?i.FIELD_KIND=8:(i.FIELD_KIND=$o,!(e.pattern!==`custom`&&es.has(et(e)))&&(e.pattern===`custom`||n)&&(i.PERIODIC_STRUTS=1));t.box||(i.SAMPLED_PART=1),e.patternTransition&&!e.patternTransition.region&&i.FIELD_KIND===0&&(i.TRANSITION=1);let a=e.radialThickness;return a&&(i.GRADING=1,a.surface!==!0&&a.path&&(i.GRADE_PATH=1)),i}function fs({diameter:e,endDiameter:t=e,joints:n},r){let i=Math.max(e,t);for(let e of r??[])e>i&&(i=e);return i/2*(n?.nodeScale??1)+(n?.fillet??0)}function ps({nodes:e,beams:t},n,r,{maxAxis:i=256,maxList:a=os}={}){let o=[...n.min],s=[...n.max];for(let t of e)for(let e=0;e<3;e++)t[e]<o[e]&&(o[e]=t[e]),t[e]>s[e]&&(s[e]=t[e]);let c=s.map((e,t)=>Math.max(e-o[t],.001)),l=c[0]*c[1]*c[2],u=Math.max(1.5*Math.cbrt(l/Math.max(t.length,1)),Math.cbrt(l/as)*1.01,r/2,Math.max(...c)/i*1.001),d=c.map(e=>Math.max(1,Math.ceil(e/u))),f=u/2,p=r+f,m=(e,t)=>Math.max(0,Math.min(d[t]-1,Math.floor((e-o[t])/u))),h=new Int32Array(t.length*6),g=new Uint32Array(d[0]*d[1]*d[2]),_=0;if(t.forEach(([t,n],r)=>{for(let i=0;i<3;i++)h[6*r+i]=m(Math.min(e[t][i],e[n][i])-p,i),h[6*r+3+i]=m(Math.max(e[t][i],e[n][i])+p,i);let i=h.subarray(6*r,6*r+6);for(let e=i[2];e<=i[5];e++)for(let t=i[1];t<=i[4];t++)for(let n=i[0];n<=i[3];n++)g[n+d[0]*(t+d[1]*e)]++,_++}),_>a||d.some(e=>e>i))return null;let v=new Float32Array(2*g.length),y=0,b=0;for(let e=0;e<g.length;e++)v[2*e]=y,v[2*e+1]=g[e],y+=g[e],g[e]>b&&(b=g[e]);let x=new Uint32Array(g.length),S=new Float32Array(Math.max(_,1));for(let e=0;e<t.length;e++){let t=h.subarray(6*e,6*e+6);for(let n=t[2];n<=t[5];n++)for(let r=t[1];r<=t[4];r++)for(let i=t[0];i<=t[3];i++){let t=i+d[0]*(r+d[1]*n);S[v[2*t]+x[t]++]=e}}return{origin:o,binSize:u,dims:d,margin:f,starts:v,list:S,maxCount:b,reach:r}}var ms=`
out vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,hs=`
precision highp float;
precision highp sampler3D;
in vec3 vWorld;
layout(location = 0) out highp vec4 fragColor;
// The names three.js's tone mapping and colour space steps write to.
#define gl_FragColor fragColor

uniform vec3 boxMin;
uniform vec3 boxMax;
// The cell map (src/cell-map.js, cartesianCellMap).
uniform vec3 anchor;
uniform vec3 phase;
uniform vec2 rotation;       // cos and sin of the turn about z
uniform vec3 cellDimensions; // per-axis cell size, or 0 for the graded or uniform cell
uniform int gradeAxis;       // -1 for none
uniform float gradeLength;
uniform float cellStart;
uniform float cellSlope;
uniform float thicknessStart;
uniform float thicknessEnd;
uniform float offset;
// The sheet's level graded along an axis (src/fields.js tpmsOffsetField); slope 0 for none.
uniform int offsetAxis;
uniform float offsetStart;
uniform float offsetSpan;
uniform float offsetSlope;
// Distance grading (src/fields.js thicknessField): what it grades, -1 none, 0 the lattice's
// thickness, 1 the sheet's level, 2 the shell; and from what: 0 a point or a segment, 1 a path,
// 2 the part's surface.
uniform int gradeTarget;
uniform int gradeFrom;
uniform vec3 gradeCenter;
uniform vec3 gradeUnit;
uniform float gradeLengthAlong;
uniform float gradeRadius;
uniform float gradeStart;
uniform float gradeOuter;
uniform float gradeMinimum;
uniform float gradeMaximum;
uniform vec2 ramp[${ns}];
uniform int rampCount;       // 0 for a straight ramp
uniform sampler2D gradePath; // two texels a segment: its start, and its unit direction and length
uniform int gradePathCount;
// The cell map (src/cell-map.js): 0 cartesian, 1 cylindrical, 2 spherical.
uniform int mapKind;
uniform vec3 mapOrigin;
uniform float mapSectors;
uniform float mapBands;
uniform float mapBore;
uniform float mapAxial;
uniform float mapCutoff;     // the spherical polar cutoff, in radians
uniform float mapTurn;       // the turn about z: a fraction of a turn (cylindrical) or radians (spherical)
uniform float marchScale;    // the smallest cell spacing, for the ray's step limits
uniform int kind;            // kinds above; 5: struts
uniform sampler2D segments;  // strut cells: two texels a beam, its ends in unit-cell coordinates
uniform int segmentCount;
uniform int sectionShape;    // strut cells: 0 round, 1 elliptical, 2 rectangular beams (src/beam-section.js)
uniform float sectionAspect; // a section's depth over its width
uniform bool periodicStruts, foldStruts;
// The part: an exact box, or its sampled signed distance; and the shell.
uniform bool sampledPart;
uniform sampler3D grid;      // the part's distance, or the sampled lattice field
uniform vec3 gridOrigin;
uniform float graphRadius;
uniform float gridStep;
uniform vec3 gridDims;
uniform float shell;
// The section view: keep the positive half-space.
uniform int transitionKind;  // the sheet a transition changes to, or -1
uniform int transitionAxis;
uniform float transitionStart; // where the band starts along the axis, and its width, in mm
uniform float transitionWidth;
uniform bool network;       // the network form: the solid side of the level surface, no wall
uniform bool clipped;
uniform vec4 cutPlane;
// A stochastic lattice's beams (FIELD_KIND 9), drawn exactly from their centerlines: the beams in
// a texture (two texels each: one end and its diameter override, or 0 for the nominal one; the
// other end), and a grid of bins over the part, each listing the beams that come within
// graphMargin of it (graphBins: where its list starts and how long it is; graphList: beam numbers).
uniform sampler2D graphBeams;
uniform sampler3D graphBins;
uniform sampler2D graphList;
uniform vec3 graphOrigin;
uniform vec3 graphBinDims;
uniform float graphBinSize;
uniform float graphMargin;
uniform int graphMaxCount;   // the longest list
uniform float graphDiameter, graphEndDiameter, graphMinX, graphMaxX;
uniform float jointScale;    // strut joints (src/strut-joints.js): thicker at the ends,
uniform float jointFillet;   // and a smooth minimum where beams meet
// Drawing.
uniform mat4 viewProjection;
uniform vec3 baseColor;
uniform vec3 lightDirections[3];
uniform vec3 lightColors[3];
uniform vec3 skyColor;
uniform vec3 groundColor;
uniform bool ambientOcclusion;
// Loop counts, as uniforms so the shader compiler keeps each loop as a loop: with constant counts
// Direct3D's compiler unrolls them, copying the whole field function into the shader dozens of
// times, which takes seconds to compile.
uniform int marchSteps;      // 1500
uniform int refineSteps;     // 12
uniform int occlusionSamples; // 5, or 0 for none
uniform int normalSamples;   // 6
const float TAU = 6.283185307179586;

// Trilinear between the eight samples around p, in full precision: the card's own filtering weighs
// samples in steps of 1/256, which shows as ripples on a surface seen up close.
float gridSample(ivec3 at) {
  vec2 samplePair = texelFetch(grid, at, 0).rg;
  // Clip at each sample before interpolation, just like graphFieldGrid.
  return graphRadius > 0.0 ? max(samplePair.r - graphRadius, samplePair.g) : samplePair.r;
}

float gridValue(vec3 p) {
  vec3 at = clamp((p - gridOrigin) / gridStep, vec3(0.0), gridDims - 1.0);
  ivec3 low = ivec3(min(floor(at), gridDims - 2.0));
  vec3 w = at - vec3(low);
  float c000 = gridSample(low), c100 = gridSample(low + ivec3(1, 0, 0));
  float c010 = gridSample(low + ivec3(0, 1, 0)), c110 = gridSample(low + ivec3(1, 1, 0));
  float c001 = gridSample(low + ivec3(0, 0, 1)), c101 = gridSample(low + ivec3(1, 0, 1));
  float c011 = gridSample(low + ivec3(0, 1, 1)), c111 = gridSample(low + ivec3(1, 1, 1));
  float x00 = mix(c000, c100, w.x), x10 = mix(c010, c110, w.x), x01 = mix(c001, c101, w.x), x11 = mix(c011, c111, w.x);
  return mix(mix(x00, x10, w.y), mix(x01, x11, w.y), w.z);
}

#ifndef SAMPLED_FIELD
float boxDistance(vec3 p) {
  vec3 q = abs(p - 0.5 * (boxMin + boxMax)) - 0.5 * (boxMax - boxMin);
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

// src/fields.js honeycombDistance.
float honeycomb(vec2 q, vec2 size) {
  float u = abs(q.x - floor(q.x + 0.5)), v = abs(q.y - floor(q.y + 0.5));
  if (u + v / 3.0 > 1.0 / 3.0) { u = 0.5 - u; v = 0.5 - v; }
  float horizontal = length(vec2(max(0.0, u - 1.0 / 6.0) * size.x, (0.5 - v) * size.y));
  vec2 d = vec2(size.x / 6.0, -size.y / 2.0);
  vec2 p = vec2((u - 1.0 / 6.0) * size.x, (v - 0.5) * size.y);
  float t = clamp(dot(p, d) / dot(d, d), 0.0, 1.0);
  return min(horizontal, length(p - t * d));
}

#if FIELD_KIND == 5
// src/beam-graph.js beamDistanceSquared, for one copy of the cell.
float strutsSquared(vec3 f, vec3 size) {
  float nearest = 1e20;
  for (int i = 0; i < ${ts}; i++) {
    if (i >= segmentCount) break;
    vec3 a = texelFetch(segments, ivec2(2 * i, 0), 0).xyz;
    vec3 b = texelFetch(segments, ivec2(2 * i + 1, 0), 0).xyz;
    vec3 d = (b - a) * size, p = (f - a) * size;
    float t = clamp(dot(p, d) / dot(d, d), 0.0, 1.0);
    vec3 e = p - t * d;
    nearest = min(nearest, dot(e, e));
  }
  return nearest;
}
#endif

#if FIELD_KIND == 8
// src/beam-section.js nearestBeam, with a rectangle's node balls, for one copy of the cell: the
// least section distance (mm) over its beams. Each beam's frame comes from its ends at this cell
// size: t along it, v toward +Z with its part along the beam taken out (X for a beam along Z),
// and v x t across it.
float sectionBeams(vec3 f, vec3 size, float halfWidth) {
  float halfDepth = halfWidth * sectionAspect;
  float squeeze = halfWidth / halfDepth, scale = min(1.0, 1.0 / squeeze);
  float ball = min(halfWidth, halfDepth);
  float nearest = 1e20;
  for (int i = 0; i < ${ts}; i++) {
    if (i >= segmentCount) break;
    vec3 a = texelFetch(segments, ivec2(2 * i, 0), 0).xyz;
    vec3 b = texelFetch(segments, ivec2(2 * i + 1, 0), 0).xyz;
    vec3 d = (b - a) * size;
    float span = length(d);
    vec3 t = d / span;
    vec3 up = vec3(-t.z * t.x, -t.z * t.y, 1.0 - t.z * t.z);
    if (length(up) < 1e-6) up = vec3(1.0 - t.x * t.x, -t.x * t.y, -t.x * t.z);
    vec3 v = normalize(up);
    vec3 w = cross(v, t);
    vec3 p = (f - a) * size;
    float s = dot(p, t), across = abs(dot(p, w)), height = abs(dot(p, v));
    float distance;
    if (sectionShape == 2) {
      vec3 e = vec3(abs(s - span / 2.0) - span / 2.0, across - halfWidth, height - halfDepth);
      distance = length(max(e, 0.0)) + min(max(e.x, max(e.y, e.z)), 0.0);
      distance = min(distance, min(length(p), length((f - b) * size)) - ball);
    } else {
      float beyond = s < 0.0 ? -s : s > span ? s - span : 0.0, depth = height * squeeze;
      distance = (sqrt(beyond * beyond + across * across + depth * depth) - halfWidth) * scale;
    }
    nearest = min(nearest, distance);
  }
  return nearest;
}
#endif

// The part, negative inside.
float partTerm(vec3 p) {
#ifdef SAMPLED_PART
  return gridValue(p);
#else
  return boxDistance(p);
#endif
}

// src/fields.js thicknessField: the graded value at p, from how far p is from the reference.
float gradeValue(vec3 p) {
#ifndef GRADING
  return 0.0;
#else
  float t;
  if (gradeFrom == 2) t = min(1.0, abs(partTerm(p)) / gradeRadius);
#ifdef GRADE_PATH
  else if (gradeFrom == 1) {
    float nearest = gradeRadius * gradeRadius;
    for (int i = 0; i < ${rs}; i++) {
      if (i >= gradePathCount) break;
      vec4 start = texelFetch(gradePath, ivec2(2 * i, 0), 0);
      vec4 unit = texelFetch(gradePath, ivec2(2 * i + 1, 0), 0);
      vec3 d = p - start.xyz;
      vec3 e = d - clamp(dot(d, unit.xyz), 0.0, unit.w) * unit.xyz;
      nearest = min(nearest, dot(e, e));
    }
    t = sqrt(nearest) / gradeRadius;
  }
#endif
  else {
    vec3 d = p - gradeCenter;
    vec3 e = d - clamp(dot(d, gradeUnit), 0.0, gradeLengthAlong) * gradeUnit;
    t = min(1.0, length(e) / gradeRadius);
  }
  if (rampCount > 1) {
    int next = 1;
    for (int i = 1; i < ${ns} - 1; i++) {
      if (next >= rampCount - 1 || t <= ramp[next].x) break;
      next++;
    }
    vec2 left = ramp[next - 1], right = ramp[next];
    t = left.y + (right.y - left.y) * (t - left.x) / (right.x - left.x);
  }
  return clamp(gradeStart + (gradeOuter - gradeStart) * t, gradeMinimum, gradeMaximum);
#endif
}

// A TPMS kind's level function and its gradient in cell angles (src/tpms.js): (f, df/da, df/db, df/dc).
vec4 tpmsSample(int k, vec3 sn, vec3 cs) {
  if (k == 0) return vec4(sn.x * cs.y + sn.y * cs.z + sn.z * cs.x,
    cs.x * cs.y - sn.z * sn.x, cs.y * cs.z - sn.x * sn.y, cs.z * cs.x - sn.y * sn.z);
  if (k == 1) return vec4(sn.x * sn.y * sn.z + sn.x * cs.y * cs.z + cs.x * sn.y * cs.z + cs.x * cs.y * sn.z,
    cs.x * sn.y * sn.z + cs.x * cs.y * cs.z - sn.x * sn.y * cs.z - sn.x * cs.y * sn.z,
    sn.x * cs.y * sn.z - sn.x * sn.y * cs.z + cs.x * cs.y * cs.z - cs.x * sn.y * sn.z,
    sn.x * sn.y * cs.z - sn.x * cs.y * sn.z - cs.x * sn.y * sn.z + cs.x * cs.y * cs.z);
  if (k == 2) return vec4(cs.x + cs.y + cs.z, -sn);
  if (k == 6) return vec4(2.0 * (cs.x * cs.y + cs.y * cs.z + cs.z * cs.x) - dot(2.0 * cs * cs - 1.0, vec3(1.0)),
    2.0 * sn * (3.0 * cs - (cs.x + cs.y + cs.z)));
  return vec4(3.0 * (cs.x + cs.y + cs.z) + 4.0 * cs.x * cs.y * cs.z,
    -sn * (3.0 + 4.0 * vec3(cs.y * cs.z, cs.z * cs.x, cs.x * cs.y)));
}

// The signed first-order distance (mm) to a TPMS kind's level surface: f - level over the size of
// its gradient in world axes, with axis grading and a sloping level taken into account, and at
// least the kind's gradient floor of src/tpms.js (0.55 for I-WP, 0.3 for Neovius, 0.2 others).
float surfaceDistance(int k, vec3 sn, vec3 cs, vec3 size, vec3 r, float cell, float level, bool levelSlopes) {
  vec4 sampled = tpmsSample(k, sn, cs);
  vec3 g = sampled.yzw;
  vec3 world = g * TAU / size;
  if (gradeAxis >= 0 && mapKind == 0) {
    for (int j = 0; j < 3; j++) if (j != gradeAxis) world[gradeAxis] -= g[j] * TAU * r[j] * cellSlope / (cell * cell);
  }
  if (levelSlopes) {
    world.xy = vec2(rotation.x * world.x - rotation.y * world.y, rotation.y * world.x + rotation.x * world.y);
    world[offsetAxis] -= offsetSlope;
  }
  float gradientFloor = k == 6 ? 0.55 : k == 7 ? 0.3 : 0.2;
  return (sampled.x - level) / max(length(world), gradientFloor * TAU / max(size.x, max(size.y, size.z)));
}

#if FIELD_KIND != 9
float lattice(vec3 p) {
  vec3 q, r, size;
  float cell = cellStart, fraction = 0.0, bore = -1e20, s = 0.0;
  if (mapKind == 0) {
    vec3 d = p - anchor;
    r = vec3(rotation.x * d.x + rotation.y * d.y, -rotation.y * d.x + rotation.x * d.y, d.z);
    s = gradeAxis < 0 ? 0.0 : clamp(r[gradeAxis], 0.0, gradeLength);
    cell = cellStart + cellSlope * s;
    size = cellDimensions.x > 0.0 ? cellDimensions : vec3(cell);
    q = r / size + phase;
    if (gradeAxis >= 0) {
      float rg = r[gradeAxis];
      float integrated = cellSlope == 0.0 ? rg / cellStart : log(1.0 + cellSlope * s / cellStart) / cellSlope;
      q[gradeAxis] = integrated + (cellSlope == 0.0 ? 0.0 : (rg - s) / cell) + phase[gradeAxis];
      fraction = s / gradeLength;
    }
  } else {
    // src/cell-map.js cylindricalCellMap and sphericalCellMap.
    vec3 d = p - mapOrigin;
    float around = length(d.xy);
    float angle = atan(d.y, d.x);
    if (mapKind == 1) {
      q = vec3(around / cellStart, (angle / TAU - mapTurn) * mapSectors, d.z / mapAxial) + phase;
      size = vec3(cellStart, max(around, mapBore) * TAU / mapSectors, mapAxial);
      bore = mapBore - around;
    } else {
      float radius = length(d);
      float inclination = atan(around, d.z);
      float polar = min(inclination, 3.141592653589793 - inclination);
      float longitude = TAU / mapSectors, latitude = 3.141592653589793 / mapBands;
      q = vec3(radius / cellStart, (angle - mapTurn) / longitude, inclination / latitude) + phase;
      size = vec3(cellStart, max(around, mapBore * sin(mapCutoff)) * longitude, max(radius, mapBore) * latitude);
      bore = max(mapBore - radius, radius * sin(mapCutoff - polar));
    }
    r = d;
  }
  float thickness = gradeTarget == 0 ? gradeValue(p)
    : max(0.0, thicknessStart + (thicknessEnd - thicknessStart) * fraction);
#if FIELD_KIND == 3
  return honeycomb(q.xy, size.xy) - thickness / 2.0;
#elif FIELD_KIND == 4
  vec3 e = abs(q - floor(q + 0.5)) * size;
  return min(length(e.xy), min(length(e.yz), length(e.xz))) - thickness / 2.0;
#elif FIELD_KIND == 8
  {
    // src/beam-section.js beamSectionDistance: the neighbouring cells too, skipped where even
    // their nearest point cannot beat the distance so far.
    vec3 f = fract(q);
    float halfWidth = thickness / 2.0, halfDepth = halfWidth * sectionAspect;
    float corner = length(vec2(halfWidth, halfDepth));
    float nearest = sectionBeams(f, size, halfWidth);
    for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      if (x == 0 && y == 0 && z == 0) continue;
      vec3 g = f + vec3(x, y, z);
      float gap = length(max(vec3(0.0), max(-g, g - 1.0)) * size);
      float least = sectionShape == 2 ? gap - corner
        : sectionAspect >= 1.0 ? gap / sectionAspect - halfWidth : gap * sectionAspect - halfDepth;
      if (least < nearest) nearest = min(nearest, sectionBeams(g, size, halfWidth));
    }
    return max(nearest, bore);
  }
#elif FIELD_KIND == 5
  {
    vec3 f = fract(q);
    if (foldStruts) f = min(f, 1.0 - f);
    float nearest = strutsSquared(f, size);
#ifdef PERIODIC_STRUTS
    {
      for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        if (x == 0 && y == 0 && z == 0) continue;
        vec3 g = f + vec3(x, y, z);
        vec3 gap = max(vec3(0.0), max(-g, g - 1.0)) * size;
        if (dot(gap, gap) < nearest) nearest = min(nearest, strutsSquared(g, size));
      }
    }
#endif
    return max(sqrt(nearest) - thickness / 2.0, bore);
  }
#else
  vec3 a = q * TAU;
  vec3 sn = sin(a), cs = cos(a);
  float level = offset;
  bool levelSlopes = false;
  if (gradeTarget == 1) level = gradeValue(p);
  else if (offsetSlope != 0.0) {
    float along = p[offsetAxis] - offsetStart;
    level = offset + offsetSlope * clamp(along, 0.0, offsetSpan);
    levelSlopes = along >= 0.0 && along <= offsetSpan;
  }
  float signedDistance = surfaceDistance(kind, sn, cs, size, r, cell, level, levelSlopes);
  // A transition to another sheet along an axis (src/fields.js patternTransitionField): the two
  // signed distances blended by a smoothstep across the band.
#ifdef TRANSITION
  if (transitionKind >= 0) {
    float along = clamp((p[transitionAxis] - transitionStart) / transitionWidth, 0.0, 1.0);
    float weight = along * along * (3.0 - 2.0 * along);
    if (weight > 0.0) {
      float other = surfaceDistance(transitionKind, sn, cs, size, r, cell, level, levelSlopes);
      signedDistance = weight >= 1.0 ? other : (1.0 - weight) * signedDistance + weight * other;
    }
  }
#endif
  // A network is the side where f < level (src/fields.js): the signed distance, with no wall.
  float sheet = network ? signedDistance : abs(signedDistance) - thickness / 2.0;
  return max(sheet, bore);
#endif
}

#endif

#if FIELD_KIND == 9
ivec2 texelAt(int index) { return ivec2(index % ${is}, index / ${is}); }
// src/mesh.js meshBeamGraph: each beam's distance less its radius (its override, or the nominal
// diameter graded along X), the radius swollen towards the ends by the joint scale, and with a
// joint fillet the candidates within a fillet of the lowest folded smallest first with the smooth
// minimum (src/strut-joints.js foldJoints), so the result does not depend on the order the bins
// list the beams in (folding in list order showed seams where bins meet). Beams not listed for
// this bin are at least graphMargin away, so the value never exceeds it.
const int JOINT_CANDIDATES = 8;
float graphBeam(int beam, vec3 p, float nominal, float swell) {
  vec4 a = texelFetch(graphBeams, texelAt(2 * beam), 0);
  vec3 b = texelFetch(graphBeams, texelAt(2 * beam + 1), 0).xyz;
  vec3 d = b - a.xyz, q = p - a.xyz;
  float t = clamp(dot(q, d) / dot(d, d), 0.0, 1.0);
  float middle = 1.0 - 2.0 * t;
  float radius = (a.w > 0.0 ? 0.5 * a.w : nominal) * (1.0 + swell * middle * middle);
  return length(q - t * d) - radius;
}
float graphLattice(vec3 p) {
  ivec3 bin = ivec3(clamp(floor((p - graphOrigin) / graphBinSize), vec3(0.0), graphBinDims - 1.0));
  vec2 range = texelFetch(graphBins, bin, 0).rg;
  int start = int(range.x), count = int(range.y);
  float along = graphMaxX > graphMinX ? clamp((p.x - graphMinX) / (graphMaxX - graphMinX), 0.0, 1.0) : 0.0;
  float nominal = 0.5 * mix(graphDiameter, graphEndDiameter, along);
  float swell = jointScale - 1.0;
  float best = 1e20;
  for (int i = 0; i < graphMaxCount; i++) {
    if (i >= count) break;
    best = min(best, graphBeam(int(texelFetch(graphList, texelAt(start + i), 0).r), p, nominal, swell));
  }
  if (jointFillet > 0.0 && best < graphMargin) {
    // The candidates within a fillet of the lowest, sorted (at most JOINT_CANDIDATES; joints
    // with more beams that close are rare, and the extra ones change the value least).
    float sorted[JOINT_CANDIDATES];
    int kept = 0;
    for (int i = 0; i < graphMaxCount; i++) {
      if (i >= count) break;
      float value = graphBeam(int(texelFetch(graphList, texelAt(start + i), 0).r), p, nominal, swell);
      if (value >= best + jointFillet) continue;
      if (kept == JOINT_CANDIDATES && value >= sorted[JOINT_CANDIDATES - 1]) continue;
      int at = min(kept, JOINT_CANDIDATES - 1);
      while (at > 0 && sorted[at - 1] > value) { sorted[at] = sorted[at - 1]; at--; }
      sorted[at] = value;
      kept = min(kept + 1, JOINT_CANDIDATES);
    }
    float folded = sorted[0];
    for (int i = 1; i < JOINT_CANDIDATES; i++) {
      if (i >= kept || sorted[i] >= folded + jointFillet) break;
      float h = max(jointFillet - abs(folded - sorted[i]), 0.0) / jointFillet;
      folded = min(folded, sorted[i]) - h * h * jointFillet / 4.0;
    }
    best = folded;
  }
  return min(best, graphMargin);
}
#endif

// The lattice inside the part, negative in the material (src/thin-features.js implicitSurface).
float latticeTerm(vec3 p) {
#if FIELD_KIND == 9
  float value = graphLattice(p);
#else
  float value = lattice(p);
#endif
  if (shell > 0.0) value = min(value, -partTerm(p) - (gradeTarget == 2 ? gradeValue(p) : shell));
  return value;
}

#endif

float cutTerm(vec3 p) {
  return clipped ? -dot(vec4(p, 1.0), cutPlane) : -1e20;
}

#ifdef SAMPLED_FIELD
float field(vec3 p) { return max(gridValue(p), cutTerm(p)); }
int activeTerm(vec3 p) { return cutTerm(p) > gridValue(p) ? 2 : 1; }
float term(int which, vec3 p) { return which == 2 ? cutTerm(p) : gridValue(p); }
#else
float field(vec3 p) {
  return max(max(latticeTerm(p), partTerm(p)), cutTerm(p));
}

// Which of the three surfaces meet at p: 0 the lattice, 1 the part, 2 the section.
int activeTerm(vec3 p) {
  float lattice = latticeTerm(p), part = partTerm(p), cut = cutTerm(p);
  if (cut >= lattice && cut >= part) return 2;
  return part > lattice ? 1 : 0;
}

float term(int which, vec3 p) {
  if (which == 2) return cutTerm(p);
  if (which == 1) return partTerm(p);
  return latticeTerm(p);
}

#endif

void main() {
  // A perspective camera's rays all start at the camera. An orthographic camera's are parallel,
  // along its view direction (minus the view matrix's third row), each from the camera's plane.
  vec3 origin = cameraPosition;
  vec3 direction = normalize(vWorld - origin);
  if (isOrthographic) {
    direction = -normalize(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]));
    origin = vWorld - direction * dot(vWorld - cameraPosition, direction);
  }
  // Where the ray is inside the part's box.
  vec3 inverse = 1.0 / direction;
  vec3 t0 = (boxMin - origin) * inverse, t1 = (boxMax - origin) * inverse;
  vec3 near = min(t0, t1), far = max(t0, t1);
  float t = max(max(max(near.x, near.y), near.z), 0.0);
  float tEnd = min(min(far.x, far.y), far.z);
  if (t > tEnd) discard;
  vec3 extent = boxMax - boxMin;
#ifdef SAMPLED_FIELD
  float scale = gridStep * 4.0;
#else
  float scale = marchScale;
#endif
  float epsilon = 1e-4 * length(extent);
  // Field estimates are only first order (and trilinear between samples): step half the estimate,
  // never more than an eighth of a cell so a ray does not jump through a sheet, and never less than
  // a small step so grazing rays end. With longer steps (0.8 of the estimate, a quarter cell) rays
  // that only clip a thin piece of a sheet, where it meets the part's faces, stepped over it, and
  // the edges of the lattice showed as a ragged fringe against the background.
  float smallest = 2e-3 * scale;
  float longest = 0.125 * scale;
  bool hit = false;
  float tPrevious = t;
  for (int i = 0; i < marchSteps; i++) {
    vec3 p = origin + direction * t;
    float d = field(p);
    if (d < epsilon) { hit = true; break; }
    tPrevious = t;
    t += clamp(d * 0.5, smallest, longest);
    if (t > tEnd) break;
    // Out of steps: a ray grazing a surface, still within a few small steps of it, counts as a
    // hit; one still far from any surface (down a long open channel) shows nothing rather than
    // a made-up surface in empty space.
    if (i == marchSteps - 1) hit = field(origin + direction * t) < 4.0 * smallest;
  }
  if (!hit) discard;
  // A step can end anywhere up to its length past the surface, which shows as contour bands where
  // rays graze it: halve the last step until the surface is found within it.
  if (field(origin + direction * t) < 0.0) {
    float outside = tPrevious, inside = t;
    for (int i = 0; i < refineSteps; i++) {
      float middle = 0.5 * (outside + inside);
      if (field(origin + direction * middle) < 0.0) inside = middle; else outside = middle;
    }
    t = inside;
  }
  vec3 p = origin + direction * t;
  // The normal of the one surface the point is on, so a crease where the lattice meets the part
  // stays sharp instead of blending across the difference step. Sampled grids use a wider step.
  int which = activeTerm(p);
#ifdef SAMPLED_FIELD
  bool sampled = which == 1;
#else
  bool sampled = which == 1 && sampledPart;
#endif
  float h = sampled ? 0.5 * gridStep : max(1e-3 * scale, 2.0 * epsilon);
  // Central differences along each axis, in one loop (see marchSteps).
  vec3 normal = vec3(0.0);
  for (int i = 0; i < normalSamples; i++) {
    vec3 offset = vec3(0.0);
    offset[i / 2] = (i % 2 == 0 ? h : -h);
    normal[i / 2] += (i % 2 == 0 ? 1.0 : -1.0) * term(which, p + offset);
  }
  normal = normalize(normal);
  if (dot(normal, direction) > 0.0) normal = -normal;
  // Ambient occlusion, as Fidget's GPU renderer draws it: how much material is near the point
  // along its normal. Points deep in a lattice's channels get less of the fill light, so the
  // depth of the lattice reads at a glance.
  float occlusion = 1.0;
  if (ambientOcclusion) {
    float aoStep = 0.08 * scale, blocked = 0.0, weight = 1.0, most = 0.0;
    for (int i = 1; i <= occlusionSamples; i++) {
      float h = aoStep * float(i);
      blocked += weight * clamp(h - field(p + normal * h), 0.0, h);
      most += weight * h;
      weight *= 0.65;
    }
    occlusion = clamp(1.0 - 1.4 * blocked / most, 0.25, 1.0);
  }
  // The viewer's lights: a sky/ground fill and three directional lights.
  vec3 light = mix(groundColor, skyColor, 0.5 + 0.5 * normal.y) * occlusion;
  for (int i = 0; i < 3; i++) light += lightColors[i] * max(dot(normal, lightDirections[i]), 0.0) * mix(1.0, occlusion, 0.5);
  // Lambert, less the share the mesh material gives to its metal tint (metalness 0.16).
  gl_FragColor = vec4(baseColor * light * 0.84 / 3.14159265, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  vec4 clip = viewProjection * vec4(p, 1.0);
  gl_FragDepth = clamp(0.5 * clip.z / clip.w + 0.5, 0.0, 1.0);
}`;function gs({values:e,plan:t,distances:n}){let r=new be(e,...t.dims);return r.format=n?Vt:He,r.type=F,r.minFilter=r.magFilter=nt,r.wrapS=r.wrapT=r.wrapR=rn,r.unpackAlignment=1,r.needsUpdate=!0,r}var _s=new be(new Float32Array([1,1,1,1,1,1,1,1]),2,2,2);_s.format=He,_s.type=F,_s.needsUpdate=!0;function vs({hemisphere:e,directional:t,color:n,limits:r={}}){let{max2D:i=2048,max3D:a=256}=r,s={graphRadius:{value:0},boxMin:{value:new P},boxMax:{value:new P},anchor:{value:new P},phase:{value:new P},rotation:{value:new mt(1,0)},cellDimensions:{value:new P},gradeAxis:{value:-1},gradeLength:{value:1},cellStart:{value:8},cellSlope:{value:0},thicknessStart:{value:1.2},thicknessEnd:{value:1.2},offset:{value:0},offsetAxis:{value:0},offsetStart:{value:0},offsetSpan:{value:1},offsetSlope:{value:0},gradeTarget:{value:-1},gradeFrom:{value:0},gradeCenter:{value:new P},gradeUnit:{value:new P},gradeLengthAlong:{value:0},gradeRadius:{value:1},gradeStart:{value:0},gradeOuter:{value:0},gradeMinimum:{value:0},gradeMaximum:{value:0},ramp:{value:Array.from({length:ns},()=>new mt)},rampCount:{value:0},gradePath:{value:null},gradePathCount:{value:0},mapKind:{value:0},mapOrigin:{value:new P},mapSectors:{value:1},mapBands:{value:1},mapBore:{value:0},mapAxial:{value:1},mapCutoff:{value:0},mapTurn:{value:0},marchScale:{value:8},ambientOcclusion:{value:!0},marchSteps:{value:1500},refineSteps:{value:12},occlusionSamples:{value:5},normalSamples:{value:6},kind:{value:0},segments:{value:null},segmentCount:{value:0},sectionShape:{value:0},sectionAspect:{value:1},periodicStruts:{value:!1},foldStruts:{value:!1},sampledPart:{value:!1},grid:{value:_s},gridOrigin:{value:new P},gridStep:{value:1},gridDims:{value:new P(1,1,1)},shell:{value:0},network:{value:!1},transitionKind:{value:-1},transitionAxis:{value:0},transitionStart:{value:0},transitionWidth:{value:1},clipped:{value:!1},cutPlane:{value:new ae},graphBeams:{value:null},graphBins:{value:null},graphList:{value:null},graphOrigin:{value:new P},graphBinDims:{value:new P(1,1,1)},graphBinSize:{value:1},graphMargin:{value:1},graphMaxCount:{value:0},graphDiameter:{value:1},graphEndDiameter:{value:1},graphMinX:{value:0},graphMaxX:{value:0},jointScale:{value:1},jointFillet:{value:0},viewProjection:{value:new Ve},baseColor:{value:new qe(n)},lightDirections:{value:t.map(e=>e.position.clone().normalize())},lightColors:{value:t.map(e=>e.color.clone().multiplyScalar(e.intensity))},skyColor:{value:e.color.clone().multiplyScalar(e.intensity)},groundColor:{value:e.groundColor.clone().multiplyScalar(e.intensity)}},c=new Map;function l(e){let t=JSON.stringify(e),n=c.get(t);return n||(n=new Ot({glslVersion:o,uniforms:s,vertexShader:ms,fragmentShader:hs,defines:e,side:1}),c.set(t,n)),n}let u=l({SAMPLED_FIELD:1,FIELD_KIND:0}),d=new Tt(new lt(1,1,1),u);d.visible=!1,d.frustumCulled=!1,d.onBeforeRender=(e,t,n)=>{s.viewProjection.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)};let f,m,h;function g(e){e!==f&&(s.grid.value!==_s&&s.grid.value.dispose(),f=e,s.grid.value=e?gs(e):_s,e&&(s.gridOrigin.value.set(...e.plan.origin),s.gridStep.value=e.plan.step,s.gridDims.value.set(...e.plan.dims)))}let _,v,y=!1;function b(e,t,n){if(e===_&&n<=v)return y;_=e,v=n*1.25;for(let e of[`graphBeams`,`graphBins`,`graphList`])s[e].value?.dispose();s.graphBeams.value=s.graphBins.value=s.graphList.value=null;let r=i<is?0:is*Math.min(i,os/is),o=r?ps(e,t,v,{maxAxis:a,maxList:r}):null;if(y=!!o&&2*e.beams.length<=r,!y)return!1;let c=e=>Math.max(1,Math.ceil(e/is)),l=c(2*e.beams.length),u=new Float32Array(is*l*4);e.beams.forEach(([t,n],r)=>{u.set(e.nodes[t],8*r),u[8*r+3]=e.diameters?.[r]??0,u.set(e.nodes[n],8*r+4)});let d=new p(u,is,l,Yt,F);d.needsUpdate=!0;let f=new be(o.starts,...o.dims);f.format=Vt,f.type=F,f.minFilter=f.magFilter=nt,f.unpackAlignment=1,f.needsUpdate=!0;let m=c(o.list.length),h=new Float32Array(is*m);h.set(o.list);let g=new p(h,is,m,He,F);return g.needsUpdate=!0,s.graphBeams.value=d,s.graphBins.value=f,s.graphList.value=g,s.graphOrigin.value.set(...o.origin),s.graphBinDims.value.set(...o.dims),s.graphBinSize.value=o.binSize,s.graphMargin.value=o.margin,s.graphMaxCount.value=o.maxCount,!0}function x(e){if(e===m)return;m=e,s.segments.value?.dispose();let t=new Float32Array(e.beams.length*8);e.beams.forEach(([n,r],i)=>{t.set(e.nodes[n],8*i),t.set(e.nodes[r],8*i+4)});let n=new p(t,2*e.beams.length,1,Yt,F);n.needsUpdate=!0,s.segments.value=n,s.segmentCount.value=e.beams.length}function S(e,t){let n=[`x`,`y`,`z`].indexOf(e.tpmsOffsetGrade?.axis),r=n<0?0:t.max[n]-t.min[n];s.offsetAxis.value=Math.max(n,0),s.offsetStart.value=n<0?0:t.min[n],s.offsetSpan.value=r,s.offsetSlope.value=r>0?(e.tpmsOffsetGrade.end-(e.tpmsOffset??0))/r:0}function C(e,t){let n=e.radialThickness;if(s.gradeTarget.value=n?{offset:1,shell:2}[n.target]??0:-1,!n)return;let r=t.min.map((e,n)=>(e+t.max[n])/2);s.gradeFrom.value=n.surface===!0?2:+!!n.path,s.gradeRadius.value=n.radius,s.gradeStart.value=n.target===`offset`?e.tpmsOffset??0:n.target===`shell`?e.shell:e.thickness,s.gradeOuter.value=n.outer,s.gradeMinimum.value=n.minimum??(n.target===`offset`?-1e20:0),s.gradeMaximum.value=n.maximum??1e20;let i=n.ramp??[];if(s.rampCount.value=i.length,i.forEach(([e,t],n)=>s.ramp.value[n].set(e,t)),n.center){s.gradeCenter.value.set(...n.center.map((e,t)=>e+r[t]));let e=n.end?.map((e,t)=>e-n.center[t])??[0,0,0],t=Math.hypot(...e);s.gradeLengthAlong.value=t,s.gradeUnit.value.set(...e.map(e=>t?e/t:0))}n.path&&w(cs(e),r)}function w(e,t){let n=JSON.stringify([e,t]);if(n===h)return;h=n,s.gradePath.value?.dispose();let r=e.length-1,i=new Float32Array(Math.max(r,1)*8);for(let n=0;n<r;n++){let r=e[n+1].map((t,r)=>t-e[n][r]),a=Math.hypot(...r);i.set(e[n].map((e,n)=>e+t[n]),8*n),i.set([...r.map(e=>a?e/a:0),a],8*n+4)}let a=new p(i,2*Math.max(r,1),1,Yt,F);a.needsUpdate=!0,s.gradePath.value=a,s.gradePathCount.value=r}function T(e,t){let n=e.spherical??e.cylindrical;s.mapKind.value=e.spherical?2:+!!e.cylindrical,n&&(s.mapOrigin.value.set(...t.min.map((e,r)=>(e+t.max[r])/2+n.center[r])),s.mapSectors.value=n.sectors,s.mapBands.value=n.bands??1,s.mapBore.value=n.bore,s.mapAxial.value=n.axial??1,s.mapCutoff.value=(n.polarCutoff??0)*Math.PI/180,s.mapTurn.value=e.spherical?(e.rotationZ??0)*Math.PI/180:(e.rotationZ??0)/360);let r=e.cellDimensions?Math.min(...e.cellDimensions):Math.min(e.cell,s.cellStart.value+s.cellSlope.value*s.gradeLength.value);if(n)try{r=Math.min(r,Me(e,t).minimumSpacing)}catch{}s.marchScale.value=r}function E(e){let t=new P(...e.min),n=new P(...e.max);s.boxMin.value.copy(t),s.boxMax.value.copy(n),d.scale.copy(n.clone().sub(t).multiplyScalar(1.01).max(new P(.001,.001,.001))),d.position.copy(t.clone().add(n).multiplyScalar(.5))}return{mesh:d,showFormula(e,t,n){E(t),d.material=l(ds(e,n)),s.graphRadius.value=0,s.sampledPart.value=!n.box,g(n.box?null:n.grid);let r=(e.rotationZ??0)*Math.PI/180;s.rotation.value.set(Math.cos(r),Math.sin(r)),s.anchor.value.set(...D(e,t)),s.phase.value.set(...e.phase??[0,0,0]),s.cellDimensions.value.set(...e.cellDimensions??[0,0,0]);let i=[`x`,`y`,`z`].indexOf(e.gradient),a=i<0?1:t.max[i]-t.min[i];s.gradeAxis.value=i,s.gradeLength.value=a,s.cellStart.value=e.cell,s.cellSlope.value=i<0?0:(e.cellEnd-e.cell)/a,s.thicknessStart.value=e.thickness,s.thicknessEnd.value=i<0?e.thickness:e.thicknessEnd,s.offset.value=e.tpmsOffset??0,s.network.value=e.tpmsForm===`network`;let o=e.patternTransition;if(s.transitionKind.value=o&&!o.region?Qo[o.pattern]:-1,s.transitionKind.value>=0){let e=[`x`,`y`,`z`].indexOf(o.axis),n=t.max[e]-t.min[e];s.transitionAxis.value=e,s.transitionStart.value=t.min[e]+o.from*n,s.transitionWidth.value=(o.to-o.from)*n}s.shell.value=e.shell>0?e.shell:0;let c=e.cylindrical||e.spherical,u=e.beamSection;if(s.sectionShape.value=u?u.shape===`rectangle`?2:1:0,s.sectionAspect.value=u?.aspect??1,e.pattern in Qo&&!(c&&e.pattern===`cubic`)&&!u)s.kind.value=Qo[e.pattern];else{s.kind.value=$o;let t=et(e),n=!u&&e.pattern!==`custom`&&es.get(t);x(n||t),s.foldStruts.value=!!n,s.periodicStruts.value=!n&&(e.pattern===`custom`||!!c)}S(e,t),C(e,t),T(e,t)},showGraph(e,t,n,r){return b(r,t,fs(e,r.diameters))?(E(t),d.material=l(n.box?{FIELD_KIND:9}:{FIELD_KIND:9,SAMPLED_PART:1}),s.graphRadius.value=0,s.sampledPart.value=!n.box,g(n.box?null:n.grid),s.graphDiameter.value=e.diameter,s.graphEndDiameter.value=e.endDiameter??e.diameter,s.graphMinX.value=t.min[0],s.graphMaxX.value=t.max[0],s.jointScale.value=e.joints?.nodeScale??1,s.jointFillet.value=e.joints?.fillet??0,s.shell.value=0,s.gradeTarget.value=-1,s.marchScale.value=2*s.graphMargin.value,!0):!1},clearGrid(){g(null)},showSampled(e,t,n=0){s.graphRadius.value=n,E(e),d.material=u,s.sampledPart.value=!1,g(t)},section(e){s.clipped.value=!!e,e&&s.cutPlane.value.set(...e.normal.toArray(),e.constant)},dispose(){d.geometry.dispose();for(let e of c.values())e.dispose();c.clear(),g(null),s.segments.value?.dispose(),s.gradePath.value?.dispose();for(let e of[`graphBeams`,`graphBins`,`graphList`])s[e].value?.dispose()}}}var ys=[{name:`Top`,normal:[0,0,1],u:[1,0,0],v:[0,1,0]},{name:`Bottom`,normal:[0,0,-1],u:[1,0,0],v:[0,-1,0]},{name:`Front`,normal:[0,-1,0],u:[1,0,0],v:[0,0,1]},{name:`Back`,normal:[0,1,0],u:[-1,0,0],v:[0,0,1]},{name:`Right`,normal:[1,0,0],u:[0,1,0],v:[0,0,1]},{name:`Left`,normal:[-1,0,0],u:[0,-1,0],v:[0,0,1]}];function bs(e){let t=ys.find(t=>t.name===e);if(!t)throw Error(`No cube face called ${e}.`);let[n,r,i]=t.normal;if(i===0)return[n,r,i];let a=Math.hypot(1e-4,1);return[0,-1e-4/a,i/a]}function xs(e,t){let n=t/2,{u:r,v:i,normal:a}=e;return[r[0],r[1],r[2],0,-i[0],-i[1],-i[2],0,a[0],a[1],a[2],0,a[0]*n,a[1]*n,a[2]*n,1]}function Ss(e){let t=[];for(let n=0;n<3;n++)t.push(e[n*4],-e[n*4+1],e[n*4+2],0);return t.push(0,0,0,1),t}function Cs(e,t,{size:n=64}={}){let r=document.createElement(`div`);r.className=`view-cube`,r.setAttribute(`role`,`group`),r.setAttribute(`aria-label`,`View orientation. Click a face to look straight at it.`);let i=document.createElement(`div`);i.className=`view-cube-body`,i.style.width=i.style.height=`${n}px`;for(let e of ys){let r=document.createElement(`button`);r.type=`button`,r.className=`view-cube-face`,r.dataset.face=e.name,r.textContent=e.name,r.title=`${e.name} view`,r.style.width=r.style.height=`${n}px`,r.style.transform=`matrix3d(${xs(e,n).join(`,`)})`,r.addEventListener(`click`,()=>t(e.name)),i.append(r)}r.append(i),e.append(r);let a=``;return{element:r,update(e){let t=`matrix3d(${Ss(e).map(e=>+e.toFixed(5)).join(`,`)})`;t!==a&&(i.style.transform=a=t)},dispose(){r.remove()}}}function ws(e,{showAxes:t=!1,viewCube:n=!1,onFormulaError:r}={}){let i=new ya({antialias:!0,alpha:!0,powerPreference:`high-performance`});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setClearColor(0,0),i.localClippingEnabled=!0,i.toneMapping=4,i.toneMappingExposure=1.25,e.appendChild(i.domElement),i.domElement.setAttribute(`aria-label`,`Interactive 3D model. Drag to orbit, scroll to zoom, right-drag to pan.`);let a=new rt,o=new it(36,1,.01,1e4);o.up.set(0,0,1);let s=new st(-1,1,1,-1,.01,1e4);s.up.set(0,0,1);let c=1,l=o,u=new zo(l,i.domElement);u.minZoom=.05,u.maxZoom=40;let d=.09;u.enableDamping=!0,u.dampingFactor=d;let f=new Oe(0xf3ffe8,4478014,2.4);a.add(f);let p=new ht(0xf1ffdf,3.5);p.position.set(35,-45,65),a.add(p);let m=new ht(0xb0d4e8,1.7);m.position.set(-50,15,25),a.add(m);let h=new ht(0xd3e9a8,2.5);h.position.set(15,50,30),a.add(h);let g=i.getContext(),_=vs({hemisphere:f,directional:[p,m,h],color:0xb9d397,limits:{max2D:g.getParameter(g.MAX_TEXTURE_SIZE),max3D:g.getParameter(g.MAX_3D_TEXTURE_SIZE)}});a.add(_.mesh);let v=!1,y=!1,b=new Ut({color:0xb9d397,roughness:.49,metalness:.16,side:2}),x=new Ut({color:9677472,roughness:.65,metalness:.07,transparent:!0,opacity:.4,depthWrite:!1,side:2}),S=new Lt({vertexColors:!0,transparent:!0,opacity:.65,depthWrite:!1,side:2,toneMapped:!1}),w=new Lt({vertexColors:!0,side:2,toneMapped:!1}),T=new C;T.renderOrder=2;let E=new C;E.renderOrder=2;let D=!1,O=new Le(new P(0,0,-1),0),A=new C;a.add(A),a.add(T),a.add(E);let ee,j,te=new Lt({color:0xffb358,side:2,transparent:!0,opacity:.65,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1}),ne,M,N,ie,ae,oe,se,ce=`lattice`,le=!1,ue=50,de=bo.Z,fe=!1,pe,me=null,he=null,F,ge=new dt,_e=i.domElement,ve=null,I=Math.min(devicePixelRatio,2),ye={full:null,coarse:null,slow:!1,moving:!1,slowFrames:0,restore:null,switches:0},be=0,xe=0,Se=()=>globalThis.simplicitDiagnostics?.slowFrameMs??50;function Ce(){let t=e.clientWidth*e.clientHeight,n=y&&_.mesh.visible&&ye.moving?Math.min(I,Math.sqrt(6e5/Math.max(1,t))):M&&ye.coarse&&M.geometry===ye.coarse?1:I;i.getPixelRatio()!==n&&i.setPixelRatio(n)}function we(e){M&&ye.coarse&&M.geometry===ye.coarse!==e&&(M.geometry=e?ye.coarse:ye.full,Ce(),e&&ye.switches++)}function Te(){ye.restore=null,ye.moving=!1,ye.slowFrames=0;let e=!!(M&&ye.coarse&&M.geometry===ye.coarse);e&&we(!1);let t=i.getPixelRatio();Ce(),(e||i.getPixelRatio()!==t)&&L()}function L(){ve===null&&(be=performance.now(),ve=requestAnimationFrame(()=>{ve=null,xe=performance.now()-be,ye.moving&&ye.coarse&&!ye.slow&&(ye.slowFrames=xe>Se()?ye.slowFrames+1:0,ye.slowFrames>=2&&(ye.slow=!0)),ye.moving&&ye.slow&&we(!0),u.update(),i.render(a,l),Ze?.update(l.matrixWorldInverse.elements)}))}function De(){ye.moving=!0,Ce(),clearTimeout(ye.restore),ye.restore=setTimeout(Te,Math.max(180,3*xe)),L()}u.addEventListener(`change`,De),u.addEventListener(`end`,()=>{ye.slow&&(u.dampingFactor=.35)}),u.addEventListener(`start`,()=>{u.dampingFactor=d}),_e.addEventListener(`webglcontextrestored`,L);function ke(e){me=e,he=null,u.enabled=!e,_e.style.cursor=e?`crosshair`:``,nt()}_e.addEventListener(`pointerdown`,e=>{me&&e.button===0&&e.isPrimary&&(he=[e.clientX,e.clientY])}),_e.addEventListener(`pointercancel`,()=>{he=null}),_e.addEventListener(`pointerup`,e=>{let t=he;if(he=null,!me||!ne||!t||e.button!==0||!e.isPrimary||Math.hypot(e.clientX-t[0],e.clientY-t[1])>5)return;let n=_e.getBoundingClientRect(),r=new mt(2*(e.clientX-n.left)/n.width-1,1-2*(e.clientY-n.top)/n.height);l.updateMatrixWorld(),ge.setFromCamera(r,l);let i=ge.intersectObject(ne,!1).find(e=>!le||O.distanceToPoint(e.point)>=0);i&&me(i.point.toArray().map((e,t)=>e-(se.min[t]+se.max[t])/2),i.faceIndex)});function Ae(e,t,n,r){let i=new ze;return i.setAttribute(`position`,new ot(e,3)),t&&i.setIndex(new ot(t,1)),n?.length===e.length?i.setAttribute(`normal`,new ot(n,3)):i.computeVertexNormals(),r?i.boundingSphere=new ct(new P().fromArray(r.center),r.radius):i.computeBoundingSphere(),i}function je(e){e&&(a.remove(e),e.geometry.dispose())}let Me;function Ne(){Me&&(je(Me),Me.material.dispose(),Me=null,Re(`export`))}function Fe(e,t){if(Ne(),e){let n=new ze;n.setAttribute(`position`,new ot(e.positions,3)),e.indices&&n.setIndex(new ot(e.indices,1)),e.colors&&n.setAttribute(`color`,new ot(e.colors,3,!0));let r=new Ut({flatShading:!0,vertexColors:!!e.colors,side:2,clippingPlanes:le?[O]:[],wireframe:b.wireframe});Me=new Tt(n,r),Me.position.fromArray(t),Me.frustumCulled=!1,n.boundingSphere=new ct(new P,1/0),a.add(Me),Re(`export`)}nt()}let Ie=new Set;function Re(e){for(let t of Ie)try{t(e)}catch(e){console.error(`Overlay update failed:`,e)}}function Be(){Ne(),M&&(a.remove(M),Re(`lattice`)),ye.full?.dispose(),ye.coarse?.dispose(),Object.assign(ye,{full:null,coarse:null,slow:!1,slowFrames:0,switches:0}),M=null,Ce()}let Ve=()=>Pt.degToRad(o.fov)/2;function He(){let e=F?.bounds??se;return e?Math.max(...e.max.map((t,n)=>t-e.min[n])):0}function Ue(){let e=o.aspect;Object.assign(s,{left:-c*e,right:c*e,top:c,bottom:-c}),s.updateProjectionMatrix()}function We(){let e=o.position.clone().sub(u.target),t=e.length();c=t*Math.tan(Ve()),s.zoom=1;let n=He()||t;s.position.copy(u.target).addScaledVector(e.normalize(),Math.max(t,4*n)),s.near=o.near,s.far=Math.max(o.far,10*n),s.quaternion.copy(o.quaternion),Ue()}function Ge(){let e=s.position.clone().sub(u.target).normalize(),t=Pt.clamp(c/s.zoom/Math.tan(Ve()),u.minDistance,u.maxDistance);o.position.copy(u.target).addScaledVector(e,t),o.quaternion.copy(s.quaternion),o.updateProjectionMatrix()}function Ke(e){l=e,u.object=e,u.update(),De()}function Je(e){e!==l.isOrthographicCamera&&(e?(We(),Ke(s)):(Ge(),Ke(o)))}function Ye(){let e=He();if(!e)return;let t=e*.95/Math.tan(Ve())/Math.min(1,o.aspect);o.position.set(t*.8,-t,t*.7),o.near=e/1e3,o.far=e*200,o.updateProjectionMatrix(),u.target.set(0,0,0),u.minDistance=e*.15,u.maxDistance=e*30,l===s&&(o.lookAt(u.target),We()),u.update(),L()}function Xe(e){let t=new P(...bs(e)),n=l.position.distanceTo(u.target);l.position.copy(u.target).addScaledVector(t,n),l.lookAt(u.target),u.update(),De()}let Ze=n?Cs(e,Xe):null,Qe=new WeakSet,$e=new WeakSet,et=new Set;function tt(){let e=_.mesh.material;return Qe.has(e)?!0:(et.has(e)||$e.has(e)||(et.add(e),i.compileAsync(_.mesh,l,a).then(()=>{Qe.add(e)},t=>{$e.add(e),r?.(t)}).finally(()=>{et.delete(e),nt()})),!1)}function nt(){Me&&(Me.visible=!F&&!me&&(ce===`lattice`||ce===`overlay`)),e.toggleAttribute(`data-print-map`,!!Me?.visible),L(),T.visible=!1,E.visible=!1,ne&&D&&(ne.material=ce===`source`&&!F?w:x);let t=ce===`formula`&&v&&!F&&tt();if(_.mesh.visible=t,Ce(),ce===`formula`&&!F){for(let e of[M,j,ee,oe])e&&(e.visible=!1);ne&&(ne.visible=!t,x.opacity=.75),N&&(N.visible=!0)}else if(A.visible=!F,ie&&(ie.visible=!F),ae&&(ae.visible=!F),F){for(let e of[ne,M,N,j,ee,oe])e&&(e.visible=!1);F.box.visible=ce!==`lattice`||!F.mesh,x.opacity=ce===`source`||!F.mesh?.75:.12,F.mesh&&(F.mesh.visible=ce!==`source`)}else j&&(j.visible=ce===`source`||ce===`overlay`||!!me),T.visible=ce===`source`||ce===`overlay`||!!me,E.visible=T.visible,ee&&(ee.visible=!me&&(ce===`lattice`||ce===`overlay`)),oe&&(oe.visible=ce===`graph`&&!me),me&&ne?(ne.visible=!0,x.opacity=.75,M&&(M.visible=!1),N&&(N.visible=!0)):(ne&&(ne.visible=ce!==`lattice`||!M,x.opacity=ce===`graph`?.12:ce===`source`||!M?.75:.12),M&&(M.visible=!Me&&ce!==`source`&&ce!==`graph`),N&&(N.visible=ce!==`lattice`||!M))}function at(e,t,n=de,r=fe){de=n,fe=r,le=e,ue=t;let i=F?.bounds??se;if(i){let e=Co(i,n,t,r);O.normal.fromArray(e.normal),O.constant=e.constant}b.clippingPlanes=x.clippingPlanes=S.clippingPlanes=e?[O]:[],w.clippingPlanes=e?[O]:[];for(let t of[...T.children,...E.children])t.material.clippingPlanes=e?[O]:[];N&&(N.material.clippingPlanes=e?[O]:[]),oe&&(oe.material.clippingPlanes=e?[O]:[]),ee&&(ee.material.clippingPlanes=e?[O]:[]),Me&&(Me.material.clippingPlanes=e?[O]:[]),te.clippingPlanes=e?[O]:[],_.section(e?O:null);for(let t of A.children)t.material.clippingPlanes=e?[O]:[];L()}function ut(e,t){let n=F?.bounds;if(je(F?.box),je(F?.mesh),F=void 0,e){let n=new Tt(new lt(...e.max.map((t,n)=>t-e.min[n])),x);a.add(n),F={bounds:e,box:n},t&&(F.mesh=new Tt(Ae(t.positions,t.indices),b),a.add(F.mesh))}pe?.(F?.bounds??se,!!F),at(le,ue),nt(),n&&e&&!e.max.some((e,t)=>e!==n.max[t])||Ye()}function ft(e=[]){gt(T,e)}function pt(e=[]){gt(E,e)}function gt(e,t){for(let t of[...e.children])e.remove(t),t.geometry.dispose(),t.material.dispose();for(let{positions:n,color:r}of t){if(!n?.length)continue;let t=new ze;t.setAttribute(`position`,new ot(n,3));let i=te.clone();i.color.set(r),i.clippingPlanes=le?[O]:[];let a=new Tt(t,i);a.renderOrder=2,e.add(a)}nt()}function _t(e){ne&&(e?.length===ne.geometry.attributes.position.count*3?(ne.geometry.setAttribute(`color`,new ot(e,3)),D=!0):D&&=(ne.geometry.deleteAttribute(`color`),ne.material=x,!1),nt())}function vt(e,n,r,i){yt(),ft(),pt(),D=!1,je(ne),Be(),je(N),je(ie),N&&N.material.dispose(),ie&&ie.material.dispose(),_.clearGrid(),v=!1,se=n;let o=Ae(e,null,i?.normals,i);if(r){let t=new Float32Array(e.length),n=new qe(0xff833e),i=new qe(4360667),a=new qe;r.forEach((e,r)=>{a.lerpColors(n,i,Pt.clamp((e-.1)/.9,0,1));for(let e=0;e<6;e++)a.toArray(t,r*18+e*3)}),o.setAttribute(`color`,new ot(t,3))}ne=new Tt(o,r?S:x),a.add(ne);let s=i?new ze().setAttribute(`position`,new ot(i.edges,3)):new re(ne.geometry,25);s.boundingSphere=o.boundingSphere,N=new Pe(s,new k({color:9282177,transparent:!0,opacity:.3})),a.add(N);let c=Math.max(...se.max.map((e,t)=>e-se.min[t]));ie=new Ee(c*4,40,4874314,3426874),t&&(ae?.dispose(),ae&&a.remove(ae),ae=new St(c*.4),ae.position.fromArray(se.min),a.add(ae)),ie.rotation.x=Math.PI/2,ie.position.z=se.min[2]-c*.08,ie.material.transparent=!0,ie.material.opacity=.36,a.add(ie),pe?.(F?.bounds??se,!!F),at(le,ue),nt(),Ye(),Re(`source`)}function yt(e){if(je(j),j=null,!e?.length){L();return}let t=new ze;t.setAttribute(`position`,new ot(e,3)),j=new Tt(t,te),j.renderOrder=2,a.add(j),nt()}let bt=new ResizeObserver(()=>{let t=e.clientWidth,n=e.clientHeight;Ce(),i.setSize(t,n),o.aspect=t/n,o.updateProjectionMatrix(),Ue(),L()});bt.observe(e);function xt(){je(oe),oe?.material.dispose(),oe=null,L()}function Ct(e){Oo(A,e,se,le?O:null),L()}let wt=i.getContext(),Et=wt.getExtension(`WEBGL_debug_renderer_info`),Dt=String(Et?wt.getParameter(Et.UNMASKED_RENDERER_WEBGL):wt.getParameter(wt.RENDERER));return{overlay:{onGeometryChange(e){return Ie.add(e),()=>Ie.delete(e)},add(e){a.add(e),L()},remove(e){a.remove(e),L()},render:L,canvas:_e,bounds:()=>se,pick(e,t){let n=_e.getBoundingClientRect(),r=new mt(2*(e-n.left)/n.width-1,1-2*(t-n.top)/n.height);l.updateMatrixWorld(),ge.setFromCamera(r,l);let i=e=>{for(let t=e;t;t=t.parent)if(!t.visible)return!1;return!0},a=[Me,M,ne].filter(e=>e&&i(e)),o=ge.intersectObjects(a,!1).find(e=>!le||O.distanceToPoint(e.point)>=0);if(!o)return null;let s=o.face?o.face.normal.clone().transformDirection(o.object.matrixWorld).toArray():null;return{point:o.point.toArray(),normal:s,object:o.object===ne?`part`:o.object===Me?`export`:`lattice`}},pickObject(e,t,n){let r=_e.getBoundingClientRect(),i=new mt(2*(t-r.left)/r.width-1,1-2*(n-r.top)/r.height);return l.updateMatrixWorld(),ge.setFromCamera(i,l),ge.intersectObject(e,!1)[0]?.point.toArray()??null}},setPrintMap:Fe,watchSectionBounds(e){pe=e},graphicsAdapter:Dt,setSource:vt,setExperimental:ut,setSelectedFace:yt,setAnalysisFaces:ft,setSelectionFaces:pt,setSourceColors:_t,fit:Ye,section:at,setAnchorPick:ke,clearBeamGraph:xt,setRegions:Ct,setDeviationSegments(e=[],t=[]){if(je(ee),ee?.material.dispose(),ee=null,!e.length&&!t.length){L();return}let n=new Float32Array((e.length+t.length)*6),r=new Float32Array(n.length),i=0;for(let[a,o]of[[e,0xff9b50],[t,5819135]]){let e=new qe(o);for(let{point:t,nearest:o}of a)n.set(t,i),n.set(o,i+3),e.toArray(r,i),e.toArray(r,i+3),i+=6}let o=new ze;o.setAttribute(`position`,new ot(n,3)),o.setAttribute(`color`,new ot(r,3)),ee=new Pe(o,new k({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,clippingPlanes:le?[O]:[]})),ee.renderOrder=3,a.add(ee),nt()},setBeamGraph(e){xt();let t=new ze;t.setAttribute(`position`,new ot(e,3)),oe=new Pe(t,new k({color:0xc8ff83})),oe.material.clippingPlanes=le?[O]:[],a.add(oe),nt()},dispose(){ut(),yt(),te.dispose(),Ct([]),bt.disconnect(),ve!==null&&cancelAnimationFrame(ve),u.removeEventListener(`change`,De),clearTimeout(ye.restore),Be(),_e.removeEventListener(`webglcontextrestored`,L),u.dispose(),Ze?.dispose(),_.dispose();for(let e of[ne,M,N,ie,oe,ee])je(e);ee?.material.dispose(),oe?.material.dispose(),N?.material.dispose(),ie?.material.dispose(),ae?.dispose(),x.dispose(),S.dispose(),ft(),w.dispose(),b.dispose(),i.dispose(),i.forceContextLoss(),_e.remove()},setLattice(e,t,n,r){if(Be(),ye.full=Ae(e,t,n),r?.length){ye.coarse=new ze;for(let e of[`position`,`normal`])ye.coarse.setAttribute(e,ye.full.getAttribute(e));ye.coarse.setIndex(new ot(r,1)),ye.coarse.boundingSphere=ye.full.boundingSphere}M=new Tt(ye.full,b),a.add(M),nt(),Re(`lattice`)},sourceColorsShown:()=>!!(ne&&ne.material===w),detail(){return{coarseAvailable:!!ye.coarse,coarseShown:!!(M&&M.geometry===ye.coarse),coarseTriangles:ye.coarse?ye.coarse.index.count/3:0,slow:ye.slow,switches:ye.switches}},setView(e){ce=e,nt()},setProjection:Je,orthographic:()=>l===s,viewDirection:()=>l.position.clone().sub(u.target).normalize().toArray(),lookFrom:Xe,showFormula(e,t){se&&(y=!1,_.showFormula(e,se,t),v=!0,nt())},showGraph(e,t,n){return!se||!_.showGraph(e,se,t,n)?!1:(y=!0,v=!0,nt(),!0)},showSampledField(e,t,n=!1){se&&(y=n,_.showSampled(se,e,t),v=!0,nt())},hideFormula(){v=!1,nt()},formulaCompiling:()=>et.has(_.mesh.material),timeFrames(e=20){let t=i.getContext(),n=new Uint8Array(4),r=performance.now();for(let r=0;r<e;r++)i.render(a,l),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n);return(performance.now()-r)/e},wireframe(e){b.wireframe=e,Me&&(Me.material.wireframe=e),L()},clearLattice(){Be(),nt()}}}function Ts(e,t){let{surface:n,min:r,max:i,uv:a}=e??{};if(!n||!Array.isArray(r)||!Array.isArray(i)||r.length!==2||i.length!==2||!r.every((e,t)=>Number.isFinite(e)&&Number.isFinite(i[t])&&i[t]>e)||!Array.isArray(a)||a.length!==6*t||!a.every(Number.isFinite)||n.reversed!==void 0&&typeof n.reversed!=`boolean`)throw Error(`Invalid STEP face surface metadata.`);if(Es(n),e.trimLines!==void 0&&(!Array.isArray(e.trimLines)||!e.trimLines.length||e.trimLines.length%4||!e.trimLines.every(Number.isFinite)))throw Error(`Invalid STEP face trim segments.`);if(e.trimCircles!==void 0&&(!Array.isArray(e.trimCircles)||!e.trimCircles.length||e.trimCircles.length%5||!e.trimCircles.every(Number.isFinite)))throw Error(`Invalid STEP face circular trim edges.`)}function Es({type:e,origin:t,xDirection:n,axis:r,radius:i,semiAngle:a=0,reversed:o=!1}){if(![`plane`,`cylinder`,`cone`].includes(e)||e===`cylinder`&&!(Number.isFinite(i)&&i>0)||e===`cone`&&!(Number.isFinite(i)&&i>=0&&Math.abs(a)>0&&Math.abs(a)<Math.PI/2)||![t,n,r].every(e=>e?.length===3&&e.every(Number.isFinite)))throw Error(`Invalid elementary CAD surface.`);let s=new P(...t),c=new P(...r).normalize(),l=new P(...n).normalize();if(!c.lengthSq()||!l.lengthSq()||Math.abs(c.dot(l))>1e-8)throw Error(`Invalid CAD surface frame.`);let u=c.clone().cross(l).normalize();return l.crossVectors(u,c),(t,n)=>{let r=s.clone(),d=l.clone(),f=u.clone();if(e===`plane`)r.addScaledVector(l,t).addScaledVector(u,n);else{let o=e===`cone`?Math.sin(a):0,s=e===`cone`?Math.cos(a):1,p=i+n*o,m=l.clone().multiplyScalar(Math.cos(t)).addScaledVector(u,Math.sin(t));r.addScaledVector(m,p).addScaledVector(c,n*s),d=l.clone().multiplyScalar(-p*Math.sin(t)).addScaledVector(u,p*Math.cos(t)),f=c.clone().multiplyScalar(s).addScaledVector(m,o)}let p=d.clone().cross(f).normalize().multiplyScalar(o?-1:1);return{point:r.toArray(),du:d.toArray(),dv:f.toArray(),normal:p.toArray()}}}function Ds(e,t,n){return 1e-12*Math.max(1,e.radius,Math.abs(t[1]),Math.abs(n[1]))}function Os(e,t,n){return e.radius+Math.min(t[1]*Math.sin(e.semiAngle),n[1]*Math.sin(e.semiAngle))}function ks(e,t,n){if(e?.type===`cone`){let r=Os(e,t,n);if(r<=Ds(e,t,n))return 0;if(!e.reversed)return r/Math.cos(e.semiAngle)}return e?.type===`cylinder`&&!e.reversed?e.radius:1/0}var As=[`#ffb358`,`#58caff`,`#c792ea`,`#7be0a0`,`#ff7f9c`,`#e6c07b`,`#8fa8ff`,`#5ee0d8`],js=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ms=e=>Math.hypot(e[0],e[1],e[2]),Ns=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]);function Ps(e){let t=e=>Math.round(e*1e4)/1e4,n=Ms(e.normal);return{centroid:e.centroid.map(t),normal:n>1e-9?e.normal.map(e=>t(e/n)):[0,0,0],area:t(e.area)}}var Fs=Math.cos(10*Math.PI/180);function Is(e){return Math.max(.05,.02*e)}function Ls(e,t,n){let r=Is(n),i=[];e.refs.forEach((e,n)=>{let a=Ms(e.normal)>.5;t.forEach((t,o)=>{let s=Ns(e.centroid,t.centroid);if(s>r)return;let c=Ms(t.normal)>.5;if(a!==c||a&&js(e.normal,t.normal)<Fs)return;let l=t.area/Math.max(e.area,1e-12);l<.8||l>1.25||i.push({r:n,f:o,cost:s/r+Math.abs(Math.log(l))})})}),i.sort((e,t)=>e.cost-t.cost);let a=new Set,o=new Set,s=[];for(let{r:e,f:t}of i)a.has(e)||o.has(t)||(a.add(e),o.add(t),s.push(t));return{faces:s.sort((e,t)=>e-t),lost:e.refs.length-a.size}}function Rs(e,t=`selection`){for(let n=1;;n++)if(!e.some(e=>e.name===`${t} ${n}`))return`${t} ${n}`}function zs(e){if(!Array.isArray(e))throw Error(`Invalid named selections.`);let t=new Set;for(let n of e){let e=e=>Array.isArray(e)&&e.length===3&&e.every(Number.isFinite);if(typeof n?.name!=`string`||!n.name.trim()||n.name.length>80)throw Error(`A named selection needs a name.`);if(t.has(n.name))throw Error(`Two named selections are called "${n.name}".`);if(t.add(n.name),typeof n.color!=`string`||!/^#[0-9a-f]{6}$/i.test(n.color))throw Error(`Selection "${n.name}" has an invalid colour.`);if(!Array.isArray(n.refs)||!n.refs.every(t=>e(t?.centroid)&&e(t?.normal)&&Number.isFinite(t?.area)&&t.area>=0))throw Error(`Selection "${n.name}" has invalid faces.`)}return e}function Bs(e){let t=[];for(let n of e.matchAll(/\bfaces\(\s*(["'])((?:\\.|(?!\1).)*)\1\s*\)/g))t.includes(n[2])||t.push(n[2]);return t}function Vs(e,t,n){let r=JSON.stringify(n);return e.replace(/\bfaces\(\s*(["'])((?:\\.|(?!\1).)*)\1\s*\)/g,(e,n,i)=>i===t?`faces(${r})`:e)}var Hs=/\.stl$/i;function Us(e){return typeof e==`string`&&e.length>0&&e.length<=120&&!/[\\/\u0000-\u001f]/.test(e)&&e.trim()===e}function Ws(e){if(!Array.isArray(e)||e.length>32)throw Error(`Invalid script files.`);let t=new Set;for(let n of e){if(!n||!Us(n.name)||t.has(n.name))throw Error(`Invalid script file name.`);t.add(n.name);let e=n.text??n.base64;if(typeof e!=`string`||n.text!==void 0==(n.base64!==void 0)||e.length>112e5)throw Error(`Invalid script file ${n.name}.`)}}function Gs(e){if(!e||typeof e.code!=`string`||e.code.length>1e6||(e.files!==void 0&&Ws(e.files),e.generated!==void 0&&typeof e.generated!=`boolean`))throw Error(`Invalid project script.`);e.selections!==void 0&&zs(e.selections)}function Ks(e){let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function qs(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}async function Js(e){if(e.size>8e6)throw Error(`${e.name} is over 8 MB, too large to keep with a script.`);let t=e.name.replace(/[\\/\u0000-\u001f]/g,`_`).trim().slice(-120)||`file`;return Hs.test(t)?{name:t,base64:Ks(new Uint8Array(await e.arrayBuffer()))}:{name:t,text:await e.text()}}var Ys=e=>e.text===void 0?Math.floor(e.base64.length*3/4):new TextEncoder().encode(e.text).length;function Xs(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if(e.length>=84){let n=t.getUint32(80,!0);if(84+n*50===e.length){let e=Array(n*9);for(let r=0;r<n;r++)for(let n=0;n<9;n++)e[r*9+n]=t.getFloat32(84+r*50+12+n*4,!0);return e}}let n=new TextDecoder().decode(e),r=[];for(let e of n.matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/gi))r.push(...e.slice(1,4).map(Number));if(!r.length||r.length%9||!r.every(Number.isFinite))throw Error(`This is not an STL file this studio can read.`);return Array.from(new Float32Array(r))}var Zs={maximumOverhang:45,minimumWall:.8,minimumDrain:2.5,minimumHole:null};function Qs(e={}){let t={...Zs,...e};if(t.minimumHole!==null&&(!Number.isFinite(t.minimumHole)||t.minimumHole<=0))throw RangeError(`Enter a positive minimum hole diameter in mm.`);if(!Number.isFinite(t.minimumDrain)||t.minimumDrain<=0)throw RangeError(`Enter a positive minimum drain diameter in mm.`);if(!Number.isFinite(t.minimumWall)||t.minimumWall<=0)throw RangeError(`Enter a positive minimum wall in mm.`);if(!Number.isFinite(t.maximumOverhang)||t.maximumOverhang<0||t.maximumOverhang>90)throw RangeError(`Choose an overhang limit between 0 and 90 degrees.`);return t}var $s=Object.freeze({custom:Object.freeze(Qs()),resin:Object.freeze({minimumWall:1,minimumHole:.5,maximumOverhang:80,minimumDrain:4}),polymer:Object.freeze({minimumWall:.7,minimumHole:1.5,maximumOverhang:90,minimumDrain:5}),metal:Object.freeze({minimumWall:.5,minimumHole:1.5,maximumOverhang:45,minimumDrain:5}),filament:Object.freeze({minimumWall:.8,minimumHole:2,maximumOverhang:45,minimumDrain:2})});function ec(e){if(e===void 0)return;if(e?.version!==1||typeof e.preset!=`string`||!Object.hasOwn($s,e.preset))throw Error(`Unknown print check preset or version.`);let{preset:t,buildDirection:n=[0,0,1],edits:r={}}=e;if(!Array.isArray(n)||n.length!==3||!n.every(Number.isFinite)||!Math.hypot(...n)||!Number.isFinite(Math.hypot(...n)))throw Error(`Invalid build direction.`);if(!r||typeof r!=`object`||Array.isArray(r))throw Error(`Invalid preset edits.`);for(let[e,n]of Object.entries(r))if(!Object.hasOwn($s[t],e)||!Number.isFinite(n)||(e===`maximumOverhang`?n<0||n>90:n<=0))throw Error(`Invalid process limit.`);return{version:1,preset:t,buildDirection:[...n],edits:{...r}}}function tc(e){let t=ec(e);return t?Qs({...$s[t.preset],...t.edits}):Qs()}Object.freeze({youngsModulus:2e3,poissonRatio:.35});function nc(e,t){if(!e||typeof e!=`object`)throw Error(`Invalid load case.`);let{held:n,loaded:r,force:i,youngsModulus:a,poissonRatio:o,faceAngle:s,spacing:c}=e,l=e=>Array.isArray(e)&&e.every((n,r)=>Number.isSafeInteger(n)&&n>=0&&(t===void 0||n<t)&&e.indexOf(n)===r);if(!l(n)||!l(r))throw Error(`The load case names faces the part does not have.`);if(n.some(e=>r.includes(e)))throw Error(`A face can be fixed or loaded, not both.`);if(!Array.isArray(i)||i.length!==3||!i.every(Number.isFinite))throw Error(`The load case force needs three finite components.`);if(!(a>0)||!(o>-1&&o<.5))throw Error(`The load case material is invalid.`);if(s!==void 0&&!(s>0&&s<=180))throw Error(`The load case face angle is invalid.`);if(c!==void 0&&!(c>0))throw Error(`The load case grid spacing is invalid.`)}var rc=24,ic=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]],ac=243;function oc(){return ic.map(e=>{let t=new Float64Array(576);for(let n=0;n<8;n++){let r=[0,1,2].map(t=>(e[t]+ic[n][t])/2);for(let e=0;e<8;e++){let i=1;for(let t=0;t<3;t++)i*=ic[e][t]?r[t]:1-r[t];if(i)for(let r=0;r<3;r++)t[(3*n+r)*rc+3*e+r]=i}}return t})}function sc(e,t,n,r,i){for(let n=0;n<rc;n++)for(let r=0;r<rc;r++){let a=0;for(let i=0;i<rc;i++)a+=t[n*rc+i]*e[i*rc+r];i[n*rc+r]=a}for(let t=0;t<rc;t++)for(let a=0;a<rc;a++){let o=0;for(let n=0;n<rc;n++)o+=e[n*rc+t]*i[n*rc+a];r[t*rc+a]+=n*o}}function cc(e){return e.map(e=>Math.ceil(e/2))}function lc(e){let t=[],n=[];for(let r=0;r<e;r++)r%2==0?(t.push([r/2]),n.push([1])):(t.push([(r-1)/2,(r+1)/2]),n.push([.5,.5]));return{nodes:t,weights:n}}function uc(e){let t=e.map(e=>e+1);return{elementDims:e,nodeDims:t,count:t[0]*t[1]*t[2],axes:t.map(lc)}}function dc(e,t,n){let[r,i,a]=e.nodeDims,o=e.stencil;for(let e=0,s=0;e<a;e++)for(let c=0;c<i;c++)for(let l=0;l<r;l++,s++){let u=0,d=0,f=0,p=s*ac;for(let n=-1;n<=1;n++){let s=e+n;if(!(s<0||s>=a))for(let e=-1;e<=1;e++){let a=c+e;if(!(a<0||a>=i))for(let c=-1;c<=1;c++){let m=l+c;if(m<0||m>=r)continue;let h=p+9*(c+1+3*(e+1)+9*(n+1)),g=3*(m+r*(a+i*s)),_=t[g],v=t[g+1],y=t[g+2];u+=o[h]*_+o[h+1]*v+o[h+2]*y,d+=o[h+3]*_+o[h+4]*v+o[h+5]*y,f+=o[h+6]*_+o[h+7]*v+o[h+8]*y}}}n[3*s]=u,n[3*s+1]=d,n[3*s+2]=f}return n}function fc(e,t,n){let r=oc(),i=e.elementMatrix,a=r.map(e=>{let t=new Float64Array(576);return sc(e,i,1,t,new Float64Array(576)),t}),[o,s,c]=e.dims,[l,u,d]=n.elementDims,[f,p]=n.nodeDims,m=new Float64Array(n.count*ac),h=new Float64Array(576),g=new Float64Array(576),_=new Float64Array(576),v=new Int32Array(rc),y=new Int32Array(8);for(let n=0;n<d;n++)for(let d=0;d<u;d++)for(let u=0;u<l;u++){h.fill(0);let l=!1;for(let f=0;f<8;f++){let[p,m,y]=ic[f],b=2*u+p,x=2*d+m,S=2*n+y;if(b>=o||x>=s||S>=c)continue;let C=e.stiffness[b+o*(x+s*S)];if(!C)continue;l=!0;let w=b+e.nodeDims[0]*(x+e.nodeDims[1]*S),T=!1;for(let n=0;n<8;n++){let r=3*(w+e.offsets[n]);for(let e=0;e<3;e++)v[3*n+e]=r+e,T||=t[r+e]===1}if(T){for(let e=0;e<rc;e++)for(let n=0;n<rc;n++)g[e*rc+n]=t[v[e]]||t[v[n]]?0:i[e*rc+n];sc(r[f],g,C,h,_)}else{let e=a[f];for(let t=0;t<e.length;t++)h[t]+=C*e[t]}}if(l){for(let e=0;e<8;e++){let[t,r,i]=ic[e];y[e]=u+t+f*(d+r+p*(n+i))}for(let e=0;e<8;e++)for(let t=0;t<8;t++){let n=ic[t][0]-ic[e][0]+1+3*(ic[t][1]-ic[e][1]+1)+9*(ic[t][2]-ic[e][2]+1),r=y[e]*ac+9*n;for(let n=0;n<3;n++)for(let i=0;i<3;i++)m[r+3*n+i]+=h[(3*e+n)*rc+3*t+i]}}}return m}function pc(e,t,n){let r=e.elementMatrix,[i,a]=e.dims,o=new Float64Array(n.count*ac),s=new Int32Array(8);for(let n=0;n<e.elementCount;n++){let c=e.stiffness[n];if(!c)continue;let l=n%i,u=Math.floor(n/i)%a,d=Math.floor(n/(i*a)),f=l+e.nodeDims[0]*(u+e.nodeDims[1]*d);for(let t=0;t<8;t++)s[t]=f+e.offsets[t];for(let e=0;e<8;e++)for(let n=0;n<8;n++){let i=ic[n][0]-ic[e][0]+1+3*(ic[n][1]-ic[e][1]+1)+9*(ic[n][2]-ic[e][2]+1),a=s[e]*ac+9*i;for(let i=0;i<3;i++)if(!t[3*s[e]+i])for(let l=0;l<3;l++)t[3*s[n]+l]||(o[a+3*i+l]+=c*r[(3*e+i)*rc+3*n+l])}}return o}function mc(e,t){let[n,r,i]=e.nodeDims,[a,o]=t.nodeDims,s=e.axes,c=e.stencil,l=new Float64Array(t.count*ac),u=[],d=[],f=[],p=[],m=(e,t,n,r,i)=>{r.length=0,i.length=0;let[a,o,c]=s;for(let s=0;s<c.nodes[n].length;s++)for(let l=0;l<o.nodes[t].length;l++)for(let u=0;u<a.nodes[e].length;u++)r.push([a.nodes[e][u],o.nodes[t][l],c.nodes[n][s]]),i.push(a.weights[e][u]*o.weights[t][l]*c.weights[n][s])};for(let e=0,t=0;e<i;e++)for(let i=0;i<r;i++)for(let r=0;r<n;r++,t++){let n=t*ac;m(r,i,e,u,d);for(let t=0;t<27;t++){let s=n+9*t,h=!1;for(let e=0;e<9;e++)if(c[s+e]){h=!0;break}if(h){m(r+t%3-1,i+Math.floor(t/3)%3-1,e+Math.floor(t/9)-1,f,p);for(let e=0;e<u.length;e++){let[t,n,r]=u[e],i=(t+a*(n+o*r))*ac;for(let a=0;a<f.length;a++){let[o,u,m]=f[a],h=o-t+1+3*(u-n+1)+9*(m-r+1),g=d[e]*p[a],_=i+9*h;for(let e=0;e<9;e++)l[_+e]+=g*c[s+e]}}}}}return l}function hc(e,t,n,r,i){let[a,o,s]=e.nodeDims,[c,l]=t.nodeDims,[u,d,f]=e.axes;for(let e=0,t=0;e<s;e++)for(let s=0;s<o;s++)for(let o=0;o<a;o++,t++){let a=0,p=0,m=0;for(let t=0;t<f.nodes[e].length;t++)for(let r=0;r<d.nodes[s].length;r++)for(let i=0;i<u.nodes[o].length;i++){let h=u.weights[o][i]*d.weights[s][r]*f.weights[e][t],g=3*(u.nodes[o][i]+c*(d.nodes[s][r]+l*f.nodes[e][t]));a+=h*n[g],p+=h*n[g+1],m+=h*n[g+2]}let h=3*t;i[h]||(r[h]+=a),i[h+1]||(r[h+1]+=p),i[h+2]||(r[h+2]+=m)}}function gc(e,t,n,r,i){r.fill(0);let[a,o,s]=e.nodeDims,[c,l]=t.nodeDims,[u,d,f]=e.axes;for(let e=0,t=0;e<s;e++)for(let i=0;i<o;i++)for(let o=0;o<a;o++,t++){let a=3*t,s=n[a],p=n[a+1],m=n[a+2];if(s||p||m)for(let t=0;t<f.nodes[e].length;t++)for(let n=0;n<d.nodes[i].length;n++)for(let a=0;a<u.nodes[o].length;a++){let h=u.weights[o][a]*d.weights[i][n]*f.weights[e][t],g=3*(u.nodes[o][a]+c*(d.nodes[i][n]+l*f.nodes[e][t]));r[g]+=h*s,r[g+1]+=h*p,r[g+2]+=h*m}}for(let e=0;e<r.length;e++)i[e]&&(r[e]=0)}function _c(e,t,n,r=20){let i=new Float64Array(n),a=new Float64Array(n);for(let e=0;e<n;e++)i[e]=t[e]?1+.37*Math.sin(1.7*e+.3):0;let o=0;for(let s=0;s<r;s++){let r=0;for(let e=0;e<n;e++)r+=i[e]*i[e];if(r=Math.sqrt(r),!r)return 1;for(let e=0;e<n;e++)i[e]/=r;e(i,a);for(let e=0;e<n;e++)a[e]*=t[e];let s=0;for(let e=0;e<n;e++)s+=i[e]*a[e];o=s,[i,a]=[a,i]}return o}function vc(e){let t=Array.from({length:rc},(t,n)=>1/Math.sqrt(e[n*25])),n=new Float64Array(rc).fill(1),r=new Float64Array(rc),i=0;for(let a=0;a<500;a++){for(let i=0;i<rc;i++){let a=0;for(let r=0;r<rc;r++)a+=t[i]*e[i*rc+r]*t[r]*n[r];r[i]=a}let a=Math.hypot(...r);i=a/Math.hypot(...n);for(let e=0;e<rc;e++)n[e]=r[e]/a}return i}function yc(e){let t=3*e.count,n=[];for(let r=0;r<t;r++)e.held[r]||n.push(r);let r=n.length,i=new Int32Array(t).fill(-1);n.forEach((e,t)=>{i[e]=t});let a=new Float64Array(r*r),[o,s]=e.nodeDims;for(let t=0;t<r;t++){let c=n[t],l=Math.floor(c/3),u=c%3,d=l%o,f=Math.floor(l/o)%s,p=Math.floor(l/(o*s));for(let n=0;n<27;n++){let c=d+n%3-1,m=f+Math.floor(n/3)%3-1,h=p+Math.floor(n/9)-1;if(c<0||m<0||h<0||c>=o||m>=s||h>=e.nodeDims[2])continue;let g=c+o*(m+s*h);for(let o=0;o<3;o++){let s=i[3*g+o];s>=0&&(a[t*r+s]=e.stencil[l*ac+9*n+3*u+o])}}}let c=0;for(let e=0;e<r;e++)c=Math.max(c,a[e*r+e]);let l=new Uint8Array(r);for(let e=0;e<r;e++){let t=a[e*r+e];for(let n=0;n<e;n++)t-=a[e*r+n]**2;if(!(t>c*1e-13)){l[e]=1;for(let t=e;t<r;t++)a[t*r+e]=0;continue}let n=Math.sqrt(t);a[e*r+e]=n;for(let t=e+1;t<r;t++){let i=a[t*r+e];for(let n=0;n<e;n++)i-=a[t*r+n]*a[e*r+n];a[t*r+e]=i/n}}let u=new Float64Array(r);return(e,t)=>{for(let t=0;t<r;t++){if(l[t]){u[t]=0;continue}let i=e[n[t]];for(let e=0;e<t;e++)i-=a[t*r+e]*u[e];u[t]=i/a[t*r+t]}for(let e=r-1;e>=0;e--){if(l[e]){u[e]=0;continue}let t=u[e];for(let n=e+1;n<r;n++)t-=a[n*r+e]*u[n];u[e]=t/a[e*r+e]}t.fill(0);for(let e=0;e<r;e++)t[n[e]]=u[e]}}function bc(e,t){let n=3*e.count;e.inverse=new Float64Array(n);for(let r=0;r<n;r++){let n=t(r);e.held[r]||!(n>0)?e.held[r]=1:e.inverse[r]=1/n}e.x=new Float64Array(n),e.b=new Float64Array(n),e.r=new Float64Array(n)}function xc(e,{multiply:t,diagonal:n,held:r,coarsestDofs:i=500}){let a={...uc(e.dims),held:Uint8Array.from(r)};bc(a,e=>n[e]),a.apply=(e,n)=>{t(e,n);for(let e=0;e<n.length;e++)a.held[e]&&(n[e]=0)},a.omega=4/(3*vc(e.elementMatrix));let o=[a];for(;3*o.at(-1).count>i;){let t=o.at(-1),n=uc(cc(t.elementDims));if(n.count>=t.count)break;n.stencil=o.length===1?fc(e,a.held,n):mc(t,n),n.held=new Uint8Array(3*n.count),bc(n,e=>n.stencil[Math.floor(e/3)*ac+117+e%3*4]),n.apply=(e,t)=>{dc(n,e,t);for(let e=0;e<t.length;e++)n.held[e]&&(t[e]=0)},n.omega=4/(3*1.1*_c(n.apply,n.inverse,3*n.count)),o.push(n)}let s=o.at(-1);s.stencil??=pc(e,a.held,a),s.solve=yc(s);let c=(e,t,n)=>{let r=o[e];if(e===o.length-1){r.solve(t,n);return}let{inverse:i,omega:a,r:s}=r,l=t.length;for(let e=0;e<l;e++)n[e]=a*i[e]*t[e];r.apply(n,s);for(let e=0;e<l;e++)s[e]=t[e]-s[e];let u=o[e+1];gc(r,u,s,u.b,u.held),c(e+1,u.b,u.x),hc(r,u,u.x,n,r.held),r.apply(n,s);for(let e=0;e<l;e++)n[e]+=a*i[e]*(t[e]-s[e])};return{levels:o.length,hierarchy:o,coarsestDofs:3*s.count,apply(e,t){return c(0,e,t),t}}}var Sc=3,Cc=8,wc=24,Tc=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];function Ec({youngsModulus:e,poissonRatio:t}={}){if(!Number.isFinite(e)||e<=0)throw Error(`Enter a Young’s modulus above 0 MPa.`);if(!Number.isFinite(t)||t<=-1||t>=.5)throw Error(`Enter a Poisson ratio greater than −1 and less than 0.5.`)}var Dc=Object.freeze([`incompatible`,`trilinear`]),Oc=9;function kc(e,t=`incompatible`){if(Ec({youngsModulus:1,poissonRatio:e}),!Dc.includes(t))throw Error(`Unknown voxel element "${t}": use ${Dc.join(` or `)}.`);let n=e,r=n/((1+n)*(1-2*n)),i=1/(2*(1+n)),a=[[r+2*i,r,r,0,0,0],[r,r+2*i,r,0,0,0],[r,r,r+2*i,0,0,0],[0,0,0,i,0,0],[0,0,0,0,i,0],[0,0,0,0,0,i]],o=[.5-.5/Math.sqrt(3),.5+.5/Math.sqrt(3)],s=new Float64Array(1089),c=Array.from({length:6},()=>new Float64Array(33)),l=Array.from({length:6},()=>new Float64Array(33)),u=(e,t,n)=>{c[t][e]=n[t],t===0&&(c[3][e]=n[1],c[5][e]=n[2]),t===1&&(c[3][e]=n[0],c[4][e]=n[2]),t===2&&(c[4][e]=n[1],c[5][e]=n[0])};for(let e of o)for(let t of o)for(let n of o){let r=[n,t,e];for(let e of c)e.fill(0);for(let e=0;e<Cc;e++){let t=Tc[e].map((e,t)=>e?r[t]:1-r[t]),n=Tc[e].map(e=>e?1:-1),i=[n[0]*t[1]*t[2],t[0]*n[1]*t[2],t[0]*t[1]*n[2]];for(let t=0;t<3;t++)u(3*e+t,t,i)}for(let e=0;e<3;e++){let t=[0,0,0];t[e]=4*(1-2*r[e]);for(let n=0;n<3;n++)u(wc+3*e+n,n,t)}for(let e=0;e<6;e++)for(let t=0;t<33;t++){let n=0;for(let r=0;r<6;r++)n+=a[e][r]*c[r][t];l[e][t]=n}for(let e=0;e<33;e++)for(let t=0;t<33;t++){let n=0;for(let r=0;r<6;r++)n+=c[r][e]*l[r][t];s[e*33+t]+=n/8}}let d=new Float64Array(576);for(let e=0;e<wc;e++)for(let t=0;t<wc;t++)d[e*wc+t]=s[e*33+t];if(t===`trilinear`)return d;let f=new Float64Array(81);for(let e=0;e<Oc;e++)for(let t=0;t<=e;t++){let n=s[(wc+e)*33+wc+t];for(let r=0;r<t;r++)n-=f[e*Oc+r]*f[t*Oc+r];f[e*Oc+t]=e===t?Math.sqrt(n):n/f[t*Oc+t]}let p=new Float64Array(Oc);for(let e=0;e<wc;e++){for(let t=0;t<Oc;t++){let n=s[(wc+t)*33+e];for(let e=0;e<t;e++)n-=f[t*Oc+e]*p[e];p[t]=n/f[t*Oc+t]}for(let e=8;e>=0;e--){let t=p[e];for(let n=e+1;n<Oc;n++)t-=f[n*Oc+e]*p[n];p[e]=t/f[e*Oc+e]}for(let t=0;t<wc;t++){let n=0;for(let e=0;e<Oc;e++)n+=s[t*33+wc+e]*p[e];d[t*wc+e]-=n}}for(let e=0;e<wc;e++)for(let t=e+1;t<wc;t++){let n=.5*(d[e*wc+t]+d[t*wc+e]);d[e*wc+t]=n,d[t*wc+e]=n}return d}function Ac({dims:e,spacing:t,origin:n=[0,0,0],youngsModulus:r,poissonRatio:i,stiffness:a,element:o=`incompatible`}){if(!Array.isArray(e)||e.length!==3||!e.every(e=>Number.isInteger(e)&&e>0))throw Error(`The analysis grid needs a whole number of voxels above 0 along each axis.`);if(!Number.isFinite(t)||t<=0)throw Error(`The analysis grid spacing must be above 0 mm.`);if(!Array.isArray(n)||n.length!==3||!n.every(Number.isFinite))throw Error(`The analysis grid origin must be three finite coordinates.`);Ec({youngsModulus:r,poissonRatio:i});let[s,c,l]=e,u=s*c*l,d=[s+1,c+1,l+1],f=d[0]*d[1]*d[2];if(a===void 0&&(a=new Float64Array(u).fill(1)),a.length!==u)throw Error(`The stiffness field needs ${u} voxel values.`);for(let e of a)if(!(e>=0&&e<=1))throw Error(`Voxel stiffness factors must lie between 0 and 1.`);let p=kc(i,o),m=new Float64Array(p.length);for(let e=0;e<p.length;e++)m[e]=p[e]*r*t;let h=d[0]*d[1],g=Tc.map(([e,t,n])=>e+t*d[0]+n*h);return{dims:[s,c,l],nodeDims:d,spacing:t,origin:[...n],youngsModulus:r,poissonRatio:i,element:o,elementCount:u,nodeCount:f,dofCount:f*Sc,stiffness:a,elementMatrix:m,offsets:g}}var jc=(e,t,n,r)=>t+e.nodeDims[0]*(n+e.nodeDims[1]*r);function Mc(e,t){let[n,r]=e.nodeDims,i=t%n,a=Math.floor(t/n)%r,o=Math.floor(t/(n*r));return[e.origin[0]+i*e.spacing,e.origin[1]+a*e.spacing,e.origin[2]+o*e.spacing]}function Nc(e,t){let[n,r]=e.dims;return jc(e,t%n,Math.floor(t/n)%r,Math.floor(t/(n*r)))}function Pc(e,t){let n=Nc(e,t);return e.offsets.map(e=>n+e)}function Fc(e,t,n,r=e.stiffness){n.fill(0);let{elementMatrix:i,offsets:a,dims:[o,s,c]}=e,l=new Int32Array(wc),u=new Float64Array(wc),d=0;for(let f=0;f<c;f++)for(let c=0;c<s;c++)for(let s=0;s<o;s++,d++){let o=r[d];if(!o)continue;let p=jc(e,s,c,f);for(let e=0;e<Cc;e++){let n=(p+a[e])*3;l[3*e]=n,l[3*e+1]=n+1,l[3*e+2]=n+2,u[3*e]=t[n],u[3*e+1]=t[n+1],u[3*e+2]=t[n+2]}for(let e=0,t=0;e<wc;e++,t+=wc){let r=0;for(let e=0;e<wc;e++)r+=i[t+e]*u[e];n[l[e]]+=o*r}}return n}function Ic(e){let t=new Float64Array(e.dofCount);for(let n=0;n<e.elementCount;n++){let r=e.stiffness[n];if(!r)continue;let i=Nc(e,n);for(let n=0;n<Cc;n++){let a=(i+e.offsets[n])*3;for(let i=0;i<3;i++)t[a+i]+=r*e.elementMatrix[(3*n+i)*25]}}return t}function Lc(e){let t=new Uint8Array(e.nodeCount);for(let n=0;n<e.elementCount;n++)if(e.stiffness[n])for(let r of Pc(e,n))t[r]=1;return t}function Rc(e){let t=new Int32Array(e.nodeCount).map((e,t)=>t),n=e=>{for(;t[e]!==e;)t[e]=t[t[e]],e=t[e];return e},r=new Uint8Array(e.nodeCount);for(let i=0;i<e.elementCount;i++){if(!e.stiffness[i])continue;let a=Pc(e,i),o=n(a[0]);for(let e of a){r[e]=1;let i=n(e);i!==o&&(t[i]=o)}}let i=new Int32Array(e.nodeCount).fill(-1),a=new Map;for(let t=0;t<e.nodeCount;t++){if(!r[t])continue;let e=n(t);a.has(e)||a.set(e,a.size),i[t]=a.get(e)}return{label:i,count:a.size}}function zc(e,t,n){let{label:r,count:i}=n,a=Array.from({length:i},()=>[0,0,0,0]),o=Array.from({length:i},()=>[1/0,-1/0,1/0,-1/0,1/0,-1/0]);for(let t=0;t<e.nodeCount;t++){let n=r[t];if(n<0)continue;let i=Mc(e,t);for(let e=0;e<3;e++)a[n][e]+=i[e],o[n][2*e]=Math.min(o[n][2*e],i[e]),o[n][2*e+1]=Math.max(o[n][2*e+1],i[e]);a[n][3]++}let s=Array.from({length:i},()=>new Float64Array(36)),c=new Int32Array(i),l=new Float64Array(6);for(let n=0;n<e.nodeCount;n++){let i=r[n];if(i<0)continue;let[u,d,f,p]=a[i],m=o[i],h=Math.max(m[1]-m[0],m[3]-m[2],m[5]-m[4],e.spacing),g=Mc(e,n),_=(g[0]-u/p)/h,v=(g[1]-d/p)/h,y=(g[2]-f/p)/h;for(let e=0;e<3;e++){if(!t[3*n+e])continue;c[i]++,l.fill(0),l[e]=1,l[3]=[0,-y,v][e],l[4]=[y,0,-_][e],l[5]=[-v,_,0][e];let r=s[i];for(let e=0;e<6;e++)for(let t=0;t<6;t++)r[e*6+t]+=l[e]*l[t]}}let u=[`translation along X`,`translation along Y`,`translation along Z`,`rotation about X`,`rotation about Y`,`rotation about Z`],d=[];for(let e=0;e<i;e++){if(!c[e]){d.push({piece:e,free:u.slice(),message:`Piece ${e+1} of the part has no support.`});continue}let t=Bc(s[e]).map(e=>u[e]);t.length&&d.push({piece:e,free:t,message:`The supports leave piece ${e+1} free in ${t.join(`, `)}.`})}return d}function Bc(e){let t=Float64Array.from(e),n=[0,1,2,3,4,5],r=Math.max(...n.map(e=>t[e*7])),i=Math.max(r,1)*1e-10,a=[];for(let e=0;e<6;e++){let r=-1,o=i;for(let i=e;i<6;i++)t[n[i]*7]>o&&(o=t[n[i]*7],r=i);if(r<0){a.push(...n.slice(e));break}[n[e],n[r]]=[n[r],n[e]];let s=n[e],c=Math.sqrt(t[s*7]);for(let r=e+1;r<6;r++)t[n[r]*6+s]/=c;for(let r=e+1;r<6;r++)for(let i=e+1;i<6;i++)t[n[r]*6+n[i]]-=t[n[r]*6+s]*t[n[i]*6+s]}return a.sort((e,t)=>e-t)}function Vc(e,t){let n=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r];return n}function Hc(e,{supports:t,forces:n}){if(!(t instanceof Uint8Array)||t.length!==e.dofCount)throw Error(`Supports need ${e.dofCount} degree-of-freedom flags.`);if(n.length!==e.dofCount)throw Error(`Forces need ${e.dofCount} degree-of-freedom values.`);let r=Rc(e);if(!r.count)throw Error(`The analysis grid contains no material.`);let i=0,a=0,o=0;for(let s=0;s<e.nodeCount;s++){let e=t[3*s]||t[3*s+1]||t[3*s+2],c=n[3*s]||n[3*s+1]||n[3*s+2];if(!Number.isFinite(n[3*s])||!Number.isFinite(n[3*s+1])||!Number.isFinite(n[3*s+2]))throw Error(`Forces must be finite.`);r.label[s]<0?(e&&a++,c&&o++):e&&i++}if(o)throw Error(`${o} loaded node${o===1?` has`:`s have`} no material on the analysis grid.`);if(!i)throw Error(a?`Every support was lost when the part was placed on the analysis grid.`:`Select at least one support.`);let s=new Uint8Array(e.dofCount);for(let n=0;n<e.dofCount;n++)s[n]=t[n]&&r.label[Math.floor(n/3)]>=0;let c=zc(e,s,r);if(c.length){let e=Error(c.map(e=>e.message).join(` `));throw e.unsupported=c,e}return{ignoredSupportNodes:a,pieces:r.count}}var Uc=[`multigrid`,`jacobi`],Wc=e=>Math.max(1e3,10*Math.max(...e.nodeDims)**2);function Gc(e,{supports:t,forces:n,prescribed:r,initial:i,tolerance:a=1e-8,maxIterations:o,onProgress:s,shouldCancel:c,progressInterval:l=50,preconditioner:u=`multigrid`}){let d=Hc(e,{supports:t,forces:n});if(!(a>0&&a<1))throw Error(`The solver tolerance must lie between 0 and 1.`);if(!Uc.includes(u))throw Error(`Unknown preconditioner ${u}.`);let f=e.dofCount;if(o??=Wc(e),!(Number.isSafeInteger(o)&&o>=0))throw Error(`maxIterations must be a whole number, zero or more.`);let p=Lc(e),m=new Uint8Array(f);for(let e=0;e<f;e++)m[e]=t[e]||!p[Math.floor(e/3)];let h=new Float64Array(f);if(r){if(r.length!==f)throw Error(`Prescribed displacements need ${f} values.`);for(let e=0;e<f;e++)if(t[e]&&p[Math.floor(e/3)]){if(!Number.isFinite(r[e]))throw Error(`Prescribed displacements must be finite.`);h[e]=r[e]}}let g=new Float64Array(f);Fc(e,h,g);let _=new Float64Array(f);for(let e=0;e<f;e++)_[e]=m[e]?0:n[e]-g[e];let v=Ic(e),y=new Float64Array(f);for(let e=0;e<f;e++)y[e]=m[e]?0:1/v[e];let b=u===`multigrid`?xc(e,{multiply:(t,n)=>Fc(e,t,n),diagonal:v,held:m}):null,x=b?(e,t)=>b.apply(e,t):(e,t)=>{for(let n=0;n<f;n++)t[n]=y[n]*e[n]},S=new Float64Array(f);if(i){if(i.length!==f)throw Error(`The starting displacement needs ${f} values.`);for(let e=0;e<f;e++)!m[e]&&Number.isFinite(i[e])&&(S[e]=i[e])}let C=new Float64Array(f),w=new Float64Array(f),T=new Float64Array(f),E=new Float64Array(f);Fc(e,S,E);for(let e=0;e<f;e++)C[e]=m[e]?0:_[e]-E[e];let D=Math.sqrt(Vc(_,_)),O=D||1,k=Math.sqrt(Vc(C,C))/O,A=D===0||k<=a?`converged`:`iteration-limit`,ee=0,j;if(D===0&&(S.fill(0),C.fill(0),k=0),A!==`converged`){x(C,w);for(let e=0;e<f;e++)T[e]=w[e];let t=Vc(C,w),n=1/0;for(;ee<o;){if(c&&ee%l===0&&c()){A=`cancelled`;break}Fc(e,T,E);for(let e=0;e<f;e++)m[e]&&(E[e]=0);let r=Vc(T,E);if(!(r>0)||!Number.isFinite(r)){A=`failed`,j=`The stiffness matrix is not positive definite: part of the model can move without resistance.`;break}let i=t/r;for(let e=0;e<f;e++)S[e]+=i*T[e],C[e]-=i*E[e];if(ee++,k=Math.sqrt(Vc(C,C))/O,s&&ee%l===0&&s({iteration:ee,residual:k}),k<=a){Fc(e,S,E);for(let e=0;e<f;e++)C[e]=m[e]?0:_[e]-E[e];if(k=Math.sqrt(Vc(C,C))/O,k<=a){A=`converged`;break}if(k>.5*n){A=`stalled`,j=Kc(k,a);break}n=k,x(C,w),t=Vc(C,w);for(let e=0;e<f;e++)T[e]=w[e];continue}x(C,w);let o=Vc(C,w),u=o/t;t=o;for(let e=0;e<f;e++)T[e]=w[e]+u*T[e]}}let te=new Float64Array(f);for(let e=0;e<f;e++)te[e]=S[e]+h[e];Fc(e,te,g);let ne=new Float64Array(f),M=0;for(let e=0;e<f;e++)t[e]&&p[Math.floor(e/3)]?ne[e]=g[e]-n[e]:m[e]||(M+=(n[e]-g[e])**2);return{status:A,failure:j,iterations:ee,residual:Math.sqrt(M)/O,tolerance:a,displacement:te,reactions:ne,compliance:Vc(n,te),strainEnergy:Vc(te,g)/2,spacing:e.spacing,ignoredSupportNodes:d.ignoredSupportNodes,pieces:d.pieces,preconditioner:u,multigridLevels:b?.levels??0}}var Kc=(e,t)=>`Rounding error stopped the solve at a relative residual of ${e.toExponential(2)}, above the tolerance ${t}. Loosen the tolerance.`;function qc(e,t,n=[0,0,0]){let r=[0,0,0],i=[0,0,0];for(let a=0;a<e.nodeCount;a++){let o=t[3*a],s=t[3*a+1],c=t[3*a+2];if(!o&&!s&&!c)continue;let[l,u,d]=Mc(e,a).map((e,t)=>e-n[t]);r[0]+=o,r[1]+=s,r[2]+=c,i[0]+=u*c-d*s,i[1]+=d*o-l*c,i[2]+=l*s-u*o}return{force:r,moment:i}}function Jc(e,t,n){let{force:r}=qc(e,t),i=Math.hypot(...r);if(!i)throw Error(`The applied forces cancel out; there is no load direction.`);let a=r.map(e=>e/i),o=0,s=0;for(let r=0;r<e.nodeCount;r++){let e=Math.hypot(t[3*r],t[3*r+1],t[3*r+2]);e&&(o+=e*(a[0]*n[3*r]+a[1]*n[3*r+1]+a[2]*n[3*r+2]),s+=e)}return o/s}Object.freeze({excluded:0,designable:1,preserved:2});var Yc=12e4,Xc=4e6,Zc=e=>e.max.map((t,n)=>t-e.min[n]),Qc=e=>Number(e.toPrecision(2));function $c(e,t=Yc){let[n,r,i]=Zc(e);return Qc(Math.cbrt(n*r*i/t))}function el(e,t){if(!(Number.isFinite(t)&&t>0))throw Error(`The analysis grid spacing must be above 0 mm.`);let n=Zc(e).map(e=>Math.max(1,Math.ceil(e/t-1e-9)));return{dims:n,spacing:t,origin:e.min.map((r,i)=>(r+e.max[i])/2-n[i]*t/2),count:n[0]*n[1]*n[2]}}function tl(e){let t=e[0]*e[1]*e[2],n=(e[0]+1)*(e[1]+1)*(e[2]+1);return Math.round(t*260+n*3*8*10)}function nl(e){return e>=1024**3?`${(e/1024**3).toFixed(1)} GB`:`${Math.max(1,Math.round(e/1024**2))} MB`}var rl=[[.16,.2,.5],[.13,.55,.6],[.35,.75,.38],[.98,.86,.25]];function il(e,t,n=`linear`){let r=new Float32Array(3*e.length);t||=1;for(let i=0;i<e.length;i++){let a=e[i],o=[.55,.55,.55];if(Number.isFinite(a)){let e=(n===`log`?Math.max(0,Math.min(1,1+Math.log10(Math.max(a,1e-300)/t)/3)):Math.max(0,Math.min(1,a/t)))*(rl.length-1),r=Math.min(rl.length-2,Math.floor(e)),i=e-r;o=rl[r].map((e,t)=>e+i*(rl[r+1][t]-e))}r.set(o,3*i)}return r}var al=1.25,ol=.05,sl=.02,cl=e=>e.max.map((t,n)=>t-e.min[n]),ll=e=>Number(e.toPrecision(3));function ul(e={}){let t=[e.thickness,e.thicknessEnd,e.shell>0?e.shell:void 0],n=e.thicknessFields;n?.layers?.length&&t.push(n.minimum??.1);for(let n of e.regions??[])n.mode===`thickness`&&t.push(n.thickness);let r=t.filter(e=>Number.isFinite(e)&&e>0);return r.length?Math.min(...r):null}function dl(e,{thinnest:t,finest:n,maxVoxels:r=Xc,levels:i=3,ratio:a=al}={}){let o=n>0?n:Math.min($c(e),t>0?t/3:1/0),[s,c,l]=cl(e),u=ll(Math.cbrt(s*c*l/r)*1.0001);for(;el(e,u).count>r;)u=ll(u*1.01);let d=o<u,f=d?u:ll(o),p=[];for(let e=i-1;e>=0;e--)p.push(ll(f*a**e));return{spacings:p,finest:f,wanted:ll(o),limited:d,voxelsAcross:t>0?t/f:null}}function fl(e,t,n,r){let i=n.status===`converged`;return{spacing:e.spacing,dims:e.dims,voxels:e.materialCount,volume:e.volume-t.droppedVolume,droppedVolume:t.droppedVolume,droppedPieces:t.droppedPieces,heldFaces:t.heldFaces,loadedFaces:t.loadedFaces,status:n.status,iterations:n.iterations,residual:n.residual,compliance:i?n.compliance:NaN,displacement:i?Jc(t.model,t.forces,n.displacement):NaN,engine:n.engine??`browser`,seconds:r}}function pl(e,{meshVolume:t,tolerance:n=ol,volumeTolerance:r=sl,limited:i=!1,voxelsAcross:a}={}){let o=[],s=e.filter(e=>e.status===`converged`);s.length<e.length&&o.push(`a solve stopped before converging`);let c=NaN,l=NaN,u=NaN,d=NaN;if(s.length>=2){let e=s.at(-1),t=s.at(-2),r=e.compliance-t.compliance,i=t.spacing/e.spacing;if(c=r/e.compliance,s.length>=3){let n=t.compliance-s.at(-3).compliance;n*r>0&&Math.abs(r)<Math.abs(n)?d=Math.min(3,Math.max(.5,Math.log(Math.abs(n)/Math.abs(r))/Math.log(s.at(-3).spacing/t.spacing))):n*r<=0?l=Math.max(...s.map(t=>Math.abs(t.compliance-e.compliance)))/e.compliance:o.push(`the compliance changes more with each finer grid, so the grids are still too coarse to judge`)}else d=1;if(Number.isFinite(d)){let t=r/(i**d-1);u=e.compliance+t,l=Math.abs(t)/e.compliance}Number.isFinite(l)&&!(l<=n)&&o.push(`the finest grid's compliance may still be ${(100*l).toFixed(1)}% off (limit ${100*n}%)`)}else o.push(`fewer than two grids solved`);let f=s.at(-1),p=NaN;return f&&t>0&&(p=(f.volume-t)/t,Math.abs(p)<=r||o.push(`the voxels hold ${(100*p).toFixed(1)}% of the mesh volume off (limit ${100*r}%)`)),f?.droppedVolume>0&&t>0&&f.droppedVolume>.01*t&&o.push(`${(100*f.droppedVolume/t).toFixed(1)}% of the material does not connect to the held faces and was left out`),i?o.push(`the grid the design needs does not fit in memory, so a coarser one was used`):a!=null&&a<2&&o.push(`the thinnest feature is only ${a.toFixed(1)} voxels across`),{verified:!o.length,change:c,error:l,extrapolated:u,order:d,volumeError:p,reasons:o}}function ml(e){if(!e)return`solid`;let t=e.thicknessFields?.layers??[];if(t.some(e=>e.data?.analysis))return`graded`;let n=e.gradient&&e.gradient!==`none`&&e.thicknessEnd!==void 0&&e.thicknessEnd!==e.thickness;return!t.length&&!n&&!(e.regions??[]).some(e=>e.mode===`thickness`)?`uniform`:`varied`}var hl={solid:`Full solid`,uniform:`Uniform lattice`,graded:`Graded lattice (from analysis)`,varied:`Lattice (other thickness variation)`};function gl(e){let t=()=>{throw Error(`Invalid lattice check results.`)};(!Array.isArray(e)||e.length>Object.keys(hl).length)&&t();let n=e=>e===null||typeof e==`number`&&(Number.isFinite(e)||Number.isNaN(e)),r=new Set;for(let i of e)i&&typeof i==`object`&&i.kind in hl&&!r.has(i.kind)||t(),r.add(i.kind),(typeof i.label!=`string`||typeof i.loadKey!=`string`||typeof i.verified!=`boolean`)&&t(),[`volume`,`compliance`,`displacement`,`spacing`,`seconds`].every(e=>n(i[e]))||t(),Array.isArray(i.reasons)&&i.reasons.every(e=>typeof e==`string`)||t(),(!Array.isArray(i.levels)||i.levels.length>8||!i.levels.every(e=>e&&[`spacing`,`compliance`,`volume`,`iterations`].every(t=>n(e[t]))))&&t();return e}function _l(e){en(e.pattern)?Jt(e):se(e)}var vl=0x53494d50;function yl(e,t){(e>1048576||t>9e6)&&Ne(`This project contains large geometry or settings. Loading and saving it may use substantial memory.`)}var bl=new TextEncoder;function xl(e){let t=JSON.parse(e);if(t?.application!==`sIMPLicit`||t.kind!==`lattice-preset`||t.version!==1||t.units!==`mm`||typeof t.name!=`string`||!t.name.trim()||t.name.length>80)throw Error(`Choose a sIMPLicit lattice preset JSON file.`);if(t.settings?.csvThickness?.frame===`source`||t.settings?.thicknessFields?.layers?.some(e=>e.source===`data`)||t.settings?.regions?.some(e=>e.shape===`mesh`))throw Error(`Source-coordinate thickness fields and mesh regions belong in a project file.`);return _l(t.settings??{}),t}function Sl(e,t,n,r){let i=JSON.parse(e);if(i?.application!==`sIMPLicit`||i.version!==1||i.units!==`mm`)throw Error(`Unsupported sIMPLicit build settings file.`);if(!n||i.source!==t||!Array.isArray(i.sourceOrigin)||i.sourceOrigin.length!==3||!i.sourceOrigin.every((e,t)=>e===n[t]))throw Error(`Open the original source with the same units before loading these settings.`);if(i.sourceHash!==void 0&&i.sourceHash!==r)throw Error(`The loaded source geometry differs from the source used to save these settings.`);return _l(i.settings??{}),i.settings}function Cl(e,t){if(e?.version!==1&&e?.version!==2)throw Error(`Unsupported project version.`);let{name:n,kind:r,scale:i}=e.source??{};if(typeof n!=`string`||!n||![`sample`,`stl`,`step`].includes(r)||!(r===`stl`?[1,25.4,10,1e3].includes(i):i===1))throw Error(`Invalid project source metadata.`);ec(e.source.printCheck);let{faces:a,selectedFace:o}=e.source;if(a!==void 0){if(r!==`step`||!Array.isArray(a))throw Error(`Invalid STEP face metadata.`);let e=-1;for(let n of a){if(!n||![n.body,n.face,n.first,n.last].every(e=>Number.isSafeInteger(e)&&e>=0)||n.first<=e||n.last<n.first||n.last>=t)throw Error(`Invalid STEP face triangle range.`);e=n.last,n.cad!==void 0&&Ts(n.cad,n.last-n.first+1)}}if(o!==void 0&&(!Number.isInteger(o)||!a?.[o]))throw Error(`Invalid STEP face selection.`);let{chosenFaces:s}=e.source;if(s!==void 0&&(!Array.isArray(s)||s.some((e,t)=>!Number.isInteger(e)||!a?.[e]||s.indexOf(e)!==t)))throw Error(`Invalid chosen STEP faces.`);e.source.loadCase!==void 0&&nc(e.source.loadCase,r===`step`?a?.length??0:void 0),e.source.latticeChecks!==void 0&&gl(e.source.latticeChecks),_l(e.settings??{}),e.script!==void 0&&Gs(e.script)}function wl(e){if(!e.cad)return e;let{uv:t,...n}=e.cad,r=[],i=[],a=new Map;for(let e=0;e<t.length;e+=2){let n=`${t[e]},${t[e+1]}`;a.has(n)||(a.set(n,r.length/2),r.push(t[e],t[e+1])),i.push(a.get(n))}let o={...n,uvVertices:r,uvIndices:i};return JSON.stringify(o).length<JSON.stringify(e.cad).length?{...e,cad:o}:e}function Tl(e,t){let n=e?.cad;if(!n||n.uvVertices===void 0&&n.uvIndices===void 0)return e;let{uvVertices:r,uvIndices:i,...a}=n,o=e.last-e.first+1;if(!Number.isSafeInteger(o)||o<1||o>t||!Array.isArray(r)||r.length%2||!r.every(Number.isFinite)||!Array.isArray(i)||i.length!==3*o||!i.every(e=>Number.isSafeInteger(e)&&e>=0&&e<r.length/2)||a.uv!==void 0)throw Error(`Invalid indexed STEP face UV metadata.`);let s=Array(2*i.length);return i.forEach((e,t)=>{s[2*t]=r[2*e],s[2*t+1]=r[2*e+1]}),{...e,cad:{...a,uv:s}}}function El(e,t,n,r){let i={version:1,source:e,settings:t,...r?{script:r}:{}};Cl(i,n.length/9),e.faces?.some(e=>e.cad)&&(i.source={...e,faces:e.faces.map(wl)},i.source.faces.some(e=>e.cad?.uvIndices)&&(i.version=2));let a=bl.encode(JSON.stringify(i));if(a.length>0xffffffff||!n.length||n.length%9)throw Error(`Geometry or metadata cannot be represented by the project format.`);yl(a.length,n.length);let o=new ArrayBuffer(8+a.length+n.length*4),s=new DataView(o);s.setUint32(0,vl),s.setUint32(4,a.length,!0),new Uint8Array(o,8,a.length).set(a);for(let e=0;e<n.length;e++)s.setFloat32(8+a.length+e*4,n[e],!0);return o}function Dl(e){let t=new DataView(e);if(e.byteLength<8||t.getUint32(0)!==vl)throw Error(`Invalid sIMPLicit project file.`);let n=t.getUint32(4,!0),r=8+n,i=e.byteLength-r;if(i<=0||i%36)throw Error(`Invalid project geometry size.`);yl(n,i/4);let a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n)));if(a?.version===2&&Array.isArray(a.source?.faces)){let e=i/36;a.source.faces=a.source.faces.map(t=>{if(t?.cad){let n=t.last-t.first+1;if(!Number.isSafeInteger(n)||n<1||n>e)throw Error(`Invalid STEP face triangle range.`);e-=n}return Tl(t,i/36)})}Cl(a,i/36);let o=new Float32Array(i/4);for(let e=0;e<o.length;e++)o[e]=t.getFloat32(r+e*4,!0);return{...a,positions:o}}function Ol(e){return JSON.stringify(x(e))}function kl(e,t=50){let n=[x(e)],r=0;return{get canUndo(){return r>0},get canRedo(){return r<n.length-1},reset(e){n=[x(e)],r=0},record(e){let i=x(e);JSON.stringify(n[r])!==JSON.stringify(i)&&(n=n.slice(0,r+1),n.push(i),n.length>t&&n.shift(),r=n.length-1)},undo(){return this.canUndo?we(n[--r]):void 0},redo(){return this.canRedo?we(n[++r]):void 0}}}function Al(e,t,n,r){return JSON.stringify([e,t,Ol(n),r])}function jl(e,t,n){let r=`build grid`;if(!e.enclosedVoids)return{geometry:r,status:`skipped`};let i=({center:e,...r})=>({...r,center:e.map((e,r)=>e+(t.min[r]+t.max[r])/2+n[r])});return{geometry:r,status:`sampled`,step:e.step,probeDiameter:e.probeDiameter,enclosed:e.enclosedVoids,restrictedVolume:e.restrictedVoidVolume,largestEnclosed:e.largestVoidPockets.map(i),largestRestricted:e.largestRestrictedPockets.map(i),beforeLoosePieceRemoval:!!e.removedPieces}}function Ml({sourceHash:e,source:t,origin:n,settings:r,options:i,engineVersion:a,preview:o,target:s,quality:c,comparison:l,simplification:u,issues:d,previewGrid:f,exportGrid:p}){function m(e,t,n){return{geometry:e,status:`measured`,quality:n,step:t.step??null,triangles:t.triangles,topology:t.topology}}let h=r.stochastic??r,g=h.sampleSpacing===void 0?h.quality:`custom`,_=l?{...l,status:l.previewToExport&&l.exportToPreview?`sampled`:`inconclusive`}:{status:`skipped`,reason:`Same mesh`};return{version:1,application:`sIMPLicit`,appVersion:a,engineVersion:a,units:`mm`,sourceHash:e,source:t,sourceOrigin:n,settings:r,options:i,preview:{...m(`preview mesh`,o,g),reduced:!!o.reducedPreview},exported:{...m(`exported mesh`,s,i.quality&&!i.asBuiltOnly?c:g),simplification:u,issues:d},deviation:{geometry:`preview mesh ↔ exported mesh`,..._},previewGrid:f,exportGrid:p,selfIntersections:{geometry:`exported mesh`,status:`skipped`}}}function Nl({viewer:e,runJob:t,setBusy:n,showBuildProgress:r,pickedFace:i,display:a,printProcess:o}){let s=e=>document.getElementById(e),c=s(`build-direction`),l=s(`overhang-limit`),u=s(`check-overhang`),d=s(`overhang-status`),f=s(`overhang-map`),p=s(`overhang-results`),m,h,g,_=!1;function v(){u.disabled=_||!m?.mesh,c.disabled=l.disabled=_}function y(e,t=`stale`){a(f,null),h=null,f.checked=!1,p.hidden=!0,d.textContent=e,m&&(m.report.overhang={geometry:`exported mesh`,status:t,message:e})}function b(){(h||g||m?.report.overhang?.status===`measured`)&&y(`Stale · check again`)}function x(){a(f,f.checked?h:null,m?.translation,`OVERHANGS`)}return f.addEventListener(`change`,x),c.addEventListener(`change`,b),l.addEventListener(`input`,b),l.addEventListener(`change`,b),u.addEventListener(`click`,async()=>{if(_||!m?.mesh)return;let i=m,a,c;try{a=o.limits(),c=o.direction()}catch(e){y(`Inconclusive · `+e.message,`inconclusive`);return}y(`Checking export mesh…`,`running`);let l=g={};n(!0,`Checking export overhangs`);try{let n=await t(new Worker(new URL(new URL(`print-check.worker-DadKFDvi.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),{type:`overhang`,mesh:i.mesh,direction:c,preset:a,draw:!!e,stlOrigin:i.report.options.format===`stl`?i.origin:null},{onProgress:r});if(g!==l||m!==i)return;if(n.type===`error`)throw Error(n.message);let o=n.result,u=e=>Number(e.toPrecision(5)),_=o.share===null?`no down-facing area above the plate`:(o.share*100).toFixed(1)+`%`;i.report.overhang={...o,geometry:`exported mesh`,status:`measured`,angleReference:`vertical`,plateExcluded:!0},d.textContent=`Export mesh · `+o.triangles.toLocaleString()+` triangles · build up (`+o.direction.map(u).join(`, `)+`) · `+o.maximumOverhang+`° limit`,s(`overhang-summary`).textContent=u(o.supportArea)+` mm² above limit out of `+u(o.downArea)+` mm² down-facing (`+_+`). Plate contact excluded · `+u(o.plateArea)+` mm².`+(o.degenerate?` Skipped `+o.degenerate+` degenerate triangles.`:``)+(i.report.exported.issues?` Mesh issues may affect face orientation.`:``),h=n.map,p.hidden=!1,f.parentElement.hidden=s(`overhang-key`).hidden=!h,f.checked=!!h,x()}catch(e){g===l&&m===i&&y(`Inconclusive · `+e.message,`inconclusive`)}finally{g===l&&(g=null,n(!1))}}),{setBusy(e){_=e,v()},reviewChanged(e){y(e?.mesh?`Ready to check`:`Stale · review the export again`),m=e,m?.mesh&&(s(`overhang-card`).hidden=!1,m.report.overhang={geometry:`exported mesh`,status:`skipped`}),v()},faceChanged(){c.querySelector(`[value=face]`).disabled=!i(),c.value===`face`&&(c.value=`+Z`,o.faceCleared(),b())},cancel(){g&&(g=null,y(`Cancelled`,`cancelled`))}}}var Pl=e=>document.getElementById(e),Fl=e=>Number(e.toPrecision(5));function Il(e){let t;return(n,r,i,a)=>{e&&(r||t===n)&&(t&&t!==n&&(t.checked=!1),t=r?n:null,e.setPrintMap(r,i),r&&(Pl(`print-map-badge`).textContent=`EXPORT · `+a,Pl(`lattice-view`).click()))}}function Ll({viewer:e,runJob:t,setBusy:n,showBuildProgress:r,sectionAt:i,display:a,printProcess:o}){let s=Pl(`minimum-wall`),c=Pl(`check-walls`),l=Pl(`wall-map`),u=Pl(`wall-status`),d=Pl(`wall-results`),f=Pl(`wall-spots`),p,m,h,g=!1;function _(){c.disabled=g||!p?.mesh,s.disabled=g;for(let e of f.querySelectorAll(`button`))e.disabled=g}function v(e,t=`stale`){a(l,null),l.checked=!1,m=null,d.hidden=!0,f.replaceChildren(),u.textContent=e,p&&(p.report.walls={geometry:`exported mesh`,status:t,message:e})}function y(){a(l,l.checked?m:null,p?.translation,`WALLS`)}function b(e){u.textContent=(e.status===`sampled`?`Sampled`:`Inconclusive`)+` · export mesh · `+e.measured.toLocaleString()+` of `+e.triangles.toLocaleString()+` rays measured`,Pl(`wall-summary`).textContent=e.below.toLocaleString()+` below `+e.minimumWall+` mm. `+e.unresolved.toLocaleString()+` without a reading. `+(e.step===null?`Grid spacing unknown. `:e.uncertain.toLocaleString()+` coarse readings (≤ 2 × `+Fl(e.step)+` mm grid spacing). `)+(e.requested?e.belowRequested.toLocaleString()+` below the nominal lattice setting of `+e.requested+` mm, counting all surfaces including shells. `:`No single nominal thickness to compare. `)+(e.buildExclusions?`Build field check skipped `+e.buildExclusions.count+` features below `+e.buildExclusions.minFeature+` mm. `:``)+(p.report.exported.issues?`Mesh issues may affect inward rays.`:``),Pl(`wall-display`).hidden=!m,Pl(`wall-count`).textContent=e.spots.length?`Thinnest `+e.spots.length+` below limit · source XYZ in mm`:``;for(let t of e.spots){let e=document.createElement(`div`);if(e.textContent=Fl(t.width)+` mm`+(t.coarse?` · coarse`:``)+` · (`+t.point.map(e=>Number(e.toFixed(5))).join(`, `)+`)`,m){let n=document.createElement(`button`);n.type=`button`,n.className=`secondary`,n.textContent=`Section here`,n.onclick=()=>{l.checked=!0,y(),i(t.point.map((e,t)=>e-p.report.sourceOrigin[t]))},e.append(document.createElement(`br`),n)}f.append(e)}d.hidden=!1,l.checked=!!m,y()}l.addEventListener(`change`,y);function x(){d.hidden||v(`Stale · measure again`)}return s.addEventListener(`input`,x),s.addEventListener(`change`,x),c.addEventListener(`click`,async()=>{if(g||!p?.mesh)return;let i=p,a=i.report.settings,s=!a.stochastic&&a.pattern!==`custom-solid`&&a.gradient===`none`&&!a.thicknessFields?.layers?.length&&!a.radialThickness?a.thickness:null,c=h={};v(`Measuring export walls…`,`running`),n(!0,`Measuring export walls`);try{let n=o.limits(),a=await t(new Worker(new URL(new URL(`print-check.worker-DadKFDvi.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),{type:`walls`,mesh:i.mesh,preset:n,nominal:s,draw:!!e,origin:i.origin,excused:i.excused,stlOrigin:i.report.options.format===`stl`?i.origin:null},{onProgress:r});if(h!==c||i!==p)return;if(a.type===`error`)throw Error(a.message);i.report.walls=a.result,m=a.map,b(a.result)}catch(e){h===c&&i===p&&v(`Inconclusive · `+e.message,`inconclusive`)}finally{h===c&&(h=null,n(!1))}}),{setBusy(e){g=e,_()},cancel(){h&&(h=null,v(`Cancelled`,`cancelled`))},reviewChanged(e){v(e?.mesh?`Ready to measure`:`Stale · review the export again`),p=e,p?.mesh&&(Pl(`wall-card`).hidden=!1,p.report.walls={geometry:`exported mesh`,status:`skipped`}),_()}}}var Rl=e=>document.getElementById(e),zl=e=>Number(e.toPrecision(5)),Bl=5;function Vl({viewer:e,runJob:t,setBusy:n,showBuildProgress:r,sectionAt:i,display:a,printProcess:o}){let s=Rl(`trapped-step`),c=Rl(`minimum-drain`),l=Rl(`check-trapped`),u=Rl(`trapped-status`),d=Rl(`trapped-results`),f=Rl(`trapped-list`),p=Rl(`trapped-map`),m=Rl(`trapped-prev`),h=Rl(`trapped-next`),g,_,v,y=0,b=!1;function x(){l.disabled=b||!g?.mesh,s.disabled=c.disabled=b;for(let e of f.querySelectorAll(`button`))e.disabled=b;let e=g?.report.trappedVolume;m.disabled=b||!y,h.disabled=b||!e?.sealed||y+Bl>=e.sealed.length+e.restricted.length}function S(e,t=`stale`){a(p,null),v=null,p.checked=!1,y=0,f.replaceChildren(),d.hidden=!0,u.textContent=e,g&&(g.report.trappedVolume={geometry:`exported mesh`,status:t,message:e})}function C(){a(p,p.checked?v:null,g?.translation,`POCKETS`)}function w(){Fa(`regions`);let e=Rl(`drain-diameter`);e.getClientRects().length?(e.scrollIntoView({block:`center`}),e.focus(),Rl(`shell-enabled`).checked||(u.textContent=`Enable an outer shell in Regions to use the drain tool.`)):u.textContent=`Drain controls are unavailable for this lattice. The check has not changed the part.`}function T(e,t){let n=document.createElement(`button`);return n.type=`button`,n.className=`secondary`,n.textContent=e,n.onclick=t,n}function E(){let{sealed:e,restricted:t,trapped:n}=g.report.trappedVolume,r=e.length+t.length,a=Math.min(r,y+Bl);Rl(`trapped-summary`).textContent=e.length+` sealed · `+zl(n)+` mm³ trapped. `+t.length+` restricted. `+(r?`Showing `+(y+1)+`–`+a+` of `+r+`, largest first within each group. Source XYZ in mm.`:`No pockets found at this spacing.`)+(t.length?` Restricted volumes count inaccessible probe centres only.`:``),Rl(`trapped-pages`).hidden=r<=Bl,p.parentElement.hidden=!v,f.replaceChildren();for(let n=y;n<a;n++){let r=n<e.length?e[n]:t[n-e.length],a=document.createElement(`article`),o=document.createElement(`strong`);o.textContent=(r.throat===null?`Sealed`:`Restricted`)+` · `+zl(r.volume)+` mm³`;let s=document.createElement(`p`);s.textContent=(r.throat===null?`No sampled path`:`Best path throat ≈ `+zl(r.throat)+` mm`)+` · (`+r.center.map(e=>Number(e.toFixed(5))).join(`, `)+`)`;let c=document.createElement(`div`);c.className=`button-row`,v&&c.append(T(`Section here`,()=>{p.checked=!0,C(),i(r.center.map((e,t)=>e-g.report.sourceOrigin[t]))})),c.append(T(`Go to drain holes`,w)),a.append(o,s,c),f.append(a)}d.hidden=!1,x()}m.onclick=()=>{y-=Bl,E()},h.onclick=()=>{y+=Bl,E()},p.onchange=C;for(let e of[s,c])e.oninput=e.onchange=()=>{[`sampled`,`inconclusive`].includes(g?.report.trappedVolume?.status)&&S(`Stale · check again`)};return l.onclick=async()=>{if(b||!g?.mesh)return;let i=g,a=_={};S(`Sampling export mesh…`,`running`),n(!0,`Checking powder and resin paths`);try{let n=o.limits(),c=await t(new Worker(new URL(new URL(`print-check.worker-DadKFDvi.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),{type:`trapped`,mesh:i.mesh,origin:i.origin,draw:!!e,step:s.valueAsNumber,preset:n,stlOrigin:i.report.options.format===`stl`?i.origin:null},{onProgress:r});if(_!==a||i!==g)return;if(c.type===`error`)throw Error(c.message);let l=i.report.trappedVolume=c.result,d=`Export mesh · `+l.step+` mm spacing · `+l.minimumDrain+` mm minimum drain`;if(l.status===`inconclusive`){u.textContent=`Inconclusive · `+d+` · `+l.reason;return}u.textContent=`Sampled · `+d,v=c.map,E()}catch(e){_===a&&i===g&&S(`Inconclusive · `+e.message,`inconclusive`)}finally{_===a&&(_=null,n(!1))}},{setBusy(e){b=e,x()},cancel(){_&&(_=null,S(`Cancelled`,`cancelled`))},reviewChanged(e){S(e?.mesh?`Ready to check`:`Stale · review the export again`),g=e,g?.mesh&&(Rl(`trapped-card`).hidden=!1,s.value=g.report.exported.step??``,g.report.trappedVolume={geometry:`exported mesh`,status:`skipped`}),x()}}}var Hl={"+Z":[0,0,1],"-Z":[0,0,-1],"+X":[1,0,0],"-X":[-1,0,0],"+Y":[0,1,0],"-Y":[0,-1,0]};function Ul(e=`+Z`){let t=typeof e==`string`?Hl[e]:e;if(t?.length!==3||!t.every(Number.isFinite)||!Math.hypot(...t))throw RangeError(`Choose an axis or a nonzero build direction.`);return new P(...t).normalize()}function Wl(e){return Ul(e).negate().toArray()}var Gl=e=>document.getElementById(e);function Kl({autosave:e,pickedFace:t}){let n=Gl(`print-process`),r=Gl(`reset-process`),i=Gl(`process-status`),a=Gl(`build-direction`),o=a.querySelector(`[value=vector]`),s={minimumWall:[Gl(`process-wall`),Gl(`minimum-wall`)],minimumHole:[Gl(`process-hole`)],maximumOverhang:[Gl(`process-angle`),Gl(`overhang-limit`)],minimumDrain:[Gl(`process-drain`),Gl(`minimum-drain`)]},c,l,u,d=!1,f=[0,0,1];function p(){return a.value===`vector`?f:a.value===`face`?Wl(wo(t()).axis):Hl[a.value]}function m(){let e={};for(let[t,[r]]of Object.entries(s)){let i=$s[n.value][t];if(i===null&&!r.value&&!r.validity.badInput)continue;let a=r.valueAsNumber;if(!Number.isFinite(a)||(t===`maximumOverhang`?a<0||a>90:a<=0))throw RangeError(`Enter positive diameters and wall thickness, and an angle from 0° to 90°.`);a!==i&&(e[t]=a)}if(n.value!==`custom`||Object.keys(e).length||a.value!==`+Z`)return ec({version:1,preset:n.value,buildDirection:p(),edits:e})}function h(){if(u)throw Error(u)}function g(){return h(),tc(c)}function _(){let e=Gl(`hole-limit-note`),t=u?null:g().minimumHole,n=Gl(`drain-diameter`).valueAsNumber;e.hidden=t===null||!Number.isFinite(n),e.textContent=e.hidden?``:`Entered diameter `+n+` mm `+(n<t?`is below`:`meets`)+` the `+t+` mm hole minimum. Check the exported path in Pockets.`}function v(){_(),l&&(l.printCheck=u?{status:`inconclusive`,message:u}:{preset:n.value,limits:g(),buildDirection:c?.buildDirection??[0,0,1],angleFrom:`vertical`,units:`mm`,angleUnits:`degrees`})}function y(t=!0){try{c=m(),u=null}catch(e){u=e.message}let n=[];Object.keys(c?.edits??{}).length&&n.push(`Edited limits`),!u&&g().maximumOverhang===90&&n.push(`No face exceeds a 90° limit.`),i.textContent=u||n.join(` · `),v(),t&&!u&&e()}function b(e,t){if(e.value!==t){e.value=t,d=!0;try{e.dispatchEvent(new Event(`input`))}finally{d=!1}}}function x(e){for(let[t,n]of Object.entries(s))for(let r of n)b(r,String(e[t]??``))}for(let e of Object.values(s))for(let t of e){let n=()=>{if(!d){for(let n of e)n!==t&&b(n,t.value);y()}};t.addEventListener(`input`,n),t.addEventListener(`change`,n)}function S(){x($s[n.value]),y()}n.addEventListener(`change`,S),r.addEventListener(`click`,S),a.addEventListener(`change`,()=>y()),Gl(`drain-diameter`).addEventListener(`input`,_);function C(e){let t=e??void 0;n.value=t?.preset??`custom`,f=t?.buildDirection??[0,0,1];let r=Object.keys(Hl).find(e=>Hl[e].every((e,t)=>e===f[t]));o.hidden=!!r,o.textContent=`Saved (`+f.map(e=>Number(e.toPrecision(4))).join(`, `)+`)`,a.value=r??`vector`,x(tc(t)),y(!1)}return C(),{restore:C,limits:g,validate:h,direction:p,snapshot:()=>c,faceCleared:()=>y(!1),reviewChanged(e){l=e?.report,v()},setBusy(e){n.disabled=r.disabled=e;for(let[t]of Object.values(s))t.disabled=e}}}var ql=e=>document.getElementById(e),Jl={format:`mesh-format`,quality:`export-quality`,refine:`refine-gyroid`,flat:`export-simplify`,curved:`export-simplify-curved`,tolerance:`export-simplify-deviation`,locations:`export-deviation-report`,overlay:`export-deviation-overlay`};function Yl(){return Object.fromEntries(Object.entries(Jl).map(([e,t])=>{let n=ql(t);return[e,n.type===`checkbox`?n.checked:n.value]}))}function Xl(e){let t=ql(`review-results`),n=document.createElement(`table`);t.replaceChildren(n);let{preview:r,exported:i,deviation:a,previewGrid:o,exportGrid:s}=e,c=e=>Number.isFinite(e)?Number(e.toPrecision(5)):`Unavailable`;function l(e,t,r,i=!1){let a=n.insertRow();for(let[n,o]of[e,t,r].entries()){let e=document.createElement(i||!n?`th`:`td`);e.textContent=o??`Skipped`,!i&&n===2&&t!==r&&(e.className=`changed`),a.append(e)}}function u(e){let n=document.createElement(`p`);n.className=`micro`,n.textContent=e,t.append(n)}l(`Mesh`,`Preview`,`Export`,!0),l(`Quality`,r.quality,i.quality),l(`Grid step`,c(r.step),c(i.step)),l(`Triangles`,r.triangles,i.triangles);for(let[e,t]of Object.entries({surfaceComponents:`Surfaces`,openEdges:`Open edges`,nonManifoldEdges:`Non-manifold edges`,windingConflicts:`Winding conflicts`,degenerate:`Degenerate faces`}))l(t,r.topology[e],i.topology[e]);if(l(`Build grid`,`Preview`,`Export`,!0),l(`Enclosed pockets`,o.enclosed?.pockets,s.enclosed?.pockets),l(`Enclosed mm³`,c(o.enclosed?.volume),c(s.enclosed?.volume)),l(`Restricted mm³`,c(o.restrictedVolume),c(s.restrictedVolume)),l(`Probe Ø`,c(o.probeDiameter),c(s.probeDiameter)),r.reduced&&u(`Preview counts describe the reduced desktop display. Grid step describes the original build.`),e.options.overlay&&a.status===`sampled`&&u(`Over-tolerance lines start on the preview in orange and on the export in blue.`),o.status===`sampled`){u(`Build grid estimates precede loose piece removal and simplification.`);let e=document.createElement(`button`);e.className=`link-button`,e.textContent=`Inspect preview pockets`,e.onclick=()=>{ql(`voids-card`).open=!0,ql(`voids-card`).scrollIntoView({block:`center`})},t.append(e)}else u(`Build grid checks skipped.`);if(a.status===`sampled`){u(`Sampled deviation · `+c(a.tolerance)+` mm tolerance (coarser grid step).`);for(let[e,t]of[[`Preview → export`,a.previewToExport],[`Export → preview`,a.exportToPreview]])u(e+` · max `+c(t.max)+` mm · `+t.outsideTolerance+` of `+t.samples+` samples above tolerance · `+t.unmatchedComponents+` possibly unmatched surfaces.`);u(`Up to 8192 triangle centres each way, plus a probe for each missed component when checking matches. Small changes may be missed.`)}else u(`Deviation and unmatched surfaces `+a.status+(a.reason?` · `+a.reason:``));i.simplification&&u(i.simplification),i.issues&&u(`Export mesh · `+i.issues),e.options.asBuiltOnly&&u(`This mode exports the build as generated. Resolution and simplification overrides are unavailable.`),u(`Export self-intersections skipped.`)}function Zl(e,t,n,r){let i,a,o=()=>Al(...e(),Yl());function s(e){i?.overlay&&n(),r?.(null),i=a=null,ql(`export-review`).hidden=!1,ql(`review-status`).textContent=e,ql(`review-results`).replaceChildren(),ql(`save-reviewed`).disabled=ql(`save-review`).disabled=!0}function c(){(i||a)&&s(`Stale · review again`)}for(let e of Object.values(Jl))for(let t of[`input`,`change`])ql(e).addEventListener(t,c);function l(){return i&&i.key===o()?!0:(c(),!1)}return ql(`save-reviewed`).onclick=()=>{if(!l())return;let{file:e,name:n,report:r,deviationReport:a}=i,o=r.options.format;t(e,n+`.`+o,`model/`+o),a&&t(a,n+`-deviation.json`,`application/json`)},ql(`save-review`).onclick=()=>{l()&&t(JSON.stringify(i.report,null,2),i.name+`-review.json`,`application/json`)},{invalidate:c,cancel(){a&&s(`Review cancelled`)},start(){s(`Reviewing export…`),a=o()},fail(e){s(`Inconclusive · `+e)},finish(e){return a===o()?(i={...e,key:a},a=null,Xl(e.report),r?.(i),ql(`review-status`).textContent=e.file?`Reviewed · `+e.report.options.format.toUpperCase():`3MF blocked by mesh issues`,ql(`save-reviewed`).disabled=!e.file,ql(`save-review`).disabled=!1,ql(`export-review`).scrollIntoView({block:`nearest`}),!0):(c(),!1)}}}var Ql=`0.1.1`,$l=[],eu=1;function tu(){return globalThis.simplicitDiagnostics?.tracing===!0}function nu(){return Math.round((performance.timeOrigin+performance.now())*1e3)}function ru(e,t=`page`,n){if(!tu())return()=>{};let r=nu();return i=>{$l.push({name:e,cat:t,ph:`X`,ts:r,dur:Math.max(1,nu()-r),pid:eu,tid:t,...n||i?{args:{...n,...i}}:{}})}}function iu(e=[],t=``){if(tu())for(let{name:n,startUs:r,durUs:i,thread:a=`rust`}of e)$l.push({name:t+n,cat:a,ph:`X`,ts:r,dur:Math.max(1,i),pid:eu,tid:a})}function au(){$l.length=0}var ou=100,su=150,cu=500,lu=[],uu=`starting up`,du=0,fu=null;function pu(e){let t={at:new Date().toISOString(),text:e};return lu.push(t),lu.length>cu&&lu.shift(),console.info(`[performance] ${e}`),fu?.(`${t.at} ${e}`),t}function mu(e){uu=e,du=performance.now()}function hu(e){return pu(e)}function gu(e){return Math.round(e).toLocaleString(`en-US`)}function _u({writeLine:e,startupFacts:t={}}={}){fu=e??null,pu(`Startup. ${Object.entries(t).filter(([,e])=>e!=null&&e!==``).map(([e,t])=>`${e}: ${t}`).join(`; `)}`);let n=globalThis.document,r=n?.hidden===!0,i=()=>{n.hidden&&(r=!0)};n?.addEventListener?.(`visibilitychange`,i);let a=performance.now()+ou,o=setInterval(()=>{let e=performance.now(),t=e-a;if(t>su&&!r){let n=e-t-du<6e4?` after ${uu}`:``;pu(`Window blocked for ${gu(t)} ms${n}`)}a=e+ou,r=n?.hidden===!0},ou);return o?.unref?.(),()=>{clearInterval(o),n?.removeEventListener?.(`visibilitychange`,i)}}function vu({graphicsAdapter:e,engine:t}){let n=navigator.userAgent.match(/Edg\/([\d.]+)/)?.[1],r=navigator.userAgent.match(/Chrome\/([\d.]+)/)?.[1],i=performance.memory?.jsHeapSizeLimit;return{browser:n?`WebView2 / Edge ${n}`:r?`Chrome ${r}`:navigator.userAgent,"graphics adapter":e,"CPU threads":navigator.hardwareConcurrency,"device memory":navigator.deviceMemory?`${navigator.deviceMemory} GB or more`:void 0,"page memory limit":i?`${(i/2**30).toFixed(1)} GB`:void 0,engine:t}}var yu=4e5,bu=`modulepreload`,xu=function(e,t){return new URL(e,t).href},Su={},Cu={},wu=function(e){return e.pathname.endsWith(`.css`)},Tu=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Eu=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=xu(t,n);let r=s(t),i=wu(r);return Tu(Su,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Cu[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:bu,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Cu[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Cu[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function Du(){return typeof globalThis.__TAURI_INTERNALS__?.invoke==`function`}async function Ou(e){let{invoke:t}=await Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url),n=performance.now(),r=await t(`benchmark_transfer`,{triangles:e}),i=performance.now(),a=cn(r),o=performance.now(),s=performance.now(),c=await fetch(`http://simplicit-benchmark.localhost/${e}`);if(!c.ok)throw Error(await c.text());let l=await c.arrayBuffer(),u=(performance.now()-s)/1e3;return{triangles:a.indices.length/3,megabytes:r.byteLength/2**20,rustGenerateSeconds:a.stats.generateSeconds,invokeSeconds:(i-n)/1e3,decodeSeconds:(o-i)/1e3,fetchSeconds:u,fetchMegabytes:l.byteLength/2**20,...await ju(e)}}function ku(){return globalThis.simplicitDiagnostics?.sharedMemory!==!1&&typeof globalThis.chrome?.webview?.addEventListener==`function`}function Au(e){let t=globalThis.chrome.webview,n,r=new Promise(r=>{n=i=>{if(!e(i.additionalData))return;t.removeEventListener(`sharedbufferreceived`,n);let a=i.getBuffer();r({buffer:a,release:()=>t.releaseBuffer(a)})},t.addEventListener(`sharedbufferreceived`,n)});return r.stop=()=>t.removeEventListener(`sharedbufferreceived`,n),r}async function ju(e){if(!ku())return{sharedSeconds:null};let{invoke:t}=await Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url),n=`transfer-${Math.random()}`,r=performance.now(),i=Au(e=>e?.benchmark===n),a=await t(`benchmark_shared_transfer`,{triangles:e,tag:n}),{buffer:o,release:s}=await i,c=performance.now();try{let e=cn(o);return{sharedSeconds:(c-r)/1e3,sharedRustSeconds:a,sharedDecodeSeconds:(performance.now()-c)/1e3,sharedTriangles:e.indices.length/3}}finally{s()}}function Mu(){return globalThis.simplicitDiagnostics?.previewTriangles??(ku()?3e7:3e6)}async function Nu(e){let{invoke:t}=await Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url);if(ku()){let n=Au(t=>t?.fullMesh===e);try{await t(`take_full_mesh_shared`,{id:e})}catch(e){throw n.stop(),Error(String(e))}let{buffer:r,release:i}=await n;try{return cn(r)}finally{i()}}try{return cn(await t(`take_full_mesh`,{id:e}))}catch(e){throw e instanceof Error?e:Error(String(e))}}async function Pu(e,t,n,r,i){let{invoke:a}=await Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url);try{return{path:await a(`save_mesh_file`,{id:e,format:t,offset:n,name:r,surfaceComponents:i,path:globalThis.simplicitDiagnostics?.savePath??null})}}catch(e){if(String(e).includes(`no longer available`))return{path:void 0};throw Error(String(e))}}var Fu=Date.now()*1e3;function Iu(e,t,n,r){let i=Fu++;globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.lastNativeJob=i);let a;return{promise:new Promise((o,s)=>{let c=!1,l=(e,t)=>{c||(c=!0,e(t))};a=()=>{l(s,new DOMException(`Operation cancelled.`,`AbortError`)),Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`cancel_build`,{id:i})).catch(()=>{})};let u={"x-simplicit-job":String(i)},d=Vu(t),f=r=>{let i=ru(`native engine: encode request`),a=globalThis.simplicitDiagnostics?.reuse===!1?{reuse:!1}:{},o=ln(e,r?t:Bu,{...n,part:d,...a});return i(),Hu(o,u).then(e=>{if(e.stats?.partMissing){if(r)throw Error(e.message);return f(!0)}return r&&(zu=d,globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.partsSent=(globalThis.simplicitDiagnostics.partsSent??0)+1)),e})},p=r?Eu(async()=>{let{listen:e}=await import(`./event-BRvpqQoK.js`);return{listen:e}},__vite__mapDeps([2,1]),import.meta.url).then(({listen:e})=>e(`simplicit-build-progress`,e=>{e.payload?.job===i&&!c&&r({fraction:e.payload.fraction,stage:e.payload.stage})})).catch(()=>null):Promise.resolve(null),m=p.then(()=>f(zu!==d));m.finally(()=>p.then(e=>e?.())).catch(()=>{}),m.then(e=>{if(e.status===`cancelled`)throw new DOMException(`Operation cancelled.`,`AbortError`);e.status===`built`&&(e.stats.nativeJob=i),l(o,e)}).catch(e=>l(s,e instanceof Error||e instanceof DOMException?e:Error(String(e))))}),cancel:a}}var Lu=new WeakMap,Ru=1,zu=null,Bu=new Float32Array;function Vu(e){let t=Lu.get(e);return t||(t=`${Date.now().toString(36)}-${Ru++}`,Lu.set(e,t)),t}function Hu(e,t){let n=Number(t[`x-simplicit-job`]);return ku()?Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(async({invoke:r})=>{let i=Au(e=>e?.job===n);try{await r(`build_lattice_shared`,e,{headers:t})}catch(e){throw i.stop(),e}let{buffer:a,release:o}=await i,s=ru(`native engine: decode from shared memory`);try{return cn(a)}finally{o(),s()}}):Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:n})=>n(`build_lattice`,e,{headers:t})).then(e=>cn(e))}function Uu(e,t,n){let r=Fu++,i;return{promise:new Promise((a,o)=>{let s=!1,c=(e,t)=>{s||(s=!0,e(t))};i=()=>{c(o,new DOMException(`Operation cancelled.`,`AbortError`)),Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`cancel_build`,{id:r})).catch(()=>{})};let l=n?Eu(async()=>{let{listen:e}=await import(`./event-BRvpqQoK.js`);return{listen:e}},__vite__mapDeps([2,1]),import.meta.url).then(({listen:e})=>e(`simplicit-build-progress`,e=>{e.payload?.job===r&&!s&&n({fraction:e.payload.fraction,stage:e.payload.stage})})).catch(()=>null):Promise.resolve(null),u=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),d=l.then(()=>Eu(()=>import(`./core-CSf8FaVs.js`),__vite__mapDeps([0,1]),import.meta.url)).then(({invoke:e})=>{if(s)throw new DOMException(`Operation cancelled.`,`AbortError`);return e(`repair_mesh`,u,{headers:{"x-simplicit-job":String(r),"x-simplicit-repair-detail":t}})});d.finally(()=>l.then(e=>e?.())).catch(()=>{}),d.then(e=>c(a,Wu(e))).catch(e=>c(o,e instanceof Error?e:Error(String(e))))}),cancel:i}}function Wu(e){let t=e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer??e,e.byteOffset??0,e.byteLength),n=new DataView(t.buffer,t.byteOffset,4).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),i=Math.ceil((4+n)/4)*4;return{positions:new Float32Array(t.slice(i).buffer),report:r}}function Gu(e,t){let n=Fu++,r=!1,i=t?Eu(async()=>{let{listen:e}=await import(`./event-BRvpqQoK.js`);return{listen:e}},__vite__mapDeps([2,1]),import.meta.url).then(({listen:e})=>e(`simplicit-fea-progress`,e=>{e.payload?.job===n&&!r&&t({iteration:e.payload.iteration,residual:e.payload.residual})})).catch(()=>null):Promise.resolve(null),a=i.then(()=>Eu(()=>import(`./core-CSf8FaVs.js`),__vite__mapDeps([0,1]),import.meta.url)).then(({invoke:t})=>t(`solve_elastic`,e,{headers:{"x-simplicit-job":String(n)}}));return a.finally(()=>{r=!0,i.then(e=>e?.())}).catch(()=>{}),{promise:a,cancel:()=>{Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`cancel_build`,{id:n})).catch(()=>{})}}}function Ku(e){let t=Fu++;return{promise:Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:n})=>n(`analyze_surface`,e,{headers:{"x-simplicit-job":String(t)}})),cancel:()=>{Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`cancel_build`,{id:t})).catch(()=>{})}}}var qu=()=>new URL(`vendor/`,globalThis.document?.baseURI??globalThis.location.href).href,Ju=null,Yu=!1,Xu=null,Zu=null;function Qu(){return Du()||typeof WebAssembly!=`object`||typeof Worker!=`function`?Promise.resolve(!1):(Ju??=fetch(new URL(`simplicit-engine/simplicit_engine.js`,qu())).then(async e=>e.ok&&(e.headers.get(`content-type`)??``).includes(`javascript`)&&(await e.text()).includes(`initSync`)).catch(()=>!1),Ju)}function $u(){return globalThis.simplicitDiagnostics?.wasmEngine===!1?Promise.resolve(!1):Qu()}function ed(){if(!Xu){Xu=new Worker(new URL(new URL(`wasm-engine.worker-BxI2U0PB.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),Zu=new Promise((e,t)=>{Xu.onmessage=({data:n})=>n.type===`loaded`?e(n.threads):t(Error(n.message)),Xu.onerror=e=>t(Error(e.message||`The WebAssembly engine did not start.`))}),Xu.postMessage({type:`load`,vendor:qu()});let e=Zu;Zu=Promise.race([e,new Promise((e,t)=>setTimeout(()=>t(Error(`it did not start within 30 s`)),3e4))])}return{worker:Xu,loading:Zu}}function td(){Xu?.terminate(),Xu=null,Zu=null,dd=null}var nd=Promise.resolve();function rd(e,t){let n;return{promise:new Promise((r,i)=>{let a=!1,o=!1,s,c=(e,t)=>{a||(a=!0,s?.(),e(t))};n=()=>{a||(o&&td(),c(i,new DOMException(`Operation cancelled.`,`AbortError`)))},nd=nd.then(()=>new Promise(n=>{if(s=n,a)return n();o=!0;let{worker:l,loading:u}=ed();u.then(()=>{a||(l.onmessage=({data:e})=>{if(e.type===`answered`)return c(r,e.answer);td(),c(i,Error(`The WebAssembly engine failed: ${e.message}`))},l.onerror=e=>{td(),c(i,Error(`The WebAssembly engine failed: ${e.message||`it stopped unexpectedly`}.`))},l.postMessage(e,t))}).catch(e=>{a||(td(),Yu=!1,c(i,Object.assign(Error(`The Rust engine (WebAssembly) did not start: ${e.message}`),{engineStart:!0})))})}))}),cancel:n}}function id(){return Yu&&globalThis.simplicitDiagnostics?.wasmEngine!==!1}function ad(){return $u().then(e=>(Yu=e,e))}function od(){return Du()?`native`:id()?`wasm`:null}function sd(e=od()){return e===`wasm`?`Rust solver (WebAssembly)`:`native solver`}function cd(e,t,n={}){let r=pd(t),i=globalThis.simplicitDiagnostics?.reuse===!1?{reuse:!1}:{},a=null,o=s=>{let c=ln(e,s?t:fd,{...n,part:r,...i});return a=rd({type:`build`,request:c},[c.buffer]),a.promise.then(e=>{if(e.stats?.partMissing){if(s)throw Error(e.message);return o(!0)}return s&&(dd=r,globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.wasmPartsSent=(globalThis.simplicitDiagnostics.wasmPartsSent??0)+1)),e})};return{promise:o(dd!==r),cancel:()=>a?.cancel()}}var ld=new WeakMap,ud=1,dd=null,fd=new Float32Array;function pd(e){let t=ld.get(e);return t||(t=`wasm-${ud++}`,ld.set(e,t)),t}function md(e,t){let n=e.slice(),r=rd({type:`call`,kind:`repair`,bytes:n,detail:t},[n.buffer]);return{promise:r.promise.then(Wu),cancel:r.cancel}}function hd(e){let t=e.slice();return rd({type:`call`,kind:`elastic`,bytes:t},[t.buffer])}function gd(e){let t=e.slice();return rd({type:`call`,kind:`surface`,bytes:t},[t.buffer])}var _d;function vd(){return _d??=new Promise((e,t)=>{let n=indexedDB.open(`simplicit-autosave`,1);n.onupgradeneeded=()=>n.result.createObjectStore(`drafts`),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}).catch(e=>{throw _d=void 0,e}),_d}var yd=new WeakMap;function bd({source:e,settings:t,positions:n,script:r}){Cl({version:1,source:e,settings:t,...r?{script:r}:{}},n.length/9);let i=new Map;function a(e){yd.has(e)||yd.set(e,`asset:`+crypto.randomUUID());let t=yd.get(e);return i.set(t,e),t}let{faces:o,...s}=e,c={source:s,settings:t,positions:a(n)};return o&&(c.faces=a(o)),t.regions&&(c.settings={...t,regions:t.regions.map(e=>e.shape===`mesh`?{...e,positions:a(e.positions)}:e)}),r&&(c.script=r),c.keys=[...i.keys()],{draft:c,assets:i}}function xd(e,t){function n(e){let n=t.get(e);if(!n)throw Error(`Missing draft geometry.`);return yd.set(n,e),n}let r=n(e.positions);if(!(r instanceof Float32Array)||!r.length||r.length%9)throw Error(`Invalid draft geometry.`);let i={...e.source};e.faces&&(i.faces=n(e.faces));let a={...e.settings};a.regions&&=a.regions.map(e=>e.shape===`mesh`?{...e,positions:n(e.positions)}:e);let o=e.script;return Cl({version:1,source:i,settings:a,...o?{script:o}:{}},r.length/9),{source:i,settings:a,positions:r,...o?{script:o}:{}}}async function Sd(e,t){let n=await vd();return new Promise((r,i)=>{let a=n.transaction(`drafts`,e),o=a.objectStore(`drafts`),s=o.get(`current`),c;s.onsuccess=()=>{try{c=t(o,s.result)}catch(e){a.abort(),i(e)}},a.oncomplete=()=>r(c),a.onabort=()=>i(a.error??Error(`Autosave transaction aborted.`))})}async function Cd(){let{draft:e,assets:t}=await Sd(`readonly`,(e,t)=>{let n=new Map;if(t&&!(t instanceof ArrayBuffer))for(let r of t.keys){let t=e.get(r);t.onsuccess=()=>n.set(r,t.result)}return{draft:t,assets:n}});if(e)return e instanceof ArrayBuffer?Dl(e):xd(e,t)}function wd(e){let{draft:t,assets:n}=bd(e);return Sd(`readwrite`,(e,r)=>{let i=new Set(r?.keys);for(let t of i)n.has(t)||e.delete(t);for(let[t,r]of n)i.has(t)||e.put(r,t);e.put(t,`current`)})}function Td(e,t,n=150){let r,i=!1,a,o=0;async function s(){if(clearTimeout(r),r=void 0,i||!a)return;i=!0;let n=o,c=a;a=void 0;try{await e(c),n===o&&t(`Draft saved on this device`)}catch{n===o&&t(`Current draft could not be saved`)}finally{i=!1,a&&!r&&s()}}function c(e){o++,clearTimeout(r),a=e,t(`Saving draft…`),r=setTimeout(s,n)}return{schedule:c,flush:s}}var Ed={draft:1.6,balanced:1,fine:.5},Dd=e=>Number.isFinite(e)&&Number.isFinite(Math.fround(e))&&Math.fround(e)>0;function Od({dimensionsMm:e,cellMm:t,wallMm:n,phaseCycles:r=[0,0,0],quality:i}){if(e?.length!==3||!e.every(e=>Dd(e)&&Dd(Math.fround(e)/2))||!Dd(t)||!Dd(Math.fround(n)/2)||Math.fround(n)>=Math.fround(t)||!Number.isFinite(Math.fround(2*Math.PI/t))||r?.length!==3||!r.every(e=>Number.isFinite(e)&&Math.abs(e)<=1)||!Object.hasOwn(Ed,i))throw Error(`Use positive dimensions, cell size and wall thickness representable in Float32, with a wall thinner than the cell.`);return{schema:1,type:`gyroid-sheet`,units:`millimeter`,dimensionsMm:[...e],cellMm:t,wallMm:n,phaseCycles:[...r],clipping:{type:`centered-box`,latticeAnchor:`box-minimum`},quality:i}}function kd({dimensionsMm:e}){return{min:e.map(e=>-e/2),max:e.map(e=>e/2)}}var Ad=e=>document.getElementById(e),jd=12e4,Md=`This operation has been running for two minutes. It is still running and can be cancelled.`;function Nd({viewer:e,download:t,appVersion:n,onEnter:r,onLeave:i}){let a=Ad(`geometry-backend`),o=Ad(`fidget-form`);a.value=`legacy`;let s,c,l,u,d=!1,f,p;function m(e){return Od({dimensionsMm:[`x`,`y`,`z`].map(e=>Ad(`fidget-${e}`).valueAsNumber),cellMm:Ad(`fidget-cell`).valueAsNumber,wallMm:Ad(`fidget-wall`).valueAsNumber,quality:e})}function h(e,t=!1){let n=Ad(`fidget-status`);n.textContent=t?`Error · ${e}`:e,n.classList.toggle(`warning`,t)}let g=new Set;function _(e){e&&g.add(e);let t=Ad(`fidget-workload-warning`);t.textContent=[...g].join(` `),t.hidden=!g.size}function v(){let e=!!u;a.disabled=e;for(let t of o.querySelectorAll(`input, select`))t.disabled=e;for(let t of[`fidget-generate`,`fidget-build-export`,`fidget-export-quality`,`fidget-format`])Ad(t).disabled=e;Ad(`fidget-cancel`).hidden=!u,Ad(`fidget-export`).disabled=e||!l||d,Ad(`fidget-report`).disabled=e||!l,Ad(`fidget-variant`).disabled=e||d||!c,Ad(`fidget-variant`).options[1].disabled=!c,Ad(`fidget-project-box`).disabled=e||d||!!c||s?.report.validation.repair.status!==`available`}function y(e){let{boundsMm:t,checks:n,triangles:r,vertices:i,topology:a,repair:o}=e.validation;Ad(`fidget-mesh-info`).textContent=`${e.definition.quality} · ${e.extractor} · ${o.applied?`Box-projected mesh`:`Raw mesh`}`;let s=[[`Vertices / triangles`,`${i.toLocaleString()} / ${r.toLocaleString()}`],[`Mesh envelope`,`${t.max.map((e,n)=>+(e-t.min[n]).toFixed(3)).join(` × `)} mm`],[`Surface components`,a.surfaceComponents.toLocaleString()],...Number.isInteger(e.parameters.depth)?[[`Octree depth`,e.parameters.depth]]:[],[`Finest sampling cell`,`${e.parameters.spacingMm.toPrecision(3)} mm`],[`Generation`,`${(e.timings.initializationMs+e.timings.fieldMs+e.timings.extractionMs).toFixed(0)} ms`],[`Validation`,`${e.timings.validationMs.toFixed(0)} ms`],[`Repair`,o.applied?`Box-bound projection applied`:`None applied`],...n.map(e=>[e.name,`${e.status===`passed`?`Passed`:`Warning`}${e.detail?` · ${e.detail}`:``}${e.count===void 0?``:` · ${e.count}`}`])];Ad(`fidget-checks`).replaceChildren(...s.map(([e,t])=>{let n=document.createElement(`div`),r=document.createElement(`dt`);r.textContent=e;let i=document.createElement(`dd`);return i.textContent=t,n.append(r,i),n}))}function b(){let e=l?.report.validation.repair,t=e?.status===`over-limit`,n=Ad(`fidget-projection-warning`),r=e?.limitMm.toFixed(2),i=e?.requiredDisplacementMm.toPrecision(4),a=t?`Projection refused · ${i} mm required, ${r} mm limit. Raw mesh extends beyond the box.`:``;n.textContent=a,n.hidden=!t;let o=Ad(`fidget-projection-info`);o.classList.toggle(`warning`,t),o.textContent=a||(e?.applied?`Projection moved ${e.movedVertices.toLocaleString()} vertices up to ${i} mm. Limit ${r} mm.`:e?.status===`available`?`${i} mm maximum movement required. Limit ${r} mm.`:e?.status===`not-needed`?`The raw mesh is within the box.`:`Projection moves vertices by at most 0.10 mm.`);let s=Ad(`fidget-export-selection`);s.classList.toggle(`warning`,t),s.textContent=t?`Export will contain the raw mesh outside the requested box. Projection was refused at ${i} mm (limit ${r} mm).`:e?`${e.applied?`Box-projected`:`Raw`} mesh selected for export.`:``,Ad(`fidget-export`).textContent=t?`Export Raw Mesh Anyway (Experimental)`:`Export Anyway (Experimental)`}function x(t){l=t===`projected`?c:s,f=void 0;let{mesh:n,report:r}=l;Ad(`fidget-variant`).value=t,e?.setExperimental(kd(r.definition),n),Ad(`lattice-view`).click();let i=r.purpose===`export`?`EXPORT MESH`:`PREVIEW`;Ad(`result-badge`).textContent=`FIDGET ${i} · ${t.toUpperCase()}`,Ad(`result-badge`).classList.remove(`stale`),y(r),b(),h(`Selected ${r.validation.triangles.toLocaleString()} triangles. Review the quality report before export.`)}async function S(e,t){if(u)return;let n;try{n=ba(new Worker(new URL(new URL(`fidget.worker-uHu8Yqj3.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),e,{onProgress:({stage:e,warning:t})=>{t&&_(t),e&&h(e)},read(e){if(e.type===`error`)throw Error(e.message);return e}}),u=n,v();let r=setTimeout(()=>_(Md),jd);try{t(await n.promise)}finally{clearTimeout(r),g.delete(Md),_()}}catch(e){e.name===`AbortError`?h(`Operation cancelled.`):h(e.message,!0)}finally{u===n&&(u=void 0),v()}}function C(e,t){if(!o.reportValidity())return;let r;try{r=m(e)}catch(e){h(e.message,!0);return}g.clear(),_(),h(`Starting geometry worker…`);let i=new URL(`vendor/fidget/simplicit_fidget.js`,document.baseURI).href;S({type:`generate`,definition:r,glueUrl:i},({mesh:e,report:r})=>{let{extractor:i,frame:a,parameters:o}=e;s={mesh:e,report:{...r,appVersion:n,extractor:i,frame:a,parameters:o,purpose:t,variant:`raw`}},c=void 0,d=!1,x(`raw`)})}a.addEventListener(`change`,()=>{let t=a.value===`fidget`;for(let e of[`legacy-controls`,`legacy-inspector`])Ad(e).hidden=t;for(let e of[`fidget-form`,`fidget-inspector`])Ad(e).hidden=!t;if(t){p=document.querySelector(`[data-view].active`),r();let t=[`x`,`y`,`z`].map(e=>Ad(`fidget-${e}`).valueAsNumber);e?.setExperimental(kd({dimensionsMm:t.every(e=>e>0&&Number.isFinite(Math.fround(e)))?t:[30,30,30]})),Ad(`lattice-view`).click()}else s=c=l=void 0,d=!1,f=void 0,Ad(`fidget-variant`).value=`raw`,b(),e?.setExperimental(),i(),p?.click(),Ad(`fidget-mesh-info`).textContent=`Generate a gyroid to see its quality report.`,Ad(`fidget-checks`).replaceChildren(),g.clear(),_(),h(``);v()}),o.addEventListener(`input`,()=>{l&&(d=!0,Ad(`result-badge`).textContent=`SETTINGS CHANGED`,Ad(`result-badge`).classList.add(`stale`),h(`Generate to preview and export the edited geometry.`),v())}),o.addEventListener(`submit`,e=>{e.preventDefault(),C(Ad(`fidget-quality`).value,`preview`)}),Ad(`fidget-build-export`).addEventListener(`click`,()=>C(Ad(`fidget-export-quality`).value,`export`)),Ad(`fidget-cancel`).addEventListener(`click`,()=>u?.cancel()),Ad(`fidget-variant`).addEventListener(`change`,e=>x(e.target.value)),Ad(`fidget-project-box`).addEventListener(`click`,()=>{if(!s||c||d||s.report.validation.repair.status!==`available`)return;let{mesh:e,report:t}=s;h(`Starting bounded box projection…`),S({type:`project-box`,mesh:e,definition:t.definition},({positions:n,validation:r,repairMs:i,validationMs:a})=>{let o={...t.timings,rawValidationMs:t.timings.validationMs,validationMs:a,repairMs:i,totalMs:t.timings.totalMs+i+a};c={mesh:{...e,positions:n},report:{...t,validation:r,timings:o,variant:`projected`}},Ad(`fidget-variant`).options[1].disabled=!1,x(`projected`)})}),Ad(`fidget-export`).addEventListener(`click`,()=>{if(!l||d)return;let e=Ad(`fidget-format`).value,{mesh:n,report:r}=l;h(`Preparing ${e.toUpperCase()}…`),S({type:`export`,format:e,mesh:n,report:r},({file:n,elapsedMs:i})=>{f={format:e,elapsedMs:i,bytes:n.byteLength},t(n,`gyroid-fidget-${r.definition.quality}-${r.variant}.${e}`,e===`stl`?`model/stl`:`model/3mf`),h(`Exported ${r.variant} mesh as ${e.toUpperCase()} in ${i.toFixed(0)} ms.`)})}),Ad(`fidget-report`).addEventListener(`click`,()=>{l&&t(JSON.stringify({...l.report,...f?{lastExport:f}:{}},null,2),`gyroid-fidget-quality.json`,`application/json`)})}var Pd=[[`Sheet cells`,[...L,`honeycomb`]],[`Strut cells`,Object.keys(Ht)],[`Stochastic lattices`,Zt],[`Source mesh lattices`,[`surface-edge`,`surface-dual`]],[`Custom cells`,[`custom-face`,`custom-solid`,`custom`]]];function Fd(e){let t=en(e),n=Qe(e),r=!t&&!n,i=e===`custom-solid`,a=y(e),o=Object.hasOwn(Ht,e)||e===`custom`;return{stochastic:t,surface:n,periodic:r,solid:i,tpms:a,strut:o,conformal:a||o,variation:r&&!i,regions:r,thickness:!i&&!t}}function Id(e,t,n){let r=[];for(let i=0;i+8<e.length;i+=9){let a=[e[i],e[i+1],e[i+2]],o=[e[i+3],e[i+4],e[i+5]],s=[e[i+6],e[i+7],e[i+8]],c=[0,1,2].map(e=>o[e]-a[e]),l=[0,1,2].map(e=>s[e]-a[e]),u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=Math.hypot(...u);if(!(d>0)||u[2]*t/d<.9)continue;let f=d/2,p=Math.min(64,Math.max(1,Math.ceil(Math.sqrt(f)/n)));for(let e=0;e<=p;e++)for(let t=0;e+t<=p;t++){let n=e/p,i=t/p;r.push([0,1,2].map(e=>a[e]+n*c[e]+i*l[e]))}}return r}function Ld(e){let t=e.radialThickness?.target===`shell`?e.radialThickness:void 0,n=e.shellBlend??0;if(!t)return e.shell+n;let r=Math.max(e.shell,t.outer??0,t.minimum??0);return Math.max(t.minimum??0,Math.min(t.maximum??1/0,r))+n}function Rd(e,t,{diameter:n=2.5,shell:r,perSide:i=1,sides:a=[`bottom`,`top`],field:o,inside:s}){if(!(n>0)||!(r>0)||!Number.isInteger(i)||i<1)throw Error(`Drain holes need a positive diameter, a shell, and at least one hole.`);let c=n/2,l=[0,1,2].map(e=>(t.min[e]+t.max[e])/2),u=[],d=[];for(let t of a){let a=t===`top`?1:-1,f=-a,p=[];for(let t of Id(e,a,n/4)){let e=t[2]+f*r/2,n=c+r+.1*c,i=s(t[0],t[1],e);for(let r=0;i&&r<8;r++){let a=r*Math.PI/4;i=s(t[0]+n*Math.cos(a),t[1]+n*Math.sin(a),e)}if(!i)continue;if(!o){p.push({point:t,open:null});continue}let a=t[2]+f*(r+c/2),l=o(t[0],t[1],a);for(let e=0;e<8;e++){let n=e*Math.PI/4;l=Math.min(l,o(t[0]+c*Math.cos(n),t[1]+c*Math.sin(n),a))}p.push({point:t,open:l})}if(!p.length)continue;o&&p.sort((e,t)=>t.open-e.open);let m=[];for(let e=0;e<i;e++){let t=p.filter(({point:e})=>m.every(t=>Math.hypot(e[0]-t.point[0],e[1]-t.point[1])>2*n));if(!t.length)break;let r=t.filter(({open:e})=>e>0),i=r.length?r:t,a=e===0?i[0]:i.reduce((e,t)=>{let n=Math.min(...m.map(e=>Math.hypot(t.point[0]-e.point[0],t.point[1]-e.point[1])));return n>e.spread?{item:t,spread:n}:e},{item:i[0],spread:-1/0}).item;m.push(a)}for(let{point:e,open:i}of m){let a=2*(r+c);u.push({shape:`cylinder`,mode:`exclude`,center:e.map((e,t)=>e-l[t]),size:[n,a]}),d.push({side:t,point:e,betweenStruts:i===null?null:i>0})}}return{regions:u,holes:d}}var zd={surface:`Distance from the part surface`,point:`Distance from a point`,line:`Distance from a line`,axis:`Position along an axis`,data:`Imported data (for example stress)`},Bd={surface:[`Change starts at (mm from surface)`,`Change ends at (mm from surface)`],point:[`Change starts at (mm from point)`,`Change ends at (mm from point)`],line:[`Change starts at (mm from line)`,`Change ends at (mm from line)`],axis:[`Change starts at (mm from low side)`,`Change ends at (mm from low side)`],data:[`Change starts at value`,`Change ends at value`]},Vd=e=>Number.isFinite(e)?Number(e.toPrecision(4)).toString():`—`;function Hd({$:e,partSize:t,sourceCenter:n,onChange:r,onError:i,currentLattice:a=()=>null}){let o=e(`field-layers`),s=!1;function c(e,t){return[...e.querySelectorAll(`[data-${t}]`)].map(e=>e.valueAsNumber)}function l(e){let t=e.querySelector(`[data-source]`).value,n=(t,n)=>{let r=e.querySelector(t);r.hidden=!n;for(let e of r.querySelectorAll(`input, select, button`))e.disabled=s||!n};n(`[data-point-fields]`,t===`point`||t===`line`),n(`[data-end-fields]`,t===`line`),n(`[data-axis-field]`,t===`axis`),n(`[data-data-fields]`,t===`data`),e.querySelector(`[data-point-fields] legend, [data-point-fields] .micro`).textContent=t===`line`?`Line start, mm from the part centre`:`Point, mm from the part centre`;let[r,i]=Bd[t];e.querySelector(`[data-from-label]`).textContent=r,e.querySelector(`[data-to-label]`).textContent=i;let c=[...o.children].indexOf(e);e.querySelector(`legend`).textContent=`Field ${c+1}`,n(`[data-combine-field]`,c>0);for(let t of e.querySelectorAll(`[data-source], [data-from], [data-to], [data-start], [data-end-thickness], [data-curve], [data-remove]`))t.disabled=s;let l=e.querySelector(`[data-data-status]`),u=e.data?.analysis;e.querySelector(`[data-import-fields]`).hidden=!!u,l.textContent=u?`From the load analysis: ${Vd(e.data.valueRange[0])} to ${Vd(e.data.valueRange[1])} mm, graded for ${u.pattern??`the`} cells of ${Vd(u.cell)} mm${u.cell!==void 0&&(u.pattern!==a()?.pattern||u.cell!==a()?.cell)?`. The lattice has changed since: grade again in Loads.`:`.`}`:e.data?`${e.data.name}: ${e.data.count.toLocaleString(`en-US`)} points, values ${Vd(e.data.valueRange[0])} to ${Vd(e.data.valueRange[1])}`:`No data loaded. Use a CSV with X, Y, Z and a value per row, in the part’s own coordinates.`}function u(){for(let e of o.children)l(e);e(`add-field`).disabled=s||o.children.length>=8}function d(e){let a=document.createElement(`fieldset`);a.className=`field-layer`,a.innerHTML=`<legend>Field</legend>
      <label class="field"><span>Measures</span><select data-source>${Object.entries(zd).map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}</select></label>
      <label class="field" data-axis-field><span>Axis</span><select data-axis><option value="x">X</option><option value="y">Y</option><option value="z">Z</option></select></label>
      <div data-point-fields><p class="micro"></p><div class="triple-fields">${[`X`,`Y`,`Z`].map(e=>`<label class="field"><span>${e}</span><input data-point type="number" step="any" required></label>`).join(``)}</div></div>
      <div data-end-fields><p class="micro">Line end, mm from the part centre</p><div class="triple-fields">${[`X`,`Y`,`Z`].map(e=>`<label class="field"><span>${e}</span><input data-line-end type="number" step="any" required></label>`).join(``)}</div></div>
      <div data-data-fields>
        <div class="paired-fields" data-import-fields>
          <label class="field"><span>Data length units</span><select data-units><option>mm</option><option>cm</option><option>m</option><option>in</option></select></label>
          <div class="field"><span>&nbsp;</span><button type="button" class="secondary" data-import>Import data CSV…</button></div>
        </div>
        <p class="micro" data-data-status></p>
        <input type="file" data-file accept=".csv,.txt,.tsv,text/csv,text/plain" hidden>
      </div>
      <div class="paired-fields">
        <label class="field"><span data-from-label></span><input data-from type="number" step="any" required></label>
        <label class="field"><span data-to-label></span><input data-to type="number" step="any" required></label>
        <label class="field"><span>Thickness at start (mm)</span><input data-start type="number" min="0.001" step="any" required></label>
        <label class="field"><span>Thickness at end (mm)</span><input data-end-thickness type="number" min="0.001" step="any" required></label>
      </div>
      <div class="paired-fields">
        <label class="field"><span>Curve</span><select data-curve><option value="linear">Straight line</option><option value="smooth">Smooth (S-curve)</option><option value="ease-in">Slow start</option><option value="ease-out">Fast start</option></select></label>
        <label class="field" data-combine-field><span>With the fields above</span><select data-combine><option value="max">Thicker wins</option><option value="min">Thinner wins</option><option value="add">Add its change</option></select></label>
      </div>
      <button type="button" class="quiet" data-remove>Remove field</button>`;let s=a.querySelector(`[data-source]`);if(s.value=e.source??`surface`,a.querySelector(`[data-axis]`).value=e.axis??`z`,a.querySelectorAll(`[data-point]`).forEach((t,n)=>{t.value=e.point?.[n]??0}),a.querySelectorAll(`[data-line-end]`).forEach((t,n)=>{t.value=e.end?.[n]??[0,0,10][n]}),a.querySelector(`[data-from]`).value=e.range?.[0]??0,a.querySelector(`[data-to]`).value=e.range?.[1]??5,a.querySelector(`[data-start]`).value=e.thickness?.[0]??1.5,a.querySelector(`[data-end-thickness]`).value=e.thickness?.[1]??.8,a.querySelector(`[data-curve]`).value=e.curve??`linear`,a.querySelector(`[data-combine]`).value=e.combine??`max`,e.data){let{sourceCenter:t,...n}=e.data;a.data=n}s.addEventListener(`change`,()=>{let e=t(),n=a.querySelector(`[data-from]`),r=a.querySelector(`[data-to]`);if(s.value===`axis`){let t=`xyz`.indexOf(a.querySelector(`[data-axis]`).value);n.value=0,r.value=Vd(e?.[t]??20)}else s.value===`data`&&a.data?[n.value,r.value]=a.data.valueRange.map(Vd):s.value!==`data`&&(n.value=0,r.value=Vd(Math.max(1,Math.min(...e??[20,20,20])/4)));l(a)}),a.querySelector(`[data-axis]`).addEventListener(`change`,()=>{let e=`xyz`.indexOf(a.querySelector(`[data-axis]`).value),n=t();n&&(a.querySelector(`[data-to]`).value=Vd(n[e]))});let c=a.querySelector(`[data-file]`);a.querySelector(`[data-import]`).addEventListener(`click`,()=>c.click()),c.addEventListener(`change`,async()=>{let e=c.files[0];if(c.value=``,e)try{if(!n())throw Error(`Load the part before importing data in its coordinates.`);a.data=N(await e.text(),a.querySelector(`[data-units]`).value),[a.querySelector(`[data-from]`).value,a.querySelector(`[data-to]`).value]=a.data.valueRange.map(Vd),l(a),r()}catch(e){i(e.message)}}),a.querySelector(`[data-remove]`).addEventListener(`click`,()=>{a.remove(),u(),r()}),o.append(a),l(a)}function f(){let e=!o.children.length,n=t();d(e?{source:`surface`,range:[0,Vd(Math.max(1,Math.min(...n??[20,20,20])/4))],thickness:[1.5,.8]}:{source:`axis`,axis:`z`,range:[0,Vd(n?.[2]??20)],thickness:[1.2,.8],combine:`max`})}return e(`add-field`).addEventListener(`click`,()=>{f(),u(),r()}),{read(){if(!e(`fields-enabled`).checked||!o.children.length)return;let t=e(`field-maximum`).value;return{minimum:e(`field-minimum`).value===``?gt:e(`field-minimum`).valueAsNumber,...t===``?{}:{maximum:e(`field-maximum`).valueAsNumber},layers:[...o.children].map((e,t)=>{let r=e.querySelector(`[data-source]`).value,i=n();return{source:r,...r===`axis`?{axis:e.querySelector(`[data-axis]`).value}:{},...r===`point`||r===`line`?{point:c(e,`point`)}:{},...r===`line`?{end:c(e,`line-end`)}:{},...r===`data`?{data:e.data?{...e.data,...i?{sourceCenter:i}:{}}:null}:{},range:[e.querySelector(`[data-from]`).valueAsNumber,e.querySelector(`[data-to]`).valueAsNumber],thickness:[e.querySelector(`[data-start]`).valueAsNumber,e.querySelector(`[data-end-thickness]`).valueAsNumber],curve:e.querySelector(`[data-curve]`).value,...t?{combine:e.querySelector(`[data-combine]`).value}:{}}})}},restore(t){o.replaceChildren(),e(`fields-enabled`).checked=!!t,e(`field-minimum`).value=t?.minimum??.1,e(`field-maximum`).value=t?.maximum??``;for(let e of t?.layers??[])d(e);u()},sync(t,n){s=t,e(`fields-enabled`).disabled=s||!n,e(`field-stack`).hidden=!n||!e(`fields-enabled`).checked;for(let t of[`field-minimum`,`field-maximum`,`preview-field`])e(t).disabled=s||e(`field-stack`).hidden;if(u(),e(`field-stack`).hidden)for(let e of o.querySelectorAll(`input, select, button`))e.disabled=!0;e(`add-field`).disabled||=e(`field-stack`).hidden},setAnalysisLayer(t,{minimum:n,maximum:r,replace:i=!1}){for(let e of[...o.children])(i||e.data?.analysis)&&e.remove();e(`fields-enabled`).checked=!0,e(`field-minimum`).value=n,e(`field-maximum`).value=r,d(t),o.prepend(o.lastElementChild),u()},ensureLayer(){o.children.length||f()}}}function Ud(e,t,n){let r=new Set(n),i=0;for(let e of t)r.has(e)&&i++;let a=new Float32Array(9*i),o=0;for(let n=0;n<t.length;n++)r.has(t[n])&&(a.set(e.subarray(9*n,9*n+9),o),o+=9);return a}var Wd=25e4;function Gd(e){let t=Math.max(...e.max.map((t,n)=>t-e.min[n]));return Number((t/8).toPrecision(2))}function Kd(e,{study:t,groups:n}){let r=null,i=null;e.probes.forEach((e,n)=>{if(!e)return;let a=Math.hypot(...e.displacement);(!r||a>r.size)&&(r={size:a,displacement:e.displacement,point:[0,1,2].map(e=>t.probes[3*n+e])}),(i===null||e.vonMises>i)&&(i=e.vonMises)});let a=new Set(n.supports),o=[0,0,0];for(let{face:t,force:n}of e.reactions)a.has(t)&&n.forEach((e,t)=>{o[t]+=e});return{compliance:e.loadWork,strainEnergy:e.strainEnergy,largest:r,largestStress:i,reaction:o,probed:e.probes.filter(Boolean).length,probes:e.probes.length}}function qd({probed:e,probes:t}){return e?null:t?`No sample point landed inside the part, so it cannot be coloured by displacement. Check that its surface is closed and its triangles face outward.`:`The part has more than ${Wd.toLocaleString(`en-US`)} vertices, too many to colour by displacement.`}var Jd=[[.16,.2,.5],[.13,.55,.6],[.35,.75,.38],[.98,.86,.25]];function Yd(e,t){let n=e.probes.map(e=>e?Math.hypot(...e.displacement):-1),r=0;for(let e of n)e>r&&(r=e);r||=1;let i=new Float32Array(3*t.length);for(let e=0;e<t.length;e++){let a=t[e]<0?-1:n[t[e]],o=[.55,.55,.55];if(a>=0){let e=Math.min(1,a/r)*(Jd.length-1),t=Math.min(Jd.length-2,Math.floor(e)),n=e-t;o=Jd[t].map((e,r)=>e+n*(Jd[t+1][r]-e))}i.set(o,3*e)}return{colors:i,largest:r}}var Xd=new TextEncoder,Zd=new TextDecoder;function Qd(e){let t=Float64Array.from(e.positions),n=Uint32Array.from(e.triangles),r=Uint32Array.from(e.faces),i=Float64Array.from(Array.isArray(e.probes)?e.probes.flat():e.probes??[]);if(t.length%3||n.length%3||i.length%3)throw Error(`Positions, triangles and probes come in threes.`);if(r.length!==n.length/3)throw Error(`Every triangle needs a face tag.`);let a=Xd.encode(JSON.stringify({vertexCount:t.length/3,triangleCount:r.length,probeCount:i.length/3,youngsModulus:e.youngsModulus,poissonRatio:e.poissonRatio,supports:e.supports,loads:e.loads,cellSize:e.cellSize,degree:e.degree??3})),o=Math.ceil((12+a.length)/8)*8,s=new Uint8Array(o+8*(t.length+i.length)+4*(n.length+r.length)),c=new DataView(s.buffer);s.set(Xd.encode(`SFCM`),0),c.setUint32(4,1,!0),c.setUint32(8,a.length,!0),s.set(a,12);let l=o;for(let e of t)c.setFloat64(l,e,!0),l+=8;for(let e of i)c.setFloat64(l,e,!0),l+=8;for(let e of n)c.setUint32(l,e,!0),l+=4;for(let e of r)c.setUint32(l,e,!0),l+=4;return s}function $d(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);if(t.length<8||Zd.decode(t.subarray(0,4))!==`SFCR`)throw Error(`The surface analysis sent an unreadable answer.`);let n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=n.getUint32(4,!0),i=Math.ceil((8+r)/8)*8;if(i>t.length)throw Error(`The surface analysis answer is truncated.`);let a;try{a=JSON.parse(Zd.decode(t.subarray(8,8+r)))}catch{throw Error(`The surface analysis sent an unreadable answer.`)}let o=a?.probeCount??0;if(!Number.isInteger(o)||o<0)throw Error(`The surface analysis sent an unreadable answer.`);if(t.length<i+32*o)throw Error(`The surface analysis answer is truncated.`);if(t.length>i+32*o)throw Error(`The surface analysis sent an unreadable answer.`);let s=[];for(let e=0;e<o;e++){let t=i+32*e,r=[0,1,2,3].map(e=>n.getFloat64(t+8*e,!0));s.push(Number.isNaN(r[3])?null:{displacement:r.slice(0,3),vonMises:r[3]})}return{...a,probes:s}}async function ef(e,{signal:t,runNative:n}={}){let r=od(),i=n??(r===`native`?Ku:r===`wasm`?gd:null);if(!i)throw Error(`Surface analysis needs the Rust engine: the desktop app, or a browser that loaded its WebAssembly build.`);let a=i(Qd(e)),o=()=>a.cancel();t?.aborted&&o(),t?.addEventListener(`abort`,o,{once:!0});try{return $d(await a.promise)}finally{t?.removeEventListener(`abort`,o)}}var tf=5217279,nf=0xff9a3c,rf=e=>e.toLocaleString(void 0,{maximumSignificantDigits:4});function af({$:e,viewer:t,part:n,runWorker:r,showNotice:i,clearNotice:a,stopOtherPicks:o,onChange:s=()=>{},onColors:c=()=>{}}){let l=null,u=null,d=null,f=null,p=0,m=0,h=new Set,g=new Set,_=null,v=null,y=null,b=!1,x=!1,S=t=>{e(`stiffness-status`).textContent=t},C=()=>!!od()||!!globalThis.simplicitDiagnostics?.surfaceAnalysis;function w(){v?.abort(),l=n()?.positions??null,p++,u=null,d=null,f=null,h=new Set,g=new Set,y=null,b=!1,D(),t()?.setAnalysisFaces(),t()?.setSourceColors();let r=n();e(`stiffness-angle-field`).hidden=!!r?.stepFaces?.length,e(`stiffness-cell`).placeholder=r?`${Gd(r.bounds)} (suggested)`:``,e(`stiffness-desktop-note`).hidden=C(),S(``),E()}function T(){let t=n();if(!t)return Promise.reject(Error(`Open a part first.`));if(t.positions!==l&&w(),u)return Promise.resolve(u);if(!d){let i=p,a=Number(e(`stiffness-angle`).value);f=a,d=r({type:`segment-faces`,positions:t.positions,featureAngle:a,ranges:t.stepFaces?.length?t.stepFaces.map(({first:e,last:t})=>({first:e,last:t})):void 0}).then(({tags:e,faces:r})=>{if(n()?.positions!==t.positions)throw Error(`The part changed.`);return i===p?(u={tags:e,faces:r},u):T()},e=>{throw i===p&&(d=null),e})}return d}function E(){let r=e=>`${e.size} face${e.size===1?``:`s`}`;e(`stiffness-faces`).textContent=h.size||g.size?`Fixed: ${r(h)}. Loaded: ${r(g)}.`:`No faces selected. Select the fixed faces (supports), then the faces the force is applied to.`,e(`stiffness-clear`).hidden=!h.size&&!g.size;let i=n();!u||!i||b?t()?.setAnalysisFaces():t()?.setAnalysisFaces([{positions:Ud(i.positions,u.tags,[...h]),color:tf},{positions:Ud(i.positions,u.tags,[...g]),color:nf}])}function D(){if(m++,_){for(let t of[`stiffness-hold`,`stiffness-load`])e(t).setAttribute(`aria-pressed`,`false`);e(`stiffness-hold`).textContent=`Select fixed faces`,e(`stiffness-load`).textContent=`Select loaded faces`,_=null,t()?.setAnchorPick(null)}}async function O(r,c=``){let l=e(r===`held`?`stiffness-hold`:`stiffness-load`),d=_===r;if(o(),a(),d||!t()||!n())return;let f=m;S(`Finding faces…`);let p;try{p=await T()}catch(e){f===m&&S(e.message);return}f===m&&(S(c),b&&(b=!1,ee()),_=r,l.setAttribute(`aria-pressed`,`true`),l.textContent=`Done choosing`,document.querySelector(`[data-view="source"]`)?.click(),i(`Click faces to ${r===`held`?`fix`:`load`}; click again to remove one. The part has ${p.faces.length} face${p.faces.length===1?``:`s`}. Press Done or Escape to finish.`),t().setAnchorPick((e,t)=>{let n=u?.tags[t];if(n===void 0)return;let[i,a]=r===`held`?[h,g]:[g,h];a.has(n)?S(r===`held`?`That face is loaded. Remove it from the loaded faces first.`:`That face is fixed. Remove it from the fixed faces first.`):(S(``),i.has(n)?i.delete(n):i.add(n),E(),s())}))}function k(){let t=t=>Number(e(t).value),r=n(),i=e(`stiffness-cell`).value===``?Gd(r.bounds):t(`stiffness-cell`);return{youngsModulus:t(`stiffness-modulus`),poissonRatio:t(`stiffness-poisson`),force:[`x`,`y`,`z`].map(e=>t(`stiffness-force-${e}`)),cellSize:i,degree:t(`stiffness-degree`)}}async function A(){if(v||x)return;o();let t=n();if(!t)return;if(!C()){S(`The stiffness check needs the Rust engine: open the desktop app, or a browser that can load its WebAssembly build.`);return}if(t.report?.openEdges||t.report?.nonManifoldEdges){S(`The part must be one closed surface to analyse. Use Repair mesh first.`);return}let i=k(),a=new AbortController;v=a,e(`stiffness-run`).disabled=!0,e(`stiffness-cancel`).hidden=!1;let s=performance.now(),c=e=>{n()?.positions===t.positions&&S(e)};try{c(`Preparing the analysis…`);let e=await T(),n=await r({type:`surface-study`,positions:t.positions,segmentation:{tags:e.tags,faces:e.faces},options:{youngsModulus:i.youngsModulus,poissonRatio:i.poissonRatio,cellSize:i.cellSize,degree:i.degree,supports:h.size?[{faces:[...h]}]:[],loads:g.size?[{faces:[...g],force:i.force}]:[]}});if(a.signal.aborted){c(`Analysis cancelled.`);return}c(`Analysing with ${i.cellSize} mm cells at degree ${i.degree}…`);let o=globalThis.simplicitDiagnostics?.surfaceAnalysis,l=await ef(n.study,{signal:a.signal,runNative:o});if(l.status===`cancelled`||a.signal.aborted){c(`Analysis cancelled.`);return}if(l.status!==`solved`){c(l.message??`The analysis failed.`);return}let u=Kd(l,n),d=Math.hypot(...i.force),f=u.reaction.map(e=>Math.abs(e)<1e-6*d?0:e),p=(performance.now()-s)/1e3;c(`${u.largest?`Largest displacement ${rf(u.largest.size)} mm.`:qd(u)} Compliance ${rf(u.compliance)} N·mm. Support reaction (${f.map(rf).join(`, `)}) N. ${rf(l.stats.unknowns)} unknowns, ${p.toFixed(1)} s.`),y=u.largest?Yd(l,n.corners):null,b=!!y,ee()}catch(e){c(a.signal.aborted?`Analysis cancelled.`:e.message)}finally{v===a&&(v=null),e(`stiffness-run`).disabled=x||!!v,e(`stiffness-cancel`).hidden=!v}}function ee(){b&&c(),e(`stiffness-colors`).hidden=!y,e(`stiffness-colors`).setAttribute(`aria-pressed`,String(b)),e(`stiffness-colors`).textContent=b?`Hide displacement contours`:`Show displacement contours`,e(`stiffness-legend`).hidden=!b,y&&(e(`stiffness-legend-max`).textContent=`${rf(y.largest)} mm`),t()?.setSourceColors(b?y.colors:void 0),E(),b&&document.querySelector(`[data-view="source"]`)?.click()}e(`stiffness-hold`).addEventListener(`click`,()=>O(`held`)),e(`stiffness-load`).addEventListener(`click`,()=>O(`loaded`)),e(`stiffness-clear`).addEventListener(`click`,()=>{h=new Set,g=new Set,E(),s()});for(let t of[`stiffness-modulus`,`stiffness-poisson`,`stiffness-force-x`,`stiffness-force-y`,`stiffness-force-z`,`voxel-spacing`])e(t).addEventListener(`change`,()=>s());e(`stiffness-run`).addEventListener(`click`,A),e(`stiffness-cancel`).addEventListener(`click`,()=>v?.abort()),e(`stiffness-colors`).addEventListener(`click`,()=>{b=!b,ee()}),e(`stiffness-angle`).addEventListener(`change`,()=>{let t=Number(e(`stiffness-angle`).value);if(t===f)return;f=t;let n=h.size||g.size,r=_;p++,u=null,d=null,h=new Set,g=new Set,E();let i=n?`The face angle changed, so the selected faces were cleared. Select them again.`:``;r?(D(),O(r,i)):S(i),s()}),e(`stiffness-degree`).value=`3`;function j(){if(!h.size&&!g.size)return null;let t=t=>e(t).valueAsNumber,r=t(`voxel-spacing`);return{held:[...h].sort((e,t)=>e-t),loaded:[...g].sort((e,t)=>e-t),force:[`x`,`y`,`z`].map(e=>t(`stiffness-force-${e}`)),youngsModulus:t(`stiffness-modulus`),poissonRatio:t(`stiffness-poisson`),...n()?.stepFaces?.length?{}:{faceAngle:t(`stiffness-angle`)},...r>0?{spacing:r}:{}}}function te(t){t&&(e(`stiffness-modulus`).value=t.youngsModulus,e(`stiffness-poisson`).value=t.poissonRatio,[`x`,`y`,`z`].forEach((n,r)=>{e(`stiffness-force-${n}`).value=t.force[r]}),t.faceAngle!==void 0&&t.faceAngle!==Number(e(`stiffness-angle`).value)&&(e(`stiffness-angle`).value=t.faceAngle,p++,u=null,d=null,f=null),e(`voxel-spacing`).value=t.spacing??``,h=new Set(t.held),g=new Set(t.loaded),E(),T().then(e=>{let t=e.faces.length,n=e=>new Set([...e].filter(e=>e<t));h=n(h),g=n(g),E()},()=>{}))}return{partChanged:w,engineChanged(){e(`stiffness-desktop-note`).hidden=C()},loadCase:j,restoreLoadCase:te,faces:T,hideColors(){b&&(b=!1,ee())},stopPicking:D,picking:()=>!!_,setBusy(t){x=t;for(let n of[`stiffness-hold`,`stiffness-load`,`stiffness-clear`,`stiffness-angle`])e(n).disabled=t;e(`stiffness-run`).disabled=t||!!v}}}var of=new TextEncoder,sf=new TextDecoder;function cf(e,{supports:t,forces:n,prescribed:r,initial:i,tolerance:a,maxIterations:o,preconditioner:s,progressInterval:c=50}){let l=of.encode(JSON.stringify({dims:e.dims,spacing:e.spacing,youngsModulus:e.youngsModulus,poissonRatio:e.poissonRatio,element:e.element,tolerance:a,maxIterations:o,preconditioner:s,progressInterval:c,hasPrescribed:!!r,hasInitial:!!i})),u=Math.ceil((12+l.length)/8)*8,d=[e.stiffness,n,...r?[r]:[],...i?[i]:[]],f=d.reduce((e,t)=>e+t.length,0),p=new Uint8Array(u+8*f+t.length);p.set(of.encode(`SFEA`),0);let m=new DataView(p.buffer);m.setUint32(4,2,!0),m.setUint32(8,l.length,!0),p.set(l,12);let h=u;for(let e of d)for(let t=0;t<e.length;t++,h+=8)m.setFloat64(h,e[t],!0);return p.set(t,h),p}function lf(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);if(t.length<8||sf.decode(t.subarray(0,4))!==`SFER`)throw Error(`The native solver sent an unreadable answer.`);let n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=n.getUint32(4,!0),i=JSON.parse(sf.decode(t.subarray(8,8+r)));if(i.status===`error`)return i;let a=Math.ceil((8+r)/8)*8,o=(t.length-a)/16;if(!Number.isInteger(o))throw Error(`The native solver answer has a truncated displacement.`);let s=e=>{let t=new Float64Array(o);for(let r=0;r<o;r++)t[r]=n.getFloat64(e+8*r,!0);return t};return{...i,displacement:s(a),reactions:s(a+8*o)}}var uf=[`auto`,`browser`,`native`],df=100;async function ff(e,t,{engine:n=`auto`,runNative:r}={}){if(!uf.includes(n))throw Error(`Unknown elasticity engine ${n}.`);let{signal:i,tolerance:a=1e-8,preconditioner:o=`multigrid`}=t,s=t.maxIterations??Wc(e),c=r?`native`:od(),l=r??(c===`native`?Gu:c===`wasm`?hd:null),u;if(n===`native`&&!l)throw Error(`The native solver is only available in the desktop app.`);if(n!==`browser`&&l){let r=Hc(e,t);try{if(!(a>0&&a<1))throw Error(`The solver tolerance must lie between 0 and 1.`);if(!(Number.isSafeInteger(s)&&s>=0))throw Error(`maxIterations must be a whole number, zero or more.`);let n=l(cf(e,{...t,tolerance:a,maxIterations:s,preconditioner:o}),t.onProgress),u=()=>n.cancel();i?.aborted&&u(),i?.addEventListener(`abort`,u,{once:!0});let d=t.shouldCancel?setInterval(()=>{t.shouldCancel()&&(clearInterval(d),u())},df):null,f;try{f=lf(await n.promise)}finally{i?.removeEventListener(`abort`,u),clearInterval(d)}if(f.status===`error`)throw Error(f.message);return{...f,tolerance:a,spacing:e.spacing,ignoredSupportNodes:r.ignoredSupportNodes,pieces:r.pieces,engine:c}}catch(e){if(n===`native`)throw e;e?.name!==`AbortError`&&(u=`The ${sd(c)} could not run (${e.message}), so this solve ran in the browser.`)}}let d=i?()=>i.aborted||!!t.shouldCancel?.():t.shouldCancel;return{...Gc(e,{...t,maxIterations:s,shouldCancel:d}),engine:`browser`,...u?{note:u}:{}}}var pf=.5,mf=e=>Number(e).toLocaleString(`en-US`,{maximumSignificantDigits:4}),hf=e=>Math.round(e).toLocaleString(`en-US`),gf=(e,t)=>JSON.stringify(e)===JSON.stringify(t),_f=e=>(e.regions??[]).filter(e=>e.mode!==`thickness`);function vf(e){let{$:t}=e;ka({id:`loads`,label:`Loads`,title:`Analyse loads`,group:`analyze`,order:5,hint:`Hold and load the part, analyse it, grade the lattice`,icon:`<path d="M4 20h16"/><path d="M7 20V9l5-5 5 5v11"/><path d="M12 4v-2M9 13h6"/>`});let n=null,r=null,i=null,a=null,o=`none`,s=e=>{t(`voxel-status`).textContent=e},c=e=>{t(`grade-status`).textContent=e};function l(e,t){return ba(new Worker(new URL(new URL(`geometry.worker-GUBE6yRF.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),e,{onProgress:t,read(e){if(e.type===`error`)throw Error(e.message);return e}})}function u(){let n=e.part();if(!n)return null;let r=t(`voxel-spacing`).valueAsNumber;return r>0?r:$c(n.bounds)}function d(){let n=e.part();if(t(`voxel-spacing`).placeholder=n?`${$c(n.bounds)} (suggested)`:``,!n){t(`voxel-estimate`).textContent=``;return}let r=u();try{let e=el(n.bounds,r),i=tl(e.dims);t(`voxel-estimate`).textContent=e.count>4e6?`${e.dims.join(` × `)} voxels is too many: use a larger voxel size.`:`Grid ${e.dims.join(` × `)} (${hf(e.count)} voxels around the part). Needs about ${nl(i)} of memory.`}catch(e){t(`voxel-estimate`).textContent=e.message}}function f(n){r=n,t(`voxel-run`).disabled=!!n||e.isBusy(),t(`voxel-cancel`).hidden=!n,t(`voxel-progress`).hidden=!n,n||(t(`voxel-progress`).value=0),y()}function p({fraction:e,stage:n}){Number.isFinite(e)&&(t(`voxel-progress`).value=e),n&&s(n)}async function m(){if(r||e.isBusy())return;e.stopOtherPicks();let i=e.part();if(!i)return;if(i.report?.openEdges||i.report?.nonManifoldEdges){s(`The part must be one closed surface to analyse. Use Repair mesh first.`);return}let a=e.stiffness.loadCase();if(!a?.held.length){s(`Select at least one fixed face.`);return}if(!a.loaded.length){s(`Select at least one loaded face.`);return}let c=u(),d=!1,m=null,g={cancel(){d=!0,m?.cancel()}};f(g);let _=performance.now(),v=()=>r===g&&!d&&e.part()?.positions===i.positions;try{s(`Finding the part’s faces…`);let{tags:r}=await e.stiffness.faces();if(!v())throw new DOMException(`cancelled`,`AbortError`);let u=e.settings(),f={type:`voxel-analysis`,positions:i.positions,tags:r,loadCase:a,spacing:c,bounds:i.bounds,regions:u.regions??[],tolerance:1e-6},g=globalThis.simplicitDiagnostics?.voxelSolve?`native`:od(),y=!!g,b=sd(g),x,S=``;if(y){m=l({...f,solve:!1},p);let e=await m.promise;if(!v())throw new DOMException(`cancelled`,`AbortError`);let t=Ac({dims:e.grid.dims,spacing:e.grid.spacing,origin:e.grid.origin,youngsModulus:a.youngsModulus,poissonRatio:a.poissonRatio,stiffness:Float64Array.from(e.grid.material)}),n=new AbortController;m={cancel:()=>n.abort()};let r=null;try{s(`Solving with the ${b}…`),r=await ff(t,{supports:e.supports,forces:e.forces,tolerance:f.tolerance,signal:n.signal,onProgress:({iteration:e,residual:t})=>p({fraction:.3+.65*Math.min(1,Math.log10(Math.max(t,1e-12))/-6),stage:`Solving with the ${b}: step ${e}, residual ${t.toExponential(1)}`})},{engine:`native`,runNative:globalThis.simplicitDiagnostics?.voxelSolve})}catch(e){if(n.signal.aborted||d)throw new DOMException(`cancelled`,`AbortError`);S=` The ${b} could not run (${e.message}), so it ran in the browser.`}if(!v()||r?.status===`cancelled`)throw new DOMException(`cancelled`,`AbortError`);if(r&&r.status!==`converged`)x={...e,solved:{status:r.status,residual:r.residual,iterations:r.iterations}};else if(r){m=l({type:`voxel-results`,grid:e.grid,loadCase:a,displacement:r.displacement,positions:i.positions},p);let t=await m.promise,n=[0,1,2].map(e=>{let t=0;for(let n=e;n<r.reactions.length;n+=3)t+=r.reactions[n];return t});x={...e,...t,solved:{status:r.status,residual:r.residual,iterations:r.iterations,compliance:r.compliance,reactions:n,engine:r.engine}}}}if(x||=(m=l({...f,solve:!0},p),await m.promise),!v())throw new DOMException(`cancelled`,`AbortError`);let C=(performance.now()-_)/1e3,{solved:w}=x;if(w.status!==`converged`){n=null,s(`The solve stopped before converging (${w.status}, relative residual ${Number(w.residual).toExponential(1)} after ${w.iterations} steps). Check that the fixed faces fully constrain the part (no rigid-body motion), or try a larger voxel size.`),h();return}n={positions:i.positions,loadCase:a,...x,regions:_f(u),seconds:C};let T=Math.hypot(...a.force),E=w.reactions.map(e=>Math.abs(e)<1e-6*T?0:e);s(`Largest displacement ${mf(x.largestDisplacement)} mm. Compliance ${mf(w.compliance)} N·mm. Support reaction (${E.map(mf).join(`, `)}) N. ${hf(x.grid.materialCount)} voxels of ${mf(x.grid.spacing)} mm, ${w.iterations} solver steps, ${w.engine===`native`||w.engine===`wasm`?sd(w.engine):`browser`}, ${C.toFixed(1)} s.${S}`),o===`none`&&(t(`voxel-show`).value=o=`displacement`),h(),e.onAnalysed?.()}catch(e){d||e?.name===`AbortError`?s(`Analysis cancelled.`):s(e.message)}finally{r===g&&f(null)}}function h(){t(`voxel-show-field`).hidden=!n,o=n?t(`voxel-show`).value:`none`;let r=n&&o!==`none`;if(t(`voxel-legend`).hidden=!r,!r){e.viewer()?.setSourceColors();return}e.stiffness.hideColors();let i=o===`energy`,a=i?il(n.cornerEnergy,n.largestEnergy,`log`):il(n.cornerDisplacement,n.largestDisplacement);t(`voxel-legend-text`).textContent=i?`Strain energy density, ${mf(n.largestEnergy/1e3)} to ${mf(n.largestEnergy)} N·mm/mm³ (log scale); grey where no voxel was near.`:`0 to ${mf(n.largestDisplacement)} mm displacement; grey where no voxel was near.`,e.viewer()?.setSourceColors(a),document.querySelector(`[data-view="source"]`)?.click()}function g(){if(!n)return`Analyse the part first.`;if(e.part()?.positions!==n.positions)return`The part changed since the analysis. Analyse again.`;let t=e.stiffness.loadCase(),{spacing:r,...i}=n.loadCase,{spacing:a,...o}=t??{};return!t||!gf(i,o)?`The load case changed since the analysis. Analyse again.`:gf(n.regions,_f(e.settings()))?null:`The exclude or preserve regions changed since the analysis. Analyse again.`}function _(e,t){return e.mode===`range`?null:(t.regions??[]).some(e=>e.mode===`thickness`)?`A volume or mass budget can't include local thickness regions yet. Remove them, or grade by thickness range.`:t.shell>0&&(t.shellCoverage===`faces`||t.shellCoverage===`separate`)?`A volume or mass budget counts the shell over the whole surface. Use a full shell, or grade by thickness range.`:t.cellPolicy&&t.cellPolicy!==`clip`?`A volume or mass budget assumes cells trimmed at the surface. Set the cell policy to trim, or grade by thickness range.`:null}function v(){if(!n)return;let e=g(),r=t(`voxel-status`).textContent.replace(/ Out of date: .*$/,``);s(e?`${r} Out of date: ${e}`:r)}function y(){let o=t(`grade-mode`).value;t(`grade-target-fields`).hidden=o===`range`,t(`grade-density-field`).hidden=o!==`mass`,t(`grade-target-label`).textContent=o===`mass`?`Target mass (g)`:`Target volume (mm³)`,t(`grade-run`).disabled=!!r||!!i||e.isBusy()||!n,t(`grade-compare`).hidden=!a,t(`grade-compare`).disabled=!!i||e.isBusy()}function b(){let e=e=>t(e).valueAsNumber,n=t(`grade-mode`).value;return{minimum:e(`grade-minimum`),maximum:e(`grade-maximum`),strength:Number.isFinite(e(`grade-strength`))?e(`grade-strength`):pf,mode:n,...n===`range`?{}:{target:e(`grade-target`)},...n===`mass`?{materialDensity:e(`grade-density`)}:{}}}async function x(t=b(),r=e.settings()){let a=g()??_(t,r);if(a)throw Error(a);let o=n,{thicknessFields:s,...c}=r,u={minimum:t.minimum,maximum:t.maximum,strength:t.strength,mode:t.mode,...t.target===void 0?{}:{target:t.target},...t.materialDensity===void 0?{}:{materialDensity:t.materialDensity},spacing:n.grid.spacing,pattern:r.pattern,cell:r.cell},d=l({type:`analysis-grade`,grid:n.grid,energy:n.energy,bounds:e.part().bounds,settings:{...c,gradient:`none`,cellEnd:c.cell},options:{...t,shell:r.shell??0,meta:u}});i=d,y();try{let e=await d.promise;if(n!==o||g())throw Error(`The part or its analysis changed while grading. Grade again.`);return e.layer.data.analysis={...u,volume:e.grading.volume,uniformThickness:e.grading.uniform.thickness},e}finally{i===d&&(i=null),y()}}function S({grading:e},t){let n=`${hf(e.volume)} mm³`,r=t.mode===`mass`?` (${mf(e.volume*t.materialDensity/1e3)} g)`:``,i=`${hf(e.achievable[0])} to ${hf(e.achievable[1])} mm³`;return`${e.feasible?`Graded. Estimated part volume ${n}${r}; the thickness limits allow ${i}.`:`The target can't be met between ${mf(t.minimum)} and ${mf(t.maximum)} mm: this lattice reaches ${i}. Graded at the nearest end instead.`} A uniform lattice of the same estimated volume is ${mf(e.uniform.thickness)} mm thick. Estimates count lattice by its cell density and the shell and preserved regions as solid; build to measure.`}async function C(){if(i)return;let t=b(),n=e.settings(),{thicknessFields:r,...o}=n;c(`Grading…`);try{let i=await x(t,n),{thicknessFields:s,...l}=e.settings();if(!gf(o,l))throw Error(`The lattice settings changed while grading. Grade again.`);let u=(r?.layers??[]).filter(e=>!e.data?.analysis).length,d=t.mode!==`range`;e.applyAnalysisLayer(i.layer,{minimum:t.minimum,maximum:t.maximum,replace:d}),a={grading:i.grading};let f=d&&u?` Replaced ${u} other thickness layer${u===1?``:`s`} so the budget holds; Undo brings ${u===1?`it`:`them`} back.`:``;c(S(i,t)+f)}catch(e){c(e?.name===`AbortError`?``:e.message)}y()}async function w(){if(!a||i)return;let t=e.settings();if(!t.thicknessFields?.layers.some(e=>e.data?.analysis)){c(`The lattice has no "From analysis" field any more. Grade it again first.`);return}let{uniform:n,solidVolume:r}=a.grading;try{c(`Building the graded lattice to measure it…`);let i=await e.buildVolume(t),{thicknessFields:a,...o}=t,s=n.thickness,l,u=null;for(let t=0;t<3&&(c(`Building a uniform lattice ${mf(s)} mm thick to compare…`),l=await e.buildVolume({...o,thickness:s,thicknessEnd:s}),!(Math.abs(l-i)<=.005*i));t++){let e=u?(l-u.volume)/(s-u.thickness):(l-r)/s;if(u={thickness:s,volume:l},!(e>0))break;s=Math.max(.01,s+(i-l)/e)}let d=100*(l-i)/i;c(`Measured: graded lattice ${hf(i)} mm³; uniform lattice ${mf(s)} mm thick ${hf(l)} mm³ (${d>=0?`+`:``}${d.toFixed(1)}%). The view still shows the graded design; build to see it again.`)}catch(e){c(e.message)}}return t(`voxel-run`).addEventListener(`click`,m),t(`voxel-cancel`).addEventListener(`click`,()=>r?.cancel()),t(`voxel-show`).addEventListener(`change`,h),t(`voxel-spacing`).addEventListener(`input`,d),t(`grade-mode`).addEventListener(`change`,y),t(`grade-run`).addEventListener(`click`,C),t(`grade-compare`).addEventListener(`click`,w),y(),{partChanged(){r?.cancel(),i?.cancel(),n=null,a=null,s(``),c(``),t(`voxel-show`).value=`displacement`,t(`voxel-show-field`).hidden=!0,t(`voxel-legend`).hidden=!0,d(),y()},setBusy(e){t(`voxel-run`).disabled=e||!!r,t(`voxel-spacing`).disabled=e,y()},hideColors(){o!==`none`&&(t(`voxel-show`).value=`none`,o=`none`,t(`voxel-legend`).hidden=!0)},async analyse(e){if(e!==void 0&&(t(`voxel-spacing`).value=e,d()),await m(),!n||g())throw Error(t(`voxel-status`).textContent||`The analysis did not finish.`);return{compliance:n.solved.compliance,largestDisplacement:n.largestDisplacement,spacing:n.grid.spacing,voxels:n.grid.materialCount,engine:n.solved.engine,seconds:n.seconds}},grade:x,refreshStale:v,cancel(){r?.cancel()},current(){return n&&!g()?{spacing:n.grid.spacing}:null}}}var yf=e=>typeof e==`number`&&Number.isFinite(e)?e.toLocaleString(`en-US`,{maximumSignificantDigits:4}):`—`,bf=e=>typeof e==`number`&&Number.isFinite(e)?Math.round(e).toLocaleString(`en-US`):`—`,xf=[`solid`,`uniform`,`graded`,`varied`],Sf={solid:`Solid`,uniform:`Uniform`,graded:`Graded`,varied:`Varied`},Cf=1e-6,wf=e=>{if(!e)return``;let{held:t,loaded:n,force:r,youngsModulus:i,poissonRatio:a}=e;return JSON.stringify({held:t,loaded:n,force:r,youngsModulus:i,poissonRatio:a})};function Tf(e){let{$:t}=e,n=[],r=null,i=null,a=e=>{t(`lattice-check-status`).textContent=e};function o(r){let i=e.part();if(!i)return null;let a=t(`lattice-check-spacing`).valueAsNumber,o=a>0?a:void 0,s=r?ul(r):null;if(!o&&r){let t=wf(e.stiffness.loadCase()),r=n.filter(e=>e.kind!==`solid`&&e.loadKey===t).map(e=>e.spacing),a=dl(i.bounds,{thinnest:s}).finest;r.length&&Math.min(...r)<a&&(o=Math.min(...r))}return dl(i.bounds,{thinnest:s,finest:o})}function s(){let n=e.part();if(!n)t(`lattice-check-estimate`).textContent=``,t(`lattice-check-spacing`).placeholder=``;else try{let r=o(e.settings());t(`lattice-check-spacing`).placeholder=`${r.wanted} (auto)`;let i=el(n.bounds,r.finest).dims,a=r.limited?` The ${r.wanted} mm grid the design needs does not fit, so the finest is ${r.finest} mm and the result will be marked unverified.`:``;t(`lattice-check-estimate`).textContent=`Grids of ${r.spacings.join(`, `)} mm. The finest is ${i.join(` × `)} voxels and needs about ${nl(tl(i))} of memory.${a}`}catch(e){t(`lattice-check-estimate`).textContent=e.message}}function c(e){r=e,l(),t(`lattice-check-cancel`).hidden=!e,t(`lattice-check-progress`).hidden=!e,e||(t(`lattice-check-progress`).value=0)}function l(){let i=!!r||e.isBusy()||!e.part();t(`lattice-check-run`).disabled=i,t(`lattice-check-solid`).disabled=i,t(`lattice-check-clear`).hidden=!n.length}async function u(s){if(r||e.isBusy())return;let l=e.part();if(!l)return;if(l.report?.openEdges||l.report?.nonManifoldEdges){a(`The part must be one closed surface to analyse. Use Repair mesh first.`);return}let u=e.stiffness.loadCase();if(!u?.held.length){a(`Select at least one fixed face.`);return}if(!u.loaded.length){a(`Select at least one loaded face.`);return}if(!Math.hypot(...u.force)){a(`Enter a force that is not zero.`);return}let f,p=null;if(s===`built`){let t=e.built();if(t.reason){a(t.reason);return}f={positions:t.positions,indices:t.indices},p=t.settings}else f={positions:l.positions};let m=ml(p),h;try{h=o(p)}catch(e){a(e.message);return}let g=new Worker(new URL(new URL(`lattice-check.worker-B4ge8G4r.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),_=!1,v=null,y=new AbortController,b={cancel(){_=!0,y.abort(),v?.cancel(),g.terminate()}};c(b);let x=performance.now(),S=(e,t)=>(v=ba(g,e,{retain:!0,onProgress:t,read(e){if(e.type===`error`)throw Error(e.message);return e}}),v.promise),C=()=>r===b&&!_&&e.part()?.positions===l.positions,w=()=>{if(!C())throw new DOMException(`cancelled`,`AbortError`)};try{a(`Finding the part’s faces…`);let{tags:r}=await e.stiffness.faces();w(),a(`Preparing the design…`);let{meshVolume:o}=await S({type:`prepare`,mesh:f,part:{positions:l.positions,tags:r}});w();let s=globalThis.simplicitDiagnostics?.voxelSolve?`native`:od(),c=!!s,g=sd(s),v=[],b=``;for(let[e,n]of h.spacings.entries()){let r=`Grid ${e+1} of ${h.spacings.length} (${n} mm)`,i=({fraction:n,stage:i})=>{Number.isFinite(n)&&(t(`lattice-check-progress`).value=(e+n)/h.spacings.length),i&&a(`${r}: ${i}`)},o={type:`level`,spacing:n,bounds:l.bounds,loadCase:u,tolerance:Cf},s=null;if(c&&!b){let e=await S({...o,solve:!1},i);w();let t=Ac({dims:e.grid.dims,spacing:n,origin:e.grid.origin,youngsModulus:u.youngsModulus,poissonRatio:u.poissonRatio,stiffness:e.stiffness}),c=performance.now();try{a(`${r}: solving with the ${g}…`);let n=await ff(t,{supports:e.supports,forces:e.forces,tolerance:Cf,signal:y.signal,onProgress:({iteration:e,residual:t})=>i({fraction:.35+.65*Math.min(1,Math.log10(Math.max(t,1e-12))/-6),stage:`solving with the ${g}: step ${e}, residual ${t.toExponential(1)}`})},{engine:`native`,runNative:globalThis.simplicitDiagnostics?.voxelSolve});w(),s=fl(e.grid,{...e.placed,model:t,forces:e.forces},n,(performance.now()-c)/1e3)}catch(e){if(_||y.signal.aborted||e?.name===`AbortError`)throw new DOMException(`cancelled`,`AbortError`);b=` The ${g} could not run (${e.message}), so the solves ran in the browser.`}}s||({level:s}=await S({...o,solve:!0},i)),w(),v.push(s)}let C=pl(v,{meshVolume:o,limited:h.limited,voxelsAcross:h.voxelsAcross}),T=v.at(-1),E={kind:m,label:hl[m],loadKey:wf(u),volume:o,compliance:T.compliance,displacement:T.displacement,spacing:T.spacing,verified:C.verified,reasons:C.reasons,change:C.change,error:C.error,extrapolated:C.extrapolated,volumeError:C.volumeError,levels:v.map(({spacing:e,compliance:t,volume:n,iterations:r,status:i})=>({spacing:e,compliance:t,volume:n,iterations:r,status:i})),engine:v.find(e=>e.engine===`native`||e.engine===`wasm`)?.engine??`browser`,seconds:(performance.now()-x)/1e3,...p?{design:{pattern:p.pattern,cell:p.cell,thickness:p.thickness,shell:p.shell??0}}:{}};i=E,n=[...n.filter(e=>e.kind!==m),E].sort((e,t)=>xf.indexOf(e.kind)-xf.indexOf(t.kind)),d(),e.onChange?.(),a(`${E.label}: compliance ${yf(E.compliance)} N·mm${Number.isFinite(E.error)?` (estimated error ±${(100*E.error).toFixed(1)}%)`:``} on ${h.spacings.join(`, `)} mm grids, ${E.seconds.toFixed(0)} s. ${E.verified?`Settled.`:`Unverified: ${E.reasons.join(`; `)}.`}${b}`)}catch(e){_||e?.name===`AbortError`?a(`Check cancelled.`):a(e.message)}finally{g.terminate(),r===b&&c(null)}}function d(){let r=wf(e.stiffness.loadCase()),i=n.find(e=>e.kind===`solid`&&e.loadKey===r&&e.verified),a=t(`lattice-check-head`);a.replaceChildren(Object.assign(document.createElement(`th`),{textContent:``}));let o=[[`volume`,`Volume (mm³)`,e=>bf(e.volume)],[`compliance`,`Compliance (N·mm)`,e=>yf(e.compliance)+(typeof e.error==`number`&&Number.isFinite(e.error)?` ±${(100*e.error).toFixed(0)}%`:``)],[`displacement`,`Displacement along load (mm)`,e=>yf(e.displacement)],[`relative`,`Stiffness vs solid`,e=>i&&e!==i&&e.loadKey===r?`${(100*i.compliance/e.compliance).toFixed(1)}%`:`—`],[`spacing`,`Finest voxel (mm)`,e=>yf(e.spacing)],[`result`,`Result`,e=>e.loadKey===r?e.verified?`Verified`:`Unverified`:`Out of date`]];for(let e of n){let t=document.createElement(`th`);t.textContent=Sf[e.kind],t.dataset.kind=e.kind,t.title=f(e),e.loadKey!==r&&t.classList.add(`stale`),a.append(t)}let s=t(`lattice-check-rows`);s.replaceChildren();for(let[e,t,i]of o){let a=document.createElement(`tr`);a.append(Object.assign(document.createElement(`th`),{textContent:t,scope:`row`}));for(let t of n){let n=document.createElement(`td`);n.textContent=i(t),n.dataset.kind=t.kind,n.dataset.quantity=e,t.loadKey!==r&&n.classList.add(`stale`),e===`result`&&t.loadKey===r&&!t.verified&&n.classList.add(`unverified`),a.append(n)}s.append(a)}t(`lattice-check-table`).hidden=!n.length,t(`lattice-check-notes`).replaceChildren(...n.filter(e=>e.loadKey!==r||!e.verified).map(e=>{let t=document.createElement(`li`);return t.textContent=e.loadKey===r?`${e.label}: unverified because ${e.reasons.join(`; `)}.`:`${e.label}: out of date, the load case changed. Analyse again.`,t})),t(`lattice-check-compare`).textContent=p(r),l()}function f(e){return[`${e.label}.`,`Grids: ${e.levels.map(e=>`${e.spacing} mm → ${yf(e.compliance)} N·mm`).join(`, `)}.`,typeof e.change==`number`&&Number.isFinite(e.change)?`Change on the finest step ${(100*e.change).toFixed(1)}%.`:``,typeof e.error==`number`&&Number.isFinite(e.error)?`Estimated error of the finest grid ±${(100*e.error).toFixed(1)}%.`:``,typeof e.extrapolated==`number`&&Number.isFinite(e.extrapolated)?`Extrapolated compliance ${yf(e.extrapolated)} N·mm.`:``,typeof e.volumeError==`number`&&Number.isFinite(e.volumeError)?`Voxel volume ${(100*e.volumeError).toFixed(1)}% from the mesh.`:``,`${e.engine===`native`?`Native solver`:e.engine===`wasm`?`Rust solver (WebAssembly)`:`Browser solver`}, ${e.seconds.toFixed(0)} s.`].filter(Boolean).join(` `)}function p(e){let t=n.find(t=>t.kind===`uniform`&&t.loadKey===e),r=n.find(t=>t.kind===`graded`&&t.loadKey===e);if(!t||!r)return``;let i=(r.volume-t.volume)/t.volume,a=t.compliance/r.compliance-1,o=Math.abs(i)<=.02,s=`The graded lattice is ${(100*Math.abs(a)).toFixed(1)}% ${a>=0?`stiffer`:`less stiff`} than the uniform one (compliance ${yf(r.compliance)} against ${yf(t.compliance)} N·mm)`,c=`, with ${(100*Math.abs(i)).toFixed(1)}% ${i>=0?`more`:`less`} volume`,l=o?`.`:`. The volumes differ by more than 2%, so this is not a matched comparison: use Compare with uniform to build a uniform lattice of the same volume, then analyse it.`,u=t.verified&&r.verified?``:` At least one result is unverified.`,d=t.spacing===r.spacing?``:` They were analysed on different grids (finest ${yf(t.spacing)} and ${yf(r.spacing)} mm); set the same finest voxel size and analyse again for a like-for-like comparison.`,f=[t.error,r.error].map(e=>typeof e==`number`&&Number.isFinite(e)?e:0),p=Math.abs(a)<=f[0]+f[1]?` The difference is within the two results' estimated errors (±${(100*f[0]).toFixed(1)}% and ±${(100*f[1]).toFixed(1)}%), so it is not clear.`:``;return s+c+l+p+d+u}return t(`lattice-check-run`).addEventListener(`click`,()=>u(`built`)),t(`lattice-check-solid`).addEventListener(`click`,()=>u(`solid`)),t(`lattice-check-cancel`).addEventListener(`click`,()=>r?.cancel()),t(`lattice-check-spacing`).addEventListener(`input`,s),t(`lattice-check-clear`).addEventListener(`click`,()=>{n=[],d(),e.onChange?.(),a(``)}),d(),{partChanged(){r?.cancel(),n=[],a(``),d(),s()},settingsChanged:s,refresh:d,setBusy(){l()},cancel(){r?.cancel()},rows:()=>n.length?structuredClone(n):void 0,restore(e){if(n=[],e!==void 0)try{gl(e),n=structuredClone(e)}catch{a(`The saved lattice check results could not be read and were left out.`)}d()},async analyse(e=`built`,n){if(n!==void 0&&(t(`lattice-check-spacing`).value=n,s()),i=null,await u(e),!i)throw Error(t(`lattice-check-status`).textContent||`The check did not finish.`);return structuredClone(i)}}}var z=class extends Error{constructor(e,t,n){super(t),this.type=e,this.line=n}describe(){return`${this.line?`Line ${this.line}: `:``}${this.type}: ${this.message}`}},Ef=new Set([`class`,`try`,`except`,`finally`,`with`,`yield`,`async`,`await`,`nonlocal`,`del`]),Df=new Set([`False`,`None`,`True`,`and`,`as`,`assert`,`break`,`continue`,`def`,`elif`,`else`,`for`,`from`,`global`,`if`,`import`,`in`,`is`,`lambda`,`not`,`or`,`pass`,`raise`,`return`,`while`,...Ef]),Of=`**= //= ... == != <= >= ** // += -= *= /= %= -> + - * / % < > = ( ) [ ] { } , : . ; @ & | ^ ~`.split(` `);function kf(e){let t=[],n=[0],r=0,i=1,a=0,o=!0,s=(e,n,r)=>t.push({type:e,value:n,line:i,...r}),c=e=>{throw new z(`SyntaxError`,e,i)};for(;r<e.length;){if(o&&a===0){let t=0,a=r;for(;a<e.length;a++)if(e[a]===` `)t++;else if(e[a]===`	`)t=(Math.floor(t/4)+1)*4;else if(e[a]!==`\r`&&e[a]!==`\f`)break;if(a>=e.length||e[a]===`
`||e[a]===`#`){for(;a<e.length&&e[a]!==`
`;)a++;r=a+1,i++;continue}if(r=a,o=!1,t>n.at(-1))n.push(t),s(`INDENT`);else{for(;t<n.at(-1);)n.pop(),s(`DEDENT`);t!==n.at(-1)&&c(`the indentation does not match any outer block`)}}let l=e[r];if(l===`
`){a===0&&(t.length&&t.at(-1).type!==`NEWLINE`&&s(`NEWLINE`),o=!0),r++,i++;continue}if(l===` `||l===`	`||l===`\r`||l===`\f`){r++;continue}if(l===`#`){for(;r<e.length&&e[r]!==`
`;)r++;continue}if(l===`\\`&&(e[r+1]===`
`||e.startsWith(`\r
`,r+1))){r+=e[r+1]===`
`?2:3,i++;continue}let u=e.slice(r,r+400),d=/^(?:0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?)/.exec(u);if(d&&/[\d.]/.test(l)&&(l!==`.`||/\d/.test(e[r+1]??``))){let e=d[0].replaceAll(`_`,``),t=/^0[xX]/.test(e)?parseInt(e.slice(2),16):/^0[bB]/.test(e)?parseInt(e.slice(2),2):/^0[oO]/.test(e)?parseInt(e.slice(2),8):Number(e);Number.isFinite(t)||c(`invalid number ${d[0]}`),s(`NUMBER`,t),r+=d[0].length;continue}let f=/^([rRfF]{1,2})?(['"])/.exec(u);if(f&&(!f[1]||/^(?:[rR]|[fF]|[rR][fF]|[fF][rR])$/.test(f[1]))){let n=(f[1]??``).toLowerCase(),a=e.startsWith(f[2].repeat(3),r+(f[1]?.length??0))?f[2].repeat(3):f[2],o=i,s=r+(f[1]?.length??0)+a.length,l=``;for(;;){if(s>=e.length&&(i=o,c(`this string is never closed`)),e.startsWith(a,s)){s+=a.length;break}let t=e[s];if(t===`
`&&(a.length===1&&(i=o,c(`this string is never closed (end it on the same line, or use triple quotes)`)),i++),t===`\\`&&!n.includes(`r`)){let t=e[s+1],r={n:`
`,t:`	`,r:`\r`,"\\":`\\`,"'":`'`,'"':`"`,0:`\0`,a:`\x07`,b:`\b`,f:`\f`,v:`\v`};if(t===`
`){s+=2,i++;continue}if(t in r){l+=r[t],s+=2;continue}if(t===`x`&&/^[\da-fA-F]{2}$/.test(e.slice(s+2,s+4))){l+=String.fromCharCode(parseInt(e.slice(s+2,s+4),16)),s+=4;continue}if(t===`u`&&/^[\da-fA-F]{4}$/.test(e.slice(s+2,s+6))){l+=String.fromCharCode(parseInt(e.slice(s+2,s+6),16)),s+=6;continue}if(n.includes(`f`)&&(t===`{`||t===`}`)){l+=`\\`,s++;continue}}t===`\\`&&n.includes(`r`)&&e[s+1]===a[0]?(l+=t+e[s+1],s+=2):(l+=t,s++)}let u={type:n.includes(`f`)?`FSTRING`:`STRING`,value:l,line:o},d=t.at(-1);d&&(d.type===`STRING`||d.type===`FSTRING`)?d.type===`STRING`&&u.type===`STRING`?d.value+=l:(d.parts??=[[d.type,d.value]],d.parts.push([u.type,l]),d.type=`FSTRING`):t.push(u),r=s;continue}let p=/^[A-Za-z_À-￿][\wÀ-￿]*/.exec(u);if(p){s(Df.has(p[0])?`KEYWORD`:`NAME`,p[0]),r+=p[0].length;continue}let m=Of.find(t=>e.startsWith(t,r));m?(`([{`.includes(m)&&a++,`)]}`.includes(m)&&(a=Math.max(0,a-1)),s(`OP`,m),r+=m.length):c(`unexpected character ${JSON.stringify(l)}`)}for(t.length&&t.at(-1).type!==`NEWLINE`&&s(`NEWLINE`);n.length>1;)n.pop(),s(`DEDENT`);return s(`EOF`),t}var Af=class e{constructor(e){this.tokens=e,this.i=0}get peek(){return this.tokens[this.i]}next(){return this.tokens[this.i++]}fail(e,t=this.peek){throw new z(`SyntaxError`,e,t.line)}is(e,t){let n=this.peek;return n.type===e&&(t===void 0||n.value===t)}isOp(e){return this.is(`OP`,e)}isKw(e){return this.is(`KEYWORD`,e)}accept(e,t){return this.is(e,t)?this.next():null}expect(e,t,n){if(this.is(e,t))return this.next();let r=this.peek,i=r.type===`NEWLINE`?`the end of the line`:r.type===`EOF`?`the end of the script`:r.type===`INDENT`?`an indented line`:r.type===`DEDENT`?`the end of the block`:`'${r.value}'`;this.fail(`expected ${n??`'${t}'`} but found ${i}`)}program(){let e=[];for(;!this.is(`EOF`);)this.accept(`NEWLINE`)||(this.is(`INDENT`)&&this.fail(`unexpected indent`),e.push(...this.statement()));return e}statement(){let e=this.peek;if(e.type===`KEYWORD`&&Ef.has(e.value)&&this.fail(`'${e.value}' is not supported in studio scripts`),this.isKw(`if`))return[this.ifStatement()];if(this.isKw(`while`))return[{type:`While`,line:this.next().line,test:this.test(),body:this.block(),orelse:this.accept(`KEYWORD`,`else`)?this.block():[]}];if(this.isKw(`for`)){let e=this.next().line,t=this.targetList();return this.expect(`KEYWORD`,`in`),[{type:`For`,line:e,target:t,iter:this.testList(),body:this.block(),orelse:this.accept(`KEYWORD`,`else`)?this.block():[]}]}if(this.isKw(`def`)){let e=this.next().line,t=this.expect(`NAME`,void 0,`a function name`).value;this.expect(`OP`,`(`);let n=this.parameters(`)`);return this.expect(`OP`,`)`),this.accept(`OP`,`->`)&&this.test(),[{type:`FunctionDef`,line:e,name:t,params:n,body:this.block()}]}let t=[this.simpleStatement()];for(;this.accept(`OP`,`;`)&&!(this.is(`NEWLINE`)||this.is(`EOF`));)t.push(this.simpleStatement());return!this.accept(`NEWLINE`)&&!this.is(`EOF`)&&this.expect(`NEWLINE`,void 0,`the end of the line`),t}ifStatement(){let e=this.next().line,t=this.test(),n=this.block(),r=[];return this.isKw(`elif`)?r=[this.ifStatement()]:this.accept(`KEYWORD`,`else`)&&(r=this.block()),{type:`If`,line:e,test:t,body:n,orelse:r}}block(){if(this.isOp(`=`)&&this.fail(`use '==' to compare (a single '=' sets a value)`),this.expect(`OP`,`:`,`':' at the end of the line`),!this.accept(`NEWLINE`)){let e=[this.simpleStatement()];for(;this.accept(`OP`,`;`)&&!this.is(`NEWLINE`);)e.push(this.simpleStatement());return this.is(`EOF`)||this.expect(`NEWLINE`,void 0,`the end of the line`),e}this.accept(`INDENT`)||this.fail(`expected an indented block`);let e=[];for(;!this.accept(`DEDENT`)&&!this.is(`EOF`);)this.accept(`NEWLINE`)||e.push(...this.statement());return e}parameters(e){let t=[],n=!1,r=!1;for(;!this.isOp(e);){if(this.accept(`OP`,`**`))t.push({name:this.expect(`NAME`,void 0,`a parameter name`).value,kind:`kwargs`});else if(this.accept(`OP`,`*`))this.is(`NAME`)&&t.push({name:this.next().value,kind:`varargs`}),r=!0;else{let i=this.expect(`NAME`,void 0,`a parameter name`).value;e===`)`&&this.accept(`OP`,`:`)&&this.test();let a={name:i,kind:r?`keyword`:`normal`};this.accept(`OP`,`=`)?(a.default=this.test(),n=!0):n&&!r&&this.fail(`a parameter without a default cannot follow one with a default`),t.push(a)}if(!this.accept(`OP`,`,`))break}let i=t.map(e=>e.name),a=i.find((e,t)=>i.indexOf(e)!==t);return a&&this.fail(`duplicate parameter '${a}'`),t}simpleStatement(){let e=this.peek,t=e.line;if(e.type===`KEYWORD`)switch(e.value){case`pass`:return this.next(),{type:`Pass`,line:t};case`break`:return this.next(),{type:`Break`,line:t};case`continue`:return this.next(),{type:`Continue`,line:t};case`return`:return this.next(),{type:`Return`,line:t,value:this.is(`NEWLINE`)||this.isOp(`;`)||this.is(`EOF`)?null:this.testList()};case`raise`:return this.next(),{type:`Raise`,line:t,value:this.is(`NEWLINE`)||this.is(`EOF`)?null:this.test()};case`assert`:return this.next(),{type:`Assert`,line:t,test:this.test(),message:this.accept(`OP`,`,`)?this.test():null};case`global`:{this.next();let e=[this.expect(`NAME`,void 0,`a name`).value];for(;this.accept(`OP`,`,`);)e.push(this.expect(`NAME`,void 0,`a name`).value);return{type:`Global`,line:t,names:e}}case`import`:{this.next();let e=[];do{let t=this.dottedName(),n=this.accept(`KEYWORD`,`as`)?this.expect(`NAME`,void 0,`a name`).value:null;e.push({name:t,alias:n})}while(this.accept(`OP`,`,`));return{type:`Import`,line:t,modules:e}}case`from`:{this.next();let e=this.dottedName();this.expect(`KEYWORD`,`import`);let n=[],r=this.accept(`OP`,`(`);if(this.accept(`OP`,`*`))n.push({name:`*`});else do{if(r&&this.isOp(`)`))break;let e=this.expect(`NAME`,void 0,`a name`).value,t=this.accept(`KEYWORD`,`as`)?this.expect(`NAME`,void 0,`a name`).value:null;n.push({name:e,alias:t})}while(this.accept(`OP`,`,`));return r&&this.expect(`OP`,`)`),{type:`ImportFrom`,line:t,module:e,names:n}}}let n=this.testList(!0),r=[`+=`,`-=`,`*=`,`/=`,`//=`,`%=`,`**=`].find(e=>this.isOp(e));if(r)return this.next(),this.checkTarget(n,!0),{type:`AugAssign`,line:t,target:n,op:r.slice(0,-1),value:this.testList()};if(this.isOp(`:`)&&n.type===`Name`)return this.next(),this.test(),this.accept(`OP`,`=`)?{type:`Assign`,line:t,targets:[n],value:this.testList()}:{type:`Pass`,line:t};if(this.isOp(`=`)){let e=[n],r;for(;this.accept(`OP`,`=`);)r=this.testList(!0),e.push(r);e.pop();for(let t of e)this.checkTarget(t);return{type:`Assign`,line:t,targets:e,value:r}}return n.type===`Starred`&&this.fail(`a starred expression can't be used here`),{type:`Expr`,line:t,value:n}}dottedName(){let e=this.expect(`NAME`,void 0,`a module name`).value;for(;this.accept(`OP`,`.`);)e+=`.`+this.expect(`NAME`,void 0,`a name`).value;return e}checkTarget(e,t=!1){if(e.type!==`Name`&&e.type!==`Attribute`&&e.type!==`Subscript`){if(!t&&(e.type===`Tuple`||e.type===`List`))for(let t of e.elements)this.checkTarget(t.type===`Starred`?t.value:t);else throw new z(`SyntaxError`,`cannot assign to ${e.type===`Call`?`a function call`:e.type===`Constant`?`a literal`:`this expression`}${e.type===`Compare`?` (use '==' to compare)`:``}`,e.line)}}targetList(){let e=this.peek.line,t=[this.starOr(()=>this.bitOr())],n=!1;for(;this.accept(`OP`,`,`)&&(n=!0,!this.isKw(`in`));)t.push(this.starOr(()=>this.bitOr()));let r=n?{type:`Tuple`,line:e,elements:t}:t[0];return this.checkTarget(r),r}starOr(e){return this.isOp(`*`)?{type:`Starred`,line:this.next().line,value:e()}:e()}testList(e=!1){let t=this.peek.line,n=e?this.starOr(()=>this.test()):this.test();if(!this.isOp(`,`))return n;let r=[n];for(;this.accept(`OP`,`,`)&&!(this.is(`NEWLINE`)||this.isOp(`=`)||this.isOp(`)`)||this.isOp(`;`)||this.is(`EOF`)||[`+=`,`-=`,`*=`,`/=`,`//=`,`%=`,`**=`].some(e=>this.isOp(e)));)r.push(e?this.starOr(()=>this.test()):this.test());return{type:`Tuple`,line:t,elements:r}}test(){if(this.isKw(`lambda`)){let e=this.next().line,t=this.parameters(`:`);return this.expect(`OP`,`:`),{type:`Lambda`,line:e,params:t,body:this.test()}}let e=this.orTest();if(this.isKw(`if`)){let t=this.next().line,n=this.orTest();return this.expect(`KEYWORD`,`else`,`'else'`),{type:`IfExp`,line:t,test:n,body:e,orelse:this.test()}}return e}orTest(){let e=this.andTest();for(;this.isKw(`or`);)e={type:`BoolOp`,line:this.next().line,op:`or`,left:e,right:this.andTest()};return e}andTest(){let e=this.notTest();for(;this.isKw(`and`);)e={type:`BoolOp`,line:this.next().line,op:`and`,left:e,right:this.notTest()};return e}notTest(){return this.isKw(`not`)?{type:`UnaryOp`,line:this.next().line,op:`not`,operand:this.notTest()}:this.comparison()}comparison(){let e=this.peek.line,t=this.bitOr(),n=[],r=[];for(;;){let e=null;if([`<`,`>`,`==`,`>=`,`<=`,`!=`].some(e=>this.isOp(e))?e=this.next().value:this.isKw(`in`)?(this.next(),e=`in`):this.isKw(`not`)&&this.tokens[this.i+1]?.value===`in`?(this.i+=2,e=`not in`):this.isKw(`is`)&&(this.next(),e=this.accept(`KEYWORD`,`not`)?`is not`:`is`),!e)break;n.push(e),r.push(this.bitOr())}return n.length?{type:`Compare`,line:e,left:t,ops:n,comparators:r}:t}bitOr(){return this.binary([`|`],()=>this.bitXor())}bitXor(){return this.binary([`^`],()=>this.bitAnd())}bitAnd(){return this.binary([`&`],()=>this.arith())}arith(){return this.binary([`+`,`-`],()=>this.term())}term(){return this.binary([`*`,`/`,`//`,`%`,`@`],()=>this.factor())}binary(e,t){let n=t();for(;e.some(e=>this.isOp(e));){let e=this.next();n={type:`BinOp`,line:e.line,op:e.value,left:n,right:t()}}return n}factor(){if(this.isOp(`-`)||this.isOp(`+`)||this.isOp(`~`)){let e=this.next();return{type:`UnaryOp`,line:e.line,op:e.value,operand:this.factor()}}return this.power()}power(){let e=this.atomExpr();return this.isOp(`**`)?{type:`BinOp`,line:this.next().line,op:`**`,left:e,right:this.factor()}:e}atomExpr(){let e=this.atom();for(;;)if(this.isOp(`(`)){let t=this.next().line,{args:n,keywords:r}=this.callArguments();this.expect(`OP`,`)`,`')'`),e={type:`Call`,line:t,func:e,args:n,keywords:r}}else if(this.isOp(`[`)){let t=this.next().line,n=this.subscript();this.expect(`OP`,`]`,`']'`),e={type:`Subscript`,line:t,value:e,index:n}}else if(this.isOp(`.`)){let t=this.next().line,n=this.peek;n.type!==`NAME`&&n.type!==`KEYWORD`&&this.fail(`expected a name after "."`),this.next(),e={type:`Attribute`,line:t,value:e,attr:n.value}}else return e}callArguments(){let e=[],t=[];for(;!this.isOp(`)`);){if(this.accept(`OP`,`**`))t.push({name:null,value:this.test()});else if(this.isOp(`*`)){let t=this.next().line;e.push({type:`Starred`,line:t,value:this.test()})}else if(this.is(`NAME`)&&this.tokens[this.i+1]?.value===`=`&&this.tokens[this.i+1].type===`OP`){let e=this.next().value;this.next(),t.some(t=>t.name===e)&&this.fail(`keyword argument '${e}' is repeated`),t.push({name:e,value:this.test()})}else{t.length&&this.fail(`a positional argument cannot follow a keyword argument`);let n=this.test();this.isKw(`for`)?e.push(this.comprehension(`ListComp`,n,n.line)):e.push(n)}if(!this.accept(`OP`,`,`))break}return{args:e,keywords:t}}subscript(){let e=this.peek.line,t=()=>{if(!this.isOp(`:`)){let t=this.test();return this.isOp(`:`)?this.sliceRest(t,e):t}return this.sliceRest(null,e)},n=t();if(!this.isOp(`,`))return n;let r=[n];for(;this.accept(`OP`,`,`)&&!this.isOp(`]`);)r.push(t());return{type:`Tuple`,line:e,elements:r}}sliceRest(e,t){this.expect(`OP`,`:`);let n=this.isOp(`]`)||this.isOp(`:`)||this.isOp(`,`)?null:this.test(),r=null;return this.accept(`OP`,`:`)&&(r=this.isOp(`]`)||this.isOp(`,`)?null:this.test()),{type:`Slice`,line:t,lower:e,upper:n,step:r}}comprehension(e,t,n,r){let i=[];for(;this.isKw(`for`);){this.next();let e=this.targetList();this.expect(`KEYWORD`,`in`);let t=this.orTest(),n=[];for(;this.isKw(`if`);)this.next(),n.push(this.orTestNoCond());i.push({target:e,iter:t,ifs:n})}return{type:e,line:n,element:t,value:r,generators:i}}orTestNoCond(){return this.orTest()}atom(){let e=this.peek;if(e.type===`NUMBER`||e.type===`STRING`)return this.next(),{type:`Constant`,line:e.line,value:e.value};if(e.type===`FSTRING`)return this.next(),this.fString(e);if(e.type===`NAME`)return this.next(),{type:`Name`,line:e.line,id:e.value};if(e.type===`KEYWORD`){if(e.value===`None`||e.value===`True`||e.value===`False`)return this.next(),{type:`Constant`,line:e.line,value:e.value===`None`?null:e.value===`True`};Ef.has(e.value)&&this.fail(`'${e.value}' is not supported in studio scripts`),this.fail(`'${e.value}' can't be used here`)}if(e.type===`OP`){if(e.value===`...`)return this.next(),{type:`Constant`,line:e.line,value:null};if(e.value===`(`){if(this.next(),this.accept(`OP`,`)`))return{type:`Tuple`,line:e.line,elements:[]};let t=this.starOr(()=>this.test());if(this.isKw(`for`)){let n=this.comprehension(`ListComp`,t,e.line);return this.expect(`OP`,`)`,`')'`),n}if(!this.isOp(`,`))return this.expect(`OP`,`)`,`')'`),t.type===`Starred`?this.fail(`a starred expression can't be used here`):t;let n=[t];for(;this.accept(`OP`,`,`)&&!this.isOp(`)`);)n.push(this.starOr(()=>this.test()));return this.expect(`OP`,`)`,`')'`),{type:`Tuple`,line:e.line,elements:n}}if(e.value===`[`){this.next();let t=[];if(!this.isOp(`]`)){let n=this.starOr(()=>this.test());if(this.isKw(`for`)){let t=this.comprehension(`ListComp`,n,e.line);return this.expect(`OP`,`]`,`']'`),t}for(t.push(n);this.accept(`OP`,`,`)&&!this.isOp(`]`);)t.push(this.starOr(()=>this.test()))}return this.expect(`OP`,`]`,`']'`),{type:`List`,line:e.line,elements:t}}if(e.value===`{`){this.next();let t=[],n=[];if(this.accept(`OP`,`}`))return{type:`Dict`,line:e.line,keys:t,values:n};if(this.accept(`OP`,`**`))t.push(null),n.push(this.bitOr());else{let r=this.test();this.isOp(`:`)||this.fail(`sets are not supported in studio scripts; use a list`),this.next();let i=this.test();if(this.isKw(`for`)){let t=this.comprehension(`DictComp`,r,e.line,i);return this.expect(`OP`,`}`,`'}'`),t}t.push(r),n.push(i)}for(;this.accept(`OP`,`,`)&&!this.isOp(`}`);)this.accept(`OP`,`**`)?(t.push(null),n.push(this.bitOr())):(t.push(this.test()),this.expect(`OP`,`:`,`':'`),n.push(this.test()));return this.expect(`OP`,`}`,`'}'`),{type:`Dict`,line:e.line,keys:t,values:n}}}let t=e.type===`NEWLINE`?`the end of the line`:e.type===`EOF`?`the end of the script`:e.type===`INDENT`?`an unexpected indent`:e.type===`DEDENT`?`the end of the block`:`'${e.value}'`;this.fail(`expected a value but found ${t}`)}fString(t){let n=[];for(let[r,i]of t.parts??[[t.type,t.value]]){if(r===`STRING`){n.push(i);continue}let a=0,o=``;for(;a<i.length;){let r=i[a];if(r===`{`&&i[a+1]===`{`){o+=`{`,a+=2;continue}if(r===`}`&&i[a+1]===`}`){o+=`}`,a+=2;continue}if(r===`}`)throw new z(`SyntaxError`,`f-string: single '}' is not allowed`,t.line);if(r!==`{`){o+=r,a++;continue}o&&=(n.push(o),``);let s=0,c=a+1,l=null;for(;c<i.length;c++){let e=i[c];if(l)e===l&&(l=null);else if(e===`"`||e===`'`)l=e;else if(`([{`.includes(e))s++;else if(`)]`.includes(e)||e===`}`&&s>0)s--;else if(s===0&&(e===`}`||e===`:`||e===`!`&&i[c+1]!==`=`))break}let u=i.slice(a+1,c);if(!u.trim())throw new z(`SyntaxError`,`f-string: empty expression`,t.line);let d=null,f=``;if(i[c]===`!`&&(d=i[c+1],c+=2),i[c]===`:`){let e=c+1,t=0;for(;e<i.length;e++)if(i[e]===`{`)t++;else if(i[e]===`}`){if(!t)break;t--}f=i.slice(c+1,e),c=e}if(i[c]!==`}`)throw new z(`SyntaxError`,`f-string: expected '}'`,t.line);let p=/=\s*$/.test(u)&&!/[=!<>]=\s*$/.test(u),m=p?u.replace(/=\s*$/,``):u,h=new e(kf(`(${m})`).map(e=>({...e,line:t.line}))).test();p&&n.push(u),n.push({value:h,conversion:d??(p&&!f?`r`:null),spec:f}),a=c+1}o&&n.push(o)}return{type:`FString`,line:t.line,parts:n}}};function jf(e){return new Af(kf(e)).program()}var Mf=class e{constructor(e=[]){this.map=new Map;for(let[t,n]of e)this.set(t,n)}static key(t){if(typeof t==`string`)return`s`+t;if(typeof t==`number`)return`n`+t;if(typeof t==`boolean`)return`n`+Number(t);if(t===null)return`None`;if(Bf(t))return`t(`+t.map(e.key).join(`,`)+`)`;throw new z(`TypeError`,`unhashable type: '${Hf(t)}'`)}get(t){return this.map.get(e.key(t))?.[1]}has(t){return this.map.has(e.key(t))}set(t,n){let r=e.key(t),i=this.map.get(r);this.map.set(r,[i?i[0]:t,n])}delete(t){return this.map.delete(e.key(t))}keys(){return[...this.map.values()].map(e=>e[0])}values(){return[...this.map.values()].map(e=>e[1])}entries(){return[...this.map.values()]}get size(){return this.map.size}},Nf=class{constructor(e,t,n){if(n===0)throw new z(`ValueError`,`range() step must not be zero`);Object.assign(this,{start:e,stop:t,step:n})}get length(){return Math.max(0,Math.ceil((this.stop-this.start)/this.step))}at(e){return this.start+e*this.step}*[Symbol.iterator](){for(let e=0,t=this.length;e<t;e++)yield this.at(e)}},Pf=class{constructor(e,t,n,r){Object.assign(this,{name:e,fn:n,doc:r}),this.params=t.map(Ff)}};function Ff(e){if(e.startsWith(`**`))return{name:e.slice(2),kind:`kwargs`};if(e===`*`)return{name:`*`,kind:`marker`};if(e.startsWith(`*`))return{name:e.slice(1),kind:`varargs`};let t=e.endsWith(`=`);return{name:t?e.slice(0,-1):e,kind:`normal`,optional:t}}var B=(e,t,n,r)=>new Pf(e,t,n,r),If=class{constructor(e,t,n,r,i,a=!1){Object.assign(this,{name:e,params:t,body:n,scope:r,interpreter:i,isLambda:a})}},Lf=class{constructor(e,t){this.self=e,this.fn=t}get name(){return this.fn.name}},Rf=class{constructor(e,t){this.pyTypeName=e,this.members=t}pyRepr(){let e=Object.entries(this.members).filter(([,e])=>!(e instanceof Pf));return e.length&&this.pyTypeName!==`module`?`${this.pyTypeName}(${e.map(([e,t])=>`${e}=${Kf(t)}`).join(`, `)})`:`<${this.pyTypeName}>`}},zf=class{pyRepr(){return`<${this.constructor.pyTypeName??`object`}>`}},Bf=e=>Array.isArray(e)&&Object.isFrozen(e),Vf=e=>Object.freeze([...e]);function Hf(e){return e==null?`NoneType`:typeof e==`boolean`?`bool`:typeof e==`number`?Number.isInteger(e)?`int`:`float`:typeof e==`string`?`str`:Bf(e)?`tuple`:Array.isArray(e)?`list`:e instanceof Mf?`dict`:e instanceof Nf?`range`:e instanceof If||e instanceof Pf||e instanceof Lf?`function`:e instanceof Rf?e.pyTypeName:e instanceof zf?e.constructor.pyTypeName??`object`:e instanceof Uf?e.type:`object`}var Uf=class{constructor(e,t){this.type=e,this.message=t}};function Wf(e){return Number.isNaN(e)?`nan`:e===1/0?`inf`:e===-1/0?`-inf`:Object.is(e,-0)?`-0`:String(e).replace(/e([+-])(\d)$/,`e$10$2`)}function Gf(e){return typeof e==`string`?e:Kf(e)}function Kf(e,t=new Set){if(e==null)return`None`;if(e===!0)return`True`;if(e===!1)return`False`;if(typeof e==`number`)return Wf(e);if(typeof e==`string`){let t=e.includes(`'`)&&!e.includes(`"`)?`"`:`'`;return t+e.replace(/\\/g,`\\\\`).replace(/\n/g,`\\n`).replace(/\t/g,`\\t`).replace(/\r/g,`\\r`).replaceAll(t,`\\`+t)+t}if(t.has(e))return Array.isArray(e)?`[...]`:`{...}`;if(Array.isArray(e)){t.add(e);let n=e.map(e=>Kf(e,t)).join(`, `);return t.delete(e),Bf(e)?`(${n}${e.length===1?`,`:``})`:`[${n}]`}if(e instanceof Mf){t.add(e);let n=e.entries().map(([e,n])=>`${Kf(e,t)}: ${Kf(n,t)}`).join(`, `);return t.delete(e),`{${n}}`}return e instanceof Nf?e.step===1?`range(${e.start}, ${e.stop})`:`range(${e.start}, ${e.stop}, ${e.step})`:e instanceof If?`<function ${e.name}>`:e instanceof Pf?`<built-in function ${e.name}>`:e instanceof Lf?`<method ${e.name}>`:e instanceof Rf||e instanceof zf?e.pyRepr():e instanceof Uf?`${e.type}(${Kf(e.message)})`:`<object>`}function qf(e){return e==null||e===!1||e===0||e===``?!1:Array.isArray(e)?e.length>0:e instanceof Mf?e.size>0:e instanceof Nf?e.length>0:!0}function Jf(e,t){return e===t?!0:(typeof e==`number`||typeof e==`boolean`)&&(typeof t==`number`||typeof t==`boolean`)?Number(e)===Number(t):Array.isArray(e)&&Array.isArray(t)?Bf(e)===Bf(t)&&e.length===t.length&&e.every((e,n)=>Jf(e,t[n])):e instanceof Mf&&t instanceof Mf?e.size===t.size&&e.entries().every(([e,n])=>t.has(e)&&Jf(n,t.get(e))):e===void 0?t===null:t===void 0&&e===null}function Yf(e,t,n){let r=e=>typeof e==`number`||typeof e==`boolean`;if(r(e)&&r(t))return Number(e)-Number(t);if(typeof e==`string`&&typeof t==`string`)return e<t?-1:+(e>t);if(Array.isArray(e)&&Array.isArray(t)&&Bf(e)===Bf(t)){for(let r=0;r<Math.min(e.length,t.length);r++)if(!Jf(e[r],t[r]))return Yf(e[r],t[r],n);return e.length-t.length}throw new z(`TypeError`,`'${n}' is not supported between '${Hf(e)}' and '${Hf(t)}'`)}function Xf(e,t){if(typeof e==`number`)return e;if(typeof e==`boolean`)return Number(e);throw new z(`TypeError`,`unsupported operand for ${t}: '${Hf(e)}'`)}function Zf(e,t,n){let r=e=>typeof e==`number`||typeof e==`boolean`;if(e===`+`){if(r(t)&&r(n))return Number(t)+Number(n);if(typeof t==`string`&&typeof n==`string`)return t+n;if(Array.isArray(t)&&Array.isArray(n)&&Bf(t)===Bf(n))return Bf(t)?Vf([...t,...n]):[...t,...n];if(typeof t==`string`||typeof n==`string`)throw new z(`TypeError`,`can only join str to str, not '${Hf(typeof t==`string`?n:t)}' (use str() or an f-string)`)}if(e===`*`){if(r(t)&&r(n))return Number(t)*Number(n);let[e,i]=r(t)?[n,t]:[t,n];if(r(i)&&(typeof e==`string`||Array.isArray(e))){if(!Number.isInteger(Number(i)))throw new z(`TypeError`,`can't multiply a sequence by a non-whole number`);let t=Math.max(0,Number(i));if(typeof e==`string`)return e.repeat(t);let n=[];for(let r=0;r<t;r++)n.push(...e);return Bf(e)?Vf(n):n}}if(r(t)&&r(n)){let r=Number(t),i=Number(n);switch(e){case`-`:return r-i;case`/`:if(i===0)throw new z(`ZeroDivisionError`,`division by zero`);return r/i;case`//`:if(i===0)throw new z(`ZeroDivisionError`,`division by zero`);return Math.floor(r/i);case`%`:if(i===0)throw new z(`ZeroDivisionError`,`modulo by zero`);return r-i*Math.floor(r/i);case`**`:if(r===0&&i<0)throw new z(`ZeroDivisionError`,`0 cannot be raised to a negative power`);return r**i;case`&`:case`|`:case`^`:if(!Number.isInteger(r)||!Number.isInteger(i))break;return e===`&`?r&i:e===`|`?r|i:r^i}}if(e===`%`&&typeof t==`string`)return Qf(t,n);if(t instanceof Mf&&n instanceof Mf&&e===`|`)return new Mf([...t.entries(),...n.entries()]);for(let[r,i,a]of[[t,n,!1],[n,t,!0]])if(r instanceof zf&&typeof r.pyBinary==`function`){let t=r.pyBinary(e,i,a);if(t!==void 0)return t}throw new z(`TypeError`,`unsupported operand types for ${e}: '${Hf(t)}' and '${Hf(n)}'`)}function Qf(e,t){let n=Bf(t)?[...t]:[t],r=0,i=e.replace(/%([-+ 0#]*)(\d*)(?:\.(\d+))?([sdifgerx%])/g,(e,t,i,a,o)=>{if(o===`%`)return`%`;if(r>=n.length)throw new z(`TypeError`,`not enough arguments for format string`);let s=`${t.includes(`-`)?`<`:``}${t.includes(`+`)?`+`:``}${t.includes(`0`)?`0`:``}${i}${a?`.`+a:``}${o===`i`?`d`:o===`s`||o===`r`?``:o}`,c=n[r++];return $f(o===`r`?Kf(c):o===`s`?Gf(c):c,s)});if(r<n.length)throw new z(`TypeError`,`not all arguments converted during string formatting`);return i}function $f(e,t){if(!t)return Gf(e);let n=/^(?:(.)?([<>^=]))?([+\- ])?(#)?(0)?(\d+)?([,_])?(?:\.(\d+))?([bcdeEfFgGnosxX%])?$/.exec(t);if(!n)throw new z(`ValueError`,`invalid format spec '${t}'`);let[,r,i,a=`-`,,o,s,c,l,u]=n,d;if(typeof e==`number`||typeof e==`boolean`){let t=Number(e),n=l===void 0?void 0:Number(l),f=t<0||Object.is(t,-0);switch(t=Math.abs(t),u){case`f`:case`F`:d=t.toFixed(n??6);break;case`e`:case`E`:d=t.toExponential(n??6).replace(/e([+-])(\d)$/,`e$10$2`);break;case`%`:d=(t*100).toFixed(n??6)+`%`;break;case`d`:case`n`:if(!Number.isInteger(t))throw new z(`ValueError`,`format code 'd' needs a whole number`);d=String(t);break;case`x`:case`X`:d=t.toString(16),u===`X`&&(d=d.toUpperCase());break;case`b`:d=t.toString(2);break;case`o`:d=t.toString(8);break;default:d=n===void 0?Wf(t):String(Number(t.toPrecision(Math.max(1,n))))}if(c){let[e,t]=d.split(`.`);d=e.replace(/\B(?=(\d{3})+(?!\d))/g,c)+(t===void 0?``:`.`+t)}let p=f&&t!==0||f?`-`:a===`+`?`+`:a===` `?` `:``;o&&!i&&(r=`0`,i=`=`),i??=`>`;let m=Number(s??0);if(i===`=`)return p+d.padStart(Math.max(0,m-p.length),r??` `);d=p+d}else d=Gf(e),l!==void 0&&(d=d.slice(0,Number(l))),i??=`<`;let f=Number(s??0),p=Math.max(0,f-d.length),m=r??` `;return i===`<`?d+m.repeat(p):i===`^`?m.repeat(Math.floor(p/2))+d+m.repeat(Math.ceil(p/2)):m.repeat(p)+d}function ep(e,t){let n=null,r=1/0;for(let i of t){if(i.startsWith(`_`))continue;let t=tp(e.toLowerCase(),i.toLowerCase());t<r&&(n=i,r=t)}return n&&r<=Math.max(1,Math.floor(e.length/3))?`. Did you mean '${n}'?`:``}function tp(e,t){let n=Array.from({length:t.length+1},(e,t)=>t);for(let r=1;r<=e.length;r++){let i=n[0];n[0]=r;for(let a=1;a<=t.length;a++){let o=n[a];n[a]=Math.min(n[a]+1,n[a-1]+1,i+(e[r-1]===t[a-1]?0:1)),i=o}}return n[t.length]}var np=class{constructor(e=null,t=!1){this.vars=new Map,this.parent=e,this.isFunction=t,this.globals=null}},rp=class{},ip=class{},ap=class{constructor(e){this.value=e}};function op(e,t,n){if(typeof t==`boolean`&&(t=Number(t)),typeof t!=`number`||!Number.isInteger(t))throw new z(`TypeError`,`${Hf(e)} indices must be whole numbers, not ${Hf(t)}`);let r=t<0?t+n:t;if(r<0||r>=n)throw new z(`IndexError`,`${Hf(e)} index out of range`);return r}function sp(e,t,n,r){if(r??=1,r===0)throw new z(`ValueError`,`slice step cannot be zero`);let i=(t,n,r,i)=>{if(t==null)return n;let a=t<0?t+e:t;return Math.min(Math.max(a,r),i)},a=r>0?i(t,0,0,e):i(t,e-1,-1,e-1),o=r>0?i(n,e,0,e):i(n,-1,-1,e-1),s=[];for(let e=a;r>0?e<o:e>o;e+=r)s.push(e);return s}var cp=class{constructor({globals:e={},modules:t={},print:n=()=>{},maxSteps:r=5e6,yieldEvery:i=2e4}={}){this.builtins=new Map(Object.entries({...mp(this),...e})),this.modules={math:Sp(),random:Cp(),...t},this.print=n,this.maxSteps=r,this.yieldEvery=i,this.steps=0,this.depth=0,this.stopped=!1}stop(){this.stopped=!0}async run(e){let t=jf(e),n=new np;this.globalScope=n;try{await this.execBlock(t,n)}catch(e){throw e instanceof ap?new z(`SyntaxError`,`'return' outside a function`,this.line):e instanceof rp||e instanceof ip?new z(`SyntaxError`,`'break' or 'continue' outside a loop`,this.line):this.wrap(e)}return n}wrap(e){return e instanceof z?(e.line??=this.line,e):e instanceof RangeError&&/call stack/i.test(e.message)?new z(`RecursionError`,`too many nested calls`,this.line):new z(e?.scriptType??`StudioError`,e?.message??String(e),this.line)}async tick(e){if(this.line=e.line??this.line,++this.steps>this.maxSteps)throw new z(`TimeoutError`,`the script ran more than ${this.maxSteps.toLocaleString(`en-US`)} steps. Is a loop endless?`,this.line);if(this.steps%this.yieldEvery===0&&await new Promise(e=>setTimeout(e,0)),this.stopped)throw new z(`Stopped`,`the script was stopped`,this.line)}async execBlock(e,t){for(let n of e)await this.exec(n,t)}async exec(e,t){await this.tick(e);try{return await this.execNode(e,t)}catch(t){throw t instanceof z&&t.line===void 0&&(t.line=e.line),t}}async execNode(e,t){switch(e.type){case`Expr`:await this.eval(e.value,t);return;case`Assign`:{let n=await this.eval(e.value,t);for(let r of e.targets)await this.assign(r,n,t);return}case`AugAssign`:{let n=e.target;if(n.type===`Name`){let r=Zf(e.op,this.lookup(n.id,t,n),await this.eval(e.value,t));this.store(n.id,r,t)}else if(n.type===`Attribute`){let r=await this.eval(n.value,t),i=Zf(e.op,this.getAttribute(r,n.attr),await this.eval(e.value,t));this.setAttribute(r,n.attr,i)}else{let r=await this.eval(n.value,t),i=await this.eval(n.index,t),a=Zf(e.op,this.getItem(r,i),await this.eval(e.value,t));this.setItem(r,i,a)}return}case`If`:qf(await this.eval(e.test,t))?await this.execBlock(e.body,t):await this.execBlock(e.orelse,t);return;case`While`:for(;qf(await this.eval(e.test,t));){await this.tick(e);try{await this.execBlock(e.body,t)}catch(e){if(e instanceof rp)return;if(e instanceof ip)continue;throw e}}await this.execBlock(e.orelse,t);return;case`For`:{let n=this.iterate(await this.eval(e.iter,t));for(let r of n){await this.tick(e),await this.assign(e.target,r,t);try{await this.execBlock(e.body,t)}catch(e){if(e instanceof rp)return;if(e instanceof ip)continue;throw e}}await this.execBlock(e.orelse,t);return}case`FunctionDef`:{let n=await this.evalParams(e.params,t);this.store(e.name,new If(e.name,n,e.body,t,this),t);return}case`Return`:throw new ap(e.value?await this.eval(e.value,t):null);case`Break`:throw new rp;case`Continue`:throw new ip;case`Pass`:return;case`Global`:if(!t.isFunction)return;t.globals??=new Set;for(let n of e.names)t.globals.add(n);return;case`Assert`:if(!qf(await this.eval(e.test,t)))throw new z(`AssertionError`,e.message?Gf(await this.eval(e.message,t)):`assertion failed`,e.line);return;case`Raise`:{let n=e.value?await this.eval(e.value,t):new Uf(`Exception`,`raised`);throw n instanceof Uf?new z(n.type,n.message,e.line):n instanceof Pf&&n.exception?new z(n.name,``,e.line):new z(`TypeError`,`raise needs an error, for example raise ValueError("too thin")`,e.line)}case`Import`:for(let{name:n,alias:r}of e.modules){let e=this.module(n);this.store(r??n,e,t)}return;case`ImportFrom`:{let n=this.module(e.module);for(let{name:r,alias:i}of e.names)if(r===`*`)for(let[e,r]of Object.entries(n.members))this.store(e,r,t);else{if(!Object.hasOwn(n.members,r))throw new z(`ImportError`,`cannot import name '${r}' from '${e.module}'${ep(r,Object.keys(n.members))}`);this.store(i??r,n.members[r],t)}return}}throw new z(`SyntaxError`,`unsupported statement ${e.type}`)}module(e){let t=this.modules[e];if(!t)throw new z(`ImportError`,`no module named '${e}'. Studio scripts can import ${Object.keys(this.modules).map(e=>`'${e}'`).join(`, `)}`);return t}async evalParams(e,t){let n=[];for(let r of e)n.push({...r,default:r.default?await this.eval(r.default,t):void 0,hasDefault:!!r.default});return n}lookup(e,t,n){for(let r=t;r;r=r.parent){if(r.globals?.has(e))return this.lookup(e,this.globalScope,n);if(r.vars.has(e))return r.vars.get(e)}if(this.builtins.has(e))return this.builtins.get(e);let r=new Set(this.builtins.keys());for(let e=t;e;e=e.parent)for(let t of e.vars.keys())r.add(t);throw new z(`NameError`,`name '${e}' is not defined${ep(e,r)}`,n?.line)}store(e,t,n){n.globals?.has(e)?this.globalScope.vars.set(e,t):n.vars.set(e,t)}async assign(e,t,n){switch(e.type){case`Name`:this.store(e.id,t,n);return;case`Attribute`:this.setAttribute(await this.eval(e.value,n),e.attr,t);return;case`Subscript`:this.setItem(await this.eval(e.value,n),await this.eval(e.index,n),t);return;case`Tuple`:case`List`:{let r=[...this.iterate(t)],i=e.elements.findIndex(e=>e.type===`Starred`);if(i<0){if(r.length!==e.elements.length)throw new z(`ValueError`,`expected ${e.elements.length} values to unpack but got ${r.length}`);for(let t=0;t<r.length;t++)await this.assign(e.elements[t],r[t],n);return}let a=e.elements.length-i-1;if(r.length<e.elements.length-1)throw new z(`ValueError`,`not enough values to unpack`);for(let t=0;t<i;t++)await this.assign(e.elements[t],r[t],n);await this.assign(e.elements[i].value,r.slice(i,r.length-a),n);for(let t=0;t<a;t++)await this.assign(e.elements[i+1+t],r[r.length-a+t],n);return}}throw new z(`SyntaxError`,`cannot assign to this expression`)}iterate(e){if(typeof e==`string`||Array.isArray(e))return[...e];if(e instanceof Nf)return e;if(e instanceof Mf)return e.keys();throw new z(`TypeError`,`'${Hf(e)}' object is not iterable`)}async eval(e,t){switch(await this.tick(e),e.type){case`Constant`:return e.value;case`Name`:return this.lookup(e.id,t,e);case`FString`:{let n=``;for(let r of e.parts){if(typeof r==`string`){n+=r;continue}let e=await this.eval(r.value,t);r.conversion===`r`?e=Kf(e):r.conversion===`s`&&(e=Gf(e));let i=r.spec.includes(`{`)?await this.eval(new Af(kf(`f${JSON.stringify(r.spec)}`)).atom(),t):r.spec;n+=$f(e,i)}return n}case`List`:return this.evalElements(e.elements,t);case`Tuple`:return Vf(await this.evalElements(e.elements,t));case`Dict`:{let n=new Mf;for(let r=0;r<e.keys.length;r++)if(e.keys[r]===null){let i=await this.eval(e.values[r],t);if(!(i instanceof Mf))throw new z(`TypeError`,`'${Hf(i)}' object is not a mapping`);for(let[e,t]of i.entries())n.set(e,t)}else n.set(await this.eval(e.keys[r],t),await this.eval(e.values[r],t));return n}case`ListComp`:case`DictComp`:{let n=e.type===`ListComp`?[]:new Mf,r=new np(t,t.isFunction);r.globals=t.globals;let i=async a=>{if(a===e.generators.length){e.type===`ListComp`?n.push(await this.eval(e.element,r)):n.set(await this.eval(e.element,r),await this.eval(e.value,r));return}let o=e.generators[a];for(let n of this.iterate(await this.eval(o.iter,a?r:t))){await this.tick(e),await this.assign(o.target,n,r);let t=!0;for(let e of o.ifs)if(!qf(await this.eval(e,r))){t=!1;break}t&&await i(a+1)}};return await i(0),n}case`BoolOp`:{let n=await this.eval(e.left,t);return e.op===`and`?qf(n)?this.eval(e.right,t):n:qf(n)?n:this.eval(e.right,t)}case`UnaryOp`:{let n=await this.eval(e.operand,t);if(e.op===`not`)return!qf(n);if(n instanceof zf&&typeof n.pyUnary==`function`){let t=n.pyUnary(e.op);if(t!==void 0)return t}if(e.op===`-`)return-Xf(n,`unary -`);if(e.op===`+`)return+Xf(n,`unary +`);if(e.op===`~`)return~Xf(n,`~`);break}case`BinOp`:return Zf(e.op,await this.eval(e.left,t),await this.eval(e.right,t));case`Compare`:{let n=await this.eval(e.left,t);for(let r=0;r<e.ops.length;r++){let i=await this.eval(e.comparators[r],t);if(!this.compareOp(e.ops[r],n,i))return!1;n=i}return!0}case`IfExp`:return qf(await this.eval(e.test,t))?this.eval(e.body,t):this.eval(e.orelse,t);case`Lambda`:return new If(`<lambda>`,await this.evalParams(e.params,t),e.body,t,this,!0);case`Attribute`:return this.getAttribute(await this.eval(e.value,t),e.attr);case`Subscript`:{let n=await this.eval(e.value,t);if(e.index.type===`Slice`){let r=e.index,i=async e=>{if(!e)return null;let n=await this.eval(e,t);if(n===null)return null;if(typeof n!=`number`||!Number.isInteger(n))throw new z(`TypeError`,`slice indices must be whole numbers or None`);return n};return this.getSlice(n,await i(r.lower),await i(r.upper),await i(r.step))}return this.getItem(n,await this.eval(e.index,t))}case`Call`:{let n=await this.eval(e.func,t),r=[];for(let n of e.args)n.type===`Starred`?r.push(...this.iterate(await this.eval(n.value,t))):r.push(await this.eval(n,t));let i=Object.create(null);for(let n of e.keywords){if(n.name){i[n.name]=await this.eval(n.value,t);continue}let e=await this.eval(n.value,t);if(!(e instanceof Mf))throw new z(`TypeError`,`argument after ** must be a dict`);for(let[t,n]of e.entries()){if(typeof t!=`string`)throw new z(`TypeError`,`keywords must be strings`);if(t in i)throw new z(`TypeError`,`got multiple values for keyword argument '${t}'`);i[t]=n}}return this.call(n,r,i,e)}case`Starred`:throw new z(`SyntaxError`,`a starred expression can't be used here`);case`Slice`:throw new z(`SyntaxError`,`a slice can only be used inside [ ]`)}throw new z(`SyntaxError`,`unsupported expression ${e.type}`)}async evalElements(e,t){let n=[];for(let r of e)r.type===`Starred`?n.push(...this.iterate(await this.eval(r.value,t))):n.push(await this.eval(r,t));return n}compareOp(e,t,n){switch(e){case`==`:return Jf(t,n);case`!=`:return!Jf(t,n);case`<`:return Yf(t,n,e)<0;case`>`:return Yf(t,n,e)>0;case`<=`:return Yf(t,n,e)<=0;case`>=`:return Yf(t,n,e)>=0;case`is`:return t===n||t==null&&n==null;case`is not`:return!(t===n||t==null&&n==null);case`in`:case`not in`:{let r;if(typeof n==`string`){if(typeof t!=`string`)throw new z(`TypeError`,`'in <string>' needs a string on the left`);r=n.includes(t)}else if(n instanceof Mf)r=n.has(t);else if(n instanceof Nf)r=typeof t==`number`&&[...n].includes(t);else if(Array.isArray(n))r=n.some(e=>Jf(e,t));else throw new z(`TypeError`,`argument of type '${Hf(n)}' is not iterable`);return e===`in`?r:!r}}return!1}getItem(e,t){if(typeof e==`string`||Array.isArray(e))return e[op(e,t,e.length)];if(e instanceof Nf)return e.at(op(e,t,e.length));if(e instanceof Mf){if(!e.has(t))throw new z(`KeyError`,Kf(t));return e.get(t)}throw new z(`TypeError`,`'${Hf(e)}' object is not subscriptable`)}getSlice(e,t,n,r){if(typeof e==`string`)return sp(e.length,t,n,r).map(t=>e[t]).join(``);if(Array.isArray(e)){let i=sp(e.length,t,n,r).map(t=>e[t]);return Bf(e)?Vf(i):i}if(e instanceof Nf)return sp(e.length,t,n,r).map(t=>e.at(t));throw new z(`TypeError`,`'${Hf(e)}' object is not subscriptable`)}setItem(e,t,n){if(Array.isArray(e)&&!Bf(e))e[op(e,t,e.length)]=n;else if(e instanceof Mf)e.set(t,n);else throw new z(`TypeError`,`'${Hf(e)}' object does not support item assignment`)}getAttribute(e,t){if(t.startsWith(`_`))throw new z(`AttributeError`,`'${Hf(e)}' object has no attribute '${t}'`);if(e instanceof Rf){if(Object.hasOwn(e.members,t))return e.members[t];throw new z(`AttributeError`,`'${e.pyTypeName}' has no attribute '${t}'${ep(t,Object.keys(e.members))}`)}if(e instanceof zf){let n=e[`py_${t}`];if(typeof n==`function`)return new Pf(t,e.constructor.pyParams?.[t]??[`*args`,`**kwargs`],t=>n.call(e,t));if(e.constructor.pyAttributes?.includes(t))return e[t];let r=[...e.constructor.pyAttributes??[],...Object.keys(e.constructor.pyParams??{})];throw new z(`AttributeError`,`'${Hf(e)}' object has no attribute '${t}'${ep(t,r)}`)}let n=typeof e==`string`?gp:Bf(e)?yp:Array.isArray(e)?bp:e instanceof Mf?xp:null;if(n&&Object.hasOwn(n,t))return new Lf(e,n[t]);throw new z(`AttributeError`,`'${Hf(e)}' object has no attribute '${t}'${n?ep(t,Object.keys(n)):``}`)}setAttribute(e,t){throw new z(`AttributeError`,`can't set attribute '${t}' on '${Hf(e)}' (use its methods instead)`)}async call(e,t,n,r){if(e instanceof Lf)return e.fn(e.self,t,n,this);if(e instanceof Pf){let r=lp(e.name,e.params,t,n);return e.fn(r,this)}if(e instanceof If){if(++this.depth>200)throw this.depth=0,new z(`RecursionError`,`maximum function nesting reached (200 calls deep)`);try{let r=lp(e.name,e.params,t,n),i=new np(e.scope,!0);for(let[e,t]of Object.entries(r))i.vars.set(e,t);if(e.isLambda)return await this.eval(e.body,i);let a=this.line;try{await this.execBlock(e.body,i)}catch(e){if(e instanceof ap)return e.value;throw e instanceof rp||e instanceof ip?new z(`SyntaxError`,`'break' or 'continue' outside a loop`):e}finally{this.line=a}return null}finally{this.depth--}}throw new z(`TypeError`,`'${Hf(e)}' object is not callable`,r?.line)}callValue(e,...t){return this.call(e,t,Object.create(null))}};function lp(e,t,n,r){let i=Object.create(null),a=0,o={...r},s=e===`<lambda>`?`lambda`:`${e}()`,c=!0;for(let e of t)if(e.kind===`marker`)c=!1;else if(e.kind===`varargs`)i[e.name]=Vf(n.slice(a)),a=n.length,c=!1;else if(e.kind===`kwargs`){i[e.name]=new Mf(Object.entries(o));for(let e of Object.keys(o))delete o[e]}else if(c&&e.kind===`normal`&&a<n.length){if(e.name in o)throw new z(`TypeError`,`${s} got multiple values for argument '${e.name}'`);i[e.name]=n[a++]}else if(e.name in o)i[e.name]=o[e.name],delete o[e.name];else if(e.hasDefault)i[e.name]=e.default;else if(e.optional)i[e.name]=void 0;else throw new z(`TypeError`,`${s} is missing the argument '${e.name}'`);if(a<n.length){let e=t.filter(e=>e.kind===`normal`).length;throw new z(`TypeError`,`${s} takes ${e} positional argument${e===1?``:`s`} but ${n.length} were given`)}let l=Object.keys(o);if(l.length)throw new z(`TypeError`,`${s} got an unexpected keyword argument '${l[0]}'${ep(l[0],t.map(e=>e.name))}`);return i}var up=(e,t)=>{if(typeof e==`boolean`)return Number(e);if(typeof e!=`number`)throw new z(`TypeError`,`${t} must be a number, not ${Hf(e)}`);return e};function dp(e,t=0){let n=10**t,r=e*n,i=Math.round(r),a=Math.abs(r%1)===.5&&i%2!=0?i-1:i;return t?Number((a/n).toFixed(Math.max(0,t))):a}async function fp(e,t,n,r){let i=[];for(let r of t)i.push([n?await e.callValue(n,r):r,r]);return i.sort((e,t)=>Yf(e[0],t[0],`<`)),qf(r)&&i.reverse(),i.map(e=>e[1])}function pp(e){let t=B(e,[`*args`],({args:t})=>new Uf(e,t.length?Gf(t[0]):``));return t.exception=!0,t}function mp(e){let t=(t,n)=>B(t,[`*args`,`key=`,`default=`],async({args:r,key:i,default:a})=>{let o=r.length===1?[...e.iterate(r[0])]:[...r];if(!o.length){if(a!==void 0)return a;throw new z(`ValueError`,`${t}() of an empty sequence`)}let s=o[0],c=i?await e.callValue(i,s):s;for(let t of o.slice(1)){let r=i?await e.callValue(i,t):t;n(Yf(r,c,`<`))&&(s=t,c=r)}return s});return{print:B(`print`,[`*values`,`sep=`,`end=`],({values:t,sep:n,end:r})=>(e.print(t.map(Gf).join(n??` `)+(r??``)),null)),range:B(`range`,[`start`,`stop=`,`step=`],({start:e,stop:t,step:n})=>{t===void 0&&([e,t]=[0,e]);for(let r of[e,t,n??1])if(typeof r!=`number`||!Number.isInteger(r))throw new z(`TypeError`,`range() needs whole numbers (use a list comprehension for steps like 0.5)`);return new Nf(e,t,n??1)}),len:B(`len`,[`value`],({value:e})=>{if(typeof e==`string`||Array.isArray(e))return e.length;if(e instanceof Mf)return e.size;if(e instanceof Nf)return e.length;throw new z(`TypeError`,`object of type '${Hf(e)}' has no len()`)}),abs:B(`abs`,[`x`],({x:e})=>e instanceof zf&&typeof e.py_abs==`function`?e.py_abs({}):Math.abs(up(e,`abs()`))),round:B(`round`,[`number`,`ndigits=`],({number:e,ndigits:t})=>dp(up(e,`round()`),t??0)),min:t(`min`,e=>e<0),max:t(`max`,e=>e>0),sum:B(`sum`,[`values`,`start=`],({values:t,start:n})=>{let r=n??0;for(let n of e.iterate(t))r=Zf(`+`,r,n);return r}),pow:B(`pow`,[`base`,`exp`],({base:e,exp:t})=>Zf(`**`,e,t)),divmod:B(`divmod`,[`a`,`b`],({a:e,b:t})=>Vf([Zf(`//`,e,t),Zf(`%`,e,t)])),int:B(`int`,[`value=`],({value:e})=>{if(e===void 0)return 0;if(typeof e==`string`){let t=e.trim().replaceAll(`_`,``);if(!/^[+-]?\d+$/.test(t))throw new z(`ValueError`,`invalid whole number: ${Kf(e)}`);return Number(t)}return Math.trunc(up(e,`int()`))}),float:B(`float`,[`value=`],({value:e})=>{if(e===void 0)return 0;if(typeof e==`string`){let t=e.trim().toLowerCase(),n={inf:1/0,"+inf":1/0,"-inf":-1/0,infinity:1/0,nan:NaN};if(t in n)return n[t];let r=Number(t);if(!t||Number.isNaN(r))throw new z(`ValueError`,`could not convert to a number: ${Kf(e)}`);return r}return up(e,`float()`)}),str:B(`str`,[`value=`],({value:e})=>e===void 0?``:Gf(e)),repr:B(`repr`,[`value`],({value:e})=>Kf(e)),bool:B(`bool`,[`value=`],({value:e})=>e!==void 0&&qf(e)),list:B(`list`,[`values=`],({values:t})=>t===void 0?[]:[...e.iterate(t)]),tuple:B(`tuple`,[`values=`],({values:t})=>Vf(t===void 0?[]:e.iterate(t))),dict:B(`dict`,[`pairs=`,`**entries`],({pairs:t,entries:n})=>{let r=new Mf;if(t instanceof Mf)for(let[e,n]of t.entries())r.set(e,n);else if(t!==void 0)for(let n of e.iterate(t)){let t=[...e.iterate(n)];if(t.length!==2)throw new z(`ValueError`,`dict() needs pairs of (key, value)`);r.set(t[0],t[1])}for(let[e,t]of n.entries())r.set(e,t);return r}),enumerate:B(`enumerate`,[`values`,`start=`],({values:t,start:n})=>[...e.iterate(t)].map((e,t)=>Vf([t+(n??0),e]))),zip:B(`zip`,[`*iterables`],({iterables:t})=>{let n=t.map(t=>[...e.iterate(t)]),r=n.length?Math.min(...n.map(e=>e.length)):0;return Array.from({length:r},(e,t)=>Vf(n.map(e=>e[t])))}),sorted:B(`sorted`,[`values`,`key=`,`reverse=`],({values:t,key:n,reverse:r})=>fp(e,[...e.iterate(t)],n,r)),reversed:B(`reversed`,[`values`],({values:t})=>[...e.iterate(t)].reverse()),any:B(`any`,[`values`],({values:t})=>[...e.iterate(t)].some(qf)),all:B(`all`,[`values`],({values:t})=>[...e.iterate(t)].every(qf)),map:B(`map`,[`function`,`*iterables`],async({function:t,iterables:n})=>{let r=n.map(t=>[...e.iterate(t)]),i=Math.min(...r.map(e=>e.length)),a=[];for(let n=0;n<i;n++)a.push(await e.call(t,r.map(e=>e[n]),Object.create(null)));return a}),filter:B(`filter`,[`function`,`values`],async({function:t,values:n})=>{let r=[];for(let i of e.iterate(n))qf(t===null?i:await e.callValue(t,i))&&r.push(i);return r}),isinstance:B(`isinstance`,[`value`,`types`],({value:e,types:t})=>{let n=Bf(t)?t:[t],r=Hf(e);return n.some(e=>e instanceof Pf&&(e.name===r||e.name===`float`&&r===`int`))}),type:B(`type`,[`value`],({value:e})=>Hf(e)),Exception:pp(`Exception`),ValueError:pp(`ValueError`),TypeError:pp(`TypeError`),RuntimeError:pp(`RuntimeError`)}}var hp=(e,t,n)=>(r,i,a,o)=>n(r,lp(e,t.map(Ff),i,a),o),gp={upper:hp(`upper`,[],e=>e.toUpperCase()),lower:hp(`lower`,[],e=>e.toLowerCase()),title:hp(`title`,[],e=>e.replace(/\w\S*/g,e=>e[0].toUpperCase()+e.slice(1).toLowerCase())),capitalize:hp(`capitalize`,[],e=>e.charAt(0).toUpperCase()+e.slice(1).toLowerCase()),strip:hp(`strip`,[`chars=`],(e,{chars:t})=>t==null?e.trim():_p(e,t,!0,!0)),lstrip:hp(`lstrip`,[`chars=`],(e,{chars:t})=>t==null?e.trimStart():_p(e,t,!0,!1)),rstrip:hp(`rstrip`,[`chars=`],(e,{chars:t})=>t==null?e.trimEnd():_p(e,t,!1,!0)),split:hp(`split`,[`sep=`,`maxsplit=`],(e,{sep:t,maxsplit:n})=>{let r=t==null?e.trim().split(/\s+/).filter(Boolean):e.split(t);if(n!==void 0&&n>=0&&r.length>n+1){let e=t??` `;r=[...r.slice(0,n),r.slice(n).join(e)]}return r}),join:hp(`join`,[`values`],(e,{values:t},n)=>[...n.iterate(t)].map(e=>{if(typeof e!=`string`)throw new z(`TypeError`,`join() needs strings, found ${Hf(e)}`);return e}).join(e)),replace:hp(`replace`,[`old`,`new`],(e,{old:t,new:n})=>e.split(t).join(n)),startswith:hp(`startswith`,[`prefix`],(e,{prefix:t})=>(Bf(t)?t:[t]).some(t=>e.startsWith(t))),endswith:hp(`endswith`,[`suffix`],(e,{suffix:t})=>(Bf(t)?t:[t]).some(t=>e.endsWith(t))),find:hp(`find`,[`sub`],(e,{sub:t})=>e.indexOf(t)),count:hp(`count`,[`sub`],(e,{sub:t})=>t?e.split(t).length-1:e.length+1),format:hp(`format`,[`*args`,`**kwargs`],(e,{args:t,kwargs:n})=>{let r=0;return e.replace(/\{\{|\}\}|\{([^{}:!]*)(?:!([rs]))?(?::([^{}]*))?\}/g,(e,i,a,o)=>{if(e===`{{`)return`{`;if(e===`}}`)return`}`;let s;if(s=i===``?t[r++]:/^\d+$/.test(i)?t[Number(i)]:n.get(i),s===void 0)throw new z(`KeyError`,`format field '${i}' has no value`);return a===`r`&&(s=Kf(s)),$f(s,o??``)})}),isdigit:hp(`isdigit`,[],e=>/^\d+$/.test(e)),zfill:hp(`zfill`,[`width`],(e,{width:t})=>e.padStart(t,`0`))};function _p(e,t,n,r){let i=0,a=e.length;if(n)for(;i<a&&t.includes(e[i]);)i++;if(r)for(;a>i&&t.includes(e[a-1]);)a--;return e.slice(i,a)}var vp={index:hp(`index`,[`value`],(e,{value:t})=>{let n=e.findIndex(e=>Jf(e,t));if(n<0)throw new z(`ValueError`,`${Kf(t)} is not in the ${Hf(e)}`);return n}),count:hp(`count`,[`value`],(e,{value:t})=>e.filter(e=>Jf(e,t)).length)},yp={...vp},bp={...vp,append:hp(`append`,[`value`],(e,{value:t})=>(e.push(t),null)),extend:hp(`extend`,[`values`],(e,{values:t},n)=>(e.push(...n.iterate(t)),null)),insert:hp(`insert`,[`index`,`value`],(e,{index:t,value:n})=>(e.splice(t<0?Math.max(0,e.length+t):t,0,n),null)),pop:hp(`pop`,[`index=`],(e,{index:t})=>{if(!e.length)throw new z(`IndexError`,`pop from an empty list`);let n=op(e,t??-1,e.length);return e.splice(n,1)[0]}),remove:hp(`remove`,[`value`],(e,{value:t})=>{let n=e.findIndex(e=>Jf(e,t));if(n<0)throw new z(`ValueError`,`${Kf(t)} is not in the list`);return e.splice(n,1),null}),reverse:hp(`reverse`,[],e=>(e.reverse(),null)),sort:hp(`sort`,[`key=`,`reverse=`],async(e,{key:t,reverse:n},r)=>{let i=await fp(r,e,t,n);return e.splice(0,e.length,...i),null}),copy:hp(`copy`,[],e=>[...e]),clear:hp(`clear`,[],e=>(e.length=0,null))},xp={get:hp(`get`,[`key`,`default=`],(e,{key:t,default:n})=>e.has(t)?e.get(t):n??null),keys:hp(`keys`,[],e=>e.keys()),values:hp(`values`,[],e=>e.values()),items:hp(`items`,[],e=>e.entries().map(e=>Vf(e))),update:hp(`update`,[`other=`,`**entries`],(e,{other:t,entries:n})=>{if(t instanceof Mf)for(let[n,r]of t.entries())e.set(n,r);for(let[t,r]of n.entries())e.set(t,r);return null}),pop:hp(`pop`,[`key`,`default=`],(e,{key:t,default:n})=>{if(e.has(t)){let n=e.get(t);return e.delete(t),n}if(n!==void 0)return n;throw new z(`KeyError`,Kf(t))}),setdefault:hp(`setdefault`,[`key`,`default=`],(e,{key:t,default:n})=>(e.has(t)||e.set(t,n??null),e.get(t))),copy:hp(`copy`,[],e=>new Mf(e.entries())),clear:hp(`clear`,[],e=>(e.map.clear(),null))};function Sp(){let e=(e,t)=>B(e,[`x`],({x:n})=>t(up(n,`math.${e}()`)));return new Rf(`module`,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN,sqrt:e(`sqrt`,e=>{if(e<0)throw new z(`ValueError`,`math domain error`);return Math.sqrt(e)}),sin:e(`sin`,Math.sin),cos:e(`cos`,Math.cos),tan:e(`tan`,Math.tan),asin:e(`asin`,Math.asin),acos:e(`acos`,Math.acos),atan:e(`atan`,Math.atan),sinh:e(`sinh`,Math.sinh),cosh:e(`cosh`,Math.cosh),tanh:e(`tanh`,Math.tanh),atan2:B(`atan2`,[`y`,`x`],({y:e,x:t})=>Math.atan2(up(e,`y`),up(t,`x`))),degrees:e(`degrees`,e=>e*180/Math.PI),radians:e(`radians`,e=>e*Math.PI/180),floor:e(`floor`,Math.floor),ceil:e(`ceil`,Math.ceil),trunc:e(`trunc`,Math.trunc),fabs:e(`fabs`,Math.abs),exp:e(`exp`,Math.exp),log:B(`log`,[`x`,`base=`],({x:e,base:t})=>{if(up(e,`math.log()`)<=0)throw new z(`ValueError`,`math domain error`);return t===void 0?Math.log(e):Math.log(e)/Math.log(t)}),log10:e(`log10`,Math.log10),log2:e(`log2`,Math.log2),pow:B(`pow`,[`x`,`y`],({x:e,y:t})=>up(e,`x`)**up(t,`y`)),hypot:B(`hypot`,[`*coordinates`],({coordinates:e})=>Math.hypot(...e.map(e=>up(e,`coordinate`)))),isclose:B(`isclose`,[`a`,`b`,`rel_tol=`,`abs_tol=`],({a:e,b:t,rel_tol:n=1e-9,abs_tol:r=0})=>Math.abs(e-t)<=Math.max(n*Math.max(Math.abs(e),Math.abs(t)),r)),isfinite:e(`isfinite`,Number.isFinite),isnan:e(`isnan`,Number.isNaN),copysign:B(`copysign`,[`x`,`y`],({x:e,y:t})=>Math.sign(t)*Math.abs(e)||(Object.is(t,-0)?-Math.abs(e):Math.abs(e)))})}function Cp(){let e=0,t=()=>{e=e+0x6d2b79f5|0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296};return new Rf(`module`,{seed:B(`seed`,[`value=`],({value:t})=>(e=Math.trunc(up(t??0,`seed`)),null)),random:B(`random`,[],()=>t()),uniform:B(`uniform`,[`a`,`b`],({a:e,b:n})=>e+(n-e)*t()),randint:B(`randint`,[`a`,`b`],({a:e,b:n})=>e+Math.floor(t()*(n-e+1))),choice:B(`choice`,[`values`],({values:e})=>{if(!e.length)throw new z(`IndexError`,`cannot choose from an empty sequence`);return e[Math.floor(t()*e.length)]}),gauss:B(`gauss`,[`mu=`,`sigma=`],({mu:e=0,sigma:n=1})=>e+n*Math.sqrt(-2*Math.log(1-t()))*Math.cos(2*Math.PI*t()))})}var wp=new Set([`if`,`elif`,`while`,`for`,`in`,`and`,`or`,`not`,`return`,`lambda`,`assert`,`del`,`is`]);function Tp(e){let t;try{t=jf(e)}catch(e){return{error:e}}let n=e.split(`
`),r=[0];for(let e of n)r.push(r.at(-1)+e.length+1);let i=[],a=0,o=(e,t)=>{let r=[];for(let a=e;a<t;a++){let e=n[a-1].trim(),t=/^##\s+(.+?)\s*#*$/.exec(e);t?(i.push({kind:`section`,title:t[1],line:a}),r.length=0):e.startsWith(`#`)?r.push(e.replace(/^#\s?/,``)):e||(r.length=0)}return r.join(` `)},s=1;return t.forEach((c,l)=>{let u=o(s,c.line),d=(t[l+1]?.line??n.length+1)-1;for(;d>c.line&&/^\s*(#.*)?$/.test(n[d-1]);)d--;let f=r[c.line-1],p=r[d-1]+n[d-1].length,m=c.type===`Assign`&&c.targets.length===1&&c.targets[0].type===`Name`?c.targets[0].id:null;i.push({kind:`step`,index:a++,line:c.line,endLine:d,start:f,end:p,text:e.slice(f,p),note:u,target:m,type:c.type}),s=d+1}),o(s,n.length+1),{items:i,steps:i.filter(e=>e.kind===`step`)}}function Ep(e){let t=[],n=[],r=0,i=()=>n.filter(e=>e.call).length,a=(e,t)=>{e.argStart=t},o=(t,n)=>{let r=e.slice(t.argStart,n),i=r.trim();if(!i)return;let a=t.argStart+r.indexOf(i),o=a+i.length,s=/^([A-Za-z_]\w*)\s*=(?!=)\s*/.exec(i),c=s?a+s[0].length:a,l=/^\*{1,2}/.exec(i);t.call.args.push({key:s?s[1]:null,star:l?l[0]:``,start:a,end:o,valueStart:c,text:i,value:e.slice(c,o)})};for(;r<e.length;){let s=e[r];if(s===`#`){for(;r<e.length&&e[r]!==`
`;)r++;continue}let c=/^([rRbBfFuU]{0,2})("""|'''|"|')/.exec(e.slice(r,r+5));if(c&&(c[1]===``||!/\w/.test(e[r-1]??``))){let t=c[2],n=r+c[0].length;for(;n<e.length&&!e.startsWith(t,n);){if(e[n]===`\\`)n++;else if(t.length===1&&e[n]===`
`)break;n++}r=Math.min(e.length,n+t.length)}else if(s===`(`||s===`[`||s===`{`){let o=null;if(s===`(`){let n=r-1;for(;n>=0&&/[ \t]/.test(e[n]);)n--;let a=n;for(;a>=0&&/\w/.test(e[a]);)a--;let s=e.slice(a+1,n+1);s&&/^[A-Za-z_]/.test(s)&&!wp.has(s)&&(o={name:s,method:e[a]===`.`,depth:i(),start:a+1,open:r,close:-1,args:[]},t.push(o))}let c={char:s,call:o};n.push(c),o&&a(c,r+1),r++}else if(s===`)`||s===`]`||s===`}`){let e=n.pop();e?.call&&(o(e,r),e.call.close=r),r++}else{if(s===`,`&&n.length&&n.at(-1).call){let e=n.at(-1);o(e,r),a(e,r+1)}r++}}return t.filter(e=>e.close>=0)}function Dp(e,t={}){return Ep(e.text).filter(e=>e.depth<=1).map(n=>{let r=(n.method?t.methods?.[n.name]:t.functions?.[n.name])??null,i=n.method?t.bodyMethods?.[n.name]:null,a=!!(i&&n.args.some(e=>e.key&&i.some(t=>t.name===e.key)&&!r?.some(t=>t.name===e.key)));a&&(r=i);let o=r?.findIndex(e=>e.kind===`varargs`)??-1,s=o>=0?r[o]:null,c=(r??[]).slice(0,o>=0?o:void 0).filter(e=>e.kind===`normal`),l=0,u=n.args.map(t=>{let n=t.key;return!n&&!t.star&&(n=c[l]?.name??(s?s.name:`input ${l+1}`),l++),{...t,name:n??t.text,start:e.start+t.start,end:e.start+t.end,valueStart:e.start+t.valueStart}}),d=new Set(u.map(e=>e.name)),f=(r??[]).filter(e=>e.kind===`normal`&&e.optional&&!d.has(e.name)).map(e=>e.name);return{name:n.name,help:a?`body.${n.name}`:n.name,method:n.method,depth:n.depth,start:e.start+n.start,open:e.start+n.open,close:e.start+n.close,inputs:u,missing:f}})}function Op(e,t,n){return e.slice(0,t.valueStart)+n+e.slice(t.end)}function kp(e,t,n,r){let i=e.slice(t.open+1,t.close);if(/\n\s*$/.test(i)&&i.includes(`
`)){let a=/\n([ \t]+)\S/.exec(i)?.[1]??`    `,o=i.replace(/,?\s*$/,``),s=/\n([ \t]*)$/.exec(i)?.[1]??``;return e.slice(0,t.open+1)+`${o},\n${a}${n}=${r}\n${s}`+e.slice(t.close)}let a=i.trim()?`, `:``;return e.slice(0,t.close).replace(/\s*$/,``)+`${a}${n}=${r}`+e.slice(t.close)}function Ap(e,t,{after:n=null,before:r=null}={}){let i=e.replace(/\s+$/,``).split(`
`);i.length===1&&!i[0].trim()&&(i.length=0);let a=t.replace(/\s+$/,``).split(`
`),o;if(n!==null)o=n;else if(r!==null)for(o=r-1;o>0&&/^\s*(#.*)?$/.test(i[o-1]);)o--;else o=i.length;return i.splice(o,0,...a),{code:i.join(`
`)+`
`,line:o+1}}function jp(e,t,n,r){let{dims:[i,a,o],origin:s,step:c}=t,l=Math.sqrt(3)*2*c,u=t.dims.map(e=>Math.ceil((e-1)/4)+1),d=new Float32Array(u[0]*u[1]*u[2]);for(let i=0;i<u[2];i++){r(.3*i/u[2]);for(let r=0;r<u[1];r++)for(let a=0;a<u[0];a++){let[o,f,p]=[a,r,i].map((e,n)=>s[n]+Math.min(e*4,t.dims[n]-1)*c);d[a+u[0]*(r+u[1]*i)]=Math.min(e.distance(o,f,p,n+l),n+l)}}let f=(e,t)=>Math.min(Math.round(e/4),t-1),p=new Float32Array(t.points);for(let t=0;t<o;t++){r(.3+.7*t/o);let m=s[2]+t*c,h=f(t,u[2]);for(let r=0;r<a;r++){let o=s[1]+r*c,g=f(r,u[1]);for(let _=0;_<i;_++){let v=d[f(_,u[0])+u[0]*(g+u[1]*h)];p[_+i*(r+a*t)]=v-l>=n?n:Math.min(e.distance(s[0]+_*c,o,m,n),n)}}}return p}function Mp(e,t,n,r,i=t.origin[0]){let{dims:[a,o,s],origin:c,step:l}=t,u=vt(e);try{let e=jp(u,t,n,r),d=Math.min(c[0],i)-l;for(let t=0;t<s;t++)for(let n=0;n<o;n++){let r=u.crossings(d,c[1]+n*l,c[2]+t*l,l*1e-5),i=0;for(let s=0;s<a;s++){for(;i<r.length&&r[i]<c[0]+s*l;)i++;let u=s+a*(n+o*t);i%2&&(e[u]=-e[u])}}return e}finally{u.dispose()}}function Np(e){let t=Math.floor(e)>>>0^0x9e3779b9;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Pp(e){let t=Np(e),n=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}let r=new Uint8Array(512);for(let e=0;e<512;e++)r[e]=n[e&255];return r}var Fp=e=>e*e*e*(e*(e*6-15)+10),Ip=(e,t,n)=>e+n*(t-e);function Lp(e,t,n,r){let i=e&15,a=i<8?t:n,o=i<4?n:i===12||i===14?t:r;return(i&1?-a:a)+(i&2?-o:o)}function Rp(e=1){let t=Pp(e);return(e,n,r)=>{let i=Math.floor(e),a=Math.floor(n),o=Math.floor(r),s=i&255,c=a&255,l=o&255;e-=i,n-=a,r-=o;let u=Fp(e),d=Fp(n),f=Fp(r),p=t[s]+c,m=t[p]+l,h=t[p+1]+l,g=t[s+1]+c,_=t[g]+l,v=t[g+1]+l;return Ip(Ip(Ip(Lp(t[m],e,n,r),Lp(t[_],e-1,n,r),u),Ip(Lp(t[h],e,n-1,r),Lp(t[v],e-1,n-1,r),u),d),Ip(Ip(Lp(t[m+1],e,n,r-1),Lp(t[_+1],e-1,n,r-1),u),Ip(Lp(t[h+1],e,n-1,r-1),Lp(t[v+1],e-1,n-1,r-1),u),d),f)}}function zp(e=1){let t=Pp(e),n=Pp(e+7919),r=Pp(e+104729),i=(e,t,n,r)=>e[e[e[t&255]+(n&255)&511]+(r&255)&511]/255;return(e,a,o)=>{let s=Math.floor(e),c=Math.floor(a),l=Math.floor(o),u=1/0;for(let d=l-1;d<=l+1;d++)for(let l=c-1;l<=c+1;l++)for(let c=s-1;c<=s+1;c++){let s=c+i(t,c,l,d)-e,f=l+i(n,c,l,d)-a,p=d+i(r,c,l,d)-o,m=s*s+f*f+p*p;m<u&&(u=m)}return Math.sqrt(u)}}var Bp=[`union`,`subtract`,`intersect`],Vp=[`box`,`rounded_box`,`sphere`,`cylinder`,`cone`,`capsule`,`torus`],Hp=[`move`,`rotate`,`scale`,`mirror`],Up=[`twist`,`remap_cylindrical`,`remap_spherical`],Wp={add:2,sub:2,mul:2,div:2,pow:2,min:2,max:2,neg:1,abs:1,sqrt:1,sin:1,cos:1,clamp:3,mix:3,smooth_step:3,ramp:5},Gp=[`inside`,`outside`,`both`],Kp=1e4,qp=64,Jp=e=>Number(e.toPrecision(3)),Yp=()=>({min:[-1/0,-1/0,-1/0],max:[1/0,1/0,1/0]}),Xp=(e,t)=>{if(!Array.isArray(e)||e.length!==3||!e.every(Number.isFinite))throw Error(`${t} needs three finite numbers.`);return e},Zp=(e,t)=>{if(!(Number.isFinite(e)&&e>0))throw Error(`${t} must be a positive length.`);return e},Qp=(e,t)=>{if(!Number.isFinite(e))throw Error(`${t} must be a finite number.`);return e},$p=(e,t)=>{if(![0,1,2].includes(e))throw Error(`${t} must be the X, Y or Z axis.`);return e},em=e=>e===`mesh`||Vp.includes(e)||Bp.includes(e)||[`offset`,`shell`,`array`,`polar_array`,...Hp,...Up].includes(e);function tm(e,t=0){if(t>200)throw Error(`The body has too many operations.`);if(!e||typeof e!=`object`)throw Error(`Invalid body.`);let n=()=>tm(e.body,t+1);switch(e.kind){case`mesh`:if(!(e.positions instanceof Float32Array||e.positions instanceof Float64Array)||!e.positions.length||e.positions.length%9)throw Error(`A part body needs triangles.`);return e;case`box`:return Xp(e.center,`Box centre`),Xp(e.size,`Box size`).forEach(e=>Zp(e,`Box size`)),e;case`rounded_box`:if(Xp(e.center,`Box centre`),Xp(e.size,`Box size`).forEach(e=>Zp(e,`Box size`)),!(e.radius>=0&&e.radius<=Math.min(...e.size)/2))throw Error(`The edge radius must be between 0 and half the smallest side.`);return e;case`sphere`:return Xp(e.center,`Sphere centre`),Zp(e.radius,`Sphere radius`),e;case`cylinder`:return Xp(e.center,`Cylinder centre`),Zp(e.radius,`Cylinder radius`),Zp(e.height,`Cylinder height`),e;case`cone`:if(Xp(e.center,`Cone centre`),Zp(e.height,`Cone height`),!(e.radius_bottom>=0&&e.radius_top>=0&&e.radius_bottom+e.radius_top>0))throw Error(`A cone needs radii of zero or more, not both zero.`);return e;case`capsule`:return Xp(e.start,`Capsule start`),Xp(e.end,`Capsule end`),Zp(e.radius,`Capsule radius`),e;case`torus`:return Xp(e.center,`Torus centre`),Zp(e.major,`Torus ring radius`),Zp(e.minor,`Torus tube radius`),e;case`offset`:return Qp(e.distance,`Offset distance`),n(),e;case`shell`:if(Zp(e.thickness,`Shell thickness`),!Gp.includes(e.side??`inside`))throw Error(`A shell side is inside, outside or both.`);return n(),e;case`move`:return Xp(e.by,`Move`),n(),e;case`rotate`:if(Xp(e.axis,`Rotation axis`),Xp(e.center,`Rotation centre`),Qp(e.angle,`Rotation angle`),!(Math.hypot(...e.axis)>0))throw Error(`The rotation axis cannot be zero.`);return n(),e;case`scale`:return Xp(e.factors,`Scale`).forEach(e=>Zp(e,`Scale`)),Xp(e.center,`Scale centre`),n(),e;case`mirror`:return $p(e.axis,`Mirror`),Qp(e.at,`Mirror position`),n(),e;case`array`:if(!Array.isArray(e.offsets)||!e.offsets.length)throw Error(`An array needs at least one copy.`);if(e.offsets.length>Kp)throw Error(`An array can have at most ${Kp.toLocaleString(`en-US`)} copies.`);return e.offsets.forEach(e=>Xp(e,`Array offset`)),n(),e;case`polar_array`:if(!(Number.isInteger(e.count)&&e.count>=1&&e.count<=Kp))throw Error(`A polar array needs 1 to ${Kp} copies.`);return $p(e.axis,`Polar array`),Xp(e.center,`Polar array centre`),Qp(e.angle,`Polar array angle`),n(),e;case`twist`:return $p(e.axis,`Twist`),Qp(e.rate,`Twist`),Xp(e.center,`Twist centre`),n(),e;case`remap_cylindrical`:case`remap_spherical`:return Zp(e.radius,`Remap radius`),Xp(e.center,`Remap centre`),n(),e;case`constant`:return Qp(e.value,`A field value`),e;case`coordinate`:return $p(e.axis,`A coordinate`),e;case`tpms`:if(!xe[e.type])throw Error(`Unknown periodic field: ${e.type}.`);return Xp(e.cell,`Cell size`).forEach(e=>Zp(e,`Cell size`)),e;case`noise`:case`cellular_noise`:return Zp(e.scale,`Noise scale`),Qp(e.seed,`Noise seed`),e;case`math`:{let n=Wp[e.op];if(!n)throw Error(`Unknown field operation: ${e.op}.`);if(!Array.isArray(e.args)||e.args.length!==n)throw Error(`${e.op} takes ${n} values.`);return e.args.forEach(e=>tm(e,t+1)),e}default:if(!Bp.includes(e.kind))throw Error(`Unknown body kind: ${e.kind}.`);if(!(Number.isFinite(e.blend??0)&&(e.blend??0)>=0))throw Error(`Blend must be zero or a positive radius.`);return tm(e.a,t+1),tm(e.b,t+1),e}}var nm={m:[1,0,0,0,1,0,0,0,1],t:[0,0,0]},rm=({m:e,t},[n,r,i])=>[e[0]*n+e[1]*r+e[2]*i+t[0],e[3]*n+e[4]*r+e[5]*i+t[1],e[6]*n+e[7]*r+e[8]*i+t[2]],im=(e,t)=>Array.from({length:9},(n,r)=>{let i=Math.floor(r/3),a=r%3;return e[3*i]*t[a]+e[3*i+1]*t[3+a]+e[3*i+2]*t[6+a]}),am=(e,t)=>({m:im(e.m,t.m),t:rm({m:e.m,t:e.t},t.t)});function om({m:e,t}){let[n,r,i,a,o,s,c,l,u]=e,d=o*u-s*l,f=-(a*u-s*c),p=a*l-o*c,m=n*d+r*f+i*p,h=[d,-(r*u-i*l),r*s-i*o,f,n*u-i*c,-(n*s-i*a),p,-(n*l-r*c),n*o-r*a].map(e=>e/m);return{m:h,t:rm({m:h,t:[0,0,0]},t).map(e=>-e)}}function sm(e,t){let n=Math.hypot(...e),[r,i,a]=e.map(e=>e/n),o=t*Math.PI/180,s=Math.cos(o),c=Math.sin(o),l=1-s;return[s+r*r*l,r*i*l-a*c,r*a*l+i*c,i*r*l+a*c,s+i*i*l,i*a*l-r*c,a*r*l-i*c,a*i*l+r*c,s+a*a*l]}var cm=e=>[0,1,2].map(t=>+(t===e)),lm=(e,t)=>({m:e,t:t.map((n,r)=>n-(e[3*r]*t[0]+e[3*r+1]*t[1]+e[3*r+2]*t[2]))});function um(e){switch(e.kind){case`move`:return{map:{m:nm.m,t:e.by.map(e=>-e)},factor:1};case`rotate`:return{map:lm(sm(e.axis,-e.angle),e.center),factor:1};case`scale`:return{map:lm([1/e.factors[0],0,0,0,1/e.factors[1],0,0,0,1/e.factors[2]],e.center),factor:Math.min(...e.factors)};case`mirror`:{let t=[1,0,0,0,1,0,0,0,1];t[4*e.axis]=-1;let n=[0,0,0];return n[e.axis]=2*e.at,{map:{m:t,t:n},factor:1}}}throw Error(`Not a transform: ${e.kind}.`)}function dm(e){if(e.kind===`array`)return e.offsets.map(e=>({m:nm.m,t:e.map(e=>-e)}));let t=Math.abs(e.angle)>=360?e.angle/e.count:e.angle/Math.max(1,e.count-1);return Array.from({length:e.count},(n,r)=>lm(sm(cm(e.axis),-r*t),e.center))}function fm(e){let[t,n,r]=e.center;if(e.kind===`twist`){let t=e.axis,n=(t+1)%3,r=(t+2)%3,i=e.rate*Math.PI/180;return a=>{let o=-i*(a[t]-e.center[t]),s=Math.cos(o),c=Math.sin(o),l=a[n]-e.center[n],u=a[r]-e.center[r],d=[...a];return d[n]=e.center[n]+s*l-c*u,d[r]=e.center[r]+c*l+s*u,d}}let i=e.radius;return e.kind===`remap_cylindrical`?([e,a,o])=>[i*Math.atan2(a-n,e-t),o-r,Math.hypot(e-t,a-n)-i]:([e,a,o])=>{let s=e-t,c=a-n,l=o-r,u=Math.hypot(s,c,l);return[i*Math.atan2(c,s),i*Math.asin(u>0?Math.max(-1,Math.min(1,l/u)):0),u-i]}}var pm=({min:e,max:t})=>[0,1,2,3,4,5,6,7].map(n=>[n&1?t[0]:e[0],n&2?t[1]:e[1],n&4?t[2]:e[2]]),mm=e=>e.min.every(Number.isFinite)&&e.max.every(Number.isFinite);function hm(e,t){if(!mm(e))return Yp();let n=pm(e).map(e=>rm(t,e));return{min:[0,1,2].map(e=>Math.min(...n.map(t=>t[e]))),max:[0,1,2].map(e=>Math.max(...n.map(t=>t[e])))}}var gm=(e,t)=>({min:e.min.map((e,n)=>Math.min(e,t.min[n])),max:e.max.map((e,n)=>Math.max(e,t.max[n]))}),_m=(e,t)=>({min:e.min.map(e=>e-t),max:e.max.map(e=>e+t)});function vm(e){if(!e||typeof e!=`object`)return 1;let t=Math.max(1,...[e.body,e.a,e.b,...e.args??[]].filter(Boolean).map(vm));if(e.kind===`scale`)return t*Math.max(...e.factors)/Math.min(...e.factors);if(e.kind===`remap_cylindrical`||e.kind===`remap_spherical`){let n=ym(e.body);return t*(mm(n)?Math.max(1,(e.radius+Math.max(0,n.max[2]))/e.radius):1)}return t}function ym(e){switch(e.kind){case`mesh`:{let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r=0;r<e.positions.length;r++)t[r%3]=Math.min(t[r%3],e.positions[r]),n[r%3]=Math.max(n[r%3],e.positions[r]);return{min:t,max:n}}case`box`:case`rounded_box`:return{min:e.center.map((t,n)=>t-e.size[n]/2),max:e.center.map((t,n)=>t+e.size[n]/2)};case`sphere`:return{min:e.center.map(t=>t-e.radius),max:e.center.map(t=>t+e.radius)};case`cylinder`:case`cone`:{let[t,n,r]=e.center,i=e.kind===`cone`?Math.max(e.radius_bottom,e.radius_top):e.radius,a=e.height/2;return{min:[t-i,n-i,r-a],max:[t+i,n+i,r+a]}}case`capsule`:return _m({min:e.start.map((t,n)=>Math.min(t,e.end[n])),max:e.start.map((t,n)=>Math.max(t,e.end[n]))},e.radius);case`torus`:{let[t,n,r]=e.center,i=e.major+e.minor;return{min:[t-i,n-i,r-e.minor],max:[t+i,n+i,r+e.minor]}}case`offset`:return _m(ym(e.body),Math.max(0,e.distance)*vm(e.body));case`shell`:{let t=e.side??`inside`;return _m(ym(e.body),(t===`outside`?e.thickness:t===`both`?e.thickness/2:0)*vm(e.body))}case`move`:case`rotate`:case`scale`:case`mirror`:return hm(ym(e.body),om(um(e).map));case`array`:case`polar_array`:{let t=ym(e.body);return dm(e).map(e=>hm(t,om(e))).reduce(gm)}case`twist`:{let t=ym(e.body);if(!mm(t))return Yp();let n=e.axis,r=[0,1,2].filter(e=>e!==n),i=Math.max(...pm(t).map(t=>Math.hypot(...r.map(n=>t[n]-e.center[n])))),a=e.center.map(e=>e-i),o=e.center.map(e=>e+i);return a[n]=t.min[n],o[n]=t.max[n],{min:a,max:o}}case`remap_cylindrical`:{let t=ym(e.body);if(!mm(t))return Yp();let n=Math.max(0,e.radius+t.max[2]),[r,i,a]=e.center;return{min:[r-n,i-n,a+t.min[1]],max:[r+n,i+n,a+t.max[1]]}}case`remap_spherical`:{let t=ym(e.body);return mm(t)?_m({min:[...e.center],max:[...e.center]},Math.max(0,e.radius+t.max[2])):Yp()}case`union`:case`subtract`:case`intersect`:{let t=ym(e.a),n=ym(e.b),r=e.blend??0;return e.kind===`subtract`?t:e.kind===`intersect`?{min:t.min.map((e,t)=>Math.max(e,n.min[t])),max:t.max.map((e,t)=>Math.min(e,n.max[t]))}:_m(gm(t,n),r/2*Math.max(vm(e.a),vm(e.b)))}default:return Yp()}}function bm(e){switch(e.kind){case`offset`:return Math.abs(e.distance)*vm(e.body)+bm(e.body);case`shell`:return e.thickness*vm(e.body)+bm(e.body);case`math`:return Math.max(0,...e.args.map(bm));default:return Bp.includes(e.kind)?(e.blend??0)*Math.max(vm(e.a),vm(e.b))+Math.max(bm(e.a),bm(e.b)):e.body?bm(e.body):0}}function xm(e){switch(e.kind){case`mesh`:return 1;case`array`:case`polar_array`:return dm(e).length*xm(e.body);case`math`:return e.args.reduce((e,t)=>e+xm(t),0);default:return Bp.includes(e.kind)?xm(e.a)+xm(e.b):e.body?xm(e.body):0}}function Sm(e,t,n,r,i){let a=[Math.abs(e-r[0])-i[0]/2,Math.abs(t-r[1])-i[1]/2,Math.abs(n-r[2])-i[2]/2];return Math.hypot(Math.max(a[0],0),Math.max(a[1],0),Math.max(a[2],0))+Math.min(Math.max(a[0],a[1],a[2]),0)}function Cm(e,t,n,{center:r,radius:i,height:a}){let o=[Math.hypot(e-r[0],t-r[1])-i,Math.abs(n-r[2])-a/2];return Math.min(Math.max(o[0],o[1]),0)+Math.hypot(Math.max(o[0],0),Math.max(o[1],0))}function wm(e,t,n,{center:r,radius_bottom:i,radius_top:a,height:o}){let s=Math.hypot(e-r[0],t-r[1]),c=n-r[2],l=o/2,u=a-i,d=2*l,f=s-Math.min(s,c<0?i:a),p=Math.abs(c)-l,m=Math.max(0,Math.min(1,((a-s)*u+(l-c)*d)/(u*u+d*d))),h=s-a+u*m,g=c-l+d*m;return(h<0&&p<0?-1:1)*Math.sqrt(Math.min(f*f+p*p,h*h+g*g))}function Tm(e,t,n,{start:r,end:i,radius:a}){let o=[e-r[0],t-r[1],n-r[2]],s=i.map((e,t)=>e-r[t]),c=s[0]*s[0]+s[1]*s[1]+s[2]*s[2],l=c>0?Math.max(0,Math.min(1,(o[0]*s[0]+o[1]*s[1]+o[2]*s[2])/c)):0;return Math.hypot(o[0]-s[0]*l,o[1]-s[1]*l,o[2]-s[2]*l)-a}function Em(e,t,n){if(!(n>0))return Math.min(e,t);let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n/4}var Dm=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Om(e,t,n,r){let i=ym({kind:`mesh`,positions:e}),a=n+2*t,o=i.min.map(e=>e-a),s=t,c=i.max.map((e,t)=>Math.ceil((e+a-o[t])/s)+1);for(;c[0]*c[1]*c[2]>16e6;)s*=1.2,c=i.max.map((e,t)=>Math.ceil((e+a-o[t])/s)+1);s>t&&r?.push(`A part was measured on a ${Jp(s)} mm grid instead of ${Jp(t)} mm, to stay within 16 million points: features thinner than that may be lost.`);let l=Mp(e,{step:s,origin:o,dims:c,points:c[0]*c[1]*c[2]},n+2*s,()=>{},i.min[0]),[u,d,f]=c,p=u*d,m=n+2*s;return(e,t,n)=>{let r=(e-o[0])/s,i=(t-o[1])/s,a=(n-o[2])/s;if(!(r>=0&&i>=0&&a>=0&&r<u-1&&i<d-1&&a<f-1))return m+Sm(e,t,n,o.map((e,t)=>e+(c[t]-1)*s/2),c.map(e=>(e-1)*s));let h=Math.floor(r),g=Math.floor(i),_=Math.floor(a),v=r-h,y=i-g,b=a-_,x=h+u*(g+d*_),S=(e,t,n)=>e+(t-e)*n;return S(S(S(l[x],l[x+1],v),S(l[x+u],l[x+u+1],v),y),S(S(l[x+p],l[x+p+1],v),S(l[x+p+u],l[x+p+u+1],v),y),b)}}function km(e,t){let n=(e,n)=>km(e,{...t,...n});switch(e.kind){case`mesh`:{if(t.plan&&t.map){let n=om(t.map),r=e.positions,i=new Float32Array(r.length);for(let e=0;e<r.length;e+=3)i.set(rm(n,[r[e],r[e+1],r[e+2]]),e);let a=Mp(i,t.plan,t.band,t.progress.pass(),ym({kind:`mesh`,positions:i}).min[0]),o=t.factor;return(e,t,n,r)=>a[r]/o}t.progress.pass()(1);let n=t.band/t.factor;if(t.full){let t=ym(e);n=Math.max(n,Math.hypot(...t.max.map((e,n)=>e-t.min[n]))/2)}let r=Om(e.positions,t.step/t.factor,n,t.notes);return(e,t,n)=>r(e,t,n)}case`box`:{let{center:t,size:n}=e;return(e,r,i)=>Sm(e,r,i,t,n)}case`rounded_box`:{let{center:t,radius:n}=e,r=e.size.map(e=>e-2*n);return(e,i,a)=>Sm(e,i,a,t,r)-n}case`sphere`:{let[t,n,r]=e.center,i=e.radius;return(e,a,o)=>Math.hypot(e-t,a-n,o-r)-i}case`cylinder`:return(t,n,r)=>Cm(t,n,r,e);case`cone`:return(t,n,r)=>wm(t,n,r,e);case`capsule`:return(t,n,r)=>Tm(t,n,r,e);case`torus`:{let[t,n,r]=e.center,{major:i,minor:a}=e;return(e,o,s)=>Math.hypot(Math.hypot(e-t,o-n)-i,s-r)-a}case`offset`:{let t=n(e.body),r=e.distance;return(e,n,i,a)=>t(e,n,i,a)-r}case`shell`:{let t=n(e.body),r=e.thickness,i=e.side??`inside`;return i===`both`?(e,n,i,a)=>Math.abs(t(e,n,i,a))-r/2:i===`outside`?(e,n,i,a)=>{let o=t(e,n,i,a);return Math.max(-o,o-r)}:(e,n,i,a)=>{let o=t(e,n,i,a);return Math.max(o,-o-r)}}case`move`:case`rotate`:case`scale`:case`mirror`:{let{map:r,factor:i}=um(e),a=n(e.body,{map:t.map&&am(r,t.map),factor:t.factor*i}),{m:o,t:s}=r;return(e,t,n,r)=>i*a(o[0]*e+o[1]*t+o[2]*n+s[0],o[3]*e+o[4]*t+o[5]*n+s[1],o[6]*e+o[7]*t+o[8]*n+s[2],r)}case`array`:case`polar_array`:{let r=dm(e).map(r=>{let i=n(e.body,{map:t.map&&am(r,t.map)}),{m:a,t:o}=r;return(e,t,n,r)=>i(a[0]*e+a[1]*t+a[2]*n+o[0],a[3]*e+a[4]*t+a[5]*n+o[1],a[6]*e+a[7]*t+a[8]*n+o[2],r)});return(e,t,n,i)=>{let a=1/0;for(let o of r)a=Math.min(a,o(e,t,n,i));return a}}case`twist`:case`remap_cylindrical`:case`remap_spherical`:{let t=n(e.body,{map:null}),r=fm(e);return(e,n,i)=>{let a=r([e,n,i]);return t(a[0],a[1],a[2])}}case`union`:case`subtract`:case`intersect`:{let t=n(e.a),r=n(e.b),i=e.blend??0;return e.kind===`union`?(e,n,a,o)=>Em(t(e,n,a,o),r(e,n,a,o),i):e.kind===`intersect`?(e,n,a,o)=>-Em(-t(e,n,a,o),-r(e,n,a,o),i):(e,n,a,o)=>-Em(-t(e,n,a,o),r(e,n,a,o),i)}case`constant`:{let t=e.value;return()=>t}case`coordinate`:{let t=e.axis;return t===0?e=>e:t===1?(e,t)=>t:(e,t,n)=>n}case`tpms`:{let{sample:t,floor:n}=xe[e.type],r=e.cell.map(e=>2*Math.PI/e),i=n*Math.min(...r);return(e,n,a)=>{let o=r[0]*e,s=r[1]*n,c=r[2]*a,[l,u,d,f]=t(Math.sin(o),Math.sin(s),Math.sin(c),Math.cos(o),Math.cos(s),Math.cos(c));return l/Math.max(i,Math.hypot(u*r[0],d*r[1],f*r[2]))}}case`noise`:{let t=Rp(e.seed),n=e.scale;return(e,r,i)=>t(e/n,r/n,i/n)}case`cellular_noise`:{let t=zp(e.seed),n=e.scale;return(e,r,i)=>n*t(e/n,r/n,i/n)}case`math`:{let[t,r,i,a,o]=e.args.map(e=>n(e));switch(e.op){case`add`:return(e,n,i,a)=>t(e,n,i,a)+r(e,n,i,a);case`sub`:return(e,n,i,a)=>t(e,n,i,a)-r(e,n,i,a);case`mul`:return(e,n,i,a)=>t(e,n,i,a)*r(e,n,i,a);case`div`:return(e,n,i,a)=>{let o=r(e,n,i,a);return o===0?NaN:t(e,n,i,a)/o};case`pow`:return(e,n,i,a)=>{let o=t(e,n,i,a)**r(e,n,i,a);return Number.isFinite(o)?o:NaN};case`min`:return(e,n,i,a)=>Math.min(t(e,n,i,a),r(e,n,i,a));case`max`:return(e,n,i,a)=>Math.max(t(e,n,i,a),r(e,n,i,a));case`neg`:return(e,n,r,i)=>-t(e,n,r,i);case`abs`:return(e,n,r,i)=>Math.abs(t(e,n,r,i));case`sqrt`:return(e,n,r,i)=>Math.sqrt(t(e,n,r,i));case`sin`:return(e,n,r,i)=>Math.sin(t(e,n,r,i));case`cos`:return(e,n,r,i)=>Math.cos(t(e,n,r,i));case`clamp`:return(e,n,a,o)=>Math.max(r(e,n,a,o),Math.min(i(e,n,a,o),t(e,n,a,o)));case`mix`:return(e,n,a,o)=>{let s=i(e,n,a,o);return t(e,n,a,o)*(1-s)+r(e,n,a,o)*s};case`smooth_step`:return(e,n,a,o)=>{let s=r(e,n,a,o),c=i(e,n,a,o);return Dm(c===s?0:(t(e,n,a,o)-s)/(c-s))};case`ramp`:return(e,n,s,c)=>{let l=r(e,n,s,c),u=i(e,n,s,c),d=a(e,n,s,c),f=o(e,n,s,c),p=u===l?0:Math.max(0,Math.min(1,(t(e,n,s,c)-l)/(u-l)));return d+(f-d)*p}}}}throw Error(`Unknown body kind: ${e.kind}.`)}function Am(e,t,n){let r=0;return{pass:()=>{let i=r++;return r=>t(n*(i+r)/Math.max(1,e))}}}function jm(e,{step:t=.5,onProgress:n=()=>{}}={}){let r=tm(e);if(xm(r)>qp)throw Error(`A field can use at most ${qp} part copies.`);let i=bm(r)+4*t,a=[],o=km(r,{plan:null,step:t,band:i,full:!0,map:null,factor:1,notes:a,progress:Am(xm(r),n,1)}),s=(e,t,n)=>o(e,t,n,-1);return s.notes=[...a,...Fm(r)],s}var Mm=e=>`The field's value at (${e.map(e=>Jp(e)).join(`, `)}) mm is too large to store (beyond about 3.4e38): a product or quotient overflowed. Scale the values down or clamp them first (for example .clamp()).`,Nm=(e,t)=>Number.isNaN(e)?Pm(t):!Number.isFinite(e)||!Number.isFinite(Math.fround(e))?Mm(t):null,Pm=e=>`The field has no value at (${e.map(e=>Jp(e)).join(`, `)}) mm: a division by zero, the square root of a negative number or a power with no real value. Clamp or offset the values first (for example .clamp() or max()).`;function Fm(e){let t=new Set,n=e=>{if(!e||typeof e!=`object`)return null;if(e.kind===`scale`&&Math.max(...e.factors)>Math.min(...e.factors)*(1+1e-9))return`a non-uniform scale`;if(Up.includes(e.kind))return`a ${e.kind.replace(`_`,` `)}`;for(let t of[e.body,e.a,e.b,...e.args??[]]){let e=n(t);if(e)return e}return null};return(function e(r){if(!r||typeof r!=`object`)return;let i=r.kind===`offset`?`an offset of ${r.distance} mm`:r.kind===`shell`?`a ${r.thickness} mm shell`:Bp.includes(r.kind)&&r.blend>0?`a ${r.blend} mm blend`:null;if(i){let e=r.kind===`offset`||r.kind===`shell`?n(r.body):n(r.a)??n(r.b);e&&t.add(`${i[0].toUpperCase()}${i.slice(1)} is applied after ${e}, which does not keep distances: its size there is approximate. Apply it before the ${e.replace(/^an? /,``)} for an exact size.`)}for(let t of[r.body,r.a,r.b,...r.args??[]])e(t)})(e),[...t]}var Im=[`X`,`Y`,`Z`],Lm={add:`+`,sub:`-`,mul:`*`,div:`/`,pow:`**`};function Rm(e){let t=e=>Number(e.toFixed(4)).toString();switch(e.kind){case`mesh`:return`part (${(e.positions.length/9).toLocaleString(`en-US`)} triangles)`;case`box`:return`box ${e.size.join(` × `)} mm`;case`rounded_box`:return`rounded box ${e.size.join(` × `)} mm, r ${e.radius} mm`;case`sphere`:return`sphere r ${e.radius} mm`;case`cylinder`:return`cylinder r ${e.radius} × ${e.height} mm`;case`cone`:return`cone r ${e.radius_bottom} to ${e.radius_top} × ${e.height} mm`;case`capsule`:return`capsule r ${e.radius} mm`;case`torus`:return`torus R ${e.major} r ${e.minor} mm`;case`offset`:return`offset ${e.distance} mm of ${Rm(e.body)}`;case`shell`:return`${e.thickness} mm shell (${e.side??`inside`}) of ${Rm(e.body)}`;case`move`:return Rm(e.body);case`rotate`:return`${Rm(e.body)} rotated ${t(e.angle)}°`;case`scale`:return`${Rm(e.body)} scaled ${e.factors.every(t=>t===e.factors[0])?t(e.factors[0]):e.factors.map(t).join(` × `)}`;case`mirror`:return`${Rm(e.body)} mirrored in ${Im[e.axis]}`;case`array`:return`array of ${e.offsets.length} × ${Rm(e.body)}`;case`polar_array`:return`polar array of ${e.count} × ${Rm(e.body)}`;case`twist`:return`${Rm(e.body)} twisted ${t(e.rate)}°/mm about ${Im[e.axis]}`;case`remap_cylindrical`:return`${Rm(e.body)} wrapped around a cylinder r ${t(e.radius)} mm`;case`remap_spherical`:return`${Rm(e.body)} wrapped onto a sphere r ${t(e.radius)} mm`;case`constant`:return t(e.value);case`coordinate`:return`xyz`[e.axis];case`tpms`:return`${e.type}(${e.cell.every(t=>t===e.cell[0])?t(e.cell[0]):e.cell.map(t).join(`, `)})`;case`noise`:case`cellular_noise`:return`${e.kind}(${t(e.scale)})`;case`math`:{let t=e.args.map(e=>e.kind===`math`&&Lm[e.op]?`(${Rm(e)})`:Rm(e));return Lm[e.op]?`${t[0]} ${Lm[e.op]} ${t[1]}`:e.op===`neg`?`-${t[0]}`:`${e.op}(${t.join(`, `)})`}default:return em(e.kind)&&!Bp.includes(e.kind)?e.kind:`${e.kind} of ${Rm(e.a)} and ${Rm(e.b)}${e.blend?`, blend ${e.blend} mm`:``}`}}var zm=[...L,`honeycomb`],Bm=Object.keys(Ht),Vm=[`surface-edge`,`surface-dual`],Hm=[...zm,...Bm,...Vm],Um={"schwarz-p":`primitive`,schwarz:`primitive`,"i-wp":`iwp`,"schoen-iwp":`iwp`,"body-centered-cubic":`bcc`,"octet-truss":`octet`,"face-centered-cubic":`fcc`,"truncated-octahedron":`kelvin`},Wm=[`draft`,`balanced`,`fine`],Gm=[`standard`,`manifold-dual-contouring`,`webgpu`,`webgpu-tolerance`],Km=[`all`,`exterior`,`separate`,`faces`],qm=[`fill`,`preserve`,`exclude`,`reinforce`,`thickness`,`lattice`],Jm=[`customCell`,`faceCell`,`solidCell`,`csvThickness`],V=(e,t=`ValueError`)=>{throw new z(t,e)},H=e=>e!=null;function Ym(e){if(e!==void 0){if(Array.isArray(e))return e.map(Ym);if(e instanceof Nf)return[...e];if(e instanceof Mf){let t={};for(let[n,r]of e.entries())typeof n!=`string`&&V(`setting names must be strings`,`TypeError`),t[n]=Ym(r);return t}return(e instanceof zf||e instanceof Rf)&&V(`a ${Hf(e)} can't be used as a setting value`,`TypeError`),e}}function Xm(e){return Array.isArray(e)||ArrayBuffer.isView(e)?Array.from(e,Xm):e&&typeof e==`object`?new Mf(Object.entries(e).map(([e,t])=>[e,Xm(t)])):e??null}function U(e,t,{min:n,above:r,max:i,whole:a=!1}={}){return typeof e!=`boolean`&&typeof e==`number`&&Number.isFinite(e)||V(`${t} must be a number, not ${e===void 0?`nothing`:Kf(e)}`,`TypeError`),a&&!Number.isInteger(e)&&V(`${t} must be a whole number`),r!==void 0&&!(e>r)&&V(`${t} must be more than ${r}`),n!==void 0&&e<n&&V(`${t} must be at least ${n}`),i!==void 0&&e>i&&V(`${t} must be at most ${i}`),e}function Zm(e,t){let n=Array.isArray(e)?e:null;return n&&n.length===3||V(`${t} must be a point like (x, y, z)`,`TypeError`),n.map((e,n)=>U(e,`${t}[${n}]`))}function Qm(e,t,n){let r=Array.isArray(e)?e:null;return r&&r.length===2||V(`${t} must be a pair like (start, end)`,`TypeError`),r.map((e,r)=>U(e,`${t}[${r}]`,n))}function $m(e,t,n){let r=typeof e==`string`?e.toLowerCase().replaceAll(`_`,`-`).replaceAll(` `,`-`):e;return n.includes(r)||V(`${t} must be one of ${n.map(e=>Kf(e)).join(`, `)}, not ${Kf(e)}`),r}function eh(e,t){return e===void 0||(typeof e!=`boolean`&&V(`${t} must be True or False`,`TypeError`),e)}var th=e=>{typeof e!=`string`&&V(`the lattice type must be a name like "gyroid", not ${Kf(e)}`,`TypeError`);let t=e.toLowerCase().replaceAll(`_`,`-`).replaceAll(` `,`-`),n=Um[t]??t;return Zt.includes(n)&&V(`use ${n.replaceAll(`-`,`_`)}(...) for the ${e} lattice`),!Hm.includes(n)&&![`custom`,`custom-face`,`custom-solid`].includes(n)&&V(`unknown lattice type ${Kf(e)}. Types: ${Hm.map(e=>e.replaceAll(`-`,`_`)).join(`, `)}`),n},nh=e=>structuredClone(e),rh=e=>e.replace(/[A-Z]/g,e=>`_`+e.toLowerCase());function ih(e,t){typeof t!=`string`&&V(`a file name must be a string like "stress.csv", not ${Kf(t)}`,`TypeError`);let n=e.readFile?.(t);return n||V(`no file named ${Kf(t)} is added to this script. Add it with Files → Add file`,`FileNotFoundError`),n}function ah(e,t){let n=ih(e,t);return n.text===void 0&&V(`${t} is not a text file`),n.text}function oh(e,t){try{return t()}catch(t){if(t instanceof z)throw t;V(`${e}: ${t.message}`)}}var sh=e=>/\.json$/i.test(e),ch=(e,t)=>oh(t,()=>JSON.parse(ah(e,t))),lh=(e,t)=>{let n=t.partCenter?.();return n?{...e,sourceCenter:[...n]}:e},uh=class extends zf{static pyTypeName=`thickness field`;constructor(e){super(),this.layer=e}pyRepr(){return`<${this.layer.source} field ${this.layer.thickness.join(` → `)} mm>`}};function dh(e,t,{range:r,thickness:i,curve:a,combine:o}){let s={source:e,...t},c=Qm(Ym(r),`range`);return c[0]===c[1]&&V(`range needs two different values`),[`surface`,`point`,`line`].includes(e)&&c.some(e=>e<0)&&V(`distances in range cannot be negative`),s.range=c,s.thickness=Qm(Ym(i),`thickness`,{above:0}),s.curve=$m(a??`linear`,`curve`,pt),H(o)&&(s.combine=$m(o,`combine`,n)),new uh(s)}var fh=class extends zf{static pyTypeName=`faces`;constructor(e,t,n){super(),Object.assign(this,{name:e,ids:t,ranges:n})}pyRepr(){return`<faces "${this.name}": ${this.ids.length} face${this.ids.length===1?``:`s`}>`}},ph=class extends zf{static pyTypeName=`shape`;constructor(e){super(),this.region=e}pyRepr(){return`<${this.region.shape} at ${this.region.center.join(`, `)}>`}pyBinary(e,t,n){return Ch(e,this,t,n)}get tree(){return mh(this.region)}};function mh({shape:e,center:t,size:n}){return e===`box`?{kind:`box`,center:[...t],size:[...n]}:e===`sphere`?{kind:`sphere`,center:[...t],radius:n[0]/2}:{kind:`cylinder`,center:[...t],radius:n[0]/2,height:n[1]}}var hh={union:[`other`,`blend=`],subtract:[`other`,`blend=`],intersect:[`other`,`blend=`],offset:[`distance`],move:[`x`,`y=`,`z=`],shell:[`thickness`,`side=`],thicken:[`thickness`],rotate:[`angle`,`axis=`,`center=`],scale:[`factor`,`center=`],mirror:[`axis`,`at=`],array:[`count`,`spacing`],polar_array:[`count`,`axis=`,`center=`,`angle=`],twist:[`degrees_per_mm`,`axis=`,`center=`],remap_cylindrical:[`radius`,`center=`],remap_spherical:[`radius`,`center=`],distance:[]},gh=[`x`,`y`,`z`],_h=(e,t)=>{let n=typeof e==`string`?e.toLowerCase():e;return gh.includes(n)||V(`${t} must be "x", "y" or "z", not ${Kf(e)}`),gh.indexOf(n)},vh=(e,t,n)=>{let r=Ym(e);return typeof r==`number`?[0,1,2].map(()=>U(r,t,n)):Zm(r,t).map((e,r)=>U(e,`${t}[${r}]`,n))},yh=e=>{let{min:t,max:n}=ym(e);return[...t,...n].every(Number.isFinite)?t.map((e,t)=>(e+n[t])/2):[0,0,0]},bh=class e extends zf{static pyTypeName=`body`;static pyParams=hh;constructor(e){super(),this.tree=e}pyRepr(){return`<body: ${Rm(this.tree)}>`}pyBinary(e,t,n){return Ch(e,this,t,n)}combine(t,n,r){let i=H(r)?U(r,`blend`,{min:0}):0;return new e({kind:t,a:this.tree,b:xh(n,t),blend:i})}wrap(t){return new e({...t,body:this.tree})}center(e,t=`center`){return H(e)?Zm(Ym(e),t):yh(this.tree)}py_union({other:e,blend:t}){return this.combine(`union`,e,t)}py_subtract({other:e,blend:t}){return this.combine(`subtract`,e,t)}py_intersect({other:e,blend:t}){return this.combine(`intersect`,e,t)}py_offset({distance:e}){return this.wrap({kind:`offset`,distance:U(e,`distance`)})}py_move({x:e,y:t,z:n}){let r=Bf(e)||Array.isArray(e)?Zm(Ym(e),`move`):[U(e,`x`),H(t)?U(t,`y`):0,H(n)?U(n,`z`):0];return this.wrap({kind:`move`,by:r})}py_shell({thickness:e,side:t}){return this.wrap({kind:`shell`,thickness:U(e,`thickness`,{above:0}),side:$m(t??`inside`,`side`,[`inside`,`outside`,`both`])})}py_thicken({thickness:e}){return this.wrap({kind:`shell`,thickness:U(e,`thickness`,{above:0}),side:`both`})}py_rotate({angle:e,axis:t,center:n}){let r=H(t)?typeof t==`string`?[0,1,2].map(e=>+(e===_h(t,`axis`))):Zm(Ym(t),`axis`):[0,0,1];return Math.hypot(...r)>0||V(`the rotation axis cannot be (0, 0, 0)`),this.wrap({kind:`rotate`,angle:U(e,`angle`),axis:r,center:this.center(n)})}py_scale({factor:e,center:t}){return this.wrap({kind:`scale`,factors:vh(e,`factor`,{above:0}),center:this.center(t)})}py_mirror({axis:e,at:t}){return this.wrap({kind:`mirror`,axis:_h(e,`axis`),at:H(t)?U(t,`at`):0})}py_array({count:e,spacing:t}){let n=Ym(e),r=typeof n==`number`?[n,1,1]:Zm(n,`count`);r.forEach((e,t)=>U(e,`count[${t}]`,{min:1,whole:!0}));let i=Ym(t),a=typeof i==`number`?[i,i,i]:Zm(i,`spacing`),o=r[0]*r[1]*r[2];o>1e4&&V(`an array can have at most 10,000 copies, not ${o.toLocaleString(`en-US`)}`);let s=[];for(let e=0;e<r[2];e++)for(let t=0;t<r[1];t++)for(let n=0;n<r[0];n++)s.push([n*a[0],t*a[1],e*a[2]]);return this.wrap({kind:`array`,offsets:s})}py_polar_array({count:e,axis:t,center:n,angle:r}){let i=U(e,`count`,{min:1,max:1e4,whole:!0});return this.wrap({kind:`polar_array`,count:i,axis:_h(t??`z`,`axis`),center:H(n)?Zm(Ym(n),`center`):[0,0,0],angle:H(r)?U(r,`angle`,{above:0,max:360}):360})}py_twist({degrees_per_mm:e,axis:t,center:n}){return this.wrap({kind:`twist`,rate:U(e,`degrees_per_mm`),axis:_h(t??`z`,`axis`),center:this.center(n)})}py_remap_cylindrical({radius:e,center:t}){return this.wrap({kind:`remap_cylindrical`,radius:U(e,`radius`,{above:0}),center:H(t)?Zm(Ym(t),`center`):[0,0,0]})}py_remap_spherical({radius:e,center:t}){return this.wrap({kind:`remap_spherical`,radius:U(e,`radius`,{above:0}),center:H(t)?Zm(Ym(t),`center`):[0,0,0]})}py_distance(){return new kh(this.tree)}};function xh(e,t=`body`){if(e instanceof bh||e instanceof ph)return e.tree;e instanceof kh&&V(`${t} needs a body, not a field. solid(field) makes a body from a field`,`TypeError`),V(`${t} needs a body or a shape (box, sphere, cylinder), not ${Hf(e)}`,`TypeError`)}var Sh=e=>e instanceof bh||e instanceof ph;function Ch(e,t,n,r){let i={"+":`union`,"-":`subtract`,"&":`intersect`}[e];if(!i||!Sh(n))return;let[a,o]=r?[n,t]:[t,n];return new bh({kind:i,a:xh(a),b:xh(o),blend:0})}for(let e of Object.keys(hh))ph.prototype[`py_${e}`]=bh.prototype[`py_${e}`];Object.assign(ph.prototype,{combine:bh.prototype.combine,wrap:bh.prototype.wrap,center:bh.prototype.center}),ph.pyParams=hh;var wh={abs:[],sqrt:[],sin:[],cos:[],clamp:[`low`,`high`],min:[`other`],max:[`other`],solid:[],at:[`x`,`y=`,`z=`]},Th=e=>e instanceof kh?e.tree:Sh(e)?xh(e):typeof e==`number`&&Number.isFinite(e)?{kind:`constant`,value:e}:null,Eh=(e,t)=>Th(e)??V(`${t} must be a number or a field, not ${Hf(e)}`,`TypeError`),Dh=(e,...t)=>new kh({kind:`math`,op:e,args:t}),Oh=null,kh=class e extends zf{static pyTypeName=`field`;static pyParams=wh;constructor(e){super(),this.tree=e}pyRepr(){return`<field: ${Rm(this.tree)}>`}pyBinary(t,n,r){let i={"+":`add`,"-":`sub`,"*":`mul`,"/":`div`,"**":`pow`}[t],a=n instanceof e||typeof n==`number`?Th(n):Sh(n)?xh(n):null;if(i&&a)return r?Dh(i,a,this.tree):Dh(i,this.tree,a)}pyUnary(e){return e===`-`?Dh(`neg`,this.tree):e===`+`?this:void 0}py_abs(){return Dh(`abs`,this.tree)}py_sqrt(){return Dh(`sqrt`,this.tree)}py_sin(){return Dh(`sin`,this.tree)}py_cos(){return Dh(`cos`,this.tree)}py_clamp({low:e,high:t}){return Dh(`clamp`,this.tree,Eh(e,`low`),Eh(t,`high`))}py_min({other:e}){return Dh(`min`,this.tree,Eh(e,`other`))}py_max({other:e}){return Dh(`max`,this.tree,Eh(e,`other`))}py_solid(){return new bh(this.tree)}py_at({x:e,y:t,z:n}){let r=Bf(e)||Array.isArray(e)?Zm(Ym(e),`at`):[U(e,`x`),U(t??0,`y`),U(n??0,`z`)],i,a;try{i=jm(this.tree),a=i(...r)}catch(e){V(e.message)}for(let e of i.notes??[])Oh?.(`at(): ${e}`);let o=Nm(a,r);return o&&V(o),a}};async function Ah(e,t){await t.settlePart?.();let n=t.partInfo?.();n||V(`a field as a thickness needs a part: load one first`);let r=t.partCenter?.()??[0,0,0],i=n.min.map((e,t)=>e+r[t]),a=n.max.map((e,t)=>e+r[t]),o=Math.max(...a.map((e,t)=>e-i[t]))/47||1,s=i.map((e,t)=>{let n=Math.max(2,Math.ceil((a[t]-e)/o)+3);return Array.from({length:n},(t,n)=>Math.round((e-o+n*o)*1e4)/1e4)}),c;try{c=jm(e.tree,{step:Math.max(o/2,.1)})}catch(e){V(e.message)}for(let e of c.notes)t.log?.(e);let l=[],u=1/0,d=-1/0,f=0;for(let e of s[2])for(let t of s[1])for(let n of s[0]){let r=Math.round(c(n,t,e)*1e4)/1e4,i=Nm(r,[n,t,e]);i&&V(i),l.push(r),u=Math.min(u,r),d=Math.max(d,r),f+=r}d>0||V(`the field is never above 0 mm in the part (largest ${d}), so it can't be a thickness`);let p=.001,m=Math.max(u,p),h=Math.max(d,m+p),g={name:`Field ${Rm(e.tree)}`.slice(0,80),count:l.length,axes:s,values:l,valueRange:[u,d],frame:`source`,sourceCenter:[...r],mean:Math.max(p,Math.round(f/l.length*1e4)/1e4)};return le(g),{source:`data`,data:g,range:[m,h],thickness:[m,h],curve:`linear`}}var jh={type:[`name`],spacing:[`x`,`y=`,`z=`],thickness:[`value`],rotate:[`z`],phase:[`x=`,`y=`,`z=`],anchor:[`where`],grade:[`axis`,`cell_end=`,`thickness_end=`],level:[`offset`,`end=`,`axis=`],shell:[`thickness`,`coverage=`,`cavity=`,`faces=`,`blend=`],no_shell:[],fields:[`*layers`,`minimum=`,`maximum=`],thickness_from_analysis:[`minimum`,`maximum`,`strength=`,`volume=`,`mass=`,`density=`],distance_grade:[`outer`,`radius`,`point=`,`end=`,`surface=`,`faces=`,`path=`,`smooth=`,`target=`,`minimum=`,`maximum=`,`ramp=`],region:[`shape`,`mode=`,`thickness=`,`change=`,`band=`,`cell=`],clear_regions:[],joints:[`fillet=`,`scale=`],edge_struts:[`angle=`,`diameter=`],attach:[`band=`,`extra=`],cylindrical:[`center=`,`sectors=`,`bore=`,`axial=`,`straight=`],spherical:[`center=`,`sectors=`,`bore=`,`bands=`,`polar_cutoff=`],remove_loose_pieces:[`on=`],sharp_edges:[`on=`],surface_ties:[`on=`],quality:[`level`],sample_spacing:[`mm`],mesher:[`name`,`tolerance=`,`min_feature=`],short_beams:[`diameter`,`max_length`],csv_thickness:[`file`,`units=`,`frame=`,`outside=`,`blend=`],drain_holes:[`diameter=`,`count=`,`sides=`],keep_imported:[],set:[`**settings`],get:[`name`],settings:[],copy:[]},Mh=class e extends zf{static pyTypeName=`lattice`;static pyParams=jh;constructor(e,t){super(),this.p=e,this.host=t}pyRepr(){let e=this.p;return e.stochastic?`<${e.pattern} lattice, spacing ${e.stochastic.minimumSpacing} mm, beams ${e.stochastic.diameter} mm>`:`<${e.pattern} lattice, cell ${e.cellDimensions?e.cellDimensions.join(` × `):e.cell} mm, thickness ${e.thickness} mm>`}get stochastic(){return!!this.p.stochastic}periodicOnly(e){this.stochastic&&V(`${e} isn't available for ${this.p.pattern} lattices`),Vm.includes(this.p.pattern)&&V(`${e} isn't available for surface mesh lattices`)}py_type({name:e}){let t=th(e);return this.stochastic&&V(`use voronoi(), surface_voronoi() or delaunay() to make a stochastic lattice`),this.p.pattern=t,this}py_spacing({x:e,y:t,z:n}){return this.periodicOnly(`spacing`),this.p.cell=U(e,`x`,{above:0}),H(t)||H(n)?this.p.cellDimensions=[this.p.cell,U(t??e,`y`,{above:0}),U(n??e,`z`,{above:0})]:delete this.p.cellDimensions,this}async py_thickness({value:e}){if(this.stochastic&&V(`set beam diameters with voronoi(diameter=...)`),e instanceof kh){this.periodicOnly(`thickness(field)`);let t=await Ah(e,this.host);return this.p.thickness=t.data.mean,this.p.thicknessFields={minimum:gt,layers:[t]},this.p.radialThickness&&!this.p.radialThickness.target&&delete this.p.radialThickness,this.p.gradient=`none`,this}return this.p.thickness=U(e,`thickness`,{above:0}),this}py_rotate({z:e}){return this.periodicOnly(`rotate()`),this.p.rotationZ=U(e,`z`),this}py_phase({x:e,y:t,z:n}){return this.periodicOnly(`phase()`),this.p.phase=[e??0,t??0,n??0].map((e,t)=>U(e,`xyz`[t])),this}py_anchor({where:e}){return this.periodicOnly(`anchor()`),typeof e==`string`?(this.p.anchor=$m(e,`anchor`,[`min`,`center`]),delete this.p.anchorPoint):(this.p.anchor=`custom`,this.p.anchorPoint=Zm(Ym(e),`anchor`)),this}py_grade({axis:e,cell_end:t,thickness_end:n}){return this.periodicOnly(`grade()`),e===null||e===`none`?(this.p.gradient=`none`,this):(this.p.gradient=$m(e,`axis`,[`x`,`y`,`z`]),delete this.p.thicknessFields,delete this.p.radialThickness,this.p.cellEnd=H(t)?U(t,`cell_end`,{above:0}):this.p.cell,this.p.thicknessEnd=H(n)?U(n,`thickness_end`,{above:0}):this.p.thickness,this)}py_level({offset:e,end:t,axis:n}){return y(this.p.pattern)||V(`level() is for the TPMS sheets (gyroid, diamond, primitive, iwp, neovius)`),U(e,`offset`)?this.p.tpmsOffset=e:delete this.p.tpmsOffset,H(t)||H(n)?(H(t)&&H(n)||V(`level() needs both end and axis to vary the level`),this.p.tpmsOffsetGrade={axis:$m(n,`axis`,[`x`,`y`,`z`]),end:U(t,`end`)}):delete this.p.tpmsOffsetGrade,this}py_shell({thickness:e,coverage:t,cavity:n,faces:r,blend:i}){this.stochastic&&V(`stochastic lattices don't have a shell setting`),this.p.shell=U(e,`thickness`,{min:0});for(let e of[`cavityShell`,`shellFaces`,`shellBlend`])delete this.p[e];if(this.p.shellCoverage=$m(t??(H(r)?`faces`:H(n)?`separate`:`all`),`coverage`,Km),this.p.shellCoverage===`separate`?this.p.cavityShell=U(n??.8,`cavity`,{above:0}):H(n)&&V(`cavity= needs coverage="separate"`),this.p.shellCoverage===`faces`?this.p.shellFaces=Nh(r,this.host):H(r)&&V(`faces= needs coverage="faces"`),H(i)&&U(i,`blend`,{min:0})>0&&(this.p.shellBlend=i),!this.p.shell){this.p.shellCoverage=`all`;for(let e of[`cavityShell`,`shellFaces`,`shellBlend`])delete this.p[e]}return this}py_no_shell(){return this.py_shell({thickness:0})}async py_fields({layers:e,minimum:t,maximum:n}){if(this.periodicOnly(`fields()`),!e.length)return delete this.p.thicknessFields,this;let r=e.length===1&&Array.isArray(e[0])?e[0]:e,i=[];for(let e of r)i.push(e instanceof kh?new uh(await Ah(e,this.host)):e);return this.p.thicknessFields={minimum:H(t)?U(t,`minimum`,{above:0}):gt,...H(n)?{maximum:U(n,`maximum`,{above:0})}:{},layers:i.map((e,t)=>{e instanceof uh||V(`fields() takes fields like surface_field(...) or a field value, not ${Hf(e)}`,`TypeError`);let{combine:n,...r}=nh(e.layer);return t?{...r,combine:n??`max`}:r})},this.p.radialThickness&&!this.p.radialThickness.target&&delete this.p.radialThickness,this.p.gradient=`none`,this}async py_thickness_from_analysis({minimum:e,maximum:t,strength:n,volume:r,mass:i,density:a}){this.periodicOnly(`thickness_from_analysis()`),this.host.gradeFromAnalysis||V(`thickness_from_analysis() needs a part and analyse() first`),H(r)&&H(i)&&V(`give volume= or mass=, not both`),H(i)&&!H(a)&&V(`mass= needs the material density=, in g/cm³`);let o={minimum:U(e,`minimum`,{above:0}),maximum:U(t,`maximum`,{above:0}),strength:H(n)?U(n,`strength`,{min:0,max:2}):.5,mode:H(r)?`volume`:H(i)?`mass`:`range`,...H(r)?{target:U(r,`volume`,{above:0})}:{},...H(i)?{target:U(i,`mass`,{above:0}),materialDensity:U(a,`density`,{above:0})}:{}};o.maximum<o.minimum&&V(`maximum must be at least minimum`);let{thicknessFields:s,...c}=this.toSettings(),l;try{l=await this.host.gradeFromAnalysis(c,o)}catch(e){V(`thickness_from_analysis(): ${e.message}`)}let u={...l.layer,data:lh(l.layer.data,this.host)},d=(this.p.thicknessFields?.layers??[]).filter(e=>!e.data?.analysis).map(({combine:e,...t})=>({...t,combine:e??`max`}));return this.p.thicknessFields={minimum:o.minimum,maximum:o.maximum,layers:[u,...d]},this.p.radialThickness&&!this.p.radialThickness.target&&delete this.p.radialThickness,this.p.gradient=`none`,this}py_distance_grade({outer:e,radius:t,point:n,end:r,surface:i,faces:a,path:o,smooth:s,target:c,minimum:l,maximum:u,ramp:d}){this.periodicOnly(`distance_grade()`),[H(n),i===!0,H(a),H(o)].filter(Boolean).length!==1&&V(`distance_grade() needs one of point=, surface=True, faces= or path=`);let f={};i===!0?f.surface=!0:H(a)?f.faces=Nh(a,this.host):H(o)?(f.smooth=!!s,f.path=Ym(o).map((e,t)=>Zm(e,`path[${t}]`))):(f.center=Zm(Ym(n),`point`),H(r)&&(f.end=Zm(Ym(r),`end`)));let p=$m(c??`lattice`,`target`,[`lattice`,`shell`,`offset`]);return p!==`lattice`&&(f.target=p),f.radius=U(t,`radius`,{above:0}),f.outer=U(e,`outer`),H(l)&&(f.minimum=U(l,`minimum`)),H(u)&&(f.maximum=U(u,`maximum`)),H(d)&&(f.ramp=Ym(d).map((e,t)=>Qm(e,`ramp[${t}]`))),this.p.radialThickness=f,p===`lattice`&&delete this.p.thicknessFields,this.p.gradient=`none`,this}async py_region({shape:e,mode:t,thickness:n,change:r,band:i,cell:a}){this.periodicOnly(`region()`);let o;if(e instanceof bh){this.host.bodyRegion||V(`region() with a body needs the studio`);let t,n=[];try{let r=await this.host.bodyRegion(xh(e));({positions:t,notes:n=[]}=ArrayBuffer.isView(r)||Array.isArray(r)?{positions:r}:r)}catch(e){V(`region(): ${e.message}`)}for(let e of n)this.host.log?.(`region(): ${e}`);o={shape:`mesh`,name:Rm(e.tree),positions:Array.from(t)}}else e instanceof ph?o=nh(e.region):V(`region() takes a shape like box(...), sphere(...) or cylinder(...), or a body`,`TypeError`);let s={...o,mode:$m(t??`exclude`,`mode`,qm)};return s.mode===`reinforce`&&(s.thickness=U(n??2,`thickness`,{above:0})),s.mode===`thickness`&&(s.delta=U(r??.4,`change`),s.band=U(i??1,`band`,{above:0})),s.mode===`lattice`&&(s.shape!==`box`&&V(`cell-size regions must be boxes(...)`),s.cell=U(a??3,`cell`,{above:0}),s.band=U(i??1,`band`,{above:0})),this.p.regions=[...this.p.regions??[],s],this}py_clear_regions(){return this.p.regions=[],this}py_joints({fillet:e,scale:t}){let n={};H(e)&&U(e,`fillet`,{min:0})&&(n.fillet=e),H(t)&&U(t,`scale`,{min:1,max:3})!==1&&(n.nodeScale=t);let r=Object.keys(n).length>0;return this.stochastic?r?this.p.stochastic.joints=n:delete this.p.stochastic.joints:(!Bm.includes(this.p.pattern)&&this.p.pattern!==`custom`&&V(`joints() is for strut lattices`),r?this.p.strutJoints=n:delete this.p.strutJoints),this}py_edge_struts({angle:e,diameter:t}){return this.stochastic&&V(`edge struts aren't available for stochastic lattices`),e===0||t===0?(delete this.p.featureEdges,this):(this.p.featureEdges={angle:U(e??30,`angle`,{above:0,max:179}),diameter:U(t??1.2,`diameter`,{above:0})},this)}py_attach({band:e,extra:t}){return this.periodicOnly(`attach()`),e===0?(delete this.p.attachment,this):(this.p.attachment={band:U(e??2,`band`,{above:0}),extraThickness:U(t??.6,`extra`,{min:0})},this)}conformal(e,{center:t,sectors:n,bore:r,axial:i,straight:a,bands:o,polar_cutoff:s}){if(this.periodicOnly(`${e}()`),delete this.p.cylindrical,delete this.p.spherical,t===null)return this;let c={center:Zm(Ym(t??[0,0,0]),`center`),sectors:U(n??8,`sectors`,{min:3,whole:!0}),bore:U(r??4,`bore`,{above:0})};return e===`cylindrical`?(c.axial=U(i??8,`axial`,{above:0}),a===!0&&(c.straight=!0)):(c.bands=U(o??4,`bands`,{min:2,whole:!0}),c.polarCutoff=U(s??35,`polar_cutoff`,{above:0,max:89.999})),this.p[e]=c,this}py_cylindrical(e){return this.conformal(`cylindrical`,e)}py_spherical(e){return this.conformal(`spherical`,e)}toggle(e,t,n){return eh(t,n)?this.p[e]=!0:delete this.p[e],this}py_remove_loose_pieces({on:e}){return this.toggle(`removeLoosePieces`,e,`on`)}py_surface_ties({on:e}){return this.toggle(`surfaceTies`,e,`on`)}py_sharp_edges({on:e}){return eh(e,`on`)?delete this.p.sharpEdges:this.p.sharpEdges=!1,this}target(){return this.stochastic?this.p.stochastic:this.p}py_quality({level:e}){let t=this.target();return t.quality=$m(e,`quality`,Wm),delete t.sampleSpacing,!this.stochastic&&this.p.mesher===`webgpu-tolerance`&&(this.p.mesher=`standard`),this}py_sample_spacing({mm:e}){let t=this.target();return t.quality=`balanced`,t.sampleSpacing=U(e,`spacing`,{above:0}),this}py_mesher({name:e,tolerance:t,min_feature:n}){return this.stochastic&&V(`stochastic lattices use their own mesher`),this.p.mesher=$m(e,`mesher`,Gm),delete this.p.meshTolerance,delete this.p.meshMinFeature,this.p.mesher===`webgpu-tolerance`?(this.p.quality=`fine`,delete this.p.sampleSpacing,this.p.meshTolerance=U(t??.2,`tolerance`,{above:0}),H(n)&&U(n,`min_feature`,{min:0})>0&&(this.p.meshMinFeature=n)):(H(t)||H(n))&&V(`tolerance= and min_feature= are for the "webgpu-tolerance" mesher`),this}py_short_beams({diameter:e,max_length:t}){return this.stochastic||V(`short_beams() is for voronoi and delaunay lattices`),e===null?(delete this.p.stochastic.diameterOverride,this):(this.p.stochastic.diameterOverride={diameter:U(e,`diameter`,{above:0}),maximumLength:U(t,`max_length`,{above:0})},this)}py_csv_thickness({file:e,units:t,frame:n,outside:r,blend:i}){if(this.periodicOnly(`csv_thickness()`),e===null)return delete this.p.csvThickness,this;let a=e=>e.partCenter?.()??null,o;if(sh(e))o={...ch(this.host,e)},delete o.sourceCenter,o.frame===`source`&&(o.sourceCenter=[...a(this.host)??V(`load the part before reading source-coordinate data`)]);else{let s=$m(n??`center`,`frame`,[`center`,`min`,`source`]),c=$m(r??`clamp`,`outside`,[`clamp`,`base`,`blend`]);c===`blend`&&!H(i)&&V(`outside="blend" needs blend= (mm)`),o=oh(e,()=>w(ah(this.host,e),$m(t??`mm`,`units`,[`mm`,`cm`,`in`]),s,c,a(this.host)??void 0,H(i)?U(i,`blend`,{above:0}):void 0))}return oh(e,()=>te(o)),this.p.csvThickness=o,this}py_drain_holes({diameter:e,count:t,sides:n}){this.periodicOnly(`drain_holes()`),this.p.shell>0||V(`drain_holes() needs a shell: call .shell(...) first`),this.host.drainHoles||V(`drain holes need a part`);let r={diameter:U(e??2.5,`diameter`,{above:0}),perSide:U(t??1,`count`,{min:1,max:12,whole:!0}),sides:{both:[`bottom`,`top`],bottom:[`bottom`],top:[`top`]}[$m(n??`both`,`sides`,[`both`,`bottom`,`top`])]},{regions:i,message:a}=oh(`drain_holes()`,()=>this.host.drainHoles(this.toSettings(),r));return a&&this.host.log(a),this.p.regions=[...this.p.regions??[],...i],this}py_keep_imported(){let e=this.host.getSettings();for(let t of Jm)e[t]!==void 0&&(this.p[t]=e[t]);e.thicknessFields?.layers.some(e=>e.source===`data`)&&(this.p.thicknessFields=e.thicknessFields);let t=(e.regions??[]).filter(e=>e.shape===`mesh`);return t.length&&(this.p.regions=[...(this.p.regions??[]).filter(e=>e.shape!==`mesh`),...t]),this}py_set({settings:e}){for(let[t,n]of e.entries())n===null?delete this.p[t]:this.p[t]=Ym(n);return this}py_get({name:e}){return Xm(this.p[e])}py_settings(){return Xm(this.p)}py_copy(){return new e(nh(this.p),this.host)}toSettings(){let e=nh(this.p);if(e.stochastic)return{pattern:e.pattern,stochastic:e.stochastic};let t=Fd(e.pattern);return t.surface&&(e.cell=8),t.solid&&(e.thickness=1),e.gradient??=`none`,e.gradient===`none`&&(e.cellEnd=e.cell,e.thicknessEnd=e.thickness),t.periodic||(e.rotationZ=0,e.phase=[0,0,0],e.anchor=`min`,delete e.anchorPoint,delete e.cellDimensions),t.regions||(e.regions=[]),e}};function Nh(e,t){if(e instanceof fh)return e.ranges||V(`faces= takes STEP faces; "${e.name}" is a selection on an STL part, which has no CAD faces`),e.ranges;let n=Ym(e);return n===!0||n===void 0?t.chosenFaces():(Array.isArray(n)&&n.every(e=>Array.isArray(e)&&e.length===2&&e.every(Number.isInteger))||V(`faces= takes chosen_faces()`,`TypeError`),n)}function Ph(e,t=8,n=1.2){return{pattern:e,cell:t,thickness:n,anchor:`min`,regions:[],rotationZ:0,phase:[0,0,0],gradient:`none`,cellEnd:t,thicknessEnd:n,shell:0,shellCoverage:`all`,quality:`balanced`,mesher:`standard`}}function Fh(e,t){let n=U(t.spacing??4,`spacing`,{above:0}),r=U(t.diameter??.8,`diameter`,{above:0}),i={seed:U(t.seed??1,`seed`,{min:0,max:0xffffffff,whole:!0}),minimumSpacing:n,maximumSpacing:H(t.end_spacing)?U(t.end_spacing,`end_spacing`,{min:n}):n,minimumLength:U(t.min_length??0,`min_length`,{min:0}),largestComponent:eh(t.largest_only??!1,`largest_only`),connectBoundary:e===`voronoi`&&eh(t.connect_boundary??!1,`connect_boundary`),surfaceSeeds:e===`voronoi`&&eh(t.surface_seeds??!1,`surface_seeds`),diameter:r,endDiameter:H(t.end_diameter)?U(t.end_diameter,`end_diameter`,{above:0}):r,quality:`balanced`};return e===`foam`?i.foam={connections:U(t.connections??4,`connections`,{min:2,max:12,whole:!0}),direction:$m(t.direction??`z`,`direction`,[`x`,`y`,`z`]),influence:U(t.influence??.5,`influence`,{min:0,max:.9})}:e===`branched`?i.branches={direction:$m(t.direction??`z`,`direction`,[`x`,`y`,`z`,`-x`,`-y`,`-z`]),influence:U(t.influence??.5,`influence`,{min:0,max:.9})}:(H(t.connections)||H(t.direction)||H(t.influence))&&V(`connections is for foam(); direction and influence are for foam() and branched()`),e!==`voronoi`&&(t.connect_boundary||t.surface_seeds)&&V(`connect_boundary and surface_seeds are for voronoi()`),{pattern:e,stochastic:i}}var Ih=e=>({triangles:e.triangles??null,volume:e.topology?.volume??null,density:e.relativeDensity??null,seconds:e.seconds??null,engine:e.engine===`native`?`native`:`browser`,closed:e.topology?!e.topology.openEdges&&!e.topology.nonManifoldEdges:null,reused:!!e.reused});function Lh(e,t,n,r){return t.every(e=>typeof e==`number`)?r(...t):new kh({kind:`math`,op:e,args:t.map((t,r)=>Eh(t,n[r]??e))})}function Rh(e){Oh=t=>e.log?.(t);let t=t=>new Mh(t,e),n=e=>e==null?null:(e instanceof Mh||V(`expected a lattice, not ${Hf(e)}`,`TypeError`),e),r=async t=>{let r=n(t);if(!r)return;let{ignored:i=[]}=await e.applySettings(r.toSettings())??{};i.length&&e.log(`Note: ${r.p.pattern} doesn't use ${i.map(rh).join(`, `)}, so ${i.length===1?`it was`:`they were`} left out.`)},i=e=>B(e.replaceAll(`-`,`_`),[`spacing=`,`diameter=`,`end_spacing=`,`end_diameter=`,`seed=`,`min_length=`,`largest_only=`,`connect_boundary=`,`surface_seeds=`,...e===`foam`?[`connections=`,`direction=`,`influence=`]:e===`branched`?[`direction=`,`influence=`]:[]],n=>t(Fh(e,n))),a=(e,t,n)=>B(`${e}_field`,[...t,`range`,`thickness`,`curve=`,`combine=`],t=>dh(e,n(t),t));return{lattice:B(`lattice`,[`type`,`cell=`,`thickness=`],({type:e,cell:n,thickness:r})=>{let i=th(e);return t(Ph(i,H(n)?U(n,`cell`,{above:0}):8,H(r)?U(r,`thickness`,{above:0}):1.2))}),voronoi:i(`voronoi`),surface_voronoi:i(`surface-voronoi`),delaunay:i(`delaunay`),foam:i(`foam`),branched:i(`branched`),current_design:B(`current_design`,[],()=>t(nh(e.getSettings()))),custom_cell:B(`custom_cell`,[`file`,`cell=`,`thickness=`],({file:n,cell:r,thickness:i})=>{let a=sh(n)?ch(e,n):oh(n,()=>Et(ah(e,n))),o={nodes:a?.nodes,beams:a?.beams};return oh(n,()=>Ye(o)),t({...Ph(`custom`,H(r)?U(r,`cell`,{above:0}):8,H(i)?U(i,`thickness`,{above:0}):1.2),customCell:o})}),face_cell:B(`face_cell`,[`file`,`cell=`,`thickness=`],({file:n,cell:r,thickness:i})=>{let a=ch(e,n),o={nodes:a?.nodes,faces:a?.faces};return oh(n,()=>Fe(o)),t({...Ph(`custom-face`,H(r)?U(r,`cell`,{above:0}):8,H(i)?U(i,`thickness`,{above:0}):1.2),faceCell:o})}),solid_cell:B(`solid_cell`,[`file`,`cell=`],({file:n,cell:r})=>{let i=ih(e,n),a=sh(n)?ch(e,n):oh(n,()=>Xs(i.base64===void 0?new TextEncoder().encode(i.text):qs(i.base64)));return(!Array.isArray(a)||!a.length||a.length%9||!a.every(e=>Number.isFinite(e)&&e>=0&&e<=1))&&V(`${n}: use a closed STL with every triangle in the 0–1 cube`),t({...Ph(`custom-solid`,H(r)?U(r,`cell`,{above:0}):8,1),solidCell:a})}),surface_field:a(`surface`,[],()=>({})),point_field:a(`point`,[`point`],({point:e})=>({point:Zm(Ym(e),`point`)})),line_field:a(`line`,[`start`,`end`],({start:e,end:t})=>{let n=Zm(Ym(e),`start`),r=Zm(Ym(t),`end`);return n.every((e,t)=>e===r[t])&&V(`the line needs two different points`),{point:n,end:r}}),axis_field:a(`axis`,[`axis`],({axis:e})=>({axis:$m(e,`axis`,[`x`,`y`,`z`])})),data_field:B(`data_field`,[`file`,`range`,`thickness`,`units=`,`curve=`,`combine=`],t=>{let n;return sh(t.file)?(n={...ch(e,t.file)},delete n.sourceCenter):n=oh(t.file,()=>N(ah(e,t.file),$m(t.units??`mm`,`units`,[`mm`,`cm`,`m`,`in`]))),n=lh(n,e),oh(t.file,()=>le(n)),dh(`data`,{data:n},t)}),box:B(`box`,[`center`,`size`],({center:e,size:t})=>{let n=Ym(t),r=typeof n==`number`?[n,n,n]:Zm(n,`size`);return new ph({shape:`box`,center:Zm(Ym(e),`center`),size:r.map(e=>U(e,`size`,{above:0}))})}),sphere:B(`sphere`,[`center`,`radius`],({center:e,radius:t})=>new ph({shape:`sphere`,center:Zm(Ym(e),`center`),size:[2*U(t,`radius`,{above:0})]})),cylinder:B(`cylinder`,[`center`,`radius`,`height`],({center:e,radius:t,height:n})=>new ph({shape:`cylinder`,center:Zm(Ym(e),`center`),size:[2*U(t,`radius`,{above:0}),U(n,`height`,{above:0})]})),rounded_box:B(`rounded_box`,[`center`,`size`,`radius`],({center:e,size:t,radius:n})=>{let r=vh(t,`size`,{above:0}),i=U(n,`radius`,{min:0});return i>Math.min(...r)/2&&V(`radius must be at most half the smallest side (${Math.min(...r)/2} mm)`),new bh({kind:`rounded_box`,center:Zm(Ym(e),`center`),size:r,radius:i})}),cone:B(`cone`,[`center`,`radius_bottom`,`radius_top`,`height`],({center:e,radius_bottom:t,radius_top:n,height:r})=>{let i=U(t,`radius_bottom`,{min:0}),a=U(n,`radius_top`,{min:0});return i+a>0||V(`a cone needs radius_bottom or radius_top above 0`),new bh({kind:`cone`,center:Zm(Ym(e),`center`),radius_bottom:i,radius_top:a,height:U(r,`height`,{above:0})})}),capsule:B(`capsule`,[`start`,`end`,`radius`],({start:e,end:t,radius:n})=>new bh({kind:`capsule`,start:Zm(Ym(e),`start`),end:Zm(Ym(t),`end`),radius:U(n,`radius`,{above:0})})),torus:B(`torus`,[`center`,`ring_radius`,`tube_radius`],({center:e,ring_radius:t,tube_radius:n})=>new bh({kind:`torus`,center:Zm(Ym(e),`center`),major:U(t,`ring_radius`,{above:0}),minor:U(n,`tube_radius`,{above:0})})),clearance:B(`clearance`,[`body`,`other`,`gap`],({body:e,other:t,gap:n})=>new bh({kind:`subtract`,a:xh(e,`clearance()`),b:{kind:`offset`,distance:U(n,`gap`,{above:0}),body:xh(t,`clearance()`)},blend:0})),solid:B(`solid`,[`field`],({field:e})=>(e instanceof kh||V(`solid() takes a field, not ${Hf(e)}`,`TypeError`),new bh(e.tree))),coordinate:B(`coordinate`,[`axis`],({axis:e})=>new kh({kind:`coordinate`,axis:_h(e,`axis`)})),...Object.fromEntries(L.map(e=>[e,B(e,[`cell=`],({cell:t})=>new kh({kind:`tpms`,type:e,cell:vh(t??8,`cell`,{above:0})}))])),noise:B(`noise`,[`scale=`,`seed=`],({scale:e,seed:t})=>new kh({kind:`noise`,scale:U(e??10,`scale`,{above:0}),seed:U(t??1,`seed`,{whole:!0})})),cellular_noise:B(`cellular_noise`,[`scale=`,`seed=`],({scale:e,seed:t})=>new kh({kind:`cellular_noise`,scale:U(e??10,`scale`,{above:0}),seed:U(t??1,`seed`,{whole:!0})})),clamp:B(`clamp`,[`value`,`low`,`high`],({value:e,low:t,high:n})=>Lh(`clamp`,[e,t,n],[`value`,`low`,`high`],(e,t,n)=>Math.max(t,Math.min(n,e)))),mix:B(`mix`,[`a`,`b`,`t`],({a:e,b:t,t:n})=>Lh(`mix`,[e,t,n],[`a`,`b`,`t`],(e,t,n)=>e*(1-n)+t*n)),smooth_step:B(`smooth_step`,[`value`,`low`,`high`],({value:e,low:t,high:n})=>Lh(`smooth_step`,[e,t,n],[`value`,`low`,`high`],(e,t,n)=>{let r=Math.max(0,Math.min(1,n===t?0:(e-t)/(n-t)));return r*r*(3-2*r)})),ramp:B(`ramp`,[`value`,`range`,`to`],({value:e,range:t,to:n})=>{let[r,i]=Qm(Ym(t),`range`),[a,o]=Qm(Ym(n),`to`);return Lh(`ramp`,[e,r,i,a,o],[`value`],(e,t,n,r,i)=>r+(i-r)*Math.max(0,Math.min(1,n===t?0:(e-t)/(n-t))))}),import_part:B(`import_part`,[`file`],async({file:t})=>(typeof t==`string`&&t.trim()||V(`import_part() takes a file name, like import_part("bracket.step")`,`TypeError`),e.readPart||V(`import_part() is not available here`),new bh({kind:`mesh`,positions:await e.readPart(t)}))),part_body:B(`part_body`,[],async()=>{await e.settlePart?.();let t=e.partBodyPositions?.();return t||V(`no part is loaded`),new bh({kind:`mesh`,positions:t})}),set_part:B(`set_part`,[`body`,`detail=`],async({body:t,detail:n})=>(e.setPartBody||V(`set_part() needs the studio`),e.setPartBody(xh(t,`set_part()`),$m(n??`balanced`,`detail`,[`coarse`,`balanced`,`fine`])))),fill:B(`fill`,[`body`,`design`,`detail=`],async({body:t,design:n,detail:r})=>(n instanceof Mh||V(`fill() takes a body and a lattice design, not ${Hf(n)}`,`TypeError`),e.setPartBody||V(`fill() needs the studio`),await e.setPartBody(xh(t,`fill()`),$m(r??`balanced`,`detail`,[`coarse`,`balanced`,`fine`])),n)),shell_and_fill:B(`shell_and_fill`,[`body`,`design`,`thickness`,`detail=`],async({body:t,design:n,thickness:r,detail:i})=>{n instanceof Mh||V(`shell_and_fill() takes a body and a lattice design, not ${Hf(n)}`,`TypeError`),e.setPartBody||V(`shell_and_fill() needs the studio`);let a=U(r,`thickness`,{above:0});return await e.setPartBody(xh(t,`shell_and_fill()`),$m(i??`balanced`,`detail`,[`coarse`,`balanced`,`fine`])),await n.py_shell({thickness:a}),n}),view_field:B(`view_field`,[`field`,`axis=`,`at=`,`range=`,`contours=`],async({field:t,axis:n,at:r,range:i,contours:a})=>{!(t instanceof kh)&&!Sh(t)&&V(`view_field() takes a field or a body, not ${Hf(t)}`,`TypeError`),e.viewField||V(`view_field() needs the 3D view`);let o=t instanceof kh?t.tree:xh(t),s={tree:o,label:Rm(o),axis:_h(n??`z`,`axis`),at:H(r)?U(r,`at`):void 0,range:H(i)?Qm(Ym(i),`range`):void 0,contours:H(a)?U(a,`contours`,{min:0}):void 0};s.range&&!(s.range[1]>s.range[0])&&V(`range must go from low to high`);try{await e.viewField(s)}catch(e){V(e.message)}return null}),hide_field:B(`hide_field`,[],()=>(e.hideField?.(),null)),faces:B(`faces`,[`name`],async({name:t})=>{typeof t!=`string`&&V(`faces() takes the name of a selection, like faces("bolt faces")`,`TypeError`),e.namedSelection||V(`faces() needs a part`);let{ids:n,ranges:r}=await e.namedSelection(t);return new fh(t,n,r??null)}),chosen_faces:B(`chosen_faces`,[],()=>{let t=e.chosenFaces();return t.length||V(`no STEP faces are selected. Open a STEP part and use Part → Select faces for fields first`),Xm(t)}),load_case:B(`load_case`,[`fixed=`,`loaded=`,`force=`,`modulus=`,`poisson=`,`face_angle=`,`spacing=`,`held=`],async t=>{e.setLoadCase||V(`load_case() needs a part`),H(t.fixed)&&H(t.held)&&V(`load_case() takes fixed= or its old name held=, not both`,`TypeError`);let n=H(t.fixed)?t.fixed:t.held;for(let[e,r]of[[`fixed`,n],[`loaded`,t.loaded],[`force`,t.force]])H(r)||V(`load_case() is missing the argument '${e}'`,`TypeError`);let r=(e,t)=>{let n=e instanceof fh?null:Ym(e);return e instanceof fh?[...e.ids]:(Array.isArray(n)&&n.length||V(`${t} must be a list of face numbers like [0, 3] or faces("name")`,`TypeError`),n.map((e,n)=>U(e,`${t}[${n}]`,{min:0,whole:!0})))},i={held:r(n,`fixed`),loaded:r(t.loaded,`loaded`),force:Zm(Ym(t.force),`force`),youngsModulus:H(t.modulus)?U(t.modulus,`modulus`,{above:0}):2e3,poissonRatio:H(t.poisson)?U(t.poisson,`poisson`,{above:-1,max:.4999}):.35,...H(t.face_angle)?{faceAngle:U(t.face_angle,`face_angle`,{above:0,max:180})}:{},...H(t.spacing)?{spacing:U(t.spacing,`spacing`,{above:0})}:{}};try{await e.setLoadCase(i)}catch(e){V(`load_case(): ${e.message}`)}return null}),analyse:B(`analyse`,[`spacing=`],async({spacing:t})=>{e.analyse||V(`analyse() needs a part`);let n;try{n=await e.analyse(H(t)?U(t,`spacing`,{above:0}):void 0)}catch(e){V(`analyse(): ${e.message}`)}return new Rf(`analysis`,{compliance:n.compliance,largest_displacement:n.largestDisplacement,spacing:n.spacing,voxels:n.voxels,engine:n.engine,seconds:n.seconds})}),check_design:B(`check_design`,[`solid=`,`finest=`],async({solid:t,finest:n})=>{e.checkDesign||V(`check_design() needs a part`);let r;try{r=await e.checkDesign(t===!0?`solid`:`built`,H(n)?U(n,`finest`,{above:0}):void 0)}catch(e){V(`check_design(): ${e.message}`)}return new Rf(`check`,{design:r.label,volume:r.volume,compliance:r.compliance,displacement:r.displacement,spacing:r.spacing,verified:r.verified,reasons:r.reasons,seconds:r.seconds})}),show:B(`show`,[`design`],async({design:e})=>(await r(e),null)),build:B(`build`,[`design=`],async({design:t})=>{await r(t);let n=await e.build();return n.reused&&e.log(`build(): nothing changed since the last build, so it was reused.`),new Rf(`build`,Ih(n))}),export:B(`export`,[`format=`],async({format:t})=>(await e.exportMesh($m(t??`stl`,`format`,[`stl`,`3mf`])),null)),load_sample:B(`load_sample`,[],async()=>(await e.loadSample(),null)),shape_part:B(`shape_part`,[`grow=`,`fill_corners=`,`round_edges=`,`hollow=`,`detail=`],async t=>{let n={};return H(t.grow)&&U(t.grow,`grow`)&&(n.offset=t.grow),H(t.fill_corners)&&U(t.fill_corners,`fill_corners`,{min:0})&&(n.fillCorners=t.fill_corners),H(t.round_edges)&&U(t.round_edges,`round_edges`,{min:0})&&(n.roundEdges=t.round_edges),H(t.hollow)&&U(t.hollow,`hollow`,{min:0})&&(n.hollow=t.hollow),Object.keys(n).length||V(`shape_part() needs at least one of grow=, fill_corners=, round_edges= or hollow=`),e.shapePart(n,$m(t.detail??`balanced`,`detail`,[`coarse`,`balanced`,`fine`]))}),restore_part:B(`restore_part`,[],async()=>(await e.restorePart(),null)),part:B(`part`,[],async()=>{await e.settlePart?.();let t=e.partInfo();t||V(`no part is loaded`);let n=e=>Vf(e.map(e=>Math.round(e*1e4)/1e4));return new Rf(`part`,{name:t.name,size:n(t.size),min:n(t.min),max:n(t.max),volume:t.volume===null||t.volume===void 0?null:Math.round(t.volume*100)/100,triangles:t.triangles,closed:t.closed})})}}var zh=Object.keys(jh),Bh={spacing:`Seed spacing (mm)`,end_spacing:`End seed spacing (mm)`,diameter:`Strut diameter (mm)`,end_diameter:`End strut diameter (mm)`,seed:`Random seed`,min_length:`Minimum strut length (mm)`,largest_only:`Keep largest body only`,connect_boundary:`Connect to boundary`,surface_seeds:`Seeds on surface`,connections:`Connectivity per node`,direction:`Growth direction`,influence:`Directional bias (0–0.9)`},Vh={range:`Distance range (mm)`,thickness:`Thickness range (mm)`,curve:`Ramp`,combine:`Combine with previous`},Hh={lattice:{title:`Periodic lattice`,help:`A unit cell repeated on a Cartesian grid and trimmed to the part. Sheet (TPMS) cells take a wall thickness, strut cells a strut diameter.`,inputs:{type:`Unit cell`,cell:`Cell size (mm)`,thickness:`Wall / strut thickness (mm)`}},voronoi:{title:`Voronoi lattice`,help:`Stochastic strut lattice on the edges of Voronoi cells around random seeds. Seed spacing can grade from spacing to end_spacing; the seed makes it repeatable.`,inputs:Bh},surface_voronoi:{title:`Surface Voronoi`,help:`Voronoi struts on the part surface only (a conformal skin network).`,inputs:Bh},delaunay:{title:`Delaunay lattice`,help:`Stochastic strut lattice on the edges of a Delaunay tetrahedralisation of random seeds.`,inputs:Bh},foam:{title:`Directional foam`,help:`Each node connects to its nearest neighbours, biased towards one direction for anisotropic stiffness.`,inputs:Bh},branched:{title:`Branched lattice`,help:`Tree-like struts growing from one side of the part, without closed loops.`,inputs:Bh},current_design:{title:`Design from the panels`,help:`The lattice currently set in the settings panels.`},custom_cell:{title:`Imported strut cell`,help:`A strut unit cell read from a CSV or JSON file in the project files.`,inputs:{file:`Cell file`,cell:`Cell size (mm)`,thickness:`Strut diameter (mm)`}},face_cell:{title:`Imported face cell`,help:`A unit cell made of faces, read from a JSON file in the project files.`,inputs:{file:`Cell file`,cell:`Cell size (mm)`,thickness:`Wall thickness (mm)`}},solid_cell:{title:`Imported solid cell`,help:`A solid unit cell read from an STL in the 0–1 cube.`,inputs:{file:`Cell file`,cell:`Cell size (mm)`}},type:{title:`Unit cell type`,help:`Changes the unit cell of a periodic lattice.`,inputs:{name:`Unit cell`}},spacing:{title:`Cell size`,help:`Cell size along X, Y and Z. Unequal values stretch the cell.`,inputs:{x:`Cell size X (mm)`,y:`Cell size Y (mm)`,z:`Cell size Z (mm)`}},thickness:{title:`Thickness`,help:`Uniform wall or strut thickness.`,inputs:{value:`Thickness (mm)`}},rotate:{title:`Rotate cells`,help:`Rotates the lattice grid about the Z axis.`,inputs:{z:`Rotation about Z (°)`}},phase:{title:`Phase shift`,help:`Shifts the lattice grid relative to the part, in cells (0–1).`,inputs:{x:`Shift X (cells)`,y:`Shift Y (cells)`,z:`Shift Z (cells)`}},anchor:{title:`Grid origin`,help:`Where the lattice grid starts: "min", "center", or a point (x, y, z) in mm.`,inputs:{where:`Origin`}},grade:{title:`Linear grading`,help:`Grades cell size and thickness linearly along an axis, from the starting values to the end values.`,inputs:{axis:`Grading axis`,cell_end:`End cell size (mm)`,thickness_end:`End thickness (mm)`}},level:{title:`Level-set offset`,help:`Offsets the TPMS level set, which changes the volume fraction without changing the cell size.`,inputs:{offset:`Offset`,end:`End offset`,axis:`Grading axis`}},shell:{title:`Shell`,help:`Keeps a solid skin of this thickness at the part surface. faces= limits it to selected faces; blend= fillets the skin into the lattice.`,inputs:{thickness:`Shell thickness (mm)`,coverage:`Coverage`,cavity:`Cavity`,faces:`Faces`,blend:`Blend radius (mm)`}},no_shell:{title:`No shell`,help:`Removes the solid skin.`},fields:{title:`Thickness fields`,help:`Sets the wall or strut thickness from a stack of fields, combined top to bottom and clamped between the minimum and maximum.`,inputs:{layers:`Field`,minimum:`Minimum thickness (mm)`,maximum:`Maximum thickness (mm)`}},thickness_from_analysis:{title:`Thickness from analysis`,help:`Grades thickness from the strain energy density of the last analysis, fitted to a target volume or mass.`,inputs:{minimum:`Minimum thickness (mm)`,maximum:`Maximum thickness (mm)`,strength:`Grading exponent`,volume:`Target volume (mm³)`,mass:`Target mass (g)`,density:`Material density (g/cm³)`}},distance_grade:{title:`Distance grading`,help:`Grades the lattice with distance from a point, the surface, selected faces or a path.`,inputs:{outer:`Value at the source`,radius:`Grading distance (mm)`,point:`Point (mm)`,end:`End value`,surface:`From surface`,faces:`From faces`,path:`Path`,smooth:`Smooth`,target:`Graded quantity`,minimum:`Minimum`,maximum:`Maximum`,ramp:`Ramp`}},region:{title:`Region`,help:`Applies a rule inside a shape: fill, preserve (solid), exclude (void), reinforce, change thickness or use another cell size.`,inputs:{shape:`Shape`,mode:`Mode`,thickness:`Thickness (mm)`,change:`Thickness change (mm)`,band:`Transition band (mm)`,cell:`Cell size (mm)`}},clear_regions:{title:`Clear regions`,help:`Removes every region rule.`},joints:{title:`Node joints`,help:`Adds material at strut nodes to reduce stress concentration.`,inputs:{fillet:`Node fillet radius (mm)`,scale:`Node scale`}},edge_struts:{title:`Edge struts`,help:`Adds struts along sharp part edges.`,inputs:{angle:`Edge angle (°)`,diameter:`Strut diameter (mm)`}},attach:{title:`Attach to surface`,help:`Thickens the lattice where it meets the skin.`,inputs:{band:`Attachment band (mm)`,extra:`Added thickness (mm)`}},cylindrical:{title:`Cylindrical layout`,help:`Lays the cells out in cylindrical coordinates about an axis.`,inputs:{center:`Axis point (mm)`,sectors:`Sectors`,bore:`Bore radius (mm)`,axial:`Axial cell size (mm)`,straight:`Straight cells`}},spherical:{title:`Spherical layout`,help:`Lays the cells out in spherical coordinates about a point.`,inputs:{center:`Centre (mm)`,sectors:`Sectors`,bore:`Inner radius (mm)`,bands:`Bands`,polar_cutoff:`Polar cut-off (°)`}},remove_loose_pieces:{title:`Remove loose bodies`,help:`Deletes lattice pieces not connected to the main body.`,inputs:{on:`On`}},sharp_edges:{title:`Sharp edges`,help:`Keeps sharp part edges sharp in the mesh.`,inputs:{on:`On`}},surface_ties:{title:`Surface ties`,help:`Joins cut strut ends along the surface.`,inputs:{on:`On`}},quality:{title:`Mesh resolution`,help:`Sampling resolution of the build: draft, balanced or fine.`,inputs:{level:`Resolution`}},sample_spacing:{title:`Sample spacing`,help:`Grid spacing used to sample the lattice before meshing.`,inputs:{mm:`Sample spacing (mm)`}},mesher:{title:`Mesher`,help:`Which meshing algorithm builds the surface.`,inputs:{name:`Mesher`,tolerance:`Tolerance (mm)`,min_feature:`Minimum feature (mm)`}},short_beams:{title:`Short strut diameter`,help:`A different diameter for struts shorter than a length.`,inputs:{diameter:`Strut diameter (mm)`,max_length:`Maximum length (mm)`}},csv_thickness:{title:`Thickness from CSV`,help:`Thickness from point data (x, y, z, value) in a project file.`,inputs:{file:`Data file`,units:`Units`,frame:`Coordinate frame`,outside:`Outside the data`,blend:`Blend (mm)`}},drain_holes:{title:`Drain holes`,help:`Holes through the shell for powder or resin removal.`,inputs:{diameter:`Hole diameter (mm)`,count:`Number of holes`,sides:`Sides`}},keep_imported:{title:`Keep imported regions`,help:`Keeps regions from an imported STL.`},set:{title:`Set settings`,help:`Sets panel settings by name.`},copy:{title:`Copy`,help:`A copy of the design, to change without changing the original.`},surface_field:{title:`Surface distance field`,help:`Thickness ramps with distance from the part surface.`,inputs:Vh},point_field:{title:`Point distance field`,help:`Thickness ramps with distance from a point.`,inputs:{point:`Point (mm)`,...Vh}},line_field:{title:`Line distance field`,help:`Thickness ramps with distance from a line segment.`,inputs:{start:`Start (mm)`,end:`End (mm)`,...Vh}},axis_field:{title:`Axis position field`,help:`Thickness ramps with position along X, Y or Z.`,inputs:{axis:`Axis`,...Vh,range:`Position range (mm)`}},data_field:{title:`Data field`,help:`Thickness mapped from imported point data, for example stress from FEA.`,inputs:{file:`Data file`,range:`Value range`,thickness:`Thickness range (mm)`,units:`Units`,curve:`Ramp`,combine:`Combine with previous`}},box:{title:`Box`,help:`Box shape for region rules, centred on a point measured from the part centre.`,inputs:{center:`Centre (mm)`,size:`Size X, Y, Z (mm)`}},sphere:{title:`Sphere`,help:`Sphere shape for region rules, centred on a point measured from the part centre.`,inputs:{center:`Centre (mm)`,radius:`Radius (mm)`}},cylinder:{title:`Cylinder`,help:`Cylinder along Z for region rules, centred on a point measured from the part centre.`,inputs:{center:`Centre (mm)`,radius:`Radius (mm)`,height:`Height (mm)`}},faces:{title:`Named selection`,help:`Faces picked in the view and given a name (Named selections, below). They are found again by position, normal and area when the part changes; if they can't be, the selection is marked lost and this step stops until it is picked again.`,inputs:{name:`Selection`}},chosen_faces:{title:`Selected faces`,help:`The STEP faces selected in the view (Part → Select faces).`},import_part:{title:`Import part`,help:`A part file (STL or STEP) as a body, in the file's own coordinates. Add the file with Files → Add file…; a path such as "parts/bracket.step" finds the file by its name.`,inputs:{file:`Part file`}},part_body:{title:`Part as a body`,help:`The open part as a body, in its file's coordinates, for booleans: part_body() - cylinder(...).`},set_part:{title:`Make part`,help:`Meshes the body (booleans and blends evaluated on a grid) and makes it the part the lattice fills. Detail: coarse, balanced or fine grid.`,inputs:{body:`Body`,detail:`Grid resolution`}},fill:{title:`Fill body`,help:`Makes the body the part, like set_part(), and gives back the design to build in it.`,inputs:{body:`Body`,design:`Lattice design`,detail:`Grid resolution`}},union:{title:`Union`,help:`Joins two bodies (same as +). blend= fillets the joint with about this radius.`,inputs:{other:`Other body`,blend:`Blend radius (mm)`}},subtract:{title:`Subtract`,help:`Cuts the other body away (same as -). blend= rounds the cut edge.`,inputs:{other:`Body to remove`,blend:`Blend radius (mm)`}},intersect:{title:`Intersect`,help:`Keeps only where both bodies are (same as &).`,inputs:{other:`Other body`,blend:`Blend radius (mm)`}},offset:{title:`Offset`,help:`Grows (positive) or shrinks (negative) every surface of the body.`,inputs:{distance:`Offset (mm)`}},move:{title:`Move`,help:`Moves the body by x, y and z.`,inputs:{x:`Move X (mm)`,y:`Move Y (mm)`,z:`Move Z (mm)`}},"body.shell":{title:`Shell body`,help:`Keeps a wall of this thickness at the body's surface: inside it (default), outside it, or centred on it ("both").`,inputs:{thickness:`Wall thickness (mm)`,side:`Side`}},thicken:{title:`Thicken`,help:`A wall of this thickness centred on the surface (a shell on both sides).`,inputs:{thickness:`Wall thickness (mm)`}},"body.rotate":{title:`Rotate body`,help:`Rotates the body about an axis ("x", "y", "z" or a direction), through its bounding-box centre unless center= is given.`,inputs:{angle:`Angle (°)`,axis:`Axis`,center:`Centre (mm)`}},scale:{title:`Scale`,help:`Scales the body about its bounding-box centre (or center=). One factor, or (x, y, z) factors.`,inputs:{factor:`Scale factor`,center:`Centre (mm)`}},mirror:{title:`Mirror`,help:`The mirror image in the plane where the axis equals at= (0 unless given). Add it to the body for a symmetric part.`,inputs:{axis:`Plane normal`,at:`Plane position (mm)`}},array:{title:`Linear pattern`,help:`Copies of the body on a grid: count along X, or (x, y, z) counts, spaced by spacing.`,inputs:{count:`Instances`,spacing:`Pitch (mm)`}},polar_array:{title:`Circular pattern`,help:`Copies of the body turned about an axis through center=. angle= spreads them over less than a full turn.`,inputs:{count:`Instances`,axis:`Axis`,center:`Axis point (mm)`,angle:`Total angle (°)`}},twist:{title:`Twist`,help:`Twists the body about an axis, turning by this many degrees per mm along it. A warp: blends and offsets on top are approximate.`,inputs:{degrees_per_mm:`Twist rate (°/mm)`,axis:`Axis`,center:`Axis point (mm)`}},remap_cylindrical:{title:`Wrap on cylinder`,help:`Wraps the XY plane around the Z axis at this radius: X becomes arc length, Y height and Z the distance outward. A flat plate becomes a tube.`,inputs:{radius:`Wrap radius (mm)`,center:`Axis point (mm)`}},remap_spherical:{title:`Wrap on sphere`,help:`Wraps the XY plane onto a sphere of this radius: X becomes longitude arc, Y latitude arc and Z the distance outward.`,inputs:{radius:`Sphere radius (mm)`,center:`Centre (mm)`}},distance:{title:`Distance field`,help:`The signed distance from the body's surface (negative inside) as a field.`},rounded_box:{title:`Rounded box`,help:`A box with every edge rounded.`,inputs:{center:`Centre (mm)`,size:`Size (mm)`,radius:`Edge radius (mm)`}},cone:{title:`Cone`,help:`A cone or truncated cone along Z, centred on center.`,inputs:{center:`Centre (mm)`,radius_bottom:`Base radius (mm)`,radius_top:`Top radius (mm)`,height:`Height (mm)`}},capsule:{title:`Capsule`,help:`A rod with hemispherical ends between two points.`,inputs:{start:`Start point (mm)`,end:`End point (mm)`,radius:`Radius (mm)`}},torus:{title:`Torus`,help:`A ring around the Z axis.`,inputs:{center:`Centre (mm)`,ring_radius:`Major radius (mm)`,tube_radius:`Minor radius (mm)`}},clearance:{title:`Clearance`,help:`The body with room cut for the other body plus a gap all round, for print-in-place assemblies.`,inputs:{body:`Body`,other:`Mating body`,gap:`Clearance gap (mm)`}},solid:{title:`Solid from field`,help:`The body where the field is below zero. Fields go on forever: intersect with a box to give it a size.`,inputs:{field:`Field`}},coordinate:{title:`Coordinate field`,help:`The X, Y or Z coordinate as a field, in mm.`,inputs:{axis:`Axis`}},gyroid:{title:`Gyroid field`,help:`Approximate signed distance (mm) from a gyroid surface. abs(f) - t / 2 makes a sheet t thick.`,inputs:{cell:`Cell size (mm)`}},diamond:{title:`Diamond field`,help:`Approximate signed distance (mm) from a Schwarz diamond surface.`,inputs:{cell:`Cell size (mm)`}},primitive:{title:`Schwarz P field`,help:`Approximate signed distance (mm) from a Schwarz primitive surface.`,inputs:{cell:`Cell size (mm)`}},iwp:{title:`IWP field`,help:`Approximate signed distance (mm) from a Schoen I-WP surface.`,inputs:{cell:`Cell size (mm)`}},neovius:{title:`Neovius field`,help:`Approximate signed distance (mm) from a Neovius surface.`,inputs:{cell:`Cell size (mm)`}},noise:{title:`Gradient noise`,help:`Smooth random field from about -1 to 1, with features about scale mm apart. The seed makes it repeatable.`,inputs:{scale:`Feature size (mm)`,seed:`Random seed`}},cellular_noise:{title:`Cellular noise`,help:`Distance (mm) to the nearest of random points about scale mm apart.`,inputs:{scale:`Point spacing (mm)`,seed:`Random seed`}},clamp:{title:`Clamp`,help:`Holds the value between low and high.`,inputs:{value:`Value`,low:`Lower limit`,high:`Upper limit`}},mix:{title:`Interpolate`,help:`a × (1 − t) + b × t.`,inputs:{a:`Value at t = 0`,b:`Value at t = 1`,t:`Blend factor`}},smooth_step:{title:`Smooth step`,help:`0 below low, 1 above high, a smooth S-curve between.`,inputs:{value:`Value`,low:`Start`,high:`End`}},ramp:{title:`Ramp`,help:`Maps the value from range onto to, linearly, holding the end values outside the range.`,inputs:{value:`Value`,range:`Input range`,to:`Output range`}},abs:{title:`Absolute value`,help:`The field's absolute value: abs() of a distance is distance from the surface on both sides.`},sqrt:{title:`Square root`,help:`The square root of the field (0 where it is negative).`},sin:{title:`Sine`,help:`The sine of the field (radians).`},cos:{title:`Cosine`,help:`The cosine of the field (radians).`},min:{title:`Minimum`,help:`The smaller of the two fields at each point.`,inputs:{other:`Other field`}},max:{title:`Maximum`,help:`The larger of the two fields at each point.`,inputs:{other:`Other field`}},at:{title:`Probe`,help:`The field's value at a point.`,inputs:{x:`X (mm)`,y:`Y (mm)`,z:`Z (mm)`}},view_field:{title:`Field view`,help:`Shows the field (or a body's distance) on a coloured section plane over the 3D view, with contour lines, a white zero line and a probe. The panel moves the plane.`,inputs:{field:`Field or body`,axis:`Plane normal`,at:`Plane position (mm)`,range:`Colour range`,contours:`Contour interval`}},hide_field:{title:`Hide field view`,help:`Removes the field view plane.`},shell_and_fill:{title:`Shell and fill body`,help:`Makes the body the part with a solid skin of this thickness, and gives back the design to build in it.`,inputs:{body:`Body`,design:`Lattice design`,thickness:`Skin thickness (mm)`,detail:`Grid resolution`}},load_case:{title:`Load case`,help:`Linear static load case: fixed faces have zero displacement; the force is spread evenly over the loaded faces.`,inputs:{fixed:`Fixed faces`,held:`Fixed faces`,loaded:`Loaded faces`,force:`Force X, Y, Z (N)`,modulus:`Young's modulus (MPa)`,poisson:`Poisson's ratio`,face_angle:`Face split angle (°)`,spacing:`Voxel size (mm)`},oldInputs:[`held`]},analyse:{title:`Static analysis`,help:`Linear static solve on voxels: displacement and strain energy density.`,inputs:{spacing:`Voxel size (mm)`}},check_design:{title:`Check built design`,help:`Analyses the built mesh (or the full solid) under the load case on three voxel grids, each finer, and adds it to the results table. Verified when the compliance settles within 2%.`,inputs:{solid:`Full solid instead`,finest:`Finest voxel size (mm)`}},show:{title:`Show`,help:`Puts the design into the panels and the preview, without building.`,inputs:{design:`Design`}},build:{title:`Build mesh`,help:`Generates the lattice mesh. The result has .triangles, .volume, .density and .seconds.`,inputs:{design:`Design`}},export:{title:`Export mesh`,help:`Saves the built mesh as STL or 3MF, in mm.`,inputs:{format:`Format`}},load_sample:{title:`Sample block`,help:`Loads the 30 mm sample block as the part.`},shape_part:{title:`Modify body`,help:`Remeshes the part as an implicit body: offset, fillet internal corners, round external edges, or shell it. Steps run in that order.`,inputs:{grow:`Offset (mm)`,fill_corners:`Internal fillet radius (mm)`,round_edges:`External round radius (mm)`,hollow:`Shell wall (mm)`,detail:`Grid resolution`}},restore_part:{title:`Restore body`,help:`Returns to the part as imported, before Modify body.`},part:{title:`Part properties`,help:`The part: .name, .size, .min, .max, .volume.`},print:{title:`Print`,help:`Writes values to the output under the history.`}},Uh=null;function Wh(){if(Uh)return Uh;let e={};for(let[t,n]of Object.entries(Rh({})))if(n instanceof Pf){let r=Hh[t]?.oldInputs??[];e[t]=n.params.filter(e=>!r.includes(e.name))}let t=e=>e.startsWith(`**`)?{name:e.slice(2),kind:`kwargs`}:e.startsWith(`*`)?{name:e.slice(1),kind:`varargs`}:{name:e.replace(/=$/,``),kind:`normal`,optional:e.endsWith(`=`)};return Uh={functions:e,methods:Object.fromEntries(Object.entries({...wh,...hh,...jh}).map(([e,n])=>[e,n.map(t)])),bodyMethods:Object.fromEntries(Object.entries(hh).filter(([e])=>jh[e]).map(([e,n])=>[e,n.map(t)]))},Uh}function Gh(e,t){let n=Hh[e]?.inputs?.[t];if(n)return n;let r=String(t).replaceAll(`_`,` `);return r.charAt(0).toUpperCase()+r.slice(1)}var Kh=`simplicit.history.view`,qh=`simplicit.history.auto-run`,Jh=e=>document.getElementById(e);function Yh(e,t,n){let r=e.slice(t.open+1,n.start),i=e.slice(n.end,t.close);if(/^\s*,/.exec(i)){let t=/^\s*,[ \t]*(\n[ \t]*)?/.exec(i)[0],a=/(\n[ \t]*|[ \t]*)$/.exec(r)[0];return i.slice(t.length).trim()?e.slice(0,n.start-a.length)+a+e.slice(n.end+t.length):e.slice(0,n.start-a.length)+e.slice(n.end+/^\s*,[ \t]*/.exec(i)[0].length)}let a=/,\s*$/.exec(r),o=a?t.open+1+a.index:n.start;return e.slice(0,o)+e.slice(n.end)}function Xh({editor:e,highlight:t,setCode:n,run:r,showLine:i,isRunning:a,selections:o}){let s=Jh(`history-steps`),c=Jh(`step-panel`),l=Jh(`history-auto-run`),u=null,d={items:[],steps:[]},f=`steps`;try{f=localStorage.getItem(Kh)===`code`?`code`:`steps`}catch{}try{l.checked=localStorage.getItem(qh)!==`off`}catch{l.checked=!0}l.addEventListener(`change`,()=>{try{localStorage.setItem(qh,l.checked?`on`:`off`)}catch{}});function p(e){f=e;for(let e of document.querySelectorAll(`[data-history-view]`))e.setAttribute(`aria-pressed`,String(e.dataset.historyView===f));document.querySelector(`.script-pane`)?.setAttribute(`data-history-view`,f);try{localStorage.setItem(Kh,f)}catch{}f===`steps`&&_()}for(let e of document.querySelectorAll(`[data-history-view]`))e.addEventListener(`click`,()=>p(e.dataset.historyView));let m=()=>d.steps?.find(e=>u!==null&&e.line<=u&&u<=e.endLine)??null,h;function g(){clearTimeout(h),h=setTimeout(_,120)}function _(){clearTimeout(h),d=Tp(e.value),v(),S()}function v(){if(f!==`steps`)return;let e=[];if(d.error){let e=document.createElement(`li`);e.className=`history-error`,e.textContent=`${d.error.describe?.()??d.error.message} Fix it in the Code view.`;let t=document.createElement(`button`);t.type=`button`,t.className=`text-button`,t.textContent=`Show in code`,t.addEventListener(`click`,()=>{p(`code`),i(d.error.line??1)}),e.append(` `,t),s.replaceChildren(e);return}let n=m();for(let r of d.items){let a=document.createElement(`li`);if(r.kind===`section`){a.className=`history-section`,a.textContent=r.title,e.push(a);continue}a.className=`history-row`;let o=document.createElement(`button`);o.type=`button`,o.className=`history-step`,o.dataset.line=r.line,o.setAttribute(`aria-pressed`,String(r===n));let s=document.createElement(`span`);s.className=`history-n`,s.textContent=r.index+1;let c=document.createElement(`span`);c.className=`history-body`;let l=document.createElement(`pre`);if(l.innerHTML=t(r.text).replace(/\n$/,``),c.append(l),r.note){let e=document.createElement(`span`);e.className=`history-note`,e.textContent=r.note,c.prepend(e)}o.append(s,c),o.addEventListener(`click`,()=>b(r.line)),o.addEventListener(`dblclick`,()=>{p(`code`),i(r.line)}),a.append(o),e.push(a),r===n&&e.push(y())}if(d.steps.length)n||e.push(y());else{let t=document.createElement(`li`);t.className=`history-empty`,t.textContent=`No steps yet. Add one from the ribbon above, or write code in the Code view.`,e.push(t)}s.replaceChildren(...e)}function y(){let e=document.createElement(`li`);return e.className=`history-marker`,e.textContent=`next step goes here`,e}function b(e){u=e,v(),S()}function x(e){let t=document.createElement(`div`);return t.className=`step-label`,t.textContent=e,t}function S(){let e=d.error?null:m();if(!e){let e=document.createElement(`div`);e.className=`step-intro`,e.append(x(`Step`));let t=document.createElement(`p`);t.className=`micro`,t.textContent=d.error?`The script has an error, so its steps can't be read. Fix it in the Code view.`:`Select a step in the history to see what it does and edit its inputs. New steps from the ribbon go after the selected step, or before the build if none is selected.`,e.append(t),c.replaceChildren(e,...o?[o.renderSection(``)]:[]),o?.highlight([]);return}let t=Dp(e,Wh()),n=document.createElement(`section`);n.className=`step-head`,n.append(x(`Step ${e.index+1}${e.target?` · ${e.target}`:``}`));let r=t.filter(e=>e.depth===0),a=document.createElement(`div`);a.className=`step-fn`,a.textContent=r.length?r.map(e=>e.name).join(` · `):e.type===`Assign`?`value`:e.type.toLowerCase(),n.append(a);let s=r[0]&&Hh[r[0].help??r[0].name];if(s){let e=document.createElement(`p`);e.className=`step-help`,e.textContent=s.help,n.append(e)}if(e.note){let t=document.createElement(`p`);t.className=`micro`,t.textContent=e.note,n.append(t)}let l=[n],u=o&&Bs(e.text).length;u&&l.push(o.renderSection(e.text));let f=new Set([r[0]?.name]);for(let e of t)l.push(w(e,t,f.has(e.name))),f.add(e.name);if(!t.length){let e=document.createElement(`section`);e.className=`step-section`;let t=document.createElement(`p`);t.className=`micro`,t.textContent=`This step has no inputs to edit here. Edit it in the Code view.`,e.append(t),l.push(e)}let h=document.createElement(`section`);h.className=`step-section step-actions`,h.append(C(`Edit in code`,`secondary`,()=>{p(`code`),i(e.line)}),C(`Delete step`,`secondary danger`,()=>D(e))),l.push(h),o&&(u||l.push(o.renderSection(e.text)),o.highlight(Bs(e.text))),c.replaceChildren(...l)}function C(e,t,n){let r=document.createElement(`button`);return r.type=`button`,r.className=t,r.textContent=e,r.addEventListener(`click`,n),r}function w(e,t,n){let r=document.createElement(`section`);r.className=`step-section`;let i=Hh[e.help??e.name],a=document.createElement(`div`);a.className=`step-op`;let o=document.createElement(`code`);if(o.textContent=`${e.method?`.`:``}${e.name}()`,a.append(o),i?.title&&a.append(` ${i.title}`),r.append(a),i?.help&&!n){let e=document.createElement(`p`);e.className=`micro`,e.textContent=i.help,r.append(e)}let s=n=>t.some(t=>t.depth===e.depth+1&&t.start>=n.valueStart&&t.close<n.end);for(let t of e.inputs)r.append(T(e,t,s(t)));if(e.missing.length){let t=document.createElement(`details`);t.className=`step-more`;let n=document.createElement(`summary`);n.textContent=`Optional inputs (${e.missing.length})`,t.append(n);for(let n of e.missing)t.append(T(e,{name:n,value:``,missing:!0},!1));r.append(t)}if(!e.inputs.length&&!e.missing.length){let e=document.createElement(`p`);e.className=`micro`,e.textContent=`No inputs.`,r.append(e)}return r}function T(e,t,n){let r=document.createElement(`label`);r.className=`step-input`;let i=document.createElement(`span`);i.textContent=Gh(e.help??e.name,t.name),i.title=t.name;let a=document.createElement(`input`);return a.type=`text`,a.spellcheck=!1,a.value=n?t.value.replace(/\s+/g,` `):t.value,a.dataset.input=t.name,a.setAttribute(`aria-label`,`${e.name} ${Gh(e.help??e.name,t.name)}`),t.missing&&(a.placeholder=`default`),n?(a.readOnly=!0,a.title=`Edit this input in its own section below`):(a.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),a.blur()),e.key===`Escape`&&(a.value=t.value,a.blur())}),a.addEventListener(`change`,()=>E(e,t,a.value.trim()))),r.append(i,a),r}function E(t,i,o){if(a()){_();return}let s=e.value,c;if(i.missing){if(!o)return;c=kp(s,t,i.name,o)}else if(!o)c=Yh(s,t,i);else{if(o===i.value)return;c=Op(s,i,o)}n(c),l.checked&&r()}function D(t){let r=e.value.split(`
`);r.splice(t.line-1,t.endLine-t.line+1),u=null,n(r.join(`
`))}return p(f),{refresh:_,scheduleRefresh:g,select:b,get selectedStep(){return m()},get view(){return f},setView:p}}var Zh={open:`M3.5 7.5V18a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5V9a1.5 1.5 0 0 0-1.5-1.5h-7L10 5H5A1.5 1.5 0 0 0 3.5 6.5z`,box:`M12 3 20 7.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9`,sphere:`M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12c3 3 15 3 18 0`,cylinder:`M5 6c0-3 14-3 14 0v12c0 3-14 3-14 0zM5 6c0 3 14 3 14 0`,pick:`M5 3l12 6-5 2-2 5zM13 13l5 5`,offset:`M7 7h10v10H7zM4 4h16v16H4z`,fillet:`M4 20V10a6 6 0 0 1 6-6h10`,round:`M4 20V9a5 5 0 0 1 5-5h11M8 20v-9a3 3 0 0 1 3-3h9`,shell:`M4 6h16v12H4zM7 9h10v6H7z`,restore:`M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11`,gyroid:`M3 15c3-8 6-8 9 0s6 8 9 0M3 9c3 8 6 8 9 0`,diamond:`M12 3l9 9-9 9-9-9zM12 7l5 5-5 5-5-5z`,primitive:`M4 12a8 8 0 0 1 16 0M4 12a8 8 0 0 0 16 0M12 4v16`,strut:`M4 4l16 16M20 4 4 20M12 3v18`,bcc:`M4 4h16v16H4zM4 4l16 16M20 4 4 20`,voronoi:`M4 6l6-2 5 4-1 6-6 2-4-4zM15 8l5-1M14 14l4 5M8 16l-1 5`,foam:`M7 7a3 3 0 1 0 0 .1M17 8a3 3 0 1 0 0 .1M12 17a3 3 0 1 0 0 .1M9 9l2 5M15 10l-2 4`,delaunay:`M4 18 12 4l8 14zM12 4v14M4 18l8-5 8 5`,rotate:`M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5`,grade:`M4 20h16M6 20v-3M10 20v-6M14 20v-9M18 20V6`,joints:`M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM4 4l6 6M20 4l-6 6M4 20l6-6M20 20l-6-6`,holes:`M4 5h16v14H4zM9 12a2 2 0 1 0 0 .1M15 12a2 2 0 1 0 0 .1`,region:`M3.5 3.5h11v11h-11zM9.5 9.5h11v11h-11z`,quality:`M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM4 16h4v4H4z`,loose:`M5 5h6v6H5zM15 15h4v4h-4zM14 6l3-3M17 10l3-3`,field:`M4 18c4-10 12-10 16 0M8 18c2-5 6-5 8 0`,point:`M12 3v4M12 17v4M3 12h4M17 12h4M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z`,line:`M5 19 19 5M5 19a1.5 1.5 0 1 0 0 .1M19 5a1.5 1.5 0 1 0 0 .1`,axis:`M4 20h16M4 20V4M4 20l6-6M8 20v-2M12 20v-2M16 20v-2`,data:`M4 5h16v14H4zM4 10h16M4 15h16M10 5v14`,load:`M12 3v12M7 10l5 5 5-5M5 20h14`,fix:`M4 20h16M7 20l3-6h4l3 6M9 14V6h6v8`,run:`M7 4.8v14.4L19 12z`,analysis:`M4 20V10M10 20V4M16 20v-7M21 20H3`,show:`M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z`,build:`M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4zM4 7.4l8 4.6 8-4.6M12 12v9.2`,export:`M12 4v11M7.5 10.5 12 15l4.5-4.5M4.5 19.5h15`,results:`M5 12l4 4 10-10`,settings:`M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4`,sample:`M5 5h14v14H5z`,union:`M9 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15 7a6 6 0 1 0 0 12 6 6 0 0 0 0-12`,cone:`M12 3 5 19c0 2 14 2 14 0zM5 19c0-2 14-2 14 0`,capsule:`M9 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z`,torus:`M12 6c-5 0-9 2.7-9 6s4 6 9 6 9-2.7 9-6-4-6-9-6zM9 12c0-1 1.3-1.5 3-1.5s3 .5 3 1.5-1.3 1.5-3 1.5-3-.5-3-1.5z`,mirror:`M12 3v18M9 6 4 18h5zM15 6l5 12h-5z`,pattern:`M3 9h5v6H3zM10 9h5v6h-5zM17 9h4v6h-4z`,polar:`M12 3a3 3 0 1 0 0 .1M19 15a3 3 0 1 0 0 .1M5 15a3 3 0 1 0 0 .1M12 12v-6M12 12l5 3M12 12l-5 3`,twist:`M7 3c0 6 10 6 10 12M17 3c0 6-10 6-10 12M7 15v6M17 15v6`,measure:`M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2`,subtract:`M9 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15 9v8M11 13h8`,intersect:`M12 7.5a6 6 0 0 1 0 9 6 6 0 0 1 0-9zM9 5a6 6 0 1 0 0 12M15 7a6 6 0 1 1 0 12`},Qh=[{name:`Part`,groups:[{name:`Import`,buttons:[{label:`Open part`,icon:`open`,press:`open-button`,title:`Open an STL or STEP part, or a project`},{label:`Sample block`,icon:`sample`,step:`load_sample()`,title:`Use the 30 mm sample block as the part`},{label:`Import part`,icon:`open`,step:`{n:part} = import_part("part.step")`,press:`script-add-file`,title:`A part file as a body: add the STL or STEP file, then put its name in the step`}]},{name:`Combine`,buttons:[{label:`Union`,icon:`union`,step:`{n:body} = part_body() + box(center=(0, 0, 20), size=(10, 10, 10))`,title:`Join bodies (+). Use .union(other, blend=r) for a fillet at the joint`},{label:`Subtract`,icon:`subtract`,step:`{n:body} = part_body() - cylinder(center=(0, 0, 0), radius=3, height=100)`,title:`Cut one body from another (-)`},{label:`Intersect`,icon:`intersect`,step:`{n:body} = part_body() & sphere(center=(0, 0, 0), radius=20)`,title:`Keep where bodies overlap (&)`},{label:`Make part`,icon:`build`,step:`set_part({b})`,title:`Mesh the body and make it the part the lattice fills`}]},{name:`Modify body`,buttons:[{label:`Offset`,icon:`offset`,step:`shape_part(grow=1)`,title:`Offset every surface (negative shrinks)`},{label:`Fillet`,icon:`fillet`,step:`shape_part(fill_corners=1)`,title:`Fillet internal corners`},{label:`Round`,icon:`round`,step:`shape_part(round_edges=1)`,title:`Round external edges`},{label:`Shell`,icon:`shell`,step:`shape_part(hollow=2)`,title:`Hollow the body to a wall thickness`},{label:`Restore`,icon:`restore`,step:`restore_part()`,title:`Back to the part as imported`}]},{name:`Primitives`,buttons:[{label:`Box`,icon:`box`,step:`{n:box} = box(center=(0, 0, 0), size=(10, 10, 10))`,title:`A box, for region rules`},{label:`Sphere`,icon:`sphere`,step:`{n:ball} = sphere(center=(0, 0, 0), radius=5)`,title:`A sphere, for region rules`},{label:`Cylinder`,icon:`cylinder`,step:`{n:cyl} = cylinder(center=(0, 0, 0), radius=5, height=10)`,title:`A cylinder along Z, for region rules`},{label:`Rounded box`,icon:`box`,step:`{n:block} = rounded_box(center=(0, 0, 0), size=(20, 20, 10), radius=2)`,title:`A box with rounded edges (a body)`},{label:`Cone`,icon:`cone`,step:`{n:cone} = cone(center=(0, 0, 0), radius_bottom=5, radius_top=2, height=10)`,title:`A cone or truncated cone along Z (a body)`},{label:`Capsule`,icon:`capsule`,step:`{n:rod} = capsule(start=(0, 0, 0), end=(0, 0, 20), radius=2)`,title:`A rod with round ends between two points (a body)`},{label:`Torus`,icon:`torus`,step:`{n:ring} = torus(center=(0, 0, 0), ring_radius=10, tube_radius=2)`,title:`A ring around Z (a body)`}]},{name:`Transform`,buttons:[{label:`Rotate`,icon:`rotate`,step:`{n:body} = {b}.rotate(angle=90, axis="x")`,title:`Rotate the body about an axis through its centre`},{label:`Mirror`,icon:`mirror`,step:`{n:body} = {b} + {b}.mirror(axis="x", at=0)`,title:`Add the mirror image in a plane (symmetric part)`},{label:`Pattern`,icon:`pattern`,step:`{n:body} = {b}.array(count=(3, 1, 1), spacing=(20, 0, 0))`,title:`Linear pattern of copies`},{label:`Circular`,icon:`polar`,step:`{n:body} = {b}.polar_array(count=6, axis="z", center=(0, 0, 0))`,title:`Circular pattern of copies about an axis`},{label:`Twist`,icon:`twist`,step:`{n:body} = {b}.twist(degrees_per_mm=2, axis="z")`,title:`Twist about an axis (degrees per mm)`},{label:`Wrap`,icon:`cylinder`,step:`{n:body} = {b}.remap_cylindrical(radius=20)`,title:`Wrap the XY plane around a cylinder`},{label:`Shell body`,icon:`shell`,step:`{n:body} = {b}.shell(thickness=2, side="inside")`,title:`A wall of this thickness at the body surface`},{label:`Clearance`,icon:`subtract`,step:`{n:body} = clearance({b}, cylinder(center=(0, 0, 0), radius=3, height=20), gap=0.3)`,title:`Cut room for a mating body plus a gap (print-in-place)`}]},{name:`Inspect`,buttons:[{label:`Measure`,icon:`measure`,press:`measure-tool`,title:`Measure distance, angle or radius on the model (M)`},{label:`Field view`,icon:`field`,step:`view_field(part_body().distance(), axis="z")`,title:`A coloured section plane of a field: here the distance from the part surface`}]},{name:`Select`,buttons:[{label:`Faces`,icon:`pick`,selection:!0,title:`Pick faces in the view as a named selection, used in the code as faces("name")`}]},{name:`Settings`,buttons:[{label:`Part panel`,icon:`settings`,panel:`part`,title:`Units, STEP accuracy, repair and face selection`}]}]},{name:`Lattice`,groups:[{name:`TPMS`,buttons:[{label:`Gyroid`,icon:`gyroid`,step:`design = lattice("gyroid", cell=8, thickness=1)`},{label:`Diamond`,icon:`diamond`,step:`design = lattice("diamond", cell=8, thickness=1)`},{label:`Schwarz P`,icon:`primitive`,step:`design = lattice("primitive", cell=8, thickness=1)`}]},{name:`Strut`,buttons:[{label:`Octet`,icon:`strut`,step:`design = lattice("octet", cell=8, thickness=1)`},{label:`BCC`,icon:`bcc`,step:`design = lattice("bcc", cell=8, thickness=1)`}]},{name:`Stochastic`,buttons:[{label:`Voronoi`,icon:`voronoi`,step:`design = voronoi(spacing=6, diameter=1)`},{label:`Foam`,icon:`foam`,step:`design = foam(spacing=6, diameter=1)`},{label:`Delaunay`,icon:`delaunay`,step:`design = delaunay(spacing=6, diameter=1)`}]},{name:`Modify`,buttons:[{label:`Shell`,icon:`shell`,step:`{d}.shell(1.2)`,title:`Solid skin at the part surface`},{label:`Rotate`,icon:`rotate`,step:`{d}.rotate(15)`,title:`Rotate the cell grid about Z`},{label:`Grade`,icon:`grade`,step:`{d}.grade("z", cell_end=12)`,title:`Grade cell size along an axis`},{label:`Region`,icon:`region`,step:`{d}.region(box(center=(0, 0, 0), size=(10, 10, 10)), "preserve")`,title:`A rule inside a shape: preserve, exclude, reinforce…`},{label:`Joints`,icon:`joints`,step:`{d}.joints(fillet=0.5)`,title:`Node fillets for strut lattices`},{label:`Drain holes`,icon:`holes`,step:`{d}.drain_holes(diameter=2.5)`,title:`Powder or resin drain holes through the shell`}]},{name:`Mesh`,buttons:[{label:`Resolution`,icon:`quality`,step:`{d}.quality("fine")`,title:`Sampling resolution: draft, balanced or fine`},{label:`Loose bodies`,icon:`loose`,step:`{d}.remove_loose_pieces()`,title:`Remove pieces not connected to the main body`}]},{name:`Settings`,buttons:[{label:`Lattice`,icon:`settings`,panel:`geometry`,title:`All lattice settings`},{label:`Placement`,icon:`settings`,panel:`placement`,title:`Layout, cell size, rotation and phase`},{label:`Regions`,icon:`settings`,panel:`regions`,title:`Shell and region settings`}]}]},{name:`Fields`,groups:[{name:`Thickness from`,buttons:[{label:`Surface`,icon:`field`,step:`{d}.fields(surface_field(range=(0, 5), thickness=(1.5, 0.8)))`,title:`Thickness ramps with distance from the surface`},{label:`Point`,icon:`point`,step:`{d}.fields(point_field((0, 0, 0), range=(0, 10), thickness=(1.5, 0.8)))`,title:`Thickness ramps with distance from a point`},{label:`Line`,icon:`line`,step:`{d}.fields(line_field((0, 0, -10), (0, 0, 10), range=(0, 10), thickness=(1.5, 0.8)))`,title:`Thickness ramps with distance from a line`},{label:`Axis`,icon:`axis`,step:`{d}.fields(axis_field("z", range=(-15, 15), thickness=(0.8, 1.5)))`,title:`Thickness ramps along X, Y or Z`}]},{name:`Field values`,buttons:[{label:`Field ramp`,icon:`axis`,step:`{d}.thickness(ramp(coordinate("z"), range=(-15, 15), to=(0.6, 1.4)))`,title:`Thickness as a field expression (here a ramp along Z), any maths on fields`},{label:`Noise`,icon:`foam`,step:`{d}.thickness(1 + 0.3 * noise(scale=10, seed=1))`,title:`Thickness varied by seeded smooth noise`},{label:`Gyroid field`,icon:`gyroid`,step:`{n:body} = solid(gyroid(cell=10).abs() - 0.5) & {b}`,title:`A 1 mm gyroid sheet as a body, cut to the body`}]},{name:`Analysis`,buttons:[{label:`From analysis`,icon:`analysis`,step:`{d}.thickness_from_analysis(minimum=0.5, maximum=1.5)`,title:`Thickness from strain energy density (run an analysis first)`}]},{name:`Settings`,buttons:[{label:`Fields`,icon:`settings`,panel:`variation`,title:`Thickness field stack and grading`}]}]},{name:`Analyse`,groups:[{name:`Set up`,buttons:[{label:`Load case`,icon:`load`,step:`load_case(fixed=faces("fixed"), loaded=faces("loaded"), force=(0, 0, -100))`,title:`Fixed faces, loaded faces and force (N). Make the two selections in the Step panel`},{label:`Select faces`,icon:`fix`,selection:!0,title:`Pick faces in the view as a named selection`}]},{name:`Solve`,buttons:[{label:`Static`,icon:`run`,step:`analysis = analyse()`,title:`Linear static analysis on voxels`}]},{name:`Settings`,buttons:[{label:`Loads`,icon:`settings`,panel:`loads`,title:`Load case and analysis settings`},{label:`Density`,icon:`settings`,panel:`analysis`,title:`Density targets, field probe and slices`}]}]},{name:`Output`,groups:[{name:`Build`,buttons:[{label:`Show`,icon:`show`,step:`show({d})`,title:`Put the design in the panels and preview, without building`},{label:`Build`,icon:`build`,step:`result = build({d})`,title:`Generate the mesh`}]},{name:`Export`,buttons:[{label:`STL step`,icon:`export`,step:`export("stl")`,title:`Add an export step (STL) to the history`},{label:`3MF step`,icon:`export`,step:`export("3mf")`,title:`Add an export step (3MF) to the history`},{label:`Export now`,icon:`export`,press:`export`,title:`Export the current mesh (Ctrl+E)`}]},{name:`Review`,buttons:[{label:`Results`,icon:`results`,tab:`results`,title:`Density, mesh checks, material and export`},{label:`Process`,icon:`settings`,tab:`results`,scrollTo:`process-card`,title:`Choose and edit process limits for this project`},{label:`Overhangs`,icon:`results`,tab:`results`,scrollTo:`check-overhang`,fallback:`review-export`,title:`Review the export first, then check where it may need supports`},{label:`Walls`,icon:`results`,tab:`results`,scrollTo:`check-walls`,fallback:`review-export`,title:`Review the export first, then measure wall thickness`},{label:`Pockets`,icon:`results`,tab:`results`,scrollTo:`check-trapped`,fallback:`review-export`,title:`Review the export first, then check for trapped powder or resin`},{label:`Tools`,icon:`settings`,panel:`tools`,title:`Quad skins, volume warp, presets and sweeps`}]}]}],$h=`simplicit.ribbon.tab`;function eg(e,t){for(let n=1;;n++)if(!RegExp(`^\\s*${t}${n}\\s*=`,`m`).test(e))return`${t}${n}`}function tg(e,t,n=`design`){return e.replaceAll(`{d}`,n).replaceAll(`{b}`,ng(t)).replace(/\{n:(\w+)\}/g,(e,n)=>eg(t,n))}function ng(e){let t=/^(\w+)\s*=\s*(?:.*\b(?:import_part|part_body|rounded_box|cone|capsule|torus|clearance|solid)\(|.*\.(?:union|subtract|intersect|offset|move|shell|thicken|rotate|scale|mirror|array|polar_array|twist|remap_cylindrical|remap_spherical)\(|.*[+&-]\s*(?:box|sphere|cylinder)\()/gm,n=null;for(let r of e.matchAll(t))n=r[1];return n??`body1`}function rg({addStep:e,openPanel:t,showInspectorTab:n,press:r,newSelectionStep:i}){let a=document.getElementById(`ribbon-tabs`),o=document.getElementById(`ribbon-groups`);if(!a||!o)return null;let s=Qh[1].name;try{s=localStorage.getItem($h)||s}catch{}Qh.some(e=>e.name===s)||(s=Qh[0].name);function c(){a.replaceChildren(...Qh.map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.role=`tab`,t.id=`ribbon-tab-${e.name.toLowerCase()}`,t.textContent=e.name,t.setAttribute(`aria-selected`,String(e.name===s)),t.tabIndex=e.name===s?0:-1,t.addEventListener(`click`,()=>{s=e.name;try{localStorage.setItem($h,s)}catch{}c()}),t.addEventListener(`keydown`,e=>{[`ArrowLeft`,`ArrowRight`].includes(e.key)&&(s=Qh[(Qh.findIndex(e=>e.name===s)+(e.key===`ArrowRight`?1:Qh.length-1))%Qh.length].name,c(),a.querySelector(`[aria-selected=true]`)?.focus())}),t}));let l=Qh.find(e=>e.name===s);o.setAttribute(`aria-labelledby`,`ribbon-tab-${s.toLowerCase()}`),o.replaceChildren(...l.groups.map(a=>{let o=document.createElement(`div`);o.className=`ribbon-group`,o.role=`group`,o.setAttribute(`aria-label`,a.name);let s=document.createElement(`div`);s.className=`ribbon-buttons`;for(let o of a.buttons){let a=document.createElement(`button`);a.type=`button`,a.className=`ribbon-button`,a.dataset.ribbon=`${l.name}/${o.label}`,a.title=o.title??(o.step?`Add a step: ${o.step.replace(/\{[^}]*\}/g,`…`)}`:o.label),a.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Zh[o.icon]??Zh.settings}"/></svg>`,a.append(Object.assign(document.createElement(`span`),{textContent:o.label})),a.addEventListener(`click`,()=>{if(o.selection&&i?.(),o.step&&e(o.step),o.panel&&!o.step&&t(o.panel),o.press&&r(o.press),o.tab&&n(o.tab),o.scrollTo){let e=document.getElementById(o.scrollTo);(e?.disabled?document.getElementById(o.fallback):e)?.scrollIntoView({block:`center`})}}),s.append(a)}let c=document.createElement(`div`);return c.className=`ribbon-group-label`,c.textContent=a.name,o.append(s,c),o}))}return c(),{render:c,get tab(){return s}}}function ig(e,{onChange:t,onRename:n}){let r=[],i=null,a=new Map,o=null,s=[],c=null,l=e=>r.find(t=>t.name===e);async function u(){let t=e.partPositions();if(!t)return a=new Map,o=null,a;if(o===t&&r.every(e=>a.has(e.name)))return a;let{faces:n}=await e.faceSegmentation();if(e.partPositions()!==t)return u();let i=e.partSpan(),s=new Map;for(let e of r)s.set(e.name,Ls(e,n,i));return a=s,o=t,a}async function d(t){let n=l(t);n||f(r.length?`there is no selection named "${t}". The selections are ${r.map(e=>`"${e.name}"`).join(`, `)}`:`there is no selection named "${t}". Make one with + New selection in the Step panel, or Part → Faces in the ribbon`),n.refs.length||f(`the selection "${t}" has no faces yet. Press its Pick button and click faces in the view`);let i=(await u()).get(t);i.lost&&f(`the selection "${t}" was lost: ${i.lost} of its ${n.refs.length} faces could not be found on this part. Press its Pick button (shown as "lost, re-pick") and click the faces again`);let a=e.stepFaces();return{ids:i.faces,ranges:a?.length?i.faces.map(e=>[a[e].first,a[e].last]):null}}function f(e){throw Error(e)}function p(){a=new Map,o=null,t(),w(),x()}function m(e=Rs(r)){let t=As[r.length%As.length];return r.push({name:e,color:t,refs:[]}),p(),e}function h(e){i?.name===e&&b(),r=r.filter(t=>t.name!==e),p()}function g(t,r){r=r.trim();let a=l(t);return!a||!r||r===t?!1:l(r)?(e.showNotice(`A selection called "${r}" already exists.`,!0),!1):(a.name=r,i?.name===t&&(i.name=r),n(t,r),p(),!0)}async function _(t){let n=l(t);if(!n)return;let r=i?.name===t;if(e.stopOtherPicks(),r)return;let a=e.viewer();if(!a||!e.partPositions()){e.showNotice(`Open a part first.`,!0);return}let o;try{e.showNotice(`Finding faces…`),o=await e.faceSegmentation()}catch(t){e.showNotice(t.message,!0);return}let s=Ls(n,o.faces,e.partSpan());i={name:t,faces:new Set(s.faces),segmentation:o,positions:e.partPositions()},document.querySelector(`[data-view="source"]`)?.click(),v(),a.setAnchorPick((e,t)=>{let n=i?.segmentation.tags[t];n!==void 0&&(i.faces.has(n)?i.faces.delete(n):i.faces.add(n),y(),v())}),w(),x()}function v(){if(!i)return;let t=i.faces.size;e.showNotice(`Picking "${i.name}": click faces to add or remove them (${t} face${t===1?``:`s`}). Press Done or Escape to finish.`)}function y(){let e=l(i.name);e&&(e.refs=[...i.faces].sort((e,t)=>e-t).map(e=>Ps(i.segmentation.faces[e])),a.set(e.name,{faces:[...i.faces].sort((e,t)=>e-t),lost:0}),o=i.positions,t(),w(),x())}function b(){i&&(i=null,e.viewer()?.setAnchorPick(null),e.clearNotice(),w(),x())}async function x(){let t=e.viewer(),n=e.partPositions();if(!t)return;let r=i?[i.name]:s;if(!n||!r.length){t.setSelectionFaces?.();return}let a,o;try{a=i?.segmentation??await e.faceSegmentation(),o=i?null:await u()}catch{t.setSelectionFaces?.();return}e.partPositions()===n&&t.setSelectionFaces?.(r.map(e=>l(e)).filter(Boolean).map(e=>({color:e.color,positions:Ud(n,a.tags,i?.name===e.name?[...i.faces]:o.get(e.name)?.faces??[])})))}function S(e){let t=e.filter(e=>l(e));t.join(`
`)!==s.join(`
`)&&(s=t,x())}function C(e){return c=document.createElement(`section`),c.className=`step-section step-selections`,c.dataset.code=e??``,T(),c}function w(){c?.isConnected&&T()}async function T(){let t=c,n=document.createElement(`div`);n.className=`step-label`,n.textContent=`Named selections`;let i=Bs(t.dataset.code),a=r.map(e=>E(e,i.includes(e.name))),o=i.filter(e=>!l(e)).map(e=>{let t=document.createElement(`div`);t.className=`selection-row`;let n=document.createElement(`span`);n.className=`selection-name warn`,n.textContent=`"${e}" · not made yet`;let r=document.createElement(`button`);return r.type=`button`,r.className=`secondary`,r.textContent=`Make`,r.addEventListener(`click`,()=>{m(e),_(e)}),t.append(Object.assign(document.createElement(`span`),{className:`swatch`}),n,r),t}),s=document.createElement(`button`);s.type=`button`,s.className=`selection-add`,s.id=`selection-add`,s.textContent=`+ New selection from the view`,s.addEventListener(`click`,()=>_(m()));let d=document.createElement(`p`);if(d.className=`micro`,d.textContent=r.length?`Use a selection in the code with faces("name"), for example load_case(fixed=faces("bolt faces"), …) or shell(1, faces=faces("top")).`:`Pick faces in the view and give them a name; the code refers to them with faces("name"), and they are found again when the part changes.`,t.replaceChildren(n,...a,...o,s,d),r.some(e=>e.refs.length)&&e.partPositions()){try{await u()}catch{return}if(t===c)for(let e of t.querySelectorAll(`[data-selection]`))D(e)}}function E(e,t){let n=document.createElement(`div`);n.className=`selection-row`,n.dataset.selection=e.name;let r=document.createElement(`span`);r.className=`swatch`,r.style.background=e.color;let a=document.createElement(`input`);a.className=`selection-name`,a.value=e.name,a.setAttribute(`aria-label`,`Name of selection ${e.name}`),a.addEventListener(`keydown`,t=>{t.key===`Enter`&&a.blur(),t.key===`Escape`&&(a.value=e.name,a.blur())}),a.addEventListener(`change`,()=>{g(e.name,a.value)||(a.value=e.name)});let o=document.createElement(`span`);o.className=`selection-status`;let s=document.createElement(`button`);s.type=`button`,s.className=`secondary selection-pick`;let c=i?.name===e.name;s.textContent=c?`Done`:`Pick`,s.setAttribute(`aria-pressed`,String(c)),s.setAttribute(`aria-label`,`${c?`Done picking`:`Pick faces for`} ${e.name}`),s.addEventListener(`click`,()=>c?b():_(e.name));let l=document.createElement(`button`);return l.type=`button`,l.className=`text-button selection-delete`,l.textContent=`✕`,l.title=t?`Delete this selection (the code still uses it)`:`Delete this selection`,l.setAttribute(`aria-label`,`Delete selection ${e.name}`),l.addEventListener(`click`,()=>h(e.name)),n.append(r,a,o,s,l),t&&n.classList.add(`used`),D(n),n}function D(e){let t=l(e.dataset.selection);if(!t)return;let n=e.querySelector(`.selection-status`),r=e.querySelector(`.selection-pick`),o=i?.name===t.name?i.faces.size:null,s=a.get(t.name),c=o===null&&s?.lost>0,u=o??(s?s.faces.length:t.refs.length);n.textContent=!t.refs.length&&o===null?`no faces`:c?`lost, re-pick`:`${u} face${u===1?``:`s`}`,n.classList.toggle(`warn`,c||!t.refs.length&&o===null),e.classList.toggle(`lost`,c),r.classList.toggle(`warn`,c)}return{get list(){return r},load(e){b(),r=zs(structuredClone(e??[])),p()},toJSON:()=>structuredClone(r),add:m,remove:h,rename:g,startPicking:_,stopPicking:b,forScript:d,renderSection:C,highlight:S,resolveAll:u,get picking(){return i?.name??null},partChanged(){b(),a=new Map,o=null,w(),x()}}}function ag(e){return Number.isInteger(e)?String(e):e===1/0?`math.inf`:String(Number(e.toPrecision(12)))}function og(e,{tuples:t=!1}={}){if(e==null)return`None`;if(e===!0)return`True`;if(e===!1)return`False`;if(typeof e==`number`)return ag(e);if(typeof e==`string`)return JSON.stringify(e);if(Array.isArray(e)){let n=e.map(e=>og(e,{tuples:t})).join(`, `);return t?`(${n}${e.length===1?`,`:``})`:`[${n}]`}return`{${Object.entries(e).map(([e,n])=>`${JSON.stringify(e)}: ${og(n,{tuples:t})}`).join(`, `)}}`}var sg=e=>og(e,{tuples:!0}),cg=e=>JSON.stringify(e.replaceAll(`-`,`_`)),lg=e=>e.filter(Boolean).join(`, `),ug=/^(-?\d+(\.\d+)?(e[+-]?\d+)?|math\.inf)$/,dg=e=>{let t=e.filter(Boolean);return t.length<2||t.every(e=>ug.test(e))?t.join(`, `):`\n    ${t.join(`,
    `)}\n`},W=(e,t,n)=>t===void 0||t===n?``:`${e}=${og(t,{tuples:!0})}`;function fg(e,t,n){let r=[`range=${sg(e.range)}`,`thickness=${sg(e.thickness)}`,e.curve&&e.curve!==`linear`?`curve=${JSON.stringify(e.curve)}`:``,t&&e.combine&&e.combine!==`max`?`combine=${JSON.stringify(e.combine)}`:``];switch(e.source){case`surface`:return`surface_field(${lg(r)})`;case`point`:return`point_field(${lg([sg(e.point),...r])})`;case`line`:return`line_field(${lg([sg(e.point),sg(e.end),...r])})`;case`axis`:return`axis_field(${lg([JSON.stringify(e.axis),...r])})`;case`data`:return`data_field(${lg([n(`${gg(e.data?.name)}-data`,_g(e.data??{})),...r])})`}return null}function pg(e){let[t,n,r]=e.size;return e.shape===`sphere`?`sphere(${sg(e.center)}, ${ag(t/2)})`:e.shape===`cylinder`?`cylinder(${sg(e.center)}, ${ag(t/2)}, ${ag(n)})`:`box(${sg(e.center)}, ${t===n&&n===r?ag(t):sg(e.size)})`}function mg(e){let t=e.mode===`reinforce`?[W(`thickness`,e.thickness)]:e.mode===`thickness`?[W(`change`,e.delta),W(`band`,e.band)]:e.mode===`lattice`?[W(`cell`,e.cell),W(`band`,e.band)]:[];return`.region(${dg([pg(e),JSON.stringify(e.mode),...t])})`}function hg(e){return(t,n)=>{let r=JSON.stringify(n),i=`${t}.json`;for(let n=2;e[i]!==void 0&&e[i]!==r;n++)i=`${t}-${n}.json`;return e[i]=r,JSON.stringify(i)}}var gg=e=>String(e??`data`).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``).slice(0,40)||`data`,_g=({sourceCenter:e,...t})=>t;function vg(e,t={}){let n=hg(t),r=[],i=(e,t)=>r.push({keys:e,text:t}),a={...e},o=e=>{let t=a[e];return delete a[e],t},s=!1,c;if(e.stochastic){let t={...e.stochastic},n=e=>{let n=t[e];return delete t[e],n},a=e.pattern.replaceAll(`-`,`_`),l=n(`minimumSpacing`),u=n(`maximumSpacing`),d=n(`diameter`),f=n(`endDiameter`);c=`${a}(${dg([W(`spacing`,l),u===l?``:W(`end_spacing`,u),W(`diameter`,d),f===d?``:W(`end_diameter`,f),W(`seed`,n(`seed`)),W(`min_length`,n(`minimumLength`),0),W(`largest_only`,n(`largestComponent`),!1),W(`connect_boundary`,n(`connectBoundary`),!1),W(`surface_seeds`,n(`surfaceSeeds`),!1),...e.pattern===`foam`&&t.foam?[W(`connections`,t.foam.connections,4),W(`direction`,t.foam.direction,`z`),W(`influence`,t.foam.influence,.5)]:[],...e.pattern===`branched`&&t.branches?[W(`direction`,t.branches.direction,`z`),W(`influence`,t.branches.influence,.5)]:[]])})`,e.pattern===`foam`&&n(`foam`),e.pattern===`branched`&&n(`branches`);let p=n(`diameterOverride`);p&&i([`stochastic`],`.short_beams(${ag(p.diameter)}, ${ag(p.maximumLength)})`);let m=n(`joints`);m&&i([`stochastic`],`.joints(${dg([W(`fillet`,m.fillet),W(`scale`,m.nodeScale)])})`);let h=n(`quality`),g=n(`sampleSpacing`);return g===void 0?h&&h!==`balanced`&&i([`stochastic`],`.quality(${JSON.stringify(h)})`):i([`stochastic`],`.sample_spacing(${ag(g)})`),o(`pattern`),o(`stochastic`),Object.keys(t).length&&i([`stochastic`],`.set(stochastic=${og({...e.stochastic})})`),{head:c,calls:r,needsImported:s,stochastic:!0}}let l=Fd(e.pattern),u=o(`pattern`),d=o(`cell`),f=o(`thickness`),p=[l.surface?``:`cell=${ag(d)}`,l.solid?``:`thickness=${ag(f)}`],m=o(`customCell`),h=o(`faceCell`),g=o(`solidCell`);u===`custom`&&m?c=`custom_cell(${dg([n(`strut-cell`,m),...p])})`:u===`custom-face`&&h?c=`face_cell(${dg([n(`face-cell`,h),...p])})`:u===`custom-solid`&&g?c=`solid_cell(${dg([n(`solid-cell`,g),...p])})`:(c=`lattice(${dg([cg(u),...p])})`,(m||h||g)&&i([`customCell`,`faceCell`,`solidCell`],`.set(${lg([m&&`customCell=${og(m)}`,h&&`faceCell=${og(h)}`,g&&`solidCell=${og(g)}`])})`));let _=o(`cellDimensions`);_&&i([`cellDimensions`,`cell`],`.spacing(${_.map(ag).join(`, `)})`);let v=o(`rotationZ`);v&&i([`rotationZ`],`.rotate(${ag(v)})`);let y=o(`phase`);y?.some(Boolean)&&i([`phase`],`.phase(${dg([`x`,`y`,`z`].map((e,t)=>y[t]?`${e}=${ag(y[t])}`:``))})`);let b=o(`anchor`),x=o(`anchorPoint`);b===`custom`?i([`anchor`,`anchorPoint`],`.anchor(${sg(x)})`):b&&b!==`min`&&i([`anchor`,`anchorPoint`],`.anchor(${JSON.stringify(b)})`);let S=o(`gradient`),C=o(`cellEnd`),w=o(`thicknessEnd`);S&&S!==`none`&&i([`gradient`,`cellEnd`,`thicknessEnd`],`.grade(${dg([JSON.stringify(S),C===d?``:W(`cell_end`,C),w===f?``:W(`thickness_end`,w)])})`);let T=o(`tpmsOffset`),E=o(`tpmsOffsetGrade`);(T||E)&&i([`tpmsOffset`,`tpmsOffsetGrade`],`.level(${dg([ag(T??0),E?W(`end`,E.end):``,E?W(`axis`,E.axis):``])})`);for(let e of[`cylindrical`,`spherical`]){let t=o(e);t&&i([e],`.${e}(${dg([W(`center`,t.center),W(`sectors`,t.sectors),W(`bore`,t.bore),W(`axial`,t.axial),W(`straight`,t.straight),W(`bands`,t.bands),W(`polar_cutoff`,t.polarCutoff)])})`)}let D=o(`thicknessFields`);if(D){let e=D.layers.find(e=>e.data?.analysis)?.data.analysis,t=D.layers.filter(e=>!e.data?.analysis);if(t.length){let e=t.map((e,t)=>fg(e,t,n)),r=[D.minimum===.1?``:W(`minimum`,D.minimum),W(`maximum`,D.maximum)];i([`thicknessFields`],`.fields(\n    ${[...e,...r.filter(Boolean)].join(`,
    `)},\n)`)}e&&i([`thicknessFields`],`.thickness_from_analysis(${dg([W(`minimum`,e.minimum),W(`maximum`,e.maximum),e.strength===.5?``:W(`strength`,e.strength),e.mode===`volume`?W(`volume`,e.target):``,e.mode===`mass`?W(`mass`,e.target):``,e.mode===`mass`?W(`density`,e.materialDensity):``])})`)}let O=o(`csvThickness`);O&&i([`csvThickness`],`.csv_thickness(${n(`thickness-grid`,_g(O))})`);let k=o(`radialThickness`);if(k){let e=k.surface?[`surface=True`]:k.faces?[`faces=chosen_faces()`]:k.path?[W(`path`,k.path),k.smooth?`smooth=True`:``]:[W(`point`,k.center),W(`end`,k.end)];i([`radialThickness`],`.distance_grade(${dg([W(`outer`,k.outer),W(`radius`,k.radius),...e,k.target?W(`target`,k.target):``,W(`minimum`,k.minimum),W(`maximum`,k.maximum),k.ramp?`ramp=${og(k.ramp,{tuples:!0})}`:``])})`)}let A=o(`shell`),ee=o(`shellCoverage`),j=o(`cavityShell`),te=o(`shellFaces`),ne=o(`shellBlend`);A&&i([`shell`,`shellCoverage`,`cavityShell`,`shellFaces`,`shellBlend`],`.shell(${dg([ag(A),ee&&ee!==`all`&&ee!==`faces`&&ee!==`separate`?W(`coverage`,ee):``,ee===`separate`?W(`cavity`,j):``,ee===`faces`&&te?`faces=chosen_faces()`:``,W(`blend`,ne)])})`);for(let e of o(`regions`)??[])e.shape===`mesh`?s=!0:r.push({keys:[`regions`],text:mg(e),region:e});let M=o(`attachment`);M&&i([`attachment`],`.attach(${dg([`band=${ag(M.band)}`,`extra=${ag(M.extraThickness)}`])})`);let N=o(`strutJoints`);N&&i([`strutJoints`],`.joints(${dg([W(`fillet`,N.fillet),W(`scale`,N.nodeScale)])})`);let P=o(`featureEdges`);P&&i([`featureEdges`],`.edge_struts(${dg([`angle=${ag(P.angle)}`,`diameter=${ag(P.diameter)}`])})`),o(`removeLoosePieces`)&&i([`removeLoosePieces`],`.remove_loose_pieces()`),o(`surfaceTies`)&&i([`surfaceTies`],`.surface_ties()`),o(`sharpEdges`)===!1&&i([`sharpEdges`],`.sharp_edges(False)`);let re=o(`mesher`),ie=o(`meshTolerance`),ae=o(`meshMinFeature`),oe=o(`quality`),se=o(`sampleSpacing`),ce=[`mesher`,`meshTolerance`,`meshMinFeature`,`quality`,`sampleSpacing`];re===`webgpu-tolerance`?i(ce,`.mesher(${dg([`"webgpu-tolerance"`,W(`tolerance`,ie),W(`min_feature`,ae)])})`):(se===void 0?oe&&oe!==`balanced`&&i(ce,`.quality(${JSON.stringify(oe)})`):i(ce,`.sample_spacing(${ag(se)})`),re&&re!==`standard`&&i(ce,`.mesher(${JSON.stringify(re)})`));for(let[e,t]of Object.entries(a))t!==void 0&&i([e],`.set(${e}=${og(t)})`);return s&&r.unshift({keys:[`regions`],text:`.keep_imported()`,imported:!0}),{head:c,calls:r,needsImported:s,stochastic:!1}}function yg(e,t){return t.length?`(${e}\n    ${t.map(e=>e.replaceAll(`
`,`
    `)).join(`
    `)}\n)`:``}function bg(e,{partName:t,files:n={},study:r}={}){let i=[`# Made from the design in the panels`+(t?` (part: ${t})`:``)+`.`,`# Change it here, then press Run. Lengths are in mm, measured from the part centre.`,``],a=xg(r,e);a.length&&i.push(...a,``);let{head:o,calls:s,needsImported:c}=vg(e,n);return i.push(`design = ${o}`),c&&i.splice(2,0,`# keep_imported() takes the STL regions from the panels.`),s.length&&i.push(yg(`design`,s.map(e=>e.text))),i.push(``,`result = build(design)`,`print(f"{result.triangles:,} triangles, {result.volume:,.0f} mm³")`),i.join(`
`)+`
`}function xg(e,t){let n=e?.loadCase;if(!n)return[];let r=t?.thicknessFields?.layers.some(e=>e.data?.analysis),i=[`load_case(${dg([`fixed=${og(n.held)}`,`loaded=${og(n.loaded)}`,`force=${sg(n.force)}`,n.youngsModulus===2e3?``:W(`modulus`,n.youngsModulus),n.poissonRatio===.35?``:W(`poisson`,n.poissonRatio),W(`face_angle`,n.faceAngle,30),W(`spacing`,n.spacing)])})`];return(e.analysed||r)&&i.push(`analysis = analyse()`,`print(f"Analysed: largest displacement {analysis.largest_displacement:.4g} mm")`),i}var Sg=e=>JSON.stringify(e,(e,t)=>t&&typeof t==`object`&&!Array.isArray(t)&&!ArrayBuffer.isView(t)?Object.fromEntries(Object.keys(t).sort().filter(e=>t[e]!==void 0).map(e=>[e,t[e]])):ArrayBuffer.isView(t)?Array.from(t):t),Cg=(e,t)=>Sg(e)===Sg(t);function wg(e,t){return[...new Set([...Object.keys(e),...Object.keys(t)])].filter(n=>Sg(e[n])!==Sg(t[n]))}var Tg=[[e=>e.gradient&&e.gradient!==`none`,`.grade(None)`],[e=>e.tpmsOffset||e.tpmsOffsetGrade,`.level(0)`],[e=>e.cylindrical,`.cylindrical(None)`],[e=>e.spherical,`.spherical(None)`],[e=>e.thicknessFields,`.fields()`],[e=>e.csvThickness,`.csv_thickness(None)`],[e=>e.radialThickness,`.set(radialThickness=None)`],[e=>e.shell,`.no_shell()`],[e=>e.attachment,`.attach(0)`],[e=>e.strutJoints,`.joints()`],[e=>e.featureEdges,`.edge_struts(0)`],[e=>e.removeLoosePieces,`.remove_loose_pieces(False)`],[e=>e.surfaceTies,`.surface_ties(False)`],[e=>e.sharpEdges===!1,`.sharp_edges()`],[e=>e.rotationZ,`.rotate(0)`],[e=>e.phase?.some(Boolean),`.phase()`],[e=>e.anchor&&e.anchor!==`min`,`.anchor("min")`],[e=>e.mesher&&e.mesher!==`standard`,`.mesher("standard")`],[e=>e.sampleSpacing!==void 0||e.quality&&e.quality!==`balanced`,`.quality("balanced")`]],Eg=[`pattern`,`cell`,`thickness`,`customCell`,`faceCell`,`solidCell`],Dg=e=>JSON.stringify(e.replaceAll(`-`,`_`)),Og=(e,t)=>t.length===1&&(t[0].includes(`
`)||t[0].length<70)?`${e}${t[0]}`:yg(e,t);function kg(e,t,n){let{head:r,calls:i}=vg(t,n);return[`${e} = ${r}`,yg(e,i.map(e=>e.text))].filter(Boolean).join(`
`)}function Ag(e,t,n,r){if(e.stochastic||t.stochastic||n.some(e=>[`customCell`,`faceCell`,`solidCell`].includes(e))||n.includes(`pattern`)&&[`custom`,`custom-face`,`custom-solid`].includes(t.pattern))return null;let{calls:i}=vg(t,r),a=[];n.includes(`pattern`)&&a.push(`.type(${Dg(t.pattern)})`),n.includes(`cell`)&&!t.cellDimensions&&a.push(`.spacing(${ag(t.cell)})`),n.includes(`thickness`)&&a.push(`.thickness(${ag(t.thickness)})`);for(let[n,r]of Tg)n(e)&&!n(t)&&a.push(r);e.cellDimensions&&!t.cellDimensions&&a.push(`.spacing(${ag(t.cell)})`);for(let e of i)e.keys[0]!==`regions`&&e.keys.some(e=>n.includes(e))&&!e.keys.every(e=>Eg.includes(e))&&a.push(e.text);if(n.includes(`regions`)){let n=e.regions??[],r=t.regions??[],o=n.length<=r.length&&n.every((e,t)=>Cg(e,r[t])),s=o?r.slice(n.length):r;o||a.push(`.clear_regions()`),s.some(e=>e.shape===`mesh`)&&a.push(`.keep_imported()`);for(let e of i)e.region&&s.includes(e.region)&&a.push(e.text)}return a}async function jg(e,t,n,{files:r,partCenter:i,chosenFaces:a,graded:o}){let s=null,c=new cp({globals:Rh({getSettings:()=>structuredClone(e),applySettings:async e=>(s=e,{ignored:[]}),readFile:e=>r[e]===void 0?void 0:{name:e,text:r[e]},partCenter:()=>i,chosenFaces:()=>a??[],...o?{gradeFromAnalysis:async()=>({layer:structuredClone(o)})}:{},log:()=>{}}),maxSteps:2e5});try{await c.run(`${t} = current_design()\n${n}\nshow(${t})\n`)}catch{return null}return s}async function Mg(e,t,{variable:n=`design`,files:r={},partCenter:i=null,chosenFaces:a}={}){let o=wg(e,t);if(!o.length)return``;let s=t.thicknessFields?.layers.find(e=>e.data?.analysis),c={files:r,partCenter:i,chosenFaces:a,graded:s&&{...s,data:(({sourceCenter:e,...t})=>t)(s.data)}},l=Ag(e,t,o,r);if(l){let r=Og(n,l),i=r?await jg(e,n,r,c):e;if(i&&!Cg(i,t)){let a=wg(i,t).map(e=>`.set(${e}=${t[e]===void 0?`None`:og(t[e])})`);r=Og(n,[...l,...a]),i=await jg(e,n,r,c)}if(i&&Cg(i,t))return r}return kg(n,t,r)}var Ng=[{id:`basics`,title:`Gyroid with an outer skin`,code:`# A gyroid sheet lattice inside the part, with a solid outer skin.
# Lengths are in mm. Press Run (Ctrl+Enter).

design = lattice("gyroid", cell=8, thickness=0.8)
design.shell(1.2)          # solid skin, 1.2 mm thick
design.rotate(15)          # turn the cells 15° about Z

result = build(design)
print(f"{result.triangles:,} triangles, {result.density:.1%} solid")
`},{id:`fields`,title:`Thicker near the surface (fields)`,code:`# Thickness fields: walls are 1.6 mm at the surface and thin to 0.6 mm
# 6 mm inside, and grow again towards the top of the part.

design = lattice("diamond", cell=7, thickness=1)
design.fields(
    surface_field(range=(0, 6), thickness=(1.6, 0.6), curve="smooth"),
    axis_field("z", range=(0, 30), thickness=(0.6, 1.4), combine="max"),
    minimum=0.4,
)
design.shell(1)
build(design)
`},{id:`sweep`,title:`Find the thickness for a target density`,code:`# Builds a few thicknesses quickly, then estimates the thickness that
# gives the target density (straight line between the two nearest results)
# and builds that one. Loops like this replace a parameter sweep.
# Draft builds are quick but a little less exact, so the final build can
# land a point or two away from the target.

target = 0.30   # 30 % solid

def density_at(t):
    design = lattice("gyroid", cell=8, thickness=t).quality("draft")
    return build(design).density

tried = [(t, density_at(t)) for t in [0.6, 1.0, 1.4]]
for t, d in tried:
    print(f"thickness {t} mm -> {d:.1%}")

# The two results either side of the target.
(t0, d0), (t1, d1) = [(a, b) for a, b in zip(tried, tried[1:]) if a[1] <= target <= b[1]][0]
best = t0 + (target - d0) * (t1 - t0) / (d1 - d0)
print(f"estimated {best:.2f} mm for {target:.0%}")

result = build(lattice("gyroid", cell=8, thickness=round(best, 2)))
print(f"built: {result.density:.1%}")
`},{id:`struts`,title:`Strut lattice with joints and a window`,code:`# Octet truss with filleted joints, struts along the part's sharp edges,
# a solid pad kept in one corner and a round window cut through the middle.

design = lattice("octet", cell=6, thickness=0.9)
design.joints(fillet=0.4, scale=1.3)
design.edge_struts(angle=30, diameter=1.2)
design.region(box((10, 10, -10), 8), "preserve")
design.region(cylinder((0, 0, 0), 6, 40), "exclude")
design.remove_loose_pieces()
build(design)
`},{id:`body`,title:`Rounded part with a Voronoi foam`,code:`# Shape the part first (round its edges), then fill it with a
# Voronoi foam whose cells grow from 3 mm to 6 mm.

load_sample()
shape_part(round_edges=4, detail="coarse")
print("part size:", part().size)

foam = voronoi(spacing=3, end_spacing=6, diameter=0.7, seed=4)
foam.joints(scale=1.4)
build(foam)
`},{id:`functions`,title:`Reusable functions`,code:`# Functions keep a design tidy and let you reuse it.

def skinned(kind, cell, wall, skin=1.0):
    """A lattice with a skin and thicker walls near the surface."""
    d = lattice(kind, cell=cell, thickness=wall)
    d.shell(skin)
    d.fields(surface_field(range=(0, cell), thickness=(wall * 1.5, wall)))
    return d

for kind in ["gyroid", "primitive"]:
    r = build(skinned(kind, cell=8, wall=0.8))
    print(kind, f"{r.volume:,.0f} mm³")
`}],Pg=`simplicit-script`,Fg=`simplicit-script-state`,Ig=`# Changed in the panels, not run yet:`,Lg=`# (end of panel changes)`,Rg=e=>document.getElementById(e),zg=`print.range.len.min.max.sum.abs.round.int.float.str.list.tuple.dict.enumerate.zip.sorted.reversed.any.all.map.filter.bool.repr.isinstance.pow`.split(`.`),Bg=`lattice.voronoi.surface_voronoi.delaunay.foam.branched.current_design.surface_field.point_field.line_field.axis_field.data_field.custom_cell.face_cell.solid_cell.box.sphere.cylinder.faces.chosen_faces.import_part.part_body.set_part.fill.show.build.export.load_sample.shape_part.restore_part.part.load_case.analyse.check_design`.split(`.`),Vg=/^(?:and|as|assert|break|continue|def|elif|else|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|while|True|False|None)$/,Hg=e=>e.replace(/[&<>]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`})[e]);function Ug(e){let t=/(#[^\n]*)|([rRfF]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\b\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?\b|\.\d+\b)|([A-Za-z_]\w*)(\s*\()?|([^#\w"'.]+|\.)/g,n=``,r,i=!1;for(;r=t.exec(e);){let[e,t,a,o,s,c,l]=r;if(t)n+=`<span class="tok-comment">${Hg(t)}</span>`;else if(a)n+=`<span class="tok-string">${Hg(a)}</span>`;else if(o)n+=`<span class="tok-number">${Hg(o)}</span>`;else if(s){let e=Vg.test(s)?`keyword`:i&&zh.includes(s)?`method`:Bg.includes(s)&&!i?`studio`:zg.includes(s)&&!i?`builtin`:c?`call`:``;n+=e?`<span class="tok-${e}">${Hg(s)}</span>`:Hg(s),c&&(n+=Hg(c))}else n+=Hg(l??e);i=e===`.`}return n+`
`}function Wg(e){let t;try{t=jf(e)}catch{return null}let n=null;for(let e of t){let t=e.type===`Expr`||e.type===`Assign`?e.value:null;if(t?.type!==`Call`||t.func.type!==`Name`||![`build`,`show`].includes(t.func.id))continue;let r=t.args[0]??t.keywords?.find(e=>(e.arg??e.name)===`design`)?.value;r?.type===`Name`&&(n={line:e.line,variable:r.id})}return n}function Gg(e,t,n){let r=e.split(`
`),i=r.indexOf(Ig),a=i<0?-1:r.indexOf(Lg,i),o=t?[Ig,...t.split(`
`),Lg]:[];if(i>=0&&a>=0)r.splice(i,a-i+1,...o);else if(!t)return e;else if(n)r.splice(n.line-1,0,...o);else{for(;r.length&&!r.at(-1).trim();)r.pop();r.push(``,...o,``)}return r.join(`
`)}function Kg(e,t){let n=e.split(`
`),r=n.indexOf(Ig);if(r<0)return e;n[r]=`# Changed in the panels (${t}):`;let i=n.indexOf(Lg,r);return i>=0&&n.splice(i,1),n.join(`
`)}function qg(e){ka({id:`script`,label:`History`,title:`History`,group:`model`,order:0,hint:`The design as steps of code, run top to bottom`,icon:`<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>`});let t=Rg(`script-editor`),n=Rg(`script-highlight`),r=Rg(`script-gutter`),i=Rg(`script-output`),a=Rg(`script-run`),o=Rg(`script-stop`),s=Rg(`script-follow`),c=null,l=new Map,u=null,d=null,f=null;function p(e){k.scheduleRefresh(),n.innerHTML=Ug(t.value);let i=t.value.split(`
`).length;r.innerHTML=Array.from({length:i},(t,n)=>`<span${n+1===e?` class="error-line"`:``}>${n+1}</span>`).join(``),m()}function m(){n.scrollTop=t.scrollTop,n.scrollLeft=t.scrollLeft,r.scrollTop=t.scrollTop}let h=null,g=()=>({code:t.value,files:[...l.values()],generated:t.value===u,follow:s.checked,selections:h?.toJSON()??[]}),_;function v({project:n=!0}={}){try{localStorage.setItem(Pg,t.value),localStorage.setItem(Fg,JSON.stringify(g()))}catch{}n&&(clearTimeout(_),_=setTimeout(()=>e.scriptChanged?.(),1500))}function y(){Rg(`script-file-list`).replaceChildren(...[...l.values()].map(e=>{let t=document.createElement(`li`),n=document.createElement(`span`);n.textContent=e.name,n.title=`${(Ys(e)/1024).toFixed(1)} kB${e.generated?` · written from the panels`:``}`;let r=document.createElement(`button`);return r.type=`button`,r.textContent=`✕`,r.setAttribute(`aria-label`,`Remove ${e.name}`),r.addEventListener(`click`,()=>{l.delete(e.name),y(),v()}),t.append(n,r),t}))}function b(e,{keepAdded:t=!1}={}){let n=new Map(t?[...l].filter(([,e])=>!e.generated):[]);for(let t of e)n.set(t.name,t);l=n,y()}function x(e){t.value=e,p(),v(),S()}function S(){i.replaceChildren(),i.hidden=!0}function C(e,t=``){i.hidden=!1;let n=document.createElement(`div`);t&&(n.className=`out-${t}`),n.textContent=e,i.append(n),i.scrollTop=i.scrollHeight}let w=e=>Object.entries(e).map(([e,t])=>({name:e,text:t,generated:!0}));function T(t=e.getSettings()){let n={},r=e.study?.(),i=bg(t,{partName:e.partInfo()?.name,files:n,study:r});b(w(n),{keepAdded:!0}),u=i,d=structuredClone(t),f=structuredClone(r??null),x(i)}let E=null;try{E=JSON.parse(localStorage.getItem(Fg)??`null`),E?.files&&Ws(E.files.map(({generated:e,...t})=>t))}catch{E=null}let D=null;try{D=localStorage.getItem(Pg)}catch{}t.value=E?.code??D??Ng[0].code,E?.generated&&(u=t.value),E?.follow===!1&&(s.checked=!1),b(E?.files??[]),h=ig(e,{onChange:()=>v(),onRename:(e,n)=>{let r=Vs(t.value,e,n);r!==t.value&&(t.value=r,p())}});try{E?.selections?.length&&h.load(E.selections)}catch{}function O(e){let n=t.value.split(`
`),r=n.slice(0,Math.max(0,e-1)).reduce((e,t)=>e+t.length+1,0);Fa(`script`),t.focus(),t.setSelectionRange(r,r+(n[e-1]?.length??0));let i=parseFloat(getComputedStyle(t).lineHeight)||18;t.scrollTop=Math.max(0,(e-4)*i),m()}let k=Xh({editor:t,highlight:Ug,showLine:O,selections:h,setCode:e=>{t.value=e,p(),v(),k.refresh()},run:()=>ie(),isRunning:()=>!!c});function A(e){let n=t.value,r=Wg(n),i=k.selectedStep,a=Ap(n,tg(e,n,r?.variable??/^(\w+)\s*=\s*(?:lattice|voronoi|surface_voronoi|delaunay|foam|branched|current_design|custom_cell|face_cell|solid_cell)\(/m.exec(n)?.[1]??`design`),i?{after:i.endLine}:r?{before:r.line}:{});t.value=a.code,p(),v(),Fa(`script`),k.setView(`steps`),k.select(a.line),Ia(`step`)}function ee(){let e=h.add();A(`{n:faces} = faces("${e}")`),h.startPicking(e)}rg({addStep:A,openPanel:Fa,showInspectorTab:Ia,newSelectionStep:ee,press:e=>{let t=Rg(e);t&&!t.disabled&&t.click()}}),Rg(`run-history`)?.addEventListener(`click`,()=>{Fa(`script`),ie()}),p(),Rg(`script-examples`).replaceChildren(new Option(`Examples…`,``),...Ng.map(e=>new Option(e.title,e.id))),Rg(`script-examples`).addEventListener(`change`,e=>{let n=Ng.find(t=>t.id===e.target.value);e.target.value=``,n&&(!t.value.trim()||t.value===n.code||te())&&(u=null,x(n.code))}),Rg(`script-from-design`).addEventListener(`click`,()=>{(!t.value.trim()||te())&&(T(),C(`Wrote the design from the panels as a script. Run it to build the same lattice.`,`info`))});let j=null;function te(){return j={code:t.value,files:[...l.values()],generated:u},Rg(`script-restore`).hidden=!1,!0}Rg(`script-restore`).addEventListener(`click`,()=>{if(j===null)return;let e={code:t.value,files:[...l.values()],generated:u};b(j.files),u=j.generated,x(j.code),j=e}),s.addEventListener(`change`,()=>{v({project:!1}),s.checked&&P()}),Rg(`script-add-file`).addEventListener(`click`,()=>Rg(`script-file-input`).click()),Rg(`script-file-input`).addEventListener(`change`,async e=>{let t=[...e.target.files];e.target.value=``;for(let e of t)try{let t=await Js(e);l.set(t.name,t),C(`Added ${t.name}. Read it in the script by name, for example data_field("${t.name}", ...).`,`info`)}catch(e){C(e.message,`error`)}y(),v()}),t.addEventListener(`input`,()=>{p(),v()}),t.addEventListener(`scroll`,m),t.addEventListener(`keydown`,e=>{if(e.key===`Enter`&&(e.ctrlKey||e.metaKey)){e.preventDefault(),ie();return}let{selectionStart:n,selectionEnd:r,value:i}=t;if(e.key===`Tab`){e.preventDefault();let a=i.lastIndexOf(`
`,n-1)+1;if(n===r&&!e.shiftKey){ne(`    `);return}let o=i.slice(a,r),s=e.shiftKey?o.replace(/^ {1,4}/gm,``):o.replace(/^/gm,`    `);t.setSelectionRange(a,r),document.execCommand(`insertText`,!1,s)||t.setRangeText(s),t.setSelectionRange(a,a+s.length),p(),v()}else if(e.key===`Enter`&&!e.shiftKey&&!e.altKey){e.preventDefault();let t=i.lastIndexOf(`
`,n-1)+1,r=i.slice(t,n),a=/^\s*/.exec(r)[0];/:\s*(#.*)?$/.test(r)&&(a+=`    `),ne(`
`+a)}});function ne(e){if(!document.execCommand(`insertText`,!1,e)){let{selectionStart:n,selectionEnd:r}=t;t.setRangeText(e,n,r,`end`)}p(),v()}let M=Promise.resolve(),N;function P(){!c&&s.checked&&(clearTimeout(N),N=setTimeout(()=>{M=M.then(re).catch(e=>console.warn(`Script sync failed:`,e))},200))}async function re(){if(c||!s.checked)return;let n=e.getSettings(),r=e.study?.()??null,i=JSON.stringify(r)!==JSON.stringify(f);if(t.value===u||!t.value.trim()){if(t.value.trim()&&d&&Cg(d,n)&&!i)return;let e=t.selectionStart;T(n),t.setSelectionRange(e,e);return}d??=n;let a=t.value,o=Wg(a),m={},h;if(o)h=await Mg(d,n,{variable:o.variable,files:m,partCenter:e.partCenter?.()??null,chosenFaces:e.chosenFaces?.()});else if(Cg(d,n))h=``;else{let{head:e,calls:t}=vg(n,m);h=[`design = ${e}`,yg(`design`,t.map(e=>e.text)),`show(design)`].filter(Boolean).join(`
`)}if(i&&r?.loadCase&&(h=[...xg(r,n),h].filter(Boolean).join(`
`)),t.value!==a||c)return;f=structuredClone(r);let g=Gg(a,h,o);if(g===a)return;for(let e of w(m))l.set(e.name,e);y();let _=t.selectionStart,b=g.length-a.length;t.value=g;let x=g.indexOf(Ig);t.setSelectionRange(_+(x>=0&&x<=_?b:0),_+(x>=0&&x<=_?b:0)),p(),v()}async function ie(){if(c)return;clearTimeout(N),await M,S(),p();try{jf(t.value)}catch(e){if(e instanceof z){C(e.describe(),`error`),p(e.line);return}throw e}let n=e=>l.get(e);c=new cp({globals:Rh({...e,readFile:n,namedSelection:e=>h.forScript(e),log:e=>C(e,`info`)}),print:e=>C(e)}),a.disabled=!0,Rg(`run-history`)&&(Rg(`run-history`).disabled=!0),o.hidden=!1,Rg(`script-status`).textContent=`Running…`;let r=performance.now(),i,s=!1;try{await e.beforeRun?.(e=>C(e,`info`)),await c.run(t.value),i=`Finished in ${((performance.now()-r)/1e3).toFixed(1)} s`,s=!0}catch(e){let t=e instanceof z?e:new z(`Error`,e?.message??String(e));C(t.describe(),`error`),p(t.line),i=t.type===`Stopped`?`Stopped`:`Stopped with an error`}finally{c=null,await e.afterRun?.({ok:s}),a.disabled=!1,Rg(`run-history`)&&(Rg(`run-history`).disabled=!1),o.hidden=!0;let n=e.runSummary?.();if(Rg(`script-status`).textContent=(i??`Stopped`)+(n?` · ${n}`:``),d=e.getSettings(),f=structuredClone(e.study?.()??null),s&&t.value.includes(`# Changed in the panels, not run yet:`)){let e=new Date().toLocaleString(void 0,{day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`});t.value=Kg(t.value,e),p(),v()}}}return a.addEventListener(`click`,ie),o.addEventListener(`click`,()=>{c?.stop(),e.cancel?.()}),{run:ie,setCode:x,get code(){return t.value},get files(){return[...l.values()]},fileNamed:e=>l.get(e)??l.get(String(e).split(/[\\/]/).pop())??null,panelsChanged:P,projectScript:()=>({code:t.value,files:[...l.values()].map(({name:e,text:t,base64:n})=>t===void 0?{name:e,base64:n}:{name:e,text:t}),generated:t.value===u,...h.list.length?{selections:h.toJSON()}:{}}),loadProject(n,r,{quiet:i=!1}={}){if(clearTimeout(N),n){!i&&t.value!==n.code&&t.value.trim()&&te(),b(n.files??[]);try{h.load(n.selections??[])}catch(e){C(e.message,`error`)}u=n.generated?n.code:null,t.value=n.code,p(),v({project:!1}),d=structuredClone(r)}else i?(d=structuredClone(r),f=structuredClone(e.study?.()??null)):t.value===u||!t.value.trim()?T(r):(te(),T(r),C(`This project had no script, so its design was written as one. Undo replace brings back the script you had.`,`info`))},stopPicking:()=>h.stopPicking(),picking:()=>!!h.picking,partChanged:()=>h.partChanged(),resetBaseline:()=>{d=e.getSettings(),f=structuredClone(e.study?.()??null)}}}function Jg({startWorker:e,onProgress:t=()=>{},onCompiled:n=()=>{},onSlice:r,onError:i}){let a=null,o=0,s=!1,c=null,l=null;function u(){a?.terminate(),a=null,o++,s=!1,c=l=null}function d(e){c=e,a.postMessage({id:o,type:`slice`,grid:e.grid,offset:e.offset})}function f(){if(!l)return;let e=l;l=null,d(e)}function p(e,a){if(e===o){if(a.type===`progress`)t(a.fraction);else if(a.type===`compiled`)s=!0,n(a.notes??[]),f();else if(a.type===`slice`){let t=c;c=null;let n=!!l;r({...t,values:{values:a.values,low:a.low,high:a.high},superseded:n}),e===o&&f()}else a.type===`error`&&(u(),i(a.message))}}return{start(t){u();let n=o;a=e(),a.onmessage=e=>p(n,e.data),a.onerror=e=>{e?.preventDefault?.(),p(n,{type:`error`,message:e?.message||`the field helper stopped`})},a.postMessage({id:n,type:`compile`,tree:t})},request(e,t){let n={grid:e,offset:[...t]};a&&(!s||c?l=n:d(n))},stop:u,get busy(){return!!a&&(!s||!!c||!!l)}}}var Yg=e=>[(e+1)%3,(e+2)%3];function Xg(e,t,n,{resolution:r=256,margin:i=.1}={}){let[a,o]=Yg(t),s=[a,o].map(t=>e.max[t]-e.min[t]),c=Math.max(...s)*i,l=[e.min[a]-c,e.min[o]-c],u=[e.max[a]+c,e.max[o]+c],d=Math.max(u[0]-l[0],u[1]-l[1])/(r-1);return{axis:t,at:n,u:a,v:o,min:l,step:d,width:Math.max(2,Math.round((u[0]-l[0])/d)+1),height:Math.max(2,Math.round((u[1]-l[1])/d)+1)}}function Zg(e,t,n){let r=[0,0,0];return r[e.axis]=e.at,r[e.u]=e.min[0]+t*e.step,r[e.v]=e.min[1]+n*e.step,r}var Qg=[[.05,.11,.36],[.13,.4,.86],[.11,.74,.73],[.6,.86,.3],[.98,.66,.15],[.84,.16,.12]];function $g(e){let t=Math.max(0,Math.min(1,Number.isFinite(e)?e:0))*(Qg.length-1),n=Math.min(Qg.length-2,Math.floor(t)),r=t-n;return Qg[n].map((e,t)=>e+(Qg[n+1][t]-e)*r)}function e_(e,t,n=10){let r=t-e;if(!(r>0))return 1;let i=r/n,a=10**Math.floor(Math.log10(i));return[1,2,5,10].map(e=>e*a).find(e=>e>=i)??10*a}function t_({values:e},t,{range:n,spacing:r=0,zero:i=!0}){let[a,o]=n,s=o-a||1,{width:c,height:l}=t,u=new Uint8Array(c*l*4),d=e=>r>0?Math.floor(e/r):0,f=(t,n)=>e[Math.min(c-1,t)+c*Math.min(l-1,n)];for(let t=0;t<l;t++)for(let n=0;n<c;n++){let o=e[n+c*t],[l,p,m]=$g((o-a)/s),h=f(n+1,t),g=f(n,t+1);r>0&&(d(o)!==d(h)||d(o)!==d(g))&&(l*=.35,p*=.35,m*=.35),i&&(Math.sign(o)!==Math.sign(h)||Math.sign(o)!==Math.sign(g))&&(l=p=m=1);let _=4*(n+c*t);u[_]=Math.round(255*l),u[_+1]=Math.round(255*p),u[_+2]=Math.round(255*m),u[_+3]=Number.isFinite(o)?235:0}return u}function n_({values:e},t,n){let r=(n[t.u]-t.min[0])/t.step,i=(n[t.v]-t.min[1])/t.step;if(!(r>=0&&i>=0&&r<=t.width-1&&i<=t.height-1))return null;let a=Math.min(t.width-2,Math.floor(r)),o=Math.min(t.height-2,Math.floor(i)),s=r-a,c=i-o,l=t.width,u=e[a+l*o],d=e[a+1+l*o],f=e[a+l*(o+1)],p=e[a+1+l*(o+1)];return(u*(1-s)+d*s)*(1-c)+(f*(1-s)+p*s)*c}var r_=e=>Math.abs(e)>=1e3||Math.abs(e)<.01&&e!==0?e.toExponential(2):Number(e.toFixed(3)).toString(),i_=()=>new Worker(new URL(new URL(`field-slice.worker-S2bH4Fsr.js`,import.meta.url).href,``+import.meta.url),{type:`module`});function a_(e,{getOffset:t,startWorker:n=i_}){let{overlay:r}=e,i=r.canvas.parentElement,a=[],o=null,s=null,c=null,l=null,u=null,d=document.createElement(`section`);d.className=`view-tool-panel field-view-panel`,d.id=`field-view`,d.hidden=!0,d.setAttribute(`aria-label`,`Field view`),d.innerHTML=`
    <div class="view-tool-head"><span id="field-view-title">Field view</span><button type="button" id="field-view-close" title="Hide the field view" aria-label="Hide the field view">×</button></div>
    <label><span>Section plane</span><select id="field-view-axis"><option value="0">X</option><option value="1">Y</option><option value="2">Z</option></select></label>
    <label><span>Position (mm)</span><input id="field-view-at" type="number" step="0.1"><input id="field-view-slider" type="range" min="0" max="1000" aria-label="Plane position"></label>
    <label><span>Contour interval</span><input id="field-view-contours" type="number" min="0" step="any" title="Value between contour lines (0 for none)"></label>
    <div class="field-legend" aria-hidden="true"></div>
    <div class="field-legend-labels"><span id="field-view-low"></span><span id="field-view-high"></span></div>
    <div class="view-tool-readout field-view-status" id="field-view-status" role="status" hidden></div>
    <div class="view-tool-readout" id="field-view-probe" aria-live="polite">Hover over the plane to probe the field.</div>`,i.append(d);let f=e=>d.querySelector(`#`+e),m=e=>{let n=r.bounds(),i=t();return n?[n.min[e]+i[e],n.max[e]+i[e]]:[-50,50]};function h(){let[e,t]=m(o.axis);f(`field-view-axis`).value=String(o.axis),f(`field-view-at`).value=Number(o.at.toFixed(4)),f(`field-view-slider`).value=String(Math.round(1e3*(o.at-e)/(t-e||1))),f(`field-view-contours`).value=o.contours?Number(o.contours.toPrecision(4)):0}function g(){s&&(r.remove(s),s.geometry.dispose(),s.material.dispose()),c?.dispose(),s=c=null}let _=null,v=null,y=null;function b(e){f(`field-view-status`).textContent=e,f(`field-view-status`).hidden=!e}function x(e){let t=_;_=null,t&&(e?t.reject(e):t.resolve())}let S=Jg({startWorker:n,onProgress:e=>b(`Measuring the field… ${Math.round(100*e)}%`),onCompiled:e=>{a=e,f(`field-view-title`).title=[o.label,...a].join(`
`),b(S.busy?`Sampling the plane…`:``)},onSlice:({grid:e,offset:t,values:n,superseded:r})=>{o&&(r&&e.axis!==o.axis||(T(e,t,n),x()),S.busy||(clearTimeout(v),b(``)))},onError:e=>{x(Error(`view_field(): ${e}`)),O()}});function C(){if(!o)return;let e=r.bounds();if(!e)return;let n=t();S.request(Xg(e,o.axis,o.at-n[o.axis],{resolution:o.resolution}),n),clearTimeout(v),v=setTimeout(()=>{S.busy&&!f(`field-view-status`).textContent.startsWith(`Measuring`)&&b(`Sampling the plane…`)},250)}function w(){g(),u=l=y=null,f(`field-view-low`).textContent=f(`field-view-high`).textContent=``,f(`field-view-probe`).textContent=`Hover over the plane to probe the field.`,r.render()}function T(e,t,n){u=e,l=n,y=t;let i=o.range??[l.low,l.high];o.contoursSet||(o.contours=e_(i[0],i[1]));let a=t_(l,u,{range:i,spacing:o.contours});g(),c=new p(a,u.width,u.height,Yt),c.magFilter=je,c.needsUpdate=!0;let d=[[0,0],[u.width-1,0],[u.width-1,u.height-1],[0,u.height-1]],m=new ze;m.setAttribute(`position`,new M(d.flatMap(([e,t])=>Zg(u,e,t)),3));let h=.5/u.width,_=.5/u.height;m.setAttribute(`uv`,new M([h,_,1-h,_,1-h,1-_,h,1-_],2)),m.setIndex([0,1,2,0,2,3]),s=new Tt(m,new Lt({map:c,transparent:!0,side:2,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1})),s.renderOrder=4,r.add(s),f(`field-view-low`).textContent=r_(i[0]),f(`field-view-high`).textContent=r_(i[1]),globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.fieldView=()=>o&&u&&{axis:u.axis,at:u.at+y[u.axis],label:o.label,pending:S.busy,range:o.range??[l.low,l.high],contours:o.contours,width:u.width,height:u.height})}let E=()=>{h(),C()};function D({tree:e,label:t,axis:n=2,at:r,range:i,contours:s,resolution:c=256}){x(),w();let[l,u]=m(n);t??=Rm(e),o={tree:e,label:t,axis:n,at:r??(l+u)/2,range:i??null,contours:s??0,contoursSet:s!=null,resolution:c},a=[],f(`field-view-title`).textContent=`Field view: ${t}`,f(`field-view-title`).title=t,d.hidden=!1,h(),b(`Measuring the field…`);let p=new Promise((e,t)=>{_={resolve:e,reject:t}});try{S.start(e)}catch(e){return x(Error(`view_field(): the field helper could not start (${e.message})`)),O(),p}return C(),p}function O(e){S.stop(),clearTimeout(v),x(e?Error(`view_field(): ${e}`):void 0),o=null,d.hidden=!0,b(``),w()}return r.onGeometryChange?.(e=>{e===`source`&&o&&O(`the part changed, so the field view was closed`)}),f(`field-view-close`).addEventListener(`click`,()=>O()),f(`field-view-axis`).addEventListener(`change`,()=>{o.axis=Number(f(`field-view-axis`).value);let[e,t]=m(o.axis);o.at=(e+t)/2,E()}),f(`field-view-slider`).addEventListener(`input`,()=>{let[e,t]=m(o.axis);o.at=e+(t-e)*f(`field-view-slider`).valueAsNumber/1e3,E()}),f(`field-view-at`).addEventListener(`change`,()=>{Number.isFinite(f(`field-view-at`).valueAsNumber)&&(o.at=f(`field-view-at`).valueAsNumber,E())}),f(`field-view-contours`).addEventListener(`change`,()=>{let e=f(`field-view-contours`).valueAsNumber;o.contours=Number.isFinite(e)&&e>0?e:0,o.contoursSet=!0,E()}),r.canvas.addEventListener(`pointermove`,e=>{if(!s||!l)return;let t=r.pickObject(s,e.clientX,e.clientY),n=f(`field-view-probe`);if(!t){n.textContent=`Hover over the plane to probe the field.`;return}let i=n_(l,u,t),a=y;n.textContent=i===null?``:`${Number.isNaN(i)?`No value (undefined maths)`:r_(i)} at (${t.map((e,t)=>(e+a[t]).toFixed(2).replace(/^-0\.00$/,`0.00`)).join(`, `)}) mm`}),{show:D,hide:O,get shown(){return!!o},get busy(){return!!o&&S.busy},redraw:()=>o&&E()}}var o_=(e,t)=>e.map((e,n)=>e-t[n]),s_=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],c_=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],l_=e=>Math.hypot(...e);function u_(e,t){let n=o_(t,e);return{distance:l_(n),dx:n[0],dy:n[1],dz:n[2]}}function d_(e,t,n){let r=o_(e,t),i=o_(n,t),a=l_(r),o=l_(i);return a>0&&o>0?Math.acos(Math.max(-1,Math.min(1,s_(r,i)/(a*o))))*180/Math.PI:null}function f_(e,t,n){let r=o_(t,e),i=o_(n,e),a=c_(r,i),o=s_(a,a);if(!(o>1e-12*Math.max(s_(r,r),s_(i,i))**2))return null;let s=c_(a,r).map(e=>e*s_(i,i)),c=c_(i,a).map(e=>e*s_(r,r)),l=e.map((e,t)=>e+(s[t]+c[t])/(2*o));return{radius:l_(o_(e,l)),center:l,normal:a.map(e=>e/Math.sqrt(o))}}var p_={distance:2,angle:3,radius:3},m_=e=>Number(e.toFixed(3)).toString();function h_(e,{getOffset:t,button:n}){let{overlay:r}=e,i=r.canvas.parentElement,a=new C;a.renderOrder=5;let o=!1,s=`distance`,c=[],l=[],u=null,d=new Set,f=document.createElement(`section`);f.className=`view-tool-panel measure-panel`,f.id=`measure-panel`,f.hidden=!0,f.setAttribute(`aria-label`,`Measure`),f.innerHTML=`
    <div class="view-tool-head"><span>Measure</span><button type="button" id="measure-close" title="Close the measure tool (Esc)" aria-label="Close the measure tool">×</button></div>
    <div class="measure-modes" role="group" aria-label="Measurement">
      <button type="button" data-mode="distance" aria-pressed="true" title="Two points">Distance</button>
      <button type="button" data-mode="angle" aria-pressed="false" title="Three points; the second is the vertex">Angle</button>
      <button type="button" data-mode="radius" aria-pressed="false" title="Three points on an arc or hole">Radius</button>
    </div>
    <div class="view-tool-readout" id="measure-hint"></div>
    <ul class="measure-results" id="measure-results"></ul>
    <button type="button" class="measure-clear" id="measure-clear">Clear</button>`,i.append(f);let p=e=>f.querySelector(`#`+e),m=()=>{let e=r.bounds();return e?Math.max(...e.max.map((t,n)=>t-e.min[n])):50},h=(e,t)=>{let n=new Tt(new at(m()*.01,12,8),new Lt({color:t,depthTest:!1,transparent:!0,toneMapped:!1}));n.position.fromArray(e),n.renderOrder=5,a.add(n)},g=(e,t=0xffe066)=>{let n=new ze().setFromPoints(e.map(e=>new P(...e))),r=new Mt(n,new k({color:t,depthTest:!1,transparent:!0,toneMapped:!1}));r.renderOrder=5,a.add(r)},_=({center:e,radius:t,normal:n})=>{let r=new P(...n),i=new P().crossVectors(r,Math.abs(r.z)<.9?new P(0,0,1):new P(1,0,0)).normalize(),a=new P().crossVectors(r,i),o=new P(...e);g(Array.from({length:65},(e,n)=>{let r=2*Math.PI*n/64;return o.clone().addScaledVector(i,t*Math.cos(r)).addScaledVector(a,t*Math.sin(r)).toArray()}),5819135)},v=e=>e.map((e,n)=>e+t()[n]);function y(){let e=p_[s]-c.length;p(`measure-hint`).textContent=s===`angle`&&c.length===1?`Click the vertex.`:`Click ${e} more point${e===1?``:`s`} on the model.`}function b(){p(`measure-results`).replaceChildren(...l.map(e=>Object.assign(document.createElement(`li`),{textContent:e}))),y(),r.render()}function x(){for(let e of[...a.children])e.geometry.dispose(),e.material.dispose(),a.remove(e);c=[],l=[],d=new Set,b()}let S={source:`part`,lattice:`lattice`,export:`reviewed export`};function w(e){(c.length||l.length)&&(e===`source`||d.has(e))&&(x(),p(`measure-hint`).textContent=`Cleared: the ${S[e]??e} changed. `+p(`measure-hint`).textContent)}function T(e){s=e;for(let e of f.querySelectorAll(`[data-mode]`))e.setAttribute(`aria-pressed`,String(e.dataset.mode===s));c=[],b()}function E(e){if(c.push(e),h(e,0xffe066),c.length>1&&s!==`radius`&&g(c.slice(-2)),c.length<p_[s]){b();return}let[t,n,r]=c;if(s===`distance`){let e=u_(t,n);l.unshift(`Distance ${m_(e.distance)} mm (ΔX ${m_(e.dx)}, ΔY ${m_(e.dy)}, ΔZ ${m_(e.dz)})`)}else if(s===`angle`){let e=d_(t,n,r);l.unshift(e===null?`Angle: two points are the same`:`Angle ${m_(e)}° at (${v(n).map(m_).join(`, `)})`)}else{let e=f_(t,n,r);e&&_(e),l.unshift(e?`Radius ${m_(e.radius)} mm, Ø ${m_(2*e.radius)} mm, centre (${v(e.center).map(m_).join(`, `)})`:`Radius: the points are in a line`)}l=l.slice(0,8),c=[],globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.measurements=()=>[...l]),b()}function D(e){o=e,f.hidden=!e,n?.setAttribute(`aria-pressed`,String(e)),e?(r.add(a),r.canvas.style.cursor=`crosshair`,b()):(x(),r.remove(a),r.canvas.style.cursor=``)}r.canvas.addEventListener(`pointerdown`,e=>{o&&e.button===0&&(u=[e.clientX,e.clientY])}),r.canvas.addEventListener(`pointerup`,e=>{let t=u;if(u=null,!o||!t||e.button!==0||Math.hypot(e.clientX-t[0],e.clientY-t[1])>5)return;let n=r.pick(e.clientX,e.clientY);n&&(d.add(n.object===`part`?`source`:n.object),globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.measuredOn=()=>[...d]),E(n.point))}),r.onGeometryChange?.(w);for(let e of f.querySelectorAll(`[data-mode]`))e.addEventListener(`click`,()=>T(e.dataset.mode));return p(`measure-clear`).addEventListener(`click`,x),p(`measure-close`).addEventListener(`click`,()=>D(!1)),n?.addEventListener(`click`,()=>D(!o)),document.addEventListener(`keydown`,e=>{o&&e.key===`Escape`&&D(!1)}),{setActive:D,get active(){return o},add:E,setMode:T}}var G=e=>document.getElementById(e);if(Du()&&navigator.serviceWorker)navigator.serviceWorker.getRegistrations().then(async e=>{if(!e.length)return;let t=!!navigator.serviceWorker.controller;await Promise.all(e.map(e=>e.unregister())),globalThis.caches&&await Promise.all((await caches.keys()).map(e=>caches.delete(e))),t&&location.reload()}).catch(()=>{});else if(navigator.serviceWorker){let e=G(`offline-status`);e.hidden=!1,navigator.serviceWorker.register(`./service-worker.js`).then(t=>{function n(){t.waiting&&t.active?e.textContent=`Update ready. Close all studio tabs and windows, then reopen the app.`:t.installing?e.textContent=`Caching the studio and STEP importer…`:t.active?e.textContent=`Offline cache ready.`:e.textContent=`Offline cache unavailable. Keep the local server running.`}function r(){t.installing?.addEventListener(`statechange`,n),n()}t.addEventListener(`updatefound`,r),navigator.serviceWorker.addEventListener(`controllerchange`,n),r(),navigator.serviceWorker.ready.then(n),t.active&&t.update().catch(()=>{})}).catch(()=>{e.textContent=`Offline cache unavailable. Keep the local server running.`})}var g_={"surface-dual":`Surface mesh dual`,"surface-edge":`Surface mesh edges`,"custom-solid":`Custom solid cell`,"custom-face":`Custom face cell`,custom:`Custom strut cell`,gyroid:`Gyroid`,diamond:`Diamond`,iwp:`I-WP`,neovius:`Neovius`,primitive:`Schwarz P`,honeycomb:`Honeycomb`,cubic:`Cubic`,bcc:`Body-centered cubic`,fcc:`FCC struts`,octet:`Octet truss`,"reinforced-bcc":`Reinforced BCC`,octahedral:`Octahedral`,"diamond-cubic":`Diamond cubic struts`,kelvin:`Kelvin struts`,voronoi:`Volume Voronoi`,"surface-voronoi":`Surface Voronoi`,delaunay:`Delaunay`,foam:`Directional foam`,branched:`Branched network`},__={"surface-dual":`Struts connect neighboring triangle centers through shared edge midpoints.`,"surface-edge":`Struts follow the source triangle edges and are clipped inward to the part.`,"custom-solid":`Repeated STL solid with fixed wall geometry.`,"custom-face":`Imported triangular mid-surfaces repeated and thickened into walls.`,custom:`Imported normalized nodes and beams repeated on the cell grid.`,gyroid:`A continuous, flowing sheet with interconnected channels.`,diamond:`A connected sheet with a repeating diamond-like topology.`,primitive:`A smooth sheet around a network of rounded passages.`,iwp:`Schoen I-WP: a sheet between two different labyrinths, with large cavities joined at the cell corners and centers. Level 0 is not half solid.`,neovius:`A sheet with twelve-way junctions and small rounded windows, more closed than Schwarz P.`,honeycomb:`Hexagonal walls with channels along Z. For regular hexagons, set Y spacing to X spacing divided by √3.`,cubic:`Straight beams along the three axes. Thickness is beam diameter.`,bcc:`Diagonal beams joining each cell center to its eight corners.`,fcc:`Both diagonals of every cell face, crossing at the face center.`,octet:`Corner and face-center beams forming tetrahedra and octahedra.`,"reinforced-bcc":`Body-centered diagonals with additional beams along the cube edges.`,octahedral:`Beams form octahedra that meet at neighboring cell face centers.`,"diamond-cubic":`A periodic network with four tetrahedrally arranged beams at each junction.`,kelvin:`Edges of space-filling truncated octahedra (square and hexagonal faces), with four beams at each junction.`,voronoi:`Beams follow the edges of cells grown from seeded sites inside the part.`,"surface-voronoi":`Beams follow the seams between seeded cells on the part surface.`,delaunay:`Beams connect sites whose Voronoi cells share a face.`,foam:`Beams join each seeded site to its nearest neighbours, leaning toward a chosen direction.`,branched:`Trees grow from the part's low side, each site joining one parent below it, branching as they rise.`};function v_(e){let t=G(`transition-axis`).value;if([`x`,`y`,`z`].includes(t))return{pattern:e,axis:t,from:G(`transition-from`).valueAsNumber/100,to:G(`transition-to`).valueAsNumber/100};let[n,r,i]=[`transition-sx`,`transition-sy`,`transition-sz`].map(e=>G(e).valueAsNumber);return{pattern:e,region:{shape:t,center:[`transition-cx`,`transition-cy`,`transition-cz`].map(e=>G(e).valueAsNumber),size:t===`box`?[n,r,i]:t===`sphere`?[n]:[n,i],band:G(`transition-band`).valueAsNumber}}}function y_(e){return e.patternTransition?`${g_[e.pattern]} → ${g_[e.patternTransition.pattern]}`:g_[e.pattern]}G(`transition-pattern`).append(...L.map(e=>new Option(g_[e],e)));var b_=G(`pattern`);b_.replaceChildren(...Pd.map(([e,t])=>{let n=document.createElement(`optgroup`);return n.label=e,n.append(...t.map(e=>new Option(g_[e],e))),n})),G(`quad-cell`).replaceChildren(...Object.keys(Ht).map(e=>new Option(g_[e],e)));var K;globalThis.simplicitDiagnostics={...globalThis.simplicitDiagnostics};try{K=ws(G(`viewport`),{viewCube:!0,onFormulaError:e=>z_(`The Formula view could not be drawn on this graphics card (${e?.message??e}). The part is shown instead.`,!0)}),globalThis.simplicitDiagnostics.graphicsAdapter=K.graphicsAdapter,globalThis.simplicitDiagnostics.view=()=>({direction:K.viewDirection(),orthographic:K.orthographic()}),globalThis.simplicitDiagnostics.viewDetail=()=>K.detail(),globalThis.simplicitDiagnostics.sourceColorsShown=()=>K.sourceColorsShown(),globalThis.simplicitDiagnostics.formulaCompiling=()=>K.formulaCompiling(),console.info(`Drawing with ${K.graphicsAdapter}`)}catch(e){z_(`3D rendering could not start. Enable WebGL in a current desktop browser. ${e.message}`,!0)}var x_=K?a_(K,{getOffset:()=>E_}):null;if(K&&h_(K,{getOffset:()=>E_,button:G(`measure-tool`)}),globalThis.simplicitDiagnostics.performanceLog=function(){return lu.map(({at:e,text:t})=>`${e} ${t}`).join(`
`)},globalThis.simplicitDiagnostics.trace=function(){let e=[...new Set($l.map(e=>e.tid))].map((e,t)=>({name:`thread_name`,ph:`M`,pid:eu,tid:e,args:{name:e},ts:0,sort:t}));return{traceEvents:[{name:`process_name`,ph:`M`,pid:eu,tid:`page`,args:{name:`sIMPLicit Lattice Studio`},ts:0},...e,...$l.slice().sort((e,t)=>e.ts-t.ts)],displayTimeUnit:`ms`}},globalThis.simplicitDiagnostics.buildSettings=()=>i1(),globalThis.simplicitDiagnostics.buildPart=()=>Array.from(q??[]),globalThis.simplicitDiagnostics.builtMesh=()=>{if(!J?.positions)return null;let e=0x811c9dc5;for(let t of[J.positions,J.indices]){let n=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);for(let t=0;t<n.length;t++)e=Math.imul(e^n[t],16777619)>>>0}return{engine:J.stats.engine,wasmThreads:J.stats.wasmThreads,triangles:J.indices.length/3,checksum:e.toString(16),crossOriginIsolated:globalThis.crossOriginIsolated}},globalThis.simplicitDiagnostics.timeFrames=e=>K?.timeFrames(e),_u({writeLine:Du()?e=>Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:t})=>t(`append_performance_log`,{line:e})).catch(()=>{}):void 0,startupFacts:vu({graphicsAdapter:K?.graphicsAdapter,engine:Du()?`browser and native (desktop app)`:`browser`})}),Du()){let e=()=>Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`window_heartbeat`)).catch(()=>{});e(),setInterval(e,5e3)}var q=null,J=null,S_=null,C_=null,Y=!1,w_=!1,X=0,T_=!1,Z=un(),E_=[0,0,0],D_=null;function O_(){return Z.chosenRanges()}var k_=null,A_=()=>{},j_=!1,M_,N_=null,P_=!1,F_,I_,L_,R_,Q=e=>Number(e.toFixed(2)).toLocaleString();function z_(e,t=!1){G(`notice`).textContent=e,G(`notice`).classList.toggle(`error`,t),G(`notice`).hidden=!1}var B_=Hd({$:G,partSize:()=>S_?.bounds.max.map((e,t)=>e-S_.bounds.min[t]),sourceCenter:()=>q?E_:void 0,onChange:()=>{m1(),b1(),P1(),A0()},onError:e=>z_(e,!0),currentLattice:()=>({pattern:b_.value,cell:+G(`cell`).value})}),V_=()=>q?{positions:q,bounds:S_.bounds,report:S_,stepFaces:Z.faces}:null,H_=af({$:G,viewer:()=>K,runWorker:B1,showNotice:z_,clearNotice:K_,part:V_,stopOtherPicks:()=>_1(),onChange:()=>{O1(),k_?.panelsChanged?.(),A_()},onColors:()=>U_.hideColors()}),U_=vf({$:G,viewer:()=>K,part:V_,stiffness:H_,settings:()=>i1(),isBusy:()=>Y,stopOtherPicks:()=>_1(),applyAnalysisLayer(e,t){B_.setAnalysisLayer(e,t),m1(),b1(),P1(),A0()},buildVolume:e=>T1(e),onAnalysed:()=>k_?.panelsChanged?.()}),W_=Tf({$:G,part:V_,stiffness:H_,settings:()=>i1(),isBusy:()=>Y,onChange:()=>O1(),built:()=>J?w_?{reason:`The settings changed since the last build. Build again first, so the check describes what you would export.`}:{positions:J.positions,indices:J.indices,settings:D_}:{reason:`Build the design first.`}});A_=()=>{U_.refreshStale(),W_.refresh(),W_.settingsChanged()};function G_(e){let t=G(`resource-warning`);t.textContent=`Workload warning · ${e}`,t.hidden=!1}function K_(){G(`notice`).hidden=!0}function q_(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return;let n=e/1e3*t;return Number.isFinite(n)?n:void 0}var J_=e=>`${e.toLocaleString(void 0,{maximumSignificantDigits:4})} g`;function Y_(){let e=!w_&&J,t=e?e.stats.topology.volume:null,n=G(`material-density`).valueAsNumber;G(`mesh-volume`).textContent=t==null?e?`Unavailable`:`—`:`${Q(t)} mm³`;let r=q_(t,n);return G(`mesh-mass`).textContent=r===void 0?`—`:J_(r),r===void 0?void 0:{densityGramsPerCm3:n,estimatedGrams:r}}G(`material-density`).addEventListener(`input`,Y_);var X_=Kl({autosave:O1,pickedFace:X0}),Z_={viewer:K,runJob:z1,setBusy:$,showBuildProgress:s0,display:Il(K),printProcess:X_},Q_=Nl({...Z_,pickedFace:X0}),$_=Ll({...Z_,sectionAt:Q0}),e1=Vl({...Z_,sectionAt:Q0}),t1=Zl(()=>[Z.hash,E_,D_],x0,()=>K?.setDeviationSegments(),e=>{Q_.reviewChanged(e),$_.reviewChanged(e),e1.reviewChanged(e),X_.reviewChanged(e)});function n1(e,t){t1.invalidate(),J=e,D_=x(t),w_=!1,Y_()}function r1(){let e=Fd(G(`pattern`).value).periodic;G(`cell-policy-controls`).hidden=!e;let t=null;if(e)try{let e=a1();t=A(e,!!et(e))}catch{return}G(`cell-policy`).disabled=Y||!!t,G(`cell-policy-note`).textContent=t??`Choose which cells the part keeps where its surface crosses the cell grid. Kept cells keep all their own sheet or struts; a cell counts as fully inside when the part's surface comes no more than half a percent of a cell into it, so cells flush with a face count. Trimming sheets at cell faces can leave small loose pieces; Remove loose pieces cleans them up.`}function i1(){let e=a1(),t=G(`cell-policy`).value;return t!==`clip`&&!A(e,!!et(e))?{...e,cellPolicy:t}:e}function a1(){let e=b_.value,{stochastic:t,surface:n,periodic:r,solid:i,tpms:a,strut:o,conformal:s,variation:c,regions:l}=Fd(e);if(t)return gv(e);let u=c?B_.read():void 0,d=c&&G(`grading`).checked&&!u,f=s&&!d&&G(`spherical`).checked,p=s&&!d&&G(`cylindrical`).checked,m=!r||d||f||p?`min`:G(`cell-anchor`).value,h=Array.from(G(`beam-edits`).children,e=>e.edit),g=G(`radial-reference`).value,_=G(`radial-target`).value,v=i?`shell`:_===`offset`&&!a?`lattice`:_,y=r&&!d&&G(`radial-enabled`).checked&&(v!==`shell`||G(`shell-enabled`).checked)&&!(u&&v===`lattice`),b=i?1:+G(`thickness`).value,x=n?8:+G(`cell`).value,S=G(`mesher`).value||`standard`;return{...f?{spherical:{center:[`x`,`y`,`z`].map(e=>G(`cylinder-`+e).valueAsNumber),sectors:G(`cylinder-sectors`).valueAsNumber,bore:G(`cylinder-bore`).valueAsNumber,bands:G(`sphere-bands`).valueAsNumber,polarCutoff:G(`sphere-cutoff`).valueAsNumber}}:{},...p?{cylindrical:{center:[`x`,`y`,`z`].map(e=>G(`cylinder-`+e).valueAsNumber),sectors:G(`cylinder-sectors`).valueAsNumber,bore:G(`cylinder-bore`).valueAsNumber,axial:G(`cylinder-axial`).valueAsNumber,...G(`cylinder-straight`).checked&&o?{straight:!0}:{}}}:{},...c&&F_?{csvThickness:F_.frame===`source`?{...F_,sourceCenter:E_}:F_}:{},...a&&G(`tpms-form`).value===`network`?{tpmsForm:`network`}:{},...G(`tpms-offset`).valueAsNumber&&a?{tpmsOffset:G(`tpms-offset`).valueAsNumber}:{},...a&&G(`transition-pattern`).value!==`none`&&G(`transition-pattern`).value!==e?{patternTransition:v_(G(`transition-pattern`).value)}:{},...a&&G(`offset-axis`).value!==`none`?{tpmsOffsetGrade:{axis:G(`offset-axis`).value,end:G(`offset-end`).valueAsNumber}}:{},pattern:e,...Qe(G(`pattern`).value)&&G(`surface-refinement`).value!==`target`&&G(`surface-collapse-length`).value?{surfaceCollapseLength:G(`surface-collapse-length`).valueAsNumber,surfaceCollapseCreaseAngle:G(`surface-collapse-crease`).valueAsNumber}:{},...Qe(G(`pattern`).value)&&G(`surface-improve-triangles`).checked?{surfaceImproveTriangles:!0}:{},...Qe(G(`pattern`).value)&&G(`surface-coarsen`).checked?{surfaceCoarsen:!0}:{},...Qe(G(`pattern`).value)&&G(`surface-merge-runs`).checked?{surfaceMergeRuns:!0}:{},...G(`pattern`).value===`surface-edge`&&G(`surface-omit-flat`).checked?{surfaceOmitFlat:!0,surfaceSeamAngle:G(`surface-seam-angle`).valueAsNumber}:{},...Qe(G(`pattern`).value)?G(`surface-refinement`).value===`target`?{surfaceTargetEdge:G(`surface-edge-length`).valueAsNumber,surfaceCollapseCreaseAngle:G(`surface-collapse-crease`).valueAsNumber}:G(`surface-refinement`).value===`length`?{surfaceMaxEdge:G(`surface-edge-length`).valueAsNumber}:{surfaceRefinement:G(`surface-refinement`).value===`passes`?G(`surface-split-count`).valueAsNumber:Number(G(`surface-refinement`).value)}:{},...G(`pattern`).value===`custom-solid`?{solidCell:R_}:{},...G(`pattern`).value===`custom-face`?{faceCell:L_}:{},...e===`custom`&&I_?{customCell:I_}:{},cell:x,thickness:b,...u?{thicknessFields:u}:{},...y?{radialThickness:{...[`path`,`smooth`].includes(g)?{smooth:g===`smooth`,path:G(`radial-path`).value.trim().split(/\r?\n/).map(e=>e.split(`,`).map(e=>e.trim()?Number(e):NaN))}:G(`radial-reference`).value===`surface`?{surface:!0}:G(`radial-reference`).value===`faces`?{faces:O_()}:{center:[`x`,`y`,`z`].map(e=>G(`radial-${e}`).valueAsNumber)},...G(`radial-reference`).value===`segment`?{end:[`x`,`y`,`z`].map(e=>G(`radial-end-${e}`).valueAsNumber)}:{},...v===`lattice`?{}:{target:v},radius:G(`radial-radius`).valueAsNumber,outer:G(`radial-outer`).valueAsNumber,...G(`radial-minimum`).value?{minimum:G(`radial-minimum`).valueAsNumber}:{},...G(`radial-maximum`).value?{maximum:G(`radial-maximum`).valueAsNumber}:{},...G(`radial-ramp`).value.trim()?{ramp:G(`radial-ramp`).value.trim().split(/\r?\n/).map(e=>e.split(`,`).map(e=>e.trim()?Number(e):NaN))}:{}}}:{},anchor:m,...c&&G(`attachment-enabled`).checked?{attachment:{band:G(`attachment-band`).valueAsNumber,extraThickness:G(`attachment-extra`).valueAsNumber}}:{},regions:l?Array.from(G(`regions`).children,e=>{let t=e.querySelector(`[data-mode]`).value,{thickness:n,delta:r,band:i,...a}=e.mask??{shape:e.querySelector(`[data-shape]`).value,center:[...e.querySelectorAll(`[data-center]`)].map(e=>e.valueAsNumber),size:[...e.querySelectorAll(`[data-size]`)].filter(e=>!e.closest(`label`).hidden).map(e=>e.valueAsNumber)};return{...a,mode:t,...t===`reinforce`?{thickness:e.querySelector(`[data-reinforcement]`).valueAsNumber}:{},...t===`thickness`?{delta:e.querySelector(`[data-delta]`).valueAsNumber,band:e.querySelector(`[data-band]`).valueAsNumber}:{},...t===`lattice`?{cell:e.querySelector(`[data-cellsize]`).valueAsNumber,band:e.querySelector(`[data-band]`).valueAsNumber}:{}}}).filter(e=>!i||e.mode!==`thickness`):[],...m===`custom`?{anchorPoint:[`x`,`y`,`z`].map(e=>+G(`anchor-${e}`).value)}:{},rotationZ:!r||d?0:+G(`rotation-z`).value,...r&&!d&&!f&&!p&&G(`independent-spacing`).checked?{cellDimensions:[`cell`,`cell-y`,`cell-z`].map(e=>+G(e).value)}:{},phase:r?[`x`,`y`,`z`].map(e=>+G(`phase-${e}`).value):[0,0,0],gradient:d?G(`axis`).value:`none`,cellEnd:d?+G(`cell-end`).value:x,thicknessEnd:d?+G(`thickness-end`).value:b,shell:G(`shell-enabled`).checked?+G(`shell`).value:0,...G(`void-probe-diameter`).value?{voidProbeDiameter:G(`void-probe-diameter`).valueAsNumber}:{},shellCoverage:G(`shell-enabled`).checked?G(`shell-coverage`).value:`all`,...G(`shell-enabled`).checked&&G(`shell-coverage`).value===`separate`?{cavityShell:G(`cavity-shell`).valueAsNumber}:{},...G(`shell-enabled`).checked&&G(`shell-coverage`).value===`faces`?{shellFaces:O_()}:{},quality:S===`webgpu-tolerance`?`fine`:G(`quality`).value===`custom`?`balanced`:G(`quality`).value,...S!==`webgpu-tolerance`&&G(`quality`).value===`custom`?{sampleSpacing:G(`sample-spacing`).valueAsNumber}:{},mesher:S,...S===`webgpu-tolerance`?{meshTolerance:G(`mesh-tolerance`).valueAsNumber,...G(`mesh-min-feature`).valueAsNumber>0?{meshMinFeature:G(`mesh-min-feature`).valueAsNumber}:{}}:{},...(o||n)&&h.length?{beamEdits:h}:{},...G(`feature-edges-enabled`).checked?{featureEdges:{angle:G(`feature-edge-angle`).valueAsNumber,diameter:G(`feature-edge-diameter`).valueAsNumber}}:{},...o?l1():{},...o&&!p&&!f?c1():{},...G(`shell-enabled`).checked&&G(`shell-blend`).valueAsNumber>0?{shellBlend:G(`shell-blend`).valueAsNumber}:{},...p1(e,d,f,p)&&G(`surface-ties`).checked?{surfaceTies:!0}:{},...G(`remove-loose-pieces`).checked?{removeLoosePieces:!0}:{},...G(`sharp-edges`).checked?{}:{sharpEdges:!1}}}var o1=null;function s1(){let t=G(`feature-edges-status`),n=G(`feature-edge-angle`).valueAsNumber;if(!q||!G(`feature-edges-enabled`).checked||!(n>0&&n<180)){t.textContent=``;return}(o1?.source!==q||o1.angle!==n)&&(o1={source:q,angle:n,...e(fe(q,n))});let{count:r,length:i}=o1;t.textContent=r?`${r.toLocaleString()} edge pieces, ${Q(i)} mm in all, get a strut.`:`This part has no edges that sharp. Lower the angle to include gentler edges.`}function c1(){let e=G(`beam-section`).value;return e===`round`?{}:{beamSection:{shape:e,aspect:G(`beam-aspect`).valueAsNumber}}}function l1(){let e=G(`joint-fillet`).value===``?0:G(`joint-fillet`).valueAsNumber,t=G(`joint-scale`).value===``?1:G(`joint-scale`).valueAsNumber;return e===0&&t===1?{}:{strutJoints:{...e===0?{}:{fillet:e},...t===1?{}:{nodeScale:t}}}}var u1=0;function d1(){u1||=setTimeout(()=>{u1=0;try{f1()}catch{}},100)}function f1(){let e=G(`strut-print-result`),t=G(`strut-joints-note`),n=i1(),r=n.strutJoints??n.stochastic?.joints,i=n.stochastic?.diameter??n.thickness,a=r?.fillet??0,o=r?.nodeScale??1;t.textContent=r?`Ø ${Q(i*o)} mm at the joints, Ø ${Q(i)} mm mid-strut`+(a?`, rounded with a ${Q(a)} mm fillet.`:`.`):``;let s=Fd(n.pattern).strut?et(n):null;if(!s){e.replaceChildren();return}let c=n.cellDimensions??[n.cell,n.cell,n.cell],l=G(`overhang-angle`).valueAsNumber;if(!(l>0&&l<90)||!c.every(e=>e>0)){e.replaceChildren(Object.assign(document.createElement(`li`),{textContent:`Enter an overhang angle between 0° and 90°.`}));return}let u=Gt(s,c,{overhangAngle:l}),d=[u.flatCount?`${u.flatCount} of ${u.count} struts in each cell are flatter than ${Q(l)}° (the flattest is ${Q(u.shallowest)}°). The longest of them spans ${Q(u.longestFlat)} mm between joints.`:`All ${u.count} struts in each cell are at least ${Q(l)}° from the build plate (the flattest is ${Q(u.shallowest)}°).`,`${Q(u.connectivity)} struts meet at each joint on average: ${u.behaviour===`stretch`?`likely stretch-dominated (nodal connectivity 12 or more, by Maxwell's rule), stiff for its weight.`:`likely bending-dominated (nodal connectivity under 12, by Maxwell's rule), more compliant for its weight.`}`];u.flatCount&&n.gradient!==`none`&&d.push(`With grading, spans change along the part; this uses the starting cell size.`),u.flatCount&&d.push(`Smaller cells, thicker struts, rounded joints, or turning the part on the build plate shorten or support these spans.`),e.replaceChildren(...d.map(e=>Object.assign(document.createElement(`li`),{textContent:e})))}function p1(e,t,n,r){return Object.hasOwn(Ht,e)&&!t&&!n&&!r}function m1(){let e=b_.value,{stochastic:t,surface:n,periodic:r,solid:i,tpms:a,strut:o,conformal:s,variation:c,regions:l,thickness:u}=Fd(e),d=!t&&G(`mesher`).value===`webgpu-tolerance`,f=G(`settings-view`),p={geometry:!0,placement:r,variation:t||c||i&&G(`shell-enabled`).checked,regions:!t,analysis:!t,tools:!0};for(let e of f.options)e.hidden=e.disabled=!p[e.value];p[f.value]||(f.value=`geometry`);let m={"solid-cell-panel":i,"face-cell-panel":e===`custom-face`,"custom-cell-panel":e===`custom`,"voronoi-panel":t,"surface-settings":n,"csv-panel":c,"tpms-offset-field":a,"pattern-transition-field":a,"density-panel":c,"probe-panel":u&&!n,"region-settings":l,"sweep-settings":!t&&!n&&!i,"stochastic-variation":t,"grading-options":!t,"gradient-panel":c,"thickness-fields-panel":c,"regular-export-options":!t&&!d,"beam-filters":o||n,"feature-edges-settings":!t,"strut-joints-panel":o||t,"beam-section-panel":o&&!(s&&!(c&&G(`grading`).checked)&&(G(`cylindrical`).checked||G(`spherical`).checked)),"strut-print-panel":o};for(let e of document.querySelectorAll(`[data-lattice-view]`))e.hidden=e.dataset.latticeView!==`any`&&e.dataset.latticeView!==f.value||m[e.id]===!1;f.dispatchEvent(new Event(`settings-view-sync`));for(let e of G(`settings-form`).querySelectorAll(`input, select, textarea`))e.disabled=Y;G(`pattern-description`).textContent=__[e],G(`thickness-label`).textContent=o||n?`Beam diameter`:`Sheet thickness`,G(`base-dimensions`).classList.toggle(`paired-fields`,r&&!i),G(`base-dimensions`).hidden=t,G(`cell-size-field`).hidden=!r,G(`base-thickness-field`).hidden=!u,G(`map-metrics`).hidden=t,G(`quality-field`).hidden=d,G(`sample-spacing-field`).hidden=d||G(`quality`).value!==`custom`,G(`mesh-tolerance-field`).hidden=G(`mesh-min-feature-field`).hidden=!d,G(`mesh-tolerance`).disabled=G(`mesh-min-feature`).disabled=Y||!d,G(`mesher-field`).hidden=t,G(`voronoi-boundary-field`).hidden=e!==`voronoi`,G(`voronoi-surface-seeds-field`).hidden=e!==`voronoi`,G(`foam-fields`).hidden=e!==`foam`,G(`branch-fields`).hidden=e!==`branched`,G(`voronoi-override-length`).closest(`label`).hidden=!G(`voronoi-override-diameter`).value&&!G(`voronoi-override-length`).value,G(`regular-inspector`).hidden=t,G(`stochastic-inspector`).hidden=!t,G(`periodic-beam-export`).hidden=!o&&!n,G(`beam-format-field`).hidden=!o&&!n&&!t,G(`refine-gyroid-field`).hidden=e!==`gyroid`,G(`export-simplify-tolerance-field`).hidden=!G(`export-simplify-curved`).checked;let h=c&&G(`grading`).checked,g=s&&!h&&G(`spherical`).checked,_=g||s&&!h&&G(`cylindrical`).checked;G(`grading`).closest(`label`).hidden=!c||_,G(`gradient-controls`).hidden=!c||!G(`grading`).checked,G(`attachment-enabled`).closest(`label`).hidden=!c,G(`surface-ties-field`).hidden=G(`surface-ties-note`).hidden=!p1(e,h,g,_&&!g),G(`cylindrical-field`).hidden=G(`spherical-field`).hidden=!s||G(`grading`).checked,G(`quad-export`).disabled=Y||!G(`quad-file`).files.length,G(`quad-preview`).disabled=G(`quad-export`).disabled||!K,G(`quad-export-stl`).disabled=G(`quad-export`).disabled,G(`voronoi-export`).disabled=Y||!k1(),G(`voronoi-preview`).disabled=G(`voronoi-export`).disabled||!K;let v=G(`warp-pattern`).value===`custom`&&!I_;G(`warp-custom-needed`).hidden=!v,G(`warp-export`).disabled=Y||!k1()||v,G(`warp-preview`).disabled=G(`warp-export`).disabled||!K,G(`warp-stl`).disabled=G(`warp-export`).disabled;let y=G(`surface-refinement`).value===`target`;G(`surface-collapse-length-field`).hidden=!Qe(G(`pattern`).value)||y,G(`surface-collapse-length`).disabled=Y||G(`surface-collapse-length-field`).hidden,G(`surface-collapse-crease-field`).hidden=!Qe(G(`pattern`).value)||!y&&!G(`surface-collapse-length`).value,G(`surface-collapse-crease`).disabled=Y||G(`surface-collapse-crease-field`).hidden,G(`surface-improve-triangles-field`).hidden=!Qe(G(`pattern`).value),G(`surface-improve-triangles`).disabled=Y||G(`surface-improve-triangles-field`).hidden,G(`surface-coarsen-field`).hidden=!Qe(G(`pattern`).value),G(`surface-coarsen`).disabled=Y||G(`surface-coarsen-field`).hidden,G(`surface-merge-runs-field`).hidden=!Qe(G(`pattern`).value),G(`surface-merge-runs`).disabled=Y||G(`surface-merge-runs-field`).hidden,G(`surface-omit-flat-field`).hidden=G(`pattern`).value!==`surface-edge`,G(`surface-omit-flat`).disabled=Y||G(`surface-omit-flat-field`).hidden,G(`surface-seam-angle-field`).hidden=G(`surface-omit-flat-field`).hidden||!G(`surface-omit-flat`).checked,G(`surface-seam-angle`).disabled=Y||G(`surface-seam-angle-field`).hidden,G(`surface-refinement-field`).hidden=!Qe(G(`pattern`).value),G(`surface-refinement`).disabled=Y||G(`surface-refinement-field`).hidden,G(`surface-split-count-field`).hidden=G(`surface-refinement-field`).hidden||G(`surface-refinement`).value!==`passes`,G(`surface-split-count`).disabled=Y||G(`surface-split-count-field`).hidden,G(`surface-edge-length-field`).hidden=G(`surface-refinement-field`).hidden||![`length`,`target`].includes(G(`surface-refinement`).value),G(`surface-edge-length-label`).textContent=y?`Target edge spacing (mm)`:`Maximum edge length (mm)`,G(`surface-edge-length`).disabled=Y||G(`surface-edge-length-field`).hidden,G(`cylinder-settings`).hidden=!_,G(`sphere-options`).hidden=!g,G(`cylinder-axial-field`).hidden=g,G(`cylinder-straight-field`).hidden=g||!o;for(let e of G(`cylinder-settings`).querySelectorAll(`input`))e.disabled=Y||!_||!!e.closest(`[hidden]`);G(`face-cell-file`).disabled=G(`solid-cell-file`).disabled=Y,G(`custom-cell-file`).disabled=G(`custom-cell-edit`).disabled=Y,G(`custom-cell-export`).disabled=G(`custom-cell-export-csv`).disabled=Y||!I_,G(`csv-blend-field`).hidden=G(`csv-thickness-outside`).value!==`blend`,G(`csv-blend-width`).disabled=Y||G(`csv-blend-field`).hidden,G(`csv-thickness-file`).disabled=G(`csv-thickness-clear`).disabled=Y,B_.sync(Y,c);let b=c&&G(`fields-enabled`).checked;G(`grading`).disabled=Y||b,b&&(G(`gradient-controls`).hidden=!0),G(`radial-target`).querySelector(`[value="lattice"]`).disabled=b;let x=G(`probe-field`);x.querySelector(`[value=offset]`).disabled=!a,a||(x.value=`thickness`),G(`tpms-offset`).disabled=G(`offset-axis`).disabled=G(`tpms-form`).disabled=Y||!a;let S=G(`transition-axis`).value,C=![`x`,`y`,`z`].includes(S);G(`transition-band-fields`).hidden=C,G(`transition-region-fields`).hidden=!C,G(`transition-sy-field`).hidden=S!==`box`,G(`transition-sz-field`).hidden=S===`sphere`;for(let e of[`transition-pattern`,`transition-axis`,`transition-from`,`transition-to`,`transition-cx`,`transition-cy`,`transition-cz`,`transition-sx`,`transition-sy`,`transition-sz`,`transition-band`])G(e).disabled=Y||!a||!!G(e).closest(`[hidden]`);G(`transition-sx-label`).textContent=S===`box`?`Size X`:`Diameter`,G(`transition-sz-label`).textContent=S===`box`?`Size Z`:`Height`;for(let t of G(`transition-pattern`).options)t.disabled=t.value===e;G(`offset-end-field`).hidden=!a||G(`offset-axis`).value===`none`,G(`offset-end`).disabled=Y||G(`offset-end-field`).hidden,G(`probe-thickness`).disabled=Y||!q,G(`preview-thickness`).disabled=Y||!q,G(`calibrate-density`).disabled=Y,G(`calibrate-part-density`).disabled=Y||!q;let w=c||i&&G(`shell-enabled`).checked;G(`radial-enabled`).disabled=Y||!w||c&&G(`grading`).checked,G(`radial-fields`).hidden=!w||c&&G(`grading`).checked||!G(`radial-enabled`).checked;for(let e of G(`radial-fields`).querySelectorAll(`input`))e.disabled=Y||G(`radial-fields`).hidden;G(`radial-target`).querySelector(`[value="offset"]`).disabled=!a,G(`radial-target`).querySelector(`[value="shell"]`).disabled=!G(`shell-enabled`).checked,G(`radial-target`).closest(`label`).hidden=i,G(`radial-target`).disabled=Y||G(`radial-fields`).hidden||i,G(`radial-reference`).disabled=Y||G(`radial-fields`).hidden,G(`radial-reference`).querySelector(`[value="faces"]`).disabled=!Z.faces.length,G(`shell-coverage`).querySelector(`[value="faces"]`).disabled=!Z.faces.length,G(`radial-ramp`).disabled=Y||G(`radial-fields`).hidden,N1(),G(`radial-path-field`).hidden=![`path`,`smooth`].includes(G(`radial-reference`).value),G(`radial-path`).disabled=Y||G(`radial-fields`).hidden||G(`radial-path-field`).hidden;for(let e of[`x`,`y`,`z`]){let t=G(`radial-${e}`);t.closest(`label`).hidden=[`surface`,`faces`,`path`,`smooth`].includes(G(`radial-reference`).value),t.disabled=Y||G(`radial-fields`).hidden||t.closest(`label`).hidden}G(`radial-end-fields`).hidden=G(`radial-reference`).value!==`segment`;for(let e of G(`radial-end-fields`).querySelectorAll(`input`))e.disabled=Y||G(`radial-fields`).hidden||G(`radial-end-fields`).hidden;G(`attachment-fields`).hidden=!c||!G(`attachment-enabled`).checked;for(let e of[`attachment-band`,`attachment-extra`])G(e).disabled=Y||G(`attachment-fields`).hidden;G(`import-mask`).disabled=Y||!q,G(`add-region`).disabled=Y,G(`add-drain-holes`).disabled=Y||!q||!G(`shell-enabled`).checked;for(let e of G(`regions`).querySelectorAll(`button`))e.disabled=Y;for(let e of G(`regions`).children){let t=e.querySelector(`[data-mode]`);t.querySelector(`[value="thickness"]`).disabled=i,e.hidden=i&&t.value===`thickness`}for(let e of G(`regions`).querySelectorAll(`input`))e.disabled=Y||!!e.closest(`[hidden]`);let T=[`custom-face`,`custom-solid`].includes(G(`pattern`).value);G(`thickness`).disabled=Y||!u,G(`pattern`).value===`custom-solid`&&(G(`probe-thickness`).disabled=!0,G(`preview-thickness`).disabled=!0),G(`face-repeat-field`).hidden=!T,G(`face-repeat-axis`).disabled=Y||!T,G(`preview-cell`).disabled=Y||!K||Qe(G(`pattern`).value),G(`pick-anchor`).disabled=Y||_||G(`grading`).checked||!K||!q,G(`pick-anchor`).disabled&&G(`pick-anchor`).getAttribute(`aria-pressed`)===`true`&&_1(),r1(),G(`cell-anchor`).disabled=Y||_||G(`grading`).checked,G(`cell-anchor`).closest(`label`).hidden=G(`pick-anchor`).hidden=_;let E=!_&&!G(`grading`).checked&&G(`cell-anchor`).value===`custom`;G(`anchor-controls`).hidden=!E;for(let e of[`x`,`y`,`z`])G(`anchor-${e}`).disabled=Y||!E;G(`rotation-z`).disabled=Y||G(`grading`).checked,G(`regular-honeycomb`).hidden=G(`pattern`).value!==`honeycomb`,G(`regular-honeycomb`).disabled=Y||G(`grading`).checked,G(`independent-spacing`).closest(`label`).hidden=_,G(`independent-spacing`).disabled=Y||_||G(`grading`).checked;let D=!_&&!G(`grading`).checked&&G(`independent-spacing`).checked;G(`spacing-controls`).hidden=!D,G(`cell-y`).disabled=G(`cell-z`).disabled=Y||!D;for(let e of[`axis`,`cell-end`,`thickness-end`])G(e).disabled=Y||!G(`grading`).checked;G(`shell`).disabled=Y||!G(`shell-enabled`).checked,G(`shell-coverage`).disabled=G(`shell`).disabled,G(`shell-coverage-field`).hidden=!G(`shell-enabled`).checked,G(`cavity-shell-field`).hidden=!G(`shell-enabled`).checked||G(`shell-coverage`).value!==`separate`,G(`feature-edges-fields`).hidden=!G(`feature-edges-enabled`).checked,s1(),G(`shell-blend-field`).hidden=!G(`shell-enabled`).checked,G(`shell-blend`).disabled=Y||G(`shell-blend-field`).hidden,G(`cavity-shell`).disabled=Y||G(`cavity-shell-field`).hidden;for(let e of G(`settings-form`).querySelectorAll(`input, select, textarea`))e.closest(`[hidden]`)&&(e.disabled=!0);d1()}function h1(e){let t=document.createElement(`fieldset`);t.innerHTML=`<legend>Region</legend>
    <label class="field"><span>Mode</span><select data-mode><option value="fill">Fill with lattice</option><option value="preserve">Preserve solid</option><option value="exclude">Exclude material</option><option value="reinforce">Reinforce exterior shell</option><option value="thickness">Vary lattice thickness</option><option value="lattice">Vary lattice cell size</option></select></label>
    <label class="field" hidden><span>Thickness change (mm)</span><input data-delta type="number" required step="any"></label>
    <label class="field" hidden><span>Target cell size (mm)</span><input data-cellsize type="number" required min="0.001" step="any"></label>
    <label class="field" hidden><span>Inward transition width (mm)</span><input data-band type="number" required min="0.001" step="any"></label>
    <label class="field" hidden><span>Local shell thickness (mm)</span><div class="input-unit"><input data-reinforcement type="number" required min="0.001" step="any"></div></label>
    <label class="field"><span>Shape</span><select data-shape><option value="box">Box</option><option value="sphere">Sphere</option><option value="cylinder">Z-axis cylinder</option></select></label>
    <div class="paired-fields">${[`X`,`Y`,`Z`].map(e=>`
      <label class="field"><span>${e} center (mm)</span><div class="input-unit"><input data-center type="number" required step="any"></div></label>
      <label class="field"><span>${e} size (mm)</span><div class="input-unit"><input data-size type="number" value="5" required min="0.001" step="any"></div></label>
    `).join(``)}</div>
    <button type="button" class="quiet">Remove region</button>`;let n=t.querySelector(`[data-mode]`),r=t.querySelector(`[data-reinforcement]`);n.value=e.mode,r.value=e.thickness??2,t.querySelector(`[data-delta]`).value=e.delta??.4,t.querySelector(`[data-cellsize]`).value=e.cell??3,t.querySelector(`[data-band]`).value=e.band??1;function a(){r.closest(`label`).hidden=n.value!==`reinforce`,r.disabled=Y||n.value!==`reinforce`;let e=t.querySelector(`[data-cellsize]`);e.closest(`label`).hidden=n.value!==`lattice`,e.disabled=Y||n.value!==`lattice`;let i=t.querySelector(`[data-delta]`);i.closest(`label`).hidden=n.value!==`thickness`,i.disabled=Y||n.value!==`thickness`;let a=t.querySelector(`[data-band]`);a.closest(`label`).hidden=![`thickness`,`lattice`].includes(n.value),a.disabled=Y||a.closest(`label`).hidden}n.addEventListener(`input`,a),a();let o=t.querySelector(`[data-shape]`);if(e.shape===`mesh`){i(e.positions),t.mask=e,t.querySelector(`.paired-fields`).remove();let n=document.createElement(`p`);n.textContent=e.name,o.closest(`label`).replaceWith(n)}else{o.value=e.shape??`box`;let n=()=>{let e={box:[`X size`,`Y size`,`Z size`],sphere:[`Diameter`],cylinder:[`Diameter`,`Height`]}[o.value];t.querySelectorAll(`[data-size]`).forEach((t,n)=>{let r=t.closest(`label`);r.hidden=n>=e.length,t.disabled=Y||r.hidden,r.hidden||(r.querySelector(`span`).textContent=`${e[n]} (mm)`)})};o.addEventListener(`input`,n);for(let n of[`center`,`size`])t.querySelectorAll(`[data-${n}]`).forEach((t,r)=>{t.value=e[n][r]??5});n()}t.querySelector(`button`).addEventListener(`click`,()=>{t.remove(),m1(),b1(),P1()}),G(`regions`).append(t)}G(`add-region`).addEventListener(`click`,()=>{h1({mode:`preserve`,center:[0,0,0],size:[5,5,5]}),m1(),b1(),P1()}),G(`import-mask`).addEventListener(`click`,()=>G(`mask-file`).click());function g1(e,{diameter:t,perSide:n,sides:r}){if(!q||!S_)throw Error(`Load a part first.`);let i=vt(q);try{let a=Ld(e),o=null,s=``;try{let n=m({...e,regions:[]},S_.bounds);o=(e,r,i)=>n(e,r,i,-(a+t/4))}catch(e){s=e.message}let c=S_.bounds.min[0]-1,{regions:l,holes:u}=Rd(q,S_.bounds,{diameter:t,shell:a,perSide:n,sides:r,field:o,inside:(e,t,n)=>i.crossings(c,t,n,1e-5).filter(t=>t<e).length%2==1}),d=u.filter(e=>e.betweenStruts===!1).length,f=r.filter(e=>!u.some(t=>t.side===e));return{regions:l,message:u.length?`Added ${u.length} drain hole${u.length===1?``:`s`} as exclude regions.`+(d?` ${d} could not avoid a strut; move ${d===1?`it`:`them`} or change the phase if needed.`:``)+(s?` The lattice could not be checked here (${s.replace(/\.$/,``)}), so the holes may land on struts: check them in the preview.`:``)+(f.length?` No flat ${f.join(` or `)} face was large enough for a hole.`:``):`No flat ${r.join(` or `)} face is large enough for a ${Q(t)} mm hole. Add an exclude cylinder by hand instead.`}}finally{i.dispose()}}G(`add-drain-holes`).addEventListener(`click`,()=>{if(!q||!G(`shell-enabled`).checked)return;let e=G(`drain-status`);try{let t={both:[`bottom`,`top`],bottom:[`bottom`],top:[`top`]}[G(`drain-sides`).value],{regions:n,message:r}=g1(i1(),{diameter:G(`drain-diameter`).valueAsNumber,perSide:G(`drain-count`).valueAsNumber,sides:t});for(let e of n)h1(e);m1(),b1(),P1(),e.textContent=r}catch(t){e.textContent=t.message}}),G(`mask-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(e.target.value=``,!t||Y||!q)return;let n=++X;$(!0,`Checking STL region`);try{t.size>4e6&&G_(`This STL region is over 4 MB. Importing it may take longer.`);let e=await t.arrayBuffer();if(n!==X)return;let r=new po().parse(e),i=r.attributes.position.array.map((e,t)=>e*Z.scale-E_[t%3]);r.dispose();let a={shape:`mesh`,mode:`exclude`,name:t.name,positions:Array.from(i)};Ae(G_,()=>me([...i1().regions,a]));let{report:o}=await B1({type:`inspect`,positions:i});if(n!==X)return;if(o.openEdges||o.nonManifoldEdges||o.degenerate)throw Error(`The STL region must be a closed mesh.`);h1(a),$(!1),b1(),P1(),K_()}catch(e){n===X&&z_(e.message,!0)}finally{n===X&&($(!1),I1())}});function _1(){H_.stopPicking(),k_?.stopPicking?.(),G(`choose-faces`).getAttribute(`aria-pressed`)===`true`&&(G(`choose-faces`).setAttribute(`aria-pressed`,`false`),G(`choose-faces`).textContent=`Select faces for fields`,K?.setAnchorPick(null)),G(`pick-cad-face`).setAttribute(`aria-pressed`,`false`),G(`pick-cad-face`).textContent=`Select STEP face`;let e=G(`pick-anchor`);e.getAttribute(`aria-pressed`)===`true`&&(K?.setAnchorPick(null),e.setAttribute(`aria-pressed`,`false`),e.textContent=`Pick anchor on source`)}var v1=kl(i1());function y1(){G(`undo-settings`).disabled=Y||!v1.canUndo,G(`redo-settings`).disabled=Y||!v1.canRedo}function b1(){A_(),G(`settings-form`).checkValidity()&&(v1.record(i1()),O1(),k_?.panelsChanged()),y1()}function x1(e){let t=e.criteria,n=t.axis&&t.axis!==`any`?` · ${t.axis.toUpperCase()} within ${t.maximumAngle??90}°`:``,r=t.connectivity&&t.connectivity!==`any`?` · ${t.connectivity}`:``;return`${e.action===`remove`?`Remove`:`Keep only`} ${t.minimumLength||0}–${t.maximumLength??`any`} mm${n}${r}`}function S1(e){let t=document.createElement(`div`);t.className=`field`,t.edit=e;let n=document.createElement(`span`);n.textContent=x1(e);let r=document.createElement(`button`);return r.type=`button`,r.textContent=`✕`,r.setAttribute(`aria-label`,`Drop this beam edit`),r.addEventListener(`click`,()=>{Y||(t.remove(),C1(),G(`beam-view`).hidden||pv(),b1())}),t.append(n,r),t}function C1(){let e=G(`beam-edits`).children.length;G(`beam-edit-count`).textContent=e?`${e} committed beam edit${e>1?`s`:``} applied on top of the filters`:``}for(let[e,t]of[[`beam-remove`,`remove`],[`beam-keep`,`keep`]])G(e).addEventListener(`click`,()=>{if(Y)return;let e=G(`beam-min-length`).value?G(`beam-min-length`).valueAsNumber:0,n=G(`beam-max-length`).value?G(`beam-max-length`).valueAsNumber:1/0,r=G(`beam-max-angle`).value?G(`beam-max-angle`).valueAsNumber:90;if(!Number.isFinite(e)||e<0||!(n===1/0||Number.isFinite(n)&&n>0&&n>=e)||!Number.isFinite(r)||r<0||r>90){z_(`Enter valid beam edit bounds: lengths of 0 mm or more with a positive maximum at or above the minimum, and an angle from 0 to 90 degrees.`,!0);return}let i={minimumLength:e,axis:G(`beam-axis`).value,maximumAngle:r,connectivity:G(`beam-connectivity`).value,...n===1/0?{}:{maximumLength:n}};G(`beam-edits`).append(S1({action:t,criteria:i})),C1(),G(`beam-view`).hidden||pv(),b1()});function w1(){let e=k_?.projectScript(),t=Z.snapshot(i1()),n=X_.snapshot();n&&(t.source.printCheck=n);let r=H_.loadCase();r&&(t.source={...t.source,loadCase:r});let i=W_.rows();return i&&(t.source={...t.source,latticeChecks:i}),{...t,...e?{script:e}:{}}}async function T1(e){if(Y)throw Error(`Wait for the current job to finish.`);if(!k1())throw Error(`Open a closed part first.`);$(!0,`Building to measure the volume`);try{let t=(await Q1(e,s0)).stats.topology?.volume;if(!Number.isFinite(t))throw Error(`The build has no closed volume to measure.`);return t}finally{$(!1),I1()}}function E1(){X_.validate();let e=w1();return Ae(G_,()=>El(e.source,e.settings,e.positions,e.script))}var D1=Td(wd,e=>{G(`autosave-status`).textContent=e});function O1(){Z.raw&&D1.schedule(w1())}document.addEventListener(`visibilitychange`,()=>{document.hidden&&D1.flush()}),window.addEventListener(`pagehide`,D1.flush);function k1(){return!!q&&!!S_&&!S_.openEdges&&!S_.nonManifoldEdges&&!S_.degenerate}function $(e,t=``){Y=e,Q_.setBusy(e),$_.setBusy(e),e1.setBusy(e),X_.setBusy(e),G(`geometry-backend`).disabled=e,e&&_1(),G(`busy-panel`).hidden=!e,G(`cancel`).hidden=!e,G(`generate`).disabled=e||!k1(),G(`file-input`).disabled=e,G(`units`).disabled=e,G(`sample-button`).disabled=e,G(`repair-mesh`).disabled=e,G(`pick-cad-face`).disabled=e,G(`choose-faces`).disabled=G(`clear-faces`).disabled=e,H_.setBusy(e),U_.setBusy(e),W_.setBusy(e),G(`shape-body`).disabled=G(`unshape-body`).disabled=e,G(`face-grid-diameter`).disabled=G(`export-face-grid-stl`).disabled=e;for(let t of[`face-grid-u`,`face-grid-v`,`preview-face-grid`,`export-face-grid`])G(t).disabled=e;H0(),G(`dropzone`).setAttribute(`aria-disabled`,String(e)),G(`review-export`).disabled=G(`export`).disabled=e||!J||w_,G(`refine-gyroid`).disabled=e,G(`export-quality`).disabled=e,G(`mesh-format`).disabled=e,G(`export-deviation-report`).disabled=e,G(`export-simplify`).disabled=e,G(`export-simplify-curved`).disabled=e,G(`export-simplify-deviation`).disabled=e,G(`export-deviation-overlay`).disabled=e||!K,G(`beam-format`).disabled=e,G(`export-beams`).disabled=e||!k1(),G(`preview-beams`).disabled=e||!K||!k1();for(let t of G(`beam-filters`).querySelectorAll(`input, select, button`))t.disabled=e;G(`save-settings`).disabled=e||!J||w_;for(let t of[`preset-name`,`save-preset`,`load-preset`])G(t).disabled=e;G(`sweep-values`).disabled=e,G(`sweep-parameter`).disabled=e,G(`run-sweep`).disabled=e||!k1(),G(`save-sweep`).disabled=e||!M_,G(`export-sweep`).disabled=e||!M_;for(let t of G(`sweep-results`).querySelectorAll(`button`))t.disabled=e||!k1();G(`save-project`).disabled=e||!q,m1(),y1(),e&&(G(`busy-stage`).textContent=t,G(`progress`).value=0,G(`busy-percent`).textContent=`…`)}var A1=0;function j1(e){G(`radial-ramp`).value=e.map(e=>e.join(`, `)).join(`
`),G(`radial-ramp`).dispatchEvent(new Event(`change`,{bubbles:!0}))}function M1(){return i1().radialThickness?.ramp??[[0,0],[1,1]]}function N1(){let e=G(`radial-ramp-preview`),t=G(`radial-ramp-caption`);if(e.hidden=!0,G(`ramp-editor`).hidden=!0,t.textContent=``,G(`radial-fields`).hidden)return;let n=i1();if(!n.radialThickness)return;try{se(n)}catch(e){t.textContent=e.message;return}let{radius:r,outer:i,minimum:a,maximum:o,ramp:s,target:c}=n.radialThickness,l=d({...n,thickness:c===`offset`?n.tpmsOffset??0:c===`shell`?n.shell:n.thickness,radialThickness:{surface:!0,radius:r,outer:i,minimum:a,maximum:o,ramp:s,target:c}},{min:[0,0,0],max:[1,1,1]}),u=M1();A1=Math.min(A1,u.length-1);let f=G(`ramp-point`);f.options.length!==u.length&&f.replaceChildren(...u.map((e,t)=>new Option(t+1,t))),f.value=A1;let p=A1===0||A1===u.length-1,m=G(`ramp-distance`),h=G(`ramp-weight`);if(h.value=u[A1][1],m.disabled=h.disabled=G(`ramp-remove`).disabled=Y||p,!p){let e=u[A1-1][0],t=u[A1+1][0],n=(t-e)/1e3;m.min=Math.min(u[A1][0],e+n),m.max=Math.max(u[A1][0],t-n)}m.value=u[A1][0],G(`ramp-add`).disabled=Y,f.disabled=Y,G(`ramp-editor`).hidden=!1;let g=e.width,_=e.height,v=Array.from({length:g-24+1},(e,t)=>t/(g-24));for(let[e]of s??[])v.push(e);v.sort((e,t)=>e-t);let y=v.map(e=>l(0,0,0,e*r,0)),b=y.reduce((e,t)=>Math.min(e,t),1/0),x=y.reduce((e,t)=>Math.max(e,t),-1/0),S=e.getContext(`2d`);S&&(S.clearRect(0,0,g,_),S.strokeStyle=`#465741`,S.strokeRect(12,12,g-24,_-24),S.beginPath(),y.forEach((e,t)=>{let n=12+v[t]*(g-24),r=_-12-(x===b?.5:(e-b)/(x-b))*(_-24);t===0?S.moveTo(n,r):S.lineTo(n,r)}),S.strokeStyle=`#c4ef92`,S.lineWidth=2,S.stroke(),u.forEach(([e],t)=>{let n=l(0,0,0,e*r,0),i=_-12-(x===b?.5:(n-b)/(x-b))*(_-24);S.beginPath(),S.arc(12+e*(g-24),i,t===A1?5:3,0,2*Math.PI),S.fillStyle=t===A1?`#ffffff`:`#c4ef92`,S.fill()}),e.hidden=!1,t.textContent=`0–`+Q(r)+` mm from reference · `+Q(b)+`–`+Q(x)+(c===`offset`?` TPMS level`:` mm thickness`))}function P1(){K?.setDeviationSegments(),N1(),G(`density-calibration`).textContent=``,e0(),wv(),G(`probe-result`).textContent=``,pv(),J&&(w_=Ol(i1())!==Ol(D_),w_&&t1.invalidate(),G(`result-badge`).textContent=w_?`SETTINGS CHANGED`:R1(D_),G(`result-badge`).classList.toggle(`stale`,w_),G(`mesh-tolerance-report`).hidden=w_||!J.stats.meshTolerance,G(`review-export`).disabled=G(`export`).disabled=Y||w_,G(`save-settings`).disabled=Y||w_,Y_()),en(b_.value)&&vv(),I1(),F1()}function F1(){K?.setRegions(G(`show-regions`).checked?i1().regions??[]:[])}G(`show-regions`).addEventListener(`change`,e=>{e.stopPropagation(),F1()}),G(`show-regions`).addEventListener(`input`,e=>e.stopPropagation());function I1(){if(q){G(`map-metrics`).textContent=``;try{if(en(b_.value)){let e=i1();Jt(e);let t=L1(e.stochastic);G(`resolution-note`).hidden=!1,G(`resolution-note`).textContent=`${Q(t.step)} mm sample spacing · about ${(t.points/1e6).toFixed(2)}M samples${t.warning?` · `+t.warning:``}`,G(`resolution-note`).classList.toggle(`warning`,!!t.warning),G(`generate`).disabled=Y||!k1();return}let e=i1(),t=Ae(G_,()=>I(S_.bounds,e)),n=t.mapMetrics;n&&(G(`map-metrics`).textContent=`Local spacing `+Q(n.minimumSpacing)+`–`+Q(n.maximumSpacing)+` mm · min Jacobian `+n.minimumJacobian.toPrecision(3)+` mm⁻³`),G(`resolution-note`).hidden=!1;let r=e.mesher===`webgpu-tolerance`?`initial reference spacing`:`sample spacing`;G(`resolution-note`).textContent=`${Q(t.step)} mm ${r} · ${(t.points/1e6).toFixed(2)}M samples${t.warning?` · `+t.warning:``}`,G(`resolution-note`).classList.toggle(`warning`,!!t.warning),G(`generate`).disabled=Y||!k1()}catch(e){G(`resolution-note`).hidden=!1,G(`resolution-note`).textContent=e.message,G(`resolution-note`).classList.add(`warning`),G(`generate`).disabled=!0}}}function L1(e){let t=We(s(e),e),n=Math.max(e.diameter,e.endDiameter,e.diameterOverride?.diameter??0),{min:r,max:i}=S_.bounds,a=r.reduce((e,r,a)=>e*(Math.ceil((i[a]-r+n)/t)+5),1);return{step:t,points:a,warning:O(a)}}function R1(e){return e.mesher===`webgpu-tolerance`?`WEBGPU DEVIATION PREVIEW`:(e.stochastic&&(e=e.stochastic),e.sampleSpacing===void 0?e.quality?`${e.quality.toUpperCase()} PREVIEW`:`STOCHASTIC PREVIEW`:`${Q(e.sampleSpacing)} MM SPACING PREVIEW`)}async function z1(e,t,n){let r=ba(e,t,{...n,onProgress(e){e.warning?G_(e.warning):n.onProgress?.(e)}});C_=r;try{return await r.promise}finally{C_===r&&(C_=null)}}function B1(e,t,n=[]){return z1(new Worker(new URL(new URL(`geometry.worker-GUBE6yRF.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),e,{onProgress:t,transfer:n,read(e){if(e.type===`error`)throw Error(e.message);return e}})}function V1(){N_?.terminate(),N_=null}G(`app-version`).textContent=`v${Ql}${Du()?` · desktop`:``}`;var H1=!1;ad().then(e=>{e&&(H1=!0,H_.engineChanged())});var U1=!1,W1=Qu().then(e=>(U1=e,e&&(G(`live-rebuild-field`).hidden=!1),e)),G1=[`webgpu`,`webgpu-tolerance`],K1=()=>Du();if(!K1())for(let e of G1)G(`mesher`).querySelector(`option[value="${e}"]`)?.remove();Du()&&(G(`live-rebuild-field`).hidden=!1,globalThis.simplicitDiagnostics.benchmarkTransfer=Ou,globalThis.simplicitDiagnostics.compareGpuDistances=async()=>{let[{invoke:e},{sampleGpuDistances:t},{createSolid:n,sourceDistanceRange:r},{encodeEngineRequest:i}]=await Promise.all([Eu(()=>import(`./core-CSf8FaVs.js`),__vite__mapDeps([0,1]),import.meta.url),Eu(()=>import(`./webgpu-distance-JYNdy2bj.js`),[],import.meta.url),Eu(()=>import(`./mesh-tH6nAVJ8.js`),__vite__mapDeps([3,4]),import.meta.url),Eu(()=>import(`./engine-protocol-DU2YWFpr.js`),__vite__mapDeps([5,6]),import.meta.url)]),a={...i1(),mesher:`standard`},o=I(Be(q),a),s=n(q);try{let n=performance.now(),{distances:c}=await t(s.bvh,o,r(a,o.step).maxDistance),l=(performance.now()-n)/1e3,u=performance.now(),d=new Float32Array(await e(`gpu_distances`,i(a,q))),f=(performance.now()-u)/1e3,p=0,m=0;for(let e=0;e<c.length;e++)Object.is(c[e],d[e])?p++:m=Math.max(m,Math.abs(c[e]-d[e]));let h=Be(q),g=Math.max(...h.min.map(Math.abs),...h.max.map(Math.abs),o.step),_=m/2**(Math.floor(Math.log2(g))-23);return{points:c.length,rustPoints:d.length,identical:p,largest:m,coordinateSteps:_,browserSeconds:l,rustSeconds:f,card:await e(`gpu_card`)}}finally{s.dispose()}});var q1=[`generate`,`voronoi-stl`];function J1(e){return q1.includes(e)&&(Du()||U1)}async function Y1(){if(Du())return`native`;if(await W1&&U1)return`wasm`;throw Error(`This copy of the web app has no Rust engine, so it cannot build lattices. Build it with npm run build:wasm before npm run build.`)}async function X1(e,t,n=!1){t?.({fraction:.02,stage:`Building with the Rust engine (WebAssembly)`});let r=ru(`WebAssembly engine: request sent to answer decoded`),i=cd(e,q,K?{coarseTriangles:yu}:{});C_=i;let a;try{a=await i.promise}catch(e){if(!e.engineStart)throw e;if(U1=!1,G(`live-rebuild-field`).hidden=!0,n)return null;throw Error(`${e.message} Lattices cannot be built in this browser.`)}finally{C_===i&&(C_=null),r()}if(iu(a.stats?.trace),a.status===`built`){if(!n)for(let e of a.warnings)G_(e);return a.engine=`wasm`,a}if(n)return console.warn(`Live rebuild skipped: ${a.status}: ${a.message}`),null;throw a.status===`unsupported`?Error(a.message.replace(/^The native engine/,`The Rust engine`)):Error(`The WebAssembly engine failed: ${a.message}`)}async function Z1(e,t,n=!1){t?.({fraction:.02,stage:`Building with the native engine`});let r=ru(`native engine: request sent to answer decoded`),i=e.mesher===`webgpu`,a=Iu(i?{...e,mesher:`standard`}:e,q,{previewTriangles:Mu(),...K?{coarseTriangles:yu}:{},...i?{gpu:!0}:{}},t&&(({fraction:e,stage:n})=>t({fraction:.02+.93*e,stage:n})));C_=a;let o;try{o=await a.promise}finally{C_===a&&(C_=null),r()}if(iu(o.stats?.trace),o.status===`built`){if(!n)for(let e of o.warnings)G_(e);return o}if(n)return console.warn(`Live rebuild skipped: ${o.status}: ${o.message}`),null;throw o.status===`unsupported`?Error(o.message):Error(`The native engine failed: ${o.message}`)}async function Q1(e,t,n=`generate`,r,i,{previewNormals:a=!1,live:o=!1}={}){let s=n===`voronoi-stl`?{...e,lattice:`stochastic`}:e,c=q1.includes(n),l=c?o?J1(n)?Du()?`native`:`wasm`:null:await Y1():null,u=l===`native`?await Z1(s,t,o):l===`wasm`?await X1(s,t,o):null;if(c&&!u)return null;let d=N_?void 0:q,f=u?{type:`finish-native`,positions:d,settings:e,previewNormals:a,engine:u.engine??`native`,mesh:{positions:u.positions,indices:u.indices,normals:u.normals,coarse:u.coarse,stats:u.stats}}:{type:n,positions:d,settings:e,point:r,field:i,previewNormals:a};f.retainedBytes=pn(J)+(av?.positions.byteLength??0)+(i0?.bytes.byteLength??0);let p=N_??new Worker(new URL(new URL(`geometry.worker-GUBE6yRF.js`,import.meta.url).href,``+import.meta.url),{type:`module`});N_=p;let m=ru(u?`geometry worker: pass the native mesh through`:`geometry worker: ${n}`);try{return await z1(p,f,{transfer:u?[u.positions.buffer,u.indices.buffer,...u.normals?[u.normals.buffer]:[],...u.coarse?[u.coarse.buffer]:[]]:[],retain:!0,onProgress:t,read(e){if(e.type===`error`)throw Error(e.message);return e}})}catch(e){throw N_===p&&V1(),e}finally{m()}}async function $1(e,t,n,r,{transfer:i=!1,...a}={}){let{file:o}=await z1(new Worker(new URL(new URL(`mesh-file.worker-CbLBp1CI.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),{format:e,positions:t,indices:n,offset:r,...a},{transfer:i?[t.buffer,n.buffer]:[],read(e){if(e.type===`error`)throw Error(e.message);return e}});return o}function e0(){G(`thickness-slice`).hidden=!0,G(`slice-result`).textContent=``}function t0(e,t){let n=t.map((t,n)=>{let{min:r,max:i}=S_.bounds,a=document.createElement(`li`),o=t.center.map((e,t)=>e+(r[t]+i[t])/2);if(a.textContent=`${Q(t.volume)} mm³ · Ø ${Q(t.diameter)} mm fit · (${o.map((e,t)=>Q(e+E_[t])).join(`, `)}) mm`,t.accessDiameter!==void 0&&(a.textContent+=` · Ø `+Q(t.accessDiameter)+` mm access`),K){let t=document.createElement(`button`);t.type=`button`,t.className=`quiet`,t.textContent=`Section at pocket`,t.setAttribute(`aria-label`,`Section at ${e===`restricted-pocket`?`narrow-access`:`enclosed`} pocket ${n+1}`),t.addEventListener(`click`,()=>{Q0(o)}),a.append(` `,t)}return a});G(e+`-list`).replaceChildren(...n),G(e+`-details`).hidden=!n.length}function n0(){t1.invalidate(),G(`stochastic-overview`).textContent=`Generate to see the solid mesh.`,G(`widest-connected-pore`).textContent=`—`,G(`inspect-widest-pore`).hidden=!0,G(`self-intersections`).textContent=`—`,G(`check-self-intersections`).hidden=!0,G(`local-density-results`).replaceChildren(),G(`local-density`).hidden=!0,G(`mesh-tolerance-report`).hidden=!0,M_=void 0,G(`sweep-results`).replaceChildren(),G(`sweep-status`).textContent=``,K?.setDeviationSegments(),t0(`void-pocket`,[]),t0(`restricted-pocket`,[]),e0(),G(`probe-result`).textContent=``,pv(),J=null,D_=null,w_=!1,Y_(),K?.clearLattice(),G(`result-badge`).textContent=`READY TO BUILD`,G(`result-badge`).classList.remove(`stale`),G(`density`).innerHTML=`—<small>%</small>`,G(`density-bar`).style.width=`0`;for(let e of[`triangles`,`spacing`,`build-time`,`export-size`,`topology`,`surface-components`,`lattice-density`,`mesh-density`,`enclosed-voids`,`restricted-voids`,`widest-void-access`])G(e).textContent=`—`;for(let e of[`stat-pattern`,`stat-cell`,`stat-thickness`,`stat-shell`])G(e).textContent=`—`}async function r0(e,t,n,r=!1,i=1,a,o=X_.snapshot(),s=[],c,l=[],u){let d=++X;$(!0,`Checking source geometry`),K_();try{let f=e!==Z.raw&&e!==av?.positions,p=f?[e instanceof ArrayBuffer?e:e.buffer]:[],{raw:m,centered:h,origin:g,report:_,hash:v,display:y}=await B1({type:`prepare-part`,input:e,scale:i,display:!!K,returnRaw:f},void 0,p);if(d!==X)return;if(_.triangles>1e6&&G_(`The source has more than one million triangles. Importing and building may use substantial memory.`),V1(),clearTimeout(w0),C0++,E0.reset(),Z=un({raw:m??e,name:t,kind:n,scale:i,hash:v,faces:s,selectedFace:c,chosen:l}),q=h,E_=g,S_=_,_1(),G(`pick-cad-face`).hidden=!K||!Z.faces.length,G(`face-set`).hidden=!K||!Z.faces.length,K0(),G(`units`).value=String(i),n0(),K?.setSource(q,S_.bounds,void 0,y),H_.partChanged(),U_.partChanged(),W_.partChanged(),k_?.partChanged?.(),H_.restoreLoadCase(u),A0(),V0(),X_.restore(o),a){let e=G(`settings-view`).value;B0(a);let t=T_&&[...G(`settings-view`).options].find(t=>t.value===e);t&&!t.disabled&&e!==G(`settings-view`).value&&(G(`settings-view`).value=e,G(`settings-view`).dispatchEvent(new Event(`change`)),G(`settings-view`).dispatchEvent(new Event(`settings-view-sync`)))}else for(let e of[...G(`regions`).children])e.mask&&e.remove();F1(),v1.reset(i1()),G(`model-name`).textContent=G(`project-name`).textContent=t,G(`model-dimensions`).textContent=S_.bounds.max.map((e,t)=>Q(e-S_.bounds.min[t])).join(` × `)+` mm`,G(`units-field`).hidden=n!==`stl`,G(`step-accuracy-field`).hidden=n===`stl`;let b=k1();return G(`source-health`).textContent=b?`Closed mesh · ${S_.triangles.toLocaleString()} triangles`:`${S_.openEdges} open edges · ${S_.nonManifoldEdges} non-manifold edges · ${S_.degenerate} degenerate faces`,G(`source-health`).classList.toggle(`warning`,!b),G(`repair-panel`).hidden=b,tv||(G(`repair-status`).textContent=``),ov||(G(`body-status`).textContent=``),b||z_(`This mesh needs repair before filling. Use Repair mesh, or export a watertight solid from CAD and import it again.`,!0),G(`view-title`).textContent=`Source geometry`,$(!1),I1(),r||O1(),r&&b&&await c0(),!0}catch(e){if(d!==X)return;G(`units`).value=String(Z.scale),$(!1),I1(),z_(e.message,!0)}}var i0=null;function a0(e){let t=Number(G(`step-accuracy`).value);return z1(new Worker(`./step.worker.js`),{buffer:e,linearDeflection:t},{transfer:[e],read(e){if(e.error)throw Error(e.error);return e}})}async function o0(e){if(mu(`opening a file`),!e||Y)return;if(!/\.(stl|step|stp|simplicit|json)$/i.test(e.name))return z_(`Choose an STL, STEP, project, or build settings file.`,!0);e.size>52428800&&G_(`This file is over 50 MiB. Importing it may take longer and use substantial memory.`);let t=++X;$(!0,`Opening file`),K_();try{let n=await e.arrayBuffer();if(t!==X)return;if(/\.json$/i.test(e.name)){B0(Sl(new TextDecoder().decode(n),Z.name,q?E_:null,Z.hash)),$(!1),b1(),P1(),z_(`Build settings loaded. Generate a lattice to apply them.`);return}if(/\.simplicit$/i.test(e.name)){let e=Ae(G_,()=>Dl(n)),{name:t,kind:r,scale:i}=e.source;await r0(e.positions,t,r,!1,i,e.settings,e.source.printCheck??null,e.source.faces,e.source.selectedFace,e.source.chosenFaces,e.source.loadCase)&&(W_.restore(e.source.latticeChecks),cv(null),k_.loadProject(e.script,i1()));return}let r,i,a=null,o=/\.stl$/i.test(e.name)?`stl`:`step`;if(o===`stl`)r=n;else{let t=n.slice(0);({positions:r,faces:i}=await a0(n)),a={name:e.name,bytes:t}}if(t!==X)return;await r0(r,e.name,o,!1,1,void 0,X_.snapshot(),i)&&cv(a)}catch(e){t===X&&($(!1),I1(),z_(e.message,!0))}}function s0({fraction:e,stage:t}){G(`busy-stage`).textContent=t,G(`progress`).value=e,G(`busy-percent`).textContent=Math.round(e*100)+`%`}async function c0(){mu(`pressing Generate`),u0.running&&!Y?($(!0,`Finishing the live preview`),await v0(),$(!1)):await v0();let e=performance.now();au();let t=ru(`Generate, pressed to drawn`);if(Y||!k1()||!G(`settings-form`).reportValidity())return;let n=i1();if(en(n.pattern))return yv(`generate`);try{I(S_.bounds,n)}catch(e){z_(e.message,!0);return}let r=X;$(!0,`Preparing lattice`),K_();try{let i=await Q1(n,s0,`generate`,void 0,void 0,{previewNormals:!!K});if(r!==X)return;l0(i,n),t(),hu(`Generate finished in ${((performance.now()-e)/1e3).toFixed(2)} s: ${i.stats.engine===`native`?`native`:i.stats.engine===`wasm`?`WebAssembly`:`browser`} engine, ${i.stats.triangles?.toLocaleString(`en-US`)} triangles`+(i.stats.preview?` (preview ${i.stats.preview.triangles.toLocaleString(`en-US`)})`:``)),$(!1),I1()}catch(e){r===X&&($(!1),I1(),z_(e.message,!0))}}function l0({normals:e,coarseIndices:t,...n},r,{live:i=!1}={}){n1(n,r),globalThis.simplicitDiagnostics.buildsShown=(globalThis.simplicitDiagnostics.buildsShown??0)+1;let a=ru(`draw: hand the mesh to the 3D view`);K?.setLattice(J.positions,J.indices,e,t),a(),G(`view-title`).textContent=`${y_(r)} / ${et(r)||Qe(r.pattern)?`strut`:r.tpmsForm===`network`?`network`:`sheet`} lattice`,G(`result-badge`).textContent=R1(r),G(`result-badge`).classList.remove(`stale`);let o=J.stats.meshTolerance;G(`mesh-tolerance-report`).hidden=!o,o?.implicit?G(`mesh-tolerance-report`).textContent=`Implicit surface check passed · target ${o.target} mm · grid ${o.step.toPrecision(3)} mm`+(o.implicit.clip===`source mesh`?` · Clipped to imported mesh`:``)+(o.implicit.thinFeatures?` · ${o.implicit.thinFeatures.excused} features thinner than ${o.implicit.thinFeatures.minFeature} mm not checked`:``):o&&(G(`mesh-tolerance-report`).textContent=`Estimated deviation ${o.estimatedDeviation.toPrecision(3)} mm · target ${o.target} mm · reference grid ${o.referenceStep.toPrecision(3)} mm`+(o.references.at(-1).topologyChange?` · Topology changed during reference refinement`:``)+(o.implicitSelectedCheck?` · Direct implicit check ${o.implicitSelectedCheck}`:``)),G(`density`).innerHTML=`${(J.stats.relativeDensity*100).toFixed(1)}<small>%</small>`,G(`density-bar`).style.width=Math.min(100,J.stats.relativeDensity*100)+`%`,G(`lattice-density`).textContent=J.stats.latticeRegionDensity===null?`No sampled region`:`${(J.stats.latticeRegionDensity*100).toFixed(1)}%`,G(`local-density-results`).replaceChildren(...J.stats.localLatticeDensity.map(({axis:e,bands:t})=>{let n=document.createElement(`li`),r=t.map(({density:e})=>e===null?`—`:`${(100*e).toFixed(1)}%`);return n.textContent=`${e.toUpperCase()} · ${r.join(` / `)}`,n})),G(`local-density`).hidden=J.stats.latticeRegionDensity===null,G(`stat-pattern`).textContent=y_(r),G(`stat-cell`).textContent=Qe(r.pattern)?`From source mesh`:r.cellDimensions?`${r.cellDimensions.map(Q).join(` × `)} mm`:r.gradient===`none`?`${Q(r.cell)} mm`:`${Q(r.cell)} → ${Q(r.cellEnd)} mm`;let s=r.thicknessFields&&ie(r.thicknessFields,r.thickness),c=r.thicknessFields?.layers.length;G(`stat-thickness`).title=s?`Set by ${c} thickness field${c>1?`s`:``}`:``,G(`stat-thickness`).textContent=r.pattern===`custom-solid`?`From STL`:s?`${Q(s.min)}–${Q(s.max)} mm`:r.radialThickness&&!r.radialThickness.target?`${Q(r.thickness)} → ${Q(r.radialThickness.outer)} mm (${r.radialThickness.surface?`surface`:r.radialThickness.faces?`from selected faces`:r.radialThickness.smooth?`smooth curve`:r.radialThickness.path?`polyline`:r.radialThickness.end?`segment`:`point`})`:r.gradient===`none`?`${Q(r.thickness)} mm`:`${Q(r.thickness)} → ${Q(r.thicknessEnd)} mm`,G(`stat-shell`).textContent=r.shellCoverage===`separate`?`${Q(r.shell)} mm exterior / ${Q(r.cavityShell)} mm cavity`:r.shell?`${Q(r.shell)} mm${r.shellCoverage===`faces`?` under ${r.shellFaces.length} chosen face${r.shellFaces.length===1?``:`s`}`:``}`:`None`,G(`triangles`).textContent=J.stats.triangles.toLocaleString();let l=J.stats.meshRelativeDensity;G(`mesh-density`).textContent=l===null?`Unavailable`:`${(l*100).toFixed(1)}% · ${((l-J.stats.relativeDensity)*100).toFixed(1)} pp difference`;let u=J.stats.enclosedVoids;if(G(`enclosed-voids`).textContent=u.pockets?`${u.pockets.toLocaleString()} · ${Q(u.volume)} mm³`:`None sampled`,t0(`void-pocket`,J.stats.largestVoidPockets),t0(`restricted-pocket`,J.stats.largestRestrictedPockets),G(`restricted-voids`).textContent=J.stats.restrictedVoidVolume>0?`${Q(J.stats.restrictedVoidVolume)} mm³`:`None sampled`,G(`restricted-voids`).textContent+=` · Ø ${Q(J.stats.probeDiameter)} mm probe`,G(`widest-void-access`).textContent=J.stats.widestVoidAccess===null?`No connected void sampled`:`Ø ${Q(J.stats.widestVoidAccess)} mm estimated`,G(`widest-connected-pore`).textContent=J.stats.widestConnectedPore===null?`No connected void sampled`:`Ø ${Q(J.stats.widestConnectedPore)} mm estimated`,J.stats.widestConnectedPoreCenter){let e=J.stats.widestConnectedPoreCenter.map((e,t)=>Q(e+E_[t]));G(`widest-connected-pore`).textContent+=` · Source XYZ (${e.join(`, `)}) mm`}G(`inspect-widest-pore`).hidden=!K||!J.stats.widestConnectedPoreCenter,G(`surface-components`).textContent=J.stats.topology.surfaceComponents.toLocaleString(),G(`topology`).textContent=dn(J.stats.topology)||`Closed edges, consistent winding`,G(`self-intersections`).textContent=`Not checked`,G(`check-self-intersections`).hidden=i;let d=J.stats.preview,f=J.stats.reused===`result`?` · Earlier result reused`:``,p=` · Native engine`+(J.stats.gpu?` · GPU distances (${J.stats.gpu.card.name})`:``)+f,m=d?`${p} · Simplified preview, ${d.triangles.toLocaleString()} of ${d.fullTriangles.toLocaleString()} triangles`:J.stats.engine===`native`?p:J.stats.engine===`wasm`?` · Rust engine (WebAssembly, ${J.stats.wasmThreads===1?`one thread`:`${J.stats.wasmThreads} threads`})${f}`:` · Browser engine`+(J.stats.surfaceExtractor===`webgpu`?` · WebGPU mesh`:J.stats.surfaceExtractor===`manifold-dual-contouring-webgpu`?` · Dual contouring (GPU)`:J.stats.surfaceExtractor===`manifold-dual-contouring-cpu`?` · Dual contouring (CPU)`:J.stats.distanceSampler===`webgpu`?` · WebGPU sampling`:``);if(G(`spacing`).textContent=`${Q(J.stats.step)} mm${m}`,G(`build-time`).textContent=`${J.stats.seconds.toFixed(1)} s`,G(`export-size`).textContent=`${((84+J.stats.triangles*50)/1e6).toFixed(1)} MB`,J.stats.removedPieces>0){let e=` · sampled before ${J.stats.removedPieces.toLocaleString()} loose piece${J.stats.removedPieces===1?``:`s`} (${Q(J.stats.removedPieceVolume)} mm³) were removed`;for(let t of[`lattice-density`,`enclosed-voids`,`restricted-voids`,`widest-void-access`,`widest-connected-pore`])G(t).textContent+=e;G(`density`).title=`Sampled before loose pieces were removed.`}else G(`density`).title=``;J.stats.relativeDensity<.01&&z_(`Very little material was resolved. Check thickness, cell size, and mesh resolution.`),i&&(w_=!0,G(`result-badge`).textContent=`LIVE PREVIEW`,G(`result-badge`).classList.add(`stale`),G(`review-export`).disabled=G(`export`).disabled=!0,G(`save-settings`).disabled=!0)}var u0={running:null,wanted:!1,finalTimer:null,spacing:null,kind:null},d0=700,f0=2e6;function p0(){return J1(`generate`)&&G(`live-rebuild`).checked}function m0(e){let t=Ae(()=>{},()=>I(S_.bounds,e)).step,[n,r,i]=S_.bounds.max.map((e,t)=>e-S_.bounds.min[t]),a=Math.cbrt(n*r*i/f0),o=Math.min(e.thickness,e.thicknessEnd??e.thickness)/2;return Number(Math.max(t,Math.min(a,o)).toPrecision(2))}function h0(){if(Y||!k1()||!G(`settings-form`).checkValidity())return null;let e=i1();if(en(e.pattern)||!J1(`generate`))return null;try{Ae(()=>{},()=>I(S_.bounds,e))}catch{return null}return e}function g0(){p0()&&J&&w_&&(u0.wanted=!0,clearTimeout(u0.finalTimer),u0.finalTimer=setTimeout(()=>_0(`final`),d0),u0.kind===`final`&&C_?.cancel(),_0(`rough`))}async function _0(e){if(u0.running){e===`final`&&(u0.wanted=`final`);return}if(e===`rough`&&!u0.wanted)return;let t=h0();if(u0.wanted=!1,!t||e===`final`&&!w_)return;e===`rough`&&(u0.spacing=Math.max(u0.spacing??0,m0(t)));let n=e===`rough`?{...t,sampleSpacing:u0.spacing}:t;if(e===`rough`&&Ol(n)===Ol(D_))return;let r=X;u0.kind=e,u0.running=(async()=>{try{let t=await Q1(n,null,`generate`,void 0,void 0,{previewNormals:!!K,live:!0});if(!t||r!==X||Y)return;l0(t,n,{live:e===`rough`}),e===`final`&&(u0.spacing=null,P1()),hu(`Live ${e===`rough`?`rough`:`full`} build: ${t.stats.seconds.toFixed(2)} s, ${t.stats.triangles?.toLocaleString(`en-US`)} triangles`)}catch(e){e?.name!==`AbortError`&&console.warn(`Live rebuild failed:`,e)}})();try{await u0.running}finally{u0.running=null,u0.kind=null}u0.wanted===`final`?_0(`final`):u0.wanted&&_0(`rough`)}async function v0(){clearTimeout(u0.finalTimer),u0.wanted=!1,u0.spacing=null,await u0.running}function y0(){Q_.cancel(),$_.cancel(),e1.cancel(),t1.cancel(),X++,C_?.cancel(),C_=null,V1(),G(`sweep-status`).textContent===`Building variants…`&&(G(`sweep-status`).textContent=`Sweep cancelled.`),G(`sweep-status`).textContent===`Exporting variants…`&&(G(`sweep-status`).textContent=`Sweep export cancelled.`),G(`units`).value=String(Z.scale),$(!1),I1(),z_(`Operation cancelled. The last completed model is still available.`),G(`file-input`).value=``}async function b0(e=!1){let t=new lt(30,30,30).toNonIndexed(),n=t.attributes.position.array;t.dispose();let r=await r0(n,`Sample block`,`sample`,e);return r&&cv(null),r}function x0(e,t,n){let r=URL.createObjectURL(new Blob([e],{type:n})),i=document.createElement(`a`);i.href=r,i.download=t,i.click(),setTimeout(()=>URL.revokeObjectURL(r),1e4)}function S0(){return`${Z.name.replace(/\.[^.]+$/,``).replace(/[^a-z\d_-]+/gi,`-`)}-${D_.pattern}`}G(`ramp-editor`).addEventListener(`input`,e=>e.stopPropagation()),G(`ramp-editor`).addEventListener(`change`,e=>{if(e.stopPropagation(),e.target.id===`ramp-point`){A1=Number(e.target.value),N1();return}let t=M1(),n=t[A1];e.target.id===`ramp-distance`&&(n[0]=e.target.valueAsNumber),e.target.id===`ramp-weight`&&(n[1]=e.target.valueAsNumber),j1(t)}),G(`ramp-add`).addEventListener(`click`,()=>{let e=M1(),t=Math.min(A1,e.length-2),n=e[t].map((n,r)=>(n+e[t+1][r])/2);n[0]<=e[t][0]||n[0]>=e[t+1][0]||(A1=t+1,e.splice(A1,0,n),j1(e))}),G(`ramp-remove`).addEventListener(`click`,()=>{let e=M1();e.splice(A1,1),A1--,j1(e)}),G(`settings-form`).addEventListener(`submit`,e=>{e.preventDefault(),c0()}),G(`settings-form`).addEventListener(`input`,()=>{d1(),P1(),g0(),A0()}),G(`settings-form`).addEventListener(`change`,()=>{r1(),b1(),P1(),g0(),A0()});var C0=0,w0;function T0(e,t,n){let r=()=>Du()?Iu(e,t,{fieldPlan:n}):cd(e,t,{fieldPlan:n}),i;if(Du()||U1)i=r();else{let e,t=!1;i={promise:Y1().then(()=>{if(t)throw new DOMException(`Operation cancelled.`,`AbortError`);return e=r(),e.promise}),cancel(){t=!0,e?.cancel()}}}return globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.rustFieldRequests=(globalThis.simplicitDiagnostics.rustFieldRequests??0)+1),i}var E0=Ta(e=>D0(`Formula view: ${e.message}`),void 0,T0);function D0(e){e?z_(e):G(`notice`).textContent.startsWith(`Formula view`)&&(G(`notice`).hidden=!0)}var O0=null;globalThis.simplicitDiagnostics.checkFormulaView=e=>{O0=e,A0()};function k0(){clearTimeout(w0),C0++,E0.cancelGraph()}function A0(){if(!K||G(`formula-view`).getAttribute(`aria-pressed`)!==`true`||!q||!S_){k0();return}let e=++C0;clearTimeout(w0);let t;try{t={...i1(),...O0?.settings}}catch(e){E0.cancelGraph(),D0(`Formula view: ${e.message}`);return}let n=q,r=S_.bounds,i=O0?.sampled?{mode:`sampled`,reason:`it is being checked against the build field`}:us(t);if(i.graph||E0.cancelGraph(),i.mode===`formula`){if(ss(n,r)){K.showFormula(t,{box:!0}),D0();return}let i=ls(t),a=E0.gridFor(n,i);if(a){K.showFormula(t,{grid:a}),D0();return}K.hideFormula(),D0(`Formula view: turning the part into an implicit shape…`),E0.queue({type:`preview-part-distance`,part:n,reach:i},()=>{e===C0&&A0()});return}let a;try{a=i.graph?ge(t):t}catch(e){E0.cancelGraph(),D0(`Formula view: ${e.message}`);return}if(i.graph&&!O0?.sampled){let t=Ca(a);E0.cancelGraph({geometry:t});let i=ss(n,r)?null:E0.gridFor(n,0),o=i?{grid:i}:ss(n,r)?{box:!0}:null,s=E0.geometryFor(n,t),c=()=>{e===C0&&A0()};if(s&&o&&K.showGraph(a,o,s)){D0();return}if(!s||!o){D0(`Formula view: finding the beams…`),o||E0.queue({type:`preview-part-distance`,part:n,reach:0},c),s||(w0=setTimeout(()=>E0.queue({type:`preview-graph`,part:n,settings:a,key:t},c),250));return}}let o=O0?.sampled?void 0:wa(a,i.graph);i.graph&&E0.cancelGraph(o);let s=t=>{e===C0&&q===n&&(K.showSampledField(t,o?.radius,i.graph),i.graph?D0(`Formula view: sampled beam distances. ${o?`Uniform diameter updates use the cached grid.`:`Changes resample the field.`} Drawn at 0.6 MP while the view moves.`):o&&D0(`Formula view: sampled beam distances. Uniform diameter updates use the cached grid.`))},c=E0.graphFor(n,o);if(c)return s(c);D0(`Formula view: sampled, because ${i.reason}, so it follows a moment after a change.`),w0=setTimeout(()=>{E0.queue({type:`preview-field`,part:n,settings:a,graph:i.graph,distances:o},s)},250)}G(`mesher`).addEventListener(`change`,m1);var j0=G(`quality`).value===`custom`?`balanced`:G(`quality`).value;G(`quality`).addEventListener(`change`,()=>{let e=G(`quality`).value;if(e!==`custom`)j0=e;else if(S_)try{let{sampleSpacing:e,...t}=i1(),{step:n}=t.stochastic?{step:We(s(t.stochastic),{quality:j0})}:Ae(()=>{},()=>I(S_.bounds,{...t,quality:j0}));G(`sample-spacing`).value=Number(n.toPrecision(3))}catch{}m1(),I1()}),G(`fields-enabled`).addEventListener(`change`,()=>{G(`fields-enabled`).checked&&(G(`grading`).checked=!1,G(`radial-enabled`).checked&&G(`radial-target`).value===`lattice`&&(G(`radial-enabled`).checked=!1),B_.ensureLayer()),m1()}),G(`grading`).addEventListener(`change`,()=>{G(`gradient-controls`).hidden=!G(`grading`).checked,m1()}),G(`shell-enabled`).addEventListener(`change`,()=>{G(`shell-field`).hidden=!G(`shell-enabled`).checked,m1()}),G(`shell-coverage`).addEventListener(`change`,m1);function M0(){G(`csv-thickness-clear`).hidden=!F_,G(`csv-thickness-status`).textContent=F_?F_.values.length+` thickness samples loaded`+(F_.outside===`blend`?` · ${Q(F_.blendWidth)} mm blend`:``):``}G(`csv-thickness-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(!t||Y)return;let n=G(`csv-thickness-units`).value,r=G(`csv-thickness-frame`).value,i=G(`csv-thickness-outside`).value,a=G(`csv-blend-width`).valueAsNumber;$(!0,`Reading thickness CSV`);try{if(t.size>1e6&&G_(`This CSV is over 1 MB. Importing it may take longer.`),r===`source`&&!q)throw Error(`Load the source part before importing source-coordinate data.`);let e=await t.text();F_=Ae(G_,()=>w(e,n,r,i,E_,a)),b1(),P1(),M0()}catch(e){G(`csv-thickness-status`).textContent=e.message}finally{e.target.value=``,$(!1),I1()}}),G(`csv-thickness-outside`).addEventListener(`change`,m1),G(`transition-axis`).addEventListener(`change`,m1),G(`csv-thickness-clear`).addEventListener(`click`,()=>{F_=void 0,M0(),b1(),P1()});function N0(e){I_=e,G(`pattern`).value=`custom`,G(`pattern`).dispatchEvent(new Event(`change`,{bubbles:!0})),G(`custom-cell-status`).textContent=e.nodes.length+` nodes · `+e.beams.length+` beams`,m1()}var P0,F0;function I0(){let e=G(`custom-cell-drawing`),t=e.getContext(`2d`),n=G(`custom-cell-editor-status`),r=P0?.draft,i=!1;try{let e=G(`custom-cell-data`).value;e.length>64e3&&G_(`These cell definitions are over 64 kB. Large cells may take longer to build.`),r=Ae(G_,()=>Et(e)),i=!0}catch(e){n.textContent=e.message}if(P0&&(P0.valid=i),G(`custom-cell-apply`).disabled=!i||!!P0,F0=void 0,e.hidden=!r,!r||(i&&(n.textContent=r.nodes.length+` nodes · `+r.beams.length+` beams`),!t))return;let[a,o]=[...G(`custom-cell-plane`).value].map(e=>`XYZ`.indexOf(e)),s=G(`custom-cell-tiled`).checked,c=s?3:1,l=[0,1,2].map(e=>e===a||e===o?c:1),u=s?zt(r,l,[1,1,1]):r,d=e.height-48,f=d/c,p=(e.width-d)/2,m=e.height-24,h=u.nodes.map(e=>[p+e[a]*f,m-e[o]*f]);s||(F0={cell:r,points:h,axes:[a,o],left:p,bottom:m,side:f}),t.clearRect(0,0,e.width,e.height),t.strokeStyle=`#617e4e`,t.lineWidth=1;for(let e=0;e<c;e++)for(let n=0;n<c;n++)t.strokeRect(p+n*f,24+e*f,f,f);t.strokeStyle=`#c4ef92`,t.lineWidth=2,t.beginPath();for(let[e,n]of u.beams)t.moveTo(...h[e]),t.lineTo(...h[n]);if(t.stroke(),s)return;t.fillStyle=`#eef5e6`,t.font=`11px sans-serif`;let g=new Map;h.forEach(([e,t],n)=>{let r=e+`,`+t;g.has(r)||g.set(r,{x:e,y:t,labels:[]}),g.get(r).labels.push(n)});for(let{x:e,y:n,labels:r}of g.values())t.beginPath(),t.arc(e,n,3,0,2*Math.PI),t.fill(),t.fillText(r.join(`,`),e+5,n-5)}G(`custom-cell-edit`).addEventListener(`click`,()=>{let e=I_??et(i1())??Ht.cubic;G(`custom-cell-data`).value=bt(e),I0(),G(`custom-cell-dialog`).showModal()});var L0=G(`custom-cell-drawing`);function R0(e){let t=L0.getBoundingClientRect();return[(e.clientX-t.left)*L0.width/t.width,(e.clientY-t.top)*L0.height/t.height]}L0.addEventListener(`pointerdown`,e=>{if(P0||!F0||e.button!==0)return;let[t,n]=R0(e),r=F0.points.findIndex(([e,r],i)=>Math.hypot(e-t,r-n)<=9&&F0.axes.some(e=>{let t=F0.cell.nodes[i][e];return t>0&&t<1}));r<0||(P0={...F0,index:r,pointer:e.pointerId,original:G(`custom-cell-data`).value},L0.setPointerCapture(e.pointerId))}),L0.addEventListener(`pointermove`,e=>{if(P0?.pointer!==e.pointerId)return;let{cell:t,index:n,axes:r,left:i,bottom:a,side:o}=P0,[s,c]=R0(e);P0.draft=Ue(t,n,r,[(s-i)/o,(a-c)/o]),G(`custom-cell-data`).value=bt(P0.draft),I0()});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])L0.addEventListener(e,t=>{P0?.pointer===t.pointerId&&(e===`pointerup`&&P0.valid||(G(`custom-cell-data`).value=P0.original),P0=void 0,I0())});G(`custom-cell-data`).addEventListener(`input`,I0),G(`custom-cell-plane`).addEventListener(`change`,I0),G(`custom-cell-tiled`).addEventListener(`change`,()=>{L0.classList.toggle(`tiled`,G(`custom-cell-tiled`).checked),I0()}),G(`custom-cell-apply`).addEventListener(`click`,()=>{N0(Et(G(`custom-cell-data`).value)),G(`custom-cell-dialog`).close()}),G(`custom-cell-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(t&&!Y){$(!0,`Reading custom cell`);try{t.size>64e3&&G_(`This custom cell file is over 64 kB. Large cells may take longer to build.`);let e=await t.text(),{nodes:n,beams:r}=/\.csv$/i.test(t.name)?Ae(G_,()=>Et(e)):JSON.parse(e),i={nodes:n,beams:r};Ae(G_,()=>Ye(i)),N0(i)}catch(e){G(`custom-cell-status`).textContent=e.message}finally{e.target.value=``,$(!1),I1()}}}),G(`custom-cell-export`).addEventListener(`click`,()=>{I_&&x0(JSON.stringify(I_,null,2),`strut-cell.json`,`application/json`)}),G(`custom-cell-export-csv`).addEventListener(`click`,()=>{I_&&x0(bt(I_),`strut-cell.csv`,`text/csv`)});function z0(){let e=G(`face-cell-status`);if(e.textContent=``,e.classList.remove(`warning`),!L_)return;let t=ke(L_);e.textContent=L_.faces.length+` triangular faces loaded`,t.length&&(e.textContent+=` · Unmatched seam edges (min / max) · `+t.map(({axis:e,minimum:t,maximum:n})=>e+` `+t+` / `+n).join(`, `),e.classList.add(`warning`))}G(`face-cell-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(t&&!Y){$(!0,`Reading custom face cell`);try{t.size>64e3&&G_(`This face cell file is over 64 kB. Large cells may take longer to build.`);let{nodes:e,faces:n}=JSON.parse(await t.text()),r={nodes:e,faces:n};Ae(G_,()=>Fe(r)),L_=r,G(`pattern`).value=`custom-face`,G(`pattern`).dispatchEvent(new Event(`change`,{bubbles:!0})),z0()}catch(e){G(`face-cell-status`).textContent=e.message}finally{e.target.value=``,$(!1),I1()}}}),G(`solid-cell-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(!t||Y)return;$(!0,`Reading custom solid cell`);let n=G(`solid-cell-status`);try{t.size>1e6&&G_(`This cell STL is over 1 MB. Large cells may take longer to build.`);let e=new po().parse(await t.arrayBuffer()),r=e.attributes.position.array;if(e.dispose(),r.length>36e3&&G_(`This solid cell has more than 4,000 triangles and may take longer to evaluate.`),!r.every(e=>e>=0&&e<=1))throw Error(`Use triangles entirely within the 0–1 XYZ domain.`);let i=tt(r);if(i.openEdges||i.nonManifoldEdges||i.degenerate)throw Error(`Use a closed STL cell.`);R_=Array.from(r),G(`grading`).checked=!1,G(`radial-enabled`).checked=!1,G(`pattern`).value=`custom-solid`,G(`pattern`).dispatchEvent(new Event(`change`,{bubbles:!0})),n.textContent=i.triangles+` triangles loaded`}catch(e){n.textContent=e.message}finally{e.target.value=``,$(!1),I1()}}),G(`offset-axis`).addEventListener(`change`,m1),G(`surface-omit-flat`).addEventListener(`change`,m1),G(`surface-collapse-length`).addEventListener(`input`,m1),G(`surface-refinement`).addEventListener(`change`,m1),G(`pattern`).addEventListener(`input`,e=>e.stopPropagation()),G(`pattern`).addEventListener(`change`,()=>{G(`settings-view`).value=`geometry`,m1()}),G(`settings-view`).addEventListener(`input`,e=>e.stopPropagation()),G(`settings-view`).addEventListener(`change`,e=>{e.stopPropagation(),m1(),I1()}),G(`voronoi-override-diameter`).addEventListener(`input`,m1);function B0(e){if(b_.value=e.pattern,G(`settings-view`).value=`geometry`,en(e.pattern)){_v(e.stochastic),m1();return}G(`surface-collapse-length`).value=e.surfaceCollapseLength??``,G(`surface-collapse-crease`).value=e.surfaceCollapseCreaseAngle??45,G(`surface-improve-triangles`).checked=!!e.surfaceImproveTriangles,G(`surface-coarsen`).checked=!!e.surfaceCoarsen,G(`surface-merge-runs`).checked=!!e.surfaceMergeRuns,G(`surface-omit-flat`).checked=!!e.surfaceOmitFlat,G(`surface-seam-angle`).value=e.surfaceSeamAngle??0;let t=e.surfaceRefinement??0;G(`surface-refinement`).value=e.surfaceTargetEdge===void 0?e.surfaceMaxEdge===void 0?t>2?`passes`:String(t):`length`:`target`,G(`surface-split-count`).value=t>2?t:3,G(`surface-edge-length`).value=e.surfaceTargetEdge??e.surfaceMaxEdge??4,G(`spherical`).checked=!!e.spherical,G(`sphere-bands`).value=e.spherical?.bands??4,G(`sphere-cutoff`).value=e.spherical?.polarCutoff??35;let n=e.cylindrical??e.spherical;G(`cylindrical`).checked=!!e.cylindrical;for(let[e,t]of[`x`,`y`,`z`].entries())G(`cylinder-`+t).value=n?.center[e]??0;G(`cylinder-sectors`).value=n?.sectors??8,G(`cylinder-bore`).value=n?.bore??4,G(`cylinder-axial`).value=e.cylindrical?.axial??8,G(`cylinder-straight`).checked=!!e.cylindrical?.straight,I_=e.customCell,L_=e.faceCell,R_=e.solidCell,z0(),F_=e.csvThickness,M0(),B_.restore(e.thicknessFields),G(`radial-enabled`).checked=!!e.radialThickness,G(`radial-target`).value=e.radialThickness?.target??`lattice`,q0(e.radialThickness?.faces!==void 0||e.shellCoverage===`faces`&&e.shellFaces!==void 0?[...e.radialThickness?.faces??[],...e.shellCoverage===`faces`?e.shellFaces??[]:[]]:void 0),G(`radial-reference`).value=e.radialThickness?.surface?`surface`:e.radialThickness?.faces?`faces`:e.radialThickness?.smooth?`smooth`:e.radialThickness?.path?`path`:e.radialThickness?.end?`segment`:`point`,G(`radial-path`).value=(e.radialThickness?.path??[[0,0,0],[0,0,5],[5,0,5]]).map(e=>e.join(`, `)).join(`
`),[`x`,`y`,`z`].forEach((t,n)=>{G(`radial-end-${t}`).value=e.radialThickness?.end?.[n]??[0,0,10][n]}),[`x`,`y`,`z`].forEach((t,n)=>{G(`radial-${t}`).value=e.radialThickness?.center?.[n]??0}),G(`radial-radius`).value=e.radialThickness?.radius??10,G(`radial-outer`).value=e.radialThickness?.outer??1.8,G(`radial-minimum`).value=e.radialThickness?.minimum??``,G(`radial-maximum`).value=e.radialThickness?.maximum??``,G(`radial-ramp`).value=e.radialThickness?.ramp?.map(e=>e.join(`, `)).join(`
`)??``,G(`feature-edges-enabled`).checked=!!e.featureEdges,G(`feature-edge-angle`).value=e.featureEdges?.angle??30,G(`feature-edge-diameter`).value=e.featureEdges?.diameter??1.2,G(`joint-fillet`).value=e.strutJoints?.fillet??0,G(`beam-section`).value=e.beamSection?.shape??`round`,G(`beam-aspect`).value=e.beamSection?.aspect??1.5,G(`joint-scale`).value=e.strutJoints?.nodeScale??1,G(`shell-blend`).value=e.shellBlend??``,G(`attachment-enabled`).checked=!!e.attachment,G(`attachment-band`).value=e.attachment?.band??2,G(`attachment-extra`).value=e.attachment?.extraThickness??.6,G(`regions`).replaceChildren();for(let t of e.regions??[])h1(t);for(let[t,n]of Object.entries({pattern:e.pattern,cell:e.cell,thickness:e.thickness,"cell-end":e.cellEnd,"thickness-end":e.thicknessEnd,axis:e.gradient===`none`?`z`:e.gradient,shell:e.shell||1.2,"shell-coverage":e.shellCoverage??`all`,"cavity-shell":e.cavityShell??.8,quality:e.sampleSpacing===void 0?e.quality:`custom`,...e.sampleSpacing===void 0?{}:{"sample-spacing":e.sampleSpacing},mesher:G1.includes(e.mesher)&&!K1()?`standard`:e.mesher??`standard`,"mesh-tolerance":e.meshTolerance??.2,"mesh-min-feature":e.mesher===`webgpu-tolerance`?e.meshMinFeature??0:.1,"rotation-z":e.rotationZ??0,"cell-anchor":e.anchor??`min`,"cell-policy":e.cellPolicy??`clip`,"anchor-x":e.anchorPoint?.[0]??0,"anchor-y":e.anchorPoint?.[1]??0,"anchor-z":e.anchorPoint?.[2]??0,"cell-y":e.cellDimensions?.[1]??e.cell,"cell-z":e.cellDimensions?.[2]??e.cell,"phase-x":e.phase?.[0]??0,"phase-y":e.phase?.[1]??0,"phase-z":e.phase?.[2]??0}))G(t).value=n;G(`grading`).checked=e.gradient!==`none`,G(`independent-spacing`).checked=!!e.cellDimensions,G(`gradient-controls`).hidden=!G(`grading`).checked,G(`void-probe-diameter`).value=e.voidProbeDiameter??``,G(`beam-edits`).replaceChildren(...(e.beamEdits??[]).map(S1)),C1(),G(`sharp-edges`).checked=e.sharpEdges!==!1,G(`surface-ties`).checked=!!e.surfaceTies,G(`remove-loose-pieces`).checked=!!e.removeLoosePieces,G(`shell-enabled`).checked=e.shell>0,G(`shell-field`).hidden=!G(`shell-enabled`).checked,G(`pattern-description`).textContent=__[e.pattern],G(`tpms-form`).value=e.tpmsForm??`sheet`,G(`tpms-offset`).value=e.tpmsOffset??0,G(`transition-pattern`).value=e.patternTransition?.pattern??`none`;let r=e.patternTransition?.region;G(`transition-axis`).value=r?.shape??e.patternTransition?.axis??`z`;let i=r?.center??[0,0,0],a=r?r.shape===`box`?r.size:r.shape===`sphere`?[r.size[0],12,12]:[r.size[0],12,r.size[1]]:[12,12,12];[`transition-cx`,`transition-cy`,`transition-cz`].forEach((e,t)=>{G(e).value=i[t]}),[`transition-sx`,`transition-sy`,`transition-sz`].forEach((e,t)=>{G(e).value=a[t]}),G(`transition-band`).value=r?.band??4,G(`transition-from`).value=Math.round((e.patternTransition?.from??.4)*100),G(`transition-to`).value=Math.round((e.patternTransition?.to??.6)*100),G(`offset-axis`).value=e.tpmsOffsetGrade?.axis??`none`,G(`offset-end`).value=e.tpmsOffsetGrade?.end??0,m1()}for(let e of[`cylindrical`,`spherical`])G(e).addEventListener(`change`,()=>{G(e).checked&&(G(e===`spherical`?`cylindrical`:`spherical`).checked=!1),m1()});G(`independent-spacing`).addEventListener(`change`,m1),G(`regular-honeycomb`).addEventListener(`click`,()=>{let e=G(`cell`);e.reportValidity()&&(G(`cell-y`).value=e.valueAsNumber/Math.sqrt(3),G(`independent-spacing`).checked||(G(`cell-z`).value=e.value),G(`independent-spacing`).checked=!0,G(`independent-spacing`).dispatchEvent(new Event(`change`,{bubbles:!0})))}),G(`attachment-enabled`).addEventListener(`change`,m1),G(`feature-edges-enabled`).addEventListener(`change`,m1),G(`feature-edge-angle`).addEventListener(`input`,s1),G(`radial-enabled`).addEventListener(`change`,m1),G(`radial-reference`).addEventListener(`change`,m1),G(`cell-anchor`).addEventListener(`change`,m1),G(`pick-anchor`).addEventListener(`click`,()=>{let e=G(`pick-anchor`);e.getAttribute(`aria-pressed`)===`true`?(_1(),K_()):(_1(),e.setAttribute(`aria-pressed`,`true`),e.textContent=`Cancel anchor pick`,z_(`Click a point on the source surface to set the anchor.`),K.setAnchorPick(e=>{_1(),G(`cell-anchor`).value=`custom`,[`x`,`y`,`z`].forEach((t,n)=>{G(`anchor-${t}`).value=Number(e[n].toFixed(6))}),m1(),b1(),P1(),K_()}))});function V0(){Z0.faceChanged(),Q_.faceChanged(),j_&&pv();let e=Z.faces[Z.selectedFace];G(`planar-face-layout`).hidden=!e,G(`face-grid-title`).textContent=e?.cad?`Analytic STEP face grid`:`Planar STEP face grid`,G(`face-grid-trim`).textContent=e?U0(e):``,H0(),G(`face-grid-status`).textContent=``,G0(),K&&e&&document.querySelector(`[data-view="source"]`).click(),G(`cad-face-status`).textContent=e?`Body ${e.body+1} · Face ${e.face+1} · ${(e.last-e.first+1).toLocaleString()} triangles`:``}function H0(){let e=Z.faces[Z.selectedFace]?.cad,t=ks(e?.surface,e?.min,e?.max),n=t===0;G(`face-grid-depth`).disabled=G(`face-grid-layers`).disabled=Y||n,G(`face-grid-depth-note`).textContent=n?`Surface grid only. The cone normal is undefined at the apex.`:`Inward layers require a closed solid. Centerlines are clipped to its exterior and cavities.`+(Number.isFinite(t)?` Use a depth below ${t.toPrecision(6)} mm to avoid reaching the axis.`:``)}function U0(e){return e.cad?.trimCircles?`Trims at CAD circular arcs and straight edges.`:e.cad?.trimLines?`Trims at straight CAD edges.`:e.cad?`Trims at the triangulated UV boundary.`:`Uses the triangulated face to set grid axes and trim boundaries.`}async function W0(e,t=!1){let n=Z.faces[Z.selectedFace];if(Y||!n||e&&!K)return;let r=[`face-grid-u`,`face-grid-v`].map(e=>G(e).valueAsNumber),i=G(`face-grid-depth`).disabled?{depth:0,layers:1}:{depth:G(`face-grid-depth`).valueAsNumber,layers:G(`face-grid-layers`).valueAsNumber},a=G(`face-grid-status`),o=ks(n.cad?.surface,n.cad?.min,n.cad?.max);if(i.depth>0&&i.depth>=o){a.textContent=`Use a depth below ${o.toPrecision(6)} mm to avoid reaching the axis.`;return}let s=t?G(`face-grid-diameter`).valueAsNumber:void 0;if(t&&!(Number.isFinite(s)&&s>0)){a.textContent=`Enter a positive beam diameter.`;return}if(i.depth>0&&!k1()){a.textContent=`Inward layers require a closed source solid.`;return}let c=++X;$(!0,`Building STEP face grid`);try{let o=q.slice(n.first*9,(n.last+1)*9),l=n.cad&&{...n.cad,surface:{...n.cad.surface,origin:n.cad.surface.origin.map((e,t)=>e-E_[t])}},u=await B1({type:`planar-face-grid`,positions:o,counts:r,layers:i,diameter:s,cad:l,source:i.depth>0?q:void 0},s0,[o.buffer]);if(c!==X)return;let d=`${Z.name.replace(/\.[^.]+$/,``)}-body-${n.body+1}-face-${n.face+1}-grid`;if(t){let e=u.center.map((e,t)=>e+E_[t]),t=await $1(`stl`,u.positions,u.indices,e,{transfer:!0});if(c!==X)return;x0(t,`${d}.stl`,`model/stl`),a.textContent=`${(u.indices.length/3).toLocaleString()} face grid triangles exported`;return}let{nodes:f,beams:p}=u;if(!p.length)throw Error(`The grid did not resolve any beams on this face. Increase the division counts.`);let m=`${p.length.toLocaleString()} STEP face grid beams`;e?(hv(f,p,m),j_=!0):fv({version:1,units:`mm`,pattern:l?`analytic-step-face`:`planar-step-face`,trimMethod:l?.trimCircles?`cad-circular`:l?.trimLines?`cad-linear`:l?`uv-triangles`:`projected-triangles`,face:{body:n.body,face:n.face,first:n.first,last:n.last},counts:r,...i,source:Z.name,sourceHash:Z.hash,nodes:f.map(e=>e.map((e,t)=>e+E_[t])),beams:p},d),a.textContent=`${m} ${e?`previewed`:`exported`}`}catch(e){c===X&&(a.textContent=e.message)}finally{c===X&&$(!1)}}G(`preview-face-grid`).addEventListener(`click`,()=>W0(!0)),G(`export-face-grid`).addEventListener(`click`,()=>W0(!1)),G(`export-face-grid-stl`).addEventListener(`click`,()=>W0(!1,!0));for(let e of[`face-grid-u`,`face-grid-v`,`face-grid-depth`,`face-grid-layers`])G(e).addEventListener(`input`,()=>{j_&&pv(),G(`face-grid-status`).textContent=``});G(`pick-cad-face`).addEventListener(`click`,()=>{if(Y||!K||!Z.faces.length)return;let e=G(`pick-cad-face`),t=e.getAttribute(`aria-pressed`)===`true`;_1(),K_(),t||(e.setAttribute(`aria-pressed`,`true`),e.textContent=`Cancel STEP face selection`,z_(`Click a face on the STEP model.`),K.setAnchorPick((e,t)=>{let n=Z.faces.findIndex(({first:e,last:n})=>t>=e&&t<=n);_1(),K_(),Z.selectedFace=n<0?void 0:n,V0(),n<0&&(G(`cad-face-status`).textContent=`This triangle has no STEP face assignment.`),O1()}))});function G0(){let e=new Set(Z.chosen);Z.faces[Z.selectedFace]&&e.add(Z.selectedFace);let t=[...e].map(e=>Z.faces[e]),n=t.reduce((e,{first:t,last:n})=>e+n-t+1,0);if(!n){K?.setSelectedFace(void 0);return}let r=new Float32Array(9*n),i=0;for(let{first:e,last:n}of t)r.set(q.subarray(9*e,9*(n+1)),i),i+=9*(n-e+1);K?.setSelectedFace(r)}function K0(){let e=Z.chosen.size;G(`face-set-status`).textContent=e?`${e} face${e===1?``:`s`} chosen. Use them under Fields (distance reference) or Shell (coverage).`:`No faces selected. Selected faces can grade thickness by distance (Fields) or carry a solid skin (Shell).`,G(`clear-faces`).hidden=!e,G0()}function q0(e){e&&(Z.chosen=new Set(e.map(([e,t])=>Z.faces.findIndex(n=>n.first===e&&n.last===t)).filter(e=>e>=0)),K0())}function J0(){K0(),m1(),b1(),O1(),P1(),A0()}G(`choose-faces`).addEventListener(`click`,()=>{if(Y||!K||!Z.faces.length)return;let e=G(`choose-faces`),t=e.getAttribute(`aria-pressed`)===`true`;_1(),K_(),t||(e.setAttribute(`aria-pressed`,`true`),e.textContent=`Done selecting faces`,document.querySelector(`[data-view="source"]`).click(),z_(`Click faces on the STEP model to add or remove them. Press Done or Escape to finish.`),K.setAnchorPick((e,t)=>{let n=Z.faces.findIndex(({first:e,last:n})=>t>=e&&t<=n);n<0||(Z.chosen.has(n)?Z.chosen.delete(n):Z.chosen.add(n),J0())}))}),G(`clear-faces`).addEventListener(`click`,()=>{Z.chosen=new Set,J0()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(H_.picking()||k_?.picking?.()||[`pick-anchor`,`pick-cad-face`,`choose-faces`].some(e=>G(e).getAttribute(`aria-pressed`)===`true`))&&(_1(),K_())});for(let e of[`undo`,`redo`])G(`${e}-settings`).addEventListener(`click`,()=>{if(Y)return;let t=v1[e]();t&&(B0(t),m1(),y1(),P1(),O1(),k_?.panelsChanged())});document.querySelectorAll(`[data-view]`).forEach(e=>e.addEventListener(`click`,()=>{document.querySelectorAll(`[data-view]`).forEach(t=>{t.classList.toggle(`active`,t===e),t.setAttribute(`aria-pressed`,String(t===e))}),K?.setView(e.dataset.view),A0()})),G(`fit-view`).addEventListener(`click`,()=>K?.fit());function Y0(e){G(`projection`).setAttribute(`aria-pressed`,String(e)),K?.setProjection(e);try{localStorage.setItem(`simplicit.projection`,e?`orthographic`:`perspective`)}catch{}}G(`projection`).addEventListener(`click`,()=>Y0(G(`projection`).getAttribute(`aria-pressed`)!==`true`));try{localStorage.getItem(`simplicit.projection`)===`orthographic`&&Y0(!0)}catch{}G(`wireframe`).addEventListener(`click`,()=>{let e=G(`wireframe`).classList.toggle(`active`);G(`wireframe`).setAttribute(`aria-pressed`,String(e)),K?.wireframe(e)});function X0(){let e=Z.faces[Z.selectedFace];return e&&q.subarray(e.first*9,(e.last+1)*9)}var Z0=To(K,()=>E_,X0,z_);function Q0(e){K&&e&&!Y&&(G(`lattice-view`).click(),Z0.through(e))}async function $0(){if(Y||!J)return;let e=J,t=X;mu(`checking for self-intersections`),$(!0,`Checking for self-intersections`),K_();try{let n;if(e.stats.engine===`native`&&e.stats.nativeJob!==void 0){let{invoke:t}=await Eu(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url);try{n=JSON.parse(await t(`check_self_intersections`,{id:e.stats.nativeJob}))}catch(t){if(e.stats.preview||!String(t).includes(`no longer available`))throw Error(String(t))}}if(n??=await B1({type:`self-intersections`,positions:e.positions,indices:e.indices},s0),t!==X||e!==J)return;G(`self-intersections`).textContent=ev(n),G(`check-self-intersections`).hidden=!0}catch(e){t===X&&z_(e.message,!0)}finally{t===X&&($(!1),I1())}}function ev({pairs:e,triangles:t,examples:n}){if(!e)return`None found`;let r=n[0]&&n[0].pointMm.map((e,t)=>Q(e+E_[t])).join(`, `);return`${e.toLocaleString()} touching or crossing triangle pairs (${t.toLocaleString()} triangles)`+(r?` · first near source XYZ (${r}) mm`:``)}G(`check-self-intersections`).addEventListener(`click`,$0),G(`inspect-widest-pore`).addEventListener(`click`,()=>{Q0(J?.stats.widestConnectedPoreCenter)}),G(`file-input`).addEventListener(`change`,e=>{let t=e.target.files[0];e.target.value=``,o0(t)}),G(`dropzone`).addEventListener(`keydown`,e=>{[`Enter`,` `].includes(e.key)&&!Y&&(e.preventDefault(),G(`file-input`).click())});for(let e of[`dragenter`,`dragover`])G(`dropzone`).addEventListener(e,e=>{e.preventDefault(),Y||G(`dropzone`).classList.add(`dragover`)});for(let e of[`dragleave`,`drop`])G(`dropzone`).addEventListener(e,e=>{e.preventDefault(),G(`dropzone`).classList.remove(`dragover`)});G(`dropzone`).addEventListener(`drop`,e=>o0(e.dataTransfer.files[0])),window.addEventListener(`dragover`,e=>e.preventDefault()),window.addEventListener(`drop`,e=>e.preventDefault()),G(`sample-button`).addEventListener(`click`,()=>b0());var tv=!1;async function nv(){if(Y||!q)return;mu(`repairing the source mesh`);let e=X,t=Z.name.replace(/( \(repaired\))?$/,` (repaired)`);$(!0,`Repairing the mesh`),K_();try{let n=G(`repair-detail`).value,r=Du()?`native`:H1&&globalThis.simplicitDiagnostics?.wasmEngine!==!1?`wasm`:`browser`,i=r===`native`?await rv(q,n):r===`wasm`?await iv(q,n):null;i||=(r=`browser`,await B1({type:`repair-mesh`,positions:q,detail:n},s0));let{positions:a,report:o}=i;if(globalThis.simplicitDiagnostics.repairEngine=r,e!==X)return;for(let e=0;e<a.length;e++)a[e]+=E_[e%3];if(tv=!0,!await r0(a,t,Z.kind,!1,1))return;G(`repair-status`).textContent=`Repaired on a ${Q(o.step)} mm grid · ${o.triangles.toLocaleString()} triangles · vertices within ${o.largestVertexDistance.toPrecision(2)} mm of the original`+(o.keptAtOffset?` · ${o.keptAtOffset.toLocaleString()} kept ${Q(o.offset)} mm outside it`:``)+` · gaps under about `+Q(2*o.offset)+` mm and enclosed cavities are filled`,o.thinShell&&z_(`Most of the repaired surface could not settle onto the original, so the part probably has a hole too wide to seal and came back as a thin shell. Close that hole in CAD.`,!0)}catch(t){e===X&&($(!1),I1(),z_(t.message,!0))}finally{tv=!1}}async function rv(e,t){let n=Uu(e,t,s0);C_=n;try{return await n.promise}finally{C_===n&&(C_=null)}}async function iv(e,t){s0({fraction:0,stage:`Repairing with the Rust engine (WebAssembly)`});let n=md(e,t);C_=n;try{return await n.promise}catch(e){if(!e.engineStart)throw e;return H1=!1,H_.engineChanged(),null}finally{C_===n&&(C_=null)}}G(`repair-mesh`).addEventListener(`click`,nv);var av=null,ov=!1;async function sv(){if(Y||!q)return;let e=Object.fromEntries([[`offset`,`body-offset`],[`fillCorners`,`body-fill`],[`roundEdges`,`body-round`],[`hollow`,`body-hollow`]].map(([e,t])=>[e,G(t).valueAsNumber||0]).filter(([,e])=>e!==0));if(!Object.keys(e).length){G(`body-status`).textContent=`Set at least one size above.`;return}if(!k1()){G(`body-status`).textContent=`Shaping needs a closed part. Use Repair mesh first.`;return}mu(`shaping the part as a body`);let t=X,n={positions:Z.raw,name:Z.name,kind:Z.kind,scale:Z.scale,faces:Z.faces,selectedFace:Z.selectedFace,chosen:[...Z.chosen],settings:i1()};$(!0,`Shaping the part`),K_();try{let{positions:r,report:i}=await B1({type:`shape-body`,positions:q,operations:e,detail:G(`body-detail`).value},s0);if(t!==X)return;for(let e=0;e<r.length;e++)r[e]+=E_[e%3];if(ov=!0,!await r0(r,n.name.replace(/( \(shaped\))?$/,` (shaped)`),n.kind,!1,1))return;av??=n,G(`unshape-body`).hidden=!1;let a=[e.offset>0?`grown ${Q(e.offset)} mm`:e.offset<0?`shrunk ${Q(-e.offset)} mm`:``,e.fillCorners?`corners filled at ${Q(e.fillCorners)} mm`:``,e.roundEdges?`edges rounded at ${Q(e.roundEdges)} mm`:``,e.hollow?`hollowed to a ${Q(e.hollow)} mm wall`:``].filter(Boolean);G(`body-status`).textContent=`${a.join(`, `)} · meshed on a ${Q(i.step)} mm grid · ${i.triangles.toLocaleString()} triangles`+(i.topology.volume?` · ${Q(i.topology.volume)} mm³`:``),n.faces.length&&z_(`The shaped part has no STEP faces, so face picking and fields that use selected faces are off until you restore the original part.`)}catch(e){t===X&&($(!1),I1(),G(`body-status`).textContent=e.message)}finally{ov=!1}}function cv(e){i0=e,av=null,G(`unshape-body`).hidden=!0}G(`shape-body`).addEventListener(`click`,sv),G(`step-accuracy`).addEventListener(`change`,async()=>{if(Y||!i0||Z.kind!==`step`||Z.name!==i0.name)return;mu(`importing the STEP file again at a new accuracy`);let e=++X,t=e=>`${e.body}:${e.face}`,n=new Set([...Z.chosen].map(e=>t(Z.faces[e]))),r=Z.faces[Z.selectedFace]&&t(Z.faces[Z.selectedFace]),i=H_.loadCase(),a=i&&{held:i.held.map(e=>t(Z.faces[e])),loaded:i.loaded.map(e=>t(Z.faces[e]))};$(!0,`Importing STEP again`),K_();try{let{positions:o,faces:s}=await a0(i0.bytes.slice(0));if(e!==X)return;let c=s.findIndex(e=>t(e)===r),l=s.flatMap((e,r)=>n.has(t(e))?[r]:[]),u=new Map(s.map((e,n)=>[t(e),n])),d=e=>e.map(e=>u.get(e)).filter(e=>e!==void 0);await r0(o,i0.name,`step`,!1,1,void 0,X_.snapshot(),s,c<0?void 0:c,l,i?{...i,held:d(a.held),loaded:d(a.loaded)}:void 0)}catch(t){e===X&&($(!1),I1(),z_(t.message,!0))}});async function lv(){if(Y||!av)return;let e=av;mu(`going back to the part before shaping`);let t=i1(),n={radialThickness:t.radialThickness?.faces!==void 0&&e.settings.radialThickness?.faces?{...t.radialThickness,faces:e.settings.radialThickness.faces}:t.radialThickness,...t.shellCoverage===`faces`&&e.settings.shellFaces?{shellFaces:e.settings.shellFaces}:{}};await r0(e.positions,e.name,e.kind,!1,e.scale,{...t,...n},X_.snapshot(),e.faces,e.selectedFace,e.chosen)&&(av=null,G(`unshape-body`).hidden=!0,G(`body-status`).textContent=`Back to the part before shaping.`)}G(`unshape-body`).addEventListener(`click`,lv),G(`units`).addEventListener(`change`,()=>{Z.raw&&Z.kind===`stl`&&r0(Z.raw,Z.name,Z.kind,!1,+G(`units`).value)}),G(`cancel`).addEventListener(`click`,y0);for(let e of[`export-quality`,`refine-gyroid`,`export-deviation-overlay`,`export-simplify`,`export-simplify-curved`])G(e).addEventListener(`change`,()=>K?.setDeviationSegments());G(`export-simplify-curved`).addEventListener(`change`,m1),G(`review-export`).addEventListener(`click`,()=>uv(!0));async function uv(e=!1){if(mu(`pressing Export`),!J||w_||Y)return;let t=G(`mesh-format`).value===`3mf`,n=en(D_.pattern);if(n&&!e){let e=J,n=S0(),r=X;$(!0,`Packaging stochastic mesh`);try{let i=e.center.map((e,t)=>e+E_[t]),a=await $1(t?`3mf`:`stl`,e.positions,e.indices,i,{name:n,surfaceComponents:e.stats.topology.surfaceComponents});if(r!==X)return;x0(a,`${n}.${t?`3mf`:`stl`}`,t?`model/3mf`:`model/stl`),z_(`Exported ${t?`3MF`:`STL`} · ${e.stats.triangles.toLocaleString()} triangles.`)}catch(e){r===X&&z_(e.message,!0)}finally{r===X&&($(!1),I1())}return}let r=n||D_.mesher===`webgpu-tolerance`,i=!r&&G(`export-deviation-report`).checked,a=!!(!r&&K&&G(`export-deviation-overlay`).checked),o=!r&&G(`export-quality`).value,s=o||D_.quality,c=!r&&D_.pattern===`gyroid`&&G(`refine-gyroid`).checked,l=!r&&G(`export-simplify`).checked,u=!r&&G(`export-simplify-curved`).checked,d=G(`export-simplify-deviation`).valueAsNumber;if(u&&!(d>0)){z_(`Enter a positive curved simplification tolerance, in millimetres.`,!0);return}if(c&&(D_.pattern!==`gyroid`||D_.gradient!==`none`||D_.spherical||D_.cylindrical||D_.csvThickness||D_.thicknessFields||D_.tpmsForm||D_.patternTransition||D_.tpmsOffset||D_.tpmsOffsetGrade||D_.radialThickness||D_.cellDimensions||D_.thickness/D_.cell>.15||s===`draft`)){z_(`Gyroid refinement requires a uniform gyroid, wall thickness up to 15% of cell size, and Balanced or Fine export resolution.`,!0);return}let f=X;e&&t1.start(),K?.setDeviationSegments();try{let p=!c&&s===D_.quality&&!(o&&D_.sampleSpacing!==void 0)&&!l&&!u&&!a&&!i;if(!e&&p&&J.stats.engine===`native`&&J.stats.nativeJob!==void 0){let e=dn(J.stats.topology);if(t&&e)throw Error(`3MF requires a closed, consistently wound mesh. Mesh issues: ${e}.`);$(!0,t?`Saving 3MF`:`Saving STL`);let n=await Pu(J.stats.nativeJob,t?`3mf`:`stl`,E_,S0(),J.stats.topology.surfaceComponents);if(f!==X)return;if(n.path===null){z_(`Save cancelled.`);return}if(n.path){z_(`Saved ${s} ${t?`3MF`:`STL`} · ${J.stats.triangles.toLocaleString()} triangles to ${n.path}.`+(e?` Mesh issues: ${e}.`:``),!!e);return}}let m=J;if(J.stats.preview){$(!0,`Fetching the full mesh`);let e=await Nu(J.stats.nativeJob);if(f!==X)return;if(e.status!==`built`)throw Error(e.message||`The full mesh is unavailable.`);m={...J,positions:e.positions,indices:e.indices}}let h=m;if(c||s!==D_.quality||o&&D_.sampleSpacing!==void 0){let e={...we(D_),quality:s,refineGyroid:c};o&&delete e.sampleSpacing,I(S_.bounds,e),$(!0,`Building export mesh`),K_(),h=await Q1(e,s0)}if(f!==X)return;let g=S0(),_=n?h.center.map((e,t)=>e+E_[t]):E_,v=!!(e&&J.stats.preview),{data:y,transfer:b}=fn(J,v?J:m,h,{name:g,offset:_,review:e,displayedPreview:v,format:t?`3mf`:`stl`,simplifyFlat:l,simplifyCurved:u,curvedDeviation:d,showLocations:a,saveLocations:i});$(!0,`Preparing export`);let{file:x,triangles:S,simplification:C,comparison:w,issues:T,overlay:E,deviationReport:D,target:O,measurements:k,previewStats:A,reviewMesh:ee}=await z1(new Worker(new URL(new URL(`mesh-file.worker-CbLBp1CI.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),y,{transfer:b,onProgress:s0,read(e){if(e.type===`error`)throw Error(e.message);return e}});if(f!==X)return;if(e){let e=Ml({sourceHash:Z.hash,source:Z.name,origin:E_,engineVersion:Ql,settings:we(D_),options:{...Yl(),asBuiltOnly:r},preview:A,target:O,quality:s,comparison:k,simplification:C,issues:T,previewGrid:jl(m.stats,S_.bounds,E_),exportGrid:jl(h.stats,S_.bounds,E_)}),t=x&&(ee??y.preview);t1.finish({name:g,file:x,mesh:t,origin:_,translation:n?h.center:[0,0,0],excused:h.stats.meshTolerance?.implicit?.thinFeatures,report:e,deviationReport:D,overlay:!!E})&&E&&(K.setDeviationSegments(...E),G(`lattice-view`).click());return}let j=w;x0(x,`${g}.${t?`3mf`:`stl`}`,t?`model/3mf`:`model/stl`),D&&x0(D,`${g}-deviation.json`,`application/json`),E?.some(e=>e?.length)&&(K.setDeviationSegments(...E),G(`lattice-view`).click(),j+=` Orange lines start on the preview. Blue lines start on the export.`),z_(`Exported ${r?`WebGPU deviation preview`:s} ${t?`3MF`:`STL`} · ${S.toLocaleString()} triangles.${C}${j}${T?` Mesh issues: ${T}.`:``}`,!!T)}catch(t){f===X&&(e&&t1.fail(t.message),z_(t.message,!0))}finally{f===X&&($(!1),I1())}}G(`export`).addEventListener(`click`,()=>uv()),G(`save-settings`).addEventListener(`click`,()=>{if(!J||w_||Y)return;let e={application:`sIMPLicit`,version:1,engineVersion:Ql,units:`mm`,source:Z.name,sourceOrigin:E_,sourceHash:Z.hash,settings:we(D_),stats:J.stats,material:Y_()};x0(JSON.stringify(e,null,2),`${S0()}.json`,`application/json`)}),G(`save-preset`).addEventListener(`click`,()=>{if(Y||!G(`settings-form`).reportValidity())return;let e=G(`preset-status`),t=G(`preset-name`).value.trim()||`Lattice preset`,n=JSON.stringify({application:`sIMPLicit`,kind:`lattice-preset`,version:1,engineVersion:Ql,units:`mm`,name:t,settings:i1()},null,2);try{xl(n),new Blob([n]).size>52428800&&G_(`This preset is over 50 MiB. Saving it may use substantial memory.`),x0(n,`${t.replace(/[^a-z\d_-]+/gi,`-`)}-preset.json`,`application/json`),e.textContent=`Saved ${t}.`}catch(t){e.textContent=t.message}}),G(`load-preset`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(e.target.value=``,!t||Y)return;let n=G(`preset-status`),r=++X;$(!0,`Reading lattice preset`);try{t.size>52428800&&G_(`This preset is over 50 MiB. Loading it may use substantial memory.`);let e=xl(await t.text());if(r!==X)return;$(!1),B0(e.settings),G(`preset-name`).value=e.name,b1(),P1(),n.textContent=`Applied ${e.name}. Generate to preview it.`}catch(e){r===X&&(n.textContent=e.message)}finally{r===X&&$(!1)}});var dv={thickness:`0.8, 1.2, 1.6`,cell:`6, 8, 10`};G(`sweep-parameter`).addEventListener(`change`,()=>{G(`sweep-values`).value=dv[G(`sweep-parameter`).value]}),G(`run-sweep`).addEventListener(`click`,async()=>{if(Y||!k1()||!G(`settings-form`).reportValidity())return;let e=G(`sweep-status`),t=G(`sweep-values`).value.split(`,`).map(e=>Number(e.trim()));if(t.length<2||new Set(t).size!==t.length||!t.every(e=>Number.isFinite(e)&&e>0)){e.textContent=`Enter at least two distinct positive values in millimeters.`;return}t.length>8&&G_(`This sweep has more than eight variants and may take longer to build and export.`);let n=i1(),r=G(`sweep-parameter`).value;if(r===`cell`&&(n.gradient!==`none`||n.cellDimensions||n.cylindrical||Qe(n.pattern))){e.textContent=`Choose a single, uniform cell size to sweep cell size.`;return}if(r===`thickness`&&n.pattern===`custom-solid`){e.textContent=`Custom solid cells have fixed wall geometry. Sweep cell size to scale them.`;return}if(r===`thickness`&&(n.gradient!==`none`||n.csvThickness||n.thicknessFields||n.radialThickness&&n.radialThickness.target!==`shell`&&n.radialThickness.target!==`offset`)){e.textContent=`Use uniform lattice thickness for a thickness sweep.`;return}let i=r===`cell`?`cellEnd`:`thicknessEnd`,a=t.map(e=>({...n,[r]:e,[i]:e}));try{for(let e of a)I(S_.bounds,e)}catch(t){e.textContent=t.message;return}let o=++X;$(!0,`Building parameter sweep`);let s=G(`material-density`).valueAsNumber;e.textContent=`Building variants…`;let c=[];try{for(let[e,t]of a.entries()){let{stats:n}=await Q1(t,({fraction:t,stage:n})=>s0({fraction:(e+t)/a.length,stage:`${e+1}/${a.length} · ${n}`}));if(o!==X)return;c.push({value:t[r],settings:t,stats:n,estimatedGrams:q_(n.topology.volume,s)})}M_={application:`sIMPLicit`,version:1,engineVersion:Ql,units:`mm`,source:Z.name,sourceOrigin:E_,sourceHash:Z.hash,parameter:r,variants:c,...Number.isFinite(s)&&s>0?{densityGramsPerCm3:s}:{}},G(`sweep-results`).replaceChildren(...c.map(({value:e,settings:t,stats:n,estimatedGrams:i})=>{let a=document.createElement(`li`),o=n.meshRelativeDensity==null?`mesh density unavailable`:`${Q(100*n.meshRelativeDensity)}% mesh density`,s=dn(n.topology);a.textContent=`${r===`cell`?`Cell size`:`Thickness`} ${Q(e)} mm · ${o} · ${n.triangles.toLocaleString()} triangles${s?` · ${s}`:``}`,i!==void 0&&a.append(` · ${J_(i)} estimated`);let c=document.createElement(`button`);return c.type=`button`,c.className=`quiet`,c.textContent=`Apply and preview`,c.setAttribute(`aria-label`,`Apply and preview ${r===`cell`?`cell size`:`thickness`} ${Q(e)} mm`),c.addEventListener(`click`,()=>{!Y&&k1()&&(B0(t),b1(),P1(),c0())}),a.append(` `,c),a})),e.textContent=`${c.length} variants completed.`+(M_.densityGramsPerCm3===void 0?``:` Mass estimates use ${s} g/cm³.`)}catch(t){o===X&&(e.textContent=t.message)}finally{o===X&&($(!1),I1())}}),G(`save-sweep`).addEventListener(`click`,()=>{!Y&&M_&&x0(JSON.stringify(M_,null,2),`${M_.parameter}-sweep.json`,`application/json`)}),G(`export-sweep`).addEventListener(`click`,async()=>{if(Y||!M_||!k1())return;let e=M_,t=G(`sweep-status`),n=++X;$(!0,`Building sweep export`),t.textContent=`Exporting variants…`;try{let r={},i=[],a=0;for(let[t,o]of e.variants.entries()){let s=await Q1(o.settings,({fraction:n,stage:r})=>s0({fraction:.9*(t+n)/e.variants.length,stage:`${t+1}/${e.variants.length} · ${r}`}));if(n!==X)return;a+=84+50*s.indices.length/3,a>268435456&&G_(`The sweep has over 256 MiB of STL data. Packaging it may use substantial memory.`);let c=`variant-${t+1}.stl`;if(r[c]=await $1(`stl`,s.positions,s.indices,e.sourceOrigin,{transfer:!0}),n!==X)return;i.push({...o,file:c,stats:s.stats,estimatedGrams:q_(s.stats.topology.volume,e.densityGramsPerCm3)})}$(!0,`Packaging sweep archive`);let{archive:o}=await B1({type:`archive-sweep`,files:r,report:{...e,variants:i}},void 0,Object.values(r).map(e=>e.buffer));if(n!==X)return;x0(o,`${e.parameter}-sweep-stl.zip`,`application/zip`),t.textContent=`${i.length} STL variants exported.`}catch(e){n===X&&(t.textContent=e.message)}finally{n===X&&($(!1),I1())}});function fv(e,t){G(`beam-format`).value===`csv`?x0(bt(e),t+`.csv`,`text/csv`):x0(JSON.stringify(e),t+`.json`,`application/json`)}function pv(){P_=!1,G(`warp-status`).textContent=``,j_=!1,G(`voronoi-status`).textContent=``;let e=G(`beam-view`);e.getAttribute(`aria-pressed`)===`true`&&G(`lattice-view`).click(),e.hidden=!0,K?.clearBeamGraph(),G(`beam-preview-count`).textContent=``}for(let e of[`warp-pattern`,`warp-cell`,`warp-reach`,`warp-strength`,`warp-tolerance`])for(let t of[`input`,`change`])G(e).addEventListener(t,t=>{t.stopPropagation(),P_&&pv(),G(`warp-status`).textContent=``,e===`warp-pattern`&&m1()});async function mv(e,t=!1){if(Y||!k1()||e&&!K)return;let n={cellSize:G(`warp-cell`).valueAsNumber,reach:G(`warp-reach`).valueAsNumber,strength:G(`warp-strength`).valueAsNumber,pattern:G(`warp-pattern`).value,tolerance:G(`warp-tolerance`).valueAsNumber};n.pattern===`custom`&&(n.customCell=I_);let r=G(`warp-status`),i=++X;$(!0,`Fitting volume warp`);let a=({spacing:e,cellEdgeLengths:t})=>{let n=t.map(({min:e,max:t},n)=>{let r=Q(e),i=Q(t);return`${`XYZ`[n]} ${r===i?r:`${r}–${i}`}`});return`nominal ${e.map(Q).join(` × `)} mm · grid edges before clipping ${n.join(`, `)} mm`};try{let o=Z.name.replace(/\.[^.]+$/,``);if(t){let{positions:e,indices:t,center:s,...c}=await Q1({...n,diameter:G(`warp-diameter`).valueAsNumber},s0,`volume-warp-stl`);if(i!==X)return;let l=await $1(`stl`,e,t,s.map((e,t)=>e+E_[t]),{transfer:!0});if(i!==X)return;x0(l,`${o}-warped.stl`,`model/stl`),r.textContent=`${(t.length/3).toLocaleString()} warped strut triangles exported · ${a(c)}`;return}let{nodes:s,beams:c,...l}=await Q1(n,s0,`volume-warp-graph`);if(i!==X)return;let{minimumScale:u,maximumScale:d,appliedStrength:f}=l,p=`${c.length.toLocaleString()} warped beams · ${a(l)} · scale bounds ${Q(u)}–${Q(d)}× · applied strength ${Q(f)}`;e?(hv(s,c,p),P_=!0):fv({version:1,units:`mm`,source:Z.name,sourceHash:Z.hash,...n,...l,pattern:`volume-warp-${n.pattern}`,nodes:s.map(e=>e.map((e,t)=>e+E_[t])),beams:c},`${o}-warped-beams`),r.textContent=`${p} ${e?`previewed`:`exported`}`}catch(e){i===X&&(r.textContent=e.message)}finally{i===X&&$(!1)}}G(`warp-preview`).addEventListener(`click`,()=>mv(!0)),G(`warp-export`).addEventListener(`click`,()=>mv(!1)),G(`warp-stl`).addEventListener(`click`,()=>mv(!1,!0)),G(`beam-filters`).addEventListener(`input`,pv);function hv(e,t,n){P_&&(G(`warp-status`).textContent=``),P_=!1,j_=!1;let r=new Float32Array(t.length*6);t.forEach(([t,n],i)=>{r.set(e[t],i*6),r.set(e[n],i*6+3)}),K.setBeamGraph(r),G(`beam-view`).hidden=!1,G(`beam-view`).click(),G(`beam-preview-count`).textContent=n}function gv(e){let t=G(`voronoi-spacing`).valueAsNumber,n=G(`voronoi-diameter`).valueAsNumber,r=G(`voronoi-override-diameter`).value||G(`voronoi-override-length`).value?{diameter:G(`voronoi-override-diameter`).valueAsNumber,maximumLength:G(`voronoi-override-length`).valueAsNumber}:void 0;return{pattern:e,stochastic:{seed:G(`voronoi-seed`).valueAsNumber,minimumSpacing:t,maximumSpacing:G(`voronoi-end`).value?G(`voronoi-end`).valueAsNumber:t,minimumLength:G(`voronoi-min-length`).valueAsNumber,largestComponent:G(`voronoi-largest`).checked,connectBoundary:e===`voronoi`&&G(`voronoi-boundary`).checked,surfaceSeeds:e===`voronoi`&&G(`voronoi-surface-seeds`).checked,diameter:n,...e===`foam`?{foam:{connections:G(`foam-connections`).valueAsNumber,direction:G(`foam-direction`).value,influence:G(`foam-influence`).valueAsNumber}}:{},...e===`branched`?{branches:{direction:G(`branch-direction`).value,influence:G(`branch-influence`).valueAsNumber}}:{},endDiameter:G(`voronoi-end-diameter`).value?G(`voronoi-end-diameter`).valueAsNumber:n,...r?{diameterOverride:r}:{},...l1().strutJoints?{joints:l1().strutJoints}:{},quality:G(`quality`).value===`custom`?`balanced`:G(`quality`).value,...G(`quality`).value===`custom`?{sampleSpacing:G(`sample-spacing`).valueAsNumber}:{}}}}function _v(e){G(`voronoi-seed`).value=e.seed,G(`voronoi-spacing`).value=e.minimumSpacing,G(`voronoi-end`).value=e.maximumSpacing===e.minimumSpacing?``:e.maximumSpacing,G(`voronoi-min-length`).value=e.minimumLength,G(`voronoi-largest`).checked=e.largestComponent,G(`voronoi-boundary`).checked=e.connectBoundary,G(`voronoi-surface-seeds`).checked=e.surfaceSeeds??!1,e.foam&&(G(`foam-connections`).value=e.foam.connections,G(`foam-direction`).value=e.foam.direction,G(`foam-influence`).value=e.foam.influence),e.branches&&(G(`branch-direction`).value=e.branches.direction,G(`branch-influence`).value=e.branches.influence),G(`voronoi-diameter`).value=e.diameter,G(`voronoi-end-diameter`).value=e.endDiameter===e.diameter?``:e.endDiameter,G(`voronoi-override-diameter`).value=e.diameterOverride?.diameter??``,G(`voronoi-override-length`).value=e.diameterOverride?.maximumLength??``,G(`quality`).value=e.sampleSpacing===void 0?e.quality??`balanced`:`custom`,e.sampleSpacing!==void 0&&(G(`sample-spacing`).value=e.sampleSpacing),G(`joint-fillet`).value=e.joints?.fillet??0,G(`joint-scale`).value=e.joints?.nodeScale??1}function vv(){let e=J?.stats;G(`stochastic-overview`).textContent=!w_&&e&&D_?.pattern===b_.value?`${e.sites.toLocaleString()} sites · ${e.beams.toLocaleString()} beams · ${e.triangles.toLocaleString()} triangles · ${Q(e.seconds)} s`:`Generate to see the solid mesh.`}async function yv(e){let t=e===`preview`;if(Y||!k1()||t&&!K)return;let n=i1(),r=n.pattern,i=g_[r],a=G(`voronoi-status`),o;try{o=ge(n)}catch(e){a.textContent=e.message;return}let{diameter:s,endDiameter:c,diameterOverride:l,surfaceOnly:u}=o,d=++X;K_(),k0(),$(!0,`Sampling lattice sites`),a.textContent=``;try{if(e===`generate`){let{normals:e,coarseIndices:t,...r}=await Q1(o,s0,`voronoi-stl`,void 0,void 0,{previewNormals:!!K});if(d!==X)return;n1(r,n),globalThis.simplicitDiagnostics.buildsShown=(globalThis.simplicitDiagnostics.buildsShown??0)+1,pv(),K&&K.setLattice(r.positions.map((e,t)=>e+r.center[t%3]),r.indices,e,t),G(`lattice-view`).click(),G(`view-title`).textContent=`${i} / strut lattice`,G(`result-badge`).textContent=R1(n),G(`result-badge`).classList.remove(`stale`),vv(),a.textContent=`Solid mesh ready to export.`;return}let{nodes:f,beams:p,diameters:m,siteCount:h,totalBeams:g}=await Q1(o,s0,`voronoi-graph`);if(d!==X)return;let _=`${p.length.toLocaleString()} of ${g.toLocaleString()} ${i} beams from ${h.toLocaleString()} sites`,v={},y=``;{let{min:e,max:t}=S_.bounds,n=f.map(([n])=>Nt(n,e[0],t[0],s,c)),r=wt({beams:p},n,m??null);v={diameter:s,endDiameter:c,nodeDiameters:n,nominalMidpointDiameter:r.nominal,effectiveMidpointDiameter:r.effective},m&&(v.beamDiameters=m,v.diameterOverride=l,v.effectiveDiameters=p.map(([e,t],r)=>m[r]??n[e]/2+n[t]/2)),y=` · Nominal midpoint diameter ${Q(r.nominal.minimum)}–${Q(r.nominal.maximum)} mm (median ${Q(r.nominal.median)} mm)`,m&&(r.effective.minimum!==r.nominal.minimum||r.effective.maximum!==r.nominal.maximum)&&(y+=` · Effective midpoint diameter ${Q(r.effective.minimum)}–${Q(r.effective.maximum)} mm (median ${Q(r.effective.median)} mm)`);let i=m?.filter(e=>e!==null).length??0;i&&(y+=` · ${i.toLocaleString()} beams overridden at Ø ${Q(l.diameter)} mm up to ${Q(l.maximumLength)} mm`)}t?hv(f,p,_+y):fv({version:1,engineVersion:Ql,units:`mm`,source:Z.name,sourceOrigin:E_,sourceHash:Z.hash,pattern:u?r:`${r}-volume`,...o,...v,siteCount:h,nodes:f.map(e=>e.map((e,t)=>e+E_[t])),beams:p},`${Z.name.replace(/\.[^.]+$/,``)}-${r}-beams`),a.textContent=`${_} ${t?`previewed`:`exported`}${y}`}catch(t){d===X&&(a.textContent=t.message,e===`generate`&&z_(t.message,!0))}finally{d===X&&($(!1),I1())}}G(`voronoi-preview`).addEventListener(`click`,()=>yv(`preview`)),G(`voronoi-export`).addEventListener(`click`,()=>yv(`centerlines`));async function bv(e){if(Y||!k1()||!G(`settings-form`).reportValidity())return;let t=i1();if(!et(t)&&!Qe(t.pattern)){z_(`Choose a strut pattern to use beam centerlines.`,!0);return}let n=++X;$(!0,`Clipping beam centerlines`),K_();try{let r={minimumLength:G(`beam-min-length`).valueAsNumber,axis:G(`beam-axis`).value,maximumAngle:G(`beam-max-angle`).valueAsNumber,connectivity:G(`beam-connectivity`).value,...G(`beam-max-length`).value?{maximumLength:G(`beam-max-length`).valueAsNumber}:{}},i=G(`beam-extend`).value?G(`beam-extend`).valueAsNumber:void 0;if(i!==void 0&&!(Number.isFinite(i)&&i>0)){z_(`Enter a positive anchor depth, or leave it empty.`,!0);return}let a=i===void 0?void 0:{depth:i},{nodes:o,beams:s,totalBeams:c}=await Q1({...t,beamFilter:r,beamExtension:a},s0,`beam-graph`);if(n!==X)return;let l=``,u={};if(t.gradient!==`none`&&!t.spherical&&!t.cylindrical){let e=At(t,S_.bounds),n=It(s,o,(...t)=>e(...t).cell);n&&(u={cell:t.cell,cellEnd:t.cellEnd,gradient:t.gradient,nominalLocalCellSize:n},l=` · Nominal local cell size ${Q(n.minimum)}–${Q(n.maximum)} mm (median ${Q(n.median)} mm)`)}if(e){hv(o,s,`${s.length.toLocaleString()} of ${c.toLocaleString()} clipped beams selected${l}`);return}if(!s.length)throw Error(c?`No beams match the filters.`:`No beam centerlines intersect the source.`);fv({version:1,units:`mm`,pattern:t.pattern,diameter:t.thickness,...t.beamSection?{beamSection:t.beamSection}:{},beamFilter:r,...t.beamEdits?{beamEdits:t.beamEdits}:{},...a?{beamExtension:a}:{},...ft(t,S_.bounds,E_),...u,nodes:o.map(e=>e.map((e,t)=>e+E_[t])),beams:s},`${Z.name.replace(/\.[^.]+$/,``)}-beams`),z_(`Exported ${s.length.toLocaleString()} of ${c.toLocaleString()} clipped beam centerlines.`)}catch(e){n===X&&z_(e.message,!0)}finally{n===X&&($(!1),I1())}}for(let e of[`quad-file`,`quad-cell`,`quad-depth`,`quad-layers`,`quad-diameter`])for(let t of[`input`,`change`])G(e).addEventListener(t,e=>{e.stopPropagation(),G(`quad-status`).textContent=``,G(`quad-export`).disabled=Y||!G(`quad-file`).files.length,G(`quad-preview`).disabled=G(`quad-export`).disabled||!K,G(`quad-export-stl`).disabled=G(`quad-export`).disabled});async function xv(e,t=!1){let n=G(`quad-file`).files[0];if(!n||Y)return;let r=++X,i=G(`quad-cell`).value,a=G(`quad-depth`).valueAsNumber,o=G(`quad-layers`).valueAsNumber,s=G(`quad-diameter`).valueAsNumber;$(!0,t?`Building quad skin STL`:`Building quad skin centerlines`);try{n.size>4e6&&G_(`This quad mesh is over 4 MB. Importing it may take longer.`);let c=await n.text();if(r!==X)return;let{nodes:l,beams:u,metrics:d,surface:f,faceVolumeRatios:p,stl:m,triangles:h}=await B1({type:`quad-skin`,text:c,cell:i,depth:a,layers:o,preview:e,mesh:t,diameter:s},s0);if(r!==X)return;if(t){x0(m,n.name.replace(/\.[^.]+$/,``)+`-skin.stl`,`model/stl`),G(`quad-status`).textContent=h.toLocaleString()+` triangles exported`;return}if(e){let e=new Float32Array(u.length*6);u.forEach(([t,n],r)=>{e.set(l[t],r*6),e.set(l[n],r*6+3)}),G(`cell-dialog-title`).textContent=`Quad skin preview`;let t=`${Q(d.minimumBeamLength)}–${Q(d.maximumBeamLength)} mm`,n=`${Q(100*d.minimumVolumeRatio)}%`;G(`cell-preview-dimensions`).textContent=`${o} ${o===1?`layer`:`layers`} · ${Q(a)} mm depth · Beam lengths ${t} · Minimum sampled volume scale ${n} of surface value`,G(`cell-preview-help`).textContent=`Drag to orbit. Face colors show minimum sampled volume scale compared with the surface, from orange (10%) to blue (100%).`,G(`cell-graph-control`).hidden=!0,G(`cell-dialog`).showModal();try{Dv=ws(G(`cell-viewport`),{showAxes:!0});let t={min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]};for(let e of l)e.forEach((e,n)=>{t.min[n]=Math.min(t.min[n],e),t.max[n]=Math.max(t.max[n],e)});let n=t.min.map((e,n)=>(e+t.max[n])/2);for(let t of[f,e])for(let e=0;e<t.length;e++)t[e]-=n[e%3];for(let e of[`min`,`max`])t[e]=t[e].map((e,t)=>e-n[t]);Dv.setSource(f,t,p),Dv.setBeamGraph(e),Dv.setView(`graph`)}catch(e){throw G(`cell-dialog`).close(),e}G(`quad-status`).textContent=u.length.toLocaleString()+` beams previewed`;return}fv({version:1,units:`mm`,pattern:`quad-skin`,cell:i,depth:a,layers:o,nodes:l,beams:u},n.name.replace(/\.[^.]+$/,``)+`-skin-beams`),G(`quad-status`).textContent=u.length.toLocaleString()+` beams exported`}catch(e){r===X&&(G(`quad-status`).textContent=e.message)}finally{r===X&&($(!1),I1())}}G(`quad-preview`).addEventListener(`click`,()=>xv(!0)),G(`quad-export`).addEventListener(`click`,()=>xv(!1)),G(`quad-export-stl`).addEventListener(`click`,()=>xv(!1,!0)),G(`preview-beams`).addEventListener(`click`,()=>bv(!0)),G(`export-beams`).addEventListener(`click`,()=>bv(!1)),G(`save-project`).addEventListener(`click`,()=>{if(!Y&&Z.raw&&G(`settings-form`).reportValidity())try{x0(E1(),`${Z.name.replace(/\.[^.]+$/,``)}.simplicit`,`application/octet-stream`)}catch(e){z_(e.message,!0)}});for(let e of[`x`,`y`,`z`])for(let t of[`input`,`change`])G(`probe-${e}`).addEventListener(t,e=>e.stopPropagation());G(`probe-thickness`).addEventListener(`click`,async()=>{if(Y||!q||!G(`settings-form`).reportValidity())return;let e=[`x`,`y`,`z`].map(e=>G(`probe-${e}`).valueAsNumber);if(!e.every(Number.isFinite)){z_(`Enter three probe coordinates in millimeters.`,!0);return}let t=i1(),n=++X;$(!0,`Sampling thickness`),K_(),G(`probe-result`).textContent=``;try{let r=await Q1(t,s0,`thickness-probe`,e,G(`probe-field`).value);if(n!==X)return;G(`probe-result`).textContent=r.spacing?`At (${e.map(Q).join(`, `)}) mm · local cell ${r.size.map(Q).join(` × `)} mm · ${Q(r.volume)} mm³${r.axis>=0?` · graded along ${[`x`,`y`,`z`][r.axis]}`:``}`:`At (${e.map(Q).join(`, `)}) mm · ${Q(r.thickness)} ${r.offset?`TPMS level`:r.shell?`mm nominal outer shell`:`mm after regional adjustments · ${Q(r.baseThickness)} mm base`}`}catch(e){n===X&&z_(e.message,!0)}finally{n===X&&($(!1),I1())}});for(let e of[`slice-axis`,`slice-offset`,`probe-field`])for(let t of[`input`,`change`])G(e).addEventListener(t,t=>{t.stopPropagation(),e0(),e===`probe-field`&&(G(`probe-result`).textContent=``)});for(let e of[`input`,`change`])G(`slice-thickness-limit`).addEventListener(e,e=>{e.stopPropagation(),e0()});G(`preview-thickness`).addEventListener(`click`,async()=>{if(Y||!q||!G(`settings-form`).reportValidity())return;let e=G(`slice-axis`),t={axis:Number(e.value),offset:G(`slice-offset`).valueAsNumber};if(!Number.isFinite(t.offset)){G(`slice-result`).textContent=`Enter a slice offset in millimeters.`;return}let n=i1(),r=G(`probe-field`).value,i=G(`slice-thickness-limit`),a=r!==`offset`&&r!==`spacing`&&i.value?Math.fround(i.valueAsNumber):void 0;if(a!==void 0&&!Number.isFinite(a)){G(`slice-result`).textContent=`Enter a finite minimum thickness.`;return}let o=++X;$(!0,`Sampling thickness slice`),K_(),e0();try{let{width:s,height:c,values:l,shell:u,offset:d,spacing:f}=await Q1(n,s0,`thickness-slice`,t,r);if(o!==X)return;let p=l.filter(Number.isFinite).sort();if(!p.length){G(`slice-result`).textContent=`No source material was sampled in this plane.`;return}let m=p[0],h=p.at(-1),g=e=>{let t=e*(p.length-1),n=Math.floor(t),r=Math.ceil(t);return p[n]+(p[r]-p[n])*(t-n)},_=G(`thickness-slice`);_.width=s,_.height=c;let v=_.getContext(`2d`),y=v.createImageData(s,c),b=0;l.forEach((e,t)=>{if(!Number.isFinite(e))return;let n=h>m?(e-m)/(h-m):.5;a!==void 0&&e<a?(b++,y.data.set([255,125,74,255],t*4)):y.data.set([55+145*n,89+147*n,150+2*n,255],t*4)}),v.putImageData(y,0,0),_.hidden=!1;let x=e.selectedOptions[0].textContent;G(`slice-result`).textContent=f?`${x} at ${Q(t.offset)} mm · local cell volume ${Q(m)}–${Q(h)} mm³ · 10th percentile ${Q(g(.1))} mm³, median ${Q(g(.5))} mm³, 90th percentile ${Q(g(.9))} mm³`+(h>m?` · Blue = smaller cells, green = larger cells`:``):`${x} at ${Q(t.offset)} mm · ${Q(m)}–${Q(h)} ${d?`TPMS level`:`mm nominal ${u?`outer shell`:`lattice`} thickness`}`+(d?``:` · 10th percentile ${Q(g(.1))} mm, median ${Q(g(.5))} mm, 90th percentile ${Q(g(.9))} mm`)+(h>m?` · Blue = lower, green = higher`:``)+(a===void 0?``:` · ${b.toLocaleString()} of ${p.length.toLocaleString()} samples below ${i.value} mm (orange)`)}catch(e){o===X&&(G(`slice-result`).textContent=e.message)}finally{o===X&&($(!1),I1())}});var Sv=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function Cv(e){let t=Math.max(0,Math.min(1,e))*(Sv.length-1),n=Math.min(Sv.length-2,Math.floor(t)),r=t-n;return Sv[n].map((e,t)=>e+(Sv[n+1][t]-e)*r)}function wv(){G(`field-preview`).hidden=G(`field-preview-legend`).hidden=!0,G(`field-preview-caption`).textContent=``}G(`field-preview-axis`).addEventListener(`change`,e=>{e.stopPropagation(),wv()}),G(`preview-field`).addEventListener(`click`,async()=>{if(Y||!q||!G(`settings-form`).reportValidity())return;let e=i1();if(!e.thicknessFields)return;let t=Number(G(`field-preview-axis`).value),n=++X;$(!0,`Sampling thickness fields`),K_(),wv();try{let{width:r,height:i,values:a}=await Q1(e,s0,`thickness-slice`,{axis:t,offset:(S_.bounds.max[t]-S_.bounds.min[t])*1e-4},`lattice`);if(n!==X)return;let o=1/0,s=-1/0;for(let e of a)Number.isFinite(e)&&(o=Math.min(o,e),s=Math.max(s,e));if(!Number.isFinite(o)){G(`field-preview-caption`).textContent=`No part material in this slice.`;return}let c=G(`field-preview`);c.width=r,c.height=i;let l=c.getContext(`2d`),u=l.createImageData(r,i);a.forEach((e,t)=>{Number.isFinite(e)&&u.data.set([...Cv(s>o?(e-o)/(s-o):.5),255],t*4)}),l.putImageData(u,0,0),c.hidden=G(`field-preview-legend`).hidden=!1,G(`field-preview-low`).textContent=`${Q(o)} mm`,G(`field-preview-high`).textContent=`${Q(s)} mm`,G(`field-preview-caption`).textContent=`${G(`field-preview-axis`).selectedOptions[0].textContent} through the part centre. Nominal lattice thickness from ${Q(o)} mm (dark) to ${Q(s)} mm (yellow), including region changes.`}catch(e){n===X&&(G(`field-preview-caption`).textContent=e.message)}finally{n===X&&($(!1),I1())}});for(let e of[`input`,`change`])G(`density-target`).addEventListener(e,e=>{e.stopPropagation(),G(`density-calibration`).textContent=``});async function Tv(e,t,n){let{minThickness:r,maxThickness:i,baseline:a}=go(t,n),o={...t,thickness:a,thicknessEnd:a},s={density:{target:n,minThickness:r,maxThickness:i}},c=e===`native`?Iu(o,q,s):cd(o,q,s);C_=c;let l;try{l=await c.promise}finally{C_===c&&(C_=null)}if(l.status!==`built`)throw Error(l.message);let{stats:u}=l;if(u.thickness===void 0)throw _o(`clipped-part`,u.minimum,u.maximum);return vo(t,Be(q),{thickness:u.thickness,density:u.fraction},r)}async function Ev(e){if(Y)return;let t=i1();if(t.tpmsForm){G(`density-calibration`).textContent=`Target density sets wall thickness. A network lattice has none: change its level instead (0 is half solid).`;return}let n=G(`density-target`).valueAsNumber/100,r=++X,i=e?`clipped-part`:`unit-cell`;$(!0,`Calibrating ${i} density`),G(`density-calibration`).textContent=``;try{let a=e?await Tv(await Y1(),t,n):await B1({type:`calibrate-density`,settings:t,target:n});if(r!==X)return;let{thickness:o}=a,s=G(`thickness`);s.value=o,s.dispatchEvent(new Event(`change`,{bubbles:!0})),G(`density-calibration`).textContent=`${Q(o)} mm · ${Q(a.density*100)}% estimated ${i} lattice density`+(a.closedAxes.length?` · No sampled through-channel along ${a.closedAxes.join(`, `)} in the nominal cell.`:``)}catch(e){r===X&&(G(`density-calibration`).textContent=e.message)}finally{r===X&&($(!1),I1())}}G(`calibrate-density`).addEventListener(`click`,()=>Ev(!1)),G(`calibrate-part-density`).addEventListener(`click`,()=>Ev(!0)),G(`help-button`).addEventListener(`click`,()=>G(`help-dialog`).showModal());var Dv;G(`cell-graph`).addEventListener(`change`,()=>{Dv?.setView(G(`cell-graph`).checked?`graph`:`overlay`)}),G(`close-cell`).addEventListener(`click`,()=>G(`cell-dialog`).close()),G(`cell-dialog`).addEventListener(`close`,()=>{G(`cell-preview-help`).textContent=`Drag to orbit. The box marks one repeat. Red is X, green is Y, and blue is Z.`,Dv?.dispose(),Dv=void 0});for(let e of[`input`,`change`])G(`face-repeat-axis`).addEventListener(e,e=>e.stopPropagation());async function Ov(e,t){let n=await Y1()===`native`?Iu(e,t,{}):cd(e,t,{});C_=n;let r;try{r=await n.promise}finally{C_===n&&(C_=null)}if(r.status!==`built`)throw Error(r.message);return r}G(`preview-cell`).addEventListener(`click`,async()=>{if(Y||!G(`settings-form`).reportValidity())return;let e=i1(),t=e.cellDimensions??[e.cell,e.cell,e.cell],n=[`custom-face`,`custom-solid`].includes(e.pattern)?G(`face-repeat-axis`).value:``,r=t.map((e,t)=>n===String(t)?2*e:e),i={...e,gradient:`none`,cellEnd:e.cell,thicknessEnd:e.thickness,rotationZ:0,anchor:`min`,shell:0,regions:[]};delete i.spherical,delete i.cylindrical,delete i.radialThickness,delete i.csvThickness,delete i.tpmsOffsetGrade;let a=++X;$(!0,`Building unit cell preview`),K_();try{let o=new lt(...r),s=o.toNonIndexed(),c=s.attributes.position.array;o.dispose(),s.dispose();let l=await Ov(i,c);if(a!==X)return;if(G(`cell-dialog-title`).textContent=n===``?`Unit cell preview`:`Cell seam along ${`XYZ`[Number(n)]}`,G(`cell-preview-dimensions`).textContent=`${r.map(Q).join(` × `)} mm`+(e.gradient===`none`?``:` · Gradient start`),G(`cell-dialog`).showModal(),Dv=ws(G(`cell-viewport`),{showAxes:!0}),Dv.setSource(c,Be(c)),n!==``){let e=Number(n);Dv.setRegions([-1,1].map(n=>({mode:`fill`,size:t,center:t.map((t,r)=>r===e?n*t/2:0)})))}Dv.setLattice(l.positions,l.indices);let u=et(e);if(G(`cell-graph-control`).hidden=!u,G(`cell-graph`).checked=!1,u){let{nodes:e,beams:n}=zt(u,[1,1,1],t),r=new Float32Array(n.length*6),i=0;for(let a of n)for(let n of a)for(let a=0;a<3;a++)r[i++]=e[n][a]-t[a]/2;Dv.setBeamGraph(r)}Dv.setView(`overlay`)}catch(e){a===X&&(G(`cell-dialog`).close(),z_(e.message,!0))}finally{a===X&&($(!1),I1())}}),G(`close-help`).addEventListener(`click`,()=>G(`help-dialog`).close()),G(`help-dialog`).addEventListener(`click`,e=>{if(e.target===G(`help-dialog`)){let t=e.target.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&e.target.close()}});var kv;Nd({viewer:K,download:x0,appVersion:Ql,onEnter(){_1(),kv=[`project-name`,`view-title`,`result-badge`].map(e=>G(e).textContent),kv.push(G(`result-badge`).classList.contains(`stale`),G(`beam-view`).hidden),G(`project-name`).textContent=`Analytic box`,G(`view-title`).textContent=`Fidget gyroid`,G(`result-badge`).textContent=`READY TO BUILD`,G(`result-badge`).classList.remove(`stale`),G(`beam-view`).hidden=!0,K_()},onLeave(){[G(`project-name`).textContent,G(`view-title`).textContent,G(`result-badge`).textContent]=kv,G(`result-badge`).classList.toggle(`stale`,kv[3]),G(`beam-view`).hidden=kv[4]}});var Av=e=>JSON.stringify(e,(e,t)=>t&&typeof t==`object`&&!Array.isArray(t)?Object.fromEntries(Object.keys(t).sort().map(e=>[e,t[e]])):t);function jv(){return!G(`notice`).hidden&&G(`notice`).classList.contains(`error`)?G(`notice`).textContent:``}function Mv(){let e=0;for(let t=0;t<q.length;t+=9){let[n,r,i,a,o,s,c,l,u]=q.subarray(t,t+9);e+=n*(o*u-s*l)-r*(a*u-s*c)+i*(a*l-o*c)}return Math.abs(e)/6}var Nv=null,Pv=null,Fv=``;function Iv(e){return JSON.parse(JSON.stringify(e,(e,t)=>{if(!(t instanceof Float32Array))return t;let n=0x811c9dc5,r=new Uint32Array(t.buffer,t.byteOffset,t.length);for(let e=0;e<r.length;e++)n=Math.imul(n^r[e],16777619);return`mesh:${t.length}:${(n>>>0).toString(16)}`}))}var Lv=()=>Pv?.part===Z.raw&&av?Pv:null;async function Rv(e){Lv()&&(await lv(),Pv=null,e?.(`The part went back to its unshaped form, since the script no longer shapes it.`))}k_=qg({getSettings:()=>i1(),faceSegmentation:()=>H_.faces(),partPositions:()=>q,partSpan:()=>S_?Math.max(...S_.bounds.max.map((e,t)=>e-S_.bounds.min[t])):1,stepFaces:()=>Z.faces,viewer:()=>K,stopOtherPicks:()=>_1(),showNotice:z_,clearNotice:K_,study:()=>({loadCase:H_.loadCase(),analysed:U_.current()}),async setLoadCase(e){if(!q)throw Error(`Open a part first.`);nc(e);let t=H_.loadCase();if(t&&JSON.stringify(t)===JSON.stringify(e))return;H_.restoreLoadCase(e);let{faces:n}=await H_.faces();nc(e,n.length),O1()},analyse:e=>{if(Y)throw Error(`Wait for the current operation to finish.`);return U_.analyse(e)},gradeFromAnalysis:(e,t)=>U_.grade(t,e),checkDesign:(e,t)=>{if(Y)throw Error(`Wait for the current operation to finish.`);return W_.analyse(e,t)},async applySettings(e){if(Y)throw Error(`Wait for the current operation to finish.`);en(e.pattern)?Jt(e):se(e),B0(e),m1(),b1(),P1(),d1(),A0();let t=i1();return{ignored:Object.keys(e).filter(n=>e[n]!==void 0&&Av(e[n])!==Av(t[n]))}},async build(){if(!q)throw Error(`Load a part first, with load_sample() or Open.`);if(!k1())throw Error(`The part has open or non-manifold edges. Use Repair mesh in the Part workspace first.`);let e=[...G(`settings-form`).querySelectorAll(`input:invalid, select:invalid, textarea:invalid`)];if(e.length)throw Error(`These settings are out of range: ${e.map(e=>e.closest(`label`)?.querySelector(`span`)?.textContent??e.id).join(`, `)}.`);if(Nv&&!Nv.steps.length&&await Rv(Nv.log),J&&!w_&&D_&&Av(D_)===Av(i1()))return Nv&&Nv.reused.builds++,{...J.stats,reused:!0};K_(),await c0();let t=jv();if(t||!J||w_)throw Error(t||`The build did not finish.`);return J.stats},async exportMesh(e){if(!J||w_)throw Error(`Build the design before exporting it: build(design), then export().`);G(`mesh-format`).value=e,K_(),await uv();let t=jv();if(t)throw Error(t)},async loadSample(){if(Y)throw Error(`Wait for the current operation to finish.`);if(Nv&&(Nv.steps=[]),Z.kind===`sample`&&(!av||Lv()))Nv&&Nv.reused.sample++;else if(await b0(),!q)throw Error(jv()||`The sample block could not be loaded.`)},async shapePart(e,t){if(!q)throw Error(`Load a part first, with load_sample() or Open.`);if(Y)throw Error(`Wait for the current operation to finish.`);let n=[...Nv?.steps??[],Av({operations:e,detail:t})],r=Lv();if(r&&Av(r.steps)===Av(n))return Nv&&(Nv.steps=n,Nv.reused.shapes++),`Reused: the part is already shaped this way. ${G(`body-status`).textContent}`;Nv&&!Nv.steps.length&&av&&await lv();for(let[t,n]of[[`offset`,`body-offset`],[`fillCorners`,`body-fill`],[`roundEdges`,`body-round`],[`hollow`,`body-hollow`]])G(n).value=e[t]??0;G(`body-detail`).value=t;let i=Z.raw;if(await sv(),Z.raw===i)throw Error(G(`body-status`).textContent||`The part could not be shaped.`);return Pv={part:Z.raw,steps:n},Nv&&(Nv.steps=n),G(`body-status`).textContent},async readPart(e){let t=k_.fileNamed(e);if(!t)throw Error(`there is no file "${e}" in the script's files. Add it with Files → Add file… (STL or STEP); the browser cannot open a path on disk by itself`);if(/\.stl$/i.test(t.name)){let e=t.base64===void 0?new TextEncoder().encode(t.text):qs(t.base64);return Float32Array.from(Xs(e))}if(/\.(step|stp)$/i.test(t.name)){let e=t.base64===void 0?new TextEncoder().encode(t.text):qs(t.base64),{positions:n}=await a0(e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength));return n instanceof Float32Array?n:Float32Array.from(n)}throw Error(`import_part() reads STL and STEP files, not ${t.name}`)},partBodyPositions:()=>q?Float32Array.from(q,(e,t)=>e+E_[t%3]):null,async setPartBody(e,t){if(Y)throw Error(`Wait for the current operation to finish.`);let n=[...Nv?.steps??[],Av({body:Iv(e),detail:t})],r=Lv();if(r&&Av(r.steps)===Av(n))return Nv&&(Nv.steps=n,Nv.reused.shapes++),`Reused: the part is already this body.`;Nv&&!Nv.steps.length&&av&&await lv();let i=q?{positions:Z.raw,name:Z.name,kind:Z.kind,scale:Z.scale,faces:Z.faces,selectedFace:Z.selectedFace,chosen:[...Z.chosen],settings:i1()}:null,a=X;$(!0,`Meshing the body`),K_();let o,s;try{({positions:s,report:o}=await B1({type:`mesh-body`,body:e,detail:t},s0))}catch(e){throw $(!1),I1(),e}if(a!==X)throw Error(`Another part was opened meanwhile.`);ov=!0;try{if(!await r0(s,`Body`,`stl`,!1,1)||!q)throw Error(jv()||`The body could not become the part.`)}finally{ov=!1}i&&(av??=i,G(`unshape-body`).hidden=!1),Pv={part:Z.raw,steps:n},Nv&&(Nv.steps=n);let c=`Body meshed on a ${Q(o.step)} mm grid: ${o.triangles.toLocaleString()} triangles`+(o.topology.volume?`, ${Q(o.topology.volume)} mm³`:``)+`.`;for(let e of o.notes??[])Nv?.log?.(e);return G(`body-status`).textContent=c,c},async bodyRegion(e){if(!q)throw Error(`load a part first`);let{positions:t,report:n}=await B1({type:`mesh-body`,body:e,regionCells:64},()=>{});return{positions:Float32Array.from(t,(e,t)=>e-E_[t%3]),notes:n?.notes??[]}},async viewField(e){if(!x_)throw Error(`the 3D view is not available`);if(!q)throw Error(`load a part first: the field view covers the part`);await x_.show(e)},hideField:()=>x_?.hide(),async restorePart(){if(!av)throw Error(`The part has not been shaped, so there is nothing to go back to.`);await lv(),Pv=null,Nv&&(Nv.steps=[])},settlePart:()=>Nv&&!Nv.steps.length?Rv(Nv.log):void 0,partCenter:()=>[...E_],drainHoles:(e,t)=>g1(e,t),scriptChanged:()=>O1(),partInfo(){if(!q||!S_)return null;let{min:e,max:t}=S_.bounds;return{name:Z.name,min:e,max:t,size:t.map((t,n)=>t-e[n]),volume:k1()?Mv():null,triangles:S_.triangles,closed:k1()}},chosenFaces:()=>O_(),cancel(){x_?.busy&&x_.hide(`stopped before the field was measured`),Y&&y0()},async beforeRun(e){Nv={steps:[],reused:{builds:0,shapes:0,sample:0},log:e},Fv=``,await v0()},async afterRun({ok:e}){let t=Nv;if(Nv=null,!t)return;e&&!t.steps.length&&Lv()&&!Y&&await Rv(t.log);let{builds:n,shapes:r,sample:i}=t.reused;Fv=[n&&`${n} build${n>1?`s`:``}`,r&&`${r} shaping step${r>1?`s`:``}`,i&&`the open sample`].filter(Boolean).join(`, `),Fv&&=`reused ${Fv} unchanged since the last run`},runSummary:()=>Fv}),globalThis.simplicitDiagnostics.script=k_,$(!0,`Checking for a saved draft`);var zv=X,Bv=!1;try{let e=await Cd();if(e&&zv===X){let{source:t,positions:n,settings:r,script:i}=e;zv++,T_=!0;try{Bv=await r0(n,t.name,t.kind,!1,t.scale,r,t.printCheck??null,t.faces,t.selectedFace,t.chosenFaces,t.loadCase)}finally{T_=!1}Bv&&W_.restore(t.latticeChecks),Bv&&z_(`Local draft restored. Generate a lattice to continue.`),Bv&&k_.loadProject(i,i1(),{quiet:!0})}}catch{G(`autosave-status`).textContent=`Saved draft could not be opened`}!Bv&&!q&&zv===X&&await b0(!0),Bv||k_.resetBaseline();