import{d as e,v as t}from"./mathUtils-BvQ7QMTV.js";import{n}from"./Error-DtOM2Jsf.js";import{_ as r}from"./promiseUtils-DlO_UEpg.js";import{R as i,n as a}from"./decorators-CwavPJ1l.js";import{t as o}from"./PooledArray-BW5Z1smG.js";import{i as s,r as c}from"./time-CzXTeFfd.js";import{r as l}from"./tslib.es6-B8mhy9sW.js";import{t as u}from"./loadArcade-jHyg2pXH.js";import{_ as d,i as f,w as p}from"./aaBoundingRect-syfE41k5.js";import{T as m,b as h,c as g}from"./vec2-CnYsMZNX.js";import{h as _,t as v}from"./mat3-BVavDrp1.js";import{t as y}from"./mat3f64-DO-xl9J8.js";import{p as b,u as x}from"./screenUtils-B2PsCo9z.js";import{r as S,s as C}from"./vec3f64-CPwFCDhV.js";import{A as w,C as T,D as E,F as D,N as O,_ as k,a as A,f as ee,h as te,i as ne,j as re,l as ie,o as ae,r as oe,v as j,w as se}from"./vec3-BT-JwC7A.js";import{P as ce,S as le}from"./aaBoundingBox-D-s60KMm.js";import{n as ue,r as de}from"./unitConversionUtils-CnjiryBW.js";import{n as M,o as fe,t as pe}from"./vec2f64-BcVcsG-0.js";import{l as me}from"./vec4-lwpirG2p.js";import{n as he,r as ge,t as _e}from"./vec4f64-x33Hnpm_.js";import{C as ve,S as ye,g as be,t as xe,y as N}from"./plane-D8a-XZTq.js";import{n as Se}from"./sphere-D9a526k6.js";import{i as Ce}from"./ray-B-n66h03.js";import{A as we,C as Te,R as Ee,j as De,m as Oe}from"./BufferView-DnBcOzg6.js";import{a as ke,f as Ae,o as je,r as Me,t as Ne,u as Pe}from"./lineSegment-D54Hm6Pd.js";import{$ as Fe,Ct as Ie,K as Le,L as Re,Ot as ze,Q as Be,R as Ve,S as He,X as Ue,Z as We,_t as Ge,bt as Ke,d as qe,dt as Je,et as Ye,ft as Xe,h as Ze,ht as Qe,lt as $e,mt as et,p as tt,s as nt,u as rt,wt as it,xt as at,y as ot,yt as st,z as ct}from"./VertexColor.glsl-DczVydmt.js";import{s as lt}from"./enums-CiGymfHQ.js";import{E as ut,S as dt,d as P,f as ft,g as pt,p as mt,v as ht,x as gt,y as _t}from"./getEmissions.glsl-CBPEnzSx.js";import{a as F,i as I,n as vt,r as yt,t as bt}from"./Texture2DPassUniform-9Wk2XGUX.js";import{a as xt,i as St,n as Ct,s as wt}from"./InterleavedLayout-CLkgr72d.js";import"./AlphaCutoff-CFxhOSD8.js";import"./Texture-CKKM4rFv.js";import{a as Tt,i as Et}from"./doublePrecisionUtils-BNRylcPr.js";import{i as Dt,o as Ot,r as kt}from"./RenderingContext-DMqqN4yH.js";import{b as At,c as jt,g as Mt,v as Nt,y as Pt}from"./frustumPlanes-Ch4Gvc_z.js";import{C as Ft,O as It,_ as Lt,g as Rt,v as zt,w as Bt,y as Vt}from"./GeometryUtil-DdU2FIG_.js";import{C as Ht,i as Ut,l as Wt,n as Gt,r as Kt,t as qt}from"./GLTextureMaterial-Bq5Myxny.js";import{n as Jt,t as Yt}from"./ShaderTechnique-CPE9rEOU.js";import{A as Xt,B as Zt,C as Qt,D as $t,E as en,F as tn,I as nn,M as rn,N as an,O as on,P as sn,R as cn,_ as ln,a as un,c as dn,f as fn,i as pn,k as mn,l as hn,o as gn,r as _n,s as vn,u as yn,v as bn,x as xn,y as Sn,z as Cn}from"./intersectWithPolygonOffset-CJMRXziJ.js";import{c as wn,l as Tn,s as En,t as Dn,u as On}from"./MarkerSizing.glsl-DgnVYZja.js";import{t as kn}from"./TextureBackedBufferLayout-Ds7qkWHX.js";var An=class extends ot{constructor(){super(...arguments),this.renderOccluded=1,this.testsTransparentRenderOrder=0,this.shadingEnabled=!1,this.isDecoration=!1,this.worldSized=!1}},jn=class extends nn{constructor(){super(...arguments),this.primitiveVertexCount=1}updateConfiguration(e){super.updateConfiguration(e),this._configuration.pbrMode=this.parameters.shadingEnabled?2:0,this._configuration.draped=e.slot===18,this._configuration.shadingEnabled=this.parameters.shadingEnabled,this._configuration.worldSized=this.parameters.worldSized,this._configuration.emissionSource=+!!this.emissions,this._configuration.hasVVSize=this.parameters.hasVVSize,this._configuration.hasVVColor=this.parameters.hasVVColor,this._configuration.hasVVOpacity=this.parameters.hasVVOpacity,this._configuration.hasOccludees=e.hasOccludees,this._configuration.occluder=this.parameters.renderOccluded===8,ut(e.output)&&this.parameters.shadingEnabled?(this._configuration.receiveShadows=e.shadowMap.enabled,this._configuration.hasShadowHighlights=Ht(this._configuration,e),this._configuration.receiveAmbientOcclusion=e.ssao!=null,this._configuration.receiveGlobalIllumination=e.globalIlluminationEnabled):this._configuration.receiveShadows=this._configuration.hasShadowHighlights=this._configuration.receiveAmbientOcclusion=this._configuration.receiveGlobalIllumination=!1}computeAttachmentOrigin(e,t,n){return cn(e,t,n,this._isClosed(n))}_isClosed(e){return(this.parameters.isClosed??!1)&&e>2}};function Mn(e,t,n,r,i,a){At(i,0,1/0,B);for(let r of[0,1,2])if(!Mt(r,Math.min(e[r],t[r])-n,Math.max(e[r],t[r])+n,B))return null;if(!xe(r.frustum[4],B)||!xe(r.frustum[5],B))return null;let o=In(e,t,r,L,R,a);if(o===0)return null;re(z,i.origin,e);let s=A(z,a),c=A(i.direction,a),l=Rn(i.direction,a);if(Math.abs(c)>l){let e=-s/c;return e<B.c0||e>B.c1?null:(j(z,z,i.direction,e),Bn(A(z,L),A(z,R),o,n*n)?e:null)}if(Math.abs(s)>Rn(z,a))return null;let u=A(z,L),d=A(z,R),f=A(i.direction,L),p=A(i.direction,R);return k(B.ray.origin,u,d,0),k(B.ray.direction,f,p,0),!Mt(0,-n,o+n,B)||!Mt(1,-n,n,B)?null:Nn(B,o,n)}function Nn(e,t,n){let r=Nt(e,z);if(Bn(r[0],r[1],t,n*n))return e.c0;k(Gn.center,r[0]<0?0:t,0,0),Gn.radius=n;let i=e.ray.direction;if(!Gn.intersectRay(Ce(r,i),Kn))return null;let a=Math.abs(i[0])>Math.abs(i[1])?0:1,o=e.c0+(Kn[a]-r[a])/i[a];return o<=e.c1?o:null}function Pn(e,t,n,r,i){let a=Ln(e,t,n,qn);if(!jt(i.broadPhaseFrustum,a,null)||In(e,t,r,L,R,Vn)===0)return!1;let[o,s,c,l]=Yn;return zn(o,e,L,R,-n,-n),zn(s,t,L,R,n,-n),zn(c,t,L,R,n,n),zn(l,e,L,R,-n,n),on(i,Yn,r,Zn)?(j(o,e,R,-n),j(s,t,R,-n),j(c,t,R,n),j(l,e,R,n),on(i,Yn,r,Zn)?!0:Fn(e,-n,L,R,r,i)||Fn(t,n,L,R,r,i)):!1}function Fn(e,t,n,r,i,a){let o=Math.abs(t);if(!jt(a.broadPhaseFrustum,Ln(e,e,o,qn),null))return!1;Xn.length=0,T(Xn.pushNew(),e),zn(Xn.pushNew(),e,n,r,0,o);for(let[i,a]of Jn)zn(Xn.pushNew(),e,n,r,i*t,a*o);return on(a,Xn,i,Zn)}function In(e,t,n,r,i,a){re(r,t,e);let o=w(r);if(o===0)return 0;O(r,r,1/o);let s=n.viewMatrix;ee(Hn,e,s),_(Un,s),ae(Wn,r,Un);let c=n.projectionMatrix,l=c[11]*Hn[2]+c[15],u=c[11]*Wn[2],d=c[0]*(Wn[0]*l-Hn[0]*u),f=c[5]*(Wn[1]*l-Hn[1]*u),p=n.fullViewport,m=f*p[3]/(c[0]*p[2]),h=-d*p[2]/(c[5]*p[3]),g=Math.hypot(m,h);if(g===0)return 0;let y=m/g,b=h/g;return k(i,y,b,0),v(Un,Un),ae(i,i,Un),ne(a,r,i),oe(a)===0?0:(te(a,a),ne(i,a,r),o)}function Ln(e,t,n,r){return ce(Math.min(e[0],t[0])-n,Math.min(e[1],t[1])-n,Math.min(e[2],t[2])-n,Math.max(e[0],t[0])+n,Math.max(e[1],t[1])+n,Math.max(e[2],t[2])+n,r)}function Rn(e,t){return 16*2**-52*(Math.abs(e[0]*t[0])+Math.abs(e[1]*t[1])+Math.abs(e[2]*t[2]))}function zn(e,t,n,r,i,a){j(e,t,n,i),j(e,e,r,a)}function Bn(e,t,n,r){let i=e<0?e:e>n?e-n:0;return i*i+t*t<=r}var L=S(),R=S(),Vn=S(),z=S(),Hn=S(),Un=y(),Wn=S(),B=Pt(),Gn=new Se,Kn=S(),qn=le(),Jn=Array.from({length:3},(e,t)=>{let n=(t+1)*Math.PI/3;return t===2?[0,-1]:[Math.sin(n),Math.cos(n)]}),Yn=[S(),S(),S(),S()],Xn=new o({allocator:e=>e??S()}),Zn=new o({allocator:e=>e??S()});function Qn(e){return e.pattern.map(t=>Math.round(t*e.pixelRatio))}function $n(e){if(e==null)return 1;let t=Qn(e);return Math.floor(t.reduce((e,t)=>e+t,0))}function er(e){return e==null?_e:e.length===4?e:me(tr,e[0],e[1],e[2],1)}var tr=he();function nr(e,t){if(!t.stippleEnabled){e.fragment.code.add(I`float getStippleAlpha(float lineWidth) { return 1.0; }
void discardByStippleAlpha(float stippleAlpha, float threshold) {}
vec4 blendStipple(vec4 color, float stippleAlpha) { return color; }`);return}let n=!(t.draped&&t.stipplePreferContinuous),{vertex:r,fragment:i}=e;t.draped||(Re(r,t),r.uniforms.add(new ze(`worldToScreenPerDistanceRatio`,({camera:e})=>1/e.screenPixelSizePerDistance)).code.add(I`float computeWorldToScreenRatio(vec3 segmentCenter) {
float segmentDistanceToCamera = length(segmentCenter - cameraPosition);
return worldToScreenPerDistanceRatio / segmentDistanceToCamera;
}`)),e.varyings.add(`vStippleDistance`,`float`),e.varyings.add(`vStippleLimitsAndCaps`,`vec4`),e.varyings.add(`vStipplePatternStretch`,`float`),r.code.add(I`
    float discretizeStippleDistanceToScreenRatio(float stippleDistanceToScreenRatio) {
      float step = ${I.float(ir)};

      float discreteStippleDistanceToScreenRatio = log(stippleDistanceToScreenRatio);
      discreteStippleDistanceToScreenRatio = ceil(discreteStippleDistanceToScreenRatio / step) * step;
      discreteStippleDistanceToScreenRatio = exp(discreteStippleDistanceToScreenRatio);
      return discreteStippleDistanceToScreenRatio;
    }
  `),ct(r),r.code.add(I`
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
  `),i.uniforms.add(new bt(`stipplePatternTexture`,e=>e.stippleTexture),new vt(`stipplePatternPixelSizeInv`,e=>1/rr(e))),t.stippleOffColorEnabled&&i.uniforms.add(new Qe(`stippleOffColor`,e=>er(e.stippleOffColor))),e.include(wn);let a=t.worldSized&&t.imagePattern,{usePerspectiveCorrectStipple:o}=t;o&&e.varyings.add(`vStipplePerspective`,`vec4`),a?(e.varyings.add(`vStippleV`,`float`),e.fragment.include(Ut),i.code.add(I`vec4 getStippleColor(out bool isClamped) {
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
}`)):i.code.add(I`
    float getStippleSDF(out bool isClamped) {
      ${F(t.worldSized,I`
          float unclampedStippleDistance = noPerspectiveRead(vStippleDistance);
          float stippleDistancePerPixel = length(vec2(dFdx(unclampedStippleDistance), dFdy(unclampedStippleDistance)));
        `,I`float stippleDistancePerPixel = 1.0;`)}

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

      ${F(o,I`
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
  `),i.code.add(I`
    float getStippleCapDistance() {
      return (getStippleSDF() * 2.0 - 1.0) * vStipplePatternStretch;
    }

    void discardByStippleAlpha(float stippleAlpha, float threshold) {
     ${F(!t.stippleOffColorEnabled,`if (stippleAlpha < threshold) { discard; }`)}
    }
  `)}function rr(e){let t=e.stipplePattern;return It(t)?t.length:t?$n(t)/t.pixelRatio:1}var ir=.4,ar=c(1),or=c(1);function sr(e,t){let{animation:n}=t,{varyings:r,vertex:i,fragment:a}=e;r.add(`vTimeStamp`,`float`),r.add(`vFirstTime`,`float`),r.add(`vLastTime`,`float`),r.add(`vTransitionType`,`float`),i.main.add(I`vTimeStamp = animatedAlphaTimeStamps.x;
vFirstTime = animatedAlphaTimeStamps.y;
vLastTime = animatedAlphaTimeStamps.z;
vTransitionType = animatedAlphaTimeStamps.w;`),n===3&&a.constants.add(`decayRate`,`float`,2.3),a.code.add(I`
    float getTrailOpacity(float x) {
      if (x < 0.0) {
        return 0.0;
      }

      ${cr(n)}
    }`),a.uniforms.add(new vt(`timeElapsed`,e=>e.timeElapsed),new vt(`trailLength`,e=>e.trailLength),new vt(`speed`,e=>e.animationSpeed),new Ge(`startEndTime`,e=>h(lr,e.startTime,e.endTime))),a.constants.add(`fadeInTime`,`float`,or),a.constants.add(`fadeOutTime`,`float`,ar),a.constants.add(`incomingTransition`,`int`,0),a.constants.add(`outgoingTransition`,`int`,2),a.code.add(I`float fadeIn(float x) {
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
}`)}function cr(e){switch(e){case 2:return`return x >= 0.0 && x <= 1.0 ? 1.0 : 0.0;`;case 3:return`float cutOff = exp(-decayRate);
        return (exp(-decayRate * x) - cutOff) / (1.0 - cutOff);`;default:return`return 1.0;`}}var lr=M();function ur(e){switch(e.elementType){case`float`:switch(e.elementCount){case 1:return I`float`;case 2:return I`vec2`;case 3:return I`vec3`;case 4:return I`vec4`;case 9:return I`mat3`;default:e.elementCount}break;case`int`:switch(e.elementCount){case 1:return I`int`;case 2:return I`ivec2`;case 3:return I`ivec3`;case 4:return I`ivec4`;case 9:throw Error(`Invalid element count 9 for type int`);default:e.elementCount}break;case`uint`:switch(e.elementCount){case 1:return I`uint`;case 2:return I`uvec2`;case 3:return I`uvec3`;case 4:return I`uvec4`;case 9:throw Error(`Invalid element count 9 for type uint`);default:e.elementCount}break;default:e.elementType}throw Error(`unsupported field`)}var dr=new ze(`constNaN`,()=>NaN,{supportsNaN:!0}),fr=class extends ft{constructor(e){super(),this.supportNaN=e}};l([P()],fr.prototype,`supportNaN`,void 0);function pr(e,t){let n=t?.supportNaN;n&&(e.uniforms.add(dr),e.code.add(I`bool bitsEncodeFloat16NaN(highp uint bits) {
const highp uint nanExponent = 0x00007c00u;
highp uint exponent = bits & nanExponent;
highp uint mantissa = bits & 0x000003ffu;
return exponent == nanExponent && mantissa != 0u;
}`)),e.code.add(I`
    mediump float unpackHalf1x16(highp uint bits) {
      ${F(n,I`
        if (bitsEncodeFloat16NaN(bits)) {
          return constNaN;
        }`)}
      return unpackHalf2x16(bits).x;
    }`),e.code.add(I`
    mediump vec2 unpackHalf2x16NaNSupport(highp uint bits) {
      vec2 result = unpackHalf2x16(bits);
      ${F(n,I`
        if (bitsEncodeFloat16NaN(bits)) {
          result.x = constNaN;
        }
        if (bitsEncodeFloat16NaN(bits >> ${I.uint(Tr[2])})) {
          result.y = constNaN;
        }
        `)}
      return result;
    }`)}function mr(e,t){let n=t?.supportNaN;n&&(e.uniforms.add(dr),e.code.add(I`bool bitsEncodeFloat32NaN(highp uint bits) {
const highp uint nanExponent = 0x7f800000u;
highp uint exponent = bits & nanExponent;
highp uint mantissa = bits & 0x007fffffu;
return exponent == nanExponent && mantissa != 0u;
}`)),e.code.add(I`
    highp float unpackFloat1x32(highp uint bits) {
      ${F(n,I`
        if (bitsEncodeFloat32NaN(bits)) {
          return constNaN;
        }`)}
      return uintBitsToFloat(bits);
    }`)}function hr(e){e.code.add(I`mediump int unpackInt1x16(highp uint bits) {
highp uint signExtendedBits = (bits & 0x8000u) != 0u ? (bits | 0xffff0000u) : bits;
return int(signExtendedBits);
}`)}function gr(e,t){let{fieldType:n}=e,r=Sr[n];return`${r(Cr(e,t))}`}function _r(e,t){let n=[];for(let t of e){let e=I`unpackFloat1x32(${t})`;n.push(e)}return n.join(t)}var vr=e=>I`${e[0]}`,yr=e=>I`uvec4(${e.join(`, `)})`,br=e=>I`${e[0]}`,xr=e=>{let t=e[0],n=I`uvec4(${I.uint(Tr[0])}, ${I.uint(Tr[1])}, ${I.uint(Tr[2])}, ${I.uint(Tr[3])})`,r=I`uvec4(${I.hexuint(Er[1])})`;return I`((uvec4(${t}) >> ${n}) & ${r})`},Sr={u8:br,u32:vr,vec4u32:yr,unorm8:e=>I`(float(${br(e)})/${I.float(255)})`,vec4unorm8:e=>I`(vec4(${xr(e)})/${I.float(255)})`,snorm16:e=>I`unpackSnorm2x16(${e[0]}).x`,vec2snorm16:e=>I`unpackSnorm2x16(${e[0]})`,f16:e=>I`unpackHalf1x16(${e[0]})`,vec4f16:e=>I`vec4(unpackHalf2x16NaNSupport(${e[0]}), unpackHalf2x16NaNSupport(${e[1]}))`,f32:e=>I`unpackFloat1x32(${e[0]})`,vec4u8:xr,vec2f32:e=>I`vec2(${_r(e,`, `)})`,vec3f32:e=>I`vec3(${_r(e,`, `)})`,vec4f32:e=>I`vec4(${_r(e,`, `)})`,mat3f32:e=>I`mat3(${_r(e,`,
`)})`};function Cr(e,t){let{byteOffset:n,byteSize:r}=e,i=t.channelByteStride,a=t.byteStride,o=Math.ceil(r/wr),s=Dr[t.channels],c=[];for(let e=0;e<o;++e){let t=e*wr,o=n+t,l=r-t,u=Math.min(l,wr),d=0,f=[];for(;d<u;){let e=o+d,t=Math.floor(e/a),n=e%a,r=Math.floor(n/i),c=n%i,l=i-c,p=u-d,m=Math.min(l,p),h=I`texel${I.int(t)}${s[r]}`,g=m===4?``:I` & ${I.hexuint(Er[m])}`,_=c===0?``:I` >> ${I.uint(Tr[c])}`,v=I`((${h}${_})${g})`,y=d===0?``:I` << ${I.uint(Tr[d])}`,b=I`(${v})${y}`;f.push(b),d+=m}c.push(I`(${f.join(` | `)})`)}return c}var wr=4,Tr=[0,8,16,24],Er=[0,255,65535,16777215,4294967295],Dr={1:[I``],2:[I`.x`,I`.y`],4:[I`.x`,I`.y`,I`.z`,I`.w`]},Or=new fr(!0),kr=new fr(!1),Ar=class{constructor(e,t){this._shader=e,this._namespace=t,this._used=new Map}getItemSuffix(e){return e===0?``:`${e<0?`Minus`:`Plus`}${Math.abs(e)}`}getItemDataName(e=0){return`${this._namespace}ItemData${this.getItemSuffix(e)}`}getStructName(e=0){return`${this._namespace}TextureBackedBufferItemData${this.getItemSuffix(e)}`}getFetchName(e=0){return`${this._namespace}fetchTextureBackedBufferItemData${this.getItemSuffix(e)}`}getStrideName(){return`${this._namespace}tbbStride`}getTextureAttribute(e,t=0){let n=this._used,r=this.getItemDataName(t),i=n.get(t);return i??(i=new Set,n.set(t,i)),i.add(e),I`${r}.${e}`}generateVertexCode(e){let{_shader:t,_used:n}=this,r=new Et(t.vertex);for(let t of n.keys())this._generateFetchFunction(t,r,e);return r.generateSource()}generateVertexMainCode(e){let{_shader:t,_used:n}=this,r=new Et(t.vertex);for(let t of n.keys())this._generateFetchFunctionCall(t,r,e);return r.generateSource()}_generateFetchFunctionCall(e,t,n){let{itemIndexExpression:r}=n,i=this._used.get(e);if(i==null||i.size===0)return;let a=this.getItemDataName(e),o=this.getFetchName(e);t.add(I`${a} = ${o}(${r});`)}_getIndexOffset(e=0){return e===0?I``:I`${e<0?`-`:`+`}${I.uint(Math.abs(e))}`}_generateFetchFunction(e,t,n){let{bufferUniform:r,layout:i}=n,{texelFormatInfo:a}=i,o=this._used.get(e);if(o==null||o.size===0)return;let s=this.getStrideName(),c=this.getStructName(e),l=this.getItemDataName(e),u=this.getFetchName(e),d=this._getIndexOffset(e),f=[];for(let e of i.fields.values())o.has(e.name)&&f.push(e);if(f.length===0)return;let p=[];for(let e=0;e<i.texelStride;++e)p.push(!1);for(let e of f)for(let t=0;t<e.numTexels;++t)p[e.startTexel+t]=!0;t.add(I`
  struct ${c} {`);for(let e of f)t.add(I`\t${ur(e)} ${e.name};`);t.add(I`};`),t.add(I`\n${c} ${u}( highp uint baseIndex ) {
    ${c} itemData;
    highp uint index = (baseIndex${d}) * ${s};
    highp uint rowWidth = uint(textureSize(${r.name}, 0).x);
    int coordX = int(index % rowWidth);
    int coordY = int(index / rowWidth);\n`);let m=Mr[a.channels],h=Nr[a.channels];for(let e=0;e<p.length;++e)p[e]!==!1&&t.add(I`highp ${m} texel${I.int(e)} = texelFetch(${r.name}, ivec2(coordX + ${I.int(e)}, coordY), 0)${h};`);for(let e of f)t.add(I`itemData.${e.name} = ${gr(e,a)};`);t.add(I`return itemData;\n}`),t.add(I`${c} ${l};`)}},jr=class{constructor(e){this._parameters=e,this.moduleId=i(),this.namespace=`_tbb_${this.moduleId}_`}createBuilder(e,t){let n=null,r=e=>{n=this._buildTextureBackedBufferShaderCode(e)};return t?e.include(r,t):e.include(r),St(n!=null,`Valid builder expected.`),n}_buildTextureBackedBufferShaderCode(e){let{namespace:t,_parameters:n}=this,{bufferUniform:r,layout:i}=n,a=n.enableNaNSupport?Or:kr,{vertex:o}=e,s=new Ar(e,t);o.include(mr,a),o.include(pr,a),o.include(hr);let c=s.getStrideName(),l=s.getStructName(),u=s.getFetchName(),d=s.getItemDataName();for(let e of[c,l,u,d])St(e.length<1024,`Identifiers do not have a valid length`);return o.constants.add(c,`uint`,i.texelStride),o.uniforms.add(r),o.code.add(()=>s.generateVertexCode(n)),o.main.add(()=>s.generateVertexMainCode(n)),s}},Mr={1:I`uint`,2:I`uvec2`,4:I`uvec4`},Nr={1:I`.x`,2:I`.xy`,4:``},Pr=class extends yt{constructor(e,t){super(e,`usampler2D`,2,(n,r,i)=>n.bindTexture(e,t(r,i)))}};function Fr(e){return Ct().u32(`textureElementIndex`,{integer:!0}).vec2f16(`lineParameters`)}var Ir=[{type:`vec3f32`,name:`position`},{type:`f32`,name:`u0`}];function Lr(e){let t=[...Ir];return e.hasVVColor?t.push({type:`f32`,name:`colorFeatureAttribute`}):t.push({type:`vec4unorm8`,name:`color`}),e.hasVVSize?t.push({type:`f32`,name:`sizeFeatureAttribute`}):t.push({type:`f32`,name:`size`}),e.hasVVOpacity&&t.push({type:`f32`,name:`opacityFeatureAttribute`}),Ye()&&t.push({type:`vec4unorm8`,name:`olidColor`}),e.hasAnimation&&t.push({type:`vec4f16`,name:`timeStamps`}),new kn(t)}var Rr=new Pr(`componentTextureBuffer`,e=>e.textureBuffer);function zr(e){return new jr({layout:Lr(e),itemIndexExpression:`textureElementIndex`,bufferUniform:Rr})}var Br=1;function Vr(e){let t=new Tt,{attributes:n,varyings:r,vertex:i,fragment:a}=t,{applyMarkerOffset:o,draped:s,shadingEnabled:c,output:l,capType:u,stippleEnabled:d,falloffEnabled:f,wireframe:p,innerColorEnabled:m,hasAnimation:h,hasScreenSizePerspective:g,worldSized:_,imagePattern:v,useFlatJoinVarying:y}=e,b=u===2,x=d&&b,S=f||x,C=d||b,w=_&&!s,T=e.usePerspectiveCorrectStipple,E=zr(e).createBuilder(t,e);i.inputs.add(`position`,()=>E.getTextureAttribute(`position`)),e.hasVVSize?i.inputs.add(`sizeFeatureAttribute`,()=>E.getTextureAttribute(`sizeFeatureAttribute`)):i.inputs.add(`size`,()=>E.getTextureAttribute(`size`)),e.hasVVOpacity&&i.inputs.add(`opacityFeatureAttribute`,()=>E.getTextureAttribute(`opacityFeatureAttribute`)),e.hasVVColor?i.inputs.add(`colorFeatureAttribute`,()=>E.getTextureAttribute(`colorFeatureAttribute`)):i.inputs.add(`color`,()=>E.getTextureAttribute(`color`)),a.include(Wt),t.include(On,e),t.include(nr,e),l===11?(t.varyings.add(`objectAndLayerIdColorVarying`,`vec4`),i.code.add(I`
      vec4 getOlidColor() {
        return ${E.getTextureAttribute(`olidColor`)};
      }

      void forwardObjectAndLayerIdColor() {
        objectAndLayerIdColorVarying = getOlidColor();
      }
    `),a.code.add(I`void outputObjectAndLayerIdColor() {
fragColor = objectAndLayerIdColorVarying;
}`)):(i.code.add(I`void forwardObjectAndLayerIdColor() {}`),a.code.add(I`void outputObjectAndLayerIdColor() {}`));let D=o&&!s;if(D&&t.include(Dn,e),Ve(i,e),s&&(_||d)){let e=_?`groundMetersToScreenRatio`:`planarDistanceToScreenRatio`;i.uniforms.add(new ze(e,e=>1/(e.screenToPlanarDistanceRatio*(_?e.planarDistanceToGroundRatio:1))))}return w&&i.uniforms.add(at,it),i.uniforms.add(Ie,st,Ke,new vt(`miterLimit`,e=>e.join===`miter`?e.miterLimit:0)),i.constants.add(`LARGE_HALF_FLOAT`,`float`,65500),i.constants.add(`EPS`,`float`,.001),i.constants.add(`NUM_JOIN_SUBDIVISIONS`,`float`,e.numJoinSubdivisions),n.add(`textureElementIndex`,`uint`),n.add(`lineParameters`,`vec2`),r.add(`vColor`,`vec4`),r.add(`vpos`,`vec3`,{invariant:!0}),r.add(`vLineDistance`,`float`),r.add(`vLineWidth`,`float`),y?r.add(`vIsInsideJoin`,`int`,{flat:!0}):r.add(`vIsInsideJoin`,`float`),r.add(`vStretchFactor`,`float`),r.add(`vJoinCenterLineSDFs`,`vec2`),w&&r.add(`vJoinLineWidths`,`vec2`),r.add(`vSubdivisionFactor`,`float`),d&&r.add(`vLineSizeInv`,`float`),S&&r.add(`vLineDistanceNorm`,`float`),b&&(r.add(`vSegmentSDF`,`float`),r.add(`vReverseSegmentSDF`,`float`)),i.code.add(I`vec3 perpendicular(vec3 v) {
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
}`),i.code.add(I`vec4 projectAndScale(vec4 pos) {
vec4 posNdc = proj * pos;
posNdc.xy *= viewport.zw / posNdc.w;
posNdc.z /= posNdc.w;
return posNdc;
}`),i.code.add(I`
    void clip(
      inout vec4 pos,
      inout vec4 prev,
      inout vec4 next,
      ${F(T,I`inout float u0, inout float prevU0, inout float nextU0,`)}
      bool isStartVertex
    ) {
      float adjustedNearPlaneDistance = nearFar[0] * 0.99;

      if (pos.z > -nearFar[0]) {
        // Current position behind near plane, so we need to clip
        if (!isStartVertex) {
          if (prev.z < -nearFar[0]) {
            // Previous position in front of near plane
            float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, prev, pos);
            ${F(T,I`u0 = mix(prevU0, u0, clipFactor); nextU0 = u0;`)}
            pos = mix(prev, pos, clipFactor);
            next = pos;
          } else {
            pos = vec4(0.0, 0.0, 0.0, 1.0);
          }
        } else {
          if (next.z < -nearFar[0]) {
            // Next position in front of near plane
            float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, pos, next);
            ${F(T,I`u0 = mix(u0, nextU0, clipFactor); prevU0 = u0;`)}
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
          ${F(T,I`prevU0 = mix(u0, prevU0, clipFactor);`)}
          prev = mix(pos, prev, clipFactor);
        }

        if (next.z > -nearFar[0]) {
          // Next position behind near plane
          float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, next, pos);
          ${F(T,I`nextU0 = mix(nextU0, u0, clipFactor);`)}
          next = mix(next, pos, clipFactor);
        }
      }
    }
  `),ct(i),i.constants.add(`aaWidth`,`float`,1),a.constants.add(`aaWidth`,`float`,1),i.main.add(I`
    vec3 position = ${E.getTextureAttribute(`position`)};
    float u0 = ${E.getTextureAttribute(`u0`)};
    ${F(_,I`
        float prevU0 = ${E.getTextureAttribute(`u0`,-1)};
        float nextU0 = ${E.getTextureAttribute(`u0`,1)};
        ${F(!s,I`
            u0 *= metersPerRenderUnit;
            prevU0 *= metersPerRenderUnit;
            nextU0 *= metersPerRenderUnit;
          `)}
      `)}

    // unpack values from vertex type
    float vertexType = abs(lineParameters.y);
    ${F(!y,I`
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
      gl_Position = ${Ft};
    }
    else {
      vec4 pos  = view * vec4(position, 1.0);
      vec4 prev = view * vec4(prevPosition, 1.0);
      vec4 next = view * vec4(nextPosition, 1.0);

      bool isJoin = vertexType < 3.0;
  `),D&&i.main.add(I`vec4 other = isStartVertex ? next : prev;
bool markersHidden = areWorldMarkersHidden(pos.xyz, other.xyz);
if (!isJoin && !markersHidden) {
pos.xyz += normalize(other.xyz - pos.xyz) * getWorldMarkerSize(pos.xyz) * 0.5;
}`),t.include(En),w&&i.code.add(I`vec2 computePerspectiveInnerJoin(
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
}`),w&&i.code.add(I`float perspectiveWidthAtOffset(vec2 offset, vec2 segment, float widthAtOrigin, float widthChange) {
float segmentFraction = dot(offset, segment) / max(dot(segment, segment), EPS * EPS);
return widthAtOrigin + segmentFraction * widthChange;
}`),i.code.add(I`
    vec2 computeJoinAndCapDisplacement(
      bool isJoin,
      bool isStartVertex,
      inout vec3 left,
      inout vec3 right,
      float lineSide,
      float lineWidth,
      ${F(w,`vec2 neighborWidths,`)}
      float subdivisionFactor,
      float perspectiveDivisor
    ) {
      float leftLen = length(${F(w,I`left.xy`,I`left`)});
      float rightLen = length(${F(w,I`right.xy`,I`right`)});
      left = leftLen > EPS ? left / leftLen : vec3(0.0);
      right = rightLen > EPS ? right / rightLen : vec3(0.0);

      vec3 capDisplacementDir = vec3(0.0);
      vec3 joinDisplacementDir = vec3(0.0);
      float displacementLen = lineWidth;
      float miterDisplacementLen = lineWidth;
      float innerDisplacementLen = lineWidth;
      bool isOutside = false;
      ${F(w,`vec2 innerDisplacement = vec2(0.0);`)}

      if (isJoin) {
        // Determine if the vertex is on the outside or inside of the join.
        isOutside = (left.x * right.y - left.y * right.x) * lineSide > 0.0;

        // Compute the miter join position first.
        ${F(w,I`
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
          `,I`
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
        ${F(y,I`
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
          ${F(e.roundJoins,I`
              vec3 startDir = perpendicular(leftLen < EPS ? right : left);
              vec3 endDir = perpendicular(rightLen < EPS ? left : right);
              float factor = ${d?I`min(1.0, subdivisionFactor * ((NUM_JOIN_SUBDIVISIONS + 1.0) / NUM_JOIN_SUBDIVISIONS))`:I`subdivisionFactor`};

              float rotationAngle = acos(clamp(dot(startDir.xy, endDir.xy), -1.0, 1.0));
              joinDisplacementDir = rotateZ(startDir, -lineSide * factor * rotationAngle);
            `,I`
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

              ${F(d,I`joinDisplacementDir = (isStartVertex || subdivisionFactor > 0.0) ? endDir : startDir;`,I`joinDisplacementDir = mix(startDir, endDir, subdivisionFactor);`)}
            `)}
          displacementLen = lineWidth;
        }
      } else {
        joinDisplacementDir = perpendicular(isStartVertex ? right : left);
        ${u===0?``:I`capDisplacementDir = vec3((isStartVertex ? -right : left).xy, 0.0);`}
      }

      ${F(w,I`
        if (isJoin && !isOutside) {
          return innerDisplacement;
        }
      `)}
      return (joinDisplacementDir.xy * lineSide + capDisplacementDir.xy) * displacementLen;
    }
  `),i.main.add(I`
      clip(pos, prev, next, ${F(T,I`u0, prevU0, nextU0,`)} isStartVertex);

      vec3 clippedPos = pos.xyz;
      vec3 clippedCenter = mix(pos.xyz, isStartVertex ? next.xyz : prev.xyz, 0.5);

      pos = projectAndScale(pos);
      next = projectAndScale(next);
      prev = projectAndScale(prev);

      vec3 left = (pos.xyz - prev.xyz);
      vec3 right = (next.xyz - pos.xyz);

      float lineSize = getSize(${F(g,`clippedPos`)});
      ${F(d&&g,`float patternLineSize = getSize(clippedCenter);`)}
      ${F(d&&!g,`float patternLineSize = lineSize;`)}

      ${F(_,I`
          ${F(s,I`float lineSizeScreen = lineSize * groundMetersToScreenRatio;`,I`
              float widthPerInverseDepth = lineSize / (metersPerRenderUnit * screenPixelSizePerDistance);
              float lineSizeScreen = widthPerInverseDepth / max(-clippedPos.z, nearFar[0]);
            `)}
          float lineWidth = lineSizeScreen * pixelRatio + aaWidth;
        `,I`
          float lineWidth = lineSize * pixelRatio + aaWidth;
        `)}

      vLineWidth = noPerspectiveWrite(lineWidth, pos.w);
      ${d?I`vLineSizeInv = noPerspectiveWrite(1.0 / ${_?`lineSize`:`max(lineSize, 1.0)`}, pos.w);`:``}
  `),C&&i.main.add(I`
      float isEndVertex = float(!isStartVertex);
      vec3 segmentOrigin = mix(pos.xyz, prev.xyz, isEndVertex);
      vec3 segment = mix(right, left, isEndVertex);
      ${b?I`vec3 segmentEnd = mix(next.xyz, pos.xyz, isEndVertex);`:``}
    `),i.main.add(I`
    vIsInsideJoin = ${y?I`0`:I`float(isInsideJoin)`};
    vStretchFactor = 1.0;
    vSubdivisionFactor = 0.0;
    vJoinCenterLineSDFs = vec2(LARGE_HALF_FLOAT);

    ${F(w,I`
        vec2 neighborWidths = widthPerInverseDepth / max(vec2(prev.w, next.w), vec2(nearFar[0])) * pixelRatio + aaWidth;
      `)}

    vec2 displacementXY = computeJoinAndCapDisplacement(
      isJoin,
      isStartVertex,
      left,
      right,
      lineSide,
      lineWidth,
      ${F(w,`neighborWidths,`)}
      lineParameters.x,
      pos.w
    );
    ${F(w,I`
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
    ${S?I`vLineDistanceNorm = lineDistNorm;`:``}

    pos.xyz += displacement;
  `),i.main.add(I`if (isJoin) {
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
}`),b&&i.main.add(I`vec2 segmentDir = normalize(segment.xy);
vSegmentSDF = noPerspectiveWrite((isJoin && isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentOrigin.xy, segmentDir)), pos.w);
vReverseSegmentSDF = noPerspectiveWrite((isJoin && !isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentEnd.xy, -segmentDir)), pos.w);`),d&&(s?i.main.add(I`float stippleDistanceToScreenRatio = ${_?`groundMetersToScreenRatio`:`planarDistanceToScreenRatio`};`):i.main.add(I`vec3 segmentCenter = mix((nextPosition + position) * 0.5, (position + prevPosition) * 0.5, isEndVertex);
float stippleDistanceToScreenRatio = computeWorldToScreenRatio(segmentCenter);`),i.main.add(I`
      float segmentLengthScreenDouble = length(segment.xy);
      float segmentLengthScreen = segmentLengthScreenDouble * 0.5;
      float discreteStippleDistanceToScreenRatio = discretizeStippleDistanceToScreenRatio(stippleDistanceToScreenRatio);
      float segmentLengthRender = ${F(_,I`abs(mix(nextU0 - u0, u0 - prevU0, isEndVertex))`,I`length(mix(nextPosition - position, position - prevPosition, isEndVertex))`)};

      ${F(!s||_,I`
          float segmentStartRender = ${F(_,I`mix(u0, prevU0, isEndVertex)`,I`mix(u0, u0 - segmentLengthRender, isEndVertex)`)};
        `)}

      vStipplePatternStretch = stippleDistanceToScreenRatio / discreteStippleDistanceToScreenRatio;
    `),s?i.main.add(I`float segmentLengthPseudoScreen = segmentLengthScreen / pixelRatio * discreteStippleDistanceToScreenRatio / stippleDistanceToScreenRatio;
float startPseudoScreen = u0 * discreteStippleDistanceToScreenRatio - mix(0.0, segmentLengthPseudoScreen, isEndVertex);`):i.main.add(I`float startPseudoScreen = segmentStartRender * discreteStippleDistanceToScreenRatio;
float segmentLengthPseudoScreen = segmentLengthRender * discreteStippleDistanceToScreenRatio;`),i.uniforms.add(new vt(`stipplePatternPixelSize`,e=>rr(e))),i.main.add(I`
      float patternLength = patternLineSize * stipplePatternPixelSize;
      vec2 stippleDistanceLimits;

      ${F(_,I`
          stippleDistanceLimits = vec2(segmentStartRender, segmentStartRender + segmentLengthRender);
          vStipplePatternStretch = 1.0;

          ${F(v,I`
              // The v-coordinate used in case of an image pattern.
              bool isLeft = lineSide < 0.0;
              vStippleV = isLeft ? 0.0 : 1.0;
            `)}
        `,I`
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

      ${F(T,I`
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
    `)),i.main.add(I`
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
    }`),t.include(rt,e),t.include(wn),a.include(tt),a.include(qe),a.include(Le,e),a.main.add(`discardBySlice(vpos);`),a.code.add(I`
    float lineFeatheringFactor(float lineWidth, float lineDistance) {
      /**
       * Determine whether we are inside the feathering region or not, under
       * consideration of triangle stretch and the distance to the centerline.
       */
      float stretchFactor = float(vIsInsideJoin) > 0.5 ? noPerspectiveRead(vStretchFactor) : 1.0;
      float featherWidth = 2.0;
      // Keep the filter in render-target pixels, including when its two sides overlap on a subpixel stroke.
      float featherStartDistance = lineWidth - featherWidth / stretchFactor;
      float straightLineWidth = ${w?I`noPerspectiveRead(vSubdivisionFactor > 0.5 ? vJoinLineWidths.x : vJoinLineWidths.y)`:`lineWidth`};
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
  `),a.main.add(I`
    float lineWidth = noPerspectiveRead(vLineWidth);
    float lineDistance = noPerspectiveRead(vLineDistance);
    ${F(S,I`float lineDistanceNorm = noPerspectiveRead(vLineDistanceNorm);`)}
  `),x&&a.main.add(I`float nominalLineWidth = lineWidth - aaWidth;`),p?a.main.add(I`vec4 albedo = vec4(1.0, 0.0, 1.0, 1.0);
vec4 finalColor = albedo;`):(b&&a.main.add(I`
        float sdf = noPerspectiveRead(min(vSegmentSDF, vReverseSegmentSDF));
        vec2 fragmentPosition = vec2(min(sdf, 0.0), lineDistance);

        float fragmentRadius = length(fragmentPosition);
        float fragmentCapSDF = (fragmentRadius - ${x?`nominalLineWidth`:`lineWidth`}) * 0.5; // Divide by 2 to transform from double pixel scale
        float capCoverage = clamp(0.5 - fragmentCapSDF, 0.0, 1.0);

        if (capCoverage < alphaCutoff) {
          discard;
        }
      `),x?a.main.add(I`vec2 stipplePosition = vec2(
min(getStippleCapDistance(), 0.0) * nominalLineWidth,
lineDistance
);
float stippleRadius = length(stipplePosition);
float stippleCapSDF = (stippleRadius - nominalLineWidth) * 0.5;
float stippleCoverage = clamp(0.5 - stippleCapSDF, 0.0, 1.0);
float lineCoverage = min(lineFeatheringFactor(lineWidth, lineDistance), capCoverage);
float stippleAlpha = lineCoverage > 0.0 ? min(stippleCoverage, lineCoverage) / lineCoverage : 0.0;`):a.main.add(I`float stippleAlpha = getStippleAlpha(lineWidth);`),l!==11&&a.main.add(I`discardByStippleAlpha(stippleAlpha, alphaCutoff);`),a.uniforms.add(new Qe(`intrinsicColor`,e=>e.color)).main.add(I`vec4 color = intrinsicColor * vColor;
color.a = noPerspectiveRead(color.a);`),m&&a.uniforms.add(new Qe(`innerColor`,e=>e.innerColor??e.color),new vt(`innerWidth`,(e,t)=>e.innerWidth*t.camera.pixelRatio)).main.add(I`float distToInner = abs(lineDistance) - innerWidth;
float innerAA = clamp(0.5 - distToInner, 0.0, 1.0);
float innerAlpha = innerColor.a + color.a * (1.0 - innerColor.a);
color = mix(color, vec4(innerColor.rgb, innerAlpha), innerAA);`),a.main.add(`vec4 albedo = blendStipple(color, stippleAlpha);`),f&&(a.uniforms.add(new vt(`falloff`,e=>e.falloff)),a.main.add(I`albedo.a *= pow(max(0.0, 1.0 - abs(lineDistanceNorm)), falloff);`)),a.main.add(I`albedo.a *= ${x?`lineCoverage`:`lineFeatheringFactor(lineWidth, lineDistance)`};`),h&&(i.main.add(`vec4 animatedAlphaTimeStamps = ${E.getTextureAttribute(`timeStamps`)};`),t.include(sr,e),a.main.add(`albedo.a *= animatedAlpha();`)),c?(r.add(`vnormal`,`vec3`),i.include(Kt,e),i.main.add(`vnormal = getLocalUp(vpos, localOrigin);`),t.include(Tn,e),a.main.add(`vec4 finalColor = evaluateSceneLightingFragment(vpos, vnormal, albedo);`)):a.main.add(`vec4 finalColor = albedo;`)),a.main.add(I`outputColorHighlightOLID(applySlice(finalColor, vpos), albedo.rgb);`),t}var Hr=Object.freeze(Object.defineProperty({__proto__:null,build:Vr,numRoundJoinSubdivisions:1},Symbol.toStringTag,{value:`Module`})),Ur=class extends Yt{constructor(e,t){super(e,t,wt(Fr())),this.shader=new Jt(Hr,()=>import(`./RibbonLine.glsl-Dv5ZyRWK.js`)),this.ignoreUnused=!0,this.primitiveType=t.wireframe?lt.LINES:lt.TRIANGLE_STRIP}_makePipelineState(e,t){let{output:n,hasOccludees:r}=e;return kt({blending:Be(n,!1,e.emissionDimmingPass),depthTest:We(n),depthWrite:Fe(e),colorWrite:Ot,stencilWrite:r?vn:null,stencilTest:r?t?_n:dn:null,polygonOffset:Ue(e)})}initializePipeline(e){if(e.occluder){let{hasOccludees:t}=e;this._occluderPipelineTransparent=kt({blending:Dt,polygonOffset:Ue(e),depthTest:gn,depthWrite:null,colorWrite:Ot,stencilWrite:null,stencilTest:t?yn:null}),this._occluderPipelineOpaque=kt({blending:Dt,polygonOffset:Ue(e),depthTest:t?gn:hn,depthWrite:null,colorWrite:Ot,stencilWrite:t?pn:null,stencilTest:t?un:null}),this._occluderPipelineMaskWrite=kt({blending:null,polygonOffset:Ue(e),depthTest:hn,depthWrite:null,colorWrite:null,stencilWrite:t?vn:null,stencilTest:t?_n:null})}return this._occludeePipeline=this._makePipelineState(e,!0),this._makePipelineState(e,!1)}getPipeline(e,t,n){if(n)return this._occludeePipeline;switch(e.occluder){case 11:return this._occluderPipelineTransparent??super.getPipeline(e,t,n);case 10:return this._occluderPipelineOpaque??super.getPipeline(e,t,n);default:e.occluder;case void 0:case null:return this._occluderPipelineMaskWrite??super.getPipeline(e,t,n)}}};Ur=l([a(`esri.views.3d.webgl-engine.shaders.RibbonLineTechnique`)],Ur);var V=class extends nt{constructor(e){super(),this.spherical=e,this.emissionSource=0,this.pbrMode=0,this.draped=!1,this.shadingEnabled=!1,this.worldSized=!1,this.hasScreenSizePerspective=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.hasVVOpacity=!1,this.hasOccludees=!1,this.occluder=!1,this.receiveShadows=!0,this.hasShadowHighlights=!1,this.receiveAmbientOcclusion=!0,this.receiveGlobalIllumination=!0,this.textureCoordinateType=0,this.hasVVInstancing=!1,this.hasSliceTranslatedView=!0,this.overlayEnabled=!1,this.snowCover=!1,this.renderOccluded=!1,this.useCustomDTRExponentForWater=!1,this.hasColorTexture=!1,this.useFillLights=!1}get lineWidthRequiresPosition(){return this.hasScreenSizePerspective||this.worldSized&&!this.draped}};l([P({count:8})],V.prototype,`emissionSource`,void 0),l([P({count:8})],V.prototype,`pbrMode`,void 0),l([P()],V.prototype,`draped`,void 0),l([P()],V.prototype,`shadingEnabled`,void 0),l([P()],V.prototype,`worldSized`,void 0),l([P()],V.prototype,`hasScreenSizePerspective`,void 0),l([P()],V.prototype,`hasVVSize`,void 0),l([P()],V.prototype,`hasVVColor`,void 0),l([P()],V.prototype,`hasVVOpacity`,void 0),l([P()],V.prototype,`hasOccludees`,void 0),l([P()],V.prototype,`occluder`,void 0),l([P()],V.prototype,`receiveShadows`,void 0),l([P()],V.prototype,`hasShadowHighlights`,void 0),l([P()],V.prototype,`receiveAmbientOcclusion`,void 0),l([P()],V.prototype,`receiveGlobalIllumination`,void 0);var H=class extends V{constructor(){super(...arguments),this.capType=0,this.animation=2,this.polygonOffsetIndex=0,this.numJoinSubdivisions=1,this.polygonOffset=0,this.writeDepth=!1,this.transparent=!1,this.enableOITOffset=!0,this.stippleEnabled=!1,this.stippleOffColorEnabled=!1,this.stipplePreferContinuous=!0,this.roundJoins=!1,this.applyMarkerOffset=!1,this.falloffEnabled=!1,this.innerColorEnabled=!1,this.wireframe=!1,this.imagePattern=!1,this.useFlatJoinVarying=!1}get hasAnimation(){return this.animation!==0}get usePerspectiveCorrectStipple(){return this.worldSized&&!this.draped}};l([P({count:3})],H.prototype,`capType`,void 0),l([P({count:4})],H.prototype,`animation`,void 0),l([P({count:16})],H.prototype,`polygonOffsetIndex`,void 0),l([P({count:8})],H.prototype,`numJoinSubdivisions`,void 0),l([P({count:5})],H.prototype,`polygonOffset`,void 0),l([P()],H.prototype,`writeDepth`,void 0),l([P()],H.prototype,`transparent`,void 0),l([P()],H.prototype,`enableOITOffset`,void 0),l([P()],H.prototype,`stippleEnabled`,void 0),l([P()],H.prototype,`stippleOffColorEnabled`,void 0),l([P()],H.prototype,`stipplePreferContinuous`,void 0),l([P()],H.prototype,`roundJoins`,void 0),l([P()],H.prototype,`applyMarkerOffset`,void 0),l([P()],H.prototype,`falloffEnabled`,void 0),l([P()],H.prototype,`innerColorEnabled`,void 0),l([P()],H.prototype,`wireframe`,void 0),l([P()],H.prototype,`imagePattern`,void 0),l([P()],H.prototype,`useFlatJoinVarying`,void 0);var Wr=class extends jn{constructor(e,t){super(e,Kr),this.produces=new Map([[2,e=>mt(e)||ut(e)&&this.parameters.renderOccluded===8],[3,e=>pt(e)],[10,e=>_t(e)&&this.parameters.renderOccluded===8],[11,e=>_t(e)&&this.parameters.renderOccluded===8],[4,e=>ut(e)&&this.parameters.writeDepth&&this.parameters.renderOccluded!==8],[8,e=>ut(e)&&!this.parameters.writeDepth&&this.parameters.renderOccluded!==8],[18,e=>gt(e)]]),this._configuration=new H(t.state.isGlobal),this._isAssumedMetalDriver=t.stage.renderer.renderContext.rctx.isAssumedMetalDriver}updateConfiguration(e){super.updateConfiguration(e),this._configuration.useFlatJoinVarying=!this._isAssumedMetalDriver;let t=this.parameters.stipplePattern!=null&&this.parameters.stippleTexture!=null&&e.output!==10,n=t&&this.parameters.isImagePattern()&&this._configuration.draped,r=this.parameters.usesWorldSizedWidth(n);this._configuration.polygonOffset=this.parameters.polygonOffset,this._configuration.stippleEnabled=t,this._configuration.stippleOffColorEnabled=t&&this.parameters.stippleOffColor!=null,this._configuration.stipplePreferContinuous=t&&this.parameters.stipplePreferContinuous,this._configuration.numJoinSubdivisions=$r(this.parameters.join,t),this._configuration.hasSlicePlane=this.parameters.hasSlicePlane,this._configuration.roundJoins=this.parameters.join===`round`,this._configuration.capType=this.parameters.cap,this._configuration.applyMarkerOffset=this.parameters.markerParameters!=null&&Qr(this.parameters.markerParameters),this._configuration.polygonOffsetIndex=this.parameters.polygonOffsetIndex,this._configuration.writeDepth=this.parameters.writeDepth,this._configuration.innerColorEnabled=this.parameters.innerWidth>0&&this.parameters.innerColor!=null,this._configuration.falloffEnabled=this.parameters.falloff>0,this._configuration.wireframe=this.parameters.wireframe,this._configuration.animation=this.parameters.animation,this._configuration.emissionSource=+!!this.emissions,this._configuration.hasScreenSizePerspective=!!this.parameters.screenSizePerspective&&!r,this._configuration.worldSized=r,this._configuration.imagePattern=n}get visible(){return this.parameters.color[3]>=.003913894324853229||this.parameters.stipplePattern!=null&&(this.parameters.stippleOffColor?.[3]??0)>.003913894324853229}get emissions(){return this.parameters.emissiveStrength>0?this.parameters.renderOccluded===8?1:2:0}setParameters(e,t){e.animation=this.parameters.animation,super.setParameters(e,t)}intersectRayDraped({attributes:e},n,r,i,a,o,s){if(!n.options.selectionMode)return;let c=this._getLineSize(e,!0),l=r[0],u=r[1],d=Xr(c,o,s,this.parameters.usesWorldSizedWidth()),f=Number.MAX_VALUE,p=0;for(let n of Zr(ti,ni,this.parameters,e)){let e=l-ti[0],r=u-ti[1],i=ni[0]-ti[0],a=ni[1]-ti[1],o=i*e+a*r,s=i*i+a*a,c=t(o/s,0,1),d=i*c-e,m=a*c-r,h=d*d+m*m;h<f&&(f=h,p=n)}f<d*d&&i(a.distance,a.renderDistance,a.normal,p)}intersectRay(e,t,r,i,a,o){let{options:s,camera:c}=r;if(!s.selectionMode||!e.visible||!c)return;if(!xt(t)){n.getLogger(`esri.views.3d.webgl-engine.materials.RibbonLineMaterial`).error(`intersection assumes a translation-only matrix`);return}let l=this._getLineSize(e.attributes);this.parameters.worldSized?this._intersectRayWithWorldSizedLine(e,t,r,l,o):this._intersectRayWithScreenSizedLine(e,t,r,l,o)}_intersectRayWithScreenSizedLine(e,t,n,r,i){let{camera:a}=n,o=e.attributes,s=o.get(`position`).data,c=ai;m(c,n.point);let l=r*a.pixelRatio,u=Si*a.pixelRatio,d=l/2+u;k(_i[0],c[0]-d,c[1]+d,0),k(_i[1],c[0]+d,c[1]+d,0),k(_i[2],c[0]+d,c[1]-d,0),k(_i[3],c[0]-d,c[1]-d,0);for(let e=0;e<4;e++)if(!a.unprojectFromRenderScreen(_i[e],J[e]))return;ve(a.eye,J[0],J[1],vi),ve(a.eye,J[1],J[2],yi),ve(a.eye,J[2],J[3],bi),ve(a.eye,J[3],J[0],xi);let f=Number.MAX_VALUE,p=0;for(let e of this._forEachTransformedLineSegment(U,W,s,t,Yr(this.parameters,o))){if(N(vi,U)<0&&N(vi,W)<0||N(yi,U)<0&&N(yi,W)<0||N(bi,U)<0&&N(bi,W)<0||N(xi,U)<0&&N(xi,W)<0)continue;let t=a.projectToRenderScreen(U,oi),n=a.projectToRenderScreen(W,si);if(t==null||n==null)continue;if(t[2]<0&&n[2]>0){re(K,U,W);let e=a.frustum,n=-N(e[4],U)/A(K,be(e[4]));if(O(K,K,n),E(U,U,K),!a.projectToRenderScreen(U,t))continue}else if(t[2]>0&&n[2]<0){re(K,W,U);let e=a.frustum,t=-N(e[4],W)/A(K,be(e[4]));if(O(K,K,t),E(W,W,K),!a.projectToRenderScreen(W,n))continue}else if(t[2]<0&&n[2]<0)continue;t[2]=0,n[2]=0;let i=je(t,n,pi),o=Me(i,c);if(!(o>=f)){if(this.parameters.screenSizePerspective){let e=this.computeScreenSizePerspectiveWidth(i,U,W,c,a,r,u);if(o>=e*e)continue}f=o,T(ui,U),T(di,W),p=e}}if(f<d*d){let{rayBegin:e,rayEnd:t}=n,r=Number.MAX_VALUE;if(Ne(je(ui,di,pi),je(e,t,mi),q)){re(q,q,e);let n=w(q);O(q,q,1/n),r=n/D(e,t)}i(r,r,q,p)}}_intersectRayWithWorldSizedLine(e,t,n,r,i){let{camera:a,ray:o,metersPerRenderUnit:s}=n,c=e.attributes,l=c.get(`position`).data,u=r/(2*s),d=1/0,f=0;for(let e of this._forEachTransformedLineSegment(U,W,l,t,Yr(this.parameters,c))){let t=Mn(U,W,u,a,o,fi);if(t!=null&&t<d&&(d=t,f=e,T(q,fi),t===0))break}d<1/0&&i(d,d,q,f)}intersectScreenPolygon(e,t,r,i){let{options:a}=r;if(!a.selectionMode||!e.visible)return null;if(!xt(t))return n.getLogger(`esri.views.3d.webgl-engine.materials.RibbonLineMaterial`).error(`intersection assumes a translation-only matrix`),null;let o=this._getLineSize(e.attributes);return this.parameters.worldSized?this._intersectWorldSizedPolygon(e,t,r,i,o):this._intersectScreenSizedPolygon(e,t,r,i,o)}_intersectScreenSizedPolygon(e,t,n,r,i){let{camera:a,screenPolygonPrimitiveProcessor:o}=n,s=e.attributes,c=s.get(`position`).data,l=Si,u=l*a.pixelRatio,d=new mn(4);for(let e of this._forEachTransformedLineSegment(U,W,c,t,Yr(this.parameters,s)))for(let[t,n]of o.processLineSegment(Ci,U,W)){if(!an(a,t,n,oi,si))continue;let o=je(oi,si,pi),s=i/2+l;this.parameters.screenSizePerspective&&(se(ai,oi,si,.5),s=Math.max(s,this.computeScreenSizePerspectiveWidth(o,t,n,ai,a,i,u)/a.pixelRatio)),a.renderToScreen(oi,ci),a.renderToScreen(si,li),tn(r,ci,li,s)&&(Pe(je(t,n,mi),a.eye,G),d.updateIfCloserFromValues(D(a.eye,G),e,G,null))}return d}_intersectWorldSizedPolygon(e,t,n,r,i){let{camera:a,screenPolygonPrimitiveProcessor:o,metersPerRenderUnit:s}=n,{attributes:c}=e,l=c.get(`position`).data,u=i/(2*s),d=new mn(4);for(let e of this._forEachTransformedLineSegment(U,W,l,t,Yr(this.parameters,c)))for(let[t,n]of o.processLineSegment(Ci,U,W)){Pe(je(t,n,mi),a.eye,G);let i=D(a.eye,G);d.valid&&i>=d.distance||Pn(t,n,u,a,r)&&d.updateIfCloserFromValues(i,e,G,null)}return d}intersectScreenPolygonDraped({attributes:e},t,n,r,i,a){if(!n.options.selectionMode)return null;let o=Xr(this._getLineSize(e,!0),i,a,this.parameters.usesWorldSizedWidth());for(let n of Zr(ti,ni,this.parameters,e,t))if(tn(r,ti,ni,o))return new Xt(n);return null}createBufferWriter(){return new qr(Fr(this.parameters),Lr(this.parameters),this.parameters,this._isAssumedMetalDriver)}createGLMaterial(e){return new Gr(e)}validateParameters(e){e.join!==`miter`&&(e.miterLimit=0),e.markerParameters!=null&&(e.markerScale=e.markerParameters.width/e.width)}update(e){return this.parameters.hasAnimation?(this.setParameters({timeElapsed:s(e.time)},!1),e.dt!==0):!1}computeScreenSizePerspectiveWidth(e,t,n,r,i,a,o){let s=Ae(e,r);se(G,t,n,s),ee(ri,G,i.viewMatrix);let c=w(ri),l=this.computeCameraAbsCosAngle(G,i,this._configuration.spherical);return ei.update(l,c,this.parameters.screenSizePerspective,this.parameters.screenSizePerspectiveMinPixelReferenceSize),ei.apply(a)*i.pixelRatio/2+o}computeCameraAbsCosAngle(e,t,n){return n?te(q,e):k(q,0,0,1),re(ii,e,t.eye),te(ii,ii),Math.abs(A(q,ii))}_getLineSize(e,n=!1){let r=this.parameters.width;if(this.parameters.vvSize){let i=e.get(`sizeFeatureAttribute`).data[0];Number.isNaN(i)?n&&(r*=this.parameters.vvSize.fallback[0]):r*=t(this.parameters.vvSize.offset[0]+i*this.parameters.vvSize.factor[0],this.parameters.vvSize.minSize[0],this.parameters.vvSize.maxSize[0])}else e.has(`size`)&&(r*=e.get(`size`).data[0]);return r}*_forEachTransformedLineSegment(e,t,n,r,i){let a=i?n.length-2:n.length-5;for(let i=0;i<a;i+=3){e[0]=n[i]+r[12],e[1]=n[i+1]+r[13],e[2]=n[i+2]+r[14];let a=(i+3)%n.length;t[0]=n[a]+r[12],t[1]=n[a+1]+r[13],t[2]=n[a+2]+r[14],yield i/3}}},Gr=class extends Zt{constructor(){super(...arguments),this._stipplePattern=null}dispose(){super.dispose(),this._stippleTextures?.release(this._stipplePattern),this._stipplePattern=null}beginSlot(e){let{stipplePattern:t}=this._material.parameters;return this._stipplePattern!==t&&(this._material.setParameters({stippleTexture:this._stippleTextures.swap(t,this._stipplePattern)}),this._stipplePattern=t),this.getTechnique(Ur,e)}},Kr=class extends Ze{constructor(){super(...arguments),this._width=0,this.color=ge,this.join=`miter`,this.cap=0,this.miterLimit=5,this.shadingEnabled=!1,this.writeDepth=!0,this.polygonOffset=0,this.polygonOffsetIndex=0,this.stippleTexture=null,this.stipplePreferContinuous=!0,this.markerParameters=null,this.markerScale=1,this.hasSlicePlane=!1,this.vvFastUpdate=!1,this.isClosed=!1,this.falloff=0,this.innerWidth=0,this.wireframe=!1,this.timeElapsed=c(0),this.animation=0,this.animationSpeed=1,this.trailLength=1,this.startTime=c(0),this.endTime=c(1/0),this.worldSized=!1}get width(){return this.isImagePattern()?this.stipplePattern.width:this._width}set width(e){this._width=e}get transparent(){return this.color[3]<1||this.hasAnimation||this.stipplePattern!=null&&(this.stippleOffColor?.[3]??0)<1}get hasAnimation(){return this.animation!==0}usesWorldSizedWidth(e=this.isImagePattern()){return this.worldSized||e}isImagePattern(){return It(this.stipplePattern)&&this.stippleTexture!=null}},qr=class{constructor(e,t,n,r){this.layout=e,this.textureBufferLayout=t,this._parameters=n,this._isAssumedMetalDriver=r,this.numJoinSubdivisions=$r(this._parameters.join,this._parameters.stipplePattern!=null)}_isClosed(e){return Yr(this._parameters,e)}allocate(e){return this.layout.createBuffer(e)}elementCountTextureBuffer(e){return e.get(`position`).data.length/3+(this._isClosed(e)?3:2)}elementCount(e){let t=e.get(`position`).indices.length/2+1,n=this._isClosed(e),r=n?2:4,i=+!n,a=n?t:t-1,o=this.numJoinSubdivisions*2+(this._isAssumedMetalDriver?8:4);return r+=(a-i)*o,r+=2,this._parameters.wireframe&&(r=2+(r-2)*4),r}write(e,t,n,r,i,a){a!=null&&this._writeTextureBuffer(e,n,a),r!=null&&this._writeVertexBuffer(e,n,r,i)}_writeTextureBuffer(e,t,n){let r=t.get(`position`),i=r.data.length/3,a=this._isClosed(t),{buffer:o,offset:s}=n,c=o.getField(`position`,De),l=o.getField(`u0`,Ee),u=o.getField(`sizeFeatureAttribute`,Ee),d=o.getField(`size`,Ee),f=o.getField(`colorFeatureAttribute`,Ee),p=o.getField(`color`,Te),m=o.getField(`olidColor`,Te),h=o.getField(`timeStamps`,we),g=o.getField(`opacityFeatureAttribute`,Ee),_=t.get(`sizeFeatureAttribute`)?.data,v=t.get(`size`)?.data,y=t.get(`colorFeatureAttribute`)?.data,b=t.get(`color`)?.data,x=t.get(`opacityFeatureAttribute`)?.data,S=t.get(`distanceToStart`)?.data,C=t.get(`timeStamps`);St(c!==null,`Expected valid position field in texture buffer`),St(l!==null,`Expected valid u0 field in texture buffer`);let w=0;for(let t=0;t<i;++t){this._getTransformedPosition(gi,r.data,t,e),t>0&&(S==null?w+=D(hi,gi):w=S[t]??w);let n=s+t+1;if(c.setVec(n,gi),l.set(n,w),T(hi,gi),u&&u.set(n,_?.length===1?_[0]:_?.[t]??0),d&&d.set(n,v?.length===1?v[0]:v?.[t]??1),f&&f.set(n,y?.length===1?y[0]:y?.[t]??0),p){if(b!=null){let e=Math.min(t*4,b.length-4);p.setValues(n,b[e],b[e+1],b[e+2],b[e+3])}else p.setValues(n,1,1,1,1)}g&&g.set(n,x?.length===1?x[0]:x?.[t]??0)}if(h!=null&&C!=null){St(C.size===4);let e=C.data;for(let t=0;t<i;++t){let n=t*4,r=s+t+1;h.set(r,0,e[n]),h.set(r,1,e[n+1]),h.set(r,2,e[n+2]),h.set(r,3,e[n+3])}}if(a){let e=s,t=s+1,n=s+2,r=s+i,a=r+1,u=r+2;o.copyItem(r,e),o.copyItem(t,a),o.copyItem(n,u),c.getVec(r,hi),c.getVec(t,gi);let d=S?.[i]??w+D(hi,gi);l.set(a,d)}else{let e=s,t=s+1,n=s+i,r=n+1;o.copyItem(t,e),o.copyItem(n,r)}let E=t.get(`olidColor`);Ye()&&E!=null&&m!=null&&Qt(E,4,m,s)}_writeVertexBuffer(e,t,n,r){let{buffer:i,offset:a}=n,{layout:o}=this,s=t.get(`position`),c=s.indices,l=s.data.length/3,u=this._isClosed(t),d=l+(u?3:2);c&&c.length!==2*(l-1)&&console.warn(`RibbonLineMaterial does not support indices`);let f=i.getField(`textureElementIndex`,Oe);St(f!=null,`Missing texture buffer index field`),St(r!=null,`Using a texture layout, but the texture range for this instance was not provided`);let p=r.from;St(r.numElements===d,`Expected number of elements in TextureBuffer to equal number of points`);let m=new Float32Array(i.buffer),h=new Float16Array(i.buffer),g=new Uint32Array(i.buffer),_=o.stride/4,v=a*_,y=v,b=m.BYTES_PER_ELEMENT/h.BYTES_PER_ELEMENT,x=(e,t,n,r=!1)=>{let i=n+1;g[v]=p+i,v++;let a=v*b;h[a++]=e,h[a++]=t+(r?Math.sign(t)*8:0),v=Math.ceil(a/b)};v+=_;let S=0,C=0;u?(S=0,C=l):(x(1,-4,0),x(1,4,0),S=1,C=l-1);let w=this._isAssumedMetalDriver;for(let e=S;e<C;e++){x(0,-1,e),x(0,1,e),w&&(x(0,-1,e,!0),x(0,1,e,!0));let t=this.numJoinSubdivisions;for(let n=0;n<t;++n){let r=(n+1)/(t+1);x(r,-1,e,w),x(r,1,e,w)}x(1,-2,e,w),x(1,2,e,w),w&&(x(1,-2,e),x(1,2,e))}u?(x(0,-1,C),x(0,1,C)):(x(0,-5,C),x(0,5,C)),Jr(m,y+_,m,y,_),v=Jr(m,v-_,m,v,_),this._parameters.wireframe&&this._addWireframeVertices(i,y,v,_)}_getTransformedPosition(e,t,n,r){let i=n*3;k(e,t[i+0],t[i+1],t[i+2]),r&&ee(e,e,r)}_addWireframeVertices(e,t,n,r){let i=new Uint8Array(e.buffer,n*Float32Array.BYTES_PER_ELEMENT),a=new Uint8Array(e.buffer,t*Float32Array.BYTES_PER_ELEMENT,(n-t)*Float32Array.BYTES_PER_ELEMENT),o=r*Float32Array.BYTES_PER_ELEMENT,s=0,c=e=>s=Jr(a,e,i,s,o);for(let e=0;e<=a.length-4*o;e+=o*2)c(e),c(e+2*o),c(e+1*o),c(e+2*o),c(e+1*o),c(e+3*o)}};function Jr(e,t,n,r,i){for(let a=0;a<i;a++)n[r++]=e[t++];return r}function Yr(e,t){return e.isClosed?t.get(`position`).indices.length>2:!1}function Xr(e,t,n,r){return r?e/(2*n)+Si*t:(e/2+Si)*t}function*Zr(e,t,n,r,i){let a=r.get(`position`).data,o=Yr(n,r)?a.length-2:a.length-5,s=i?.[0]??0,c=i?.[1]??0;h(e,a[0]+s,a[1]+c);for(let n=3;n<o+3;n+=3){let r=n%a.length;h(t,a[r]+s,a[r+1]+c),yield n/3,m(e,t)}}function Qr(e){return e.anchor===1&&e.hideOnShortSegments&&e.placement===`begin-end`&&e.worldSpace}function $r(e,t){let n=+!!t;switch(e){case`miter`:case`bevel`:return n;case`round`:return 1+n}}var ei=new Je,U=S(),W=S(),ti=M(),ni=M(),G=S(),ri=S(),ii=S(),K=S(),q=S(),ai=S(),oi=x(),si=x(),ci=b(),li=b(),ui=S(),di=S(),fi=S(),pi=ke(),mi=ke(),hi=S(),gi=S(),_i=[x(),x(),x(),x()],J=[S(),S(),S(),S()],vi=ye(),yi=ye(),bi=ye(),xi=ye(),Si=4,Ci=[S(),S()],wi=()=>n.getLogger(`esri.views.3d.layers.graphics.featureExpressionInfoUtils`);function Ti(e){return{cachedResult:e.cachedResult,arcade:e.arcade?{func:e.arcade.func,context:e.arcade.modules.arcadeUtils.createExecContext(null,{sr:e.arcade.context.spatialReference}),modules:e.arcade.modules}:null}}async function Ei(e,t,n,i){let a=e?.expression;if(typeof a!=`string`)return null;let o=Ni(a);if(o!=null)return{cachedResult:o};let s=await u();r(n);let c=s.arcadeUtils,l=c.createSyntaxTree(a);if(!l)return null;if(c.dependsOnView(l))return i?.error(`Expressions containing '$view' are not supported on ElevationInfo`),{cachedResult:0};let d=c.createFunction(l);return d?{arcade:{modules:s,func:d,context:c.createExecContext(null,{sr:t})}}:null}function Di(e,t,n){return e.arcadeUtils.arcadeFeature.createFromGraphicLikeObject(e.arcadeUtils.createArcadeGeometryFromDehydratedGeometry(t.geometry),t.attributes,n,null)}function Oi(e,t){if(e!=null&&!Mi(e)){if(!t||!e.arcade){wi().errorOncePerTick(`Arcade support required but not provided`);return}e.arcade.modules.arcadeUtils.updateExecContext(e.arcade.context,t)}}function ki(e){if(e!=null){if(Mi(e))return e.cachedResult;let t=e.arcade,n=t?.modules.arcadeUtils.executeFunction(t.func,t.context);return typeof n!=`number`&&(e.cachedResult=0,n=0),n}return 0}function Ai(e,t=!1){let n=e?.featureExpressionInfo,r=n?.expression;return!t&&r!==`0`&&(n=null),n??null}var ji={cachedResult:0};function Mi(e){return e.cachedResult!=null}function Ni(e){return e===`0`?0:null}var Pi=class e{constructor(){this._meterUnitOffset=0,this._renderUnitOffset=0,this._unit=`meters`,this._metersPerElevationInfoUnit=1,this._featureExpressionInfoContext=null,this.mode=null,this.centerInElevationSR=null}get featureExpressionInfoContext(){return this._featureExpressionInfoContext}get meterUnitOffset(){return this._meterUnitOffset}get unit(){return this._unit}set unit(e){this._unit=e,this._metersPerElevationInfoUnit=de(e)}get requiresSampledElevationInfo(){return this.mode!==`absolute-height`}reset(){this.mode=null,this._meterUnitOffset=0,this._renderUnitOffset=0,this._featureExpressionInfoContext=null,this.unit=`meters`}set offsetMeters(e){this._meterUnitOffset=e,this._renderUnitOffset=0}set offsetElevationInfoUnits(e){this._meterUnitOffset=e*this._metersPerElevationInfoUnit,this._renderUnitOffset=0}addOffsetRenderUnits(e){this._renderUnitOffset+=e}geometryZWithOffset(e,t){let n=this.calculateOffsetRenderUnits(t);return this.featureExpressionInfoContext==null?e+n:n}calculateOffsetRenderUnits(e){let t=this._meterUnitOffset,n=this.featureExpressionInfoContext;return n!=null&&(t+=ki(n)*this._metersPerElevationInfoUnit),t/e.unitInMeters+this._renderUnitOffset}setFromElevationInfo(e){this.mode=e.mode,this.unit=ue(e.unit)?e.unit:`meters`,this.offsetElevationInfoUnits=e.offset??0}setFeatureExpressionInfoContext(e){this._featureExpressionInfoContext=e}updateFeatureExpressionInfoContextForGraphic(e,t,n){e.arcade?(this._featureExpressionInfoContext=Ti(e),this.updateFeatureExpressionFeature(t,n)):this._featureExpressionInfoContext=e}updateFeatureExpressionFeature(e,t){let n=this.featureExpressionInfoContext;n?.arcade&&(n.cachedResult=void 0,Oi(this._featureExpressionInfoContext,e.geometry?Di(n.arcade.modules,e,t):null))}static fromElevationInfo(t){let n=new e;return t!=null&&n.setFromElevationInfo(t),n}};function Fi(e,t){return e.size===t?new Ii(e):null}var Ii=class{constructor(e){this._attribute=e}get count(){return this._attribute.indices.length}get(e,t=0){let{data:n,indices:r,stride:i}=this._attribute;return n[r[e]*i+t]}getVec(e,t){let{data:n,indices:r,size:i,stride:a}=this._attribute,o=r[e]*a;for(let e=0;e<i;e++)t[e]=n[o+e];return t}};function Li(e,t){return Vi(e,t,1,Fi)}function Ri(e,t){return Vi(e,t,2,Fi)}function zi(e,t){return Vi(e,t,3,Fi)}function Bi(e,t){return Vi(e,t,4,Fi)}function Vi(e,t,n,r){if(e.type===1){let{vertex:r}=e.buffers,i=r.layout.fields.get(t);return i==null||i.constructor.ElementCount!==n?null:r.getField(t,i.constructor)}let i=e.attributes.get(t);return i==null?null:r(i,n)}var Hi=class extends nn{constructor(){super(...arguments),this.primitiveVertexCount=1}computeAttachmentOrigin(e,t,n){return Cn(e,t,n)}},Y=class extends nt{constructor(e,t){super(),this.spherical=e,this.polygonOffset=0,this.enableOITOffset=!1,this.screenCenterOffsetUnitsEnabled=!1,this.signedDistanceFieldEnabled=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.hasVerticalOffset=!1,this.hasScreenSizePerspective=!1,this.hasRotation=!1,this.debugDrawLabelBorder=!1,this.depthTestEnabled=!0,this.pixelSnappingEnabled=!0,this.draped=!1,this.occludedFragmentFade=!1,this.hasOcclusionTexture=!1,this.hasFocusAreaStyle=!1,this.hasVertexColor=!0,this.hasVertexSize=!0,this.hasVertexRotation=!0,this.hasVertexUVi=!0,this.hasVertexCenterOffset=!0,this.olidColorInstanced=!1,this.textureCoordinateType=0,this.emissionSource=0,this.hasVVInstancing=!1,this.snowCover=!1,this.renderOccluded=!1,this.transparentOccluded=t}};l([P()],Y.prototype,`transparentOccluded`,void 0),l([P({count:5})],Y.prototype,`polygonOffset`,void 0),l([P()],Y.prototype,`enableOITOffset`,void 0),l([P()],Y.prototype,`screenCenterOffsetUnitsEnabled`,void 0),l([P()],Y.prototype,`signedDistanceFieldEnabled`,void 0),l([P()],Y.prototype,`sampleSignedDistanceFieldTexelCenter`,void 0),l([P()],Y.prototype,`hasVVSize`,void 0),l([P()],Y.prototype,`hasVVColor`,void 0),l([P()],Y.prototype,`hasVerticalOffset`,void 0),l([P()],Y.prototype,`hasScreenSizePerspective`,void 0),l([P()],Y.prototype,`hasRotation`,void 0),l([P()],Y.prototype,`debugDrawLabelBorder`,void 0),l([P()],Y.prototype,`depthTestEnabled`,void 0),l([P()],Y.prototype,`pixelSnappingEnabled`,void 0),l([P()],Y.prototype,`draped`,void 0),l([P()],Y.prototype,`occludedFragmentFade`,void 0),l([P()],Y.prototype,`hasOcclusionTexture`,void 0),l([P()],Y.prototype,`hasFocusAreaStyle`,void 0),l([P()],Y.prototype,`hasVertexColor`,void 0),l([P()],Y.prototype,`hasVertexSize`,void 0),l([P()],Y.prototype,`hasVertexRotation`,void 0),l([P()],Y.prototype,`hasVertexUVi`,void 0),l([P()],Y.prototype,`hasVertexCenterOffset`,void 0);var Ui=class extends Hi{constructor(e,t,n=!1){super(e,ya),this.produces=new Map([[12,e=>dt(e)&&!this.parameters.drawAsLabel&&!this._configuration.transparentOccluded],[13,e=>dt(e)&&!this.parameters.drawAsLabel&&this._configuration.transparentOccluded],[14,e=>dt(e)&&this.parameters.drawAsLabel],[18,e=>this.parameters.draped&&dt(e)]]),this._visible=!0,this._configuration=new Y(t,n)}updateConfiguration(e){super.updateConfiguration(e);let{parameters:t,_configuration:n}=this,r=t.draped;n.enableOITOffset=e.enableOITOffset,n.hasSlicePlane=this.parameters.hasSlicePlane,n.hasVerticalOffset=!!this.parameters.verticalOffset,n.hasScreenSizePerspective=!!this.parameters.screenSizePerspective,n.screenCenterOffsetUnitsEnabled=this.parameters.centerOffsetUnits===`screen`,n.polygonOffset=this.parameters.polygonOffset,n.draped=r,n.pixelSnappingEnabled=this.parameters.pixelSnappingEnabled,n.signedDistanceFieldEnabled=this.parameters.textureIsSignedDistanceField,n.sampleSignedDistanceFieldTexelCenter=this.parameters.sampleSignedDistanceFieldTexelCenter,n.hasRotation=this.parameters.hasRotation,n.hasVVSize=!!this.parameters.vvSize,n.hasVVColor=!!this.parameters.vvColor,n.occludedFragmentFade=!r&&!!this.parameters.occludedFragmentOpacity,n.hasFocusAreaStyle=this.parameters.focusAreaStyle!=null,n.depthTestEnabled=this.parameters.depthEnabled,n.hasVertexColor=this.parameters.hasVertexColor,n.hasVertexSize=this.parameters.hasVertexSize,n.hasVertexRotation=this.parameters.hasVertexRotation,n.hasVertexUVi=this.parameters.hasVertexUVi,n.hasVertexCenterOffset=this.parameters.hasVertexCenterOffset,ut(e.output)&&(n.debugDrawLabelBorder=!!et.LABELS_SHOW_BORDER),n.hasOcclusionTexture=!t.drawAsLabel&&n.transparentOccluded&&ht(e.output)}intersectRay(e,t,n,r,i,a){let{options:{selectionMode:o,hud:s,excludeLabels:c},point:l,camera:u}=n,{parameters:d}=this;if(o&&s&&(!c||!d.isLabel)&&e.visible&&l&&u){for(let{renderScreenPosition:r,screenSize:i,pixelRatioTolerance:o,halfOutlineSize:s,rotationAngle:c,anchor:f,centerView:p}of this._forEachScreenSpaceHUDInstance(pa,e,t,u))if(qi(l,r[0],r[1],i,o,s,c,d,f)){let e=n.ray;if(Qi[0]=l[0],Qi[1]=l[1],Qi[2]=r[2],u.unprojectFromRenderScreen(Qi,X)){let t=S();T(t,e.direction);let n=1/w(t);O(t,t,n);let r=D(e.origin,X)*n,i=S();ee(i,p,u.inverseViewMatrix),a(r,r,t,-1,i)}}}}*_forEachScreenSpaceHUDInstance(e,t,n,r){let{parameters:i}=this,a=zi(t,`position`),o=Ri(t,`size`),s=zi(t,`normal`),c=Li(t,`rotation`),l=zi(t,`centerOffset`),u=Bi(t,`featureAttribute`),d=i.size,f=_(na,n),p=i.centerOffsetUnits===`screen`;for(let t=0;t<a.count;t++){let{scaleX:h,scaleY:g}=xa(u?.getVec(t,ia)??null,i,r.pixelRatio);if(a.getVec(t,X),ee(X,X,n),ee(X,X,r.viewMatrix),l?l.getVec(t,Q):k(Q,0,0,0),!p&&(X[0]+=Q[0],X[1]+=Q[1],Q[2]!==0)){let e=Q[2];te(Q,X),re(X,X,O(Q,Q,e))}s.getVec(t,Zi),ae(Zi,Zi,f);let{normal:_,cosAngle:v}=Ki(Zi,r,ha),y=Ca(i,X,v,r,Xi);if(j(X,X,_,y),r.applyProjection(X,Z),Z[0]>-1){p&&(Q[0]||Q[1])&&(Z[0]+=Q[0]*r.pixelRatio,Q[1]!==0&&(Z[1]+=Xi.alignmentEvaluator.apply(Q[1])*r.pixelRatio),r.unapplyProjection(Z,X)),Z[0]+=i.screenOffset[0]*r.pixelRatio,Z[1]+=i.screenOffset[1]*r.pixelRatio,Z[0]=Math.floor(Z[0]),Z[1]=Math.floor(Z[1]),$[0]=d[0],$[1]=d[1],o!=null&&($[0]*=o.get(t,0),$[1]*=o.get(t,1)),Xi.evaluator.applyVec2($,$);let n=0;i.textureIsSignedDistanceField&&(n=Math.min(i.outlineSize,.5*$[0])*r.pixelRatio/2),$[0]*=h,$[1]*=g,T(e.centerView,X),k(e.renderScreenPosition,Z[0],Z[1],Z[2]),m(e.screenSize,$),e.pixelRatioTolerance=ga*r.pixelRatio,e.halfOutlineSize=n,e.rotationAngle=i.rotation+(c?.get(t)??0),e.anchor=Vt(i),yield e}}}*_forEachDrapedHUDInstance(e,t,n){let r=zi(t,`position`),i=Ri(t,`size`),a=Li(t,`rotation`),o=Bi(t,`featureAttribute`),s=this.parameters,c=s.size;e.pixelRatioTolerance=_a*n,e.anchor=Vt(s);for(let t=0;t<r.count;t++){let{scaleX:l,scaleY:u}=xa(o?.getVec(t,ia)??null,s,n);e.x=r.get(t,0),e.y=r.get(t,1),$[0]=c[0],$[1]=c[1],i!=null&&($[0]*=i.get(t,0),$[1]*=i.get(t,1)),e.halfOutlineSize=0,s.textureIsSignedDistanceField&&(e.halfOutlineSize=Math.min(s.outlineSize,.5*$[0])*n/2),$[0]*=l,$[1]*=u,m(e.screenSize,$),e.rotationAngle=s.rotation+(a?.get(t)??0),yield e}}intersectRayDraped(e,t,n,r,i,a){let o=this.parameters;for(let{x:t,y:s,screenSize:c,pixelRatioTolerance:l,halfOutlineSize:u,rotationAngle:d,anchor:f}of this._forEachDrapedHUDInstance(ma,e,a))qi(n,t,s,c,l,u,d,o,f)&&r(i.distance,i.renderDistance,i.normal,-1)}intersectScreenPolygonDraped(e,t,n,r,i){if(!n.options.selectionMode||n.options.excludeLabels&&this.parameters.isLabel)return null;let a=this.parameters;for(let{x:n,y:o,screenSize:s,pixelRatioTolerance:c,halfOutlineSize:l,rotationAngle:u,anchor:d}of this._forEachDrapedHUDInstance(ma,e,i))if(Ji(r,n+t[0],o+t[1],s,c,l,u,a,d,!1))return new Xt(-1);return null}intersectScreenPolygon(e,t,n,r){let{options:{selectionMode:i,hud:a,excludeLabels:o},camera:s}=n,{parameters:c}=this;if(!i||!a||o&&c.isLabel||!e.visible||t==null)return null;let l=new mn(1),u=1/s.pixelRatio;for(let{renderScreenPosition:i,screenSize:a,pixelRatioTolerance:o,halfOutlineSize:d,rotationAngle:f,anchor:p,centerView:m}of this._forEachScreenSpaceHUDInstance(pa,e,t,s)){let e=ee(X,m,s.inverseViewMatrix);if(!n.screenPolygonPrimitiveProcessor?.validatePoint(e))continue;let t=i[0]*u,h=(s.fullHeight-i[1])*u;if(ua[0]=a[0]*u,ua[1]=a[1]*u,Ji(r,t,h,ua,o*u,d*u,f,c,p,!0)){let t=D(s.eye,e);l.updateIfCloserFromValues(t,-1,e,null)}}return l.valid?l:null}createBufferWriter(){return new ba(this.parameters)}createPrimitivePositionReader(e,t){St(t!=null,`HUD geometry requires instancing`);let n=e.vertex.getField(`position`,De);return e=>n.getVec(0,e)}applyShaderOffsets(e,t,n,r,i,a,o,s){ae($i,n,_(na,r));let c=Ki($i,o,ha),l=Sa(w(t),o),u=Ca(this.parameters,t,c.cosAngle,o,s);j(t,t,c.normal,u+l),j(e,e,$i,u+l);let d=a+u;this._applyPolygonOffsetView(t,c,d,o,t),this._applyCenterOffsetView(t,i,t)}applyShaderOffsetsNDC(e,t,n,r,i,a){return this._applyCenterOffsetNDC(e,t,r,i),a!=null&&T(a,i),this._applyPolygonOffsetNDC(i,n,r,i),i}_applyPolygonOffsetView(e,n,r,i,a){let o=i.aboveGround?1:-1,s=Math.sign(r);s===0&&(s=o);let c=o*s;if(this.parameters.shaderPolygonOffset<=0)return T(a,e);let l=t(Math.abs(n.cosAngle),.01,1),u=1-Math.sqrt(1-l*l)/l/i.viewport[2];return c>0?O(a,e,u):O(a,e,1/u),a}_applyCenterOffsetView(e,t,n){let r=this.parameters.centerOffsetUnits!==`screen`;return n!==e&&T(n,e),r&&(n[0]+=t[0],n[1]+=t[1],t[2]&&(te(Zi,n),ie(n,n,O(Zi,Zi,t[2])))),n}_applyCenterOffsetNDC(e,t,n,r){let i=this.parameters.centerOffsetUnits!==`screen`;return r!==e&&T(r,e),i||(r[0]+=t[0]/n.fullWidth*2,r[1]+=t[1]/n.fullHeight*2),r}_applyPolygonOffsetNDC(e,t,n,r){let i=this.parameters.shaderPolygonOffset;if(e!==r&&T(r,e),i){let e=n.aboveGround?1:-1,a=e*Math.sign(t);r[2]-=(a||e)*i}return r}set visible(e){this._visible=e}get visible(){let{color:e,outlineSize:t,outlineColor:n}=this.parameters,r=e[3]>=.003913894324853229||t>=.003913894324853229&&n[3]>=.003913894324853229;return this._visible&&r}createGLMaterial(e){return new Wi(e)}calculateRelativeScreenBounds(e,t,n=d()){return Gi(this.parameters,e,t,n),n[2]=n[0]+e[0],n[3]=n[1]+e[1],n}},Wi=class extends qt{constructor(e){super({...e,...e.material.parameters})}beginSlot(e){return this.updateTexture(this._material.parameters.textureId),this._material.setParameters(this.textureBindParameters),this.getTechnique(zt,e)}};function Gi(e,t,n,r){r[0]=e.anchorPosition[0]*-t[0]+e.screenOffset[0]*n,r[1]=e.anchorPosition[1]*-t[1]+e.screenOffset[1]*n}function Ki(e,t,n){return ee(n.normal,e,t.viewInverseTransposeMatrix),n.cosAngle=A(n.normal,va),n}function qi(t,n,r,i,a,o,s,c,l){let u=Yi(n,r,i,a,o,c,l,aa);return h(ta,n,r),g(ea,t,ta,e(s)),ea[0]>u[0]&&ea[0]<u[2]&&ea[1]>u[1]&&ea[1]<u[3]}function Ji(t,n,r,i,a,o,s,c,l,u){let d=Yi(n,r,i,a,o,c,l,aa,u);if(h(oa,d[0],d[1]),h(sa,d[2],d[1]),h(ca,d[2],d[3]),h(la,d[0],d[3]),s!==0){let t=e(s);h(ta,n,r),g(oa,oa,ta,t),g(sa,sa,ta,t),g(ca,ca,ta,t),g(la,la,ta,t),f(d),p(d,oa),p(d,sa),p(d,ca),p(d,la)}return rn(t,d)?sn(t,oa,sa,ca)||sn(t,oa,ca,la):!1}function Yi(e,t,n,r,i,a,o,s,c=!1){let l=e-r-n[0]*o[0],u=l+n[0]+2*r,d=c?1-o[1]:o[1],f=t-r-n[1]*d,p=f+n[1]+2*r,m=a.distanceFieldBoundingBox;return a.textureIsSignedDistanceField&&m!=null&&(l+=n[0]*m[0],f+=n[1]*(c?1-m[3]:m[1]),u-=n[0]*(1-m[2]),p-=n[1]*(c?m[1]:1-m[3]),l-=i,u+=i,f-=i,p+=i),s[0]=l,s[1]=f,s[2]=u,s[3]=p,s}var Xi=new Xe,X=S(),Zi=S(),Z=he(),Qi=x(),$i=S(),ea=M(),ta=M(),na=y(),Q=S(),ra=S(),ia=he(),aa=d(),oa=M(),sa=M(),ca=M(),la=M(),ua=M(),da=class{constructor(){this.renderScreenPosition=S(),this.screenSize=M(),this.centerView=S(),this.pixelRatioTolerance=0,this.halfOutlineSize=0,this.rotationAngle=0,this.anchor=M()}},fa=class{constructor(){this.x=0,this.y=0,this.screenSize=M(),this.pixelRatioTolerance=0,this.halfOutlineSize=0,this.rotationAngle=0,this.anchor=M()}},pa=new da,ma=new fa,ha={normal:S(),cosAngle:0},ga=1,_a=2,$=fe(0,0),va=C(0,0,1),ya=class extends Gt{constructor(){super(...arguments),this.renderOccluded=1,this.testsTransparentRenderOrder=0,this.isDecoration=!1,this.color=ge,this.size=pe,this.polygonOffset=0,this.anchorPosition=fe(.5,.5),this.screenOffset=[0,0],this.shaderPolygonOffset=1e-5,this.textureIsSignedDistanceField=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.outlineColor=ge,this.outlineSize=0,this.distanceFieldBoundingBox=he(),this.rotation=0,this.hasRotation=!1,this.vvSizeEnabled=!1,this.vvSize=null,this.vvColor=null,this.vvOpacity=null,this.hasVertexColor=!1,this.hasVertexSize=!1,this.hasVertexRotation=!1,this.hasVertexUVi=!1,this.hasVertexCenterOffset=!1,this.hasSlicePlane=!1,this.pixelSnappingEnabled=!0,this.centerOffsetUnits=`world`,this.drawAsLabel=!1,this.depthEnabled=!0,this.focusAreaStyle=null,this.draped=!1,this.isLabel=!1}get hasVVSize(){return!!this.vvSize}get hasVVColor(){return!!this.vvColor}get hasVVOpacity(){return!!this.vvOpacity}},ba=class{constructor(e){this.baseInstanceLayout=Lt,this.layout=Rt(e)}elementCount(e){return e.get(`position`).indices.length}elementCountBaseInstance(e){return e.get(`uv0`).indices.length}write(e,t,n,r){if(r==null)return;let{buffer:i,offset:a}=r,{position:o,normal:s,color:c,size:l,rotation:u,centerOffset:d,groundDistance:f,featureAttribute:p,uvi:m,olidColor:h}=i;bn(n.get(`position`),e,o,a),fn(n.get(`normal`),t,s,a);let g=n.get(`position`).indices.length;if(m){let e=n.get(`uvi`)?.data;if(e&&e.length>=4){let[t,n,r,i]=e;for(let e=0;e<g;++e){let o=a+e;m.setValues(o,t,n,r,i)}}}if(c&&Qt(n.get(`color`),4,c,a),l&&$t(n.get(`size`),l,a),u&&xn(n.get(`rotation`),u,a),d&&(n.get(`centerOffset`)?Sn(n.get(`centerOffset`),d,a):ln(d,a,g)),n.get(`groundDistance`)?xn(n.get(`groundDistance`),f,a):ln(f,a,g),p&&(n.get(`featureAttribute`)?en(n.get(`featureAttribute`),p,a):ln(p,a,g)),h!=null){let e=n.get(`olidColor`);e==null?ln(h,a,g):Qt(e,4,h,a)}}writeBaseInstance(e,t){let{uv0:n}=t;$t(e.get(`uv0`),n,0)}rebaseBuffers(e,t){if(t==null)return;let{buffer:n,offset:r}=t;n.copyFrom(e.vertex,0,r)}};function xa(e,t,n){return e==null||t.vvSize==null?{scaleX:n,scaleY:n}:(He(ra,t,e),{scaleX:ra[0]*n,scaleY:ra[1]*n})}function Sa(e,t){let n=t.computeRenderPixelSizeAtDistance(e)*Bt;return(t.aboveGround?1:-1)*n}function Ca(e,t,n,r,i){if(!e.verticalOffset?.screenLength){let r=w(t);return i.update(n,r,e.screenSizePerspective,e.screenSizePerspectiveMinPixelReferenceSize,e.screenSizePerspectiveAlignment,null),0}let a=w(t),o=e.screenSizePerspectiveAlignment??e.screenSizePerspective,s=$e(r,a,e.verticalOffset,n,o,e.screenSizePerspectiveMinPixelReferenceSize);return i.update(n,a,e.screenSizePerspective,e.screenSizePerspectiveMinPixelReferenceSize,e.screenSizePerspectiveAlignment,null),s}export{Ai as a,Vr as c,jr as d,An as f,Ei as i,Br as l,Pi as n,Wr as o,jn as p,ji as r,V as s,Ui as t,Pr as u};