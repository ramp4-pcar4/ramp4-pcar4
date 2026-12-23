const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./FocusArea.glsl-DrW7IWCw.js","./store-CAv1KIKS.js","./rolldown-runtime-BCiCTKAo.js","./preload-helper-DIbePYYx.js","./store-CPClLrz-.css","./VertexColor.glsl-CBLNwy7i.js","./decorators-ClrG5N8Y.js","./scheduling-BbgYSd4N.js","./screenUtils-CqWZLH-Q.js","./Polygon-CZXIl7Qh.js","./Extent-ll99rRkz.js","./Point-CydxEqwm.js","./JSONSupport-BGKy_NuR.js","./SpatialReference-Dh2JwMYM.js","./centroid-BCr9hxVt.js","./zmUtils--OiQY939.js","./boundsUtils-CruCtCrU.js","./aaBoundingRect-B5qM0x3V.js","./curveExtent-CNyTKoKM.js","./ellipticArc7Utils-D6PpBhFi.js","./aaBoundingBox-DwzoNlmU.js","./sphere-YW1vfCNa.js","./plane-Ctxcj_t2.js","./Indices-D7LTDnKR.js","./lineSegment-BF0CixQv.js","./getEmissions.glsl-B08Im_8i.js","./NoParameters-ZDc3QXO4.js","./Texture2DPassUniform-DmlRZeJi.js","./InterleavedLayout-BnA27dWE.js","./BufferView-D9gJ05Pb.js","./types-Ct5BpG05.js","./enums-DkCFWTlr.js","./VertexElementDescriptor-DVcI4qMB.js","./VertexAttributeLocations-DdQILQLy.js","./AlphaCutoff-CJ6zVgV_.js","./Texture-BUvQKbsX.js","./RenderingContext-TjCI5P5O.js","./ProgramCache-BeDDEEJV.js","./VertexArrayObject-B4-rnI-M.js","./VertexBuffer-RrrNoczh.js","./DebugRendererInfo-IzJAyK7D.js","./doublePrecisionUtils-YfQrqX0z.js","./HUDMaterial.glsl-E9LWLKZU.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-DIbePYYx.js";import{$f as t,Dp as n,ES as r,Fg as i,Fp as a,Fs as o,HS as s,Hp as c,Ib as l,Ih as u,Js as d,Kp as f,Lp as p,Ly as m,Rs as h,Va as g,Vs as _,Xp as v,cp as y,do as b,dp as x,gh as S,gp as C,in as w,jS as T,jh as E,jp as D,ka as O,lp as k,mC as ee,rp as te,tp as ne,xa as re,xp as ie,yp as A,za as ae,zo as j,zp as oe}from"./store-CAv1KIKS.js";import{O as se,R as ce,n as M,o as le,t as ue}from"./decorators-ClrG5N8Y.js";import{r as de}from"./reactiveUtils-Bk4n9ijh.js";import{t as fe}from"./Evented-BRvyQ3nW.js";import{n as pe}from"./JSONSupport-BGKy_NuR.js";import{o as me}from"./Point-CydxEqwm.js";import{I as N,M as he,c as ge,h as _e,i as ve}from"./aaBoundingBox-DwzoNlmU.js";import{S as ye,l as be,n as xe}from"./plane-Ctxcj_t2.js";import{n as Se}from"./sphere-YW1vfCNa.js";import{n as Ce,t as we}from"./Indices-D7LTDnKR.js";import{At as Te,Et as Ee,F as De,Ft as Oe,G as ke,H as Ae,It as je,L as Me,M as Ne,Nt as Pe,Ot as Fe,Q as Ie,R as Le,U as Re,V as ze,W as Be,Y as Ve,_t as He,at as Ue,bt as We,d as Ge,et as Ke,f as qe,ht as Je,kt as Ye,m as Xe,ot as P,p as Ze,q as Qe,rt as $e,tt as F,u as et,z as tt}from"./VertexColor.glsl-CBLNwy7i.js";import{c as nt,p as rt,s as it}from"./enums-DkCFWTlr.js";import{r as I}from"./orientedBoundingBox-CsOrEABT.js";import{E as at,d as ot,r as st,w as ct}from"./getEmissions.glsl-B08Im_8i.js";import{t as lt}from"./NoParameters-ZDc3QXO4.js";import{a as L,i as R,n as z,t as B}from"./Texture2DPassUniform-DmlRZeJi.js";import{i as ut,n as dt,s as ft}from"./InterleavedLayout-BnA27dWE.js";import{a as pt,t as mt}from"./doublePrecisionUtils-YfQrqX0z.js";import{n as V,r as ht,t as H}from"./vec3f32-CQLLad-g.js";import{o as gt,r as _t,s as vt,u as yt}from"./RenderingContext-TjCI5P5O.js";import{t as bt}from"./Octree-DWXim6s7.js";import{i as xt,n as St,r as Ct,t as wt}from"./ShaderTechnique-CZZzm1H6.js";function Tt(e){return Et.has(e)}var Et=new Set(`position.normal.normalCompressed.uv0.size.rotation.offset.perspectiveDivide.centerOffset.groundDistance.previousDelta.lineParameters.sizeFeatureAttribute.profileRight.profileUp.pathVertexInfo.profileRotation.pathRotationUp.pathMaxStretchDistance.featureAttribute.position.size.sizeFeatureAttribute.profileRight.profileUp.profileRotation.pathRotationUp.pathMaxStretchDistance`.split(`.`)),Dt=class{constructor(){this.box=he(),this.sphere=new Se}};function Ot(e,t,r){let i=ge(t,At),a=_e(t,jt);if(h(r)){let t=ie(kt,r[12],r[13],r[14]);D(U,i,t),D(W,a,t),N(e,U),N(e,W)}else if(C(U,i,r),N(e,U),!x(i,a)){C(W,a,r),N(e,W);for(let t=0;t<3;++t)n(U,i),n(W,a),U[t]=a[t],W[t]=i[t],C(U,U,r),C(W,W,r),N(e,U),N(e,W)}}var kt=c(),U=c(),W=c(),At=c(),jt=c();function Mt(e,t){return e??=[],e.push(t),e}function Nt(e,t){if(e==null)return null;let n=e.filter(e=>e!==t);return n.length===0?null:n}function Pt(e,t,n,r,i){Ft[0]=e.get(t,0),Ft[1]=e.get(t,1),Ft[2]=e.get(t,2),mt(Ft,G,3),n.set(i,0,G[0]),r.set(i,0,G[1]),n.set(i,1,G[2]),r.set(i,1,G[3]),n.set(i,2,G[4]),r.set(i,2,G[5])}var Ft=c(),G=new Float32Array(6),It=class{constructor(e={}){this.id=ce(),this.type=0,this._highlightIds=new Set,this._shaderTransformation=null,this._visible=!0,this.castShadow=e.castShadow??!0,this.usesVerticalDistanceToGround=e.usesVerticalDistanceToGround??!1,this.graphicUid=e.graphicUid,this.layerViewUid=e.layerViewUid,e.isElevationSource&&(this.lastValidElevationBB=he()),this._geometries=e.geometries?Array.from(e.geometries):[]}dispose(){this._geometries.length=0}get layer(){return this._layer}set layer(e){ut(this._layer==null||e==null,`Object3D can only be added to a single Layer`),this._layer=e}addGeometry(e){e.visible=this._visible,this._geometries.push(e);for(let t of this._highlightIds)e.addHighlight(t);this._emit(`geometriesChanged`,{object:this,removed:[],added:[e]}),this._highlightIds.size&&this._emit(`highlightChanged`,this),this._invalidateBoundingVolume()}removeGeometry(e){let t=this._geometries.splice(e,1)[0];if(t){for(let e of this._highlightIds)t.removeHighlight(e);this._emit(`geometriesChanged`,{object:this,removed:[t],added:[]}),this._highlightIds.size&&this._emit(`highlightChanged`,this),this._invalidateBoundingVolume()}}removeAllGeometries(){for(;this._geometries.length>0;)this.removeGeometry(0)}replaceGeometries(e){let t=this._geometries,n=Array.from(e);for(let e of t)for(let t of this._highlightIds)e.removeHighlight(t);for(let e of n){e.visible=this._visible;for(let t of this._highlightIds)e.addHighlight(t)}this._geometries=n,this._invalidateBoundingVolume(),this._emit(`geometriesChanged`,{object:this,removed:t,added:n}),this._highlightIds.size&&this._emit(`highlightChanged`,this)}geometryVertexAttributeUpdated(e,t,n=!1){this._emit(`attributesChanged`,{object:this,geometry:e,attribute:t,sync:n}),Tt(t)&&this._invalidateBoundingVolume()}get visible(){return this._visible}set visible(e){if(this._visible!==e){this._visible=e;for(let e of this._geometries)e.visible=this._visible;this._emit(`visibilityChanged`,this)}}maskOccludee(){let e=new je;for(let t of this._geometries)t.occludees=Mt(t.occludees,e);return this._emit(`occlusionChanged`,this),e}removeOcclude(e){for(let t of this._geometries)t.occludees=Nt(t.occludees,e);this._emit(`occlusionChanged`,this)}highlight(e){let t=new Oe(e);for(let e of this._geometries)e.addHighlight(t);return this._emit(`highlightChanged`,this),this._highlightIds.add(t),t}removeHighlight(e){this._highlightIds.delete(e);for(let t of this._geometries)t.removeHighlight(e);this._emit(`highlightChanged`,this)}removeStateID(e){e.channel===0?this.removeHighlight(e):this.removeOcclude(e)}getCombinedStaticTransformation(e,t){return _(t,this.transformation,e.transformation)}getCombinedShaderTransformation(e,t=ne()){return _(t,this.effectiveTransformation,e.transformation)}get boundingVolumeWorldSpace(){return this._bvWorldSpace||(this._bvWorldSpace=new Dt,this._validateBoundingVolume(this._bvWorldSpace,0)),this._bvWorldSpace}get boundingVolumeObjectSpace(){return this._bvObjectSpace||(this._bvObjectSpace=new Dt,this._validateBoundingVolume(this._bvObjectSpace,1)),this._bvObjectSpace}_validateBoundingVolume(e,t){let n=t===1;for(let t of this._geometries){let r=t.boundingInfo;r&&Ot(e.box,r.box,n?t.transformation:this.getCombinedShaderTransformation(t))}ve(e.box,e.sphere.center);for(let t of this._geometries){let r=t.boundingInfo;if(r==null)continue;let i=n?t.transformation:this.getCombinedShaderTransformation(t),a=O(i);C(Lt,r.sphere.center,i);let o=oe(Lt,e.sphere.center),s=r.sphere.radius*a;e.sphere.radius=Math.max(e.sphere.radius,o+s)}}_invalidateBoundingVolume(){let e=this._bvWorldSpace?.sphere;this._bvObjectSpace=this._bvWorldSpace=void 0,this.layer&&e&&this.layer.notifyObjectBBChanged(this,e)}_emit(e,t){this.layer?.events.emit(e,t)}get geometries(){return this._geometries}get transformation(){return this._transformation??te}set transformation(e){this._transformation=o(this._transformation??ne(),e),this._invalidateBoundingVolume(),this._emit(`transformationChanged`,this)}get shaderTransformation(){return this._shaderTransformation}set shaderTransformation(e){this._shaderTransformation=e?o(this._shaderTransformation??ne(),e):null,this._invalidateBoundingVolume(),this._emit(`shaderTransformationChanged`,this)}get effectiveTransformation(){return this.shaderTransformation??this.transformation}get test(){}},Lt=c(),Rt=[`layerObjectAdded`,`layerObjectRemoved`,`layerObjectsAdded`,`layerObjectsRemoved`,`transformationChanged`,`shaderTransformationChanged`,`visibilityChanged`,`occlusionChanged`,`highlightChanged`,`geometriesChanged`,`attributesChanged`],zt=class{constructor(e,t,n=``){this.stage=e,this.apiLayerViewUid=n,this.id=ce(),this.events=new fe,this.visible=!0,this.sliceable=!1,this._objectsAdded=[],this._handles=new se,this._objects=new Map,this._pickable=!0,this.visible=t?.visible??!0,this._pickable=t?.pickable??!0,this.updatePolicy=t?.updatePolicy??0,e.addLayer(this);for(let t of Rt)this._handles.add(this.events.on(t,n=>e.handleEvent(t,n)))}destroy(){this._handles.size&&(this._handles.destroy(),this.stage.removeLayer(this),this.invalidateSpatialQueryAccelerator())}get objects(){return this._objects}getObject(e){return ee(this._objects.get(e))}set pickable(e){this._pickable=e}get pickable(){return this._pickable&&this.visible}add(e){this._objects.set(e.id,e),e.layer=this,this.events.emit(`layerObjectAdded`,e),this._octree!=null&&this._objectsAdded.push(e)}remove(e){this._objects.delete(e.id)&&(this.events.emit(`layerObjectRemoved`,e),e.layer=null,this._octree!=null&&(s(this._objectsAdded,e)||this._octree.remove([e])))}addMany(e){for(let t of e)this._objects.set(t.id,t),t.layer=this;this.events.emit(`layerObjectsAdded`,e),this._octree!=null&&this._objectsAdded.push(...e)}removeMany(e){let t=[];for(let n of e)this._objects.delete(n.id)&&t.push(n);if(t.length!==0&&(this.events.emit(`layerObjectsRemoved`,t),t.forEach(e=>e.layer=null),this._octree!=null)){for(let e=0;e<t.length;)s(this._objectsAdded,t[e])?(t[e]=t[t.length-1],--t.length):++e;this._octree.remove(t)}}commit(){this.stage.commitLayer(this)}sync(){this.updatePolicy!==1&&this.stage.syncLayer(this.id)}notifyObjectBBChanged(e,t){this._octree!=null&&!this._objectsAdded.includes(e)&&this._octree.update(e,t)}getSpatialQueryAccelerator(){return this._octree==null&&this._objects.size>50?(this._octree=new bt(e=>e.boundingVolumeWorldSpace.sphere),this._octree.add(this._objects.values())):this._octree!=null&&this._objectsAdded.length>0&&(this._octree.add(this._objectsAdded),this._objectsAdded.length=0),this._octree}invalidateSpatialQueryAccelerator(){this._octree=l(this._octree),this._objectsAdded.length=0}get test(){}},Bt,Vt=class extends pe{static{Bt=this}constructor(e){super(e),this.type=`foggy`,this.fogStrength=.5}clone(){return new Bt({fogStrength:this.fogStrength})}get scattering(){return T(Bt.minScattering,Bt.maxScattering,this.fogStrength**3)}static{this.minScattering=3e-5}static{this.maxScattering=.005}};m([le({foggy:`foggy`}),ue({json:{write:{isRequired:!0}}})],Vt.prototype,`type`,void 0),m([ue({type:Number,nonNullable:!0,range:{min:0,max:1},json:{write:!0}})],Vt.prototype,`fogStrength`,void 0),Vt=Bt=m([M(`esri.views.3d.environment.FoggyWeather`)],Vt);var Ht=Vt,Ut=class extends st{constructor(){super(...arguments),this.hasFog=!1}};m([ot()],Ut.prototype,`hasFog`,void 0);var Wt=class extends Ut{constructor(){super(...arguments),this.hasEmissive=!1}};m([ot()],Wt.prototype,`hasEmissive`,void 0);function Gt(e,t,n){e.push([`olidColor`,new I(t,n,4,!0)])}function Kt(e,t=!1){return e<=1024?t?Array(e).fill(0):Array(e):new Float16Array(e)}function qt(e,t,n){let a=e.isGeographic&&t,{metersPerUnit:o}=e,s=0;return a?(o=1,s=r(n)):e.isGeographic?o=i(e).metersPerDegree:e.isWebMercator&&(s=me(n)),o*Math.max(.2,Math.cos(s))}var K={dash:[4,3],dot:[1,3],"long-dash":[8,3],"short-dash":[4,1],"short-dot":[1,1]},Jt={dash:K.dash,"dash-dot":[...K.dash,...K.dot],dot:K.dot,"long-dash":K[`long-dash`],"long-dash-dot":[...K[`long-dash`],...K.dot],"long-dash-dot-dot":[...K[`long-dash`],...K.dot,...K.dot],none:null,"short-dash":K[`short-dash`],"short-dash-dot":[...K[`short-dash`],...K[`short-dot`]],"short-dash-dot-dot":[...K[`short-dash`],...K[`short-dot`],...K[`short-dot`]],"short-dot":K[`short-dot`],solid:null},Yt=class{constructor(e,t,n){this.image=e,this.width=t,this.length=n,this.uuid=w()}};function Xt(e){return e!=null&&`image`in e}function Zt(e,t){return e==null?e:{pattern:e.slice(),pixelRatio:t}}function Qt(e){return{pattern:[e,e],pixelRatio:2}}function $t(e){switch(e?.type){case`style`:return en(e.style);case`template`:return tn(e.normalizedDashTemplate);case`image`:return new Yt(e.image,e.width,e.length);case void 0:case null:return null}return null}function en(e){return e==null?null:Zt(Jt[e],8)}function tn({dashTemplate:e,hidesLine:t}){return Zt(t||e.length===0?null:e,8)}function nn(e){switch(e?.type){case`style`:return e.style===`none`;case`template`:return e.normalizedDashTemplate.hidesLine;case`image`:case void 0:case null:return!1}return!1}function rn(e,t,n=null){let r=[],i=t.mapPositions,a=an(t,r),o=a.data,s=a.indices.length,c=Ce(s);return on(t,r,c),ln(t,r,c),sn(t,r,c),cn(t,r,a.indices,c),un(t,r,a.indices,c),dn(t,r),fn(t,r,a.indices,c),pn(e,t,r,o),n!=null&&Gt(r,n,c),new F(e,r,i)}function an(e,t){let{attributeData:{position:n},removeDuplicateStartEnd:r}=e,i=n.length/3,a=i>2&&mn(n)&&r,o=i-+!!a,s=Array(2*(o-1)),c=a?n.slice(0,-3):n,l=0;for(let e=0;e<o-1;e++)s[l++]=e,s[l++]=e+1;let u=new I(c,s,3,a);return t.push([`position`,u]),u}function on(e,t,n){if(e.attributeData.colorFeature!=null)return;let r=e.attributeData.color;t.push([`color`,new I(r??g,n,4)])}function sn(e,t,n){e.attributeData.normal&&t.push([`normal`,new I(e.attributeData.normal,n,3)])}function cn(e,t,n,r){let i=e.attributeData.colorFeature;i!=null&&(typeof i==`number`?t.push([`colorFeatureAttribute`,new I([i],r,1,!0)]):t.push([`colorFeatureAttribute`,new I(i,n,1,!0)]))}function ln(e,t,n){e.attributeData.sizeFeature??t.push([`size`,new I([e.attributeData.size??1],n,1,!0)])}function un(e,t,n,r){let i=e.attributeData.sizeFeature;i!=null&&(typeof i==`number`?t.push([`sizeFeatureAttribute`,new I([i],r,1,!0)]):t.push([`sizeFeatureAttribute`,new I(i,n,1,!0)]))}function dn(e,t){let{attributeData:{position:n,timeStamps:r}}=e;if(!r)return;let i=n.length/3,a=Array(2*(i-1)),o=0;for(let e=0;e<i-1;e++)a[o++]=e,a[o++]=e+1;t.push([`timeStamps`,new I(r,a,4,!0)])}function fn(e,t,n,r){let i=e.attributeData.opacityFeature;i!=null&&(typeof i==`number`?t.push([`opacityFeatureAttribute`,new I([i],r,1,!0)]):t.push([`opacityFeatureAttribute`,new I(i,n,1,!0)]))}function pn(e,{overlayInfo:n},r,a){let o=e.parameters;if(n==null||!hn(o)||o.stipplePattern==null)return;let{renderCoordsHelper:s,spatialReference:c}=n,l=c.isGeographic&&s.viewingMode===1,u=o.worldSized||Xt(o.stipplePattern);if(!u&&!l)return;let f=a;if(l){let e=t(a.length),n=i(c);for(let t=0;t<e.length;t+=3)d(a,t,e,t,n);f=e}let p=a.length/3,m=P(p+1),h=s.viewingMode===1,g=gn,_=_n,v=0,y=0,b=0;E(g,f[y++],f[y++]),y++,m[0]=0;for(let e=1;e<p+1;++e){e===p&&(y=0);let t=y;E(_,f[y++],f[y++]),y++;let n=(a[b+1]+a[t+1])/2,r=u?qt(c,h,n):1;v+=S(g,_)*r,m[e]=v,[g,_]=[_,g],b=t}r.push([`distanceToStart`,new I(m,r[0][1].indices,1,!0)])}function mn(e){let t=e.length;return e[0]===e[t-3]&&e[1]===e[t-2]&&e[2]===e[t-1]}function hn(e){return`stipplePattern`in e}var gn=b(),_n=b();function vn(e,t){let n=Kt(e.length*4),r=e[0],i=e[e.length-1];for(let a=0;a<e.length;a++)n[a*4]=e[a],n[a*4+1]=r,n[a*4+2]=i,n[a*4+3]=t+.5;return n}function yn(e,t){let n=e[t],r=e[t+1],i=e[t+2];return Math.sqrt(n*n+r*r+i*i)}function bn(e,t){let n=e[t],r=e[t+1],i=e[t+2],a=1/Math.sqrt(n*n+r*r+i*i);e[t]*=a,e[t+1]*=a,e[t+2]*=a}function xn(e,t,n){e[t]*=n,e[t+1]*=n,e[t+2]*=n}function Sn(e,t,n,r,i,a=t){i||=e,i[a]=e[t]+n[r],i[a+1]=e[t+1]+n[r+1],i[a+2]=e[t+2]+n[r+2]}function Cn(e){e.uniforms.add(new Be(`alignPixelEnabled`,e=>e.alignPixelEnabled)),e.code.add(R`vec4 alignToPixelCenter(vec4 clipCoord, vec2 widthHeight) {
if (!alignPixelEnabled)
return clipCoord;
vec2 xy = vec2(0.500123) + 0.5 * clipCoord.xy / clipCoord.w;
vec2 pixelSz = vec2(1.0) / widthHeight;
vec2 ij = (floor(xy * widthHeight) + vec2(0.5)) * pixelSz;
vec2 result = (ij * 2.0 - vec2(1.0)) * clipCoord.w;
return vec4(result, clipCoord.zw);
}`),e.code.add(R`vec4 alignToPixelOrigin(vec4 clipCoord, vec2 widthHeight) {
if (!alignPixelEnabled)
return clipCoord;
vec2 xy = vec2(0.5) + 0.5 * clipCoord.xy / clipCoord.w;
vec2 pixelSz = vec2(1.0) / widthHeight;
vec2 ij = floor((xy + 0.5 * pixelSz) * widthHeight) * pixelSz;
vec2 result = (ij * 2.0 - vec2(1.0)) * clipCoord.w;
return vec4(result, clipCoord.zw);
}`)}var wn=.5;function Tn(e,t){let n=e.vertex;e.include(Ae),e.attributes.add(`position`,`vec3`),e.vertex.inputs.add(`position`,()=>`position`),e.attributes.add(`normal`,`vec3`),t.hasVertexCenterOffset?e.attributes.add(`centerOffset`,`vec3`):n.constants.add(`centerOffset`,`vec3`,[0,0,0]),e.attributes.add(`groundDistance`,`float`),Le(n,t),Me(n,t),n.uniforms.add(We,new z(`polygonOffset`,e=>e.shaderPolygonOffset),new Fe(`aboveGround`,e=>e.camera.aboveGround?1:-1)),t.hasVerticalOffset&&De(n),n.code.add(R`struct ProjectHUDAux {
vec3 posModel;
vec3 posView;
vec3 vnormal;
float distanceToCamera;
float absCosAngle;
};`),n.code.add(R`float applyHUDViewDependentPolygonOffset(float pointGroundDistance, float absCosAngle, inout vec3 posView) {
float pointGroundSign = sign(pointGroundDistance);
if (pointGroundSign == 0.0) {
pointGroundSign = aboveGround;
}
float groundRelative = aboveGround * pointGroundSign;
if (polygonOffset > .0) {
float cosAlpha = clamp(absCosAngle, 0.01, 1.0);
float tanAlpha = sqrt(1.0 - cosAlpha * cosAlpha) / cosAlpha;
float factor = (1.0 - tanAlpha / viewport[2]);
if (groundRelative > 0.0) {
posView *= factor;
}
else {
posView /= factor;
}
}
return groundRelative;
}`),(!t.draped||t.hasVerticalOffset)&&n.uniforms.add(Ee),t.draped||(n.uniforms.add(new Fe(`hudPixelSizePerDistance`,e=>Math.tan(e.camera.fovY/2)/(e.camera.fullViewport[2]/2))),n.code.add(R`
      void applyHUDVerticalGroundOffset(vec3 normalModel, inout vec3 posModel, inout vec3 posView) {
        float distanceToCamera = length(posView);

        // Compute offset in world units for a half pixel shift
        float pixelOffset = distanceToCamera * hudPixelSizePerDistance * ${R.float(.5)};

        // Apply offset along normal in the direction away from the ground surface
        vec3 modelOffset = normalModel * aboveGround * pixelOffset;

        // Apply the same offset also on the view space position
        vec3 viewOffset = (viewNormal * vec4(modelOffset, 1.0)).xyz;

        posModel += modelOffset;
        posView += viewOffset;
      }
    `)),t.screenCenterOffsetUnitsEnabled&&tt(n),t.hasScreenSizePerspective&&Re(n),n.code.add(R`
    vec4 projectPositionHUD(out ProjectHUDAux aux) {
      float pointGroundDistance = groundDistance;
      aux.posModel = position;
      aux.posView = (view * vec4(aux.posModel, 1.0)).xyz;
      aux.vnormal = normal;
      ${t.draped?``:`applyHUDVerticalGroundOffset(aux.vnormal, aux.posModel, aux.posView);`}

      // Screen sized offset in world space, used for example for line callouts
      // Note: keep this implementation in sync with the CPU implementation, see
      //   - MaterialUtil.verticalOffsetAtDistance
      //   - HUDMaterial.applyVerticalOffsetTransformation

      aux.distanceToCamera = length(aux.posView);

      vec3 viewDirObjSpace = normalize(cameraPosition - aux.posModel);
      float cosAngle = dot(aux.vnormal, viewDirObjSpace);

      aux.absCosAngle = abs(cosAngle);

      ${t.hasScreenSizePerspective&&(t.hasVerticalOffset||t.screenCenterOffsetUnitsEnabled)?`vec3 perspectiveFactor = screenSizePerspectiveScaleFactor(aux.absCosAngle, aux.distanceToCamera, screenSizePerspectiveAlignment);`:``}

      ${t.hasVerticalOffset?t.hasScreenSizePerspective?`float verticalOffsetScreenHeight = applyScreenSizePerspectiveScaleFactorFloat(verticalOffset.x, perspectiveFactor);`:`float verticalOffsetScreenHeight = verticalOffset.x;`:``}

      ${t.hasVerticalOffset?R`
            float worldOffset = clamp(verticalOffsetScreenHeight * verticalOffset.y * aux.distanceToCamera, verticalOffset.z, verticalOffset.w);
            vec3 modelOffset = aux.vnormal * worldOffset;
            aux.posModel += modelOffset;
            vec3 viewOffset = (viewNormal * vec4(modelOffset, 1.0)).xyz;
            aux.posView += viewOffset;
            // Since we elevate the object, we need to take that into account
            // in the distance to ground
            pointGroundDistance += worldOffset;`:``}

      float groundRelative = applyHUDViewDependentPolygonOffset(pointGroundDistance, aux.absCosAngle, aux.posView);

      ${t.screenCenterOffsetUnitsEnabled?``:R`
            // Apply x/y in view space, but z in screen space (i.e. along posView direction)
            aux.posView += vec3(centerOffset.x, centerOffset.y, 0.0);

            // Same material all have same z != 0.0 condition so should not lead to
            // branch fragmentation and will save a normalization if it's not needed
            if (centerOffset.z != 0.0) {
              aux.posView -= normalize(aux.posView) * centerOffset.z;
            }
          `}

      vec4 posProj = proj * vec4(aux.posView, 1.0);

      ${t.screenCenterOffsetUnitsEnabled?t.hasScreenSizePerspective?`float centerOffsetY = applyScreenSizePerspectiveScaleFactorFloat(centerOffset.y, perspectiveFactor);`:`float centerOffsetY = centerOffset.y;`:``}

      ${t.screenCenterOffsetUnitsEnabled?`posProj.xy += vec2(centerOffset.x, centerOffsetY) * pixelRatio * 2.0 / viewport.zw * posProj.w;`:``}

      // constant part of polygon offset emulation
      posProj.z -= groundRelative * polygonOffset * posProj.w;
      return posProj;
    }
  `)}var En=R`vec4(0.0, 0.0, 2.0, 1.0)`,Dn=class extends lt{constructor(){super(...arguments),this.effect=0,this.fadeFactor=j(1)}};function On(e){let t=new pt;return t.include(Ye),t.outputs.add(`fragColor`,`vec4`,0),t.fragment.uniforms.add(new B(`colorTexture`,e=>e.color),new B(`emissionTexture`,e=>e.emission),new B(`focusArea`,e=>e.focusArea),new qe(`focusAreaEffectMode`,e=>e.effect),new z(`fadeFactor`,e=>e.fadeFactor.value)).constants.add(`EffectBright`,`int`,0).code.add(`float getLuminance(in vec4 color) { return color.r * 0.25 + color.g * 0.5 + color.b * 0.25; }`).main.add(`
      float mask = texture(focusArea, uv).r;
      
      if (focusAreaEffectMode == EffectBright) {
        vec4 color = texture(colorTexture, uv);
        float luminance = getLuminance(color);
        fragColor = mask > 0.0 ? color : mix(color, vec4(0.55 * luminance + 0.45), fadeFactor);
      } else {
        if(mask > 0.0) discard;
        fragColor = vec4(vec3(0.0), fadeFactor * 0.67);
      }
  `),e.hasEmissive&&(t.outputs.add(`fragEmission`,`vec4`,1),t.fragment.main.add(R`if (focusAreaEffectMode == EffectBright) {
vec4 color = texture(emissionTexture, uv);
float luminance = getLuminance(color);
fragEmission = mask > 0.0 ? color : mix(color, vec4(0.67 * luminance), fadeFactor);
} else
fragEmission = vec4(vec3(0.0), fadeFactor * 0.9);`)),t}var kn=Object.freeze(Object.defineProperty({__proto__:null,FocusAreaPassParameters:Dn,build:On},Symbol.toStringTag,{value:`Module`})),An=class extends wt{constructor(){super(...arguments),this.shader=new St(kn,()=>e(()=>import(`./FocusArea.glsl-DrW7IWCw.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41]),import.meta.url)),this.ignoreUnused=!0}initializePipeline(){return _t({colorWrite:gt,blending:yt})}};An=m([M(`esri.views.3d.webgl-engine.effects.focusArea.FocusAreaTechnique`)],An);var jn=class extends Ct{constructor(e){super({...e,view:e.focusAreasView.view}),this.consumes={required:[xt.FOCUSAREA,xt.FOCUSAREA_MASK]},this.produces=xt.FOCUSAREA,this._fadeDirection=0,this._configuration=new Wt,this._passParameters=new Dn}fadeOut(e){this.removeAllHandles(),this._startTime=null,this._fadeDirection=1,this.addHandles(de(()=>this._passParameters.fadeFactor.value,t=>{t===0&&(this.removeAllHandles(),e())})),this.requestRender(2)}precompile(){this._configuration.hasEmissive=this.bindParameters.emissions!==0,this.techniques.precompile(An,this._configuration)}render(e){let t=this.bindParameters;this._startTime??=this.view.stage?.renderer.renderContext.time;let n=this.view.qualitySettings.fadeDuration,r=n>0?Math.min(n,this.view.stage?.renderer.renderContext.time-this._startTime)/n:1,i=this.renderingContext,a=this.techniques.get(An,this._configuration),o=this.input,s=e.find(({name:e})=>e===xt.FOCUSAREA_MASK),c=this.focusAreasView.style===`bright`;this._passParameters.color=this._passParameters.emission=i.emptyTexture,this._passParameters.focusArea=s.getTexture(),this._passParameters.effect=Mn[this.focusAreasView.style],this._passParameters.fadeFactor.value=this._fadeDirection===0?r:1-r;let l=t.camera,u=l.fullViewport[2],d=l.fullViewport[3],f=c?this.fboCache.acquire(u,d,this.produces):o;if(c){if(this._passParameters.color=o.getTexture(),this._configuration.hasEmissive){this._passParameters.emission=o.getTexture(nt);let e=this._passParameters.emission?.descriptor.internalFormat===rt.RGBA16F?8:5;f.acquireColor(nt,e,`emissive`)}f.moveAttachments(o),i.bindFramebuffer(f.fbo),i.setClearColor(0,0,0,0),i.clear(16384)}else i.bindFramebuffer(f.fbo);return i.bindTechnique(a,t,this._passParameters),i.screen.draw(),r<1&&this.requestRender(2),f}};m([ue()],jn.prototype,`consumes`,void 0),m([ue()],jn.prototype,`produces`,void 0),m([ue({constructOnly:!0})],jn.prototype,`focusAreasView`,void 0),jn=m([M(`esri.views.3d.webgl-engine.effects.focusArea.FocusArea`)],jn);var Mn={bright:0,dark:1},Nn=e=>e?Mn[e]:0;function Pn(e){let t=new pt;t.include(Tn,e),t.vertex.include(Qe,e);let{output:n,hasOcclusionTexture:r,signedDistanceFieldEnabled:i,pixelSnappingEnabled:a,hasEmission:o,hasScreenSizePerspective:s,debugDrawLabelBorder:c,hasVVSize:l,hasVVColor:u,hasRotation:d,occludedFragmentFade:f,sampleSignedDistanceFieldTexelCenter:p,hasVertexColor:m,hasVertexSize:h,hasVertexRotation:g,hasVertexUVi:_}=e;t.include(Ae),t.include(Xe,e),t.include(ke,e),t.include(et,e);let{vertex:v,fragment:y}=t;y.include(Ze),y.code.add(R`
    vec4 applyFocusAreaStyle(vec4 color, int style) {
      const float factor = 0.46;
      const float factorBright = 0.32;

      if (style == ${R.int(0)}) {
        float luma = (color.r + color.g + color.b) / 3.0;
        float bright = luma * (1.0 - 0.6 * factorBright) + 0.6 * factorBright * color.a;
        float brightScaled = bright * factorBright;
        return vec4(brightScaled, brightScaled, brightScaled, color.a * factorBright);
      }

      float darkScaled = factor * factor;
      return vec4(color.rgb * darkScaled, color.a * factor);
    }
  `),t.varyings.add(`vcolor`,`vec4`),t.varyings.add(`vtc`,`vec2`),t.varyings.add(`vsize`,`vec2`);let b=n===10;v.uniforms.add(We,new He(`screenOffset`,(e,t)=>E(Ln,e.screenOffset[0]*2*t.camera.pixelRatio,e.screenOffset[1]*2*t.camera.pixelRatio)),new He(`anchorPosition`,e=>In(e)),new Je(`materialColor`,({color:e})=>e),new z(`materialRotation`,e=>e.rotation),new He(`materialSize`,e=>e.size),new B(`tex`,e=>e.texture)),tt(v),i&&(v.uniforms.add(new Je(`outlineColor`,e=>e.outlineColor)),y.uniforms.add(new Je(`outlineColor`,e=>Fn(e)?e.outlineColor:ae),new z(`outlineSize`,e=>Fn(e)?e.outlineSize:0))),a&&v.include(Cn),s&&(ze(v),Re(v)),c&&t.varyings.add(`debugBorderCoords`,`vec4`),t.attributes.add(`uv0`,`vec2`),_&&t.attributes.add(`uvi`,`vec4`),m&&t.attributes.add(`color`,`vec4`),h&&t.attributes.add(`size`,`vec2`),g&&t.attributes.add(`rotation`,`float`),(l||u)&&t.attributes.add(`featureAttribute`,`vec4`),v.main.add(R`
    ProjectHUDAux projectAux;
    vec4 posProj = projectPositionHUD(projectAux);
    forwardObjectAndLayerIdColor();

    if (rejectBySlice(projectAux.posModel)) {
      gl_Position = ${En};
      return;
    }

    vec2 vertexSize = materialSize${L(h,` * size`)};
    vec2 inputSize;
    ${L(s,R`
        inputSize = screenSizePerspectiveScaleVec2(vertexSize, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspective);
        vec2 screenOffsetScaled = screenSizePerspectiveScaleVec2(screenOffset, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspectiveAlignment);`,R`
        inputSize = vertexSize;
        vec2 screenOffsetScaled = screenOffset;`)}
    ${L(l,R`inputSize *= vvScale(featureAttribute).xx;`)}

    vec2 combinedSize = inputSize * pixelRatio;
    vec4 quadOffset = vec4(0.0);
  `);let x=R`
  ${L(_,R`
    vec2 texSize = vec2(textureSize(tex, 0));
    vec2 uv = mix(uvi.xy, uvi.zw, bvec2(uv0)) / texSize;
    `,R`
    vec2 uv = mix(vec2(0.), vec2(1.), bvec2(uv0));
    `)}

    quadOffset.xy = (uv0 - anchorPosition) * 2.0 * combinedSize;

    ${L(d,R`
        float angle = radians(materialRotation${L(g,` + rotation`)});
        float cosAngle = cos(angle);
        float sinAngle = sin(angle);
        mat2 rotate = mat2(cosAngle, -sinAngle, sinAngle,  cosAngle);

        quadOffset.xy = rotate * quadOffset.xy;
      `)}

    quadOffset.xy = (quadOffset.xy + screenOffsetScaled) / viewport.zw * posProj.w;
  `,S=a?i?R`posProj = alignToPixelOrigin(posProj, viewport.zw) + quadOffset;`:R`posProj += quadOffset;
if (inputSize.x == vertexSize.x) {
posProj = alignToPixelOrigin(posProj, viewport.zw);
}`:R`posProj += quadOffset;`;v.include(Ge),v.main.add(R`
    ${x}
    ${u?`vcolor = interpolateVVColor(featureAttribute.y) * materialColor;`:m?`vcolor = color * materialColor;`:`vcolor = materialColor;`}

    ${L(n===11,R`vcolor.a = 1.0;`)}

    bool alphaDiscard = vcolor.a < alphaCutoff;
    ${L(i,`alphaDiscard = alphaDiscard && outlineColor.a < alphaCutoff;`)}
    if (alphaDiscard) {
      // "early discard" if both symbol color (= fill) and outline color (if applicable) are transparent
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
      return;
    } else {
      ${S}
      gl_Position = posProj;
    }

    vtc = uv;

    ${L(c,R`debugBorderCoords = vec4(uv0, 1.5 / combinedSize);`)}
    vsize = inputSize;
  `);let C=at(n)&&e.hasFocusAreaStyle&&!e.draped;switch(y.uniforms.add(new B(`tex`,e=>e.texture)),C&&y.uniforms.add(new qe(`focusAreaStyle`,e=>Nn(e.focusAreaStyle))),f&&!b&&(y.include(Pe),y.uniforms.add(new Te(`depthMap`,e=>e.mainDepth),new z(`occludedOpacity`,e=>e.occludedFragmentOpacity?.value??1))),r&&y.uniforms.add(new Te(`texOcclusion`,e=>e.hudOcclusion?.attachment)),c?y.main.add(`
        float isBorder = float(any(lessThan(debugBorderCoords.xy, debugBorderCoords.zw)) || any(greaterThan(debugBorderCoords.xy, 1.0 - debugBorderCoords.zw)));
        // don't discard fragments on debug border
        float textureAlphaCutoff = isBorder > 0.0 ? 0.0 : alphaCutoff;
      `):y.main.add(`float textureAlphaCutoff = alphaCutoff;`),y.main.add(`vec2 samplePos = vtc;`),p&&y.main.add(R`float txSize = float(textureSize(tex, 0).x);
float texelSize = 1.0 / txSize;
vec2 scaleFactor = (vsize - txSize) * texelSize;
samplePos += (vec2(1.0, -1.0) * texelSize) * scaleFactor;`),i?y.main.add(R`
      vec4 fillPixelColor = vcolor;

      // Get distance in output units (i.e. pixels)

      float sdf = texture(tex, samplePos).r;
      float pixelDistance = sdf * vsize.x;

      // Create smooth transition from the icon into its outline
      float fillAlphaFactor = clamp(0.5 - pixelDistance, 0.0, 1.0);
      fillPixelColor.a *= fillAlphaFactor;

      if (outlineSize > 0.25) {
        vec4 outlinePixelColor = outlineColor;
        float clampedOutlineSize = min(outlineSize, 0.5*vsize.x);

        // Create smooth transition around outline
        float outlineAlphaFactor = clamp(0.5 - (abs(pixelDistance) - 0.5*clampedOutlineSize), 0.0, 1.0);
        outlinePixelColor.a *= outlineAlphaFactor;

        if (
          outlineAlphaFactor + fillAlphaFactor < textureAlphaCutoff ||
          fillPixelColor.a + outlinePixelColor.a < alphaCutoff
        ) {
          discard;
        }

        // perform un-premultiplied over operator (see https://en.wikipedia.org/wiki/Alpha_compositing#Description)
        float compositeAlpha = outlinePixelColor.a + fillPixelColor.a * (1.0 - outlinePixelColor.a);
        vec3 compositeColor = vec3(outlinePixelColor) * outlinePixelColor.a +
                              vec3(fillPixelColor) * fillPixelColor.a * (1.0 - outlinePixelColor.a);

        ${L(!b,R`fragColor = vec4(compositeColor, compositeAlpha);`)}
      } else {
        if (fillAlphaFactor < textureAlphaCutoff) {
          discard;
        }

        ${L(!b,R`fragColor = premultiplyAlpha(fillPixelColor);`)}
      }

      // visualize SDF:
      // fragColor = vec4(clamp(-pixelDistance/vsize.x*2.0, 0.0, 1.0), clamp(pixelDistance/vsize.x*2.0, 0.0, 1.0), 0.0, 1.0);
      `):y.main.add(R`
        vec4 texColor = texture(tex, samplePos, -0.5);
        if (texColor.a < textureAlphaCutoff) {
          discard;
        }
        ${L(!b,R`fragColor = texColor * premultiplyAlpha(vcolor);`)}
      `),f&&!b&&y.main.add(R`
        float zSample = -linearizeDepth(texelFetch(depthMap, ivec2(gl_FragCoord.xy), 0).x);
        float zFragment = -linearizeDepth(gl_FragCoord.z);
        if (zSample < ${R.float(1-zn)} * zFragment) {
          fragColor *= occludedOpacity;
        }
      `),r&&y.main.add(`fragColor *= texelFetch(texOcclusion, ivec2(gl_FragCoord.xy), 0).r;`),!b&&c&&y.main.add(`fragColor = mix(fragColor, vec4(1.0, 0.0, 1.0, 1.0), isBorder * 0.5);`),n===2&&y.main.add(R`if (fragColor.a < alphaCutoff) {
discard;
}`),C&&y.main.add(R`fragColor = applyFocusAreaStyle(fragColor, focusAreaStyle);`),at(n)&&o&&y.main.add(`fragEmission = vec4(0.0);`),n){case 1:y.main.add(`
        fragColor = vec4(fragColor.rgb * floatBlendOutputScale, fragColor.a);
        fragAlpha = fragColor.a * floatBlendOutputScale;
      `);break;case 2:y.main.add(`fragColor.rgb /= fragColor.a;`);break;case 11:y.main.add(`outputObjectAndLayerIdColor();`);break;case 10:t.include(Ne,e),y.main.add(`outputHighlight(false);`)}return t}function Fn(e){return e.outlineColor[3]>0&&e.outlineSize>0}function In(e){return e.textureIsSignedDistanceField?Rn(e.anchorPosition,e.distanceFieldBoundingBox,Ln):u(Ln,e.anchorPosition),Ln}var Ln=b();function Rn(e,t,n){E(n,e[0]*(t[2]-t[0])+t[0],e[1]*(t[3]-t[1])+t[1])}var zn=.08,Bn=Object.freeze(Object.defineProperty({__proto__:null,anchorPosition:In,build:Pn},Symbol.toStringTag,{value:`Module`})),Vn=class extends wt{constructor(t,n){super(t,n,ft(Hn).concat(ft(Un(n)))),this.shader=new St(Bn,()=>e(()=>import(`./HUDMaterial.glsl-E9LWLKZU.js`),__vite__mapDeps([42,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41]),import.meta.url)),this.ignoreUnused=!0,this.primitiveType=it.TRIANGLE_STRIP}initializePipeline(e){let{draped:t,output:n,depthTestEnabled:r}=e,i=ct(n),a=r&&!t&&!i&&n!==10;return _t({blending:Ie(n,!0),depthTest:r&&!t?{func:515}:null,depthWrite:a?vt:null,colorWrite:gt,polygonOffset:Ve(e)})}};Vn=m([M(`esri.views.3d.webgl-engine.shaders.HUDMaterialTechnique`)],Vn);var Hn=dt().vec2u8(`uv0`,{glNormalized:!0});function Un(e){let t=dt().vec3f(`position`).vec3f(`normal`).f32(`groundDistance`);return e.hasVertexCenterOffset&&(t=t.vec3f(`centerOffset`)),e.hasVertexColor&&(t=t.vec4u8(`color`,{glNormalized:!0})),e.hasVertexSize&&(t=t.vec2f(`size`)),e.hasVertexRotation&&(t=t.f32(`rotation`)),(e.hasVVColor||e.hasVVSize)&&(t=t.vec4f(`featureAttribute`)),e.hasVertexUVi&&(t=t.vec4i16(`uvi`)),Ke()?t.vec4u8(`olidColor`):t}function Wn(){return Kn??=Gn(),Kn}function Gn(){let e=new I([0,0,0,255,255,0,255,255],[0,1,2,3],2,!0);return new $e([[`uv0`,e]])}var Kn=null,qn=[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5],[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5]],Jn=[0,0,1,-1,0,0,1,0,0,0,-1,0,0,1,0,0,0,-1],Yn=[0,0,1,0,1,1,0,1],Xn=[0,1,2,2,3,0,4,0,3,3,7,4,1,5,6,6,2,1,1,0,4,4,5,1,3,2,6,6,7,3,5,4,7,7,6,5],Zn=Array(36);for(let e=0;e<6;e++)for(let t=0;t<6;t++)Zn[e*6+t]=e;var q=Array(36);for(let e=0;e<6;e++)q[e*6]=0,q[e*6+1]=1,q[e*6+2]=2,q[e*6+3]=2,q[e*6+4]=3,q[e*6+5]=0;function Qn(e,t){Array.isArray(t)||(t=[t,t,t]);let n=Array(24);for(let e=0;e<8;e++)n[e*3]=qn[e][0]*t[0],n[e*3+1]=qn[e][1]*t[1],n[e*3+2]=qn[e][2]*t[2];return new F(e,[[`position`,new I(n,Xn,3,!0)],[`normal`,new I(Jn,Zn,3)],[`uv0`,new I(Yn,q,2)]])}var $n=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,-.5,0],[0,.5,0]],er=[0,1,-1,1,1,0,0,1,1,-1,1,0,0,-1,-1,1,-1,0,0,-1,1,-1,-1,0],tr=[5,1,0,5,2,1,5,3,2,5,0,3,4,0,1,4,1,2,4,2,3,4,3,0],nr=[0,0,0,1,1,1,2,2,2,3,3,3,4,4,4,5,5,5,6,6,6,7,7,7];function rr(e,t){Array.isArray(t)||(t=[t,t,t]);let n=Array(18);for(let e=0;e<6;e++)n[e*3]=$n[e][0]*t[0],n[e*3+1]=$n[e][1]*t[1],n[e*3+2]=$n[e][2]*t[2];return new F(e,[[`position`,new I(n,tr,3,!0)],[`normal`,new I(er,nr,3)]])}var ir=V(-.5,0,-.5),ar=V(.5,0,-.5),or=V(0,0,.5),sr=V(0,.5,0),J=H(),Y=H(),X=H(),Z=H(),Q=H();a(J,ir,sr),a(Y,ir,ar),y(X,J,Y),A(X,X),a(J,ar,sr),a(Y,ar,or),y(Z,J,Y),A(Z,Z),a(J,or,sr),a(Y,or,ir),y(Q,J,Y),A(Q,Q);var cr=[ir,ar,or,sr],lr=[0,-1,0,X[0],X[1],X[2],Z[0],Z[1],Z[2],Q[0],Q[1],Q[2]],ur=[0,1,2,3,1,0,3,2,1,3,0,2],dr=[0,0,0,1,1,1,2,2,2,3,3,3];function fr(e,t){Array.isArray(t)||(t=[t,t,t]);let n=Array(12);for(let e=0;e<4;e++)n[e*3]=cr[e][0]*t[0],n[e*3+1]=cr[e][1]*t[1],n[e*3+2]=cr[e][2]*t[2];return new F(e,[[`position`,new I(n,ur,3,!0)],[`normal`,new I(lr,dr,3)]])}function pr(e,t,n,r,i={uv:!0}){let a=-Math.PI,o=Math.PI*2,s=-Math.PI/2,c=Math.PI,l=Math.max(3,Math.floor(n)),u=Math.max(2,Math.floor(r)),d=(l+1)*(u+1),f=P(d*3),p=P(d*3),m=P(d*2),h=[],g=0;for(let e=0;e<=u;e++){let n=[],r=e/u,i=s+r*c,d=Math.cos(i);for(let e=0;e<=l;e++){let s=e/l,c=a+s*o,u=Math.cos(c)*d,h=Math.sin(i),_=-Math.sin(c)*d;f[3*g]=u*t,f[3*g+1]=h*t,f[3*g+2]=_*t,p[3*g]=u,p[3*g+1]=h,p[3*g+2]=_,m[2*g]=s,m[2*g+1]=r,n.push(g),++g}h.push(n)}let _=[];for(let e=0;e<u;e++)for(let t=0;t<l;t++){let n=h[e][t],r=h[e][t+1],i=h[e+1][t+1],a=h[e+1][t];e===0?(_.push(n),_.push(i),_.push(a)):e===u-1?(_.push(n),_.push(r),_.push(i)):(_.push(n),_.push(r),_.push(i),_.push(i),_.push(a),_.push(n))}let v=[[`position`,new I(f,_,3,!0)],[`normal`,new I(p,_,3,!0)]];return i.uv&&v.push([`uv0`,new I(m,_,2,!0)]),i.offset&&(v[0][0]=`offset`,v.push([`position`,new I(Float64Array.from(i.offset),Ce(_.length),3,!0)])),new F(e,v)}function mr(e,t,n,r){let i=hr(t,n,r);return new F(e,i)}function hr(e,t,n){let r=e,i,a;if(n)i=[0,-1,0,1,0,0,0,0,1,-1,0,0,0,0,-1,0,1,0],a=[0,1,2,0,2,3,0,3,4,0,4,1,1,5,2,2,5,3,3,5,4,4,5,1];else{let e=r*(1+Math.sqrt(5))/2;i=[-r,e,0,r,e,0,-r,-e,0,r,-e,0,0,-r,e,0,r,e,0,-r,-e,0,r,-e,e,0,-r,e,0,r,-e,0,-r,-e,0,r],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1]}for(let t=0;t<i.length;t+=3)xn(i,t,e/yn(i,t));let o={};function s(t,n){t>n&&([t,n]=[n,t]);let r=t.toString()+`.`+n.toString();if(o[r])return o[r];let a=i.length;return i.length+=3,Sn(i,t*3,i,n*3,i,a),xn(i,a,e/yn(i,a)),a/=3,o[r]=a,a}for(let e=0;e<t;e++){let e=a.length,t=Array(e*4);for(let n=0;n<e;n+=3){let e=a[n],r=a[n+1],i=a[n+2],o=s(e,r),c=s(r,i),l=s(i,e),u=n*4;t[u]=e,t[u+1]=o,t[u+2]=l,t[u+3]=r,t[u+4]=c,t[u+5]=o,t[u+6]=i,t[u+7]=l,t[u+8]=c,t[u+9]=o,t[u+10]=c,t[u+11]=l}a=t,o={}}let c=Ue(i);for(let e=0;e<c.length;e+=3)bn(c,e);return[[`position`,new I(Ue(i),a,3,!0)],[`normal`,new I(c,a,3,!0)]]}function gr(e,{normal:t,position:n,color:r,rotation:i,size:a,centerOffset:o,groundDistance:s,uvi:l,featureAttribute:u,olidColor:d=null}={}){let p=n?v(n):c(),m=t?v(t):f(0,0,1),h=s==null?[1]:[s],g=Ce(1),_=[[`position`,new I(p,g,3,!0)],[`normal`,new I(m,g,3,!0)]],y=a!=null&&a.length===2?a:null;if(y&&_.push([`size`,new I(y,g,2)]),i!=null&&_.push([`rotation`,new I([i],g,1,!0)]),r){let e=[r[0],r[1],r[2],r.length>3?r[3]:255];_.push([`color`,new I(e,g,4,!0)])}if(l&&_.push([`uvi`,new I(l,g,l.length)]),o&&_.push([`centerOffset`,new I(o,g,3)]),_.push([`groundDistance`,new I(h,g,1)]),u){let e=[u[0],u[1],u[2],u[3]];_.push([`featureAttribute`,new I(e,g,4)])}return d!=null&&Gt(_,d,g),new F(e,_,null,void 0,Wn())}function _r(e,t,n,r,i=!0,a=!0){let o=0,s=t,c=e,l=V(0,o,0),u=V(0,o+c,0),d=V(0,-1,0),f=V(0,1,0);r&&(o=c,u=V(0,0,0),l=V(0,o,0),d=V(0,1,0),f=V(0,-1,0));let p=[u,l],m=[d,f],h=n+2,g=Math.sqrt(c*c+s*s);if(r)for(let e=n-1;e>=0;e--){let t=2*Math.PI/n*e,r=V(Math.cos(t)*s,o,Math.sin(t)*s);p.push(r);let i=V(c*Math.cos(t)/g,-s/g,c*Math.sin(t)/g);m.push(i)}else for(let e=0;e<n;e++){let t=2*Math.PI/n*e,r=V(Math.cos(t)*s,o,Math.sin(t)*s);p.push(r);let i=V(c*Math.cos(t)/g,s/g,c*Math.sin(t)/g);m.push(i)}let _=[],v=[];if(i){for(let e=3;e<p.length;e++)_.push(1),_.push(e-1),_.push(e),v.push(0),v.push(0),v.push(0);_.push(p.length-1),_.push(2),_.push(1),v.push(0),v.push(0),v.push(0)}if(a){for(let e=3;e<p.length;e++)_.push(e),_.push(e-1),_.push(0),v.push(e),v.push(e-1),v.push(1);_.push(0),_.push(2),_.push(p.length-1),v.push(1),v.push(2),v.push(m.length-1)}let y=P(h*3);for(let e=0;e<h;e++)y[e*3]=p[e][0],y[e*3+1]=p[e][1],y[e*3+2]=p[e][2];let b=P(h*3);for(let e=0;e<h;e++)b[e*3]=m[e][0],b[e*3+1]=m[e][1],b[e*3+2]=m[e][2];return[[`position`,new I(y,_,3,!0)],[`normal`,new I(b,v,3,!0)]]}function vr(e,t,n,r,i,a=!0,o=!0){return new F(e,_r(t,n,r,i,a,o))}function yr(e,t,n,r,i,a,o){let s=i?ht(i):V(1,0,0),c=a?ht(a):V(0,0,0);o??=!0;let l=H();A(l,s);let u=H();p(u,l,Math.abs(t));let d=H();p(d,u,-.5),D(d,d,c);let f=V(0,1,0);Math.abs(1-k(l,f))<.2&&ie(f,0,0,1);let m=H();y(m,l,f),A(m,m),y(f,m,l);let h=r*2+(o?2:0),g=r+(o?2:0),_=P(h*3),v=P(g*3),b=P(h*2),x=Array(r*3*(o?4:2)),S=Array(r*3*(o?4:2));o&&(_[(h-2)*3]=d[0],_[(h-2)*3+1]=d[1],_[(h-2)*3+2]=d[2],b[(h-2)*2]=0,b[(h-2)*2+1]=0,_[(h-1)*3]=_[(h-2)*3]+u[0],_[(h-1)*3+1]=_[(h-2)*3+1]+u[1],_[(h-1)*3+2]=_[(h-2)*3+2]+u[2],b[(h-1)*2]=1,b[(h-1)*2+1]=1,v[(g-2)*3]=-l[0],v[(g-2)*3+1]=-l[1],v[(g-2)*3+2]=-l[2],v[(g-1)*3]=l[0],v[(g-1)*3+1]=l[1],v[(g-1)*3+2]=l[2]);let C=(e,t,n)=>{x[e]=t,S[e]=n},w=0,T=H(),E=H();for(let e=0;e<r;e++){let t=2*Math.PI/r*e;p(T,f,Math.sin(t)),p(E,m,Math.cos(t)),D(T,T,E),v[e*3]=T[0],v[e*3+1]=T[1],v[e*3+2]=T[2],p(T,T,n),D(T,T,d),_[e*3]=T[0],_[e*3+1]=T[1],_[e*3+2]=T[2],b[e*2]=e/r,b[e*2+1]=0,_[(e+r)*3]=_[e*3]+u[0],_[(e+r)*3+1]=_[e*3+1]+u[1],_[(e+r)*3+2]=_[e*3+2]+u[2],b[(e+r)*2]=e/r,b[e*2+1]=1;let i=(e+1)%r;C(w++,e,e),C(w++,e+r,e),C(w++,i,i),C(w++,i,i),C(w++,e+r,e),C(w++,i+r,i)}if(o){for(let e=0;e<r;e++){let t=(e+1)%r;C(w++,h-2,g-2),C(w++,e,g-2),C(w++,t,g-2)}for(let e=0;e<r;e++){let t=(e+1)%r;C(w++,e+r,g-1),C(w++,h-1,g-1),C(w++,t+r,g-1)}}let O=[[`position`,new I(_,x,3,!0)],[`normal`,new I(v,S,3,!0)],[`uv0`,new I(b,x,2,!0)]];return new F(e,O)}function br(e,t,n,r,i,a){r||=10,i??=!0,ut(t.length>1);let o=[[0,0,0]],s=[],c=[];for(let e=0;e<r;e++){s.push([0,-e-1,-((e+1)%r)-1]);let t=e/r*2*Math.PI;c.push([Math.cos(t)*n,Math.sin(t)*n])}return xr(e,c,t,o,s,i,a)}function xr(e,t,r,i,o,s,l=V(0,0,0)){let u=t.length,d=P(r.length*u*3+(i.length*6||0)),f=P(r.length*u*3+(i?6:0)),m=[],h=[],g=0,_=0,v=c(),b=c(),x=c(),S=c(),C=c(),w=c(),T=c(),E=c(),O=c(),k=c(),ee=c(),te=c(),ne=c(),ae=ye();ie(O,0,1,0),a(b,r[1],r[0]),A(b,b),s?(D(E,r[0],l),A(x,E)):ie(x,0,0,1),Dr(b,x,O,O,C,x,Or),n(S,x),n(te,C);for(let e=0;e<i.length;e++)p(w,C,i[e][0]),p(E,x,i[e][2]),D(w,w,E),D(w,w,r[0]),d[g++]=w[0],d[g++]=w[1],d[g++]=w[2];f[_++]=-b[0],f[_++]=-b[1],f[_++]=-b[2];for(let e=0;e<o.length;e++)m.push(o[e][0]>0?o[e][0]:-o[e][0]-1+i.length),m.push(o[e][1]>0?o[e][1]:-o[e][1]-1+i.length),m.push(o[e][2]>0?o[e][2]:-o[e][2]-1+i.length),h.push(0),h.push(0),h.push(0);let j=i.length,oe=i.length-1;for(let e=0;e<r.length;e++){let i=!1;e>0&&(n(v,b),e<r.length-1?(a(b,r[e+1],r[e]),A(b,b)):i=!0,D(k,v,b),A(k,k),D(ee,r[e-1],S),xe(r[e],k,ae),be(ae,re(ee,v),E)?(a(E,E,r[e]),A(x,E),y(C,k,x),A(C,C)):Dr(k,S,te,O,C,x,Or),n(S,x),n(te,C)),s&&(D(E,r[e],l),A(ne,E));for(let n=0;n<u;n++)if(p(w,C,t[n][0]),p(E,x,t[n][1]),D(w,w,E),A(T,w),f[_++]=T[0],f[_++]=T[1],f[_++]=T[2],D(w,w,r[e]),d[g++]=w[0],d[g++]=w[1],d[g++]=w[2],!i){let e=(n+1)%u;m.push(j+n),m.push(j+u+n),m.push(j+e),m.push(j+e),m.push(j+u+n),m.push(j+u+e);for(let e=0;e<6;e++){let t=m.length-6;h.push(m[t+e]-oe)}}j+=u}let se=r[r.length-1];for(let e=0;e<i.length;e++)p(w,C,i[e][0]),p(E,x,i[e][1]),D(w,w,E),D(w,w,se),d[g++]=w[0],d[g++]=w[1],d[g++]=w[2];let ce=_/3;f[_++]=b[0],f[_++]=b[1],f[_++]=b[2];let M=j-u;for(let e=0;e<o.length;e++)m.push(o[e][0]>=0?j+o[e][0]:-o[e][0]-1+M),m.push(o[e][2]>=0?j+o[e][2]:-o[e][2]-1+M),m.push(o[e][1]>=0?j+o[e][1]:-o[e][1]-1+M),h.push(ce),h.push(ce),h.push(ce);let le=[[`position`,new I(d,m,3,!0)],[`normal`,new I(f,h,3,!0)]];return new F(e,le)}function Sr(e,n,r,i,a){let o=t(n.length*3),s=Array(2*(n.length-1)),c=0,l=0;for(let e=0;e<n.length;e++){for(let t=0;t<3;t++)o[c++]=n[e][t];e>0&&(s[l++]=e-1,s[l++]=e)}let u=[[`position`,new I(o,s,3,!0)]];if(r?.length===n.length&&r[0].length===3){let e=P(r.length*3),t=0;for(let i=0;i<n.length;i++)for(let n=0;n<3;n++)e[t++]=r[i][n];u.push([`normal`,new I(e,s,3,!0)])}if(i&&u.push([`color`,new I(i,we(i.length/4),4)]),a?.length===n.length){let e=vn(a,1);u.push([`timeStamps`,new I(e,s,4,!0)])}return new F(e,u,null)}function Cr(e,t,n,r,i,a=0){let o=Array(18),s=[[-n,a,i/2],[r,a,i/2],[0,t+a,i/2],[-n,a,-i/2],[r,a,-i/2],[0,t+a,-i/2]],c=[0,1,2,3,0,2,2,5,3,1,4,5,5,2,1,1,0,3,3,4,1,4,3,5];for(let e=0;e<6;e++)o[e*3]=s[e][0],o[e*3+1]=s[e][1],o[e*3+2]=s[e][2];return new F(e,[[`position`,new I(o,c,3,!0)]])}function wr(e,t){let n=e.getMutableAttribute(`position`).data;for(let e=0;e<n.length;e+=3){let r=n[e],i=n[e+1],a=n[e+2];ie($,r,i,a),C($,$,t),n[e]=$[0],n[e+1]=$[1],n[e+2]=$[2]}}function Tr(e,t=e){let n=e.attributes,r=n.get(`position`).data,i=n.get(`normal`).data;if(i){let e=t.getMutableAttribute(`normal`).data;for(let t=0;t<i.length;t+=3){let n=i[t+1];e[t+1]=-i[t+2],e[t+2]=n}}if(r){let e=t.getMutableAttribute(`position`).data;for(let t=0;t<r.length;t+=3){let n=r[t+1];e[t+1]=-r[t+2],e[t+2]=n}}}function Er(e,t,n,r,i){return Math.abs(k(t,e))>i?!1:(y(n,e,t),A(n,n),y(r,n,e),A(r,r),!0)}function Dr(e,t,n,r,i,a,o){return Er(e,t,i,a,o)||Er(e,n,i,a,o)||Er(e,r,i,a,o)}var Or=.99619469809,$=c();export{$t as A,En as C,rn as D,Cn as E,Ht as F,zt as I,It as L,Kt as M,Gt as N,Xt as O,Wt as P,Pt as R,On as S,Tn as T,Hn as _,pr as a,Pn as b,vr as c,fr as d,xr as f,Un as g,Sr as h,Cr as i,nn as j,Qt as k,mr as l,wr as m,Qn as n,gr as o,Dr as p,br as r,yr as s,Tr as t,rr as u,Vn as v,wn as w,Dn as x,In as y,Tt as z};