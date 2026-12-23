import"./string---BggvBR.js";import{n as e,t}from"./Error-DtOM2Jsf.js";var n=()=>e.getLogger(`esri.views.3d.webgl-engine.core.shaderModules.shaderBuilder`),r=class{constructor(){this._includedModules=new Map}include(e,t){this._includedModules.has(e)?this._includedModules.get(e):(this._includedModules.set(e,t),e(this.builder,t))}},i=class extends r{constructor(){super(...arguments),this.vertex=new l,this.fragment=new l,this.attributes=new u,this.varyings=new d,this.outputs=new f}get attributeNames(){return this.attributes.names}get builder(){return this}generate(e,t=!1){let n=this.attributes.generateSource(e),r=this.varyings.generateSource(e),i=e===`vertex`?this.vertex:this.fragment,a=i.uniforms.generateSource(),o=i.code.generateSource(),s=i.main.generateSource(t),c=this.debugName?`// ${this.debugName}\n`:``,l=e===`vertex`?h:m,u=i.constants.generateSource(),d=this.outputs.generateSource(e);return`#version 300 es
${c}
${l}
${u.join(`
`)}
${a.join(`
`)}
${n.join(`
`)}
${r.join(`
`)}
${d.join(`
`)}
${o.join(`
`)}
${s.join(`
`)}`}generateBind(e){let t=new Map;this.vertex.uniforms.entries.forEach(e=>{let n=e.bind[0];n&&t.set(e.name,n)}),this.fragment.uniforms.entries.forEach(e=>{let n=e.bind[0];n&&t.set(e.name,n)});let n=Array.from(t.values()),r=n.length;return t=>{for(let i=0;i<r;++i)n[i](e,t)}}generateBindPass(e){let t=new Map;this.vertex.uniforms.entries.forEach(e=>{let n=e.bind[1];n&&t.set(e.name,n)}),this.fragment.uniforms.entries.forEach(e=>{let n=e.bind[1];n&&t.set(e.name,n)});let n=Array.from(t.values()),r=n.length;return(t,i)=>{for(let a=0;a<r;++a)n[a](e,i,t)}}generateBindDraw(e){let t=new Map;this.vertex.uniforms.entries.forEach(e=>{let n=e.bind[2];n&&t.set(e.name,n)}),this.fragment.uniforms.entries.forEach(e=>{let n=e.bind[2];n&&t.set(e.name,n)});let n=Array.from(t.values()),r=n.length;return(t,i,a)=>{for(let o=0;o<r;++o)n[o](e,a,t,i)}}},a=class{constructor(e){this._stage=e,this._entries=new Map}add(...e){for(let t of e)this._add(t);return this._stage}get(e){return this._entries.get(e)}_add(e){if(e==null)n().error(`Trying to add null Uniform from ${Error().stack}.`);else{if(this._entries.has(e.name)&&!this._entries.get(e.name).equals(e))throw new t(`shaderbuilder:duplicate-uniform`,`Duplicate uniform name ${e.name} for different uniform type`);this._entries.set(e.name,e)}}generateSource(){return Array.from(this._entries.values()).map(({name:e,arraySize:t,type:n})=>t==null?`uniform ${n} ${e};`:`uniform ${n} ${e}[${t}];`)}get entries(){return Array.from(this._entries.values())}},o=class{constructor(){this._entries=new Map}add(e,n){if(this._entries.has(e))throw new t(`shaderbuilder:duplicate-input`,`Duplicate input for ${e}`);this._entries.set(e,n)}get(e){let n=this._entries.get(e);if(n==null)throw new t(`shaderbuilder:input-resolver-error`,`No resolver for input ${e} found.`);return n()}},s=class{constructor(e){this._stage=e,this._bodies=[]}add(e){return this._bodies.push(e),this._stage}generateSource(e){if(this._bodies.length>0){let e=[];for(let t of this._bodies)typeof t==`string`?e.push(t):e.push(...t());return[`void main() {\n ${e.join(`
`)||``} \n}`]}if(e)throw new t(`shaderbuilder:missing-main`,`Shader does not contain main function body.`);return[]}},c=class{constructor(e){this._stage=e,this._entries=[]}add(e){return this._entries.push(e),this._stage}generateSource(){let e=[];for(let t of this._entries)typeof t==`string`?e.push(t):e.push(...t());return e}},l=class extends r{constructor(){super(...arguments),this.uniforms=new a(this),this.main=new s(this),this.code=new c(this),this.constants=new p(this),this.inputs=new o}get builder(){return this}},u=class{constructor(){this._entries=[]}add(e,t){this._entries.push([e,t])}generateSource(e){return e===`fragment`?[]:this._entries.map(e=>`in ${e[1]} ${e[0]};`)}get names(){return this._entries.map(([e])=>e)}},d=class{constructor(){this._entries=new Map}add(e,t,r){this._entries.has(e)?n().warn(`Ignoring duplicate varying ${t} ${e}`):this._entries.set(e,{type:t,flat:r?.flat??!1,invariant:r?.invariant??!1})}generateSource(e){let t=[];return this._entries.forEach((n,r)=>t.push((n.invariant&&e===`vertex`?`invariant `:``)+(n.flat?`flat `:``)+(e===`vertex`?`out`:`in`)+` ${n.type} ${r};`)),t}},f=class e{constructor(){this._entries=new Map}add(e,t,r=0){let i=this._entries.get(r);i?.name===e&&i?.type===t?n().warn(`Fragment shader output location ${r} occupied`):this._entries.set(r,{name:e,type:t})}static{this.DEFAULT_TYPE=`vec4`}static{this.DEFAULT_NAME=`fragColor`}generateSource(t){if(t===`vertex`)return[];this._entries.size===0&&this._entries.set(0,{name:e.DEFAULT_NAME,type:e.DEFAULT_TYPE});let n=[];return this._entries.forEach((e,t)=>n.push(`layout(location = ${t}) out ${e.type} ${e.name};`)),n}},p=class e{constructor(e){this._stage=e,this._entries=new Set}add(t,n,r){let i=`ERROR_CONSTRUCTOR_STRING`;switch(n){case`float`:i=e._numberToFloatStr(r);break;case`int`:i=e._numberToIntStr(r);break;case`uint`:i=e._numberToUintStr(r);break;case`bool`:i=r.toString();break;case`vec2`:i=`vec2(${e._numberToFloatStr(r[0])},\
                            ${e._numberToFloatStr(r[1])})`;break;case`vec3`:i=`vec3(${e._numberToFloatStr(r[0])},\
                            ${e._numberToFloatStr(r[1])},\
                            ${e._numberToFloatStr(r[2])})`;break;case`vec4`:i=`vec4(${e._numberToFloatStr(r[0])},\
                            ${e._numberToFloatStr(r[1])},\
                            ${e._numberToFloatStr(r[2])},\
                            ${e._numberToFloatStr(r[3])})`;break;case`ivec2`:i=`ivec2(${e._numberToIntStr(r[0])},\
                             ${e._numberToIntStr(r[1])})`;break;case`ivec3`:i=`ivec3(${e._numberToIntStr(r[0])},\
                             ${e._numberToIntStr(r[1])},\
                             ${e._numberToIntStr(r[2])})`;break;case`ivec4`:i=`ivec4(${e._numberToIntStr(r[0])},\
                             ${e._numberToIntStr(r[1])},\
                             ${e._numberToIntStr(r[2])},\
                             ${e._numberToIntStr(r[3])})`;break;case`uvec2`:i=`uvec2(${e._numberToUintStr(r[0])},\
                             ${e._numberToUintStr(r[1])})`;break;case`uvec3`:i=`uvec3(${e._numberToUintStr(r[0])},\
                             ${e._numberToUintStr(r[1])},\
                             ${e._numberToUintStr(r[2])})`;break;case`uvec4`:i=`uvec4(${e._numberToUintStr(r[0])},\
                             ${e._numberToUintStr(r[1])},\
                             ${e._numberToUintStr(r[2])},\
                             ${e._numberToUintStr(r[3])})`;break;case`mat2`:case`mat3`:case`mat4`:i=`${n}(${Array.prototype.map.call(r,t=>e._numberToFloatStr(t)).join(`, `)})`}return this._entries.add(`const ${n} ${t} = ${i};`),this._stage}static _numberToIntStr(e){return e.toFixed(0)}static _numberToUintStr(e){return`${e.toFixed(0)}u`}static _numberToFloatStr(e){return Number.isInteger(e)?e.toFixed(1):e.toString()}generateSource(){return Array.from(this._entries)}},m=`#ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  precision highp int;
  precision highp sampler2D;
  precision highp usampler2D;
  precision highp sampler2DArray;
  precision highp sampler2DShadow;
#else
  precision mediump float;
  precision mediump int;
  precision mediump sampler2D;
  precision mediump usampler2D;
  precision mediump sampler2DArray;
  precision mediump sampler2DShadow;
#endif`,h=`precision highp float;
 precision highp int;
 precision highp sampler2D;
 precision highp usampler2D;
 precision highp sampler2DArray;
 precision highp sampler2DShadow;


 invariant gl_Position;
 `;function g(e,t,n){for(let r=0;r<n;++r)t[r*2]=e[r],t[r*2+1]=e[r]-t[r*2]}function _(e,t){let n=e.length;for(let r=0;r<n;++r)y[0]=e[r],t[r]=y[0];return t}function v(e,t){let n=e.length;for(let r=0;r<n;++r)y[0]=e[r],y[1]=e[r]-y[0],t[r]=y[1];return t}var y=new Float32Array(2);export{i as a,c as i,_ as n,v as r,g as t};