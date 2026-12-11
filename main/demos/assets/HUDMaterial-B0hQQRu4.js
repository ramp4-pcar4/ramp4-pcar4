const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./RibbonLine.glsl-BeJIA8iX.js","./VertexColor.glsl-CBLNwy7i.js","./store-CAv1KIKS.js","./rolldown-runtime-BCiCTKAo.js","./preload-helper-DIbePYYx.js","./store-CPClLrz-.css","./decorators-ClrG5N8Y.js","./scheduling-BbgYSd4N.js","./screenUtils-CqWZLH-Q.js","./Polygon-CZXIl7Qh.js","./Extent-ll99rRkz.js","./Point-CydxEqwm.js","./JSONSupport-BGKy_NuR.js","./SpatialReference-Dh2JwMYM.js","./centroid-BCr9hxVt.js","./zmUtils--OiQY939.js","./boundsUtils-CruCtCrU.js","./aaBoundingRect-B5qM0x3V.js","./curveExtent-CNyTKoKM.js","./ellipticArc7Utils-D6PpBhFi.js","./aaBoundingBox-DwzoNlmU.js","./sphere-YW1vfCNa.js","./plane-Ctxcj_t2.js","./Indices-D7LTDnKR.js","./lineSegment-BF0CixQv.js","./getEmissions.glsl-B08Im_8i.js","./NoParameters-ZDc3QXO4.js","./Texture2DPassUniform-DmlRZeJi.js","./InterleavedLayout-BnA27dWE.js","./BufferView-D9gJ05Pb.js","./types-Ct5BpG05.js","./enums-DkCFWTlr.js","./VertexElementDescriptor-DVcI4qMB.js","./VertexAttributeLocations-DdQILQLy.js","./AlphaCutoff-CJ6zVgV_.js","./Texture-BUvQKbsX.js","./RenderingContext-TjCI5P5O.js","./ProgramCache-BeDDEEJV.js","./VertexArrayObject-B4-rnI-M.js","./VertexBuffer-RrrNoczh.js","./DebugRendererInfo-IzJAyK7D.js","./MarkerSizing.glsl-vGAtZr5g.js","./ManagedTexture-BWJLa2Fs.js","./Evented-BRvyQ3nW.js","./videoUtils-dvCjMM05.js","./image-CVeeOxin.js","./GLTextureMaterial-yB64Cj7z.js","./doublePrecisionUtils-YfQrqX0z.js","./intersectWithPolygonOffset-DuYVfg9j.js","./frustumPlanes-BALgAFbS.js","./EvaluateSceneLighting.glsl-B_8cQ17W.js","./reactiveUtils-Bk4n9ijh.js","./ShaderTechnique-CZZzm1H6.js","./normalizeUtils-BjIt3cx2.js","./Polyline-D59Y_w1k.js","./normalizeUtilsCommon-DNe_Y98a.js","./projectPointToVector-C2qbaiwU.js","./projectionUtils-CZBZL7Zj.js","./Multipoint-DR8lghsH.js","./spatialReferenceEllipsoidUtils-eYZ6uB7W.js","./GeographicTransformation-BoeVIlnQ.js","./Clonable-DJRGh-i8.js","./computeTranslationToOriginAndRotation-DNRszFSs.js","./projectVectorToVector-CL7qFZhc.js","./orientedBoundingBox-CsOrEABT.js","./quat-Bse1wSOm.js","./HUDIntersectorResult-BYKSfZTR.js","./polygonExtentClipping-wNmPgAk3.js","./GeometryUtil-D-PY3xC1.js","./vec3f32-CQLLad-g.js","./Octree-DWXim6s7.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-DIbePYYx.js";import{Ba as t,Dp as n,ES as r,Fp as i,Gm as a,Hp as o,Ih as s,Jm as c,Kp as l,Lp as u,Ly as d,NS as f,Op as p,Pp as m,Sb as h,Sp as g,Va as _,bx as v,ch as y,cp as b,do as x,eb as S,fs as C,gp as w,ho as T,jh as E,jp as ee,lp as D,no as te,pp as ne,ps as re,qv as ie,rb as ae,sp as oe,tb as se,uo as ce,up as le,xa as ue,xp as O,yh as de,yp as fe,za as pe,zp as k}from"./store-CAv1KIKS.js";import{R as me,n as he}from"./decorators-ClrG5N8Y.js";import{_ as ge,i as _e,w as ve}from"./aaBoundingRect-B5qM0x3V.js";import{p as ye,u as be}from"./screenUtils-CqWZLH-Q.js";import{P as xe,S as Se}from"./aaBoundingBox-DwzoNlmU.js";import{C as Ce,S as we,g as Te,t as Ee,y as A}from"./plane-Ctxcj_t2.js";import{n as De}from"./sphere-YW1vfCNa.js";import{A as Oe,C as ke,R as Ae,j as je,m as Me}from"./BufferView-D9gJ05Pb.js";import{a as Ne,f as Pe,o as Fe,r as Ie,t as Le,u as Re}from"./lineSegment-BF0CixQv.js";import{$ as ze,Ct as Be,K as Ve,L as He,Ot as Ue,Q as We,R as Ge,S as Ke,X as qe,Z as Je,_t as Ye,bt as Xe,d as Ze,dt as Qe,et as $e,ft as et,h as tt,ht as nt,lt as rt,mt as it,p as at,s as ot,u as st,wt as ct,xt as lt,y as ut,yt as dt,z as ft}from"./VertexColor.glsl-CBLNwy7i.js";import{s as pt}from"./enums-DkCFWTlr.js";import{E as mt,S as ht,d as j,f as gt,g as _t,p as vt,v as yt,x as bt,y as xt}from"./getEmissions.glsl-B08Im_8i.js";import{a as M,i as N,n as P,r as St,t as Ct}from"./Texture2DPassUniform-DmlRZeJi.js";import{a as wt,i as F,n as Tt,s as Et}from"./InterleavedLayout-BnA27dWE.js";import"./AlphaCutoff-CJ6zVgV_.js";import"./Texture-BUvQKbsX.js";import{a as Dt,i as Ot}from"./doublePrecisionUtils-YfQrqX0z.js";import{i as kt,o as At,r as jt}from"./RenderingContext-TjCI5P5O.js";import{b as Mt,c as Nt,g as Pt,v as Ft,y as It}from"./frustumPlanes-BALgAFbS.js";import{C as Lt,O as Rt,_ as zt,g as Bt,v as Vt,w as Ht,y as Ut}from"./GeometryUtil-D-PY3xC1.js";import{C as Wt,i as Gt,l as Kt,n as qt,r as Jt,t as Yt}from"./GLTextureMaterial-yB64Cj7z.js";import{n as Xt,t as Zt}from"./ShaderTechnique-CZZzm1H6.js";import{A as Qt,B as $t,C as en,D as tn,E as nn,F as rn,I as an,M as on,N as sn,O as cn,P as ln,R as un,_ as dn,a as fn,c as pn,f as mn,i as hn,k as gn,l as _n,o as vn,r as yn,s as bn,u as xn,v as Sn,x as Cn,y as wn,z as Tn}from"./intersectWithPolygonOffset-DuYVfg9j.js";import{c as En,l as Dn,s as On,t as kn,u as An}from"./MarkerSizing.glsl-vGAtZr5g.js";import{t as jn}from"./TextureBackedBufferLayout--KarnKur.js";var Mn=class extends ut{constructor(){super(...arguments),this.renderOccluded=1,this.testsTransparentRenderOrder=0,this.shadingEnabled=!1,this.isDecoration=!1,this.worldSized=!1}},Nn=class extends an{constructor(){super(...arguments),this.primitiveVertexCount=1}updateConfiguration(e){super.updateConfiguration(e),this._configuration.pbrMode=this.parameters.shadingEnabled?2:0,this._configuration.draped=e.slot===18,this._configuration.shadingEnabled=this.parameters.shadingEnabled,this._configuration.worldSized=this.parameters.worldSized,this._configuration.emissionSource=+!!this.emissions,this._configuration.hasVVSize=this.parameters.hasVVSize,this._configuration.hasVVColor=this.parameters.hasVVColor,this._configuration.hasVVOpacity=this.parameters.hasVVOpacity,this._configuration.hasOccludees=e.hasOccludees,this._configuration.occluder=this.parameters.renderOccluded===8,mt(e.output)&&this.parameters.shadingEnabled?(this._configuration.receiveShadows=e.shadowMap.enabled,this._configuration.hasShadowHighlights=Wt(this._configuration,e),this._configuration.receiveAmbientOcclusion=e.ssao!=null,this._configuration.receiveGlobalIllumination=e.globalIlluminationEnabled):this._configuration.receiveShadows=this._configuration.hasShadowHighlights=this._configuration.receiveAmbientOcclusion=this._configuration.receiveGlobalIllumination=!1}computeAttachmentOrigin(e,t,n){return un(e,t,n,this._isClosed(n))}_isClosed(e){return(this.parameters.isClosed??!1)&&e>2}};function Pn(e,t,n,r,a,o){Mt(a,0,1/0,z);for(let r of[0,1,2])if(!Pt(r,Math.min(e[r],t[r])-n,Math.max(e[r],t[r])+n,z))return null;if(!Ee(r.frustum[4],z)||!Ee(r.frustum[5],z))return null;let s=Rn(e,t,r,I,L,o);if(s===0)return null;i(R,a.origin,e);let c=D(R,o),l=D(a.direction,o),u=Bn(a.direction,o);if(Math.abs(l)>u){let e=-c/l;return e<z.c0||e>z.c1?null:(g(R,R,a.direction,e),Hn(D(R,I),D(R,L),s,n*n)?e:null)}if(Math.abs(c)>Bn(R,o))return null;let d=D(R,I),f=D(R,L),p=D(a.direction,I),m=D(a.direction,L);return O(z.ray.origin,d,f,0),O(z.ray.direction,p,m,0),!Pt(0,-n,s+n,z)||!Pt(1,-n,n,z)?null:Fn(z,s,n)}function Fn(e,t,n){let r=Ft(e,R);if(Hn(r[0],r[1],t,n*n))return e.c0;O(qn.center,r[0]<0?0:t,0,0),qn.radius=n;let i=e.ray.direction;if(!qn.intersectRay(ue(r,i),Jn))return null;let a=Math.abs(i[0])>Math.abs(i[1])?0:1,o=e.c0+(Jn[a]-r[a])/i[a];return o<=e.c1?o:null}function In(e,t,n,r,i){let a=zn(e,t,n,Yn);if(!Nt(i.broadPhaseFrustum,a,null)||Rn(e,t,r,I,L,Un)===0)return!1;let[o,s,c,l]=Zn;return Vn(o,e,I,L,-n,-n),Vn(s,t,I,L,n,-n),Vn(c,t,I,L,n,n),Vn(l,e,I,L,-n,n),cn(i,Zn,r,$n)?(g(o,e,L,-n),g(s,t,L,-n),g(c,t,L,n),g(l,e,L,n),cn(i,Zn,r,$n)?!0:Ln(e,-n,I,L,r,i)||Ln(t,n,I,L,r,i)):!1}function Ln(e,t,r,i,a,o){let s=Math.abs(t);if(!Nt(o.broadPhaseFrustum,zn(e,e,s,Yn),null))return!1;Qn.length=0,n(Qn.pushNew(),e),Vn(Qn.pushNew(),e,r,i,0,s);for(let[n,a]of Xn)Vn(Qn.pushNew(),e,r,i,n*t,a*s);return cn(o,Qn,a,$n)}function Rn(e,t,n,r,a,o){i(r,t,e);let s=m(r);if(s===0)return 0;u(r,r,1/s);let l=n.viewMatrix;w(Wn,e,l),y(Gn,l),le(Kn,r,Gn);let d=n.projectionMatrix,f=d[11]*Wn[2]+d[15],p=d[11]*Kn[2],h=d[0]*(Kn[0]*f-Wn[0]*p),g=d[5]*(Kn[1]*f-Wn[1]*p),_=n.fullViewport,v=g*_[3]/(d[0]*_[2]),x=-h*_[2]/(d[5]*_[3]),S=Math.hypot(v,x);if(S===0)return 0;let C=v/S,T=x/S;return O(a,C,T,0),c(Gn,Gn),le(a,a,Gn),b(o,r,a),oe(o)===0?0:(fe(o,o),b(a,o,r),s)}function zn(e,t,n,r){return xe(Math.min(e[0],t[0])-n,Math.min(e[1],t[1])-n,Math.min(e[2],t[2])-n,Math.max(e[0],t[0])+n,Math.max(e[1],t[1])+n,Math.max(e[2],t[2])+n,r)}function Bn(e,t){return 16*2**-52*(Math.abs(e[0]*t[0])+Math.abs(e[1]*t[1])+Math.abs(e[2]*t[2]))}function Vn(e,t,n,r,i,a){g(e,t,n,i),g(e,e,r,a)}function Hn(e,t,n,r){let i=e<0?e:e>n?e-n:0;return i*i+t*t<=r}var I=o(),L=o(),Un=o(),R=o(),Wn=o(),Gn=a(),Kn=o(),z=It(),qn=new De,Jn=o(),Yn=Se(),Xn=Array.from({length:3},(e,t)=>{let n=(t+1)*Math.PI/3;return t===2?[0,-1]:[Math.sin(n),Math.cos(n)]}),Zn=[o(),o(),o(),o()],Qn=new ae({allocator:e=>e??o()}),$n=new ae({allocator:e=>e??o()});function er(e){return e.pattern.map(t=>Math.round(t*e.pixelRatio))}function tr(e){if(e==null)return 1;let t=er(e);return Math.floor(t.reduce((e,t)=>e+t,0))}function nr(e){return e==null?pe:e.length===4?e:te(rr,e[0],e[1],e[2],1)}var rr=t();function ir(e,t){if(!t.stippleEnabled){e.fragment.code.add(N`float getStippleAlpha(float lineWidth) { return 1.0; }
void discardByStippleAlpha(float stippleAlpha, float threshold) {}
vec4 blendStipple(vec4 color, float stippleAlpha) { return color; }`);return}let n=!(t.draped&&t.stipplePreferContinuous),{vertex:r,fragment:i}=e;t.draped||(He(r,t),r.uniforms.add(new Ue(`worldToScreenPerDistanceRatio`,({camera:e})=>1/e.screenPixelSizePerDistance)).code.add(N`float computeWorldToScreenRatio(vec3 segmentCenter) {
float segmentDistanceToCamera = length(segmentCenter - cameraPosition);
return worldToScreenPerDistanceRatio / segmentDistanceToCamera;
}`)),e.varyings.add(`vStippleDistance`,`float`),e.varyings.add(`vStippleLimitsAndCaps`,`vec4`),e.varyings.add(`vStipplePatternStretch`,`float`),r.code.add(N`
    float discretizeStippleDistanceToScreenRatio(float stippleDistanceToScreenRatio) {
      float step = ${N.float(or)};

      float discreteStippleDistanceToScreenRatio = log(stippleDistanceToScreenRatio);
      discreteStippleDistanceToScreenRatio = ceil(discreteStippleDistanceToScreenRatio / step) * step;
      discreteStippleDistanceToScreenRatio = exp(discreteStippleDistanceToScreenRatio);
      return discreteStippleDistanceToScreenRatio;
    }
  `),ft(r),r.code.add(N`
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
  `),i.uniforms.add(new Ct(`stipplePatternTexture`,e=>e.stippleTexture),new P(`stipplePatternPixelSizeInv`,e=>1/ar(e))),t.stippleOffColorEnabled&&i.uniforms.add(new nt(`stippleOffColor`,e=>nr(e.stippleOffColor))),e.include(En);let a=t.worldSized&&t.imagePattern,{usePerspectiveCorrectStipple:o}=t;o&&e.varyings.add(`vStipplePerspective`,`vec4`),a?(e.varyings.add(`vStippleV`,`float`),e.fragment.include(Gt),i.code.add(N`vec4 getStippleColor(out bool isClamped) {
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
}`)):i.code.add(N`
    float getStippleSDF(out bool isClamped) {
      ${M(t.worldSized,N`
          float unclampedStippleDistance = noPerspectiveRead(vStippleDistance);
          float stippleDistancePerPixel = length(vec2(dFdx(unclampedStippleDistance), dFdy(unclampedStippleDistance)));
        `,N`float stippleDistancePerPixel = 1.0;`)}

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

      ${M(o,N`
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
  `),i.code.add(N`
    float getStippleCapDistance() {
      return (getStippleSDF() * 2.0 - 1.0) * vStipplePatternStretch;
    }

    void discardByStippleAlpha(float stippleAlpha, float threshold) {
     ${M(!t.stippleOffColorEnabled,`if (stippleAlpha < threshold) { discard; }`)}
    }
  `)}function ar(e){let t=e.stipplePattern;return Rt(t)?t.length:t?tr(t)/t.pixelRatio:1}var or=.4,sr=S(1),cr=S(1);function lr(e,t){let{animation:n}=t,{varyings:r,vertex:i,fragment:a}=e;r.add(`vTimeStamp`,`float`),r.add(`vFirstTime`,`float`),r.add(`vLastTime`,`float`),r.add(`vTransitionType`,`float`),i.main.add(N`vTimeStamp = animatedAlphaTimeStamps.x;
vFirstTime = animatedAlphaTimeStamps.y;
vLastTime = animatedAlphaTimeStamps.z;
vTransitionType = animatedAlphaTimeStamps.w;`),n===3&&a.constants.add(`decayRate`,`float`,2.3),a.code.add(N`
    float getTrailOpacity(float x) {
      if (x < 0.0) {
        return 0.0;
      }

      ${ur(n)}
    }`),a.uniforms.add(new P(`timeElapsed`,e=>e.timeElapsed),new P(`trailLength`,e=>e.trailLength),new P(`speed`,e=>e.animationSpeed),new Ye(`startEndTime`,e=>E(dr,e.startTime,e.endTime))),a.constants.add(`fadeInTime`,`float`,cr),a.constants.add(`fadeOutTime`,`float`,sr),a.constants.add(`incomingTransition`,`int`,0),a.constants.add(`outgoingTransition`,`int`,2),a.code.add(N`float fadeIn(float x) {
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
}`)}function ur(e){switch(e){case 2:return`return x >= 0.0 && x <= 1.0 ? 1.0 : 0.0;`;case 3:return`float cutOff = exp(-decayRate);
        return (exp(-decayRate * x) - cutOff) / (1.0 - cutOff);`;default:return`return 1.0;`}}var dr=x();function fr(e){switch(e.elementType){case`float`:switch(e.elementCount){case 1:return N`float`;case 2:return N`vec2`;case 3:return N`vec3`;case 4:return N`vec4`;case 9:return N`mat3`;default:e.elementCount}break;case`int`:switch(e.elementCount){case 1:return N`int`;case 2:return N`ivec2`;case 3:return N`ivec3`;case 4:return N`ivec4`;case 9:throw Error(`Invalid element count 9 for type int`);default:e.elementCount}break;case`uint`:switch(e.elementCount){case 1:return N`uint`;case 2:return N`uvec2`;case 3:return N`uvec3`;case 4:return N`uvec4`;case 9:throw Error(`Invalid element count 9 for type uint`);default:e.elementCount}break;default:e.elementType}throw Error(`unsupported field`)}var pr=new Ue(`constNaN`,()=>NaN,{supportsNaN:!0}),mr=class extends gt{constructor(e){super(),this.supportNaN=e}};d([j()],mr.prototype,`supportNaN`,void 0);function hr(e,t){let n=t?.supportNaN;n&&(e.uniforms.add(pr),e.code.add(N`bool bitsEncodeFloat16NaN(highp uint bits) {
const highp uint nanExponent = 0x00007c00u;
highp uint exponent = bits & nanExponent;
highp uint mantissa = bits & 0x000003ffu;
return exponent == nanExponent && mantissa != 0u;
}`)),e.code.add(N`
    mediump float unpackHalf1x16(highp uint bits) {
      ${M(n,N`
        if (bitsEncodeFloat16NaN(bits)) {
          return constNaN;
        }`)}
      return unpackHalf2x16(bits).x;
    }`),e.code.add(N`
    mediump vec2 unpackHalf2x16NaNSupport(highp uint bits) {
      vec2 result = unpackHalf2x16(bits);
      ${M(n,N`
        if (bitsEncodeFloat16NaN(bits)) {
          result.x = constNaN;
        }
        if (bitsEncodeFloat16NaN(bits >> ${N.uint(B[2])})) {
          result.y = constNaN;
        }
        `)}
      return result;
    }`)}function gr(e,t){let n=t?.supportNaN;n&&(e.uniforms.add(pr),e.code.add(N`bool bitsEncodeFloat32NaN(highp uint bits) {
const highp uint nanExponent = 0x7f800000u;
highp uint exponent = bits & nanExponent;
highp uint mantissa = bits & 0x007fffffu;
return exponent == nanExponent && mantissa != 0u;
}`)),e.code.add(N`
    highp float unpackFloat1x32(highp uint bits) {
      ${M(n,N`
        if (bitsEncodeFloat32NaN(bits)) {
          return constNaN;
        }`)}
      return uintBitsToFloat(bits);
    }`)}function _r(e){e.code.add(N`mediump int unpackInt1x16(highp uint bits) {
highp uint signExtendedBits = (bits & 0x8000u) != 0u ? (bits | 0xffff0000u) : bits;
return int(signExtendedBits);
}`)}function vr(e,t){let{fieldType:n}=e,r=wr[n];return`${r(Tr(e,t))}`}function yr(e,t){let n=[];for(let t of e){let e=N`unpackFloat1x32(${t})`;n.push(e)}return n.join(t)}var br=e=>N`${e[0]}`,xr=e=>N`uvec4(${e.join(`, `)})`,Sr=e=>N`${e[0]}`,Cr=e=>{let t=e[0],n=N`uvec4(${N.uint(B[0])}, ${N.uint(B[1])}, ${N.uint(B[2])}, ${N.uint(B[3])})`,r=N`uvec4(${N.hexuint(Dr[1])})`;return N`((uvec4(${t}) >> ${n}) & ${r})`},wr={u8:Sr,u32:br,vec4u32:xr,unorm8:e=>N`(float(${Sr(e)})/${N.float(255)})`,vec4unorm8:e=>N`(vec4(${Cr(e)})/${N.float(255)})`,snorm16:e=>N`unpackSnorm2x16(${e[0]}).x`,vec2snorm16:e=>N`unpackSnorm2x16(${e[0]})`,f16:e=>N`unpackHalf1x16(${e[0]})`,vec4f16:e=>N`vec4(unpackHalf2x16NaNSupport(${e[0]}), unpackHalf2x16NaNSupport(${e[1]}))`,f32:e=>N`unpackFloat1x32(${e[0]})`,vec4u8:Cr,vec2f32:e=>N`vec2(${yr(e,`, `)})`,vec3f32:e=>N`vec3(${yr(e,`, `)})`,vec4f32:e=>N`vec4(${yr(e,`, `)})`,mat3f32:e=>N`mat3(${yr(e,`,
`)})`};function Tr(e,t){let{byteOffset:n,byteSize:r}=e,i=t.channelByteStride,a=t.byteStride,o=Math.ceil(r/Er),s=Or[t.channels],c=[];for(let e=0;e<o;++e){let t=e*Er,o=n+t,l=r-t,u=Math.min(l,Er),d=0,f=[];for(;d<u;){let e=o+d,t=Math.floor(e/a),n=e%a,r=Math.floor(n/i),c=n%i,l=i-c,p=u-d,m=Math.min(l,p),h=N`texel${N.int(t)}${s[r]}`,g=m===4?``:N` & ${N.hexuint(Dr[m])}`,_=c===0?``:N` >> ${N.uint(B[c])}`,v=N`((${h}${_})${g})`,y=d===0?``:N` << ${N.uint(B[d])}`,b=N`(${v})${y}`;f.push(b),d+=m}c.push(N`(${f.join(` | `)})`)}return c}var Er=4,B=[0,8,16,24],Dr=[0,255,65535,16777215,4294967295],Or={1:[N``],2:[N`.x`,N`.y`],4:[N`.x`,N`.y`,N`.z`,N`.w`]},kr=new mr(!0),Ar=new mr(!1),jr=class{constructor(e,t){this._shader=e,this._namespace=t,this._used=new Map}getItemSuffix(e){return e===0?``:`${e<0?`Minus`:`Plus`}${Math.abs(e)}`}getItemDataName(e=0){return`${this._namespace}ItemData${this.getItemSuffix(e)}`}getStructName(e=0){return`${this._namespace}TextureBackedBufferItemData${this.getItemSuffix(e)}`}getFetchName(e=0){return`${this._namespace}fetchTextureBackedBufferItemData${this.getItemSuffix(e)}`}getStrideName(){return`${this._namespace}tbbStride`}getTextureAttribute(e,t=0){let n=this._used,r=this.getItemDataName(t),i=n.get(t);return i??(i=new Set,n.set(t,i)),i.add(e),N`${r}.${e}`}generateVertexCode(e){let{_shader:t,_used:n}=this,r=new Ot(t.vertex);for(let t of n.keys())this._generateFetchFunction(t,r,e);return r.generateSource()}generateVertexMainCode(e){let{_shader:t,_used:n}=this,r=new Ot(t.vertex);for(let t of n.keys())this._generateFetchFunctionCall(t,r,e);return r.generateSource()}_generateFetchFunctionCall(e,t,n){let{itemIndexExpression:r}=n,i=this._used.get(e);if(i==null||i.size===0)return;let a=this.getItemDataName(e),o=this.getFetchName(e);t.add(N`${a} = ${o}(${r});`)}_getIndexOffset(e=0){return e===0?N``:N`${e<0?`-`:`+`}${N.uint(Math.abs(e))}`}_generateFetchFunction(e,t,n){let{bufferUniform:r,layout:i}=n,{texelFormatInfo:a}=i,o=this._used.get(e);if(o==null||o.size===0)return;let s=this.getStrideName(),c=this.getStructName(e),l=this.getItemDataName(e),u=this.getFetchName(e),d=this._getIndexOffset(e),f=[];for(let e of i.fields.values())o.has(e.name)&&f.push(e);if(f.length===0)return;let p=[];for(let e=0;e<i.texelStride;++e)p.push(!1);for(let e of f)for(let t=0;t<e.numTexels;++t)p[e.startTexel+t]=!0;t.add(N`
  struct ${c} {`);for(let e of f)t.add(N`\t${fr(e)} ${e.name};`);t.add(N`};`),t.add(N`\n${c} ${u}( highp uint baseIndex ) {
    ${c} itemData;
    highp uint index = (baseIndex${d}) * ${s};
    highp uint rowWidth = uint(textureSize(${r.name}, 0).x);
    int coordX = int(index % rowWidth);
    int coordY = int(index / rowWidth);\n`);let m=Nr[a.channels],h=Pr[a.channels];for(let e=0;e<p.length;++e)p[e]!==!1&&t.add(N`highp ${m} texel${N.int(e)} = texelFetch(${r.name}, ivec2(coordX + ${N.int(e)}, coordY), 0)${h};`);for(let e of f)t.add(N`itemData.${e.name} = ${vr(e,a)};`);t.add(N`return itemData;\n}`),t.add(N`${c} ${l};`)}},Mr=class{constructor(e){this._parameters=e,this.moduleId=me(),this.namespace=`_tbb_${this.moduleId}_`}createBuilder(e,t){let n=null,r=e=>{n=this._buildTextureBackedBufferShaderCode(e)};return t?e.include(r,t):e.include(r),F(n!=null,`Valid builder expected.`),n}_buildTextureBackedBufferShaderCode(e){let{namespace:t,_parameters:n}=this,{bufferUniform:r,layout:i}=n,a=n.enableNaNSupport?kr:Ar,{vertex:o}=e,s=new jr(e,t);o.include(gr,a),o.include(hr,a),o.include(_r);let c=s.getStrideName(),l=s.getStructName(),u=s.getFetchName(),d=s.getItemDataName();for(let e of[c,l,u,d])F(e.length<1024,`Identifiers do not have a valid length`);return o.constants.add(c,`uint`,i.texelStride),o.uniforms.add(r),o.code.add(()=>s.generateVertexCode(n)),o.main.add(()=>s.generateVertexMainCode(n)),s}},Nr={1:N`uint`,2:N`uvec2`,4:N`uvec4`},Pr={1:N`.x`,2:N`.xy`,4:``},Fr=class extends St{constructor(e,t){super(e,`usampler2D`,2,(n,r,i)=>n.bindTexture(e,t(r,i)))}};function Ir(e){return Tt().u32(`textureElementIndex`,{integer:!0}).vec2f16(`lineParameters`)}var Lr=[{type:`vec3f32`,name:`position`},{type:`f32`,name:`u0`}];function Rr(e){let t=[...Lr];return e.hasVVColor?t.push({type:`f32`,name:`colorFeatureAttribute`}):t.push({type:`vec4unorm8`,name:`color`}),e.hasVVSize?t.push({type:`f32`,name:`sizeFeatureAttribute`}):t.push({type:`f32`,name:`size`}),e.hasVVOpacity&&t.push({type:`f32`,name:`opacityFeatureAttribute`}),$e()&&t.push({type:`vec4unorm8`,name:`olidColor`}),e.hasAnimation&&t.push({type:`vec4f16`,name:`timeStamps`}),new jn(t)}var zr=new Fr(`componentTextureBuffer`,e=>e.textureBuffer);function Br(e){return new Mr({layout:Rr(e),itemIndexExpression:`textureElementIndex`,bufferUniform:zr})}var Vr=1;function Hr(e){let t=new Dt,{attributes:n,varyings:r,vertex:i,fragment:a}=t,{applyMarkerOffset:o,draped:s,shadingEnabled:c,output:l,capType:u,stippleEnabled:d,falloffEnabled:f,wireframe:p,innerColorEnabled:m,hasAnimation:h,hasScreenSizePerspective:g,worldSized:_,imagePattern:v,useFlatJoinVarying:y}=e,b=u===2,x=d&&b,S=f||x,C=d||b,w=_&&!s,T=e.usePerspectiveCorrectStipple,E=Br(e).createBuilder(t,e);i.inputs.add(`position`,()=>E.getTextureAttribute(`position`)),e.hasVVSize?i.inputs.add(`sizeFeatureAttribute`,()=>E.getTextureAttribute(`sizeFeatureAttribute`)):i.inputs.add(`size`,()=>E.getTextureAttribute(`size`)),e.hasVVOpacity&&i.inputs.add(`opacityFeatureAttribute`,()=>E.getTextureAttribute(`opacityFeatureAttribute`)),e.hasVVColor?i.inputs.add(`colorFeatureAttribute`,()=>E.getTextureAttribute(`colorFeatureAttribute`)):i.inputs.add(`color`,()=>E.getTextureAttribute(`color`)),a.include(Kt),t.include(An,e),t.include(ir,e),l===11?(t.varyings.add(`objectAndLayerIdColorVarying`,`vec4`),i.code.add(N`
      vec4 getOlidColor() {
        return ${E.getTextureAttribute(`olidColor`)};
      }

      void forwardObjectAndLayerIdColor() {
        objectAndLayerIdColorVarying = getOlidColor();
      }
    `),a.code.add(N`void outputObjectAndLayerIdColor() {
fragColor = objectAndLayerIdColorVarying;
}`)):(i.code.add(N`void forwardObjectAndLayerIdColor() {}`),a.code.add(N`void outputObjectAndLayerIdColor() {}`));let ee=o&&!s;if(ee&&t.include(kn,e),Ge(i,e),s&&(_||d)){let e=_?`groundMetersToScreenRatio`:`planarDistanceToScreenRatio`;i.uniforms.add(new Ue(e,e=>1/(e.screenToPlanarDistanceRatio*(_?e.planarDistanceToGroundRatio:1))))}return w&&i.uniforms.add(lt,ct),i.uniforms.add(Be,dt,Xe,new P(`miterLimit`,e=>e.join===`miter`?e.miterLimit:0)),i.constants.add(`LARGE_HALF_FLOAT`,`float`,65500),i.constants.add(`EPS`,`float`,.001),i.constants.add(`NUM_JOIN_SUBDIVISIONS`,`float`,e.numJoinSubdivisions),n.add(`textureElementIndex`,`uint`),n.add(`lineParameters`,`vec2`),r.add(`vColor`,`vec4`),r.add(`vpos`,`vec3`,{invariant:!0}),r.add(`vLineDistance`,`float`),r.add(`vLineWidth`,`float`),y?r.add(`vIsInsideJoin`,`int`,{flat:!0}):r.add(`vIsInsideJoin`,`float`),r.add(`vStretchFactor`,`float`),r.add(`vJoinCenterLineSDFs`,`vec2`),w&&r.add(`vJoinLineWidths`,`vec2`),r.add(`vSubdivisionFactor`,`float`),d&&r.add(`vLineSizeInv`,`float`),S&&r.add(`vLineDistanceNorm`,`float`),b&&(r.add(`vSegmentSDF`,`float`),r.add(`vReverseSegmentSDF`,`float`)),i.code.add(N`vec3 perpendicular(vec3 v) {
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
}`),i.code.add(N`vec4 projectAndScale(vec4 pos) {
vec4 posNdc = proj * pos;
posNdc.xy *= viewport.zw / posNdc.w;
posNdc.z /= posNdc.w;
return posNdc;
}`),i.code.add(N`
    void clip(
      inout vec4 pos,
      inout vec4 prev,
      inout vec4 next,
      ${M(T,N`inout float u0, inout float prevU0, inout float nextU0,`)}
      bool isStartVertex
    ) {
      float adjustedNearPlaneDistance = nearFar[0] * 0.99;

      if (pos.z > -nearFar[0]) {
        // Current position behind near plane, so we need to clip
        if (!isStartVertex) {
          if (prev.z < -nearFar[0]) {
            // Previous position in front of near plane
            float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, prev, pos);
            ${M(T,N`u0 = mix(prevU0, u0, clipFactor); nextU0 = u0;`)}
            pos = mix(prev, pos, clipFactor);
            next = pos;
          } else {
            pos = vec4(0.0, 0.0, 0.0, 1.0);
          }
        } else {
          if (next.z < -nearFar[0]) {
            // Next position in front of near plane
            float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, pos, next);
            ${M(T,N`u0 = mix(u0, nextU0, clipFactor); prevU0 = u0;`)}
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
          ${M(T,N`prevU0 = mix(u0, prevU0, clipFactor);`)}
          prev = mix(pos, prev, clipFactor);
        }

        if (next.z > -nearFar[0]) {
          // Next position behind near plane
          float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, next, pos);
          ${M(T,N`nextU0 = mix(nextU0, u0, clipFactor);`)}
          next = mix(next, pos, clipFactor);
        }
      }
    }
  `),ft(i),i.constants.add(`aaWidth`,`float`,1),a.constants.add(`aaWidth`,`float`,1),i.main.add(N`
    vec3 position = ${E.getTextureAttribute(`position`)};
    float u0 = ${E.getTextureAttribute(`u0`)};
    ${M(_,N`
        float prevU0 = ${E.getTextureAttribute(`u0`,-1)};
        float nextU0 = ${E.getTextureAttribute(`u0`,1)};
        ${M(!s,N`
            u0 *= metersPerRenderUnit;
            prevU0 *= metersPerRenderUnit;
            nextU0 *= metersPerRenderUnit;
          `)}
      `)}

    // unpack values from vertex type
    float vertexType = abs(lineParameters.y);
    ${M(!y,N`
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
      gl_Position = ${Lt};
    }
    else {
      vec4 pos  = view * vec4(position, 1.0);
      vec4 prev = view * vec4(prevPosition, 1.0);
      vec4 next = view * vec4(nextPosition, 1.0);

      bool isJoin = vertexType < 3.0;
  `),ee&&i.main.add(N`vec4 other = isStartVertex ? next : prev;
bool markersHidden = areWorldMarkersHidden(pos.xyz, other.xyz);
if (!isJoin && !markersHidden) {
pos.xyz += normalize(other.xyz - pos.xyz) * getWorldMarkerSize(pos.xyz) * 0.5;
}`),t.include(On),w&&i.code.add(N`vec2 computePerspectiveInnerJoin(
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
}`),w&&i.code.add(N`float perspectiveWidthAtOffset(vec2 offset, vec2 segment, float widthAtOrigin, float widthChange) {
float segmentFraction = dot(offset, segment) / max(dot(segment, segment), EPS * EPS);
return widthAtOrigin + segmentFraction * widthChange;
}`),i.code.add(N`
    vec2 computeJoinAndCapDisplacement(
      bool isJoin,
      bool isStartVertex,
      inout vec3 left,
      inout vec3 right,
      float lineSide,
      float lineWidth,
      ${M(w,`vec2 neighborWidths,`)}
      float subdivisionFactor,
      float perspectiveDivisor
    ) {
      float leftLen = length(${M(w,N`left.xy`,N`left`)});
      float rightLen = length(${M(w,N`right.xy`,N`right`)});
      left = leftLen > EPS ? left / leftLen : vec3(0.0);
      right = rightLen > EPS ? right / rightLen : vec3(0.0);

      vec3 capDisplacementDir = vec3(0.0);
      vec3 joinDisplacementDir = vec3(0.0);
      float displacementLen = lineWidth;
      float miterDisplacementLen = lineWidth;
      float innerDisplacementLen = lineWidth;
      bool isOutside = false;
      ${M(w,`vec2 innerDisplacement = vec2(0.0);`)}

      if (isJoin) {
        // Determine if the vertex is on the outside or inside of the join.
        isOutside = (left.x * right.y - left.y * right.x) * lineSide > 0.0;

        // Compute the miter join position first.
        ${M(w,N`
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
          `,N`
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
        ${M(y,N`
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
          ${M(e.roundJoins,N`
              vec3 startDir = perpendicular(leftLen < EPS ? right : left);
              vec3 endDir = perpendicular(rightLen < EPS ? left : right);
              float factor = ${d?N`min(1.0, subdivisionFactor * ((NUM_JOIN_SUBDIVISIONS + 1.0) / NUM_JOIN_SUBDIVISIONS))`:N`subdivisionFactor`};

              float rotationAngle = acos(clamp(dot(startDir.xy, endDir.xy), -1.0, 1.0));
              joinDisplacementDir = rotateZ(startDir, -lineSide * factor * rotationAngle);
            `,N`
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

              ${M(d,N`joinDisplacementDir = (isStartVertex || subdivisionFactor > 0.0) ? endDir : startDir;`,N`joinDisplacementDir = mix(startDir, endDir, subdivisionFactor);`)}
            `)}
          displacementLen = lineWidth;
        }
      } else {
        joinDisplacementDir = perpendicular(isStartVertex ? right : left);
        ${u===0?``:N`capDisplacementDir = vec3((isStartVertex ? -right : left).xy, 0.0);`}
      }

      ${M(w,N`
        if (isJoin && !isOutside) {
          return innerDisplacement;
        }
      `)}
      return (joinDisplacementDir.xy * lineSide + capDisplacementDir.xy) * displacementLen;
    }
  `),i.main.add(N`
      clip(pos, prev, next, ${M(T,N`u0, prevU0, nextU0,`)} isStartVertex);

      vec3 clippedPos = pos.xyz;
      vec3 clippedCenter = mix(pos.xyz, isStartVertex ? next.xyz : prev.xyz, 0.5);

      pos = projectAndScale(pos);
      next = projectAndScale(next);
      prev = projectAndScale(prev);

      vec3 left = (pos.xyz - prev.xyz);
      vec3 right = (next.xyz - pos.xyz);

      float lineSize = getSize(${M(g,`clippedPos`)});
      ${M(d&&g,`float patternLineSize = getSize(clippedCenter);`)}
      ${M(d&&!g,`float patternLineSize = lineSize;`)}

      ${M(_,N`
          ${M(s,N`float lineSizeScreen = lineSize * groundMetersToScreenRatio;`,N`
              float widthPerInverseDepth = lineSize / (metersPerRenderUnit * screenPixelSizePerDistance);
              float lineSizeScreen = widthPerInverseDepth / max(-clippedPos.z, nearFar[0]);
            `)}
          float lineWidth = lineSizeScreen * pixelRatio + aaWidth;
        `,N`
          float lineWidth = lineSize * pixelRatio + aaWidth;
        `)}

      vLineWidth = noPerspectiveWrite(lineWidth, pos.w);
      ${d?N`vLineSizeInv = noPerspectiveWrite(1.0 / ${_?`lineSize`:`max(lineSize, 1.0)`}, pos.w);`:``}
  `),C&&i.main.add(N`
      float isEndVertex = float(!isStartVertex);
      vec3 segmentOrigin = mix(pos.xyz, prev.xyz, isEndVertex);
      vec3 segment = mix(right, left, isEndVertex);
      ${b?N`vec3 segmentEnd = mix(next.xyz, pos.xyz, isEndVertex);`:``}
    `),i.main.add(N`
    vIsInsideJoin = ${y?N`0`:N`float(isInsideJoin)`};
    vStretchFactor = 1.0;
    vSubdivisionFactor = 0.0;
    vJoinCenterLineSDFs = vec2(LARGE_HALF_FLOAT);

    ${M(w,N`
        vec2 neighborWidths = widthPerInverseDepth / max(vec2(prev.w, next.w), vec2(nearFar[0])) * pixelRatio + aaWidth;
      `)}

    vec2 displacementXY = computeJoinAndCapDisplacement(
      isJoin,
      isStartVertex,
      left,
      right,
      lineSide,
      lineWidth,
      ${M(w,`neighborWidths,`)}
      lineParameters.x,
      pos.w
    );
    ${M(w,N`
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
    ${S?N`vLineDistanceNorm = lineDistNorm;`:``}

    pos.xyz += displacement;
  `),i.main.add(N`if (isJoin) {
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
}`),b&&i.main.add(N`vec2 segmentDir = normalize(segment.xy);
vSegmentSDF = noPerspectiveWrite((isJoin && isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentOrigin.xy, segmentDir)), pos.w);
vReverseSegmentSDF = noPerspectiveWrite((isJoin && !isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentEnd.xy, -segmentDir)), pos.w);`),d&&(s?i.main.add(N`float stippleDistanceToScreenRatio = ${_?`groundMetersToScreenRatio`:`planarDistanceToScreenRatio`};`):i.main.add(N`vec3 segmentCenter = mix((nextPosition + position) * 0.5, (position + prevPosition) * 0.5, isEndVertex);
float stippleDistanceToScreenRatio = computeWorldToScreenRatio(segmentCenter);`),i.main.add(N`
      float segmentLengthScreenDouble = length(segment.xy);
      float segmentLengthScreen = segmentLengthScreenDouble * 0.5;
      float discreteStippleDistanceToScreenRatio = discretizeStippleDistanceToScreenRatio(stippleDistanceToScreenRatio);
      float segmentLengthRender = ${M(_,N`abs(mix(nextU0 - u0, u0 - prevU0, isEndVertex))`,N`length(mix(nextPosition - position, position - prevPosition, isEndVertex))`)};

      ${M(!s||_,N`
          float segmentStartRender = ${M(_,N`mix(u0, prevU0, isEndVertex)`,N`mix(u0, u0 - segmentLengthRender, isEndVertex)`)};
        `)}

      vStipplePatternStretch = stippleDistanceToScreenRatio / discreteStippleDistanceToScreenRatio;
    `),s?i.main.add(N`float segmentLengthPseudoScreen = segmentLengthScreen / pixelRatio * discreteStippleDistanceToScreenRatio / stippleDistanceToScreenRatio;
float startPseudoScreen = u0 * discreteStippleDistanceToScreenRatio - mix(0.0, segmentLengthPseudoScreen, isEndVertex);`):i.main.add(N`float startPseudoScreen = segmentStartRender * discreteStippleDistanceToScreenRatio;
float segmentLengthPseudoScreen = segmentLengthRender * discreteStippleDistanceToScreenRatio;`),i.uniforms.add(new P(`stipplePatternPixelSize`,e=>ar(e))),i.main.add(N`
      float patternLength = patternLineSize * stipplePatternPixelSize;
      vec2 stippleDistanceLimits;

      ${M(_,N`
          stippleDistanceLimits = vec2(segmentStartRender, segmentStartRender + segmentLengthRender);
          vStipplePatternStretch = 1.0;

          ${M(v,N`
              // The v-coordinate used in case of an image pattern.
              bool isLeft = lineSide < 0.0;
              vStippleV = isLeft ? 0.0 : 1.0;
            `)}
        `,N`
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

      ${M(T,N`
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
    `)),i.main.add(N`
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
    }`),t.include(st,e),t.include(En),a.include(at),a.include(Ze),a.include(Ve,e),a.main.add(`discardBySlice(vpos);`),a.code.add(N`
    float lineFeatheringFactor(float lineWidth, float lineDistance) {
      /**
       * Determine whether we are inside the feathering region or not, under
       * consideration of triangle stretch and the distance to the centerline.
       */
      float stretchFactor = float(vIsInsideJoin) > 0.5 ? noPerspectiveRead(vStretchFactor) : 1.0;
      float featherWidth = 2.0;
      // Keep the filter in render-target pixels, including when its two sides overlap on a subpixel stroke.
      float featherStartDistance = lineWidth - featherWidth / stretchFactor;
      float straightLineWidth = ${w?N`noPerspectiveRead(vSubdivisionFactor > 0.5 ? vJoinLineWidths.x : vJoinLineWidths.y)`:`lineWidth`};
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
  `),a.main.add(N`
    float lineWidth = noPerspectiveRead(vLineWidth);
    float lineDistance = noPerspectiveRead(vLineDistance);
    ${M(S,N`float lineDistanceNorm = noPerspectiveRead(vLineDistanceNorm);`)}
  `),x&&a.main.add(N`float nominalLineWidth = lineWidth - aaWidth;`),p?a.main.add(N`vec4 albedo = vec4(1.0, 0.0, 1.0, 1.0);
vec4 finalColor = albedo;`):(b&&a.main.add(N`
        float sdf = noPerspectiveRead(min(vSegmentSDF, vReverseSegmentSDF));
        vec2 fragmentPosition = vec2(min(sdf, 0.0), lineDistance);

        float fragmentRadius = length(fragmentPosition);
        float fragmentCapSDF = (fragmentRadius - ${x?`nominalLineWidth`:`lineWidth`}) * 0.5; // Divide by 2 to transform from double pixel scale
        float capCoverage = clamp(0.5 - fragmentCapSDF, 0.0, 1.0);

        if (capCoverage < alphaCutoff) {
          discard;
        }
      `),x?a.main.add(N`vec2 stipplePosition = vec2(
min(getStippleCapDistance(), 0.0) * nominalLineWidth,
lineDistance
);
float stippleRadius = length(stipplePosition);
float stippleCapSDF = (stippleRadius - nominalLineWidth) * 0.5;
float stippleCoverage = clamp(0.5 - stippleCapSDF, 0.0, 1.0);
float lineCoverage = min(lineFeatheringFactor(lineWidth, lineDistance), capCoverage);
float stippleAlpha = lineCoverage > 0.0 ? min(stippleCoverage, lineCoverage) / lineCoverage : 0.0;`):a.main.add(N`float stippleAlpha = getStippleAlpha(lineWidth);`),l!==11&&a.main.add(N`discardByStippleAlpha(stippleAlpha, alphaCutoff);`),a.uniforms.add(new nt(`intrinsicColor`,e=>e.color)).main.add(N`vec4 color = intrinsicColor * vColor;
color.a = noPerspectiveRead(color.a);`),m&&a.uniforms.add(new nt(`innerColor`,e=>e.innerColor??e.color),new P(`innerWidth`,(e,t)=>e.innerWidth*t.camera.pixelRatio)).main.add(N`float distToInner = abs(lineDistance) - innerWidth;
float innerAA = clamp(0.5 - distToInner, 0.0, 1.0);
float innerAlpha = innerColor.a + color.a * (1.0 - innerColor.a);
color = mix(color, vec4(innerColor.rgb, innerAlpha), innerAA);`),a.main.add(`vec4 albedo = blendStipple(color, stippleAlpha);`),f&&(a.uniforms.add(new P(`falloff`,e=>e.falloff)),a.main.add(N`albedo.a *= pow(max(0.0, 1.0 - abs(lineDistanceNorm)), falloff);`)),a.main.add(N`albedo.a *= ${x?`lineCoverage`:`lineFeatheringFactor(lineWidth, lineDistance)`};`),h&&(i.main.add(`vec4 animatedAlphaTimeStamps = ${E.getTextureAttribute(`timeStamps`)};`),t.include(lr,e),a.main.add(`albedo.a *= animatedAlpha();`)),c?(r.add(`vnormal`,`vec3`),i.include(Jt,e),i.main.add(`vnormal = getLocalUp(vpos, localOrigin);`),t.include(Dn,e),a.main.add(`vec4 finalColor = evaluateSceneLightingFragment(vpos, vnormal, albedo);`)):a.main.add(`vec4 finalColor = albedo;`)),a.main.add(N`outputColorHighlightOLID(applySlice(finalColor, vpos), albedo.rgb);`),t}var Ur=Object.freeze(Object.defineProperty({__proto__:null,build:Hr,numRoundJoinSubdivisions:1},Symbol.toStringTag,{value:`Module`})),Wr=class extends Zt{constructor(t,n){super(t,n,Et(Ir())),this.shader=new Xt(Ur,()=>e(()=>import(`./RibbonLine.glsl-BeJIA8iX.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70]),import.meta.url)),this.ignoreUnused=!0,this.primitiveType=n.wireframe?pt.LINES:pt.TRIANGLE_STRIP}_makePipelineState(e,t){let{output:n,hasOccludees:r}=e;return jt({blending:We(n,!1,e.emissionDimmingPass),depthTest:Je(n),depthWrite:ze(e),colorWrite:At,stencilWrite:r?bn:null,stencilTest:r?t?yn:pn:null,polygonOffset:qe(e)})}initializePipeline(e){if(e.occluder){let{hasOccludees:t}=e;this._occluderPipelineTransparent=jt({blending:kt,polygonOffset:qe(e),depthTest:vn,depthWrite:null,colorWrite:At,stencilWrite:null,stencilTest:t?xn:null}),this._occluderPipelineOpaque=jt({blending:kt,polygonOffset:qe(e),depthTest:t?vn:_n,depthWrite:null,colorWrite:At,stencilWrite:t?hn:null,stencilTest:t?fn:null}),this._occluderPipelineMaskWrite=jt({blending:null,polygonOffset:qe(e),depthTest:_n,depthWrite:null,colorWrite:null,stencilWrite:t?bn:null,stencilTest:t?yn:null})}return this._occludeePipeline=this._makePipelineState(e,!0),this._makePipelineState(e,!1)}getPipeline(e,t,n){if(n)return this._occludeePipeline;switch(e.occluder){case 11:return this._occluderPipelineTransparent??super.getPipeline(e,t,n);case 10:return this._occluderPipelineOpaque??super.getPipeline(e,t,n);default:e.occluder;case void 0:case null:return this._occluderPipelineMaskWrite??super.getPipeline(e,t,n)}}};Wr=d([he(`esri.views.3d.webgl-engine.shaders.RibbonLineTechnique`)],Wr);var V=class extends ot{constructor(e){super(),this.spherical=e,this.emissionSource=0,this.pbrMode=0,this.draped=!1,this.shadingEnabled=!1,this.worldSized=!1,this.hasScreenSizePerspective=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.hasVVOpacity=!1,this.hasOccludees=!1,this.occluder=!1,this.receiveShadows=!0,this.hasShadowHighlights=!1,this.receiveAmbientOcclusion=!0,this.receiveGlobalIllumination=!0,this.textureCoordinateType=0,this.hasVVInstancing=!1,this.hasSliceTranslatedView=!0,this.overlayEnabled=!1,this.snowCover=!1,this.renderOccluded=!1,this.useCustomDTRExponentForWater=!1,this.hasColorTexture=!1,this.useFillLights=!1}get lineWidthRequiresPosition(){return this.hasScreenSizePerspective||this.worldSized&&!this.draped}};d([j({count:8})],V.prototype,`emissionSource`,void 0),d([j({count:8})],V.prototype,`pbrMode`,void 0),d([j()],V.prototype,`draped`,void 0),d([j()],V.prototype,`shadingEnabled`,void 0),d([j()],V.prototype,`worldSized`,void 0),d([j()],V.prototype,`hasScreenSizePerspective`,void 0),d([j()],V.prototype,`hasVVSize`,void 0),d([j()],V.prototype,`hasVVColor`,void 0),d([j()],V.prototype,`hasVVOpacity`,void 0),d([j()],V.prototype,`hasOccludees`,void 0),d([j()],V.prototype,`occluder`,void 0),d([j()],V.prototype,`receiveShadows`,void 0),d([j()],V.prototype,`hasShadowHighlights`,void 0),d([j()],V.prototype,`receiveAmbientOcclusion`,void 0),d([j()],V.prototype,`receiveGlobalIllumination`,void 0);var H=class extends V{constructor(){super(...arguments),this.capType=0,this.animation=2,this.polygonOffsetIndex=0,this.numJoinSubdivisions=1,this.polygonOffset=0,this.writeDepth=!1,this.transparent=!1,this.enableOITOffset=!0,this.stippleEnabled=!1,this.stippleOffColorEnabled=!1,this.stipplePreferContinuous=!0,this.roundJoins=!1,this.applyMarkerOffset=!1,this.falloffEnabled=!1,this.innerColorEnabled=!1,this.wireframe=!1,this.imagePattern=!1,this.useFlatJoinVarying=!1}get hasAnimation(){return this.animation!==0}get usePerspectiveCorrectStipple(){return this.worldSized&&!this.draped}};d([j({count:3})],H.prototype,`capType`,void 0),d([j({count:4})],H.prototype,`animation`,void 0),d([j({count:16})],H.prototype,`polygonOffsetIndex`,void 0),d([j({count:8})],H.prototype,`numJoinSubdivisions`,void 0),d([j({count:5})],H.prototype,`polygonOffset`,void 0),d([j()],H.prototype,`writeDepth`,void 0),d([j()],H.prototype,`transparent`,void 0),d([j()],H.prototype,`enableOITOffset`,void 0),d([j()],H.prototype,`stippleEnabled`,void 0),d([j()],H.prototype,`stippleOffColorEnabled`,void 0),d([j()],H.prototype,`stipplePreferContinuous`,void 0),d([j()],H.prototype,`roundJoins`,void 0),d([j()],H.prototype,`applyMarkerOffset`,void 0),d([j()],H.prototype,`falloffEnabled`,void 0),d([j()],H.prototype,`innerColorEnabled`,void 0),d([j()],H.prototype,`wireframe`,void 0),d([j()],H.prototype,`imagePattern`,void 0),d([j()],H.prototype,`useFlatJoinVarying`,void 0);var Gr=class extends Nn{constructor(e,t){super(e,qr),this.produces=new Map([[2,e=>vt(e)||mt(e)&&this.parameters.renderOccluded===8],[3,e=>_t(e)],[10,e=>xt(e)&&this.parameters.renderOccluded===8],[11,e=>xt(e)&&this.parameters.renderOccluded===8],[4,e=>mt(e)&&this.parameters.writeDepth&&this.parameters.renderOccluded!==8],[8,e=>mt(e)&&!this.parameters.writeDepth&&this.parameters.renderOccluded!==8],[18,e=>bt(e)]]),this._configuration=new H(t.state.isGlobal),this._isAssumedMetalDriver=t.stage.renderer.renderContext.rctx.isAssumedMetalDriver}updateConfiguration(e){super.updateConfiguration(e),this._configuration.useFlatJoinVarying=!this._isAssumedMetalDriver;let t=this.parameters.stipplePattern!=null&&this.parameters.stippleTexture!=null&&e.output!==10,n=t&&this.parameters.isImagePattern()&&this._configuration.draped,r=this.parameters.usesWorldSizedWidth(n);this._configuration.polygonOffset=this.parameters.polygonOffset,this._configuration.stippleEnabled=t,this._configuration.stippleOffColorEnabled=t&&this.parameters.stippleOffColor!=null,this._configuration.stipplePreferContinuous=t&&this.parameters.stipplePreferContinuous,this._configuration.numJoinSubdivisions=ei(this.parameters.join,t),this._configuration.hasSlicePlane=this.parameters.hasSlicePlane,this._configuration.roundJoins=this.parameters.join===`round`,this._configuration.capType=this.parameters.cap,this._configuration.applyMarkerOffset=this.parameters.markerParameters!=null&&$r(this.parameters.markerParameters),this._configuration.polygonOffsetIndex=this.parameters.polygonOffsetIndex,this._configuration.writeDepth=this.parameters.writeDepth,this._configuration.innerColorEnabled=this.parameters.innerWidth>0&&this.parameters.innerColor!=null,this._configuration.falloffEnabled=this.parameters.falloff>0,this._configuration.wireframe=this.parameters.wireframe,this._configuration.animation=this.parameters.animation,this._configuration.emissionSource=+!!this.emissions,this._configuration.hasScreenSizePerspective=!!this.parameters.screenSizePerspective&&!r,this._configuration.worldSized=r,this._configuration.imagePattern=n}get visible(){return this.parameters.color[3]>=.003913894324853229||this.parameters.stipplePattern!=null&&(this.parameters.stippleOffColor?.[3]??0)>.003913894324853229}get emissions(){return this.parameters.emissiveStrength>0?this.parameters.renderOccluded===8?1:2:0}setParameters(e,t){e.animation=this.parameters.animation,super.setParameters(e,t)}intersectRayDraped({attributes:e},t,n,r,i,a,o){if(!t.options.selectionMode)return;let s=this._getLineSize(e,!0),c=n[0],l=n[1],u=Zr(s,a,o,this.parameters.usesWorldSizedWidth()),d=Number.MAX_VALUE,p=0;for(let t of Qr(ni,ri,this.parameters,e)){let e=c-ni[0],n=l-ni[1],r=ri[0]-ni[0],i=ri[1]-ni[1],a=r*e+i*n,o=r*r+i*i,s=f(a/o,0,1),u=r*s-e,m=i*s-n,h=u*u+m*m;h<d&&(d=h,p=t)}d<u*u&&r(i.distance,i.renderDistance,i.normal,p)}intersectRay(e,t,n,r,i,a){let{options:o,camera:s}=n;if(!o.selectionMode||!e.visible||!s)return;if(!wt(t)){v.getLogger(`esri.views.3d.webgl-engine.materials.RibbonLineMaterial`).error(`intersection assumes a translation-only matrix`);return}let c=this._getLineSize(e.attributes);this.parameters.worldSized?this._intersectRayWithWorldSizedLine(e,t,n,c,a):this._intersectRayWithScreenSizedLine(e,t,n,c,a)}_intersectRayWithScreenSizedLine(e,t,r,a,o){let{camera:c}=r,l=e.attributes,d=l.get(`position`).data,f=oi;s(f,r.point);let p=a*c.pixelRatio,h=Ci*c.pixelRatio,g=p/2+h;O(vi[0],f[0]-g,f[1]+g,0),O(vi[1],f[0]+g,f[1]+g,0),O(vi[2],f[0]+g,f[1]-g,0),O(vi[3],f[0]-g,f[1]-g,0);for(let e=0;e<4;e++)if(!c.unprojectFromRenderScreen(vi[e],J[e]))return;Ce(c.eye,J[0],J[1],yi),Ce(c.eye,J[1],J[2],bi),Ce(c.eye,J[2],J[3],xi),Ce(c.eye,J[3],J[0],Si);let _=Number.MAX_VALUE,v=0;for(let e of this._forEachTransformedLineSegment(U,W,d,t,Xr(this.parameters,l))){if(A(yi,U)<0&&A(yi,W)<0||A(bi,U)<0&&A(bi,W)<0||A(xi,U)<0&&A(xi,W)<0||A(Si,U)<0&&A(Si,W)<0)continue;let t=c.projectToRenderScreen(U,si),r=c.projectToRenderScreen(W,ci);if(t==null||r==null)continue;if(t[2]<0&&r[2]>0){i(K,U,W);let e=c.frustum,n=-A(e[4],U)/D(K,Te(e[4]));if(u(K,K,n),ee(U,U,K),!c.projectToRenderScreen(U,t))continue}else if(t[2]>0&&r[2]<0){i(K,W,U);let e=c.frustum,t=-A(e[4],W)/D(K,Te(e[4]));if(u(K,K,t),ee(W,W,K),!c.projectToRenderScreen(W,r))continue}else if(t[2]<0&&r[2]<0)continue;t[2]=0,r[2]=0;let o=Fe(t,r,mi),s=Ie(o,f);if(!(s>=_)){if(this.parameters.screenSizePerspective){let e=this.computeScreenSizePerspectiveWidth(o,U,W,f,c,a,h);if(s>=e*e)continue}_=s,n(di,U),n(fi,W),v=e}}if(_<g*g){let{rayBegin:e,rayEnd:t}=r,n=Number.MAX_VALUE;if(Le(Fe(di,fi,mi),Fe(e,t,hi),q)){i(q,q,e);let r=m(q);u(q,q,1/r),n=r/k(e,t)}o(n,n,q,v)}}_intersectRayWithWorldSizedLine(e,t,r,i,a){let{camera:o,ray:s,metersPerRenderUnit:c}=r,l=e.attributes,u=l.get(`position`).data,d=i/(2*c),f=1/0,p=0;for(let e of this._forEachTransformedLineSegment(U,W,u,t,Xr(this.parameters,l))){let t=Pn(U,W,d,o,s,pi);if(t!=null&&t<f&&(f=t,p=e,n(q,pi),t===0))break}f<1/0&&a(f,f,q,p)}intersectScreenPolygon(e,t,n,r){let{options:i}=n;if(!i.selectionMode||!e.visible)return null;if(!wt(t))return v.getLogger(`esri.views.3d.webgl-engine.materials.RibbonLineMaterial`).error(`intersection assumes a translation-only matrix`),null;let a=this._getLineSize(e.attributes);return this.parameters.worldSized?this._intersectWorldSizedPolygon(e,t,n,r,a):this._intersectScreenSizedPolygon(e,t,n,r,a)}_intersectScreenSizedPolygon(e,t,n,r,i){let{camera:a,screenPolygonPrimitiveProcessor:o}=n,s=e.attributes,c=s.get(`position`).data,l=Ci,u=l*a.pixelRatio,d=new gn(4);for(let e of this._forEachTransformedLineSegment(U,W,c,t,Xr(this.parameters,s)))for(let[t,n]of o.processLineSegment(wi,U,W)){if(!sn(a,t,n,si,ci))continue;let o=Fe(si,ci,mi),s=i/2+l;this.parameters.screenSizePerspective&&(p(oi,si,ci,.5),s=Math.max(s,this.computeScreenSizePerspectiveWidth(o,t,n,oi,a,i,u)/a.pixelRatio)),a.renderToScreen(si,li),a.renderToScreen(ci,ui),rn(r,li,ui,s)&&(Re(Fe(t,n,hi),a.eye,G),d.updateIfCloserFromValues(k(a.eye,G),e,G,null))}return d}_intersectWorldSizedPolygon(e,t,n,r,i){let{camera:a,screenPolygonPrimitiveProcessor:o,metersPerRenderUnit:s}=n,{attributes:c}=e,l=c.get(`position`).data,u=i/(2*s),d=new gn(4);for(let e of this._forEachTransformedLineSegment(U,W,l,t,Xr(this.parameters,c)))for(let[t,n]of o.processLineSegment(wi,U,W)){Re(Fe(t,n,hi),a.eye,G);let i=k(a.eye,G);d.valid&&i>=d.distance||In(t,n,u,a,r)&&d.updateIfCloserFromValues(i,e,G,null)}return d}intersectScreenPolygonDraped({attributes:e},t,n,r,i,a){if(!n.options.selectionMode)return null;let o=Zr(this._getLineSize(e,!0),i,a,this.parameters.usesWorldSizedWidth());for(let n of Qr(ni,ri,this.parameters,e,t))if(rn(r,ni,ri,o))return new Qt(n);return null}createBufferWriter(){return new Jr(Ir(this.parameters),Rr(this.parameters),this.parameters,this._isAssumedMetalDriver)}createGLMaterial(e){return new Kr(e)}validateParameters(e){e.join!==`miter`&&(e.miterLimit=0),e.markerParameters!=null&&(e.markerScale=e.markerParameters.width/e.width)}update(e){return this.parameters.hasAnimation?(this.setParameters({timeElapsed:se(e.time)},!1),e.dt!==0):!1}computeScreenSizePerspectiveWidth(e,t,n,r,i,a,o){let s=Pe(e,r);p(G,t,n,s),w(ii,G,i.viewMatrix);let c=m(ii),l=this.computeCameraAbsCosAngle(G,i,this._configuration.spherical);return ti.update(l,c,this.parameters.screenSizePerspective,this.parameters.screenSizePerspectiveMinPixelReferenceSize),ti.apply(a)*i.pixelRatio/2+o}computeCameraAbsCosAngle(e,t,n){return n?fe(q,e):O(q,0,0,1),i(ai,e,t.eye),fe(ai,ai),Math.abs(D(q,ai))}_getLineSize(e,t=!1){let n=this.parameters.width;if(this.parameters.vvSize){let r=e.get(`sizeFeatureAttribute`).data[0];Number.isNaN(r)?t&&(n*=this.parameters.vvSize.fallback[0]):n*=f(this.parameters.vvSize.offset[0]+r*this.parameters.vvSize.factor[0],this.parameters.vvSize.minSize[0],this.parameters.vvSize.maxSize[0])}else e.has(`size`)&&(n*=e.get(`size`).data[0]);return n}*_forEachTransformedLineSegment(e,t,n,r,i){let a=i?n.length-2:n.length-5;for(let i=0;i<a;i+=3){e[0]=n[i]+r[12],e[1]=n[i+1]+r[13],e[2]=n[i+2]+r[14];let a=(i+3)%n.length;t[0]=n[a]+r[12],t[1]=n[a+1]+r[13],t[2]=n[a+2]+r[14],yield i/3}}},Kr=class extends $t{constructor(){super(...arguments),this._stipplePattern=null}dispose(){super.dispose(),this._stippleTextures?.release(this._stipplePattern),this._stipplePattern=null}beginSlot(e){let{stipplePattern:t}=this._material.parameters;return this._stipplePattern!==t&&(this._material.setParameters({stippleTexture:this._stippleTextures.swap(t,this._stipplePattern)}),this._stipplePattern=t),this.getTechnique(Wr,e)}},qr=class extends tt{constructor(){super(...arguments),this._width=0,this.color=_,this.join=`miter`,this.cap=0,this.miterLimit=5,this.shadingEnabled=!1,this.writeDepth=!0,this.polygonOffset=0,this.polygonOffsetIndex=0,this.stippleTexture=null,this.stipplePreferContinuous=!0,this.markerParameters=null,this.markerScale=1,this.hasSlicePlane=!1,this.vvFastUpdate=!1,this.isClosed=!1,this.falloff=0,this.innerWidth=0,this.wireframe=!1,this.timeElapsed=S(0),this.animation=0,this.animationSpeed=1,this.trailLength=1,this.startTime=S(0),this.endTime=S(1/0),this.worldSized=!1}get width(){return this.isImagePattern()?this.stipplePattern.width:this._width}set width(e){this._width=e}get transparent(){return this.color[3]<1||this.hasAnimation||this.stipplePattern!=null&&(this.stippleOffColor?.[3]??0)<1}get hasAnimation(){return this.animation!==0}usesWorldSizedWidth(e=this.isImagePattern()){return this.worldSized||e}isImagePattern(){return Rt(this.stipplePattern)&&this.stippleTexture!=null}},Jr=class{constructor(e,t,n,r){this.layout=e,this.textureBufferLayout=t,this._parameters=n,this._isAssumedMetalDriver=r,this.numJoinSubdivisions=ei(this._parameters.join,this._parameters.stipplePattern!=null)}_isClosed(e){return Xr(this._parameters,e)}allocate(e){return this.layout.createBuffer(e)}elementCountTextureBuffer(e){return e.get(`position`).data.length/3+(this._isClosed(e)?3:2)}elementCount(e){let t=e.get(`position`).indices.length/2+1,n=this._isClosed(e),r=n?2:4,i=+!n,a=n?t:t-1,o=this.numJoinSubdivisions*2+(this._isAssumedMetalDriver?8:4);return r+=(a-i)*o,r+=2,this._parameters.wireframe&&(r=2+(r-2)*4),r}write(e,t,n,r,i,a){a!=null&&this._writeTextureBuffer(e,n,a),r!=null&&this._writeVertexBuffer(e,n,r,i)}_writeTextureBuffer(e,t,r){let i=t.get(`position`),a=i.data.length/3,o=this._isClosed(t),{buffer:s,offset:c}=r,l=s.getField(`position`,je),u=s.getField(`u0`,Ae),d=s.getField(`sizeFeatureAttribute`,Ae),f=s.getField(`size`,Ae),p=s.getField(`colorFeatureAttribute`,Ae),m=s.getField(`color`,ke),h=s.getField(`olidColor`,ke),g=s.getField(`timeStamps`,Oe),_=s.getField(`opacityFeatureAttribute`,Ae),v=t.get(`sizeFeatureAttribute`)?.data,y=t.get(`size`)?.data,b=t.get(`colorFeatureAttribute`)?.data,x=t.get(`color`)?.data,S=t.get(`opacityFeatureAttribute`)?.data,C=t.get(`distanceToStart`)?.data,w=t.get(`timeStamps`);F(l!==null,`Expected valid position field in texture buffer`),F(u!==null,`Expected valid u0 field in texture buffer`);let T=0;for(let t=0;t<a;++t){this._getTransformedPosition(_i,i.data,t,e),t>0&&(C==null?T+=k(gi,_i):T=C[t]??T);let r=c+t+1;if(l.setVec(r,_i),u.set(r,T),n(gi,_i),d&&d.set(r,v?.length===1?v[0]:v?.[t]??0),f&&f.set(r,y?.length===1?y[0]:y?.[t]??1),p&&p.set(r,b?.length===1?b[0]:b?.[t]??0),m){if(x!=null){let e=Math.min(t*4,x.length-4);m.setValues(r,x[e],x[e+1],x[e+2],x[e+3])}else m.setValues(r,1,1,1,1)}_&&_.set(r,S?.length===1?S[0]:S?.[t]??0)}if(g!=null&&w!=null){F(w.size===4);let e=w.data;for(let t=0;t<a;++t){let n=t*4,r=c+t+1;g.set(r,0,e[n]),g.set(r,1,e[n+1]),g.set(r,2,e[n+2]),g.set(r,3,e[n+3])}}if(o){let e=c,t=c+1,n=c+2,r=c+a,i=r+1,o=r+2;s.copyItem(r,e),s.copyItem(t,i),s.copyItem(n,o),l.getVec(r,gi),l.getVec(t,_i);let d=C?.[a]??T+k(gi,_i);u.set(i,d)}else{let e=c,t=c+1,n=c+a,r=n+1;s.copyItem(t,e),s.copyItem(n,r)}let E=t.get(`olidColor`);$e()&&E!=null&&h!=null&&en(E,4,h,c)}_writeVertexBuffer(e,t,n,r){let{buffer:i,offset:a}=n,{layout:o}=this,s=t.get(`position`),c=s.indices,l=s.data.length/3,u=this._isClosed(t),d=l+(u?3:2);c&&c.length!==2*(l-1)&&console.warn(`RibbonLineMaterial does not support indices`);let f=i.getField(`textureElementIndex`,Me);F(f!=null,`Missing texture buffer index field`),F(r!=null,`Using a texture layout, but the texture range for this instance was not provided`);let p=r.from;F(r.numElements===d,`Expected number of elements in TextureBuffer to equal number of points`);let m=new Float32Array(i.buffer),h=new Float16Array(i.buffer),g=new Uint32Array(i.buffer),_=o.stride/4,v=a*_,y=v,b=m.BYTES_PER_ELEMENT/h.BYTES_PER_ELEMENT,x=(e,t,n,r=!1)=>{let i=n+1;g[v]=p+i,v++;let a=v*b;h[a++]=e,h[a++]=t+(r?Math.sign(t)*8:0),v=Math.ceil(a/b)};v+=_;let S=0,C=0;u?(S=0,C=l):(x(1,-4,0),x(1,4,0),S=1,C=l-1);let w=this._isAssumedMetalDriver;for(let e=S;e<C;e++){x(0,-1,e),x(0,1,e),w&&(x(0,-1,e,!0),x(0,1,e,!0));let t=this.numJoinSubdivisions;for(let n=0;n<t;++n){let r=(n+1)/(t+1);x(r,-1,e,w),x(r,1,e,w)}x(1,-2,e,w),x(1,2,e,w),w&&(x(1,-2,e),x(1,2,e))}u?(x(0,-1,C),x(0,1,C)):(x(0,-5,C),x(0,5,C)),Yr(m,y+_,m,y,_),v=Yr(m,v-_,m,v,_),this._parameters.wireframe&&this._addWireframeVertices(i,y,v,_)}_getTransformedPosition(e,t,n,r){let i=n*3;O(e,t[i+0],t[i+1],t[i+2]),r&&w(e,e,r)}_addWireframeVertices(e,t,n,r){let i=new Uint8Array(e.buffer,n*Float32Array.BYTES_PER_ELEMENT),a=new Uint8Array(e.buffer,t*Float32Array.BYTES_PER_ELEMENT,(n-t)*Float32Array.BYTES_PER_ELEMENT),o=r*Float32Array.BYTES_PER_ELEMENT,s=0,c=e=>s=Yr(a,e,i,s,o);for(let e=0;e<=a.length-4*o;e+=o*2)c(e),c(e+2*o),c(e+1*o),c(e+2*o),c(e+1*o),c(e+3*o)}};function Yr(e,t,n,r,i){for(let a=0;a<i;a++)n[r++]=e[t++];return r}function Xr(e,t){return e.isClosed?t.get(`position`).indices.length>2:!1}function Zr(e,t,n,r){return r?e/(2*n)+Ci*t:(e/2+Ci)*t}function*Qr(e,t,n,r,i){let a=r.get(`position`).data,o=Xr(n,r)?a.length-2:a.length-5,c=i?.[0]??0,l=i?.[1]??0;E(e,a[0]+c,a[1]+l);for(let n=3;n<o+3;n+=3){let r=n%a.length;E(t,a[r]+c,a[r+1]+l),yield n/3,s(e,t)}}function $r(e){return e.anchor===1&&e.hideOnShortSegments&&e.placement===`begin-end`&&e.worldSpace}function ei(e,t){let n=+!!t;switch(e){case`miter`:case`bevel`:return n;case`round`:return 1+n}}var ti=new Qe,U=o(),W=o(),ni=x(),ri=x(),G=o(),ii=o(),ai=o(),K=o(),q=o(),oi=o(),si=be(),ci=be(),li=ye(),ui=ye(),di=o(),fi=o(),pi=o(),mi=Ne(),hi=Ne(),gi=o(),_i=o(),vi=[be(),be(),be(),be()],J=[o(),o(),o(),o()],yi=we(),bi=we(),xi=we(),Si=we(),Ci=4,wi=[o(),o()],Ti=()=>v.getLogger(`esri.views.3d.layers.graphics.featureExpressionInfoUtils`);function Ei(e){return{cachedResult:e.cachedResult,arcade:e.arcade?{func:e.arcade.func,context:e.arcade.modules.arcadeUtils.createExecContext(null,{sr:e.arcade.context.spatialReference}),modules:e.arcade.modules}:null}}async function Di(e,t,n,r){let i=e?.expression;if(typeof i!=`string`)return null;let a=Pi(i);if(a!=null)return{cachedResult:a};let o=await ie();h(n);let s=o.arcadeUtils,c=s.createSyntaxTree(i);if(!c)return null;if(s.dependsOnView(c))return r?.error(`Expressions containing '$view' are not supported on ElevationInfo`),{cachedResult:0};let l=s.createFunction(c);return l?{arcade:{modules:o,func:l,context:s.createExecContext(null,{sr:t})}}:null}function Oi(e,t,n){return e.arcadeUtils.arcadeFeature.createFromGraphicLikeObject(e.arcadeUtils.createArcadeGeometryFromDehydratedGeometry(t.geometry),t.attributes,n,null)}function ki(e,t){if(e!=null&&!Ni(e)){if(!t||!e.arcade){Ti().errorOncePerTick(`Arcade support required but not provided`);return}e.arcade.modules.arcadeUtils.updateExecContext(e.arcade.context,t)}}function Ai(e){if(e!=null){if(Ni(e))return e.cachedResult;let t=e.arcade,n=t?.modules.arcadeUtils.executeFunction(t.func,t.context);return typeof n!=`number`&&(e.cachedResult=0,n=0),n}return 0}function ji(e,t=!1){let n=e?.featureExpressionInfo,r=n?.expression;return!t&&r!==`0`&&(n=null),n??null}var Mi={cachedResult:0};function Ni(e){return e.cachedResult!=null}function Pi(e){return e===`0`?0:null}var Fi=class e{constructor(){this._meterUnitOffset=0,this._renderUnitOffset=0,this._unit=`meters`,this._metersPerElevationInfoUnit=1,this._featureExpressionInfoContext=null,this.mode=null,this.centerInElevationSR=null}get featureExpressionInfoContext(){return this._featureExpressionInfoContext}get meterUnitOffset(){return this._meterUnitOffset}get unit(){return this._unit}set unit(e){this._unit=e,this._metersPerElevationInfoUnit=re(e)}get requiresSampledElevationInfo(){return this.mode!==`absolute-height`}reset(){this.mode=null,this._meterUnitOffset=0,this._renderUnitOffset=0,this._featureExpressionInfoContext=null,this.unit=`meters`}set offsetMeters(e){this._meterUnitOffset=e,this._renderUnitOffset=0}set offsetElevationInfoUnits(e){this._meterUnitOffset=e*this._metersPerElevationInfoUnit,this._renderUnitOffset=0}addOffsetRenderUnits(e){this._renderUnitOffset+=e}geometryZWithOffset(e,t){let n=this.calculateOffsetRenderUnits(t);return this.featureExpressionInfoContext==null?e+n:n}calculateOffsetRenderUnits(e){let t=this._meterUnitOffset,n=this.featureExpressionInfoContext;return n!=null&&(t+=Ai(n)*this._metersPerElevationInfoUnit),t/e.unitInMeters+this._renderUnitOffset}setFromElevationInfo(e){this.mode=e.mode,this.unit=C(e.unit)?e.unit:`meters`,this.offsetElevationInfoUnits=e.offset??0}setFeatureExpressionInfoContext(e){this._featureExpressionInfoContext=e}updateFeatureExpressionInfoContextForGraphic(e,t,n){e.arcade?(this._featureExpressionInfoContext=Ei(e),this.updateFeatureExpressionFeature(t,n)):this._featureExpressionInfoContext=e}updateFeatureExpressionFeature(e,t){let n=this.featureExpressionInfoContext;n?.arcade&&(n.cachedResult=void 0,ki(this._featureExpressionInfoContext,e.geometry?Oi(n.arcade.modules,e,t):null))}static fromElevationInfo(t){let n=new e;return t!=null&&n.setFromElevationInfo(t),n}};function Ii(e,t){return e.size===t?new Li(e):null}var Li=class{constructor(e){this._attribute=e}get count(){return this._attribute.indices.length}get(e,t=0){let{data:n,indices:r,stride:i}=this._attribute;return n[r[e]*i+t]}getVec(e,t){let{data:n,indices:r,size:i,stride:a}=this._attribute,o=r[e]*a;for(let e=0;e<i;e++)t[e]=n[o+e];return t}};function Ri(e,t){return Hi(e,t,1,Ii)}function zi(e,t){return Hi(e,t,2,Ii)}function Bi(e,t){return Hi(e,t,3,Ii)}function Vi(e,t){return Hi(e,t,4,Ii)}function Hi(e,t,n,r){if(e.type===1){let{vertex:r}=e.buffers,i=r.layout.fields.get(t);return i==null||i.constructor.ElementCount!==n?null:r.getField(t,i.constructor)}let i=e.attributes.get(t);return i==null?null:r(i,n)}var Ui=class extends an{constructor(){super(...arguments),this.primitiveVertexCount=1}computeAttachmentOrigin(e,t,n){return Tn(e,t,n)}},Y=class extends ot{constructor(e,t){super(),this.spherical=e,this.polygonOffset=0,this.enableOITOffset=!1,this.screenCenterOffsetUnitsEnabled=!1,this.signedDistanceFieldEnabled=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.hasVerticalOffset=!1,this.hasScreenSizePerspective=!1,this.hasRotation=!1,this.debugDrawLabelBorder=!1,this.depthTestEnabled=!0,this.pixelSnappingEnabled=!0,this.draped=!1,this.occludedFragmentFade=!1,this.hasOcclusionTexture=!1,this.hasFocusAreaStyle=!1,this.hasVertexColor=!0,this.hasVertexSize=!0,this.hasVertexRotation=!0,this.hasVertexUVi=!0,this.hasVertexCenterOffset=!0,this.olidColorInstanced=!1,this.textureCoordinateType=0,this.emissionSource=0,this.hasVVInstancing=!1,this.snowCover=!1,this.renderOccluded=!1,this.transparentOccluded=t}};d([j()],Y.prototype,`transparentOccluded`,void 0),d([j({count:5})],Y.prototype,`polygonOffset`,void 0),d([j()],Y.prototype,`enableOITOffset`,void 0),d([j()],Y.prototype,`screenCenterOffsetUnitsEnabled`,void 0),d([j()],Y.prototype,`signedDistanceFieldEnabled`,void 0),d([j()],Y.prototype,`sampleSignedDistanceFieldTexelCenter`,void 0),d([j()],Y.prototype,`hasVVSize`,void 0),d([j()],Y.prototype,`hasVVColor`,void 0),d([j()],Y.prototype,`hasVerticalOffset`,void 0),d([j()],Y.prototype,`hasScreenSizePerspective`,void 0),d([j()],Y.prototype,`hasRotation`,void 0),d([j()],Y.prototype,`debugDrawLabelBorder`,void 0),d([j()],Y.prototype,`depthTestEnabled`,void 0),d([j()],Y.prototype,`pixelSnappingEnabled`,void 0),d([j()],Y.prototype,`draped`,void 0),d([j()],Y.prototype,`occludedFragmentFade`,void 0),d([j()],Y.prototype,`hasOcclusionTexture`,void 0),d([j()],Y.prototype,`hasFocusAreaStyle`,void 0),d([j()],Y.prototype,`hasVertexColor`,void 0),d([j()],Y.prototype,`hasVertexSize`,void 0),d([j()],Y.prototype,`hasVertexRotation`,void 0),d([j()],Y.prototype,`hasVertexUVi`,void 0),d([j()],Y.prototype,`hasVertexCenterOffset`,void 0);var Wi=class extends Ui{constructor(e,t,n=!1){super(e,ba),this.produces=new Map([[12,e=>ht(e)&&!this.parameters.drawAsLabel&&!this._configuration.transparentOccluded],[13,e=>ht(e)&&!this.parameters.drawAsLabel&&this._configuration.transparentOccluded],[14,e=>ht(e)&&this.parameters.drawAsLabel],[18,e=>this.parameters.draped&&ht(e)]]),this._visible=!0,this._configuration=new Y(t,n)}updateConfiguration(e){super.updateConfiguration(e);let{parameters:t,_configuration:n}=this,r=t.draped;n.enableOITOffset=e.enableOITOffset,n.hasSlicePlane=this.parameters.hasSlicePlane,n.hasVerticalOffset=!!this.parameters.verticalOffset,n.hasScreenSizePerspective=!!this.parameters.screenSizePerspective,n.screenCenterOffsetUnitsEnabled=this.parameters.centerOffsetUnits===`screen`,n.polygonOffset=this.parameters.polygonOffset,n.draped=r,n.pixelSnappingEnabled=this.parameters.pixelSnappingEnabled,n.signedDistanceFieldEnabled=this.parameters.textureIsSignedDistanceField,n.sampleSignedDistanceFieldTexelCenter=this.parameters.sampleSignedDistanceFieldTexelCenter,n.hasRotation=this.parameters.hasRotation,n.hasVVSize=!!this.parameters.vvSize,n.hasVVColor=!!this.parameters.vvColor,n.occludedFragmentFade=!r&&!!this.parameters.occludedFragmentOpacity,n.hasFocusAreaStyle=this.parameters.focusAreaStyle!=null,n.depthTestEnabled=this.parameters.depthEnabled,n.hasVertexColor=this.parameters.hasVertexColor,n.hasVertexSize=this.parameters.hasVertexSize,n.hasVertexRotation=this.parameters.hasVertexRotation,n.hasVertexUVi=this.parameters.hasVertexUVi,n.hasVertexCenterOffset=this.parameters.hasVertexCenterOffset,mt(e.output)&&(n.debugDrawLabelBorder=!!it.LABELS_SHOW_BORDER),n.hasOcclusionTexture=!t.drawAsLabel&&n.transparentOccluded&&yt(e.output)}intersectRay(e,t,r,i,a,s){let{options:{selectionMode:c,hud:l,excludeLabels:d},point:f,camera:p}=r,{parameters:h}=this;if(c&&l&&(!d||!h.isLabel)&&e.visible&&f&&p){for(let{renderScreenPosition:i,screenSize:a,pixelRatioTolerance:c,halfOutlineSize:l,rotationAngle:d,anchor:g,centerView:_}of this._forEachScreenSpaceHUDInstance(ma,e,t,p))if(Ji(f,i[0],i[1],a,c,l,d,h,g)){let e=r.ray;if($i[0]=f[0],$i[1]=f[1],$i[2]=i[2],p.unprojectFromRenderScreen($i,X)){let t=o();n(t,e.direction);let r=1/m(t);u(t,t,r);let i=k(e.origin,X)*r,a=o();w(a,_,p.inverseViewMatrix),s(i,i,t,-1,a)}}}}*_forEachScreenSpaceHUDInstance(e,t,r,a){let{parameters:o}=this,c=Bi(t,`position`),l=zi(t,`size`),d=Bi(t,`normal`),f=Ri(t,`rotation`),p=Bi(t,`centerOffset`),m=Vi(t,`featureAttribute`),h=o.size,_=y(ra,r),v=o.centerOffsetUnits===`screen`;for(let t=0;t<c.count;t++){let{scaleX:y,scaleY:b}=Sa(m?.getVec(t,aa)??null,o,a.pixelRatio);if(c.getVec(t,X),w(X,X,r),w(X,X,a.viewMatrix),p?p.getVec(t,Q):O(Q,0,0,0),!v&&(X[0]+=Q[0],X[1]+=Q[1],Q[2]!==0)){let e=Q[2];fe(Q,X),i(X,X,u(Q,Q,e))}d.getVec(t,Qi),le(Qi,Qi,_);let{normal:x,cosAngle:S}=qi(Qi,a,ga),C=wa(o,X,S,a,Zi);if(g(X,X,x,C),a.applyProjection(X,Z),Z[0]>-1){v&&(Q[0]||Q[1])&&(Z[0]+=Q[0]*a.pixelRatio,Q[1]!==0&&(Z[1]+=Zi.alignmentEvaluator.apply(Q[1])*a.pixelRatio),a.unapplyProjection(Z,X)),Z[0]+=o.screenOffset[0]*a.pixelRatio,Z[1]+=o.screenOffset[1]*a.pixelRatio,Z[0]=Math.floor(Z[0]),Z[1]=Math.floor(Z[1]),$[0]=h[0],$[1]=h[1],l!=null&&($[0]*=l.get(t,0),$[1]*=l.get(t,1)),Zi.evaluator.applyVec2($,$);let r=0;o.textureIsSignedDistanceField&&(r=Math.min(o.outlineSize,.5*$[0])*a.pixelRatio/2),$[0]*=y,$[1]*=b,n(e.centerView,X),O(e.renderScreenPosition,Z[0],Z[1],Z[2]),s(e.screenSize,$),e.pixelRatioTolerance=_a*a.pixelRatio,e.halfOutlineSize=r,e.rotationAngle=o.rotation+(f?.get(t)??0),e.anchor=Ut(o),yield e}}}*_forEachDrapedHUDInstance(e,t,n){let r=Bi(t,`position`),i=zi(t,`size`),a=Ri(t,`rotation`),o=Vi(t,`featureAttribute`),c=this.parameters,l=c.size;e.pixelRatioTolerance=va*n,e.anchor=Ut(c);for(let t=0;t<r.count;t++){let{scaleX:u,scaleY:d}=Sa(o?.getVec(t,aa)??null,c,n);e.x=r.get(t,0),e.y=r.get(t,1),$[0]=l[0],$[1]=l[1],i!=null&&($[0]*=i.get(t,0),$[1]*=i.get(t,1)),e.halfOutlineSize=0,c.textureIsSignedDistanceField&&(e.halfOutlineSize=Math.min(c.outlineSize,.5*$[0])*n/2),$[0]*=u,$[1]*=d,s(e.screenSize,$),e.rotationAngle=c.rotation+(a?.get(t)??0),yield e}}intersectRayDraped(e,t,n,r,i,a){let o=this.parameters;for(let{x:t,y:s,screenSize:c,pixelRatioTolerance:l,halfOutlineSize:u,rotationAngle:d,anchor:f}of this._forEachDrapedHUDInstance(ha,e,a))Ji(n,t,s,c,l,u,d,o,f)&&r(i.distance,i.renderDistance,i.normal,-1)}intersectScreenPolygonDraped(e,t,n,r,i){if(!n.options.selectionMode||n.options.excludeLabels&&this.parameters.isLabel)return null;let a=this.parameters;for(let{x:n,y:o,screenSize:s,pixelRatioTolerance:c,halfOutlineSize:l,rotationAngle:u,anchor:d}of this._forEachDrapedHUDInstance(ha,e,i))if(Yi(r,n+t[0],o+t[1],s,c,l,u,a,d,!1))return new Qt(-1);return null}intersectScreenPolygon(e,t,n,r){let{options:{selectionMode:i,hud:a,excludeLabels:o},camera:s}=n,{parameters:c}=this;if(!i||!a||o&&c.isLabel||!e.visible||t==null)return null;let l=new gn(1),u=1/s.pixelRatio;for(let{renderScreenPosition:i,screenSize:a,pixelRatioTolerance:o,halfOutlineSize:d,rotationAngle:f,anchor:p,centerView:m}of this._forEachScreenSpaceHUDInstance(ma,e,t,s)){let e=w(X,m,s.inverseViewMatrix);if(!n.screenPolygonPrimitiveProcessor?.validatePoint(e))continue;let t=i[0]*u,h=(s.fullHeight-i[1])*u;if(da[0]=a[0]*u,da[1]=a[1]*u,Yi(r,t,h,da,o*u,d*u,f,c,p,!0)){let t=k(s.eye,e);l.updateIfCloserFromValues(t,-1,e,null)}}return l.valid?l:null}createBufferWriter(){return new xa(this.parameters)}createPrimitivePositionReader(e,t){F(t!=null,`HUD geometry requires instancing`);let n=e.vertex.getField(`position`,je);return e=>n.getVec(0,e)}applyShaderOffsets(e,t,n,r,i,a,o,s){le(ea,n,y(ra,r));let c=qi(ea,o,ga),l=Ca(m(t),o),u=wa(this.parameters,t,c.cosAngle,o,s);g(t,t,c.normal,u+l),g(e,e,ea,u+l);let d=a+u;this._applyPolygonOffsetView(t,c,d,o,t),this._applyCenterOffsetView(t,i,t)}applyShaderOffsetsNDC(e,t,r,i,a,o){return this._applyCenterOffsetNDC(e,t,i,a),o!=null&&n(o,a),this._applyPolygonOffsetNDC(a,r,i,a),a}_applyPolygonOffsetView(e,t,r,i,a){let o=i.aboveGround?1:-1,s=Math.sign(r);s===0&&(s=o);let c=o*s;if(this.parameters.shaderPolygonOffset<=0)return n(a,e);let l=f(Math.abs(t.cosAngle),.01,1),d=1-Math.sqrt(1-l*l)/l/i.viewport[2];return c>0?u(a,e,d):u(a,e,1/d),a}_applyCenterOffsetView(e,t,r){let i=this.parameters.centerOffsetUnits!==`screen`;return r!==e&&n(r,e),i&&(r[0]+=t[0],r[1]+=t[1],t[2]&&(fe(Qi,r),ne(r,r,u(Qi,Qi,t[2])))),r}_applyCenterOffsetNDC(e,t,r,i){let a=this.parameters.centerOffsetUnits!==`screen`;return i!==e&&n(i,e),a||(i[0]+=t[0]/r.fullWidth*2,i[1]+=t[1]/r.fullHeight*2),i}_applyPolygonOffsetNDC(e,t,r,i){let a=this.parameters.shaderPolygonOffset;if(e!==i&&n(i,e),a){let e=r.aboveGround?1:-1,n=e*Math.sign(t);i[2]-=(n||e)*a}return i}set visible(e){this._visible=e}get visible(){let{color:e,outlineSize:t,outlineColor:n}=this.parameters,r=e[3]>=.003913894324853229||t>=.003913894324853229&&n[3]>=.003913894324853229;return this._visible&&r}createGLMaterial(e){return new Gi(e)}calculateRelativeScreenBounds(e,t,n=ge()){return Ki(this.parameters,e,t,n),n[2]=n[0]+e[0],n[3]=n[1]+e[1],n}},Gi=class extends Yt{constructor(e){super({...e,...e.material.parameters})}beginSlot(e){return this.updateTexture(this._material.parameters.textureId),this._material.setParameters(this.textureBindParameters),this.getTechnique(Vt,e)}};function Ki(e,t,n,r){r[0]=e.anchorPosition[0]*-t[0]+e.screenOffset[0]*n,r[1]=e.anchorPosition[1]*-t[1]+e.screenOffset[1]*n}function qi(e,t,n){return w(n.normal,e,t.viewInverseTransposeMatrix),n.cosAngle=D(n.normal,ya),n}function Ji(e,t,n,i,a,o,s,c,l){let u=Xi(t,n,i,a,o,c,l,oa);return E(na,t,n),de(ta,e,na,r(s)),ta[0]>u[0]&&ta[0]<u[2]&&ta[1]>u[1]&&ta[1]<u[3]}function Yi(e,t,n,i,a,o,s,c,l,u){let d=Xi(t,n,i,a,o,c,l,oa,u);if(E(sa,d[0],d[1]),E(ca,d[2],d[1]),E(la,d[2],d[3]),E(ua,d[0],d[3]),s!==0){let e=r(s);E(na,t,n),de(sa,sa,na,e),de(ca,ca,na,e),de(la,la,na,e),de(ua,ua,na,e),_e(d),ve(d,sa),ve(d,ca),ve(d,la),ve(d,ua)}return on(e,d)?ln(e,sa,ca,la)||ln(e,sa,la,ua):!1}function Xi(e,t,n,r,i,a,o,s,c=!1){let l=e-r-n[0]*o[0],u=l+n[0]+2*r,d=c?1-o[1]:o[1],f=t-r-n[1]*d,p=f+n[1]+2*r,m=a.distanceFieldBoundingBox;return a.textureIsSignedDistanceField&&m!=null&&(l+=n[0]*m[0],f+=n[1]*(c?1-m[3]:m[1]),u-=n[0]*(1-m[2]),p-=n[1]*(c?m[1]:1-m[3]),l-=i,u+=i,f-=i,p+=i),s[0]=l,s[1]=f,s[2]=u,s[3]=p,s}var Zi=new et,X=o(),Qi=o(),Z=t(),$i=be(),ea=o(),ta=x(),na=x(),ra=a(),Q=o(),ia=o(),aa=t(),oa=ge(),sa=x(),ca=x(),la=x(),ua=x(),da=x(),fa=class{constructor(){this.renderScreenPosition=o(),this.screenSize=x(),this.centerView=o(),this.pixelRatioTolerance=0,this.halfOutlineSize=0,this.rotationAngle=0,this.anchor=x()}},pa=class{constructor(){this.x=0,this.y=0,this.screenSize=x(),this.pixelRatioTolerance=0,this.halfOutlineSize=0,this.rotationAngle=0,this.anchor=x()}},ma=new fa,ha=new pa,ga={normal:o(),cosAngle:0},_a=1,va=2,$=T(0,0),ya=l(0,0,1),ba=class extends qt{constructor(){super(...arguments),this.renderOccluded=1,this.testsTransparentRenderOrder=0,this.isDecoration=!1,this.color=_,this.size=ce,this.polygonOffset=0,this.anchorPosition=T(.5,.5),this.screenOffset=[0,0],this.shaderPolygonOffset=1e-5,this.textureIsSignedDistanceField=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.outlineColor=_,this.outlineSize=0,this.distanceFieldBoundingBox=t(),this.rotation=0,this.hasRotation=!1,this.vvSizeEnabled=!1,this.vvSize=null,this.vvColor=null,this.vvOpacity=null,this.hasVertexColor=!1,this.hasVertexSize=!1,this.hasVertexRotation=!1,this.hasVertexUVi=!1,this.hasVertexCenterOffset=!1,this.hasSlicePlane=!1,this.pixelSnappingEnabled=!0,this.centerOffsetUnits=`world`,this.drawAsLabel=!1,this.depthEnabled=!0,this.focusAreaStyle=null,this.draped=!1,this.isLabel=!1}get hasVVSize(){return!!this.vvSize}get hasVVColor(){return!!this.vvColor}get hasVVOpacity(){return!!this.vvOpacity}},xa=class{constructor(e){this.baseInstanceLayout=zt,this.layout=Bt(e)}elementCount(e){return e.get(`position`).indices.length}elementCountBaseInstance(e){return e.get(`uv0`).indices.length}write(e,t,n,r){if(r==null)return;let{buffer:i,offset:a}=r,{position:o,normal:s,color:c,size:l,rotation:u,centerOffset:d,groundDistance:f,featureAttribute:p,uvi:m,olidColor:h}=i;Sn(n.get(`position`),e,o,a),mn(n.get(`normal`),t,s,a);let g=n.get(`position`).indices.length;if(m){let e=n.get(`uvi`)?.data;if(e&&e.length>=4){let[t,n,r,i]=e;for(let e=0;e<g;++e){let o=a+e;m.setValues(o,t,n,r,i)}}}if(c&&en(n.get(`color`),4,c,a),l&&tn(n.get(`size`),l,a),u&&Cn(n.get(`rotation`),u,a),d&&(n.get(`centerOffset`)?wn(n.get(`centerOffset`),d,a):dn(d,a,g)),n.get(`groundDistance`)?Cn(n.get(`groundDistance`),f,a):dn(f,a,g),p&&(n.get(`featureAttribute`)?nn(n.get(`featureAttribute`),p,a):dn(p,a,g)),h!=null){let e=n.get(`olidColor`);e==null?dn(h,a,g):en(e,4,h,a)}}writeBaseInstance(e,t){let{uv0:n}=t;tn(e.get(`uv0`),n,0)}rebaseBuffers(e,t){if(t==null)return;let{buffer:n,offset:r}=t;n.copyFrom(e.vertex,0,r)}};function Sa(e,t,n){return e==null||t.vvSize==null?{scaleX:n,scaleY:n}:(Ke(ia,t,e),{scaleX:ia[0]*n,scaleY:ia[1]*n})}function Ca(e,t){let n=t.computeRenderPixelSizeAtDistance(e)*Ht;return(t.aboveGround?1:-1)*n}function wa(e,t,n,r,i){if(!e.verticalOffset?.screenLength){let r=m(t);return i.update(n,r,e.screenSizePerspective,e.screenSizePerspectiveMinPixelReferenceSize,e.screenSizePerspectiveAlignment,null),0}let a=m(t),o=e.screenSizePerspectiveAlignment??e.screenSizePerspective,s=rt(r,a,e.verticalOffset,n,o,e.screenSizePerspectiveMinPixelReferenceSize);return i.update(n,a,e.screenSizePerspective,e.screenSizePerspectiveMinPixelReferenceSize,e.screenSizePerspectiveAlignment,null),s}export{ji as a,Hr as c,Mr as d,Mn as f,Di as i,Vr as l,Fi as n,Gr as o,Nn as p,Mi as r,V as s,Wi as t,Fr as u};