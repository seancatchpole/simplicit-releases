const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./core-CSf8FaVs.js","./core-BL3NQqEA.js","./event-BRvpqQoK.js","./mesh-DDY_kIOQ.js","./mesh-qfSw_KGT.js","./MeshBVH-BT3scuak.js","./engine-protocol-B1M_CQ7J.js","./engine-protocol-PWyBMLTu.js","./webgpu-distance-Dle1Y2i6.js","./webgpu-distance-BD1RYk49.js","./webgpu-mesh-tolerance-C5BMEDSN.js","./webgpu-mesh-tolerance-BbMxm79D.js","./topology-BOlA8jsj.js","./webgpu-tolerance-build-BpYqEB5r.js","./webgpu-collapse-Do24eXeW.js","./webgpu-collapse-G6Lat7Mh.js","./topology-BOGW3JWJ.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,B as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,L as d,M as f,N as p,O as m,Q as h,R as g,St as _,T as v,U as y,V as b,W as x,X as S,Y as C,Z as w,_t as T,a as E,bt as D,ct as O,dt as k,et as A,ft as j,ht as ee,it as te,j as ne,k as re,l as ie,lt as ae,m as oe,mt as se,nt as ce,ot as M,pt as le,q as ue,r as de,rt as fe,st as pe,tt as me,ut as N,vt as he,w as ge,xt as _e,z as P}from"./mesh-qfSw_KGT.js";import{$ as ve,$t as ye,A as F,An as be,B as xe,C as Se,Cn as I,D as Ce,Dn as we,E as Te,En as Ee,Fn as De,G as Oe,H as ke,I as Ae,In as je,J as Me,Jt as Ne,K as Pe,Kt as Fe,L as Ie,Ln as Le,M as Re,Mn as ze,N as Be,Nn as Ve,O as He,On as Ue,P as We,Pn as Ge,Q as Ke,R as qe,Rn as Je,S as Ye,Sn as Xe,T as Ze,Tn as Qe,U as $e,V as et,W as tt,X as nt,Xt as rt,Y as it,Z as at,_ as ot,a as st,an as ct,at as lt,b as ut,cn as dt,ct as ft,d as pt,dn as mt,en as ht,et as gt,f as _t,fn as vt,ft as yt,g as bt,gn as xt,h as St,i as Ct,it as wt,j as Tt,jn as Et,k as Dt,kn as Ot,l as kt,ln as At,lt as jt,m as Mt,mn as Nt,nn as Pt,nt as Ft,o as It,on as Lt,ot as Rt,p as zt,pn as Bt,pt as Vt,q as Ht,qt as Ut,r as Wt,rt as Gt,s as Kt,sn as qt,st as Jt,tn as Yt,tt as Xt,u as Zt,v as Qt,vn as $t,w as en,wn as tn,x as nn,y as rn,z as an}from"./MeshBVH-BT3scuak.js";import{n as on,r as sn}from"./engine-protocol-PWyBMLTu.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function cn({name:e=`Sample block`,kind:t=`sample`,scale:n=1,raw:r=null,hash:i,faces:a=[],selectedFace:o,chosen:s=[]}={}){return{name:e,kind:t,scale:n,raw:r,hash:i,faces:a,selectedFace:o,chosen:new Set(s.filter(e=>a[e])),chosenRanges(){return[...this.chosen].sort((e,t)=>e-t).map(e=>[a[e].first,a[e].last])},snapshot(i){let o={name:e,kind:t,scale:n};return a.length&&(o.faces=a,o.selectedFace=this.selectedFace,this.chosen.size&&(o.chosenFaces=[...this.chosen].sort((e,t)=>e-t))),{source:o,settings:i,positions:r}}}}function ln({openEdges:e,nonManifoldEdges:t,windingConflicts:n,degenerate:r}){return[[e,`open edges`],[t,`non-manifold edges`],[n,`winding conflicts`],[r,`degenerate faces`]].filter(([e])=>e).map(([e,t])=>`${e.toLocaleString()} ${t}`).join(`, `)}function un(e,t,n,r){let i=({positions:e,indices:t,stats:n})=>({positions:e,indices:t,stats:{triangles:n.triangles,topology:n.topology,step:n.step}}),a=i(t),o=n===t?a:i(n),s=new Set([a.positions.buffer,a.indices.buffer,o.positions.buffer,o.indices.buffer]);return s.delete(e.positions.buffer),s.delete(e.indices.buffer),{data:{...r,preview:a,target:o},transfer:[...s]}}function dn(e){return[`positions`,`indices`,`normals`,`coarse`].reduce((t,n)=>t+(e?.[n]?.byteLength??0),0)}function fn(e,t,{transfer:n=[],onProgress:r,read:i=e=>e,retain:a=!1}={}){let o;return{promise:new Promise((s,c)=>{let l=(t,n)=>{e.onmessage=e.onerror=e.onmessageerror=null,a&&t!==c||e.terminate(),t(n)};o=()=>l(c,new DOMException(`Operation cancelled.`,`AbortError`)),e.onmessage=({data:e})=>{try{if(e.type===`progress`){r?.(e);return}l(s,i(e))}catch(e){l(c,e)}},e.onerror=e=>l(c,Error(e.message||`Geometry worker failed.`)),e.onmessageerror=()=>l(c,Error(`Could not read the geometry worker result.`));try{e.postMessage(t,n)}catch(e){l(c,e)}}),cancel:o}}function pn(e,t=()=>new Worker(new URL(new URL(`geometry.worker-C9P4Eav9.js`,import.meta.url).href,``+import.meta.url),{type:`module`})){let n=new Map,r,i,a,o;function s(){n.clear(),a?a.cancel():r?.terminate(),a=r=i=o=void 0}function c(e,t){return o?.part===e&&o.reach>=t?o.grid:void 0}async function l(){if(a||!n.size)return;let{data:s,done:u}=n.values().next().value,{type:d,part:f,reach:p}=s;n.delete(d);let m=d===`preview-part-distance`,h=m&&c(f,p);if(h)return u(h),l();let g;try{r??=t();let e={...s,part:void 0,positions:i===f?void 0:f};i=f,g=a=fn(r,e,{retain:!0,read(e){if(e.type===`error`)throw Error(e.message);return e}});let{values:n,plan:c}=await g.promise;if(a!==g)return;let l={values:n,plan:c};m&&(o={part:f,reach:p,grid:l}),u(l)}catch(t){if(a!==g)return;r?.terminate(),r=i=void 0,e(t)}finally{a===g&&(a=void 0,l())}}return{reset:s,gridFor:c,queue(e,t){n.set(e.type,{data:e,done:t}),l()}}}function mn(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var gn={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},L={common:{diffuse:{value:new Zt(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Zt(0xffffff)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},_n={basic:{uniforms:je([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.fog]),vertexShader:gn.meshbasic_vert,fragmentShader:gn.meshbasic_frag},lambert:{uniforms:je([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new Zt(0)}}]),vertexShader:gn.meshlambert_vert,fragmentShader:gn.meshlambert_frag},phong:{uniforms:je([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:gn.meshphong_vert,fragmentShader:gn.meshphong_frag},standard:{uniforms:je([L.common,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.roughnessmap,L.metalnessmap,L.fog,L.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gn.meshphysical_vert,fragmentShader:gn.meshphysical_frag},toon:{uniforms:je([L.common,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.gradientmap,L.fog,L.lights,{emissive:{value:new Zt(0)}}]),vertexShader:gn.meshtoon_vert,fragmentShader:gn.meshtoon_frag},matcap:{uniforms:je([L.common,L.bumpmap,L.normalmap,L.displacementmap,L.fog,{matcap:{value:null}}]),vertexShader:gn.meshmatcap_vert,fragmentShader:gn.meshmatcap_frag},points:{uniforms:je([L.points,L.fog]),vertexShader:gn.points_vert,fragmentShader:gn.points_frag},dashed:{uniforms:je([L.common,L.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gn.linedashed_vert,fragmentShader:gn.linedashed_frag},depth:{uniforms:je([L.common,L.displacementmap]),vertexShader:gn.depth_vert,fragmentShader:gn.depth_frag},normal:{uniforms:je([L.common,L.bumpmap,L.normalmap,L.displacementmap,{opacity:{value:1}}]),vertexShader:gn.meshnormal_vert,fragmentShader:gn.meshnormal_frag},sprite:{uniforms:je([L.sprite,L.fog]),vertexShader:gn.sprite_vert,fragmentShader:gn.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gn.background_vert,fragmentShader:gn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:gn.backgroundCube_vert,fragmentShader:gn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gn.cube_vert,fragmentShader:gn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gn.equirect_vert,fragmentShader:gn.equirect_frag},distanceRGBA:{uniforms:je([L.common,L.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gn.distanceRGBA_vert,fragmentShader:gn.distanceRGBA_frag},shadow:{uniforms:je([L.lights,L.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:gn.shadow_vert,fragmentShader:gn.shadow_frag}};_n.physical={uniforms:je([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:gn.meshphysical_vert,fragmentShader:gn.meshphysical_frag};var vn={r:0,b:0,g:0},yn=new Se,bn=new Me;function xn(e,t,n,r,i,a,o){let s=new Zt(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new it(new st(1,1,1),new Pt({name:`BackgroundCubeMaterial`,uniforms:Et(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),yn.copy(n.backgroundRotation),yn.x*=-1,yn.y*=-1,yn.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(yn.y*=-1,yn.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bn.makeRotationFromEuler(yn)),u.material.toneMapped=pt.getTransfer(r.colorSpace)!==ht,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new it(new Jt(2,2),new Pt({name:`BackgroundMaterial`,uniforms:Et(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=pt.getTransfer(r.colorSpace)!==ht,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(vn,De(e)),r.buffers.color.setClear(vn.r,vn.g,vn.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Sn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Cn(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function wn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function Tn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Rt,s=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function En(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Ee(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Dn=4,On=[.125,.215,.35,.446,.526,.582],kn=20,An=new wt,jn=new Zt,Mn=null,Nn=0,Pn=0,Fn=!1,In=(1+Math.sqrt(5))/2,Ln=1/In,Rn=[new I(-In,Ln,0),new I(In,Ln,0),new I(-Ln,0,In),new I(Ln,0,In),new I(0,In,-Ln),new I(0,In,Ln),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],zn=new I,Bn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=zn}=i;Mn=this._renderer.getRenderTarget(),Nn=this._renderer.getActiveCubeFace(),Pn=this._renderer.getActiveMipmapLevel(),Fn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mn,Nn,Pn),this._renderer.xr.enabled=Fn,e.scissorTest=!1,Un(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mn=this._renderer.getRenderTarget(),Nn=this._renderer.getActiveCubeFace(),Pn=this._renderer.getActiveMipmapLevel(),Fn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:Be,format:Vt,colorSpace:ke,depthBuffer:!1},r=Hn(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hn(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vn(r)),this._blurMaterial=Wn(r,e,t)}return r}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,An)}_sceneToCubeUV(e,t,n,r,i){let a=new lt(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(jn),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new nt({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new it(new st,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(jn),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Un(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gn());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Un(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,An)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=Rn[(r-t-1)%Rn.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new it(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):kn;m>kn&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${kn}`);let h=[],g=0;for(let e=0;e<kn;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Un(t,3*v*(r>_-Dn?r-_+Dn:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,An)}};function Vn(e){let t=[],n=[],r=[],i=e,a=e-Dn+1+On.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Dn?s=On[o-e+Dn-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Kt;h.setAttribute(`position`,new It(f,3)),h.setAttribute(`uv`,new It(p,2)),h.setAttribute(`faceIndex`,new It(m,1)),t.push(h),i>Dn&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function Hn(e,t,n){let r=new we(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Un(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Wn(e,t,n){let r=new Float32Array(kn),i=new I(0,1,0);return new Pt({name:`SphericalGaussianBlur`,defines:{n:kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qn(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Gn(){return new Pt({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:qn(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Kn(){return new Pt({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function qn(){return`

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
	`}function Jn(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new Bn(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new Bn(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Yn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Je(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Xn(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(be(n)?vt:mt)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Zn(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function Qn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function $n(e,t,n){let r=new WeakMap,i=new tn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new bt(h,p,m,u);g.type=He,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Xe(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function er(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var tr=new At,nr=new ut(1,1),rr=new bt,ir=new St,ar=new zt,or=[],sr=[],cr=new Float32Array(16),lr=new Float32Array(9),ur=new Float32Array(4);function dr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=or[i];if(a===void 0&&(a=new Float32Array(i),or[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mr(e,t){let n=sr[t];n===void 0&&(n=new Int32Array(t),sr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fr(n,t))return;e.uniform2fv(this.addr,t),pr(n,t)}}function _r(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fr(n,t))return;e.uniform3fv(this.addr,t),pr(n,t)}}function vr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fr(n,t))return;e.uniform4fv(this.addr,t),pr(n,t)}}function yr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pr(n,t)}else{if(fr(n,r))return;ur.set(r),e.uniformMatrix2fv(this.addr,!1,ur),pr(n,r)}}function br(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pr(n,t)}else{if(fr(n,r))return;lr.set(r),e.uniformMatrix3fv(this.addr,!1,lr),pr(n,r)}}function xr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pr(n,t)}else{if(fr(n,r))return;cr.set(r),e.uniformMatrix4fv(this.addr,!1,cr),pr(n,r)}}function Sr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fr(n,t))return;e.uniform2iv(this.addr,t),pr(n,t)}}function wr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fr(n,t))return;e.uniform3iv(this.addr,t),pr(n,t)}}function Tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fr(n,t))return;e.uniform4iv(this.addr,t),pr(n,t)}}function Er(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Dr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fr(n,t))return;e.uniform2uiv(this.addr,t),pr(n,t)}}function Or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fr(n,t))return;e.uniform3uiv(this.addr,t),pr(n,t)}}function kr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fr(n,t))return;e.uniform4uiv(this.addr,t),pr(n,t)}}function Ar(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(nr.compareFunction=515,a=nr):a=tr,n.setTexture2D(t||a,i)}function jr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ir,i)}function Mr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ar,i)}function Nr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rr,i)}function Pr(e){switch(e){case 5126:return hr;case 35664:return gr;case 35665:return _r;case 35666:return vr;case 35674:return yr;case 35675:return br;case 35676:return xr;case 5124:case 35670:return Sr;case 35667:case 35671:return Cr;case 35668:case 35672:return wr;case 35669:case 35673:return Tr;case 5125:return Er;case 36294:return Dr;case 36295:return Or;case 36296:return kr;case 35678:case 36198:case 36298:case 36306:case 35682:return Ar;case 35679:case 36299:case 36307:return jr;case 35680:case 36300:case 36308:case 36293:return Mr;case 36289:case 36303:case 36311:case 36292:return Nr}}function Fr(e,t){e.uniform1fv(this.addr,t)}function Ir(e,t){let n=dr(t,this.size,2);e.uniform2fv(this.addr,n)}function Lr(e,t){let n=dr(t,this.size,3);e.uniform3fv(this.addr,n)}function Rr(e,t){let n=dr(t,this.size,4);e.uniform4fv(this.addr,n)}function zr(e,t){let n=dr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Br(e,t){let n=dr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Vr(e,t){let n=dr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Hr(e,t){e.uniform1iv(this.addr,t)}function Ur(e,t){e.uniform2iv(this.addr,t)}function Wr(e,t){e.uniform3iv(this.addr,t)}function Gr(e,t){e.uniform4iv(this.addr,t)}function Kr(e,t){e.uniform1uiv(this.addr,t)}function qr(e,t){e.uniform2uiv(this.addr,t)}function Jr(e,t){e.uniform3uiv(this.addr,t)}function Yr(e,t){e.uniform4uiv(this.addr,t)}function Xr(e,t,n){let r=this.cache,i=t.length,a=mr(n,i);fr(r,a)||(e.uniform1iv(this.addr,a),pr(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||tr,a[e])}function Zr(e,t,n){let r=this.cache,i=t.length,a=mr(n,i);fr(r,a)||(e.uniform1iv(this.addr,a),pr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ir,a[e])}function Qr(e,t,n){let r=this.cache,i=t.length,a=mr(n,i);fr(r,a)||(e.uniform1iv(this.addr,a),pr(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ar,a[e])}function $r(e,t,n){let r=this.cache,i=t.length,a=mr(n,i);fr(r,a)||(e.uniform1iv(this.addr,a),pr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rr,a[e])}function ei(e){switch(e){case 5126:return Fr;case 35664:return Ir;case 35665:return Lr;case 35666:return Rr;case 35674:return zr;case 35675:return Br;case 35676:return Vr;case 5124:case 35670:return Hr;case 35667:case 35671:return Ur;case 35668:case 35672:return Wr;case 35669:case 35673:return Gr;case 5125:return Kr;case 36294:return qr;case 36295:return Jr;case 36296:return Yr;case 35678:case 36198:case 36298:case 36306:case 35682:return Xr;case 35679:case 36299:case 36307:return Zr;case 35680:case 36300:case 36308:case 36293:return Qr;case 36289:case 36303:case 36311:case 36292:return $r}}var ti=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pr(t.type)}},ni=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ei(t.type)}},ri=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ii=/(\w+)(\])?(\[|\.)?/g;function ai(e,t){e.seq.push(t),e.map[t.id]=t}function oi(e,t,n){let r=e.name,i=r.length;for(ii.lastIndex=0;;){let a=ii.exec(r),o=ii.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ai(n,l===void 0?new ti(s,e,t):new ni(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ri(s),ai(n,e)),n=e}}}var si=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);oi(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ci(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var li=37297,ui=0;function di(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var fi=new Ht;function pi(e){pt._getMatrix(fi,pt.workingColorSpace,e);let t=`mat3( ${fi.elements.map(e=>e.toFixed(4))} )`;switch(pt.getTransfer(e)){case $e:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function mi(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+di(e.getShaderSource(t),r)}return i}function hi(e,t){let n=pi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function gi(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var _i=new I;function vi(){return pt.getLuminanceCoefficients(_i),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_i.x.toFixed(4)}, ${_i.y.toFixed(4)}, ${_i.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function yi(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Si).join(`
`)}function bi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function xi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Si(e){return e!==``}function Ci(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ti=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ei(e){return e.replace(Ti,Oi)}var Di=new Map;function Oi(e,t){let n=gn[t];if(n===void 0){let e=Di.get(t);if(e!==void 0)n=gn[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Ei(n)}var ki=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ai(e){return e.replace(ki,ji)}function ji(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Mi(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function Ni(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Pi(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function Fi(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function Ii(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function Li(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Ri(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ni(n),l=Pi(n),u=Fi(n),d=Ii(n),f=Li(n),p=yi(n),m=bi(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Si).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Si).join(`
`),_.length>0&&(_+=`
`)):(g=[Mi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Si).join(`
`),_=[Mi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:gn.tonemapping_pars_fragment,n.toneMapping===0?``:gi(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,gn.colorspace_pars_fragment,hi(`linearToOutputTexel`,n.outputColorSpace),vi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Si).join(`
`)),o=Ei(o),o=Ci(o,n),o=wi(o,n),s=Ei(s),s=Ci(s,n),s=wi(s,n),o=Ai(o),s=Ai(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=ci(i,i.VERTEX_SHADER,y),S=ci(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=mi(i,x,`vertex`),n=mi(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new si(i,h),T=xi(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,li)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ui++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var zi=0,Bi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vi(e),t.set(e,n)),n}},Vi=class{constructor(e){this.id=zi++,this.code=e,this.usedTimes=0}};function Hi(e,t,n,r,i,a,o){let s=new Ae,c=new Bi,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=_n[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=_.isInstancedMesh===!0,ne=_.isBatchedMesh===!0,re=!!a.map,ie=!!a.matcap,ae=!!x,oe=!!a.aoMap,se=!!a.lightMap,ce=!!a.bumpMap,M=!!a.normalMap,le=!!a.displacementMap,ue=!!a.emissiveMap,de=!!a.metalnessMap,fe=!!a.roughnessMap,pe=a.anisotropy>0,me=a.clearcoat>0,N=a.dispersion>0,he=a.iridescence>0,ge=a.sheen>0,_e=a.transmission>0,P=pe&&!!a.anisotropyMap,ve=me&&!!a.clearcoatMap,ye=me&&!!a.clearcoatNormalMap,F=me&&!!a.clearcoatRoughnessMap,be=he&&!!a.iridescenceMap,xe=he&&!!a.iridescenceThicknessMap,Se=ge&&!!a.sheenColorMap,I=ge&&!!a.sheenRoughnessMap,Ce=!!a.specularMap,we=!!a.specularColorMap,Te=!!a.specularIntensityMap,Ee=_e&&!!a.transmissionMap,De=_e&&!!a.thicknessMap,Oe=!!a.gradientMap,Ae=!!a.alphaMap,je=a.alphaTest>0,Me=!!a.alphaHash,Ne=!!a.extensions,Pe=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Fe={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ne,batchingColor:ne&&_._colorsTexture!==null,instancing:te,instancingColor:te&&_.instanceColor!==null,instancingMorph:te&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ke,alphaToCoverage:!!a.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapCubeUVHeight:S,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:M,displacementMap:f&&le,emissiveMap:ue,normalMapObjectSpace:M&&a.normalMapType===1,normalMapTangentSpace:M&&a.normalMapType===0,metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:P,clearcoat:me,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:F,dispersion:N,iridescence:he,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:ge,sheenColorMap:Se,sheenRoughnessMap:I,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:_e,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Me,combine:a.combine,mapUv:re&&h(a.map.channel),aoMapUv:oe&&h(a.aoMap.channel),lightMapUv:se&&h(a.lightMap.channel),bumpMapUv:ce&&h(a.bumpMap.channel),normalMapUv:M&&h(a.normalMap.channel),displacementMapUv:le&&h(a.displacementMap.channel),emissiveMapUv:ue&&h(a.emissiveMap.channel),metalnessMapUv:de&&h(a.metalnessMap.channel),roughnessMapUv:fe&&h(a.roughnessMap.channel),anisotropyMapUv:P&&h(a.anisotropyMap.channel),clearcoatMapUv:ve&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:ye&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:I&&h(a.sheenRoughnessMap.channel),specularMapUv:Ce&&h(a.specularMap.channel),specularColorMapUv:we&&h(a.specularColorMap.channel),specularIntensityMapUv:Te&&h(a.specularIntensityMap.channel),transmissionMapUv:Ee&&h(a.transmissionMap.channel),thicknessMapUv:De&&h(a.thicknessMap.channel),alphaMapUv:Ae&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(M||pe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(re||Ae),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:re&&a.map.isVideoTexture===!0&&pt.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&a.emissiveMap.isVideoTexture===!0&&pt.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ne&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&a.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=_n[t];n=Bt.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Ri(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function Ui(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Wi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Gi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ki(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Wi),r.length>1&&r.sort(t||Gi),i.length>1&&i.sort(t||Gi)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function qi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ki,e.set(t,[i])):n>=r.length?(i=new Ki,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ji(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new I,color:new Zt};break;case`SpotLight`:n={position:new I,direction:new I,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new Zt,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new Zt,groundColor:new Zt};break;case`RectAreaLight`:n={color:new Zt,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function Yi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Xi=0;function Zi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Qi(e){let t=new Ji,n=Yi(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new I);let i=new I,a=new Me,o=new Me;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Zi);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=L.LTC_FLOAT_1,r.rectAreaLTC2=L.LTC_FLOAT_2):(r.rectAreaLTC1=L.LTC_HALF_1,r.rectAreaLTC2=L.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Xi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function $i(e){let t=new Qi(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function ea(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new $i(e),t.set(n,[a])):r>=i.length?(a=new $i(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ta=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,na=`uniform sampler2D shadow_pass;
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
}`;function ra(e,t,n){let r=new Dt,i=new Xe,a=new Xe,o=new tn,s=new at({depthPacking:yt}),c=new Ke,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:ta,fragmentShader:na}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Kt;m.setAttribute(`position`,new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new it(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:Xt,magFilter:Xt};d.map!==null&&d.map.dispose(),d.map=new we(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new we(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var ia={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function aa(e,t){function n(){let t=!1,n=new tn,r=null,i=new tn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ia[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new Zt(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ee=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ee=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new tn().fromArray(ae),ce=new tn().fromArray(oe);function M(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=M(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=M(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=M(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=M(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),P(!1),ve(1),ue(e.CULL_FACE),ge(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return m!==t&&(e.useProgram(t),m=t,!0)}let N={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};N[103]=e.MIN,N[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(de(e.BLEND),h=!1);else if(h===!1&&(ue(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(N[n],N[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function _e(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),P(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),F(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function P(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function ve(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function ye(t){t!==O&&(ee&&e.lineWidth(t),O=t)}function F(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(e.polygonOffset(n,r),k=n,A=r)):de(e.POLYGON_OFFSET_FILL)}function be(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+j-1),re!==t&&(e.activeTexture(t),re=t)}function Se(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+j-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function I(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ne(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function Pe(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ie(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},re=null,ie={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new Zt(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:ge,setMaterial:_e,setFlipSided:P,setCullFace:ve,setLineWidth:ye,setPolygonOffset:F,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:I,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:Me,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Ne,viewport:Pe,reset:Le}}function oa(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):Ve(`canvas`)}function h(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?$e:pt.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),w(t),t.isVideoTexture&&u.delete(t)}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),E(t)}function w(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function E(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let D=0;function O(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function k(t,i){let a=r.get(t);if(t.isVideoTexture&&me(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let A={[rt]:e.REPEAT,[kt]:e.CLAMP_TO_EDGE,[gt]:e.MIRRORED_REPEAT},j={[Xt]:e.NEAREST,[Gt]:e.NEAREST_MIPMAP_NEAREST,[Ft]:e.NEAREST_MIPMAP_LINEAR,[an]:e.LINEAR,[et]:e.LINEAR_MIPMAP_NEAREST,[xe]:e.LINEAR_MIPMAP_LINEAR},ee={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function te(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,A[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,A[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,A[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,j[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,j[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ee[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ne(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=O(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function re(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ie(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=re(n.start,r.width,4),c=re(t.start,r.width,4);n.start<=i+1&&a===c&&re(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ne(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=pt.getPrimaries(pt.workingColorSpace),r=o.colorSpace===``?null:pt.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=N(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);te(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===rn,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&ie(o,p,m,v)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=Ge(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=Ge(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=he(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=he(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function oe(t,o,s){if(o.image.length!==6)return;let c=ne(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=pt.getPrimaries(pt.workingColorSpace),r=o.colorSpace===``?null:pt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=N(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v);te(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=he(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=fe(n);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=fe(n);r&&pe(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function M(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),k(i.depthTexture,0);let o=a.__webglTexture,c=fe(i);if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?M(i.__webglFramebuffer[0],t):M(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[],de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function N(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(pt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=D;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),D+=1,e},this.resetTextureUnits=function(){D=0},this.setTexture2D=k,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),te(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),te(c,a),se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),g(a)&&_(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),te(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&le(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ue.length=0,de.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(ue.push(l),de.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,de)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe}function sa(e,t){function n(n,r=``){let i,a=pt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ca=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,la=`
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

}`,ua=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ze(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:ca,fragmentShader:la,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},da=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ua,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Xe,C=null,w=new lt;w.viewport=new tn;let T=new lt;T.viewport=new tn;let E=[w,T],D=new Wt,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ue,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ue,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ue,b[e]=t),t.getHandSpace()};function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?rn:Qt,a=_.stencil?xt:$t);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new we(d.textureWidth,d.textureHeight,{format:Vt,type:Nt,depthTexture:new ut(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new we(f.framebufferWidth,f.framebufferHeight,{format:Vt,type:Nt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let te=new I,ne=new I;function re(e,t,n){te.setFromMatrixPosition(t.matrixWorld),ne.setFromMatrixPosition(n.matrixWorld);let r=te.distanceTo(ne),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&3,T.layers.mask=D.layers.mask&5;let i=e.parent,a=D.cameras;ie(D,i);for(let e=0;e<a.length;e++)ie(a[e],i);a.length===2?re(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),ae(e,D,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=jt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let oe=null;function se(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new lt,o.layers.enable(n),o.viewport=new tn,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ze,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ce=new mn;ce.setAnimationLoop(se),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},fa=new Se,pa=new Me;function ma(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,De(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,fa.copy(o),fa.x*=-1,fa.y*=-1,fa.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(fa.y*=-1,fa.z*=-1),e.envMapRotation.value.setFromMatrix4(pa.makeRotationFromEuler(fa)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ha(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var ga=class{constructor(e={}){let{canvas:t=ze(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=ye;let x=0,S=0,C=null,w=-1,T=null,E=new tn,D=new tn,O=null,k=new Zt(0),A=0,j=t.width,ee=t.height,te=1,ne=null,re=null,ie=new tn(0,0,j,ee),ae=new tn(0,0,j,ee),oe=!1,se=new Dt,ce=!1,M=!1,le=new Me,ue=new I,de=new tn,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function me(){return C===null?te:1}let N=n;function he(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Ye,!1),t.addEventListener(`webglcontextrestored`,Xe,!1),t.addEventListener(`webglcontextcreationerror`,Ze,!1),N===null){let t=`webgl2`;if(N=he(t,e),N===null)throw he(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let ge,_e,P,ve,F,be,Se,Ce,Te,Ee,De,Oe,Ae,je,Ne,Pe,Fe,Ie,Re,Ve,He,Ue,We,Ge;function Ke(){ge=new Yn(N),ge.init(),Ue=new sa(N,ge),_e=new wn(N,ge,e,Ue),P=new aa(N,ge),_e.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),ve=new Qn(N),F=new Ui,be=new oa(N,ge,P,F,_e,Ue,ve),Se=new En(y),Ce=new Jn(y),Te=new hn(N),We=new Sn(N,Te),Ee=new Xn(N,Te,ve,We),De=new er(N,Ee,Te,ve),Re=new $n(N,_e,be),Pe=new Tn(F),Oe=new Hi(y,Se,Ce,ge,_e,We,Pe),Ae=new ma(y,F),je=new qi,Ne=new ea(ge),Ie=new xn(y,Se,Ce,P,De,f,s),Fe=new ra(y,De,_e),Ge=new ha(N,ve,_e,P),Ve=new Cn(N,ge,ve),He=new Zn(N,ge,ve),ve.programs=Oe.programs,y.capabilities=_e,y.extensions=ge,y.properties=F,y.renderLists=je,y.shadowMap=Fe,y.state=P,y.info=ve}Ke();let qe=new da(y,N);this.xr=qe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=ge.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ge.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(e){e!==void 0&&(te=e,this.setSize(j,ee,!1))},this.getSize=function(e){return e.set(j,ee)},this.setSize=function(e,n,r=!0){qe.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(j=e,ee=n,t.width=Math.floor(e*te),t.height=Math.floor(n*te),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(j*te,ee*te).floor()},this.setDrawingBufferSize=function(e,n,r){j=e,ee=n,te=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(ie)},this.setViewport=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),P.viewport(E.copy(ie).multiplyScalar(te).round())},this.getScissor=function(e){return e.copy(ae)},this.setScissor=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),P.scissor(D.copy(ae).multiplyScalar(te).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(e){P.setScissorTest(oe=e)},this.setOpaqueSort=function(e){ne=e},this.setTransparentSort=function(e){re=e},this.getClearColor=function(e){return e.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Ie.getClearColor(),r=Ie.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,N.clearBufferuiv(N.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,N.clearBufferiv(N.COLOR,0,m))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),Ie.dispose(),je.dispose(),Ne.dispose(),F.dispose(),Se.dispose(),Ce.dispose(),De.dispose(),We.dispose(),Ge.dispose(),Oe.dispose(),qe.dispose(),qe.removeEventListener(`sessionstart`,at),qe.removeEventListener(`sessionend`,ot),st.stop()};function Ye(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function Xe(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=ve.autoReset,t=Fe.enabled,n=Fe.autoUpdate,r=Fe.needsUpdate,i=Fe.type;Ke(),ve.autoReset=e,Fe.enabled=t,Fe.autoUpdate=n,Fe.needsUpdate=r,Fe.type=i}function Ze(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function $e(e){let t=e.target;t.removeEventListener(`dispose`,$e),et(t)}function et(e){tt(e),F.remove(e)}function tt(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Oe.releaseProgram(e)}),e.isShaderMaterial&&Oe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=fe);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=_t(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ee.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;We.setup(i,r,s,n,c);let h,g=Ve;if(c!==null&&(h=Te.get(c),g=He,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*me()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*me()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)Je(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(ge.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function nt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,mt(e,t,n),e.side=0,e.needsUpdate=!0,mt(e,t,n),e.side=2):mt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),g=Ne.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];nt(a,n,e),r.add(a)}else nt(t,n,e),r.add(t)}}),g=v.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){F.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ge.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let rt=null;function it(e){rt&&rt(e)}function at(){st.stop()}function ot(){st.start()}let st=new mn;st.setAnimationLoop(it),typeof self<`u`&&st.setContext(self),this.setAnimationLoop=function(e){rt=e,qe.setAnimationLoop(e),e===null?st.stop():st.start()},qe.addEventListener(`sessionstart`,at),qe.addEventListener(`sessionend`,ot),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(t),t=qe.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=Ne.get(e,v.length),g.init(t),v.push(g),le.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),se.setFromProjectionMatrix(le,Qe,t.reversedDepth),M=this.localClippingEnabled,ce=Pe.init(this.clippingPlanes,M),h=je.get(e,_.length),h.init(),_.push(h),qe.enabled===!0&&qe.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&ct(e,t,-1/0,y.sortObjects)}ct(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(ne,re),pe=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,pe&&Ie.addToRenderList(h,e),this.info.render.frame++,ce===!0&&Pe.beginShadows();let n=g.state.shadowsArray;Fe.render(n,e,t),ce===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)ut(r,i,e,n[t]);pe&&Ie.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];lt(h,e,r,r.viewport)}}else i.length>0&&ut(r,i,e,t),pe&&Ie.render(e),lt(h,e,t);C!==null&&S===0&&(be.updateMultisampleRenderTarget(C),be.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),We.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],ce===!0&&Pe.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null};function ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||se.intersectsSprite(e)){r&&de.setFromMatrixPosition(e.matrixWorld).applyMatrix4(le);let t=De.update(e),i=e.material;i.visible&&h.push(e,t,i,n,de.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||se.intersectsObject(e))){let t=De.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),de.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),de.copy(e.boundingSphere.center)),de.applyMatrix4(e.matrixWorld).applyMatrix4(le)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,de.z,o)}}else i.visible&&h.push(e,t,i,n,de.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ct(i[e],t,n,r)}function lt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),ce===!0&&Pe.setGlobalState(y.clippingPlanes,n),r&&P.viewport(E.copy(r)),i.length>0&&dt(i,t,n),a.length>0&&dt(a,t,n),o.length>0&&dt(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function ut(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new we(1,1,{generateMipmaps:!0,type:ge.has(`EXT_color_buffer_half_float`)||ge.has(`EXT_color_buffer_float`)?Be:Nt,minFilter:xe,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z*y.transmissionResolutionScale,o.w*y.transmissionResolutionScale);let s=y.getRenderTarget(),c=y.getActiveCubeFace(),l=y.getActiveMipmapLevel();y.setRenderTarget(a),y.getClearColor(k),A=y.getClearAlpha(),A<1&&y.setClearColor(0xffffff,.5),y.clear(),pe&&Ie.render(n);let u=y.toneMapping;y.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),ce===!0&&Pe.setGlobalState(y.clippingPlanes,r),dt(e,n,r),be.updateMultisampleRenderTarget(a),be.updateRenderTargetMipmap(a),ge.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,ft(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(be.updateMultisampleRenderTarget(a),be.updateRenderTargetMipmap(a))}y.setRenderTarget(s,c,l),y.setClearColor(k,A),d!==void 0&&(r.viewport=d),y.toneMapping=u}function dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ft(o,t,n,s,l,c)}}function ft(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function mt(e,t,n){t.isScene!==!0&&(t=fe);let r=F.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=Oe.getParameters(e,i.state,a,t,n),c=Oe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?Ce:Se).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,$e),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return gt(e,s),u}else s.uniforms=Oe.getUniforms(e),e.onBeforeCompile(s,y),u=Oe.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Pe.uniform),gt(e,s),r.needsLights=yt(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function ht(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=si.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function gt(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function _t(e,t,n,r,i){t.isScene!==!0&&(t=fe),be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ke,c=(r.isMeshStandardMaterial?Ce:Se).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=F.get(r),b=g.state.lights;if(ce===!0&&(M===!0||e!==T)){let t=e===T&&r.id===w;Pe.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Pe.numPlanes||v.numIntersection!==Pe.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=mt(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(P.useProgram(S.program)&&(E=!0,D=!0,O=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(N,`projectionMatrix`,e.projectionMatrix),k.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(N,ue.setFromMatrixPosition(e.matrixWorld)),_e.logarithmicDepthBuffer&&k.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,D=!0,O=!0)}if(i.isSkinnedMesh){k.setOptional(N,i,`bindMatrix`),k.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(N,`boneTexture`,e.boneTexture,be))}i.isBatchedMesh&&(k.setOptional(N,i,`batchingTexture`),k.setValue(N,`batchingTexture`,i._matricesTexture,be),k.setOptional(N,i,`batchingIdTexture`),k.setValue(N,`batchingIdTexture`,i._indirectTexture,be),k.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(N,`batchingColorTexture`,i._colorsTexture,be));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Re.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(N,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(N,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&vt(A,O),a&&r.fog===!0&&Ae.refreshFogUniforms(A,a),Ae.refreshMaterialUniforms(A,r,te,ee,g.state.transmissionRenderTarget[e.id]),si.upload(N,ht(v),A,be)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(si.upload(N,ht(v),A,be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(N,`center`,i.center),k.setValue(N,`modelViewMatrix`,i.modelViewMatrix),k.setValue(N,`normalMatrix`,i.normalMatrix),k.setValue(N,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ge.update(n,S),Ge.bind(n,S)}}return S}function vt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function yt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let bt=N.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=F.get(e);if(s.__useDefaultFramebuffer!==void 0)P.bindFramebuffer(N.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)be.setupRenderTarget(e);else if(s.__hasExternalTextures)be.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);be.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&be.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(ie).multiplyScalar(te).floor(),D.copy(ae).multiplyScalar(te).floor(),O=oe;if(n!==0&&(i=bt),P.bindFramebuffer(N.FRAMEBUFFER,i)&&r&&P.drawBuffers(e,i),P.viewport(E),P.scissor(D),P.setScissorTest(O),a){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!_e.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!_e.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),N.readPixels(t,n,r,i,Ue.convert(c),Ue.convert(l),a))}finally{let e=C===null?null:F.get(C).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!_e.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!_e.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),N.readPixels(t,n,r,i,Ue.convert(l),Ue.convert(u),0);let f=C===null?null:F.get(C).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,f);let p=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Le(N,p,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.deleteBuffer(d),N.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;be.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()};let xt=N.createFramebuffer(),St=N.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(Je(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ue.convert(t.format),_=Ue.convert(t.type),v;t.isData3DTexture?(be.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(be.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(be.setTexture2D(t,0),v=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(N.UNPACK_ROW_LENGTH),b=N.getParameter(N.UNPACK_IMAGE_HEIGHT),x=N.getParameter(N.UNPACK_SKIP_PIXELS),S=N.getParameter(N.UNPACK_SKIP_ROWS),C=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,l),N.pixelStorei(N.UNPACK_SKIP_ROWS,u),N.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,o,s,f,p,o,s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,xt),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,St);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,o,s,f,p,o,s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(N.UNPACK_ROW_LENGTH,y),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(N.UNPACK_SKIP_PIXELS,x),N.pixelStorei(N.UNPACK_SKIP_ROWS,S),N.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?be.setTextureCube(e,0):e.isData3DTexture?be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?be.setTexture2DArray(e,0):be.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,P.reset(),We.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}},_a=[{id:`model`,label:`Model`},{id:`design`,label:`Design`},{id:`analyze`,label:`Analyze`},{id:`output`,label:`Output`}],va=new Map,ya=new Set;function ba(e){if(!e?.id||!e.label)throw Error(`A panel needs an id and a label.`);if(e.group&&!_a.some(t=>t.id===e.group))throw Error(`Unknown panel group ${e.group}.`);va.set(e.id,{group:`design`,order:100,title:e.label,...e});for(let e of ya)e()}function xa(){let e=e=>_a.findIndex(t=>t.id===e);return[...va.values()].sort((t,n)=>e(t.group)-e(n.group)||t.order-n.order)}function Sa(e){return va.get(e)}function Ca(e){ya.add(e)}for(let e of[{id:`part`,label:`Part`,title:`Part`,group:`model`,order:10,icon:`cube`,hint:`Source geometry and units`},{id:`geometry`,view:`geometry`,label:`Lattice`,title:`Lattice`,group:`design`,order:10,icon:`lattice`,hint:`Type, size and cell geometry`},{id:`placement`,view:`placement`,label:`Placement`,title:`Placement`,group:`design`,order:20,icon:`placement`,hint:`Layout, spacing, rotation and phase`},{id:`variation`,view:`variation`,label:`Fields`,title:`Fields and grading`,group:`design`,order:30,icon:`variation`,hint:`Vary thickness, spacing or level across the part`},{id:`regions`,view:`regions`,label:`Regions`,title:`Shell and regions`,group:`design`,order:40,icon:`regions`,hint:`Outer shell, fill, preserve and exclude`},{id:`analysis`,view:`analysis`,label:`Analysis`,title:`Analysis`,group:`analyze`,order:10,icon:`analysis`,hint:`Density targets, field probe and slices`},{id:`tools`,view:`tools`,label:`Tools`,title:`Tools`,group:`output`,order:10,icon:`tools`,hint:`Quad skins, volume warp, presets and sweeps`}])ba(e);var wa=e=>document.getElementById(e),Ta={lattice:`<path d="M4 4h16v16H4z"/><path d="M4 4l16 16M20 4 4 20M12 4v16M4 12h16" opacity=".55"/>`,cube:`<path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>`,open:`<path d="M3.5 7.5V18a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5V9a1.5 1.5 0 0 0-1.5-1.5h-7L10 5H5A1.5 1.5 0 0 0 3.5 6.5z"/><path d="M12 16.5v-6M9.5 13 12 10.5 14.5 13"/>`,save:`<path d="M5 3.5h11l3.5 3.5v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5z"/><path d="M7.5 3.5v5h8v-5M7.5 20.5v-6.5h9v6.5"/>`,undo:`<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>`,redo:`<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>`,help:`<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2.2-2.4 3.7M12 17.2v.1"/>`,"panel-left":`<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/>`,"panel-right":`<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M14.5 4.5v15"/>`,play:`<path d="M7 4.8v14.4L19 12z"/>`,fit:`<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`,wire:`<path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l16 9.2M20 7.4 4 16.6M12 2.8v18.4"/>`,download:`<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4.5 19.5h15"/>`,info:`<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.1"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,geometry:`<path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>`,placement:`<path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>`,variation:`<path d="M3 18c3-0 4-12 9-12s6 12 9 12"/><path d="M3 21h18"/>`,regions:`<rect x="3.5" y="3.5" width="11" height="11" rx="1.5"/><rect x="9.5" y="9.5" width="11" height="11" rx="1.5" stroke-dasharray="2.4 2"/>`,analysis:`<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>`,tools:`<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 1-2-2z"/>`};function Ea(e){let t=Ta[e];return t?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`:``}for(let e of document.querySelectorAll(`[data-icon]`))e.innerHTML=Ea(e.dataset.icon);if(/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent))for(let e of document.querySelectorAll(`kbd`))e.textContent.startsWith(`Ctrl`)&&(e.textContent=e.textContent.replace(`Ctrl`,`⌘`));var Da=wa(`settings-view`),Oa=wa(`panel-rail`),ka=wa(`sidebar`),Aa=ka?.dataset.panel||`geometry`;function ja(){Oa.replaceChildren();let e=null;for(let t of xa()){e!==null&&t.group!==e&&Oa.append(Object.assign(document.createElement(`span`),{className:`rail-gap`})),e=t.group;let n=document.createElement(`button`);n.type=`button`,n.className=`rail-button`,n.dataset.panelTab=t.id,t.view&&(n.dataset.viewTab=t.view),n.innerHTML=`${Ta[t.icon]?Ea(t.icon):`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${t.icon??``}</svg>`}<span>${t.label}</span>`,n.addEventListener(`click`,()=>Ma(t.id)),Oa.append(n)}Na()}function Ma(e){let t=Sa(e),n=Oa.querySelector(`[data-panel-tab="${e}"]`);t&&!n?.disabled&&(Aa=e,wa(`app`).classList.contains(`hide-sidebar`)&&Wa(`sidebar`,!0),t.view&&Da.value!==t.view&&(Da.value=t.view,Da.dispatchEvent(new Event(`change`))),Na(),wa(`sidebar-scroll`).scrollTop=0)}function Na(){let e=Sa(Aa);(!e||e.view&&e.view!==Da.value)&&(e=xa().find(e=>e.view===Da.value)??Sa(`geometry`),Aa=e.id),ka.dataset.panel=Aa;for(let e of Oa.querySelectorAll(`.rail-button`)){let t=Sa(e.dataset.panelTab),n=t.view&&[...Da.options].find(e=>e.value===t.view),r=t.id===Aa;e.disabled=!!n?.disabled||(t.available?!t.available():!1),e.title=e.disabled?`${t.title} does not apply to this lattice type`:`${t.title}${t.hint?` · `+t.hint:``}`,e.classList.toggle(`active`,r),e.setAttribute(`aria-current`,r?`page`:`false`)}for(let e of document.querySelectorAll(`[data-panel-pane]`))e.classList.toggle(`is-off`,e.dataset.panelPane!==Aa);for(let t of[`lattice-core`,`settings-card`])wa(t).classList.toggle(`is-off`,!e.view);wa(`panel-title`).textContent=e.title,wa(`panel-hint`).textContent=e.hint??``;let t=[...wa(`settings-panel`).querySelectorAll(`:scope > [data-lattice-view]`)].some(e=>!e.hidden);wa(`empty-tab`).hidden=t||!e.view}Da&&Oa&&(Oa.addEventListener(`keydown`,e=>{if(![`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key))return;let t=[...Oa.querySelectorAll(`.rail-button`)].filter(e=>!e.disabled),n=t.indexOf(document.activeElement);if(n<0)return;e.preventDefault();let r=e.key===`Home`?0:e.key===`End`?t.length-1:(n+(e.key===`ArrowDown`?1:-1)+t.length)%t.length;t[r].focus(),t[r].click()}),Da.addEventListener(`settings-view-sync`,Na),Ca(ja),ja());var Pa=wa(`model-dimensions`),Fa=()=>{wa(`doc-dims`).textContent=Pa.textContent};new MutationObserver(Fa).observe(Pa,{childList:!0,characterData:!0,subtree:!0}),Fa();for(let e of document.querySelectorAll(`.sidebar .field > small`)){let t=e.parentElement.querySelector(`:scope > span:first-child`);if(!t)continue;let n=document.createElement(`span`);n.className=`tip`,n.textContent=`i`,n.title=e.textContent.trim(),n.setAttribute(`aria-hidden`,`true`),t.append(n),e.classList.add(`sr-only`)}var Ia=wa(`file-input`),La=()=>wa(`dropzone`).getAttribute(`aria-disabled`)===`true`||Ia.disabled||!wa(`legacy-controls`)||wa(`legacy-controls`).hidden;function Ra(e){if(!e||La())return;let t=new DataTransfer;t.items.add(e),Ia.files=t.files,Ia.dispatchEvent(new Event(`change`,{bubbles:!0}))}wa(`open-button`)?.addEventListener(`click`,()=>{La()||Ia.click()});var za=document.querySelector(`.stage`),Ba=wa(`drop-overlay`),Va=0,Ha=e=>[...e.dataTransfer?.types??[]].includes(`Files`);za?.addEventListener(`dragenter`,e=>{Ha(e)&&!La()&&(Va++,Ba.hidden=!1)}),za?.addEventListener(`dragleave`,()=>{--Va<=0&&(Va=0,Ba.hidden=!0)}),za?.addEventListener(`drop`,e=>{Va=0,Ba.hidden=!0,Ha(e)&&(e.preventDefault(),Ra(e.dataTransfer.files[0]))});var Ua=wa(`app`);function Wa(e,t){Ua.classList.toggle(`hide-${e}`,!t),wa(`toggle-${e}`).setAttribute(`aria-pressed`,String(t));try{localStorage.setItem(`simplicit.ui.${e}`,t?`shown`:`hidden`)}catch{}}for(let e of[`sidebar`,`inspector`]){let t=null;try{t=localStorage.getItem(`simplicit.ui.${e}`)}catch{}t===`hidden`&&Wa(e,!1),wa(`toggle-${e}`).addEventListener(`click`,()=>Wa(e,Ua.classList.contains(`hide-${e}`)))}var Ga=e=>{let t=wa(e);t&&!t.disabled&&!t.closest(`[hidden]`)&&t.click()},Ka=e=>e instanceof HTMLElement&&(e.isContentEditable||e.matches(`input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]), textarea, select`));document.addEventListener(`keydown`,e=>{if(e.defaultPrevented||document.querySelector(`dialog[open]`))return;let t=e.ctrlKey||e.metaKey,n=e.key.toLowerCase(),r=wa(`legacy-controls`)?.hidden;t&&n===`enter`?(e.preventDefault(),Ga(r?`fidget-generate`:`generate`)):t&&!e.altKey&&[`o`,`s`,`e`].includes(n)?(e.preventDefault(),n===`o`?wa(`open-button`).click():Ga(n===`s`?`save-project`:r?`fidget-export`:`export`)):Ka(e.target)||(t&&(n===`z`||n===`y`)?(e.preventDefault(),Ga(n===`y`||e.shiftKey?`redo-settings`:`undo-settings`)):t||e.altKey||(n===`f`?Ga(`fit-view`):n===`w`?Ga(`wireframe`):[`1`,`2`,`3`].includes(n)?document.querySelectorAll(`.view-modes [data-view]`)[n-1]?.click():n===`[`?wa(`toggle-sidebar`).click():n===`]`?wa(`toggle-inspector`).click():e.key===`?`&&wa(`help-button`).click()))});var qa=wa(`legacy-controls`),Ja=()=>wa(`app`).classList.toggle(`fidget-mode`,qa.hidden);new MutationObserver(Ja).observe(qa,{attributes:!0,attributeFilter:[`hidden`]}),Ja();var Ya=class extends tt{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new Te(this.manager);a.setPath(this.path),a.setResponseType(`arraybuffer`),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(n){try{t(i.parse(n))}catch(t){r?r(t):console.error(t),i.manager.itemError(e)}},n,r)}parse(e){function t(e){let t=new DataView(e);if(84+t.getUint32(80,!0)*50===t.byteLength)return!0;let r=[115,111,108,105,100];for(let e=0;e<5;e++)if(n(r,t,e))return!1;return!0}function n(e,t,n){for(let r=0,i=e.length;r<i;r++)if(e[r]!==t.getUint8(n+r))return!1;return!0}function r(e){let t=new DataView(e),n=t.getUint32(80,!0),r,i,a,o=!1,s,c,l,u,d;for(let e=0;e<70;e++)t.getUint32(e,!1)==0x434f4c4f&&t.getUint8(e+4)==82&&t.getUint8(e+5)==61&&(o=!0,s=new Float32Array(n*3*3),c=t.getUint8(e+6)/255,l=t.getUint8(e+7)/255,u=t.getUint8(e+8)/255,d=t.getUint8(e+9)/255);let f=new Kt,p=new Float32Array(n*3*3),m=new Float32Array(n*3*3),h=new Zt;for(let e=0;e<n;e++){let n=84+e*50,d=t.getFloat32(n,!0),f=t.getFloat32(n+4,!0),g=t.getFloat32(n+8,!0);if(o){let e=t.getUint16(n+48,!0);e&32768?(r=c,i=l,a=u):(r=(e&31)/31,i=(e>>5&31)/31,a=(e>>10&31)/31)}for(let c=1;c<=3;c++){let l=n+c*12,u=e*3*3+(c-1)*3;p[u]=t.getFloat32(l,!0),p[u+1]=t.getFloat32(l+4,!0),p[u+2]=t.getFloat32(l+8,!0),m[u]=d,m[u+1]=f,m[u+2]=g,o&&(h.setRGB(r,i,a,ye),s[u]=h.r,s[u+1]=h.g,s[u+2]=h.b)}}return f.setAttribute(`position`,new It(p,3)),f.setAttribute(`normal`,new It(m,3)),o&&(f.setAttribute(`color`,new It(s,3)),f.hasColors=!0,f.alpha=d),f}function i(e){let t=new Kt,n=/solid([\s\S]*?)endsolid/g,r=/facet([\s\S]*?)endfacet/g,i=/solid\s(.+)/,a=0,o=`[\\s]+([+-]?(?:\\d*)(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)`,s=RegExp(`vertex`+o+o+o,`g`),c=RegExp(`normal`+o+o+o,`g`),l=[],u=[],d=[],f=new I,p,m=0,h=0,g=0;for(;(p=n.exec(e))!==null;){h=g;let e=p[0],n=(p=i.exec(e))===null?``:p[1];for(d.push(n);(p=r.exec(e))!==null;){let e=0,t=0,n=p[0];for(;(p=c.exec(n))!==null;)f.x=parseFloat(p[1]),f.y=parseFloat(p[2]),f.z=parseFloat(p[3]),t++;for(;(p=s.exec(n))!==null;)l.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3])),u.push(f.x,f.y,f.z),e++,g++;t!==1&&console.error(`THREE.STLLoader: Something isn't right with the normal of face number `+a),e!==3&&console.error(`THREE.STLLoader: Something isn't right with the vertices of face number `+a),a++}let o=h,_=g-h;t.userData.groupNames=d,t.addGroup(o,_,m),m++}return t.setAttribute(`position`,new Ce(l,3)),t.setAttribute(`normal`,new Ce(u,3)),t}function a(e){return typeof e==`string`?e:new TextDecoder().decode(e)}function o(e){if(typeof e==`string`){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer||t}return e}let s=o(e);return t(s)?r(s):i(a(e))}},Xa={fill:7719679,preserve:0x9fea7a,exclude:0xff937b,reinforce:0xffd175,thickness:0xd2a9ff};function Za({shape:e,positions:t,size:n}){let r;e===`mesh`?r=new Kt().setAttribute(`position`,new It(Float32Array.from(t),3)):e===`sphere`?r=new Lt(n[0]/2,16,12):e===`cylinder`?(r=new Mt(n[0]/2,n[0]/2,n[1],24),r.rotateX(Math.PI/2)):r=new st(...n);let i=e===`sphere`?new Ot(r):new Ye(r,1);r.dispose();let a=new qe(i,new Ie({depthTest:!1}));return a.renderOrder=2,a}function Qa(e,t,n,r){let i=new Map;for(let t of e.children){let e=t.userData.outline;i.has(e)||i.set(e,[]),i.get(e).push(t)}let a=o(t);n&&t.forEach((t,o)=>{let{shape:s,center:c,size:l,mode:u}=t;if(s!==`mesh`&&(!c.every(Number.isFinite)||!l.every(e=>Number.isFinite(e)&&e>0)))return;let d=JSON.stringify([s,s===`mesh`?a[o].positions:l]),f=i.get(d)?.pop();f||(f=Za(t),f.userData.outline=d,e.add(f)),f.material.color.setHex(Xa[u]??0xffffff),f.material.clippingPlanes=r?[r]:[],s!==`mesh`&&f.position.fromArray(c.map((e,t)=>e+(n.min[t]+n.max[t])/2))});for(let t of i.values())for(let n of t)e.remove(n),n.geometry.dispose(),n.material.dispose()}var $a={type:`change`},eo={type:`start`},to={type:`end`},no=new Fe,ro=new Rt,io=Math.cos(70*Pe.DEG2RAD),ao=new I,oo=2*Math.PI,so={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},co=1e-6,lo=class extends _t{constructor(e,t=null){super(e,t),this.state=so.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:Oe.ROTATE,MIDDLE:Oe.DOLLY,RIGHT:Oe.PAN},this.touches={ONE:dt.ROTATE,TWO:dt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new ft,this._lastTargetPosition=new I,this._quat=new ft().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qt,this._sphericalDelta=new qt,this._scale=1,this._panOffset=new I,this._rotateStart=new Xe,this._rotateEnd=new Xe,this._rotateDelta=new Xe,this._panStart=new Xe,this._panEnd=new Xe,this._panDelta=new Xe,this._dollyStart=new Xe,this._dollyEnd=new Xe,this._dollyDelta=new Xe,this._dollyDirection=new I,this._mouse=new Xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fo.bind(this),this._onPointerDown=uo.bind(this),this._onPointerUp=po.bind(this),this._onContextMenu=bo.bind(this),this._onMouseWheel=go.bind(this),this._onKeyDown=_o.bind(this),this._onTouchStart=vo.bind(this),this._onTouchMove=yo.bind(this),this._onMouseDown=mo.bind(this),this._onMouseMove=ho.bind(this),this._interceptControlDown=xo.bind(this),this._interceptControlUp=So.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($a),this.update(),this.state=so.NONE}update(e=null){let t=this.object.position;ao.copy(t).sub(this.target),ao.applyQuaternion(this._quat),this._spherical.setFromVector3(ao),this.autoRotate&&this.state===so.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=oo:n>Math.PI&&(n-=oo),r<-Math.PI?r+=oo:r>Math.PI&&(r-=oo),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(ao.setFromSpherical(this._spherical),ao.applyQuaternion(this._quatInverse),t.copy(this.target).add(ao),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=ao.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new I(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new I(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=ao.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(no.origin.copy(this.object.position),no.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(no.direction))<io?this.object.lookAt(this.target):(ro.setFromNormalAndCoplanarPoint(this.object.up,this.target),no.intersectPlane(ro,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>co||8*(1-this._lastQuaternion.dot(this.object.quaternion))>co||this._lastTargetPosition.distanceToSquared(this.target)>co?(this.dispatchEvent($a),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?oo/60/60*this.autoRotateSpeed:oo/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ao.setFromMatrixColumn(t,0),ao.multiplyScalar(-e),this._panOffset.add(ao)}_panUp(e,t){this.screenSpacePanning===!0?ao.setFromMatrixColumn(t,1):(ao.setFromMatrixColumn(t,0),ao.crossVectors(this.object.up,ao)),ao.multiplyScalar(e),this._panOffset.add(ao)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;ao.copy(r).sub(this.target);let i=ao.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(oo*this._rotateDelta.x/t.clientHeight),this._rotateUp(oo*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(oo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-oo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(oo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-oo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(oo*this._rotateDelta.x/t.clientHeight),this._rotateUp(oo*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Xe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function uo(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener(`pointermove`,this._onPointerMove),this.domElement.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e)))}function fo(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function po(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(to),this.state=so.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function mo(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=so.DOLLY;break;case Oe.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=so.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=so.ROTATE}break;case Oe.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=so.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=so.PAN}break;default:this.state=so.NONE}this.state!==so.NONE&&this.dispatchEvent(eo)}function ho(e){switch(this.state){case so.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case so.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case so.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function go(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===so.NONE&&(e.preventDefault(),this.dispatchEvent(eo),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(to))}function _o(e){this.enabled!==!1&&this._handleKeyDown(e)}function vo(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=so.TOUCH_ROTATE;break;case dt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=so.TOUCH_PAN;break;default:this.state=so.NONE}break;case 2:switch(this.touches.TWO){case dt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=so.TOUCH_DOLLY_PAN;break;case dt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=so.TOUCH_DOLLY_ROTATE;break;default:this.state=so.NONE}break;default:this.state=so.NONE}this.state!==so.NONE&&this.dispatchEvent(eo)}function yo(e){switch(this._trackPointer(e),this.state){case so.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case so.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case so.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case so.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=so.NONE}}function bo(e){this.enabled!==!1&&e.preventDefault()}function xo(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function So(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var Co={gyroid:0,diamond:1,primitive:2,honeycomb:3,cubic:4,iwp:6,neovius:7},wo=5,To=512,Eo=32,Do=2048;function Oo(e,t){if(e?.length!==108)return!1;for(let n=0;n<e.length;n++){let r=n%3;if(e[n]!==t.min[r]&&e[n]!==t.max[r])return!1}return!0}function ko(e){let t=e.radialThickness;if(!t?.path)return null;if(!t.smooth)return t.path;let n=t.target===`offset`?e.tpmsOffset??0:t.target===`shell`?e.shell:e.thickness;return b(t.path,(t.target===`offset`?t.radius:Math.min(t.radius,n,t.outer))/50)}function Ao(e){let t=e.radialThickness,n=e.shell>0?Math.max(e.shell,t?.target===`shell`?Math.max(t.outer,t.minimum??0):0):0,r=Math.max(n,t?.surface?t.radius:0);return r>0?Math.ceil(r+.5):0}function jo(e){let t=e.cylindrical||e.spherical,n=e.pattern===`cubic`&&!t&&!e.beamSection?null:M(e),r=e.pattern in Co&&!e.beamSection||n&&n.beams.length<=To,i=e.radialThickness,a=[[!r,`this lattice type has no closed formula`],[t&&e.pattern===`honeycomb`,`a honeycomb is not mapped onto conformal cells`],[e.cylindrical?.straight,`straight struts around a cylinder are not covered yet`],[e.regions?.length,`regions change the field locally`],[e.csvThickness,`an imported thickness map is not a formula`],[(i?.ramp?.length??0)>Eo,`the grading ramp has too many points`],[i?.path&&ko(e).length-1>Do,`the grading path has too many points`],[e.thicknessFields,`thickness fields are not covered yet`],[e.shell>0&&(e.shellCoverage??`all`)!==`all`,`a partial shell follows chosen faces`],[e.featureEdges,`edge struts follow the part's sharp edges`],[e.strutJoints,`shaped strut joints are not in the formula yet`],[e.shell>0&&e.shellBlend,`the lattice-to-shell blend is not in the formula yet`],[e.surfaceTies,`struts joining cut ends follow the part surface`],[e.patternTransition?.region,`a transition inside a region is not in the formula yet`],[e.cellPolicy,`the cells kept at the boundary depend on the part`]].find(([e])=>e)?.[1];return a?{mode:`sampled`,graph:ge(e.pattern),reason:a}:{mode:`formula`}}var Mo=`
out vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,No=`
precision highp float;
precision highp sampler3D;
in vec3 vWorld;
layout(location = 0) out highp vec4 fragColor;
// The names three.js's tone mapping and colour space steps write to.
#define gl_FragColor fragColor

uniform int mode;            // 0: the lattice's formula in the part; 1: a sampled field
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
uniform vec2 ramp[${Eo}];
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
uniform bool periodicStruts;
// The part: an exact box, or its sampled signed distance; and the shell.
uniform bool sampledPart;
uniform sampler3D grid;      // the part's distance, or the sampled lattice field
uniform vec3 gridOrigin;
uniform float gridStep;
uniform vec3 gridDims;
uniform float shell;
// The section view: nothing above this height when on.
uniform int transitionKind;  // the sheet a transition changes to, or -1
uniform int transitionAxis;
uniform float transitionStart; // where the band starts along the axis, and its width, in mm
uniform float transitionWidth;
uniform bool network;       // the network form: the solid side of the level surface, no wall
uniform bool clipped;
uniform float clipZ;
// Drawing.
uniform mat4 viewProjection;
uniform vec3 baseColor;
uniform vec3 lightDirections[3];
uniform vec3 lightColors[3];
uniform vec3 skyColor;
uniform vec3 groundColor;
uniform bool ambientOcclusion;
const float TAU = 6.283185307179586;

// Trilinear between the eight samples around p, in full precision: the card's own filtering weighs
// samples in steps of 1/256, which shows as ripples on a surface seen up close.
float gridValue(vec3 p) {
  vec3 at = clamp((p - gridOrigin) / gridStep, vec3(0.0), gridDims - 1.0);
  ivec3 low = ivec3(min(floor(at), gridDims - 2.0));
  vec3 w = at - vec3(low);
  float c000 = texelFetch(grid, low, 0).r, c100 = texelFetch(grid, low + ivec3(1, 0, 0), 0).r;
  float c010 = texelFetch(grid, low + ivec3(0, 1, 0), 0).r, c110 = texelFetch(grid, low + ivec3(1, 1, 0), 0).r;
  float c001 = texelFetch(grid, low + ivec3(0, 0, 1), 0).r, c101 = texelFetch(grid, low + ivec3(1, 0, 1), 0).r;
  float c011 = texelFetch(grid, low + ivec3(0, 1, 1), 0).r, c111 = texelFetch(grid, low + ivec3(1, 1, 1), 0).r;
  float x00 = mix(c000, c100, w.x), x10 = mix(c010, c110, w.x), x01 = mix(c001, c101, w.x), x11 = mix(c011, c111, w.x);
  return mix(mix(x00, x10, w.y), mix(x01, x11, w.y), w.z);
}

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

// src/beam-graph.js beamDistanceSquared, for one copy of the cell.
float strutsSquared(vec3 f, vec3 size) {
  float nearest = 1e20;
  for (int i = 0; i < ${To}; i++) {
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

// src/beam-section.js nearestBeam, with a rectangle's node balls, for one copy of the cell: the
// least section distance (mm) over its beams. Each beam's frame comes from its ends at this cell
// size: t along it, v toward +Z with its part along the beam taken out (X for a beam along Z),
// and v x t across it.
float sectionBeams(vec3 f, vec3 size, float halfWidth) {
  float halfDepth = halfWidth * sectionAspect;
  float squeeze = halfWidth / halfDepth, scale = min(1.0, 1.0 / squeeze);
  float ball = min(halfWidth, halfDepth);
  float nearest = 1e20;
  for (int i = 0; i < ${To}; i++) {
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

// The part, negative inside.
float partTerm(vec3 p) {
  return sampledPart ? gridValue(p) : boxDistance(p);
}

// src/fields.js thicknessField: the graded value at p, from how far p is from the reference.
float gradeValue(vec3 p) {
  float t;
  if (gradeFrom == 2) t = min(1.0, abs(partTerm(p)) / gradeRadius);
  else if (gradeFrom == 1) {
    float nearest = gradeRadius * gradeRadius;
    for (int i = 0; i < ${Do}; i++) {
      if (i >= gradePathCount) break;
      vec4 start = texelFetch(gradePath, ivec2(2 * i, 0), 0);
      vec4 unit = texelFetch(gradePath, ivec2(2 * i + 1, 0), 0);
      vec3 d = p - start.xyz;
      vec3 e = d - clamp(dot(d, unit.xyz), 0.0, unit.w) * unit.xyz;
      nearest = min(nearest, dot(e, e));
    }
    t = sqrt(nearest) / gradeRadius;
  } else {
    vec3 d = p - gradeCenter;
    vec3 e = d - clamp(dot(d, gradeUnit), 0.0, gradeLengthAlong) * gradeUnit;
    t = min(1.0, length(e) / gradeRadius);
  }
  if (rampCount > 1) {
    int next = 1;
    for (int i = 1; i < ${Eo} - 1; i++) {
      if (next >= rampCount - 1 || t <= ramp[next].x) break;
      next++;
    }
    vec2 left = ramp[next - 1], right = ramp[next];
    t = left.y + (right.y - left.y) * (t - left.x) / (right.x - left.x);
  }
  return clamp(gradeStart + (gradeOuter - gradeStart) * t, gradeMinimum, gradeMaximum);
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
  if (kind == 3) return honeycomb(q.xy, size.xy) - thickness / 2.0;
  if (kind == 4) {
    vec3 e = abs(q - floor(q + 0.5)) * size;
    return min(length(e.xy), min(length(e.yz), length(e.xz))) - thickness / 2.0;
  }
  if (kind == 5 && sectionShape > 0) {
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
  if (kind == 5) {
    vec3 f = fract(q);
    float nearest = strutsSquared(f, size);
    if (periodicStruts) {
      for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        if (x == 0 && y == 0 && z == 0) continue;
        vec3 g = f + vec3(x, y, z);
        vec3 gap = max(vec3(0.0), max(-g, g - 1.0)) * size;
        if (dot(gap, gap) < nearest) nearest = min(nearest, strutsSquared(g, size));
      }
    }
    return max(sqrt(nearest) - thickness / 2.0, bore);
  }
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
  if (transitionKind >= 0) {
    float along = clamp((p[transitionAxis] - transitionStart) / transitionWidth, 0.0, 1.0);
    float weight = along * along * (3.0 - 2.0 * along);
    if (weight > 0.0) {
      float other = surfaceDistance(transitionKind, sn, cs, size, r, cell, level, levelSlopes);
      signedDistance = weight >= 1.0 ? other : (1.0 - weight) * signedDistance + weight * other;
    }
  }
  // A network is the side where f < level (src/fields.js): the signed distance, with no wall.
  float sheet = network ? signedDistance : abs(signedDistance) - thickness / 2.0;
  return max(sheet, bore);
}

// The lattice inside the part, negative in the material (src/thin-features.js implicitSurface).
float latticeTerm(vec3 p) {
  float value = lattice(p);
  if (shell > 0.0) value = min(value, -partTerm(p) - (gradeTarget == 2 ? gradeValue(p) : shell));
  return value;
}

float cutTerm(vec3 p) {
  return clipped ? p.z - clipZ : -1e20;
}

float field(vec3 p) {
  if (mode == 1) return max(gridValue(p), cutTerm(p));
  return max(max(latticeTerm(p), partTerm(p)), cutTerm(p));
}

// Which of the three surfaces meet at p: 0 the lattice, 1 the part, 2 the section.
int activeTerm(vec3 p) {
  if (mode == 1) return cutTerm(p) > gridValue(p) ? 2 : 1;
  float lattice = latticeTerm(p), part = partTerm(p), cut = cutTerm(p);
  if (cut >= lattice && cut >= part) return 2;
  return part > lattice ? 1 : 0;
}

float term(int which, vec3 p) {
  if (which == 2) return cutTerm(p);
  if (which == 1) return mode == 1 ? gridValue(p) : partTerm(p);
  return latticeTerm(p);
}

void main() {
  vec3 origin = cameraPosition;
  vec3 direction = normalize(vWorld - origin);
  // Where the ray is inside the part's box.
  vec3 inverse = 1.0 / direction;
  vec3 t0 = (boxMin - origin) * inverse, t1 = (boxMax - origin) * inverse;
  vec3 near = min(t0, t1), far = max(t0, t1);
  float t = max(max(max(near.x, near.y), near.z), 0.0);
  float tEnd = min(min(far.x, far.y), far.z);
  if (t > tEnd) discard;
  vec3 extent = boxMax - boxMin;
  float scale = mode == 1 ? gridStep * 4.0 : marchScale;
  float epsilon = 1e-4 * length(extent);
  // Field estimates are only first order (and trilinear between samples): step a little short,
  // never more than a quarter cell so a ray does not jump through a sheet, and never less than a
  // small step so grazing rays end.
  float smallest = 2e-3 * scale;
  float longest = 0.25 * scale;
  bool hit = false;
  float tPrevious = t;
  for (int i = 0; i < 1500; i++) {
    vec3 p = origin + direction * t;
    float d = field(p);
    if (d < epsilon) { hit = true; break; }
    tPrevious = t;
    t += clamp(d * 0.8, smallest, longest);
    if (t > tEnd) break;
    if (i == 1499) hit = true;
  }
  if (!hit) discard;
  // A step can end anywhere up to its length past the surface, which shows as contour bands where
  // rays graze it: halve the last step until the surface is found within it.
  if (field(origin + direction * t) < 0.0) {
    float outside = tPrevious, inside = t;
    for (int i = 0; i < 12; i++) {
      float middle = 0.5 * (outside + inside);
      if (field(origin + direction * middle) < 0.0) inside = middle; else outside = middle;
    }
    t = inside;
  }
  vec3 p = origin + direction * t;
  // The normal of the one surface the point is on, so a crease where the lattice meets the part
  // stays sharp instead of blending across the difference step. Sampled grids use a wider step.
  int which = activeTerm(p);
  bool sampled = which == 1 && (mode == 1 || sampledPart);
  float h = sampled ? 0.5 * gridStep : max(1e-3 * scale, 2.0 * epsilon);
  vec3 normal = normalize(vec3(
    term(which, p + vec3(h, 0, 0)) - term(which, p - vec3(h, 0, 0)),
    term(which, p + vec3(0, h, 0)) - term(which, p - vec3(0, h, 0)),
    term(which, p + vec3(0, 0, h)) - term(which, p - vec3(0, 0, h))));
  if (dot(normal, direction) > 0.0) normal = -normal;
  // Ambient occlusion, as Fidget's GPU renderer draws it: how much material is near the point
  // along its normal. Points deep in a lattice's channels get less of the fill light, so the
  // depth of the lattice reads at a glance.
  float occlusion = 1.0;
  if (ambientOcclusion) {
    float aoStep = 0.08 * scale, blocked = 0.0, weight = 1.0, most = 0.0;
    for (int i = 1; i <= 5; i++) {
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
}`;function Po({values:e,plan:t}){let n=new St(e,...t.dims);return n.format=Ne,n.type=He,n.minFilter=n.magFilter=Xt,n.wrapS=n.wrapT=n.wrapR=kt,n.unpackAlignment=1,n.needsUpdate=!0,n}var Fo=new St(new Float32Array([1,1,1,1,1,1,1,1]),2,2,2);Fo.format=Ne,Fo.type=He,Fo.needsUpdate=!0;function Io({hemisphere:t,directional:n,color:r}){let i={mode:{value:0},boxMin:{value:new I},boxMax:{value:new I},anchor:{value:new I},phase:{value:new I},rotation:{value:new Xe(1,0)},cellDimensions:{value:new I},gradeAxis:{value:-1},gradeLength:{value:1},cellStart:{value:8},cellSlope:{value:0},thicknessStart:{value:1.2},thicknessEnd:{value:1.2},offset:{value:0},offsetAxis:{value:0},offsetStart:{value:0},offsetSpan:{value:1},offsetSlope:{value:0},gradeTarget:{value:-1},gradeFrom:{value:0},gradeCenter:{value:new I},gradeUnit:{value:new I},gradeLengthAlong:{value:0},gradeRadius:{value:1},gradeStart:{value:0},gradeOuter:{value:0},gradeMinimum:{value:0},gradeMaximum:{value:0},ramp:{value:Array.from({length:Eo},()=>new Xe)},rampCount:{value:0},gradePath:{value:null},gradePathCount:{value:0},mapKind:{value:0},mapOrigin:{value:new I},mapSectors:{value:1},mapBands:{value:1},mapBore:{value:0},mapAxial:{value:1},mapCutoff:{value:0},mapTurn:{value:0},marchScale:{value:8},ambientOcclusion:{value:!0},kind:{value:0},segments:{value:null},segmentCount:{value:0},sectionShape:{value:0},sectionAspect:{value:1},periodicStruts:{value:!1},sampledPart:{value:!1},grid:{value:Fo},gridOrigin:{value:new I},gridStep:{value:1},gridDims:{value:new I(1,1,1)},shell:{value:0},network:{value:!1},transitionKind:{value:-1},transitionAxis:{value:0},transitionStart:{value:0},transitionWidth:{value:1},clipped:{value:!1},clipZ:{value:0},viewProjection:{value:new Me},baseColor:{value:new Zt(r)},lightDirections:{value:n.map(e=>e.position.clone().normalize())},lightColors:{value:n.map(e=>e.color.clone().multiplyScalar(e.intensity))},skyColor:{value:t.color.clone().multiplyScalar(t.intensity)},groundColor:{value:t.groundColor.clone().multiplyScalar(t.intensity)}},a=new Pt({glslVersion:F,uniforms:i,vertexShader:Mo,fragmentShader:No,side:1}),o=new it(new st(1,1,1),a);o.visible=!1,o.frustumCulled=!1,o.onBeforeRender=(e,t,n)=>{i.viewProjection.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)};let s,c,l;function u(e){e!==s&&(i.grid.value!==Fo&&i.grid.value.dispose(),s=e,i.grid.value=e?Po(e):Fo,e&&(i.gridOrigin.value.set(...e.plan.origin),i.gridStep.value=e.plan.step,i.gridDims.value.set(...e.plan.dims)))}function d(e){if(e===c)return;c=e,i.segments.value?.dispose();let t=new Float32Array(e.beams.length*8);e.beams.forEach(([n,r],i)=>{t.set(e.nodes[n],8*i),t.set(e.nodes[r],8*i+4)});let n=new ot(t,2*e.beams.length,1,Vt,He);n.needsUpdate=!0,i.segments.value=n,i.segmentCount.value=e.beams.length}function f(e,t){let n=[`x`,`y`,`z`].indexOf(e.tpmsOffsetGrade?.axis),r=n<0?0:t.max[n]-t.min[n];i.offsetAxis.value=Math.max(n,0),i.offsetStart.value=n<0?0:t.min[n],i.offsetSpan.value=r,i.offsetSlope.value=r>0?(e.tpmsOffsetGrade.end-(e.tpmsOffset??0))/r:0}function p(e,t){let n=e.radialThickness;if(i.gradeTarget.value=n?{offset:1,shell:2}[n.target]??0:-1,!n)return;let r=t.min.map((e,n)=>(e+t.max[n])/2);i.gradeFrom.value=n.surface===!0?2:+!!n.path,i.gradeRadius.value=n.radius,i.gradeStart.value=n.target===`offset`?e.tpmsOffset??0:n.target===`shell`?e.shell:e.thickness,i.gradeOuter.value=n.outer,i.gradeMinimum.value=n.minimum??(n.target===`offset`?-1e20:0),i.gradeMaximum.value=n.maximum??1e20;let a=n.ramp??[];if(i.rampCount.value=a.length,a.forEach(([e,t],n)=>i.ramp.value[n].set(e,t)),n.center){i.gradeCenter.value.set(...n.center.map((e,t)=>e+r[t]));let e=n.end?.map((e,t)=>e-n.center[t])??[0,0,0],t=Math.hypot(...e);i.gradeLengthAlong.value=t,i.gradeUnit.value.set(...e.map(e=>t?e/t:0))}n.path&&m(ko(e),r)}function m(e,t){let n=JSON.stringify([e,t]);if(n===l)return;l=n,i.gradePath.value?.dispose();let r=e.length-1,a=new Float32Array(Math.max(r,1)*8);for(let n=0;n<r;n++){let r=e[n+1].map((t,r)=>t-e[n][r]),i=Math.hypot(...r);a.set(e[n].map((e,n)=>e+t[n]),8*n),a.set([...r.map(e=>i?e/i:0),i],8*n+4)}let o=new ot(a,2*Math.max(r,1),1,Vt,He);o.needsUpdate=!0,i.gradePath.value=o,i.gradePathCount.value=r}function h(e,t){let n=e.spherical??e.cylindrical;i.mapKind.value=e.spherical?2:+!!e.cylindrical,n&&(i.mapOrigin.value.set(...t.min.map((e,r)=>(e+t.max[r])/2+n.center[r])),i.mapSectors.value=n.sectors,i.mapBands.value=n.bands??1,i.mapBore.value=n.bore,i.mapAxial.value=n.axial??1,i.mapCutoff.value=(n.polarCutoff??0)*Math.PI/180,i.mapTurn.value=e.spherical?(e.rotationZ??0)*Math.PI/180:(e.rotationZ??0)/360);let r=e.cellDimensions?Math.min(...e.cellDimensions):Math.min(e.cell,i.cellStart.value+i.cellSlope.value*i.gradeLength.value);if(n)try{r=Math.min(r,A(e,t).minimumSpacing)}catch{}i.marchScale.value=r}function g(e){let t=new I(...e.min),n=new I(...e.max);i.boxMin.value.copy(t),i.boxMax.value.copy(n),o.scale.copy(n.clone().sub(t).multiplyScalar(1.01).max(new I(.001,.001,.001))),o.position.copy(t.clone().add(n).multiplyScalar(.5))}return{mesh:o,showFormula(t,n,r){g(n),i.mode.value=0,i.sampledPart.value=!r.box,u(r.box?null:r.grid);let a=(t.rotationZ??0)*Math.PI/180;i.rotation.value.set(Math.cos(a),Math.sin(a)),i.anchor.value.set(...e(t,n)),i.phase.value.set(...t.phase??[0,0,0]),i.cellDimensions.value.set(...t.cellDimensions??[0,0,0]);let o=[`x`,`y`,`z`].indexOf(t.gradient),s=o<0?1:n.max[o]-n.min[o];i.gradeAxis.value=o,i.gradeLength.value=s,i.cellStart.value=t.cell,i.cellSlope.value=o<0?0:(t.cellEnd-t.cell)/s,i.thicknessStart.value=t.thickness,i.thicknessEnd.value=o<0?t.thickness:t.thicknessEnd,i.offset.value=t.tpmsOffset??0,i.network.value=t.tpmsForm===`network`;let c=t.patternTransition;if(i.transitionKind.value=c&&!c.region?Co[c.pattern]:-1,i.transitionKind.value>=0){let e=[`x`,`y`,`z`].indexOf(c.axis),t=n.max[e]-n.min[e];i.transitionAxis.value=e,i.transitionStart.value=n.min[e]+c.from*t,i.transitionWidth.value=(c.to-c.from)*t}i.shell.value=t.shell>0?t.shell:0;let l=t.cylindrical||t.spherical,m=t.beamSection;i.sectionShape.value=m?m.shape===`rectangle`?2:1:0,i.sectionAspect.value=m?.aspect??1,t.pattern in Co&&!(l&&t.pattern===`cubic`)&&!m?i.kind.value=Co[t.pattern]:(i.kind.value=wo,d(M(t)),i.periodicStruts.value=t.pattern===`custom`||!!l),f(t,n),p(t,n),h(t,n)},clearGrid(){u(null)},showSampled(e,t){g(e),i.mode.value=1,i.sampledPart.value=!1,u(t)},section(e){i.clipped.value=e!==null,i.clipZ.value=e??0},dispose(){o.geometry.dispose(),a.dispose(),u(null),i.segments.value?.dispose(),i.gradePath.value?.dispose()}}}function Lo(e,{showAxes:t=!1}={}){let n=new ga({antialias:!0,alpha:!0,powerPreference:`high-performance`});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.setClearColor(0,0),n.localClippingEnabled=!0,n.toneMapping=4,n.toneMappingExposure=1.25,e.appendChild(n.domElement),n.domElement.setAttribute(`aria-label`,`Interactive 3D model. Drag to orbit, scroll to zoom, right-drag to pan.`);let r=new Yt,i=new lt(36,1,.01,1e4);i.up.set(0,0,1);let a=new lo(i,n.domElement),o=.09;a.enableDamping=!0,a.dampingFactor=o;let s=new We(0xf3ffe8,4478014,2.4);r.add(s);let c=new nn(0xf1ffdf,3.5);c.position.set(35,-45,65),r.add(c);let l=new nn(0xb0d4e8,1.7);l.position.set(-50,15,25),r.add(l);let u=new nn(0xd3e9a8,2.5);u.position.set(15,50,30),r.add(u);let d=Io({hemisphere:s,directional:[c,l,u],color:0xb9d397});r.add(d.mesh);let f=!1,p=new ve({color:0xb9d397,roughness:.49,metalness:.16,side:2}),m=new ve({color:9677472,roughness:.65,metalness:.07,transparent:!0,opacity:.4,depthWrite:!1,side:2}),h=new nt({vertexColors:!0,transparent:!0,opacity:.65,depthWrite:!1,side:2,toneMapped:!1}),g=new nt({vertexColors:!0,side:2,toneMapped:!1}),_=new Re;_.renderOrder=2;let v=!1,y=new Rt(new I(0,0,-1),0),b=new Re;r.add(b),r.add(_);let x,S,C=new nt({color:0xffb358,side:2,transparent:!0,opacity:.65,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1}),w,T,E,D,O,k,A,j=`lattice`,ee=!1,te=50,ne=null,re=null,ie,ae=new Ut,oe=n.domElement,se=null,ce=Math.min(devicePixelRatio,2),M={full:null,coarse:null,slow:!1,moving:!1,slowFrames:0,restore:null,switches:0},le=0,ue=0,de=()=>globalThis.simplicitDiagnostics?.slowFrameMs??50;function fe(e){T&&M.coarse&&T.geometry===M.coarse!==e&&(T.geometry=e?M.coarse:M.full,n.setPixelRatio(e?1:ce),e&&M.switches++)}function pe(){M.restore=null,M.moving=!1,M.slowFrames=0,T?.geometry===M.coarse&&(fe(!1),me())}function me(){se===null&&(le=performance.now(),se=requestAnimationFrame(()=>{se=null,ue=performance.now()-le,M.moving&&M.coarse&&!M.slow&&(M.slowFrames=ue>de()?M.slowFrames+1:0,M.slowFrames>=2&&(M.slow=!0)),M.moving&&M.slow&&fe(!0),a.update(),n.render(r,i)}))}function N(){M.moving=!0,clearTimeout(M.restore),M.restore=setTimeout(pe,Math.max(180,3*ue)),me()}a.addEventListener(`change`,N),a.addEventListener(`end`,()=>{M.slow&&(a.dampingFactor=.35)}),a.addEventListener(`start`,()=>{a.dampingFactor=o}),oe.addEventListener(`webglcontextrestored`,me);function he(e){ne=e,re=null,a.enabled=!e,oe.style.cursor=e?`crosshair`:``,F()}oe.addEventListener(`pointerdown`,e=>{ne&&e.button===0&&e.isPrimary&&(re=[e.clientX,e.clientY])}),oe.addEventListener(`pointercancel`,()=>{re=null}),oe.addEventListener(`pointerup`,e=>{let t=re;if(re=null,!ne||!w||!t||e.button!==0||!e.isPrimary||Math.hypot(e.clientX-t[0],e.clientY-t[1])>5)return;let n=oe.getBoundingClientRect(),r=new Xe(2*(e.clientX-n.left)/n.width-1,1-2*(e.clientY-n.top)/n.height);i.updateMatrixWorld(),ae.setFromCamera(r,i);let a=ae.intersectObject(w,!1).find(e=>!ee||y.distanceToPoint(e.point)>=0);a&&ne(a.point.toArray().map((e,t)=>e-(A.min[t]+A.max[t])/2),a.faceIndex)});function ge(e,t,n,r){let i=new Kt;return i.setAttribute(`position`,new It(e,3)),t&&i.setIndex(new It(t,1)),n?.length===e.length?i.setAttribute(`normal`,new It(n,3)):i.computeVertexNormals(),r?i.boundingSphere=new ct(new I().fromArray(r.center),r.radius):i.computeBoundingSphere(),i}function _e(e){e&&(r.remove(e),e.geometry.dispose())}function P(){T&&r.remove(T),M.full?.dispose(),M.coarse?.dispose(),n.setPixelRatio(ce),Object.assign(M,{full:null,coarse:null,slow:!1,slowFrames:0,switches:0}),T=null}function ye(){let e=ie?.bounds??A;if(!e)return;let t=Math.max(...e.max.map((t,n)=>t-e.min[n])),n=Pe.degToRad(i.fov),r=t*.95/Math.tan(n/2)/Math.min(1,i.aspect);i.position.set(r*.8,-r,r*.7),i.near=t/1e3,i.far=t*200,i.updateProjectionMatrix(),a.target.set(0,0,0),a.minDistance=t*.15,a.maxDistance=t*30,a.update(),me()}function F(){if(me(),_.visible=!1,w&&v&&(w.material=j===`source`&&!ie?g:m),d.mesh.visible=j===`formula`&&f&&!ie,j===`formula`&&!ie){for(let e of[T,S,x,k])e&&(e.visible=!1);w&&(w.visible=!f,m.opacity=.75),E&&(E.visible=!0)}else if(b.visible=!ie,D&&(D.visible=!ie),O&&(O.visible=!ie),ie){for(let e of[w,T,E,S,x,k])e&&(e.visible=!1);ie.box.visible=j!==`lattice`||!ie.mesh,m.opacity=j===`source`||!ie.mesh?.75:.12,ie.mesh&&(ie.mesh.visible=j!==`source`)}else S&&(S.visible=j===`source`||j===`overlay`||!!ne),_.visible=j===`source`||j===`overlay`||!!ne,x&&(x.visible=!ne&&(j===`lattice`||j===`overlay`)),k&&(k.visible=j===`graph`&&!ne),ne&&w?(w.visible=!0,m.opacity=.75,T&&(T.visible=!1),E&&(E.visible=!0)):(w&&(w.visible=j!==`lattice`||!T,m.opacity=j===`graph`?.12:j===`source`||!T?.75:.12),T&&(T.visible=j!==`source`&&j!==`graph`),E&&(E.visible=j!==`lattice`||!T))}function be(e,t){ee=e,te=t;let n=ie?.bounds??A;n&&(y.constant=n.min[2]+(n.max[2]-n.min[2])*t/100),p.clippingPlanes=m.clippingPlanes=h.clippingPlanes=e?[y]:[],g.clippingPlanes=e?[y]:[];for(let t of _.children)t.material.clippingPlanes=e?[y]:[];E&&(E.material.clippingPlanes=e?[y]:[]),k&&(k.material.clippingPlanes=e?[y]:[]),x&&(x.material.clippingPlanes=e?[y]:[]),C.clippingPlanes=e?[y]:[],d.section(e?y.constant:null);for(let t of b.children)t.material.clippingPlanes=e?[y]:[];me()}function xe(e,t){let n=ie?.bounds;if(_e(ie?.box),_e(ie?.mesh),ie=void 0,e){let n=new it(new st(...e.max.map((t,n)=>t-e.min[n])),m);r.add(n),ie={bounds:e,box:n},t&&(ie.mesh=new it(ge(t.positions,t.indices),p),r.add(ie.mesh))}be(ee,te),F(),n&&e&&!e.max.some((e,t)=>e!==n.max[t])||ye()}function Se(e=[]){for(let e of[..._.children])_.remove(e),e.geometry.dispose(),e.material.dispose();for(let{positions:t,color:n}of e){if(!t?.length)continue;let e=new Kt;e.setAttribute(`position`,new It(t,3));let r=C.clone();r.color.set(n),r.clippingPlanes=ee?[y]:[];let i=new it(e,r);i.renderOrder=2,_.add(i)}F()}function Ce(e){w&&(e?.length===w.geometry.attributes.position.count*3?(w.geometry.setAttribute(`color`,new It(e,3)),v=!0):v&&=(w.geometry.deleteAttribute(`color`),w.material=m,!1),F())}function we(e,n,i,a){Te(),Se(),v=!1,_e(w),P(),_e(E),_e(D),E&&E.material.dispose(),D&&D.material.dispose(),d.clearGrid(),f=!1,A=n;let o=ge(e,null,a?.normals,a);if(i){let t=new Float32Array(e.length),n=new Zt(0xff833e),r=new Zt(4360667),a=new Zt;i.forEach((e,i)=>{a.lerpColors(n,r,Pe.clamp((e-.1)/.9,0,1));for(let e=0;e<6;e++)a.toArray(t,i*18+e*3)}),o.setAttribute(`color`,new It(t,3))}w=new it(o,i?h:m),r.add(w);let s=a?new Kt().setAttribute(`position`,new It(a.edges,3)):new Ye(w.geometry,25);s.boundingSphere=o.boundingSphere,E=new qe(s,new Ie({color:9282177,transparent:!0,opacity:.3})),r.add(E);let c=Math.max(...A.max.map((e,t)=>e-A.min[t]));D=new Tt(c*4,40,4874314,3426874),t&&(O?.dispose(),O&&r.remove(O),O=new Ct(c*.4),O.position.fromArray(A.min),r.add(O)),D.rotation.x=Math.PI/2,D.position.z=A.min[2]-c*.08,D.material.transparent=!0,D.material.opacity=.36,r.add(D),be(ee,te),F(),ye()}function Te(e){if(_e(S),S=null,!e?.length){me();return}let t=new Kt;t.setAttribute(`position`,new It(e,3)),S=new it(t,C),S.renderOrder=2,r.add(S),F()}let Ee=new ResizeObserver(()=>{let t=e.clientWidth,r=e.clientHeight;n.setSize(t,r),i.aspect=t/r,i.updateProjectionMatrix(),me()});Ee.observe(e);function De(){_e(k),k?.material.dispose(),k=null,me()}function Oe(e){Qa(b,e,A,ee?y:null),me()}let ke=n.getContext(),Ae=ke.getExtension(`WEBGL_debug_renderer_info`);return{graphicsAdapter:String(Ae?ke.getParameter(Ae.UNMASKED_RENDERER_WEBGL):ke.getParameter(ke.RENDERER)),setSource:we,setExperimental:xe,setSelectedFace:Te,setAnalysisFaces:Se,setSourceColors:Ce,fit:ye,section:be,setAnchorPick:he,clearBeamGraph:De,setRegions:Oe,setDeviationSegments(e=[],t=[]){if(_e(x),x?.material.dispose(),x=null,!e.length&&!t.length){me();return}let n=new Float32Array((e.length+t.length)*6),i=new Float32Array(n.length),a=0;for(let[r,o]of[[e,0xff9b50],[t,5819135]]){let e=new Zt(o);for(let{point:t,nearest:o}of r)n.set(t,a),n.set(o,a+3),e.toArray(i,a),e.toArray(i,a+3),a+=6}let o=new Kt;o.setAttribute(`position`,new It(n,3)),o.setAttribute(`color`,new It(i,3)),x=new qe(o,new Ie({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,clippingPlanes:ee?[y]:[]})),x.renderOrder=3,r.add(x),F()},setBeamGraph(e){De();let t=new Kt;t.setAttribute(`position`,new It(e,3)),k=new qe(t,new Ie({color:0xc8ff83})),k.material.clippingPlanes=ee?[y]:[],r.add(k),F()},dispose(){xe(),Te(),C.dispose(),Oe([]),Ee.disconnect(),se!==null&&cancelAnimationFrame(se),a.removeEventListener(`change`,N),clearTimeout(M.restore),P(),oe.removeEventListener(`webglcontextrestored`,me),a.dispose(),d.dispose();for(let e of[w,T,E,D,k,x])_e(e);x?.material.dispose(),k?.material.dispose(),E?.material.dispose(),D?.material.dispose(),O?.dispose(),m.dispose(),h.dispose(),Se(),g.dispose(),p.dispose(),n.dispose(),n.forceContextLoss(),oe.remove()},setLattice(e,t,n,i){if(P(),M.full=ge(e,t,n),i?.length){M.coarse=new Kt;for(let e of[`position`,`normal`])M.coarse.setAttribute(e,M.full.getAttribute(e));M.coarse.setIndex(new It(i,1)),M.coarse.boundingSphere=M.full.boundingSphere}T=new it(M.full,p),r.add(T),F()},sourceColorsShown:()=>!!(w&&w.material===g),detail(){return{coarseAvailable:!!M.coarse,coarseShown:!!(T&&T.geometry===M.coarse),coarseTriangles:M.coarse?M.coarse.index.count/3:0,slow:M.slow,switches:M.switches}},setView(e){j=e,F()},showFormula(e,t){A&&(d.showFormula(e,A,t),f=!0,F())},showSampledField(e){A&&(d.showSampled(A,e),f=!0,F())},hideFormula(){f=!1,F()},timeFrames(e=20){let t=n.getContext(),a=new Uint8Array(4),o=performance.now();for(let o=0;o<e;o++)n.render(r,i),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,a);return(performance.now()-o)/e},wireframe(e){p.wireframe=e,me()},clearLattice(){P(),F()}}}function Ro(e,t){let{surface:n,min:r,max:i,uv:a}=e??{};if(!n||!Array.isArray(r)||!Array.isArray(i)||r.length!==2||i.length!==2||!r.every((e,t)=>Number.isFinite(e)&&Number.isFinite(i[t])&&i[t]>e)||!Array.isArray(a)||a.length!==6*t||!a.every(Number.isFinite)||n.reversed!==void 0&&typeof n.reversed!=`boolean`)throw Error(`Invalid STEP face surface metadata.`);if(zo(n),e.trimLines!==void 0&&(!Array.isArray(e.trimLines)||!e.trimLines.length||e.trimLines.length%4||!e.trimLines.every(Number.isFinite)))throw Error(`Invalid STEP face trim segments.`);if(e.trimCircles!==void 0&&(!Array.isArray(e.trimCircles)||!e.trimCircles.length||e.trimCircles.length%5||!e.trimCircles.every(Number.isFinite)))throw Error(`Invalid STEP face circular trim edges.`)}function zo({type:e,origin:t,xDirection:n,axis:r,radius:i,semiAngle:a=0,reversed:o=!1}){if(![`plane`,`cylinder`,`cone`].includes(e)||e===`cylinder`&&!(Number.isFinite(i)&&i>0)||e===`cone`&&!(Number.isFinite(i)&&i>=0&&Math.abs(a)>0&&Math.abs(a)<Math.PI/2)||![t,n,r].every(e=>e?.length===3&&e.every(Number.isFinite)))throw Error(`Invalid elementary CAD surface.`);let s=new I(...t),c=new I(...r).normalize(),l=new I(...n).normalize();if(!c.lengthSq()||!l.lengthSq()||Math.abs(c.dot(l))>1e-8)throw Error(`Invalid CAD surface frame.`);let u=c.clone().cross(l).normalize();return l.crossVectors(u,c),(t,n)=>{let r=s.clone(),d=l.clone(),f=u.clone();if(e===`plane`)r.addScaledVector(l,t).addScaledVector(u,n);else{let o=e===`cone`?Math.sin(a):0,s=e===`cone`?Math.cos(a):1,p=i+n*o,m=l.clone().multiplyScalar(Math.cos(t)).addScaledVector(u,Math.sin(t));r.addScaledVector(m,p).addScaledVector(c,n*s),d=l.clone().multiplyScalar(-p*Math.sin(t)).addScaledVector(u,p*Math.cos(t)),f=c.clone().multiplyScalar(s).addScaledVector(m,o)}let p=d.clone().cross(f).normalize().multiplyScalar(o?-1:1);return{point:r.toArray(),du:d.toArray(),dv:f.toArray(),normal:p.toArray()}}}function Bo(e,t,n){return 1e-12*Math.max(1,e.radius,Math.abs(t[1]),Math.abs(n[1]))}function Vo(e,t,n){return e.radius+Math.min(t[1]*Math.sin(e.semiAngle),n[1]*Math.sin(e.semiAngle))}function Ho(e,t,n){if(e?.type===`cone`){let r=Vo(e,t,n);if(r<=Bo(e,t,n))return 0;if(!e.reversed)return r/Math.cos(e.semiAngle)}return e?.type===`cylinder`&&!e.reversed?e.radius:1/0}var Uo=/\.stl$/i;function Wo(e){return typeof e==`string`&&e.length>0&&e.length<=120&&!/[\\/\u0000-\u001f]/.test(e)&&e.trim()===e}function Go(e){if(!Array.isArray(e)||e.length>32)throw Error(`Invalid script files.`);let t=new Set;for(let n of e){if(!n||!Wo(n.name)||t.has(n.name))throw Error(`Invalid script file name.`);t.add(n.name);let e=n.text??n.base64;if(typeof e!=`string`||n.text!==void 0==(n.base64!==void 0)||e.length>112e5)throw Error(`Invalid script file ${n.name}.`)}}function Ko(e){if(!e||typeof e.code!=`string`||e.code.length>1e6||(e.files!==void 0&&Go(e.files),e.generated!==void 0&&typeof e.generated!=`boolean`))throw Error(`Invalid project script.`)}function qo(e){let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function Jo(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}async function Yo(e){if(e.size>8e6)throw Error(`${e.name} is over 8 MB, too large to keep with a script.`);let t=e.name.replace(/[\\/\u0000-\u001f]/g,`_`).trim().slice(-120)||`file`;return Uo.test(t)?{name:t,base64:qo(new Uint8Array(await e.arrayBuffer()))}:{name:t,text:await e.text()}}var Xo=e=>e.text===void 0?Math.floor(e.base64.length*3/4):new TextEncoder().encode(e.text).length;function Zo(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if(e.length>=84){let n=t.getUint32(80,!0);if(84+n*50===e.length){let e=Array(n*9);for(let r=0;r<n;r++)for(let n=0;n<9;n++)e[r*9+n]=t.getFloat32(84+r*50+12+n*4,!0);return e}}let n=new TextDecoder().decode(e),r=[];for(let e of n.matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/gi))r.push(...e.slice(1,4).map(Number));if(!r.length||r.length%9||!r.every(Number.isFinite))throw Error(`This is not an STL file this studio can read.`);return Array.from(new Float32Array(r))}function Qo(e){ge(e.pattern)?re(e):p(e)}var $o=0x53494d50;function es(e,t){(e>1048576||t>9e6)&&_e(`This project contains large geometry or settings. Loading and saving it may use substantial memory.`)}var ts=new TextEncoder;function ns(e){let t=JSON.parse(e);if(t?.application!==`sIMPLicit`||t.kind!==`lattice-preset`||t.version!==1||t.units!==`mm`||typeof t.name!=`string`||!t.name.trim()||t.name.length>80)throw Error(`Choose a sIMPLicit lattice preset JSON file.`);if(t.settings?.csvThickness?.frame===`source`||t.settings?.thicknessFields?.layers?.some(e=>e.source===`data`)||t.settings?.regions?.some(e=>e.shape===`mesh`))throw Error(`Source-coordinate thickness fields and mesh regions belong in a project file.`);return Qo(t.settings??{}),t}function rs(e,t,n,r){let i=JSON.parse(e);if(i?.application!==`sIMPLicit`||i.version!==1||i.units!==`mm`)throw Error(`Unsupported sIMPLicit build settings file.`);if(!n||i.source!==t||!Array.isArray(i.sourceOrigin)||i.sourceOrigin.length!==3||!i.sourceOrigin.every((e,t)=>e===n[t]))throw Error(`Open the original source with the same units before loading these settings.`);if(i.sourceHash!==void 0&&i.sourceHash!==r)throw Error(`The loaded source geometry differs from the source used to save these settings.`);return Qo(i.settings??{}),i.settings}function is(e,t){if(e?.version!==1&&e?.version!==2)throw Error(`Unsupported project version.`);let{name:n,kind:r,scale:i}=e.source??{};if(typeof n!=`string`||!n||![`sample`,`stl`,`step`].includes(r)||!(r===`stl`?[1,25.4,10,1e3].includes(i):i===1))throw Error(`Invalid project source metadata.`);let{faces:a,selectedFace:o}=e.source;if(a!==void 0){if(r!==`step`||!Array.isArray(a))throw Error(`Invalid STEP face metadata.`);let e=-1;for(let n of a){if(!n||![n.body,n.face,n.first,n.last].every(e=>Number.isSafeInteger(e)&&e>=0)||n.first<=e||n.last<n.first||n.last>=t)throw Error(`Invalid STEP face triangle range.`);e=n.last,n.cad!==void 0&&Ro(n.cad,n.last-n.first+1)}}if(o!==void 0&&(!Number.isInteger(o)||!a?.[o]))throw Error(`Invalid STEP face selection.`);let{chosenFaces:s}=e.source;if(s!==void 0&&(!Array.isArray(s)||s.some((e,t)=>!Number.isInteger(e)||!a?.[e]||s.indexOf(e)!==t)))throw Error(`Invalid chosen STEP faces.`);Qo(e.settings??{}),e.script!==void 0&&Ko(e.script)}function as(e){if(!e.cad)return e;let{uv:t,...n}=e.cad,r=[],i=[],a=new Map;for(let e=0;e<t.length;e+=2){let n=`${t[e]},${t[e+1]}`;a.has(n)||(a.set(n,r.length/2),r.push(t[e],t[e+1])),i.push(a.get(n))}let o={...n,uvVertices:r,uvIndices:i};return JSON.stringify(o).length<JSON.stringify(e.cad).length?{...e,cad:o}:e}function os(e,t){let n=e?.cad;if(!n||n.uvVertices===void 0&&n.uvIndices===void 0)return e;let{uvVertices:r,uvIndices:i,...a}=n,o=e.last-e.first+1;if(!Number.isSafeInteger(o)||o<1||o>t||!Array.isArray(r)||r.length%2||!r.every(Number.isFinite)||!Array.isArray(i)||i.length!==3*o||!i.every(e=>Number.isSafeInteger(e)&&e>=0&&e<r.length/2)||a.uv!==void 0)throw Error(`Invalid indexed STEP face UV metadata.`);let s=Array(2*i.length);return i.forEach((e,t)=>{s[2*t]=r[2*e],s[2*t+1]=r[2*e+1]}),{...e,cad:{...a,uv:s}}}function ss(e,t,n,r){let i={version:1,source:e,settings:t,...r?{script:r}:{}};is(i,n.length/9),e.faces?.some(e=>e.cad)&&(i.source={...e,faces:e.faces.map(as)},i.source.faces.some(e=>e.cad?.uvIndices)&&(i.version=2));let a=ts.encode(JSON.stringify(i));if(a.length>0xffffffff||!n.length||n.length%9)throw Error(`Geometry or metadata cannot be represented by the project format.`);es(a.length,n.length);let o=new ArrayBuffer(8+a.length+n.length*4),s=new DataView(o);s.setUint32(0,$o),s.setUint32(4,a.length,!0),new Uint8Array(o,8,a.length).set(a);for(let e=0;e<n.length;e++)s.setFloat32(8+a.length+e*4,n[e],!0);return o}function cs(e){let t=new DataView(e);if(e.byteLength<8||t.getUint32(0)!==$o)throw Error(`Invalid sIMPLicit project file.`);let n=t.getUint32(4,!0),r=8+n,i=e.byteLength-r;if(i<=0||i%36)throw Error(`Invalid project geometry size.`);es(n,i/4);let a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n)));if(a?.version===2&&Array.isArray(a.source?.faces)){let e=i/36;a.source.faces=a.source.faces.map(t=>{if(t?.cad){let n=t.last-t.first+1;if(!Number.isSafeInteger(n)||n<1||n>e)throw Error(`Invalid STEP face triangle range.`);e-=n}return os(t,i/36)})}is(a,i/36);let o=new Float32Array(i/4);for(let e=0;e<o.length;e++)o[e]=t.getFloat32(r+e*4,!0);return{...a,positions:o}}var ls=`0.1.1`,us=[],ds=1;function fs(){return globalThis.simplicitDiagnostics?.tracing===!0}function ps(){return Math.round((performance.timeOrigin+performance.now())*1e3)}function ms(e,t=`page`,n){if(!fs())return()=>{};let r=ps();return i=>{us.push({name:e,cat:t,ph:`X`,ts:r,dur:Math.max(1,ps()-r),pid:ds,tid:t,...n||i?{args:{...n,...i}}:{}})}}function hs(e=[],t=``){if(fs())for(let{name:n,startUs:r,durUs:i,thread:a=`rust`}of e)us.push({name:t+n,cat:a,ph:`X`,ts:r,dur:Math.max(1,i),pid:ds,tid:a})}function gs(){us.length=0}var _s=100,vs=150,ys=500,bs=[],xs=`starting up`,Ss=0,Cs=null;function ws(e){let t={at:new Date().toISOString(),text:e};return bs.push(t),bs.length>ys&&bs.shift(),console.info(`[performance] ${e}`),Cs?.(`${t.at} ${e}`),t}function Ts(e){xs=e,Ss=performance.now()}function Es(e){return ws(e)}function Ds(e){return Math.round(e).toLocaleString(`en-US`)}function Os({writeLine:e,startupFacts:t={}}={}){Cs=e??null,ws(`Startup. ${Object.entries(t).filter(([,e])=>e!=null&&e!==``).map(([e,t])=>`${e}: ${t}`).join(`; `)}`);let n=globalThis.document,r=n?.hidden===!0,i=()=>{n.hidden&&(r=!0)};n?.addEventListener?.(`visibilitychange`,i);let a=performance.now()+_s,o=setInterval(()=>{let e=performance.now(),t=e-a;if(t>vs&&!r){let n=e-t-Ss<6e4?` after ${xs}`:``;ws(`Window blocked for ${Ds(t)} ms${n}`)}a=e+_s,r=n?.hidden===!0},_s);return o?.unref?.(),()=>{clearInterval(o),n?.removeEventListener?.(`visibilitychange`,i)}}function ks({graphicsAdapter:e,engine:t}){let n=navigator.userAgent.match(/Edg\/([\d.]+)/)?.[1],r=navigator.userAgent.match(/Chrome\/([\d.]+)/)?.[1],i=performance.memory?.jsHeapSizeLimit;return{browser:n?`WebView2 / Edge ${n}`:r?`Chrome ${r}`:navigator.userAgent,"graphics adapter":e,"CPU threads":navigator.hardwareConcurrency,"device memory":navigator.deviceMemory?`${navigator.deviceMemory} GB or more`:void 0,"page memory limit":i?`${(i/2**30).toFixed(1)} GB`:void 0,engine:t}}var As=4e5,js=`modulepreload`,Ms=function(e,t){return new URL(e,t).href},Ns={},Ps={},Fs=function(e){return e.pathname.endsWith(`.css`)},Is=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Ls=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ms(t,n);let r=s(t),i=Fs(r);return Is(Ns,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Ps[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:js,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Ps[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Ps[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function Rs(){return typeof globalThis.__TAURI_INTERNALS__?.invoke==`function`}async function zs(e){let{invoke:t}=await Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url),n=performance.now(),r=await t(`benchmark_transfer`,{triangles:e}),i=performance.now(),a=on(r),o=performance.now(),s=performance.now(),c=await fetch(`http://simplicit-benchmark.localhost/${e}`);if(!c.ok)throw Error(await c.text());let l=await c.arrayBuffer(),u=(performance.now()-s)/1e3;return{triangles:a.indices.length/3,megabytes:r.byteLength/2**20,rustGenerateSeconds:a.stats.generateSeconds,invokeSeconds:(i-n)/1e3,decodeSeconds:(o-i)/1e3,fetchSeconds:u,fetchMegabytes:l.byteLength/2**20,...await Hs(e)}}function Bs(){return globalThis.simplicitDiagnostics?.sharedMemory!==!1&&typeof globalThis.chrome?.webview?.addEventListener==`function`}function Vs(e){let t=globalThis.chrome.webview,n,r=new Promise(r=>{n=i=>{if(!e(i.additionalData))return;t.removeEventListener(`sharedbufferreceived`,n);let a=i.getBuffer();r({buffer:a,release:()=>t.releaseBuffer(a)})},t.addEventListener(`sharedbufferreceived`,n)});return r.stop=()=>t.removeEventListener(`sharedbufferreceived`,n),r}async function Hs(e){if(!Bs())return{sharedSeconds:null};let{invoke:t}=await Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url),n=`transfer-${Math.random()}`,r=performance.now(),i=Vs(e=>e?.benchmark===n),a=await t(`benchmark_shared_transfer`,{triangles:e,tag:n}),{buffer:o,release:s}=await i,c=performance.now();try{let e=on(o);return{sharedSeconds:(c-r)/1e3,sharedRustSeconds:a,sharedDecodeSeconds:(performance.now()-c)/1e3,sharedTriangles:e.indices.length/3}}finally{s()}}function Us(){return globalThis.simplicitDiagnostics?.previewTriangles??(Bs()?3e7:3e6)}async function Ws(e){let{invoke:t}=await Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url);if(Bs()){let n=Vs(t=>t?.fullMesh===e);try{await t(`take_full_mesh_shared`,{id:e})}catch(e){throw n.stop(),Error(String(e))}let{buffer:r,release:i}=await n;try{return on(r)}finally{i()}}try{return on(await t(`take_full_mesh`,{id:e}))}catch(e){throw e instanceof Error?e:Error(String(e))}}async function Gs(e,t,n,r,i){let{invoke:a}=await Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url);try{return{path:await a(`save_mesh_file`,{id:e,format:t,offset:n,name:r,surfaceComponents:i,path:globalThis.simplicitDiagnostics?.savePath??null})}}catch(e){if(String(e).includes(`no longer available`))return{path:void 0};throw Error(String(e))}}var Ks=Date.now()*1e3;function qs(e,t,n,r){let i=Ks++;globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.lastNativeJob=i);let a;return{promise:new Promise((o,s)=>{let c=!1,l=(e,t)=>{c||(c=!0,e(t))};a=()=>{l(s,new DOMException(`Operation cancelled.`,`AbortError`)),Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`cancel_build`,{id:i})).catch(()=>{})};let u={"x-simplicit-job":String(i)},d=Qs(t),f=r=>{let i=ms(`native engine: encode request`),a=globalThis.simplicitDiagnostics?.reuse===!1?{reuse:!1}:{},o=sn(e,r?t:Zs,{...n,part:d,...a});return i(),$s(o,u).then(e=>{if(e.stats?.partMissing){if(r)throw Error(e.message);return f(!0)}return r&&(Xs=d,globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.partsSent=(globalThis.simplicitDiagnostics.partsSent??0)+1)),e})},p=r?Ls(async()=>{let{listen:e}=await import(`./event-BRvpqQoK.js`);return{listen:e}},__vite__mapDeps([2,1]),import.meta.url).then(({listen:e})=>e(`simplicit-build-progress`,e=>{e.payload?.job===i&&!c&&r({fraction:e.payload.fraction,stage:e.payload.stage})})).catch(()=>null):Promise.resolve(null),m=p.then(()=>f(Xs!==d));m.finally(()=>p.then(e=>e?.())).catch(()=>{}),m.then(e=>{if(e.status===`cancelled`)throw new DOMException(`Operation cancelled.`,`AbortError`);e.status===`built`&&(e.stats.nativeJob=i),l(o,e)}).catch(e=>l(s,e instanceof Error||e instanceof DOMException?e:Error(String(e))))}),cancel:a}}var Js=new WeakMap,Ys=1,Xs=null,Zs=new Float32Array;function Qs(e){let t=Js.get(e);return t||(t=`${Date.now().toString(36)}-${Ys++}`,Js.set(e,t)),t}function $s(e,t){let n=Number(t[`x-simplicit-job`]);return Bs()?Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(async({invoke:r})=>{let i=Vs(e=>e?.job===n);try{await r(`build_lattice_shared`,e,{headers:t})}catch(e){throw i.stop(),e}let{buffer:a,release:o}=await i,s=ms(`native engine: decode from shared memory`);try{return on(a)}finally{o(),s()}}):Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:n})=>n(`build_lattice`,e,{headers:t})).then(e=>on(e))}function ec(e,t,n){let r=Ks++,i;return{promise:new Promise((a,o)=>{let s=!1,c=(e,t)=>{s||(s=!0,e(t))};i=()=>{c(o,new DOMException(`Operation cancelled.`,`AbortError`)),Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`cancel_build`,{id:r})).catch(()=>{})};let l=n?Ls(async()=>{let{listen:e}=await import(`./event-BRvpqQoK.js`);return{listen:e}},__vite__mapDeps([2,1]),import.meta.url).then(({listen:e})=>e(`simplicit-build-progress`,e=>{e.payload?.job===r&&!s&&n({fraction:e.payload.fraction,stage:e.payload.stage})})).catch(()=>null):Promise.resolve(null),u=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),d=l.then(()=>Ls(()=>import(`./core-CSf8FaVs.js`),__vite__mapDeps([0,1]),import.meta.url)).then(({invoke:e})=>{if(s)throw new DOMException(`Operation cancelled.`,`AbortError`);return e(`repair_mesh`,u,{headers:{"x-simplicit-job":String(r),"x-simplicit-repair-detail":t}})});d.finally(()=>l.then(e=>e?.())).catch(()=>{}),d.then(e=>c(a,tc(e))).catch(e=>c(o,e instanceof Error?e:Error(String(e))))}),cancel:i}}function tc(e){let t=e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer??e,e.byteOffset??0,e.byteLength),n=new DataView(t.buffer,t.byteOffset,4).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),i=Math.ceil((4+n)/4)*4;return{positions:new Float32Array(t.slice(i).buffer),report:r}}function nc(e){let t=Ks++;return{promise:Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:n})=>n(`analyze_surface`,e,{headers:{"x-simplicit-job":String(t)}})),cancel:()=>{Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`cancel_build`,{id:t})).catch(()=>{})}}}function rc(e){return JSON.stringify(l(e))}function ic(e,t=50){let n=[l(e)],r=0;return{get canUndo(){return r>0},get canRedo(){return r<n.length-1},reset(e){n=[l(e)],r=0},record(e){let i=l(e);JSON.stringify(n[r])!==JSON.stringify(i)&&(n=n.slice(0,r+1),n.push(i),n.length>t&&n.shift(),r=n.length-1)},undo(){return this.canUndo?ue(n[--r]):void 0},redo(){return this.canRedo?ue(n[++r]):void 0}}}var ac;function oc(){return ac??=new Promise((e,t)=>{let n=indexedDB.open(`simplicit-autosave`,1);n.onupgradeneeded=()=>n.result.createObjectStore(`drafts`),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}).catch(e=>{throw ac=void 0,e}),ac}var sc=new WeakMap;function cc({source:e,settings:t,positions:n,script:r}){is({version:1,source:e,settings:t,...r?{script:r}:{}},n.length/9);let i=new Map;function a(e){sc.has(e)||sc.set(e,`asset:`+crypto.randomUUID());let t=sc.get(e);return i.set(t,e),t}let{faces:o,...s}=e,c={source:s,settings:t,positions:a(n)};return o&&(c.faces=a(o)),t.regions&&(c.settings={...t,regions:t.regions.map(e=>e.shape===`mesh`?{...e,positions:a(e.positions)}:e)}),r&&(c.script=r),c.keys=[...i.keys()],{draft:c,assets:i}}function lc(e,t){function n(e){let n=t.get(e);if(!n)throw Error(`Missing draft geometry.`);return sc.set(n,e),n}let r=n(e.positions);if(!(r instanceof Float32Array)||!r.length||r.length%9)throw Error(`Invalid draft geometry.`);let i={...e.source};e.faces&&(i.faces=n(e.faces));let a={...e.settings};a.regions&&=a.regions.map(e=>e.shape===`mesh`?{...e,positions:n(e.positions)}:e);let o=e.script;return is({version:1,source:i,settings:a,...o?{script:o}:{}},r.length/9),{source:i,settings:a,positions:r,...o?{script:o}:{}}}async function uc(e,t){let n=await oc();return new Promise((r,i)=>{let a=n.transaction(`drafts`,e),o=a.objectStore(`drafts`),s=o.get(`current`),c;s.onsuccess=()=>{try{c=t(o,s.result)}catch(e){a.abort(),i(e)}},a.oncomplete=()=>r(c),a.onabort=()=>i(a.error??Error(`Autosave transaction aborted.`))})}async function dc(){let{draft:e,assets:t}=await uc(`readonly`,(e,t)=>{let n=new Map;if(t&&!(t instanceof ArrayBuffer))for(let r of t.keys){let t=e.get(r);t.onsuccess=()=>n.set(r,t.result)}return{draft:t,assets:n}});if(e)return e instanceof ArrayBuffer?cs(e):lc(e,t)}function fc(e){let{draft:t,assets:n}=cc(e);return uc(`readwrite`,(e,r)=>{let i=new Set(r?.keys);for(let t of i)n.has(t)||e.delete(t);for(let[t,r]of n)i.has(t)||e.put(r,t);e.put(t,`current`)})}function pc(e,t,n=150){let r,i=!1,a,o=0;async function s(){if(clearTimeout(r),r=void 0,i||!a)return;i=!0;let n=o,c=a;a=void 0;try{await e(c),n===o&&t(`Draft saved on this device`)}catch{n===o&&t(`Current draft could not be saved`)}finally{i=!1,a&&!r&&s()}}function c(e){o++,clearTimeout(r),a=e,t(`Saving draft…`),r=setTimeout(s,n)}return{schedule:c,flush:s}}var mc={draft:1.6,balanced:1,fine:.5},hc=e=>Number.isFinite(e)&&Number.isFinite(Math.fround(e))&&Math.fround(e)>0;function gc({dimensionsMm:e,cellMm:t,wallMm:n,phaseCycles:r=[0,0,0],quality:i}){if(e?.length!==3||!e.every(e=>hc(e)&&hc(Math.fround(e)/2))||!hc(t)||!hc(Math.fround(n)/2)||Math.fround(n)>=Math.fround(t)||!Number.isFinite(Math.fround(2*Math.PI/t))||r?.length!==3||!r.every(e=>Number.isFinite(e)&&Math.abs(e)<=1)||!Object.hasOwn(mc,i))throw Error(`Use positive dimensions, cell size and wall thickness representable in Float32, with a wall thinner than the cell.`);return{schema:1,type:`gyroid-sheet`,units:`millimeter`,dimensionsMm:[...e],cellMm:t,wallMm:n,phaseCycles:[...r],clipping:{type:`centered-box`,latticeAnchor:`box-minimum`},quality:i}}function _c({dimensionsMm:e}){return{min:e.map(e=>-e/2),max:e.map(e=>e/2)}}var R=e=>document.getElementById(e),vc=12e4,yc=`This operation has been running for two minutes. It is still running and can be cancelled.`;function bc({viewer:e,download:t,appVersion:n,onEnter:r,onLeave:i}){let a=R(`geometry-backend`),o=R(`fidget-form`);a.value=`legacy`;let s,c,l,u,d=!1,f,p;function m(e){return gc({dimensionsMm:[`x`,`y`,`z`].map(e=>R(`fidget-${e}`).valueAsNumber),cellMm:R(`fidget-cell`).valueAsNumber,wallMm:R(`fidget-wall`).valueAsNumber,quality:e})}function h(e,t=!1){let n=R(`fidget-status`);n.textContent=t?`Error · ${e}`:e,n.classList.toggle(`warning`,t)}let g=new Set;function _(e){e&&g.add(e);let t=R(`fidget-workload-warning`);t.textContent=[...g].join(` `),t.hidden=!g.size}function v(){let e=!!u;a.disabled=e;for(let t of o.querySelectorAll(`input, select`))t.disabled=e;for(let t of[`fidget-generate`,`fidget-build-export`,`fidget-export-quality`,`fidget-format`])R(t).disabled=e;R(`fidget-cancel`).hidden=!u,R(`fidget-export`).disabled=e||!l||d,R(`fidget-report`).disabled=e||!l,R(`fidget-variant`).disabled=e||d||!c,R(`fidget-variant`).options[1].disabled=!c,R(`fidget-project-box`).disabled=e||d||!!c||s?.report.validation.repair.status!==`available`}function y(e){let{boundsMm:t,checks:n,triangles:r,vertices:i,topology:a,repair:o}=e.validation;R(`fidget-mesh-info`).textContent=`${e.definition.quality} · ${e.extractor} · ${o.applied?`Box-projected mesh`:`Raw mesh`}`;let s=[[`Vertices / triangles`,`${i.toLocaleString()} / ${r.toLocaleString()}`],[`Mesh envelope`,`${t.max.map((e,n)=>+(e-t.min[n]).toFixed(3)).join(` × `)} mm`],[`Surface components`,a.surfaceComponents.toLocaleString()],...Number.isInteger(e.parameters.depth)?[[`Octree depth`,e.parameters.depth]]:[],[`Finest sampling cell`,`${e.parameters.spacingMm.toPrecision(3)} mm`],[`Generation`,`${(e.timings.initializationMs+e.timings.fieldMs+e.timings.extractionMs).toFixed(0)} ms`],[`Validation`,`${e.timings.validationMs.toFixed(0)} ms`],[`Repair`,o.applied?`Box-bound projection applied`:`None applied`],...n.map(e=>[e.name,`${e.status===`passed`?`Passed`:`Warning`}${e.detail?` · ${e.detail}`:``}${e.count===void 0?``:` · ${e.count}`}`])];R(`fidget-checks`).replaceChildren(...s.map(([e,t])=>{let n=document.createElement(`div`),r=document.createElement(`dt`);r.textContent=e;let i=document.createElement(`dd`);return i.textContent=t,n.append(r,i),n}))}function b(){let e=l?.report.validation.repair,t=e?.status===`over-limit`,n=R(`fidget-projection-warning`),r=e?.limitMm.toFixed(2),i=e?.requiredDisplacementMm.toPrecision(4),a=t?`Projection refused · ${i} mm required, ${r} mm limit. Raw mesh extends beyond the box.`:``;n.textContent=a,n.hidden=!t;let o=R(`fidget-projection-info`);o.classList.toggle(`warning`,t),o.textContent=a||(e?.applied?`Projection moved ${e.movedVertices.toLocaleString()} vertices up to ${i} mm. Limit ${r} mm.`:e?.status===`available`?`${i} mm maximum movement required. Limit ${r} mm.`:e?.status===`not-needed`?`The raw mesh is within the box.`:`Projection moves vertices by at most 0.10 mm.`);let s=R(`fidget-export-selection`);s.classList.toggle(`warning`,t),s.textContent=t?`Export will contain the raw mesh outside the requested box. Projection was refused at ${i} mm (limit ${r} mm).`:e?`${e.applied?`Box-projected`:`Raw`} mesh selected for export.`:``,R(`fidget-export`).textContent=t?`Export Raw Mesh Anyway (Experimental)`:`Export Anyway (Experimental)`}function x(t){l=t===`projected`?c:s,f=void 0;let{mesh:n,report:r}=l;R(`fidget-variant`).value=t,e?.setExperimental(_c(r.definition),n),R(`lattice-view`).click();let i=r.purpose===`export`?`EXPORT MESH`:`PREVIEW`;R(`result-badge`).textContent=`FIDGET ${i} · ${t.toUpperCase()}`,R(`result-badge`).classList.remove(`stale`),y(r),b(),h(`Selected ${r.validation.triangles.toLocaleString()} triangles. Review the quality report before export.`)}async function S(e,t){if(u)return;let n;try{n=fn(new Worker(new URL(new URL(`fidget.worker-uHu8Yqj3.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),e,{onProgress:({stage:e,warning:t})=>{t&&_(t),e&&h(e)},read(e){if(e.type===`error`)throw Error(e.message);return e}}),u=n,v();let r=setTimeout(()=>_(yc),vc);try{t(await n.promise)}finally{clearTimeout(r),g.delete(yc),_()}}catch(e){e.name===`AbortError`?h(`Operation cancelled.`):h(e.message,!0)}finally{u===n&&(u=void 0),v()}}function C(e,t){if(!o.reportValidity())return;let r;try{r=m(e)}catch(e){h(e.message,!0);return}g.clear(),_(),h(`Starting geometry worker…`);let i=new URL(`vendor/fidget/simplicit_fidget.js`,document.baseURI).href;S({type:`generate`,definition:r,glueUrl:i},({mesh:e,report:r})=>{let{extractor:i,frame:a,parameters:o}=e;s={mesh:e,report:{...r,appVersion:n,extractor:i,frame:a,parameters:o,purpose:t,variant:`raw`}},c=void 0,d=!1,x(`raw`)})}a.addEventListener(`change`,()=>{let t=a.value===`fidget`;for(let e of[`legacy-controls`,`legacy-inspector`])R(e).hidden=t;for(let e of[`fidget-form`,`fidget-inspector`])R(e).hidden=!t;if(t){p=document.querySelector(`[data-view].active`),r();let t=[`x`,`y`,`z`].map(e=>R(`fidget-${e}`).valueAsNumber);e?.setExperimental(_c({dimensionsMm:t.every(e=>e>0&&Number.isFinite(Math.fround(e)))?t:[30,30,30]})),R(`lattice-view`).click()}else s=c=l=void 0,d=!1,f=void 0,R(`fidget-variant`).value=`raw`,b(),e?.setExperimental(),i(),p?.click(),R(`fidget-mesh-info`).textContent=`Generate a gyroid to see its quality report.`,R(`fidget-checks`).replaceChildren(),g.clear(),_(),h(``);v()}),o.addEventListener(`input`,()=>{l&&(d=!0,R(`result-badge`).textContent=`SETTINGS CHANGED`,R(`result-badge`).classList.add(`stale`),h(`Generate to preview and export the edited geometry.`),v())}),o.addEventListener(`submit`,e=>{e.preventDefault(),C(R(`fidget-quality`).value,`preview`)}),R(`fidget-build-export`).addEventListener(`click`,()=>C(R(`fidget-export-quality`).value,`export`)),R(`fidget-cancel`).addEventListener(`click`,()=>u?.cancel()),R(`fidget-variant`).addEventListener(`change`,e=>x(e.target.value)),R(`fidget-project-box`).addEventListener(`click`,()=>{if(!s||c||d||s.report.validation.repair.status!==`available`)return;let{mesh:e,report:t}=s;h(`Starting bounded box projection…`),S({type:`project-box`,mesh:e,definition:t.definition},({positions:n,validation:r,repairMs:i,validationMs:a})=>{let o={...t.timings,rawValidationMs:t.timings.validationMs,validationMs:a,repairMs:i,totalMs:t.timings.totalMs+i+a};c={mesh:{...e,positions:n},report:{...t,validation:r,timings:o,variant:`projected`}},R(`fidget-variant`).options[1].disabled=!1,x(`projected`)})}),R(`fidget-export`).addEventListener(`click`,()=>{if(!l||d)return;let e=R(`fidget-format`).value,{mesh:n,report:r}=l;h(`Preparing ${e.toUpperCase()}…`),S({type:`export`,format:e,mesh:n,report:r},({file:n,elapsedMs:i})=>{f={format:e,elapsedMs:i,bytes:n.byteLength},t(n,`gyroid-fidget-${r.definition.quality}-${r.variant}.${e}`,e===`stl`?`model/stl`:`model/3mf`),h(`Exported ${r.variant} mesh as ${e.toUpperCase()} in ${i.toFixed(0)} ms.`)})}),R(`fidget-report`).addEventListener(`click`,()=>{l&&t(JSON.stringify({...l.report,...f?{lastExport:f}:{}},null,2),`gyroid-fidget-quality.json`,`application/json`)})}var xc=[[`Sheet cells`,[...C,`honeycomb`]],[`Strut cells`,Object.keys(pe)],[`Stochastic lattices`,i],[`Source mesh lattices`,[`surface-edge`,`surface-dual`]],[`Custom cells`,[`custom-face`,`custom-solid`,`custom`]]];function Sc(e){let t=ge(e),n=he(e),r=!t&&!n,i=e===`custom-solid`,a=S(e),o=Object.hasOwn(pe,e)||e===`custom`;return{stochastic:t,surface:n,periodic:r,solid:i,tpms:a,strut:o,conformal:a||o,variation:r&&!i,regions:r,thickness:!i&&!t}}function Cc(e,t,n){let r=[];for(let i=0;i+8<e.length;i+=9){let a=[e[i],e[i+1],e[i+2]],o=[e[i+3],e[i+4],e[i+5]],s=[e[i+6],e[i+7],e[i+8]],c=[0,1,2].map(e=>o[e]-a[e]),l=[0,1,2].map(e=>s[e]-a[e]),u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=Math.hypot(...u);if(!(d>0)||u[2]*t/d<.9)continue;let f=d/2,p=Math.min(64,Math.max(1,Math.ceil(Math.sqrt(f)/n)));for(let e=0;e<=p;e++)for(let t=0;e+t<=p;t++){let n=e/p,i=t/p;r.push([0,1,2].map(e=>a[e]+n*c[e]+i*l[e]))}}return r}function wc(e){let t=e.radialThickness?.target===`shell`?e.radialThickness:void 0,n=e.shellBlend??0;if(!t)return e.shell+n;let r=Math.max(e.shell,t.outer??0,t.minimum??0);return Math.max(t.minimum??0,Math.min(t.maximum??1/0,r))+n}function Tc(e,t,{diameter:n=2.5,shell:r,perSide:i=1,sides:a=[`bottom`,`top`],field:o,inside:s}){if(!(n>0)||!(r>0)||!Number.isInteger(i)||i<1)throw Error(`Drain holes need a positive diameter, a shell, and at least one hole.`);let c=n/2,l=[0,1,2].map(e=>(t.min[e]+t.max[e])/2),u=[],d=[];for(let t of a){let a=t===`top`?1:-1,f=-a,p=[];for(let t of Cc(e,a,n/4)){let e=t[2]+f*r/2,n=c+r+.1*c,i=s(t[0],t[1],e);for(let r=0;i&&r<8;r++){let a=r*Math.PI/4;i=s(t[0]+n*Math.cos(a),t[1]+n*Math.sin(a),e)}if(!i)continue;if(!o){p.push({point:t,open:null});continue}let a=t[2]+f*(r+c/2),l=o(t[0],t[1],a);for(let e=0;e<8;e++){let n=e*Math.PI/4;l=Math.min(l,o(t[0]+c*Math.cos(n),t[1]+c*Math.sin(n),a))}p.push({point:t,open:l})}if(!p.length)continue;o&&p.sort((e,t)=>t.open-e.open);let m=[];for(let e=0;e<i;e++){let t=p.filter(({point:e})=>m.every(t=>Math.hypot(e[0]-t.point[0],e[1]-t.point[1])>2*n));if(!t.length)break;let r=t.filter(({open:e})=>e>0),i=r.length?r:t,a=e===0?i[0]:i.reduce((e,t)=>{let n=Math.min(...m.map(e=>Math.hypot(t.point[0]-e.point[0],t.point[1]-e.point[1])));return n>e.spread?{item:t,spread:n}:e},{item:i[0],spread:-1/0}).item;m.push(a)}for(let{point:e,open:i}of m){let a=2*(r+c);u.push({shape:`cylinder`,mode:`exclude`,center:e.map((e,t)=>e-l[t]),size:[n,a]}),d.push({side:t,point:e,betweenStruts:i===null?null:i>0})}}return{regions:u,holes:d}}var Ec={surface:`Distance from the part surface`,point:`Distance from a point`,line:`Distance from a line`,axis:`Position along an axis`,data:`Imported data (for example stress)`},Dc={surface:[`Change starts at (mm from surface)`,`Change ends at (mm from surface)`],point:[`Change starts at (mm from point)`,`Change ends at (mm from point)`],line:[`Change starts at (mm from line)`,`Change ends at (mm from line)`],axis:[`Change starts at (mm from low side)`,`Change ends at (mm from low side)`],data:[`Change starts at value`,`Change ends at value`]},Oc=e=>Number.isFinite(e)?Number(e.toPrecision(4)).toString():`—`;function kc({$:e,partSize:t,sourceCenter:n,onChange:r,onError:i}){let o=e(`field-layers`),s=!1;function c(e,t){return[...e.querySelectorAll(`[data-${t}]`)].map(e=>e.valueAsNumber)}function l(e){let t=e.querySelector(`[data-source]`).value,n=(t,n)=>{let r=e.querySelector(t);r.hidden=!n;for(let e of r.querySelectorAll(`input, select, button`))e.disabled=s||!n};n(`[data-point-fields]`,t===`point`||t===`line`),n(`[data-end-fields]`,t===`line`),n(`[data-axis-field]`,t===`axis`),n(`[data-data-fields]`,t===`data`),e.querySelector(`[data-point-fields] legend, [data-point-fields] .micro`).textContent=t===`line`?`Line start, mm from the part centre`:`Point, mm from the part centre`;let[r,i]=Dc[t];e.querySelector(`[data-from-label]`).textContent=r,e.querySelector(`[data-to-label]`).textContent=i;let a=[...o.children].indexOf(e);e.querySelector(`legend`).textContent=`Field ${a+1}`,n(`[data-combine-field]`,a>0);for(let t of e.querySelectorAll(`[data-source], [data-from], [data-to], [data-start], [data-end-thickness], [data-curve], [data-remove]`))t.disabled=s;let c=e.querySelector(`[data-data-status]`);c.textContent=e.data?`${e.data.name}: ${e.data.count.toLocaleString(`en-US`)} points, values ${Oc(e.data.valueRange[0])} to ${Oc(e.data.valueRange[1])}`:`No data loaded. Use a CSV with X, Y, Z and a value per row, in the part’s own coordinates.`}function u(){for(let e of o.children)l(e);e(`add-field`).disabled=s||o.children.length>=8}function d(e){let a=document.createElement(`fieldset`);a.className=`field-layer`,a.innerHTML=`<legend>Field</legend>
      <label class="field"><span>Measures</span><select data-source>${Object.entries(Ec).map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}</select></label>
      <label class="field" data-axis-field><span>Axis</span><select data-axis><option value="x">X</option><option value="y">Y</option><option value="z">Z</option></select></label>
      <div data-point-fields><p class="micro"></p><div class="triple-fields">${[`X`,`Y`,`Z`].map(e=>`<label class="field"><span>${e}</span><input data-point type="number" step="any" required></label>`).join(``)}</div></div>
      <div data-end-fields><p class="micro">Line end, mm from the part centre</p><div class="triple-fields">${[`X`,`Y`,`Z`].map(e=>`<label class="field"><span>${e}</span><input data-line-end type="number" step="any" required></label>`).join(``)}</div></div>
      <div data-data-fields>
        <div class="paired-fields">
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
      <button type="button" class="quiet" data-remove>Remove field</button>`;let s=a.querySelector(`[data-source]`);if(s.value=e.source??`surface`,a.querySelector(`[data-axis]`).value=e.axis??`z`,a.querySelectorAll(`[data-point]`).forEach((t,n)=>{t.value=e.point?.[n]??0}),a.querySelectorAll(`[data-line-end]`).forEach((t,n)=>{t.value=e.end?.[n]??[0,0,10][n]}),a.querySelector(`[data-from]`).value=e.range?.[0]??0,a.querySelector(`[data-to]`).value=e.range?.[1]??5,a.querySelector(`[data-start]`).value=e.thickness?.[0]??1.5,a.querySelector(`[data-end-thickness]`).value=e.thickness?.[1]??.8,a.querySelector(`[data-curve]`).value=e.curve??`linear`,a.querySelector(`[data-combine]`).value=e.combine??`max`,e.data){let{sourceCenter:t,...n}=e.data;a.data=n}s.addEventListener(`change`,()=>{let e=t(),n=a.querySelector(`[data-from]`),r=a.querySelector(`[data-to]`);if(s.value===`axis`){let t=`xyz`.indexOf(a.querySelector(`[data-axis]`).value);n.value=0,r.value=Oc(e?.[t]??20)}else s.value===`data`&&a.data?[n.value,r.value]=a.data.valueRange.map(Oc):s.value!==`data`&&(n.value=0,r.value=Oc(Math.max(1,Math.min(...e??[20,20,20])/4)));l(a)}),a.querySelector(`[data-axis]`).addEventListener(`change`,()=>{let e=`xyz`.indexOf(a.querySelector(`[data-axis]`).value),n=t();n&&(a.querySelector(`[data-to]`).value=Oc(n[e]))});let c=a.querySelector(`[data-file]`);a.querySelector(`[data-import]`).addEventListener(`click`,()=>c.click()),c.addEventListener(`change`,async()=>{let e=c.files[0];if(c.value=``,e)try{if(!n())throw Error(`Load the part before importing data in its coordinates.`);a.data=g(await e.text(),a.querySelector(`[data-units]`).value),[a.querySelector(`[data-from]`).value,a.querySelector(`[data-to]`).value]=a.data.valueRange.map(Oc),l(a),r()}catch(e){i(e.message)}}),a.querySelector(`[data-remove]`).addEventListener(`click`,()=>{a.remove(),u(),r()}),o.append(a),l(a)}function f(){let e=!o.children.length,n=t();d(e?{source:`surface`,range:[0,Oc(Math.max(1,Math.min(...n??[20,20,20])/4))],thickness:[1.5,.8]}:{source:`axis`,axis:`z`,range:[0,Oc(n?.[2]??20)],thickness:[1.2,.8],combine:`max`})}return e(`add-field`).addEventListener(`click`,()=>{f(),u(),r()}),{read(){if(!e(`fields-enabled`).checked||!o.children.length)return;let t=e(`field-maximum`).value;return{minimum:e(`field-minimum`).value===``?a:e(`field-minimum`).valueAsNumber,...t===``?{}:{maximum:e(`field-maximum`).valueAsNumber},layers:[...o.children].map((e,t)=>{let r=e.querySelector(`[data-source]`).value,i=n();return{source:r,...r===`axis`?{axis:e.querySelector(`[data-axis]`).value}:{},...r===`point`||r===`line`?{point:c(e,`point`)}:{},...r===`line`?{end:c(e,`line-end`)}:{},...r===`data`?{data:e.data?{...e.data,...i?{sourceCenter:i}:{}}:null}:{},range:[e.querySelector(`[data-from]`).valueAsNumber,e.querySelector(`[data-to]`).valueAsNumber],thickness:[e.querySelector(`[data-start]`).valueAsNumber,e.querySelector(`[data-end-thickness]`).valueAsNumber],curve:e.querySelector(`[data-curve]`).value,...t?{combine:e.querySelector(`[data-combine]`).value}:{}}})}},restore(t){o.replaceChildren(),e(`fields-enabled`).checked=!!t,e(`field-minimum`).value=t?.minimum??.1,e(`field-maximum`).value=t?.maximum??``;for(let e of t?.layers??[])d(e);u()},sync(t,n){s=t,e(`fields-enabled`).disabled=s||!n,e(`field-stack`).hidden=!n||!e(`fields-enabled`).checked;for(let t of[`field-minimum`,`field-maximum`,`preview-field`])e(t).disabled=s||e(`field-stack`).hidden;if(u(),e(`field-stack`).hidden)for(let e of o.querySelectorAll(`input, select, button`))e.disabled=!0;e(`add-field`).disabled||=e(`field-stack`).hidden},ensureLayer(){o.children.length||f()}}}function Ac(e,t,n){let r=new Set(n),i=0;for(let e of t)r.has(e)&&i++;let a=new Float32Array(9*i),o=0;for(let n=0;n<t.length;n++)r.has(t[n])&&(a.set(e.subarray(9*n,9*n+9),o),o+=9);return a}var jc=25e4;function Mc(e){let t=Math.max(...e.max.map((t,n)=>t-e.min[n]));return Number((t/8).toPrecision(2))}function Nc(e,{study:t,groups:n}){let r=null,i=null;e.probes.forEach((e,n)=>{if(!e)return;let a=Math.hypot(...e.displacement);(!r||a>r.size)&&(r={size:a,displacement:e.displacement,point:[0,1,2].map(e=>t.probes[3*n+e])}),(i===null||e.vonMises>i)&&(i=e.vonMises)});let a=new Set(n.supports),o=[0,0,0];for(let{face:t,force:n}of e.reactions)a.has(t)&&n.forEach((e,t)=>{o[t]+=e});return{compliance:e.loadWork,strainEnergy:e.strainEnergy,largest:r,largestStress:i,reaction:o,probed:e.probes.filter(Boolean).length,probes:e.probes.length}}function Pc({probed:e,probes:t}){return e?null:t?`No sample point landed inside the part, so it cannot be coloured by displacement. Check that its surface is closed and its triangles face outward.`:`The part has more than ${jc.toLocaleString(`en-US`)} vertices, too many to colour by displacement.`}var Fc=[[.16,.2,.5],[.13,.55,.6],[.35,.75,.38],[.98,.86,.25]];function Ic(e,t){let n=e.probes.map(e=>e?Math.hypot(...e.displacement):-1),r=0;for(let e of n)e>r&&(r=e);r||=1;let i=new Float32Array(3*t.length);for(let e=0;e<t.length;e++){let a=t[e]<0?-1:n[t[e]],o=[.55,.55,.55];if(a>=0){let e=Math.min(1,a/r)*(Fc.length-1),t=Math.min(Fc.length-2,Math.floor(e)),n=e-t;o=Fc[t].map((e,r)=>e+n*(Fc[t+1][r]-e))}i.set(o,3*e)}return{colors:i,largest:r}}var Lc=new TextEncoder,Rc=new TextDecoder;function zc(e){let t=Float64Array.from(e.positions),n=Uint32Array.from(e.triangles),r=Uint32Array.from(e.faces),i=Float64Array.from(Array.isArray(e.probes)?e.probes.flat():e.probes??[]);if(t.length%3||n.length%3||i.length%3)throw Error(`Positions, triangles and probes come in threes.`);if(r.length!==n.length/3)throw Error(`Every triangle needs a face tag.`);let a=Lc.encode(JSON.stringify({vertexCount:t.length/3,triangleCount:r.length,probeCount:i.length/3,youngsModulus:e.youngsModulus,poissonRatio:e.poissonRatio,supports:e.supports,loads:e.loads,cellSize:e.cellSize,degree:e.degree??3})),o=Math.ceil((12+a.length)/8)*8,s=new Uint8Array(o+8*(t.length+i.length)+4*(n.length+r.length)),c=new DataView(s.buffer);s.set(Lc.encode(`SFCM`),0),c.setUint32(4,1,!0),c.setUint32(8,a.length,!0),s.set(a,12);let l=o;for(let e of t)c.setFloat64(l,e,!0),l+=8;for(let e of i)c.setFloat64(l,e,!0),l+=8;for(let e of n)c.setUint32(l,e,!0),l+=4;for(let e of r)c.setUint32(l,e,!0),l+=4;return s}function Bc(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);if(t.length<8||Rc.decode(t.subarray(0,4))!==`SFCR`)throw Error(`The surface analysis sent an unreadable answer.`);let n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=n.getUint32(4,!0),i=Math.ceil((8+r)/8)*8;if(i>t.length)throw Error(`The surface analysis answer is truncated.`);let a;try{a=JSON.parse(Rc.decode(t.subarray(8,8+r)))}catch{throw Error(`The surface analysis sent an unreadable answer.`)}let o=a?.probeCount??0;if(!Number.isInteger(o)||o<0)throw Error(`The surface analysis sent an unreadable answer.`);if(t.length<i+32*o)throw Error(`The surface analysis answer is truncated.`);if(t.length>i+32*o)throw Error(`The surface analysis sent an unreadable answer.`);let s=[];for(let e=0;e<o;e++){let t=i+32*e,r=[0,1,2,3].map(e=>n.getFloat64(t+8*e,!0));s.push(Number.isNaN(r[3])?null:{displacement:r.slice(0,3),vonMises:r[3]})}return{...a,probes:s}}async function Vc(e,{signal:t,runNative:n}={}){let r=n??(Rs()?nc:null);if(!r)throw Error(`Surface analysis needs the desktop app: it runs in the native engine.`);let i=r(zc(e)),a=()=>i.cancel();t?.aborted&&a(),t?.addEventListener(`abort`,a,{once:!0});try{return Bc(await i.promise)}finally{t?.removeEventListener(`abort`,a)}}var Hc=5217279,Uc=0xff9a3c,Wc=e=>e.toLocaleString(void 0,{maximumSignificantDigits:4});function Gc({$:e,viewer:t,part:n,runWorker:r,showNotice:i,clearNotice:a,stopOtherPicks:o}){let s=null,c=null,l=null,u=null,d=0,f=0,p=new Set,m=new Set,h=null,g=null,_=null,v=!1,y=!1,b=t=>{e(`stiffness-status`).textContent=t},x=()=>Rs()||!!globalThis.simplicitDiagnostics?.surfaceAnalysis;function S(){g?.abort(),s=n()?.positions??null,d++,c=null,l=null,u=null,p=new Set,m=new Set,_=null,v=!1,T(),t()?.setAnalysisFaces(),t()?.setSourceColors();let r=n();e(`stiffness-angle-field`).hidden=!!r?.stepFaces?.length,e(`stiffness-cell`).placeholder=r?`${Mc(r.bounds)} (suggested)`:``,e(`stiffness-desktop-note`).hidden=x(),b(``),w()}function C(){let t=n();if(!t)return Promise.reject(Error(`Open a part first.`));if(t.positions!==s&&S(),c)return Promise.resolve(c);if(!l){let i=d,a=Number(e(`stiffness-angle`).value);u=a,l=r({type:`segment-faces`,positions:t.positions,featureAngle:a,ranges:t.stepFaces?.length?t.stepFaces.map(({first:e,last:t})=>({first:e,last:t})):void 0}).then(({tags:e,faces:r})=>{if(n()?.positions!==t.positions)throw Error(`The part changed.`);return i===d?(c={tags:e,faces:r},c):C()},e=>{throw i===d&&(l=null),e})}return l}function w(){let r=e=>`${e.size} face${e.size===1?``:`s`}`;e(`stiffness-faces`).textContent=p.size||m.size?`Held by ${r(p)}, loaded on ${r(m)}.`:`No faces chosen. Choose the faces the part is held by, then the faces the force acts on.`,e(`stiffness-clear`).hidden=!p.size&&!m.size;let i=n();!c||!i||v?t()?.setAnalysisFaces():t()?.setAnalysisFaces([{positions:Ac(i.positions,c.tags,[...p]),color:Hc},{positions:Ac(i.positions,c.tags,[...m]),color:Uc}])}function T(){if(f++,h){for(let t of[`stiffness-hold`,`stiffness-load`])e(t).setAttribute(`aria-pressed`,`false`);e(`stiffness-hold`).textContent=`Choose held faces`,e(`stiffness-load`).textContent=`Choose loaded faces`,h=null,t()?.setAnchorPick(null)}}async function E(r,s=``){let l=e(r===`held`?`stiffness-hold`:`stiffness-load`),u=h===r;if(o(),a(),u||!t()||!n())return;let d=f;b(`Finding faces…`);let g;try{g=await C()}catch(e){d===f&&b(e.message);return}d===f&&(b(s),v&&(v=!1,k()),h=r,l.setAttribute(`aria-pressed`,`true`),l.textContent=`Done choosing`,document.querySelector(`[data-view="source"]`)?.click(),i(`Click faces to ${r===`held`?`hold the part by`:`load`}; click again to remove one. The part has ${g.faces.length} face${g.faces.length===1?``:`s`}. Press Done or Escape to finish.`),t().setAnchorPick((e,t)=>{let n=c?.tags[t];if(n===void 0)return;let[i,a]=r===`held`?[p,m]:[m,p];a.has(n)?b(r===`held`?`That face carries the force. Remove it from the loaded faces first.`:`That face holds the part. Remove it from the held faces first.`):(b(``),i.has(n)?i.delete(n):i.add(n),w())}))}function D(){let t=t=>Number(e(t).value),r=n(),i=e(`stiffness-cell`).value===``?Mc(r.bounds):t(`stiffness-cell`);return{youngsModulus:t(`stiffness-modulus`),poissonRatio:t(`stiffness-poisson`),force:[`x`,`y`,`z`].map(e=>t(`stiffness-force-${e}`)),cellSize:i,degree:t(`stiffness-degree`)}}async function O(){if(g||y)return;o();let t=n();if(!t)return;if(!x()){b(`The stiffness check runs in the desktop app: its finite cell solver is native code.`);return}if(t.report?.openEdges||t.report?.nonManifoldEdges){b(`The part must be one closed surface to analyse. Use Repair mesh first.`);return}let i=D(),a=new AbortController;g=a,e(`stiffness-run`).disabled=!0,e(`stiffness-cancel`).hidden=!1;let s=performance.now(),c=e=>{n()?.positions===t.positions&&b(e)};try{c(`Preparing the analysis…`);let e=await C(),n=await r({type:`surface-study`,positions:t.positions,segmentation:{tags:e.tags,faces:e.faces},options:{youngsModulus:i.youngsModulus,poissonRatio:i.poissonRatio,cellSize:i.cellSize,degree:i.degree,supports:p.size?[{faces:[...p]}]:[],loads:m.size?[{faces:[...m],force:i.force}]:[]}});if(a.signal.aborted){c(`Analysis cancelled.`);return}c(`Analysing with ${i.cellSize} mm cells at degree ${i.degree}…`);let o=globalThis.simplicitDiagnostics?.surfaceAnalysis,l=await Vc(n.study,{signal:a.signal,runNative:o});if(l.status===`cancelled`||a.signal.aborted){c(`Analysis cancelled.`);return}if(l.status!==`solved`){c(l.message??`The analysis failed.`);return}let u=Nc(l,n),d=Math.hypot(...i.force),f=u.reaction.map(e=>Math.abs(e)<1e-6*d?0:e),h=(performance.now()-s)/1e3;c(`${u.largest?`Largest displacement ${Wc(u.largest.size)} mm.`:Pc(u)} Compliance ${Wc(u.compliance)} N·mm. Support reaction (${f.map(Wc).join(`, `)}) N. ${Wc(l.stats.unknowns)} unknowns, ${h.toFixed(1)} s.`),_=u.largest?Ic(l,n.corners):null,v=!!_,k()}catch(e){c(a.signal.aborted?`Analysis cancelled.`:e.message)}finally{g===a&&(g=null),e(`stiffness-run`).disabled=y||!!g,e(`stiffness-cancel`).hidden=!g}}function k(){e(`stiffness-colors`).hidden=!_,e(`stiffness-colors`).setAttribute(`aria-pressed`,String(v)),e(`stiffness-colors`).textContent=v?`Hide displacement colours`:`Show displacement colours`,e(`stiffness-legend`).hidden=!v,_&&(e(`stiffness-legend-max`).textContent=`${Wc(_.largest)} mm`),t()?.setSourceColors(v?_.colors:void 0),w(),v&&document.querySelector(`[data-view="source"]`)?.click()}return e(`stiffness-hold`).addEventListener(`click`,()=>E(`held`)),e(`stiffness-load`).addEventListener(`click`,()=>E(`loaded`)),e(`stiffness-clear`).addEventListener(`click`,()=>{p=new Set,m=new Set,w()}),e(`stiffness-run`).addEventListener(`click`,O),e(`stiffness-cancel`).addEventListener(`click`,()=>g?.abort()),e(`stiffness-colors`).addEventListener(`click`,()=>{v=!v,k()}),e(`stiffness-angle`).addEventListener(`change`,()=>{let t=Number(e(`stiffness-angle`).value);if(t===u)return;u=t;let n=p.size||m.size,r=h;d++,c=null,l=null,p=new Set,m=new Set,w();let i=n?`The face angle changed, so the chosen faces were cleared. Choose them again.`:``;r?(T(),E(r,i)):b(i)}),e(`stiffness-degree`).value=`3`,{partChanged:S,stopPicking:T,picking:()=>!!h,setBusy(t){y=t;for(let n of[`stiffness-hold`,`stiffness-load`,`stiffness-clear`])e(n).disabled=t;e(`stiffness-run`).disabled=t||!!g}}}var z=class extends Error{constructor(e,t,n){super(t),this.type=e,this.line=n}describe(){return`${this.line?`Line ${this.line}: `:``}${this.type}: ${this.message}`}},Kc=new Set([`class`,`try`,`except`,`finally`,`with`,`yield`,`async`,`await`,`nonlocal`,`del`]),qc=new Set([`False`,`None`,`True`,`and`,`as`,`assert`,`break`,`continue`,`def`,`elif`,`else`,`for`,`from`,`global`,`if`,`import`,`in`,`is`,`lambda`,`not`,`or`,`pass`,`raise`,`return`,`while`,...Kc]),Jc=`**= //= ... == != <= >= ** // += -= *= /= %= -> + - * / % < > = ( ) [ ] { } , : . ; @ & | ^ ~`.split(` `);function Yc(e){let t=[],n=[0],r=0,i=1,a=0,o=!0,s=(e,n,r)=>t.push({type:e,value:n,line:i,...r}),c=e=>{throw new z(`SyntaxError`,e,i)};for(;r<e.length;){if(o&&a===0){let t=0,a=r;for(;a<e.length;a++)if(e[a]===` `)t++;else if(e[a]===`	`)t=(Math.floor(t/4)+1)*4;else if(e[a]!==`\r`&&e[a]!==`\f`)break;if(a>=e.length||e[a]===`
`||e[a]===`#`){for(;a<e.length&&e[a]!==`
`;)a++;r=a+1,i++;continue}if(r=a,o=!1,t>n.at(-1))n.push(t),s(`INDENT`);else{for(;t<n.at(-1);)n.pop(),s(`DEDENT`);t!==n.at(-1)&&c(`the indentation does not match any outer block`)}}let l=e[r];if(l===`
`){a===0&&(t.length&&t.at(-1).type!==`NEWLINE`&&s(`NEWLINE`),o=!0),r++,i++;continue}if(l===` `||l===`	`||l===`\r`||l===`\f`){r++;continue}if(l===`#`){for(;r<e.length&&e[r]!==`
`;)r++;continue}if(l===`\\`&&(e[r+1]===`
`||e.startsWith(`\r
`,r+1))){r+=e[r+1]===`
`?2:3,i++;continue}let u=e.slice(r,r+400),d=/^(?:0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?)/.exec(u);if(d&&/[\d.]/.test(l)&&(l!==`.`||/\d/.test(e[r+1]??``))){let e=d[0].replaceAll(`_`,``),t=/^0[xX]/.test(e)?parseInt(e.slice(2),16):/^0[bB]/.test(e)?parseInt(e.slice(2),2):/^0[oO]/.test(e)?parseInt(e.slice(2),8):Number(e);Number.isFinite(t)||c(`invalid number ${d[0]}`),s(`NUMBER`,t),r+=d[0].length;continue}let f=/^([rRfF]{1,2})?(['"])/.exec(u);if(f&&(!f[1]||/^(?:[rR]|[fF]|[rR][fF]|[fF][rR])$/.test(f[1]))){let n=(f[1]??``).toLowerCase(),a=e.startsWith(f[2].repeat(3),r+(f[1]?.length??0))?f[2].repeat(3):f[2],o=i,s=r+(f[1]?.length??0)+a.length,l=``;for(;;){if(s>=e.length&&(i=o,c(`this string is never closed`)),e.startsWith(a,s)){s+=a.length;break}let t=e[s];if(t===`
`&&(a.length===1&&(i=o,c(`this string is never closed (end it on the same line, or use triple quotes)`)),i++),t===`\\`&&!n.includes(`r`)){let t=e[s+1],r={n:`
`,t:`	`,r:`\r`,"\\":`\\`,"'":`'`,'"':`"`,0:`\0`,a:`\x07`,b:`\b`,f:`\f`,v:`\v`};if(t===`
`){s+=2,i++;continue}if(t in r){l+=r[t],s+=2;continue}if(t===`x`&&/^[\da-fA-F]{2}$/.test(e.slice(s+2,s+4))){l+=String.fromCharCode(parseInt(e.slice(s+2,s+4),16)),s+=4;continue}if(t===`u`&&/^[\da-fA-F]{4}$/.test(e.slice(s+2,s+6))){l+=String.fromCharCode(parseInt(e.slice(s+2,s+6),16)),s+=6;continue}if(n.includes(`f`)&&(t===`{`||t===`}`)){l+=`\\`,s++;continue}}t===`\\`&&n.includes(`r`)&&e[s+1]===a[0]?(l+=t+e[s+1],s+=2):(l+=t,s++)}let u={type:n.includes(`f`)?`FSTRING`:`STRING`,value:l,line:o},d=t.at(-1);d&&(d.type===`STRING`||d.type===`FSTRING`)?d.type===`STRING`&&u.type===`STRING`?d.value+=l:(d.parts??=[[d.type,d.value]],d.parts.push([u.type,l]),d.type=`FSTRING`):t.push(u),r=s;continue}let p=/^[A-Za-z_À-￿][\wÀ-￿]*/.exec(u);if(p){s(qc.has(p[0])?`KEYWORD`:`NAME`,p[0]),r+=p[0].length;continue}let m=Jc.find(t=>e.startsWith(t,r));m?(`([{`.includes(m)&&a++,`)]}`.includes(m)&&(a=Math.max(0,a-1)),s(`OP`,m),r+=m.length):c(`unexpected character ${JSON.stringify(l)}`)}for(t.length&&t.at(-1).type!==`NEWLINE`&&s(`NEWLINE`);n.length>1;)n.pop(),s(`DEDENT`);return s(`EOF`),t}var Xc=class e{constructor(e){this.tokens=e,this.i=0}get peek(){return this.tokens[this.i]}next(){return this.tokens[this.i++]}fail(e,t=this.peek){throw new z(`SyntaxError`,e,t.line)}is(e,t){let n=this.peek;return n.type===e&&(t===void 0||n.value===t)}isOp(e){return this.is(`OP`,e)}isKw(e){return this.is(`KEYWORD`,e)}accept(e,t){return this.is(e,t)?this.next():null}expect(e,t,n){if(this.is(e,t))return this.next();let r=this.peek,i=r.type===`NEWLINE`?`the end of the line`:r.type===`EOF`?`the end of the script`:r.type===`INDENT`?`an indented line`:r.type===`DEDENT`?`the end of the block`:`'${r.value}'`;this.fail(`expected ${n??`'${t}'`} but found ${i}`)}program(){let e=[];for(;!this.is(`EOF`);)this.accept(`NEWLINE`)||(this.is(`INDENT`)&&this.fail(`unexpected indent`),e.push(...this.statement()));return e}statement(){let e=this.peek;if(e.type===`KEYWORD`&&Kc.has(e.value)&&this.fail(`'${e.value}' is not supported in studio scripts`),this.isKw(`if`))return[this.ifStatement()];if(this.isKw(`while`))return[{type:`While`,line:this.next().line,test:this.test(),body:this.block(),orelse:this.accept(`KEYWORD`,`else`)?this.block():[]}];if(this.isKw(`for`)){let e=this.next().line,t=this.targetList();return this.expect(`KEYWORD`,`in`),[{type:`For`,line:e,target:t,iter:this.testList(),body:this.block(),orelse:this.accept(`KEYWORD`,`else`)?this.block():[]}]}if(this.isKw(`def`)){let e=this.next().line,t=this.expect(`NAME`,void 0,`a function name`).value;this.expect(`OP`,`(`);let n=this.parameters(`)`);return this.expect(`OP`,`)`),this.accept(`OP`,`->`)&&this.test(),[{type:`FunctionDef`,line:e,name:t,params:n,body:this.block()}]}let t=[this.simpleStatement()];for(;this.accept(`OP`,`;`)&&!(this.is(`NEWLINE`)||this.is(`EOF`));)t.push(this.simpleStatement());return!this.accept(`NEWLINE`)&&!this.is(`EOF`)&&this.expect(`NEWLINE`,void 0,`the end of the line`),t}ifStatement(){let e=this.next().line,t=this.test(),n=this.block(),r=[];return this.isKw(`elif`)?r=[this.ifStatement()]:this.accept(`KEYWORD`,`else`)&&(r=this.block()),{type:`If`,line:e,test:t,body:n,orelse:r}}block(){if(this.isOp(`=`)&&this.fail(`use '==' to compare (a single '=' sets a value)`),this.expect(`OP`,`:`,`':' at the end of the line`),!this.accept(`NEWLINE`)){let e=[this.simpleStatement()];for(;this.accept(`OP`,`;`)&&!this.is(`NEWLINE`);)e.push(this.simpleStatement());return this.is(`EOF`)||this.expect(`NEWLINE`,void 0,`the end of the line`),e}this.accept(`INDENT`)||this.fail(`expected an indented block`);let e=[];for(;!this.accept(`DEDENT`)&&!this.is(`EOF`);)this.accept(`NEWLINE`)||e.push(...this.statement());return e}parameters(e){let t=[],n=!1,r=!1;for(;!this.isOp(e);){if(this.accept(`OP`,`**`))t.push({name:this.expect(`NAME`,void 0,`a parameter name`).value,kind:`kwargs`});else if(this.accept(`OP`,`*`))this.is(`NAME`)&&t.push({name:this.next().value,kind:`varargs`}),r=!0;else{let i=this.expect(`NAME`,void 0,`a parameter name`).value;e===`)`&&this.accept(`OP`,`:`)&&this.test();let a={name:i,kind:r?`keyword`:`normal`};this.accept(`OP`,`=`)?(a.default=this.test(),n=!0):n&&!r&&this.fail(`a parameter without a default cannot follow one with a default`),t.push(a)}if(!this.accept(`OP`,`,`))break}let i=t.map(e=>e.name),a=i.find((e,t)=>i.indexOf(e)!==t);return a&&this.fail(`duplicate parameter '${a}'`),t}simpleStatement(){let e=this.peek,t=e.line;if(e.type===`KEYWORD`)switch(e.value){case`pass`:return this.next(),{type:`Pass`,line:t};case`break`:return this.next(),{type:`Break`,line:t};case`continue`:return this.next(),{type:`Continue`,line:t};case`return`:return this.next(),{type:`Return`,line:t,value:this.is(`NEWLINE`)||this.isOp(`;`)||this.is(`EOF`)?null:this.testList()};case`raise`:return this.next(),{type:`Raise`,line:t,value:this.is(`NEWLINE`)||this.is(`EOF`)?null:this.test()};case`assert`:return this.next(),{type:`Assert`,line:t,test:this.test(),message:this.accept(`OP`,`,`)?this.test():null};case`global`:{this.next();let e=[this.expect(`NAME`,void 0,`a name`).value];for(;this.accept(`OP`,`,`);)e.push(this.expect(`NAME`,void 0,`a name`).value);return{type:`Global`,line:t,names:e}}case`import`:{this.next();let e=[];do{let t=this.dottedName(),n=this.accept(`KEYWORD`,`as`)?this.expect(`NAME`,void 0,`a name`).value:null;e.push({name:t,alias:n})}while(this.accept(`OP`,`,`));return{type:`Import`,line:t,modules:e}}case`from`:{this.next();let e=this.dottedName();this.expect(`KEYWORD`,`import`);let n=[],r=this.accept(`OP`,`(`);if(this.accept(`OP`,`*`))n.push({name:`*`});else do{if(r&&this.isOp(`)`))break;let e=this.expect(`NAME`,void 0,`a name`).value,t=this.accept(`KEYWORD`,`as`)?this.expect(`NAME`,void 0,`a name`).value:null;n.push({name:e,alias:t})}while(this.accept(`OP`,`,`));return r&&this.expect(`OP`,`)`),{type:`ImportFrom`,line:t,module:e,names:n}}}let n=this.testList(!0),r=[`+=`,`-=`,`*=`,`/=`,`//=`,`%=`,`**=`].find(e=>this.isOp(e));if(r)return this.next(),this.checkTarget(n,!0),{type:`AugAssign`,line:t,target:n,op:r.slice(0,-1),value:this.testList()};if(this.isOp(`:`)&&n.type===`Name`)return this.next(),this.test(),this.accept(`OP`,`=`)?{type:`Assign`,line:t,targets:[n],value:this.testList()}:{type:`Pass`,line:t};if(this.isOp(`=`)){let e=[n],r;for(;this.accept(`OP`,`=`);)r=this.testList(!0),e.push(r);e.pop();for(let t of e)this.checkTarget(t);return{type:`Assign`,line:t,targets:e,value:r}}return n.type===`Starred`&&this.fail(`a starred expression can't be used here`),{type:`Expr`,line:t,value:n}}dottedName(){let e=this.expect(`NAME`,void 0,`a module name`).value;for(;this.accept(`OP`,`.`);)e+=`.`+this.expect(`NAME`,void 0,`a name`).value;return e}checkTarget(e,t=!1){if(e.type!==`Name`&&e.type!==`Attribute`&&e.type!==`Subscript`){if(!t&&(e.type===`Tuple`||e.type===`List`))for(let t of e.elements)this.checkTarget(t.type===`Starred`?t.value:t);else throw new z(`SyntaxError`,`cannot assign to ${e.type===`Call`?`a function call`:e.type===`Constant`?`a literal`:`this expression`}${e.type===`Compare`?` (use '==' to compare)`:``}`,e.line)}}targetList(){let e=this.peek.line,t=[this.starOr(()=>this.bitOr())],n=!1;for(;this.accept(`OP`,`,`)&&(n=!0,!this.isKw(`in`));)t.push(this.starOr(()=>this.bitOr()));let r=n?{type:`Tuple`,line:e,elements:t}:t[0];return this.checkTarget(r),r}starOr(e){return this.isOp(`*`)?{type:`Starred`,line:this.next().line,value:e()}:e()}testList(e=!1){let t=this.peek.line,n=e?this.starOr(()=>this.test()):this.test();if(!this.isOp(`,`))return n;let r=[n];for(;this.accept(`OP`,`,`)&&!(this.is(`NEWLINE`)||this.isOp(`=`)||this.isOp(`)`)||this.isOp(`;`)||this.is(`EOF`)||[`+=`,`-=`,`*=`,`/=`,`//=`,`%=`,`**=`].some(e=>this.isOp(e)));)r.push(e?this.starOr(()=>this.test()):this.test());return{type:`Tuple`,line:t,elements:r}}test(){if(this.isKw(`lambda`)){let e=this.next().line,t=this.parameters(`:`);return this.expect(`OP`,`:`),{type:`Lambda`,line:e,params:t,body:this.test()}}let e=this.orTest();if(this.isKw(`if`)){let t=this.next().line,n=this.orTest();return this.expect(`KEYWORD`,`else`,`'else'`),{type:`IfExp`,line:t,test:n,body:e,orelse:this.test()}}return e}orTest(){let e=this.andTest();for(;this.isKw(`or`);)e={type:`BoolOp`,line:this.next().line,op:`or`,left:e,right:this.andTest()};return e}andTest(){let e=this.notTest();for(;this.isKw(`and`);)e={type:`BoolOp`,line:this.next().line,op:`and`,left:e,right:this.notTest()};return e}notTest(){return this.isKw(`not`)?{type:`UnaryOp`,line:this.next().line,op:`not`,operand:this.notTest()}:this.comparison()}comparison(){let e=this.peek.line,t=this.bitOr(),n=[],r=[];for(;;){let e=null;if([`<`,`>`,`==`,`>=`,`<=`,`!=`].some(e=>this.isOp(e))?e=this.next().value:this.isKw(`in`)?(this.next(),e=`in`):this.isKw(`not`)&&this.tokens[this.i+1]?.value===`in`?(this.i+=2,e=`not in`):this.isKw(`is`)&&(this.next(),e=this.accept(`KEYWORD`,`not`)?`is not`:`is`),!e)break;n.push(e),r.push(this.bitOr())}return n.length?{type:`Compare`,line:e,left:t,ops:n,comparators:r}:t}bitOr(){return this.binary([`|`],()=>this.bitXor())}bitXor(){return this.binary([`^`],()=>this.bitAnd())}bitAnd(){return this.binary([`&`],()=>this.arith())}arith(){return this.binary([`+`,`-`],()=>this.term())}term(){return this.binary([`*`,`/`,`//`,`%`,`@`],()=>this.factor())}binary(e,t){let n=t();for(;e.some(e=>this.isOp(e));){let e=this.next();n={type:`BinOp`,line:e.line,op:e.value,left:n,right:t()}}return n}factor(){if(this.isOp(`-`)||this.isOp(`+`)||this.isOp(`~`)){let e=this.next();return{type:`UnaryOp`,line:e.line,op:e.value,operand:this.factor()}}return this.power()}power(){let e=this.atomExpr();return this.isOp(`**`)?{type:`BinOp`,line:this.next().line,op:`**`,left:e,right:this.factor()}:e}atomExpr(){let e=this.atom();for(;;)if(this.isOp(`(`)){let t=this.next().line,{args:n,keywords:r}=this.callArguments();this.expect(`OP`,`)`,`')'`),e={type:`Call`,line:t,func:e,args:n,keywords:r}}else if(this.isOp(`[`)){let t=this.next().line,n=this.subscript();this.expect(`OP`,`]`,`']'`),e={type:`Subscript`,line:t,value:e,index:n}}else if(this.isOp(`.`)){let t=this.next().line,n=this.peek;n.type!==`NAME`&&n.type!==`KEYWORD`&&this.fail(`expected a name after "."`),this.next(),e={type:`Attribute`,line:t,value:e,attr:n.value}}else return e}callArguments(){let e=[],t=[];for(;!this.isOp(`)`);){if(this.accept(`OP`,`**`))t.push({name:null,value:this.test()});else if(this.isOp(`*`)){let t=this.next().line;e.push({type:`Starred`,line:t,value:this.test()})}else if(this.is(`NAME`)&&this.tokens[this.i+1]?.value===`=`&&this.tokens[this.i+1].type===`OP`){let e=this.next().value;this.next(),t.some(t=>t.name===e)&&this.fail(`keyword argument '${e}' is repeated`),t.push({name:e,value:this.test()})}else{t.length&&this.fail(`a positional argument cannot follow a keyword argument`);let n=this.test();this.isKw(`for`)?e.push(this.comprehension(`ListComp`,n,n.line)):e.push(n)}if(!this.accept(`OP`,`,`))break}return{args:e,keywords:t}}subscript(){let e=this.peek.line,t=()=>{if(!this.isOp(`:`)){let t=this.test();return this.isOp(`:`)?this.sliceRest(t,e):t}return this.sliceRest(null,e)},n=t();if(!this.isOp(`,`))return n;let r=[n];for(;this.accept(`OP`,`,`)&&!this.isOp(`]`);)r.push(t());return{type:`Tuple`,line:e,elements:r}}sliceRest(e,t){this.expect(`OP`,`:`);let n=this.isOp(`]`)||this.isOp(`:`)||this.isOp(`,`)?null:this.test(),r=null;return this.accept(`OP`,`:`)&&(r=this.isOp(`]`)||this.isOp(`,`)?null:this.test()),{type:`Slice`,line:t,lower:e,upper:n,step:r}}comprehension(e,t,n,r){let i=[];for(;this.isKw(`for`);){this.next();let e=this.targetList();this.expect(`KEYWORD`,`in`);let t=this.orTest(),n=[];for(;this.isKw(`if`);)this.next(),n.push(this.orTestNoCond());i.push({target:e,iter:t,ifs:n})}return{type:e,line:n,element:t,value:r,generators:i}}orTestNoCond(){return this.orTest()}atom(){let e=this.peek;if(e.type===`NUMBER`||e.type===`STRING`)return this.next(),{type:`Constant`,line:e.line,value:e.value};if(e.type===`FSTRING`)return this.next(),this.fString(e);if(e.type===`NAME`)return this.next(),{type:`Name`,line:e.line,id:e.value};if(e.type===`KEYWORD`){if(e.value===`None`||e.value===`True`||e.value===`False`)return this.next(),{type:`Constant`,line:e.line,value:e.value===`None`?null:e.value===`True`};Kc.has(e.value)&&this.fail(`'${e.value}' is not supported in studio scripts`),this.fail(`'${e.value}' can't be used here`)}if(e.type===`OP`){if(e.value===`...`)return this.next(),{type:`Constant`,line:e.line,value:null};if(e.value===`(`){if(this.next(),this.accept(`OP`,`)`))return{type:`Tuple`,line:e.line,elements:[]};let t=this.starOr(()=>this.test());if(this.isKw(`for`)){let n=this.comprehension(`ListComp`,t,e.line);return this.expect(`OP`,`)`,`')'`),n}if(!this.isOp(`,`))return this.expect(`OP`,`)`,`')'`),t.type===`Starred`?this.fail(`a starred expression can't be used here`):t;let n=[t];for(;this.accept(`OP`,`,`)&&!this.isOp(`)`);)n.push(this.starOr(()=>this.test()));return this.expect(`OP`,`)`,`')'`),{type:`Tuple`,line:e.line,elements:n}}if(e.value===`[`){this.next();let t=[];if(!this.isOp(`]`)){let n=this.starOr(()=>this.test());if(this.isKw(`for`)){let t=this.comprehension(`ListComp`,n,e.line);return this.expect(`OP`,`]`,`']'`),t}for(t.push(n);this.accept(`OP`,`,`)&&!this.isOp(`]`);)t.push(this.starOr(()=>this.test()))}return this.expect(`OP`,`]`,`']'`),{type:`List`,line:e.line,elements:t}}if(e.value===`{`){this.next();let t=[],n=[];if(this.accept(`OP`,`}`))return{type:`Dict`,line:e.line,keys:t,values:n};if(this.accept(`OP`,`**`))t.push(null),n.push(this.bitOr());else{let r=this.test();this.isOp(`:`)||this.fail(`sets are not supported in studio scripts; use a list`),this.next();let i=this.test();if(this.isKw(`for`)){let t=this.comprehension(`DictComp`,r,e.line,i);return this.expect(`OP`,`}`,`'}'`),t}t.push(r),n.push(i)}for(;this.accept(`OP`,`,`)&&!this.isOp(`}`);)this.accept(`OP`,`**`)?(t.push(null),n.push(this.bitOr())):(t.push(this.test()),this.expect(`OP`,`:`,`':'`),n.push(this.test()));return this.expect(`OP`,`}`,`'}'`),{type:`Dict`,line:e.line,keys:t,values:n}}}let t=e.type===`NEWLINE`?`the end of the line`:e.type===`EOF`?`the end of the script`:e.type===`INDENT`?`an unexpected indent`:e.type===`DEDENT`?`the end of the block`:`'${e.value}'`;this.fail(`expected a value but found ${t}`)}fString(t){let n=[];for(let[r,i]of t.parts??[[t.type,t.value]]){if(r===`STRING`){n.push(i);continue}let a=0,o=``;for(;a<i.length;){let r=i[a];if(r===`{`&&i[a+1]===`{`){o+=`{`,a+=2;continue}if(r===`}`&&i[a+1]===`}`){o+=`}`,a+=2;continue}if(r===`}`)throw new z(`SyntaxError`,`f-string: single '}' is not allowed`,t.line);if(r!==`{`){o+=r,a++;continue}o&&=(n.push(o),``);let s=0,c=a+1,l=null;for(;c<i.length;c++){let e=i[c];if(l)e===l&&(l=null);else if(e===`"`||e===`'`)l=e;else if(`([{`.includes(e))s++;else if(`)]`.includes(e)||e===`}`&&s>0)s--;else if(s===0&&(e===`}`||e===`:`||e===`!`&&i[c+1]!==`=`))break}let u=i.slice(a+1,c);if(!u.trim())throw new z(`SyntaxError`,`f-string: empty expression`,t.line);let d=null,f=``;if(i[c]===`!`&&(d=i[c+1],c+=2),i[c]===`:`){let e=c+1,t=0;for(;e<i.length;e++)if(i[e]===`{`)t++;else if(i[e]===`}`){if(!t)break;t--}f=i.slice(c+1,e),c=e}if(i[c]!==`}`)throw new z(`SyntaxError`,`f-string: expected '}'`,t.line);let p=/=\s*$/.test(u)&&!/[=!<>]=\s*$/.test(u),m=p?u.replace(/=\s*$/,``):u,h=new e(Yc(`(${m})`).map(e=>({...e,line:t.line}))).test();p&&n.push(u),n.push({value:h,conversion:d??(p&&!f?`r`:null),spec:f}),a=c+1}o&&n.push(o)}return{type:`FString`,line:t.line,parts:n}}};function Zc(e){return new Xc(Yc(e)).program()}var Qc=class e{constructor(e=[]){this.map=new Map;for(let[t,n]of e)this.set(t,n)}static key(t){if(typeof t==`string`)return`s`+t;if(typeof t==`number`)return`n`+t;if(typeof t==`boolean`)return`n`+Number(t);if(t===null)return`None`;if(ol(t))return`t(`+t.map(e.key).join(`,`)+`)`;throw new z(`TypeError`,`unhashable type: '${cl(t)}'`)}get(t){return this.map.get(e.key(t))?.[1]}has(t){return this.map.has(e.key(t))}set(t,n){let r=e.key(t),i=this.map.get(r);this.map.set(r,[i?i[0]:t,n])}delete(t){return this.map.delete(e.key(t))}keys(){return[...this.map.values()].map(e=>e[0])}values(){return[...this.map.values()].map(e=>e[1])}entries(){return[...this.map.values()]}get size(){return this.map.size}},$c=class{constructor(e,t,n){if(n===0)throw new z(`ValueError`,`range() step must not be zero`);Object.assign(this,{start:e,stop:t,step:n})}get length(){return Math.max(0,Math.ceil((this.stop-this.start)/this.step))}at(e){return this.start+e*this.step}*[Symbol.iterator](){for(let e=0,t=this.length;e<t;e++)yield this.at(e)}},el=class{constructor(e,t,n,r){Object.assign(this,{name:e,fn:n,doc:r}),this.params=t.map(tl)}};function tl(e){if(e.startsWith(`**`))return{name:e.slice(2),kind:`kwargs`};if(e===`*`)return{name:`*`,kind:`marker`};if(e.startsWith(`*`))return{name:e.slice(1),kind:`varargs`};let t=e.endsWith(`=`);return{name:t?e.slice(0,-1):e,kind:`normal`,optional:t}}var B=(e,t,n,r)=>new el(e,t,n,r),nl=class{constructor(e,t,n,r,i,a=!1){Object.assign(this,{name:e,params:t,body:n,scope:r,interpreter:i,isLambda:a})}},rl=class{constructor(e,t){this.self=e,this.fn=t}get name(){return this.fn.name}},il=class{constructor(e,t){this.pyTypeName=e,this.members=t}pyRepr(){let e=Object.entries(this.members).filter(([,e])=>!(e instanceof el));return e.length&&this.pyTypeName!==`module`?`${this.pyTypeName}(${e.map(([e,t])=>`${e}=${fl(t)}`).join(`, `)})`:`<${this.pyTypeName}>`}},al=class{pyRepr(){return`<${this.constructor.pyTypeName??`object`}>`}},ol=e=>Array.isArray(e)&&Object.isFrozen(e),sl=e=>Object.freeze([...e]);function cl(e){return e==null?`NoneType`:typeof e==`boolean`?`bool`:typeof e==`number`?Number.isInteger(e)?`int`:`float`:typeof e==`string`?`str`:ol(e)?`tuple`:Array.isArray(e)?`list`:e instanceof Qc?`dict`:e instanceof $c?`range`:e instanceof nl||e instanceof el||e instanceof rl?`function`:e instanceof il?e.pyTypeName:e instanceof al?e.constructor.pyTypeName??`object`:e instanceof ll?e.type:`object`}var ll=class{constructor(e,t){this.type=e,this.message=t}};function ul(e){return Number.isNaN(e)?`nan`:e===1/0?`inf`:e===-1/0?`-inf`:Object.is(e,-0)?`-0`:String(e).replace(/e([+-])(\d)$/,`e$10$2`)}function dl(e){return typeof e==`string`?e:fl(e)}function fl(e,t=new Set){if(e==null)return`None`;if(e===!0)return`True`;if(e===!1)return`False`;if(typeof e==`number`)return ul(e);if(typeof e==`string`){let t=e.includes(`'`)&&!e.includes(`"`)?`"`:`'`;return t+e.replace(/\\/g,`\\\\`).replace(/\n/g,`\\n`).replace(/\t/g,`\\t`).replace(/\r/g,`\\r`).replaceAll(t,`\\`+t)+t}if(t.has(e))return Array.isArray(e)?`[...]`:`{...}`;if(Array.isArray(e)){t.add(e);let n=e.map(e=>fl(e,t)).join(`, `);return t.delete(e),ol(e)?`(${n}${e.length===1?`,`:``})`:`[${n}]`}if(e instanceof Qc){t.add(e);let n=e.entries().map(([e,n])=>`${fl(e,t)}: ${fl(n,t)}`).join(`, `);return t.delete(e),`{${n}}`}return e instanceof $c?e.step===1?`range(${e.start}, ${e.stop})`:`range(${e.start}, ${e.stop}, ${e.step})`:e instanceof nl?`<function ${e.name}>`:e instanceof el?`<built-in function ${e.name}>`:e instanceof rl?`<method ${e.name}>`:e instanceof il||e instanceof al?e.pyRepr():e instanceof ll?`${e.type}(${fl(e.message)})`:`<object>`}function pl(e){return e==null||e===!1||e===0||e===``?!1:Array.isArray(e)?e.length>0:e instanceof Qc?e.size>0:e instanceof $c?e.length>0:!0}function ml(e,t){return e===t?!0:(typeof e==`number`||typeof e==`boolean`)&&(typeof t==`number`||typeof t==`boolean`)?Number(e)===Number(t):Array.isArray(e)&&Array.isArray(t)?ol(e)===ol(t)&&e.length===t.length&&e.every((e,n)=>ml(e,t[n])):e instanceof Qc&&t instanceof Qc?e.size===t.size&&e.entries().every(([e,n])=>t.has(e)&&ml(n,t.get(e))):e===void 0?t===null:t===void 0&&e===null}function hl(e,t,n){let r=e=>typeof e==`number`||typeof e==`boolean`;if(r(e)&&r(t))return Number(e)-Number(t);if(typeof e==`string`&&typeof t==`string`)return e<t?-1:+(e>t);if(Array.isArray(e)&&Array.isArray(t)&&ol(e)===ol(t)){for(let r=0;r<Math.min(e.length,t.length);r++)if(!ml(e[r],t[r]))return hl(e[r],t[r],n);return e.length-t.length}throw new z(`TypeError`,`'${n}' is not supported between '${cl(e)}' and '${cl(t)}'`)}function gl(e,t){if(typeof e==`number`)return e;if(typeof e==`boolean`)return Number(e);throw new z(`TypeError`,`unsupported operand for ${t}: '${cl(e)}'`)}function _l(e,t,n){let r=e=>typeof e==`number`||typeof e==`boolean`;if(e===`+`){if(r(t)&&r(n))return Number(t)+Number(n);if(typeof t==`string`&&typeof n==`string`)return t+n;if(Array.isArray(t)&&Array.isArray(n)&&ol(t)===ol(n))return ol(t)?sl([...t,...n]):[...t,...n];if(typeof t==`string`||typeof n==`string`)throw new z(`TypeError`,`can only join str to str, not '${cl(typeof t==`string`?n:t)}' (use str() or an f-string)`)}if(e===`*`){if(r(t)&&r(n))return Number(t)*Number(n);let[e,i]=r(t)?[n,t]:[t,n];if(r(i)&&(typeof e==`string`||Array.isArray(e))){if(!Number.isInteger(Number(i)))throw new z(`TypeError`,`can't multiply a sequence by a non-whole number`);let t=Math.max(0,Number(i));if(typeof e==`string`)return e.repeat(t);let n=[];for(let r=0;r<t;r++)n.push(...e);return ol(e)?sl(n):n}}if(r(t)&&r(n)){let r=Number(t),i=Number(n);switch(e){case`-`:return r-i;case`/`:if(i===0)throw new z(`ZeroDivisionError`,`division by zero`);return r/i;case`//`:if(i===0)throw new z(`ZeroDivisionError`,`division by zero`);return Math.floor(r/i);case`%`:if(i===0)throw new z(`ZeroDivisionError`,`modulo by zero`);return r-i*Math.floor(r/i);case`**`:if(r===0&&i<0)throw new z(`ZeroDivisionError`,`0 cannot be raised to a negative power`);return r**i;case`&`:case`|`:case`^`:if(!Number.isInteger(r)||!Number.isInteger(i))break;return e===`&`?r&i:e===`|`?r|i:r^i}}if(e===`%`&&typeof t==`string`)return vl(t,n);if(t instanceof Qc&&n instanceof Qc&&e===`|`)return new Qc([...t.entries(),...n.entries()]);throw new z(`TypeError`,`unsupported operand types for ${e}: '${cl(t)}' and '${cl(n)}'`)}function vl(e,t){let n=ol(t)?[...t]:[t],r=0,i=e.replace(/%([-+ 0#]*)(\d*)(?:\.(\d+))?([sdifgerx%])/g,(e,t,i,a,o)=>{if(o===`%`)return`%`;if(r>=n.length)throw new z(`TypeError`,`not enough arguments for format string`);let s=`${t.includes(`-`)?`<`:``}${t.includes(`+`)?`+`:``}${t.includes(`0`)?`0`:``}${i}${a?`.`+a:``}${o===`i`?`d`:o===`s`||o===`r`?``:o}`,c=n[r++];return yl(o===`r`?fl(c):o===`s`?dl(c):c,s)});if(r<n.length)throw new z(`TypeError`,`not all arguments converted during string formatting`);return i}function yl(e,t){if(!t)return dl(e);let n=/^(?:(.)?([<>^=]))?([+\- ])?(#)?(0)?(\d+)?([,_])?(?:\.(\d+))?([bcdeEfFgGnosxX%])?$/.exec(t);if(!n)throw new z(`ValueError`,`invalid format spec '${t}'`);let[,r,i,a=`-`,,o,s,c,l,u]=n,d;if(typeof e==`number`||typeof e==`boolean`){let t=Number(e),n=l===void 0?void 0:Number(l),f=t<0||Object.is(t,-0);switch(t=Math.abs(t),u){case`f`:case`F`:d=t.toFixed(n??6);break;case`e`:case`E`:d=t.toExponential(n??6).replace(/e([+-])(\d)$/,`e$10$2`);break;case`%`:d=(t*100).toFixed(n??6)+`%`;break;case`d`:case`n`:if(!Number.isInteger(t))throw new z(`ValueError`,`format code 'd' needs a whole number`);d=String(t);break;case`x`:case`X`:d=t.toString(16),u===`X`&&(d=d.toUpperCase());break;case`b`:d=t.toString(2);break;case`o`:d=t.toString(8);break;default:d=n===void 0?ul(t):String(Number(t.toPrecision(Math.max(1,n))))}if(c){let[e,t]=d.split(`.`);d=e.replace(/\B(?=(\d{3})+(?!\d))/g,c)+(t===void 0?``:`.`+t)}let p=f&&t!==0||f?`-`:a===`+`?`+`:a===` `?` `:``;o&&!i&&(r=`0`,i=`=`),i??=`>`;let m=Number(s??0);if(i===`=`)return p+d.padStart(Math.max(0,m-p.length),r??` `);d=p+d}else d=dl(e),l!==void 0&&(d=d.slice(0,Number(l))),i??=`<`;let f=Number(s??0),p=Math.max(0,f-d.length),m=r??` `;return i===`<`?d+m.repeat(p):i===`^`?m.repeat(Math.floor(p/2))+d+m.repeat(Math.ceil(p/2)):m.repeat(p)+d}function bl(e,t){let n=null,r=1/0;for(let i of t){if(i.startsWith(`_`))continue;let t=xl(e.toLowerCase(),i.toLowerCase());t<r&&(n=i,r=t)}return n&&r<=Math.max(1,Math.floor(e.length/3))?`. Did you mean '${n}'?`:``}function xl(e,t){let n=Array.from({length:t.length+1},(e,t)=>t);for(let r=1;r<=e.length;r++){let i=n[0];n[0]=r;for(let a=1;a<=t.length;a++){let o=n[a];n[a]=Math.min(n[a]+1,n[a-1]+1,i+(e[r-1]===t[a-1]?0:1)),i=o}}return n[t.length]}var Sl=class{constructor(e=null,t=!1){this.vars=new Map,this.parent=e,this.isFunction=t,this.globals=null}},Cl=class{},wl=class{},Tl=class{constructor(e){this.value=e}};function El(e,t,n){if(typeof t==`boolean`&&(t=Number(t)),typeof t!=`number`||!Number.isInteger(t))throw new z(`TypeError`,`${cl(e)} indices must be whole numbers, not ${cl(t)}`);let r=t<0?t+n:t;if(r<0||r>=n)throw new z(`IndexError`,`${cl(e)} index out of range`);return r}function Dl(e,t,n,r){if(r??=1,r===0)throw new z(`ValueError`,`slice step cannot be zero`);let i=(t,n,r,i)=>{if(t==null)return n;let a=t<0?t+e:t;return Math.min(Math.max(a,r),i)},a=r>0?i(t,0,0,e):i(t,e-1,-1,e-1),o=r>0?i(n,e,0,e):i(n,-1,-1,e-1),s=[];for(let e=a;r>0?e<o:e>o;e+=r)s.push(e);return s}var Ol=class{constructor({globals:e={},modules:t={},print:n=()=>{},maxSteps:r=5e6,yieldEvery:i=2e4}={}){this.builtins=new Map(Object.entries({...Pl(this),...e})),this.modules={math:Hl(),random:Ul(),...t},this.print=n,this.maxSteps=r,this.yieldEvery=i,this.steps=0,this.depth=0,this.stopped=!1}stop(){this.stopped=!0}async run(e){let t=Zc(e),n=new Sl;this.globalScope=n;try{await this.execBlock(t,n)}catch(e){throw e instanceof Tl?new z(`SyntaxError`,`'return' outside a function`,this.line):e instanceof Cl||e instanceof wl?new z(`SyntaxError`,`'break' or 'continue' outside a loop`,this.line):this.wrap(e)}return n}wrap(e){return e instanceof z?(e.line??=this.line,e):e instanceof RangeError&&/call stack/i.test(e.message)?new z(`RecursionError`,`too many nested calls`,this.line):new z(e?.scriptType??`StudioError`,e?.message??String(e),this.line)}async tick(e){if(this.line=e.line??this.line,++this.steps>this.maxSteps)throw new z(`TimeoutError`,`the script ran more than ${this.maxSteps.toLocaleString(`en-US`)} steps. Is a loop endless?`,this.line);if(this.steps%this.yieldEvery===0&&await new Promise(e=>setTimeout(e,0)),this.stopped)throw new z(`Stopped`,`the script was stopped`,this.line)}async execBlock(e,t){for(let n of e)await this.exec(n,t)}async exec(e,t){await this.tick(e);try{return await this.execNode(e,t)}catch(t){throw t instanceof z&&t.line===void 0&&(t.line=e.line),t}}async execNode(e,t){switch(e.type){case`Expr`:await this.eval(e.value,t);return;case`Assign`:{let n=await this.eval(e.value,t);for(let r of e.targets)await this.assign(r,n,t);return}case`AugAssign`:{let n=e.target;if(n.type===`Name`){let r=_l(e.op,this.lookup(n.id,t,n),await this.eval(e.value,t));this.store(n.id,r,t)}else if(n.type===`Attribute`){let r=await this.eval(n.value,t),i=_l(e.op,this.getAttribute(r,n.attr),await this.eval(e.value,t));this.setAttribute(r,n.attr,i)}else{let r=await this.eval(n.value,t),i=await this.eval(n.index,t),a=_l(e.op,this.getItem(r,i),await this.eval(e.value,t));this.setItem(r,i,a)}return}case`If`:pl(await this.eval(e.test,t))?await this.execBlock(e.body,t):await this.execBlock(e.orelse,t);return;case`While`:for(;pl(await this.eval(e.test,t));){await this.tick(e);try{await this.execBlock(e.body,t)}catch(e){if(e instanceof Cl)return;if(e instanceof wl)continue;throw e}}await this.execBlock(e.orelse,t);return;case`For`:{let n=this.iterate(await this.eval(e.iter,t));for(let r of n){await this.tick(e),await this.assign(e.target,r,t);try{await this.execBlock(e.body,t)}catch(e){if(e instanceof Cl)return;if(e instanceof wl)continue;throw e}}await this.execBlock(e.orelse,t);return}case`FunctionDef`:{let n=await this.evalParams(e.params,t);this.store(e.name,new nl(e.name,n,e.body,t,this),t);return}case`Return`:throw new Tl(e.value?await this.eval(e.value,t):null);case`Break`:throw new Cl;case`Continue`:throw new wl;case`Pass`:return;case`Global`:if(!t.isFunction)return;t.globals??=new Set;for(let n of e.names)t.globals.add(n);return;case`Assert`:if(!pl(await this.eval(e.test,t)))throw new z(`AssertionError`,e.message?dl(await this.eval(e.message,t)):`assertion failed`,e.line);return;case`Raise`:{let n=e.value?await this.eval(e.value,t):new ll(`Exception`,`raised`);throw n instanceof ll?new z(n.type,n.message,e.line):n instanceof el&&n.exception?new z(n.name,``,e.line):new z(`TypeError`,`raise needs an error, for example raise ValueError("too thin")`,e.line)}case`Import`:for(let{name:n,alias:r}of e.modules){let e=this.module(n);this.store(r??n,e,t)}return;case`ImportFrom`:{let n=this.module(e.module);for(let{name:r,alias:i}of e.names)if(r===`*`)for(let[e,r]of Object.entries(n.members))this.store(e,r,t);else{if(!Object.hasOwn(n.members,r))throw new z(`ImportError`,`cannot import name '${r}' from '${e.module}'${bl(r,Object.keys(n.members))}`);this.store(i??r,n.members[r],t)}return}}throw new z(`SyntaxError`,`unsupported statement ${e.type}`)}module(e){let t=this.modules[e];if(!t)throw new z(`ImportError`,`no module named '${e}'. Studio scripts can import ${Object.keys(this.modules).map(e=>`'${e}'`).join(`, `)}`);return t}async evalParams(e,t){let n=[];for(let r of e)n.push({...r,default:r.default?await this.eval(r.default,t):void 0,hasDefault:!!r.default});return n}lookup(e,t,n){for(let r=t;r;r=r.parent){if(r.globals?.has(e))return this.lookup(e,this.globalScope,n);if(r.vars.has(e))return r.vars.get(e)}if(this.builtins.has(e))return this.builtins.get(e);let r=new Set(this.builtins.keys());for(let e=t;e;e=e.parent)for(let t of e.vars.keys())r.add(t);throw new z(`NameError`,`name '${e}' is not defined${bl(e,r)}`,n?.line)}store(e,t,n){n.globals?.has(e)?this.globalScope.vars.set(e,t):n.vars.set(e,t)}async assign(e,t,n){switch(e.type){case`Name`:this.store(e.id,t,n);return;case`Attribute`:this.setAttribute(await this.eval(e.value,n),e.attr,t);return;case`Subscript`:this.setItem(await this.eval(e.value,n),await this.eval(e.index,n),t);return;case`Tuple`:case`List`:{let r=[...this.iterate(t)],i=e.elements.findIndex(e=>e.type===`Starred`);if(i<0){if(r.length!==e.elements.length)throw new z(`ValueError`,`expected ${e.elements.length} values to unpack but got ${r.length}`);for(let t=0;t<r.length;t++)await this.assign(e.elements[t],r[t],n);return}let a=e.elements.length-i-1;if(r.length<e.elements.length-1)throw new z(`ValueError`,`not enough values to unpack`);for(let t=0;t<i;t++)await this.assign(e.elements[t],r[t],n);await this.assign(e.elements[i].value,r.slice(i,r.length-a),n);for(let t=0;t<a;t++)await this.assign(e.elements[i+1+t],r[r.length-a+t],n);return}}throw new z(`SyntaxError`,`cannot assign to this expression`)}iterate(e){if(typeof e==`string`||Array.isArray(e))return[...e];if(e instanceof $c)return e;if(e instanceof Qc)return e.keys();throw new z(`TypeError`,`'${cl(e)}' object is not iterable`)}async eval(e,t){switch(await this.tick(e),e.type){case`Constant`:return e.value;case`Name`:return this.lookup(e.id,t,e);case`FString`:{let n=``;for(let r of e.parts){if(typeof r==`string`){n+=r;continue}let e=await this.eval(r.value,t);r.conversion===`r`?e=fl(e):r.conversion===`s`&&(e=dl(e));let i=r.spec.includes(`{`)?await this.eval(new Xc(Yc(`f${JSON.stringify(r.spec)}`)).atom(),t):r.spec;n+=yl(e,i)}return n}case`List`:return this.evalElements(e.elements,t);case`Tuple`:return sl(await this.evalElements(e.elements,t));case`Dict`:{let n=new Qc;for(let r=0;r<e.keys.length;r++)if(e.keys[r]===null){let i=await this.eval(e.values[r],t);if(!(i instanceof Qc))throw new z(`TypeError`,`'${cl(i)}' object is not a mapping`);for(let[e,t]of i.entries())n.set(e,t)}else n.set(await this.eval(e.keys[r],t),await this.eval(e.values[r],t));return n}case`ListComp`:case`DictComp`:{let n=e.type===`ListComp`?[]:new Qc,r=new Sl(t,t.isFunction);r.globals=t.globals;let i=async a=>{if(a===e.generators.length){e.type===`ListComp`?n.push(await this.eval(e.element,r)):n.set(await this.eval(e.element,r),await this.eval(e.value,r));return}let o=e.generators[a];for(let n of this.iterate(await this.eval(o.iter,a?r:t))){await this.tick(e),await this.assign(o.target,n,r);let t=!0;for(let e of o.ifs)if(!pl(await this.eval(e,r))){t=!1;break}t&&await i(a+1)}};return await i(0),n}case`BoolOp`:{let n=await this.eval(e.left,t);return e.op===`and`?pl(n)?this.eval(e.right,t):n:pl(n)?n:this.eval(e.right,t)}case`UnaryOp`:{let n=await this.eval(e.operand,t);if(e.op===`not`)return!pl(n);if(e.op===`-`)return-gl(n,`unary -`);if(e.op===`+`)return+gl(n,`unary +`);if(e.op===`~`)return~gl(n,`~`);break}case`BinOp`:return _l(e.op,await this.eval(e.left,t),await this.eval(e.right,t));case`Compare`:{let n=await this.eval(e.left,t);for(let r=0;r<e.ops.length;r++){let i=await this.eval(e.comparators[r],t);if(!this.compareOp(e.ops[r],n,i))return!1;n=i}return!0}case`IfExp`:return pl(await this.eval(e.test,t))?this.eval(e.body,t):this.eval(e.orelse,t);case`Lambda`:return new nl(`<lambda>`,await this.evalParams(e.params,t),e.body,t,this,!0);case`Attribute`:return this.getAttribute(await this.eval(e.value,t),e.attr);case`Subscript`:{let n=await this.eval(e.value,t);if(e.index.type===`Slice`){let r=e.index,i=async e=>{if(!e)return null;let n=await this.eval(e,t);if(n===null)return null;if(typeof n!=`number`||!Number.isInteger(n))throw new z(`TypeError`,`slice indices must be whole numbers or None`);return n};return this.getSlice(n,await i(r.lower),await i(r.upper),await i(r.step))}return this.getItem(n,await this.eval(e.index,t))}case`Call`:{let n=await this.eval(e.func,t),r=[];for(let n of e.args)n.type===`Starred`?r.push(...this.iterate(await this.eval(n.value,t))):r.push(await this.eval(n,t));let i=Object.create(null);for(let n of e.keywords){if(n.name){i[n.name]=await this.eval(n.value,t);continue}let e=await this.eval(n.value,t);if(!(e instanceof Qc))throw new z(`TypeError`,`argument after ** must be a dict`);for(let[t,n]of e.entries()){if(typeof t!=`string`)throw new z(`TypeError`,`keywords must be strings`);if(t in i)throw new z(`TypeError`,`got multiple values for keyword argument '${t}'`);i[t]=n}}return this.call(n,r,i,e)}case`Starred`:throw new z(`SyntaxError`,`a starred expression can't be used here`);case`Slice`:throw new z(`SyntaxError`,`a slice can only be used inside [ ]`)}throw new z(`SyntaxError`,`unsupported expression ${e.type}`)}async evalElements(e,t){let n=[];for(let r of e)r.type===`Starred`?n.push(...this.iterate(await this.eval(r.value,t))):n.push(await this.eval(r,t));return n}compareOp(e,t,n){switch(e){case`==`:return ml(t,n);case`!=`:return!ml(t,n);case`<`:return hl(t,n,e)<0;case`>`:return hl(t,n,e)>0;case`<=`:return hl(t,n,e)<=0;case`>=`:return hl(t,n,e)>=0;case`is`:return t===n||t==null&&n==null;case`is not`:return!(t===n||t==null&&n==null);case`in`:case`not in`:{let r;if(typeof n==`string`){if(typeof t!=`string`)throw new z(`TypeError`,`'in <string>' needs a string on the left`);r=n.includes(t)}else if(n instanceof Qc)r=n.has(t);else if(n instanceof $c)r=typeof t==`number`&&[...n].includes(t);else if(Array.isArray(n))r=n.some(e=>ml(e,t));else throw new z(`TypeError`,`argument of type '${cl(n)}' is not iterable`);return e===`in`?r:!r}}return!1}getItem(e,t){if(typeof e==`string`||Array.isArray(e))return e[El(e,t,e.length)];if(e instanceof $c)return e.at(El(e,t,e.length));if(e instanceof Qc){if(!e.has(t))throw new z(`KeyError`,fl(t));return e.get(t)}throw new z(`TypeError`,`'${cl(e)}' object is not subscriptable`)}getSlice(e,t,n,r){if(typeof e==`string`)return Dl(e.length,t,n,r).map(t=>e[t]).join(``);if(Array.isArray(e)){let i=Dl(e.length,t,n,r).map(t=>e[t]);return ol(e)?sl(i):i}if(e instanceof $c)return Dl(e.length,t,n,r).map(t=>e.at(t));throw new z(`TypeError`,`'${cl(e)}' object is not subscriptable`)}setItem(e,t,n){if(Array.isArray(e)&&!ol(e))e[El(e,t,e.length)]=n;else if(e instanceof Qc)e.set(t,n);else throw new z(`TypeError`,`'${cl(e)}' object does not support item assignment`)}getAttribute(e,t){if(t.startsWith(`_`))throw new z(`AttributeError`,`'${cl(e)}' object has no attribute '${t}'`);if(e instanceof il){if(Object.hasOwn(e.members,t))return e.members[t];throw new z(`AttributeError`,`'${e.pyTypeName}' has no attribute '${t}'${bl(t,Object.keys(e.members))}`)}if(e instanceof al){let n=e[`py_${t}`];if(typeof n==`function`)return new el(t,e.constructor.pyParams?.[t]??[`*args`,`**kwargs`],t=>n.call(e,t));if(e.constructor.pyAttributes?.includes(t))return e[t];let r=[...e.constructor.pyAttributes??[],...Object.keys(e.constructor.pyParams??{})];throw new z(`AttributeError`,`'${cl(e)}' object has no attribute '${t}'${bl(t,r)}`)}let n=typeof e==`string`?Il:ol(e)?zl:Array.isArray(e)?Bl:e instanceof Qc?Vl:null;if(n&&Object.hasOwn(n,t))return new rl(e,n[t]);throw new z(`AttributeError`,`'${cl(e)}' object has no attribute '${t}'${n?bl(t,Object.keys(n)):``}`)}setAttribute(e,t){throw new z(`AttributeError`,`can't set attribute '${t}' on '${cl(e)}' (use its methods instead)`)}async call(e,t,n,r){if(e instanceof rl)return e.fn(e.self,t,n,this);if(e instanceof el){let r=kl(e.name,e.params,t,n);return e.fn(r,this)}if(e instanceof nl){if(++this.depth>200)throw this.depth=0,new z(`RecursionError`,`maximum function nesting reached (200 calls deep)`);try{let r=kl(e.name,e.params,t,n),i=new Sl(e.scope,!0);for(let[e,t]of Object.entries(r))i.vars.set(e,t);if(e.isLambda)return await this.eval(e.body,i);let a=this.line;try{await this.execBlock(e.body,i)}catch(e){if(e instanceof Tl)return e.value;throw e instanceof Cl||e instanceof wl?new z(`SyntaxError`,`'break' or 'continue' outside a loop`):e}finally{this.line=a}return null}finally{this.depth--}}throw new z(`TypeError`,`'${cl(e)}' object is not callable`,r?.line)}callValue(e,...t){return this.call(e,t,Object.create(null))}};function kl(e,t,n,r){let i=Object.create(null),a=0,o={...r},s=e===`<lambda>`?`lambda`:`${e}()`,c=!0;for(let e of t)if(e.kind===`marker`)c=!1;else if(e.kind===`varargs`)i[e.name]=sl(n.slice(a)),a=n.length,c=!1;else if(e.kind===`kwargs`){i[e.name]=new Qc(Object.entries(o));for(let e of Object.keys(o))delete o[e]}else if(c&&e.kind===`normal`&&a<n.length){if(e.name in o)throw new z(`TypeError`,`${s} got multiple values for argument '${e.name}'`);i[e.name]=n[a++]}else if(e.name in o)i[e.name]=o[e.name],delete o[e.name];else if(e.hasDefault)i[e.name]=e.default;else if(e.optional)i[e.name]=void 0;else throw new z(`TypeError`,`${s} is missing the argument '${e.name}'`);if(a<n.length){let e=t.filter(e=>e.kind===`normal`).length;throw new z(`TypeError`,`${s} takes ${e} positional argument${e===1?``:`s`} but ${n.length} were given`)}let l=Object.keys(o);if(l.length)throw new z(`TypeError`,`${s} got an unexpected keyword argument '${l[0]}'${bl(l[0],t.map(e=>e.name))}`);return i}var Al=(e,t)=>{if(typeof e==`boolean`)return Number(e);if(typeof e!=`number`)throw new z(`TypeError`,`${t} must be a number, not ${cl(e)}`);return e};function jl(e,t=0){let n=10**t,r=e*n,i=Math.round(r),a=Math.abs(r%1)===.5&&i%2!=0?i-1:i;return t?Number((a/n).toFixed(Math.max(0,t))):a}async function Ml(e,t,n,r){let i=[];for(let r of t)i.push([n?await e.callValue(n,r):r,r]);return i.sort((e,t)=>hl(e[0],t[0],`<`)),pl(r)&&i.reverse(),i.map(e=>e[1])}function Nl(e){let t=B(e,[`*args`],({args:t})=>new ll(e,t.length?dl(t[0]):``));return t.exception=!0,t}function Pl(e){let t=(t,n)=>B(t,[`*args`,`key=`,`default=`],async({args:r,key:i,default:a})=>{let o=r.length===1?[...e.iterate(r[0])]:[...r];if(!o.length){if(a!==void 0)return a;throw new z(`ValueError`,`${t}() of an empty sequence`)}let s=o[0],c=i?await e.callValue(i,s):s;for(let t of o.slice(1)){let r=i?await e.callValue(i,t):t;n(hl(r,c,`<`))&&(s=t,c=r)}return s});return{print:B(`print`,[`*values`,`sep=`,`end=`],({values:t,sep:n,end:r})=>(e.print(t.map(dl).join(n??` `)+(r??``)),null)),range:B(`range`,[`start`,`stop=`,`step=`],({start:e,stop:t,step:n})=>{t===void 0&&([e,t]=[0,e]);for(let r of[e,t,n??1])if(typeof r!=`number`||!Number.isInteger(r))throw new z(`TypeError`,`range() needs whole numbers (use a list comprehension for steps like 0.5)`);return new $c(e,t,n??1)}),len:B(`len`,[`value`],({value:e})=>{if(typeof e==`string`||Array.isArray(e))return e.length;if(e instanceof Qc)return e.size;if(e instanceof $c)return e.length;throw new z(`TypeError`,`object of type '${cl(e)}' has no len()`)}),abs:B(`abs`,[`x`],({x:e})=>Math.abs(Al(e,`abs()`))),round:B(`round`,[`number`,`ndigits=`],({number:e,ndigits:t})=>jl(Al(e,`round()`),t??0)),min:t(`min`,e=>e<0),max:t(`max`,e=>e>0),sum:B(`sum`,[`values`,`start=`],({values:t,start:n})=>{let r=n??0;for(let n of e.iterate(t))r=_l(`+`,r,n);return r}),pow:B(`pow`,[`base`,`exp`],({base:e,exp:t})=>_l(`**`,e,t)),divmod:B(`divmod`,[`a`,`b`],({a:e,b:t})=>sl([_l(`//`,e,t),_l(`%`,e,t)])),int:B(`int`,[`value=`],({value:e})=>{if(e===void 0)return 0;if(typeof e==`string`){let t=e.trim().replaceAll(`_`,``);if(!/^[+-]?\d+$/.test(t))throw new z(`ValueError`,`invalid whole number: ${fl(e)}`);return Number(t)}return Math.trunc(Al(e,`int()`))}),float:B(`float`,[`value=`],({value:e})=>{if(e===void 0)return 0;if(typeof e==`string`){let t=e.trim().toLowerCase(),n={inf:1/0,"+inf":1/0,"-inf":-1/0,infinity:1/0,nan:NaN};if(t in n)return n[t];let r=Number(t);if(!t||Number.isNaN(r))throw new z(`ValueError`,`could not convert to a number: ${fl(e)}`);return r}return Al(e,`float()`)}),str:B(`str`,[`value=`],({value:e})=>e===void 0?``:dl(e)),repr:B(`repr`,[`value`],({value:e})=>fl(e)),bool:B(`bool`,[`value=`],({value:e})=>e!==void 0&&pl(e)),list:B(`list`,[`values=`],({values:t})=>t===void 0?[]:[...e.iterate(t)]),tuple:B(`tuple`,[`values=`],({values:t})=>sl(t===void 0?[]:e.iterate(t))),dict:B(`dict`,[`pairs=`,`**entries`],({pairs:t,entries:n})=>{let r=new Qc;if(t instanceof Qc)for(let[e,n]of t.entries())r.set(e,n);else if(t!==void 0)for(let n of e.iterate(t)){let t=[...e.iterate(n)];if(t.length!==2)throw new z(`ValueError`,`dict() needs pairs of (key, value)`);r.set(t[0],t[1])}for(let[e,t]of n.entries())r.set(e,t);return r}),enumerate:B(`enumerate`,[`values`,`start=`],({values:t,start:n})=>[...e.iterate(t)].map((e,t)=>sl([t+(n??0),e]))),zip:B(`zip`,[`*iterables`],({iterables:t})=>{let n=t.map(t=>[...e.iterate(t)]),r=n.length?Math.min(...n.map(e=>e.length)):0;return Array.from({length:r},(e,t)=>sl(n.map(e=>e[t])))}),sorted:B(`sorted`,[`values`,`key=`,`reverse=`],({values:t,key:n,reverse:r})=>Ml(e,[...e.iterate(t)],n,r)),reversed:B(`reversed`,[`values`],({values:t})=>[...e.iterate(t)].reverse()),any:B(`any`,[`values`],({values:t})=>[...e.iterate(t)].some(pl)),all:B(`all`,[`values`],({values:t})=>[...e.iterate(t)].every(pl)),map:B(`map`,[`function`,`*iterables`],async({function:t,iterables:n})=>{let r=n.map(t=>[...e.iterate(t)]),i=Math.min(...r.map(e=>e.length)),a=[];for(let n=0;n<i;n++)a.push(await e.call(t,r.map(e=>e[n]),Object.create(null)));return a}),filter:B(`filter`,[`function`,`values`],async({function:t,values:n})=>{let r=[];for(let i of e.iterate(n))pl(t===null?i:await e.callValue(t,i))&&r.push(i);return r}),isinstance:B(`isinstance`,[`value`,`types`],({value:e,types:t})=>{let n=ol(t)?t:[t],r=cl(e);return n.some(e=>e instanceof el&&(e.name===r||e.name===`float`&&r===`int`))}),type:B(`type`,[`value`],({value:e})=>cl(e)),Exception:Nl(`Exception`),ValueError:Nl(`ValueError`),TypeError:Nl(`TypeError`),RuntimeError:Nl(`RuntimeError`)}}var Fl=(e,t,n)=>(r,i,a,o)=>n(r,kl(e,t.map(tl),i,a),o),Il={upper:Fl(`upper`,[],e=>e.toUpperCase()),lower:Fl(`lower`,[],e=>e.toLowerCase()),title:Fl(`title`,[],e=>e.replace(/\w\S*/g,e=>e[0].toUpperCase()+e.slice(1).toLowerCase())),capitalize:Fl(`capitalize`,[],e=>e.charAt(0).toUpperCase()+e.slice(1).toLowerCase()),strip:Fl(`strip`,[`chars=`],(e,{chars:t})=>t==null?e.trim():Ll(e,t,!0,!0)),lstrip:Fl(`lstrip`,[`chars=`],(e,{chars:t})=>t==null?e.trimStart():Ll(e,t,!0,!1)),rstrip:Fl(`rstrip`,[`chars=`],(e,{chars:t})=>t==null?e.trimEnd():Ll(e,t,!1,!0)),split:Fl(`split`,[`sep=`,`maxsplit=`],(e,{sep:t,maxsplit:n})=>{let r=t==null?e.trim().split(/\s+/).filter(Boolean):e.split(t);if(n!==void 0&&n>=0&&r.length>n+1){let e=t??` `;r=[...r.slice(0,n),r.slice(n).join(e)]}return r}),join:Fl(`join`,[`values`],(e,{values:t},n)=>[...n.iterate(t)].map(e=>{if(typeof e!=`string`)throw new z(`TypeError`,`join() needs strings, found ${cl(e)}`);return e}).join(e)),replace:Fl(`replace`,[`old`,`new`],(e,{old:t,new:n})=>e.split(t).join(n)),startswith:Fl(`startswith`,[`prefix`],(e,{prefix:t})=>(ol(t)?t:[t]).some(t=>e.startsWith(t))),endswith:Fl(`endswith`,[`suffix`],(e,{suffix:t})=>(ol(t)?t:[t]).some(t=>e.endsWith(t))),find:Fl(`find`,[`sub`],(e,{sub:t})=>e.indexOf(t)),count:Fl(`count`,[`sub`],(e,{sub:t})=>t?e.split(t).length-1:e.length+1),format:Fl(`format`,[`*args`,`**kwargs`],(e,{args:t,kwargs:n})=>{let r=0;return e.replace(/\{\{|\}\}|\{([^{}:!]*)(?:!([rs]))?(?::([^{}]*))?\}/g,(e,i,a,o)=>{if(e===`{{`)return`{`;if(e===`}}`)return`}`;let s;if(s=i===``?t[r++]:/^\d+$/.test(i)?t[Number(i)]:n.get(i),s===void 0)throw new z(`KeyError`,`format field '${i}' has no value`);return a===`r`&&(s=fl(s)),yl(s,o??``)})}),isdigit:Fl(`isdigit`,[],e=>/^\d+$/.test(e)),zfill:Fl(`zfill`,[`width`],(e,{width:t})=>e.padStart(t,`0`))};function Ll(e,t,n,r){let i=0,a=e.length;if(n)for(;i<a&&t.includes(e[i]);)i++;if(r)for(;a>i&&t.includes(e[a-1]);)a--;return e.slice(i,a)}var Rl={index:Fl(`index`,[`value`],(e,{value:t})=>{let n=e.findIndex(e=>ml(e,t));if(n<0)throw new z(`ValueError`,`${fl(t)} is not in the ${cl(e)}`);return n}),count:Fl(`count`,[`value`],(e,{value:t})=>e.filter(e=>ml(e,t)).length)},zl={...Rl},Bl={...Rl,append:Fl(`append`,[`value`],(e,{value:t})=>(e.push(t),null)),extend:Fl(`extend`,[`values`],(e,{values:t},n)=>(e.push(...n.iterate(t)),null)),insert:Fl(`insert`,[`index`,`value`],(e,{index:t,value:n})=>(e.splice(t<0?Math.max(0,e.length+t):t,0,n),null)),pop:Fl(`pop`,[`index=`],(e,{index:t})=>{if(!e.length)throw new z(`IndexError`,`pop from an empty list`);let n=El(e,t??-1,e.length);return e.splice(n,1)[0]}),remove:Fl(`remove`,[`value`],(e,{value:t})=>{let n=e.findIndex(e=>ml(e,t));if(n<0)throw new z(`ValueError`,`${fl(t)} is not in the list`);return e.splice(n,1),null}),reverse:Fl(`reverse`,[],e=>(e.reverse(),null)),sort:Fl(`sort`,[`key=`,`reverse=`],async(e,{key:t,reverse:n},r)=>{let i=await Ml(r,e,t,n);return e.splice(0,e.length,...i),null}),copy:Fl(`copy`,[],e=>[...e]),clear:Fl(`clear`,[],e=>(e.length=0,null))},Vl={get:Fl(`get`,[`key`,`default=`],(e,{key:t,default:n})=>e.has(t)?e.get(t):n??null),keys:Fl(`keys`,[],e=>e.keys()),values:Fl(`values`,[],e=>e.values()),items:Fl(`items`,[],e=>e.entries().map(e=>sl(e))),update:Fl(`update`,[`other=`,`**entries`],(e,{other:t,entries:n})=>{if(t instanceof Qc)for(let[n,r]of t.entries())e.set(n,r);for(let[t,r]of n.entries())e.set(t,r);return null}),pop:Fl(`pop`,[`key`,`default=`],(e,{key:t,default:n})=>{if(e.has(t)){let n=e.get(t);return e.delete(t),n}if(n!==void 0)return n;throw new z(`KeyError`,fl(t))}),setdefault:Fl(`setdefault`,[`key`,`default=`],(e,{key:t,default:n})=>(e.has(t)||e.set(t,n??null),e.get(t))),copy:Fl(`copy`,[],e=>new Qc(e.entries())),clear:Fl(`clear`,[],e=>(e.map.clear(),null))};function Hl(){let e=(e,t)=>B(e,[`x`],({x:n})=>t(Al(n,`math.${e}()`)));return new il(`module`,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN,sqrt:e(`sqrt`,e=>{if(e<0)throw new z(`ValueError`,`math domain error`);return Math.sqrt(e)}),sin:e(`sin`,Math.sin),cos:e(`cos`,Math.cos),tan:e(`tan`,Math.tan),asin:e(`asin`,Math.asin),acos:e(`acos`,Math.acos),atan:e(`atan`,Math.atan),sinh:e(`sinh`,Math.sinh),cosh:e(`cosh`,Math.cosh),tanh:e(`tanh`,Math.tanh),atan2:B(`atan2`,[`y`,`x`],({y:e,x:t})=>Math.atan2(Al(e,`y`),Al(t,`x`))),degrees:e(`degrees`,e=>e*180/Math.PI),radians:e(`radians`,e=>e*Math.PI/180),floor:e(`floor`,Math.floor),ceil:e(`ceil`,Math.ceil),trunc:e(`trunc`,Math.trunc),fabs:e(`fabs`,Math.abs),exp:e(`exp`,Math.exp),log:B(`log`,[`x`,`base=`],({x:e,base:t})=>{if(Al(e,`math.log()`)<=0)throw new z(`ValueError`,`math domain error`);return t===void 0?Math.log(e):Math.log(e)/Math.log(t)}),log10:e(`log10`,Math.log10),log2:e(`log2`,Math.log2),pow:B(`pow`,[`x`,`y`],({x:e,y:t})=>Al(e,`x`)**Al(t,`y`)),hypot:B(`hypot`,[`*coordinates`],({coordinates:e})=>Math.hypot(...e.map(e=>Al(e,`coordinate`)))),isclose:B(`isclose`,[`a`,`b`,`rel_tol=`,`abs_tol=`],({a:e,b:t,rel_tol:n=1e-9,abs_tol:r=0})=>Math.abs(e-t)<=Math.max(n*Math.max(Math.abs(e),Math.abs(t)),r)),isfinite:e(`isfinite`,Number.isFinite),isnan:e(`isnan`,Number.isNaN),copysign:B(`copysign`,[`x`,`y`],({x:e,y:t})=>Math.sign(t)*Math.abs(e)||(Object.is(t,-0)?-Math.abs(e):Math.abs(e)))})}function Ul(){let e=0,t=()=>{e=e+0x6d2b79f5|0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296};return new il(`module`,{seed:B(`seed`,[`value=`],({value:t})=>(e=Math.trunc(Al(t??0,`seed`)),null)),random:B(`random`,[],()=>t()),uniform:B(`uniform`,[`a`,`b`],({a:e,b:n})=>e+(n-e)*t()),randint:B(`randint`,[`a`,`b`],({a:e,b:n})=>e+Math.floor(t()*(n-e+1))),choice:B(`choice`,[`values`],({values:e})=>{if(!e.length)throw new z(`IndexError`,`cannot choose from an empty sequence`);return e[Math.floor(t()*e.length)]}),gauss:B(`gauss`,[`mu=`,`sigma=`],({mu:e=0,sigma:n=1})=>e+n*Math.sqrt(-2*Math.log(1-t()))*Math.cos(2*Math.PI*t()))})}var Wl=[...C,`honeycomb`],Gl=Object.keys(pe),Kl=[`surface-edge`,`surface-dual`],ql=[...Wl,...Gl,...Kl],Jl={"schwarz-p":`primitive`,schwarz:`primitive`,"i-wp":`iwp`,"schoen-iwp":`iwp`,"body-centered-cubic":`bcc`,"octet-truss":`octet`,"face-centered-cubic":`fcc`,"truncated-octahedron":`kelvin`},Yl=[`draft`,`balanced`,`fine`],Xl=[`standard`,`manifold-dual-contouring`,`webgpu`,`webgpu-tolerance`],Zl=[`all`,`exterior`,`separate`,`faces`],Ql=[`fill`,`preserve`,`exclude`,`reinforce`,`thickness`,`lattice`],$l=[`customCell`,`faceCell`,`solidCell`,`csvThickness`],V=(e,t=`ValueError`)=>{throw new z(t,e)},H=e=>e!=null;function eu(e){if(e!==void 0){if(Array.isArray(e))return e.map(eu);if(e instanceof $c)return[...e];if(e instanceof Qc){let t={};for(let[n,r]of e.entries())typeof n!=`string`&&V(`setting names must be strings`,`TypeError`),t[n]=eu(r);return t}return(e instanceof al||e instanceof il)&&V(`a ${cl(e)} can't be used as a setting value`,`TypeError`),e}}function tu(e){return Array.isArray(e)||ArrayBuffer.isView(e)?Array.from(e,tu):e&&typeof e==`object`?new Qc(Object.entries(e).map(([e,t])=>[e,tu(t)])):e??null}function U(e,t,{min:n,above:r,max:i,whole:a=!1}={}){return typeof e!=`boolean`&&typeof e==`number`&&Number.isFinite(e)||V(`${t} must be a number, not ${e===void 0?`nothing`:fl(e)}`,`TypeError`),a&&!Number.isInteger(e)&&V(`${t} must be a whole number`),r!==void 0&&!(e>r)&&V(`${t} must be more than ${r}`),n!==void 0&&e<n&&V(`${t} must be at least ${n}`),i!==void 0&&e>i&&V(`${t} must be at most ${i}`),e}function nu(e,t){let n=Array.isArray(e)?e:null;return n&&n.length===3||V(`${t} must be a point like (x, y, z)`,`TypeError`),n.map((e,n)=>U(e,`${t}[${n}]`))}function ru(e,t,n){let r=Array.isArray(e)?e:null;return r&&r.length===2||V(`${t} must be a pair like (start, end)`,`TypeError`),r.map((e,r)=>U(e,`${t}[${r}]`,n))}function iu(e,t,n){let r=typeof e==`string`?e.toLowerCase().replaceAll(`_`,`-`).replaceAll(` `,`-`):e;return n.includes(r)||V(`${t} must be one of ${n.map(e=>fl(e)).join(`, `)}, not ${fl(e)}`),r}function au(e,t){return e===void 0||(typeof e!=`boolean`&&V(`${t} must be True or False`,`TypeError`),e)}var ou=e=>{typeof e!=`string`&&V(`the lattice type must be a name like "gyroid", not ${fl(e)}`,`TypeError`);let t=e.toLowerCase().replaceAll(`_`,`-`).replaceAll(` `,`-`),n=Jl[t]??t;return i.includes(n)&&V(`use ${n.replaceAll(`-`,`_`)}(...) for the ${e} lattice`),!ql.includes(n)&&![`custom`,`custom-face`,`custom-solid`].includes(n)&&V(`unknown lattice type ${fl(e)}. Types: ${ql.map(e=>e.replaceAll(`-`,`_`)).join(`, `)}`),n},su=e=>structuredClone(e),cu=e=>e.replace(/[A-Z]/g,e=>`_`+e.toLowerCase());function lu(e,t){typeof t!=`string`&&V(`a file name must be a string like "stress.csv", not ${fl(t)}`,`TypeError`);let n=e.readFile?.(t);return n||V(`no file named ${fl(t)} is added to this script. Add it with Files → Add file`,`FileNotFoundError`),n}function uu(e,t){let n=lu(e,t);return n.text===void 0&&V(`${t} is not a text file`),n.text}function du(e,t){try{return t()}catch(t){if(t instanceof z)throw t;V(`${e}: ${t.message}`)}}var fu=e=>/\.json$/i.test(e),pu=(e,t)=>du(t,()=>JSON.parse(uu(e,t))),mu=(e,t)=>{let n=t.partCenter?.();return n?{...e,sourceCenter:[...n]}:e},hu=class extends al{static pyTypeName=`field`;constructor(e){super(),this.layer=e}pyRepr(){return`<${this.layer.source} field ${this.layer.thickness.join(` → `)} mm>`}};function gu(e,t,{range:n,thickness:r,curve:i,combine:a}){let o={source:e,...t},s=ru(eu(n),`range`);return s[0]===s[1]&&V(`range needs two different values`),[`surface`,`point`,`line`].includes(e)&&s.some(e=>e<0)&&V(`distances in range cannot be negative`),o.range=s,o.thickness=ru(eu(r),`thickness`,{above:0}),o.curve=iu(i??`linear`,`curve`,d),H(a)&&(o.combine=iu(a,`combine`,c)),new hu(o)}var _u=class extends al{static pyTypeName=`shape`;constructor(e){super(),this.region=e}pyRepr(){return`<${this.region.shape} at ${this.region.center.join(`, `)}>`}},vu={type:[`name`],spacing:[`x`,`y=`,`z=`],thickness:[`value`],rotate:[`z`],phase:[`x=`,`y=`,`z=`],anchor:[`where`],grade:[`axis`,`cell_end=`,`thickness_end=`],level:[`offset`,`end=`,`axis=`],shell:[`thickness`,`coverage=`,`cavity=`,`faces=`,`blend=`],no_shell:[],fields:[`*layers`,`minimum=`,`maximum=`],distance_grade:[`outer`,`radius`,`point=`,`end=`,`surface=`,`faces=`,`path=`,`smooth=`,`target=`,`minimum=`,`maximum=`,`ramp=`],region:[`shape`,`mode=`,`thickness=`,`change=`,`band=`,`cell=`],clear_regions:[],joints:[`fillet=`,`scale=`],edge_struts:[`angle=`,`diameter=`],attach:[`band=`,`extra=`],cylindrical:[`center=`,`sectors=`,`bore=`,`axial=`,`straight=`],spherical:[`center=`,`sectors=`,`bore=`,`bands=`,`polar_cutoff=`],remove_loose_pieces:[`on=`],sharp_edges:[`on=`],surface_ties:[`on=`],quality:[`level`],sample_spacing:[`mm`],mesher:[`name`,`tolerance=`,`min_feature=`],short_beams:[`diameter`,`max_length`],csv_thickness:[`file`,`units=`,`frame=`,`outside=`,`blend=`],drain_holes:[`diameter=`,`count=`,`sides=`],keep_imported:[],set:[`**settings`],get:[`name`],settings:[],copy:[]},yu=class e extends al{static pyTypeName=`lattice`;static pyParams=vu;constructor(e,t){super(),this.p=e,this.host=t}pyRepr(){let e=this.p;return e.stochastic?`<${e.pattern} lattice, spacing ${e.stochastic.minimumSpacing} mm, beams ${e.stochastic.diameter} mm>`:`<${e.pattern} lattice, cell ${e.cellDimensions?e.cellDimensions.join(` × `):e.cell} mm, thickness ${e.thickness} mm>`}get stochastic(){return!!this.p.stochastic}periodicOnly(e){this.stochastic&&V(`${e} isn't available for ${this.p.pattern} lattices`),Kl.includes(this.p.pattern)&&V(`${e} isn't available for surface mesh lattices`)}py_type({name:e}){let t=ou(e);return this.stochastic&&V(`use voronoi(), surface_voronoi() or delaunay() to make a stochastic lattice`),this.p.pattern=t,this}py_spacing({x:e,y:t,z:n}){return this.periodicOnly(`spacing`),this.p.cell=U(e,`x`,{above:0}),H(t)||H(n)?this.p.cellDimensions=[this.p.cell,U(t??e,`y`,{above:0}),U(n??e,`z`,{above:0})]:delete this.p.cellDimensions,this}py_thickness({value:e}){return this.stochastic&&V(`set beam diameters with voronoi(diameter=...)`),this.p.thickness=U(e,`thickness`,{above:0}),this}py_rotate({z:e}){return this.periodicOnly(`rotate()`),this.p.rotationZ=U(e,`z`),this}py_phase({x:e,y:t,z:n}){return this.periodicOnly(`phase()`),this.p.phase=[e??0,t??0,n??0].map((e,t)=>U(e,`xyz`[t])),this}py_anchor({where:e}){return this.periodicOnly(`anchor()`),typeof e==`string`?(this.p.anchor=iu(e,`anchor`,[`min`,`center`]),delete this.p.anchorPoint):(this.p.anchor=`custom`,this.p.anchorPoint=nu(eu(e),`anchor`)),this}py_grade({axis:e,cell_end:t,thickness_end:n}){return this.periodicOnly(`grade()`),e===null||e===`none`?(this.p.gradient=`none`,this):(this.p.gradient=iu(e,`axis`,[`x`,`y`,`z`]),delete this.p.thicknessFields,delete this.p.radialThickness,this.p.cellEnd=H(t)?U(t,`cell_end`,{above:0}):this.p.cell,this.p.thicknessEnd=H(n)?U(n,`thickness_end`,{above:0}):this.p.thickness,this)}py_level({offset:e,end:t,axis:n}){return S(this.p.pattern)||V(`level() is for the TPMS sheets (gyroid, diamond, primitive, iwp, neovius)`),U(e,`offset`)?this.p.tpmsOffset=e:delete this.p.tpmsOffset,H(t)||H(n)?(H(t)&&H(n)||V(`level() needs both end and axis to vary the level`),this.p.tpmsOffsetGrade={axis:iu(n,`axis`,[`x`,`y`,`z`]),end:U(t,`end`)}):delete this.p.tpmsOffsetGrade,this}py_shell({thickness:e,coverage:t,cavity:n,faces:r,blend:i}){this.stochastic&&V(`stochastic lattices don't have a shell setting`),this.p.shell=U(e,`thickness`,{min:0});for(let e of[`cavityShell`,`shellFaces`,`shellBlend`])delete this.p[e];if(this.p.shellCoverage=iu(t??(H(r)?`faces`:H(n)?`separate`:`all`),`coverage`,Zl),this.p.shellCoverage===`separate`?this.p.cavityShell=U(n??.8,`cavity`,{above:0}):H(n)&&V(`cavity= needs coverage="separate"`),this.p.shellCoverage===`faces`?this.p.shellFaces=bu(r,this.host):H(r)&&V(`faces= needs coverage="faces"`),H(i)&&U(i,`blend`,{min:0})>0&&(this.p.shellBlend=i),!this.p.shell){this.p.shellCoverage=`all`;for(let e of[`cavityShell`,`shellFaces`,`shellBlend`])delete this.p[e]}return this}py_no_shell(){return this.py_shell({thickness:0})}py_fields({layers:e,minimum:t,maximum:n}){if(this.periodicOnly(`fields()`),!e.length)return delete this.p.thicknessFields,this;let r=e.length===1&&Array.isArray(e[0])?e[0]:e;return this.p.thicknessFields={minimum:H(t)?U(t,`minimum`,{above:0}):a,...H(n)?{maximum:U(n,`maximum`,{above:0})}:{},layers:r.map((e,t)=>{e instanceof hu||V(`fields() takes fields like surface_field(...), not ${cl(e)}`,`TypeError`);let{combine:n,...r}=su(e.layer);return t?{...r,combine:n??`max`}:r})},this.p.radialThickness&&!this.p.radialThickness.target&&delete this.p.radialThickness,this.p.gradient=`none`,this}py_distance_grade({outer:e,radius:t,point:n,end:r,surface:i,faces:a,path:o,smooth:s,target:c,minimum:l,maximum:u,ramp:d}){this.periodicOnly(`distance_grade()`),[H(n),i===!0,H(a),H(o)].filter(Boolean).length!==1&&V(`distance_grade() needs one of point=, surface=True, faces= or path=`);let f={};i===!0?f.surface=!0:H(a)?f.faces=bu(a,this.host):H(o)?(f.smooth=!!s,f.path=eu(o).map((e,t)=>nu(e,`path[${t}]`))):(f.center=nu(eu(n),`point`),H(r)&&(f.end=nu(eu(r),`end`)));let p=iu(c??`lattice`,`target`,[`lattice`,`shell`,`offset`]);return p!==`lattice`&&(f.target=p),f.radius=U(t,`radius`,{above:0}),f.outer=U(e,`outer`),H(l)&&(f.minimum=U(l,`minimum`)),H(u)&&(f.maximum=U(u,`maximum`)),H(d)&&(f.ramp=eu(d).map((e,t)=>ru(e,`ramp[${t}]`))),this.p.radialThickness=f,p===`lattice`&&delete this.p.thicknessFields,this.p.gradient=`none`,this}py_region({shape:e,mode:t,thickness:n,change:r,band:i,cell:a}){this.periodicOnly(`region()`),e instanceof _u||V(`region() takes a shape like box(...), sphere(...) or cylinder(...)`,`TypeError`);let o={...su(e.region),mode:iu(t??`exclude`,`mode`,Ql)};return o.mode===`reinforce`&&(o.thickness=U(n??2,`thickness`,{above:0})),o.mode===`thickness`&&(o.delta=U(r??.4,`change`),o.band=U(i??1,`band`,{above:0})),o.mode===`lattice`&&(o.shape!==`box`&&V(`cell-size regions must be boxes`),o.cell=U(a??3,`cell`,{above:0}),o.band=U(i??1,`band`,{above:0})),this.p.regions=[...this.p.regions??[],o],this}py_clear_regions(){return this.p.regions=[],this}py_joints({fillet:e,scale:t}){let n={};H(e)&&U(e,`fillet`,{min:0})&&(n.fillet=e),H(t)&&U(t,`scale`,{min:1,max:3})!==1&&(n.nodeScale=t);let r=Object.keys(n).length>0;return this.stochastic?r?this.p.stochastic.joints=n:delete this.p.stochastic.joints:(!Gl.includes(this.p.pattern)&&this.p.pattern!==`custom`&&V(`joints() is for strut lattices`),r?this.p.strutJoints=n:delete this.p.strutJoints),this}py_edge_struts({angle:e,diameter:t}){return this.stochastic&&V(`edge struts aren't available for stochastic lattices`),e===0||t===0?(delete this.p.featureEdges,this):(this.p.featureEdges={angle:U(e??30,`angle`,{above:0,max:179}),diameter:U(t??1.2,`diameter`,{above:0})},this)}py_attach({band:e,extra:t}){return this.periodicOnly(`attach()`),e===0?(delete this.p.attachment,this):(this.p.attachment={band:U(e??2,`band`,{above:0}),extraThickness:U(t??.6,`extra`,{min:0})},this)}conformal(e,{center:t,sectors:n,bore:r,axial:i,straight:a,bands:o,polar_cutoff:s}){if(this.periodicOnly(`${e}()`),delete this.p.cylindrical,delete this.p.spherical,t===null)return this;let c={center:nu(eu(t??[0,0,0]),`center`),sectors:U(n??8,`sectors`,{min:3,whole:!0}),bore:U(r??4,`bore`,{above:0})};return e===`cylindrical`?(c.axial=U(i??8,`axial`,{above:0}),a===!0&&(c.straight=!0)):(c.bands=U(o??4,`bands`,{min:2,whole:!0}),c.polarCutoff=U(s??35,`polar_cutoff`,{above:0,max:89.999})),this.p[e]=c,this}py_cylindrical(e){return this.conformal(`cylindrical`,e)}py_spherical(e){return this.conformal(`spherical`,e)}toggle(e,t,n){return au(t,n)?this.p[e]=!0:delete this.p[e],this}py_remove_loose_pieces({on:e}){return this.toggle(`removeLoosePieces`,e,`on`)}py_surface_ties({on:e}){return this.toggle(`surfaceTies`,e,`on`)}py_sharp_edges({on:e}){return au(e,`on`)?delete this.p.sharpEdges:this.p.sharpEdges=!1,this}target(){return this.stochastic?this.p.stochastic:this.p}py_quality({level:e}){let t=this.target();return t.quality=iu(e,`quality`,Yl),delete t.sampleSpacing,!this.stochastic&&this.p.mesher===`webgpu-tolerance`&&(this.p.mesher=`standard`),this}py_sample_spacing({mm:e}){let t=this.target();return t.quality=`balanced`,t.sampleSpacing=U(e,`spacing`,{above:0}),this}py_mesher({name:e,tolerance:t,min_feature:n}){return this.stochastic&&V(`stochastic lattices use their own mesher`),this.p.mesher=iu(e,`mesher`,Xl),delete this.p.meshTolerance,delete this.p.meshMinFeature,this.p.mesher===`webgpu-tolerance`?(this.p.quality=`fine`,delete this.p.sampleSpacing,this.p.meshTolerance=U(t??.2,`tolerance`,{above:0}),H(n)&&U(n,`min_feature`,{min:0})>0&&(this.p.meshMinFeature=n)):(H(t)||H(n))&&V(`tolerance= and min_feature= are for the "webgpu-tolerance" mesher`),this}py_short_beams({diameter:e,max_length:t}){return this.stochastic||V(`short_beams() is for voronoi and delaunay lattices`),e===null?(delete this.p.stochastic.diameterOverride,this):(this.p.stochastic.diameterOverride={diameter:U(e,`diameter`,{above:0}),maximumLength:U(t,`max_length`,{above:0})},this)}py_csv_thickness({file:e,units:t,frame:n,outside:r,blend:i}){if(this.periodicOnly(`csv_thickness()`),e===null)return delete this.p.csvThickness,this;let a=e=>e.partCenter?.()??null,o;if(fu(e))o={...pu(this.host,e)},delete o.sourceCenter,o.frame===`source`&&(o.sourceCenter=[...a(this.host)??V(`load the part before reading source-coordinate data`)]);else{let c=iu(n??`center`,`frame`,[`center`,`min`,`source`]),l=iu(r??`clamp`,`outside`,[`clamp`,`base`,`blend`]);l===`blend`&&!H(i)&&V(`outside="blend" needs blend= (mm)`),o=du(e,()=>s(uu(this.host,e),iu(t??`mm`,`units`,[`mm`,`cm`,`in`]),c,l,a(this.host)??void 0,H(i)?U(i,`blend`,{above:0}):void 0))}return du(e,()=>y(o)),this.p.csvThickness=o,this}py_drain_holes({diameter:e,count:t,sides:n}){this.periodicOnly(`drain_holes()`),this.p.shell>0||V(`drain_holes() needs a shell: call .shell(...) first`),this.host.drainHoles||V(`drain holes need a part`);let r={diameter:U(e??2.5,`diameter`,{above:0}),perSide:U(t??1,`count`,{min:1,max:12,whole:!0}),sides:{both:[`bottom`,`top`],bottom:[`bottom`],top:[`top`]}[iu(n??`both`,`sides`,[`both`,`bottom`,`top`])]},{regions:i,message:a}=du(`drain_holes()`,()=>this.host.drainHoles(this.toSettings(),r));return a&&this.host.log(a),this.p.regions=[...this.p.regions??[],...i],this}py_keep_imported(){let e=this.host.getSettings();for(let t of $l)e[t]!==void 0&&(this.p[t]=e[t]);e.thicknessFields?.layers.some(e=>e.source===`data`)&&(this.p.thicknessFields=e.thicknessFields);let t=(e.regions??[]).filter(e=>e.shape===`mesh`);return t.length&&(this.p.regions=[...(this.p.regions??[]).filter(e=>e.shape!==`mesh`),...t]),this}py_set({settings:e}){for(let[t,n]of e.entries())n===null?delete this.p[t]:this.p[t]=eu(n);return this}py_get({name:e}){return tu(this.p[e])}py_settings(){return tu(this.p)}py_copy(){return new e(su(this.p),this.host)}toSettings(){let e=su(this.p);if(e.stochastic)return{pattern:e.pattern,stochastic:e.stochastic};let t=Sc(e.pattern);return t.surface&&(e.cell=8),t.solid&&(e.thickness=1),e.gradient??=`none`,e.gradient===`none`&&(e.cellEnd=e.cell,e.thicknessEnd=e.thickness),t.periodic||(e.rotationZ=0,e.phase=[0,0,0],e.anchor=`min`,delete e.anchorPoint,delete e.cellDimensions),t.regions||(e.regions=[]),e}};function bu(e,t){let n=eu(e);return n===!0||n===void 0?t.chosenFaces():(Array.isArray(n)&&n.every(e=>Array.isArray(e)&&e.length===2&&e.every(Number.isInteger))||V(`faces= takes chosen_faces()`,`TypeError`),n)}function xu(e,t=8,n=1.2){return{pattern:e,cell:t,thickness:n,anchor:`min`,regions:[],rotationZ:0,phase:[0,0,0],gradient:`none`,cellEnd:t,thicknessEnd:n,shell:0,shellCoverage:`all`,quality:`balanced`,mesher:`standard`}}function Su(e,t){let n=U(t.spacing??4,`spacing`,{above:0}),r=U(t.diameter??.8,`diameter`,{above:0}),i={seed:U(t.seed??1,`seed`,{min:0,max:0xffffffff,whole:!0}),minimumSpacing:n,maximumSpacing:H(t.end_spacing)?U(t.end_spacing,`end_spacing`,{min:n}):n,minimumLength:U(t.min_length??0,`min_length`,{min:0}),largestComponent:au(t.largest_only??!1,`largest_only`),connectBoundary:e===`voronoi`&&au(t.connect_boundary??!1,`connect_boundary`),surfaceSeeds:e===`voronoi`&&au(t.surface_seeds??!1,`surface_seeds`),diameter:r,endDiameter:H(t.end_diameter)?U(t.end_diameter,`end_diameter`,{above:0}):r,quality:`balanced`};return e===`foam`?i.foam={connections:U(t.connections??4,`connections`,{min:2,max:12,whole:!0}),direction:iu(t.direction??`z`,`direction`,[`x`,`y`,`z`]),influence:U(t.influence??.5,`influence`,{min:0,max:.9})}:e===`branched`?i.branches={direction:iu(t.direction??`z`,`direction`,[`x`,`y`,`z`,`-x`,`-y`,`-z`]),influence:U(t.influence??.5,`influence`,{min:0,max:.9})}:(H(t.connections)||H(t.direction)||H(t.influence))&&V(`connections is for foam(); direction and influence are for foam() and branched()`),e!==`voronoi`&&(t.connect_boundary||t.surface_seeds)&&V(`connect_boundary and surface_seeds are for voronoi()`),{pattern:e,stochastic:i}}var Cu=e=>({triangles:e.triangles??null,volume:e.topology?.volume??null,density:e.relativeDensity??null,seconds:e.seconds??null,engine:e.engine===`native`?`native`:`browser`,closed:e.topology?!e.topology.openEdges&&!e.topology.nonManifoldEdges:null,reused:!!e.reused});function wu(e){let t=t=>new yu(t,e),r=e=>e==null?null:(e instanceof yu||V(`expected a lattice, not ${cl(e)}`,`TypeError`),e),i=async t=>{let n=r(t);if(!n)return;let{ignored:i=[]}=await e.applySettings(n.toSettings())??{};i.length&&e.log(`Note: ${n.p.pattern} doesn't use ${i.map(cu).join(`, `)}, so ${i.length===1?`it was`:`they were`} left out.`)},a=e=>B(e.replaceAll(`-`,`_`),[`spacing=`,`diameter=`,`end_spacing=`,`end_diameter=`,`seed=`,`min_length=`,`largest_only=`,`connect_boundary=`,`surface_seeds=`,...e===`foam`?[`connections=`,`direction=`,`influence=`]:e===`branched`?[`direction=`,`influence=`]:[]],n=>t(Su(e,n))),o=(e,t,n)=>B(`${e}_field`,[...t,`range`,`thickness`,`curve=`,`combine=`],t=>gu(e,n(t),t));return{lattice:B(`lattice`,[`type`,`cell=`,`thickness=`],({type:e,cell:n,thickness:r})=>{let i=ou(e);return t(xu(i,H(n)?U(n,`cell`,{above:0}):8,H(r)?U(r,`thickness`,{above:0}):1.2))}),voronoi:a(`voronoi`),surface_voronoi:a(`surface-voronoi`),delaunay:a(`delaunay`),foam:a(`foam`),branched:a(`branched`),current_design:B(`current_design`,[],()=>t(su(e.getSettings()))),custom_cell:B(`custom_cell`,[`file`,`cell=`,`thickness=`],({file:n,cell:r,thickness:i})=>{let a=fu(n)?pu(e,n):du(n,()=>j(uu(e,n))),o={nodes:a?.nodes,beams:a?.beams};return du(n,()=>se(o)),t({...xu(`custom`,H(r)?U(r,`cell`,{above:0}):8,H(i)?U(i,`thickness`,{above:0}):1.2),customCell:o})}),face_cell:B(`face_cell`,[`file`,`cell=`,`thickness=`],({file:n,cell:r,thickness:i})=>{let a=pu(e,n),o={nodes:a?.nodes,faces:a?.faces};return du(n,()=>ce(o)),t({...xu(`custom-face`,H(r)?U(r,`cell`,{above:0}):8,H(i)?U(i,`thickness`,{above:0}):1.2),faceCell:o})}),solid_cell:B(`solid_cell`,[`file`,`cell=`],({file:n,cell:r})=>{let i=lu(e,n),a=fu(n)?pu(e,n):du(n,()=>Zo(i.base64===void 0?new TextEncoder().encode(i.text):Jo(i.base64)));return(!Array.isArray(a)||!a.length||a.length%9||!a.every(e=>Number.isFinite(e)&&e>=0&&e<=1))&&V(`${n}: use a closed STL with every triangle in the 0–1 cube`),t({...xu(`custom-solid`,H(r)?U(r,`cell`,{above:0}):8,1),solidCell:a})}),surface_field:o(`surface`,[],()=>({})),point_field:o(`point`,[`point`],({point:e})=>({point:nu(eu(e),`point`)})),line_field:o(`line`,[`start`,`end`],({start:e,end:t})=>{let n=nu(eu(e),`start`),r=nu(eu(t),`end`);return n.every((e,t)=>e===r[t])&&V(`the line needs two different points`),{point:n,end:r}}),axis_field:o(`axis`,[`axis`],({axis:e})=>({axis:iu(e,`axis`,[`x`,`y`,`z`])})),data_field:B(`data_field`,[`file`,`range`,`thickness`,`units=`,`curve=`,`combine=`],t=>{let r;return fu(t.file)?(r={...pu(e,t.file)},delete r.sourceCenter):r=du(t.file,()=>g(uu(e,t.file),iu(t.units??`mm`,`units`,[`mm`,`cm`,`m`,`in`]))),r=mu(r,e),du(t.file,()=>n(r)),gu(`data`,{data:r},t)}),box:B(`box`,[`center`,`size`],({center:e,size:t})=>{let n=eu(t),r=typeof n==`number`?[n,n,n]:nu(n,`size`);return new _u({shape:`box`,center:nu(eu(e),`center`),size:r.map(e=>U(e,`size`,{above:0}))})}),sphere:B(`sphere`,[`center`,`radius`],({center:e,radius:t})=>new _u({shape:`sphere`,center:nu(eu(e),`center`),size:[2*U(t,`radius`,{above:0})]})),cylinder:B(`cylinder`,[`center`,`radius`,`height`],({center:e,radius:t,height:n})=>new _u({shape:`cylinder`,center:nu(eu(e),`center`),size:[2*U(t,`radius`,{above:0}),U(n,`height`,{above:0})]})),chosen_faces:B(`chosen_faces`,[],()=>{let t=e.chosenFaces();return t.length||V(`no STEP faces are chosen. Open a STEP part and use Part → Choose faces for fields first`),tu(t)}),show:B(`show`,[`design`],async({design:e})=>(await i(e),null)),build:B(`build`,[`design=`],async({design:t})=>{await i(t);let n=await e.build();return n.reused&&e.log(`build(): nothing changed since the last build, so it was reused.`),new il(`build`,Cu(n))}),export:B(`export`,[`format=`],async({format:t})=>(await e.exportMesh(iu(t??`stl`,`format`,[`stl`,`3mf`])),null)),load_sample:B(`load_sample`,[],async()=>(await e.loadSample(),null)),shape_part:B(`shape_part`,[`grow=`,`fill_corners=`,`round_edges=`,`hollow=`,`detail=`],async t=>{let n={};return H(t.grow)&&U(t.grow,`grow`)&&(n.offset=t.grow),H(t.fill_corners)&&U(t.fill_corners,`fill_corners`,{min:0})&&(n.fillCorners=t.fill_corners),H(t.round_edges)&&U(t.round_edges,`round_edges`,{min:0})&&(n.roundEdges=t.round_edges),H(t.hollow)&&U(t.hollow,`hollow`,{min:0})&&(n.hollow=t.hollow),Object.keys(n).length||V(`shape_part() needs at least one of grow=, fill_corners=, round_edges= or hollow=`),e.shapePart(n,iu(t.detail??`balanced`,`detail`,[`coarse`,`balanced`,`fine`]))}),restore_part:B(`restore_part`,[],async()=>(await e.restorePart(),null)),part:B(`part`,[],async()=>{await e.settlePart?.();let t=e.partInfo();t||V(`no part is loaded`);let n=e=>sl(e.map(e=>Math.round(e*1e4)/1e4));return new il(`part`,{name:t.name,size:n(t.size),min:n(t.min),max:n(t.max),volume:t.volume===null||t.volume===void 0?null:Math.round(t.volume*100)/100,triangles:t.triangles,closed:t.closed})})}}var Tu=Object.keys(vu);function Eu(e){return Number.isInteger(e)?String(e):e===1/0?`math.inf`:String(Number(e.toPrecision(12)))}function Du(e,{tuples:t=!1}={}){if(e==null)return`None`;if(e===!0)return`True`;if(e===!1)return`False`;if(typeof e==`number`)return Eu(e);if(typeof e==`string`)return JSON.stringify(e);if(Array.isArray(e)){let n=e.map(e=>Du(e,{tuples:t})).join(`, `);return t?`(${n}${e.length===1?`,`:``})`:`[${n}]`}return`{${Object.entries(e).map(([e,n])=>`${JSON.stringify(e)}: ${Du(n,{tuples:t})}`).join(`, `)}}`}var Ou=e=>Du(e,{tuples:!0}),ku=e=>JSON.stringify(e.replaceAll(`-`,`_`)),Au=e=>e.filter(Boolean).join(`, `),W=(e,t,n)=>t===void 0||t===n?``:`${e}=${Du(t,{tuples:!0})}`;function ju(e,t,n){let r=[`range=${Ou(e.range)}`,`thickness=${Ou(e.thickness)}`,e.curve&&e.curve!==`linear`?`curve=${JSON.stringify(e.curve)}`:``,t&&e.combine&&e.combine!==`max`?`combine=${JSON.stringify(e.combine)}`:``];switch(e.source){case`surface`:return`surface_field(${Au(r)})`;case`point`:return`point_field(${Au([Ou(e.point),...r])})`;case`line`:return`line_field(${Au([Ou(e.point),Ou(e.end),...r])})`;case`axis`:return`axis_field(${Au([JSON.stringify(e.axis),...r])})`;case`data`:return`data_field(${Au([n(`${Fu(e.data?.name)}-data`,Iu(e.data??{})),...r])})`}return null}function Mu(e){let[t,n,r]=e.size;return e.shape===`sphere`?`sphere(${Ou(e.center)}, ${Eu(t/2)})`:e.shape===`cylinder`?`cylinder(${Ou(e.center)}, ${Eu(t/2)}, ${Eu(n)})`:`box(${Ou(e.center)}, ${t===n&&n===r?Eu(t):Ou(e.size)})`}function Nu(e){let t=e.mode===`reinforce`?[W(`thickness`,e.thickness)]:e.mode===`thickness`?[W(`change`,e.delta),W(`band`,e.band)]:e.mode===`lattice`?[W(`cell`,e.cell),W(`band`,e.band)]:[];return`.region(${Au([Mu(e),JSON.stringify(e.mode),...t])})`}function Pu(e){return(t,n)=>{let r=JSON.stringify(n),i=`${t}.json`;for(let n=2;e[i]!==void 0&&e[i]!==r;n++)i=`${t}-${n}.json`;return e[i]=r,JSON.stringify(i)}}var Fu=e=>String(e??`data`).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``).slice(0,40)||`data`,Iu=({sourceCenter:e,...t})=>t;function Lu(e,t={}){let n=Pu(t),r=[],i=(e,t)=>r.push({keys:e,text:t}),a={...e},o=e=>{let t=a[e];return delete a[e],t},s=!1,c;if(e.stochastic){let t={...e.stochastic},n=e=>{let n=t[e];return delete t[e],n},a=e.pattern.replaceAll(`-`,`_`),l=n(`minimumSpacing`),u=n(`maximumSpacing`),d=n(`diameter`),f=n(`endDiameter`);c=`${a}(${Au([W(`spacing`,l),u===l?``:W(`end_spacing`,u),W(`diameter`,d),f===d?``:W(`end_diameter`,f),W(`seed`,n(`seed`)),W(`min_length`,n(`minimumLength`),0),W(`largest_only`,n(`largestComponent`),!1),W(`connect_boundary`,n(`connectBoundary`),!1),W(`surface_seeds`,n(`surfaceSeeds`),!1),...e.pattern===`foam`&&t.foam?[W(`connections`,t.foam.connections,4),W(`direction`,t.foam.direction,`z`),W(`influence`,t.foam.influence,.5)]:[],...e.pattern===`branched`&&t.branches?[W(`direction`,t.branches.direction,`z`),W(`influence`,t.branches.influence,.5)]:[]])})`,e.pattern===`foam`&&n(`foam`),e.pattern===`branched`&&n(`branches`);let p=n(`diameterOverride`);p&&i([`stochastic`],`.short_beams(${Eu(p.diameter)}, ${Eu(p.maximumLength)})`);let m=n(`joints`);m&&i([`stochastic`],`.joints(${Au([W(`fillet`,m.fillet),W(`scale`,m.nodeScale)])})`);let h=n(`quality`),g=n(`sampleSpacing`);return g===void 0?h&&h!==`balanced`&&i([`stochastic`],`.quality(${JSON.stringify(h)})`):i([`stochastic`],`.sample_spacing(${Eu(g)})`),o(`pattern`),o(`stochastic`),Object.keys(t).length&&i([`stochastic`],`.set(stochastic=${Du({...e.stochastic})})`),{head:c,calls:r,needsImported:s,stochastic:!0}}let l=Sc(e.pattern),u=o(`pattern`),d=o(`cell`),f=o(`thickness`),p=[l.surface?``:`cell=${Eu(d)}`,l.solid?``:`thickness=${Eu(f)}`],m=o(`customCell`),h=o(`faceCell`),g=o(`solidCell`);u===`custom`&&m?c=`custom_cell(${Au([n(`strut-cell`,m),...p])})`:u===`custom-face`&&h?c=`face_cell(${Au([n(`face-cell`,h),...p])})`:u===`custom-solid`&&g?c=`solid_cell(${Au([n(`solid-cell`,g),...p])})`:(c=`lattice(${Au([ku(u),...p])})`,(m||h||g)&&i([`customCell`,`faceCell`,`solidCell`],`.set(${Au([m&&`customCell=${Du(m)}`,h&&`faceCell=${Du(h)}`,g&&`solidCell=${Du(g)}`])})`));let _=o(`cellDimensions`);_&&i([`cellDimensions`,`cell`],`.spacing(${_.map(Eu).join(`, `)})`);let v=o(`rotationZ`);v&&i([`rotationZ`],`.rotate(${Eu(v)})`);let y=o(`phase`);y?.some(Boolean)&&i([`phase`],`.phase(${Au([`x`,`y`,`z`].map((e,t)=>y[t]?`${e}=${Eu(y[t])}`:``))})`);let b=o(`anchor`),x=o(`anchorPoint`);b===`custom`?i([`anchor`,`anchorPoint`],`.anchor(${Ou(x)})`):b&&b!==`min`&&i([`anchor`,`anchorPoint`],`.anchor(${JSON.stringify(b)})`);let S=o(`gradient`),C=o(`cellEnd`),w=o(`thicknessEnd`);S&&S!==`none`&&i([`gradient`,`cellEnd`,`thicknessEnd`],`.grade(${Au([JSON.stringify(S),C===d?``:W(`cell_end`,C),w===f?``:W(`thickness_end`,w)])})`);let T=o(`tpmsOffset`),E=o(`tpmsOffsetGrade`);(T||E)&&i([`tpmsOffset`,`tpmsOffsetGrade`],`.level(${Au([Eu(T??0),E?W(`end`,E.end):``,E?W(`axis`,E.axis):``])})`);for(let e of[`cylindrical`,`spherical`]){let t=o(e);t&&i([e],`.${e}(${Au([W(`center`,t.center),W(`sectors`,t.sectors),W(`bore`,t.bore),W(`axial`,t.axial),W(`straight`,t.straight),W(`bands`,t.bands),W(`polar_cutoff`,t.polarCutoff)])})`)}let D=o(`thicknessFields`);if(D){let e=D.layers.map((e,t)=>ju(e,t,n)),t=[D.minimum===.1?``:W(`minimum`,D.minimum),W(`maximum`,D.maximum)];i([`thicknessFields`],`.fields(\n    ${[...e,...t.filter(Boolean)].join(`,
    `)},\n)`)}let O=o(`csvThickness`);O&&i([`csvThickness`],`.csv_thickness(${n(`thickness-grid`,Iu(O))})`);let k=o(`radialThickness`);if(k){let e=k.surface?`surface=True`:k.faces?`faces=chosen_faces()`:k.path?Au([W(`path`,k.path),k.smooth?`smooth=True`:``]):Au([W(`point`,k.center),W(`end`,k.end)]);i([`radialThickness`],`.distance_grade(${Au([W(`outer`,k.outer),W(`radius`,k.radius),e,k.target?W(`target`,k.target):``,W(`minimum`,k.minimum),W(`maximum`,k.maximum),k.ramp?`ramp=${Du(k.ramp,{tuples:!0})}`:``])})`)}let A=o(`shell`),j=o(`shellCoverage`),ee=o(`cavityShell`),te=o(`shellFaces`),ne=o(`shellBlend`);A&&i([`shell`,`shellCoverage`,`cavityShell`,`shellFaces`,`shellBlend`],`.shell(${Au([Eu(A),j&&j!==`all`&&j!==`faces`&&j!==`separate`?W(`coverage`,j):``,j===`separate`?W(`cavity`,ee):``,j===`faces`&&te?`faces=chosen_faces()`:``,W(`blend`,ne)])})`);for(let e of o(`regions`)??[])e.shape===`mesh`?s=!0:r.push({keys:[`regions`],text:Nu(e),region:e});let re=o(`attachment`);re&&i([`attachment`],`.attach(band=${Eu(re.band)}, extra=${Eu(re.extraThickness)})`);let ie=o(`strutJoints`);ie&&i([`strutJoints`],`.joints(${Au([W(`fillet`,ie.fillet),W(`scale`,ie.nodeScale)])})`);let ae=o(`featureEdges`);ae&&i([`featureEdges`],`.edge_struts(angle=${Eu(ae.angle)}, diameter=${Eu(ae.diameter)})`),o(`removeLoosePieces`)&&i([`removeLoosePieces`],`.remove_loose_pieces()`),o(`surfaceTies`)&&i([`surfaceTies`],`.surface_ties()`),o(`sharpEdges`)===!1&&i([`sharpEdges`],`.sharp_edges(False)`);let oe=o(`mesher`),se=o(`meshTolerance`),ce=o(`meshMinFeature`),M=o(`quality`),le=o(`sampleSpacing`),ue=[`mesher`,`meshTolerance`,`meshMinFeature`,`quality`,`sampleSpacing`];oe===`webgpu-tolerance`?i(ue,`.mesher(${Au([`"webgpu-tolerance"`,W(`tolerance`,se),W(`min_feature`,ce)])})`):(le===void 0?M&&M!==`balanced`&&i(ue,`.quality(${JSON.stringify(M)})`):i(ue,`.sample_spacing(${Eu(le)})`),oe&&oe!==`standard`&&i(ue,`.mesher(${JSON.stringify(oe)})`));for(let[e,t]of Object.entries(a))t!==void 0&&i([e],`.set(${e}=${Du(t)})`);return s&&r.unshift({keys:[`regions`],text:`.keep_imported()`,imported:!0}),{head:c,calls:r,needsImported:s,stochastic:!1}}function Ru(e,t){return t.length?`(${e}\n    ${t.map(e=>e.replaceAll(`
`,`
    `)).join(`
    `)}\n)`:``}function zu(e,{partName:t,files:n={}}={}){let r=[`# Made from the design in the panels`+(t?` (part: ${t})`:``)+`.`,`# Change it here, then press Run. Lengths are in mm, measured from the part centre.`,``],{head:i,calls:a,needsImported:o}=Lu(e,n);return r.push(`design = ${i}`),o&&r.splice(2,0,`# keep_imported() takes the STL regions from the panels.`),a.length&&r.push(Ru(`design`,a.map(e=>e.text))),r.push(``,`result = build(design)`,`print(f"{result.triangles:,} triangles, {result.volume:,.0f} mm³")`),r.join(`
`)+`
`}var Bu=e=>JSON.stringify(e,(e,t)=>t&&typeof t==`object`&&!Array.isArray(t)&&!ArrayBuffer.isView(t)?Object.fromEntries(Object.keys(t).sort().filter(e=>t[e]!==void 0).map(e=>[e,t[e]])):ArrayBuffer.isView(t)?Array.from(t):t),Vu=(e,t)=>Bu(e)===Bu(t);function Hu(e,t){return[...new Set([...Object.keys(e),...Object.keys(t)])].filter(n=>Bu(e[n])!==Bu(t[n]))}var Uu=[[e=>e.gradient&&e.gradient!==`none`,`.grade(None)`],[e=>e.tpmsOffset||e.tpmsOffsetGrade,`.level(0)`],[e=>e.cylindrical,`.cylindrical(None)`],[e=>e.spherical,`.spherical(None)`],[e=>e.thicknessFields,`.fields()`],[e=>e.csvThickness,`.csv_thickness(None)`],[e=>e.radialThickness,`.set(radialThickness=None)`],[e=>e.shell,`.no_shell()`],[e=>e.attachment,`.attach(0)`],[e=>e.strutJoints,`.joints()`],[e=>e.featureEdges,`.edge_struts(0)`],[e=>e.removeLoosePieces,`.remove_loose_pieces(False)`],[e=>e.surfaceTies,`.surface_ties(False)`],[e=>e.sharpEdges===!1,`.sharp_edges()`],[e=>e.rotationZ,`.rotate(0)`],[e=>e.phase?.some(Boolean),`.phase()`],[e=>e.anchor&&e.anchor!==`min`,`.anchor("min")`],[e=>e.mesher&&e.mesher!==`standard`,`.mesher("standard")`],[e=>e.sampleSpacing!==void 0||e.quality&&e.quality!==`balanced`,`.quality("balanced")`]],Wu=[`pattern`,`cell`,`thickness`,`customCell`,`faceCell`,`solidCell`],Gu=e=>JSON.stringify(e.replaceAll(`-`,`_`)),Ku=(e,t)=>t.length===1&&!t[0].includes(`
`)&&t[0].length<70?`${e}${t[0]}`:Ru(e,t);function qu(e,t,n){let{head:r,calls:i}=Lu(t,n);return[`${e} = ${r}`,Ru(e,i.map(e=>e.text))].filter(Boolean).join(`
`)}function Ju(e,t,n,r){if(e.stochastic||t.stochastic||n.some(e=>[`customCell`,`faceCell`,`solidCell`].includes(e))||n.includes(`pattern`)&&[`custom`,`custom-face`,`custom-solid`].includes(t.pattern))return null;let{calls:i}=Lu(t,r),a=[];n.includes(`pattern`)&&a.push(`.type(${Gu(t.pattern)})`),n.includes(`cell`)&&!t.cellDimensions&&a.push(`.spacing(${Eu(t.cell)})`),n.includes(`thickness`)&&a.push(`.thickness(${Eu(t.thickness)})`);for(let[n,r]of Uu)n(e)&&!n(t)&&a.push(r);e.cellDimensions&&!t.cellDimensions&&a.push(`.spacing(${Eu(t.cell)})`);for(let e of i)e.keys[0]!==`regions`&&e.keys.some(e=>n.includes(e))&&!e.keys.every(e=>Wu.includes(e))&&a.push(e.text);if(n.includes(`regions`)){let n=e.regions??[],r=t.regions??[],o=n.length<=r.length&&n.every((e,t)=>Vu(e,r[t])),s=o?r.slice(n.length):r;o||a.push(`.clear_regions()`),s.some(e=>e.shape===`mesh`)&&a.push(`.keep_imported()`);for(let e of i)e.region&&s.includes(e.region)&&a.push(e.text)}return a}async function Yu(e,t,n,{files:r,partCenter:i,chosenFaces:a}){let o=null,s=new Ol({globals:wu({getSettings:()=>structuredClone(e),applySettings:async e=>(o=e,{ignored:[]}),readFile:e=>r[e]===void 0?void 0:{name:e,text:r[e]},partCenter:()=>i,chosenFaces:()=>a??[],log:()=>{}}),maxSteps:2e5});try{await s.run(`${t} = current_design()\n${n}\nshow(${t})\n`)}catch{return null}return o}async function Xu(e,t,{variable:n=`design`,files:r={},partCenter:i=null,chosenFaces:a}={}){let o=Hu(e,t);if(!o.length)return``;let s={files:r,partCenter:i,chosenFaces:a},c=Ju(e,t,o,r);if(c){let r=Ku(n,c),i=r?await Yu(e,n,r,s):e;if(i&&!Vu(i,t)){let a=Hu(i,t).map(e=>`.set(${e}=${t[e]===void 0?`None`:Du(t[e])})`);r=Ku(n,[...c,...a]),i=await Yu(e,n,r,s)}if(i&&Vu(i,t))return r}return qu(n,t,r)}var Zu=[{id:`basics`,title:`Gyroid with an outer skin`,code:`# A gyroid sheet lattice inside the part, with a solid outer skin.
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
`}],Qu=`simplicit-script`,$u=`simplicit-script-state`,ed=`# Changed in the panels, not run yet:`,td=`# (end of panel changes)`,nd=e=>document.getElementById(e),rd=`print.range.len.min.max.sum.abs.round.int.float.str.list.tuple.dict.enumerate.zip.sorted.reversed.any.all.map.filter.bool.repr.isinstance.pow`.split(`.`),id=`lattice.voronoi.surface_voronoi.delaunay.foam.branched.current_design.surface_field.point_field.line_field.axis_field.data_field.custom_cell.face_cell.solid_cell.box.sphere.cylinder.chosen_faces.show.build.export.load_sample.shape_part.restore_part.part`.split(`.`),ad=/^(?:and|as|assert|break|continue|def|elif|else|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|while|True|False|None)$/,od=e=>e.replace(/[&<>]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`})[e]);function sd(e){let t=/(#[^\n]*)|([rRfF]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\b\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?\b|\.\d+\b)|([A-Za-z_]\w*)(\s*\()?|([^#\w"'.]+|\.)/g,n=``,r,i=!1;for(;r=t.exec(e);){let[e,t,a,o,s,c,l]=r;if(t)n+=`<span class="tok-comment">${od(t)}</span>`;else if(a)n+=`<span class="tok-string">${od(a)}</span>`;else if(o)n+=`<span class="tok-number">${od(o)}</span>`;else if(s){let e=ad.test(s)?`keyword`:i&&Tu.includes(s)?`method`:id.includes(s)&&!i?`studio`:rd.includes(s)&&!i?`builtin`:c?`call`:``;n+=e?`<span class="tok-${e}">${od(s)}</span>`:od(s),c&&(n+=od(c))}else n+=od(l??e);i=e===`.`}return n+`
`}function cd(e){let t;try{t=Zc(e)}catch{return null}let n=null;for(let e of t){let t=e.type===`Expr`||e.type===`Assign`?e.value:null;if(t?.type!==`Call`||t.func.type!==`Name`||![`build`,`show`].includes(t.func.id))continue;let r=t.args[0]??t.keywords?.find(e=>(e.arg??e.name)===`design`)?.value;r?.type===`Name`&&(n={line:e.line,variable:r.id})}return n}function ld(e,t,n){let r=e.split(`
`),i=r.indexOf(ed),a=i<0?-1:r.indexOf(td,i),o=t?[ed,...t.split(`
`),td]:[];if(i>=0&&a>=0)r.splice(i,a-i+1,...o);else if(!t)return e;else if(n)r.splice(n.line-1,0,...o);else{for(;r.length&&!r.at(-1).trim();)r.pop();r.push(``,...o,``)}return r.join(`
`)}function ud(e,t){let n=e.split(`
`),r=n.indexOf(ed);if(r<0)return e;n[r]=`# Changed in the panels (${t}):`;let i=n.indexOf(td,r);return i>=0&&n.splice(i,1),n.join(`
`)}function dd(e){ba({id:`script`,label:`Script`,title:`Script`,group:`design`,order:60,hint:`Design with Python-style code`,icon:`<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>`});let t=nd(`script-editor`),n=nd(`script-highlight`),r=nd(`script-gutter`),i=nd(`script-output`),a=nd(`script-run`),o=nd(`script-stop`),s=nd(`script-follow`),c=null,l=new Map,u=null,d=null;function f(e){n.innerHTML=sd(t.value);let i=t.value.split(`
`).length;r.innerHTML=Array.from({length:i},(t,n)=>`<span${n+1===e?` class="error-line"`:``}>${n+1}</span>`).join(``),p()}function p(){n.scrollTop=t.scrollTop,n.scrollLeft=t.scrollLeft,r.scrollTop=t.scrollTop}let m=()=>({code:t.value,files:[...l.values()],generated:t.value===u,follow:s.checked}),h;function g({project:n=!0}={}){try{localStorage.setItem(Qu,t.value),localStorage.setItem($u,JSON.stringify(m()))}catch{}n&&(clearTimeout(h),h=setTimeout(()=>e.scriptChanged?.(),1500))}function _(){nd(`script-file-list`).replaceChildren(...[...l.values()].map(e=>{let t=document.createElement(`li`),n=document.createElement(`span`);n.textContent=e.name,n.title=`${(Xo(e)/1024).toFixed(1)} kB${e.generated?` · written from the panels`:``}`;let r=document.createElement(`button`);return r.type=`button`,r.textContent=`✕`,r.setAttribute(`aria-label`,`Remove ${e.name}`),r.addEventListener(`click`,()=>{l.delete(e.name),_(),g()}),t.append(n,r),t}))}function v(e,{keepAdded:t=!1}={}){let n=new Map(t?[...l].filter(([,e])=>!e.generated):[]);for(let t of e)n.set(t.name,t);l=n,_()}function y(e){t.value=e,f(),g(),b()}function b(){i.replaceChildren(),i.hidden=!0}function x(e,t=``){i.hidden=!1;let n=document.createElement(`div`);t&&(n.className=`out-${t}`),n.textContent=e,i.append(n),i.scrollTop=i.scrollHeight}let S=e=>Object.entries(e).map(([e,t])=>({name:e,text:t,generated:!0}));function C(t=e.getSettings()){let n={},r=zu(t,{partName:e.partInfo()?.name,files:n});v(S(n),{keepAdded:!0}),u=r,d=structuredClone(t),y(r)}let w=null;try{w=JSON.parse(localStorage.getItem($u)??`null`),w?.files&&Go(w.files.map(({generated:e,...t})=>t))}catch{w=null}let T=null;try{T=localStorage.getItem(Qu)}catch{}t.value=w?.code??T??Zu[0].code,w?.generated&&(u=t.value),w?.follow===!1&&(s.checked=!1),v(w?.files??[]),f(),nd(`script-examples`).replaceChildren(new Option(`Examples…`,``),...Zu.map(e=>new Option(e.title,e.id))),nd(`script-examples`).addEventListener(`change`,e=>{let n=Zu.find(t=>t.id===e.target.value);e.target.value=``,n&&(!t.value.trim()||t.value===n.code||D())&&(u=null,y(n.code))}),nd(`script-from-design`).addEventListener(`click`,()=>{(!t.value.trim()||D())&&(C(),x(`Wrote the design from the panels as a script. Run it to build the same lattice.`,`info`))});let E=null;function D(){return E={code:t.value,files:[...l.values()],generated:u},nd(`script-restore`).hidden=!1,!0}nd(`script-restore`).addEventListener(`click`,()=>{if(E===null)return;let e={code:t.value,files:[...l.values()],generated:u};v(E.files),u=E.generated,y(E.code),E=e}),s.addEventListener(`change`,()=>{g({project:!1}),s.checked&&j()}),nd(`script-add-file`).addEventListener(`click`,()=>nd(`script-file-input`).click()),nd(`script-file-input`).addEventListener(`change`,async e=>{let t=[...e.target.files];e.target.value=``;for(let e of t)try{let t=await Yo(e);l.set(t.name,t),x(`Added ${t.name}. Read it in the script by name, for example data_field("${t.name}", ...).`,`info`)}catch(e){x(e.message,`error`)}_(),g()}),t.addEventListener(`input`,()=>{f(),g()}),t.addEventListener(`scroll`,p),t.addEventListener(`keydown`,e=>{if(e.key===`Enter`&&(e.ctrlKey||e.metaKey)){e.preventDefault(),te();return}let{selectionStart:n,selectionEnd:r,value:i}=t;if(e.key===`Tab`){e.preventDefault();let a=i.lastIndexOf(`
`,n-1)+1;if(n===r&&!e.shiftKey){O(`    `);return}let o=i.slice(a,r),s=e.shiftKey?o.replace(/^ {1,4}/gm,``):o.replace(/^/gm,`    `);t.setSelectionRange(a,r),document.execCommand(`insertText`,!1,s)||t.setRangeText(s),t.setSelectionRange(a,a+s.length),f(),g()}else if(e.key===`Enter`&&!e.shiftKey&&!e.altKey){e.preventDefault();let t=i.lastIndexOf(`
`,n-1)+1,r=i.slice(t,n),a=/^\s*/.exec(r)[0];/:\s*(#.*)?$/.test(r)&&(a+=`    `),O(`
`+a)}});function O(e){if(!document.execCommand(`insertText`,!1,e)){let{selectionStart:n,selectionEnd:r}=t;t.setRangeText(e,n,r,`end`)}f(),g()}let k=Promise.resolve(),A;function j(){!c&&s.checked&&(clearTimeout(A),A=setTimeout(()=>{k=k.then(ee).catch(e=>console.warn(`Script sync failed:`,e))},200))}async function ee(){if(c||!s.checked)return;let n=e.getSettings();if(t.value===u||!t.value.trim()){if(t.value.trim()&&d&&Vu(d,n))return;let e=t.selectionStart;C(n),t.setSelectionRange(e,e);return}d??=n;let r=t.value,i=cd(r),a={},o;if(i)o=await Xu(d,n,{variable:i.variable,files:a,partCenter:e.partCenter?.()??null,chosenFaces:e.chosenFaces?.()});else if(Vu(d,n))o=``;else{let{head:e,calls:t}=Lu(n,a);o=[`design = ${e}`,Ru(`design`,t.map(e=>e.text)),`show(design)`].filter(Boolean).join(`
`)}if(t.value!==r||c)return;let p=ld(r,o,i);if(p===r)return;for(let e of S(a))l.set(e.name,e);_();let m=t.selectionStart,h=p.length-r.length;t.value=p;let v=p.indexOf(ed);t.setSelectionRange(m+(v>=0&&v<=m?h:0),m+(v>=0&&v<=m?h:0)),f(),g()}async function te(){if(c)return;clearTimeout(A),await k,b(),f();try{Zc(t.value)}catch(e){if(e instanceof z){x(e.describe(),`error`),f(e.line);return}throw e}let n=e=>l.get(e);c=new Ol({globals:wu({...e,readFile:n,log:e=>x(e,`info`)}),print:e=>x(e)}),a.disabled=!0,o.hidden=!1,nd(`script-status`).textContent=`Running…`;let r=performance.now(),i,s=!1;try{await e.beforeRun?.(e=>x(e,`info`)),await c.run(t.value),i=`Finished in ${((performance.now()-r)/1e3).toFixed(1)} s`,s=!0}catch(e){let t=e instanceof z?e:new z(`Error`,e?.message??String(e));x(t.describe(),`error`),f(t.line),i=t.type===`Stopped`?`Stopped`:`Stopped with an error`}finally{c=null,await e.afterRun?.({ok:s}),a.disabled=!1,o.hidden=!0;let n=e.runSummary?.();if(nd(`script-status`).textContent=(i??`Stopped`)+(n?` · ${n}`:``),d=e.getSettings(),s&&t.value.includes(`# Changed in the panels, not run yet:`)){let e=new Date().toLocaleString(void 0,{day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`});t.value=ud(t.value,e),f(),g()}}}return a.addEventListener(`click`,te),o.addEventListener(`click`,()=>{c?.stop(),e.cancel?.()}),{run:te,setCode:y,get code(){return t.value},get files(){return[...l.values()]},panelsChanged:j,projectScript:()=>({code:t.value,files:[...l.values()].map(({name:e,text:t,base64:n})=>t===void 0?{name:e,base64:n}:{name:e,text:t}),generated:t.value===u}),loadProject(e,n,{quiet:r=!1}={}){clearTimeout(A),e?(!r&&t.value!==e.code&&t.value.trim()&&D(),v(e.files??[]),u=e.generated?e.code:null,t.value=e.code,f(),g({project:!1}),d=structuredClone(n)):r?d=structuredClone(n):t.value===u||!t.value.trim()?C(n):(D(),C(n),x(`This project had no script, so its design was written as one. Undo replace brings back the script you had.`,`info`))},resetBaseline:()=>{d=e.getSettings()}}}var G=e=>document.getElementById(e);if(Rs()&&navigator.serviceWorker)navigator.serviceWorker.getRegistrations().then(async e=>{if(!e.length)return;let t=!!navigator.serviceWorker.controller;await Promise.all(e.map(e=>e.unregister())),globalThis.caches&&await Promise.all((await caches.keys()).map(e=>caches.delete(e))),t&&location.reload()}).catch(()=>{});else if(navigator.serviceWorker){let e=G(`offline-status`);e.hidden=!1,navigator.serviceWorker.register(`./service-worker.js`).then(t=>{function n(){t.waiting&&t.active?e.textContent=`Update ready. Close all studio tabs and windows, then reopen the app.`:t.installing?e.textContent=`Caching the studio and STEP importer…`:t.active?e.textContent=`Offline cache ready.`:e.textContent=`Offline cache unavailable. Keep the local server running.`}function r(){t.installing?.addEventListener(`statechange`,n),n()}t.addEventListener(`updatefound`,r),navigator.serviceWorker.addEventListener(`controllerchange`,n),r(),navigator.serviceWorker.ready.then(n),t.active&&t.update().catch(()=>{})}).catch(()=>{e.textContent=`Offline cache unavailable. Keep the local server running.`})}var fd={"surface-dual":`Surface mesh dual`,"surface-edge":`Surface mesh edges`,"custom-solid":`Custom solid cell`,"custom-face":`Custom face cell`,custom:`Custom strut cell`,gyroid:`Gyroid`,diamond:`Diamond`,iwp:`I-WP`,neovius:`Neovius`,primitive:`Schwarz P`,honeycomb:`Honeycomb`,cubic:`Cubic`,bcc:`Body-centered cubic`,fcc:`FCC struts`,octet:`Octet truss`,"reinforced-bcc":`Reinforced BCC`,octahedral:`Octahedral`,"diamond-cubic":`Diamond cubic struts`,kelvin:`Kelvin struts`,voronoi:`Volume Voronoi`,"surface-voronoi":`Surface Voronoi`,delaunay:`Delaunay`,foam:`Directional foam`,branched:`Branched network`},pd={"surface-dual":`Struts connect neighboring triangle centers through shared edge midpoints.`,"surface-edge":`Struts follow the source triangle edges and are clipped inward to the part.`,"custom-solid":`Repeated STL solid with fixed wall geometry.`,"custom-face":`Imported triangular mid-surfaces repeated and thickened into walls.`,custom:`Imported normalized nodes and beams repeated on the cell grid.`,gyroid:`A continuous, flowing sheet with interconnected channels.`,diamond:`A connected sheet with a repeating diamond-like topology.`,primitive:`A smooth sheet around a network of rounded passages.`,iwp:`Schoen I-WP: a sheet between two different labyrinths, with large cavities joined at the cell corners and centers. Level 0 is not half solid.`,neovius:`A sheet with twelve-way junctions and small rounded windows, more closed than Schwarz P.`,honeycomb:`Hexagonal walls with channels along Z. For regular hexagons, set Y spacing to X spacing divided by √3.`,cubic:`Straight beams along the three axes. Thickness is beam diameter.`,bcc:`Diagonal beams joining each cell center to its eight corners.`,fcc:`Both diagonals of every cell face, crossing at the face center.`,octet:`Corner and face-center beams forming tetrahedra and octahedra.`,"reinforced-bcc":`Body-centered diagonals with additional beams along the cube edges.`,octahedral:`Beams form octahedra that meet at neighboring cell face centers.`,"diamond-cubic":`A periodic network with four tetrahedrally arranged beams at each junction.`,kelvin:`Edges of space-filling truncated octahedra (square and hexagonal faces), with four beams at each junction.`,voronoi:`Beams follow the edges of cells grown from seeded sites inside the part.`,"surface-voronoi":`Beams follow the seams between seeded cells on the part surface.`,delaunay:`Beams connect sites whose Voronoi cells share a face.`,foam:`Beams join each seeded site to its nearest neighbours, leaning toward a chosen direction.`,branched:`Trees grow from the part's low side, each site joining one parent below it, branching as they rise.`};function md(e){let t=G(`transition-axis`).value;if([`x`,`y`,`z`].includes(t))return{pattern:e,axis:t,from:G(`transition-from`).valueAsNumber/100,to:G(`transition-to`).valueAsNumber/100};let[n,r,i]=[`transition-sx`,`transition-sy`,`transition-sz`].map(e=>G(e).valueAsNumber);return{pattern:e,region:{shape:t,center:[`transition-cx`,`transition-cy`,`transition-cz`].map(e=>G(e).valueAsNumber),size:t===`box`?[n,r,i]:t===`sphere`?[n]:[n,i],band:G(`transition-band`).valueAsNumber}}}function hd(e){return e.patternTransition?`${fd[e.pattern]} → ${fd[e.patternTransition.pattern]}`:fd[e.pattern]}G(`transition-pattern`).append(...C.map(e=>new Option(fd[e],e)));var gd=G(`pattern`);gd.replaceChildren(...xc.map(([e,t])=>{let n=document.createElement(`optgroup`);return n.label=e,n.append(...t.map(e=>new Option(fd[e],e))),n})),G(`quad-cell`).replaceChildren(...Object.keys(pe).map(e=>new Option(fd[e],e)));var K;globalThis.simplicitDiagnostics={};try{K=Lo(G(`viewport`)),globalThis.simplicitDiagnostics.graphicsAdapter=K.graphicsAdapter,globalThis.simplicitDiagnostics.viewDetail=()=>K.detail(),globalThis.simplicitDiagnostics.sourceColorsShown=()=>K.sourceColorsShown(),console.info(`Drawing with ${K.graphicsAdapter}`)}catch(e){Nd(`3D rendering could not start. Enable WebGL in a current desktop browser. ${e.message}`,!0)}if(globalThis.simplicitDiagnostics.performanceLog=function(){return bs.map(({at:e,text:t})=>`${e} ${t}`).join(`
`)},globalThis.simplicitDiagnostics.trace=function(){let e=[...new Set(us.map(e=>e.tid))].map((e,t)=>({name:`thread_name`,ph:`M`,pid:ds,tid:e,args:{name:e},ts:0,sort:t}));return{traceEvents:[{name:`process_name`,ph:`M`,pid:ds,tid:`page`,args:{name:`sIMPLicit Lattice Studio`},ts:0},...e,...us.slice().sort((e,t)=>e.ts-t.ts)],displayTimeUnit:`ms`}},globalThis.simplicitDiagnostics.buildSettings=()=>Ud(),globalThis.simplicitDiagnostics.buildPart=()=>Array.from(q??[]),globalThis.simplicitDiagnostics.timeFrames=e=>K?.timeFrames(e),Os({writeLine:Rs()?e=>Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:t})=>t(`append_performance_log`,{line:e})).catch(()=>{}):void 0,startupFacts:ks({graphicsAdapter:K?.graphicsAdapter,engine:Rs()?`browser and native (desktop app)`:`browser`})}),Rs()){let e=()=>Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`window_heartbeat`)).catch(()=>{});e(),setInterval(e,5e3)}var q=null,J=null,_d=null,vd=null,Y=!1,yd=!1,X=0,bd=!1,Z=cn(),xd=[0,0,0],Sd=null;function Cd(){return Z.chosenRanges()}var wd=null,Td=!1,Ed,Dd=null,Od=!1,kd,Ad,jd,Md,Q=e=>Number(e.toFixed(2)).toLocaleString();function Nd(e,t=!1){G(`notice`).textContent=e,G(`notice`).classList.toggle(`error`,t),G(`notice`).hidden=!1}var Pd=kc({$:G,partSize:()=>_d?.bounds.max.map((e,t)=>e-_d.bounds.min[t]),sourceCenter:()=>q?xd:void 0,onChange:()=>{$d(),of(),yf(),ap()},onError:e=>Nd(e,!0)}),Fd=Gc({$:G,viewer:()=>K,runWorker:Tf,showNotice:Nd,clearNotice:Ld,part:()=>q?{positions:q,bounds:_d.bounds,report:_d,stepFaces:Z.faces}:null,stopOtherPicks:()=>nf()});function Id(e){let t=G(`resource-warning`);t.textContent=`Workload warning · ${e}`,t.hidden=!1}function Ld(){G(`notice`).hidden=!0}function Rd(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return;let n=e/1e3*t;return Number.isFinite(n)?n:void 0}var zd=e=>`${e.toLocaleString(void 0,{maximumSignificantDigits:4})} g`;function Bd(){let e=!yd&&J,t=e?e.stats.topology.volume:null,n=G(`material-density`).valueAsNumber;G(`mesh-volume`).textContent=t==null?e?`Unavailable`:`—`:`${Q(t)} mm³`;let r=Rd(t,n);return G(`mesh-mass`).textContent=r===void 0?`—`:zd(r),r===void 0?void 0:{densityGramsPerCm3:n,estimatedGrams:r}}G(`material-density`).addEventListener(`input`,Bd);function Vd(e,t){J=e,Sd=l(t),yd=!1,Bd()}function Hd(){let e=Sc(G(`pattern`).value).periodic;G(`cell-policy-controls`).hidden=!e;let t=null;if(e)try{let e=Wd();t=w(e,!!M(e))}catch{return}G(`cell-policy`).disabled=Y||!!t,G(`cell-policy-note`).textContent=t??`Choose which cells the part keeps where its surface crosses the cell grid. Kept cells keep all their own sheet or struts; a cell counts as fully inside when the part's surface comes no more than half a percent of a cell into it, so cells flush with a face count. Trimming sheets at cell faces can leave small loose pieces; Remove loose pieces cleans them up.`}function Ud(){let e=Wd(),t=G(`cell-policy`).value;return t!==`clip`&&!w(e,!!M(e))?{...e,cellPolicy:t}:e}function Wd(){let e=gd.value,{stochastic:t,surface:n,periodic:r,solid:i,tpms:a,strut:o,conformal:s,variation:c,regions:l}=Sc(e);if(t)return Hp(e);let u=c?Pd.read():void 0,d=c&&G(`grading`).checked&&!u,f=s&&!d&&G(`spherical`).checked,p=s&&!d&&G(`cylindrical`).checked,m=!r||d||f||p?`min`:G(`cell-anchor`).value,h=Array.from(G(`beam-edits`).children,e=>e.edit),g=G(`radial-reference`).value,_=G(`radial-target`).value,v=i?`shell`:_===`offset`&&!a?`lattice`:_,y=r&&!d&&G(`radial-enabled`).checked&&(v!==`shell`||G(`shell-enabled`).checked)&&!(u&&v===`lattice`),b=i?1:+G(`thickness`).value,x=n?8:+G(`cell`).value,S=G(`mesher`).value;return{...f?{spherical:{center:[`x`,`y`,`z`].map(e=>G(`cylinder-`+e).valueAsNumber),sectors:G(`cylinder-sectors`).valueAsNumber,bore:G(`cylinder-bore`).valueAsNumber,bands:G(`sphere-bands`).valueAsNumber,polarCutoff:G(`sphere-cutoff`).valueAsNumber}}:{},...p?{cylindrical:{center:[`x`,`y`,`z`].map(e=>G(`cylinder-`+e).valueAsNumber),sectors:G(`cylinder-sectors`).valueAsNumber,bore:G(`cylinder-bore`).valueAsNumber,axial:G(`cylinder-axial`).valueAsNumber,...G(`cylinder-straight`).checked&&o?{straight:!0}:{}}}:{},...c&&kd?{csvThickness:kd.frame===`source`?{...kd,sourceCenter:xd}:kd}:{},...a&&G(`tpms-form`).value===`network`?{tpmsForm:`network`}:{},...G(`tpms-offset`).valueAsNumber&&a?{tpmsOffset:G(`tpms-offset`).valueAsNumber}:{},...a&&G(`transition-pattern`).value!==`none`&&G(`transition-pattern`).value!==e?{patternTransition:md(G(`transition-pattern`).value)}:{},...a&&G(`offset-axis`).value!==`none`?{tpmsOffsetGrade:{axis:G(`offset-axis`).value,end:G(`offset-end`).valueAsNumber}}:{},pattern:e,...he(G(`pattern`).value)&&G(`surface-refinement`).value!==`target`&&G(`surface-collapse-length`).value?{surfaceCollapseLength:G(`surface-collapse-length`).valueAsNumber,surfaceCollapseCreaseAngle:G(`surface-collapse-crease`).valueAsNumber}:{},...he(G(`pattern`).value)&&G(`surface-improve-triangles`).checked?{surfaceImproveTriangles:!0}:{},...he(G(`pattern`).value)&&G(`surface-coarsen`).checked?{surfaceCoarsen:!0}:{},...he(G(`pattern`).value)&&G(`surface-merge-runs`).checked?{surfaceMergeRuns:!0}:{},...G(`pattern`).value===`surface-edge`&&G(`surface-omit-flat`).checked?{surfaceOmitFlat:!0,surfaceSeamAngle:G(`surface-seam-angle`).valueAsNumber}:{},...he(G(`pattern`).value)?G(`surface-refinement`).value===`target`?{surfaceTargetEdge:G(`surface-edge-length`).valueAsNumber,surfaceCollapseCreaseAngle:G(`surface-collapse-crease`).valueAsNumber}:G(`surface-refinement`).value===`length`?{surfaceMaxEdge:G(`surface-edge-length`).valueAsNumber}:{surfaceRefinement:G(`surface-refinement`).value===`passes`?G(`surface-split-count`).valueAsNumber:Number(G(`surface-refinement`).value)}:{},...G(`pattern`).value===`custom-solid`?{solidCell:Md}:{},...G(`pattern`).value===`custom-face`?{faceCell:jd}:{},...e===`custom`&&Ad?{customCell:Ad}:{},cell:x,thickness:b,...u?{thicknessFields:u}:{},...y?{radialThickness:{...[`path`,`smooth`].includes(g)?{smooth:g===`smooth`,path:G(`radial-path`).value.trim().split(/\r?\n/).map(e=>e.split(`,`).map(e=>e.trim()?Number(e):NaN))}:G(`radial-reference`).value===`surface`?{surface:!0}:G(`radial-reference`).value===`faces`?{faces:Cd()}:{center:[`x`,`y`,`z`].map(e=>G(`radial-${e}`).valueAsNumber)},...G(`radial-reference`).value===`segment`?{end:[`x`,`y`,`z`].map(e=>G(`radial-end-${e}`).valueAsNumber)}:{},...v===`lattice`?{}:{target:v},radius:G(`radial-radius`).valueAsNumber,outer:G(`radial-outer`).valueAsNumber,...G(`radial-minimum`).value?{minimum:G(`radial-minimum`).valueAsNumber}:{},...G(`radial-maximum`).value?{maximum:G(`radial-maximum`).valueAsNumber}:{},...G(`radial-ramp`).value.trim()?{ramp:G(`radial-ramp`).value.trim().split(/\r?\n/).map(e=>e.split(`,`).map(e=>e.trim()?Number(e):NaN))}:{}}}:{},anchor:m,...c&&G(`attachment-enabled`).checked?{attachment:{band:G(`attachment-band`).valueAsNumber,extraThickness:G(`attachment-extra`).valueAsNumber}}:{},regions:l?Array.from(G(`regions`).children,e=>{let t=e.querySelector(`[data-mode]`).value,{thickness:n,delta:r,band:i,...a}=e.mask??{shape:e.querySelector(`[data-shape]`).value,center:[...e.querySelectorAll(`[data-center]`)].map(e=>e.valueAsNumber),size:[...e.querySelectorAll(`[data-size]`)].filter(e=>!e.closest(`label`).hidden).map(e=>e.valueAsNumber)};return{...a,mode:t,...t===`reinforce`?{thickness:e.querySelector(`[data-reinforcement]`).valueAsNumber}:{},...t===`thickness`?{delta:e.querySelector(`[data-delta]`).valueAsNumber,band:e.querySelector(`[data-band]`).valueAsNumber}:{},...t===`lattice`?{cell:e.querySelector(`[data-cellsize]`).valueAsNumber,band:e.querySelector(`[data-band]`).valueAsNumber}:{}}}).filter(e=>!i||e.mode!==`thickness`):[],...m===`custom`?{anchorPoint:[`x`,`y`,`z`].map(e=>+G(`anchor-${e}`).value)}:{},rotationZ:!r||d?0:+G(`rotation-z`).value,...r&&!d&&!f&&!p&&G(`independent-spacing`).checked?{cellDimensions:[`cell`,`cell-y`,`cell-z`].map(e=>+G(e).value)}:{},phase:r?[`x`,`y`,`z`].map(e=>+G(`phase-${e}`).value):[0,0,0],gradient:d?G(`axis`).value:`none`,cellEnd:d?+G(`cell-end`).value:x,thicknessEnd:d?+G(`thickness-end`).value:b,shell:G(`shell-enabled`).checked?+G(`shell`).value:0,...G(`void-probe-diameter`).value?{voidProbeDiameter:G(`void-probe-diameter`).valueAsNumber}:{},shellCoverage:G(`shell-enabled`).checked?G(`shell-coverage`).value:`all`,...G(`shell-enabled`).checked&&G(`shell-coverage`).value===`separate`?{cavityShell:G(`cavity-shell`).valueAsNumber}:{},...G(`shell-enabled`).checked&&G(`shell-coverage`).value===`faces`?{shellFaces:Cd()}:{},quality:S===`webgpu-tolerance`?`fine`:G(`quality`).value===`custom`?`balanced`:G(`quality`).value,...S!==`webgpu-tolerance`&&G(`quality`).value===`custom`?{sampleSpacing:G(`sample-spacing`).valueAsNumber}:{},mesher:S,...S===`webgpu-tolerance`?{meshTolerance:G(`mesh-tolerance`).valueAsNumber,...G(`mesh-min-feature`).valueAsNumber>0?{meshMinFeature:G(`mesh-min-feature`).valueAsNumber}:{}}:{},...(o||n)&&h.length?{beamEdits:h}:{},...G(`feature-edges-enabled`).checked?{featureEdges:{angle:G(`feature-edge-angle`).valueAsNumber,diameter:G(`feature-edge-diameter`).valueAsNumber}}:{},...o?Jd():{},...o&&!p&&!f?qd():{},...G(`shell-enabled`).checked&&G(`shell-blend`).valueAsNumber>0?{shellBlend:G(`shell-blend`).valueAsNumber}:{},...Qd(e,d,f,p)&&G(`surface-ties`).checked?{surfaceTies:!0}:{},...G(`remove-loose-pieces`).checked?{removeLoosePieces:!0}:{},...G(`sharp-edges`).checked?{}:{sharpEdges:!1}}}var Gd=null;function Kd(){let e=G(`feature-edges-status`),t=G(`feature-edge-angle`).valueAsNumber;if(!q||!G(`feature-edges-enabled`).checked||!(t>0&&t<180)){e.textContent=``;return}(Gd?.source!==q||Gd.angle!==t)&&(Gd={source:q,angle:t,...te(fe(q,t))});let{count:n,length:r}=Gd;e.textContent=n?`${n.toLocaleString()} edge pieces, ${Q(r)} mm in all, get a strut.`:`This part has no edges that sharp. Lower the angle to include gentler edges.`}function qd(){let e=G(`beam-section`).value;return e===`round`?{}:{beamSection:{shape:e,aspect:G(`beam-aspect`).valueAsNumber}}}function Jd(){let e=G(`joint-fillet`).value===``?0:G(`joint-fillet`).valueAsNumber,t=G(`joint-scale`).value===``?1:G(`joint-scale`).valueAsNumber;return e===0&&t===1?{}:{strutJoints:{...e===0?{}:{fillet:e},...t===1?{}:{nodeScale:t}}}}var Yd=0;function Xd(){Yd||=setTimeout(()=>{Yd=0;try{Zd()}catch{}},100)}function Zd(){let e=G(`strut-print-result`),t=G(`strut-joints-note`),n=Ud(),r=n.strutJoints??n.stochastic?.joints,i=n.stochastic?.diameter??n.thickness,a=r?.fillet??0,o=r?.nodeScale??1;t.textContent=r?`Ø ${Q(i*o)} mm at the joints, Ø ${Q(i)} mm mid-strut`+(a?`, rounded with a ${Q(a)} mm fillet.`:`.`):``;let s=Sc(n.pattern).strut?M(n):null;if(!s){e.replaceChildren();return}let c=n.cellDimensions??[n.cell,n.cell,n.cell],l=G(`overhang-angle`).valueAsNumber;if(!(l>0&&l<90)||!c.every(e=>e>0)){e.replaceChildren(Object.assign(document.createElement(`li`),{textContent:`Enter an overhang angle between 0° and 90°.`}));return}let u=T(s,c,{overhangAngle:l}),d=[u.flatCount?`${u.flatCount} of ${u.count} struts in each cell are flatter than ${Q(l)}° (the flattest is ${Q(u.shallowest)}°). The longest of them spans ${Q(u.longestFlat)} mm between joints.`:`All ${u.count} struts in each cell are at least ${Q(l)}° from the build plate (the flattest is ${Q(u.shallowest)}°).`,`${Q(u.connectivity)} struts meet at each joint on average: ${u.behaviour===`stretch`?`enough for the struts to carry load by stretching, which is stiff for the weight.`:`the struts carry load partly by bending, which is softer and more springy for the weight.`}`];u.flatCount&&n.gradient!==`none`&&d.push(`With grading, spans change along the part; this uses the starting cell size.`),u.flatCount&&d.push(`Smaller cells, thicker struts, rounded joints, or turning the part on the build plate shorten or support these spans.`),e.replaceChildren(...d.map(e=>Object.assign(document.createElement(`li`),{textContent:e})))}function Qd(e,t,n,r){return Object.hasOwn(pe,e)&&!t&&!n&&!r}function $d(){let e=gd.value,{stochastic:t,surface:n,periodic:r,solid:i,tpms:a,strut:o,conformal:s,variation:c,regions:l,thickness:u}=Sc(e),d=!t&&G(`mesher`).value===`webgpu-tolerance`,f=G(`settings-view`),p={geometry:!0,placement:r,variation:t||c||i&&G(`shell-enabled`).checked,regions:!t,analysis:!t,tools:!0};for(let e of f.options)e.hidden=e.disabled=!p[e.value];p[f.value]||(f.value=`geometry`);let m={"solid-cell-panel":i,"face-cell-panel":e===`custom-face`,"custom-cell-panel":e===`custom`,"voronoi-panel":t,"surface-settings":n,"csv-panel":c,"tpms-offset-field":a,"pattern-transition-field":a,"density-panel":c,"probe-panel":u&&!n,"region-settings":l,"sweep-settings":!t&&!n&&!i,"stochastic-variation":t,"grading-options":!t,"gradient-panel":c,"thickness-fields-panel":c,"regular-export-options":!t&&!d,"beam-filters":o||n,"feature-edges-settings":!t,"strut-joints-panel":o||t,"beam-section-panel":o&&!(s&&!(c&&G(`grading`).checked)&&(G(`cylindrical`).checked||G(`spherical`).checked)),"strut-print-panel":o};for(let e of document.querySelectorAll(`[data-lattice-view]`))e.hidden=e.dataset.latticeView!==`any`&&e.dataset.latticeView!==f.value||m[e.id]===!1;f.dispatchEvent(new Event(`settings-view-sync`));for(let e of G(`settings-form`).querySelectorAll(`input, select, textarea`))e.disabled=Y;G(`pattern-description`).textContent=pd[e],G(`thickness-label`).textContent=o||n?`Beam diameter`:`Sheet thickness`,G(`base-dimensions`).classList.toggle(`paired-fields`,r&&!i),G(`base-dimensions`).hidden=t,G(`cell-size-field`).hidden=!r,G(`base-thickness-field`).hidden=!u,G(`map-metrics`).hidden=t,G(`quality-field`).hidden=d,G(`sample-spacing-field`).hidden=d||G(`quality`).value!==`custom`,G(`mesh-tolerance-field`).hidden=G(`mesh-min-feature-field`).hidden=!d,G(`mesh-tolerance`).disabled=G(`mesh-min-feature`).disabled=Y||!d,G(`mesher-field`).hidden=t,G(`voronoi-boundary-field`).hidden=e!==`voronoi`,G(`voronoi-surface-seeds-field`).hidden=e!==`voronoi`,G(`foam-fields`).hidden=e!==`foam`,G(`branch-fields`).hidden=e!==`branched`,G(`voronoi-override-length`).closest(`label`).hidden=!G(`voronoi-override-diameter`).value&&!G(`voronoi-override-length`).value,G(`regular-inspector`).hidden=t,G(`stochastic-inspector`).hidden=!t,G(`periodic-beam-export`).hidden=!o&&!n,G(`beam-format-field`).hidden=!o&&!n&&!t,G(`refine-gyroid-field`).hidden=e!==`gyroid`,G(`export-simplify-tolerance-field`).hidden=!G(`export-simplify-curved`).checked;let h=c&&G(`grading`).checked,g=s&&!h&&G(`spherical`).checked,_=g||s&&!h&&G(`cylindrical`).checked;G(`grading`).closest(`label`).hidden=!c||_,G(`gradient-controls`).hidden=!c||!G(`grading`).checked,G(`attachment-enabled`).closest(`label`).hidden=!c,G(`surface-ties-field`).hidden=G(`surface-ties-note`).hidden=!Qd(e,h,g,_&&!g),G(`cylindrical-field`).hidden=G(`spherical-field`).hidden=!s||G(`grading`).checked,G(`quad-export`).disabled=Y||!G(`quad-file`).files.length,G(`quad-preview`).disabled=G(`quad-export`).disabled||!K,G(`quad-export-stl`).disabled=G(`quad-export`).disabled,G(`voronoi-export`).disabled=Y||!mf(),G(`voronoi-preview`).disabled=G(`voronoi-export`).disabled||!K;let v=G(`warp-pattern`).value===`custom`&&!Ad;G(`warp-custom-needed`).hidden=!v,G(`warp-export`).disabled=Y||!mf()||v,G(`warp-preview`).disabled=G(`warp-export`).disabled||!K,G(`warp-stl`).disabled=G(`warp-export`).disabled;let y=G(`surface-refinement`).value===`target`;G(`surface-collapse-length-field`).hidden=!he(G(`pattern`).value)||y,G(`surface-collapse-length`).disabled=Y||G(`surface-collapse-length-field`).hidden,G(`surface-collapse-crease-field`).hidden=!he(G(`pattern`).value)||!y&&!G(`surface-collapse-length`).value,G(`surface-collapse-crease`).disabled=Y||G(`surface-collapse-crease-field`).hidden,G(`surface-improve-triangles-field`).hidden=!he(G(`pattern`).value),G(`surface-improve-triangles`).disabled=Y||G(`surface-improve-triangles-field`).hidden,G(`surface-coarsen-field`).hidden=!he(G(`pattern`).value),G(`surface-coarsen`).disabled=Y||G(`surface-coarsen-field`).hidden,G(`surface-merge-runs-field`).hidden=!he(G(`pattern`).value),G(`surface-merge-runs`).disabled=Y||G(`surface-merge-runs-field`).hidden,G(`surface-omit-flat-field`).hidden=G(`pattern`).value!==`surface-edge`,G(`surface-omit-flat`).disabled=Y||G(`surface-omit-flat-field`).hidden,G(`surface-seam-angle-field`).hidden=G(`surface-omit-flat-field`).hidden||!G(`surface-omit-flat`).checked,G(`surface-seam-angle`).disabled=Y||G(`surface-seam-angle-field`).hidden,G(`surface-refinement-field`).hidden=!he(G(`pattern`).value),G(`surface-refinement`).disabled=Y||G(`surface-refinement-field`).hidden,G(`surface-split-count-field`).hidden=G(`surface-refinement-field`).hidden||G(`surface-refinement`).value!==`passes`,G(`surface-split-count`).disabled=Y||G(`surface-split-count-field`).hidden,G(`surface-edge-length-field`).hidden=G(`surface-refinement-field`).hidden||![`length`,`target`].includes(G(`surface-refinement`).value),G(`surface-edge-length-label`).textContent=y?`Target edge spacing (mm)`:`Maximum edge length (mm)`,G(`surface-edge-length`).disabled=Y||G(`surface-edge-length-field`).hidden,G(`cylinder-settings`).hidden=!_,G(`sphere-options`).hidden=!g,G(`cylinder-axial-field`).hidden=g,G(`cylinder-straight-field`).hidden=g||!o;for(let e of G(`cylinder-settings`).querySelectorAll(`input`))e.disabled=Y||!_||!!e.closest(`[hidden]`);G(`face-cell-file`).disabled=G(`solid-cell-file`).disabled=Y,G(`custom-cell-file`).disabled=G(`custom-cell-edit`).disabled=Y,G(`custom-cell-export`).disabled=G(`custom-cell-export-csv`).disabled=Y||!Ad,G(`csv-blend-field`).hidden=G(`csv-thickness-outside`).value!==`blend`,G(`csv-blend-width`).disabled=Y||G(`csv-blend-field`).hidden,G(`csv-thickness-file`).disabled=G(`csv-thickness-clear`).disabled=Y,Pd.sync(Y,c);let b=c&&G(`fields-enabled`).checked;G(`grading`).disabled=Y||b,b&&(G(`gradient-controls`).hidden=!0),G(`radial-target`).querySelector(`[value="lattice"]`).disabled=b;let x=G(`probe-field`);x.querySelector(`[value=offset]`).disabled=!a,a||(x.value=`thickness`),G(`tpms-offset`).disabled=G(`offset-axis`).disabled=G(`tpms-form`).disabled=Y||!a;let S=G(`transition-axis`).value,C=![`x`,`y`,`z`].includes(S);G(`transition-band-fields`).hidden=C,G(`transition-region-fields`).hidden=!C,G(`transition-sy-field`).hidden=S!==`box`,G(`transition-sz-field`).hidden=S===`sphere`;for(let e of[`transition-pattern`,`transition-axis`,`transition-from`,`transition-to`,`transition-cx`,`transition-cy`,`transition-cz`,`transition-sx`,`transition-sy`,`transition-sz`,`transition-band`])G(e).disabled=Y||!a||!!G(e).closest(`[hidden]`);G(`transition-sx-label`).textContent=S===`box`?`Size X`:`Diameter`,G(`transition-sz-label`).textContent=S===`box`?`Size Z`:`Height`;for(let t of G(`transition-pattern`).options)t.disabled=t.value===e;G(`offset-end-field`).hidden=!a||G(`offset-axis`).value===`none`,G(`offset-end`).disabled=Y||G(`offset-end-field`).hidden,G(`probe-thickness`).disabled=Y||!q,G(`preview-thickness`).disabled=Y||!q,G(`calibrate-density`).disabled=Y,G(`calibrate-part-density`).disabled=Y||!q;let w=c||i&&G(`shell-enabled`).checked;G(`radial-enabled`).disabled=Y||!w||c&&G(`grading`).checked,G(`radial-fields`).hidden=!w||c&&G(`grading`).checked||!G(`radial-enabled`).checked;for(let e of G(`radial-fields`).querySelectorAll(`input`))e.disabled=Y||G(`radial-fields`).hidden;G(`radial-target`).querySelector(`[value="offset"]`).disabled=!a,G(`radial-target`).querySelector(`[value="shell"]`).disabled=!G(`shell-enabled`).checked,G(`radial-target`).closest(`label`).hidden=i,G(`radial-target`).disabled=Y||G(`radial-fields`).hidden||i,G(`radial-reference`).disabled=Y||G(`radial-fields`).hidden,G(`radial-reference`).querySelector(`[value="faces"]`).disabled=!Z.faces.length,G(`shell-coverage`).querySelector(`[value="faces"]`).disabled=!Z.faces.length,G(`radial-ramp`).disabled=Y||G(`radial-fields`).hidden,vf(),G(`radial-path-field`).hidden=![`path`,`smooth`].includes(G(`radial-reference`).value),G(`radial-path`).disabled=Y||G(`radial-fields`).hidden||G(`radial-path-field`).hidden;for(let e of[`x`,`y`,`z`]){let t=G(`radial-${e}`);t.closest(`label`).hidden=[`surface`,`faces`,`path`,`smooth`].includes(G(`radial-reference`).value),t.disabled=Y||G(`radial-fields`).hidden||t.closest(`label`).hidden}G(`radial-end-fields`).hidden=G(`radial-reference`).value!==`segment`;for(let e of G(`radial-end-fields`).querySelectorAll(`input`))e.disabled=Y||G(`radial-fields`).hidden||G(`radial-end-fields`).hidden;G(`attachment-fields`).hidden=!c||!G(`attachment-enabled`).checked;for(let e of[`attachment-band`,`attachment-extra`])G(e).disabled=Y||G(`attachment-fields`).hidden;G(`import-mask`).disabled=Y||!q,G(`add-region`).disabled=Y,G(`add-drain-holes`).disabled=Y||!q||!G(`shell-enabled`).checked;for(let e of G(`regions`).querySelectorAll(`button`))e.disabled=Y;for(let e of G(`regions`).children){let t=e.querySelector(`[data-mode]`);t.querySelector(`[value="thickness"]`).disabled=i,e.hidden=i&&t.value===`thickness`}for(let e of G(`regions`).querySelectorAll(`input`))e.disabled=Y||!!e.closest(`[hidden]`);let T=[`custom-face`,`custom-solid`].includes(G(`pattern`).value);G(`thickness`).disabled=Y||!u,G(`pattern`).value===`custom-solid`&&(G(`probe-thickness`).disabled=!0,G(`preview-thickness`).disabled=!0),G(`face-repeat-field`).hidden=!T,G(`face-repeat-axis`).disabled=Y||!T,G(`preview-cell`).disabled=Y||!K||he(G(`pattern`).value),G(`pick-anchor`).disabled=Y||_||G(`grading`).checked||!K||!q,G(`pick-anchor`).disabled&&G(`pick-anchor`).getAttribute(`aria-pressed`)===`true`&&nf(),Hd(),G(`cell-anchor`).disabled=Y||_||G(`grading`).checked,G(`cell-anchor`).closest(`label`).hidden=G(`pick-anchor`).hidden=_;let E=!_&&!G(`grading`).checked&&G(`cell-anchor`).value===`custom`;G(`anchor-controls`).hidden=!E;for(let e of[`x`,`y`,`z`])G(`anchor-${e}`).disabled=Y||!E;G(`rotation-z`).disabled=Y||G(`grading`).checked,G(`regular-honeycomb`).hidden=G(`pattern`).value!==`honeycomb`,G(`regular-honeycomb`).disabled=Y||G(`grading`).checked,G(`independent-spacing`).closest(`label`).hidden=_,G(`independent-spacing`).disabled=Y||_||G(`grading`).checked;let D=!_&&!G(`grading`).checked&&G(`independent-spacing`).checked;G(`spacing-controls`).hidden=!D,G(`cell-y`).disabled=G(`cell-z`).disabled=Y||!D;for(let e of[`axis`,`cell-end`,`thickness-end`])G(e).disabled=Y||!G(`grading`).checked;G(`shell`).disabled=Y||!G(`shell-enabled`).checked,G(`shell-coverage`).disabled=G(`shell`).disabled,G(`shell-coverage-field`).hidden=!G(`shell-enabled`).checked,G(`cavity-shell-field`).hidden=!G(`shell-enabled`).checked||G(`shell-coverage`).value!==`separate`,G(`feature-edges-fields`).hidden=!G(`feature-edges-enabled`).checked,Kd(),G(`shell-blend-field`).hidden=!G(`shell-enabled`).checked,G(`shell-blend`).disabled=Y||G(`shell-blend-field`).hidden,G(`cavity-shell`).disabled=Y||G(`cavity-shell-field`).hidden;for(let e of G(`settings-form`).querySelectorAll(`input, select, textarea`))e.closest(`[hidden]`)&&(e.disabled=!0);Xd()}function ef(e){let t=document.createElement(`fieldset`);t.innerHTML=`<legend>Region</legend>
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
    <button type="button" class="quiet">Remove region</button>`;let n=t.querySelector(`[data-mode]`),r=t.querySelector(`[data-reinforcement]`);n.value=e.mode,r.value=e.thickness??2,t.querySelector(`[data-delta]`).value=e.delta??.4,t.querySelector(`[data-cellsize]`).value=e.cell??3,t.querySelector(`[data-band]`).value=e.band??1;function i(){r.closest(`label`).hidden=n.value!==`reinforce`,r.disabled=Y||n.value!==`reinforce`;let e=t.querySelector(`[data-cellsize]`);e.closest(`label`).hidden=n.value!==`lattice`,e.disabled=Y||n.value!==`lattice`;let i=t.querySelector(`[data-delta]`);i.closest(`label`).hidden=n.value!==`thickness`,i.disabled=Y||n.value!==`thickness`;let a=t.querySelector(`[data-band]`);a.closest(`label`).hidden=![`thickness`,`lattice`].includes(n.value),a.disabled=Y||a.closest(`label`).hidden}n.addEventListener(`input`,i),i();let a=t.querySelector(`[data-shape]`);if(e.shape===`mesh`){u(e.positions),t.mask=e,t.querySelector(`.paired-fields`).remove();let n=document.createElement(`p`);n.textContent=e.name,a.closest(`label`).replaceWith(n)}else{a.value=e.shape??`box`;let n=()=>{let e={box:[`X size`,`Y size`,`Z size`],sphere:[`Diameter`],cylinder:[`Diameter`,`Height`]}[a.value];t.querySelectorAll(`[data-size]`).forEach((t,n)=>{let r=t.closest(`label`);r.hidden=n>=e.length,t.disabled=Y||r.hidden,r.hidden||(r.querySelector(`span`).textContent=`${e[n]} (mm)`)})};a.addEventListener(`input`,n);for(let n of[`center`,`size`])t.querySelectorAll(`[data-${n}]`).forEach((t,r)=>{t.value=e[n][r]??5});n()}t.querySelector(`button`).addEventListener(`click`,()=>{t.remove(),$d(),of(),yf()}),G(`regions`).append(t)}G(`add-region`).addEventListener(`click`,()=>{ef({mode:`preserve`,center:[0,0,0],size:[5,5,5]}),$d(),of(),yf()}),G(`import-mask`).addEventListener(`click`,()=>G(`mask-file`).click());function tf(e,{diameter:t,perSide:n,sides:r}){if(!q||!_d)throw Error(`Load a part first.`);let i=ie(q);try{let a=wc(e),o=null,s=``;try{let n=ne({...e,regions:[]},_d.bounds);o=(e,r,i)=>n(e,r,i,-(a+t/4))}catch(e){s=e.message}let c=_d.bounds.min[0]-1,{regions:l,holes:u}=Tc(q,_d.bounds,{diameter:t,shell:a,perSide:n,sides:r,field:o,inside:(e,t,n)=>i.crossings(c,t,n,1e-5).filter(t=>t<e).length%2==1}),d=u.filter(e=>e.betweenStruts===!1).length,f=r.filter(e=>!u.some(t=>t.side===e));return{regions:l,message:u.length?`Added ${u.length} drain hole${u.length===1?``:`s`} as exclude regions.`+(d?` ${d} could not avoid a strut; move ${d===1?`it`:`them`} or change the phase if needed.`:``)+(s?` The lattice could not be checked here (${s.replace(/\.$/,``)}), so the holes may land on struts: check them in the preview.`:``)+(f.length?` No flat ${f.join(` or `)} face was large enough for a hole.`:``):`No flat ${r.join(` or `)} face is large enough for a ${Q(t)} mm hole. Add an exclude cylinder by hand instead.`}}finally{i.dispose()}}G(`add-drain-holes`).addEventListener(`click`,()=>{if(!q||!G(`shell-enabled`).checked)return;let e=G(`drain-status`);try{let t={both:[`bottom`,`top`],bottom:[`bottom`],top:[`top`]}[G(`drain-sides`).value],{regions:n,message:r}=tf(Ud(),{diameter:G(`drain-diameter`).valueAsNumber,perSide:G(`drain-count`).valueAsNumber,sides:t});for(let e of n)ef(e);$d(),of(),yf(),e.textContent=r}catch(t){e.textContent=t.message}}),G(`mask-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(e.target.value=``,!t||Y||!q)return;let n=++X;$(!0,`Checking STL region`);try{t.size>4e6&&Id(`This STL region is over 4 MB. Importing it may take longer.`);let e=await t.arrayBuffer();if(n!==X)return;let r=new Ya().parse(e),i=r.attributes.position.array.map((e,t)=>e*Z.scale-xd[t%3]);r.dispose();let a={shape:`mesh`,mode:`exclude`,name:t.name,positions:Array.from(i)};_(Id,()=>x([...Ud().regions,a]));let{report:o}=await Tf({type:`inspect`,positions:i});if(n!==X)return;if(o.openEdges||o.nonManifoldEdges||o.degenerate)throw Error(`The STL region must be a closed mesh.`);ef(a),$(!1),of(),yf(),Ld()}catch(e){n===X&&Nd(e.message,!0)}finally{n===X&&($(!1),xf())}});function nf(){Fd.stopPicking(),G(`choose-faces`).getAttribute(`aria-pressed`)===`true`&&(G(`choose-faces`).setAttribute(`aria-pressed`,`false`),G(`choose-faces`).textContent=`Choose faces for fields`,K?.setAnchorPick(null)),G(`pick-cad-face`).setAttribute(`aria-pressed`,`false`),G(`pick-cad-face`).textContent=`Select STEP face`;let e=G(`pick-anchor`);e.getAttribute(`aria-pressed`)===`true`&&(K?.setAnchorPick(null),e.setAttribute(`aria-pressed`,`false`),e.textContent=`Pick anchor on source`)}var rf=ic(Ud());function af(){G(`undo-settings`).disabled=Y||!rf.canUndo,G(`redo-settings`).disabled=Y||!rf.canRedo}function of(){G(`settings-form`).checkValidity()&&(rf.record(Ud()),pf(),wd?.panelsChanged()),af()}function sf(e){let t=e.criteria,n=t.axis&&t.axis!==`any`?` · ${t.axis.toUpperCase()} within ${t.maximumAngle??90}°`:``,r=t.connectivity&&t.connectivity!==`any`?` · ${t.connectivity}`:``;return`${e.action===`remove`?`Remove`:`Keep only`} ${t.minimumLength||0}–${t.maximumLength??`any`} mm${n}${r}`}function cf(e){let t=document.createElement(`div`);t.className=`field`,t.edit=e;let n=document.createElement(`span`);n.textContent=sf(e);let r=document.createElement(`button`);return r.type=`button`,r.textContent=`✕`,r.setAttribute(`aria-label`,`Drop this beam edit`),r.addEventListener(`click`,()=>{Y||(t.remove(),lf(),G(`beam-view`).hidden||zp(),of())}),t.append(n,r),t}function lf(){let e=G(`beam-edits`).children.length;G(`beam-edit-count`).textContent=e?`${e} committed beam edit${e>1?`s`:``} applied on top of the filters`:``}for(let[e,t]of[[`beam-remove`,`remove`],[`beam-keep`,`keep`]])G(e).addEventListener(`click`,()=>{if(Y)return;let e=G(`beam-min-length`).value?G(`beam-min-length`).valueAsNumber:0,n=G(`beam-max-length`).value?G(`beam-max-length`).valueAsNumber:1/0,r=G(`beam-max-angle`).value?G(`beam-max-angle`).valueAsNumber:90;if(!Number.isFinite(e)||e<0||!(n===1/0||Number.isFinite(n)&&n>0&&n>=e)||!Number.isFinite(r)||r<0||r>90){Nd(`Enter valid beam edit bounds: lengths of 0 mm or more with a positive maximum at or above the minimum, and an angle from 0 to 90 degrees.`,!0);return}let i={minimumLength:e,axis:G(`beam-axis`).value,maximumAngle:r,connectivity:G(`beam-connectivity`).value,...n===1/0?{}:{maximumLength:n}};G(`beam-edits`).append(cf({action:t,criteria:i})),lf(),G(`beam-view`).hidden||zp(),of()});function uf(){let e=wd?.projectScript();return{...Z.snapshot(Ud()),...e?{script:e}:{}}}function df(){let e=uf();return _(Id,()=>ss(e.source,e.settings,e.positions,e.script))}var ff=pc(fc,e=>{G(`autosave-status`).textContent=e});function pf(){Z.raw&&ff.schedule(uf())}document.addEventListener(`visibilitychange`,()=>{document.hidden&&ff.flush()}),window.addEventListener(`pagehide`,ff.flush);function mf(){return!!q&&!!_d&&!_d.openEdges&&!_d.nonManifoldEdges&&!_d.degenerate}function $(e,t=``){Y=e,G(`geometry-backend`).disabled=e,e&&nf(),G(`busy-panel`).hidden=!e,G(`cancel`).hidden=!e,G(`generate`).disabled=e||!mf(),G(`file-input`).disabled=e,G(`units`).disabled=e,G(`sample-button`).disabled=e,G(`repair-mesh`).disabled=e,G(`pick-cad-face`).disabled=e,G(`choose-faces`).disabled=G(`clear-faces`).disabled=e,Fd.setBusy(e),G(`shape-body`).disabled=G(`unshape-body`).disabled=e,G(`face-grid-diameter`).disabled=G(`export-face-grid-stl`).disabled=e;for(let t of[`face-grid-u`,`face-grid-v`,`preview-face-grid`,`export-face-grid`])G(t).disabled=e;_p(),G(`dropzone`).setAttribute(`aria-disabled`,String(e)),G(`export`).disabled=e||!J||yd,G(`refine-gyroid`).disabled=e,G(`export-quality`).disabled=e,G(`mesh-format`).disabled=e,G(`export-deviation-report`).disabled=e,G(`export-simplify`).disabled=e,G(`export-simplify-curved`).disabled=e,G(`export-simplify-deviation`).disabled=e,G(`export-deviation-overlay`).disabled=e||!K,G(`beam-format`).disabled=e,G(`export-beams`).disabled=e||!mf(),G(`preview-beams`).disabled=e||!K||!mf();for(let t of G(`beam-filters`).querySelectorAll(`input, select, button`))t.disabled=e;G(`save-settings`).disabled=e||!J||yd;for(let t of[`preset-name`,`save-preset`,`load-preset`])G(t).disabled=e;G(`sweep-values`).disabled=e,G(`sweep-parameter`).disabled=e,G(`run-sweep`).disabled=e||!mf(),G(`save-sweep`).disabled=e||!Ed,G(`export-sweep`).disabled=e||!Ed;for(let t of G(`sweep-results`).querySelectorAll(`button`))t.disabled=e||!mf();G(`save-project`).disabled=e||!q,$d(),af(),e&&(G(`busy-stage`).textContent=t,G(`progress`).value=0,G(`busy-percent`).textContent=`…`)}var hf=0;function gf(e){G(`radial-ramp`).value=e.map(e=>e.join(`, `)).join(`
`),G(`radial-ramp`).dispatchEvent(new Event(`change`,{bubbles:!0}))}function _f(){return Ud().radialThickness?.ramp??[[0,0],[1,1]]}function vf(){let e=G(`radial-ramp-preview`),t=G(`radial-ramp-caption`);if(e.hidden=!0,G(`ramp-editor`).hidden=!0,t.textContent=``,G(`radial-fields`).hidden)return;let n=Ud();if(!n.radialThickness)return;try{p(n)}catch(e){t.textContent=e.message;return}let{radius:r,outer:i,minimum:a,maximum:o,ramp:s,target:c}=n.radialThickness,l=f({...n,thickness:c===`offset`?n.tpmsOffset??0:c===`shell`?n.shell:n.thickness,radialThickness:{surface:!0,radius:r,outer:i,minimum:a,maximum:o,ramp:s,target:c}},{min:[0,0,0],max:[1,1,1]}),u=_f();hf=Math.min(hf,u.length-1);let d=G(`ramp-point`);d.options.length!==u.length&&d.replaceChildren(...u.map((e,t)=>new Option(t+1,t))),d.value=hf;let m=hf===0||hf===u.length-1,h=G(`ramp-distance`),g=G(`ramp-weight`);if(g.value=u[hf][1],h.disabled=g.disabled=G(`ramp-remove`).disabled=Y||m,!m){let e=u[hf-1][0],t=u[hf+1][0],n=(t-e)/1e3;h.min=Math.min(u[hf][0],e+n),h.max=Math.max(u[hf][0],t-n)}h.value=u[hf][0],G(`ramp-add`).disabled=Y,d.disabled=Y,G(`ramp-editor`).hidden=!1;let _=e.width,v=e.height,y=Array.from({length:_-24+1},(e,t)=>t/(_-24));for(let[e]of s??[])y.push(e);y.sort((e,t)=>e-t);let b=y.map(e=>l(0,0,0,e*r,0)),x=b.reduce((e,t)=>Math.min(e,t),1/0),S=b.reduce((e,t)=>Math.max(e,t),-1/0),C=e.getContext(`2d`);C&&(C.clearRect(0,0,_,v),C.strokeStyle=`#465741`,C.strokeRect(12,12,_-24,v-24),C.beginPath(),b.forEach((e,t)=>{let n=12+y[t]*(_-24),r=v-12-(S===x?.5:(e-x)/(S-x))*(v-24);t===0?C.moveTo(n,r):C.lineTo(n,r)}),C.strokeStyle=`#c4ef92`,C.lineWidth=2,C.stroke(),u.forEach(([e],t)=>{let n=l(0,0,0,e*r,0),i=v-12-(S===x?.5:(n-x)/(S-x))*(v-24);C.beginPath(),C.arc(12+e*(_-24),i,t===hf?5:3,0,2*Math.PI),C.fillStyle=t===hf?`#ffffff`:`#c4ef92`,C.fill()}),e.hidden=!1,t.textContent=`0–`+Q(r)+` mm from reference · `+Q(x)+`–`+Q(S)+(c===`offset`?` TPMS level`:` mm thickness`))}function yf(){K?.setDeviationSegments(),vf(),G(`density-calibration`).textContent=``,jf(),Xp(),G(`probe-result`).textContent=``,zp(),J&&(yd=rc(Ud())!==rc(Sd),G(`result-badge`).textContent=yd?`SETTINGS CHANGED`:Cf(Sd),G(`result-badge`).classList.toggle(`stale`,yd),G(`mesh-tolerance-report`).hidden=yd||!J.stats.meshTolerance,G(`export`).disabled=Y||yd,G(`save-settings`).disabled=Y||yd,Bd()),ge(gd.value)&&Wp(),xf(),bf()}function bf(){K?.setRegions(G(`show-regions`).checked?Ud().regions??[]:[])}G(`show-regions`).addEventListener(`change`,e=>{e.stopPropagation(),bf()}),G(`show-regions`).addEventListener(`input`,e=>e.stopPropagation());function xf(){if(q){G(`map-metrics`).textContent=``;try{if(ge(gd.value)){let e=Ud();re(e);let t=Sf(e.stochastic);G(`resolution-note`).hidden=!1,G(`resolution-note`).textContent=`${Q(t.step)} mm sample spacing · about ${(t.points/1e6).toFixed(2)}M samples${t.warning?` · `+t.warning:``}`,G(`resolution-note`).classList.toggle(`warning`,!!t.warning),G(`generate`).disabled=Y||!mf();return}let e=Ud(),n=_(Id,()=>t(_d.bounds,e)),r=n.mapMetrics;r&&(G(`map-metrics`).textContent=`Local spacing `+Q(r.minimumSpacing)+`–`+Q(r.maximumSpacing)+` mm · min Jacobian `+r.minimumJacobian.toPrecision(3)+` mm⁻³`),G(`resolution-note`).hidden=!1;let i=e.mesher===`webgpu-tolerance`?`initial reference spacing`:`sample spacing`;G(`resolution-note`).textContent=`${Q(n.step)} mm ${i} · ${(n.points/1e6).toFixed(2)}M samples${n.warning?` · `+n.warning:``}`,G(`resolution-note`).classList.toggle(`warning`,!!n.warning),G(`generate`).disabled=Y||!mf()}catch(e){G(`resolution-note`).hidden=!1,G(`resolution-note`).textContent=e.message,G(`resolution-note`).classList.add(`warning`),G(`generate`).disabled=!0}}}function Sf(e){let t=v(m(e),e),n=Math.max(e.diameter,e.endDiameter,e.diameterOverride?.diameter??0),{min:r,max:i}=_d.bounds,a=r.reduce((e,r,a)=>e*(Math.ceil((i[a]-r+n)/t)+5),1);return{step:t,points:a,warning:D(a)}}function Cf(e){return e.mesher===`webgpu-tolerance`?`WEBGPU DEVIATION PREVIEW`:(e.stochastic&&(e=e.stochastic),e.sampleSpacing===void 0?e.quality?`${e.quality.toUpperCase()} PREVIEW`:`STOCHASTIC PREVIEW`:`${Q(e.sampleSpacing)} MM SPACING PREVIEW`)}async function wf(e,t,n){let r=fn(e,t,{...n,onProgress(e){e.warning?Id(e.warning):n.onProgress?.(e)}});vd=r;try{return await r.promise}finally{vd===r&&(vd=null)}}function Tf(e,t,n=[]){return wf(new Worker(new URL(new URL(`geometry.worker-C9P4Eav9.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),e,{onProgress:t,transfer:n,read(e){if(e.type===`error`)throw Error(e.message);return e}})}function Ef(){Dd?.terminate(),Dd=null}G(`app-version`).textContent=`v${ls}${Rs()?` · desktop`:``}`,Rs()&&(G(`engine-field`).hidden=!1,G(`live-rebuild-field`).hidden=!1,globalThis.simplicitDiagnostics.benchmarkTransfer=zs,globalThis.simplicitDiagnostics.compareMeshCheck=async(e,t)=>{let[{invoke:n},{generateLattice:r,createSolid:i},{encodeEngineRequest:a},{gpuDistanceDevice:o},{verifyGpuMeshTolerance:s}]=await Promise.all([Ls(()=>import(`./core-CSf8FaVs.js`),__vite__mapDeps([0,1]),import.meta.url),Ls(()=>import(`./mesh-DDY_kIOQ.js`),__vite__mapDeps([3,4,5]),import.meta.url),Ls(()=>import(`./engine-protocol-B1M_CQ7J.js`),__vite__mapDeps([6,7]),import.meta.url),Ls(()=>import(`./webgpu-distance-Dle1Y2i6.js`),__vite__mapDeps([8,9]),import.meta.url),Ls(()=>import(`./webgpu-mesh-tolerance-C5BMEDSN.js`),__vite__mapDeps([10,11,5,9,12]),import.meta.url)]),{meshTolerance:c,meshMinFeature:l,...u}=Ud(),d={...u,mesher:`standard`},f={positions:q,bounds:E(q),solid:i(q)};try{let i=r(null,d,void 0,f,!0),c=r(null,{...d,sampleSpacing:t},void 0,f,!0),l=await s(await o(),i,c,e),u=JSON.parse(await n(`mesh_check`,a(d,q,{tolerance:e,finerSpacing:t})));return{browser:l,rust:u.check,triangles:[i.indices.length/3,c.indices.length/3],rustTriangles:u.triangles}}finally{f.solid.dispose()}},globalThis.simplicitDiagnostics.compareImplicitCheck=async e=>{let[{invoke:t},{generateLattice:n,createSolid:r},{encodeEngineRequest:i},{gpuDistanceDevice:a},{verifyGpuImplicitTolerance:o},{implicitLatticeField:s}]=await Promise.all([Ls(()=>import(`./core-CSf8FaVs.js`),__vite__mapDeps([0,1]),import.meta.url),Ls(()=>import(`./mesh-DDY_kIOQ.js`),__vite__mapDeps([3,4,5]),import.meta.url),Ls(()=>import(`./engine-protocol-B1M_CQ7J.js`),__vite__mapDeps([6,7]),import.meta.url),Ls(()=>import(`./webgpu-distance-Dle1Y2i6.js`),__vite__mapDeps([8,9]),import.meta.url),Ls(()=>import(`./webgpu-mesh-tolerance-C5BMEDSN.js`),__vite__mapDeps([10,11,5,9,12]),import.meta.url),Ls(()=>import(`./webgpu-tolerance-build-BpYqEB5r.js`),__vite__mapDeps([13,4,5,12,14,9,11]),import.meta.url)]),c={...Ud(),mesher:`standard`},l={positions:q,bounds:E(q),solid:r(q)};try{let r=n(null,c,void 0,l,!0),u=s(l,c);if(!u)throw Error(`These settings have no direct implicit check.`);let d=performance.now(),f=await o(await a(),r,u,e),p=(performance.now()-d)/1e3,m=JSON.parse(await t(`implicit_check`,i(c,q,{tolerance:e})));return{browser:f,browserSeconds:p,rust:m.check,rustSeconds:m.seconds,triangles:r.indices.length/3,rustTriangles:m.triangles,card:m.card.name}}finally{l.solid.dispose()}},globalThis.simplicitDiagnostics.compareEdgeCollapse=async(e,t=!1)=>{let[{invoke:n},{generateLattice:r,createSolid:i},{encodeEngineRequest:a},{gpuDistanceDevice:o},{collapseWebGpuEdges:s},{inspectIndexedMesh:c}]=await Promise.all([Ls(()=>import(`./core-CSf8FaVs.js`),__vite__mapDeps([0,1]),import.meta.url),Ls(()=>import(`./mesh-DDY_kIOQ.js`),__vite__mapDeps([3,4,5]),import.meta.url),Ls(()=>import(`./engine-protocol-B1M_CQ7J.js`),__vite__mapDeps([6,7]),import.meta.url),Ls(()=>import(`./webgpu-distance-Dle1Y2i6.js`),__vite__mapDeps([8,9]),import.meta.url),Ls(()=>import(`./webgpu-collapse-G6Lat7Mh.js`),__vite__mapDeps([15,14,12]),import.meta.url),Ls(()=>import(`./topology-BOGW3JWJ.js`),__vite__mapDeps([16,12]),import.meta.url)]),l=({positions:e,indices:t})=>{let n=0x811c9dc5;for(let r of[new Uint32Array(e.buffer,e.byteOffset,e.length),t])for(let e of r)n=Math.imul(n^e,16777619)>>>0;return n.toString(16).padStart(8,`0`)},{meshTolerance:u,meshMinFeature:d,...f}=Ud(),p={...f,mesher:`standard`},m={positions:q,bounds:E(q),solid:i(q)};try{let i=r(null,p,void 0,m,!0),u=performance.now(),d=await s(await o(),i,c(i.positions,i.indices),e,{useMidpoint:t}),f=(performance.now()-u)/1e3,h=JSON.parse(await n(`edge_collapse`,a(p,q,{maximumMove:e,useMidpoint:t})));return{browser:{triangles:i.indices.length/3,input:l(i),reduced:d&&{triangles:d.mesh.indices.length/3,deviation:d.deviation,fingerprint:l(d.mesh)}},browserSeconds:f,rust:h}}finally{m.solid.dispose()}},globalThis.simplicitDiagnostics.compareGpuDistances=async()=>{let[{invoke:e},{sampleGpuDistances:n},{createSolid:r,sourceDistanceRange:i},{encodeEngineRequest:a}]=await Promise.all([Ls(()=>import(`./core-CSf8FaVs.js`),__vite__mapDeps([0,1]),import.meta.url),Ls(()=>import(`./webgpu-distance-Dle1Y2i6.js`),__vite__mapDeps([8,9]),import.meta.url),Ls(()=>import(`./mesh-DDY_kIOQ.js`),__vite__mapDeps([3,4,5]),import.meta.url),Ls(()=>import(`./engine-protocol-B1M_CQ7J.js`),__vite__mapDeps([6,7]),import.meta.url)]),o={...Ud(),mesher:`standard`},s=t(E(q),o),c=r(q);try{let t=performance.now(),{distances:r}=await n(c.bvh,s,i(o,s.step).maxDistance),l=(performance.now()-t)/1e3,u=performance.now(),d=new Float32Array(await e(`gpu_distances`,a(o,q))),f=(performance.now()-u)/1e3,p=0,m=0;for(let e=0;e<r.length;e++)Object.is(r[e],d[e])?p++:m=Math.max(m,Math.abs(r[e]-d[e]));let h=E(q),g=Math.max(...h.min.map(Math.abs),...h.max.map(Math.abs),s.step),_=m/2**(Math.floor(Math.log2(g))-23);return{points:r.length,rustPoints:d.length,identical:p,largest:m,coordinateSteps:_,browserSeconds:l,rustSeconds:f,card:await e(`gpu_card`)}}finally{c.dispose()}});function Df(e,t){return e===`generate`&&Rs()&&G(`engine`).value===`native`&&[`standard`,`webgpu`,`webgpu-tolerance`].includes(t.mesher??`standard`)}async function Of(e,t,n=!1){t?.({fraction:.02,stage:`Building with the native engine`});let r=ms(`native engine: request sent to answer decoded`),i=e.mesher===`webgpu`,a=qs(i?{...e,mesher:`standard`}:e,q,{previewTriangles:Us(),...K?{coarseTriangles:As}:{},...i?{gpu:!0}:{}},t&&(({fraction:e,stage:n})=>t({fraction:.02+.93*e,stage:n})));vd=a;let o;try{o=await a.promise}finally{vd===a&&(vd=null),r()}if(hs(o.stats?.trace),o.status===`built`){if(!n)for(let e of o.warnings)Id(e);return o}if(n)return console.warn(`Live rebuild skipped: ${o.status}: ${o.message}`),null;if(o.status===`unsupported`)return Id(`${o.message} Built with the browser engine instead.`),{fallback:o.message};throw Error(`The native engine failed: ${o.message}`)}async function kf(e,t,n=`generate`,r,i,{previewNormals:a=!1,live:o=!1}={}){let s=Df(n,e)?await Of(e,t,o):null;if(o&&!s)return null;let c=s?.fallback,l=c===void 0?s:null,u=Dd?void 0:q,d=l?{type:`finish-native`,positions:u,settings:e,previewNormals:a,mesh:{positions:l.positions,indices:l.indices,normals:l.normals,coarse:l.coarse,stats:l.stats}}:{type:n,positions:u,settings:e,point:r,field:i,previewNormals:a};d.retainedBytes=dn(J)+(jp?.positions.byteLength??0)+(Ff?.bytes.byteLength??0);let f=Dd??new Worker(new URL(new URL(`geometry.worker-C9P4Eav9.js`,import.meta.url).href,``+import.meta.url),{type:`module`});Dd=f;let p=ms(l?`geometry worker: pass the native mesh through`:`geometry worker: ${n}`);try{return await wf(f,d,{transfer:l?[l.positions.buffer,l.indices.buffer,...l.normals?[l.normals.buffer]:[],...l.coarse?[l.coarse.buffer]:[]]:[],retain:!0,onProgress:t,read(e){if(e.type===`error`)throw Error(e.message);return c!==void 0&&e.stats&&(e.stats.nativeFallback=c),e}})}catch(e){throw Dd===f&&Ef(),e}finally{p()}}async function Af(e,t,n,r,{transfer:i=!1,...a}={}){let{file:o}=await wf(new Worker(new URL(new URL(`mesh-file.worker-BFgQAY9H.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),{format:e,positions:t,indices:n,offset:r,...a},{transfer:i?[t.buffer,n.buffer]:[],read(e){if(e.type===`error`)throw Error(e.message);return e}});return o}function jf(){G(`thickness-slice`).hidden=!0,G(`slice-result`).textContent=``}function Mf(e,t){let n=t.map((t,n)=>{let r=document.createElement(`li`);if(r.textContent=`${Q(t.volume)} mm³ · Ø ${Q(t.diameter)} mm fit · (${t.center.map(Q).join(`, `)}) mm`,t.accessDiameter!==void 0&&(r.textContent+=` · Ø `+Q(t.accessDiameter)+` mm access`),K){let i=document.createElement(`button`);i.type=`button`,i.className=`quiet`,i.textContent=`Section at pocket`,i.setAttribute(`aria-label`,`Section at ${e===`restricted-pocket`?`narrow-access`:`enclosed`} pocket ${n+1}`),i.addEventListener(`click`,()=>{let{min:e,max:n}=_d.bounds;Tp(t.center[2]+(e[2]+n[2])/2)}),r.append(` `,i)}return r});G(e+`-list`).replaceChildren(...n),G(e+`-details`).hidden=!n.length}function Nf(){G(`stochastic-overview`).textContent=`Generate to see the solid mesh.`,G(`widest-connected-pore`).textContent=`—`,G(`inspect-widest-pore`).hidden=!0,G(`self-intersections`).textContent=`—`,G(`check-self-intersections`).hidden=!0,G(`local-density-results`).replaceChildren(),G(`local-density`).hidden=!0,G(`mesh-tolerance-report`).hidden=!0,Ed=void 0,G(`sweep-results`).replaceChildren(),G(`sweep-status`).textContent=``,K?.setDeviationSegments(),Mf(`void-pocket`,[]),Mf(`restricted-pocket`,[]),jf(),G(`probe-result`).textContent=``,zp(),J=null,Sd=null,yd=!1,Bd(),K?.clearLattice(),G(`result-badge`).textContent=`READY TO BUILD`,G(`result-badge`).classList.remove(`stale`),G(`density`).innerHTML=`—<small>%</small>`,G(`density-bar`).style.width=`0`;for(let e of[`triangles`,`spacing`,`build-time`,`export-size`,`topology`,`surface-components`,`lattice-density`,`mesh-density`,`enclosed-voids`,`restricted-voids`,`widest-void-access`])G(e).textContent=`—`;for(let e of[`stat-pattern`,`stat-cell`,`stat-thickness`,`stat-shell`])G(e).textContent=`—`}async function Pf(e,t,n,r=!1,i=1,a,o=[],s,c=[]){let l=++X;$(!0,`Checking source geometry`),Ld();try{let u=e!==Z.raw&&e!==jp?.positions,d=u?[e instanceof ArrayBuffer?e:e.buffer]:[],{raw:f,centered:p,origin:m,report:h,hash:g,display:_}=await Tf({type:`prepare-part`,input:e,scale:i,display:!!K,returnRaw:u},void 0,d);if(l!==X)return;if(h.triangles>1e6&&Id(`The source has more than one million triangles. Importing and building may use substantial memory.`),Ef(),clearTimeout(tp),ep++,np.reset(),Z=cn({raw:f??e,name:t,kind:n,scale:i,hash:g,faces:o,selectedFace:s,chosen:c}),q=p,xd=m,_d=h,nf(),G(`pick-cad-face`).hidden=!K||!Z.faces.length,G(`face-set`).hidden=!K||!Z.faces.length,xp(),G(`units`).value=String(i),Nf(),K?.setSource(q,_d.bounds,void 0,_),Fd.partChanged(),ap(),gp(),a){let e=G(`settings-view`).value;hp(a);let t=bd&&[...G(`settings-view`).options].find(t=>t.value===e);t&&!t.disabled&&e!==G(`settings-view`).value&&(G(`settings-view`).value=e,G(`settings-view`).dispatchEvent(new Event(`change`)),G(`settings-view`).dispatchEvent(new Event(`settings-view-sync`)))}else for(let e of[...G(`regions`).children])e.mask&&e.remove();bf(),rf.reset(Ud()),G(`model-name`).textContent=G(`project-name`).textContent=t,G(`model-dimensions`).textContent=_d.bounds.max.map((e,t)=>Q(e-_d.bounds.min[t])).join(` × `)+` mm`,G(`units-field`).hidden=n!==`stl`,G(`step-accuracy-field`).hidden=n===`stl`;let v=mf();return G(`source-health`).textContent=v?`Closed mesh · ${_d.triangles.toLocaleString()} triangles`:`${_d.openEdges} open edges · ${_d.nonManifoldEdges} non-manifold edges · ${_d.degenerate} degenerate faces`,G(`source-health`).classList.toggle(`warning`,!v),G(`repair-panel`).hidden=v,Op||(G(`repair-status`).textContent=``),Mp||(G(`body-status`).textContent=``),v||Nd(`This mesh needs repair before filling. Use Repair mesh, or export a watertight solid from CAD and import it again.`,!0),G(`view-title`).textContent=`Source geometry`,$(!1),xf(),r||pf(),r&&v&&await zf(),!0}catch(e){if(l!==X)return;G(`units`).value=String(Z.scale),$(!1),xf(),Nd(e.message,!0)}}var Ff=null;function If(e){let t=Number(G(`step-accuracy`).value);return wf(new Worker(`./step.worker.js`),{buffer:e,linearDeflection:t},{transfer:[e],read(e){if(e.error)throw Error(e.error);return e}})}async function Lf(e){if(Ts(`opening a file`),!e||Y)return;if(!/\.(stl|step|stp|simplicit|json)$/i.test(e.name))return Nd(`Choose an STL, STEP, project, or build settings file.`,!0);e.size>52428800&&Id(`This file is over 50 MiB. Importing it may take longer and use substantial memory.`);let t=++X;$(!0,`Opening file`),Ld();try{let n=await e.arrayBuffer();if(t!==X)return;if(/\.json$/i.test(e.name)){hp(rs(new TextDecoder().decode(n),Z.name,q?xd:null,Z.hash)),$(!1),of(),yf(),Nd(`Build settings loaded. Generate a lattice to apply them.`);return}if(/\.simplicit$/i.test(e.name)){let e=_(Id,()=>cs(n)),{name:t,kind:r,scale:i}=e.source;await Pf(e.positions,t,r,!1,i,e.settings,e.source.faces,e.source.selectedFace,e.source.chosenFaces)&&(Pp(null),wd.loadProject(e.script,Ud()));return}let r,i,a=null,o=/\.stl$/i.test(e.name)?`stl`:`step`;if(o===`stl`)r=n;else{let t=n.slice(0);({positions:r,faces:i}=await If(n)),a={name:e.name,bytes:t}}if(t!==X)return;await Pf(r,e.name,o,!1,1,void 0,i)&&Pp(a)}catch(e){t===X&&($(!1),xf(),Nd(e.message,!0))}}function Rf({fraction:e,stage:t}){G(`busy-stage`).textContent=t,G(`progress`).value=e,G(`busy-percent`).textContent=Math.round(e*100)+`%`}async function zf(){Ts(`pressing Generate`),Vf.running&&!Y?($(!0,`Finishing the live preview`),await Yf(),$(!1)):await Yf();let e=performance.now();gs();let n=ms(`Generate, pressed to drawn`);if(Y||!mf()||!G(`settings-form`).reportValidity())return;let r=Ud();if(ge(r.pattern))return Gp(`generate`);try{t(_d.bounds,r)}catch(e){Nd(e.message,!0);return}let i=X;$(!0,`Preparing lattice`),Ld();try{let t=await kf(r,Rf,`generate`,void 0,void 0,{previewNormals:!!K});if(i!==X)return;Bf(t,r),n(),Es(`Generate finished in ${((performance.now()-e)/1e3).toFixed(2)} s: ${t.stats.engine===`native`?`native`:`browser`} engine, ${t.stats.triangles?.toLocaleString(`en-US`)} triangles`+(t.stats.preview?` (preview ${t.stats.preview.triangles.toLocaleString(`en-US`)})`:``)),$(!1),xf()}catch(e){i===X&&($(!1),xf(),Nd(e.message,!0))}}function Bf({normals:e,coarseIndices:t,...n},r,{live:i=!1}={}){Vd(n,r);let a=ms(`draw: hand the mesh to the 3D view`);K?.setLattice(J.positions,J.indices,e,t),a(),G(`view-title`).textContent=`${hd(r)} / ${M(r)||he(r.pattern)?`strut`:r.tpmsForm===`network`?`network`:`sheet`} lattice`,G(`result-badge`).textContent=Cf(r),G(`result-badge`).classList.remove(`stale`);let o=J.stats.meshTolerance;G(`mesh-tolerance-report`).hidden=!o,o?.implicit?G(`mesh-tolerance-report`).textContent=`Implicit surface check passed · target ${o.target} mm · grid ${o.step.toPrecision(3)} mm`+(o.implicit.clip===`source mesh`?` · Clipped to imported mesh`:``)+(o.implicit.thinFeatures?` · ${o.implicit.thinFeatures.excused} spots thinner than ${o.implicit.thinFeatures.minFeature} mm not checked`:``):o&&(G(`mesh-tolerance-report`).textContent=`Estimated deviation ${o.estimatedDeviation.toPrecision(3)} mm · target ${o.target} mm · reference grid ${o.referenceStep.toPrecision(3)} mm`+(o.references.at(-1).topologyChange?` · Topology changed during reference refinement`:``)+(o.implicitSelectedCheck?` · Direct implicit check ${o.implicitSelectedCheck}`:``)),G(`density`).innerHTML=`${(J.stats.relativeDensity*100).toFixed(1)}<small>%</small>`,G(`density-bar`).style.width=Math.min(100,J.stats.relativeDensity*100)+`%`,G(`lattice-density`).textContent=J.stats.latticeRegionDensity===null?`No sampled region`:`${(J.stats.latticeRegionDensity*100).toFixed(1)}%`,G(`local-density-results`).replaceChildren(...J.stats.localLatticeDensity.map(({axis:e,bands:t})=>{let n=document.createElement(`li`),r=t.map(({density:e})=>e===null?`—`:`${(100*e).toFixed(1)}%`);return n.textContent=`${e.toUpperCase()} · ${r.join(` / `)}`,n})),G(`local-density`).hidden=J.stats.latticeRegionDensity===null,G(`stat-pattern`).textContent=hd(r),G(`stat-cell`).textContent=he(r.pattern)?`From source mesh`:r.cellDimensions?`${r.cellDimensions.map(Q).join(` × `)} mm`:r.gradient===`none`?`${Q(r.cell)} mm`:`${Q(r.cell)} → ${Q(r.cellEnd)} mm`;let s=r.thicknessFields&&P(r.thicknessFields,r.thickness),c=r.thicknessFields?.layers.length;G(`stat-thickness`).title=s?`Set by ${c} thickness field${c>1?`s`:``}`:``,G(`stat-thickness`).textContent=r.pattern===`custom-solid`?`From STL`:s?`${Q(s.min)}–${Q(s.max)} mm`:r.radialThickness&&!r.radialThickness.target?`${Q(r.thickness)} → ${Q(r.radialThickness.outer)} mm (${r.radialThickness.surface?`surface`:r.radialThickness.faces?`from chosen faces`:r.radialThickness.smooth?`smooth curve`:r.radialThickness.path?`polyline`:r.radialThickness.end?`segment`:`point`})`:r.gradient===`none`?`${Q(r.thickness)} mm`:`${Q(r.thickness)} → ${Q(r.thicknessEnd)} mm`,G(`stat-shell`).textContent=r.shellCoverage===`separate`?`${Q(r.shell)} mm exterior / ${Q(r.cavityShell)} mm cavity`:r.shell?`${Q(r.shell)} mm${r.shellCoverage===`faces`?` under ${r.shellFaces.length} chosen face${r.shellFaces.length===1?``:`s`}`:``}`:`None`,G(`triangles`).textContent=J.stats.triangles.toLocaleString();let l=J.stats.meshRelativeDensity;G(`mesh-density`).textContent=l===null?`Unavailable`:`${(l*100).toFixed(1)}% · ${((l-J.stats.relativeDensity)*100).toFixed(1)} pp difference`;let u=J.stats.enclosedVoids;if(G(`enclosed-voids`).textContent=u.pockets?`${u.pockets.toLocaleString()} · ${Q(u.volume)} mm³`:`None sampled`,Mf(`void-pocket`,J.stats.largestVoidPockets),Mf(`restricted-pocket`,J.stats.largestRestrictedPockets),G(`restricted-voids`).textContent=J.stats.restrictedVoidVolume>0?`${Q(J.stats.restrictedVoidVolume)} mm³`:`None sampled`,G(`restricted-voids`).textContent+=` · Ø ${Q(J.stats.probeDiameter)} mm probe`,G(`widest-void-access`).textContent=J.stats.widestVoidAccess===null?`No connected void sampled`:`Ø ${Q(J.stats.widestVoidAccess)} mm estimated`,G(`widest-connected-pore`).textContent=J.stats.widestConnectedPore===null?`No connected void sampled`:`Ø ${Q(J.stats.widestConnectedPore)} mm estimated`,J.stats.widestConnectedPoreCenter){let e=J.stats.widestConnectedPoreCenter.map((e,t)=>Q(e+xd[t]));G(`widest-connected-pore`).textContent+=` · Source XYZ (${e.join(`, `)}) mm`}G(`inspect-widest-pore`).hidden=!K||!J.stats.widestConnectedPoreCenter,G(`surface-components`).textContent=J.stats.topology.surfaceComponents.toLocaleString(),G(`topology`).textContent=ln(J.stats.topology)||`Closed edges, consistent winding`,G(`self-intersections`).textContent=`Not checked`,G(`check-self-intersections`).hidden=i;let d=J.stats.preview,f=` · Native engine`+(J.stats.gpu?` · GPU distances (${J.stats.gpu.card.name})`:``)+(J.stats.reused===`result`?` · Earlier result reused`:``),p=d?`${f} · Simplified preview, ${d.triangles.toLocaleString()} of ${d.fullTriangles.toLocaleString()} triangles`:J.stats.engine===`native`?f:J.stats.nativeFallback===void 0?(Rs()?` · Browser engine`:``)+(J.stats.surfaceExtractor===`webgpu`?` · WebGPU mesh`:J.stats.surfaceExtractor===`manifold-dual-contouring-webgpu`?` · Dual contouring (GPU)`:J.stats.surfaceExtractor===`manifold-dual-contouring-cpu`?` · Dual contouring (CPU)`:J.stats.distanceSampler===`webgpu`?` · WebGPU sampling`:``):` · Browser engine (not yet in the native one)`;if(G(`spacing`).textContent=`${Q(J.stats.step)} mm${p}`,G(`build-time`).textContent=`${J.stats.seconds.toFixed(1)} s`,G(`export-size`).textContent=`${((84+J.stats.triangles*50)/1e6).toFixed(1)} MB`,J.stats.removedPieces>0){let e=` · sampled before ${J.stats.removedPieces.toLocaleString()} loose piece${J.stats.removedPieces===1?``:`s`} (${Q(J.stats.removedPieceVolume)} mm³) were removed`;for(let t of[`lattice-density`,`enclosed-voids`,`restricted-voids`,`widest-void-access`,`widest-connected-pore`])G(t).textContent+=e;G(`density`).title=`Sampled before loose pieces were removed.`}else G(`density`).title=``;J.stats.relativeDensity<.01&&Nd(`Very little material was resolved. Check thickness, cell size, and mesh resolution.`),i&&(yd=!0,G(`result-badge`).textContent=`LIVE PREVIEW`,G(`result-badge`).classList.add(`stale`),G(`export`).disabled=!0,G(`save-settings`).disabled=!0)}var Vf={running:null,wanted:!1,finalTimer:null,spacing:null,kind:null},Hf=700,Uf=2e6;function Wf(){return Rs()&&G(`live-rebuild`).checked&&G(`engine`).value===`native`}function Gf(e){let n=_(()=>{},()=>t(_d.bounds,e)).step,[r,i,a]=_d.bounds.max.map((e,t)=>e-_d.bounds.min[t]),o=Math.cbrt(r*i*a/Uf),s=Math.min(e.thickness,e.thicknessEnd??e.thickness)/2;return Number(Math.max(n,Math.min(o,s)).toPrecision(2))}function Kf(){if(Y||!mf()||!G(`settings-form`).checkValidity())return null;let e=Ud();if(ge(e.pattern)||!Df(`generate`,e))return null;try{_(()=>{},()=>t(_d.bounds,e))}catch{return null}return e}function qf(){Wf()&&J&&yd&&(Vf.wanted=!0,clearTimeout(Vf.finalTimer),Vf.finalTimer=setTimeout(()=>Jf(`final`),Hf),Vf.kind===`final`&&vd?.cancel(),Jf(`rough`))}async function Jf(e){if(Vf.running){e===`final`&&(Vf.wanted=`final`);return}if(e===`rough`&&!Vf.wanted)return;let t=Kf();if(Vf.wanted=!1,!t||e===`final`&&!yd)return;e===`rough`&&(Vf.spacing=Math.max(Vf.spacing??0,Gf(t)));let n=e===`rough`?{...t,sampleSpacing:Vf.spacing}:t;if(e===`rough`&&rc(n)===rc(Sd))return;let r=X;Vf.kind=e,Vf.running=(async()=>{try{let t=await kf(n,null,`generate`,void 0,void 0,{previewNormals:!!K,live:!0});if(!t||r!==X||Y)return;Bf(t,n,{live:e===`rough`}),e===`final`&&(Vf.spacing=null,yf()),Es(`Live ${e===`rough`?`rough`:`full`} build: ${t.stats.seconds.toFixed(2)} s, ${t.stats.triangles?.toLocaleString(`en-US`)} triangles`)}catch(e){e?.name!==`AbortError`&&console.warn(`Live rebuild failed:`,e)}})();try{await Vf.running}finally{Vf.running=null,Vf.kind=null}Vf.wanted===`final`?Jf(`final`):Vf.wanted&&Jf(`rough`)}async function Yf(){clearTimeout(Vf.finalTimer),Vf.wanted=!1,Vf.spacing=null,await Vf.running}function Xf(){X++,vd?.cancel(),vd=null,Ef(),G(`sweep-status`).textContent===`Building variants…`&&(G(`sweep-status`).textContent=`Sweep cancelled.`),G(`sweep-status`).textContent===`Exporting variants…`&&(G(`sweep-status`).textContent=`Sweep export cancelled.`),G(`units`).value=String(Z.scale),$(!1),xf(),Nd(`Operation cancelled. The last completed model is still available.`),G(`file-input`).value=``}async function Zf(e=!1){let t=new st(30,30,30).toNonIndexed(),n=t.attributes.position.array;t.dispose();let r=await Pf(n,`Sample block`,`sample`,e);return r&&Pp(null),r}function Qf(e,t,n){let r=URL.createObjectURL(new Blob([e],{type:n})),i=document.createElement(`a`);i.href=r,i.download=t,i.click(),setTimeout(()=>URL.revokeObjectURL(r),1e4)}function $f(){return`${Z.name.replace(/\.[^.]+$/,``).replace(/[^a-z\d_-]+/gi,`-`)}-${Sd.pattern}`}G(`ramp-editor`).addEventListener(`input`,e=>e.stopPropagation()),G(`ramp-editor`).addEventListener(`change`,e=>{if(e.stopPropagation(),e.target.id===`ramp-point`){hf=Number(e.target.value),vf();return}let t=_f(),n=t[hf];e.target.id===`ramp-distance`&&(n[0]=e.target.valueAsNumber),e.target.id===`ramp-weight`&&(n[1]=e.target.valueAsNumber),gf(t)}),G(`ramp-add`).addEventListener(`click`,()=>{let e=_f(),t=Math.min(hf,e.length-2),n=e[t].map((n,r)=>(n+e[t+1][r])/2);n[0]<=e[t][0]||n[0]>=e[t+1][0]||(hf=t+1,e.splice(hf,0,n),gf(e))}),G(`ramp-remove`).addEventListener(`click`,()=>{let e=_f();e.splice(hf,1),hf--,gf(e)}),G(`settings-form`).addEventListener(`submit`,e=>{e.preventDefault(),zf()}),G(`settings-form`).addEventListener(`input`,()=>{Xd(),yf(),qf(),ap()}),G(`settings-form`).addEventListener(`change`,()=>{Hd(),of(),yf(),qf(),ap()});var ep=0,tp,np=pn(e=>rp(`Formula view: ${e.message}`));function rp(e){e?Nd(e):G(`notice`).textContent.startsWith(`Formula view`)&&(G(`notice`).hidden=!0)}var ip=null;globalThis.simplicitDiagnostics.checkFormulaView=e=>{ip=e,ap()};function ap(){if(!K||G(`formula-view`).getAttribute(`aria-pressed`)!==`true`||!q||!_d)return;let e=++ep;clearTimeout(tp);let t;try{t={...Ud(),...ip?.settings}}catch(e){rp(`Formula view: ${e.message}`);return}let n=q,i=_d.bounds,a=ip?.sampled?{mode:`sampled`,reason:`it is being checked against the build field`}:jo(t);if(a.mode===`formula`){if(Oo(n,i)){K.showFormula(t,{box:!0}),rp();return}let r=Ao(t),a=np.gridFor(n,r);if(a){K.showFormula(t,{grid:a}),rp();return}K.hideFormula(),rp(`Formula view: turning the part into an implicit shape…`),np.queue({type:`preview-part-distance`,part:n,reach:r},()=>{e===ep&&ap()})}else rp(`Formula view: sampled, because ${a.reason}, so it follows a moment after a change.`),tp=setTimeout(()=>{let i;try{i=a.graph?r(t):t}catch(e){rp(`Formula view: ${e.message}`);return}np.queue({type:`preview-field`,part:n,settings:i,graph:a.graph},t=>{e===ep&&q===n&&K.showSampledField({values:t.values,plan:t.plan})})},250)}G(`mesher`).addEventListener(`change`,$d);var op=G(`quality`).value===`custom`?`balanced`:G(`quality`).value;G(`quality`).addEventListener(`change`,()=>{let e=G(`quality`).value;if(e!==`custom`)op=e;else if(_d)try{let{sampleSpacing:e,...n}=Ud(),{step:r}=n.stochastic?{step:v(m(n.stochastic),{quality:op})}:_(()=>{},()=>t(_d.bounds,{...n,quality:op}));G(`sample-spacing`).value=Number(r.toPrecision(3))}catch{}$d(),xf()}),G(`fields-enabled`).addEventListener(`change`,()=>{G(`fields-enabled`).checked&&(G(`grading`).checked=!1,G(`radial-enabled`).checked&&G(`radial-target`).value===`lattice`&&(G(`radial-enabled`).checked=!1),Pd.ensureLayer()),$d()}),G(`grading`).addEventListener(`change`,()=>{G(`gradient-controls`).hidden=!G(`grading`).checked,$d()}),G(`shell-enabled`).addEventListener(`change`,()=>{G(`shell-field`).hidden=!G(`shell-enabled`).checked,$d()}),G(`shell-coverage`).addEventListener(`change`,$d);function sp(){G(`csv-thickness-clear`).hidden=!kd,G(`csv-thickness-status`).textContent=kd?kd.values.length+` thickness samples loaded`+(kd.outside===`blend`?` · ${Q(kd.blendWidth)} mm blend`:``):``}G(`csv-thickness-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(!t||Y)return;let n=G(`csv-thickness-units`).value,r=G(`csv-thickness-frame`).value,i=G(`csv-thickness-outside`).value,a=G(`csv-blend-width`).valueAsNumber;$(!0,`Reading thickness CSV`);try{if(t.size>1e6&&Id(`This CSV is over 1 MB. Importing it may take longer.`),r===`source`&&!q)throw Error(`Load the source part before importing source-coordinate data.`);let e=await t.text();kd=_(Id,()=>s(e,n,r,i,xd,a)),of(),yf(),sp()}catch(e){G(`csv-thickness-status`).textContent=e.message}finally{e.target.value=``,$(!1),xf()}}),G(`csv-thickness-outside`).addEventListener(`change`,$d),G(`transition-axis`).addEventListener(`change`,$d),G(`csv-thickness-clear`).addEventListener(`click`,()=>{kd=void 0,sp(),of(),yf()});function cp(e){Ad=e,G(`pattern`).value=`custom`,G(`pattern`).dispatchEvent(new Event(`change`,{bubbles:!0})),G(`custom-cell-status`).textContent=e.nodes.length+` nodes · `+e.beams.length+` beams`,$d()}var lp,up;function dp(){let e=G(`custom-cell-drawing`),t=e.getContext(`2d`),n=G(`custom-cell-editor-status`),r=lp?.draft,i=!1;try{let e=G(`custom-cell-data`).value;e.length>64e3&&Id(`These cell definitions are over 64 kB. Large cells may take longer to build.`),r=_(Id,()=>j(e)),i=!0}catch(e){n.textContent=e.message}if(lp&&(lp.valid=i),G(`custom-cell-apply`).disabled=!i||!!lp,up=void 0,e.hidden=!r,!r||(i&&(n.textContent=r.nodes.length+` nodes · `+r.beams.length+` beams`),!t))return;let[a,o]=[...G(`custom-cell-plane`).value].map(e=>`XYZ`.indexOf(e)),s=G(`custom-cell-tiled`).checked,c=s?3:1,l=[0,1,2].map(e=>e===a||e===o?c:1),u=s?le(r,l,[1,1,1]):r,d=e.height-48,f=d/c,p=(e.width-d)/2,m=e.height-24,h=u.nodes.map(e=>[p+e[a]*f,m-e[o]*f]);s||(up={cell:r,points:h,axes:[a,o],left:p,bottom:m,side:f}),t.clearRect(0,0,e.width,e.height),t.strokeStyle=`#617e4e`,t.lineWidth=1;for(let e=0;e<c;e++)for(let n=0;n<c;n++)t.strokeRect(p+n*f,24+e*f,f,f);t.strokeStyle=`#c4ef92`,t.lineWidth=2,t.beginPath();for(let[e,n]of u.beams)t.moveTo(...h[e]),t.lineTo(...h[n]);if(t.stroke(),s)return;t.fillStyle=`#eef5e6`,t.font=`11px sans-serif`;let g=new Map;h.forEach(([e,t],n)=>{let r=e+`,`+t;g.has(r)||g.set(r,{x:e,y:t,labels:[]}),g.get(r).labels.push(n)});for(let{x:e,y:n,labels:r}of g.values())t.beginPath(),t.arc(e,n,3,0,2*Math.PI),t.fill(),t.fillText(r.join(`,`),e+5,n-5)}G(`custom-cell-edit`).addEventListener(`click`,()=>{let e=Ad??M(Ud())??pe.cubic;G(`custom-cell-data`).value=ee(e),dp(),G(`custom-cell-dialog`).showModal()});var fp=G(`custom-cell-drawing`);function pp(e){let t=fp.getBoundingClientRect();return[(e.clientX-t.left)*fp.width/t.width,(e.clientY-t.top)*fp.height/t.height]}fp.addEventListener(`pointerdown`,e=>{if(lp||!up||e.button!==0)return;let[t,n]=pp(e),r=up.points.findIndex(([e,r],i)=>Math.hypot(e-t,r-n)<=9&&up.axes.some(e=>{let t=up.cell.nodes[i][e];return t>0&&t<1}));r<0||(lp={...up,index:r,pointer:e.pointerId,original:G(`custom-cell-data`).value},fp.setPointerCapture(e.pointerId))}),fp.addEventListener(`pointermove`,e=>{if(lp?.pointer!==e.pointerId)return;let{cell:t,index:n,axes:r,left:i,bottom:a,side:o}=lp,[s,c]=pp(e);lp.draft=k(t,n,r,[(s-i)/o,(a-c)/o]),G(`custom-cell-data`).value=ee(lp.draft),dp()});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])fp.addEventListener(e,t=>{lp?.pointer===t.pointerId&&(e===`pointerup`&&lp.valid||(G(`custom-cell-data`).value=lp.original),lp=void 0,dp())});G(`custom-cell-data`).addEventListener(`input`,dp),G(`custom-cell-plane`).addEventListener(`change`,dp),G(`custom-cell-tiled`).addEventListener(`change`,()=>{fp.classList.toggle(`tiled`,G(`custom-cell-tiled`).checked),dp()}),G(`custom-cell-apply`).addEventListener(`click`,()=>{cp(j(G(`custom-cell-data`).value)),G(`custom-cell-dialog`).close()}),G(`custom-cell-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(t&&!Y){$(!0,`Reading custom cell`);try{t.size>64e3&&Id(`This custom cell file is over 64 kB. Large cells may take longer to build.`);let e=await t.text(),{nodes:n,beams:r}=/\.csv$/i.test(t.name)?_(Id,()=>j(e)):JSON.parse(e),i={nodes:n,beams:r};_(Id,()=>se(i)),cp(i)}catch(e){G(`custom-cell-status`).textContent=e.message}finally{e.target.value=``,$(!1),xf()}}}),G(`custom-cell-export`).addEventListener(`click`,()=>{Ad&&Qf(JSON.stringify(Ad,null,2),`strut-cell.json`,`application/json`)}),G(`custom-cell-export-csv`).addEventListener(`click`,()=>{Ad&&Qf(ee(Ad),`strut-cell.csv`,`text/csv`)});function mp(){let e=G(`face-cell-status`);if(e.textContent=``,e.classList.remove(`warning`),!jd)return;let t=me(jd);e.textContent=jd.faces.length+` triangular faces loaded`,t.length&&(e.textContent+=` · Unmatched seam edges (min / max) · `+t.map(({axis:e,minimum:t,maximum:n})=>e+` `+t+` / `+n).join(`, `),e.classList.add(`warning`))}G(`face-cell-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(t&&!Y){$(!0,`Reading custom face cell`);try{t.size>64e3&&Id(`This face cell file is over 64 kB. Large cells may take longer to build.`);let{nodes:e,faces:n}=JSON.parse(await t.text()),r={nodes:e,faces:n};_(Id,()=>ce(r)),jd=r,G(`pattern`).value=`custom-face`,G(`pattern`).dispatchEvent(new Event(`change`,{bubbles:!0})),mp()}catch(e){G(`face-cell-status`).textContent=e.message}finally{e.target.value=``,$(!1),xf()}}}),G(`solid-cell-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(!t||Y)return;$(!0,`Reading custom solid cell`);let n=G(`solid-cell-status`);try{t.size>1e6&&Id(`This cell STL is over 1 MB. Large cells may take longer to build.`);let e=new Ya().parse(await t.arrayBuffer()),r=e.attributes.position.array;if(e.dispose(),r.length>36e3&&Id(`This solid cell has more than 4,000 triangles and may take longer to evaluate.`),!r.every(e=>e>=0&&e<=1))throw Error(`Use triangles entirely within the 0–1 XYZ domain.`);let i=oe(r);if(i.openEdges||i.nonManifoldEdges||i.degenerate)throw Error(`Use a closed STL cell.`);Md=Array.from(r),G(`grading`).checked=!1,G(`radial-enabled`).checked=!1,G(`pattern`).value=`custom-solid`,G(`pattern`).dispatchEvent(new Event(`change`,{bubbles:!0})),n.textContent=i.triangles+` triangles loaded`}catch(e){n.textContent=e.message}finally{e.target.value=``,$(!1),xf()}}),G(`offset-axis`).addEventListener(`change`,$d),G(`surface-omit-flat`).addEventListener(`change`,$d),G(`surface-collapse-length`).addEventListener(`input`,$d),G(`surface-refinement`).addEventListener(`change`,$d),G(`pattern`).addEventListener(`input`,e=>e.stopPropagation()),G(`pattern`).addEventListener(`change`,()=>{G(`settings-view`).value=`geometry`,$d()}),G(`settings-view`).addEventListener(`input`,e=>e.stopPropagation()),G(`settings-view`).addEventListener(`change`,e=>{e.stopPropagation(),$d(),xf()}),G(`voronoi-override-diameter`).addEventListener(`input`,$d);function hp(e){if(gd.value=e.pattern,G(`settings-view`).value=`geometry`,ge(e.pattern)){Up(e.stochastic),$d();return}G(`surface-collapse-length`).value=e.surfaceCollapseLength??``,G(`surface-collapse-crease`).value=e.surfaceCollapseCreaseAngle??45,G(`surface-improve-triangles`).checked=!!e.surfaceImproveTriangles,G(`surface-coarsen`).checked=!!e.surfaceCoarsen,G(`surface-merge-runs`).checked=!!e.surfaceMergeRuns,G(`surface-omit-flat`).checked=!!e.surfaceOmitFlat,G(`surface-seam-angle`).value=e.surfaceSeamAngle??0;let t=e.surfaceRefinement??0;G(`surface-refinement`).value=e.surfaceTargetEdge===void 0?e.surfaceMaxEdge===void 0?t>2?`passes`:String(t):`length`:`target`,G(`surface-split-count`).value=t>2?t:3,G(`surface-edge-length`).value=e.surfaceTargetEdge??e.surfaceMaxEdge??4,G(`spherical`).checked=!!e.spherical,G(`sphere-bands`).value=e.spherical?.bands??4,G(`sphere-cutoff`).value=e.spherical?.polarCutoff??35;let n=e.cylindrical??e.spherical;G(`cylindrical`).checked=!!e.cylindrical;for(let[e,t]of[`x`,`y`,`z`].entries())G(`cylinder-`+t).value=n?.center[e]??0;G(`cylinder-sectors`).value=n?.sectors??8,G(`cylinder-bore`).value=n?.bore??4,G(`cylinder-axial`).value=e.cylindrical?.axial??8,G(`cylinder-straight`).checked=!!e.cylindrical?.straight,Ad=e.customCell,jd=e.faceCell,Md=e.solidCell,mp(),kd=e.csvThickness,sp(),Pd.restore(e.thicknessFields),G(`radial-enabled`).checked=!!e.radialThickness,G(`radial-target`).value=e.radialThickness?.target??`lattice`,Sp(e.radialThickness?.faces!==void 0||e.shellCoverage===`faces`&&e.shellFaces!==void 0?[...e.radialThickness?.faces??[],...e.shellCoverage===`faces`?e.shellFaces??[]:[]]:void 0),G(`radial-reference`).value=e.radialThickness?.surface?`surface`:e.radialThickness?.faces?`faces`:e.radialThickness?.smooth?`smooth`:e.radialThickness?.path?`path`:e.radialThickness?.end?`segment`:`point`,G(`radial-path`).value=(e.radialThickness?.path??[[0,0,0],[0,0,5],[5,0,5]]).map(e=>e.join(`, `)).join(`
`),[`x`,`y`,`z`].forEach((t,n)=>{G(`radial-end-${t}`).value=e.radialThickness?.end?.[n]??[0,0,10][n]}),[`x`,`y`,`z`].forEach((t,n)=>{G(`radial-${t}`).value=e.radialThickness?.center?.[n]??0}),G(`radial-radius`).value=e.radialThickness?.radius??10,G(`radial-outer`).value=e.radialThickness?.outer??1.8,G(`radial-minimum`).value=e.radialThickness?.minimum??``,G(`radial-maximum`).value=e.radialThickness?.maximum??``,G(`radial-ramp`).value=e.radialThickness?.ramp?.map(e=>e.join(`, `)).join(`
`)??``,G(`feature-edges-enabled`).checked=!!e.featureEdges,G(`feature-edge-angle`).value=e.featureEdges?.angle??30,G(`feature-edge-diameter`).value=e.featureEdges?.diameter??1.2,G(`joint-fillet`).value=e.strutJoints?.fillet??0,G(`beam-section`).value=e.beamSection?.shape??`round`,G(`beam-aspect`).value=e.beamSection?.aspect??1.5,G(`joint-scale`).value=e.strutJoints?.nodeScale??1,G(`shell-blend`).value=e.shellBlend??``,G(`attachment-enabled`).checked=!!e.attachment,G(`attachment-band`).value=e.attachment?.band??2,G(`attachment-extra`).value=e.attachment?.extraThickness??.6,G(`regions`).replaceChildren();for(let t of e.regions??[])ef(t);for(let[t,n]of Object.entries({pattern:e.pattern,cell:e.cell,thickness:e.thickness,"cell-end":e.cellEnd,"thickness-end":e.thicknessEnd,axis:e.gradient===`none`?`z`:e.gradient,shell:e.shell||1.2,"shell-coverage":e.shellCoverage??`all`,"cavity-shell":e.cavityShell??.8,quality:e.sampleSpacing===void 0?e.quality:`custom`,...e.sampleSpacing===void 0?{}:{"sample-spacing":e.sampleSpacing},mesher:e.mesher??`standard`,"mesh-tolerance":e.meshTolerance??.2,"mesh-min-feature":e.mesher===`webgpu-tolerance`?e.meshMinFeature??0:.1,"rotation-z":e.rotationZ??0,"cell-anchor":e.anchor??`min`,"cell-policy":e.cellPolicy??`clip`,"anchor-x":e.anchorPoint?.[0]??0,"anchor-y":e.anchorPoint?.[1]??0,"anchor-z":e.anchorPoint?.[2]??0,"cell-y":e.cellDimensions?.[1]??e.cell,"cell-z":e.cellDimensions?.[2]??e.cell,"phase-x":e.phase?.[0]??0,"phase-y":e.phase?.[1]??0,"phase-z":e.phase?.[2]??0}))G(t).value=n;G(`grading`).checked=e.gradient!==`none`,G(`independent-spacing`).checked=!!e.cellDimensions,G(`gradient-controls`).hidden=!G(`grading`).checked,G(`void-probe-diameter`).value=e.voidProbeDiameter??``,G(`beam-edits`).replaceChildren(...(e.beamEdits??[]).map(cf)),lf(),G(`sharp-edges`).checked=e.sharpEdges!==!1,G(`surface-ties`).checked=!!e.surfaceTies,G(`remove-loose-pieces`).checked=!!e.removeLoosePieces,G(`shell-enabled`).checked=e.shell>0,G(`shell-field`).hidden=!G(`shell-enabled`).checked,G(`pattern-description`).textContent=pd[e.pattern],G(`tpms-form`).value=e.tpmsForm??`sheet`,G(`tpms-offset`).value=e.tpmsOffset??0,G(`transition-pattern`).value=e.patternTransition?.pattern??`none`;let r=e.patternTransition?.region;G(`transition-axis`).value=r?.shape??e.patternTransition?.axis??`z`;let i=r?.center??[0,0,0],a=r?r.shape===`box`?r.size:r.shape===`sphere`?[r.size[0],12,12]:[r.size[0],12,r.size[1]]:[12,12,12];[`transition-cx`,`transition-cy`,`transition-cz`].forEach((e,t)=>{G(e).value=i[t]}),[`transition-sx`,`transition-sy`,`transition-sz`].forEach((e,t)=>{G(e).value=a[t]}),G(`transition-band`).value=r?.band??4,G(`transition-from`).value=Math.round((e.patternTransition?.from??.4)*100),G(`transition-to`).value=Math.round((e.patternTransition?.to??.6)*100),G(`offset-axis`).value=e.tpmsOffsetGrade?.axis??`none`,G(`offset-end`).value=e.tpmsOffsetGrade?.end??0,$d()}for(let e of[`cylindrical`,`spherical`])G(e).addEventListener(`change`,()=>{G(e).checked&&(G(e===`spherical`?`cylindrical`:`spherical`).checked=!1),$d()});G(`independent-spacing`).addEventListener(`change`,$d),G(`regular-honeycomb`).addEventListener(`click`,()=>{let e=G(`cell`);e.reportValidity()&&(G(`cell-y`).value=e.valueAsNumber/Math.sqrt(3),G(`independent-spacing`).checked||(G(`cell-z`).value=e.value),G(`independent-spacing`).checked=!0,G(`independent-spacing`).dispatchEvent(new Event(`change`,{bubbles:!0})))}),G(`attachment-enabled`).addEventListener(`change`,$d),G(`feature-edges-enabled`).addEventListener(`change`,$d),G(`feature-edge-angle`).addEventListener(`input`,Kd),G(`radial-enabled`).addEventListener(`change`,$d),G(`radial-reference`).addEventListener(`change`,$d),G(`cell-anchor`).addEventListener(`change`,$d),G(`pick-anchor`).addEventListener(`click`,()=>{let e=G(`pick-anchor`);e.getAttribute(`aria-pressed`)===`true`?(nf(),Ld()):(nf(),e.setAttribute(`aria-pressed`,`true`),e.textContent=`Cancel anchor pick`,Nd(`Click a point on the source surface to set the anchor.`),K.setAnchorPick(e=>{nf(),G(`cell-anchor`).value=`custom`,[`x`,`y`,`z`].forEach((t,n)=>{G(`anchor-${t}`).value=Number(e[n].toFixed(6))}),$d(),of(),yf(),Ld()}))});function gp(){Td&&zp();let e=Z.faces[Z.selectedFace];G(`planar-face-layout`).hidden=!e,G(`face-grid-title`).textContent=e?.cad?`Analytic STEP face grid`:`Planar STEP face grid`,G(`face-grid-trim`).textContent=e?vp(e):``,_p(),G(`face-grid-status`).textContent=``,bp(),K&&e&&document.querySelector(`[data-view="source"]`).click(),G(`cad-face-status`).textContent=e?`Body ${e.body+1} · Face ${e.face+1} · ${(e.last-e.first+1).toLocaleString()} triangles`:``}function _p(){let e=Z.faces[Z.selectedFace]?.cad,t=Ho(e?.surface,e?.min,e?.max),n=t===0;G(`face-grid-depth`).disabled=G(`face-grid-layers`).disabled=Y||n,G(`face-grid-depth-note`).textContent=n?`Surface grid only. The cone normal is undefined at the apex.`:`Inward layers require a closed solid. Centerlines are clipped to its exterior and cavities.`+(Number.isFinite(t)?` Use a depth below ${t.toPrecision(6)} mm to avoid reaching the axis.`:``)}function vp(e){return e.cad?.trimCircles?`Trims at CAD circular arcs and straight edges.`:e.cad?.trimLines?`Trims at straight CAD edges.`:e.cad?`Trims at the triangulated UV boundary.`:`Uses the triangulated face to set grid axes and trim boundaries.`}async function yp(e,t=!1){let n=Z.faces[Z.selectedFace];if(Y||!n||e&&!K)return;let r=[`face-grid-u`,`face-grid-v`].map(e=>G(e).valueAsNumber),i=G(`face-grid-depth`).disabled?{depth:0,layers:1}:{depth:G(`face-grid-depth`).valueAsNumber,layers:G(`face-grid-layers`).valueAsNumber},a=G(`face-grid-status`),o=Ho(n.cad?.surface,n.cad?.min,n.cad?.max);if(i.depth>0&&i.depth>=o){a.textContent=`Use a depth below ${o.toPrecision(6)} mm to avoid reaching the axis.`;return}let s=t?G(`face-grid-diameter`).valueAsNumber:void 0;if(t&&!(Number.isFinite(s)&&s>0)){a.textContent=`Enter a positive beam diameter.`;return}if(i.depth>0&&!mf()){a.textContent=`Inward layers require a closed source solid.`;return}let c=++X;$(!0,`Building STEP face grid`);try{let o=q.slice(n.first*9,(n.last+1)*9),l=n.cad&&{...n.cad,surface:{...n.cad.surface,origin:n.cad.surface.origin.map((e,t)=>e-xd[t])}},u=await Tf({type:`planar-face-grid`,positions:o,counts:r,layers:i,diameter:s,cad:l,source:i.depth>0?q:void 0},Rf,[o.buffer]);if(c!==X)return;let d=`${Z.name.replace(/\.[^.]+$/,``)}-body-${n.body+1}-face-${n.face+1}-grid`;if(t){let e=u.center.map((e,t)=>e+xd[t]),t=await Af(`stl`,u.positions,u.indices,e,{transfer:!0});if(c!==X)return;Qf(t,`${d}.stl`,`model/stl`),a.textContent=`${(u.indices.length/3).toLocaleString()} face grid triangles exported`;return}let{nodes:f,beams:p}=u;if(!p.length)throw Error(`The grid did not resolve any beams on this face. Increase the division counts.`);let m=`${p.length.toLocaleString()} STEP face grid beams`;e?(Vp(f,p,m),Td=!0):Rp({version:1,units:`mm`,pattern:l?`analytic-step-face`:`planar-step-face`,trimMethod:l?.trimCircles?`cad-circular`:l?.trimLines?`cad-linear`:l?`uv-triangles`:`projected-triangles`,face:{body:n.body,face:n.face,first:n.first,last:n.last},counts:r,...i,source:Z.name,sourceHash:Z.hash,nodes:f.map(e=>e.map((e,t)=>e+xd[t])),beams:p},d),a.textContent=`${m} ${e?`previewed`:`exported`}`}catch(e){c===X&&(a.textContent=e.message)}finally{c===X&&$(!1)}}G(`preview-face-grid`).addEventListener(`click`,()=>yp(!0)),G(`export-face-grid`).addEventListener(`click`,()=>yp(!1)),G(`export-face-grid-stl`).addEventListener(`click`,()=>yp(!1,!0));for(let e of[`face-grid-u`,`face-grid-v`,`face-grid-depth`,`face-grid-layers`])G(e).addEventListener(`input`,()=>{Td&&zp(),G(`face-grid-status`).textContent=``});G(`pick-cad-face`).addEventListener(`click`,()=>{if(Y||!K||!Z.faces.length)return;let e=G(`pick-cad-face`),t=e.getAttribute(`aria-pressed`)===`true`;nf(),Ld(),t||(e.setAttribute(`aria-pressed`,`true`),e.textContent=`Cancel STEP face selection`,Nd(`Click a face on the STEP model.`),K.setAnchorPick((e,t)=>{let n=Z.faces.findIndex(({first:e,last:n})=>t>=e&&t<=n);nf(),Ld(),Z.selectedFace=n<0?void 0:n,gp(),n<0&&(G(`cad-face-status`).textContent=`This triangle has no STEP face assignment.`),pf()}))});function bp(){let e=new Set(Z.chosen);Z.faces[Z.selectedFace]&&e.add(Z.selectedFace);let t=[...e].map(e=>Z.faces[e]),n=t.reduce((e,{first:t,last:n})=>e+n-t+1,0);if(!n){K?.setSelectedFace(void 0);return}let r=new Float32Array(9*n),i=0;for(let{first:e,last:n}of t)r.set(q.subarray(9*e,9*(n+1)),i),i+=9*(n-e+1);K?.setSelectedFace(r)}function xp(){let e=Z.chosen.size;G(`face-set-status`).textContent=e?`${e} face${e===1?``:`s`} chosen. Use them under Fields (distance reference) or Shell (coverage).`:`No faces chosen. Chosen faces can grade thickness by distance (Fields) or carry a solid skin (Shell).`,G(`clear-faces`).hidden=!e,bp()}function Sp(e){e&&(Z.chosen=new Set(e.map(([e,t])=>Z.faces.findIndex(n=>n.first===e&&n.last===t)).filter(e=>e>=0)),xp())}function Cp(){xp(),$d(),of(),pf(),yf(),ap()}G(`choose-faces`).addEventListener(`click`,()=>{if(Y||!K||!Z.faces.length)return;let e=G(`choose-faces`),t=e.getAttribute(`aria-pressed`)===`true`;nf(),Ld(),t||(e.setAttribute(`aria-pressed`,`true`),e.textContent=`Done choosing faces`,document.querySelector(`[data-view="source"]`).click(),Nd(`Click faces on the STEP model to add or remove them. Press Done or Escape to finish.`),K.setAnchorPick((e,t)=>{let n=Z.faces.findIndex(({first:e,last:n})=>t>=e&&t<=n);n<0||(Z.chosen.has(n)?Z.chosen.delete(n):Z.chosen.add(n),Cp())}))}),G(`clear-faces`).addEventListener(`click`,()=>{Z.chosen=new Set,Cp()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(Fd.picking()||[`pick-anchor`,`pick-cad-face`,`choose-faces`].some(e=>G(e).getAttribute(`aria-pressed`)===`true`))&&(nf(),Ld())});for(let e of[`undo`,`redo`])G(`${e}-settings`).addEventListener(`click`,()=>{if(Y)return;let t=rf[e]();t&&(hp(t),$d(),af(),yf(),pf(),wd?.panelsChanged())});document.querySelectorAll(`[data-view]`).forEach(e=>e.addEventListener(`click`,()=>{document.querySelectorAll(`[data-view]`).forEach(t=>{t.classList.toggle(`active`,t===e),t.setAttribute(`aria-pressed`,String(t===e))}),K?.setView(e.dataset.view),ap()})),G(`fit-view`).addEventListener(`click`,()=>K?.fit()),G(`wireframe`).addEventListener(`click`,()=>{let e=G(`wireframe`).classList.toggle(`active`);G(`wireframe`).setAttribute(`aria-pressed`,String(e)),K?.wireframe(e)});function wp(){G(`section-position`).disabled=!G(`section-enabled`).checked,K?.section(G(`section-enabled`).checked,+G(`section-position`).value)}G(`section-enabled`).addEventListener(`change`,wp),G(`section-position`).addEventListener(`input`,wp);function Tp(e){if(!K||!Number.isFinite(e)||Y)return;let{min:t,max:n}=_d.bounds,r=100*(e-t[2])/(n[2]-t[2]);G(`lattice-view`).click(),G(`section-enabled`).checked=!0,G(`section-position`).value=String(r),wp(),G(`section-position`).focus()}async function Ep(){if(Y||!J)return;let e=J,t=X;Ts(`checking for self-intersections`),$(!0,`Checking for self-intersections`),Ld();try{let n;if(e.stats.engine===`native`&&e.stats.nativeJob!==void 0){let{invoke:t}=await Ls(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url);try{n=JSON.parse(await t(`check_self_intersections`,{id:e.stats.nativeJob}))}catch(t){if(e.stats.preview||!String(t).includes(`no longer available`))throw Error(String(t))}}if(n??=await Tf({type:`self-intersections`,positions:e.positions,indices:e.indices},Rf),t!==X||e!==J)return;G(`self-intersections`).textContent=Dp(n),G(`check-self-intersections`).hidden=!0}catch(e){t===X&&Nd(e.message,!0)}finally{t===X&&($(!1),xf())}}function Dp({pairs:e,triangles:t,examples:n}){if(!e)return`None found`;let r=n[0]&&n[0].pointMm.map((e,t)=>Q(e+xd[t])).join(`, `);return`${e.toLocaleString()} touching or crossing triangle pairs (${t.toLocaleString()} triangles)`+(r?` · first near source XYZ (${r}) mm`:``)}G(`check-self-intersections`).addEventListener(`click`,Ep),G(`inspect-widest-pore`).addEventListener(`click`,()=>{Tp(J?.stats.widestConnectedPoreCenter?.[2])}),G(`file-input`).addEventListener(`change`,e=>{let t=e.target.files[0];e.target.value=``,Lf(t)}),G(`dropzone`).addEventListener(`keydown`,e=>{[`Enter`,` `].includes(e.key)&&!Y&&(e.preventDefault(),G(`file-input`).click())});for(let e of[`dragenter`,`dragover`])G(`dropzone`).addEventListener(e,e=>{e.preventDefault(),Y||G(`dropzone`).classList.add(`dragover`)});for(let e of[`dragleave`,`drop`])G(`dropzone`).addEventListener(e,e=>{e.preventDefault(),G(`dropzone`).classList.remove(`dragover`)});G(`dropzone`).addEventListener(`drop`,e=>Lf(e.dataTransfer.files[0])),window.addEventListener(`dragover`,e=>e.preventDefault()),window.addEventListener(`drop`,e=>e.preventDefault()),G(`sample-button`).addEventListener(`click`,()=>Zf());var Op=!1;async function kp(){if(Y||!q)return;Ts(`repairing the source mesh`);let e=X,t=Z.name.replace(/( \(repaired\))?$/,` (repaired)`);$(!0,`Repairing the mesh`),Ld();try{let n=G(`repair-detail`).value,{positions:r,report:i}=Rs()&&G(`engine`).value===`native`?await Ap(q,n):await Tf({type:`repair-mesh`,positions:q,detail:n},Rf);if(e!==X)return;for(let e=0;e<r.length;e++)r[e]+=xd[e%3];if(Op=!0,!await Pf(r,t,Z.kind,!1,1))return;G(`repair-status`).textContent=`Repaired on a ${Q(i.step)} mm grid · ${i.triangles.toLocaleString()} triangles · vertices within ${i.largestVertexDistance.toPrecision(2)} mm of the original`+(i.keptAtOffset?` · ${i.keptAtOffset.toLocaleString()} kept ${Q(i.offset)} mm outside it`:``)+` · gaps under about `+Q(2*i.offset)+` mm and enclosed cavities are filled`,i.thinShell&&Nd(`Most of the repaired surface could not settle onto the original, so the part probably has a hole too wide to seal and came back as a thin shell. Close that hole in CAD.`,!0)}catch(t){e===X&&($(!1),xf(),Nd(t.message,!0))}finally{Op=!1}}async function Ap(e,t){let n=ec(e,t,Rf);vd=n;try{return await n.promise}finally{vd===n&&(vd=null)}}G(`repair-mesh`).addEventListener(`click`,kp);var jp=null,Mp=!1;async function Np(){if(Y||!q)return;let e=Object.fromEntries([[`offset`,`body-offset`],[`fillCorners`,`body-fill`],[`roundEdges`,`body-round`],[`hollow`,`body-hollow`]].map(([e,t])=>[e,G(t).valueAsNumber||0]).filter(([,e])=>e!==0));if(!Object.keys(e).length){G(`body-status`).textContent=`Set at least one size above.`;return}if(!mf()){G(`body-status`).textContent=`Shaping needs a closed part. Use Repair mesh first.`;return}Ts(`shaping the part as a body`);let t=X,n={positions:Z.raw,name:Z.name,kind:Z.kind,scale:Z.scale,faces:Z.faces,selectedFace:Z.selectedFace,chosen:[...Z.chosen],settings:Ud()};$(!0,`Shaping the part`),Ld();try{let{positions:r,report:i}=await Tf({type:`shape-body`,positions:q,operations:e,detail:G(`body-detail`).value},Rf);if(t!==X)return;for(let e=0;e<r.length;e++)r[e]+=xd[e%3];if(Mp=!0,!await Pf(r,n.name.replace(/( \(shaped\))?$/,` (shaped)`),n.kind,!1,1))return;jp??=n,G(`unshape-body`).hidden=!1;let a=[e.offset>0?`grown ${Q(e.offset)} mm`:e.offset<0?`shrunk ${Q(-e.offset)} mm`:``,e.fillCorners?`corners filled at ${Q(e.fillCorners)} mm`:``,e.roundEdges?`edges rounded at ${Q(e.roundEdges)} mm`:``,e.hollow?`hollowed to a ${Q(e.hollow)} mm wall`:``].filter(Boolean);G(`body-status`).textContent=`${a.join(`, `)} · meshed on a ${Q(i.step)} mm grid · ${i.triangles.toLocaleString()} triangles`+(i.topology.volume?` · ${Q(i.topology.volume)} mm³`:``),n.faces.length&&Nd(`The shaped part has no STEP faces, so face picking and fields that use chosen faces are off until you go back to the original.`)}catch(e){t===X&&($(!1),xf(),G(`body-status`).textContent=e.message)}finally{Mp=!1}}function Pp(e){Ff=e,jp=null,G(`unshape-body`).hidden=!0}G(`shape-body`).addEventListener(`click`,Np),G(`step-accuracy`).addEventListener(`change`,async()=>{if(Y||!Ff||Z.kind!==`step`||Z.name!==Ff.name)return;Ts(`importing the STEP file again at a new accuracy`);let e=++X,t=e=>`${e.body}:${e.face}`,n=new Set([...Z.chosen].map(e=>t(Z.faces[e]))),r=Z.faces[Z.selectedFace]&&t(Z.faces[Z.selectedFace]);$(!0,`Importing STEP again`),Ld();try{let{positions:i,faces:a}=await If(Ff.bytes.slice(0));if(e!==X)return;let o=a.findIndex(e=>t(e)===r),s=a.flatMap((e,r)=>n.has(t(e))?[r]:[]);await Pf(i,Ff.name,`step`,!1,1,void 0,a,o<0?void 0:o,s)}catch(t){e===X&&($(!1),xf(),Nd(t.message,!0))}});async function Fp(){if(Y||!jp)return;let e=jp;Ts(`going back to the part before shaping`);let t=Ud(),n={radialThickness:t.radialThickness?.faces!==void 0&&e.settings.radialThickness?.faces?{...t.radialThickness,faces:e.settings.radialThickness.faces}:t.radialThickness,...t.shellCoverage===`faces`&&e.settings.shellFaces?{shellFaces:e.settings.shellFaces}:{}};await Pf(e.positions,e.name,e.kind,!1,e.scale,{...t,...n},e.faces,e.selectedFace,e.chosen)&&(jp=null,G(`unshape-body`).hidden=!0,G(`body-status`).textContent=`Back to the part before shaping.`)}G(`unshape-body`).addEventListener(`click`,Fp),G(`units`).addEventListener(`change`,()=>{Z.raw&&Z.kind===`stl`&&Pf(Z.raw,Z.name,Z.kind,!1,+G(`units`).value)}),G(`cancel`).addEventListener(`click`,Xf);for(let e of[`export-quality`,`refine-gyroid`,`export-deviation-overlay`,`export-simplify`,`export-simplify-curved`])G(e).addEventListener(`change`,()=>K?.setDeviationSegments());G(`export-simplify-curved`).addEventListener(`change`,$d);async function Ip(){if(Ts(`pressing Export`),!J||yd||Y)return;let e=G(`mesh-format`).value===`3mf`;if(ge(Sd.pattern)){let t=J,n=$f(),r=X;$(!0,`Packaging stochastic mesh`);try{let i=t.center.map((e,t)=>e+xd[t]),a=await Af(e?`3mf`:`stl`,t.positions,t.indices,i,{name:n,surfaceComponents:t.stats.topology.surfaceComponents});if(r!==X)return;Qf(a,`${n}.${e?`3mf`:`stl`}`,e?`model/3mf`:`model/stl`),Nd(`Exported ${e?`3MF`:`STL`} · ${t.stats.triangles.toLocaleString()} triangles.`)}catch(e){r===X&&Nd(e.message,!0)}finally{r===X&&($(!1),xf())}return}let n=Sd.mesher===`webgpu-tolerance`,r=!n&&G(`export-deviation-report`).checked,i=!!(!n&&K&&G(`export-deviation-overlay`).checked),a=!n&&G(`export-quality`).value,o=a||Sd.quality,s=!n&&Sd.pattern===`gyroid`&&G(`refine-gyroid`).checked,c=!n&&G(`export-simplify`).checked,l=!n&&G(`export-simplify-curved`).checked,u=G(`export-simplify-deviation`).valueAsNumber;if(l&&!(u>0)){Nd(`Enter a positive curved simplification tolerance, in millimetres.`,!0);return}if(s&&(Sd.pattern!==`gyroid`||Sd.gradient!==`none`||Sd.spherical||Sd.cylindrical||Sd.csvThickness||Sd.thicknessFields||Sd.tpmsForm||Sd.patternTransition||Sd.tpmsOffset||Sd.tpmsOffsetGrade||Sd.radialThickness||Sd.cellDimensions||Sd.thickness/Sd.cell>.15||o===`draft`)){Nd(`Gyroid refinement requires a uniform gyroid, wall thickness up to 15% of cell size, and Balanced or Fine export resolution.`,!0);return}let d=X;K?.setDeviationSegments();try{if(!s&&o===Sd.quality&&!(a&&Sd.sampleSpacing!==void 0)&&!c&&!l&&!i&&!r&&J.stats.engine===`native`&&J.stats.nativeJob!==void 0){let t=ln(J.stats.topology);if(e&&t)throw Error(`3MF requires a closed, consistently wound mesh. Mesh issues: ${t}.`);$(!0,e?`Saving 3MF`:`Saving STL`);let n=await Gs(J.stats.nativeJob,e?`3mf`:`stl`,xd,$f(),J.stats.topology.surfaceComponents);if(d!==X)return;if(n.path===null){Nd(`Save cancelled.`);return}if(n.path){Nd(`Saved ${o} ${e?`3MF`:`STL`} · ${J.stats.triangles.toLocaleString()} triangles to ${n.path}.`+(t?` Mesh issues: ${t}.`:``),!!t);return}}let f=J;if(J.stats.preview){$(!0,`Fetching the full mesh`);let e=await Ws(J.stats.nativeJob);if(d!==X)return;if(e.status!==`built`)throw Error(e.message||`The full mesh is unavailable.`);f={...J,positions:e.positions,indices:e.indices}}let p=f;if(s||o!==Sd.quality||a&&Sd.sampleSpacing!==void 0){let e={...ue(Sd),quality:o,refineGyroid:s};a&&delete e.sampleSpacing,t(_d.bounds,e),$(!0,`Building export mesh`),Ld(),p=await kf(e,Rf)}if(d!==X)return;let m=$f(),{data:h,transfer:g}=un(J,f,p,{name:m,offset:xd,format:e?`3mf`:`stl`,simplifyFlat:c,simplifyCurved:l,curvedDeviation:u,showLocations:i,saveLocations:r});$(!0,`Preparing export`);let{file:_,triangles:v,simplification:y,comparison:b,issues:x,overlay:S,deviationReport:C}=await wf(new Worker(new URL(new URL(`mesh-file.worker-BFgQAY9H.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),h,{transfer:g,onProgress:Rf,read(e){if(e.type===`error`)throw Error(e.message);return e}});if(d!==X)return;let w=b;Qf(_,`${m}.${e?`3mf`:`stl`}`,e?`model/3mf`:`model/stl`),C&&Qf(C,`${m}-deviation.json`,`application/json`),S?.some(e=>e?.length)&&(K.setDeviationSegments(...S),G(`lattice-view`).click(),w+=` Orange lines start on the preview. Blue lines start on the export.`),Nd(`Exported ${n?`WebGPU deviation preview`:o} ${e?`3MF`:`STL`} · ${v.toLocaleString()} triangles.${y}${w}${x?` Mesh issues: ${x}.`:``}`,!!x)}catch(e){d===X&&Nd(e.message,!0)}finally{d===X&&($(!1),xf())}}G(`export`).addEventListener(`click`,Ip),G(`save-settings`).addEventListener(`click`,()=>{if(!J||yd||Y)return;let e={application:`sIMPLicit`,version:1,engineVersion:ls,units:`mm`,source:Z.name,sourceOrigin:xd,sourceHash:Z.hash,settings:ue(Sd),stats:J.stats,material:Bd()};Qf(JSON.stringify(e,null,2),`${$f()}.json`,`application/json`)}),G(`save-preset`).addEventListener(`click`,()=>{if(Y||!G(`settings-form`).reportValidity())return;let e=G(`preset-status`),t=G(`preset-name`).value.trim()||`Lattice preset`,n=JSON.stringify({application:`sIMPLicit`,kind:`lattice-preset`,version:1,engineVersion:ls,units:`mm`,name:t,settings:Ud()},null,2);try{ns(n),new Blob([n]).size>52428800&&Id(`This preset is over 50 MiB. Saving it may use substantial memory.`),Qf(n,`${t.replace(/[^a-z\d_-]+/gi,`-`)}-preset.json`,`application/json`),e.textContent=`Saved ${t}.`}catch(t){e.textContent=t.message}}),G(`load-preset`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(e.target.value=``,!t||Y)return;let n=G(`preset-status`),r=++X;$(!0,`Reading lattice preset`);try{t.size>52428800&&Id(`This preset is over 50 MiB. Loading it may use substantial memory.`);let e=ns(await t.text());if(r!==X)return;$(!1),hp(e.settings),G(`preset-name`).value=e.name,of(),yf(),n.textContent=`Applied ${e.name}. Generate to preview it.`}catch(e){r===X&&(n.textContent=e.message)}finally{r===X&&$(!1)}});var Lp={thickness:`0.8, 1.2, 1.6`,cell:`6, 8, 10`};G(`sweep-parameter`).addEventListener(`change`,()=>{G(`sweep-values`).value=Lp[G(`sweep-parameter`).value]}),G(`run-sweep`).addEventListener(`click`,async()=>{if(Y||!mf()||!G(`settings-form`).reportValidity())return;let e=G(`sweep-status`),n=G(`sweep-values`).value.split(`,`).map(e=>Number(e.trim()));if(n.length<2||new Set(n).size!==n.length||!n.every(e=>Number.isFinite(e)&&e>0)){e.textContent=`Enter at least two distinct positive values in millimeters.`;return}n.length>8&&Id(`This sweep has more than eight variants and may take longer to build and export.`);let r=Ud(),i=G(`sweep-parameter`).value;if(i===`cell`&&(r.gradient!==`none`||r.cellDimensions||r.cylindrical||he(r.pattern))){e.textContent=`Choose a single, uniform cell size to sweep cell size.`;return}if(i===`thickness`&&r.pattern===`custom-solid`){e.textContent=`Custom solid cells have fixed wall geometry. Sweep cell size to scale them.`;return}if(i===`thickness`&&(r.gradient!==`none`||r.csvThickness||r.thicknessFields||r.radialThickness&&r.radialThickness.target!==`shell`&&r.radialThickness.target!==`offset`)){e.textContent=`Use uniform lattice thickness for a thickness sweep.`;return}let a=i===`cell`?`cellEnd`:`thicknessEnd`,o=n.map(e=>({...r,[i]:e,[a]:e}));try{for(let e of o)t(_d.bounds,e)}catch(t){e.textContent=t.message;return}let s=++X;$(!0,`Building parameter sweep`);let c=G(`material-density`).valueAsNumber;e.textContent=`Building variants…`;let l=[];try{for(let[e,t]of o.entries()){let{stats:n}=await kf(t,({fraction:t,stage:n})=>Rf({fraction:(e+t)/o.length,stage:`${e+1}/${o.length} · ${n}`}));if(s!==X)return;l.push({value:t[i],settings:t,stats:n,estimatedGrams:Rd(n.topology.volume,c)})}Ed={application:`sIMPLicit`,version:1,engineVersion:ls,units:`mm`,source:Z.name,sourceOrigin:xd,sourceHash:Z.hash,parameter:i,variants:l,...Number.isFinite(c)&&c>0?{densityGramsPerCm3:c}:{}},G(`sweep-results`).replaceChildren(...l.map(({value:e,settings:t,stats:n,estimatedGrams:r})=>{let a=document.createElement(`li`),o=n.meshRelativeDensity==null?`mesh density unavailable`:`${Q(100*n.meshRelativeDensity)}% mesh density`,s=ln(n.topology);a.textContent=`${i===`cell`?`Cell size`:`Thickness`} ${Q(e)} mm · ${o} · ${n.triangles.toLocaleString()} triangles${s?` · ${s}`:``}`,r!==void 0&&a.append(` · ${zd(r)} estimated`);let c=document.createElement(`button`);return c.type=`button`,c.className=`quiet`,c.textContent=`Apply and preview`,c.setAttribute(`aria-label`,`Apply and preview ${i===`cell`?`cell size`:`thickness`} ${Q(e)} mm`),c.addEventListener(`click`,()=>{!Y&&mf()&&(hp(t),of(),yf(),zf())}),a.append(` `,c),a})),e.textContent=`${l.length} variants completed.`+(Ed.densityGramsPerCm3===void 0?``:` Mass estimates use ${c} g/cm³.`)}catch(t){s===X&&(e.textContent=t.message)}finally{s===X&&($(!1),xf())}}),G(`save-sweep`).addEventListener(`click`,()=>{!Y&&Ed&&Qf(JSON.stringify(Ed,null,2),`${Ed.parameter}-sweep.json`,`application/json`)}),G(`export-sweep`).addEventListener(`click`,async()=>{if(Y||!Ed||!mf())return;let e=Ed,t=G(`sweep-status`),n=++X;$(!0,`Building sweep export`),t.textContent=`Exporting variants…`;try{let r={},i=[],a=0;for(let[t,o]of e.variants.entries()){let s=await kf(o.settings,({fraction:n,stage:r})=>Rf({fraction:.9*(t+n)/e.variants.length,stage:`${t+1}/${e.variants.length} · ${r}`}));if(n!==X)return;a+=84+50*s.indices.length/3,a>268435456&&Id(`The sweep has over 256 MiB of STL data. Packaging it may use substantial memory.`);let c=`variant-${t+1}.stl`;if(r[c]=await Af(`stl`,s.positions,s.indices,e.sourceOrigin,{transfer:!0}),n!==X)return;i.push({...o,file:c,stats:s.stats,estimatedGrams:Rd(s.stats.topology.volume,e.densityGramsPerCm3)})}$(!0,`Packaging sweep archive`);let{archive:o}=await Tf({type:`archive-sweep`,files:r,report:{...e,variants:i}},void 0,Object.values(r).map(e=>e.buffer));if(n!==X)return;Qf(o,`${e.parameter}-sweep-stl.zip`,`application/zip`),t.textContent=`${i.length} STL variants exported.`}catch(e){n===X&&(t.textContent=e.message)}finally{n===X&&($(!1),xf())}});function Rp(e,t){G(`beam-format`).value===`csv`?Qf(ee(e),t+`.csv`,`text/csv`):Qf(JSON.stringify(e),t+`.json`,`application/json`)}function zp(){Od=!1,G(`warp-status`).textContent=``,Td=!1,G(`voronoi-status`).textContent=``;let e=G(`beam-view`);e.getAttribute(`aria-pressed`)===`true`&&G(`lattice-view`).click(),e.hidden=!0,K?.clearBeamGraph(),G(`beam-preview-count`).textContent=``}for(let e of[`warp-pattern`,`warp-cell`,`warp-reach`,`warp-strength`,`warp-tolerance`])for(let t of[`input`,`change`])G(e).addEventListener(t,t=>{t.stopPropagation(),Od&&zp(),G(`warp-status`).textContent=``,e===`warp-pattern`&&$d()});async function Bp(e,t=!1){if(Y||!mf()||e&&!K)return;let n={cellSize:G(`warp-cell`).valueAsNumber,reach:G(`warp-reach`).valueAsNumber,strength:G(`warp-strength`).valueAsNumber,pattern:G(`warp-pattern`).value,tolerance:G(`warp-tolerance`).valueAsNumber};n.pattern===`custom`&&(n.customCell=Ad);let r=G(`warp-status`),i=++X;$(!0,`Fitting volume warp`);let a=({spacing:e,cellEdgeLengths:t})=>{let n=t.map(({min:e,max:t},n)=>{let r=Q(e),i=Q(t);return`${`XYZ`[n]} ${r===i?r:`${r}–${i}`}`});return`nominal ${e.map(Q).join(` × `)} mm · grid edges before clipping ${n.join(`, `)} mm`};try{let o=Z.name.replace(/\.[^.]+$/,``);if(t){let{positions:e,indices:t,center:s,...c}=await kf({...n,diameter:G(`warp-diameter`).valueAsNumber},Rf,`volume-warp-stl`);if(i!==X)return;let l=await Af(`stl`,e,t,s.map((e,t)=>e+xd[t]),{transfer:!0});if(i!==X)return;Qf(l,`${o}-warped.stl`,`model/stl`),r.textContent=`${(t.length/3).toLocaleString()} warped strut triangles exported · ${a(c)}`;return}let{nodes:s,beams:c,...l}=await kf(n,Rf,`volume-warp-graph`);if(i!==X)return;let{minimumScale:u,maximumScale:d,appliedStrength:f}=l,p=`${c.length.toLocaleString()} warped beams · ${a(l)} · scale bounds ${Q(u)}–${Q(d)}× · applied strength ${Q(f)}`;e?(Vp(s,c,p),Od=!0):Rp({version:1,units:`mm`,source:Z.name,sourceHash:Z.hash,...n,...l,pattern:`volume-warp-${n.pattern}`,nodes:s.map(e=>e.map((e,t)=>e+xd[t])),beams:c},`${o}-warped-beams`),r.textContent=`${p} ${e?`previewed`:`exported`}`}catch(e){i===X&&(r.textContent=e.message)}finally{i===X&&$(!1)}}G(`warp-preview`).addEventListener(`click`,()=>Bp(!0)),G(`warp-export`).addEventListener(`click`,()=>Bp(!1)),G(`warp-stl`).addEventListener(`click`,()=>Bp(!1,!0)),G(`beam-filters`).addEventListener(`input`,zp);function Vp(e,t,n){Od&&(G(`warp-status`).textContent=``),Od=!1,Td=!1;let r=new Float32Array(t.length*6);t.forEach(([t,n],i)=>{r.set(e[t],i*6),r.set(e[n],i*6+3)}),K.setBeamGraph(r),G(`beam-view`).hidden=!1,G(`beam-view`).click(),G(`beam-preview-count`).textContent=n}function Hp(e){let t=G(`voronoi-spacing`).valueAsNumber,n=G(`voronoi-diameter`).valueAsNumber,r=G(`voronoi-override-diameter`).value||G(`voronoi-override-length`).value?{diameter:G(`voronoi-override-diameter`).valueAsNumber,maximumLength:G(`voronoi-override-length`).valueAsNumber}:void 0;return{pattern:e,stochastic:{seed:G(`voronoi-seed`).valueAsNumber,minimumSpacing:t,maximumSpacing:G(`voronoi-end`).value?G(`voronoi-end`).valueAsNumber:t,minimumLength:G(`voronoi-min-length`).valueAsNumber,largestComponent:G(`voronoi-largest`).checked,connectBoundary:e===`voronoi`&&G(`voronoi-boundary`).checked,surfaceSeeds:e===`voronoi`&&G(`voronoi-surface-seeds`).checked,diameter:n,...e===`foam`?{foam:{connections:G(`foam-connections`).valueAsNumber,direction:G(`foam-direction`).value,influence:G(`foam-influence`).valueAsNumber}}:{},...e===`branched`?{branches:{direction:G(`branch-direction`).value,influence:G(`branch-influence`).valueAsNumber}}:{},endDiameter:G(`voronoi-end-diameter`).value?G(`voronoi-end-diameter`).valueAsNumber:n,...r?{diameterOverride:r}:{},...Jd().strutJoints?{joints:Jd().strutJoints}:{},quality:G(`quality`).value===`custom`?`balanced`:G(`quality`).value,...G(`quality`).value===`custom`?{sampleSpacing:G(`sample-spacing`).valueAsNumber}:{}}}}function Up(e){G(`voronoi-seed`).value=e.seed,G(`voronoi-spacing`).value=e.minimumSpacing,G(`voronoi-end`).value=e.maximumSpacing===e.minimumSpacing?``:e.maximumSpacing,G(`voronoi-min-length`).value=e.minimumLength,G(`voronoi-largest`).checked=e.largestComponent,G(`voronoi-boundary`).checked=e.connectBoundary,G(`voronoi-surface-seeds`).checked=e.surfaceSeeds??!1,e.foam&&(G(`foam-connections`).value=e.foam.connections,G(`foam-direction`).value=e.foam.direction,G(`foam-influence`).value=e.foam.influence),e.branches&&(G(`branch-direction`).value=e.branches.direction,G(`branch-influence`).value=e.branches.influence),G(`voronoi-diameter`).value=e.diameter,G(`voronoi-end-diameter`).value=e.endDiameter===e.diameter?``:e.endDiameter,G(`voronoi-override-diameter`).value=e.diameterOverride?.diameter??``,G(`voronoi-override-length`).value=e.diameterOverride?.maximumLength??``,G(`quality`).value=e.sampleSpacing===void 0?e.quality??`balanced`:`custom`,e.sampleSpacing!==void 0&&(G(`sample-spacing`).value=e.sampleSpacing),G(`joint-fillet`).value=e.joints?.fillet??0,G(`joint-scale`).value=e.joints?.nodeScale??1}function Wp(){let e=J?.stats;G(`stochastic-overview`).textContent=!yd&&e&&Sd?.pattern===gd.value?`${e.sites.toLocaleString()} sites · ${e.beams.toLocaleString()} beams · ${e.triangles.toLocaleString()} triangles · ${Q(e.seconds)} s`:`Generate to see the solid mesh.`}async function Gp(e){let t=e===`preview`;if(Y||!mf()||t&&!K)return;let n=Ud(),i=n.pattern,a=fd[i],o=G(`voronoi-status`),s;try{s=r(n)}catch(e){o.textContent=e.message;return}let{diameter:c,endDiameter:l,diameterOverride:u,surfaceOnly:d}=s,f=++X;Ld(),$(!0,`Sampling lattice sites`),o.textContent=``;try{if(e===`generate`){let{normals:e,coarseIndices:t,...r}=await kf(s,Rf,`voronoi-stl`,void 0,void 0,{previewNormals:!!K});if(f!==X)return;Vd(r,n),zp(),K&&K.setLattice(r.positions.map((e,t)=>e+r.center[t%3]),r.indices,e,t),G(`lattice-view`).click(),G(`view-title`).textContent=`${a} / strut lattice`,G(`result-badge`).textContent=Cf(n),G(`result-badge`).classList.remove(`stale`),Wp(),o.textContent=`Solid mesh ready to export.`;return}let{nodes:r,beams:p,diameters:m,siteCount:h,totalBeams:g}=await kf(s,Rf,`voronoi-graph`);if(f!==X)return;let _=`${p.length.toLocaleString()} of ${g.toLocaleString()} ${a} beams from ${h.toLocaleString()} sites`,v={},y=``;{let{min:e,max:t}=_d.bounds,n=r.map(([n])=>de(n,e[0],t[0],c,l)),i=O({beams:p},n,m??null);v={diameter:c,endDiameter:l,nodeDiameters:n,nominalMidpointDiameter:i.nominal,effectiveMidpointDiameter:i.effective},m&&(v.beamDiameters=m,v.diameterOverride=u,v.effectiveDiameters=p.map(([e,t],r)=>m[r]??n[e]/2+n[t]/2)),y=` · Nominal midpoint diameter ${Q(i.nominal.minimum)}–${Q(i.nominal.maximum)} mm (median ${Q(i.nominal.median)} mm)`,m&&(i.effective.minimum!==i.nominal.minimum||i.effective.maximum!==i.nominal.maximum)&&(y+=` · Effective midpoint diameter ${Q(i.effective.minimum)}–${Q(i.effective.maximum)} mm (median ${Q(i.effective.median)} mm)`);let a=m?.filter(e=>e!==null).length??0;a&&(y+=` · ${a.toLocaleString()} beams overridden at Ø ${Q(u.diameter)} mm up to ${Q(u.maximumLength)} mm`)}t?Vp(r,p,_+y):Rp({version:1,engineVersion:ls,units:`mm`,source:Z.name,sourceOrigin:xd,sourceHash:Z.hash,pattern:d?i:`${i}-volume`,...s,...v,siteCount:h,nodes:r.map(e=>e.map((e,t)=>e+xd[t])),beams:p},`${Z.name.replace(/\.[^.]+$/,``)}-${i}-beams`),o.textContent=`${_} ${t?`previewed`:`exported`}${y}`}catch(t){f===X&&(o.textContent=t.message,e===`generate`&&Nd(t.message,!0))}finally{f===X&&($(!1),xf())}}G(`voronoi-preview`).addEventListener(`click`,()=>Gp(`preview`)),G(`voronoi-export`).addEventListener(`click`,()=>Gp(`centerlines`));async function Kp(e){if(Y||!mf()||!G(`settings-form`).reportValidity())return;let t=Ud();if(!M(t)&&!he(t.pattern)){Nd(`Choose a strut pattern to use beam centerlines.`,!0);return}let n=++X;$(!0,`Clipping beam centerlines`),Ld();try{let r={minimumLength:G(`beam-min-length`).valueAsNumber,axis:G(`beam-axis`).value,maximumAngle:G(`beam-max-angle`).valueAsNumber,connectivity:G(`beam-connectivity`).value,...G(`beam-max-length`).value?{maximumLength:G(`beam-max-length`).valueAsNumber}:{}},i=G(`beam-extend`).value?G(`beam-extend`).valueAsNumber:void 0;if(i!==void 0&&!(Number.isFinite(i)&&i>0)){Nd(`Enter a positive anchor depth, or leave it empty.`,!0);return}let a=i===void 0?void 0:{depth:i},{nodes:o,beams:s,totalBeams:c}=await kf({...t,beamFilter:r,beamExtension:a},Rf,`beam-graph`);if(n!==X)return;let l=``,u={};if(t.gradient!==`none`&&!t.spherical&&!t.cylindrical){let e=h(t,_d.bounds),n=ae(s,o,(...t)=>e(...t).cell);n&&(u={cell:t.cell,cellEnd:t.cellEnd,gradient:t.gradient,nominalLocalCellSize:n},l=` · Nominal local cell size ${Q(n.minimum)}–${Q(n.maximum)} mm (median ${Q(n.median)} mm)`)}if(e){Vp(o,s,`${s.length.toLocaleString()} of ${c.toLocaleString()} clipped beams selected${l}`);return}if(!s.length)throw Error(c?`No beams match the filters.`:`No beam centerlines intersect the source.`);Rp({version:1,units:`mm`,pattern:t.pattern,diameter:t.thickness,...t.beamSection?{beamSection:t.beamSection}:{},beamFilter:r,...t.beamEdits?{beamEdits:t.beamEdits}:{},...a?{beamExtension:a}:{},...N(t,_d.bounds,xd),...u,nodes:o.map(e=>e.map((e,t)=>e+xd[t])),beams:s},`${Z.name.replace(/\.[^.]+$/,``)}-beams`),Nd(`Exported ${s.length.toLocaleString()} of ${c.toLocaleString()} clipped beam centerlines.`)}catch(e){n===X&&Nd(e.message,!0)}finally{n===X&&($(!1),xf())}}for(let e of[`quad-file`,`quad-cell`,`quad-depth`,`quad-layers`,`quad-diameter`])for(let t of[`input`,`change`])G(e).addEventListener(t,e=>{e.stopPropagation(),G(`quad-status`).textContent=``,G(`quad-export`).disabled=Y||!G(`quad-file`).files.length,G(`quad-preview`).disabled=G(`quad-export`).disabled||!K,G(`quad-export-stl`).disabled=G(`quad-export`).disabled});async function qp(e,t=!1){let n=G(`quad-file`).files[0];if(!n||Y)return;let r=++X,i=G(`quad-cell`).value,a=G(`quad-depth`).valueAsNumber,o=G(`quad-layers`).valueAsNumber,s=G(`quad-diameter`).valueAsNumber;$(!0,t?`Building quad skin STL`:`Building quad skin centerlines`);try{n.size>4e6&&Id(`This quad mesh is over 4 MB. Importing it may take longer.`);let c=await n.text();if(r!==X)return;let{nodes:l,beams:u,metrics:d,surface:f,faceVolumeRatios:p,stl:m,triangles:h}=await Tf({type:`quad-skin`,text:c,cell:i,depth:a,layers:o,preview:e,mesh:t,diameter:s},Rf);if(r!==X)return;if(t){Qf(m,n.name.replace(/\.[^.]+$/,``)+`-skin.stl`,`model/stl`),G(`quad-status`).textContent=h.toLocaleString()+` triangles exported`;return}if(e){let e=new Float32Array(u.length*6);u.forEach(([t,n],r)=>{e.set(l[t],r*6),e.set(l[n],r*6+3)}),G(`cell-dialog-title`).textContent=`Quad skin preview`;let t=`${Q(d.minimumBeamLength)}–${Q(d.maximumBeamLength)} mm`,n=`${Q(100*d.minimumVolumeRatio)}%`;G(`cell-preview-dimensions`).textContent=`${o} ${o===1?`layer`:`layers`} · ${Q(a)} mm depth · Beam lengths ${t} · Minimum sampled volume scale ${n} of surface value`,G(`cell-preview-help`).textContent=`Drag to orbit. Face colors show minimum sampled volume scale compared with the surface, from orange (10%) to blue (100%).`,G(`cell-graph-control`).hidden=!0,G(`cell-dialog`).showModal();try{Qp=Lo(G(`cell-viewport`),{showAxes:!0});let t={min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]};for(let e of l)e.forEach((e,n)=>{t.min[n]=Math.min(t.min[n],e),t.max[n]=Math.max(t.max[n],e)});let n=t.min.map((e,n)=>(e+t.max[n])/2);for(let t of[f,e])for(let e=0;e<t.length;e++)t[e]-=n[e%3];for(let e of[`min`,`max`])t[e]=t[e].map((e,t)=>e-n[t]);Qp.setSource(f,t,p),Qp.setBeamGraph(e),Qp.setView(`graph`)}catch(e){throw G(`cell-dialog`).close(),e}G(`quad-status`).textContent=u.length.toLocaleString()+` beams previewed`;return}Rp({version:1,units:`mm`,pattern:`quad-skin`,cell:i,depth:a,layers:o,nodes:l,beams:u},n.name.replace(/\.[^.]+$/,``)+`-skin-beams`),G(`quad-status`).textContent=u.length.toLocaleString()+` beams exported`}catch(e){r===X&&(G(`quad-status`).textContent=e.message)}finally{r===X&&($(!1),xf())}}G(`quad-preview`).addEventListener(`click`,()=>qp(!0)),G(`quad-export`).addEventListener(`click`,()=>qp(!1)),G(`quad-export-stl`).addEventListener(`click`,()=>qp(!1,!0)),G(`preview-beams`).addEventListener(`click`,()=>Kp(!0)),G(`export-beams`).addEventListener(`click`,()=>Kp(!1)),G(`save-project`).addEventListener(`click`,()=>{if(!Y&&Z.raw&&G(`settings-form`).reportValidity())try{Qf(df(),`${Z.name.replace(/\.[^.]+$/,``)}.simplicit`,`application/octet-stream`)}catch(e){Nd(e.message,!0)}});for(let e of[`x`,`y`,`z`])for(let t of[`input`,`change`])G(`probe-${e}`).addEventListener(t,e=>e.stopPropagation());G(`probe-thickness`).addEventListener(`click`,async()=>{if(Y||!q||!G(`settings-form`).reportValidity())return;let e=[`x`,`y`,`z`].map(e=>G(`probe-${e}`).valueAsNumber);if(!e.every(Number.isFinite)){Nd(`Enter three probe coordinates in millimeters.`,!0);return}let t=Ud(),n=++X;$(!0,`Sampling thickness`),Ld(),G(`probe-result`).textContent=``;try{let r=await kf(t,Rf,`thickness-probe`,e,G(`probe-field`).value);if(n!==X)return;G(`probe-result`).textContent=r.spacing?`At (${e.map(Q).join(`, `)}) mm · local cell ${r.size.map(Q).join(` × `)} mm · ${Q(r.volume)} mm³${r.axis>=0?` · graded along ${[`x`,`y`,`z`][r.axis]}`:``}`:`At (${e.map(Q).join(`, `)}) mm · ${Q(r.thickness)} ${r.offset?`TPMS level`:r.shell?`mm nominal outer shell`:`mm after regional adjustments · ${Q(r.baseThickness)} mm base`}`}catch(e){n===X&&Nd(e.message,!0)}finally{n===X&&($(!1),xf())}});for(let e of[`slice-axis`,`slice-offset`,`probe-field`])for(let t of[`input`,`change`])G(e).addEventListener(t,t=>{t.stopPropagation(),jf(),e===`probe-field`&&(G(`probe-result`).textContent=``)});for(let e of[`input`,`change`])G(`slice-thickness-limit`).addEventListener(e,e=>{e.stopPropagation(),jf()});G(`preview-thickness`).addEventListener(`click`,async()=>{if(Y||!q||!G(`settings-form`).reportValidity())return;let e=G(`slice-axis`),t={axis:Number(e.value),offset:G(`slice-offset`).valueAsNumber};if(!Number.isFinite(t.offset)){G(`slice-result`).textContent=`Enter a slice offset in millimeters.`;return}let n=Ud(),r=G(`probe-field`).value,i=G(`slice-thickness-limit`),a=r!==`offset`&&r!==`spacing`&&i.value?Math.fround(i.valueAsNumber):void 0;if(a!==void 0&&!Number.isFinite(a)){G(`slice-result`).textContent=`Enter a finite minimum thickness.`;return}let o=++X;$(!0,`Sampling thickness slice`),Ld(),jf();try{let{width:s,height:c,values:l,shell:u,offset:d,spacing:f}=await kf(n,Rf,`thickness-slice`,t,r);if(o!==X)return;let p=l.filter(Number.isFinite).sort();if(!p.length){G(`slice-result`).textContent=`No source material was sampled in this plane.`;return}let m=p[0],h=p.at(-1),g=e=>{let t=e*(p.length-1),n=Math.floor(t),r=Math.ceil(t);return p[n]+(p[r]-p[n])*(t-n)},_=G(`thickness-slice`);_.width=s,_.height=c;let v=_.getContext(`2d`),y=v.createImageData(s,c),b=0;l.forEach((e,t)=>{if(!Number.isFinite(e))return;let n=h>m?(e-m)/(h-m):.5;a!==void 0&&e<a?(b++,y.data.set([255,125,74,255],t*4)):y.data.set([55+145*n,89+147*n,150+2*n,255],t*4)}),v.putImageData(y,0,0),_.hidden=!1;let x=e.selectedOptions[0].textContent;G(`slice-result`).textContent=f?`${x} at ${Q(t.offset)} mm · local cell volume ${Q(m)}–${Q(h)} mm³ · 10th percentile ${Q(g(.1))} mm³, median ${Q(g(.5))} mm³, 90th percentile ${Q(g(.9))} mm³`+(h>m?` · Blue = smaller cells, green = larger cells`:``):`${x} at ${Q(t.offset)} mm · ${Q(m)}–${Q(h)} ${d?`TPMS level`:`mm nominal ${u?`outer shell`:`lattice`} thickness`}`+(d?``:` · 10th percentile ${Q(g(.1))} mm, median ${Q(g(.5))} mm, 90th percentile ${Q(g(.9))} mm`)+(h>m?` · Blue = lower, green = higher`:``)+(a===void 0?``:` · ${b.toLocaleString()} of ${p.length.toLocaleString()} samples below ${i.value} mm (orange)`)}catch(e){o===X&&(G(`slice-result`).textContent=e.message)}finally{o===X&&($(!1),xf())}});var Jp=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function Yp(e){let t=Math.max(0,Math.min(1,e))*(Jp.length-1),n=Math.min(Jp.length-2,Math.floor(t)),r=t-n;return Jp[n].map((e,t)=>e+(Jp[n+1][t]-e)*r)}function Xp(){G(`field-preview`).hidden=G(`field-preview-legend`).hidden=!0,G(`field-preview-caption`).textContent=``}G(`field-preview-axis`).addEventListener(`change`,e=>{e.stopPropagation(),Xp()}),G(`preview-field`).addEventListener(`click`,async()=>{if(Y||!q||!G(`settings-form`).reportValidity())return;let e=Ud();if(!e.thicknessFields)return;let t=Number(G(`field-preview-axis`).value),n=++X;$(!0,`Sampling thickness fields`),Ld(),Xp();try{let{width:r,height:i,values:a}=await kf(e,Rf,`thickness-slice`,{axis:t,offset:(_d.bounds.max[t]-_d.bounds.min[t])*1e-4},`lattice`);if(n!==X)return;let o=1/0,s=-1/0;for(let e of a)Number.isFinite(e)&&(o=Math.min(o,e),s=Math.max(s,e));if(!Number.isFinite(o)){G(`field-preview-caption`).textContent=`No part material in this slice.`;return}let c=G(`field-preview`);c.width=r,c.height=i;let l=c.getContext(`2d`),u=l.createImageData(r,i);a.forEach((e,t)=>{Number.isFinite(e)&&u.data.set([...Yp(s>o?(e-o)/(s-o):.5),255],t*4)}),l.putImageData(u,0,0),c.hidden=G(`field-preview-legend`).hidden=!1,G(`field-preview-low`).textContent=`${Q(o)} mm`,G(`field-preview-high`).textContent=`${Q(s)} mm`,G(`field-preview-caption`).textContent=`${G(`field-preview-axis`).selectedOptions[0].textContent} through the part centre. Nominal lattice thickness from ${Q(o)} mm (dark) to ${Q(s)} mm (yellow), including region changes.`}catch(e){n===X&&(G(`field-preview-caption`).textContent=e.message)}finally{n===X&&($(!1),xf())}});for(let e of[`input`,`change`])G(`density-target`).addEventListener(e,e=>{e.stopPropagation(),G(`density-calibration`).textContent=``});async function Zp(e){if(Y)return;let t=Ud();if(t.tpmsForm){G(`density-calibration`).textContent=`Target density sets wall thickness. A network lattice has none: change its level instead (0 is half solid).`;return}let n=G(`density-target`).valueAsNumber/100,r=++X,i=e?`clipped-part`:`unit-cell`;$(!0,`Calibrating ${i} density`),G(`density-calibration`).textContent=``;try{let a=e?await kf(t,Rf,`calibrate-part-density`,n):await Tf({type:`calibrate-density`,settings:t,target:n});if(r!==X)return;let{thickness:o}=a,s=G(`thickness`);s.value=o,s.dispatchEvent(new Event(`change`,{bubbles:!0})),G(`density-calibration`).textContent=`${Q(o)} mm · ${Q(a.density*100)}% estimated ${i} lattice density`+(a.closedAxes.length?` · No sampled through-channel along ${a.closedAxes.join(`, `)} in the nominal cell.`:``)}catch(e){r===X&&(G(`density-calibration`).textContent=e.message)}finally{r===X&&($(!1),xf())}}G(`calibrate-density`).addEventListener(`click`,()=>Zp(!1)),G(`calibrate-part-density`).addEventListener(`click`,()=>Zp(!0)),G(`help-button`).addEventListener(`click`,()=>G(`help-dialog`).showModal());var Qp;G(`cell-graph`).addEventListener(`change`,()=>{Qp?.setView(G(`cell-graph`).checked?`graph`:`overlay`)}),G(`close-cell`).addEventListener(`click`,()=>G(`cell-dialog`).close()),G(`cell-dialog`).addEventListener(`close`,()=>{G(`cell-preview-help`).textContent=`Drag to orbit. The box marks one repeat. Red is X, green is Y, and blue is Z.`,Qp?.dispose(),Qp=void 0});for(let e of[`input`,`change`])G(`face-repeat-axis`).addEventListener(e,e=>e.stopPropagation());G(`preview-cell`).addEventListener(`click`,async()=>{if(Y||!G(`settings-form`).reportValidity())return;let e=Ud(),t=e.cellDimensions??[e.cell,e.cell,e.cell],n=[`custom-face`,`custom-solid`].includes(e.pattern)?G(`face-repeat-axis`).value:``,r=t.map((e,t)=>n===String(t)?2*e:e),i={...e,gradient:`none`,cellEnd:e.cell,thicknessEnd:e.thickness,rotationZ:0,anchor:`min`,shell:0,regions:[]};delete i.spherical,delete i.cylindrical,delete i.radialThickness,delete i.csvThickness,delete i.tpmsOffsetGrade;let a=++X;$(!0,`Building unit cell preview`),Ld();try{let o=new st(...r),s=o.toNonIndexed(),c=s.attributes.position.array;o.dispose(),s.dispose();let l=await Tf({type:`generate`,positions:c,settings:i},Rf);if(a!==X)return;if(G(`cell-dialog-title`).textContent=n===``?`Unit cell preview`:`Cell seam along ${`XYZ`[Number(n)]}`,G(`cell-preview-dimensions`).textContent=`${r.map(Q).join(` × `)} mm`+(e.gradient===`none`?``:` · Gradient start`),G(`cell-dialog`).showModal(),Qp=Lo(G(`cell-viewport`),{showAxes:!0}),Qp.setSource(c,E(c)),n!==``){let e=Number(n);Qp.setRegions([-1,1].map(n=>({mode:`fill`,size:t,center:t.map((t,r)=>r===e?n*t/2:0)})))}Qp.setLattice(l.positions,l.indices);let u=M(e);if(G(`cell-graph-control`).hidden=!u,G(`cell-graph`).checked=!1,u){let{nodes:e,beams:n}=le(u,[1,1,1],t),r=new Float32Array(n.length*6),i=0;for(let a of n)for(let n of a)for(let a=0;a<3;a++)r[i++]=e[n][a]-t[a]/2;Qp.setBeamGraph(r)}Qp.setView(`overlay`)}catch(e){a===X&&(G(`cell-dialog`).close(),Nd(e.message,!0))}finally{a===X&&($(!1),xf())}}),G(`close-help`).addEventListener(`click`,()=>G(`help-dialog`).close()),G(`help-dialog`).addEventListener(`click`,e=>{if(e.target===G(`help-dialog`)){let t=e.target.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&e.target.close()}});var $p;bc({viewer:K,download:Qf,appVersion:ls,onEnter(){nf(),$p=[`project-name`,`view-title`,`result-badge`].map(e=>G(e).textContent),$p.push(G(`result-badge`).classList.contains(`stale`),G(`beam-view`).hidden),G(`project-name`).textContent=`Analytic box`,G(`view-title`).textContent=`Fidget gyroid`,G(`result-badge`).textContent=`READY TO BUILD`,G(`result-badge`).classList.remove(`stale`),G(`beam-view`).hidden=!0,Ld()},onLeave(){[G(`project-name`).textContent,G(`view-title`).textContent,G(`result-badge`).textContent]=$p,G(`result-badge`).classList.toggle(`stale`,$p[3]),G(`beam-view`).hidden=$p[4]}});var em=e=>JSON.stringify(e,(e,t)=>t&&typeof t==`object`&&!Array.isArray(t)?Object.fromEntries(Object.keys(t).sort().map(e=>[e,t[e]])):t);function tm(){return!G(`notice`).hidden&&G(`notice`).classList.contains(`error`)?G(`notice`).textContent:``}function nm(){let e=0;for(let t=0;t<q.length;t+=9){let[n,r,i,a,o,s,c,l,u]=q.subarray(t,t+9);e+=n*(o*u-s*l)-r*(a*u-s*c)+i*(a*l-o*c)}return Math.abs(e)/6}var rm=null,im=null,am=``,om=()=>im?.part===Z.raw&&jp?im:null;async function sm(e){om()&&(await Fp(),im=null,e?.(`The part went back to its unshaped form, since the script no longer shapes it.`))}wd=dd({getSettings:()=>Ud(),async applySettings(e){if(Y)throw Error(`Wait for the current operation to finish.`);ge(e.pattern)?re(e):p(e),hp(e),$d(),of(),yf(),Xd(),ap();let t=Ud();return{ignored:Object.keys(e).filter(n=>e[n]!==void 0&&em(e[n])!==em(t[n]))}},async build(){if(!q)throw Error(`Load a part first, with load_sample() or Open.`);if(!mf())throw Error(`The part has open or non-manifold edges. Use Repair mesh in the Part workspace first.`);let e=[...G(`settings-form`).querySelectorAll(`input:invalid, select:invalid, textarea:invalid`)];if(e.length)throw Error(`These settings are out of range: ${e.map(e=>e.closest(`label`)?.querySelector(`span`)?.textContent??e.id).join(`, `)}.`);if(rm&&!rm.steps.length&&await sm(rm.log),J&&!yd&&Sd&&em(Sd)===em(Ud()))return rm&&rm.reused.builds++,{...J.stats,reused:!0};Ld(),await zf();let t=tm();if(t||!J||yd)throw Error(t||`The build did not finish.`);return J.stats},async exportMesh(e){if(!J||yd)throw Error(`Build the design before exporting it: build(design), then export().`);G(`mesh-format`).value=e,Ld(),await Ip();let t=tm();if(t)throw Error(t)},async loadSample(){if(Y)throw Error(`Wait for the current operation to finish.`);if(rm&&(rm.steps=[]),Z.kind===`sample`&&(!jp||om()))rm&&rm.reused.sample++;else if(await Zf(),!q)throw Error(tm()||`The sample block could not be loaded.`)},async shapePart(e,t){if(!q)throw Error(`Load a part first, with load_sample() or Open.`);if(Y)throw Error(`Wait for the current operation to finish.`);let n=[...rm?.steps??[],em({operations:e,detail:t})],r=om();if(r&&em(r.steps)===em(n))return rm&&(rm.steps=n,rm.reused.shapes++),`Reused: the part is already shaped this way. ${G(`body-status`).textContent}`;rm&&!rm.steps.length&&jp&&await Fp();for(let[t,n]of[[`offset`,`body-offset`],[`fillCorners`,`body-fill`],[`roundEdges`,`body-round`],[`hollow`,`body-hollow`]])G(n).value=e[t]??0;G(`body-detail`).value=t;let i=Z.raw;if(await Np(),Z.raw===i)throw Error(G(`body-status`).textContent||`The part could not be shaped.`);return im={part:Z.raw,steps:n},rm&&(rm.steps=n),G(`body-status`).textContent},async restorePart(){if(!jp)throw Error(`The part has not been shaped, so there is nothing to go back to.`);await Fp(),im=null,rm&&(rm.steps=[])},settlePart:()=>rm&&!rm.steps.length?sm(rm.log):void 0,partCenter:()=>[...xd],drainHoles:(e,t)=>tf(e,t),scriptChanged:()=>pf(),partInfo(){if(!q||!_d)return null;let{min:e,max:t}=_d.bounds;return{name:Z.name,min:e,max:t,size:t.map((t,n)=>t-e[n]),volume:mf()?nm():null,triangles:_d.triangles,closed:mf()}},chosenFaces:()=>Cd(),cancel(){Y&&Xf()},async beforeRun(e){rm={steps:[],reused:{builds:0,shapes:0,sample:0},log:e},am=``,await Yf()},async afterRun({ok:e}){let t=rm;if(rm=null,!t)return;e&&!t.steps.length&&om()&&!Y&&await sm(t.log);let{builds:n,shapes:r,sample:i}=t.reused;am=[n&&`${n} build${n>1?`s`:``}`,r&&`${r} shaping step${r>1?`s`:``}`,i&&`the open sample`].filter(Boolean).join(`, `),am&&=`reused ${am} unchanged since the last run`},runSummary:()=>am}),globalThis.simplicitDiagnostics.script=wd,$(!0,`Checking for a saved draft`);var cm=X,lm=!1;try{let e=await dc();if(e&&cm===X){let{source:t,positions:n,settings:r,script:i}=e;cm++,bd=!0;try{lm=await Pf(n,t.name,t.kind,!1,t.scale,r,t.faces,t.selectedFace,t.chosenFaces)}finally{bd=!1}lm&&Nd(`Local draft restored. Generate a lattice to continue.`),lm&&wd.loadProject(i,Ud(),{quiet:!0})}}catch{G(`autosave-status`).textContent=`Saved draft could not be opened`}!lm&&!q&&cm===X&&await Zf(!0),lm||wd.resetBaseline();