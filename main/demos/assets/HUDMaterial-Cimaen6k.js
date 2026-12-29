const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./RibbonLine.glsl-CByJj1aM.js","./VertexColor.glsl-CZWm9Qv9.js","./store-TWKLRqul.js","./rolldown-runtime-BCiCTKAo.js","./preload-helper-DIbePYYx.js","./store-CPClLrz-.css","./decorators-CYXLJtCj.js","./scheduling-DLpyKXhl.js","./screenUtils-7Li_zsDZ.js","./Polygon-h-re-3Qz.js","./Extent-CFebURoR.js","./Point-CrIHGpY_.js","./JSONSupport-CRyvD93m.js","./SpatialReference-d9cOm4rX.js","./centroid-UC0QwFaW.js","./zmUtils-B9E_fkpe.js","./boundsUtils-BRqizAfx.js","./aaBoundingRect-DTi70zwx.js","./curveExtent-Bnl7gN7G.js","./ellipticArc7Utils-BjMxkRBt.js","./aaBoundingBox-CFvNENMo.js","./sphere-C8mbTv-T.js","./plane-C_iSqotj.js","./Indices-BSjvuIw_.js","./lineSegment-DWHMRFQE.js","./getEmissions.glsl-3xTfnPZx.js","./NoParameters-ZDc3QXO4.js","./Texture2DPassUniform-DmlRZeJi.js","./InterleavedLayout-BUEUhH_4.js","./BufferView-7PxomF2V.js","./types-Ct5BpG05.js","./enums-DkCFWTlr.js","./VertexElementDescriptor-DVcI4qMB.js","./VertexAttributeLocations-CIYqOPCj.js","./AlphaCutoff-D6g3XW4w.js","./Texture-CsA9LEsj.js","./RenderingContext-CVyRywgd.js","./ProgramCache-CK_-Mn_C.js","./VertexArrayObject-C25gy8cR.js","./VertexBuffer-CsaWFacM.js","./DebugRendererInfo-IzJAyK7D.js","./MarkerSizing.glsl-B-Zz7pWa.js","./ManagedTexture-_7u4p-OI.js","./Evented-D43cmxFo.js","./videoUtils-BDHLx9Cg.js","./image-OBv-9YVc.js","./GLTextureMaterial-Cxj8pE7F.js","./doublePrecisionUtils-ILxwFpJd.js","./intersectWithPolygonOffset-DCiaqLEy.js","./frustumPlanes-Df_p6UAF.js","./EvaluateSceneLighting.glsl-OF1Vs4wv.js","./reactiveUtils-BmMAjq_B.js","./ShaderTechnique-BCCVGIpM.js","./normalizeUtils-CJw5ntCh.js","./Polyline-BQ0Q1GpN.js","./normalizeUtilsCommon-B5fipZfB.js","./projectPointToVector-ilk-nv2V.js","./projectionUtils-CnGknrRW.js","./Multipoint-D7F20aB3.js","./spatialReferenceEllipsoidUtils-0kJ8eNMQ.js","./GeographicTransformation-Cb5RDL1F.js","./Clonable-DUr86At3.js","./computeTranslationToOriginAndRotation-BGS752c1.js","./projectVectorToVector-WUvDoatM.js","./orientedBoundingBox-BB9-UFpQ.js","./quat-C0WccJji.js","./HUDIntersectorResult-DIcRiQST.js","./polygonExtentClipping-Dgu-zlRh.js","./GeometryUtil-C8Zpnhzj.js","./vec3f32-CQLLad-g.js","./Octree-B0Nen2bb.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-DIbePYYx.js";import{Ba as t,Bp as n,Cb as r,Cp as i,DS as a,Fp as o,Ha as s,Ip as c,Jv as l,Km as u,Lh as d,Mh as f,Mp as p,Op as m,PS as h,Rp as g,Ry as _,Sa as v,Sp as y,Up as b,Va as x,Ym as S,_p as C,bh as w,bp as T,cp as E,do as ee,dp as te,fo as D,go as ne,ib as re,kp as ie,lh as ae,lp as oe,mp as se,ms as ce,nb as le,ps as ue,qp as de,ro as fe,tb as pe,up as O,xx as me}from"./store-TWKLRqul.js";import{R as he,n as ge}from"./decorators-CYXLJtCj.js";import{_ as _e,i as ve,w as ye}from"./aaBoundingRect-DTi70zwx.js";import{p as be,u as xe}from"./screenUtils-7Li_zsDZ.js";import{P as Se,S as Ce}from"./aaBoundingBox-CFvNENMo.js";import{C as we,S as Te,g as Ee,t as De,y as k}from"./plane-C_iSqotj.js";import{n as Oe}from"./sphere-C8mbTv-T.js";import{A as ke,C as Ae,R as je,j as Me,m as Ne}from"./BufferView-7PxomF2V.js";import{a as Pe,f as Fe,o as Ie,r as Le,t as Re,u as ze}from"./lineSegment-DWHMRFQE.js";import{$ as Be,Ct as Ve,K as He,L as Ue,Ot as We,Q as Ge,R as Ke,S as qe,X as Je,Z as Ye,_t as Xe,bt as Ze,d as Qe,dt as $e,et,ft as tt,h as nt,ht as rt,lt as it,mt as at,p as ot,s as st,u as ct,wt as lt,xt as ut,y as dt,yt as ft,z as pt}from"./VertexColor.glsl-CZWm9Qv9.js";import{s as mt}from"./enums-DkCFWTlr.js";import{E as ht,S as gt,d as A,f as _t,g as vt,p as yt,v as bt,x as xt,y as St}from"./getEmissions.glsl-3xTfnPZx.js";import{a as j,i as M,n as N,r as Ct,t as wt}from"./Texture2DPassUniform-DmlRZeJi.js";import{a as Tt,i as P,n as Et,s as Dt}from"./InterleavedLayout-BUEUhH_4.js";import"./AlphaCutoff-D6g3XW4w.js";import"./Texture-CsA9LEsj.js";import{a as Ot,i as kt}from"./doublePrecisionUtils-ILxwFpJd.js";import{i as At,o as jt,r as Mt}from"./RenderingContext-CVyRywgd.js";import{b as Nt,c as Pt,g as Ft,v as It,y as Lt}from"./frustumPlanes-Df_p6UAF.js";import{C as Rt,O as zt,_ as Bt,g as Vt,v as Ht,w as Ut,y as Wt}from"./GeometryUtil-C8Zpnhzj.js";import{C as Gt,i as Kt,l as qt,n as Jt,r as Yt,t as Xt}from"./GLTextureMaterial-Cxj8pE7F.js";import{n as Zt,t as Qt}from"./ShaderTechnique-BCCVGIpM.js";import{A as $t,B as en,C as tn,D as nn,E as rn,F as an,I as on,M as sn,N as cn,O as ln,P as un,R as dn,_ as fn,a as pn,c as mn,f as hn,i as gn,k as _n,l as vn,o as yn,r as bn,s as xn,u as Sn,v as Cn,x as wn,y as Tn,z as En}from"./intersectWithPolygonOffset-DCiaqLEy.js";import{c as Dn,l as On,s as kn,t as An,u as jn}from"./MarkerSizing.glsl-B-Zz7pWa.js";import{t as Mn}from"./TextureBackedBufferLayout-DVdvOmNv.js";var Nn=class extends dt{constructor(){super(...arguments),this.renderOccluded=1,this.testsTransparentRenderOrder=0,this.shadingEnabled=!1,this.isDecoration=!1,this.worldSized=!1}},Pn=class extends on{constructor(){super(...arguments),this.primitiveVertexCount=1}updateConfiguration(e){super.updateConfiguration(e),this._configuration.pbrMode=this.parameters.shadingEnabled?2:0,this._configuration.draped=e.slot===18,this._configuration.shadingEnabled=this.parameters.shadingEnabled,this._configuration.worldSized=this.parameters.worldSized,this._configuration.emissionSource=+!!this.emissions,this._configuration.hasVVSize=this.parameters.hasVVSize,this._configuration.hasVVColor=this.parameters.hasVVColor,this._configuration.hasVVOpacity=this.parameters.hasVVOpacity,this._configuration.hasOccludees=e.hasOccludees,this._configuration.occluder=this.parameters.renderOccluded===8,ht(e.output)&&this.parameters.shadingEnabled?(this._configuration.receiveShadows=e.shadowMap.enabled,this._configuration.hasShadowHighlights=Gt(this._configuration,e),this._configuration.receiveAmbientOcclusion=e.ssao!=null,this._configuration.receiveGlobalIllumination=e.globalIlluminationEnabled):this._configuration.receiveShadows=this._configuration.hasShadowHighlights=this._configuration.receiveAmbientOcclusion=this._configuration.receiveGlobalIllumination=!1}computeAttachmentOrigin(e,t,n){return dn(e,t,n,this._isClosed(n))}_isClosed(e){return(this.parameters.isClosed??!1)&&e>2}};function Fn(e,t,n,r,a,o){Nt(a,0,1/0,R);for(let r of[0,1,2])if(!Ft(r,Math.min(e[r],t[r])-n,Math.max(e[r],t[r])+n,R))return null;if(!De(r.frustum[4],R)||!De(r.frustum[5],R))return null;let s=zn(e,t,r,F,I,o);if(s===0)return null;c(L,a.origin,e);let l=O(L,o),u=O(a.direction,o),d=Vn(a.direction,o);if(Math.abs(u)>d){let e=-l/u;return e<R.c0||e>R.c1?null:(i(L,L,a.direction,e),Un(O(L,F),O(L,I),s,n*n)?e:null)}if(Math.abs(l)>Vn(L,o))return null;let f=O(L,F),p=O(L,I),m=O(a.direction,F),h=O(a.direction,I);return y(R.ray.origin,f,p,0),y(R.ray.direction,m,h,0),!Ft(0,-n,s+n,R)||!Ft(1,-n,n,R)?null:In(R,s,n)}function In(e,t,n){let r=It(e,L);if(Un(r[0],r[1],t,n*n))return e.c0;y(Jn.center,r[0]<0?0:t,0,0),Jn.radius=n;let i=e.ray.direction;if(!Jn.intersectRay(v(r,i),Yn))return null;let a=Math.abs(i[0])>Math.abs(i[1])?0:1,o=e.c0+(Yn[a]-r[a])/i[a];return o<=e.c1?o:null}function Ln(e,t,n,r,a){let o=Bn(e,t,n,Xn);if(!Pt(a.broadPhaseFrustum,o,null)||zn(e,t,r,F,I,Wn)===0)return!1;let[s,c,l,u]=Qn;return Hn(s,e,F,I,-n,-n),Hn(c,t,F,I,n,-n),Hn(l,t,F,I,n,n),Hn(u,e,F,I,-n,n),ln(a,Qn,r,er)?(i(s,e,I,-n),i(c,t,I,-n),i(l,t,I,n),i(u,e,I,n),ln(a,Qn,r,er)?!0:Rn(e,-n,F,I,r,a)||Rn(t,n,F,I,r,a)):!1}function Rn(e,t,n,r,i,a){let o=Math.abs(t);if(!Pt(a.broadPhaseFrustum,Bn(e,e,o,Xn),null))return!1;$n.length=0,m($n.pushNew(),e),Hn($n.pushNew(),e,n,r,0,o);for(let[i,a]of Zn)Hn($n.pushNew(),e,n,r,i*t,a*o);return ln(a,$n,i,er)}function zn(e,t,n,r,i,a){c(r,t,e);let s=o(r);if(s===0)return 0;g(r,r,1/s);let l=n.viewMatrix;C(Gn,e,l),ae(Kn,l),te(qn,r,Kn);let u=n.projectionMatrix,d=u[11]*Gn[2]+u[15],f=u[11]*qn[2],p=u[0]*(qn[0]*d-Gn[0]*f),m=u[5]*(qn[1]*d-Gn[1]*f),h=n.fullViewport,_=m*h[3]/(u[0]*h[2]),v=-p*h[2]/(u[5]*h[3]),b=Math.hypot(_,v);if(b===0)return 0;let x=_/b,w=v/b;return y(i,x,w,0),S(Kn,Kn),te(i,i,Kn),oe(a,r,i),E(a)===0?0:(T(a,a),oe(i,a,r),s)}function Bn(e,t,n,r){return Se(Math.min(e[0],t[0])-n,Math.min(e[1],t[1])-n,Math.min(e[2],t[2])-n,Math.max(e[0],t[0])+n,Math.max(e[1],t[1])+n,Math.max(e[2],t[2])+n,r)}function Vn(e,t){return 16*2**-52*(Math.abs(e[0]*t[0])+Math.abs(e[1]*t[1])+Math.abs(e[2]*t[2]))}function Hn(e,t,n,r,a,o){i(e,t,n,a),i(e,e,r,o)}function Un(e,t,n,r){let i=e<0?e:e>n?e-n:0;return i*i+t*t<=r}var F=b(),I=b(),Wn=b(),L=b(),Gn=b(),Kn=u(),qn=b(),R=Lt(),Jn=new Oe,Yn=b(),Xn=Ce(),Zn=Array.from({length:3},(e,t)=>{let n=(t+1)*Math.PI/3;return t===2?[0,-1]:[Math.sin(n),Math.cos(n)]}),Qn=[b(),b(),b(),b()],$n=new re({allocator:e=>e??b()}),er=new re({allocator:e=>e??b()});function tr(e){return e.pattern.map(t=>Math.round(t*e.pixelRatio))}function nr(e){if(e==null)return 1;let t=tr(e);return Math.floor(t.reduce((e,t)=>e+t,0))}function rr(e){return e==null?t:e.length===4?e:fe(ir,e[0],e[1],e[2],1)}var ir=x();function ar(e,t){if(!t.stippleEnabled){e.fragment.code.add(M`float getStippleAlpha(float lineWidth) { return 1.0; }
void discardByStippleAlpha(float stippleAlpha, float threshold) {}
vec4 blendStipple(vec4 color, float stippleAlpha) { return color; }`);return}let n=!(t.draped&&t.stipplePreferContinuous),{vertex:r,fragment:i}=e;t.draped||(Ue(r,t),r.uniforms.add(new We(`worldToScreenPerDistanceRatio`,({camera:e})=>1/e.screenPixelSizePerDistance)).code.add(M`float computeWorldToScreenRatio(vec3 segmentCenter) {
float segmentDistanceToCamera = length(segmentCenter - cameraPosition);
return worldToScreenPerDistanceRatio / segmentDistanceToCamera;
}`)),e.varyings.add(`vStippleDistance`,`float`),e.varyings.add(`vStippleLimitsAndCaps`,`vec4`),e.varyings.add(`vStipplePatternStretch`,`float`),r.code.add(M`
    float discretizeStippleDistanceToScreenRatio(float stippleDistanceToScreenRatio) {
      float step = ${M.float(sr)};

      float discreteStippleDistanceToScreenRatio = log(stippleDistanceToScreenRatio);
      discreteStippleDistanceToScreenRatio = ceil(discreteStippleDistanceToScreenRatio / step) * step;
      discreteStippleDistanceToScreenRatio = exp(discreteStippleDistanceToScreenRatio);
      return discreteStippleDistanceToScreenRatio;
    }
  `),pt(r),r.code.add(M`
    vec2 computeStippleDistanceLimits(float startPseudoScreen, float segmentLengthPseudoScreen, float segmentLengthScreen, float patternLength) {

      // First check if the segment is long enough to support fully screen space patterns.
      // Force sparse mode for segments that are very large in screen space even if it is not allowed,
      // to avoid imprecision from calculating with large floats.
      if (segmentLengthPseudoScreen >= ${n?`patternLength`:`1e4`}) {
        // Round the screen length to get an integer number of pattern repetitions (minimum 1).
        float repetitions = segmentLengthScreen / (patternLength * pixelRatio);
        float flooredRepetitions = max(1.0, floor(repetitions + 0.5));
        float segmentLengthScreenRounded = flooredRepetitions * patternLength;

        float stretch = repetitions / flooredRepetitions;

        // We need to impose a lower bound on the stretch factor to prevent the dots from merging together when there is only 1 repetition.
        // 0.75 is the lowest possible stretch value for flooredRepetitions > 1, so it makes sense as lower bound.
        vStipplePatternStretch = max(0.75, stretch);

        return vec2(0.0, segmentLengthScreenRounded);
      }
      return vec2(startPseudoScreen, startPseudoScreen + segmentLengthPseudoScreen);
    }
  `),i.uniforms.add(new wt(`stipplePatternTexture`,e=>e.stippleTexture),new N(`stipplePatternPixelSizeInv`,e=>1/or(e))),t.stippleOffColorEnabled&&i.uniforms.add(new rt(`stippleOffColor`,e=>rr(e.stippleOffColor))),e.include(Dn);let a=t.worldSized&&t.imagePattern,{usePerspectiveCorrectStipple:o}=t;o&&e.varyings.add(`vStipplePerspective`,`vec4`),a?(e.varyings.add(`vStippleV`,`float`),e.fragment.include(Kt),i.code.add(M`vec4 getStippleColor(out bool isClamped) {
vec2 aaCorrectedLimits = vStippleLimitsAndCaps.xy + vec2(1.0, -1.0) / gl_FragCoord.w;
isClamped = (vStippleLimitsAndCaps.z <= 0.0 && vStippleDistance < aaCorrectedLimits.x) ||
(vStippleLimitsAndCaps.w <= 0.0 && vStippleDistance > aaCorrectedLimits.y);
float u = vStippleDistance * stipplePatternPixelSizeInv;
float v = vStippleV == -1.0 ? 0.5 : vStippleV;
return texture(stipplePatternTexture, vec2(u, v));
}
vec4 getStippleColor() {
bool ignored;
return getStippleColor(ignored);
}
float getStippleSDF() {
vec4 color = getStippleColor();
return color.a == 0.0 ? -0.5 : 0.5;
}
float getStippleAlpha(float lineWidth) {
return getStippleColor().a;
}
vec4 blendStipple(vec4 color, float stippleAlpha) {
vec4 stippleColor = getStippleColor();
int mixMode  = 1;
vec3 col = mixExternalColor(color.rgb, vec3(1.0), stippleColor.rgb, mixMode);
float opacity = mixExternalOpacity(color.a, 1.0, stippleColor.a, mixMode);
return vec4(col, opacity);
}`)):i.code.add(M`
    float getStippleSDF(out bool isClamped) {
      ${j(t.worldSized,M`
          float unclampedStippleDistance = noPerspectiveRead(vStippleDistance);
          float stippleDistancePerPixel = length(vec2(dFdx(unclampedStippleDistance), dFdy(unclampedStippleDistance)));
        `,M`float stippleDistancePerPixel = 1.0;`)}

      bool clampStart = vStippleLimitsAndCaps.z <= 0.0;
      bool clampEnd = vStippleLimitsAndCaps.w <= 0.0;
      float stippleDistance = vStippleDistance;
      if (clampStart) {
        stippleDistance = max(stippleDistance, vStippleLimitsAndCaps.x);
      }
      if (clampEnd) {
        stippleDistance = min(stippleDistance, vStippleLimitsAndCaps.y);
      }
      stippleDistance = noPerspectiveRead(stippleDistance);
      float lineSizeInv = noPerspectiveRead(vLineSizeInv);

      ${j(o,M`
          // Convert screen-space progress to progress along the 3D segment using the endpoints' inverse clip-W values.
          // This keeps dash lengths constant in world units, so farther dashes appear shorter on screen.
          vec4 stipplePerspective = noPerspectiveRead(vStipplePerspective);
          float segmentLength = stipplePerspective.y - stipplePerspective.x;
          float segmentFactor = segmentLength > 0.0 ? (stippleDistance - stipplePerspective.x) / segmentLength : 0.0;
          float interpolatedInverseW = mix(stipplePerspective.z, stipplePerspective.w, segmentFactor);
          float perspectiveFactor = segmentFactor * stipplePerspective.w / interpolatedInverseW;
          stippleDistance = mix(stipplePerspective.x, stipplePerspective.y, perspectiveFactor);
        `)}

        vec2 aaCorrectedLimits = vStippleLimitsAndCaps.xy + vec2(1.0, -1.0) * stippleDistancePerPixel / gl_FragCoord.w;
      isClamped = (clampStart && vStippleDistance < aaCorrectedLimits.x) ||
          (clampEnd && vStippleDistance > aaCorrectedLimits.y);

      float u = stippleDistance * stipplePatternPixelSizeInv * lineSizeInv;
      u = fract(u);

      float sdf = texture(stipplePatternTexture, vec2(u, 0.5)).r;

      return sdf;
    }

    float getStippleSDF() {
      bool ignored;
      return getStippleSDF(ignored);
    }

    float getStippleAlpha(float lineWidth) {
      bool isClamped;
      float stippleSDF = getStippleSDF(isClamped);
      float antiAliasedResult = clamp(stippleSDF * lineWidth + 0.5, 0.0, 1.0);
      return isClamped ? floor(antiAliasedResult + 0.5) : antiAliasedResult;
    }

    vec4 blendStipple(vec4 color, float stippleAlpha) {
      return ${t.stippleOffColorEnabled?`mix(color, stippleOffColor, stippleAlpha)`:`vec4(color.rgb, color.a * stippleAlpha)`};
    }
  `),i.code.add(M`
    float getStippleCapDistance() {
      return (getStippleSDF() * 2.0 - 1.0) * vStipplePatternStretch;
    }

    void discardByStippleAlpha(float stippleAlpha, float threshold) {
     ${j(!t.stippleOffColorEnabled,`if (stippleAlpha < threshold) { discard; }`)}
    }
  `)}function or(e){let t=e.stipplePattern;return zt(t)?t.length:t?nr(t)/t.pixelRatio:1}var sr=.4,cr=pe(1),lr=pe(1);function ur(e,t){let{animation:n}=t,{varyings:r,vertex:i,fragment:a}=e;r.add(`vTimeStamp`,`float`),r.add(`vFirstTime`,`float`),r.add(`vLastTime`,`float`),r.add(`vTransitionType`,`float`),i.main.add(M`vTimeStamp = animatedAlphaTimeStamps.x;
vFirstTime = animatedAlphaTimeStamps.y;
vLastTime = animatedAlphaTimeStamps.z;
vTransitionType = animatedAlphaTimeStamps.w;`),n===3&&a.constants.add(`decayRate`,`float`,2.3),a.code.add(M`
    float getTrailOpacity(float x) {
      if (x < 0.0) {
        return 0.0;
      }

      ${dr(n)}
    }`),a.uniforms.add(new N(`timeElapsed`,e=>e.timeElapsed),new N(`trailLength`,e=>e.trailLength),new N(`speed`,e=>e.animationSpeed),new Xe(`startEndTime`,e=>f(fr,e.startTime,e.endTime))),a.constants.add(`fadeInTime`,`float`,lr),a.constants.add(`fadeOutTime`,`float`,cr),a.constants.add(`incomingTransition`,`int`,0),a.constants.add(`outgoingTransition`,`int`,2),a.code.add(M`float fadeIn(float x) {
return smoothstep(0.0, fadeInTime, x);
}
float fadeOut(float x) {
return isinf(fadeOutTime) ? 1.0 : smoothstep(fadeOutTime, 0.0, x);
}
void updateAlphaIf(inout float alpha, bool condition, float newAlpha) {
alpha = condition ? min(alpha, newAlpha) : alpha;
}
float animatedAlpha() {
float startTime = startEndTime[0];
float endTime = startEndTime[1];
float totalTime = vLastTime - vFirstTime;
float actualFadeOutTime = min(fadeOutTime * speed, trailLength);
float longStreamlineThreshold = (fadeInTime + 1.0) * speed + actualFadeOutTime;
bool longStreamline = totalTime > longStreamlineThreshold;
float totalTimeWithFadeOut = longStreamline && actualFadeOutTime != trailLength ? totalTime : totalTime + actualFadeOutTime;
float fadeOutStartTime = longStreamline ? totalTime - actualFadeOutTime : totalTime;
float originTime =  -vFirstTime;
float actualEndTime = int(vTransitionType) == outgoingTransition ? min(endTime, startTime + vLastTime / speed) : endTime;
if (speed == 0.0) {
float alpha = getTrailOpacity((totalTimeWithFadeOut - (vTimeStamp - vFirstTime)) / trailLength);
updateAlphaIf(alpha, !isinf(actualEndTime), fadeOut(timeElapsed - actualEndTime));
updateAlphaIf(alpha, true, fadeIn(timeElapsed - startTime));
return alpha;
}
float relativeStartTime = mod(startTime, totalTimeWithFadeOut);
float shiftedTimeElapsed = timeElapsed - relativeStartTime + originTime;
float headRelativeToFirst = mod(shiftedTimeElapsed * speed, totalTimeWithFadeOut);
float vRelativeToHead = headRelativeToFirst - originTime - vTimeStamp;
float vAbsoluteTime = timeElapsed - vRelativeToHead / speed;
if (startTime > timeElapsed) {
return 0.0;
}
float alpha = getTrailOpacity(vRelativeToHead / trailLength);
updateAlphaIf(alpha, true, fadeIn(timeElapsed - startTime));
updateAlphaIf(alpha, !isinf(actualEndTime), fadeOut(timeElapsed - actualEndTime));
updateAlphaIf(alpha, int(vTransitionType) != incomingTransition, step(startTime, vAbsoluteTime));
updateAlphaIf(alpha, headRelativeToFirst > fadeOutStartTime, fadeOut((headRelativeToFirst - fadeOutStartTime) / speed));
alpha *= fadeIn(vTimeStamp - vFirstTime);
return alpha;
}`)}function dr(e){switch(e){case 2:return`return x >= 0.0 && x <= 1.0 ? 1.0 : 0.0;`;case 3:return`float cutOff = exp(-decayRate);
        return (exp(-decayRate * x) - cutOff) / (1.0 - cutOff);`;default:return`return 1.0;`}}var fr=D();function pr(e){switch(e.elementType){case`float`:switch(e.elementCount){case 1:return M`float`;case 2:return M`vec2`;case 3:return M`vec3`;case 4:return M`vec4`;case 9:return M`mat3`;default:e.elementCount}break;case`int`:switch(e.elementCount){case 1:return M`int`;case 2:return M`ivec2`;case 3:return M`ivec3`;case 4:return M`ivec4`;case 9:throw Error(`Invalid element count 9 for type int`);default:e.elementCount}break;case`uint`:switch(e.elementCount){case 1:return M`uint`;case 2:return M`uvec2`;case 3:return M`uvec3`;case 4:return M`uvec4`;case 9:throw Error(`Invalid element count 9 for type uint`);default:e.elementCount}break;default:e.elementType}throw Error(`unsupported field`)}var mr=new We(`constNaN`,()=>NaN,{supportsNaN:!0}),hr=class extends _t{constructor(e){super(),this.supportNaN=e}};_([A()],hr.prototype,`supportNaN`,void 0);function gr(e,t){let n=t?.supportNaN;n&&(e.uniforms.add(mr),e.code.add(M`bool bitsEncodeFloat16NaN(highp uint bits) {
const highp uint nanExponent = 0x00007c00u;
highp uint exponent = bits & nanExponent;
highp uint mantissa = bits & 0x000003ffu;
return exponent == nanExponent && mantissa != 0u;
}`)),e.code.add(M`
    mediump float unpackHalf1x16(highp uint bits) {
      ${j(n,M`
        if (bitsEncodeFloat16NaN(bits)) {
          return constNaN;
        }`)}
      return unpackHalf2x16(bits).x;
    }`),e.code.add(M`
    mediump vec2 unpackHalf2x16NaNSupport(highp uint bits) {
      vec2 result = unpackHalf2x16(bits);
      ${j(n,M`
        if (bitsEncodeFloat16NaN(bits)) {
          result.x = constNaN;
        }
        if (bitsEncodeFloat16NaN(bits >> ${M.uint(z[2])})) {
          result.y = constNaN;
        }
        `)}
      return result;
    }`)}function _r(e,t){let n=t?.supportNaN;n&&(e.uniforms.add(mr),e.code.add(M`bool bitsEncodeFloat32NaN(highp uint bits) {
const highp uint nanExponent = 0x7f800000u;
highp uint exponent = bits & nanExponent;
highp uint mantissa = bits & 0x007fffffu;
return exponent == nanExponent && mantissa != 0u;
}`)),e.code.add(M`
    highp float unpackFloat1x32(highp uint bits) {
      ${j(n,M`
        if (bitsEncodeFloat32NaN(bits)) {
          return constNaN;
        }`)}
      return uintBitsToFloat(bits);
    }`)}function vr(e){e.code.add(M`mediump int unpackInt1x16(highp uint bits) {
highp uint signExtendedBits = (bits & 0x8000u) != 0u ? (bits | 0xffff0000u) : bits;
return int(signExtendedBits);
}`)}function yr(e,t){let{fieldType:n}=e,r=Tr[n];return`${r(Er(e,t))}`}function br(e,t){let n=[];for(let t of e){let e=M`unpackFloat1x32(${t})`;n.push(e)}return n.join(t)}var xr=e=>M`${e[0]}`,Sr=e=>M`uvec4(${e.join(`, `)})`,Cr=e=>M`${e[0]}`,wr=e=>{let t=e[0],n=M`uvec4(${M.uint(z[0])}, ${M.uint(z[1])}, ${M.uint(z[2])}, ${M.uint(z[3])})`,r=M`uvec4(${M.hexuint(Or[1])})`;return M`((uvec4(${t}) >> ${n}) & ${r})`},Tr={u8:Cr,u32:xr,vec4u32:Sr,unorm8:e=>M`(float(${Cr(e)})/${M.float(255)})`,vec4unorm8:e=>M`(vec4(${wr(e)})/${M.float(255)})`,snorm16:e=>M`unpackSnorm2x16(${e[0]}).x`,vec2snorm16:e=>M`unpackSnorm2x16(${e[0]})`,f16:e=>M`unpackHalf1x16(${e[0]})`,vec4f16:e=>M`vec4(unpackHalf2x16NaNSupport(${e[0]}), unpackHalf2x16NaNSupport(${e[1]}))`,f32:e=>M`unpackFloat1x32(${e[0]})`,vec4u8:wr,vec2f32:e=>M`vec2(${br(e,`, `)})`,vec3f32:e=>M`vec3(${br(e,`, `)})`,vec4f32:e=>M`vec4(${br(e,`, `)})`,mat3f32:e=>M`mat3(${br(e,`,
`)})`};function Er(e,t){let{byteOffset:n,byteSize:r}=e,i=t.channelByteStride,a=t.byteStride,o=Math.ceil(r/Dr),s=kr[t.channels],c=[];for(let e=0;e<o;++e){let t=e*Dr,o=n+t,l=r-t,u=Math.min(l,Dr),d=0,f=[];for(;d<u;){let e=o+d,t=Math.floor(e/a),n=e%a,r=Math.floor(n/i),c=n%i,l=i-c,p=u-d,m=Math.min(l,p),h=M`texel${M.int(t)}${s[r]}`,g=m===4?``:M` & ${M.hexuint(Or[m])}`,_=c===0?``:M` >> ${M.uint(z[c])}`,v=M`((${h}${_})${g})`,y=d===0?``:M` << ${M.uint(z[d])}`,b=M`(${v})${y}`;f.push(b),d+=m}c.push(M`(${f.join(` | `)})`)}return c}var Dr=4,z=[0,8,16,24],Or=[0,255,65535,16777215,4294967295],kr={1:[M``],2:[M`.x`,M`.y`],4:[M`.x`,M`.y`,M`.z`,M`.w`]},Ar=new hr(!0),jr=new hr(!1),Mr=class{constructor(e,t){this._shader=e,this._namespace=t,this._used=new Map}getItemSuffix(e){return e===0?``:`${e<0?`Minus`:`Plus`}${Math.abs(e)}`}getItemDataName(e=0){return`${this._namespace}ItemData${this.getItemSuffix(e)}`}getStructName(e=0){return`${this._namespace}TextureBackedBufferItemData${this.getItemSuffix(e)}`}getFetchName(e=0){return`${this._namespace}fetchTextureBackedBufferItemData${this.getItemSuffix(e)}`}getStrideName(){return`${this._namespace}tbbStride`}getTextureAttribute(e,t=0){let n=this._used,r=this.getItemDataName(t),i=n.get(t);return i??(i=new Set,n.set(t,i)),i.add(e),M`${r}.${e}`}generateVertexCode(e){let{_shader:t,_used:n}=this,r=new kt(t.vertex);for(let t of n.keys())this._generateFetchFunction(t,r,e);return r.generateSource()}generateVertexMainCode(e){let{_shader:t,_used:n}=this,r=new kt(t.vertex);for(let t of n.keys())this._generateFetchFunctionCall(t,r,e);return r.generateSource()}_generateFetchFunctionCall(e,t,n){let{itemIndexExpression:r}=n,i=this._used.get(e);if(i==null||i.size===0)return;let a=this.getItemDataName(e),o=this.getFetchName(e);t.add(M`${a} = ${o}(${r});`)}_getIndexOffset(e=0){return e===0?M``:M`${e<0?`-`:`+`}${M.uint(Math.abs(e))}`}_generateFetchFunction(e,t,n){let{bufferUniform:r,layout:i}=n,{texelFormatInfo:a}=i,o=this._used.get(e);if(o==null||o.size===0)return;let s=this.getStrideName(),c=this.getStructName(e),l=this.getItemDataName(e),u=this.getFetchName(e),d=this._getIndexOffset(e),f=[];for(let e of i.fields.values())o.has(e.name)&&f.push(e);if(f.length===0)return;let p=[];for(let e=0;e<i.texelStride;++e)p.push(!1);for(let e of f)for(let t=0;t<e.numTexels;++t)p[e.startTexel+t]=!0;t.add(M`
  struct ${c} {`);for(let e of f)t.add(M`\t${pr(e)} ${e.name};`);t.add(M`};`),t.add(M`\n${c} ${u}( highp uint baseIndex ) {
    ${c} itemData;
    highp uint index = (baseIndex${d}) * ${s};
    highp uint rowWidth = uint(textureSize(${r.name}, 0).x);
    int coordX = int(index % rowWidth);
    int coordY = int(index / rowWidth);\n`);let m=Pr[a.channels],h=Fr[a.channels];for(let e=0;e<p.length;++e)p[e]!==!1&&t.add(M`highp ${m} texel${M.int(e)} = texelFetch(${r.name}, ivec2(coordX + ${M.int(e)}, coordY), 0)${h};`);for(let e of f)t.add(M`itemData.${e.name} = ${yr(e,a)};`);t.add(M`return itemData;\n}`),t.add(M`${c} ${l};`)}},Nr=class{constructor(e){this._parameters=e,this.moduleId=he(),this.namespace=`_tbb_${this.moduleId}_`}createBuilder(e,t){let n=null,r=e=>{n=this._buildTextureBackedBufferShaderCode(e)};return t?e.include(r,t):e.include(r),P(n!=null,`Valid builder expected.`),n}_buildTextureBackedBufferShaderCode(e){let{namespace:t,_parameters:n}=this,{bufferUniform:r,layout:i}=n,a=n.enableNaNSupport?Ar:jr,{vertex:o}=e,s=new Mr(e,t);o.include(_r,a),o.include(gr,a),o.include(vr);let c=s.getStrideName(),l=s.getStructName(),u=s.getFetchName(),d=s.getItemDataName();for(let e of[c,l,u,d])P(e.length<1024,`Identifiers do not have a valid length`);return o.constants.add(c,`uint`,i.texelStride),o.uniforms.add(r),o.code.add(()=>s.generateVertexCode(n)),o.main.add(()=>s.generateVertexMainCode(n)),s}},Pr={1:M`uint`,2:M`uvec2`,4:M`uvec4`},Fr={1:M`.x`,2:M`.xy`,4:``},Ir=class extends Ct{constructor(e,t){super(e,`usampler2D`,2,(n,r,i)=>n.bindTexture(e,t(r,i)))}};function Lr(e){return Et().u32(`textureElementIndex`,{integer:!0}).vec2f16(`lineParameters`)}var Rr=[{type:`vec3f32`,name:`position`},{type:`f32`,name:`u0`}];function zr(e){let t=[...Rr];return e.hasVVColor?t.push({type:`f32`,name:`colorFeatureAttribute`}):t.push({type:`vec4unorm8`,name:`color`}),e.hasVVSize?t.push({type:`f32`,name:`sizeFeatureAttribute`}):t.push({type:`f32`,name:`size`}),e.hasVVOpacity&&t.push({type:`f32`,name:`opacityFeatureAttribute`}),et()&&t.push({type:`vec4unorm8`,name:`olidColor`}),e.hasAnimation&&t.push({type:`vec4f16`,name:`timeStamps`}),new Mn(t)}var Br=new Ir(`componentTextureBuffer`,e=>e.textureBuffer);function Vr(e){return new Nr({layout:zr(e),itemIndexExpression:`textureElementIndex`,bufferUniform:Br})}var Hr=1;function Ur(e){let t=new Ot,{attributes:n,varyings:r,vertex:i,fragment:a}=t,{applyMarkerOffset:o,draped:s,shadingEnabled:c,output:l,capType:u,stippleEnabled:d,falloffEnabled:f,wireframe:p,innerColorEnabled:m,hasAnimation:h,hasScreenSizePerspective:g,worldSized:_,imagePattern:v,useFlatJoinVarying:y}=e,b=u===2,x=d&&b,S=f||x,C=d||b,w=_&&!s,T=e.usePerspectiveCorrectStipple,E=Vr(e).createBuilder(t,e);i.inputs.add(`position`,()=>E.getTextureAttribute(`position`)),e.hasVVSize?i.inputs.add(`sizeFeatureAttribute`,()=>E.getTextureAttribute(`sizeFeatureAttribute`)):i.inputs.add(`size`,()=>E.getTextureAttribute(`size`)),e.hasVVOpacity&&i.inputs.add(`opacityFeatureAttribute`,()=>E.getTextureAttribute(`opacityFeatureAttribute`)),e.hasVVColor?i.inputs.add(`colorFeatureAttribute`,()=>E.getTextureAttribute(`colorFeatureAttribute`)):i.inputs.add(`color`,()=>E.getTextureAttribute(`color`)),a.include(qt),t.include(jn,e),t.include(ar,e),l===11?(t.varyings.add(`objectAndLayerIdColorVarying`,`vec4`),i.code.add(M`
      vec4 getOlidColor() {
        return ${E.getTextureAttribute(`olidColor`)};
      }

      void forwardObjectAndLayerIdColor() {
        objectAndLayerIdColorVarying = getOlidColor();
      }
    `),a.code.add(M`void outputObjectAndLayerIdColor() {
fragColor = objectAndLayerIdColorVarying;
}`)):(i.code.add(M`void forwardObjectAndLayerIdColor() {}`),a.code.add(M`void outputObjectAndLayerIdColor() {}`));let ee=o&&!s;if(ee&&t.include(An,e),Ke(i,e),s&&(_||d)){let e=_?`groundMetersToScreenRatio`:`planarDistanceToScreenRatio`;i.uniforms.add(new We(e,e=>1/(e.screenToPlanarDistanceRatio*(_?e.planarDistanceToGroundRatio:1))))}return w&&i.uniforms.add(ut,lt),i.uniforms.add(Ve,ft,Ze,new N(`miterLimit`,e=>e.join===`miter`?e.miterLimit:0)),i.constants.add(`LARGE_HALF_FLOAT`,`float`,65500),i.constants.add(`EPS`,`float`,.001),i.constants.add(`NUM_JOIN_SUBDIVISIONS`,`float`,e.numJoinSubdivisions),n.add(`textureElementIndex`,`uint`),n.add(`lineParameters`,`vec2`),r.add(`vColor`,`vec4`),r.add(`vpos`,`vec3`,{invariant:!0}),r.add(`vLineDistance`,`float`),r.add(`vLineWidth`,`float`),y?r.add(`vIsInsideJoin`,`int`,{flat:!0}):r.add(`vIsInsideJoin`,`float`),r.add(`vStretchFactor`,`float`),r.add(`vJoinCenterLineSDFs`,`vec2`),w&&r.add(`vJoinLineWidths`,`vec2`),r.add(`vSubdivisionFactor`,`float`),d&&r.add(`vLineSizeInv`,`float`),S&&r.add(`vLineDistanceNorm`,`float`),b&&(r.add(`vSegmentSDF`,`float`),r.add(`vReverseSegmentSDF`,`float`)),i.code.add(M`vec3 perpendicular(vec3 v) {
return vec3(v.y, -v.x, 0.0);
}
float nearPlaneInterpolationFactor(float nearPlaneDistance, vec4 start, vec4 end) {
return (-nearPlaneDistance - start.z) / (end.z - start.z);
}
vec3 rotateZ(vec3 v, float a) {
float s = sin(a);
float c = cos(a);
mat2 m = mat2(c, -s, s, c);
return vec3(m * v.xy, v.z);
}`),i.code.add(M`vec4 projectAndScale(vec4 pos) {
vec4 posNdc = proj * pos;
posNdc.xy *= viewport.zw / posNdc.w;
posNdc.z /= posNdc.w;
return posNdc;
}`),i.code.add(M`
    void clip(
      inout vec4 pos,
      inout vec4 prev,
      inout vec4 next,
      ${j(T,M`inout float u0, inout float prevU0, inout float nextU0,`)}
      bool isStartVertex
    ) {
      float adjustedNearPlaneDistance = nearFar[0] * 0.99;

      if (pos.z > -nearFar[0]) {
        // Current position behind near plane, so we need to clip
        if (!isStartVertex) {
          if (prev.z < -nearFar[0]) {
            // Previous position in front of near plane
            float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, prev, pos);
            ${j(T,M`u0 = mix(prevU0, u0, clipFactor); nextU0 = u0;`)}
            pos = mix(prev, pos, clipFactor);
            next = pos;
          } else {
            pos = vec4(0.0, 0.0, 0.0, 1.0);
          }
        } else {
          if (next.z < -nearFar[0]) {
            // Next position in front of near plane
            float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, pos, next);
            ${j(T,M`u0 = mix(u0, nextU0, clipFactor); prevU0 = u0;`)}
            pos = mix(pos, next, clipFactor);
            prev = pos;
          } else {
            pos = vec4(0.0, 0.0, 0.0, 1.0);
          }
        }
      } else {
        // Current position visible
        if (prev.z > -nearFar[0]) {
          // Previous position behind near plane
          float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, pos, prev);
          ${j(T,M`prevU0 = mix(u0, prevU0, clipFactor);`)}
          prev = mix(pos, prev, clipFactor);
        }

        if (next.z > -nearFar[0]) {
          // Next position behind near plane
          float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, next, pos);
          ${j(T,M`nextU0 = mix(nextU0, u0, clipFactor);`)}
          next = mix(next, pos, clipFactor);
        }
      }
    }
  `),pt(i),i.constants.add(`aaWidth`,`float`,1),a.constants.add(`aaWidth`,`float`,1),i.main.add(M`
    vec3 position = ${E.getTextureAttribute(`position`)};
    float u0 = ${E.getTextureAttribute(`u0`)};
    ${j(_,M`
        float prevU0 = ${E.getTextureAttribute(`u0`,-1)};
        float nextU0 = ${E.getTextureAttribute(`u0`,1)};
        ${j(!s,M`
            u0 *= metersPerRenderUnit;
            prevU0 *= metersPerRenderUnit;
            nextU0 *= metersPerRenderUnit;
          `)}
      `)}

    // unpack values from vertex type
    float vertexType = abs(lineParameters.y);
    ${j(!y,M`
      bool isInsideJoin = vertexType > 8.0;
      vertexType -= isInsideJoin ? 8.0 : 0.0;
    `)}
    float lineSide = sign(lineParameters.y);
    bool isStartVertex = vertexType == 2.0 || vertexType == 4.0;
    vec3 prevPosition = ${E.getTextureAttribute(`position`,-1)};
    vec3 nextPosition = ${E.getTextureAttribute(`position`,1)};

    // Check for special value of lineParameters.y which is used by the Renderer when graphics are removed before the
    // VBO is recompacted. If this is the case, then we just project outside of clip space.
    if (lineParameters.y == 0.0) {
      gl_Position = ${Rt};
    }
    else {
      vec4 pos  = view * vec4(position, 1.0);
      vec4 prev = view * vec4(prevPosition, 1.0);
      vec4 next = view * vec4(nextPosition, 1.0);

      bool isJoin = vertexType < 3.0;
  `),ee&&i.main.add(M`vec4 other = isStartVertex ? next : prev;
bool markersHidden = areWorldMarkersHidden(pos.xyz, other.xyz);
if (!isJoin && !markersHidden) {
pos.xyz += normalize(other.xyz - pos.xyz) * getWorldMarkerSize(pos.xyz) * 0.5;
}`),t.include(kn),w&&i.code.add(M`vec2 computePerspectiveInnerJoin(
vec2 leftDirection,
vec2 rightDirection,
float leftLength,
float rightLength,
float previousWidth,
float currentWidth,
float nextWidth,
float lineSide,
bool isStartVertex
) {
vec2 leftNormal = vec2(leftDirection.y, -leftDirection.x) * lineSide;
vec2 rightNormal = vec2(rightDirection.y, -rightDirection.x) * lineSide;
vec2 segmentOffset = (isStartVertex ? rightNormal : leftNormal) * currentWidth;
if (min(leftLength, rightLength) <= EPS) {
return segmentOffset;
}
vec2 leftEdge = leftDirection + leftNormal * ((currentWidth - previousWidth) / leftLength);
vec2 rightEdge = rightDirection + rightNormal * ((nextWidth - currentWidth) / rightLength);
vec2 offset = (rightNormal - leftNormal) * currentWidth;
float determinant = leftEdge.x * rightEdge.y - leftEdge.y * rightEdge.x;
float determinantScale = length(leftEdge) * length(rightEdge);
const float parallelTolerance = EPS * EPS;
if (!(abs(determinant) > parallelTolerance * determinantScale)) {
return segmentOffset;
}
float leftDistance = (offset.x * rightEdge.y - offset.y * rightEdge.x) / determinant;
float rightDistance = (offset.x * leftEdge.y - offset.y * leftEdge.x) / determinant;
if (!(leftDistance >= -leftLength && leftDistance <= 0.0 &&
rightDistance >= 0.0 && rightDistance <= rightLength)) {
return segmentOffset;
}
return leftNormal * currentWidth + leftDistance * leftEdge;
}`),w&&i.code.add(M`float perspectiveWidthAtOffset(vec2 offset, vec2 segment, float widthAtOrigin, float widthChange) {
float segmentFraction = dot(offset, segment) / max(dot(segment, segment), EPS * EPS);
return widthAtOrigin + segmentFraction * widthChange;
}`),i.code.add(M`
    vec2 computeJoinAndCapDisplacement(
      bool isJoin,
      bool isStartVertex,
      inout vec3 left,
      inout vec3 right,
      float lineSide,
      float lineWidth,
      ${j(w,`vec2 neighborWidths,`)}
      float subdivisionFactor,
      float perspectiveDivisor
    ) {
      float leftLen = length(${j(w,M`left.xy`,M`left`)});
      float rightLen = length(${j(w,M`right.xy`,M`right`)});
      left = leftLen > EPS ? left / leftLen : vec3(0.0);
      right = rightLen > EPS ? right / rightLen : vec3(0.0);

      vec3 capDisplacementDir = vec3(0.0);
      vec3 joinDisplacementDir = vec3(0.0);
      float displacementLen = lineWidth;
      float miterDisplacementLen = lineWidth;
      float innerDisplacementLen = lineWidth;
      bool isOutside = false;
      ${j(w,`vec2 innerDisplacement = vec2(0.0);`)}

      if (isJoin) {
        // Determine if the vertex is on the outside or inside of the join.
        isOutside = (left.x * right.y - left.y * right.x) * lineSide > 0.0;

        // Compute the miter join position first.
        ${j(w,M`
            vec2 bisector = left.xy + right.xy;
            vec2 segmentDirection = isStartVertex ? right.xy : left.xy;
            vec3 joinDirection = vec3(length(bisector) > EPS ? normalize(bisector) : segmentDirection, 0.0);
            joinDisplacementDir = perpendicular(joinDirection);

            if (leftLen > EPS && rightLen > EPS) {
              float nDotSeg = dot(joinDisplacementDir, left);
              displacementLen /= length(nDotSeg * left.xy - joinDisplacementDir.xy);
              miterDisplacementLen = displacementLen;
            }

            innerDisplacement = computePerspectiveInnerJoin(
              left.xy, right.xy, leftLen, rightLen,
              neighborWidths.x, lineWidth, neighborWidths.y,
              isOutside ? -lineSide : lineSide, isStartVertex
            );
            innerDisplacementLen = length(innerDisplacement);
          `,M`
            vec3 joinDirection = normalize(left + right);
            joinDisplacementDir = perpendicular(joinDirection);

            if (leftLen > EPS && rightLen > EPS) {
              float nDotSeg = dot(joinDisplacementDir, left);
              displacementLen /= length(nDotSeg * left - joinDisplacementDir);
              miterDisplacementLen = displacementLen;
              innerDisplacementLen = min(displacementLen, min(leftLen, rightLen) / abs(nDotSeg));

              // Limit displacement of inner vertices.
              if (!isOutside) {
                displacementLen = innerDisplacementLen;
              }
            }
          `)}

        // Compute stretch compensation for feathering.
        ${j(y,M`
          if (subdivisionFactor > 0.0) {
            vIsInsideJoin = 1;
          }
        `)}
        vSubdivisionFactor = isOutside ? subdivisionFactor : 0.5;

        if (miterDisplacementLen > miterLimit * lineWidth) {
          vec2 leftScreenDir = left.xy;
          vec2 rightScreenDir = right.xy;
          float leftScreenLen = length(leftScreenDir);
          float rightScreenLen = length(rightScreenDir);

          if (leftScreenLen > EPS && rightScreenLen > EPS) {
            leftScreenDir /= leftScreenLen;
            rightScreenDir /= rightScreenLen;

            /**
             * Feathering AA needs special considerations on join triangles because these can get stretched a lot at acute angles.
             * We use the triangle height to determine by how much they get stretched.
             */
            float theta = acos(clamp(dot(leftScreenDir, rightScreenDir), -1.0, 1.0));
            /**
             * The argument of cos here is half the angle of a join triangle.
             * We start with one triangle, and every subdivision adds another triangle.
             */
            float subdividedTriangleHeight = (innerDisplacementLen + lineWidth) * cos(theta / (2.0 + 2.0 * NUM_JOIN_SUBDIVISIONS));
            float bevelTriangleHeight = innerDisplacementLen + lineWidth * cos(theta * 0.5);
            float triangleHeight = NUM_JOIN_SUBDIVISIONS > 0.0 ? subdividedTriangleHeight : bevelTriangleHeight;
            vStretchFactor = noPerspectiveWrite(max(triangleHeight / (2.0 * lineWidth), 1.0), perspectiveDivisor);
          }
        }

        if (isOutside && displacementLen > miterLimit * lineWidth) {
          ${j(e.roundJoins,M`
              vec3 startDir = perpendicular(leftLen < EPS ? right : left);
              vec3 endDir = perpendicular(rightLen < EPS ? left : right);
              float factor = ${d?M`min(1.0, subdivisionFactor * ((NUM_JOIN_SUBDIVISIONS + 1.0) / NUM_JOIN_SUBDIVISIONS))`:M`subdivisionFactor`};

              float rotationAngle = acos(clamp(dot(startDir.xy, endDir.xy), -1.0, 1.0));
              joinDisplacementDir = rotateZ(startDir, -lineSide * factor * rotationAngle);
            `,M`
              /**
               * Convert to bevel join if miterLimit is exceeded.
               * Here vertices with a subdivisionFactor > 0 are either START vertices or
               * an additional END vertex to fix line pattern interpolation.
               * The additional vertex is considered to be the END of the previous segment.
               * However, it is pushed to the position of the START of the next segment,
               * so that the entire bevel join will be part of the first segment, pattern-wise.
               */
              vec3 startDir = perpendicular(leftLen < EPS ? right : left);
              vec3 endDir = perpendicular(rightLen < EPS ? left : right);

              ${j(d,M`joinDisplacementDir = (isStartVertex || subdivisionFactor > 0.0) ? endDir : startDir;`,M`joinDisplacementDir = mix(startDir, endDir, subdivisionFactor);`)}
            `)}
          displacementLen = lineWidth;
        }
      } else {
        joinDisplacementDir = perpendicular(isStartVertex ? right : left);
        ${u===0?``:M`capDisplacementDir = vec3((isStartVertex ? -right : left).xy, 0.0);`}
      }

      ${j(w,M`
        if (isJoin && !isOutside) {
          return innerDisplacement;
        }
      `)}
      return (joinDisplacementDir.xy * lineSide + capDisplacementDir.xy) * displacementLen;
    }
  `),i.main.add(M`
      clip(pos, prev, next, ${j(T,M`u0, prevU0, nextU0,`)} isStartVertex);

      vec3 clippedPos = pos.xyz;
      vec3 clippedCenter = mix(pos.xyz, isStartVertex ? next.xyz : prev.xyz, 0.5);

      pos = projectAndScale(pos);
      next = projectAndScale(next);
      prev = projectAndScale(prev);

      vec3 left = (pos.xyz - prev.xyz);
      vec3 right = (next.xyz - pos.xyz);

      float lineSize = getSize(${j(g,`clippedPos`)});
      ${j(d&&g,`float patternLineSize = getSize(clippedCenter);`)}
      ${j(d&&!g,`float patternLineSize = lineSize;`)}

      ${j(_,M`
          ${j(s,M`float lineSizeScreen = lineSize * groundMetersToScreenRatio;`,M`
              float widthPerInverseDepth = lineSize / (metersPerRenderUnit * screenPixelSizePerDistance);
              float lineSizeScreen = widthPerInverseDepth / max(-clippedPos.z, nearFar[0]);
            `)}
          float lineWidth = lineSizeScreen * pixelRatio + aaWidth;
        `,M`
          float lineWidth = lineSize * pixelRatio + aaWidth;
        `)}

      vLineWidth = noPerspectiveWrite(lineWidth, pos.w);
      ${d?M`vLineSizeInv = noPerspectiveWrite(1.0 / ${_?`lineSize`:`max(lineSize, 1.0)`}, pos.w);`:``}
  `),C&&i.main.add(M`
      float isEndVertex = float(!isStartVertex);
      vec3 segmentOrigin = mix(pos.xyz, prev.xyz, isEndVertex);
      vec3 segment = mix(right, left, isEndVertex);
      ${b?M`vec3 segmentEnd = mix(next.xyz, pos.xyz, isEndVertex);`:``}
    `),i.main.add(M`
    vIsInsideJoin = ${y?M`0`:M`float(isInsideJoin)`};
    vStretchFactor = 1.0;
    vSubdivisionFactor = 0.0;
    vJoinCenterLineSDFs = vec2(LARGE_HALF_FLOAT);

    ${j(w,M`
        vec2 neighborWidths = widthPerInverseDepth / max(vec2(prev.w, next.w), vec2(nearFar[0])) * pixelRatio + aaWidth;
      `)}

    vec2 displacementXY = computeJoinAndCapDisplacement(
      isJoin,
      isStartVertex,
      left,
      right,
      lineSide,
      lineWidth,
      ${j(w,`neighborWidths,`)}
      lineParameters.x,
      pos.w
    );
    ${j(w,M`
        // Feathering must use each strip's width at the displaced vertex, not at the original join.
        float leftWidth = perspectiveWidthAtOffset(displacementXY, pos.xy - prev.xy, lineWidth, lineWidth - neighborWidths.x);
        float rightWidth = perspectiveWidthAtOffset(displacementXY, next.xy - pos.xy, lineWidth, neighborWidths.y - lineWidth);
        // Match vJoinCenterLineSDFs: right first, selected when vSubdivisionFactor > 0.5.
        vJoinLineWidths = noPerspectiveWrite(vec2(rightWidth, leftWidth), pos.w);
      `)}
    vec3 segmentDirection = isStartVertex ? right : left;

    /**
     * To prevent z-fighting between layers, we also adjust the z value.
     * We want to ensure that the orientation of the final triangles is the same, regardless of the line width.
     * To do so, the below formula projects the xy displacement onto the original segment direction
     * to find the z-offset necessary so the triangle orientation is independent of the width.
     */
    float displacementZ = dot(displacementXY, segmentDirection.xy) / dot(segmentDirection.xy, segmentDirection.xy) * segmentDirection.z;
    vec3 displacement = vec3(displacementXY, displacementZ);

    float lineDistNorm = noPerspectiveWrite(lineSide, pos.w);

    vLineDistance = lineWidth * lineDistNorm;
    ${S?M`vLineDistanceNorm = lineDistNorm;`:``}

    pos.xyz += displacement;
  `),i.main.add(M`if (isJoin) {
vec2 joinCenterToVertex = displacementXY;
vec2 leftCenterlineDir = left.xy;
vec2 rightCenterlineDir = right.xy;
float leftCenterlineLen = length(leftCenterlineDir);
float rightCenterlineLen = length(rightCenterlineDir);
leftCenterlineDir = leftCenterlineLen > EPS ? leftCenterlineDir / leftCenterlineLen : vec2(1.0, 0.0);
rightCenterlineDir = rightCenterlineLen > EPS ? rightCenterlineDir / rightCenterlineLen : leftCenterlineDir;
vJoinCenterLineSDFs = noPerspectiveWrite(
vec2(
dot(vec2(rightCenterlineDir.y, -rightCenterlineDir.x), joinCenterToVertex),
dot(vec2(leftCenterlineDir.y, -leftCenterlineDir.x), joinCenterToVertex)
),
pos.w
);
}`),b&&i.main.add(M`vec2 segmentDir = normalize(segment.xy);
vSegmentSDF = noPerspectiveWrite((isJoin && isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentOrigin.xy, segmentDir)), pos.w);
vReverseSegmentSDF = noPerspectiveWrite((isJoin && !isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentEnd.xy, -segmentDir)), pos.w);`),d&&(s?i.main.add(M`float stippleDistanceToScreenRatio = ${_?`groundMetersToScreenRatio`:`planarDistanceToScreenRatio`};`):i.main.add(M`vec3 segmentCenter = mix((nextPosition + position) * 0.5, (position + prevPosition) * 0.5, isEndVertex);
float stippleDistanceToScreenRatio = computeWorldToScreenRatio(segmentCenter);`),i.main.add(M`
      float segmentLengthScreenDouble = length(segment.xy);
      float segmentLengthScreen = segmentLengthScreenDouble * 0.5;
      float discreteStippleDistanceToScreenRatio = discretizeStippleDistanceToScreenRatio(stippleDistanceToScreenRatio);
      float segmentLengthRender = ${j(_,M`abs(mix(nextU0 - u0, u0 - prevU0, isEndVertex))`,M`length(mix(nextPosition - position, position - prevPosition, isEndVertex))`)};

      ${j(!s||_,M`
          float segmentStartRender = ${j(_,M`mix(u0, prevU0, isEndVertex)`,M`mix(u0, u0 - segmentLengthRender, isEndVertex)`)};
        `)}

      vStipplePatternStretch = stippleDistanceToScreenRatio / discreteStippleDistanceToScreenRatio;
    `),s?i.main.add(M`float segmentLengthPseudoScreen = segmentLengthScreen / pixelRatio * discreteStippleDistanceToScreenRatio / stippleDistanceToScreenRatio;
float startPseudoScreen = u0 * discreteStippleDistanceToScreenRatio - mix(0.0, segmentLengthPseudoScreen, isEndVertex);`):i.main.add(M`float startPseudoScreen = segmentStartRender * discreteStippleDistanceToScreenRatio;
float segmentLengthPseudoScreen = segmentLengthRender * discreteStippleDistanceToScreenRatio;`),i.uniforms.add(new N(`stipplePatternPixelSize`,e=>or(e))),i.main.add(M`
      float patternLength = patternLineSize * stipplePatternPixelSize;
      vec2 stippleDistanceLimits;

      ${j(_,M`
          stippleDistanceLimits = vec2(segmentStartRender, segmentStartRender + segmentLengthRender);
          vStipplePatternStretch = 1.0;

          ${j(v,M`
              // The v-coordinate used in case of an image pattern.
              bool isLeft = lineSide < 0.0;
              vStippleV = isLeft ? 0.0 : 1.0;
            `)}
        `,M`
          // Compute the coordinates at both start and end of the line segment, because we need both to clamp to in the
          // fragment shader
          stippleDistanceLimits = computeStippleDistanceLimits(startPseudoScreen, segmentLengthPseudoScreen, segmentLengthScreen, patternLength);
        `)}

      vStippleDistance = mix(stippleDistanceLimits.x, stippleDistanceLimits.y, isEndVertex);

      // Adjust the coordinate to the displaced position (the pattern is shortened/overextended on the in/outside of
      // joins)
      if (segmentLengthScreenDouble >= EPS) {
        // Project the actual vertex position onto the line segment. Note that the resulting factor is within [0..1]
        // at the original vertex positions, and slightly outside of that range at the displaced positions
        vec3 stippleDisplacement = pos.xyz - segmentOrigin;
        float stippleDisplacementFactor = dot(segment.xy, stippleDisplacement.xy) / (segmentLengthScreenDouble * segmentLengthScreenDouble);

        // Apply this offset to the actual vertex coordinate (can be screen or pseudo-screen space)
        vStippleDistance += (stippleDisplacementFactor - isEndVertex) * (stippleDistanceLimits.y - stippleDistanceLimits.x);
      }

      ${j(T,M`
          float segmentStartInverseW = 1.0 / mix(pos.w, prev.w, isEndVertex);
          float segmentEndInverseW = 1.0 / mix(next.w, pos.w, isEndVertex);
          vStipplePerspective = noPerspectiveWrite(
            vec4(stippleDistanceLimits, segmentStartInverseW, segmentEndInverseW),
            pos.w
          );
        `)}

      // Cancel out perspective-correct interpolation for screen-space stipple distances.
      vStippleLimitsAndCaps.xy = noPerspectiveWrite(stippleDistanceLimits, pos.w);
      vStippleDistance = noPerspectiveWrite(vStippleDistance, pos.w);

      // Disable stipple distance limits on caps
      vStippleLimitsAndCaps.zw = isJoin ? vec2(0.0) :
               isStartVertex ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    `)),i.main.add(M`
      // Convert back into NDC
      pos.xy = (pos.xy / viewport.zw) * pos.w;
      pos.z = pos.z * pos.w;

      vColor = getColor();
      vColor.a = noPerspectiveWrite(vColor.a, pos.w);

      ${p&&!s?`pos.z -= EPS * pos.w;`:``}

      // transform final position to camera space for slicing
      vpos = (inverseProjectionMatrix * pos).xyz;
      gl_Position = pos;
      forwardObjectAndLayerIdColor();
    }`),t.include(ct,e),t.include(Dn),a.include(ot),a.include(Qe),a.include(He,e),a.main.add(`discardBySlice(vpos);`),a.code.add(M`
    float lineFeatheringFactor(float lineWidth, float lineDistance) {
      /**
       * Determine whether we are inside the feathering region or not, under
       * consideration of triangle stretch and the distance to the centerline.
       */
      float stretchFactor = float(vIsInsideJoin) > 0.5 ? noPerspectiveRead(vStretchFactor) : 1.0;
      float featherWidth = 2.0;
      // Keep the filter in render-target pixels, including when its two sides overlap on a subpixel stroke.
      float featherStartDistance = lineWidth - featherWidth / stretchFactor;
      float straightLineWidth = ${w?M`noPerspectiveRead(vSubdivisionFactor > 0.5 ? vJoinLineWidths.x : vJoinLineWidths.y)`:`lineWidth`};
      float straightFeatherStartDistance = straightLineWidth - featherWidth;
      float value = abs(lineDistance);
      float feather = (value - featherStartDistance) / (lineWidth - featherStartDistance);
      vec2 joinCenterSDFs = noPerspectiveRead(vJoinCenterLineSDFs);
      float joinCenterDistance = abs(vSubdivisionFactor > 0.5 ? joinCenterSDFs.x : joinCenterSDFs.y);
      float straightFeather = (joinCenterDistance - straightFeatherStartDistance) / featherWidth;
      feather = float(vIsInsideJoin) > 0.5 ? max(feather, straightFeather) : feather;
      float coverage = min(lineWidth - aaWidth, 1.0);
      return clamp(1.0 - feather, 0.0, coverage);
    }
  `),a.main.add(M`
    float lineWidth = noPerspectiveRead(vLineWidth);
    float lineDistance = noPerspectiveRead(vLineDistance);
    ${j(S,M`float lineDistanceNorm = noPerspectiveRead(vLineDistanceNorm);`)}
  `),x&&a.main.add(M`float nominalLineWidth = lineWidth - aaWidth;`),p?a.main.add(M`vec4 albedo = vec4(1.0, 0.0, 1.0, 1.0);
vec4 finalColor = albedo;`):(b&&a.main.add(M`
        float sdf = noPerspectiveRead(min(vSegmentSDF, vReverseSegmentSDF));
        vec2 fragmentPosition = vec2(min(sdf, 0.0), lineDistance);

        float fragmentRadius = length(fragmentPosition);
        float fragmentCapSDF = (fragmentRadius - ${x?`nominalLineWidth`:`lineWidth`}) * 0.5; // Divide by 2 to transform from double pixel scale
        float capCoverage = clamp(0.5 - fragmentCapSDF, 0.0, 1.0);

        if (capCoverage < alphaCutoff) {
          discard;
        }
      `),x?a.main.add(M`vec2 stipplePosition = vec2(
min(getStippleCapDistance(), 0.0) * nominalLineWidth,
lineDistance
);
float stippleRadius = length(stipplePosition);
float stippleCapSDF = (stippleRadius - nominalLineWidth) * 0.5;
float stippleCoverage = clamp(0.5 - stippleCapSDF, 0.0, 1.0);
float lineCoverage = min(lineFeatheringFactor(lineWidth, lineDistance), capCoverage);
float stippleAlpha = lineCoverage > 0.0 ? min(stippleCoverage, lineCoverage) / lineCoverage : 0.0;`):a.main.add(M`float stippleAlpha = getStippleAlpha(lineWidth);`),l!==11&&a.main.add(M`discardByStippleAlpha(stippleAlpha, alphaCutoff);`),a.uniforms.add(new rt(`intrinsicColor`,e=>e.color)).main.add(M`vec4 color = intrinsicColor * vColor;
color.a = noPerspectiveRead(color.a);`),m&&a.uniforms.add(new rt(`innerColor`,e=>e.innerColor??e.color),new N(`innerWidth`,(e,t)=>e.innerWidth*t.camera.pixelRatio)).main.add(M`float distToInner = abs(lineDistance) - innerWidth;
float innerAA = clamp(0.5 - distToInner, 0.0, 1.0);
float innerAlpha = innerColor.a + color.a * (1.0 - innerColor.a);
color = mix(color, vec4(innerColor.rgb, innerAlpha), innerAA);`),a.main.add(`vec4 albedo = blendStipple(color, stippleAlpha);`),f&&(a.uniforms.add(new N(`falloff`,e=>e.falloff)),a.main.add(M`albedo.a *= pow(max(0.0, 1.0 - abs(lineDistanceNorm)), falloff);`)),a.main.add(M`albedo.a *= ${x?`lineCoverage`:`lineFeatheringFactor(lineWidth, lineDistance)`};`),h&&(i.main.add(`vec4 animatedAlphaTimeStamps = ${E.getTextureAttribute(`timeStamps`)};`),t.include(ur,e),a.main.add(`albedo.a *= animatedAlpha();`)),c?(r.add(`vnormal`,`vec3`),i.include(Yt,e),i.main.add(`vnormal = getLocalUp(vpos, localOrigin);`),t.include(On,e),a.main.add(`vec4 finalColor = evaluateSceneLightingFragment(vpos, vnormal, albedo);`)):a.main.add(`vec4 finalColor = albedo;`)),a.main.add(M`outputColorHighlightOLID(applySlice(finalColor, vpos), albedo.rgb);`),t}var Wr=Object.freeze(Object.defineProperty({__proto__:null,build:Ur,numRoundJoinSubdivisions:1},Symbol.toStringTag,{value:`Module`})),Gr=class extends Qt{constructor(t,n){super(t,n,Dt(Lr())),this.shader=new Zt(Wr,()=>e(()=>import(`./RibbonLine.glsl-CByJj1aM.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70]),import.meta.url)),this.ignoreUnused=!0,this.primitiveType=n.wireframe?mt.LINES:mt.TRIANGLE_STRIP}_makePipelineState(e,t){let{output:n,hasOccludees:r}=e;return Mt({blending:Ge(n,!1,e.emissionDimmingPass),depthTest:Ye(n),depthWrite:Be(e),colorWrite:jt,stencilWrite:r?xn:null,stencilTest:r?t?bn:mn:null,polygonOffset:Je(e)})}initializePipeline(e){if(e.occluder){let{hasOccludees:t}=e;this._occluderPipelineTransparent=Mt({blending:At,polygonOffset:Je(e),depthTest:yn,depthWrite:null,colorWrite:jt,stencilWrite:null,stencilTest:t?Sn:null}),this._occluderPipelineOpaque=Mt({blending:At,polygonOffset:Je(e),depthTest:t?yn:vn,depthWrite:null,colorWrite:jt,stencilWrite:t?gn:null,stencilTest:t?pn:null}),this._occluderPipelineMaskWrite=Mt({blending:null,polygonOffset:Je(e),depthTest:vn,depthWrite:null,colorWrite:null,stencilWrite:t?xn:null,stencilTest:t?bn:null})}return this._occludeePipeline=this._makePipelineState(e,!0),this._makePipelineState(e,!1)}getPipeline(e,t,n){if(n)return this._occludeePipeline;switch(e.occluder){case 11:return this._occluderPipelineTransparent??super.getPipeline(e,t,n);case 10:return this._occluderPipelineOpaque??super.getPipeline(e,t,n);default:e.occluder;case void 0:case null:return this._occluderPipelineMaskWrite??super.getPipeline(e,t,n)}}};Gr=_([ge(`esri.views.3d.webgl-engine.shaders.RibbonLineTechnique`)],Gr);var B=class extends st{constructor(e){super(),this.spherical=e,this.emissionSource=0,this.pbrMode=0,this.draped=!1,this.shadingEnabled=!1,this.worldSized=!1,this.hasScreenSizePerspective=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.hasVVOpacity=!1,this.hasOccludees=!1,this.occluder=!1,this.receiveShadows=!0,this.hasShadowHighlights=!1,this.receiveAmbientOcclusion=!0,this.receiveGlobalIllumination=!0,this.textureCoordinateType=0,this.hasVVInstancing=!1,this.hasSliceTranslatedView=!0,this.overlayEnabled=!1,this.snowCover=!1,this.renderOccluded=!1,this.useCustomDTRExponentForWater=!1,this.hasColorTexture=!1,this.useFillLights=!1}get lineWidthRequiresPosition(){return this.hasScreenSizePerspective||this.worldSized&&!this.draped}};_([A({count:8})],B.prototype,`emissionSource`,void 0),_([A({count:8})],B.prototype,`pbrMode`,void 0),_([A()],B.prototype,`draped`,void 0),_([A()],B.prototype,`shadingEnabled`,void 0),_([A()],B.prototype,`worldSized`,void 0),_([A()],B.prototype,`hasScreenSizePerspective`,void 0),_([A()],B.prototype,`hasVVSize`,void 0),_([A()],B.prototype,`hasVVColor`,void 0),_([A()],B.prototype,`hasVVOpacity`,void 0),_([A()],B.prototype,`hasOccludees`,void 0),_([A()],B.prototype,`occluder`,void 0),_([A()],B.prototype,`receiveShadows`,void 0),_([A()],B.prototype,`hasShadowHighlights`,void 0),_([A()],B.prototype,`receiveAmbientOcclusion`,void 0),_([A()],B.prototype,`receiveGlobalIllumination`,void 0);var V=class extends B{constructor(){super(...arguments),this.capType=0,this.animation=2,this.polygonOffsetIndex=0,this.numJoinSubdivisions=1,this.polygonOffset=0,this.writeDepth=!1,this.transparent=!1,this.enableOITOffset=!0,this.stippleEnabled=!1,this.stippleOffColorEnabled=!1,this.stipplePreferContinuous=!0,this.roundJoins=!1,this.applyMarkerOffset=!1,this.falloffEnabled=!1,this.innerColorEnabled=!1,this.wireframe=!1,this.imagePattern=!1,this.useFlatJoinVarying=!1}get hasAnimation(){return this.animation!==0}get usePerspectiveCorrectStipple(){return this.worldSized&&!this.draped}};_([A({count:3})],V.prototype,`capType`,void 0),_([A({count:4})],V.prototype,`animation`,void 0),_([A({count:16})],V.prototype,`polygonOffsetIndex`,void 0),_([A({count:8})],V.prototype,`numJoinSubdivisions`,void 0),_([A({count:5})],V.prototype,`polygonOffset`,void 0),_([A()],V.prototype,`writeDepth`,void 0),_([A()],V.prototype,`transparent`,void 0),_([A()],V.prototype,`enableOITOffset`,void 0),_([A()],V.prototype,`stippleEnabled`,void 0),_([A()],V.prototype,`stippleOffColorEnabled`,void 0),_([A()],V.prototype,`stipplePreferContinuous`,void 0),_([A()],V.prototype,`roundJoins`,void 0),_([A()],V.prototype,`applyMarkerOffset`,void 0),_([A()],V.prototype,`falloffEnabled`,void 0),_([A()],V.prototype,`innerColorEnabled`,void 0),_([A()],V.prototype,`wireframe`,void 0),_([A()],V.prototype,`imagePattern`,void 0),_([A()],V.prototype,`useFlatJoinVarying`,void 0);var Kr=class extends Pn{constructor(e,t){super(e,Jr),this.produces=new Map([[2,e=>yt(e)||ht(e)&&this.parameters.renderOccluded===8],[3,e=>vt(e)],[10,e=>St(e)&&this.parameters.renderOccluded===8],[11,e=>St(e)&&this.parameters.renderOccluded===8],[4,e=>ht(e)&&this.parameters.writeDepth&&this.parameters.renderOccluded!==8],[8,e=>ht(e)&&!this.parameters.writeDepth&&this.parameters.renderOccluded!==8],[18,e=>xt(e)]]),this._configuration=new V(t.state.isGlobal),this._isAssumedMetalDriver=t.stage.renderer.renderContext.rctx.isAssumedMetalDriver}updateConfiguration(e){super.updateConfiguration(e),this._configuration.useFlatJoinVarying=!this._isAssumedMetalDriver;let t=this.parameters.stipplePattern!=null&&this.parameters.stippleTexture!=null&&e.output!==10,n=t&&this.parameters.isImagePattern()&&this._configuration.draped,r=this.parameters.usesWorldSizedWidth(n);this._configuration.polygonOffset=this.parameters.polygonOffset,this._configuration.stippleEnabled=t,this._configuration.stippleOffColorEnabled=t&&this.parameters.stippleOffColor!=null,this._configuration.stipplePreferContinuous=t&&this.parameters.stipplePreferContinuous,this._configuration.numJoinSubdivisions=ti(this.parameters.join,t),this._configuration.hasSlicePlane=this.parameters.hasSlicePlane,this._configuration.roundJoins=this.parameters.join===`round`,this._configuration.capType=this.parameters.cap,this._configuration.applyMarkerOffset=this.parameters.markerParameters!=null&&ei(this.parameters.markerParameters),this._configuration.polygonOffsetIndex=this.parameters.polygonOffsetIndex,this._configuration.writeDepth=this.parameters.writeDepth,this._configuration.innerColorEnabled=this.parameters.innerWidth>0&&this.parameters.innerColor!=null,this._configuration.falloffEnabled=this.parameters.falloff>0,this._configuration.wireframe=this.parameters.wireframe,this._configuration.animation=this.parameters.animation,this._configuration.emissionSource=+!!this.emissions,this._configuration.hasScreenSizePerspective=!!this.parameters.screenSizePerspective&&!r,this._configuration.worldSized=r,this._configuration.imagePattern=n}get visible(){return this.parameters.color[3]>=.003913894324853229||this.parameters.stipplePattern!=null&&(this.parameters.stippleOffColor?.[3]??0)>.003913894324853229}get emissions(){return this.parameters.emissiveStrength>0?this.parameters.renderOccluded===8?1:2:0}setParameters(e,t){e.animation=this.parameters.animation,super.setParameters(e,t)}intersectRayDraped({attributes:e},t,n,r,i,a,o){if(!t.options.selectionMode)return;let s=this._getLineSize(e,!0),c=n[0],l=n[1],u=Qr(s,a,o,this.parameters.usesWorldSizedWidth()),d=Number.MAX_VALUE,f=0;for(let t of $r(W,ri,this.parameters,e)){let e=c-W[0],n=l-W[1],r=ri[0]-W[0],i=ri[1]-W[1],a=r*e+i*n,o=r*r+i*i,s=h(a/o,0,1),u=r*s-e,p=i*s-n,m=u*u+p*p;m<d&&(d=m,f=t)}d<u*u&&r(i.distance,i.renderDistance,i.normal,f)}intersectRay(e,t,n,r,i,a){let{options:o,camera:s}=n;if(!o.selectionMode||!e.visible||!s)return;if(!Tt(t)){me.getLogger(`esri.views.3d.webgl-engine.materials.RibbonLineMaterial`).error(`intersection assumes a translation-only matrix`);return}let c=this._getLineSize(e.attributes);this.parameters.worldSized?this._intersectRayWithWorldSizedLine(e,t,n,c,a):this._intersectRayWithScreenSizedLine(e,t,n,c,a)}_intersectRayWithScreenSizedLine(e,t,r,i,a){let{camera:s}=r,l=e.attributes,u=l.get(`position`).data,f=oi;d(f,r.point);let h=i*s.pixelRatio,_=Ci*s.pixelRatio,v=h/2+_;y(vi[0],f[0]-v,f[1]+v,0),y(vi[1],f[0]+v,f[1]+v,0),y(vi[2],f[0]+v,f[1]-v,0),y(vi[3],f[0]-v,f[1]-v,0);for(let e=0;e<4;e++)if(!s.unprojectFromRenderScreen(vi[e],J[e]))return;we(s.eye,J[0],J[1],yi),we(s.eye,J[1],J[2],bi),we(s.eye,J[2],J[3],xi),we(s.eye,J[3],J[0],Si);let b=Number.MAX_VALUE,x=0;for(let e of this._forEachTransformedLineSegment(H,U,u,t,Zr(this.parameters,l))){if(k(yi,H)<0&&k(yi,U)<0||k(bi,H)<0&&k(bi,U)<0||k(xi,H)<0&&k(xi,U)<0||k(Si,H)<0&&k(Si,U)<0)continue;let t=s.projectToRenderScreen(H,si),n=s.projectToRenderScreen(U,ci);if(t==null||n==null)continue;if(t[2]<0&&n[2]>0){c(K,H,U);let e=s.frustum,n=-k(e[4],H)/O(K,Ee(e[4]));if(g(K,K,n),p(H,H,K),!s.projectToRenderScreen(H,t))continue}else if(t[2]>0&&n[2]<0){c(K,U,H);let e=s.frustum,t=-k(e[4],U)/O(K,Ee(e[4]));if(g(K,K,t),p(U,U,K),!s.projectToRenderScreen(U,n))continue}else if(t[2]<0&&n[2]<0)continue;t[2]=0,n[2]=0;let r=Ie(t,n,mi),a=Le(r,f);if(!(a>=b)){if(this.parameters.screenSizePerspective){let e=this.computeScreenSizePerspectiveWidth(r,H,U,f,s,i,_);if(a>=e*e)continue}b=a,m(di,H),m(fi,U),x=e}}if(b<v*v){let{rayBegin:e,rayEnd:t}=r,i=Number.MAX_VALUE;if(Re(Ie(di,fi,mi),Ie(e,t,hi),q)){c(q,q,e);let r=o(q);g(q,q,1/r),i=r/n(e,t)}a(i,i,q,x)}}_intersectRayWithWorldSizedLine(e,t,n,r,i){let{camera:a,ray:o,metersPerRenderUnit:s}=n,c=e.attributes,l=c.get(`position`).data,u=r/(2*s),d=1/0,f=0;for(let e of this._forEachTransformedLineSegment(H,U,l,t,Zr(this.parameters,c))){let t=Fn(H,U,u,a,o,pi);if(t!=null&&t<d&&(d=t,f=e,m(q,pi),t===0))break}d<1/0&&i(d,d,q,f)}intersectScreenPolygon(e,t,n,r){let{options:i}=n;if(!i.selectionMode||!e.visible)return null;if(!Tt(t))return me.getLogger(`esri.views.3d.webgl-engine.materials.RibbonLineMaterial`).error(`intersection assumes a translation-only matrix`),null;let a=this._getLineSize(e.attributes);return this.parameters.worldSized?this._intersectWorldSizedPolygon(e,t,n,r,a):this._intersectScreenSizedPolygon(e,t,n,r,a)}_intersectScreenSizedPolygon(e,t,r,i,a){let{camera:o,screenPolygonPrimitiveProcessor:s}=r,c=e.attributes,l=c.get(`position`).data,u=Ci,d=u*o.pixelRatio,f=new _n(4);for(let e of this._forEachTransformedLineSegment(H,U,l,t,Zr(this.parameters,c)))for(let[t,r]of s.processLineSegment(wi,H,U)){if(!cn(o,t,r,si,ci))continue;let s=Ie(si,ci,mi),c=a/2+u;this.parameters.screenSizePerspective&&(ie(oi,si,ci,.5),c=Math.max(c,this.computeScreenSizePerspectiveWidth(s,t,r,oi,o,a,d)/o.pixelRatio)),o.renderToScreen(si,li),o.renderToScreen(ci,ui),an(i,li,ui,c)&&(ze(Ie(t,r,hi),o.eye,G),f.updateIfCloserFromValues(n(o.eye,G),e,G,null))}return f}_intersectWorldSizedPolygon(e,t,r,i,a){let{camera:o,screenPolygonPrimitiveProcessor:s,metersPerRenderUnit:c}=r,{attributes:l}=e,u=l.get(`position`).data,d=a/(2*c),f=new _n(4);for(let e of this._forEachTransformedLineSegment(H,U,u,t,Zr(this.parameters,l)))for(let[t,r]of s.processLineSegment(wi,H,U)){ze(Ie(t,r,hi),o.eye,G);let a=n(o.eye,G);f.valid&&a>=f.distance||Ln(t,r,d,o,i)&&f.updateIfCloserFromValues(a,e,G,null)}return f}intersectScreenPolygonDraped({attributes:e},t,n,r,i,a){if(!n.options.selectionMode)return null;let o=Qr(this._getLineSize(e,!0),i,a,this.parameters.usesWorldSizedWidth());for(let n of $r(W,ri,this.parameters,e,t))if(an(r,W,ri,o))return new $t(n);return null}createBufferWriter(){return new Yr(Lr(this.parameters),zr(this.parameters),this.parameters,this._isAssumedMetalDriver)}createGLMaterial(e){return new qr(e)}validateParameters(e){e.join!==`miter`&&(e.miterLimit=0),e.markerParameters!=null&&(e.markerScale=e.markerParameters.width/e.width)}update(e){return this.parameters.hasAnimation?(this.setParameters({timeElapsed:le(e.time)},!1),e.dt!==0):!1}computeScreenSizePerspectiveWidth(e,t,n,r,i,a,s){let c=Fe(e,r);ie(G,t,n,c),C(ii,G,i.viewMatrix);let l=o(ii),u=this.computeCameraAbsCosAngle(G,i,this._configuration.spherical);return ni.update(u,l,this.parameters.screenSizePerspective,this.parameters.screenSizePerspectiveMinPixelReferenceSize),ni.apply(a)*i.pixelRatio/2+s}computeCameraAbsCosAngle(e,t,n){return n?T(q,e):y(q,0,0,1),c(ai,e,t.eye),T(ai,ai),Math.abs(O(q,ai))}_getLineSize(e,t=!1){let n=this.parameters.width;if(this.parameters.vvSize){let r=e.get(`sizeFeatureAttribute`).data[0];Number.isNaN(r)?t&&(n*=this.parameters.vvSize.fallback[0]):n*=h(this.parameters.vvSize.offset[0]+r*this.parameters.vvSize.factor[0],this.parameters.vvSize.minSize[0],this.parameters.vvSize.maxSize[0])}else e.has(`size`)&&(n*=e.get(`size`).data[0]);return n}*_forEachTransformedLineSegment(e,t,n,r,i){let a=i?n.length-2:n.length-5;for(let i=0;i<a;i+=3){e[0]=n[i]+r[12],e[1]=n[i+1]+r[13],e[2]=n[i+2]+r[14];let a=(i+3)%n.length;t[0]=n[a]+r[12],t[1]=n[a+1]+r[13],t[2]=n[a+2]+r[14],yield i/3}}},qr=class extends en{constructor(){super(...arguments),this._stipplePattern=null}dispose(){super.dispose(),this._stippleTextures?.release(this._stipplePattern),this._stipplePattern=null}beginSlot(e){let{stipplePattern:t}=this._material.parameters;return this._stipplePattern!==t&&(this._material.setParameters({stippleTexture:this._stippleTextures.swap(t,this._stipplePattern)}),this._stipplePattern=t),this.getTechnique(Gr,e)}},Jr=class extends nt{constructor(){super(...arguments),this._width=0,this.color=s,this.join=`miter`,this.cap=0,this.miterLimit=5,this.shadingEnabled=!1,this.writeDepth=!0,this.polygonOffset=0,this.polygonOffsetIndex=0,this.stippleTexture=null,this.stipplePreferContinuous=!0,this.markerParameters=null,this.markerScale=1,this.hasSlicePlane=!1,this.vvFastUpdate=!1,this.isClosed=!1,this.falloff=0,this.innerWidth=0,this.wireframe=!1,this.timeElapsed=pe(0),this.animation=0,this.animationSpeed=1,this.trailLength=1,this.startTime=pe(0),this.endTime=pe(1/0),this.worldSized=!1}get width(){return this.isImagePattern()?this.stipplePattern.width:this._width}set width(e){this._width=e}get transparent(){return this.color[3]<1||this.hasAnimation||this.stipplePattern!=null&&(this.stippleOffColor?.[3]??0)<1}get hasAnimation(){return this.animation!==0}usesWorldSizedWidth(e=this.isImagePattern()){return this.worldSized||e}isImagePattern(){return zt(this.stipplePattern)&&this.stippleTexture!=null}},Yr=class{constructor(e,t,n,r){this.layout=e,this.textureBufferLayout=t,this._parameters=n,this._isAssumedMetalDriver=r,this.numJoinSubdivisions=ti(this._parameters.join,this._parameters.stipplePattern!=null)}_isClosed(e){return Zr(this._parameters,e)}allocate(e){return this.layout.createBuffer(e)}elementCountTextureBuffer(e){return e.get(`position`).data.length/3+(this._isClosed(e)?3:2)}elementCount(e){let t=e.get(`position`).indices.length/2+1,n=this._isClosed(e),r=n?2:4,i=+!n,a=n?t:t-1,o=this.numJoinSubdivisions*2+(this._isAssumedMetalDriver?8:4);return r+=(a-i)*o,r+=2,this._parameters.wireframe&&(r=2+(r-2)*4),r}write(e,t,n,r,i,a){a!=null&&this._writeTextureBuffer(e,n,a),r!=null&&this._writeVertexBuffer(e,n,r,i)}_writeTextureBuffer(e,t,r){let i=t.get(`position`),a=i.data.length/3,o=this._isClosed(t),{buffer:s,offset:c}=r,l=s.getField(`position`,Me),u=s.getField(`u0`,je),d=s.getField(`sizeFeatureAttribute`,je),f=s.getField(`size`,je),p=s.getField(`colorFeatureAttribute`,je),h=s.getField(`color`,Ae),g=s.getField(`olidColor`,Ae),_=s.getField(`timeStamps`,ke),v=s.getField(`opacityFeatureAttribute`,je),y=t.get(`sizeFeatureAttribute`)?.data,b=t.get(`size`)?.data,x=t.get(`colorFeatureAttribute`)?.data,S=t.get(`color`)?.data,C=t.get(`opacityFeatureAttribute`)?.data,w=t.get(`distanceToStart`)?.data,T=t.get(`timeStamps`);P(l!==null,`Expected valid position field in texture buffer`),P(u!==null,`Expected valid u0 field in texture buffer`);let E=0;for(let t=0;t<a;++t){this._getTransformedPosition(_i,i.data,t,e),t>0&&(w==null?E+=n(gi,_i):E=w[t]??E);let r=c+t+1;if(l.setVec(r,_i),u.set(r,E),m(gi,_i),d&&d.set(r,y?.length===1?y[0]:y?.[t]??0),f&&f.set(r,b?.length===1?b[0]:b?.[t]??1),p&&p.set(r,x?.length===1?x[0]:x?.[t]??0),h){if(S!=null){let e=Math.min(t*4,S.length-4);h.setValues(r,S[e],S[e+1],S[e+2],S[e+3])}else h.setValues(r,1,1,1,1)}v&&v.set(r,C?.length===1?C[0]:C?.[t]??0)}if(_!=null&&T!=null){P(T.size===4);let e=T.data;for(let t=0;t<a;++t){let n=t*4,r=c+t+1;_.set(r,0,e[n]),_.set(r,1,e[n+1]),_.set(r,2,e[n+2]),_.set(r,3,e[n+3])}}if(o){let e=c,t=c+1,r=c+2,i=c+a,o=i+1,d=i+2;s.copyItem(i,e),s.copyItem(t,o),s.copyItem(r,d),l.getVec(i,gi),l.getVec(t,_i);let f=w?.[a]??E+n(gi,_i);u.set(o,f)}else{let e=c,t=c+1,n=c+a,r=n+1;s.copyItem(t,e),s.copyItem(n,r)}let ee=t.get(`olidColor`);et()&&ee!=null&&g!=null&&tn(ee,4,g,c)}_writeVertexBuffer(e,t,n,r){let{buffer:i,offset:a}=n,{layout:o}=this,s=t.get(`position`),c=s.indices,l=s.data.length/3,u=this._isClosed(t),d=l+(u?3:2);c&&c.length!==2*(l-1)&&console.warn(`RibbonLineMaterial does not support indices`);let f=i.getField(`textureElementIndex`,Ne);P(f!=null,`Missing texture buffer index field`),P(r!=null,`Using a texture layout, but the texture range for this instance was not provided`);let p=r.from;P(r.numElements===d,`Expected number of elements in TextureBuffer to equal number of points`);let m=new Float32Array(i.buffer),h=new Float16Array(i.buffer),g=new Uint32Array(i.buffer),_=o.stride/4,v=a*_,y=v,b=m.BYTES_PER_ELEMENT/h.BYTES_PER_ELEMENT,x=(e,t,n,r=!1)=>{let i=n+1;g[v]=p+i,v++;let a=v*b;h[a++]=e,h[a++]=t+(r?Math.sign(t)*8:0),v=Math.ceil(a/b)};v+=_;let S=0,C=0;u?(S=0,C=l):(x(1,-4,0),x(1,4,0),S=1,C=l-1);let w=this._isAssumedMetalDriver;for(let e=S;e<C;e++){x(0,-1,e),x(0,1,e),w&&(x(0,-1,e,!0),x(0,1,e,!0));let t=this.numJoinSubdivisions;for(let n=0;n<t;++n){let r=(n+1)/(t+1);x(r,-1,e,w),x(r,1,e,w)}x(1,-2,e,w),x(1,2,e,w),w&&(x(1,-2,e),x(1,2,e))}u?(x(0,-1,C),x(0,1,C)):(x(0,-5,C),x(0,5,C)),Xr(m,y+_,m,y,_),v=Xr(m,v-_,m,v,_),this._parameters.wireframe&&this._addWireframeVertices(i,y,v,_)}_getTransformedPosition(e,t,n,r){let i=n*3;y(e,t[i+0],t[i+1],t[i+2]),r&&C(e,e,r)}_addWireframeVertices(e,t,n,r){let i=new Uint8Array(e.buffer,n*Float32Array.BYTES_PER_ELEMENT),a=new Uint8Array(e.buffer,t*Float32Array.BYTES_PER_ELEMENT,(n-t)*Float32Array.BYTES_PER_ELEMENT),o=r*Float32Array.BYTES_PER_ELEMENT,s=0,c=e=>s=Xr(a,e,i,s,o);for(let e=0;e<=a.length-4*o;e+=o*2)c(e),c(e+2*o),c(e+1*o),c(e+2*o),c(e+1*o),c(e+3*o)}};function Xr(e,t,n,r,i){for(let a=0;a<i;a++)n[r++]=e[t++];return r}function Zr(e,t){return e.isClosed?t.get(`position`).indices.length>2:!1}function Qr(e,t,n,r){return r?e/(2*n)+Ci*t:(e/2+Ci)*t}function*$r(e,t,n,r,i){let a=r.get(`position`).data,o=Zr(n,r)?a.length-2:a.length-5,s=i?.[0]??0,c=i?.[1]??0;f(e,a[0]+s,a[1]+c);for(let n=3;n<o+3;n+=3){let r=n%a.length;f(t,a[r]+s,a[r+1]+c),yield n/3,d(e,t)}}function ei(e){return e.anchor===1&&e.hideOnShortSegments&&e.placement===`begin-end`&&e.worldSpace}function ti(e,t){let n=+!!t;switch(e){case`miter`:case`bevel`:return n;case`round`:return 1+n}}var ni=new $e,H=b(),U=b(),W=D(),ri=D(),G=b(),ii=b(),ai=b(),K=b(),q=b(),oi=b(),si=xe(),ci=xe(),li=be(),ui=be(),di=b(),fi=b(),pi=b(),mi=Pe(),hi=Pe(),gi=b(),_i=b(),vi=[xe(),xe(),xe(),xe()],J=[b(),b(),b(),b()],yi=Te(),bi=Te(),xi=Te(),Si=Te(),Ci=4,wi=[b(),b()],Ti=()=>me.getLogger(`esri.views.3d.layers.graphics.featureExpressionInfoUtils`);function Ei(e){return{cachedResult:e.cachedResult,arcade:e.arcade?{func:e.arcade.func,context:e.arcade.modules.arcadeUtils.createExecContext(null,{sr:e.arcade.context.spatialReference}),modules:e.arcade.modules}:null}}async function Di(e,t,n,i){let a=e?.expression;if(typeof a!=`string`)return null;let o=Pi(a);if(o!=null)return{cachedResult:o};let s=await l();r(n);let c=s.arcadeUtils,u=c.createSyntaxTree(a);if(!u)return null;if(c.dependsOnView(u))return i?.error(`Expressions containing '$view' are not supported on ElevationInfo`),{cachedResult:0};let d=c.createFunction(u);return d?{arcade:{modules:s,func:d,context:c.createExecContext(null,{sr:t})}}:null}function Oi(e,t,n){return e.arcadeUtils.arcadeFeature.createFromGraphicLikeObject(e.arcadeUtils.createArcadeGeometryFromDehydratedGeometry(t.geometry),t.attributes,n,null)}function ki(e,t){if(e!=null&&!Ni(e)){if(!t||!e.arcade){Ti().errorOncePerTick(`Arcade support required but not provided`);return}e.arcade.modules.arcadeUtils.updateExecContext(e.arcade.context,t)}}function Ai(e){if(e!=null){if(Ni(e))return e.cachedResult;let t=e.arcade,n=t?.modules.arcadeUtils.executeFunction(t.func,t.context);return typeof n!=`number`&&(e.cachedResult=0,n=0),n}return 0}function ji(e,t=!1){let n=e?.featureExpressionInfo,r=n?.expression;return!t&&r!==`0`&&(n=null),n??null}var Mi={cachedResult:0};function Ni(e){return e.cachedResult!=null}function Pi(e){return e===`0`?0:null}var Fi=class e{constructor(){this._meterUnitOffset=0,this._renderUnitOffset=0,this._unit=`meters`,this._metersPerElevationInfoUnit=1,this._featureExpressionInfoContext=null,this.mode=null,this.centerInElevationSR=null}get featureExpressionInfoContext(){return this._featureExpressionInfoContext}get meterUnitOffset(){return this._meterUnitOffset}get unit(){return this._unit}set unit(e){this._unit=e,this._metersPerElevationInfoUnit=ce(e)}get requiresSampledElevationInfo(){return this.mode!==`absolute-height`}reset(){this.mode=null,this._meterUnitOffset=0,this._renderUnitOffset=0,this._featureExpressionInfoContext=null,this.unit=`meters`}set offsetMeters(e){this._meterUnitOffset=e,this._renderUnitOffset=0}set offsetElevationInfoUnits(e){this._meterUnitOffset=e*this._metersPerElevationInfoUnit,this._renderUnitOffset=0}addOffsetRenderUnits(e){this._renderUnitOffset+=e}geometryZWithOffset(e,t){let n=this.calculateOffsetRenderUnits(t);return this.featureExpressionInfoContext==null?e+n:n}calculateOffsetRenderUnits(e){let t=this._meterUnitOffset,n=this.featureExpressionInfoContext;return n!=null&&(t+=Ai(n)*this._metersPerElevationInfoUnit),t/e.unitInMeters+this._renderUnitOffset}setFromElevationInfo(e){this.mode=e.mode,this.unit=ue(e.unit)?e.unit:`meters`,this.offsetElevationInfoUnits=e.offset??0}setFeatureExpressionInfoContext(e){this._featureExpressionInfoContext=e}updateFeatureExpressionInfoContextForGraphic(e,t,n){e.arcade?(this._featureExpressionInfoContext=Ei(e),this.updateFeatureExpressionFeature(t,n)):this._featureExpressionInfoContext=e}updateFeatureExpressionFeature(e,t){let n=this.featureExpressionInfoContext;n?.arcade&&(n.cachedResult=void 0,ki(this._featureExpressionInfoContext,e.geometry?Oi(n.arcade.modules,e,t):null))}static fromElevationInfo(t){let n=new e;return t!=null&&n.setFromElevationInfo(t),n}};function Ii(e,t){return e.size===t?new Li(e):null}var Li=class{constructor(e){this._attribute=e}get count(){return this._attribute.indices.length}get(e,t=0){let{data:n,indices:r,stride:i}=this._attribute;return n[r[e]*i+t]}getVec(e,t){let{data:n,indices:r,size:i,stride:a}=this._attribute,o=r[e]*a;for(let e=0;e<i;e++)t[e]=n[o+e];return t}};function Ri(e,t){return Hi(e,t,1,Ii)}function zi(e,t){return Hi(e,t,2,Ii)}function Bi(e,t){return Hi(e,t,3,Ii)}function Vi(e,t){return Hi(e,t,4,Ii)}function Hi(e,t,n,r){if(e.type===1){let{vertex:r}=e.buffers,i=r.layout.fields.get(t);return i==null||i.constructor.ElementCount!==n?null:r.getField(t,i.constructor)}let i=e.attributes.get(t);return i==null?null:r(i,n)}var Ui=class extends on{constructor(){super(...arguments),this.primitiveVertexCount=1}computeAttachmentOrigin(e,t,n){return En(e,t,n)}},Y=class extends st{constructor(e,t){super(),this.spherical=e,this.polygonOffset=0,this.enableOITOffset=!1,this.screenCenterOffsetUnitsEnabled=!1,this.signedDistanceFieldEnabled=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.hasVerticalOffset=!1,this.hasScreenSizePerspective=!1,this.hasRotation=!1,this.debugDrawLabelBorder=!1,this.depthTestEnabled=!0,this.pixelSnappingEnabled=!0,this.draped=!1,this.occludedFragmentFade=!1,this.hasOcclusionTexture=!1,this.hasFocusAreaStyle=!1,this.hasVertexColor=!0,this.hasVertexSize=!0,this.hasVertexRotation=!0,this.hasVertexUVi=!0,this.hasVertexCenterOffset=!0,this.olidColorInstanced=!1,this.textureCoordinateType=0,this.emissionSource=0,this.hasVVInstancing=!1,this.snowCover=!1,this.renderOccluded=!1,this.transparentOccluded=t}};_([A()],Y.prototype,`transparentOccluded`,void 0),_([A({count:5})],Y.prototype,`polygonOffset`,void 0),_([A()],Y.prototype,`enableOITOffset`,void 0),_([A()],Y.prototype,`screenCenterOffsetUnitsEnabled`,void 0),_([A()],Y.prototype,`signedDistanceFieldEnabled`,void 0),_([A()],Y.prototype,`sampleSignedDistanceFieldTexelCenter`,void 0),_([A()],Y.prototype,`hasVVSize`,void 0),_([A()],Y.prototype,`hasVVColor`,void 0),_([A()],Y.prototype,`hasVerticalOffset`,void 0),_([A()],Y.prototype,`hasScreenSizePerspective`,void 0),_([A()],Y.prototype,`hasRotation`,void 0),_([A()],Y.prototype,`debugDrawLabelBorder`,void 0),_([A()],Y.prototype,`depthTestEnabled`,void 0),_([A()],Y.prototype,`pixelSnappingEnabled`,void 0),_([A()],Y.prototype,`draped`,void 0),_([A()],Y.prototype,`occludedFragmentFade`,void 0),_([A()],Y.prototype,`hasOcclusionTexture`,void 0),_([A()],Y.prototype,`hasFocusAreaStyle`,void 0),_([A()],Y.prototype,`hasVertexColor`,void 0),_([A()],Y.prototype,`hasVertexSize`,void 0),_([A()],Y.prototype,`hasVertexRotation`,void 0),_([A()],Y.prototype,`hasVertexUVi`,void 0),_([A()],Y.prototype,`hasVertexCenterOffset`,void 0);var Wi=class extends Ui{constructor(e,t,n=!1){super(e,ba),this.produces=new Map([[12,e=>gt(e)&&!this.parameters.drawAsLabel&&!this._configuration.transparentOccluded],[13,e=>gt(e)&&!this.parameters.drawAsLabel&&this._configuration.transparentOccluded],[14,e=>gt(e)&&this.parameters.drawAsLabel],[18,e=>this.parameters.draped&&gt(e)]]),this._visible=!0,this._configuration=new Y(t,n)}updateConfiguration(e){super.updateConfiguration(e);let{parameters:t,_configuration:n}=this,r=t.draped;n.enableOITOffset=e.enableOITOffset,n.hasSlicePlane=this.parameters.hasSlicePlane,n.hasVerticalOffset=!!this.parameters.verticalOffset,n.hasScreenSizePerspective=!!this.parameters.screenSizePerspective,n.screenCenterOffsetUnitsEnabled=this.parameters.centerOffsetUnits===`screen`,n.polygonOffset=this.parameters.polygonOffset,n.draped=r,n.pixelSnappingEnabled=this.parameters.pixelSnappingEnabled,n.signedDistanceFieldEnabled=this.parameters.textureIsSignedDistanceField,n.sampleSignedDistanceFieldTexelCenter=this.parameters.sampleSignedDistanceFieldTexelCenter,n.hasRotation=this.parameters.hasRotation,n.hasVVSize=!!this.parameters.vvSize,n.hasVVColor=!!this.parameters.vvColor,n.occludedFragmentFade=!r&&!!this.parameters.occludedFragmentOpacity,n.hasFocusAreaStyle=this.parameters.focusAreaStyle!=null,n.depthTestEnabled=this.parameters.depthEnabled,n.hasVertexColor=this.parameters.hasVertexColor,n.hasVertexSize=this.parameters.hasVertexSize,n.hasVertexRotation=this.parameters.hasVertexRotation,n.hasVertexUVi=this.parameters.hasVertexUVi,n.hasVertexCenterOffset=this.parameters.hasVertexCenterOffset,ht(e.output)&&(n.debugDrawLabelBorder=!!at.LABELS_SHOW_BORDER),n.hasOcclusionTexture=!t.drawAsLabel&&n.transparentOccluded&&bt(e.output)}intersectRay(e,t,r,i,a,s){let{options:{selectionMode:c,hud:l,excludeLabels:u},point:d,camera:f}=r,{parameters:p}=this;if(c&&l&&(!u||!p.isLabel)&&e.visible&&d&&f){for(let{renderScreenPosition:i,screenSize:a,pixelRatioTolerance:c,halfOutlineSize:l,rotationAngle:u,anchor:h,centerView:_}of this._forEachScreenSpaceHUDInstance(ma,e,t,f))if(Ji(d,i[0],i[1],a,c,l,u,p,h)){let e=r.ray;if($i[0]=d[0],$i[1]=d[1],$i[2]=i[2],f.unprojectFromRenderScreen($i,X)){let t=b();m(t,e.direction);let r=1/o(t);g(t,t,r);let i=n(e.origin,X)*r,a=b();C(a,_,f.inverseViewMatrix),s(i,i,t,-1,a)}}}}*_forEachScreenSpaceHUDInstance(e,t,n,r){let{parameters:a}=this,o=Bi(t,`position`),s=zi(t,`size`),l=Bi(t,`normal`),u=Ri(t,`rotation`),f=Bi(t,`centerOffset`),p=Vi(t,`featureAttribute`),h=a.size,_=ae(ra,n),v=a.centerOffsetUnits===`screen`;for(let t=0;t<o.count;t++){let{scaleX:b,scaleY:x}=Sa(p?.getVec(t,aa)??null,a,r.pixelRatio);if(o.getVec(t,X),C(X,X,n),C(X,X,r.viewMatrix),f?f.getVec(t,Q):y(Q,0,0,0),!v&&(X[0]+=Q[0],X[1]+=Q[1],Q[2]!==0)){let e=Q[2];T(Q,X),c(X,X,g(Q,Q,e))}l.getVec(t,Qi),te(Qi,Qi,_);let{normal:S,cosAngle:w}=qi(Qi,r,ga),E=wa(a,X,w,r,Zi);if(i(X,X,S,E),r.applyProjection(X,Z),Z[0]>-1){v&&(Q[0]||Q[1])&&(Z[0]+=Q[0]*r.pixelRatio,Q[1]!==0&&(Z[1]+=Zi.alignmentEvaluator.apply(Q[1])*r.pixelRatio),r.unapplyProjection(Z,X)),Z[0]+=a.screenOffset[0]*r.pixelRatio,Z[1]+=a.screenOffset[1]*r.pixelRatio,Z[0]=Math.floor(Z[0]),Z[1]=Math.floor(Z[1]),$[0]=h[0],$[1]=h[1],s!=null&&($[0]*=s.get(t,0),$[1]*=s.get(t,1)),Zi.evaluator.applyVec2($,$);let n=0;a.textureIsSignedDistanceField&&(n=Math.min(a.outlineSize,.5*$[0])*r.pixelRatio/2),$[0]*=b,$[1]*=x,m(e.centerView,X),y(e.renderScreenPosition,Z[0],Z[1],Z[2]),d(e.screenSize,$),e.pixelRatioTolerance=_a*r.pixelRatio,e.halfOutlineSize=n,e.rotationAngle=a.rotation+(u?.get(t)??0),e.anchor=Wt(a),yield e}}}*_forEachDrapedHUDInstance(e,t,n){let r=Bi(t,`position`),i=zi(t,`size`),a=Ri(t,`rotation`),o=Vi(t,`featureAttribute`),s=this.parameters,c=s.size;e.pixelRatioTolerance=va*n,e.anchor=Wt(s);for(let t=0;t<r.count;t++){let{scaleX:l,scaleY:u}=Sa(o?.getVec(t,aa)??null,s,n);e.x=r.get(t,0),e.y=r.get(t,1),$[0]=c[0],$[1]=c[1],i!=null&&($[0]*=i.get(t,0),$[1]*=i.get(t,1)),e.halfOutlineSize=0,s.textureIsSignedDistanceField&&(e.halfOutlineSize=Math.min(s.outlineSize,.5*$[0])*n/2),$[0]*=l,$[1]*=u,d(e.screenSize,$),e.rotationAngle=s.rotation+(a?.get(t)??0),yield e}}intersectRayDraped(e,t,n,r,i,a){let o=this.parameters;for(let{x:t,y:s,screenSize:c,pixelRatioTolerance:l,halfOutlineSize:u,rotationAngle:d,anchor:f}of this._forEachDrapedHUDInstance(ha,e,a))Ji(n,t,s,c,l,u,d,o,f)&&r(i.distance,i.renderDistance,i.normal,-1)}intersectScreenPolygonDraped(e,t,n,r,i){if(!n.options.selectionMode||n.options.excludeLabels&&this.parameters.isLabel)return null;let a=this.parameters;for(let{x:n,y:o,screenSize:s,pixelRatioTolerance:c,halfOutlineSize:l,rotationAngle:u,anchor:d}of this._forEachDrapedHUDInstance(ha,e,i))if(Yi(r,n+t[0],o+t[1],s,c,l,u,a,d,!1))return new $t(-1);return null}intersectScreenPolygon(e,t,r,i){let{options:{selectionMode:a,hud:o,excludeLabels:s},camera:c}=r,{parameters:l}=this;if(!a||!o||s&&l.isLabel||!e.visible||t==null)return null;let u=new _n(1),d=1/c.pixelRatio;for(let{renderScreenPosition:a,screenSize:o,pixelRatioTolerance:s,halfOutlineSize:f,rotationAngle:p,anchor:m,centerView:h}of this._forEachScreenSpaceHUDInstance(ma,e,t,c)){let e=C(X,h,c.inverseViewMatrix);if(!r.screenPolygonPrimitiveProcessor?.validatePoint(e))continue;let t=a[0]*d,g=(c.fullHeight-a[1])*d;if(da[0]=o[0]*d,da[1]=o[1]*d,Yi(i,t,g,da,s*d,f*d,p,l,m,!0)){let t=n(c.eye,e);u.updateIfCloserFromValues(t,-1,e,null)}}return u.valid?u:null}createBufferWriter(){return new xa(this.parameters)}createPrimitivePositionReader(e,t){P(t!=null,`HUD geometry requires instancing`);let n=e.vertex.getField(`position`,Me);return e=>n.getVec(0,e)}applyShaderOffsets(e,t,n,r,a,s,c,l){te(ea,n,ae(ra,r));let u=qi(ea,c,ga),d=Ca(o(t),c),f=wa(this.parameters,t,u.cosAngle,c,l);i(t,t,u.normal,f+d),i(e,e,ea,f+d);let p=s+f;this._applyPolygonOffsetView(t,u,p,c,t),this._applyCenterOffsetView(t,a,t)}applyShaderOffsetsNDC(e,t,n,r,i,a){return this._applyCenterOffsetNDC(e,t,r,i),a!=null&&m(a,i),this._applyPolygonOffsetNDC(i,n,r,i),i}_applyPolygonOffsetView(e,t,n,r,i){let a=r.aboveGround?1:-1,o=Math.sign(n);o===0&&(o=a);let s=a*o;if(this.parameters.shaderPolygonOffset<=0)return m(i,e);let c=h(Math.abs(t.cosAngle),.01,1),l=1-Math.sqrt(1-c*c)/c/r.viewport[2];return s>0?g(i,e,l):g(i,e,1/l),i}_applyCenterOffsetView(e,t,n){let r=this.parameters.centerOffsetUnits!==`screen`;return n!==e&&m(n,e),r&&(n[0]+=t[0],n[1]+=t[1],t[2]&&(T(Qi,n),se(n,n,g(Qi,Qi,t[2])))),n}_applyCenterOffsetNDC(e,t,n,r){let i=this.parameters.centerOffsetUnits!==`screen`;return r!==e&&m(r,e),i||(r[0]+=t[0]/n.fullWidth*2,r[1]+=t[1]/n.fullHeight*2),r}_applyPolygonOffsetNDC(e,t,n,r){let i=this.parameters.shaderPolygonOffset;if(e!==r&&m(r,e),i){let e=n.aboveGround?1:-1,a=e*Math.sign(t);r[2]-=(a||e)*i}return r}set visible(e){this._visible=e}get visible(){let{color:e,outlineSize:t,outlineColor:n}=this.parameters,r=e[3]>=.003913894324853229||t>=.003913894324853229&&n[3]>=.003913894324853229;return this._visible&&r}createGLMaterial(e){return new Gi(e)}calculateRelativeScreenBounds(e,t,n=_e()){return Ki(this.parameters,e,t,n),n[2]=n[0]+e[0],n[3]=n[1]+e[1],n}},Gi=class extends Xt{constructor(e){super({...e,...e.material.parameters})}beginSlot(e){return this.updateTexture(this._material.parameters.textureId),this._material.setParameters(this.textureBindParameters),this.getTechnique(Ht,e)}};function Ki(e,t,n,r){r[0]=e.anchorPosition[0]*-t[0]+e.screenOffset[0]*n,r[1]=e.anchorPosition[1]*-t[1]+e.screenOffset[1]*n}function qi(e,t,n){return C(n.normal,e,t.viewInverseTransposeMatrix),n.cosAngle=O(n.normal,ya),n}function Ji(e,t,n,r,i,o,s,c,l){let u=Xi(t,n,r,i,o,c,l,oa);return f(na,t,n),w(ta,e,na,a(s)),ta[0]>u[0]&&ta[0]<u[2]&&ta[1]>u[1]&&ta[1]<u[3]}function Yi(e,t,n,r,i,o,s,c,l,u){let d=Xi(t,n,r,i,o,c,l,oa,u);if(f(sa,d[0],d[1]),f(ca,d[2],d[1]),f(la,d[2],d[3]),f(ua,d[0],d[3]),s!==0){let e=a(s);f(na,t,n),w(sa,sa,na,e),w(ca,ca,na,e),w(la,la,na,e),w(ua,ua,na,e),ve(d),ye(d,sa),ye(d,ca),ye(d,la),ye(d,ua)}return sn(e,d)?un(e,sa,ca,la)||un(e,sa,la,ua):!1}function Xi(e,t,n,r,i,a,o,s,c=!1){let l=e-r-n[0]*o[0],u=l+n[0]+2*r,d=c?1-o[1]:o[1],f=t-r-n[1]*d,p=f+n[1]+2*r,m=a.distanceFieldBoundingBox;return a.textureIsSignedDistanceField&&m!=null&&(l+=n[0]*m[0],f+=n[1]*(c?1-m[3]:m[1]),u-=n[0]*(1-m[2]),p-=n[1]*(c?m[1]:1-m[3]),l-=i,u+=i,f-=i,p+=i),s[0]=l,s[1]=f,s[2]=u,s[3]=p,s}var Zi=new tt,X=b(),Qi=b(),Z=x(),$i=xe(),ea=b(),ta=D(),na=D(),ra=u(),Q=b(),ia=b(),aa=x(),oa=_e(),sa=D(),ca=D(),la=D(),ua=D(),da=D(),fa=class{constructor(){this.renderScreenPosition=b(),this.screenSize=D(),this.centerView=b(),this.pixelRatioTolerance=0,this.halfOutlineSize=0,this.rotationAngle=0,this.anchor=D()}},pa=class{constructor(){this.x=0,this.y=0,this.screenSize=D(),this.pixelRatioTolerance=0,this.halfOutlineSize=0,this.rotationAngle=0,this.anchor=D()}},ma=new fa,ha=new pa,ga={normal:b(),cosAngle:0},_a=1,va=2,$=ne(0,0),ya=de(0,0,1),ba=class extends Jt{constructor(){super(...arguments),this.renderOccluded=1,this.testsTransparentRenderOrder=0,this.isDecoration=!1,this.color=s,this.size=ee,this.polygonOffset=0,this.anchorPosition=ne(.5,.5),this.screenOffset=[0,0],this.shaderPolygonOffset=1e-5,this.textureIsSignedDistanceField=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.outlineColor=s,this.outlineSize=0,this.distanceFieldBoundingBox=x(),this.rotation=0,this.hasRotation=!1,this.vvSizeEnabled=!1,this.vvSize=null,this.vvColor=null,this.vvOpacity=null,this.hasVertexColor=!1,this.hasVertexSize=!1,this.hasVertexRotation=!1,this.hasVertexUVi=!1,this.hasVertexCenterOffset=!1,this.hasSlicePlane=!1,this.pixelSnappingEnabled=!0,this.centerOffsetUnits=`world`,this.drawAsLabel=!1,this.depthEnabled=!0,this.focusAreaStyle=null,this.draped=!1,this.isLabel=!1}get hasVVSize(){return!!this.vvSize}get hasVVColor(){return!!this.vvColor}get hasVVOpacity(){return!!this.vvOpacity}},xa=class{constructor(e){this.baseInstanceLayout=Bt,this.layout=Vt(e)}elementCount(e){return e.get(`position`).indices.length}elementCountBaseInstance(e){return e.get(`uv0`).indices.length}write(e,t,n,r){if(r==null)return;let{buffer:i,offset:a}=r,{position:o,normal:s,color:c,size:l,rotation:u,centerOffset:d,groundDistance:f,featureAttribute:p,uvi:m,olidColor:h}=i;Cn(n.get(`position`),e,o,a),hn(n.get(`normal`),t,s,a);let g=n.get(`position`).indices.length;if(m){let e=n.get(`uvi`)?.data;if(e&&e.length>=4){let[t,n,r,i]=e;for(let e=0;e<g;++e){let o=a+e;m.setValues(o,t,n,r,i)}}}if(c&&tn(n.get(`color`),4,c,a),l&&nn(n.get(`size`),l,a),u&&wn(n.get(`rotation`),u,a),d&&(n.get(`centerOffset`)?Tn(n.get(`centerOffset`),d,a):fn(d,a,g)),n.get(`groundDistance`)?wn(n.get(`groundDistance`),f,a):fn(f,a,g),p&&(n.get(`featureAttribute`)?rn(n.get(`featureAttribute`),p,a):fn(p,a,g)),h!=null){let e=n.get(`olidColor`);e==null?fn(h,a,g):tn(e,4,h,a)}}writeBaseInstance(e,t){let{uv0:n}=t;nn(e.get(`uv0`),n,0)}rebaseBuffers(e,t){if(t==null)return;let{buffer:n,offset:r}=t;n.copyFrom(e.vertex,0,r)}};function Sa(e,t,n){return e==null||t.vvSize==null?{scaleX:n,scaleY:n}:(qe(ia,t,e),{scaleX:ia[0]*n,scaleY:ia[1]*n})}function Ca(e,t){let n=t.computeRenderPixelSizeAtDistance(e)*Ut;return(t.aboveGround?1:-1)*n}function wa(e,t,n,r,i){if(!e.verticalOffset?.screenLength){let r=o(t);return i.update(n,r,e.screenSizePerspective,e.screenSizePerspectiveMinPixelReferenceSize,e.screenSizePerspectiveAlignment,null),0}let a=o(t),s=e.screenSizePerspectiveAlignment??e.screenSizePerspective,c=it(r,a,e.verticalOffset,n,s,e.screenSizePerspectiveMinPixelReferenceSize);return i.update(n,a,e.screenSizePerspective,e.screenSizePerspectiveMinPixelReferenceSize,e.screenSizePerspectiveAlignment,null),c}export{ji as a,Ur as c,Nr as d,Nn as f,Di as i,Hr as l,Fi as n,Kr as o,Pn as p,Mi as r,B as s,Wi as t,Ir as u};