import{n as e}from"./compilerUtils-BcElJcpV.js";import{r as t}from"./arrayUtils-BvDLBaX5.js";import{d as n,g as r}from"./mathUtils-BvQ7QMTV.js";import"./string---BggvBR.js";import"./typedArrayUtil-BmIqNxIT.js";import{A as i}from"./promiseUtils-DlO_UEpg.js";import{O as a,R as o,n as s,o as c,t as l}from"./decorators-CwavPJ1l.js";import{r as u}from"./reactiveUtils-BHSlf745.js";import{r as d}from"./tslib.es6-B8mhy9sW.js";import{t as f}from"./Evented-DXlOfSue.js";import{n as p}from"./JSONSupport-B_j9hhgo.js";import{U as m}from"./units-Ycr7ye9B.js";import{o as h}from"./Point-D6LitCFl.js";import{T as g,a as _,b as v}from"./vec2-CnYsMZNX.js";import{d as y,r as b,s as x}from"./vec3f64-CPwFCDhV.js";import{C as S,D as C,F as w,N as T,_ as E,a as D,f as O,h as k,i as A,j,s as ee}from"./vec3-BT-JwC7A.js";import{r as te,t as ne}from"./mat4f64-DRspC8be.js";import{a as re}from"./DoubleArray-bM0kQklF.js";import{I as M,M as ie,c as ae,h as oe,i as se}from"./aaBoundingBox-D-s60KMm.js";import{i as ce}from"./projectBuffer-CYCqpOdg.js";import{D as le,w as ue,x as de}from"./mat4-DGovsvmj.js";import{t as fe}from"./signal-DTbBFgTJ.js";import{n as pe}from"./vec2f64-BcVcsG-0.js";import{r as me,t as he}from"./vec4f64-x33Hnpm_.js";import{S as ge,l as _e,n as ve}from"./plane-D8a-XZTq.js";import{i as ye}from"./mathUtils-BLLirazS.js";import{n as be}from"./sphere-D9a526k6.js";import{i as xe}from"./ray-B-n66h03.js";import{i as Se}from"./uuid-BM3Bo55Q.js";import{n as Ce,t as we}from"./Indices-vT7SZ5vZ.js";import{At as Te,Et as Ee,F as De,Ft as Oe,G as ke,H as Ae,It as je,L as Me,M as Ne,Nt as Pe,Ot as Fe,Q as Ie,R as Le,U as Re,V as ze,W as Be,Y as Ve,_t as He,at as Ue,bt as We,d as Ge,et as Ke,f as qe,ht as Je,kt as Ye,m as Xe,ot as N,p as Ze,q as Qe,rt as $e,tt as P,u as et,z as tt}from"./VertexColor.glsl-DczVydmt.js";import{c as nt,p as rt,s as it}from"./enums-CiGymfHQ.js";import{r as F}from"./orientedBoundingBox-CrOmxyRa.js";import{E as at,d as ot,r as st,w as ct}from"./getEmissions.glsl-CBPEnzSx.js";import{t as lt}from"./NoParameters-DkFljfyr.js";import{a as I,i as L,n as R,t as z}from"./Texture2DPassUniform-9Wk2XGUX.js";import{i as ut,n as dt,s as ft}from"./InterleavedLayout-CLkgr72d.js";import{a as pt,t as mt}from"./doublePrecisionUtils-BNRylcPr.js";import{n as B,r as ht,t as V}from"./vec3f32-Vn-k352F.js";import{o as gt,r as _t,s as vt,u as yt}from"./RenderingContext-DMqqN4yH.js";import{t as bt}from"./Octree--FWRxAH6.js";import{i as xt,n as St,r as Ct,t as wt}from"./ShaderTechnique-CPE9rEOU.js";function Tt(e){return Et.has(e)}var Et=new Set(`position.normal.normalCompressed.uv0.size.rotation.offset.perspectiveDivide.centerOffset.groundDistance.previousDelta.lineParameters.sizeFeatureAttribute.profileRight.profileUp.pathVertexInfo.profileRotation.pathRotationUp.pathMaxStretchDistance.featureAttribute.position.size.sizeFeatureAttribute.profileRight.profileUp.profileRotation.pathRotationUp.pathMaxStretchDistance`.split(`.`)),Dt=class{constructor(){this.box=ie(),this.sphere=new be}};function Ot(e,t,n){let r=ae(t,At),i=oe(t,jt);if(ue(n)){let t=E(kt,n[12],n[13],n[14]);C(H,r,t),C(U,i,t),M(e,H),M(e,U)}else if(O(H,r,n),M(e,H),!ee(r,i)){O(U,i,n),M(e,U);for(let t=0;t<3;++t)S(H,r),S(U,i),H[t]=i[t],U[t]=r[t],O(H,H,n),O(U,U,n),M(e,H),M(e,U)}}var kt=b(),H=b(),U=b(),At=b(),jt=b();function Mt(e,t){return e??=[],e.push(t),e}function Nt(e,t){if(e==null)return null;let n=e.filter(e=>e!==t);return n.length===0?null:n}function Pt(e,t,n,r,i){Ft[0]=e.get(t,0),Ft[1]=e.get(t,1),Ft[2]=e.get(t,2),mt(Ft,W,3),n.set(i,0,W[0]),r.set(i,0,W[1]),n.set(i,1,W[2]),r.set(i,1,W[3]),n.set(i,2,W[4]),r.set(i,2,W[5])}var Ft=b(),W=new Float32Array(6),It=class{constructor(e={}){this.id=o(),this.type=0,this._highlightIds=new Set,this._shaderTransformation=null,this._visible=!0,this.castShadow=e.castShadow??!0,this.usesVerticalDistanceToGround=e.usesVerticalDistanceToGround??!1,this.graphicUid=e.graphicUid,this.layerViewUid=e.layerViewUid,e.isElevationSource&&(this.lastValidElevationBB=ie()),this._geometries=e.geometries?Array.from(e.geometries):[]}dispose(){this._geometries.length=0}get layer(){return this._layer}set layer(e){ut(this._layer==null||e==null,`Object3D can only be added to a single Layer`),this._layer=e}addGeometry(e){e.visible=this._visible,this._geometries.push(e);for(let t of this._highlightIds)e.addHighlight(t);this._emit(`geometriesChanged`,{object:this,removed:[],added:[e]}),this._highlightIds.size&&this._emit(`highlightChanged`,this),this._invalidateBoundingVolume()}removeGeometry(e){let t=this._geometries.splice(e,1)[0];if(t){for(let e of this._highlightIds)t.removeHighlight(e);this._emit(`geometriesChanged`,{object:this,removed:[t],added:[]}),this._highlightIds.size&&this._emit(`highlightChanged`,this),this._invalidateBoundingVolume()}}removeAllGeometries(){for(;this._geometries.length>0;)this.removeGeometry(0)}replaceGeometries(e){let t=this._geometries,n=Array.from(e);for(let e of t)for(let t of this._highlightIds)e.removeHighlight(t);for(let e of n){e.visible=this._visible;for(let t of this._highlightIds)e.addHighlight(t)}this._geometries=n,this._invalidateBoundingVolume(),this._emit(`geometriesChanged`,{object:this,removed:t,added:n}),this._highlightIds.size&&this._emit(`highlightChanged`,this)}geometryVertexAttributeUpdated(e,t,n=!1){this._emit(`attributesChanged`,{object:this,geometry:e,attribute:t,sync:n}),Tt(t)&&this._invalidateBoundingVolume()}get visible(){return this._visible}set visible(e){if(this._visible!==e){this._visible=e;for(let e of this._geometries)e.visible=this._visible;this._emit(`visibilityChanged`,this)}}maskOccludee(){let e=new je;for(let t of this._geometries)t.occludees=Mt(t.occludees,e);return this._emit(`occlusionChanged`,this),e}removeOcclude(e){for(let t of this._geometries)t.occludees=Nt(t.occludees,e);this._emit(`occlusionChanged`,this)}highlight(e){let t=new Oe(e);for(let e of this._geometries)e.addHighlight(t);return this._emit(`highlightChanged`,this),this._highlightIds.add(t),t}removeHighlight(e){this._highlightIds.delete(e);for(let t of this._geometries)t.removeHighlight(e);this._emit(`highlightChanged`,this)}removeStateID(e){e.channel===0?this.removeHighlight(e):this.removeOcclude(e)}getCombinedStaticTransformation(e,t){return le(t,this.transformation,e.transformation)}getCombinedShaderTransformation(e,t=ne()){return le(t,this.effectiveTransformation,e.transformation)}get boundingVolumeWorldSpace(){return this._bvWorldSpace||(this._bvWorldSpace=new Dt,this._validateBoundingVolume(this._bvWorldSpace,0)),this._bvWorldSpace}get boundingVolumeObjectSpace(){return this._bvObjectSpace||(this._bvObjectSpace=new Dt,this._validateBoundingVolume(this._bvObjectSpace,1)),this._bvObjectSpace}_validateBoundingVolume(e,t){let n=t===1;for(let t of this._geometries){let r=t.boundingInfo;r&&Ot(e.box,r.box,n?t.transformation:this.getCombinedShaderTransformation(t))}se(e.box,e.sphere.center);for(let t of this._geometries){let r=t.boundingInfo;if(r==null)continue;let i=n?t.transformation:this.getCombinedShaderTransformation(t),a=ye(i);O(Lt,r.sphere.center,i);let o=w(Lt,e.sphere.center),s=r.sphere.radius*a;e.sphere.radius=Math.max(e.sphere.radius,o+s)}}_invalidateBoundingVolume(){let e=this._bvWorldSpace?.sphere;this._bvObjectSpace=this._bvWorldSpace=void 0,this.layer&&e&&this.layer.notifyObjectBBChanged(this,e)}_emit(e,t){this.layer?.events.emit(e,t)}get geometries(){return this._geometries}get transformation(){return this._transformation??te}set transformation(e){this._transformation=de(this._transformation??ne(),e),this._invalidateBoundingVolume(),this._emit(`transformationChanged`,this)}get shaderTransformation(){return this._shaderTransformation}set shaderTransformation(e){this._shaderTransformation=e?de(this._shaderTransformation??ne(),e):null,this._invalidateBoundingVolume(),this._emit(`shaderTransformationChanged`,this)}get effectiveTransformation(){return this.shaderTransformation??this.transformation}get test(){}},Lt=b(),Rt=[`layerObjectAdded`,`layerObjectRemoved`,`layerObjectsAdded`,`layerObjectsRemoved`,`transformationChanged`,`shaderTransformationChanged`,`visibilityChanged`,`occlusionChanged`,`highlightChanged`,`geometriesChanged`,`attributesChanged`],zt=class{constructor(e,t,n=``){this.stage=e,this.apiLayerViewUid=n,this.id=o(),this.events=new f,this.visible=!0,this.sliceable=!1,this._objectsAdded=[],this._handles=new a,this._objects=new Map,this._pickable=!0,this.visible=t?.visible??!0,this._pickable=t?.pickable??!0,this.updatePolicy=t?.updatePolicy??0,e.addLayer(this);for(let t of Rt)this._handles.add(this.events.on(t,n=>e.handleEvent(t,n)))}destroy(){this._handles.size&&(this._handles.destroy(),this.stage.removeLayer(this),this.invalidateSpatialQueryAccelerator())}get objects(){return this._objects}getObject(t){return e(this._objects.get(t))}set pickable(e){this._pickable=e}get pickable(){return this._pickable&&this.visible}add(e){this._objects.set(e.id,e),e.layer=this,this.events.emit(`layerObjectAdded`,e),this._octree!=null&&this._objectsAdded.push(e)}remove(e){this._objects.delete(e.id)&&(this.events.emit(`layerObjectRemoved`,e),e.layer=null,this._octree!=null&&(t(this._objectsAdded,e)||this._octree.remove([e])))}addMany(e){for(let t of e)this._objects.set(t.id,t),t.layer=this;this.events.emit(`layerObjectsAdded`,e),this._octree!=null&&this._objectsAdded.push(...e)}removeMany(e){let n=[];for(let t of e)this._objects.delete(t.id)&&n.push(t);if(n.length!==0&&(this.events.emit(`layerObjectsRemoved`,n),n.forEach(e=>e.layer=null),this._octree!=null)){for(let e=0;e<n.length;)t(this._objectsAdded,n[e])?(n[e]=n[n.length-1],--n.length):++e;this._octree.remove(n)}}commit(){this.stage.commitLayer(this)}sync(){this.updatePolicy!==1&&this.stage.syncLayer(this.id)}notifyObjectBBChanged(e,t){this._octree!=null&&!this._objectsAdded.includes(e)&&this._octree.update(e,t)}getSpatialQueryAccelerator(){return this._octree==null&&this._objects.size>50?(this._octree=new bt(e=>e.boundingVolumeWorldSpace.sphere),this._octree.add(this._objects.values())):this._octree!=null&&this._objectsAdded.length>0&&(this._octree.add(this._objectsAdded),this._objectsAdded.length=0),this._octree}invalidateSpatialQueryAccelerator(){this._octree=i(this._octree),this._objectsAdded.length=0}get test(){}},G,Bt=class extends p{static{G=this}constructor(e){super(e),this.type=`foggy`,this.fogStrength=.5}clone(){return new G({fogStrength:this.fogStrength})}get scattering(){return r(G.minScattering,G.maxScattering,this.fogStrength**3)}static{this.minScattering=3e-5}static{this.maxScattering=.005}};d([c({foggy:`foggy`}),l({json:{write:{isRequired:!0}}})],Bt.prototype,`type`,void 0),d([l({type:Number,nonNullable:!0,range:{min:0,max:1},json:{write:!0}})],Bt.prototype,`fogStrength`,void 0),Bt=G=d([s(`esri.views.3d.environment.FoggyWeather`)],Bt);var Vt=Bt,Ht=class extends st{constructor(){super(...arguments),this.hasFog=!1}};d([ot()],Ht.prototype,`hasFog`,void 0);var Ut=class extends Ht{constructor(){super(...arguments),this.hasEmissive=!1}};d([ot()],Ut.prototype,`hasEmissive`,void 0);function Wt(e,t,n){e.push([`olidColor`,new F(t,n,4,!0)])}function Gt(e,t=!1){return e<=1024?t?Array(e).fill(0):Array(e):new Float16Array(e)}function Kt(e,t,r){let i=e.isGeographic&&t,{metersPerUnit:a}=e,o=0;return i?(a=1,o=n(r)):e.isGeographic?a=m(e).metersPerDegree:e.isWebMercator&&(o=h(r)),a*Math.max(.2,Math.cos(o))}var K={dash:[4,3],dot:[1,3],"long-dash":[8,3],"short-dash":[4,1],"short-dot":[1,1]},qt={dash:K.dash,"dash-dot":[...K.dash,...K.dot],dot:K.dot,"long-dash":K[`long-dash`],"long-dash-dot":[...K[`long-dash`],...K.dot],"long-dash-dot-dot":[...K[`long-dash`],...K.dot,...K.dot],none:null,"short-dash":K[`short-dash`],"short-dash-dot":[...K[`short-dash`],...K[`short-dot`]],"short-dash-dot-dot":[...K[`short-dash`],...K[`short-dot`],...K[`short-dot`]],"short-dot":K[`short-dot`],solid:null},Jt=class{constructor(e,t,n){this.image=e,this.width=t,this.length=n,this.uuid=Se()}};function Yt(e){return e!=null&&`image`in e}function Xt(e,t){return e==null?e:{pattern:e.slice(),pixelRatio:t}}function Zt(e){return{pattern:[e,e],pixelRatio:2}}function Qt(e){switch(e?.type){case`style`:return $t(e.style);case`template`:return en(e.normalizedDashTemplate);case`image`:return new Jt(e.image,e.width,e.length);case void 0:case null:return null}return null}function $t(e){return e==null?null:Xt(qt[e],8)}function en({dashTemplate:e,hidesLine:t}){return Xt(t||e.length===0?null:e,8)}function tn(e){switch(e?.type){case`style`:return e.style===`none`;case`template`:return e.normalizedDashTemplate.hidesLine;case`image`:case void 0:case null:return!1}return!1}function nn(e,t,n=null){let r=[],i=t.mapPositions,a=rn(t,r),o=a.data,s=a.indices.length,c=Ce(s);return an(t,r,c),cn(t,r,c),on(t,r,c),sn(t,r,a.indices,c),ln(t,r,a.indices,c),un(t,r),dn(t,r,a.indices,c),fn(e,t,r,o),n!=null&&Wt(r,n,c),new P(e,r,i)}function rn(e,t){let{attributeData:{position:n},removeDuplicateStartEnd:r}=e,i=n.length/3,a=i>2&&pn(n)&&r,o=i-+!!a,s=Array(2*(o-1)),c=a?n.slice(0,-3):n,l=0;for(let e=0;e<o-1;e++)s[l++]=e,s[l++]=e+1;let u=new F(c,s,3,a);return t.push([`position`,u]),u}function an(e,t,n){if(e.attributeData.colorFeature!=null)return;let r=e.attributeData.color;t.push([`color`,new F(r??me,n,4)])}function on(e,t,n){e.attributeData.normal&&t.push([`normal`,new F(e.attributeData.normal,n,3)])}function sn(e,t,n,r){let i=e.attributeData.colorFeature;i!=null&&(typeof i==`number`?t.push([`colorFeatureAttribute`,new F([i],r,1,!0)]):t.push([`colorFeatureAttribute`,new F(i,n,1,!0)]))}function cn(e,t,n){e.attributeData.sizeFeature??t.push([`size`,new F([e.attributeData.size??1],n,1,!0)])}function ln(e,t,n,r){let i=e.attributeData.sizeFeature;i!=null&&(typeof i==`number`?t.push([`sizeFeatureAttribute`,new F([i],r,1,!0)]):t.push([`sizeFeatureAttribute`,new F(i,n,1,!0)]))}function un(e,t){let{attributeData:{position:n,timeStamps:r}}=e;if(!r)return;let i=n.length/3,a=Array(2*(i-1)),o=0;for(let e=0;e<i-1;e++)a[o++]=e,a[o++]=e+1;t.push([`timeStamps`,new F(r,a,4,!0)])}function dn(e,t,n,r){let i=e.attributeData.opacityFeature;i!=null&&(typeof i==`number`?t.push([`opacityFeatureAttribute`,new F([i],r,1,!0)]):t.push([`opacityFeatureAttribute`,new F(i,n,1,!0)]))}function fn(e,{overlayInfo:t},n,r){let i=e.parameters;if(t==null||!mn(i)||i.stipplePattern==null)return;let{renderCoordsHelper:a,spatialReference:o}=t,s=o.isGeographic&&a.viewingMode===1,c=i.worldSized||Yt(i.stipplePattern);if(!c&&!s)return;let l=r;if(s){let e=re(r.length),t=m(o);for(let n=0;n<e.length;n+=3)ce(r,n,e,n,t);l=e}let u=r.length/3,d=N(u+1),f=a.viewingMode===1,p=hn,h=gn,g=0,y=0,b=0;v(p,l[y++],l[y++]),y++,d[0]=0;for(let e=1;e<u+1;++e){e===u&&(y=0);let t=y;v(h,l[y++],l[y++]),y++;let n=(r[b+1]+r[t+1])/2,i=c?Kt(o,f,n):1;g+=_(p,h)*i,d[e]=g,[p,h]=[h,p],b=t}n.push([`distanceToStart`,new F(d,n[0][1].indices,1,!0)])}function pn(e){let t=e.length;return e[0]===e[t-3]&&e[1]===e[t-2]&&e[2]===e[t-1]}function mn(e){return`stipplePattern`in e}var hn=pe(),gn=pe();function _n(e,t){let n=Gt(e.length*4),r=e[0],i=e[e.length-1];for(let a=0;a<e.length;a++)n[a*4]=e[a],n[a*4+1]=r,n[a*4+2]=i,n[a*4+3]=t+.5;return n}function vn(e,t){let n=e[t],r=e[t+1],i=e[t+2];return Math.sqrt(n*n+r*r+i*i)}function yn(e,t){let n=e[t],r=e[t+1],i=e[t+2],a=1/Math.sqrt(n*n+r*r+i*i);e[t]*=a,e[t+1]*=a,e[t+2]*=a}function bn(e,t,n){e[t]*=n,e[t+1]*=n,e[t+2]*=n}function xn(e,t,n,r,i,a=t){i||=e,i[a]=e[t]+n[r],i[a+1]=e[t+1]+n[r+1],i[a+2]=e[t+2]+n[r+2]}function Sn(e){e.uniforms.add(new Be(`alignPixelEnabled`,e=>e.alignPixelEnabled)),e.code.add(L`vec4 alignToPixelCenter(vec4 clipCoord, vec2 widthHeight) {
if (!alignPixelEnabled)
return clipCoord;
vec2 xy = vec2(0.500123) + 0.5 * clipCoord.xy / clipCoord.w;
vec2 pixelSz = vec2(1.0) / widthHeight;
vec2 ij = (floor(xy * widthHeight) + vec2(0.5)) * pixelSz;
vec2 result = (ij * 2.0 - vec2(1.0)) * clipCoord.w;
return vec4(result, clipCoord.zw);
}`),e.code.add(L`vec4 alignToPixelOrigin(vec4 clipCoord, vec2 widthHeight) {
if (!alignPixelEnabled)
return clipCoord;
vec2 xy = vec2(0.5) + 0.5 * clipCoord.xy / clipCoord.w;
vec2 pixelSz = vec2(1.0) / widthHeight;
vec2 ij = floor((xy + 0.5 * pixelSz) * widthHeight) * pixelSz;
vec2 result = (ij * 2.0 - vec2(1.0)) * clipCoord.w;
return vec4(result, clipCoord.zw);
}`)}var Cn=.5;function wn(e,t){let n=e.vertex;e.include(Ae),e.attributes.add(`position`,`vec3`),e.vertex.inputs.add(`position`,()=>`position`),e.attributes.add(`normal`,`vec3`),t.hasVertexCenterOffset?e.attributes.add(`centerOffset`,`vec3`):n.constants.add(`centerOffset`,`vec3`,[0,0,0]),e.attributes.add(`groundDistance`,`float`),Le(n,t),Me(n,t),n.uniforms.add(We,new R(`polygonOffset`,e=>e.shaderPolygonOffset),new Fe(`aboveGround`,e=>e.camera.aboveGround?1:-1)),t.hasVerticalOffset&&De(n),n.code.add(L`struct ProjectHUDAux {
vec3 posModel;
vec3 posView;
vec3 vnormal;
float distanceToCamera;
float absCosAngle;
};`),n.code.add(L`float applyHUDViewDependentPolygonOffset(float pointGroundDistance, float absCosAngle, inout vec3 posView) {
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
}`),(!t.draped||t.hasVerticalOffset)&&n.uniforms.add(Ee),t.draped||(n.uniforms.add(new Fe(`hudPixelSizePerDistance`,e=>Math.tan(e.camera.fovY/2)/(e.camera.fullViewport[2]/2))),n.code.add(L`
      void applyHUDVerticalGroundOffset(vec3 normalModel, inout vec3 posModel, inout vec3 posView) {
        float distanceToCamera = length(posView);

        // Compute offset in world units for a half pixel shift
        float pixelOffset = distanceToCamera * hudPixelSizePerDistance * ${L.float(.5)};

        // Apply offset along normal in the direction away from the ground surface
        vec3 modelOffset = normalModel * aboveGround * pixelOffset;

        // Apply the same offset also on the view space position
        vec3 viewOffset = (viewNormal * vec4(modelOffset, 1.0)).xyz;

        posModel += modelOffset;
        posView += viewOffset;
      }
    `)),t.screenCenterOffsetUnitsEnabled&&tt(n),t.hasScreenSizePerspective&&Re(n),n.code.add(L`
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

      ${t.hasVerticalOffset?L`
            float worldOffset = clamp(verticalOffsetScreenHeight * verticalOffset.y * aux.distanceToCamera, verticalOffset.z, verticalOffset.w);
            vec3 modelOffset = aux.vnormal * worldOffset;
            aux.posModel += modelOffset;
            vec3 viewOffset = (viewNormal * vec4(modelOffset, 1.0)).xyz;
            aux.posView += viewOffset;
            // Since we elevate the object, we need to take that into account
            // in the distance to ground
            pointGroundDistance += worldOffset;`:``}

      float groundRelative = applyHUDViewDependentPolygonOffset(pointGroundDistance, aux.absCosAngle, aux.posView);

      ${t.screenCenterOffsetUnitsEnabled?``:L`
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
  `)}var Tn=L`vec4(0.0, 0.0, 2.0, 1.0)`,En=class extends lt{constructor(){super(...arguments),this.effect=0,this.fadeFactor=fe(1)}};function Dn(e){let t=new pt;return t.include(Ye),t.outputs.add(`fragColor`,`vec4`,0),t.fragment.uniforms.add(new z(`colorTexture`,e=>e.color),new z(`emissionTexture`,e=>e.emission),new z(`focusArea`,e=>e.focusArea),new qe(`focusAreaEffectMode`,e=>e.effect),new R(`fadeFactor`,e=>e.fadeFactor.value)).constants.add(`EffectBright`,`int`,0).code.add(`float getLuminance(in vec4 color) { return color.r * 0.25 + color.g * 0.5 + color.b * 0.25; }`).main.add(`
      float mask = texture(focusArea, uv).r;
      
      if (focusAreaEffectMode == EffectBright) {
        vec4 color = texture(colorTexture, uv);
        float luminance = getLuminance(color);
        fragColor = mask > 0.0 ? color : mix(color, vec4(0.55 * luminance + 0.45), fadeFactor);
      } else {
        if(mask > 0.0) discard;
        fragColor = vec4(vec3(0.0), fadeFactor * 0.67);
      }
  `),e.hasEmissive&&(t.outputs.add(`fragEmission`,`vec4`,1),t.fragment.main.add(L`if (focusAreaEffectMode == EffectBright) {
vec4 color = texture(emissionTexture, uv);
float luminance = getLuminance(color);
fragEmission = mask > 0.0 ? color : mix(color, vec4(0.67 * luminance), fadeFactor);
} else
fragEmission = vec4(vec3(0.0), fadeFactor * 0.9);`)),t}var On=Object.freeze(Object.defineProperty({__proto__:null,FocusAreaPassParameters:En,build:Dn},Symbol.toStringTag,{value:`Module`})),kn=class extends wt{constructor(){super(...arguments),this.shader=new St(On,()=>import(`./FocusArea.glsl-D45Jj_RK.js`)),this.ignoreUnused=!0}initializePipeline(){return _t({colorWrite:gt,blending:yt})}};kn=d([s(`esri.views.3d.webgl-engine.effects.focusArea.FocusAreaTechnique`)],kn);var An=class extends Ct{constructor(e){super({...e,view:e.focusAreasView.view}),this.consumes={required:[xt.FOCUSAREA,xt.FOCUSAREA_MASK]},this.produces=xt.FOCUSAREA,this._fadeDirection=0,this._configuration=new Ut,this._passParameters=new En}fadeOut(e){this.removeAllHandles(),this._startTime=null,this._fadeDirection=1,this.addHandles(u(()=>this._passParameters.fadeFactor.value,t=>{t===0&&(this.removeAllHandles(),e())})),this.requestRender(2)}precompile(){this._configuration.hasEmissive=this.bindParameters.emissions!==0,this.techniques.precompile(kn,this._configuration)}render(e){let t=this.bindParameters;this._startTime??=this.view.stage?.renderer.renderContext.time;let n=this.view.qualitySettings.fadeDuration,r=n>0?Math.min(n,this.view.stage?.renderer.renderContext.time-this._startTime)/n:1,i=this.renderingContext,a=this.techniques.get(kn,this._configuration),o=this.input,s=e.find(({name:e})=>e===xt.FOCUSAREA_MASK),c=this.focusAreasView.style===`bright`;this._passParameters.color=this._passParameters.emission=i.emptyTexture,this._passParameters.focusArea=s.getTexture(),this._passParameters.effect=jn[this.focusAreasView.style],this._passParameters.fadeFactor.value=this._fadeDirection===0?r:1-r;let l=t.camera,u=l.fullViewport[2],d=l.fullViewport[3],f=c?this.fboCache.acquire(u,d,this.produces):o;if(c){if(this._passParameters.color=o.getTexture(),this._configuration.hasEmissive){this._passParameters.emission=o.getTexture(nt);let e=this._passParameters.emission?.descriptor.internalFormat===rt.RGBA16F?8:5;f.acquireColor(nt,e,`emissive`)}f.moveAttachments(o),i.bindFramebuffer(f.fbo),i.setClearColor(0,0,0,0),i.clear(16384)}else i.bindFramebuffer(f.fbo);return i.bindTechnique(a,t,this._passParameters),i.screen.draw(),r<1&&this.requestRender(2),f}};d([l()],An.prototype,`consumes`,void 0),d([l()],An.prototype,`produces`,void 0),d([l({constructOnly:!0})],An.prototype,`focusAreasView`,void 0),An=d([s(`esri.views.3d.webgl-engine.effects.focusArea.FocusArea`)],An);var jn={bright:0,dark:1},Mn=e=>e?jn[e]:0;function Nn(e){let t=new pt;t.include(wn,e),t.vertex.include(Qe,e);let{output:n,hasOcclusionTexture:r,signedDistanceFieldEnabled:i,pixelSnappingEnabled:a,hasEmission:o,hasScreenSizePerspective:s,debugDrawLabelBorder:c,hasVVSize:l,hasVVColor:u,hasRotation:d,occludedFragmentFade:f,sampleSignedDistanceFieldTexelCenter:p,hasVertexColor:m,hasVertexSize:h,hasVertexRotation:g,hasVertexUVi:_}=e;t.include(Ae),t.include(Xe,e),t.include(ke,e),t.include(et,e);let{vertex:y,fragment:b}=t;b.include(Ze),b.code.add(L`
    vec4 applyFocusAreaStyle(vec4 color, int style) {
      const float factor = 0.46;
      const float factorBright = 0.32;

      if (style == ${L.int(0)}) {
        float luma = (color.r + color.g + color.b) / 3.0;
        float bright = luma * (1.0 - 0.6 * factorBright) + 0.6 * factorBright * color.a;
        float brightScaled = bright * factorBright;
        return vec4(brightScaled, brightScaled, brightScaled, color.a * factorBright);
      }

      float darkScaled = factor * factor;
      return vec4(color.rgb * darkScaled, color.a * factor);
    }
  `),t.varyings.add(`vcolor`,`vec4`),t.varyings.add(`vtc`,`vec2`),t.varyings.add(`vsize`,`vec2`);let x=n===10;y.uniforms.add(We,new He(`screenOffset`,(e,t)=>v(In,e.screenOffset[0]*2*t.camera.pixelRatio,e.screenOffset[1]*2*t.camera.pixelRatio)),new He(`anchorPosition`,e=>Fn(e)),new Je(`materialColor`,({color:e})=>e),new R(`materialRotation`,e=>e.rotation),new He(`materialSize`,e=>e.size),new z(`tex`,e=>e.texture)),tt(y),i&&(y.uniforms.add(new Je(`outlineColor`,e=>e.outlineColor)),b.uniforms.add(new Je(`outlineColor`,e=>Pn(e)?e.outlineColor:he),new R(`outlineSize`,e=>Pn(e)?e.outlineSize:0))),a&&y.include(Sn),s&&(ze(y),Re(y)),c&&t.varyings.add(`debugBorderCoords`,`vec4`),t.attributes.add(`uv0`,`vec2`),_&&t.attributes.add(`uvi`,`vec4`),m&&t.attributes.add(`color`,`vec4`),h&&t.attributes.add(`size`,`vec2`),g&&t.attributes.add(`rotation`,`float`),(l||u)&&t.attributes.add(`featureAttribute`,`vec4`),y.main.add(L`
    ProjectHUDAux projectAux;
    vec4 posProj = projectPositionHUD(projectAux);
    forwardObjectAndLayerIdColor();

    if (rejectBySlice(projectAux.posModel)) {
      gl_Position = ${Tn};
      return;
    }

    vec2 vertexSize = materialSize${I(h,` * size`)};
    vec2 inputSize;
    ${I(s,L`
        inputSize = screenSizePerspectiveScaleVec2(vertexSize, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspective);
        vec2 screenOffsetScaled = screenSizePerspectiveScaleVec2(screenOffset, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspectiveAlignment);`,L`
        inputSize = vertexSize;
        vec2 screenOffsetScaled = screenOffset;`)}
    ${I(l,L`inputSize *= vvScale(featureAttribute).xx;`)}

    vec2 combinedSize = inputSize * pixelRatio;
    vec4 quadOffset = vec4(0.0);
  `);let S=L`
  ${I(_,L`
    vec2 texSize = vec2(textureSize(tex, 0));
    vec2 uv = mix(uvi.xy, uvi.zw, bvec2(uv0)) / texSize;
    `,L`
    vec2 uv = mix(vec2(0.), vec2(1.), bvec2(uv0));
    `)}

    quadOffset.xy = (uv0 - anchorPosition) * 2.0 * combinedSize;

    ${I(d,L`
        float angle = radians(materialRotation${I(g,` + rotation`)});
        float cosAngle = cos(angle);
        float sinAngle = sin(angle);
        mat2 rotate = mat2(cosAngle, -sinAngle, sinAngle,  cosAngle);

        quadOffset.xy = rotate * quadOffset.xy;
      `)}

    quadOffset.xy = (quadOffset.xy + screenOffsetScaled) / viewport.zw * posProj.w;
  `,C=a?i?L`posProj = alignToPixelOrigin(posProj, viewport.zw) + quadOffset;`:L`posProj += quadOffset;
if (inputSize.x == vertexSize.x) {
posProj = alignToPixelOrigin(posProj, viewport.zw);
}`:L`posProj += quadOffset;`;y.include(Ge),y.main.add(L`
    ${S}
    ${u?`vcolor = interpolateVVColor(featureAttribute.y) * materialColor;`:m?`vcolor = color * materialColor;`:`vcolor = materialColor;`}

    ${I(n===11,L`vcolor.a = 1.0;`)}

    bool alphaDiscard = vcolor.a < alphaCutoff;
    ${I(i,`alphaDiscard = alphaDiscard && outlineColor.a < alphaCutoff;`)}
    if (alphaDiscard) {
      // "early discard" if both symbol color (= fill) and outline color (if applicable) are transparent
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
      return;
    } else {
      ${C}
      gl_Position = posProj;
    }

    vtc = uv;

    ${I(c,L`debugBorderCoords = vec4(uv0, 1.5 / combinedSize);`)}
    vsize = inputSize;
  `);let w=at(n)&&e.hasFocusAreaStyle&&!e.draped;switch(b.uniforms.add(new z(`tex`,e=>e.texture)),w&&b.uniforms.add(new qe(`focusAreaStyle`,e=>Mn(e.focusAreaStyle))),f&&!x&&(b.include(Pe),b.uniforms.add(new Te(`depthMap`,e=>e.mainDepth),new R(`occludedOpacity`,e=>e.occludedFragmentOpacity?.value??1))),r&&b.uniforms.add(new Te(`texOcclusion`,e=>e.hudOcclusion?.attachment)),c?b.main.add(`
        float isBorder = float(any(lessThan(debugBorderCoords.xy, debugBorderCoords.zw)) || any(greaterThan(debugBorderCoords.xy, 1.0 - debugBorderCoords.zw)));
        // don't discard fragments on debug border
        float textureAlphaCutoff = isBorder > 0.0 ? 0.0 : alphaCutoff;
      `):b.main.add(`float textureAlphaCutoff = alphaCutoff;`),b.main.add(`vec2 samplePos = vtc;`),p&&b.main.add(L`float txSize = float(textureSize(tex, 0).x);
float texelSize = 1.0 / txSize;
vec2 scaleFactor = (vsize - txSize) * texelSize;
samplePos += (vec2(1.0, -1.0) * texelSize) * scaleFactor;`),i?b.main.add(L`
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

        ${I(!x,L`fragColor = vec4(compositeColor, compositeAlpha);`)}
      } else {
        if (fillAlphaFactor < textureAlphaCutoff) {
          discard;
        }

        ${I(!x,L`fragColor = premultiplyAlpha(fillPixelColor);`)}
      }

      // visualize SDF:
      // fragColor = vec4(clamp(-pixelDistance/vsize.x*2.0, 0.0, 1.0), clamp(pixelDistance/vsize.x*2.0, 0.0, 1.0), 0.0, 1.0);
      `):b.main.add(L`
        vec4 texColor = texture(tex, samplePos, -0.5);
        if (texColor.a < textureAlphaCutoff) {
          discard;
        }
        ${I(!x,L`fragColor = texColor * premultiplyAlpha(vcolor);`)}
      `),f&&!x&&b.main.add(L`
        float zSample = -linearizeDepth(texelFetch(depthMap, ivec2(gl_FragCoord.xy), 0).x);
        float zFragment = -linearizeDepth(gl_FragCoord.z);
        if (zSample < ${L.float(1-Rn)} * zFragment) {
          fragColor *= occludedOpacity;
        }
      `),r&&b.main.add(`fragColor *= texelFetch(texOcclusion, ivec2(gl_FragCoord.xy), 0).r;`),!x&&c&&b.main.add(`fragColor = mix(fragColor, vec4(1.0, 0.0, 1.0, 1.0), isBorder * 0.5);`),n===2&&b.main.add(L`if (fragColor.a < alphaCutoff) {
discard;
}`),w&&b.main.add(L`fragColor = applyFocusAreaStyle(fragColor, focusAreaStyle);`),at(n)&&o&&b.main.add(`fragEmission = vec4(0.0);`),n){case 1:b.main.add(`
        fragColor = vec4(fragColor.rgb * floatBlendOutputScale, fragColor.a);
        fragAlpha = fragColor.a * floatBlendOutputScale;
      `);break;case 2:b.main.add(`fragColor.rgb /= fragColor.a;`);break;case 11:b.main.add(`outputObjectAndLayerIdColor();`);break;case 10:t.include(Ne,e),b.main.add(`outputHighlight(false);`)}return t}function Pn(e){return e.outlineColor[3]>0&&e.outlineSize>0}function Fn(e){return e.textureIsSignedDistanceField?Ln(e.anchorPosition,e.distanceFieldBoundingBox,In):g(In,e.anchorPosition),In}var In=pe();function Ln(e,t,n){v(n,e[0]*(t[2]-t[0])+t[0],e[1]*(t[3]-t[1])+t[1])}var Rn=.08,zn=Object.freeze(Object.defineProperty({__proto__:null,anchorPosition:Fn,build:Nn},Symbol.toStringTag,{value:`Module`})),Bn=class extends wt{constructor(e,t){super(e,t,ft(Vn).concat(ft(Hn(t)))),this.shader=new St(zn,()=>import(`./HUDMaterial.glsl-DqMK01yC.js`)),this.ignoreUnused=!0,this.primitiveType=it.TRIANGLE_STRIP}initializePipeline(e){let{draped:t,output:n,depthTestEnabled:r}=e,i=ct(n),a=r&&!t&&!i&&n!==10;return _t({blending:Ie(n,!0),depthTest:r&&!t?{func:515}:null,depthWrite:a?vt:null,colorWrite:gt,polygonOffset:Ve(e)})}};Bn=d([s(`esri.views.3d.webgl-engine.shaders.HUDMaterialTechnique`)],Bn);var Vn=dt().vec2u8(`uv0`,{glNormalized:!0});function Hn(e){let t=dt().vec3f(`position`).vec3f(`normal`).f32(`groundDistance`);return e.hasVertexCenterOffset&&(t=t.vec3f(`centerOffset`)),e.hasVertexColor&&(t=t.vec4u8(`color`,{glNormalized:!0})),e.hasVertexSize&&(t=t.vec2f(`size`)),e.hasVertexRotation&&(t=t.f32(`rotation`)),(e.hasVVColor||e.hasVVSize)&&(t=t.vec4f(`featureAttribute`)),e.hasVertexUVi&&(t=t.vec4i16(`uvi`)),Ke()?t.vec4u8(`olidColor`):t}function Un(){return Gn??=Wn(),Gn}function Wn(){let e=new F([0,0,0,255,255,0,255,255],[0,1,2,3],2,!0);return new $e([[`uv0`,e]])}var Gn=null,Kn=[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5],[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5]],qn=[0,0,1,-1,0,0,1,0,0,0,-1,0,0,1,0,0,0,-1],Jn=[0,0,1,0,1,1,0,1],Yn=[0,1,2,2,3,0,4,0,3,3,7,4,1,5,6,6,2,1,1,0,4,4,5,1,3,2,6,6,7,3,5,4,7,7,6,5],Xn=Array(36);for(let e=0;e<6;e++)for(let t=0;t<6;t++)Xn[e*6+t]=e;var q=Array(36);for(let e=0;e<6;e++)q[e*6]=0,q[e*6+1]=1,q[e*6+2]=2,q[e*6+3]=2,q[e*6+4]=3,q[e*6+5]=0;function Zn(e,t){Array.isArray(t)||(t=[t,t,t]);let n=Array(24);for(let e=0;e<8;e++)n[e*3]=Kn[e][0]*t[0],n[e*3+1]=Kn[e][1]*t[1],n[e*3+2]=Kn[e][2]*t[2];return new P(e,[[`position`,new F(n,Yn,3,!0)],[`normal`,new F(qn,Xn,3)],[`uv0`,new F(Jn,q,2)]])}var Qn=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,-.5,0],[0,.5,0]],$n=[0,1,-1,1,1,0,0,1,1,-1,1,0,0,-1,-1,1,-1,0,0,-1,1,-1,-1,0],er=[5,1,0,5,2,1,5,3,2,5,0,3,4,0,1,4,1,2,4,2,3,4,3,0],tr=[0,0,0,1,1,1,2,2,2,3,3,3,4,4,4,5,5,5,6,6,6,7,7,7];function nr(e,t){Array.isArray(t)||(t=[t,t,t]);let n=Array(18);for(let e=0;e<6;e++)n[e*3]=Qn[e][0]*t[0],n[e*3+1]=Qn[e][1]*t[1],n[e*3+2]=Qn[e][2]*t[2];return new P(e,[[`position`,new F(n,er,3,!0)],[`normal`,new F($n,tr,3)]])}var rr=B(-.5,0,-.5),ir=B(.5,0,-.5),ar=B(0,0,.5),or=B(0,.5,0),J=V(),Y=V(),X=V(),Z=V(),Q=V();j(J,rr,or),j(Y,rr,ir),A(X,J,Y),k(X,X),j(J,ir,or),j(Y,ir,ar),A(Z,J,Y),k(Z,Z),j(J,ar,or),j(Y,ar,rr),A(Q,J,Y),k(Q,Q);var sr=[rr,ir,ar,or],cr=[0,-1,0,X[0],X[1],X[2],Z[0],Z[1],Z[2],Q[0],Q[1],Q[2]],lr=[0,1,2,3,1,0,3,2,1,3,0,2],ur=[0,0,0,1,1,1,2,2,2,3,3,3];function dr(e,t){Array.isArray(t)||(t=[t,t,t]);let n=Array(12);for(let e=0;e<4;e++)n[e*3]=sr[e][0]*t[0],n[e*3+1]=sr[e][1]*t[1],n[e*3+2]=sr[e][2]*t[2];return new P(e,[[`position`,new F(n,lr,3,!0)],[`normal`,new F(cr,ur,3)]])}function fr(e,t,n,r,i={uv:!0}){let a=-Math.PI,o=Math.PI*2,s=-Math.PI/2,c=Math.PI,l=Math.max(3,Math.floor(n)),u=Math.max(2,Math.floor(r)),d=(l+1)*(u+1),f=N(d*3),p=N(d*3),m=N(d*2),h=[],g=0;for(let e=0;e<=u;e++){let n=[],r=e/u,i=s+r*c,d=Math.cos(i);for(let e=0;e<=l;e++){let s=e/l,c=a+s*o,u=Math.cos(c)*d,h=Math.sin(i),_=-Math.sin(c)*d;f[3*g]=u*t,f[3*g+1]=h*t,f[3*g+2]=_*t,p[3*g]=u,p[3*g+1]=h,p[3*g+2]=_,m[2*g]=s,m[2*g+1]=r,n.push(g),++g}h.push(n)}let _=[];for(let e=0;e<u;e++)for(let t=0;t<l;t++){let n=h[e][t],r=h[e][t+1],i=h[e+1][t+1],a=h[e+1][t];e===0?(_.push(n),_.push(i),_.push(a)):e===u-1?(_.push(n),_.push(r),_.push(i)):(_.push(n),_.push(r),_.push(i),_.push(i),_.push(a),_.push(n))}let v=[[`position`,new F(f,_,3,!0)],[`normal`,new F(p,_,3,!0)]];return i.uv&&v.push([`uv0`,new F(m,_,2,!0)]),i.offset&&(v[0][0]=`offset`,v.push([`position`,new F(Float64Array.from(i.offset),Ce(_.length),3,!0)])),new P(e,v)}function pr(e,t,n,r){let i=mr(t,n,r);return new P(e,i)}function mr(e,t,n){let r=e,i,a;if(n)i=[0,-1,0,1,0,0,0,0,1,-1,0,0,0,0,-1,0,1,0],a=[0,1,2,0,2,3,0,3,4,0,4,1,1,5,2,2,5,3,3,5,4,4,5,1];else{let e=r*(1+Math.sqrt(5))/2;i=[-r,e,0,r,e,0,-r,-e,0,r,-e,0,0,-r,e,0,r,e,0,-r,-e,0,r,-e,e,0,-r,e,0,r,-e,0,-r,-e,0,r],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1]}for(let t=0;t<i.length;t+=3)bn(i,t,e/vn(i,t));let o={};function s(t,n){t>n&&([t,n]=[n,t]);let r=t.toString()+`.`+n.toString();if(o[r])return o[r];let a=i.length;return i.length+=3,xn(i,t*3,i,n*3,i,a),bn(i,a,e/vn(i,a)),a/=3,o[r]=a,a}for(let e=0;e<t;e++){let e=a.length,t=Array(e*4);for(let n=0;n<e;n+=3){let e=a[n],r=a[n+1],i=a[n+2],o=s(e,r),c=s(r,i),l=s(i,e),u=n*4;t[u]=e,t[u+1]=o,t[u+2]=l,t[u+3]=r,t[u+4]=c,t[u+5]=o,t[u+6]=i,t[u+7]=l,t[u+8]=c,t[u+9]=o,t[u+10]=c,t[u+11]=l}a=t,o={}}let c=Ue(i);for(let e=0;e<c.length;e+=3)yn(c,e);return[[`position`,new F(Ue(i),a,3,!0)],[`normal`,new F(c,a,3,!0)]]}function hr(e,{normal:t,position:n,color:r,rotation:i,size:a,centerOffset:o,groundDistance:s,uvi:c,featureAttribute:l,olidColor:u=null}={}){let d=n?y(n):b(),f=t?y(t):x(0,0,1),p=s==null?[1]:[s],m=Ce(1),h=[[`position`,new F(d,m,3,!0)],[`normal`,new F(f,m,3,!0)]],g=a!=null&&a.length===2?a:null;if(g&&h.push([`size`,new F(g,m,2)]),i!=null&&h.push([`rotation`,new F([i],m,1,!0)]),r){let e=[r[0],r[1],r[2],r.length>3?r[3]:255];h.push([`color`,new F(e,m,4,!0)])}if(c&&h.push([`uvi`,new F(c,m,c.length)]),o&&h.push([`centerOffset`,new F(o,m,3)]),h.push([`groundDistance`,new F(p,m,1)]),l){let e=[l[0],l[1],l[2],l[3]];h.push([`featureAttribute`,new F(e,m,4)])}return u!=null&&Wt(h,u,m),new P(e,h,null,void 0,Un())}function gr(e,t,n,r,i=!0,a=!0){let o=0,s=t,c=e,l=B(0,o,0),u=B(0,o+c,0),d=B(0,-1,0),f=B(0,1,0);r&&(o=c,u=B(0,0,0),l=B(0,o,0),d=B(0,1,0),f=B(0,-1,0));let p=[u,l],m=[d,f],h=n+2,g=Math.sqrt(c*c+s*s);if(r)for(let e=n-1;e>=0;e--){let t=2*Math.PI/n*e,r=B(Math.cos(t)*s,o,Math.sin(t)*s);p.push(r);let i=B(c*Math.cos(t)/g,-s/g,c*Math.sin(t)/g);m.push(i)}else for(let e=0;e<n;e++){let t=2*Math.PI/n*e,r=B(Math.cos(t)*s,o,Math.sin(t)*s);p.push(r);let i=B(c*Math.cos(t)/g,s/g,c*Math.sin(t)/g);m.push(i)}let _=[],v=[];if(i){for(let e=3;e<p.length;e++)_.push(1),_.push(e-1),_.push(e),v.push(0),v.push(0),v.push(0);_.push(p.length-1),_.push(2),_.push(1),v.push(0),v.push(0),v.push(0)}if(a){for(let e=3;e<p.length;e++)_.push(e),_.push(e-1),_.push(0),v.push(e),v.push(e-1),v.push(1);_.push(0),_.push(2),_.push(p.length-1),v.push(1),v.push(2),v.push(m.length-1)}let y=N(h*3);for(let e=0;e<h;e++)y[e*3]=p[e][0],y[e*3+1]=p[e][1],y[e*3+2]=p[e][2];let b=N(h*3);for(let e=0;e<h;e++)b[e*3]=m[e][0],b[e*3+1]=m[e][1],b[e*3+2]=m[e][2];return[[`position`,new F(y,_,3,!0)],[`normal`,new F(b,v,3,!0)]]}function _r(e,t,n,r,i,a=!0,o=!0){return new P(e,gr(t,n,r,i,a,o))}function vr(e,t,n,r,i,a,o){let s=i?ht(i):B(1,0,0),c=a?ht(a):B(0,0,0);o??=!0;let l=V();k(l,s);let u=V();T(u,l,Math.abs(t));let d=V();T(d,u,-.5),C(d,d,c);let f=B(0,1,0);Math.abs(1-D(l,f))<.2&&E(f,0,0,1);let p=V();A(p,l,f),k(p,p),A(f,p,l);let m=r*2+(o?2:0),h=r+(o?2:0),g=N(m*3),_=N(h*3),v=N(m*2),y=Array(r*3*(o?4:2)),b=Array(r*3*(o?4:2));o&&(g[(m-2)*3]=d[0],g[(m-2)*3+1]=d[1],g[(m-2)*3+2]=d[2],v[(m-2)*2]=0,v[(m-2)*2+1]=0,g[(m-1)*3]=g[(m-2)*3]+u[0],g[(m-1)*3+1]=g[(m-2)*3+1]+u[1],g[(m-1)*3+2]=g[(m-2)*3+2]+u[2],v[(m-1)*2]=1,v[(m-1)*2+1]=1,_[(h-2)*3]=-l[0],_[(h-2)*3+1]=-l[1],_[(h-2)*3+2]=-l[2],_[(h-1)*3]=l[0],_[(h-1)*3+1]=l[1],_[(h-1)*3+2]=l[2]);let x=(e,t,n)=>{y[e]=t,b[e]=n},S=0,w=V(),O=V();for(let e=0;e<r;e++){let t=2*Math.PI/r*e;T(w,f,Math.sin(t)),T(O,p,Math.cos(t)),C(w,w,O),_[e*3]=w[0],_[e*3+1]=w[1],_[e*3+2]=w[2],T(w,w,n),C(w,w,d),g[e*3]=w[0],g[e*3+1]=w[1],g[e*3+2]=w[2],v[e*2]=e/r,v[e*2+1]=0,g[(e+r)*3]=g[e*3]+u[0],g[(e+r)*3+1]=g[e*3+1]+u[1],g[(e+r)*3+2]=g[e*3+2]+u[2],v[(e+r)*2]=e/r,v[e*2+1]=1;let i=(e+1)%r;x(S++,e,e),x(S++,e+r,e),x(S++,i,i),x(S++,i,i),x(S++,e+r,e),x(S++,i+r,i)}if(o){for(let e=0;e<r;e++){let t=(e+1)%r;x(S++,m-2,h-2),x(S++,e,h-2),x(S++,t,h-2)}for(let e=0;e<r;e++){let t=(e+1)%r;x(S++,e+r,h-1),x(S++,m-1,h-1),x(S++,t+r,h-1)}}let j=[[`position`,new F(g,y,3,!0)],[`normal`,new F(_,b,3,!0)],[`uv0`,new F(v,y,2,!0)]];return new P(e,j)}function yr(e,t,n,r,i,a){r||=10,i??=!0,ut(t.length>1);let o=[[0,0,0]],s=[],c=[];for(let e=0;e<r;e++){s.push([0,-e-1,-((e+1)%r)-1]);let t=e/r*2*Math.PI;c.push([Math.cos(t)*n,Math.sin(t)*n])}return br(e,c,t,o,s,i,a)}function br(e,t,n,r,i,a,o=B(0,0,0)){let s=t.length,c=N(n.length*s*3+(r.length*6||0)),l=N(n.length*s*3+(r?6:0)),u=[],d=[],f=0,p=0,m=b(),h=b(),g=b(),_=b(),v=b(),y=b(),x=b(),w=b(),D=b(),O=b(),ee=b(),te=b(),ne=b(),re=ge();E(D,0,1,0),j(h,n[1],n[0]),k(h,h),a?(C(w,n[0],o),k(g,w)):E(g,0,0,1),Er(h,g,D,D,v,g,Dr),S(_,g),S(te,v);for(let e=0;e<r.length;e++)T(y,v,r[e][0]),T(w,g,r[e][2]),C(y,y,w),C(y,y,n[0]),c[f++]=y[0],c[f++]=y[1],c[f++]=y[2];l[p++]=-h[0],l[p++]=-h[1],l[p++]=-h[2];for(let e=0;e<i.length;e++)u.push(i[e][0]>0?i[e][0]:-i[e][0]-1+r.length),u.push(i[e][1]>0?i[e][1]:-i[e][1]-1+r.length),u.push(i[e][2]>0?i[e][2]:-i[e][2]-1+r.length),d.push(0),d.push(0),d.push(0);let M=r.length,ie=r.length-1;for(let e=0;e<n.length;e++){let r=!1;e>0&&(S(m,h),e<n.length-1?(j(h,n[e+1],n[e]),k(h,h)):r=!0,C(O,m,h),k(O,O),C(ee,n[e-1],_),ve(n[e],O,re),_e(re,xe(ee,m),w)?(j(w,w,n[e]),k(g,w),A(v,O,g),k(v,v)):Er(O,_,te,D,v,g,Dr),S(_,g),S(te,v)),a&&(C(w,n[e],o),k(ne,w));for(let i=0;i<s;i++)if(T(y,v,t[i][0]),T(w,g,t[i][1]),C(y,y,w),k(x,y),l[p++]=x[0],l[p++]=x[1],l[p++]=x[2],C(y,y,n[e]),c[f++]=y[0],c[f++]=y[1],c[f++]=y[2],!r){let e=(i+1)%s;u.push(M+i),u.push(M+s+i),u.push(M+e),u.push(M+e),u.push(M+s+i),u.push(M+s+e);for(let e=0;e<6;e++){let t=u.length-6;d.push(u[t+e]-ie)}}M+=s}let ae=n[n.length-1];for(let e=0;e<r.length;e++)T(y,v,r[e][0]),T(w,g,r[e][1]),C(y,y,w),C(y,y,ae),c[f++]=y[0],c[f++]=y[1],c[f++]=y[2];let oe=p/3;l[p++]=h[0],l[p++]=h[1],l[p++]=h[2];let se=M-s;for(let e=0;e<i.length;e++)u.push(i[e][0]>=0?M+i[e][0]:-i[e][0]-1+se),u.push(i[e][2]>=0?M+i[e][2]:-i[e][2]-1+se),u.push(i[e][1]>=0?M+i[e][1]:-i[e][1]-1+se),d.push(oe),d.push(oe),d.push(oe);let ce=[[`position`,new F(c,u,3,!0)],[`normal`,new F(l,d,3,!0)]];return new P(e,ce)}function xr(e,t,n,r,i){let a=re(t.length*3),o=Array(2*(t.length-1)),s=0,c=0;for(let e=0;e<t.length;e++){for(let n=0;n<3;n++)a[s++]=t[e][n];e>0&&(o[c++]=e-1,o[c++]=e)}let l=[[`position`,new F(a,o,3,!0)]];if(n?.length===t.length&&n[0].length===3){let e=N(n.length*3),r=0;for(let i=0;i<t.length;i++)for(let t=0;t<3;t++)e[r++]=n[i][t];l.push([`normal`,new F(e,o,3,!0)])}if(r&&l.push([`color`,new F(r,we(r.length/4),4)]),i?.length===t.length){let e=_n(i,1);l.push([`timeStamps`,new F(e,o,4,!0)])}return new P(e,l,null)}function Sr(e,t,n,r,i,a=0){let o=Array(18),s=[[-n,a,i/2],[r,a,i/2],[0,t+a,i/2],[-n,a,-i/2],[r,a,-i/2],[0,t+a,-i/2]],c=[0,1,2,3,0,2,2,5,3,1,4,5,5,2,1,1,0,3,3,4,1,4,3,5];for(let e=0;e<6;e++)o[e*3]=s[e][0],o[e*3+1]=s[e][1],o[e*3+2]=s[e][2];return new P(e,[[`position`,new F(o,c,3,!0)]])}function Cr(e,t){let n=e.getMutableAttribute(`position`).data;for(let e=0;e<n.length;e+=3){let r=n[e],i=n[e+1],a=n[e+2];E($,r,i,a),O($,$,t),n[e]=$[0],n[e+1]=$[1],n[e+2]=$[2]}}function wr(e,t=e){let n=e.attributes,r=n.get(`position`).data,i=n.get(`normal`).data;if(i){let e=t.getMutableAttribute(`normal`).data;for(let t=0;t<i.length;t+=3){let n=i[t+1];e[t+1]=-i[t+2],e[t+2]=n}}if(r){let e=t.getMutableAttribute(`position`).data;for(let t=0;t<r.length;t+=3){let n=r[t+1];e[t+1]=-r[t+2],e[t+2]=n}}}function Tr(e,t,n,r,i){return Math.abs(D(t,e))>i?!1:(A(n,e,t),k(n,n),A(r,n,e),k(r,r),!0)}function Er(e,t,n,r,i,a,o){return Tr(e,t,i,a,o)||Tr(e,n,i,a,o)||Tr(e,r,i,a,o)}var Dr=.99619469809,$=b();export{Qt as A,Tn as C,nn as D,Sn as E,Vt as F,zt as I,It as L,Gt as M,Wt as N,Yt as O,Ut as P,Pt as R,Dn as S,wn as T,Vn as _,fr as a,Nn as b,_r as c,dr as d,br as f,Hn as g,xr as h,Sr as i,tn as j,Zt as k,pr as l,Cr as m,Zn as n,hr as o,Er as p,yr as r,vr as s,wr as t,nr as u,Bn as v,Cn as w,En as x,Fn as y,Tt as z};