const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./core-CSf8FaVs.js","./core-BL3NQqEA.js","./event-BRvpqQoK.js","./mesh-Utl6Y0mw.js","./mesh-C4Fz4PgC.js","./engine-protocol-BYn-Afd3.js","./engine-protocol-C7A4qyft.js"])))=>i.map(i=>d[i]);
import{$ as e,$t as t,A as n,Ar as r,At as i,B as a,Br as o,Bt as s,C as c,Cn as l,Ct as u,D as d,Dt as f,E as p,Er as m,Et as h,F as g,Fr as _,Ft as v,G as y,Gr as b,Gt as x,H as S,Hr as C,Ht as w,I as T,Ir as E,It as D,J as O,Jr as k,Jt as A,K as j,Kr as ee,Kt as M,L as te,Lr as ne,Lt as N,M as re,Mr as ie,Mt as ae,N as oe,Nr as se,Nt as ce,O as le,Ot as ue,P as de,Pr as fe,Pt as pe,Q as me,Qt as he,R as ge,Rr as _e,Rt as ve,S as ye,Sn as be,Sr as xe,St as P,T as Se,Tt as F,U as Ce,Ur as we,Ut as Te,V as I,Vr as Ee,Vt as De,W as Oe,Wr as ke,X as Ae,Xt as je,Y as Me,Yr as Ne,Yt as Pe,Z as Fe,Zt as Ie,_n as Le,_r as Re,a as ze,an as Be,at as Ve,b as He,br as Ue,bt as We,cn as Ge,ct as Ke,dn as qe,dr as Je,en as Ye,er as Xe,et as Ze,f as Qe,fn as $e,fr as et,ft as tt,gn as nt,gr as rt,gt as it,hn as at,hr as ot,ht as st,in as ct,ir as lt,it as ut,j as dt,jr as L,jt as ft,k as pt,kt as mt,l as ht,ln as gt,lr as _t,lt as vt,mn as yt,mr as bt,mt as xt,nn as St,nr as Ct,nt as wt,on as Tt,or as Et,ot as Dt,pn as Ot,pt as kt,q as At,qr as jt,qt as Mt,r as Nt,rn as Pt,rr as Ft,rt as It,sn as Lt,st as Rt,tn as zt,tt as Bt,un as Vt,ur as Ht,ut as Ut,v as Wt,vn as Gt,vr as Kt,vt as qt,w as Jt,wr as Yt,wt as Xt,x as Zt,xr as Qt,xt as $t,y as en,yn as tn,yr as nn,yt as rn,z as an,zr as on,zt as sn}from"./mesh-C4Fz4PgC.js";import{n as cn,r as ln}from"./engine-protocol-C7A4qyft.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function un({name:e=`Sample block`,kind:t=`sample`,scale:n=1,raw:r=null,hash:i,faces:a=[],selectedFace:o,chosen:s=[]}={}){return{name:e,kind:t,scale:n,raw:r,hash:i,faces:a,selectedFace:o,chosen:new Set(s.filter(e=>a[e])),chosenRanges(){return[...this.chosen].sort((e,t)=>e-t).map(e=>[a[e].first,a[e].last])},snapshot(i){let o={name:e,kind:t,scale:n};return a.length&&(o.faces=a,o.selectedFace=this.selectedFace,this.chosen.size&&(o.chosenFaces=[...this.chosen].sort((e,t)=>e-t))),{source:o,settings:i,positions:r}}}}var dn={u8:Uint8Array,u32:Uint32Array,f32:Float32Array,f64:Float64Array};function fn(e,t,n=null,r={}){let i=({positions:e,indices:t})=>[e instanceof Float32Array?e:Float32Array.from(e),t instanceof Uint32Array?t:Uint32Array.from(t)],a=[t,...n?[n]:[]].map(i),[[o,s],c]=a,l=Object.entries(dn),u=Object.entries(r),d=u.map(([e,t])=>[e,l.find(([,e])=>t instanceof e)[0],t.length]),f=new TextEncoder().encode(JSON.stringify({...e,vertices:o.length/3,indices:s.length,...c?{other:{vertices:c[0].length/3,indices:c[1].length}}:{},...u.length?{arrays:d}:{}})),p=Math.ceil((4+f.length)/4)*4,m=a.reduce((e,[t,n])=>e+4*t.length+4*n.length,p),h=new Uint8Array(u.reduce((e,[,t])=>Math.ceil(e/8)*8+t.byteLength,m));new DataView(h.buffer).setUint32(0,f.length,!0),h.set(f,4);for(let e of a.flat())h.set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength),p),p+=e.byteLength;for(let[,e]of u)p=Math.ceil(p/8)*8,h.set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength),p),p+=e.byteLength;return h}function pn({previewToExport:e,exportToPreview:t}){let n=e=>e&&{max:e.max,rms:e.rms,samples:e.samples,...e.locations?{locations:e.locations.map(({point:e,nearest:t,distance:n})=>({point:e,nearest:t,distance:n}))}:{},...e.outsideTolerance===void 0?{}:{outsideTolerance:e.outsideTolerance,unmatchedComponents:e.unmatchedComponents}};return{previewToExport:n(e),exportToPreview:n(t)}}function mn({surfaceComponents:e,openEdges:t,nonManifoldEdges:n,windingConflicts:r,degenerate:i,volume:a}){return{surfaceComponents:e,openEdges:t,nonManifoldEdges:n,windingConflicts:r,degenerate:i,volume:a}}function hn(e){let t=e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer??e,e.byteOffset??0,e.byteLength),n=new DataView(t.buffer,t.byteOffset,4).getUint32(0,!0),{arrays:r=[],...i}=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),a=4+n,o={};for(let[e,n,i]of r){let r=dn[n];if(!r)throw Error(`The print check answer is malformed.`);a=Math.ceil(a/8)*8;let s=i*r.BYTES_PER_ELEMENT;if(a+s>t.length)throw Error(`The print check answer is malformed.`);o[e]=new r(t.slice(a,a+s).buffer),a+=s}return{report:i,arrays:o}}function gn({openEdges:e,nonManifoldEdges:t,windingConflicts:n,degenerate:r}){return[[e,`open edges`],[t,`non-manifold edges`],[n,`winding conflicts`],[r,`degenerate faces`]].filter(([e])=>e).map(([e,t])=>`${e.toLocaleString()} ${t}`).join(`, `)}function _n(e,t,n,r){let i=({positions:e,indices:t,stats:n})=>({positions:e,indices:t,stats:{triangles:n.triangles,topology:n.topology,step:n.step}}),a=i(t),o=n===t?a:i(n),s=new Set([a.positions.buffer,a.indices.buffer,o.positions.buffer,o.indices.buffer]);return s.delete(e.positions.buffer),s.delete(e.indices.buffer),{data:{...r,preview:a,target:o},transfer:[...s]}}function vn({target:e,simplifyFlat:t,simplifyCurved:n,curvedDeviation:r}){if(!t&&!n)return null;let{volume:i,surfaceComponents:a}=e.stats.topology;return{check:`simplify`,topology:{volume:i,surfaceComponents:a},flat:t,curved:n?{maxDeviation:r}:void 0}}function yn(e,t){if(!t)return{target:e,simplification:``};let{report:n,arrays:r}=t;if(!n.changed)return{target:e,simplification:` Exported without reduction.`};let i=r.indices.length/3,a=` Removed ${(e.stats.triangles-i).toLocaleString()} export triangles`;return a+=n.maxDeviation===void 0?` (flat).`:` (curved vertices moved at most ${n.maxDeviation.toFixed(3)} mm).`,{target:{positions:r.positions,indices:r.indices,stats:{...e.stats,triangles:i,topology:mn(n.topology)}},simplification:a}}function bn({preview:e,target:t,showLocations:n,saveLocations:r}){return t!==e||n||r?{tolerance:Math.max(e.stats.step,t.stats.step),includeLocations:!!(n||r)}:null}function xn(e){return[`positions`,`indices`,`normals`,`coarse`].reduce((t,n)=>t+(e?.[n]?.byteLength??0),0)}var Sn=2e6;function Cn(e,t=0){let n=e.max.map((t,n)=>t-e.min[n]),r=Math.max(t,Math.max(...n)/256,Math.cbrt(n.reduce((e,t)=>e*Math.max(t,1e-6),1)/Sn)),i;for(;i=n.map(e=>Math.max(2,Math.ceil(e/r)+3)),!(i[0]*i[1]*i[2]<=Sn);)r*=1.05;return{step:r,dims:i,points:i[0]*i[1]*i[2],origin:e.min.map(e=>e-r)}}function wn(e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r=0;r<e.length;r++){let i=e[r];t[r%3]=Math.min(t[r%3],i),n[r%3]=Math.max(n[r%3],i)}return{min:t,max:n}}function Tn(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function En(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Dn={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},R={common:{diffuse:{value:new rn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new r(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new rn(0xffffff)},opacity:{value:1},center:{value:new r(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},On={basic:{uniforms:ke([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.fog]),vertexShader:Dn.meshbasic_vert,fragmentShader:Dn.meshbasic_frag},lambert:{uniforms:ke([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new rn(0)}}]),vertexShader:Dn.meshlambert_vert,fragmentShader:Dn.meshlambert_frag},phong:{uniforms:ke([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new rn(0)},specular:{value:new rn(1118481)},shininess:{value:30}}]),vertexShader:Dn.meshphong_vert,fragmentShader:Dn.meshphong_frag},standard:{uniforms:ke([R.common,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.roughnessmap,R.metalnessmap,R.fog,R.lights,{emissive:{value:new rn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dn.meshphysical_vert,fragmentShader:Dn.meshphysical_frag},toon:{uniforms:ke([R.common,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.gradientmap,R.fog,R.lights,{emissive:{value:new rn(0)}}]),vertexShader:Dn.meshtoon_vert,fragmentShader:Dn.meshtoon_frag},matcap:{uniforms:ke([R.common,R.bumpmap,R.normalmap,R.displacementmap,R.fog,{matcap:{value:null}}]),vertexShader:Dn.meshmatcap_vert,fragmentShader:Dn.meshmatcap_frag},points:{uniforms:ke([R.points,R.fog]),vertexShader:Dn.points_vert,fragmentShader:Dn.points_frag},dashed:{uniforms:ke([R.common,R.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dn.linedashed_vert,fragmentShader:Dn.linedashed_frag},depth:{uniforms:ke([R.common,R.displacementmap]),vertexShader:Dn.depth_vert,fragmentShader:Dn.depth_frag},normal:{uniforms:ke([R.common,R.bumpmap,R.normalmap,R.displacementmap,{opacity:{value:1}}]),vertexShader:Dn.meshnormal_vert,fragmentShader:Dn.meshnormal_frag},sprite:{uniforms:ke([R.sprite,R.fog]),vertexShader:Dn.sprite_vert,fragmentShader:Dn.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dn.background_vert,fragmentShader:Dn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Dn.backgroundCube_vert,fragmentShader:Dn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dn.cube_vert,fragmentShader:Dn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dn.equirect_vert,fragmentShader:Dn.equirect_frag},distanceRGBA:{uniforms:ke([R.common,R.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dn.distanceRGBA_vert,fragmentShader:Dn.distanceRGBA_frag},shadow:{uniforms:ke([R.lights,R.fog,{color:{value:new rn(0)},opacity:{value:1}}]),vertexShader:Dn.shadow_vert,fragmentShader:Dn.shadow_frag}};On.physical={uniforms:ke([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new r(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new rn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new r},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new rn(0)},specularColor:{value:new rn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new r},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Dn.meshphysical_vert,fragmentShader:Dn.meshphysical_frag};var kn={r:0,b:0,g:0},An=new ae,jn=new ct;function Mn(e,t,n,r,i,a,o){let s=new rn(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new Be(new xt(1,1,1),new et({name:`BackgroundCubeMaterial`,uniforms:on(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),An.copy(n.backgroundRotation),An.x*=-1,An.y*=-1,An.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(jn.makeRotationFromEuler(An)),u.material.toneMapped=We.getTransfer(r.colorSpace)!==Ht,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new Be(new Le(2,2),new et({name:`BackgroundMaterial`,uniforms:on(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=We.getTransfer(r.colorSpace)!==Ht,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(kn,we(e)),r.buffers.color.setClear(kn.r,kn.g,kn.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Nn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Pn(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function Fn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function In(e){let t=this,n=null,r=0,i=!1,a=!1,o=new nt,s=new Pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Ln(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new fe(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Rn=4,zn=[.125,.215,.35,.446,.526,.582],Bn=20,Vn=new yt,Hn=new rn,Un=null,Wn=0,Gn=0,Kn=!1,qn=(1+Math.sqrt(5))/2,Jn=1/qn,Yn=[new L(-qn,Jn,0),new L(qn,Jn,0),new L(-Jn,0,qn),new L(Jn,0,qn),new L(0,qn,-Jn),new L(0,qn,Jn),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Xn=new L,Zn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Xn}=i;Un=this._renderer.getRenderTarget(),Wn=this._renderer.getActiveCubeFace(),Gn=this._renderer.getActiveMipmapLevel(),Kn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Un,Wn,Gn),this._renderer.xr.enabled=Kn,e.scissorTest=!1,er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Un=this._renderer.getRenderTarget(),Wn=this._renderer.getActiveCubeFace(),Gn=this._renderer.getActiveMipmapLevel(),Kn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:w,format:l,colorSpace:he,depthBuffer:!1},r=$n(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$n(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qn(r)),this._blurMaterial=tr(r,e,t)}return r}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,Vn)}_sceneToCubeUV(e,t,n,r,i){let a=new at(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Hn),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new Tt({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new Be(new xt,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(Hn),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;er(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=rr()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nr());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new Be(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;er(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Vn)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=Yn[(r-t-1)%Yn.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new Be(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Bn;m>Bn&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bn}`);let h=[],g=0;for(let e=0;e<Bn;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];er(t,3*v*(r>_-Rn?r-_+Rn:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Vn)}};function Qn(e){let t=[],n=[],r=[],i=e,a=e-Rn+1+zn.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Rn?s=zn[o-e+Rn-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new it;h.setAttribute(`position`,new st(f,3)),h.setAttribute(`uv`,new st(p,2)),h.setAttribute(`faceIndex`,new st(m,1)),t.push(h),i>Rn&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function $n(e,t,n){let r=new _(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function er(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function tr(e,t,n){let r=new Float32Array(Bn),i=new L(0,1,0);return new et({name:`SphericalGaussianBlur`,defines:{n:Bn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ir(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function nr(){return new et({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:ir(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function rr(){return new et({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ir(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ir(){return`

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
	`}function ar(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new Zn(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new Zn(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function or(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ee(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function sr(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(_e(n)?Ue:nn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function cr(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function lr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ur(e,t,n){let i=new WeakMap,a=new ie;function o(o,s,c){let l=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=i.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,o=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),o===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new F(g,m,h,d);_.type=N,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=c[t],i=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let c=t*v;e===!0&&(a.fromBufferAttribute(r,t),g[d+c+0]=a.x,g[d+c+1]=a.y,g[d+c+2]=a.z,g[d+c+3]=0),n===!0&&(a.fromBufferAttribute(i,t),g[d+c+4]=a.x,g[d+c+5]=a.y,g[d+c+6]=a.z,g[d+c+7]=0),o===!0&&(a.fromBufferAttribute(s,t),g[d+c+8]=a.x,g[d+c+9]=a.y,g[d+c+10]=a.z,g[d+c+11]=s.itemSize===4?a.w:1)}}f={count:d,texture:_,size:new r(m,h)},i.set(s,f);function y(){_.dispose(),i.delete(s),s.removeEventListener(`dispose`,y)}s.addEventListener(`dispose`,y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,o.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:o}}function dr(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var fr=new Kt,pr=new mt(1,1),mr=new F,hr=new Xt,gr=new P,_r=[],vr=[],yr=new Float32Array(16),br=new Float32Array(9),xr=new Float32Array(4);function Sr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_r[i];if(a===void 0&&(a=new Float32Array(i),_r[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tr(e,t){let n=vr[t];n===void 0&&(n=new Int32Array(t),vr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Er(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Dr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cr(n,t))return;e.uniform2fv(this.addr,t),wr(n,t)}}function Or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cr(n,t))return;e.uniform3fv(this.addr,t),wr(n,t)}}function kr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cr(n,t))return;e.uniform4fv(this.addr,t),wr(n,t)}}function Ar(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wr(n,t)}else{if(Cr(n,r))return;xr.set(r),e.uniformMatrix2fv(this.addr,!1,xr),wr(n,r)}}function jr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wr(n,t)}else{if(Cr(n,r))return;br.set(r),e.uniformMatrix3fv(this.addr,!1,br),wr(n,r)}}function Mr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wr(n,t)}else{if(Cr(n,r))return;yr.set(r),e.uniformMatrix4fv(this.addr,!1,yr),wr(n,r)}}function Nr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Pr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cr(n,t))return;e.uniform2iv(this.addr,t),wr(n,t)}}function Fr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cr(n,t))return;e.uniform3iv(this.addr,t),wr(n,t)}}function Ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cr(n,t))return;e.uniform4iv(this.addr,t),wr(n,t)}}function Lr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cr(n,t))return;e.uniform2uiv(this.addr,t),wr(n,t)}}function zr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cr(n,t))return;e.uniform3uiv(this.addr,t),wr(n,t)}}function Br(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cr(n,t))return;e.uniform4uiv(this.addr,t),wr(n,t)}}function Vr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(pr.compareFunction=515,a=pr):a=fr,n.setTexture2D(t||a,i)}function Hr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hr,i)}function Ur(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||gr,i)}function Wr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mr,i)}function Gr(e){switch(e){case 5126:return Er;case 35664:return Dr;case 35665:return Or;case 35666:return kr;case 35674:return Ar;case 35675:return jr;case 35676:return Mr;case 5124:case 35670:return Nr;case 35667:case 35671:return Pr;case 35668:case 35672:return Fr;case 35669:case 35673:return Ir;case 5125:return Lr;case 36294:return Rr;case 36295:return zr;case 36296:return Br;case 35678:case 36198:case 36298:case 36306:case 35682:return Vr;case 35679:case 36299:case 36307:return Hr;case 35680:case 36300:case 36308:case 36293:return Ur;case 36289:case 36303:case 36311:case 36292:return Wr}}function Kr(e,t){e.uniform1fv(this.addr,t)}function qr(e,t){let n=Sr(t,this.size,2);e.uniform2fv(this.addr,n)}function Jr(e,t){let n=Sr(t,this.size,3);e.uniform3fv(this.addr,n)}function Yr(e,t){let n=Sr(t,this.size,4);e.uniform4fv(this.addr,n)}function Xr(e,t){let n=Sr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Zr(e,t){let n=Sr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Qr(e,t){let n=Sr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function $r(e,t){e.uniform1iv(this.addr,t)}function ei(e,t){e.uniform2iv(this.addr,t)}function ti(e,t){e.uniform3iv(this.addr,t)}function ni(e,t){e.uniform4iv(this.addr,t)}function ri(e,t){e.uniform1uiv(this.addr,t)}function ii(e,t){e.uniform2uiv(this.addr,t)}function ai(e,t){e.uniform3uiv(this.addr,t)}function oi(e,t){e.uniform4uiv(this.addr,t)}function si(e,t,n){let r=this.cache,i=t.length,a=Tr(n,i);Cr(r,a)||(e.uniform1iv(this.addr,a),wr(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||fr,a[e])}function ci(e,t,n){let r=this.cache,i=t.length,a=Tr(n,i);Cr(r,a)||(e.uniform1iv(this.addr,a),wr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hr,a[e])}function li(e,t,n){let r=this.cache,i=t.length,a=Tr(n,i);Cr(r,a)||(e.uniform1iv(this.addr,a),wr(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||gr,a[e])}function ui(e,t,n){let r=this.cache,i=t.length,a=Tr(n,i);Cr(r,a)||(e.uniform1iv(this.addr,a),wr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mr,a[e])}function di(e){switch(e){case 5126:return Kr;case 35664:return qr;case 35665:return Jr;case 35666:return Yr;case 35674:return Xr;case 35675:return Zr;case 35676:return Qr;case 5124:case 35670:return $r;case 35667:case 35671:return ei;case 35668:case 35672:return ti;case 35669:case 35673:return ni;case 5125:return ri;case 36294:return ii;case 36295:return ai;case 36296:return oi;case 35678:case 36198:case 36298:case 36306:case 35682:return si;case 35679:case 36299:case 36307:return ci;case 35680:case 36300:case 36308:case 36293:return li;case 36289:case 36303:case 36311:case 36292:return ui}}var fi=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gr(t.type)}},pi=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=di(t.type)}},mi=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},hi=/(\w+)(\])?(\[|\.)?/g;function gi(e,t){e.seq.push(t),e.map[t.id]=t}function _i(e,t,n){let r=e.name,i=r.length;for(hi.lastIndex=0;;){let a=hi.exec(r),o=hi.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gi(n,l===void 0?new fi(s,e,t):new pi(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new mi(s),gi(n,e)),n=e}}}var vi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_i(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function yi(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var bi=37297,xi=0;function Si(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ci=new Pt;function wi(e){We._getMatrix(Ci,We.workingColorSpace,e);let n=`mat3( ${Ci.elements.map(e=>e.toFixed(4))} )`;switch(We.getTransfer(e)){case t:return[n,`LinearTransferOETF`];case Ht:return[n,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[n,`LinearTransferOETF`]}}function Ti(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Si(e.getShaderSource(t),r)}return i}function Ei(e,t){let n=wi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function Di(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Oi=new L;function ki(){return We.getLuminanceCoefficients(Oi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Oi.x.toFixed(4)}, ${Oi.y.toFixed(4)}, ${Oi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ai(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ni).join(`
`)}function ji(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Mi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ni(e){return e!==``}function Pi(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ii=/^[ \t]*#include +<([\w\d./]+)>/gm;function Li(e){return e.replace(Ii,zi)}var Ri=new Map;function zi(e,t){let n=Dn[t];if(n===void 0){let e=Ri.get(t);if(e!==void 0)n=Dn[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Li(n)}var Bi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vi(e){return e.replace(Bi,Hi)}function Hi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ui(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function Wi(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Gi(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function Ki(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function qi(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function Ji(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Yi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Wi(n),l=Gi(n),u=Ki(n),d=qi(n),f=Ji(n),p=Ai(n),m=ji(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ni).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ni).join(`
`),_.length>0&&(_+=`
`)):(g=[Ui(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ni).join(`
`),_=[Ui(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Dn.tonemapping_pars_fragment,n.toneMapping===0?``:Di(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Dn.colorspace_pars_fragment,Ei(`linearToOutputTexel`,n.outputColorSpace),ki(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ni).join(`
`)),o=Li(o),o=Pi(o,n),o=Fi(o,n),s=Li(s),s=Pi(s,n),s=Fi(s,n),o=Vi(o),s=Vi(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=yi(i,i.VERTEX_SHADER,y),S=yi(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Ti(i,x,`vertex`),n=Ti(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new vi(i,h),T=Mi(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,bi)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xi++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Xi=0,Zi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qi(e),t.set(e,n)),n}},Qi=class{constructor(e){this.id=Xi++,this.code=e,this.usedTimes=0}};function $i(e,t,n,r,i,a,o){let s=new x,c=new Zi,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=On[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=_.isInstancedMesh===!0,te=_.isBatchedMesh===!0,ne=!!a.map,N=!!a.matcap,re=!!x,ie=!!a.aoMap,ae=!!a.lightMap,oe=!!a.bumpMap,se=!!a.normalMap,ce=!!a.displacementMap,le=!!a.emissiveMap,ue=!!a.metalnessMap,de=!!a.roughnessMap,fe=a.anisotropy>0,pe=a.clearcoat>0,me=a.dispersion>0,ge=a.iridescence>0,_e=a.sheen>0,ve=a.transmission>0,ye=fe&&!!a.anisotropyMap,be=pe&&!!a.clearcoatMap,xe=pe&&!!a.clearcoatNormalMap,P=pe&&!!a.clearcoatRoughnessMap,Se=ge&&!!a.iridescenceMap,F=ge&&!!a.iridescenceThicknessMap,Ce=_e&&!!a.sheenColorMap,we=_e&&!!a.sheenRoughnessMap,Te=!!a.specularMap,I=!!a.specularColorMap,Ee=!!a.specularIntensityMap,De=ve&&!!a.transmissionMap,Oe=ve&&!!a.thicknessMap,ke=!!a.gradientMap,Ae=!!a.alphaMap,je=a.alphaTest>0,Me=!!a.alphaHash,Ne=!!a.extensions,Pe=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Fe={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:te,batchingColor:te&&_._colorsTexture!==null,instancing:M,instancingColor:M&&_.instanceColor!==null,instancingMorph:M&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:he,alphaToCoverage:!!a.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:f&&ce,emissiveMap:le,normalMapObjectSpace:se&&a.normalMapType===1,normalMapTangentSpace:se&&a.normalMapType===0,metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ye,clearcoat:pe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:P,dispersion:me,iridescence:ge,iridescenceMap:Se,iridescenceThicknessMap:F,sheen:_e,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:I,specularIntensityMap:Ee,transmission:ve,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Me,combine:a.combine,mapUv:ne&&h(a.map.channel),aoMapUv:ie&&h(a.aoMap.channel),lightMapUv:ae&&h(a.lightMap.channel),bumpMapUv:oe&&h(a.bumpMap.channel),normalMapUv:se&&h(a.normalMap.channel),displacementMapUv:ce&&h(a.displacementMap.channel),emissiveMapUv:le&&h(a.emissiveMap.channel),metalnessMapUv:ue&&h(a.metalnessMap.channel),roughnessMapUv:de&&h(a.roughnessMap.channel),anisotropyMapUv:ye&&h(a.anisotropyMap.channel),clearcoatMapUv:be&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:xe&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:F&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:we&&h(a.sheenRoughnessMap.channel),specularMapUv:Te&&h(a.specularMap.channel),specularColorMapUv:I&&h(a.specularColorMap.channel),specularIntensityMapUv:Ee&&h(a.specularIntensityMap.channel),transmissionMapUv:De&&h(a.transmissionMap.channel),thicknessMapUv:Oe&&h(a.thicknessMap.channel),alphaMapUv:Ae&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(se||fe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(ne||Ae),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:ne&&a.map.isVideoTexture===!0&&We.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&a.emissiveMap.isVideoTexture===!0&&We.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ne&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&a.extensions.multiDraw===!0||te)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=On[t];n=Qt.clone(e.uniforms)}else n=e.uniforms;return n}function S(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Yi(e,n,t,a),u.push(r)),r}function C(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function w(e){c.remove(e)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:S,releaseProgram:C,releaseShaderCache:w,programs:u,dispose:T}}function ea(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ta(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function na(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ra(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||ta),r.length>1&&r.sort(t||na),i.length>1&&i.sort(t||na)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function ia(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ra,e.set(t,[i])):n>=r.length?(i=new ra,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function aa(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new L,color:new rn};break;case`SpotLight`:n={position:new L,direction:new L,color:new rn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new rn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new rn,groundColor:new rn};break;case`RectAreaLight`:n={color:new rn,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}function oa(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var sa=0;function ca(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function la(e){let t=new aa,n=oa(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new L);let i=new L,a=new ct,o=new ct;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(ca);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=R.LTC_FLOAT_1,r.rectAreaLTC2=R.LTC_FLOAT_2):(r.rectAreaLTC1=R.LTC_HALF_1,r.rectAreaLTC2=R.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=sa++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function ua(e){let t=new la(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function da(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ua(e),t.set(n,[a])):r>=i.length?(a=new ua(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var fa=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pa=`uniform sampler2D shadow_pass;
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
}`;function ma(e,t,n){let i=new ve,a=new r,o=new r,s=new ie,c=new Lt({depthPacking:be}),l=new Ge,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new r},radius:{value:4}},vertexShader:fa,fragmentShader:pa}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new it;h.setAttribute(`position`,new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Be(h,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,r){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==3&&this.type===3,m=y===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;a.copy(u.mapSize);let h=u.getFrameExtents();if(a.multiply(h),o.copy(u.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/h.x),a.x=o.x*h.x,u.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/h.y),a.y=o.y*h.y,u.mapSize.y=o.y)),u.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:qe,magFilter:qe};u.map!==null&&u.map.dispose(),u.map=new _(a.x,a.y,e),u.map.texture.name=l.name+`.shadowMap`,u.camera.updateProjectionMatrix()}e.setRenderTarget(u.map),e.clear();let g=u.getViewportCount();for(let e=0;e<g;e++){let t=u.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),f.viewport(s),u.updateMatrices(l,e),i=u.getFrustum(),S(n,r,u.camera,l,this.type)}u.isPointLightShadow!==!0&&this.type===3&&b(u,r),u.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,u)};function b(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new _(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],r,a,o,s)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var ha={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function ga(e,t){function n(){let t=!1,n=new ie,r=null,i=new ie(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ha[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new rn(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,M=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),ee=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(te)[1]),ee=M>=1);let ne=null,N={},re=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new ie().fromArray(re),se=new ie().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return m!==t&&(e.useProgram(t),m=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(de(e.BLEND),h=!1);else if(h===!1&&(ue(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(he[n],he[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),P(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function xe(t){t!==O&&(ee&&e.lineWidth(t),O=t)}function P(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(e.polygonOffset(n,r),k=n,A=r)):de(e.POLYGON_OFFSET_FILL)}function Se(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function F(t){t===void 0&&(t=e.TEXTURE0+j-1),ne!==t&&(e.activeTexture(t),ne=t)}function Ce(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+j-1:ne);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function we(){let t=N[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function I(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ne(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Pe(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Fe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Le(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},ne=null,N={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new rn(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:P,setScissorTest:Se,activeTexture:F,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:I,texImage2D:Me,texImage3D:Ne,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:Pe,viewport:Fe,reset:Re}}function _a(e,n,i,a,o,s,c){let l=n.has(`WEBGL_multisampled_render_to_texture`)?n.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new r,f=new WeakMap,p,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function g(e,t){return h?new OffscreenCanvas(e,t):Ee(`canvas`)}function _(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=g(n,a));let o=t?g(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function v(e){return e.generateMipmaps}function y(t){e.generateMipmap(t)}function b(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(r,i,a,o,s=!1){if(r!==null){if(e[r]!==void 0)return e[r];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+r+`'`)}let c=i;if(i===e.RED&&(a===e.FLOAT&&(c=e.R32F),a===e.HALF_FLOAT&&(c=e.R16F),a===e.UNSIGNED_BYTE&&(c=e.R8)),i===e.RED_INTEGER&&(a===e.UNSIGNED_BYTE&&(c=e.R8UI),a===e.UNSIGNED_SHORT&&(c=e.R16UI),a===e.UNSIGNED_INT&&(c=e.R32UI),a===e.BYTE&&(c=e.R8I),a===e.SHORT&&(c=e.R16I),a===e.INT&&(c=e.R32I)),i===e.RG&&(a===e.FLOAT&&(c=e.RG32F),a===e.HALF_FLOAT&&(c=e.RG16F),a===e.UNSIGNED_BYTE&&(c=e.RG8)),i===e.RG_INTEGER&&(a===e.UNSIGNED_BYTE&&(c=e.RG8UI),a===e.UNSIGNED_SHORT&&(c=e.RG16UI),a===e.UNSIGNED_INT&&(c=e.RG32UI),a===e.BYTE&&(c=e.RG8I),a===e.SHORT&&(c=e.RG16I),a===e.INT&&(c=e.RG32I)),i===e.RGB_INTEGER&&(a===e.UNSIGNED_BYTE&&(c=e.RGB8UI),a===e.UNSIGNED_SHORT&&(c=e.RGB16UI),a===e.UNSIGNED_INT&&(c=e.RGB32UI),a===e.BYTE&&(c=e.RGB8I),a===e.SHORT&&(c=e.RGB16I),a===e.INT&&(c=e.RGB32I)),i===e.RGBA_INTEGER&&(a===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),a===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),a===e.UNSIGNED_INT&&(c=e.RGBA32UI),a===e.BYTE&&(c=e.RGBA8I),a===e.SHORT&&(c=e.RGBA16I),a===e.INT&&(c=e.RGBA32I)),i===e.RGB&&(a===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),a===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),i===e.RGBA){let n=s?t:We.getTransfer(o);a===e.FLOAT&&(c=e.RGBA32F),a===e.HALF_FLOAT&&(c=e.RGBA16F),a===e.UNSIGNED_BYTE&&(c=n===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),a===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),a===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&n.get(`EXT_color_buffer_float`),c}function S(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return v(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=e.target;t.removeEventListener(`dispose`,T),D(t),t.isVideoTexture&&f.delete(t)}function E(e){let t=e.target;t.removeEventListener(`dispose`,E),k(t)}function D(e){let t=a.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=m.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&O(e),Object.keys(r).length===0&&m.delete(n)}a.remove(e)}function O(t){let n=a.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=m.get(r);delete i[n.__cacheKey],c.memory.textures--}function k(t){let n=a.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),a.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=a.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),a.remove(r[t])}a.remove(t)}let A=0;function j(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ee(t,n){let r=a.get(t);if(t.isVideoTexture&&_e(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}let M={[Et]:e.REPEAT,[qt]:e.CLAMP_TO_EDGE,[Vt]:e.MIRRORED_REPEAT},te={[qe]:e.NEAREST,[Ot]:e.NEAREST_MIPMAP_NEAREST,[$e]:e.NEAREST_MIPMAP_LINEAR,[Pe]:e.LINEAR,[Ie]:e.LINEAR_MIPMAP_NEAREST,[je]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function N(t,r){if(r.type===1015&&n.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,M[r.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,M[r.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,M[r.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,te[r.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,te[r.minFilter]),r.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ne[r.compareFunction])),n.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&n.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||a.get(r).__currentAnisotropy){let i=n.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,o.getMaxAnisotropy())),a.get(r).__currentAnisotropy=r.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,T));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let o=j(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&O(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ie(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,n,r,a){let o=t.updateRanges;if(o.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=ie(r.start,n.width,4),c=ie(t.start,n.width,4);r.start<=i+1&&a===c&&ie(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),i.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,r,a,n.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function oe(t,n,r){let c=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,n),u=n.source;i.bindTexture(c,t.__webglTexture,e.TEXTURE0+r);let d=a.get(u);if(u.version!==d.__version||l===!0){i.activeTexture(e.TEXTURE0+r);let t=We.getPrimaries(We.workingColorSpace),a=n.colorSpace===``?null:We.getPrimaries(n.colorSpace),f=n.colorSpace===``||t===a?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=_(n.image,!1,o.maxTextureSize);p=ve(n,p);let m=s.convert(n.format,n.colorSpace),h=s.convert(n.type),g=x(n.internalFormat,m,h,n.colorSpace,n.isVideoTexture);N(c,n);let b,T=n.mipmaps,E=n.isVideoTexture!==!0,D=d.__version===void 0||l===!0,O=u.dataReady,k=w(n,p);if(n.isDepthTexture)g=S(n.format===ue,n.type),D&&(E?i.texStorage2D(e.TEXTURE_2D,1,g,p.width,p.height):i.texImage2D(e.TEXTURE_2D,0,g,p.width,p.height,0,m,h,null));else if(n.isDataTexture){if(T.length>0){E&&D&&i.texStorage2D(e.TEXTURE_2D,k,g,T[0].width,T[0].height);for(let t=0,n=T.length;t<n;t++)b=T[t],E?O&&i.texSubImage2D(e.TEXTURE_2D,t,0,0,b.width,b.height,m,h,b.data):i.texImage2D(e.TEXTURE_2D,t,g,b.width,b.height,0,m,h,b.data);n.generateMipmaps=!1}else E?(D&&i.texStorage2D(e.TEXTURE_2D,k,g,p.width,p.height),O&&ae(n,p,m,h)):i.texImage2D(e.TEXTURE_2D,0,g,p.width,p.height,0,m,h,p.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){E&&D&&i.texStorage3D(e.TEXTURE_2D_ARRAY,k,g,T[0].width,T[0].height,p.depth);for(let t=0,r=T.length;t<r;t++)if(b=T[t],n.format!==1023){if(m!==null){if(E){if(O){if(n.layerUpdates.size>0){let r=C(b.width,b.height,n.format,n.type);for(let a of n.layerUpdates){let n=b.data.subarray(a*r/b.data.BYTES_PER_ELEMENT,(a+1)*r/b.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,b.width,b.height,1,m,n)}n.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,b.width,b.height,p.depth,m,b.data)}}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,b.width,b.height,p.depth,0,b.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else E?O&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,b.width,b.height,p.depth,m,h,b.data):i.texImage3D(e.TEXTURE_2D_ARRAY,t,g,b.width,b.height,p.depth,0,m,h,b.data)}else{E&&D&&i.texStorage2D(e.TEXTURE_2D,k,g,T[0].width,T[0].height);for(let t=0,r=T.length;t<r;t++)b=T[t],n.format===1023?E?O&&i.texSubImage2D(e.TEXTURE_2D,t,0,0,b.width,b.height,m,h,b.data):i.texImage2D(e.TEXTURE_2D,t,g,b.width,b.height,0,m,h,b.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):E?O&&i.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,b.width,b.height,m,b.data):i.compressedTexImage2D(e.TEXTURE_2D,t,g,b.width,b.height,0,b.data)}}else if(n.isDataArrayTexture){if(E){if(D&&i.texStorage3D(e.TEXTURE_2D_ARRAY,k,g,p.width,p.height,p.depth),O){if(n.layerUpdates.size>0){let t=C(p.width,p.height,n.format,n.type);for(let r of n.layerUpdates){let n=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,h,n)}n.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)}}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,g,p.width,p.height,p.depth,0,m,h,p.data)}else if(n.isData3DTexture)E?(D&&i.texStorage3D(e.TEXTURE_3D,k,g,p.width,p.height,p.depth),O&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)):i.texImage3D(e.TEXTURE_3D,0,g,p.width,p.height,p.depth,0,m,h,p.data);else if(n.isFramebufferTexture){if(D){if(E)i.texStorage2D(e.TEXTURE_2D,k,g,p.width,p.height);else{let t=p.width,n=p.height;for(let r=0;r<k;r++)i.texImage2D(e.TEXTURE_2D,r,g,t,n,0,m,h,null),t>>=1,n>>=1}}}else if(T.length>0){if(E&&D){let t=ye(T[0]);i.texStorage2D(e.TEXTURE_2D,k,g,t.width,t.height)}for(let t=0,n=T.length;t<n;t++)b=T[t],E?O&&i.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,b):i.texImage2D(e.TEXTURE_2D,t,g,m,h,b);n.generateMipmaps=!1}else if(E){if(D){let t=ye(p);i.texStorage2D(e.TEXTURE_2D,k,g,t.width,t.height)}O&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,p)}else i.texImage2D(e.TEXTURE_2D,0,g,m,h,p);v(n)&&y(c),d.__version=u.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function se(t,n,r){if(n.image.length!==6)return;let c=re(t,n),l=n.source;i.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let u=a.get(l);if(l.version!==u.__version||c===!0){i.activeTexture(e.TEXTURE0+r);let t=We.getPrimaries(We.workingColorSpace),a=n.colorSpace===``?null:We.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===a?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=_(n.image[e],!0,o.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=ve(n,m[e]);let h=m[0],g=s.convert(n.format,n.colorSpace),b=s.convert(n.type),S=x(n.internalFormat,g,b,n.colorSpace),C=n.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=w(n,h);N(e.TEXTURE_CUBE_MAP,n);let O;if(f){C&&T&&i.texStorage2D(e.TEXTURE_CUBE_MAP,D,S,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let a=O[r];n.format===1023?C?E&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,b,a.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,a.width,a.height,0,g,b,a.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?E&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,a.width,a.height,0,a.data)}}}else{if(O=n.mipmaps,C&&T){O.length>0&&D++;let t=ye(m[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,D,S,t.width,t.height)}for(let t=0;t<6;t++)if(p){C?E&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,b,m[t].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,m[t].width,m[t].height,0,g,b,m[t].data);for(let n=0;n<O.length;n++){let r=O[n].image[t].image;C?E&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,b,r.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,S,r.width,r.height,0,g,b,r.data)}}else{C?E&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,b,m[t]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,g,b,m[t]);for(let n=0;n<O.length;n++){let r=O[n];C?E&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,b,r.image[t]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,S,g,b,r.image[t])}}}v(n)&&y(e.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ce(t,n,r,o,c,u){let d=s.convert(r.format,r.colorSpace),f=s.convert(r.type),p=x(r.internalFormat,d,f,r.colorSpace),m=a.get(n),h=a.get(r);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>u),r=Math.max(1,n.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?i.texImage3D(c,u,p,t,r,n.depth,0,d,f,null):i.texImage2D(c,u,p,t,r,0,d,f,null)}i.bindFramebuffer(e.FRAMEBUFFER,t),ge(n)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,c,h.__webglTexture,0,he(n)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,c,h.__webglTexture,u),i.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=S(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=he(n);ge(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),u=x(a.internalFormat,o,c,a.colorSpace),d=he(n);r&&ge(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):ge(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,n){if(n&&n.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(i.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let r=a.get(n.depthTexture);r.__renderTarget=n,r.__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),ee(n.depthTexture,0);let o=r.__webglTexture,s=he(n);if(n.depthTexture.format===1026)ge(n)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(n.depthTexture.format===1027)ge(n)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function fe(t){let n=a.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?de(n.__webglFramebuffer[0],t):de(n.__webglFramebuffer,t)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(i.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),le(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?i.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),le(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}let pe=[],me=[];function he(e){return Math.min(o.maxSamples,e.samples)}function ge(e){let t=a.get(e);return e.samples>0&&n.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function _e(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(We.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=A;return e>=o.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+o.maxTextures),A+=1,e},this.resetTextureUnits=function(){A=0},this.setTexture2D=ee,this.setTexture2DArray=function(t,n){let r=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?oe(r,t,n):i.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n)},this.setTexture3D=function(t,n){let r=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?oe(r,t,n):i.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=function(t,n){let r=a.get(t);t.version>0&&r.__version!==t.version?se(r,t,n):i.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)},this.rebindTextures=function(t,n,r){let i=a.get(t);n!==void 0&&ce(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&fe(t)},this.setupRenderTarget=function(t){let n=t.texture,r=a.get(t),o=a.get(n);t.addEventListener(`dispose`,E);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=n.version,c.memory.textures++),u){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=a.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&ge(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let i=l[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let a=s.convert(i.format,i.colorSpace),o=s.convert(i.type),c=x(i.internalFormat,a,o,i.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),le(r.__webglDepthRenderbuffer,t,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){i.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),N(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)ce(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);v(n)&&y(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=a.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(c,s.__webglTexture),N(c,o),ce(r.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,c,0),v(o)&&y(c)}i.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(a,o.__webglTexture),N(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else ce(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);v(n)&&y(a),i.unbindTexture()}t.depthBuffer&&fe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(v(r)){let t=b(e),n=a.get(r).__webglTexture;i.bindTexture(t,n),y(t),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let n=t.textures,r=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=a.get(t),d=n.length>1;if(d)for(let t=0;t<n.length;t++)i.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let i=0;i<n.length;i++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[i]);let t=a.get(n[i]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,o,0,0,r,o,s,e.NEAREST),u===!0&&(pe.length=0,me.length=0,pe.push(e.COLOR_ATTACHMENT0+i),t.depthBuffer&&t.resolveDepthBuffer===!1&&(pe.push(c),me.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,me)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pe))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<n.length;t++){i.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let r=a.get(n[t]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ge}function va(e,t){function n(n,r=``){let i,a=We.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ya=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ba=`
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

}`,xa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pe(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new et({vertexShader:ya,fragmentShader:ba,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sa=class extends ce{constructor(e,t){super();let n=this,i=null,a=1,o=null,s=`local-floor`,c=1,u=null,d=null,p=null,h=null,g=null,v=null,y=typeof XRWebGLBinding<`u`,b=new xa,x={},S=t.getContextAttributes(),C=null,w=null,T=[],D=[],O=new r,k=null,A=new at;A.viewport=new ie;let j=new at;j.viewport=new ie;let ee=[A,j],M=new tt,te=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new E,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new E,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new E,T[e]=t),t.getHandSpace()};function N(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){i.removeEventListener(`select`,N),i.removeEventListener(`selectstart`,N),i.removeEventListener(`selectend`,N),i.removeEventListener(`squeeze`,N),i.removeEventListener(`squeezestart`,N),i.removeEventListener(`squeezeend`,N),i.removeEventListener(`end`,re),i.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<T.length;e++){let t=D[e];t!==null&&(D[e]=null,T[e].disconnect(t))}te=null,ne=null,b.reset();for(let e in x)delete x[e];e.setRenderTarget(C),g=null,h=null,p=null,i=null,w=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return h===null?g:h},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(r){if(i=r,i!==null){if(C=e.getRenderTarget(),i.addEventListener(`select`,N),i.addEventListener(`selectstart`,N),i.addEventListener(`selectend`,N),i.addEventListener(`squeeze`,N),i.addEventListener(`squeezestart`,N),i.addEventListener(`squeezeend`,N),i.addEventListener(`end`,re),i.addEventListener(`inputsourceschange`,ae),S.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,r=null,o=null;S.depth&&(o=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=S.stencil?ue:f,r=S.stencil?Yt:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:a};p=this.getBinding(),h=p.createProjectionLayer(s),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new _(h.textureWidth,h.textureHeight,{format:l,type:xe,depthTexture:new mt(h.textureWidth,h.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let n={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new _(g.framebufferWidth,g.framebufferHeight,{format:l,type:xe,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await i.requestReferenceSpace(s),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}let oe=new L,se=new L;function ce(e,t,n){oe.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=oe.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),M.near=j.near=A.near=t,M.far=j.far=A.far=n,(te!==M.near||ne!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),te=M.near,ne=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&3,j.layers.mask=M.layers.mask&5;let r=e.parent,a=M.cameras;le(M,r);for(let e=0;e<a.length;e++)le(a[e],r);a.length===2?ce(M,A,j):M.projectionMatrix.copy(A.projectionMatrix),de(e,M,r)};function de(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(h!==null||g!==null)return c},this.setFoveation=function(e){c=e,h!==null&&(h.fixedFoveation=e),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(M)},this.getCameraTexture=function(e){return x[e]};let fe=null;function me(t,r){if(d=r.getViewerPose(u||o),v=r,d!==null){let t=d.views;g!==null&&(e.setRenderTargetFramebuffer(w,g.framebuffer),e.setRenderTarget(w));let r=!1;t.length!==M.cameras.length&&(M.cameras.length=0,r=!0);for(let n=0;n<t.length;n++){let i=t[n],a=null;if(g!==null)a=g.getViewport(i);else{let t=p.getViewSubImage(h,i);a=t.viewport,n===0&&(e.setRenderTargetTextures(w,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(w))}let o=ee[n];o===void 0&&(o=new at,o.layers.enable(n),o.viewport=new ie,ee[n]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),r===!0&&M.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&y){p=n.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),p=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=x[n];e||(e=new pe,x[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=D[e],n=T[e];t!==null&&n!==void 0&&n.update(t,r,u||o)}fe&&fe(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),v=null}let he=new Tn;he.setAnimationLoop(me),this.setAnimationLoop=function(e){fe=e},this.dispose=function(){}}},Ca=new ae,wa=new ct;function Ta(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,we(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Ca.copy(o),Ca.x*=-1,Ca.y*=-1,Ca.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Ca.y*=-1,Ca.z*=-1),e.envMapRotation.value.setFromMatrix4(wa.makeRotationFromEuler(Ca)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ea(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Da=class{constructor(e={}){let{canvas:t=o(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),h=new Int32Array(4),g=null,v=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=_t;let T=0,E=0,D=null,O=-1,k=null,A=new ie,j=new ie,M=null,te=new rn(0),ne=0,N=t.width,re=t.height,ae=1,oe=null,ce=null,le=new ie(0,0,N,re),ue=new ie(0,0,N,re),de=!1,fe=new ve,pe=!1,me=!1,ge=new ct,_e=new L,ye=new ie,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function Se(){return D===null?ae:1}let F=n;function Ce(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Ze,!1),t.addEventListener(`webglcontextrestored`,Qe,!1),t.addEventListener(`webglcontextcreationerror`,$e,!1),F===null){let t=`webgl2`;if(F=Ce(t,e),F===null)throw Ce(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let we,Te,I,Ee,De,Oe,ke,Ae,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,Ge,Ke,qe,Je;function Ye(){we=new or(F),we.init(),Ke=new va(F,we),Te=new Fn(F,we,e,Ke),I=new ga(F,we),Te.reversedDepthBuffer&&f&&I.buffers.depth.setReversed(!0),Ee=new lr(F),De=new ea,Oe=new _a(F,we,I,De,Te,Ke,Ee),ke=new Ln(S),Ae=new ar(S),Me=new En(F),qe=new Nn(F,Me),Ne=new sr(F,Me,Ee,qe),Pe=new dr(F,Ne,Me,Ee),He=new ur(F,Te,Oe),ze=new In(De),Fe=new $i(S,ke,Ae,we,Te,qe,ze),Ie=new Ta(S,De),Le=new ia,Re=new da(we),Ve=new Mn(S,ke,Ae,I,Pe,p,c),Be=new ma(S,Pe,Te),Je=new Ea(F,Ee,Te,I),Ue=new Pn(F,we,Ee),Ge=new cr(F,we,Ee),Ee.programs=Fe.programs,S.capabilities=Te,S.extensions=we,S.properties=De,S.renderLists=Le,S.shadowMap=Be,S.state=I,S.info=Ee}Ye();let Xe=new Sa(S,F);this.xr=Xe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(e){e!==void 0&&(ae=e,this.setSize(N,re,!1))},this.getSize=function(e){return e.set(N,re)},this.setSize=function(e,n,r=!0){Xe.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(N=e,re=n,t.width=Math.floor(e*ae),t.height=Math.floor(n*ae),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(N*ae,re*ae).floor()},this.setDrawingBufferSize=function(e,n,r){N=e,re=n,ae=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(A)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),I.viewport(A.copy(le).multiplyScalar(ae).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),I.scissor(j.copy(ue).multiplyScalar(ae).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){I.setScissorTest(de=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(D!==null){let t=D.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=D.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Ve.getClearColor(),r=Ve.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(m[0]=i,m[1]=a,m[2]=o,m[3]=r,F.clearBufferuiv(F.COLOR,0,m)):(h[0]=i,h[1]=a,h[2]=o,h[3]=r,F.clearBufferiv(F.COLOR,0,h))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ze,!1),t.removeEventListener(`webglcontextrestored`,Qe,!1),t.removeEventListener(`webglcontextcreationerror`,$e,!1),Ve.dispose(),Le.dispose(),Re.dispose(),De.dispose(),ke.dispose(),Ae.dispose(),Pe.dispose(),qe.dispose(),Je.dispose(),Fe.dispose(),Xe.dispose(),Xe.removeEventListener(`sessionstart`,ot),Xe.removeEventListener(`sessionend`,st),lt.stop()};function Ze(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function Qe(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=Ee.autoReset,t=Be.enabled,n=Be.autoUpdate,r=Be.needsUpdate,i=Be.type;Ye(),Ee.autoReset=e,Be.enabled=t,Be.autoUpdate=n,Be.needsUpdate=r,Be.type=i}function $e(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function et(e){let t=e.target;t.removeEventListener(`dispose`,et),tt(t)}function tt(e){nt(e),De.remove(e)}function nt(e){let t=De.get(e).programs;t!==void 0&&(t.forEach(function(e){Fe.releaseProgram(e)}),e.isShaderMaterial&&Fe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=yt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ne.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;qe.setup(i,r,s,n,c);let h,g=Ue;if(c!==null&&(h=Me.get(c),g=Ge,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Se()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)ee(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Me.get(c).bytesPerElement:1,o=De.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function rt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ht(e,t,n),e.side=0,e.needsUpdate=!0,ht(e,t,n),e.side=2):ht(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),v=Re.get(n),v.init(t),x.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];rt(a,n,e),r.add(a)}else rt(t,n,e),r.add(t)}}),v=x.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){De.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let it=null;function at(e){it&&it(e)}function ot(){lt.stop()}function st(){lt.start()}let lt=new Tn;lt.setAnimationLoop(at),typeof self<`u`&&lt.setContext(self),this.setAnimationLoop=function(e){it=e,Xe.setAnimationLoop(e),e===null?lt.stop():lt.start()},Xe.addEventListener(`sessionstart`,ot),Xe.addEventListener(`sessionend`,st),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(t),t=Xe.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,D),v=Re.get(e,x.length),v.init(t),x.push(v),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),fe.setFromProjectionMatrix(ge,se,t.reversedDepth),me=this.localClippingEnabled,pe=ze.init(this.clippingPlanes,me),g=Le.get(e,y.length),g.init(),y.push(g),Xe.enabled===!0&&Xe.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&ut(e,t,-1/0,S.sortObjects)}ut(e,t,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(oe,ce),P=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,P&&Ve.addToRenderList(g,e),this.info.render.frame++,pe===!0&&ze.beginShadows();let n=v.state.shadowsArray;Be.render(n,e,t),pe===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=g.opaque,i=g.transmissive;if(v.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)ft(r,i,e,n[t]);P&&Ve.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];dt(g,e,r,r.viewport)}}else i.length>0&&ft(r,i,e,t),P&&Ve.render(e),dt(g,e,t);D!==null&&E===0&&(Oe.updateMultisampleRenderTarget(D),Oe.updateRenderTargetMipmap(D)),e.isScene===!0&&e.onAfterRender(S,e,t),qe.resetDefaultState(),O=-1,k=null,x.pop(),x.length>0?(v=x[x.length-1],pe===!0&&ze.setGlobalState(S.clippingPlanes,v.state.camera)):v=null,y.pop(),g=y.length>0?y[y.length-1]:null};function ut(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||fe.intersectsSprite(e)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let t=Pe.update(e),i=e.material;i.visible&&g.push(e,t,i,n,ye.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||fe.intersectsObject(e))){let t=Pe.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ye.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&g.push(e,t,s,n,ye.z,o)}}else i.visible&&g.push(e,t,i,n,ye.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ut(i[e],t,n,r)}function dt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;v.setupLightsView(n),pe===!0&&ze.setGlobalState(S.clippingPlanes,n),r&&I.viewport(A.copy(r)),i.length>0&&pt(i,t,n),a.length>0&&pt(a,t,n),o.length>0&&pt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function ft(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[r.id]===void 0&&(v.state.transmissionRenderTarget[r.id]=new _(1,1,{generateMipmaps:!0,type:we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`)?w:xe,minFilter:je,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let a=v.state.transmissionRenderTarget[r.id],o=r.viewport||A;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget(),c=S.getActiveCubeFace(),l=S.getActiveMipmapLevel();S.setRenderTarget(a),S.getClearColor(te),ne=S.getClearAlpha(),ne<1&&S.setClearColor(0xffffff,.5),S.clear(),P&&Ve.render(n);let u=S.toneMapping;S.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),v.setupLightsView(r),pe===!0&&ze.setGlobalState(S.clippingPlanes,r),pt(e,n,r),Oe.updateMultisampleRenderTarget(a),Oe.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,mt(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(Oe.updateMultisampleRenderTarget(a),Oe.updateRenderTargetMipmap(a))}S.setRenderTarget(s,c,l),S.setClearColor(te,ne),d!==void 0&&(r.viewport=d),S.toneMapping=u}function pt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&mt(o,t,n,s,l,c)}}function mt(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function ht(e,t,n){t.isScene!==!0&&(t=be);let r=De.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=Fe.getParameters(e,i.state,a,t,n),c=Fe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?Ae:ke).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,et),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return vt(e,s),u}else s.uniforms=Fe.getUniforms(e),e.onBeforeCompile(s,S),u=Fe.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=ze.uniform),vt(e,s),r.needsLights=xt(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function gt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=vi.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function vt(e,t){let n=De.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function yt(e,t,n,r,i){t.isScene!==!0&&(t=be),Oe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:he,c=(r.isMeshStandardMaterial?Ae:ke).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=De.get(r),y=v.state.lights;if(pe===!0&&(me===!0||e!==k)){let t=e===k&&r.id===O;ze.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==y.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==ze.numPlanes||_.numIntersection!==ze.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=ht(r,t,i));let C=!1,w=!1,T=!1,E=x.getUniforms(),A=_.uniforms;if(I.useProgram(x.program)&&(C=!0,w=!0,T=!0),r.id!==O&&(O=r.id,w=!0),C||k!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,_e.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),k!==e&&(k=e,w=!0,T=!0)}if(i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,Oe))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,Oe),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,Oe),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,Oe));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&He.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),w&&(E.setValue(F,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&bt(A,T),a&&r.fog===!0&&Ie.refreshFogUniforms(A,a),Ie.refreshMaterialUniforms(A,r,ae,re,v.state.transmissionRenderTarget[e.id]),vi.upload(F,gt(_),A,Oe)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(vi.upload(F,gt(_),A,Oe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Je.update(n,x),Je.bind(n,x)}}return x}function bt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function xt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(e,t,n){let r=De.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),De.get(e.texture).__webglTexture=t,De.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=De.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let St=F.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){D=e,T=t,E=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=De.get(e);if(s.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(F.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)Oe.setupRenderTarget(e);else if(s.__hasExternalTextures)Oe.rebindTextures(e,De.get(e.texture).__webglTexture,De.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&De.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Oe.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=De.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&Oe.useMultisampledRTT(e)===!1?De.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,A.copy(e.viewport),j.copy(e.scissor),M=e.scissorTest}else A.copy(le).multiplyScalar(ae).floor(),j.copy(ue).multiplyScalar(ae).floor(),M=de;if(n!==0&&(i=St),I.bindFramebuffer(F.FRAMEBUFFER,i)&&r&&I.drawBuffers(e,i),I.viewport(A),I.scissor(j),I.setScissorTest(M),a){let r=De.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=De.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=De.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}O=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=De.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!Te.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Te.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s),F.readPixels(t,n,r,i,Ke.convert(c),Ke.convert(l),a))}finally{let e=D===null?null:De.get(D).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=De.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!Te.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Te.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,d),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s),F.readPixels(t,n,r,i,Ke.convert(l),Ke.convert(u),0);let f=D===null?null:De.get(D).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,f);let p=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await b(F,p,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,d),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.deleteBuffer(d),F.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Oe.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()};let Ct=F.createFramebuffer(),wt=F.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(ee(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ke.convert(t.format),_=Ke.convert(t.type),v;t.isData3DTexture?(Oe.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Oe.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Oe.setTexture2D(t,0),v=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(F.UNPACK_ROW_LENGTH),b=F.getParameter(F.UNPACK_IMAGE_HEIGHT),x=F.getParameter(F.UNPACK_SKIP_PIXELS),S=F.getParameter(F.UNPACK_SKIP_ROWS),C=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,l),F.pixelStorei(F.UNPACK_SKIP_ROWS,u),F.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=De.get(e),r=De.get(t),h=De.get(n.__renderTarget),g=De.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,o,s,f,p,o,s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||De.has(e)){let n=De.get(e),r=De.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,Ct),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,wt);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,o,s,f,p,o,s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(F.UNPACK_ROW_LENGTH,y),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(F.UNPACK_SKIP_PIXELS,x),F.pixelStorei(F.UNPACK_SKIP_ROWS,S),F.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){De.get(e).__webglFramebuffer===void 0&&Oe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Oe.setTextureCube(e,0):e.isData3DTexture?Oe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Oe.setTexture2DArray(e,0):Oe.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){T=0,E=0,D=null,I.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return se}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}},Oa=[`pattern`,`surfaceRefinement`,`surfaceMaxEdge`,`surfaceOmitFlat`,`surfaceSeamAngle`,`surfaceMergeRuns`,`surfaceCoarsen`,`surfaceImproveTriangles`,`surfaceCollapseLength`,`surfaceCollapseCreaseAngle`,`surfaceTargetEdge`],ka=new Set([...Oa,`thickness`,`thicknessEnd`,`gradient`,`shell`,`shellCoverage`,`regions`,`cell`,`cellEnd`,`anchor`,`rotationZ`,`phase`,`quality`,`sampleSpacing`,`mesher`,`meshTolerance`,`meshMinFeature`,`voidProbeDiameter`,`removeLoosePieces`,`sharpEdges`]);function Aa(e){let{diameter:t,endDiameter:n,joints:r,quality:i,sampleSpacing:a,...o}=e;return JSON.stringify(o)}function ja(e,t){if(t){let{diameter:t,endDiameter:n,...r}=e;return t!==n||e.joints||e.diameterOverride?void 0:{key:JSON.stringify(r),radius:t/2}}if(!(!Ut(e.pattern)||e.shell||e.regions?.length||e.gradient!==`none`||Object.keys(e).some(e=>!ka.has(e))||!Number.isFinite(e.thickness)||e.thickness<=0))return{key:JSON.stringify(e,Oa),radius:e.thickness/2}}function Ma(e,t=()=>null,n=()=>null,r=()=>null){let i=new Map,a,o,s,c;function l(){i.clear(),a?.cancel(),a=o=s=c=void 0}function u(e){if(i.get(`preview-field`)?.data.graph&&i.delete(`preview-field`),i.get(`preview-graph`)&&i.get(`preview-graph`).data.key!==e?.geometry&&i.delete(`preview-graph`),!a?.graph||e?.geometry&&a.geometry===e.geometry)return;let t=a.distances;e&&t&&t.key===e.key&&e.radius<=2*t.radius||(a.cancel(),a=void 0,h())}function d(e,t){return o?.part===e&&o.reach>=t?o.grid:void 0}function f(e,t){if(c?.part===e&&c.key===t)return c.graph}function p(e,t){if(t&&s?.part===e&&s.key===t.key&&t.radius<=s.maxRadius)return s.grid}async function m(e,t){if(!e)throw Error(`The Formula view's grids come from the Rust engine, which this copy of the app does not have.`);e=Object.assign(e,t),a=e;let n=await e.promise;if(a===e){if(n.status!==`built`)throw Error(n.message.replace(/^The native engine/,`The Rust engine`));return n}}async function h(){if(a||!i.size)return;let{data:l,done:u}=i.values().next().value,{type:g,part:_,reach:v}=l;i.delete(g);let y=g===`preview-part-distance`,b=g===`preview-graph`,x=y?d(_,v):b?f(_,l.key):p(_,l.distances);if(x)return u(x),h();let S;try{let e=Cn(wn(_),l.finest);if(g===`preview-field`&&!l.graph&&!l.distances){let t=await m(S=n(l.settings,_,e));t&&u({values:t.positions,plan:e});return}let i;if(b||l.graph){let e=await m(S=r(l.settings,_),{graph:!0,distances:l.distances,geometry:b?l.key:void 0});if(!e)return;let{nodes:t,beams:n,diameters:a}=e.stats.graph;if(i={nodes:t,beams:n,diameters:a??void 0},b){c={part:_,key:l.key,graph:i},u(i);return}}let a=y?{kind:`part`,plan:e,reach:v}:{kind:l.distances?`distances`:`field`,plan:e,...i?{graph:i}:{}},d=await m(S=t(y?{}:l.settings,_,a),{graph:!!i,distances:l.distances});if(!d)return;let f={values:d.positions,plan:e};l.distances&&(f.distances=!0,s={part:_,key:l.distances.key,maxRadius:2*l.distances.radius,grid:f}),y&&(o={part:_,reach:v,grid:f}),u(f)}catch(t){if(S&&a!==S)return;e(t)}finally{S&&a!==S||(a=void 0,h())}}return{reset:l,cancelGraph:u,gridFor:d,graphFor:p,geometryFor:f,queue(e,t){i.set(e.type,{data:e,done:t}),h()}}}var Na=[{id:`model`,label:`Model`},{id:`design`,label:`Design`},{id:`analyze`,label:`Analyze`},{id:`output`,label:`Output`}],Pa=new Map,Fa=new Set;function Ia(e){if(!e?.id||!e.label)throw Error(`A panel needs an id and a label.`);if(e.group&&!Na.some(t=>t.id===e.group))throw Error(`Unknown panel group ${e.group}.`);Pa.set(e.id,{group:`design`,order:100,title:e.label,...e});for(let e of Fa)e()}function La(){let e=e=>Na.findIndex(t=>t.id===e);return[...Pa.values()].sort((t,n)=>e(t.group)-e(n.group)||t.order-n.order)}function Ra(e){return Pa.get(e)}function za(e){Fa.add(e)}var Ba={openPanel:null,showInspectorTab:null};function Va(e){Object.assign(Ba,e)}function Ha(e){Ba.openPanel?.(e)}function Ua(e){Ba.showInspectorTab?.(e)}for(let e of[{id:`part`,label:`Part`,title:`Part`,group:`model`,order:10,icon:`cube`,hint:`Source geometry and units`},{id:`geometry`,view:`geometry`,label:`Lattice`,title:`Lattice`,group:`design`,order:10,icon:`lattice`,hint:`Type, size and cell geometry`},{id:`placement`,view:`placement`,label:`Placement`,title:`Placement`,group:`design`,order:20,icon:`placement`,hint:`Layout, spacing, rotation and phase`},{id:`variation`,view:`variation`,label:`Fields`,title:`Fields and grading`,group:`design`,order:30,icon:`variation`,hint:`Vary thickness, spacing or level across the part`},{id:`regions`,view:`regions`,label:`Regions`,title:`Shell and regions`,group:`design`,order:40,icon:`regions`,hint:`Outer shell, fill, preserve and exclude`},{id:`analysis`,view:`analysis`,label:`Analysis`,title:`Analysis`,group:`analyze`,order:10,icon:`analysis`,hint:`Density targets, field probe and slices`},{id:`tools`,view:`tools`,label:`Tools`,title:`Tools`,group:`output`,order:10,icon:`tools`,hint:`Quad skins, volume warp, presets and sweeps`}])Ia(e);var Wa=e=>document.getElementById(e),Ga={lattice:`<path d="M4 4h16v16H4z"/><path d="M4 4l16 16M20 4 4 20M12 4v16M4 12h16" opacity=".55"/>`,cube:`<path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>`,open:`<path d="M3.5 7.5V18a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5V9a1.5 1.5 0 0 0-1.5-1.5h-7L10 5H5A1.5 1.5 0 0 0 3.5 6.5z"/><path d="M12 16.5v-6M9.5 13 12 10.5 14.5 13"/>`,save:`<path d="M5 3.5h11l3.5 3.5v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5z"/><path d="M7.5 3.5v5h8v-5M7.5 20.5v-6.5h9v6.5"/>`,undo:`<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>`,redo:`<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>`,help:`<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2.2-2.4 3.7M12 17.2v.1"/>`,"panel-left":`<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/>`,"panel-right":`<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M14.5 4.5v15"/>`,play:`<path d="M7 4.8v14.4L19 12z"/>`,fit:`<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`,projection:`<path d="M4 8h16M4 16h16"/><path d="M4 8v8M20 8v8" stroke-dasharray="2 2"/>`,measure:`<path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>`,wire:`<path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l16 9.2M20 7.4 4 16.6M12 2.8v18.4"/>`,download:`<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4.5 19.5h15"/>`,info:`<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.1"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,geometry:`<path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>`,placement:`<path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>`,variation:`<path d="M3 18c3-0 4-12 9-12s6 12 9 12"/><path d="M3 21h18"/>`,regions:`<rect x="3.5" y="3.5" width="11" height="11" rx="1.5"/><rect x="9.5" y="9.5" width="11" height="11" rx="1.5" stroke-dasharray="2.4 2"/>`,analysis:`<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>`,tools:`<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 1-2-2z"/>`};function Ka(e){let t=Ga[e];return t?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`:``}for(let e of document.querySelectorAll(`[data-icon]`))e.innerHTML=Ka(e.dataset.icon);if(/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent))for(let e of document.querySelectorAll(`kbd`))e.textContent.startsWith(`Ctrl`)&&(e.textContent=e.textContent.replace(`Ctrl`,`⌘`));var qa=Wa(`settings-view`),Ja=Wa(`panel-rail`),Ya=Wa(`sidebar`),Xa=`simplicit.ui.panel`,Za=null;try{Za=localStorage.getItem(Xa)}catch{}Za||=`script`;var Qa=Ya?.dataset.panel||`geometry`;function $a(){if(Za&&Ra(Za)){let e=Ra(Za);Za=null,Qa=e.id,e.view&&qa.value!==e.view&&(qa.value=e.view,qa.dispatchEvent(new Event(`change`)))}Ja.replaceChildren();let e=null;for(let t of La()){e!==null&&t.group!==e&&Ja.append(Object.assign(document.createElement(`span`),{className:`rail-gap`})),e=t.group;let n=document.createElement(`button`);n.type=`button`,n.className=`rail-button`,n.dataset.panelTab=t.id,t.view&&(n.dataset.viewTab=t.view),n.innerHTML=`${Ga[t.icon]?Ka(t.icon):`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${t.icon??``}</svg>`}<span>${t.label}</span>`,n.addEventListener(`click`,()=>eo(t.id)),Ja.append(n)}to()}function eo(e){let t=Ra(e),n=Ja.querySelector(`[data-panel-tab="${e}"]`);if(t&&!n?.disabled){Qa=e,Za=null;try{localStorage.setItem(Xa,e)}catch{}Wa(`app`).classList.contains(`hide-sidebar`)&&ho(`sidebar`,!0),t.view&&qa.value!==t.view&&(qa.value=t.view,qa.dispatchEvent(new Event(`change`))),to(),Wa(`sidebar-scroll`).scrollTop=0}}function to(){let e=Ra(Qa);(!e||e.view&&e.view!==qa.value)&&(e=La().find(e=>e.view===qa.value)??Ra(`geometry`),Qa=e.id),Ya.dataset.panel=Qa;for(let e of Ja.querySelectorAll(`.rail-button`)){let t=Ra(e.dataset.panelTab),n=t.view&&[...qa.options].find(e=>e.value===t.view),r=t.id===Qa;e.disabled=!!n?.disabled||(t.available?!t.available():!1),e.title=e.disabled?`${t.title} does not apply to this lattice type`:`${t.title}${t.hint?` · `+t.hint:``}`,e.classList.toggle(`active`,r),e.setAttribute(`aria-current`,r?`page`:`false`)}for(let e of document.querySelectorAll(`[data-panel-pane]`))e.classList.toggle(`is-off`,e.dataset.panelPane!==Qa);for(let t of[`lattice-core`,`settings-card`])Wa(t).classList.toggle(`is-off`,!e.view);Wa(`panel-title`).textContent=e.title,Wa(`panel-hint`).textContent=e.hint??``;let t=[...Wa(`settings-panel`).querySelectorAll(`:scope > [data-lattice-view]`)].some(e=>!e.hidden);Wa(`empty-tab`).hidden=t||!e.view}qa&&Ja&&(Ja.addEventListener(`keydown`,e=>{if(![`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key))return;let t=[...Ja.querySelectorAll(`.rail-button`)].filter(e=>!e.disabled),n=t.indexOf(document.activeElement);if(n<0)return;e.preventDefault();let r=e.key===`Home`?0:e.key===`End`?t.length-1:(n+(e.key===`ArrowDown`?1:-1)+t.length)%t.length;t[r].focus(),t[r].click()}),qa.addEventListener(`settings-view-sync`,to),Va({openPanel:eo,showInspectorTab:ro}),za($a),$a());var no=`simplicit.ui.inspector-tab`;function ro(e){let t=[...document.querySelectorAll(`[data-inspector-tab]`)];if(t.some(t=>t.dataset.inspectorTab===e)){for(let n of t){let t=n.dataset.inspectorTab===e;n.setAttribute(`aria-selected`,String(t)),n.tabIndex=t?0:-1,Wa(n.getAttribute(`aria-controls`))?.classList.toggle(`is-off`,!t)}Wa(`inspector`).dataset.tab=e,Wa(`app`).classList.contains(`hide-inspector`)&&ho(`inspector`,!0);try{localStorage.setItem(no,e)}catch{}}}for(let e of document.querySelectorAll(`[data-inspector-tab]`))e.addEventListener(`click`,()=>ro(e.dataset.inspectorTab)),e.addEventListener(`keydown`,t=>{if(![`ArrowLeft`,`ArrowRight`].includes(t.key))return;let n=[...document.querySelectorAll(`[data-inspector-tab]`)],r=n[(n.indexOf(e)+(t.key===`ArrowRight`?1:n.length-1))%n.length];r.focus(),r.click()});{let e=null;try{e=localStorage.getItem(no)}catch{}ro(e||`step`)}var io=Wa(`model-dimensions`),ao=()=>{Wa(`doc-dims`).textContent=io.textContent};new MutationObserver(ao).observe(io,{childList:!0,characterData:!0,subtree:!0}),ao();for(let e of document.querySelectorAll(`.sidebar .field > small`)){let t=e.parentElement.querySelector(`:scope > span:first-child`);if(!t)continue;let n=document.createElement(`span`);n.className=`tip`,n.textContent=`i`,n.title=e.textContent.trim(),n.setAttribute(`aria-hidden`,`true`),t.append(n),e.classList.add(`sr-only`)}var oo=Wa(`file-input`),so=()=>Wa(`dropzone`).getAttribute(`aria-disabled`)===`true`||oo.disabled||!Wa(`legacy-controls`)||Wa(`legacy-controls`).hidden;function co(e){if(!e||so())return;let t=new DataTransfer;t.items.add(e),oo.files=t.files,oo.dispatchEvent(new Event(`change`,{bubbles:!0}))}Wa(`open-button`)?.addEventListener(`click`,()=>{so()||oo.click()});var lo=document.querySelector(`.stage`),uo=Wa(`drop-overlay`),fo=0,po=e=>[...e.dataTransfer?.types??[]].includes(`Files`);lo?.addEventListener(`dragenter`,e=>{po(e)&&!so()&&(fo++,uo.hidden=!1)}),lo?.addEventListener(`dragleave`,()=>{--fo<=0&&(fo=0,uo.hidden=!0)}),lo?.addEventListener(`drop`,e=>{fo=0,uo.hidden=!0,po(e)&&(e.preventDefault(),co(e.dataTransfer.files[0]))});var mo=Wa(`app`);function ho(e,t){mo.classList.toggle(`hide-${e}`,!t),Wa(`toggle-${e}`).setAttribute(`aria-pressed`,String(t));try{localStorage.setItem(`simplicit.ui.${e}`,t?`shown`:`hidden`)}catch{}}for(let e of[`sidebar`,`inspector`]){let t=null;try{t=localStorage.getItem(`simplicit.ui.${e}`)}catch{}t===`hidden`&&ho(e,!1),Wa(`toggle-${e}`).addEventListener(`click`,()=>ho(e,mo.classList.contains(`hide-${e}`)))}var go=e=>{let t=Wa(e);t&&!t.disabled&&!t.closest(`[hidden]`)&&t.click()},_o=e=>e instanceof HTMLElement&&(e.isContentEditable||e.matches(`input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]), textarea, select`));document.addEventListener(`keydown`,e=>{if(e.defaultPrevented||document.querySelector(`dialog[open]`))return;let t=e.ctrlKey||e.metaKey,n=e.key.toLowerCase(),r=Wa(`legacy-controls`)?.hidden;t&&n===`enter`?(e.preventDefault(),go(r?`fidget-generate`:`generate`)):t&&!e.altKey&&[`o`,`s`,`e`].includes(n)?(e.preventDefault(),n===`o`?Wa(`open-button`).click():go(n===`s`?`save-project`:r?`fidget-export`:`export`)):_o(e.target)||(t&&(n===`z`||n===`y`)?(e.preventDefault(),go(n===`y`||e.shiftKey?`redo-settings`:`undo-settings`)):t||e.altKey||(n===`f`?go(`fit-view`):n===`o`?go(`projection`):n===`m`?go(`measure-tool`):n===`w`?go(`wireframe`):[`1`,`2`,`3`].includes(n)?document.querySelectorAll(`.view-modes [data-view]`)[n-1]?.click():n===`[`?Wa(`toggle-sidebar`).click():n===`]`?Wa(`toggle-inspector`).click():e.key===`?`&&Wa(`help-button`).click()))});var vo=Wa(`legacy-controls`),yo=()=>Wa(`app`).classList.toggle(`fidget-mode`,vo.hidden);new MutationObserver(yo).observe(vo,{attributes:!0,attributeFilter:[`hidden`]}),yo();var bo=class extends Ye{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new v(this.manager);a.setPath(this.path),a.setResponseType(`arraybuffer`),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(n){try{t(i.parse(n))}catch(t){r?r(t):console.error(t),i.manager.itemError(e)}},n,r)}parse(e){function t(e){let t=new DataView(e);if(84+t.getUint32(80,!0)*50===t.byteLength)return!0;let r=[115,111,108,105,100];for(let e=0;e<5;e++)if(n(r,t,e))return!1;return!0}function n(e,t,n){for(let r=0,i=e.length;r<i;r++)if(e[r]!==t.getUint8(n+r))return!1;return!0}function r(e){let t=new DataView(e),n=t.getUint32(80,!0),r,i,a,o=!1,s,c,l,u,d;for(let e=0;e<70;e++)t.getUint32(e,!1)==0x434f4c4f&&t.getUint8(e+4)==82&&t.getUint8(e+5)==61&&(o=!0,s=new Float32Array(n*3*3),c=t.getUint8(e+6)/255,l=t.getUint8(e+7)/255,u=t.getUint8(e+8)/255,d=t.getUint8(e+9)/255);let f=new it,p=new Float32Array(n*3*3),m=new Float32Array(n*3*3),h=new rn;for(let e=0;e<n;e++){let n=84+e*50,d=t.getFloat32(n,!0),f=t.getFloat32(n+4,!0),g=t.getFloat32(n+8,!0);if(o){let e=t.getUint16(n+48,!0);e&32768?(r=c,i=l,a=u):(r=(e&31)/31,i=(e>>5&31)/31,a=(e>>10&31)/31)}for(let c=1;c<=3;c++){let l=n+c*12,u=e*3*3+(c-1)*3;p[u]=t.getFloat32(l,!0),p[u+1]=t.getFloat32(l+4,!0),p[u+2]=t.getFloat32(l+8,!0),m[u]=d,m[u+1]=f,m[u+2]=g,o&&(h.setRGB(r,i,a,_t),s[u]=h.r,s[u+1]=h.g,s[u+2]=h.b)}}return f.setAttribute(`position`,new st(p,3)),f.setAttribute(`normal`,new st(m,3)),o&&(f.setAttribute(`color`,new st(s,3)),f.hasColors=!0,f.alpha=d),f}function i(e){let t=new it,n=/solid([\s\S]*?)endsolid/g,r=/facet([\s\S]*?)endfacet/g,i=/solid\s(.+)/,a=0,o=`[\\s]+([+-]?(?:\\d*)(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)`,s=RegExp(`vertex`+o+o+o,`g`),c=RegExp(`normal`+o+o+o,`g`),l=[],u=[],d=[],f=new L,p,m=0,h=0,g=0;for(;(p=n.exec(e))!==null;){h=g;let e=p[0],n=(p=i.exec(e))===null?``:p[1];for(d.push(n);(p=r.exec(e))!==null;){let e=0,t=0,n=p[0];for(;(p=c.exec(n))!==null;)f.x=parseFloat(p[1]),f.y=parseFloat(p[2]),f.z=parseFloat(p[3]),t++;for(;(p=s.exec(n))!==null;)l.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3])),u.push(f.x,f.y,f.z),e++,g++;t!==1&&console.error(`THREE.STLLoader: Something isn't right with the normal of face number `+a),e!==3&&console.error(`THREE.STLLoader: Something isn't right with the vertices of face number `+a),a++}let o=h,_=g-h;t.userData.groupNames=d,t.addGroup(o,_,m),m++}return t.setAttribute(`position`,new D(l,3)),t.setAttribute(`normal`,new D(u,3)),t}function a(e){return typeof e==`string`?e:new TextDecoder().decode(e)}function o(e){if(typeof e==`string`){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer||t}return e}let s=o(e);return t(s)?r(s):i(a(e))}};function xo(e,t=!1){return e.cylindrical||e.spherical?`Target density requires a Cartesian layout.`:Ut(e.pattern)?`Target density requires a repeating cell.`:e.beamSection?`Leave beams round to solve for a target density; a beam section changes how thickness maps to density.`:e.strutJoints?`Turn off strut joint shaping to solve for a target density; it changes how thickness maps to density.`:e.patternTransition?`Turn off the pattern transition to solve for a target density; the part has two sheets.`:!t&&(e.gradient!==`none`||e.radialThickness||e.tpmsOffsetGrade||e.csvThickness||e.thicknessFields)?`Turn off grading and imported thickness to calibrate a uniform thickness.`:null}function So(e,{graded:t=!1,minThickness:n=.05}={}){let r=xo(e,t);if(r)throw Error(r);let i=e.cellDimensions??[e.cell,e.cell,e.cell],a=Math.min(e.cell,...i),o=a*.999;if(!Number.isFinite(a)||o<n)throw Error(`No valid thickness range. Increase cell size or reduce local thinning.`);let s=(n+o)/2,c=Se({...e,thickness:s,thicknessEnd:s,regions:[],gradient:`none`,cellEnd:e.cell,radialThickness:void 0,tpmsOffsetGrade:void 0,csvThickness:void 0,thicknessFields:void 0,attachment:void 0,rotationZ:0,phase:[0,0,0],anchor:`min`},{min:[0,0,0],max:i}),l=new Float64Array(36**3),u=0;for(let e=0;e<36;e++)for(let t=0;t<36;t++)for(let n=0;n<36;n++)l[u++]=s+2*c((n+.5)*i[0]/36,(t+.5)*i[1]/36,(e+.5)*i[2]/36);return{thresholds:l,minThickness:n,maxThickness:o,resolution:36}}function Co(e,t){let n=xo(e);if(n)throw Error(n);if(!Number.isFinite(t)||t<=0||t>=1)throw Error(`Enter a target density between 0% and 100%.`);let r=e.cellDimensions??[e.cell,e.cell,e.cell],i=Math.min(e.cell,...r),a=(e.regions??[]).filter(e=>e.mode===`thickness`),o=Math.max(0,...a.map(e=>-e.delta)),s=Math.max(.05,o+Math.max(1e-9,o*1e-8)),c=i*.999;if(!Number.isFinite(i)||c<s)throw Error(`No valid thickness range. Increase cell size or reduce local thinning.`);return{minThickness:s,maxThickness:c,baseline:(s+c)/2}}function wo(e,t,n){return Error(`Target is outside the sampled ${e} range of ${(t*100).toFixed(1)}–${(n*100).toFixed(1)}%.`)}function To(e,t,n,r){Jt(t,{...e,thickness:n.thickness,thicknessEnd:n.thickness});let{thresholds:i,resolution:a}=So(e,{minThickness:r});return{...n,closedAxes:Eo(i,a,n.thickness)}}function Eo(e,t,n){let r=[1,t,t*t],i=new Int32Array(e.length);function a(e,n){return Math.floor(e/r[n])%t}return[`X`,`Y`,`Z`].filter((o,s)=>{let c=new Uint8Array(e.length),l=0;for(let t=0;t<e.length;t++)a(t,s)===0&&e[t]>n&&(c[t]=1,i[l++]=t);for(let o=0;o<l;o++){let u=i[o];if(a(u,s)===t-1)return!1;for(let o=0;o<3;o++){let s=a(u,o);for(let a of[-1,1]){if(s+a<0||s+a>=t)continue;let d=u+a*r[o];!c[d]&&e[d]>n&&(c[d]=1,i[l++]=d)}}}return!0})}var Do={X:[1,0,0],Y:[0,1,0],Z:[0,0,1]},Oo=(e,t)=>e.reduce((e,n,r)=>e+n*t[r],0);function ko({min:e,max:t},n){let r=Oo(e.map((e,r)=>n[r]<0?t[r]:e),n),i=Oo(t.map((t,n)=>t-e[n]),n.map(Math.abs));return{at:e=>r+i*e/100,percent:e=>i?Math.max(0,Math.min(100,(e-r)*100/i)):50}}function Ao(e,t,n,r){let i=r?1:-1;return{normal:t.map(e=>i*e),constant:-i*ko(e,t).at(n)}}function jo(e){let t=new L().fromArray(e),n=new L().fromArray(e,3).sub(t).cross(new L().fromArray(e,6).sub(t)).normalize(),r=new L,i=0,a=0;for(let o=0;o<e.length;o+=3)r.fromArray(e,o).sub(t),i=Math.max(i,r.length()),a=Math.max(a,Math.abs(r.dot(n)));if(!n.lengthSq()||a>i*1e-7)throw Error(`Pick a flat STEP face in Part.`);return{axis:n.toArray(),point:t.toArray()}}function Mo(e,t,n,r){let i=e=>document.getElementById(`section-`+e),a=i(`enabled`),o=i(`position`),s=i(`mm`),c=i(`axis`),l=i(`flip`),u=i(`face`),d,f,p,m=()=>Do[c.value]??p,h=()=>ko(d,m()),g=()=>f?0:Oo(t(),m());function _(){if(!d)return;o.disabled=s.disabled=!a.checked;let t=h();s.min=t.at(0)+g(),s.max=t.at(100)+g(),s.value=Number((t.at(o.valueAsNumber)+g()).toFixed(6)),e.section(a.checked,o.valueAsNumber,m(),l.checked)}function v(e){a.checked=!0,o.value=h().percent(Oo(e,m())),_(),o.focus()}function y(){u.hidden=f||!n(),c.value===`Face`&&(c.value=`Z`),_()}e?.watchSectionBounds((e,t)=>{d=e,t===f?_():(f=t,y())});for(let e of[a,o,c,l])e.addEventListener(`input`,_);return s.addEventListener(`change`,()=>{Number.isFinite(s.valueAsNumber)&&(o.value=h().percent(s.valueAsNumber-g())),_()}),u.addEventListener(`click`,()=>{try{let e=jo(n());p=e.axis,c.value=`Face`,v(e.point)}catch(e){r(e.message,!0)}}),{through:v,faceChanged:y}}var No={fill:7719679,preserve:0x9fea7a,exclude:0xff937b,reinforce:0xffd175,thickness:0xd2a9ff};function Po({shape:e,positions:t,size:n}){let r;e===`mesh`?r=new it().setAttribute(`position`,new st(Float32Array.from(t),3)):e===`sphere`?r=new ot(n[0]/2,16,12):e===`cylinder`?(r=new u(n[0]/2,n[0]/2,n[1],24),r.rotateX(Math.PI/2)):r=new xt(...n);let i=e===`sphere`?new ne(r):new ft(r,1);r.dispose();let a=new A(i,new Mt({depthTest:!1}));return a.renderOrder=2,a}function Fo(e,t,n,r){let i=new Map;for(let t of e.children){let e=t.userData.outline;i.has(e)||i.set(e,[]),i.get(e).push(t)}let a=ge(t);n&&t.forEach((t,o)=>{let{shape:s,center:c,size:l,mode:u}=t;if(s!==`mesh`&&(!c.every(Number.isFinite)||!l.every(e=>Number.isFinite(e)&&e>0)))return;let d=JSON.stringify([s,s===`mesh`?a[o].positions:l]),f=i.get(d)?.pop();f||(f=Po(t),f.userData.outline=d,e.add(f)),f.material.color.setHex(No[u]??0xffffff),f.material.clippingPlanes=r?[r]:[],s!==`mesh`&&f.position.fromArray(c.map((e,t)=>e+(n.min[t]+n.max[t])/2))});for(let t of i.values())for(let n of t)e.remove(n),n.geometry.dispose(),n.material.dispose()}var Io={type:`change`},Lo={type:`start`},Ro={type:`end`},zo=new Ct,Bo=new nt,Vo=Math.cos(70*St.DEG2RAD),Ho=new L,Uo=2*Math.PI,Wo={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Go=1e-6,Ko=class extends $t{constructor(e,t=null){super(e,t),this.state=Wo.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:zt.ROTATE,MIDDLE:zt.DOLLY,RIGHT:zt.PAN},this.touches={ONE:Re.ROTATE,TWO:Re.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Gt,this._lastTargetPosition=new L,this._quat=new Gt().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new rt,this._sphericalDelta=new rt,this._scale=1,this._panOffset=new L,this._rotateStart=new r,this._rotateEnd=new r,this._rotateDelta=new r,this._panStart=new r,this._panEnd=new r,this._panDelta=new r,this._dollyStart=new r,this._dollyEnd=new r,this._dollyDelta=new r,this._dollyDirection=new L,this._mouse=new r,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jo.bind(this),this._onPointerDown=qo.bind(this),this._onPointerUp=Yo.bind(this),this._onContextMenu=ns.bind(this),this._onMouseWheel=Qo.bind(this),this._onKeyDown=$o.bind(this),this._onTouchStart=es.bind(this),this._onTouchMove=ts.bind(this),this._onMouseDown=Xo.bind(this),this._onMouseMove=Zo.bind(this),this._interceptControlDown=rs.bind(this),this._interceptControlUp=is.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Io),this.update(),this.state=Wo.NONE}update(e=null){let t=this.object.position;Ho.copy(t).sub(this.target),Ho.applyQuaternion(this._quat),this._spherical.setFromVector3(Ho),this.autoRotate&&this.state===Wo.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Uo:n>Math.PI&&(n-=Uo),r<-Math.PI?r+=Uo:r>Math.PI&&(r-=Uo),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Ho.setFromSpherical(this._spherical),Ho.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ho),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Ho.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new L(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new L(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Ho.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(zo.origin.copy(this.object.position),zo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zo.direction))<Vo?this.object.lookAt(this.target):(Bo.setFromNormalAndCoplanarPoint(this.object.up,this.target),zo.intersectPlane(Bo,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Go||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Go||this._lastTargetPosition.distanceToSquared(this.target)>Go?(this.dispatchEvent(Io),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Uo/60/60*this.autoRotateSpeed:Uo/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ho.setFromMatrixColumn(t,0),Ho.multiplyScalar(-e),this._panOffset.add(Ho)}_panUp(e,t){this.screenSpacePanning===!0?Ho.setFromMatrixColumn(t,1):(Ho.setFromMatrixColumn(t,0),Ho.crossVectors(this.object.up,Ho)),Ho.multiplyScalar(e),this._panOffset.add(Ho)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ho.copy(r).sub(this.target);let i=Ho.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Uo*this._rotateDelta.x/t.clientHeight),this._rotateUp(Uo*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Uo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Uo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Uo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Uo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Uo*this._rotateDelta.x/t.clientHeight),this._rotateUp(Uo*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new r,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function qo(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener(`pointermove`,this._onPointerMove),this.domElement.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e)))}function Jo(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Yo(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Ro),this.state=Wo.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Xo(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Wo.DOLLY;break;case zt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Wo.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Wo.ROTATE}break;case zt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Wo.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Wo.PAN}break;default:this.state=Wo.NONE}this.state!==Wo.NONE&&this.dispatchEvent(Lo)}function Zo(e){switch(this.state){case Wo.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Wo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Wo.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Qo(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Wo.NONE&&(e.preventDefault(),this.dispatchEvent(Lo),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ro))}function $o(e){this.enabled!==!1&&this._handleKeyDown(e)}function es(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=Wo.TOUCH_ROTATE;break;case Re.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=Wo.TOUCH_PAN;break;default:this.state=Wo.NONE}break;case 2:switch(this.touches.TWO){case Re.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Wo.TOUCH_DOLLY_PAN;break;case Re.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Wo.TOUCH_DOLLY_ROTATE;break;default:this.state=Wo.NONE}break;default:this.state=Wo.NONE}this.state!==Wo.NONE&&this.dispatchEvent(Lo)}function ts(e){switch(this._trackPointer(e),this.state){case Wo.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Wo.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Wo.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Wo.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Wo.NONE}}function ns(e){this.enabled!==!1&&e.preventDefault()}function rs(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function is(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var as={gyroid:0,diamond:1,primitive:2,honeycomb:3,cubic:4,iwp:6,neovius:7},os=5,ss=new Map;for(let e of[`cubic`,`bcc`,`fcc`,`octet`,`reinforced-bcc`,`octahedral`,`kelvin`]){let{nodes:t,beams:n}=Ze[e],r=n.filter(([e,n])=>t[e].every((e,r)=>{let i=t[n][r];return Math.min(e,i)<.5||e===.5&&i===.5}));ss.set(Ze[e],{nodes:t,beams:r})}var cs=512,ls=32,us=2048,ds=4096,fs=96**3,ps=ds*4096;function ms(e,t){if(e?.length!==108)return!1;for(let n=0;n<e.length;n++){let r=n%3;if(e[n]!==t.min[r]&&e[n]!==t.max[r])return!1}return!0}function hs(e){let t=e.radialThickness;if(!t?.path)return null;if(!t.smooth)return t.path;let n=t.target===`offset`?e.tpmsOffset??0:t.target===`shell`?e.shell:e.thickness;return de(t.path,(t.target===`offset`?t.radius:Math.min(t.radius,n,t.outer))/50)}function gs(e){let t=e.radialThickness,n=e.shell>0?Math.max(e.shell,t?.target===`shell`?Math.max(t.outer,t.minimum??0):0):0,r=Math.max(n,t?.surface?t.radius:0);return r>0?Math.ceil(r+.5):0}function _s(t){let n=t.cylindrical||t.spherical,r=t.pattern===`cubic`&&!n&&!t.beamSection?null:e(t),i=t.pattern in as&&!t.beamSection||r&&r.beams.length<=cs,a=t.radialThickness,o=[[!i,`this lattice type has no closed formula`],[n&&t.pattern===`honeycomb`,`a honeycomb is not mapped onto conformal cells`],[t.cylindrical?.straight,`straight struts around a cylinder are not covered yet`],[t.regions?.length,`regions change the field locally`],[t.csvThickness,`an imported thickness map is not a formula`],[(a?.ramp?.length??0)>ls,`the grading ramp has too many points`],[a?.path&&hs(t).length-1>us,`the grading path has too many points`],[t.thicknessFields,`thickness fields are not covered yet`],[t.shell>0&&(t.shellCoverage??`all`)!==`all`,`a partial shell follows selected faces`],[t.featureEdges,`edge struts follow the part's sharp edges`],[t.strutJoints,`shaped strut joints are not in the formula yet`],[t.shell>0&&t.shellBlend,`the lattice-to-shell blend is not in the formula yet`],[t.surfaceTies,`struts joining cut ends follow the part surface`],[t.patternTransition?.region,`a transition inside a region is not in the formula yet`],[t.cellPolicy,`the cells kept at the boundary depend on the part`]].find(([e])=>e)?.[1];return o?{mode:`sampled`,graph:Wt(t.pattern),reason:o}:{mode:`formula`}}function vs(t,n={box:!0}){let r=t.cylindrical||t.spherical,i=t.beamSection,a={};if(t.pattern in as&&!(r&&t.pattern===`cubic`)&&!i){let e=as[t.pattern];a.FIELD_KIND=e===3||e===4?e:0}else i?a.FIELD_KIND=8:(a.FIELD_KIND=os,!(t.pattern!==`custom`&&ss.has(e(t)))&&(t.pattern===`custom`||r)&&(a.PERIODIC_STRUTS=1));n.box||(a.SAMPLED_PART=1),t.patternTransition&&!t.patternTransition.region&&a.FIELD_KIND===0&&(a.TRANSITION=1);let o=t.radialThickness;return o&&(a.GRADING=1,o.surface!==!0&&o.path&&(a.GRADE_PATH=1)),a}function ys({diameter:e,endDiameter:t=e,joints:n},r){let i=Math.max(e,t);for(let e of r??[])e>i&&(i=e);return i/2*(n?.nodeScale??1)+(n?.fillet??0)}function bs({nodes:e,beams:t},n,r,{maxAxis:i=256,maxList:a=ps}={}){let o=[...n.min],s=[...n.max];for(let t of e)for(let e=0;e<3;e++)t[e]<o[e]&&(o[e]=t[e]),t[e]>s[e]&&(s[e]=t[e]);let c=s.map((e,t)=>Math.max(e-o[t],.001)),l=c[0]*c[1]*c[2],u=Math.max(1.5*Math.cbrt(l/Math.max(t.length,1)),Math.cbrt(l/fs)*1.01,r/2,Math.max(...c)/i*1.001),d=c.map(e=>Math.max(1,Math.ceil(e/u))),f=u/2,p=r+f,m=(e,t)=>Math.max(0,Math.min(d[t]-1,Math.floor((e-o[t])/u))),h=new Int32Array(t.length*6),g=new Uint32Array(d[0]*d[1]*d[2]),_=0;if(t.forEach(([t,n],r)=>{for(let i=0;i<3;i++)h[6*r+i]=m(Math.min(e[t][i],e[n][i])-p,i),h[6*r+3+i]=m(Math.max(e[t][i],e[n][i])+p,i);let i=h.subarray(6*r,6*r+6);for(let e=i[2];e<=i[5];e++)for(let t=i[1];t<=i[4];t++)for(let n=i[0];n<=i[3];n++)g[n+d[0]*(t+d[1]*e)]++,_++}),_>a||d.some(e=>e>i))return null;let v=new Float32Array(2*g.length),y=0,b=0;for(let e=0;e<g.length;e++)v[2*e]=y,v[2*e+1]=g[e],y+=g[e],g[e]>b&&(b=g[e]);let x=new Uint32Array(g.length),S=new Float32Array(Math.max(_,1));for(let e=0;e<t.length;e++){let t=h.subarray(6*e,6*e+6);for(let n=t[2];n<=t[5];n++)for(let r=t[1];r<=t[4];r++)for(let i=t[0];i<=t[3];i++){let t=i+d[0]*(r+d[1]*n);S[v[2*t]+x[t]++]=e}}return{origin:o,binSize:u,dims:d,margin:f,starts:v,list:S,maxCount:b,reach:r}}var xs=`
out vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,Ss=`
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
uniform vec2 ramp[${ls}];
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
  for (int i = 0; i < ${cs}; i++) {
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
  for (int i = 0; i < ${cs}; i++) {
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
    for (int i = 0; i < ${us}; i++) {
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
    for (int i = 1; i < ${ls} - 1; i++) {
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
ivec2 texelAt(int index) { return ivec2(index % ${ds}, index / ${ds}); }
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
}`;function Cs({values:e,plan:t,distances:n}){let r=new Xt(e,...t.dims);return r.format=n?Xe:lt,r.type=N,r.minFilter=r.magFilter=qe,r.wrapS=r.wrapT=r.wrapR=qt,r.unpackAlignment=1,r.needsUpdate=!0,r}var ws=new Xt(new Float32Array([1,1,1,1,1,1,1,1]),2,2,2);ws.format=lt,ws.type=N,ws.needsUpdate=!0;function Ts({hemisphere:t,directional:n,color:i,limits:a={}}){let{max2D:o=2048,max3D:s=256}=a,c={graphRadius:{value:0},boxMin:{value:new L},boxMax:{value:new L},anchor:{value:new L},phase:{value:new L},rotation:{value:new r(1,0)},cellDimensions:{value:new L},gradeAxis:{value:-1},gradeLength:{value:1},cellStart:{value:8},cellSlope:{value:0},thicknessStart:{value:1.2},thicknessEnd:{value:1.2},offset:{value:0},offsetAxis:{value:0},offsetStart:{value:0},offsetSpan:{value:1},offsetSlope:{value:0},gradeTarget:{value:-1},gradeFrom:{value:0},gradeCenter:{value:new L},gradeUnit:{value:new L},gradeLengthAlong:{value:0},gradeRadius:{value:1},gradeStart:{value:0},gradeOuter:{value:0},gradeMinimum:{value:0},gradeMaximum:{value:0},ramp:{value:Array.from({length:ls},()=>new r)},rampCount:{value:0},gradePath:{value:null},gradePathCount:{value:0},mapKind:{value:0},mapOrigin:{value:new L},mapSectors:{value:1},mapBands:{value:1},mapBore:{value:0},mapAxial:{value:1},mapCutoff:{value:0},mapTurn:{value:0},marchScale:{value:8},ambientOcclusion:{value:!0},marchSteps:{value:1500},refineSteps:{value:12},occlusionSamples:{value:5},normalSamples:{value:6},kind:{value:0},segments:{value:null},segmentCount:{value:0},sectionShape:{value:0},sectionAspect:{value:1},periodicStruts:{value:!1},foldStruts:{value:!1},sampledPart:{value:!1},grid:{value:ws},gridOrigin:{value:new L},gridStep:{value:1},gridDims:{value:new L(1,1,1)},shell:{value:0},network:{value:!1},transitionKind:{value:-1},transitionAxis:{value:0},transitionStart:{value:0},transitionWidth:{value:1},clipped:{value:!1},cutPlane:{value:new ie},graphBeams:{value:null},graphBins:{value:null},graphList:{value:null},graphOrigin:{value:new L},graphBinDims:{value:new L(1,1,1)},graphBinSize:{value:1},graphMargin:{value:1},graphMaxCount:{value:0},graphDiameter:{value:1},graphEndDiameter:{value:1},graphMinX:{value:0},graphMaxX:{value:0},jointScale:{value:1},jointFillet:{value:0},viewProjection:{value:new ct},baseColor:{value:new rn(i)},lightDirections:{value:n.map(e=>e.position.clone().normalize())},lightColors:{value:n.map(e=>e.color.clone().multiplyScalar(e.intensity))},skyColor:{value:t.color.clone().multiplyScalar(t.intensity)},groundColor:{value:t.groundColor.clone().multiplyScalar(t.intensity)}},u=new Map;function d(e){let t=JSON.stringify(e),n=u.get(t);return n||(n=new et({glslVersion:sn,uniforms:c,vertexShader:xs,fragmentShader:Ss,defines:e,side:1}),u.set(t,n)),n}let f=d({SAMPLED_FIELD:1,FIELD_KIND:0}),p=new Be(new xt(1,1,1),f);p.visible=!1,p.frustumCulled=!1,p.onBeforeRender=(e,t,n)=>{c.viewProjection.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)};let m,g,_;function v(e){e!==m&&(c.grid.value!==ws&&c.grid.value.dispose(),m=e,c.grid.value=e?Cs(e):ws,e&&(c.gridOrigin.value.set(...e.plan.origin),c.gridStep.value=e.plan.step,c.gridDims.value.set(...e.plan.dims)))}let y,b,x=!1;function S(e,t,n){if(e===y&&n<=b)return x;y=e,b=n*1.25;for(let e of[`graphBeams`,`graphBins`,`graphList`])c[e].value?.dispose();c.graphBeams.value=c.graphBins.value=c.graphList.value=null;let r=o<ds?0:ds*Math.min(o,ps/ds),i=r?bs(e,t,b,{maxAxis:s,maxList:r}):null;if(x=!!i&&2*e.beams.length<=r,!x)return!1;let a=e=>Math.max(1,Math.ceil(e/ds)),u=a(2*e.beams.length),d=new Float32Array(ds*u*4);e.beams.forEach(([t,n],r)=>{d.set(e.nodes[t],8*r),d[8*r+3]=e.diameters?.[r]??0,d.set(e.nodes[n],8*r+4)});let f=new h(d,ds,u,l,N);f.needsUpdate=!0;let p=new Xt(i.starts,...i.dims);p.format=Xe,p.type=N,p.minFilter=p.magFilter=qe,p.unpackAlignment=1,p.needsUpdate=!0;let m=a(i.list.length),g=new Float32Array(ds*m);g.set(i.list);let _=new h(g,ds,m,lt,N);return _.needsUpdate=!0,c.graphBeams.value=f,c.graphBins.value=p,c.graphList.value=_,c.graphOrigin.value.set(...i.origin),c.graphBinDims.value.set(...i.dims),c.graphBinSize.value=i.binSize,c.graphMargin.value=i.margin,c.graphMaxCount.value=i.maxCount,!0}function C(e){if(e===g)return;g=e,c.segments.value?.dispose();let t=new Float32Array(e.beams.length*8);e.beams.forEach(([n,r],i)=>{t.set(e.nodes[n],8*i),t.set(e.nodes[r],8*i+4)});let n=new h(t,2*e.beams.length,1,l,N);n.needsUpdate=!0,c.segments.value=n,c.segmentCount.value=e.beams.length}function w(e,t){let n=[`x`,`y`,`z`].indexOf(e.tpmsOffsetGrade?.axis),r=n<0?0:t.max[n]-t.min[n];c.offsetAxis.value=Math.max(n,0),c.offsetStart.value=n<0?0:t.min[n],c.offsetSpan.value=r,c.offsetSlope.value=r>0?(e.tpmsOffsetGrade.end-(e.tpmsOffset??0))/r:0}function T(e,t){let n=e.radialThickness;if(c.gradeTarget.value=n?{offset:1,shell:2}[n.target]??0:-1,!n)return;let r=t.min.map((e,n)=>(e+t.max[n])/2);c.gradeFrom.value=n.surface===!0?2:+!!n.path,c.gradeRadius.value=n.radius,c.gradeStart.value=n.target===`offset`?e.tpmsOffset??0:n.target===`shell`?e.shell:e.thickness,c.gradeOuter.value=n.outer,c.gradeMinimum.value=n.minimum??(n.target===`offset`?-1e20:0),c.gradeMaximum.value=n.maximum??1e20;let i=n.ramp??[];if(c.rampCount.value=i.length,i.forEach(([e,t],n)=>c.ramp.value[n].set(e,t)),n.center){c.gradeCenter.value.set(...n.center.map((e,t)=>e+r[t]));let e=n.end?.map((e,t)=>e-n.center[t])??[0,0,0],t=Math.hypot(...e);c.gradeLengthAlong.value=t,c.gradeUnit.value.set(...e.map(e=>t?e/t:0))}n.path&&E(hs(e),r)}function E(e,t){let n=JSON.stringify([e,t]);if(n===_)return;_=n,c.gradePath.value?.dispose();let r=e.length-1,i=new Float32Array(Math.max(r,1)*8);for(let n=0;n<r;n++){let r=e[n+1].map((t,r)=>t-e[n][r]),a=Math.hypot(...r);i.set(e[n].map((e,n)=>e+t[n]),8*n),i.set([...r.map(e=>a?e/a:0),a],8*n+4)}let a=new h(i,2*Math.max(r,1),1,l,N);a.needsUpdate=!0,c.gradePath.value=a,c.gradePathCount.value=r}function D(e,t){let n=e.spherical??e.cylindrical;c.mapKind.value=e.spherical?2:+!!e.cylindrical,n&&(c.mapOrigin.value.set(...t.min.map((e,r)=>(e+t.max[r])/2+n.center[r])),c.mapSectors.value=n.sectors,c.mapBands.value=n.bands??1,c.mapBore.value=n.bore,c.mapAxial.value=n.axial??1,c.mapCutoff.value=(n.polarCutoff??0)*Math.PI/180,c.mapTurn.value=e.spherical?(e.rotationZ??0)*Math.PI/180:(e.rotationZ??0)/360);let r=e.cellDimensions?Math.min(...e.cellDimensions):Math.min(e.cell,c.cellStart.value+c.cellSlope.value*c.gradeLength.value);if(n)try{r=Math.min(r,O(e,t).minimumSpacing)}catch{}c.marchScale.value=r}function k(e){let t=new L(...e.min),n=new L(...e.max);c.boxMin.value.copy(t),c.boxMax.value.copy(n),p.scale.copy(n.clone().sub(t).multiplyScalar(1.01).max(new L(.001,.001,.001))),p.position.copy(t.clone().add(n).multiplyScalar(.5))}return{mesh:p,showFormula(t,n,r){k(n),p.material=d(vs(t,r)),c.graphRadius.value=0,c.sampledPart.value=!r.box,v(r.box?null:r.grid);let i=(t.rotationZ??0)*Math.PI/180;c.rotation.value.set(Math.cos(i),Math.sin(i)),c.anchor.value.set(...At(t,n)),c.phase.value.set(...t.phase??[0,0,0]),c.cellDimensions.value.set(...t.cellDimensions??[0,0,0]);let a=[`x`,`y`,`z`].indexOf(t.gradient),o=a<0?1:n.max[a]-n.min[a];c.gradeAxis.value=a,c.gradeLength.value=o,c.cellStart.value=t.cell,c.cellSlope.value=a<0?0:(t.cellEnd-t.cell)/o,c.thicknessStart.value=t.thickness,c.thicknessEnd.value=a<0?t.thickness:t.thicknessEnd,c.offset.value=t.tpmsOffset??0,c.network.value=t.tpmsForm===`network`;let s=t.patternTransition;if(c.transitionKind.value=s&&!s.region?as[s.pattern]:-1,c.transitionKind.value>=0){let e=[`x`,`y`,`z`].indexOf(s.axis),t=n.max[e]-n.min[e];c.transitionAxis.value=e,c.transitionStart.value=n.min[e]+s.from*t,c.transitionWidth.value=(s.to-s.from)*t}c.shell.value=t.shell>0?t.shell:0;let l=t.cylindrical||t.spherical,u=t.beamSection;if(c.sectionShape.value=u?u.shape===`rectangle`?2:1:0,c.sectionAspect.value=u?.aspect??1,t.pattern in as&&!(l&&t.pattern===`cubic`)&&!u)c.kind.value=as[t.pattern];else{c.kind.value=os;let n=e(t),r=!u&&t.pattern!==`custom`&&ss.get(n);C(r||n),c.foldStruts.value=!!r,c.periodicStruts.value=!r&&(t.pattern===`custom`||!!l)}w(t,n),T(t,n),D(t,n)},showGraph(e,t,n,r){return S(r,t,ys(e,r.diameters))?(k(t),p.material=d(n.box?{FIELD_KIND:9}:{FIELD_KIND:9,SAMPLED_PART:1}),c.graphRadius.value=0,c.sampledPart.value=!n.box,v(n.box?null:n.grid),c.graphDiameter.value=e.diameter,c.graphEndDiameter.value=e.endDiameter??e.diameter,c.graphMinX.value=t.min[0],c.graphMaxX.value=t.max[0],c.jointScale.value=e.joints?.nodeScale??1,c.jointFillet.value=e.joints?.fillet??0,c.shell.value=0,c.gradeTarget.value=-1,c.marchScale.value=2*c.graphMargin.value,!0):!1},clearGrid(){v(null)},showSampled(e,t,n=0){c.graphRadius.value=n,k(e),p.material=f,c.sampledPart.value=!1,v(t)},section(e){c.clipped.value=!!e,e&&c.cutPlane.value.set(...e.normal.toArray(),e.constant)},dispose(){p.geometry.dispose();for(let e of u.values())e.dispose();u.clear(),v(null),c.segments.value?.dispose(),c.gradePath.value?.dispose();for(let e of[`graphBeams`,`graphBins`,`graphList`])c[e].value?.dispose()}}}var Es=[{name:`Top`,normal:[0,0,1],u:[1,0,0],v:[0,1,0]},{name:`Bottom`,normal:[0,0,-1],u:[1,0,0],v:[0,-1,0]},{name:`Front`,normal:[0,-1,0],u:[1,0,0],v:[0,0,1]},{name:`Back`,normal:[0,1,0],u:[-1,0,0],v:[0,0,1]},{name:`Right`,normal:[1,0,0],u:[0,1,0],v:[0,0,1]},{name:`Left`,normal:[-1,0,0],u:[0,-1,0],v:[0,0,1]}];function Ds(e){let t=Es.find(t=>t.name===e);if(!t)throw Error(`No cube face called ${e}.`);let[n,r,i]=t.normal;if(i===0)return[n,r,i];let a=Math.hypot(1e-4,1);return[0,-1e-4/a,i/a]}function Os(e,t){let n=t/2,{u:r,v:i,normal:a}=e;return[r[0],r[1],r[2],0,-i[0],-i[1],-i[2],0,a[0],a[1],a[2],0,a[0]*n,a[1]*n,a[2]*n,1]}function ks(e){let t=[];for(let n=0;n<3;n++)t.push(e[n*4],-e[n*4+1],e[n*4+2],0);return t.push(0,0,0,1),t}function As(e,t,{size:n=64}={}){let r=document.createElement(`div`);r.className=`view-cube`,r.setAttribute(`role`,`group`),r.setAttribute(`aria-label`,`View orientation. Click a face to look straight at it.`);let i=document.createElement(`div`);i.className=`view-cube-body`,i.style.width=i.style.height=`${n}px`;for(let e of Es){let r=document.createElement(`button`);r.type=`button`,r.className=`view-cube-face`,r.dataset.face=e.name,r.textContent=e.name,r.title=`${e.name} view`,r.style.width=r.style.height=`${n}px`,r.style.transform=`matrix3d(${Os(e,n).join(`,`)})`,r.addEventListener(`click`,()=>t(e.name)),i.append(r)}r.append(i),e.append(r);let a=``;return{element:r,update(e){let t=`matrix3d(${ks(e).map(e=>+e.toFixed(5)).join(`,`)})`;t!==a&&(i.style.transform=a=t)},dispose(){r.remove()}}}function js(e,{showAxes:t=!1,viewCube:n=!1,onFormulaError:a}={}){let o=new Da({antialias:!0,alpha:!0,powerPreference:`high-performance`});o.setPixelRatio(Math.min(devicePixelRatio,2)),o.setClearColor(0,0),o.localClippingEnabled=!0,o.toneMapping=4,o.toneMappingExposure=1.25,e.appendChild(o.domElement),o.domElement.setAttribute(`aria-label`,`Interactive 3D model. Drag to orbit, scroll to zoom, right-drag to pan.`);let c=new Je,l=new at(36,1,.01,1e4);l.up.set(0,0,1);let u=new yt(-1,1,1,-1,.01,1e4);u.up.set(0,0,1);let d=1,f=l,p=new Ko(f,o.domElement);p.minZoom=.05,p.maxZoom=40;let m=.09;p.enableDamping=!0,p.dampingFactor=m;let h=new Te(0xf3ffe8,4478014,2.4);c.add(h);let g=new i(0xf1ffdf,3.5);g.position.set(35,-45,65),c.add(g);let _=new i(0xb0d4e8,1.7);_.position.set(-50,15,25),c.add(_);let v=new i(0xd3e9a8,2.5);v.position.set(15,50,30),c.add(v);let y=o.getContext(),b=Ts({hemisphere:h,directional:[g,_,v],color:0xb9d397,limits:{max2D:y.getParameter(y.MAX_TEXTURE_SIZE),max3D:y.getParameter(y.MAX_3D_TEXTURE_SIZE)}});c.add(b.mesh);let x=!1,S=!1,C=new gt({color:0xb9d397,roughness:.49,metalness:.16,side:2}),w=new gt({color:9677472,roughness:.65,metalness:.07,transparent:!0,opacity:.4,depthWrite:!1,side:2}),T=new Tt({vertexColors:!0,transparent:!0,opacity:.65,depthWrite:!1,side:2,toneMapped:!1}),E=new Tt({vertexColors:!0,side:2,toneMapped:!1}),D=new De;D.renderOrder=2;let O=new De;O.renderOrder=2;let k=!1,j=new nt(new L(0,0,-1),0),ee=new De;c.add(ee),c.add(D),c.add(O);let M,te,ne=new Tt({color:0xffb358,side:2,transparent:!0,opacity:.65,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1}),N,re,ie,ae,oe,se,ce,le=`lattice`,ue=!1,de=50,fe=Do.Z,pe=!1,me,he=null,ge=null,_e,ve=new Ft,ye=o.domElement,be=null,xe=Math.min(devicePixelRatio,2),P={full:null,coarse:null,slow:!1,moving:!1,slowFrames:0,restore:null,switches:0},Se=0,F=0,Ce=()=>globalThis.simplicitDiagnostics?.slowFrameMs??50;function we(){let t=e.clientWidth*e.clientHeight,n=S&&b.mesh.visible&&P.moving?Math.min(xe,Math.sqrt(6e5/Math.max(1,t))):re&&P.coarse&&re.geometry===P.coarse?1:xe;o.getPixelRatio()!==n&&o.setPixelRatio(n)}function I(e){re&&P.coarse&&re.geometry===P.coarse!==e&&(re.geometry=e?P.coarse:P.full,we(),e&&P.switches++)}function Ee(){P.restore=null,P.moving=!1,P.slowFrames=0;let e=!!(re&&P.coarse&&re.geometry===P.coarse);e&&I(!1);let t=o.getPixelRatio();we(),(e||o.getPixelRatio()!==t)&&Oe()}function Oe(){be===null&&(Se=performance.now(),be=requestAnimationFrame(()=>{be=null,F=performance.now()-Se,P.moving&&P.coarse&&!P.slow&&(P.slowFrames=F>Ce()?P.slowFrames+1:0,P.slowFrames>=2&&(P.slow=!0)),P.moving&&P.slow&&I(!0),p.update(),o.render(c,f),Xe?.update(f.matrixWorldInverse.elements)}))}function ke(){P.moving=!0,we(),clearTimeout(P.restore),P.restore=setTimeout(Ee,Math.max(180,3*F)),Oe()}p.addEventListener(`change`,ke),p.addEventListener(`end`,()=>{P.slow&&(p.dampingFactor=.35)}),p.addEventListener(`start`,()=>{p.dampingFactor=m}),ye.addEventListener(`webglcontextrestored`,Oe);function Ae(e){he=e,ge=null,p.enabled=!e,ye.style.cursor=e?`crosshair`:``,tt()}ye.addEventListener(`pointerdown`,e=>{he&&e.button===0&&e.isPrimary&&(ge=[e.clientX,e.clientY])}),ye.addEventListener(`pointercancel`,()=>{ge=null}),ye.addEventListener(`pointerup`,e=>{let t=ge;if(ge=null,!he||!N||!t||e.button!==0||!e.isPrimary||Math.hypot(e.clientX-t[0],e.clientY-t[1])>5)return;let n=ye.getBoundingClientRect(),i=new r(2*(e.clientX-n.left)/n.width-1,1-2*(e.clientY-n.top)/n.height);f.updateMatrixWorld(),ve.setFromCamera(i,f);let a=ve.intersectObject(N,!1).find(e=>!ue||j.distanceToPoint(e.point)>=0);a&&he(a.point.toArray().map((e,t)=>e-(ce.min[t]+ce.max[t])/2),a.faceIndex)});function je(e,t,n,r){let i=new it;return i.setAttribute(`position`,new st(e,3)),t&&i.setIndex(new st(t,1)),n?.length===e.length?i.setAttribute(`normal`,new st(n,3)):i.computeVertexNormals(),r?i.boundingSphere=new bt(new L().fromArray(r.center),r.radius):i.computeBoundingSphere(),i}function Me(e){e&&(c.remove(e),e.geometry.dispose())}let Ne;function Pe(){Ne&&(Me(Ne),Ne.material.dispose(),Ne=null,Le(`export`))}function Fe(e,t){if(Pe(),e){let n=new it;n.setAttribute(`position`,new st(e.positions,3)),e.indices&&n.setIndex(new st(e.indices,1)),e.colors&&n.setAttribute(`color`,new st(e.colors,3,!0));let r=new gt({flatShading:!0,vertexColors:!!e.colors,side:2,clippingPlanes:ue?[j]:[],wireframe:C.wireframe});Ne=new Be(n,r),Ne.position.fromArray(t),Ne.frustumCulled=!1,n.boundingSphere=new bt(new L,1/0),c.add(Ne),Le(`export`)}tt()}let Ie=new Set;function Le(e){for(let t of Ie)try{t(e)}catch(e){console.error(`Overlay update failed:`,e)}}function Re(){Pe(),re&&(c.remove(re),Le(`lattice`)),P.full?.dispose(),P.coarse?.dispose(),Object.assign(P,{full:null,coarse:null,slow:!1,slowFrames:0,switches:0}),re=null,we()}let ze=()=>St.degToRad(l.fov)/2;function Ve(){let e=_e?.bounds??ce;return e?Math.max(...e.max.map((t,n)=>t-e.min[n])):0}function He(){let e=l.aspect;Object.assign(u,{left:-d*e,right:d*e,top:d,bottom:-d}),u.updateProjectionMatrix()}function Ue(){let e=l.position.clone().sub(p.target),t=e.length();d=t*Math.tan(ze()),u.zoom=1;let n=Ve()||t;u.position.copy(p.target).addScaledVector(e.normalize(),Math.max(t,4*n)),u.near=l.near,u.far=Math.max(l.far,10*n),u.quaternion.copy(l.quaternion),He()}function We(){let e=u.position.clone().sub(p.target).normalize(),t=St.clamp(d/u.zoom/Math.tan(ze()),p.minDistance,p.maxDistance);l.position.copy(p.target).addScaledVector(e,t),l.quaternion.copy(u.quaternion),l.updateProjectionMatrix()}function Ge(e){f=e,p.object=e,p.update(),ke()}function Ke(e){e!==f.isOrthographicCamera&&(e?(Ue(),Ge(u)):(We(),Ge(l)))}function qe(){let e=Ve();if(!e)return;let t=e*.95/Math.tan(ze())/Math.min(1,l.aspect);l.position.set(t*.8,-t,t*.7),l.near=e/1e3,l.far=e*200,l.updateProjectionMatrix(),p.target.set(0,0,0),p.minDistance=e*.15,p.maxDistance=e*30,f===u&&(l.lookAt(p.target),Ue()),p.update(),Oe()}function Ye(e){let t=new L(...Ds(e)),n=f.position.distanceTo(p.target);f.position.copy(p.target).addScaledVector(t,n),f.lookAt(p.target),p.update(),ke()}let Xe=n?As(e,Ye):null,Ze=new WeakSet,Qe=new WeakSet,$e=new Set;function et(){let e=b.mesh.material;return Ze.has(e)?!0:($e.has(e)||Qe.has(e)||($e.add(e),o.compileAsync(b.mesh,f,c).then(()=>{Ze.add(e)},t=>{Qe.add(e),a?.(t)}).finally(()=>{$e.delete(e),tt()})),!1)}function tt(){Ne&&(Ne.visible=!_e&&!he&&(le===`lattice`||le===`overlay`)),e.toggleAttribute(`data-print-map`,!!Ne?.visible),Oe(),D.visible=!1,O.visible=!1,N&&k&&(N.material=le===`source`&&!_e?E:w);let t=le===`formula`&&x&&!_e&&et();if(b.mesh.visible=t,we(),le===`formula`&&!_e){for(let e of[re,te,M,se])e&&(e.visible=!1);N&&(N.visible=!t,w.opacity=.75),ie&&(ie.visible=!0)}else if(ee.visible=!_e,ae&&(ae.visible=!_e),oe&&(oe.visible=!_e),_e){for(let e of[N,re,ie,te,M,se])e&&(e.visible=!1);_e.box.visible=le!==`lattice`||!_e.mesh,w.opacity=le===`source`||!_e.mesh?.75:.12,_e.mesh&&(_e.mesh.visible=le!==`source`)}else te&&(te.visible=le===`source`||le===`overlay`||!!he),D.visible=le===`source`||le===`overlay`||!!he,O.visible=D.visible,M&&(M.visible=!he&&(le===`lattice`||le===`overlay`)),se&&(se.visible=le===`graph`&&!he),he&&N?(N.visible=!0,w.opacity=.75,re&&(re.visible=!1),ie&&(ie.visible=!0)):(N&&(N.visible=le!==`lattice`||!re,w.opacity=le===`graph`?.12:le===`source`||!re?.75:.12),re&&(re.visible=!Ne&&le!==`source`&&le!==`graph`),ie&&(ie.visible=le!==`lattice`||!re))}function rt(e,t,n=fe,r=pe){fe=n,pe=r,ue=e,de=t;let i=_e?.bounds??ce;if(i){let e=Ao(i,n,t,r);j.normal.fromArray(e.normal),j.constant=e.constant}C.clippingPlanes=w.clippingPlanes=T.clippingPlanes=e?[j]:[],E.clippingPlanes=e?[j]:[];for(let t of[...D.children,...O.children])t.material.clippingPlanes=e?[j]:[];ie&&(ie.material.clippingPlanes=e?[j]:[]),se&&(se.material.clippingPlanes=e?[j]:[]),M&&(M.material.clippingPlanes=e?[j]:[]),Ne&&(Ne.material.clippingPlanes=e?[j]:[]),ne.clippingPlanes=e?[j]:[],b.section(e?j:null);for(let t of ee.children)t.material.clippingPlanes=e?[j]:[];Oe()}function ot(e,t){let n=_e?.bounds;if(Me(_e?.box),Me(_e?.mesh),_e=void 0,e){let n=new Be(new xt(...e.max.map((t,n)=>t-e.min[n])),w);c.add(n),_e={bounds:e,box:n},t&&(_e.mesh=new Be(je(t.positions,t.indices),C),c.add(_e.mesh))}me?.(_e?.bounds??ce,!!_e),rt(ue,de),tt(),n&&e&&!e.max.some((e,t)=>e!==n.max[t])||qe()}function ct(e=[]){ut(D,e)}function lt(e=[]){ut(O,e)}function ut(e,t){for(let t of[...e.children])e.remove(t),t.geometry.dispose(),t.material.dispose();for(let{positions:n,color:r}of t){if(!n?.length)continue;let t=new it;t.setAttribute(`position`,new st(n,3));let i=ne.clone();i.color.set(r),i.clippingPlanes=ue?[j]:[];let a=new Be(t,i);a.renderOrder=2,e.add(a)}tt()}function dt(e){N&&(e?.length===N.geometry.attributes.position.count*3?(N.geometry.setAttribute(`color`,new st(e,3)),k=!0):k&&=(N.geometry.deleteAttribute(`color`),N.material=w,!1),tt())}function pt(e,n,r,i){mt(),ct(),lt(),k=!1,Me(N),Re(),Me(ie),Me(ae),ie&&ie.material.dispose(),ae&&ae.material.dispose(),b.clearGrid(),x=!1,ce=n;let a=je(e,null,i?.normals,i);if(r){let t=new Float32Array(e.length),n=new rn(0xff833e),i=new rn(4360667),o=new rn;r.forEach((e,r)=>{o.lerpColors(n,i,St.clamp((e-.1)/.9,0,1));for(let e=0;e<6;e++)o.toArray(t,r*18+e*3)}),a.setAttribute(`color`,new st(t,3))}N=new Be(a,r?T:w),c.add(N);let o=i?new it().setAttribute(`position`,new st(i.edges,3)):new ft(N.geometry,25);o.boundingSphere=a.boundingSphere,ie=new A(o,new Mt({color:9282177,transparent:!0,opacity:.3})),c.add(ie);let l=Math.max(...ce.max.map((e,t)=>e-ce.min[t]));ae=new s(l*4,40,4874314,3426874),t&&(oe?.dispose(),oe&&c.remove(oe),oe=new kt(l*.4),oe.position.fromArray(ce.min),c.add(oe)),ae.rotation.x=Math.PI/2,ae.position.z=ce.min[2]-l*.08,ae.material.transparent=!0,ae.material.opacity=.36,c.add(ae),me?.(_e?.bounds??ce,!!_e),rt(ue,de),tt(),qe(),Le(`source`)}function mt(e){if(Me(te),te=null,!e?.length){Oe();return}let t=new it;t.setAttribute(`position`,new st(e,3)),te=new Be(t,ne),te.renderOrder=2,c.add(te),tt()}let ht=new ResizeObserver(()=>{let t=e.clientWidth,n=e.clientHeight;we(),o.setSize(t,n),l.aspect=t/n,l.updateProjectionMatrix(),He(),Oe()});ht.observe(e);function _t(){Me(se),se?.material.dispose(),se=null,Oe()}function vt(e){Fo(ee,e,ce,ue?j:null),Oe()}let Ct=o.getContext(),wt=Ct.getExtension(`WEBGL_debug_renderer_info`),Et=String(wt?Ct.getParameter(wt.UNMASKED_RENDERER_WEBGL):Ct.getParameter(Ct.RENDERER));return{overlay:{onGeometryChange(e){return Ie.add(e),()=>Ie.delete(e)},add(e){c.add(e),Oe()},remove(e){c.remove(e),Oe()},render:Oe,canvas:ye,bounds:()=>ce,pick(e,t){let n=ye.getBoundingClientRect(),i=new r(2*(e-n.left)/n.width-1,1-2*(t-n.top)/n.height);f.updateMatrixWorld(),ve.setFromCamera(i,f);let a=e=>{for(let t=e;t;t=t.parent)if(!t.visible)return!1;return!0},o=[Ne,re,N].filter(e=>e&&a(e)),s=ve.intersectObjects(o,!1).find(e=>!ue||j.distanceToPoint(e.point)>=0);if(!s)return null;let c=s.face?s.face.normal.clone().transformDirection(s.object.matrixWorld).toArray():null;return{point:s.point.toArray(),normal:c,object:s.object===N?`part`:s.object===Ne?`export`:`lattice`}},pickObject(e,t,n){let i=ye.getBoundingClientRect(),a=new r(2*(t-i.left)/i.width-1,1-2*(n-i.top)/i.height);return f.updateMatrixWorld(),ve.setFromCamera(a,f),ve.intersectObject(e,!1)[0]?.point.toArray()??null}},setPrintMap:Fe,watchSectionBounds(e){me=e},graphicsAdapter:Et,setSource:pt,setExperimental:ot,setSelectedFace:mt,setAnalysisFaces:ct,setSelectionFaces:lt,setSourceColors:dt,fit:qe,section:rt,setAnchorPick:Ae,clearBeamGraph:_t,setRegions:vt,setDeviationSegments(e=[],t=[]){if(Me(M),M?.material.dispose(),M=null,!e.length&&!t.length){Oe();return}let n=new Float32Array((e.length+t.length)*6),r=new Float32Array(n.length),i=0;for(let[a,o]of[[e,0xff9b50],[t,5819135]]){let e=new rn(o);for(let{point:t,nearest:o}of a)n.set(t,i),n.set(o,i+3),e.toArray(r,i),e.toArray(r,i+3),i+=6}let a=new it;a.setAttribute(`position`,new st(n,3)),a.setAttribute(`color`,new st(r,3)),M=new A(a,new Mt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,clippingPlanes:ue?[j]:[]})),M.renderOrder=3,c.add(M),tt()},setBeamGraph(e){_t();let t=new it;t.setAttribute(`position`,new st(e,3)),se=new A(t,new Mt({color:0xc8ff83})),se.material.clippingPlanes=ue?[j]:[],c.add(se),tt()},dispose(){ot(),mt(),ne.dispose(),vt([]),ht.disconnect(),be!==null&&cancelAnimationFrame(be),p.removeEventListener(`change`,ke),clearTimeout(P.restore),Re(),ye.removeEventListener(`webglcontextrestored`,Oe),p.dispose(),Xe?.dispose(),b.dispose();for(let e of[N,re,ie,ae,se,M])Me(e);M?.material.dispose(),se?.material.dispose(),ie?.material.dispose(),ae?.material.dispose(),oe?.dispose(),w.dispose(),T.dispose(),ct(),E.dispose(),C.dispose(),o.dispose(),o.forceContextLoss(),ye.remove()},setLattice(e,t,n,r){if(Re(),P.full=je(e,t,n),r?.length){P.coarse=new it;for(let e of[`position`,`normal`])P.coarse.setAttribute(e,P.full.getAttribute(e));P.coarse.setIndex(new st(r,1)),P.coarse.boundingSphere=P.full.boundingSphere}re=new Be(P.full,C),c.add(re),tt(),Le(`lattice`)},sourceColorsShown:()=>!!(N&&N.material===E),detail(){return{coarseAvailable:!!P.coarse,coarseShown:!!(re&&re.geometry===P.coarse),coarseTriangles:P.coarse?P.coarse.index.count/3:0,slow:P.slow,switches:P.switches}},setView(e){le=e,tt()},setProjection:Ke,orthographic:()=>f===u,viewDirection:()=>f.position.clone().sub(p.target).normalize().toArray(),lookFrom:Ye,showFormula(e,t){ce&&(S=!1,b.showFormula(e,ce,t),x=!0,tt())},showGraph(e,t,n){return!ce||!b.showGraph(e,ce,t,n)?!1:(S=!0,x=!0,tt(),!0)},showSampledField(e,t,n=!1){ce&&(S=n,b.showSampled(ce,e,t),x=!0,tt())},hideFormula(){x=!1,tt()},formulaCompiling:()=>$e.has(b.mesh.material),timeFrames(e=20){let t=o.getContext(),n=new Uint8Array(4),r=performance.now();for(let r=0;r<e;r++)o.render(c,f),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n);return(performance.now()-r)/e},wireframe(e){C.wireframe=e,Ne&&(Ne.material.wireframe=e),Oe()},clearLattice(){Re(),tt()}}}function Ms(e,t){let{surface:n,min:r,max:i,uv:a}=e??{};if(!n||!Array.isArray(r)||!Array.isArray(i)||r.length!==2||i.length!==2||!r.every((e,t)=>Number.isFinite(e)&&Number.isFinite(i[t])&&i[t]>e)||!Array.isArray(a)||a.length!==6*t||!a.every(Number.isFinite)||n.reversed!==void 0&&typeof n.reversed!=`boolean`)throw Error(`Invalid STEP face surface metadata.`);if(Ns(n),e.trimLines!==void 0&&(!Array.isArray(e.trimLines)||!e.trimLines.length||e.trimLines.length%4||!e.trimLines.every(Number.isFinite)))throw Error(`Invalid STEP face trim segments.`);if(e.trimCircles!==void 0&&(!Array.isArray(e.trimCircles)||!e.trimCircles.length||e.trimCircles.length%5||!e.trimCircles.every(Number.isFinite)))throw Error(`Invalid STEP face circular trim edges.`)}function Ns({type:e,origin:t,xDirection:n,axis:r,radius:i,semiAngle:a=0,reversed:o=!1}){if(![`plane`,`cylinder`,`cone`].includes(e)||e===`cylinder`&&!(Number.isFinite(i)&&i>0)||e===`cone`&&!(Number.isFinite(i)&&i>=0&&Math.abs(a)>0&&Math.abs(a)<Math.PI/2)||![t,n,r].every(e=>e?.length===3&&e.every(Number.isFinite)))throw Error(`Invalid elementary CAD surface.`);let s=new L(...t),c=new L(...r).normalize(),l=new L(...n).normalize();if(!c.lengthSq()||!l.lengthSq()||Math.abs(c.dot(l))>1e-8)throw Error(`Invalid CAD surface frame.`);let u=c.clone().cross(l).normalize();return l.crossVectors(u,c),(t,n)=>{let r=s.clone(),d=l.clone(),f=u.clone();if(e===`plane`)r.addScaledVector(l,t).addScaledVector(u,n);else{let o=e===`cone`?Math.sin(a):0,s=e===`cone`?Math.cos(a):1,p=i+n*o,m=l.clone().multiplyScalar(Math.cos(t)).addScaledVector(u,Math.sin(t));r.addScaledVector(m,p).addScaledVector(c,n*s),d=l.clone().multiplyScalar(-p*Math.sin(t)).addScaledVector(u,p*Math.cos(t)),f=c.clone().multiplyScalar(s).addScaledVector(m,o)}let p=d.clone().cross(f).normalize().multiplyScalar(o?-1:1);return{point:r.toArray(),du:d.toArray(),dv:f.toArray(),normal:p.toArray()}}}function Ps(e,t,n){return 1e-12*Math.max(1,e.radius,Math.abs(t[1]),Math.abs(n[1]))}function Fs(e,t,n){return e.radius+Math.min(t[1]*Math.sin(e.semiAngle),n[1]*Math.sin(e.semiAngle))}function Is(e,t,n){if(e?.type===`cone`){let r=Fs(e,t,n);if(r<=Ps(e,t,n))return 0;if(!e.reversed)return r/Math.cos(e.semiAngle)}return e?.type===`cylinder`&&!e.reversed?e.radius:1/0}var Ls=[`#ffb358`,`#58caff`,`#c792ea`,`#7be0a0`,`#ff7f9c`,`#e6c07b`,`#8fa8ff`,`#5ee0d8`],Rs=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],zs=e=>Math.hypot(e[0],e[1],e[2]),Bs=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]);function Vs(e){let t=e=>Math.round(e*1e4)/1e4,n=zs(e.normal);return{centroid:e.centroid.map(t),normal:n>1e-9?e.normal.map(e=>t(e/n)):[0,0,0],area:t(e.area)}}var Hs=Math.cos(10*Math.PI/180);function Us(e){return Math.max(.05,.02*e)}function Ws(e,t,n){let r=Us(n),i=[];e.refs.forEach((e,n)=>{let a=zs(e.normal)>.5;t.forEach((t,o)=>{let s=Bs(e.centroid,t.centroid);if(s>r)return;let c=zs(t.normal)>.5;if(a!==c||a&&Rs(e.normal,t.normal)<Hs)return;let l=t.area/Math.max(e.area,1e-12);l<.8||l>1.25||i.push({r:n,f:o,cost:s/r+Math.abs(Math.log(l))})})}),i.sort((e,t)=>e.cost-t.cost);let a=new Set,o=new Set,s=[];for(let{r:e,f:t}of i)a.has(e)||o.has(t)||(a.add(e),o.add(t),s.push(t));return{faces:s.sort((e,t)=>e-t),lost:e.refs.length-a.size}}function Gs(e,t=`selection`){for(let n=1;;n++)if(!e.some(e=>e.name===`${t} ${n}`))return`${t} ${n}`}function Ks(e){if(!Array.isArray(e))throw Error(`Invalid named selections.`);let t=new Set;for(let n of e){let e=e=>Array.isArray(e)&&e.length===3&&e.every(Number.isFinite);if(typeof n?.name!=`string`||!n.name.trim()||n.name.length>80)throw Error(`A named selection needs a name.`);if(t.has(n.name))throw Error(`Two named selections are called "${n.name}".`);if(t.add(n.name),typeof n.color!=`string`||!/^#[0-9a-f]{6}$/i.test(n.color))throw Error(`Selection "${n.name}" has an invalid colour.`);if(!Array.isArray(n.refs)||!n.refs.every(t=>e(t?.centroid)&&e(t?.normal)&&Number.isFinite(t?.area)&&t.area>=0))throw Error(`Selection "${n.name}" has invalid faces.`)}return e}function qs(e){let t=[];for(let n of e.matchAll(/\bfaces\(\s*(["'])((?:\\.|(?!\1).)*)\1\s*\)/g))t.includes(n[2])||t.push(n[2]);return t}function Js(e,t,n){let r=JSON.stringify(n);return e.replace(/\bfaces\(\s*(["'])((?:\\.|(?!\1).)*)\1\s*\)/g,(e,n,i)=>i===t?`faces(${r})`:e)}var Ys=/\.stl$/i;function Xs(e){return typeof e==`string`&&e.length>0&&e.length<=120&&!/[\\/\u0000-\u001f]/.test(e)&&e.trim()===e}function Zs(e){if(!Array.isArray(e)||e.length>32)throw Error(`Invalid script files.`);let t=new Set;for(let n of e){if(!n||!Xs(n.name)||t.has(n.name))throw Error(`Invalid script file name.`);t.add(n.name);let e=n.text??n.base64;if(typeof e!=`string`||n.text!==void 0==(n.base64!==void 0)||e.length>112e5)throw Error(`Invalid script file ${n.name}.`)}}function Qs(e){if(!e||typeof e.code!=`string`||e.code.length>1e6||(e.files!==void 0&&Zs(e.files),e.generated!==void 0&&typeof e.generated!=`boolean`))throw Error(`Invalid project script.`);e.selections!==void 0&&Ks(e.selections)}function $s(e){let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function ec(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}async function tc(e){if(e.size>8e6)throw Error(`${e.name} is over 8 MB, too large to keep with a script.`);let t=e.name.replace(/[\\/\u0000-\u001f]/g,`_`).trim().slice(-120)||`file`;return Ys.test(t)?{name:t,base64:$s(new Uint8Array(await e.arrayBuffer()))}:{name:t,text:await e.text()}}var nc=e=>e.text===void 0?Math.floor(e.base64.length*3/4):new TextEncoder().encode(e.text).length;function rc(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if(e.length>=84){let n=t.getUint32(80,!0);if(84+n*50===e.length){let e=Array(n*9);for(let r=0;r<n;r++)for(let n=0;n<9;n++)e[r*9+n]=t.getFloat32(84+r*50+12+n*4,!0);return e}}let n=new TextDecoder().decode(e),r=[];for(let e of n.matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/gi))r.push(...e.slice(1,4).map(Number));if(!r.length||r.length%9||!r.every(Number.isFinite))throw Error(`This is not an STL file this studio can read.`);return Array.from(new Float32Array(r))}var ic={maximumOverhang:45,minimumWall:.8,minimumDrain:2.5,minimumHole:null};function ac(e={}){let t={...ic,...e};if(t.minimumHole!==null&&(!Number.isFinite(t.minimumHole)||t.minimumHole<=0))throw RangeError(`Enter a positive minimum hole diameter in mm.`);if(!Number.isFinite(t.minimumDrain)||t.minimumDrain<=0)throw RangeError(`Enter a positive minimum drain diameter in mm.`);if(!Number.isFinite(t.minimumWall)||t.minimumWall<=0)throw RangeError(`Enter a positive minimum wall in mm.`);if(!Number.isFinite(t.maximumOverhang)||t.maximumOverhang<0||t.maximumOverhang>90)throw RangeError(`Choose an overhang limit between 0 and 90 degrees.`);return t}var oc=Object.freeze({custom:Object.freeze(ac()),resin:Object.freeze({minimumWall:1,minimumHole:.5,maximumOverhang:80,minimumDrain:4}),polymer:Object.freeze({minimumWall:.7,minimumHole:1.5,maximumOverhang:90,minimumDrain:5}),metal:Object.freeze({minimumWall:.5,minimumHole:1.5,maximumOverhang:45,minimumDrain:5}),filament:Object.freeze({minimumWall:.8,minimumHole:2,maximumOverhang:45,minimumDrain:2})});function sc(e){if(e===void 0)return;if(e?.version!==1||typeof e.preset!=`string`||!Object.hasOwn(oc,e.preset))throw Error(`Unknown print check preset or version.`);let{preset:t,buildDirection:n=[0,0,1],edits:r={}}=e;if(!Array.isArray(n)||n.length!==3||!n.every(Number.isFinite)||!Math.hypot(...n)||!Number.isFinite(Math.hypot(...n)))throw Error(`Invalid build direction.`);if(!r||typeof r!=`object`||Array.isArray(r))throw Error(`Invalid preset edits.`);for(let[e,n]of Object.entries(r))if(!Object.hasOwn(oc[t],e)||!Number.isFinite(n)||(e===`maximumOverhang`?n<0||n>90:n<=0))throw Error(`Invalid process limit.`);return{version:1,preset:t,buildDirection:[...n],edits:{...r}}}function cc(e){let t=sc(e);return t?ac({...oc[t.preset],...t.edits}):ac()}Object.freeze({youngsModulus:2e3,poissonRatio:.35});function lc(e,t){if(!e||typeof e!=`object`)throw Error(`Invalid load case.`);let{held:n,loaded:r,force:i,youngsModulus:a,poissonRatio:o,faceAngle:s,spacing:c}=e,l=e=>Array.isArray(e)&&e.every((n,r)=>Number.isSafeInteger(n)&&n>=0&&(t===void 0||n<t)&&e.indexOf(n)===r);if(!l(n)||!l(r))throw Error(`The load case names faces the part does not have.`);if(n.some(e=>r.includes(e)))throw Error(`A face can be fixed or loaded, not both.`);if(!Array.isArray(i)||i.length!==3||!i.every(Number.isFinite))throw Error(`The load case force needs three finite components.`);if(!(a>0)||!(o>-1&&o<.5))throw Error(`The load case material is invalid.`);if(s!==void 0&&!(s>0&&s<=180))throw Error(`The load case face angle is invalid.`);if(c!==void 0&&!(c>0))throw Error(`The load case grid spacing is invalid.`)}var uc=24,dc=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]],fc=243;function pc(){return dc.map(e=>{let t=new Float64Array(576);for(let n=0;n<8;n++){let r=[0,1,2].map(t=>(e[t]+dc[n][t])/2);for(let e=0;e<8;e++){let i=1;for(let t=0;t<3;t++)i*=dc[e][t]?r[t]:1-r[t];if(i)for(let r=0;r<3;r++)t[(3*n+r)*uc+3*e+r]=i}}return t})}function mc(e,t,n,r,i){for(let n=0;n<uc;n++)for(let r=0;r<uc;r++){let a=0;for(let i=0;i<uc;i++)a+=t[n*uc+i]*e[i*uc+r];i[n*uc+r]=a}for(let t=0;t<uc;t++)for(let a=0;a<uc;a++){let o=0;for(let n=0;n<uc;n++)o+=e[n*uc+t]*i[n*uc+a];r[t*uc+a]+=n*o}}function hc(e){return e.map(e=>Math.ceil(e/2))}function gc(e){let t=[],n=[];for(let r=0;r<e;r++)r%2==0?(t.push([r/2]),n.push([1])):(t.push([(r-1)/2,(r+1)/2]),n.push([.5,.5]));return{nodes:t,weights:n}}function _c(e){let t=e.map(e=>e+1);return{elementDims:e,nodeDims:t,count:t[0]*t[1]*t[2],axes:t.map(gc)}}function vc(e,t,n){let[r,i,a]=e.nodeDims,o=e.stencil;for(let e=0,s=0;e<a;e++)for(let c=0;c<i;c++)for(let l=0;l<r;l++,s++){let u=0,d=0,f=0,p=s*fc;for(let n=-1;n<=1;n++){let s=e+n;if(!(s<0||s>=a))for(let e=-1;e<=1;e++){let a=c+e;if(!(a<0||a>=i))for(let c=-1;c<=1;c++){let m=l+c;if(m<0||m>=r)continue;let h=p+9*(c+1+3*(e+1)+9*(n+1)),g=3*(m+r*(a+i*s)),_=t[g],v=t[g+1],y=t[g+2];u+=o[h]*_+o[h+1]*v+o[h+2]*y,d+=o[h+3]*_+o[h+4]*v+o[h+5]*y,f+=o[h+6]*_+o[h+7]*v+o[h+8]*y}}}n[3*s]=u,n[3*s+1]=d,n[3*s+2]=f}return n}function yc(e,t,n){let r=pc(),i=e.elementMatrix,a=r.map(e=>{let t=new Float64Array(576);return mc(e,i,1,t,new Float64Array(576)),t}),[o,s,c]=e.dims,[l,u,d]=n.elementDims,[f,p]=n.nodeDims,m=new Float64Array(n.count*fc),h=new Float64Array(576),g=new Float64Array(576),_=new Float64Array(576),v=new Int32Array(uc),y=new Int32Array(8);for(let n=0;n<d;n++)for(let d=0;d<u;d++)for(let u=0;u<l;u++){h.fill(0);let l=!1;for(let f=0;f<8;f++){let[p,m,y]=dc[f],b=2*u+p,x=2*d+m,S=2*n+y;if(b>=o||x>=s||S>=c)continue;let C=e.stiffness[b+o*(x+s*S)];if(!C)continue;l=!0;let w=b+e.nodeDims[0]*(x+e.nodeDims[1]*S),T=!1;for(let n=0;n<8;n++){let r=3*(w+e.offsets[n]);for(let e=0;e<3;e++)v[3*n+e]=r+e,T||=t[r+e]===1}if(T){for(let e=0;e<uc;e++)for(let n=0;n<uc;n++)g[e*uc+n]=t[v[e]]||t[v[n]]?0:i[e*uc+n];mc(r[f],g,C,h,_)}else{let e=a[f];for(let t=0;t<e.length;t++)h[t]+=C*e[t]}}if(l){for(let e=0;e<8;e++){let[t,r,i]=dc[e];y[e]=u+t+f*(d+r+p*(n+i))}for(let e=0;e<8;e++)for(let t=0;t<8;t++){let n=dc[t][0]-dc[e][0]+1+3*(dc[t][1]-dc[e][1]+1)+9*(dc[t][2]-dc[e][2]+1),r=y[e]*fc+9*n;for(let n=0;n<3;n++)for(let i=0;i<3;i++)m[r+3*n+i]+=h[(3*e+n)*uc+3*t+i]}}}return m}function bc(e,t,n){let r=e.elementMatrix,[i,a]=e.dims,o=new Float64Array(n.count*fc),s=new Int32Array(8);for(let n=0;n<e.elementCount;n++){let c=e.stiffness[n];if(!c)continue;let l=n%i,u=Math.floor(n/i)%a,d=Math.floor(n/(i*a)),f=l+e.nodeDims[0]*(u+e.nodeDims[1]*d);for(let t=0;t<8;t++)s[t]=f+e.offsets[t];for(let e=0;e<8;e++)for(let n=0;n<8;n++){let i=dc[n][0]-dc[e][0]+1+3*(dc[n][1]-dc[e][1]+1)+9*(dc[n][2]-dc[e][2]+1),a=s[e]*fc+9*i;for(let i=0;i<3;i++)if(!t[3*s[e]+i])for(let l=0;l<3;l++)t[3*s[n]+l]||(o[a+3*i+l]+=c*r[(3*e+i)*uc+3*n+l])}}return o}function xc(e,t){let[n,r,i]=e.nodeDims,[a,o]=t.nodeDims,s=e.axes,c=e.stencil,l=new Float64Array(t.count*fc),u=[],d=[],f=[],p=[],m=(e,t,n,r,i)=>{r.length=0,i.length=0;let[a,o,c]=s;for(let s=0;s<c.nodes[n].length;s++)for(let l=0;l<o.nodes[t].length;l++)for(let u=0;u<a.nodes[e].length;u++)r.push([a.nodes[e][u],o.nodes[t][l],c.nodes[n][s]]),i.push(a.weights[e][u]*o.weights[t][l]*c.weights[n][s])};for(let e=0,t=0;e<i;e++)for(let i=0;i<r;i++)for(let r=0;r<n;r++,t++){let n=t*fc;m(r,i,e,u,d);for(let t=0;t<27;t++){let s=n+9*t,h=!1;for(let e=0;e<9;e++)if(c[s+e]){h=!0;break}if(h){m(r+t%3-1,i+Math.floor(t/3)%3-1,e+Math.floor(t/9)-1,f,p);for(let e=0;e<u.length;e++){let[t,n,r]=u[e],i=(t+a*(n+o*r))*fc;for(let a=0;a<f.length;a++){let[o,u,m]=f[a],h=o-t+1+3*(u-n+1)+9*(m-r+1),g=d[e]*p[a],_=i+9*h;for(let e=0;e<9;e++)l[_+e]+=g*c[s+e]}}}}}return l}function Sc(e,t,n,r,i){let[a,o,s]=e.nodeDims,[c,l]=t.nodeDims,[u,d,f]=e.axes;for(let e=0,t=0;e<s;e++)for(let s=0;s<o;s++)for(let o=0;o<a;o++,t++){let a=0,p=0,m=0;for(let t=0;t<f.nodes[e].length;t++)for(let r=0;r<d.nodes[s].length;r++)for(let i=0;i<u.nodes[o].length;i++){let h=u.weights[o][i]*d.weights[s][r]*f.weights[e][t],g=3*(u.nodes[o][i]+c*(d.nodes[s][r]+l*f.nodes[e][t]));a+=h*n[g],p+=h*n[g+1],m+=h*n[g+2]}let h=3*t;i[h]||(r[h]+=a),i[h+1]||(r[h+1]+=p),i[h+2]||(r[h+2]+=m)}}function Cc(e,t,n,r,i){r.fill(0);let[a,o,s]=e.nodeDims,[c,l]=t.nodeDims,[u,d,f]=e.axes;for(let e=0,t=0;e<s;e++)for(let i=0;i<o;i++)for(let o=0;o<a;o++,t++){let a=3*t,s=n[a],p=n[a+1],m=n[a+2];if(s||p||m)for(let t=0;t<f.nodes[e].length;t++)for(let n=0;n<d.nodes[i].length;n++)for(let a=0;a<u.nodes[o].length;a++){let h=u.weights[o][a]*d.weights[i][n]*f.weights[e][t],g=3*(u.nodes[o][a]+c*(d.nodes[i][n]+l*f.nodes[e][t]));r[g]+=h*s,r[g+1]+=h*p,r[g+2]+=h*m}}for(let e=0;e<r.length;e++)i[e]&&(r[e]=0)}function wc(e,t,n,r=20){let i=new Float64Array(n),a=new Float64Array(n);for(let e=0;e<n;e++)i[e]=t[e]?1+.37*Math.sin(1.7*e+.3):0;let o=0;for(let s=0;s<r;s++){let r=0;for(let e=0;e<n;e++)r+=i[e]*i[e];if(r=Math.sqrt(r),!r)return 1;for(let e=0;e<n;e++)i[e]/=r;e(i,a);for(let e=0;e<n;e++)a[e]*=t[e];let s=0;for(let e=0;e<n;e++)s+=i[e]*a[e];o=s,[i,a]=[a,i]}return o}function Tc(e){let t=Array.from({length:uc},(t,n)=>1/Math.sqrt(e[n*25])),n=new Float64Array(uc).fill(1),r=new Float64Array(uc),i=0;for(let a=0;a<500;a++){for(let i=0;i<uc;i++){let a=0;for(let r=0;r<uc;r++)a+=t[i]*e[i*uc+r]*t[r]*n[r];r[i]=a}let a=Math.hypot(...r);i=a/Math.hypot(...n);for(let e=0;e<uc;e++)n[e]=r[e]/a}return i}function Ec(e){let t=3*e.count,n=[];for(let r=0;r<t;r++)e.held[r]||n.push(r);let r=n.length,i=new Int32Array(t).fill(-1);n.forEach((e,t)=>{i[e]=t});let a=new Float64Array(r*r),[o,s]=e.nodeDims;for(let t=0;t<r;t++){let c=n[t],l=Math.floor(c/3),u=c%3,d=l%o,f=Math.floor(l/o)%s,p=Math.floor(l/(o*s));for(let n=0;n<27;n++){let c=d+n%3-1,m=f+Math.floor(n/3)%3-1,h=p+Math.floor(n/9)-1;if(c<0||m<0||h<0||c>=o||m>=s||h>=e.nodeDims[2])continue;let g=c+o*(m+s*h);for(let o=0;o<3;o++){let s=i[3*g+o];s>=0&&(a[t*r+s]=e.stencil[l*fc+9*n+3*u+o])}}}let c=0;for(let e=0;e<r;e++)c=Math.max(c,a[e*r+e]);let l=new Uint8Array(r);for(let e=0;e<r;e++){let t=a[e*r+e];for(let n=0;n<e;n++)t-=a[e*r+n]**2;if(!(t>c*1e-13)){l[e]=1;for(let t=e;t<r;t++)a[t*r+e]=0;continue}let n=Math.sqrt(t);a[e*r+e]=n;for(let t=e+1;t<r;t++){let i=a[t*r+e];for(let n=0;n<e;n++)i-=a[t*r+n]*a[e*r+n];a[t*r+e]=i/n}}let u=new Float64Array(r);return(e,t)=>{for(let t=0;t<r;t++){if(l[t]){u[t]=0;continue}let i=e[n[t]];for(let e=0;e<t;e++)i-=a[t*r+e]*u[e];u[t]=i/a[t*r+t]}for(let e=r-1;e>=0;e--){if(l[e]){u[e]=0;continue}let t=u[e];for(let n=e+1;n<r;n++)t-=a[n*r+e]*u[n];u[e]=t/a[e*r+e]}t.fill(0);for(let e=0;e<r;e++)t[n[e]]=u[e]}}function Dc(e,t){let n=3*e.count;e.inverse=new Float64Array(n);for(let r=0;r<n;r++){let n=t(r);e.held[r]||!(n>0)?e.held[r]=1:e.inverse[r]=1/n}e.x=new Float64Array(n),e.b=new Float64Array(n),e.r=new Float64Array(n)}function Oc(e,{multiply:t,diagonal:n,held:r,coarsestDofs:i=500}){let a={..._c(e.dims),held:Uint8Array.from(r)};Dc(a,e=>n[e]),a.apply=(e,n)=>{t(e,n);for(let e=0;e<n.length;e++)a.held[e]&&(n[e]=0)},a.omega=4/(3*Tc(e.elementMatrix));let o=[a];for(;3*o.at(-1).count>i;){let t=o.at(-1),n=_c(hc(t.elementDims));if(n.count>=t.count)break;n.stencil=o.length===1?yc(e,a.held,n):xc(t,n),n.held=new Uint8Array(3*n.count),Dc(n,e=>n.stencil[Math.floor(e/3)*fc+117+e%3*4]),n.apply=(e,t)=>{vc(n,e,t);for(let e=0;e<t.length;e++)n.held[e]&&(t[e]=0)},n.omega=4/(3*1.1*wc(n.apply,n.inverse,3*n.count)),o.push(n)}let s=o.at(-1);s.stencil??=bc(e,a.held,a),s.solve=Ec(s);let c=(e,t,n)=>{let r=o[e];if(e===o.length-1){r.solve(t,n);return}let{inverse:i,omega:a,r:s}=r,l=t.length;for(let e=0;e<l;e++)n[e]=a*i[e]*t[e];r.apply(n,s);for(let e=0;e<l;e++)s[e]=t[e]-s[e];let u=o[e+1];Cc(r,u,s,u.b,u.held),c(e+1,u.b,u.x),Sc(r,u,u.x,n,r.held),r.apply(n,s);for(let e=0;e<l;e++)n[e]+=a*i[e]*(t[e]-s[e])};return{levels:o.length,hierarchy:o,coarsestDofs:3*s.count,apply(e,t){return c(0,e,t),t}}}var kc=3,Ac=8,jc=24,Mc=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];function Nc({youngsModulus:e,poissonRatio:t}={}){if(!Number.isFinite(e)||e<=0)throw Error(`Enter a Young’s modulus above 0 MPa.`);if(!Number.isFinite(t)||t<=-1||t>=.5)throw Error(`Enter a Poisson ratio greater than −1 and less than 0.5.`)}var Pc=Object.freeze([`incompatible`,`trilinear`]),Fc=9;function Ic(e,t=`incompatible`){if(Nc({youngsModulus:1,poissonRatio:e}),!Pc.includes(t))throw Error(`Unknown voxel element "${t}": use ${Pc.join(` or `)}.`);let n=e,r=n/((1+n)*(1-2*n)),i=1/(2*(1+n)),a=[[r+2*i,r,r,0,0,0],[r,r+2*i,r,0,0,0],[r,r,r+2*i,0,0,0],[0,0,0,i,0,0],[0,0,0,0,i,0],[0,0,0,0,0,i]],o=[.5-.5/Math.sqrt(3),.5+.5/Math.sqrt(3)],s=new Float64Array(1089),c=Array.from({length:6},()=>new Float64Array(33)),l=Array.from({length:6},()=>new Float64Array(33)),u=(e,t,n)=>{c[t][e]=n[t],t===0&&(c[3][e]=n[1],c[5][e]=n[2]),t===1&&(c[3][e]=n[0],c[4][e]=n[2]),t===2&&(c[4][e]=n[1],c[5][e]=n[0])};for(let e of o)for(let t of o)for(let n of o){let r=[n,t,e];for(let e of c)e.fill(0);for(let e=0;e<Ac;e++){let t=Mc[e].map((e,t)=>e?r[t]:1-r[t]),n=Mc[e].map(e=>e?1:-1),i=[n[0]*t[1]*t[2],t[0]*n[1]*t[2],t[0]*t[1]*n[2]];for(let t=0;t<3;t++)u(3*e+t,t,i)}for(let e=0;e<3;e++){let t=[0,0,0];t[e]=4*(1-2*r[e]);for(let n=0;n<3;n++)u(jc+3*e+n,n,t)}for(let e=0;e<6;e++)for(let t=0;t<33;t++){let n=0;for(let r=0;r<6;r++)n+=a[e][r]*c[r][t];l[e][t]=n}for(let e=0;e<33;e++)for(let t=0;t<33;t++){let n=0;for(let r=0;r<6;r++)n+=c[r][e]*l[r][t];s[e*33+t]+=n/8}}let d=new Float64Array(576);for(let e=0;e<jc;e++)for(let t=0;t<jc;t++)d[e*jc+t]=s[e*33+t];if(t===`trilinear`)return d;let f=new Float64Array(81);for(let e=0;e<Fc;e++)for(let t=0;t<=e;t++){let n=s[(jc+e)*33+jc+t];for(let r=0;r<t;r++)n-=f[e*Fc+r]*f[t*Fc+r];f[e*Fc+t]=e===t?Math.sqrt(n):n/f[t*Fc+t]}let p=new Float64Array(Fc);for(let e=0;e<jc;e++){for(let t=0;t<Fc;t++){let n=s[(jc+t)*33+e];for(let e=0;e<t;e++)n-=f[t*Fc+e]*p[e];p[t]=n/f[t*Fc+t]}for(let e=8;e>=0;e--){let t=p[e];for(let n=e+1;n<Fc;n++)t-=f[n*Fc+e]*p[n];p[e]=t/f[e*Fc+e]}for(let t=0;t<jc;t++){let n=0;for(let e=0;e<Fc;e++)n+=s[t*33+jc+e]*p[e];d[t*jc+e]-=n}}for(let e=0;e<jc;e++)for(let t=e+1;t<jc;t++){let n=.5*(d[e*jc+t]+d[t*jc+e]);d[e*jc+t]=n,d[t*jc+e]=n}return d}function Lc({dims:e,spacing:t,origin:n=[0,0,0],youngsModulus:r,poissonRatio:i,stiffness:a,element:o=`incompatible`}){if(!Array.isArray(e)||e.length!==3||!e.every(e=>Number.isInteger(e)&&e>0))throw Error(`The analysis grid needs a whole number of voxels above 0 along each axis.`);if(!Number.isFinite(t)||t<=0)throw Error(`The analysis grid spacing must be above 0 mm.`);if(!Array.isArray(n)||n.length!==3||!n.every(Number.isFinite))throw Error(`The analysis grid origin must be three finite coordinates.`);Nc({youngsModulus:r,poissonRatio:i});let[s,c,l]=e,u=s*c*l,d=[s+1,c+1,l+1],f=d[0]*d[1]*d[2];if(a===void 0&&(a=new Float64Array(u).fill(1)),a.length!==u)throw Error(`The stiffness field needs ${u} voxel values.`);for(let e of a)if(!(e>=0&&e<=1))throw Error(`Voxel stiffness factors must lie between 0 and 1.`);let p=Ic(i,o),m=new Float64Array(p.length);for(let e=0;e<p.length;e++)m[e]=p[e]*r*t;let h=d[0]*d[1],g=Mc.map(([e,t,n])=>e+t*d[0]+n*h);return{dims:[s,c,l],nodeDims:d,spacing:t,origin:[...n],youngsModulus:r,poissonRatio:i,element:o,elementCount:u,nodeCount:f,dofCount:f*kc,stiffness:a,elementMatrix:m,offsets:g}}var Rc=(e,t,n,r)=>t+e.nodeDims[0]*(n+e.nodeDims[1]*r);function zc(e,t){let[n,r]=e.nodeDims,i=t%n,a=Math.floor(t/n)%r,o=Math.floor(t/(n*r));return[e.origin[0]+i*e.spacing,e.origin[1]+a*e.spacing,e.origin[2]+o*e.spacing]}function Bc(e,t){let[n,r]=e.dims;return Rc(e,t%n,Math.floor(t/n)%r,Math.floor(t/(n*r)))}function Vc(e,t){let n=Bc(e,t);return e.offsets.map(e=>n+e)}function Hc(e,t,n,r=e.stiffness){n.fill(0);let{elementMatrix:i,offsets:a,dims:[o,s,c]}=e,l=new Int32Array(jc),u=new Float64Array(jc),d=0;for(let f=0;f<c;f++)for(let c=0;c<s;c++)for(let s=0;s<o;s++,d++){let o=r[d];if(!o)continue;let p=Rc(e,s,c,f);for(let e=0;e<Ac;e++){let n=(p+a[e])*3;l[3*e]=n,l[3*e+1]=n+1,l[3*e+2]=n+2,u[3*e]=t[n],u[3*e+1]=t[n+1],u[3*e+2]=t[n+2]}for(let e=0,t=0;e<jc;e++,t+=jc){let r=0;for(let e=0;e<jc;e++)r+=i[t+e]*u[e];n[l[e]]+=o*r}}return n}function Uc(e){let t=new Float64Array(e.dofCount);for(let n=0;n<e.elementCount;n++){let r=e.stiffness[n];if(!r)continue;let i=Bc(e,n);for(let n=0;n<Ac;n++){let a=(i+e.offsets[n])*3;for(let i=0;i<3;i++)t[a+i]+=r*e.elementMatrix[(3*n+i)*25]}}return t}function Wc(e){let t=new Uint8Array(e.nodeCount);for(let n=0;n<e.elementCount;n++)if(e.stiffness[n])for(let r of Vc(e,n))t[r]=1;return t}function Gc(e){let t=new Int32Array(e.nodeCount).map((e,t)=>t),n=e=>{for(;t[e]!==e;)t[e]=t[t[e]],e=t[e];return e},r=new Uint8Array(e.nodeCount);for(let i=0;i<e.elementCount;i++){if(!e.stiffness[i])continue;let a=Vc(e,i),o=n(a[0]);for(let e of a){r[e]=1;let i=n(e);i!==o&&(t[i]=o)}}let i=new Int32Array(e.nodeCount).fill(-1),a=new Map;for(let t=0;t<e.nodeCount;t++){if(!r[t])continue;let e=n(t);a.has(e)||a.set(e,a.size),i[t]=a.get(e)}return{label:i,count:a.size}}function Kc(e,t,n){let{label:r,count:i}=n,a=Array.from({length:i},()=>[0,0,0,0]),o=Array.from({length:i},()=>[1/0,-1/0,1/0,-1/0,1/0,-1/0]);for(let t=0;t<e.nodeCount;t++){let n=r[t];if(n<0)continue;let i=zc(e,t);for(let e=0;e<3;e++)a[n][e]+=i[e],o[n][2*e]=Math.min(o[n][2*e],i[e]),o[n][2*e+1]=Math.max(o[n][2*e+1],i[e]);a[n][3]++}let s=Array.from({length:i},()=>new Float64Array(36)),c=new Int32Array(i),l=new Float64Array(6);for(let n=0;n<e.nodeCount;n++){let i=r[n];if(i<0)continue;let[u,d,f,p]=a[i],m=o[i],h=Math.max(m[1]-m[0],m[3]-m[2],m[5]-m[4],e.spacing),g=zc(e,n),_=(g[0]-u/p)/h,v=(g[1]-d/p)/h,y=(g[2]-f/p)/h;for(let e=0;e<3;e++){if(!t[3*n+e])continue;c[i]++,l.fill(0),l[e]=1,l[3]=[0,-y,v][e],l[4]=[y,0,-_][e],l[5]=[-v,_,0][e];let r=s[i];for(let e=0;e<6;e++)for(let t=0;t<6;t++)r[e*6+t]+=l[e]*l[t]}}let u=[`translation along X`,`translation along Y`,`translation along Z`,`rotation about X`,`rotation about Y`,`rotation about Z`],d=[];for(let e=0;e<i;e++){if(!c[e]){d.push({piece:e,free:u.slice(),message:`Piece ${e+1} of the part has no support.`});continue}let t=qc(s[e]).map(e=>u[e]);t.length&&d.push({piece:e,free:t,message:`The supports leave piece ${e+1} free in ${t.join(`, `)}.`})}return d}function qc(e){let t=Float64Array.from(e),n=[0,1,2,3,4,5],r=Math.max(...n.map(e=>t[e*7])),i=Math.max(r,1)*1e-10,a=[];for(let e=0;e<6;e++){let r=-1,o=i;for(let i=e;i<6;i++)t[n[i]*7]>o&&(o=t[n[i]*7],r=i);if(r<0){a.push(...n.slice(e));break}[n[e],n[r]]=[n[r],n[e]];let s=n[e],c=Math.sqrt(t[s*7]);for(let r=e+1;r<6;r++)t[n[r]*6+s]/=c;for(let r=e+1;r<6;r++)for(let i=e+1;i<6;i++)t[n[r]*6+n[i]]-=t[n[r]*6+s]*t[n[i]*6+s]}return a.sort((e,t)=>e-t)}function Jc(e,t){let n=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r];return n}function Yc(e,{supports:t,forces:n}){if(!(t instanceof Uint8Array)||t.length!==e.dofCount)throw Error(`Supports need ${e.dofCount} degree-of-freedom flags.`);if(n.length!==e.dofCount)throw Error(`Forces need ${e.dofCount} degree-of-freedom values.`);let r=Gc(e);if(!r.count)throw Error(`The analysis grid contains no material.`);let i=0,a=0,o=0;for(let s=0;s<e.nodeCount;s++){let e=t[3*s]||t[3*s+1]||t[3*s+2],c=n[3*s]||n[3*s+1]||n[3*s+2];if(!Number.isFinite(n[3*s])||!Number.isFinite(n[3*s+1])||!Number.isFinite(n[3*s+2]))throw Error(`Forces must be finite.`);r.label[s]<0?(e&&a++,c&&o++):e&&i++}if(o)throw Error(`${o} loaded node${o===1?` has`:`s have`} no material on the analysis grid.`);if(!i)throw Error(a?`Every support was lost when the part was placed on the analysis grid.`:`Select at least one support.`);let s=new Uint8Array(e.dofCount);for(let n=0;n<e.dofCount;n++)s[n]=t[n]&&r.label[Math.floor(n/3)]>=0;let c=Kc(e,s,r);if(c.length){let e=Error(c.map(e=>e.message).join(` `));throw e.unsupported=c,e}return{ignoredSupportNodes:a,pieces:r.count}}var Xc=[`multigrid`,`jacobi`],Zc=e=>Math.max(1e3,10*Math.max(...e.nodeDims)**2);function Qc(e,{supports:t,forces:n,prescribed:r,initial:i,tolerance:a=1e-8,maxIterations:o,onProgress:s,shouldCancel:c,progressInterval:l=50,preconditioner:u=`multigrid`}){let d=Yc(e,{supports:t,forces:n});if(!(a>0&&a<1))throw Error(`The solver tolerance must lie between 0 and 1.`);if(!Xc.includes(u))throw Error(`Unknown preconditioner ${u}.`);let f=e.dofCount;if(o??=Zc(e),!(Number.isSafeInteger(o)&&o>=0))throw Error(`maxIterations must be a whole number, zero or more.`);let p=Wc(e),m=new Uint8Array(f);for(let e=0;e<f;e++)m[e]=t[e]||!p[Math.floor(e/3)];let h=new Float64Array(f);if(r){if(r.length!==f)throw Error(`Prescribed displacements need ${f} values.`);for(let e=0;e<f;e++)if(t[e]&&p[Math.floor(e/3)]){if(!Number.isFinite(r[e]))throw Error(`Prescribed displacements must be finite.`);h[e]=r[e]}}let g=new Float64Array(f);Hc(e,h,g);let _=new Float64Array(f);for(let e=0;e<f;e++)_[e]=m[e]?0:n[e]-g[e];let v=Uc(e),y=new Float64Array(f);for(let e=0;e<f;e++)y[e]=m[e]?0:1/v[e];let b=u===`multigrid`?Oc(e,{multiply:(t,n)=>Hc(e,t,n),diagonal:v,held:m}):null,x=b?(e,t)=>b.apply(e,t):(e,t)=>{for(let n=0;n<f;n++)t[n]=y[n]*e[n]},S=new Float64Array(f);if(i){if(i.length!==f)throw Error(`The starting displacement needs ${f} values.`);for(let e=0;e<f;e++)!m[e]&&Number.isFinite(i[e])&&(S[e]=i[e])}let C=new Float64Array(f),w=new Float64Array(f),T=new Float64Array(f),E=new Float64Array(f);Hc(e,S,E);for(let e=0;e<f;e++)C[e]=m[e]?0:_[e]-E[e];let D=Math.sqrt(Jc(_,_)),O=D||1,k=Math.sqrt(Jc(C,C))/O,A=D===0||k<=a?`converged`:`iteration-limit`,j=0,ee;if(D===0&&(S.fill(0),C.fill(0),k=0),A!==`converged`){x(C,w);for(let e=0;e<f;e++)T[e]=w[e];let t=Jc(C,w),n=1/0;for(;j<o;){if(c&&j%l===0&&c()){A=`cancelled`;break}Hc(e,T,E);for(let e=0;e<f;e++)m[e]&&(E[e]=0);let r=Jc(T,E);if(!(r>0)||!Number.isFinite(r)){A=`failed`,ee=`The stiffness matrix is not positive definite: part of the model can move without resistance.`;break}let i=t/r;for(let e=0;e<f;e++)S[e]+=i*T[e],C[e]-=i*E[e];if(j++,k=Math.sqrt(Jc(C,C))/O,s&&j%l===0&&s({iteration:j,residual:k}),k<=a){Hc(e,S,E);for(let e=0;e<f;e++)C[e]=m[e]?0:_[e]-E[e];if(k=Math.sqrt(Jc(C,C))/O,k<=a){A=`converged`;break}if(k>.5*n){A=`stalled`,ee=$c(k,a);break}n=k,x(C,w),t=Jc(C,w);for(let e=0;e<f;e++)T[e]=w[e];continue}x(C,w);let o=Jc(C,w),u=o/t;t=o;for(let e=0;e<f;e++)T[e]=w[e]+u*T[e]}}let M=new Float64Array(f);for(let e=0;e<f;e++)M[e]=S[e]+h[e];Hc(e,M,g);let te=new Float64Array(f),ne=0;for(let e=0;e<f;e++)t[e]&&p[Math.floor(e/3)]?te[e]=g[e]-n[e]:m[e]||(ne+=(n[e]-g[e])**2);return{status:A,failure:ee,iterations:j,residual:Math.sqrt(ne)/O,tolerance:a,displacement:M,reactions:te,compliance:Jc(n,M),strainEnergy:Jc(M,g)/2,spacing:e.spacing,ignoredSupportNodes:d.ignoredSupportNodes,pieces:d.pieces,preconditioner:u,multigridLevels:b?.levels??0}}var $c=(e,t)=>`Rounding error stopped the solve at a relative residual of ${e.toExponential(2)}, above the tolerance ${t}. Loosen the tolerance.`;function el(e,t,n=[0,0,0]){let r=[0,0,0],i=[0,0,0];for(let a=0;a<e.nodeCount;a++){let o=t[3*a],s=t[3*a+1],c=t[3*a+2];if(!o&&!s&&!c)continue;let[l,u,d]=zc(e,a).map((e,t)=>e-n[t]);r[0]+=o,r[1]+=s,r[2]+=c,i[0]+=u*c-d*s,i[1]+=d*o-l*c,i[2]+=l*s-u*o}return{force:r,moment:i}}function tl(e,t,n){let{force:r}=el(e,t),i=Math.hypot(...r);if(!i)throw Error(`The applied forces cancel out; there is no load direction.`);let a=r.map(e=>e/i),o=0,s=0;for(let r=0;r<e.nodeCount;r++){let e=Math.hypot(t[3*r],t[3*r+1],t[3*r+2]);e&&(o+=e*(a[0]*n[3*r]+a[1]*n[3*r+1]+a[2]*n[3*r+2]),s+=e)}return o/s}Object.freeze({excluded:0,designable:1,preserved:2});var nl=12e4,rl=4e6,il=e=>e.max.map((t,n)=>t-e.min[n]),al=e=>Number(e.toPrecision(2));function ol(e,t=nl){let[n,r,i]=il(e);return al(Math.cbrt(n*r*i/t))}function sl(e,t){if(!(Number.isFinite(t)&&t>0))throw Error(`The analysis grid spacing must be above 0 mm.`);let n=il(e).map(e=>Math.max(1,Math.ceil(e/t-1e-9)));return{dims:n,spacing:t,origin:e.min.map((r,i)=>(r+e.max[i])/2-n[i]*t/2),count:n[0]*n[1]*n[2]}}function cl(e){let t=e[0]*e[1]*e[2],n=(e[0]+1)*(e[1]+1)*(e[2]+1);return Math.round(t*260+n*3*8*10)}function ll(e){return e>=1024**3?`${(e/1024**3).toFixed(1)} GB`:`${Math.max(1,Math.round(e/1024**2))} MB`}function ul(e,t){let n=sl(e,t);if(n.count>4e6)throw Error(`A ${t} mm grid has ${n.count.toLocaleString(`en-US`)} voxels, more than the ${rl.toLocaleString(`en-US`)} the analysis allows. Use a larger spacing.`);return n}var dl=e=>Error(`No voxel centre of the ${e} mm grid lies inside the part. Use a smaller spacing.`),fl=(e,t)=>Error(`No voxel of the ${e} mm grid lies on the ${t} faces. Use a smaller grid spacing, or choose larger faces.`);function pl(e){if(lc(e),!e.held.length)throw Error(`Select at least one fixed face.`);if(!e.loaded.length)throw Error(`Choose at least one face to load.`);if(!Math.hypot(...e.force))throw Error(`Enter a force that is not zero.`)}var ml=e=>({positions:e,indices:new Uint32Array}),hl=({dims:e,spacing:t,origin:n})=>({dims:e,spacing:t,origin:n});function gl({positions:e,tags:t,bounds:n,spacing:r,regions:i=[],loadCase:a}){pl(a);let o=ul(n,r),{held:s,loaded:c,force:l}=a;return{header:{check:`voxel-setup`,grid:hl(o),bounds:{min:n.min,max:n.max},regions:i.filter(e=>[`preserve`,`exclude`].includes(e.mode)).map(({mode:e,shape:t=`box`,center:n,size:r,name:i,positions:a})=>t===`mesh`?{mode:e,shape:t,name:i,positions:Array.from(a)}:{mode:e,shape:t,center:n,size:r}),held:s,loaded:c,force:l},mesh:ml(e),arrays:{tags:t instanceof Uint32Array?t:Uint32Array.from(t)}}}function _l({header:e},{report:t,arrays:n}){let{dims:r,spacing:i,origin:a}=e.grid;if(!t.materialCount)throw dl(i);if(!t.heldFaces)throw fl(i,`held`);if(!t.loadedFaces)throw fl(i,`loaded`);let{material:o,design:s,surfaceDistance:c,supports:l,forces:u}=n;return{grid:{dims:r,spacing:i,origin:a,count:r[0]*r[1]*r[2],material:o,design:s,surfaceDistance:c,materialCount:t.materialCount,preservedCount:t.preservedCount},supports:l,forces:u,heldFaces:t.heldFaces,loadedFaces:t.loadedFaces}}function vl({grid:e,loadCase:t,displacement:n,positions:r}){return{header:{check:`voxel-results`,grid:hl(e),youngsModulus:t.youngsModulus,poissonRatio:t.poissonRatio,voxelVolume:e.spacing**3},mesh:ml(r),arrays:{material:e.material,displacement:n}}}var yl=({report:{largestDisplacement:e,largestEnergy:t},arrays:n})=>({energy:n.energy,cornerDisplacement:n.cornerDisplacement,cornerEnergy:n.cornerEnergy,largestDisplacement:e,largestEnergy:t}),bl=[[.16,.2,.5],[.13,.55,.6],[.35,.75,.38],[.98,.86,.25]];function xl(e,t,n=`linear`){let r=new Float32Array(3*e.length);t||=1;for(let i=0;i<e.length;i++){let a=e[i],o=[.55,.55,.55];if(Number.isFinite(a)){let e=(n===`log`?Math.max(0,Math.min(1,1+Math.log10(Math.max(a,1e-300)/t)/3)):Math.max(0,Math.min(1,a/t)))*(bl.length-1),r=Math.min(bl.length-2,Math.floor(e)),i=e-r;o=bl[r].map((e,t)=>e+i*(bl[r+1][t]-e))}r.set(o,3*i)}return r}var Sl=1.25,Cl=.05,wl=.02,Tl=e=>e.max.map((t,n)=>t-e.min[n]),El=e=>Number(e.toPrecision(3));function Dl(e={}){let t=[e.thickness,e.thicknessEnd,e.shell>0?e.shell:void 0],n=e.thicknessFields;n?.layers?.length&&t.push(n.minimum??.1);for(let n of e.regions??[])n.mode===`thickness`&&t.push(n.thickness);let r=t.filter(e=>Number.isFinite(e)&&e>0);return r.length?Math.min(...r):null}function Ol(e,{thinnest:t,finest:n,maxVoxels:r=rl,levels:i=3,ratio:a=Sl}={}){let o=n>0?n:Math.min(ol(e),t>0?t/3:1/0),[s,c,l]=Tl(e),u=El(Math.cbrt(s*c*l/r)*1.0001);for(;sl(e,u).count>r;)u=El(u*1.01);let d=o<u,f=d?u:El(o),p=[];for(let e=i-1;e>=0;e--)p.push(El(f*a**e));return{spacings:p,finest:f,wanted:El(o),limited:d,voxelsAcross:t>0?t/f:null}}function kl(e,t,n,r){let i=n.status===`converged`;return{spacing:e.spacing,dims:e.dims,voxels:e.materialCount,volume:e.volume-t.droppedVolume,droppedVolume:t.droppedVolume,droppedPieces:t.droppedPieces,heldFaces:t.heldFaces,loadedFaces:t.loadedFaces,status:n.status,iterations:n.iterations,residual:n.residual,compliance:i?n.compliance:NaN,displacement:i?tl(t.model,t.forces,n.displacement):NaN,engine:n.engine??`browser`,seconds:r}}function Al(e,{meshVolume:t,tolerance:n=Cl,volumeTolerance:r=wl,limited:i=!1,voxelsAcross:a}={}){let o=[],s=e.filter(e=>e.status===`converged`);s.length<e.length&&o.push(`a solve stopped before converging`);let c=NaN,l=NaN,u=NaN,d=NaN;if(s.length>=2){let e=s.at(-1),t=s.at(-2),r=e.compliance-t.compliance,i=t.spacing/e.spacing;if(c=r/e.compliance,s.length>=3){let n=t.compliance-s.at(-3).compliance;n*r>0&&Math.abs(r)<Math.abs(n)?d=Math.min(3,Math.max(.5,Math.log(Math.abs(n)/Math.abs(r))/Math.log(s.at(-3).spacing/t.spacing))):n*r<=0?l=Math.max(...s.map(t=>Math.abs(t.compliance-e.compliance)))/e.compliance:o.push(`the compliance changes more with each finer grid, so the grids are still too coarse to judge`)}else d=1;if(Number.isFinite(d)){let t=r/(i**d-1);u=e.compliance+t,l=Math.abs(t)/e.compliance}Number.isFinite(l)&&!(l<=n)&&o.push(`the finest grid's compliance may still be ${(100*l).toFixed(1)}% off (limit ${100*n}%)`)}else o.push(`fewer than two grids solved`);let f=s.at(-1),p=NaN;return f&&t>0&&(p=(f.volume-t)/t,Math.abs(p)<=r||o.push(`the voxels hold ${(100*p).toFixed(1)}% of the mesh volume off (limit ${100*r}%)`)),f?.droppedVolume>0&&t>0&&f.droppedVolume>.01*t&&o.push(`${(100*f.droppedVolume/t).toFixed(1)}% of the material does not connect to the held faces and was left out`),i?o.push(`the grid the design needs does not fit in memory, so a coarser one was used`):a!=null&&a<2&&o.push(`the thinnest feature is only ${a.toFixed(1)} voxels across`),{verified:!o.length,change:c,error:l,extrapolated:u,order:d,volumeError:p,reasons:o}}function jl(e){if(!e)return`solid`;let t=e.thicknessFields?.layers??[];if(t.some(e=>e.data?.analysis))return`graded`;let n=e.gradient&&e.gradient!==`none`&&e.thicknessEnd!==void 0&&e.thicknessEnd!==e.thickness;return!t.length&&!n&&!(e.regions??[]).some(e=>e.mode===`thickness`)?`uniform`:`varied`}var Ml={solid:`Full solid`,uniform:`Uniform lattice`,graded:`Graded lattice (from analysis)`,varied:`Lattice (other thickness variation)`};function Nl(e){let t=()=>{throw Error(`Invalid lattice check results.`)};(!Array.isArray(e)||e.length>Object.keys(Ml).length)&&t();let n=e=>e===null||typeof e==`number`&&(Number.isFinite(e)||Number.isNaN(e)),r=new Set;for(let i of e)i&&typeof i==`object`&&i.kind in Ml&&!r.has(i.kind)||t(),r.add(i.kind),(typeof i.label!=`string`||typeof i.loadKey!=`string`||typeof i.verified!=`boolean`)&&t(),[`volume`,`compliance`,`displacement`,`spacing`,`seconds`].every(e=>n(i[e]))||t(),Array.isArray(i.reasons)&&i.reasons.every(e=>typeof e==`string`)||t(),(!Array.isArray(i.levels)||i.levels.length>8||!i.levels.every(e=>e&&[`spacing`,`compliance`,`volume`,`iterations`].every(t=>n(e[t]))))&&t();return e}function Pl(e){Wt(e.pattern)?c(e):d(e)}var Fl=0x53494d50;function Il(e,t){(e>1048576||t>9e6)&&k(`This project contains large geometry or settings. Loading and saving it may use substantial memory.`)}var Ll=new TextEncoder;function Rl(e){let t=JSON.parse(e);if(t?.application!==`sIMPLicit`||t.kind!==`lattice-preset`||t.version!==1||t.units!==`mm`||typeof t.name!=`string`||!t.name.trim()||t.name.length>80)throw Error(`Choose a sIMPLicit lattice preset JSON file.`);if(t.settings?.csvThickness?.frame===`source`||t.settings?.thicknessFields?.layers?.some(e=>e.source===`data`)||t.settings?.regions?.some(e=>e.shape===`mesh`))throw Error(`Source-coordinate thickness fields and mesh regions belong in a project file.`);return Pl(t.settings??{}),t}function zl(e,t,n,r){let i=JSON.parse(e);if(i?.application!==`sIMPLicit`||i.version!==1||i.units!==`mm`)throw Error(`Unsupported sIMPLicit build settings file.`);if(!n||i.source!==t||!Array.isArray(i.sourceOrigin)||i.sourceOrigin.length!==3||!i.sourceOrigin.every((e,t)=>e===n[t]))throw Error(`Open the original source with the same units before loading these settings.`);if(i.sourceHash!==void 0&&i.sourceHash!==r)throw Error(`The loaded source geometry differs from the source used to save these settings.`);return Pl(i.settings??{}),i.settings}function Bl(e,t){if(e?.version!==1&&e?.version!==2)throw Error(`Unsupported project version.`);let{name:n,kind:r,scale:i}=e.source??{};if(typeof n!=`string`||!n||![`sample`,`stl`,`step`].includes(r)||!(r===`stl`?[1,25.4,10,1e3].includes(i):i===1))throw Error(`Invalid project source metadata.`);sc(e.source.printCheck);let{faces:a,selectedFace:o}=e.source;if(a!==void 0){if(r!==`step`||!Array.isArray(a))throw Error(`Invalid STEP face metadata.`);let e=-1;for(let n of a){if(!n||![n.body,n.face,n.first,n.last].every(e=>Number.isSafeInteger(e)&&e>=0)||n.first<=e||n.last<n.first||n.last>=t)throw Error(`Invalid STEP face triangle range.`);e=n.last,n.cad!==void 0&&Ms(n.cad,n.last-n.first+1)}}if(o!==void 0&&(!Number.isInteger(o)||!a?.[o]))throw Error(`Invalid STEP face selection.`);let{chosenFaces:s}=e.source;if(s!==void 0&&(!Array.isArray(s)||s.some((e,t)=>!Number.isInteger(e)||!a?.[e]||s.indexOf(e)!==t)))throw Error(`Invalid chosen STEP faces.`);e.source.loadCase!==void 0&&lc(e.source.loadCase,r===`step`?a?.length??0:void 0),e.source.latticeChecks!==void 0&&Nl(e.source.latticeChecks),Pl(e.settings??{}),e.script!==void 0&&Qs(e.script)}function Vl(e){if(!e.cad)return e;let{uv:t,...n}=e.cad,r=[],i=[],a=new Map;for(let e=0;e<t.length;e+=2){let n=`${t[e]},${t[e+1]}`;a.has(n)||(a.set(n,r.length/2),r.push(t[e],t[e+1])),i.push(a.get(n))}let o={...n,uvVertices:r,uvIndices:i};return JSON.stringify(o).length<JSON.stringify(e.cad).length?{...e,cad:o}:e}function Hl(e,t){let n=e?.cad;if(!n||n.uvVertices===void 0&&n.uvIndices===void 0)return e;let{uvVertices:r,uvIndices:i,...a}=n,o=e.last-e.first+1;if(!Number.isSafeInteger(o)||o<1||o>t||!Array.isArray(r)||r.length%2||!r.every(Number.isFinite)||!Array.isArray(i)||i.length!==3*o||!i.every(e=>Number.isSafeInteger(e)&&e>=0&&e<r.length/2)||a.uv!==void 0)throw Error(`Invalid indexed STEP face UV metadata.`);let s=Array(2*i.length);return i.forEach((e,t)=>{s[2*t]=r[2*e],s[2*t+1]=r[2*e+1]}),{...e,cad:{...a,uv:s}}}function Ul(e,t,n,r){let i={version:1,source:e,settings:t,...r?{script:r}:{}};Bl(i,n.length/9),e.faces?.some(e=>e.cad)&&(i.source={...e,faces:e.faces.map(Vl)},i.source.faces.some(e=>e.cad?.uvIndices)&&(i.version=2));let a=Ll.encode(JSON.stringify(i));if(a.length>0xffffffff||!n.length||n.length%9)throw Error(`Geometry or metadata cannot be represented by the project format.`);Il(a.length,n.length);let o=new ArrayBuffer(8+a.length+n.length*4),s=new DataView(o);s.setUint32(0,Fl),s.setUint32(4,a.length,!0),new Uint8Array(o,8,a.length).set(a);for(let e=0;e<n.length;e++)s.setFloat32(8+a.length+e*4,n[e],!0);return o}function Wl(e){let t=new DataView(e);if(e.byteLength<8||t.getUint32(0)!==Fl)throw Error(`Invalid sIMPLicit project file.`);let n=t.getUint32(4,!0),r=8+n,i=e.byteLength-r;if(i<=0||i%36)throw Error(`Invalid project geometry size.`);Il(n,i/4);let a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n)));if(a?.version===2&&Array.isArray(a.source?.faces)){let e=i/36;a.source.faces=a.source.faces.map(t=>{if(t?.cad){let n=t.last-t.first+1;if(!Number.isSafeInteger(n)||n<1||n>e)throw Error(`Invalid STEP face triangle range.`);e-=n}return Hl(t,i/36)})}Bl(a,i/36);let o=new Float32Array(i/4);for(let e=0;e<o.length;e++)o[e]=t.getFloat32(r+e*4,!0);return{...a,positions:o}}function Gl(e){return JSON.stringify(I(e))}function Kl(e,t=50){let n=[I(e)],r=0;return{get canUndo(){return r>0},get canRedo(){return r<n.length-1},reset(e){n=[I(e)],r=0},record(e){let i=I(e);JSON.stringify(n[r])!==JSON.stringify(i)&&(n=n.slice(0,r+1),n.push(i),n.length>t&&n.shift(),r=n.length-1)},undo(){return this.canUndo?a(n[--r]):void 0},redo(){return this.canRedo?a(n[++r]):void 0}}}function ql(e,t,n,r){return JSON.stringify([e,t,Gl(n),r])}function Jl(e,t,n){let r=`build grid`;if(!e.enclosedVoids)return{geometry:r,status:`skipped`};let i=({center:e,...r})=>({...r,center:e.map((e,r)=>e+(t.min[r]+t.max[r])/2+n[r])});return{geometry:r,status:`sampled`,step:e.step,probeDiameter:e.probeDiameter,enclosed:e.enclosedVoids,restrictedVolume:e.restrictedVoidVolume,largestEnclosed:e.largestVoidPockets.map(i),largestRestricted:e.largestRestrictedPockets.map(i),beforeLoosePieceRemoval:!!e.removedPieces}}function Yl({sourceHash:e,source:t,origin:n,settings:r,options:i,engineVersion:a,preview:o,target:s,quality:c,comparison:l,simplification:u,issues:d,previewGrid:f,exportGrid:p}){function m(e,t,n){return{geometry:e,status:`measured`,quality:n,step:t.step??null,triangles:t.triangles,topology:t.topology}}let h=r.stochastic??r,g=h.sampleSpacing===void 0?h.quality:`custom`,_=l?{...l,status:l.previewToExport&&l.exportToPreview?`sampled`:`inconclusive`}:{status:`skipped`,reason:`Same mesh`};return{version:1,application:`sIMPLicit`,appVersion:a,engineVersion:a,units:`mm`,sourceHash:e,source:t,sourceOrigin:n,settings:r,options:i,preview:{...m(`preview mesh`,o,g),reduced:!!o.reducedPreview},exported:{...m(`exported mesh`,s,i.quality&&!i.asBuiltOnly?c:g),simplification:u,issues:d},deviation:{geometry:`preview mesh ↔ exported mesh`,..._},previewGrid:f,exportGrid:p,selfIntersections:{geometry:`exported mesh`,status:`skipped`}}}var Xl={"+Z":[0,0,1],"-Z":[0,0,-1],"+X":[1,0,0],"-X":[-1,0,0],"+Y":[0,1,0],"-Y":[0,-1,0]};function Zl(e=`+Z`){let t=typeof e==`string`?Xl[e]:e;if(t?.length!==3||!t.every(Number.isFinite)||!Math.hypot(...t))throw RangeError(`Choose an axis or a nonzero build direction.`);return new L(...t).normalize()}function Ql(e){return Zl(e).negate().toArray()}function $l(e,t,n=null){Zl(e);let{maximumOverhang:r}=ac(t);return{check:`overhang`,direction:[...typeof e==`string`?Xl[e]:e],maximumOverhang:r,stlOrigin:n?[...n]:null}}function eu({viewer:e,runJob:t,measure:n,setBusy:r,showBuildProgress:i,pickedFace:a,display:o,printProcess:s}){let c=e=>document.getElementById(e),l=c(`build-direction`),u=c(`overhang-limit`),d=c(`check-overhang`),f=c(`overhang-status`),p=c(`overhang-map`),m=c(`overhang-results`),h,g,_,v=!1;function y(){d.disabled=v||!h?.mesh,l.disabled=u.disabled=v}function b(e,t=`stale`){o(p,null),g=null,p.checked=!1,m.hidden=!0,f.textContent=e,h&&(h.report.overhang={geometry:`exported mesh`,status:t,message:e})}function x(){(g||_||h?.report.overhang?.status===`measured`)&&b(`Stale · check again`)}function S(){o(p,p.checked?g:null,h?.translation,`OVERHANGS`)}return p.addEventListener(`change`,S),l.addEventListener(`change`,x),u.addEventListener(`input`,x),u.addEventListener(`change`,x),d.addEventListener(`click`,async()=>{if(v||!h?.mesh)return;let a=h,o=a.report.options.format===`stl`?a.origin:null,l;try{l=$l(s.direction(),s.limits(),o)}catch(e){b(`Inconclusive · `+e.message,`inconclusive`);return}b(`Checking export mesh…`,`running`);let u=_={};r(!0,`Checking export overhangs`);try{let{report:r,arrays:s}=await n(l,a.mesh,i);if(_!==u||h!==a)return;let d=await t(new Worker(new URL(new URL(`print-check.worker-D67XrdL0.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),{type:`overhang`,mesh:a.mesh,overhang:{report:r,...s},draw:!!e,stlOrigin:o},{onProgress:i,transfer:[s.classes.buffer,s.angles.buffer]});if(_!==u||h!==a)return;if(d.type===`error`)throw Error(d.message);let v=d.result,y=e=>Number(e.toPrecision(5)),b=v.share===null?`no down-facing area above the plate`:(v.share*100).toFixed(1)+`%`;a.report.overhang={...v,geometry:`exported mesh`,status:`measured`,angleReference:`vertical`,plateExcluded:!0},f.textContent=`Export mesh · `+v.triangles.toLocaleString()+` triangles · build up (`+v.direction.map(y).join(`, `)+`) · `+v.maximumOverhang+`° limit`,c(`overhang-summary`).textContent=y(v.supportArea)+` mm² above limit out of `+y(v.downArea)+` mm² down-facing (`+b+`). Plate contact excluded · `+y(v.plateArea)+` mm².`+(v.degenerate?` Skipped `+v.degenerate+` degenerate triangles.`:``)+(a.report.exported.issues?` Mesh issues may affect face orientation.`:``),g=d.map,m.hidden=!1,p.parentElement.hidden=c(`overhang-key`).hidden=!g,p.checked=!!g,S()}catch(e){_===u&&h===a&&b(`Inconclusive · `+e.message,`inconclusive`)}finally{_===u&&(_=null,r(!1))}}),{setBusy(e){v=e,y()},reviewChanged(e){b(e?.mesh?`Ready to check`:`Stale · review the export again`),h=e,h?.mesh&&(c(`overhang-card`).hidden=!1,h.report.overhang={geometry:`exported mesh`,status:`skipped`}),y()},faceChanged(){l.querySelector(`[value=face]`).disabled=!a(),l.value===`face`&&(l.value=`+Z`,s.faceCleared(),x())},cancel(){_&&(_=null,b(`Cancelled`,`cancelled`))}}}var tu=e=>document.getElementById(e),nu=e=>Number(e.toPrecision(5));function ru(e){let t;return(n,r,i,a)=>{e&&(r||t===n)&&(t&&t!==n&&(t.checked=!1),t=r?n:null,e.setPrintMap(r,i),r&&(tu(`print-map-badge`).textContent=`EXPORT · `+a,tu(`lattice-view`).click()))}}function iu({viewer:e,runJob:t,measure:n,setBusy:r,showBuildProgress:i,sectionAt:a,display:o,printProcess:s}){let c=tu(`minimum-wall`),l=tu(`check-walls`),u=tu(`wall-map`),d=tu(`wall-status`),f=tu(`wall-results`),p=tu(`wall-spots`),m,h,g,_=!1;function v(){l.disabled=_||!m?.mesh,c.disabled=_;for(let e of p.querySelectorAll(`button`))e.disabled=_}function y(e,t=`stale`){o(u,null),u.checked=!1,h=null,f.hidden=!0,p.replaceChildren(),d.textContent=e,m&&(m.report.walls={geometry:`exported mesh`,status:t,message:e})}function b(){o(u,u.checked?h:null,m?.translation,`WALLS`)}function x(e){d.textContent=(e.status===`sampled`?`Sampled`:`Inconclusive`)+` · export mesh · `+e.measured.toLocaleString()+` of `+e.triangles.toLocaleString()+` rays measured`,tu(`wall-summary`).textContent=e.below.toLocaleString()+` below `+e.minimumWall+` mm. `+e.unresolved.toLocaleString()+` without a reading. `+(e.step===null?`Grid spacing unknown. `:e.uncertain.toLocaleString()+` coarse readings (≤ 2 × `+nu(e.step)+` mm grid spacing). `)+(e.requested?e.belowRequested.toLocaleString()+` below the nominal lattice setting of `+e.requested+` mm, counting all surfaces including shells. `:`No single nominal thickness to compare. `)+(e.buildExclusions?`Build field check skipped `+e.buildExclusions.count+` features below `+e.buildExclusions.minFeature+` mm. `:``)+(m.report.exported.issues?`Mesh issues may affect inward rays.`:``),tu(`wall-display`).hidden=!h,tu(`wall-count`).textContent=e.spots.length?`Thinnest `+e.spots.length+` below limit · source XYZ in mm`:``;for(let t of e.spots){let e=document.createElement(`div`);if(e.textContent=nu(t.width)+` mm`+(t.coarse?` · coarse`:``)+` · (`+t.point.map(e=>Number(e.toFixed(5))).join(`, `)+`)`,h){let n=document.createElement(`button`);n.type=`button`,n.className=`secondary`,n.textContent=`Section here`,n.onclick=()=>{u.checked=!0,b(),a(t.point.map((e,t)=>e-m.report.sourceOrigin[t]))},e.append(document.createElement(`br`),n)}p.append(e)}f.hidden=!1,u.checked=!!h,b()}u.addEventListener(`change`,b);function S(){f.hidden||y(`Stale · measure again`)}return c.addEventListener(`input`,S),c.addEventListener(`change`,S),l.addEventListener(`click`,async()=>{if(_||!m?.mesh)return;let a=m,o=a.report.settings,c=!o.stochastic&&o.pattern!==`custom-solid`&&o.gradient===`none`&&!o.thicknessFields?.layers?.length&&!o.radialThickness?o.thickness:null,l=g={};y(`Measuring export walls…`,`running`),r(!0,`Measuring export walls`);try{let r=s.limits(),o=a.report.options.format===`stl`?[...a.origin]:null,{arrays:u}=await n({check:`walls`,stlOrigin:o},a.mesh,i);if(g!==l||a!==m)return;let d=await t(new Worker(new URL(new URL(`print-check.worker-D67XrdL0.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),{type:`walls`,mesh:a.mesh,widths:u.widths,preset:r,nominal:c,draw:!!e,origin:a.origin,excused:a.excused,stlOrigin:o},{onProgress:i,transfer:[u.widths.buffer]});if(g!==l||a!==m)return;if(d.type===`error`)throw Error(d.message);a.report.walls=d.result,h=d.map,x(d.result)}catch(e){g===l&&a===m&&y(`Inconclusive · `+e.message,`inconclusive`)}finally{g===l&&(g=null,r(!1))}}),{setBusy(e){_=e,v()},cancel(){g&&(g=null,y(`Cancelled`,`cancelled`))},reviewChanged(e){y(e?.mesh?`Ready to measure`:`Stale · review the export again`),m=e,m?.mesh&&(tu(`wall-card`).hidden=!1,m.report.walls={geometry:`exported mesh`,status:`skipped`}),v()}}}var au=(e,t)=>({geometry:`exported mesh`,step:e,minimumDrain:t,units:`mm`}),ou=(e,t,n)=>({...au(e,t),status:`inconclusive`,reason:n});function su(e,t,n,r=null){if(!(t>0&&n>0&&Number.isFinite(t+n)))throw RangeError(`Choose positive finite sample spacing and drain size.`);let i=r?``:gn(e.stats.topology);return i||!e.indices.length?{result:ou(t,n,i||`No triangles`)}:{header:{check:`trapped`,step:t,minimumDrain:n,stlOrigin:r?[...r]:null}}}var cu=e=>document.getElementById(e),lu=e=>Number(e.toPrecision(5)),uu=5;function du({viewer:e,runJob:t,measure:n,setBusy:r,showBuildProgress:i,sectionAt:a,display:o,printProcess:s}){let c=cu(`trapped-step`),l=cu(`minimum-drain`),u=cu(`check-trapped`),d=cu(`trapped-status`),f=cu(`trapped-results`),p=cu(`trapped-list`),m=cu(`trapped-map`),h=cu(`trapped-prev`),g=cu(`trapped-next`),_,v,y,b=0,x=!1;function S(){u.disabled=x||!_?.mesh,c.disabled=l.disabled=x;for(let e of p.querySelectorAll(`button`))e.disabled=x;let e=_?.report.trappedVolume;h.disabled=x||!b,g.disabled=x||!e?.sealed||b+uu>=e.sealed.length+e.restricted.length}function C(e,t=`stale`){o(m,null),y=null,m.checked=!1,b=0,p.replaceChildren(),f.hidden=!0,d.textContent=e,_&&(_.report.trappedVolume={geometry:`exported mesh`,status:t,message:e})}function w(){o(m,m.checked?y:null,_?.translation,`POCKETS`)}function T(){Ha(`regions`);let e=cu(`drain-diameter`);e.getClientRects().length?(e.scrollIntoView({block:`center`}),e.focus(),cu(`shell-enabled`).checked||(d.textContent=`Enable an outer shell in Regions to use the drain tool.`)):d.textContent=`Drain controls are unavailable for this lattice. The check has not changed the part.`}function E(e,t){let n=document.createElement(`button`);return n.type=`button`,n.className=`secondary`,n.textContent=e,n.onclick=t,n}function D(){let{sealed:e,restricted:t,trapped:n}=_.report.trappedVolume,r=e.length+t.length,i=Math.min(r,b+uu);cu(`trapped-summary`).textContent=e.length+` sealed · `+lu(n)+` mm³ trapped. `+t.length+` restricted. `+(r?`Showing `+(b+1)+`–`+i+` of `+r+`, largest first within each group. Source XYZ in mm.`:`No pockets found at this spacing.`)+(t.length?` Restricted volumes count inaccessible probe centres only.`:``),cu(`trapped-pages`).hidden=r<=uu,m.parentElement.hidden=!y,p.replaceChildren();for(let n=b;n<i;n++){let r=n<e.length?e[n]:t[n-e.length],i=document.createElement(`article`),o=document.createElement(`strong`);o.textContent=(r.throat===null?`Sealed`:`Restricted`)+` · `+lu(r.volume)+` mm³`;let s=document.createElement(`p`);s.textContent=(r.throat===null?`No sampled path`:`Best path throat ≈ `+lu(r.throat)+` mm`)+` · (`+r.center.map(e=>Number(e.toFixed(5))).join(`, `)+`)`;let c=document.createElement(`div`);c.className=`button-row`,y&&c.append(E(`Section here`,()=>{m.checked=!0,w(),a(r.center.map((e,t)=>e-_.report.sourceOrigin[t]))})),c.append(E(`Go to drain holes`,T)),i.append(o,s,c),p.append(i)}f.hidden=!1,S()}h.onclick=()=>{b-=uu,D()},g.onclick=()=>{b+=uu,D()},m.onchange=w;for(let e of[c,l])e.oninput=e.onchange=()=>{[`sampled`,`inconclusive`].includes(_?.report.trappedVolume?.status)&&C(`Stale · check again`)};return u.onclick=async()=>{if(x||!_?.mesh)return;let a=_,o=v={};C(`Sampling export mesh…`,`running`),r(!0,`Checking powder and resin paths`);try{let r=s.limits(),l=c.valueAsNumber,u=a.report.options.format===`stl`?a.origin:null,{result:f,header:p}=su(a.mesh,l,r.minimumDrain,u),m={result:f,map:null};if(p){let{report:s}=await n(p,a.mesh,i);if(v!==o||a!==_||(m=await t(new Worker(new URL(new URL(`print-check.worker-D67XrdL0.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),{type:`trapped`,mesh:a.mesh,origin:a.origin,draw:!!e,step:l,preset:r,stlOrigin:u,pockets:s},{onProgress:i}),v!==o||a!==_))return;if(m.type===`error`)throw Error(m.message)}let h=a.report.trappedVolume=m.result,g=`Export mesh · `+h.step+` mm spacing · `+h.minimumDrain+` mm minimum drain`;if(h.status===`inconclusive`){d.textContent=`Inconclusive · `+g+` · `+h.reason;return}d.textContent=`Sampled · `+g,y=m.map,D()}catch(e){v===o&&a===_&&C(`Inconclusive · `+e.message,`inconclusive`)}finally{v===o&&(v=null,r(!1))}},{setBusy(e){x=e,S()},cancel(){v&&(v=null,C(`Cancelled`,`cancelled`))},reviewChanged(e){C(e?.mesh?`Ready to check`:`Stale · review the export again`),_=e,_?.mesh&&(cu(`trapped-card`).hidden=!1,c.value=_.report.exported.step??``,_.report.trappedVolume={geometry:`exported mesh`,status:`skipped`}),S()}}}var fu=e=>document.getElementById(e);function pu({autosave:e,pickedFace:t}){let n=fu(`print-process`),r=fu(`reset-process`),i=fu(`process-status`),a=fu(`build-direction`),o=a.querySelector(`[value=vector]`),s={minimumWall:[fu(`process-wall`),fu(`minimum-wall`)],minimumHole:[fu(`process-hole`)],maximumOverhang:[fu(`process-angle`),fu(`overhang-limit`)],minimumDrain:[fu(`process-drain`),fu(`minimum-drain`)]},c,l,u,d=!1,f=[0,0,1];function p(){return a.value===`vector`?f:a.value===`face`?Ql(jo(t()).axis):Xl[a.value]}function m(){let e={};for(let[t,[r]]of Object.entries(s)){let i=oc[n.value][t];if(i===null&&!r.value&&!r.validity.badInput)continue;let a=r.valueAsNumber;if(!Number.isFinite(a)||(t===`maximumOverhang`?a<0||a>90:a<=0))throw RangeError(`Enter positive diameters and wall thickness, and an angle from 0° to 90°.`);a!==i&&(e[t]=a)}if(n.value!==`custom`||Object.keys(e).length||a.value!==`+Z`)return sc({version:1,preset:n.value,buildDirection:p(),edits:e})}function h(){if(u)throw Error(u)}function g(){return h(),cc(c)}function _(){let e=fu(`hole-limit-note`),t=u?null:g().minimumHole,n=fu(`drain-diameter`).valueAsNumber;e.hidden=t===null||!Number.isFinite(n),e.textContent=e.hidden?``:`Entered diameter `+n+` mm `+(n<t?`is below`:`meets`)+` the `+t+` mm hole minimum. Check the exported path in Pockets.`}function v(){_(),l&&(l.printCheck=u?{status:`inconclusive`,message:u}:{preset:n.value,limits:g(),buildDirection:c?.buildDirection??[0,0,1],angleFrom:`vertical`,units:`mm`,angleUnits:`degrees`})}function y(t=!0){try{c=m(),u=null}catch(e){u=e.message}let n=[];Object.keys(c?.edits??{}).length&&n.push(`Edited limits`),!u&&g().maximumOverhang===90&&n.push(`No face exceeds a 90° limit.`),i.textContent=u||n.join(` · `),v(),t&&!u&&e()}function b(e,t){if(e.value!==t){e.value=t,d=!0;try{e.dispatchEvent(new Event(`input`))}finally{d=!1}}}function x(e){for(let[t,n]of Object.entries(s))for(let r of n)b(r,String(e[t]??``))}for(let e of Object.values(s))for(let t of e){let n=()=>{if(!d){for(let n of e)n!==t&&b(n,t.value);y()}};t.addEventListener(`input`,n),t.addEventListener(`change`,n)}function S(){x(oc[n.value]),y()}n.addEventListener(`change`,S),r.addEventListener(`click`,S),a.addEventListener(`change`,()=>y()),fu(`drain-diameter`).addEventListener(`input`,_);function C(e){let t=e??void 0;n.value=t?.preset??`custom`,f=t?.buildDirection??[0,0,1];let r=Object.keys(Xl).find(e=>Xl[e].every((e,t)=>e===f[t]));o.hidden=!!r,o.textContent=`Saved (`+f.map(e=>Number(e.toPrecision(4))).join(`, `)+`)`,a.value=r??`vector`,x(cc(t)),y(!1)}return C(),{restore:C,limits:g,validate:h,direction:p,snapshot:()=>c,faceCleared:()=>y(!1),reviewChanged(e){l=e?.report,v()},setBusy(e){n.disabled=r.disabled=e;for(let[t]of Object.values(s))t.disabled=e}}}var mu=e=>document.getElementById(e),hu={format:`mesh-format`,quality:`export-quality`,refine:`refine-gyroid`,flat:`export-simplify`,curved:`export-simplify-curved`,tolerance:`export-simplify-deviation`,locations:`export-deviation-report`,overlay:`export-deviation-overlay`};function gu(){return Object.fromEntries(Object.entries(hu).map(([e,t])=>{let n=mu(t);return[e,n.type===`checkbox`?n.checked:n.value]}))}function _u(e){let t=mu(`review-results`),n=document.createElement(`table`);t.replaceChildren(n);let{preview:r,exported:i,deviation:a,previewGrid:o,exportGrid:s}=e,c=e=>Number.isFinite(e)?Number(e.toPrecision(5)):`Unavailable`;function l(e,t,r,i=!1){let a=n.insertRow();for(let[n,o]of[e,t,r].entries()){let e=document.createElement(i||!n?`th`:`td`);e.textContent=o??`Skipped`,!i&&n===2&&t!==r&&(e.className=`changed`),a.append(e)}}function u(e){let n=document.createElement(`p`);n.className=`micro`,n.textContent=e,t.append(n)}l(`Mesh`,`Preview`,`Export`,!0),l(`Quality`,r.quality,i.quality),l(`Grid step`,c(r.step),c(i.step)),l(`Triangles`,r.triangles,i.triangles);for(let[e,t]of Object.entries({surfaceComponents:`Surfaces`,openEdges:`Open edges`,nonManifoldEdges:`Non-manifold edges`,windingConflicts:`Winding conflicts`,degenerate:`Degenerate faces`}))l(t,r.topology[e],i.topology[e]);if(l(`Build grid`,`Preview`,`Export`,!0),l(`Enclosed pockets`,o.enclosed?.pockets,s.enclosed?.pockets),l(`Enclosed mm³`,c(o.enclosed?.volume),c(s.enclosed?.volume)),l(`Restricted mm³`,c(o.restrictedVolume),c(s.restrictedVolume)),l(`Probe Ø`,c(o.probeDiameter),c(s.probeDiameter)),r.reduced&&u(`Preview counts describe the reduced desktop display. Grid step describes the original build.`),e.options.overlay&&a.status===`sampled`&&u(`Over-tolerance lines start on the preview in orange and on the export in blue.`),o.status===`sampled`){u(`Build grid estimates precede loose piece removal and simplification.`);let e=document.createElement(`button`);e.className=`link-button`,e.textContent=`Inspect preview pockets`,e.onclick=()=>{mu(`voids-card`).open=!0,mu(`voids-card`).scrollIntoView({block:`center`})},t.append(e)}else u(`Build grid checks skipped.`);if(a.status===`sampled`){u(`Sampled deviation · `+c(a.tolerance)+` mm tolerance (coarser grid step).`);for(let[e,t]of[[`Preview → export`,a.previewToExport],[`Export → preview`,a.exportToPreview]])u(e+` · max `+c(t.max)+` mm · `+t.outsideTolerance+` of `+t.samples+` samples above tolerance · `+t.unmatchedComponents+` possibly unmatched surfaces.`);u(`Up to 8192 triangle centres each way, plus a probe for each missed component when checking matches. Small changes may be missed.`)}else u(`Deviation and unmatched surfaces `+a.status+(a.reason?` · `+a.reason:``));i.simplification&&u(i.simplification),i.issues&&u(`Export mesh · `+i.issues),e.options.asBuiltOnly&&u(`This mode exports the build as generated. Resolution and simplification overrides are unavailable.`),u(`Export self-intersections skipped.`)}function vu(e,t,n,r){let i,a,o=()=>ql(...e(),gu());function s(e){i?.overlay&&n(),r?.(null),i=a=null,mu(`export-review`).hidden=!1,mu(`review-status`).textContent=e,mu(`review-results`).replaceChildren(),mu(`save-reviewed`).disabled=mu(`save-review`).disabled=!0}function c(){(i||a)&&s(`Stale · review again`)}for(let e of Object.values(hu))for(let t of[`input`,`change`])mu(e).addEventListener(t,c);function l(){return i&&i.key===o()?!0:(c(),!1)}return mu(`save-reviewed`).onclick=()=>{if(!l())return;let{file:e,name:n,report:r,deviationReport:a}=i,o=r.options.format;t(e,n+`.`+o,`model/`+o),a&&t(a,n+`-deviation.json`,`application/json`)},mu(`save-review`).onclick=()=>{l()&&t(JSON.stringify(i.report,null,2),i.name+`-review.json`,`application/json`)},{invalidate:c,cancel(){a&&s(`Review cancelled`)},start(){s(`Reviewing export…`),a=o()},fail(e){s(`Inconclusive · `+e)},finish(e){return a===o()?(i={...e,key:a},a=null,_u(e.report),r?.(i),mu(`review-status`).textContent=e.file?`Reviewed · `+e.report.options.format.toUpperCase():`3MF blocked by mesh issues`,mu(`save-reviewed`).disabled=!e.file,mu(`save-review`).disabled=!1,mu(`export-review`).scrollIntoView({block:`nearest`}),!0):(c(),!1)}}}var yu=`0.1.1`;function bu(e,t,{transfer:n=[],onProgress:r,read:i=e=>e,retain:a=!1}={}){let o;return{promise:new Promise((s,c)=>{let l=(t,n)=>{e.onmessage=e.onerror=e.onmessageerror=null,a&&t!==c||e.terminate(),t(n)};o=()=>l(c,new DOMException(`Operation cancelled.`,`AbortError`)),e.onmessage=({data:e})=>{try{if(e.type===`progress`){r?.(e);return}l(s,i(e))}catch(e){l(c,e)}},e.onerror=e=>l(c,Error(e.message||`Geometry worker failed.`)),e.onmessageerror=()=>l(c,Error(`Could not read the geometry worker result.`));try{e.postMessage(t,n)}catch(e){l(c,e)}}),cancel:o}}var xu=[],Su=1;function Cu(){return globalThis.simplicitDiagnostics?.tracing===!0}function wu(){return Math.round((performance.timeOrigin+performance.now())*1e3)}function Tu(e,t=`page`,n){if(!Cu())return()=>{};let r=wu();return i=>{xu.push({name:e,cat:t,ph:`X`,ts:r,dur:Math.max(1,wu()-r),pid:Su,tid:t,...n||i?{args:{...n,...i}}:{}})}}function Eu(e=[],t=``){if(Cu())for(let{name:n,startUs:r,durUs:i,thread:a=`rust`}of e)xu.push({name:t+n,cat:a,ph:`X`,ts:r,dur:Math.max(1,i),pid:Su,tid:a})}function Du(){xu.length=0}var Ou=100,ku=150,Au=500,ju=[],Mu=`starting up`,Nu=0,Pu=null;function Fu(e){let t={at:new Date().toISOString(),text:e};return ju.push(t),ju.length>Au&&ju.shift(),console.info(`[performance] ${e}`),Pu?.(`${t.at} ${e}`),t}function Iu(e){Mu=e,Nu=performance.now()}function Lu(e){return Fu(e)}function Ru(e){return Math.round(e).toLocaleString(`en-US`)}function zu({writeLine:e,startupFacts:t={}}={}){Pu=e??null,Fu(`Startup. ${Object.entries(t).filter(([,e])=>e!=null&&e!==``).map(([e,t])=>`${e}: ${t}`).join(`; `)}`);let n=globalThis.document,r=n?.hidden===!0,i=()=>{n.hidden&&(r=!0)};n?.addEventListener?.(`visibilitychange`,i);let a=performance.now()+Ou,o=setInterval(()=>{let e=performance.now(),t=e-a;if(t>ku&&!r){let n=e-t-Nu<6e4?` after ${Mu}`:``;Fu(`Window blocked for ${Ru(t)} ms${n}`)}a=e+Ou,r=n?.hidden===!0},Ou);return o?.unref?.(),()=>{clearInterval(o),n?.removeEventListener?.(`visibilitychange`,i)}}function Bu({graphicsAdapter:e,engine:t}){let n=navigator.userAgent.match(/Edg\/([\d.]+)/)?.[1],r=navigator.userAgent.match(/Chrome\/([\d.]+)/)?.[1],i=performance.memory?.jsHeapSizeLimit;return{browser:n?`WebView2 / Edge ${n}`:r?`Chrome ${r}`:navigator.userAgent,"graphics adapter":e,"CPU threads":navigator.hardwareConcurrency,"device memory":navigator.deviceMemory?`${navigator.deviceMemory} GB or more`:void 0,"page memory limit":i?`${(i/2**30).toFixed(1)} GB`:void 0,engine:t}}var Vu=4e5,Hu=`modulepreload`,Uu=function(e,t){return new URL(e,t).href},Wu={},Gu={},Ku=function(e){return e.pathname.endsWith(`.css`)},qu=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Ju=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Uu(t,n);let r=s(t),i=Ku(r);return qu(Wu,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Gu[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Hu,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Gu[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Gu[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function Yu(){return typeof globalThis.__TAURI_INTERNALS__?.invoke==`function`}async function Xu(e){let{invoke:t}=await Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url),n=performance.now(),r=await t(`benchmark_transfer`,{triangles:e}),i=performance.now(),a=cn(r),o=performance.now(),s=performance.now(),c=await fetch(`http://simplicit-benchmark.localhost/${e}`);if(!c.ok)throw Error(await c.text());let l=await c.arrayBuffer(),u=(performance.now()-s)/1e3;return{triangles:a.indices.length/3,megabytes:r.byteLength/2**20,rustGenerateSeconds:a.stats.generateSeconds,invokeSeconds:(i-n)/1e3,decodeSeconds:(o-i)/1e3,fetchSeconds:u,fetchMegabytes:l.byteLength/2**20,...await $u(e)}}function Zu(){return globalThis.simplicitDiagnostics?.sharedMemory!==!1&&typeof globalThis.chrome?.webview?.addEventListener==`function`}function Qu(e){let t=globalThis.chrome.webview,n,r=new Promise(r=>{n=i=>{if(!e(i.additionalData))return;t.removeEventListener(`sharedbufferreceived`,n);let a=i.getBuffer();r({buffer:a,release:()=>t.releaseBuffer(a)})},t.addEventListener(`sharedbufferreceived`,n)});return r.stop=()=>t.removeEventListener(`sharedbufferreceived`,n),r}async function $u(e){if(!Zu())return{sharedSeconds:null};let{invoke:t}=await Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url),n=`transfer-${Math.random()}`,r=performance.now(),i=Qu(e=>e?.benchmark===n),a=await t(`benchmark_shared_transfer`,{triangles:e,tag:n}),{buffer:o,release:s}=await i,c=performance.now();try{let e=cn(o);return{sharedSeconds:(c-r)/1e3,sharedRustSeconds:a,sharedDecodeSeconds:(performance.now()-c)/1e3,sharedTriangles:e.indices.length/3}}finally{s()}}function ed(){return globalThis.simplicitDiagnostics?.previewTriangles??(Zu()?3e7:3e6)}async function td(e){let{invoke:t}=await Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url);if(Zu()){let n=Qu(t=>t?.fullMesh===e);try{await t(`take_full_mesh_shared`,{id:e})}catch(e){throw n.stop(),Error(String(e))}let{buffer:r,release:i}=await n;try{return cn(r)}finally{i()}}try{return cn(await t(`take_full_mesh`,{id:e}))}catch(e){throw e instanceof Error?e:Error(String(e))}}async function nd(e,t,n,r,i){let{invoke:a}=await Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url);try{return{path:await a(`save_mesh_file`,{id:e,format:t,offset:n,name:r,surfaceComponents:i,path:globalThis.simplicitDiagnostics?.savePath??null})}}catch(e){if(String(e).includes(`no longer available`))return{path:void 0};throw Error(String(e))}}var rd=Date.now()*1e3;function id(e,t,n,r){let i=rd++;globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.lastNativeJob=i);let a;return{promise:new Promise((o,s)=>{let c=!1,l=(e,t)=>{c||(c=!0,e(t))};a=()=>{l(s,new DOMException(`Operation cancelled.`,`AbortError`)),Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`cancel_build`,{id:i})).catch(()=>{})};let u={"x-simplicit-job":String(i)},d=t.length?ld(t):null,f=r=>{let i=Tu(`native engine: encode request`),a=globalThis.simplicitDiagnostics?.reuse===!1?{reuse:!1}:{},o=ln(e,r?t:cd,{...n,...d?{part:d}:{},...a});return i(),ud(o,u).then(e=>{if(e.stats?.partMissing){if(r)throw Error(e.message);return f(!0)}return r&&d&&(sd=d,globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.partsSent=(globalThis.simplicitDiagnostics.partsSent??0)+1)),e})},p=r?Ju(async()=>{let{listen:e}=await import(`./event-BRvpqQoK.js`);return{listen:e}},__vite__mapDeps([2,1]),import.meta.url).then(({listen:e})=>e(`simplicit-build-progress`,e=>{e.payload?.job===i&&!c&&r({fraction:e.payload.fraction,stage:e.payload.stage})})).catch(()=>null):Promise.resolve(null),m=p.then(()=>f(!d||sd!==d));m.finally(()=>p.then(e=>e?.())).catch(()=>{}),m.then(e=>{if(e.status===`cancelled`)throw new DOMException(`Operation cancelled.`,`AbortError`);e.status===`built`&&(e.stats.nativeJob=i),l(o,e)}).catch(e=>l(s,e instanceof Error||e instanceof DOMException?e:Error(String(e))))}),cancel:a}}var ad=new WeakMap,od=1,sd=null,cd=new Float32Array;function ld(e){let t=ad.get(e);return t||(t=`${Date.now().toString(36)}-${od++}`,ad.set(e,t)),t}function ud(e,t){let n=Number(t[`x-simplicit-job`]);return Zu()?Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(async({invoke:r})=>{let i=Qu(e=>e?.job===n);try{await r(`build_lattice_shared`,e,{headers:t})}catch(e){throw i.stop(),e}let{buffer:a,release:o}=await i,s=Tu(`native engine: decode from shared memory`);try{return cn(a)}finally{o(),s()}}):Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:n})=>n(`build_lattice`,e,{headers:t})).then(e=>cn(e))}function dd(e,t,n){let r=rd++,i;return{promise:new Promise((a,o)=>{let s=!1,c=(e,t)=>{s||(s=!0,e(t))};i=()=>{c(o,new DOMException(`Operation cancelled.`,`AbortError`)),Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`cancel_build`,{id:r})).catch(()=>{})};let l=n?Ju(async()=>{let{listen:e}=await import(`./event-BRvpqQoK.js`);return{listen:e}},__vite__mapDeps([2,1]),import.meta.url).then(({listen:e})=>e(`simplicit-build-progress`,e=>{e.payload?.job===r&&!s&&n({fraction:e.payload.fraction,stage:e.payload.stage})})).catch(()=>null):Promise.resolve(null),u=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),d=l.then(()=>Ju(()=>import(`./core-CSf8FaVs.js`),__vite__mapDeps([0,1]),import.meta.url)).then(({invoke:e})=>{if(s)throw new DOMException(`Operation cancelled.`,`AbortError`);return e(`repair_mesh`,u,{headers:{"x-simplicit-job":String(r),"x-simplicit-repair-detail":t}})});d.finally(()=>l.then(e=>e?.())).catch(()=>{}),d.then(e=>c(a,pd(e))).catch(e=>c(o,e instanceof Error?e:Error(String(e))))}),cancel:i}}function fd(e,t){let n=rd++,r;return{promise:new Promise((i,a)=>{let o=!1,s=(e,t)=>{o||(o=!0,e(t))};r=()=>{s(a,new DOMException(`Operation cancelled.`,`AbortError`)),Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`cancel_build`,{id:n})).catch(()=>{})};let c=t?Ju(async()=>{let{listen:e}=await import(`./event-BRvpqQoK.js`);return{listen:e}},__vite__mapDeps([2,1]),import.meta.url).then(({listen:e})=>e(`simplicit-build-progress`,e=>{e.payload?.job===n&&!o&&t({fraction:e.payload.fraction,stage:e.payload.stage})})).catch(()=>null):Promise.resolve(null),l=c.then(()=>Ju(()=>import(`./core-CSf8FaVs.js`),__vite__mapDeps([0,1]),import.meta.url)).then(({invoke:t})=>{if(o)throw new DOMException(`Operation cancelled.`,`AbortError`);return t(`print_check`,e,{headers:{"x-simplicit-job":String(n)}})});l.finally(()=>c.then(e=>e?.())).catch(()=>{}),l.then(e=>s(i,e)).catch(e=>s(a,e instanceof Error?e:Error(String(e))))}),cancel:r}}function pd(e){let t=e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer??e,e.byteOffset??0,e.byteLength),n=new DataView(t.buffer,t.byteOffset,4).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),i=Math.ceil((4+n)/4)*4;return{positions:new Float32Array(t.slice(i).buffer),report:r}}function md(e,t){let n=rd++,r=!1,i=t?Ju(async()=>{let{listen:e}=await import(`./event-BRvpqQoK.js`);return{listen:e}},__vite__mapDeps([2,1]),import.meta.url).then(({listen:e})=>e(`simplicit-fea-progress`,e=>{e.payload?.job===n&&!r&&t({iteration:e.payload.iteration,residual:e.payload.residual})})).catch(()=>null):Promise.resolve(null),a=i.then(()=>Ju(()=>import(`./core-CSf8FaVs.js`),__vite__mapDeps([0,1]),import.meta.url)).then(({invoke:t})=>t(`solve_elastic`,e,{headers:{"x-simplicit-job":String(n)}}));return a.finally(()=>{r=!0,i.then(e=>e?.())}).catch(()=>{}),{promise:a,cancel:()=>{Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`cancel_build`,{id:n})).catch(()=>{})}}}function hd(e){let t=rd++;return{promise:Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:n})=>n(`analyze_surface`,e,{headers:{"x-simplicit-job":String(t)}})),cancel:()=>{Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`cancel_build`,{id:t})).catch(()=>{})}}}var gd=()=>new URL(`vendor/`,globalThis.document?.baseURI??globalThis.location.href).href,_d=null,vd=!1,yd=null,bd=null;function xd(){return Yu()||typeof WebAssembly!=`object`||typeof Worker!=`function`?Promise.resolve(!1):(_d??=fetch(new URL(`simplicit-engine/simplicit_engine.js`,gd())).then(async e=>e.ok&&(e.headers.get(`content-type`)??``).includes(`javascript`)&&(await e.text()).includes(`initSync`)).catch(()=>!1),_d)}function Sd(){return globalThis.simplicitDiagnostics?.wasmEngine===!1?Promise.resolve(!1):xd()}function Cd(){if(!yd){yd=new Worker(new URL(new URL(`wasm-engine.worker-Dt3dnpUW.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),bd=new Promise((e,t)=>{yd.onmessage=({data:n})=>n.type===`loaded`?e(n.threads):t(Error(n.message)),yd.onerror=e=>t(Error(e.message||`The WebAssembly engine did not start.`))}),yd.postMessage({type:`load`,vendor:gd()});let e=bd;bd=Promise.race([e,new Promise((e,t)=>setTimeout(()=>t(Error(`it did not start within 30 s`)),3e4))])}return{worker:yd,loading:bd}}function wd(){yd?.terminate(),yd=null,bd=null,Pd=null}var Td=Promise.resolve();function Ed(e,t){let n;return{promise:new Promise((r,i)=>{let a=!1,o=!1,s,c=(e,t)=>{a||(a=!0,s?.(),e(t))};n=()=>{a||(o&&wd(),c(i,new DOMException(`Operation cancelled.`,`AbortError`)))},Td=Td.then(()=>new Promise(n=>{if(s=n,a)return n();o=!0;let{worker:l,loading:u}=Cd();u.then(()=>{a||(l.onmessage=({data:e})=>{if(e.type===`answered`)return c(r,e.answer);wd(),c(i,Error(`The WebAssembly engine failed: ${e.message}`))},l.onerror=e=>{wd(),c(i,Error(`The WebAssembly engine failed: ${e.message||`it stopped unexpectedly`}.`))},l.postMessage(e,t))}).catch(e=>{a||(wd(),vd=!1,c(i,Object.assign(Error(`The Rust engine (WebAssembly) did not start: ${e.message}`),{engineStart:!0})))})}))}),cancel:n}}function Dd(){return vd&&globalThis.simplicitDiagnostics?.wasmEngine!==!1}function Od(){return Sd().then(e=>(vd=e,e))}function kd(){return Yu()?`native`:Dd()?`wasm`:null}function Ad(e=kd()){return e===`wasm`?`Rust solver (WebAssembly)`:`native solver`}function jd(e,t,n={}){let r=t.length?Id(t):null,i=globalThis.simplicitDiagnostics?.reuse===!1?{reuse:!1}:{},a=null,o=s=>{let c=ln(e,s?t:Fd,{...n,...r?{part:r}:{},...i});return a=Ed({type:`build`,request:c},[c.buffer]),a.promise.then(e=>{if(e.stats?.partMissing){if(s)throw Error(e.message);return o(!0)}return s&&r&&(Pd=r,globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.wasmPartsSent=(globalThis.simplicitDiagnostics.wasmPartsSent??0)+1)),e})};return{promise:o(!r||Pd!==r),cancel:()=>a?.cancel()}}var Md=new WeakMap,Nd=1,Pd=null,Fd=new Float32Array;function Id(e){let t=Md.get(e);return t||(t=`wasm-${Nd++}`,Md.set(e,t)),t}function Ld(e,t){let n=e.slice(),r=Ed({type:`call`,kind:`repair`,bytes:n,detail:t},[n.buffer]);return{promise:r.promise.then(pd),cancel:r.cancel}}function Rd(e){let t=e.slice();return Ed({type:`call`,kind:`elastic`,bytes:t},[t.buffer])}function zd(e){let t=e.slice();return Ed({type:`call`,kind:`surface`,bytes:t},[t.buffer])}function Bd(e){let t=e.slice();return Ed({type:`call`,kind:`print`,bytes:t},[t.buffer])}function Vd(e,t,n,r,{name:i,surfaceComponents:a,transfer:o=!1}={}){let[s,c]=o?[t,n]:[t.slice(),n.slice()];return Ed({type:`call`,kind:`file`,format:e,positions:s,indices:c,offset:[...r],name:i,surfaceComponents:a},[...new Set([s.buffer,c.buffer])])}function Hd(e,t,n=20){let r=e.slice(),i=t.slice();return Ed({type:`call`,kind:`intersections`,positions:r,indices:i,maxExamples:n},[r.buffer,i.buffer])}var Ud;function Wd(){return Ud??=new Promise((e,t)=>{let n=indexedDB.open(`simplicit-autosave`,1);n.onupgradeneeded=()=>n.result.createObjectStore(`drafts`),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}).catch(e=>{throw Ud=void 0,e}),Ud}var Gd=new WeakMap;function Kd({source:e,settings:t,positions:n,script:r}){Bl({version:1,source:e,settings:t,...r?{script:r}:{}},n.length/9);let i=new Map;function a(e){Gd.has(e)||Gd.set(e,`asset:`+crypto.randomUUID());let t=Gd.get(e);return i.set(t,e),t}let{faces:o,...s}=e,c={source:s,settings:t,positions:a(n)};return o&&(c.faces=a(o)),t.regions&&(c.settings={...t,regions:t.regions.map(e=>e.shape===`mesh`?{...e,positions:a(e.positions)}:e)}),r&&(c.script=r),c.keys=[...i.keys()],{draft:c,assets:i}}function qd(e,t){function n(e){let n=t.get(e);if(!n)throw Error(`Missing draft geometry.`);return Gd.set(n,e),n}let r=n(e.positions);if(!(r instanceof Float32Array)||!r.length||r.length%9)throw Error(`Invalid draft geometry.`);let i={...e.source};e.faces&&(i.faces=n(e.faces));let a={...e.settings};a.regions&&=a.regions.map(e=>e.shape===`mesh`?{...e,positions:n(e.positions)}:e);let o=e.script;return Bl({version:1,source:i,settings:a,...o?{script:o}:{}},r.length/9),{source:i,settings:a,positions:r,...o?{script:o}:{}}}async function Jd(e,t){let n=await Wd();return new Promise((r,i)=>{let a=n.transaction(`drafts`,e),o=a.objectStore(`drafts`),s=o.get(`current`),c;s.onsuccess=()=>{try{c=t(o,s.result)}catch(e){a.abort(),i(e)}},a.oncomplete=()=>r(c),a.onabort=()=>i(a.error??Error(`Autosave transaction aborted.`))})}async function Yd(){let{draft:e,assets:t}=await Jd(`readonly`,(e,t)=>{let n=new Map;if(t&&!(t instanceof ArrayBuffer))for(let r of t.keys){let t=e.get(r);t.onsuccess=()=>n.set(r,t.result)}return{draft:t,assets:n}});if(e)return e instanceof ArrayBuffer?Wl(e):qd(e,t)}function Xd(e){let{draft:t,assets:n}=Kd(e);return Jd(`readwrite`,(e,r)=>{let i=new Set(r?.keys);for(let t of i)n.has(t)||e.delete(t);for(let[t,r]of n)i.has(t)||e.put(r,t);e.put(t,`current`)})}function Zd(e,t,n=150){let r,i=!1,a,o=0;async function s(){if(clearTimeout(r),r=void 0,i||!a)return;i=!0;let n=o,c=a;a=void 0;try{await e(c),n===o&&t(`Draft saved on this device`)}catch{n===o&&t(`Current draft could not be saved`)}finally{i=!1,a&&!r&&s()}}function c(e){o++,clearTimeout(r),a=e,t(`Saving draft…`),r=setTimeout(s,n)}return{schedule:c,flush:s}}var Qd={draft:1.6,balanced:1,fine:.5},$d=e=>Number.isFinite(e)&&Number.isFinite(Math.fround(e))&&Math.fround(e)>0;function ef({dimensionsMm:e,cellMm:t,wallMm:n,phaseCycles:r=[0,0,0],quality:i}){if(e?.length!==3||!e.every(e=>$d(e)&&$d(Math.fround(e)/2))||!$d(t)||!$d(Math.fround(n)/2)||Math.fround(n)>=Math.fround(t)||!Number.isFinite(Math.fround(2*Math.PI/t))||r?.length!==3||!r.every(e=>Number.isFinite(e)&&Math.abs(e)<=1)||!Object.hasOwn(Qd,i))throw Error(`Use positive dimensions, cell size and wall thickness representable in Float32, with a wall thinner than the cell.`);return{schema:1,type:`gyroid-sheet`,units:`millimeter`,dimensionsMm:[...e],cellMm:t,wallMm:n,phaseCycles:[...r],clipping:{type:`centered-box`,latticeAnchor:`box-minimum`},quality:i}}function tf({dimensionsMm:e}){return{min:e.map(e=>-e/2),max:e.map(e=>e/2)}}var nf=e=>document.getElementById(e),rf=12e4,af=`This operation has been running for two minutes. It is still running and can be cancelled.`;function of({viewer:e,download:t,appVersion:n,onEnter:r,onLeave:i}){let a=nf(`geometry-backend`),o=nf(`fidget-form`);a.value=`legacy`;let s,c,l,u,d=!1,f,p;function m(e){return ef({dimensionsMm:[`x`,`y`,`z`].map(e=>nf(`fidget-${e}`).valueAsNumber),cellMm:nf(`fidget-cell`).valueAsNumber,wallMm:nf(`fidget-wall`).valueAsNumber,quality:e})}function h(e,t=!1){let n=nf(`fidget-status`);n.textContent=t?`Error · ${e}`:e,n.classList.toggle(`warning`,t)}let g=new Set;function _(e){e&&g.add(e);let t=nf(`fidget-workload-warning`);t.textContent=[...g].join(` `),t.hidden=!g.size}function v(){let e=!!u;a.disabled=e;for(let t of o.querySelectorAll(`input, select`))t.disabled=e;for(let t of[`fidget-generate`,`fidget-build-export`,`fidget-export-quality`,`fidget-format`])nf(t).disabled=e;nf(`fidget-cancel`).hidden=!u,nf(`fidget-export`).disabled=e||!l||d,nf(`fidget-report`).disabled=e||!l,nf(`fidget-variant`).disabled=e||d||!c,nf(`fidget-variant`).options[1].disabled=!c,nf(`fidget-project-box`).disabled=e||d||!!c||s?.report.validation.repair.status!==`available`}function y(e){let{boundsMm:t,checks:n,triangles:r,vertices:i,topology:a,repair:o}=e.validation;nf(`fidget-mesh-info`).textContent=`${e.definition.quality} · ${e.extractor} · ${o.applied?`Box-projected mesh`:`Raw mesh`}`;let s=[[`Vertices / triangles`,`${i.toLocaleString()} / ${r.toLocaleString()}`],[`Mesh envelope`,`${t.max.map((e,n)=>+(e-t.min[n]).toFixed(3)).join(` × `)} mm`],[`Surface components`,a.surfaceComponents.toLocaleString()],...Number.isInteger(e.parameters.depth)?[[`Octree depth`,e.parameters.depth]]:[],[`Finest sampling cell`,`${e.parameters.spacingMm.toPrecision(3)} mm`],[`Generation`,`${(e.timings.initializationMs+e.timings.fieldMs+e.timings.extractionMs).toFixed(0)} ms`],[`Validation`,`${e.timings.validationMs.toFixed(0)} ms`],[`Repair`,o.applied?`Box-bound projection applied`:`None applied`],...n.map(e=>[e.name,`${e.status===`passed`?`Passed`:`Warning`}${e.detail?` · ${e.detail}`:``}${e.count===void 0?``:` · ${e.count}`}`])];nf(`fidget-checks`).replaceChildren(...s.map(([e,t])=>{let n=document.createElement(`div`),r=document.createElement(`dt`);r.textContent=e;let i=document.createElement(`dd`);return i.textContent=t,n.append(r,i),n}))}function b(){let e=l?.report.validation.repair,t=e?.status===`over-limit`,n=nf(`fidget-projection-warning`),r=e?.limitMm.toFixed(2),i=e?.requiredDisplacementMm.toPrecision(4),a=t?`Projection refused · ${i} mm required, ${r} mm limit. Raw mesh extends beyond the box.`:``;n.textContent=a,n.hidden=!t;let o=nf(`fidget-projection-info`);o.classList.toggle(`warning`,t),o.textContent=a||(e?.applied?`Projection moved ${e.movedVertices.toLocaleString()} vertices up to ${i} mm. Limit ${r} mm.`:e?.status===`available`?`${i} mm maximum movement required. Limit ${r} mm.`:e?.status===`not-needed`?`The raw mesh is within the box.`:`Projection moves vertices by at most 0.10 mm.`);let s=nf(`fidget-export-selection`);s.classList.toggle(`warning`,t),s.textContent=t?`Export will contain the raw mesh outside the requested box. Projection was refused at ${i} mm (limit ${r} mm).`:e?`${e.applied?`Box-projected`:`Raw`} mesh selected for export.`:``,nf(`fidget-export`).textContent=t?`Export Raw Mesh Anyway (Experimental)`:`Export Anyway (Experimental)`}function x(t){l=t===`projected`?c:s,f=void 0;let{mesh:n,report:r}=l;nf(`fidget-variant`).value=t,e?.setExperimental(tf(r.definition),n),nf(`lattice-view`).click();let i=r.purpose===`export`?`EXPORT MESH`:`PREVIEW`;nf(`result-badge`).textContent=`FIDGET ${i} · ${t.toUpperCase()}`,nf(`result-badge`).classList.remove(`stale`),y(r),b(),h(`Selected ${r.validation.triangles.toLocaleString()} triangles. Review the quality report before export.`)}async function S(e,t){if(u)return;let n;try{n=bu(new Worker(new URL(new URL(`fidget.worker-uHu8Yqj3.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),e,{onProgress:({stage:e,warning:t})=>{t&&_(t),e&&h(e)},read(e){if(e.type===`error`)throw Error(e.message);return e}}),u=n,v();let r=setTimeout(()=>_(af),rf);try{t(await n.promise)}finally{clearTimeout(r),g.delete(af),_()}}catch(e){e.name===`AbortError`?h(`Operation cancelled.`):h(e.message,!0)}finally{u===n&&(u=void 0),v()}}function C(e,t){if(!o.reportValidity())return;let r;try{r=m(e)}catch(e){h(e.message,!0);return}g.clear(),_(),h(`Starting geometry worker…`);let i=new URL(`vendor/fidget/simplicit_fidget.js`,document.baseURI).href;S({type:`generate`,definition:r,glueUrl:i},({mesh:e,report:r})=>{let{extractor:i,frame:a,parameters:o}=e;s={mesh:e,report:{...r,appVersion:n,extractor:i,frame:a,parameters:o,purpose:t,variant:`raw`}},c=void 0,d=!1,x(`raw`)})}a.addEventListener(`change`,()=>{let t=a.value===`fidget`;for(let e of[`legacy-controls`,`legacy-inspector`])nf(e).hidden=t;for(let e of[`fidget-form`,`fidget-inspector`])nf(e).hidden=!t;if(t){p=document.querySelector(`[data-view].active`),r();let t=[`x`,`y`,`z`].map(e=>nf(`fidget-${e}`).valueAsNumber);e?.setExperimental(tf({dimensionsMm:t.every(e=>e>0&&Number.isFinite(Math.fround(e)))?t:[30,30,30]})),nf(`lattice-view`).click()}else s=c=l=void 0,d=!1,f=void 0,nf(`fidget-variant`).value=`raw`,b(),e?.setExperimental(),i(),p?.click(),nf(`fidget-mesh-info`).textContent=`Generate a gyroid to see its quality report.`,nf(`fidget-checks`).replaceChildren(),g.clear(),_(),h(``);v()}),o.addEventListener(`input`,()=>{l&&(d=!0,nf(`result-badge`).textContent=`SETTINGS CHANGED`,nf(`result-badge`).classList.add(`stale`),h(`Generate to preview and export the edited geometry.`),v())}),o.addEventListener(`submit`,e=>{e.preventDefault(),C(nf(`fidget-quality`).value,`preview`)}),nf(`fidget-build-export`).addEventListener(`click`,()=>C(nf(`fidget-export-quality`).value,`export`)),nf(`fidget-cancel`).addEventListener(`click`,()=>u?.cancel()),nf(`fidget-variant`).addEventListener(`change`,e=>x(e.target.value)),nf(`fidget-project-box`).addEventListener(`click`,()=>{if(!s||c||d||s.report.validation.repair.status!==`available`)return;let{mesh:e,report:t}=s;h(`Starting bounded box projection…`),S({type:`project-box`,mesh:e,definition:t.definition},({positions:n,validation:r,repairMs:i,validationMs:a})=>{let o={...t.timings,rawValidationMs:t.timings.validationMs,validationMs:a,repairMs:i,totalMs:t.timings.totalMs+i+a};c={mesh:{...e,positions:n},report:{...t,validation:r,timings:o,variant:`projected`}},nf(`fidget-variant`).options[1].disabled=!1,x(`projected`)})}),nf(`fidget-export`).addEventListener(`click`,()=>{if(!l||d)return;let e=nf(`fidget-format`).value,{mesh:n,report:r}=l;h(`Preparing ${e.toUpperCase()}…`),S({type:`export`,format:e,mesh:n,report:r},({file:n,elapsedMs:i})=>{f={format:e,elapsedMs:i,bytes:n.byteLength},t(n,`gyroid-fidget-${r.definition.quality}-${r.variant}.${e}`,e===`stl`?`model/stl`:`model/3mf`),h(`Exported ${r.variant} mesh as ${e.toUpperCase()} in ${i.toFixed(0)} ms.`)})}),nf(`fidget-report`).addEventListener(`click`,()=>{l&&t(JSON.stringify({...l.report,...f?{lastExport:f}:{}},null,2),`gyroid-fidget-quality.json`,`application/json`)})}var sf=[[`Sheet cells`,[...Ce,`honeycomb`]],[`Strut cells`,Object.keys(Ze)],[`Stochastic lattices`,He],[`Source mesh lattices`,[`surface-edge`,`surface-dual`]],[`Custom cells`,[`custom-face`,`custom-solid`,`custom`]]];function cf(e){let t=Wt(e),n=Ut(e),r=!t&&!n,i=e===`custom-solid`,a=Oe(e),o=Object.hasOwn(Ze,e)||e===`custom`;return{stochastic:t,surface:n,periodic:r,solid:i,tpms:a,strut:o,conformal:a||o,variation:r&&!i,regions:r,thickness:!i&&!t}}function lf(e,t,n){let r=[];for(let i=0;i+8<e.length;i+=9){let a=[e[i],e[i+1],e[i+2]],o=[e[i+3],e[i+4],e[i+5]],s=[e[i+6],e[i+7],e[i+8]],c=[0,1,2].map(e=>o[e]-a[e]),l=[0,1,2].map(e=>s[e]-a[e]),u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=Math.hypot(...u);if(!(d>0)||u[2]*t/d<.9)continue;let f=d/2,p=Math.min(64,Math.max(1,Math.ceil(Math.sqrt(f)/n)));for(let e=0;e<=p;e++)for(let t=0;e+t<=p;t++){let n=e/p,i=t/p;r.push([0,1,2].map(e=>a[e]+n*c[e]+i*l[e]))}}return r}function uf(e){let t=e.radialThickness?.target===`shell`?e.radialThickness:void 0,n=e.shellBlend??0;if(!t)return e.shell+n;let r=Math.max(e.shell,t.outer??0,t.minimum??0);return Math.max(t.minimum??0,Math.min(t.maximum??1/0,r))+n}function df(e,t,{diameter:n=2.5,shell:r,perSide:i=1,sides:a=[`bottom`,`top`],field:o,inside:s}){if(!(n>0)||!(r>0)||!Number.isInteger(i)||i<1)throw Error(`Drain holes need a positive diameter, a shell, and at least one hole.`);let c=n/2,l=[0,1,2].map(e=>(t.min[e]+t.max[e])/2),u=[],d=[];for(let t of a){let a=t===`top`?1:-1,f=-a,p=[];for(let t of lf(e,a,n/4)){let e=t[2]+f*r/2,n=c+r+.1*c,i=s(t[0],t[1],e);for(let r=0;i&&r<8;r++){let a=r*Math.PI/4;i=s(t[0]+n*Math.cos(a),t[1]+n*Math.sin(a),e)}if(!i)continue;if(!o){p.push({point:t,open:null});continue}let a=t[2]+f*(r+c/2),l=o(t[0],t[1],a);for(let e=0;e<8;e++){let n=e*Math.PI/4;l=Math.min(l,o(t[0]+c*Math.cos(n),t[1]+c*Math.sin(n),a))}p.push({point:t,open:l})}if(!p.length)continue;o&&p.sort((e,t)=>t.open-e.open);let m=[];for(let e=0;e<i;e++){let t=p.filter(({point:e})=>m.every(t=>Math.hypot(e[0]-t.point[0],e[1]-t.point[1])>2*n));if(!t.length)break;let r=t.filter(({open:e})=>e>0),i=r.length?r:t,a=e===0?i[0]:i.reduce((e,t)=>{let n=Math.min(...m.map(e=>Math.hypot(t.point[0]-e.point[0],t.point[1]-e.point[1])));return n>e.spread?{item:t,spread:n}:e},{item:i[0],spread:-1/0}).item;m.push(a)}for(let{point:e,open:i}of m){let a=2*(r+c);u.push({shape:`cylinder`,mode:`exclude`,center:e.map((e,t)=>e-l[t]),size:[n,a]}),d.push({side:t,point:e,betweenStruts:i===null?null:i>0})}}return{regions:u,holes:d}}var ff={surface:`Distance from the part surface`,point:`Distance from a point`,line:`Distance from a line`,axis:`Position along an axis`,data:`Imported data (for example stress)`},pf={surface:[`Change starts at (mm from surface)`,`Change ends at (mm from surface)`],point:[`Change starts at (mm from point)`,`Change ends at (mm from point)`],line:[`Change starts at (mm from line)`,`Change ends at (mm from line)`],axis:[`Change starts at (mm from low side)`,`Change ends at (mm from low side)`],data:[`Change starts at value`,`Change ends at value`]},mf=e=>Number.isFinite(e)?Number(e.toPrecision(4)).toString():`—`;function hf({$:e,partSize:t,sourceCenter:n,onChange:r,onError:i,currentLattice:a=()=>null}){let o=e(`field-layers`),s=!1;function c(e,t){return[...e.querySelectorAll(`[data-${t}]`)].map(e=>e.valueAsNumber)}function l(e){let t=e.querySelector(`[data-source]`).value,n=(t,n)=>{let r=e.querySelector(t);r.hidden=!n;for(let e of r.querySelectorAll(`input, select, button`))e.disabled=s||!n};n(`[data-point-fields]`,t===`point`||t===`line`),n(`[data-end-fields]`,t===`line`),n(`[data-axis-field]`,t===`axis`),n(`[data-data-fields]`,t===`data`),e.querySelector(`[data-point-fields] legend, [data-point-fields] .micro`).textContent=t===`line`?`Line start, mm from the part centre`:`Point, mm from the part centre`;let[r,i]=pf[t];e.querySelector(`[data-from-label]`).textContent=r,e.querySelector(`[data-to-label]`).textContent=i;let c=[...o.children].indexOf(e);e.querySelector(`legend`).textContent=`Field ${c+1}`,n(`[data-combine-field]`,c>0);for(let t of e.querySelectorAll(`[data-source], [data-from], [data-to], [data-start], [data-end-thickness], [data-curve], [data-remove]`))t.disabled=s;let l=e.querySelector(`[data-data-status]`),u=e.data?.analysis;e.querySelector(`[data-import-fields]`).hidden=!!u,l.textContent=u?`From the load analysis: ${mf(e.data.valueRange[0])} to ${mf(e.data.valueRange[1])} mm, graded for ${u.pattern??`the`} cells of ${mf(u.cell)} mm${u.cell!==void 0&&(u.pattern!==a()?.pattern||u.cell!==a()?.cell)?`. The lattice has changed since: grade again in Loads.`:`.`}`:e.data?`${e.data.name}: ${e.data.count.toLocaleString(`en-US`)} points, values ${mf(e.data.valueRange[0])} to ${mf(e.data.valueRange[1])}`:`No data loaded. Use a CSV with X, Y, Z and a value per row, in the part’s own coordinates.`}function u(){for(let e of o.children)l(e);e(`add-field`).disabled=s||o.children.length>=8}function d(e){let a=document.createElement(`fieldset`);a.className=`field-layer`,a.innerHTML=`<legend>Field</legend>
      <label class="field"><span>Measures</span><select data-source>${Object.entries(ff).map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}</select></label>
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
      <button type="button" class="quiet" data-remove>Remove field</button>`;let s=a.querySelector(`[data-source]`);if(s.value=e.source??`surface`,a.querySelector(`[data-axis]`).value=e.axis??`z`,a.querySelectorAll(`[data-point]`).forEach((t,n)=>{t.value=e.point?.[n]??0}),a.querySelectorAll(`[data-line-end]`).forEach((t,n)=>{t.value=e.end?.[n]??[0,0,10][n]}),a.querySelector(`[data-from]`).value=e.range?.[0]??0,a.querySelector(`[data-to]`).value=e.range?.[1]??5,a.querySelector(`[data-start]`).value=e.thickness?.[0]??1.5,a.querySelector(`[data-end-thickness]`).value=e.thickness?.[1]??.8,a.querySelector(`[data-curve]`).value=e.curve??`linear`,a.querySelector(`[data-combine]`).value=e.combine??`max`,e.data){let{sourceCenter:t,...n}=e.data;a.data=n}s.addEventListener(`change`,()=>{let e=t(),n=a.querySelector(`[data-from]`),r=a.querySelector(`[data-to]`);if(s.value===`axis`){let t=`xyz`.indexOf(a.querySelector(`[data-axis]`).value);n.value=0,r.value=mf(e?.[t]??20)}else s.value===`data`&&a.data?[n.value,r.value]=a.data.valueRange.map(mf):s.value!==`data`&&(n.value=0,r.value=mf(Math.max(1,Math.min(...e??[20,20,20])/4)));l(a)}),a.querySelector(`[data-axis]`).addEventListener(`change`,()=>{let e=`xyz`.indexOf(a.querySelector(`[data-axis]`).value),n=t();n&&(a.querySelector(`[data-to]`).value=mf(n[e]))});let c=a.querySelector(`[data-file]`);a.querySelector(`[data-import]`).addEventListener(`click`,()=>c.click()),c.addEventListener(`change`,async()=>{let e=c.files[0];if(c.value=``,e)try{if(!n())throw Error(`Load the part before importing data in its coordinates.`);a.data=dt(await e.text(),a.querySelector(`[data-units]`).value),[a.querySelector(`[data-from]`).value,a.querySelector(`[data-to]`).value]=a.data.valueRange.map(mf),l(a),r()}catch(e){i(e.message)}}),a.querySelector(`[data-remove]`).addEventListener(`click`,()=>{a.remove(),u(),r()}),o.append(a),l(a)}function f(){let e=!o.children.length,n=t();d(e?{source:`surface`,range:[0,mf(Math.max(1,Math.min(...n??[20,20,20])/4))],thickness:[1.5,.8]}:{source:`axis`,axis:`z`,range:[0,mf(n?.[2]??20)],thickness:[1.2,.8],combine:`max`})}return e(`add-field`).addEventListener(`click`,()=>{f(),u(),r()}),{read(){if(!e(`fields-enabled`).checked||!o.children.length)return;let t=e(`field-maximum`).value;return{minimum:e(`field-minimum`).value===``?le:e(`field-minimum`).valueAsNumber,...t===``?{}:{maximum:e(`field-maximum`).valueAsNumber},layers:[...o.children].map((e,t)=>{let r=e.querySelector(`[data-source]`).value,i=n();return{source:r,...r===`axis`?{axis:e.querySelector(`[data-axis]`).value}:{},...r===`point`||r===`line`?{point:c(e,`point`)}:{},...r===`line`?{end:c(e,`line-end`)}:{},...r===`data`?{data:e.data?{...e.data,...i?{sourceCenter:i}:{}}:null}:{},range:[e.querySelector(`[data-from]`).valueAsNumber,e.querySelector(`[data-to]`).valueAsNumber],thickness:[e.querySelector(`[data-start]`).valueAsNumber,e.querySelector(`[data-end-thickness]`).valueAsNumber],curve:e.querySelector(`[data-curve]`).value,...t?{combine:e.querySelector(`[data-combine]`).value}:{}}})}},restore(t){o.replaceChildren(),e(`fields-enabled`).checked=!!t,e(`field-minimum`).value=t?.minimum??.1,e(`field-maximum`).value=t?.maximum??``;for(let e of t?.layers??[])d(e);u()},sync(t,n){s=t,e(`fields-enabled`).disabled=s||!n,e(`field-stack`).hidden=!n||!e(`fields-enabled`).checked;for(let t of[`field-minimum`,`field-maximum`,`preview-field`])e(t).disabled=s||e(`field-stack`).hidden;if(u(),e(`field-stack`).hidden)for(let e of o.querySelectorAll(`input, select, button`))e.disabled=!0;e(`add-field`).disabled||=e(`field-stack`).hidden},setAnalysisLayer(t,{minimum:n,maximum:r,replace:i=!1}){for(let e of[...o.children])(i||e.data?.analysis)&&e.remove();e(`fields-enabled`).checked=!0,e(`field-minimum`).value=n,e(`field-maximum`).value=r,d(t),o.prepend(o.lastElementChild),u()},ensureLayer(){o.children.length||f()}}}function gf(e,t,n){let r=new Set(n),i=0;for(let e of t)r.has(e)&&i++;let a=new Float32Array(9*i),o=0;for(let n=0;n<t.length;n++)r.has(t[n])&&(a.set(e.subarray(9*n,9*n+9),o),o+=9);return a}var _f=25e4;function vf(e){let t=Math.max(...e.max.map((t,n)=>t-e.min[n]));return Number((t/8).toPrecision(2))}function yf(e,{study:t,groups:n}){let r=null,i=null;e.probes.forEach((e,n)=>{if(!e)return;let a=Math.hypot(...e.displacement);(!r||a>r.size)&&(r={size:a,displacement:e.displacement,point:[0,1,2].map(e=>t.probes[3*n+e])}),(i===null||e.vonMises>i)&&(i=e.vonMises)});let a=new Set(n.supports),o=[0,0,0];for(let{face:t,force:n}of e.reactions)a.has(t)&&n.forEach((e,t)=>{o[t]+=e});return{compliance:e.loadWork,strainEnergy:e.strainEnergy,largest:r,largestStress:i,reaction:o,probed:e.probes.filter(Boolean).length,probes:e.probes.length}}function bf({probed:e,probes:t}){return e?null:t?`No sample point landed inside the part, so it cannot be coloured by displacement. Check that its surface is closed and its triangles face outward.`:`The part has more than ${_f.toLocaleString(`en-US`)} vertices, too many to colour by displacement.`}var xf=[[.16,.2,.5],[.13,.55,.6],[.35,.75,.38],[.98,.86,.25]];function Sf(e,t){let n=e.probes.map(e=>e?Math.hypot(...e.displacement):-1),r=0;for(let e of n)e>r&&(r=e);r||=1;let i=new Float32Array(3*t.length);for(let e=0;e<t.length;e++){let a=t[e]<0?-1:n[t[e]],o=[.55,.55,.55];if(a>=0){let e=Math.min(1,a/r)*(xf.length-1),t=Math.min(xf.length-2,Math.floor(e)),n=e-t;o=xf[t].map((e,r)=>e+n*(xf[t+1][r]-e))}i.set(o,3*e)}return{colors:i,largest:r}}var Cf=new TextEncoder,wf=new TextDecoder;function Tf(e){let t=Float64Array.from(e.positions),n=Uint32Array.from(e.triangles),r=Uint32Array.from(e.faces),i=Float64Array.from(Array.isArray(e.probes)?e.probes.flat():e.probes??[]);if(t.length%3||n.length%3||i.length%3)throw Error(`Positions, triangles and probes come in threes.`);if(r.length!==n.length/3)throw Error(`Every triangle needs a face tag.`);let a=Cf.encode(JSON.stringify({vertexCount:t.length/3,triangleCount:r.length,probeCount:i.length/3,youngsModulus:e.youngsModulus,poissonRatio:e.poissonRatio,supports:e.supports,loads:e.loads,cellSize:e.cellSize,degree:e.degree??3})),o=Math.ceil((12+a.length)/8)*8,s=new Uint8Array(o+8*(t.length+i.length)+4*(n.length+r.length)),c=new DataView(s.buffer);s.set(Cf.encode(`SFCM`),0),c.setUint32(4,1,!0),c.setUint32(8,a.length,!0),s.set(a,12);let l=o;for(let e of t)c.setFloat64(l,e,!0),l+=8;for(let e of i)c.setFloat64(l,e,!0),l+=8;for(let e of n)c.setUint32(l,e,!0),l+=4;for(let e of r)c.setUint32(l,e,!0),l+=4;return s}function Ef(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);if(t.length<8||wf.decode(t.subarray(0,4))!==`SFCR`)throw Error(`The surface analysis sent an unreadable answer.`);let n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=n.getUint32(4,!0),i=Math.ceil((8+r)/8)*8;if(i>t.length)throw Error(`The surface analysis answer is truncated.`);let a;try{a=JSON.parse(wf.decode(t.subarray(8,8+r)))}catch{throw Error(`The surface analysis sent an unreadable answer.`)}let o=a?.probeCount??0;if(!Number.isInteger(o)||o<0)throw Error(`The surface analysis sent an unreadable answer.`);if(t.length<i+32*o)throw Error(`The surface analysis answer is truncated.`);if(t.length>i+32*o)throw Error(`The surface analysis sent an unreadable answer.`);let s=[];for(let e=0;e<o;e++){let t=i+32*e,r=[0,1,2,3].map(e=>n.getFloat64(t+8*e,!0));s.push(Number.isNaN(r[3])?null:{displacement:r.slice(0,3),vonMises:r[3]})}return{...a,probes:s}}async function Df(e,{signal:t,runNative:n}={}){let r=kd(),i=n??(r===`native`?hd:r===`wasm`?zd:null);if(!i)throw Error(`Surface analysis needs the Rust engine: the desktop app, or a browser that loaded its WebAssembly build.`);let a=i(Tf(e)),o=()=>a.cancel();t?.aborted&&o(),t?.addEventListener(`abort`,o,{once:!0});try{return Ef(await a.promise)}finally{t?.removeEventListener(`abort`,o)}}var Of=5217279,kf=0xff9a3c,Af=e=>e.toLocaleString(void 0,{maximumSignificantDigits:4});function jf({$:e,viewer:t,part:n,runWorker:r,showNotice:i,clearNotice:a,stopOtherPicks:o,onChange:s=()=>{},onColors:c=()=>{}}){let l=null,u=null,d=null,f=null,p=0,m=0,h=new Set,g=new Set,_=null,v=null,y=null,b=!1,x=!1,S=t=>{e(`stiffness-status`).textContent=t},C=()=>!!kd()||!!globalThis.simplicitDiagnostics?.surfaceAnalysis;function w(){v?.abort(),l=n()?.positions??null,p++,u=null,d=null,f=null,h=new Set,g=new Set,y=null,b=!1,D(),t()?.setAnalysisFaces(),t()?.setSourceColors();let r=n();e(`stiffness-angle-field`).hidden=!!r?.stepFaces?.length,e(`stiffness-cell`).placeholder=r?`${vf(r.bounds)} (suggested)`:``,e(`stiffness-desktop-note`).hidden=C(),S(``),E()}function T(){let t=n();if(!t)return Promise.reject(Error(`Open a part first.`));if(t.positions!==l&&w(),u)return Promise.resolve(u);if(!d){let i=p,a=Number(e(`stiffness-angle`).value);f=a,d=r({type:`segment-faces`,positions:t.positions,featureAngle:a,ranges:t.stepFaces?.length?t.stepFaces.map(({first:e,last:t})=>({first:e,last:t})):void 0}).then(({tags:e,faces:r})=>{if(n()?.positions!==t.positions)throw Error(`The part changed.`);return i===p?(u={tags:e,faces:r},u):T()},e=>{throw i===p&&(d=null),e})}return d}function E(){let r=e=>`${e.size} face${e.size===1?``:`s`}`;e(`stiffness-faces`).textContent=h.size||g.size?`Fixed: ${r(h)}. Loaded: ${r(g)}.`:`No faces selected. Select the fixed faces (supports), then the faces the force is applied to.`,e(`stiffness-clear`).hidden=!h.size&&!g.size;let i=n();!u||!i||b?t()?.setAnalysisFaces():t()?.setAnalysisFaces([{positions:gf(i.positions,u.tags,[...h]),color:Of},{positions:gf(i.positions,u.tags,[...g]),color:kf}])}function D(){if(m++,_){for(let t of[`stiffness-hold`,`stiffness-load`])e(t).setAttribute(`aria-pressed`,`false`);e(`stiffness-hold`).textContent=`Select fixed faces`,e(`stiffness-load`).textContent=`Select loaded faces`,_=null,t()?.setAnchorPick(null)}}async function O(r,c=``){let l=e(r===`held`?`stiffness-hold`:`stiffness-load`),d=_===r;if(o(),a(),d||!t()||!n())return;let f=m;S(`Finding faces…`);let p;try{p=await T()}catch(e){f===m&&S(e.message);return}f===m&&(S(c),b&&(b=!1,j()),_=r,l.setAttribute(`aria-pressed`,`true`),l.textContent=`Done choosing`,document.querySelector(`[data-view="source"]`)?.click(),i(`Click faces to ${r===`held`?`fix`:`load`}; click again to remove one. The part has ${p.faces.length} face${p.faces.length===1?``:`s`}. Press Done or Escape to finish.`),t().setAnchorPick((e,t)=>{let n=u?.tags[t];if(n===void 0)return;let[i,a]=r===`held`?[h,g]:[g,h];a.has(n)?S(r===`held`?`That face is loaded. Remove it from the loaded faces first.`:`That face is fixed. Remove it from the fixed faces first.`):(S(``),i.has(n)?i.delete(n):i.add(n),E(),s())}))}function k(){let t=t=>Number(e(t).value),r=n(),i=e(`stiffness-cell`).value===``?vf(r.bounds):t(`stiffness-cell`);return{youngsModulus:t(`stiffness-modulus`),poissonRatio:t(`stiffness-poisson`),force:[`x`,`y`,`z`].map(e=>t(`stiffness-force-${e}`)),cellSize:i,degree:t(`stiffness-degree`)}}async function A(){if(v||x)return;o();let t=n();if(!t)return;if(!C()){S(`The stiffness check needs the Rust engine: open the desktop app, or a browser that can load its WebAssembly build.`);return}if(t.report?.openEdges||t.report?.nonManifoldEdges){S(`The part must be one closed surface to analyse. Use Repair mesh first.`);return}let i=k(),a=new AbortController;v=a,e(`stiffness-run`).disabled=!0,e(`stiffness-cancel`).hidden=!1;let s=performance.now(),c=e=>{n()?.positions===t.positions&&S(e)};try{c(`Preparing the analysis…`);let e=await T(),n=await r({type:`surface-study`,positions:t.positions,segmentation:{tags:e.tags,faces:e.faces},options:{youngsModulus:i.youngsModulus,poissonRatio:i.poissonRatio,cellSize:i.cellSize,degree:i.degree,supports:h.size?[{faces:[...h]}]:[],loads:g.size?[{faces:[...g],force:i.force}]:[]}});if(a.signal.aborted){c(`Analysis cancelled.`);return}c(`Analysing with ${i.cellSize} mm cells at degree ${i.degree}…`);let o=globalThis.simplicitDiagnostics?.surfaceAnalysis,l=await Df(n.study,{signal:a.signal,runNative:o});if(l.status===`cancelled`||a.signal.aborted){c(`Analysis cancelled.`);return}if(l.status!==`solved`){c(l.message??`The analysis failed.`);return}let u=yf(l,n),d=Math.hypot(...i.force),f=u.reaction.map(e=>Math.abs(e)<1e-6*d?0:e),p=(performance.now()-s)/1e3;c(`${u.largest?`Largest displacement ${Af(u.largest.size)} mm.`:bf(u)} Compliance ${Af(u.compliance)} N·mm. Support reaction (${f.map(Af).join(`, `)}) N. ${Af(l.stats.unknowns)} unknowns, ${p.toFixed(1)} s.`),y=u.largest?Sf(l,n.corners):null,b=!!y,j()}catch(e){c(a.signal.aborted?`Analysis cancelled.`:e.message)}finally{v===a&&(v=null),e(`stiffness-run`).disabled=x||!!v,e(`stiffness-cancel`).hidden=!v}}function j(){b&&c(),e(`stiffness-colors`).hidden=!y,e(`stiffness-colors`).setAttribute(`aria-pressed`,String(b)),e(`stiffness-colors`).textContent=b?`Hide displacement contours`:`Show displacement contours`,e(`stiffness-legend`).hidden=!b,y&&(e(`stiffness-legend-max`).textContent=`${Af(y.largest)} mm`),t()?.setSourceColors(b?y.colors:void 0),E(),b&&document.querySelector(`[data-view="source"]`)?.click()}e(`stiffness-hold`).addEventListener(`click`,()=>O(`held`)),e(`stiffness-load`).addEventListener(`click`,()=>O(`loaded`)),e(`stiffness-clear`).addEventListener(`click`,()=>{h=new Set,g=new Set,E(),s()});for(let t of[`stiffness-modulus`,`stiffness-poisson`,`stiffness-force-x`,`stiffness-force-y`,`stiffness-force-z`,`voxel-spacing`])e(t).addEventListener(`change`,()=>s());e(`stiffness-run`).addEventListener(`click`,A),e(`stiffness-cancel`).addEventListener(`click`,()=>v?.abort()),e(`stiffness-colors`).addEventListener(`click`,()=>{b=!b,j()}),e(`stiffness-angle`).addEventListener(`change`,()=>{let t=Number(e(`stiffness-angle`).value);if(t===f)return;f=t;let n=h.size||g.size,r=_;p++,u=null,d=null,h=new Set,g=new Set,E();let i=n?`The face angle changed, so the selected faces were cleared. Select them again.`:``;r?(D(),O(r,i)):S(i),s()}),e(`stiffness-degree`).value=`3`;function ee(){if(!h.size&&!g.size)return null;let t=t=>e(t).valueAsNumber,r=t(`voxel-spacing`);return{held:[...h].sort((e,t)=>e-t),loaded:[...g].sort((e,t)=>e-t),force:[`x`,`y`,`z`].map(e=>t(`stiffness-force-${e}`)),youngsModulus:t(`stiffness-modulus`),poissonRatio:t(`stiffness-poisson`),...n()?.stepFaces?.length?{}:{faceAngle:t(`stiffness-angle`)},...r>0?{spacing:r}:{}}}function M(t){t&&(e(`stiffness-modulus`).value=t.youngsModulus,e(`stiffness-poisson`).value=t.poissonRatio,[`x`,`y`,`z`].forEach((n,r)=>{e(`stiffness-force-${n}`).value=t.force[r]}),t.faceAngle!==void 0&&t.faceAngle!==Number(e(`stiffness-angle`).value)&&(e(`stiffness-angle`).value=t.faceAngle,p++,u=null,d=null,f=null),e(`voxel-spacing`).value=t.spacing??``,h=new Set(t.held),g=new Set(t.loaded),E(),T().then(e=>{let t=e.faces.length,n=e=>new Set([...e].filter(e=>e<t));h=n(h),g=n(g),E()},()=>{}))}return{partChanged:w,engineChanged(){e(`stiffness-desktop-note`).hidden=C()},loadCase:ee,restoreLoadCase:M,faces:T,hideColors(){b&&(b=!1,j())},stopPicking:D,picking:()=>!!_,setBusy(t){x=t;for(let n of[`stiffness-hold`,`stiffness-load`,`stiffness-clear`,`stiffness-angle`])e(n).disabled=t;e(`stiffness-run`).disabled=t||!!v}}}var Mf=new TextEncoder,Nf=new TextDecoder;function Pf(e,{supports:t,forces:n,prescribed:r,initial:i,tolerance:a,maxIterations:o,preconditioner:s,progressInterval:c=50}){let l=Mf.encode(JSON.stringify({dims:e.dims,spacing:e.spacing,youngsModulus:e.youngsModulus,poissonRatio:e.poissonRatio,element:e.element,tolerance:a,maxIterations:o,preconditioner:s,progressInterval:c,hasPrescribed:!!r,hasInitial:!!i})),u=Math.ceil((12+l.length)/8)*8,d=[e.stiffness,n,...r?[r]:[],...i?[i]:[]],f=d.reduce((e,t)=>e+t.length,0),p=new Uint8Array(u+8*f+t.length);p.set(Mf.encode(`SFEA`),0);let m=new DataView(p.buffer);m.setUint32(4,2,!0),m.setUint32(8,l.length,!0),p.set(l,12);let h=u;for(let e of d)for(let t=0;t<e.length;t++,h+=8)m.setFloat64(h,e[t],!0);return p.set(t,h),p}function Ff(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);if(t.length<8||Nf.decode(t.subarray(0,4))!==`SFER`)throw Error(`The native solver sent an unreadable answer.`);let n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=n.getUint32(4,!0),i=JSON.parse(Nf.decode(t.subarray(8,8+r)));if(i.status===`error`)return i;let a=Math.ceil((8+r)/8)*8,o=(t.length-a)/16;if(!Number.isInteger(o))throw Error(`The native solver answer has a truncated displacement.`);let s=e=>{let t=new Float64Array(o);for(let r=0;r<o;r++)t[r]=n.getFloat64(e+8*r,!0);return t};return{...i,displacement:s(a),reactions:s(a+8*o)}}var If=[`auto`,`browser`,`native`],Lf=100;async function Rf(e,t,{engine:n=`auto`,runNative:r}={}){if(!If.includes(n))throw Error(`Unknown elasticity engine ${n}.`);let{signal:i,tolerance:a=1e-8,preconditioner:o=`multigrid`}=t,s=t.maxIterations??Zc(e),c=r?`native`:kd(),l=r??(c===`native`?md:c===`wasm`?Rd:null),u;if(n===`native`&&!l)throw Error(`The native solver is only available in the desktop app.`);if(n!==`browser`&&l){let r=Yc(e,t);try{if(!(a>0&&a<1))throw Error(`The solver tolerance must lie between 0 and 1.`);if(!(Number.isSafeInteger(s)&&s>=0))throw Error(`maxIterations must be a whole number, zero or more.`);let n=l(Pf(e,{...t,tolerance:a,maxIterations:s,preconditioner:o}),t.onProgress),u=()=>n.cancel();i?.aborted&&u(),i?.addEventListener(`abort`,u,{once:!0});let d=t.shouldCancel?setInterval(()=>{t.shouldCancel()&&(clearInterval(d),u())},Lf):null,f;try{f=Ff(await n.promise)}finally{i?.removeEventListener(`abort`,u),clearInterval(d)}if(f.status===`error`)throw Error(f.message);return{...f,tolerance:a,spacing:e.spacing,ignoredSupportNodes:r.ignoredSupportNodes,pieces:r.pieces,engine:c}}catch(e){if(n===`native`)throw e;e?.name!==`AbortError`&&(u=`The ${Ad(c)} could not run (${e.message}), so this solve ran in the browser.`)}}let d=i?()=>i.aborted||!!t.shouldCancel?.():t.shouldCancel;return{...Qc(e,{...t,maxIterations:s,shouldCancel:d}),engine:`browser`,...u?{note:u}:{}}}var zf=.5,Bf=e=>Number(e).toLocaleString(`en-US`,{maximumSignificantDigits:4}),Vf=e=>Math.round(e).toLocaleString(`en-US`),Hf=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Uf=e=>(e.regions??[]).filter(e=>e.mode!==`thickness`);function Wf(e){let{$:t}=e;Ia({id:`loads`,label:`Loads`,title:`Analyse loads`,group:`analyze`,order:5,hint:`Hold and load the part, analyse it, grade the lattice`,icon:`<path d="M4 20h16"/><path d="M7 20V9l5-5 5 5v11"/><path d="M12 4v-2M9 13h6"/>`});let n=null,r=null,i=null,a=null,o=`none`,s=e=>{t(`voxel-status`).textContent=e},c=e=>{t(`grade-status`).textContent=e};function l(e,t){return bu(new Worker(new URL(new URL(`geometry.worker-z-vIMmrN.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),e,{onProgress:t,read(e){if(e.type===`error`)throw Error(e.message);return e}})}function u(){let n=e.part();if(!n)return null;let r=t(`voxel-spacing`).valueAsNumber;return r>0?r:ol(n.bounds)}function d(){let n=e.part();if(t(`voxel-spacing`).placeholder=n?`${ol(n.bounds)} (suggested)`:``,!n){t(`voxel-estimate`).textContent=``;return}let r=u();try{let e=sl(n.bounds,r),i=cl(e.dims);t(`voxel-estimate`).textContent=e.count>4e6?`${e.dims.join(` × `)} voxels is too many: use a larger voxel size.`:`Grid ${e.dims.join(` × `)} (${Vf(e.count)} voxels around the part). Needs about ${ll(i)} of memory.`}catch(e){t(`voxel-estimate`).textContent=e.message}}function f(n){r=n,t(`voxel-run`).disabled=!!n||e.isBusy(),t(`voxel-cancel`).hidden=!n,t(`voxel-progress`).hidden=!n,n||(t(`voxel-progress`).value=0),y()}function p({fraction:e,stage:n}){Number.isFinite(e)&&(t(`voxel-progress`).value=e),n&&s(n)}async function m(){if(r||e.isBusy())return;e.stopOtherPicks();let i=e.part();if(!i)return;if(i.report?.openEdges||i.report?.nonManifoldEdges){s(`The part must be one closed surface to analyse. Use Repair mesh first.`);return}let a=e.stiffness.loadCase();if(!a?.held.length){s(`Select at least one fixed face.`);return}if(!a.loaded.length){s(`Select at least one loaded face.`);return}let c=u(),d=!1,m=null,g={cancel(){d=!0,m?.cancel()}};f(g);let _=performance.now(),v=()=>r===g&&!d&&e.part()?.positions===i.positions;try{s(`Finding the part’s faces…`);let{tags:r}=await e.stiffness.faces();if(!v())throw new DOMException(`cancelled`,`AbortError`);let u=e.settings(),f=1e-6,g=()=>new DOMException(`cancelled`,`AbortError`),y=async t=>{m=e.startCheck(t,p);let n=await m.promise;if(!v())throw g();return n};s(`Filling the analysis grid`);let b=gl({positions:i.positions,tags:r,bounds:i.bounds,spacing:c,regions:u.regions,loadCase:a}),x=_l(b,await y(b)),S=globalThis.simplicitDiagnostics?.voxelSolve?`native`:kd(),C=Ad(S),w=null,T=``;if(S){let e=Lc({dims:x.grid.dims,spacing:x.grid.spacing,origin:x.grid.origin,youngsModulus:a.youngsModulus,poissonRatio:a.poissonRatio,stiffness:Float64Array.from(x.grid.material)}),t=new AbortController;m={cancel:()=>t.abort()};try{s(`Solving with the ${C}…`),w=await Rf(e,{supports:x.supports,forces:x.forces,tolerance:f,signal:t.signal,onProgress:({iteration:e,residual:t})=>p({fraction:.3+.65*Math.min(1,Math.log10(Math.max(t,1e-12))/-6),stage:`Solving with the ${C}: step ${e}, residual ${t.toExponential(1)}`})},{engine:`native`,runNative:globalThis.simplicitDiagnostics?.voxelSolve})}catch(e){if(t.signal.aborted||d)throw g();T=` The ${C} could not run (${e.message}), so it ran in the browser.`}if(!v()||w?.status===`cancelled`)throw g()}if(!w&&(m=l({type:`voxel-solve`,grid:x.grid,loadCase:a,supports:x.supports,forces:x.forces,tolerance:f},p),w=(await m.promise).solved,!v()))throw g();let E={grid:x.grid,heldFaces:x.heldFaces,loadedFaces:x.loadedFaces,solved:{status:w.status,residual:w.residual,iterations:w.iterations}};if(w.status===`converged`){p({fraction:.96,stage:`Reading the results`}),Object.assign(E,yl(await y(vl({grid:x.grid,loadCase:a,displacement:w.displacement,positions:i.positions}))));let e=[0,1,2].map(e=>{let t=0;for(let n=e;n<w.reactions.length;n+=3)t+=w.reactions[n];return t});Object.assign(E.solved,{compliance:w.compliance,reactions:e,engine:w.engine})}let D=(performance.now()-_)/1e3,{solved:O}=E;if(O.status!==`converged`){n=null,s(`The solve stopped before converging (${O.status}, relative residual ${Number(O.residual).toExponential(1)} after ${O.iterations} steps). Check that the fixed faces fully constrain the part (no rigid-body motion), or try a larger voxel size.`),h();return}n={positions:i.positions,loadCase:a,...E,regions:Uf(u),seconds:D};let k=Math.hypot(...a.force),A=O.reactions.map(e=>Math.abs(e)<1e-6*k?0:e);s(`Largest displacement ${Bf(E.largestDisplacement)} mm. Compliance ${Bf(O.compliance)} N·mm. Support reaction (${A.map(Bf).join(`, `)}) N. ${Vf(E.grid.materialCount)} voxels of ${Bf(E.grid.spacing)} mm, ${O.iterations} solver steps, ${O.engine===`native`||O.engine===`wasm`?Ad(O.engine):`browser`}, ${D.toFixed(1)} s.${T}`),o===`none`&&(t(`voxel-show`).value=o=`displacement`),h(),e.onAnalysed?.()}catch(e){d||e?.name===`AbortError`?s(`Analysis cancelled.`):s(e.message)}finally{r===g&&f(null)}}function h(){t(`voxel-show-field`).hidden=!n,o=n?t(`voxel-show`).value:`none`;let r=n&&o!==`none`;if(t(`voxel-legend`).hidden=!r,!r){e.viewer()?.setSourceColors();return}e.stiffness.hideColors();let i=o===`energy`,a=i?xl(n.cornerEnergy,n.largestEnergy,`log`):xl(n.cornerDisplacement,n.largestDisplacement);t(`voxel-legend-text`).textContent=i?`Strain energy density, ${Bf(n.largestEnergy/1e3)} to ${Bf(n.largestEnergy)} N·mm/mm³ (log scale); grey where no voxel was near.`:`0 to ${Bf(n.largestDisplacement)} mm displacement; grey where no voxel was near.`,e.viewer()?.setSourceColors(a),document.querySelector(`[data-view="source"]`)?.click()}function g(){if(!n)return`Analyse the part first.`;if(e.part()?.positions!==n.positions)return`The part changed since the analysis. Analyse again.`;let t=e.stiffness.loadCase(),{spacing:r,...i}=n.loadCase,{spacing:a,...o}=t??{};return!t||!Hf(i,o)?`The load case changed since the analysis. Analyse again.`:Hf(n.regions,Uf(e.settings()))?null:`The exclude or preserve regions changed since the analysis. Analyse again.`}function _(e,t){return e.mode===`range`?null:(t.regions??[]).some(e=>e.mode===`thickness`)?`A volume or mass budget can't include local thickness regions yet. Remove them, or grade by thickness range.`:t.shell>0&&(t.shellCoverage===`faces`||t.shellCoverage===`separate`)?`A volume or mass budget counts the shell over the whole surface. Use a full shell, or grade by thickness range.`:t.cellPolicy&&t.cellPolicy!==`clip`?`A volume or mass budget assumes cells trimmed at the surface. Set the cell policy to trim, or grade by thickness range.`:null}function v(){if(!n)return;let e=g(),r=t(`voxel-status`).textContent.replace(/ Out of date: .*$/,``);s(e?`${r} Out of date: ${e}`:r)}function y(){let o=t(`grade-mode`).value;t(`grade-target-fields`).hidden=o===`range`,t(`grade-density-field`).hidden=o!==`mass`,t(`grade-target-label`).textContent=o===`mass`?`Target mass (g)`:`Target volume (mm³)`,t(`grade-run`).disabled=!!r||!!i||e.isBusy()||!n,t(`grade-compare`).hidden=!a,t(`grade-compare`).disabled=!!i||e.isBusy()}function b(){let e=e=>t(e).valueAsNumber,n=t(`grade-mode`).value;return{minimum:e(`grade-minimum`),maximum:e(`grade-maximum`),strength:Number.isFinite(e(`grade-strength`))?e(`grade-strength`):zf,mode:n,...n===`range`?{}:{target:e(`grade-target`)},...n===`mass`?{materialDensity:e(`grade-density`)}:{}}}async function x(t=b(),r=e.settings()){let a=g()??_(t,r);if(a)throw Error(a);let o=n,{thicknessFields:s,...c}=r,u={minimum:t.minimum,maximum:t.maximum,strength:t.strength,mode:t.mode,...t.target===void 0?{}:{target:t.target},...t.materialDensity===void 0?{}:{materialDensity:t.materialDensity},spacing:n.grid.spacing,pattern:r.pattern,cell:r.cell},d=l({type:`analysis-grade`,grid:n.grid,energy:n.energy,bounds:e.part().bounds,settings:{...c,gradient:`none`,cellEnd:c.cell},options:{...t,shell:r.shell??0,meta:u}});i=d,y();try{let e=await d.promise;if(n!==o||g())throw Error(`The part or its analysis changed while grading. Grade again.`);return e.layer.data.analysis={...u,volume:e.grading.volume,uniformThickness:e.grading.uniform.thickness},e}finally{i===d&&(i=null),y()}}function S({grading:e},t){let n=`${Vf(e.volume)} mm³`,r=t.mode===`mass`?` (${Bf(e.volume*t.materialDensity/1e3)} g)`:``,i=`${Vf(e.achievable[0])} to ${Vf(e.achievable[1])} mm³`;return`${e.feasible?`Graded. Estimated part volume ${n}${r}; the thickness limits allow ${i}.`:`The target can't be met between ${Bf(t.minimum)} and ${Bf(t.maximum)} mm: this lattice reaches ${i}. Graded at the nearest end instead.`} A uniform lattice of the same estimated volume is ${Bf(e.uniform.thickness)} mm thick. Estimates count lattice by its cell density and the shell and preserved regions as solid; build to measure.`}async function C(){if(i)return;let t=b(),n=e.settings(),{thicknessFields:r,...o}=n;c(`Grading…`);try{let i=await x(t,n),{thicknessFields:s,...l}=e.settings();if(!Hf(o,l))throw Error(`The lattice settings changed while grading. Grade again.`);let u=(r?.layers??[]).filter(e=>!e.data?.analysis).length,d=t.mode!==`range`;e.applyAnalysisLayer(i.layer,{minimum:t.minimum,maximum:t.maximum,replace:d}),a={grading:i.grading};let f=d&&u?` Replaced ${u} other thickness layer${u===1?``:`s`} so the budget holds; Undo brings ${u===1?`it`:`them`} back.`:``;c(S(i,t)+f)}catch(e){c(e?.name===`AbortError`?``:e.message)}y()}async function w(){if(!a||i)return;let t=e.settings();if(!t.thicknessFields?.layers.some(e=>e.data?.analysis)){c(`The lattice has no "From analysis" field any more. Grade it again first.`);return}let{uniform:n,solidVolume:r}=a.grading;try{c(`Building the graded lattice to measure it…`);let i=await e.buildVolume(t),{thicknessFields:a,...o}=t,s=n.thickness,l,u=null;for(let t=0;t<3&&(c(`Building a uniform lattice ${Bf(s)} mm thick to compare…`),l=await e.buildVolume({...o,thickness:s,thicknessEnd:s}),!(Math.abs(l-i)<=.005*i));t++){let e=u?(l-u.volume)/(s-u.thickness):(l-r)/s;if(u={thickness:s,volume:l},!(e>0))break;s=Math.max(.01,s+(i-l)/e)}let d=100*(l-i)/i;c(`Measured: graded lattice ${Vf(i)} mm³; uniform lattice ${Bf(s)} mm thick ${Vf(l)} mm³ (${d>=0?`+`:``}${d.toFixed(1)}%). The view still shows the graded design; build to see it again.`)}catch(e){c(e.message)}}return t(`voxel-run`).addEventListener(`click`,m),t(`voxel-cancel`).addEventListener(`click`,()=>r?.cancel()),t(`voxel-show`).addEventListener(`change`,h),t(`voxel-spacing`).addEventListener(`input`,d),t(`grade-mode`).addEventListener(`change`,y),t(`grade-run`).addEventListener(`click`,C),t(`grade-compare`).addEventListener(`click`,w),y(),{partChanged(){r?.cancel(),i?.cancel(),n=null,a=null,s(``),c(``),t(`voxel-show`).value=`displacement`,t(`voxel-show-field`).hidden=!0,t(`voxel-legend`).hidden=!0,d(),y()},setBusy(e){t(`voxel-run`).disabled=e||!!r,t(`voxel-spacing`).disabled=e,y()},hideColors(){o!==`none`&&(t(`voxel-show`).value=`none`,o=`none`,t(`voxel-legend`).hidden=!0)},async analyse(e){if(e!==void 0&&(t(`voxel-spacing`).value=e,d()),await m(),!n||g())throw Error(t(`voxel-status`).textContent||`The analysis did not finish.`);return{compliance:n.solved.compliance,largestDisplacement:n.largestDisplacement,spacing:n.grid.spacing,voxels:n.grid.materialCount,engine:n.solved.engine,seconds:n.seconds}},grade:x,refreshStale:v,cancel(){r?.cancel()},current(){return n&&!g()?{spacing:n.grid.spacing}:null}}}var Gf=e=>typeof e==`number`&&Number.isFinite(e)?e.toLocaleString(`en-US`,{maximumSignificantDigits:4}):`—`,Kf=e=>typeof e==`number`&&Number.isFinite(e)?Math.round(e).toLocaleString(`en-US`):`—`,qf=[`solid`,`uniform`,`graded`,`varied`],Jf={solid:`Solid`,uniform:`Uniform`,graded:`Graded`,varied:`Varied`},Yf=1e-6,Xf=e=>{if(!e)return``;let{held:t,loaded:n,force:r,youngsModulus:i,poissonRatio:a}=e;return JSON.stringify({held:t,loaded:n,force:r,youngsModulus:i,poissonRatio:a})};function Zf(e){let{$:t}=e,n=[],r=null,i=null,a=e=>{t(`lattice-check-status`).textContent=e};function o(r){let i=e.part();if(!i)return null;let a=t(`lattice-check-spacing`).valueAsNumber,o=a>0?a:void 0,s=r?Dl(r):null;if(!o&&r){let t=Xf(e.stiffness.loadCase()),r=n.filter(e=>e.kind!==`solid`&&e.loadKey===t).map(e=>e.spacing),a=Ol(i.bounds,{thinnest:s}).finest;r.length&&Math.min(...r)<a&&(o=Math.min(...r))}return Ol(i.bounds,{thinnest:s,finest:o})}function s(){let n=e.part();if(!n)t(`lattice-check-estimate`).textContent=``,t(`lattice-check-spacing`).placeholder=``;else try{let r=o(e.settings());t(`lattice-check-spacing`).placeholder=`${r.wanted} (auto)`;let i=sl(n.bounds,r.finest).dims,a=r.limited?` The ${r.wanted} mm grid the design needs does not fit, so the finest is ${r.finest} mm and the result will be marked unverified.`:``;t(`lattice-check-estimate`).textContent=`Grids of ${r.spacings.join(`, `)} mm. The finest is ${i.join(` × `)} voxels and needs about ${ll(cl(i))} of memory.${a}`}catch(e){t(`lattice-check-estimate`).textContent=e.message}}function c(e){r=e,l(),t(`lattice-check-cancel`).hidden=!e,t(`lattice-check-progress`).hidden=!e,e||(t(`lattice-check-progress`).value=0)}function l(){let i=!!r||e.isBusy()||!e.part();t(`lattice-check-run`).disabled=i,t(`lattice-check-solid`).disabled=i,t(`lattice-check-clear`).hidden=!n.length}async function u(s){if(r||e.isBusy())return;let l=e.part();if(!l)return;if(l.report?.openEdges||l.report?.nonManifoldEdges){a(`The part must be one closed surface to analyse. Use Repair mesh first.`);return}let u=e.stiffness.loadCase();if(!u?.held.length){a(`Select at least one fixed face.`);return}if(!u.loaded.length){a(`Select at least one loaded face.`);return}if(!Math.hypot(...u.force)){a(`Enter a force that is not zero.`);return}let f,p=null;if(s===`built`){let t=e.built();if(t.reason){a(t.reason);return}f={positions:t.positions,indices:t.indices},p=t.settings}else f={positions:l.positions};let m=jl(p),h;try{h=o(p)}catch(e){a(e.message);return}let g=new Worker(new URL(new URL(`lattice-check.worker-B4ge8G4r.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),_=!1,v=null,y=new AbortController,b={cancel(){_=!0,y.abort(),v?.cancel(),g.terminate()}};c(b);let x=performance.now(),S=(e,t)=>(v=bu(g,e,{retain:!0,onProgress:t,read(e){if(e.type===`error`)throw Error(e.message);return e}}),v.promise),C=()=>r===b&&!_&&e.part()?.positions===l.positions,w=()=>{if(!C())throw new DOMException(`cancelled`,`AbortError`)};try{a(`Finding the part’s faces…`);let{tags:r}=await e.stiffness.faces();w(),a(`Preparing the design…`);let{meshVolume:o}=await S({type:`prepare`,mesh:f,part:{positions:l.positions,tags:r}});w();let s=globalThis.simplicitDiagnostics?.voxelSolve?`native`:kd(),c=!!s,g=Ad(s),v=[],b=``;for(let[e,n]of h.spacings.entries()){let r=`Grid ${e+1} of ${h.spacings.length} (${n} mm)`,i=({fraction:n,stage:i})=>{Number.isFinite(n)&&(t(`lattice-check-progress`).value=(e+n)/h.spacings.length),i&&a(`${r}: ${i}`)},o={type:`level`,spacing:n,bounds:l.bounds,loadCase:u,tolerance:Yf},s=null;if(c&&!b){let e=await S({...o,solve:!1},i);w();let t=Lc({dims:e.grid.dims,spacing:n,origin:e.grid.origin,youngsModulus:u.youngsModulus,poissonRatio:u.poissonRatio,stiffness:e.stiffness}),c=performance.now();try{a(`${r}: solving with the ${g}…`);let n=await Rf(t,{supports:e.supports,forces:e.forces,tolerance:Yf,signal:y.signal,onProgress:({iteration:e,residual:t})=>i({fraction:.35+.65*Math.min(1,Math.log10(Math.max(t,1e-12))/-6),stage:`solving with the ${g}: step ${e}, residual ${t.toExponential(1)}`})},{engine:`native`,runNative:globalThis.simplicitDiagnostics?.voxelSolve});w(),s=kl(e.grid,{...e.placed,model:t,forces:e.forces},n,(performance.now()-c)/1e3)}catch(e){if(_||y.signal.aborted||e?.name===`AbortError`)throw new DOMException(`cancelled`,`AbortError`);b=` The ${g} could not run (${e.message}), so the solves ran in the browser.`}}s||({level:s}=await S({...o,solve:!0},i)),w(),v.push(s)}let C=Al(v,{meshVolume:o,limited:h.limited,voxelsAcross:h.voxelsAcross}),T=v.at(-1),E={kind:m,label:Ml[m],loadKey:Xf(u),volume:o,compliance:T.compliance,displacement:T.displacement,spacing:T.spacing,verified:C.verified,reasons:C.reasons,change:C.change,error:C.error,extrapolated:C.extrapolated,volumeError:C.volumeError,levels:v.map(({spacing:e,compliance:t,volume:n,iterations:r,status:i})=>({spacing:e,compliance:t,volume:n,iterations:r,status:i})),engine:v.find(e=>e.engine===`native`||e.engine===`wasm`)?.engine??`browser`,seconds:(performance.now()-x)/1e3,...p?{design:{pattern:p.pattern,cell:p.cell,thickness:p.thickness,shell:p.shell??0}}:{}};i=E,n=[...n.filter(e=>e.kind!==m),E].sort((e,t)=>qf.indexOf(e.kind)-qf.indexOf(t.kind)),d(),e.onChange?.(),a(`${E.label}: compliance ${Gf(E.compliance)} N·mm${Number.isFinite(E.error)?` (estimated error ±${(100*E.error).toFixed(1)}%)`:``} on ${h.spacings.join(`, `)} mm grids, ${E.seconds.toFixed(0)} s. ${E.verified?`Settled.`:`Unverified: ${E.reasons.join(`; `)}.`}${b}`)}catch(e){_||e?.name===`AbortError`?a(`Check cancelled.`):a(e.message)}finally{g.terminate(),r===b&&c(null)}}function d(){let r=Xf(e.stiffness.loadCase()),i=n.find(e=>e.kind===`solid`&&e.loadKey===r&&e.verified),a=t(`lattice-check-head`);a.replaceChildren(Object.assign(document.createElement(`th`),{textContent:``}));let o=[[`volume`,`Volume (mm³)`,e=>Kf(e.volume)],[`compliance`,`Compliance (N·mm)`,e=>Gf(e.compliance)+(typeof e.error==`number`&&Number.isFinite(e.error)?` ±${(100*e.error).toFixed(0)}%`:``)],[`displacement`,`Displacement along load (mm)`,e=>Gf(e.displacement)],[`relative`,`Stiffness vs solid`,e=>i&&e!==i&&e.loadKey===r?`${(100*i.compliance/e.compliance).toFixed(1)}%`:`—`],[`spacing`,`Finest voxel (mm)`,e=>Gf(e.spacing)],[`result`,`Result`,e=>e.loadKey===r?e.verified?`Verified`:`Unverified`:`Out of date`]];for(let e of n){let t=document.createElement(`th`);t.textContent=Jf[e.kind],t.dataset.kind=e.kind,t.title=f(e),e.loadKey!==r&&t.classList.add(`stale`),a.append(t)}let s=t(`lattice-check-rows`);s.replaceChildren();for(let[e,t,i]of o){let a=document.createElement(`tr`);a.append(Object.assign(document.createElement(`th`),{textContent:t,scope:`row`}));for(let t of n){let n=document.createElement(`td`);n.textContent=i(t),n.dataset.kind=t.kind,n.dataset.quantity=e,t.loadKey!==r&&n.classList.add(`stale`),e===`result`&&t.loadKey===r&&!t.verified&&n.classList.add(`unverified`),a.append(n)}s.append(a)}t(`lattice-check-table`).hidden=!n.length,t(`lattice-check-notes`).replaceChildren(...n.filter(e=>e.loadKey!==r||!e.verified).map(e=>{let t=document.createElement(`li`);return t.textContent=e.loadKey===r?`${e.label}: unverified because ${e.reasons.join(`; `)}.`:`${e.label}: out of date, the load case changed. Analyse again.`,t})),t(`lattice-check-compare`).textContent=p(r),l()}function f(e){return[`${e.label}.`,`Grids: ${e.levels.map(e=>`${e.spacing} mm → ${Gf(e.compliance)} N·mm`).join(`, `)}.`,typeof e.change==`number`&&Number.isFinite(e.change)?`Change on the finest step ${(100*e.change).toFixed(1)}%.`:``,typeof e.error==`number`&&Number.isFinite(e.error)?`Estimated error of the finest grid ±${(100*e.error).toFixed(1)}%.`:``,typeof e.extrapolated==`number`&&Number.isFinite(e.extrapolated)?`Extrapolated compliance ${Gf(e.extrapolated)} N·mm.`:``,typeof e.volumeError==`number`&&Number.isFinite(e.volumeError)?`Voxel volume ${(100*e.volumeError).toFixed(1)}% from the mesh.`:``,`${e.engine===`native`?`Native solver`:e.engine===`wasm`?`Rust solver (WebAssembly)`:`Browser solver`}, ${e.seconds.toFixed(0)} s.`].filter(Boolean).join(` `)}function p(e){let t=n.find(t=>t.kind===`uniform`&&t.loadKey===e),r=n.find(t=>t.kind===`graded`&&t.loadKey===e);if(!t||!r)return``;let i=(r.volume-t.volume)/t.volume,a=t.compliance/r.compliance-1,o=Math.abs(i)<=.02,s=`The graded lattice is ${(100*Math.abs(a)).toFixed(1)}% ${a>=0?`stiffer`:`less stiff`} than the uniform one (compliance ${Gf(r.compliance)} against ${Gf(t.compliance)} N·mm)`,c=`, with ${(100*Math.abs(i)).toFixed(1)}% ${i>=0?`more`:`less`} volume`,l=o?`.`:`. The volumes differ by more than 2%, so this is not a matched comparison: use Compare with uniform to build a uniform lattice of the same volume, then analyse it.`,u=t.verified&&r.verified?``:` At least one result is unverified.`,d=t.spacing===r.spacing?``:` They were analysed on different grids (finest ${Gf(t.spacing)} and ${Gf(r.spacing)} mm); set the same finest voxel size and analyse again for a like-for-like comparison.`,f=[t.error,r.error].map(e=>typeof e==`number`&&Number.isFinite(e)?e:0),p=Math.abs(a)<=f[0]+f[1]?` The difference is within the two results' estimated errors (±${(100*f[0]).toFixed(1)}% and ±${(100*f[1]).toFixed(1)}%), so it is not clear.`:``;return s+c+l+p+d+u}return t(`lattice-check-run`).addEventListener(`click`,()=>u(`built`)),t(`lattice-check-solid`).addEventListener(`click`,()=>u(`solid`)),t(`lattice-check-cancel`).addEventListener(`click`,()=>r?.cancel()),t(`lattice-check-spacing`).addEventListener(`input`,s),t(`lattice-check-clear`).addEventListener(`click`,()=>{n=[],d(),e.onChange?.(),a(``)}),d(),{partChanged(){r?.cancel(),n=[],a(``),d(),s()},settingsChanged:s,refresh:d,setBusy(){l()},cancel(){r?.cancel()},rows:()=>n.length?structuredClone(n):void 0,restore(e){if(n=[],e!==void 0)try{Nl(e),n=structuredClone(e)}catch{a(`The saved lattice check results could not be read and were left out.`)}d()},async analyse(e=`built`,n){if(n!==void 0&&(t(`lattice-check-spacing`).value=n,s()),i=null,await u(e),!i)throw Error(t(`lattice-check-status`).textContent||`The check did not finish.`);return structuredClone(i)}}}var z=class extends Error{constructor(e,t,n){super(t),this.type=e,this.line=n}describe(){return`${this.line?`Line ${this.line}: `:``}${this.type}: ${this.message}`}},Qf=new Set([`class`,`try`,`except`,`finally`,`with`,`yield`,`async`,`await`,`nonlocal`,`del`]),$f=new Set([`False`,`None`,`True`,`and`,`as`,`assert`,`break`,`continue`,`def`,`elif`,`else`,`for`,`from`,`global`,`if`,`import`,`in`,`is`,`lambda`,`not`,`or`,`pass`,`raise`,`return`,`while`,...Qf]),ep=`**= //= ... == != <= >= ** // += -= *= /= %= -> + - * / % < > = ( ) [ ] { } , : . ; @ & | ^ ~`.split(` `);function tp(e){let t=[],n=[0],r=0,i=1,a=0,o=!0,s=(e,n,r)=>t.push({type:e,value:n,line:i,...r}),c=e=>{throw new z(`SyntaxError`,e,i)};for(;r<e.length;){if(o&&a===0){let t=0,a=r;for(;a<e.length;a++)if(e[a]===` `)t++;else if(e[a]===`	`)t=(Math.floor(t/4)+1)*4;else if(e[a]!==`\r`&&e[a]!==`\f`)break;if(a>=e.length||e[a]===`
`||e[a]===`#`){for(;a<e.length&&e[a]!==`
`;)a++;r=a+1,i++;continue}if(r=a,o=!1,t>n.at(-1))n.push(t),s(`INDENT`);else{for(;t<n.at(-1);)n.pop(),s(`DEDENT`);t!==n.at(-1)&&c(`the indentation does not match any outer block`)}}let l=e[r];if(l===`
`){a===0&&(t.length&&t.at(-1).type!==`NEWLINE`&&s(`NEWLINE`),o=!0),r++,i++;continue}if(l===` `||l===`	`||l===`\r`||l===`\f`){r++;continue}if(l===`#`){for(;r<e.length&&e[r]!==`
`;)r++;continue}if(l===`\\`&&(e[r+1]===`
`||e.startsWith(`\r
`,r+1))){r+=e[r+1]===`
`?2:3,i++;continue}let u=e.slice(r,r+400),d=/^(?:0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?)/.exec(u);if(d&&/[\d.]/.test(l)&&(l!==`.`||/\d/.test(e[r+1]??``))){let e=d[0].replaceAll(`_`,``),t=/^0[xX]/.test(e)?parseInt(e.slice(2),16):/^0[bB]/.test(e)?parseInt(e.slice(2),2):/^0[oO]/.test(e)?parseInt(e.slice(2),8):Number(e);Number.isFinite(t)||c(`invalid number ${d[0]}`),s(`NUMBER`,t),r+=d[0].length;continue}let f=/^([rRfF]{1,2})?(['"])/.exec(u);if(f&&(!f[1]||/^(?:[rR]|[fF]|[rR][fF]|[fF][rR])$/.test(f[1]))){let n=(f[1]??``).toLowerCase(),a=e.startsWith(f[2].repeat(3),r+(f[1]?.length??0))?f[2].repeat(3):f[2],o=i,s=r+(f[1]?.length??0)+a.length,l=``;for(;;){if(s>=e.length&&(i=o,c(`this string is never closed`)),e.startsWith(a,s)){s+=a.length;break}let t=e[s];if(t===`
`&&(a.length===1&&(i=o,c(`this string is never closed (end it on the same line, or use triple quotes)`)),i++),t===`\\`&&!n.includes(`r`)){let t=e[s+1],r={n:`
`,t:`	`,r:`\r`,"\\":`\\`,"'":`'`,'"':`"`,0:`\0`,a:`\x07`,b:`\b`,f:`\f`,v:`\v`};if(t===`
`){s+=2,i++;continue}if(t in r){l+=r[t],s+=2;continue}if(t===`x`&&/^[\da-fA-F]{2}$/.test(e.slice(s+2,s+4))){l+=String.fromCharCode(parseInt(e.slice(s+2,s+4),16)),s+=4;continue}if(t===`u`&&/^[\da-fA-F]{4}$/.test(e.slice(s+2,s+6))){l+=String.fromCharCode(parseInt(e.slice(s+2,s+6),16)),s+=6;continue}if(n.includes(`f`)&&(t===`{`||t===`}`)){l+=`\\`,s++;continue}}t===`\\`&&n.includes(`r`)&&e[s+1]===a[0]?(l+=t+e[s+1],s+=2):(l+=t,s++)}let u={type:n.includes(`f`)?`FSTRING`:`STRING`,value:l,line:o},d=t.at(-1);d&&(d.type===`STRING`||d.type===`FSTRING`)?d.type===`STRING`&&u.type===`STRING`?d.value+=l:(d.parts??=[[d.type,d.value]],d.parts.push([u.type,l]),d.type=`FSTRING`):t.push(u),r=s;continue}let p=/^[A-Za-z_À-￿][\wÀ-￿]*/.exec(u);if(p){s($f.has(p[0])?`KEYWORD`:`NAME`,p[0]),r+=p[0].length;continue}let m=ep.find(t=>e.startsWith(t,r));m?(`([{`.includes(m)&&a++,`)]}`.includes(m)&&(a=Math.max(0,a-1)),s(`OP`,m),r+=m.length):c(`unexpected character ${JSON.stringify(l)}`)}for(t.length&&t.at(-1).type!==`NEWLINE`&&s(`NEWLINE`);n.length>1;)n.pop(),s(`DEDENT`);return s(`EOF`),t}var np=class e{constructor(e){this.tokens=e,this.i=0}get peek(){return this.tokens[this.i]}next(){return this.tokens[this.i++]}fail(e,t=this.peek){throw new z(`SyntaxError`,e,t.line)}is(e,t){let n=this.peek;return n.type===e&&(t===void 0||n.value===t)}isOp(e){return this.is(`OP`,e)}isKw(e){return this.is(`KEYWORD`,e)}accept(e,t){return this.is(e,t)?this.next():null}expect(e,t,n){if(this.is(e,t))return this.next();let r=this.peek,i=r.type===`NEWLINE`?`the end of the line`:r.type===`EOF`?`the end of the script`:r.type===`INDENT`?`an indented line`:r.type===`DEDENT`?`the end of the block`:`'${r.value}'`;this.fail(`expected ${n??`'${t}'`} but found ${i}`)}program(){let e=[];for(;!this.is(`EOF`);)this.accept(`NEWLINE`)||(this.is(`INDENT`)&&this.fail(`unexpected indent`),e.push(...this.statement()));return e}statement(){let e=this.peek;if(e.type===`KEYWORD`&&Qf.has(e.value)&&this.fail(`'${e.value}' is not supported in studio scripts`),this.isKw(`if`))return[this.ifStatement()];if(this.isKw(`while`))return[{type:`While`,line:this.next().line,test:this.test(),body:this.block(),orelse:this.accept(`KEYWORD`,`else`)?this.block():[]}];if(this.isKw(`for`)){let e=this.next().line,t=this.targetList();return this.expect(`KEYWORD`,`in`),[{type:`For`,line:e,target:t,iter:this.testList(),body:this.block(),orelse:this.accept(`KEYWORD`,`else`)?this.block():[]}]}if(this.isKw(`def`)){let e=this.next().line,t=this.expect(`NAME`,void 0,`a function name`).value;this.expect(`OP`,`(`);let n=this.parameters(`)`);return this.expect(`OP`,`)`),this.accept(`OP`,`->`)&&this.test(),[{type:`FunctionDef`,line:e,name:t,params:n,body:this.block()}]}let t=[this.simpleStatement()];for(;this.accept(`OP`,`;`)&&!(this.is(`NEWLINE`)||this.is(`EOF`));)t.push(this.simpleStatement());return!this.accept(`NEWLINE`)&&!this.is(`EOF`)&&this.expect(`NEWLINE`,void 0,`the end of the line`),t}ifStatement(){let e=this.next().line,t=this.test(),n=this.block(),r=[];return this.isKw(`elif`)?r=[this.ifStatement()]:this.accept(`KEYWORD`,`else`)&&(r=this.block()),{type:`If`,line:e,test:t,body:n,orelse:r}}block(){if(this.isOp(`=`)&&this.fail(`use '==' to compare (a single '=' sets a value)`),this.expect(`OP`,`:`,`':' at the end of the line`),!this.accept(`NEWLINE`)){let e=[this.simpleStatement()];for(;this.accept(`OP`,`;`)&&!this.is(`NEWLINE`);)e.push(this.simpleStatement());return this.is(`EOF`)||this.expect(`NEWLINE`,void 0,`the end of the line`),e}this.accept(`INDENT`)||this.fail(`expected an indented block`);let e=[];for(;!this.accept(`DEDENT`)&&!this.is(`EOF`);)this.accept(`NEWLINE`)||e.push(...this.statement());return e}parameters(e){let t=[],n=!1,r=!1;for(;!this.isOp(e);){if(this.accept(`OP`,`**`))t.push({name:this.expect(`NAME`,void 0,`a parameter name`).value,kind:`kwargs`});else if(this.accept(`OP`,`*`))this.is(`NAME`)&&t.push({name:this.next().value,kind:`varargs`}),r=!0;else{let i=this.expect(`NAME`,void 0,`a parameter name`).value;e===`)`&&this.accept(`OP`,`:`)&&this.test();let a={name:i,kind:r?`keyword`:`normal`};this.accept(`OP`,`=`)?(a.default=this.test(),n=!0):n&&!r&&this.fail(`a parameter without a default cannot follow one with a default`),t.push(a)}if(!this.accept(`OP`,`,`))break}let i=t.map(e=>e.name),a=i.find((e,t)=>i.indexOf(e)!==t);return a&&this.fail(`duplicate parameter '${a}'`),t}simpleStatement(){let e=this.peek,t=e.line;if(e.type===`KEYWORD`)switch(e.value){case`pass`:return this.next(),{type:`Pass`,line:t};case`break`:return this.next(),{type:`Break`,line:t};case`continue`:return this.next(),{type:`Continue`,line:t};case`return`:return this.next(),{type:`Return`,line:t,value:this.is(`NEWLINE`)||this.isOp(`;`)||this.is(`EOF`)?null:this.testList()};case`raise`:return this.next(),{type:`Raise`,line:t,value:this.is(`NEWLINE`)||this.is(`EOF`)?null:this.test()};case`assert`:return this.next(),{type:`Assert`,line:t,test:this.test(),message:this.accept(`OP`,`,`)?this.test():null};case`global`:{this.next();let e=[this.expect(`NAME`,void 0,`a name`).value];for(;this.accept(`OP`,`,`);)e.push(this.expect(`NAME`,void 0,`a name`).value);return{type:`Global`,line:t,names:e}}case`import`:{this.next();let e=[];do{let t=this.dottedName(),n=this.accept(`KEYWORD`,`as`)?this.expect(`NAME`,void 0,`a name`).value:null;e.push({name:t,alias:n})}while(this.accept(`OP`,`,`));return{type:`Import`,line:t,modules:e}}case`from`:{this.next();let e=this.dottedName();this.expect(`KEYWORD`,`import`);let n=[],r=this.accept(`OP`,`(`);if(this.accept(`OP`,`*`))n.push({name:`*`});else do{if(r&&this.isOp(`)`))break;let e=this.expect(`NAME`,void 0,`a name`).value,t=this.accept(`KEYWORD`,`as`)?this.expect(`NAME`,void 0,`a name`).value:null;n.push({name:e,alias:t})}while(this.accept(`OP`,`,`));return r&&this.expect(`OP`,`)`),{type:`ImportFrom`,line:t,module:e,names:n}}}let n=this.testList(!0),r=[`+=`,`-=`,`*=`,`/=`,`//=`,`%=`,`**=`].find(e=>this.isOp(e));if(r)return this.next(),this.checkTarget(n,!0),{type:`AugAssign`,line:t,target:n,op:r.slice(0,-1),value:this.testList()};if(this.isOp(`:`)&&n.type===`Name`)return this.next(),this.test(),this.accept(`OP`,`=`)?{type:`Assign`,line:t,targets:[n],value:this.testList()}:{type:`Pass`,line:t};if(this.isOp(`=`)){let e=[n],r;for(;this.accept(`OP`,`=`);)r=this.testList(!0),e.push(r);e.pop();for(let t of e)this.checkTarget(t);return{type:`Assign`,line:t,targets:e,value:r}}return n.type===`Starred`&&this.fail(`a starred expression can't be used here`),{type:`Expr`,line:t,value:n}}dottedName(){let e=this.expect(`NAME`,void 0,`a module name`).value;for(;this.accept(`OP`,`.`);)e+=`.`+this.expect(`NAME`,void 0,`a name`).value;return e}checkTarget(e,t=!1){if(e.type!==`Name`&&e.type!==`Attribute`&&e.type!==`Subscript`){if(!t&&(e.type===`Tuple`||e.type===`List`))for(let t of e.elements)this.checkTarget(t.type===`Starred`?t.value:t);else throw new z(`SyntaxError`,`cannot assign to ${e.type===`Call`?`a function call`:e.type===`Constant`?`a literal`:`this expression`}${e.type===`Compare`?` (use '==' to compare)`:``}`,e.line)}}targetList(){let e=this.peek.line,t=[this.starOr(()=>this.bitOr())],n=!1;for(;this.accept(`OP`,`,`)&&(n=!0,!this.isKw(`in`));)t.push(this.starOr(()=>this.bitOr()));let r=n?{type:`Tuple`,line:e,elements:t}:t[0];return this.checkTarget(r),r}starOr(e){return this.isOp(`*`)?{type:`Starred`,line:this.next().line,value:e()}:e()}testList(e=!1){let t=this.peek.line,n=e?this.starOr(()=>this.test()):this.test();if(!this.isOp(`,`))return n;let r=[n];for(;this.accept(`OP`,`,`)&&!(this.is(`NEWLINE`)||this.isOp(`=`)||this.isOp(`)`)||this.isOp(`;`)||this.is(`EOF`)||[`+=`,`-=`,`*=`,`/=`,`//=`,`%=`,`**=`].some(e=>this.isOp(e)));)r.push(e?this.starOr(()=>this.test()):this.test());return{type:`Tuple`,line:t,elements:r}}test(){if(this.isKw(`lambda`)){let e=this.next().line,t=this.parameters(`:`);return this.expect(`OP`,`:`),{type:`Lambda`,line:e,params:t,body:this.test()}}let e=this.orTest();if(this.isKw(`if`)){let t=this.next().line,n=this.orTest();return this.expect(`KEYWORD`,`else`,`'else'`),{type:`IfExp`,line:t,test:n,body:e,orelse:this.test()}}return e}orTest(){let e=this.andTest();for(;this.isKw(`or`);)e={type:`BoolOp`,line:this.next().line,op:`or`,left:e,right:this.andTest()};return e}andTest(){let e=this.notTest();for(;this.isKw(`and`);)e={type:`BoolOp`,line:this.next().line,op:`and`,left:e,right:this.notTest()};return e}notTest(){return this.isKw(`not`)?{type:`UnaryOp`,line:this.next().line,op:`not`,operand:this.notTest()}:this.comparison()}comparison(){let e=this.peek.line,t=this.bitOr(),n=[],r=[];for(;;){let e=null;if([`<`,`>`,`==`,`>=`,`<=`,`!=`].some(e=>this.isOp(e))?e=this.next().value:this.isKw(`in`)?(this.next(),e=`in`):this.isKw(`not`)&&this.tokens[this.i+1]?.value===`in`?(this.i+=2,e=`not in`):this.isKw(`is`)&&(this.next(),e=this.accept(`KEYWORD`,`not`)?`is not`:`is`),!e)break;n.push(e),r.push(this.bitOr())}return n.length?{type:`Compare`,line:e,left:t,ops:n,comparators:r}:t}bitOr(){return this.binary([`|`],()=>this.bitXor())}bitXor(){return this.binary([`^`],()=>this.bitAnd())}bitAnd(){return this.binary([`&`],()=>this.arith())}arith(){return this.binary([`+`,`-`],()=>this.term())}term(){return this.binary([`*`,`/`,`//`,`%`,`@`],()=>this.factor())}binary(e,t){let n=t();for(;e.some(e=>this.isOp(e));){let e=this.next();n={type:`BinOp`,line:e.line,op:e.value,left:n,right:t()}}return n}factor(){if(this.isOp(`-`)||this.isOp(`+`)||this.isOp(`~`)){let e=this.next();return{type:`UnaryOp`,line:e.line,op:e.value,operand:this.factor()}}return this.power()}power(){let e=this.atomExpr();return this.isOp(`**`)?{type:`BinOp`,line:this.next().line,op:`**`,left:e,right:this.factor()}:e}atomExpr(){let e=this.atom();for(;;)if(this.isOp(`(`)){let t=this.next().line,{args:n,keywords:r}=this.callArguments();this.expect(`OP`,`)`,`')'`),e={type:`Call`,line:t,func:e,args:n,keywords:r}}else if(this.isOp(`[`)){let t=this.next().line,n=this.subscript();this.expect(`OP`,`]`,`']'`),e={type:`Subscript`,line:t,value:e,index:n}}else if(this.isOp(`.`)){let t=this.next().line,n=this.peek;n.type!==`NAME`&&n.type!==`KEYWORD`&&this.fail(`expected a name after "."`),this.next(),e={type:`Attribute`,line:t,value:e,attr:n.value}}else return e}callArguments(){let e=[],t=[];for(;!this.isOp(`)`);){if(this.accept(`OP`,`**`))t.push({name:null,value:this.test()});else if(this.isOp(`*`)){let t=this.next().line;e.push({type:`Starred`,line:t,value:this.test()})}else if(this.is(`NAME`)&&this.tokens[this.i+1]?.value===`=`&&this.tokens[this.i+1].type===`OP`){let e=this.next().value;this.next(),t.some(t=>t.name===e)&&this.fail(`keyword argument '${e}' is repeated`),t.push({name:e,value:this.test()})}else{t.length&&this.fail(`a positional argument cannot follow a keyword argument`);let n=this.test();this.isKw(`for`)?e.push(this.comprehension(`ListComp`,n,n.line)):e.push(n)}if(!this.accept(`OP`,`,`))break}return{args:e,keywords:t}}subscript(){let e=this.peek.line,t=()=>{if(!this.isOp(`:`)){let t=this.test();return this.isOp(`:`)?this.sliceRest(t,e):t}return this.sliceRest(null,e)},n=t();if(!this.isOp(`,`))return n;let r=[n];for(;this.accept(`OP`,`,`)&&!this.isOp(`]`);)r.push(t());return{type:`Tuple`,line:e,elements:r}}sliceRest(e,t){this.expect(`OP`,`:`);let n=this.isOp(`]`)||this.isOp(`:`)||this.isOp(`,`)?null:this.test(),r=null;return this.accept(`OP`,`:`)&&(r=this.isOp(`]`)||this.isOp(`,`)?null:this.test()),{type:`Slice`,line:t,lower:e,upper:n,step:r}}comprehension(e,t,n,r){let i=[];for(;this.isKw(`for`);){this.next();let e=this.targetList();this.expect(`KEYWORD`,`in`);let t=this.orTest(),n=[];for(;this.isKw(`if`);)this.next(),n.push(this.orTestNoCond());i.push({target:e,iter:t,ifs:n})}return{type:e,line:n,element:t,value:r,generators:i}}orTestNoCond(){return this.orTest()}atom(){let e=this.peek;if(e.type===`NUMBER`||e.type===`STRING`)return this.next(),{type:`Constant`,line:e.line,value:e.value};if(e.type===`FSTRING`)return this.next(),this.fString(e);if(e.type===`NAME`)return this.next(),{type:`Name`,line:e.line,id:e.value};if(e.type===`KEYWORD`){if(e.value===`None`||e.value===`True`||e.value===`False`)return this.next(),{type:`Constant`,line:e.line,value:e.value===`None`?null:e.value===`True`};Qf.has(e.value)&&this.fail(`'${e.value}' is not supported in studio scripts`),this.fail(`'${e.value}' can't be used here`)}if(e.type===`OP`){if(e.value===`...`)return this.next(),{type:`Constant`,line:e.line,value:null};if(e.value===`(`){if(this.next(),this.accept(`OP`,`)`))return{type:`Tuple`,line:e.line,elements:[]};let t=this.starOr(()=>this.test());if(this.isKw(`for`)){let n=this.comprehension(`ListComp`,t,e.line);return this.expect(`OP`,`)`,`')'`),n}if(!this.isOp(`,`))return this.expect(`OP`,`)`,`')'`),t.type===`Starred`?this.fail(`a starred expression can't be used here`):t;let n=[t];for(;this.accept(`OP`,`,`)&&!this.isOp(`)`);)n.push(this.starOr(()=>this.test()));return this.expect(`OP`,`)`,`')'`),{type:`Tuple`,line:e.line,elements:n}}if(e.value===`[`){this.next();let t=[];if(!this.isOp(`]`)){let n=this.starOr(()=>this.test());if(this.isKw(`for`)){let t=this.comprehension(`ListComp`,n,e.line);return this.expect(`OP`,`]`,`']'`),t}for(t.push(n);this.accept(`OP`,`,`)&&!this.isOp(`]`);)t.push(this.starOr(()=>this.test()))}return this.expect(`OP`,`]`,`']'`),{type:`List`,line:e.line,elements:t}}if(e.value===`{`){this.next();let t=[],n=[];if(this.accept(`OP`,`}`))return{type:`Dict`,line:e.line,keys:t,values:n};if(this.accept(`OP`,`**`))t.push(null),n.push(this.bitOr());else{let r=this.test();this.isOp(`:`)||this.fail(`sets are not supported in studio scripts; use a list`),this.next();let i=this.test();if(this.isKw(`for`)){let t=this.comprehension(`DictComp`,r,e.line,i);return this.expect(`OP`,`}`,`'}'`),t}t.push(r),n.push(i)}for(;this.accept(`OP`,`,`)&&!this.isOp(`}`);)this.accept(`OP`,`**`)?(t.push(null),n.push(this.bitOr())):(t.push(this.test()),this.expect(`OP`,`:`,`':'`),n.push(this.test()));return this.expect(`OP`,`}`,`'}'`),{type:`Dict`,line:e.line,keys:t,values:n}}}let t=e.type===`NEWLINE`?`the end of the line`:e.type===`EOF`?`the end of the script`:e.type===`INDENT`?`an unexpected indent`:e.type===`DEDENT`?`the end of the block`:`'${e.value}'`;this.fail(`expected a value but found ${t}`)}fString(t){let n=[];for(let[r,i]of t.parts??[[t.type,t.value]]){if(r===`STRING`){n.push(i);continue}let a=0,o=``;for(;a<i.length;){let r=i[a];if(r===`{`&&i[a+1]===`{`){o+=`{`,a+=2;continue}if(r===`}`&&i[a+1]===`}`){o+=`}`,a+=2;continue}if(r===`}`)throw new z(`SyntaxError`,`f-string: single '}' is not allowed`,t.line);if(r!==`{`){o+=r,a++;continue}o&&=(n.push(o),``);let s=0,c=a+1,l=null;for(;c<i.length;c++){let e=i[c];if(l)e===l&&(l=null);else if(e===`"`||e===`'`)l=e;else if(`([{`.includes(e))s++;else if(`)]`.includes(e)||e===`}`&&s>0)s--;else if(s===0&&(e===`}`||e===`:`||e===`!`&&i[c+1]!==`=`))break}let u=i.slice(a+1,c);if(!u.trim())throw new z(`SyntaxError`,`f-string: empty expression`,t.line);let d=null,f=``;if(i[c]===`!`&&(d=i[c+1],c+=2),i[c]===`:`){let e=c+1,t=0;for(;e<i.length;e++)if(i[e]===`{`)t++;else if(i[e]===`}`){if(!t)break;t--}f=i.slice(c+1,e),c=e}if(i[c]!==`}`)throw new z(`SyntaxError`,`f-string: expected '}'`,t.line);let p=/=\s*$/.test(u)&&!/[=!<>]=\s*$/.test(u),m=p?u.replace(/=\s*$/,``):u,h=new e(tp(`(${m})`).map(e=>({...e,line:t.line}))).test();p&&n.push(u),n.push({value:h,conversion:d??(p&&!f?`r`:null),spec:f}),a=c+1}o&&n.push(o)}return{type:`FString`,line:t.line,parts:n}}};function rp(e){return new np(tp(e)).program()}var ip=class e{constructor(e=[]){this.map=new Map;for(let[t,n]of e)this.set(t,n)}static key(t){if(typeof t==`string`)return`s`+t;if(typeof t==`number`)return`n`+t;if(typeof t==`boolean`)return`n`+Number(t);if(t===null)return`None`;if(fp(t))return`t(`+t.map(e.key).join(`,`)+`)`;throw new z(`TypeError`,`unhashable type: '${mp(t)}'`)}get(t){return this.map.get(e.key(t))?.[1]}has(t){return this.map.has(e.key(t))}set(t,n){let r=e.key(t),i=this.map.get(r);this.map.set(r,[i?i[0]:t,n])}delete(t){return this.map.delete(e.key(t))}keys(){return[...this.map.values()].map(e=>e[0])}values(){return[...this.map.values()].map(e=>e[1])}entries(){return[...this.map.values()]}get size(){return this.map.size}},ap=class{constructor(e,t,n){if(n===0)throw new z(`ValueError`,`range() step must not be zero`);Object.assign(this,{start:e,stop:t,step:n})}get length(){return Math.max(0,Math.ceil((this.stop-this.start)/this.step))}at(e){return this.start+e*this.step}*[Symbol.iterator](){for(let e=0,t=this.length;e<t;e++)yield this.at(e)}},op=class{constructor(e,t,n,r){Object.assign(this,{name:e,fn:n,doc:r}),this.params=t.map(sp)}};function sp(e){if(e.startsWith(`**`))return{name:e.slice(2),kind:`kwargs`};if(e===`*`)return{name:`*`,kind:`marker`};if(e.startsWith(`*`))return{name:e.slice(1),kind:`varargs`};let t=e.endsWith(`=`);return{name:t?e.slice(0,-1):e,kind:`normal`,optional:t}}var B=(e,t,n,r)=>new op(e,t,n,r),cp=class{constructor(e,t,n,r,i,a=!1){Object.assign(this,{name:e,params:t,body:n,scope:r,interpreter:i,isLambda:a})}},lp=class{constructor(e,t){this.self=e,this.fn=t}get name(){return this.fn.name}},up=class{constructor(e,t){this.pyTypeName=e,this.members=t}pyRepr(){let e=Object.entries(this.members).filter(([,e])=>!(e instanceof op));return e.length&&this.pyTypeName!==`module`?`${this.pyTypeName}(${e.map(([e,t])=>`${e}=${vp(t)}`).join(`, `)})`:`<${this.pyTypeName}>`}},dp=class{pyRepr(){return`<${this.constructor.pyTypeName??`object`}>`}},fp=e=>Array.isArray(e)&&Object.isFrozen(e),pp=e=>Object.freeze([...e]);function mp(e){return e==null?`NoneType`:typeof e==`boolean`?`bool`:typeof e==`number`?Number.isInteger(e)?`int`:`float`:typeof e==`string`?`str`:fp(e)?`tuple`:Array.isArray(e)?`list`:e instanceof ip?`dict`:e instanceof ap?`range`:e instanceof cp||e instanceof op||e instanceof lp?`function`:e instanceof up?e.pyTypeName:e instanceof dp?e.constructor.pyTypeName??`object`:e instanceof hp?e.type:`object`}var hp=class{constructor(e,t){this.type=e,this.message=t}};function gp(e){return Number.isNaN(e)?`nan`:e===1/0?`inf`:e===-1/0?`-inf`:Object.is(e,-0)?`-0`:String(e).replace(/e([+-])(\d)$/,`e$10$2`)}function _p(e){return typeof e==`string`?e:vp(e)}function vp(e,t=new Set){if(e==null)return`None`;if(e===!0)return`True`;if(e===!1)return`False`;if(typeof e==`number`)return gp(e);if(typeof e==`string`){let t=e.includes(`'`)&&!e.includes(`"`)?`"`:`'`;return t+e.replace(/\\/g,`\\\\`).replace(/\n/g,`\\n`).replace(/\t/g,`\\t`).replace(/\r/g,`\\r`).replaceAll(t,`\\`+t)+t}if(t.has(e))return Array.isArray(e)?`[...]`:`{...}`;if(Array.isArray(e)){t.add(e);let n=e.map(e=>vp(e,t)).join(`, `);return t.delete(e),fp(e)?`(${n}${e.length===1?`,`:``})`:`[${n}]`}if(e instanceof ip){t.add(e);let n=e.entries().map(([e,n])=>`${vp(e,t)}: ${vp(n,t)}`).join(`, `);return t.delete(e),`{${n}}`}return e instanceof ap?e.step===1?`range(${e.start}, ${e.stop})`:`range(${e.start}, ${e.stop}, ${e.step})`:e instanceof cp?`<function ${e.name}>`:e instanceof op?`<built-in function ${e.name}>`:e instanceof lp?`<method ${e.name}>`:e instanceof up||e instanceof dp?e.pyRepr():e instanceof hp?`${e.type}(${vp(e.message)})`:`<object>`}function yp(e){return e==null||e===!1||e===0||e===``?!1:Array.isArray(e)?e.length>0:e instanceof ip?e.size>0:e instanceof ap?e.length>0:!0}function bp(e,t){return e===t?!0:(typeof e==`number`||typeof e==`boolean`)&&(typeof t==`number`||typeof t==`boolean`)?Number(e)===Number(t):Array.isArray(e)&&Array.isArray(t)?fp(e)===fp(t)&&e.length===t.length&&e.every((e,n)=>bp(e,t[n])):e instanceof ip&&t instanceof ip?e.size===t.size&&e.entries().every(([e,n])=>t.has(e)&&bp(n,t.get(e))):e===void 0?t===null:t===void 0&&e===null}function xp(e,t,n){let r=e=>typeof e==`number`||typeof e==`boolean`;if(r(e)&&r(t))return Number(e)-Number(t);if(typeof e==`string`&&typeof t==`string`)return e<t?-1:+(e>t);if(Array.isArray(e)&&Array.isArray(t)&&fp(e)===fp(t)){for(let r=0;r<Math.min(e.length,t.length);r++)if(!bp(e[r],t[r]))return xp(e[r],t[r],n);return e.length-t.length}throw new z(`TypeError`,`'${n}' is not supported between '${mp(e)}' and '${mp(t)}'`)}function Sp(e,t){if(typeof e==`number`)return e;if(typeof e==`boolean`)return Number(e);throw new z(`TypeError`,`unsupported operand for ${t}: '${mp(e)}'`)}function Cp(e,t,n){let r=e=>typeof e==`number`||typeof e==`boolean`;if(e===`+`){if(r(t)&&r(n))return Number(t)+Number(n);if(typeof t==`string`&&typeof n==`string`)return t+n;if(Array.isArray(t)&&Array.isArray(n)&&fp(t)===fp(n))return fp(t)?pp([...t,...n]):[...t,...n];if(typeof t==`string`||typeof n==`string`)throw new z(`TypeError`,`can only join str to str, not '${mp(typeof t==`string`?n:t)}' (use str() or an f-string)`)}if(e===`*`){if(r(t)&&r(n))return Number(t)*Number(n);let[e,i]=r(t)?[n,t]:[t,n];if(r(i)&&(typeof e==`string`||Array.isArray(e))){if(!Number.isInteger(Number(i)))throw new z(`TypeError`,`can't multiply a sequence by a non-whole number`);let t=Math.max(0,Number(i));if(typeof e==`string`)return e.repeat(t);let n=[];for(let r=0;r<t;r++)n.push(...e);return fp(e)?pp(n):n}}if(r(t)&&r(n)){let r=Number(t),i=Number(n);switch(e){case`-`:return r-i;case`/`:if(i===0)throw new z(`ZeroDivisionError`,`division by zero`);return r/i;case`//`:if(i===0)throw new z(`ZeroDivisionError`,`division by zero`);return Math.floor(r/i);case`%`:if(i===0)throw new z(`ZeroDivisionError`,`modulo by zero`);return r-i*Math.floor(r/i);case`**`:if(r===0&&i<0)throw new z(`ZeroDivisionError`,`0 cannot be raised to a negative power`);return r**i;case`&`:case`|`:case`^`:if(!Number.isInteger(r)||!Number.isInteger(i))break;return e===`&`?r&i:e===`|`?r|i:r^i}}if(e===`%`&&typeof t==`string`)return wp(t,n);if(t instanceof ip&&n instanceof ip&&e===`|`)return new ip([...t.entries(),...n.entries()]);for(let[r,i,a]of[[t,n,!1],[n,t,!0]])if(r instanceof dp&&typeof r.pyBinary==`function`){let t=r.pyBinary(e,i,a);if(t!==void 0)return t}throw new z(`TypeError`,`unsupported operand types for ${e}: '${mp(t)}' and '${mp(n)}'`)}function wp(e,t){let n=fp(t)?[...t]:[t],r=0,i=e.replace(/%([-+ 0#]*)(\d*)(?:\.(\d+))?([sdifgerx%])/g,(e,t,i,a,o)=>{if(o===`%`)return`%`;if(r>=n.length)throw new z(`TypeError`,`not enough arguments for format string`);let s=`${t.includes(`-`)?`<`:``}${t.includes(`+`)?`+`:``}${t.includes(`0`)?`0`:``}${i}${a?`.`+a:``}${o===`i`?`d`:o===`s`||o===`r`?``:o}`,c=n[r++];return Tp(o===`r`?vp(c):o===`s`?_p(c):c,s)});if(r<n.length)throw new z(`TypeError`,`not all arguments converted during string formatting`);return i}function Tp(e,t){if(!t)return _p(e);let n=/^(?:(.)?([<>^=]))?([+\- ])?(#)?(0)?(\d+)?([,_])?(?:\.(\d+))?([bcdeEfFgGnosxX%])?$/.exec(t);if(!n)throw new z(`ValueError`,`invalid format spec '${t}'`);let[,r,i,a=`-`,,o,s,c,l,u]=n,d;if(typeof e==`number`||typeof e==`boolean`){let t=Number(e),n=l===void 0?void 0:Number(l),f=t<0||Object.is(t,-0);switch(t=Math.abs(t),u){case`f`:case`F`:d=t.toFixed(n??6);break;case`e`:case`E`:d=t.toExponential(n??6).replace(/e([+-])(\d)$/,`e$10$2`);break;case`%`:d=(t*100).toFixed(n??6)+`%`;break;case`d`:case`n`:if(!Number.isInteger(t))throw new z(`ValueError`,`format code 'd' needs a whole number`);d=String(t);break;case`x`:case`X`:d=t.toString(16),u===`X`&&(d=d.toUpperCase());break;case`b`:d=t.toString(2);break;case`o`:d=t.toString(8);break;default:d=n===void 0?gp(t):String(Number(t.toPrecision(Math.max(1,n))))}if(c){let[e,t]=d.split(`.`);d=e.replace(/\B(?=(\d{3})+(?!\d))/g,c)+(t===void 0?``:`.`+t)}let p=f&&t!==0||f?`-`:a===`+`?`+`:a===` `?` `:``;o&&!i&&(r=`0`,i=`=`),i??=`>`;let m=Number(s??0);if(i===`=`)return p+d.padStart(Math.max(0,m-p.length),r??` `);d=p+d}else d=_p(e),l!==void 0&&(d=d.slice(0,Number(l))),i??=`<`;let f=Number(s??0),p=Math.max(0,f-d.length),m=r??` `;return i===`<`?d+m.repeat(p):i===`^`?m.repeat(Math.floor(p/2))+d+m.repeat(Math.ceil(p/2)):m.repeat(p)+d}function Ep(e,t){let n=null,r=1/0;for(let i of t){if(i.startsWith(`_`))continue;let t=Dp(e.toLowerCase(),i.toLowerCase());t<r&&(n=i,r=t)}return n&&r<=Math.max(1,Math.floor(e.length/3))?`. Did you mean '${n}'?`:``}function Dp(e,t){let n=Array.from({length:t.length+1},(e,t)=>t);for(let r=1;r<=e.length;r++){let i=n[0];n[0]=r;for(let a=1;a<=t.length;a++){let o=n[a];n[a]=Math.min(n[a]+1,n[a-1]+1,i+(e[r-1]===t[a-1]?0:1)),i=o}}return n[t.length]}var Op=class{constructor(e=null,t=!1){this.vars=new Map,this.parent=e,this.isFunction=t,this.globals=null}},kp=class{},Ap=class{},jp=class{constructor(e){this.value=e}};function Mp(e,t,n){if(typeof t==`boolean`&&(t=Number(t)),typeof t!=`number`||!Number.isInteger(t))throw new z(`TypeError`,`${mp(e)} indices must be whole numbers, not ${mp(t)}`);let r=t<0?t+n:t;if(r<0||r>=n)throw new z(`IndexError`,`${mp(e)} index out of range`);return r}function Np(e,t,n,r){if(r??=1,r===0)throw new z(`ValueError`,`slice step cannot be zero`);let i=(t,n,r,i)=>{if(t==null)return n;let a=t<0?t+e:t;return Math.min(Math.max(a,r),i)},a=r>0?i(t,0,0,e):i(t,e-1,-1,e-1),o=r>0?i(n,e,0,e):i(n,-1,-1,e-1),s=[];for(let e=a;r>0?e<o:e>o;e+=r)s.push(e);return s}var Pp=class{constructor({globals:e={},modules:t={},print:n=()=>{},maxSteps:r=5e6,yieldEvery:i=2e4}={}){this.builtins=new Map(Object.entries({...Bp(this),...e})),this.modules={math:Jp(),random:Yp(),...t},this.print=n,this.maxSteps=r,this.yieldEvery=i,this.steps=0,this.depth=0,this.stopped=!1}stop(){this.stopped=!0}async run(e){let t=rp(e),n=new Op;this.globalScope=n;try{await this.execBlock(t,n)}catch(e){throw e instanceof jp?new z(`SyntaxError`,`'return' outside a function`,this.line):e instanceof kp||e instanceof Ap?new z(`SyntaxError`,`'break' or 'continue' outside a loop`,this.line):this.wrap(e)}return n}wrap(e){return e instanceof z?(e.line??=this.line,e):e instanceof RangeError&&/call stack/i.test(e.message)?new z(`RecursionError`,`too many nested calls`,this.line):new z(e?.scriptType??`StudioError`,e?.message??String(e),this.line)}async tick(e){if(this.line=e.line??this.line,++this.steps>this.maxSteps)throw new z(`TimeoutError`,`the script ran more than ${this.maxSteps.toLocaleString(`en-US`)} steps. Is a loop endless?`,this.line);if(this.steps%this.yieldEvery===0&&await new Promise(e=>setTimeout(e,0)),this.stopped)throw new z(`Stopped`,`the script was stopped`,this.line)}async execBlock(e,t){for(let n of e)await this.exec(n,t)}async exec(e,t){await this.tick(e);try{return await this.execNode(e,t)}catch(t){throw t instanceof z&&t.line===void 0&&(t.line=e.line),t}}async execNode(e,t){switch(e.type){case`Expr`:await this.eval(e.value,t);return;case`Assign`:{let n=await this.eval(e.value,t);for(let r of e.targets)await this.assign(r,n,t);return}case`AugAssign`:{let n=e.target;if(n.type===`Name`){let r=Cp(e.op,this.lookup(n.id,t,n),await this.eval(e.value,t));this.store(n.id,r,t)}else if(n.type===`Attribute`){let r=await this.eval(n.value,t),i=Cp(e.op,this.getAttribute(r,n.attr),await this.eval(e.value,t));this.setAttribute(r,n.attr,i)}else{let r=await this.eval(n.value,t),i=await this.eval(n.index,t),a=Cp(e.op,this.getItem(r,i),await this.eval(e.value,t));this.setItem(r,i,a)}return}case`If`:yp(await this.eval(e.test,t))?await this.execBlock(e.body,t):await this.execBlock(e.orelse,t);return;case`While`:for(;yp(await this.eval(e.test,t));){await this.tick(e);try{await this.execBlock(e.body,t)}catch(e){if(e instanceof kp)return;if(e instanceof Ap)continue;throw e}}await this.execBlock(e.orelse,t);return;case`For`:{let n=this.iterate(await this.eval(e.iter,t));for(let r of n){await this.tick(e),await this.assign(e.target,r,t);try{await this.execBlock(e.body,t)}catch(e){if(e instanceof kp)return;if(e instanceof Ap)continue;throw e}}await this.execBlock(e.orelse,t);return}case`FunctionDef`:{let n=await this.evalParams(e.params,t);this.store(e.name,new cp(e.name,n,e.body,t,this),t);return}case`Return`:throw new jp(e.value?await this.eval(e.value,t):null);case`Break`:throw new kp;case`Continue`:throw new Ap;case`Pass`:return;case`Global`:if(!t.isFunction)return;t.globals??=new Set;for(let n of e.names)t.globals.add(n);return;case`Assert`:if(!yp(await this.eval(e.test,t)))throw new z(`AssertionError`,e.message?_p(await this.eval(e.message,t)):`assertion failed`,e.line);return;case`Raise`:{let n=e.value?await this.eval(e.value,t):new hp(`Exception`,`raised`);throw n instanceof hp?new z(n.type,n.message,e.line):n instanceof op&&n.exception?new z(n.name,``,e.line):new z(`TypeError`,`raise needs an error, for example raise ValueError("too thin")`,e.line)}case`Import`:for(let{name:n,alias:r}of e.modules){let e=this.module(n);this.store(r??n,e,t)}return;case`ImportFrom`:{let n=this.module(e.module);for(let{name:r,alias:i}of e.names)if(r===`*`)for(let[e,r]of Object.entries(n.members))this.store(e,r,t);else{if(!Object.hasOwn(n.members,r))throw new z(`ImportError`,`cannot import name '${r}' from '${e.module}'${Ep(r,Object.keys(n.members))}`);this.store(i??r,n.members[r],t)}return}}throw new z(`SyntaxError`,`unsupported statement ${e.type}`)}module(e){let t=this.modules[e];if(!t)throw new z(`ImportError`,`no module named '${e}'. Studio scripts can import ${Object.keys(this.modules).map(e=>`'${e}'`).join(`, `)}`);return t}async evalParams(e,t){let n=[];for(let r of e)n.push({...r,default:r.default?await this.eval(r.default,t):void 0,hasDefault:!!r.default});return n}lookup(e,t,n){for(let r=t;r;r=r.parent){if(r.globals?.has(e))return this.lookup(e,this.globalScope,n);if(r.vars.has(e))return r.vars.get(e)}if(this.builtins.has(e))return this.builtins.get(e);let r=new Set(this.builtins.keys());for(let e=t;e;e=e.parent)for(let t of e.vars.keys())r.add(t);throw new z(`NameError`,`name '${e}' is not defined${Ep(e,r)}`,n?.line)}store(e,t,n){n.globals?.has(e)?this.globalScope.vars.set(e,t):n.vars.set(e,t)}async assign(e,t,n){switch(e.type){case`Name`:this.store(e.id,t,n);return;case`Attribute`:this.setAttribute(await this.eval(e.value,n),e.attr,t);return;case`Subscript`:this.setItem(await this.eval(e.value,n),await this.eval(e.index,n),t);return;case`Tuple`:case`List`:{let r=[...this.iterate(t)],i=e.elements.findIndex(e=>e.type===`Starred`);if(i<0){if(r.length!==e.elements.length)throw new z(`ValueError`,`expected ${e.elements.length} values to unpack but got ${r.length}`);for(let t=0;t<r.length;t++)await this.assign(e.elements[t],r[t],n);return}let a=e.elements.length-i-1;if(r.length<e.elements.length-1)throw new z(`ValueError`,`not enough values to unpack`);for(let t=0;t<i;t++)await this.assign(e.elements[t],r[t],n);await this.assign(e.elements[i].value,r.slice(i,r.length-a),n);for(let t=0;t<a;t++)await this.assign(e.elements[i+1+t],r[r.length-a+t],n);return}}throw new z(`SyntaxError`,`cannot assign to this expression`)}iterate(e){if(typeof e==`string`||Array.isArray(e))return[...e];if(e instanceof ap)return e;if(e instanceof ip)return e.keys();throw new z(`TypeError`,`'${mp(e)}' object is not iterable`)}async eval(e,t){switch(await this.tick(e),e.type){case`Constant`:return e.value;case`Name`:return this.lookup(e.id,t,e);case`FString`:{let n=``;for(let r of e.parts){if(typeof r==`string`){n+=r;continue}let e=await this.eval(r.value,t);r.conversion===`r`?e=vp(e):r.conversion===`s`&&(e=_p(e));let i=r.spec.includes(`{`)?await this.eval(new np(tp(`f${JSON.stringify(r.spec)}`)).atom(),t):r.spec;n+=Tp(e,i)}return n}case`List`:return this.evalElements(e.elements,t);case`Tuple`:return pp(await this.evalElements(e.elements,t));case`Dict`:{let n=new ip;for(let r=0;r<e.keys.length;r++)if(e.keys[r]===null){let i=await this.eval(e.values[r],t);if(!(i instanceof ip))throw new z(`TypeError`,`'${mp(i)}' object is not a mapping`);for(let[e,t]of i.entries())n.set(e,t)}else n.set(await this.eval(e.keys[r],t),await this.eval(e.values[r],t));return n}case`ListComp`:case`DictComp`:{let n=e.type===`ListComp`?[]:new ip,r=new Op(t,t.isFunction);r.globals=t.globals;let i=async a=>{if(a===e.generators.length){e.type===`ListComp`?n.push(await this.eval(e.element,r)):n.set(await this.eval(e.element,r),await this.eval(e.value,r));return}let o=e.generators[a];for(let n of this.iterate(await this.eval(o.iter,a?r:t))){await this.tick(e),await this.assign(o.target,n,r);let t=!0;for(let e of o.ifs)if(!yp(await this.eval(e,r))){t=!1;break}t&&await i(a+1)}};return await i(0),n}case`BoolOp`:{let n=await this.eval(e.left,t);return e.op===`and`?yp(n)?this.eval(e.right,t):n:yp(n)?n:this.eval(e.right,t)}case`UnaryOp`:{let n=await this.eval(e.operand,t);if(e.op===`not`)return!yp(n);if(n instanceof dp&&typeof n.pyUnary==`function`){let t=n.pyUnary(e.op);if(t!==void 0)return t}if(e.op===`-`)return-Sp(n,`unary -`);if(e.op===`+`)return+Sp(n,`unary +`);if(e.op===`~`)return~Sp(n,`~`);break}case`BinOp`:return Cp(e.op,await this.eval(e.left,t),await this.eval(e.right,t));case`Compare`:{let n=await this.eval(e.left,t);for(let r=0;r<e.ops.length;r++){let i=await this.eval(e.comparators[r],t);if(!this.compareOp(e.ops[r],n,i))return!1;n=i}return!0}case`IfExp`:return yp(await this.eval(e.test,t))?this.eval(e.body,t):this.eval(e.orelse,t);case`Lambda`:return new cp(`<lambda>`,await this.evalParams(e.params,t),e.body,t,this,!0);case`Attribute`:return this.getAttribute(await this.eval(e.value,t),e.attr);case`Subscript`:{let n=await this.eval(e.value,t);if(e.index.type===`Slice`){let r=e.index,i=async e=>{if(!e)return null;let n=await this.eval(e,t);if(n===null)return null;if(typeof n!=`number`||!Number.isInteger(n))throw new z(`TypeError`,`slice indices must be whole numbers or None`);return n};return this.getSlice(n,await i(r.lower),await i(r.upper),await i(r.step))}return this.getItem(n,await this.eval(e.index,t))}case`Call`:{let n=await this.eval(e.func,t),r=[];for(let n of e.args)n.type===`Starred`?r.push(...this.iterate(await this.eval(n.value,t))):r.push(await this.eval(n,t));let i=Object.create(null);for(let n of e.keywords){if(n.name){i[n.name]=await this.eval(n.value,t);continue}let e=await this.eval(n.value,t);if(!(e instanceof ip))throw new z(`TypeError`,`argument after ** must be a dict`);for(let[t,n]of e.entries()){if(typeof t!=`string`)throw new z(`TypeError`,`keywords must be strings`);if(t in i)throw new z(`TypeError`,`got multiple values for keyword argument '${t}'`);i[t]=n}}return this.call(n,r,i,e)}case`Starred`:throw new z(`SyntaxError`,`a starred expression can't be used here`);case`Slice`:throw new z(`SyntaxError`,`a slice can only be used inside [ ]`)}throw new z(`SyntaxError`,`unsupported expression ${e.type}`)}async evalElements(e,t){let n=[];for(let r of e)r.type===`Starred`?n.push(...this.iterate(await this.eval(r.value,t))):n.push(await this.eval(r,t));return n}compareOp(e,t,n){switch(e){case`==`:return bp(t,n);case`!=`:return!bp(t,n);case`<`:return xp(t,n,e)<0;case`>`:return xp(t,n,e)>0;case`<=`:return xp(t,n,e)<=0;case`>=`:return xp(t,n,e)>=0;case`is`:return t===n||t==null&&n==null;case`is not`:return!(t===n||t==null&&n==null);case`in`:case`not in`:{let r;if(typeof n==`string`){if(typeof t!=`string`)throw new z(`TypeError`,`'in <string>' needs a string on the left`);r=n.includes(t)}else if(n instanceof ip)r=n.has(t);else if(n instanceof ap)r=typeof t==`number`&&[...n].includes(t);else if(Array.isArray(n))r=n.some(e=>bp(e,t));else throw new z(`TypeError`,`argument of type '${mp(n)}' is not iterable`);return e===`in`?r:!r}}return!1}getItem(e,t){if(typeof e==`string`||Array.isArray(e))return e[Mp(e,t,e.length)];if(e instanceof ap)return e.at(Mp(e,t,e.length));if(e instanceof ip){if(!e.has(t))throw new z(`KeyError`,vp(t));return e.get(t)}throw new z(`TypeError`,`'${mp(e)}' object is not subscriptable`)}getSlice(e,t,n,r){if(typeof e==`string`)return Np(e.length,t,n,r).map(t=>e[t]).join(``);if(Array.isArray(e)){let i=Np(e.length,t,n,r).map(t=>e[t]);return fp(e)?pp(i):i}if(e instanceof ap)return Np(e.length,t,n,r).map(t=>e.at(t));throw new z(`TypeError`,`'${mp(e)}' object is not subscriptable`)}setItem(e,t,n){if(Array.isArray(e)&&!fp(e))e[Mp(e,t,e.length)]=n;else if(e instanceof ip)e.set(t,n);else throw new z(`TypeError`,`'${mp(e)}' object does not support item assignment`)}getAttribute(e,t){if(t.startsWith(`_`))throw new z(`AttributeError`,`'${mp(e)}' object has no attribute '${t}'`);if(e instanceof up){if(Object.hasOwn(e.members,t))return e.members[t];throw new z(`AttributeError`,`'${e.pyTypeName}' has no attribute '${t}'${Ep(t,Object.keys(e.members))}`)}if(e instanceof dp){let n=e[`py_${t}`];if(typeof n==`function`)return new op(t,e.constructor.pyParams?.[t]??[`*args`,`**kwargs`],t=>n.call(e,t));if(e.constructor.pyAttributes?.includes(t))return e[t];let r=[...e.constructor.pyAttributes??[],...Object.keys(e.constructor.pyParams??{})];throw new z(`AttributeError`,`'${mp(e)}' object has no attribute '${t}'${Ep(t,r)}`)}let n=typeof e==`string`?Hp:fp(e)?Gp:Array.isArray(e)?Kp:e instanceof ip?qp:null;if(n&&Object.hasOwn(n,t))return new lp(e,n[t]);throw new z(`AttributeError`,`'${mp(e)}' object has no attribute '${t}'${n?Ep(t,Object.keys(n)):``}`)}setAttribute(e,t){throw new z(`AttributeError`,`can't set attribute '${t}' on '${mp(e)}' (use its methods instead)`)}async call(e,t,n,r){if(e instanceof lp)return e.fn(e.self,t,n,this);if(e instanceof op){let r=Fp(e.name,e.params,t,n);return e.fn(r,this)}if(e instanceof cp){if(++this.depth>200)throw this.depth=0,new z(`RecursionError`,`maximum function nesting reached (200 calls deep)`);try{let r=Fp(e.name,e.params,t,n),i=new Op(e.scope,!0);for(let[e,t]of Object.entries(r))i.vars.set(e,t);if(e.isLambda)return await this.eval(e.body,i);let a=this.line;try{await this.execBlock(e.body,i)}catch(e){if(e instanceof jp)return e.value;throw e instanceof kp||e instanceof Ap?new z(`SyntaxError`,`'break' or 'continue' outside a loop`):e}finally{this.line=a}return null}finally{this.depth--}}throw new z(`TypeError`,`'${mp(e)}' object is not callable`,r?.line)}callValue(e,...t){return this.call(e,t,Object.create(null))}};function Fp(e,t,n,r){let i=Object.create(null),a=0,o={...r},s=e===`<lambda>`?`lambda`:`${e}()`,c=!0;for(let e of t)if(e.kind===`marker`)c=!1;else if(e.kind===`varargs`)i[e.name]=pp(n.slice(a)),a=n.length,c=!1;else if(e.kind===`kwargs`){i[e.name]=new ip(Object.entries(o));for(let e of Object.keys(o))delete o[e]}else if(c&&e.kind===`normal`&&a<n.length){if(e.name in o)throw new z(`TypeError`,`${s} got multiple values for argument '${e.name}'`);i[e.name]=n[a++]}else if(e.name in o)i[e.name]=o[e.name],delete o[e.name];else if(e.hasDefault)i[e.name]=e.default;else if(e.optional)i[e.name]=void 0;else throw new z(`TypeError`,`${s} is missing the argument '${e.name}'`);if(a<n.length){let e=t.filter(e=>e.kind===`normal`).length;throw new z(`TypeError`,`${s} takes ${e} positional argument${e===1?``:`s`} but ${n.length} were given`)}let l=Object.keys(o);if(l.length)throw new z(`TypeError`,`${s} got an unexpected keyword argument '${l[0]}'${Ep(l[0],t.map(e=>e.name))}`);return i}var Ip=(e,t)=>{if(typeof e==`boolean`)return Number(e);if(typeof e!=`number`)throw new z(`TypeError`,`${t} must be a number, not ${mp(e)}`);return e};function Lp(e,t=0){let n=10**t,r=e*n,i=Math.round(r),a=Math.abs(r%1)===.5&&i%2!=0?i-1:i;return t?Number((a/n).toFixed(Math.max(0,t))):a}async function Rp(e,t,n,r){let i=[];for(let r of t)i.push([n?await e.callValue(n,r):r,r]);return i.sort((e,t)=>xp(e[0],t[0],`<`)),yp(r)&&i.reverse(),i.map(e=>e[1])}function zp(e){let t=B(e,[`*args`],({args:t})=>new hp(e,t.length?_p(t[0]):``));return t.exception=!0,t}function Bp(e){let t=(t,n)=>B(t,[`*args`,`key=`,`default=`],async({args:r,key:i,default:a})=>{let o=r.length===1?[...e.iterate(r[0])]:[...r];if(!o.length){if(a!==void 0)return a;throw new z(`ValueError`,`${t}() of an empty sequence`)}let s=o[0],c=i?await e.callValue(i,s):s;for(let t of o.slice(1)){let r=i?await e.callValue(i,t):t;n(xp(r,c,`<`))&&(s=t,c=r)}return s});return{print:B(`print`,[`*values`,`sep=`,`end=`],({values:t,sep:n,end:r})=>(e.print(t.map(_p).join(n??` `)+(r??``)),null)),range:B(`range`,[`start`,`stop=`,`step=`],({start:e,stop:t,step:n})=>{t===void 0&&([e,t]=[0,e]);for(let r of[e,t,n??1])if(typeof r!=`number`||!Number.isInteger(r))throw new z(`TypeError`,`range() needs whole numbers (use a list comprehension for steps like 0.5)`);return new ap(e,t,n??1)}),len:B(`len`,[`value`],({value:e})=>{if(typeof e==`string`||Array.isArray(e))return e.length;if(e instanceof ip)return e.size;if(e instanceof ap)return e.length;throw new z(`TypeError`,`object of type '${mp(e)}' has no len()`)}),abs:B(`abs`,[`x`],({x:e})=>e instanceof dp&&typeof e.py_abs==`function`?e.py_abs({}):Math.abs(Ip(e,`abs()`))),round:B(`round`,[`number`,`ndigits=`],({number:e,ndigits:t})=>Lp(Ip(e,`round()`),t??0)),min:t(`min`,e=>e<0),max:t(`max`,e=>e>0),sum:B(`sum`,[`values`,`start=`],({values:t,start:n})=>{let r=n??0;for(let n of e.iterate(t))r=Cp(`+`,r,n);return r}),pow:B(`pow`,[`base`,`exp`],({base:e,exp:t})=>Cp(`**`,e,t)),divmod:B(`divmod`,[`a`,`b`],({a:e,b:t})=>pp([Cp(`//`,e,t),Cp(`%`,e,t)])),int:B(`int`,[`value=`],({value:e})=>{if(e===void 0)return 0;if(typeof e==`string`){let t=e.trim().replaceAll(`_`,``);if(!/^[+-]?\d+$/.test(t))throw new z(`ValueError`,`invalid whole number: ${vp(e)}`);return Number(t)}return Math.trunc(Ip(e,`int()`))}),float:B(`float`,[`value=`],({value:e})=>{if(e===void 0)return 0;if(typeof e==`string`){let t=e.trim().toLowerCase(),n={inf:1/0,"+inf":1/0,"-inf":-1/0,infinity:1/0,nan:NaN};if(t in n)return n[t];let r=Number(t);if(!t||Number.isNaN(r))throw new z(`ValueError`,`could not convert to a number: ${vp(e)}`);return r}return Ip(e,`float()`)}),str:B(`str`,[`value=`],({value:e})=>e===void 0?``:_p(e)),repr:B(`repr`,[`value`],({value:e})=>vp(e)),bool:B(`bool`,[`value=`],({value:e})=>e!==void 0&&yp(e)),list:B(`list`,[`values=`],({values:t})=>t===void 0?[]:[...e.iterate(t)]),tuple:B(`tuple`,[`values=`],({values:t})=>pp(t===void 0?[]:e.iterate(t))),dict:B(`dict`,[`pairs=`,`**entries`],({pairs:t,entries:n})=>{let r=new ip;if(t instanceof ip)for(let[e,n]of t.entries())r.set(e,n);else if(t!==void 0)for(let n of e.iterate(t)){let t=[...e.iterate(n)];if(t.length!==2)throw new z(`ValueError`,`dict() needs pairs of (key, value)`);r.set(t[0],t[1])}for(let[e,t]of n.entries())r.set(e,t);return r}),enumerate:B(`enumerate`,[`values`,`start=`],({values:t,start:n})=>[...e.iterate(t)].map((e,t)=>pp([t+(n??0),e]))),zip:B(`zip`,[`*iterables`],({iterables:t})=>{let n=t.map(t=>[...e.iterate(t)]),r=n.length?Math.min(...n.map(e=>e.length)):0;return Array.from({length:r},(e,t)=>pp(n.map(e=>e[t])))}),sorted:B(`sorted`,[`values`,`key=`,`reverse=`],({values:t,key:n,reverse:r})=>Rp(e,[...e.iterate(t)],n,r)),reversed:B(`reversed`,[`values`],({values:t})=>[...e.iterate(t)].reverse()),any:B(`any`,[`values`],({values:t})=>[...e.iterate(t)].some(yp)),all:B(`all`,[`values`],({values:t})=>[...e.iterate(t)].every(yp)),map:B(`map`,[`function`,`*iterables`],async({function:t,iterables:n})=>{let r=n.map(t=>[...e.iterate(t)]),i=Math.min(...r.map(e=>e.length)),a=[];for(let n=0;n<i;n++)a.push(await e.call(t,r.map(e=>e[n]),Object.create(null)));return a}),filter:B(`filter`,[`function`,`values`],async({function:t,values:n})=>{let r=[];for(let i of e.iterate(n))yp(t===null?i:await e.callValue(t,i))&&r.push(i);return r}),isinstance:B(`isinstance`,[`value`,`types`],({value:e,types:t})=>{let n=fp(t)?t:[t],r=mp(e);return n.some(e=>e instanceof op&&(e.name===r||e.name===`float`&&r===`int`))}),type:B(`type`,[`value`],({value:e})=>mp(e)),Exception:zp(`Exception`),ValueError:zp(`ValueError`),TypeError:zp(`TypeError`),RuntimeError:zp(`RuntimeError`)}}var Vp=(e,t,n)=>(r,i,a,o)=>n(r,Fp(e,t.map(sp),i,a),o),Hp={upper:Vp(`upper`,[],e=>e.toUpperCase()),lower:Vp(`lower`,[],e=>e.toLowerCase()),title:Vp(`title`,[],e=>e.replace(/\w\S*/g,e=>e[0].toUpperCase()+e.slice(1).toLowerCase())),capitalize:Vp(`capitalize`,[],e=>e.charAt(0).toUpperCase()+e.slice(1).toLowerCase()),strip:Vp(`strip`,[`chars=`],(e,{chars:t})=>t==null?e.trim():Up(e,t,!0,!0)),lstrip:Vp(`lstrip`,[`chars=`],(e,{chars:t})=>t==null?e.trimStart():Up(e,t,!0,!1)),rstrip:Vp(`rstrip`,[`chars=`],(e,{chars:t})=>t==null?e.trimEnd():Up(e,t,!1,!0)),split:Vp(`split`,[`sep=`,`maxsplit=`],(e,{sep:t,maxsplit:n})=>{let r=t==null?e.trim().split(/\s+/).filter(Boolean):e.split(t);if(n!==void 0&&n>=0&&r.length>n+1){let e=t??` `;r=[...r.slice(0,n),r.slice(n).join(e)]}return r}),join:Vp(`join`,[`values`],(e,{values:t},n)=>[...n.iterate(t)].map(e=>{if(typeof e!=`string`)throw new z(`TypeError`,`join() needs strings, found ${mp(e)}`);return e}).join(e)),replace:Vp(`replace`,[`old`,`new`],(e,{old:t,new:n})=>e.split(t).join(n)),startswith:Vp(`startswith`,[`prefix`],(e,{prefix:t})=>(fp(t)?t:[t]).some(t=>e.startsWith(t))),endswith:Vp(`endswith`,[`suffix`],(e,{suffix:t})=>(fp(t)?t:[t]).some(t=>e.endsWith(t))),find:Vp(`find`,[`sub`],(e,{sub:t})=>e.indexOf(t)),count:Vp(`count`,[`sub`],(e,{sub:t})=>t?e.split(t).length-1:e.length+1),format:Vp(`format`,[`*args`,`**kwargs`],(e,{args:t,kwargs:n})=>{let r=0;return e.replace(/\{\{|\}\}|\{([^{}:!]*)(?:!([rs]))?(?::([^{}]*))?\}/g,(e,i,a,o)=>{if(e===`{{`)return`{`;if(e===`}}`)return`}`;let s;if(s=i===``?t[r++]:/^\d+$/.test(i)?t[Number(i)]:n.get(i),s===void 0)throw new z(`KeyError`,`format field '${i}' has no value`);return a===`r`&&(s=vp(s)),Tp(s,o??``)})}),isdigit:Vp(`isdigit`,[],e=>/^\d+$/.test(e)),zfill:Vp(`zfill`,[`width`],(e,{width:t})=>e.padStart(t,`0`))};function Up(e,t,n,r){let i=0,a=e.length;if(n)for(;i<a&&t.includes(e[i]);)i++;if(r)for(;a>i&&t.includes(e[a-1]);)a--;return e.slice(i,a)}var Wp={index:Vp(`index`,[`value`],(e,{value:t})=>{let n=e.findIndex(e=>bp(e,t));if(n<0)throw new z(`ValueError`,`${vp(t)} is not in the ${mp(e)}`);return n}),count:Vp(`count`,[`value`],(e,{value:t})=>e.filter(e=>bp(e,t)).length)},Gp={...Wp},Kp={...Wp,append:Vp(`append`,[`value`],(e,{value:t})=>(e.push(t),null)),extend:Vp(`extend`,[`values`],(e,{values:t},n)=>(e.push(...n.iterate(t)),null)),insert:Vp(`insert`,[`index`,`value`],(e,{index:t,value:n})=>(e.splice(t<0?Math.max(0,e.length+t):t,0,n),null)),pop:Vp(`pop`,[`index=`],(e,{index:t})=>{if(!e.length)throw new z(`IndexError`,`pop from an empty list`);let n=Mp(e,t??-1,e.length);return e.splice(n,1)[0]}),remove:Vp(`remove`,[`value`],(e,{value:t})=>{let n=e.findIndex(e=>bp(e,t));if(n<0)throw new z(`ValueError`,`${vp(t)} is not in the list`);return e.splice(n,1),null}),reverse:Vp(`reverse`,[],e=>(e.reverse(),null)),sort:Vp(`sort`,[`key=`,`reverse=`],async(e,{key:t,reverse:n},r)=>{let i=await Rp(r,e,t,n);return e.splice(0,e.length,...i),null}),copy:Vp(`copy`,[],e=>[...e]),clear:Vp(`clear`,[],e=>(e.length=0,null))},qp={get:Vp(`get`,[`key`,`default=`],(e,{key:t,default:n})=>e.has(t)?e.get(t):n??null),keys:Vp(`keys`,[],e=>e.keys()),values:Vp(`values`,[],e=>e.values()),items:Vp(`items`,[],e=>e.entries().map(e=>pp(e))),update:Vp(`update`,[`other=`,`**entries`],(e,{other:t,entries:n})=>{if(t instanceof ip)for(let[n,r]of t.entries())e.set(n,r);for(let[t,r]of n.entries())e.set(t,r);return null}),pop:Vp(`pop`,[`key`,`default=`],(e,{key:t,default:n})=>{if(e.has(t)){let n=e.get(t);return e.delete(t),n}if(n!==void 0)return n;throw new z(`KeyError`,vp(t))}),setdefault:Vp(`setdefault`,[`key`,`default=`],(e,{key:t,default:n})=>(e.has(t)||e.set(t,n??null),e.get(t))),copy:Vp(`copy`,[],e=>new ip(e.entries())),clear:Vp(`clear`,[],e=>(e.map.clear(),null))};function Jp(){let e=(e,t)=>B(e,[`x`],({x:n})=>t(Ip(n,`math.${e}()`)));return new up(`module`,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN,sqrt:e(`sqrt`,e=>{if(e<0)throw new z(`ValueError`,`math domain error`);return Math.sqrt(e)}),sin:e(`sin`,Math.sin),cos:e(`cos`,Math.cos),tan:e(`tan`,Math.tan),asin:e(`asin`,Math.asin),acos:e(`acos`,Math.acos),atan:e(`atan`,Math.atan),sinh:e(`sinh`,Math.sinh),cosh:e(`cosh`,Math.cosh),tanh:e(`tanh`,Math.tanh),atan2:B(`atan2`,[`y`,`x`],({y:e,x:t})=>Math.atan2(Ip(e,`y`),Ip(t,`x`))),degrees:e(`degrees`,e=>e*180/Math.PI),radians:e(`radians`,e=>e*Math.PI/180),floor:e(`floor`,Math.floor),ceil:e(`ceil`,Math.ceil),trunc:e(`trunc`,Math.trunc),fabs:e(`fabs`,Math.abs),exp:e(`exp`,Math.exp),log:B(`log`,[`x`,`base=`],({x:e,base:t})=>{if(Ip(e,`math.log()`)<=0)throw new z(`ValueError`,`math domain error`);return t===void 0?Math.log(e):Math.log(e)/Math.log(t)}),log10:e(`log10`,Math.log10),log2:e(`log2`,Math.log2),pow:B(`pow`,[`x`,`y`],({x:e,y:t})=>Ip(e,`x`)**Ip(t,`y`)),hypot:B(`hypot`,[`*coordinates`],({coordinates:e})=>Math.hypot(...e.map(e=>Ip(e,`coordinate`)))),isclose:B(`isclose`,[`a`,`b`,`rel_tol=`,`abs_tol=`],({a:e,b:t,rel_tol:n=1e-9,abs_tol:r=0})=>Math.abs(e-t)<=Math.max(n*Math.max(Math.abs(e),Math.abs(t)),r)),isfinite:e(`isfinite`,Number.isFinite),isnan:e(`isnan`,Number.isNaN),copysign:B(`copysign`,[`x`,`y`],({x:e,y:t})=>Math.sign(t)*Math.abs(e)||(Object.is(t,-0)?-Math.abs(e):Math.abs(e)))})}function Yp(){let e=0,t=()=>{e=e+0x6d2b79f5|0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296};return new up(`module`,{seed:B(`seed`,[`value=`],({value:t})=>(e=Math.trunc(Ip(t??0,`seed`)),null)),random:B(`random`,[],()=>t()),uniform:B(`uniform`,[`a`,`b`],({a:e,b:n})=>e+(n-e)*t()),randint:B(`randint`,[`a`,`b`],({a:e,b:n})=>e+Math.floor(t()*(n-e+1))),choice:B(`choice`,[`values`],({values:e})=>{if(!e.length)throw new z(`IndexError`,`cannot choose from an empty sequence`);return e[Math.floor(t()*e.length)]}),gauss:B(`gauss`,[`mu=`,`sigma=`],({mu:e=0,sigma:n=1})=>e+n*Math.sqrt(-2*Math.log(1-t()))*Math.cos(2*Math.PI*t()))})}var Xp=new Set([`if`,`elif`,`while`,`for`,`in`,`and`,`or`,`not`,`return`,`lambda`,`assert`,`del`,`is`]);function Zp(e){let t;try{t=rp(e)}catch(e){return{error:e}}let n=e.split(`
`),r=[0];for(let e of n)r.push(r.at(-1)+e.length+1);let i=[],a=0,o=(e,t)=>{let r=[];for(let a=e;a<t;a++){let e=n[a-1].trim(),t=/^##\s+(.+?)\s*#*$/.exec(e);t?(i.push({kind:`section`,title:t[1],line:a}),r.length=0):e.startsWith(`#`)?r.push(e.replace(/^#\s?/,``)):e||(r.length=0)}return r.join(` `)},s=1;return t.forEach((c,l)=>{let u=o(s,c.line),d=(t[l+1]?.line??n.length+1)-1;for(;d>c.line&&/^\s*(#.*)?$/.test(n[d-1]);)d--;let f=r[c.line-1],p=r[d-1]+n[d-1].length,m=c.type===`Assign`&&c.targets.length===1&&c.targets[0].type===`Name`?c.targets[0].id:null;i.push({kind:`step`,index:a++,line:c.line,endLine:d,start:f,end:p,text:e.slice(f,p),note:u,target:m,type:c.type}),s=d+1}),o(s,n.length+1),{items:i,steps:i.filter(e=>e.kind===`step`)}}function Qp(e){let t=[],n=[],r=0,i=()=>n.filter(e=>e.call).length,a=(e,t)=>{e.argStart=t},o=(t,n)=>{let r=e.slice(t.argStart,n),i=r.trim();if(!i)return;let a=t.argStart+r.indexOf(i),o=a+i.length,s=/^([A-Za-z_]\w*)\s*=(?!=)\s*/.exec(i),c=s?a+s[0].length:a,l=/^\*{1,2}/.exec(i);t.call.args.push({key:s?s[1]:null,star:l?l[0]:``,start:a,end:o,valueStart:c,text:i,value:e.slice(c,o)})};for(;r<e.length;){let s=e[r];if(s===`#`){for(;r<e.length&&e[r]!==`
`;)r++;continue}let c=/^([rRbBfFuU]{0,2})("""|'''|"|')/.exec(e.slice(r,r+5));if(c&&(c[1]===``||!/\w/.test(e[r-1]??``))){let t=c[2],n=r+c[0].length;for(;n<e.length&&!e.startsWith(t,n);){if(e[n]===`\\`)n++;else if(t.length===1&&e[n]===`
`)break;n++}r=Math.min(e.length,n+t.length)}else if(s===`(`||s===`[`||s===`{`){let o=null;if(s===`(`){let n=r-1;for(;n>=0&&/[ \t]/.test(e[n]);)n--;let a=n;for(;a>=0&&/\w/.test(e[a]);)a--;let s=e.slice(a+1,n+1);s&&/^[A-Za-z_]/.test(s)&&!Xp.has(s)&&(o={name:s,method:e[a]===`.`,depth:i(),start:a+1,open:r,close:-1,args:[]},t.push(o))}let c={char:s,call:o};n.push(c),o&&a(c,r+1),r++}else if(s===`)`||s===`]`||s===`}`){let e=n.pop();e?.call&&(o(e,r),e.call.close=r),r++}else{if(s===`,`&&n.length&&n.at(-1).call){let e=n.at(-1);o(e,r),a(e,r+1)}r++}}return t.filter(e=>e.close>=0)}function $p(e,t={}){return Qp(e.text).filter(e=>e.depth<=1).map(n=>{let r=(n.method?t.methods?.[n.name]:t.functions?.[n.name])??null,i=n.method?t.bodyMethods?.[n.name]:null,a=!!(i&&n.args.some(e=>e.key&&i.some(t=>t.name===e.key)&&!r?.some(t=>t.name===e.key)));a&&(r=i);let o=r?.findIndex(e=>e.kind===`varargs`)??-1,s=o>=0?r[o]:null,c=(r??[]).slice(0,o>=0?o:void 0).filter(e=>e.kind===`normal`),l=0,u=n.args.map(t=>{let n=t.key;return!n&&!t.star&&(n=c[l]?.name??(s?s.name:`input ${l+1}`),l++),{...t,name:n??t.text,start:e.start+t.start,end:e.start+t.end,valueStart:e.start+t.valueStart}}),d=new Set(u.map(e=>e.name)),f=(r??[]).filter(e=>e.kind===`normal`&&e.optional&&!d.has(e.name)).map(e=>e.name);return{name:n.name,help:a?`body.${n.name}`:n.name,method:n.method,depth:n.depth,start:e.start+n.start,open:e.start+n.open,close:e.start+n.close,inputs:u,missing:f}})}function em(e,t,n){return e.slice(0,t.valueStart)+n+e.slice(t.end)}function tm(e,t,n,r){let i=e.slice(t.open+1,t.close);if(/\n\s*$/.test(i)&&i.includes(`
`)){let a=/\n([ \t]+)\S/.exec(i)?.[1]??`    `,o=i.replace(/,?\s*$/,``),s=/\n([ \t]*)$/.exec(i)?.[1]??``;return e.slice(0,t.open+1)+`${o},\n${a}${n}=${r}\n${s}`+e.slice(t.close)}let a=i.trim()?`, `:``;return e.slice(0,t.close).replace(/\s*$/,``)+`${a}${n}=${r}`+e.slice(t.close)}function nm(e,t,{after:n=null,before:r=null}={}){let i=e.replace(/\s+$/,``).split(`
`);i.length===1&&!i[0].trim()&&(i.length=0);let a=t.replace(/\s+$/,``).split(`
`),o;if(n!==null)o=n;else if(r!==null)for(o=r-1;o>0&&/^\s*(#.*)?$/.test(i[o-1]);)o--;else o=i.length;return i.splice(o,0,...a),{code:i.join(`
`)+`
`,line:o+1}}function rm(e,t,n,r){let{dims:[i,a,o],origin:s,step:c}=t,l=Math.sqrt(3)*2*c,u=t.dims.map(e=>Math.ceil((e-1)/4)+1),d=new Float32Array(u[0]*u[1]*u[2]);for(let i=0;i<u[2];i++){r(.3*i/u[2]);for(let r=0;r<u[1];r++)for(let a=0;a<u[0];a++){let[o,f,p]=[a,r,i].map((e,n)=>s[n]+Math.min(e*4,t.dims[n]-1)*c);d[a+u[0]*(r+u[1]*i)]=Math.min(e.distance(o,f,p,n+l),n+l)}}let f=(e,t)=>Math.min(Math.round(e/4),t-1),p=new Float32Array(t.points);for(let t=0;t<o;t++){r(.3+.7*t/o);let m=s[2]+t*c,h=f(t,u[2]);for(let r=0;r<a;r++){let o=s[1]+r*c,g=f(r,u[1]);for(let _=0;_<i;_++){let v=d[f(_,u[0])+u[0]*(g+u[1]*h)];p[_+i*(r+a*t)]=v-l>=n?n:Math.min(e.distance(s[0]+_*c,o,m,n),n)}}}return p}function im(e,t,n,r,i=t.origin[0]){let{dims:[a,o,s],origin:c,step:l}=t,u=ht(e);try{let e=rm(u,t,n,r),d=Math.min(c[0],i)-l;for(let t=0;t<s;t++)for(let n=0;n<o;n++){let r=u.crossings(d,c[1]+n*l,c[2]+t*l,l*1e-5),i=0;for(let s=0;s<a;s++){for(;i<r.length&&r[i]<c[0]+s*l;)i++;let u=s+a*(n+o*t);i%2&&(e[u]=-e[u])}}return e}finally{u.dispose()}}function am(e){let t=Math.floor(e)>>>0^0x9e3779b9;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function om(e){let t=am(e),n=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}let r=new Uint8Array(512);for(let e=0;e<512;e++)r[e]=n[e&255];return r}var sm=e=>e*e*e*(e*(e*6-15)+10),cm=(e,t,n)=>e+n*(t-e);function lm(e,t,n,r){let i=e&15,a=i<8?t:n,o=i<4?n:i===12||i===14?t:r;return(i&1?-a:a)+(i&2?-o:o)}function um(e=1){let t=om(e);return(e,n,r)=>{let i=Math.floor(e),a=Math.floor(n),o=Math.floor(r),s=i&255,c=a&255,l=o&255;e-=i,n-=a,r-=o;let u=sm(e),d=sm(n),f=sm(r),p=t[s]+c,m=t[p]+l,h=t[p+1]+l,g=t[s+1]+c,_=t[g]+l,v=t[g+1]+l;return cm(cm(cm(lm(t[m],e,n,r),lm(t[_],e-1,n,r),u),cm(lm(t[h],e,n-1,r),lm(t[v],e-1,n-1,r),u),d),cm(cm(lm(t[m+1],e,n,r-1),lm(t[_+1],e-1,n,r-1),u),cm(lm(t[h+1],e,n-1,r-1),lm(t[v+1],e-1,n-1,r-1),u),d),f)}}function dm(e=1){let t=om(e),n=om(e+7919),r=om(e+104729),i=(e,t,n,r)=>e[e[e[t&255]+(n&255)&511]+(r&255)&511]/255;return(e,a,o)=>{let s=Math.floor(e),c=Math.floor(a),l=Math.floor(o),u=1/0;for(let d=l-1;d<=l+1;d++)for(let l=c-1;l<=c+1;l++)for(let c=s-1;c<=s+1;c++){let s=c+i(t,c,l,d)-e,f=l+i(n,c,l,d)-a,p=d+i(r,c,l,d)-o,m=s*s+f*f+p*p;m<u&&(u=m)}return Math.sqrt(u)}}var fm=[`union`,`subtract`,`intersect`],pm=[`box`,`rounded_box`,`sphere`,`cylinder`,`cone`,`capsule`,`torus`],mm=[`move`,`rotate`,`scale`,`mirror`],hm=[`twist`,`remap_cylindrical`,`remap_spherical`],gm={add:2,sub:2,mul:2,div:2,pow:2,min:2,max:2,neg:1,abs:1,sqrt:1,sin:1,cos:1,clamp:3,mix:3,smooth_step:3,ramp:5},_m=[`inside`,`outside`,`both`],vm=1e4,ym=64,bm=e=>Number(e.toPrecision(3)),xm=()=>({min:[-1/0,-1/0,-1/0],max:[1/0,1/0,1/0]}),Sm=(e,t)=>{if(!Array.isArray(e)||e.length!==3||!e.every(Number.isFinite))throw Error(`${t} needs three finite numbers.`);return e},Cm=(e,t)=>{if(!(Number.isFinite(e)&&e>0))throw Error(`${t} must be a positive length.`);return e},wm=(e,t)=>{if(!Number.isFinite(e))throw Error(`${t} must be a finite number.`);return e},Tm=(e,t)=>{if(![0,1,2].includes(e))throw Error(`${t} must be the X, Y or Z axis.`);return e},Em=e=>e===`mesh`||pm.includes(e)||fm.includes(e)||[`offset`,`shell`,`array`,`polar_array`,...mm,...hm].includes(e);function Dm(e,t=0){if(t>200)throw Error(`The body has too many operations.`);if(!e||typeof e!=`object`)throw Error(`Invalid body.`);let n=()=>Dm(e.body,t+1);switch(e.kind){case`mesh`:if(!(e.positions instanceof Float32Array||e.positions instanceof Float64Array)||!e.positions.length||e.positions.length%9)throw Error(`A part body needs triangles.`);return e;case`box`:return Sm(e.center,`Box centre`),Sm(e.size,`Box size`).forEach(e=>Cm(e,`Box size`)),e;case`rounded_box`:if(Sm(e.center,`Box centre`),Sm(e.size,`Box size`).forEach(e=>Cm(e,`Box size`)),!(e.radius>=0&&e.radius<=Math.min(...e.size)/2))throw Error(`The edge radius must be between 0 and half the smallest side.`);return e;case`sphere`:return Sm(e.center,`Sphere centre`),Cm(e.radius,`Sphere radius`),e;case`cylinder`:return Sm(e.center,`Cylinder centre`),Cm(e.radius,`Cylinder radius`),Cm(e.height,`Cylinder height`),e;case`cone`:if(Sm(e.center,`Cone centre`),Cm(e.height,`Cone height`),!(e.radius_bottom>=0&&e.radius_top>=0&&e.radius_bottom+e.radius_top>0))throw Error(`A cone needs radii of zero or more, not both zero.`);return e;case`capsule`:return Sm(e.start,`Capsule start`),Sm(e.end,`Capsule end`),Cm(e.radius,`Capsule radius`),e;case`torus`:return Sm(e.center,`Torus centre`),Cm(e.major,`Torus ring radius`),Cm(e.minor,`Torus tube radius`),e;case`offset`:return wm(e.distance,`Offset distance`),n(),e;case`shell`:if(Cm(e.thickness,`Shell thickness`),!_m.includes(e.side??`inside`))throw Error(`A shell side is inside, outside or both.`);return n(),e;case`move`:return Sm(e.by,`Move`),n(),e;case`rotate`:if(Sm(e.axis,`Rotation axis`),Sm(e.center,`Rotation centre`),wm(e.angle,`Rotation angle`),!(Math.hypot(...e.axis)>0))throw Error(`The rotation axis cannot be zero.`);return n(),e;case`scale`:return Sm(e.factors,`Scale`).forEach(e=>Cm(e,`Scale`)),Sm(e.center,`Scale centre`),n(),e;case`mirror`:return Tm(e.axis,`Mirror`),wm(e.at,`Mirror position`),n(),e;case`array`:if(!Array.isArray(e.offsets)||!e.offsets.length)throw Error(`An array needs at least one copy.`);if(e.offsets.length>vm)throw Error(`An array can have at most ${vm.toLocaleString(`en-US`)} copies.`);return e.offsets.forEach(e=>Sm(e,`Array offset`)),n(),e;case`polar_array`:if(!(Number.isInteger(e.count)&&e.count>=1&&e.count<=vm))throw Error(`A polar array needs 1 to ${vm} copies.`);return Tm(e.axis,`Polar array`),Sm(e.center,`Polar array centre`),wm(e.angle,`Polar array angle`),n(),e;case`twist`:return Tm(e.axis,`Twist`),wm(e.rate,`Twist`),Sm(e.center,`Twist centre`),n(),e;case`remap_cylindrical`:case`remap_spherical`:return Cm(e.radius,`Remap radius`),Sm(e.center,`Remap centre`),n(),e;case`constant`:return wm(e.value,`A field value`),e;case`coordinate`:return Tm(e.axis,`A coordinate`),e;case`tpms`:if(!S[e.type])throw Error(`Unknown periodic field: ${e.type}.`);return Sm(e.cell,`Cell size`).forEach(e=>Cm(e,`Cell size`)),e;case`noise`:case`cellular_noise`:return Cm(e.scale,`Noise scale`),wm(e.seed,`Noise seed`),e;case`math`:{let n=gm[e.op];if(!n)throw Error(`Unknown field operation: ${e.op}.`);if(!Array.isArray(e.args)||e.args.length!==n)throw Error(`${e.op} takes ${n} values.`);return e.args.forEach(e=>Dm(e,t+1)),e}default:if(!fm.includes(e.kind))throw Error(`Unknown body kind: ${e.kind}.`);if(!(Number.isFinite(e.blend??0)&&(e.blend??0)>=0))throw Error(`Blend must be zero or a positive radius.`);return Dm(e.a,t+1),Dm(e.b,t+1),e}}var Om={m:[1,0,0,0,1,0,0,0,1],t:[0,0,0]},km=({m:e,t},[n,r,i])=>[e[0]*n+e[1]*r+e[2]*i+t[0],e[3]*n+e[4]*r+e[5]*i+t[1],e[6]*n+e[7]*r+e[8]*i+t[2]],Am=(e,t)=>Array.from({length:9},(n,r)=>{let i=Math.floor(r/3),a=r%3;return e[3*i]*t[a]+e[3*i+1]*t[3+a]+e[3*i+2]*t[6+a]}),jm=(e,t)=>({m:Am(e.m,t.m),t:km({m:e.m,t:e.t},t.t)});function Mm({m:e,t}){let[n,r,i,a,o,s,c,l,u]=e,d=o*u-s*l,f=-(a*u-s*c),p=a*l-o*c,m=n*d+r*f+i*p,h=[d,-(r*u-i*l),r*s-i*o,f,n*u-i*c,-(n*s-i*a),p,-(n*l-r*c),n*o-r*a].map(e=>e/m);return{m:h,t:km({m:h,t:[0,0,0]},t).map(e=>-e)}}function Nm(e,t){let n=Math.hypot(...e),[r,i,a]=e.map(e=>e/n),o=t*Math.PI/180,s=Math.cos(o),c=Math.sin(o),l=1-s;return[s+r*r*l,r*i*l-a*c,r*a*l+i*c,i*r*l+a*c,s+i*i*l,i*a*l-r*c,a*r*l-i*c,a*i*l+r*c,s+a*a*l]}var Pm=e=>[0,1,2].map(t=>+(t===e)),Fm=(e,t)=>({m:e,t:t.map((n,r)=>n-(e[3*r]*t[0]+e[3*r+1]*t[1]+e[3*r+2]*t[2]))});function Im(e){switch(e.kind){case`move`:return{map:{m:Om.m,t:e.by.map(e=>-e)},factor:1};case`rotate`:return{map:Fm(Nm(e.axis,-e.angle),e.center),factor:1};case`scale`:return{map:Fm([1/e.factors[0],0,0,0,1/e.factors[1],0,0,0,1/e.factors[2]],e.center),factor:Math.min(...e.factors)};case`mirror`:{let t=[1,0,0,0,1,0,0,0,1];t[4*e.axis]=-1;let n=[0,0,0];return n[e.axis]=2*e.at,{map:{m:t,t:n},factor:1}}}throw Error(`Not a transform: ${e.kind}.`)}function Lm(e){if(e.kind===`array`)return e.offsets.map(e=>({m:Om.m,t:e.map(e=>-e)}));let t=Math.abs(e.angle)>=360?e.angle/e.count:e.angle/Math.max(1,e.count-1);return Array.from({length:e.count},(n,r)=>Fm(Nm(Pm(e.axis),-r*t),e.center))}function Rm(e){let[t,n,r]=e.center;if(e.kind===`twist`){let t=e.axis,n=(t+1)%3,r=(t+2)%3,i=e.rate*Math.PI/180;return a=>{let o=-i*(a[t]-e.center[t]),s=Math.cos(o),c=Math.sin(o),l=a[n]-e.center[n],u=a[r]-e.center[r],d=[...a];return d[n]=e.center[n]+s*l-c*u,d[r]=e.center[r]+c*l+s*u,d}}let i=e.radius;return e.kind===`remap_cylindrical`?([e,a,o])=>[i*Math.atan2(a-n,e-t),o-r,Math.hypot(e-t,a-n)-i]:([e,a,o])=>{let s=e-t,c=a-n,l=o-r,u=Math.hypot(s,c,l);return[i*Math.atan2(c,s),i*Math.asin(u>0?Math.max(-1,Math.min(1,l/u)):0),u-i]}}var zm=({min:e,max:t})=>[0,1,2,3,4,5,6,7].map(n=>[n&1?t[0]:e[0],n&2?t[1]:e[1],n&4?t[2]:e[2]]),Bm=e=>e.min.every(Number.isFinite)&&e.max.every(Number.isFinite);function Vm(e,t){if(!Bm(e))return xm();let n=zm(e).map(e=>km(t,e));return{min:[0,1,2].map(e=>Math.min(...n.map(t=>t[e]))),max:[0,1,2].map(e=>Math.max(...n.map(t=>t[e])))}}var Hm=(e,t)=>({min:e.min.map((e,n)=>Math.min(e,t.min[n])),max:e.max.map((e,n)=>Math.max(e,t.max[n]))}),Um=(e,t)=>({min:e.min.map(e=>e-t),max:e.max.map(e=>e+t)});function Wm(e){if(!e||typeof e!=`object`)return 1;let t=Math.max(1,...[e.body,e.a,e.b,...e.args??[]].filter(Boolean).map(Wm));if(e.kind===`scale`)return t*Math.max(...e.factors)/Math.min(...e.factors);if(e.kind===`remap_cylindrical`||e.kind===`remap_spherical`){let n=Gm(e.body);return t*(Bm(n)?Math.max(1,(e.radius+Math.max(0,n.max[2]))/e.radius):1)}return t}function Gm(e){switch(e.kind){case`mesh`:{let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r=0;r<e.positions.length;r++)t[r%3]=Math.min(t[r%3],e.positions[r]),n[r%3]=Math.max(n[r%3],e.positions[r]);return{min:t,max:n}}case`box`:case`rounded_box`:return{min:e.center.map((t,n)=>t-e.size[n]/2),max:e.center.map((t,n)=>t+e.size[n]/2)};case`sphere`:return{min:e.center.map(t=>t-e.radius),max:e.center.map(t=>t+e.radius)};case`cylinder`:case`cone`:{let[t,n,r]=e.center,i=e.kind===`cone`?Math.max(e.radius_bottom,e.radius_top):e.radius,a=e.height/2;return{min:[t-i,n-i,r-a],max:[t+i,n+i,r+a]}}case`capsule`:return Um({min:e.start.map((t,n)=>Math.min(t,e.end[n])),max:e.start.map((t,n)=>Math.max(t,e.end[n]))},e.radius);case`torus`:{let[t,n,r]=e.center,i=e.major+e.minor;return{min:[t-i,n-i,r-e.minor],max:[t+i,n+i,r+e.minor]}}case`offset`:return Um(Gm(e.body),Math.max(0,e.distance)*Wm(e.body));case`shell`:{let t=e.side??`inside`;return Um(Gm(e.body),(t===`outside`?e.thickness:t===`both`?e.thickness/2:0)*Wm(e.body))}case`move`:case`rotate`:case`scale`:case`mirror`:return Vm(Gm(e.body),Mm(Im(e).map));case`array`:case`polar_array`:{let t=Gm(e.body);return Lm(e).map(e=>Vm(t,Mm(e))).reduce(Hm)}case`twist`:{let t=Gm(e.body);if(!Bm(t))return xm();let n=e.axis,r=[0,1,2].filter(e=>e!==n),i=Math.max(...zm(t).map(t=>Math.hypot(...r.map(n=>t[n]-e.center[n])))),a=e.center.map(e=>e-i),o=e.center.map(e=>e+i);return a[n]=t.min[n],o[n]=t.max[n],{min:a,max:o}}case`remap_cylindrical`:{let t=Gm(e.body);if(!Bm(t))return xm();let n=Math.max(0,e.radius+t.max[2]),[r,i,a]=e.center;return{min:[r-n,i-n,a+t.min[1]],max:[r+n,i+n,a+t.max[1]]}}case`remap_spherical`:{let t=Gm(e.body);return Bm(t)?Um({min:[...e.center],max:[...e.center]},Math.max(0,e.radius+t.max[2])):xm()}case`union`:case`subtract`:case`intersect`:{let t=Gm(e.a),n=Gm(e.b),r=e.blend??0;return e.kind===`subtract`?t:e.kind===`intersect`?{min:t.min.map((e,t)=>Math.max(e,n.min[t])),max:t.max.map((e,t)=>Math.min(e,n.max[t]))}:Um(Hm(t,n),r/2*Math.max(Wm(e.a),Wm(e.b)))}default:return xm()}}function Km(e){switch(e.kind){case`offset`:return Math.abs(e.distance)*Wm(e.body)+Km(e.body);case`shell`:return e.thickness*Wm(e.body)+Km(e.body);case`math`:return Math.max(0,...e.args.map(Km));default:return fm.includes(e.kind)?(e.blend??0)*Math.max(Wm(e.a),Wm(e.b))+Math.max(Km(e.a),Km(e.b)):e.body?Km(e.body):0}}function qm(e){switch(e.kind){case`mesh`:return 1;case`array`:case`polar_array`:return Lm(e).length*qm(e.body);case`math`:return e.args.reduce((e,t)=>e+qm(t),0);default:return fm.includes(e.kind)?qm(e.a)+qm(e.b):e.body?qm(e.body):0}}function Jm(e,t,n,r,i){let a=[Math.abs(e-r[0])-i[0]/2,Math.abs(t-r[1])-i[1]/2,Math.abs(n-r[2])-i[2]/2];return Math.hypot(Math.max(a[0],0),Math.max(a[1],0),Math.max(a[2],0))+Math.min(Math.max(a[0],a[1],a[2]),0)}function Ym(e,t,n,{center:r,radius:i,height:a}){let o=[Math.hypot(e-r[0],t-r[1])-i,Math.abs(n-r[2])-a/2];return Math.min(Math.max(o[0],o[1]),0)+Math.hypot(Math.max(o[0],0),Math.max(o[1],0))}function Xm(e,t,n,{center:r,radius_bottom:i,radius_top:a,height:o}){let s=Math.hypot(e-r[0],t-r[1]),c=n-r[2],l=o/2,u=a-i,d=2*l,f=s-Math.min(s,c<0?i:a),p=Math.abs(c)-l,m=Math.max(0,Math.min(1,((a-s)*u+(l-c)*d)/(u*u+d*d))),h=s-a+u*m,g=c-l+d*m;return(h<0&&p<0?-1:1)*Math.sqrt(Math.min(f*f+p*p,h*h+g*g))}function Zm(e,t,n,{start:r,end:i,radius:a}){let o=[e-r[0],t-r[1],n-r[2]],s=i.map((e,t)=>e-r[t]),c=s[0]*s[0]+s[1]*s[1]+s[2]*s[2],l=c>0?Math.max(0,Math.min(1,(o[0]*s[0]+o[1]*s[1]+o[2]*s[2])/c)):0;return Math.hypot(o[0]-s[0]*l,o[1]-s[1]*l,o[2]-s[2]*l)-a}function Qm(e,t,n){if(!(n>0))return Math.min(e,t);let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n/4}var $m=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function eh(e,t,n,r){let i=Gm({kind:`mesh`,positions:e}),a=n+2*t,o=i.min.map(e=>e-a),s=t,c=i.max.map((e,t)=>Math.ceil((e+a-o[t])/s)+1);for(;c[0]*c[1]*c[2]>16e6;)s*=1.2,c=i.max.map((e,t)=>Math.ceil((e+a-o[t])/s)+1);s>t&&r?.push(`A part was measured on a ${bm(s)} mm grid instead of ${bm(t)} mm, to stay within 16 million points: features thinner than that may be lost.`);let l=im(e,{step:s,origin:o,dims:c,points:c[0]*c[1]*c[2]},n+2*s,()=>{},i.min[0]),[u,d,f]=c,p=u*d,m=n+2*s;return(e,t,n)=>{let r=(e-o[0])/s,i=(t-o[1])/s,a=(n-o[2])/s;if(!(r>=0&&i>=0&&a>=0&&r<u-1&&i<d-1&&a<f-1))return m+Jm(e,t,n,o.map((e,t)=>e+(c[t]-1)*s/2),c.map(e=>(e-1)*s));let h=Math.floor(r),g=Math.floor(i),_=Math.floor(a),v=r-h,y=i-g,b=a-_,x=h+u*(g+d*_),S=(e,t,n)=>e+(t-e)*n;return S(S(S(l[x],l[x+1],v),S(l[x+u],l[x+u+1],v),y),S(S(l[x+p],l[x+p+1],v),S(l[x+p+u],l[x+p+u+1],v),y),b)}}function th(e,t){let n=(e,n)=>th(e,{...t,...n});switch(e.kind){case`mesh`:{if(t.plan&&t.map){let n=Mm(t.map),r=e.positions,i=new Float32Array(r.length);for(let e=0;e<r.length;e+=3)i.set(km(n,[r[e],r[e+1],r[e+2]]),e);let a=im(i,t.plan,t.band,t.progress.pass(),Gm({kind:`mesh`,positions:i}).min[0]),o=t.factor;return(e,t,n,r)=>a[r]/o}t.progress.pass()(1);let n=t.band/t.factor;if(t.full){let t=Gm(e);n=Math.max(n,Math.hypot(...t.max.map((e,n)=>e-t.min[n]))/2)}let r=eh(e.positions,t.step/t.factor,n,t.notes);return(e,t,n)=>r(e,t,n)}case`box`:{let{center:t,size:n}=e;return(e,r,i)=>Jm(e,r,i,t,n)}case`rounded_box`:{let{center:t,radius:n}=e,r=e.size.map(e=>e-2*n);return(e,i,a)=>Jm(e,i,a,t,r)-n}case`sphere`:{let[t,n,r]=e.center,i=e.radius;return(e,a,o)=>Math.hypot(e-t,a-n,o-r)-i}case`cylinder`:return(t,n,r)=>Ym(t,n,r,e);case`cone`:return(t,n,r)=>Xm(t,n,r,e);case`capsule`:return(t,n,r)=>Zm(t,n,r,e);case`torus`:{let[t,n,r]=e.center,{major:i,minor:a}=e;return(e,o,s)=>Math.hypot(Math.hypot(e-t,o-n)-i,s-r)-a}case`offset`:{let t=n(e.body),r=e.distance;return(e,n,i,a)=>t(e,n,i,a)-r}case`shell`:{let t=n(e.body),r=e.thickness,i=e.side??`inside`;return i===`both`?(e,n,i,a)=>Math.abs(t(e,n,i,a))-r/2:i===`outside`?(e,n,i,a)=>{let o=t(e,n,i,a);return Math.max(-o,o-r)}:(e,n,i,a)=>{let o=t(e,n,i,a);return Math.max(o,-o-r)}}case`move`:case`rotate`:case`scale`:case`mirror`:{let{map:r,factor:i}=Im(e),a=n(e.body,{map:t.map&&jm(r,t.map),factor:t.factor*i}),{m:o,t:s}=r;return(e,t,n,r)=>i*a(o[0]*e+o[1]*t+o[2]*n+s[0],o[3]*e+o[4]*t+o[5]*n+s[1],o[6]*e+o[7]*t+o[8]*n+s[2],r)}case`array`:case`polar_array`:{let r=Lm(e).map(r=>{let i=n(e.body,{map:t.map&&jm(r,t.map)}),{m:a,t:o}=r;return(e,t,n,r)=>i(a[0]*e+a[1]*t+a[2]*n+o[0],a[3]*e+a[4]*t+a[5]*n+o[1],a[6]*e+a[7]*t+a[8]*n+o[2],r)});return(e,t,n,i)=>{let a=1/0;for(let o of r)a=Math.min(a,o(e,t,n,i));return a}}case`twist`:case`remap_cylindrical`:case`remap_spherical`:{let t=n(e.body,{map:null}),r=Rm(e);return(e,n,i)=>{let a=r([e,n,i]);return t(a[0],a[1],a[2])}}case`union`:case`subtract`:case`intersect`:{let t=n(e.a),r=n(e.b),i=e.blend??0;return e.kind===`union`?(e,n,a,o)=>Qm(t(e,n,a,o),r(e,n,a,o),i):e.kind===`intersect`?(e,n,a,o)=>-Qm(-t(e,n,a,o),-r(e,n,a,o),i):(e,n,a,o)=>-Qm(-t(e,n,a,o),r(e,n,a,o),i)}case`constant`:{let t=e.value;return()=>t}case`coordinate`:{let t=e.axis;return t===0?e=>e:t===1?(e,t)=>t:(e,t,n)=>n}case`tpms`:{let{sample:t,floor:n}=S[e.type],r=e.cell.map(e=>2*Math.PI/e),i=n*Math.min(...r);return(e,n,a)=>{let o=r[0]*e,s=r[1]*n,c=r[2]*a,[l,u,d,f]=t(Math.sin(o),Math.sin(s),Math.sin(c),Math.cos(o),Math.cos(s),Math.cos(c));return l/Math.max(i,Math.hypot(u*r[0],d*r[1],f*r[2]))}}case`noise`:{let t=um(e.seed),n=e.scale;return(e,r,i)=>t(e/n,r/n,i/n)}case`cellular_noise`:{let t=dm(e.seed),n=e.scale;return(e,r,i)=>n*t(e/n,r/n,i/n)}case`math`:{let[t,r,i,a,o]=e.args.map(e=>n(e));switch(e.op){case`add`:return(e,n,i,a)=>t(e,n,i,a)+r(e,n,i,a);case`sub`:return(e,n,i,a)=>t(e,n,i,a)-r(e,n,i,a);case`mul`:return(e,n,i,a)=>t(e,n,i,a)*r(e,n,i,a);case`div`:return(e,n,i,a)=>{let o=r(e,n,i,a);return o===0?NaN:t(e,n,i,a)/o};case`pow`:return(e,n,i,a)=>{let o=t(e,n,i,a)**r(e,n,i,a);return Number.isFinite(o)?o:NaN};case`min`:return(e,n,i,a)=>Math.min(t(e,n,i,a),r(e,n,i,a));case`max`:return(e,n,i,a)=>Math.max(t(e,n,i,a),r(e,n,i,a));case`neg`:return(e,n,r,i)=>-t(e,n,r,i);case`abs`:return(e,n,r,i)=>Math.abs(t(e,n,r,i));case`sqrt`:return(e,n,r,i)=>Math.sqrt(t(e,n,r,i));case`sin`:return(e,n,r,i)=>Math.sin(t(e,n,r,i));case`cos`:return(e,n,r,i)=>Math.cos(t(e,n,r,i));case`clamp`:return(e,n,a,o)=>Math.max(r(e,n,a,o),Math.min(i(e,n,a,o),t(e,n,a,o)));case`mix`:return(e,n,a,o)=>{let s=i(e,n,a,o);return t(e,n,a,o)*(1-s)+r(e,n,a,o)*s};case`smooth_step`:return(e,n,a,o)=>{let s=r(e,n,a,o),c=i(e,n,a,o);return $m(c===s?0:(t(e,n,a,o)-s)/(c-s))};case`ramp`:return(e,n,s,c)=>{let l=r(e,n,s,c),u=i(e,n,s,c),d=a(e,n,s,c),f=o(e,n,s,c),p=u===l?0:Math.max(0,Math.min(1,(t(e,n,s,c)-l)/(u-l)));return d+(f-d)*p}}}}throw Error(`Unknown body kind: ${e.kind}.`)}function nh(e,t,n){let r=0;return{pass:()=>{let i=r++;return r=>t(n*(i+r)/Math.max(1,e))}}}function rh(e,{step:t=.5,onProgress:n=()=>{}}={}){let r=Dm(e);if(qm(r)>ym)throw Error(`A field can use at most ${ym} part copies.`);let i=Km(r)+4*t,a=[],o=th(r,{plan:null,step:t,band:i,full:!0,map:null,factor:1,notes:a,progress:nh(qm(r),n,1)}),s=(e,t,n)=>o(e,t,n,-1);return s.notes=[...a,...sh(r)],s}var ih=e=>`The field's value at (${e.map(e=>bm(e)).join(`, `)}) mm is too large to store (beyond about 3.4e38): a product or quotient overflowed. Scale the values down or clamp them first (for example .clamp()).`,ah=(e,t)=>Number.isNaN(e)?oh(t):!Number.isFinite(e)||!Number.isFinite(Math.fround(e))?ih(t):null,oh=e=>`The field has no value at (${e.map(e=>bm(e)).join(`, `)}) mm: a division by zero, the square root of a negative number or a power with no real value. Clamp or offset the values first (for example .clamp() or max()).`;function sh(e){let t=new Set,n=e=>{if(!e||typeof e!=`object`)return null;if(e.kind===`scale`&&Math.max(...e.factors)>Math.min(...e.factors)*(1+1e-9))return`a non-uniform scale`;if(hm.includes(e.kind))return`a ${e.kind.replace(`_`,` `)}`;for(let t of[e.body,e.a,e.b,...e.args??[]]){let e=n(t);if(e)return e}return null};return(function e(r){if(!r||typeof r!=`object`)return;let i=r.kind===`offset`?`an offset of ${r.distance} mm`:r.kind===`shell`?`a ${r.thickness} mm shell`:fm.includes(r.kind)&&r.blend>0?`a ${r.blend} mm blend`:null;if(i){let e=r.kind===`offset`||r.kind===`shell`?n(r.body):n(r.a)??n(r.b);e&&t.add(`${i[0].toUpperCase()}${i.slice(1)} is applied after ${e}, which does not keep distances: its size there is approximate. Apply it before the ${e.replace(/^an? /,``)} for an exact size.`)}for(let t of[r.body,r.a,r.b,...r.args??[]])e(t)})(e),[...t]}var ch=[`X`,`Y`,`Z`],lh={add:`+`,sub:`-`,mul:`*`,div:`/`,pow:`**`};function uh(e){let t=e=>Number(e.toFixed(4)).toString();switch(e.kind){case`mesh`:return`part (${(e.positions.length/9).toLocaleString(`en-US`)} triangles)`;case`box`:return`box ${e.size.join(` × `)} mm`;case`rounded_box`:return`rounded box ${e.size.join(` × `)} mm, r ${e.radius} mm`;case`sphere`:return`sphere r ${e.radius} mm`;case`cylinder`:return`cylinder r ${e.radius} × ${e.height} mm`;case`cone`:return`cone r ${e.radius_bottom} to ${e.radius_top} × ${e.height} mm`;case`capsule`:return`capsule r ${e.radius} mm`;case`torus`:return`torus R ${e.major} r ${e.minor} mm`;case`offset`:return`offset ${e.distance} mm of ${uh(e.body)}`;case`shell`:return`${e.thickness} mm shell (${e.side??`inside`}) of ${uh(e.body)}`;case`move`:return uh(e.body);case`rotate`:return`${uh(e.body)} rotated ${t(e.angle)}°`;case`scale`:return`${uh(e.body)} scaled ${e.factors.every(t=>t===e.factors[0])?t(e.factors[0]):e.factors.map(t).join(` × `)}`;case`mirror`:return`${uh(e.body)} mirrored in ${ch[e.axis]}`;case`array`:return`array of ${e.offsets.length} × ${uh(e.body)}`;case`polar_array`:return`polar array of ${e.count} × ${uh(e.body)}`;case`twist`:return`${uh(e.body)} twisted ${t(e.rate)}°/mm about ${ch[e.axis]}`;case`remap_cylindrical`:return`${uh(e.body)} wrapped around a cylinder r ${t(e.radius)} mm`;case`remap_spherical`:return`${uh(e.body)} wrapped onto a sphere r ${t(e.radius)} mm`;case`constant`:return t(e.value);case`coordinate`:return`xyz`[e.axis];case`tpms`:return`${e.type}(${e.cell.every(t=>t===e.cell[0])?t(e.cell[0]):e.cell.map(t).join(`, `)})`;case`noise`:case`cellular_noise`:return`${e.kind}(${t(e.scale)})`;case`math`:{let t=e.args.map(e=>e.kind===`math`&&lh[e.op]?`(${uh(e)})`:uh(e));return lh[e.op]?`${t[0]} ${lh[e.op]} ${t[1]}`:e.op===`neg`?`-${t[0]}`:`${e.op}(${t.join(`, `)})`}default:return Em(e.kind)&&!fm.includes(e.kind)?e.kind:`${e.kind} of ${uh(e.a)} and ${uh(e.b)}${e.blend?`, blend ${e.blend} mm`:``}`}}var dh=[...Ce,`honeycomb`],fh=Object.keys(Ze),ph=[`surface-edge`,`surface-dual`],mh=[...dh,...fh,...ph],hh={"schwarz-p":`primitive`,schwarz:`primitive`,"i-wp":`iwp`,"schoen-iwp":`iwp`,"body-centered-cubic":`bcc`,"octet-truss":`octet`,"face-centered-cubic":`fcc`,"truncated-octahedron":`kelvin`},gh=[`draft`,`balanced`,`fine`],_h=[`standard`,`manifold-dual-contouring`,`webgpu`,`webgpu-tolerance`],vh=[`all`,`exterior`,`separate`,`faces`],yh=[`fill`,`preserve`,`exclude`,`reinforce`,`thickness`,`lattice`],bh=[`customCell`,`faceCell`,`solidCell`,`csvThickness`],V=(e,t=`ValueError`)=>{throw new z(t,e)},H=e=>e!=null;function xh(e){if(e!==void 0){if(Array.isArray(e))return e.map(xh);if(e instanceof ap)return[...e];if(e instanceof ip){let t={};for(let[n,r]of e.entries())typeof n!=`string`&&V(`setting names must be strings`,`TypeError`),t[n]=xh(r);return t}return(e instanceof dp||e instanceof up)&&V(`a ${mp(e)} can't be used as a setting value`,`TypeError`),e}}function Sh(e){return Array.isArray(e)||ArrayBuffer.isView(e)?Array.from(e,Sh):e&&typeof e==`object`?new ip(Object.entries(e).map(([e,t])=>[e,Sh(t)])):e??null}function U(e,t,{min:n,above:r,max:i,whole:a=!1}={}){return typeof e!=`boolean`&&typeof e==`number`&&Number.isFinite(e)||V(`${t} must be a number, not ${e===void 0?`nothing`:vp(e)}`,`TypeError`),a&&!Number.isInteger(e)&&V(`${t} must be a whole number`),r!==void 0&&!(e>r)&&V(`${t} must be more than ${r}`),n!==void 0&&e<n&&V(`${t} must be at least ${n}`),i!==void 0&&e>i&&V(`${t} must be at most ${i}`),e}function Ch(e,t){let n=Array.isArray(e)?e:null;return n&&n.length===3||V(`${t} must be a point like (x, y, z)`,`TypeError`),n.map((e,n)=>U(e,`${t}[${n}]`))}function wh(e,t,n){let r=Array.isArray(e)?e:null;return r&&r.length===2||V(`${t} must be a pair like (start, end)`,`TypeError`),r.map((e,r)=>U(e,`${t}[${r}]`,n))}function Th(e,t,n){let r=typeof e==`string`?e.toLowerCase().replaceAll(`_`,`-`).replaceAll(` `,`-`):e;return n.includes(r)||V(`${t} must be one of ${n.map(e=>vp(e)).join(`, `)}, not ${vp(e)}`),r}function Eh(e,t){return e===void 0||(typeof e!=`boolean`&&V(`${t} must be True or False`,`TypeError`),e)}var Dh=e=>{typeof e!=`string`&&V(`the lattice type must be a name like "gyroid", not ${vp(e)}`,`TypeError`);let t=e.toLowerCase().replaceAll(`_`,`-`).replaceAll(` `,`-`),n=hh[t]??t;return He.includes(n)&&V(`use ${n.replaceAll(`-`,`_`)}(...) for the ${e} lattice`),!mh.includes(n)&&![`custom`,`custom-face`,`custom-solid`].includes(n)&&V(`unknown lattice type ${vp(e)}. Types: ${mh.map(e=>e.replaceAll(`-`,`_`)).join(`, `)}`),n},Oh=e=>structuredClone(e),kh=e=>e.replace(/[A-Z]/g,e=>`_`+e.toLowerCase());function Ah(e,t){typeof t!=`string`&&V(`a file name must be a string like "stress.csv", not ${vp(t)}`,`TypeError`);let n=e.readFile?.(t);return n||V(`no file named ${vp(t)} is added to this script. Add it with Files → Add file`,`FileNotFoundError`),n}function jh(e,t){let n=Ah(e,t);return n.text===void 0&&V(`${t} is not a text file`),n.text}function Mh(e,t){try{return t()}catch(t){if(t instanceof z)throw t;V(`${e}: ${t.message}`)}}var Nh=e=>/\.json$/i.test(e),Ph=(e,t)=>Mh(t,()=>JSON.parse(jh(e,t))),Fh=(e,t)=>{let n=t.partCenter?.();return n?{...e,sourceCenter:[...n]}:e},Ih=class extends dp{static pyTypeName=`thickness field`;constructor(e){super(),this.layer=e}pyRepr(){return`<${this.layer.source} field ${this.layer.thickness.join(` → `)} mm>`}};function Lh(e,t,{range:r,thickness:i,curve:a,combine:o}){let s={source:e,...t},c=wh(xh(r),`range`);return c[0]===c[1]&&V(`range needs two different values`),[`surface`,`point`,`line`].includes(e)&&c.some(e=>e<0)&&V(`distances in range cannot be negative`),s.range=c,s.thickness=wh(xh(i),`thickness`,{above:0}),s.curve=Th(a??`linear`,`curve`,n),H(o)&&(s.combine=Th(o,`combine`,pt)),new Ih(s)}var Rh=class extends dp{static pyTypeName=`faces`;constructor(e,t,n){super(),Object.assign(this,{name:e,ids:t,ranges:n})}pyRepr(){return`<faces "${this.name}": ${this.ids.length} face${this.ids.length===1?``:`s`}>`}},zh=class extends dp{static pyTypeName=`shape`;constructor(e){super(),this.region=e}pyRepr(){return`<${this.region.shape} at ${this.region.center.join(`, `)}>`}pyBinary(e,t,n){return Yh(e,this,t,n)}get tree(){return Bh(this.region)}};function Bh({shape:e,center:t,size:n}){return e===`box`?{kind:`box`,center:[...t],size:[...n]}:e===`sphere`?{kind:`sphere`,center:[...t],radius:n[0]/2}:{kind:`cylinder`,center:[...t],radius:n[0]/2,height:n[1]}}var Vh={union:[`other`,`blend=`],subtract:[`other`,`blend=`],intersect:[`other`,`blend=`],offset:[`distance`],move:[`x`,`y=`,`z=`],shell:[`thickness`,`side=`],thicken:[`thickness`],rotate:[`angle`,`axis=`,`center=`],scale:[`factor`,`center=`],mirror:[`axis`,`at=`],array:[`count`,`spacing`],polar_array:[`count`,`axis=`,`center=`,`angle=`],twist:[`degrees_per_mm`,`axis=`,`center=`],remap_cylindrical:[`radius`,`center=`],remap_spherical:[`radius`,`center=`],distance:[]},Hh=[`x`,`y`,`z`],Uh=(e,t)=>{let n=typeof e==`string`?e.toLowerCase():e;return Hh.includes(n)||V(`${t} must be "x", "y" or "z", not ${vp(e)}`),Hh.indexOf(n)},Wh=(e,t,n)=>{let r=xh(e);return typeof r==`number`?[0,1,2].map(()=>U(r,t,n)):Ch(r,t).map((e,r)=>U(e,`${t}[${r}]`,n))},Gh=e=>{let{min:t,max:n}=Gm(e);return[...t,...n].every(Number.isFinite)?t.map((e,t)=>(e+n[t])/2):[0,0,0]},Kh=class e extends dp{static pyTypeName=`body`;static pyParams=Vh;constructor(e){super(),this.tree=e}pyRepr(){return`<body: ${uh(this.tree)}>`}pyBinary(e,t,n){return Yh(e,this,t,n)}combine(t,n,r){let i=H(r)?U(r,`blend`,{min:0}):0;return new e({kind:t,a:this.tree,b:qh(n,t),blend:i})}wrap(t){return new e({...t,body:this.tree})}center(e,t=`center`){return H(e)?Ch(xh(e),t):Gh(this.tree)}py_union({other:e,blend:t}){return this.combine(`union`,e,t)}py_subtract({other:e,blend:t}){return this.combine(`subtract`,e,t)}py_intersect({other:e,blend:t}){return this.combine(`intersect`,e,t)}py_offset({distance:e}){return this.wrap({kind:`offset`,distance:U(e,`distance`)})}py_move({x:e,y:t,z:n}){let r=fp(e)||Array.isArray(e)?Ch(xh(e),`move`):[U(e,`x`),H(t)?U(t,`y`):0,H(n)?U(n,`z`):0];return this.wrap({kind:`move`,by:r})}py_shell({thickness:e,side:t}){return this.wrap({kind:`shell`,thickness:U(e,`thickness`,{above:0}),side:Th(t??`inside`,`side`,[`inside`,`outside`,`both`])})}py_thicken({thickness:e}){return this.wrap({kind:`shell`,thickness:U(e,`thickness`,{above:0}),side:`both`})}py_rotate({angle:e,axis:t,center:n}){let r=H(t)?typeof t==`string`?[0,1,2].map(e=>+(e===Uh(t,`axis`))):Ch(xh(t),`axis`):[0,0,1];return Math.hypot(...r)>0||V(`the rotation axis cannot be (0, 0, 0)`),this.wrap({kind:`rotate`,angle:U(e,`angle`),axis:r,center:this.center(n)})}py_scale({factor:e,center:t}){return this.wrap({kind:`scale`,factors:Wh(e,`factor`,{above:0}),center:this.center(t)})}py_mirror({axis:e,at:t}){return this.wrap({kind:`mirror`,axis:Uh(e,`axis`),at:H(t)?U(t,`at`):0})}py_array({count:e,spacing:t}){let n=xh(e),r=typeof n==`number`?[n,1,1]:Ch(n,`count`);r.forEach((e,t)=>U(e,`count[${t}]`,{min:1,whole:!0}));let i=xh(t),a=typeof i==`number`?[i,i,i]:Ch(i,`spacing`),o=r[0]*r[1]*r[2];o>1e4&&V(`an array can have at most 10,000 copies, not ${o.toLocaleString(`en-US`)}`);let s=[];for(let e=0;e<r[2];e++)for(let t=0;t<r[1];t++)for(let n=0;n<r[0];n++)s.push([n*a[0],t*a[1],e*a[2]]);return this.wrap({kind:`array`,offsets:s})}py_polar_array({count:e,axis:t,center:n,angle:r}){let i=U(e,`count`,{min:1,max:1e4,whole:!0});return this.wrap({kind:`polar_array`,count:i,axis:Uh(t??`z`,`axis`),center:H(n)?Ch(xh(n),`center`):[0,0,0],angle:H(r)?U(r,`angle`,{above:0,max:360}):360})}py_twist({degrees_per_mm:e,axis:t,center:n}){return this.wrap({kind:`twist`,rate:U(e,`degrees_per_mm`),axis:Uh(t??`z`,`axis`),center:this.center(n)})}py_remap_cylindrical({radius:e,center:t}){return this.wrap({kind:`remap_cylindrical`,radius:U(e,`radius`,{above:0}),center:H(t)?Ch(xh(t),`center`):[0,0,0]})}py_remap_spherical({radius:e,center:t}){return this.wrap({kind:`remap_spherical`,radius:U(e,`radius`,{above:0}),center:H(t)?Ch(xh(t),`center`):[0,0,0]})}py_distance(){return new tg(this.tree)}};function qh(e,t=`body`){if(e instanceof Kh||e instanceof zh)return e.tree;e instanceof tg&&V(`${t} needs a body, not a field. solid(field) makes a body from a field`,`TypeError`),V(`${t} needs a body or a shape (box, sphere, cylinder), not ${mp(e)}`,`TypeError`)}var Jh=e=>e instanceof Kh||e instanceof zh;function Yh(e,t,n,r){let i={"+":`union`,"-":`subtract`,"&":`intersect`}[e];if(!i||!Jh(n))return;let[a,o]=r?[n,t]:[t,n];return new Kh({kind:i,a:qh(a),b:qh(o),blend:0})}for(let e of Object.keys(Vh))zh.prototype[`py_${e}`]=Kh.prototype[`py_${e}`];Object.assign(zh.prototype,{combine:Kh.prototype.combine,wrap:Kh.prototype.wrap,center:Kh.prototype.center}),zh.pyParams=Vh;var Xh={abs:[],sqrt:[],sin:[],cos:[],clamp:[`low`,`high`],min:[`other`],max:[`other`],solid:[],at:[`x`,`y=`,`z=`]},Zh=e=>e instanceof tg?e.tree:Jh(e)?qh(e):typeof e==`number`&&Number.isFinite(e)?{kind:`constant`,value:e}:null,Qh=(e,t)=>Zh(e)??V(`${t} must be a number or a field, not ${mp(e)}`,`TypeError`),$h=(e,...t)=>new tg({kind:`math`,op:e,args:t}),eg=null,tg=class e extends dp{static pyTypeName=`field`;static pyParams=Xh;constructor(e){super(),this.tree=e}pyRepr(){return`<field: ${uh(this.tree)}>`}pyBinary(t,n,r){let i={"+":`add`,"-":`sub`,"*":`mul`,"/":`div`,"**":`pow`}[t],a=n instanceof e||typeof n==`number`?Zh(n):Jh(n)?qh(n):null;if(i&&a)return r?$h(i,a,this.tree):$h(i,this.tree,a)}pyUnary(e){return e===`-`?$h(`neg`,this.tree):e===`+`?this:void 0}py_abs(){return $h(`abs`,this.tree)}py_sqrt(){return $h(`sqrt`,this.tree)}py_sin(){return $h(`sin`,this.tree)}py_cos(){return $h(`cos`,this.tree)}py_clamp({low:e,high:t}){return $h(`clamp`,this.tree,Qh(e,`low`),Qh(t,`high`))}py_min({other:e}){return $h(`min`,this.tree,Qh(e,`other`))}py_max({other:e}){return $h(`max`,this.tree,Qh(e,`other`))}py_solid(){return new Kh(this.tree)}py_at({x:e,y:t,z:n}){let r=fp(e)||Array.isArray(e)?Ch(xh(e),`at`):[U(e,`x`),U(t??0,`y`),U(n??0,`z`)],i,a;try{i=rh(this.tree),a=i(...r)}catch(e){V(e.message)}for(let e of i.notes??[])eg?.(`at(): ${e}`);let o=ah(a,r);return o&&V(o),a}};async function ng(e,t){await t.settlePart?.();let n=t.partInfo?.();n||V(`a field as a thickness needs a part: load one first`);let r=t.partCenter?.()??[0,0,0],i=n.min.map((e,t)=>e+r[t]),a=n.max.map((e,t)=>e+r[t]),o=Math.max(...a.map((e,t)=>e-i[t]))/47||1,s=i.map((e,t)=>{let n=Math.max(2,Math.ceil((a[t]-e)/o)+3);return Array.from({length:n},(t,n)=>Math.round((e-o+n*o)*1e4)/1e4)}),c;try{c=rh(e.tree,{step:Math.max(o/2,.1)})}catch(e){V(e.message)}for(let e of c.notes)t.log?.(e);let l=[],u=1/0,d=-1/0,f=0;for(let e of s[2])for(let t of s[1])for(let n of s[0]){let r=Math.round(c(n,t,e)*1e4)/1e4,i=ah(r,[n,t,e]);i&&V(i),l.push(r),u=Math.min(u,r),d=Math.max(d,r),f+=r}d>0||V(`the field is never above 0 mm in the part (largest ${d}), so it can't be a thickness`);let p=.001,m=Math.max(u,p),h=Math.max(d,m+p),g={name:`Field ${uh(e.tree)}`.slice(0,80),count:l.length,axes:s,values:l,valueRange:[u,d],frame:`source`,sourceCenter:[...r],mean:Math.max(p,Math.round(f/l.length*1e4)/1e4)};return oe(g),{source:`data`,data:g,range:[m,h],thickness:[m,h],curve:`linear`}}var rg={type:[`name`],spacing:[`x`,`y=`,`z=`],thickness:[`value`],rotate:[`z`],phase:[`x=`,`y=`,`z=`],anchor:[`where`],grade:[`axis`,`cell_end=`,`thickness_end=`],level:[`offset`,`end=`,`axis=`],shell:[`thickness`,`coverage=`,`cavity=`,`faces=`,`blend=`],no_shell:[],fields:[`*layers`,`minimum=`,`maximum=`],thickness_from_analysis:[`minimum`,`maximum`,`strength=`,`volume=`,`mass=`,`density=`],distance_grade:[`outer`,`radius`,`point=`,`end=`,`surface=`,`faces=`,`path=`,`smooth=`,`target=`,`minimum=`,`maximum=`,`ramp=`],region:[`shape`,`mode=`,`thickness=`,`change=`,`band=`,`cell=`],clear_regions:[],joints:[`fillet=`,`scale=`],edge_struts:[`angle=`,`diameter=`],attach:[`band=`,`extra=`],cylindrical:[`center=`,`sectors=`,`bore=`,`axial=`,`straight=`],spherical:[`center=`,`sectors=`,`bore=`,`bands=`,`polar_cutoff=`],remove_loose_pieces:[`on=`],sharp_edges:[`on=`],surface_ties:[`on=`],quality:[`level`],sample_spacing:[`mm`],mesher:[`name`,`tolerance=`,`min_feature=`],short_beams:[`diameter`,`max_length`],csv_thickness:[`file`,`units=`,`frame=`,`outside=`,`blend=`],drain_holes:[`diameter=`,`count=`,`sides=`],keep_imported:[],set:[`**settings`],get:[`name`],settings:[],copy:[]},ig=class e extends dp{static pyTypeName=`lattice`;static pyParams=rg;constructor(e,t){super(),this.p=e,this.host=t}pyRepr(){let e=this.p;return e.stochastic?`<${e.pattern} lattice, spacing ${e.stochastic.minimumSpacing} mm, beams ${e.stochastic.diameter} mm>`:`<${e.pattern} lattice, cell ${e.cellDimensions?e.cellDimensions.join(` × `):e.cell} mm, thickness ${e.thickness} mm>`}get stochastic(){return!!this.p.stochastic}periodicOnly(e){this.stochastic&&V(`${e} isn't available for ${this.p.pattern} lattices`),ph.includes(this.p.pattern)&&V(`${e} isn't available for surface mesh lattices`)}py_type({name:e}){let t=Dh(e);return this.stochastic&&V(`use voronoi(), surface_voronoi() or delaunay() to make a stochastic lattice`),this.p.pattern=t,this}py_spacing({x:e,y:t,z:n}){return this.periodicOnly(`spacing`),this.p.cell=U(e,`x`,{above:0}),H(t)||H(n)?this.p.cellDimensions=[this.p.cell,U(t??e,`y`,{above:0}),U(n??e,`z`,{above:0})]:delete this.p.cellDimensions,this}async py_thickness({value:e}){if(this.stochastic&&V(`set beam diameters with voronoi(diameter=...)`),e instanceof tg){this.periodicOnly(`thickness(field)`);let t=await ng(e,this.host);return this.p.thickness=t.data.mean,this.p.thicknessFields={minimum:le,layers:[t]},this.p.radialThickness&&!this.p.radialThickness.target&&delete this.p.radialThickness,this.p.gradient=`none`,this}return this.p.thickness=U(e,`thickness`,{above:0}),this}py_rotate({z:e}){return this.periodicOnly(`rotate()`),this.p.rotationZ=U(e,`z`),this}py_phase({x:e,y:t,z:n}){return this.periodicOnly(`phase()`),this.p.phase=[e??0,t??0,n??0].map((e,t)=>U(e,`xyz`[t])),this}py_anchor({where:e}){return this.periodicOnly(`anchor()`),typeof e==`string`?(this.p.anchor=Th(e,`anchor`,[`min`,`center`]),delete this.p.anchorPoint):(this.p.anchor=`custom`,this.p.anchorPoint=Ch(xh(e),`anchor`)),this}py_grade({axis:e,cell_end:t,thickness_end:n}){return this.periodicOnly(`grade()`),e===null||e===`none`?(this.p.gradient=`none`,this):(this.p.gradient=Th(e,`axis`,[`x`,`y`,`z`]),delete this.p.thicknessFields,delete this.p.radialThickness,this.p.cellEnd=H(t)?U(t,`cell_end`,{above:0}):this.p.cell,this.p.thicknessEnd=H(n)?U(n,`thickness_end`,{above:0}):this.p.thickness,this)}py_level({offset:e,end:t,axis:n}){return Oe(this.p.pattern)||V(`level() is for the TPMS sheets (gyroid, diamond, primitive, iwp, neovius)`),U(e,`offset`)?this.p.tpmsOffset=e:delete this.p.tpmsOffset,H(t)||H(n)?(H(t)&&H(n)||V(`level() needs both end and axis to vary the level`),this.p.tpmsOffsetGrade={axis:Th(n,`axis`,[`x`,`y`,`z`]),end:U(t,`end`)}):delete this.p.tpmsOffsetGrade,this}py_shell({thickness:e,coverage:t,cavity:n,faces:r,blend:i}){this.stochastic&&V(`stochastic lattices don't have a shell setting`),this.p.shell=U(e,`thickness`,{min:0});for(let e of[`cavityShell`,`shellFaces`,`shellBlend`])delete this.p[e];if(this.p.shellCoverage=Th(t??(H(r)?`faces`:H(n)?`separate`:`all`),`coverage`,vh),this.p.shellCoverage===`separate`?this.p.cavityShell=U(n??.8,`cavity`,{above:0}):H(n)&&V(`cavity= needs coverage="separate"`),this.p.shellCoverage===`faces`?this.p.shellFaces=ag(r,this.host):H(r)&&V(`faces= needs coverage="faces"`),H(i)&&U(i,`blend`,{min:0})>0&&(this.p.shellBlend=i),!this.p.shell){this.p.shellCoverage=`all`;for(let e of[`cavityShell`,`shellFaces`,`shellBlend`])delete this.p[e]}return this}py_no_shell(){return this.py_shell({thickness:0})}async py_fields({layers:e,minimum:t,maximum:n}){if(this.periodicOnly(`fields()`),!e.length)return delete this.p.thicknessFields,this;let r=e.length===1&&Array.isArray(e[0])?e[0]:e,i=[];for(let e of r)i.push(e instanceof tg?new Ih(await ng(e,this.host)):e);return this.p.thicknessFields={minimum:H(t)?U(t,`minimum`,{above:0}):le,...H(n)?{maximum:U(n,`maximum`,{above:0})}:{},layers:i.map((e,t)=>{e instanceof Ih||V(`fields() takes fields like surface_field(...) or a field value, not ${mp(e)}`,`TypeError`);let{combine:n,...r}=Oh(e.layer);return t?{...r,combine:n??`max`}:r})},this.p.radialThickness&&!this.p.radialThickness.target&&delete this.p.radialThickness,this.p.gradient=`none`,this}async py_thickness_from_analysis({minimum:e,maximum:t,strength:n,volume:r,mass:i,density:a}){this.periodicOnly(`thickness_from_analysis()`),this.host.gradeFromAnalysis||V(`thickness_from_analysis() needs a part and analyse() first`),H(r)&&H(i)&&V(`give volume= or mass=, not both`),H(i)&&!H(a)&&V(`mass= needs the material density=, in g/cm³`);let o={minimum:U(e,`minimum`,{above:0}),maximum:U(t,`maximum`,{above:0}),strength:H(n)?U(n,`strength`,{min:0,max:2}):.5,mode:H(r)?`volume`:H(i)?`mass`:`range`,...H(r)?{target:U(r,`volume`,{above:0})}:{},...H(i)?{target:U(i,`mass`,{above:0}),materialDensity:U(a,`density`,{above:0})}:{}};o.maximum<o.minimum&&V(`maximum must be at least minimum`);let{thicknessFields:s,...c}=this.toSettings(),l;try{l=await this.host.gradeFromAnalysis(c,o)}catch(e){V(`thickness_from_analysis(): ${e.message}`)}let u={...l.layer,data:Fh(l.layer.data,this.host)},d=(this.p.thicknessFields?.layers??[]).filter(e=>!e.data?.analysis).map(({combine:e,...t})=>({...t,combine:e??`max`}));return this.p.thicknessFields={minimum:o.minimum,maximum:o.maximum,layers:[u,...d]},this.p.radialThickness&&!this.p.radialThickness.target&&delete this.p.radialThickness,this.p.gradient=`none`,this}py_distance_grade({outer:e,radius:t,point:n,end:r,surface:i,faces:a,path:o,smooth:s,target:c,minimum:l,maximum:u,ramp:d}){this.periodicOnly(`distance_grade()`),[H(n),i===!0,H(a),H(o)].filter(Boolean).length!==1&&V(`distance_grade() needs one of point=, surface=True, faces= or path=`);let f={};i===!0?f.surface=!0:H(a)?f.faces=ag(a,this.host):H(o)?(f.smooth=!!s,f.path=xh(o).map((e,t)=>Ch(e,`path[${t}]`))):(f.center=Ch(xh(n),`point`),H(r)&&(f.end=Ch(xh(r),`end`)));let p=Th(c??`lattice`,`target`,[`lattice`,`shell`,`offset`]);return p!==`lattice`&&(f.target=p),f.radius=U(t,`radius`,{above:0}),f.outer=U(e,`outer`),H(l)&&(f.minimum=U(l,`minimum`)),H(u)&&(f.maximum=U(u,`maximum`)),H(d)&&(f.ramp=xh(d).map((e,t)=>wh(e,`ramp[${t}]`))),this.p.radialThickness=f,p===`lattice`&&delete this.p.thicknessFields,this.p.gradient=`none`,this}async py_region({shape:e,mode:t,thickness:n,change:r,band:i,cell:a}){this.periodicOnly(`region()`);let o;if(e instanceof Kh){this.host.bodyRegion||V(`region() with a body needs the studio`);let t,n=[];try{let r=await this.host.bodyRegion(qh(e));({positions:t,notes:n=[]}=ArrayBuffer.isView(r)||Array.isArray(r)?{positions:r}:r)}catch(e){V(`region(): ${e.message}`)}for(let e of n)this.host.log?.(`region(): ${e}`);o={shape:`mesh`,name:uh(e.tree),positions:Array.from(t)}}else e instanceof zh?o=Oh(e.region):V(`region() takes a shape like box(...), sphere(...) or cylinder(...), or a body`,`TypeError`);let s={...o,mode:Th(t??`exclude`,`mode`,yh)};return s.mode===`reinforce`&&(s.thickness=U(n??2,`thickness`,{above:0})),s.mode===`thickness`&&(s.delta=U(r??.4,`change`),s.band=U(i??1,`band`,{above:0})),s.mode===`lattice`&&(s.shape!==`box`&&V(`cell-size regions must be boxes(...)`),s.cell=U(a??3,`cell`,{above:0}),s.band=U(i??1,`band`,{above:0})),this.p.regions=[...this.p.regions??[],s],this}py_clear_regions(){return this.p.regions=[],this}py_joints({fillet:e,scale:t}){let n={};H(e)&&U(e,`fillet`,{min:0})&&(n.fillet=e),H(t)&&U(t,`scale`,{min:1,max:3})!==1&&(n.nodeScale=t);let r=Object.keys(n).length>0;return this.stochastic?r?this.p.stochastic.joints=n:delete this.p.stochastic.joints:(!fh.includes(this.p.pattern)&&this.p.pattern!==`custom`&&V(`joints() is for strut lattices`),r?this.p.strutJoints=n:delete this.p.strutJoints),this}py_edge_struts({angle:e,diameter:t}){return this.stochastic&&V(`edge struts aren't available for stochastic lattices`),e===0||t===0?(delete this.p.featureEdges,this):(this.p.featureEdges={angle:U(e??30,`angle`,{above:0,max:179}),diameter:U(t??1.2,`diameter`,{above:0})},this)}py_attach({band:e,extra:t}){return this.periodicOnly(`attach()`),e===0?(delete this.p.attachment,this):(this.p.attachment={band:U(e??2,`band`,{above:0}),extraThickness:U(t??.6,`extra`,{min:0})},this)}conformal(e,{center:t,sectors:n,bore:r,axial:i,straight:a,bands:o,polar_cutoff:s}){if(this.periodicOnly(`${e}()`),delete this.p.cylindrical,delete this.p.spherical,t===null)return this;let c={center:Ch(xh(t??[0,0,0]),`center`),sectors:U(n??8,`sectors`,{min:3,whole:!0}),bore:U(r??4,`bore`,{above:0})};return e===`cylindrical`?(c.axial=U(i??8,`axial`,{above:0}),a===!0&&(c.straight=!0)):(c.bands=U(o??4,`bands`,{min:2,whole:!0}),c.polarCutoff=U(s??35,`polar_cutoff`,{above:0,max:89.999})),this.p[e]=c,this}py_cylindrical(e){return this.conformal(`cylindrical`,e)}py_spherical(e){return this.conformal(`spherical`,e)}toggle(e,t,n){return Eh(t,n)?this.p[e]=!0:delete this.p[e],this}py_remove_loose_pieces({on:e}){return this.toggle(`removeLoosePieces`,e,`on`)}py_surface_ties({on:e}){return this.toggle(`surfaceTies`,e,`on`)}py_sharp_edges({on:e}){return Eh(e,`on`)?delete this.p.sharpEdges:this.p.sharpEdges=!1,this}target(){return this.stochastic?this.p.stochastic:this.p}py_quality({level:e}){let t=this.target();return t.quality=Th(e,`quality`,gh),delete t.sampleSpacing,!this.stochastic&&this.p.mesher===`webgpu-tolerance`&&(this.p.mesher=`standard`),this}py_sample_spacing({mm:e}){let t=this.target();return t.quality=`balanced`,t.sampleSpacing=U(e,`spacing`,{above:0}),this}py_mesher({name:e,tolerance:t,min_feature:n}){return this.stochastic&&V(`stochastic lattices use their own mesher`),this.p.mesher=Th(e,`mesher`,_h),delete this.p.meshTolerance,delete this.p.meshMinFeature,this.p.mesher===`webgpu-tolerance`?(this.p.quality=`fine`,delete this.p.sampleSpacing,this.p.meshTolerance=U(t??.2,`tolerance`,{above:0}),H(n)&&U(n,`min_feature`,{min:0})>0&&(this.p.meshMinFeature=n)):(H(t)||H(n))&&V(`tolerance= and min_feature= are for the "webgpu-tolerance" mesher`),this}py_short_beams({diameter:e,max_length:t}){return this.stochastic||V(`short_beams() is for voronoi and delaunay lattices`),e===null?(delete this.p.stochastic.diameterOverride,this):(this.p.stochastic.diameterOverride={diameter:U(e,`diameter`,{above:0}),maximumLength:U(t,`max_length`,{above:0})},this)}py_csv_thickness({file:e,units:t,frame:n,outside:r,blend:i}){if(this.periodicOnly(`csv_thickness()`),e===null)return delete this.p.csvThickness,this;let a=e=>e.partCenter?.()??null,o;if(Nh(e))o={...Ph(this.host,e)},delete o.sourceCenter,o.frame===`source`&&(o.sourceCenter=[...a(this.host)??V(`load the part before reading source-coordinate data`)]);else{let s=Th(n??`center`,`frame`,[`center`,`min`,`source`]),c=Th(r??`clamp`,`outside`,[`clamp`,`base`,`blend`]);c===`blend`&&!H(i)&&V(`outside="blend" needs blend= (mm)`),o=Mh(e,()=>g(jh(this.host,e),Th(t??`mm`,`units`,[`mm`,`cm`,`in`]),s,c,a(this.host)??void 0,H(i)?U(i,`blend`,{above:0}):void 0))}return Mh(e,()=>T(o)),this.p.csvThickness=o,this}py_drain_holes({diameter:e,count:t,sides:n}){this.periodicOnly(`drain_holes()`),this.p.shell>0||V(`drain_holes() needs a shell: call .shell(...) first`),this.host.drainHoles||V(`drain holes need a part`);let r={diameter:U(e??2.5,`diameter`,{above:0}),perSide:U(t??1,`count`,{min:1,max:12,whole:!0}),sides:{both:[`bottom`,`top`],bottom:[`bottom`],top:[`top`]}[Th(n??`both`,`sides`,[`both`,`bottom`,`top`])]},{regions:i,message:a}=Mh(`drain_holes()`,()=>this.host.drainHoles(this.toSettings(),r));return a&&this.host.log(a),this.p.regions=[...this.p.regions??[],...i],this}py_keep_imported(){let e=this.host.getSettings();for(let t of bh)e[t]!==void 0&&(this.p[t]=e[t]);e.thicknessFields?.layers.some(e=>e.source===`data`)&&(this.p.thicknessFields=e.thicknessFields);let t=(e.regions??[]).filter(e=>e.shape===`mesh`);return t.length&&(this.p.regions=[...(this.p.regions??[]).filter(e=>e.shape!==`mesh`),...t]),this}py_set({settings:e}){for(let[t,n]of e.entries())n===null?delete this.p[t]:this.p[t]=xh(n);return this}py_get({name:e}){return Sh(this.p[e])}py_settings(){return Sh(this.p)}py_copy(){return new e(Oh(this.p),this.host)}toSettings(){let e=Oh(this.p);if(e.stochastic)return{pattern:e.pattern,stochastic:e.stochastic};let t=cf(e.pattern);return t.surface&&(e.cell=8),t.solid&&(e.thickness=1),e.gradient??=`none`,e.gradient===`none`&&(e.cellEnd=e.cell,e.thicknessEnd=e.thickness),t.periodic||(e.rotationZ=0,e.phase=[0,0,0],e.anchor=`min`,delete e.anchorPoint,delete e.cellDimensions),t.regions||(e.regions=[]),e}};function ag(e,t){if(e instanceof Rh)return e.ranges||V(`faces= takes STEP faces; "${e.name}" is a selection on an STL part, which has no CAD faces`),e.ranges;let n=xh(e);return n===!0||n===void 0?t.chosenFaces():(Array.isArray(n)&&n.every(e=>Array.isArray(e)&&e.length===2&&e.every(Number.isInteger))||V(`faces= takes chosen_faces()`,`TypeError`),n)}function og(e,t=8,n=1.2){return{pattern:e,cell:t,thickness:n,anchor:`min`,regions:[],rotationZ:0,phase:[0,0,0],gradient:`none`,cellEnd:t,thicknessEnd:n,shell:0,shellCoverage:`all`,quality:`balanced`,mesher:`standard`}}function sg(e,t){let n=U(t.spacing??4,`spacing`,{above:0}),r=U(t.diameter??.8,`diameter`,{above:0}),i={seed:U(t.seed??1,`seed`,{min:0,max:0xffffffff,whole:!0}),minimumSpacing:n,maximumSpacing:H(t.end_spacing)?U(t.end_spacing,`end_spacing`,{min:n}):n,minimumLength:U(t.min_length??0,`min_length`,{min:0}),largestComponent:Eh(t.largest_only??!1,`largest_only`),connectBoundary:e===`voronoi`&&Eh(t.connect_boundary??!1,`connect_boundary`),surfaceSeeds:e===`voronoi`&&Eh(t.surface_seeds??!1,`surface_seeds`),diameter:r,endDiameter:H(t.end_diameter)?U(t.end_diameter,`end_diameter`,{above:0}):r,quality:`balanced`};return e===`foam`?i.foam={connections:U(t.connections??4,`connections`,{min:2,max:12,whole:!0}),direction:Th(t.direction??`z`,`direction`,[`x`,`y`,`z`]),influence:U(t.influence??.5,`influence`,{min:0,max:.9})}:e===`branched`?i.branches={direction:Th(t.direction??`z`,`direction`,[`x`,`y`,`z`,`-x`,`-y`,`-z`]),influence:U(t.influence??.5,`influence`,{min:0,max:.9})}:(H(t.connections)||H(t.direction)||H(t.influence))&&V(`connections is for foam(); direction and influence are for foam() and branched()`),e!==`voronoi`&&(t.connect_boundary||t.surface_seeds)&&V(`connect_boundary and surface_seeds are for voronoi()`),{pattern:e,stochastic:i}}var cg=e=>({triangles:e.triangles??null,volume:e.topology?.volume??null,density:e.relativeDensity??null,seconds:e.seconds??null,engine:e.engine===`native`?`native`:`browser`,closed:e.topology?!e.topology.openEdges&&!e.topology.nonManifoldEdges:null,reused:!!e.reused});function lg(e,t,n,r){return t.every(e=>typeof e==`number`)?r(...t):new tg({kind:`math`,op:e,args:t.map((t,r)=>Qh(t,n[r]??e))})}function ug(e){eg=t=>e.log?.(t);let t=t=>new ig(t,e),n=e=>e==null?null:(e instanceof ig||V(`expected a lattice, not ${mp(e)}`,`TypeError`),e),r=async t=>{let r=n(t);if(!r)return;let{ignored:i=[]}=await e.applySettings(r.toSettings())??{};i.length&&e.log(`Note: ${r.p.pattern} doesn't use ${i.map(kh).join(`, `)}, so ${i.length===1?`it was`:`they were`} left out.`)},i=e=>B(e.replaceAll(`-`,`_`),[`spacing=`,`diameter=`,`end_spacing=`,`end_diameter=`,`seed=`,`min_length=`,`largest_only=`,`connect_boundary=`,`surface_seeds=`,...e===`foam`?[`connections=`,`direction=`,`influence=`]:e===`branched`?[`direction=`,`influence=`]:[]],n=>t(sg(e,n))),a=(e,t,n)=>B(`${e}_field`,[...t,`range`,`thickness`,`curve=`,`combine=`],t=>Lh(e,n(t),t));return{lattice:B(`lattice`,[`type`,`cell=`,`thickness=`],({type:e,cell:n,thickness:r})=>{let i=Dh(e);return t(og(i,H(n)?U(n,`cell`,{above:0}):8,H(r)?U(r,`thickness`,{above:0}):1.2))}),voronoi:i(`voronoi`),surface_voronoi:i(`surface-voronoi`),delaunay:i(`delaunay`),foam:i(`foam`),branched:i(`branched`),current_design:B(`current_design`,[],()=>t(Oh(e.getSettings()))),custom_cell:B(`custom_cell`,[`file`,`cell=`,`thickness=`],({file:n,cell:r,thickness:i})=>{let a=Nh(n)?Ph(e,n):Mh(n,()=>Ve(jh(e,n))),o={nodes:a?.nodes,beams:a?.beams};return Mh(n,()=>Rt(o)),t({...og(`custom`,H(r)?U(r,`cell`,{above:0}):8,H(i)?U(i,`thickness`,{above:0}):1.2),customCell:o})}),face_cell:B(`face_cell`,[`file`,`cell=`,`thickness=`],({file:n,cell:r,thickness:i})=>{let a=Ph(e,n),o={nodes:a?.nodes,faces:a?.faces};return Mh(n,()=>Ae(o)),t({...og(`custom-face`,H(r)?U(r,`cell`,{above:0}):8,H(i)?U(i,`thickness`,{above:0}):1.2),faceCell:o})}),solid_cell:B(`solid_cell`,[`file`,`cell=`],({file:n,cell:r})=>{let i=Ah(e,n),a=Nh(n)?Ph(e,n):Mh(n,()=>rc(i.base64===void 0?new TextEncoder().encode(i.text):ec(i.base64)));return(!Array.isArray(a)||!a.length||a.length%9||!a.every(e=>Number.isFinite(e)&&e>=0&&e<=1))&&V(`${n}: use a closed STL with every triangle in the 0–1 cube`),t({...og(`custom-solid`,H(r)?U(r,`cell`,{above:0}):8,1),solidCell:a})}),surface_field:a(`surface`,[],()=>({})),point_field:a(`point`,[`point`],({point:e})=>({point:Ch(xh(e),`point`)})),line_field:a(`line`,[`start`,`end`],({start:e,end:t})=>{let n=Ch(xh(e),`start`),r=Ch(xh(t),`end`);return n.every((e,t)=>e===r[t])&&V(`the line needs two different points`),{point:n,end:r}}),axis_field:a(`axis`,[`axis`],({axis:e})=>({axis:Th(e,`axis`,[`x`,`y`,`z`])})),data_field:B(`data_field`,[`file`,`range`,`thickness`,`units=`,`curve=`,`combine=`],t=>{let n;return Nh(t.file)?(n={...Ph(e,t.file)},delete n.sourceCenter):n=Mh(t.file,()=>dt(jh(e,t.file),Th(t.units??`mm`,`units`,[`mm`,`cm`,`m`,`in`]))),n=Fh(n,e),Mh(t.file,()=>oe(n)),Lh(`data`,{data:n},t)}),box:B(`box`,[`center`,`size`],({center:e,size:t})=>{let n=xh(t),r=typeof n==`number`?[n,n,n]:Ch(n,`size`);return new zh({shape:`box`,center:Ch(xh(e),`center`),size:r.map(e=>U(e,`size`,{above:0}))})}),sphere:B(`sphere`,[`center`,`radius`],({center:e,radius:t})=>new zh({shape:`sphere`,center:Ch(xh(e),`center`),size:[2*U(t,`radius`,{above:0})]})),cylinder:B(`cylinder`,[`center`,`radius`,`height`],({center:e,radius:t,height:n})=>new zh({shape:`cylinder`,center:Ch(xh(e),`center`),size:[2*U(t,`radius`,{above:0}),U(n,`height`,{above:0})]})),rounded_box:B(`rounded_box`,[`center`,`size`,`radius`],({center:e,size:t,radius:n})=>{let r=Wh(t,`size`,{above:0}),i=U(n,`radius`,{min:0});return i>Math.min(...r)/2&&V(`radius must be at most half the smallest side (${Math.min(...r)/2} mm)`),new Kh({kind:`rounded_box`,center:Ch(xh(e),`center`),size:r,radius:i})}),cone:B(`cone`,[`center`,`radius_bottom`,`radius_top`,`height`],({center:e,radius_bottom:t,radius_top:n,height:r})=>{let i=U(t,`radius_bottom`,{min:0}),a=U(n,`radius_top`,{min:0});return i+a>0||V(`a cone needs radius_bottom or radius_top above 0`),new Kh({kind:`cone`,center:Ch(xh(e),`center`),radius_bottom:i,radius_top:a,height:U(r,`height`,{above:0})})}),capsule:B(`capsule`,[`start`,`end`,`radius`],({start:e,end:t,radius:n})=>new Kh({kind:`capsule`,start:Ch(xh(e),`start`),end:Ch(xh(t),`end`),radius:U(n,`radius`,{above:0})})),torus:B(`torus`,[`center`,`ring_radius`,`tube_radius`],({center:e,ring_radius:t,tube_radius:n})=>new Kh({kind:`torus`,center:Ch(xh(e),`center`),major:U(t,`ring_radius`,{above:0}),minor:U(n,`tube_radius`,{above:0})})),clearance:B(`clearance`,[`body`,`other`,`gap`],({body:e,other:t,gap:n})=>new Kh({kind:`subtract`,a:qh(e,`clearance()`),b:{kind:`offset`,distance:U(n,`gap`,{above:0}),body:qh(t,`clearance()`)},blend:0})),solid:B(`solid`,[`field`],({field:e})=>(e instanceof tg||V(`solid() takes a field, not ${mp(e)}`,`TypeError`),new Kh(e.tree))),coordinate:B(`coordinate`,[`axis`],({axis:e})=>new tg({kind:`coordinate`,axis:Uh(e,`axis`)})),...Object.fromEntries(Ce.map(e=>[e,B(e,[`cell=`],({cell:t})=>new tg({kind:`tpms`,type:e,cell:Wh(t??8,`cell`,{above:0})}))])),noise:B(`noise`,[`scale=`,`seed=`],({scale:e,seed:t})=>new tg({kind:`noise`,scale:U(e??10,`scale`,{above:0}),seed:U(t??1,`seed`,{whole:!0})})),cellular_noise:B(`cellular_noise`,[`scale=`,`seed=`],({scale:e,seed:t})=>new tg({kind:`cellular_noise`,scale:U(e??10,`scale`,{above:0}),seed:U(t??1,`seed`,{whole:!0})})),clamp:B(`clamp`,[`value`,`low`,`high`],({value:e,low:t,high:n})=>lg(`clamp`,[e,t,n],[`value`,`low`,`high`],(e,t,n)=>Math.max(t,Math.min(n,e)))),mix:B(`mix`,[`a`,`b`,`t`],({a:e,b:t,t:n})=>lg(`mix`,[e,t,n],[`a`,`b`,`t`],(e,t,n)=>e*(1-n)+t*n)),smooth_step:B(`smooth_step`,[`value`,`low`,`high`],({value:e,low:t,high:n})=>lg(`smooth_step`,[e,t,n],[`value`,`low`,`high`],(e,t,n)=>{let r=Math.max(0,Math.min(1,n===t?0:(e-t)/(n-t)));return r*r*(3-2*r)})),ramp:B(`ramp`,[`value`,`range`,`to`],({value:e,range:t,to:n})=>{let[r,i]=wh(xh(t),`range`),[a,o]=wh(xh(n),`to`);return lg(`ramp`,[e,r,i,a,o],[`value`],(e,t,n,r,i)=>r+(i-r)*Math.max(0,Math.min(1,n===t?0:(e-t)/(n-t))))}),import_part:B(`import_part`,[`file`],async({file:t})=>(typeof t==`string`&&t.trim()||V(`import_part() takes a file name, like import_part("bracket.step")`,`TypeError`),e.readPart||V(`import_part() is not available here`),new Kh({kind:`mesh`,positions:await e.readPart(t)}))),part_body:B(`part_body`,[],async()=>{await e.settlePart?.();let t=e.partBodyPositions?.();return t||V(`no part is loaded`),new Kh({kind:`mesh`,positions:t})}),set_part:B(`set_part`,[`body`,`detail=`],async({body:t,detail:n})=>(e.setPartBody||V(`set_part() needs the studio`),e.setPartBody(qh(t,`set_part()`),Th(n??`balanced`,`detail`,[`coarse`,`balanced`,`fine`])))),fill:B(`fill`,[`body`,`design`,`detail=`],async({body:t,design:n,detail:r})=>(n instanceof ig||V(`fill() takes a body and a lattice design, not ${mp(n)}`,`TypeError`),e.setPartBody||V(`fill() needs the studio`),await e.setPartBody(qh(t,`fill()`),Th(r??`balanced`,`detail`,[`coarse`,`balanced`,`fine`])),n)),shell_and_fill:B(`shell_and_fill`,[`body`,`design`,`thickness`,`detail=`],async({body:t,design:n,thickness:r,detail:i})=>{n instanceof ig||V(`shell_and_fill() takes a body and a lattice design, not ${mp(n)}`,`TypeError`),e.setPartBody||V(`shell_and_fill() needs the studio`);let a=U(r,`thickness`,{above:0});return await e.setPartBody(qh(t,`shell_and_fill()`),Th(i??`balanced`,`detail`,[`coarse`,`balanced`,`fine`])),await n.py_shell({thickness:a}),n}),view_field:B(`view_field`,[`field`,`axis=`,`at=`,`range=`,`contours=`],async({field:t,axis:n,at:r,range:i,contours:a})=>{!(t instanceof tg)&&!Jh(t)&&V(`view_field() takes a field or a body, not ${mp(t)}`,`TypeError`),e.viewField||V(`view_field() needs the 3D view`);let o=t instanceof tg?t.tree:qh(t),s={tree:o,label:uh(o),axis:Uh(n??`z`,`axis`),at:H(r)?U(r,`at`):void 0,range:H(i)?wh(xh(i),`range`):void 0,contours:H(a)?U(a,`contours`,{min:0}):void 0};s.range&&!(s.range[1]>s.range[0])&&V(`range must go from low to high`);try{await e.viewField(s)}catch(e){V(e.message)}return null}),hide_field:B(`hide_field`,[],()=>(e.hideField?.(),null)),faces:B(`faces`,[`name`],async({name:t})=>{typeof t!=`string`&&V(`faces() takes the name of a selection, like faces("bolt faces")`,`TypeError`),e.namedSelection||V(`faces() needs a part`);let{ids:n,ranges:r}=await e.namedSelection(t);return new Rh(t,n,r??null)}),chosen_faces:B(`chosen_faces`,[],()=>{let t=e.chosenFaces();return t.length||V(`no STEP faces are selected. Open a STEP part and use Part → Select faces for fields first`),Sh(t)}),load_case:B(`load_case`,[`fixed=`,`loaded=`,`force=`,`modulus=`,`poisson=`,`face_angle=`,`spacing=`,`held=`],async t=>{e.setLoadCase||V(`load_case() needs a part`),H(t.fixed)&&H(t.held)&&V(`load_case() takes fixed= or its old name held=, not both`,`TypeError`);let n=H(t.fixed)?t.fixed:t.held;for(let[e,r]of[[`fixed`,n],[`loaded`,t.loaded],[`force`,t.force]])H(r)||V(`load_case() is missing the argument '${e}'`,`TypeError`);let r=(e,t)=>{let n=e instanceof Rh?null:xh(e);return e instanceof Rh?[...e.ids]:(Array.isArray(n)&&n.length||V(`${t} must be a list of face numbers like [0, 3] or faces("name")`,`TypeError`),n.map((e,n)=>U(e,`${t}[${n}]`,{min:0,whole:!0})))},i={held:r(n,`fixed`),loaded:r(t.loaded,`loaded`),force:Ch(xh(t.force),`force`),youngsModulus:H(t.modulus)?U(t.modulus,`modulus`,{above:0}):2e3,poissonRatio:H(t.poisson)?U(t.poisson,`poisson`,{above:-1,max:.4999}):.35,...H(t.face_angle)?{faceAngle:U(t.face_angle,`face_angle`,{above:0,max:180})}:{},...H(t.spacing)?{spacing:U(t.spacing,`spacing`,{above:0})}:{}};try{await e.setLoadCase(i)}catch(e){V(`load_case(): ${e.message}`)}return null}),analyse:B(`analyse`,[`spacing=`],async({spacing:t})=>{e.analyse||V(`analyse() needs a part`);let n;try{n=await e.analyse(H(t)?U(t,`spacing`,{above:0}):void 0)}catch(e){V(`analyse(): ${e.message}`)}return new up(`analysis`,{compliance:n.compliance,largest_displacement:n.largestDisplacement,spacing:n.spacing,voxels:n.voxels,engine:n.engine,seconds:n.seconds})}),check_design:B(`check_design`,[`solid=`,`finest=`],async({solid:t,finest:n})=>{e.checkDesign||V(`check_design() needs a part`);let r;try{r=await e.checkDesign(t===!0?`solid`:`built`,H(n)?U(n,`finest`,{above:0}):void 0)}catch(e){V(`check_design(): ${e.message}`)}return new up(`check`,{design:r.label,volume:r.volume,compliance:r.compliance,displacement:r.displacement,spacing:r.spacing,verified:r.verified,reasons:r.reasons,seconds:r.seconds})}),show:B(`show`,[`design`],async({design:e})=>(await r(e),null)),build:B(`build`,[`design=`],async({design:t})=>{await r(t);let n=await e.build();return n.reused&&e.log(`build(): nothing changed since the last build, so it was reused.`),new up(`build`,cg(n))}),export:B(`export`,[`format=`],async({format:t})=>(await e.exportMesh(Th(t??`stl`,`format`,[`stl`,`3mf`])),null)),load_sample:B(`load_sample`,[],async()=>(await e.loadSample(),null)),shape_part:B(`shape_part`,[`grow=`,`fill_corners=`,`round_edges=`,`hollow=`,`detail=`],async t=>{let n={};return H(t.grow)&&U(t.grow,`grow`)&&(n.offset=t.grow),H(t.fill_corners)&&U(t.fill_corners,`fill_corners`,{min:0})&&(n.fillCorners=t.fill_corners),H(t.round_edges)&&U(t.round_edges,`round_edges`,{min:0})&&(n.roundEdges=t.round_edges),H(t.hollow)&&U(t.hollow,`hollow`,{min:0})&&(n.hollow=t.hollow),Object.keys(n).length||V(`shape_part() needs at least one of grow=, fill_corners=, round_edges= or hollow=`),e.shapePart(n,Th(t.detail??`balanced`,`detail`,[`coarse`,`balanced`,`fine`]))}),restore_part:B(`restore_part`,[],async()=>(await e.restorePart(),null)),part:B(`part`,[],async()=>{await e.settlePart?.();let t=e.partInfo();t||V(`no part is loaded`);let n=e=>pp(e.map(e=>Math.round(e*1e4)/1e4));return new up(`part`,{name:t.name,size:n(t.size),min:n(t.min),max:n(t.max),volume:t.volume===null||t.volume===void 0?null:Math.round(t.volume*100)/100,triangles:t.triangles,closed:t.closed})})}}var dg=Object.keys(rg),fg={spacing:`Seed spacing (mm)`,end_spacing:`End seed spacing (mm)`,diameter:`Strut diameter (mm)`,end_diameter:`End strut diameter (mm)`,seed:`Random seed`,min_length:`Minimum strut length (mm)`,largest_only:`Keep largest body only`,connect_boundary:`Connect to boundary`,surface_seeds:`Seeds on surface`,connections:`Connectivity per node`,direction:`Growth direction`,influence:`Directional bias (0–0.9)`},pg={range:`Distance range (mm)`,thickness:`Thickness range (mm)`,curve:`Ramp`,combine:`Combine with previous`},mg={lattice:{title:`Periodic lattice`,help:`A unit cell repeated on a Cartesian grid and trimmed to the part. Sheet (TPMS) cells take a wall thickness, strut cells a strut diameter.`,inputs:{type:`Unit cell`,cell:`Cell size (mm)`,thickness:`Wall / strut thickness (mm)`}},voronoi:{title:`Voronoi lattice`,help:`Stochastic strut lattice on the edges of Voronoi cells around random seeds. Seed spacing can grade from spacing to end_spacing; the seed makes it repeatable.`,inputs:fg},surface_voronoi:{title:`Surface Voronoi`,help:`Voronoi struts on the part surface only (a conformal skin network).`,inputs:fg},delaunay:{title:`Delaunay lattice`,help:`Stochastic strut lattice on the edges of a Delaunay tetrahedralisation of random seeds.`,inputs:fg},foam:{title:`Directional foam`,help:`Each node connects to its nearest neighbours, biased towards one direction for anisotropic stiffness.`,inputs:fg},branched:{title:`Branched lattice`,help:`Tree-like struts growing from one side of the part, without closed loops.`,inputs:fg},current_design:{title:`Design from the panels`,help:`The lattice currently set in the settings panels.`},custom_cell:{title:`Imported strut cell`,help:`A strut unit cell read from a CSV or JSON file in the project files.`,inputs:{file:`Cell file`,cell:`Cell size (mm)`,thickness:`Strut diameter (mm)`}},face_cell:{title:`Imported face cell`,help:`A unit cell made of faces, read from a JSON file in the project files.`,inputs:{file:`Cell file`,cell:`Cell size (mm)`,thickness:`Wall thickness (mm)`}},solid_cell:{title:`Imported solid cell`,help:`A solid unit cell read from an STL in the 0–1 cube.`,inputs:{file:`Cell file`,cell:`Cell size (mm)`}},type:{title:`Unit cell type`,help:`Changes the unit cell of a periodic lattice.`,inputs:{name:`Unit cell`}},spacing:{title:`Cell size`,help:`Cell size along X, Y and Z. Unequal values stretch the cell.`,inputs:{x:`Cell size X (mm)`,y:`Cell size Y (mm)`,z:`Cell size Z (mm)`}},thickness:{title:`Thickness`,help:`Uniform wall or strut thickness.`,inputs:{value:`Thickness (mm)`}},rotate:{title:`Rotate cells`,help:`Rotates the lattice grid about the Z axis.`,inputs:{z:`Rotation about Z (°)`}},phase:{title:`Phase shift`,help:`Shifts the lattice grid relative to the part, in cells (0–1).`,inputs:{x:`Shift X (cells)`,y:`Shift Y (cells)`,z:`Shift Z (cells)`}},anchor:{title:`Grid origin`,help:`Where the lattice grid starts: "min", "center", or a point (x, y, z) in mm.`,inputs:{where:`Origin`}},grade:{title:`Linear grading`,help:`Grades cell size and thickness linearly along an axis, from the starting values to the end values.`,inputs:{axis:`Grading axis`,cell_end:`End cell size (mm)`,thickness_end:`End thickness (mm)`}},level:{title:`Level-set offset`,help:`Offsets the TPMS level set, which changes the volume fraction without changing the cell size.`,inputs:{offset:`Offset`,end:`End offset`,axis:`Grading axis`}},shell:{title:`Shell`,help:`Keeps a solid skin of this thickness at the part surface. faces= limits it to selected faces; blend= fillets the skin into the lattice.`,inputs:{thickness:`Shell thickness (mm)`,coverage:`Coverage`,cavity:`Cavity`,faces:`Faces`,blend:`Blend radius (mm)`}},no_shell:{title:`No shell`,help:`Removes the solid skin.`},fields:{title:`Thickness fields`,help:`Sets the wall or strut thickness from a stack of fields, combined top to bottom and clamped between the minimum and maximum.`,inputs:{layers:`Field`,minimum:`Minimum thickness (mm)`,maximum:`Maximum thickness (mm)`}},thickness_from_analysis:{title:`Thickness from analysis`,help:`Grades thickness from the strain energy density of the last analysis, fitted to a target volume or mass.`,inputs:{minimum:`Minimum thickness (mm)`,maximum:`Maximum thickness (mm)`,strength:`Grading exponent`,volume:`Target volume (mm³)`,mass:`Target mass (g)`,density:`Material density (g/cm³)`}},distance_grade:{title:`Distance grading`,help:`Grades the lattice with distance from a point, the surface, selected faces or a path.`,inputs:{outer:`Value at the source`,radius:`Grading distance (mm)`,point:`Point (mm)`,end:`End value`,surface:`From surface`,faces:`From faces`,path:`Path`,smooth:`Smooth`,target:`Graded quantity`,minimum:`Minimum`,maximum:`Maximum`,ramp:`Ramp`}},region:{title:`Region`,help:`Applies a rule inside a shape: fill, preserve (solid), exclude (void), reinforce, change thickness or use another cell size.`,inputs:{shape:`Shape`,mode:`Mode`,thickness:`Thickness (mm)`,change:`Thickness change (mm)`,band:`Transition band (mm)`,cell:`Cell size (mm)`}},clear_regions:{title:`Clear regions`,help:`Removes every region rule.`},joints:{title:`Node joints`,help:`Adds material at strut nodes to reduce stress concentration.`,inputs:{fillet:`Node fillet radius (mm)`,scale:`Node scale`}},edge_struts:{title:`Edge struts`,help:`Adds struts along sharp part edges.`,inputs:{angle:`Edge angle (°)`,diameter:`Strut diameter (mm)`}},attach:{title:`Attach to surface`,help:`Thickens the lattice where it meets the skin.`,inputs:{band:`Attachment band (mm)`,extra:`Added thickness (mm)`}},cylindrical:{title:`Cylindrical layout`,help:`Lays the cells out in cylindrical coordinates about an axis.`,inputs:{center:`Axis point (mm)`,sectors:`Sectors`,bore:`Bore radius (mm)`,axial:`Axial cell size (mm)`,straight:`Straight cells`}},spherical:{title:`Spherical layout`,help:`Lays the cells out in spherical coordinates about a point.`,inputs:{center:`Centre (mm)`,sectors:`Sectors`,bore:`Inner radius (mm)`,bands:`Bands`,polar_cutoff:`Polar cut-off (°)`}},remove_loose_pieces:{title:`Remove loose bodies`,help:`Deletes lattice pieces not connected to the main body.`,inputs:{on:`On`}},sharp_edges:{title:`Sharp edges`,help:`Keeps sharp part edges sharp in the mesh.`,inputs:{on:`On`}},surface_ties:{title:`Surface ties`,help:`Joins cut strut ends along the surface.`,inputs:{on:`On`}},quality:{title:`Mesh resolution`,help:`Sampling resolution of the build: draft, balanced or fine.`,inputs:{level:`Resolution`}},sample_spacing:{title:`Sample spacing`,help:`Grid spacing used to sample the lattice before meshing.`,inputs:{mm:`Sample spacing (mm)`}},mesher:{title:`Mesher`,help:`Which meshing algorithm builds the surface.`,inputs:{name:`Mesher`,tolerance:`Tolerance (mm)`,min_feature:`Minimum feature (mm)`}},short_beams:{title:`Short strut diameter`,help:`A different diameter for struts shorter than a length.`,inputs:{diameter:`Strut diameter (mm)`,max_length:`Maximum length (mm)`}},csv_thickness:{title:`Thickness from CSV`,help:`Thickness from point data (x, y, z, value) in a project file.`,inputs:{file:`Data file`,units:`Units`,frame:`Coordinate frame`,outside:`Outside the data`,blend:`Blend (mm)`}},drain_holes:{title:`Drain holes`,help:`Holes through the shell for powder or resin removal.`,inputs:{diameter:`Hole diameter (mm)`,count:`Number of holes`,sides:`Sides`}},keep_imported:{title:`Keep imported regions`,help:`Keeps regions from an imported STL.`},set:{title:`Set settings`,help:`Sets panel settings by name.`},copy:{title:`Copy`,help:`A copy of the design, to change without changing the original.`},surface_field:{title:`Surface distance field`,help:`Thickness ramps with distance from the part surface.`,inputs:pg},point_field:{title:`Point distance field`,help:`Thickness ramps with distance from a point.`,inputs:{point:`Point (mm)`,...pg}},line_field:{title:`Line distance field`,help:`Thickness ramps with distance from a line segment.`,inputs:{start:`Start (mm)`,end:`End (mm)`,...pg}},axis_field:{title:`Axis position field`,help:`Thickness ramps with position along X, Y or Z.`,inputs:{axis:`Axis`,...pg,range:`Position range (mm)`}},data_field:{title:`Data field`,help:`Thickness mapped from imported point data, for example stress from FEA.`,inputs:{file:`Data file`,range:`Value range`,thickness:`Thickness range (mm)`,units:`Units`,curve:`Ramp`,combine:`Combine with previous`}},box:{title:`Box`,help:`Box shape for region rules, centred on a point measured from the part centre.`,inputs:{center:`Centre (mm)`,size:`Size X, Y, Z (mm)`}},sphere:{title:`Sphere`,help:`Sphere shape for region rules, centred on a point measured from the part centre.`,inputs:{center:`Centre (mm)`,radius:`Radius (mm)`}},cylinder:{title:`Cylinder`,help:`Cylinder along Z for region rules, centred on a point measured from the part centre.`,inputs:{center:`Centre (mm)`,radius:`Radius (mm)`,height:`Height (mm)`}},faces:{title:`Named selection`,help:`Faces picked in the view and given a name (Named selections, below). They are found again by position, normal and area when the part changes; if they can't be, the selection is marked lost and this step stops until it is picked again.`,inputs:{name:`Selection`}},chosen_faces:{title:`Selected faces`,help:`The STEP faces selected in the view (Part → Select faces).`},import_part:{title:`Import part`,help:`A part file (STL or STEP) as a body, in the file's own coordinates. Add the file with Files → Add file…; a path such as "parts/bracket.step" finds the file by its name.`,inputs:{file:`Part file`}},part_body:{title:`Part as a body`,help:`The open part as a body, in its file's coordinates, for booleans: part_body() - cylinder(...).`},set_part:{title:`Make part`,help:`Meshes the body (booleans and blends evaluated on a grid) and makes it the part the lattice fills. Detail: coarse, balanced or fine grid.`,inputs:{body:`Body`,detail:`Grid resolution`}},fill:{title:`Fill body`,help:`Makes the body the part, like set_part(), and gives back the design to build in it.`,inputs:{body:`Body`,design:`Lattice design`,detail:`Grid resolution`}},union:{title:`Union`,help:`Joins two bodies (same as +). blend= fillets the joint with about this radius.`,inputs:{other:`Other body`,blend:`Blend radius (mm)`}},subtract:{title:`Subtract`,help:`Cuts the other body away (same as -). blend= rounds the cut edge.`,inputs:{other:`Body to remove`,blend:`Blend radius (mm)`}},intersect:{title:`Intersect`,help:`Keeps only where both bodies are (same as &).`,inputs:{other:`Other body`,blend:`Blend radius (mm)`}},offset:{title:`Offset`,help:`Grows (positive) or shrinks (negative) every surface of the body.`,inputs:{distance:`Offset (mm)`}},move:{title:`Move`,help:`Moves the body by x, y and z.`,inputs:{x:`Move X (mm)`,y:`Move Y (mm)`,z:`Move Z (mm)`}},"body.shell":{title:`Shell body`,help:`Keeps a wall of this thickness at the body's surface: inside it (default), outside it, or centred on it ("both").`,inputs:{thickness:`Wall thickness (mm)`,side:`Side`}},thicken:{title:`Thicken`,help:`A wall of this thickness centred on the surface (a shell on both sides).`,inputs:{thickness:`Wall thickness (mm)`}},"body.rotate":{title:`Rotate body`,help:`Rotates the body about an axis ("x", "y", "z" or a direction), through its bounding-box centre unless center= is given.`,inputs:{angle:`Angle (°)`,axis:`Axis`,center:`Centre (mm)`}},scale:{title:`Scale`,help:`Scales the body about its bounding-box centre (or center=). One factor, or (x, y, z) factors.`,inputs:{factor:`Scale factor`,center:`Centre (mm)`}},mirror:{title:`Mirror`,help:`The mirror image in the plane where the axis equals at= (0 unless given). Add it to the body for a symmetric part.`,inputs:{axis:`Plane normal`,at:`Plane position (mm)`}},array:{title:`Linear pattern`,help:`Copies of the body on a grid: count along X, or (x, y, z) counts, spaced by spacing.`,inputs:{count:`Instances`,spacing:`Pitch (mm)`}},polar_array:{title:`Circular pattern`,help:`Copies of the body turned about an axis through center=. angle= spreads them over less than a full turn.`,inputs:{count:`Instances`,axis:`Axis`,center:`Axis point (mm)`,angle:`Total angle (°)`}},twist:{title:`Twist`,help:`Twists the body about an axis, turning by this many degrees per mm along it. A warp: blends and offsets on top are approximate.`,inputs:{degrees_per_mm:`Twist rate (°/mm)`,axis:`Axis`,center:`Axis point (mm)`}},remap_cylindrical:{title:`Wrap on cylinder`,help:`Wraps the XY plane around the Z axis at this radius: X becomes arc length, Y height and Z the distance outward. A flat plate becomes a tube.`,inputs:{radius:`Wrap radius (mm)`,center:`Axis point (mm)`}},remap_spherical:{title:`Wrap on sphere`,help:`Wraps the XY plane onto a sphere of this radius: X becomes longitude arc, Y latitude arc and Z the distance outward.`,inputs:{radius:`Sphere radius (mm)`,center:`Centre (mm)`}},distance:{title:`Distance field`,help:`The signed distance from the body's surface (negative inside) as a field.`},rounded_box:{title:`Rounded box`,help:`A box with every edge rounded.`,inputs:{center:`Centre (mm)`,size:`Size (mm)`,radius:`Edge radius (mm)`}},cone:{title:`Cone`,help:`A cone or truncated cone along Z, centred on center.`,inputs:{center:`Centre (mm)`,radius_bottom:`Base radius (mm)`,radius_top:`Top radius (mm)`,height:`Height (mm)`}},capsule:{title:`Capsule`,help:`A rod with hemispherical ends between two points.`,inputs:{start:`Start point (mm)`,end:`End point (mm)`,radius:`Radius (mm)`}},torus:{title:`Torus`,help:`A ring around the Z axis.`,inputs:{center:`Centre (mm)`,ring_radius:`Major radius (mm)`,tube_radius:`Minor radius (mm)`}},clearance:{title:`Clearance`,help:`The body with room cut for the other body plus a gap all round, for print-in-place assemblies.`,inputs:{body:`Body`,other:`Mating body`,gap:`Clearance gap (mm)`}},solid:{title:`Solid from field`,help:`The body where the field is below zero. Fields go on forever: intersect with a box to give it a size.`,inputs:{field:`Field`}},coordinate:{title:`Coordinate field`,help:`The X, Y or Z coordinate as a field, in mm.`,inputs:{axis:`Axis`}},gyroid:{title:`Gyroid field`,help:`Approximate signed distance (mm) from a gyroid surface. abs(f) - t / 2 makes a sheet t thick.`,inputs:{cell:`Cell size (mm)`}},diamond:{title:`Diamond field`,help:`Approximate signed distance (mm) from a Schwarz diamond surface.`,inputs:{cell:`Cell size (mm)`}},primitive:{title:`Schwarz P field`,help:`Approximate signed distance (mm) from a Schwarz primitive surface.`,inputs:{cell:`Cell size (mm)`}},iwp:{title:`IWP field`,help:`Approximate signed distance (mm) from a Schoen I-WP surface.`,inputs:{cell:`Cell size (mm)`}},neovius:{title:`Neovius field`,help:`Approximate signed distance (mm) from a Neovius surface.`,inputs:{cell:`Cell size (mm)`}},noise:{title:`Gradient noise`,help:`Smooth random field from about -1 to 1, with features about scale mm apart. The seed makes it repeatable.`,inputs:{scale:`Feature size (mm)`,seed:`Random seed`}},cellular_noise:{title:`Cellular noise`,help:`Distance (mm) to the nearest of random points about scale mm apart.`,inputs:{scale:`Point spacing (mm)`,seed:`Random seed`}},clamp:{title:`Clamp`,help:`Holds the value between low and high.`,inputs:{value:`Value`,low:`Lower limit`,high:`Upper limit`}},mix:{title:`Interpolate`,help:`a × (1 − t) + b × t.`,inputs:{a:`Value at t = 0`,b:`Value at t = 1`,t:`Blend factor`}},smooth_step:{title:`Smooth step`,help:`0 below low, 1 above high, a smooth S-curve between.`,inputs:{value:`Value`,low:`Start`,high:`End`}},ramp:{title:`Ramp`,help:`Maps the value from range onto to, linearly, holding the end values outside the range.`,inputs:{value:`Value`,range:`Input range`,to:`Output range`}},abs:{title:`Absolute value`,help:`The field's absolute value: abs() of a distance is distance from the surface on both sides.`},sqrt:{title:`Square root`,help:`The square root of the field (0 where it is negative).`},sin:{title:`Sine`,help:`The sine of the field (radians).`},cos:{title:`Cosine`,help:`The cosine of the field (radians).`},min:{title:`Minimum`,help:`The smaller of the two fields at each point.`,inputs:{other:`Other field`}},max:{title:`Maximum`,help:`The larger of the two fields at each point.`,inputs:{other:`Other field`}},at:{title:`Probe`,help:`The field's value at a point.`,inputs:{x:`X (mm)`,y:`Y (mm)`,z:`Z (mm)`}},view_field:{title:`Field view`,help:`Shows the field (or a body's distance) on a coloured section plane over the 3D view, with contour lines, a white zero line and a probe. The panel moves the plane.`,inputs:{field:`Field or body`,axis:`Plane normal`,at:`Plane position (mm)`,range:`Colour range`,contours:`Contour interval`}},hide_field:{title:`Hide field view`,help:`Removes the field view plane.`},shell_and_fill:{title:`Shell and fill body`,help:`Makes the body the part with a solid skin of this thickness, and gives back the design to build in it.`,inputs:{body:`Body`,design:`Lattice design`,thickness:`Skin thickness (mm)`,detail:`Grid resolution`}},load_case:{title:`Load case`,help:`Linear static load case: fixed faces have zero displacement; the force is spread evenly over the loaded faces.`,inputs:{fixed:`Fixed faces`,held:`Fixed faces`,loaded:`Loaded faces`,force:`Force X, Y, Z (N)`,modulus:`Young's modulus (MPa)`,poisson:`Poisson's ratio`,face_angle:`Face split angle (°)`,spacing:`Voxel size (mm)`},oldInputs:[`held`]},analyse:{title:`Static analysis`,help:`Linear static solve on voxels: displacement and strain energy density.`,inputs:{spacing:`Voxel size (mm)`}},check_design:{title:`Check built design`,help:`Analyses the built mesh (or the full solid) under the load case on three voxel grids, each finer, and adds it to the results table. Verified when the compliance settles within 2%.`,inputs:{solid:`Full solid instead`,finest:`Finest voxel size (mm)`}},show:{title:`Show`,help:`Puts the design into the panels and the preview, without building.`,inputs:{design:`Design`}},build:{title:`Build mesh`,help:`Generates the lattice mesh. The result has .triangles, .volume, .density and .seconds.`,inputs:{design:`Design`}},export:{title:`Export mesh`,help:`Saves the built mesh as STL or 3MF, in mm.`,inputs:{format:`Format`}},load_sample:{title:`Sample block`,help:`Loads the 30 mm sample block as the part.`},shape_part:{title:`Modify body`,help:`Remeshes the part as an implicit body: offset, fillet internal corners, round external edges, or shell it. Steps run in that order.`,inputs:{grow:`Offset (mm)`,fill_corners:`Internal fillet radius (mm)`,round_edges:`External round radius (mm)`,hollow:`Shell wall (mm)`,detail:`Grid resolution`}},restore_part:{title:`Restore body`,help:`Returns to the part as imported, before Modify body.`},part:{title:`Part properties`,help:`The part: .name, .size, .min, .max, .volume.`},print:{title:`Print`,help:`Writes values to the output under the history.`}},hg=null;function gg(){if(hg)return hg;let e={};for(let[t,n]of Object.entries(ug({})))if(n instanceof op){let r=mg[t]?.oldInputs??[];e[t]=n.params.filter(e=>!r.includes(e.name))}let t=e=>e.startsWith(`**`)?{name:e.slice(2),kind:`kwargs`}:e.startsWith(`*`)?{name:e.slice(1),kind:`varargs`}:{name:e.replace(/=$/,``),kind:`normal`,optional:e.endsWith(`=`)};return hg={functions:e,methods:Object.fromEntries(Object.entries({...Xh,...Vh,...rg}).map(([e,n])=>[e,n.map(t)])),bodyMethods:Object.fromEntries(Object.entries(Vh).filter(([e])=>rg[e]).map(([e,n])=>[e,n.map(t)]))},hg}function _g(e,t){let n=mg[e]?.inputs?.[t];if(n)return n;let r=String(t).replaceAll(`_`,` `);return r.charAt(0).toUpperCase()+r.slice(1)}var vg=`simplicit.history.view`,yg=`simplicit.history.auto-run`,bg=e=>document.getElementById(e);function xg(e,t,n){let r=e.slice(t.open+1,n.start),i=e.slice(n.end,t.close);if(/^\s*,/.exec(i)){let t=/^\s*,[ \t]*(\n[ \t]*)?/.exec(i)[0],a=/(\n[ \t]*|[ \t]*)$/.exec(r)[0];return i.slice(t.length).trim()?e.slice(0,n.start-a.length)+a+e.slice(n.end+t.length):e.slice(0,n.start-a.length)+e.slice(n.end+/^\s*,[ \t]*/.exec(i)[0].length)}let a=/,\s*$/.exec(r),o=a?t.open+1+a.index:n.start;return e.slice(0,o)+e.slice(n.end)}function Sg({editor:e,highlight:t,setCode:n,run:r,showLine:i,isRunning:a,selections:o}){let s=bg(`history-steps`),c=bg(`step-panel`),l=bg(`history-auto-run`),u=null,d={items:[],steps:[]},f=`steps`;try{f=localStorage.getItem(vg)===`code`?`code`:`steps`}catch{}try{l.checked=localStorage.getItem(yg)!==`off`}catch{l.checked=!0}l.addEventListener(`change`,()=>{try{localStorage.setItem(yg,l.checked?`on`:`off`)}catch{}});function p(e){f=e;for(let e of document.querySelectorAll(`[data-history-view]`))e.setAttribute(`aria-pressed`,String(e.dataset.historyView===f));document.querySelector(`.script-pane`)?.setAttribute(`data-history-view`,f);try{localStorage.setItem(vg,f)}catch{}f===`steps`&&_()}for(let e of document.querySelectorAll(`[data-history-view]`))e.addEventListener(`click`,()=>p(e.dataset.historyView));let m=()=>d.steps?.find(e=>u!==null&&e.line<=u&&u<=e.endLine)??null,h;function g(){clearTimeout(h),h=setTimeout(_,120)}function _(){clearTimeout(h),d=Zp(e.value),v(),S()}function v(){if(f!==`steps`)return;let e=[];if(d.error){let e=document.createElement(`li`);e.className=`history-error`,e.textContent=`${d.error.describe?.()??d.error.message} Fix it in the Code view.`;let t=document.createElement(`button`);t.type=`button`,t.className=`text-button`,t.textContent=`Show in code`,t.addEventListener(`click`,()=>{p(`code`),i(d.error.line??1)}),e.append(` `,t),s.replaceChildren(e);return}let n=m();for(let r of d.items){let a=document.createElement(`li`);if(r.kind===`section`){a.className=`history-section`,a.textContent=r.title,e.push(a);continue}a.className=`history-row`;let o=document.createElement(`button`);o.type=`button`,o.className=`history-step`,o.dataset.line=r.line,o.setAttribute(`aria-pressed`,String(r===n));let s=document.createElement(`span`);s.className=`history-n`,s.textContent=r.index+1;let c=document.createElement(`span`);c.className=`history-body`;let l=document.createElement(`pre`);if(l.innerHTML=t(r.text).replace(/\n$/,``),c.append(l),r.note){let e=document.createElement(`span`);e.className=`history-note`,e.textContent=r.note,c.prepend(e)}o.append(s,c),o.addEventListener(`click`,()=>b(r.line)),o.addEventListener(`dblclick`,()=>{p(`code`),i(r.line)}),a.append(o),e.push(a),r===n&&e.push(y())}if(d.steps.length)n||e.push(y());else{let t=document.createElement(`li`);t.className=`history-empty`,t.textContent=`No steps yet. Add one from the ribbon above, or write code in the Code view.`,e.push(t)}s.replaceChildren(...e)}function y(){let e=document.createElement(`li`);return e.className=`history-marker`,e.textContent=`next step goes here`,e}function b(e){u=e,v(),S()}function x(e){let t=document.createElement(`div`);return t.className=`step-label`,t.textContent=e,t}function S(){let e=d.error?null:m();if(!e){let e=document.createElement(`div`);e.className=`step-intro`,e.append(x(`Step`));let t=document.createElement(`p`);t.className=`micro`,t.textContent=d.error?`The script has an error, so its steps can't be read. Fix it in the Code view.`:`Select a step in the history to see what it does and edit its inputs. New steps from the ribbon go after the selected step, or before the build if none is selected.`,e.append(t),c.replaceChildren(e,...o?[o.renderSection(``)]:[]),o?.highlight([]);return}let t=$p(e,gg()),n=document.createElement(`section`);n.className=`step-head`,n.append(x(`Step ${e.index+1}${e.target?` · ${e.target}`:``}`));let r=t.filter(e=>e.depth===0),a=document.createElement(`div`);a.className=`step-fn`,a.textContent=r.length?r.map(e=>e.name).join(` · `):e.type===`Assign`?`value`:e.type.toLowerCase(),n.append(a);let s=r[0]&&mg[r[0].help??r[0].name];if(s){let e=document.createElement(`p`);e.className=`step-help`,e.textContent=s.help,n.append(e)}if(e.note){let t=document.createElement(`p`);t.className=`micro`,t.textContent=e.note,n.append(t)}let l=[n],u=o&&qs(e.text).length;u&&l.push(o.renderSection(e.text));let f=new Set([r[0]?.name]);for(let e of t)l.push(w(e,t,f.has(e.name))),f.add(e.name);if(!t.length){let e=document.createElement(`section`);e.className=`step-section`;let t=document.createElement(`p`);t.className=`micro`,t.textContent=`This step has no inputs to edit here. Edit it in the Code view.`,e.append(t),l.push(e)}let h=document.createElement(`section`);h.className=`step-section step-actions`,h.append(C(`Edit in code`,`secondary`,()=>{p(`code`),i(e.line)}),C(`Delete step`,`secondary danger`,()=>D(e))),l.push(h),o&&(u||l.push(o.renderSection(e.text)),o.highlight(qs(e.text))),c.replaceChildren(...l)}function C(e,t,n){let r=document.createElement(`button`);return r.type=`button`,r.className=t,r.textContent=e,r.addEventListener(`click`,n),r}function w(e,t,n){let r=document.createElement(`section`);r.className=`step-section`;let i=mg[e.help??e.name],a=document.createElement(`div`);a.className=`step-op`;let o=document.createElement(`code`);if(o.textContent=`${e.method?`.`:``}${e.name}()`,a.append(o),i?.title&&a.append(` ${i.title}`),r.append(a),i?.help&&!n){let e=document.createElement(`p`);e.className=`micro`,e.textContent=i.help,r.append(e)}let s=n=>t.some(t=>t.depth===e.depth+1&&t.start>=n.valueStart&&t.close<n.end);for(let t of e.inputs)r.append(T(e,t,s(t)));if(e.missing.length){let t=document.createElement(`details`);t.className=`step-more`;let n=document.createElement(`summary`);n.textContent=`Optional inputs (${e.missing.length})`,t.append(n);for(let n of e.missing)t.append(T(e,{name:n,value:``,missing:!0},!1));r.append(t)}if(!e.inputs.length&&!e.missing.length){let e=document.createElement(`p`);e.className=`micro`,e.textContent=`No inputs.`,r.append(e)}return r}function T(e,t,n){let r=document.createElement(`label`);r.className=`step-input`;let i=document.createElement(`span`);i.textContent=_g(e.help??e.name,t.name),i.title=t.name;let a=document.createElement(`input`);return a.type=`text`,a.spellcheck=!1,a.value=n?t.value.replace(/\s+/g,` `):t.value,a.dataset.input=t.name,a.setAttribute(`aria-label`,`${e.name} ${_g(e.help??e.name,t.name)}`),t.missing&&(a.placeholder=`default`),n?(a.readOnly=!0,a.title=`Edit this input in its own section below`):(a.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),a.blur()),e.key===`Escape`&&(a.value=t.value,a.blur())}),a.addEventListener(`change`,()=>E(e,t,a.value.trim()))),r.append(i,a),r}function E(t,i,o){if(a()){_();return}let s=e.value,c;if(i.missing){if(!o)return;c=tm(s,t,i.name,o)}else if(!o)c=xg(s,t,i);else{if(o===i.value)return;c=em(s,i,o)}n(c),l.checked&&r()}function D(t){let r=e.value.split(`
`);r.splice(t.line-1,t.endLine-t.line+1),u=null,n(r.join(`
`))}return p(f),{refresh:_,scheduleRefresh:g,select:b,get selectedStep(){return m()},get view(){return f},setView:p}}var Cg={open:`M3.5 7.5V18a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5V9a1.5 1.5 0 0 0-1.5-1.5h-7L10 5H5A1.5 1.5 0 0 0 3.5 6.5z`,box:`M12 3 20 7.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9`,sphere:`M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12c3 3 15 3 18 0`,cylinder:`M5 6c0-3 14-3 14 0v12c0 3-14 3-14 0zM5 6c0 3 14 3 14 0`,pick:`M5 3l12 6-5 2-2 5zM13 13l5 5`,offset:`M7 7h10v10H7zM4 4h16v16H4z`,fillet:`M4 20V10a6 6 0 0 1 6-6h10`,round:`M4 20V9a5 5 0 0 1 5-5h11M8 20v-9a3 3 0 0 1 3-3h9`,shell:`M4 6h16v12H4zM7 9h10v6H7z`,restore:`M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11`,gyroid:`M3 15c3-8 6-8 9 0s6 8 9 0M3 9c3 8 6 8 9 0`,diamond:`M12 3l9 9-9 9-9-9zM12 7l5 5-5 5-5-5z`,primitive:`M4 12a8 8 0 0 1 16 0M4 12a8 8 0 0 0 16 0M12 4v16`,strut:`M4 4l16 16M20 4 4 20M12 3v18`,bcc:`M4 4h16v16H4zM4 4l16 16M20 4 4 20`,voronoi:`M4 6l6-2 5 4-1 6-6 2-4-4zM15 8l5-1M14 14l4 5M8 16l-1 5`,foam:`M7 7a3 3 0 1 0 0 .1M17 8a3 3 0 1 0 0 .1M12 17a3 3 0 1 0 0 .1M9 9l2 5M15 10l-2 4`,delaunay:`M4 18 12 4l8 14zM12 4v14M4 18l8-5 8 5`,rotate:`M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5`,grade:`M4 20h16M6 20v-3M10 20v-6M14 20v-9M18 20V6`,joints:`M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM4 4l6 6M20 4l-6 6M4 20l6-6M20 20l-6-6`,holes:`M4 5h16v14H4zM9 12a2 2 0 1 0 0 .1M15 12a2 2 0 1 0 0 .1`,region:`M3.5 3.5h11v11h-11zM9.5 9.5h11v11h-11z`,quality:`M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM4 16h4v4H4z`,loose:`M5 5h6v6H5zM15 15h4v4h-4zM14 6l3-3M17 10l3-3`,field:`M4 18c4-10 12-10 16 0M8 18c2-5 6-5 8 0`,point:`M12 3v4M12 17v4M3 12h4M17 12h4M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z`,line:`M5 19 19 5M5 19a1.5 1.5 0 1 0 0 .1M19 5a1.5 1.5 0 1 0 0 .1`,axis:`M4 20h16M4 20V4M4 20l6-6M8 20v-2M12 20v-2M16 20v-2`,data:`M4 5h16v14H4zM4 10h16M4 15h16M10 5v14`,load:`M12 3v12M7 10l5 5 5-5M5 20h14`,fix:`M4 20h16M7 20l3-6h4l3 6M9 14V6h6v8`,run:`M7 4.8v14.4L19 12z`,analysis:`M4 20V10M10 20V4M16 20v-7M21 20H3`,show:`M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z`,build:`M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4zM4 7.4l8 4.6 8-4.6M12 12v9.2`,export:`M12 4v11M7.5 10.5 12 15l4.5-4.5M4.5 19.5h15`,results:`M5 12l4 4 10-10`,settings:`M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4`,sample:`M5 5h14v14H5z`,union:`M9 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15 7a6 6 0 1 0 0 12 6 6 0 0 0 0-12`,cone:`M12 3 5 19c0 2 14 2 14 0zM5 19c0-2 14-2 14 0`,capsule:`M9 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z`,torus:`M12 6c-5 0-9 2.7-9 6s4 6 9 6 9-2.7 9-6-4-6-9-6zM9 12c0-1 1.3-1.5 3-1.5s3 .5 3 1.5-1.3 1.5-3 1.5-3-.5-3-1.5z`,mirror:`M12 3v18M9 6 4 18h5zM15 6l5 12h-5z`,pattern:`M3 9h5v6H3zM10 9h5v6h-5zM17 9h4v6h-4z`,polar:`M12 3a3 3 0 1 0 0 .1M19 15a3 3 0 1 0 0 .1M5 15a3 3 0 1 0 0 .1M12 12v-6M12 12l5 3M12 12l-5 3`,twist:`M7 3c0 6 10 6 10 12M17 3c0 6-10 6-10 12M7 15v6M17 15v6`,measure:`M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2`,subtract:`M9 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15 9v8M11 13h8`,intersect:`M12 7.5a6 6 0 0 1 0 9 6 6 0 0 1 0-9zM9 5a6 6 0 1 0 0 12M15 7a6 6 0 1 1 0 12`},wg=[{name:`Part`,groups:[{name:`Import`,buttons:[{label:`Open part`,icon:`open`,press:`open-button`,title:`Open an STL or STEP part, or a project`},{label:`Sample block`,icon:`sample`,step:`load_sample()`,title:`Use the 30 mm sample block as the part`},{label:`Import part`,icon:`open`,step:`{n:part} = import_part("part.step")`,press:`script-add-file`,title:`A part file as a body: add the STL or STEP file, then put its name in the step`}]},{name:`Combine`,buttons:[{label:`Union`,icon:`union`,step:`{n:body} = part_body() + box(center=(0, 0, 20), size=(10, 10, 10))`,title:`Join bodies (+). Use .union(other, blend=r) for a fillet at the joint`},{label:`Subtract`,icon:`subtract`,step:`{n:body} = part_body() - cylinder(center=(0, 0, 0), radius=3, height=100)`,title:`Cut one body from another (-)`},{label:`Intersect`,icon:`intersect`,step:`{n:body} = part_body() & sphere(center=(0, 0, 0), radius=20)`,title:`Keep where bodies overlap (&)`},{label:`Make part`,icon:`build`,step:`set_part({b})`,title:`Mesh the body and make it the part the lattice fills`}]},{name:`Modify body`,buttons:[{label:`Offset`,icon:`offset`,step:`shape_part(grow=1)`,title:`Offset every surface (negative shrinks)`},{label:`Fillet`,icon:`fillet`,step:`shape_part(fill_corners=1)`,title:`Fillet internal corners`},{label:`Round`,icon:`round`,step:`shape_part(round_edges=1)`,title:`Round external edges`},{label:`Shell`,icon:`shell`,step:`shape_part(hollow=2)`,title:`Hollow the body to a wall thickness`},{label:`Restore`,icon:`restore`,step:`restore_part()`,title:`Back to the part as imported`}]},{name:`Primitives`,buttons:[{label:`Box`,icon:`box`,step:`{n:box} = box(center=(0, 0, 0), size=(10, 10, 10))`,title:`A box, for region rules`},{label:`Sphere`,icon:`sphere`,step:`{n:ball} = sphere(center=(0, 0, 0), radius=5)`,title:`A sphere, for region rules`},{label:`Cylinder`,icon:`cylinder`,step:`{n:cyl} = cylinder(center=(0, 0, 0), radius=5, height=10)`,title:`A cylinder along Z, for region rules`},{label:`Rounded box`,icon:`box`,step:`{n:block} = rounded_box(center=(0, 0, 0), size=(20, 20, 10), radius=2)`,title:`A box with rounded edges (a body)`},{label:`Cone`,icon:`cone`,step:`{n:cone} = cone(center=(0, 0, 0), radius_bottom=5, radius_top=2, height=10)`,title:`A cone or truncated cone along Z (a body)`},{label:`Capsule`,icon:`capsule`,step:`{n:rod} = capsule(start=(0, 0, 0), end=(0, 0, 20), radius=2)`,title:`A rod with round ends between two points (a body)`},{label:`Torus`,icon:`torus`,step:`{n:ring} = torus(center=(0, 0, 0), ring_radius=10, tube_radius=2)`,title:`A ring around Z (a body)`}]},{name:`Transform`,buttons:[{label:`Rotate`,icon:`rotate`,step:`{n:body} = {b}.rotate(angle=90, axis="x")`,title:`Rotate the body about an axis through its centre`},{label:`Mirror`,icon:`mirror`,step:`{n:body} = {b} + {b}.mirror(axis="x", at=0)`,title:`Add the mirror image in a plane (symmetric part)`},{label:`Pattern`,icon:`pattern`,step:`{n:body} = {b}.array(count=(3, 1, 1), spacing=(20, 0, 0))`,title:`Linear pattern of copies`},{label:`Circular`,icon:`polar`,step:`{n:body} = {b}.polar_array(count=6, axis="z", center=(0, 0, 0))`,title:`Circular pattern of copies about an axis`},{label:`Twist`,icon:`twist`,step:`{n:body} = {b}.twist(degrees_per_mm=2, axis="z")`,title:`Twist about an axis (degrees per mm)`},{label:`Wrap`,icon:`cylinder`,step:`{n:body} = {b}.remap_cylindrical(radius=20)`,title:`Wrap the XY plane around a cylinder`},{label:`Shell body`,icon:`shell`,step:`{n:body} = {b}.shell(thickness=2, side="inside")`,title:`A wall of this thickness at the body surface`},{label:`Clearance`,icon:`subtract`,step:`{n:body} = clearance({b}, cylinder(center=(0, 0, 0), radius=3, height=20), gap=0.3)`,title:`Cut room for a mating body plus a gap (print-in-place)`}]},{name:`Inspect`,buttons:[{label:`Measure`,icon:`measure`,press:`measure-tool`,title:`Measure distance, angle or radius on the model (M)`},{label:`Field view`,icon:`field`,step:`view_field(part_body().distance(), axis="z")`,title:`A coloured section plane of a field: here the distance from the part surface`}]},{name:`Select`,buttons:[{label:`Faces`,icon:`pick`,selection:!0,title:`Pick faces in the view as a named selection, used in the code as faces("name")`}]},{name:`Settings`,buttons:[{label:`Part panel`,icon:`settings`,panel:`part`,title:`Units, STEP accuracy, repair and face selection`}]}]},{name:`Lattice`,groups:[{name:`TPMS`,buttons:[{label:`Gyroid`,icon:`gyroid`,step:`design = lattice("gyroid", cell=8, thickness=1)`},{label:`Diamond`,icon:`diamond`,step:`design = lattice("diamond", cell=8, thickness=1)`},{label:`Schwarz P`,icon:`primitive`,step:`design = lattice("primitive", cell=8, thickness=1)`}]},{name:`Strut`,buttons:[{label:`Octet`,icon:`strut`,step:`design = lattice("octet", cell=8, thickness=1)`},{label:`BCC`,icon:`bcc`,step:`design = lattice("bcc", cell=8, thickness=1)`}]},{name:`Stochastic`,buttons:[{label:`Voronoi`,icon:`voronoi`,step:`design = voronoi(spacing=6, diameter=1)`},{label:`Foam`,icon:`foam`,step:`design = foam(spacing=6, diameter=1)`},{label:`Delaunay`,icon:`delaunay`,step:`design = delaunay(spacing=6, diameter=1)`}]},{name:`Modify`,buttons:[{label:`Shell`,icon:`shell`,step:`{d}.shell(1.2)`,title:`Solid skin at the part surface`},{label:`Rotate`,icon:`rotate`,step:`{d}.rotate(15)`,title:`Rotate the cell grid about Z`},{label:`Grade`,icon:`grade`,step:`{d}.grade("z", cell_end=12)`,title:`Grade cell size along an axis`},{label:`Region`,icon:`region`,step:`{d}.region(box(center=(0, 0, 0), size=(10, 10, 10)), "preserve")`,title:`A rule inside a shape: preserve, exclude, reinforce…`},{label:`Joints`,icon:`joints`,step:`{d}.joints(fillet=0.5)`,title:`Node fillets for strut lattices`},{label:`Drain holes`,icon:`holes`,step:`{d}.drain_holes(diameter=2.5)`,title:`Powder or resin drain holes through the shell`}]},{name:`Mesh`,buttons:[{label:`Resolution`,icon:`quality`,step:`{d}.quality("fine")`,title:`Sampling resolution: draft, balanced or fine`},{label:`Loose bodies`,icon:`loose`,step:`{d}.remove_loose_pieces()`,title:`Remove pieces not connected to the main body`}]},{name:`Settings`,buttons:[{label:`Lattice`,icon:`settings`,panel:`geometry`,title:`All lattice settings`},{label:`Placement`,icon:`settings`,panel:`placement`,title:`Layout, cell size, rotation and phase`},{label:`Regions`,icon:`settings`,panel:`regions`,title:`Shell and region settings`}]}]},{name:`Fields`,groups:[{name:`Thickness from`,buttons:[{label:`Surface`,icon:`field`,step:`{d}.fields(surface_field(range=(0, 5), thickness=(1.5, 0.8)))`,title:`Thickness ramps with distance from the surface`},{label:`Point`,icon:`point`,step:`{d}.fields(point_field((0, 0, 0), range=(0, 10), thickness=(1.5, 0.8)))`,title:`Thickness ramps with distance from a point`},{label:`Line`,icon:`line`,step:`{d}.fields(line_field((0, 0, -10), (0, 0, 10), range=(0, 10), thickness=(1.5, 0.8)))`,title:`Thickness ramps with distance from a line`},{label:`Axis`,icon:`axis`,step:`{d}.fields(axis_field("z", range=(-15, 15), thickness=(0.8, 1.5)))`,title:`Thickness ramps along X, Y or Z`}]},{name:`Field values`,buttons:[{label:`Field ramp`,icon:`axis`,step:`{d}.thickness(ramp(coordinate("z"), range=(-15, 15), to=(0.6, 1.4)))`,title:`Thickness as a field expression (here a ramp along Z), any maths on fields`},{label:`Noise`,icon:`foam`,step:`{d}.thickness(1 + 0.3 * noise(scale=10, seed=1))`,title:`Thickness varied by seeded smooth noise`},{label:`Gyroid field`,icon:`gyroid`,step:`{n:body} = solid(gyroid(cell=10).abs() - 0.5) & {b}`,title:`A 1 mm gyroid sheet as a body, cut to the body`}]},{name:`Analysis`,buttons:[{label:`From analysis`,icon:`analysis`,step:`{d}.thickness_from_analysis(minimum=0.5, maximum=1.5)`,title:`Thickness from strain energy density (run an analysis first)`}]},{name:`Settings`,buttons:[{label:`Fields`,icon:`settings`,panel:`variation`,title:`Thickness field stack and grading`}]}]},{name:`Analyse`,groups:[{name:`Set up`,buttons:[{label:`Load case`,icon:`load`,step:`load_case(fixed=faces("fixed"), loaded=faces("loaded"), force=(0, 0, -100))`,title:`Fixed faces, loaded faces and force (N). Make the two selections in the Step panel`},{label:`Select faces`,icon:`fix`,selection:!0,title:`Pick faces in the view as a named selection`}]},{name:`Solve`,buttons:[{label:`Static`,icon:`run`,step:`analysis = analyse()`,title:`Linear static analysis on voxels`}]},{name:`Settings`,buttons:[{label:`Loads`,icon:`settings`,panel:`loads`,title:`Load case and analysis settings`},{label:`Density`,icon:`settings`,panel:`analysis`,title:`Density targets, field probe and slices`}]}]},{name:`Output`,groups:[{name:`Build`,buttons:[{label:`Show`,icon:`show`,step:`show({d})`,title:`Put the design in the panels and preview, without building`},{label:`Build`,icon:`build`,step:`result = build({d})`,title:`Generate the mesh`}]},{name:`Export`,buttons:[{label:`STL step`,icon:`export`,step:`export("stl")`,title:`Add an export step (STL) to the history`},{label:`3MF step`,icon:`export`,step:`export("3mf")`,title:`Add an export step (3MF) to the history`},{label:`Export now`,icon:`export`,press:`export`,title:`Export the current mesh (Ctrl+E)`}]},{name:`Review`,buttons:[{label:`Results`,icon:`results`,tab:`results`,title:`Density, mesh checks, material and export`},{label:`Process`,icon:`settings`,tab:`results`,scrollTo:`process-card`,title:`Choose and edit process limits for this project`},{label:`Overhangs`,icon:`results`,tab:`results`,scrollTo:`check-overhang`,fallback:`review-export`,title:`Review the export first, then check where it may need supports`},{label:`Walls`,icon:`results`,tab:`results`,scrollTo:`check-walls`,fallback:`review-export`,title:`Review the export first, then measure wall thickness`},{label:`Pockets`,icon:`results`,tab:`results`,scrollTo:`check-trapped`,fallback:`review-export`,title:`Review the export first, then check for trapped powder or resin`},{label:`Tools`,icon:`settings`,panel:`tools`,title:`Quad skins, volume warp, presets and sweeps`}]}]}],Tg=`simplicit.ribbon.tab`;function Eg(e,t){for(let n=1;;n++)if(!RegExp(`^\\s*${t}${n}\\s*=`,`m`).test(e))return`${t}${n}`}function Dg(e,t,n=`design`){return e.replaceAll(`{d}`,n).replaceAll(`{b}`,Og(t)).replace(/\{n:(\w+)\}/g,(e,n)=>Eg(t,n))}function Og(e){let t=/^(\w+)\s*=\s*(?:.*\b(?:import_part|part_body|rounded_box|cone|capsule|torus|clearance|solid)\(|.*\.(?:union|subtract|intersect|offset|move|shell|thicken|rotate|scale|mirror|array|polar_array|twist|remap_cylindrical|remap_spherical)\(|.*[+&-]\s*(?:box|sphere|cylinder)\()/gm,n=null;for(let r of e.matchAll(t))n=r[1];return n??`body1`}function kg({addStep:e,openPanel:t,showInspectorTab:n,press:r,newSelectionStep:i}){let a=document.getElementById(`ribbon-tabs`),o=document.getElementById(`ribbon-groups`);if(!a||!o)return null;let s=wg[1].name;try{s=localStorage.getItem(Tg)||s}catch{}wg.some(e=>e.name===s)||(s=wg[0].name);function c(){a.replaceChildren(...wg.map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.role=`tab`,t.id=`ribbon-tab-${e.name.toLowerCase()}`,t.textContent=e.name,t.setAttribute(`aria-selected`,String(e.name===s)),t.tabIndex=e.name===s?0:-1,t.addEventListener(`click`,()=>{s=e.name;try{localStorage.setItem(Tg,s)}catch{}c()}),t.addEventListener(`keydown`,e=>{[`ArrowLeft`,`ArrowRight`].includes(e.key)&&(s=wg[(wg.findIndex(e=>e.name===s)+(e.key===`ArrowRight`?1:wg.length-1))%wg.length].name,c(),a.querySelector(`[aria-selected=true]`)?.focus())}),t}));let l=wg.find(e=>e.name===s);o.setAttribute(`aria-labelledby`,`ribbon-tab-${s.toLowerCase()}`),o.replaceChildren(...l.groups.map(a=>{let o=document.createElement(`div`);o.className=`ribbon-group`,o.role=`group`,o.setAttribute(`aria-label`,a.name);let s=document.createElement(`div`);s.className=`ribbon-buttons`;for(let o of a.buttons){let a=document.createElement(`button`);a.type=`button`,a.className=`ribbon-button`,a.dataset.ribbon=`${l.name}/${o.label}`,a.title=o.title??(o.step?`Add a step: ${o.step.replace(/\{[^}]*\}/g,`…`)}`:o.label),a.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Cg[o.icon]??Cg.settings}"/></svg>`,a.append(Object.assign(document.createElement(`span`),{textContent:o.label})),a.addEventListener(`click`,()=>{if(o.selection&&i?.(),o.step&&e(o.step),o.panel&&!o.step&&t(o.panel),o.press&&r(o.press),o.tab&&n(o.tab),o.scrollTo){let e=document.getElementById(o.scrollTo);(e?.disabled?document.getElementById(o.fallback):e)?.scrollIntoView({block:`center`})}}),s.append(a)}let c=document.createElement(`div`);return c.className=`ribbon-group-label`,c.textContent=a.name,o.append(s,c),o}))}return c(),{render:c,get tab(){return s}}}function Ag(e,{onChange:t,onRename:n}){let r=[],i=null,a=new Map,o=null,s=[],c=null,l=e=>r.find(t=>t.name===e);async function u(){let t=e.partPositions();if(!t)return a=new Map,o=null,a;if(o===t&&r.every(e=>a.has(e.name)))return a;let{faces:n}=await e.faceSegmentation();if(e.partPositions()!==t)return u();let i=e.partSpan(),s=new Map;for(let e of r)s.set(e.name,Ws(e,n,i));return a=s,o=t,a}async function d(t){let n=l(t);n||f(r.length?`there is no selection named "${t}". The selections are ${r.map(e=>`"${e.name}"`).join(`, `)}`:`there is no selection named "${t}". Make one with + New selection in the Step panel, or Part → Faces in the ribbon`),n.refs.length||f(`the selection "${t}" has no faces yet. Press its Pick button and click faces in the view`);let i=(await u()).get(t);i.lost&&f(`the selection "${t}" was lost: ${i.lost} of its ${n.refs.length} faces could not be found on this part. Press its Pick button (shown as "lost, re-pick") and click the faces again`);let a=e.stepFaces();return{ids:i.faces,ranges:a?.length?i.faces.map(e=>[a[e].first,a[e].last]):null}}function f(e){throw Error(e)}function p(){a=new Map,o=null,t(),w(),x()}function m(e=Gs(r)){let t=Ls[r.length%Ls.length];return r.push({name:e,color:t,refs:[]}),p(),e}function h(e){i?.name===e&&b(),r=r.filter(t=>t.name!==e),p()}function g(t,r){r=r.trim();let a=l(t);return!a||!r||r===t?!1:l(r)?(e.showNotice(`A selection called "${r}" already exists.`,!0),!1):(a.name=r,i?.name===t&&(i.name=r),n(t,r),p(),!0)}async function _(t){let n=l(t);if(!n)return;let r=i?.name===t;if(e.stopOtherPicks(),r)return;let a=e.viewer();if(!a||!e.partPositions()){e.showNotice(`Open a part first.`,!0);return}let o;try{e.showNotice(`Finding faces…`),o=await e.faceSegmentation()}catch(t){e.showNotice(t.message,!0);return}let s=Ws(n,o.faces,e.partSpan());i={name:t,faces:new Set(s.faces),segmentation:o,positions:e.partPositions()},document.querySelector(`[data-view="source"]`)?.click(),v(),a.setAnchorPick((e,t)=>{let n=i?.segmentation.tags[t];n!==void 0&&(i.faces.has(n)?i.faces.delete(n):i.faces.add(n),y(),v())}),w(),x()}function v(){if(!i)return;let t=i.faces.size;e.showNotice(`Picking "${i.name}": click faces to add or remove them (${t} face${t===1?``:`s`}). Press Done or Escape to finish.`)}function y(){let e=l(i.name);e&&(e.refs=[...i.faces].sort((e,t)=>e-t).map(e=>Vs(i.segmentation.faces[e])),a.set(e.name,{faces:[...i.faces].sort((e,t)=>e-t),lost:0}),o=i.positions,t(),w(),x())}function b(){i&&(i=null,e.viewer()?.setAnchorPick(null),e.clearNotice(),w(),x())}async function x(){let t=e.viewer(),n=e.partPositions();if(!t)return;let r=i?[i.name]:s;if(!n||!r.length){t.setSelectionFaces?.();return}let a,o;try{a=i?.segmentation??await e.faceSegmentation(),o=i?null:await u()}catch{t.setSelectionFaces?.();return}e.partPositions()===n&&t.setSelectionFaces?.(r.map(e=>l(e)).filter(Boolean).map(e=>({color:e.color,positions:gf(n,a.tags,i?.name===e.name?[...i.faces]:o.get(e.name)?.faces??[])})))}function S(e){let t=e.filter(e=>l(e));t.join(`
`)!==s.join(`
`)&&(s=t,x())}function C(e){return c=document.createElement(`section`),c.className=`step-section step-selections`,c.dataset.code=e??``,T(),c}function w(){c?.isConnected&&T()}async function T(){let t=c,n=document.createElement(`div`);n.className=`step-label`,n.textContent=`Named selections`;let i=qs(t.dataset.code),a=r.map(e=>E(e,i.includes(e.name))),o=i.filter(e=>!l(e)).map(e=>{let t=document.createElement(`div`);t.className=`selection-row`;let n=document.createElement(`span`);n.className=`selection-name warn`,n.textContent=`"${e}" · not made yet`;let r=document.createElement(`button`);return r.type=`button`,r.className=`secondary`,r.textContent=`Make`,r.addEventListener(`click`,()=>{m(e),_(e)}),t.append(Object.assign(document.createElement(`span`),{className:`swatch`}),n,r),t}),s=document.createElement(`button`);s.type=`button`,s.className=`selection-add`,s.id=`selection-add`,s.textContent=`+ New selection from the view`,s.addEventListener(`click`,()=>_(m()));let d=document.createElement(`p`);if(d.className=`micro`,d.textContent=r.length?`Use a selection in the code with faces("name"), for example load_case(fixed=faces("bolt faces"), …) or shell(1, faces=faces("top")).`:`Pick faces in the view and give them a name; the code refers to them with faces("name"), and they are found again when the part changes.`,t.replaceChildren(n,...a,...o,s,d),r.some(e=>e.refs.length)&&e.partPositions()){try{await u()}catch{return}if(t===c)for(let e of t.querySelectorAll(`[data-selection]`))D(e)}}function E(e,t){let n=document.createElement(`div`);n.className=`selection-row`,n.dataset.selection=e.name;let r=document.createElement(`span`);r.className=`swatch`,r.style.background=e.color;let a=document.createElement(`input`);a.className=`selection-name`,a.value=e.name,a.setAttribute(`aria-label`,`Name of selection ${e.name}`),a.addEventListener(`keydown`,t=>{t.key===`Enter`&&a.blur(),t.key===`Escape`&&(a.value=e.name,a.blur())}),a.addEventListener(`change`,()=>{g(e.name,a.value)||(a.value=e.name)});let o=document.createElement(`span`);o.className=`selection-status`;let s=document.createElement(`button`);s.type=`button`,s.className=`secondary selection-pick`;let c=i?.name===e.name;s.textContent=c?`Done`:`Pick`,s.setAttribute(`aria-pressed`,String(c)),s.setAttribute(`aria-label`,`${c?`Done picking`:`Pick faces for`} ${e.name}`),s.addEventListener(`click`,()=>c?b():_(e.name));let l=document.createElement(`button`);return l.type=`button`,l.className=`text-button selection-delete`,l.textContent=`✕`,l.title=t?`Delete this selection (the code still uses it)`:`Delete this selection`,l.setAttribute(`aria-label`,`Delete selection ${e.name}`),l.addEventListener(`click`,()=>h(e.name)),n.append(r,a,o,s,l),t&&n.classList.add(`used`),D(n),n}function D(e){let t=l(e.dataset.selection);if(!t)return;let n=e.querySelector(`.selection-status`),r=e.querySelector(`.selection-pick`),o=i?.name===t.name?i.faces.size:null,s=a.get(t.name),c=o===null&&s?.lost>0,u=o??(s?s.faces.length:t.refs.length);n.textContent=!t.refs.length&&o===null?`no faces`:c?`lost, re-pick`:`${u} face${u===1?``:`s`}`,n.classList.toggle(`warn`,c||!t.refs.length&&o===null),e.classList.toggle(`lost`,c),r.classList.toggle(`warn`,c)}return{get list(){return r},load(e){b(),r=Ks(structuredClone(e??[])),p()},toJSON:()=>structuredClone(r),add:m,remove:h,rename:g,startPicking:_,stopPicking:b,forScript:d,renderSection:C,highlight:S,resolveAll:u,get picking(){return i?.name??null},partChanged(){b(),a=new Map,o=null,w(),x()}}}function jg(e){return Number.isInteger(e)?String(e):e===1/0?`math.inf`:String(Number(e.toPrecision(12)))}function Mg(e,{tuples:t=!1}={}){if(e==null)return`None`;if(e===!0)return`True`;if(e===!1)return`False`;if(typeof e==`number`)return jg(e);if(typeof e==`string`)return JSON.stringify(e);if(Array.isArray(e)){let n=e.map(e=>Mg(e,{tuples:t})).join(`, `);return t?`(${n}${e.length===1?`,`:``})`:`[${n}]`}return`{${Object.entries(e).map(([e,n])=>`${JSON.stringify(e)}: ${Mg(n,{tuples:t})}`).join(`, `)}}`}var Ng=e=>Mg(e,{tuples:!0}),Pg=e=>JSON.stringify(e.replaceAll(`-`,`_`)),Fg=e=>e.filter(Boolean).join(`, `),Ig=/^(-?\d+(\.\d+)?(e[+-]?\d+)?|math\.inf)$/,Lg=e=>{let t=e.filter(Boolean);return t.length<2||t.every(e=>Ig.test(e))?t.join(`, `):`\n    ${t.join(`,
    `)}\n`},W=(e,t,n)=>t===void 0||t===n?``:`${e}=${Mg(t,{tuples:!0})}`;function Rg(e,t,n){let r=[`range=${Ng(e.range)}`,`thickness=${Ng(e.thickness)}`,e.curve&&e.curve!==`linear`?`curve=${JSON.stringify(e.curve)}`:``,t&&e.combine&&e.combine!==`max`?`combine=${JSON.stringify(e.combine)}`:``];switch(e.source){case`surface`:return`surface_field(${Fg(r)})`;case`point`:return`point_field(${Fg([Ng(e.point),...r])})`;case`line`:return`line_field(${Fg([Ng(e.point),Ng(e.end),...r])})`;case`axis`:return`axis_field(${Fg([JSON.stringify(e.axis),...r])})`;case`data`:return`data_field(${Fg([n(`${Hg(e.data?.name)}-data`,Ug(e.data??{})),...r])})`}return null}function zg(e){let[t,n,r]=e.size;return e.shape===`sphere`?`sphere(${Ng(e.center)}, ${jg(t/2)})`:e.shape===`cylinder`?`cylinder(${Ng(e.center)}, ${jg(t/2)}, ${jg(n)})`:`box(${Ng(e.center)}, ${t===n&&n===r?jg(t):Ng(e.size)})`}function Bg(e){let t=e.mode===`reinforce`?[W(`thickness`,e.thickness)]:e.mode===`thickness`?[W(`change`,e.delta),W(`band`,e.band)]:e.mode===`lattice`?[W(`cell`,e.cell),W(`band`,e.band)]:[];return`.region(${Lg([zg(e),JSON.stringify(e.mode),...t])})`}function Vg(e){return(t,n)=>{let r=JSON.stringify(n),i=`${t}.json`;for(let n=2;e[i]!==void 0&&e[i]!==r;n++)i=`${t}-${n}.json`;return e[i]=r,JSON.stringify(i)}}var Hg=e=>String(e??`data`).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``).slice(0,40)||`data`,Ug=({sourceCenter:e,...t})=>t;function Wg(e,t={}){let n=Vg(t),r=[],i=(e,t)=>r.push({keys:e,text:t}),a={...e},o=e=>{let t=a[e];return delete a[e],t},s=!1,c;if(e.stochastic){let t={...e.stochastic},n=e=>{let n=t[e];return delete t[e],n},a=e.pattern.replaceAll(`-`,`_`),l=n(`minimumSpacing`),u=n(`maximumSpacing`),d=n(`diameter`),f=n(`endDiameter`);c=`${a}(${Lg([W(`spacing`,l),u===l?``:W(`end_spacing`,u),W(`diameter`,d),f===d?``:W(`end_diameter`,f),W(`seed`,n(`seed`)),W(`min_length`,n(`minimumLength`),0),W(`largest_only`,n(`largestComponent`),!1),W(`connect_boundary`,n(`connectBoundary`),!1),W(`surface_seeds`,n(`surfaceSeeds`),!1),...e.pattern===`foam`&&t.foam?[W(`connections`,t.foam.connections,4),W(`direction`,t.foam.direction,`z`),W(`influence`,t.foam.influence,.5)]:[],...e.pattern===`branched`&&t.branches?[W(`direction`,t.branches.direction,`z`),W(`influence`,t.branches.influence,.5)]:[]])})`,e.pattern===`foam`&&n(`foam`),e.pattern===`branched`&&n(`branches`);let p=n(`diameterOverride`);p&&i([`stochastic`],`.short_beams(${jg(p.diameter)}, ${jg(p.maximumLength)})`);let m=n(`joints`);m&&i([`stochastic`],`.joints(${Lg([W(`fillet`,m.fillet),W(`scale`,m.nodeScale)])})`);let h=n(`quality`),g=n(`sampleSpacing`);return g===void 0?h&&h!==`balanced`&&i([`stochastic`],`.quality(${JSON.stringify(h)})`):i([`stochastic`],`.sample_spacing(${jg(g)})`),o(`pattern`),o(`stochastic`),Object.keys(t).length&&i([`stochastic`],`.set(stochastic=${Mg({...e.stochastic})})`),{head:c,calls:r,needsImported:s,stochastic:!0}}let l=cf(e.pattern),u=o(`pattern`),d=o(`cell`),f=o(`thickness`),p=[l.surface?``:`cell=${jg(d)}`,l.solid?``:`thickness=${jg(f)}`],m=o(`customCell`),h=o(`faceCell`),g=o(`solidCell`);u===`custom`&&m?c=`custom_cell(${Lg([n(`strut-cell`,m),...p])})`:u===`custom-face`&&h?c=`face_cell(${Lg([n(`face-cell`,h),...p])})`:u===`custom-solid`&&g?c=`solid_cell(${Lg([n(`solid-cell`,g),...p])})`:(c=`lattice(${Lg([Pg(u),...p])})`,(m||h||g)&&i([`customCell`,`faceCell`,`solidCell`],`.set(${Fg([m&&`customCell=${Mg(m)}`,h&&`faceCell=${Mg(h)}`,g&&`solidCell=${Mg(g)}`])})`));let _=o(`cellDimensions`);_&&i([`cellDimensions`,`cell`],`.spacing(${_.map(jg).join(`, `)})`);let v=o(`rotationZ`);v&&i([`rotationZ`],`.rotate(${jg(v)})`);let y=o(`phase`);y?.some(Boolean)&&i([`phase`],`.phase(${Lg([`x`,`y`,`z`].map((e,t)=>y[t]?`${e}=${jg(y[t])}`:``))})`);let b=o(`anchor`),x=o(`anchorPoint`);b===`custom`?i([`anchor`,`anchorPoint`],`.anchor(${Ng(x)})`):b&&b!==`min`&&i([`anchor`,`anchorPoint`],`.anchor(${JSON.stringify(b)})`);let S=o(`gradient`),C=o(`cellEnd`),w=o(`thicknessEnd`);S&&S!==`none`&&i([`gradient`,`cellEnd`,`thicknessEnd`],`.grade(${Lg([JSON.stringify(S),C===d?``:W(`cell_end`,C),w===f?``:W(`thickness_end`,w)])})`);let T=o(`tpmsOffset`),E=o(`tpmsOffsetGrade`);(T||E)&&i([`tpmsOffset`,`tpmsOffsetGrade`],`.level(${Lg([jg(T??0),E?W(`end`,E.end):``,E?W(`axis`,E.axis):``])})`);for(let e of[`cylindrical`,`spherical`]){let t=o(e);t&&i([e],`.${e}(${Lg([W(`center`,t.center),W(`sectors`,t.sectors),W(`bore`,t.bore),W(`axial`,t.axial),W(`straight`,t.straight),W(`bands`,t.bands),W(`polar_cutoff`,t.polarCutoff)])})`)}let D=o(`thicknessFields`);if(D){let e=D.layers.find(e=>e.data?.analysis)?.data.analysis,t=D.layers.filter(e=>!e.data?.analysis);if(t.length){let e=t.map((e,t)=>Rg(e,t,n)),r=[D.minimum===.1?``:W(`minimum`,D.minimum),W(`maximum`,D.maximum)];i([`thicknessFields`],`.fields(\n    ${[...e,...r.filter(Boolean)].join(`,
    `)},\n)`)}e&&i([`thicknessFields`],`.thickness_from_analysis(${Lg([W(`minimum`,e.minimum),W(`maximum`,e.maximum),e.strength===.5?``:W(`strength`,e.strength),e.mode===`volume`?W(`volume`,e.target):``,e.mode===`mass`?W(`mass`,e.target):``,e.mode===`mass`?W(`density`,e.materialDensity):``])})`)}let O=o(`csvThickness`);O&&i([`csvThickness`],`.csv_thickness(${n(`thickness-grid`,Ug(O))})`);let k=o(`radialThickness`);if(k){let e=k.surface?[`surface=True`]:k.faces?[`faces=chosen_faces()`]:k.path?[W(`path`,k.path),k.smooth?`smooth=True`:``]:[W(`point`,k.center),W(`end`,k.end)];i([`radialThickness`],`.distance_grade(${Lg([W(`outer`,k.outer),W(`radius`,k.radius),...e,k.target?W(`target`,k.target):``,W(`minimum`,k.minimum),W(`maximum`,k.maximum),k.ramp?`ramp=${Mg(k.ramp,{tuples:!0})}`:``])})`)}let A=o(`shell`),j=o(`shellCoverage`),ee=o(`cavityShell`),M=o(`shellFaces`),te=o(`shellBlend`);A&&i([`shell`,`shellCoverage`,`cavityShell`,`shellFaces`,`shellBlend`],`.shell(${Lg([jg(A),j&&j!==`all`&&j!==`faces`&&j!==`separate`?W(`coverage`,j):``,j===`separate`?W(`cavity`,ee):``,j===`faces`&&M?`faces=chosen_faces()`:``,W(`blend`,te)])})`);for(let e of o(`regions`)??[])e.shape===`mesh`?s=!0:r.push({keys:[`regions`],text:Bg(e),region:e});let ne=o(`attachment`);ne&&i([`attachment`],`.attach(${Lg([`band=${jg(ne.band)}`,`extra=${jg(ne.extraThickness)}`])})`);let N=o(`strutJoints`);N&&i([`strutJoints`],`.joints(${Lg([W(`fillet`,N.fillet),W(`scale`,N.nodeScale)])})`);let re=o(`featureEdges`);re&&i([`featureEdges`],`.edge_struts(${Lg([`angle=${jg(re.angle)}`,`diameter=${jg(re.diameter)}`])})`),o(`removeLoosePieces`)&&i([`removeLoosePieces`],`.remove_loose_pieces()`),o(`surfaceTies`)&&i([`surfaceTies`],`.surface_ties()`),o(`sharpEdges`)===!1&&i([`sharpEdges`],`.sharp_edges(False)`);let ie=o(`mesher`),ae=o(`meshTolerance`),oe=o(`meshMinFeature`),se=o(`quality`),ce=o(`sampleSpacing`),le=[`mesher`,`meshTolerance`,`meshMinFeature`,`quality`,`sampleSpacing`];ie===`webgpu-tolerance`?i(le,`.mesher(${Lg([`"webgpu-tolerance"`,W(`tolerance`,ae),W(`min_feature`,oe)])})`):(ce===void 0?se&&se!==`balanced`&&i(le,`.quality(${JSON.stringify(se)})`):i(le,`.sample_spacing(${jg(ce)})`),ie&&ie!==`standard`&&i(le,`.mesher(${JSON.stringify(ie)})`));for(let[e,t]of Object.entries(a))t!==void 0&&i([e],`.set(${e}=${Mg(t)})`);return s&&r.unshift({keys:[`regions`],text:`.keep_imported()`,imported:!0}),{head:c,calls:r,needsImported:s,stochastic:!1}}function Gg(e,t){return t.length?`(${e}\n    ${t.map(e=>e.replaceAll(`
`,`
    `)).join(`
    `)}\n)`:``}function Kg(e,{partName:t,files:n={},study:r}={}){let i=[`# Made from the design in the panels`+(t?` (part: ${t})`:``)+`.`,`# Change it here, then press Run. Lengths are in mm, measured from the part centre.`,``],a=qg(r,e);a.length&&i.push(...a,``);let{head:o,calls:s,needsImported:c}=Wg(e,n);return i.push(`design = ${o}`),c&&i.splice(2,0,`# keep_imported() takes the STL regions from the panels.`),s.length&&i.push(Gg(`design`,s.map(e=>e.text))),i.push(``,`result = build(design)`,`print(f"{result.triangles:,} triangles, {result.volume:,.0f} mm³")`),i.join(`
`)+`
`}function qg(e,t){let n=e?.loadCase;if(!n)return[];let r=t?.thicknessFields?.layers.some(e=>e.data?.analysis),i=[`load_case(${Lg([`fixed=${Mg(n.held)}`,`loaded=${Mg(n.loaded)}`,`force=${Ng(n.force)}`,n.youngsModulus===2e3?``:W(`modulus`,n.youngsModulus),n.poissonRatio===.35?``:W(`poisson`,n.poissonRatio),W(`face_angle`,n.faceAngle,30),W(`spacing`,n.spacing)])})`];return(e.analysed||r)&&i.push(`analysis = analyse()`,`print(f"Analysed: largest displacement {analysis.largest_displacement:.4g} mm")`),i}var Jg=e=>JSON.stringify(e,(e,t)=>t&&typeof t==`object`&&!Array.isArray(t)&&!ArrayBuffer.isView(t)?Object.fromEntries(Object.keys(t).sort().filter(e=>t[e]!==void 0).map(e=>[e,t[e]])):ArrayBuffer.isView(t)?Array.from(t):t),Yg=(e,t)=>Jg(e)===Jg(t);function Xg(e,t){return[...new Set([...Object.keys(e),...Object.keys(t)])].filter(n=>Jg(e[n])!==Jg(t[n]))}var Zg=[[e=>e.gradient&&e.gradient!==`none`,`.grade(None)`],[e=>e.tpmsOffset||e.tpmsOffsetGrade,`.level(0)`],[e=>e.cylindrical,`.cylindrical(None)`],[e=>e.spherical,`.spherical(None)`],[e=>e.thicknessFields,`.fields()`],[e=>e.csvThickness,`.csv_thickness(None)`],[e=>e.radialThickness,`.set(radialThickness=None)`],[e=>e.shell,`.no_shell()`],[e=>e.attachment,`.attach(0)`],[e=>e.strutJoints,`.joints()`],[e=>e.featureEdges,`.edge_struts(0)`],[e=>e.removeLoosePieces,`.remove_loose_pieces(False)`],[e=>e.surfaceTies,`.surface_ties(False)`],[e=>e.sharpEdges===!1,`.sharp_edges()`],[e=>e.rotationZ,`.rotate(0)`],[e=>e.phase?.some(Boolean),`.phase()`],[e=>e.anchor&&e.anchor!==`min`,`.anchor("min")`],[e=>e.mesher&&e.mesher!==`standard`,`.mesher("standard")`],[e=>e.sampleSpacing!==void 0||e.quality&&e.quality!==`balanced`,`.quality("balanced")`]],Qg=[`pattern`,`cell`,`thickness`,`customCell`,`faceCell`,`solidCell`],$g=e=>JSON.stringify(e.replaceAll(`-`,`_`)),e_=(e,t)=>t.length===1&&(t[0].includes(`
`)||t[0].length<70)?`${e}${t[0]}`:Gg(e,t);function t_(e,t,n){let{head:r,calls:i}=Wg(t,n);return[`${e} = ${r}`,Gg(e,i.map(e=>e.text))].filter(Boolean).join(`
`)}function n_(e,t,n,r){if(e.stochastic||t.stochastic||n.some(e=>[`customCell`,`faceCell`,`solidCell`].includes(e))||n.includes(`pattern`)&&[`custom`,`custom-face`,`custom-solid`].includes(t.pattern))return null;let{calls:i}=Wg(t,r),a=[];n.includes(`pattern`)&&a.push(`.type(${$g(t.pattern)})`),n.includes(`cell`)&&!t.cellDimensions&&a.push(`.spacing(${jg(t.cell)})`),n.includes(`thickness`)&&a.push(`.thickness(${jg(t.thickness)})`);for(let[n,r]of Zg)n(e)&&!n(t)&&a.push(r);e.cellDimensions&&!t.cellDimensions&&a.push(`.spacing(${jg(t.cell)})`);for(let e of i)e.keys[0]!==`regions`&&e.keys.some(e=>n.includes(e))&&!e.keys.every(e=>Qg.includes(e))&&a.push(e.text);if(n.includes(`regions`)){let n=e.regions??[],r=t.regions??[],o=n.length<=r.length&&n.every((e,t)=>Yg(e,r[t])),s=o?r.slice(n.length):r;o||a.push(`.clear_regions()`),s.some(e=>e.shape===`mesh`)&&a.push(`.keep_imported()`);for(let e of i)e.region&&s.includes(e.region)&&a.push(e.text)}return a}async function r_(e,t,n,{files:r,partCenter:i,chosenFaces:a,graded:o}){let s=null,c=new Pp({globals:ug({getSettings:()=>structuredClone(e),applySettings:async e=>(s=e,{ignored:[]}),readFile:e=>r[e]===void 0?void 0:{name:e,text:r[e]},partCenter:()=>i,chosenFaces:()=>a??[],...o?{gradeFromAnalysis:async()=>({layer:structuredClone(o)})}:{},log:()=>{}}),maxSteps:2e5});try{await c.run(`${t} = current_design()\n${n}\nshow(${t})\n`)}catch{return null}return s}async function i_(e,t,{variable:n=`design`,files:r={},partCenter:i=null,chosenFaces:a}={}){let o=Xg(e,t);if(!o.length)return``;let s=t.thicknessFields?.layers.find(e=>e.data?.analysis),c={files:r,partCenter:i,chosenFaces:a,graded:s&&{...s,data:(({sourceCenter:e,...t})=>t)(s.data)}},l=n_(e,t,o,r);if(l){let r=e_(n,l),i=r?await r_(e,n,r,c):e;if(i&&!Yg(i,t)){let a=Xg(i,t).map(e=>`.set(${e}=${t[e]===void 0?`None`:Mg(t[e])})`);r=e_(n,[...l,...a]),i=await r_(e,n,r,c)}if(i&&Yg(i,t))return r}return t_(n,t,r)}var a_=[{id:`basics`,title:`Gyroid with an outer skin`,code:`# A gyroid sheet lattice inside the part, with a solid outer skin.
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
`}],o_=`simplicit-script`,s_=`simplicit-script-state`,c_=`# Changed in the panels, not run yet:`,l_=`# (end of panel changes)`,u_=e=>document.getElementById(e),d_=`print.range.len.min.max.sum.abs.round.int.float.str.list.tuple.dict.enumerate.zip.sorted.reversed.any.all.map.filter.bool.repr.isinstance.pow`.split(`.`),f_=`lattice.voronoi.surface_voronoi.delaunay.foam.branched.current_design.surface_field.point_field.line_field.axis_field.data_field.custom_cell.face_cell.solid_cell.box.sphere.cylinder.faces.chosen_faces.import_part.part_body.set_part.fill.show.build.export.load_sample.shape_part.restore_part.part.load_case.analyse.check_design`.split(`.`),p_=/^(?:and|as|assert|break|continue|def|elif|else|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|while|True|False|None)$/,m_=e=>e.replace(/[&<>]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`})[e]);function h_(e){let t=/(#[^\n]*)|([rRfF]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\b\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?\b|\.\d+\b)|([A-Za-z_]\w*)(\s*\()?|([^#\w"'.]+|\.)/g,n=``,r,i=!1;for(;r=t.exec(e);){let[e,t,a,o,s,c,l]=r;if(t)n+=`<span class="tok-comment">${m_(t)}</span>`;else if(a)n+=`<span class="tok-string">${m_(a)}</span>`;else if(o)n+=`<span class="tok-number">${m_(o)}</span>`;else if(s){let e=p_.test(s)?`keyword`:i&&dg.includes(s)?`method`:f_.includes(s)&&!i?`studio`:d_.includes(s)&&!i?`builtin`:c?`call`:``;n+=e?`<span class="tok-${e}">${m_(s)}</span>`:m_(s),c&&(n+=m_(c))}else n+=m_(l??e);i=e===`.`}return n+`
`}function g_(e){let t;try{t=rp(e)}catch{return null}let n=null;for(let e of t){let t=e.type===`Expr`||e.type===`Assign`?e.value:null;if(t?.type!==`Call`||t.func.type!==`Name`||![`build`,`show`].includes(t.func.id))continue;let r=t.args[0]??t.keywords?.find(e=>(e.arg??e.name)===`design`)?.value;r?.type===`Name`&&(n={line:e.line,variable:r.id})}return n}function __(e,t,n){let r=e.split(`
`),i=r.indexOf(c_),a=i<0?-1:r.indexOf(l_,i),o=t?[c_,...t.split(`
`),l_]:[];if(i>=0&&a>=0)r.splice(i,a-i+1,...o);else if(!t)return e;else if(n)r.splice(n.line-1,0,...o);else{for(;r.length&&!r.at(-1).trim();)r.pop();r.push(``,...o,``)}return r.join(`
`)}function v_(e,t){let n=e.split(`
`),r=n.indexOf(c_);if(r<0)return e;n[r]=`# Changed in the panels (${t}):`;let i=n.indexOf(l_,r);return i>=0&&n.splice(i,1),n.join(`
`)}function y_(e){Ia({id:`script`,label:`History`,title:`History`,group:`model`,order:0,hint:`The design as steps of code, run top to bottom`,icon:`<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>`});let t=u_(`script-editor`),n=u_(`script-highlight`),r=u_(`script-gutter`),i=u_(`script-output`),a=u_(`script-run`),o=u_(`script-stop`),s=u_(`script-follow`),c=null,l=new Map,u=null,d=null,f=null;function p(e){k.scheduleRefresh(),n.innerHTML=h_(t.value);let i=t.value.split(`
`).length;r.innerHTML=Array.from({length:i},(t,n)=>`<span${n+1===e?` class="error-line"`:``}>${n+1}</span>`).join(``),m()}function m(){n.scrollTop=t.scrollTop,n.scrollLeft=t.scrollLeft,r.scrollTop=t.scrollTop}let h=null,g=()=>({code:t.value,files:[...l.values()],generated:t.value===u,follow:s.checked,selections:h?.toJSON()??[]}),_;function v({project:n=!0}={}){try{localStorage.setItem(o_,t.value),localStorage.setItem(s_,JSON.stringify(g()))}catch{}n&&(clearTimeout(_),_=setTimeout(()=>e.scriptChanged?.(),1500))}function y(){u_(`script-file-list`).replaceChildren(...[...l.values()].map(e=>{let t=document.createElement(`li`),n=document.createElement(`span`);n.textContent=e.name,n.title=`${(nc(e)/1024).toFixed(1)} kB${e.generated?` · written from the panels`:``}`;let r=document.createElement(`button`);return r.type=`button`,r.textContent=`✕`,r.setAttribute(`aria-label`,`Remove ${e.name}`),r.addEventListener(`click`,()=>{l.delete(e.name),y(),v()}),t.append(n,r),t}))}function b(e,{keepAdded:t=!1}={}){let n=new Map(t?[...l].filter(([,e])=>!e.generated):[]);for(let t of e)n.set(t.name,t);l=n,y()}function x(e){t.value=e,p(),v(),S()}function S(){i.replaceChildren(),i.hidden=!0}function C(e,t=``){i.hidden=!1;let n=document.createElement(`div`);t&&(n.className=`out-${t}`),n.textContent=e,i.append(n),i.scrollTop=i.scrollHeight}let w=e=>Object.entries(e).map(([e,t])=>({name:e,text:t,generated:!0}));function T(t=e.getSettings()){let n={},r=e.study?.(),i=Kg(t,{partName:e.partInfo()?.name,files:n,study:r});b(w(n),{keepAdded:!0}),u=i,d=structuredClone(t),f=structuredClone(r??null),x(i)}let E=null;try{E=JSON.parse(localStorage.getItem(s_)??`null`),E?.files&&Zs(E.files.map(({generated:e,...t})=>t))}catch{E=null}let D=null;try{D=localStorage.getItem(o_)}catch{}t.value=E?.code??D??a_[0].code,E?.generated&&(u=t.value),E?.follow===!1&&(s.checked=!1),b(E?.files??[]),h=Ag(e,{onChange:()=>v(),onRename:(e,n)=>{let r=Js(t.value,e,n);r!==t.value&&(t.value=r,p())}});try{E?.selections?.length&&h.load(E.selections)}catch{}function O(e){let n=t.value.split(`
`),r=n.slice(0,Math.max(0,e-1)).reduce((e,t)=>e+t.length+1,0);Ha(`script`),t.focus(),t.setSelectionRange(r,r+(n[e-1]?.length??0));let i=parseFloat(getComputedStyle(t).lineHeight)||18;t.scrollTop=Math.max(0,(e-4)*i),m()}let k=Sg({editor:t,highlight:h_,showLine:O,selections:h,setCode:e=>{t.value=e,p(),v(),k.refresh()},run:()=>ae(),isRunning:()=>!!c});function A(e){let n=t.value,r=g_(n),i=k.selectedStep,a=nm(n,Dg(e,n,r?.variable??/^(\w+)\s*=\s*(?:lattice|voronoi|surface_voronoi|delaunay|foam|branched|current_design|custom_cell|face_cell|solid_cell)\(/m.exec(n)?.[1]??`design`),i?{after:i.endLine}:r?{before:r.line}:{});t.value=a.code,p(),v(),Ha(`script`),k.setView(`steps`),k.select(a.line),Ua(`step`)}function j(){let e=h.add();A(`{n:faces} = faces("${e}")`),h.startPicking(e)}kg({addStep:A,openPanel:Ha,showInspectorTab:Ua,newSelectionStep:j,press:e=>{let t=u_(e);t&&!t.disabled&&t.click()}}),u_(`run-history`)?.addEventListener(`click`,()=>{Ha(`script`),ae()}),p(),u_(`script-examples`).replaceChildren(new Option(`Examples…`,``),...a_.map(e=>new Option(e.title,e.id))),u_(`script-examples`).addEventListener(`change`,e=>{let n=a_.find(t=>t.id===e.target.value);e.target.value=``,n&&(!t.value.trim()||t.value===n.code||M())&&(u=null,x(n.code))}),u_(`script-from-design`).addEventListener(`click`,()=>{(!t.value.trim()||M())&&(T(),C(`Wrote the design from the panels as a script. Run it to build the same lattice.`,`info`))});let ee=null;function M(){return ee={code:t.value,files:[...l.values()],generated:u},u_(`script-restore`).hidden=!1,!0}u_(`script-restore`).addEventListener(`click`,()=>{if(ee===null)return;let e={code:t.value,files:[...l.values()],generated:u};b(ee.files),u=ee.generated,x(ee.code),ee=e}),s.addEventListener(`change`,()=>{v({project:!1}),s.checked&&re()}),u_(`script-add-file`).addEventListener(`click`,()=>u_(`script-file-input`).click()),u_(`script-file-input`).addEventListener(`change`,async e=>{let t=[...e.target.files];e.target.value=``;for(let e of t)try{let t=await tc(e);l.set(t.name,t),C(`Added ${t.name}. Read it in the script by name, for example data_field("${t.name}", ...).`,`info`)}catch(e){C(e.message,`error`)}y(),v()}),t.addEventListener(`input`,()=>{p(),v()}),t.addEventListener(`scroll`,m),t.addEventListener(`keydown`,e=>{if(e.key===`Enter`&&(e.ctrlKey||e.metaKey)){e.preventDefault(),ae();return}let{selectionStart:n,selectionEnd:r,value:i}=t;if(e.key===`Tab`){e.preventDefault();let a=i.lastIndexOf(`
`,n-1)+1;if(n===r&&!e.shiftKey){te(`    `);return}let o=i.slice(a,r),s=e.shiftKey?o.replace(/^ {1,4}/gm,``):o.replace(/^/gm,`    `);t.setSelectionRange(a,r),document.execCommand(`insertText`,!1,s)||t.setRangeText(s),t.setSelectionRange(a,a+s.length),p(),v()}else if(e.key===`Enter`&&!e.shiftKey&&!e.altKey){e.preventDefault();let t=i.lastIndexOf(`
`,n-1)+1,r=i.slice(t,n),a=/^\s*/.exec(r)[0];/:\s*(#.*)?$/.test(r)&&(a+=`    `),te(`
`+a)}});function te(e){if(!document.execCommand(`insertText`,!1,e)){let{selectionStart:n,selectionEnd:r}=t;t.setRangeText(e,n,r,`end`)}p(),v()}let ne=Promise.resolve(),N;function re(){!c&&s.checked&&(clearTimeout(N),N=setTimeout(()=>{ne=ne.then(ie).catch(e=>console.warn(`Script sync failed:`,e))},200))}async function ie(){if(c||!s.checked)return;let n=e.getSettings(),r=e.study?.()??null,i=JSON.stringify(r)!==JSON.stringify(f);if(t.value===u||!t.value.trim()){if(t.value.trim()&&d&&Yg(d,n)&&!i)return;let e=t.selectionStart;T(n),t.setSelectionRange(e,e);return}d??=n;let a=t.value,o=g_(a),m={},h;if(o)h=await i_(d,n,{variable:o.variable,files:m,partCenter:e.partCenter?.()??null,chosenFaces:e.chosenFaces?.()});else if(Yg(d,n))h=``;else{let{head:e,calls:t}=Wg(n,m);h=[`design = ${e}`,Gg(`design`,t.map(e=>e.text)),`show(design)`].filter(Boolean).join(`
`)}if(i&&r?.loadCase&&(h=[...qg(r,n),h].filter(Boolean).join(`
`)),t.value!==a||c)return;f=structuredClone(r);let g=__(a,h,o);if(g===a)return;for(let e of w(m))l.set(e.name,e);y();let _=t.selectionStart,b=g.length-a.length;t.value=g;let x=g.indexOf(c_);t.setSelectionRange(_+(x>=0&&x<=_?b:0),_+(x>=0&&x<=_?b:0)),p(),v()}async function ae(){if(c)return;clearTimeout(N),await ne,S(),p();try{rp(t.value)}catch(e){if(e instanceof z){C(e.describe(),`error`),p(e.line);return}throw e}let n=e=>l.get(e);c=new Pp({globals:ug({...e,readFile:n,namedSelection:e=>h.forScript(e),log:e=>C(e,`info`)}),print:e=>C(e)}),a.disabled=!0,u_(`run-history`)&&(u_(`run-history`).disabled=!0),o.hidden=!1,u_(`script-status`).textContent=`Running…`;let r=performance.now(),i,s=!1;try{await e.beforeRun?.(e=>C(e,`info`)),await c.run(t.value),i=`Finished in ${((performance.now()-r)/1e3).toFixed(1)} s`,s=!0}catch(e){let t=e instanceof z?e:new z(`Error`,e?.message??String(e));C(t.describe(),`error`),p(t.line),i=t.type===`Stopped`?`Stopped`:`Stopped with an error`}finally{c=null,await e.afterRun?.({ok:s}),a.disabled=!1,u_(`run-history`)&&(u_(`run-history`).disabled=!1),o.hidden=!0;let n=e.runSummary?.();if(u_(`script-status`).textContent=(i??`Stopped`)+(n?` · ${n}`:``),d=e.getSettings(),f=structuredClone(e.study?.()??null),s&&t.value.includes(`# Changed in the panels, not run yet:`)){let e=new Date().toLocaleString(void 0,{day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`});t.value=v_(t.value,e),p(),v()}}}return a.addEventListener(`click`,ae),o.addEventListener(`click`,()=>{c?.stop(),e.cancel?.()}),{run:ae,setCode:x,get code(){return t.value},get files(){return[...l.values()]},fileNamed:e=>l.get(e)??l.get(String(e).split(/[\\/]/).pop())??null,panelsChanged:re,projectScript:()=>({code:t.value,files:[...l.values()].map(({name:e,text:t,base64:n})=>t===void 0?{name:e,base64:n}:{name:e,text:t}),generated:t.value===u,...h.list.length?{selections:h.toJSON()}:{}}),loadProject(n,r,{quiet:i=!1}={}){if(clearTimeout(N),n){!i&&t.value!==n.code&&t.value.trim()&&M(),b(n.files??[]);try{h.load(n.selections??[])}catch(e){C(e.message,`error`)}u=n.generated?n.code:null,t.value=n.code,p(),v({project:!1}),d=structuredClone(r)}else i?(d=structuredClone(r),f=structuredClone(e.study?.()??null)):t.value===u||!t.value.trim()?T(r):(M(),T(r),C(`This project had no script, so its design was written as one. Undo replace brings back the script you had.`,`info`))},stopPicking:()=>h.stopPicking(),picking:()=>!!h.picking,partChanged:()=>h.partChanged(),resetBaseline:()=>{d=e.getSettings(),f=structuredClone(e.study?.()??null)}}}function b_({startWorker:e,onProgress:t=()=>{},onCompiled:n=()=>{},onSlice:r,onError:i}){let a=null,o=0,s=!1,c=null,l=null;function u(){a?.terminate(),a=null,o++,s=!1,c=l=null}function d(e){c=e,a.postMessage({id:o,type:`slice`,grid:e.grid,offset:e.offset})}function f(){if(!l)return;let e=l;l=null,d(e)}function p(e,a){if(e===o){if(a.type===`progress`)t(a.fraction);else if(a.type===`compiled`)s=!0,n(a.notes??[]),f();else if(a.type===`slice`){let t=c;c=null;let n=!!l;r({...t,values:{values:a.values,low:a.low,high:a.high},superseded:n}),e===o&&f()}else a.type===`error`&&(u(),i(a.message))}}return{start(t){u();let n=o;a=e(),a.onmessage=e=>p(n,e.data),a.onerror=e=>{e?.preventDefault?.(),p(n,{type:`error`,message:e?.message||`the field helper stopped`})},a.postMessage({id:n,type:`compile`,tree:t})},request(e,t){let n={grid:e,offset:[...t]};a&&(!s||c?l=n:d(n))},stop:u,get busy(){return!!a&&(!s||!!c||!!l)}}}var x_=e=>[(e+1)%3,(e+2)%3];function S_(e,t,n,{resolution:r=256,margin:i=.1}={}){let[a,o]=x_(t),s=[a,o].map(t=>e.max[t]-e.min[t]),c=Math.max(...s)*i,l=[e.min[a]-c,e.min[o]-c],u=[e.max[a]+c,e.max[o]+c],d=Math.max(u[0]-l[0],u[1]-l[1])/(r-1);return{axis:t,at:n,u:a,v:o,min:l,step:d,width:Math.max(2,Math.round((u[0]-l[0])/d)+1),height:Math.max(2,Math.round((u[1]-l[1])/d)+1)}}function C_(e,t,n){let r=[0,0,0];return r[e.axis]=e.at,r[e.u]=e.min[0]+t*e.step,r[e.v]=e.min[1]+n*e.step,r}var w_=[[.05,.11,.36],[.13,.4,.86],[.11,.74,.73],[.6,.86,.3],[.98,.66,.15],[.84,.16,.12]];function T_(e){let t=Math.max(0,Math.min(1,Number.isFinite(e)?e:0))*(w_.length-1),n=Math.min(w_.length-2,Math.floor(t)),r=t-n;return w_[n].map((e,t)=>e+(w_[n+1][t]-e)*r)}function E_(e,t,n=10){let r=t-e;if(!(r>0))return 1;let i=r/n,a=10**Math.floor(Math.log10(i));return[1,2,5,10].map(e=>e*a).find(e=>e>=i)??10*a}function D_({values:e},t,{range:n,spacing:r=0,zero:i=!0}){let[a,o]=n,s=o-a||1,{width:c,height:l}=t,u=new Uint8Array(c*l*4),d=e=>r>0?Math.floor(e/r):0,f=(t,n)=>e[Math.min(c-1,t)+c*Math.min(l-1,n)];for(let t=0;t<l;t++)for(let n=0;n<c;n++){let o=e[n+c*t],[l,p,m]=T_((o-a)/s),h=f(n+1,t),g=f(n,t+1);r>0&&(d(o)!==d(h)||d(o)!==d(g))&&(l*=.35,p*=.35,m*=.35),i&&(Math.sign(o)!==Math.sign(h)||Math.sign(o)!==Math.sign(g))&&(l=p=m=1);let _=4*(n+c*t);u[_]=Math.round(255*l),u[_+1]=Math.round(255*p),u[_+2]=Math.round(255*m),u[_+3]=Number.isFinite(o)?235:0}return u}function O_({values:e},t,n){let r=(n[t.u]-t.min[0])/t.step,i=(n[t.v]-t.min[1])/t.step;if(!(r>=0&&i>=0&&r<=t.width-1&&i<=t.height-1))return null;let a=Math.min(t.width-2,Math.floor(r)),o=Math.min(t.height-2,Math.floor(i)),s=r-a,c=i-o,l=t.width,u=e[a+l*o],d=e[a+1+l*o],f=e[a+l*(o+1)],p=e[a+1+l*(o+1)];return(u*(1-s)+d*s)*(1-c)+(f*(1-s)+p*s)*c}var k_=e=>Math.abs(e)>=1e3||Math.abs(e)<.01&&e!==0?e.toExponential(2):Number(e.toFixed(3)).toString(),A_=()=>new Worker(new URL(new URL(`field-slice.worker-S2bH4Fsr.js`,import.meta.url).href,``+import.meta.url),{type:`module`});function j_(e,{getOffset:t,startWorker:n=A_}){let{overlay:r}=e,i=r.canvas.parentElement,a=[],o=null,s=null,c=null,u=null,d=null,f=document.createElement(`section`);f.className=`view-tool-panel field-view-panel`,f.id=`field-view`,f.hidden=!0,f.setAttribute(`aria-label`,`Field view`),f.innerHTML=`
    <div class="view-tool-head"><span id="field-view-title">Field view</span><button type="button" id="field-view-close" title="Hide the field view" aria-label="Hide the field view">×</button></div>
    <label><span>Section plane</span><select id="field-view-axis"><option value="0">X</option><option value="1">Y</option><option value="2">Z</option></select></label>
    <label><span>Position (mm)</span><input id="field-view-at" type="number" step="0.1"><input id="field-view-slider" type="range" min="0" max="1000" aria-label="Plane position"></label>
    <label><span>Contour interval</span><input id="field-view-contours" type="number" min="0" step="any" title="Value between contour lines (0 for none)"></label>
    <div class="field-legend" aria-hidden="true"></div>
    <div class="field-legend-labels"><span id="field-view-low"></span><span id="field-view-high"></span></div>
    <div class="view-tool-readout field-view-status" id="field-view-status" role="status" hidden></div>
    <div class="view-tool-readout" id="field-view-probe" aria-live="polite">Hover over the plane to probe the field.</div>`,i.append(f);let p=e=>f.querySelector(`#`+e),m=e=>{let n=r.bounds(),i=t();return n?[n.min[e]+i[e],n.max[e]+i[e]]:[-50,50]};function g(){let[e,t]=m(o.axis);p(`field-view-axis`).value=String(o.axis),p(`field-view-at`).value=Number(o.at.toFixed(4)),p(`field-view-slider`).value=String(Math.round(1e3*(o.at-e)/(t-e||1))),p(`field-view-contours`).value=o.contours?Number(o.contours.toPrecision(4)):0}function _(){s&&(r.remove(s),s.geometry.dispose(),s.material.dispose()),c?.dispose(),s=c=null}let v=null,y=null,b=null;function x(e){p(`field-view-status`).textContent=e,p(`field-view-status`).hidden=!e}function S(e){let t=v;v=null,t&&(e?t.reject(e):t.resolve())}let C=b_({startWorker:n,onProgress:e=>x(`Measuring the field… ${Math.round(100*e)}%`),onCompiled:e=>{a=e,p(`field-view-title`).title=[o.label,...a].join(`
`),x(C.busy?`Sampling the plane…`:``)},onSlice:({grid:e,offset:t,values:n,superseded:r})=>{o&&(r&&e.axis!==o.axis||(E(e,t,n),S()),C.busy||(clearTimeout(y),x(``)))},onError:e=>{S(Error(`view_field(): ${e}`)),A()}});function w(){if(!o)return;let e=r.bounds();if(!e)return;let n=t();C.request(S_(e,o.axis,o.at-n[o.axis],{resolution:o.resolution}),n),clearTimeout(y),y=setTimeout(()=>{C.busy&&!p(`field-view-status`).textContent.startsWith(`Measuring`)&&x(`Sampling the plane…`)},250)}function T(){_(),d=u=b=null,p(`field-view-low`).textContent=p(`field-view-high`).textContent=``,p(`field-view-probe`).textContent=`Hover over the plane to probe the field.`,r.render()}function E(e,t,n){d=e,u=n,b=t;let i=o.range??[u.low,u.high];o.contoursSet||(o.contours=E_(i[0],i[1]));let a=D_(u,d,{range:i,spacing:o.contours});_(),c=new h(a,d.width,d.height,l),c.magFilter=Pe,c.needsUpdate=!0;let f=[[0,0],[d.width-1,0],[d.width-1,d.height-1],[0,d.height-1]],m=new it;m.setAttribute(`position`,new D(f.flatMap(([e,t])=>C_(d,e,t)),3));let g=.5/d.width,v=.5/d.height;m.setAttribute(`uv`,new D([g,v,1-g,v,1-g,1-v,g,1-v],2)),m.setIndex([0,1,2,0,2,3]),s=new Be(m,new Tt({map:c,transparent:!0,side:2,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1})),s.renderOrder=4,r.add(s),p(`field-view-low`).textContent=k_(i[0]),p(`field-view-high`).textContent=k_(i[1]),globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.fieldView=()=>o&&d&&{axis:d.axis,at:d.at+b[d.axis],label:o.label,pending:C.busy,range:o.range??[u.low,u.high],contours:o.contours,width:d.width,height:d.height})}let O=()=>{g(),w()};function k({tree:e,label:t,axis:n=2,at:r,range:i,contours:s,resolution:c=256}){S(),T();let[l,u]=m(n);t??=uh(e),o={tree:e,label:t,axis:n,at:r??(l+u)/2,range:i??null,contours:s??0,contoursSet:s!=null,resolution:c},a=[],p(`field-view-title`).textContent=`Field view: ${t}`,p(`field-view-title`).title=t,f.hidden=!1,g(),x(`Measuring the field…`);let d=new Promise((e,t)=>{v={resolve:e,reject:t}});try{C.start(e)}catch(e){return S(Error(`view_field(): the field helper could not start (${e.message})`)),A(),d}return w(),d}function A(e){C.stop(),clearTimeout(y),S(e?Error(`view_field(): ${e}`):void 0),o=null,f.hidden=!0,x(``),T()}return r.onGeometryChange?.(e=>{e===`source`&&o&&A(`the part changed, so the field view was closed`)}),p(`field-view-close`).addEventListener(`click`,()=>A()),p(`field-view-axis`).addEventListener(`change`,()=>{o.axis=Number(p(`field-view-axis`).value);let[e,t]=m(o.axis);o.at=(e+t)/2,O()}),p(`field-view-slider`).addEventListener(`input`,()=>{let[e,t]=m(o.axis);o.at=e+(t-e)*p(`field-view-slider`).valueAsNumber/1e3,O()}),p(`field-view-at`).addEventListener(`change`,()=>{Number.isFinite(p(`field-view-at`).valueAsNumber)&&(o.at=p(`field-view-at`).valueAsNumber,O())}),p(`field-view-contours`).addEventListener(`change`,()=>{let e=p(`field-view-contours`).valueAsNumber;o.contours=Number.isFinite(e)&&e>0?e:0,o.contoursSet=!0,O()}),r.canvas.addEventListener(`pointermove`,e=>{if(!s||!u)return;let t=r.pickObject(s,e.clientX,e.clientY),n=p(`field-view-probe`);if(!t){n.textContent=`Hover over the plane to probe the field.`;return}let i=O_(u,d,t),a=b;n.textContent=i===null?``:`${Number.isNaN(i)?`No value (undefined maths)`:k_(i)} at (${t.map((e,t)=>(e+a[t]).toFixed(2).replace(/^-0\.00$/,`0.00`)).join(`, `)}) mm`}),{show:k,hide:A,get shown(){return!!o},get busy(){return!!o&&C.busy},redraw:()=>o&&O()}}var M_=(e,t)=>e.map((e,n)=>e-t[n]),N_=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],P_=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],F_=e=>Math.hypot(...e);function I_(e,t){let n=M_(t,e);return{distance:F_(n),dx:n[0],dy:n[1],dz:n[2]}}function L_(e,t,n){let r=M_(e,t),i=M_(n,t),a=F_(r),o=F_(i);return a>0&&o>0?Math.acos(Math.max(-1,Math.min(1,N_(r,i)/(a*o))))*180/Math.PI:null}function R_(e,t,n){let r=M_(t,e),i=M_(n,e),a=P_(r,i),o=N_(a,a);if(!(o>1e-12*Math.max(N_(r,r),N_(i,i))**2))return null;let s=P_(a,r).map(e=>e*N_(i,i)),c=P_(i,a).map(e=>e*N_(r,r)),l=e.map((e,t)=>e+(s[t]+c[t])/(2*o));return{radius:F_(M_(e,l)),center:l,normal:a.map(e=>e/Math.sqrt(o))}}var z_={distance:2,angle:3,radius:3},B_=e=>Number(e.toFixed(3)).toString();function V_(e,{getOffset:t,button:n}){let{overlay:r}=e,i=r.canvas.parentElement,a=new De;a.renderOrder=5;let o=!1,s=`distance`,c=[],l=[],u=null,d=new Set,f=document.createElement(`section`);f.className=`view-tool-panel measure-panel`,f.id=`measure-panel`,f.hidden=!0,f.setAttribute(`aria-label`,`Measure`),f.innerHTML=`
    <div class="view-tool-head"><span>Measure</span><button type="button" id="measure-close" title="Close the measure tool (Esc)" aria-label="Close the measure tool">×</button></div>
    <div class="measure-modes" role="group" aria-label="Measurement">
      <button type="button" data-mode="distance" aria-pressed="true" title="Two points">Distance</button>
      <button type="button" data-mode="angle" aria-pressed="false" title="Three points; the second is the vertex">Angle</button>
      <button type="button" data-mode="radius" aria-pressed="false" title="Three points on an arc or hole">Radius</button>
    </div>
    <div class="view-tool-readout" id="measure-hint"></div>
    <ul class="measure-results" id="measure-results"></ul>
    <button type="button" class="measure-clear" id="measure-clear">Clear</button>`,i.append(f);let p=e=>f.querySelector(`#`+e),m=()=>{let e=r.bounds();return e?Math.max(...e.max.map((t,n)=>t-e.min[n])):50},h=(e,t)=>{let n=new Be(new ot(m()*.01,12,8),new Tt({color:t,depthTest:!1,transparent:!0,toneMapped:!1}));n.position.fromArray(e),n.renderOrder=5,a.add(n)},g=(e,t=0xffe066)=>{let n=new it().setFromPoints(e.map(e=>new L(...e))),r=new M(n,new Mt({color:t,depthTest:!1,transparent:!0,toneMapped:!1}));r.renderOrder=5,a.add(r)},_=({center:e,radius:t,normal:n})=>{let r=new L(...n),i=new L().crossVectors(r,Math.abs(r.z)<.9?new L(0,0,1):new L(1,0,0)).normalize(),a=new L().crossVectors(r,i),o=new L(...e);g(Array.from({length:65},(e,n)=>{let r=2*Math.PI*n/64;return o.clone().addScaledVector(i,t*Math.cos(r)).addScaledVector(a,t*Math.sin(r)).toArray()}),5819135)},v=e=>e.map((e,n)=>e+t()[n]);function y(){let e=z_[s]-c.length;p(`measure-hint`).textContent=s===`angle`&&c.length===1?`Click the vertex.`:`Click ${e} more point${e===1?``:`s`} on the model.`}function b(){p(`measure-results`).replaceChildren(...l.map(e=>Object.assign(document.createElement(`li`),{textContent:e}))),y(),r.render()}function x(){for(let e of[...a.children])e.geometry.dispose(),e.material.dispose(),a.remove(e);c=[],l=[],d=new Set,b()}let S={source:`part`,lattice:`lattice`,export:`reviewed export`};function C(e){(c.length||l.length)&&(e===`source`||d.has(e))&&(x(),p(`measure-hint`).textContent=`Cleared: the ${S[e]??e} changed. `+p(`measure-hint`).textContent)}function w(e){s=e;for(let e of f.querySelectorAll(`[data-mode]`))e.setAttribute(`aria-pressed`,String(e.dataset.mode===s));c=[],b()}function T(e){if(c.push(e),h(e,0xffe066),c.length>1&&s!==`radius`&&g(c.slice(-2)),c.length<z_[s]){b();return}let[t,n,r]=c;if(s===`distance`){let e=I_(t,n);l.unshift(`Distance ${B_(e.distance)} mm (ΔX ${B_(e.dx)}, ΔY ${B_(e.dy)}, ΔZ ${B_(e.dz)})`)}else if(s===`angle`){let e=L_(t,n,r);l.unshift(e===null?`Angle: two points are the same`:`Angle ${B_(e)}° at (${v(n).map(B_).join(`, `)})`)}else{let e=R_(t,n,r);e&&_(e),l.unshift(e?`Radius ${B_(e.radius)} mm, Ø ${B_(2*e.radius)} mm, centre (${v(e.center).map(B_).join(`, `)})`:`Radius: the points are in a line`)}l=l.slice(0,8),c=[],globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.measurements=()=>[...l]),b()}function E(e){o=e,f.hidden=!e,n?.setAttribute(`aria-pressed`,String(e)),e?(r.add(a),r.canvas.style.cursor=`crosshair`,b()):(x(),r.remove(a),r.canvas.style.cursor=``)}r.canvas.addEventListener(`pointerdown`,e=>{o&&e.button===0&&(u=[e.clientX,e.clientY])}),r.canvas.addEventListener(`pointerup`,e=>{let t=u;if(u=null,!o||!t||e.button!==0||Math.hypot(e.clientX-t[0],e.clientY-t[1])>5)return;let n=r.pick(e.clientX,e.clientY);n&&(d.add(n.object===`part`?`source`:n.object),globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.measuredOn=()=>[...d]),T(n.point))}),r.onGeometryChange?.(C);for(let e of f.querySelectorAll(`[data-mode]`))e.addEventListener(`click`,()=>w(e.dataset.mode));return p(`measure-clear`).addEventListener(`click`,x),p(`measure-close`).addEventListener(`click`,()=>E(!1)),n?.addEventListener(`click`,()=>E(!o)),document.addEventListener(`keydown`,e=>{o&&e.key===`Escape`&&E(!1)}),{setActive:E,get active(){return o},add:T,setMode:w}}var G=e=>document.getElementById(e);if(Yu()&&navigator.serviceWorker)navigator.serviceWorker.getRegistrations().then(async e=>{if(!e.length)return;let t=!!navigator.serviceWorker.controller;await Promise.all(e.map(e=>e.unregister())),globalThis.caches&&await Promise.all((await caches.keys()).map(e=>caches.delete(e))),t&&location.reload()}).catch(()=>{});else if(navigator.serviceWorker){let e=G(`offline-status`);e.hidden=!1,navigator.serviceWorker.register(`./service-worker.js`).then(t=>{function n(){t.waiting&&t.active?e.textContent=`Update ready. Close all studio tabs and windows, then reopen the app.`:t.installing?e.textContent=`Caching the studio and STEP importer…`:t.active?e.textContent=`Offline cache ready.`:e.textContent=`Offline cache unavailable. Keep the local server running.`}function r(){t.installing?.addEventListener(`statechange`,n),n()}t.addEventListener(`updatefound`,r),navigator.serviceWorker.addEventListener(`controllerchange`,n),r(),navigator.serviceWorker.ready.then(n),t.active&&t.update().catch(()=>{})}).catch(()=>{e.textContent=`Offline cache unavailable. Keep the local server running.`})}var H_={"surface-dual":`Surface mesh dual`,"surface-edge":`Surface mesh edges`,"custom-solid":`Custom solid cell`,"custom-face":`Custom face cell`,custom:`Custom strut cell`,gyroid:`Gyroid`,diamond:`Diamond`,iwp:`I-WP`,neovius:`Neovius`,primitive:`Schwarz P`,honeycomb:`Honeycomb`,cubic:`Cubic`,bcc:`Body-centered cubic`,fcc:`FCC struts`,octet:`Octet truss`,"reinforced-bcc":`Reinforced BCC`,octahedral:`Octahedral`,"diamond-cubic":`Diamond cubic struts`,kelvin:`Kelvin struts`,voronoi:`Volume Voronoi`,"surface-voronoi":`Surface Voronoi`,delaunay:`Delaunay`,foam:`Directional foam`,branched:`Branched network`},U_={"surface-dual":`Struts connect neighboring triangle centers through shared edge midpoints.`,"surface-edge":`Struts follow the source triangle edges and are clipped inward to the part.`,"custom-solid":`Repeated STL solid with fixed wall geometry.`,"custom-face":`Imported triangular mid-surfaces repeated and thickened into walls.`,custom:`Imported normalized nodes and beams repeated on the cell grid.`,gyroid:`A continuous, flowing sheet with interconnected channels.`,diamond:`A connected sheet with a repeating diamond-like topology.`,primitive:`A smooth sheet around a network of rounded passages.`,iwp:`Schoen I-WP: a sheet between two different labyrinths, with large cavities joined at the cell corners and centers. Level 0 is not half solid.`,neovius:`A sheet with twelve-way junctions and small rounded windows, more closed than Schwarz P.`,honeycomb:`Hexagonal walls with channels along Z. For regular hexagons, set Y spacing to X spacing divided by √3.`,cubic:`Straight beams along the three axes. Thickness is beam diameter.`,bcc:`Diagonal beams joining each cell center to its eight corners.`,fcc:`Both diagonals of every cell face, crossing at the face center.`,octet:`Corner and face-center beams forming tetrahedra and octahedra.`,"reinforced-bcc":`Body-centered diagonals with additional beams along the cube edges.`,octahedral:`Beams form octahedra that meet at neighboring cell face centers.`,"diamond-cubic":`A periodic network with four tetrahedrally arranged beams at each junction.`,kelvin:`Edges of space-filling truncated octahedra (square and hexagonal faces), with four beams at each junction.`,voronoi:`Beams follow the edges of cells grown from seeded sites inside the part.`,"surface-voronoi":`Beams follow the seams between seeded cells on the part surface.`,delaunay:`Beams connect sites whose Voronoi cells share a face.`,foam:`Beams join each seeded site to its nearest neighbours, leaning toward a chosen direction.`,branched:`Trees grow from the part's low side, each site joining one parent below it, branching as they rise.`};function W_(e){let t=G(`transition-axis`).value;if([`x`,`y`,`z`].includes(t))return{pattern:e,axis:t,from:G(`transition-from`).valueAsNumber/100,to:G(`transition-to`).valueAsNumber/100};let[n,r,i]=[`transition-sx`,`transition-sy`,`transition-sz`].map(e=>G(e).valueAsNumber);return{pattern:e,region:{shape:t,center:[`transition-cx`,`transition-cy`,`transition-cz`].map(e=>G(e).valueAsNumber),size:t===`box`?[n,r,i]:t===`sphere`?[n]:[n,i],band:G(`transition-band`).valueAsNumber}}}function G_(e){return e.patternTransition?`${H_[e.pattern]} → ${H_[e.patternTransition.pattern]}`:H_[e.pattern]}G(`transition-pattern`).append(...Ce.map(e=>new Option(H_[e],e)));var K_=G(`pattern`);K_.replaceChildren(...sf.map(([e,t])=>{let n=document.createElement(`optgroup`);return n.label=e,n.append(...t.map(e=>new Option(H_[e],e))),n})),G(`quad-cell`).replaceChildren(...Object.keys(Ze).map(e=>new Option(H_[e],e)));var K;globalThis.simplicitDiagnostics={...globalThis.simplicitDiagnostics};try{K=js(G(`viewport`),{viewCube:!0,onFormulaError:e=>d1(`The Formula view could not be drawn on this graphics card (${e?.message??e}). The part is shown instead.`,!0)}),globalThis.simplicitDiagnostics.graphicsAdapter=K.graphicsAdapter,globalThis.simplicitDiagnostics.view=()=>({direction:K.viewDirection(),orthographic:K.orthographic()}),globalThis.simplicitDiagnostics.viewDetail=()=>K.detail(),globalThis.simplicitDiagnostics.sourceColorsShown=()=>K.sourceColorsShown(),globalThis.simplicitDiagnostics.formulaCompiling=()=>K.formulaCompiling(),console.info(`Drawing with ${K.graphicsAdapter}`)}catch(e){d1(`3D rendering could not start. Enable WebGL in a current desktop browser. ${e.message}`,!0)}var q_=K?j_(K,{getOffset:()=>Q_}):null;if(K&&V_(K,{getOffset:()=>Q_,button:G(`measure-tool`)}),globalThis.simplicitDiagnostics.performanceLog=function(){return ju.map(({at:e,text:t})=>`${e} ${t}`).join(`
`)},globalThis.simplicitDiagnostics.trace=function(){let e=[...new Set(xu.map(e=>e.tid))].map((e,t)=>({name:`thread_name`,ph:`M`,pid:Su,tid:e,args:{name:e},ts:0,sort:t}));return{traceEvents:[{name:`process_name`,ph:`M`,pid:Su,tid:`page`,args:{name:`sIMPLicit Lattice Studio`},ts:0},...e,...xu.slice().sort((e,t)=>e.ts-t.ts)],displayTimeUnit:`ms`}},globalThis.simplicitDiagnostics.buildSettings=()=>A1(),globalThis.simplicitDiagnostics.buildPart=()=>Array.from(q??[]),globalThis.simplicitDiagnostics.builtMesh=()=>{if(!J?.positions)return null;let e=0x811c9dc5;for(let t of[J.positions,J.indices]){let n=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);for(let t=0;t<n.length;t++)e=Math.imul(e^n[t],16777619)>>>0}return{engine:J.stats.engine,wasmThreads:J.stats.wasmThreads,triangles:J.indices.length/3,checksum:e.toString(16),crossOriginIsolated:globalThis.crossOriginIsolated}},globalThis.simplicitDiagnostics.timeFrames=e=>K?.timeFrames(e),zu({writeLine:Yu()?e=>Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:t})=>t(`append_performance_log`,{line:e})).catch(()=>{}):void 0,startupFacts:Bu({graphicsAdapter:K?.graphicsAdapter,engine:Yu()?`browser and native (desktop app)`:`browser`})}),Yu()){let e=()=>Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`window_heartbeat`)).catch(()=>{});e(),setInterval(e,5e3)}var q=null,J=null,J_=null,Y_=null,Y=!1,X_=!1,X=0,Z_=!1,Z=un(),Q_=[0,0,0],$_=null;function e1(){return Z.chosenRanges()}var t1=null,n1=()=>{},r1=!1,i1,a1=null,o1=!1,s1,c1,l1,u1,Q=e=>Number(e.toFixed(2)).toLocaleString();function d1(e,t=!1){G(`notice`).textContent=e,G(`notice`).classList.toggle(`error`,t),G(`notice`).hidden=!1}var f1=hf({$:G,partSize:()=>J_?.bounds.max.map((e,t)=>e-J_.bounds.min[t]),sourceCenter:()=>q?Q_:void 0,onChange:()=>{B1(),K1(),o0(),fv()},onError:e=>d1(e,!0),currentLattice:()=>({pattern:K_.value,cell:+G(`cell`).value})}),p1=()=>q?{positions:q,bounds:J_.bounds,report:J_,stepFaces:Z.faces}:null,m1=jf({$:G,viewer:()=>K,runWorker:f0,showNotice:d1,clearNotice:v1,part:p1,stopOtherPicks:()=>U1(),onChange:()=>{e0(),t1?.panelsChanged?.(),n1()},onColors:()=>h1.hideColors()}),h1=Wf({$:G,viewer:()=>K,part:p1,stiffness:m1,settings:()=>A1(),isBusy:()=>Y,stopOtherPicks:()=>U1(),applyAnalysisLayer(e,t){f1.setAnalysisLayer(e,t),B1(),K1(),o0(),fv()},buildVolume:e=>Z1(e),startCheck:O0,onAnalysed:()=>t1?.panelsChanged?.()}),g1=Zf({$:G,part:p1,stiffness:m1,settings:()=>A1(),isBusy:()=>Y,onChange:()=>e0(),built:()=>J?X_?{reason:`The settings changed since the last build. Build again first, so the check describes what you would export.`}:{positions:J.positions,indices:J.indices,settings:$_}:{reason:`Build the design first.`}});n1=()=>{h1.refreshStale(),g1.refresh(),g1.settingsChanged()};function _1(e){let t=G(`resource-warning`);t.textContent=`Workload warning · ${e}`,t.hidden=!1}function v1(){G(`notice`).hidden=!0}function y1(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return;let n=e/1e3*t;return Number.isFinite(n)?n:void 0}var b1=e=>`${e.toLocaleString(void 0,{maximumSignificantDigits:4})} g`;function x1(){let e=!X_&&J,t=e?e.stats.topology.volume:null,n=G(`material-density`).valueAsNumber;G(`mesh-volume`).textContent=t==null?e?`Unavailable`:`—`:`${Q(t)} mm³`;let r=y1(t,n);return G(`mesh-mass`).textContent=r===void 0?`—`:b1(r),r===void 0?void 0:{densityGramsPerCm3:n,estimatedGrams:r}}G(`material-density`).addEventListener(`input`,x1);var S1=pu({autosave:e0,pickedFace:Mv}),C1={viewer:K,runJob:d0,measure:D0,setBusy:$,showBuildProgress:R0,display:ru(K),printProcess:S1},w1=eu({...C1,pickedFace:Mv}),T1=iu({...C1,sectionAt:Pv}),E1=du({...C1,sectionAt:Pv}),D1=vu(()=>[Z.hash,Q_,$_],$0,()=>K?.setDeviationSegments(),e=>{w1.reviewChanged(e),T1.reviewChanged(e),E1.reviewChanged(e),S1.reviewChanged(e)});function O1(e,t){D1.invalidate(),J=e,$_=I(t),X_=!1,x1()}function k1(){let t=cf(G(`pattern`).value).periodic;G(`cell-policy-controls`).hidden=!t;let n=null;if(t)try{let t=j1();n=y(t,!!e(t))}catch{return}G(`cell-policy`).disabled=Y||!!n,G(`cell-policy-note`).textContent=n??`Choose which cells the part keeps where its surface crosses the cell grid. Kept cells keep all their own sheet or struts; a cell counts as fully inside when the part's surface comes no more than half a percent of a cell into it, so cells flush with a face count. Trimming sheets at cell faces can leave small loose pieces; Remove loose pieces cleans them up.`}function A1(){let t=j1(),n=G(`cell-policy`).value;return n!==`clip`&&!y(t,!!e(t))?{...t,cellPolicy:n}:t}function j1(){let e=K_.value,{stochastic:t,surface:n,periodic:r,solid:i,tpms:a,strut:o,conformal:s,variation:c,regions:l}=cf(e);if(t)return Qv(e);let u=c?f1.read():void 0,d=c&&G(`grading`).checked&&!u,f=s&&!d&&G(`spherical`).checked,p=s&&!d&&G(`cylindrical`).checked,m=!r||d||f||p?`min`:G(`cell-anchor`).value,h=Array.from(G(`beam-edits`).children,e=>e.edit),g=G(`radial-reference`).value,_=G(`radial-target`).value,v=i?`shell`:_===`offset`&&!a?`lattice`:_,y=r&&!d&&G(`radial-enabled`).checked&&(v!==`shell`||G(`shell-enabled`).checked)&&!(u&&v===`lattice`),b=i?1:+G(`thickness`).value,x=n?8:+G(`cell`).value,S=G(`mesher`).value||`standard`;return{...f?{spherical:{center:[`x`,`y`,`z`].map(e=>G(`cylinder-`+e).valueAsNumber),sectors:G(`cylinder-sectors`).valueAsNumber,bore:G(`cylinder-bore`).valueAsNumber,bands:G(`sphere-bands`).valueAsNumber,polarCutoff:G(`sphere-cutoff`).valueAsNumber}}:{},...p?{cylindrical:{center:[`x`,`y`,`z`].map(e=>G(`cylinder-`+e).valueAsNumber),sectors:G(`cylinder-sectors`).valueAsNumber,bore:G(`cylinder-bore`).valueAsNumber,axial:G(`cylinder-axial`).valueAsNumber,...G(`cylinder-straight`).checked&&o?{straight:!0}:{}}}:{},...c&&s1?{csvThickness:s1.frame===`source`?{...s1,sourceCenter:Q_}:s1}:{},...a&&G(`tpms-form`).value===`network`?{tpmsForm:`network`}:{},...G(`tpms-offset`).valueAsNumber&&a?{tpmsOffset:G(`tpms-offset`).valueAsNumber}:{},...a&&G(`transition-pattern`).value!==`none`&&G(`transition-pattern`).value!==e?{patternTransition:W_(G(`transition-pattern`).value)}:{},...a&&G(`offset-axis`).value!==`none`?{tpmsOffsetGrade:{axis:G(`offset-axis`).value,end:G(`offset-end`).valueAsNumber}}:{},pattern:e,...Ut(G(`pattern`).value)&&G(`surface-refinement`).value!==`target`&&G(`surface-collapse-length`).value?{surfaceCollapseLength:G(`surface-collapse-length`).valueAsNumber,surfaceCollapseCreaseAngle:G(`surface-collapse-crease`).valueAsNumber}:{},...Ut(G(`pattern`).value)&&G(`surface-improve-triangles`).checked?{surfaceImproveTriangles:!0}:{},...Ut(G(`pattern`).value)&&G(`surface-coarsen`).checked?{surfaceCoarsen:!0}:{},...Ut(G(`pattern`).value)&&G(`surface-merge-runs`).checked?{surfaceMergeRuns:!0}:{},...G(`pattern`).value===`surface-edge`&&G(`surface-omit-flat`).checked?{surfaceOmitFlat:!0,surfaceSeamAngle:G(`surface-seam-angle`).valueAsNumber}:{},...Ut(G(`pattern`).value)?G(`surface-refinement`).value===`target`?{surfaceTargetEdge:G(`surface-edge-length`).valueAsNumber,surfaceCollapseCreaseAngle:G(`surface-collapse-crease`).valueAsNumber}:G(`surface-refinement`).value===`length`?{surfaceMaxEdge:G(`surface-edge-length`).valueAsNumber}:{surfaceRefinement:G(`surface-refinement`).value===`passes`?G(`surface-split-count`).valueAsNumber:Number(G(`surface-refinement`).value)}:{},...G(`pattern`).value===`custom-solid`?{solidCell:u1}:{},...G(`pattern`).value===`custom-face`?{faceCell:l1}:{},...e===`custom`&&c1?{customCell:c1}:{},cell:x,thickness:b,...u?{thicknessFields:u}:{},...y?{radialThickness:{...[`path`,`smooth`].includes(g)?{smooth:g===`smooth`,path:G(`radial-path`).value.trim().split(/\r?\n/).map(e=>e.split(`,`).map(e=>e.trim()?Number(e):NaN))}:G(`radial-reference`).value===`surface`?{surface:!0}:G(`radial-reference`).value===`faces`?{faces:e1()}:{center:[`x`,`y`,`z`].map(e=>G(`radial-${e}`).valueAsNumber)},...G(`radial-reference`).value===`segment`?{end:[`x`,`y`,`z`].map(e=>G(`radial-end-${e}`).valueAsNumber)}:{},...v===`lattice`?{}:{target:v},radius:G(`radial-radius`).valueAsNumber,outer:G(`radial-outer`).valueAsNumber,...G(`radial-minimum`).value?{minimum:G(`radial-minimum`).valueAsNumber}:{},...G(`radial-maximum`).value?{maximum:G(`radial-maximum`).valueAsNumber}:{},...G(`radial-ramp`).value.trim()?{ramp:G(`radial-ramp`).value.trim().split(/\r?\n/).map(e=>e.split(`,`).map(e=>e.trim()?Number(e):NaN))}:{}}}:{},anchor:m,...c&&G(`attachment-enabled`).checked?{attachment:{band:G(`attachment-band`).valueAsNumber,extraThickness:G(`attachment-extra`).valueAsNumber}}:{},regions:l?Array.from(G(`regions`).children,e=>{let t=e.querySelector(`[data-mode]`).value,{thickness:n,delta:r,band:i,...a}=e.mask??{shape:e.querySelector(`[data-shape]`).value,center:[...e.querySelectorAll(`[data-center]`)].map(e=>e.valueAsNumber),size:[...e.querySelectorAll(`[data-size]`)].filter(e=>!e.closest(`label`).hidden).map(e=>e.valueAsNumber)};return{...a,mode:t,...t===`reinforce`?{thickness:e.querySelector(`[data-reinforcement]`).valueAsNumber}:{},...t===`thickness`?{delta:e.querySelector(`[data-delta]`).valueAsNumber,band:e.querySelector(`[data-band]`).valueAsNumber}:{},...t===`lattice`?{cell:e.querySelector(`[data-cellsize]`).valueAsNumber,band:e.querySelector(`[data-band]`).valueAsNumber}:{}}}).filter(e=>!i||e.mode!==`thickness`):[],...m===`custom`?{anchorPoint:[`x`,`y`,`z`].map(e=>+G(`anchor-${e}`).value)}:{},rotationZ:!r||d?0:+G(`rotation-z`).value,...r&&!d&&!f&&!p&&G(`independent-spacing`).checked?{cellDimensions:[`cell`,`cell-y`,`cell-z`].map(e=>+G(e).value)}:{},phase:r?[`x`,`y`,`z`].map(e=>+G(`phase-${e}`).value):[0,0,0],gradient:d?G(`axis`).value:`none`,cellEnd:d?+G(`cell-end`).value:x,thicknessEnd:d?+G(`thickness-end`).value:b,shell:G(`shell-enabled`).checked?+G(`shell`).value:0,...G(`void-probe-diameter`).value?{voidProbeDiameter:G(`void-probe-diameter`).valueAsNumber}:{},shellCoverage:G(`shell-enabled`).checked?G(`shell-coverage`).value:`all`,...G(`shell-enabled`).checked&&G(`shell-coverage`).value===`separate`?{cavityShell:G(`cavity-shell`).valueAsNumber}:{},...G(`shell-enabled`).checked&&G(`shell-coverage`).value===`faces`?{shellFaces:e1()}:{},quality:S===`webgpu-tolerance`?`fine`:G(`quality`).value===`custom`?`balanced`:G(`quality`).value,...S!==`webgpu-tolerance`&&G(`quality`).value===`custom`?{sampleSpacing:G(`sample-spacing`).valueAsNumber}:{},mesher:S,...S===`webgpu-tolerance`?{meshTolerance:G(`mesh-tolerance`).valueAsNumber,...G(`mesh-min-feature`).valueAsNumber>0?{meshMinFeature:G(`mesh-min-feature`).valueAsNumber}:{}}:{},...(o||n)&&h.length?{beamEdits:h}:{},...G(`feature-edges-enabled`).checked?{featureEdges:{angle:G(`feature-edge-angle`).valueAsNumber,diameter:G(`feature-edge-diameter`).valueAsNumber}}:{},...o?F1():{},...o&&!p&&!f?P1():{},...G(`shell-enabled`).checked&&G(`shell-blend`).valueAsNumber>0?{shellBlend:G(`shell-blend`).valueAsNumber}:{},...z1(e,d,f,p)&&G(`surface-ties`).checked?{surfaceTies:!0}:{},...G(`remove-loose-pieces`).checked?{removeLoosePieces:!0}:{},...G(`sharp-edges`).checked?{}:{sharpEdges:!1}}}var M1=null;function N1(){let e=G(`feature-edges-status`),t=G(`feature-edge-angle`).valueAsNumber;if(!q||!G(`feature-edges-enabled`).checked||!(t>0&&t<180)){e.textContent=``;return}(M1?.source!==q||M1.angle!==t)&&(M1={source:q,angle:t,...me(Fe(q,t))});let{count:n,length:r}=M1;e.textContent=n?`${n.toLocaleString()} edge pieces, ${Q(r)} mm in all, get a strut.`:`This part has no edges that sharp. Lower the angle to include gentler edges.`}function P1(){let e=G(`beam-section`).value;return e===`round`?{}:{beamSection:{shape:e,aspect:G(`beam-aspect`).valueAsNumber}}}function F1(){let e=G(`joint-fillet`).value===``?0:G(`joint-fillet`).valueAsNumber,t=G(`joint-scale`).value===``?1:G(`joint-scale`).valueAsNumber;return e===0&&t===1?{}:{strutJoints:{...e===0?{}:{fillet:e},...t===1?{}:{nodeScale:t}}}}var I1=0;function L1(){I1||=setTimeout(()=>{I1=0;try{R1()}catch{}},100)}function R1(){let t=G(`strut-print-result`),n=G(`strut-joints-note`),r=A1(),i=r.strutJoints??r.stochastic?.joints,a=r.stochastic?.diameter??r.thickness,o=i?.fillet??0,s=i?.nodeScale??1;n.textContent=i?`Ø ${Q(a*s)} mm at the joints, Ø ${Q(a)} mm mid-strut`+(o?`, rounded with a ${Q(o)} mm fillet.`:`.`):``;let c=cf(r.pattern).strut?e(r):null;if(!c){t.replaceChildren();return}let l=r.cellDimensions??[r.cell,r.cell,r.cell],u=G(`overhang-angle`).valueAsNumber;if(!(u>0&&u<90)||!l.every(e=>e>0)){t.replaceChildren(Object.assign(document.createElement(`li`),{textContent:`Enter an overhang angle between 0° and 90°.`}));return}let d=vt(c,l,{overhangAngle:u}),f=[d.flatCount?`${d.flatCount} of ${d.count} struts in each cell are flatter than ${Q(u)}° (the flattest is ${Q(d.shallowest)}°). The longest of them spans ${Q(d.longestFlat)} mm between joints.`:`All ${d.count} struts in each cell are at least ${Q(u)}° from the build plate (the flattest is ${Q(d.shallowest)}°).`,`${Q(d.connectivity)} struts meet at each joint on average: ${d.behaviour===`stretch`?`likely stretch-dominated (nodal connectivity 12 or more, by Maxwell's rule), stiff for its weight.`:`likely bending-dominated (nodal connectivity under 12, by Maxwell's rule), more compliant for its weight.`}`];d.flatCount&&r.gradient!==`none`&&f.push(`With grading, spans change along the part; this uses the starting cell size.`),d.flatCount&&f.push(`Smaller cells, thicker struts, rounded joints, or turning the part on the build plate shorten or support these spans.`),t.replaceChildren(...f.map(e=>Object.assign(document.createElement(`li`),{textContent:e})))}function z1(e,t,n,r){return Object.hasOwn(Ze,e)&&!t&&!n&&!r}function B1(){let e=K_.value,{stochastic:t,surface:n,periodic:r,solid:i,tpms:a,strut:o,conformal:s,variation:c,regions:l,thickness:u}=cf(e),d=!t&&G(`mesher`).value===`webgpu-tolerance`,f=G(`settings-view`),p={geometry:!0,placement:r,variation:t||c||i&&G(`shell-enabled`).checked,regions:!t,analysis:!t,tools:!0};for(let e of f.options)e.hidden=e.disabled=!p[e.value];p[f.value]||(f.value=`geometry`);let m={"solid-cell-panel":i,"face-cell-panel":e===`custom-face`,"custom-cell-panel":e===`custom`,"voronoi-panel":t,"surface-settings":n,"csv-panel":c,"tpms-offset-field":a,"pattern-transition-field":a,"density-panel":c,"probe-panel":u&&!n,"region-settings":l,"sweep-settings":!t&&!n&&!i,"stochastic-variation":t,"grading-options":!t,"gradient-panel":c,"thickness-fields-panel":c,"regular-export-options":!t&&!d,"beam-filters":o||n,"feature-edges-settings":!t,"strut-joints-panel":o||t,"beam-section-panel":o&&!(s&&!(c&&G(`grading`).checked)&&(G(`cylindrical`).checked||G(`spherical`).checked)),"strut-print-panel":o};for(let e of document.querySelectorAll(`[data-lattice-view]`))e.hidden=e.dataset.latticeView!==`any`&&e.dataset.latticeView!==f.value||m[e.id]===!1;f.dispatchEvent(new Event(`settings-view-sync`));for(let e of G(`settings-form`).querySelectorAll(`input, select, textarea`))e.disabled=Y;G(`pattern-description`).textContent=U_[e],G(`thickness-label`).textContent=o||n?`Beam diameter`:`Sheet thickness`,G(`base-dimensions`).classList.toggle(`paired-fields`,r&&!i),G(`base-dimensions`).hidden=t,G(`cell-size-field`).hidden=!r,G(`base-thickness-field`).hidden=!u,G(`map-metrics`).hidden=t,G(`quality-field`).hidden=d,G(`sample-spacing-field`).hidden=d||G(`quality`).value!==`custom`,G(`mesh-tolerance-field`).hidden=G(`mesh-min-feature-field`).hidden=!d,G(`mesh-tolerance`).disabled=G(`mesh-min-feature`).disabled=Y||!d,G(`mesher-field`).hidden=t,G(`voronoi-boundary-field`).hidden=e!==`voronoi`,G(`voronoi-surface-seeds-field`).hidden=e!==`voronoi`,G(`foam-fields`).hidden=e!==`foam`,G(`branch-fields`).hidden=e!==`branched`,G(`voronoi-override-length`).closest(`label`).hidden=!G(`voronoi-override-diameter`).value&&!G(`voronoi-override-length`).value,G(`regular-inspector`).hidden=t,G(`stochastic-inspector`).hidden=!t,G(`periodic-beam-export`).hidden=!o&&!n,G(`beam-format-field`).hidden=!o&&!n&&!t,G(`refine-gyroid-field`).hidden=e!==`gyroid`,G(`export-simplify-tolerance-field`).hidden=!G(`export-simplify-curved`).checked;let h=c&&G(`grading`).checked,g=s&&!h&&G(`spherical`).checked,_=g||s&&!h&&G(`cylindrical`).checked;G(`grading`).closest(`label`).hidden=!c||_,G(`gradient-controls`).hidden=!c||!G(`grading`).checked,G(`attachment-enabled`).closest(`label`).hidden=!c,G(`surface-ties-field`).hidden=G(`surface-ties-note`).hidden=!z1(e,h,g,_&&!g),G(`cylindrical-field`).hidden=G(`spherical-field`).hidden=!s||G(`grading`).checked,G(`quad-export`).disabled=Y||!G(`quad-file`).files.length,G(`quad-preview`).disabled=G(`quad-export`).disabled||!K,G(`quad-export-stl`).disabled=G(`quad-export`).disabled,G(`voronoi-export`).disabled=Y||!t0(),G(`voronoi-preview`).disabled=G(`voronoi-export`).disabled||!K;let v=G(`warp-pattern`).value===`custom`&&!c1;G(`warp-custom-needed`).hidden=!v,G(`warp-export`).disabled=Y||!t0()||v,G(`warp-preview`).disabled=G(`warp-export`).disabled||!K,G(`warp-stl`).disabled=G(`warp-export`).disabled;let y=G(`surface-refinement`).value===`target`;G(`surface-collapse-length-field`).hidden=!Ut(G(`pattern`).value)||y,G(`surface-collapse-length`).disabled=Y||G(`surface-collapse-length-field`).hidden,G(`surface-collapse-crease-field`).hidden=!Ut(G(`pattern`).value)||!y&&!G(`surface-collapse-length`).value,G(`surface-collapse-crease`).disabled=Y||G(`surface-collapse-crease-field`).hidden,G(`surface-improve-triangles-field`).hidden=!Ut(G(`pattern`).value),G(`surface-improve-triangles`).disabled=Y||G(`surface-improve-triangles-field`).hidden,G(`surface-coarsen-field`).hidden=!Ut(G(`pattern`).value),G(`surface-coarsen`).disabled=Y||G(`surface-coarsen-field`).hidden,G(`surface-merge-runs-field`).hidden=!Ut(G(`pattern`).value),G(`surface-merge-runs`).disabled=Y||G(`surface-merge-runs-field`).hidden,G(`surface-omit-flat-field`).hidden=G(`pattern`).value!==`surface-edge`,G(`surface-omit-flat`).disabled=Y||G(`surface-omit-flat-field`).hidden,G(`surface-seam-angle-field`).hidden=G(`surface-omit-flat-field`).hidden||!G(`surface-omit-flat`).checked,G(`surface-seam-angle`).disabled=Y||G(`surface-seam-angle-field`).hidden,G(`surface-refinement-field`).hidden=!Ut(G(`pattern`).value),G(`surface-refinement`).disabled=Y||G(`surface-refinement-field`).hidden,G(`surface-split-count-field`).hidden=G(`surface-refinement-field`).hidden||G(`surface-refinement`).value!==`passes`,G(`surface-split-count`).disabled=Y||G(`surface-split-count-field`).hidden,G(`surface-edge-length-field`).hidden=G(`surface-refinement-field`).hidden||![`length`,`target`].includes(G(`surface-refinement`).value),G(`surface-edge-length-label`).textContent=y?`Target edge spacing (mm)`:`Maximum edge length (mm)`,G(`surface-edge-length`).disabled=Y||G(`surface-edge-length-field`).hidden,G(`cylinder-settings`).hidden=!_,G(`sphere-options`).hidden=!g,G(`cylinder-axial-field`).hidden=g,G(`cylinder-straight-field`).hidden=g||!o;for(let e of G(`cylinder-settings`).querySelectorAll(`input`))e.disabled=Y||!_||!!e.closest(`[hidden]`);G(`face-cell-file`).disabled=G(`solid-cell-file`).disabled=Y,G(`custom-cell-file`).disabled=G(`custom-cell-edit`).disabled=Y,G(`custom-cell-export`).disabled=G(`custom-cell-export-csv`).disabled=Y||!c1,G(`csv-blend-field`).hidden=G(`csv-thickness-outside`).value!==`blend`,G(`csv-blend-width`).disabled=Y||G(`csv-blend-field`).hidden,G(`csv-thickness-file`).disabled=G(`csv-thickness-clear`).disabled=Y,f1.sync(Y,c);let b=c&&G(`fields-enabled`).checked;G(`grading`).disabled=Y||b,b&&(G(`gradient-controls`).hidden=!0),G(`radial-target`).querySelector(`[value="lattice"]`).disabled=b;let x=G(`probe-field`);x.querySelector(`[value=offset]`).disabled=!a,a||(x.value=`thickness`),G(`tpms-offset`).disabled=G(`offset-axis`).disabled=G(`tpms-form`).disabled=Y||!a;let S=G(`transition-axis`).value,C=![`x`,`y`,`z`].includes(S);G(`transition-band-fields`).hidden=C,G(`transition-region-fields`).hidden=!C,G(`transition-sy-field`).hidden=S!==`box`,G(`transition-sz-field`).hidden=S===`sphere`;for(let e of[`transition-pattern`,`transition-axis`,`transition-from`,`transition-to`,`transition-cx`,`transition-cy`,`transition-cz`,`transition-sx`,`transition-sy`,`transition-sz`,`transition-band`])G(e).disabled=Y||!a||!!G(e).closest(`[hidden]`);G(`transition-sx-label`).textContent=S===`box`?`Size X`:`Diameter`,G(`transition-sz-label`).textContent=S===`box`?`Size Z`:`Height`;for(let t of G(`transition-pattern`).options)t.disabled=t.value===e;G(`offset-end-field`).hidden=!a||G(`offset-axis`).value===`none`,G(`offset-end`).disabled=Y||G(`offset-end-field`).hidden,G(`probe-thickness`).disabled=Y||!q,G(`preview-thickness`).disabled=Y||!q,G(`calibrate-density`).disabled=Y,G(`calibrate-part-density`).disabled=Y||!q;let w=c||i&&G(`shell-enabled`).checked;G(`radial-enabled`).disabled=Y||!w||c&&G(`grading`).checked,G(`radial-fields`).hidden=!w||c&&G(`grading`).checked||!G(`radial-enabled`).checked;for(let e of G(`radial-fields`).querySelectorAll(`input`))e.disabled=Y||G(`radial-fields`).hidden;G(`radial-target`).querySelector(`[value="offset"]`).disabled=!a,G(`radial-target`).querySelector(`[value="shell"]`).disabled=!G(`shell-enabled`).checked,G(`radial-target`).closest(`label`).hidden=i,G(`radial-target`).disabled=Y||G(`radial-fields`).hidden||i,G(`radial-reference`).disabled=Y||G(`radial-fields`).hidden,G(`radial-reference`).querySelector(`[value="faces"]`).disabled=!Z.faces.length,G(`shell-coverage`).querySelector(`[value="faces"]`).disabled=!Z.faces.length,G(`radial-ramp`).disabled=Y||G(`radial-fields`).hidden,a0(),G(`radial-path-field`).hidden=![`path`,`smooth`].includes(G(`radial-reference`).value),G(`radial-path`).disabled=Y||G(`radial-fields`).hidden||G(`radial-path-field`).hidden;for(let e of[`x`,`y`,`z`]){let t=G(`radial-${e}`);t.closest(`label`).hidden=[`surface`,`faces`,`path`,`smooth`].includes(G(`radial-reference`).value),t.disabled=Y||G(`radial-fields`).hidden||t.closest(`label`).hidden}G(`radial-end-fields`).hidden=G(`radial-reference`).value!==`segment`;for(let e of G(`radial-end-fields`).querySelectorAll(`input`))e.disabled=Y||G(`radial-fields`).hidden||G(`radial-end-fields`).hidden;G(`attachment-fields`).hidden=!c||!G(`attachment-enabled`).checked;for(let e of[`attachment-band`,`attachment-extra`])G(e).disabled=Y||G(`attachment-fields`).hidden;G(`import-mask`).disabled=Y||!q,G(`add-region`).disabled=Y,G(`add-drain-holes`).disabled=Y||!q||!G(`shell-enabled`).checked;for(let e of G(`regions`).querySelectorAll(`button`))e.disabled=Y;for(let e of G(`regions`).children){let t=e.querySelector(`[data-mode]`);t.querySelector(`[value="thickness"]`).disabled=i,e.hidden=i&&t.value===`thickness`}for(let e of G(`regions`).querySelectorAll(`input`))e.disabled=Y||!!e.closest(`[hidden]`);let T=[`custom-face`,`custom-solid`].includes(G(`pattern`).value);G(`thickness`).disabled=Y||!u,G(`pattern`).value===`custom-solid`&&(G(`probe-thickness`).disabled=!0,G(`preview-thickness`).disabled=!0),G(`face-repeat-field`).hidden=!T,G(`face-repeat-axis`).disabled=Y||!T,G(`preview-cell`).disabled=Y||!K||Ut(G(`pattern`).value),G(`pick-anchor`).disabled=Y||_||G(`grading`).checked||!K||!q,G(`pick-anchor`).disabled&&G(`pick-anchor`).getAttribute(`aria-pressed`)===`true`&&U1(),k1(),G(`cell-anchor`).disabled=Y||_||G(`grading`).checked,G(`cell-anchor`).closest(`label`).hidden=G(`pick-anchor`).hidden=_;let E=!_&&!G(`grading`).checked&&G(`cell-anchor`).value===`custom`;G(`anchor-controls`).hidden=!E;for(let e of[`x`,`y`,`z`])G(`anchor-${e}`).disabled=Y||!E;G(`rotation-z`).disabled=Y||G(`grading`).checked,G(`regular-honeycomb`).hidden=G(`pattern`).value!==`honeycomb`,G(`regular-honeycomb`).disabled=Y||G(`grading`).checked,G(`independent-spacing`).closest(`label`).hidden=_,G(`independent-spacing`).disabled=Y||_||G(`grading`).checked;let D=!_&&!G(`grading`).checked&&G(`independent-spacing`).checked;G(`spacing-controls`).hidden=!D,G(`cell-y`).disabled=G(`cell-z`).disabled=Y||!D;for(let e of[`axis`,`cell-end`,`thickness-end`])G(e).disabled=Y||!G(`grading`).checked;G(`shell`).disabled=Y||!G(`shell-enabled`).checked,G(`shell-coverage`).disabled=G(`shell`).disabled,G(`shell-coverage-field`).hidden=!G(`shell-enabled`).checked,G(`cavity-shell-field`).hidden=!G(`shell-enabled`).checked||G(`shell-coverage`).value!==`separate`,G(`feature-edges-fields`).hidden=!G(`feature-edges-enabled`).checked,N1(),G(`shell-blend-field`).hidden=!G(`shell-enabled`).checked,G(`shell-blend`).disabled=Y||G(`shell-blend-field`).hidden,G(`cavity-shell`).disabled=Y||G(`cavity-shell-field`).hidden;for(let e of G(`settings-form`).querySelectorAll(`input, select, textarea`))e.closest(`[hidden]`)&&(e.disabled=!0);L1()}function V1(e){let t=document.createElement(`fieldset`);t.innerHTML=`<legend>Region</legend>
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
    <button type="button" class="quiet">Remove region</button>`;let n=t.querySelector(`[data-mode]`),r=t.querySelector(`[data-reinforcement]`);n.value=e.mode,r.value=e.thickness??2,t.querySelector(`[data-delta]`).value=e.delta??.4,t.querySelector(`[data-cellsize]`).value=e.cell??3,t.querySelector(`[data-band]`).value=e.band??1;function i(){r.closest(`label`).hidden=n.value!==`reinforce`,r.disabled=Y||n.value!==`reinforce`;let e=t.querySelector(`[data-cellsize]`);e.closest(`label`).hidden=n.value!==`lattice`,e.disabled=Y||n.value!==`lattice`;let i=t.querySelector(`[data-delta]`);i.closest(`label`).hidden=n.value!==`thickness`,i.disabled=Y||n.value!==`thickness`;let a=t.querySelector(`[data-band]`);a.closest(`label`).hidden=![`thickness`,`lattice`].includes(n.value),a.disabled=Y||a.closest(`label`).hidden}n.addEventListener(`input`,i),i();let a=t.querySelector(`[data-shape]`);if(e.shape===`mesh`){an(e.positions),t.mask=e,t.querySelector(`.paired-fields`).remove();let n=document.createElement(`p`);n.textContent=e.name,a.closest(`label`).replaceWith(n)}else{a.value=e.shape??`box`;let n=()=>{let e={box:[`X size`,`Y size`,`Z size`],sphere:[`Diameter`],cylinder:[`Diameter`,`Height`]}[a.value];t.querySelectorAll(`[data-size]`).forEach((t,n)=>{let r=t.closest(`label`);r.hidden=n>=e.length,t.disabled=Y||r.hidden,r.hidden||(r.querySelector(`span`).textContent=`${e[n]} (mm)`)})};a.addEventListener(`input`,n);for(let n of[`center`,`size`])t.querySelectorAll(`[data-${n}]`).forEach((t,r)=>{t.value=e[n][r]??5});n()}t.querySelector(`button`).addEventListener(`click`,()=>{t.remove(),B1(),K1(),o0()}),G(`regions`).append(t)}G(`add-region`).addEventListener(`click`,()=>{V1({mode:`preserve`,center:[0,0,0],size:[5,5,5]}),B1(),K1(),o0()}),G(`import-mask`).addEventListener(`click`,()=>G(`mask-file`).click());function H1(e,{diameter:t,perSide:n,sides:r}){if(!q||!J_)throw Error(`Load a part first.`);let i=ht(q);try{let a=uf(e),o=null,s=``;try{let n=Se({...e,regions:[]},J_.bounds);o=(e,r,i)=>n(e,r,i,-(a+t/4))}catch(e){s=e.message}let c=J_.bounds.min[0]-1,{regions:l,holes:u}=df(q,J_.bounds,{diameter:t,shell:a,perSide:n,sides:r,field:o,inside:(e,t,n)=>i.crossings(c,t,n,1e-5).filter(t=>t<e).length%2==1}),d=u.filter(e=>e.betweenStruts===!1).length,f=r.filter(e=>!u.some(t=>t.side===e));return{regions:l,message:u.length?`Added ${u.length} drain hole${u.length===1?``:`s`} as exclude regions.`+(d?` ${d} could not avoid a strut; move ${d===1?`it`:`them`} or change the phase if needed.`:``)+(s?` The lattice could not be checked here (${s.replace(/\.$/,``)}), so the holes may land on struts: check them in the preview.`:``)+(f.length?` No flat ${f.join(` or `)} face was large enough for a hole.`:``):`No flat ${r.join(` or `)} face is large enough for a ${Q(t)} mm hole. Add an exclude cylinder by hand instead.`}}finally{i.dispose()}}G(`add-drain-holes`).addEventListener(`click`,()=>{if(!q||!G(`shell-enabled`).checked)return;let e=G(`drain-status`);try{let t={both:[`bottom`,`top`],bottom:[`bottom`],top:[`top`]}[G(`drain-sides`).value],{regions:n,message:r}=H1(A1(),{diameter:G(`drain-diameter`).valueAsNumber,perSide:G(`drain-count`).valueAsNumber,sides:t});for(let e of n)V1(e);B1(),K1(),o0(),e.textContent=r}catch(t){e.textContent=t.message}}),G(`mask-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(e.target.value=``,!t||Y||!q)return;let n=++X;$(!0,`Checking STL region`);try{t.size>4e6&&_1(`This STL region is over 4 MB. Importing it may take longer.`);let e=await t.arrayBuffer();if(n!==X)return;let r=new bo().parse(e),i=r.attributes.position.array.map((e,t)=>e*Z.scale-Q_[t%3]);r.dispose();let a={shape:`mesh`,mode:`exclude`,name:t.name,positions:Array.from(i)};Ne(_1,()=>te([...A1().regions,a]));let{report:o}=await f0({type:`inspect`,positions:i});if(n!==X)return;if(o.openEdges||o.nonManifoldEdges||o.degenerate)throw Error(`The STL region must be a closed mesh.`);V1(a),$(!1),K1(),o0(),v1()}catch(e){n===X&&d1(e.message,!0)}finally{n===X&&($(!1),c0())}});function U1(){m1.stopPicking(),t1?.stopPicking?.(),G(`choose-faces`).getAttribute(`aria-pressed`)===`true`&&(G(`choose-faces`).setAttribute(`aria-pressed`,`false`),G(`choose-faces`).textContent=`Select faces for fields`,K?.setAnchorPick(null)),G(`pick-cad-face`).setAttribute(`aria-pressed`,`false`),G(`pick-cad-face`).textContent=`Select STEP face`;let e=G(`pick-anchor`);e.getAttribute(`aria-pressed`)===`true`&&(K?.setAnchorPick(null),e.setAttribute(`aria-pressed`,`false`),e.textContent=`Pick anchor on source`)}var W1=Kl(A1());function G1(){G(`undo-settings`).disabled=Y||!W1.canUndo,G(`redo-settings`).disabled=Y||!W1.canRedo}function K1(){n1(),G(`settings-form`).checkValidity()&&(W1.record(A1()),e0(),t1?.panelsChanged()),G1()}function q1(e){let t=e.criteria,n=t.axis&&t.axis!==`any`?` · ${t.axis.toUpperCase()} within ${t.maximumAngle??90}°`:``,r=t.connectivity&&t.connectivity!==`any`?` · ${t.connectivity}`:``;return`${e.action===`remove`?`Remove`:`Keep only`} ${t.minimumLength||0}–${t.maximumLength??`any`} mm${n}${r}`}function J1(e){let t=document.createElement(`div`);t.className=`field`,t.edit=e;let n=document.createElement(`span`);n.textContent=q1(e);let r=document.createElement(`button`);return r.type=`button`,r.textContent=`✕`,r.setAttribute(`aria-label`,`Drop this beam edit`),r.addEventListener(`click`,()=>{Y||(t.remove(),Y1(),G(`beam-view`).hidden||Yv(),K1())}),t.append(n,r),t}function Y1(){let e=G(`beam-edits`).children.length;G(`beam-edit-count`).textContent=e?`${e} committed beam edit${e>1?`s`:``} applied on top of the filters`:``}for(let[e,t]of[[`beam-remove`,`remove`],[`beam-keep`,`keep`]])G(e).addEventListener(`click`,()=>{if(Y)return;let e=G(`beam-min-length`).value?G(`beam-min-length`).valueAsNumber:0,n=G(`beam-max-length`).value?G(`beam-max-length`).valueAsNumber:1/0,r=G(`beam-max-angle`).value?G(`beam-max-angle`).valueAsNumber:90;if(!Number.isFinite(e)||e<0||!(n===1/0||Number.isFinite(n)&&n>0&&n>=e)||!Number.isFinite(r)||r<0||r>90){d1(`Enter valid beam edit bounds: lengths of 0 mm or more with a positive maximum at or above the minimum, and an angle from 0 to 90 degrees.`,!0);return}let i={minimumLength:e,axis:G(`beam-axis`).value,maximumAngle:r,connectivity:G(`beam-connectivity`).value,...n===1/0?{}:{maximumLength:n}};G(`beam-edits`).append(J1({action:t,criteria:i})),Y1(),G(`beam-view`).hidden||Yv(),K1()});function X1(){let e=t1?.projectScript(),t=Z.snapshot(A1()),n=S1.snapshot();n&&(t.source.printCheck=n);let r=m1.loadCase();r&&(t.source={...t.source,loadCase:r});let i=g1.rows();return i&&(t.source={...t.source,latticeChecks:i}),{...t,...e?{script:e}:{}}}async function Z1(e){if(Y)throw Error(`Wait for the current job to finish.`);if(!t0())throw Error(`Open a closed part first.`);$(!0,`Building to measure the volume`);try{let t=(await T0(e,R0)).stats.topology?.volume;if(!Number.isFinite(t))throw Error(`The build has no closed volume to measure.`);return t}finally{$(!1),c0()}}function Q1(){S1.validate();let e=X1();return Ne(_1,()=>Ul(e.source,e.settings,e.positions,e.script))}var $1=Zd(Xd,e=>{G(`autosave-status`).textContent=e});function e0(){Z.raw&&$1.schedule(X1())}document.addEventListener(`visibilitychange`,()=>{document.hidden&&$1.flush()}),window.addEventListener(`pagehide`,$1.flush);function t0(){return!!q&&!!J_&&!J_.openEdges&&!J_.nonManifoldEdges&&!J_.degenerate}function $(e,t=``){Y=e,w1.setBusy(e),T1.setBusy(e),E1.setBusy(e),S1.setBusy(e),G(`geometry-backend`).disabled=e,e&&U1(),G(`busy-panel`).hidden=!e,G(`cancel`).hidden=!e,G(`generate`).disabled=e||!t0(),G(`file-input`).disabled=e,G(`units`).disabled=e,G(`sample-button`).disabled=e,G(`repair-mesh`).disabled=e,G(`pick-cad-face`).disabled=e,G(`choose-faces`).disabled=G(`clear-faces`).disabled=e,m1.setBusy(e),h1.setBusy(e),g1.setBusy(e),G(`shape-body`).disabled=G(`unshape-body`).disabled=e,G(`face-grid-diameter`).disabled=G(`export-face-grid-stl`).disabled=e;for(let t of[`face-grid-u`,`face-grid-v`,`preview-face-grid`,`export-face-grid`])G(t).disabled=e;wv(),G(`dropzone`).setAttribute(`aria-disabled`,String(e)),G(`review-export`).disabled=G(`export`).disabled=e||!J||X_,G(`refine-gyroid`).disabled=e,G(`export-quality`).disabled=e,G(`mesh-format`).disabled=e,G(`export-deviation-report`).disabled=e,G(`export-simplify`).disabled=e,G(`export-simplify-curved`).disabled=e,G(`export-simplify-deviation`).disabled=e,G(`export-deviation-overlay`).disabled=e||!K,G(`beam-format`).disabled=e,G(`export-beams`).disabled=e||!t0(),G(`preview-beams`).disabled=e||!K||!t0();for(let t of G(`beam-filters`).querySelectorAll(`input, select, button`))t.disabled=e;G(`save-settings`).disabled=e||!J||X_;for(let t of[`preset-name`,`save-preset`,`load-preset`])G(t).disabled=e;G(`sweep-values`).disabled=e,G(`sweep-parameter`).disabled=e,G(`run-sweep`).disabled=e||!t0(),G(`save-sweep`).disabled=e||!i1,G(`export-sweep`).disabled=e||!i1;for(let t of G(`sweep-results`).querySelectorAll(`button`))t.disabled=e||!t0();G(`save-project`).disabled=e||!q,B1(),G1(),e&&(G(`busy-stage`).textContent=t,G(`progress`).value=0,G(`busy-percent`).textContent=`…`)}var n0=0;function r0(e){G(`radial-ramp`).value=e.map(e=>e.join(`, `)).join(`
`),G(`radial-ramp`).dispatchEvent(new Event(`change`,{bubbles:!0}))}function i0(){return A1().radialThickness?.ramp??[[0,0],[1,1]]}function a0(){let e=G(`radial-ramp-preview`),t=G(`radial-ramp-caption`);if(e.hidden=!0,G(`ramp-editor`).hidden=!0,t.textContent=``,G(`radial-fields`).hidden)return;let n=A1();if(!n.radialThickness)return;try{d(n)}catch(e){t.textContent=e.message;return}let{radius:r,outer:i,minimum:a,maximum:o,ramp:s,target:c}=n.radialThickness,l=p({...n,thickness:c===`offset`?n.tpmsOffset??0:c===`shell`?n.shell:n.thickness,radialThickness:{surface:!0,radius:r,outer:i,minimum:a,maximum:o,ramp:s,target:c}},{min:[0,0,0],max:[1,1,1]}),u=i0();n0=Math.min(n0,u.length-1);let f=G(`ramp-point`);f.options.length!==u.length&&f.replaceChildren(...u.map((e,t)=>new Option(t+1,t))),f.value=n0;let m=n0===0||n0===u.length-1,h=G(`ramp-distance`),g=G(`ramp-weight`);if(g.value=u[n0][1],h.disabled=g.disabled=G(`ramp-remove`).disabled=Y||m,!m){let e=u[n0-1][0],t=u[n0+1][0],n=(t-e)/1e3;h.min=Math.min(u[n0][0],e+n),h.max=Math.max(u[n0][0],t-n)}h.value=u[n0][0],G(`ramp-add`).disabled=Y,f.disabled=Y,G(`ramp-editor`).hidden=!1;let _=e.width,v=e.height,y=Array.from({length:_-24+1},(e,t)=>t/(_-24));for(let[e]of s??[])y.push(e);y.sort((e,t)=>e-t);let b=y.map(e=>l(0,0,0,e*r,0)),x=b.reduce((e,t)=>Math.min(e,t),1/0),S=b.reduce((e,t)=>Math.max(e,t),-1/0),C=e.getContext(`2d`);C&&(C.clearRect(0,0,_,v),C.strokeStyle=`#465741`,C.strokeRect(12,12,_-24,v-24),C.beginPath(),b.forEach((e,t)=>{let n=12+y[t]*(_-24),r=v-12-(S===x?.5:(e-x)/(S-x))*(v-24);t===0?C.moveTo(n,r):C.lineTo(n,r)}),C.strokeStyle=`#c4ef92`,C.lineWidth=2,C.stroke(),u.forEach(([e],t)=>{let n=l(0,0,0,e*r,0),i=v-12-(S===x?.5:(n-x)/(S-x))*(v-24);C.beginPath(),C.arc(12+e*(_-24),i,t===n0?5:3,0,2*Math.PI),C.fillStyle=t===n0?`#ffffff`:`#c4ef92`,C.fill()}),e.hidden=!1,t.textContent=`0–`+Q(r)+` mm from reference · `+Q(x)+`–`+Q(S)+(c===`offset`?` TPMS level`:` mm thickness`))}function o0(){K?.setDeviationSegments(),a0(),G(`density-calibration`).textContent=``,j0(),oy(),G(`probe-result`).textContent=``,Yv(),J&&(X_=Gl(A1())!==Gl($_),X_&&D1.invalidate(),G(`result-badge`).textContent=X_?`SETTINGS CHANGED`:u0($_),G(`result-badge`).classList.toggle(`stale`,X_),G(`mesh-tolerance-report`).hidden=X_||!J.stats.meshTolerance,G(`review-export`).disabled=G(`export`).disabled=Y||X_,G(`save-settings`).disabled=Y||X_,x1()),Wt(K_.value)&&ey(),c0(),s0()}function s0(){K?.setRegions(G(`show-regions`).checked?A1().regions??[]:[])}G(`show-regions`).addEventListener(`change`,e=>{e.stopPropagation(),s0()}),G(`show-regions`).addEventListener(`input`,e=>e.stopPropagation());function c0(){if(q){G(`map-metrics`).textContent=``;try{if(Wt(K_.value)){let e=A1();c(e);let t=l0(e.stochastic);G(`resolution-note`).hidden=!1,G(`resolution-note`).textContent=`${Q(t.step)} mm sample spacing · about ${(t.points/1e6).toFixed(2)}M samples${t.warning?` · `+t.warning:``}`,G(`resolution-note`).classList.toggle(`warning`,!!t.warning),G(`generate`).disabled=Y||!t0();return}let e=A1(),t=Ne(_1,()=>Jt(J_.bounds,e)),n=t.mapMetrics;n&&(G(`map-metrics`).textContent=`Local spacing `+Q(n.minimumSpacing)+`–`+Q(n.maximumSpacing)+` mm · min Jacobian `+n.minimumJacobian.toPrecision(3)+` mm⁻³`),G(`resolution-note`).hidden=!1;let r=e.mesher===`webgpu-tolerance`?`initial reference spacing`:`sample spacing`;G(`resolution-note`).textContent=`${Q(t.step)} mm ${r} · ${(t.points/1e6).toFixed(2)}M samples${t.warning?` · `+t.warning:``}`,G(`resolution-note`).classList.toggle(`warning`,!!t.warning),G(`generate`).disabled=Y||!t0()}catch(e){G(`resolution-note`).hidden=!1,G(`resolution-note`).textContent=e.message,G(`resolution-note`).classList.add(`warning`),G(`generate`).disabled=!0}}}function l0(e){let t=en(ye(e),e),n=Math.max(e.diameter,e.endDiameter,e.diameterOverride?.diameter??0),{min:r,max:i}=J_.bounds,a=r.reduce((e,r,a)=>e*(Math.ceil((i[a]-r+n)/t)+5),1);return{step:t,points:a,warning:jt(a)}}function u0(e){return e.mesher===`webgpu-tolerance`?`WEBGPU DEVIATION PREVIEW`:(e.stochastic&&(e=e.stochastic),e.sampleSpacing===void 0?e.quality?`${e.quality.toUpperCase()} PREVIEW`:`STOCHASTIC PREVIEW`:`${Q(e.sampleSpacing)} MM SPACING PREVIEW`)}async function d0(e,t,n){let r=bu(e,t,{...n,onProgress(e){e.warning?_1(e.warning):n.onProgress?.(e)}});Y_=r;try{return await r.promise}finally{Y_===r&&(Y_=null)}}function f0(e,t,n=[]){return d0(new Worker(new URL(new URL(`geometry.worker-z-vIMmrN.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),e,{onProgress:t,transfer:n,read(e){if(e.type===`error`)throw Error(e.message);return e}})}function p0(){a1?.terminate(),a1=null}G(`app-version`).textContent=`v${yu}${Yu()?` · desktop`:``}`;var m0=!1;Od().then(e=>{e&&(m0=!0,m1.engineChanged())});var h0=!1,g0=xd().then(e=>(h0=e,e&&(G(`live-rebuild-field`).hidden=!1),e)),_0=[`webgpu`,`webgpu-tolerance`],v0=()=>Yu();if(!v0())for(let e of _0)G(`mesher`).querySelector(`option[value="${e}"]`)?.remove();Yu()&&(G(`live-rebuild-field`).hidden=!1,globalThis.simplicitDiagnostics.benchmarkTransfer=Xu,globalThis.simplicitDiagnostics.compareGpuDistances=async()=>{let[{invoke:e},{sampleGpuDistances:t},{createSolid:n,sourceDistanceRange:r},{encodeEngineRequest:i}]=await Promise.all([Ju(()=>import(`./core-CSf8FaVs.js`),__vite__mapDeps([0,1]),import.meta.url),Ju(()=>import(`./webgpu-distance-JYNdy2bj.js`),[],import.meta.url),Ju(()=>import(`./mesh-Utl6Y0mw.js`),__vite__mapDeps([3,4]),import.meta.url),Ju(()=>import(`./engine-protocol-BYn-Afd3.js`),__vite__mapDeps([5,6]),import.meta.url)]),a={...A1(),mesher:`standard`},o=Jt(ze(q),a),s=n(q);try{let n=performance.now(),{distances:c}=await t(s.bvh,o,r(a,o.step).maxDistance),l=(performance.now()-n)/1e3,u=performance.now(),d=new Float32Array(await e(`gpu_distances`,i(a,q))),f=(performance.now()-u)/1e3,p=0,m=0;for(let e=0;e<c.length;e++)Object.is(c[e],d[e])?p++:m=Math.max(m,Math.abs(c[e]-d[e]));let h=ze(q),g=Math.max(...h.min.map(Math.abs),...h.max.map(Math.abs),o.step),_=m/2**(Math.floor(Math.log2(g))-23);return{points:c.length,rustPoints:d.length,identical:p,largest:m,coordinateSteps:_,browserSeconds:l,rustSeconds:f,card:await e(`gpu_card`)}}finally{s.dispose()}});var y0=[`generate`,`voronoi-stl`];function b0(e){return y0.includes(e)&&(Yu()||h0)}async function x0(){if(Yu())return`native`;if(await g0&&h0)return`wasm`;throw Error(`This copy of the web app has no Rust engine, so it cannot build lattices. Build it with npm run build:wasm before npm run build.`)}async function S0(e,t,n=!1){t?.({fraction:.02,stage:`Building with the Rust engine (WebAssembly)`});let r=Tu(`WebAssembly engine: request sent to answer decoded`),i=jd(e,q,K?{coarseTriangles:Vu}:{});Y_=i;let a;try{a=await i.promise}catch(e){if(!e.engineStart)throw e;if(h0=!1,G(`live-rebuild-field`).hidden=!0,n)return null;throw Error(`${e.message} Lattices cannot be built in this browser.`)}finally{Y_===i&&(Y_=null),r()}if(Eu(a.stats?.trace),a.status===`built`){if(!n)for(let e of a.warnings)_1(e);return a.engine=`wasm`,a}if(n)return console.warn(`Live rebuild skipped: ${a.status}: ${a.message}`),null;throw a.status===`unsupported`?Error(a.message.replace(/^The native engine/,`The Rust engine`)):Error(`The WebAssembly engine failed: ${a.message}`)}async function C0(e,t,n=!1){t?.({fraction:.02,stage:`Building with the native engine`});let r=Tu(`native engine: request sent to answer decoded`),i=e.mesher===`webgpu`,a=id(i?{...e,mesher:`standard`}:e,q,{previewTriangles:ed(),...K?{coarseTriangles:Vu}:{},...i?{gpu:!0}:{}},t&&(({fraction:e,stage:n})=>t({fraction:.02+.93*e,stage:n})));Y_=a;let o;try{o=await a.promise}finally{Y_===a&&(Y_=null),r()}if(Eu(o.stats?.trace),o.status===`built`){if(!n)for(let e of o.warnings)_1(e);return o}if(n)return console.warn(`Live rebuild skipped: ${o.status}: ${o.message}`),null;throw o.status===`unsupported`?Error(o.message):Error(`The native engine failed: ${o.message}`)}async function w0(e,{nodes:t,beams:n},r,i,a){let o=await x0(),s={lattice:`graph`,tool:e,graph:{nodes:t,beams:n},diameter:r,clip:!!i},c=i??new Float32Array;a?.({fraction:.3,stage:`Building solid struts with the Rust engine`});let l=o===`native`?id(s,c,{},a&&(({fraction:e,stage:t})=>a({fraction:.3+.65*e,stage:t}))):jd(s,c,{});Y_=l;let u;try{u=await l.promise}finally{Y_===l&&(Y_=null)}if(u.status!==`built`)throw Error(u.message);for(let e of u.warnings)_1(e);return{positions:u.positions,indices:u.indices,center:u.stats.center}}async function T0(e,t,n=`generate`,r,i,{previewNormals:a=!1,live:o=!1}={}){o||await Y0();let s=n===`voronoi-stl`?{...e,lattice:`stochastic`}:e,c=y0.includes(n),l=c?o?b0(n)?Yu()?`native`:`wasm`:null:await x0():null,u=l===`native`?await C0(s,t,o):l===`wasm`?await S0(s,t,o):null;if(c&&!u)return null;let d=a1?void 0:q,f=u?{type:`finish-native`,positions:d,settings:e,previewNormals:a,engine:u.engine??`native`,mesh:{positions:u.positions,indices:u.indices,normals:u.normals,coarse:u.coarse,stats:u.stats}}:{type:n,positions:d,settings:e,point:r,field:i,previewNormals:a};f.retainedBytes=xn(J)+(Vv?.positions.byteLength??0)+(F0?.bytes.byteLength??0);let p=a1??new Worker(new URL(new URL(`geometry.worker-z-vIMmrN.js`,import.meta.url).href,``+import.meta.url),{type:`module`});a1=p;let m=Tu(u?`geometry worker: pass the native mesh through`:`geometry worker: ${n}`);try{return await d0(p,f,{transfer:u?[u.positions.buffer,u.indices.buffer,...u.normals?[u.normals.buffer]:[],...u.coarse?[u.coarse.buffer]:[]]:[],retain:!0,onProgress:t,read(e){if(e.type===`error`)throw Error(e.message);return e}})}catch(e){throw a1===p&&p0(),e}finally{m()}}async function E0(){return!Yu()&&await g0&&h0}async function D0(e,t,n,r=null){let i=fn(e,t,r),a=Yu();if(!a&&!(await g0&&h0))throw Error(`The print checks need the Rust engine, which did not load.`);let o=a?fd(i,n):Bd(i);Y_=o;try{return hn(await o.promise)}finally{Y_===o&&(Y_=null)}}function O0({header:e,mesh:t,arrays:n},r){let i=null,a=!1;return{promise:(async()=>{let o=Yu();if(!o&&!(await g0&&h0))throw Error(`The analysis needs the Rust engine, which did not load.`);if(a)throw new DOMException(`Operation cancelled.`,`AbortError`);let s=fn(e,t,null,n);return i=o?fd(s,r):Bd(s),hn(await i.promise)})(),cancel(){a=!0,i?.cancel()}}}async function k0(e,t,{tolerance:n,includeLocations:r}){let{report:i}=await D0({check:`deviation`,componentTolerance:n,includeLocations:r},e,R0,t);return pn(i)}async function A0(e,t,n,r,{transfer:i=!1,...a}={}){if(await E0())return Vd(e,t,n,r,{...a,transfer:i}).promise;let{file:o}=await d0(new Worker(new URL(new URL(`mesh-file.worker-BJI0yhWg.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),{format:e,positions:t,indices:n,offset:r,...a},{transfer:i?[t.buffer,n.buffer]:[],read(e){if(e.type===`error`)throw Error(e.message);return e}});return o}function j0(){G(`thickness-slice`).hidden=!0,G(`slice-result`).textContent=``}function M0(e,t){let n=t.map((t,n)=>{let{min:r,max:i}=J_.bounds,a=document.createElement(`li`),o=t.center.map((e,t)=>e+(r[t]+i[t])/2);if(a.textContent=`${Q(t.volume)} mm³ · Ø ${Q(t.diameter)} mm fit · (${o.map((e,t)=>Q(e+Q_[t])).join(`, `)}) mm`,t.accessDiameter!==void 0&&(a.textContent+=` · Ø `+Q(t.accessDiameter)+` mm access`),K){let t=document.createElement(`button`);t.type=`button`,t.className=`quiet`,t.textContent=`Section at pocket`,t.setAttribute(`aria-label`,`Section at ${e===`restricted-pocket`?`narrow-access`:`enclosed`} pocket ${n+1}`),t.addEventListener(`click`,()=>{Pv(o)}),a.append(` `,t)}return a});G(e+`-list`).replaceChildren(...n),G(e+`-details`).hidden=!n.length}function N0(){D1.invalidate(),G(`stochastic-overview`).textContent=`Generate to see the solid mesh.`,G(`widest-connected-pore`).textContent=`—`,G(`inspect-widest-pore`).hidden=!0,G(`self-intersections`).textContent=`—`,G(`check-self-intersections`).hidden=!0,G(`local-density-results`).replaceChildren(),G(`local-density`).hidden=!0,G(`mesh-tolerance-report`).hidden=!0,i1=void 0,G(`sweep-results`).replaceChildren(),G(`sweep-status`).textContent=``,K?.setDeviationSegments(),M0(`void-pocket`,[]),M0(`restricted-pocket`,[]),j0(),G(`probe-result`).textContent=``,Yv(),J=null,$_=null,X_=!1,x1(),K?.clearLattice(),G(`result-badge`).textContent=`READY TO BUILD`,G(`result-badge`).classList.remove(`stale`),G(`density`).innerHTML=`—<small>%</small>`,G(`density-bar`).style.width=`0`;for(let e of[`triangles`,`spacing`,`build-time`,`export-size`,`topology`,`surface-components`,`lattice-density`,`mesh-density`,`enclosed-voids`,`restricted-voids`,`widest-void-access`])G(e).textContent=`—`;for(let e of[`stat-pattern`,`stat-cell`,`stat-thickness`,`stat-shell`])G(e).textContent=`—`}async function P0(e,t,n,r=!1,i=1,a,o=S1.snapshot(),s=[],c,l=[],u){let d=++X;$(!0,`Checking source geometry`),v1();try{let f=e!==Z.raw&&e!==Vv?.positions,p=f?[e instanceof ArrayBuffer?e:e.buffer]:[],{raw:m,centered:h,origin:g,report:_,hash:v,display:y}=await f0({type:`prepare-part`,input:e,scale:i,display:!!K,returnRaw:f},void 0,p);if(d!==X)return;if(_.triangles>1e6&&_1(`The source has more than one million triangles. Importing and building may use substantial memory.`),p0(),clearTimeout(nv),tv++,cv.reset(),Z=un({raw:m??e,name:t,kind:n,scale:i,hash:v,faces:s,selectedFace:c,chosen:l}),q=h,Q_=g,J_=_,U1(),G(`pick-cad-face`).hidden=!K||!Z.faces.length,G(`face-set`).hidden=!K||!Z.faces.length,Ov(),G(`units`).value=String(i),N0(),K?.setSource(q,J_.bounds,void 0,y),m1.partChanged(),h1.partChanged(),g1.partChanged(),t1?.partChanged?.(),m1.restoreLoadCase(u),fv(),Cv(),S1.restore(o),a){let e=G(`settings-view`).value;Sv(a);let t=Z_&&[...G(`settings-view`).options].find(t=>t.value===e);t&&!t.disabled&&e!==G(`settings-view`).value&&(G(`settings-view`).value=e,G(`settings-view`).dispatchEvent(new Event(`change`)),G(`settings-view`).dispatchEvent(new Event(`settings-view-sync`)))}else for(let e of[...G(`regions`).children])e.mask&&e.remove();s0(),W1.reset(A1()),G(`model-name`).textContent=G(`project-name`).textContent=t,G(`model-dimensions`).textContent=J_.bounds.max.map((e,t)=>Q(e-J_.bounds.min[t])).join(` × `)+` mm`,G(`units-field`).hidden=n!==`stl`,G(`step-accuracy-field`).hidden=n===`stl`;let b=t0();return G(`source-health`).textContent=b?`Closed mesh · ${J_.triangles.toLocaleString()} triangles`:`${J_.openEdges} open edges · ${J_.nonManifoldEdges} non-manifold edges · ${J_.degenerate} degenerate faces`,G(`source-health`).classList.toggle(`warning`,!b),G(`repair-panel`).hidden=b,Lv||(G(`repair-status`).textContent=``),Hv||(G(`body-status`).textContent=``),b||d1(`This mesh needs repair before filling. Use Repair mesh, or export a watertight solid from CAD and import it again.`,!0),G(`view-title`).textContent=`Source geometry`,$(!1),c0(),r||e0(),r&&b&&await z0(),!0}catch(e){if(d!==X)return;G(`units`).value=String(Z.scale),$(!1),c0(),d1(e.message,!0)}}var F0=null;function I0(e){let t=Number(G(`step-accuracy`).value);return d0(new Worker(`./step.worker.js`),{buffer:e,linearDeflection:t},{transfer:[e],read(e){if(e.error)throw Error(e.error);return e}})}async function L0(e){if(Iu(`opening a file`),!e||Y)return;if(!/\.(stl|step|stp|simplicit|json)$/i.test(e.name))return d1(`Choose an STL, STEP, project, or build settings file.`,!0);e.size>52428800&&_1(`This file is over 50 MiB. Importing it may take longer and use substantial memory.`);let t=++X;$(!0,`Opening file`),v1();try{let n=await e.arrayBuffer();if(t!==X)return;if(/\.json$/i.test(e.name)){Sv(zl(new TextDecoder().decode(n),Z.name,q?Q_:null,Z.hash)),$(!1),K1(),o0(),d1(`Build settings loaded. Generate a lattice to apply them.`);return}if(/\.simplicit$/i.test(e.name)){let e=Ne(_1,()=>Wl(n)),{name:t,kind:r,scale:i}=e.source;await P0(e.positions,t,r,!1,i,e.settings,e.source.printCheck??null,e.source.faces,e.source.selectedFace,e.source.chosenFaces,e.source.loadCase)&&(g1.restore(e.source.latticeChecks),Wv(null),t1.loadProject(e.script,A1()));return}let r,i,a=null,o=/\.stl$/i.test(e.name)?`stl`:`step`;if(o===`stl`)r=n;else{let t=n.slice(0);({positions:r,faces:i}=await I0(n)),a={name:e.name,bytes:t}}if(t!==X)return;await P0(r,e.name,o,!1,1,void 0,S1.snapshot(),i)&&Wv(a)}catch(e){t===X&&($(!1),c0(),d1(e.message,!0))}}function R0({fraction:e,stage:t}){G(`busy-stage`).textContent=t,G(`progress`).value=e,G(`busy-percent`).textContent=Math.round(e*100)+`%`}async function z0(){Iu(`pressing Generate`),V0.running&&!Y?($(!0,`Finishing the live preview`),await X0(),$(!1)):await X0();let e=performance.now();Du();let t=Tu(`Generate, pressed to drawn`);if(Y||!t0()||!G(`settings-form`).reportValidity())return;let n=A1();if(Wt(n.pattern))return ty(`generate`);try{Jt(J_.bounds,n)}catch(e){d1(e.message,!0);return}let r=X;$(!0,`Preparing lattice`),v1();try{let i=await T0(n,R0,`generate`,void 0,void 0,{previewNormals:!!K});if(r!==X)return;B0(i,n),t(),Lu(`Generate finished in ${((performance.now()-e)/1e3).toFixed(2)} s: ${i.stats.engine===`native`?`native`:i.stats.engine===`wasm`?`WebAssembly`:`browser`} engine, ${i.stats.triangles?.toLocaleString(`en-US`)} triangles`+(i.stats.preview?` (preview ${i.stats.preview.triangles.toLocaleString(`en-US`)})`:``)),$(!1),c0()}catch(e){r===X&&($(!1),c0(),d1(e.message,!0))}}function B0({normals:t,coarseIndices:n,...r},i,{live:a=!1}={}){O1(r,i),globalThis.simplicitDiagnostics.buildsShown=(globalThis.simplicitDiagnostics.buildsShown??0)+1;let o=Tu(`draw: hand the mesh to the 3D view`);K?.setLattice(J.positions,J.indices,t,n),o(),G(`view-title`).textContent=`${G_(i)} / ${e(i)||Ut(i.pattern)?`strut`:i.tpmsForm===`network`?`network`:`sheet`} lattice`,G(`result-badge`).textContent=u0(i),G(`result-badge`).classList.remove(`stale`);let s=J.stats.meshTolerance;G(`mesh-tolerance-report`).hidden=!s,s?.implicit?G(`mesh-tolerance-report`).textContent=`Implicit surface check passed · target ${s.target} mm · grid ${s.step.toPrecision(3)} mm`+(s.implicit.clip===`source mesh`?` · Clipped to imported mesh`:``)+(s.implicit.thinFeatures?` · ${s.implicit.thinFeatures.excused} features thinner than ${s.implicit.thinFeatures.minFeature} mm not checked`:``):s&&(G(`mesh-tolerance-report`).textContent=`Estimated deviation ${s.estimatedDeviation.toPrecision(3)} mm · target ${s.target} mm · reference grid ${s.referenceStep.toPrecision(3)} mm`+(s.references.at(-1).topologyChange?` · Topology changed during reference refinement`:``)+(s.implicitSelectedCheck?` · Direct implicit check ${s.implicitSelectedCheck}`:``)),G(`density`).innerHTML=`${(J.stats.relativeDensity*100).toFixed(1)}<small>%</small>`,G(`density-bar`).style.width=Math.min(100,J.stats.relativeDensity*100)+`%`,G(`lattice-density`).textContent=J.stats.latticeRegionDensity===null?`No sampled region`:`${(J.stats.latticeRegionDensity*100).toFixed(1)}%`,G(`local-density-results`).replaceChildren(...J.stats.localLatticeDensity.map(({axis:e,bands:t})=>{let n=document.createElement(`li`),r=t.map(({density:e})=>e===null?`—`:`${(100*e).toFixed(1)}%`);return n.textContent=`${e.toUpperCase()} · ${r.join(` / `)}`,n})),G(`local-density`).hidden=J.stats.latticeRegionDensity===null,G(`stat-pattern`).textContent=G_(i),G(`stat-cell`).textContent=Ut(i.pattern)?`From source mesh`:i.cellDimensions?`${i.cellDimensions.map(Q).join(` × `)} mm`:i.gradient===`none`?`${Q(i.cell)} mm`:`${Q(i.cell)} → ${Q(i.cellEnd)} mm`;let c=i.thicknessFields&&re(i.thicknessFields,i.thickness),l=i.thicknessFields?.layers.length;G(`stat-thickness`).title=c?`Set by ${l} thickness field${l>1?`s`:``}`:``,G(`stat-thickness`).textContent=i.pattern===`custom-solid`?`From STL`:c?`${Q(c.min)}–${Q(c.max)} mm`:i.radialThickness&&!i.radialThickness.target?`${Q(i.thickness)} → ${Q(i.radialThickness.outer)} mm (${i.radialThickness.surface?`surface`:i.radialThickness.faces?`from selected faces`:i.radialThickness.smooth?`smooth curve`:i.radialThickness.path?`polyline`:i.radialThickness.end?`segment`:`point`})`:i.gradient===`none`?`${Q(i.thickness)} mm`:`${Q(i.thickness)} → ${Q(i.thicknessEnd)} mm`,G(`stat-shell`).textContent=i.shellCoverage===`separate`?`${Q(i.shell)} mm exterior / ${Q(i.cavityShell)} mm cavity`:i.shell?`${Q(i.shell)} mm${i.shellCoverage===`faces`?` under ${i.shellFaces.length} chosen face${i.shellFaces.length===1?``:`s`}`:``}`:`None`,G(`triangles`).textContent=J.stats.triangles.toLocaleString();let u=J.stats.meshRelativeDensity;G(`mesh-density`).textContent=u===null?`Unavailable`:`${(u*100).toFixed(1)}% · ${((u-J.stats.relativeDensity)*100).toFixed(1)} pp difference`;let d=J.stats.enclosedVoids;if(G(`enclosed-voids`).textContent=d.pockets?`${d.pockets.toLocaleString()} · ${Q(d.volume)} mm³`:`None sampled`,M0(`void-pocket`,J.stats.largestVoidPockets),M0(`restricted-pocket`,J.stats.largestRestrictedPockets),G(`restricted-voids`).textContent=J.stats.restrictedVoidVolume>0?`${Q(J.stats.restrictedVoidVolume)} mm³`:`None sampled`,G(`restricted-voids`).textContent+=` · Ø ${Q(J.stats.probeDiameter)} mm probe`,G(`widest-void-access`).textContent=J.stats.widestVoidAccess===null?`No connected void sampled`:`Ø ${Q(J.stats.widestVoidAccess)} mm estimated`,G(`widest-connected-pore`).textContent=J.stats.widestConnectedPore===null?`No connected void sampled`:`Ø ${Q(J.stats.widestConnectedPore)} mm estimated`,J.stats.widestConnectedPoreCenter){let e=J.stats.widestConnectedPoreCenter.map((e,t)=>Q(e+Q_[t]));G(`widest-connected-pore`).textContent+=` · Source XYZ (${e.join(`, `)}) mm`}G(`inspect-widest-pore`).hidden=!K||!J.stats.widestConnectedPoreCenter,G(`surface-components`).textContent=J.stats.topology.surfaceComponents.toLocaleString(),G(`topology`).textContent=gn(J.stats.topology)||`Closed edges, consistent winding`,G(`self-intersections`).textContent=`Not checked`,G(`check-self-intersections`).hidden=a;let f=J.stats.preview,p=J.stats.reused===`result`?` · Earlier result reused`:``,m=` · Native engine`+(J.stats.gpu?` · GPU distances (${J.stats.gpu.card.name})`:``)+p,h=f?`${m} · Simplified preview, ${f.triangles.toLocaleString()} of ${f.fullTriangles.toLocaleString()} triangles`:J.stats.engine===`native`?m:J.stats.engine===`wasm`?` · Rust engine (WebAssembly, ${J.stats.wasmThreads===1?`one thread`:`${J.stats.wasmThreads} threads`})${p}`:` · Browser engine`+(J.stats.surfaceExtractor===`webgpu`?` · WebGPU mesh`:J.stats.surfaceExtractor===`manifold-dual-contouring-webgpu`?` · Dual contouring (GPU)`:J.stats.surfaceExtractor===`manifold-dual-contouring-cpu`?` · Dual contouring (CPU)`:J.stats.distanceSampler===`webgpu`?` · WebGPU sampling`:``);if(G(`spacing`).textContent=`${Q(J.stats.step)} mm${h}`,G(`build-time`).textContent=`${J.stats.seconds.toFixed(1)} s`,G(`export-size`).textContent=`${((84+J.stats.triangles*50)/1e6).toFixed(1)} MB`,J.stats.removedPieces>0){let e=` · sampled before ${J.stats.removedPieces.toLocaleString()} loose piece${J.stats.removedPieces===1?``:`s`} (${Q(J.stats.removedPieceVolume)} mm³) were removed`;for(let t of[`lattice-density`,`enclosed-voids`,`restricted-voids`,`widest-void-access`,`widest-connected-pore`])G(t).textContent+=e;G(`density`).title=`Sampled before loose pieces were removed.`}else G(`density`).title=``;J.stats.relativeDensity<.01&&d1(`Very little material was resolved. Check thickness, cell size, and mesh resolution.`),a&&(X_=!0,G(`result-badge`).textContent=`LIVE PREVIEW`,G(`result-badge`).classList.add(`stale`),G(`review-export`).disabled=G(`export`).disabled=!0,G(`save-settings`).disabled=!0)}var V0={running:null,wanted:!1,finalTimer:null,spacing:null,kind:null},H0=700,U0=2e6;function W0(){return b0(`generate`)&&G(`live-rebuild`).checked}function G0(e){let t=Ne(()=>{},()=>Jt(J_.bounds,e)).step,[n,r,i]=J_.bounds.max.map((e,t)=>e-J_.bounds.min[t]),a=Math.cbrt(n*r*i/U0),o=Math.min(e.thickness,e.thicknessEnd??e.thickness)/2;return Number(Math.max(t,Math.min(a,o)).toPrecision(2))}function K0(){if(Y||!t0()||!G(`settings-form`).checkValidity())return null;let e=A1();if(Wt(e.pattern)||!b0(`generate`))return null;try{Ne(()=>{},()=>Jt(J_.bounds,e))}catch{return null}return e}function q0(){W0()&&J&&X_&&(V0.wanted=!0,clearTimeout(V0.finalTimer),V0.finalTimer=setTimeout(()=>J0(`final`),H0),V0.kind===`final`&&Y_?.cancel(),J0(`rough`))}async function J0(e){if(V0.running){e===`final`&&(V0.wanted=`final`);return}if(e===`rough`&&!V0.wanted)return;let t=K0();if(V0.wanted=!1,!t||e===`final`&&!X_)return;e===`rough`&&(V0.spacing=Math.max(V0.spacing??0,G0(t)));let n=e===`rough`?{...t,sampleSpacing:V0.spacing}:t;if(e===`rough`&&Gl(n)===Gl($_))return;let r=X;V0.kind=e,V0.running=(async()=>{try{let t=await T0(n,null,`generate`,void 0,void 0,{previewNormals:!!K,live:!0});if(!t||r!==X||Y)return;B0(t,n,{live:e===`rough`}),e===`final`&&(V0.spacing=null,o0()),Lu(`Live ${e===`rough`?`rough`:`full`} build: ${t.stats.seconds.toFixed(2)} s, ${t.stats.triangles?.toLocaleString(`en-US`)} triangles`)}catch(e){e?.name!==`AbortError`&&console.warn(`Live rebuild failed:`,e)}})();try{await V0.running}finally{V0.running=null,V0.kind=null}V0.wanted===`final`?J0(`final`):V0.wanted&&J0(`rough`)}function Y0(){return V0.running}async function X0(){clearTimeout(V0.finalTimer),V0.wanted=!1,V0.spacing=null,await V0.running}function Z0(){w1.cancel(),T1.cancel(),E1.cancel(),D1.cancel(),X++,Y_?.cancel(),Y_=null,p0(),G(`sweep-status`).textContent===`Building variants…`&&(G(`sweep-status`).textContent=`Sweep cancelled.`),G(`sweep-status`).textContent===`Exporting variants…`&&(G(`sweep-status`).textContent=`Sweep export cancelled.`),G(`units`).value=String(Z.scale),$(!1),c0(),d1(`Operation cancelled. The last completed model is still available.`),G(`file-input`).value=``}async function Q0(e=!1){let t=new xt(30,30,30).toNonIndexed(),n=t.attributes.position.array;t.dispose();let r=await P0(n,`Sample block`,`sample`,e);return r&&Wv(null),r}function $0(e,t,n){let r=URL.createObjectURL(new Blob([e],{type:n})),i=document.createElement(`a`);i.href=r,i.download=t,i.click(),setTimeout(()=>URL.revokeObjectURL(r),1e4)}function ev(){return`${Z.name.replace(/\.[^.]+$/,``).replace(/[^a-z\d_-]+/gi,`-`)}-${$_.pattern}`}G(`ramp-editor`).addEventListener(`input`,e=>e.stopPropagation()),G(`ramp-editor`).addEventListener(`change`,e=>{if(e.stopPropagation(),e.target.id===`ramp-point`){n0=Number(e.target.value),a0();return}let t=i0(),n=t[n0];e.target.id===`ramp-distance`&&(n[0]=e.target.valueAsNumber),e.target.id===`ramp-weight`&&(n[1]=e.target.valueAsNumber),r0(t)}),G(`ramp-add`).addEventListener(`click`,()=>{let e=i0(),t=Math.min(n0,e.length-2),n=e[t].map((n,r)=>(n+e[t+1][r])/2);n[0]<=e[t][0]||n[0]>=e[t+1][0]||(n0=t+1,e.splice(n0,0,n),r0(e))}),G(`ramp-remove`).addEventListener(`click`,()=>{let e=i0();e.splice(n0,1),n0--,r0(e)}),G(`settings-form`).addEventListener(`submit`,e=>{e.preventDefault(),z0()}),G(`settings-form`).addEventListener(`input`,()=>{L1(),o0(),q0(),fv()}),G(`settings-form`).addEventListener(`change`,()=>{k1(),K1(),o0(),q0(),fv()});var tv=0,nv;function rv(e,t,n){let r=ov(e,t,{fieldPlan:n});return globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.rustFieldRequests=(globalThis.simplicitDiagnostics.rustFieldRequests??0)+1),r}function iv(e,t,n){return globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.rustGraphRequests=(globalThis.simplicitDiagnostics.rustGraphRequests??0)+1),ov({...e,lattice:`stochastic`},t,{graphOnly:!0},n)}async function av(e,t){await x0();let n=ov(e,q,{probe:t});Y_=n;let r;try{r=await n.promise}finally{Y_===n&&(Y_=null)}if(r.status!==`built`)throw Error(r.message.replace(/^The native engine/,`The Rust engine`));return t.point?r.stats:{...r.stats,values:r.positions}}function ov(e,t,n,r){let i=()=>Yu()?id(e,t,n,r):jd(e,t,n),a;if(Yu()||h0)a=i();else{let e,t=!1;a={promise:x0().then(()=>{if(t)throw new DOMException(`Operation cancelled.`,`AbortError`);return e=i(),e.promise}),cancel(){t=!0,e?.cancel()}}}return a}function sv(e,t,n){return globalThis.simplicitDiagnostics&&(globalThis.simplicitDiagnostics.rustGrids??=[]).push(n.kind),ov(e,t,{formulaGrid:n})}var cv=Ma(e=>lv(`Formula view: ${e.message}`),sv,rv,(e,t)=>iv(e,t));function lv(e){e?d1(e):G(`notice`).textContent.startsWith(`Formula view`)&&(G(`notice`).hidden=!0)}var uv=null;globalThis.simplicitDiagnostics.checkFormulaView=e=>{uv=e,fv()};function dv(){clearTimeout(nv),tv++,cv.cancelGraph()}function fv(){if(!K||G(`formula-view`).getAttribute(`aria-pressed`)!==`true`||!q||!J_){dv();return}let e=++tv;clearTimeout(nv);let t;try{t={...A1(),...uv?.settings}}catch(e){cv.cancelGraph(),lv(`Formula view: ${e.message}`);return}let n=q,r=J_.bounds,i=uv?.sampled?{mode:`sampled`,reason:`it is being checked against the build field`}:_s(t);if(i.graph||cv.cancelGraph(),i.mode===`formula`){if(ms(n,r)){K.showFormula(t,{box:!0}),lv();return}let i=gs(t),a=cv.gridFor(n,i);if(a){K.showFormula(t,{grid:a}),lv();return}K.hideFormula(),lv(`Formula view: turning the part into an implicit shape…`),cv.queue({type:`preview-part-distance`,part:n,reach:i},()=>{e===tv&&fv()});return}let a;try{a=i.graph?Zt(t):t}catch(e){cv.cancelGraph(),lv(`Formula view: ${e.message}`);return}if(i.graph&&!uv?.sampled){let t=Aa(a);cv.cancelGraph({geometry:t});let i=ms(n,r)?null:cv.gridFor(n,0),o=i?{grid:i}:ms(n,r)?{box:!0}:null,s=cv.geometryFor(n,t),c=()=>{e===tv&&fv()};if(s&&o&&K.showGraph(a,o,s)){lv();return}if(!s||!o){lv(`Formula view: finding the beams…`),o||cv.queue({type:`preview-part-distance`,part:n,reach:0},c),s||(nv=setTimeout(()=>cv.queue({type:`preview-graph`,part:n,settings:a,key:t},c),250));return}}let o=uv?.sampled?void 0:ja(a,i.graph);i.graph&&cv.cancelGraph(o);let s=t=>{e===tv&&q===n&&(K.showSampledField(t,o?.radius,i.graph),i.graph?lv(`Formula view: sampled beam distances. ${o?`Uniform diameter updates use the cached grid.`:`Changes resample the field.`} Drawn at 0.6 MP while the view moves.`):o&&lv(`Formula view: sampled beam distances. Uniform diameter updates use the cached grid.`))},c=cv.graphFor(n,o);if(c)return s(c);lv(`Formula view: sampled, because ${i.reason}, so it follows a moment after a change.`),nv=setTimeout(()=>{cv.queue({type:`preview-field`,part:n,settings:a,graph:i.graph,distances:o},s)},250)}G(`mesher`).addEventListener(`change`,B1);var pv=G(`quality`).value===`custom`?`balanced`:G(`quality`).value;G(`quality`).addEventListener(`change`,()=>{let e=G(`quality`).value;if(e!==`custom`)pv=e;else if(J_)try{let{sampleSpacing:e,...t}=A1(),{step:n}=t.stochastic?{step:en(ye(t.stochastic),{quality:pv})}:Ne(()=>{},()=>Jt(J_.bounds,{...t,quality:pv}));G(`sample-spacing`).value=Number(n.toPrecision(3))}catch{}B1(),c0()}),G(`fields-enabled`).addEventListener(`change`,()=>{G(`fields-enabled`).checked&&(G(`grading`).checked=!1,G(`radial-enabled`).checked&&G(`radial-target`).value===`lattice`&&(G(`radial-enabled`).checked=!1),f1.ensureLayer()),B1()}),G(`grading`).addEventListener(`change`,()=>{G(`gradient-controls`).hidden=!G(`grading`).checked,B1()}),G(`shell-enabled`).addEventListener(`change`,()=>{G(`shell-field`).hidden=!G(`shell-enabled`).checked,B1()}),G(`shell-coverage`).addEventListener(`change`,B1);function mv(){G(`csv-thickness-clear`).hidden=!s1,G(`csv-thickness-status`).textContent=s1?s1.values.length+` thickness samples loaded`+(s1.outside===`blend`?` · ${Q(s1.blendWidth)} mm blend`:``):``}G(`csv-thickness-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(!t||Y)return;let n=G(`csv-thickness-units`).value,r=G(`csv-thickness-frame`).value,i=G(`csv-thickness-outside`).value,a=G(`csv-blend-width`).valueAsNumber;$(!0,`Reading thickness CSV`);try{if(t.size>1e6&&_1(`This CSV is over 1 MB. Importing it may take longer.`),r===`source`&&!q)throw Error(`Load the source part before importing source-coordinate data.`);let e=await t.text();s1=Ne(_1,()=>g(e,n,r,i,Q_,a)),K1(),o0(),mv()}catch(e){G(`csv-thickness-status`).textContent=e.message}finally{e.target.value=``,$(!1),c0()}}),G(`csv-thickness-outside`).addEventListener(`change`,B1),G(`transition-axis`).addEventListener(`change`,B1),G(`csv-thickness-clear`).addEventListener(`click`,()=>{s1=void 0,mv(),K1(),o0()});function hv(e){c1=e,G(`pattern`).value=`custom`,G(`pattern`).dispatchEvent(new Event(`change`,{bubbles:!0})),G(`custom-cell-status`).textContent=e.nodes.length+` nodes · `+e.beams.length+` beams`,B1()}var gv,_v;function vv(){let e=G(`custom-cell-drawing`),t=e.getContext(`2d`),n=G(`custom-cell-editor-status`),r=gv?.draft,i=!1;try{let e=G(`custom-cell-data`).value;e.length>64e3&&_1(`These cell definitions are over 64 kB. Large cells may take longer to build.`),r=Ne(_1,()=>Ve(e)),i=!0}catch(e){n.textContent=e.message}if(gv&&(gv.valid=i),G(`custom-cell-apply`).disabled=!i||!!gv,_v=void 0,e.hidden=!r,!r||(i&&(n.textContent=r.nodes.length+` nodes · `+r.beams.length+` beams`),!t))return;let[a,o]=[...G(`custom-cell-plane`).value].map(e=>`XYZ`.indexOf(e)),s=G(`custom-cell-tiled`).checked,c=s?3:1,l=[0,1,2].map(e=>e===a||e===o?c:1),u=s?Dt(r,l,[1,1,1]):r,d=e.height-48,f=d/c,p=(e.width-d)/2,m=e.height-24,h=u.nodes.map(e=>[p+e[a]*f,m-e[o]*f]);s||(_v={cell:r,points:h,axes:[a,o],left:p,bottom:m,side:f}),t.clearRect(0,0,e.width,e.height),t.strokeStyle=`#617e4e`,t.lineWidth=1;for(let e=0;e<c;e++)for(let n=0;n<c;n++)t.strokeRect(p+n*f,24+e*f,f,f);t.strokeStyle=`#c4ef92`,t.lineWidth=2,t.beginPath();for(let[e,n]of u.beams)t.moveTo(...h[e]),t.lineTo(...h[n]);if(t.stroke(),s)return;t.fillStyle=`#eef5e6`,t.font=`11px sans-serif`;let g=new Map;h.forEach(([e,t],n)=>{let r=e+`,`+t;g.has(r)||g.set(r,{x:e,y:t,labels:[]}),g.get(r).labels.push(n)});for(let{x:e,y:n,labels:r}of g.values())t.beginPath(),t.arc(e,n,3,0,2*Math.PI),t.fill(),t.fillText(r.join(`,`),e+5,n-5)}G(`custom-cell-edit`).addEventListener(`click`,()=>{let t=c1??e(A1())??Ze.cubic;G(`custom-cell-data`).value=Ke(t),vv(),G(`custom-cell-dialog`).showModal()});var yv=G(`custom-cell-drawing`);function bv(e){let t=yv.getBoundingClientRect();return[(e.clientX-t.left)*yv.width/t.width,(e.clientY-t.top)*yv.height/t.height]}yv.addEventListener(`pointerdown`,e=>{if(gv||!_v||e.button!==0)return;let[t,n]=bv(e),r=_v.points.findIndex(([e,r],i)=>Math.hypot(e-t,r-n)<=9&&_v.axes.some(e=>{let t=_v.cell.nodes[i][e];return t>0&&t<1}));r<0||(gv={..._v,index:r,pointer:e.pointerId,original:G(`custom-cell-data`).value},yv.setPointerCapture(e.pointerId))}),yv.addEventListener(`pointermove`,e=>{if(gv?.pointer!==e.pointerId)return;let{cell:t,index:n,axes:r,left:i,bottom:a,side:o}=gv,[s,c]=bv(e);gv.draft=ut(t,n,r,[(s-i)/o,(a-c)/o]),G(`custom-cell-data`).value=Ke(gv.draft),vv()});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])yv.addEventListener(e,t=>{gv?.pointer===t.pointerId&&(e===`pointerup`&&gv.valid||(G(`custom-cell-data`).value=gv.original),gv=void 0,vv())});G(`custom-cell-data`).addEventListener(`input`,vv),G(`custom-cell-plane`).addEventListener(`change`,vv),G(`custom-cell-tiled`).addEventListener(`change`,()=>{yv.classList.toggle(`tiled`,G(`custom-cell-tiled`).checked),vv()}),G(`custom-cell-apply`).addEventListener(`click`,()=>{hv(Ve(G(`custom-cell-data`).value)),G(`custom-cell-dialog`).close()}),G(`custom-cell-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(t&&!Y){$(!0,`Reading custom cell`);try{t.size>64e3&&_1(`This custom cell file is over 64 kB. Large cells may take longer to build.`);let e=await t.text(),{nodes:n,beams:r}=/\.csv$/i.test(t.name)?Ne(_1,()=>Ve(e)):JSON.parse(e),i={nodes:n,beams:r};Ne(_1,()=>Rt(i)),hv(i)}catch(e){G(`custom-cell-status`).textContent=e.message}finally{e.target.value=``,$(!1),c0()}}}),G(`custom-cell-export`).addEventListener(`click`,()=>{c1&&$0(JSON.stringify(c1,null,2),`strut-cell.json`,`application/json`)}),G(`custom-cell-export-csv`).addEventListener(`click`,()=>{c1&&$0(Ke(c1),`strut-cell.csv`,`text/csv`)});function xv(){let e=G(`face-cell-status`);if(e.textContent=``,e.classList.remove(`warning`),!l1)return;let t=Me(l1);e.textContent=l1.faces.length+` triangular faces loaded`,t.length&&(e.textContent+=` · Unmatched seam edges (min / max) · `+t.map(({axis:e,minimum:t,maximum:n})=>e+` `+t+` / `+n).join(`, `),e.classList.add(`warning`))}G(`face-cell-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(t&&!Y){$(!0,`Reading custom face cell`);try{t.size>64e3&&_1(`This face cell file is over 64 kB. Large cells may take longer to build.`);let{nodes:e,faces:n}=JSON.parse(await t.text()),r={nodes:e,faces:n};Ne(_1,()=>Ae(r)),l1=r,G(`pattern`).value=`custom-face`,G(`pattern`).dispatchEvent(new Event(`change`,{bubbles:!0})),xv()}catch(e){G(`face-cell-status`).textContent=e.message}finally{e.target.value=``,$(!1),c0()}}}),G(`solid-cell-file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(!t||Y)return;$(!0,`Reading custom solid cell`);let n=G(`solid-cell-status`);try{t.size>1e6&&_1(`This cell STL is over 1 MB. Large cells may take longer to build.`);let e=new bo().parse(await t.arrayBuffer()),r=e.attributes.position.array;if(e.dispose(),r.length>36e3&&_1(`This solid cell has more than 4,000 triangles and may take longer to evaluate.`),!r.every(e=>e>=0&&e<=1))throw Error(`Use triangles entirely within the 0–1 XYZ domain.`);let i=Qe(r);if(i.openEdges||i.nonManifoldEdges||i.degenerate)throw Error(`Use a closed STL cell.`);u1=Array.from(r),G(`grading`).checked=!1,G(`radial-enabled`).checked=!1,G(`pattern`).value=`custom-solid`,G(`pattern`).dispatchEvent(new Event(`change`,{bubbles:!0})),n.textContent=i.triangles+` triangles loaded`}catch(e){n.textContent=e.message}finally{e.target.value=``,$(!1),c0()}}),G(`offset-axis`).addEventListener(`change`,B1),G(`surface-omit-flat`).addEventListener(`change`,B1),G(`surface-collapse-length`).addEventListener(`input`,B1),G(`surface-refinement`).addEventListener(`change`,B1),G(`pattern`).addEventListener(`input`,e=>e.stopPropagation()),G(`pattern`).addEventListener(`change`,()=>{G(`settings-view`).value=`geometry`,B1()}),G(`settings-view`).addEventListener(`input`,e=>e.stopPropagation()),G(`settings-view`).addEventListener(`change`,e=>{e.stopPropagation(),B1(),c0()}),G(`voronoi-override-diameter`).addEventListener(`input`,B1);function Sv(e){if(K_.value=e.pattern,G(`settings-view`).value=`geometry`,Wt(e.pattern)){$v(e.stochastic),B1();return}G(`surface-collapse-length`).value=e.surfaceCollapseLength??``,G(`surface-collapse-crease`).value=e.surfaceCollapseCreaseAngle??45,G(`surface-improve-triangles`).checked=!!e.surfaceImproveTriangles,G(`surface-coarsen`).checked=!!e.surfaceCoarsen,G(`surface-merge-runs`).checked=!!e.surfaceMergeRuns,G(`surface-omit-flat`).checked=!!e.surfaceOmitFlat,G(`surface-seam-angle`).value=e.surfaceSeamAngle??0;let t=e.surfaceRefinement??0;G(`surface-refinement`).value=e.surfaceTargetEdge===void 0?e.surfaceMaxEdge===void 0?t>2?`passes`:String(t):`length`:`target`,G(`surface-split-count`).value=t>2?t:3,G(`surface-edge-length`).value=e.surfaceTargetEdge??e.surfaceMaxEdge??4,G(`spherical`).checked=!!e.spherical,G(`sphere-bands`).value=e.spherical?.bands??4,G(`sphere-cutoff`).value=e.spherical?.polarCutoff??35;let n=e.cylindrical??e.spherical;G(`cylindrical`).checked=!!e.cylindrical;for(let[e,t]of[`x`,`y`,`z`].entries())G(`cylinder-`+t).value=n?.center[e]??0;G(`cylinder-sectors`).value=n?.sectors??8,G(`cylinder-bore`).value=n?.bore??4,G(`cylinder-axial`).value=e.cylindrical?.axial??8,G(`cylinder-straight`).checked=!!e.cylindrical?.straight,c1=e.customCell,l1=e.faceCell,u1=e.solidCell,xv(),s1=e.csvThickness,mv(),f1.restore(e.thicknessFields),G(`radial-enabled`).checked=!!e.radialThickness,G(`radial-target`).value=e.radialThickness?.target??`lattice`,kv(e.radialThickness?.faces!==void 0||e.shellCoverage===`faces`&&e.shellFaces!==void 0?[...e.radialThickness?.faces??[],...e.shellCoverage===`faces`?e.shellFaces??[]:[]]:void 0),G(`radial-reference`).value=e.radialThickness?.surface?`surface`:e.radialThickness?.faces?`faces`:e.radialThickness?.smooth?`smooth`:e.radialThickness?.path?`path`:e.radialThickness?.end?`segment`:`point`,G(`radial-path`).value=(e.radialThickness?.path??[[0,0,0],[0,0,5],[5,0,5]]).map(e=>e.join(`, `)).join(`
`),[`x`,`y`,`z`].forEach((t,n)=>{G(`radial-end-${t}`).value=e.radialThickness?.end?.[n]??[0,0,10][n]}),[`x`,`y`,`z`].forEach((t,n)=>{G(`radial-${t}`).value=e.radialThickness?.center?.[n]??0}),G(`radial-radius`).value=e.radialThickness?.radius??10,G(`radial-outer`).value=e.radialThickness?.outer??1.8,G(`radial-minimum`).value=e.radialThickness?.minimum??``,G(`radial-maximum`).value=e.radialThickness?.maximum??``,G(`radial-ramp`).value=e.radialThickness?.ramp?.map(e=>e.join(`, `)).join(`
`)??``,G(`feature-edges-enabled`).checked=!!e.featureEdges,G(`feature-edge-angle`).value=e.featureEdges?.angle??30,G(`feature-edge-diameter`).value=e.featureEdges?.diameter??1.2,G(`joint-fillet`).value=e.strutJoints?.fillet??0,G(`beam-section`).value=e.beamSection?.shape??`round`,G(`beam-aspect`).value=e.beamSection?.aspect??1.5,G(`joint-scale`).value=e.strutJoints?.nodeScale??1,G(`shell-blend`).value=e.shellBlend??``,G(`attachment-enabled`).checked=!!e.attachment,G(`attachment-band`).value=e.attachment?.band??2,G(`attachment-extra`).value=e.attachment?.extraThickness??.6,G(`regions`).replaceChildren();for(let t of e.regions??[])V1(t);for(let[t,n]of Object.entries({pattern:e.pattern,cell:e.cell,thickness:e.thickness,"cell-end":e.cellEnd,"thickness-end":e.thicknessEnd,axis:e.gradient===`none`?`z`:e.gradient,shell:e.shell||1.2,"shell-coverage":e.shellCoverage??`all`,"cavity-shell":e.cavityShell??.8,quality:e.sampleSpacing===void 0?e.quality:`custom`,...e.sampleSpacing===void 0?{}:{"sample-spacing":e.sampleSpacing},mesher:_0.includes(e.mesher)&&!v0()?`standard`:e.mesher??`standard`,"mesh-tolerance":e.meshTolerance??.2,"mesh-min-feature":e.mesher===`webgpu-tolerance`?e.meshMinFeature??0:.1,"rotation-z":e.rotationZ??0,"cell-anchor":e.anchor??`min`,"cell-policy":e.cellPolicy??`clip`,"anchor-x":e.anchorPoint?.[0]??0,"anchor-y":e.anchorPoint?.[1]??0,"anchor-z":e.anchorPoint?.[2]??0,"cell-y":e.cellDimensions?.[1]??e.cell,"cell-z":e.cellDimensions?.[2]??e.cell,"phase-x":e.phase?.[0]??0,"phase-y":e.phase?.[1]??0,"phase-z":e.phase?.[2]??0}))G(t).value=n;G(`grading`).checked=e.gradient!==`none`,G(`independent-spacing`).checked=!!e.cellDimensions,G(`gradient-controls`).hidden=!G(`grading`).checked,G(`void-probe-diameter`).value=e.voidProbeDiameter??``,G(`beam-edits`).replaceChildren(...(e.beamEdits??[]).map(J1)),Y1(),G(`sharp-edges`).checked=e.sharpEdges!==!1,G(`surface-ties`).checked=!!e.surfaceTies,G(`remove-loose-pieces`).checked=!!e.removeLoosePieces,G(`shell-enabled`).checked=e.shell>0,G(`shell-field`).hidden=!G(`shell-enabled`).checked,G(`pattern-description`).textContent=U_[e.pattern],G(`tpms-form`).value=e.tpmsForm??`sheet`,G(`tpms-offset`).value=e.tpmsOffset??0,G(`transition-pattern`).value=e.patternTransition?.pattern??`none`;let r=e.patternTransition?.region;G(`transition-axis`).value=r?.shape??e.patternTransition?.axis??`z`;let i=r?.center??[0,0,0],a=r?r.shape===`box`?r.size:r.shape===`sphere`?[r.size[0],12,12]:[r.size[0],12,r.size[1]]:[12,12,12];[`transition-cx`,`transition-cy`,`transition-cz`].forEach((e,t)=>{G(e).value=i[t]}),[`transition-sx`,`transition-sy`,`transition-sz`].forEach((e,t)=>{G(e).value=a[t]}),G(`transition-band`).value=r?.band??4,G(`transition-from`).value=Math.round((e.patternTransition?.from??.4)*100),G(`transition-to`).value=Math.round((e.patternTransition?.to??.6)*100),G(`offset-axis`).value=e.tpmsOffsetGrade?.axis??`none`,G(`offset-end`).value=e.tpmsOffsetGrade?.end??0,B1()}for(let e of[`cylindrical`,`spherical`])G(e).addEventListener(`change`,()=>{G(e).checked&&(G(e===`spherical`?`cylindrical`:`spherical`).checked=!1),B1()});G(`independent-spacing`).addEventListener(`change`,B1),G(`regular-honeycomb`).addEventListener(`click`,()=>{let e=G(`cell`);e.reportValidity()&&(G(`cell-y`).value=e.valueAsNumber/Math.sqrt(3),G(`independent-spacing`).checked||(G(`cell-z`).value=e.value),G(`independent-spacing`).checked=!0,G(`independent-spacing`).dispatchEvent(new Event(`change`,{bubbles:!0})))}),G(`attachment-enabled`).addEventListener(`change`,B1),G(`feature-edges-enabled`).addEventListener(`change`,B1),G(`feature-edge-angle`).addEventListener(`input`,N1),G(`radial-enabled`).addEventListener(`change`,B1),G(`radial-reference`).addEventListener(`change`,B1),G(`cell-anchor`).addEventListener(`change`,B1),G(`pick-anchor`).addEventListener(`click`,()=>{let e=G(`pick-anchor`);e.getAttribute(`aria-pressed`)===`true`?(U1(),v1()):(U1(),e.setAttribute(`aria-pressed`,`true`),e.textContent=`Cancel anchor pick`,d1(`Click a point on the source surface to set the anchor.`),K.setAnchorPick(e=>{U1(),G(`cell-anchor`).value=`custom`,[`x`,`y`,`z`].forEach((t,n)=>{G(`anchor-${t}`).value=Number(e[n].toFixed(6))}),B1(),K1(),o0(),v1()}))});function Cv(){Nv.faceChanged(),w1.faceChanged(),r1&&Yv();let e=Z.faces[Z.selectedFace];G(`planar-face-layout`).hidden=!e,G(`face-grid-title`).textContent=e?.cad?`Analytic STEP face grid`:`Planar STEP face grid`,G(`face-grid-trim`).textContent=e?Tv(e):``,wv(),G(`face-grid-status`).textContent=``,Dv(),K&&e&&document.querySelector(`[data-view="source"]`).click(),G(`cad-face-status`).textContent=e?`Body ${e.body+1} · Face ${e.face+1} · ${(e.last-e.first+1).toLocaleString()} triangles`:``}function wv(){let e=Z.faces[Z.selectedFace]?.cad,t=Is(e?.surface,e?.min,e?.max),n=t===0;G(`face-grid-depth`).disabled=G(`face-grid-layers`).disabled=Y||n,G(`face-grid-depth-note`).textContent=n?`Surface grid only. The cone normal is undefined at the apex.`:`Inward layers require a closed solid. Centerlines are clipped to its exterior and cavities.`+(Number.isFinite(t)?` Use a depth below ${t.toPrecision(6)} mm to avoid reaching the axis.`:``)}function Tv(e){return e.cad?.trimCircles?`Trims at CAD circular arcs and straight edges.`:e.cad?.trimLines?`Trims at straight CAD edges.`:e.cad?`Trims at the triangulated UV boundary.`:`Uses the triangulated face to set grid axes and trim boundaries.`}async function Ev(e,t=!1){let n=Z.faces[Z.selectedFace];if(Y||!n||e&&!K)return;let r=[`face-grid-u`,`face-grid-v`].map(e=>G(e).valueAsNumber),i=G(`face-grid-depth`).disabled?{depth:0,layers:1}:{depth:G(`face-grid-depth`).valueAsNumber,layers:G(`face-grid-layers`).valueAsNumber},a=G(`face-grid-status`),o=Is(n.cad?.surface,n.cad?.min,n.cad?.max);if(i.depth>0&&i.depth>=o){a.textContent=`Use a depth below ${o.toPrecision(6)} mm to avoid reaching the axis.`;return}let s=t?G(`face-grid-diameter`).valueAsNumber:void 0;if(t&&!(Number.isFinite(s)&&s>0)){a.textContent=`Enter a positive beam diameter.`;return}if(i.depth>0&&!t0()){a.textContent=`Inward layers require a closed source solid.`;return}let c=++X;$(!0,`Building STEP face grid`);try{let o=q.slice(n.first*9,(n.last+1)*9),l=n.cad&&{...n.cad,surface:{...n.cad.surface,origin:n.cad.surface.origin.map((e,t)=>e-Q_[t])}},u=i.depth>0?q:void 0,d=await f0({type:`planar-face-grid`,positions:o,counts:r,layers:i,cad:l,source:u},R0,[o.buffer]);if(c!==X)return;let f=`${Z.name.replace(/\.[^.]+$/,``)}-body-${n.body+1}-face-${n.face+1}-grid`;if(t){if(!d.beams.length)throw Error(`No face grid beams were resolved.`);let e=await w0(`face-grid`,d,s,u,R0);if(c!==X)return;let t=e.center.map((e,t)=>e+Q_[t]),n=await A0(`stl`,e.positions,e.indices,t,{transfer:!0});if(c!==X)return;$0(n,`${f}.stl`,`model/stl`),a.textContent=`${(e.indices.length/3).toLocaleString()} face grid triangles exported`;return}let{nodes:p,beams:m}=d;if(!m.length)throw Error(`The grid did not resolve any beams on this face. Increase the division counts.`);let h=`${m.length.toLocaleString()} STEP face grid beams`;e?(Zv(p,m,h),r1=!0):Jv({version:1,units:`mm`,pattern:l?`analytic-step-face`:`planar-step-face`,trimMethod:l?.trimCircles?`cad-circular`:l?.trimLines?`cad-linear`:l?`uv-triangles`:`projected-triangles`,face:{body:n.body,face:n.face,first:n.first,last:n.last},counts:r,...i,source:Z.name,sourceHash:Z.hash,nodes:p.map(e=>e.map((e,t)=>e+Q_[t])),beams:m},f),a.textContent=`${h} ${e?`previewed`:`exported`}`}catch(e){c===X&&(a.textContent=e.message)}finally{c===X&&$(!1)}}G(`preview-face-grid`).addEventListener(`click`,()=>Ev(!0)),G(`export-face-grid`).addEventListener(`click`,()=>Ev(!1)),G(`export-face-grid-stl`).addEventListener(`click`,()=>Ev(!1,!0));for(let e of[`face-grid-u`,`face-grid-v`,`face-grid-depth`,`face-grid-layers`])G(e).addEventListener(`input`,()=>{r1&&Yv(),G(`face-grid-status`).textContent=``});G(`pick-cad-face`).addEventListener(`click`,()=>{if(Y||!K||!Z.faces.length)return;let e=G(`pick-cad-face`),t=e.getAttribute(`aria-pressed`)===`true`;U1(),v1(),t||(e.setAttribute(`aria-pressed`,`true`),e.textContent=`Cancel STEP face selection`,d1(`Click a face on the STEP model.`),K.setAnchorPick((e,t)=>{let n=Z.faces.findIndex(({first:e,last:n})=>t>=e&&t<=n);U1(),v1(),Z.selectedFace=n<0?void 0:n,Cv(),n<0&&(G(`cad-face-status`).textContent=`This triangle has no STEP face assignment.`),e0()}))});function Dv(){let e=new Set(Z.chosen);Z.faces[Z.selectedFace]&&e.add(Z.selectedFace);let t=[...e].map(e=>Z.faces[e]),n=t.reduce((e,{first:t,last:n})=>e+n-t+1,0);if(!n){K?.setSelectedFace(void 0);return}let r=new Float32Array(9*n),i=0;for(let{first:e,last:n}of t)r.set(q.subarray(9*e,9*(n+1)),i),i+=9*(n-e+1);K?.setSelectedFace(r)}function Ov(){let e=Z.chosen.size;G(`face-set-status`).textContent=e?`${e} face${e===1?``:`s`} chosen. Use them under Fields (distance reference) or Shell (coverage).`:`No faces selected. Selected faces can grade thickness by distance (Fields) or carry a solid skin (Shell).`,G(`clear-faces`).hidden=!e,Dv()}function kv(e){e&&(Z.chosen=new Set(e.map(([e,t])=>Z.faces.findIndex(n=>n.first===e&&n.last===t)).filter(e=>e>=0)),Ov())}function Av(){Ov(),B1(),K1(),e0(),o0(),fv()}G(`choose-faces`).addEventListener(`click`,()=>{if(Y||!K||!Z.faces.length)return;let e=G(`choose-faces`),t=e.getAttribute(`aria-pressed`)===`true`;U1(),v1(),t||(e.setAttribute(`aria-pressed`,`true`),e.textContent=`Done selecting faces`,document.querySelector(`[data-view="source"]`).click(),d1(`Click faces on the STEP model to add or remove them. Press Done or Escape to finish.`),K.setAnchorPick((e,t)=>{let n=Z.faces.findIndex(({first:e,last:n})=>t>=e&&t<=n);n<0||(Z.chosen.has(n)?Z.chosen.delete(n):Z.chosen.add(n),Av())}))}),G(`clear-faces`).addEventListener(`click`,()=>{Z.chosen=new Set,Av()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(m1.picking()||t1?.picking?.()||[`pick-anchor`,`pick-cad-face`,`choose-faces`].some(e=>G(e).getAttribute(`aria-pressed`)===`true`))&&(U1(),v1())});for(let e of[`undo`,`redo`])G(`${e}-settings`).addEventListener(`click`,()=>{if(Y)return;let t=W1[e]();t&&(Sv(t),B1(),G1(),o0(),e0(),t1?.panelsChanged())});document.querySelectorAll(`[data-view]`).forEach(e=>e.addEventListener(`click`,()=>{document.querySelectorAll(`[data-view]`).forEach(t=>{t.classList.toggle(`active`,t===e),t.setAttribute(`aria-pressed`,String(t===e))}),K?.setView(e.dataset.view),fv()})),G(`fit-view`).addEventListener(`click`,()=>K?.fit());function jv(e){G(`projection`).setAttribute(`aria-pressed`,String(e)),K?.setProjection(e);try{localStorage.setItem(`simplicit.projection`,e?`orthographic`:`perspective`)}catch{}}G(`projection`).addEventListener(`click`,()=>jv(G(`projection`).getAttribute(`aria-pressed`)!==`true`));try{localStorage.getItem(`simplicit.projection`)===`orthographic`&&jv(!0)}catch{}G(`wireframe`).addEventListener(`click`,()=>{let e=G(`wireframe`).classList.toggle(`active`);G(`wireframe`).setAttribute(`aria-pressed`,String(e)),K?.wireframe(e)});function Mv(){let e=Z.faces[Z.selectedFace];return e&&q.subarray(e.first*9,(e.last+1)*9)}var Nv=Mo(K,()=>Q_,Mv,d1);function Pv(e){K&&e&&!Y&&(G(`lattice-view`).click(),Nv.through(e))}async function Fv(){if(Y||!J)return;let e=J,t=X;Iu(`checking for self-intersections`),$(!0,`Checking for self-intersections`),v1();try{let n;if(e.stats.engine===`native`&&e.stats.nativeJob!==void 0){let{invoke:t}=await Ju(async()=>{let{invoke:e}=await import(`./core-CSf8FaVs.js`);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url);try{n=JSON.parse(await t(`check_self_intersections`,{id:e.stats.nativeJob}))}catch(t){if(e.stats.preview||!String(t).includes(`no longer available`))throw Error(String(t))}}if(!n&&await E0()){let t=Hd(e.positions,e.indices);Y_=t;try{n=await t.promise}finally{Y_===t&&(Y_=null)}}if(n??=await f0({type:`self-intersections`,positions:e.positions,indices:e.indices},R0),t!==X||e!==J)return;G(`self-intersections`).textContent=Iv(n),G(`check-self-intersections`).hidden=!0}catch(e){t===X&&d1(e.message,!0)}finally{t===X&&($(!1),c0())}}function Iv({pairs:e,triangles:t,examples:n}){if(!e)return`None found`;let r=n[0]&&n[0].pointMm.map((e,t)=>Q(e+Q_[t])).join(`, `);return`${e.toLocaleString()} touching or crossing triangle pairs (${t.toLocaleString()} triangles)`+(r?` · first near source XYZ (${r}) mm`:``)}G(`check-self-intersections`).addEventListener(`click`,Fv),G(`inspect-widest-pore`).addEventListener(`click`,()=>{Pv(J?.stats.widestConnectedPoreCenter)}),G(`file-input`).addEventListener(`change`,e=>{let t=e.target.files[0];e.target.value=``,L0(t)}),G(`dropzone`).addEventListener(`keydown`,e=>{[`Enter`,` `].includes(e.key)&&!Y&&(e.preventDefault(),G(`file-input`).click())});for(let e of[`dragenter`,`dragover`])G(`dropzone`).addEventListener(e,e=>{e.preventDefault(),Y||G(`dropzone`).classList.add(`dragover`)});for(let e of[`dragleave`,`drop`])G(`dropzone`).addEventListener(e,e=>{e.preventDefault(),G(`dropzone`).classList.remove(`dragover`)});G(`dropzone`).addEventListener(`drop`,e=>L0(e.dataTransfer.files[0])),window.addEventListener(`dragover`,e=>e.preventDefault()),window.addEventListener(`drop`,e=>e.preventDefault()),G(`sample-button`).addEventListener(`click`,()=>Q0());var Lv=!1;async function Rv(){if(Y||!q)return;Iu(`repairing the source mesh`);let e=X,t=Z.name.replace(/( \(repaired\))?$/,` (repaired)`);$(!0,`Repairing the mesh`),v1();try{let n=G(`repair-detail`).value,r=Yu()?`native`:m0&&globalThis.simplicitDiagnostics?.wasmEngine!==!1?`wasm`:`browser`,i=r===`native`?await zv(q,n):r===`wasm`?await Bv(q,n):null;i||=(r=`browser`,await f0({type:`repair-mesh`,positions:q,detail:n},R0));let{positions:a,report:o}=i;if(globalThis.simplicitDiagnostics.repairEngine=r,e!==X)return;for(let e=0;e<a.length;e++)a[e]+=Q_[e%3];if(Lv=!0,!await P0(a,t,Z.kind,!1,1))return;G(`repair-status`).textContent=`Repaired on a ${Q(o.step)} mm grid · ${o.triangles.toLocaleString()} triangles · vertices within ${o.largestVertexDistance.toPrecision(2)} mm of the original`+(o.keptAtOffset?` · ${o.keptAtOffset.toLocaleString()} kept ${Q(o.offset)} mm outside it`:``)+` · gaps under about `+Q(2*o.offset)+` mm and enclosed cavities are filled`,o.thinShell&&d1(`Most of the repaired surface could not settle onto the original, so the part probably has a hole too wide to seal and came back as a thin shell. Close that hole in CAD.`,!0)}catch(t){e===X&&($(!1),c0(),d1(t.message,!0))}finally{Lv=!1}}async function zv(e,t){let n=dd(e,t,R0);Y_=n;try{return await n.promise}finally{Y_===n&&(Y_=null)}}async function Bv(e,t){R0({fraction:0,stage:`Repairing with the Rust engine (WebAssembly)`});let n=Ld(e,t);Y_=n;try{return await n.promise}catch(e){if(!e.engineStart)throw e;return m0=!1,m1.engineChanged(),null}finally{Y_===n&&(Y_=null)}}G(`repair-mesh`).addEventListener(`click`,Rv);var Vv=null,Hv=!1;async function Uv(){if(Y||!q)return;let e=Object.fromEntries([[`offset`,`body-offset`],[`fillCorners`,`body-fill`],[`roundEdges`,`body-round`],[`hollow`,`body-hollow`]].map(([e,t])=>[e,G(t).valueAsNumber||0]).filter(([,e])=>e!==0));if(!Object.keys(e).length){G(`body-status`).textContent=`Set at least one size above.`;return}if(!t0()){G(`body-status`).textContent=`Shaping needs a closed part. Use Repair mesh first.`;return}Iu(`shaping the part as a body`);let t=X,n={positions:Z.raw,name:Z.name,kind:Z.kind,scale:Z.scale,faces:Z.faces,selectedFace:Z.selectedFace,chosen:[...Z.chosen],settings:A1()};$(!0,`Shaping the part`),v1();try{let{positions:r,report:i}=await f0({type:`shape-body`,positions:q,operations:e,detail:G(`body-detail`).value},R0);if(t!==X)return;for(let e=0;e<r.length;e++)r[e]+=Q_[e%3];if(Hv=!0,!await P0(r,n.name.replace(/( \(shaped\))?$/,` (shaped)`),n.kind,!1,1))return;Vv??=n,G(`unshape-body`).hidden=!1;let a=[e.offset>0?`grown ${Q(e.offset)} mm`:e.offset<0?`shrunk ${Q(-e.offset)} mm`:``,e.fillCorners?`corners filled at ${Q(e.fillCorners)} mm`:``,e.roundEdges?`edges rounded at ${Q(e.roundEdges)} mm`:``,e.hollow?`hollowed to a ${Q(e.hollow)} mm wall`:``].filter(Boolean);G(`body-status`).textContent=`${a.join(`, `)} · meshed on a ${Q(i.step)} mm grid · ${i.triangles.toLocaleString()} triangles`+(i.topology.volume?` · ${Q(i.topology.volume)} mm³`:``),n.faces.length&&d1(`The shaped part has no STEP faces, so face picking and fields that use selected faces are off until you restore the original part.`)}catch(e){t===X&&($(!1),c0(),G(`body-status`).textContent=e.message)}finally{Hv=!1}}function Wv(e){F0=e,Vv=null,G(`unshape-body`).hidden=!0}G(`shape-body`).addEventListener(`click`,Uv),G(`step-accuracy`).addEventListener(`change`,async()=>{if(Y||!F0||Z.kind!==`step`||Z.name!==F0.name)return;Iu(`importing the STEP file again at a new accuracy`);let e=++X,t=e=>`${e.body}:${e.face}`,n=new Set([...Z.chosen].map(e=>t(Z.faces[e]))),r=Z.faces[Z.selectedFace]&&t(Z.faces[Z.selectedFace]),i=m1.loadCase(),a=i&&{held:i.held.map(e=>t(Z.faces[e])),loaded:i.loaded.map(e=>t(Z.faces[e]))};$(!0,`Importing STEP again`),v1();try{let{positions:o,faces:s}=await I0(F0.bytes.slice(0));if(e!==X)return;let c=s.findIndex(e=>t(e)===r),l=s.flatMap((e,r)=>n.has(t(e))?[r]:[]),u=new Map(s.map((e,n)=>[t(e),n])),d=e=>e.map(e=>u.get(e)).filter(e=>e!==void 0);await P0(o,F0.name,`step`,!1,1,void 0,S1.snapshot(),s,c<0?void 0:c,l,i?{...i,held:d(a.held),loaded:d(a.loaded)}:void 0)}catch(t){e===X&&($(!1),c0(),d1(t.message,!0))}});async function Gv(){if(Y||!Vv)return;let e=Vv;Iu(`going back to the part before shaping`);let t=A1(),n={radialThickness:t.radialThickness?.faces!==void 0&&e.settings.radialThickness?.faces?{...t.radialThickness,faces:e.settings.radialThickness.faces}:t.radialThickness,...t.shellCoverage===`faces`&&e.settings.shellFaces?{shellFaces:e.settings.shellFaces}:{}};await P0(e.positions,e.name,e.kind,!1,e.scale,{...t,...n},S1.snapshot(),e.faces,e.selectedFace,e.chosen)&&(Vv=null,G(`unshape-body`).hidden=!0,G(`body-status`).textContent=`Back to the part before shaping.`)}G(`unshape-body`).addEventListener(`click`,Gv),G(`units`).addEventListener(`change`,()=>{Z.raw&&Z.kind===`stl`&&P0(Z.raw,Z.name,Z.kind,!1,+G(`units`).value)}),G(`cancel`).addEventListener(`click`,Z0);for(let e of[`export-quality`,`refine-gyroid`,`export-deviation-overlay`,`export-simplify`,`export-simplify-curved`])G(e).addEventListener(`change`,()=>K?.setDeviationSegments());G(`export-simplify-curved`).addEventListener(`change`,B1),G(`review-export`).addEventListener(`click`,()=>Kv(!0));async function Kv(e=!1){if(Iu(`pressing Export`),!J||X_||Y)return;let t=G(`mesh-format`).value===`3mf`,n=Wt($_.pattern);if(n&&!e){let e=J,n=ev(),r=X;$(!0,`Packaging stochastic mesh`);try{let i=e.center.map((e,t)=>e+Q_[t]),a=await A0(t?`3mf`:`stl`,e.positions,e.indices,i,{name:n,surfaceComponents:e.stats.topology.surfaceComponents});if(r!==X)return;$0(a,`${n}.${t?`3mf`:`stl`}`,t?`model/3mf`:`model/stl`),d1(`Exported ${t?`3MF`:`STL`} · ${e.stats.triangles.toLocaleString()} triangles.`)}catch(e){r===X&&d1(e.message,!0)}finally{r===X&&($(!1),c0())}return}let r=n||$_.mesher===`webgpu-tolerance`,i=!r&&G(`export-deviation-report`).checked,o=!!(!r&&K&&G(`export-deviation-overlay`).checked),s=!r&&G(`export-quality`).value,c=s||$_.quality,l=!r&&$_.pattern===`gyroid`&&G(`refine-gyroid`).checked,u=!r&&G(`export-simplify`).checked,d=!r&&G(`export-simplify-curved`).checked,f=G(`export-simplify-deviation`).valueAsNumber;if(d&&!(f>0)){d1(`Enter a positive curved simplification tolerance, in millimetres.`,!0);return}if(l&&($_.pattern!==`gyroid`||$_.gradient!==`none`||$_.spherical||$_.cylindrical||$_.csvThickness||$_.thicknessFields||$_.tpmsForm||$_.patternTransition||$_.tpmsOffset||$_.tpmsOffsetGrade||$_.radialThickness||$_.cellDimensions||$_.thickness/$_.cell>.15||c===`draft`)){d1(`Gyroid refinement requires a uniform gyroid, wall thickness up to 15% of cell size, and Balanced or Fine export resolution.`,!0);return}let p=X;e&&D1.start(),K?.setDeviationSegments();try{let m=!l&&c===$_.quality&&!(s&&$_.sampleSpacing!==void 0)&&!u&&!d&&!o&&!i;if(!e&&m&&J.stats.engine===`native`&&J.stats.nativeJob!==void 0){let e=gn(J.stats.topology);if(t&&e)throw Error(`3MF requires a closed, consistently wound mesh. Mesh issues: ${e}.`);$(!0,t?`Saving 3MF`:`Saving STL`);let n=await nd(J.stats.nativeJob,t?`3mf`:`stl`,Q_,ev(),J.stats.topology.surfaceComponents);if(p!==X)return;if(n.path===null){d1(`Save cancelled.`);return}if(n.path){d1(`Saved ${c} ${t?`3MF`:`STL`} · ${J.stats.triangles.toLocaleString()} triangles to ${n.path}.`+(e?` Mesh issues: ${e}.`:``),!!e);return}}let h=J;if(J.stats.preview){$(!0,`Fetching the full mesh`);let e=await td(J.stats.nativeJob);if(p!==X)return;if(e.status!==`built`)throw Error(e.message||`The full mesh is unavailable.`);h={...J,positions:e.positions,indices:e.indices}}let g=h;if(l||c!==$_.quality||s&&$_.sampleSpacing!==void 0){let e={...a($_),quality:c,refineGyroid:l};s&&delete e.sampleSpacing,Jt(J_.bounds,e),$(!0,`Building export mesh`),v1(),g=await T0(e,R0)}if(p!==X)return;let _=ev(),v=n?g.center.map((e,t)=>e+Q_[t]):Q_,y=!!(e&&J.stats.preview),b=await E0(),{data:x,transfer:S}=_n(J,y?J:h,g,{name:_,offset:v,review:e,displayedPreview:y,format:t?`3mf`:`stl`,simplifyFlat:u,simplifyCurved:d,curvedDeviation:f,showLocations:o,saveLocations:i,writeInEngine:b});$(!0,`Preparing export`);let C=(e,t)=>d0(new Worker(new URL(new URL(`mesh-file.worker-BJI0yhWg.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),e,{transfer:t,onProgress:R0,read(e){if(e.type===`error`)throw Error(e.message);return e}}),w=x,T=S;if(y){let{preview:e,target:t}=await C({...x,stage:`prepare`},S);if(p!==X)return;w={...x,preview:e,target:t},T=[...new Set([e.positions.buffer,e.indices.buffer,t.positions.buffer,t.indices.buffer])]}let E=vn(w);if(E){$(!0,`Simplifying export surfaces`);let e=await D0(E,w.target,R0);if(p!==X)return;e.report.warning&&_1(e.report.warning);let{target:t,simplification:n}=yn(w.target,e);if(t!==w.target){let e=new Set([w.preview.positions.buffer,w.preview.indices.buffer]);T=[...new Set([...T.filter(t=>e.has(t)),t.positions.buffer,t.indices.buffer])]}w={...w,target:t,simplification:n},$(!0,`Preparing export`)}let D=bn(w);if(D){if($(!0,`Comparing preview and export surfaces`),w.measured=await k0(w.preview,w.target,D),p!==X)return;$(!0,`Preparing export`)}let{file:O,fileMesh:k,triangles:A,simplification:j,comparison:ee,issues:M,overlay:te,deviationReport:ne,target:N,measurements:re,previewStats:ie,reviewMesh:ae}=await C(w,T);if(p!==X)return;$(!0,t?`Packaging 3MF`:`Writing STL`);let oe=k?await A0(t?`3mf`:`stl`,k.positions,k.indices,v,{name:_,surfaceComponents:k.surfaceComponents}):O;if(p!==X)return;if(e){let e=Yl({sourceHash:Z.hash,source:Z.name,origin:Q_,engineVersion:yu,settings:a($_),options:{...gu(),asBuiltOnly:r},preview:ie,target:N,quality:c,comparison:re,simplification:j,issues:M,previewGrid:Jl(h.stats,J_.bounds,Q_),exportGrid:Jl(g.stats,J_.bounds,Q_)}),t=oe&&(ae??(k&&{...w.preview,positions:k.positions,indices:k.indices})??w.preview);D1.finish({name:_,file:oe,mesh:t,origin:v,translation:n?g.center:[0,0,0],excused:g.stats.meshTolerance?.implicit?.thinFeatures,report:e,deviationReport:ne,overlay:!!te})&&te&&(K.setDeviationSegments(...te),G(`lattice-view`).click());return}let se=ee;$0(oe,`${_}.${t?`3mf`:`stl`}`,t?`model/3mf`:`model/stl`),ne&&$0(ne,`${_}-deviation.json`,`application/json`),te?.some(e=>e?.length)&&(K.setDeviationSegments(...te),G(`lattice-view`).click(),se+=` Orange lines start on the preview. Blue lines start on the export.`),d1(`Exported ${r?`WebGPU deviation preview`:c} ${t?`3MF`:`STL`} · ${A.toLocaleString()} triangles.${j}${se}${M?` Mesh issues: ${M}.`:``}`,!!M)}catch(t){p===X&&(e&&D1.fail(t.message),d1(t.message,!0))}finally{p===X&&($(!1),c0())}}G(`export`).addEventListener(`click`,()=>Kv()),G(`save-settings`).addEventListener(`click`,()=>{if(!J||X_||Y)return;let e={application:`sIMPLicit`,version:1,engineVersion:yu,units:`mm`,source:Z.name,sourceOrigin:Q_,sourceHash:Z.hash,settings:a($_),stats:J.stats,material:x1()};$0(JSON.stringify(e,null,2),`${ev()}.json`,`application/json`)}),G(`save-preset`).addEventListener(`click`,()=>{if(Y||!G(`settings-form`).reportValidity())return;let e=G(`preset-status`),t=G(`preset-name`).value.trim()||`Lattice preset`,n=JSON.stringify({application:`sIMPLicit`,kind:`lattice-preset`,version:1,engineVersion:yu,units:`mm`,name:t,settings:A1()},null,2);try{Rl(n),new Blob([n]).size>52428800&&_1(`This preset is over 50 MiB. Saving it may use substantial memory.`),$0(n,`${t.replace(/[^a-z\d_-]+/gi,`-`)}-preset.json`,`application/json`),e.textContent=`Saved ${t}.`}catch(t){e.textContent=t.message}}),G(`load-preset`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(e.target.value=``,!t||Y)return;let n=G(`preset-status`),r=++X;$(!0,`Reading lattice preset`);try{t.size>52428800&&_1(`This preset is over 50 MiB. Loading it may use substantial memory.`);let e=Rl(await t.text());if(r!==X)return;$(!1),Sv(e.settings),G(`preset-name`).value=e.name,K1(),o0(),n.textContent=`Applied ${e.name}. Generate to preview it.`}catch(e){r===X&&(n.textContent=e.message)}finally{r===X&&$(!1)}});var qv={thickness:`0.8, 1.2, 1.6`,cell:`6, 8, 10`};G(`sweep-parameter`).addEventListener(`change`,()=>{G(`sweep-values`).value=qv[G(`sweep-parameter`).value]}),G(`run-sweep`).addEventListener(`click`,async()=>{if(Y||!t0()||!G(`settings-form`).reportValidity())return;let e=G(`sweep-status`),t=G(`sweep-values`).value.split(`,`).map(e=>Number(e.trim()));if(t.length<2||new Set(t).size!==t.length||!t.every(e=>Number.isFinite(e)&&e>0)){e.textContent=`Enter at least two distinct positive values in millimeters.`;return}t.length>8&&_1(`This sweep has more than eight variants and may take longer to build and export.`);let n=A1(),r=G(`sweep-parameter`).value;if(r===`cell`&&(n.gradient!==`none`||n.cellDimensions||n.cylindrical||Ut(n.pattern))){e.textContent=`Choose a single, uniform cell size to sweep cell size.`;return}if(r===`thickness`&&n.pattern===`custom-solid`){e.textContent=`Custom solid cells have fixed wall geometry. Sweep cell size to scale them.`;return}if(r===`thickness`&&(n.gradient!==`none`||n.csvThickness||n.thicknessFields||n.radialThickness&&n.radialThickness.target!==`shell`&&n.radialThickness.target!==`offset`)){e.textContent=`Use uniform lattice thickness for a thickness sweep.`;return}let i=r===`cell`?`cellEnd`:`thicknessEnd`,a=t.map(e=>({...n,[r]:e,[i]:e}));try{for(let e of a)Jt(J_.bounds,e)}catch(t){e.textContent=t.message;return}let o=++X;$(!0,`Building parameter sweep`);let s=G(`material-density`).valueAsNumber;e.textContent=`Building variants…`;let c=[];try{for(let[e,t]of a.entries()){let{stats:n}=await T0(t,({fraction:t,stage:n})=>R0({fraction:(e+t)/a.length,stage:`${e+1}/${a.length} · ${n}`}));if(o!==X)return;c.push({value:t[r],settings:t,stats:n,estimatedGrams:y1(n.topology.volume,s)})}i1={application:`sIMPLicit`,version:1,engineVersion:yu,units:`mm`,source:Z.name,sourceOrigin:Q_,sourceHash:Z.hash,parameter:r,variants:c,...Number.isFinite(s)&&s>0?{densityGramsPerCm3:s}:{}},G(`sweep-results`).replaceChildren(...c.map(({value:e,settings:t,stats:n,estimatedGrams:i})=>{let a=document.createElement(`li`),o=n.meshRelativeDensity==null?`mesh density unavailable`:`${Q(100*n.meshRelativeDensity)}% mesh density`,s=gn(n.topology);a.textContent=`${r===`cell`?`Cell size`:`Thickness`} ${Q(e)} mm · ${o} · ${n.triangles.toLocaleString()} triangles${s?` · ${s}`:``}`,i!==void 0&&a.append(` · ${b1(i)} estimated`);let c=document.createElement(`button`);return c.type=`button`,c.className=`quiet`,c.textContent=`Apply and preview`,c.setAttribute(`aria-label`,`Apply and preview ${r===`cell`?`cell size`:`thickness`} ${Q(e)} mm`),c.addEventListener(`click`,()=>{!Y&&t0()&&(Sv(t),K1(),o0(),z0())}),a.append(` `,c),a})),e.textContent=`${c.length} variants completed.`+(i1.densityGramsPerCm3===void 0?``:` Mass estimates use ${s} g/cm³.`)}catch(t){o===X&&(e.textContent=t.message)}finally{o===X&&($(!1),c0())}}),G(`save-sweep`).addEventListener(`click`,()=>{!Y&&i1&&$0(JSON.stringify(i1,null,2),`${i1.parameter}-sweep.json`,`application/json`)}),G(`export-sweep`).addEventListener(`click`,async()=>{if(Y||!i1||!t0())return;let e=i1,t=G(`sweep-status`),n=++X;$(!0,`Building sweep export`),t.textContent=`Exporting variants…`;try{let r={},i=[],a=0;for(let[t,o]of e.variants.entries()){let s=await T0(o.settings,({fraction:n,stage:r})=>R0({fraction:.9*(t+n)/e.variants.length,stage:`${t+1}/${e.variants.length} · ${r}`}));if(n!==X)return;a+=84+50*s.indices.length/3,a>268435456&&_1(`The sweep has over 256 MiB of STL data. Packaging it may use substantial memory.`);let c=`variant-${t+1}.stl`;if(r[c]=await A0(`stl`,s.positions,s.indices,e.sourceOrigin,{transfer:!0}),n!==X)return;i.push({...o,file:c,stats:s.stats,estimatedGrams:y1(s.stats.topology.volume,e.densityGramsPerCm3)})}$(!0,`Packaging sweep archive`);let{archive:o}=await f0({type:`archive-sweep`,files:r,report:{...e,variants:i}},void 0,Object.values(r).map(e=>e.buffer));if(n!==X)return;$0(o,`${e.parameter}-sweep-stl.zip`,`application/zip`),t.textContent=`${i.length} STL variants exported.`}catch(e){n===X&&(t.textContent=e.message)}finally{n===X&&($(!1),c0())}});function Jv(e,t){G(`beam-format`).value===`csv`?$0(Ke(e),t+`.csv`,`text/csv`):$0(JSON.stringify(e),t+`.json`,`application/json`)}function Yv(){o1=!1,G(`warp-status`).textContent=``,r1=!1,G(`voronoi-status`).textContent=``;let e=G(`beam-view`);e.getAttribute(`aria-pressed`)===`true`&&G(`lattice-view`).click(),e.hidden=!0,K?.clearBeamGraph(),G(`beam-preview-count`).textContent=``}for(let e of[`warp-pattern`,`warp-cell`,`warp-reach`,`warp-strength`,`warp-tolerance`])for(let t of[`input`,`change`])G(e).addEventListener(t,t=>{t.stopPropagation(),o1&&Yv(),G(`warp-status`).textContent=``,e===`warp-pattern`&&B1()});async function Xv(e,t=!1){if(Y||!t0()||e&&!K)return;let n={cellSize:G(`warp-cell`).valueAsNumber,reach:G(`warp-reach`).valueAsNumber,strength:G(`warp-strength`).valueAsNumber,pattern:G(`warp-pattern`).value,tolerance:G(`warp-tolerance`).valueAsNumber};n.pattern===`custom`&&(n.customCell=c1);let r=G(`warp-status`),i=++X;$(!0,`Fitting volume warp`);let a=({spacing:e,cellEdgeLengths:t})=>{let n=t.map(({min:e,max:t},n)=>{let r=Q(e),i=Q(t);return`${`XYZ`[n]} ${r===i?r:`${r}–${i}`}`});return`nominal ${e.map(Q).join(` × `)} mm · grid edges before clipping ${n.join(`, `)} mm`};try{let o=Z.name.replace(/\.[^.]+$/,``);if(t){let e=G(`warp-diameter`).valueAsNumber;if(!(Number.isFinite(e)&&e>0))throw Error(`Enter a positive beam diameter.`);let t=await T0(n,R0,`volume-warp-graph`);if(i!==X)return;let{spacing:s,cellEdgeLengths:c}=t,l={spacing:s,cellEdgeLengths:c},{positions:u,indices:d,center:f}=await w0(`volume-warp`,t,e,q,R0);if(i!==X)return;let p=await A0(`stl`,u,d,f.map((e,t)=>e+Q_[t]),{transfer:!0});if(i!==X)return;$0(p,`${o}-warped.stl`,`model/stl`),r.textContent=`${(d.length/3).toLocaleString()} warped strut triangles exported · ${a(l)}`;return}let{nodes:s,beams:c,...l}=await T0(n,R0,`volume-warp-graph`);if(i!==X)return;let{minimumScale:u,maximumScale:d,appliedStrength:f}=l,p=`${c.length.toLocaleString()} warped beams · ${a(l)} · scale bounds ${Q(u)}–${Q(d)}× · applied strength ${Q(f)}`;e?(Zv(s,c,p),o1=!0):Jv({version:1,units:`mm`,source:Z.name,sourceHash:Z.hash,...n,...l,pattern:`volume-warp-${n.pattern}`,nodes:s.map(e=>e.map((e,t)=>e+Q_[t])),beams:c},`${o}-warped-beams`),r.textContent=`${p} ${e?`previewed`:`exported`}`}catch(e){i===X&&(r.textContent=e.message)}finally{i===X&&$(!1)}}G(`warp-preview`).addEventListener(`click`,()=>Xv(!0)),G(`warp-export`).addEventListener(`click`,()=>Xv(!1)),G(`warp-stl`).addEventListener(`click`,()=>Xv(!1,!0)),G(`beam-filters`).addEventListener(`input`,Yv);function Zv(e,t,n){o1&&(G(`warp-status`).textContent=``),o1=!1,r1=!1;let r=new Float32Array(t.length*6);t.forEach(([t,n],i)=>{r.set(e[t],i*6),r.set(e[n],i*6+3)}),K.setBeamGraph(r),G(`beam-view`).hidden=!1,G(`beam-view`).click(),G(`beam-preview-count`).textContent=n}function Qv(e){let t=G(`voronoi-spacing`).valueAsNumber,n=G(`voronoi-diameter`).valueAsNumber,r=G(`voronoi-override-diameter`).value||G(`voronoi-override-length`).value?{diameter:G(`voronoi-override-diameter`).valueAsNumber,maximumLength:G(`voronoi-override-length`).valueAsNumber}:void 0;return{pattern:e,stochastic:{seed:G(`voronoi-seed`).valueAsNumber,minimumSpacing:t,maximumSpacing:G(`voronoi-end`).value?G(`voronoi-end`).valueAsNumber:t,minimumLength:G(`voronoi-min-length`).valueAsNumber,largestComponent:G(`voronoi-largest`).checked,connectBoundary:e===`voronoi`&&G(`voronoi-boundary`).checked,surfaceSeeds:e===`voronoi`&&G(`voronoi-surface-seeds`).checked,diameter:n,...e===`foam`?{foam:{connections:G(`foam-connections`).valueAsNumber,direction:G(`foam-direction`).value,influence:G(`foam-influence`).valueAsNumber}}:{},...e===`branched`?{branches:{direction:G(`branch-direction`).value,influence:G(`branch-influence`).valueAsNumber}}:{},endDiameter:G(`voronoi-end-diameter`).value?G(`voronoi-end-diameter`).valueAsNumber:n,...r?{diameterOverride:r}:{},...F1().strutJoints?{joints:F1().strutJoints}:{},quality:G(`quality`).value===`custom`?`balanced`:G(`quality`).value,...G(`quality`).value===`custom`?{sampleSpacing:G(`sample-spacing`).valueAsNumber}:{}}}}function $v(e){G(`voronoi-seed`).value=e.seed,G(`voronoi-spacing`).value=e.minimumSpacing,G(`voronoi-end`).value=e.maximumSpacing===e.minimumSpacing?``:e.maximumSpacing,G(`voronoi-min-length`).value=e.minimumLength,G(`voronoi-largest`).checked=e.largestComponent,G(`voronoi-boundary`).checked=e.connectBoundary,G(`voronoi-surface-seeds`).checked=e.surfaceSeeds??!1,e.foam&&(G(`foam-connections`).value=e.foam.connections,G(`foam-direction`).value=e.foam.direction,G(`foam-influence`).value=e.foam.influence),e.branches&&(G(`branch-direction`).value=e.branches.direction,G(`branch-influence`).value=e.branches.influence),G(`voronoi-diameter`).value=e.diameter,G(`voronoi-end-diameter`).value=e.endDiameter===e.diameter?``:e.endDiameter,G(`voronoi-override-diameter`).value=e.diameterOverride?.diameter??``,G(`voronoi-override-length`).value=e.diameterOverride?.maximumLength??``,G(`quality`).value=e.sampleSpacing===void 0?e.quality??`balanced`:`custom`,e.sampleSpacing!==void 0&&(G(`sample-spacing`).value=e.sampleSpacing),G(`joint-fillet`).value=e.joints?.fillet??0,G(`joint-scale`).value=e.joints?.nodeScale??1}function ey(){let e=J?.stats;G(`stochastic-overview`).textContent=!X_&&e&&$_?.pattern===K_.value?`${e.sites.toLocaleString()} sites · ${e.beams.toLocaleString()} beams · ${e.triangles.toLocaleString()} triangles · ${Q(e.seconds)} s`:`Generate to see the solid mesh.`}async function ty(e){let t=e===`preview`;if(Y||!t0()||t&&!K)return;let n=A1(),r=n.pattern,i=H_[r],a=G(`voronoi-status`),o;try{o=Zt(n)}catch(e){a.textContent=e.message;return}let{diameter:s,endDiameter:c,diameterOverride:l,surfaceOnly:u}=o,d=++X;v1(),dv(),$(!0,`Sampling lattice sites`),a.textContent=``;try{if(e===`generate`){let{normals:e,coarseIndices:t,...r}=await T0(o,R0,`voronoi-stl`,void 0,void 0,{previewNormals:!!K});if(d!==X)return;O1(r,n),globalThis.simplicitDiagnostics.buildsShown=(globalThis.simplicitDiagnostics.buildsShown??0)+1,Yv(),K&&K.setLattice(r.positions.map((e,t)=>e+r.center[t%3]),r.indices,e,t),G(`lattice-view`).click(),G(`view-title`).textContent=`${i} / strut lattice`,G(`result-badge`).textContent=u0(n),G(`result-badge`).classList.remove(`stale`),ey(),a.textContent=`Solid mesh ready to export.`;return}await x0();let f=iv(o,q,R0);Y_=f;let p;try{p=await f.promise}finally{Y_===f&&(Y_=null)}if(d!==X)return;if(p.status!==`built`)throw Error(p.message.replace(/^The native engine/,`The Rust engine`));for(let e of p.warnings)_1(e);let{graph:{nodes:m,beams:h,diameters:g},siteCount:_,totalBeams:v}=p.stats,y=`${h.length.toLocaleString()} of ${v.toLocaleString()} ${i} beams from ${_.toLocaleString()} sites`,b={},x=``;{let{min:e,max:t}=J_.bounds,n=m.map(([n])=>Nt(n,e[0],t[0],s,c)),r=Bt({beams:h},n,g??null);b={diameter:s,endDiameter:c,nodeDiameters:n,nominalMidpointDiameter:r.nominal,effectiveMidpointDiameter:r.effective},g&&(b.beamDiameters=g,b.diameterOverride=l,b.effectiveDiameters=h.map(([e,t],r)=>g[r]??n[e]/2+n[t]/2)),x=` · Nominal midpoint diameter ${Q(r.nominal.minimum)}–${Q(r.nominal.maximum)} mm (median ${Q(r.nominal.median)} mm)`,g&&(r.effective.minimum!==r.nominal.minimum||r.effective.maximum!==r.nominal.maximum)&&(x+=` · Effective midpoint diameter ${Q(r.effective.minimum)}–${Q(r.effective.maximum)} mm (median ${Q(r.effective.median)} mm)`);let i=g?.filter(e=>e!==null).length??0;i&&(x+=` · ${i.toLocaleString()} beams overridden at Ø ${Q(l.diameter)} mm up to ${Q(l.maximumLength)} mm`)}t?Zv(m,h,y+x):Jv({version:1,engineVersion:yu,units:`mm`,source:Z.name,sourceOrigin:Q_,sourceHash:Z.hash,pattern:u?r:`${r}-volume`,...o,...b,siteCount:_,nodes:m.map(e=>e.map((e,t)=>e+Q_[t])),beams:h},`${Z.name.replace(/\.[^.]+$/,``)}-${r}-beams`),a.textContent=`${y} ${t?`previewed`:`exported`}${x}`}catch(t){d===X&&(a.textContent=t.message,e===`generate`&&d1(t.message,!0))}finally{d===X&&($(!1),c0())}}G(`voronoi-preview`).addEventListener(`click`,()=>ty(`preview`)),G(`voronoi-export`).addEventListener(`click`,()=>ty(`centerlines`));async function ny(t){if(Y||!t0()||!G(`settings-form`).reportValidity())return;let n=A1();if(!e(n)&&!Ut(n.pattern)){d1(`Choose a strut pattern to use beam centerlines.`,!0);return}let r=++X;$(!0,`Clipping beam centerlines`),v1();try{let e={minimumLength:G(`beam-min-length`).valueAsNumber,axis:G(`beam-axis`).value,maximumAngle:G(`beam-max-angle`).valueAsNumber,connectivity:G(`beam-connectivity`).value,...G(`beam-max-length`).value?{maximumLength:G(`beam-max-length`).valueAsNumber}:{}},i=G(`beam-extend`).value?G(`beam-extend`).valueAsNumber:void 0;if(i!==void 0&&!(Number.isFinite(i)&&i>0)){d1(`Enter a positive anchor depth, or leave it empty.`,!0);return}let a=i===void 0?void 0:{depth:i},{nodes:o,beams:s,totalBeams:c}=await T0({...n,beamFilter:e,beamExtension:a},R0,`beam-graph`);if(r!==X)return;let l=``,u={};if(n.gradient!==`none`&&!n.spherical&&!n.cylindrical){let e=j(n,J_.bounds),t=wt(s,o,(...t)=>e(...t).cell);t&&(u={cell:n.cell,cellEnd:n.cellEnd,gradient:n.gradient,nominalLocalCellSize:t},l=` · Nominal local cell size ${Q(t.minimum)}–${Q(t.maximum)} mm (median ${Q(t.median)} mm)`)}if(t){Zv(o,s,`${s.length.toLocaleString()} of ${c.toLocaleString()} clipped beams selected${l}`);return}if(!s.length)throw Error(c?`No beams match the filters.`:`No beam centerlines intersect the source.`);Jv({version:1,units:`mm`,pattern:n.pattern,diameter:n.thickness,...n.beamSection?{beamSection:n.beamSection}:{},beamFilter:e,...n.beamEdits?{beamEdits:n.beamEdits}:{},...a?{beamExtension:a}:{},...It(n,J_.bounds,Q_),...u,nodes:o.map(e=>e.map((e,t)=>e+Q_[t])),beams:s},`${Z.name.replace(/\.[^.]+$/,``)}-beams`),d1(`Exported ${s.length.toLocaleString()} of ${c.toLocaleString()} clipped beam centerlines.`)}catch(e){r===X&&d1(e.message,!0)}finally{r===X&&($(!1),c0())}}for(let e of[`quad-file`,`quad-cell`,`quad-depth`,`quad-layers`,`quad-diameter`])for(let t of[`input`,`change`])G(e).addEventListener(t,e=>{e.stopPropagation(),G(`quad-status`).textContent=``,G(`quad-export`).disabled=Y||!G(`quad-file`).files.length,G(`quad-preview`).disabled=G(`quad-export`).disabled||!K,G(`quad-export-stl`).disabled=G(`quad-export`).disabled});async function ry(e,t=!1){let n=G(`quad-file`).files[0];if(!n||Y)return;let r=++X,i=G(`quad-cell`).value,a=G(`quad-depth`).valueAsNumber,o=G(`quad-layers`).valueAsNumber,s=G(`quad-diameter`).valueAsNumber;$(!0,t?`Building quad skin STL`:`Building quad skin centerlines`);try{n.size>4e6&&_1(`This quad mesh is over 4 MB. Importing it may take longer.`);let c=await n.text();if(r!==X)return;let{nodes:l,beams:u,metrics:d,surface:f,faceVolumeRatios:p}=await f0({type:`quad-skin`,text:c,cell:i,depth:a,layers:o,preview:e&&!t},R0);if(r!==X)return;if(t){let{positions:e,indices:t,center:i}=await w0(`quad-skin`,{nodes:l,beams:u},s,void 0,R0);if(r!==X)return;let a=await A0(`stl`,e,t,i,{transfer:!0});if(r!==X)return;$0(a,n.name.replace(/\.[^.]+$/,``)+`-skin.stl`,`model/stl`),G(`quad-status`).textContent=(t.length/3).toLocaleString()+` triangles exported`;return}if(e){let e=new Float32Array(u.length*6);u.forEach(([t,n],r)=>{e.set(l[t],r*6),e.set(l[n],r*6+3)}),G(`cell-dialog-title`).textContent=`Quad skin preview`;let t=`${Q(d.minimumBeamLength)}–${Q(d.maximumBeamLength)} mm`,n=`${Q(100*d.minimumVolumeRatio)}%`;G(`cell-preview-dimensions`).textContent=`${o} ${o===1?`layer`:`layers`} · ${Q(a)} mm depth · Beam lengths ${t} · Minimum sampled volume scale ${n} of surface value`,G(`cell-preview-help`).textContent=`Drag to orbit. Face colors show minimum sampled volume scale compared with the surface, from orange (10%) to blue (100%).`,G(`cell-graph-control`).hidden=!0,G(`cell-dialog`).showModal();try{ly=js(G(`cell-viewport`),{showAxes:!0});let t={min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]};for(let e of l)e.forEach((e,n)=>{t.min[n]=Math.min(t.min[n],e),t.max[n]=Math.max(t.max[n],e)});let n=t.min.map((e,n)=>(e+t.max[n])/2);for(let t of[f,e])for(let e=0;e<t.length;e++)t[e]-=n[e%3];for(let e of[`min`,`max`])t[e]=t[e].map((e,t)=>e-n[t]);ly.setSource(f,t,p),ly.setBeamGraph(e),ly.setView(`graph`)}catch(e){throw G(`cell-dialog`).close(),e}G(`quad-status`).textContent=u.length.toLocaleString()+` beams previewed`;return}Jv({version:1,units:`mm`,pattern:`quad-skin`,cell:i,depth:a,layers:o,nodes:l,beams:u},n.name.replace(/\.[^.]+$/,``)+`-skin-beams`),G(`quad-status`).textContent=u.length.toLocaleString()+` beams exported`}catch(e){r===X&&(G(`quad-status`).textContent=e.message)}finally{r===X&&($(!1),c0())}}G(`quad-preview`).addEventListener(`click`,()=>ry(!0)),G(`quad-export`).addEventListener(`click`,()=>ry(!1)),G(`quad-export-stl`).addEventListener(`click`,()=>ry(!1,!0)),G(`preview-beams`).addEventListener(`click`,()=>ny(!0)),G(`export-beams`).addEventListener(`click`,()=>ny(!1)),G(`save-project`).addEventListener(`click`,()=>{if(!Y&&Z.raw&&G(`settings-form`).reportValidity())try{$0(Q1(),`${Z.name.replace(/\.[^.]+$/,``)}.simplicit`,`application/octet-stream`)}catch(e){d1(e.message,!0)}});for(let e of[`x`,`y`,`z`])for(let t of[`input`,`change`])G(`probe-${e}`).addEventListener(t,e=>e.stopPropagation());G(`probe-thickness`).addEventListener(`click`,async()=>{if(Y||!q||!G(`settings-form`).reportValidity())return;let e=[`x`,`y`,`z`].map(e=>G(`probe-${e}`).valueAsNumber);if(!e.every(Number.isFinite)){d1(`Enter three probe coordinates in millimeters.`,!0);return}let t=A1(),n=++X;$(!0,`Sampling thickness`),v1(),G(`probe-result`).textContent=``;try{let r=await av(t,{field:G(`probe-field`).value,point:e});if(n!==X)return;G(`probe-result`).textContent=r.spacing?`At (${e.map(Q).join(`, `)}) mm · local cell ${r.size.map(Q).join(` × `)} mm · ${Q(r.volume)} mm³${r.axis>=0?` · graded along ${[`x`,`y`,`z`][r.axis]}`:``}`:`At (${e.map(Q).join(`, `)}) mm · ${Q(r.thickness)} ${r.offset?`TPMS level`:r.shell?`mm nominal outer shell`:`mm after regional adjustments · ${Q(r.baseThickness)} mm base`}`}catch(e){n===X&&d1(e.message,!0)}finally{n===X&&($(!1),c0())}});for(let e of[`slice-axis`,`slice-offset`,`probe-field`])for(let t of[`input`,`change`])G(e).addEventListener(t,t=>{t.stopPropagation(),j0(),e===`probe-field`&&(G(`probe-result`).textContent=``)});for(let e of[`input`,`change`])G(`slice-thickness-limit`).addEventListener(e,e=>{e.stopPropagation(),j0()});G(`preview-thickness`).addEventListener(`click`,async()=>{if(Y||!q||!G(`settings-form`).reportValidity())return;let e=G(`slice-axis`),t={axis:Number(e.value),offset:G(`slice-offset`).valueAsNumber};if(!Number.isFinite(t.offset)){G(`slice-result`).textContent=`Enter a slice offset in millimeters.`;return}let n=A1(),r=G(`probe-field`).value,i=G(`slice-thickness-limit`),a=r!==`offset`&&r!==`spacing`&&i.value?Math.fround(i.valueAsNumber):void 0;if(a!==void 0&&!Number.isFinite(a)){G(`slice-result`).textContent=`Enter a finite minimum thickness.`;return}let o=++X;$(!0,`Sampling thickness slice`),v1(),j0();try{let{width:s,height:c,values:l,shell:u,offset:d,spacing:f}=await av(n,{field:r,...t});if(o!==X)return;let p=l.filter(Number.isFinite).sort();if(!p.length){G(`slice-result`).textContent=`No source material was sampled in this plane.`;return}let m=p[0],h=p.at(-1),g=e=>{let t=e*(p.length-1),n=Math.floor(t),r=Math.ceil(t);return p[n]+(p[r]-p[n])*(t-n)},_=G(`thickness-slice`);_.width=s,_.height=c;let v=_.getContext(`2d`),y=v.createImageData(s,c),b=0;l.forEach((e,t)=>{if(!Number.isFinite(e))return;let n=h>m?(e-m)/(h-m):.5;a!==void 0&&e<a?(b++,y.data.set([255,125,74,255],t*4)):y.data.set([55+145*n,89+147*n,150+2*n,255],t*4)}),v.putImageData(y,0,0),_.hidden=!1;let x=e.selectedOptions[0].textContent;G(`slice-result`).textContent=f?`${x} at ${Q(t.offset)} mm · local cell volume ${Q(m)}–${Q(h)} mm³ · 10th percentile ${Q(g(.1))} mm³, median ${Q(g(.5))} mm³, 90th percentile ${Q(g(.9))} mm³`+(h>m?` · Blue = smaller cells, green = larger cells`:``):`${x} at ${Q(t.offset)} mm · ${Q(m)}–${Q(h)} ${d?`TPMS level`:`mm nominal ${u?`outer shell`:`lattice`} thickness`}`+(d?``:` · 10th percentile ${Q(g(.1))} mm, median ${Q(g(.5))} mm, 90th percentile ${Q(g(.9))} mm`)+(h>m?` · Blue = lower, green = higher`:``)+(a===void 0?``:` · ${b.toLocaleString()} of ${p.length.toLocaleString()} samples below ${i.value} mm (orange)`)}catch(e){o===X&&(G(`slice-result`).textContent=e.message)}finally{o===X&&($(!1),c0())}});var iy=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function ay(e){let t=Math.max(0,Math.min(1,e))*(iy.length-1),n=Math.min(iy.length-2,Math.floor(t)),r=t-n;return iy[n].map((e,t)=>e+(iy[n+1][t]-e)*r)}function oy(){G(`field-preview`).hidden=G(`field-preview-legend`).hidden=!0,G(`field-preview-caption`).textContent=``}G(`field-preview-axis`).addEventListener(`change`,e=>{e.stopPropagation(),oy()}),G(`preview-field`).addEventListener(`click`,async()=>{if(Y||!q||!G(`settings-form`).reportValidity())return;let e=A1();if(!e.thicknessFields)return;let t=Number(G(`field-preview-axis`).value),n=++X;$(!0,`Sampling thickness fields`),v1(),oy();try{let{width:r,height:i,values:a}=await av(e,{field:`lattice`,axis:t,offset:(J_.bounds.max[t]-J_.bounds.min[t])*1e-4});if(n!==X)return;let o=1/0,s=-1/0;for(let e of a)Number.isFinite(e)&&(o=Math.min(o,e),s=Math.max(s,e));if(!Number.isFinite(o)){G(`field-preview-caption`).textContent=`No part material in this slice.`;return}let c=G(`field-preview`);c.width=r,c.height=i;let l=c.getContext(`2d`),u=l.createImageData(r,i);a.forEach((e,t)=>{Number.isFinite(e)&&u.data.set([...ay(s>o?(e-o)/(s-o):.5),255],t*4)}),l.putImageData(u,0,0),c.hidden=G(`field-preview-legend`).hidden=!1,G(`field-preview-low`).textContent=`${Q(o)} mm`,G(`field-preview-high`).textContent=`${Q(s)} mm`,G(`field-preview-caption`).textContent=`${G(`field-preview-axis`).selectedOptions[0].textContent} through the part centre. Nominal lattice thickness from ${Q(o)} mm (dark) to ${Q(s)} mm (yellow), including region changes.`}catch(e){n===X&&(G(`field-preview-caption`).textContent=e.message)}finally{n===X&&($(!1),c0())}});for(let e of[`input`,`change`])G(`density-target`).addEventListener(e,e=>{e.stopPropagation(),G(`density-calibration`).textContent=``});async function sy(e,t,n){let{minThickness:r,maxThickness:i,baseline:a}=Co(t,n),o={...t,thickness:a,thicknessEnd:a},s={density:{target:n,minThickness:r,maxThickness:i}},c=e===`native`?id(o,q,s):jd(o,q,s);Y_=c;let l;try{l=await c.promise}finally{Y_===c&&(Y_=null)}if(l.status!==`built`)throw Error(l.message);let{stats:u}=l;if(u.thickness===void 0)throw wo(`clipped-part`,u.minimum,u.maximum);return To(t,ze(q),{thickness:u.thickness,density:u.fraction},r)}async function cy(e){if(Y)return;let t=A1();if(t.tpmsForm){G(`density-calibration`).textContent=`Target density sets wall thickness. A network lattice has none: change its level instead (0 is half solid).`;return}let n=G(`density-target`).valueAsNumber/100,r=++X,i=e?`clipped-part`:`unit-cell`;$(!0,`Calibrating ${i} density`),G(`density-calibration`).textContent=``;try{let a=e?await sy(await x0(),t,n):await f0({type:`calibrate-density`,settings:t,target:n});if(r!==X)return;let{thickness:o}=a,s=G(`thickness`);s.value=o,s.dispatchEvent(new Event(`change`,{bubbles:!0})),G(`density-calibration`).textContent=`${Q(o)} mm · ${Q(a.density*100)}% estimated ${i} lattice density`+(a.closedAxes.length?` · No sampled through-channel along ${a.closedAxes.join(`, `)} in the nominal cell.`:``)}catch(e){r===X&&(G(`density-calibration`).textContent=e.message)}finally{r===X&&($(!1),c0())}}G(`calibrate-density`).addEventListener(`click`,()=>cy(!1)),G(`calibrate-part-density`).addEventListener(`click`,()=>cy(!0)),G(`help-button`).addEventListener(`click`,()=>G(`help-dialog`).showModal());var ly;G(`cell-graph`).addEventListener(`change`,()=>{ly?.setView(G(`cell-graph`).checked?`graph`:`overlay`)}),G(`close-cell`).addEventListener(`click`,()=>G(`cell-dialog`).close()),G(`cell-dialog`).addEventListener(`close`,()=>{G(`cell-preview-help`).textContent=`Drag to orbit. The box marks one repeat. Red is X, green is Y, and blue is Z.`,ly?.dispose(),ly=void 0});for(let e of[`input`,`change`])G(`face-repeat-axis`).addEventListener(e,e=>e.stopPropagation());async function uy(e,t){let n=await x0()===`native`?id(e,t,{}):jd(e,t,{});Y_=n;let r;try{r=await n.promise}finally{Y_===n&&(Y_=null)}if(r.status!==`built`)throw Error(r.message);return r}G(`preview-cell`).addEventListener(`click`,async()=>{if(Y||!G(`settings-form`).reportValidity())return;let t=A1(),n=t.cellDimensions??[t.cell,t.cell,t.cell],r=[`custom-face`,`custom-solid`].includes(t.pattern)?G(`face-repeat-axis`).value:``,i=n.map((e,t)=>r===String(t)?2*e:e),a={...t,gradient:`none`,cellEnd:t.cell,thicknessEnd:t.thickness,rotationZ:0,anchor:`min`,shell:0,regions:[]};delete a.spherical,delete a.cylindrical,delete a.radialThickness,delete a.csvThickness,delete a.tpmsOffsetGrade;let o=++X;$(!0,`Building unit cell preview`),v1();try{let s=new xt(...i),c=s.toNonIndexed(),l=c.attributes.position.array;s.dispose(),c.dispose();let u=await uy(a,l);if(o!==X)return;if(G(`cell-dialog-title`).textContent=r===``?`Unit cell preview`:`Cell seam along ${`XYZ`[Number(r)]}`,G(`cell-preview-dimensions`).textContent=`${i.map(Q).join(` × `)} mm`+(t.gradient===`none`?``:` · Gradient start`),G(`cell-dialog`).showModal(),ly=js(G(`cell-viewport`),{showAxes:!0}),ly.setSource(l,ze(l)),r!==``){let e=Number(r);ly.setRegions([-1,1].map(t=>({mode:`fill`,size:n,center:n.map((n,r)=>r===e?t*n/2:0)})))}ly.setLattice(u.positions,u.indices);let d=e(t);if(G(`cell-graph-control`).hidden=!d,G(`cell-graph`).checked=!1,d){let{nodes:e,beams:t}=Dt(d,[1,1,1],n),r=new Float32Array(t.length*6),i=0;for(let a of t)for(let t of a)for(let a=0;a<3;a++)r[i++]=e[t][a]-n[a]/2;ly.setBeamGraph(r)}ly.setView(`overlay`)}catch(e){o===X&&(G(`cell-dialog`).close(),d1(e.message,!0))}finally{o===X&&($(!1),c0())}}),G(`close-help`).addEventListener(`click`,()=>G(`help-dialog`).close()),G(`help-dialog`).addEventListener(`click`,e=>{if(e.target===G(`help-dialog`)){let t=e.target.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&e.target.close()}});var dy;of({viewer:K,download:$0,appVersion:yu,onEnter(){U1(),dy=[`project-name`,`view-title`,`result-badge`].map(e=>G(e).textContent),dy.push(G(`result-badge`).classList.contains(`stale`),G(`beam-view`).hidden),G(`project-name`).textContent=`Analytic box`,G(`view-title`).textContent=`Fidget gyroid`,G(`result-badge`).textContent=`READY TO BUILD`,G(`result-badge`).classList.remove(`stale`),G(`beam-view`).hidden=!0,v1()},onLeave(){[G(`project-name`).textContent,G(`view-title`).textContent,G(`result-badge`).textContent]=dy,G(`result-badge`).classList.toggle(`stale`,dy[3]),G(`beam-view`).hidden=dy[4]}});var fy=e=>JSON.stringify(e,(e,t)=>t&&typeof t==`object`&&!Array.isArray(t)?Object.fromEntries(Object.keys(t).sort().map(e=>[e,t[e]])):t);function py(){return!G(`notice`).hidden&&G(`notice`).classList.contains(`error`)?G(`notice`).textContent:``}function my(){let e=0;for(let t=0;t<q.length;t+=9){let[n,r,i,a,o,s,c,l,u]=q.subarray(t,t+9);e+=n*(o*u-s*l)-r*(a*u-s*c)+i*(a*l-o*c)}return Math.abs(e)/6}var hy=null,gy=null,_y=``;function vy(e){return JSON.parse(JSON.stringify(e,(e,t)=>{if(!(t instanceof Float32Array))return t;let n=0x811c9dc5,r=new Uint32Array(t.buffer,t.byteOffset,t.length);for(let e=0;e<r.length;e++)n=Math.imul(n^r[e],16777619);return`mesh:${t.length}:${(n>>>0).toString(16)}`}))}var yy=()=>gy?.part===Z.raw&&Vv?gy:null;async function by(e){yy()&&(await Gv(),gy=null,e?.(`The part went back to its unshaped form, since the script no longer shapes it.`))}t1=y_({getSettings:()=>A1(),faceSegmentation:()=>m1.faces(),partPositions:()=>q,partSpan:()=>J_?Math.max(...J_.bounds.max.map((e,t)=>e-J_.bounds.min[t])):1,stepFaces:()=>Z.faces,viewer:()=>K,stopOtherPicks:()=>U1(),showNotice:d1,clearNotice:v1,study:()=>({loadCase:m1.loadCase(),analysed:h1.current()}),async setLoadCase(e){if(!q)throw Error(`Open a part first.`);lc(e);let t=m1.loadCase();if(t&&JSON.stringify(t)===JSON.stringify(e))return;m1.restoreLoadCase(e);let{faces:n}=await m1.faces();lc(e,n.length),e0()},analyse:e=>{if(Y)throw Error(`Wait for the current operation to finish.`);return h1.analyse(e)},gradeFromAnalysis:(e,t)=>h1.grade(t,e),checkDesign:(e,t)=>{if(Y)throw Error(`Wait for the current operation to finish.`);return g1.analyse(e,t)},async applySettings(e){if(Y)throw Error(`Wait for the current operation to finish.`);Wt(e.pattern)?c(e):d(e),Sv(e),B1(),K1(),o0(),L1(),fv();let t=A1();return{ignored:Object.keys(e).filter(n=>e[n]!==void 0&&fy(e[n])!==fy(t[n]))}},async build(){if(!q)throw Error(`Load a part first, with load_sample() or Open.`);if(!t0())throw Error(`The part has open or non-manifold edges. Use Repair mesh in the Part workspace first.`);let e=[...G(`settings-form`).querySelectorAll(`input:invalid, select:invalid, textarea:invalid`)];if(e.length)throw Error(`These settings are out of range: ${e.map(e=>e.closest(`label`)?.querySelector(`span`)?.textContent??e.id).join(`, `)}.`);if(hy&&!hy.steps.length&&await by(hy.log),J&&!X_&&$_&&fy($_)===fy(A1()))return hy&&hy.reused.builds++,{...J.stats,reused:!0};v1(),await z0();let t=py();if(t||!J||X_)throw Error(t||`The build did not finish.`);return J.stats},async exportMesh(e){if(!J||X_)throw Error(`Build the design before exporting it: build(design), then export().`);G(`mesh-format`).value=e,v1(),await Kv();let t=py();if(t)throw Error(t)},async loadSample(){if(Y)throw Error(`Wait for the current operation to finish.`);if(hy&&(hy.steps=[]),Z.kind===`sample`&&(!Vv||yy()))hy&&hy.reused.sample++;else if(await Q0(),!q)throw Error(py()||`The sample block could not be loaded.`)},async shapePart(e,t){if(!q)throw Error(`Load a part first, with load_sample() or Open.`);if(Y)throw Error(`Wait for the current operation to finish.`);let n=[...hy?.steps??[],fy({operations:e,detail:t})],r=yy();if(r&&fy(r.steps)===fy(n))return hy&&(hy.steps=n,hy.reused.shapes++),`Reused: the part is already shaped this way. ${G(`body-status`).textContent}`;hy&&!hy.steps.length&&Vv&&await Gv();for(let[t,n]of[[`offset`,`body-offset`],[`fillCorners`,`body-fill`],[`roundEdges`,`body-round`],[`hollow`,`body-hollow`]])G(n).value=e[t]??0;G(`body-detail`).value=t;let i=Z.raw;if(await Uv(),Z.raw===i)throw Error(G(`body-status`).textContent||`The part could not be shaped.`);return gy={part:Z.raw,steps:n},hy&&(hy.steps=n),G(`body-status`).textContent},async readPart(e){let t=t1.fileNamed(e);if(!t)throw Error(`there is no file "${e}" in the script's files. Add it with Files → Add file… (STL or STEP); the browser cannot open a path on disk by itself`);if(/\.stl$/i.test(t.name)){let e=t.base64===void 0?new TextEncoder().encode(t.text):ec(t.base64);return Float32Array.from(rc(e))}if(/\.(step|stp)$/i.test(t.name)){let e=t.base64===void 0?new TextEncoder().encode(t.text):ec(t.base64),{positions:n}=await I0(e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength));return n instanceof Float32Array?n:Float32Array.from(n)}throw Error(`import_part() reads STL and STEP files, not ${t.name}`)},partBodyPositions:()=>q?Float32Array.from(q,(e,t)=>e+Q_[t%3]):null,async setPartBody(e,t){if(Y)throw Error(`Wait for the current operation to finish.`);let n=[...hy?.steps??[],fy({body:vy(e),detail:t})],r=yy();if(r&&fy(r.steps)===fy(n))return hy&&(hy.steps=n,hy.reused.shapes++),`Reused: the part is already this body.`;hy&&!hy.steps.length&&Vv&&await Gv();let i=q?{positions:Z.raw,name:Z.name,kind:Z.kind,scale:Z.scale,faces:Z.faces,selectedFace:Z.selectedFace,chosen:[...Z.chosen],settings:A1()}:null,a=X;$(!0,`Meshing the body`),v1();let o,s;try{({positions:s,report:o}=await f0({type:`mesh-body`,body:e,detail:t},R0))}catch(e){throw $(!1),c0(),e}if(a!==X)throw Error(`Another part was opened meanwhile.`);Hv=!0;try{if(!await P0(s,`Body`,`stl`,!1,1)||!q)throw Error(py()||`The body could not become the part.`)}finally{Hv=!1}i&&(Vv??=i,G(`unshape-body`).hidden=!1),gy={part:Z.raw,steps:n},hy&&(hy.steps=n);let c=`Body meshed on a ${Q(o.step)} mm grid: ${o.triangles.toLocaleString()} triangles`+(o.topology.volume?`, ${Q(o.topology.volume)} mm³`:``)+`.`;for(let e of o.notes??[])hy?.log?.(e);return G(`body-status`).textContent=c,c},async bodyRegion(e){if(!q)throw Error(`load a part first`);let{positions:t,report:n}=await f0({type:`mesh-body`,body:e,regionCells:64},()=>{});return{positions:Float32Array.from(t,(e,t)=>e-Q_[t%3]),notes:n?.notes??[]}},async viewField(e){if(!q_)throw Error(`the 3D view is not available`);if(!q)throw Error(`load a part first: the field view covers the part`);await q_.show(e)},hideField:()=>q_?.hide(),async restorePart(){if(!Vv)throw Error(`The part has not been shaped, so there is nothing to go back to.`);await Gv(),gy=null,hy&&(hy.steps=[])},settlePart:()=>hy&&!hy.steps.length?by(hy.log):void 0,partCenter:()=>[...Q_],drainHoles:(e,t)=>H1(e,t),scriptChanged:()=>e0(),partInfo(){if(!q||!J_)return null;let{min:e,max:t}=J_.bounds;return{name:Z.name,min:e,max:t,size:t.map((t,n)=>t-e[n]),volume:t0()?my():null,triangles:J_.triangles,closed:t0()}},chosenFaces:()=>e1(),cancel(){q_?.busy&&q_.hide(`stopped before the field was measured`),Y&&Z0()},async beforeRun(e){hy={steps:[],reused:{builds:0,shapes:0,sample:0},log:e},_y=``,await X0()},async afterRun({ok:e}){let t=hy;if(hy=null,!t)return;e&&!t.steps.length&&yy()&&!Y&&await by(t.log);let{builds:n,shapes:r,sample:i}=t.reused;_y=[n&&`${n} build${n>1?`s`:``}`,r&&`${r} shaping step${r>1?`s`:``}`,i&&`the open sample`].filter(Boolean).join(`, `),_y&&=`reused ${_y} unchanged since the last run`},runSummary:()=>_y}),globalThis.simplicitDiagnostics.script=t1,$(!0,`Checking for a saved draft`);var xy=X,Sy=!1;try{let e=await Yd();if(e&&xy===X){let{source:t,positions:n,settings:r,script:i}=e;xy++,Z_=!0;try{Sy=await P0(n,t.name,t.kind,!1,t.scale,r,t.printCheck??null,t.faces,t.selectedFace,t.chosenFaces,t.loadCase)}finally{Z_=!1}Sy&&g1.restore(t.latticeChecks),Sy&&d1(`Local draft restored. Generate a lattice to continue.`),Sy&&t1.loadProject(i,A1(),{quiet:!0})}}catch{G(`autosave-status`).textContent=`Saved draft could not be opened`}!Sy&&!q&&xy===X&&await Q0(!0),Sy||t1.resetBaseline();