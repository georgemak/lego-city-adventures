(()=>{var p0=Object.defineProperty;var m0=(s,t,e)=>t in s?p0(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Tt=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(i){throw e=[i],i}};var g0=(s,t)=>()=>{try{return t||s((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var ws=(s,t,e)=>m0(s,typeof t!="symbol"?t+"":t,e);function Nn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[s&255]+pi[s>>8&255]+pi[s>>16&255]+pi[s>>24&255]+"-"+pi[t&255]+pi[t>>8&255]+"-"+pi[t>>16&15|64]+pi[t>>24&255]+"-"+pi[e&63|128]+pi[e>>8&255]+"-"+pi[e>>16&255]+pi[e>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function li(s,t,e){return Math.max(t,Math.min(e,s))}function Q0(s,t){return(s%t+t)%t}function xc(s,t,e){return(1-e)*s+e*t}function pn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ye(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function $d(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ra(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function j0(){let s=Ra("canvas");return s.style.display="block",s}function fo(s){s in Uf||(Uf[s]=!0,console.warn(s))}function tg(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function eg(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ig(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Sr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function _c(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Mc(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Ts.fromArray(s,r);let a=n.x*Math.abs(Ts.x)+n.y*Math.abs(Ts.y)+n.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Uc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function pg(s,t,e,i,n,r,o,a){let l;if(t.side===ai?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===os,a),l===null)return null;ra.copy(a),ra.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:s}}function oa(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,ea),s.getVertexPosition(l,ia),s.getVertexPosition(c,na);let h=pg(s,t,e,i,ea,ia,na,Jf);if(h){let u=new A;ss.getBarycoord(Jf,ea,ia,na,u),n&&(h.uv=ss.getInterpolatedAttribute(n,a,l,c,u,new j)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,l,c,u,new j)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new A,materialIndex:0};ss.getNormal(ea,ia,na,d.normal),h.face=d,h.barycoord=u}return h}function Pr(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Mi(s){let t={};for(let e=0;e<s.length;e++){let i=Pr(s[e]);for(let n in i)t[n]=i[n]}return t}function mg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Kd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}function Jd(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function vg(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}function e_(s,t,e,i,n,r,o){let a=new ht(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=g(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===al)?(h===void 0&&(h=new nt(new Rt(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Pr(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Cs.copy(v.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(Cs)),h.material.toneMapped=Qt.getTransfer(_.colorSpace)!==de,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new nt(new ge(2,2),new Ue({name:"BackgroundMaterial",uniforms:Pr(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(la,Kd(s)),i.buffers.color.setClear(la.r,la.g,la.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m}}function i_(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(M,I,L,D,N){let H=!1,F=u(D,L,I);r!==F&&(r=F,c(r.object)),H=f(M,D,L,N),H&&g(M,D,L,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(M,I,L,D),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,I,L){let D=L.wireframe===!0,N=i[M.id];N===void 0&&(N={},i[M.id]=N);let H=N[I.id];H===void 0&&(H={},N[I.id]=H);let F=H[D];return F===void 0&&(F=d(l()),H[D]=F),F}function d(M){let I=[],L=[],D=[];for(let N=0;N<e;N++)I[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:D,object:M,attributes:{},index:null}}function f(M,I,L,D){let N=r.attributes,H=I.attributes,F=0,Y=L.getAttributes();for(let k in Y)if(Y[k].location>=0){let lt=N[k],_t=H[k];if(_t===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),lt===void 0||lt.attribute!==_t||_t&&lt.data!==_t.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function g(M,I,L,D){let N={},H=I.attributes,F=0,Y=L.getAttributes();for(let k in Y)if(Y[k].location>=0){let lt=H[k];lt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor));let _t={};_t.attribute=lt,lt&&lt.data&&(_t.data=lt.data),N[k]=_t,F++}r.attributes=N,r.attributesNum=F,r.index=D}function x(){let M=r.newAttributes;for(let I=0,L=M.length;I<L;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let L=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;L[M]=1,D[M]===0&&(s.enableVertexAttribArray(M),D[M]=1),N[M]!==I&&(s.vertexAttribDivisor(M,I),N[M]=I)}function y(){let M=r.newAttributes,I=r.enabledAttributes;for(let L=0,D=I.length;L<D;L++)I[L]!==M[L]&&(s.disableVertexAttribArray(L),I[L]=0)}function v(M,I,L,D,N,H,F){F===!0?s.vertexAttribIPointer(M,I,L,N,H):s.vertexAttribPointer(M,I,L,D,N,H)}function _(M,I,L,D){x();let N=D.attributes,H=L.getAttributes(),F=I.defaultAttributeValues;for(let Y in H){let k=H[Y];if(k.location>=0){let et=N[Y];if(et===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),et!==void 0){let lt=et.normalized,_t=et.itemSize,Wt=t.get(et);if(Wt===void 0)continue;let mt=Wt.buffer,X=Wt.type,J=Wt.bytesPerElement,ut=X===s.INT||X===s.UNSIGNED_INT||et.gpuType===Tu;if(et.isInterleavedBufferAttribute){let st=et.data,Ct=st.stride,It=et.offset;if(st.isInstancedInterleavedBuffer){for(let Yt=0;Yt<k.locationSize;Yt++)p(k.location+Yt,st.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Yt=0;Yt<k.locationSize;Yt++)m(k.location+Yt);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let Yt=0;Yt<k.locationSize;Yt++)v(k.location+Yt,_t/k.locationSize,X,lt,Ct*J,(It+_t/k.locationSize*Yt)*J,ut)}else{if(et.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)p(k.location+st,et.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let st=0;st<k.locationSize;st++)m(k.location+st);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let st=0;st<k.locationSize;st++)v(k.location+st,_t/k.locationSize,X,lt,_t*J,_t/k.locationSize*st*J,ut)}}else if(F!==void 0){let lt=F[Y];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(k.location,lt);break;case 3:s.vertexAttrib3fv(k.location,lt);break;case 4:s.vertexAttrib4fv(k.location,lt);break;default:s.vertexAttrib1fv(k.location,lt)}}}}y()}function P(){R();for(let M in i){let I=i[M];for(let L in I){let D=I[L];for(let N in D)h(D[N].object),delete D[N];delete I[L]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let I=i[M.id];for(let L in I){let D=I[L];for(let N in D)h(D[N].object),delete D[N];delete I[L]}delete i[M.id]}function T(M){for(let I in i){let L=i[I];if(L[M.id]===void 0)continue;let D=L[M.id];for(let N in D)h(D[N].object),delete D[N];delete L[M.id]}}function R(){b(),o=!0,r!==n&&(r=n,c(r.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function n_(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function s_(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(T){return!(T!==sn&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Bn&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==gn&&!R)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:P,maxSamples:E}}function r_(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Dn,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,v=y*4,_=p.clippingState||null;l.value=_,_=h(g,d,v,f);for(let P=0;P!==v;++P)_[P]=e[P];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function o_(s){let t=new WeakMap;function e(o,a){return a===sh?o.mapping=Tr:a===rh&&(o.mapping=Ar),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===sh||a===rh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new kh(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function a_(s){let t=[],e=[],i=[],n=s,r=s-_r+1+td.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>s-_r?l=td[o-s+_r-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,R=E>2?0:-1,b=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(b,x*g*E),v.set(d,m*g*E);let M=[E,E,E,E,E,E];_.set(M,p*g*E)}let P=new _e;P.setAttribute("position",new be(y,x)),P.setAttribute("uv",new be(v,m)),P.setAttribute("faceIndex",new be(_,p)),t.push(P),n>_r&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function nd(s,t,e){let i=new ci(s,t,e);return i.texture.mapping=al,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ca(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function l_(s,t,e){let i=new Float32Array(Ds),n=new A(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Du(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function sd(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Du(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function rd(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Du(){return`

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
	`}function c_(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===sh||l===rh,h=l===Tr||l===Ar;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ba(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Ba(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function h_(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&fo("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function u_(s,t,e,i){let n={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete n[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,_=y.length;v<_;v+=3){let P=y[v+0],E=y[v+1],T=y[v+2];d.push(P,E,E,T,T,P)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let P=v+0,E=v+1,T=v+2;d.push(P,E,E,T,T,P)}}else return;let m=new($d(d)?Ua:Da)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function f_(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function d_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function p_(s,t,e){let i=new WeakMap,n=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,P=1;_>t.maxTextureSize&&(P=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*P*4*u),T=new Pa(E,_,P,u);T.type=gn,T.needsUpdate=!0;let R=v*4;for(let M=0;M<u;M++){let I=m[M],L=p[M],D=y[M],N=_*P*4*M;for(let H=0;H<I.count;H++){let F=H*R;f===!0&&(n.fromBufferAttribute(I,H),E[N+F+0]=n.x,E[N+F+1]=n.y,E[N+F+2]=n.z,E[N+F+3]=0),g===!0&&(n.fromBufferAttribute(L,H),E[N+F+4]=n.x,E[N+F+5]=n.y,E[N+F+6]=n.z,E[N+F+7]=0),x===!0&&(n.fromBufferAttribute(D,H),E[N+F+8]=n.x,E[N+F+9]=n.y,E[N+F+10]=n.z,E[N+F+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:T,size:new j(_,P)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function m_(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function Or(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=ad[n];if(r===void 0&&(r=new Float32Array(n),ad[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ti(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ei(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function hl(s,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function g_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function x_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;s.uniform2fv(this.addr,t),ei(e,t)}}function y_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;s.uniform3fv(this.addr,t),ei(e,t)}}function __(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;s.uniform4fv(this.addr,t),ei(e,t)}}function v_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;ud.set(i),s.uniformMatrix2fv(this.addr,!1,ud),ei(e,i)}}function M_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;hd.set(i),s.uniformMatrix3fv(this.addr,!1,hd),ei(e,i)}}function b_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;cd.set(i),s.uniformMatrix4fv(this.addr,!1,cd),ei(e,i)}}function S_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function w_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;s.uniform2iv(this.addr,t),ei(e,t)}}function E_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;s.uniform3iv(this.addr,t),ei(e,t)}}function T_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;s.uniform4iv(this.addr,t),ei(e,t)}}function A_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function R_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;s.uniform2uiv(this.addr,t),ei(e,t)}}function C_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;s.uniform3uiv(this.addr,t),ei(e,t)}}function P_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;s.uniform4uiv(this.addr,t),ei(e,t)}}function I_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(od.compareFunction=Yd,r=od):r=Qd,e.setTexture2D(t||r,n)}function L_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||tp,n)}function D_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||ep,n)}function U_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||jd,n)}function N_(s){switch(s){case 5126:return g_;case 35664:return x_;case 35665:return y_;case 35666:return __;case 35674:return v_;case 35675:return M_;case 35676:return b_;case 5124:case 35670:return S_;case 35667:case 35671:return w_;case 35668:case 35672:return E_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return U_}}function z_(s,t){s.uniform1fv(this.addr,t)}function B_(s,t){let e=Or(t,this.size,2);s.uniform2fv(this.addr,e)}function O_(s,t){let e=Or(t,this.size,3);s.uniform3fv(this.addr,e)}function F_(s,t){let e=Or(t,this.size,4);s.uniform4fv(this.addr,e)}function k_(s,t){let e=Or(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function H_(s,t){let e=Or(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function V_(s,t){let e=Or(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function G_(s,t){s.uniform1iv(this.addr,t)}function W_(s,t){s.uniform2iv(this.addr,t)}function X_(s,t){s.uniform3iv(this.addr,t)}function q_(s,t){s.uniform4iv(this.addr,t)}function Y_(s,t){s.uniform1uiv(this.addr,t)}function $_(s,t){s.uniform2uiv(this.addr,t)}function Z_(s,t){s.uniform3uiv(this.addr,t)}function K_(s,t){s.uniform4uiv(this.addr,t)}function J_(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);ti(i,r)||(s.uniform1iv(this.addr,r),ei(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Qd,r[o])}function Q_(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);ti(i,r)||(s.uniform1iv(this.addr,r),ei(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||tp,r[o])}function j_(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);ti(i,r)||(s.uniform1iv(this.addr,r),ei(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||ep,r[o])}function tv(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);ti(i,r)||(s.uniform1iv(this.addr,r),ei(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||jd,r[o])}function ev(s){switch(s){case 5126:return z_;case 35664:return B_;case 35665:return O_;case 35666:return F_;case 35674:return k_;case 35675:return H_;case 35676:return V_;case 5124:case 35670:return G_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return $_;case 36295:return Z_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return tv}}function fd(s,t){s.seq.push(t),s.map[t.id]=t}function iv(s,t,e){let i=s.name,n=i.length;for(Gc.lastIndex=0;;){let r=Gc.exec(i),o=Gc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){fd(e,c===void 0?new Hh(a,s,t):new Vh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Gh(a),fd(e,u)),e=u}}}function dd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function rv(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function ov(s){Qt._getMatrix(pd,Qt.workingColorSpace,s);let t=`mat3( ${pd.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case cl:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function md(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+rv(s.getShaderSource(t),o)}else return n}function av(s,t){let e=ov(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lv(s,t){let e;switch(t){case Mu:e="Linear";break;case bu:e="Reinhard";break;case Su:e="Cineon";break;case Io:e="ACESFilmic";break;case wu:e="AgX";break;case Eu:e="Neutral";break;case k0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function cv(){Qt.getLuminanceCoefficients(ha);let s=ha.x.toFixed(4),t=ha.y.toFixed(4),e=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function uv(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function fv(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function po(s){return s!==""}function gd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Wh(s){return s.replace(dv,mv)}function mv(s,t){let e=qt[t];if(e===void 0){let i=pv.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wh(e)}function yd(s){return s.replace(gv,xv)}function xv(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function _d(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===_0?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function _v(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Tr:case Ar:t="ENVMAP_TYPE_CUBE";break;case al:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vv(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ar&&(t="ENVMAP_MODE_REFRACTION"),t}function Mv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ol:t="ENVMAP_BLENDING_MULTIPLY";break;case O0:t="ENVMAP_BLENDING_MIX";break;case F0:t="ENVMAP_BLENDING_ADD";break}return t}function bv(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Sv(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yv(e),c=_v(e),h=vv(e),u=Mv(e),d=bv(e),f=hv(e),g=uv(r),x=n.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(po).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(po).join(`
`),p.length>0&&(p+=`
`)):(m=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?qt.tonemapping_pars_fragment:"",e.toneMapping!==rs?lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,av("linearToOutputTexel",e.outputColorSpace),cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),o=Wh(o),o=gd(o,e),o=xd(o,e),a=Wh(a),a=gd(a,e),a=xd(a,e),o=yd(o),a=yd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,P=dd(n,n.VERTEX_SHADER,v),E=dd(n,n.FRAGMENT_SHADER,_);n.attachShader(x,P),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function T(I){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(x).trim(),D=n.getShaderInfoLog(P).trim(),N=n.getShaderInfoLog(E).trim(),H=!0,F=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,P,E);else{let Y=md(n,P,"vertex"),k=md(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+Y+`
`+k)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||N==="")&&(F=!1);F&&(I.diagnostics={runnable:H,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:N,prefix:p}})}n.deleteShader(P),n.deleteShader(E),R=new wr(n,x),b=fv(n,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(x,nv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}function Ev(s,t,e,i,n,r,o){let a=new La,l=new Xh,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,I,L,D){let N=L.fog,H=D.geometry,F=b.isMeshStandardMaterial?L.environment:null,Y=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),k=Y&&Y.mapping===al?Y.image.height:null,et=g[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let lt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,_t=lt!==void 0?lt.length:0,Wt=0;H.morphAttributes.position!==void 0&&(Wt=1),H.morphAttributes.normal!==void 0&&(Wt=2),H.morphAttributes.color!==void 0&&(Wt=3);let mt,X,J,ut;if(et){let me=dn[et];mt=me.vertexShader,X=me.fragmentShader}else mt=b.vertexShader,X=b.fragmentShader,l.update(b),J=l.getVertexShaderID(b),ut=l.getFragmentShaderID(b);let st=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),It=D.isInstancedMesh===!0,Yt=D.isBatchedMesh===!0,Se=!!b.map,$t=!!b.matcap,Pe=!!Y,B=!!b.aoMap,_i=!!b.lightMap,jt=!!b.bumpMap,te=!!b.normalMap,Dt=!!b.displacementMap,Ae=!!b.emissiveMap,Lt=!!b.metalnessMap,C=!!b.roughnessMap,S=b.anisotropy>0,V=b.clearcoat>0,Z=b.dispersion>0,Q=b.iridescence>0,$=b.sheen>0,wt=b.transmission>0,ct=S&&!!b.anisotropyMap,gt=V&&!!b.clearcoatMap,ne=V&&!!b.clearcoatNormalMap,tt=V&&!!b.clearcoatRoughnessMap,xt=Q&&!!b.iridescenceMap,Ut=Q&&!!b.iridescenceThicknessMap,zt=$&&!!b.sheenColorMap,yt=$&&!!b.sheenRoughnessMap,ee=!!b.specularMap,Xt=!!b.specularColorMap,we=!!b.specularIntensityMap,U=wt&&!!b.transmissionMap,at=wt&&!!b.thicknessMap,q=!!b.gradientMap,K=!!b.alphaMap,pt=b.alphaTest>0,ft=!!b.alphaHash,Ht=!!b.extensions,Oe=rs;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Oe=s.toneMapping);let di={shaderID:et,shaderType:b.type,shaderName:b.name,vertexShader:mt,fragmentShader:X,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:ut,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Yt,batchingColor:Yt&&D._colorsTexture!==null,instancing:It,instancingColor:It&&D.instanceColor!==null,instancingMorph:It&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Br,alphaToCoverage:!!b.alphaToCoverage,map:Se,matcap:$t,envMap:Pe,envMapMode:Pe&&Y.mapping,envMapCubeUVHeight:k,aoMap:B,lightMap:_i,bumpMap:jt,normalMap:te,displacementMap:d&&Dt,emissiveMap:Ae,normalMapObjectSpace:te&&b.normalMapType===W0,normalMapTangentSpace:te&&b.normalMapType===ll,metalnessMap:Lt,roughnessMap:C,anisotropy:S,anisotropyMap:ct,clearcoat:V,clearcoatMap:gt,clearcoatNormalMap:ne,clearcoatRoughnessMap:tt,dispersion:Z,iridescence:Q,iridescenceMap:xt,iridescenceThicknessMap:Ut,sheen:$,sheenColorMap:zt,sheenRoughnessMap:yt,specularMap:ee,specularColorMap:Xt,specularIntensityMap:we,transmission:wt,transmissionMap:U,thicknessMap:at,gradientMap:q,opaque:b.transparent===!1&&b.blending===Mr&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:pt,alphaHash:ft,combine:b.combine,mapUv:Se&&x(b.map.channel),aoMapUv:B&&x(b.aoMap.channel),lightMapUv:_i&&x(b.lightMap.channel),bumpMapUv:jt&&x(b.bumpMap.channel),normalMapUv:te&&x(b.normalMap.channel),displacementMapUv:Dt&&x(b.displacementMap.channel),emissiveMapUv:Ae&&x(b.emissiveMap.channel),metalnessMapUv:Lt&&x(b.metalnessMap.channel),roughnessMapUv:C&&x(b.roughnessMap.channel),anisotropyMapUv:ct&&x(b.anisotropyMap.channel),clearcoatMapUv:gt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(b.sheenRoughnessMap.channel),specularMapUv:ee&&x(b.specularMap.channel),specularColorMapUv:Xt&&x(b.specularColorMap.channel),specularIntensityMapUv:we&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:at&&x(b.thicknessMap.channel),alphaMapUv:K&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(te||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Se||K),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Se&&b.map.isVideoTexture===!0&&Qt.getTransfer(b.map.colorSpace)===de,decodeVideoTextureEmissive:Ae&&b.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(b.emissiveMap.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===oi,flipSided:b.side===ai,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ht&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&b.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return di.vertexUv1s=c.has(1),di.vertexUv2s=c.has(2),di.vertexUv3s=c.has(3),c.clear(),di}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(M,b),v(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=g[b.type],I;if(M){let L=dn[M];I=fs.clone(L.uniforms)}else I=b.uniforms;return I}function P(b,M){let I;for(let L=0,D=h.length;L<D;L++){let N=h[L];if(N.cacheKey===M){I=N,++I.usedTimes;break}}return I===void 0&&(I=new Sv(s,M,b,r),h.push(I)),I}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:R}}function Tv(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Av(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function vd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Md(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Av),i.length>1&&i.sort(d||vd),n.length>1&&n.sort(d||vd)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function Rv(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Md,s.set(i,[o])):n>=r.length?(o=new Md,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Cv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new ht};break;case"SpotLight":e={position:new A,direction:new A,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function Pv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function Lv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Dv(s){let t=new Cv,e=Pv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let n=new A,r=new le,o=new le;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,P=0,E=0,T=0;c.sort(Lv);for(let b=0,M=c.length;b<M;b++){let I=c[b],L=I.color,D=I.intensity,N=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*D,u+=L.g*D,d+=L.b*D;else if(I.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(I.sh.coefficients[F],D);T++}else if(I.isDirectionalLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,k=e.get(I);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=I.shadow.matrix,y++}i.directional[f]=F,f++}else if(I.isSpotLight){let F=t.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(L).multiplyScalar(D),F.distance=N,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,i.spot[x]=F;let Y=I.shadow;if(I.map&&(i.spotLightMap[P]=I.map,P++,Y.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[x]=Y.matrix,I.castShadow){let k=e.get(I);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=H,_++}x++}else if(I.isRectAreaLight){let F=t.get(I);F.color.copy(L).multiplyScalar(D),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=F,m++}else if(I.isPointLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let Y=I.shadow,k=e.get(I);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=I.shadow.matrix,v++}i.point[g]=F,g++}else if(I.isHemisphereLight){let F=t.get(I);F.skyColor.copy(I.color).multiplyScalar(D),F.groundColor.copy(I.groundColor).multiplyScalar(D),i.hemi[p]=F,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==P||R.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+P-E,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=P,R.numLightProbes=T,i.version=Iv++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function bd(s){let t=new Dv(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Uv(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new bd(s),t.set(n,[a])):r>=o.length?(a=new bd(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function Bv(s,t,e){let i=new Mo,n=new j,r=new j,o=new Fe,a=new Yh({depthPacking:G0}),l=new $h,c={},h=e.maxTextureSize,u={[os]:ai,[ai]:os,[oi]:oi},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:Nv,fragmentShader:zv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let p=this.type;this.render=function(E,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),L=s.state;L.setBlending(xn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==Ln&&this.type===Ln,N=p===Ln&&this.type!==Ln;for(let H=0,F=E.length;H<F;H++){let Y=E[H],k=Y.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let et=k.getFrameExtents();if(n.multiply(et),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/et.x),n.x=r.x*et.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/et.y),n.y=r.y*et.y,k.mapSize.y=r.y)),k.map===null||D===!0||N===!0){let _t=this.type!==Ln?{minFilter:Ni,magFilter:Ni}:{};k.map!==null&&k.map.dispose(),k.map=new ci(n.x,n.y,_t),k.map.texture.name=Y.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let lt=k.getViewportCount();for(let _t=0;_t<lt;_t++){let Wt=k.getViewport(_t);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),L.viewport(o),k.updateMatrices(Y,_t),i=k.getFrustum(),_(T,R,k.camera,Y,this.type)}k.isPointLightShadow!==!0&&this.type===Ln&&y(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,M,I)};function y(E,T){let R=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ci(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,R,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,R,f,x,null)}function v(E,T,R,b){let M=null,I=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=R.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let L=M.uuid,D=T.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let H=N[D];H===void 0&&(H=M.clone(),N[D]=H,T.addEventListener("dispose",P)),M=H}if(M.visible=T.visible,M.wireframe=T.wireframe,b===Ln?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=s.properties.get(M);L.light=R}return M}function _(E,T,R,b,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Ln)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let D=t.update(E),N=E.material;if(Array.isArray(N)){let H=D.groups;for(let F=0,Y=H.length;F<Y;F++){let k=H[F],et=N[k.materialIndex];if(et&&et.visible){let lt=v(E,et,b,M);E.onBeforeShadow(s,E,T,R,D,lt,k),s.renderBufferDirect(R,null,D,lt,E,k),E.onAfterShadow(s,E,T,R,D,lt,k)}}}else if(N.visible){let H=v(E,N,b,M);E.onBeforeShadow(s,E,T,R,D,H,null),s.renderBufferDirect(R,null,D,H,E,null),E.onAfterShadow(s,E,T,R,D,H,null)}}let L=E.children;for(let D=0,N=L.length;D<N;D++)_(L[D],T,R,b,M)}function P(E){E.target.removeEventListener("dispose",P);for(let R in c){let b=c[R],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function Fv(s,t){function e(){let U=!1,at=new Fe,q=null,K=new Fe(0,0,0,0);return{setMask:function(pt){q!==pt&&!U&&(s.colorMask(pt,pt,pt,pt),q=pt)},setLocked:function(pt){U=pt},setClear:function(pt,ft,Ht,Oe,di){di===!0&&(pt*=Oe,ft*=Oe,Ht*=Oe),at.set(pt,ft,Ht,Oe),K.equals(at)===!1&&(s.clearColor(pt,ft,Ht,Oe),K.copy(at))},reset:function(){U=!1,q=null,K.set(-1,0,0,0)}}}function i(){let U=!1,at=!1,q=null,K=null,pt=null;return{setReversed:function(ft){if(at!==ft){let Ht=t.get("EXT_clip_control");at?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let Oe=pt;pt=null,this.setClear(Oe)}at=ft},getReversed:function(){return at},setTest:function(ft){ft?st(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(ft){q!==ft&&!U&&(s.depthMask(ft),q=ft)},setFunc:function(ft){if(at&&(ft=Ov[ft]),K!==ft){switch(ft){case Jc:s.depthFunc(s.NEVER);break;case Qc:s.depthFunc(s.ALWAYS);break;case jc:s.depthFunc(s.LESS);break;case Er:s.depthFunc(s.LEQUAL);break;case th:s.depthFunc(s.EQUAL);break;case eh:s.depthFunc(s.GEQUAL);break;case ih:s.depthFunc(s.GREATER);break;case nh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ft}},setLocked:function(ft){U=ft},setClear:function(ft){pt!==ft&&(at&&(ft=1-ft),s.clearDepth(ft),pt=ft)},reset:function(){U=!1,q=null,K=null,pt=null,at=!1}}}function n(){let U=!1,at=null,q=null,K=null,pt=null,ft=null,Ht=null,Oe=null,di=null;return{setTest:function(me){U||(me?st(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(me){at!==me&&!U&&(s.stencilMask(me),at=me)},setFunc:function(me,Qi,En){(q!==me||K!==Qi||pt!==En)&&(s.stencilFunc(me,Qi,En),q=me,K=Qi,pt=En)},setOp:function(me,Qi,En){(ft!==me||Ht!==Qi||Oe!==En)&&(s.stencilOp(me,Qi,En),ft=me,Ht=Qi,Oe=En)},setLocked:function(me){U=me},setClear:function(me){di!==me&&(s.clearStencil(me),di=me)},reset:function(){U=!1,at=null,q=null,K=null,pt=null,ft=null,Ht=null,Oe=null,di=null}}}let r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,P=null,E=null,T=new ht(0,0,0),R=0,b=!1,M=null,I=null,L=null,D=null,N=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Y=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=Y>=2);let et=null,lt={},_t=s.getParameter(s.SCISSOR_BOX),Wt=s.getParameter(s.VIEWPORT),mt=new Fe().fromArray(_t),X=new Fe().fromArray(Wt);function J(U,at,q,K){let pt=new Uint8Array(4),ft=s.createTexture();s.bindTexture(U,ft),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<q;Ht++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(at+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return ft}let ut={};ut[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(s.DEPTH_TEST),o.setFunc(Er),jt(!1),te(Tf),st(s.CULL_FACE),B(xn);function st(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Ct(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function It(U,at){return u[U]!==at?(s.bindFramebuffer(U,at),u[U]=at,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=at),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Yt(U,at){let q=f,K=!1;if(U){q=d.get(at),q===void 0&&(q=[],d.set(at,q));let pt=U.textures;if(q.length!==pt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,Ht=pt.length;ft<Ht;ft++)q[ft]=s.COLOR_ATTACHMENT0+ft;q.length=pt.length,K=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,K=!0);K&&s.drawBuffers(q)}function Se(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let $t={[Ls]:s.FUNC_ADD,[M0]:s.FUNC_SUBTRACT,[b0]:s.FUNC_REVERSE_SUBTRACT};$t[S0]=s.MIN,$t[w0]=s.MAX;let Pe={[E0]:s.ZERO,[T0]:s.ONE,[A0]:s.SRC_COLOR,[Zc]:s.SRC_ALPHA,[D0]:s.SRC_ALPHA_SATURATE,[I0]:s.DST_COLOR,[C0]:s.DST_ALPHA,[R0]:s.ONE_MINUS_SRC_COLOR,[Kc]:s.ONE_MINUS_SRC_ALPHA,[L0]:s.ONE_MINUS_DST_COLOR,[P0]:s.ONE_MINUS_DST_ALPHA,[U0]:s.CONSTANT_COLOR,[N0]:s.ONE_MINUS_CONSTANT_COLOR,[z0]:s.CONSTANT_ALPHA,[B0]:s.ONE_MINUS_CONSTANT_ALPHA};function B(U,at,q,K,pt,ft,Ht,Oe,di,me){if(U===xn){x===!0&&(Ct(s.BLEND),x=!1);return}if(x===!1&&(st(s.BLEND),x=!0),U!==v0){if(U!==m||me!==b){if((p!==Ls||_!==Ls)&&(s.blendEquation(s.FUNC_ADD),p=Ls,_=Ls),me)switch(U){case Mr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case as:s.blendFunc(s.ONE,s.ONE);break;case Af:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Mr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case as:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Af:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,v=null,P=null,E=null,T.set(0,0,0),R=0,m=U,b=me}return}pt=pt||at,ft=ft||q,Ht=Ht||K,(at!==p||pt!==_)&&(s.blendEquationSeparate($t[at],$t[pt]),p=at,_=pt),(q!==y||K!==v||ft!==P||Ht!==E)&&(s.blendFuncSeparate(Pe[q],Pe[K],Pe[ft],Pe[Ht]),y=q,v=K,P=ft,E=Ht),(Oe.equals(T)===!1||di!==R)&&(s.blendColor(Oe.r,Oe.g,Oe.b,di),T.copy(Oe),R=di),m=U,b=!1}function _i(U,at){U.side===oi?Ct(s.CULL_FACE):st(s.CULL_FACE);let q=U.side===ai;at&&(q=!q),jt(q),U.blending===Mr&&U.transparent===!1?B(xn):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let K=U.stencilWrite;a.setTest(K),K&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ae(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function jt(U){M!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),M=U)}function te(U){U!==x0?(st(s.CULL_FACE),U!==I&&(U===Tf?s.cullFace(s.BACK):U===y0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),I=U}function Dt(U){U!==L&&(F&&s.lineWidth(U),L=U)}function Ae(U,at,q){U?(st(s.POLYGON_OFFSET_FILL),(D!==at||N!==q)&&(s.polygonOffset(at,q),D=at,N=q)):Ct(s.POLYGON_OFFSET_FILL)}function Lt(U){U?st(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function C(U){U===void 0&&(U=s.TEXTURE0+H-1),et!==U&&(s.activeTexture(U),et=U)}function S(U,at,q){q===void 0&&(et===null?q=s.TEXTURE0+H-1:q=et);let K=lt[q];K===void 0&&(K={type:void 0,texture:void 0},lt[q]=K),(K.type!==U||K.texture!==at)&&(et!==q&&(s.activeTexture(q),et=q),s.bindTexture(U,at||ut[U]),K.type=U,K.texture=at)}function V(){let U=lt[et];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(U){mt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),mt.copy(U))}function yt(U){X.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),X.copy(U))}function ee(U,at){let q=c.get(at);q===void 0&&(q=new WeakMap,c.set(at,q));let K=q.get(U);K===void 0&&(K=s.getUniformBlockIndex(at,U.name),q.set(U,K))}function Xt(U,at){let K=c.get(at).get(U);l.get(at)!==K&&(s.uniformBlockBinding(at,K,U.__bindingPointIndex),l.set(at,K))}function we(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},et=null,lt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,P=null,E=null,T=new ht(0,0,0),R=0,b=!1,M=null,I=null,L=null,D=null,N=null,mt.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Ct,bindFramebuffer:It,drawBuffers:Yt,useProgram:Se,setBlending:B,setMaterial:_i,setFlipSided:jt,setCullFace:te,setLineWidth:Dt,setPolygonOffset:Ae,setScissorTest:Lt,activeTexture:C,bindTexture:S,unbindTexture:V,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:xt,texImage3D:Ut,updateUBOMapping:ee,uniformBlockBinding:Xt,texStorage2D:ne,texStorage3D:tt,texSubImage2D:$,texSubImage3D:wt,compressedTexSubImage2D:ct,compressedTexSubImage3D:gt,scissor:zt,viewport:yt,reset:we}}function Sd(s,t,e,i){let n=kv(i);switch(e){case Hd:return s*t;case Gd:return s*t;case Wd:return s*t*2;case Cu:return s*t/n.components*n.byteLength;case Pu:return s*t/n.components*n.byteLength;case Xd:return s*t*2/n.components*n.byteLength;case Iu:return s*t*2/n.components*n.byteLength;case Vd:return s*t*3/n.components*n.byteLength;case sn:return s*t*4/n.components*n.byteLength;case Lu:return s*t*4/n.components*n.byteLength;case Ma:case ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Sa:case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case lh:case hh:return Math.max(s,16)*Math.max(t,8)/4;case ah:case ch:return Math.max(s,8)*Math.max(t,8)/2;case uh:case fh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case dh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mh:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case gh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case xh:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yh:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _h:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case vh:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case wh:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ea:case Rh:case Ch:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qd:case Ph:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ih:case Lh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kv(s){switch(s){case Bn:case Od:return{byteLength:1,components:1};case vo:case Fd:case zi:return{byteLength:2,components:1};case Au:case Ru:return{byteLength:2,components:4};case zs:case Tu:case gn:return{byteLength:4,components:1};case kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Hv(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new j,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Ra("canvas")}function x(C,S,V){let Z=1,Q=Lt(C);if((Q.width>V||Q.height>V)&&(Z=V/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let $=Math.floor(Z*Q.width),wt=Math.floor(Z*Q.height);u===void 0&&(u=g($,wt));let ct=S?g($,wt):u;return ct.width=$,ct.height=wt,ct.getContext("2d").drawImage(C,0,0,$,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+wt+")."),ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(C,S,V,Z,Q=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=S;if(S===s.RED&&(V===s.FLOAT&&($=s.R32F),V===s.HALF_FLOAT&&($=s.R16F),V===s.UNSIGNED_BYTE&&($=s.R8)),S===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.R8UI),V===s.UNSIGNED_SHORT&&($=s.R16UI),V===s.UNSIGNED_INT&&($=s.R32UI),V===s.BYTE&&($=s.R8I),V===s.SHORT&&($=s.R16I),V===s.INT&&($=s.R32I)),S===s.RG&&(V===s.FLOAT&&($=s.RG32F),V===s.HALF_FLOAT&&($=s.RG16F),V===s.UNSIGNED_BYTE&&($=s.RG8)),S===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RG8UI),V===s.UNSIGNED_SHORT&&($=s.RG16UI),V===s.UNSIGNED_INT&&($=s.RG32UI),V===s.BYTE&&($=s.RG8I),V===s.SHORT&&($=s.RG16I),V===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RGB8UI),V===s.UNSIGNED_SHORT&&($=s.RGB16UI),V===s.UNSIGNED_INT&&($=s.RGB32UI),V===s.BYTE&&($=s.RGB8I),V===s.SHORT&&($=s.RGB16I),V===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RGBA8UI),V===s.UNSIGNED_SHORT&&($=s.RGBA16UI),V===s.UNSIGNED_INT&&($=s.RGBA32UI),V===s.BYTE&&($=s.RGBA8I),V===s.SHORT&&($=s.RGBA16I),V===s.INT&&($=s.RGBA32I)),S===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),S===s.RGBA){let wt=Q?cl:Qt.getTransfer(Z);V===s.FLOAT&&($=s.RGBA32F),V===s.HALF_FLOAT&&($=s.RGBA16F),V===s.UNSIGNED_BYTE&&($=wt===de?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(C,S){let V;return C?S===null||S===zs||S===Rr?V=s.DEPTH24_STENCIL8:S===gn?V=s.DEPTH32F_STENCIL8:S===vo&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===zs||S===Rr?V=s.DEPTH_COMPONENT24:S===gn?V=s.DEPTH_COMPONENT32F:S===vo&&(V=s.DEPTH_COMPONENT16),V}function P(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ni&&C.minFilter!==mn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function T(C){let S=C.target;S.removeEventListener("dispose",T),M(S)}function R(C){let S=i.get(C);if(S.__webglInit===void 0)return;let V=C.source,Z=d.get(V);if(Z){let Q=Z[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(C),Object.keys(Z).length===0&&d.delete(V)}i.remove(C)}function b(C){let S=i.get(C);s.deleteTexture(S.__webglTexture);let V=C.source,Z=d.get(V);delete Z[S.__cacheKey],o.memory.textures--}function M(C){let S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let Q=0;Q<S.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(S.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[Z]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=C.textures;for(let Z=0,Q=V.length;Z<Q;Z++){let $=i.get(V[Z]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(V[Z])}i.remove(C)}let I=0;function L(){I=0}function D(){let C=I;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),I+=1,C}function N(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function H(C,S){let V=i.get(C);if(C.isVideoTexture&&Dt(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,C,S);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+S)}function F(C,S){let V=i.get(C);if(C.version>0&&V.__version!==C.version){X(V,C,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+S)}function Y(C,S){let V=i.get(C);if(C.version>0&&V.__version!==C.version){X(V,C,S);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+S)}function k(C,S){let V=i.get(C);if(C.version>0&&V.__version!==C.version){J(V,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+S)}let et={[_o]:s.REPEAT,[Us]:s.CLAMP_TO_EDGE,[oh]:s.MIRRORED_REPEAT},lt={[Ni]:s.NEAREST,[H0]:s.NEAREST_MIPMAP_NEAREST,[Wo]:s.NEAREST_MIPMAP_LINEAR,[mn]:s.LINEAR,[pc]:s.LINEAR_MIPMAP_NEAREST,[Ns]:s.LINEAR_MIPMAP_LINEAR},_t={[X0]:s.NEVER,[J0]:s.ALWAYS,[q0]:s.LESS,[Yd]:s.LEQUAL,[Y0]:s.EQUAL,[K0]:s.GEQUAL,[$0]:s.GREATER,[Z0]:s.NOTEQUAL};function Wt(C,S){if(S.type===gn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===mn||S.magFilter===pc||S.magFilter===Wo||S.magFilter===Ns||S.minFilter===mn||S.minFilter===pc||S.minFilter===Wo||S.minFilter===Ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,et[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,et[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,et[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,lt[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,lt[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,_t[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ni||S.minFilter!==Wo&&S.minFilter!==Ns||S.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function mt(C,S){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let Z=S.source,Q=d.get(Z);Q===void 0&&(Q={},d.set(Z,Q));let $=N(S);if($!==C.__cacheKey){Q[$]===void 0&&(Q[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[$].usedTimes++;let wt=Q[C.__cacheKey];wt!==void 0&&(Q[C.__cacheKey].usedTimes--,wt.usedTimes===0&&b(S)),C.__cacheKey=$,C.__webglTexture=Q[$].texture}return V}function X(C,S,V){let Z=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=s.TEXTURE_3D);let Q=mt(C,S),$=S.source;e.bindTexture(Z,C.__webglTexture,s.TEXTURE0+V);let wt=i.get($);if($.version!==wt.__version||Q===!0){e.activeTexture(s.TEXTURE0+V);let ct=Qt.getPrimaries(Qt.workingColorSpace),gt=S.colorSpace===ns?null:Qt.getPrimaries(S.colorSpace),ne=S.colorSpace===ns||ct===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let tt=x(S.image,!1,n.maxTextureSize);tt=Ae(S,tt);let xt=r.convert(S.format,S.colorSpace),Ut=r.convert(S.type),zt=v(S.internalFormat,xt,Ut,S.colorSpace,S.isVideoTexture);Wt(Z,S);let yt,ee=S.mipmaps,Xt=S.isVideoTexture!==!0,we=wt.__version===void 0||Q===!0,U=$.dataReady,at=P(S,tt);if(S.isDepthTexture)zt=_(S.format===Cr,S.type),we&&(Xt?e.texStorage2D(s.TEXTURE_2D,1,zt,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,zt,tt.width,tt.height,0,xt,Ut,null));else if(S.isDataTexture)if(ee.length>0){Xt&&we&&e.texStorage2D(s.TEXTURE_2D,at,zt,ee[0].width,ee[0].height);for(let q=0,K=ee.length;q<K;q++)yt=ee[q],Xt?U&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,yt.width,yt.height,xt,Ut,yt.data):e.texImage2D(s.TEXTURE_2D,q,zt,yt.width,yt.height,0,xt,Ut,yt.data);S.generateMipmaps=!1}else Xt?(we&&e.texStorage2D(s.TEXTURE_2D,at,zt,tt.width,tt.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,xt,Ut,tt.data)):e.texImage2D(s.TEXTURE_2D,0,zt,tt.width,tt.height,0,xt,Ut,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&we&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,zt,ee[0].width,ee[0].height,tt.depth);for(let q=0,K=ee.length;q<K;q++)if(yt=ee[q],S.format!==sn)if(xt!==null)if(Xt){if(U)if(S.layerUpdates.size>0){let pt=Sd(yt.width,yt.height,S.format,S.type);for(let ft of S.layerUpdates){let Ht=yt.data.subarray(ft*pt/yt.data.BYTES_PER_ELEMENT,(ft+1)*pt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,ft,yt.width,yt.height,1,xt,Ht)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,yt.width,yt.height,tt.depth,xt,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,zt,yt.width,yt.height,tt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,yt.width,yt.height,tt.depth,xt,Ut,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,zt,yt.width,yt.height,tt.depth,0,xt,Ut,yt.data)}else{Xt&&we&&e.texStorage2D(s.TEXTURE_2D,at,zt,ee[0].width,ee[0].height);for(let q=0,K=ee.length;q<K;q++)yt=ee[q],S.format!==sn?xt!==null?Xt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,zt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?U&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,yt.width,yt.height,xt,Ut,yt.data):e.texImage2D(s.TEXTURE_2D,q,zt,yt.width,yt.height,0,xt,Ut,yt.data)}else if(S.isDataArrayTexture)if(Xt){if(we&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,zt,tt.width,tt.height,tt.depth),U)if(S.layerUpdates.size>0){let q=Sd(tt.width,tt.height,S.format,S.type);for(let K of S.layerUpdates){let pt=tt.data.subarray(K*q/tt.data.BYTES_PER_ELEMENT,(K+1)*q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,tt.width,tt.height,1,xt,Ut,pt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,xt,Ut,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,zt,tt.width,tt.height,tt.depth,0,xt,Ut,tt.data);else if(S.isData3DTexture)Xt?(we&&e.texStorage3D(s.TEXTURE_3D,at,zt,tt.width,tt.height,tt.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,xt,Ut,tt.data)):e.texImage3D(s.TEXTURE_3D,0,zt,tt.width,tt.height,tt.depth,0,xt,Ut,tt.data);else if(S.isFramebufferTexture){if(we)if(Xt)e.texStorage2D(s.TEXTURE_2D,at,zt,tt.width,tt.height);else{let q=tt.width,K=tt.height;for(let pt=0;pt<at;pt++)e.texImage2D(s.TEXTURE_2D,pt,zt,q,K,0,xt,Ut,null),q>>=1,K>>=1}}else if(ee.length>0){if(Xt&&we){let q=Lt(ee[0]);e.texStorage2D(s.TEXTURE_2D,at,zt,q.width,q.height)}for(let q=0,K=ee.length;q<K;q++)yt=ee[q],Xt?U&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,xt,Ut,yt):e.texImage2D(s.TEXTURE_2D,q,zt,xt,Ut,yt);S.generateMipmaps=!1}else if(Xt){if(we){let q=Lt(tt);e.texStorage2D(s.TEXTURE_2D,at,zt,q.width,q.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Ut,tt)}else e.texImage2D(s.TEXTURE_2D,0,zt,xt,Ut,tt);m(S)&&p(Z),wt.__version=$.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function J(C,S,V){if(S.image.length!==6)return;let Z=mt(C,S),Q=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+V);let $=i.get(Q);if(Q.version!==$.__version||Z===!0){e.activeTexture(s.TEXTURE0+V);let wt=Qt.getPrimaries(Qt.workingColorSpace),ct=S.colorSpace===ns?null:Qt.getPrimaries(S.colorSpace),gt=S.colorSpace===ns||wt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let ne=S.isCompressedTexture||S.image[0].isCompressedTexture,tt=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let K=0;K<6;K++)!ne&&!tt?xt[K]=x(S.image[K],!0,n.maxCubemapSize):xt[K]=tt?S.image[K].image:S.image[K],xt[K]=Ae(S,xt[K]);let Ut=xt[0],zt=r.convert(S.format,S.colorSpace),yt=r.convert(S.type),ee=v(S.internalFormat,zt,yt,S.colorSpace),Xt=S.isVideoTexture!==!0,we=$.__version===void 0||Z===!0,U=Q.dataReady,at=P(S,Ut);Wt(s.TEXTURE_CUBE_MAP,S);let q;if(ne){Xt&&we&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,ee,Ut.width,Ut.height);for(let K=0;K<6;K++){q=xt[K].mipmaps;for(let pt=0;pt<q.length;pt++){let ft=q[pt];S.format!==sn?zt!==null?Xt?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,ft.width,ft.height,zt,ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,ee,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,ft.width,ft.height,zt,yt,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,ee,ft.width,ft.height,0,zt,yt,ft.data)}}}else{if(q=S.mipmaps,Xt&&we){q.length>0&&at++;let K=Lt(xt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,ee,K.width,K.height)}for(let K=0;K<6;K++)if(tt){Xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,xt[K].width,xt[K].height,zt,yt,xt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ee,xt[K].width,xt[K].height,0,zt,yt,xt[K].data);for(let pt=0;pt<q.length;pt++){let Ht=q[pt].image[K].image;Xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,Ht.width,Ht.height,zt,yt,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,ee,Ht.width,Ht.height,0,zt,yt,Ht.data)}}else{Xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,zt,yt,xt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ee,zt,yt,xt[K]);for(let pt=0;pt<q.length;pt++){let ft=q[pt];Xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,zt,yt,ft.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,ee,zt,yt,ft.image[K])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),$.__version=Q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ut(C,S,V,Z,Q,$){let wt=r.convert(V.format,V.colorSpace),ct=r.convert(V.type),gt=v(V.internalFormat,wt,ct,V.colorSpace),ne=i.get(S),tt=i.get(V);if(tt.__renderTarget=S,!ne.__hasExternalTextures){let xt=Math.max(1,S.width>>$),Ut=Math.max(1,S.height>>$);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,$,gt,xt,Ut,S.depth,0,wt,ct,null):e.texImage2D(Q,$,gt,xt,Ut,0,wt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),te(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,tt.__webglTexture,0,jt(S)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,tt.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(C,S,V){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){let Z=S.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,$=_(S.stencilBuffer,Q),wt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=jt(S);te(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,$,S.width,S.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,$,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,$,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,C)}else{let Z=S.textures;for(let Q=0;Q<Z.length;Q++){let $=Z[Q],wt=r.convert($.format,$.colorSpace),ct=r.convert($.type),gt=v($.internalFormat,wt,ct,$.colorSpace),ne=jt(S);V&&te(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,gt,S.width,S.height):te(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,gt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,gt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let Q=Z.__webglTexture,$=jt(S);if(S.depthTexture.format===br)te(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Cr)te(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function It(C){let S=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=Z}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ct(S.__webglFramebuffer,C)}else if(V){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=s.createRenderbuffer(),st(S.__webglDepthbuffer[Z],C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),st(S.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Yt(C,S,V){let Z=i.get(C);S!==void 0&&ut(Z.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&It(C)}function Se(C){let S=C.texture,V=i.get(C),Z=i.get(S);C.addEventListener("dispose",T);let Q=C.textures,$=C.isWebGLCubeRenderTarget===!0,wt=Q.length>1;if(wt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=S.version,o.memory.textures++),$){V.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[ct]=[];for(let gt=0;gt<S.mipmaps.length;gt++)V.__webglFramebuffer[ct][gt]=s.createFramebuffer()}else V.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)V.__webglFramebuffer[ct]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(wt)for(let ct=0,gt=Q.length;ct<gt;ct++){let ne=i.get(Q[ct]);ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&te(C)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ct=0;ct<Q.length;ct++){let gt=Q[ct];V.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ct]);let ne=r.convert(gt.format,gt.colorSpace),tt=r.convert(gt.type),xt=v(gt.internalFormat,ne,tt,gt.colorSpace,C.isXRRenderTarget===!0),Ut=jt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut,xt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,V.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),st(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)ut(V.__webglFramebuffer[ct][gt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,gt);else ut(V.__webglFramebuffer[ct],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ct=0,gt=Q.length;ct<gt;ct++){let ne=Q[ct],tt=i.get(ne);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),Wt(s.TEXTURE_2D,ne),ut(V.__webglFramebuffer,C,ne,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),m(ne)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,Z.__webglTexture),Wt(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)ut(V.__webglFramebuffer[gt],C,S,s.COLOR_ATTACHMENT0,ct,gt);else ut(V.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,ct,0);m(S)&&p(ct),e.unbindTexture()}C.depthBuffer&&It(C)}function $t(C){let S=C.textures;for(let V=0,Z=S.length;V<Z;V++){let Q=S[V];if(m(Q)){let $=y(C),wt=i.get(Q).__webglTexture;e.bindTexture($,wt),p($),e.unbindTexture()}}}let Pe=[],B=[];function _i(C){if(C.samples>0){if(te(C)===!1){let S=C.textures,V=C.width,Z=C.height,Q=s.COLOR_BUFFER_BIT,$=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=i.get(C),ct=S.length>1;if(ct)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let ne=i.get(S[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ne,0)}s.blitFramebuffer(0,0,V,Z,0,0,V,Z,Q,s.NEAREST),l===!0&&(Pe.length=0,B.length=0,Pe.push(s.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Pe.push($),B.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let ne=i.get(S[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,ne,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function jt(C){return Math.min(n.maxSamples,C.samples)}function te(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Dt(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ae(C,S){let V=C.colorSpace,Z=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Br&&V!==ns&&(Qt.getTransfer(V)===de?(Z!==sn||Q!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=F,this.setTexture3D=Y,this.setTextureCube=k,this.rebindTextures=Yt,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=_i,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=te}function Vv(s,t){function e(i,n=ns){let r,o=Qt.getTransfer(n);if(i===Bn)return s.UNSIGNED_BYTE;if(i===Au)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ru)return s.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Od)return s.BYTE;if(i===Fd)return s.SHORT;if(i===vo)return s.UNSIGNED_SHORT;if(i===Tu)return s.INT;if(i===zs)return s.UNSIGNED_INT;if(i===gn)return s.FLOAT;if(i===zi)return s.HALF_FLOAT;if(i===Hd)return s.ALPHA;if(i===Vd)return s.RGB;if(i===sn)return s.RGBA;if(i===Gd)return s.LUMINANCE;if(i===Wd)return s.LUMINANCE_ALPHA;if(i===br)return s.DEPTH_COMPONENT;if(i===Cr)return s.DEPTH_STENCIL;if(i===Cu)return s.RED;if(i===Pu)return s.RED_INTEGER;if(i===Xd)return s.RG;if(i===Iu)return s.RG_INTEGER;if(i===Lu)return s.RGBA_INTEGER;if(i===Ma||i===ba||i===Sa||i===wa)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ah||i===lh||i===ch||i===hh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ah)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uh||i===fh||i===dh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uh||i===fh)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ph||i===mh||i===gh||i===xh||i===yh||i===_h||i===vh||i===Mh||i===bh||i===Sh||i===wh||i===Eh||i===Th||i===Ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ph)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_h)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ah)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ea||i===Rh||i===Ch)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ea)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qd||i===Ph||i===Ih||i===Lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ea)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function Yv(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Kd(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ai&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ai&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,Ps.copy(_),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),m.envMapRotation.value.setFromMatrix4(qv.makeRotationFromEuler(Ps)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ai&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function $v(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=n[y.id];_===void 0&&(g(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",m));let P=v.program;i.updateUBOMapping(y,P);let E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){let v=u();y.__bindingPointIndex=v;let _=s.createBuffer(),P=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,P,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=n[y.id],_=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,T=_.length;E<T;E++){let R=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,M=R.length;b<M;b++){let I=R[b];if(f(I,E,b,P)===!0){let L=I.__offset,D=Array.isArray(I.value)?I.value:[I.value],N=0;for(let H=0;H<D.length;H++){let F=D[H],Y=x(F);typeof F=="number"||typeof F=="boolean"?(I.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,L+N,I.__data)):F.isMatrix3?(I.__data[0]=F.elements[0],I.__data[1]=F.elements[1],I.__data[2]=F.elements[2],I.__data[3]=0,I.__data[4]=F.elements[3],I.__data[5]=F.elements[4],I.__data[6]=F.elements[5],I.__data[7]=0,I.__data[8]=F.elements[6],I.__data[9]=F.elements[7],I.__data[10]=F.elements[8],I.__data[11]=0):(F.toArray(I.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,_,P){let E=y.value,T=v+"_"+_;if(P[T]===void 0)return typeof E=="number"||typeof E=="boolean"?P[T]=E:P[T]=E.clone(),!0;{let R=P[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return P[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(y){let v=y.uniforms,_=0,P=16;for(let T=0,R=v.length;T<R;T++){let b=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,I=b.length;M<I;M++){let L=b[M],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,H=D.length;N<H;N++){let F=D[N],Y=x(F),k=_%P,et=k%Y.boundary,lt=k+et;_+=et,lt!==0&&P-lt<Y.storage&&(_+=P-lt),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=Y.storage}}}let E=_%P;return E>0&&(_+=P-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(n[v.id]),delete n[v.id],delete r[v.id]}function p(){for(let y in n)s.deleteBuffer(n[y]);o=[],n={},r={}}return{bind:l,update:c,dispose:p}}function da(s,t,e,i,n,r){xr.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(lo.x=r*xr.x-n*xr.y,lo.y=n*xr.x+r*xr.y):lo.copy(xr),s.copy(t),s.x+=lo.x,s.y+=lo.y,s.applyMatrix4(ip)}function Cd(s,t,e,i,n,r,o){let a=tu.distanceSqToPoint(s);if(a<e){let l=new A;tu.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function Uu(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}function Pd(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function Kv(s,t){let e=1-s;return e*e*t}function Jv(s,t){return 2*(1-s)*s*t}function Qv(s,t){return s*s*t}function go(s,t,e,i){return Kv(s,t)+Jv(s,e)+Qv(s,i)}function jv(s,t){let e=1-s;return e*e*e*t}function tM(s,t){let e=1-s;return 3*e*e*s*t}function eM(s,t){return 3*(1-s)*s*s*t}function iM(s,t){return s*s*s*t}function xo(s,t,e,i,n){return jv(s,t)+tM(s,e)+eM(s,i)+iM(s,n)}function np(s,t,e,i,n){let r,o;if(n===_M(s,t,e,i)>0)for(r=t;r<e;r+=i)o=Id(r,s[r],s[r+1],o);else for(r=e-i;r>=t;r-=i)o=Id(r,s[r],s[r+1],o);return o&&ul(o,o.next)&&(Po(o),o=o.next),o}function Fs(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(ul(e,e.next)||De(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ro(s,t,e,i,n,r,o){if(!s)return;!o&&r&&dM(s,i,n,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?rM(s,i,n,r):sM(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Po(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=oM(Fs(s),t,e),Ro(s,t,e,i,n,r,2)):o===2&&aM(s,t,e,i,n,r):Ro(Fs(s),t,e,i,n,r,1);break}}}function sM(s){let t=s.prev,e=s,i=s.next;if(De(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=n<r?n<o?n:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=n>r?n>o?n:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&vr(n,a,r,l,o,c,g.x,g.y)&&De(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rM(s,t,e,i){let n=s.prev,r=s,o=s.next;if(De(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=au(f,g,t,e,i),y=au(x,m,t,e,i),v=s.prevZ,_=s.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==o&&vr(a,h,l,u,c,d,v.x,v.y)&&De(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==n&&_!==o&&vr(a,h,l,u,c,d,_.x,_.y)&&De(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==o&&vr(a,h,l,u,c,d,v.x,v.y)&&De(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==n&&_!==o&&vr(a,h,l,u,c,d,_.x,_.y)&&De(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function oM(s,t,e){let i=s;do{let n=i.prev,r=i.next.next;!ul(n,r)&&sp(n,i,i.next,r)&&Co(n,r)&&Co(r,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Po(i),Po(i.next),i=s=r),i=i.next}while(i!==s);return Fs(i)}function aM(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gM(o,a)){let l=rp(o,a);o=Fs(o,o.next),l=Fs(l,l.next),Ro(o,t,e,i,n,r,0),Ro(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function lM(s,t,e,i){let n=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,c=np(s,a,l,i,!1),c===c.next&&(c.steiner=!0),n.push(mM(c));for(n.sort(cM),r=0;r<n.length;r++)e=hM(n[r],e);return e}function cM(s,t){return s.x-t.x}function hM(s,t){let e=uM(s,t);if(!e)return t;let i=rp(e,s);return Fs(i,i.next),Fs(e,e.next)}function uM(s,t){let e=t,i=-1/0,n,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,n=e.x<e.next.x?e:e.next,d===r))return n}e=e.next}while(e!==t);if(!n)return null;let a=n,l=n.x,c=n.y,h=1/0,u;e=n;do r>=e.x&&e.x>=l&&r!==e.x&&vr(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Co(e,s)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&fM(n,e)))&&(n=e,h=u)),e=e.next;while(e!==a);return n}function fM(s,t){return De(s.prev,s,t.prev)<0&&De(t.next,s,s.next)<0}function dM(s,t,e,i){let n=s;do n.z===0&&(n.z=au(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,pM(n)}function pM(s){let t,e,i,n,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,a--):(n=i,i=i.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;e=i}r.nextZ=null,c*=2}while(o>1);return s}function au(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function mM(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function vr(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function gM(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!xM(s,t)&&(Co(s,t)&&Co(t,s)&&yM(s,t)&&(De(s.prev,s,t.prev)||De(s,t.prev,t))||ul(s,t)&&De(s.prev,s,s.next)>0&&De(t.prev,t,t.next)>0)}function De(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ul(s,t){return s.x===t.x&&s.y===t.y}function sp(s,t,e,i){let n=_a(De(s,t,e)),r=_a(De(s,t,i)),o=_a(De(e,i,s)),a=_a(De(e,i,t));return!!(n!==r&&o!==a||n===0&&ya(s,e,t)||r===0&&ya(s,i,t)||o===0&&ya(e,s,i)||a===0&&ya(e,t,i))}function ya(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function _a(s){return s>0?1:s<0?-1:0}function xM(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&sp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Co(s,t){return De(s.prev,s,s.next)<0?De(s,t,s.next)>=0&&De(s,s.prev,t)>=0:De(s,t,s.prev)<0||De(s,s.next,t)<0}function yM(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function rp(s,t){let e=new lu(s.i,s.x,s.y),i=new lu(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Id(s,t,e,i){let n=new lu(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Po(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function lu(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _M(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}function Ld(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Dd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function vM(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}function va(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function MM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function zd(){return performance.now()}var x0,Tf,y0,rl,_0,Ln,os,ai,oi,xn,Mr,as,Af,Rf,v0,Ls,M0,b0,S0,w0,E0,T0,A0,R0,Zc,Kc,C0,P0,I0,L0,D0,U0,N0,z0,B0,Jc,Qc,jc,Er,th,eh,ih,nh,ol,O0,F0,rs,Mu,bu,Su,Io,k0,wu,Eu,Bd,Tr,Ar,sh,rh,al,_o,Us,oh,Ni,H0,Wo,mn,pc,Ns,Bn,Od,Fd,vo,Tu,zs,gn,zi,Au,Ru,Rr,kd,Hd,Vd,sn,Gd,Wd,br,Cr,Cu,Pu,Xd,Iu,Lu,Ma,ba,Sa,wa,ah,lh,ch,hh,uh,fh,dh,ph,mh,gh,xh,yh,_h,vh,Mh,bh,Sh,wh,Eh,Th,Ah,Ea,Rh,Ch,qd,Ph,Ih,Lh,Ta,Dh,mc,Cf,Pf,If,V0,G0,ll,W0,ns,Ke,Br,cl,de,tr,Lf,X0,q0,Y0,Yd,$0,Z0,K0,J0,Uh,Df,Un,Aa,ls,pi,gc,Nh,j,Gt,yc,Uf,Qt,Nf,zf,Bf,Of,Ff,er,zh,ng,Ca,sg,Ei,Fe,Bh,ci,Pa,Oh,gi,A,vc,kf,On,An,tn,Xo,ir,nr,sr,Jn,Qn,Es,no,qo,Yo,Ts,rg,so,bc,cs,Rn,Sc,$o,jn,wc,Zo,Ec,Ia,le,rr,en,og,ag,ts,Ko,Di,Hf,Vf,Je,La,lg,Gf,or,Cn,Jo,ro,cg,hg,Wf,Xf,qf,Yf,ug,ar,Tc,hi,nn,Pn,Ac,In,lr,cr,$f,Rc,Cc,Pc,Ic,Lc,Dc,ss,Zd,es,Qo,ht,mi,fg,rn,Pt,Ze,jo,be,Da,Ua,Nt,dg,Gi,Nc,hr,Ui,oo,ri,_e,Zf,As,ta,Kf,ea,ia,na,zc,sa,Jf,ra,nt,Rt,fs,gg,xg,Ue,Na,is,Qf,jf,bi,ur,fr,Fh,za,kh,Bc,yg,_g,Dn,Rs,aa,Mo,ge,Mg,bg,Sg,wg,Eg,Tg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ug,Ng,zg,Bg,Og,Fg,kg,Hg,Vg,Gg,Wg,Xg,qg,Yg,$g,Zg,Kg,Jg,Qg,jg,tx,ex,ix,nx,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,yx,_x,vx,Mx,bx,Sx,wx,Ex,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Ux,Nx,zx,Bx,Ox,Fx,kx,Hx,Vx,Gx,Wx,Xx,qx,Yx,$x,Zx,Kx,Jx,Qx,jx,ty,ey,iy,ny,sy,ry,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,xy,yy,_y,vy,My,by,Sy,wy,Ey,Ty,Ay,Ry,Cy,Py,Iy,Ly,Dy,Uy,Ny,zy,By,Oy,Fy,ky,Hy,Vy,Gy,Wy,Xy,qy,Yy,$y,Zy,Ky,Jy,Qy,jy,qt,rt,dn,la,Cs,t_,Ir,_r,td,Ds,Oc,ed,Fc,kc,Hc,Vc,Is,dr,id,Ba,Oa,Qd,od,jd,tp,ep,ad,ld,cd,hd,ud,Hh,Vh,Gh,Gc,wr,nv,sv,pd,ha,dv,pv,gv,wv,Xh,qh,Iv,Yh,$h,Nv,zv,Ov,Zh,oe,Gv,mo,Wv,Xv,Kh,Jh,Ps,qv,Fa,ka,Ha,Va,vi,bo,Bs,pr,ao,mr,gr,xr,lo,ip,ua,co,fa,wd,Wc,Ed,Lr,Qh,So,yr,Td,pa,Ad,Zv,ho,uo,Os,jh,Rd,tu,ma,ga,Ga,hs,Wi,wo,eu,xa,Xc,qc,Yc,Eo,Wa,iu,Xa,nu,qa,Ya,$a,su,ru,To,ou,Dr,Ti,ve,Ai,Za,Ao,nM,yo,us,Ka,Ja,Qa,ii,Fn,ja,tl,Ri,Ur,St,Nr,cu,hu,uu,on,ks,fu,du,pu,el,Hs,mu,gu,bM,xu,il,nl,$c,Ud,Nd,yu,_u,sl,zr,Nu,SM,zu,wM,EM,TM,AM,RM,CM,PM,vu,Ie,k1,ce=Tt(()=>{x0=0,Tf=1,y0=2,rl=1,_0=2,Ln=3,os=0,ai=1,oi=2,xn=0,Mr=1,as=2,Af=3,Rf=4,v0=5,Ls=100,M0=101,b0=102,S0=103,w0=104,E0=200,T0=201,A0=202,R0=203,Zc=204,Kc=205,C0=206,P0=207,I0=208,L0=209,D0=210,U0=211,N0=212,z0=213,B0=214,Jc=0,Qc=1,jc=2,Er=3,th=4,eh=5,ih=6,nh=7,ol=0,O0=1,F0=2,rs=0,Mu=1,bu=2,Su=3,Io=4,k0=5,wu=6,Eu=7,Bd=300,Tr=301,Ar=302,sh=303,rh=304,al=306,_o=1e3,Us=1001,oh=1002,Ni=1003,H0=1004,Wo=1005,mn=1006,pc=1007,Ns=1008,Bn=1009,Od=1010,Fd=1011,vo=1012,Tu=1013,zs=1014,gn=1015,zi=1016,Au=1017,Ru=1018,Rr=1020,kd=35902,Hd=1021,Vd=1022,sn=1023,Gd=1024,Wd=1025,br=1026,Cr=1027,Cu=1028,Pu=1029,Xd=1030,Iu=1031,Lu=1033,Ma=33776,ba=33777,Sa=33778,wa=33779,ah=35840,lh=35841,ch=35842,hh=35843,uh=36196,fh=37492,dh=37496,ph=37808,mh=37809,gh=37810,xh=37811,yh=37812,_h=37813,vh=37814,Mh=37815,bh=37816,Sh=37817,wh=37818,Eh=37819,Th=37820,Ah=37821,Ea=36492,Rh=36494,Ch=36495,qd=36283,Ph=36284,Ih=36285,Lh=36286,Ta=2300,Dh=2301,mc=2302,Cf=2400,Pf=2401,If=2402,V0=3200,G0=3201,ll=0,W0=1,ns="",Ke="srgb",Br="srgb-linear",cl="linear",de="srgb",tr=7680,Lf=519,X0=512,q0=513,Y0=514,Yd=515,$0=516,Z0=517,K0=518,J0=519,Uh=35044,Df="300 es",Un=2e3,Aa=2001,ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gc=Math.PI/180,Nh=180/Math.PI;j=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(li(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class s{constructor(t,e,i,n,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=n[0],m=n[3],p=n[6],y=n[1],v=n[4],_=n[7],P=n[2],E=n[5],T=n[8];return r[0]=o*x+a*y+l*P,r[3]=o*m+a*v+l*E,r[6]=o*p+a*_+l*T,r[1]=c*x+h*y+u*P,r[4]=c*m+h*v+u*E,r[7]=c*p+h*_+u*T,r[2]=d*x+f*y+g*P,r[5]=d*m+f*v+g*E,r[8]=d*p+f*_+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yc.makeScale(t,e)),this}rotate(t){return this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yc=new Gt;Uf={};Qt={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?cl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};Nf=[.64,.33,.3,.6,.15,.06],zf=[.2126,.7152,.0722],Bf=[.3127,.329],Of=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[Br]:{primaries:Nf,whitePoint:Bf,transfer:cl,toXYZ:Of,fromXYZ:Ff,luminanceCoefficients:zf,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:Nf,whitePoint:Bf,transfer:de,toXYZ:Of,fromXYZ:Ff,luminanceCoefficients:zf,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}});zh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{er===void 0&&(er=Ra("canvas")),er.width=t.width,er.height=t.height;let i=er.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=er}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ra("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=zn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zn(e[i]/255)*255):e[i]=zn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ng=0,Ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Nn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(_c(n[o].image)):r.push(_c(n[o]))}else r=_c(n);i.url=r}return e||(t.images[this.uuid]=i),i}};sg=0,Ei=class s extends ls{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Us,n=Us,r=mn,o=Ns,a=sn,l=Bn,c=s.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Nn(),this.name="",this.source=new Ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _o:t.x=t.x-Math.floor(t.x);break;case Us:t.x=t.x<0?0:1;break;case oh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _o:t.y=t.y-Math.floor(t.y);break;case Us:t.y=t.y<0?0:1;break;case oh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ei.DEFAULT_IMAGE=null;Ei.DEFAULT_MAPPING=Bd;Ei.DEFAULT_ANISOTROPY=1;Fe=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(f+1)/2,P=(p+1)/2,E=(h+d)/4,T=(u+x)/4,R=(g+m)/4;return v>_&&v>P?v<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(v),n=E/i,r=T/i):_>P?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=E/n,r=R/n):P<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(P),i=T/r,n=R/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bh=class extends ls{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ei(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Bh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Pa=class extends Ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Oh=class extends Ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let P=Math.sqrt(v),E=Math.atan2(P,p*y);m=Math.sin(m*E)/P,a=Math.sin(a*E)/P}let _=a*y;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(li(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vc.copy(this).projectOnVector(t),this.sub(vc)}reflect(t){return this.sub(vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(li(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new A,kf=new gi,On=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,tn):tn.fromBufferAttribute(r,o),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xo.copy(i.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(no),qo.subVectors(this.max,no),ir.subVectors(t.a,no),nr.subVectors(t.b,no),sr.subVectors(t.c,no),Jn.subVectors(nr,ir),Qn.subVectors(sr,nr),Es.subVectors(ir,sr);let e=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-Es.z,Es.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,Es.z,0,-Es.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-Es.y,Es.x,0];return!Mc(e,ir,nr,sr,qo)||(e=[1,0,0,0,1,0,0,0,1],!Mc(e,ir,nr,sr,qo))?!1:(Yo.crossVectors(Jn,Qn),e=[Yo.x,Yo.y,Yo.z],Mc(e,ir,nr,sr,qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},An=[new A,new A,new A,new A,new A,new A,new A,new A],tn=new A,Xo=new On,ir=new A,nr=new A,sr=new A,Jn=new A,Qn=new A,Es=new A,no=new A,qo=new A,Yo=new A,Ts=new A;rg=new On,so=new A,bc=new A,cs=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):rg.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let e=so.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(so,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(bc)),this.expandByPoint(so.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rn=new A,Sc=new A,$o=new A,jn=new A,wc=new A,Zo=new A,Ec=new A,Ia=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Sc.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Sc);let r=t.distanceTo(e)*.5,o=-this.direction.dot($o),a=jn.dot(this.direction),l=-jn.dot($o),c=jn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Sc).addScaledVector($o,d),f}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);let i=Rn.dot(this.direction),n=Rn.dot(Rn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,i,n,r){wc.subVectors(e,t),Zo.subVectors(i,t),Ec.crossVectors(wc,Zo);let o=this.direction.dot(Ec),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let l=a*this.direction.dot(Zo.crossVectors(jn,Zo));if(l<0)return null;let c=a*this.direction.dot(wc.cross(jn));if(c<0||l+c>o)return null;let h=-a*jn.dot(Ec);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class s{constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(og,t,ag)}lookAt(t,e,i){let n=this.elements;return Di.subVectors(t,e),Di.lengthSq()===0&&(Di.z=1),Di.normalize(),ts.crossVectors(i,Di),ts.lengthSq()===0&&(Math.abs(i.z)===1?Di.x+=1e-4:Di.z+=1e-4,Di.normalize(),ts.crossVectors(i,Di)),ts.normalize(),Ko.crossVectors(Di,ts),n[0]=ts.x,n[4]=Ko.x,n[8]=Di.x,n[1]=ts.y,n[5]=Ko.y,n[9]=Di.y,n[2]=ts.z,n[6]=Ko.z,n[10]=Di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],v=i[7],_=i[11],P=i[15],E=n[0],T=n[4],R=n[8],b=n[12],M=n[1],I=n[5],L=n[9],D=n[13],N=n[2],H=n[6],F=n[10],Y=n[14],k=n[3],et=n[7],lt=n[11],_t=n[15];return r[0]=o*E+a*M+l*N+c*k,r[4]=o*T+a*I+l*H+c*et,r[8]=o*R+a*L+l*F+c*lt,r[12]=o*b+a*D+l*Y+c*_t,r[1]=h*E+u*M+d*N+f*k,r[5]=h*T+u*I+d*H+f*et,r[9]=h*R+u*L+d*F+f*lt,r[13]=h*b+u*D+d*Y+f*_t,r[2]=g*E+x*M+m*N+p*k,r[6]=g*T+x*I+m*H+p*et,r[10]=g*R+x*L+m*F+p*lt,r[14]=g*b+x*D+m*Y+p*_t,r[3]=y*E+v*M+_*N+P*k,r[7]=y*T+v*I+_*H+P*et,r[11]=y*R+v*L+_*F+P*lt,r[15]=y*b+v*D+_*Y+P*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-n*c*u-r*a*d+i*c*d+n*a*f-i*l*f)+x*(+e*l*f-e*c*d+r*o*d-n*o*f+n*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,P=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,E=e*y+i*v+n*_+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=y*T,t[1]=(x*d*r-u*m*r-x*n*f+i*m*f+u*n*p-i*d*p)*T,t[2]=(a*m*r-x*l*r+x*n*c-i*m*c-a*n*p+i*l*p)*T,t[3]=(u*l*r-a*d*r-u*n*c+i*d*c+a*n*f-i*l*f)*T,t[4]=v*T,t[5]=(h*m*r-g*d*r+g*n*f-e*m*f-h*n*p+e*d*p)*T,t[6]=(g*l*r-o*m*r-g*n*c+e*m*c+o*n*p-e*l*p)*T,t[7]=(o*d*r-h*l*r+h*n*c-e*d*c-o*n*f+e*l*f)*T,t[8]=_*T,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*T,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*T,t[12]=P*T,t[13]=(h*x*n-g*u*n+g*i*d-e*x*d-h*i*m+e*u*m)*T,t[14]=(g*a*n-o*x*n-g*i*l+e*x*l+o*i*m-e*a*m)*T,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*T,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=l*c,v=l*h,_=l*u,P=i.x,E=i.y,T=i.z;return n[0]=(1-(x+p))*P,n[1]=(f+_)*P,n[2]=(g-v)*P,n[3]=0,n[4]=(f-_)*E,n[5]=(1-(d+p))*E,n[6]=(m+y)*E,n[7]=0,n[8]=(g+v)*T,n[9]=(m-y)*T,n[10]=(1-(d+x))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=rr.set(n[0],n[1],n[2]).length(),o=rr.set(n[4],n[5],n[6]).length(),a=rr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],en.copy(this);let c=1/r,h=1/o,u=1/a;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,e.setFromRotationMatrix(en),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Un){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),f,g;if(a===Un)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Aa)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Un){let l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-r),d=(e+t)*c,f=(i+n)*h,g,x;if(a===Un)g=(o+r)*u,x=-2*u;else if(a===Aa)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},rr=new A,en=new le,og=new A(0,0,0),ag=new A(1,1,1),ts=new A,Ko=new A,Di=new A,Hf=new le,Vf=new gi,Je=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(li(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-li(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(li(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-li(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(li(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-li(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";La=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lg=0,Gf=new A,or=new gi,Cn=new le,Jo=new A,ro=new A,cg=new A,hg=new gi,Wf=new A(1,0,0),Xf=new A(0,1,0),qf=new A(0,0,1),Yf={type:"added"},ug={type:"removed"},ar={type:"childadded",child:null},Tc={type:"childremoved",child:null},hi=class s extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new A,e=new Je,i=new gi,n=new A(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new le},normalMatrix:{value:new Gt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(Wf,t)}rotateY(t){return this.rotateOnAxis(Xf,t)}rotateZ(t){return this.rotateOnAxis(qf,t)}translateOnAxis(t,e){return Gf.copy(t).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wf,t)}translateY(t){return this.translateOnAxis(Xf,t)}translateZ(t){return this.translateOnAxis(qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Jo.copy(t):Jo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(ro,Jo,this.up):Cn.lookAt(Jo,ro,this.up),this.quaternion.setFromRotationMatrix(Cn),n&&(Cn.extractRotation(n.matrixWorld),or.setFromRotationMatrix(Cn),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yf),ar.child=t,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ug),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yf),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,cg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};hi.DEFAULT_UP=new A(0,1,0);hi.DEFAULT_MATRIX_AUTO_UPDATE=!0;hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;nn=new A,Pn=new A,Ac=new A,In=new A,lr=new A,cr=new A,$f=new A,Rc=new A,Cc=new A,Pc=new A,Ic=new Fe,Lc=new Fe,Dc=new Fe,ss=class s{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),nn.subVectors(t,e),n.cross(nn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){nn.subVectors(n,e),Pn.subVectors(i,e),Ac.subVectors(t,e);let o=nn.dot(nn),a=nn.dot(Pn),l=nn.dot(Ac),c=Pn.dot(Pn),h=Pn.dot(Ac),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(o,In.y),l.addScaledVector(a,In.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,i),Dc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Ic,r.x),o.addScaledVector(Lc,r.y),o.addScaledVector(Dc,r.z),o}static isFrontFacing(t,e,i,n){return nn.subVectors(i,e),Pn.subVectors(t,e),nn.cross(Pn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),nn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;lr.subVectors(n,i),cr.subVectors(r,i),Rc.subVectors(t,i);let l=lr.dot(Rc),c=cr.dot(Rc);if(l<=0&&c<=0)return e.copy(i);Cc.subVectors(t,n);let h=lr.dot(Cc),u=cr.dot(Cc);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(lr,o);Pc.subVectors(t,r);let f=lr.dot(Pc),g=cr.dot(Pc);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(cr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return $f.subVectors(r,n),a=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector($f,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Qo={h:0,s:0,l:0};ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Qt.workingColorSpace){if(t=Q0(t,1),e=li(e,0,1),i=li(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Uc(o,r,t+1/3),this.g=Uc(o,r,t),this.b=Uc(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,n),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let i=Zd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Qt.fromWorkingColorSpace(mi.copy(this),t),Math.round(li(mi.r*255,0,255))*65536+Math.round(li(mi.g*255,0,255))*256+Math.round(li(mi.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(mi.copy(this),e);let i=mi.r,n=mi.g,r=mi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(mi.copy(this),e),t.r=mi.r,t.g=mi.g,t.b=mi.b,t}getStyle(t=Ke){Qt.fromWorkingColorSpace(mi.copy(this),t);let e=mi.r,i=mi.g,n=mi.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(Qo);let i=xc(es.h,Qo.h,e),n=xc(es.s,Qo.s,e),r=xc(es.l,Qo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new ht;ht.NAMES=Zd;fg=0,rn=class extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Nn(),this.name="",this.blending=Mr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Kc,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(i.blending=this.blending),this.side!==os&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zc&&(i.blendSrc=this.blendSrc),this.blendDst!==Kc&&(i.blendDst=this.blendDst),this.blendEquation!==Ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pt=class extends rn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ze=new A,jo=new j,be=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Uh,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),n=ye(n,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uh&&(t.usage=this.usage),t}},Da=class extends be{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Ua=class extends be{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Nt=class extends be{constructor(t,e,i){super(new Float32Array(t),e,i)}},dg=0,Gi=new le,Nc=new hi,hr=new A,Ui=new On,oo=new On,ri=new A,_e=class s extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?Ua:Da)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,i){return Gi.makeTranslation(t,e,i),this.applyMatrix4(Gi),this}scale(t,e,i){return Gi.makeScale(t,e,i),this.applyMatrix4(Gi),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{for(let i=0,n=e.count;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ui.setFromBufferAttribute(r),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(ri.addVectors(Ui.min,oo.min),Ui.expandByPoint(ri),ri.addVectors(Ui.max,oo.max),Ui.expandByPoint(ri)):(Ui.expandByPoint(oo.min),Ui.expandByPoint(oo.max))}Ui.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)ri.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ri));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ri.fromBufferAttribute(a,c),l&&(hr.fromBufferAttribute(t,c),ri.add(hr)),n=Math.max(n,i.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new A,l[R]=new A;let c=new A,h=new A,u=new A,d=new j,f=new j,g=new j,x=new A,m=new A;function p(R,b,M){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[R].add(x),a[b].add(x),a[M].add(x),l[R].add(m),l[b].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,b=y.length;R<b;++R){let M=y[R],I=M.start,L=M.count;for(let D=I,N=I+L;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new A,_=new A,P=new A,E=new A;function T(R){P.fromBufferAttribute(n,R),E.copy(P);let b=a[R];v.copy(b),v.sub(P.multiplyScalar(P.dot(b))).normalize(),_.crossVectors(E,b);let I=_.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,b=y.length;R<b;++R){let M=y[R],I=M.start,L=M.count;for(let D=I,N=I+L;D<N;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new be(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zf=new le,As=new Ia,ta=new cs,Kf=new A,ea=new A,ia=new A,na=new A,zc=new A,sa=new A,Jf=new A,ra=new A,nt=class extends hi{constructor(t=new _e,e=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(zc.fromBufferAttribute(u,t),o?sa.addScaledVector(zc,h):sa.addScaledVector(zc.sub(e),h))}e.add(sa)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(ta.containsPoint(As.origin)===!1&&(As.intersectSphere(ta,Kf)===null||As.origin.distanceToSquared(Kf)>(t.far-t.near)**2))&&(Zf.copy(r).invert(),As.copy(t.ray).applyMatrix4(Zf),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,P=v;_<P;_+=3){let E=a.getX(_),T=a.getX(_+1),R=a.getX(_+2);n=oa(this,p,t,i,c,h,u,E,T,R),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);n=oa(this,o,t,i,c,h,u,y,v,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,P=v;_<P;_+=3){let E=_,T=_+1,R=_+2;n=oa(this,p,t,i,c,h,u,E,T,R),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;n=oa(this,o,t,i,c,h,u,y,v,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};Rt=class s extends _e{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function g(x,m,p,y,v,_,P,E,T,R,b){let M=_/T,I=P/R,L=_/2,D=P/2,N=E/2,H=T+1,F=R+1,Y=0,k=0,et=new A;for(let lt=0;lt<F;lt++){let _t=lt*I-D;for(let Wt=0;Wt<H;Wt++){let mt=Wt*M-L;et[x]=mt*y,et[m]=_t*v,et[p]=N,c.push(et.x,et.y,et.z),et[x]=0,et[m]=0,et[p]=E>0?1:-1,h.push(et.x,et.y,et.z),u.push(Wt/T),u.push(1-lt/R),Y+=1}}for(let lt=0;lt<R;lt++)for(let _t=0;_t<T;_t++){let Wt=d+_t+H*lt,mt=d+_t+H*(lt+1),X=d+(_t+1)+H*(lt+1),J=d+(_t+1)+H*lt;l.push(Wt,mt,J),l.push(mt,X,J),k+=6}a.addGroup(f,k,b),f+=k,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};fs={clone:Pr,merge:Mi},gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends rn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Na=class extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Un}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new A,Qf=new j,jf=new j,bi=class extends Na{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nh*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Qf,jf),e.subVectors(jf,Qf)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ur=-90,fr=1,Fh=class extends hi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new bi(ur,fr,t,e);n.layers=this.layers,this.add(n);let r=new bi(ur,fr,t,e);r.layers=this.layers,this.add(r);let o=new bi(ur,fr,t,e);o.layers=this.layers,this.add(o);let a=new bi(ur,fr,t,e);a.layers=this.layers,this.add(a);let l=new bi(ur,fr,t,e);l.layers=this.layers,this.add(l);let c=new bi(ur,fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Un)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},za=class extends Ei{constructor(t,e,i,n,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Tr,super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kh=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new za(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Rt(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:xn});r.uniforms.tEquirect.value=e;let o=new nt(n,r),a=e.minFilter;return e.minFilter===Ns&&(e.minFilter=mn),new Fh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},Bc=new A,yg=new A,_g=new Gt,Dn=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Bc.subVectors(i,e).cross(yg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bc),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_g.getNormalMatrix(t),n=this.coplanarPoint(Bc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new cs,aa=new A,Mo=class{constructor(t=new Dn,e=new Dn,i=new Dn,n=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Un){let i=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],x=n[10],m=n[11],p=n[12],y=n[13],v=n[14],_=n[15];if(i[0].setComponents(l-r,d-c,m-f,_-p).normalize(),i[1].setComponents(l+r,d+c,m+f,_+p).normalize(),i[2].setComponents(l+o,d+h,m+g,_+y).normalize(),i[3].setComponents(l-o,d-h,m-g,_-y).normalize(),i[4].setComponents(l-a,d-u,m-x,_-v).normalize(),e===Un)i[5].setComponents(l+a,d+u,m+x,_+v).normalize();else if(e===Aa)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){return Rs.center.set(0,0,0),Rs.radius=.7071067811865476,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(aa.x=n.normal.x>0?t.max.x:t.min.x,aa.y=n.normal.y>0?t.max.y:t.min.y,aa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ge=class s extends _e{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let v=0;v<c;v++){let _=v*u-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,_=y+c*(p+1),P=y+1+c*(p+1),E=y+1+c*p;f.push(v,_,E),f.push(_,P,E)}this.setIndex(f),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,Sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Ng=`#ifdef USE_BUMPMAP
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,Xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qg=`vec3 transformedNormal = objectNormal;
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
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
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
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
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
#endif`,_x=`struct PhysicalMaterial {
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
}`,vx=`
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Px=`#if defined( USE_POINTS_UV )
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
#endif`,Ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ux=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`#ifdef USE_MORPHTARGETS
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
#endif`,Bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gx=`#ifdef USE_NORMALMAP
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
#endif`,Wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ry=`float getShadowMask() {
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
}`,oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,My=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`#include <common>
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
}`,Ay=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ry=`#define DISTANCE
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
}`,Cy=`#define DISTANCE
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`uniform float scale;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Ny=`uniform vec3 diffuse;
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
}`,zy=`#define LAMBERT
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
}`,By=`#define LAMBERT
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
}`,Oy=`#define MATCAP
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
}`,Fy=`#define MATCAP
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
}`,ky=`#define NORMAL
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
}`,Hy=`#define NORMAL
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
}`,Vy=`#define PHONG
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
}`,Gy=`#define PHONG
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define STANDARD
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
}`,qy=`#define TOON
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
}`,Yy=`#define TOON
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
}`,$y=`uniform float size;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,Jy=`uniform vec3 color;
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
}`,Qy=`uniform float rotation;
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
}`,jy=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Mg,alphahash_pars_fragment:bg,alphamap_fragment:Sg,alphamap_pars_fragment:wg,alphatest_fragment:Eg,alphatest_pars_fragment:Tg,aomap_fragment:Ag,aomap_pars_fragment:Rg,batching_pars_vertex:Cg,batching_vertex:Pg,begin_vertex:Ig,beginnormal_vertex:Lg,bsdfs:Dg,iridescence_fragment:Ug,bumpmap_pars_fragment:Ng,clipping_planes_fragment:zg,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:Og,clipping_planes_vertex:Fg,color_fragment:kg,color_pars_fragment:Hg,color_pars_vertex:Vg,color_vertex:Gg,common:Wg,cube_uv_reflection_fragment:Xg,defaultnormal_vertex:qg,displacementmap_pars_vertex:Yg,displacementmap_vertex:$g,emissivemap_fragment:Zg,emissivemap_pars_fragment:Kg,colorspace_fragment:Jg,colorspace_pars_fragment:Qg,envmap_fragment:jg,envmap_common_pars_fragment:tx,envmap_pars_fragment:ex,envmap_pars_vertex:ix,envmap_physical_pars_fragment:dx,envmap_vertex:nx,fog_vertex:sx,fog_pars_vertex:rx,fog_fragment:ox,fog_pars_fragment:ax,gradientmap_pars_fragment:lx,lightmap_pars_fragment:cx,lights_lambert_fragment:hx,lights_lambert_pars_fragment:ux,lights_pars_begin:fx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:gx,lights_phong_pars_fragment:xx,lights_physical_fragment:yx,lights_physical_pars_fragment:_x,lights_fragment_begin:vx,lights_fragment_maps:Mx,lights_fragment_end:bx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:Tx,map_fragment:Ax,map_pars_fragment:Rx,map_particle_fragment:Cx,map_particle_pars_fragment:Px,metalnessmap_fragment:Ix,metalnessmap_pars_fragment:Lx,morphinstance_vertex:Dx,morphcolor_vertex:Ux,morphnormal_vertex:Nx,morphtarget_pars_vertex:zx,morphtarget_vertex:Bx,normal_fragment_begin:Ox,normal_fragment_maps:Fx,normal_pars_fragment:kx,normal_pars_vertex:Hx,normal_vertex:Vx,normalmap_pars_fragment:Gx,clearcoat_normal_fragment_begin:Wx,clearcoat_normal_fragment_maps:Xx,clearcoat_pars_fragment:qx,iridescence_pars_fragment:Yx,opaque_fragment:$x,packing:Zx,premultiplied_alpha_fragment:Kx,project_vertex:Jx,dithering_fragment:Qx,dithering_pars_fragment:jx,roughnessmap_fragment:ty,roughnessmap_pars_fragment:ey,shadowmap_pars_fragment:iy,shadowmap_pars_vertex:ny,shadowmap_vertex:sy,shadowmask_pars_fragment:ry,skinbase_vertex:oy,skinning_pars_vertex:ay,skinning_vertex:ly,skinnormal_vertex:cy,specularmap_fragment:hy,specularmap_pars_fragment:uy,tonemapping_fragment:fy,tonemapping_pars_fragment:dy,transmission_fragment:py,transmission_pars_fragment:my,uv_pars_fragment:gy,uv_pars_vertex:xy,uv_vertex:yy,worldpos_vertex:_y,background_vert:vy,background_frag:My,backgroundCube_vert:by,backgroundCube_frag:Sy,cube_vert:wy,cube_frag:Ey,depth_vert:Ty,depth_frag:Ay,distanceRGBA_vert:Ry,distanceRGBA_frag:Cy,equirect_vert:Py,equirect_frag:Iy,linedashed_vert:Ly,linedashed_frag:Dy,meshbasic_vert:Uy,meshbasic_frag:Ny,meshlambert_vert:zy,meshlambert_frag:By,meshmatcap_vert:Oy,meshmatcap_frag:Fy,meshnormal_vert:ky,meshnormal_frag:Hy,meshphong_vert:Vy,meshphong_frag:Gy,meshphysical_vert:Wy,meshphysical_frag:Xy,meshtoon_vert:qy,meshtoon_frag:Yy,points_vert:$y,points_frag:Zy,shadow_vert:Ky,shadow_frag:Jy,sprite_vert:Qy,sprite_frag:jy},rt={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},dn={basic:{uniforms:Mi([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Mi([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new ht(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Mi([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Mi([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Mi([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new ht(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Mi([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Mi([rt.points,rt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Mi([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Mi([rt.common,rt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Mi([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Mi([rt.sprite,rt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Mi([rt.common,rt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Mi([rt.lights,rt.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};dn.physical={uniforms:Mi([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};la={r:0,b:0,g:0},Cs=new Je,t_=new le;Ir=class extends Na{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_r=4,td=[.125,.215,.35,.446,.526,.582],Ds=20,Oc=new Ir,ed=new ht,Fc=null,kc=0,Hc=0,Vc=!1,Is=(1+Math.sqrt(5))/2,dr=1/Is,id=[new A(-Is,dr,0),new A(Is,dr,0),new A(-dr,0,Is),new A(dr,0,Is),new A(0,Is,-dr),new A(0,Is,dr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Ba=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Fc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fc,kc,Hc),this._renderer.xr.enabled=Vc,t.scissorTest=!1,ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tr||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:zi,format:sn,colorSpace:Br,depthBuffer:!1},n=nd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a_(r)),this._blurMaterial=l_(r,t,e)}return n}_compileMaterial(t){let e=new nt(this._lodPlanes[0],t);this._renderer.compile(e,Oc)}_sceneToCubeUV(t,e,i,n){let a=new bi(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ed),h.toneMapping=rs,h.autoClear=!1;let f=new Pt({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),g=new nt(new Rt,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(ed),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;ca(n,y*v,p>2?v:0,v,v),h.setRenderTarget(n),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Tr||t.mapping===Ar;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ca(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Oc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=id[(n-r-1)%id.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new nt(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ds-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ds;m>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ds}`);let p=[],y=0;for(let T=0;T<Ds;++T){let R=T/x,b=Math.exp(-R*R/2);p.push(b),T===0?y+=b:T<m&&(y+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let _=this._sizeLods[n],P=3*_*(n>v-_r?n-v+_r:0),E=4*(this._cubeSize-_);ca(e,P,E,3*_,2*_),l.setRenderTarget(e),l.render(u,Oc)}};Oa=class extends Ei{constructor(t,e,i,n,r,o,a,l,c,h=br){if(h!==br&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===br&&(i=zs),i===void 0&&h===Cr&&(i=Rr),super(null,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ni,this.minFilter=l!==void 0?l:Ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qd=new Ei,od=new Oa(1,1),jd=new Pa,tp=new Oh,ep=new za,ad=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);Hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=N_(e.type)}},Vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ev(e.type)}},Gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Gc=/(\w+)(\])?(\[|\.)?/g;wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);iv(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};nv=37297,sv=0;pd=new Gt;ha=new A;dv=/^[ \t]*#include +<([\w\d./]+)>/gm;pv=new Map;gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;wv=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qh(t),e.set(t,i)),i}},qh=class{constructor(t){this.id=wv++,this.code=t,this.usedTimes=0}};Iv=0;Yh=class extends rn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$h=class extends rn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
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
}`;Ov={[Jc]:Qc,[jc]:ih,[th]:nh,[Er]:eh,[Qc]:Jc,[ih]:jc,[nh]:th,[eh]:Er};Zh=class extends bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},oe=class extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gv={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gv)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new Ei,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ue({vertexShader:Wv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nt(new ge(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends ls{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new Kh,m=e.getContextAttributes(),p=null,y=null,v=[],_=[],P=new j,E=null,T=new bi;T.viewport=new Fe;let R=new bi;R.viewport=new Fe;let b=[T,R],M=new Zh,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=v[X];return J===void 0&&(J=new mo,v[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=v[X];return J===void 0&&(J=new mo,v[X]=J),J.getGripSpace()},this.getHand=function(X){let J=v[X];return J===void 0&&(J=new mo,v[X]=J),J.getHandSpace()};function D(X){let J=_.indexOf(X.inputSource);if(J===-1)return;let ut=v[J];ut!==void 0&&(ut.update(X.inputSource,X.frame,c||o),ut.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){n.removeEventListener("select",D),n.removeEventListener("selectstart",D),n.removeEventListener("selectend",D),n.removeEventListener("squeeze",D),n.removeEventListener("squeezestart",D),n.removeEventListener("squeezeend",D),n.removeEventListener("end",N),n.removeEventListener("inputsourceschange",H);for(let X=0;X<v.length;X++){let J=_[X];J!==null&&(_[X]=null,v[X].disconnect(J))}I=null,L=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,y=null,mt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",D),n.addEventListener("selectstart",D),n.addEventListener("selectend",D),n.addEventListener("squeeze",D),n.addEventListener("squeezestart",D),n.addEventListener("squeezeend",D),n.addEventListener("end",N),n.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),n.renderState.layers===void 0){let J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,J),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ci(f.framebufferWidth,f.framebufferHeight,{format:sn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,ut=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=m.stencil?Cr:br,ut=m.stencil?Rr:zs);let Ct={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Ct),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ci(d.textureWidth,d.textureHeight,{format:sn,type:Bn,depthTexture:new Oa(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),mt.setContext(n),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(X){for(let J=0;J<X.removed.length;J++){let ut=X.removed[J],st=_.indexOf(ut);st>=0&&(_[st]=null,v[st].disconnect(ut))}for(let J=0;J<X.added.length;J++){let ut=X.added[J],st=_.indexOf(ut);if(st===-1){for(let It=0;It<v.length;It++)if(It>=_.length){_.push(ut),st=It;break}else if(_[It]===null){_[It]=ut,st=It;break}if(st===-1)break}let Ct=v[st];Ct&&Ct.connect(ut)}}let F=new A,Y=new A;function k(X,J,ut){F.setFromMatrixPosition(J.matrixWorld),Y.setFromMatrixPosition(ut.matrixWorld);let st=F.distanceTo(Y),Ct=J.projectionMatrix.elements,It=ut.projectionMatrix.elements,Yt=Ct[14]/(Ct[10]-1),Se=Ct[14]/(Ct[10]+1),$t=(Ct[9]+1)/Ct[5],Pe=(Ct[9]-1)/Ct[5],B=(Ct[8]-1)/Ct[0],_i=(It[8]+1)/It[0],jt=Yt*B,te=Yt*_i,Dt=st/(-B+_i),Ae=Dt*-B;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ae),X.translateZ(Dt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ct[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Lt=Yt+Dt,C=Se+Dt,S=jt-Ae,V=te+(st-Ae),Z=$t*Se/C*Lt,Q=Pe*Se/C*Lt;X.projectionMatrix.makePerspective(S,V,Z,Q,Lt,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function et(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let J=X.near,ut=X.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(ut=x.depthFar)),M.near=R.near=T.near=J,M.far=R.far=T.far=ut,(I!==M.near||L!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,L=M.far),T.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,M.layers.mask=T.layers.mask|R.layers.mask;let st=X.parent,Ct=M.cameras;et(M,st);for(let It=0;It<Ct.length;It++)et(Ct[It],st);Ct.length===2?k(M,T,R):M.projectionMatrix.copy(T.projectionMatrix),lt(X,M,st)};function lt(X,J,ut){ut===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(ut.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Nh*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let _t=null;function Wt(X,J){if(h=J.getViewerPose(c||o),g=J,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let st=!1;ut.length!==M.cameras.length&&(M.cameras.length=0,st=!0);for(let It=0;It<ut.length;It++){let Yt=ut[It],Se=null;if(f!==null)Se=f.getViewport(Yt);else{let Pe=u.getViewSubImage(d,Yt);Se=Pe.viewport,It===0&&(t.setRenderTargetTextures(y,Pe.colorTexture,d.ignoreDepthValues?void 0:Pe.depthStencilTexture),t.setRenderTarget(y))}let $t=b[It];$t===void 0&&($t=new bi,$t.layers.enable(It),$t.viewport=new Fe,b[It]=$t),$t.matrix.fromArray(Yt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Yt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(Se.x,Se.y,Se.width,Se.height),It===0&&(M.matrix.copy($t.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),st===!0&&M.cameras.push($t)}let Ct=n.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let It=u.getDepthInformation(ut[0]);It&&It.isValid&&It.texture&&x.init(t,It,n.renderState)}}for(let ut=0;ut<v.length;ut++){let st=_[ut],Ct=v[ut];st!==null&&Ct!==void 0&&Ct.update(st,J,c||o)}_t&&_t(X,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}let mt=new Jd;mt.setAnimationLoop(Wt),this.setAnimationLoop=function(X){_t=X},this.dispose=function(){}}},Ps=new Je,qv=new le;Fa=class{constructor(t={}){let{canvas:e=j0(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=rs,this.toneMappingExposure=1;let _=this,P=!1,E=0,T=0,R=null,b=-1,M=null,I=new Fe,L=new Fe,D=null,N=new ht(0),H=0,F=e.width,Y=e.height,k=1,et=null,lt=null,_t=new Fe(0,0,F,Y),Wt=new Fe(0,0,F,Y),mt=!1,X=new Mo,J=!1,ut=!1,st=new le,Ct=new le,It=new A,Yt=new Fe,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Pe(){return R===null?k:1}let B=i;function _i(w,z){return e.getContext(w,z)}try{let w={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),B===null){let z="webgl2";if(B=_i(z,w),B===null)throw _i(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let jt,te,Dt,Ae,Lt,C,S,V,Z,Q,$,wt,ct,gt,ne,tt,xt,Ut,zt,yt,ee,Xt,we,U;function at(){jt=new h_(B),jt.init(),Xt=new Vv(B,jt),te=new s_(B,jt,t,Xt),Dt=new Fv(B,jt),te.reverseDepthBuffer&&d&&Dt.buffers.depth.setReversed(!0),Ae=new d_(B),Lt=new Tv,C=new Hv(B,jt,Dt,Lt,te,Xt,Ae),S=new o_(_),V=new c_(_),Z=new vg(B),we=new i_(B,Z),Q=new u_(B,Z,Ae,we),$=new m_(B,Q,Z,Ae),zt=new p_(B,te,C),tt=new r_(Lt),wt=new Ev(_,S,V,jt,te,we,tt),ct=new Yv(_,Lt),gt=new Rv,ne=new Uv(jt),Ut=new e_(_,S,V,Dt,$,f,l),xt=new Bv(_,$,te),U=new $v(B,Ae,te,Dt),yt=new n_(B,jt,Ae),ee=new f_(B,jt,Ae),Ae.programs=wt.programs,_.capabilities=te,_.extensions=jt,_.properties=Lt,_.renderLists=gt,_.shadowMap=xt,_.state=Dt,_.info=Ae}at();let q=new Jh(_,B);this.xr=q,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=jt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=jt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(F,Y,!1))},this.getSize=function(w){return w.set(F,Y)},this.setSize=function(w,z,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=w,Y=z,e.width=Math.floor(w*k),e.height=Math.floor(z*k),G===!0&&(e.style.width=w+"px",e.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(F*k,Y*k).floor()},this.setDrawingBufferSize=function(w,z,G){F=w,Y=z,k=G,e.width=Math.floor(w*G),e.height=Math.floor(z*G),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(_t)},this.setViewport=function(w,z,G,W){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,z,G,W),Dt.viewport(I.copy(_t).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(Wt)},this.setScissor=function(w,z,G,W){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,z,G,W),Dt.scissor(L.copy(Wt).multiplyScalar(k).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(w){Dt.setScissorTest(mt=w)},this.setOpaqueSort=function(w){et=w},this.setTransparentSort=function(w){lt=w},this.getClearColor=function(w){return w.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(w=!0,z=!0,G=!0){let W=0;if(w){let O=!1;if(R!==null){let it=R.texture.format;O=it===Lu||it===Iu||it===Pu}if(O){let it=R.texture.type,dt=it===Bn||it===zs||it===vo||it===Rr||it===Au||it===Ru,vt=Ut.getClearColor(),Mt=Ut.getClearAlpha(),Ft=vt.r,Vt=vt.g,bt=vt.b;dt?(g[0]=Ft,g[1]=Vt,g[2]=bt,g[3]=Mt,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=Ft,x[1]=Vt,x[2]=bt,x[3]=Mt,B.clearBufferiv(B.COLOR,0,x))}else W|=B.COLOR_BUFFER_BIT}z&&(W|=B.DEPTH_BUFFER_BIT),G&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),gt.dispose(),ne.dispose(),Lt.dispose(),S.dispose(),V.dispose(),$.dispose(),we.dispose(),U.dispose(),wt.dispose(),q.dispose(),q.removeEventListener("sessionstart",yf),q.removeEventListener("sessionend",_f),Ss.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=Ae.autoReset,z=xt.enabled,G=xt.autoUpdate,W=xt.needsUpdate,O=xt.type;at(),Ae.autoReset=w,xt.enabled=z,xt.autoUpdate=G,xt.needsUpdate=W,xt.type=O}function ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ht(w){let z=w.target;z.removeEventListener("dispose",Ht),Oe(z)}function Oe(w){di(w),Lt.remove(w)}function di(w){let z=Lt.get(w).programs;z!==void 0&&(z.forEach(function(G){wt.releaseProgram(G)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,G,W,O,it){z===null&&(z=Se);let dt=O.isMesh&&O.matrixWorld.determinant()<0,vt=u0(w,z,G,W,O);Dt.setMaterial(W,dt);let Mt=G.index,Ft=1;if(W.wireframe===!0){if(Mt=Q.getWireframeAttribute(G),Mt===void 0)return;Ft=2}let Vt=G.drawRange,bt=G.attributes.position,re=Vt.start*Ft,Ee=(Vt.start+Vt.count)*Ft;it!==null&&(re=Math.max(re,it.start*Ft),Ee=Math.min(Ee,(it.start+it.count)*Ft)),Mt!==null?(re=Math.max(re,0),Ee=Math.min(Ee,Mt.count)):bt!=null&&(re=Math.max(re,0),Ee=Math.min(Ee,bt.count));let Re=Ee-re;if(Re<0||Re===1/0)return;we.setup(O,W,vt,G,Mt);let wi,ue=yt;if(Mt!==null&&(wi=Z.get(Mt),ue=ee,ue.setIndex(wi)),O.isMesh)W.wireframe===!0?(Dt.setLineWidth(W.wireframeLinewidth*Pe()),ue.setMode(B.LINES)):ue.setMode(B.TRIANGLES);else if(O.isLine){let Et=W.linewidth;Et===void 0&&(Et=1),Dt.setLineWidth(Et*Pe()),O.isLineSegments?ue.setMode(B.LINES):O.isLineLoop?ue.setMode(B.LINE_LOOP):ue.setMode(B.LINE_STRIP)}else O.isPoints?ue.setMode(B.POINTS):O.isSprite&&ue.setMode(B.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ue.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))ue.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Et=O._multiDrawStarts,Tn=O._multiDrawCounts,fe=O._multiDrawCount,ji=Mt?Z.get(Mt).bytesPerElement:1,js=Lt.get(W).currentProgram.getUniforms();for(let Li=0;Li<fe;Li++)js.setValue(B,"_gl_DrawID",Li),ue.render(Et[Li]/ji,Tn[Li])}else if(O.isInstancedMesh)ue.renderInstances(re,Re,O.count);else if(G.isInstancedBufferGeometry){let Et=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Tn=Math.min(G.instanceCount,Et);ue.renderInstances(re,Re,Tn)}else ue.render(re,Re)};function me(w,z,G){w.transparent===!0&&w.side===oi&&w.forceSinglePass===!1?(w.side=ai,w.needsUpdate=!0,Go(w,z,G),w.side=os,w.needsUpdate=!0,Go(w,z,G),w.side=oi):Go(w,z,G)}this.compile=function(w,z,G=null){G===null&&(G=w),p=ne.get(G),p.init(z),v.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),w!==G&&w.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let W=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let it=O.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){let vt=it[dt];me(vt,G,O),W.add(vt)}else me(it,G,O),W.add(it)}),v.pop(),p=null,W},this.compileAsync=function(w,z,G=null){let W=this.compile(w,z,G);return new Promise(O=>{function it(){if(W.forEach(function(dt){Lt.get(dt).currentProgram.isReady()&&W.delete(dt)}),W.size===0){O(w);return}setTimeout(it,10)}jt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Qi=null;function En(w){Qi&&Qi(w)}function yf(){Ss.stop()}function _f(){Ss.start()}let Ss=new Jd;Ss.setAnimationLoop(En),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(w){Qi=w,q.setAnimationLoop(w),w===null?Ss.stop():Ss.start()},q.addEventListener("sessionstart",yf),q.addEventListener("sessionend",_f),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(z),z=q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,z,R),p=ne.get(w,v.length),p.init(z),v.push(p),Ct.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),X.setFromProjectionMatrix(Ct),ut=this.localClippingEnabled,J=tt.init(this.clippingPlanes,ut),m=gt.get(w,y.length),m.init(),y.push(m),q.enabled===!0&&q.isPresenting===!0){let it=_.xr.getDepthSensingMesh();it!==null&&dc(it,z,-1/0,_.sortObjects)}dc(w,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(et,lt),$t=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,$t&&Ut.addToRenderList(m,w),this.info.render.frame++,J===!0&&tt.beginShadows();let G=p.state.shadowsArray;xt.render(G,w,z),J===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,O=m.transmissive;if(p.setupLights(),z.isArrayCamera){let it=z.cameras;if(O.length>0)for(let dt=0,vt=it.length;dt<vt;dt++){let Mt=it[dt];Mf(W,O,w,Mt)}$t&&Ut.render(w);for(let dt=0,vt=it.length;dt<vt;dt++){let Mt=it[dt];vf(m,w,Mt,Mt.viewport)}}else O.length>0&&Mf(W,O,w,z),$t&&Ut.render(w),vf(m,w,z);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(_,w,z),we.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],J===!0&&tt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function dc(w,z,G,W){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){W&&Yt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ct);let dt=$.update(w),vt=w.material;vt.visible&&m.push(w,dt,vt,G,Yt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){let dt=$.update(w),vt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Yt.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Yt.copy(dt.boundingSphere.center)),Yt.applyMatrix4(w.matrixWorld).applyMatrix4(Ct)),Array.isArray(vt)){let Mt=dt.groups;for(let Ft=0,Vt=Mt.length;Ft<Vt;Ft++){let bt=Mt[Ft],re=vt[bt.materialIndex];re&&re.visible&&m.push(w,dt,re,G,Yt.z,bt)}}else vt.visible&&m.push(w,dt,vt,G,Yt.z,null)}}let it=w.children;for(let dt=0,vt=it.length;dt<vt;dt++)dc(it[dt],z,G,W)}function vf(w,z,G,W){let O=w.opaque,it=w.transmissive,dt=w.transparent;p.setupLightsView(G),J===!0&&tt.setGlobalState(_.clippingPlanes,G),W&&Dt.viewport(I.copy(W)),O.length>0&&Vo(O,z,G),it.length>0&&Vo(it,z,G),dt.length>0&&Vo(dt,z,G),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Mf(w,z,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ci(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?zi:Bn,minFilter:Ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let it=p.state.transmissionRenderTarget[W.id],dt=W.viewport||I;it.setSize(dt.z,dt.w);let vt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(N),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),$t&&Ut.render(G);let Mt=_.toneMapping;_.toneMapping=rs;let Ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),J===!0&&tt.setGlobalState(_.clippingPlanes,W),Vo(w,G,W),C.updateMultisampleRenderTarget(it),C.updateRenderTargetMipmap(it),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let bt=0,re=z.length;bt<re;bt++){let Ee=z[bt],Re=Ee.object,wi=Ee.geometry,ue=Ee.material,Et=Ee.group;if(ue.side===oi&&Re.layers.test(W.layers)){let Tn=ue.side;ue.side=ai,ue.needsUpdate=!0,bf(Re,G,W,wi,ue,Et),ue.side=Tn,ue.needsUpdate=!0,Vt=!0}}Vt===!0&&(C.updateMultisampleRenderTarget(it),C.updateRenderTargetMipmap(it))}_.setRenderTarget(vt),_.setClearColor(N,H),Ft!==void 0&&(W.viewport=Ft),_.toneMapping=Mt}function Vo(w,z,G){let W=z.isScene===!0?z.overrideMaterial:null;for(let O=0,it=w.length;O<it;O++){let dt=w[O],vt=dt.object,Mt=dt.geometry,Ft=W===null?dt.material:W,Vt=dt.group;vt.layers.test(G.layers)&&bf(vt,z,G,Mt,Ft,Vt)}}function bf(w,z,G,W,O,it){w.onBeforeRender(_,z,G,W,O,it),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(_,z,G,W,w,it),O.transparent===!0&&O.side===oi&&O.forceSinglePass===!1?(O.side=ai,O.needsUpdate=!0,_.renderBufferDirect(G,z,W,O,w,it),O.side=os,O.needsUpdate=!0,_.renderBufferDirect(G,z,W,O,w,it),O.side=oi):_.renderBufferDirect(G,z,W,O,w,it),w.onAfterRender(_,z,G,W,O,it)}function Go(w,z,G){z.isScene!==!0&&(z=Se);let W=Lt.get(w),O=p.state.lights,it=p.state.shadowsArray,dt=O.state.version,vt=wt.getParameters(w,O.state,it,z,G),Mt=wt.getProgramCacheKey(vt),Ft=W.programs;W.environment=w.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(w.isMeshStandardMaterial?V:S).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",Ht),Ft=new Map,W.programs=Ft);let Vt=Ft.get(Mt);if(Vt!==void 0){if(W.currentProgram===Vt&&W.lightsStateVersion===dt)return wf(w,vt),Vt}else vt.uniforms=wt.getUniforms(w),w.onBeforeCompile(vt,_),Vt=wt.acquireProgram(vt,Mt),Ft.set(Mt,Vt),W.uniforms=vt.uniforms;let bt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(bt.clippingPlanes=tt.uniform),wf(w,vt),W.needsLights=d0(w),W.lightsStateVersion=dt,W.needsLights&&(bt.ambientLightColor.value=O.state.ambient,bt.lightProbe.value=O.state.probe,bt.directionalLights.value=O.state.directional,bt.directionalLightShadows.value=O.state.directionalShadow,bt.spotLights.value=O.state.spot,bt.spotLightShadows.value=O.state.spotShadow,bt.rectAreaLights.value=O.state.rectArea,bt.ltc_1.value=O.state.rectAreaLTC1,bt.ltc_2.value=O.state.rectAreaLTC2,bt.pointLights.value=O.state.point,bt.pointLightShadows.value=O.state.pointShadow,bt.hemisphereLights.value=O.state.hemi,bt.directionalShadowMap.value=O.state.directionalShadowMap,bt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,bt.spotShadowMap.value=O.state.spotShadowMap,bt.spotLightMatrix.value=O.state.spotLightMatrix,bt.spotLightMap.value=O.state.spotLightMap,bt.pointShadowMap.value=O.state.pointShadowMap,bt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Vt,W.uniformsList=null,Vt}function Sf(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=wr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function wf(w,z){let G=Lt.get(w);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function u0(w,z,G,W,O){z.isScene!==!0&&(z=Se),C.resetTextureUnits();let it=z.fog,dt=W.isMeshStandardMaterial?z.environment:null,vt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Br,Mt=(W.isMeshStandardMaterial?V:S).get(W.envMap||dt),Ft=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Vt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),bt=!!G.morphAttributes.position,re=!!G.morphAttributes.normal,Ee=!!G.morphAttributes.color,Re=rs;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Re=_.toneMapping);let wi=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ue=wi!==void 0?wi.length:0,Et=Lt.get(W),Tn=p.state.lights;if(J===!0&&(ut===!0||w!==M)){let Vi=w===M&&W.id===b;tt.setState(W,w,Vi)}let fe=!1;W.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Tn.state.version||Et.outputColorSpace!==vt||O.isBatchedMesh&&Et.batching===!1||!O.isBatchedMesh&&Et.batching===!0||O.isBatchedMesh&&Et.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Et.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Et.instancing===!1||!O.isInstancedMesh&&Et.instancing===!0||O.isSkinnedMesh&&Et.skinning===!1||!O.isSkinnedMesh&&Et.skinning===!0||O.isInstancedMesh&&Et.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Et.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Et.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Et.instancingMorph===!1&&O.morphTexture!==null||Et.envMap!==Mt||W.fog===!0&&Et.fog!==it||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==tt.numPlanes||Et.numIntersection!==tt.numIntersection)||Et.vertexAlphas!==Ft||Et.vertexTangents!==Vt||Et.morphTargets!==bt||Et.morphNormals!==re||Et.morphColors!==Ee||Et.toneMapping!==Re||Et.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,Et.__version=W.version);let ji=Et.currentProgram;fe===!0&&(ji=Go(W,z,O));let js=!1,Li=!1,eo=!1,Ce=ji.getUniforms(),fn=Et.uniforms;if(Dt.useProgram(ji.program)&&(js=!0,Li=!0,eo=!0),W.id!==b&&(b=W.id,Li=!0),js||M!==w){Dt.buffers.depth.getReversed()?(st.copy(w.projectionMatrix),eg(st),ig(st),Ce.setValue(B,"projectionMatrix",st)):Ce.setValue(B,"projectionMatrix",w.projectionMatrix),Ce.setValue(B,"viewMatrix",w.matrixWorldInverse);let Zn=Ce.map.cameraPosition;Zn!==void 0&&Zn.setValue(B,It.setFromMatrixPosition(w.matrixWorld)),te.logarithmicDepthBuffer&&Ce.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ce.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Li=!0,eo=!0)}if(O.isSkinnedMesh){Ce.setOptional(B,O,"bindMatrix"),Ce.setOptional(B,O,"bindMatrixInverse");let Vi=O.skeleton;Vi&&(Vi.boneTexture===null&&Vi.computeBoneTexture(),Ce.setValue(B,"boneTexture",Vi.boneTexture,C))}O.isBatchedMesh&&(Ce.setOptional(B,O,"batchingTexture"),Ce.setValue(B,"batchingTexture",O._matricesTexture,C),Ce.setOptional(B,O,"batchingIdTexture"),Ce.setValue(B,"batchingIdTexture",O._indirectTexture,C),Ce.setOptional(B,O,"batchingColorTexture"),O._colorsTexture!==null&&Ce.setValue(B,"batchingColorTexture",O._colorsTexture,C));let io=G.morphAttributes;if((io.position!==void 0||io.normal!==void 0||io.color!==void 0)&&zt.update(O,G,ji),(Li||Et.receiveShadow!==O.receiveShadow)&&(Et.receiveShadow=O.receiveShadow,Ce.setValue(B,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(fn.envMap.value=Mt,fn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(fn.envMapIntensity.value=z.environmentIntensity),Li&&(Ce.setValue(B,"toneMappingExposure",_.toneMappingExposure),Et.needsLights&&f0(fn,eo),it&&W.fog===!0&&ct.refreshFogUniforms(fn,it),ct.refreshMaterialUniforms(fn,W,k,Y,p.state.transmissionRenderTarget[w.id]),wr.upload(B,Sf(Et),fn,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(wr.upload(B,Sf(Et),fn,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ce.setValue(B,"center",O.center),Ce.setValue(B,"modelViewMatrix",O.modelViewMatrix),Ce.setValue(B,"normalMatrix",O.normalMatrix),Ce.setValue(B,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Vi=W.uniformsGroups;for(let Zn=0,Kn=Vi.length;Zn<Kn;Zn++){let Ef=Vi[Zn];U.update(Ef,ji),U.bind(Ef,ji)}}return ji}function f0(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function d0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,z,G){Lt.get(w.texture).__webglTexture=z,Lt.get(w.depthTexture).__webglTexture=G;let W=Lt.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,z){let G=Lt.get(w);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,G=0){R=w,E=z,T=G;let W=!0,O=null,it=!1,dt=!1;if(w){let Mt=Lt.get(w);if(Mt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(B.FRAMEBUFFER,null),W=!1;else if(Mt.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Mt.__hasExternalTextures)C.rebindTextures(w,Lt.get(w.texture).__webglTexture,Lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let bt=w.depthTexture;if(Mt.__boundDepthTexture!==bt){if(bt!==null&&Lt.has(bt)&&(w.width!==bt.image.width||w.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}let Ft=w.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(dt=!0);let Vt=Lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Vt[z])?O=Vt[z][G]:O=Vt[z],it=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?O=Lt.get(w).__webglMultisampledFramebuffer:Array.isArray(Vt)?O=Vt[G]:O=Vt,I.copy(w.viewport),L.copy(w.scissor),D=w.scissorTest}else I.copy(_t).multiplyScalar(k).floor(),L.copy(Wt).multiplyScalar(k).floor(),D=mt;if(Dt.bindFramebuffer(B.FRAMEBUFFER,O)&&W&&Dt.drawBuffers(w,O),Dt.viewport(I),Dt.scissor(L),Dt.setScissorTest(D),it){let Mt=Lt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Mt.__webglTexture,G)}else if(dt){let Mt=Lt.get(w.texture),Ft=z||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mt.__webglTexture,G||0,Ft)}b=-1},this.readRenderTargetPixels=function(w,z,G,W,O,it,dt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){Dt.bindFramebuffer(B.FRAMEBUFFER,vt);try{let Mt=w.texture,Ft=Mt.format,Vt=Mt.type;if(!te.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-W&&G>=0&&G<=w.height-O&&B.readPixels(z,G,W,O,Xt.convert(Ft),Xt.convert(Vt),it)}finally{let Mt=R!==null?Lt.get(R).__webglFramebuffer:null;Dt.bindFramebuffer(B.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(w,z,G,W,O,it,dt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){let Mt=w.texture,Ft=Mt.format,Vt=Mt.type;if(!te.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=w.width-W&&G>=0&&G<=w.height-O){Dt.bindFramebuffer(B.FRAMEBUFFER,vt);let bt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,bt),B.bufferData(B.PIXEL_PACK_BUFFER,it.byteLength,B.STREAM_READ),B.readPixels(z,G,W,O,Xt.convert(Ft),Xt.convert(Vt),0);let re=R!==null?Lt.get(R).__webglFramebuffer:null;Dt.bindFramebuffer(B.FRAMEBUFFER,re);let Ee=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await tg(B,Ee,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,bt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,it),B.deleteBuffer(bt),B.deleteSync(Ee),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,z=null,G=0){w.isTexture!==!0&&(fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1]);let W=Math.pow(2,-G),O=Math.floor(w.image.width*W),it=Math.floor(w.image.height*W),dt=z!==null?z.x:0,vt=z!==null?z.y:0;C.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,dt,vt,O,it),Dt.unbindTexture()},this.copyTextureToTexture=function(w,z,G=null,W=null,O=0){w.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],z=arguments[2],O=arguments[3]||0,G=null);let it,dt,vt,Mt,Ft,Vt,bt,re,Ee,Re=w.isCompressedTexture?w.mipmaps[O]:w.image;G!==null?(it=G.max.x-G.min.x,dt=G.max.y-G.min.y,vt=G.isBox3?G.max.z-G.min.z:1,Mt=G.min.x,Ft=G.min.y,Vt=G.isBox3?G.min.z:0):(it=Re.width,dt=Re.height,vt=Re.depth||1,Mt=0,Ft=0,Vt=0),W!==null?(bt=W.x,re=W.y,Ee=W.z):(bt=0,re=0,Ee=0);let wi=Xt.convert(z.format),ue=Xt.convert(z.type),Et;z.isData3DTexture?(C.setTexture3D(z,0),Et=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),Et=B.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),Et=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let Tn=B.getParameter(B.UNPACK_ROW_LENGTH),fe=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ji=B.getParameter(B.UNPACK_SKIP_PIXELS),js=B.getParameter(B.UNPACK_SKIP_ROWS),Li=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Re.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Mt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ft),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Vt);let eo=w.isDataArrayTexture||w.isData3DTexture,Ce=z.isDataArrayTexture||z.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let fn=Lt.get(w),io=Lt.get(z),Vi=Lt.get(fn.__renderTarget),Zn=Lt.get(io.__renderTarget);Dt.bindFramebuffer(B.READ_FRAMEBUFFER,Vi.__webglFramebuffer),Dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Kn=0;Kn<vt;Kn++)eo&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.get(w).__webglTexture,O,Vt+Kn),w.isDepthTexture?(Ce&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.get(z).__webglTexture,O,Ee+Kn),B.blitFramebuffer(Mt,Ft,it,dt,bt,re,it,dt,B.DEPTH_BUFFER_BIT,B.NEAREST)):Ce?B.copyTexSubImage3D(Et,O,bt,re,Ee+Kn,Mt,Ft,it,dt):B.copyTexSubImage2D(Et,O,bt,re,Ee+Kn,Mt,Ft,it,dt);Dt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ce?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Et,O,bt,re,Ee,it,dt,vt,wi,ue,Re.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Et,O,bt,re,Ee,it,dt,vt,wi,Re.data):B.texSubImage3D(Et,O,bt,re,Ee,it,dt,vt,wi,ue,Re):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,O,bt,re,it,dt,wi,ue,Re.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,O,bt,re,Re.width,Re.height,wi,Re.data):B.texSubImage2D(B.TEXTURE_2D,O,bt,re,it,dt,wi,ue,Re);B.pixelStorei(B.UNPACK_ROW_LENGTH,Tn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,fe),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ji),B.pixelStorei(B.UNPACK_SKIP_ROWS,js),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Li),O===0&&z.generateMipmaps&&B.generateMipmap(Et),Dt.unbindTexture()},this.copyTextureToTexture3D=function(w,z,G=null,W=null,O=0){return w.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,w=arguments[2],z=arguments[3],O=arguments[4]||0),fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,z,G,W,O)},this.initRenderTarget=function(w){Lt.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),Dt.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,Dt.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}},ka=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ht(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ha=class extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vi=new A,bo=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.applyMatrix4(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.applyNormalMatrix(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.transformDirection(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),n=ye(n,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bs=class extends rn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ao=new A,mr=new A,gr=new A,xr=new j,lo=new j,ip=new le,ua=new A,co=new A,fa=new A,wd=new j,Wc=new j,Ed=new j,Lr=class extends hi{constructor(t=new Bs){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Va(e,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new bo(i,3,0,!1)),pr.setAttribute("uv",new bo(i,2,3,!1))}this.geometry=pr,this.material=t,this.center=new j(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),ip.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;da(ua.set(-.5,-.5,0),gr,o,mr,n,r),da(co.set(.5,-.5,0),gr,o,mr,n,r),da(fa.set(.5,.5,0),gr,o,mr,n,r),wd.set(0,0),Wc.set(1,0),Ed.set(1,1);let a=t.ray.intersectTriangle(ua,co,fa,!1,ao);if(a===null&&(da(co.set(-.5,.5,0),gr,o,mr,n,r),Wc.set(0,1),a=t.ray.intersectTriangle(ua,fa,co,!1,ao),a===null))return;let l=t.ray.origin.distanceTo(ao);l<t.near||l>t.far||e.push({distance:l,point:ao.clone(),uv:ss.getInterpolation(ao,ua,co,fa,wd,Wc,Ed,new j),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Qh=class extends Ei{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Ni,h=Ni,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},So=class extends be{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new le,Td=new le,pa=[],Ad=new On,Zv=new le,ho=new nt,uo=new cs,Os=class extends nt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new So(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Zv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yr),Ad.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(Ad)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yr),uo.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(i),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,yr),Td.multiplyMatrices(i,yr),ho.matrixWorld=Td,ho.raycast(t,pa);for(let o=0,a=pa.length;o<a;o++){let l=pa[o];l.instanceId=r,l.object=this,e.push(l)}pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new So(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qh(new Float32Array(n*this.count),n,this.count,Cu,gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},jh=class extends rn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rd=new le,tu=new Ia,ma=new cs,ga=new A,Ga=class extends hi{constructor(t=new _e,e=new jh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(n),ma.radius+=r,t.ray.intersectsSphere(ma)===!1)return;Rd.copy(n).invert(),tu.copy(t.ray).applyMatrix4(Rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);ga.fromBufferAttribute(u,m),Cd(ga,m,l,n,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)ga.fromBufferAttribute(u,g),Cd(ga,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};hs=class extends Ei{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new j:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new A,n=[],r=[],o=[],a=new A,l=new le;for(let f=0;f<=t;f++){let g=f/t;n[f]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(li(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(li(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),o[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wo=class extends Wi{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new j){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},eu=class extends wo{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};xa=new A,Xc=new Uu,qc=new Uu,Yc=new Uu,Eo=class extends Wi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(xa.subVectors(n[0],n[1]).add(n[0]),c=xa);let u=n[a%r],d=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(xa.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=xa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Xc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),qc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Yc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),qc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Yc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Xc.calc(l),qc.calc(l),Yc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Wa=class extends Wi{constructor(t=new j,e=new j,i=new j,n=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new j){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xo(t,n.x,r.x,o.x,a.x),xo(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},iu=class extends Wi{constructor(t=new A,e=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new A){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xo(t,n.x,r.x,o.x,a.x),xo(t,n.y,r.y,o.y,a.y),xo(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends Wi{constructor(t=new j,e=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new j){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nu=class extends Wi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Wi{constructor(t=new j,e=new j,i=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new j){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(go(t,n.x,r.x,o.x),go(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Wi{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(go(t,n.x,r.x,o.x),go(t,n.y,r.y,o.y),go(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new j){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Pd(a,l.x,c.x,h.x,u.x),Pd(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new j().fromArray(n))}return this}},su=Object.freeze({__proto__:null,ArcCurve:eu,CatmullRomCurve3:Eo,CubicBezierCurve:Wa,CubicBezierCurve3:iu,EllipseCurve:wo,LineCurve:Xa,LineCurve3:nu,QuadraticBezierCurve:qa,QuadraticBezierCurve3:Ya,SplineCurve:$a}),ru=class extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new su[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new su[n.type]().fromJSON(n))}return this}},To=class extends ru{constructor(t){super(),this.type="Path",this.currentPoint=new j,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Xa(this.currentPoint.clone(),new j(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new qa(this.currentPoint.clone(),new j(t,e),new j(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new Wa(this.currentPoint.clone(),new j(t,e),new j(i,n),new j(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new $a(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,o,a,l),this}absellipse(t,e,i,n,r,o,a,l){let c=new wo(t,e,i,n,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ou=class s extends _e{constructor(t=[new j(0,-.5),new j(.5,0),new j(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=li(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new A,d=new j,f=new A,g=new A,x=new A,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=e;y++){let v=i+y*h*n,_=Math.sin(v),P=Math.cos(v);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*P,o.push(u.x,u.y,u.z),d.x=y/e,d.y=E/(t.length-1),a.push(d.x,d.y);let T=l[3*E+0]*_,R=l[3*E+1],b=l[3*E+0]*P;c.push(T,R,b)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,P=_,E=_+t.length,T=_+t.length+1,R=_+1;r.push(P,E,R),r.push(T,R,E)}this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("uv",new Nt(a,2)),this.setAttribute("normal",new Nt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Dr=class s extends ou{constructor(t=1,e=1,i=4,n=8){let r=new To;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},Ti=class s extends _e{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new A,h=new j;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ve=class s extends _e{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function y(){let _=new A,P=new A,E=0,T=(e-t)/i;for(let R=0;R<=r;R++){let b=[],M=R/r,I=M*(e-t)+t;for(let L=0;L<=n;L++){let D=L/n,N=D*l+a,H=Math.sin(N),F=Math.cos(N);P.x=I*H,P.y=-M*i+m,P.z=I*F,u.push(P.x,P.y,P.z),_.set(H,T,F).normalize(),d.push(_.x,_.y,_.z),f.push(D,1-M),b.push(g++)}x.push(b)}for(let R=0;R<n;R++)for(let b=0;b<r;b++){let M=x[b][R],I=x[b+1][R],L=x[b+1][R+1],D=x[b][R+1];(t>0||b!==0)&&(h.push(M,I,D),E+=3),(e>0||b!==r-1)&&(h.push(I,L,D),E+=3)}c.addGroup(p,E,0),p+=E}function v(_){let P=g,E=new j,T=new A,R=0,b=_===!0?t:e,M=_===!0?1:-1;for(let L=1;L<=n;L++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let I=g;for(let L=0;L<=n;L++){let N=L/n*l+a,H=Math.cos(N),F=Math.sin(N);T.x=b*F,T.y=m*M,T.z=b*H,u.push(T.x,T.y,T.z),d.push(0,M,0),E.x=H*.5+.5,E.y=F*.5*M+.5,f.push(E.x,E.y),g++}for(let L=0;L<n;L++){let D=P+L,N=I+L;_===!0?h.push(N,N+1,D):h.push(N+1,N,D),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ai=class s extends ve{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Za=class s extends _e{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new A,_=new A,P=new A;for(let E=0;E<e.length;E+=3)f(e[E+0],v),f(e[E+1],_),f(e[E+2],P),l(v,_,P,y)}function l(y,v,_,P){let E=P+1,T=[];for(let R=0;R<=E;R++){T[R]=[];let b=y.clone().lerp(_,R/E),M=v.clone().lerp(_,R/E),I=E-R;for(let L=0;L<=I;L++)L===0&&R===E?T[R][L]=b:T[R][L]=b.clone().lerp(M,L/I)}for(let R=0;R<E;R++)for(let b=0;b<2*(E-R)-1;b++){let M=Math.floor(b/2);b%2===0?(d(T[R][M+1]),d(T[R+1][M]),d(T[R][M])):(d(T[R][M+1]),d(T[R+1][M+1]),d(T[R+1][M]))}}function c(y){let v=new A;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new A;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;o.push(_,1-P)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],P=o[y+4],E=Math.max(v,_,P),T=Math.min(v,_,P);E>.9&&T<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let y=new A,v=new A,_=new A,P=new A,E=new j,T=new j,R=new j;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),P.copy(y).add(v).add(_).divideScalar(3);let I=m(P);x(E,M+0,y,I),x(T,M+2,v,I),x(R,M+4,_,I)}}function x(y,v,_,P){P<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Ao=class extends To{constructor(t){super(t),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new To().fromJSON(n))}return this}},nM={triangulate:function(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=np(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=lM(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let g=e;g<n;g+=e)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ro(r,o,e,a,l,f,0),o}};yo=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Ld(t),Dd(i,t);let o=t.length;e.forEach(Ld);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Dd(i,e[l]);let a=nM.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};us=class s extends Za{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ka=class s extends Za{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ja=class s extends _e{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new A,g=new j;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<n;x++){let m=x*(i+1);for(let p=0;p<i;p++){let y=p+m,v=y,_=y+i+1,P=y+i+2,E=y+1;a.push(v,_,E),a.push(_,P,E)}}this.setIndex(a),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Qa=class s extends _e{constructor(t=new Ao([new j(0,.5),new j(-.5,-.5),new j(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Nt(n,3)),this.setAttribute("normal",new Nt(r,3)),this.setAttribute("uv",new Nt(o,2));function c(h){let u=n.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;yo.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];yo.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=yo.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];n.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],v=y[0]+u,_=y[1]+u,P=y[2]+u;i.push(v,_,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return vM(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let o=e[t.shapes[n]];i.push(o)}return new s(i,t.curveSegments)}};ii=class s extends _e{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new A,d=new A,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let y=[],v=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){let E=P/e;u.x=-t*Math.cos(n+E*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(n+E*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+_,1-v),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let v=h[p][y+1],_=h[p][y],P=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&f.push(v,_,E),(p!==i-1||l<Math.PI)&&f.push(_,P,E)}this.setIndex(f),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Fn=class s extends _e{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],l=[],c=[],h=new A,u=new A,d=new A;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){let x=g/n*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){let x=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,y=(n+1)*f+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ja=class s extends _e{constructor(t=new Ya(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new j,h=new A,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),y(),p()}function m(v){h=t.getPointAt(v/e,h);let _=o.normals[v],P=o.binormals[v];for(let E=0;E<=n;E++){let T=E/n*Math.PI*2,R=Math.sin(T),b=-Math.cos(T);l.x=b*_.x+R*P.x,l.y=b*_.y+R*P.y,l.z=b*_.z+R*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=n;_++){let P=(n+1)*(v-1)+(_-1),E=(n+1)*v+(_-1),T=(n+1)*v+_,R=(n+1)*(v-1)+_;g.push(P,E,R),g.push(E,T,R)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=n;_++)c.x=v/e,c.y=_/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new su[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},tl=class extends Ue{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Ri=class extends rn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ur=class extends rn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new ht(16777215),this.specular=new ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},St=class extends rn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};Nr=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cu=class extends Nr{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cf,endingEnd:Cf}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pf:r=t,a=2*e-i;break;case If:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pf:o=t,l=2*i-e;break;case If:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+y*o[c+P]+v*o[l+P]+_*o[u+P];return r}},hu=class extends Nr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},uu=class extends Nr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},on=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=va(e,this.TimeBufferType),this.values=va(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:va(t.times,Array),values:va(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new uu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ta:e=this.InterpolantFactoryMethodDiscrete;break;case Dh:e=this.InterpolantFactoryMethodLinear;break;case mc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return Dh;case this.InterpolantFactoryMethodSmooth:return mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&MM(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===mc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Dh;ks=class extends on{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ta;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;fu=class extends on{};fu.prototype.ValueTypeName="color";du=class extends on{};du.prototype.ValueTypeName="number";pu=class extends Nr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)gi.slerpFlat(r,0,o,c-a,o,c,l);return r}},el=class extends on{InterpolantFactoryMethodLinear(t){return new pu(this.times,this.values,this.getValueSize(),t)}};el.prototype.ValueTypeName="quaternion";el.prototype.InterpolantFactoryMethodSmooth=void 0;Hs=class extends on{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Ta;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;mu=class extends on{};mu.prototype.ValueTypeName="vector";gu=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},bM=new gu,xu=class{constructor(t){this.manager=t!==void 0?t:bM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xu.DEFAULT_MATERIAL_NAME="__DEFAULT";il=class extends hi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},nl=class extends il{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$c=new le,Ud=new A,Nd=new A,yu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ud),Nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nd),e.updateMatrixWorld(),$c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($c),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_u=class extends yu{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sl=class extends il{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},zr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=zd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};Nu="\\[\\]\\.:\\/",SM=new RegExp("["+Nu+"]","g"),zu="[^"+Nu+"]",wM="[^"+Nu.replace("\\.","")+"]",EM=/((?:WC+[\/:])*)/.source.replace("WC",zu),TM=/(WCOD+)?/.source.replace("WCOD",wM),AM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),RM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),CM=new RegExp("^"+EM+TM+AM+RM+"$"),PM=["material","materials","bones","map"],vu=class{constructor(t,e,i){let n=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(SM,"")}static parseTrackName(t){let e=CM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);PM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=vu;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];k1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});var fl,Bu=Tt(()=>{fl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var Bi,IM,Ou,LM,ds,Fr=Tt(()=>{ce();Bi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},IM=new Ir(-1,1,1,-1,0,1),Ou=class extends _e{constructor(){super(),this.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nt([0,2,0,0,2,0],2))}},LM=new Ou,ds=class{constructor(t){this._mesh=new nt(LM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,IM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var dl,op=Tt(()=>{ce();Fr();dl=class extends Bi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fs.clone(t.uniforms),this.material=new Ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ds(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Lo,pl,Fu=Tt(()=>{Fr();Lo=class extends Bi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},pl=class extends Bi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var ml,ap=Tt(()=>{ce();Bu();op();Fu();Fu();ml=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new j);this._width=i.width,this._height=i.height,e=new ci(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dl(fl),this.copyPass.material.blending=xn,this.clock=new zr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Lo!==void 0&&(o instanceof Lo?i=!0:o instanceof pl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new j);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var gl,lp=Tt(()=>{ce();Fr();gl=class extends Bi{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ht}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}});var cp,hp=Tt(()=>{ce();cp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ht(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var kr,up=Tt(()=>{ce();Fr();Bu();hp();kr=class s extends Bi{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new j(t.x,t.y):new j(256,256),this.clearColor=new ht(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ci(r,o,{type:zi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new ci(r,o,{type:zi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new ci(r,o,{type:zi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=cp;this.highPassUniforms=fs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ue({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new j(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=fl;this.copyUniforms=fs.clone(h.uniforms),this.blendMaterial=new Ue({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:as,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ht,this.oldClearAlpha=1,this.basic=new Pt,this.fsQuad=new ds(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new j(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ue({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new j(.5,.5)},direction:{value:new j(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};kr.BlurDirectionX=new j(1,0);kr.BlurDirectionY=new j(0,1)});var fp,dp=Tt(()=>{fp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var xl,pp=Tt(()=>{ce();Fr();dp();xl=class extends Bi{constructor(){super();let t=fp;this.uniforms=fs.clone(t.uniforms),this.material=new tl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===de&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Su?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Eu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var yl,mp=Tt(()=>{yl=class{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.mouseLeft=!1,this.mouseRight=!1,this.clicked=!1,this.locked=!1,this.active=!1,this.onUnlock=null,this.moveX=0,this.moveY=0,this.lookX=0,this.lookY=0,this.jump=!1,this.jumpPressed=!1,this.action=!1,this.actionPressed=!1,this.sprint=!1,this.handbrake=!1,this.hornPressed=!1,this.pausePressed=!1,this.mutePressed=!1,this.vehiclePressed=!1,this._padPrev=[],this.usedPad=!1,window.addEventListener("keydown",e=>{e.target&&e.target.tagName==="INPUT"||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e.code)&&e.preventDefault(),this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code))}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseLeft=!1,this.mouseRight=!1}),t.addEventListener("mousedown",e=>{if(this.active&&(e.button===0&&(this.mouseLeft=!0,this.clicked=!0),e.button===2&&(this.mouseRight=!0),!this.locked&&t.requestPointerLock))try{let i=t.requestPointerLock();i&&i.catch&&i.catch(()=>{})}catch{}}),window.addEventListener("mouseup",e=>{e.button===0&&(this.mouseLeft=!1),e.button===2&&(this.mouseRight=!1)}),t.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("mousemove",e=>{this.active&&(this.locked||this.mouseRight)&&(this.mouseDX+=e.movementX||0,this.mouseDY+=e.movementY||0)}),document.addEventListener("pointerlockchange",()=>{let e=this.locked;this.locked=document.pointerLockElement===t,e&&!this.locked&&this.active&&this.onUnlock&&this.onUnlock()})}releasePointer(){document.pointerLockElement&&document.exitPointerLock()}update(){let t=this.keys,e=this.pressed,i=0,n=0;(t.has("KeyA")||t.has("ArrowLeft"))&&(i-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(i+=1),(t.has("KeyW")||t.has("ArrowUp"))&&(n+=1),(t.has("KeyS")||t.has("ArrowDown"))&&(n-=1);let r=0,o=0;t.has("KeyQ")&&(r-=1),t.has("KeyE")&&(r+=1);let a=t.has("Space"),l=e.has("Space"),c=this.mouseLeft||t.has("KeyF")||t.has("Enter"),h=this.clicked||e.has("KeyF")||e.has("Enter"),u=t.has("ShiftLeft")||t.has("ShiftRight"),d=e.has("KeyB"),f=e.has("Escape")||e.has("KeyP"),g=e.has("KeyM"),x=e.has("KeyC"),m=t.has("KeyX");this.homePressed=e.has("KeyH");let p=navigator.getGamepads?navigator.getGamepads():[],y=null;for(let _ of p)if(_&&_.connected&&_.mapping==="standard"){y=_;break}if(y){let _=b=>Math.abs(b)<.18?0:b,P=_(y.axes[0]),E=_(y.axes[1]);(P||E)&&(i=P,n=-E,this.usedPad=!0),r+=_(y.axes[2])*1.6,o+=_(y.axes[3])*1.2;let T=b=>!!(y.buttons[b]&&y.buttons[b].pressed),R=b=>T(b)&&!this._padPrev[b];T(0)&&(a=!0),R(0)&&(l=!0),(T(2)||T(7)||T(5))&&(c=!0),(R(2)||R(7)||R(5))&&(h=!0),(T(1)||T(6))&&(u=!0),R(3)&&(d=!0),R(9)&&(f=!0),(R(8)||R(12))&&(x=!0),T(13)&&(m=!0),this._padPrev=y.buttons.map(b=>b.pressed),(T(0)||T(2))&&(this.usedPad=!0)}let v=Math.hypot(i,n);v>1&&(i/=v,n/=v),this.moveX=i,this.moveY=n,this.lookX=r,this.lookY=o,this.jump=a,this.jumpPressed=l,this.action=c,this.actionPressed=h,this.sprint=u,this.hornPressed=d,this.pausePressed=f,this.mutePressed=g,this.vehiclePressed=x,this.handbrake=m}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0,this.clicked=!1}}});var DM,UM,kn,_l,gp=Tt(()=>{DM=[[4,null,7,null,12,null,7,4],[2,4,null,7,null,null,null,null],[4,null,9,null,12,null,9,4],[2,4,null,9,null,null,null,null],[5,null,9,null,12,null,9,5],[4,5,null,9,null,null,7,null],[7,null,11,null,14,null,11,7],[5,7,null,11,null,14,12,11]],UM=[0,0,-3,-3,-7,-7,-5,-5],kn=s=>440*Math.pow(2,(s-69)/12),_l=class{constructor(){this.ctx=null,this.muted=!1,this.musicOn=!0,this.voiceOn=!0,this._step=0,this._next=0,this._voice=null,this.intense=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let i=e.createDynamicsCompressor();this.master.connect(i),i.connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=.8,this.sfx.connect(this.master),this.music=e.createGain(),this.music.gain.value=this.musicOn?.5:0,this.music.connect(this.master);let n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=n.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;this.noiseBuf=n;let o=e.createBufferSource();o.buffer=n,o.loop=!0;let a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=500,a.Q.value=.7,this.windGain=e.createGain(),this.windGain.gain.value=0,o.connect(a),a.connect(this.windGain),this.windGain.connect(this.sfx),o.start(),this.windFilter=a,this._next=e.currentTime+.15,this._timer=setInterval(()=>this._schedule(),90)}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.9),t&&window.speechSynthesis&&speechSynthesis.cancel()}setMusic(t){this.musicOn=t,this.music&&(this.music.gain.value=t?.5:0)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend(),window.speechSynthesis&&speechSynthesis.cancel()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}tone(t,e,i={}){let n=this.ctx;if(!n)return;let r=(i.at!=null?i.at:n.currentTime)+(i.delay||0),o=n.createOscillator(),a=n.createGain();o.type=i.type||"sine",o.frequency.setValueAtTime(t,r),i.to&&o.frequency.exponentialRampToValueAtTime(Math.max(1,i.to),r+e);let l=i.vol!=null?i.vol:.3;a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(l,r+(i.attack||.006)),a.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(i.dest||this.sfx),o.start(r),o.stop(r+e+.05)}noise(t,e={}){let i=this.ctx;if(!i)return;let n=(e.at!=null?e.at:i.currentTime)+(e.delay||0),r=i.createBufferSource();r.buffer=this.noiseBuf;let o=i.createBiquadFilter();o.type=e.type||"bandpass",o.Q.value=e.q||1,o.frequency.setValueAtTime(e.f||1e3,n),e.to&&o.frequency.exponentialRampToValueAtTime(e.to,n+t);let a=i.createGain(),l=e.vol!=null?e.vol:.3;a.gain.setValueAtTime(l,n),a.gain.exponentialRampToValueAtTime(1e-4,n+t),r.connect(o),o.connect(a),a.connect(e.dest||this.sfx),r.start(n,Math.random()),r.stop(n+t+.05)}_schedule(){let t=this.ctx;if(!t||t.state!=="running")return;let e=60/124/2;for(this._next<t.currentTime-.5&&(this._next=t.currentTime+.05);this._next<t.currentTime+.25;){let i=this._step%64,n=i/8|0,r=i%8,o=this._next,a=this.music,l=48+UM[n];(r===0||r===3||r===6)&&this.tone(kn(l-12),e*1.3,{at:o,type:"triangle",vol:.22,dest:a}),r===4&&this.tone(kn(l),e*1.2,{at:o,type:"triangle",vol:.18,dest:a});let c=DM[n][r];c!=null&&(this.tone(kn(72+c),e*1.5,{at:o,type:"square",vol:.045,dest:a}),this.tone(kn(84+c),e*.9,{at:o,type:"sine",vol:.05,dest:a})),(r===0||r===4)&&this.tone(120,.14,{at:o,to:40,vol:.3,dest:a}),(r===2||r===6)&&this.noise(.09,{at:o,f:1800,q:.8,vol:.12,dest:a}),(r%2===1||this.intense>.5)&&this.noise(.03,{at:o,f:7e3,type:"highpass",vol:.05,dest:a}),this.intense>.5&&(r===3||r===7)&&this.tone(90,.1,{at:o,to:45,vol:.22,dest:a}),this._next+=e,this._step++}}wind(t){if(!this.windGain)return;let e=Math.min(1,Math.max(0,(t-12)/34));this.windGain.gain.value+=(e*.22-this.windGain.gain.value)*.1,this.windFilter.frequency.value=350+e*900}jump(){this.tone(260,.18,{to:640,vol:.22})}land(t){this.tone(t?110:150,.16,{to:45,vol:t?.5:.3}),this.noise(.1,{f:320,type:"lowpass",vol:t?.3:.15})}coin(t){let e=880*Math.pow(2,Math.min(t,12)/12);this.tone(e,.09,{type:"square",vol:.09}),this.tone(e*1.5,.2,{type:"square",vol:.09,delay:.07})}boing(){this.tone(170,.12,{to:520,vol:.35}),this.tone(520,.32,{to:240,vol:.3,delay:.1}),this.tone(300,.2,{to:420,vol:.2,delay:.38})}honk(){this.tone(392,.28,{type:"square",vol:.1}),this.tone(494,.28,{type:"square",vol:.1})}splash(){this.noise(.7,{f:2600,to:280,type:"lowpass",vol:.5})}pop(){this.tone(950,.07,{to:180,type:"square",vol:.2})}whoosh(){this.noise(.32,{f:380,to:1700,q:1.4,vol:.3})}cheer(){this.noise(.9,{f:900,to:2600,q:.6,vol:.2}),[0,4,7].forEach((t,e)=>this.tone(kn(76+t),.3,{type:"triangle",vol:.12,delay:e*.08}))}fanfare(){[0,4,7,12].forEach((t,e)=>this.tone(kn(72+t),.2,{type:"square",vol:.14,delay:e*.13})),[0,4,7,12].forEach(t=>this.tone(kn(72+t),.9,{type:"triangle",vol:.16,delay:.56})),this.noise(.5,{f:6e3,type:"highpass",vol:.12,delay:.56})}wham(){this.tone(95,.28,{to:38,vol:.55}),this.noise(.22,{f:900,to:180,type:"lowpass",vol:.45})}boom(){this.tone(140,.4,{to:38,vol:.5}),this.noise(.45,{f:500,to:90,type:"lowpass",vol:.45})}step(){this.noise(.04,{f:700,type:"lowpass",vol:.14})}hup(){this.tone(330,.1,{to:560,type:"triangle",vol:.18})}hello(t=0){this.tone(kn(79+t),.12,{type:"triangle",vol:.16}),this.tone(kn(84+t),.2,{type:"triangle",vol:.16,delay:.11})}door(){this.tone(180,.09,{to:90,vol:.3}),this.noise(.07,{f:400,type:"lowpass",vol:.25,delay:.05})}engine(t,e,i){let n=this.ctx;if(!n)return;if(!this._eng){let a=n.createOscillator(),l=n.createBiquadFilter(),c=n.createGain();a.type="sawtooth",l.type="lowpass",l.frequency.value=420,c.gain.value=0,a.connect(l),l.connect(c),c.connect(this.sfx),a.start(),this._eng={o:a,g:c}}let r=Math.min(Math.abs(e),36),o=this._eng;o.g.gain.value+=((t?.05+r*.002:0)-o.g.gain.value)*.15,o.o.frequency.value=46+r*3.4+(i?16:0)}firework(){this.tone(300,.35,{to:1400,vol:.12}),this.noise(.5,{f:1200,to:200,type:"lowpass",vol:.35,delay:.35})}speak(t,e=1,i=1){if(!(!this.voiceOn||this.muted||!window.speechSynthesis))try{let n=window.speechSynthesis;n.cancel();let r=new SpeechSynthesisUtterance(t.replace(/[^\w\s.,!?'-]/g,""));if(!this._voice){let o=n.getVoices();this._voice=o.find(a=>/en[-_]US/i.test(a.lang))||o.find(a=>/^en/i.test(a.lang))||null}this._voice&&(r.voice=this._voice),r.pitch=e,r.rate=i,r.volume=.95,n.speak(r)}catch{}}}});function ps(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function NM(s,t){return((t-s+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI}var Bt,yn,Ge,ku,Vs,We,yb,_n=Tt(()=>{Bt=(s,t,e)=>Math.max(t,Math.min(e,s)),yn=(s,t,e)=>s+(t-s)*e,Ge=(s,t,e,i)=>yn(s,t,1-Math.exp(-e*i)),ku=s=>s*s*(3-2*s);Vs=(s,t,e)=>s+NM(s,t)*e,We=(s,t)=>t[Math.floor(s()*t.length)%t.length],yb=Math.PI*2});function Xe(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function qe(s,{srgb:t=!0,repeat:e=!0,aniso:i=4}={}){let n=new hs(s);return t&&(n.colorSpace=Ke),e&&(n.wrapS=n.wrapT=_o),n.anisotropy=i,n}function Hn(s,t,e,i,n,r=!0){let o=s.createLinearGradient(0,e,0,e+n);o.addColorStop(0,"#a6d6f8"),o.addColorStop(.55,"#4f82b6"),o.addColorStop(1,"#2a4567"),s.fillStyle=o,s.fillRect(t,e,i,n),r&&(s.save(),s.beginPath(),s.rect(t,e,i,n),s.clip(),s.fillStyle="rgba(255,255,255,0.3)",s.beginPath(),s.moveTo(t+i*.1,e+n),s.lineTo(t+i*.55,e),s.lineTo(t+i*.8,e),s.lineTo(t+i*.35,e+n),s.fill(),s.restore())}function vl(s,t,e,i,n,r){for(let o=0;o<i;o++)s.fillStyle=r[n()*r.length|0],s.fillRect(n()*t,n()*e,1+n()*2,1+n()*2)}function yp(s,t,e){let[r,o]=Xe(512,512),[a,l]=Xe(512,512);l.fillStyle="#000",l.fillRect(0,0,512,512);let c=()=>t()<.42,h=()=>xp[t()*xp.length|0];if(s===0){o.fillStyle="#e4dccf",o.fillRect(0,0,512,512),o.strokeStyle="rgba(0,0,0,0.11)",o.lineWidth=1;for(let u=0;u<512;u+=8){o.beginPath(),o.moveTo(0,u+.5),o.lineTo(512,u+.5),o.stroke();for(let d=u/8%2?8:0;d<512;d+=16)o.beginPath(),o.moveTo(d+.5,u),o.lineTo(d+.5,u+8),o.stroke()}for(let u=0;u<8;u++)for(let d=0;d<8;d++){let f=d*64,g=u*64,x=f+17,m=g+11,p=30,y=38;o.fillStyle="rgba(0,0,0,0.3)",o.fillRect(x-4,m-4,p+8,y+8),o.fillStyle="#ffffff",o.fillRect(x-3,m-3,p+6,y+6),Hn(o,x,m,p,y),o.fillStyle="#ffffff",o.fillRect(x+p/2-1,m,2,y),o.fillRect(x,m+y/2-1,p,2),o.fillStyle="#f6f1e6",o.fillRect(x-6,m+y+3,p+12,4),o.fillStyle="rgba(0,0,0,0.2)",o.fillRect(x-6,m+y+7,p+12,3),c()&&(l.fillStyle=h(),l.fillRect(x,m,p,y),l.fillStyle="#000",l.fillRect(x+p/2-1,m,2,y),l.fillRect(x,m+y/2-1,p,2))}}else if(s===1){o.fillStyle="#ece6da",o.fillRect(0,0,512,512),o.fillStyle="rgba(0,0,0,0.07)";for(let u=0;u<512;u+=32)o.fillRect(0,u,512,1);for(let u=0;u<512;u+=64)o.fillRect(u,0,1,512);for(let u=0;u<8;u++)for(let d=0;d<8;d++){let f=d*64,g=u*64,x=f+15,m=g+8,p=34,y=46;o.fillStyle="rgba(0,0,0,0.16)",o.fillRect(x-5,m-7,p+10,5),o.fillStyle="rgba(0,0,0,0.32)",o.fillRect(x-2,m-2,p+4,y+4),Hn(o,x,m,p,y),o.fillStyle="#f4efe4",o.fillRect(x,m+14,p,2),o.fillRect(x+p/2-1,m+14,2,y-14),o.fillStyle="#ffffff",o.fillRect(x-4,m+y+2,p+8,3),c()&&(l.fillStyle=h(),l.fillRect(x,m,p,y),l.fillStyle="#000",l.fillRect(x,m+14,p,2))}}else if(s===2){for(let u=0;u<8;u++)for(let d=0;d<8;d++){let f=d*64,g=u*64,x=o.createLinearGradient(0,g,0,g+64);x.addColorStop(0,"#c2e4fb"),x.addColorStop(.8,"#6ea3d2"),x.addColorStop(1,"#4a7aa8"),o.fillStyle=x,o.fillRect(f,g,64,64),t()<.35&&(o.fillStyle="rgba(255,255,255,0.3)",o.beginPath(),o.moveTo(f+6,g+64),o.lineTo(f+40,g),o.lineTo(f+58,g),o.lineTo(f+24,g+64),o.fill()),t()<.18&&(o.fillStyle="rgba(0,20,60,0.2)",o.fillRect(f,g,64,54)),o.fillStyle="#3f6c98",o.fillRect(f,g+64-9,64,9),c()&&(l.fillStyle=t()<.5?"#bcd6ff":"#ffe9b8",l.globalAlpha=.85,l.fillRect(f+2,g+4,60,49),l.globalAlpha=1)}o.fillStyle="#eef5fa";for(let u=0;u<512;u+=32)o.fillRect(u-1,0,2,512);for(let u=0;u<512;u+=64)o.fillRect(0,u,512,3);l.fillStyle="#000";for(let u=0;u<512;u+=32)l.fillRect(u-1,0,2,512)}else if(s===3){o.fillStyle="#f3efe6",o.fillRect(0,0,512,512);for(let u=0;u<8;u++){let d=u*64;o.fillStyle="rgba(0,0,0,0.28)",o.fillRect(0,d+12,512,36),Hn(o,0,d+14,512,32,!1),o.fillStyle="rgba(0,0,0,0.13)",o.fillRect(0,d+48,512,4);for(let f=0;f<8;f++){let g=f*64;t()<.3&&(o.fillStyle="rgba(255,255,255,0.28)",o.beginPath(),o.moveTo(g+4,d+46),o.lineTo(g+26,d+14),o.lineTo(g+40,d+14),o.lineTo(g+18,d+46),o.fill()),c()&&(l.fillStyle=h(),l.fillRect(g+2,d+14,60,32))}o.fillStyle="#f3efe6";for(let f=0;f<512;f+=16)o.fillRect(f-1,d+12,2,36)}l.fillStyle="#000";for(let u=0;u<512;u+=16)l.fillRect(u-1,0,2,512)}else{o.fillStyle="#e8dfcc",o.fillRect(0,0,512,512);for(let u=0;u<8;u++)for(let d=0;d<8;d++){let f=d*64,g=u*64;o.fillStyle="rgba(0,0,0,0.08)",o.fillRect(f,g,2,64),o.fillRect(f+62,g,2,64);for(let x of[11,36])o.fillStyle="rgba(0,0,0,0.3)",o.fillRect(f+x-1,g+5,19,48),Hn(o,f+x,g+6,17,46),c()&&(l.fillStyle=h(),l.fillRect(f+x,g+6,17,46));o.fillStyle="#9a8a68",o.fillRect(f+9,g+54,46,9),o.strokeStyle="#d8c9a2",o.lineWidth=1.5,o.beginPath();for(let x=0;x<4;x++)o.moveTo(f+11+x*11,g+62),o.lineTo(f+16.5+x*11,g+55),o.lineTo(f+22+x*11,g+62);o.stroke()}}return{map:qe(r,{aniso:e}),emissiveMap:qe(a,{aniso:e})}}function Vu(s,t){let[e,i]=Xe(1024,128),[n,r]=Xe(1024,128);r.fillStyle="#000",r.fillRect(0,0,1024,128);for(let o=0;o<4;o++){let[a,l,c]=zM[s*4+o],h=o*256;i.fillStyle="#cfc8bb",i.fillRect(h,0,256,128),i.fillStyle=l,i.fillRect(h,0,256,30);for(let u=0;u<16;u++)i.fillStyle=u%2?"#ffffff":l,i.fillRect(h+u*16,30,16,11);i.fillStyle="rgba(0,0,0,0.25)",i.fillRect(h,41,256,3),i.font='bold 24px "Arial Black", Impact, sans-serif',i.textAlign="center",i.textBaseline="middle",i.lineWidth=4,i.strokeStyle="rgba(0,0,0,0.55)",i.strokeText(a,h+128,16),i.fillStyle="#fff",i.fillText(a,h+128,16),r.font=i.font,r.textAlign="center",r.textBaseline="middle",r.fillStyle="#fff3c0",r.fillText(a,h+128,16),i.fillStyle="#3b3b44",i.fillRect(h+10,48,160,66),Hn(i,h+13,51,154,60),i.font='38px "Segoe UI Emoji", sans-serif',i.fillText(c,h+50,86),i.fillText(c,h+92,90),i.fillText(c,h+134,86),r.fillStyle="rgba(255,225,160,0.75)",r.fillRect(h+13,51,154,60),i.fillStyle="#3b3b44",i.fillRect(h+184,46,56,82),Hn(i,h+188,50,48,76),i.fillStyle="#e8d9a8",i.fillRect(h+190,86,4,12),r.fillStyle="rgba(255,225,160,0.55)",r.fillRect(h+188,50,48,76),i.fillStyle="#9d968a",i.fillRect(h,118,180,10)}return{map:qe(e,{aniso:t}),emissiveMap:qe(n,{aniso:t})}}function _p(s){let[t,e]=Xe(256,128),[i,n]=Xe(256,128);n.fillStyle="#000",n.fillRect(0,0,256,128),e.fillStyle="#e2dbcd",e.fillRect(0,0,256,128),e.fillStyle="rgba(0,0,0,0.1)";for(let r=0;r<128;r+=16)e.fillRect(0,r,256,1);e.fillStyle="rgba(0,0,0,0.18)",e.fillRect(0,0,256,6);for(let[r,o]of[[14,60],[182,60]])e.fillStyle="rgba(0,0,0,0.35)",e.fillRect(r-2,26,o+4,78),Hn(e,r,28,o,74),n.fillStyle="rgba(255,230,170,0.7)",n.fillRect(r,28,o,74);return e.fillStyle="#4a4036",e.fillRect(96,30,64,98),Hn(e,100,34,27,94),Hn(e,129,34,27,94),e.fillStyle="#c9a24a",e.fillRect(92,20,72,10),n.fillStyle="rgba(255,230,170,0.8)",n.fillRect(100,34,56,94),{map:qe(t,{aniso:s}),emissiveMap:qe(i,{aniso:s})}}function vp(s){let[t,e]=Xe(256,256);e.fillStyle="#7d7f86",e.fillRect(0,0,256,256),vl(e,256,256,3e3,s,["#74767d","#868890","#797b82","#8b8d95"]),e.fillStyle="rgba(0,0,0,0.1)";for(let i=0;i<256;i+=64)e.fillRect(i,0,2,256),e.fillRect(0,i,256,2);return qe(t,{aniso:2})}function Mp(s,t){let[e,i]=Xe(256,256);return i.fillStyle="#3d4049",i.fillRect(0,0,256,256),vl(i,256,256,2500,s,["#353840","#454852","#40434c","#4b4e58"]),i.fillStyle="#f2c230",i.fillRect(124,0,3,256),i.fillRect(130,0,3,256),i.fillStyle="#e9e9e9",i.fillRect(62,20,3,90),i.fillRect(191,20,3,90),i.fillRect(62,148,3,90),i.fillRect(191,148,3,90),i.fillStyle="rgba(0,0,0,0.25)",i.fillRect(0,0,5,256),i.fillRect(251,0,5,256),qe(e,{aniso:t})}function bp(s,t){let[e,i]=Xe(256,256);i.fillStyle="#3d4049",i.fillRect(0,0,256,256),vl(i,256,256,2500,s,["#353840","#454852","#40434c","#4b4e58"]),i.fillStyle="#ececec";for(let n=0;n<9;n++){let r=22+n*24;i.fillRect(r,6,13,30),i.fillRect(r,220,13,30),i.fillRect(6,r,30,13),i.fillRect(220,r,30,13)}return qe(e,{aniso:t})}function Sp(s,t){let[e,i]=Xe(256,256);i.fillStyle="#c4c0b6",i.fillRect(0,0,256,256),vl(i,256,256,1500,s,["#b9b5ab","#cdc9bf","#c0bcb2"]),i.fillStyle="rgba(0,0,0,0.16)";for(let n=0;n<256;n+=64)i.fillRect(n,0,2,256),i.fillRect(0,n,256,2);return qe(e,{aniso:t})}function wp(s,t){let[e,i]=Xe(256,256);i.fillStyle="#62b84f",i.fillRect(0,0,256,256);for(let n=0;n<3500;n++)i.fillStyle=["#57ab45","#70c65b","#5db34a","#7fd066","#4f9f3f"][s()*5|0],i.fillRect(s()*256,s()*256,2,3+s()*4);return qe(e,{aniso:t})}function Ep(){let[t,e]=Xe(256,256),i=e.createImageData(256,256),n=i.data,r=(o,a)=>{let l=o/256*Math.PI*2,c=a/256*Math.PI*2;return Math.sin(l*3+c*2)*.5+Math.sin(l*7-c*5+1.3)*.25+Math.sin(l*2-c*9+4)*.2+Math.sin(l*13+c*11)*.1};for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=(r(a+1,o)-r(a-1,o))*2.2,c=(r(a,o+1)-r(a,o-1))*2.2,h=Math.hypot(l,c,1),u=(o*256+a)*4;n[u]=(-l/h*.5+.5)*255,n[u+1]=(-c/h*.5+.5)*255,n[u+2]=(1/h*.5+.5)*255,n[u+3]=255}return e.putImageData(i,0,0),qe(t,{srgb:!1,aniso:4})}function Tp(){let[s,t]=Xe(128,128),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),qe(s,{repeat:!1})}function Rp(s){let[t,e,i,n,r]=Hu[s%Hu.length],[o,a]=Xe(512,256),l=a.createLinearGradient(0,0,512,256);l.addColorStop(0,n),l.addColorStop(1,"#ffffff"),a.fillStyle=n,a.fillRect(0,0,512,256),a.globalAlpha=.25,a.fillStyle=l,a.fillRect(0,0,512,256),a.globalAlpha=1,a.save(),a.translate(110,128),a.fillStyle="rgba(255,255,255,0.22)";for(let h=0;h<12;h++)a.rotate(Math.PI/6),a.beginPath(),a.moveTo(0,0),a.lineTo(260,-30),a.lineTo(260,30),a.fill();a.restore(),a.textAlign="center",a.textBaseline="middle",a.font='150px "Segoe UI Emoji", sans-serif',a.fillText(t,112,136),a.lineJoin="round",a.strokeStyle="rgba(0,0,0,0.6)",a.fillStyle=r;let c=52;for(a.font=`900 ${c}px "Arial Black", Impact, sans-serif`;a.measureText(e).width>280&&c>20;)c-=2,a.font=`900 ${c}px "Arial Black", Impact, sans-serif`;for(a.lineWidth=8,a.strokeText(e,355,96),a.fillText(e,355,96),c=34,a.font=`900 ${c}px "Arial Black", Impact, sans-serif`;a.measureText(i).width>280&&c>14;)c-=2,a.font=`900 ${c}px "Arial Black", Impact, sans-serif`;return a.lineWidth=6,a.fillStyle="#ffffff",a.strokeText(i,355,162),a.fillText(i,355,162),a.strokeStyle="#fff",a.lineWidth=10,a.strokeRect(5,5,502,246),qe(o,{repeat:!1,aniso:4})}function an(s,{w:t=512,h:e=128,color:i="#fff",stroke:n="#222",bg:r=null,font:o='Impact, "Arial Black", sans-serif',size:a=90,italic:l=!0}={}){let[c,h]=Xe(t,e);r&&(h.fillStyle=r,h.fillRect(0,0,t,e)),h.textAlign="center",h.textBaseline="middle",h.lineJoin="round";let u=a,d=()=>{h.font=`${l?"italic ":""}900 ${u}px ${o}`};for(d();h.measureText(s).width>t-30&&u>12;)u-=3,d();return h.lineWidth=Math.max(6,u*.2),h.strokeStyle=n,h.strokeText(s,t/2,e/2+2),h.fillStyle=i,h.fillText(s,t/2,e/2+2),qe(c,{repeat:!1})}var xp,zM,Hu,Ap,Hr=Tt(()=>{ce();xp=["#ffd98a","#ffe9b8","#fff2d6","#ffc56e","#cfe6ff","#ffe0a0"];zM=[["PIZZA","#e8452c","\u{1F355}"],["TOYS","#2c9be8","\u{1F9F8}"],["ICE CREAM","#ff7eb6","\u{1F366}"],["COMICS","#8a4be8","\u{1F4A5}"],["PETS","#35b85a","\u{1F436}"],["DONUTS","#ff9a1f","\u{1F369}"],["BOOKS","#1fb8a6","\u{1F4DA}"],["TACOS","#e8b01f","\u{1F32E}"]];Hu=[["\u{1F355}","EAT MORE","PIZZA!","#e8452c","#ffe14d"],["\u{1F996}","DINO DENTIST","ROAR-ING SMILES!","#2fa84f","#ffffff"],["\u{1F34C}","BANANA PHONE","RING RING!","#ffd61f","#7a3cc9"],["\u{1F431}","CAT YOGA","MEOW-MASTE","#ff7eb6","#ffffff"],["\u{1F9E6}","STINKY SOCKS","50% SMELLIER!","#1fb8a6","#fff27a"],["\u{1F680}","MOON BURGERS","OUT OF THIS WORLD","#3a3fd1","#ffd61f"],["\u{1F986}","QUACK COLA","FIZZY & QUACKY","#ff8a1f","#ffffff"],["\u{1F916}","ROBOT HUGS","BEEP BOOP SQUEEZE","#8a4be8","#b8ffea"]],Ap=Hu.length});function Ip(s,t){Pp.add(s+","+t)}var Ne,Ml,ni,He,Ve,ae,xe,se,Kt,ie,Zt,kt,gs,Qe,Xi,Pp,BM,ms,OM,FM,bl,Ci=Tt(()=>{ce();_n();Hr();Ne=64,Ml=20,ni=84,He=9,Ve=21,ae=(He*ni+Ml)/2,xe=(Ve*ni+Ml)/2,se=s=>-ae+10+s*ni,Kt=s=>-xe+10+s*ni,ie=s=>-ae+20+s*ni,Zt=s=>-xe+20+s*ni,kt={i0:3,i1:5,j0:5,j1:9,x0:ie(3),x1:ie(5)+Ne,z0:Zt(5),z1:Zt(9)+Ne},gs=-2,Qe=6,Xi=(s,t)=>s>=kt.i0&&s<=kt.i1&&t>=kt.j0&&t<=kt.j1,Pp=new Set;BM=(s,t)=>Pp.has(s+","+t),ms=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[],this.count=0}quad(t,e,i,n,r,o,a,l,c,h,u,d,f=1){let g=this.count;this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],i[0],i[1],i[2],n[0],n[1],n[2]);for(let y=0;y<4;y++)this.n.push(r,o,a);this.uv.push(l,c,h,c,h,u,l,u);let[x,m,p]=d;this.c.push(x*f,m*f,p*f,x*f,m*f,p*f,x,m,p,x,m,p),this.i.push(g,g+1,g+2,g,g+2,g+3),this.count+=4}walls(t,e,i,n,r,o,a,l,c,h,u,d=1){let f=i-t,g=n-e,x=h,m=h+(o-r)/l;this.quad([t,r,n],[i,r,n],[i,o,n],[t,o,n],0,0,1,c,x,c+f/a,m,u,d),this.quad([i,r,e],[t,r,e],[t,o,e],[i,o,e],0,0,-1,c,x,c+f/a,m,u,d),this.quad([i,r,n],[i,r,e],[i,o,e],[i,o,n],1,0,0,c,x,c+g/a,m,u,d),this.quad([t,r,e],[t,r,n],[t,o,n],[t,o,e],-1,0,0,c,x,c+g/a,m,u,d)}flat(t,e,i,n,r,o,a,l,c,h){this.quad([t,r,n],[i,r,n],[i,r,e],[t,r,e],0,1,0,o,a,l,c,h)}flatR(t,e,i,n,r,o,a,l,c,h){this.quad([t,r,e],[t,r,n],[i,r,n],[i,r,e],0,1,0,o,a,l,c,h)}flatW(t,e,i,n,r,o,a){this.flat(t,e,i,n,r,t/o,-n/o,i/o,-e/o,a)}box(t,e,i,n,r,o,a,l=1){this.walls(t,i,n,o,e,r,1,1,0,0,a,l),this.flat(t,i,n,o,r,0,0,1,1,a)}build(){let t=new _e;return t.setAttribute("position",new Nt(this.p,3)),t.setAttribute("normal",new Nt(this.n,3)),t.setAttribute("uv",new Nt(this.uv,2)),t.setAttribute("color",new Nt(this.c,3)),t.setIndex(this.i),t.computeBoundingSphere(),t.computeBoundingBox(),t}},OM=[["#c25a40","#a84c35","#d68a5e","#e6c092","#99604a","#ecd4ae","#b8503e","#d9a066"],["#f0e8d8","#dedad0","#f8eeda","#d2cabd","#efe1c6","#e2e8ee"],["#ffffff","#c4ecff","#aaffea","#ffe6b4","#d6dcff","#ffcfde","#b8f0c8"],["#ffffff","#f8ecd8","#e2ecf6","#ffdcc4","#dcf4e4","#ffe9a8"],["#efe2c8","#dfccac","#cfbd9f","#f6ecdc","#c0ccd4","#e8c8a8"]],FM=s=>[s.r,s.g,s.b],bl=class{constructor(t,e){this.scene=t,this.rnd=ps(20240607),this.colliders=[],this.hash=new Map,this.HC=42,this.rooftops=[],this.billboards=[],this.props={tanks:[],acs:[],antennas:[]},this.nightMats=[],this.cityMeshes=[],this.res={ground:!1,wall:!1,ceil:!1,nx:0,nz:0,box:null},this.chunks=new Map,this.spawn=new A(0,.2,27),this._materials(e),this._ground(e),this._city()}addCollider(t,e,i,n,r,o,a=!1){let l={minX:t,minY:e,minZ:i,maxX:n,maxY:r,maxZ:o,building:a};this.colliders.push(l);let c=this.HC;for(let h=Math.floor(t/c);h<=Math.floor(n/c);h++)for(let u=Math.floor(i/c);u<=Math.floor(o/c);u++){let d=(h+100)*1e3+u+100,f=this.hash.get(d);f||(f=[],this.hash.set(d,f)),f.push(l)}return l}groundHeight(t,e){if(Math.abs(t)>ae+Qe||Math.abs(e)>xe+Qe)return-50;if(t>kt.x0&&t<kt.x1&&e>kt.z0&&e<kt.z1||Math.abs(t)>ae||Math.abs(e)>xe)return .2;let i=t+ae-Ml,n=e+xe-Ml,r=i-Math.floor(i/ni)*ni,o=n-Math.floor(n/ni)*ni;return r<Ne&&o<Ne&&i>=0&&n>=0?.2:0}onIsland(t,e){return Math.abs(t)<=ae+Qe&&Math.abs(e)<=xe+Qe}collideSphere(t,e){let i=this.res;i.ground=i.wall=i.ceil=!1,i.box=null,i.nx=i.nz=0;let n=this.HC,r=Math.floor((t.x-e)/n),o=Math.floor((t.x+e)/n),a=Math.floor((t.z-e)/n),l=Math.floor((t.z+e)/n);for(let c=r;c<=o;c++)for(let h=a;h<=l;h++){let u=this.hash.get((c+100)*1e3+h+100);if(u)for(let d=0;d<u.length;d++){let f=u[d];if(t.y-e>f.maxY||t.y+e<f.minY)continue;let g=Bt(t.x,f.minX,f.maxX),x=Bt(t.y,f.minY,f.maxY),m=Bt(t.z,f.minZ,f.maxZ),p=t.x-g,y=t.y-x,v=t.z-m,_=p*p+y*y+v*v;if(_>=e*e)continue;let P=0,E=0,T=0;if(_>1e-10){let R=Math.sqrt(_);P=p/R,E=y/R,T=v/R;let b=e-R;t.x+=P*b,t.y+=E*b,t.z+=T*b}else{let R=t.x-f.minX,b=f.maxX-t.x,M=t.z-f.minZ,I=f.maxZ-t.z,L=f.maxY-t.y,D=f.minY>.5?t.y-f.minY:1e9,N=Math.min(R,b,M,I,L,D);N===L?(E=1,t.y=f.maxY+e):N===R?(P=-1,t.x=f.minX-e):N===b?(P=1,t.x=f.maxX+e):N===M?(T=-1,t.z=f.minZ-e):N===I?(T=1,t.z=f.maxZ+e):(E=-1,t.y=f.minY-e)}E>.5?i.ground=!0:E<-.5?i.ceil=!0:(i.wall=!0,i.box=f,Math.abs(P)>Math.abs(T)?(i.nx=Math.sign(P),i.nz=0):(i.nx=0,i.nz=Math.sign(T)))}}return i}pointInside(t,e,i){let n=this.hash.get((Math.floor(t/this.HC)+100)*1e3+Math.floor(i/this.HC)+100);if(!n)return null;for(let r=0;r<n.length;r++){let o=n[r];if(t>o.minX&&t<o.maxX&&e>o.minY&&e<o.maxY&&i>o.minZ&&i<o.maxZ)return o}return null}floorBelow(t,e,i){let n=Math.max(this.groundHeight(t,i),gs),r=this.hash.get((Math.floor(t/this.HC)+100)*1e3+Math.floor(i/this.HC)+100);if(r)for(let o=0;o<r.length;o++){let a=r[o];t>a.minX&&t<a.maxX&&i>a.minZ&&i<a.maxZ&&a.maxY<=e+.3&&a.maxY>n&&(n=a.maxY)}return n}rayDist(t,e,i,n,r,o,a){for(let l=.8;l<=a;l+=.8){if(this.pointInside(t+n*l,e+r*l,i+o*l))return l-.8;if(e+r*l<.3)return l-.4}return a}_materials(t){let e=this.rnd,i=this.mats={},n=(r,o)=>{let a=new St({map:r.map,emissiveMap:r.emissiveMap,emissive:16777215,emissiveIntensity:0,vertexColors:!0});return this.nightMats.push([a,o]),a};for(let r=0;r<5;r++)i["f"+r]=n(yp(r,e,t),1.15);i.shop0=n(Vu(0,t),1.5),i.shop1=n(Vu(1,t),1.5),i.lobby=n(_p(t),1.3),i.roof=new St({map:vp(e),vertexColors:!0}),i.trim=new St({vertexColors:!0}),i.road=new St({map:Mp(e,t),vertexColors:!0}),i.cross=new St({map:bp(e,t),vertexColors:!0}),i.walk=new St({map:Sp(e,t),vertexColors:!0}),i.grass=new St({map:wp(e,t),vertexColors:!0})}_buf(t,e,i){let n=(t/3|0)+","+(e/3|0),r=this.chunks.get(n);return r||(r={},this.chunks.set(n,r)),r[i]||(r[i]=new ms)}_ground(t){let e=[1,1,1],i=new ms,n=new ms,r=new ms,o=new ms,a=new ms;for(let m=0;m<=He;m++)for(let p=0;p<=Ve;p++){let y=se(m),v=Kt(p);n.flat(y-10,v-10,y+10,v+10,0,0,0,1,1,e),p<Ve&&i.flat(y-10,v+10,y+10,v+74,0,0,0,1,3.2,e),m<He&&i.flatR(y+10,v-10,y+74,v+10,0,0,0,1,3.2,e)}let l=[.62,.61,.58];for(let m=0;m<He;m++)for(let p=0;p<Ve;p++){if(Xi(m,p))continue;let y=ie(m),v=Zt(p);r.flatW(y,v,y+Ne,v+Ne,.2,8,e),a.walls(y,v,y+Ne,v+Ne,0,.2,1,1,0,0,l)}let c=kt;r.flatW(c.x0,c.z0,c.x1,c.z1,.2,8,e),a.walls(c.x0,c.z0,c.x1,c.z1,0,.2,1,1,0,0,l),o.flatW(c.x0+4,c.z0+4,c.x1-4,c.z1-4,.24,14,e);let h=ae,u=xe,d=Qe;r.flatW(-h-d,-u-d,-h,u+d,.2,8,e),r.flatW(h,-u-d,h+d,u+d,.2,8,e),r.flatW(-h,-u-d,h,-u,.2,8,e),r.flatW(-h,u,h,u+d,.2,8,e),a.walls(-h-d,-u-d,h+d,u+d,-7,.2,1,1,0,0,[.5,.5,.52],.6);let f=(m,p)=>{let y=new nt(m.build(),p);return y.receiveShadow=!0,y.matrixAutoUpdate=!1,this.scene.add(y),y};f(i,this.mats.road),f(n,this.mats.cross),f(r,this.mats.walk),f(o,this.mats.grass),f(a,this.mats.trim);let g=Ep();g.repeat.set(260,260),this.waterMat=new Ur({color:3117014,specular:12576511,shininess:90,normalMap:g,normalScale:new j(.7,.7)});let x=new nt(new ge(9e3,9e3),this.waterMat);x.rotation.x=-Math.PI/2,x.position.y=gs,x.receiveShadow=!1,this.scene.add(x),this.water=x}_city(){for(let t=0;t<Ve;t++)for(let e=0;e<He;e++)Xi(e,t)||this._block(e,t);for(let t of this.chunks.values())for(let e in t){let i=new nt(t[e].build(),this.mats[e]);i.castShadow=e!=="roof",i.receiveShadow=!0,i.matrixAutoUpdate=!1,this.scene.add(i),this.cityMeshes.push(i)}this.chunks=null}_block(t,e){if(!this._dry&&BM(t,e)){let g={chunks:this.chunks,colliders:this.colliders,hash:this.hash,rooftops:this.rooftops,billboards:this.billboards,props:this.props};Object.assign(this,{chunks:new Map,colliders:[],hash:new Map,rooftops:[],billboards:[],props:{tanks:[],acs:[],antennas:[]},_dry:!0}),this._block(t,e),Object.assign(this,g,{_dry:!1});return}let i=this.rnd,n=ie(t)+3.5,r=Zt(e)+3.5;if(t===4&&e===12){let g=ie(t)+32,x=Zt(e)+32;this._building(t,e,g-22.5,x-22.5,g+22.5,x+22.5,291.6,2,new ht("#ffe2a0"),{tiers:[[0,4.6,151.6],[6,151.6,232.1],[12,232.1,291.6]],noProps:!0,spire:52});return}if(t===4&&e===10){let g=ie(t)+32,x=Zt(e)+32;this._building(t,e,g-22.5,x-22.5,g+22.5,x+22.5,46.6,1,new ht("#f2e6d0"),{noProps:!0,start:!0});return}let o=Math.exp(-(((e-12.5)/2.6)**2))*Math.exp(-(((t-4)/3.2)**2)),a=Math.exp(-(((e-18.5)/2.2)**2))*Math.exp(-(((t-4)/3)**2)),l=e>=4&&e<=10&&(t===2||t===6)?1:0,c=13+i()*26+o*(70+i()*150)+a*(60+i()*130)+l*(25+i()*30),h=c>90,u=h?i()<.55?1:2:We(i,[1,2,2,3]),d=h?i()<.55?1:2:We(i,[1,2,2,3]),f=g=>g===1?[[0,57]]:g===2?[[0,27],[30,57]]:[[0,18],[19.5,37.5],[39,57]];for(let[g,x]of f(u))for(let[m,p]of f(d)){let y=c*(.5+.8*i());h||(y=Math.min(y,85)),y=4.6+Math.max(2,Math.round((y-4.6)/3.5))*3.5;let v=n+g,_=n+x,P=r+m,E=r+p;x-g>=27&&i()<.25&&(i()<.5?v+=3:_-=3),p-m>=27&&i()<.25&&(i()<.5?P+=3:E-=3);let T=y>80?We(i,[2,2,4,3,2]):y>40?We(i,[0,1,2,3,4,1]):We(i,[0,0,1,0,3]),R=new ht(We(i,OM[T]));this._building(t,e,v,P,_,E,y,T,R,{commercial:i()<(o+a>.1?.85:.5),hot:o+a,edgeW:v===n,edgeE:_===n+57})}}_building(t,e,i,n,r,o,a,l,c,h={}){let u=this.rnd,d=FM(c),f=this._buf(t,e,"f"+l),g=this._buf(t,e,"trim"),x=this._buf(t,e,"roof"),m=(u()*8|0)/8,p=(u()*8|0)/8,y=d.map(F=>F*.72),v=[.75+u()*.25,.75+u()*.25,.75+u()*.25];h.start&&(u(),u()),h.commercial?this._buf(t,e,"shop"+(u()*2|0)).walls(i,n,r,o,.2,4.6,48,4.4,(u()*4|0)/4,0,[1,1,1],.85):this._buf(t,e,"lobby").walls(i,n,r,o,.2,4.6,12,4.4,0,0,d.map(F=>F*.5+.5),.85),g.box(i-.25,4.45,n-.25,r+.25,4.8,o+.25,y);let _=h.tiers,P=Math.min(r-i,o-n);if(!_)if(a>85&&P>=24){let F=_t=>4.6+Math.round((_t-4.6)/3.5)*3.5,Y=F(a*(.5+u()*.2)),k=F(a*(.8+u()*.1)),et=P>=54?We(u,[3,6]):3,lt=et+(P>=54?We(u,[3,6]):3);_=[[0,4.6,Y],[et,Y,k],[lt,k,a]]}else _=[[0,4.6,a]];let E,T,R,b,M=a;for(let[F,Y,k]of _)E=i+F,T=n+F,R=r-F,b=o-F,M=k,f.walls(E,T,R,b,Y,k,24,28,m,p,d,.74),g.box(E-.35,k,T-.35,R+.35,k+.6,b+.35,y),x.flatW(E,T,R,b,k+.62,6,v),this.addCollider(E,Y===4.6?0:Y,T,R,k+.6,b,!0);let I=M+.62,L=R-E,D=b-T,N=(E+R)/2,H=(T+b)/2;if(this.rooftops.push({x:N,z:H,y:I,w:L,d:D,i:t,j:e}),h.spire&&this.props.antennas.push([N,I,H,h.spire,2.2]),!h.noProps){if(a<80&&L>=12&&D>=12&&u()<.55){let Y=E+4+u()*(L-8),k=T+4+u()*(D-8);this.props.tanks.push([Y,I,k,.9+u()*.4]),this.addCollider(Y-1.8,I,k-1.8,Y+1.8,I+6.2,k+1.8)}let F=1+(u()*3|0);for(let Y=0;Y<F;Y++)this.props.acs.push([E+2+u()*(L-4),I,T+2+u()*(D-4),1.2+u()*1.6,.9+u()*.8]);if(a>100&&u()<.75&&this.props.antennas.push([N,I,H,12+u()*22,.5]),(h.hot>.2||u()<.06)&&a>34&&o-n>=18&&(h.edgeE||h.edgeW)&&u()<.5){let Y=Math.min(24,o-n-3),k=Y/2,et=h.edgeE;this.billboards.push({x:et?r+.5:i-.5,y:8+k/2+u()*Math.min(14,a-k-12),z:(n+o)/2,dir:et?1:-1,w:Y,h:k})}}}}});var Ye,Lp,Gs,kM,Sl,Dp=Tt(()=>{ce();_n();Ye=s=>new ht(s),Lp={day:{top:Ye("#2f7fe0"),hor:Ye("#bfe4ff"),sun:Ye("#fff3d8"),sunI:3,hs:Ye("#d4e9ff"),hg:Ye("#9a9c88"),hi:1.55,fog:Ye("#c3e2fa"),night:0,dir:new A(.45,.8,.4).normalize()},sunset:{top:Ye("#4a4aa8"),hor:Ye("#ffb07a"),sun:Ye("#ffad6b"),sunI:2.4,hs:Ye("#ffcdb0"),hg:Ye("#77627a"),hi:1.2,fog:Ye("#f2b693"),night:.45,dir:new A(.85,.28,.35).normalize()},night:{top:Ye("#070d30"),hor:Ye("#27367a"),sun:Ye("#a6bcff"),sunI:1.5,hs:Ye("#93a6f2"),hg:Ye("#4c4c7c"),hi:1.8,fog:Ye("#1b2758"),night:1,dir:new A(-.4,.75,-.3).normalize()}},Gs=[[0,"day"],[.46,"day"],[.55,"sunset"],[.63,"night"],[.88,"night"],[.94,"sunset"],[1,"day"]],kM=420,Sl=class{constructor(t){this.scene=t,this.tod=.08,this.night=0,this.dir=new A(.45,.8,.4).normalize(),t.fog=new ka(12837626,170,1750),this.hemi=new nl(13953535,10132616,1.5),t.add(this.hemi),this.sun=new sl(16774104,3),this.sun.castShadow=!0;let e=this.sun.shadow.camera;e.left=-75,e.right=75,e.top=75,e.bottom=-75,e.near=10,e.far=620,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.35,t.add(this.sun),t.add(this.sun.target),this.uniforms={top:{value:Ye("#2f7fe0")},hor:{value:Ye("#bfe4ff")},sunDir:{value:this.dir.clone()},sunCol:{value:Ye("#fff3d8")},stars:{value:0},time:{value:0}};let i=new Ue({uniforms:this.uniforms,side:ai,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`
        uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float stars; uniform float time;
        varying vec3 vDir;
        float hash(vec3 p){ p = fract(p*0.3183099+0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        void main(){
          vec3 d = normalize(vDir);
          float h = max(d.y, 0.0);
          vec3 col = mix(hor, top, pow(h, 0.5));
          col = mix(col, hor*0.9, smoothstep(0.0, -0.25, d.y));
          float s = max(dot(d, sunDir), 0.0);
          col += sunCol * (smoothstep(0.9993, 0.9996, s)*3.0 + pow(s, 14.0)*0.3 + pow(s, 120.0)*0.5);
          if (stars > 0.01) {
            vec3 g = floor(d*190.0); float r = hash(g);
            float st = step(0.9965, r) * (0.55 + 0.45*sin(time*2.5 + r*200.0));
            col += vec3(st) * stars * smoothstep(0.02, 0.3, d.y);
          }
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.dome=new nt(new ii(50,24,16),i),this.dome.frustumCulled=!1,this.dome.renderOrder=1e3,t.add(this.dome),this._a=new ht,this.cur={sunI:3,hi:1.5}}setShadows(t){this.sun.castShadow=t>0,t>0&&this.sun.shadow.mapSize.x!==t&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}update(t,e,i,n){this.tod=(this.tod+t/kM)%1;let r=0;for(;r<Gs.length-2&&this.tod>=Gs[r+1][0];)r++;let o=Lp[Gs[r][1]],a=Lp[Gs[r+1][1]],l=(this.tod-Gs[r][0])/(Gs[r+1][0]-Gs[r][0]);l=l*l*(3-2*l);let c=this.uniforms;c.top.value.copy(o.top).lerp(a.top,l),c.hor.value.copy(o.hor).lerp(a.hor,l),c.sunCol.value.copy(o.sun).lerp(a.sun,l),this.dir.copy(o.dir).lerp(a.dir,l).normalize(),c.sunDir.value.copy(this.dir),this.night=yn(o.night,a.night,l),c.stars.value=Math.max(0,this.night-.4)*1.6,c.time.value=n,this.scene.fog.color.copy(o.fog).lerp(a.fog,l),this.hemi.color.copy(o.hs).lerp(a.hs,l),this.hemi.groundColor.copy(o.hg).lerp(a.hg,l),this.hemi.intensity=yn(o.hi,a.hi,l),this.sun.color.copy(o.sun).lerp(a.sun,l),this.sun.intensity=yn(o.sunI,a.sunI,l);let h=Math.round(e.x/4)*4,u=Math.round(e.y/4)*4,d=Math.round(e.z/4)*4;this.sun.target.position.set(h,u,d),this.sun.position.set(h+this.dir.x*300,u+this.dir.y*300,d+this.dir.z*300),this.dome.position.copy(i.position)}}});var Oi,Gu,wl,El,Up=Tt(()=>{ce();Hr();Oi=1500,Gu=[16731501,16765501,4054148,4040191,12086271,16747069,16777215],wl=new ht,El=class{constructor(t){this.scene=t,this.shake=0,this.n=0,this.pos=new Float32Array(Oi*3),this.col=new Float32Array(Oi*3),this.size=new Float32Array(Oi),this.alpha=new Float32Array(Oi),this.vel=new Float32Array(Oi*3),this.life=new Float32Array(Oi),this.max=new Float32Array(Oi),this.grav=new Float32Array(Oi),this.drag=new Float32Array(Oi),this.s0=new Float32Array(Oi),this.grow=new Float32Array(Oi);let e=new _e;e.setAttribute("position",new be(this.pos,3)),e.setAttribute("aColor",new be(this.col,3)),e.setAttribute("aSize",new be(this.size,1)),e.setAttribute("aAlpha",new be(this.alpha,1)),this.uniforms={uScale:{value:600}};let i=new Ue({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aColor; attribute float aSize; attribute float aAlpha; uniform float uScale; varying vec3 vC; varying float vA;
        void main(){ vC = aColor; vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = aSize * uScale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vC; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5 || vA <= 0.0) discard; gl_FragColor = vec4(vC, smoothstep(0.5, 0.38, d) * vA);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.points=new Ga(e,i),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.words=[],this.texCache=new Map;for(let n=0;n<12;n++){let r=new Lr(new Bs({transparent:!0,depthTest:!1,fog:!1}));r.visible=!1,r.renderOrder=999,t.add(r),this.words.push({s:r,t:0,life:0,size:1,vy:0})}}spawn(t,e,i,n,r,o,a,l,c,h=0,u=0,d=0){let f=this.n;this.n=(this.n+1)%Oi,this.pos[f*3]=t,this.pos[f*3+1]=e,this.pos[f*3+2]=i,this.vel[f*3]=n,this.vel[f*3+1]=r,this.vel[f*3+2]=o,wl.set(c),this.col[f*3]=wl.r,this.col[f*3+1]=wl.g,this.col[f*3+2]=wl.b,this.life[f]=a,this.max[f]=a,this.s0[f]=l,this.grav[f]=h,this.drag[f]=u,this.grow[f]=d}burst(t,e,i={}){let n=i.colors||[16777215],r=i.speed||6,o=i.up||0,a=i.life||.7,l=i.size||.35;for(let c=0;c<e;c++){let h=Math.random()*Math.PI*2,u=i.flat?0:Math.random()*2-1,d=Math.sqrt(1-u*u),f=r*(.35+Math.random()*.65);this.spawn(t.x,t.y,t.z,Math.cos(h)*d*f,u*f+o,Math.sin(h)*d*f,a*(.6+Math.random()*.6),l*(.6+Math.random()*.8),n[Math.random()*n.length|0],i.grav!=null?i.grav:12,i.drag||.5,i.grow||0)}}confetti(t,e=90){this.burst(t,e,{colors:Gu,speed:13,up:9,grav:14,life:1.8,size:.4,drag:1.2})}dust(t,e=16){this.burst(t,e,{colors:[14209732,12564648],speed:5,flat:!0,up:1,grav:-1,life:.6,size:.7,drag:2.5,grow:1.5})}splash(t,e=50){this.burst(t,e,{colors:[12576511,16777215,8373493],speed:9,up:11,grav:22,life:1.1,size:.5})}sparkle(t,e=16769357,i=10){this.burst(t,i,{colors:[e,16777215],speed:5,up:2,grav:4,life:.5,size:.3})}firework(t){let e=Gu[Math.random()*Gu.length|0];this.burst(t,110,{colors:[e,16777215],speed:24,grav:7,life:1.6,size:.9,drag:1.4})}pop(t,e,i="#ffe14d",n=3.2){let r=this.words.find(l=>!l.s.visible);r||(r=this.words.reduce((l,c)=>l.t>c.t?l:c));let o=t+i,a=this.texCache.get(o);a||(a=an(t,{color:i,stroke:"#1d1530",w:512,h:160,size:110}),this.texCache.set(o,a)),r.s.material.map=a,r.s.material.opacity=1,r.s.material.rotation=(Math.random()-.5)*.4,r.s.position.set(e.x,e.y,e.z),r.s.visible=!0,r.t=0,r.life=1,r.size=n}update(t,e,i){this.uniforms.uScale.value=i/(2*Math.tan(e.fov*Math.PI/360));let{pos:n,vel:r,life:o,max:a,size:l,alpha:c,s0:h,grav:u,drag:d,grow:f}=this;for(let x=0;x<Oi;x++){if(o[x]<=0){c[x]!==0&&(c[x]=0,l[x]=0);continue}o[x]-=t;let m=x*3,p=Math.max(0,1-d[x]*t);r[m]*=p,r[m+2]*=p,r[m+1]=r[m+1]*p-u[x]*t,n[m]+=r[m]*t,n[m+1]+=r[m+1]*t,n[m+2]+=r[m+2]*t;let y=Math.max(0,o[x]/a[x]);c[x]=Math.min(1,y*2.5),l[x]=h[x]*(1+f[x]*(1-y))}let g=this.points.geometry;g.attributes.position.needsUpdate=!0,g.attributes.aSize.needsUpdate=!0,g.attributes.aAlpha.needsUpdate=!0,g.attributes.aColor.needsUpdate=!0;for(let x of this.words){if(!x.s.visible)continue;x.t+=t;let m=x.t/x.life;if(m>=1){x.s.visible=!1;continue}let p=m<.2?m/.2*1.25:1.25-Math.min(1,(m-.2)/.15)*.25,y=x.s.position.distanceTo(e.position),v=x.size*p*Math.max(1,y/16);x.s.scale.set(v*3.2,v,1),x.s.position.y+=t*1.6,x.s.material.opacity=m>.65?1-(m-.65)/.35:1}this.shake=Math.max(0,this.shake-t*2.5)}}});function Vr(s,t){let e=Np.get(s);return e||(e=t(),Np.set(s,e)),e}function pe(s,t={}){return new Ri({color:s,roughness:.55,metalness:0,...t})}function ot(s,t,e,i=0,n=0,r=0,o=1,a=o,l=o){let c=new nt(t,e);return c.position.set(i,n,r),c.scale.set(o,a,l),c.castShadow=!0,s.add(c),c}function Fi(s,t=0,e=0,i=0){let n=new oe;return n.position.set(t,e,i),s.add(n),n}function Ws(s,t=.035){let e=[];s.traverse(i=>{i.isMesh&&!i.userData.noOutline&&!i.material.transparent&&e.push(i)});for(let i of e){i.geometry.boundingSphere||i.geometry.computeBoundingSphere();let n=i.geometry.boundingSphere.radius*Math.max(i.scale.x,i.scale.y,i.scale.z)||1,r=new nt(i.geometry,HM);r.scale.setScalar(1+t/n),r.userData.noOutline=!0,i.add(r)}}function Wr(s,t,e=15909526){let i=new oe,n=pe(s),r=pe(t),o=pe(e,{roughness:.6}),a=pe(1643302),l=pe(3812388),c=Fi(i,0,.8,0);ot(c,Wu(.25,.3),n,0,.27,0),ot(c,qi(.262,.262,.09,14),r,0,.07,0),ot(c,qi(.258,.2,.24,14),r,0,-.05,0);let h=Fi(c,0,.76,0);ot(h,xi(.36,20,16),o,0,0,0,1,.96,1),ot(h,new ii(.375,20,8,0,Math.PI*2,0,Math.PI*.5),n,0,.04,0).scale.set(1,.85,1),ot(h,Ot(.5,.05,.3),n,0,.08,.38).rotation.x=.12,ot(h,xi(.06),o,0,-.04,.35);let d=[];for(let b of[-1,1]){let M=ot(h,xi(.055),a,b*.13,0,.32,1,1.12,.6);M.userData.noOutline=!0,d.push(M)}let f=ot(h,new Fn(.1,.022,6,12,Math.PI),a,0,-.1,.33);f.rotation.z=Math.PI,f.userData.noOutline=!0;let g=(b,M,I,L,D,N,H,F,Y)=>{let k=Fi(c,b,M,0);ot(k,Wu(I,L),H,0,-(L/2+I)+.02,0);let et=Fi(k,0,-(L+I*2)+.06,0);ot(et,Wu(D,N),H,0,-(N/2+D)+.03,0);let lt=Y?ot(et,xi(.14),F,0,-(N+D*2)+.02,.05,1,.75,1.35):ot(et,xi(.095),F,0,-(N+D*2)+.04,0);return[k,et,lt]},[x,m,p]=g(.315,.45,.08,.2,.075,.18,n,o,!1),[y,v,_]=g(-.315,.45,.08,.2,.075,.18,n,o,!1),[P,E]=g(.13,.02,.1,.2,.09,.2,r,l,!0),[T,R]=g(-.13,.02,.1,.2,.09,.2,r,l,!0);return Ws(i,.03),{root:i,body:c,head:h,armL:x,armR:y,elbowL:m,elbowR:v,handL:p,handR:_,legL:P,legR:T,kneeL:E,kneeR:R,eyes:d,mA:n,mB:r}}var Np,xi,Ot,qi,Tl,Wu,Gr,HM,Xr=Tt(()=>{ce();Np=new Map;xi=(s,t=16,e=12)=>Vr(`s${s},${t},${e}`,()=>new ii(s,t,e)),Ot=(s,t,e)=>Vr(`b${s},${t},${e}`,()=>new Rt(s,t,e)),qi=(s,t,e,i=12)=>Vr(`c${s},${t},${e},${i}`,()=>new ve(s,t,e,i)),Tl=(s,t,e=12)=>Vr(`k${s},${t},${e}`,()=>new Ai(s,t,e)),Wu=(s,t)=>Vr(`p${s},${t}`,()=>new Dr(s,t,4,10)),Gr=(s,t,e=8,i=24)=>Vr(`t${s},${t},${e},${i}`,()=>new Fn(s,t,e,i));HM=new Pt({color:1643302,side:ai})});var xs,VM,zp,GM,WM,ln,Bp,Al,Op,Rl,Fp=Tt(()=>{ce();_n();Xr();Ci();xs=.7,VM=32,zp=9,GM=14,WM=11,ln=new A,Bp=new A,Al=new Je,Op=new gi,Rl=class{constructor(t,e,i,n,r=15217964,o=2915304){this.scene=t,this.world=e,this.fx=i,this.audio=n,this.pos=e.spawn.clone(),this.vel=new A,this.center=new A,this.yaw=0,this.state="air",this.airTime=1,this.coyote=0,this.speed=0,this.c={ground:!1,wall:!1,nx:0,nz:0,box:null},this.wallImpact=0,this.wn=new A(1,0,0),this.mant={from:new A,to:new A,t:0,dur:.3,keep:4},this.squash=0,this.animT=0,this.runPh=0,this.car=null,this.props=null,this.events=[],this.setColors(r,o),this.blob=new nt(new Ti(.75,20),new Pt({color:0,transparent:!0,opacity:.35,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.blob.renderOrder=2,t.add(this.blob)}setColors(t,e){this.model&&this.scene.remove(this.model.root),this.model=Wr(t,e),this.model.root.scale.setScalar(.88),this.scene.add(this.model.root)}setNight(t){let e=this.model;e.mA.emissive.copy(e.mA.color),e.mB.emissive.copy(e.mB.color),e.mA.emissiveIntensity=e.mB.emissiveIntensity=t*.28}teleport(t){this.pos.copy(t),this.vel.set(0,0,0),this.state="air",this.airTime=1}update(t,e,i){let n=this.vel,r=this.pos,o=Math.sin(i.yaw),a=Math.cos(i.yaw),l=-o*e.moveY+a*e.moveX,c=-a*e.moveY-o*e.moveX,h=Math.hypot(l,c);this.wallImpact=0;let u=-n.y;switch(this.state){case"ground":this._ground(t,e,l,c,h);break;case"air":this._air(t,e,l,c,h,u);break;case"mantle":this._mantleStep(t);break;case"drive":this.car.seat(r),n.copy(this.car.vel),this.yaw=this.car.yaw;break}let d=this.state!=="drive"&&this.state!=="mantle";if(d&&this._dynamic(),d&&r.y<gs+.3){Bp.set(r.x,gs+.2,r.z),this.fx.splash(Bp,50),this.audio.splash();let f=ae+Qe-1.5,g=xe+Qe-1.5;r.set(Bt(r.x,-f,f),.2,Bt(r.z,-g,g)),n.set(0,0,0),this.state="air",this.airTime=0}r.x>ae+980&&(r.x=ae+980,n.x>0&&(n.x=0)),this.center.set(r.x,r.y+xs,r.z),this.speed=n.length(),this._animate(t,h)}enterCar(t){this.car=t,t.driven=!0,this.state="drive",t.seat(this.pos),this.vel.set(0,0,0)}exitCar(){let t=this.car;t.driven=!1,t.exitSpot(this.pos),this.vel.set(t.vel.x*.4,5,t.vel.z*.4),this.yaw=t.yaw,this.state="air",this.airTime=0}_move(t){let e=this.vel,i=this.pos,n=this.world,r=Bt(Math.ceil(e.length()*t/.45),1,6),o=t/r,a=!1,l=!1,c=0,h=0,u=null;for(let f=0;f<r;f++){i.addScaledVector(e,o),ln.set(i.x,i.y+xs,i.z);let g=n.collideSphere(ln,xs);if(i.set(ln.x,ln.y-xs,ln.z),g.ground&&(a=!0,e.y<0&&(e.y=0)),g.ceil&&e.y>0&&(e.y=0),g.wall){l=!0,c=g.nx,h=g.nz,u=g.box;let m=e.x*c+e.z*h;m<0&&(this.wallImpact=Math.max(this.wallImpact,-m),e.x-=c*m,e.z-=h*m)}let x=n.groundHeight(i.x,i.z);x>-10&&i.y<=x&&(i.y=x,a=!0,e.y<0&&(e.y=0))}let d=this.c;d.ground=a,d.wall=l,d.nx=c,d.nz=h,d.box=u}_ground(t,e,i,n,r){let o=this.vel,a=e.sprint?GM:zp;if(o.x=Ge(o.x,i*a,12,t),o.z=Ge(o.z,n*a,12,t),o.y=-3,r>.1&&(this.yaw=Vs(this.yaw,Math.atan2(i,n),1-Math.exp(-14*t))),e.jumpPressed){o.y=WM,this.state="air",this.airTime=0,this.squash=-.3,this.audio.jump(),this.events.push("jump"),this._move(t);return}this._move(t);let l=this.c;if(l.wall&&l.box&&-(i*l.nx+n*l.nz)>.5){let c=l.box.maxY-this.pos.y;if(c>.3&&c<1.6&&this._mantle(l.nx,l.nz,l.box.maxY))return}l.ground?this.coyote=0:(this.coyote+=t,this.coyote>.12&&(this.state="air",this.airTime=.2,o.y=Math.max(o.y,-1)))}_air(t,e,i,n,r,o){let a=this.vel;this.airTime+=t,a.y=Math.max(-60,a.y-VM*t);let l=Math.hypot(a.x,a.z);if(r>.05){a.x+=i*22*t,a.z+=n*22*t;let h=Math.hypot(a.x,a.z),u=Math.max(l,zp);h>u&&(a.x*=u/h,a.z*=u/h)}l>2&&(this.yaw=Vs(this.yaw,Math.atan2(a.x,a.z),1-Math.exp(-9*t))),this._move(t);let c=this.c;if(c.ground){this._land(o);return}if(c.wall&&c.box){let h=c.box.maxY-this.pos.y,u=-(i*c.nx+n*c.nz);h>.3&&h<2&&(u>.2||this.wallImpact>2.5)&&this._mantle(c.nx,c.nz,c.box.maxY)}}_mantle(t,e,i){let n=this.pos,r=this.vel,o=this.world,a=n.x-t*1.6,l=n.z-e*1.6;if(!o.pointInside(a,i-.1,l)||o.pointInside(a,i+.9,l)||o.pointInside(a,i+1.8,l))return!1;let c=this.mant,h=i-n.y;return c.from.copy(n),c.to.set(a,i+.03,l),c.t=0,c.dur=.25+Bt(h,0,2)*.08,c.keep=Bt(Math.hypot(r.x,r.z),2,6),this.wn.set(t,0,e),this.state="mantle",this.yaw=Math.atan2(-t,-e),r.set(0,0,0),this.audio.hup(),!0}_mantleStep(t){let e=this.mant,i=this.pos;e.t+=t;let n=Math.min(1,e.t/e.dur),r=ku(Math.min(1,n*1.6)),o=ku(Bt((n-.25)/.75,0,1));i.set(yn(e.from.x,e.to.x,o),yn(e.from.y,e.to.y,r)+Math.sin(n*Math.PI)*.2,yn(e.from.z,e.to.z,o)),n>=1&&(this.state="ground",this.coyote=0,this.squash=.12,this.vel.set(-this.wn.x*e.keep,0,-this.wn.z*e.keep))}_land(t){this.state="ground",this.coyote=0,this.squash=Bt(t/40,.1,.5),t>22?(this.fx.dust(this.pos,18),this.audio.land(!0),this.fx.shake=Math.min(.8,t/60)):t>6&&(this.audio.land(!1),this.fx.dust(this.pos,6))}_dynamic(){if(!this.props)return;ln.set(this.pos.x,this.pos.y+xs,this.pos.z),(this.props.dynamic(ln,xs,this.vel)||this.car&&this.car.pushOut(ln,xs,this.vel))&&this.pos.set(ln.x,ln.y-xs,ln.z)}_animate(t,e){let i=this.model,n=this.vel,r=this.pos,o=this.state,a=this.animT+=t,l=Math.hypot(n.x,n.z),c=0,h=.12,u=0,d=-.12,f=-.2,g=-.2,x=0,m=0,p=0,y=0,v=0,_=0,P=0,E=0;if(o==="ground")if(l>1){this.runPh+=l*t*1.05;let H=this.runPh,F=Math.sin(H),Y=Math.min(1,l/9);x=F*Y,m=-F*Y,p=Math.max(0,-Math.cos(H))*1.2*Y,y=Math.max(0,Math.cos(H))*1.2*Y,c=-F*.8*Y,u=F*.8*Y,f=g=-.9*Y-.2,v=.06+l*.01,_=Math.abs(F)*.06}else c=Math.sin(a*1.6)*.05,u=-c,_=Math.sin(a*2.2)*.012,E=Math.sin(a*.7)*.05;else if(o==="air")if(n.y>2)h=1.6,d=-1.6,x=-.9,p=1.3,m=.4,y=.3,v=.1;else{let H=Math.sin(a*12);h=1.3+H*.3,d=-1.3+H*.3,x=Math.sin(a*10)*.4,m=-x,p=y=.5}else if(o==="mantle"){let H=Math.min(1,this.mant.t/this.mant.dur),F=Math.sin(H*Math.PI);c=u=yn(-2.7,-.4,H),h=.25,d=-.25,f=g=-.2-F*.8,x=-.2-F*1.3,m=x+.5,p=y=F*1.6,P=F*.35}else if(o==="drive"){let H=this.car.steer;c=-1.25+H*.35,u=-1.25-H*.35,h=.12,d=-.12,f=g=-.45,x=m=-1.45,p=y=1.15}let T=1-Math.exp(-18*t),R=(H,F,Y,k)=>{H.rotation.x+=(F-H.rotation.x)*T,H.rotation.y+=(Y-H.rotation.y)*T,H.rotation.z+=(k-H.rotation.z)*T};R(i.armL,c,0,h),R(i.armR,u,0,d),R(i.elbowL,f,0,0),R(i.elbowR,g,0,0),R(i.legL,x,0,0),R(i.legR,m,0,0),R(i.kneeL,p,0,0),R(i.kneeR,y,0,0),i.body.rotation.x+=(v-i.body.rotation.x)*T,i.body.position.y=.8+_,i.head.rotation.x+=(E-i.head.rotation.x)*T;let b=a%3.4<.12?.15:1.12;for(let H of i.eyes)H.scale.y+=(b-H.scale.y)*.5;let M=i.root;M.position.copy(r),o==="drive"?(Al.set(this.car.pitch,this.car.yaw,this.car.roll,"YXZ"),M.quaternion.setFromEuler(Al)):(Al.set(P,this.yaw,0,"YXZ"),Op.setFromEuler(Al),M.quaternion.slerp(Op,1-Math.exp(-14*t))),this.squash=Ge(this.squash,0,9,t);let I=.88,L=this.squash;M.scale.set(I*(1+L*.35),I*(1-L*.5),I*(1+L*.35)),M.updateMatrixWorld(!0);let D=this.world.floorBelow(r.x,r.y+.5,r.z),N=r.y-D;this.blob.position.set(r.x,D+.06,r.z),this.blob.scale.setScalar(Bt(1.25-N*.012,.5,1.25)),this.blob.material.opacity=Bt(.4-N*.004,.12,.4),this.blob.visible=D>gs+.1&&o!=="drive"}}});var Cl,kp=Tt(()=>{ce();_n();Cl=class{constructor(t,e){this.camera=t,this.world=e,this.yaw=Math.PI,this.pitch=.3,this.dist=9,this.idle=5,this.target=new A,this.first=!0,this.fov=62,this.sens=1}update(t,e,i,n){let r=e.mouseDX,o=e.mouseDY;r||o||e.lookX||e.lookY?(this.yaw-=r*.0026*this.sens+e.lookX*2.4*t,this.pitch+=o*.0022*this.sens+e.lookY*1.6*t,this.idle=0):this.idle+=t;let a=i.vel,l=Math.hypot(a.x,a.z),c=i.state,h=c==="drive";if(this.idle>(h?.3:.9)&&l>4){let E=-Math.sin(this.yaw),T=-Math.cos(this.yaw);if((a.x*E+a.z*T)/l>-.4){let b=(h?3.4:c==="air"?2.4:1.3)*Bt(l/12,.3,1);this.yaw=Vs(this.yaw,Math.atan2(-a.x,-a.z),1-Math.exp(-b*t))}this.pitch=Ge(this.pitch,.3,.8,t)}this.pitch=Bt(this.pitch,-.7,1.3);let u=i.pos.x,d=i.pos.y+1.55,f=i.pos.z;if(this.first)this.target.set(u,d,f),this.first=!1;else{let E=1-Math.exp(-16*t);this.target.x+=(u-this.target.x)*E,this.target.y+=(d-this.target.y)*E,this.target.z+=(f-this.target.z)*E}let g=Bt(8.5+i.speed*.075,8.5,12.5)+(h?2:0),x=Math.cos(this.pitch),m=Math.sin(this.yaw)*x,p=Math.sin(this.pitch),y=Math.cos(this.yaw)*x,v=Math.max(1.6,this.world.rayDist(this.target.x,this.target.y,this.target.z,m,p,y,g+.6)-.5);this.dist=v<this.dist?Ge(this.dist,v,30,t):Ge(this.dist,Math.min(v,g),3.5,t);let _=this.camera;_.position.set(this.target.x+m*this.dist,this.target.y+p*this.dist,this.target.z+y*this.dist),n>0&&(_.position.x+=(Math.random()-.5)*n*.5,_.position.y+=(Math.random()-.5)*n*.5),_.lookAt(this.target.x,this.target.y+.4,this.target.z);let P=62+Bt(i.speed-12,0,34)*.5;this.fov=Ge(this.fov,P,4,t),Math.abs(_.fov-this.fov)>.05&&(_.fov=this.fov,_.updateProjectionMatrix())}}});function Do(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new _e,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Hp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=Hp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Hp(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new be(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var Vp=Tt(()=>{ce()});function Yi(s){let t=[],e=[],i=[];for(let[n,r]of s){let o=n.index?n.toNonIndexed():n;n.index||o.computeVertexNormals();let a=o.attributes.position.array,l=o.attributes.normal.array;r!=null&&Vn.set(r);for(let c=0;c<a.length;c+=3)t.push(a[c],a[c+1],a[c+2]),e.push(l[c],l[c+1],l[c+2]),r==null?i.push(-1,0,0):i.push(Vn.r,Vn.g,Vn.b)}return{pos:t,nor:e,col:i}}var qu,XM,Vn,qM,YM,$M,ZM,Gp,Wp,Te,vn,Xu,ki,qr,KM,JM,QM,Xp,Pl,Il,qp=Tt(()=>{ce();_n();Ci();qu=7,XM=s=>Bt(Math.floor((s+xe)/(2*xe)*qu),0,qu-1),Vn=new ht,qM=new le,YM=new gi,$M=new A,ZM=new A,Gp=new Je,Wp=(s,t,e,i,n,r,o)=>(Gp.set(0,o,0),qM.compose($M.set(s,t,e),YM.setFromEuler(Gp),ZM.set(i,n,r))),Te=(s,t,e,i=0,n=0,r=0)=>new Rt(s,t,e).translate(i,n,r),vn=(s,t,e,i)=>new ve(s,t,e,i);Xu=11104575,ki=3093568,qr={bench:Yi([[Te(1.8,.08,.5,0,.48,.02),Xu],[Te(1.8,.42,.07,0,.84,-.24),Xu],[Te(.08,.64,.54,-.86,.32,0),ki],[Te(.08,.64,.54,.86,.32,0),ki]]),bin:Yi([[vn(.3,.25,.85,8).translate(0,.43,0),3116891],[vn(.33,.33,.1,8).translate(0,.9,0),ki]]),hydrant:Yi([[vn(.15,.19,.6,6).translate(0,.3,0),14826030],[new Ai(.17,.2,6).translate(0,.7,0),14826030],[vn(.07,.07,.52,5).rotateZ(Math.PI/2).translate(0,.42,0),14278114]]),mailbox:Yi([[Te(.56,.75,.5,0,.9,0),2381496],[vn(.28,.28,.5,8).rotateX(Math.PI/2).translate(0,1.27,0),2381496],[Te(.57,.1,.51,0,1.02,0),16777215],[Te(.5,.52,.08,0,.26,-.18),1785738],[Te(.5,.52,.08,0,.26,.18),1785738]]),news:Yi([[Te(.46,.9,.4,0,.45,0),null],[Te(.5,.06,.44,0,.93,0),ki],[Te(.3,.3,.02,0,.6,.21),14674418]]),planter:Yi([[Te(1.5,.5,.7,0,.25,0),12169894],[new us(.5,0).scale(1.35,.7,.62).translate(0,.72,0),5221958],...[[-.45,.1],[-.1,-.12],[.2,.14],[.5,-.05]].map(([s,t])=>[new Ka(.12).translate(s,1.02,t),null])]),grate:Yi([[new ge(1.5,1.5).rotateX(-Math.PI/2).translate(0,.03,0),4869976]]),shelter:Yi([[Te(3.6,.1,1.5,0,2.5,0),2923496],[Te(3.4,1.7,.05,0,1.35,-.68),12575733],[Te(.06,1.7,1.2,-1.72,1.35,0),16763167],...[[-1.72,-.68],[1.72,-.68],[-1.72,.68],[1.72,.68]].map(([s,t])=>[Te(.08,2.5,.08,s,1.25,t),ki]),[Te(2.4,.08,.4,.2,.5,-.4),Xu],[Te(.08,.5,.4,-.9,.25,-.4),ki],[Te(.08,.5,.4,1.3,.25,-.4),ki],[vn(.04,.04,2.9,5).translate(2.2,1.45,.5),ki],[vn(.3,.3,.06,10).rotateX(Math.PI/2).translate(2.2,2.75,.5),2923496],[Te(.34,.12,.08,2.2,2.75,.5),16777215]]),cart:Yi([[Te(1.9,.8,.95,0,.95,0),15921906],[Te(1.92,.22,.97,0,.75,0),15217964],[Te(.08,.55,.08,-.75,.28,0),ki],[Te(.06,.06,.9,1.05,1.15,0),ki],...[-.5,.5].map(s=>[vn(.32,.32,.1,8).rotateX(Math.PI/2).translate(.5,.32,s),ki]),[vn(.03,.03,1.5,5).translate(0,2.1,0),ki],[new Ai(1.35,.55,8).translate(0,2.95,0),null]]),arm:Yi([[Te(3,.1,.1,1.5,5.75,0),ki]]),head:Yi([[Te(.42,1.15,.36,0,5.2,0),2106414]]),lamp:Yi([[new Ti(.12,8),null]])},KM=[15217964,2915304,16763167,3520602,16747039],JM=[16736162,16765471,15217964,16777215,12086271],QM=[15217964,16763167,2923496,3520602],Xp={R:16726832,Y:16761375,G:3530858},Pl=class{constructor(t){this.z=Array.from({length:t},()=>({pos:[],nor:[],col:[]}))}add(t,e,i,n,r=0,o=null){let a=this.z[this.z.length>1?XM(n):0],l=Math.cos(r),c=Math.sin(r);o!=null&&Vn.set(o);for(let h=0;h<t.pos.length;h+=3){let u=t.pos[h],d=t.pos[h+2],f=t.nor[h],g=t.nor[h+2];a.pos.push(e+u*l+d*c,i+t.pos[h+1],n-u*c+d*l),a.nor.push(f*l+g*c,t.nor[h+1],-f*c+g*l),t.col[h]<0?a.col.push(Vn.r,Vn.g,Vn.b):a.col.push(t.col[h],t.col[h+1],t.col[h+2])}}meshes(t){let e=function(){this.array=null};return this.z.filter(i=>i.pos.length).map(i=>{let n=new _e;n.setAttribute("position",new Nt(i.pos,3).onUpload(e)),n.setAttribute("normal",new be(Int8Array.from(i.nor,o=>Math.round(o*127)),3,!0).onUpload(e)),n.setAttribute("color",new be(Uint8Array.from(i.col,o=>Math.round(o*255)),3,!0).onUpload(e)),n.computeBoundingSphere();let r=new nt(n,t);return r.matrixAutoUpdate=!1,r})}},Il=class{constructor(t){let e=t.scene,i=ps(31337),n=new Pl(qu),r=[],o=this.count={tree:0,bench:0,bin:0,hydrant:0,mailbox:0,news:0,planter:0,shelter:0,cart:0,signal:0},a={};this.lampMats={};for(let f of["aR","aY","aG","sR","sY","sG"])a[f]=new Pl(1),this.lampMats[f]=new Pt({color:Xp[f[1]]});let l=(f,g,x,m,p,y,v)=>{let _=f+x*3,P=g+m*3,E=Math.atan2(p,y);n.add(qr.arm,f,0,g,Math.atan2(-m,x)),n.add(qr.head,_,0,P,E),["R","Y","G"].forEach((T,R)=>a[v+T].add(qr.lamp,_+p*.19,5.56-R*.36,P+y*.19,E,16777215)),o.signal++};for(let f of t.streetTrees)f.s>.1&&n.add(qr.grate,f.x,.2,f.z);let c=13,h=new Array(c);for(let f=0;f<He;f++)for(let g=0;g<Ve;g++){if(Xi(f,g))continue;let x=ie(f),m=Zt(g),p=x+Ne,y=m+Ne;if(l(x+1.3,m+1.3,-1,0,0,-1,"a"),l(x+1.3,m+1.3,0,-1,-1,0,"s"),l(p-1.3,y-1.3,1,0,0,1,"a"),l(p-1.3,y-1.3,0,1,1,0,"s"),!(f===4&&g===10))for(let[v,_,P,E,T,R]of[[x,m,1,0,0,1],[p,m,0,1,-1,0],[p,y,-1,0,0,-1],[x,y,0,-1,1,0]]){h.fill(!1);for(let L of t.streetTrees){let D=L.x-v,N=L.z-_,H=D*P+N*E,F=D*T+N*R;F>0&&F<3&&H>4&&H<60&&(h[Bt(Math.floor((H-8)/4),0,c-1)]=h[Bt(Math.ceil((H-8)/4),0,c-1)]=!0)}let b=Math.atan2(T,R),M=()=>{let L=0;for(let D=0;D<c;D++)h[D]||L++;if(!L)return-1;L=i()*L|0;for(let D=0;D<c;D++)if(!h[D]&&L--===0)return h[D]=!0,D;return-1},I=(L,D,N,H,F=null,Y=0)=>{if(D<0)return!1;let k=8+D*4+Y;return n.add(qr[L],v+P*k+T*N,.2,_+E*k+R*N,H,F),o[L]++,!0};for(let L=0;L<2;L++)if(i()<.85){let D=M();if(D<0)break;let N=8+D*4+(i()-.5)*1.5,H=v+P*N+T*1.7,F=_+E*N+R*1.7;r.push({x:H,z:F,s:.8+i()*.4,c:i()<.08?16752331:i()<.07?16753981:We(i,[5221958,6275668,4168252,7327322,5748812])}),n.add(qr.grate,H,.2,F),o.tree++}if(i()<.13&&I("shelter",M(),1.35,b+Math.PI),i()<.07&&I("cart",M(),1.3,b,We(i,QM)),i()<.5){let L=M();I("bench",L,1.15,b)&&i()<.7&&I("bin",L,1,0,null,1.6)}else i()<.5&&I("bin",M(),1,0);if(i()<.45&&I("hydrant",M(),.75,b+Math.PI/2),i()<.25&&I("mailbox",M(),1,b),i()<.3){let L=M(),D=2+(i()*2|0);for(let N=0;N<D;N++)I("news",L,1,b,We(i,KM),(N-(D-1)/2)*.55)}for(let L=0;L<2;L++)i()<(L?.3:.55)&&I("planter",M(),1.15,b+Math.PI/2,We(i,JM))}}let u=new St({vertexColors:!0});this.meshes=n.meshes(u);for(let f of this.meshes)f.castShadow=!0,f.receiveShadow=!0,e.add(f),t.shadowCasters.push(f);for(let f in a)for(let g of a[f].meshes(this.lampMats[f]))g.frustumCulled=!1,e.add(g);t._zoned(vn(.22,.36,3.4,5).translate(0,1.7,0),new St({color:8016438}),r,(f,g,x)=>f.setMatrixAt(g,Wp(x.x,.2,x.z,x.s,x.s,x.s,0)));let d=[];for(let f of r)d.push({x:f.x,y:.2+4.4*f.s,z:f.z,s:2.3*f.s,c:f.c}),d.push({x:f.x+(i()-.5)*1.8*f.s,y:.2+5.7*f.s,z:f.z+(i()-.5)*1.8*f.s,s:1.5*f.s,c:f.c});t._zoned(new us(1,1),new St({color:16777215,flatShading:!0}),d,(f,g,x)=>{f.setMatrixAt(g,Wp(x.x,x.y,x.z,x.s,x.s*.92,x.s,i()*6)),f.setColorAt(g,Vn.set(x.c).offsetHSL(0,0,(i()-.5)*.06))}),this.trees=r,this.state=""}update(t){let e=t<7?"G":t<8?"Y":"R",i=t<8?"R":t<15?"G":"Y";if(e+i!==this.state){this.state=e+i;for(let n in this.lampMats)this.lampMats[n].color.set(Xp[n[1]]).multiplyScalar((n[0]==="a"?e:i)===n[1]?1:.16)}}}});function Pi(s,t,e,i=1,n=i,r=i,o=0){return $p.set(0,o,0),Yp.setFromEuler($p),Uo.compose(jM.set(s,t,e),Yp,t1.set(i,n,r))}function qs(s,t){let e=new ht(t),i=s.attributes.position.count,n=new Float32Array(i*3);for(let r=0;r<i;r++)n[r*3]=e.r,n[r*3+1]=e.g,n[r*3+2]=e.b;return s.setAttribute("color",new be(n,3)),s}var Uo,Yp,jM,t1,Xs,$p,Yu,e1,ui,si,Ll,Dl=Tt(()=>{ce();Vp();_n();Ci();Hr();qp();Uo=new le,Yp=new gi,jM=new A,t1=new A,Xs=new ht,$p=new Je,Yu=7,e1=s=>Bt(Math.floor((s+xe)/(2*xe)*Yu),0,Yu-1);ui={x:0,z:(kt.z0+kt.z1)/2},si={x:0,z:ui.z-70,r:30},Ll=class{constructor(t,e,i){this.scene=t,this.world=e,this.rnd=ps(777),this.nightBasic=[],this.shadowCasters=[],this.cars=[],this.peds=[],this.balloons=[],this.clouds=[],this.phase=0,this.night=0,this._roofProps(),this._billboards(),this._trees(),this._lamps(i),this.street=new Il(this),this._park(),this._cars(),this._peds(),this._bridges(),this._pier(),this._balloons(),this._blimp(),this._clouds(),this._farShore()}_zoned(t,e,i,n,r=!0){let o=Array.from({length:Yu},()=>[]);for(let l of i)o[e1(l.z)].push(l);let a=[];for(let l of o){if(!l.length)continue;let c=new Os(t,e,l.length);l.forEach((h,u)=>n(c,u,h)),c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.computeBoundingSphere(),c.castShadow=r,c.receiveShadow=!1,c.matrixAutoUpdate=!1,this.scene.add(c),a.push(c),r&&this.shadowCasters.push(c)}return a}_inst(t,e,i,n=!1){let r=new Os(t,e,i);return r.castShadow=n,r.frustumCulled=!1,this.scene.add(r),r}_roofProps(){let t=this.world.props,e=this.rnd,i=new St({color:16777215}),n=Do([new ve(1.5,1.5,2.8,10).translate(0,4,0),new Ai(1.75,1.2,10).translate(0,6,0),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([l,c])=>new Rt(.22,2.7,.22).translate(l*1.05,1.35,c*1.05))]),r=t.tanks.map(([l,c,h,u])=>({x:l,y:c,z:h,s:u}));this._zoned(n,i,r,(l,c,h)=>{l.setMatrixAt(c,Pi(h.x,h.y,h.z,h.s)),l.setColorAt(c,Xs.set(We(e,[10119752,9067068,11041621,8096404])))});let o=t.acs.map(([l,c,h,u,d])=>({x:l,y:c,z:h,s:u,h:d}));this._zoned(new Rt(1,1,1).translate(0,.5,0),new St({color:13620440}),o,(l,c,h)=>l.setMatrixAt(c,Pi(h.x,h.y,h.z,h.s,h.h,h.s*1.3)));let a=t.antennas.map(([l,c,h,u,d])=>({x:l,y:c,z:h,h:u,r:d}));this._zoned(new ve(.12,.4,1,6).translate(0,.5,0),new St({color:10134445}),a,(l,c,h)=>l.setMatrixAt(c,Pi(h.x,h.y,h.z,h.r*2,h.h,h.r*2))),this.beaconMat=new Pt({color:16724016}),this._zoned(new ii(.6,8,6),this.beaconMat,a,(l,c,h)=>l.setMatrixAt(c,Pi(h.x,h.y+h.h,h.z,h.r>1?2.2:1)),!1)}_billboards(){let t=[];for(let i=0;i<Ap;i++)t.push(new Pt({map:Rp(i)}));let e=new St({color:2763317});this.world.billboards.forEach((i,n)=>{let r=new nt(new ge(i.w,i.h),t[n%t.length]);r.position.set(i.x+i.dir*.35,i.y,i.z),r.rotation.y=i.dir*Math.PI/2,this.scene.add(r);let o=new nt(new Rt(.6,i.h+1,i.w+1),e);o.position.set(i.x,i.y,i.z),this.scene.add(o)}),this.adMats=t}_trees(){let t=this.rnd,e=[],i=(a,l,c)=>e.push({x:a,z:l,s:c,c:t()<.08?16752331:t()<.07?16753981:We(t,[5221958,6275668,4168252,7327322,5748812])});for(let a=0;a<He;a++)for(let l=0;l<Ve;l++){if(Xi(a,l))continue;let c=ie(a),h=Zt(l);t()<.75&&i(c+1.7,h+14+t()*36,.8+t()*.4),t()<.75&&i(c+Ne-1.7,h+14+t()*36,.8+t()*.4),t()<.75&&i(c+14+t()*36,h+1.7,.8+t()*.4),t()<.75&&i(c+14+t()*36,h+Ne-1.7,.8+t()*.4)}this.streetTrees=e.slice();for(let a=0;a<260;a++){let l=kt.x0+8+t()*(kt.x1-kt.x0-16),c=kt.z0+8+t()*(kt.z1-kt.z0-16);Math.abs(l)<6||Math.abs(c-ui.z)<6||Math.hypot(l-si.x,c-si.z)<si.r+6||Math.hypot(l,c-(ui.z+110))<42||i(l,c,1+t()*.9)}for(let a of e)Math.abs(a.x)<32&&a.z>28&&a.z<32&&(a.s=.001);let n=new ve(.22,.36,3.4,5).translate(0,1.7,0);this._zoned(n,new St({color:8016438}),e,(a,l,c)=>a.setMatrixAt(l,Pi(c.x,.2,c.z,c.s)));let r=new us(1,1),o=[];for(let a of e)o.push({x:a.x,y:.2+4.4*a.s,z:a.z,s:2.3*a.s,c:a.c}),o.push({x:a.x+(t()-.5)*1.8*a.s,y:.2+5.7*a.s,z:a.z+(t()-.5)*1.8*a.s,s:1.5*a.s,c:a.c});this._zoned(r,new St({color:16777215,flatShading:!0}),o,(a,l,c)=>{a.setMatrixAt(l,Pi(c.x,c.y,c.z,c.s,c.s*.92,c.s,t()*6)),a.setColorAt(l,Xs.set(c.c).offsetHSL(0,0,(t()-.5)*.06))})}_lamps(){let t=[];for(let i=0;i<He;i++)for(let n=0;n<Ve;n++){if(Xi(i,n))continue;let r=ie(i),o=Zt(n);t.push({x:r+1.3,z:o+1.3},{x:r+Ne-1.3,z:o+1.3},{x:r+1.3,z:o+Ne-1.3},{x:r+Ne-1.3,z:o+Ne-1.3})}for(let i=kt.z0+20;i<kt.z1;i+=40)t.push({x:-5.5,z:i},{x:5.5,z:i});for(let i=kt.x0+16;i<kt.x1;i+=40)t.push({x:i,z:ui.z+5.5});let e=Do([new ve(.1,.16,6.4,6).translate(0,3.2,0),new ve(.3,.36,.5,6).translate(0,.25,0),new ve(.34,.1,.3,6).translate(0,6.45,0)]);this._zoned(e,new St({color:3093568}),t,(i,n,r)=>i.setMatrixAt(n,Pi(r.x,.2,r.z)),!1),this.bulbMat=new Pt({color:15921898}),this.nightBasic.push([this.bulbMat,new ht(15329762),new ht(2.6,2,1.1)]),this._zoned(new ii(.42,8,6),this.bulbMat,t,(i,n,r)=>i.setMatrixAt(n,Pi(r.x,7,r.z)),!1),this.poolMat=new Pt({map:Tp(),color:16762222,transparent:!0,opacity:0,depthWrite:!1,blending:as}),this.pools=this._zoned(new ge(13,13).rotateX(-Math.PI/2),this.poolMat,t,(i,n,r)=>i.setMatrixAt(n,Pi(r.x,.3,r.z)),!1);for(let i of this.pools)i.visible=!1}_park(){let t=this.scene,e=this.world,i=new St({color:15128240}),n=(p,y,v,_,P)=>{let E=new nt(p,y);return E.position.set(v,_,P),E.receiveShadow=!0,t.add(E),E};n(new Rt(7,.1,kt.z1-kt.z0-8),i,0,.24,ui.z),n(new Rt(kt.x1-kt.x0-8,.1,7),i,0,.245,ui.z),this.pondMat=new Ur({color:5223658,specular:16777215,shininess:100});let r=n(new Ti(si.r,40).rotateX(-Math.PI/2),this.pondMat,si.x,.32,si.z);r.receiveShadow=!0;let o=n(new Fn(si.r,.7,6,40).rotateX(Math.PI/2),new St({color:13616820}),si.x,.35,si.z);o.castShadow=!0;let a=new oe,l=new Ri({color:16766495,roughness:.35}),c=new Ri({color:16747039,roughness:.4}),h=new Ri({color:1447446,roughness:.2}),u=(p,y,v,_,P,E,T,R)=>{let b=new nt(p,y);return b.position.set(v,_,P),b.scale.set(E,T,R),b.castShadow=!0,a.add(b),b},d=new ii(1,20,14);u(d,l,0,2.6,0,4.4,3.4,5.4),u(d,l,0,6.3,3,2.7,2.6,2.7),u(d,l,0,4,-4.6,2,1.6,1.8),u(d,c,0,5.9,5.6,1.5,.6,1.3),u(d,h,1.3,7.1,5,.42,.42,.42),u(d,h,-1.3,7.1,5,.42,.42,.42),u(d,l,4,3.2,-.4,.9,2,3.2),u(d,l,-4,3.2,-.4,.9,2,3.2),a.position.set(si.x,.2,si.z),t.add(a),this.duck=a;let f=new St({color:14209216}),g=n(new ve(7,7.4,1,20),f,0,.7,ui.z);g.castShadow=!0,n(new ve(6.4,6.4,.2,20),this.pondMat,0,1.15,ui.z);let x=n(new ve(.7,1,4.2,10),f,0,2.6,ui.z);x.castShadow=!0;let m=n(new ve(2.8,.8,.8,16),f,0,4.8,ui.z);m.castShadow=!0,e.addCollider(-5.2,0,ui.z-5.2,5.2,1.2,ui.z+5.2),e.addCollider(-1.2,0,ui.z-1.2,1.2,5.2,ui.z+1.2),this.fountain=new A(0,5.4,ui.z)}_cars(){let t=this.rnd,e=[];for(let l=0;l<=He;l++){let h=!(l===4||l===5)?[[-xe+4,xe-4]]:[[-xe+4,kt.z0-14],[kt.z1+14,xe-4]];for(let[u,d]of h)e.push({vert:!0,k:l,lo:u,hi:d})}for(let l=0;l<=Ve;l++){let h=!(l>=6&&l<=9)?[[-ae+4,ae-4]]:[[-ae+4,kt.x0-14],[kt.x1+14,ae-4]];for(let[u,d]of h)e.push({vert:!1,k:l,lo:u,hi:d})}let i=[16763167,16763167,16763167,15222060,2923496,3520602,16777215,9063400,16744118,2078886,3159100];for(let l of e){let c=Math.max(1,Math.round((l.hi-l.lo)/230+t()-.3));for(let h=0;h<c;h++){let u=t()<.5?1:-1;this.cars.push({L:l,dir:u,p:l.lo+(h+t()*.6)/c*(l.hi-l.lo),max:9+t()*5,v:8,x:0,z:0,h:0,lat:-u*4.6,color:We(t,i),bump:0,honkT:0})}}let n=Do([new Rt(1.95,.8,4.4).translate(0,.78,0),new Rt(1.75,.12,2.3).translate(0,1.86,-.25)]),r=(l,c)=>qs(new ve(.4,.4,.3,10).rotateZ(Math.PI/2).translate(l,.4,c),1776415),o=Do([qs(new Rt(1.7,.7,2.25).translate(0,1.5,-.25),9422574),r(-.95,1.4),r(.95,1.4),r(-.95,-1.4),r(.95,-1.4),qs(new Rt(.4,.22,.1).translate(-.6,.85,2.21),16774848),qs(new Rt(.4,.22,.1).translate(.6,.85,2.21),16774848),qs(new Rt(.4,.2,.1).translate(-.6,.85,-2.21),16724016),qs(new Rt(.4,.2,.1).translate(.6,.85,-2.21),16724016),qs(new Rt(1.6,.25,.12).translate(0,.5,2.22),3159100)]),a=this.cars.length;this.carBody=this._inst(n,new St({color:16777215}),a,!0),this.carDetail=this._inst(o,new St({vertexColors:!0}),a,!1),this.cars.forEach((l,c)=>this.carBody.setColorAt(c,Xs.set(l.color))),this.carBody.instanceColor.needsUpdate=!0,this.shadowCasters.push(this.carBody)}_updateCars(t){this.phase=(this.phase+t)%16;let e=this.phase<7,i=this.phase>=8&&this.phase<15;this.street.update(this.phase);let n=this.cars;for(let r=0;r<n.length;r++){let o=n[r],a=o.L,l=o.dir,c=o.max,h=a.vert?-xe+10:-ae+10,u=a.vert?Ve:He,d=l>0?Math.ceil((o.p+13-h)/ni):Math.floor((o.p-13-h)/ni);if(d>=0&&d<=u){let x=h+d*ni-l*13,m=(x-o.p)*l;!(a.vert?e:i)&&m<14&&m>-.5&&(c=Math.min(c,Math.max(0,m*1.3-.4)))}for(let x=0;x<n.length;x++){let m=n[x];if(m===o||m.L!==a||m.dir!==l)continue;let p=(m.p-o.p)*l;p>0&&p<13&&(c=Math.min(c,Math.max(0,(p-7)*1.6)))}o.v=Ge(o.v,c,c<o.v?5:1.5,t),o.p+=o.v*l*t,l>0&&o.p>=a.hi?o.dir=-1:l<0&&o.p<=a.lo&&(o.dir=1);let f=a.vert?-o.dir*4.6:o.dir*4.6;o.lat=Ge(o.lat,f,3,t);let g=a.vert?o.dir>0?0:Math.PI:o.dir>0?Math.PI/2:-Math.PI/2;o.h=Vs(o.h,g,1-Math.exp(-5*t)),a.vert?(o.x=se(a.k)+o.lat,o.z=o.p):(o.x=o.p,o.z=Kt(a.k)+o.lat),o.bump=Ge(o.bump,0,8,t),o.honkT-=t,Pi(o.x,-o.bump*.25,o.z,1+o.bump*.15,1-o.bump*.3,1+o.bump*.15,o.h),this.carBody.setMatrixAt(r,Uo),this.carDetail.setMatrixAt(r,Uo)}this.carBody.instanceMatrix.needsUpdate=!0,this.carDetail.instanceMatrix.needsUpdate=!0}_peds(){let t=this.rnd,e=130;for(let r=0;r<e;r++){let o,a;do o=t()*He|0,a=t()*Ve|0;while(Xi(o,a));this.peds.push({bi:o,bj:a,s:t()*4*58.4,dir:t()<.5?1:-1,v:1.2+t()*1.2,ph:t()*6,x:0,z:0})}this.pedBody=this._inst(new Dr(.3,.75,3,8).translate(0,.72,0),new St({color:16777215}),e,!0),this.pedHead=this._inst(new ii(.27,10,8).translate(0,1.66,0),new St({color:16777215}),e,!1);let i=[15222060,2923496,3520602,16763167,9063400,16744118,2078886,16747039,16777215,3817301],n=[16767416,15909526,14262899,11565646,9067066,16769736];this.peds.forEach((r,o)=>{this.pedBody.setColorAt(o,Xs.set(We(t,i))),this.pedHead.setColorAt(o,Xs.set(We(t,n)))}),this.shadowCasters.push(this.pedBody)}_updatePeds(t,e){let n=this.peds;for(let r=0;r<n.length;r++){let o=n[r];o.s=(o.s+o.v*o.dir*t+4*58.4)%(4*58.4);let a=o.s/58.4|0,l=o.s-a*58.4,c=ie(o.bi)+2.8,h=Zt(o.bj)+2.8,u,d,f;a===0?(u=c+l,d=h,f=Math.PI/2):a===1?(u=c+58.4,d=h+l,f=0):a===2?(u=c+58.4-l,d=h+58.4,f=-Math.PI/2):(u=c,d=h+58.4-l,f=Math.PI),o.dir<0&&(f+=Math.PI),o.x=u,o.z=d,Pi(u,.2+Math.abs(Math.sin(e*7+o.ph))*.07,d,1,1,1,f),this.pedBody.setMatrixAt(r,Uo),this.pedHead.setMatrixAt(r,Uo)}this.pedBody.instanceMatrix.needsUpdate=!0,this.pedHead.instanceMatrix.needsUpdate=!0}_bridges(){let t=this.scene,e=this.world,i=(n,r)=>{let o=new St({color:r}),a=new St({color:4014153}),l=ae+Qe-2,c=ae+700,h=c-l,u=ae+200,d=ae+500,f=(u+d)/2,g=(y,v,_,P,E)=>{let T=new nt(y,v);return T.position.set(_,P,E),T.castShadow=!0,T.receiveShadow=!0,t.add(T),T};g(new Rt(h,.5,15),a,(l+c)/2,13.76,n),g(new Rt(h,1.6,17),o,(l+c)/2,12.8,n),e.addCollider(l,12,n-8.5,c,14,n+8.5);for(let y of[-1,1])g(new Rt(4,16,3),o,l+4,5,n+y*7),e.addCollider(l+2,-3,n+y*7-1.5,l+6,13,n+y*7+1.5,!0);for(let y of[u,d]){for(let v of[-1,1])g(new Rt(6,100,5),o,y,46,n+v*10.5),e.addCollider(y-3,-4,n+v*10.5-2.5,y+3,96,n+v*10.5+2.5,!0);g(new Rt(6,5,21),o,y,93.5,n),g(new Rt(6,4,21),o,y,58,n),e.addCollider(y-3,91,n-10.5,y+3,96,n+10.5,!0)}let x=y=>y<u?14+78*((y-l)/(u-l))**2:y>d?14+78*((c-y)/(c-d))**2:30+62*((y-f)/(f-u))**2,m=[];for(let y of[-1,1]){let v=[];for(let _=l;_<=c+.1;_+=h/60)v.push(new A(_,x(_),n+y*9));g(new ja(new Eo(v),90,.4,5),o,0,0,0);for(let _=l+12;_<c;_+=12){let P=x(_)-14;P>1.5&&m.push({x:_,y:14,z:n+y*9,h:P})}}let p=new Os(new Rt(.2,1,.2).translate(0,.5,0),o,m.length);m.forEach((y,v)=>p.setMatrixAt(v,Pi(y.x,y.y,y.z,1,y.h,1))),p.computeBoundingSphere(),t.add(p)};i(Kt(6),14239787),i(Kt(16),5997992)}_pier(){let t=this.scene,e=this.world,i=xe+Qe-1,n=xe+150,r=new St({color:12159578}),o=new nt(new Rt(100,5,n-i),r);o.position.set(0,-1.9,(i+n)/2),o.receiveShadow=!0,t.add(o),e.addCollider(-50,-4.4,i,50,.6,n);let a=xe+92,l=37,c=30,h=new St({color:15921906});for(let x of[-1,1])for(let m of[-1,1]){let p=new nt(new Rt(1.4,40,1.4),h);p.position.set(m*9,l/2,a+x*3.5),p.rotation.z=m*.24,p.castShadow=!0,t.add(p)}this.wheelMat=new St({color:16736162,emissive:16736162,emissiveIntensity:0});let u=new oe;u.position.set(0,l,a);for(let x of[-1,1]){let m=new nt(new Fn(c,.45,6,48),this.wheelMat);m.position.z=x*2,u.add(m);let p=new nt(new Fn(c*.55,.3,6,36),this.wheelMat);p.position.z=x*2,u.add(p)}let d=new Rt(.3,c*2,.3);for(let x=0;x<6;x++)for(let m of[-1,1]){let p=new nt(d,h);p.rotation.z=x/6*Math.PI,p.position.z=m*2,u.add(p)}let f=new nt(new ve(2,2,6,12).rotateX(Math.PI/2),new St({color:16766495}));u.add(f),this.cabins=[];let g=[15222060,2923496,3520602,16763167,9063400,16747039];for(let x=0;x<12;x++){let m=x/12*Math.PI*2,p=new oe,y=new nt(new Rt(3.4,3,3),new St({color:g[x%g.length]}));y.position.y=-2.2,y.castShadow=!0,p.add(y);let v=new nt(new Ai(2.6,1.2,4).rotateY(Math.PI/4),h);v.position.y=-.2,p.add(v),p.position.set(Math.cos(m)*c,Math.sin(m)*c,0),u.add(p),this.cabins.push(p)}t.add(u),this.wheel=u}_balloons(){let t=[[-62,72,ui.z+60],[74,96,ui.z-120],[-250,120,150],[262,104,420],[20,88,790],[-200,80,-700]],e=[[15222060,16777215],[2923496,16766495],[3520602,16777215],[9063400,16744118],[16747039,2078886],[16736162,16777215]];t.forEach(([i,n,r],o)=>{let a=new oe,l=new ii(7,16,12),c=l.attributes.position,h=new Float32Array(c.count*3),u=new ht(e[o][0]),d=new ht(e[o][1]);for(let m=0;m<c.count;m++){let p=Math.atan2(c.getZ(m),c.getX(m))+Math.PI,y=Math.floor(p/(Math.PI*2)*8+.001)%2?u:d;h[m*3]=y.r,h[m*3+1]=y.g,h[m*3+2]=y.b}l.setAttribute("color",new be(h,3));let f=new nt(l,new St({vertexColors:!0}));f.scale.y=1.18,f.castShadow=!0,a.add(f);let g=new nt(new Ai(3.2,4,10),new St({color:e[o][0]}));g.rotation.x=Math.PI,g.position.y=-8.4,a.add(g);let x=new nt(new Rt(2.4,1.9,2.4),new St({color:10119740}));x.position.y=-12.5,x.castShadow=!0,a.add(x),a.position.set(i,n,r),this.scene.add(a),this.balloons.push({g:a,x:i,y:n,z:r,ph:o*1.7})})}_blimp(){let t=new oe,e=new nt(new ii(1,20,14),new St({color:15921906}));e.scale.set(7,7,22),t.add(e);let i=new nt(new ii(1,20,6,0,Math.PI*2,Math.PI*.42,Math.PI*.16),new St({color:16734774}));i.scale.set(7.1,7.1,22.2),i.rotation.x=Math.PI/2,t.add(i);let n=new St({color:2923496});for(let o of[0,Math.PI/2,Math.PI,-Math.PI/2]){let a=new nt(new Rt(.4,6,6),n);a.position.set(Math.sin(o)*5,Math.cos(o)*5,-17),a.rotation.z=-o,t.add(a)}let r=new nt(new Rt(3,2.4,8),new St({color:3817301}));r.position.y=-7.6,t.add(r),this.bannerMat=new Pt({transparent:!0});for(let o of[1,-1]){let a=new nt(new ge(30,7.5),this.bannerMat);a.position.set(o*7.3,.5,0),a.rotation.y=o*Math.PI/2,t.add(a)}this.scene.add(t),this.blimp=t,this.setBlimpText("BRICK CITY!")}setBlimpText(t){this.bannerMat.map&&this.bannerMat.map.dispose(),this.bannerMat.map=an(t,{w:1024,h:256,size:190,color:"#ff3b6b",stroke:"#ffffff",italic:!1}),this.bannerMat.needsUpdate=!0}_clouds(){let t=this.rnd,e=[];for(let i=0;i<18;i++){let n={x:(t()-.5)*3600,y:260+t()*170,z:(t()-.5)*3600,v:2+t()*3,parts:[]},r=5+(t()*4|0),o=18+t()*22;for(let a=0;a<r;a++)n.parts.push([(a-r/2)*o*.7+t()*8,t()*o*.25,(t()-.5)*o*.8,o*(.7+t()*.6)]);this.clouds.push(n),e.push(...n.parts)}this.cloudMat=new St({color:16777215,emissive:9414872,emissiveIntensity:.25,fog:!1,flatShading:!0}),this.cloudMesh=this._inst(new us(1,1),this.cloudMat,e.length,!1)}_updateClouds(t){let e=0;for(let i of this.clouds){i.x+=i.v*t,i.x>1900&&(i.x=-1900);for(let[n,r,o,a]of i.parts)this.cloudMesh.setMatrixAt(e++,Pi(i.x+n,i.y+r,i.z+o,a,a*.62,a))}this.cloudMesh.instanceMatrix.needsUpdate=!0}_farShore(){let t=this.rnd,e=this.scene,i=new St({color:9416318}),n=new nt(new Rt(900,6,4400),i);n.position.set(ae+700+450-6,-2.5,0),e.add(n),this.world.addCollider(ae+694,-6,-2200,ae+1594,.5,2200);let r=new nt(new Rt(900,6,4400),i);r.position.set(-ae-650-450,-2.5,0),e.add(r);let o=240,a=new Os(new Rt(1,1,1).translate(0,.5,0),new St({color:16777215}),o);for(let l=0;l<o;l++){let c=l%2===0,h=c?ae+730+t()*500:-ae-680-t()*500,u=(t()-.5)*3600,d=26+t()*44,f=16+t()*t()*130;a.setMatrixAt(l,Pi(h,.5,u,d,f,d*(.7+t()*.6))),a.setColorAt(l,Xs.set(We(t,[12109012,13220008,11057352,13945016,10465476,12888216])))}a.computeBoundingSphere(),e.add(a)}dynamic(t,e,i,n=!1){for(let h=0;!n&&h<this.cars.length;h++){let u=this.cars[h],d=t.x-u.x,f=t.z-u.z;if(Math.abs(d)>3.2||Math.abs(f)>3.2||t.y-e>2)continue;let g=Math.abs(Math.cos(u.h))>.7,x=g?1.05:2.25,m=g?2.25:1.05,p=Bt(d,-x,x),y=Bt(f,-m,m),v=Bt(t.y,0,1.9),_=d-p,P=t.y-v,E=f-y;if(_*_+P*P+E*E>=e*e)continue;Math.abs(d)/x>Math.abs(f)/m?(t.x=u.x+Math.sign(d)*(x+e),i.x=Math.sign(d)*Math.max(Math.abs(i.x)*.3,4)):(t.z=u.z+Math.sign(f)*(m+e),i.z=Math.sign(f)*Math.max(Math.abs(i.z)*.3,4));let R=u.honkT<=0;return u.honkT=1.5,{kind:"car",honk:R}}let r=this.duck.position,o=t.x-r.x,a=(t.y-(r.y+3.4))*1.2,l=(t.z-r.z)*.85,c=Math.hypot(o,a,l);if(c<5.2+e&&c>.01){let h=o/c,u=a/c,d=l/c,f=5.2+e-c;t.x+=h*f,t.y+=Math.max(0,u)*f,t.z+=d*f;let g=i.x*h+i.z*d;return g<0&&(i.x-=h*g,i.z-=d*g),{kind:"duck"}}return null}setShadows(t){for(let e of this.shadowCasters)e.castShadow=t}update(t,e,i){this._updateCars(t),this._updatePeds(t,e),this._updateClouds(t),this.wheel.rotation.z+=t*.12;for(let r of this.cabins)r.rotation.z=-this.wheel.rotation.z;for(let r of this.balloons)r.g.position.y=r.y+Math.sin(e*.5+r.ph)*3,r.g.rotation.y=e*.1+r.ph;this.duck.position.y=.2+Math.sin(e*1.5)*.25,this.duck.rotation.y=Math.sin(e*.3)*.6,this.duck.rotation.z=Math.sin(e*1.1)*.05;let n=e*.045;if(this.blimp.position.set(Math.cos(n)*300,185+Math.sin(e*.3)*4,120+Math.sin(n)*520),this.blimp.rotation.y=Math.atan2(-Math.sin(n)*300,Math.cos(n)*520),i!==this.night){this.night=i;for(let[r,o,a]of this.nightBasic)r.color.copy(o).lerp(a,i);this.poolMat.opacity=i*.42;for(let r of this.pools)r.visible=i>.05;this.wheelMat.emissiveIntensity=i*1.6,this.cloudMat.color.setScalar(1-i*.72),this.cloudMat.emissiveIntensity=.25-i*.1;for(let r of this.adMats)r.color.setScalar(1-i*.25);this.pondMat.color.set(5223658).lerp(Xs.set(1718906),i)}}}});var $u,Ul,Zp,i1,n1,ys,$i,Kp,Zu,Yr,Ku=Tt(()=>{ce();_n();Xr();Ci();$u={x:-4,z:33.6,yaw:-Math.PI/2},Ul=1.3,Zp=8,i1=2.5,n1=12,ys=new A,$i=new A,Kp=new Je,Zu=new ht,Yr=class{constructor(t,e,i,n,r,o,a){this.scene=t,this.world=e,this.props=i,this.fx=n,this.audio=r,this.pos=new A,this.vel=new A,this.yaw=0,this.speed=0,this.vy=0,this.steer=0,this.pitch=0,this.roll=0,this.yawRate=0,this.slip=0,this.pitchV=0,this.rollV=0,this.heave=0,this.heaveV=0,this.lastG=0,this.skidT=0,this.grounded=!0,this.driven=!1,this.turbo=!1,this.handbrake=!1,this.bonkT=0,this.puffT=0,this.allowTurbo=!0,this.allowHop=!0,this.frozen=!1,this.seatX=0,this.events=[],this._build(o,a),this.reset()}_build(t,e){let i=this.root=new oe,n=this.mA=pe(t,{roughness:.35}),r=this.mB=pe(e,{roughness:.4});this.paintA=t,this.paintB=e;let o=pe(2106414),a=pe(14673646,{metalness:.8,roughness:.25}),l=this.body=Fi(i,0,0,0);ot(l,Ot(2,.5,4.5),n,0,.62,0),ot(l,Ot(2.04,.14,4.3),r,0,.5,0),ot(l,Ot(1.8,.3,1.5),n,0,.93,1.45).rotation.x=.12,ot(l,Ot(1.9,.38,1.2),n,0,1.02,-1.6),ot(l,Ot(.5,.06,1.3),r,0,1.1,1.45).rotation.x=.12,ot(l,Ot(1.5,.3,1.7),o,0,.9,-.2),ot(l,Ot(1.3,.75,.2),o,0,1.22,-1);let c=ot(l,Ot(1.6,.55,.06),new Ri({color:12577279,transparent:!0,opacity:.4,roughness:.1}),0,1.27,.72);c.rotation.x=-.45,c.userData.noOutline=!0,c.castShadow=!1,ot(l,Ot(1.7,.07,.08),r,0,1.53,.6),ot(l,Gr(.2,.04,6,14),o,0,1.15,.36).rotation.x=-.5;for(let h of[-1,1])ot(l,Ot(.08,.42,.1),r,h*.8,1.38,-2),ot(l,xi(.17),new Pt({color:16774080}),h*.65,.78,2.24).userData.noOutline=!0,ot(l,Ot(.42,.14,.06),new Pt({color:16724016}),h*.6,.86,-2.26).userData.noOutline=!0,ot(l,qi(.09,.09,.4,8),a,h*.45,.5,-2.35).rotation.x=Math.PI/2;ot(l,Ot(2.1,.08,.5),r,0,1.6,-2.05),this.flames=[];for(let h of[-1,1]){let u=ot(l,Tl(.14,.9,8),new Pt({color:16752671}),h*.45,.5,-3);u.rotation.x=-Math.PI/2,u.castShadow=!1,u.userData.noOutline=!0,u.visible=!1,this.flames.push(u)}this.wheels=[];for(let h of[-1,1])for(let u of[-1,1]){let d=Fi(i,h*1.08,.5,u*1.45),f=Fi(d,0,0,0);ot(f,qi(.5,.5,.42,16),o).rotation.z=Math.PI/2,ot(f,qi(.26,.26,.46,10),r).rotation.z=Math.PI/2,ot(f,Ot(.48,.12,.7),a),this.wheels.push({w:d,spin:f,front:u>0})}Ws(i,.04),this.scene.add(i),this.blob=new nt(new Ti(1,20),new Pt({color:0,transparent:!0,opacity:.32,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.blob.scale.set(1.5,2.7,1),this.blob.renderOrder=2,this.scene.add(this.blob)}setColors(t,e){this.paintA=t,this.paintB=e,this._tint()}setDirt(t,e){this.dirtColor=t,this.dirtAmount=e,this._tint()}_tint(){let t=this.dirtAmount||0;this.mA.color.set(this.paintA),this.mB.color.set(this.paintB),t>0&&(Zu.set(this.dirtColor),this.mA.color.lerp(Zu,t),this.mB.color.lerp(Zu,t))}reset(){this.place($u.x,$u.z,$u.yaw),this.driven=!1}place(t,e,i){this.pos.set(t,this.groundAt(t,e),e),this.yaw=i,this.speed=this.vy=this.steer=this.pitch=this.roll=0,this.vel.set(0,0,0),this.grounded=!0,this.yawRate=this.slip=this.pitchV=this.rollV=this.heave=this.heaveV=0,this.lastG=this.pos.y,this._place()}groundAt(t,e){return Math.max(0,this.world.groundHeight(t,e))}inReach(t){return Math.hypot(t.x-this.pos.x,t.z-this.pos.z)<6&&Math.abs(t.y-this.pos.y)<3.6}seat(t){return t.set(this.seatX,.5+this.heave,-.5).applyQuaternion(this.root.quaternion).add(this.pos)}pushOut(t,e,i){let n=this.pos,r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=t.x-n.x,l=t.z-n.z,c=a*o-l*r,h=a*r+l*o,u=t.y-n.y,d=Bt(c,-1,1),f=Bt(h,-2.3,2.3),g=Bt(u,0,1.5);if((c-d)**2+(u-g)**2+(h-f)**2>=e*e)return null;let x=c,m=h;return 1+e-Math.abs(c)<2.3+e-Math.abs(h)?x=(c<0?-1:1)*(1+e):m=(h<0?-1:1)*(2.3+e),t.x=n.x+x*o+m*r,t.z=n.z-x*r+m*o,{kind:"playercar"}}exitSpot(t){let e=this.pos,i=this.world,n=Math.cos(this.yaw),r=-Math.sin(this.yaw),o=e.y+.3,a=(h,u,d)=>!i.pointInside(e.x+h*d,o+.9,e.z+u*d),l=null,c=-1;for(let[h,u]of[[n,r],[-n,-r],[-r,n],[r,-n]]){if(!a(h,u,2.3))continue;let d=a(h,u,4.3)?2:1;d>c&&(c=d,l=[h,u])}return l?t.set(e.x+l[0]*2.3,o,e.z+l[1]*2.3):t.set(e.x,e.y+2.2,e.z)}_bonk(t){this.events.push({type:"bonk",impact:t}),!(this.bonkT>0)&&(this.bonkT=.6,this.fx.shake=Math.max(this.fx.shake,.35),this.fx.pop("BONK!",$i.copy(this.pos).setY(this.pos.y+3),"#ffe14d",3),this.audio.land(!0))}update(t,e){let i=this.pos,n=this.world,r=this.driven&&e&&!this.frozen?e:null,o=this.events;o.length=0;let a=r?r.moveY:0;this.turbo=!!(r&&this.allowTurbo&&r.sprint&&a>0),this.handbrake=!!(r&&r.handbrake),this.bonkT-=t,this.skidT-=t;let l=Math.sin(this.yaw),c=Math.cos(this.yaw),h=this.vel.x*l+this.vel.z*c,u=this.vel.x*c-this.vel.z*l,d=h,f=this.turbo?34:24;a>.05?h=h<f?Math.min(f,h+a*(h<0?40:this.turbo?28:18)*t):Ge(h,f,3,t):a<-.05?h=Math.max(-10,h+a*(h>0?40:14)*t):h=Ge(h,0,r?.8:this.frozen?6:3,t),this.handbrake&&this.grounded&&(h=Ge(h,0,1.4,t)),this.steer=Ge(this.steer,r?r.moveX:0,10,t);let g=-this.steer*(2.6/(1+Math.abs(h)/26))*Bt(Math.abs(h)/5,0,1)*Math.sign(h)*(this.handbrake?1.35:1);this.yawRate=this.grounded?Ge(this.yawRate,g,n1,t):Ge(this.yawRate,0,3,t),this.yaw+=this.yawRate*t;let x=Math.sin(this.yaw),m=Math.cos(this.yaw),p=l*h+c*u,y=c*h-l*u;if(h=p*x+y*m,u=p*m-y*x,this.grounded){let N=this.handbrake?i1:Math.abs(h)>19&&Math.abs(this.steer)>.7?Zp*.7:Zp;u*=Math.exp(-N*t)}p=x*h+m*u,y=m*h-x*u,r&&this.allowHop&&r.jumpPressed&&this.grounded&&(this.vy=10.5,this.grounded=!1,this.audio.boing(),o.push({type:"hop"})),r&&r.hornPressed&&(this.audio.honk(),this.fx.pop("BEEP BEEP!",$i.copy(i).setY(i.y+3),"#ffe14d",2.6));let v=Bt(Math.ceil(Math.hypot(p,y)*t/.45),1,6),_=t/v;for(let N=0;N<v;N++){i.x+=p*_,i.z+=y*_,ys.set(i.x,i.y+Ul+.05,i.z);let H=n.collideSphere(ys,Ul);if(i.x=ys.x,i.z=ys.z,H.wall){let F=p*H.nx+y*H.nz;F<0&&(F<-6&&this._bonk(-F),p-=1.25*F*H.nx,y-=1.25*F*H.nz,p*=1-2.5*_,y*=1-2.5*_)}}ys.set(i.x,i.y+Ul+.05,i.z),$i.set(p,this.vy,y);let P=this.props.dynamic(ys,Ul,$i);if(P){let N=Math.hypot(p-$i.x,y-$i.z);i.x=ys.x,i.z=ys.z;let H=Bt($i.x*x+$i.z*m,-12,20),F=$i.x*m-$i.z*x;p=x*H+m*F,y=m*H-x*F,o.push({type:"hit",what:P.kind==="car"?"traffic":P.kind,impact:N}),P.honk&&this.audio.honk()}let E=ae+Qe-1.6,T=xe+Qe-1.6;(Math.abs(i.x)>E||Math.abs(i.z)>T)&&(i.x=Bt(i.x,-E,E),i.z=Bt(i.z,-T,T),p*=1-3*t,y*=1-3*t);let R=this.groundAt(i.x,i.z),b=Math.hypot(p,y);if(this.grounded&&(R<i.y-.7?this.grounded=!1:(R-this.lastG>.12&&b>3?(this.heaveV+=.8+b*.04,p*=.96,y*=.96,o.push({type:"kerb"}),this.audio.tone(120,.08,{to:70,vol:.18})):this.lastG-R>.12&&b>3&&(this.heaveV-=.6),i.y=Ge(i.y,R,30,t),this.vy=0)),this.grounded||(this.vy-=30*t,i.y+=this.vy*t,i.y<=R&&(i.y=R,this.vy<-7&&(this.fx.dust(i,14),this.audio.land(!1),o.push({type:"land",vy:this.vy})),this.heaveV+=this.vy*.12,this.vy=0,this.grounded=!0)),this.lastG=R,this.speed=x*p+m*y,this.slip=m*p-x*y,this.vel.set(p,this.vy,y),this.grounded&&(Math.abs(this.slip)>3.5||this.handbrake&&Math.abs(this.speed)>8)&&this.skidT<=0){this.skidT=.06,o.push({type:"skid"});for(let N of[-1,1])this.fx.burst($i.set(i.x-x*1.5+m*N,i.y+.2,i.z-m*1.5-x*N),1,{colors:[14209732,10262154],speed:1.5,up:1,grav:-1,life:.5,size:.55,grow:1.4})}let M=Bt((this.speed-d)/Math.max(t,1e-4),-45,45),L=(this.grounded?Math.atan2(this.groundAt(i.x-x*1.5,i.z-m*1.5)-this.groundAt(i.x+x*1.5,i.z+m*1.5),3):Bt(-this.vy*.03,-.35,.35))+(this.grounded?Bt(-M*.004,-.08,.1):0),D=Bt(this.yawRate*this.speed*.0085,-.22,.22);this.pitchV+=(60*(L-this.pitch)-9*this.pitchV)*t,this.pitch+=this.pitchV*t,this.rollV+=(55*(D-this.roll)-8*this.rollV)*t,this.roll+=this.rollV*t,this.heaveV+=(-90*this.heave-11*this.heaveV)*t,this.heave=Bt(this.heave+this.heaveV*t,-.25,.3),this.body.position.y=this.heave;for(let N of this.wheels)N.spin.rotation.x+=this.speed*t/.5,N.front&&(N.w.rotation.y=-this.steer*.45);for(let N of this.flames)N.visible=this.turbo,N.scale.y=.7+Math.random()*.6;this.puffT-=t,this.turbo&&this.puffT<=0&&(this.puffT=.05,this.fx.burst($i.set(i.x-x*2.6,i.y+.5,i.z-m*2.6),2,{colors:[16777215,16762222],speed:2,grav:-2,life:.4,size:.5,grow:1.5})),this._place()}_place(){let t=this.pos;this.root.position.copy(t),Kp.set(this.pitch,this.yaw,this.roll,"YXZ"),this.root.quaternion.setFromEuler(Kp),this.root.updateMatrixWorld(!0);let e=this.grounded?t.y:this.world.floorBelow(t.x,t.y+.5,t.z);this.blob.position.set(t.x,e+.07,t.z),this.blob.rotation.z=this.yaw,this.blob.visible=e>gs+.1}}});var he,No,Jp,Qp,s1,r1,o1,Nl,jp=Tt(()=>{ce();Ci();Dl();he=(s,t=document)=>t.querySelector(s),No=new A,Jp=new A,Qp="<b>WASD</b> walk \xB7 <b>Shift</b> run \xB7 <b>Space</b> jump \xB7 <b>C</b> car \xB7 <b>Q/E</b> turn \xB7 <b>H</b> back to start \xB7 <b>P</b> pause",s1="<b>W/S</b> drive \xB7 <b>A/D</b> steer \xB7 <b>Shift</b> turbo \xB7 <b>Space</b> hop \xB7 <b>B</b> horn \xB7 <b>C</b> get out \xB7 <b>H</b> back to start \xB7 <b>P</b> pause",r1=["#e8352c","#ff7a1a","#ffd21f","#35b85a","#2c7be8","#8a4be8","#ff5fa2","#20242e"],o1=["#2c7be8","#20242e","#5a3c28","#35b85a","#e8352c","#ffffff","#8a4be8","#7a8494"],Nl=class{constructor(t){this.root=he("#ui"),this.root.innerHTML=`
      <div id="hud" class="hidden">
        <canvas id="minimap" width="132" height="296"></canvas>
        <div id="prompt"></div>
        <div id="hint"></div>
        <div id="banner"><div class="big"></div><div class="sub"></div></div>
        <div id="pointer"><div class="arrow">\u27A4</div><div class="tag"></div></div>
        <div id="keys">${Qp}</div>
      </div>
      <div id="menu" class="screen">
        <div class="card">
          <h1>BRICK CITY</h1><h2>Adventures</h2>
          <p class="tag">Explore the city on foot or by car!</p>
          <label>Your name <input id="heroName" maxlength="14" autocomplete="off" spellcheck="false"></label>
          <div class="row"><span>Shirt</span><div id="shirt" class="swatches"></div></div>
          <div class="row"><span>Pants</span><div id="pants" class="swatches"></div></div>
          <button id="playBtn">PLAY!</button>
          <div class="how">
            <div><b>W A S D</b> or arrows: walk</div><div><b>Mouse</b>: look around</div>
            <div><b>Shift</b>: run</div><div><b>Space</b>: jump</div>
            <div><b>C</b>: get in or out of your car</div><div><b>H</b>: back to the start</div>
          </div>
        </div>
      </div>
      <div id="pause" class="screen hidden">
        <div class="card">
          <h1 class="small">PAUSED</h1>
          <button id="resumeBtn">KEEP PLAYING</button>
          <button id="advBtn" class="wide">\u{1F5FA}\uFE0F Choose an adventure</button>
          <div class="opts">
            <button id="optMusic"></button><button id="optVoice"></button><button id="optQuality"></button><button id="optTime"></button><button id="optFull">\u26F6 Full screen</button><button id="optHome">\u{1F3E0} Back to the start</button>
          </div>
          <button id="resetBtn" class="ghost">Start a new game</button>
        </div>
      </div>
      <div id="select" class="screen hidden">
        <div class="selcard">
          <div class="selhead">
            <button id="selBack" class="pill nav">\u25C0 Back</button>
            <div class="seltitle">Choose your adventure!</div>
            <div id="selCoins" class="pill coins"></div>
          </div>
          <button id="freeBtn" class="free nav" data-id="free">
            <span class="ico">\u{1F3D9}\uFE0F</span>
            <span class="txt"><b>FREE PLAY</b><small>Explore Brick City on foot or by car. No rules, no clock!</small></span>
            <span class="go">GO!</span>
          </button>
          <h3>Missions</h3>
          <div id="selMissions" class="tiles"></div>
          <h3>Side quests</h3>
          <div id="selSide" class="tiles side"></div>
          <div id="selInfo" class="selinfo"></div>
        </div>
      </div>`,this.hud=he("#hud"),this.menu=he("#menu"),this.pause=he("#pause"),this.select=he("#select"),this.selFocus=null,this.selNav={x:0,y:0,t:0},this.selCards=[],this.prompt=he("#prompt"),this.keys=he("#keys"),this.promptText="",this.driving=!1,this.hint=he("#hint"),this.banner=he("#banner"),this.pointer=he("#pointer"),this.map=he("#minimap"),this.mctx=this.map.getContext("2d"),this.mapT=0,this._mapBase(),this.bannerT=0,this.hintText="",this.waypoint=null;let e=he("#heroName");e.value=t.name||"",e.placeholder="Your name";let i=(n,r,o)=>{r.forEach(a=>{let l=document.createElement("button");l.style.background=a,l.dataset.c=a,t[o]===a&&l.classList.add("on"),l.onclick=()=>{n.querySelectorAll("button").forEach(c=>c.classList.remove("on")),l.classList.add("on"),t[o]=a,this.onColors&&this.onColors()},n.appendChild(l)})};i(he("#shirt"),r1,"shirt"),i(he("#pants"),o1,"pants"),he("#playBtn").onclick=()=>{t.name=e.value.trim().slice(0,14),this.onPlay&&this.onPlay()},e.addEventListener("keydown",n=>{n.key==="Enter"&&he("#playBtn").click()}),he("#resumeBtn").onclick=()=>this.onResume&&this.onResume(),he("#resetBtn").onclick=()=>this.onReset&&this.onReset();for(let n of["optMusic","optVoice","optQuality","optTime","optFull","optHome"])he("#"+n).onclick=()=>this.onOption&&this.onOption(n);he("#advBtn").onclick=()=>this.onAdventures&&this.onAdventures(),he("#selBack").onclick=()=>this.onSelectBack&&this.onSelectBack(),he("#freeBtn").onclick=()=>this.onFreePlay&&this.onFreePlay(),this.select.addEventListener("focusin",n=>{let r=n.target.closest(".nav");r&&this._selInfo(r)}),this.select.addEventListener("mouseover",n=>{let r=n.target.closest(".nav");r&&this._selInfo(r)})}show(t){this.menu.classList.toggle("hidden",t!=="menu"),this.pause.classList.toggle("hidden",t!=="pause"),this.select.classList.toggle("hidden",t!=="select"),this.hud.classList.toggle("hidden",t==="menu"||t==="select")}showSelect(t,e){this.selCards=t,he("#selCoins").textContent=`\u{1FA99} ${e}`;let i=o=>{let a=o.meta,l=document.createElement("button");l.className="tile nav"+(o.locked?" locked":"")+(o.done?" done":""),l.dataset.id=a.id,l.style.setProperty("--c",a.color);let c=o.done?"\u2B50".repeat(o.stars)+"\u2606".repeat(3-o.stars):"",h=o.locked?"\u{1F512}":o.ready?o.done?"\u2705":"":'<span class="soon">SOON</span>';return l.innerHTML=`${a.n?`<span class="num">${a.n}</span>`:""}<span class="badge">${h}</span><span class="ico">${a.icon}</span><span class="t">${a.title}</span><span class="stars">${c}</span>`,l.onclick=()=>{o.locked?this._selLocked(l,o):this.onPick&&this.onPick(a.id)},l},n=(o,a)=>{o.innerHTML="";for(let l of t)l.meta.kind===a&&o.appendChild(i(l))};n(he("#selMissions"),"mission"),n(he("#selSide"),"side");let r=he("#freeBtn");this._selInfo(r),r.focus({preventScroll:!0})}_selInfo(t){this.selFocus=t;let e=he("#selInfo"),i=this.selCards.find(o=>o.meta.id===t.dataset.id);if(!i){e.innerHTML=t.dataset.id==="free"?"\u{1F3D9}\uFE0F <b>Free Play</b> \u2014 drive, run and jump anywhere you like.":"";return}let n=i.meta,r=i.locked?`\u{1F512} ${i.reason}`:i.ready?i.done?"\u2705 Done! Play again for more stars.":"\u25B6 Ready to play!":"\u{1F6A7} Coming soon \u2014 pick it to see where it starts!";e.innerHTML=`${n.icon} <b>${n.title}</b> \xB7 You are <b>${i.hero}</b><br>${n.blurb}<br><span class="state">${r}</span>`}_selLocked(t,e){t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake"),this._selInfo(t),this.onLocked&&this.onLocked(e)}selectInput(t,e,i,n){let r=this.selNav,o=Math.abs(e)>.5?Math.sign(e):0,a=Math.abs(i)>.5?-Math.sign(i):0;o!==r.x||a!==r.y?(r.x=o,r.y=a,r.t=0,(o||a)&&this._selMove(o,a)):(o||a)&&(r.t+=t,r.t>.42&&(r.t-=.14,this._selMove(o,a))),n&&this.selFocus&&this.selFocus.click()}_selMove(t,e){let i=[...this.select.querySelectorAll(".nav")],n=this.selFocus&&i.includes(this.selFocus)?this.selFocus:i[0],r=n.getBoundingClientRect(),o=r.left+r.width/2,a=r.top+r.height/2,l=null,c=1/0;for(let h of i){if(h===n)continue;let u=h.getBoundingClientRect(),d=u.left+u.width/2,f=u.top+u.height/2,g=(d-o)*t+(f-a)*e,x=Math.abs((d-o)*e)+Math.abs((f-a)*t);if(g<=4)continue;let m=g+x*2.5;m<c&&(c=m,l=h)}l&&(l.focus(),l.scrollIntoView({block:"nearest"}),this._selInfo(l))}setOptions(t){he("#optMusic").textContent=`\u{1F3B5} Music: ${t.music?"ON":"OFF"}`,he("#optVoice").textContent=`\u{1F5E3}\uFE0F Voices: ${t.voice?"ON":"OFF"}`,he("#optQuality").textContent=`\u{1F5A5}\uFE0F Graphics: ${t.quality}`,he("#optTime").textContent=`\u{1F317} Sky: ${t.time}`}setPrompt(t){t!==this.promptText&&(this.promptText=t,this.prompt.innerHTML=t,this.prompt.classList.toggle("on",!!t))}setDriving(t){t!==this.driving&&(this.driving=t,this.keys.innerHTML=t?s1:Qp)}setHint(t){t!==this.hintText&&(this.hintText=t,this.hint.innerHTML=t||"",this.hint.classList.toggle("on",!!t))}showBanner(t,e="",i=3.2,n="#ffe14d"){this.banner.querySelector(".big").textContent=t,this.banner.querySelector(".sub").textContent=e,this.banner.style.setProperty("--c",n),this.banner.classList.remove("on"),this.banner.offsetWidth,this.banner.classList.add("on"),this.bannerT=i}setWaypoint(t){this.waypoint=t}_mapBase(){let t=document.createElement("canvas");t.width=132,t.height=296;let e=t.getContext("2d");this.ms=290/(2*xe+2*Qe),this.mx=i=>66+i*this.ms,this.mz=i=>148+i*this.ms,e.fillStyle="#b9bcc4",e.beginPath(),e.roundRect(this.mx(-ae-Qe),this.mz(-xe-Qe),(2*ae+2*Qe)*this.ms,(2*xe+2*Qe)*this.ms,5),e.fill(),e.fillStyle="#6f7684";for(let i=0;i<He;i++)for(let n=0;n<Ve;n++)Xi(i,n)||e.fillRect(this.mx(ie(i)),this.mz(Zt(n)),Ne*this.ms,Ne*this.ms);e.fillStyle="#5fc24f",e.fillRect(this.mx(kt.x0),this.mz(kt.z0),(kt.x1-kt.x0)*this.ms,(kt.z1-kt.z0)*this.ms),e.fillStyle="#4fb4ea",e.beginPath(),e.arc(this.mx(si.x),this.mz(si.z),si.r*this.ms,0,7),e.fill(),e.fillStyle="#ffd23d",e.strokeStyle="#1d1530",e.lineWidth=1.5,e.beginPath(),e.rect(this.mx(ie(4))-1,this.mz(Zt(10))-1,Ne*this.ms+2,Ne*this.ms+2),e.fill(),e.stroke(),this.mapBase=t}_drawMap(t,e){let i=this.mctx;i.clearRect(0,0,132,296),i.drawImage(this.mapBase,0,0),e.driven||(i.fillStyle="#1d1530",i.fillRect(this.mx(e.pos.x)-3,this.mz(e.pos.z)-3,6,6),i.fillStyle="#"+e.mA.color.getHexString(),i.fillRect(this.mx(e.pos.x)-2,this.mz(e.pos.z)-2,4,4));let n=this.waypoint;n&&(i.fillStyle=n.color||"#ff5fd6",i.strokeStyle="#fff",i.lineWidth=2,i.beginPath(),i.arc(this.mx(n.pos.x),this.mz(n.pos.z),5,0,7),i.fill(),i.stroke());let r=Math.max(4,Math.min(128,this.mx(t.pos.x))),o=Math.max(4,Math.min(292,this.mz(t.pos.z)));i.save(),i.translate(r,o),i.rotate(-t.yaw+Math.PI),i.fillStyle="#fff",i.strokeStyle="#1d1530",i.lineWidth=2,i.beginPath(),i.moveTo(0,-8),i.lineTo(6,6),i.lineTo(0,3),i.lineTo(-6,6),i.closePath(),i.stroke(),i.fill(),i.restore()}update(t,e,i,n,r){let o=window.innerWidth,a=window.innerHeight;this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&this.banner.classList.remove("on"));let l=this.waypoint;if(l){i.getWorldDirection(Jp);let c=l.pos.distanceTo(n.pos);No.copy(l.pos).sub(i.position);let h=No.dot(Jp)<0;No.copy(l.pos).project(i);let u=No.x,d=No.y;h&&(u=-u,d=-d);let f=!h&&Math.abs(u)<.9&&Math.abs(d)<.82;if(!f){let g=Math.max(Math.abs(u)/.86,Math.abs(d)/.78,1e-4);u/=g,d/=g,d=Math.max(d,-.5)}this.pointer.style.display=c<8&&f?"none":"flex",this.pointer.style.transform=`translate(${(u+1)/2*o}px, ${(1-d)/2*a}px) translate(-50%, -50%)`,this.pointer.querySelector(".arrow").style.transform=f?"rotate(90deg)":`rotate(${-Math.atan2(d,u)}rad)`,this.pointer.querySelector(".tag").textContent=`${l.label||""} ${Math.round(c)}m`.trim(),this.pointer.style.setProperty("--c",l.color||"#ff5fd6")}else this.pointer.style.display="none";this.mapT-=t,this.mapT<=0&&(this.mapT=.1,this._drawMap(n,r))}}});var _s,zl=Tt(()=>{_s=class{static decorate(t){}constructor(t,e){this.game=t,this.meta=e,this.t=0,this._owned=[]}begin(t,e){}update(t){}cleanup(){}own(t){return this._owned.push(t),t}win(t={}){this.game.missions.complete(this.meta.id,t)}_tick(t){this.t+=t;for(let e of this._owned)e.update&&e.update(t);this.update(t)}_dispose(){this.cleanup();for(let t of this._owned)t.dispose?t.dispose():t.parent&&t.parent.remove(t);this._owned.length=0}};ws(_s,"checkpoints",["start"])});function tm(s,t){let e=new oe;e.name="drivingSchool",s.add(e);let i=(mt,X,J,ut,st,Ct=!0)=>{let It=new nt(mt,X);return It.position.set(J,ut,st),It.castShadow=Ct,It.receiveShadow=!0,e.add(It),It},{yard:n,gate:r,office:o}=Le,a=n.x1-n.x0,l=n.z1-n.z0,c=512/a,[h,u]=Xe(512,512);u.fillStyle="#5a606b",u.fillRect(0,0,512,512);for(let mt=0;mt<2600;mt++)u.fillStyle=Math.random()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.08)",u.fillRect(Math.random()*512,Math.random()*512,2,2);let d=mt=>(mt-n.x0)*c,f=mt=>(mt-n.z0)*c;u.strokeStyle="#f4f1e6",u.lineWidth=.35*c;let g=(mt,X,J,ut,st)=>{u.setLineDash(st?[2*c,1.6*c]:[]),u.beginPath(),u.moveTo(d(mt),f(X)),u.lineTo(d(J),f(ut)),u.stroke()};g(r.x0,n.z0+2,r.x0,n.z1,!1),g(r.x1,n.z0+2,r.x1,n.z1,!1),g(Le.laneX,n.z0+3,Le.laneX,n.z1-8,!0);for(let mt=0;mt<=4;mt++)g(n.x0+4+mt*6,o.z1+6,n.x0+4+mt*6,o.z1+14,!1);g(n.x0+4,o.z1+14,n.x0+28,o.z1+14,!1),u.setLineDash([]),u.save(),u.translate(d(n.x0+18),f(n.z0+44)),u.rotate(-.08),u.fillStyle="#ffffff",u.fillRect(-8*c,-8*c,16*c,16*c),u.fillStyle="#e8352c",u.fillRect(-4.5*c,-6*c,3*c,12*c),u.fillRect(-4.5*c,3*c,9*c,3*c),u.restore();let x=new St({map:qe(h,{repeat:!1})}),m=i(new ge(a,l).rotateX(-Math.PI/2),x,(n.x0+n.x1)/2,yi+.012,(n.z0+n.z1)/2,!1);m.renderOrder=1,i(new ge(r.x1-r.x0,.6).rotateX(-Math.PI/2),new Pt({color:16777215}),(r.x0+r.x1)/2,yi+.02,Le.stopZ,!1);let p=new St({color:16184558}),y=new St({color:15217964}),v=(mt,X,J,ut)=>{let st=Math.hypot(J-mt,ut-X),Ct=J!==mt,It=(mt+J)/2,Yt=(X+ut)/2;for(let $t of[.55,.95])i(new Rt(Ct?st:.12,.14,Ct?.12:st),p,It,yi+$t,Yt,!1);let Se=Math.max(1,Math.round(st/2.5));for(let $t=0;$t<=Se;$t++){let Pe=$t/Se,B=mt+(J-mt)*Pe,_i=X+(ut-X)*Pe;i(new Rt(.2,1.15,.2),p,B,yi+.58,_i,!1),i(new Rt(.26,.12,.26),y,B,yi+1.2,_i,!1)}t.addCollider(Math.min(mt,J)-.15,0,Math.min(X,ut)-.15,Math.max(mt,J)+.15,yi+1.25,Math.max(X,ut)+.15)};v(n.x0,n.z0,n.x1,n.z0),v(n.x0,n.z0,n.x0,n.z1),v(n.x1,n.z0,n.x1,n.z1),v(n.x0,n.z1,r.x0,n.z1),v(r.x1,n.z1,n.x1,n.z1);for(let mt of[r.x0,r.x1])i(new Rt(.5,2.4,.5),y,mt,yi+1.2,n.z1,!0);let _=o.x1-o.x0,P=o.z1-o.z0,E=7.2,T=(o.x0+o.x1)/2,R=(o.z0+o.z1)/2,[b,M]=Xe(256,128);M.fillStyle="#f6e7c8",M.fillRect(0,0,256,128),M.fillStyle="#e8352c",M.fillRect(0,60,256,6);for(let mt=0;mt<5;mt++){let X=14+mt*48;for(let J of[14,78])M.fillStyle="#1d1530",M.fillRect(X-2,J-2,32,34),M.fillStyle="#9fd0f5",M.fillRect(X,J,28,30),M.fillStyle="rgba(255,255,255,0.45)",M.fillRect(X+3,J+3,6,24)}M.fillStyle="#2c7be8",M.fillRect(110,78,36,50),M.fillStyle="#ffe14d",M.fillRect(138,102,4,4);let I=qe(b,{repeat:!1}),L=new St({color:16181192}),D=new St({map:I});i(new Rt(_,E,P),[L,L,L,L,D,L],T,yi+E/2,R),i(new Rt(_+.8,.5,P+.8),y,T,yi+E+.25,R),t.addCollider(o.x0,0,o.z0,o.x1,yi+E+.5,o.z1,!0);let N=new oe;N.position.set(T,yi+E+.5,o.z1-1),e.add(N);let H=new nt(new ge(14,3.2),new Pt({map:an("DRIVING SCHOOL",{w:1024,h:230,color:"#ffffff",stroke:"#1d1530",bg:"#2c7be8",size:160})}));H.position.set(1.6,2.3,0),N.add(H);let F=new nt(new ge(3.2,3.2),new Pt({map:an("L",{w:256,h:256,color:"#e8352c",stroke:"#ffffff",bg:"#ffffff",size:230,italic:!1})}));F.position.set(-7.4,2.3,.01),N.add(F);for(let mt of[-5,6]){let X=new nt(new Rt(.25,.8,.25),y);X.position.set(mt,.4,0),N.add(X)}i(new ve(.12,.12,4.4,8),y,r.x0-3,yi+2.2,n.z1-1.2,!0);let Y=i(new ge(2.2,2.2),new Pt({map:F.material.map,side:oi}),r.x0-3,yi+4.6,n.z1-1.2,!1);Y.rotation.y=0;let k=Le.light,et=new St({color:2106414});i(new ve(.1,.12,3.2,8),et,k.x,yi+1.6,k.z,!0),i(new Rt(.7,1.9,.5),et,k.x,yi+3.9,k.z,!0);let lt={R:16726832,Y:16761375,G:3530858},_t={};["R","Y","G"].forEach((mt,X)=>{let J=new Pt({color:lt[mt]});_t[mt]=J;let ut=new nt(new ii(.22,12,10),J);ut.position.set(k.x,yi+4.5-X*.58,k.z-.27),e.add(ut)});let Wt={state:null,set(mt){this.state=mt;for(let X in _t)_t[X].color.set(lt[X]).multiplyScalar(X===mt?1:.15)}};return Wt.set("G"),{group:e,light:Wt}}var vs,Ys,Le,yi,Ju=Tt(()=>{ce();Ci();Hr();Ip(3,10);vs=ie(3),Ys=Zt(10),Le={yard:{x0:vs+4,x1:vs+60,z0:Ys+4,z1:Ys+60},gate:{x0:vs+46,x1:vs+58,z:Ys+60},laneX:vs+52,office:{x0:vs+6,x1:vs+26,z0:Ys+6,z1:Ys+22},light:{x:vs+59.1,z:Ys+54.6},stopZ:Ys+54.5},yi=.2});var a1,Bl,Ol,em=Tt(()=>{a1=`
#m1hud { position: absolute; inset: 0; pointer-events: none; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; color: #1d1530; }
#m1hud .obj { position: absolute; left: 14px; top: 14px; max-width: 46vw; padding: 8px 16px; border-radius: 16px; background: #ffe14d; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 21px; font-weight: 900; opacity: 0; transform: translateY(-10px); transition: opacity .25s, transform .25s; }
#m1hud .obj.on { opacity: 1; transform: none; }
#m1hud .say { position: absolute; left: 14px; top: 78px; display: flex; gap: 10px; align-items: flex-start; max-width: min(460px, 46vw); padding: 10px 16px 10px 10px; border-radius: 20px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; opacity: 0; transform: translateX(-20px); transition: opacity .25s, transform .25s; }
#m1hud .say.on { opacity: 1; transform: none; }
#m1hud .say .face { flex: none; width: 52px; height: 52px; border-radius: 50%; background: #7fd6b4; border: 3px solid #1d1530; font-size: 32px; line-height: 50px; text-align: center; }
#m1hud .say b { display: block; font-size: 15px; color: #12a37f; }
#m1hud .say p { margin: 2px 0 0; font-size: 20px; font-weight: 900; line-height: 1.25; }
#m1hud .light { position: absolute; left: 50%; top: 12px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 12px 6px; border-radius: 18px; background: #20242e; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; color: #fff; opacity: 0; transition: opacity .2s; }
#m1hud .light.on { opacity: 1; }
#m1hud .light i { width: 34px; height: 34px; border-radius: 50%; background: #3a3f4c; border: 2px solid #11131a; }
#m1hud .light i.r.lit { background: #ff3b30; box-shadow: 0 0 18px #ff3b30; }
#m1hud .light i.y.lit { background: #ffc21f; box-shadow: 0 0 18px #ffc21f; }
#m1hud .light i.g.lit { background: #35e06a; box-shadow: 0 0 18px #35e06a; }
#m1hud .light span { font-size: 15px; font-weight: 900; }
#m1hud .light.stop i.r.lit { animation: m1blink .45s ease-in-out infinite alternate; }
@keyframes m1blink { from { transform: scale(1); } to { transform: scale(1.18); } }
#m1hud .speed { position: absolute; left: 14px; bottom: 14px; width: 150px; height: 120px; opacity: 0; transition: opacity .2s; }
#m1hud .speed.on { opacity: 1; }
#m1hud .speed svg { position: absolute; inset: 0; }
#m1hud .speed .num { position: absolute; left: 0; right: 0; top: 50px; text-align: center; font: italic 900 40px Impact, "Arial Black", sans-serif; color: #fff; -webkit-text-stroke: 2px #1d1530; paint-order: stroke fill; }
#m1hud .speed .unit { position: absolute; left: 0; right: 0; top: 94px; text-align: center; font-size: 13px; font-weight: 900; color: #fff; -webkit-text-stroke: 1px #1d1530; paint-order: stroke fill; }
#m1hud .speed .limit { position: absolute; right: -40px; top: 10px; width: 50px; height: 50px; border-radius: 50%; background: #fff; border: 7px solid #e8352c; box-sizing: border-box; font: 900 20px/36px "Arial Black", sans-serif; text-align: center; display: none; }
#m1hud .speed .limit.on { display: block; }
#m1hud .speed .limit.over { animation: m1blink .3s ease-in-out infinite alternate; }
#m1hud .warn { position: absolute; right: 14px; top: 326px; padding: 6px 14px; border-radius: 999px; background: #fff; border: 3px solid #1d1530; box-shadow: 0 4px 0 #1d1530; font-size: 18px; font-weight: 900; display: none; }
#m1hud .warn.on { display: block; }
#m1hud .warn.hot { background: #ffcfc9; }
#m1hud .card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) scale(.6); width: min(520px, 90vw); padding: 18px 26px 20px; border-radius: 28px; background: #fff; border: 5px solid #1d1530; box-shadow: 0 10px 0 #1d1530; text-align: center; opacity: 0; transition: opacity .25s, transform .3s cubic-bezier(.2,1.6,.4,1); }
#m1hud .card.on { opacity: 1; transform: translate(-50%, -50%) scale(1); }
#m1hud .card h1 { margin: 0; font: italic 900 64px/1 Impact, "Arial Black", sans-serif; color: #ff5a1f; -webkit-text-stroke: 3px #1d1530; paint-order: stroke fill; text-shadow: 0 5px 0 #1d1530; transform: rotate(-3deg); }
#m1hud .card .why { margin: 12px 0 6px; font-size: 26px; font-weight: 900; }
#m1hud .card .hint { margin: 0 0 14px; padding: 8px 12px; border-radius: 14px; background: #eef4ff; border: 2px dashed #9fb4d8; font-size: 18px; }
#m1hud .card .keys { font-size: 18px; font-weight: 900; }
#m1hud .card .keys b { display: inline-block; padding: 1px 10px; border-radius: 8px; background: #ffe14d; border: 3px solid #1d1530; }
#m1hud .lic { display: flex; gap: 16px; align-items: center; margin: 14px 0; padding: 12px; border-radius: 16px; background: linear-gradient(135deg, #dff3ff, #fff6d6); border: 3px solid #1d1530; text-align: left; }
#m1hud .lic .pic { flex: none; width: 86px; height: 104px; border-radius: 12px; border: 3px solid #1d1530; display: flex; align-items: center; justify-content: center; font-size: 56px; }
#m1hud .lic .who { font: italic 900 30px Impact, "Arial Black", sans-serif; letter-spacing: .02em; }
#m1hud .lic .row { font-size: 15px; font-weight: 900; }
#m1hud .lic .stamp { margin-top: 6px; display: inline-block; padding: 2px 10px; border-radius: 8px; border: 3px solid #35b85a; color: #35b85a; font-weight: 900; transform: rotate(-6deg); }
#m1hud .stars { font-size: 44px; letter-spacing: 6px; color: #e0a800; -webkit-text-stroke: 2px #1d1530; paint-order: stroke fill; }
#m1hud .stars .off { color: #d8d4e0; }
#m1hud .coins { font-size: 22px; font-weight: 900; margin-bottom: 10px; }
`,Bl="M 20 92 A 58 58 0 1 1 130 92",Ol=class{constructor(t){if(!document.getElementById("m1-style")){let n=document.createElement("style");n.id="m1-style",n.textContent=a1,document.head.appendChild(n)}let e=this.root=document.createElement("div");e.id="m1hud",e.innerHTML=`
      <div class="obj"></div>
      <div class="say"><div class="face">\u{1F469}\u200D\u{1F3EB}</div><div><b>Instructor Ivy</b><p></p></div></div>
      <div class="light"><i class="r"></i><i class="y"></i><i class="g"></i><span></span></div>
      <div class="speed"><svg viewBox="0 0 150 120"><path d="${Bl}" fill="none" stroke="#1d1530" stroke-width="16" stroke-linecap="round"/>
        <path d="${Bl}" fill="none" stroke="#5b6374" stroke-width="10" stroke-linecap="round"/>
        <path class="bar" d="${Bl}" fill="none" stroke="#35e06a" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/>
        <path class="mark" d="${Bl}" fill="none" stroke="#ff3b30" stroke-width="16" pathLength="100" stroke-dasharray="0 100"/></svg>
        <div class="num">0</div><div class="unit">km/h</div><div class="limit">30</div></div>
      <div class="warn">\u26A0\uFE0F 0/3</div>
      <div class="card"></div>`,t.appendChild(e);let i=n=>e.querySelector(n);this.obj=i(".obj"),this.sayEl=i(".say"),this.sayText=i(".say p"),this.lightEl=i(".light"),this.lightDist=i(".light span"),this.lamps={R:i(".light .r"),Y:i(".light .y"),G:i(".light .g")},this.speedEl=i(".speed"),this.num=i(".speed .num"),this.bar=i(".speed .bar"),this.mark=i(".speed .mark"),this.limitEl=i(".speed .limit"),this.warnEl=i(".warn"),this.cardEl=i(".card"),this.sayT=0,this._last={}}_set(t,e,i){this._last[t]!==e&&(this._last[t]=e,i(e))}objective(t){this._set("obj",t||"",e=>{e&&(this.obj.textContent="\u{1F3AF} "+e),this.obj.classList.toggle("on",!!e)})}say(t,e){this.sayText.textContent=t,this.sayEl.classList.add("on"),this.sayT=e}light(t,e,i){this._set("light",t?t+(i?"!":""):"",()=>{this.lightEl.classList.toggle("on",!!t),this.lightEl.classList.toggle("stop",!!i);for(let n in this.lamps)this.lamps[n].classList.toggle("lit",n===t)}),t&&this._set("ldist",Math.max(0,Math.round(e)),n=>{this.lightDist.textContent=n+" m"})}speedo(t,e=0,i=0,n=!1){if(this._set("spOn",t,o=>this.speedEl.classList.toggle("on",o)),!t)return;let r=Math.round(e);this._set("sp",r,()=>{this.num.textContent=r;let o=Math.min(100,r/90*100);this.bar.setAttribute("stroke-dasharray",`${o} 100`),this.bar.setAttribute("stroke",n?"#ff3b30":r>60?"#ffc21f":"#35e06a")}),this._set("lim",i+(n?"!":""),()=>{this.limitEl.classList.toggle("on",!!i),this.limitEl.classList.toggle("over",!!n),this.limitEl.textContent=i;let o=i/90*100;this.mark.setAttribute("stroke-dasharray",i?`0 ${o-.8} 1.6 100`:"0 100")})}warnings(t,e){this._set("warn",e?t+"/"+e:"",i=>{this.warnEl.classList.toggle("on",!!i),this.warnEl.textContent="\u26A0\uFE0F "+i,this.warnEl.classList.toggle("hot",t>=e-1&&t>0)})}failCard(t,e){this.cardEl.innerHTML=`<h1>OOPS!</h1><div class="why">${t}</div><div class="hint">\u{1F4A1} ${e}</div>
      <div class="keys">Press <b>F</b> to try again &nbsp;\xB7&nbsp; <b>H</b> to stop the lesson</div>`,this.cardEl.classList.add("on")}licenceCard({name:t,shirt:e,stars:i,coins:n,date:r}){let o=[1,2,3].map(a=>`<span class="${a<=i?"":"off"}">\u2605</span>`).join("");this.cardEl.innerHTML=`<h1 style="font-size:48px;color:#35b85a">YOU PASSED!</h1>
      <div class="lic"><div class="pic" style="background:${e}">\u{1F642}</div>
        <div><div class="row">BRICK CITY DRIVING LICENCE</div><div class="who">${t}</div>
        <div class="row">Passed on ${r} \xB7 Learner car</div><div class="stamp">\u2714 APPROVED</div></div></div>
      <div class="stars">${o}</div><div class="coins">+${n} \u{1FA99}</div>
      <div class="keys">Press <b>F</b> to finish</div>`,this.cardEl.classList.add("on")}hideCard(){this.cardEl.classList.remove("on")}update(t){this.sayT>0&&(this.sayT-=t,this.sayT<=0&&this.sayEl.classList.remove("on"))}dispose(){this.root.remove();let t=document.getElementById("m1-style");t&&t.remove()}}});var l1,Fl,im=Tt(()=>{ce();Xr();l1=new A(-.45,.5,-.5),Fl=class{constructor(t){this.scene=t;let e=this.fig=Wr(8378036,5989236,15909526);for(let o of e.head.children)o.isMesh&&(o.geometry.type==="BoxGeometry"||o.geometry.type==="SphereGeometry"&&o.geometry.parameters.thetaLength<3)&&(o.visible=!1);let i=pe(7028262,{roughness:.7});ot(e.head,new ii(.385,20,10,0,Math.PI*2,0,Math.PI*.52),i,0,.03,-.02).scale.set(1,.9,1),ot(e.head,xi(.17),i,0,.28,-.3);let r=pe(1905968);for(let o of[-1,1]){let a=ot(e.head,Gr(.09,.018,6,16),r,o*.13,0,.35);a.userData.noOutline=!0}ot(e.head,Ot(.08,.02,.02),r,0,.01,.37).userData.noOutline=!0,this.clip=ot(e.handL,Ot(.36,.46,.04),pe(11104575),0,-.05,.12),ot(this.clip,Ot(.3,.36,.01),pe(16777215),0,-.02,.025),e.root.scale.setScalar(.88),t.add(e.root),this.car=null,this.talkT=0,this.t=0}standAt(t,e,i,n){this.car&&(this.car.root.remove(this.fig.root),this.scene.add(this.fig.root),this.car=null),this.fig.root.position.set(t,e,i),this.fig.root.rotation.set(0,n,0)}board(t){this.car!==t&&(this.scene.remove(this.fig.root),t.root.add(this.fig.root),this.fig.root.position.copy(l1),this.fig.root.rotation.set(0,0,0),this.fig.root.scale.setScalar(.88/t.root.scale.x),this.car=t)}talk(t){this.talkT=Math.max(this.talkT,t)}update(t){let e=this.fig,i=this.t+=t,n=!!this.car;this.talkT-=t;let r=this.talkT>0,o=1-Math.exp(-14*t),a=(l,c,h=l.rotation.z)=>{l.rotation.x+=(c-l.rotation.x)*o,l.rotation.z+=(h-l.rotation.z)*o};n?(a(e.legL,-1.45),a(e.legR,-1.45),a(e.kneeL,1.15),a(e.kneeR,1.15),a(e.armL,-.9,.15),a(e.elbowL,-.9),a(e.armR,r?-1.2+Math.sin(i*9)*.35:-.5,-.15),a(e.elbowR,r?-.8:-.4)):(a(e.legL,0),a(e.legR,0),a(e.kneeL,0),a(e.kneeR,0),a(e.armL,-.9,.15),a(e.elbowL,-1.1),a(e.armR,r?-1.6+Math.sin(i*8)*.4:Math.sin(i*1.6)*.05,r?-.5:-.12),a(e.elbowR,r?-.6:-.2)),e.head.rotation.x=r?Math.sin(i*11)*.09:Math.sin(i*.8)*.04,e.head.rotation.y=n&&!r?Math.sin(i*.5)*.25:0,e.body.position.y=.8+(n?0:Math.sin(i*2.2)*.012)}dispose(){this.fig.root.parent&&this.fig.root.parent.remove(this.fig.root)}}});function Qu(s,t,e,i,n=!0){let r=new oe,o=new Pt({color:e}),a=new Pt({color:e,transparent:!0,opacity:.22,depthWrite:!1}),l=(h,u,d,f)=>{let g=new nt(new ge(d,f).rotateX(-Math.PI/2),o);g.position.set(h,.03,u),r.add(g)};l(0,-t/2,s+.5,.5),l(0,t/2,s+.5,.5),l(-s/2,0,.5,t),l(s/2,0,.5,t);let c=new nt(new ge(s,t).rotateX(-Math.PI/2),a);if(c.position.y=.025,r.add(c),i){let h=new nt(new ge(s*.9,s*.32).rotateX(-Math.PI/2),new Pt({map:an(i,{w:512,h:180,color:"#ffffff",stroke:"#1d1530",size:140}),transparent:!0,depthWrite:!1}));h.position.set(0,.04,0),h.rotation.y=n?Math.PI:0,r.add(h)}return r.userData={w:s,d:t,fill:a},r}function h1(){let s=new oe,t=new St({color:16742938}),e=new St({color:16777215}),i=new nt(new Rt(.62,.08,.62),t);i.position.y=.04,s.add(i);let n=new nt(new Ai(.26,.8,12),t);n.position.y=.46,n.castShadow=!0,s.add(n);let r=new nt(new ve(.15,.19,.14,12),e);return r.position.y=.52,s.add(r),s}function u1(s){let t=new oe,e=new Pt({color:s}),i=new nt(new Ai(.9,1.4,4),e);i.rotation.x=Math.PI,i.position.y=.7,t.add(i);let n=new nt(new Rt(.6,1.4,.6),e);return n.position.y=2,t.add(n),t}function f1(){let s=new oe,t=new oe;s.add(t);let e=new Ao;e.moveTo(-.6,-1.6),e.lineTo(.6,-1.6),e.lineTo(.6,.2),e.lineTo(1.5,.2),e.lineTo(0,1.9),e.lineTo(-1.5,.2),e.lineTo(-.6,.2),e.closePath();let i=new Qa(e),n=new nt(i,new Pt({color:3530858,side:oi}));n.scale.setScalar(1.4),t.add(n);let r=new nt(i,new Pt({color:1905968,side:oi}));return r.scale.setScalar(1.65),r.position.set(0,-.05,-.04),t.add(r),s.userData.inner=t,s}function d1(){let s=new oe,t=new nt(new ve(.07,.07,3.2,8),new St({color:10133674}));t.position.y=1.6,s.add(t);let[e,i]=Xe(256,256);i.fillStyle="#fff",i.beginPath(),i.arc(128,128,120,0,7),i.fill(),i.lineWidth=30,i.strokeStyle="#e8352c",i.beginPath(),i.arc(128,128,104,0,7),i.stroke(),i.fillStyle="#1d1530",i.font='900 120px "Arial Black", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText("30",128,136);let n=new nt(new Ti(.7,28),new Pt({map:qe(e,{repeat:!1}),side:oi}));n.position.y=3.1,s.add(n);let r=new nt(new ge(1.1,.6),new Pt({map:an("SCHOOL",{w:256,h:128,color:"#1d1530",stroke:"#ffe14d",bg:"#ffe14d",size:80,italic:!1}),side:oi}));return r.position.y=2.1,s.add(r),s}function nm(s){let t=[],e=an("L",{w:128,h:128,color:"#e8352c",stroke:"#ffffff",bg:"#ffffff",size:110,italic:!1});for(let[h,u]of[[2.29,0],[-2.36,Math.PI]]){let d=new nt(new ge(.5,.5),new Pt({map:e}));d.position.set(0,.62,h),d.rotation.y=u,s.body.add(d),t.push(d)}let[i,n]=Xe(256,80);n.fillStyle="#ffffff",n.fillRect(0,0,256,80),n.fillStyle="#e8352c",n.font='900 70px "Arial Black", sans-serif',n.textBaseline="middle",n.fillText("L",12,44),n.fillStyle="#2c7be8",n.font='900 34px "Arial Black", sans-serif',n.fillText("LEARNER",66,44);let r=qe(i,{repeat:!1}),o=new Pt({map:r}),a=new St({color:16777215}),l=new nt(new Rt(1.3,.4,.32),[a,a,a,a,o,o]);l.position.set(0,1.42,-1.55),s.body.add(l),t.push(l);let c=[s.paintA,s.paintB];return s.setColors("#f6f6f2","#e8352c"),()=>{for(let h of t)s.body.remove(h);s.setColors(c[0],c[1])}}var Ms,kl,c1,Hl,sm=Tt(()=>{ce();Hr();Ju();Ms=.2,kl=new A,c1=new gi;Hl=class{constructor(t){this.scene=t;let e=this.group=new oe;e.name="m1course",t.add(e);let i=Le.laneX;this.boxes={go:Qu(6,8,3530858,"STOP"),back:Qu(6,8,2923496,"BACK UP"),finish:Qu(6,8,16763167,"FINISH",!1)},this.boxes.go.position.set(i,Ms,-11),this.boxes.back.position.set(i,Ms,-21),this.boxes.finish.position.set(i,Ms,5);for(let n in this.boxes)this.boxes[n].visible=!1,e.add(this.boxes[n]);this.gates=[[i-3,-2],[i+3,6],[i-3,14]].map(([n,r])=>{let o=new nt(new ge(5.2,1.2).rotateX(-Math.PI/2),new Pt({color:3530858,transparent:!0,opacity:.45,depthWrite:!1}));o.position.set(n,Ms+.03,r),o.visible=!1,e.add(o);let a=[-1,1].map(l=>{let c=h1();return e.add(c),{obj:c,home:new A(n+l*2.9,Ms,r),vel:new A,spin:new A,down:!1}});return{x:n,z:r,half:2.5,glow:o,cones:a}}),this.cones=this.gates.flatMap(n=>n.cones),this.arrow=u1(16769357),this.arrow.visible=!1,e.add(this.arrow),this.stopMat=new Pt({color:16777215,transparent:!0,opacity:.9}),this.stopLine=new nt(new ge(1,1).rotateX(-Math.PI/2),this.stopMat),this.stopLine.visible=!1,e.add(this.stopLine),this.turn=f1(),this.turn.visible=!1,e.add(this.turn),this.signs=[],this.t=0,this.arrowAt=null,this.resetCones(),this.showGates(!1)}show(t){for(let e in this.boxes)this.boxes[e].visible=e===t}inBox(t,e){let i=this.boxes[t],n=Math.abs(e.pos.x-i.position.x),r=Math.abs(e.pos.z-i.position.z);return n<i.userData.w/2-.9&&r<i.userData.d/2-1.2}resetCones(){for(let t of this.cones)t.down=!1,t.obj.position.copy(t.home),t.obj.rotation.set(0,0,0),t.vel.set(0,0,0)}showGates(t,e=-1){for(let i of this.cones)i.obj.visible=t;this.gates.forEach((i,n)=>{i.glow.visible=t&&n===e})}pointAt(t,e,i){this.arrowAt=t==null?null:new A(t,e,i),this.arrow.visible=!!this.arrowAt}stopLineAt(t,e,i,n){if(!t){this.stopLine.visible=!1;return}this.stopLine.visible=!0,this.stopLine.position.set(t.x,.04,t.z),this.stopLine.scale.set(e==="x"?.7:i,1,e==="x"?i:.7),this.stopMat.color.set(n?16726832:16777215),this.stopMat.opacity=n?.65+Math.sin(this.t*10)*.3:.85}turnArrowAt(t,e,i,n){if(!t){this.turn.visible=!1;return}this.turn.visible=!0,this.turn.position.set(t.x,5.2,t.z),this.turn.rotation.y=Math.atan2(-e,-i),this.turn.userData.inner.rotation.z=n==="right"?-Math.PI/2:0}addSchoolSigns(t){for(let[e,i,n]of t){let r=d1();r.position.set(e,Ms,i),r.rotation.y=n,this.group.add(r),this.signs.push(r)}}knock(t){let e=0,i=c1.copy(t.root.quaternion).invert();for(let n of this.cones)n.down||!n.obj.visible||(kl.copy(n.obj.position).sub(t.pos).applyQuaternion(i),Math.abs(kl.x)<1.2&&Math.abs(kl.z)<2.45&&kl.y<1.5&&(n.down=!0,e++,n.vel.set(t.vel.x*1.1+(Math.random()-.5)*3,5+Math.random()*2,t.vel.z*1.1+(Math.random()-.5)*3),n.spin.set((Math.random()-.5)*14,(Math.random()-.5)*6,(Math.random()-.5)*14)));return e}update(t){this.t+=t;for(let e of this.cones){if(!e.down||e.vel.lengthSq()<1e-4)continue;let i=e.obj;i.position.addScaledVector(e.vel,t),e.vel.y-=25*t,i.rotation.x+=e.spin.x*t,i.rotation.y+=e.spin.y*t,i.rotation.z+=e.spin.z*t,i.position.y<Ms&&(i.position.y=Ms,e.vel.multiplyScalar(.4),e.vel.y=Math.abs(e.vel.y)*.3,e.spin.multiplyScalar(.5),i.rotation.x=Math.PI/2,e.vel.length()<.6&&e.vel.set(0,0,0))}this.arrowAt&&(this.arrow.position.set(this.arrowAt.x,this.arrowAt.y+1.2+Math.sin(this.t*4)*.4,this.arrowAt.z),this.arrow.rotation.y+=t*2),this.turn.visible&&(this.turn.position.y=5.2+Math.sin(this.t*3)*.3);for(let e of this.gates)e.glow.visible&&(e.glow.material.opacity=.3+Math.sin(this.t*6)*.2)}dispose(){this.scene.remove(this.group)}}});var Vl,ju,tf,ef,Gn,Gl,rm=Tt(()=>{Ci();Vl=(s,t)=>t==="a"?s<7?"G":s<8?"Y":"R":s<8?"R":s<15?"G":"Y",ju=(s,t)=>s>=0&&s<=He&&t>=0&&t<=Ve&&!((s===4||s===5)&&t>=6&&t<=9),tf={a:7,s:15},ef={a:9,s:1},Gn=10,Gl=class{constructor(t,{tol:e=1.5,zone:i=null,skip:n=null}={}){this.game=t,this.tol=e,this.zone=i,this.skip=n,this.inKey=null,this.paveT=0,this.roadT=0,this.paved=!1,this.crashCd=0,this.overT=0,this.speedCd=0,this.events=[]}reset(){this.inKey=null,this.paveT=this.roadT=this.overT=0,this.paved=!1,this.crashCd=this.speedCd=0}inZone(t,e){let i=this.zone;return!!i&&t>i.x0&&t<i.x1&&e>i.z0&&e<i.z1}update(t){let e=this.game,i=e.car,n=i.pos,r=this.events;r.length=0;let o=Math.sin(i.yaw),a=Math.cos(i.yaw),l=Math.hypot(i.vel.x,i.vel.z),c=i.speed>=0?1:-1,h=n.x+o*2*c,u=n.z+a*2*c,d=Math.round((h-se(0))/ni),f=Math.round((u-Kt(0))/ni),g=null;if(ju(d,f)){let m=se(d),p=Kt(f),y=Math.abs(h-m),v=Math.abs(u-p),_=Math.abs(a)>.85?"a":Math.abs(o)>.85?"s":v>y?"a":"s",P=_==="a"?v:y,E=_==="a"?y:v;P<Gn-this.tol&&E<Gn?(g=d+","+f,g!==this.inKey&&l>2&&Vl(e.props.phase,_)==="R"&&r.push({type:"redLight",a:d,s:f})):this.inKey===d+","+f&&P<Gn+1&&E<Gn+1&&(g=this.inKey)}this.inKey=g,e.world.groundHeight(n.x,n.z)>.1&&!(this.skip&&this.skip(n.x,n.z))?(this.paveT+=t,this.roadT=0,this.paveT>.5&&!this.paved&&(this.paved=!0,r.push({type:"pavement"}))):(this.roadT+=t,this.roadT>1&&(this.paved=!1,this.paveT=0)),this.crashCd-=t;for(let m of i.events)(m.type==="bonk"||m.type==="hit")&&m.impact>3&&this.crashCd<=0&&(this.crashCd=2,r.push({type:"crash",what:m.what||"wall"}));return this.speedCd-=t,this.inZone(n.x,n.z)&&l>this.zone.limit?(this.overT+=t,this.overT>1&&this.speedCd<=0&&(this.speedCd=5,r.push({type:"speeding"}))):this.overT=0,r}ahead(){let t=this.game,e=t.car,i=e.pos,n=Math.sin(e.yaw),r=Math.cos(e.yaw),o=Math.abs(r)>=Math.abs(n)?"a":"s",a=null;if(o==="a"){let c=Math.round((i.x-se(0))/ni),h=Math.sign(r);if(Math.abs(i.x-se(c))>Gn)return null;for(let u=0;u<=Ve;u++){let d=(Kt(u)-i.z)*h;d>Gn-1&&d<75&&ju(c,u)&&(!a||d<a.rel)&&(a={a:c,s:u,rel:d})}}else{let c=Math.round((i.z-Kt(0))/ni),h=Math.sign(n);if(Math.abs(i.z-Kt(c))>Gn)return null;for(let u=0;u<=He;u++){let d=(se(u)-i.x)*h;d>Gn-1&&d<75&&ju(u,c)&&(!a||d<a.rel)&&(a={a:u,s:c,rel:d})}}if(!a)return null;let l=a.rel-Gn-2.2;return l>60?null:{state:Vl(t.props.phase,o),dist:l,a:a.a,s:a.s,axis:o}}}});var om,cn,nf,$r,am,Wl,lm,p1,$s,m1,cm,Xl,Zr,hm=Tt(()=>{ce();zl();Ci();Ju();em();im();sm();rm();om=.2,cn=Le.laneX,nf={x:cn,z:-23,yaw:0},$r={x:cn-2.7,z:-20.5},am={x:cn,z:-8},Wl={x0:se(3),x1:se(5),z0:Kt(10)-10,z1:Kt(10)+10,limit:35/3.6},lm=(s,t)=>s>Le.yard.x0&&s<Le.yard.x1&&t>Le.yard.z0&&t<Le.yard.z1||s>Le.gate.x0-3&&s<Le.gate.x1+3&&t>=Le.yard.z1-1&&t<Le.gate.z+5,p1={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]},$s=[{a:3,s:11,d:"W",turn:"right"},{a:3,s:10,d:"N",turn:"right",force:!0},{a:4,s:10,d:"E",turn:"straight"},{a:5,s:10,d:"E",turn:"right",force:!0},{a:5,s:11,d:"S",turn:"right"},{a:4,s:11,d:"W",turn:"straight"}].map(s=>{let[t,e]=p1[s.d],i=-e,n=t,r=se(s.a),o=Kt(s.s),a=l=>({x:r-t*l+i*4.6,z:o-e*l+n*4.6});return{...s,dx:t,dz:e,cx:r,cz:o,axis:e?"a":"s",exit:s.turn==="right"?[i,n]:[t,e],stop:a(10),sign:a(-2),start:{...a(66),yaw:Math.atan2(t,e)},pos:new A(r,1.5,o)}}),m1=new A(cn,1.5,Le.gate.z+4),cm=new Set(["goStop","reverse","slalom","yardLight","city","park"]),Xl=["Well done!","Great driving!","Super!","Nice and safe!","You are a natural!"],Zr=class extends _s{static decorate(t){(t.landmarks||(t.landmarks={})).drivingSchool=tm(t.scene,t.world)}begin(t){let e=this.game,i=e.car;if(this.hud||(this.hud=new Ol(document.getElementById("hud")),this.ivy=new Fl(e.scene),this.course=new Hl(e.scene),this.course.addSchoolSigns([[Wl.x0+14,Kt(10)+11,-Math.PI/2],[Wl.x1-12,Kt(10)+11,-Math.PI/2]]),this.undoCar=nm(i),this.rules=new Gl(e,{tol:1.5,zone:Wl,skip:lm}),this.light=e.landmarks.drivingSchool.light,this.queue=[],this.sayT=0,this.totalWarn=0,this.perfect=0),i.allowTurbo=!1,i.allowHop=!1,i.seatX=.42,i.frozen=!1,this.hud.hideCard(),this.rules.reset(),this.course.showGates(!1),this.course.show(null),this.course.stopLineAt(null),this.course.turnArrowAt(null),this.course.pointAt(null),this.cityWarn=0,this.hud.warnings(0,0),this.hud.light(null),this.stageT=0,this.outT=0,this.queue.length=0,this.won=!1,this.zoneSaid=!1,this.goSaid=!1,this.lightT=0,this.praisedYard=!1,t==="start"||!t)e.player.state==="drive"&&e.player.exitCar(),i.place(nf.x,nf.z,nf.yaw),this.ivy.standAt($r.x,om,$r.z,0),e.player.teleport(new A(am.x,om+.3,am.z)),e.player.yaw=Math.PI,e.cam.yaw=0,e.cam.pitch=.3,e.cam.first=!0,this.light.set("G"),this.course.resetCones(),this.totalWarn=0,this.perfect=0,this._stage("meet"),this.say("Hello, {name}! Come over here, I am by the car!");else if(t==="slalom")this._seat(cn,-21,0),this.light.set("G"),this.course.resetCones(),this._stage("slalom");else{let n=Math.max(0,Math.min(5,parseInt(t.slice(4),10)-1||0)),r=$s[n];this._seat(r.start.x,r.start.z,r.start.yaw),this.light.set("G"),e.props.phase=ef[r.axis],this._stage("city",n)}}_seat(t,e,i){let n=this.game,r=n.car,o=n.player;r.place(t,e,i),o.state!=="drive"&&o.enterCar(r),this.ivy.board(r),n.cam.yaw=i+Math.PI,n.cam.pitch=.3,n.cam.first=!0}say(t,e=!1){t=t.replace("{name}",this.game.save.name||"friend"),e?(this.queue.length=0,this._speak(t)):this.sayT>0||this.queue.length?this.queue.push(t):this._speak(t)}_speak(t){let e=1.4+t.length*.062;this.sayT=e,this.hud.say(t,e+.6),this.ivy.talk(e*.85),this.game.audio.speak(t,1.15,1)}_stage(t,e=0){this.stage=t,this.stageT=0,this.stopT=0;let i=this.course;switch(i.show(null),i.pointAt(null),this._wp(null),t){case"meet":this._obj("Walk over to Instructor Ivy"),i.pointAt($r.x,2.6,$r.z);break;case"getIn":this._obj("Get in the learner car \u2014 press C"),i.pointAt(this.game.car.pos.x,2.6,this.game.car.pos.z);break;case"goStop":this._obj("Drive to the green box and STOP"),i.show("go"),i.pointAt(cn,1.5,-11);break;case"reverse":this._obj("Hold S to back up into the blue box"),i.show("back"),i.pointAt(cn,1.5,-21);break;case"slalom":this.gate=0,this.prevZ=this.game.car.pos.z,this._obj("Drive through the green gates"),this.course.showGates(!0,0);break;case"yardLight":this.waitT=0,this._obj("Stop at the red light \u2014 wait for green"),i.pointAt(cn,1.5,Le.stopZ-3);break;case"city":this._target(e),this.course.showGates(!1);break;case"park":this._obj("Park in the yellow FINISH box"),i.show("finish"),i.pointAt(cn,1.5,5);break}}_obj(t){this.objText=t,this.hud.objective(t)}_wp(t){this.wpNow=t,this.game.ui.setWaypoint(t)}_target(t){if(this.target=t,this.entered=!1,this.forced=!1,this.released=!1,this.hinted=!1,this.praised=!1,this.waitT=0,t<$s.length){let e=$s[t];this._obj(`Light ${t+1} of 6: ${e.turn==="right"?"turn right \u27A1":"go straight on \u2B06"}`),this._wp({pos:e.pos,label:e.turn==="right"?"\u27A1 Turn right":"\u2B06 Straight on",color:"#35e06a"}),this.course.turnArrowAt(e.sign,e.dx,e.dz,e.turn)}else this._obj("Turn right into the driving school"),this._wp({pos:m1,label:"\u27A1 Driving school",color:"#35e06a"}),this.course.turnArrowAt({x:cn+8,z:Kt(11)-4.6},-1,0,"right"),this.course.stopLineAt(null)}update(t){let e=this.game,i=e.car,n=e.player,r=e.input;if(r.homePressed){e.missions.stop();return}this.stageT+=t,this.sayT-=t,this.sayT<=0&&this.queue.length&&this._speak(this.queue.shift()),this.course.update(t),this.ivy.update(t),this.hud.update(t);let o=n.state==="drive"&&n.car===i,a=Math.hypot(i.vel.x,i.vel.z);if(this.hud.speedo(o&&cm.has(this.stage),a*3.6,this.stage==="city"&&this.rules.inZone(i.pos.x,i.pos.z)?30:0,this.rules.inZone(i.pos.x,i.pos.z)&&a>Wl.limit),this.stage==="failed"){this.stageT>.6&&r.actionPressed&&this.begin(this.failCp);return}if(this.stage==="licence"){this.stageT>1.2&&r.actionPressed&&(this.won=!0,this.win({stars:this.stars,coins:this.coins}));return}if(cm.has(this.stage)&&!o){if(this.outT===0&&(e.ui.setWaypoint({pos:i.pos,label:"\u{1F697} Learner car",color:"#ffe14d"}),this.hud.objective("Get back in the car \u2014 press C"),this.hud.light(null)),this.outT+=t,this.outT>10&&this.outT-t<=10&&this.say("Hop back in, {name}! We are in the middle of a lesson.",!0),this.stage==="city"&&this.outT>30){e.missions.stop();return}return}switch(this.outT>0&&(this.outT=0,this.hud.objective(this.objText),e.ui.setWaypoint(this.wpNow)),this.stage){case"meet":this._meet();break;case"getIn":o&&this._boarded();break;case"goStop":this._box("go",a,t,()=>{this.say("Great stop, {name}!"),this.say("Now hold S to go backwards into the blue box. Look behind you!"),this._stage("reverse")});break;case"reverse":this._box("back",a,t,()=>{this.say("Brilliant! Now steer with A and D. Drive through the green gates!"),this._stage("slalom")});break;case"slalom":this._slalom(t);break;case"yardLight":this._yardLight(t,a);break;case"city":this._city(t,a);break;case"park":this._box("finish",a,t,()=>this._licence());break}}_meet(){let t=this.game,e=t.player.pos;if(t.player.state==="drive"&&t.player.car===t.car){this._boarded();return}let i=Math.hypot(e.x-$r.x,e.z-$r.z)<3.5;i&&t.ui.setPrompt("\u{1F44B} Press <b>F</b> to talk to Ivy"),i&&t.input.actionPressed&&(t.ui.setPrompt(""),this.say("Welcome to Brick City Driving School! Every hero needs a driving licence.",!0),this.say("Today you learn to go, stop and steer, and the most important rule of all: red means STOP!"),this.say("Hop in the learner car. Press C!"),this._stage("getIn"))}_boarded(){this.ivy.board(this.game.car),this.say("Let's go! Press W to go, and S to stop. Drive to the green box.",!0),this._stage("goStop")}_box(t,e,i,n){let r=this.game.car,o=t!=="back"||Math.abs(Math.atan2(Math.sin(r.yaw),Math.cos(r.yaw)))<.6;this.course.inBox(t,r)&&e<.5&&o?(this.stopT+=i,this.stopT>.8&&(this.game.audio.coin(4),this.game.fx.sparkle(r.pos.clone().setY(2),3530858,20),n())):this.stopT=0}_slalom(t){let e=this.game,i=e.car,n=this.course,r=n.gates[this.gate],o=n.knock(i);if(o&&(this.totalWarn+=o,e.fx.pop("BONK!",i.pos.clone().setY(3),"#ff7a1a",2.6),e.audio.pop(),this.say("Oops, a cone! Steer gently.",!0)),r){n.pointAt(r.x,1.5,r.z);let a=i.pos.z;this.prevZ<r.z&&a>=r.z&&(Math.abs(i.pos.x-r.x)<r.half?(e.audio.coin(this.gate*2),e.fx.sparkle(new A(r.x,1.5,r.z),3530858,16),this.gate++,n.showGates(!0,this.gate),this.gate===2?(this.say("See the little traffic light at the end? Watch it!",!0),this.light.set("Y"),this.lightT=1.2):this.say(Xl[Math.random()*Xl.length|0])):this.say("Missed the gate! Back up and drive through the green gap.",!0)),this.prevZ=a}this.lightT>0&&(this.lightT-=t,this.lightT<=0&&this.light.set("R")),this.gate>=n.gates.length&&(this.light.set("R"),this.say("Red means STOP. Stop before the white line!",!0),this._stage("yardLight"))}_yardLight(t,e){let i=this.game,n=i.car,r=n.pos.z+Math.cos(n.yaw)*2.2;if(this.hud.light(this.light.state,Le.stopZ-r,this.light.state==="R"),this.light.state!=="G"){if(r>Le.stopZ+.4){i.audio.tone(160,.4,{to:80,type:"square",vol:.14}),this.say("Whoa! That light was red. Let's try that again!",!0),n.place(cn,2,0),this.waitT=0,this.light.set("R");return}e<.5&&r>Le.stopZ-14&&(this.waitT+=t,this.waitT>.3&&!this.praisedYard&&(this.praisedYard=!0,this.say("Perfect stop! Now wait for green\u2026",!0)),this.waitT>3&&(this.light.set("G"),i.audio.coin(6),this.say("Green means GO! Drive out of the gate and turn right.",!0),this.hud.light(null)))}n.pos.z>Le.gate.z+3&&(this.hud.light(null),this.praisedYard=!1,this.say("Into the city! Follow the green arrows. Red means stop, yellow means get ready, green means go!",!0),this._stage("city",0))}_city(t,e){let i=this.game,n=i.car,r=n.pos;for(let f of this.rules.update(t)){if(f.type==="redLight"){this._fail("That light was RED!","Watch the light at the top of the screen. Red means stop before the white line.");return}if(this._warn(f.type),this.stage!=="city")return}if(this.rules.inZone(r.x,r.z)&&!this.zoneSaid&&(this.zoneSaid=!0,this.say("Kids are playing here. Slow down to 30!",!0)),this.target>=$s.length){let f=this.rules.ahead();this.hud.light(f?f.state:null,f?f.dist:0,f&&f.state==="R"&&f.dist<30),lm(r.x,r.z)&&r.z<Le.yard.z1-1.5&&(this.course.turnArrowAt(null),this.game.ui.setWaypoint(null),this.hud.light(null),this.say("Park in the yellow box."),this._stage("park"));return}let o=$s[this.target],a=Vl(i.props.phase,o.axis),l=(o.stop.x-r.x)*o.dx+(o.stop.z-r.z)*o.dz-2.2,h=l>-2&&l<60&&Math.abs((r.x-o.stop.x)*o.dz-(r.z-o.stop.z)*o.dx)<12?{state:a,dist:l}:this.rules.ahead();this.hud.light(h?h.state:null,h?h.dist:0,h&&h.state==="R"&&h.dist<30),this.course.stopLineAt(o.stop,o.axis==="s"?"x":"z",9.2,a==="R"&&l<35&&l>-2);let u=o.axis==="a"?16-i.props.phase:8-i.props.phase;if(o.force&&!this.forced&&l<Math.max(25,e*2.2+8)&&l>6&&(this.forced=!0,a==="G"&&(i.props.phase=tf[o.axis],this.say("The light is changing! Get ready to stop.",!0),this.hinted=!0)),o.force&&this.forced&&!this.praised&&a==="R"&&u<2.5&&l>-1&&(i.props.phase=ef[o.axis]),!this.hinted&&a!=="G"&&l<45&&l>5&&(this.hinted=!0,this.say("Red light ahead. Get ready to stop.",!0)),a!=="G"&&e<.5&&l>-1.5&&l<30?(this.waitT+=t,!this.praised&&this.waitT>.3&&(this.praised=!0,this.perfect++,i.fx.pop("PERFECT STOP!",r.clone().setY(3.4),"#35e06a",2.8),i.audio.coin(5),this.say("Perfect stop! Now wait for green\u2026",!0)),o.force&&!this.released&&this.waitT>3&&a==="R"&&u>2&&(this.released=!0,i.props.phase=tf[o.axis==="a"?"s":"a"])):this.waitT=0,this.praised&&a==="G"&&!this.goSaid&&(this.goSaid=!0,this.say("Green! Off you go!",!0)),Math.abs(r.x-o.cx)<10&&Math.abs(r.z-o.cz)<10)this.entered=!0;else if(this.entered){this.entered=!1;let f=n.vel,g=Math.hypot(f.x,f.z)||1;(f.x*o.exit[0]+f.z*o.exit[1])/g>.5?(i.audio.coin(this.target+3),this.goSaid=!1,this._target(this.target+1),this.say(this.target>=$s.length?"Last one! Turn right into the driving school.":Xl[Math.random()*Xl.length|0])):this.say("Oops, wrong way! Follow the green arrow.",!0)}}_warn(t){let e=this.game;this.cityWarn++,this.totalWarn++,this.hud.warnings(this.cityWarn,3),e.fx.pop("OOPS!",e.car.pos.clone().setY(3.2),"#ff7a1a",2.6),e.audio.tone(220,.25,{to:140,type:"square",vol:.1});let i={pavement:"Bumpy! Stay on the grey road.",crash:"Ouch! Careful, leave space around you.",speeding:"Too fast! Kids are playing here. Slow down to 30!"}[t];this.cityWarn>=3?this._fail("Too many bumps!","Go slower and stay on the grey road."):this.say(i,!0)}_fail(t,e){let i=this.game;this.failCp="city"+(Math.min(this.target,$s.length-1)+1),this.stage="failed",this.stageT=0,i.car.frozen=!0,this.hud.failCard(t,e),this.hud.light(null),i.ui.setWaypoint(null),this.course.turnArrowAt(null),this.course.stopLineAt(null),i.audio.tone(180,.5,{to:70,type:"square",vol:.14}),this.say(t.startsWith("That light")?"Whoa! That light was red. Let's try that again!":"That's too many bumps. Let's practise again!",!0)}_licence(){let t=this.game,e=t.car;this.stage="licence",this.stageT=0,e.frozen=!0,this.stars=this.totalWarn===0&&this.perfect>=2?3:this.totalWarn<=1?2:1,this.coins=10+5*this.stars;let i=new Date;this.hud.objective(""),this.hud.light(null),this.hud.warnings(0,0),this.hud.licenceCard({name:t.save.name||"Hero",shirt:t.save.shirt||"#e8352c",stars:this.stars,coins:this.coins,date:i.toLocaleDateString()}),t.fx.confetti(e.pos.clone().setY(3)),t.audio.fanfare(),this.say("You did it, {name}! Here is your driving licence!",!0)}cleanup(){let t=this.game,e=t.car,i=t.player;this.hud&&(this.hud.dispose(),this.course.dispose(),this.ivy.dispose(),this.undoCar(),e.allowTurbo=!0,e.allowHop=!0,e.frozen=!1,e.seatX=0,this.won||(i.state==="drive"&&i.car===e&&i.exitCar(),e.reset()),t.ui.setWaypoint(null),t.ui.setPrompt(""),this.light.set("G"),this.hud=null)}};ws(Zr,"checkpoints",["start","slalom","city1","city2","city3","city4","city5","city6"])});function dm(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let n=new hs(i);return n.colorSpace=Ke,n.anisotropy=4,n}var um,fm,g1,x1,ql,pm=Tt(()=>{ce();Ku();Xr();um=15912247,fm=1780276;g1=()=>dm(512,96,(s,t,e)=>{let i=[.32,.6,.42,.82,.5,.94,0,0,0,.88,.46,.7,.55,.3],n=t/i.length;s.fillStyle="#1b2a34",i.forEach((r,o)=>{r&&s.fillRect(o*n+2,e*(1-r),n-4,e*r)}),s.fillRect(0,e*.86,t,e*.14),s.font=`900 ${e*.6|0}px Impact, "Arial Black", sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText("TAXI",t/2,e*.48)}),x1=()=>dm(256,80,(s,t,e)=>{s.fillStyle="#ffffff",s.fillRect(0,0,t,e),s.fillStyle="#2c7be8",s.beginPath(),s.roundRect(6,24,t-12,e-30,10),s.fill(),s.fillStyle="#2c7be8",s.font='italic 900 18px "Arial Black", sans-serif',s.textAlign="left",s.textBaseline="middle",s.fillText("welcome to",12,13),s.fillStyle="#ffffff",s.font='italic 900 34px Impact, "Arial Black", sans-serif',s.textAlign="center",s.fillText("BRICK CITY \u2708",t/2,52)}),ql=class extends Yr{constructor(t){let e={},i=t.props,n=Object.create(i);n.dynamic=(r,o,a,l)=>{let c=Math.hypot(a.x,a.z),h=i.dynamic(r,o,a,l);return h&&e.taxi&&(e.taxi.hits++,e.taxi.hitSpeed=c),h},super(t.scene,t.world,n,t.fx,t.audio,um,fm),e.taxi=this,this.hits=0,this.hitSpeed=0,this.bonks=0}_build(){let t=this.root=new oe,e=this.mA=pe(um,{roughness:.35}),i=this.mB=pe(fm,{roughness:.5}),n=pe(2106414),r=pe(7106152),o=pe(16777215,{roughness:.4}),a=new Ri({color:12577279,transparent:!0,opacity:.4,roughness:.1}),l=(f,g,x,m,p=0)=>{let y=ot(c,f,a,g,x,m);return y.rotation.x=p,y.castShadow=!1,y.userData.noOutline=!0,y},c=this.body=Fi(t,0,0,0);ot(c,Ot(2,.5,4.6),e,0,.62,0),ot(c,Ot(2.04,.16,4.4),i,0,.42,0),ot(c,Ot(1.9,.22,1.5),e,0,.95,1.45).rotation.x=.1,ot(c,Ot(1.9,.3,1.2),e,0,.98,-1.65);for(let f of[-.5,0,.5])for(let g of[-1.35,-1.9])ot(c,qi(.13,.13,.1,10),e,f,1.18,g);ot(c,Ot(1.78,.12,1.75),i,0,1.62,-.28);for(let f of[-1,1])ot(c,Ot(.1,.52,.1),i,f*.84,1.36,.5),ot(c,Ot(.1,.52,.28),i,f*.84,1.36,-1.04);ot(c,Ot(1.5,.3,1.6),n,0,.92,-.25),ot(c,Gr(.2,.04,6,14),n,-.4,1.15,.3).rotation.x=-.5,l(Ot(1.62,.5,.04),0,1.33,.62,-.38),l(Ot(1.6,.4,.04),0,1.36,-1.13);for(let f of[-1,1])l(Ot(.04,.36,1.28),f*.85,1.36,-.27);ot(c,Ot(1.5,.22,.1),i,0,.6,2.31),ot(c,Ot(2.02,.14,.2),i,0,.36,2.3),ot(c,Ot(2.02,.14,.2),i,0,.36,-2.3);for(let f of[-1,1])ot(c,xi(.16),new Pt({color:16774080}),f*.68,.78,2.22).userData.noOutline=!0,ot(c,Ot(.42,.14,.06),new Pt({color:16724016}),f*.6,.84,-2.31).userData.noOutline=!0;this.doorTex=g1();let h=new Pt({map:this.doorTex,transparent:!0,depthWrite:!1});for(let f of[-1,1]){let g=new nt(new ge(3.4,.62),h);g.position.set(f*1.012,.64,.05),g.rotation.y=f*Math.PI/2,g.renderOrder=1,c.add(g)}let u=this.sign=Fi(c,0,1.68,-.28);ot(u,Ot(.36,.08,1.2),i,0,.04,0),ot(u,Ot(.3,.36,1.1),o,0,.26,0),this.signTex=x1();let d=new Pt({map:this.signTex});for(let f of[-1,1]){let g=new nt(new ge(1.06,.33),d);g.position.set(f*.152,.26,0),g.rotation.y=f*Math.PI/2,u.add(g)}this.lampMat=new Pt({color:3530858}),ot(u,Ot(.22,.12,.22),this.lampMat,0,.5,.38).userData.noOutline=!0,this.flames=[];for(let f of[-1,1]){let g=ot(c,Tl(.14,.9,8),new Pt({color:16752671}),f*.45,.5,-3);g.rotation.x=-Math.PI/2,g.castShadow=!1,g.userData.noOutline=!0,g.visible=!1,this.flames.push(g)}this.wheels=[];for(let f of[-1,1])for(let g of[-1,1]){let x=Fi(t,f*1.06,.48,g*1.5),m=Fi(x,0,0,0);ot(m,qi(.48,.48,.4,16),n).rotation.z=Math.PI/2,ot(m,qi(.24,.24,.44,10),r).rotation.z=Math.PI/2,ot(m,Ot(.46,.1,.62),r),this.wheels.push({w:x,spin:m,front:g>0})}Ws(t,.04),this.scene.add(t),this.blob=new nt(new Ti(1,20),new Pt({color:0,transparent:!0,opacity:.32,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.blob.scale.set(1.5,2.8,1),this.blob.renderOrder=2,this.scene.add(this.blob)}_bonk(...t){this.bonkT<=0&&this.bonks++,super._bonk(...t)}setBusy(t){this.lampMat.color.set(t?16726832:3530858)}place(t,e,i){if(super.place){super.place(t,e,i);return}this.pos.set(t,0,e),this.yaw=i,this.speed=this.vy=this.steer=this.pitch=this.roll=0,this.vel.set(0,0,0),this.grounded=!0,this._place()}door(t){return t.set(this.pos.x-Math.cos(this.yaw)*1.6,0,this.pos.z+Math.sin(this.yaw)*1.6)}dispose(){this.scene.remove(this.root),this.scene.remove(this.blob),this.doorTex.dispose(),this.signTex.dispose()}}});function xm(s,t){let e=Math.round((s-se(0))/84),i=Math.round((t-Kt(0))/84);return y1(e,i)&&Math.abs(s-se(e))<10&&Math.abs(t-Kt(i))<10?{a:e,s:i}:null}function sf(s,t){let e=null,i=1/0;for(let r=0;r<Kr;r++)for(let o=0;o<hn-1;o++){if(!Jr(r,o))continue;let a=Bt(t,Kt(o),Kt(o+1)),l=Math.hypot(s-se(r),t-a);l<i&&(i=l,e={kind:"a",a:r,s:o,px:se(r),pz:a})}for(let r=0;r<hn;r++)for(let o=0;o<Kr-1;o++){if(!Qr(o,r))continue;let a=Bt(s,se(o),se(o+1)),l=Math.hypot(s-a,t-Kt(r));l<i&&(i=l,e={kind:"s",a:o,s:r,px:a,pz:Kt(r)})}let n=e;return n.kind==="a"?{x:s,z:t,px:n.px,pz:n.pz,perp:i,seg:`a${n.a}:${n.s}`,along:n.pz,ends:[{n:bs(n.a,n.s),d:n.pz-Kt(n.s)},{n:bs(n.a,n.s+1),d:Kt(n.s+1)-n.pz}]}:{x:s,z:t,px:n.px,pz:n.pz,perp:i,seg:`s${n.s}:${n.a}`,along:n.px,ends:[{n:bs(n.a,n.s),d:n.px-se(n.a)},{n:bs(n.a+1,n.s),d:se(n.a+1)-n.px}]}}function _1(s,t){let e=s/hn|0,i=s%hn;Jr(e,i)&&t(bs(e,i+1)),Jr(e,i-1)&&t(bs(e,i-1)),Qr(e,i)&&t(bs(e+1,i)),Qr(e-1,i)&&t(bs(e-1,i))}function v1(s){let t=new Float64Array(Yl).fill(1/0),e=new Int32Array(Yl).fill(-1),i=new Uint8Array(Yl);for(let[n,r]of s)r<t[n]&&(t[n]=r);for(;;){let n=-1,r=1/0;for(let o=0;o<Yl;o++)!i[o]&&t[o]<r&&(r=t[o],n=o);if(n<0)break;i[n]=1,_1(n,o=>{let a=r+84;a<t[o]&&(t[o]=a,e[o]=n)})}return{dist:t,prev:e}}function $l(s,t){let e=sf(s,t),{dist:i,prev:n}=v1(e.ends.map(a=>[a.n,e.perp+a.d])),r=a=>e.seg===a.seg?e.perp+a.perp+Math.abs(e.along-a.along):1/0,o=a=>{let l=null,c=1/0;for(let h of a.ends){let u=i[h.n]+h.d+a.perp;u<c&&(c=u,l=h)}return{end:l,d:c}};return{distTo(a,l){let c=sf(a,l);return Math.min(r(c),o(c).d)},pathTo(a,l){let c=sf(a,l),{end:h,d:u}=o(c),d=[{x:s,z:t},{x:e.px,z:e.pz}];if(r(c)<=u)return d.concat([{x:c.px,z:c.pz},{x:a,z:l}]);let f=[];for(let g=h.n;g>=0;g=n[g])f.push(M1(g));return d.concat(f.reverse(),[{x:c.px,z:c.pz},{x:a,z:l}])}}}var Kr,hn,Yl,mm,gm,bs,Jr,Qr,y1,M1,Zl=Tt(()=>{Ci();_n();Kr=He+1,hn=Ve+1,Yl=Kr*hn,mm=s=>s===4||s===5,gm=s=>s>=6&&s<=9,bs=(s,t)=>s*hn+t,Jr=(s,t)=>s>=0&&s<Kr&&t>=0&&t<hn-1&&!(mm(s)&&t>=5&&t<=9),Qr=(s,t)=>s>=0&&s<Kr-1&&t>=0&&t<hn&&!(gm(t)&&s>=3&&s<=5),y1=(s,t)=>s>=0&&s<Kr&&t>=0&&t<hn&&!(mm(s)&&gm(t));M1=s=>({x:se(s/hn|0),z:Kt(s%hn)})});var ze,Kl,rf=Tt(()=>{Ci();Dl();ze=(s,t,e,i,n,r={})=>({id:s,name:t,icon:e,pos:{x:i,z:n},...r}),Kl=Object.fromEntries([ze("start","Start building","\u{1F3E0}",0,27,{block:[4,10]}),ze("drivingSchool","Driving School","\u{1F6A6}",ie(3)+52,Zt(10)+64,{block:[3,10]}),ze("carWash","Bubbles Car Wash","\u{1FAE7}",ie(5)+32,Zt(10),{block:[5,10]}),ze("taxiRank","Taxi rank","\u{1F695}",ie(5)+32,Kt(11)+8.4),ze("hospital","Hospital","\u{1F3E5}",se(6)+8.4,Zt(12)+32,{block:[6,12]}),ze("policeStation","Police Station","\u{1F693}",ie(2)+64,Zt(15)+32,{block:[2,15]}),ze("helipad","Police helipad","\u{1F681}",ie(2)+64,Zt(15)+32,{block:[2,15]}),ze("prison","Brick Rock Prison","\u{1F512}",ie(0)+32,Zt(0)+64,{block:[0,0]}),ze("safehouse","Rusty's Secret Garage","\u{1F3DA}\uFE0F",ie(8)+32,Zt(20),{block:[8,20]}),ze("diner","Rocket Diner","\u{1F680}",se(7)+8.4,Zt(11)+32,{block:[7,11]}),ze("fireStation","Fire Station","\u{1F692}",se(2)+8.4,Zt(11)+32,{block:[1,11]}),ze("warehouse","Brick Box Warehouse","\u{1F4E6}",se(2)+8.4,Zt(8)+32,{block:[1,8]}),ze("depot","City Depot","\u267B\uFE0F",se(8)+8.4,Zt(8)+32,{block:[8,8]}),ze("pipsHouse","Pip's House","\u{1F382}",se(7)+8.4,Zt(4)+32,{block:[7,4]}),ze("toyShop","Tiny Bricks Toy Shop","\u{1F9F8}",ie(5)+32,Kt(13)+8.4),ze("buildingSite","Building site","\u{1F3D7}\uFE0F",ie(7)+32,Kt(16)+8.4),ze("hotDog","Frank's Hot Dog Hut","\u{1F32D}",20,kt.z1-8),ze("iceCream","Scoops ice-cream van","\u{1F366}",-30,Kt(21)+8.4),ze("balloons","Bella's Balloons","\u{1F388}",si.x,si.z+si.r+8),ze("northBridge","North bridge","\u{1F309}",384,Kt(6)),ze("southBridge","South bridge","\u{1F309}",384,Kt(16)),ze("tower","The Big Tower","\u{1F5FC}",0,Zt(12)-6),ze("pier","Pier & Ferris wheel","\u{1F3A1}",0,Kt(21)+12)].map(s=>[s.id,s]))});function je(s,t,e,i){return s==="a"?{x:se(t)+i*8.4,z:e,yaw:i>0?Math.PI:0,px:se(t)+i*11.6,pz:e}:{x:e,z:Kt(t)+i*8.4,yaw:i>0?Math.PI/2:-Math.PI/2,px:e,pz:Kt(t)+i*11.6}}function b1(){let s=new Set(["4,12"]);for(let i of Object.values(Kl))i.block&&s.add(i.block.join(","));let t=Object.values(Jl).concat([Wn]),e=[];for(let i=0;i<He;i++)for(let n=0;n<Ve;n++){if(Xi(i,n)||s.has(i+","+n))continue;let r=ie(i)+32,o=Zt(n)+32;[["n",Qr(i,n),je("s",n,r,1)],["s",Qr(i,n+1),je("s",n+1,r,-1)],["w",Jr(i,n),je("a",i,o,1)],["e",Jr(i+1,n),je("a",i+1,o,-1)]].forEach(([l,c,h],u)=>{if(!c||t.some(f=>Math.hypot(f.x-h.x,f.z-h.z)<40))return;let d=ym[(i*7+n*3+u*5)%ym.length];e.push({id:`h${i}.${n}${l}`,name:`the ${d} door`,icon:"\u{1F3E0}",...h})})}return e}var Wn,Si,Jl,ym,of,_m=Tt(()=>{Ci();rf();Zl();Wn=je("s",11,ie(5)+32,1),Si=(s,t,e,i)=>({id:s,name:t,icon:e,...i}),Jl=Object.fromEntries([Si("pier","the Pier","\u{1F3A1}",je("s",21,0,1)),Si("tower","the Big Tower","\u{1F5FC}",je("s",12,0,1)),Si("pond","the Duck Pond","\u{1F986}",je("a",3,-322,1)),Si("hotDog","Frank's Hot Dogs","\u{1F32D}",je("s",10,20,-1)),Si("diner","the Rocket Diner","\u{1F680}",je("a",7,Zt(11)+32,1)),Si("hospital","the Hospital","\u{1F3E5}",je("a",6,Zt(12)+32,1)),Si("police","the Police Station","\u{1F693}",je("a",3,Zt(15)+32,-1)),Si("start","the Start Building","\u{1F3E0}",je("s",11,16,-1)),Si("pips","Pip's House","\u{1F382}",je("a",7,Zt(4)+32,1)),Si("toys","the Toy Shop","\u{1F9F8}",je("s",13,ie(5)+32,1)),Si("fire","the Fire Station","\u{1F692}",je("a",2,Zt(11)+32,-1)),Si("carWash","the Car Wash","\u{1FAE7}",je("s",10,ie(5)+32,1)),Si("school","the Driving School","\u{1F6A6}",je("s",11,ie(3)+32,-1)),Si("warehouse","the Warehouse","\u{1F4E6}",je("a",2,Zt(8)+32,-1)),Si("site","the Building Site","\u{1F3D7}\uFE0F",je("s",16,ie(7)+32,1))].map(s=>[s.id,s])),ym=["red","blue","green","yellow","purple","orange","pink","white"];of=b1()});function S1(s){let t=Wr(s.shirt,s.pants,s.skin),e=o=>(Ws(o,.03),o),[,i,n]=t.head.children;if(s.hair!==void 0&&(i.material=pe(s.hair,{roughness:.8}),n.visible=!1),s.curls)for(let[o,a]of[[-.2,-.1],[.2,-.1],[0,-.22],[-.12,.12],[.14,.1]])e(ot(t.head,xi(.13,10,8),i.material,o,.3,a));if(s.bun&&e(ot(t.head,xi(.17,12,10),i.material,0,.18,-.32)),s.chefHat&&e(ot(t.head,qi(.3,.26,.42,14),pe(16777215),0,.5,0)),s.glasses){let o=ot(t.head,Ot(.46,.1,.05),pe(1905968,{roughness:.2}),0,.02,.35);o.userData.noOutline=!0}if(s.helmet){let o=ot(t.head,xi(.52,18,14),new Ri({color:12577279,transparent:!0,opacity:.35,roughness:.05}),0,.02,0);o.userData.noOutline=!0,o.castShadow=!1}let r=t.handR;if(s.carry==="suitcase"&&e(ot(r,Ot(.5,.38,.16),pe(9067058),0,-.24,0)),s.carry==="briefcase"&&e(ot(r,Ot(.44,.3,.12),pe(2106414),0,-.2,0)),s.carry==="handbag"&&e(ot(r,Ot(.26,.22,.1),pe(14240396),0,-.16,0)),s.carry==="ball"&&e(ot(t.handL,xi(.2,12,10),pe(16777215),0,-.18,.1)),s.carry==="guitar"){let o=e(ot(t.body,Ot(.42,1,.14),pe(2106414),0,.3,-.34));o.rotation.z=.25}return t}function w1(s){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#ffd21f",e.strokeStyle="#1d1530",e.lineWidth=8,e.beginPath(),e.arc(64,56,46,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.moveTo(50,96),e.lineTo(64,122),e.lineTo(78,96),e.closePath(),e.fill(),e.stroke(),e.font='56px "Segoe UI Emoji", "Apple Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(s,64,60);let i=new hs(t);return i.colorSpace=Ke,i}var af,Xn,Ql,vm=Tt(()=>{ce();Xr();af=[{id:"tina",name:"Tina",icon:"\u{1F9F3}",wants:["pier","tower","pond"],hello:"Take me to see the sights!",pitch:1.25,look:{shirt:16052708,pants:9225456,skin:14262899,hair:1905968,curls:!0,glasses:!0,carry:"suitcase"}},{id:"briefcase",name:"Mr. Briefcase",icon:"\u{1F4BC}",wants:["tower","police","hospital"],hello:"Big meeting, please hurry!",pitch:.85,rush:!0,look:{shirt:3817301,pants:3817301,skin:16767416,hair:5913640,carry:"briefcase"}},{id:"rose",name:"Grandma Rose",icon:"\u{1F475}",wants:["pond","diner"],hello:"Not too fast, dear!",pitch:1.05,rush:!1,look:{shirt:9063400,pants:5921390,skin:16769736,hair:14079708,bun:!0,carry:"handbag"}},{id:"pepe",name:"Chef Pepe",icon:"\u{1F468}\u200D\u{1F373}",wants:["diner","hotDog"],hello:"My soup is boiling!",pitch:.95,rush:!0,look:{shirt:16777215,pants:3817301,skin:15909526,hair:16777215,chefHat:!0}},{id:"max",name:"Max the musician",icon:"\u{1F3B8}",wants:["pier","pips"],hello:"My show starts soon!",pitch:1,look:{shirt:15217964,pants:2106414,skin:11565646,hair:16747039,carry:"guitar"}},{id:"kai",name:"Kai",icon:"\u26BD",wants:["pond","start"],hello:"To the park, please!",pitch:1.45,rush:!1,look:{shirt:3520602,pants:2915304,skin:15909526,kid:!0,carry:"ball"}},{id:"luna",name:"Luna",icon:"\u{1F469}\u200D\u{1F680}",wants:["pips"],hello:"I'm going to a space party!",pitch:1.5,rush:!1,look:{shirt:16777215,pants:16777215,skin:9067066,hair:1905968,kid:!0,helmet:!0}},{id:"nia",name:"Nurse Nia",icon:"\u{1FA7A}",wants:["hospital"],hello:"My shift starts soon!",pitch:1.15,rush:!0,look:{shirt:2078886,pants:2078886,skin:14262899,hair:3810328}}],Xn={thanks:["Thank you, driver!","Keep the change!","What a great ride!","Thanks a bunch!"],wait:"Hey, wait for me!",hurry:"Coming, coming!",redLight:"Hey! That light was red!",pavement:"We're on the sidewalk!",crash:"Ouch! Careful!",hop:"Wheee\u2026 no, wait, don't do that!",rushGo:"GO GO GO!",rushCrash:["AAAH!","Ha ha, again!","Woo-hoo!"]};Ql=class{constructor(t,e){this.game=t,this.who=e,this.fig=S1(e.look),this.scale=e.look.kid?.68:.88,this.fig.root.scale.setScalar(this.scale),t.scene.add(this.fig.root),this.tex=w1(e.icon),this.icon=new Lr(new Bs({map:this.tex,depthTest:!1})),this.icon.scale.setScalar(1.6),this.icon.renderOrder=5,t.scene.add(this.icon),this.pos=new A,this.yaw=0,this.target=null,this.speed=2.6,this.ph=Math.random()*6,this.t=0,this.waving=!1,this.visible=!0,this.calling=!0}place(t,e,i){this.pos.set(t,0,e),this.yaw=i,this.target=null}walkTo(t,e,i=2.6){this.target={x:t,z:e},this.speed=i}get arrived(){return!this.target}show(t){this.visible=t,this.fig.root.visible=t,t||(this.icon.visible=!1)}update(t){this.t+=t;let e=this.fig,i=this.pos,n=!1;if(this.target){let a=this.target.x-i.x,l=this.target.z-i.z,c=Math.hypot(a,l),h=this.speed*t;c<=h?(i.x=this.target.x,i.z=this.target.z,this.target=null):(i.x+=a/c*h,i.z+=l/c*h,this.yaw=Math.atan2(a,l),n=!0)}i.y=Math.max(0,this.game.world.groundHeight(i.x,i.z));let r=1-Math.exp(-14*t),o=(a,l,c=0)=>{a.rotation.x+=(l-a.rotation.x)*r,a.rotation.z+=(c-a.rotation.z)*r};if(n){this.ph+=this.speed*t*2.4;let a=Math.sin(this.ph);o(e.legL,a*.8),o(e.legR,-a*.8),o(e.kneeL,Math.max(0,-Math.cos(this.ph))*.9),o(e.kneeR,Math.max(0,Math.cos(this.ph))*.9),o(e.armL,-a*.6,.12),o(e.armR,a*.6,-.12)}else o(e.legL,0),o(e.legR,0),o(e.kneeL,0),o(e.kneeR,0),o(e.armL,Math.sin(this.t*1.6)*.05,.12),this.waving?(o(e.armR,0,-2.6+Math.sin(this.t*9)*.35),o(e.elbowR,-.3)):(o(e.armR,-Math.sin(this.t*1.6)*.05,-.12),o(e.elbowR,-.2));e.body.position.y=.8+(n?Math.abs(Math.sin(this.ph))*.05:0),e.root.position.copy(i),e.root.rotation.y=this.yaw,this.icon.visible=this.visible&&this.waving&&this.calling,this.icon.position.set(i.x,i.y+2.9*(this.scale/.88)+Math.sin(this.t*3)*.15,i.z)}dispose(){this.game.scene.remove(this.fig.root),this.game.scene.remove(this.icon),this.icon.material.dispose(),this.tex.dispose()}}});function E1(s,t){return t==="a"?s<7?"G":s<8?"Y":"R":s<8?"R":s<15?"G":"Y"}var zo,Mm=Tt(()=>{Zl();zo=class{constructor(t,e){this.game=t,this.taxi=e,this.events=[],this.inBox=!0,this.paveT=0,this.crashCD=0,this.hits=e.hits,this.bonks=e.bonks,this.grounded=!0,this.airT=0,this.lastAir=0}update(t){let e=this.taxi,i=this.events,n=e.pos;i.length=0,this.lastAir=0,this.crashCD-=t;let r=Math.hypot(e.vel.x,e.vel.z),o=xm(n.x,n.z);if(o&&!this.inBox&&r>2){let l=Math.abs(e.vel.z)>=Math.abs(e.vel.x)?"a":"s";E1(this.game.props.phase,l)==="R"&&i.push({type:"redLight",a:o.a,s:o.s})}if(this.inBox=!!o,e.grounded&&!o&&this.game.world.groundHeight(n.x,n.z)>.1&&r>1){let l=this.paveT;this.paveT+=t,this.paveT>.5&&Math.floor(this.paveT-.5)!==Math.floor(l-.5)&&i.push({type:"pavement"}),l<=.5&&this.paveT>.5&&i.push({type:"pavement"})}else this.paveT=0;(e.bonks!==this.bonks||e.hits!==this.hits&&e.hitSpeed>4)&&this.crashCD<=0&&(i.push({type:"crash"}),this.crashCD=1.5),this.bonks=e.bonks,this.hits=e.hits,this.grounded&&!e.grounded&&e.vy>8&&i.push({type:"hop"}),e.grounded?this.airT>0&&(this.lastAir=this.airT,this.airT=0):this.airT+=t,this.grounded=e.grounded}}});var T1,A1,R1,jl,bm=Tt(()=>{ce();Ci();T1=4.2,A1=2.4,R1=new A,jl=class{constructor(t,e){this.game=t,this.taxi=e,this.reset()}reset(){this.coins=0,this.near=new Map,this.cool=new Map,this.inPark=!1,this.parkCD=0,this.eek=new Map,this.t=0,this.skidAt=-9,this.drift=0}update(t,e,i){let n=this.taxi,r=this.game,o=n.pos,a=Math.abs(n.speed);this.t+=t,this.parkCD-=t;let l=r.props.cars;for(let h=0;h<l.length;h++){let u=l[h],d=Math.hypot(u.x-o.x,u.z-o.z);if(d>12){this.near.delete(h);continue}let f=this.near.get(h);!f&&d<T1&&d>A1&&a>15&&n.grounded&&!(this.cool.get(h)>this.t)?this.near.set(h,n.hits):f!==void 0&&d>7&&(n.hits===f&&(i("CLOSE ONE!",2),this.cool.set(h,this.t+4)),this.near.delete(h))}e.lastAir>.6&&i("BIG AIR!",3),n.events&&n.events.some(h=>h.type==="skid")&&(this.skidAt=this.t),this.t-this.skidAt<.15?this.drift+=t:(this.drift>1.5&&i("DRIFT!",2),this.drift=0);let c=o.x>kt.x0+3&&o.x<kt.x1-3&&o.z>kt.z0+3&&o.z<kt.z1-3;if(c&&!this.inPark&&this.parkCD<=0&&(i("SHORTCUT!",1),this.parkCD=6),this.inPark=c,a>8)for(let h of r.props.peds)Math.abs(h.x-o.x)>5||Math.abs(h.z-o.z)>5||this.eek.get(h)>this.t||(this.eek.set(h,this.t+3),r.fx.pop("EEK!",R1.set(h.x,2.6,h.z),"#ff9ecb",1.6))}}});var C1,tc,Bo,Sm=Tt(()=>{ce();C1=`
#m2hud { position: absolute; inset: 0; pointer-events: none; }
#m2hud .timer { position: absolute; left: 50%; top: 14px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; }
#m2hud .clock { padding: 2px 22px; border-radius: 999px; background: #fff; color: #1d1530; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font: 900 42px/1.1 Impact, "Arial Black", sans-serif; letter-spacing: 0.03em; }
#m2hud .clock.warn { background: #ff5a4f; color: #fff; animation: m2pulse 0.5s ease-in-out infinite alternate; }
#m2hud .label { margin-top: 8px; padding: 4px 14px; border-radius: 14px; background: rgba(29, 21, 48, 0.78); font-size: 19px; font-weight: 900; white-space: nowrap; }
@keyframes m2pulse { from { transform: scale(1); } to { transform: scale(1.08); } }
#m2hud .fare { position: absolute; left: 14px; top: 14px; padding: 8px 14px; border-radius: 16px; background: rgba(29, 21, 48, 0.75); border: 3px solid #ffc91f; font-size: 19px; font-weight: 900; line-height: 1.35; }
#m2hud .fare .rush { display: inline-block; margin-left: 6px; padding: 0 8px; border-radius: 8px; background: #ff5a1f; animation: m2pulse 0.35s ease-in-out infinite alternate; }
#m2hud .fare .minus { color: #ff8a80; } #m2hud .fare .plus { color: #8fe39f; }
#m2hud .talk { position: absolute; left: 14px; top: 104px; max-width: min(440px, 42vw); padding: 10px 14px; border-radius: 16px; background: #fff; color: #1d1530; border: 3px solid #1d1530; box-shadow: 0 4px 0 #1d1530; font-size: 19px; font-weight: 900; opacity: 0; transform: translateY(-6px); transition: opacity 0.25s, transform 0.25s; }
#m2hud .talk.on { opacity: 1; transform: none; }
#m2hud .talk .who { color: var(--c); -webkit-text-stroke: 0.6px #1d1530; paint-order: stroke fill; }
#m2hud .card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(560px, 90vw); padding: 18px 26px 20px; border-radius: 26px; background: rgba(255, 255, 255, 0.96); color: #1d1530; border: 5px solid #1d1530; box-shadow: 0 9px 0 #1d1530; text-align: center; font-size: 19px; font-weight: 900; }
#m2hud .card h2 { margin: 0 0 6px; font: italic 900 54px/1 Impact, "Arial Black", sans-serif; color: var(--c, #ff5a1f); -webkit-text-stroke: 3px #1d1530; paint-order: stroke fill; text-shadow: 0 5px 0 #1d1530; transform: rotate(-2deg); }
#m2hud .card .hint { margin: 10px 0; padding: 8px 12px; border-radius: 14px; background: #eef4ff; border: 2px dashed #9fb4d8; font-size: 17px; }
#m2hud .card .keys { margin-top: 12px; font-size: 18px; } #m2hud .card .keys b { color: #e8352c; }
#m2hud .card table { width: 100%; border-collapse: collapse; margin: 6px 0; font-size: 16px; }
#m2hud .card td { padding: 3px 4px; border-bottom: 2px dashed #d8d4e4; text-align: left; } #m2hud .card td.n { text-align: right; white-space: nowrap; }
#m2hud .card .stars { font-size: 46px; letter-spacing: 4px; }
#m2hud .card .total { font-size: 24px; }
#m2map { position: absolute; pointer-events: none; }
`,tc=class{constructor(t){this.game=t,this.style=document.createElement("style"),this.style.textContent=C1,document.head.appendChild(this.style);let e=document.getElementById("hud");this.el=document.createElement("div"),this.el.id="m2hud",this.el.innerHTML=`<div class="timer hidden"><div class="clock"></div><div class="label"></div></div>
      <div class="fare"></div><div class="talk"></div><div class="card hidden"></div>`,e.appendChild(this.el);let i=n=>this.el.querySelector(n);this.timerEl=i(".timer"),this.clockEl=i(".clock"),this.labelEl=i(".label"),this.fareEl=i(".fare"),this.talkEl=i(".talk"),this.cardEl=i(".card"),this.map=document.createElement("canvas"),this.map.id="m2map",e.appendChild(this.map),this.mctx=this.map.getContext("2d"),this.talkT=0,this.lastSecs=-1,this.mapT=0}timer(t,e){if(t==null){this.timerEl.classList.add("hidden"),this.lastSecs=-1;return}this.timerEl.classList.remove("hidden");let i=Math.max(0,Math.ceil(t));i!==this.lastSecs&&(this.clockEl.textContent=`\u23F1 ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,this.clockEl.classList.toggle("warn",i<=10),i<=10&&i>0&&this.lastSecs>i&&this.game.audio.tone(i<=3?1046:880,.06,{type:"square",vol:.07}),this.lastSecs=i),this.labelEl.textContent!==e&&(this.labelEl.textContent=e)}fare(t){this.fareEl.innerHTML!==t&&(this.fareEl.innerHTML=t)}say(t,e,i=4.5){this.talkEl.innerHTML=`<span class="who" style="--c:${t.color}">${t.icon} ${t.name}:</span> ${e}`,this.talkEl.classList.add("on"),this.talkT=i,this.game.audio.speak(e,t.pitch||1,1)}card(t,e){if(!t){this.cardEl.classList.add("hidden");return}this.cardEl.innerHTML=t,this.cardEl.style.setProperty("--c",e||"#ff5a1f"),this.cardEl.classList.remove("hidden")}update(t,e){this.talkT>0&&(this.talkT-=t)<=0&&this.talkEl.classList.remove("on"),this.mapT-=t,this.mapT<=0&&(this.mapT=.1,this._drawMap(e))}_drawMap(t){let e=document.getElementById("minimap"),i=this.game.ui;if(!e||!i.mx)return;let n=this.map,r=this.mctx;(n.width!==e.width||n.height!==e.height)&&(n.width=e.width,n.height=e.height);let o=e.offsetLeft+e.clientLeft+"px",a=e.offsetTop+e.clientTop+"px",l=e.clientWidth+"px",c=e.clientHeight+"px";n.style.left!==o&&Object.assign(n.style,{left:o,top:a,width:l,height:c}),r.clearRect(0,0,n.width,n.height),t.route&&t.route.length>1&&(r.save(),r.lineCap="round",r.lineJoin="round",r.beginPath(),t.route.forEach((h,u)=>u?r.lineTo(i.mx(h.x),i.mz(h.z)):r.moveTo(i.mx(h.x),i.mz(h.z))),r.strokeStyle="#1d1530",r.lineWidth=4,r.stroke(),r.setLineDash([4,3]),r.lineDashOffset=-performance.now()/60,r.strokeStyle=t.routeColor,r.lineWidth=2.4,r.stroke(),r.restore());for(let h of t.pins){let u=i.mx(h.x),d=i.mz(h.z);r.globalAlpha=h.faded?.55:1,r.fillStyle=h.color,r.strokeStyle="#1d1530",r.lineWidth=2,r.beginPath(),h.shape==="flag"?r.rect(u-4.5,d-4.5,9,9):r.arc(u,d,5.5,0,7),r.fill(),r.stroke(),h.shape==="flag"&&(r.fillStyle="#1d1530",r.fillRect(u-4.5,d-4.5,4.5,4.5),r.fillRect(u,d,4.5,4.5)),r.globalAlpha=1}if(t.taxi){let h=i.mx(t.taxi.x),u=i.mz(t.taxi.z);r.fillStyle="#1d1530",r.fillRect(h-4,u-4,8,8),r.fillStyle="#f2cd37",r.fillRect(h-3,u-3,6,6)}}dispose(){this.el.remove(),this.map.remove(),this.style.remove()}},Bo=class{constructor(t,e,i){this.scene=t;let n=r=>new Pt({color:e,transparent:!0,depthWrite:!1,blending:as,side:oi,...r});this.group=new oe,this.pillar=new nt(new ve(1.3,1.3,46,18,1,!0),n({opacity:.28})),this.pillar.position.y=23,this.ring=new nt(new Ja(i-.7,i,48).rotateX(-Math.PI/2),n({opacity:.75})),this.ring.position.y=.25,this.group.add(this.pillar,this.ring),this.group.visible=!1,t.add(this.group),this.t=0}set(t,e){this.group.position.set(t,0,e),this.group.visible=!0}hide(){this.group.visible=!1}update(t){this.t+=t,this.pillar.material.opacity=.2+Math.sin(this.t*4)*.08,this.ring.scale.setScalar(1+Math.sin(this.t*4)*.05)}dispose(){this.scene.remove(this.group);for(let t of[this.pillar,this.ring])t.geometry.dispose(),t.material.dispose()}}});var ec,fi,ic,nc,sc,jr,un,Oo,Fo,wm=Tt(()=>{ce();zl();_n();pm();Zl();_m();vm();Mm();bm();Sm();ec=3,fi={ring:8,timerMul:1.25,pickMin:300,pickMax:700,dropMin:400,dropMax:700,stopSpeed:1.5,stuntCap:25},ic={name:"Dot",icon:"\u{1F4FB}",color:"#e0a800",pitch:1.3},nc="#ffd21f",sc="#35e06a",jr=new A,un=new A,Oo=class Oo extends _s{begin(){let t=this.game,e=new URLSearchParams(location.search);this.seed=Oo.seed??(Number(e.get("seed"))||Math.random()*1e9|0),this.rnd=ps(this.seed),this.taxi=new ql(t),this.taxi.place(Wn.x,Wn.z,Wn.yaw),this.hud=new tc(t),this.pickBeacon=new Bo(t.scene,nc,fi.ring),this.dropBeacon=new Bo(t.scene,sc,fi.ring),this.rules=new zo(t,this.taxi),this.stunts=new jl(t,this.taxi),this.passenger=null,this.leaving=[],this.fares=[],this.records=[],this.usedPlaces=new Set,this.usedPeople=new Set,this.rushAt=this.rnd()<.5?1:2,this.fareIdx=0,this.fare=null,this.total=0,this.pen=0,this.left=0,this.wasDriving=!1,this.route=null,this.routeT=0,this.lineCD=0,this.cardT=0,this.pickPos=new A,this.dropPos=new A,this._hookCar();let i=t.player;i.state==="drive"&&i.exitCar(),i.teleport(jr.set(Wn.px,.2,Wn.pz+1.5)),i.yaw=Math.PI,t.cam.yaw=0,t.cam.pitch=.3,t.cam.first=!0,this.stage="getIn",t.ui.showBanner("TAXI DASH","Hop in the taxi!",3.2,"#ffc91f"),t.ui.setWaypoint({pos:this.taxi.pos,label:"\u{1F695} Taxi",color:"#ffc91f"}),this.hud.say(ic,"Taxi 7, come in! Pick up three passengers and get them where they need to go before the clock runs out!",6)}get driving(){let t=this.game.player;return t.state==="drive"&&t.car===this.taxi}get assist(){return this.game.assist||1}_hookCar(){let t=this.game.car,e=t.update,i=this.taxi,n=function(r,o){e.call(this,r,o),n.on&&i.update(r,o)};n.on=!0,t.update=n,this.hook={car:t,prev:e,fn:n}}_unhookCar(){let t=this.hook;t&&(t.fn.on=!1,t.car.update===t.fn&&(t.car.update=t.prev),this.hook=null)}update(t){let e=this.game,i=e.input;if(i.homePressed){e.missions.stop();return}this._vehicleKey(i),this.driving&&e.audio.engine(!0,this.taxi.speed,this.taxi.turbo),this.lineCD-=t,this.rules.update(t),this.passenger&&this.passenger.update(t);for(let n=this.leaving.length-1;n>=0;n--){let r=this.leaving[n];r.p.update(t),(r.t-=t)<=0&&(r.p.dispose(),this.leaving.splice(n,1))}this.pickBeacon.update(t),this.dropBeacon.update(t),this["_"+this.stage](t,i),this._updateRoute(t),this._fareHud(),this.hud.update(t,this._marks()),this.wasDriving=this.driving}_vehicleKey(t){let e=this.game,i=e.player,n=this.taxi;i.state!=="drive"&&(i.state==="ground"||i.state==="air")&&n.inReach(i.pos)&&(t.vehiclePressed&&!this.wasDriving?(i.enterCar(n),e.cam.yaw=n.yaw+Math.PI,e.cam.pitch=.3,e.cam.idle=1,e.audio.door(),e.ui.setDriving(!0),e.ui.setPrompt("")):e.ui.setPrompt("\u{1F695} Press <b>C</b> to drive the taxi!"))}_getIn(){this.driving&&this._startFare(0)}_startFare(t,e){let i=this.game,n=this.taxi;this.fareIdx=t,(!this.fares[t]||e==="reroll")&&(this.fares[t]=this._makeFare(t,n.pos));let r=this.fare=this.fares[t];this.cp={x:n.pos.x,z:n.pos.z,yaw:n.yaw},this.pen=0,this.broken={},this.stunts.reset(),this.hurried=!1,this.nearSaid=!1,this.passenger&&(this.passenger.dispose(),this.passenger=null);let o=this.passenger=new Ql(i,r.who);o.place(r.pick.px,r.pick.pz,Math.atan2(r.pick.x-r.pick.px,r.pick.z-r.pick.pz)),o.waving=!0,this.pickBeacon.set(r.pick.x,r.pick.z),this.dropBeacon.hide(),this.pickPos.set(r.pick.x,1.5,r.pick.z),this.dropPos.set(r.drop.x,1.5,r.drop.z),i.ui.setWaypoint({pos:this.pickPos,label:`${r.who.icon} ${r.who.name}`,color:nc}),this.left=(20+r.pickDist/11)*fi.timerMul*this.assist,n.setBusy(!1),this.route=null,this.routeT=0,this.stage="toPickup",this.hud.say(ic,t===0&&e!=="reroll"?`${r.who.name} is waiting at ${r.pick.name}. Follow the yellow arrow!`:`Passenger waiting: ${r.who.name}, at ${r.pick.name}!`)}_toPickup(t){let e=this.taxi,i=this.fare,n=this.passenger;this.left-=t,this.hud.timer(this.left,this.driving?`\u{1F64B} Pick up ${i.who.name}`:"\u{1F695} Get back in the taxi!"),n.arrived&&(n.waving=!0);let r=Math.hypot(e.pos.x-i.pick.x,e.pos.z-i.pick.z);this.fareIdx===0&&!this.nearSaid&&r<40&&this.driving&&(this.nearSaid=!0,this.hud.say(ic,"Stop in the yellow circle. Honk the horn with B!")),this.driving&&r<fi.ring&&Math.abs(e.speed)<fi.stopSpeed?(this.stage="boarding",n.waving=!1,n.speed=2.6):this.left<=0&&this._fail("pickup")}_boarding(t,e){let i=this.game,n=this.taxi,r=this.fare,o=this.passenger;if(this.hud.timer(this.left,`\u{1F6AA} ${r.who.name} is getting in\u2026`),Math.abs(n.speed)>2||!this.driving){o.walkTo(r.pick.px,r.pick.pz),this.stage="toPickup",this.lineCD<=0&&this._say(r.who,Xn.wait);return}e.hornPressed&&!this.hurried&&(this.hurried=!0,o.speed=5.5,this._say(r.who,Xn.hurry)),n.door(un),o.walkTo(un.x,un.z,o.speed),Math.hypot(o.pos.x-un.x,o.pos.z-un.z)<.35&&this._board()}_board(){let t=this.game,e=this.taxi,i=this.fare;this.passenger.show(!1),t.audio.door(),e.setBusy(!0),this.left=(i.rush?8+i.dropDist/15:20+i.dropDist/10)*fi.timerMul*this.assist,this.pickBeacon.hide(),this.dropBeacon.set(i.drop.x,i.drop.z),t.ui.setWaypoint({pos:this.dropPos,label:`${i.drop.icon} ${i.drop.name.replace(/^the /,"")}`,color:sc}),this.route=null,this.routeT=0,this.stage="toDropoff",i.rush?(t.ui.showBanner("\u{1F525} RUSH! \u{1F525}","No rules this time \u2014 GO GO GO!",3,"#ff5a1f"),t.audio.fanfare(),this._say(i.who,`${i.who.hello} ${i.drop.name}, fast! ${Xn.rushGo}`,!0)):this._say(i.who,`${i.who.hello} ${i.drop.name}, please.`,!0),this.fareIdx<ec-1&&!this.fares[this.fareIdx+1]&&(this.fares[this.fareIdx+1]=this._makeFare(this.fareIdx+1,i.drop))}_toDropoff(t){let e=this.taxi,i=this.fare;this.left-=t,this.hud.timer(this.left,this.driving?`${i.drop.icon} Take ${i.who.name} to ${i.drop.name}`:"\u{1F695} Get back in the taxi!");for(let r of this.rules.events)i.rush?this._rushEvent(r):this._ruleBroken(r);i.rush&&this.stunts.update(t,this.rules,(r,o)=>this._stunt(r,o));let n=Math.hypot(e.pos.x-i.drop.x,e.pos.z-i.drop.z);this.driving&&n<fi.ring&&Math.abs(e.speed)<fi.stopSpeed?this._payUp():this.left<=0&&this._fail("delivery")}_ruleBroken(t){let e=this.game,i=this.fare.who,n={redLight:3,pavement:1,crash:2,hop:1}[t.type];if(!n)return;this.pen+=n,this.broken[t.type]=(this.broken[t.type]||0)+1,t.type==="redLight"&&(this.left-=3,e.audio.tone(180,.35,{type:"square",vol:.12}));let r={redLight:"RED LIGHT!",pavement:"SIDEWALK!",crash:"OUCH!",hop:"NO HOPS!"}[t.type];e.fx.pop(`${r} -${n}`,jr.copy(this.taxi.pos).setY(this.taxi.pos.y+3.4),"#ff6b5e",2.6),this.lineCD<=0&&this._say(i,Xn[t.type])}_rushEvent(t){t.type==="redLight"?this._stunt("WHOOSH!",1):t.type==="crash"&&this.lineCD<=0&&this._say(this.fare.who,Xn.rushCrash[this.rnd()*Xn.rushCrash.length|0])}_stunt(t,e){let i=this.game,n=Math.max(0,fi.stuntCap-this.stunts.coins),r=Math.min(e,n);this.stunts.coins+=r,i.fx.pop(r?`${t} +${r}`:t,jr.copy(this.taxi.pos).setY(this.taxi.pos.y+3.6),"#8fe39f",2.8),r&&i.audio.coin(4+r)}_payUp(){let t=this.game,e=this.taxi,i=this.fare,n=this.passenger,r=Math.floor(Math.max(0,this.left)/4),o=i.rush?this.stunts.coins:0,a=Math.max(3,10+r-this.pen)+o;this.total+=a,this.records.push({who:i.who,place:i.drop,tip:r,pen:this.pen,stunts:o,fare:a,rush:i.rush}),e.door(un),n.place(un.x,un.z,e.yaw-Math.PI/2),n.show(!0),n.calling=!1,n.walkTo(i.drop.px,i.drop.pz),e.setBusy(!1),t.audio.door(),t.audio.coin(10),t.fx.sparkle(jr.copy(e.pos).setY(2),16769357,24),t.fx.pop(`+${a} COINS!`,jr.copy(e.pos).setY(e.pos.y+3.6),"#ffe14d",3.2),this._say(i.who,Xn.thanks[this.rnd()*Xn.thanks.length|0],!0),this.dropBeacon.hide(),t.ui.setWaypoint(null),this.hud.timer(null),this.stage="alighting",this.alightT=0,this.route=null}_alighting(t){let e=this.passenger;this.alightT+=t,e.arrived&&(e.waving=!0),!(this.alightT<2.2)&&(this.leaving.push({p:e,t:6}),this.passenger=null,this.fareIdx<ec-1?this._startFare(this.fareIdx+1):this._showResults())}_showResults(){let t=this.game,e=this.records,i=e.filter(a=>!a.rush).reduce((a,l)=>a+l.pen,0),n=e.filter(a=>a.rush).reduce((a,l)=>a+l.stunts,0),r=e.reduce((a,l)=>a+l.pen,0);this.stars=i===0&&n>=5?3:r<=5?2:1;let o=e.map((a,l)=>`<tr><td>${l+1}. ${a.who.icon} ${a.who.name} \u2192 ${a.place.icon}${a.rush?" \u{1F525}":""}</td><td class="n">10 + tip ${a.tip}${a.pen?` \u2212 ${a.pen}`:""}${a.stunts?` + stunts ${a.stunts}`:""}</td><td class="n">\u{1FA99} ${a.fare}</td></tr>`).join("");this.hud.card(`<h2>ALL DELIVERED!</h2><div class="stars">${"\u2B50".repeat(this.stars)}${"\u2606".repeat(3-this.stars)}</div><table>${o}</table><div class="total">Total: \u{1FA99} ${this.total}</div><div class="keys">Press <b>F</b> to finish</div>`,"#ffc91f"),t.fx.confetti(jr.copy(this.taxi.pos).setY(3)),t.audio.fanfare(),this.hud.say(ic,this.stars===3?"Perfect driving, Taxi 7! Best cabbie in Brick City!":"Great job, Taxi 7! All passengers delivered!",5),this.stage="results",this.cardT=0}_results(t,e){this.cardT+=t,e.actionPressed&&this.cardT>.8&&this.win({stars:this.stars,coins:this.total})}_fail(t){let e=this.game,i=this.fare,n=this.passenger,r=this.taxi,o=t==="pickup"?`${i.who.name} took the bus!`:`${i.who.name} got out and walked!`,a=t==="pickup"?"Follow the yellow arrow. Stop inside the yellow ring.":"Use turbo (Shift) on long, straight roads!";t==="delivery"&&(r.door(un),n.place(un.x,un.z,r.yaw-Math.PI/2),n.show(!0)),n.waving=!1,n.calling=!1,n.walkTo(n.pos.x+Math.sin(r.yaw)*25,n.pos.z+Math.cos(r.yaw)*25,2.2),this.leaving.push({p:n,t:8}),this.passenger=null,r.setBusy(!1),this.pickBeacon.hide(),this.dropBeacon.hide(),e.ui.setWaypoint(null),this.hud.timer(null),this.route=null,this.hud.card(`<h2>OOPS!</h2><div>${o}</div><div class="hint">\u{1F4A1} ${a}</div><div class="keys">Press <b>F</b> to try again \xB7 <b>H</b> to stop</div>`,"#ff5a1f"),e.audio.tone(330,.25,{to:160,type:"triangle",vol:.18}),e.audio.speak(`Oops! ${o}`,1.2,1),this.stage="failed",this.failKind=t,this.cardT=0}_failed(t,e){this.cardT+=t,e.actionPressed&&this.cardT>.6&&this._retry()}_retry(){let t=this.game,e=this.taxi,i=t.player,n=this.cp;this.hud.card(null),e.place(n.x,n.z,n.yaw),this.driving||(i.state==="drive"&&i.exitCar(),i.enterCar(e),t.ui.setDriving(!0),t.ui.setPrompt("")),t.cam.yaw=e.yaw+Math.PI,t.cam.pitch=.3,t.cam.first=!0,this.rules=new zo(t,e),this._startFare(this.fareIdx,this.failKind==="pickup"?"reroll":"again")}_makeFare(t,e){let i=t===this.rushAt,n=af.filter(c=>!this.usedPeople.has(c.id)&&(i?c.rush===!0:!0));n.length||(n=af.filter(c=>i?c.rush!==!1:!0));let r=n[this.rnd()*n.length|0];this.usedPeople.add(r.id);let o=this._choose(of,$l(e.x,e.z),fi.pickMin,fi.pickMax,!1);this.usedPlaces.add(o.s.id);let a=$l(o.s.x,o.s.z),l=this._choose(r.wants.map(c=>Jl[c]),a,fi.dropMin,fi.dropMax,!0)||this._choose(Object.values(Jl),a,fi.dropMin,fi.dropMax,!0)||this._choose(of,a,fi.dropMin,fi.dropMax,!1);return this.usedPlaces.add(l.s.id),{i:t,rush:i,who:r,pick:o.s,pickDist:o.d,drop:l.s,dropDist:l.d}}_choose(t,e,i,n,r){let o=l=>!this.usedPlaces.has(l.id)&&Math.hypot(l.x-Wn.x,l.z-Wn.z)>30,a=t.filter(o).map(l=>({s:l,d:e.distTo(l.x,l.z)}));for(let l=0;l<(r?1:5);l++){let c=i*(1-l*.2),h=n*(1+l*.3),u=a.filter(d=>d.d>=c&&d.d<=h);if(u.length)return u[this.rnd()*u.length|0]}return r||!a.length?null:a[this.rnd()*a.length|0]}_say(t,e,i){!i&&this.lineCD>0||(this.hud.say({name:t.name,icon:t.icon,color:"#2c7be8",pitch:t.pitch},e),this.lineCD=3)}_updateRoute(t){let e=this.stage,i=this.fare,n=e==="toDropoff"?i&&i.drop:e==="toPickup"||e==="boarding"?i&&i.pick:null;if(!n){this.route=null;return}(this.routeT-=t)>0&&this.route||(this.routeT=1,this.route=$l(this.taxi.pos.x,this.taxi.pos.z).pathTo(n.x,n.z))}_marks(){let t=this.stage,e=this.fare,i=[];if(e&&(t==="toPickup"||t==="boarding")&&i.push({x:e.pick.x,z:e.pick.z,color:nc}),e&&t==="toDropoff"){i.push({x:e.drop.x,z:e.drop.z,color:sc,shape:"flag"});let n=this.fares[this.fareIdx+1];n&&i.push({x:n.pick.x,z:n.pick.z,color:"#d8d4e4",faded:!0})}return{route:this.route,routeColor:t==="toDropoff"?sc:nc,pins:i,taxi:this.driving?null:this.taxi.pos}}_fareHud(){let t=this.stage,e=this.fare;if(t==="getIn"){this.hud.fare("\u{1F695} <b>Taxi Dash</b><br>Get in the taxi!");return}let n=`\u{1F695} <b>Fare ${Math.min(this.fareIdx+1,ec)}/${ec}</b>${e&&e.rush&&t==="toDropoff"?'<span class="rush">\u{1F525} RUSH</span>':""}<br>\u{1FA99} ${this.total}`;t==="toDropoff"&&(n+=e.rush?` <span class="plus">+${this.stunts.coins} stunts</span>`:this.pen?` <span class="minus">\u2212${this.pen}</span>`:""),this.hud.fare(n)}cleanup(){let t=this.game,e=t.player;this._unhookCar(),e.car===this.taxi&&(e.state==="drive"&&(e.exitCar(),t.ui.setDriving(!1)),e.car=t.car),t.ui.setWaypoint(null),t.ui.setPrompt(""),this.taxi.dispose(),this.hud.dispose(),this.pickBeacon.dispose(),this.dropBeacon.dispose(),this.passenger&&this.passenger.dispose();for(let i of this.leaving)i.p.dispose();this.passenger=null,this.leaving.length=0}};ws(Oo,"checkpoints",["start"]),ws(Oo,"seed",null);Fo=Oo});var Em,Tm=Tt(()=>{Em=null});var Am,Rm=Tt(()=>{Am=null});var Cm,Pm=Tt(()=>{Cm=null});var Im,Lm=Tt(()=>{Im=null});var Dm,Um=Tt(()=>{Dm=null});var Nm,zm=Tt(()=>{Nm=null});var Bm,Om=Tt(()=>{Bm=null});var Fm,km=Tt(()=>{Fm=null});var Hm,Vm=Tt(()=>{Hm=null});var Gm,Wm=Tt(()=>{Gm=null});var Xm,qm=Tt(()=>{Xm=null});var Ym,$m=Tt(()=>{Ym=null});var rc,oc,Zm=Tt(()=>{hm();wm();Tm();Rm();Pm();Lm();Um();zm();Om();km();Vm();Wm();qm();$m();rc=[{id:"m1",kind:"mission",n:1,title:"Driving Lessons",icon:"\u{1F697}",color:"#35b85a",hero:"Learner {name}",start:"drivingSchool",requires:[],blurb:"Learn to go, stop and steer. Red means STOP!",cls:Zr},{id:"m2",kind:"mission",n:2,title:"Taxi Dash",icon:"\u{1F695}",color:"#ffc91f",hero:"Cabbie {name}",start:"taxiRank",requires:["m1"],blurb:"Pick up three passengers and beat the clock.",cls:Fo},{id:"m3",kind:"mission",n:3,title:"Ambulance Rescue",icon:"\u{1F691}",color:"#1fb8a6",hero:"Medic {name}",start:"hospital",requires:["m1"],blurb:"Answer five calls and rush patients to the hospital.",cls:Em},{id:"m4",kind:"mission",n:4,title:"Prisoner Transport",icon:"\u{1F693}",color:"#2c5fd6",hero:"Officer {name}",start:"policeStation",requires:["m1"],blurb:"Drive Rusty Rivers safely to Brick Rock Prison.",cls:Am},{id:"m5",kind:"mission",n:5,title:"The Great Escape",icon:"\u{1F3CD}\uFE0F",color:"#b0243a",hero:"Raven",start:"diner",requires:["m4"],blurb:"Free Rusty from the police van and sneak past the patrols.",cls:Cm},{id:"m6",kind:"mission",n:6,title:"Jailbreak Patrol",icon:"\u{1F6A8}",color:"#e8352c",hero:"Officer {name}",start:"policeStation",requires:["m5"],blurb:"The villains broke out! Catch them before the bridges.",cls:Im},{id:"m7",kind:"mission",n:7,title:"Special Delivery",icon:"\u{1F4E6}",color:"#ff8a1f",hero:"Courier {name}",start:"warehouse",requires:["m1"],blurb:"Lift the gate and wheel boxes to shops all over town.",cls:Dm},{id:"m8",kind:"mission",n:8,title:"Fire Rescue",icon:"\u{1F692}",color:"#d62b1f",hero:"Firefighter {name}",start:"fireStation",requires:["m1"],blurb:"Race to the fires and spray them out with your ladder hose.",cls:Nm},{id:"sq-carwash",kind:"side",title:"Bubbles Car Wash",icon:"\u{1FAE7}",color:"#2c9be8",hero:"{name}",start:"carWash",requires:[],blurb:"Drive slowly through soap, brushes and dryers until your car sparkles.",cls:Bm},{id:"sq-hotdog",kind:"side",title:"Frank's Hot Dog",icon:"\u{1F32D}",color:"#e8452c",hero:"{name}",start:"hotDog",requires:[],blurb:"Pick your toppings, eat up and run super fast!",cls:Fm},{id:"sq-icecream",kind:"side",title:"Scoops Ice Cream",icon:"\u{1F366}",color:"#ff7eb6",hero:"{name}",start:"iceCream",requires:[],blurb:"Build a three-scoop cone and eat it before it melts!",cls:Hm},{id:"sq-balloons",kind:"side",title:"Balloons for Pip",icon:"\u{1F388}",color:"#8a4be8",hero:"{name}",start:"balloons",requires:[],blurb:"Pick the right colours and carry them to Pip's party without popping.",cls:Gm},{id:"sq-heli",kind:"side",title:"Sky Tour",icon:"\u{1F681}",color:"#2c7be8",hero:"Pilot {name}",start:"helipad",requires:[],blurb:"Fly the police helicopter through the sky hoops and land on the H.",cls:Xm},{id:"sq-garbage",kind:"side",title:"Garbage Day",icon:"\u{1F5D1}\uFE0F",color:"#3f9a3c",hero:"{name}",start:"depot",requires:[],blurb:"Gus is sick and the city smells! Collect the stinky trash.",cls:Ym}],oc=Object.fromEntries(rc.map(s=>[s.id,s]))});var P1,ac,Km=Tt(()=>{ce();Zm();rf();zl();P1=12,ac=class{constructor(t){this.game=t,this.list=rc,this.active=null,this.preview=null,this.unlockAll=/[?&]unlock=all\b/.test(location.search);for(let e of rc)e.cls&&e.cls.decorate(t)}get save(){return this.game.save}get(t){return oc[t]||null}progress(t){return this.save.progress&&this.save.progress[t]||null}isDone(t){let e=this.progress(t);return!!(e&&e.done)}isReady(t){return!!t.cls}isUnlocked(t){return this.unlockAll||t.requires.every(e=>this.isDone(e))}lockReason(t){let e=t.requires.filter(i=>!this.isDone(i)).map(i=>oc[i].title);return e.length?`Finish ${e.join(" and ")} first!`:""}heroName(t){return t.hero.replace("{name}",this.save.name||"Hero").trim()}card(t){let e=this.progress(t.id);return{meta:t,locked:!this.isUnlocked(t),reason:this.lockReason(t),ready:this.isReady(t),done:!!(e&&e.done),stars:e&&e.stars||0,hero:this.heroName(t)}}start(t,e){let i=oc[t];if(!i||!this.isUnlocked(i))return"locked";this.stop();let{ui:n}=this.game;if(i.cls)return this.active=new i.cls(this.game,i),this.active.begin(e||i.cls.checkpoints[0]),"started";let r=Kl[i.start];return this.preview={meta:i,pos:new A(r.pos.x,1.5,r.pos.z),place:r},n.setWaypoint({pos:this.preview.pos,label:`${i.icon} ${i.title}`,color:i.color}),n.showBanner(i.title.toUpperCase(),`Coming soon! Follow the arrow to ${r.name}.`,4,i.color),this.game.audio.speak(`${i.title} is coming soon! Follow the arrow to see where it starts.`,1.1,1),"preview"}stop(){this.active&&(this.active._dispose(),this.active=null),this.preview&&(this.preview=null,this.game.ui.setWaypoint(null))}complete(t,{stars:e=1,coins:i=0}={}){let n=this.save,r=this.progress(t)||{};n.progress={...n.progress||{},[t]:{done:!0,stars:Math.max(r.stars||0,e)}},n.coins=(n.coins||0)+i,this.game.persist(),this.stop()}update(t){this.active&&this.active._tick(t);let e=this.preview;if(e){let i=this.game.player.pos;Math.hypot(i.x-e.pos.x,i.z-e.pos.z)<P1&&(this.game.ui.showBanner(e.place.name.toUpperCase(),`${e.meta.title} starts here soon!`,4,e.meta.color),this.game.audio.cheer(),this.preview=null,this.game.ui.setWaypoint(null))}}}});var O1=g0(()=>{ce();ap();lp();up();pp();mp();gp();Ci();Dp();Up();Fp();kp();Dl();Ku();jp();Km();var t0=location.search.includes("test")?"brickcity.test":"brickcity.v1",e0={name:"",shirt:"#e8352c",pants:"#2c7be8",music:!0,voice:!0,quality:"Auto",time:"Day & Night",tut:0,progress:{},coins:20},At={...e0};try{Object.assign(At,JSON.parse(localStorage.getItem(t0)||"{}"))}catch{}var uc=!1,Js=()=>{try{localStorage.setItem(t0,JSON.stringify(At))}catch{}uc=!1},df=document.getElementById("game"),Hi=new Fa({canvas:df,antialias:!0,powerPreference:"high-performance"});Hi.outputColorSpace=Ke;Hi.toneMapping=Io;Hi.toneMappingExposure=1;Hi.shadowMap.enabled=!0;Hi.shadowMap.type=rl;var wn=new Ha,Sn=new bi(62,1,.3,3200),i0=Math.min(8,Hi.capabilities.getMaxAnisotropy()),$e=new yl(df),Be=new _l;Be.musicOn=At.music;Be.voiceOn=At.voice;var Ji=new bl(wn,i0),Qs=new Ll(wn,Ji,i0),Zi=new Sl(wn),Ks=new El(wn),Jt=new Rl(wn,Ji,Ks,Be,At.shirt,At.pants);Jt.props=Qs;var Ii=new Cl(Sn,Ji),Ki=new Yr(wn,Ji,Qs,Ks,Be,At.shirt,At.pants);Jt.car=Ki;var Me=new Nl(At),cf={scene:wn,camera:Sn,renderer:Hi,world:Ji,props:Qs,sky:Zi,fx:Ks,input:$e,audio:Be,player:Jt,cam:Ii,car:Ki,ui:Me,get save(){return At},persist:()=>Js()},to=cf.missions=new ac(cf),pf={Low:{scale:.62,shadow:0,bloom:!1,px:95e4},Medium:{scale:.85,shadow:1024,bloom:!1,px:17e5},High:{scale:1,shadow:2048,bloom:!0,px:24e5}},Yn="Medium",Mn=null,hf=null,ko=0,cc=0,uf=2,lf=0,ff=!1,hc=!1;function n0(){let s=window.innerWidth,t=window.innerHeight,e=pf[Yn],i=Math.min(e.scale,Math.sqrt(e.px/(s*t)));Hi.setPixelRatio(i),Hi.setSize(s,t,!1),Mn&&(Mn.setPixelRatio(i),Mn.setSize(s,t)),Sn.aspect=s/t,Sn.updateProjectionMatrix()}function Zs(s){Yn=s;let t=pf[s];if(Zi.setShadows(t.shadow),Qs.setShadows(t.shadow>0),t.bloom&&!Mn){let e=new ci(4,4,{type:zi,samples:4});Mn=new ml(Hi,e),Mn.addPass(new gl(wn,Sn)),hf=new kr(new j(256,256),.3,.55,.92),Mn.addPass(hf),Mn.addPass(new xl)}ko=0,cc=0,uf=1.5,n0()}function I1(s){if(uf>0){uf-=s;return}if(At.quality!=="Auto"||bn!=="play"||document.hidden||s>.2||(ko+=s,cc++,ko<3))return;let t=cc/ko;ko=0,cc=0,t<27?(lf=0,Yn==="High"?(hc=!0,Zs("Medium")):Yn==="Medium"&&Zs("Low")):Yn==="High"&&t<45?(hc=!0,Zs("Medium")):t>56&&Yn==="Medium"&&!ff&&!hc?++lf>=3&&(ff=!0,Zs("High")):lf=0}window.addEventListener("resize",n0);Zs(At.quality==="Auto"?"Medium":At.quality);var bn="menu",qn=0,s0=0,r0=0,lc=0,fc="menu",Jm=()=>At.name||"friend",Qm={moveX:0,moveY:0,lookX:0,lookY:0,mouseDX:0,mouseDY:0,jump:!1,jumpPressed:!1,sprint:!1,hornPressed:!1,vehiclePressed:!1},L1=new ht(861276),D1=new A,Ho=[["Use <b>W A S D</b> or the <b>arrow keys</b> to walk!","Use W, A, S, D, or the arrow keys to walk!"],["Press <b>SPACE</b> to jump!","Press space to jump!"],["Hold <b>SHIFT</b> to run!","Hold shift to run!"],["Your car is parked by the kerb. Walk up to it and press <b>C</b> to drive!","Your car is parked by the kerb. Walk up to it and press C to drive!"]],jm=-1;function U1(s){if(At.tut>=Ho.length){Me.setHint("");return}jm!==At.tut&&(jm=At.tut,Me.setHint(Ho[At.tut][0]),Be.speak(Ho[At.tut][1],1.1,1),lc=0),lc+=s,[s0>12,!1,r0>1.2||lc>20,Jt.state==="drive"||lc>40][At.tut]&&o0()}function o0(){At.tut++,uc=!0,At.tut>=Ho.length&&Me.setHint("")}function a0(){Me.setOptions({music:At.music,voice:At.voice,quality:At.quality==="Auto"?`Auto (${Yn})`:At.quality,time:At.time})}function mf(){try{let s=df.requestPointerLock();s&&s.catch&&s.catch(()=>{})}catch{}}function $n(s){bn=s,Me.show(s),$e.active=s==="play",s==="pause"&&($e.releasePointer(),Be.suspend(),a0(),Js()),s==="select"&&($e.releasePointer(),Be.init(),Be.resume(),Me.showSelect(to.list.map(t=>to.card(t)),At.coins)),s==="play"&&(Be.init(),Be.resume(),l0.getDelta())}Me.onColors=()=>{Jt.setColors(At.shirt,At.pants),Ki.setColors(At.shirt,At.pants),uc=!0};Me.onPlay=()=>{Js(),gf("menu")};function gf(s){fc=s,$n("select")}function N1(){Me.showBanner("BRICK CITY",`Welcome, ${Jm()}!`,3.5),At.tut>=Ho.length&&Be.speak(`Welcome to Brick City, ${Jm()}!`,1.2,1)}Me.onAdventures=()=>gf("pause");Me.onSelectBack=()=>$n(fc==="pause"?"pause":"menu");Me.onFreePlay=()=>{to.stop();let s=fc==="menu";$n("play"),mf(),s?N1():Me.showBanner("FREE PLAY","Go anywhere you like!",2.5,"#8fe39f")};Me.onPick=s=>{to.start(s)!=="locked"&&($n("play"),mf())};Me.onLocked=s=>Be.speak(s.reason,1.1,1);Me.onResume=()=>{$n("play"),mf()};Me.onReset=()=>{At={...e0,music:At.music,voice:At.voice,quality:At.quality,time:At.time},Js(),location.reload()};Me.onOption=s=>{if(s==="optMusic")At.music=!At.music,Be.setMusic(At.music);else if(s==="optVoice")At.voice=!At.voice,Be.voiceOn=At.voice;else if(s==="optQuality"){let t=["Auto","Low","Medium","High"];At.quality=t[(t.indexOf(At.quality)+1)%t.length],ff=hc=!1,Zs(At.quality==="Auto"?"Medium":At.quality)}else if(s==="optFull")document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});else if(s==="optHome"){xf(),Me.onResume();return}else if(s==="optTime"){let t=["Day & Night","Always Day","Always Night"];At.time=t[(t.indexOf(At.time)+1)%t.length]}a0(),Js()};$e.onUnlock=()=>{bn==="play"&&$n("pause")};window.addEventListener("blur",()=>{bn==="play"&&$n("pause")});window.addEventListener("beforeunload",Js);Me.show("menu");var l0=new zr;function xf(){Jt.state==="drive"&&Jt.exitCar(),Jt.teleport(Ji.spawn),Jt.yaw=0,Ki.reset(),Ii.yaw=Math.PI,Ii.first=!0}function z1(s){let t=Jt.state==="drive",e=!t&&(Jt.state==="ground"||Jt.state==="air")&&Ki.inReach(Jt.pos);s&&t?(Jt.exitCar(),Be.door()):s&&e&&(Jt.enterCar(Ki),Ii.yaw=Ki.yaw+Math.PI,Ii.pitch=.3,Ii.idle=1,Be.door()),Me.setPrompt(Jt.state==="drive"?"":e?"\u{1F511} Press <b>C</b> to drive!":""),Me.setDriving(Jt.state==="drive")}function B1(s){qn+=s;let t=Jt.pos.x,e=Jt.pos.z;z1($e.vehiclePressed),Ki.update(s,$e),Jt.update(s,$e,Ii),s0+=Math.hypot(Jt.pos.x-t,Jt.pos.z-e),$e.sprint&&Jt.state==="ground"&&Jt.speed>11&&(r0+=s);for(let i of Jt.events)i==="jump"&&At.tut===1&&o0();Jt.events.length=0,Ii.update(s,$e,Jt,Ks.shake),Be.engine(Jt.state==="drive",Ki.speed,Ki.turbo),Qs.update(s,qn,Zi.night),Be.wind(Jt.speed),to.update(s),U1(s),Me.update(s,qn,Sn,Jt,Ki),$e.mutePressed&&Be.setMuted(!Be.muted),$e.homePressed&&(xf(),Ks.pop("BACK TO START!",D1.copy(Ji.spawn).setY(Ji.spawn.y+2.5),"#7fd4ff",3),Be.whoosh()),$e.pausePressed&&$n("pause"),uc&&qn%6<s&&Js()}function c0(s){let t=Math.min(s,.041666666666666664);$e.update();let e=bn==="pause"||bn==="select"&&fc==="pause";if(bn==="play"?(B1(t),I1(s)):e||(qn+=t,Ii.yaw+=t*.22,Ii.idle=0,Ii.pitch=.22,Jt.update(t,Qm,Ii),Jt.events.length=0,Ii.update(t,Qm,Jt,0),Qs.update(t,qn,Zi.night)),bn==="select"?(Me.selectInput(t,$e.moveX,$e.moveY,$e.jumpPressed),$e.pausePressed&&Me.onSelectBack()):bn==="pause"&&$e.pausePressed&&Me.onResume(),!e){At.time==="Always Day"?Zi.tod=.2:At.time==="Always Night"&&(Zi.tod=.75),Zi.update(t,Jt.pos,Sn,qn);for(let[i,n]of Ji.nightMats)i.emissiveIntensity=Zi.night*n;Jt.setNight(Zi.night),Ji.waterMat.color.set(3117014).lerp(L1,Zi.night),Ji.waterMat.normalMap.offset.set(qn*.004,qn*.0025),Ks.update(t,Sn,Hi.domElement.height)}pf[Yn].bloom&&Mn?(hf.strength=.22+Zi.night*.5,Mn.render()):Hi.render(wn,Sn),$e.endFrame()}function h0(){requestAnimationFrame(h0),!window.__freeze&&c0(l0.getDelta())}h0();window.__game={scene:wn,camera:Sn,renderer:Hi,world:Ji,player:Jt,cam:Ii,sky:Zi,fx:Ks,input:$e,audio:Be,props:Qs,car:Ki,ui:Me,save:At,missions:to,g:cf,setMode:$n,openSelect:gf,applyQuality:Zs,goHome:xf,get mode(){return bn},get quality(){return Yn},step(s=1,t=1/60){for(let e=0;e<s;e++)c0(t)}}});O1();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
