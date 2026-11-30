(()=>{var xg=Object.defineProperty;var yg=(r,t,e)=>t in r?xg(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var wt=(r,t,e)=>()=>{if(e)throw e[0];try{return r&&(t=r(r=0)),t}catch(i){throw e=[i],i}};var _g=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Tn=(r,t,e)=>yg(r,typeof t!="symbol"?t+"":t,e);function Zn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ti[r&255]+Ti[r>>8&255]+Ti[r>>16&255]+Ti[r>>24&255]+"-"+Ti[t&255]+Ti[t>>8&255]+"-"+Ti[t>>16&15|64]+Ti[t>>24&255]+"-"+Ti[e&63|128]+Ti[e>>8&255]+"-"+Ti[e>>16&255]+Ti[e>>24&255]+Ti[i&255]+Ti[i>>8&255]+Ti[i>>16&255]+Ti[i>>24&255]).toLowerCase()}function _i(r,t,e){return Math.max(t,Math.min(e,r))}function ex(r,t){return(r%t+t)%t}function Zh(r,t,e){return(1-e)*r+e*t}function Rn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ve(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}function kp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function nl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ix(){let r=nl("canvas");return r.style.display="block",r}function No(r){r in Md||(Md[r]=!0,console.warn(r))}function nx(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function sx(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rx(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function Kn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function Jh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?pu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Qh(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){Ys.fromArray(r,s);let a=n.x*Math.abs(Ys.x)+n.y*Math.abs(Ys.y)+n.z*Math.abs(Ys.z),l=t.dot(Ys),h=e.dot(Ys),c=i.dot(Ys);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}function fc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}function xx(r,t,e,i,n,s,o,a){let l;if(t.side===gi?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===ws,a),l===null)return null;za.copy(a),za.applyMatrix4(r.matrixWorld);let h=e.ray.origin.distanceTo(za);return h<e.near||h>e.far?null:{distance:h,point:za.clone(),object:r}}function Ua(r,t,e,i,n,s,o,a,l,h){r.getVertexPosition(a,Pa),r.getVertexPosition(l,Ia),r.getVertexPosition(h,La);let c=xx(r,t,e,i,Pa,Ia,La,Od);if(c){let u=new A;bs.getBarycoord(Od,Pa,Ia,La,u),n&&(c.uv=bs.getInterpolatedAttribute(n,a,l,h,u,new it)),s&&(c.uv1=bs.getInterpolatedAttribute(s,a,l,h,u,new it)),o&&(c.normal=bs.getInterpolatedAttribute(o,a,l,h,u,new A),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new A,materialIndex:0};bs.getNormal(Pa,Ia,La,d.normal),c.face=d,c.barycoord=u}return c}function Kr(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Di(r){let t={};for(let e=0;e<r.length;e++){let i=Kr(r[e]);for(let n in i)t[n]=i[n]}return t}function yx(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Bp(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}function Op(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function wx(r){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,u=h.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=r.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=r.SHORT;else if(h instanceof Uint32Array)f=r.UNSIGNED_INT;else if(h instanceof Int32Array)f=r.INT;else if(h instanceof Int8Array)f=r.BYTE;else if(h instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,h){let c=l.array,u=l.updateRanges;if(r.bindBuffer(h,a),u.length===0)r.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];r.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:n,remove:s,update:o}}function sv(r,t,e,i,n,s,o){let a=new lt(0),l=s===!0?0:1,h,c,u=null,d=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=g(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);let C=r.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===kl)?(c===void 0&&(c=new tt(new gt(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Kr(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Ks.copy(v.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(Ks)),c.material.toneMapped=se.getTransfer(_.colorSpace)!==ge,(u!==_||d!==_.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new tt(new te(2,2),new Ve({name:"BackgroundMaterial",uniforms:Kr(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=se.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function p(y,v){y.getRGB(Na,Bp(r)),i.buffers.color.setClear(Na.r,Na.g,Na.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m}}function rv(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,o=!1;function a(b,I,L,D,U){let H=!1,O=u(D,L,I);s!==O&&(s=O,h(s.object)),H=f(b,D,L,U),H&&g(b,D,L,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(b,I,L,D),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return r.createVertexArray()}function h(b){return r.bindVertexArray(b)}function c(b){return r.deleteVertexArray(b)}function u(b,I,L){let D=L.wireframe===!0,U=i[b.id];U===void 0&&(U={},i[b.id]=U);let H=U[I.id];H===void 0&&(H={},U[I.id]=H);let O=H[D];return O===void 0&&(O=d(l()),H[D]=O),O}function d(b){let I=[],L=[],D=[];for(let U=0;U<e;U++)I[U]=0,L[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:D,object:b,attributes:{},index:null}}function f(b,I,L,D){let U=s.attributes,H=I.attributes,O=0,$=L.getAttributes();for(let F in $)if($[F].location>=0){let ct=U[F],Et=H[F];if(Et===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(Et=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(Et=b.instanceColor)),ct===void 0||ct.attribute!==Et||Et&&ct.data!==Et.data)return!0;O++}return s.attributesNum!==O||s.index!==D}function g(b,I,L,D){let U={},H=I.attributes,O=0,$=L.getAttributes();for(let F in $)if($[F].location>=0){let ct=H[F];ct===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor));let Et={};Et.attribute=ct,ct&&ct.data&&(Et.data=ct.data),U[F]=Et,O++}s.attributes=U,s.attributesNum=O,s.index=D}function x(){let b=s.newAttributes;for(let I=0,L=b.length;I<L;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){let L=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;L[b]=1,D[b]===0&&(r.enableVertexAttribArray(b),D[b]=1),U[b]!==I&&(r.vertexAttribDivisor(b,I),U[b]=I)}function y(){let b=s.newAttributes,I=s.enabledAttributes;for(let L=0,D=I.length;L<D;L++)I[L]!==b[L]&&(r.disableVertexAttribArray(L),I[L]=0)}function v(b,I,L,D,U,H,O){O===!0?r.vertexAttribIPointer(b,I,L,U,H):r.vertexAttribPointer(b,I,L,D,U,H)}function _(b,I,L,D){x();let U=D.attributes,H=L.getAttributes(),O=I.defaultAttributeValues;for(let $ in H){let F=H[$];if(F.location>=0){let st=U[$];if(st===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),st!==void 0){let ct=st.normalized,Et=st.itemSize,Zt=t.get(st);if(Zt===void 0)continue;let _t=Zt.buffer,q=Zt.type,Q=Zt.bytesPerElement,ft=q===r.INT||q===r.UNSIGNED_INT||st.gpuType===rf;if(st.isInterleavedBufferAttribute){let ot=st.data,Dt=ot.stride,zt=st.offset;if(ot.isInstancedInterleavedBuffer){for(let jt=0;jt<F.locationSize;jt++)p(F.location+jt,ot.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let jt=0;jt<F.locationSize;jt++)m(F.location+jt);r.bindBuffer(r.ARRAY_BUFFER,_t);for(let jt=0;jt<F.locationSize;jt++)v(F.location+jt,Et/F.locationSize,q,ct,Dt*Q,(zt+Et/F.locationSize*jt)*Q,ft)}else{if(st.isInstancedBufferAttribute){for(let ot=0;ot<F.locationSize;ot++)p(F.location+ot,st.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ot=0;ot<F.locationSize;ot++)m(F.location+ot);r.bindBuffer(r.ARRAY_BUFFER,_t);for(let ot=0;ot<F.locationSize;ot++)v(F.location+ot,Et/F.locationSize,q,ct,Et*Q,Et/F.locationSize*ot*Q,ft)}}else if(O!==void 0){let ct=O[$];if(ct!==void 0)switch(ct.length){case 2:r.vertexAttrib2fv(F.location,ct);break;case 3:r.vertexAttrib3fv(F.location,ct);break;case 4:r.vertexAttrib4fv(F.location,ct);break;default:r.vertexAttrib1fv(F.location,ct)}}}}y()}function C(){R();for(let b in i){let I=i[b];for(let L in I){let D=I[L];for(let U in D)c(D[U].object),delete D[U];delete I[L]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let I=i[b.id];for(let L in I){let D=I[L];for(let U in D)c(D[U].object),delete D[U];delete I[L]}delete i[b.id]}function T(b){for(let I in i){let L=i[I];if(L[b.id]===void 0)continue;let D=L[b.id];for(let U in D)c(D[U].object),delete D[U];delete L[b.id]}}function R(){M(),o=!0,s!==n&&(s=n,h(s.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function ov(r,t,e){let i;function n(h){i=h}function s(h,c){r.drawArrays(i,h,c),e.update(c,i,1)}function o(h,c,u){u!==0&&(r.drawArraysInstanced(i,h,c,u),e.update(c,i,u))}function a(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];e.update(f,i,1)}function l(h,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)o(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,c,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x]*d[x];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function av(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(T){return!(T!==yn&&i.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===Ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Jn&&i.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Pn&&!R)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:C,maxSamples:E}}function lv(r){let t=this,e=null,i=0,n=!1,s=!1,o=new Yn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!n||g===null||g.length===0||s&&!m)s?c(null):h();else{let y=s?0:i,v=y*4,_=p.clippingState||null;l.value=_,_=c(g,d,v,f);for(let C=0;C!==v;++C)_[C]=e[C];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function hv(r){let t=new WeakMap;function e(o,a){return a===kc?o.mapping=qr:a===Nc&&(o.mapping=Yr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===kc||a===Nc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new yu(l.height);return h.fromEquirectangularTexture(r,o),t.set(o,h),o.addEventListener("dispose",n),e(h.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}function cv(r){let t=[],e=[],i=[],n=r,s=r-Or+1+Vd.length;for(let o=0;o<s;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>r-Or?l=Vd[o-r+Or-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,R=E>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(M,x*g*E),v.set(d,m*g*E);let b=[E,E,E,E,E,E];_.set(b,p*g*E)}let C=new be;C.setAttribute("position",new Ee(y,x)),C.setAttribute("uv",new Ee(v,m)),C.setAttribute("faceIndex",new Ee(_,p)),t.push(C),n>Or&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Xd(r,t,e){let i=new vi(r,t,e);return i.texture.mapping=kl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ba(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function uv(r,t,e){let i=new Float32Array(tr),n=new A(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ff(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function qd(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ff(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Yd(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function ff(){return`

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
	`}function fv(r){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===kc||l===Nc,c=l===qr||l===Yr;if(h||c){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new fl(r)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return h&&f&&f.height>0||c&&f&&n(f)?(e===null&&(e=new fl(r)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function n(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function s(a){let l=a.target;l.removeEventListener("dispose",s);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function dv(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&No("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function pv(r,t,e,i){let n={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete n[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],r.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,_=y.length;v<_;v+=3){let C=y[v+0],E=y[v+1],T=y[v+2];d.push(C,E,E,T,T,C)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let C=v+0,E=v+1,T=v+2;d.push(C,E,E,T,T,C)}}else return;let m=new(kp(d)?hl:ll)(d,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function c(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function mv(r,t,e){let i;function n(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(i,f,s,d*o),e.update(f,i,1)}function h(d,f,g){g!==0&&(r.drawElementsInstanced(i,f,s,d*o,g),e.update(f,i,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function gv(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function xv(r,t,e){let i=new WeakMap,n=new Ye;function s(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*C*4*u),T=new rl(E,_,C,u);T.type=Pn,T.needsUpdate=!0;let R=v*4;for(let b=0;b<u;b++){let I=m[b],L=p[b],D=y[b],U=_*C*4*b;for(let H=0;H<I.count;H++){let O=H*R;f===!0&&(n.fromBufferAttribute(I,H),E[U+O+0]=n.x,E[U+O+1]=n.y,E[U+O+2]=n.z,E[U+O+3]=0),g===!0&&(n.fromBufferAttribute(L,H),E[U+O+4]=n.x,E[U+O+5]=n.y,E[U+O+6]=n.z,E[U+O+7]=0),x===!0&&(n.fromBufferAttribute(D,H),E[U+O+8]=n.x,E[U+O+9]=n.y,E[U+O+10]=n.z,E[U+O+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:T,size:new it(_,C)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function yv(r,t,e,i){let n=new WeakMap;function s(l){let h=i.render.frame,c=l.geometry,u=t.get(l,c);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==h&&(d.update(),n.set(d,h))}return u}function o(){n=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:o}}function so(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Zd[n];if(s===void 0&&(s=new Float32Array(n),Zd[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function li(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function hi(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Ol(r,t){let e=Kd[t];e===void 0&&(e=new Int32Array(t),Kd[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function _v(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function vv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(li(e,t))return;r.uniform2fv(this.addr,t),hi(e,t)}}function bv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(li(e,t))return;r.uniform3fv(this.addr,t),hi(e,t)}}function Mv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(li(e,t))return;r.uniform4fv(this.addr,t),hi(e,t)}}function wv(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(li(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),hi(e,t)}else{if(li(e,i))return;Qd.set(i),r.uniformMatrix2fv(this.addr,!1,Qd),hi(e,i)}}function Ev(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(li(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),hi(e,t)}else{if(li(e,i))return;jd.set(i),r.uniformMatrix3fv(this.addr,!1,jd),hi(e,i)}}function Sv(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(li(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),hi(e,t)}else{if(li(e,i))return;Jd.set(i),r.uniformMatrix4fv(this.addr,!1,Jd),hi(e,i)}}function Tv(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Av(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(li(e,t))return;r.uniform2iv(this.addr,t),hi(e,t)}}function Rv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(li(e,t))return;r.uniform3iv(this.addr,t),hi(e,t)}}function Cv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(li(e,t))return;r.uniform4iv(this.addr,t),hi(e,t)}}function Pv(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Iv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(li(e,t))return;r.uniform2uiv(this.addr,t),hi(e,t)}}function Lv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(li(e,t))return;r.uniform3uiv(this.addr,t),hi(e,t)}}function Dv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(li(e,t))return;r.uniform4uiv(this.addr,t),hi(e,t)}}function zv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?($d.compareFunction=Up,s=$d):s=Fp,e.setTexture2D(t||s,n)}function Uv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Vp,n)}function kv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Gp,n)}function Nv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Hp,n)}function Bv(r){switch(r){case 5126:return _v;case 35664:return vv;case 35665:return bv;case 35666:return Mv;case 35674:return wv;case 35675:return Ev;case 35676:return Sv;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Iv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Nv}}function Ov(r,t){r.uniform1fv(this.addr,t)}function Fv(r,t){let e=so(t,this.size,2);r.uniform2fv(this.addr,e)}function Hv(r,t){let e=so(t,this.size,3);r.uniform3fv(this.addr,e)}function Vv(r,t){let e=so(t,this.size,4);r.uniform4fv(this.addr,e)}function Gv(r,t){let e=so(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Wv(r,t){let e=so(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Xv(r,t){let e=so(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function qv(r,t){r.uniform1iv(this.addr,t)}function Yv(r,t){r.uniform2iv(this.addr,t)}function $v(r,t){r.uniform3iv(this.addr,t)}function Zv(r,t){r.uniform4iv(this.addr,t)}function Kv(r,t){r.uniform1uiv(this.addr,t)}function Jv(r,t){r.uniform2uiv(this.addr,t)}function jv(r,t){r.uniform3uiv(this.addr,t)}function Qv(r,t){r.uniform4uiv(this.addr,t)}function t1(r,t,e){let i=this.cache,n=t.length,s=Ol(e,n);li(i,s)||(r.uniform1iv(this.addr,s),hi(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Fp,s[o])}function e1(r,t,e){let i=this.cache,n=t.length,s=Ol(e,n);li(i,s)||(r.uniform1iv(this.addr,s),hi(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Vp,s[o])}function i1(r,t,e){let i=this.cache,n=t.length,s=Ol(e,n);li(i,s)||(r.uniform1iv(this.addr,s),hi(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Gp,s[o])}function n1(r,t,e){let i=this.cache,n=t.length,s=Ol(e,n);li(i,s)||(r.uniform1iv(this.addr,s),hi(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Hp,s[o])}function s1(r){switch(r){case 5126:return Ov;case 35664:return Fv;case 35665:return Hv;case 35666:return Vv;case 35674:return Gv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return $v;case 35669:case 35673:return Zv;case 5125:return Kv;case 36294:return Jv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return n1}}function tp(r,t){r.seq.push(t),r.map[t.id]=t}function r1(r,t,e){let i=r.name,n=i.length;for(bc.lastIndex=0;;){let s=bc.exec(i),o=bc.lastIndex,a=s[1],l=s[2]==="]",h=s[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===n){tp(e,h===void 0?new _u(a,r,t):new vu(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new bu(a),tp(e,u)),e=u}}}function ep(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}function l1(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function h1(r){se._getMatrix(ip,se.workingColorSpace,r);let t=`mat3( ${ip.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(r)){case Bl:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function np(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+l1(r.getShaderSource(t),o)}else return n}function c1(r,t){let e=h1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u1(r,t){let e;switch(t){case Qu:e="Linear";break;case tf:e="Reinhard";break;case ef:e="Cineon";break;case ea:e="ACESFilmic";break;case nf:e="AgX";break;case sf:e="Neutral";break;case Gg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function f1(){se.getLuminanceCoefficients(Oa);let r=Oa.x.toFixed(4),t=Oa.y.toFixed(4),e=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function p1(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function m1(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Bo(r){return r!==""}function sp(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rp(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Mu(r){return r.replace(g1,y1)}function y1(r,t){let e=Jt[t];if(e===void 0){let i=x1.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Mu(e)}function op(r){return r.replace(_1,v1)}function v1(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function ap(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function b1(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===zl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Mg?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function M1(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case qr:case Yr:t="ENVMAP_TYPE_CUBE";break;case kl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w1(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Yr&&(t="ENVMAP_MODE_REFRACTION"),t}function E1(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ul:t="ENVMAP_BLENDING_MULTIPLY";break;case Hg:t="ENVMAP_BLENDING_MIX";break;case Vg:t="ENVMAP_BLENDING_ADD";break}return t}function S1(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function T1(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=b1(e),h=M1(e),c=w1(e),u=E1(e),d=S1(e),f=d1(e),g=p1(s),x=n.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bo).join(`
`),p.length>0&&(p+=`
`)):(m=[ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),p=[ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ms?"#define TONE_MAPPING":"",e.toneMapping!==Ms?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ms?u1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,c1("linearToOutputTexel",e.outputColorSpace),f1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),o=Mu(o),o=sp(o,e),o=rp(o,e),a=Mu(a),a=sp(a,e),a=rp(a,e),o=op(o),a=op(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,C=ep(n,n.VERTEX_SHADER,v),E=ep(n,n.FRAGMENT_SHADER,_);n.attachShader(x,C),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function T(I){if(r.debug.checkShaderErrors){let L=n.getProgramInfoLog(x).trim(),D=n.getShaderInfoLog(C).trim(),U=n.getShaderInfoLog(E).trim(),H=!0,O=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,C,E);else{let $=np(n,C,"vertex"),F=np(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+$+`
`+F)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||U==="")&&(O=!1);O&&(I.diagnostics={runnable:H,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:p}})}n.deleteShader(C),n.deleteShader(E),R=new Wr(n,x),M=m1(n,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(x,o1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}function R1(r,t,e,i,n,s,o){let a=new al,l=new wu,h=new Set,c=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return h.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,L,D){let U=L.fog,H=D.geometry,O=M.isMeshStandardMaterial?L.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||O),F=$&&$.mapping===kl?$.image.height:null,st=g[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ct=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Et=ct!==void 0?ct.length:0,Zt=0;H.morphAttributes.position!==void 0&&(Zt=1),H.morphAttributes.normal!==void 0&&(Zt=2),H.morphAttributes.color!==void 0&&(Zt=3);let _t,q,Q,ft;if(st){let ye=An[st];_t=ye.vertexShader,q=ye.fragmentShader}else _t=M.vertexShader,q=M.fragmentShader,l.update(M),Q=l.getVertexShaderID(M),ft=l.getFragmentShaderID(M);let ot=r.getRenderTarget(),Dt=r.state.buffers.depth.getReversed(),zt=D.isInstancedMesh===!0,jt=D.isBatchedMesh===!0,Re=!!M.map,Qt=!!M.matcap,Ue=!!$,N=!!M.aoMap,Ii=!!M.lightMap,re=!!M.bumpMap,oe=!!M.normalMap,kt=!!M.displacementMap,Le=!!M.emissiveMap,Ut=!!M.metalnessMap,P=!!M.roughnessMap,w=M.anisotropy>0,V=M.clearcoat>0,K=M.dispersion>0,et=M.iridescence>0,Z=M.sheen>0,Rt=M.transmission>0,ut=w&&!!M.anisotropyMap,vt=V&&!!M.clearcoatMap,le=V&&!!M.clearcoatNormalMap,nt=V&&!!M.clearcoatRoughnessMap,bt=et&&!!M.iridescenceMap,Nt=et&&!!M.iridescenceThicknessMap,Ft=Z&&!!M.sheenColorMap,Mt=Z&&!!M.sheenRoughnessMap,ae=!!M.specularMap,Kt=!!M.specularColorMap,Ce=!!M.specularIntensityMap,z=Rt&&!!M.transmissionMap,ht=Rt&&!!M.thicknessMap,Y=!!M.gradientMap,J=!!M.alphaMap,mt=M.alphaTest>0,dt=!!M.alphaHash,Xt=!!M.extensions,qe=Ms;M.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(qe=r.toneMapping);let Si={shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:_t,fragmentShader:q,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:ft,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:jt,batchingColor:jt&&D._colorsTexture!==null,instancing:zt,instancingColor:zt&&D.instanceColor!==null,instancingMorph:zt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?r.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:no,alphaToCoverage:!!M.alphaToCoverage,map:Re,matcap:Qt,envMap:Ue,envMapMode:Ue&&$.mapping,envMapCubeUVHeight:F,aoMap:N,lightMap:Ii,bumpMap:re,normalMap:oe,displacementMap:d&&kt,emissiveMap:Le,normalMapObjectSpace:oe&&M.normalMapType===Yg,normalMapTangentSpace:oe&&M.normalMapType===Nl,metalnessMap:Ut,roughnessMap:P,anisotropy:w,anisotropyMap:ut,clearcoat:V,clearcoatMap:vt,clearcoatNormalMap:le,clearcoatRoughnessMap:nt,dispersion:K,iridescence:et,iridescenceMap:bt,iridescenceThicknessMap:Nt,sheen:Z,sheenColorMap:Ft,sheenRoughnessMap:Mt,specularMap:ae,specularColorMap:Kt,specularIntensityMap:Ce,transmission:Rt,transmissionMap:z,thicknessMap:ht,gradientMap:Y,opaque:M.transparent===!1&&M.blending===Hr&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:mt,alphaHash:dt,combine:M.combine,mapUv:Re&&x(M.map.channel),aoMapUv:N&&x(M.aoMap.channel),lightMapUv:Ii&&x(M.lightMap.channel),bumpMapUv:re&&x(M.bumpMap.channel),normalMapUv:oe&&x(M.normalMap.channel),displacementMapUv:kt&&x(M.displacementMap.channel),emissiveMapUv:Le&&x(M.emissiveMap.channel),metalnessMapUv:Ut&&x(M.metalnessMap.channel),roughnessMapUv:P&&x(M.roughnessMap.channel),anisotropyMapUv:ut&&x(M.anisotropyMap.channel),clearcoatMapUv:vt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(M.sheenRoughnessMap.channel),specularMapUv:ae&&x(M.specularMap.channel),specularColorMapUv:Kt&&x(M.specularColorMap.channel),specularIntensityMapUv:Ce&&x(M.specularIntensityMap.channel),transmissionMapUv:z&&x(M.transmissionMap.channel),thicknessMapUv:ht&&x(M.thicknessMap.channel),alphaMapUv:J&&x(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(oe||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Re||J),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Zt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:qe,decodeVideoTexture:Re&&M.map.isVideoTexture===!0&&se.getTransfer(M.map.colorSpace)===ge,decodeVideoTextureEmissive:Le&&M.emissiveMap.isVideoTexture===!0&&se.getTransfer(M.emissiveMap.colorSpace)===ge,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===mi,flipSided:M.side===gi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Xt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&M.extensions.multiDraw===!0||jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Si.vertexUv1s=h.has(1),Si.vertexUv2s=h.has(2),Si.vertexUv3s=h.has(3),h.clear(),Si}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(y(b,M),v(b,M),b.push(r.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],I;if(b){let L=An[b];I=Cs.clone(L.uniforms)}else I=M.uniforms;return I}function C(M,b){let I;for(let L=0,D=c.length;L<D;L++){let U=c[L];if(U.cacheKey===b){I=U,++I.usedTimes;break}}return I===void 0&&(I=new T1(r,b,M,s),c.push(I)),I}function E(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),M.destroy()}}function T(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:R}}function C1(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function P1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function lp(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function hp(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,g,x,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function h(u,d){e.length>1&&e.sort(u||P1),i.length>1&&i.sort(d||lp),n.length>1&&n.sort(d||lp)}function c(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:l,finish:c,sort:h}}function I1(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new hp,r.set(i,[o])):n>=s.length?(o=new hp,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function L1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new lt};break;case"SpotLight":e={position:new A,direction:new A,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":e={color:new lt,position:new A,halfWidth:new A,halfHeight:new A};break}return r[t.id]=e,e}}}function D1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}function U1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function k1(r){let t=new L1,e=D1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new A);let n=new A,s=new he,o=new he;function a(h){let c=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,C=0,E=0,T=0;h.sort(U1);for(let M=0,b=h.length;M<b;M++){let I=h[M],L=I.color,D=I.intensity,U=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=L.r*D,u+=L.g*D,d+=L.b*D;else if(I.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(I.sh.coefficients[O],D);T++}else if(I.isDirectionalLight){let O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,F=e.get(I);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=I.shadow.matrix,y++}i.directional[f]=O,f++}else if(I.isSpotLight){let O=t.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(L).multiplyScalar(D),O.distance=U,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,i.spot[x]=O;let $=I.shadow;if(I.map&&(i.spotLightMap[C]=I.map,C++,$.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[x]=$.matrix,I.castShadow){let F=e.get(I);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=H,_++}x++}else if(I.isRectAreaLight){let O=t.get(I);O.color.copy(L).multiplyScalar(D),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=O,m++}else if(I.isPointLight){let O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let $=I.shadow,F=e.get(I);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,F.shadowCameraNear=$.camera.near,F.shadowCameraFar=$.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=I.shadow.matrix,v++}i.point[g]=O,g++}else if(I.isHemisphereLight){let O=t.get(I);O.skyColor.copy(I.color).multiplyScalar(D),O.groundColor.copy(I.groundColor).multiplyScalar(D),i.hemi[p]=O,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==C||R.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=C,R.numLightProbes=T,i.version=z1++)}function l(h,c){let u=0,d=0,f=0,g=0,x=0,m=c.matrixWorldInverse;for(let p=0,y=h.length;p<y;p++){let v=h[p];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function cp(r){let t=new k1(r),e=[],i=[];function n(c){h.camera=c,e.length=0,i.length=0}function s(c){e.push(c)}function o(c){i.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:h,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function N1(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new cp(r),t.set(n,[a])):s>=o.length?(a=new cp(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function F1(r,t,e){let i=new Xo,n=new it,s=new it,o=new Ye,a=new Su({depthPacking:qg}),l=new Tu,h={},c=e.maxTextureSize,u={[ws]:gi,[gi]:ws,[mi]:mi},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:B1,fragmentShader:O1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zl;let p=this.type;this.render=function(E,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=r.getRenderTarget(),b=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),L=r.state;L.setBlending(In),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==qn&&this.type===qn,U=p===qn&&this.type!==qn;for(let H=0,O=E.length;H<O;H++){let $=E[H],F=$.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);let st=F.getFrameExtents();if(n.multiply(st),s.copy(F.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/st.x),n.x=s.x*st.x,F.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/st.y),n.y=s.y*st.y,F.mapSize.y=s.y)),F.map===null||D===!0||U===!0){let Et=this.type!==qn?{minFilter:Zi,magFilter:Zi}:{};F.map!==null&&F.map.dispose(),F.map=new vi(n.x,n.y,Et),F.map.texture.name=$.name+".shadowMap",F.camera.updateProjectionMatrix()}r.setRenderTarget(F.map),r.clear();let ct=F.getViewportCount();for(let Et=0;Et<ct;Et++){let Zt=F.getViewport(Et);o.set(s.x*Zt.x,s.y*Zt.y,s.x*Zt.z,s.y*Zt.w),L.viewport(o),F.updateMatrices($,Et),i=F.getFrustum(),_(T,R,F.camera,$,this.type)}F.isPointLightShadow!==!0&&this.type===qn&&y(F,R),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,b,I)};function y(E,T){let R=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new vi(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(T,null,R,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(T,null,R,f,x,null)}function v(E,T,R,M){let b=null,I=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)b=I;else if(b=R.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let L=b.uuid,D=T.uuid,U=h[L];U===void 0&&(U={},h[L]=U);let H=U[D];H===void 0&&(H=b.clone(),U[D]=H,T.addEventListener("dispose",C)),b=H}if(b.visible=T.visible,b.wireframe=T.wireframe,M===qn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=r.properties.get(b);L.light=R}return b}function _(E,T,R,M,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===qn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let D=t.update(E),U=E.material;if(Array.isArray(U)){let H=D.groups;for(let O=0,$=H.length;O<$;O++){let F=H[O],st=U[F.materialIndex];if(st&&st.visible){let ct=v(E,st,M,b);E.onBeforeShadow(r,E,T,R,D,ct,F),r.renderBufferDirect(R,null,D,ct,E,F),E.onAfterShadow(r,E,T,R,D,ct,F)}}}else if(U.visible){let H=v(E,U,M,b);E.onBeforeShadow(r,E,T,R,D,H,null),r.renderBufferDirect(R,null,D,H,E,null),E.onAfterShadow(r,E,T,R,D,H,null)}}let L=E.children;for(let D=0,U=L.length;D<U;D++)_(L[D],T,R,M,b)}function C(E){E.target.removeEventListener("dispose",C);for(let R in h){let M=h[R],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function V1(r,t){function e(){let z=!1,ht=new Ye,Y=null,J=new Ye(0,0,0,0);return{setMask:function(mt){Y!==mt&&!z&&(r.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){z=mt},setClear:function(mt,dt,Xt,qe,Si){Si===!0&&(mt*=qe,dt*=qe,Xt*=qe),ht.set(mt,dt,Xt,qe),J.equals(ht)===!1&&(r.clearColor(mt,dt,Xt,qe),J.copy(ht))},reset:function(){z=!1,Y=null,J.set(-1,0,0,0)}}}function i(){let z=!1,ht=!1,Y=null,J=null,mt=null;return{setReversed:function(dt){if(ht!==dt){let Xt=t.get("EXT_clip_control");ht?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let qe=mt;mt=null,this.setClear(qe)}ht=dt},getReversed:function(){return ht},setTest:function(dt){dt?ot(r.DEPTH_TEST):Dt(r.DEPTH_TEST)},setMask:function(dt){Y!==dt&&!z&&(r.depthMask(dt),Y=dt)},setFunc:function(dt){if(ht&&(dt=H1[dt]),J!==dt){switch(dt){case Cc:r.depthFunc(r.NEVER);break;case Pc:r.depthFunc(r.ALWAYS);break;case Ic:r.depthFunc(r.LESS);break;case Xr:r.depthFunc(r.LEQUAL);break;case Lc:r.depthFunc(r.EQUAL);break;case Dc:r.depthFunc(r.GEQUAL);break;case zc:r.depthFunc(r.GREATER);break;case Uc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}J=dt}},setLocked:function(dt){z=dt},setClear:function(dt){mt!==dt&&(ht&&(dt=1-dt),r.clearDepth(dt),mt=dt)},reset:function(){z=!1,Y=null,J=null,mt=null,ht=!1}}}function n(){let z=!1,ht=null,Y=null,J=null,mt=null,dt=null,Xt=null,qe=null,Si=null;return{setTest:function(ye){z||(ye?ot(r.STENCIL_TEST):Dt(r.STENCIL_TEST))},setMask:function(ye){ht!==ye&&!z&&(r.stencilMask(ye),ht=ye)},setFunc:function(ye,dn,On){(Y!==ye||J!==dn||mt!==On)&&(r.stencilFunc(ye,dn,On),Y=ye,J=dn,mt=On)},setOp:function(ye,dn,On){(dt!==ye||Xt!==dn||qe!==On)&&(r.stencilOp(ye,dn,On),dt=ye,Xt=dn,qe=On)},setLocked:function(ye){z=ye},setClear:function(ye){Si!==ye&&(r.clearStencil(ye),Si=ye)},reset:function(){z=!1,ht=null,Y=null,J=null,mt=null,dt=null,Xt=null,qe=null,Si=null}}}let s=new e,o=new i,a=new n,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,C=null,E=null,T=new lt(0,0,0),R=0,M=!1,b=null,I=null,L=null,D=null,U=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,$=0,F=r.getParameter(r.VERSION);F.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=$>=1):F.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=$>=2);let st=null,ct={},Et=r.getParameter(r.SCISSOR_BOX),Zt=r.getParameter(r.VIEWPORT),_t=new Ye().fromArray(Et),q=new Ye().fromArray(Zt);function Q(z,ht,Y,J){let mt=new Uint8Array(4),dt=r.createTexture();r.bindTexture(z,dt),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Xt=0;Xt<Y;Xt++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(ht,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(ht+Xt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return dt}let ft={};ft[r.TEXTURE_2D]=Q(r.TEXTURE_2D,r.TEXTURE_2D,1),ft[r.TEXTURE_CUBE_MAP]=Q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[r.TEXTURE_2D_ARRAY]=Q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ft[r.TEXTURE_3D]=Q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(r.DEPTH_TEST),o.setFunc(Xr),re(!1),oe(pd),ot(r.CULL_FACE),N(In);function ot(z){c[z]!==!0&&(r.enable(z),c[z]=!0)}function Dt(z){c[z]!==!1&&(r.disable(z),c[z]=!1)}function zt(z,ht){return u[z]!==ht?(r.bindFramebuffer(z,ht),u[z]=ht,z===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ht),z===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ht),!0):!1}function jt(z,ht){let Y=f,J=!1;if(z){Y=d.get(ht),Y===void 0&&(Y=[],d.set(ht,Y));let mt=z.textures;if(Y.length!==mt.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let dt=0,Xt=mt.length;dt<Xt;dt++)Y[dt]=r.COLOR_ATTACHMENT0+dt;Y.length=mt.length,J=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,J=!0);J&&r.drawBuffers(Y)}function Re(z){return g!==z?(r.useProgram(z),g=z,!0):!1}let Qt={[Qs]:r.FUNC_ADD,[Eg]:r.FUNC_SUBTRACT,[Sg]:r.FUNC_REVERSE_SUBTRACT};Qt[Tg]=r.MIN,Qt[Ag]=r.MAX;let Ue={[Rg]:r.ZERO,[Cg]:r.ONE,[Pg]:r.SRC_COLOR,[Ac]:r.SRC_ALPHA,[kg]:r.SRC_ALPHA_SATURATE,[zg]:r.DST_COLOR,[Lg]:r.DST_ALPHA,[Ig]:r.ONE_MINUS_SRC_COLOR,[Rc]:r.ONE_MINUS_SRC_ALPHA,[Ug]:r.ONE_MINUS_DST_COLOR,[Dg]:r.ONE_MINUS_DST_ALPHA,[Ng]:r.CONSTANT_COLOR,[Bg]:r.ONE_MINUS_CONSTANT_COLOR,[Og]:r.CONSTANT_ALPHA,[Fg]:r.ONE_MINUS_CONSTANT_ALPHA};function N(z,ht,Y,J,mt,dt,Xt,qe,Si,ye){if(z===In){x===!0&&(Dt(r.BLEND),x=!1);return}if(x===!1&&(ot(r.BLEND),x=!0),z!==wg){if(z!==m||ye!==M){if((p!==Qs||_!==Qs)&&(r.blendEquation(r.FUNC_ADD),p=Qs,_=Qs),ye)switch(z){case Hr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Es:r.blendFunc(r.ONE,r.ONE);break;case md:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gd:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Hr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Es:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case md:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gd:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,v=null,C=null,E=null,T.set(0,0,0),R=0,m=z,M=ye}return}mt=mt||ht,dt=dt||Y,Xt=Xt||J,(ht!==p||mt!==_)&&(r.blendEquationSeparate(Qt[ht],Qt[mt]),p=ht,_=mt),(Y!==y||J!==v||dt!==C||Xt!==E)&&(r.blendFuncSeparate(Ue[Y],Ue[J],Ue[dt],Ue[Xt]),y=Y,v=J,C=dt,E=Xt),(qe.equals(T)===!1||Si!==R)&&(r.blendColor(qe.r,qe.g,qe.b,Si),T.copy(qe),R=Si),m=z,M=!1}function Ii(z,ht){z.side===mi?Dt(r.CULL_FACE):ot(r.CULL_FACE);let Y=z.side===gi;ht&&(Y=!Y),re(Y),z.blending===Hr&&z.transparent===!1?N(In):N(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let J=z.stencilWrite;a.setTest(J),J&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Le(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ot(r.SAMPLE_ALPHA_TO_COVERAGE):Dt(r.SAMPLE_ALPHA_TO_COVERAGE)}function re(z){b!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),b=z)}function oe(z){z!==vg?(ot(r.CULL_FACE),z!==I&&(z===pd?r.cullFace(r.BACK):z===bg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Dt(r.CULL_FACE),I=z}function kt(z){z!==L&&(O&&r.lineWidth(z),L=z)}function Le(z,ht,Y){z?(ot(r.POLYGON_OFFSET_FILL),(D!==ht||U!==Y)&&(r.polygonOffset(ht,Y),D=ht,U=Y)):Dt(r.POLYGON_OFFSET_FILL)}function Ut(z){z?ot(r.SCISSOR_TEST):Dt(r.SCISSOR_TEST)}function P(z){z===void 0&&(z=r.TEXTURE0+H-1),st!==z&&(r.activeTexture(z),st=z)}function w(z,ht,Y){Y===void 0&&(st===null?Y=r.TEXTURE0+H-1:Y=st);let J=ct[Y];J===void 0&&(J={type:void 0,texture:void 0},ct[Y]=J),(J.type!==z||J.texture!==ht)&&(st!==Y&&(r.activeTexture(Y),st=Y),r.bindTexture(z,ht||ft[z]),J.type=z,J.texture=ht)}function V(){let z=ct[st];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function K(){try{r.compressedTexImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{r.compressedTexImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{r.texSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{r.texSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{r.texStorage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{r.texStorage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function bt(){try{r.texImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{r.texImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(z){_t.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),_t.copy(z))}function Mt(z){q.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),q.copy(z))}function ae(z,ht){let Y=h.get(ht);Y===void 0&&(Y=new WeakMap,h.set(ht,Y));let J=Y.get(z);J===void 0&&(J=r.getUniformBlockIndex(ht,z.name),Y.set(z,J))}function Kt(z,ht){let J=h.get(ht).get(z);l.get(ht)!==J&&(r.uniformBlockBinding(ht,J,z.__bindingPointIndex),l.set(ht,J))}function Ce(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},st=null,ct={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,C=null,E=null,T=new lt(0,0,0),R=0,M=!1,b=null,I=null,L=null,D=null,U=null,_t.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ot,disable:Dt,bindFramebuffer:zt,drawBuffers:jt,useProgram:Re,setBlending:N,setMaterial:Ii,setFlipSided:re,setCullFace:oe,setLineWidth:kt,setPolygonOffset:Le,setScissorTest:Ut,activeTexture:P,bindTexture:w,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:et,texImage2D:bt,texImage3D:Nt,updateUBOMapping:ae,uniformBlockBinding:Kt,texStorage2D:le,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:Rt,compressedTexSubImage2D:ut,compressedTexSubImage3D:vt,scissor:Ft,viewport:Mt,reset:Ce}}function up(r,t,e,i){let n=G1(i);switch(e){case Cp:return r*t;case Ip:return r*t;case Lp:return r*t*2;case lf:return r*t/n.components*n.byteLength;case hf:return r*t/n.components*n.byteLength;case Dp:return r*t*2/n.components*n.byteLength;case cf:return r*t*2/n.components*n.byteLength;case Pp:return r*t*3/n.components*n.byteLength;case yn:return r*t*4/n.components*n.byteLength;case uf:return r*t*4/n.components*n.byteLength;case Ka:case Ja:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ja:case Qa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Vc:return Math.max(r,16)*Math.max(t,8)/4;case Oc:case Hc:return Math.max(r,8)*Math.max(t,8)/2;case Gc:case Wc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Xc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case tu:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case eu:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case iu:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case nu:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case su:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ru:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case tl:case ou:case au:return Math.ceil(r/4)*Math.ceil(t/4)*16;case zp:case lu:return Math.ceil(r/4)*Math.ceil(t/4)*8;case hu:case cu:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G1(r){switch(r){case Jn:case Tp:return{byteLength:1,components:1};case Wo:case Ap:case Ki:return{byteLength:2,components:1};case of:case af:return{byteLength:2,components:4};case nr:case rf:case Pn:return{byteLength:4,components:1};case Rp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function W1(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new it,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):nl("canvas")}function x(P,w,V){let K=1,et=Ut(P);if((et.width>V||et.height>V)&&(K=V/Math.max(et.width,et.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(K*et.width),Rt=Math.floor(K*et.height);u===void 0&&(u=g(Z,Rt));let ut=w?g(Z,Rt):u;return ut.width=Z,ut.height=Rt,ut.getContext("2d").drawImage(P,0,0,Z,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+Rt+")."),ut}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(P,w,V,K,et=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=w;if(w===r.RED&&(V===r.FLOAT&&(Z=r.R32F),V===r.HALF_FLOAT&&(Z=r.R16F),V===r.UNSIGNED_BYTE&&(Z=r.R8)),w===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(Z=r.R8UI),V===r.UNSIGNED_SHORT&&(Z=r.R16UI),V===r.UNSIGNED_INT&&(Z=r.R32UI),V===r.BYTE&&(Z=r.R8I),V===r.SHORT&&(Z=r.R16I),V===r.INT&&(Z=r.R32I)),w===r.RG&&(V===r.FLOAT&&(Z=r.RG32F),V===r.HALF_FLOAT&&(Z=r.RG16F),V===r.UNSIGNED_BYTE&&(Z=r.RG8)),w===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(Z=r.RG8UI),V===r.UNSIGNED_SHORT&&(Z=r.RG16UI),V===r.UNSIGNED_INT&&(Z=r.RG32UI),V===r.BYTE&&(Z=r.RG8I),V===r.SHORT&&(Z=r.RG16I),V===r.INT&&(Z=r.RG32I)),w===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),V===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),V===r.UNSIGNED_INT&&(Z=r.RGB32UI),V===r.BYTE&&(Z=r.RGB8I),V===r.SHORT&&(Z=r.RGB16I),V===r.INT&&(Z=r.RGB32I)),w===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),V===r.UNSIGNED_INT&&(Z=r.RGBA32UI),V===r.BYTE&&(Z=r.RGBA8I),V===r.SHORT&&(Z=r.RGBA16I),V===r.INT&&(Z=r.RGBA32I)),w===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),w===r.RGBA){let Rt=et?Bl:se.getTransfer(K);V===r.FLOAT&&(Z=r.RGBA32F),V===r.HALF_FLOAT&&(Z=r.RGBA16F),V===r.UNSIGNED_BYTE&&(Z=Rt===ge?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(P,w){let V;return P?w===null||w===nr||w===$r?V=r.DEPTH24_STENCIL8:w===Pn?V=r.DEPTH32F_STENCIL8:w===Wo&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===nr||w===$r?V=r.DEPTH_COMPONENT24:w===Pn?V=r.DEPTH_COMPONENT32F:w===Wo&&(V=r.DEPTH_COMPONENT16),V}function C(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Zi&&P.minFilter!==Cn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){let w=P.target;w.removeEventListener("dispose",E),R(w),w.isVideoTexture&&c.delete(w)}function T(P){let w=P.target;w.removeEventListener("dispose",T),b(w)}function R(P){let w=i.get(P);if(w.__webglInit===void 0)return;let V=P.source,K=d.get(V);if(K){let et=K[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(P),Object.keys(K).length===0&&d.delete(V)}i.remove(P)}function M(P){let w=i.get(P);r.deleteTexture(w.__webglTexture);let V=P.source,K=d.get(V);delete K[w.__cacheKey],o.memory.textures--}function b(P){let w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let et=0;et<w.__webglFramebuffer[K].length;et++)r.deleteFramebuffer(w.__webglFramebuffer[K][et]);else r.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)r.deleteFramebuffer(w.__webglFramebuffer[K]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=P.textures;for(let K=0,et=V.length;K<et;K++){let Z=i.get(V[K]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(V[K])}i.remove(P)}let I=0;function L(){I=0}function D(){let P=I;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),I+=1,P}function U(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function H(P,w){let V=i.get(P);if(P.isVideoTexture&&kt(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,P,w);return}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+w)}function O(P,w){let V=i.get(P);if(P.version>0&&V.__version!==P.version){q(V,P,w);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+w)}function $(P,w){let V=i.get(P);if(P.version>0&&V.__version!==P.version){q(V,P,w);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+w)}function F(P,w){let V=i.get(P);if(P.version>0&&V.__version!==P.version){Q(V,P,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+w)}let st={[Go]:r.REPEAT,[er]:r.CLAMP_TO_EDGE,[Bc]:r.MIRRORED_REPEAT},ct={[Zi]:r.NEAREST,[Wg]:r.NEAREST_MIPMAP_NEAREST,[_a]:r.NEAREST_MIPMAP_LINEAR,[Cn]:r.LINEAR,[qh]:r.LINEAR_MIPMAP_NEAREST,[ir]:r.LINEAR_MIPMAP_LINEAR},Et={[$g]:r.NEVER,[tx]:r.ALWAYS,[Zg]:r.LESS,[Up]:r.LEQUAL,[Kg]:r.EQUAL,[Qg]:r.GEQUAL,[Jg]:r.GREATER,[jg]:r.NOTEQUAL};function Zt(P,w){if(w.type===Pn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Cn||w.magFilter===qh||w.magFilter===_a||w.magFilter===ir||w.minFilter===Cn||w.minFilter===qh||w.minFilter===_a||w.minFilter===ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,st[w.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,st[w.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,st[w.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,ct[w.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,ct[w.minFilter]),w.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Et[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Zi||w.minFilter!==_a&&w.minFilter!==ir||w.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function _t(P,w){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));let K=w.source,et=d.get(K);et===void 0&&(et={},d.set(K,et));let Z=U(w);if(Z!==P.__cacheKey){et[Z]===void 0&&(et[Z]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[Z].usedTimes++;let Rt=et[P.__cacheKey];Rt!==void 0&&(et[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&M(w)),P.__cacheKey=Z,P.__webglTexture=et[Z].texture}return V}function q(P,w,V){let K=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=r.TEXTURE_3D);let et=_t(P,w),Z=w.source;e.bindTexture(K,P.__webglTexture,r.TEXTURE0+V);let Rt=i.get(Z);if(Z.version!==Rt.__version||et===!0){e.activeTexture(r.TEXTURE0+V);let ut=se.getPrimaries(se.workingColorSpace),vt=w.colorSpace===vs?null:se.getPrimaries(w.colorSpace),le=w.colorSpace===vs||ut===vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let nt=x(w.image,!1,n.maxTextureSize);nt=Le(w,nt);let bt=s.convert(w.format,w.colorSpace),Nt=s.convert(w.type),Ft=v(w.internalFormat,bt,Nt,w.colorSpace,w.isVideoTexture);Zt(K,w);let Mt,ae=w.mipmaps,Kt=w.isVideoTexture!==!0,Ce=Rt.__version===void 0||et===!0,z=Z.dataReady,ht=C(w,nt);if(w.isDepthTexture)Ft=_(w.format===Zr,w.type),Ce&&(Kt?e.texStorage2D(r.TEXTURE_2D,1,Ft,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,Ft,nt.width,nt.height,0,bt,Nt,null));else if(w.isDataTexture)if(ae.length>0){Kt&&Ce&&e.texStorage2D(r.TEXTURE_2D,ht,Ft,ae[0].width,ae[0].height);for(let Y=0,J=ae.length;Y<J;Y++)Mt=ae[Y],Kt?z&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,bt,Nt,Mt.data):e.texImage2D(r.TEXTURE_2D,Y,Ft,Mt.width,Mt.height,0,bt,Nt,Mt.data);w.generateMipmaps=!1}else Kt?(Ce&&e.texStorage2D(r.TEXTURE_2D,ht,Ft,nt.width,nt.height),z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,nt.width,nt.height,bt,Nt,nt.data)):e.texImage2D(r.TEXTURE_2D,0,Ft,nt.width,nt.height,0,bt,Nt,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Kt&&Ce&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,Ft,ae[0].width,ae[0].height,nt.depth);for(let Y=0,J=ae.length;Y<J;Y++)if(Mt=ae[Y],w.format!==yn)if(bt!==null)if(Kt){if(z)if(w.layerUpdates.size>0){let mt=up(Mt.width,Mt.height,w.format,w.type);for(let dt of w.layerUpdates){let Xt=Mt.data.subarray(dt*mt/Mt.data.BYTES_PER_ELEMENT,(dt+1)*mt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,dt,Mt.width,Mt.height,1,bt,Xt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,Mt.width,Mt.height,nt.depth,bt,Mt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,Ft,Mt.width,Mt.height,nt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?z&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,Mt.width,Mt.height,nt.depth,bt,Nt,Mt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,Ft,Mt.width,Mt.height,nt.depth,0,bt,Nt,Mt.data)}else{Kt&&Ce&&e.texStorage2D(r.TEXTURE_2D,ht,Ft,ae[0].width,ae[0].height);for(let Y=0,J=ae.length;Y<J;Y++)Mt=ae[Y],w.format!==yn?bt!==null?Kt?z&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,bt,Mt.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,Ft,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?z&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,bt,Nt,Mt.data):e.texImage2D(r.TEXTURE_2D,Y,Ft,Mt.width,Mt.height,0,bt,Nt,Mt.data)}else if(w.isDataArrayTexture)if(Kt){if(Ce&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,Ft,nt.width,nt.height,nt.depth),z)if(w.layerUpdates.size>0){let Y=up(nt.width,nt.height,w.format,w.type);for(let J of w.layerUpdates){let mt=nt.data.subarray(J*Y/nt.data.BYTES_PER_ELEMENT,(J+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,bt,Nt,mt)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,bt,Nt,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ft,nt.width,nt.height,nt.depth,0,bt,Nt,nt.data);else if(w.isData3DTexture)Kt?(Ce&&e.texStorage3D(r.TEXTURE_3D,ht,Ft,nt.width,nt.height,nt.depth),z&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,bt,Nt,nt.data)):e.texImage3D(r.TEXTURE_3D,0,Ft,nt.width,nt.height,nt.depth,0,bt,Nt,nt.data);else if(w.isFramebufferTexture){if(Ce)if(Kt)e.texStorage2D(r.TEXTURE_2D,ht,Ft,nt.width,nt.height);else{let Y=nt.width,J=nt.height;for(let mt=0;mt<ht;mt++)e.texImage2D(r.TEXTURE_2D,mt,Ft,Y,J,0,bt,Nt,null),Y>>=1,J>>=1}}else if(ae.length>0){if(Kt&&Ce){let Y=Ut(ae[0]);e.texStorage2D(r.TEXTURE_2D,ht,Ft,Y.width,Y.height)}for(let Y=0,J=ae.length;Y<J;Y++)Mt=ae[Y],Kt?z&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,bt,Nt,Mt):e.texImage2D(r.TEXTURE_2D,Y,Ft,bt,Nt,Mt);w.generateMipmaps=!1}else if(Kt){if(Ce){let Y=Ut(nt);e.texStorage2D(r.TEXTURE_2D,ht,Ft,Y.width,Y.height)}z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,bt,Nt,nt)}else e.texImage2D(r.TEXTURE_2D,0,Ft,bt,Nt,nt);m(w)&&p(K),Rt.__version=Z.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Q(P,w,V){if(w.image.length!==6)return;let K=_t(P,w),et=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+V);let Z=i.get(et);if(et.version!==Z.__version||K===!0){e.activeTexture(r.TEXTURE0+V);let Rt=se.getPrimaries(se.workingColorSpace),ut=w.colorSpace===vs?null:se.getPrimaries(w.colorSpace),vt=w.colorSpace===vs||Rt===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let le=w.isCompressedTexture||w.image[0].isCompressedTexture,nt=w.image[0]&&w.image[0].isDataTexture,bt=[];for(let J=0;J<6;J++)!le&&!nt?bt[J]=x(w.image[J],!0,n.maxCubemapSize):bt[J]=nt?w.image[J].image:w.image[J],bt[J]=Le(w,bt[J]);let Nt=bt[0],Ft=s.convert(w.format,w.colorSpace),Mt=s.convert(w.type),ae=v(w.internalFormat,Ft,Mt,w.colorSpace),Kt=w.isVideoTexture!==!0,Ce=Z.__version===void 0||K===!0,z=et.dataReady,ht=C(w,Nt);Zt(r.TEXTURE_CUBE_MAP,w);let Y;if(le){Kt&&Ce&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,ae,Nt.width,Nt.height);for(let J=0;J<6;J++){Y=bt[J].mipmaps;for(let mt=0;mt<Y.length;mt++){let dt=Y[mt];w.format!==yn?Ft!==null?Kt?z&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,dt.width,dt.height,Ft,dt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,ae,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,dt.width,dt.height,Ft,Mt,dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,ae,dt.width,dt.height,0,Ft,Mt,dt.data)}}}else{if(Y=w.mipmaps,Kt&&Ce){Y.length>0&&ht++;let J=Ut(bt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,ae,J.width,J.height)}for(let J=0;J<6;J++)if(nt){Kt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,bt[J].width,bt[J].height,Ft,Mt,bt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ae,bt[J].width,bt[J].height,0,Ft,Mt,bt[J].data);for(let mt=0;mt<Y.length;mt++){let Xt=Y[mt].image[J].image;Kt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,Xt.width,Xt.height,Ft,Mt,Xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,ae,Xt.width,Xt.height,0,Ft,Mt,Xt.data)}}else{Kt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ft,Mt,bt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ae,Ft,Mt,bt[J]);for(let mt=0;mt<Y.length;mt++){let dt=Y[mt];Kt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,Ft,Mt,dt.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,ae,Ft,Mt,dt.image[J])}}}m(w)&&p(r.TEXTURE_CUBE_MAP),Z.__version=et.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ft(P,w,V,K,et,Z){let Rt=s.convert(V.format,V.colorSpace),ut=s.convert(V.type),vt=v(V.internalFormat,Rt,ut,V.colorSpace),le=i.get(w),nt=i.get(V);if(nt.__renderTarget=w,!le.__hasExternalTextures){let bt=Math.max(1,w.width>>Z),Nt=Math.max(1,w.height>>Z);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,Z,vt,bt,Nt,w.depth,0,Rt,ut,null):e.texImage2D(et,Z,vt,bt,Nt,0,Rt,ut,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),oe(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,et,nt.__webglTexture,0,re(w)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,et,nt.__webglTexture,Z),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ot(P,w,V){if(r.bindRenderbuffer(r.RENDERBUFFER,P),w.depthBuffer){let K=w.depthTexture,et=K&&K.isDepthTexture?K.type:null,Z=_(w.stencilBuffer,et),Rt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=re(w);oe(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut,Z,w.width,w.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,Z,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Z,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Rt,r.RENDERBUFFER,P)}else{let K=w.textures;for(let et=0;et<K.length;et++){let Z=K[et],Rt=s.convert(Z.format,Z.colorSpace),ut=s.convert(Z.type),vt=v(Z.internalFormat,Rt,ut,Z.colorSpace),le=re(w);V&&oe(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,le,vt,w.width,w.height):oe(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,le,vt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,vt,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Dt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);let et=K.__webglTexture,Z=re(w);if(w.depthTexture.format===Vr)oe(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0);else if(w.depthTexture.format===Zr)oe(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function zt(P){let w=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",et)};K.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=K}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Dt(w.__webglFramebuffer,P)}else if(V){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=r.createRenderbuffer(),ot(w.__webglDepthbuffer[K],P,!1);else{let et=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),ot(w.__webglDepthbuffer,P,!1);else{let K=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,et)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function jt(P,w,V){let K=i.get(P);w!==void 0&&ft(K.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&zt(P)}function Re(P){let w=P.texture,V=i.get(P),K=i.get(w);P.addEventListener("dispose",T);let et=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=w.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ut]=[];for(let vt=0;vt<w.mipmaps.length;vt++)V.__webglFramebuffer[ut][vt]=r.createFramebuffer()}else V.__webglFramebuffer[ut]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)V.__webglFramebuffer[ut]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(Rt)for(let ut=0,vt=et.length;ut<vt;ut++){let le=i.get(et[ut]);le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&oe(P)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){let vt=et[ut];V.__webglColorRenderbuffer[ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);let le=s.convert(vt.format,vt.colorSpace),nt=s.convert(vt.type),bt=v(vt.internalFormat,le,nt,vt.colorSpace,P.isXRRenderTarget===!0),Nt=re(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Nt,bt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,V.__webglColorRenderbuffer[ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ot(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Z){e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),Zt(r.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)ft(V.__webglFramebuffer[ut][vt],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,vt);else ft(V.__webglFramebuffer[ut],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(w)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ut=0,vt=et.length;ut<vt;ut++){let le=et[ut],nt=i.get(le);e.bindTexture(r.TEXTURE_2D,nt.__webglTexture),Zt(r.TEXTURE_2D,le),ft(V.__webglFramebuffer,P,le,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,0),m(le)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ut=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,K.__webglTexture),Zt(ut,w),w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)ft(V.__webglFramebuffer[vt],P,w,r.COLOR_ATTACHMENT0,ut,vt);else ft(V.__webglFramebuffer,P,w,r.COLOR_ATTACHMENT0,ut,0);m(w)&&p(ut),e.unbindTexture()}P.depthBuffer&&zt(P)}function Qt(P){let w=P.textures;for(let V=0,K=w.length;V<K;V++){let et=w[V];if(m(et)){let Z=y(P),Rt=i.get(et).__webglTexture;e.bindTexture(Z,Rt),p(Z),e.unbindTexture()}}}let Ue=[],N=[];function Ii(P){if(P.samples>0){if(oe(P)===!1){let w=P.textures,V=P.width,K=P.height,et=r.COLOR_BUFFER_BIT,Z=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Rt=i.get(P),ut=w.length>1;if(ut)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[vt]);let le=i.get(w[vt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,le,0)}r.blitFramebuffer(0,0,V,K,0,0,V,K,et,r.NEAREST),l===!0&&(Ue.length=0,N.length=0,Ue.push(r.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ue.push(Z),N.push(Z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,N)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ut)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[vt]);let le=i.get(w[vt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,le,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function re(P){return Math.min(n.maxSamples,P.samples)}function oe(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function kt(P){let w=o.render.frame;c.get(P)!==w&&(c.set(P,w),P.update())}function Le(P,w){let V=P.colorSpace,K=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==no&&V!==vs&&(se.getTransfer(V)===ge?(K!==yn||et!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Ut(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=F,this.rebindTextures=jt,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=Ii,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=oe}function X1(r,t){function e(i,n=vs){let s,o=se.getTransfer(n);if(i===Jn)return r.UNSIGNED_BYTE;if(i===of)return r.UNSIGNED_SHORT_4_4_4_4;if(i===af)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Rp)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Tp)return r.BYTE;if(i===Ap)return r.SHORT;if(i===Wo)return r.UNSIGNED_SHORT;if(i===rf)return r.INT;if(i===nr)return r.UNSIGNED_INT;if(i===Pn)return r.FLOAT;if(i===Ki)return r.HALF_FLOAT;if(i===Cp)return r.ALPHA;if(i===Pp)return r.RGB;if(i===yn)return r.RGBA;if(i===Ip)return r.LUMINANCE;if(i===Lp)return r.LUMINANCE_ALPHA;if(i===Vr)return r.DEPTH_COMPONENT;if(i===Zr)return r.DEPTH_STENCIL;if(i===lf)return r.RED;if(i===hf)return r.RED_INTEGER;if(i===Dp)return r.RG;if(i===cf)return r.RG_INTEGER;if(i===uf)return r.RGBA_INTEGER;if(i===Ka||i===Ja||i===ja||i===Qa)if(o===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ka)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ka)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oc||i===Fc||i===Hc||i===Vc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Oc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Wc||i===Xc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Gc||i===Wc)return o===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qc||i===Yc||i===$c||i===Zc||i===Kc||i===Jc||i===jc||i===Qc||i===tu||i===eu||i===iu||i===nu||i===su||i===ru)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tu)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eu)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===iu)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nu)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===su)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ru)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tl||i===ou||i===au)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===tl)return o===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ou)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===au)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zp||i===lu||i===hu||i===cu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===tl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===lu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}function K1(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Bp(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),c(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,Js.copy(_),Js.x*=-1,Js.y*=-1,Js.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),m.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(Js)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function J1(r,t,e,i){let n={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function h(y,v){let _=n[y.id];_===void 0&&(g(y),_=c(y),n[y.id]=_,y.addEventListener("dispose",m));let C=v.program;i.updateUBOMapping(y,C);let E=t.render.frame;s[y.id]!==E&&(d(y),s[y.id]=E)}function c(y){let v=u();y.__bindingPointIndex=v;let _=r.createBuffer(),C=y.__size,E=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,C,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=n[y.id],_=y.uniforms,C=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let E=0,T=_.length;E<T;E++){let R=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,b=R.length;M<b;M++){let I=R[M];if(f(I,E,M,C)===!0){let L=I.__offset,D=Array.isArray(I.value)?I.value:[I.value],U=0;for(let H=0;H<D.length;H++){let O=D[H],$=x(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,L+U,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,U),U+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,v,_,C){let E=y.value,T=v+"_"+_;if(C[T]===void 0)return typeof E=="number"||typeof E=="boolean"?C[T]=E:C[T]=E.clone(),!0;{let R=C[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return C[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(y){let v=y.uniforms,_=0,C=16;for(let T=0,R=v.length;T<R;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,I=M.length;b<I;b++){let L=M[b],D=Array.isArray(L.value)?L.value:[L.value];for(let U=0,H=D.length;U<H;U++){let O=D[U],$=x(O),F=_%C,st=F%$.boundary,ct=F+st;_+=st,ct!==0&&C-ct<$.storage&&(_+=C-ct),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=$.storage}}}let E=_%C;return E>0&&(_+=C-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(n[v.id]),delete n[v.id],delete s[v.id]}function p(){for(let y in n)r.deleteBuffer(n[y]);o=[],n={},s={}}return{bind:l,update:h,dispose:p}}function Va(r,t,e,i,n,s){Nr.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(Do.x=s*Nr.x-n*Nr.y,Do.y=n*Nr.x+s*Nr.y):Do.copy(Nr),r.copy(t),r.x+=Do.x,r.y+=Do.y,r.applyMatrix4(Wp)}function xp(r,t,e,i,n,s,o){let a=Lu.distanceSqToPoint(r);if(a<e){let l=new A;Lu.closestPointToPoint(r,l),l.applyMatrix4(i);let h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;s.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function df(){let r=0,t=0,e=0,i=0;function n(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,h){n(o,a,h*(a-s),h*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,h,c,u){let d=(o-s)/h-(a-s)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,n(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+i*a}}}function yp(r,t,e,i,n){let s=(i-t)*.5,o=(n-e)*.5,a=r*r,l=r*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*r+e}function Q1(r,t){let e=1-r;return e*e*t}function tb(r,t){return 2*(1-r)*r*t}function eb(r,t){return r*r*t}function Fo(r,t,e,i){return Q1(r,t)+tb(r,e)+eb(r,i)}function ib(r,t){let e=1-r;return e*e*e*t}function nb(r,t){let e=1-r;return 3*e*e*r*t}function sb(r,t){return 3*(1-r)*r*r*t}function rb(r,t){return r*r*r*t}function Ho(r,t,e,i,n){return ib(r,t)+nb(r,e)+sb(r,i)+rb(r,n)}function Xp(r,t,e,i,n){let s,o;if(n===Mb(r,t,e,i)>0)for(s=t;s<e;s+=i)o=_p(s,r[s],r[s+1],o);else for(s=e-i;s>=t;s-=i)o=_p(s,r[s],r[s+1],o);return o&&Fl(o,o.next)&&(ta(o),o=o.next),o}function rr(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(Fl(e,e.next)||He(e.prev,e,e.next)===0)){if(ta(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function jo(r,t,e,i,n,s,o){if(!r)return;!o&&s&&gb(r,i,n,s);let a=r,l,h;for(;r.prev!==r.next;){if(l=r.prev,h=r.next,s?lb(r,i,n,s):ab(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(h.i/e|0),ta(r),r=h.next,a=h.next;continue}if(r=h,r===a){o?o===1?(r=hb(rr(r),t,e),jo(r,t,e,i,n,s,2)):o===2&&cb(r,t,e,i,n,s):jo(rr(r),t,e,i,n,s,1);break}}}function ab(r){let t=r.prev,e=r,i=r.next;if(He(t,e,i)>=0)return!1;let n=t.x,s=e.x,o=i.x,a=t.y,l=e.y,h=i.y,c=n<s?n<o?n:o:s<o?s:o,u=a<l?a<h?a:h:l<h?l:h,d=n>s?n>o?n:o:s>o?s:o,f=a>l?a>h?a:h:l>h?l:h,g=i.next;for(;g!==t;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=f&&Fr(n,a,s,l,o,h,g.x,g.y)&&He(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lb(r,t,e,i){let n=r.prev,s=r,o=r.next;if(He(n,s,o)>=0)return!1;let a=n.x,l=s.x,h=o.x,c=n.y,u=s.y,d=o.y,f=a<l?a<h?a:h:l<h?l:h,g=c<u?c<d?c:d:u<d?u:d,x=a>l?a>h?a:h:l>h?l:h,m=c>u?c>d?c:d:u>d?u:d,p=Ou(f,g,t,e,i),y=Ou(x,m,t,e,i),v=r.prevZ,_=r.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==o&&Fr(a,c,l,u,h,d,v.x,v.y)&&He(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==n&&_!==o&&Fr(a,c,l,u,h,d,_.x,_.y)&&He(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==o&&Fr(a,c,l,u,h,d,v.x,v.y)&&He(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==n&&_!==o&&Fr(a,c,l,u,h,d,_.x,_.y)&&He(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function hb(r,t,e){let i=r;do{let n=i.prev,s=i.next.next;!Fl(n,s)&&qp(n,i,i.next,s)&&Qo(n,s)&&Qo(s,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),ta(i),ta(i.next),i=r=s),i=i.next}while(i!==r);return rr(i)}function cb(r,t,e,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_b(o,a)){let l=Yp(o,a);o=rr(o,o.next),l=rr(l,l.next),jo(o,t,e,i,n,s,0),jo(l,t,e,i,n,s,0);return}a=a.next}o=o.next}while(o!==r)}function ub(r,t,e,i){let n=[],s,o,a,l,h;for(s=0,o=t.length;s<o;s++)a=t[s]*i,l=s<o-1?t[s+1]*i:r.length,h=Xp(r,a,l,i,!1),h===h.next&&(h.steiner=!0),n.push(yb(h));for(n.sort(fb),s=0;s<n.length;s++)e=db(n[s],e);return e}function fb(r,t){return r.x-t.x}function db(r,t){let e=pb(r,t);if(!e)return t;let i=Yp(e,r);return rr(i,i.next),rr(e,e.next)}function pb(r,t){let e=t,i=-1/0,n,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>i&&(i=d,n=e.x<e.next.x?e:e.next,d===s))return n}e=e.next}while(e!==t);if(!n)return null;let a=n,l=n.x,h=n.y,c=1/0,u;e=n;do s>=e.x&&e.x>=l&&s!==e.x&&Fr(o<h?s:i,o,l,h,o<h?i:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),Qo(e,r)&&(u<c||u===c&&(e.x>n.x||e.x===n.x&&mb(n,e)))&&(n=e,c=u)),e=e.next;while(e!==a);return n}function mb(r,t){return He(r.prev,r,t.prev)<0&&He(t.next,r,r.next)<0}function gb(r,t,e,i){let n=r;do n.z===0&&(n.z=Ou(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,xb(n)}function xb(r){let t,e,i,n,s,o,a,l,h=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<h&&(a++,i=i.nextZ,!!i);t++);for(l=h;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,a--):(n=i,i=i.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;e=i}s.nextZ=null,h*=2}while(o>1);return r}function Ou(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function yb(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Fr(r,t,e,i,n,s,o,a){return(n-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(n-o)*(i-a)}function _b(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!vb(r,t)&&(Qo(r,t)&&Qo(t,r)&&bb(r,t)&&(He(r.prev,r,t.prev)||He(r,t.prev,t))||Fl(r,t)&&He(r.prev,r,r.next)>0&&He(t.prev,t,t.next)>0)}function He(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Fl(r,t){return r.x===t.x&&r.y===t.y}function qp(r,t,e,i){let n=$a(He(r,t,e)),s=$a(He(r,t,i)),o=$a(He(e,i,r)),a=$a(He(e,i,t));return!!(n!==s&&o!==a||n===0&&Ya(r,e,t)||s===0&&Ya(r,i,t)||o===0&&Ya(e,r,i)||a===0&&Ya(e,t,i))}function Ya(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function $a(r){return r>0?1:r<0?-1:0}function vb(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&qp(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Qo(r,t){return He(r.prev,r,r.next)<0?He(r,t,r.next)>=0&&He(r,r.prev,t)>=0:He(r,t,r.prev)<0||He(r,r.next,t)<0}function bb(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function Yp(r,t){let e=new Fu(r.i,r.x,r.y),i=new Fu(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function _p(r,t,e,i){let n=new Fu(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ta(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Fu(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mb(r,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}function vp(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function bp(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}function wb(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,i=r.length;e<i;e++){let n=r[e];t.shapes.push(n.uuid)}else t.shapes.push(r.uuid);return t}function Za(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Eb(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ep(){return performance.now()}var vg,pd,bg,zl,Mg,qn,ws,gi,mi,In,Hr,Es,md,gd,wg,Qs,Eg,Sg,Tg,Ag,Rg,Cg,Pg,Ig,Ac,Rc,Lg,Dg,zg,Ug,kg,Ng,Bg,Og,Fg,Cc,Pc,Ic,Xr,Lc,Dc,zc,Uc,Ul,Hg,Vg,Ms,Qu,tf,ef,ea,Gg,nf,sf,Sp,qr,Yr,kc,Nc,kl,Go,er,Bc,Zi,Wg,_a,Cn,qh,ir,Jn,Tp,Ap,Wo,rf,nr,Pn,Ki,of,af,$r,Rp,Cp,Pp,yn,Ip,Lp,Vr,Zr,lf,hf,Dp,cf,uf,Ka,Ja,ja,Qa,Oc,Fc,Hc,Vc,Gc,Wc,Xc,qc,Yc,$c,Zc,Kc,Jc,jc,Qc,tu,eu,iu,nu,su,ru,tl,ou,au,zp,lu,hu,cu,el,uu,Yh,xd,yd,_d,Xg,qg,Nl,Yg,vs,si,no,Bl,ge,vr,vd,$g,Zg,Kg,Up,Jg,jg,Qg,tx,fu,bd,$n,il,Ss,Ti,$h,du,it,Yt,Kh,Md,se,wd,Ed,Sd,Td,Ad,br,pu,ox,sl,ax,Oi,Ye,mu,vi,rl,gu,Je,A,jh,Rd,jn,Hn,mn,va,Mr,wr,Er,ps,ms,qs,Ro,ba,Ma,Ys,lx,Co,tc,Ts,Vn,ec,wa,gs,ic,Ea,nc,ol,he,Sr,gn,hx,cx,xs,Sa,Yi,Cd,Pd,$e,al,ux,Id,Tr,Gn,Ta,Po,fx,dx,Ld,Dd,zd,Ud,px,Ar,sc,ai,xn,Wn,rc,Xn,Rr,Cr,kd,oc,ac,lc,hc,cc,uc,bs,Np,ys,Aa,lt,Ai,mx,_n,yt,ni,Ra,Ee,ll,hl,Ot,gx,sn,dc,Pr,$i,Io,pi,be,Nd,$s,Ca,Bd,Pa,Ia,La,pc,Da,Od,za,tt,gt,Cs,_x,vx,Ve,cl,_s,Fd,Hd,zi,Ir,Lr,xu,ul,yu,mc,bx,Mx,Yn,Zs,ka,Xo,te,Ex,Sx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,zx,Ux,kx,Nx,Bx,Ox,Fx,Hx,Vx,Gx,Wx,Xx,qx,Yx,$x,Zx,Kx,Jx,jx,Qx,ty,ey,iy,ny,sy,ry,oy,ay,ly,hy,cy,uy,fy,dy,py,my,gy,xy,yy,_y,vy,by,My,wy,Ey,Sy,Ty,Ay,Ry,Cy,Py,Iy,Ly,Dy,zy,Uy,ky,Ny,By,Oy,Fy,Hy,Vy,Gy,Wy,Xy,qy,Yy,$y,Zy,Ky,Jy,jy,Qy,t_,e_,i_,n_,s_,r_,o_,a_,l_,h_,c_,u_,f_,d_,p_,m_,g_,x_,y_,__,v_,b_,M_,w_,E_,S_,T_,A_,R_,C_,P_,I_,L_,D_,z_,U_,k_,N_,B_,O_,F_,H_,V_,G_,W_,X_,q_,Y_,$_,Z_,K_,J_,j_,Q_,tv,ev,iv,Jt,at,An,Na,Ks,nv,Jr,Or,Vd,tr,gc,Gd,xc,yc,_c,vc,js,Dr,Wd,fl,dl,Fp,$d,Hp,Vp,Gp,Zd,Kd,Jd,jd,Qd,_u,vu,bu,bc,Wr,o1,a1,ip,Oa,g1,x1,_1,A1,wu,Eu,z1,Su,Tu,B1,O1,H1,Au,Wt,q1,Oo,Y1,$1,Ru,Cu,Js,Z1,pl,ml,gl,xl,Li,qo,sr,zr,Lo,Ur,kr,Nr,Do,Wp,Fa,zo,Ha,fp,Mc,dp,jr,Pu,Yo,Br,pp,Ga,mp,j1,Uo,ko,Qn,Iu,gp,Lu,Wa,Xa,yl,As,rn,$o,Du,qa,wc,Ec,Sc,Zo,_l,zu,vl,Uu,bl,Ml,wl,ku,Nu,Ko,Bu,Qr,xi,xe,Fi,El,Jo,ob,Vo,Rs,Sl,Tl,Al,je,ts,Rl,Cl,Ri,to,xt,eo,Hu,Vu,Gu,vn,or,Wu,Xu,qu,Pl,ar,Yu,$u,Sb,Zu,Il,Ll,Tc,Mp,wp,Ku,Ju,Dl,io,pf,Tb,mf,Ab,Rb,Cb,Pb,Ib,Lb,Db,ju,ke,lw,ee=wt(()=>{vg=0,pd=1,bg=2,zl=1,Mg=2,qn=3,ws=0,gi=1,mi=2,In=0,Hr=1,Es=2,md=3,gd=4,wg=5,Qs=100,Eg=101,Sg=102,Tg=103,Ag=104,Rg=200,Cg=201,Pg=202,Ig=203,Ac=204,Rc=205,Lg=206,Dg=207,zg=208,Ug=209,kg=210,Ng=211,Bg=212,Og=213,Fg=214,Cc=0,Pc=1,Ic=2,Xr=3,Lc=4,Dc=5,zc=6,Uc=7,Ul=0,Hg=1,Vg=2,Ms=0,Qu=1,tf=2,ef=3,ea=4,Gg=5,nf=6,sf=7,Sp=300,qr=301,Yr=302,kc=303,Nc=304,kl=306,Go=1e3,er=1001,Bc=1002,Zi=1003,Wg=1004,_a=1005,Cn=1006,qh=1007,ir=1008,Jn=1009,Tp=1010,Ap=1011,Wo=1012,rf=1013,nr=1014,Pn=1015,Ki=1016,of=1017,af=1018,$r=1020,Rp=35902,Cp=1021,Pp=1022,yn=1023,Ip=1024,Lp=1025,Vr=1026,Zr=1027,lf=1028,hf=1029,Dp=1030,cf=1031,uf=1033,Ka=33776,Ja=33777,ja=33778,Qa=33779,Oc=35840,Fc=35841,Hc=35842,Vc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,$c=37810,Zc=37811,Kc=37812,Jc=37813,jc=37814,Qc=37815,tu=37816,eu=37817,iu=37818,nu=37819,su=37820,ru=37821,tl=36492,ou=36494,au=36495,zp=36283,lu=36284,hu=36285,cu=36286,el=2300,uu=2301,Yh=2302,xd=2400,yd=2401,_d=2402,Xg=3200,qg=3201,Nl=0,Yg=1,vs="",si="srgb",no="srgb-linear",Bl="linear",ge="srgb",vr=7680,vd=519,$g=512,Zg=513,Kg=514,Up=515,Jg=516,jg=517,Qg=518,tx=519,fu=35044,bd="300 es",$n=2e3,il=2001,Ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},Ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=Math.PI/180,du=180/Math.PI;it=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_i(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class r{constructor(t,e,i,n,s,o,a,l,h){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,h)}set(t,e,i,n,s,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=a,c[3]=e,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=n[0],m=n[3],p=n[6],y=n[1],v=n[4],_=n[7],C=n[2],E=n[5],T=n[8];return s[0]=o*x+a*y+l*C,s[3]=o*m+a*v+l*E,s[6]=o*p+a*_+l*T,s[1]=h*x+c*y+u*C,s[4]=h*m+c*v+u*E,s[7]=h*p+c*_+u*T,s[2]=d*x+f*y+g*C,s[5]=d*m+f*v+g*E,s[8]=d*p+f*_+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-i*s*c+i*a*l+n*s*h-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*s,f=h*s-o*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*h-c*i)*x,t[2]=(a*i-n*o)*x,t[3]=d*x,t[4]=(c*e-n*l)*x,t[5]=(n*s-a*e)*x,t[6]=f*x,t[7]=(i*l-h*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-n*h,n*l,-n*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kh.makeScale(t,e)),this}rotate(t){return this.premultiply(Kh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kh=new Yt;Md={};se={enabled:!0,workingColorSpace:no,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(r.r=Kn(r.r),r.g=Kn(r.g),r.b=Kn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(r.r=Gr(r.r),r.g=Gr(r.g),r.b=Gr(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vs?Bl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};wd=[.64,.33,.3,.6,.15,.06],Ed=[.2126,.7152,.0722],Sd=[.3127,.329],Td=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[no]:{primaries:wd,whitePoint:Sd,transfer:Bl,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:Ed,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:wd,whitePoint:Sd,transfer:ge,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:Ed,outputColorSpaceConfig:{drawingBufferColorSpace:si}}});pu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{br===void 0&&(br=nl("canvas")),br.width=t.width,br.height=t.height;let i=br.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=br}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Kn(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Kn(e[i]/255)*255):e[i]=Kn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ox=0,sl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(Jh(n[o].image)):s.push(Jh(n[o]))}else s=Jh(n);i.url=s}return e||(t.images[this.uuid]=i),i}};ax=0,Oi=class r extends Ss{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=er,n=er,s=Cn,o=ir,a=yn,l=Jn,h=r.DEFAULT_ANISOTROPY,c=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Zn(),this.name="",this.source=new sl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Go:t.x=t.x-Math.floor(t.x);break;case er:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Go:t.y=t.y-Math.floor(t.y);break;case er:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oi.DEFAULT_IMAGE=null;Oi.DEFAULT_MAPPING=Sp;Oi.DEFAULT_ANISOTROPY=1;Ye=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,_=(f+1)/2,C=(p+1)/2,E=(c+d)/4,T=(u+x)/4,R=(g+m)/4;return v>_&&v>C?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=E/i,s=T/i):_>C?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=E/n,s=R/n):C<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(C),i=T/s,n=R/s),this.set(i,n,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-c)/y,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mu=class extends Ss{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Oi(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new sl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends mu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},rl=class extends Oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Zi,this.minFilter=Zi,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},gu=class extends Oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Zi,this.minFilter=Zi,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Je=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||h!==f||c!==g){let m=1-a,p=l*d+h*f+c*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),E=Math.atan2(C,p*y);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let _=a*y;if(l=l*m+d*_,h=h*m+f*_,c=c*m+g*_,u=u*m+x*_,m===1-a){let C=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=C,h*=C,c*=C,u*=C}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+c*u+l*f-h*d,t[e+1]=l*g+c*d+h*u-a*f,t[e+2]=h*g+c*f+a*d-l*u,t[e+3]=c*g-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(n/2),u=a(s/2),d=l(i/2),f=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-h)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-h)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(s+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_i(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+o*a+n*h-s*l,this._y=n*c+o*l+s*a-i*h,this._z=s*c+o*h+i*l-n*a,this._w=o*c-i*a-n*l-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*n-a*i),c=2*(a*e-s*n),u=2*(s*i-o*e);return this.x=e+l*h+o*u-a*c,this.y=i+l*c+a*h-s*u,this.z=n+l*u+s*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jh.copy(this).projectOnVector(t),this.sub(jh)}reflect(t){return this.sub(jh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_i(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jh=new A,Rd=new Je,jn=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mn):mn.fromBufferAttribute(s,o),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ro),ba.subVectors(this.max,Ro),Mr.subVectors(t.a,Ro),wr.subVectors(t.b,Ro),Er.subVectors(t.c,Ro),ps.subVectors(wr,Mr),ms.subVectors(Er,wr),qs.subVectors(Mr,Er);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-qs.z,qs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,qs.z,0,-qs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-qs.y,qs.x,0];return!Qh(e,Mr,wr,Er,ba)||(e=[1,0,0,0,1,0,0,0,1],!Qh(e,Mr,wr,Er,ba))?!1:(Ma.crossVectors(ps,ms),e=[Ma.x,Ma.y,Ma.z],Qh(e,Mr,wr,Er,ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hn=[new A,new A,new A,new A,new A,new A,new A,new A],mn=new A,va=new jn,Mr=new A,wr=new A,Er=new A,ps=new A,ms=new A,qs=new A,Ro=new A,ba=new A,Ma=new A,Ys=new A;lx=new jn,Co=new A,tc=new A,Ts=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):lx.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Co.subVectors(t,this.center);let e=Co.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Co,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Co.copy(t.center).add(tc)),this.expandByPoint(Co.copy(t.center).sub(tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new A,ec=new A,wa=new A,gs=new A,ic=new A,Ea=new A,nc=new A,ol=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ec.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),gs.copy(this.origin).sub(ec);let s=t.distanceTo(e)*.5,o=-this.direction.dot(wa),a=gs.dot(this.direction),l=-gs.dot(wa),h=gs.lengthSq(),c=Math.abs(1-o*o),u,d,f,g;if(c>0)if(u=o*l-a,d=o*a-l,g=s*c,u>=0)if(d>=-g)if(d<=g){let x=1/c;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+h):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+h);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ec).addScaledVector(wa,d),f}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);let i=Vn.dot(this.direction),n=Vn.dot(Vn)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),c>=0?(s=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(s=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,i,n,s){ic.subVectors(e,t),Ea.subVectors(i,t),nc.crossVectors(ic,Ea);let o=this.direction.dot(nc),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gs.subVectors(this.origin,t);let l=a*this.direction.dot(Ea.crossVectors(gs,Ea));if(l<0)return null;let h=a*this.direction.dot(ic.cross(gs));if(h<0||l+h>o)return null;let c=-a*gs.dot(nc);return c<0?null:this.at(c/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class r{constructor(t,e,i,n,s,o,a,l,h,c,u,d,f,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,h,c,u,d,f,g,x,m)}set(t,e,i,n,s,o,a,l,h,c,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Sr.setFromMatrixColumn(t,0).length(),s=1/Sr.setFromMatrixColumn(t,1).length(),o=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*c,f=o*u,g=a*c,x=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+g*h,e[5]=d-x*h,e[9]=-a*l,e[2]=x-d*h,e[6]=g+f*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,g=h*c,x=h*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,g=h*c,x=h*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*c,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*u,g=a*c,x=a*u;e[0]=l*c,e[4]=g*h-f,e[8]=d*h+x,e[1]=l*u,e[5]=x*h+d,e[9]=f*h-g,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*h,g=a*l,x=a*h;e[0]=l*c,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*h,g=a*l,x=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+x,e[5]=o*c,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hx,t,cx)}lookAt(t,e,i){let n=this.elements;return Yi.subVectors(t,e),Yi.lengthSq()===0&&(Yi.z=1),Yi.normalize(),xs.crossVectors(i,Yi),xs.lengthSq()===0&&(Math.abs(i.z)===1?Yi.x+=1e-4:Yi.z+=1e-4,Yi.normalize(),xs.crossVectors(i,Yi)),xs.normalize(),Sa.crossVectors(Yi,xs),n[0]=xs.x,n[4]=Sa.x,n[8]=Yi.x,n[1]=xs.y,n[5]=Sa.y,n[9]=Yi.y,n[2]=xs.z,n[6]=Sa.z,n[10]=Yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],v=i[7],_=i[11],C=i[15],E=n[0],T=n[4],R=n[8],M=n[12],b=n[1],I=n[5],L=n[9],D=n[13],U=n[2],H=n[6],O=n[10],$=n[14],F=n[3],st=n[7],ct=n[11],Et=n[15];return s[0]=o*E+a*b+l*U+h*F,s[4]=o*T+a*I+l*H+h*st,s[8]=o*R+a*L+l*O+h*ct,s[12]=o*M+a*D+l*$+h*Et,s[1]=c*E+u*b+d*U+f*F,s[5]=c*T+u*I+d*H+f*st,s[9]=c*R+u*L+d*O+f*ct,s[13]=c*M+u*D+d*$+f*Et,s[2]=g*E+x*b+m*U+p*F,s[6]=g*T+x*I+m*H+p*st,s[10]=g*R+x*L+m*O+p*ct,s[14]=g*M+x*D+m*$+p*Et,s[3]=y*E+v*b+_*U+C*F,s[7]=y*T+v*I+_*H+C*st,s[11]=y*R+v*L+_*O+C*ct,s[15]=y*M+v*D+_*$+C*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-n*h*u-s*a*d+i*h*d+n*a*f-i*l*f)+x*(+e*l*f-e*h*d+s*o*d-n*o*f+n*h*c-s*l*c)+m*(+e*h*u-e*a*f-s*o*u+i*o*f+s*a*c-i*h*c)+p*(-n*a*c-e*l*u+e*a*d+n*o*u-i*o*d+i*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*h-x*d*h+x*l*f-a*m*f-u*l*p+a*d*p,v=g*d*h-c*m*h-g*l*f+o*m*f+c*l*p-o*d*p,_=c*x*h-g*u*h+g*a*f-o*x*f-c*a*p+o*u*p,C=g*u*l-c*x*l-g*a*d+o*x*d+c*a*m-o*u*m,E=e*y+i*v+n*_+s*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=y*T,t[1]=(x*d*s-u*m*s-x*n*f+i*m*f+u*n*p-i*d*p)*T,t[2]=(a*m*s-x*l*s+x*n*h-i*m*h-a*n*p+i*l*p)*T,t[3]=(u*l*s-a*d*s-u*n*h+i*d*h+a*n*f-i*l*f)*T,t[4]=v*T,t[5]=(c*m*s-g*d*s+g*n*f-e*m*f-c*n*p+e*d*p)*T,t[6]=(g*l*s-o*m*s-g*n*h+e*m*h+o*n*p-e*l*p)*T,t[7]=(o*d*s-c*l*s+c*n*h-e*d*h-o*n*f+e*l*f)*T,t[8]=_*T,t[9]=(g*u*s-c*x*s-g*i*f+e*x*f+c*i*p-e*u*p)*T,t[10]=(o*x*s-g*a*s+g*i*h-e*x*h-o*i*p+e*a*p)*T,t[11]=(c*a*s-o*u*s-c*i*h+e*u*h+o*i*f-e*a*f)*T,t[12]=C*T,t[13]=(c*x*n-g*u*n+g*i*d-e*x*d-c*i*m+e*u*m)*T,t[14]=(g*a*n-o*x*n-g*i*l+e*x*l+o*i*m-e*a*m)*T,t[15]=(o*u*n-c*a*n+c*i*l-e*u*l-o*i*d+e*a*d)*T,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,h=s*o,c=s*a;return this.set(h*o+i,h*a-n*l,h*l+n*a,0,h*a+n*l,c*a+i,c*l-n*o,0,h*l-n*a,c*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,h=s+s,c=o+o,u=a+a,d=s*h,f=s*c,g=s*u,x=o*c,m=o*u,p=a*u,y=l*h,v=l*c,_=l*u,C=i.x,E=i.y,T=i.z;return n[0]=(1-(x+p))*C,n[1]=(f+_)*C,n[2]=(g-v)*C,n[3]=0,n[4]=(f-_)*E,n[5]=(1-(d+p))*E,n[6]=(m+y)*E,n[7]=0,n[8]=(g+v)*T,n[9]=(m-y)*T,n[10]=(1-(d+x))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Sr.set(n[0],n[1],n[2]).length(),o=Sr.set(n[4],n[5],n[6]).length(),a=Sr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],gn.copy(this);let h=1/s,c=1/o,u=1/a;return gn.elements[0]*=h,gn.elements[1]*=h,gn.elements[2]*=h,gn.elements[4]*=c,gn.elements[5]*=c,gn.elements[6]*=c,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,e.setFromRotationMatrix(gn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,n,s,o,a=$n){let l=this.elements,h=2*s/(e-t),c=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),f,g;if(a===$n)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===il)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=$n){let l=this.elements,h=1/(e-t),c=1/(i-n),u=1/(o-s),d=(e+t)*h,f=(i+n)*c,g,x;if(a===$n)g=(o+s)*u,x=-2*u;else if(a===il)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Sr=new A,gn=new he,hx=new A(0,0,0),cx=new A(1,1,1),xs=new A,Sa=new A,Yi=new A,Cd=new he,Pd=new Je,$e=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(_i(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-_i(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(_i(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_i(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(_i(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_i(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$e.DEFAULT_ORDER="XYZ";al=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ux=0,Id=new A,Tr=new Je,Gn=new he,Ta=new A,Po=new A,fx=new A,dx=new Je,Ld=new A(1,0,0),Dd=new A(0,1,0),zd=new A(0,0,1),Ud={type:"added"},px={type:"removed"},Ar={type:"childadded",child:null},sc={type:"childremoved",child:null},ai=class r extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new A,e=new $e,i=new Je,n=new A(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new he},normalMatrix:{value:new Yt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(Ld,t)}rotateY(t){return this.rotateOnAxis(Dd,t)}rotateZ(t){return this.rotateOnAxis(zd,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ld,t)}translateY(t){return this.translateOnAxis(Dd,t)}translateZ(t){return this.translateOnAxis(zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ta.copy(t):Ta.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Po,Ta,this.up):Gn.lookAt(Ta,Po,this.up),this.quaternion.setFromRotationMatrix(Gn),n&&(Gn.extractRotation(n.matrixWorld),Tr.setFromRotationMatrix(Gn),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ud),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(px),sc.child=t,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ud),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,fx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};ai.DEFAULT_UP=new A(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;xn=new A,Wn=new A,rc=new A,Xn=new A,Rr=new A,Cr=new A,kd=new A,oc=new A,ac=new A,lc=new A,hc=new Ye,cc=new Ye,uc=new Ye,bs=class r{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),xn.subVectors(t,e),n.cross(xn);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){xn.subVectors(n,e),Wn.subVectors(i,e),rc.subVectors(t,e);let o=xn.dot(xn),a=xn.dot(Wn),l=xn.dot(rc),h=Wn.dot(Wn),c=Wn.dot(rc),u=o*h-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,g=(o*c-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return hc.setScalar(0),cc.setScalar(0),uc.setScalar(0),hc.fromBufferAttribute(t,e),cc.fromBufferAttribute(t,i),uc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(hc,s.x),o.addScaledVector(cc,s.y),o.addScaledVector(uc,s.z),o}static isFrontFacing(t,e,i,n){return xn.subVectors(i,e),Wn.subVectors(t,e),xn.cross(Wn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),xn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;Rr.subVectors(n,i),Cr.subVectors(s,i),oc.subVectors(t,i);let l=Rr.dot(oc),h=Cr.dot(oc);if(l<=0&&h<=0)return e.copy(i);ac.subVectors(t,n);let c=Rr.dot(ac),u=Cr.dot(ac);if(c>=0&&u<=c)return e.copy(n);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(Rr,o);lc.subVectors(t,s);let f=Rr.dot(lc),g=Cr.dot(lc);if(g>=0&&f<=g)return e.copy(s);let x=f*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(i).addScaledVector(Cr,a);let m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return kd.subVectors(s,n),a=(u-c)/(u-c+(f-g)),e.copy(n).addScaledVector(kd,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(Rr,o).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Aa={h:0,s:0,l:0};lt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=se.workingColorSpace){if(t=ex(t,1),e=_i(e,0,1),i=_i(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=fc(o,s,t+1/3),this.g=fc(o,s,t),this.b=fc(o,s,t-1/3)}return se.toWorkingColorSpace(this,n),this}setStyle(t,e=si){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let i=Np[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return se.fromWorkingColorSpace(Ai.copy(this),t),Math.round(_i(Ai.r*255,0,255))*65536+Math.round(_i(Ai.g*255,0,255))*256+Math.round(_i(Ai.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ai.copy(this),e);let i=Ai.r,n=Ai.g,s=Ai.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ai.copy(this),e),t.r=Ai.r,t.g=Ai.g,t.b=Ai.b,t}getStyle(t=si){se.fromWorkingColorSpace(Ai.copy(this),t);let e=Ai.r,i=Ai.g,n=Ai.b;return t!==si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(Aa);let i=Zh(ys.h,Aa.h,e),n=Zh(ys.s,Aa.s,e),s=Zh(ys.l,Aa.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ai=new lt;lt.NAMES=Np;mx=0,_n=class extends Ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Zn(),this.name="",this.blending=Hr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Rc,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(i.blending=this.blending),this.side!==ws&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ac&&(i.blendSrc=this.blendSrc),this.blendDst!==Rc&&(i.blendDst=this.blendDst),this.blendEquation!==Qs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yt=class extends _n{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ni=new A,Ra=new it,Ee=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fu,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix3(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Rn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fu&&(t.usage=this.usage),t}},ll=class extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}},hl=class extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Ot=class extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},gx=0,sn=new he,dc=new ai,Pr=new A,$i=new jn,Io=new jn,pi=new A,be=class r extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kp(t)?hl:ll)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Yt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,i){return sn.makeTranslation(t,e,i),this.applyMatrix4(sn),this}scale(t,e,i){return sn.makeScale(t,e,i),this.applyMatrix4(sn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(i,3))}else{for(let i=0,n=e.count;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];$i.setFromBufferAttribute(s),this.morphTargetsRelative?(pi.addVectors(this.boundingBox.min,$i.min),this.boundingBox.expandByPoint(pi),pi.addVectors(this.boundingBox.max,$i.max),this.boundingBox.expandByPoint(pi)):(this.boundingBox.expandByPoint($i.min),this.boundingBox.expandByPoint($i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if($i.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Io.setFromBufferAttribute(a),this.morphTargetsRelative?(pi.addVectors($i.min,Io.min),$i.expandByPoint(pi),pi.addVectors($i.max,Io.max),$i.expandByPoint(pi)):($i.expandByPoint(Io.min),$i.expandByPoint(Io.max))}$i.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)pi.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(pi));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)pi.fromBufferAttribute(a,h),l&&(Pr.fromBufferAttribute(t,h),pi.add(Pr)),n=Math.max(n,i.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new A,l[R]=new A;let h=new A,c=new A,u=new A,d=new it,f=new it,g=new it,x=new A,m=new A;function p(R,M,b){h.fromBufferAttribute(i,R),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),c.sub(h),u.sub(h),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(I),a[R].add(x),a[M].add(x),a[b].add(x),l[R].add(m),l[M].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,M=y.length;R<M;++R){let b=y[R],I=b.start,L=b.count;for(let D=I,U=I+L;D<U;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new A,_=new A,C=new A,E=new A;function T(R){C.fromBufferAttribute(n,R),E.copy(C);let M=a[R];v.copy(M),v.sub(C.multiplyScalar(C.dot(M))).normalize(),_.crossVectors(E,M);let I=_.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,M=y.length;R<M;++R){let b=y[R],I=b.start,L=b.count;for(let D=I,U=I+L;D<U;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new A,s=new A,o=new A,a=new A,l=new A,h=new A,c=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),c.subVectors(o,s),u.subVectors(n,s),c.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),a.add(c),l.add(c),h.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,s),u.subVectors(n,s),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let p=0;p<c;p++)d[g++]=h[f++]}return new Ee(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],h=t(l,i);e.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let l=[],h=s[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(n[l]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(e))}let s=t.morphAttributes;for(let h in s){let c=[],u=s[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nd=new he,$s=new ol,Ca=new Ts,Bd=new A,Pa=new A,Ia=new A,La=new A,pc=new A,Da=new A,Od=new A,za=new A,tt=class extends ai{constructor(t=new be,e=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(s&&a){Da.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let c=a[l],u=s[l];c!==0&&(pc.fromBufferAttribute(u,t),o?Da.addScaledVector(pc,c):Da.addScaledVector(pc.sub(e),c))}e.add(Da)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(s),$s.copy(t.ray).recast(t.near),!(Ca.containsPoint($s.origin)===!1&&($s.intersectSphere(Ca,Bd)===null||$s.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Nd.copy(s).invert(),$s.copy(t.ray).applyMatrix4(Nd),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,C=v;_<C;_+=3){let E=a.getX(_),T=a.getX(_+1),R=a.getX(_+2);n=Ua(this,p,t,i,h,c,u,E,T,R),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);n=Ua(this,o,t,i,h,c,u,y,v,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,C=v;_<C;_+=3){let E=_,T=_+1,R=_+2;n=Ua(this,p,t,i,h,c,u,E,T,R),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;n=Ua(this,o,t,i,h,c,u,y,v,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};gt=class r extends be{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(u,2));function g(x,m,p,y,v,_,C,E,T,R,M){let b=_/T,I=C/R,L=_/2,D=C/2,U=E/2,H=T+1,O=R+1,$=0,F=0,st=new A;for(let ct=0;ct<O;ct++){let Et=ct*I-D;for(let Zt=0;Zt<H;Zt++){let _t=Zt*b-L;st[x]=_t*y,st[m]=Et*v,st[p]=U,h.push(st.x,st.y,st.z),st[x]=0,st[m]=0,st[p]=E>0?1:-1,c.push(st.x,st.y,st.z),u.push(Zt/T),u.push(1-ct/R),$+=1}}for(let ct=0;ct<R;ct++)for(let Et=0;Et<T;Et++){let Zt=d+Et+H*ct,_t=d+Et+H*(ct+1),q=d+(Et+1)+H*(ct+1),Q=d+(Et+1)+H*ct;l.push(Zt,_t,Q),l.push(_t,q,Q),F+=6}a.addGroup(f,F,M),f+=F,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Cs={clone:Kr,merge:Di},_x=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends _n{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_x,this.fragmentShader=vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kr(t.uniforms),this.uniformsGroups=yx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},cl=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new A,Fd=new it,Hd=new it,zi=class extends cl{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=du*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($h*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return du*2*Math.atan(Math.tan($h*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,Fd,Hd),e.subVectors(Hd,Fd)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($h*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/h,n*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ir=-90,Lr=1,xu=class extends ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new zi(Ir,Lr,t,e);n.layers=this.layers,this.add(n);let s=new zi(Ir,Lr,t,e);s.layers=this.layers,this.add(s);let o=new zi(Ir,Lr,t,e);o.layers=this.layers,this.add(o);let a=new zi(Ir,Lr,t,e);a.layers=this.layers,this.add(a);let l=new zi(Ir,Lr,t,e);l.layers=this.layers,this.add(l);let h=new zi(Ir,Lr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(let h of e)this.remove(h);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ul=class extends Oi{constructor(t,e,i,n,s,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:qr,super(t,e,i,n,s,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yu=class extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ul(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new gt(5,5,5),s=new Ve({name:"CubemapFromEquirect",uniforms:Kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gi,blending:In});s.uniforms.tEquirect.value=e;let o=new tt(n,s),a=e.minFilter;return e.minFilter===ir&&(e.minFilter=Cn),new xu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},mc=new A,bx=new A,Mx=new Yt,Yn=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=mc.subVectors(i,e).cross(bx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(mc),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Mx.getNormalMatrix(t),n=this.coplanarPoint(mc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zs=new Ts,ka=new A,Xo=class{constructor(t=new Yn,e=new Yn,i=new Yn,n=new Yn,s=new Yn,o=new Yn){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n){let i=this.planes,n=t.elements,s=n[0],o=n[1],a=n[2],l=n[3],h=n[4],c=n[5],u=n[6],d=n[7],f=n[8],g=n[9],x=n[10],m=n[11],p=n[12],y=n[13],v=n[14],_=n[15];if(i[0].setComponents(l-s,d-h,m-f,_-p).normalize(),i[1].setComponents(l+s,d+h,m+f,_+p).normalize(),i[2].setComponents(l+o,d+c,m+g,_+y).normalize(),i[3].setComponents(l-o,d-c,m-g,_-y).normalize(),i[4].setComponents(l-a,d-u,m-x,_-v).normalize(),e===$n)i[5].setComponents(l+a,d+u,m+x,_+v).normalize();else if(e===il)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){return Zs.center.set(0,0,0),Zs.radius=.7071067811865476,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ka.x=n.normal.x>0?t.max.x:t.min.x,ka.y=n.normal.y>0?t.max.y:t.min.y,ka.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};te=class r extends be{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),h=a+1,c=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let y=p*d-o;for(let v=0;v<h;v++){let _=v*u-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+h*p,_=y+h*(p+1),C=y+1+h*(p+1),E=y+1+h*p;f.push(v,_,E),f.push(_,C,E)}this.setIndex(f),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sx=`#ifdef USE_ALPHAHASH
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
#endif`,Tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Px=`#ifdef USE_AOMAP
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
#endif`,Ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lx=`#ifdef USE_BATCHING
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
#endif`,Dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nx=`#ifdef USE_IRIDESCENCE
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
#endif`,Bx=`#ifdef USE_BUMPMAP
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yx=`#define PI 3.141592653589793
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
} // validated`,$x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zx=`vec3 transformedNormal = objectNormal;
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
#endif`,Kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ty="gl_FragColor = linearToOutputTexel( gl_FragColor );",ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iy=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ly=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uy=`#ifdef USE_GRADIENTMAP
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
}`,fy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,my=`uniform bool receiveShadow;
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
#endif`,gy=`#ifdef USE_ENVMAP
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
#endif`,xy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,by=`PhysicalMaterial material;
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
#endif`,My=`struct PhysicalMaterial {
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
}`,wy=`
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ty=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ay=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ry=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dy=`#if defined( USE_POINTS_UV )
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
#endif`,zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ky=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ny=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,By=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oy=`#ifdef USE_MORPHTARGETS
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
#endif`,Fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qy=`#ifdef USE_NORMALMAP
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
#endif`,Yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,h_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,u_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,d_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,P_=`#if DEPTH_PACKING == 3200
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
}`,I_=`#define DISTANCE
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
}`,L_=`#define DISTANCE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,k_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,B_=`uniform vec3 diffuse;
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
}`,O_=`#define LAMBERT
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
}`,F_=`#define LAMBERT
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
}`,H_=`#define MATCAP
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
}`,V_=`#define MATCAP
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
}`,G_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,X_=`#define PHONG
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
}`,q_=`#define PHONG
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
}`,Y_=`#define STANDARD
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
}`,$_=`#define STANDARD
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
}`,Z_=`#define TOON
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
}`,K_=`#define TOON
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
}`,J_=`uniform float size;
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
}`,j_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Ex,alphahash_pars_fragment:Sx,alphamap_fragment:Tx,alphamap_pars_fragment:Ax,alphatest_fragment:Rx,alphatest_pars_fragment:Cx,aomap_fragment:Px,aomap_pars_fragment:Ix,batching_pars_vertex:Lx,batching_vertex:Dx,begin_vertex:zx,beginnormal_vertex:Ux,bsdfs:kx,iridescence_fragment:Nx,bumpmap_pars_fragment:Bx,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Hx,clipping_planes_vertex:Vx,color_fragment:Gx,color_pars_fragment:Wx,color_pars_vertex:Xx,color_vertex:qx,common:Yx,cube_uv_reflection_fragment:$x,defaultnormal_vertex:Zx,displacementmap_pars_vertex:Kx,displacementmap_vertex:Jx,emissivemap_fragment:jx,emissivemap_pars_fragment:Qx,colorspace_fragment:ty,colorspace_pars_fragment:ey,envmap_fragment:iy,envmap_common_pars_fragment:ny,envmap_pars_fragment:sy,envmap_pars_vertex:ry,envmap_physical_pars_fragment:gy,envmap_vertex:oy,fog_vertex:ay,fog_pars_vertex:ly,fog_fragment:hy,fog_pars_fragment:cy,gradientmap_pars_fragment:uy,lightmap_pars_fragment:fy,lights_lambert_fragment:dy,lights_lambert_pars_fragment:py,lights_pars_begin:my,lights_toon_fragment:xy,lights_toon_pars_fragment:yy,lights_phong_fragment:_y,lights_phong_pars_fragment:vy,lights_physical_fragment:by,lights_physical_pars_fragment:My,lights_fragment_begin:wy,lights_fragment_maps:Ey,lights_fragment_end:Sy,logdepthbuf_fragment:Ty,logdepthbuf_pars_fragment:Ay,logdepthbuf_pars_vertex:Ry,logdepthbuf_vertex:Cy,map_fragment:Py,map_pars_fragment:Iy,map_particle_fragment:Ly,map_particle_pars_fragment:Dy,metalnessmap_fragment:zy,metalnessmap_pars_fragment:Uy,morphinstance_vertex:ky,morphcolor_vertex:Ny,morphnormal_vertex:By,morphtarget_pars_vertex:Oy,morphtarget_vertex:Fy,normal_fragment_begin:Hy,normal_fragment_maps:Vy,normal_pars_fragment:Gy,normal_pars_vertex:Wy,normal_vertex:Xy,normalmap_pars_fragment:qy,clearcoat_normal_fragment_begin:Yy,clearcoat_normal_fragment_maps:$y,clearcoat_pars_fragment:Zy,iridescence_pars_fragment:Ky,opaque_fragment:Jy,packing:jy,premultiplied_alpha_fragment:Qy,project_vertex:t_,dithering_fragment:e_,dithering_pars_fragment:i_,roughnessmap_fragment:n_,roughnessmap_pars_fragment:s_,shadowmap_pars_fragment:r_,shadowmap_pars_vertex:o_,shadowmap_vertex:a_,shadowmask_pars_fragment:l_,skinbase_vertex:h_,skinning_pars_vertex:c_,skinning_vertex:u_,skinnormal_vertex:f_,specularmap_fragment:d_,specularmap_pars_fragment:p_,tonemapping_fragment:m_,tonemapping_pars_fragment:g_,transmission_fragment:x_,transmission_pars_fragment:y_,uv_pars_fragment:__,uv_pars_vertex:v_,uv_vertex:b_,worldpos_vertex:M_,background_vert:w_,background_frag:E_,backgroundCube_vert:S_,backgroundCube_frag:T_,cube_vert:A_,cube_frag:R_,depth_vert:C_,depth_frag:P_,distanceRGBA_vert:I_,distanceRGBA_frag:L_,equirect_vert:D_,equirect_frag:z_,linedashed_vert:U_,linedashed_frag:k_,meshbasic_vert:N_,meshbasic_frag:B_,meshlambert_vert:O_,meshlambert_frag:F_,meshmatcap_vert:H_,meshmatcap_frag:V_,meshnormal_vert:G_,meshnormal_frag:W_,meshphong_vert:X_,meshphong_frag:q_,meshphysical_vert:Y_,meshphysical_frag:$_,meshtoon_vert:Z_,meshtoon_frag:K_,points_vert:J_,points_frag:j_,shadow_vert:Q_,shadow_frag:tv,sprite_vert:ev,sprite_frag:iv},at={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},An={basic:{uniforms:Di([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Di([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new lt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Di([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Di([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Di([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new lt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Di([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Di([at.points,at.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Di([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Di([at.common,at.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Di([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Di([at.sprite,at.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Di([at.common,at.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Di([at.lights,at.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};An.physical={uniforms:Di([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};Na={r:0,b:0,g:0},Ks=new $e,nv=new he;Jr=class extends cl{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Or=4,Vd=[.125,.215,.35,.446,.526,.582],tr=20,gc=new Jr,Gd=new lt,xc=null,yc=0,_c=0,vc=!1,js=(1+Math.sqrt(5))/2,Dr=1/js,Wd=[new A(-js,Dr,0),new A(js,Dr,0),new A(-Dr,0,js),new A(Dr,0,js),new A(0,js,-Dr),new A(0,js,Dr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],fl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){xc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xc,yc,_c),this._renderer.xr.enabled=vc,t.scissorTest=!1,Ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qr||t.mapping===Yr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Ki,format:yn,colorSpace:no,depthBuffer:!1},n=Xd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xd(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cv(s)),this._blurMaterial=uv(s,t,e)}return n}_compileMaterial(t){let e=new tt(this._lodPlanes[0],t);this._renderer.compile(e,gc)}_sceneToCubeUV(t,e,i,n){let a=new zi(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Gd),c.toneMapping=Ms,c.autoClear=!1;let f=new yt({name:"PMREM.Background",side:gi,depthWrite:!1,depthTest:!1}),g=new tt(new gt,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Gd),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));let v=this._cubeSize;Ba(n,y*v,p>2?v:0,v,v),c.setRenderTarget(n),x&&c.render(g,a),c.render(t,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===qr||t.mapping===Yr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qd());let s=n?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Ba(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,gc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wd[(n-s-1)%Wd.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,n,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new tt(this._lodPlanes[n],h),d=h.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*tr-1),x=s/g,m=isFinite(s)?1+Math.floor(c*x):tr;m>tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${tr}`);let p=[],y=0;for(let T=0;T<tr;++T){let R=T/x,M=Math.exp(-R*R/2);p.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let _=this._sizeLods[n],C=3*_*(n>v-Or?n-v+Or:0),E=4*(this._cubeSize-_);Ba(e,C,E,3*_,2*_),l.setRenderTarget(e),l.render(u,gc)}};dl=class extends Oi{constructor(t,e,i,n,s,o,a,l,h,c=Vr){if(c!==Vr&&c!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Vr&&(i=nr),i===void 0&&c===Zr&&(i=$r),super(null,n,s,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Zi,this.minFilter=l!==void 0?l:Zi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fp=new Oi,$d=new dl(1,1),Hp=new rl,Vp=new gu,Gp=new ul,Zd=[],Kd=[],Jd=new Float32Array(16),jd=new Float32Array(9),Qd=new Float32Array(4);_u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bv(e.type)}},vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s1(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},bc=/(\w+)(\])?(\[|\.)?/g;Wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);r1(s,o,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};o1=37297,a1=0;ip=new Yt;Oa=new A;g1=/^[ \t]*#include +<([\w\d./]+)>/gm;x1=new Map;_1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;A1=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Eu(t),e.set(t,i)),i}},Eu=class{constructor(t){this.id=A1++,this.code=t,this.usedTimes=0}};z1=0;Su=class extends _n{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tu=class extends _n{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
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
}`;H1={[Cc]:Pc,[Ic]:zc,[Lc]:Uc,[Xr]:Dc,[Pc]:Cc,[zc]:Ic,[Uc]:Lc,[Dc]:Xr};Au=class extends zi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Wt=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},q1={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q1)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Wt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new Oi,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ve({vertexShader:Y1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tt(new te(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends Ss{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null,x=new Ru,m=e.getContextAttributes(),p=null,y=null,v=[],_=[],C=new it,E=null,T=new zi;T.viewport=new Ye;let R=new zi;R.viewport=new Ye;let M=[T,R],b=new Au,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=v[q];return Q===void 0&&(Q=new Oo,v[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=v[q];return Q===void 0&&(Q=new Oo,v[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=v[q];return Q===void 0&&(Q=new Oo,v[q]=Q),Q.getHandSpace()};function D(q){let Q=_.indexOf(q.inputSource);if(Q===-1)return;let ft=v[Q];ft!==void 0&&(ft.update(q.inputSource,q.frame,h||o),ft.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){n.removeEventListener("select",D),n.removeEventListener("selectstart",D),n.removeEventListener("selectend",D),n.removeEventListener("squeeze",D),n.removeEventListener("squeezestart",D),n.removeEventListener("squeezeend",D),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",H);for(let q=0;q<v.length;q++){let Q=_[q];Q!==null&&(_[q]=null,v[q].disconnect(Q))}I=null,L=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,y=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",D),n.addEventListener("selectstart",D),n.addEventListener("selectend",D),n.addEventListener("squeeze",D),n.addEventListener("squeezestart",D),n.addEventListener("squeezeend",D),n.addEventListener("end",U),n.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),n.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,Q),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new vi(f.framebufferWidth,f.framebufferHeight,{format:yn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,ft=null,ot=null;m.depth&&(ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?Zr:Vr,ft=m.stencil?$r:nr);let Dt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Dt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new vi(d.textureWidth,d.textureHeight,{format:yn,type:Jn,depthTexture:new dl(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await n.requestReferenceSpace(a),_t.setContext(n),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(q){for(let Q=0;Q<q.removed.length;Q++){let ft=q.removed[Q],ot=_.indexOf(ft);ot>=0&&(_[ot]=null,v[ot].disconnect(ft))}for(let Q=0;Q<q.added.length;Q++){let ft=q.added[Q],ot=_.indexOf(ft);if(ot===-1){for(let zt=0;zt<v.length;zt++)if(zt>=_.length){_.push(ft),ot=zt;break}else if(_[zt]===null){_[zt]=ft,ot=zt;break}if(ot===-1)break}let Dt=v[ot];Dt&&Dt.connect(ft)}}let O=new A,$=new A;function F(q,Q,ft){O.setFromMatrixPosition(Q.matrixWorld),$.setFromMatrixPosition(ft.matrixWorld);let ot=O.distanceTo($),Dt=Q.projectionMatrix.elements,zt=ft.projectionMatrix.elements,jt=Dt[14]/(Dt[10]-1),Re=Dt[14]/(Dt[10]+1),Qt=(Dt[9]+1)/Dt[5],Ue=(Dt[9]-1)/Dt[5],N=(Dt[8]-1)/Dt[0],Ii=(zt[8]+1)/zt[0],re=jt*N,oe=jt*Ii,kt=ot/(-N+Ii),Le=kt*-N;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Le),q.translateZ(kt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Dt[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ut=jt+kt,P=Re+kt,w=re-Le,V=oe+(ot-Le),K=Qt*Re/P*Ut,et=Ue*Re/P*Ut;q.projectionMatrix.makePerspective(w,V,K,et,Ut,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function st(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let Q=q.near,ft=q.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(ft=x.depthFar)),b.near=R.near=T.near=Q,b.far=R.far=T.far=ft,(I!==b.near||L!==b.far)&&(n.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,L=b.far),T.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,b.layers.mask=T.layers.mask|R.layers.mask;let ot=q.parent,Dt=b.cameras;st(b,ot);for(let zt=0;zt<Dt.length;zt++)st(Dt[zt],ot);Dt.length===2?F(b,T,R):b.projectionMatrix.copy(T.projectionMatrix),ct(q,b,ot)};function ct(q,Q,ft){ft===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(ft.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=du*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Et=null;function Zt(q,Q){if(c=Q.getViewerPose(h||o),g=Q,c!==null){let ft=c.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ot=!1;ft.length!==b.cameras.length&&(b.cameras.length=0,ot=!0);for(let zt=0;zt<ft.length;zt++){let jt=ft[zt],Re=null;if(f!==null)Re=f.getViewport(jt);else{let Ue=u.getViewSubImage(d,jt);Re=Ue.viewport,zt===0&&(t.setRenderTargetTextures(y,Ue.colorTexture,d.ignoreDepthValues?void 0:Ue.depthStencilTexture),t.setRenderTarget(y))}let Qt=M[zt];Qt===void 0&&(Qt=new zi,Qt.layers.enable(zt),Qt.viewport=new Ye,M[zt]=Qt),Qt.matrix.fromArray(jt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(jt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Re.x,Re.y,Re.width,Re.height),zt===0&&(b.matrix.copy(Qt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ot===!0&&b.cameras.push(Qt)}let Dt=n.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let zt=u.getDepthInformation(ft[0]);zt&&zt.isValid&&zt.texture&&x.init(t,zt,n.renderState)}}for(let ft=0;ft<v.length;ft++){let ot=_[ft],Dt=v[ft];ot!==null&&Dt!==void 0&&Dt.update(ot,Q,h||o)}Et&&Et(q,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let _t=new Op;_t.setAnimationLoop(Zt),this.setAnimationLoop=function(q){Et=q},this.dispose=function(){}}},Js=new $e,Z1=new he;pl=class{constructor(t={}){let{canvas:e=ix(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=si,this.toneMapping=Ms,this.toneMappingExposure=1;let _=this,C=!1,E=0,T=0,R=null,M=-1,b=null,I=new Ye,L=new Ye,D=null,U=new lt(0),H=0,O=e.width,$=e.height,F=1,st=null,ct=null,Et=new Ye(0,0,O,$),Zt=new Ye(0,0,O,$),_t=!1,q=new Xo,Q=!1,ft=!1,ot=new he,Dt=new he,zt=new A,jt=new Ye,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function Ue(){return R===null?F:1}let N=i;function Ii(S,k){return e.getContext(S,k)}try{let S={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),N===null){let k="webgl2";if(N=Ii(k,S),N===null)throw Ii(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let re,oe,kt,Le,Ut,P,w,V,K,et,Z,Rt,ut,vt,le,nt,bt,Nt,Ft,Mt,ae,Kt,Ce,z;function ht(){re=new dv(N),re.init(),Kt=new X1(N,re),oe=new av(N,re,t,Kt),kt=new V1(N,re),oe.reverseDepthBuffer&&d&&kt.buffers.depth.setReversed(!0),Le=new gv(N),Ut=new C1,P=new W1(N,re,kt,Ut,oe,Kt,Le),w=new hv(_),V=new fv(_),K=new wx(N),Ce=new rv(N,K),et=new pv(N,K,Le,Ce),Z=new yv(N,et,K,Le),Ft=new xv(N,oe,P),nt=new lv(Ut),Rt=new R1(_,w,V,re,oe,Ce,nt),ut=new K1(_,Ut),vt=new I1,le=new N1(re),Nt=new sv(_,w,V,kt,Z,f,l),bt=new F1(_,Z,oe),z=new J1(N,Le,oe,kt),Mt=new ov(N,re,Le),ae=new mv(N,re,Le),Le.programs=Rt.programs,_.capabilities=oe,_.extensions=re,_.properties=Ut,_.renderLists=vt,_.shadowMap=bt,_.state=kt,_.info=Le}ht();let Y=new Cu(_,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=re.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=re.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(S){S!==void 0&&(F=S,this.setSize(O,$,!1))},this.getSize=function(S){return S.set(O,$)},this.setSize=function(S,k,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=S,$=k,e.width=Math.floor(S*F),e.height=Math.floor(k*F),W===!0&&(e.style.width=S+"px",e.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(O*F,$*F).floor()},this.setDrawingBufferSize=function(S,k,W){O=S,$=k,F=W,e.width=Math.floor(S*W),e.height=Math.floor(k*W),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Et)},this.setViewport=function(S,k,W,X){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,k,W,X),kt.viewport(I.copy(Et).multiplyScalar(F).round())},this.getScissor=function(S){return S.copy(Zt)},this.setScissor=function(S,k,W,X){S.isVector4?Zt.set(S.x,S.y,S.z,S.w):Zt.set(S,k,W,X),kt.scissor(L.copy(Zt).multiplyScalar(F).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(S){kt.setScissorTest(_t=S)},this.setOpaqueSort=function(S){st=S},this.setTransparentSort=function(S){ct=S},this.getClearColor=function(S){return S.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(S=!0,k=!0,W=!0){let X=0;if(S){let B=!1;if(R!==null){let rt=R.texture.format;B=rt===uf||rt===cf||rt===hf}if(B){let rt=R.texture.type,pt=rt===Jn||rt===nr||rt===Wo||rt===$r||rt===of||rt===af,St=Nt.getClearColor(),Tt=Nt.getClearAlpha(),Ht=St.r,qt=St.g,At=St.b;pt?(g[0]=Ht,g[1]=qt,g[2]=At,g[3]=Tt,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Ht,x[1]=qt,x[2]=At,x[3]=Tt,N.clearBufferiv(N.COLOR,0,x))}else X|=N.COLOR_BUFFER_BIT}k&&(X|=N.DEPTH_BUFFER_BIT),W&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),vt.dispose(),le.dispose(),Ut.dispose(),w.dispose(),V.dispose(),Z.dispose(),Ce.dispose(),z.dispose(),Rt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",od),Y.removeEventListener("sessionend",ad),Xs.stop()};function J(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let S=Le.autoReset,k=bt.enabled,W=bt.autoUpdate,X=bt.needsUpdate,B=bt.type;ht(),Le.autoReset=S,bt.enabled=k,bt.autoUpdate=W,bt.needsUpdate=X,bt.type=B}function dt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xt(S){let k=S.target;k.removeEventListener("dispose",Xt),qe(k)}function qe(S){Si(S),Ut.remove(S)}function Si(S){let k=Ut.get(S).programs;k!==void 0&&(k.forEach(function(W){Rt.releaseProgram(W)}),S.isShaderMaterial&&Rt.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,W,X,B,rt){k===null&&(k=Re);let pt=B.isMesh&&B.matrixWorld.determinant()<0,St=pg(S,k,W,X,B);kt.setMaterial(X,pt);let Tt=W.index,Ht=1;if(X.wireframe===!0){if(Tt=et.getWireframeAttribute(W),Tt===void 0)return;Ht=2}let qt=W.drawRange,At=W.attributes.position,ce=qt.start*Ht,Pe=(qt.start+qt.count)*Ht;rt!==null&&(ce=Math.max(ce,rt.start*Ht),Pe=Math.min(Pe,(rt.start+rt.count)*Ht)),Tt!==null?(ce=Math.max(ce,0),Pe=Math.min(Pe,Tt.count)):At!=null&&(ce=Math.max(ce,0),Pe=Math.min(Pe,At.count));let De=Pe-ce;if(De<0||De===1/0)return;Ce.setup(B,X,St,W,Tt);let Bi,pe=Mt;if(Tt!==null&&(Bi=K.get(Tt),pe=ae,pe.setIndex(Bi)),B.isMesh)X.wireframe===!0?(kt.setLineWidth(X.wireframeLinewidth*Ue()),pe.setMode(N.LINES)):pe.setMode(N.TRIANGLES);else if(B.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),kt.setLineWidth(Ct*Ue()),B.isLineSegments?pe.setMode(N.LINES):B.isLineLoop?pe.setMode(N.LINE_LOOP):pe.setMode(N.LINE_STRIP)}else B.isPoints?pe.setMode(N.POINTS):B.isSprite&&pe.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)pe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))pe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ct=B._multiDrawStarts,Fn=B._multiDrawCounts,me=B._multiDrawCount,pn=Tt?K.get(Tt).bytesPerElement:1,_r=Ut.get(X).currentProgram.getUniforms();for(let qi=0;qi<me;qi++)_r.setValue(N,"_gl_DrawID",qi),pe.render(Ct[qi]/pn,Fn[qi])}else if(B.isInstancedMesh)pe.renderInstances(ce,De,B.count);else if(W.isInstancedBufferGeometry){let Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Fn=Math.min(W.instanceCount,Ct);pe.renderInstances(ce,De,Fn)}else pe.render(ce,De)};function ye(S,k,W){S.transparent===!0&&S.side===mi&&S.forceSinglePass===!1?(S.side=gi,S.needsUpdate=!0,ya(S,k,W),S.side=ws,S.needsUpdate=!0,ya(S,k,W),S.side=mi):ya(S,k,W)}this.compile=function(S,k,W=null){W===null&&(W=S),p=le.get(W),p.init(k),v.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==W&&S.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let rt=B.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){let St=rt[pt];ye(St,W,B),X.add(St)}else ye(rt,W,B),X.add(rt)}),v.pop(),p=null,X},this.compileAsync=function(S,k,W=null){let X=this.compile(S,k,W);return new Promise(B=>{function rt(){if(X.forEach(function(pt){Ut.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){B(S);return}setTimeout(rt,10)}re.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let dn=null;function On(S){dn&&dn(S)}function od(){Xs.stop()}function ad(){Xs.start()}let Xs=new Op;Xs.setAnimationLoop(On),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(S){dn=S,Y.setAnimationLoop(S),S===null?Xs.stop():Xs.start()},Y.addEventListener("sessionstart",od),Y.addEventListener("sessionend",ad),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,k,R),p=le.get(S,v.length),p.init(k),v.push(p),Dt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q.setFromProjectionMatrix(Dt),ft=this.localClippingEnabled,Q=nt.init(this.clippingPlanes,ft),m=vt.get(S,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){let rt=_.xr.getDepthSensingMesh();rt!==null&&Xh(rt,k,-1/0,_.sortObjects)}Xh(S,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(st,ct),Qt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Qt&&Nt.addToRenderList(m,S),this.info.render.frame++,Q===!0&&nt.beginShadows();let W=p.state.shadowsArray;bt.render(W,S,k),Q===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),k.isArrayCamera){let rt=k.cameras;if(B.length>0)for(let pt=0,St=rt.length;pt<St;pt++){let Tt=rt[pt];hd(X,B,S,Tt)}Qt&&Nt.render(S);for(let pt=0,St=rt.length;pt<St;pt++){let Tt=rt[pt];ld(m,S,Tt,Tt.viewport)}}else B.length>0&&hd(X,B,S,k),Qt&&Nt.render(S),ld(m,S,k);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(_,S,k),Ce.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Q===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Xh(S,k,W,X){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||q.intersectsSprite(S)){X&&jt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Dt);let pt=Z.update(S),St=S.material;St.visible&&m.push(S,pt,St,W,jt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||q.intersectsObject(S))){let pt=Z.update(S),St=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),jt.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),jt.copy(pt.boundingSphere.center)),jt.applyMatrix4(S.matrixWorld).applyMatrix4(Dt)),Array.isArray(St)){let Tt=pt.groups;for(let Ht=0,qt=Tt.length;Ht<qt;Ht++){let At=Tt[Ht],ce=St[At.materialIndex];ce&&ce.visible&&m.push(S,pt,ce,W,jt.z,At)}}else St.visible&&m.push(S,pt,St,W,jt.z,null)}}let rt=S.children;for(let pt=0,St=rt.length;pt<St;pt++)Xh(rt[pt],k,W,X)}function ld(S,k,W,X){let B=S.opaque,rt=S.transmissive,pt=S.transparent;p.setupLightsView(W),Q===!0&&nt.setGlobalState(_.clippingPlanes,W),X&&kt.viewport(I.copy(X)),B.length>0&&xa(B,k,W),rt.length>0&&xa(rt,k,W),pt.length>0&&xa(pt,k,W),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function hd(S,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new vi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Ki:Jn,minFilter:ir,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let rt=p.state.transmissionRenderTarget[X.id],pt=X.viewport||I;rt.setSize(pt.z,pt.w);let St=_.getRenderTarget();_.setRenderTarget(rt),_.getClearColor(U),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Qt&&Nt.render(W);let Tt=_.toneMapping;_.toneMapping=Ms;let Ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Q===!0&&nt.setGlobalState(_.clippingPlanes,X),xa(S,W,X),P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt),re.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let At=0,ce=k.length;At<ce;At++){let Pe=k[At],De=Pe.object,Bi=Pe.geometry,pe=Pe.material,Ct=Pe.group;if(pe.side===mi&&De.layers.test(X.layers)){let Fn=pe.side;pe.side=gi,pe.needsUpdate=!0,cd(De,W,X,Bi,pe,Ct),pe.side=Fn,pe.needsUpdate=!0,qt=!0}}qt===!0&&(P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt))}_.setRenderTarget(St),_.setClearColor(U,H),Ht!==void 0&&(X.viewport=Ht),_.toneMapping=Tt}function xa(S,k,W){let X=k.isScene===!0?k.overrideMaterial:null;for(let B=0,rt=S.length;B<rt;B++){let pt=S[B],St=pt.object,Tt=pt.geometry,Ht=X===null?pt.material:X,qt=pt.group;St.layers.test(W.layers)&&cd(St,k,W,Tt,Ht,qt)}}function cd(S,k,W,X,B,rt){S.onBeforeRender(_,k,W,X,B,rt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(_,k,W,X,S,rt),B.transparent===!0&&B.side===mi&&B.forceSinglePass===!1?(B.side=gi,B.needsUpdate=!0,_.renderBufferDirect(W,k,X,B,S,rt),B.side=ws,B.needsUpdate=!0,_.renderBufferDirect(W,k,X,B,S,rt),B.side=mi):_.renderBufferDirect(W,k,X,B,S,rt),S.onAfterRender(_,k,W,X,B,rt)}function ya(S,k,W){k.isScene!==!0&&(k=Re);let X=Ut.get(S),B=p.state.lights,rt=p.state.shadowsArray,pt=B.state.version,St=Rt.getParameters(S,B.state,rt,k,W),Tt=Rt.getProgramCacheKey(St),Ht=X.programs;X.environment=S.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(S.isMeshStandardMaterial?V:w).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Ht===void 0&&(S.addEventListener("dispose",Xt),Ht=new Map,X.programs=Ht);let qt=Ht.get(Tt);if(qt!==void 0){if(X.currentProgram===qt&&X.lightsStateVersion===pt)return fd(S,St),qt}else St.uniforms=Rt.getUniforms(S),S.onBeforeCompile(St,_),qt=Rt.acquireProgram(St,Tt),Ht.set(Tt,qt),X.uniforms=St.uniforms;let At=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=nt.uniform),fd(S,St),X.needsLights=gg(S),X.lightsStateVersion=pt,X.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.lightProbe.value=B.state.probe,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.directionalShadowMap.value=B.state.directionalShadowMap,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotShadowMap.value=B.state.spotShadowMap,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMap.value=B.state.pointShadowMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=qt,X.uniformsList=null,qt}function ud(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Wr.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function fd(S,k){let W=Ut.get(S);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function pg(S,k,W,X,B){k.isScene!==!0&&(k=Re),P.resetTextureUnits();let rt=k.fog,pt=X.isMeshStandardMaterial?k.environment:null,St=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:no,Tt=(X.isMeshStandardMaterial?V:w).get(X.envMap||pt),Ht=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!W.morphAttributes.position,ce=!!W.morphAttributes.normal,Pe=!!W.morphAttributes.color,De=Ms;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(De=_.toneMapping);let Bi=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pe=Bi!==void 0?Bi.length:0,Ct=Ut.get(X),Fn=p.state.lights;if(Q===!0&&(ft===!0||S!==b)){let nn=S===b&&X.id===M;nt.setState(X,S,nn)}let me=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Fn.state.version||Ct.outputColorSpace!==St||B.isBatchedMesh&&Ct.batching===!1||!B.isBatchedMesh&&Ct.batching===!0||B.isBatchedMesh&&Ct.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ct.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ct.instancing===!1||!B.isInstancedMesh&&Ct.instancing===!0||B.isSkinnedMesh&&Ct.skinning===!1||!B.isSkinnedMesh&&Ct.skinning===!0||B.isInstancedMesh&&Ct.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ct.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ct.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ct.instancingMorph===!1&&B.morphTexture!==null||Ct.envMap!==Tt||X.fog===!0&&Ct.fog!==rt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==nt.numPlanes||Ct.numIntersection!==nt.numIntersection)||Ct.vertexAlphas!==Ht||Ct.vertexTangents!==qt||Ct.morphTargets!==At||Ct.morphNormals!==ce||Ct.morphColors!==Pe||Ct.toneMapping!==De||Ct.morphTargetsCount!==pe)&&(me=!0):(me=!0,Ct.__version=X.version);let pn=Ct.currentProgram;me===!0&&(pn=ya(X,k,B));let _r=!1,qi=!1,To=!1,ze=pn.getUniforms(),Sn=Ct.uniforms;if(kt.useProgram(pn.program)&&(_r=!0,qi=!0,To=!0),X.id!==M&&(M=X.id,qi=!0),_r||b!==S){kt.buffers.depth.getReversed()?(ot.copy(S.projectionMatrix),sx(ot),rx(ot),ze.setValue(N,"projectionMatrix",ot)):ze.setValue(N,"projectionMatrix",S.projectionMatrix),ze.setValue(N,"viewMatrix",S.matrixWorldInverse);let fs=ze.map.cameraPosition;fs!==void 0&&fs.setValue(N,zt.setFromMatrixPosition(S.matrixWorld)),oe.logarithmicDepthBuffer&&ze.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ze.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,qi=!0,To=!0)}if(B.isSkinnedMesh){ze.setOptional(N,B,"bindMatrix"),ze.setOptional(N,B,"bindMatrixInverse");let nn=B.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),ze.setValue(N,"boneTexture",nn.boneTexture,P))}B.isBatchedMesh&&(ze.setOptional(N,B,"batchingTexture"),ze.setValue(N,"batchingTexture",B._matricesTexture,P),ze.setOptional(N,B,"batchingIdTexture"),ze.setValue(N,"batchingIdTexture",B._indirectTexture,P),ze.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&ze.setValue(N,"batchingColorTexture",B._colorsTexture,P));let Ao=W.morphAttributes;if((Ao.position!==void 0||Ao.normal!==void 0||Ao.color!==void 0)&&Ft.update(B,W,pn),(qi||Ct.receiveShadow!==B.receiveShadow)&&(Ct.receiveShadow=B.receiveShadow,ze.setValue(N,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Sn.envMap.value=Tt,Sn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(Sn.envMapIntensity.value=k.environmentIntensity),qi&&(ze.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ct.needsLights&&mg(Sn,To),rt&&X.fog===!0&&ut.refreshFogUniforms(Sn,rt),ut.refreshMaterialUniforms(Sn,X,F,$,p.state.transmissionRenderTarget[S.id]),Wr.upload(N,ud(Ct),Sn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Wr.upload(N,ud(Ct),Sn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ze.setValue(N,"center",B.center),ze.setValue(N,"modelViewMatrix",B.modelViewMatrix),ze.setValue(N,"normalMatrix",B.normalMatrix),ze.setValue(N,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let nn=X.uniformsGroups;for(let fs=0,ds=nn.length;fs<ds;fs++){let dd=nn[fs];z.update(dd,pn),z.bind(dd,pn)}}return pn}function mg(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function gg(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,k,W){Ut.get(S.texture).__webglTexture=k,Ut.get(S.depthTexture).__webglTexture=W;let X=Ut.get(S);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){let W=Ut.get(S);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,W=0){R=S,E=k,T=W;let X=!0,B=null,rt=!1,pt=!1;if(S){let Tt=Ut.get(S);if(Tt.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(Tt.__webglFramebuffer===void 0)P.setupRenderTarget(S);else if(Tt.__hasExternalTextures)P.rebindTextures(S,Ut.get(S.texture).__webglTexture,Ut.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let At=S.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&Ut.has(At)&&(S.width!==At.image.width||S.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(S)}}let Ht=S.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(pt=!0);let qt=Ut.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qt[k])?B=qt[k][W]:B=qt[k],rt=!0):S.samples>0&&P.useMultisampledRTT(S)===!1?B=Ut.get(S).__webglMultisampledFramebuffer:Array.isArray(qt)?B=qt[W]:B=qt,I.copy(S.viewport),L.copy(S.scissor),D=S.scissorTest}else I.copy(Et).multiplyScalar(F).floor(),L.copy(Zt).multiplyScalar(F).floor(),D=_t;if(kt.bindFramebuffer(N.FRAMEBUFFER,B)&&X&&kt.drawBuffers(S,B),kt.viewport(I),kt.scissor(L),kt.setScissorTest(D),rt){let Tt=Ut.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Tt.__webglTexture,W)}else if(pt){let Tt=Ut.get(S.texture),Ht=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.__webglTexture,W||0,Ht)}M=-1},this.readRenderTargetPixels=function(S,k,W,X,B,rt,pt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(St=St[pt]),St){kt.bindFramebuffer(N.FRAMEBUFFER,St);try{let Tt=S.texture,Ht=Tt.format,qt=Tt.type;if(!oe.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-X&&W>=0&&W<=S.height-B&&N.readPixels(k,W,X,B,Kt.convert(Ht),Kt.convert(qt),rt)}finally{let Tt=R!==null?Ut.get(R).__webglFramebuffer:null;kt.bindFramebuffer(N.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(S,k,W,X,B,rt,pt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(St=St[pt]),St){let Tt=S.texture,Ht=Tt.format,qt=Tt.type;if(!oe.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-X&&W>=0&&W<=S.height-B){kt.bindFramebuffer(N.FRAMEBUFFER,St);let At=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.bufferData(N.PIXEL_PACK_BUFFER,rt.byteLength,N.STREAM_READ),N.readPixels(k,W,X,B,Kt.convert(Ht),Kt.convert(qt),0);let ce=R!==null?Ut.get(R).__webglFramebuffer:null;kt.bindFramebuffer(N.FRAMEBUFFER,ce);let Pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nx(N,Pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,rt),N.deleteBuffer(At),N.deleteSync(Pe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,W=0){S.isTexture!==!0&&(No("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);let X=Math.pow(2,-W),B=Math.floor(S.image.width*X),rt=Math.floor(S.image.height*X),pt=k!==null?k.x:0,St=k!==null?k.y:0;P.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,pt,St,B,rt),kt.unbindTexture()},this.copyTextureToTexture=function(S,k,W=null,X=null,B=0){S.isTexture!==!0&&(No("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1],k=arguments[2],B=arguments[3]||0,W=null);let rt,pt,St,Tt,Ht,qt,At,ce,Pe,De=S.isCompressedTexture?S.mipmaps[B]:S.image;W!==null?(rt=W.max.x-W.min.x,pt=W.max.y-W.min.y,St=W.isBox3?W.max.z-W.min.z:1,Tt=W.min.x,Ht=W.min.y,qt=W.isBox3?W.min.z:0):(rt=De.width,pt=De.height,St=De.depth||1,Tt=0,Ht=0,qt=0),X!==null?(At=X.x,ce=X.y,Pe=X.z):(At=0,ce=0,Pe=0);let Bi=Kt.convert(k.format),pe=Kt.convert(k.type),Ct;k.isData3DTexture?(P.setTexture3D(k,0),Ct=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(P.setTexture2DArray(k,0),Ct=N.TEXTURE_2D_ARRAY):(P.setTexture2D(k,0),Ct=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let Fn=N.getParameter(N.UNPACK_ROW_LENGTH),me=N.getParameter(N.UNPACK_IMAGE_HEIGHT),pn=N.getParameter(N.UNPACK_SKIP_PIXELS),_r=N.getParameter(N.UNPACK_SKIP_ROWS),qi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,De.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,De.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Tt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qt);let To=S.isDataArrayTexture||S.isData3DTexture,ze=k.isDataArrayTexture||k.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Sn=Ut.get(S),Ao=Ut.get(k),nn=Ut.get(Sn.__renderTarget),fs=Ut.get(Ao.__renderTarget);kt.bindFramebuffer(N.READ_FRAMEBUFFER,nn.__webglFramebuffer),kt.bindFramebuffer(N.DRAW_FRAMEBUFFER,fs.__webglFramebuffer);for(let ds=0;ds<St;ds++)To&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.get(S).__webglTexture,B,qt+ds),S.isDepthTexture?(ze&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.get(k).__webglTexture,B,Pe+ds),N.blitFramebuffer(Tt,Ht,rt,pt,At,ce,rt,pt,N.DEPTH_BUFFER_BIT,N.NEAREST)):ze?N.copyTexSubImage3D(Ct,B,At,ce,Pe+ds,Tt,Ht,rt,pt):N.copyTexSubImage2D(Ct,B,At,ce,Pe+ds,Tt,Ht,rt,pt);kt.bindFramebuffer(N.READ_FRAMEBUFFER,null),kt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ze?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Ct,B,At,ce,Pe,rt,pt,St,Bi,pe,De.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Ct,B,At,ce,Pe,rt,pt,St,Bi,De.data):N.texSubImage3D(Ct,B,At,ce,Pe,rt,pt,St,Bi,pe,De):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,B,At,ce,rt,pt,Bi,pe,De.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,B,At,ce,De.width,De.height,Bi,De.data):N.texSubImage2D(N.TEXTURE_2D,B,At,ce,rt,pt,Bi,pe,De);N.pixelStorei(N.UNPACK_ROW_LENGTH,Fn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,me),N.pixelStorei(N.UNPACK_SKIP_PIXELS,pn),N.pixelStorei(N.UNPACK_SKIP_ROWS,_r),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qi),B===0&&k.generateMipmaps&&N.generateMipmap(Ct),kt.unbindTexture()},this.copyTextureToTexture3D=function(S,k,W=null,X=null,B=0){return S.isTexture!==!0&&(No("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,S=arguments[2],k=arguments[3],B=arguments[4]||0),No('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,W,X,B)},this.initRenderTarget=function(S){Ut.get(S).__webglFramebuffer===void 0&&P.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?P.setTextureCube(S,0):S.isData3DTexture?P.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?P.setTexture2DArray(S,0):P.setTexture2D(S,0),kt.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,kt.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}},ml=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new lt(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gl=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},xl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fu,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Li=new A,qo=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Li.fromBufferAttribute(this,e),Li.applyMatrix4(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Li.fromBufferAttribute(this,e),Li.applyNormalMatrix(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Li.fromBufferAttribute(this,e),Li.transformDirection(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Rn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},sr=class extends _n{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lo=new A,Ur=new A,kr=new A,Nr=new it,Do=new it,Wp=new he,Fa=new A,zo=new A,Ha=new A,fp=new it,Mc=new it,dp=new it,jr=class extends ai{constructor(t=new sr){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xl(e,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new qo(i,3,0,!1)),zr.setAttribute("uv",new qo(i,2,3,!1))}this.geometry=zr,this.material=t,this.center=new it(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),Wp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-kr.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let o=this.center;Va(Fa.set(-.5,-.5,0),kr,o,Ur,n,s),Va(zo.set(.5,-.5,0),kr,o,Ur,n,s),Va(Ha.set(.5,.5,0),kr,o,Ur,n,s),fp.set(0,0),Mc.set(1,0),dp.set(1,1);let a=t.ray.intersectTriangle(Fa,zo,Ha,!1,Lo);if(a===null&&(Va(zo.set(-.5,.5,0),kr,o,Ur,n,s),Mc.set(0,1),a=t.ray.intersectTriangle(Fa,Ha,zo,!1,Lo),a===null))return;let l=t.ray.origin.distanceTo(Lo);l<t.near||l>t.far||e.push({distance:l,point:Lo.clone(),uv:bs.getInterpolation(Lo,Fa,zo,Ha,fp,Mc,dp,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Pu=class extends Oi{constructor(t=null,e=1,i=1,n,s,o,a,l,h=Zi,c=Zi,u,d){super(null,o,a,l,h,c,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yo=class extends Ee{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Br=new he,pp=new he,Ga=[],mp=new jn,j1=new he,Uo=new tt,ko=new Ts,Qn=class extends tt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,j1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Br),mp.copy(t.boundingBox).applyMatrix4(Br),this.boundingBox.union(mp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Br),ko.copy(t.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(i),t.ray.intersectsSphere(ko)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Br),pp.multiplyMatrices(i,Br),Uo.matrixWorld=pp,Uo.raycast(t,Ga);for(let o=0,a=Ga.length;o<a;o++){let l=Ga[o];l.instanceId=s,l.object=this,e.push(l)}Ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pu(new Float32Array(n*this.count),n,this.count,lf,Pn));let s=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Iu=class extends _n{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gp=new he,Lu=new ol,Wa=new Ts,Xa=new A,yl=class extends ai{constructor(t=new be,e=new Iu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(n),Wa.radius+=s,t.ray.intersectsSphere(Wa)===!1)return;gp.copy(n).invert(),Lu.copy(t.ray).applyMatrix4(gp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=h.getX(g);Xa.fromBufferAttribute(u,m),xp(Xa,m,l,n,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Xa.fromBufferAttribute(u,g),xp(Xa,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};As=class extends Oi{constructor(t,e,i,n,s,o,a,l,h){super(t,e,i,n,s,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,h;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),h=i[n]-o,h<0)a=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);let c=i[n],d=i[n+1]-c,f=(o-c)/d;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),l=e||(o.isVector2?new it:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new A,n=[],s=[],o=[],a=new A,l=new he;for(let f=0;f<=t;f++){let g=f/t;n[f]=this.getTangentAt(g,new A)}s[0]=new A,o[0]=new A;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_i(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(_i(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),o[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},$o=class extends rn{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Du=class extends $o{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};qa=new A,wc=new df,Ec=new df,Sc=new df,Zo=class extends rn{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){let i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let h,c;this.closed||a>0?h=n[(a-1)%s]:(qa.subVectors(n[0],n[1]).add(n[0]),h=qa);let u=n[a%s],d=n[(a+1)%s];if(this.closed||a+2<s?c=n[(a+2)%s]:(qa.subVectors(n[s-1],n[s-2]).add(n[s-1]),c=qa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),wc.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,x,m),Ec.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,x,m),Sc.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,x,m)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Ec.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Sc.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(wc.calc(l),Ec.calc(l),Sc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};_l=class extends rn{constructor(t=new it,e=new it,i=new it,n=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new it){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ho(t,n.x,s.x,o.x,a.x),Ho(t,n.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zu=class extends rn{constructor(t=new A,e=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new A){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ho(t,n.x,s.x,o.x,a.x),Ho(t,n.y,s.y,o.y,a.y),Ho(t,n.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vl=class extends rn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uu=class extends rn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends rn{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Fo(t,n.x,s.x,o.x),Fo(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends rn{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Fo(t,n.x,s.x,o.x),Fo(t,n.y,s.y,o.y),Fo(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],h=n[o],c=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(yp(a,l.x,h.x,c.x,u.x),yp(a,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new it().fromArray(n))}return this}},ku=Object.freeze({__proto__:null,ArcCurve:Du,CatmullRomCurve3:Zo,CubicBezierCurve:_l,CubicBezierCurve3:zu,EllipseCurve:$o,LineCurve:vl,LineCurve3:Uu,QuadraticBezierCurve:bl,QuadraticBezierCurve3:Ml,SplineCurve:wl}),Nu=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ku[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,a=this.curves[s],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new ku[n.type]().fromJSON(n))}return this}},Ko=class extends Nu{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new vl(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new bl(this.currentPoint.clone(),new it(t,e),new it(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){let a=new _l(this.currentPoint.clone(),new it(t,e),new it(i,n),new it(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new wl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,n,s,o,a,l),this}absellipse(t,e,i,n,s,o,a,l){let h=new $o(t,e,i,n,s,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bu=class r extends be{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=_i(n,0,Math.PI*2);let s=[],o=[],a=[],l=[],h=[],c=1/e,u=new A,d=new it,f=new A,g=new A,x=new A,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=e;y++){let v=i+y*c*n,_=Math.sin(v),C=Math.cos(v);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*C,o.push(u.x,u.y,u.z),d.x=y/e,d.y=E/(t.length-1),a.push(d.x,d.y);let T=l[3*E+0]*_,R=l[3*E+1],M=l[3*E+0]*C;h.push(T,R,M)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,C=_,E=_+t.length,T=_+t.length+1,R=_+1;s.push(C,E,R),s.push(T,R,E)}this.setIndex(s),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Qr=class r extends Bu{constructor(t=1,e=1,i=4,n=8){let s=new Ko;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}},xi=class r extends be{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],o=[],a=[],l=[],h=new A,c=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xe=class r extends be{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let h=this;n=Math.floor(n),s=Math.floor(s);let c=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function y(){let _=new A,C=new A,E=0,T=(e-t)/i;for(let R=0;R<=s;R++){let M=[],b=R/s,I=b*(e-t)+t;for(let L=0;L<=n;L++){let D=L/n,U=D*l+a,H=Math.sin(U),O=Math.cos(U);C.x=I*H,C.y=-b*i+m,C.z=I*O,u.push(C.x,C.y,C.z),_.set(H,T,O).normalize(),d.push(_.x,_.y,_.z),f.push(D,1-b),M.push(g++)}x.push(M)}for(let R=0;R<n;R++)for(let M=0;M<s;M++){let b=x[M][R],I=x[M+1][R],L=x[M+1][R+1],D=x[M][R+1];(t>0||M!==0)&&(c.push(b,I,D),E+=3),(e>0||M!==s-1)&&(c.push(I,L,D),E+=3)}h.addGroup(p,E,0),p+=E}function v(_){let C=g,E=new it,T=new A,R=0,M=_===!0?t:e,b=_===!0?1:-1;for(let L=1;L<=n;L++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let I=g;for(let L=0;L<=n;L++){let U=L/n*l+a,H=Math.cos(U),O=Math.sin(U);T.x=M*O,T.y=m*b,T.z=M*H,u.push(T.x,T.y,T.z),d.push(0,b,0),E.x=H*.5+.5,E.y=O*.5*b+.5,f.push(E.x,E.y),g++}for(let L=0;L<n;L++){let D=C+L,U=I+L;_===!0?c.push(U,U+1,D):c.push(U+1,U,D),R+=3}h.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fi=class r extends xe{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},El=class r extends be{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];a(n),h(i),c(),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(s.slice(),3)),this.setAttribute("uv",new Ot(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new A,_=new A,C=new A;for(let E=0;E<e.length;E+=3)f(e[E+0],v),f(e[E+1],_),f(e[E+2],C),l(v,_,C,y)}function l(y,v,_,C){let E=C+1,T=[];for(let R=0;R<=E;R++){T[R]=[];let M=y.clone().lerp(_,R/E),b=v.clone().lerp(_,R/E),I=E-R;for(let L=0;L<=I;L++)L===0&&R===E?T[R][L]=M:T[R][L]=M.clone().lerp(b,L/I)}for(let R=0;R<E;R++)for(let M=0;M<2*(E-R)-1;M++){let b=Math.floor(M/2);M%2===0?(d(T[R][b+1]),d(T[R+1][b]),d(T[R][b])):(d(T[R][b+1]),d(T[R+1][b+1]),d(T[R+1][b]))}}function h(y){let v=new A;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function c(){let y=new A;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let _=m(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;o.push(_,1-C)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],C=o[y+4],E=Math.max(v,_,C),T=Math.min(v,_,C);E>.9&&T<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let y=new A,v=new A,_=new A,C=new A,E=new it,T=new it,R=new it;for(let M=0,b=0;M<s.length;M+=9,b+=6){y.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),E.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),C.copy(y).add(v).add(_).divideScalar(3);let I=m(C);x(E,b+0,y,I),x(T,b+2,v,I),x(R,b+4,_,I)}}function x(y,v,_,C){C<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},Jo=class extends Ko{constructor(t){super(t),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Ko().fromJSON(n))}return this}},ob={triangulate:function(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=Xp(r,0,n,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,h,c,u,d,f;if(i&&(s=ub(r,t,s,e)),r.length>80*e){a=h=r[0],l=c=r[1];for(let g=e;g<n;g+=e)u=r[g],d=r[g+1],u<a&&(a=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);f=Math.max(h-a,c-l),f=f!==0?32767/f:0}return jo(s,o,e,a,l,f,0),o}};Vo=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];vp(t),bp(i,t);let o=t.length;e.forEach(vp);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,bp(i,e[l]);let a=ob.triangulate(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};Rs=class r extends El{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Sl=class r extends El{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Tl=class r extends be{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],h=[],c=[],u=t,d=(e-t)/n,f=new A,g=new it;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}u+=d}for(let x=0;x<n;x++){let m=x*(i+1);for(let p=0;p<i;p++){let y=p+m,v=y,_=y+i+1,C=y+i+2,E=y+1;a.push(v,_,E),a.push(_,C,E)}}this.setIndex(a),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Al=class r extends be{constructor(t=new Jo([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ot(n,3)),this.setAttribute("normal",new Ot(s,3)),this.setAttribute("uv",new Ot(o,2));function h(c){let u=n.length/3,d=c.extractPoints(e),f=d.shape,g=d.holes;Vo.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];Vo.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=Vo.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];n.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],v=y[0]+u,_=y[1]+u,C=y[2]+u;i.push(v,_,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return wb(e,t)}static fromJSON(t,e){let i=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=e[t.shapes[n]];i.push(o)}return new r(i,t.curveSegments)}};je=class r extends be{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new A,d=new A,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let y=[],v=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){let E=C/e;u.x=-t*Math.cos(n+E*s)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(n+E*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+_,1-v),y.push(h++)}c.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let v=c[p][y+1],_=c[p][y],C=c[p+1][y],E=c[p+1][y+1];(p!==0||o>0)&&f.push(v,_,E),(p!==i-1||l<Math.PI)&&f.push(_,C,E)}this.setIndex(f),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ts=class r extends be{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],l=[],h=[],c=new A,u=new A,d=new A;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){let x=g/n*s,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/n),h.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){let x=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,y=(n+1)*f+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Rl=class r extends be{constructor(t=new Ml(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,h=new it,c=new A,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function x(){for(let v=0;v<e;v++)m(v);m(s===!1?e:0),y(),p()}function m(v){c=t.getPointAt(v/e,c);let _=o.normals[v],C=o.binormals[v];for(let E=0;E<=n;E++){let T=E/n*Math.PI*2,R=Math.sin(T),M=-Math.cos(T);l.x=M*_.x+R*C.x,l.y=M*_.y+R*C.y,l.z=M*_.z+R*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=n;_++){let C=(n+1)*(v-1)+(_-1),E=(n+1)*v+(_-1),T=(n+1)*v+_,R=(n+1)*(v-1)+_;g.push(C,E,R),g.push(E,T,R)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=n;_++)h.x=v/e,h.y=_/n,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new ku[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Cl=class extends Ve{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Ri=class extends _n{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},to=class extends _n{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new lt(16777215),this.specular=new lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xt=class extends _n{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};eo=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hu=class extends eo{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xd,endingEnd:xd}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case yd:s=t,a=2*e-i;break;case _d:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yd:o=t,l=2*i-e;break;case _d:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=s*c,this._offsetNext=o*c}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let C=0;C!==a;++C)s[C]=p*o[c+C]+y*o[h+C]+v*o[l+C]+_*o[u+C];return s}},Vu=class extends eo{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==a;++d)s[d]=o[h+d]*u+o[l+d]*c;return s}},Gu=class extends eo{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Za(e,this.TimeBufferType),this.values=Za(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Za(t.times,Array),values:Za(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Gu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case el:e=this.InterpolantFactoryMethodDiscrete;break;case uu:e=this.InterpolantFactoryMethodLinear;break;case Yh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return el;case this.InterpolantFactoryMethodLinear:return uu;case this.InterpolantFactoryMethodSmooth:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Eb(n))for(let a=0,l=n.length;a!==l;++a){let h=n[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Yh,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=uu;or=class extends vn{constructor(t,e,i){super(t,e,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=el;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;Wu=class extends vn{};Wu.prototype.ValueTypeName="color";Xu=class extends vn{};Xu.prototype.ValueTypeName="number";qu=class extends eo{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),h=t*a;for(let c=h+a;h!==c;h+=4)Je.slerpFlat(s,0,o,h-a,o,h,l);return s}},Pl=class extends vn{InterpolantFactoryMethodLinear(t){return new qu(this.times,this.values,this.getValueSize(),t)}};Pl.prototype.ValueTypeName="quaternion";Pl.prototype.InterpolantFactoryMethodSmooth=void 0;ar=class extends vn{constructor(t,e,i){super(t,e,i)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=el;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;Yu=class extends vn{};Yu.prototype.ValueTypeName="vector";$u=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){a++,s===!1&&n.onStart!==void 0&&n.onStart(c,o,a),s=!0},this.itemEnd=function(c){o++,n.onProgress!==void 0&&n.onProgress(c,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},Sb=new $u,Zu=class{constructor(t){this.manager=t!==void 0?t:Sb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Zu.DEFAULT_MATERIAL_NAME="__DEFAULT";Il=class extends ai{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ll=class extends Il{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Tc=new he,Mp=new A,wp=new A,Ku=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xo,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Mp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mp),wp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wp),e.updateMatrixWorld(),Tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ju=class extends Ku{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dl=class extends Il{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.target=new ai,this.shadow=new Ju}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},io=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ep(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Ep();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};pf="\\[\\]\\.:\\/",Tb=new RegExp("["+pf+"]","g"),mf="[^"+pf+"]",Ab="[^"+pf.replace("\\.","")+"]",Rb=/((?:WC+[\/:])*)/.source.replace("WC",mf),Cb=/(WCOD+)?/.source.replace("WCOD",Ab),Pb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mf),Ib=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mf),Lb=new RegExp("^"+Rb+Cb+Pb+Ib+"$"),Db=["material","materials","bones","map"],ju=class{constructor(t,e,i){let n=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tb,"")}static parseTrackName(t){let e=Lb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Db.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[n];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=ju;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];lw=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});var Hl,gf=wt(()=>{Hl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Ji,zb,xf,Ub,Ps,ro=wt(()=>{ee();Ji=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},zb=new Jr(-1,1,1,-1,0,1),xf=class extends be{constructor(){super(),this.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ot([0,2,0,0,2,0],2))}},Ub=new xf,Ps=class{constructor(t){this._mesh=new tt(Ub,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,zb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var Vl,$p=wt(()=>{ee();ro();Vl=class extends Ji{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Cs.clone(t.uniforms),this.material=new Ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ps(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var ia,Gl,yf=wt(()=>{ro();ia=class extends Ji{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},Gl=class extends Ji{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var Wl,Zp=wt(()=>{ee();gf();$p();yf();yf();Wl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new it);this._width=i.width,this._height=i.height,e=new vi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ki}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vl(Hl),this.copyPass.material.blending=In,this.clock=new io}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ia!==void 0&&(o instanceof ia?i=!0:o instanceof Gl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Xl,Kp=wt(()=>{ee();ro();Xl=class extends Ji{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new lt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}});var Jp,jp=wt(()=>{ee();Jp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var oo,Qp=wt(()=>{ee();ro();gf();jp();oo=class r extends Ji{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new lt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new vi(s,o,{type:Ki}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new vi(s,o,{type:Ki});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new vi(s,o,{type:Ki});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}let a=Jp;this.highPassUniforms=Cs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ve({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new it(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=Hl;this.copyUniforms=Cs.clone(c.uniforms),this.blendMaterial=new Ve({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Es,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new lt,this.oldClearAlpha=1,this.basic=new yt,this.fsQuad=new Ps(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new it(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};oo.BlurDirectionX=new it(1,0);oo.BlurDirectionY=new it(0,1)});var tm,em=wt(()=>{tm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var ql,im=wt(()=>{ee();ro();em();ql=class extends Ji{constructor(){super();let t=tm;this.uniforms=Cs.clone(t.uniforms),this.material=new Cl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ps(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ef?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ea?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===nf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Yl,nm=wt(()=>{Yl=class{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.mouseLeft=!1,this.mouseRight=!1,this.clicked=!1,this.locked=!1,this.active=!1,this.onUnlock=null,this.moveX=0,this.moveY=0,this.lookX=0,this.lookY=0,this.jump=!1,this.jumpPressed=!1,this.action=!1,this.actionPressed=!1,this.sprint=!1,this.handbrake=!1,this.hornPressed=!1,this.pausePressed=!1,this.mutePressed=!1,this.vehiclePressed=!1,this._padPrev=[],this.usedPad=!1,window.addEventListener("keydown",e=>{e.target&&e.target.tagName==="INPUT"||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e.code)&&e.preventDefault(),this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code))}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseLeft=!1,this.mouseRight=!1}),t.addEventListener("mousedown",e=>{if(this.active&&(e.button===0&&(this.mouseLeft=!0,this.clicked=!0),e.button===2&&(this.mouseRight=!0),!this.locked&&t.requestPointerLock))try{let i=t.requestPointerLock();i&&i.catch&&i.catch(()=>{})}catch{}}),window.addEventListener("mouseup",e=>{e.button===0&&(this.mouseLeft=!1),e.button===2&&(this.mouseRight=!1)}),t.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("mousemove",e=>{this.active&&(this.locked||this.mouseRight)&&(this.mouseDX+=e.movementX||0,this.mouseDY+=e.movementY||0)}),document.addEventListener("pointerlockchange",()=>{let e=this.locked;this.locked=document.pointerLockElement===t,e&&!this.locked&&this.active&&this.onUnlock&&this.onUnlock()})}releasePointer(){document.pointerLockElement&&document.exitPointerLock()}update(){let t=this.keys,e=this.pressed,i=0,n=0;(t.has("KeyA")||t.has("ArrowLeft"))&&(i-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(i+=1),(t.has("KeyW")||t.has("ArrowUp"))&&(n+=1),(t.has("KeyS")||t.has("ArrowDown"))&&(n-=1);let s=0,o=0;t.has("KeyQ")&&(s-=1),t.has("KeyE")&&(s+=1);let a=t.has("Space"),l=e.has("Space"),h=this.mouseLeft||t.has("KeyF")||t.has("Enter"),c=this.clicked||e.has("KeyF")||e.has("Enter"),u=t.has("ShiftLeft")||t.has("ShiftRight"),d=e.has("KeyB"),f=e.has("Escape")||e.has("KeyP"),g=e.has("KeyM"),x=e.has("KeyC"),m=t.has("KeyX");this.homePressed=e.has("KeyH");let p=navigator.getGamepads?navigator.getGamepads():[],y=null;for(let _ of p)if(_&&_.connected&&_.mapping==="standard"){y=_;break}if(y){let _=M=>Math.abs(M)<.18?0:M,C=_(y.axes[0]),E=_(y.axes[1]);(C||E)&&(i=C,n=-E,this.usedPad=!0),s+=_(y.axes[2])*1.6,o+=_(y.axes[3])*1.2;let T=M=>!!(y.buttons[M]&&y.buttons[M].pressed),R=M=>T(M)&&!this._padPrev[M];T(0)&&(a=!0),R(0)&&(l=!0),(T(2)||T(7)||T(5))&&(h=!0),(R(2)||R(7)||R(5))&&(c=!0),(T(1)||T(6))&&(u=!0),R(3)&&(d=!0),R(9)&&(f=!0),(R(8)||R(12))&&(x=!0),T(13)&&(m=!0),this._padPrev=y.buttons.map(M=>M.pressed),(T(0)||T(2))&&(this.usedPad=!0)}let v=Math.hypot(i,n);v>1&&(i/=v,n/=v),this.moveX=i,this.moveY=n,this.lookX=s,this.lookY=o,this.jump=a,this.jumpPressed=l,this.action=h,this.actionPressed=c,this.sprint=u,this.hornPressed=d,this.pausePressed=f,this.mutePressed=g,this.vehiclePressed=x,this.handbrake=m}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0,this.clicked=!1}}});var kb,Nb,es,$l,sm=wt(()=>{kb=[[4,null,7,null,12,null,7,4],[2,4,null,7,null,null,null,null],[4,null,9,null,12,null,9,4],[2,4,null,9,null,null,null,null],[5,null,9,null,12,null,9,5],[4,5,null,9,null,null,7,null],[7,null,11,null,14,null,11,7],[5,7,null,11,null,14,12,11]],Nb=[0,0,-3,-3,-7,-7,-5,-5],es=r=>440*Math.pow(2,(r-69)/12),$l=class{constructor(){this.ctx=null,this.muted=!1,this.musicOn=!0,this.voiceOn=!0,this._step=0,this._next=0,this._voice=null,this.intense=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let i=e.createDynamicsCompressor();this.master.connect(i),i.connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=.8,this.sfx.connect(this.master),this.music=e.createGain(),this.music.gain.value=this.musicOn?.5:0,this.music.connect(this.master);let n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;this.noiseBuf=n;let o=e.createBufferSource();o.buffer=n,o.loop=!0;let a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=500,a.Q.value=.7,this.windGain=e.createGain(),this.windGain.gain.value=0,o.connect(a),a.connect(this.windGain),this.windGain.connect(this.sfx),o.start(),this.windFilter=a,this._next=e.currentTime+.15,this._timer=setInterval(()=>this._schedule(),90)}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.9),t&&window.speechSynthesis&&speechSynthesis.cancel()}setMusic(t){this.musicOn=t,this.music&&(this.music.gain.value=t?.5:0)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend(),window.speechSynthesis&&speechSynthesis.cancel()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}tone(t,e,i={}){let n=this.ctx;if(!n)return;let s=(i.at!=null?i.at:n.currentTime)+(i.delay||0),o=n.createOscillator(),a=n.createGain();o.type=i.type||"sine",o.frequency.setValueAtTime(t,s),i.to&&o.frequency.exponentialRampToValueAtTime(Math.max(1,i.to),s+e);let l=i.vol!=null?i.vol:.3;a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(l,s+(i.attack||.006)),a.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(a),a.connect(i.dest||this.sfx),o.start(s),o.stop(s+e+.05)}noise(t,e={}){let i=this.ctx;if(!i)return;let n=(e.at!=null?e.at:i.currentTime)+(e.delay||0),s=i.createBufferSource();s.buffer=this.noiseBuf;let o=i.createBiquadFilter();o.type=e.type||"bandpass",o.Q.value=e.q||1,o.frequency.setValueAtTime(e.f||1e3,n),e.to&&o.frequency.exponentialRampToValueAtTime(e.to,n+t);let a=i.createGain(),l=e.vol!=null?e.vol:.3;a.gain.setValueAtTime(l,n),a.gain.exponentialRampToValueAtTime(1e-4,n+t),s.connect(o),o.connect(a),a.connect(e.dest||this.sfx),s.start(n,Math.random()),s.stop(n+t+.05)}_schedule(){let t=this.ctx;if(!t||t.state!=="running")return;let e=60/124/2;for(this._next<t.currentTime-.5&&(this._next=t.currentTime+.05);this._next<t.currentTime+.25;){let i=this._step%64,n=i/8|0,s=i%8,o=this._next,a=this.music,l=48+Nb[n];(s===0||s===3||s===6)&&this.tone(es(l-12),e*1.3,{at:o,type:"triangle",vol:.22,dest:a}),s===4&&this.tone(es(l),e*1.2,{at:o,type:"triangle",vol:.18,dest:a});let h=kb[n][s];h!=null&&(this.tone(es(72+h),e*1.5,{at:o,type:"square",vol:.045,dest:a}),this.tone(es(84+h),e*.9,{at:o,type:"sine",vol:.05,dest:a})),(s===0||s===4)&&this.tone(120,.14,{at:o,to:40,vol:.3,dest:a}),(s===2||s===6)&&this.noise(.09,{at:o,f:1800,q:.8,vol:.12,dest:a}),(s%2===1||this.intense>.5)&&this.noise(.03,{at:o,f:7e3,type:"highpass",vol:.05,dest:a}),this.intense>.5&&(s===3||s===7)&&this.tone(90,.1,{at:o,to:45,vol:.22,dest:a}),this._next+=e,this._step++}}wind(t){if(!this.windGain)return;let e=Math.min(1,Math.max(0,(t-12)/34));this.windGain.gain.value+=(e*.22-this.windGain.gain.value)*.1,this.windFilter.frequency.value=350+e*900}jump(){this.tone(260,.18,{to:640,vol:.22})}land(t){this.tone(t?110:150,.16,{to:45,vol:t?.5:.3}),this.noise(.1,{f:320,type:"lowpass",vol:t?.3:.15})}coin(t){let e=880*Math.pow(2,Math.min(t,12)/12);this.tone(e,.09,{type:"square",vol:.09}),this.tone(e*1.5,.2,{type:"square",vol:.09,delay:.07})}boing(){this.tone(170,.12,{to:520,vol:.35}),this.tone(520,.32,{to:240,vol:.3,delay:.1}),this.tone(300,.2,{to:420,vol:.2,delay:.38})}honk(){this.tone(392,.28,{type:"square",vol:.1}),this.tone(494,.28,{type:"square",vol:.1})}splash(){this.noise(.7,{f:2600,to:280,type:"lowpass",vol:.5})}pop(){this.tone(950,.07,{to:180,type:"square",vol:.2})}whoosh(){this.noise(.32,{f:380,to:1700,q:1.4,vol:.3})}cheer(){this.noise(.9,{f:900,to:2600,q:.6,vol:.2}),[0,4,7].forEach((t,e)=>this.tone(es(76+t),.3,{type:"triangle",vol:.12,delay:e*.08}))}fanfare(){[0,4,7,12].forEach((t,e)=>this.tone(es(72+t),.2,{type:"square",vol:.14,delay:e*.13})),[0,4,7,12].forEach(t=>this.tone(es(72+t),.9,{type:"triangle",vol:.16,delay:.56})),this.noise(.5,{f:6e3,type:"highpass",vol:.12,delay:.56})}wham(){this.tone(95,.28,{to:38,vol:.55}),this.noise(.22,{f:900,to:180,type:"lowpass",vol:.45})}boom(){this.tone(140,.4,{to:38,vol:.5}),this.noise(.45,{f:500,to:90,type:"lowpass",vol:.45})}step(){this.noise(.04,{f:700,type:"lowpass",vol:.14})}hup(){this.tone(330,.1,{to:560,type:"triangle",vol:.18})}hello(t=0){this.tone(es(79+t),.12,{type:"triangle",vol:.16}),this.tone(es(84+t),.2,{type:"triangle",vol:.16,delay:.11})}door(){this.tone(180,.09,{to:90,vol:.3}),this.noise(.07,{f:400,type:"lowpass",vol:.25,delay:.05})}engine(t,e,i){let n=this.ctx;if(!n)return;if(!this._eng){let a=n.createOscillator(),l=n.createBiquadFilter(),h=n.createGain();a.type="sawtooth",l.type="lowpass",l.frequency.value=420,h.gain.value=0,a.connect(l),l.connect(h),h.connect(this.sfx),a.start(),this._eng={o:a,g:h}}let s=Math.min(Math.abs(e),36),o=this._eng;o.g.gain.value+=((t?.05+s*.002:0)-o.g.gain.value)*.15,o.o.frequency.value=46+s*3.4+(i?16:0)}firework(){this.tone(300,.35,{to:1400,vol:.12}),this.noise(.5,{f:1200,to:200,type:"lowpass",vol:.35,delay:.35})}speak(t,e=1,i=1){if(!(!this.voiceOn||this.muted||!window.speechSynthesis))try{let n=window.speechSynthesis;n.cancel();let s=new SpeechSynthesisUtterance(t.replace(/[^\w\s.,!?'-]/g,""));if(!this._voice){let o=n.getVoices();this._voice=o.find(a=>/en[-_]US/i.test(a.lang))||o.find(a=>/^en/i.test(a.lang))||null}this._voice&&(s.voice=this._voice),s.pitch=e,s.rate=i,s.volume=.95,n.speak(s)}catch{}}}});function Ln(r){return function(){r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Bb(r,t){return((t-r+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI}var Lt,Hi,Ne,ao,lr,Be,Fw,on=wt(()=>{Lt=(r,t,e)=>Math.max(t,Math.min(e,r)),Hi=(r,t,e)=>r+(t-r)*e,Ne=(r,t,e,i)=>Hi(r,t,1-Math.exp(-e*i)),ao=r=>r*r*(3-2*r);lr=(r,t,e)=>r+Bb(r,t)*e,Be=(r,t)=>t[Math.floor(r()*t.length)%t.length],Fw=Math.PI*2});function Te(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,[e,e.getContext("2d")]}function Ae(r,{srgb:t=!0,repeat:e=!0,aniso:i=4}={}){let n=new As(r);return t&&(n.colorSpace=si),e&&(n.wrapS=n.wrapT=Go),n.anisotropy=i,n}function is(r,t,e,i,n,s=!0){let o=r.createLinearGradient(0,e,0,e+n);o.addColorStop(0,"#a6d6f8"),o.addColorStop(.55,"#4f82b6"),o.addColorStop(1,"#2a4567"),r.fillStyle=o,r.fillRect(t,e,i,n),s&&(r.save(),r.beginPath(),r.rect(t,e,i,n),r.clip(),r.fillStyle="rgba(255,255,255,0.3)",r.beginPath(),r.moveTo(t+i*.1,e+n),r.lineTo(t+i*.55,e),r.lineTo(t+i*.8,e),r.lineTo(t+i*.35,e+n),r.fill(),r.restore())}function Zl(r,t,e,i,n,s){for(let o=0;o<i;o++)r.fillStyle=s[n()*s.length|0],r.fillRect(n()*t,n()*e,1+n()*2,1+n()*2)}function om(r,t,e){let[s,o]=Te(512,512),[a,l]=Te(512,512);l.fillStyle="#000",l.fillRect(0,0,512,512);let h=()=>t()<.42,c=()=>rm[t()*rm.length|0];if(r===0){o.fillStyle="#e4dccf",o.fillRect(0,0,512,512),o.strokeStyle="rgba(0,0,0,0.11)",o.lineWidth=1;for(let u=0;u<512;u+=8){o.beginPath(),o.moveTo(0,u+.5),o.lineTo(512,u+.5),o.stroke();for(let d=u/8%2?8:0;d<512;d+=16)o.beginPath(),o.moveTo(d+.5,u),o.lineTo(d+.5,u+8),o.stroke()}for(let u=0;u<8;u++)for(let d=0;d<8;d++){let f=d*64,g=u*64,x=f+17,m=g+11,p=30,y=38;o.fillStyle="rgba(0,0,0,0.3)",o.fillRect(x-4,m-4,p+8,y+8),o.fillStyle="#ffffff",o.fillRect(x-3,m-3,p+6,y+6),is(o,x,m,p,y),o.fillStyle="#ffffff",o.fillRect(x+p/2-1,m,2,y),o.fillRect(x,m+y/2-1,p,2),o.fillStyle="#f6f1e6",o.fillRect(x-6,m+y+3,p+12,4),o.fillStyle="rgba(0,0,0,0.2)",o.fillRect(x-6,m+y+7,p+12,3),h()&&(l.fillStyle=c(),l.fillRect(x,m,p,y),l.fillStyle="#000",l.fillRect(x+p/2-1,m,2,y),l.fillRect(x,m+y/2-1,p,2))}}else if(r===1){o.fillStyle="#ece6da",o.fillRect(0,0,512,512),o.fillStyle="rgba(0,0,0,0.07)";for(let u=0;u<512;u+=32)o.fillRect(0,u,512,1);for(let u=0;u<512;u+=64)o.fillRect(u,0,1,512);for(let u=0;u<8;u++)for(let d=0;d<8;d++){let f=d*64,g=u*64,x=f+15,m=g+8,p=34,y=46;o.fillStyle="rgba(0,0,0,0.16)",o.fillRect(x-5,m-7,p+10,5),o.fillStyle="rgba(0,0,0,0.32)",o.fillRect(x-2,m-2,p+4,y+4),is(o,x,m,p,y),o.fillStyle="#f4efe4",o.fillRect(x,m+14,p,2),o.fillRect(x+p/2-1,m+14,2,y-14),o.fillStyle="#ffffff",o.fillRect(x-4,m+y+2,p+8,3),h()&&(l.fillStyle=c(),l.fillRect(x,m,p,y),l.fillStyle="#000",l.fillRect(x,m+14,p,2))}}else if(r===2){for(let u=0;u<8;u++)for(let d=0;d<8;d++){let f=d*64,g=u*64,x=o.createLinearGradient(0,g,0,g+64);x.addColorStop(0,"#c2e4fb"),x.addColorStop(.8,"#6ea3d2"),x.addColorStop(1,"#4a7aa8"),o.fillStyle=x,o.fillRect(f,g,64,64),t()<.35&&(o.fillStyle="rgba(255,255,255,0.3)",o.beginPath(),o.moveTo(f+6,g+64),o.lineTo(f+40,g),o.lineTo(f+58,g),o.lineTo(f+24,g+64),o.fill()),t()<.18&&(o.fillStyle="rgba(0,20,60,0.2)",o.fillRect(f,g,64,54)),o.fillStyle="#3f6c98",o.fillRect(f,g+64-9,64,9),h()&&(l.fillStyle=t()<.5?"#bcd6ff":"#ffe9b8",l.globalAlpha=.85,l.fillRect(f+2,g+4,60,49),l.globalAlpha=1)}o.fillStyle="#eef5fa";for(let u=0;u<512;u+=32)o.fillRect(u-1,0,2,512);for(let u=0;u<512;u+=64)o.fillRect(0,u,512,3);l.fillStyle="#000";for(let u=0;u<512;u+=32)l.fillRect(u-1,0,2,512)}else if(r===3){o.fillStyle="#f3efe6",o.fillRect(0,0,512,512);for(let u=0;u<8;u++){let d=u*64;o.fillStyle="rgba(0,0,0,0.28)",o.fillRect(0,d+12,512,36),is(o,0,d+14,512,32,!1),o.fillStyle="rgba(0,0,0,0.13)",o.fillRect(0,d+48,512,4);for(let f=0;f<8;f++){let g=f*64;t()<.3&&(o.fillStyle="rgba(255,255,255,0.28)",o.beginPath(),o.moveTo(g+4,d+46),o.lineTo(g+26,d+14),o.lineTo(g+40,d+14),o.lineTo(g+18,d+46),o.fill()),h()&&(l.fillStyle=c(),l.fillRect(g+2,d+14,60,32))}o.fillStyle="#f3efe6";for(let f=0;f<512;f+=16)o.fillRect(f-1,d+12,2,36)}l.fillStyle="#000";for(let u=0;u<512;u+=16)l.fillRect(u-1,0,2,512)}else{o.fillStyle="#e8dfcc",o.fillRect(0,0,512,512);for(let u=0;u<8;u++)for(let d=0;d<8;d++){let f=d*64,g=u*64;o.fillStyle="rgba(0,0,0,0.08)",o.fillRect(f,g,2,64),o.fillRect(f+62,g,2,64);for(let x of[11,36])o.fillStyle="rgba(0,0,0,0.3)",o.fillRect(f+x-1,g+5,19,48),is(o,f+x,g+6,17,46),h()&&(l.fillStyle=c(),l.fillRect(f+x,g+6,17,46));o.fillStyle="#9a8a68",o.fillRect(f+9,g+54,46,9),o.strokeStyle="#d8c9a2",o.lineWidth=1.5,o.beginPath();for(let x=0;x<4;x++)o.moveTo(f+11+x*11,g+62),o.lineTo(f+16.5+x*11,g+55),o.lineTo(f+22+x*11,g+62);o.stroke()}}return{map:Ae(s,{aniso:e}),emissiveMap:Ae(a,{aniso:e})}}function vf(r,t){let[e,i]=Te(1024,128),[n,s]=Te(1024,128);s.fillStyle="#000",s.fillRect(0,0,1024,128);for(let o=0;o<4;o++){let[a,l,h]=Ob[r*4+o],c=o*256;i.fillStyle="#cfc8bb",i.fillRect(c,0,256,128),i.fillStyle=l,i.fillRect(c,0,256,30);for(let u=0;u<16;u++)i.fillStyle=u%2?"#ffffff":l,i.fillRect(c+u*16,30,16,11);i.fillStyle="rgba(0,0,0,0.25)",i.fillRect(c,41,256,3),i.font='bold 24px "Arial Black", Impact, sans-serif',i.textAlign="center",i.textBaseline="middle",i.lineWidth=4,i.strokeStyle="rgba(0,0,0,0.55)",i.strokeText(a,c+128,16),i.fillStyle="#fff",i.fillText(a,c+128,16),s.font=i.font,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff3c0",s.fillText(a,c+128,16),i.fillStyle="#3b3b44",i.fillRect(c+10,48,160,66),is(i,c+13,51,154,60),i.font='38px "Segoe UI Emoji", sans-serif',i.fillText(h,c+50,86),i.fillText(h,c+92,90),i.fillText(h,c+134,86),s.fillStyle="rgba(255,225,160,0.75)",s.fillRect(c+13,51,154,60),i.fillStyle="#3b3b44",i.fillRect(c+184,46,56,82),is(i,c+188,50,48,76),i.fillStyle="#e8d9a8",i.fillRect(c+190,86,4,12),s.fillStyle="rgba(255,225,160,0.55)",s.fillRect(c+188,50,48,76),i.fillStyle="#9d968a",i.fillRect(c,118,180,10)}return{map:Ae(e,{aniso:t}),emissiveMap:Ae(n,{aniso:t})}}function am(r){let[t,e]=Te(256,128),[i,n]=Te(256,128);n.fillStyle="#000",n.fillRect(0,0,256,128),e.fillStyle="#e2dbcd",e.fillRect(0,0,256,128),e.fillStyle="rgba(0,0,0,0.1)";for(let s=0;s<128;s+=16)e.fillRect(0,s,256,1);e.fillStyle="rgba(0,0,0,0.18)",e.fillRect(0,0,256,6);for(let[s,o]of[[14,60],[182,60]])e.fillStyle="rgba(0,0,0,0.35)",e.fillRect(s-2,26,o+4,78),is(e,s,28,o,74),n.fillStyle="rgba(255,230,170,0.7)",n.fillRect(s,28,o,74);return e.fillStyle="#4a4036",e.fillRect(96,30,64,98),is(e,100,34,27,94),is(e,129,34,27,94),e.fillStyle="#c9a24a",e.fillRect(92,20,72,10),n.fillStyle="rgba(255,230,170,0.8)",n.fillRect(100,34,56,94),{map:Ae(t,{aniso:r}),emissiveMap:Ae(i,{aniso:r})}}function lm(r){let[t,e]=Te(256,256);e.fillStyle="#7d7f86",e.fillRect(0,0,256,256),Zl(e,256,256,3e3,r,["#74767d","#868890","#797b82","#8b8d95"]),e.fillStyle="rgba(0,0,0,0.1)";for(let i=0;i<256;i+=64)e.fillRect(i,0,2,256),e.fillRect(0,i,256,2);return Ae(t,{aniso:2})}function hm(r,t){let[e,i]=Te(256,256);return i.fillStyle="#3d4049",i.fillRect(0,0,256,256),Zl(i,256,256,2500,r,["#353840","#454852","#40434c","#4b4e58"]),i.fillStyle="#f2c230",i.fillRect(124,0,3,256),i.fillRect(130,0,3,256),i.fillStyle="#e9e9e9",i.fillRect(62,20,3,90),i.fillRect(191,20,3,90),i.fillRect(62,148,3,90),i.fillRect(191,148,3,90),i.fillStyle="rgba(0,0,0,0.25)",i.fillRect(0,0,5,256),i.fillRect(251,0,5,256),Ae(e,{aniso:t})}function cm(r,t){let[e,i]=Te(256,256);i.fillStyle="#3d4049",i.fillRect(0,0,256,256),Zl(i,256,256,2500,r,["#353840","#454852","#40434c","#4b4e58"]),i.fillStyle="#ececec";for(let n=0;n<9;n++){let s=22+n*24;i.fillRect(s,6,13,30),i.fillRect(s,220,13,30),i.fillRect(6,s,30,13),i.fillRect(220,s,30,13)}return Ae(e,{aniso:t})}function um(r,t){let[e,i]=Te(256,256);i.fillStyle="#c4c0b6",i.fillRect(0,0,256,256),Zl(i,256,256,1500,r,["#b9b5ab","#cdc9bf","#c0bcb2"]),i.fillStyle="rgba(0,0,0,0.16)";for(let n=0;n<256;n+=64)i.fillRect(n,0,2,256),i.fillRect(0,n,256,2);return Ae(e,{aniso:t})}function fm(r,t){let[e,i]=Te(256,256);i.fillStyle="#62b84f",i.fillRect(0,0,256,256);for(let n=0;n<3500;n++)i.fillStyle=["#57ab45","#70c65b","#5db34a","#7fd066","#4f9f3f"][r()*5|0],i.fillRect(r()*256,r()*256,2,3+r()*4);return Ae(e,{aniso:t})}function dm(){let[t,e]=Te(256,256),i=e.createImageData(256,256),n=i.data,s=(o,a)=>{let l=o/256*Math.PI*2,h=a/256*Math.PI*2;return Math.sin(l*3+h*2)*.5+Math.sin(l*7-h*5+1.3)*.25+Math.sin(l*2-h*9+4)*.2+Math.sin(l*13+h*11)*.1};for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=(s(a+1,o)-s(a-1,o))*2.2,h=(s(a,o+1)-s(a,o-1))*2.2,c=Math.hypot(l,h,1),u=(o*256+a)*4;n[u]=(-l/c*.5+.5)*255,n[u+1]=(-h/c*.5+.5)*255,n[u+2]=(1/c*.5+.5)*255,n[u+3]=255}return e.putImageData(i,0,0),Ae(t,{srgb:!1,aniso:4})}function pm(){let[r,t]=Te(128,128),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ae(r,{repeat:!1})}function gm(r){let[t,e,i,n,s]=_f[r%_f.length],[o,a]=Te(512,256),l=a.createLinearGradient(0,0,512,256);l.addColorStop(0,n),l.addColorStop(1,"#ffffff"),a.fillStyle=n,a.fillRect(0,0,512,256),a.globalAlpha=.25,a.fillStyle=l,a.fillRect(0,0,512,256),a.globalAlpha=1,a.save(),a.translate(110,128),a.fillStyle="rgba(255,255,255,0.22)";for(let c=0;c<12;c++)a.rotate(Math.PI/6),a.beginPath(),a.moveTo(0,0),a.lineTo(260,-30),a.lineTo(260,30),a.fill();a.restore(),a.textAlign="center",a.textBaseline="middle",a.font='150px "Segoe UI Emoji", sans-serif',a.fillText(t,112,136),a.lineJoin="round",a.strokeStyle="rgba(0,0,0,0.6)",a.fillStyle=s;let h=52;for(a.font=`900 ${h}px "Arial Black", Impact, sans-serif`;a.measureText(e).width>280&&h>20;)h-=2,a.font=`900 ${h}px "Arial Black", Impact, sans-serif`;for(a.lineWidth=8,a.strokeText(e,355,96),a.fillText(e,355,96),h=34,a.font=`900 ${h}px "Arial Black", Impact, sans-serif`;a.measureText(i).width>280&&h>14;)h-=2,a.font=`900 ${h}px "Arial Black", Impact, sans-serif`;return a.lineWidth=6,a.fillStyle="#ffffff",a.strokeText(i,355,162),a.fillText(i,355,162),a.strokeStyle="#fff",a.lineWidth=10,a.strokeRect(5,5,502,246),Ae(o,{repeat:!1,aniso:4})}function Ci(r,{w:t=512,h:e=128,color:i="#fff",stroke:n="#222",bg:s=null,font:o='Impact, "Arial Black", sans-serif',size:a=90,italic:l=!0}={}){let[h,c]=Te(t,e);s&&(c.fillStyle=s,c.fillRect(0,0,t,e)),c.textAlign="center",c.textBaseline="middle",c.lineJoin="round";let u=a,d=()=>{c.font=`${l?"italic ":""}900 ${u}px ${o}`};for(d();c.measureText(r).width>t-30&&u>12;)u-=3,d();return c.lineWidth=Math.max(6,u*.2),c.strokeStyle=n,c.strokeText(r,t/2,e/2+2),c.fillStyle=i,c.fillText(r,t/2,e/2+2),Ae(h,{repeat:!1})}var rm,Ob,_f,mm,Is=wt(()=>{ee();rm=["#ffd98a","#ffe9b8","#fff2d6","#ffc56e","#cfe6ff","#ffe0a0"];Ob=[["PIZZA","#e8452c","\u{1F355}"],["TOYS","#2c9be8","\u{1F9F8}"],["ICE CREAM","#ff7eb6","\u{1F366}"],["COMICS","#8a4be8","\u{1F4A5}"],["PETS","#35b85a","\u{1F436}"],["DONUTS","#ff9a1f","\u{1F369}"],["BOOKS","#1fb8a6","\u{1F4DA}"],["TACOS","#e8b01f","\u{1F32E}"]];_f=[["\u{1F355}","EAT MORE","PIZZA!","#e8452c","#ffe14d"],["\u{1F996}","DINO DENTIST","ROAR-ING SMILES!","#2fa84f","#ffffff"],["\u{1F34C}","BANANA PHONE","RING RING!","#ffd61f","#7a3cc9"],["\u{1F431}","CAT YOGA","MEOW-MASTE","#ff7eb6","#ffffff"],["\u{1F9E6}","STINKY SOCKS","50% SMELLIER!","#1fb8a6","#fff27a"],["\u{1F680}","MOON BURGERS","OUT OF THIS WORLD","#3a3fd1","#ffd61f"],["\u{1F986}","QUACK COLA","FIZZY & QUACKY","#ff8a1f","#ffffff"],["\u{1F916}","ROBOT HUGS","BEEP BOOP SQUEEZE","#8a4be8","#b8ffea"]],mm=_f.length});function jl(r,t){ym.add(r+","+t)}var Ge,Kl,ci,Ze,Ke,ue,_e,$t,Pt,ie,Bt,Vt,Ds,ri,an,ym,Fb,Ls,Hb,Vb,Jl,bi=wt(()=>{ee();on();Is();Ge=64,Kl=20,ci=84,Ze=9,Ke=21,ue=(Ze*ci+Kl)/2,_e=(Ke*ci+Kl)/2,$t=r=>-ue+10+r*ci,Pt=r=>-_e+10+r*ci,ie=r=>-ue+20+r*ci,Bt=r=>-_e+20+r*ci,Vt={i0:3,i1:5,j0:5,j1:9,x0:ie(3),x1:ie(5)+Ge,z0:Bt(5),z1:Bt(9)+Ge},Ds=-2,ri=6,an=(r,t)=>r>=Vt.i0&&r<=Vt.i1&&t>=Vt.j0&&t<=Vt.j1,ym=new Set;Fb=(r,t)=>ym.has(r+","+t),Ls=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[],this.count=0}quad(t,e,i,n,s,o,a,l,h,c,u,d,f=1){let g=this.count;this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],i[0],i[1],i[2],n[0],n[1],n[2]);for(let y=0;y<4;y++)this.n.push(s,o,a);this.uv.push(l,h,c,h,c,u,l,u);let[x,m,p]=d;this.c.push(x*f,m*f,p*f,x*f,m*f,p*f,x,m,p,x,m,p),this.i.push(g,g+1,g+2,g,g+2,g+3),this.count+=4}walls(t,e,i,n,s,o,a,l,h,c,u,d=1){let f=i-t,g=n-e,x=c,m=c+(o-s)/l;this.quad([t,s,n],[i,s,n],[i,o,n],[t,o,n],0,0,1,h,x,h+f/a,m,u,d),this.quad([i,s,e],[t,s,e],[t,o,e],[i,o,e],0,0,-1,h,x,h+f/a,m,u,d),this.quad([i,s,n],[i,s,e],[i,o,e],[i,o,n],1,0,0,h,x,h+g/a,m,u,d),this.quad([t,s,e],[t,s,n],[t,o,n],[t,o,e],-1,0,0,h,x,h+g/a,m,u,d)}flat(t,e,i,n,s,o,a,l,h,c){this.quad([t,s,n],[i,s,n],[i,s,e],[t,s,e],0,1,0,o,a,l,h,c)}flatR(t,e,i,n,s,o,a,l,h,c){this.quad([t,s,e],[t,s,n],[i,s,n],[i,s,e],0,1,0,o,a,l,h,c)}flatW(t,e,i,n,s,o,a){this.flat(t,e,i,n,s,t/o,-n/o,i/o,-e/o,a)}box(t,e,i,n,s,o,a,l=1){this.walls(t,i,n,o,e,s,1,1,0,0,a,l),this.flat(t,i,n,o,s,0,0,1,1,a)}build(){let t=new be;return t.setAttribute("position",new Ot(this.p,3)),t.setAttribute("normal",new Ot(this.n,3)),t.setAttribute("uv",new Ot(this.uv,2)),t.setAttribute("color",new Ot(this.c,3)),t.setIndex(this.i),t.computeBoundingSphere(),t.computeBoundingBox(),t}},Hb=[["#c25a40","#a84c35","#d68a5e","#e6c092","#99604a","#ecd4ae","#b8503e","#d9a066"],["#f0e8d8","#dedad0","#f8eeda","#d2cabd","#efe1c6","#e2e8ee"],["#ffffff","#c4ecff","#aaffea","#ffe6b4","#d6dcff","#ffcfde","#b8f0c8"],["#ffffff","#f8ecd8","#e2ecf6","#ffdcc4","#dcf4e4","#ffe9a8"],["#efe2c8","#dfccac","#cfbd9f","#f6ecdc","#c0ccd4","#e8c8a8"]],Vb=r=>[r.r,r.g,r.b],Jl=class{constructor(t,e){this.scene=t,this.rnd=Ln(20240607),this.colliders=[],this.hash=new Map,this.HC=42,this.rooftops=[],this.billboards=[],this.props={tanks:[],acs:[],antennas:[]},this.nightMats=[],this.cityMeshes=[],this.res={ground:!1,wall:!1,ceil:!1,nx:0,nz:0,box:null},this.chunks=new Map,this.spawn=new A(0,.2,27),this._materials(e),this._ground(e),this._city()}addCollider(t,e,i,n,s,o,a=!1){let l={minX:t,minY:e,minZ:i,maxX:n,maxY:s,maxZ:o,building:a};this.colliders.push(l);let h=this.HC;for(let c=Math.floor(t/h);c<=Math.floor(n/h);c++)for(let u=Math.floor(i/h);u<=Math.floor(o/h);u++){let d=(c+100)*1e3+u+100,f=this.hash.get(d);f||(f=[],this.hash.set(d,f)),f.push(l)}return l}groundHeight(t,e){if(Math.abs(t)>ue+ri||Math.abs(e)>_e+ri)return-50;if(t>Vt.x0&&t<Vt.x1&&e>Vt.z0&&e<Vt.z1||Math.abs(t)>ue||Math.abs(e)>_e)return .2;let i=t+ue-Kl,n=e+_e-Kl,s=i-Math.floor(i/ci)*ci,o=n-Math.floor(n/ci)*ci;return s<Ge&&o<Ge&&i>=0&&n>=0?.2:0}onIsland(t,e){return Math.abs(t)<=ue+ri&&Math.abs(e)<=_e+ri}collideSphere(t,e){let i=this.res;i.ground=i.wall=i.ceil=!1,i.box=null,i.nx=i.nz=0;let n=this.HC,s=Math.floor((t.x-e)/n),o=Math.floor((t.x+e)/n),a=Math.floor((t.z-e)/n),l=Math.floor((t.z+e)/n);for(let h=s;h<=o;h++)for(let c=a;c<=l;c++){let u=this.hash.get((h+100)*1e3+c+100);if(u)for(let d=0;d<u.length;d++){let f=u[d];if(t.y-e>f.maxY||t.y+e<f.minY)continue;let g=Lt(t.x,f.minX,f.maxX),x=Lt(t.y,f.minY,f.maxY),m=Lt(t.z,f.minZ,f.maxZ),p=t.x-g,y=t.y-x,v=t.z-m,_=p*p+y*y+v*v;if(_>=e*e)continue;let C=0,E=0,T=0;if(_>1e-10){let R=Math.sqrt(_);C=p/R,E=y/R,T=v/R;let M=e-R;t.x+=C*M,t.y+=E*M,t.z+=T*M}else{let R=t.x-f.minX,M=f.maxX-t.x,b=t.z-f.minZ,I=f.maxZ-t.z,L=f.maxY-t.y,D=f.minY>.5?t.y-f.minY:1e9,U=Math.min(R,M,b,I,L,D);U===L?(E=1,t.y=f.maxY+e):U===R?(C=-1,t.x=f.minX-e):U===M?(C=1,t.x=f.maxX+e):U===b?(T=-1,t.z=f.minZ-e):U===I?(T=1,t.z=f.maxZ+e):(E=-1,t.y=f.minY-e)}E>.5?i.ground=!0:E<-.5?i.ceil=!0:(i.wall=!0,i.box=f,Math.abs(C)>Math.abs(T)?(i.nx=Math.sign(C),i.nz=0):(i.nx=0,i.nz=Math.sign(T)))}}return i}pointInside(t,e,i){let n=this.hash.get((Math.floor(t/this.HC)+100)*1e3+Math.floor(i/this.HC)+100);if(!n)return null;for(let s=0;s<n.length;s++){let o=n[s];if(t>o.minX&&t<o.maxX&&e>o.minY&&e<o.maxY&&i>o.minZ&&i<o.maxZ)return o}return null}floorBelow(t,e,i){let n=Math.max(this.groundHeight(t,i),Ds),s=this.hash.get((Math.floor(t/this.HC)+100)*1e3+Math.floor(i/this.HC)+100);if(s)for(let o=0;o<s.length;o++){let a=s[o];t>a.minX&&t<a.maxX&&i>a.minZ&&i<a.maxZ&&a.maxY<=e+.3&&a.maxY>n&&(n=a.maxY)}return n}rayDist(t,e,i,n,s,o,a){for(let l=.8;l<=a;l+=.8){if(this.pointInside(t+n*l,e+s*l,i+o*l))return l-.8;if(e+s*l<.3)return l-.4}return a}_materials(t){let e=this.rnd,i=this.mats={},n=(s,o)=>{let a=new xt({map:s.map,emissiveMap:s.emissiveMap,emissive:16777215,emissiveIntensity:0,vertexColors:!0});return this.nightMats.push([a,o]),a};for(let s=0;s<5;s++)i["f"+s]=n(om(s,e,t),1.15);i.shop0=n(vf(0,t),1.5),i.shop1=n(vf(1,t),1.5),i.lobby=n(am(t),1.3),i.roof=new xt({map:lm(e),vertexColors:!0}),i.trim=new xt({vertexColors:!0}),i.road=new xt({map:hm(e,t),vertexColors:!0}),i.cross=new xt({map:cm(e,t),vertexColors:!0}),i.walk=new xt({map:um(e,t),vertexColors:!0}),i.grass=new xt({map:fm(e,t),vertexColors:!0})}_buf(t,e,i){let n=(t/3|0)+","+(e/3|0),s=this.chunks.get(n);return s||(s={},this.chunks.set(n,s)),s[i]||(s[i]=new Ls)}_ground(t){let e=[1,1,1],i=new Ls,n=new Ls,s=new Ls,o=new Ls,a=new Ls;for(let m=0;m<=Ze;m++)for(let p=0;p<=Ke;p++){let y=$t(m),v=Pt(p);n.flat(y-10,v-10,y+10,v+10,0,0,0,1,1,e),p<Ke&&i.flat(y-10,v+10,y+10,v+74,0,0,0,1,3.2,e),m<Ze&&i.flatR(y+10,v-10,y+74,v+10,0,0,0,1,3.2,e)}let l=[.62,.61,.58];for(let m=0;m<Ze;m++)for(let p=0;p<Ke;p++){if(an(m,p))continue;let y=ie(m),v=Bt(p);s.flatW(y,v,y+Ge,v+Ge,.2,8,e),a.walls(y,v,y+Ge,v+Ge,0,.2,1,1,0,0,l)}let h=Vt;s.flatW(h.x0,h.z0,h.x1,h.z1,.2,8,e),a.walls(h.x0,h.z0,h.x1,h.z1,0,.2,1,1,0,0,l),o.flatW(h.x0+4,h.z0+4,h.x1-4,h.z1-4,.24,14,e);let c=ue,u=_e,d=ri;s.flatW(-c-d,-u-d,-c,u+d,.2,8,e),s.flatW(c,-u-d,c+d,u+d,.2,8,e),s.flatW(-c,-u-d,c,-u,.2,8,e),s.flatW(-c,u,c,u+d,.2,8,e),a.walls(-c-d,-u-d,c+d,u+d,-7,.2,1,1,0,0,[.5,.5,.52],.6);let f=(m,p)=>{let y=new tt(m.build(),p);return y.receiveShadow=!0,y.matrixAutoUpdate=!1,this.scene.add(y),y};f(i,this.mats.road),f(n,this.mats.cross),f(s,this.mats.walk),f(o,this.mats.grass),f(a,this.mats.trim);let g=dm();g.repeat.set(260,260),this.waterMat=new to({color:3117014,specular:12576511,shininess:90,normalMap:g,normalScale:new it(.7,.7)});let x=new tt(new te(9e3,9e3),this.waterMat);x.rotation.x=-Math.PI/2,x.position.y=Ds,x.receiveShadow=!1,this.scene.add(x),this.water=x}_city(){for(let t=0;t<Ke;t++)for(let e=0;e<Ze;e++)an(e,t)||this._block(e,t);for(let t of this.chunks.values())for(let e in t){let i=new tt(t[e].build(),this.mats[e]);i.castShadow=e!=="roof",i.receiveShadow=!0,i.matrixAutoUpdate=!1,this.scene.add(i),this.cityMeshes.push(i)}this.chunks=null}_block(t,e){if(!this._dry&&Fb(t,e)){let g={chunks:this.chunks,colliders:this.colliders,hash:this.hash,rooftops:this.rooftops,billboards:this.billboards,props:this.props};Object.assign(this,{chunks:new Map,colliders:[],hash:new Map,rooftops:[],billboards:[],props:{tanks:[],acs:[],antennas:[]},_dry:!0}),this._block(t,e),Object.assign(this,g,{_dry:!1});return}let i=this.rnd,n=ie(t)+3.5,s=Bt(e)+3.5;if(t===4&&e===12){let g=ie(t)+32,x=Bt(e)+32;this._building(t,e,g-22.5,x-22.5,g+22.5,x+22.5,291.6,2,new lt("#ffe2a0"),{tiers:[[0,4.6,151.6],[6,151.6,232.1],[12,232.1,291.6]],noProps:!0,spire:52});return}if(t===4&&e===10){let g=ie(t)+32,x=Bt(e)+32;this._building(t,e,g-22.5,x-22.5,g+22.5,x+22.5,46.6,1,new lt("#f2e6d0"),{noProps:!0,start:!0});return}let o=Math.exp(-(((e-12.5)/2.6)**2))*Math.exp(-(((t-4)/3.2)**2)),a=Math.exp(-(((e-18.5)/2.2)**2))*Math.exp(-(((t-4)/3)**2)),l=e>=4&&e<=10&&(t===2||t===6)?1:0,h=13+i()*26+o*(70+i()*150)+a*(60+i()*130)+l*(25+i()*30),c=h>90,u=c?i()<.55?1:2:Be(i,[1,2,2,3]),d=c?i()<.55?1:2:Be(i,[1,2,2,3]),f=g=>g===1?[[0,57]]:g===2?[[0,27],[30,57]]:[[0,18],[19.5,37.5],[39,57]];for(let[g,x]of f(u))for(let[m,p]of f(d)){let y=h*(.5+.8*i());c||(y=Math.min(y,85)),y=4.6+Math.max(2,Math.round((y-4.6)/3.5))*3.5;let v=n+g,_=n+x,C=s+m,E=s+p;x-g>=27&&i()<.25&&(i()<.5?v+=3:_-=3),p-m>=27&&i()<.25&&(i()<.5?C+=3:E-=3);let T=y>80?Be(i,[2,2,4,3,2]):y>40?Be(i,[0,1,2,3,4,1]):Be(i,[0,0,1,0,3]),R=new lt(Be(i,Hb[T]));this._building(t,e,v,C,_,E,y,T,R,{commercial:i()<(o+a>.1?.85:.5),hot:o+a,edgeW:v===n,edgeE:_===n+57})}}_building(t,e,i,n,s,o,a,l,h,c={}){let u=this.rnd,d=Vb(h),f=this._buf(t,e,"f"+l),g=this._buf(t,e,"trim"),x=this._buf(t,e,"roof"),m=(u()*8|0)/8,p=(u()*8|0)/8,y=d.map(O=>O*.72),v=[.75+u()*.25,.75+u()*.25,.75+u()*.25];c.start&&(u(),u()),c.commercial?this._buf(t,e,"shop"+(u()*2|0)).walls(i,n,s,o,.2,4.6,48,4.4,(u()*4|0)/4,0,[1,1,1],.85):this._buf(t,e,"lobby").walls(i,n,s,o,.2,4.6,12,4.4,0,0,d.map(O=>O*.5+.5),.85),g.box(i-.25,4.45,n-.25,s+.25,4.8,o+.25,y);let _=c.tiers,C=Math.min(s-i,o-n);if(!_)if(a>85&&C>=24){let O=Et=>4.6+Math.round((Et-4.6)/3.5)*3.5,$=O(a*(.5+u()*.2)),F=O(a*(.8+u()*.1)),st=C>=54?Be(u,[3,6]):3,ct=st+(C>=54?Be(u,[3,6]):3);_=[[0,4.6,$],[st,$,F],[ct,F,a]]}else _=[[0,4.6,a]];let E,T,R,M,b=a;for(let[O,$,F]of _)E=i+O,T=n+O,R=s-O,M=o-O,b=F,f.walls(E,T,R,M,$,F,24,28,m,p,d,.74),g.box(E-.35,F,T-.35,R+.35,F+.6,M+.35,y),x.flatW(E,T,R,M,F+.62,6,v),this.addCollider(E,$===4.6?0:$,T,R,F+.6,M,!0);let I=b+.62,L=R-E,D=M-T,U=(E+R)/2,H=(T+M)/2;if(this.rooftops.push({x:U,z:H,y:I,w:L,d:D,i:t,j:e}),c.spire&&this.props.antennas.push([U,I,H,c.spire,2.2]),!c.noProps){if(a<80&&L>=12&&D>=12&&u()<.55){let $=E+4+u()*(L-8),F=T+4+u()*(D-8);this.props.tanks.push([$,I,F,.9+u()*.4]),this.addCollider($-1.8,I,F-1.8,$+1.8,I+6.2,F+1.8)}let O=1+(u()*3|0);for(let $=0;$<O;$++)this.props.acs.push([E+2+u()*(L-4),I,T+2+u()*(D-4),1.2+u()*1.6,.9+u()*.8]);if(a>100&&u()<.75&&this.props.antennas.push([U,I,H,12+u()*22,.5]),(c.hot>.2||u()<.06)&&a>34&&o-n>=18&&(c.edgeE||c.edgeW)&&u()<.5){let $=Math.min(24,o-n-3),F=$/2,st=c.edgeE;this.billboards.push({x:st?s+.5:i-.5,y:8+F/2+u()*Math.min(14,a-F-12),z:(n+o)/2,dir:st?1:-1,w:$,h:F})}}}}});var Qe,_m,hr,Gb,Ql,vm=wt(()=>{ee();on();Qe=r=>new lt(r),_m={day:{top:Qe("#2f7fe0"),hor:Qe("#bfe4ff"),sun:Qe("#fff3d8"),sunI:3,hs:Qe("#d4e9ff"),hg:Qe("#9a9c88"),hi:1.55,fog:Qe("#c3e2fa"),night:0,dir:new A(.45,.8,.4).normalize()},sunset:{top:Qe("#4a4aa8"),hor:Qe("#ffb07a"),sun:Qe("#ffad6b"),sunI:2.4,hs:Qe("#ffcdb0"),hg:Qe("#77627a"),hi:1.2,fog:Qe("#f2b693"),night:.45,dir:new A(.85,.28,.35).normalize()},night:{top:Qe("#070d30"),hor:Qe("#27367a"),sun:Qe("#a6bcff"),sunI:1.5,hs:Qe("#93a6f2"),hg:Qe("#4c4c7c"),hi:1.8,fog:Qe("#1b2758"),night:1,dir:new A(-.4,.75,-.3).normalize()}},hr=[[0,"day"],[.46,"day"],[.55,"sunset"],[.63,"night"],[.88,"night"],[.94,"sunset"],[1,"day"]],Gb=420,Ql=class{constructor(t){this.scene=t,this.tod=.08,this.night=0,this.dir=new A(.45,.8,.4).normalize(),t.fog=new ml(12837626,170,1750),this.hemi=new Ll(13953535,10132616,1.5),t.add(this.hemi),this.sun=new Dl(16774104,3),this.sun.castShadow=!0;let e=this.sun.shadow.camera;e.left=-75,e.right=75,e.top=75,e.bottom=-75,e.near=10,e.far=620,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.35,t.add(this.sun),t.add(this.sun.target),this.uniforms={top:{value:Qe("#2f7fe0")},hor:{value:Qe("#bfe4ff")},sunDir:{value:this.dir.clone()},sunCol:{value:Qe("#fff3d8")},stars:{value:0},time:{value:0}};let i=new Ve({uniforms:this.uniforms,side:gi,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`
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
        }`});this.dome=new tt(new je(50,24,16),i),this.dome.frustumCulled=!1,this.dome.renderOrder=1e3,t.add(this.dome),this._a=new lt,this.cur={sunI:3,hi:1.5}}setShadows(t){this.sun.castShadow=t>0,t>0&&this.sun.shadow.mapSize.x!==t&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}update(t,e,i,n){this.tod=(this.tod+t/Gb)%1;let s=0;for(;s<hr.length-2&&this.tod>=hr[s+1][0];)s++;let o=_m[hr[s][1]],a=_m[hr[s+1][1]],l=(this.tod-hr[s][0])/(hr[s+1][0]-hr[s][0]);l=l*l*(3-2*l);let h=this.uniforms;h.top.value.copy(o.top).lerp(a.top,l),h.hor.value.copy(o.hor).lerp(a.hor,l),h.sunCol.value.copy(o.sun).lerp(a.sun,l),this.dir.copy(o.dir).lerp(a.dir,l).normalize(),h.sunDir.value.copy(this.dir),this.night=Hi(o.night,a.night,l),h.stars.value=Math.max(0,this.night-.4)*1.6,h.time.value=n,this.scene.fog.color.copy(o.fog).lerp(a.fog,l),this.hemi.color.copy(o.hs).lerp(a.hs,l),this.hemi.groundColor.copy(o.hg).lerp(a.hg,l),this.hemi.intensity=Hi(o.hi,a.hi,l),this.sun.color.copy(o.sun).lerp(a.sun,l),this.sun.intensity=Hi(o.sunI,a.sunI,l);let c=Math.round(e.x/4)*4,u=Math.round(e.y/4)*4,d=Math.round(e.z/4)*4;this.sun.target.position.set(c,u,d),this.sun.position.set(c+this.dir.x*300,u+this.dir.y*300,d+this.dir.z*300),this.dome.position.copy(i.position)}}});var ji,bf,th,eh,bm=wt(()=>{ee();Is();ji=1500,bf=[16731501,16765501,4054148,4040191,12086271,16747069,16777215],th=new lt,eh=class{constructor(t){this.scene=t,this.shake=0,this.n=0,this.pos=new Float32Array(ji*3),this.col=new Float32Array(ji*3),this.size=new Float32Array(ji),this.alpha=new Float32Array(ji),this.vel=new Float32Array(ji*3),this.life=new Float32Array(ji),this.max=new Float32Array(ji),this.grav=new Float32Array(ji),this.drag=new Float32Array(ji),this.s0=new Float32Array(ji),this.grow=new Float32Array(ji);let e=new be;e.setAttribute("position",new Ee(this.pos,3)),e.setAttribute("aColor",new Ee(this.col,3)),e.setAttribute("aSize",new Ee(this.size,1)),e.setAttribute("aAlpha",new Ee(this.alpha,1)),this.uniforms={uScale:{value:600}};let i=new Ve({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aColor; attribute float aSize; attribute float aAlpha; uniform float uScale; varying vec3 vC; varying float vA;
        void main(){ vC = aColor; vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = aSize * uScale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vC; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5 || vA <= 0.0) discard; gl_FragColor = vec4(vC, smoothstep(0.5, 0.38, d) * vA);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.points=new yl(e,i),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.words=[],this.texCache=new Map;for(let n=0;n<12;n++){let s=new jr(new sr({transparent:!0,depthTest:!1,fog:!1}));s.visible=!1,s.renderOrder=999,t.add(s),this.words.push({s,t:0,life:0,size:1,vy:0})}}spawn(t,e,i,n,s,o,a,l,h,c=0,u=0,d=0){let f=this.n;this.n=(this.n+1)%ji,this.pos[f*3]=t,this.pos[f*3+1]=e,this.pos[f*3+2]=i,this.vel[f*3]=n,this.vel[f*3+1]=s,this.vel[f*3+2]=o,th.set(h),this.col[f*3]=th.r,this.col[f*3+1]=th.g,this.col[f*3+2]=th.b,this.life[f]=a,this.max[f]=a,this.s0[f]=l,this.grav[f]=c,this.drag[f]=u,this.grow[f]=d}burst(t,e,i={}){let n=i.colors||[16777215],s=i.speed||6,o=i.up||0,a=i.life||.7,l=i.size||.35;for(let h=0;h<e;h++){let c=Math.random()*Math.PI*2,u=i.flat?0:Math.random()*2-1,d=Math.sqrt(1-u*u),f=s*(.35+Math.random()*.65);this.spawn(t.x,t.y,t.z,Math.cos(c)*d*f,u*f+o,Math.sin(c)*d*f,a*(.6+Math.random()*.6),l*(.6+Math.random()*.8),n[Math.random()*n.length|0],i.grav!=null?i.grav:12,i.drag||.5,i.grow||0)}}confetti(t,e=90){this.burst(t,e,{colors:bf,speed:13,up:9,grav:14,life:1.8,size:.4,drag:1.2})}dust(t,e=16){this.burst(t,e,{colors:[14209732,12564648],speed:5,flat:!0,up:1,grav:-1,life:.6,size:.7,drag:2.5,grow:1.5})}splash(t,e=50){this.burst(t,e,{colors:[12576511,16777215,8373493],speed:9,up:11,grav:22,life:1.1,size:.5})}sparkle(t,e=16769357,i=10){this.burst(t,i,{colors:[e,16777215],speed:5,up:2,grav:4,life:.5,size:.3})}firework(t){let e=bf[Math.random()*bf.length|0];this.burst(t,110,{colors:[e,16777215],speed:24,grav:7,life:1.6,size:.9,drag:1.4})}pop(t,e,i="#ffe14d",n=3.2){let s=this.words.find(l=>!l.s.visible);s||(s=this.words.reduce((l,h)=>l.t>h.t?l:h));let o=t+i,a=this.texCache.get(o);a||(a=Ci(t,{color:i,stroke:"#1d1530",w:512,h:160,size:110}),this.texCache.set(o,a)),s.s.material.map=a,s.s.material.opacity=1,s.s.material.rotation=(Math.random()-.5)*.4,s.s.position.set(e.x,e.y,e.z),s.s.visible=!0,s.t=0,s.life=1,s.size=n}update(t,e,i){this.uniforms.uScale.value=i/(2*Math.tan(e.fov*Math.PI/360));let{pos:n,vel:s,life:o,max:a,size:l,alpha:h,s0:c,grav:u,drag:d,grow:f}=this;for(let x=0;x<ji;x++){if(o[x]<=0){h[x]!==0&&(h[x]=0,l[x]=0);continue}o[x]-=t;let m=x*3,p=Math.max(0,1-d[x]*t);s[m]*=p,s[m+2]*=p,s[m+1]=s[m+1]*p-u[x]*t,n[m]+=s[m]*t,n[m+1]+=s[m+1]*t,n[m+2]+=s[m+2]*t;let y=Math.max(0,o[x]/a[x]);h[x]=Math.min(1,y*2.5),l[x]=c[x]*(1+f[x]*(1-y))}let g=this.points.geometry;g.attributes.position.needsUpdate=!0,g.attributes.aSize.needsUpdate=!0,g.attributes.aAlpha.needsUpdate=!0,g.attributes.aColor.needsUpdate=!0;for(let x of this.words){if(!x.s.visible)continue;x.t+=t;let m=x.t/x.life;if(m>=1){x.s.visible=!1;continue}let p=m<.2?m/.2*1.25:1.25-Math.min(1,(m-.2)/.15)*.25,y=x.s.position.distanceTo(e.position),v=x.size*p*Math.max(1,y/16);x.s.scale.set(v*3.2,v,1),x.s.position.y+=t*1.6,x.s.material.opacity=m>.65?1-(m-.65)/.35:1}this.shake=Math.max(0,this.shake-t*2.5)}}});function lo(r,t){let e=Mm.get(r);return e||(e=t(),Mm.set(r,e)),e}function Gt(r,t={}){return new Ri({color:r,roughness:.55,metalness:0,...t})}function G(r,t,e,i=0,n=0,s=0,o=1,a=o,l=o){let h=new tt(t,e);return h.position.set(i,n,s),h.scale.set(o,a,l),h.castShadow=!0,r.add(h),h}function oi(r,t=0,e=0,i=0){let n=new Wt;return n.position.set(t,e,i),r.add(n),n}function Ui(r,t=.035){let e=[];r.traverse(i=>{i.isMesh&&!i.userData.noOutline&&!i.material.transparent&&e.push(i)});for(let i of e){i.geometry.boundingSphere||i.geometry.computeBoundingSphere();let n=i.geometry.boundingSphere.radius*Math.max(i.scale.x,i.scale.y,i.scale.z)||1,s=new tt(i.geometry,Wb);s.scale.setScalar(1+t/n),s.userData.noOutline=!0,i.add(s)}}function zs(r,t,e=15909526){let i=new Wt,n=Gt(r),s=Gt(t),o=Gt(e,{roughness:.6}),a=Gt(1643302),l=Gt(3812388),h=oi(i,0,.8,0);G(h,Mf(.25,.3),n,0,.27,0),G(h,Me(.262,.262,.09,14),s,0,.07,0),G(h,Me(.258,.2,.24,14),s,0,-.05,0);let c=oi(h,0,.76,0);G(c,ui(.36,20,16),o,0,0,0,1,.96,1),G(c,new je(.375,20,8,0,Math.PI*2,0,Math.PI*.5),n,0,.04,0).scale.set(1,.85,1),G(c,j(.5,.05,.3),n,0,.08,.38).rotation.x=.12,G(c,ui(.06),o,0,-.04,.35);let d=[];for(let M of[-1,1]){let b=G(c,ui(.055),a,M*.13,0,.32,1,1.12,.6);b.userData.noOutline=!0,d.push(b)}let f=G(c,new ts(.1,.022,6,12,Math.PI),a,0,-.1,.33);f.rotation.z=Math.PI,f.userData.noOutline=!0;let g=(M,b,I,L,D,U,H,O,$)=>{let F=oi(h,M,b,0);G(F,Mf(I,L),H,0,-(L/2+I)+.02,0);let st=oi(F,0,-(L+I*2)+.06,0);G(st,Mf(D,U),H,0,-(U/2+D)+.03,0);let ct=$?G(st,ui(.14),O,0,-(U+D*2)+.02,.05,1,.75,1.35):G(st,ui(.095),O,0,-(U+D*2)+.04,0);return[F,st,ct]},[x,m,p]=g(.315,.45,.08,.2,.075,.18,n,o,!1),[y,v,_]=g(-.315,.45,.08,.2,.075,.18,n,o,!1),[C,E]=g(.13,.02,.1,.2,.09,.2,s,l,!0),[T,R]=g(-.13,.02,.1,.2,.09,.2,s,l,!0);return Ui(i,.03),{root:i,body:h,head:c,armL:x,armR:y,elbowL:m,elbowR:v,handL:p,handR:_,legL:C,legR:T,kneeL:E,kneeR:R,eyes:d,mA:n,mB:s}}var Mm,ui,j,Me,ih,Mf,ns,Wb,ss=wt(()=>{ee();Mm=new Map;ui=(r,t=16,e=12)=>lo(`s${r},${t},${e}`,()=>new je(r,t,e)),j=(r,t,e)=>lo(`b${r},${t},${e}`,()=>new gt(r,t,e)),Me=(r,t,e,i=12)=>lo(`c${r},${t},${e},${i}`,()=>new xe(r,t,e,i)),ih=(r,t,e=12)=>lo(`k${r},${t},${e}`,()=>new Fi(r,t,e)),Mf=(r,t)=>lo(`p${r},${t}`,()=>new Qr(r,t,4,10)),ns=(r,t,e=8,i=24)=>lo(`t${r},${t},${e},${i}`,()=>new ts(r,t,e,i));Wb=new yt({color:1643302,side:gi})});var Us,Xb,wm,qb,Yb,bn,Em,nh,Sm,sh,Tm=wt(()=>{ee();on();ss();bi();Us=.7,Xb=32,wm=9,qb=14,Yb=11,bn=new A,Em=new A,nh=new $e,Sm=new Je,sh=class{constructor(t,e,i,n,s=15217964,o=2915304){this.scene=t,this.world=e,this.fx=i,this.audio=n,this.pos=e.spawn.clone(),this.vel=new A,this.center=new A,this.yaw=0,this.state="air",this.airTime=1,this.coyote=0,this.speed=0,this.c={ground:!1,wall:!1,nx:0,nz:0,box:null},this.wallImpact=0,this.wn=new A(1,0,0),this.mant={from:new A,to:new A,t:0,dur:.3,keep:4},this.squash=0,this.animT=0,this.runPh=0,this.car=null,this.props=null,this.events=[],this.setColors(s,o),this.blob=new tt(new xi(.75,20),new yt({color:0,transparent:!0,opacity:.35,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.blob.renderOrder=2,t.add(this.blob)}setColors(t,e){this.model&&this.scene.remove(this.model.root),this.model=zs(t,e),this.model.root.scale.setScalar(.88),this.scene.add(this.model.root)}setNight(t){let e=this.model;e.mA.emissive.copy(e.mA.color),e.mB.emissive.copy(e.mB.color),e.mA.emissiveIntensity=e.mB.emissiveIntensity=t*.28}teleport(t){this.pos.copy(t),this.vel.set(0,0,0),this.state="air",this.airTime=1}update(t,e,i){let n=this.vel,s=this.pos,o=Math.sin(i.yaw),a=Math.cos(i.yaw),l=-o*e.moveY+a*e.moveX,h=-a*e.moveY-o*e.moveX,c=Math.hypot(l,h);this.wallImpact=0;let u=-n.y;switch(this.state){case"ground":this._ground(t,e,l,h,c);break;case"air":this._air(t,e,l,h,c,u);break;case"mantle":this._mantleStep(t);break;case"drive":this.car.seat(s),n.copy(this.car.vel),this.yaw=this.car.yaw;break}let d=this.state!=="drive"&&this.state!=="mantle";if(d&&this._dynamic(),d&&s.y<Ds+.3){Em.set(s.x,Ds+.2,s.z),this.fx.splash(Em,50),this.audio.splash();let f=ue+ri-1.5,g=_e+ri-1.5;s.set(Lt(s.x,-f,f),.2,Lt(s.z,-g,g)),n.set(0,0,0),this.state="air",this.airTime=0}s.x>ue+980&&(s.x=ue+980,n.x>0&&(n.x=0)),this.center.set(s.x,s.y+Us,s.z),this.speed=n.length(),this._animate(t,c)}enterCar(t){this.car=t,t.driven=!0,this.state="drive",t.seat(this.pos),this.vel.set(0,0,0)}exitCar(){let t=this.car;t.driven=!1,t.exitSpot(this.pos),this.vel.set(t.vel.x*.4,5,t.vel.z*.4),this.yaw=t.yaw,this.state="air",this.airTime=0}_move(t){let e=this.vel,i=this.pos,n=this.world,s=Lt(Math.ceil(e.length()*t/.45),1,6),o=t/s,a=!1,l=!1,h=0,c=0,u=null;for(let f=0;f<s;f++){i.addScaledVector(e,o),bn.set(i.x,i.y+Us,i.z);let g=n.collideSphere(bn,Us);if(i.set(bn.x,bn.y-Us,bn.z),g.ground&&(a=!0,e.y<0&&(e.y=0)),g.ceil&&e.y>0&&(e.y=0),g.wall){l=!0,h=g.nx,c=g.nz,u=g.box;let m=e.x*h+e.z*c;m<0&&(this.wallImpact=Math.max(this.wallImpact,-m),e.x-=h*m,e.z-=c*m)}let x=n.groundHeight(i.x,i.z);x>-10&&i.y<=x&&(i.y=x,a=!0,e.y<0&&(e.y=0))}let d=this.c;d.ground=a,d.wall=l,d.nx=h,d.nz=c,d.box=u}_ground(t,e,i,n,s){let o=this.vel,a=e.sprint?qb:wm;if(o.x=Ne(o.x,i*a,12,t),o.z=Ne(o.z,n*a,12,t),o.y=-3,s>.1&&(this.yaw=lr(this.yaw,Math.atan2(i,n),1-Math.exp(-14*t))),e.jumpPressed){o.y=Yb,this.state="air",this.airTime=0,this.squash=-.3,this.audio.jump(),this.events.push("jump"),this._move(t);return}this._move(t);let l=this.c;if(l.wall&&l.box&&-(i*l.nx+n*l.nz)>.5){let h=l.box.maxY-this.pos.y;if(h>.3&&h<1.6&&this._mantle(l.nx,l.nz,l.box.maxY))return}l.ground?this.coyote=0:(this.coyote+=t,this.coyote>.12&&(this.state="air",this.airTime=.2,o.y=Math.max(o.y,-1)))}_air(t,e,i,n,s,o){let a=this.vel;this.airTime+=t,a.y=Math.max(-60,a.y-Xb*t);let l=Math.hypot(a.x,a.z);if(s>.05){a.x+=i*22*t,a.z+=n*22*t;let c=Math.hypot(a.x,a.z),u=Math.max(l,wm);c>u&&(a.x*=u/c,a.z*=u/c)}l>2&&(this.yaw=lr(this.yaw,Math.atan2(a.x,a.z),1-Math.exp(-9*t))),this._move(t);let h=this.c;if(h.ground){this._land(o);return}if(h.wall&&h.box){let c=h.box.maxY-this.pos.y,u=-(i*h.nx+n*h.nz);c>.3&&c<2&&(u>.2||this.wallImpact>2.5)&&this._mantle(h.nx,h.nz,h.box.maxY)}}_mantle(t,e,i){let n=this.pos,s=this.vel,o=this.world,a=n.x-t*1.6,l=n.z-e*1.6;if(!o.pointInside(a,i-.1,l)||o.pointInside(a,i+.9,l)||o.pointInside(a,i+1.8,l))return!1;let h=this.mant,c=i-n.y;return h.from.copy(n),h.to.set(a,i+.03,l),h.t=0,h.dur=.25+Lt(c,0,2)*.08,h.keep=Lt(Math.hypot(s.x,s.z),2,6),this.wn.set(t,0,e),this.state="mantle",this.yaw=Math.atan2(-t,-e),s.set(0,0,0),this.audio.hup(),!0}_mantleStep(t){let e=this.mant,i=this.pos;e.t+=t;let n=Math.min(1,e.t/e.dur),s=ao(Math.min(1,n*1.6)),o=ao(Lt((n-.25)/.75,0,1));i.set(Hi(e.from.x,e.to.x,o),Hi(e.from.y,e.to.y,s)+Math.sin(n*Math.PI)*.2,Hi(e.from.z,e.to.z,o)),n>=1&&(this.state="ground",this.coyote=0,this.squash=.12,this.vel.set(-this.wn.x*e.keep,0,-this.wn.z*e.keep))}_land(t){this.state="ground",this.coyote=0,this.squash=Lt(t/40,.1,.5),t>22?(this.fx.dust(this.pos,18),this.audio.land(!0),this.fx.shake=Math.min(.8,t/60)):t>6&&(this.audio.land(!1),this.fx.dust(this.pos,6))}_dynamic(){if(!this.props)return;bn.set(this.pos.x,this.pos.y+Us,this.pos.z),(this.props.dynamic(bn,Us,this.vel)||this.car&&this.car.pushOut(bn,Us,this.vel))&&this.pos.set(bn.x,bn.y-Us,bn.z)}_animate(t,e){let i=this.model,n=this.vel,s=this.pos,o=this.state,a=this.animT+=t,l=Math.hypot(n.x,n.z),h=0,c=.12,u=0,d=-.12,f=-.2,g=-.2,x=0,m=0,p=0,y=0,v=0,_=0,C=0,E=0;if(o==="ground")if(l>1){this.runPh+=l*t*1.05;let H=this.runPh,O=Math.sin(H),$=Math.min(1,l/9);x=O*$,m=-O*$,p=Math.max(0,-Math.cos(H))*1.2*$,y=Math.max(0,Math.cos(H))*1.2*$,h=-O*.8*$,u=O*.8*$,f=g=-.9*$-.2,v=.06+l*.01,_=Math.abs(O)*.06}else h=Math.sin(a*1.6)*.05,u=-h,_=Math.sin(a*2.2)*.012,E=Math.sin(a*.7)*.05;else if(o==="air")if(n.y>2)c=1.6,d=-1.6,x=-.9,p=1.3,m=.4,y=.3,v=.1;else{let H=Math.sin(a*12);c=1.3+H*.3,d=-1.3+H*.3,x=Math.sin(a*10)*.4,m=-x,p=y=.5}else if(o==="mantle"){let H=Math.min(1,this.mant.t/this.mant.dur),O=Math.sin(H*Math.PI);h=u=Hi(-2.7,-.4,H),c=.25,d=-.25,f=g=-.2-O*.8,x=-.2-O*1.3,m=x+.5,p=y=O*1.6,C=O*.35}else if(o==="drive"){let H=this.car.steer;h=-1.25+H*.35,u=-1.25-H*.35,c=.12,d=-.12,f=g=-.45,x=m=-1.45,p=y=1.15}let T=1-Math.exp(-18*t),R=(H,O,$,F)=>{H.rotation.x+=(O-H.rotation.x)*T,H.rotation.y+=($-H.rotation.y)*T,H.rotation.z+=(F-H.rotation.z)*T};R(i.armL,h,0,c),R(i.armR,u,0,d),R(i.elbowL,f,0,0),R(i.elbowR,g,0,0),R(i.legL,x,0,0),R(i.legR,m,0,0),R(i.kneeL,p,0,0),R(i.kneeR,y,0,0),i.body.rotation.x+=(v-i.body.rotation.x)*T,i.body.position.y=.8+_,i.head.rotation.x+=(E-i.head.rotation.x)*T;let M=a%3.4<.12?.15:1.12;for(let H of i.eyes)H.scale.y+=(M-H.scale.y)*.5;let b=i.root;b.position.copy(s),o==="drive"?(nh.set(this.car.pitch,this.car.yaw,this.car.roll,"YXZ"),b.quaternion.setFromEuler(nh)):(nh.set(C,this.yaw,0,"YXZ"),Sm.setFromEuler(nh),b.quaternion.slerp(Sm,1-Math.exp(-14*t))),this.squash=Ne(this.squash,0,9,t);let I=.88,L=this.squash;b.scale.set(I*(1+L*.35),I*(1-L*.5),I*(1+L*.35)),b.updateMatrixWorld(!0);let D=this.world.floorBelow(s.x,s.y+.5,s.z),U=s.y-D;this.blob.position.set(s.x,D+.06,s.z),this.blob.scale.setScalar(Lt(1.25-U*.012,.5,1.25)),this.blob.material.opacity=Lt(.4-U*.004,.12,.4),this.blob.visible=D>Ds+.1&&o!=="drive"}}});var rh,Am=wt(()=>{ee();on();rh=class{constructor(t,e){this.camera=t,this.world=e,this.yaw=Math.PI,this.pitch=.3,this.dist=9,this.idle=5,this.target=new A,this.first=!0,this.fov=62,this.sens=1}update(t,e,i,n){let s=e.mouseDX,o=e.mouseDY;s||o||e.lookX||e.lookY?(this.yaw-=s*.0026*this.sens+e.lookX*2.4*t,this.pitch+=o*.0022*this.sens+e.lookY*1.6*t,this.idle=0):this.idle+=t;let a=i.vel,l=Math.hypot(a.x,a.z),h=i.state,c=h==="drive";if(this.idle>(c?.3:.9)&&l>4){let E=-Math.sin(this.yaw),T=-Math.cos(this.yaw);if((a.x*E+a.z*T)/l>-.4){let M=(c?3.4:h==="air"?2.4:1.3)*Lt(l/12,.3,1);this.yaw=lr(this.yaw,Math.atan2(-a.x,-a.z),1-Math.exp(-M*t))}this.pitch=Ne(this.pitch,.3,.8,t)}this.pitch=Lt(this.pitch,-.7,1.3);let u=i.pos.x,d=i.pos.y+1.55,f=i.pos.z;if(this.first)this.target.set(u,d,f),this.first=!1;else{let E=1-Math.exp(-16*t);this.target.x+=(u-this.target.x)*E,this.target.y+=(d-this.target.y)*E,this.target.z+=(f-this.target.z)*E}let g=Lt(8.5+i.speed*.075,8.5,12.5)+(c?2:0),x=Math.cos(this.pitch),m=Math.sin(this.yaw)*x,p=Math.sin(this.pitch),y=Math.cos(this.yaw)*x,v=Math.max(1.6,this.world.rayDist(this.target.x,this.target.y,this.target.z,m,p,y,g+.6)-.5);this.dist=v<this.dist?Ne(this.dist,v,30,t):Ne(this.dist,Math.min(v,g),3.5,t);let _=this.camera;_.position.set(this.target.x+m*this.dist,this.target.y+p*this.dist,this.target.z+y*this.dist),n>0&&(_.position.x+=(Math.random()-.5)*n*.5,_.position.y+=(Math.random()-.5)*n*.5),_.lookAt(this.target.x,this.target.y+.4,this.target.z);let C=62+Lt(i.speed-12,0,34)*.5;this.fov=Ne(this.fov,C,4,t),Math.abs(_.fov-this.fov)>.05&&(_.fov=this.fov,_.updateProjectionMatrix())}}});function na(r,t=!1){let e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new be,h=0;for(let c=0;c<r.length;++c){let u=r[c],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+c);c+=r[d].attributes.position.count}l.setIndex(u)}for(let c in s){let u=Rm(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[c].length;++x)f.push(o[c][x][d]);let g=Rm(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Rm(r){let t,e,i,n=-1,s=0;for(let h=0;h<r.length;++h){let c=r[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let o=new t(s),a=new Ee(o,e,i),l=0;for(let h=0;h<r.length;++h){let c=r[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=c.count;d<f;d++)for(let g=0;g<e;g++){let x=c.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(c.array,l);l+=c.count*e}return n!==void 0&&(a.gpuType=n),a}var Cm=wt(()=>{ee()});function ln(r){let t=[],e=[],i=[];for(let[n,s]of r){let o=n.index?n.toNonIndexed():n;n.index||o.computeVertexNormals();let a=o.attributes.position.array,l=o.attributes.normal.array;s!=null&&rs.set(s);for(let h=0;h<a.length;h+=3)t.push(a[h],a[h+1],a[h+2]),e.push(l[h],l[h+1],l[h+2]),s==null?i.push(-1,0,0):i.push(rs.r,rs.g,rs.b)}return{pos:t,nor:e,col:i}}var Ef,$b,rs,Zb,Kb,Jb,jb,Pm,Im,Ie,Dn,wf,Qi,ho,Qb,tM,eM,Lm,oh,ah,Dm=wt(()=>{ee();on();bi();Ef=7,$b=r=>Lt(Math.floor((r+_e)/(2*_e)*Ef),0,Ef-1),rs=new lt,Zb=new he,Kb=new Je,Jb=new A,jb=new A,Pm=new $e,Im=(r,t,e,i,n,s,o)=>(Pm.set(0,o,0),Zb.compose(Jb.set(r,t,e),Kb.setFromEuler(Pm),jb.set(i,n,s))),Ie=(r,t,e,i=0,n=0,s=0)=>new gt(r,t,e).translate(i,n,s),Dn=(r,t,e,i)=>new xe(r,t,e,i);wf=11104575,Qi=3093568,ho={bench:ln([[Ie(1.8,.08,.5,0,.48,.02),wf],[Ie(1.8,.42,.07,0,.84,-.24),wf],[Ie(.08,.64,.54,-.86,.32,0),Qi],[Ie(.08,.64,.54,.86,.32,0),Qi]]),bin:ln([[Dn(.3,.25,.85,8).translate(0,.43,0),3116891],[Dn(.33,.33,.1,8).translate(0,.9,0),Qi]]),hydrant:ln([[Dn(.15,.19,.6,6).translate(0,.3,0),14826030],[new Fi(.17,.2,6).translate(0,.7,0),14826030],[Dn(.07,.07,.52,5).rotateZ(Math.PI/2).translate(0,.42,0),14278114]]),mailbox:ln([[Ie(.56,.75,.5,0,.9,0),2381496],[Dn(.28,.28,.5,8).rotateX(Math.PI/2).translate(0,1.27,0),2381496],[Ie(.57,.1,.51,0,1.02,0),16777215],[Ie(.5,.52,.08,0,.26,-.18),1785738],[Ie(.5,.52,.08,0,.26,.18),1785738]]),news:ln([[Ie(.46,.9,.4,0,.45,0),null],[Ie(.5,.06,.44,0,.93,0),Qi],[Ie(.3,.3,.02,0,.6,.21),14674418]]),planter:ln([[Ie(1.5,.5,.7,0,.25,0),12169894],[new Rs(.5,0).scale(1.35,.7,.62).translate(0,.72,0),5221958],...[[-.45,.1],[-.1,-.12],[.2,.14],[.5,-.05]].map(([r,t])=>[new Sl(.12).translate(r,1.02,t),null])]),grate:ln([[new te(1.5,1.5).rotateX(-Math.PI/2).translate(0,.03,0),4869976]]),shelter:ln([[Ie(3.6,.1,1.5,0,2.5,0),2923496],[Ie(3.4,1.7,.05,0,1.35,-.68),12575733],[Ie(.06,1.7,1.2,-1.72,1.35,0),16763167],...[[-1.72,-.68],[1.72,-.68],[-1.72,.68],[1.72,.68]].map(([r,t])=>[Ie(.08,2.5,.08,r,1.25,t),Qi]),[Ie(2.4,.08,.4,.2,.5,-.4),wf],[Ie(.08,.5,.4,-.9,.25,-.4),Qi],[Ie(.08,.5,.4,1.3,.25,-.4),Qi],[Dn(.04,.04,2.9,5).translate(2.2,1.45,.5),Qi],[Dn(.3,.3,.06,10).rotateX(Math.PI/2).translate(2.2,2.75,.5),2923496],[Ie(.34,.12,.08,2.2,2.75,.5),16777215]]),cart:ln([[Ie(1.9,.8,.95,0,.95,0),15921906],[Ie(1.92,.22,.97,0,.75,0),15217964],[Ie(.08,.55,.08,-.75,.28,0),Qi],[Ie(.06,.06,.9,1.05,1.15,0),Qi],...[-.5,.5].map(r=>[Dn(.32,.32,.1,8).rotateX(Math.PI/2).translate(.5,.32,r),Qi]),[Dn(.03,.03,1.5,5).translate(0,2.1,0),Qi],[new Fi(1.35,.55,8).translate(0,2.95,0),null]]),arm:ln([[Ie(3,.1,.1,1.5,5.75,0),Qi]]),head:ln([[Ie(.42,1.15,.36,0,5.2,0),2106414]]),lamp:ln([[new xi(.12,8),null]])},Qb=[15217964,2915304,16763167,3520602,16747039],tM=[16736162,16765471,15217964,16777215,12086271],eM=[15217964,16763167,2923496,3520602],Lm={R:16726832,Y:16761375,G:3530858},oh=class{constructor(t){this.z=Array.from({length:t},()=>({pos:[],nor:[],col:[]}))}add(t,e,i,n,s=0,o=null){let a=this.z[this.z.length>1?$b(n):0],l=Math.cos(s),h=Math.sin(s);o!=null&&rs.set(o);for(let c=0;c<t.pos.length;c+=3){let u=t.pos[c],d=t.pos[c+2],f=t.nor[c],g=t.nor[c+2];a.pos.push(e+u*l+d*h,i+t.pos[c+1],n-u*h+d*l),a.nor.push(f*l+g*h,t.nor[c+1],-f*h+g*l),t.col[c]<0?a.col.push(rs.r,rs.g,rs.b):a.col.push(t.col[c],t.col[c+1],t.col[c+2])}}meshes(t){let e=function(){this.array=null};return this.z.filter(i=>i.pos.length).map(i=>{let n=new be;n.setAttribute("position",new Ot(i.pos,3).onUpload(e)),n.setAttribute("normal",new Ee(Int8Array.from(i.nor,o=>Math.round(o*127)),3,!0).onUpload(e)),n.setAttribute("color",new Ee(Uint8Array.from(i.col,o=>Math.round(o*255)),3,!0).onUpload(e)),n.computeBoundingSphere();let s=new tt(n,t);return s.matrixAutoUpdate=!1,s})}},ah=class{constructor(t){let e=t.scene,i=Ln(31337),n=new oh(Ef),s=[],o=this.count={tree:0,bench:0,bin:0,hydrant:0,mailbox:0,news:0,planter:0,shelter:0,cart:0,signal:0},a={};this.lampMats={};for(let f of["aR","aY","aG","sR","sY","sG"])a[f]=new oh(1),this.lampMats[f]=new yt({color:Lm[f[1]]});let l=(f,g,x,m,p,y,v)=>{let _=f+x*3,C=g+m*3,E=Math.atan2(p,y);n.add(ho.arm,f,0,g,Math.atan2(-m,x)),n.add(ho.head,_,0,C,E),["R","Y","G"].forEach((T,R)=>a[v+T].add(ho.lamp,_+p*.19,5.56-R*.36,C+y*.19,E,16777215)),o.signal++};for(let f of t.streetTrees)f.s>.1&&n.add(ho.grate,f.x,.2,f.z);let h=13,c=new Array(h);for(let f=0;f<Ze;f++)for(let g=0;g<Ke;g++){if(an(f,g))continue;let x=ie(f),m=Bt(g),p=x+Ge,y=m+Ge;if(l(x+1.3,m+1.3,-1,0,0,-1,"a"),l(x+1.3,m+1.3,0,-1,-1,0,"s"),l(p-1.3,y-1.3,1,0,0,1,"a"),l(p-1.3,y-1.3,0,1,1,0,"s"),!(f===4&&g===10))for(let[v,_,C,E,T,R]of[[x,m,1,0,0,1],[p,m,0,1,-1,0],[p,y,-1,0,0,-1],[x,y,0,-1,1,0]]){c.fill(!1);for(let L of t.streetTrees){let D=L.x-v,U=L.z-_,H=D*C+U*E,O=D*T+U*R;O>0&&O<3&&H>4&&H<60&&(c[Lt(Math.floor((H-8)/4),0,h-1)]=c[Lt(Math.ceil((H-8)/4),0,h-1)]=!0)}let M=Math.atan2(T,R),b=()=>{let L=0;for(let D=0;D<h;D++)c[D]||L++;if(!L)return-1;L=i()*L|0;for(let D=0;D<h;D++)if(!c[D]&&L--===0)return c[D]=!0,D;return-1},I=(L,D,U,H,O=null,$=0)=>{if(D<0)return!1;let F=8+D*4+$;return n.add(ho[L],v+C*F+T*U,.2,_+E*F+R*U,H,O),o[L]++,!0};for(let L=0;L<2;L++)if(i()<.85){let D=b();if(D<0)break;let U=8+D*4+(i()-.5)*1.5,H=v+C*U+T*1.7,O=_+E*U+R*1.7;s.push({x:H,z:O,s:.8+i()*.4,c:i()<.08?16752331:i()<.07?16753981:Be(i,[5221958,6275668,4168252,7327322,5748812])}),n.add(ho.grate,H,.2,O),o.tree++}if(i()<.13&&I("shelter",b(),1.35,M+Math.PI),i()<.07&&I("cart",b(),1.3,M,Be(i,eM)),i()<.5){let L=b();I("bench",L,1.15,M)&&i()<.7&&I("bin",L,1,0,null,1.6)}else i()<.5&&I("bin",b(),1,0);if(i()<.45&&I("hydrant",b(),.75,M+Math.PI/2),i()<.25&&I("mailbox",b(),1,M),i()<.3){let L=b(),D=2+(i()*2|0);for(let U=0;U<D;U++)I("news",L,1,M,Be(i,Qb),(U-(D-1)/2)*.55)}for(let L=0;L<2;L++)i()<(L?.3:.55)&&I("planter",b(),1.15,M+Math.PI/2,Be(i,tM))}}let u=new xt({vertexColors:!0});this.meshes=n.meshes(u);for(let f of this.meshes)f.castShadow=!0,f.receiveShadow=!0,e.add(f),t.shadowCasters.push(f);for(let f in a)for(let g of a[f].meshes(this.lampMats[f]))g.frustumCulled=!1,e.add(g);t._zoned(Dn(.22,.36,3.4,5).translate(0,1.7,0),new xt({color:8016438}),s,(f,g,x)=>f.setMatrixAt(g,Im(x.x,.2,x.z,x.s,x.s,x.s,0)));let d=[];for(let f of s)d.push({x:f.x,y:.2+4.4*f.s,z:f.z,s:2.3*f.s,c:f.c}),d.push({x:f.x+(i()-.5)*1.8*f.s,y:.2+5.7*f.s,z:f.z+(i()-.5)*1.8*f.s,s:1.5*f.s,c:f.c});t._zoned(new Rs(1,1),new xt({color:16777215,flatShading:!0}),d,(f,g,x)=>{f.setMatrixAt(g,Im(x.x,x.y,x.z,x.s,x.s*.92,x.s,i()*6)),f.setColorAt(g,rs.set(x.c).offsetHSL(0,0,(i()-.5)*.06))}),this.trees=s,this.state=""}update(t){let e=t<7?"G":t<8?"Y":"R",i=t<8?"R":t<15?"G":"Y";if(e+i!==this.state){this.state=e+i;for(let n in this.lampMats)this.lampMats[n].color.set(Lm[n[1]]).multiplyScalar((n[0]==="a"?e:i)===n[1]?1:.16)}}}});function Vi(r,t,e,i=1,n=i,s=i,o=0){return Um.set(0,o,0),zm.setFromEuler(Um),sa.compose(iM.set(r,t,e),zm,nM.set(i,n,s))}function ur(r,t){let e=new lt(t),i=r.attributes.position.count,n=new Float32Array(i*3);for(let s=0;s<i;s++)n[s*3]=e.r,n[s*3+1]=e.g,n[s*3+2]=e.b;return r.setAttribute("color",new Ee(n,3)),r}var sa,zm,iM,nM,cr,Um,Sf,sM,Mi,fi,lh,hh=wt(()=>{ee();Cm();on();bi();Is();Dm();sa=new he,zm=new Je,iM=new A,nM=new A,cr=new lt,Um=new $e,Sf=7,sM=r=>Lt(Math.floor((r+_e)/(2*_e)*Sf),0,Sf-1);Mi={x:0,z:(Vt.z0+Vt.z1)/2},fi={x:0,z:Mi.z-70,r:30},lh=class{constructor(t,e,i){this.scene=t,this.world=e,this.rnd=Ln(777),this.nightBasic=[],this.shadowCasters=[],this.cars=[],this.peds=[],this.balloons=[],this.clouds=[],this.phase=0,this.night=0,this._roofProps(),this._billboards(),this._trees(),this._lamps(i),this.street=new ah(this),this._park(),this._cars(),this._peds(),this._bridges(),this._pier(),this._balloons(),this._blimp(),this._clouds(),this._farShore()}_zoned(t,e,i,n,s=!0){let o=Array.from({length:Sf},()=>[]);for(let l of i)o[sM(l.z)].push(l);let a=[];for(let l of o){if(!l.length)continue;let h=new Qn(t,e,l.length);l.forEach((c,u)=>n(h,u,c)),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.computeBoundingSphere(),h.castShadow=s,h.receiveShadow=!1,h.matrixAutoUpdate=!1,this.scene.add(h),a.push(h),s&&this.shadowCasters.push(h)}return a}_inst(t,e,i,n=!1){let s=new Qn(t,e,i);return s.castShadow=n,s.frustumCulled=!1,this.scene.add(s),s}_roofProps(){let t=this.world.props,e=this.rnd,i=new xt({color:16777215}),n=na([new xe(1.5,1.5,2.8,10).translate(0,4,0),new Fi(1.75,1.2,10).translate(0,6,0),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([l,h])=>new gt(.22,2.7,.22).translate(l*1.05,1.35,h*1.05))]),s=t.tanks.map(([l,h,c,u])=>({x:l,y:h,z:c,s:u}));this._zoned(n,i,s,(l,h,c)=>{l.setMatrixAt(h,Vi(c.x,c.y,c.z,c.s)),l.setColorAt(h,cr.set(Be(e,[10119752,9067068,11041621,8096404])))});let o=t.acs.map(([l,h,c,u,d])=>({x:l,y:h,z:c,s:u,h:d}));this._zoned(new gt(1,1,1).translate(0,.5,0),new xt({color:13620440}),o,(l,h,c)=>l.setMatrixAt(h,Vi(c.x,c.y,c.z,c.s,c.h,c.s*1.3)));let a=t.antennas.map(([l,h,c,u,d])=>({x:l,y:h,z:c,h:u,r:d}));this._zoned(new xe(.12,.4,1,6).translate(0,.5,0),new xt({color:10134445}),a,(l,h,c)=>l.setMatrixAt(h,Vi(c.x,c.y,c.z,c.r*2,c.h,c.r*2))),this.beaconMat=new yt({color:16724016}),this._zoned(new je(.6,8,6),this.beaconMat,a,(l,h,c)=>l.setMatrixAt(h,Vi(c.x,c.y+c.h,c.z,c.r>1?2.2:1)),!1)}_billboards(){let t=[];for(let i=0;i<mm;i++)t.push(new yt({map:gm(i)}));let e=new xt({color:2763317});this.world.billboards.forEach((i,n)=>{let s=new tt(new te(i.w,i.h),t[n%t.length]);s.position.set(i.x+i.dir*.35,i.y,i.z),s.rotation.y=i.dir*Math.PI/2,this.scene.add(s);let o=new tt(new gt(.6,i.h+1,i.w+1),e);o.position.set(i.x,i.y,i.z),this.scene.add(o)}),this.adMats=t}_trees(){let t=this.rnd,e=[],i=(a,l,h)=>e.push({x:a,z:l,s:h,c:t()<.08?16752331:t()<.07?16753981:Be(t,[5221958,6275668,4168252,7327322,5748812])});for(let a=0;a<Ze;a++)for(let l=0;l<Ke;l++){if(an(a,l))continue;let h=ie(a),c=Bt(l);t()<.75&&i(h+1.7,c+14+t()*36,.8+t()*.4),t()<.75&&i(h+Ge-1.7,c+14+t()*36,.8+t()*.4),t()<.75&&i(h+14+t()*36,c+1.7,.8+t()*.4),t()<.75&&i(h+14+t()*36,c+Ge-1.7,.8+t()*.4)}this.streetTrees=e.slice();for(let a=0;a<260;a++){let l=Vt.x0+8+t()*(Vt.x1-Vt.x0-16),h=Vt.z0+8+t()*(Vt.z1-Vt.z0-16);Math.abs(l)<6||Math.abs(h-Mi.z)<6||Math.hypot(l-fi.x,h-fi.z)<fi.r+6||Math.hypot(l,h-(Mi.z+110))<42||i(l,h,1+t()*.9)}for(let a of e)Math.abs(a.x)<32&&a.z>28&&a.z<32&&(a.s=.001);let n=new xe(.22,.36,3.4,5).translate(0,1.7,0);this._zoned(n,new xt({color:8016438}),e,(a,l,h)=>a.setMatrixAt(l,Vi(h.x,.2,h.z,h.s)));let s=new Rs(1,1),o=[];for(let a of e)o.push({x:a.x,y:.2+4.4*a.s,z:a.z,s:2.3*a.s,c:a.c}),o.push({x:a.x+(t()-.5)*1.8*a.s,y:.2+5.7*a.s,z:a.z+(t()-.5)*1.8*a.s,s:1.5*a.s,c:a.c});this._zoned(s,new xt({color:16777215,flatShading:!0}),o,(a,l,h)=>{a.setMatrixAt(l,Vi(h.x,h.y,h.z,h.s,h.s*.92,h.s,t()*6)),a.setColorAt(l,cr.set(h.c).offsetHSL(0,0,(t()-.5)*.06))})}_lamps(){let t=[];for(let i=0;i<Ze;i++)for(let n=0;n<Ke;n++){if(an(i,n))continue;let s=ie(i),o=Bt(n);t.push({x:s+1.3,z:o+1.3},{x:s+Ge-1.3,z:o+1.3},{x:s+1.3,z:o+Ge-1.3},{x:s+Ge-1.3,z:o+Ge-1.3})}for(let i=Vt.z0+20;i<Vt.z1;i+=40)t.push({x:-5.5,z:i},{x:5.5,z:i});for(let i=Vt.x0+16;i<Vt.x1;i+=40)t.push({x:i,z:Mi.z+5.5});let e=na([new xe(.1,.16,6.4,6).translate(0,3.2,0),new xe(.3,.36,.5,6).translate(0,.25,0),new xe(.34,.1,.3,6).translate(0,6.45,0)]);this._zoned(e,new xt({color:3093568}),t,(i,n,s)=>i.setMatrixAt(n,Vi(s.x,.2,s.z)),!1),this.bulbMat=new yt({color:15921898}),this.nightBasic.push([this.bulbMat,new lt(15329762),new lt(2.6,2,1.1)]),this._zoned(new je(.42,8,6),this.bulbMat,t,(i,n,s)=>i.setMatrixAt(n,Vi(s.x,7,s.z)),!1),this.poolMat=new yt({map:pm(),color:16762222,transparent:!0,opacity:0,depthWrite:!1,blending:Es}),this.pools=this._zoned(new te(13,13).rotateX(-Math.PI/2),this.poolMat,t,(i,n,s)=>i.setMatrixAt(n,Vi(s.x,.3,s.z)),!1);for(let i of this.pools)i.visible=!1}_park(){let t=this.scene,e=this.world,i=new xt({color:15128240}),n=(p,y,v,_,C)=>{let E=new tt(p,y);return E.position.set(v,_,C),E.receiveShadow=!0,t.add(E),E};n(new gt(7,.1,Vt.z1-Vt.z0-8),i,0,.24,Mi.z),n(new gt(Vt.x1-Vt.x0-8,.1,7),i,0,.245,Mi.z),this.pondMat=new to({color:5223658,specular:16777215,shininess:100});let s=n(new xi(fi.r,40).rotateX(-Math.PI/2),this.pondMat,fi.x,.32,fi.z);s.receiveShadow=!0;let o=n(new ts(fi.r,.7,6,40).rotateX(Math.PI/2),new xt({color:13616820}),fi.x,.35,fi.z);o.castShadow=!0;let a=new Wt,l=new Ri({color:16766495,roughness:.35}),h=new Ri({color:16747039,roughness:.4}),c=new Ri({color:1447446,roughness:.2}),u=(p,y,v,_,C,E,T,R)=>{let M=new tt(p,y);return M.position.set(v,_,C),M.scale.set(E,T,R),M.castShadow=!0,a.add(M),M},d=new je(1,20,14);u(d,l,0,2.6,0,4.4,3.4,5.4),u(d,l,0,6.3,3,2.7,2.6,2.7),u(d,l,0,4,-4.6,2,1.6,1.8),u(d,h,0,5.9,5.6,1.5,.6,1.3),u(d,c,1.3,7.1,5,.42,.42,.42),u(d,c,-1.3,7.1,5,.42,.42,.42),u(d,l,4,3.2,-.4,.9,2,3.2),u(d,l,-4,3.2,-.4,.9,2,3.2),a.position.set(fi.x,.2,fi.z),t.add(a),this.duck=a;let f=new xt({color:14209216}),g=n(new xe(7,7.4,1,20),f,0,.7,Mi.z);g.castShadow=!0,n(new xe(6.4,6.4,.2,20),this.pondMat,0,1.15,Mi.z);let x=n(new xe(.7,1,4.2,10),f,0,2.6,Mi.z);x.castShadow=!0;let m=n(new xe(2.8,.8,.8,16),f,0,4.8,Mi.z);m.castShadow=!0,e.addCollider(-5.2,0,Mi.z-5.2,5.2,1.2,Mi.z+5.2),e.addCollider(-1.2,0,Mi.z-1.2,1.2,5.2,Mi.z+1.2),this.fountain=new A(0,5.4,Mi.z)}_cars(){let t=this.rnd,e=[];for(let l=0;l<=Ze;l++){let c=!(l===4||l===5)?[[-_e+4,_e-4]]:[[-_e+4,Vt.z0-14],[Vt.z1+14,_e-4]];for(let[u,d]of c)e.push({vert:!0,k:l,lo:u,hi:d})}for(let l=0;l<=Ke;l++){let c=!(l>=6&&l<=9)?[[-ue+4,ue-4]]:[[-ue+4,Vt.x0-14],[Vt.x1+14,ue-4]];for(let[u,d]of c)e.push({vert:!1,k:l,lo:u,hi:d})}let i=[16763167,16763167,16763167,15222060,2923496,3520602,16777215,9063400,16744118,2078886,3159100];for(let l of e){let h=Math.max(1,Math.round((l.hi-l.lo)/230+t()-.3));for(let c=0;c<h;c++){let u=t()<.5?1:-1;this.cars.push({L:l,dir:u,p:l.lo+(c+t()*.6)/h*(l.hi-l.lo),max:9+t()*5,v:8,x:0,z:0,h:0,lat:-u*4.6,color:Be(t,i),bump:0,honkT:0})}}let n=na([new gt(1.95,.8,4.4).translate(0,.78,0),new gt(1.75,.12,2.3).translate(0,1.86,-.25)]),s=(l,h)=>ur(new xe(.4,.4,.3,10).rotateZ(Math.PI/2).translate(l,.4,h),1776415),o=na([ur(new gt(1.7,.7,2.25).translate(0,1.5,-.25),9422574),s(-.95,1.4),s(.95,1.4),s(-.95,-1.4),s(.95,-1.4),ur(new gt(.4,.22,.1).translate(-.6,.85,2.21),16774848),ur(new gt(.4,.22,.1).translate(.6,.85,2.21),16774848),ur(new gt(.4,.2,.1).translate(-.6,.85,-2.21),16724016),ur(new gt(.4,.2,.1).translate(.6,.85,-2.21),16724016),ur(new gt(1.6,.25,.12).translate(0,.5,2.22),3159100)]),a=this.cars.length;this.carBody=this._inst(n,new xt({color:16777215}),a,!0),this.carDetail=this._inst(o,new xt({vertexColors:!0}),a,!1),this.cars.forEach((l,h)=>this.carBody.setColorAt(h,cr.set(l.color))),this.carBody.instanceColor.needsUpdate=!0,this.shadowCasters.push(this.carBody)}_updateCars(t){this.phase=(this.phase+t)%16;let e=this.phase<7,i=this.phase>=8&&this.phase<15;this.street.update(this.phase);let n=this.cars;for(let s=0;s<n.length;s++){let o=n[s],a=o.L,l=o.dir,h=o.max,c=a.vert?-_e+10:-ue+10,u=a.vert?Ke:Ze,d=l>0?Math.ceil((o.p+13-c)/ci):Math.floor((o.p-13-c)/ci);if(d>=0&&d<=u){let x=c+d*ci-l*13,m=(x-o.p)*l;!(a.vert?e:i)&&m<14&&m>-.5&&(h=Math.min(h,Math.max(0,m*1.3-.4)))}for(let x=0;x<n.length;x++){let m=n[x];if(m===o||m.L!==a||m.dir!==l)continue;let p=(m.p-o.p)*l;p>0&&p<13&&(h=Math.min(h,Math.max(0,(p-7)*1.6)))}o.v=Ne(o.v,h,h<o.v?5:1.5,t),o.p+=o.v*l*t,l>0&&o.p>=a.hi?o.dir=-1:l<0&&o.p<=a.lo&&(o.dir=1);let f=a.vert?-o.dir*4.6:o.dir*4.6;o.lat=Ne(o.lat,f,3,t);let g=a.vert?o.dir>0?0:Math.PI:o.dir>0?Math.PI/2:-Math.PI/2;o.h=lr(o.h,g,1-Math.exp(-5*t)),a.vert?(o.x=$t(a.k)+o.lat,o.z=o.p):(o.x=o.p,o.z=Pt(a.k)+o.lat),o.bump=Ne(o.bump,0,8,t),o.honkT-=t,Vi(o.x,-o.bump*.25,o.z,1+o.bump*.15,1-o.bump*.3,1+o.bump*.15,o.h),this.carBody.setMatrixAt(s,sa),this.carDetail.setMatrixAt(s,sa)}this.carBody.instanceMatrix.needsUpdate=!0,this.carDetail.instanceMatrix.needsUpdate=!0}_peds(){let t=this.rnd,e=130;for(let s=0;s<e;s++){let o,a;do o=t()*Ze|0,a=t()*Ke|0;while(an(o,a));this.peds.push({bi:o,bj:a,s:t()*4*58.4,dir:t()<.5?1:-1,v:1.2+t()*1.2,ph:t()*6,x:0,z:0})}this.pedBody=this._inst(new Qr(.3,.75,3,8).translate(0,.72,0),new xt({color:16777215}),e,!0),this.pedHead=this._inst(new je(.27,10,8).translate(0,1.66,0),new xt({color:16777215}),e,!1);let i=[15222060,2923496,3520602,16763167,9063400,16744118,2078886,16747039,16777215,3817301],n=[16767416,15909526,14262899,11565646,9067066,16769736];this.peds.forEach((s,o)=>{this.pedBody.setColorAt(o,cr.set(Be(t,i))),this.pedHead.setColorAt(o,cr.set(Be(t,n)))}),this.shadowCasters.push(this.pedBody)}_updatePeds(t,e){let n=this.peds;for(let s=0;s<n.length;s++){let o=n[s];o.s=(o.s+o.v*o.dir*t+4*58.4)%(4*58.4);let a=o.s/58.4|0,l=o.s-a*58.4,h=ie(o.bi)+2.8,c=Bt(o.bj)+2.8,u,d,f;a===0?(u=h+l,d=c,f=Math.PI/2):a===1?(u=h+58.4,d=c+l,f=0):a===2?(u=h+58.4-l,d=c+58.4,f=-Math.PI/2):(u=h,d=c+58.4-l,f=Math.PI),o.dir<0&&(f+=Math.PI),o.x=u,o.z=d,Vi(u,.2+Math.abs(Math.sin(e*7+o.ph))*.07,d,1,1,1,f),this.pedBody.setMatrixAt(s,sa),this.pedHead.setMatrixAt(s,sa)}this.pedBody.instanceMatrix.needsUpdate=!0,this.pedHead.instanceMatrix.needsUpdate=!0}_bridges(){let t=this.scene,e=this.world,i=(n,s)=>{let o=new xt({color:s}),a=new xt({color:4014153}),l=ue+ri-2,h=ue+700,c=h-l,u=ue+200,d=ue+500,f=(u+d)/2,g=(y,v,_,C,E)=>{let T=new tt(y,v);return T.position.set(_,C,E),T.castShadow=!0,T.receiveShadow=!0,t.add(T),T};g(new gt(c,.5,15),a,(l+h)/2,13.76,n),g(new gt(c,1.6,17),o,(l+h)/2,12.8,n),e.addCollider(l,12,n-8.5,h,14,n+8.5);for(let y of[-1,1])g(new gt(4,16,3),o,l+4,5,n+y*7),e.addCollider(l+2,-3,n+y*7-1.5,l+6,13,n+y*7+1.5,!0);for(let y of[u,d]){for(let v of[-1,1])g(new gt(6,100,5),o,y,46,n+v*10.5),e.addCollider(y-3,-4,n+v*10.5-2.5,y+3,96,n+v*10.5+2.5,!0);g(new gt(6,5,21),o,y,93.5,n),g(new gt(6,4,21),o,y,58,n),e.addCollider(y-3,91,n-10.5,y+3,96,n+10.5,!0)}let x=y=>y<u?14+78*((y-l)/(u-l))**2:y>d?14+78*((h-y)/(h-d))**2:30+62*((y-f)/(f-u))**2,m=[];for(let y of[-1,1]){let v=[];for(let _=l;_<=h+.1;_+=c/60)v.push(new A(_,x(_),n+y*9));g(new Rl(new Zo(v),90,.4,5),o,0,0,0);for(let _=l+12;_<h;_+=12){let C=x(_)-14;C>1.5&&m.push({x:_,y:14,z:n+y*9,h:C})}}let p=new Qn(new gt(.2,1,.2).translate(0,.5,0),o,m.length);m.forEach((y,v)=>p.setMatrixAt(v,Vi(y.x,y.y,y.z,1,y.h,1))),p.computeBoundingSphere(),t.add(p)};i(Pt(6),14239787),i(Pt(16),5997992)}_pier(){let t=this.scene,e=this.world,i=_e+ri-1,n=_e+150,s=new xt({color:12159578}),o=new tt(new gt(100,5,n-i),s);o.position.set(0,-1.9,(i+n)/2),o.receiveShadow=!0,t.add(o),e.addCollider(-50,-4.4,i,50,.6,n);let a=_e+92,l=37,h=30,c=new xt({color:15921906});for(let x of[-1,1])for(let m of[-1,1]){let p=new tt(new gt(1.4,40,1.4),c);p.position.set(m*9,l/2,a+x*3.5),p.rotation.z=m*.24,p.castShadow=!0,t.add(p)}this.wheelMat=new xt({color:16736162,emissive:16736162,emissiveIntensity:0});let u=new Wt;u.position.set(0,l,a);for(let x of[-1,1]){let m=new tt(new ts(h,.45,6,48),this.wheelMat);m.position.z=x*2,u.add(m);let p=new tt(new ts(h*.55,.3,6,36),this.wheelMat);p.position.z=x*2,u.add(p)}let d=new gt(.3,h*2,.3);for(let x=0;x<6;x++)for(let m of[-1,1]){let p=new tt(d,c);p.rotation.z=x/6*Math.PI,p.position.z=m*2,u.add(p)}let f=new tt(new xe(2,2,6,12).rotateX(Math.PI/2),new xt({color:16766495}));u.add(f),this.cabins=[];let g=[15222060,2923496,3520602,16763167,9063400,16747039];for(let x=0;x<12;x++){let m=x/12*Math.PI*2,p=new Wt,y=new tt(new gt(3.4,3,3),new xt({color:g[x%g.length]}));y.position.y=-2.2,y.castShadow=!0,p.add(y);let v=new tt(new Fi(2.6,1.2,4).rotateY(Math.PI/4),c);v.position.y=-.2,p.add(v),p.position.set(Math.cos(m)*h,Math.sin(m)*h,0),u.add(p),this.cabins.push(p)}t.add(u),this.wheel=u}_balloons(){let t=[[-62,72,Mi.z+60],[74,96,Mi.z-120],[-250,120,150],[262,104,420],[20,88,790],[-200,80,-700]],e=[[15222060,16777215],[2923496,16766495],[3520602,16777215],[9063400,16744118],[16747039,2078886],[16736162,16777215]];t.forEach(([i,n,s],o)=>{let a=new Wt,l=new je(7,16,12),h=l.attributes.position,c=new Float32Array(h.count*3),u=new lt(e[o][0]),d=new lt(e[o][1]);for(let m=0;m<h.count;m++){let p=Math.atan2(h.getZ(m),h.getX(m))+Math.PI,y=Math.floor(p/(Math.PI*2)*8+.001)%2?u:d;c[m*3]=y.r,c[m*3+1]=y.g,c[m*3+2]=y.b}l.setAttribute("color",new Ee(c,3));let f=new tt(l,new xt({vertexColors:!0}));f.scale.y=1.18,f.castShadow=!0,a.add(f);let g=new tt(new Fi(3.2,4,10),new xt({color:e[o][0]}));g.rotation.x=Math.PI,g.position.y=-8.4,a.add(g);let x=new tt(new gt(2.4,1.9,2.4),new xt({color:10119740}));x.position.y=-12.5,x.castShadow=!0,a.add(x),a.position.set(i,n,s),this.scene.add(a),this.balloons.push({g:a,x:i,y:n,z:s,ph:o*1.7})})}_blimp(){let t=new Wt,e=new tt(new je(1,20,14),new xt({color:15921906}));e.scale.set(7,7,22),t.add(e);let i=new tt(new je(1,20,6,0,Math.PI*2,Math.PI*.42,Math.PI*.16),new xt({color:16734774}));i.scale.set(7.1,7.1,22.2),i.rotation.x=Math.PI/2,t.add(i);let n=new xt({color:2923496});for(let o of[0,Math.PI/2,Math.PI,-Math.PI/2]){let a=new tt(new gt(.4,6,6),n);a.position.set(Math.sin(o)*5,Math.cos(o)*5,-17),a.rotation.z=-o,t.add(a)}let s=new tt(new gt(3,2.4,8),new xt({color:3817301}));s.position.y=-7.6,t.add(s),this.bannerMat=new yt({transparent:!0});for(let o of[1,-1]){let a=new tt(new te(30,7.5),this.bannerMat);a.position.set(o*7.3,.5,0),a.rotation.y=o*Math.PI/2,t.add(a)}this.scene.add(t),this.blimp=t,this.setBlimpText("BRICK CITY!")}setBlimpText(t){this.bannerMat.map&&this.bannerMat.map.dispose(),this.bannerMat.map=Ci(t,{w:1024,h:256,size:190,color:"#ff3b6b",stroke:"#ffffff",italic:!1}),this.bannerMat.needsUpdate=!0}_clouds(){let t=this.rnd,e=[];for(let i=0;i<18;i++){let n={x:(t()-.5)*3600,y:260+t()*170,z:(t()-.5)*3600,v:2+t()*3,parts:[]},s=5+(t()*4|0),o=18+t()*22;for(let a=0;a<s;a++)n.parts.push([(a-s/2)*o*.7+t()*8,t()*o*.25,(t()-.5)*o*.8,o*(.7+t()*.6)]);this.clouds.push(n),e.push(...n.parts)}this.cloudMat=new xt({color:16777215,emissive:9414872,emissiveIntensity:.25,fog:!1,flatShading:!0}),this.cloudMesh=this._inst(new Rs(1,1),this.cloudMat,e.length,!1)}_updateClouds(t){let e=0;for(let i of this.clouds){i.x+=i.v*t,i.x>1900&&(i.x=-1900);for(let[n,s,o,a]of i.parts)this.cloudMesh.setMatrixAt(e++,Vi(i.x+n,i.y+s,i.z+o,a,a*.62,a))}this.cloudMesh.instanceMatrix.needsUpdate=!0}_farShore(){let t=this.rnd,e=this.scene,i=new xt({color:9416318}),n=new tt(new gt(900,6,4400),i);n.position.set(ue+700+450-6,-2.5,0),e.add(n),this.world.addCollider(ue+694,-6,-2200,ue+1594,.5,2200);let s=new tt(new gt(900,6,4400),i);s.position.set(-ue-650-450,-2.5,0),e.add(s);let o=240,a=new Qn(new gt(1,1,1).translate(0,.5,0),new xt({color:16777215}),o);for(let l=0;l<o;l++){let h=l%2===0,c=h?ue+730+t()*500:-ue-680-t()*500,u=(t()-.5)*3600,d=26+t()*44,f=16+t()*t()*130;a.setMatrixAt(l,Vi(c,.5,u,d,f,d*(.7+t()*.6))),a.setColorAt(l,cr.set(Be(t,[12109012,13220008,11057352,13945016,10465476,12888216])))}a.computeBoundingSphere(),e.add(a)}dynamic(t,e,i,n=!1){for(let c=0;!n&&c<this.cars.length;c++){let u=this.cars[c],d=t.x-u.x,f=t.z-u.z;if(Math.abs(d)>3.2||Math.abs(f)>3.2||t.y-e>2)continue;let g=Math.abs(Math.cos(u.h))>.7,x=g?1.05:2.25,m=g?2.25:1.05,p=Lt(d,-x,x),y=Lt(f,-m,m),v=Lt(t.y,0,1.9),_=d-p,C=t.y-v,E=f-y;if(_*_+C*C+E*E>=e*e)continue;Math.abs(d)/x>Math.abs(f)/m?(t.x=u.x+Math.sign(d)*(x+e),i.x=Math.sign(d)*Math.max(Math.abs(i.x)*.3,4)):(t.z=u.z+Math.sign(f)*(m+e),i.z=Math.sign(f)*Math.max(Math.abs(i.z)*.3,4));let R=u.honkT<=0;return u.honkT=1.5,{kind:"car",honk:R}}let s=this.duck.position,o=t.x-s.x,a=(t.y-(s.y+3.4))*1.2,l=(t.z-s.z)*.85,h=Math.hypot(o,a,l);if(h<5.2+e&&h>.01){let c=o/h,u=a/h,d=l/h,f=5.2+e-h;t.x+=c*f,t.y+=Math.max(0,u)*f,t.z+=d*f;let g=i.x*c+i.z*d;return g<0&&(i.x-=c*g,i.z-=d*g),{kind:"duck"}}return null}setShadows(t){for(let e of this.shadowCasters)e.castShadow=t}update(t,e,i){this._updateCars(t),this._updatePeds(t,e),this._updateClouds(t),this.wheel.rotation.z+=t*.12;for(let s of this.cabins)s.rotation.z=-this.wheel.rotation.z;for(let s of this.balloons)s.g.position.y=s.y+Math.sin(e*.5+s.ph)*3,s.g.rotation.y=e*.1+s.ph;this.duck.position.y=.2+Math.sin(e*1.5)*.25,this.duck.rotation.y=Math.sin(e*.3)*.6,this.duck.rotation.z=Math.sin(e*1.1)*.05;let n=e*.045;if(this.blimp.position.set(Math.cos(n)*300,185+Math.sin(e*.3)*4,120+Math.sin(n)*520),this.blimp.rotation.y=Math.atan2(-Math.sin(n)*300,Math.cos(n)*520),i!==this.night){this.night=i;for(let[s,o,a]of this.nightBasic)s.color.copy(o).lerp(a,i);this.poolMat.opacity=i*.42;for(let s of this.pools)s.visible=i>.05;this.wheelMat.emissiveIntensity=i*1.6,this.cloudMat.color.setScalar(1-i*.72),this.cloudMat.emissiveIntensity=.25-i*.1;for(let s of this.adMats)s.color.setScalar(1-i*.25);this.pondMat.color.set(5223658).lerp(cr.set(1718906),i)}}}});var Tf,ch,km,rM,oM,ks,hn,Nm,Af,Ns,uh=wt(()=>{ee();on();ss();bi();Tf={x:-4,z:33.6,yaw:-Math.PI/2},ch=1.3,km=8,rM=2.5,oM=12,ks=new A,hn=new A,Nm=new $e,Af=new lt,Ns=class{constructor(t,e,i,n,s,o,a){this.scene=t,this.world=e,this.props=i,this.fx=n,this.audio=s,this.pos=new A,this.vel=new A,this.yaw=0,this.speed=0,this.vy=0,this.steer=0,this.pitch=0,this.roll=0,this.yawRate=0,this.slip=0,this.pitchV=0,this.rollV=0,this.heave=0,this.heaveV=0,this.lastG=0,this.skidT=0,this.grounded=!0,this.driven=!1,this.turbo=!1,this.handbrake=!1,this.bonkT=0,this.puffT=0,this.allowTurbo=!0,this.allowHop=!0,this.frozen=!1,this.seatX=0,this.events=[],this._build(o,a),this.reset()}_build(t,e){let i=this.root=new Wt,n=this.mA=Gt(t,{roughness:.35}),s=this.mB=Gt(e,{roughness:.4});this.paintA=t,this.paintB=e;let o=Gt(2106414),a=Gt(14673646,{metalness:.8,roughness:.25}),l=this.body=oi(i,0,0,0);G(l,j(2,.5,4.5),n,0,.62,0),G(l,j(2.04,.14,4.3),s,0,.5,0),G(l,j(1.8,.3,1.5),n,0,.93,1.45).rotation.x=.12,G(l,j(1.9,.38,1.2),n,0,1.02,-1.6),G(l,j(.5,.06,1.3),s,0,1.1,1.45).rotation.x=.12,G(l,j(1.5,.3,1.7),o,0,.9,-.2),G(l,j(1.3,.75,.2),o,0,1.22,-1);let h=G(l,j(1.6,.55,.06),new Ri({color:12577279,transparent:!0,opacity:.4,roughness:.1}),0,1.27,.72);h.rotation.x=-.45,h.userData.noOutline=!0,h.castShadow=!1,G(l,j(1.7,.07,.08),s,0,1.53,.6),G(l,ns(.2,.04,6,14),o,0,1.15,.36).rotation.x=-.5;for(let c of[-1,1])G(l,j(.08,.42,.1),s,c*.8,1.38,-2),G(l,ui(.17),new yt({color:16774080}),c*.65,.78,2.24).userData.noOutline=!0,G(l,j(.42,.14,.06),new yt({color:16724016}),c*.6,.86,-2.26).userData.noOutline=!0,G(l,Me(.09,.09,.4,8),a,c*.45,.5,-2.35).rotation.x=Math.PI/2;G(l,j(2.1,.08,.5),s,0,1.6,-2.05),this.flames=[];for(let c of[-1,1]){let u=G(l,ih(.14,.9,8),new yt({color:16752671}),c*.45,.5,-3);u.rotation.x=-Math.PI/2,u.castShadow=!1,u.userData.noOutline=!0,u.visible=!1,this.flames.push(u)}this.wheels=[];for(let c of[-1,1])for(let u of[-1,1]){let d=oi(i,c*1.08,.5,u*1.45),f=oi(d,0,0,0);G(f,Me(.5,.5,.42,16),o).rotation.z=Math.PI/2,G(f,Me(.26,.26,.46,10),s).rotation.z=Math.PI/2,G(f,j(.48,.12,.7),a),this.wheels.push({w:d,spin:f,front:u>0})}Ui(i,.04),this.scene.add(i),this.blob=new tt(new xi(1,20),new yt({color:0,transparent:!0,opacity:.32,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.blob.scale.set(1.5,2.7,1),this.blob.renderOrder=2,this.scene.add(this.blob)}setColors(t,e){this.paintA=t,this.paintB=e,this._tint()}setDirt(t,e){this.dirtColor=t,this.dirtAmount=e,this._tint()}_tint(){let t=this.dirtAmount||0;this.mA.color.set(this.paintA),this.mB.color.set(this.paintB),t>0&&(Af.set(this.dirtColor),this.mA.color.lerp(Af,t),this.mB.color.lerp(Af,t))}reset(){this.place(Tf.x,Tf.z,Tf.yaw),this.driven=!1}place(t,e,i){this.pos.set(t,this.groundAt(t,e),e),this.yaw=i,this.speed=this.vy=this.steer=this.pitch=this.roll=0,this.vel.set(0,0,0),this.grounded=!0,this.yawRate=this.slip=this.pitchV=this.rollV=this.heave=this.heaveV=0,this.lastG=this.pos.y,this._place()}groundAt(t,e){return Math.max(0,this.world.groundHeight(t,e))}inReach(t){return Math.hypot(t.x-this.pos.x,t.z-this.pos.z)<6&&Math.abs(t.y-this.pos.y)<3.6}seat(t){return t.set(this.seatX,.5+this.heave,-.5).applyQuaternion(this.root.quaternion).add(this.pos)}pushOut(t,e,i){let n=this.pos,s=Math.sin(this.yaw),o=Math.cos(this.yaw),a=t.x-n.x,l=t.z-n.z,h=a*o-l*s,c=a*s+l*o,u=t.y-n.y,d=Lt(h,-1,1),f=Lt(c,-2.3,2.3),g=Lt(u,0,1.5);if((h-d)**2+(u-g)**2+(c-f)**2>=e*e)return null;let x=h,m=c;return 1+e-Math.abs(h)<2.3+e-Math.abs(c)?x=(h<0?-1:1)*(1+e):m=(c<0?-1:1)*(2.3+e),t.x=n.x+x*o+m*s,t.z=n.z-x*s+m*o,{kind:"playercar"}}exitSpot(t){let e=this.pos,i=this.world,n=Math.cos(this.yaw),s=-Math.sin(this.yaw),o=e.y+.3,a=(c,u,d)=>!i.pointInside(e.x+c*d,o+.9,e.z+u*d),l=null,h=-1;for(let[c,u]of[[n,s],[-n,-s],[-s,n],[s,-n]]){if(!a(c,u,2.3))continue;let d=a(c,u,4.3)?2:1;d>h&&(h=d,l=[c,u])}return l?t.set(e.x+l[0]*2.3,o,e.z+l[1]*2.3):t.set(e.x,e.y+2.2,e.z)}_bonk(t){this.events.push({type:"bonk",impact:t}),!(this.bonkT>0)&&(this.bonkT=.6,this.fx.shake=Math.max(this.fx.shake,.35),this.fx.pop("BONK!",hn.copy(this.pos).setY(this.pos.y+3),"#ffe14d",3),this.audio.land(!0))}update(t,e){let i=this.pos,n=this.world,s=this.driven&&e&&!this.frozen?e:null,o=this.events;o.length=0;let a=s?s.moveY:0;this.turbo=!!(s&&this.allowTurbo&&s.sprint&&a>0),this.handbrake=!!(s&&s.handbrake),this.bonkT-=t,this.skidT-=t;let l=Math.sin(this.yaw),h=Math.cos(this.yaw),c=this.vel.x*l+this.vel.z*h,u=this.vel.x*h-this.vel.z*l,d=c,f=this.turbo?34:24;a>.05?c=c<f?Math.min(f,c+a*(c<0?40:this.turbo?28:18)*t):Ne(c,f,3,t):a<-.05?c=Math.max(-10,c+a*(c>0?40:14)*t):c=Ne(c,0,s?.8:this.frozen?6:3,t),this.handbrake&&this.grounded&&(c=Ne(c,0,1.4,t)),this.steer=Ne(this.steer,s?s.moveX:0,10,t);let g=-this.steer*(2.6/(1+Math.abs(c)/26))*Lt(Math.abs(c)/5,0,1)*Math.sign(c)*(this.handbrake?1.35:1);this.yawRate=this.grounded?Ne(this.yawRate,g,oM,t):Ne(this.yawRate,0,3,t),this.yaw+=this.yawRate*t;let x=Math.sin(this.yaw),m=Math.cos(this.yaw),p=l*c+h*u,y=h*c-l*u;if(c=p*x+y*m,u=p*m-y*x,this.grounded){let U=this.handbrake?rM:Math.abs(c)>19&&Math.abs(this.steer)>.7?km*.7:km;u*=Math.exp(-U*t)}p=x*c+m*u,y=m*c-x*u,s&&this.allowHop&&s.jumpPressed&&this.grounded&&(this.vy=10.5,this.grounded=!1,this.audio.boing(),o.push({type:"hop"})),s&&s.hornPressed&&(this.audio.honk(),this.fx.pop("BEEP BEEP!",hn.copy(i).setY(i.y+3),"#ffe14d",2.6));let v=Lt(Math.ceil(Math.hypot(p,y)*t/.45),1,6),_=t/v;for(let U=0;U<v;U++){i.x+=p*_,i.z+=y*_,ks.set(i.x,i.y+ch+.05,i.z);let H=n.collideSphere(ks,ch);if(i.x=ks.x,i.z=ks.z,H.wall){let O=p*H.nx+y*H.nz;O<0&&(O<-6&&this._bonk(-O),p-=1.25*O*H.nx,y-=1.25*O*H.nz,p*=1-2.5*_,y*=1-2.5*_)}}ks.set(i.x,i.y+ch+.05,i.z),hn.set(p,this.vy,y);let C=this.props.dynamic(ks,ch,hn);if(C){let U=Math.hypot(p-hn.x,y-hn.z);i.x=ks.x,i.z=ks.z;let H=Lt(hn.x*x+hn.z*m,-12,20),O=hn.x*m-hn.z*x;p=x*H+m*O,y=m*H-x*O,o.push({type:"hit",what:C.kind==="car"?"traffic":C.kind,impact:U}),C.honk&&this.audio.honk()}let E=ue+ri-1.6,T=_e+ri-1.6;(Math.abs(i.x)>E||Math.abs(i.z)>T)&&(i.x=Lt(i.x,-E,E),i.z=Lt(i.z,-T,T),p*=1-3*t,y*=1-3*t);let R=this.groundAt(i.x,i.z),M=Math.hypot(p,y);if(this.grounded&&(R<i.y-.7?this.grounded=!1:(R-this.lastG>.12&&M>3?(this.heaveV+=.8+M*.04,p*=.96,y*=.96,o.push({type:"kerb"}),this.audio.tone(120,.08,{to:70,vol:.18})):this.lastG-R>.12&&M>3&&(this.heaveV-=.6),i.y=Ne(i.y,R,30,t),this.vy=0)),this.grounded||(this.vy-=30*t,i.y+=this.vy*t,i.y<=R&&(i.y=R,this.vy<-7&&(this.fx.dust(i,14),this.audio.land(!1),o.push({type:"land",vy:this.vy})),this.heaveV+=this.vy*.12,this.vy=0,this.grounded=!0)),this.lastG=R,this.speed=x*p+m*y,this.slip=m*p-x*y,this.vel.set(p,this.vy,y),this.grounded&&(Math.abs(this.slip)>3.5||this.handbrake&&Math.abs(this.speed)>8)&&this.skidT<=0){this.skidT=.06,o.push({type:"skid"});for(let U of[-1,1])this.fx.burst(hn.set(i.x-x*1.5+m*U,i.y+.2,i.z-m*1.5-x*U),1,{colors:[14209732,10262154],speed:1.5,up:1,grav:-1,life:.5,size:.55,grow:1.4})}let b=Lt((this.speed-d)/Math.max(t,1e-4),-45,45),L=(this.grounded?Math.atan2(this.groundAt(i.x-x*1.5,i.z-m*1.5)-this.groundAt(i.x+x*1.5,i.z+m*1.5),3):Lt(-this.vy*.03,-.35,.35))+(this.grounded?Lt(-b*.004,-.08,.1):0),D=Lt(this.yawRate*this.speed*.0085,-.22,.22);this.pitchV+=(60*(L-this.pitch)-9*this.pitchV)*t,this.pitch+=this.pitchV*t,this.rollV+=(55*(D-this.roll)-8*this.rollV)*t,this.roll+=this.rollV*t,this.heaveV+=(-90*this.heave-11*this.heaveV)*t,this.heave=Lt(this.heave+this.heaveV*t,-.25,.3),this.body.position.y=this.heave;for(let U of this.wheels)U.spin.rotation.x+=this.speed*t/.5,U.front&&(U.w.rotation.y=-this.steer*.45);for(let U of this.flames)U.visible=this.turbo,U.scale.y=.7+Math.random()*.6;this.puffT-=t,this.turbo&&this.puffT<=0&&(this.puffT=.05,this.fx.burst(hn.set(i.x-x*2.6,i.y+.5,i.z-m*2.6),2,{colors:[16777215,16762222],speed:2,grav:-2,life:.4,size:.5,grow:1.5})),this._place()}_place(){let t=this.pos;this.root.position.copy(t),Nm.set(this.pitch,this.yaw,this.roll,"YXZ"),this.root.quaternion.setFromEuler(Nm),this.root.updateMatrixWorld(!0);let e=this.grounded?t.y:this.world.floorBelow(t.x,t.y+.5,t.z);this.blob.position.set(t.x,e+.07,t.z),this.blob.rotation.z=this.yaw,this.blob.visible=e>Ds+.1}}});var fe,ra,Bm,Om,aM,lM,hM,fh,Fm=wt(()=>{ee();bi();hh();fe=(r,t=document)=>t.querySelector(r),ra=new A,Bm=new A,Om="<b>WASD</b> walk \xB7 <b>Shift</b> run \xB7 <b>Space</b> jump \xB7 <b>C</b> car \xB7 <b>Q/E</b> turn \xB7 <b>H</b> back to start \xB7 <b>P</b> pause",aM="<b>W/S</b> drive \xB7 <b>A/D</b> steer \xB7 <b>Shift</b> turbo \xB7 <b>Space</b> hop \xB7 <b>B</b> horn \xB7 <b>C</b> get out \xB7 <b>H</b> back to start \xB7 <b>P</b> pause",lM=["#e8352c","#ff7a1a","#ffd21f","#35b85a","#2c7be8","#8a4be8","#ff5fa2","#20242e"],hM=["#2c7be8","#20242e","#5a3c28","#35b85a","#e8352c","#ffffff","#8a4be8","#7a8494"],fh=class{constructor(t){this.root=fe("#ui"),this.root.innerHTML=`
      <div id="hud" class="hidden">
        <canvas id="minimap" width="132" height="296"></canvas>
        <div id="prompt"></div>
        <div id="hint"></div>
        <div id="banner"><div class="big"></div><div class="sub"></div></div>
        <div id="pointer"><div class="arrow">\u27A4</div><div class="tag"></div></div>
        <div id="keys">${Om}</div>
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
      </div>`,this.hud=fe("#hud"),this.menu=fe("#menu"),this.pause=fe("#pause"),this.select=fe("#select"),this.selFocus=null,this.selNav={x:0,y:0,t:0},this.selCards=[],this.prompt=fe("#prompt"),this.keys=fe("#keys"),this.promptText="",this.driving=!1,this.hint=fe("#hint"),this.banner=fe("#banner"),this.pointer=fe("#pointer"),this.map=fe("#minimap"),this.mctx=this.map.getContext("2d"),this.mapT=0,this._mapBase(),this.bannerT=0,this.hintText="",this.waypoint=null;let e=fe("#heroName");e.value=t.name||"",e.placeholder="Your name";let i=(n,s,o)=>{s.forEach(a=>{let l=document.createElement("button");l.style.background=a,l.dataset.c=a,t[o]===a&&l.classList.add("on"),l.onclick=()=>{n.querySelectorAll("button").forEach(h=>h.classList.remove("on")),l.classList.add("on"),t[o]=a,this.onColors&&this.onColors()},n.appendChild(l)})};i(fe("#shirt"),lM,"shirt"),i(fe("#pants"),hM,"pants"),fe("#playBtn").onclick=()=>{t.name=e.value.trim().slice(0,14),this.onPlay&&this.onPlay()},e.addEventListener("keydown",n=>{n.key==="Enter"&&fe("#playBtn").click()}),fe("#resumeBtn").onclick=()=>this.onResume&&this.onResume(),fe("#resetBtn").onclick=()=>this.onReset&&this.onReset();for(let n of["optMusic","optVoice","optQuality","optTime","optFull","optHome"])fe("#"+n).onclick=()=>this.onOption&&this.onOption(n);fe("#advBtn").onclick=()=>this.onAdventures&&this.onAdventures(),fe("#selBack").onclick=()=>this.onSelectBack&&this.onSelectBack(),fe("#freeBtn").onclick=()=>this.onFreePlay&&this.onFreePlay(),this.select.addEventListener("focusin",n=>{let s=n.target.closest(".nav");s&&this._selInfo(s)}),this.select.addEventListener("mouseover",n=>{let s=n.target.closest(".nav");s&&this._selInfo(s)})}show(t){this.menu.classList.toggle("hidden",t!=="menu"),this.pause.classList.toggle("hidden",t!=="pause"),this.select.classList.toggle("hidden",t!=="select"),this.hud.classList.toggle("hidden",t==="menu"||t==="select")}showSelect(t,e){this.selCards=t,fe("#selCoins").textContent=`\u{1FA99} ${e}`;let i=o=>{let a=o.meta,l=document.createElement("button");l.className="tile nav"+(o.locked?" locked":"")+(o.done?" done":""),l.dataset.id=a.id,l.style.setProperty("--c",a.color);let h=o.done?"\u2B50".repeat(o.stars)+"\u2606".repeat(3-o.stars):"",c=o.locked?"\u{1F512}":o.ready?o.done?"\u2705":"":'<span class="soon">SOON</span>';return l.innerHTML=`${a.n?`<span class="num">${a.n}</span>`:""}<span class="badge">${c}</span><span class="ico">${a.icon}</span><span class="t">${a.title}</span><span class="stars">${h}</span>`,l.onclick=()=>{o.locked?this._selLocked(l,o):this.onPick&&this.onPick(a.id)},l},n=(o,a)=>{o.innerHTML="";for(let l of t)l.meta.kind===a&&o.appendChild(i(l))};n(fe("#selMissions"),"mission"),n(fe("#selSide"),"side");let s=fe("#freeBtn");this._selInfo(s),s.focus({preventScroll:!0})}_selInfo(t){this.selFocus=t;let e=fe("#selInfo"),i=this.selCards.find(o=>o.meta.id===t.dataset.id);if(!i){e.innerHTML=t.dataset.id==="free"?"\u{1F3D9}\uFE0F <b>Free Play</b> \u2014 drive, run and jump anywhere you like.":"";return}let n=i.meta,s=i.locked?`\u{1F512} ${i.reason}`:i.ready?i.done?"\u2705 Done! Play again for more stars.":"\u25B6 Ready to play!":"\u{1F6A7} Coming soon \u2014 pick it to see where it starts!";e.innerHTML=`${n.icon} <b>${n.title}</b> \xB7 You are <b>${i.hero}</b><br>${n.blurb}<br><span class="state">${s}</span>`}_selLocked(t,e){t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake"),this._selInfo(t),this.onLocked&&this.onLocked(e)}selectInput(t,e,i,n){let s=this.selNav,o=Math.abs(e)>.5?Math.sign(e):0,a=Math.abs(i)>.5?-Math.sign(i):0;o!==s.x||a!==s.y?(s.x=o,s.y=a,s.t=0,(o||a)&&this._selMove(o,a)):(o||a)&&(s.t+=t,s.t>.42&&(s.t-=.14,this._selMove(o,a))),n&&this.selFocus&&this.selFocus.click()}_selMove(t,e){let i=[...this.select.querySelectorAll(".nav")],n=this.selFocus&&i.includes(this.selFocus)?this.selFocus:i[0],s=n.getBoundingClientRect(),o=s.left+s.width/2,a=s.top+s.height/2,l=null,h=1/0;for(let c of i){if(c===n)continue;let u=c.getBoundingClientRect(),d=u.left+u.width/2,f=u.top+u.height/2,g=(d-o)*t+(f-a)*e,x=Math.abs((d-o)*e)+Math.abs((f-a)*t);if(g<=4)continue;let m=g+x*2.5;m<h&&(h=m,l=c)}l&&(l.focus(),l.scrollIntoView({block:"nearest"}),this._selInfo(l))}setOptions(t){fe("#optMusic").textContent=`\u{1F3B5} Music: ${t.music?"ON":"OFF"}`,fe("#optVoice").textContent=`\u{1F5E3}\uFE0F Voices: ${t.voice?"ON":"OFF"}`,fe("#optQuality").textContent=`\u{1F5A5}\uFE0F Graphics: ${t.quality}`,fe("#optTime").textContent=`\u{1F317} Sky: ${t.time}`}setPrompt(t){t!==this.promptText&&(this.promptText=t,this.prompt.innerHTML=t,this.prompt.classList.toggle("on",!!t))}setDriving(t){t!==this.driving&&(this.driving=t,this.keys.innerHTML=t?aM:Om)}setHint(t){t!==this.hintText&&(this.hintText=t,this.hint.innerHTML=t||"",this.hint.classList.toggle("on",!!t))}showBanner(t,e="",i=3.2,n="#ffe14d"){this.banner.querySelector(".big").textContent=t,this.banner.querySelector(".sub").textContent=e,this.banner.style.setProperty("--c",n),this.banner.classList.remove("on"),this.banner.offsetWidth,this.banner.classList.add("on"),this.bannerT=i}setWaypoint(t){this.waypoint=t}_mapBase(){let t=document.createElement("canvas");t.width=132,t.height=296;let e=t.getContext("2d");this.ms=290/(2*_e+2*ri),this.mx=i=>66+i*this.ms,this.mz=i=>148+i*this.ms,e.fillStyle="#b9bcc4",e.beginPath(),e.roundRect(this.mx(-ue-ri),this.mz(-_e-ri),(2*ue+2*ri)*this.ms,(2*_e+2*ri)*this.ms,5),e.fill(),e.fillStyle="#6f7684";for(let i=0;i<Ze;i++)for(let n=0;n<Ke;n++)an(i,n)||e.fillRect(this.mx(ie(i)),this.mz(Bt(n)),Ge*this.ms,Ge*this.ms);e.fillStyle="#5fc24f",e.fillRect(this.mx(Vt.x0),this.mz(Vt.z0),(Vt.x1-Vt.x0)*this.ms,(Vt.z1-Vt.z0)*this.ms),e.fillStyle="#4fb4ea",e.beginPath(),e.arc(this.mx(fi.x),this.mz(fi.z),fi.r*this.ms,0,7),e.fill(),e.fillStyle="#ffd23d",e.strokeStyle="#1d1530",e.lineWidth=1.5,e.beginPath(),e.rect(this.mx(ie(4))-1,this.mz(Bt(10))-1,Ge*this.ms+2,Ge*this.ms+2),e.fill(),e.stroke(),this.mapBase=t}_drawMap(t,e){let i=this.mctx;i.clearRect(0,0,132,296),i.drawImage(this.mapBase,0,0),e.driven||(i.fillStyle="#1d1530",i.fillRect(this.mx(e.pos.x)-3,this.mz(e.pos.z)-3,6,6),i.fillStyle="#"+e.mA.color.getHexString(),i.fillRect(this.mx(e.pos.x)-2,this.mz(e.pos.z)-2,4,4));let n=this.waypoint;n&&(i.fillStyle=n.color||"#ff5fd6",i.strokeStyle="#fff",i.lineWidth=2,i.beginPath(),i.arc(this.mx(n.pos.x),this.mz(n.pos.z),5,0,7),i.fill(),i.stroke());let s=Math.max(4,Math.min(128,this.mx(t.pos.x))),o=Math.max(4,Math.min(292,this.mz(t.pos.z)));i.save(),i.translate(s,o),i.rotate(-t.yaw+Math.PI),i.fillStyle="#fff",i.strokeStyle="#1d1530",i.lineWidth=2,i.beginPath(),i.moveTo(0,-8),i.lineTo(6,6),i.lineTo(0,3),i.lineTo(-6,6),i.closePath(),i.stroke(),i.fill(),i.restore()}update(t,e,i,n,s){let o=window.innerWidth,a=window.innerHeight;this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&this.banner.classList.remove("on"));let l=this.waypoint;if(l){i.getWorldDirection(Bm);let h=l.pos.distanceTo(n.pos);ra.copy(l.pos).sub(i.position);let c=ra.dot(Bm)<0;ra.copy(l.pos).project(i);let u=ra.x,d=ra.y;c&&(u=-u,d=-d);let f=!c&&Math.abs(u)<.9&&Math.abs(d)<.82;if(!f){let g=Math.max(Math.abs(u)/.86,Math.abs(d)/.78,1e-4);u/=g,d/=g,d=Math.max(d,-.5)}this.pointer.style.display=h<8&&f?"none":"flex",this.pointer.style.transform=`translate(${(u+1)/2*o}px, ${(1-d)/2*a}px) translate(-50%, -50%)`,this.pointer.querySelector(".arrow").style.transform=f?"rotate(90deg)":`rotate(${-Math.atan2(d,u)}rad)`,this.pointer.querySelector(".tag").textContent=`${l.label||""} ${Math.round(h)}m`.trim(),this.pointer.style.setProperty("--c",l.color||"#ff5fd6")}else this.pointer.style.display="none";this.mapT-=t,this.mapT<=0&&(this.mapT=.1,this._drawMap(n,s))}}});var zn,oa=wt(()=>{zn=class{static decorate(t){}constructor(t,e){this.game=t,this.meta=e,this.t=0,this._owned=[]}begin(t,e){}update(t){}cleanup(){}own(t){return this._owned.push(t),t}win(t={}){this.game.missions.complete(this.meta.id,t)}_tick(t){this.t+=t;for(let e of this._owned)e.update&&e.update(t);this.update(t)}_dispose(){this.cleanup();for(let t of this._owned)t.dispose?t.dispose():t.parent&&t.parent.remove(t);this._owned.length=0}};Tn(zn,"checkpoints",["start"])});function Hm(r,t){let e=new Wt;e.name="drivingSchool",r.add(e);let i=(_t,q,Q,ft,ot,Dt=!0)=>{let zt=new tt(_t,q);return zt.position.set(Q,ft,ot),zt.castShadow=Dt,zt.receiveShadow=!0,e.add(zt),zt},{yard:n,gate:s,office:o}=Oe,a=n.x1-n.x0,l=n.z1-n.z0,h=512/a,[c,u]=Te(512,512);u.fillStyle="#5a606b",u.fillRect(0,0,512,512);for(let _t=0;_t<2600;_t++)u.fillStyle=Math.random()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.08)",u.fillRect(Math.random()*512,Math.random()*512,2,2);let d=_t=>(_t-n.x0)*h,f=_t=>(_t-n.z0)*h;u.strokeStyle="#f4f1e6",u.lineWidth=.35*h;let g=(_t,q,Q,ft,ot)=>{u.setLineDash(ot?[2*h,1.6*h]:[]),u.beginPath(),u.moveTo(d(_t),f(q)),u.lineTo(d(Q),f(ft)),u.stroke()};g(s.x0,n.z0+2,s.x0,n.z1,!1),g(s.x1,n.z0+2,s.x1,n.z1,!1),g(Oe.laneX,n.z0+3,Oe.laneX,n.z1-8,!0);for(let _t=0;_t<=4;_t++)g(n.x0+4+_t*6,o.z1+6,n.x0+4+_t*6,o.z1+14,!1);g(n.x0+4,o.z1+14,n.x0+28,o.z1+14,!1),u.setLineDash([]),u.save(),u.translate(d(n.x0+18),f(n.z0+44)),u.rotate(-.08),u.fillStyle="#ffffff",u.fillRect(-8*h,-8*h,16*h,16*h),u.fillStyle="#e8352c",u.fillRect(-4.5*h,-6*h,3*h,12*h),u.fillRect(-4.5*h,3*h,9*h,3*h),u.restore();let x=new xt({map:Ae(c,{repeat:!1})}),m=i(new te(a,l).rotateX(-Math.PI/2),x,(n.x0+n.x1)/2,Pi+.012,(n.z0+n.z1)/2,!1);m.renderOrder=1,i(new te(s.x1-s.x0,.6).rotateX(-Math.PI/2),new yt({color:16777215}),(s.x0+s.x1)/2,Pi+.02,Oe.stopZ,!1);let p=new xt({color:16184558}),y=new xt({color:15217964}),v=(_t,q,Q,ft)=>{let ot=Math.hypot(Q-_t,ft-q),Dt=Q!==_t,zt=(_t+Q)/2,jt=(q+ft)/2;for(let Qt of[.55,.95])i(new gt(Dt?ot:.12,.14,Dt?.12:ot),p,zt,Pi+Qt,jt,!1);let Re=Math.max(1,Math.round(ot/2.5));for(let Qt=0;Qt<=Re;Qt++){let Ue=Qt/Re,N=_t+(Q-_t)*Ue,Ii=q+(ft-q)*Ue;i(new gt(.2,1.15,.2),p,N,Pi+.58,Ii,!1),i(new gt(.26,.12,.26),y,N,Pi+1.2,Ii,!1)}t.addCollider(Math.min(_t,Q)-.15,0,Math.min(q,ft)-.15,Math.max(_t,Q)+.15,Pi+1.25,Math.max(q,ft)+.15)};v(n.x0,n.z0,n.x1,n.z0),v(n.x0,n.z0,n.x0,n.z1),v(n.x1,n.z0,n.x1,n.z1),v(n.x0,n.z1,s.x0,n.z1),v(s.x1,n.z1,n.x1,n.z1);for(let _t of[s.x0,s.x1])i(new gt(.5,2.4,.5),y,_t,Pi+1.2,n.z1,!0);let _=o.x1-o.x0,C=o.z1-o.z0,E=7.2,T=(o.x0+o.x1)/2,R=(o.z0+o.z1)/2,[M,b]=Te(256,128);b.fillStyle="#f6e7c8",b.fillRect(0,0,256,128),b.fillStyle="#e8352c",b.fillRect(0,60,256,6);for(let _t=0;_t<5;_t++){let q=14+_t*48;for(let Q of[14,78])b.fillStyle="#1d1530",b.fillRect(q-2,Q-2,32,34),b.fillStyle="#9fd0f5",b.fillRect(q,Q,28,30),b.fillStyle="rgba(255,255,255,0.45)",b.fillRect(q+3,Q+3,6,24)}b.fillStyle="#2c7be8",b.fillRect(110,78,36,50),b.fillStyle="#ffe14d",b.fillRect(138,102,4,4);let I=Ae(M,{repeat:!1}),L=new xt({color:16181192}),D=new xt({map:I});i(new gt(_,E,C),[L,L,L,L,D,L],T,Pi+E/2,R),i(new gt(_+.8,.5,C+.8),y,T,Pi+E+.25,R),t.addCollider(o.x0,0,o.z0,o.x1,Pi+E+.5,o.z1,!0);let U=new Wt;U.position.set(T,Pi+E+.5,o.z1-1),e.add(U);let H=new tt(new te(14,3.2),new yt({map:Ci("DRIVING SCHOOL",{w:1024,h:230,color:"#ffffff",stroke:"#1d1530",bg:"#2c7be8",size:160})}));H.position.set(1.6,2.3,0),U.add(H);let O=new tt(new te(3.2,3.2),new yt({map:Ci("L",{w:256,h:256,color:"#e8352c",stroke:"#ffffff",bg:"#ffffff",size:230,italic:!1})}));O.position.set(-7.4,2.3,.01),U.add(O);for(let _t of[-5,6]){let q=new tt(new gt(.25,.8,.25),y);q.position.set(_t,.4,0),U.add(q)}i(new xe(.12,.12,4.4,8),y,s.x0-3,Pi+2.2,n.z1-1.2,!0);let $=i(new te(2.2,2.2),new yt({map:O.material.map,side:mi}),s.x0-3,Pi+4.6,n.z1-1.2,!1);$.rotation.y=0;let F=Oe.light,st=new xt({color:2106414});i(new xe(.1,.12,3.2,8),st,F.x,Pi+1.6,F.z,!0),i(new gt(.7,1.9,.5),st,F.x,Pi+3.9,F.z,!0);let ct={R:16726832,Y:16761375,G:3530858},Et={};["R","Y","G"].forEach((_t,q)=>{let Q=new yt({color:ct[_t]});Et[_t]=Q;let ft=new tt(new je(.22,12,10),Q);ft.position.set(F.x,Pi+4.5-q*.58,F.z-.27),e.add(ft)});let Zt={state:null,set(_t){this.state=_t;for(let q in Et)Et[q].color.set(ct[q]).multiplyScalar(q===_t?1:.15)}};return Zt.set("G"),{group:e,light:Zt}}var Bs,fr,Oe,Pi,Rf=wt(()=>{ee();bi();Is();jl(3,10);Bs=ie(3),fr=Bt(10),Oe={yard:{x0:Bs+4,x1:Bs+60,z0:fr+4,z1:fr+60},gate:{x0:Bs+46,x1:Bs+58,z:fr+60},laneX:Bs+52,office:{x0:Bs+6,x1:Bs+26,z0:fr+6,z1:fr+22},light:{x:Bs+59.1,z:fr+54.6},stopZ:fr+54.5},Pi=.2});var cM,dh,ph,Vm=wt(()=>{cM=`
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
`,dh="M 20 92 A 58 58 0 1 1 130 92",ph=class{constructor(t){if(!document.getElementById("m1-style")){let n=document.createElement("style");n.id="m1-style",n.textContent=cM,document.head.appendChild(n)}let e=this.root=document.createElement("div");e.id="m1hud",e.innerHTML=`
      <div class="obj"></div>
      <div class="say"><div class="face">\u{1F469}\u200D\u{1F3EB}</div><div><b>Instructor Ivy</b><p></p></div></div>
      <div class="light"><i class="r"></i><i class="y"></i><i class="g"></i><span></span></div>
      <div class="speed"><svg viewBox="0 0 150 120"><path d="${dh}" fill="none" stroke="#1d1530" stroke-width="16" stroke-linecap="round"/>
        <path d="${dh}" fill="none" stroke="#5b6374" stroke-width="10" stroke-linecap="round"/>
        <path class="bar" d="${dh}" fill="none" stroke="#35e06a" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/>
        <path class="mark" d="${dh}" fill="none" stroke="#ff3b30" stroke-width="16" pathLength="100" stroke-dasharray="0 100"/></svg>
        <div class="num">0</div><div class="unit">km/h</div><div class="limit">30</div></div>
      <div class="warn">\u26A0\uFE0F 0/3</div>
      <div class="card"></div>`,t.appendChild(e);let i=n=>e.querySelector(n);this.obj=i(".obj"),this.sayEl=i(".say"),this.sayText=i(".say p"),this.lightEl=i(".light"),this.lightDist=i(".light span"),this.lamps={R:i(".light .r"),Y:i(".light .y"),G:i(".light .g")},this.speedEl=i(".speed"),this.num=i(".speed .num"),this.bar=i(".speed .bar"),this.mark=i(".speed .mark"),this.limitEl=i(".speed .limit"),this.warnEl=i(".warn"),this.cardEl=i(".card"),this.sayT=0,this._last={}}_set(t,e,i){this._last[t]!==e&&(this._last[t]=e,i(e))}objective(t){this._set("obj",t||"",e=>{e&&(this.obj.textContent="\u{1F3AF} "+e),this.obj.classList.toggle("on",!!e)})}say(t,e){this.sayText.textContent=t,this.sayEl.classList.add("on"),this.sayT=e}light(t,e,i){this._set("light",t?t+(i?"!":""):"",()=>{this.lightEl.classList.toggle("on",!!t),this.lightEl.classList.toggle("stop",!!i);for(let n in this.lamps)this.lamps[n].classList.toggle("lit",n===t)}),t&&this._set("ldist",Math.max(0,Math.round(e)),n=>{this.lightDist.textContent=n+" m"})}speedo(t,e=0,i=0,n=!1){if(this._set("spOn",t,o=>this.speedEl.classList.toggle("on",o)),!t)return;let s=Math.round(e);this._set("sp",s,()=>{this.num.textContent=s;let o=Math.min(100,s/90*100);this.bar.setAttribute("stroke-dasharray",`${o} 100`),this.bar.setAttribute("stroke",n?"#ff3b30":s>60?"#ffc21f":"#35e06a")}),this._set("lim",i+(n?"!":""),()=>{this.limitEl.classList.toggle("on",!!i),this.limitEl.classList.toggle("over",!!n),this.limitEl.textContent=i;let o=i/90*100;this.mark.setAttribute("stroke-dasharray",i?`0 ${o-.8} 1.6 100`:"0 100")})}warnings(t,e){this._set("warn",e?t+"/"+e:"",i=>{this.warnEl.classList.toggle("on",!!i),this.warnEl.textContent="\u26A0\uFE0F "+i,this.warnEl.classList.toggle("hot",t>=e-1&&t>0)})}failCard(t,e){this.cardEl.innerHTML=`<h1>OOPS!</h1><div class="why">${t}</div><div class="hint">\u{1F4A1} ${e}</div>
      <div class="keys">Press <b>F</b> to try again &nbsp;\xB7&nbsp; <b>H</b> to stop the lesson</div>`,this.cardEl.classList.add("on")}licenceCard({name:t,shirt:e,stars:i,coins:n,date:s}){let o=[1,2,3].map(a=>`<span class="${a<=i?"":"off"}">\u2605</span>`).join("");this.cardEl.innerHTML=`<h1 style="font-size:48px;color:#35b85a">YOU PASSED!</h1>
      <div class="lic"><div class="pic" style="background:${e}">\u{1F642}</div>
        <div><div class="row">BRICK CITY DRIVING LICENCE</div><div class="who">${t}</div>
        <div class="row">Passed on ${s} \xB7 Learner car</div><div class="stamp">\u2714 APPROVED</div></div></div>
      <div class="stars">${o}</div><div class="coins">+${n} \u{1FA99}</div>
      <div class="keys">Press <b>F</b> to finish</div>`,this.cardEl.classList.add("on")}hideCard(){this.cardEl.classList.remove("on")}update(t){this.sayT>0&&(this.sayT-=t,this.sayT<=0&&this.sayEl.classList.remove("on"))}dispose(){this.root.remove();let t=document.getElementById("m1-style");t&&t.remove()}}});var uM,mh,Gm=wt(()=>{ee();ss();uM=new A(-.45,.5,-.5),mh=class{constructor(t){this.scene=t;let e=this.fig=zs(8378036,5989236,15909526);for(let o of e.head.children)o.isMesh&&(o.geometry.type==="BoxGeometry"||o.geometry.type==="SphereGeometry"&&o.geometry.parameters.thetaLength<3)&&(o.visible=!1);let i=Gt(7028262,{roughness:.7});G(e.head,new je(.385,20,10,0,Math.PI*2,0,Math.PI*.52),i,0,.03,-.02).scale.set(1,.9,1),G(e.head,ui(.17),i,0,.28,-.3);let s=Gt(1905968);for(let o of[-1,1]){let a=G(e.head,ns(.09,.018,6,16),s,o*.13,0,.35);a.userData.noOutline=!0}G(e.head,j(.08,.02,.02),s,0,.01,.37).userData.noOutline=!0,this.clip=G(e.handL,j(.36,.46,.04),Gt(11104575),0,-.05,.12),G(this.clip,j(.3,.36,.01),Gt(16777215),0,-.02,.025),e.root.scale.setScalar(.88),t.add(e.root),this.car=null,this.talkT=0,this.t=0}standAt(t,e,i,n){this.car&&(this.car.root.remove(this.fig.root),this.scene.add(this.fig.root),this.car=null),this.fig.root.position.set(t,e,i),this.fig.root.rotation.set(0,n,0)}board(t){this.car!==t&&(this.scene.remove(this.fig.root),t.root.add(this.fig.root),this.fig.root.position.copy(uM),this.fig.root.rotation.set(0,0,0),this.fig.root.scale.setScalar(.88/t.root.scale.x),this.car=t)}talk(t){this.talkT=Math.max(this.talkT,t)}update(t){let e=this.fig,i=this.t+=t,n=!!this.car;this.talkT-=t;let s=this.talkT>0,o=1-Math.exp(-14*t),a=(l,h,c=l.rotation.z)=>{l.rotation.x+=(h-l.rotation.x)*o,l.rotation.z+=(c-l.rotation.z)*o};n?(a(e.legL,-1.45),a(e.legR,-1.45),a(e.kneeL,1.15),a(e.kneeR,1.15),a(e.armL,-.9,.15),a(e.elbowL,-.9),a(e.armR,s?-1.2+Math.sin(i*9)*.35:-.5,-.15),a(e.elbowR,s?-.8:-.4)):(a(e.legL,0),a(e.legR,0),a(e.kneeL,0),a(e.kneeR,0),a(e.armL,-.9,.15),a(e.elbowL,-1.1),a(e.armR,s?-1.6+Math.sin(i*8)*.4:Math.sin(i*1.6)*.05,s?-.5:-.12),a(e.elbowR,s?-.6:-.2)),e.head.rotation.x=s?Math.sin(i*11)*.09:Math.sin(i*.8)*.04,e.head.rotation.y=n&&!s?Math.sin(i*.5)*.25:0,e.body.position.y=.8+(n?0:Math.sin(i*2.2)*.012)}dispose(){this.fig.root.parent&&this.fig.root.parent.remove(this.fig.root)}}});function Cf(r,t,e,i,n=!0){let s=new Wt,o=new yt({color:e}),a=new yt({color:e,transparent:!0,opacity:.22,depthWrite:!1}),l=(c,u,d,f)=>{let g=new tt(new te(d,f).rotateX(-Math.PI/2),o);g.position.set(c,.03,u),s.add(g)};l(0,-t/2,r+.5,.5),l(0,t/2,r+.5,.5),l(-r/2,0,.5,t),l(r/2,0,.5,t);let h=new tt(new te(r,t).rotateX(-Math.PI/2),a);if(h.position.y=.025,s.add(h),i){let c=new tt(new te(r*.9,r*.32).rotateX(-Math.PI/2),new yt({map:Ci(i,{w:512,h:180,color:"#ffffff",stroke:"#1d1530",size:140}),transparent:!0,depthWrite:!1}));c.position.set(0,.04,0),c.rotation.y=n?Math.PI:0,s.add(c)}return s.userData={w:r,d:t,fill:a},s}function dM(){let r=new Wt,t=new xt({color:16742938}),e=new xt({color:16777215}),i=new tt(new gt(.62,.08,.62),t);i.position.y=.04,r.add(i);let n=new tt(new Fi(.26,.8,12),t);n.position.y=.46,n.castShadow=!0,r.add(n);let s=new tt(new xe(.15,.19,.14,12),e);return s.position.y=.52,r.add(s),r}function pM(r){let t=new Wt,e=new yt({color:r}),i=new tt(new Fi(.9,1.4,4),e);i.rotation.x=Math.PI,i.position.y=.7,t.add(i);let n=new tt(new gt(.6,1.4,.6),e);return n.position.y=2,t.add(n),t}function mM(){let r=new Wt,t=new Wt;r.add(t);let e=new Jo;e.moveTo(-.6,-1.6),e.lineTo(.6,-1.6),e.lineTo(.6,.2),e.lineTo(1.5,.2),e.lineTo(0,1.9),e.lineTo(-1.5,.2),e.lineTo(-.6,.2),e.closePath();let i=new Al(e),n=new tt(i,new yt({color:3530858,side:mi}));n.scale.setScalar(1.4),t.add(n);let s=new tt(i,new yt({color:1905968,side:mi}));return s.scale.setScalar(1.65),s.position.set(0,-.05,-.04),t.add(s),r.userData.inner=t,r}function gM(){let r=new Wt,t=new tt(new xe(.07,.07,3.2,8),new xt({color:10133674}));t.position.y=1.6,r.add(t);let[e,i]=Te(256,256);i.fillStyle="#fff",i.beginPath(),i.arc(128,128,120,0,7),i.fill(),i.lineWidth=30,i.strokeStyle="#e8352c",i.beginPath(),i.arc(128,128,104,0,7),i.stroke(),i.fillStyle="#1d1530",i.font='900 120px "Arial Black", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText("30",128,136);let n=new tt(new xi(.7,28),new yt({map:Ae(e,{repeat:!1}),side:mi}));n.position.y=3.1,r.add(n);let s=new tt(new te(1.1,.6),new yt({map:Ci("SCHOOL",{w:256,h:128,color:"#1d1530",stroke:"#ffe14d",bg:"#ffe14d",size:80,italic:!1}),side:mi}));return s.position.y=2.1,r.add(s),r}function Wm(r){let t=[],e=Ci("L",{w:128,h:128,color:"#e8352c",stroke:"#ffffff",bg:"#ffffff",size:110,italic:!1});for(let[c,u]of[[2.29,0],[-2.36,Math.PI]]){let d=new tt(new te(.5,.5),new yt({map:e}));d.position.set(0,.62,c),d.rotation.y=u,r.body.add(d),t.push(d)}let[i,n]=Te(256,80);n.fillStyle="#ffffff",n.fillRect(0,0,256,80),n.fillStyle="#e8352c",n.font='900 70px "Arial Black", sans-serif',n.textBaseline="middle",n.fillText("L",12,44),n.fillStyle="#2c7be8",n.font='900 34px "Arial Black", sans-serif',n.fillText("LEARNER",66,44);let s=Ae(i,{repeat:!1}),o=new yt({map:s}),a=new xt({color:16777215}),l=new tt(new gt(1.3,.4,.32),[a,a,a,a,o,o]);l.position.set(0,1.42,-1.55),r.body.add(l),t.push(l);let h=[r.paintA,r.paintB];return r.setColors("#f6f6f2","#e8352c"),()=>{for(let c of t)r.body.remove(c);r.setColors(h[0],h[1])}}var Os,gh,fM,xh,Xm=wt(()=>{ee();Is();Rf();Os=.2,gh=new A,fM=new Je;xh=class{constructor(t){this.scene=t;let e=this.group=new Wt;e.name="m1course",t.add(e);let i=Oe.laneX;this.boxes={go:Cf(6,8,3530858,"STOP"),back:Cf(6,8,2923496,"BACK UP"),finish:Cf(6,8,16763167,"FINISH",!1)},this.boxes.go.position.set(i,Os,-11),this.boxes.back.position.set(i,Os,-21),this.boxes.finish.position.set(i,Os,5);for(let n in this.boxes)this.boxes[n].visible=!1,e.add(this.boxes[n]);this.gates=[[i-3,-2],[i+3,6],[i-3,14]].map(([n,s])=>{let o=new tt(new te(5.2,1.2).rotateX(-Math.PI/2),new yt({color:3530858,transparent:!0,opacity:.45,depthWrite:!1}));o.position.set(n,Os+.03,s),o.visible=!1,e.add(o);let a=[-1,1].map(l=>{let h=dM();return e.add(h),{obj:h,home:new A(n+l*2.9,Os,s),vel:new A,spin:new A,down:!1}});return{x:n,z:s,half:2.5,glow:o,cones:a}}),this.cones=this.gates.flatMap(n=>n.cones),this.arrow=pM(16769357),this.arrow.visible=!1,e.add(this.arrow),this.stopMat=new yt({color:16777215,transparent:!0,opacity:.9}),this.stopLine=new tt(new te(1,1).rotateX(-Math.PI/2),this.stopMat),this.stopLine.visible=!1,e.add(this.stopLine),this.turn=mM(),this.turn.visible=!1,e.add(this.turn),this.signs=[],this.t=0,this.arrowAt=null,this.resetCones(),this.showGates(!1)}show(t){for(let e in this.boxes)this.boxes[e].visible=e===t}inBox(t,e){let i=this.boxes[t],n=Math.abs(e.pos.x-i.position.x),s=Math.abs(e.pos.z-i.position.z);return n<i.userData.w/2-.9&&s<i.userData.d/2-1.2}resetCones(){for(let t of this.cones)t.down=!1,t.obj.position.copy(t.home),t.obj.rotation.set(0,0,0),t.vel.set(0,0,0)}showGates(t,e=-1){for(let i of this.cones)i.obj.visible=t;this.gates.forEach((i,n)=>{i.glow.visible=t&&n===e})}pointAt(t,e,i){this.arrowAt=t==null?null:new A(t,e,i),this.arrow.visible=!!this.arrowAt}stopLineAt(t,e,i,n){if(!t){this.stopLine.visible=!1;return}this.stopLine.visible=!0,this.stopLine.position.set(t.x,.04,t.z),this.stopLine.scale.set(e==="x"?.7:i,1,e==="x"?i:.7),this.stopMat.color.set(n?16726832:16777215),this.stopMat.opacity=n?.65+Math.sin(this.t*10)*.3:.85}turnArrowAt(t,e,i,n){if(!t){this.turn.visible=!1;return}this.turn.visible=!0,this.turn.position.set(t.x,5.2,t.z),this.turn.rotation.y=Math.atan2(-e,-i),this.turn.userData.inner.rotation.z=n==="right"?-Math.PI/2:0}addSchoolSigns(t){for(let[e,i,n]of t){let s=gM();s.position.set(e,Os,i),s.rotation.y=n,this.group.add(s),this.signs.push(s)}}knock(t){let e=0,i=fM.copy(t.root.quaternion).invert();for(let n of this.cones)n.down||!n.obj.visible||(gh.copy(n.obj.position).sub(t.pos).applyQuaternion(i),Math.abs(gh.x)<1.2&&Math.abs(gh.z)<2.45&&gh.y<1.5&&(n.down=!0,e++,n.vel.set(t.vel.x*1.1+(Math.random()-.5)*3,5+Math.random()*2,t.vel.z*1.1+(Math.random()-.5)*3),n.spin.set((Math.random()-.5)*14,(Math.random()-.5)*6,(Math.random()-.5)*14)));return e}update(t){this.t+=t;for(let e of this.cones){if(!e.down||e.vel.lengthSq()<1e-4)continue;let i=e.obj;i.position.addScaledVector(e.vel,t),e.vel.y-=25*t,i.rotation.x+=e.spin.x*t,i.rotation.y+=e.spin.y*t,i.rotation.z+=e.spin.z*t,i.position.y<Os&&(i.position.y=Os,e.vel.multiplyScalar(.4),e.vel.y=Math.abs(e.vel.y)*.3,e.spin.multiplyScalar(.5),i.rotation.x=Math.PI/2,e.vel.length()<.6&&e.vel.set(0,0,0))}this.arrowAt&&(this.arrow.position.set(this.arrowAt.x,this.arrowAt.y+1.2+Math.sin(this.t*4)*.4,this.arrowAt.z),this.arrow.rotation.y+=t*2),this.turn.visible&&(this.turn.position.y=5.2+Math.sin(this.t*3)*.3);for(let e of this.gates)e.glow.visible&&(e.glow.material.opacity=.3+Math.sin(this.t*6)*.2)}dispose(){this.scene.remove(this.group)}}});var yh,Pf,If,Lf,os,co,Df=wt(()=>{bi();yh=(r,t)=>t==="a"?r<7?"G":r<8?"Y":"R":r<8?"R":r<15?"G":"Y",Pf=(r,t)=>r>=0&&r<=Ze&&t>=0&&t<=Ke&&!((r===4||r===5)&&t>=6&&t<=9),If={a:7,s:15},Lf={a:9,s:1},os=10,co=class{constructor(t,{tol:e=1.5,zone:i=null,skip:n=null}={}){this.game=t,this.tol=e,this.zone=i,this.skip=n,this.inKey=null,this.paveT=0,this.roadT=0,this.paved=!1,this.crashCd=0,this.overT=0,this.speedCd=0,this.events=[]}reset(){this.inKey=null,this.paveT=this.roadT=this.overT=0,this.paved=!1,this.crashCd=this.speedCd=0}inZone(t,e){let i=this.zone;return!!i&&t>i.x0&&t<i.x1&&e>i.z0&&e<i.z1}update(t){let e=this.game,i=e.car,n=i.pos,s=this.events;s.length=0;let o=Math.sin(i.yaw),a=Math.cos(i.yaw),l=Math.hypot(i.vel.x,i.vel.z),h=i.speed>=0?1:-1,c=n.x+o*2*h,u=n.z+a*2*h,d=Math.round((c-$t(0))/ci),f=Math.round((u-Pt(0))/ci),g=null;if(Pf(d,f)){let m=$t(d),p=Pt(f),y=Math.abs(c-m),v=Math.abs(u-p),_=Math.abs(a)>.85?"a":Math.abs(o)>.85?"s":v>y?"a":"s",C=_==="a"?v:y,E=_==="a"?y:v;C<os-this.tol&&E<os?(g=d+","+f,g!==this.inKey&&l>2&&yh(e.props.phase,_)==="R"&&s.push({type:"redLight",a:d,s:f})):this.inKey===d+","+f&&C<os+1&&E<os+1&&(g=this.inKey)}this.inKey=g,e.world.groundHeight(n.x,n.z)>.1&&!(this.skip&&this.skip(n.x,n.z))?(this.paveT+=t,this.roadT=0,this.paveT>.5&&!this.paved&&(this.paved=!0,s.push({type:"pavement"}))):(this.roadT+=t,this.roadT>1&&(this.paved=!1,this.paveT=0)),this.crashCd-=t;for(let m of i.events)(m.type==="bonk"||m.type==="hit")&&m.impact>3&&this.crashCd<=0&&(this.crashCd=2,s.push({type:"crash",what:m.what||"wall"}));return this.speedCd-=t,this.inZone(n.x,n.z)&&l>this.zone.limit?(this.overT+=t,this.overT>1&&this.speedCd<=0&&(this.speedCd=5,s.push({type:"speeding"}))):this.overT=0,s}ahead(){let t=this.game,e=t.car,i=e.pos,n=Math.sin(e.yaw),s=Math.cos(e.yaw),o=Math.abs(s)>=Math.abs(n)?"a":"s",a=null;if(o==="a"){let h=Math.round((i.x-$t(0))/ci),c=Math.sign(s);if(Math.abs(i.x-$t(h))>os)return null;for(let u=0;u<=Ke;u++){let d=(Pt(u)-i.z)*c;d>os-1&&d<75&&Pf(h,u)&&(!a||d<a.rel)&&(a={a:h,s:u,rel:d})}}else{let h=Math.round((i.z-Pt(0))/ci),c=Math.sign(n);if(Math.abs(i.z-Pt(h))>os)return null;for(let u=0;u<=Ze;u++){let d=($t(u)-i.x)*c;d>os-1&&d<75&&Pf(u,h)&&(!a||d<a.rel)&&(a={a:u,s:h,rel:d})}}if(!a)return null;let l=a.rel-os-2.2;return l>60?null:{state:yh(t.props.phase,o),dist:l,a:a.a,s:a.s,axis:o}}}});var qm,Mn,zf,uo,Ym,_h,$m,xM,dr,yM,Zm,vh,fo,Km=wt(()=>{ee();oa();bi();Rf();Vm();Gm();Xm();Df();qm=.2,Mn=Oe.laneX,zf={x:Mn,z:-23,yaw:0},uo={x:Mn-2.7,z:-20.5},Ym={x:Mn,z:-8},_h={x0:$t(3),x1:$t(5),z0:Pt(10)-10,z1:Pt(10)+10,limit:35/3.6},$m=(r,t)=>r>Oe.yard.x0&&r<Oe.yard.x1&&t>Oe.yard.z0&&t<Oe.yard.z1||r>Oe.gate.x0-3&&r<Oe.gate.x1+3&&t>=Oe.yard.z1-1&&t<Oe.gate.z+5,xM={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]},dr=[{a:3,s:11,d:"W",turn:"right"},{a:3,s:10,d:"N",turn:"right",force:!0},{a:4,s:10,d:"E",turn:"straight"},{a:5,s:10,d:"E",turn:"right",force:!0},{a:5,s:11,d:"S",turn:"right"},{a:4,s:11,d:"W",turn:"straight"}].map(r=>{let[t,e]=xM[r.d],i=-e,n=t,s=$t(r.a),o=Pt(r.s),a=l=>({x:s-t*l+i*4.6,z:o-e*l+n*4.6});return{...r,dx:t,dz:e,cx:s,cz:o,axis:e?"a":"s",exit:r.turn==="right"?[i,n]:[t,e],stop:a(10),sign:a(-2),start:{...a(66),yaw:Math.atan2(t,e)},pos:new A(s,1.5,o)}}),yM=new A(Mn,1.5,Oe.gate.z+4),Zm=new Set(["goStop","reverse","slalom","yardLight","city","park"]),vh=["Well done!","Great driving!","Super!","Nice and safe!","You are a natural!"],fo=class extends zn{static decorate(t){(t.landmarks||(t.landmarks={})).drivingSchool=Hm(t.scene,t.world)}begin(t){let e=this.game,i=e.car;if(this.hud||(this.hud=new ph(document.getElementById("hud")),this.ivy=new mh(e.scene),this.course=new xh(e.scene),this.course.addSchoolSigns([[_h.x0+14,Pt(10)+11,-Math.PI/2],[_h.x1-12,Pt(10)+11,-Math.PI/2]]),this.undoCar=Wm(i),this.rules=new co(e,{tol:1.5,zone:_h,skip:$m}),this.light=e.landmarks.drivingSchool.light,this.queue=[],this.sayT=0,this.totalWarn=0,this.perfect=0),i.allowTurbo=!1,i.allowHop=!1,i.seatX=.42,i.frozen=!1,this.hud.hideCard(),this.rules.reset(),this.course.showGates(!1),this.course.show(null),this.course.stopLineAt(null),this.course.turnArrowAt(null),this.course.pointAt(null),this.cityWarn=0,this.hud.warnings(0,0),this.hud.light(null),this.stageT=0,this.outT=0,this.queue.length=0,this.won=!1,this.zoneSaid=!1,this.goSaid=!1,this.lightT=0,this.praisedYard=!1,t==="start"||!t)e.player.state==="drive"&&e.player.exitCar(),i.place(zf.x,zf.z,zf.yaw),this.ivy.standAt(uo.x,qm,uo.z,0),e.player.teleport(new A(Ym.x,qm+.3,Ym.z)),e.player.yaw=Math.PI,e.cam.yaw=0,e.cam.pitch=.3,e.cam.first=!0,this.light.set("G"),this.course.resetCones(),this.totalWarn=0,this.perfect=0,this._stage("meet"),this.say("Hello, {name}! Come over here, I am by the car!");else if(t==="slalom")this._seat(Mn,-21,0),this.light.set("G"),this.course.resetCones(),this._stage("slalom");else{let n=Math.max(0,Math.min(5,parseInt(t.slice(4),10)-1||0)),s=dr[n];this._seat(s.start.x,s.start.z,s.start.yaw),this.light.set("G"),e.props.phase=Lf[s.axis],this._stage("city",n)}}_seat(t,e,i){let n=this.game,s=n.car,o=n.player;s.place(t,e,i),o.state!=="drive"&&o.enterCar(s),this.ivy.board(s),n.cam.yaw=i+Math.PI,n.cam.pitch=.3,n.cam.first=!0}say(t,e=!1){t=t.replace("{name}",this.game.save.name||"friend"),e?(this.queue.length=0,this._speak(t)):this.sayT>0||this.queue.length?this.queue.push(t):this._speak(t)}_speak(t){let e=1.4+t.length*.062;this.sayT=e,this.hud.say(t,e+.6),this.ivy.talk(e*.85),this.game.audio.speak(t,1.15,1)}_stage(t,e=0){this.stage=t,this.stageT=0,this.stopT=0;let i=this.course;switch(i.show(null),i.pointAt(null),this._wp(null),t){case"meet":this._obj("Walk over to Instructor Ivy"),i.pointAt(uo.x,2.6,uo.z);break;case"getIn":this._obj("Get in the learner car \u2014 press C"),i.pointAt(this.game.car.pos.x,2.6,this.game.car.pos.z);break;case"goStop":this._obj("Drive to the green box and STOP"),i.show("go"),i.pointAt(Mn,1.5,-11);break;case"reverse":this._obj("Hold S to back up into the blue box"),i.show("back"),i.pointAt(Mn,1.5,-21);break;case"slalom":this.gate=0,this.prevZ=this.game.car.pos.z,this._obj("Drive through the green gates"),this.course.showGates(!0,0);break;case"yardLight":this.waitT=0,this._obj("Stop at the red light \u2014 wait for green"),i.pointAt(Mn,1.5,Oe.stopZ-3);break;case"city":this._target(e),this.course.showGates(!1);break;case"park":this._obj("Park in the yellow FINISH box"),i.show("finish"),i.pointAt(Mn,1.5,5);break}}_obj(t){this.objText=t,this.hud.objective(t)}_wp(t){this.wpNow=t,this.game.ui.setWaypoint(t)}_target(t){if(this.target=t,this.entered=!1,this.forced=!1,this.released=!1,this.hinted=!1,this.praised=!1,this.waitT=0,t<dr.length){let e=dr[t];this._obj(`Light ${t+1} of 6: ${e.turn==="right"?"turn right \u27A1":"go straight on \u2B06"}`),this._wp({pos:e.pos,label:e.turn==="right"?"\u27A1 Turn right":"\u2B06 Straight on",color:"#35e06a"}),this.course.turnArrowAt(e.sign,e.dx,e.dz,e.turn)}else this._obj("Turn right into the driving school"),this._wp({pos:yM,label:"\u27A1 Driving school",color:"#35e06a"}),this.course.turnArrowAt({x:Mn+8,z:Pt(11)-4.6},-1,0,"right"),this.course.stopLineAt(null)}update(t){let e=this.game,i=e.car,n=e.player,s=e.input;if(s.homePressed){e.missions.stop();return}this.stageT+=t,this.sayT-=t,this.sayT<=0&&this.queue.length&&this._speak(this.queue.shift()),this.course.update(t),this.ivy.update(t),this.hud.update(t);let o=n.state==="drive"&&n.car===i,a=Math.hypot(i.vel.x,i.vel.z);if(this.hud.speedo(o&&Zm.has(this.stage),a*3.6,this.stage==="city"&&this.rules.inZone(i.pos.x,i.pos.z)?30:0,this.rules.inZone(i.pos.x,i.pos.z)&&a>_h.limit),this.stage==="failed"){this.stageT>.6&&s.actionPressed&&this.begin(this.failCp);return}if(this.stage==="licence"){this.stageT>1.2&&s.actionPressed&&(this.won=!0,this.win({stars:this.stars,coins:this.coins}));return}if(Zm.has(this.stage)&&!o){if(this.outT===0&&(e.ui.setWaypoint({pos:i.pos,label:"\u{1F697} Learner car",color:"#ffe14d"}),this.hud.objective("Get back in the car \u2014 press C"),this.hud.light(null)),this.outT+=t,this.outT>10&&this.outT-t<=10&&this.say("Hop back in, {name}! We are in the middle of a lesson.",!0),this.stage==="city"&&this.outT>30){e.missions.stop();return}return}switch(this.outT>0&&(this.outT=0,this.hud.objective(this.objText),e.ui.setWaypoint(this.wpNow)),this.stage){case"meet":this._meet();break;case"getIn":o&&this._boarded();break;case"goStop":this._box("go",a,t,()=>{this.say("Great stop, {name}!"),this.say("Now hold S to go backwards into the blue box. Look behind you!"),this._stage("reverse")});break;case"reverse":this._box("back",a,t,()=>{this.say("Brilliant! Now steer with A and D. Drive through the green gates!"),this._stage("slalom")});break;case"slalom":this._slalom(t);break;case"yardLight":this._yardLight(t,a);break;case"city":this._city(t,a);break;case"park":this._box("finish",a,t,()=>this._licence());break}}_meet(){let t=this.game,e=t.player.pos;if(t.player.state==="drive"&&t.player.car===t.car){this._boarded();return}let i=Math.hypot(e.x-uo.x,e.z-uo.z)<3.5;i&&t.ui.setPrompt("\u{1F44B} Press <b>F</b> to talk to Ivy"),i&&t.input.actionPressed&&(t.ui.setPrompt(""),this.say("Welcome to Brick City Driving School! Every hero needs a driving licence.",!0),this.say("Today you learn to go, stop and steer, and the most important rule of all: red means STOP!"),this.say("Hop in the learner car. Press C!"),this._stage("getIn"))}_boarded(){this.ivy.board(this.game.car),this.say("Let's go! Press W to go, and S to stop. Drive to the green box.",!0),this._stage("goStop")}_box(t,e,i,n){let s=this.game.car,o=t!=="back"||Math.abs(Math.atan2(Math.sin(s.yaw),Math.cos(s.yaw)))<.6;this.course.inBox(t,s)&&e<.5&&o?(this.stopT+=i,this.stopT>.8&&(this.game.audio.coin(4),this.game.fx.sparkle(s.pos.clone().setY(2),3530858,20),n())):this.stopT=0}_slalom(t){let e=this.game,i=e.car,n=this.course,s=n.gates[this.gate],o=n.knock(i);if(o&&(this.totalWarn+=o,e.fx.pop("BONK!",i.pos.clone().setY(3),"#ff7a1a",2.6),e.audio.pop(),this.say("Oops, a cone! Steer gently.",!0)),s){n.pointAt(s.x,1.5,s.z);let a=i.pos.z;this.prevZ<s.z&&a>=s.z&&(Math.abs(i.pos.x-s.x)<s.half?(e.audio.coin(this.gate*2),e.fx.sparkle(new A(s.x,1.5,s.z),3530858,16),this.gate++,n.showGates(!0,this.gate),this.gate===2?(this.say("See the little traffic light at the end? Watch it!",!0),this.light.set("Y"),this.lightT=1.2):this.say(vh[Math.random()*vh.length|0])):this.say("Missed the gate! Back up and drive through the green gap.",!0)),this.prevZ=a}this.lightT>0&&(this.lightT-=t,this.lightT<=0&&this.light.set("R")),this.gate>=n.gates.length&&(this.light.set("R"),this.say("Red means STOP. Stop before the white line!",!0),this._stage("yardLight"))}_yardLight(t,e){let i=this.game,n=i.car,s=n.pos.z+Math.cos(n.yaw)*2.2;if(this.hud.light(this.light.state,Oe.stopZ-s,this.light.state==="R"),this.light.state!=="G"){if(s>Oe.stopZ+.4){i.audio.tone(160,.4,{to:80,type:"square",vol:.14}),this.say("Whoa! That light was red. Let's try that again!",!0),n.place(Mn,2,0),this.waitT=0,this.light.set("R");return}e<.5&&s>Oe.stopZ-14&&(this.waitT+=t,this.waitT>.3&&!this.praisedYard&&(this.praisedYard=!0,this.say("Perfect stop! Now wait for green\u2026",!0)),this.waitT>3&&(this.light.set("G"),i.audio.coin(6),this.say("Green means GO! Drive out of the gate and turn right.",!0),this.hud.light(null)))}n.pos.z>Oe.gate.z+3&&(this.hud.light(null),this.praisedYard=!1,this.say("Into the city! Follow the green arrows. Red means stop, yellow means get ready, green means go!",!0),this._stage("city",0))}_city(t,e){let i=this.game,n=i.car,s=n.pos;for(let f of this.rules.update(t)){if(f.type==="redLight"){this._fail("That light was RED!","Watch the light at the top of the screen. Red means stop before the white line.");return}if(this._warn(f.type),this.stage!=="city")return}if(this.rules.inZone(s.x,s.z)&&!this.zoneSaid&&(this.zoneSaid=!0,this.say("Kids are playing here. Slow down to 30!",!0)),this.target>=dr.length){let f=this.rules.ahead();this.hud.light(f?f.state:null,f?f.dist:0,f&&f.state==="R"&&f.dist<30),$m(s.x,s.z)&&s.z<Oe.yard.z1-1.5&&(this.course.turnArrowAt(null),this.game.ui.setWaypoint(null),this.hud.light(null),this.say("Park in the yellow box."),this._stage("park"));return}let o=dr[this.target],a=yh(i.props.phase,o.axis),l=(o.stop.x-s.x)*o.dx+(o.stop.z-s.z)*o.dz-2.2,c=l>-2&&l<60&&Math.abs((s.x-o.stop.x)*o.dz-(s.z-o.stop.z)*o.dx)<12?{state:a,dist:l}:this.rules.ahead();this.hud.light(c?c.state:null,c?c.dist:0,c&&c.state==="R"&&c.dist<30),this.course.stopLineAt(o.stop,o.axis==="s"?"x":"z",9.2,a==="R"&&l<35&&l>-2);let u=o.axis==="a"?16-i.props.phase:8-i.props.phase;if(o.force&&!this.forced&&l<Math.max(25,e*2.2+8)&&l>6&&(this.forced=!0,a==="G"&&(i.props.phase=If[o.axis],this.say("The light is changing! Get ready to stop.",!0),this.hinted=!0)),o.force&&this.forced&&!this.praised&&a==="R"&&u<2.5&&l>-1&&(i.props.phase=Lf[o.axis]),!this.hinted&&a!=="G"&&l<45&&l>5&&(this.hinted=!0,this.say("Red light ahead. Get ready to stop.",!0)),a!=="G"&&e<.5&&l>-1.5&&l<30?(this.waitT+=t,!this.praised&&this.waitT>.3&&(this.praised=!0,this.perfect++,i.fx.pop("PERFECT STOP!",s.clone().setY(3.4),"#35e06a",2.8),i.audio.coin(5),this.say("Perfect stop! Now wait for green\u2026",!0)),o.force&&!this.released&&this.waitT>3&&a==="R"&&u>2&&(this.released=!0,i.props.phase=If[o.axis==="a"?"s":"a"])):this.waitT=0,this.praised&&a==="G"&&!this.goSaid&&(this.goSaid=!0,this.say("Green! Off you go!",!0)),Math.abs(s.x-o.cx)<10&&Math.abs(s.z-o.cz)<10)this.entered=!0;else if(this.entered){this.entered=!1;let f=n.vel,g=Math.hypot(f.x,f.z)||1;(f.x*o.exit[0]+f.z*o.exit[1])/g>.5?(i.audio.coin(this.target+3),this.goSaid=!1,this._target(this.target+1),this.say(this.target>=dr.length?"Last one! Turn right into the driving school.":vh[Math.random()*vh.length|0])):this.say("Oops, wrong way! Follow the green arrow.",!0)}}_warn(t){let e=this.game;this.cityWarn++,this.totalWarn++,this.hud.warnings(this.cityWarn,3),e.fx.pop("OOPS!",e.car.pos.clone().setY(3.2),"#ff7a1a",2.6),e.audio.tone(220,.25,{to:140,type:"square",vol:.1});let i={pavement:"Bumpy! Stay on the grey road.",crash:"Ouch! Careful, leave space around you.",speeding:"Too fast! Kids are playing here. Slow down to 30!"}[t];this.cityWarn>=3?this._fail("Too many bumps!","Go slower and stay on the grey road."):this.say(i,!0)}_fail(t,e){let i=this.game;this.failCp="city"+(Math.min(this.target,dr.length-1)+1),this.stage="failed",this.stageT=0,i.car.frozen=!0,this.hud.failCard(t,e),this.hud.light(null),i.ui.setWaypoint(null),this.course.turnArrowAt(null),this.course.stopLineAt(null),i.audio.tone(180,.5,{to:70,type:"square",vol:.14}),this.say(t.startsWith("That light")?"Whoa! That light was red. Let's try that again!":"That's too many bumps. Let's practise again!",!0)}_licence(){let t=this.game,e=t.car;this.stage="licence",this.stageT=0,e.frozen=!0,this.stars=this.totalWarn===0&&this.perfect>=2?3:this.totalWarn<=1?2:1,this.coins=10+5*this.stars;let i=new Date;this.hud.objective(""),this.hud.light(null),this.hud.warnings(0,0),this.hud.licenceCard({name:t.save.name||"Hero",shirt:t.save.shirt||"#e8352c",stars:this.stars,coins:this.coins,date:i.toLocaleDateString()}),t.fx.confetti(e.pos.clone().setY(3)),t.audio.fanfare(),this.say("You did it, {name}! Here is your driving licence!",!0)}cleanup(){let t=this.game,e=t.car,i=t.player;this.hud&&(this.hud.dispose(),this.course.dispose(),this.ivy.dispose(),this.undoCar(),e.allowTurbo=!0,e.allowHop=!0,e.frozen=!1,e.seatX=0,this.won||(i.state==="drive"&&i.car===e&&i.exitCar(),e.reset()),t.ui.setWaypoint(null),t.ui.setPrompt(""),this.light.set("G"),this.hud=null)}};Tn(fo,"checkpoints",["start","slalom","city1","city2","city3","city4","city5","city6"])});function Qm(r,t,e){let i=document.createElement("canvas");i.width=r,i.height=t,e(i.getContext("2d"),r,t);let n=new As(i);return n.colorSpace=si,n.anisotropy=4,n}var Jm,jm,_M,vM,bh,t0=wt(()=>{ee();uh();ss();Jm=15912247,jm=1780276;_M=()=>Qm(512,96,(r,t,e)=>{let i=[.32,.6,.42,.82,.5,.94,0,0,0,.88,.46,.7,.55,.3],n=t/i.length;r.fillStyle="#1b2a34",i.forEach((s,o)=>{s&&r.fillRect(o*n+2,e*(1-s),n-4,e*s)}),r.fillRect(0,e*.86,t,e*.14),r.font=`900 ${e*.6|0}px Impact, "Arial Black", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText("TAXI",t/2,e*.48)}),vM=()=>Qm(256,80,(r,t,e)=>{r.fillStyle="#ffffff",r.fillRect(0,0,t,e),r.fillStyle="#2c7be8",r.beginPath(),r.roundRect(6,24,t-12,e-30,10),r.fill(),r.fillStyle="#2c7be8",r.font='italic 900 18px "Arial Black", sans-serif',r.textAlign="left",r.textBaseline="middle",r.fillText("welcome to",12,13),r.fillStyle="#ffffff",r.font='italic 900 34px Impact, "Arial Black", sans-serif',r.textAlign="center",r.fillText("BRICK CITY \u2708",t/2,52)}),bh=class extends Ns{constructor(t){let e={},i=t.props,n=Object.create(i);n.dynamic=(s,o,a,l)=>{let h=Math.hypot(a.x,a.z),c=i.dynamic(s,o,a,l);return c&&e.taxi&&(e.taxi.hits++,e.taxi.hitSpeed=h),c},super(t.scene,t.world,n,t.fx,t.audio,Jm,jm),e.taxi=this,this.hits=0,this.hitSpeed=0,this.bonks=0}_build(){let t=this.root=new Wt,e=this.mA=Gt(Jm,{roughness:.35}),i=this.mB=Gt(jm,{roughness:.5}),n=Gt(2106414),s=Gt(7106152),o=Gt(16777215,{roughness:.4}),a=new Ri({color:12577279,transparent:!0,opacity:.4,roughness:.1}),l=(f,g,x,m,p=0)=>{let y=G(h,f,a,g,x,m);return y.rotation.x=p,y.castShadow=!1,y.userData.noOutline=!0,y},h=this.body=oi(t,0,0,0);G(h,j(2,.5,4.6),e,0,.62,0),G(h,j(2.04,.16,4.4),i,0,.42,0),G(h,j(1.9,.22,1.5),e,0,.95,1.45).rotation.x=.1,G(h,j(1.9,.3,1.2),e,0,.98,-1.65);for(let f of[-.5,0,.5])for(let g of[-1.35,-1.9])G(h,Me(.13,.13,.1,10),e,f,1.18,g);G(h,j(1.78,.12,1.75),i,0,1.62,-.28);for(let f of[-1,1])G(h,j(.1,.52,.1),i,f*.84,1.36,.5),G(h,j(.1,.52,.28),i,f*.84,1.36,-1.04);G(h,j(1.5,.3,1.6),n,0,.92,-.25),G(h,ns(.2,.04,6,14),n,-.4,1.15,.3).rotation.x=-.5,l(j(1.62,.5,.04),0,1.33,.62,-.38),l(j(1.6,.4,.04),0,1.36,-1.13);for(let f of[-1,1])l(j(.04,.36,1.28),f*.85,1.36,-.27);G(h,j(1.5,.22,.1),i,0,.6,2.31),G(h,j(2.02,.14,.2),i,0,.36,2.3),G(h,j(2.02,.14,.2),i,0,.36,-2.3);for(let f of[-1,1])G(h,ui(.16),new yt({color:16774080}),f*.68,.78,2.22).userData.noOutline=!0,G(h,j(.42,.14,.06),new yt({color:16724016}),f*.6,.84,-2.31).userData.noOutline=!0;this.doorTex=_M();let c=new yt({map:this.doorTex,transparent:!0,depthWrite:!1});for(let f of[-1,1]){let g=new tt(new te(3.4,.62),c);g.position.set(f*1.012,.64,.05),g.rotation.y=f*Math.PI/2,g.renderOrder=1,h.add(g)}let u=this.sign=oi(h,0,1.68,-.28);G(u,j(.36,.08,1.2),i,0,.04,0),G(u,j(.3,.36,1.1),o,0,.26,0),this.signTex=vM();let d=new yt({map:this.signTex});for(let f of[-1,1]){let g=new tt(new te(1.06,.33),d);g.position.set(f*.152,.26,0),g.rotation.y=f*Math.PI/2,u.add(g)}this.lampMat=new yt({color:3530858}),G(u,j(.22,.12,.22),this.lampMat,0,.5,.38).userData.noOutline=!0,this.flames=[];for(let f of[-1,1]){let g=G(h,ih(.14,.9,8),new yt({color:16752671}),f*.45,.5,-3);g.rotation.x=-Math.PI/2,g.castShadow=!1,g.userData.noOutline=!0,g.visible=!1,this.flames.push(g)}this.wheels=[];for(let f of[-1,1])for(let g of[-1,1]){let x=oi(t,f*1.06,.48,g*1.5),m=oi(x,0,0,0);G(m,Me(.48,.48,.4,16),n).rotation.z=Math.PI/2,G(m,Me(.24,.24,.44,10),s).rotation.z=Math.PI/2,G(m,j(.46,.1,.62),s),this.wheels.push({w:x,spin:m,front:g>0})}Ui(t,.04),this.scene.add(t),this.blob=new tt(new xi(1,20),new yt({color:0,transparent:!0,opacity:.32,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.blob.scale.set(1.5,2.8,1),this.blob.renderOrder=2,this.scene.add(this.blob)}_bonk(...t){this.bonkT<=0&&this.bonks++,super._bonk(...t)}setBusy(t){this.lampMat.color.set(t?16726832:3530858)}place(t,e,i){if(super.place){super.place(t,e,i);return}this.pos.set(t,0,e),this.yaw=i,this.speed=this.vy=this.steer=this.pitch=this.roll=0,this.vel.set(0,0,0),this.grounded=!0,this._place()}door(t){return t.set(this.pos.x-Math.cos(this.yaw)*1.6,0,this.pos.z+Math.sin(this.yaw)*1.6)}dispose(){this.scene.remove(this.root),this.scene.remove(this.blob),this.doorTex.dispose(),this.signTex.dispose()}}});function n0(r,t){let e=Math.round((r-$t(0))/84),i=Math.round((t-Pt(0))/84);return bM(e,i)&&Math.abs(r-$t(e))<10&&Math.abs(t-Pt(i))<10?{a:e,s:i}:null}function Uf(r,t){let e=null,i=1/0;for(let s=0;s<po;s++)for(let o=0;o<wn-1;o++){if(!mo(s,o))continue;let a=Lt(t,Pt(o),Pt(o+1)),l=Math.hypot(r-$t(s),t-a);l<i&&(i=l,e={kind:"a",a:s,s:o,px:$t(s),pz:a})}for(let s=0;s<wn;s++)for(let o=0;o<po-1;o++){if(!go(o,s))continue;let a=Lt(r,$t(o),$t(o+1)),l=Math.hypot(r-a,t-Pt(s));l<i&&(i=l,e={kind:"s",a:o,s,px:a,pz:Pt(s)})}let n=e;return n.kind==="a"?{x:r,z:t,px:n.px,pz:n.pz,perp:i,seg:`a${n.a}:${n.s}`,along:n.pz,ends:[{n:Fs(n.a,n.s),d:n.pz-Pt(n.s)},{n:Fs(n.a,n.s+1),d:Pt(n.s+1)-n.pz}]}:{x:r,z:t,px:n.px,pz:n.pz,perp:i,seg:`s${n.s}:${n.a}`,along:n.px,ends:[{n:Fs(n.a,n.s),d:n.px-$t(n.a)},{n:Fs(n.a+1,n.s),d:$t(n.a+1)-n.px}]}}function MM(r,t){let e=r/wn|0,i=r%wn;mo(e,i)&&t(Fs(e,i+1)),mo(e,i-1)&&t(Fs(e,i-1)),go(e,i)&&t(Fs(e+1,i)),go(e-1,i)&&t(Fs(e-1,i))}function wM(r){let t=new Float64Array(Mh).fill(1/0),e=new Int32Array(Mh).fill(-1),i=new Uint8Array(Mh);for(let[n,s]of r)s<t[n]&&(t[n]=s);for(;;){let n=-1,s=1/0;for(let o=0;o<Mh;o++)!i[o]&&t[o]<s&&(s=t[o],n=o);if(n<0)break;i[n]=1,MM(n,o=>{let a=s+84;a<t[o]&&(t[o]=a,e[o]=n)})}return{dist:t,prev:e}}function pr(r,t){let e=Uf(r,t),{dist:i,prev:n}=wM(e.ends.map(a=>[a.n,e.perp+a.d])),s=a=>e.seg===a.seg?e.perp+a.perp+Math.abs(e.along-a.along):1/0,o=a=>{let l=null,h=1/0;for(let c of a.ends){let u=i[c.n]+c.d+a.perp;u<h&&(h=u,l=c)}return{end:l,d:h}};return{distTo(a,l){let h=Uf(a,l);return Math.min(s(h),o(h).d)},pathTo(a,l){let h=Uf(a,l),{end:c,d:u}=o(h),d=[{x:r,z:t},{x:e.px,z:e.pz}];if(s(h)<=u)return d.concat([{x:h.px,z:h.pz},{x:a,z:l}]);let f=[];for(let g=c.n;g>=0;g=n[g])f.push(EM(g));return d.concat(f.reverse(),[{x:h.px,z:h.pz},{x:a,z:l}])}}}var po,wn,Mh,e0,i0,Fs,mo,go,bM,EM,aa=wt(()=>{bi();on();po=Ze+1,wn=Ke+1,Mh=po*wn,e0=r=>r===4||r===5,i0=r=>r>=6&&r<=9,Fs=(r,t)=>r*wn+t,mo=(r,t)=>r>=0&&r<po&&t>=0&&t<wn-1&&!(e0(r)&&t>=5&&t<=9),go=(r,t)=>r>=0&&r<po-1&&t>=0&&t<wn&&!(i0(t)&&r>=3&&r<=5),bM=(r,t)=>r>=0&&r<po&&t>=0&&t<wn&&!(e0(r)&&i0(t));EM=r=>({x:$t(r/wn|0),z:Pt(r%wn)})});var We,wh,kf=wt(()=>{bi();hh();We=(r,t,e,i,n,s={})=>({id:r,name:t,icon:e,pos:{x:i,z:n},...s}),wh=Object.fromEntries([We("start","Start building","\u{1F3E0}",0,27,{block:[4,10]}),We("drivingSchool","Driving School","\u{1F6A6}",ie(3)+52,Bt(10)+64,{block:[3,10]}),We("carWash","Bubbles Car Wash","\u{1FAE7}",ie(5)+32,Bt(10),{block:[5,10]}),We("taxiRank","Taxi rank","\u{1F695}",ie(5)+32,Pt(11)+8.4),We("hospital","Hospital","\u{1F3E5}",$t(6)+8.4,Bt(12)+32,{block:[6,12]}),We("policeStation","Police Station","\u{1F693}",ie(2)+64,Bt(15)+32,{block:[2,15]}),We("helipad","Police helipad","\u{1F681}",ie(2)+64,Bt(15)+32,{block:[2,15]}),We("prison","Brick Rock Prison","\u{1F512}",ie(0)+32,Bt(0)+64,{block:[0,0]}),We("safehouse","Rusty's Secret Garage","\u{1F3DA}\uFE0F",ie(8)+32,Bt(20),{block:[8,20]}),We("diner","Rocket Diner","\u{1F680}",$t(7)+8.4,Bt(11)+32,{block:[7,11]}),We("fireStation","Fire Station","\u{1F692}",$t(2)+8.4,Bt(11)+32,{block:[1,11]}),We("warehouse","Brick Box Warehouse","\u{1F4E6}",$t(2)+8.4,Bt(8)+32,{block:[1,8]}),We("depot","City Depot","\u267B\uFE0F",$t(8)+8.4,Bt(8)+32,{block:[8,8]}),We("pipsHouse","Pip's House","\u{1F382}",$t(7)+8.4,Bt(4)+32,{block:[7,4]}),We("toyShop","Tiny Bricks Toy Shop","\u{1F9F8}",ie(5)+32,Pt(13)+8.4),We("buildingSite","Building site","\u{1F3D7}\uFE0F",ie(7)+32,Pt(16)+8.4),We("hotDog","Frank's Hot Dog Hut","\u{1F32D}",20,Vt.z1-8),We("iceCream","Scoops ice-cream van","\u{1F366}",-30,Pt(21)+8.4),We("balloons","Bella's Balloons","\u{1F388}",fi.x,fi.z+fi.r+8),We("northBridge","North bridge","\u{1F309}",384,Pt(6)),We("southBridge","South bridge","\u{1F309}",384,Pt(16)),We("tower","The Big Tower","\u{1F5FC}",0,Bt(12)-6),We("pier","Pier & Ferris wheel","\u{1F3A1}",0,Pt(21)+12)].map(r=>[r.id,r]))});function de(r,t,e,i){return r==="a"?{x:$t(t)+i*8.4,z:e,yaw:i>0?Math.PI:0,px:$t(t)+i*11.6,pz:e}:{x:e,z:Pt(t)+i*8.4,yaw:i>0?Math.PI/2:-Math.PI/2,px:e,pz:Pt(t)+i*11.6}}function SM(){let r=new Set(["4,12"]);for(let i of Object.values(wh))i.block&&r.add(i.block.join(","));let t=Object.values(Eh).concat([as]),e=[];for(let i=0;i<Ze;i++)for(let n=0;n<Ke;n++){if(an(i,n)||r.has(i+","+n))continue;let s=ie(i)+32,o=Bt(n)+32;[["n",go(i,n),de("s",n,s,1)],["s",go(i,n+1),de("s",n+1,s,-1)],["w",mo(i,n),de("a",i,o,1)],["e",mo(i+1,n),de("a",i+1,o,-1)]].forEach(([l,h,c],u)=>{if(!h||t.some(f=>Math.hypot(f.x-c.x,f.z-c.z)<40))return;let d=s0[(i*7+n*3+u*5)%s0.length];e.push({id:`h${i}.${n}${l}`,name:`the ${d} door`,icon:"\u{1F3E0}",...c})})}return e}var as,ki,Eh,s0,Nf,Bf=wt(()=>{bi();kf();aa();as=de("s",11,ie(5)+32,1),ki=(r,t,e,i)=>({id:r,name:t,icon:e,...i}),Eh=Object.fromEntries([ki("pier","the Pier","\u{1F3A1}",de("s",21,0,1)),ki("tower","the Big Tower","\u{1F5FC}",de("s",12,0,1)),ki("pond","the Duck Pond","\u{1F986}",de("a",3,-322,1)),ki("hotDog","Frank's Hot Dogs","\u{1F32D}",de("s",10,20,-1)),ki("diner","the Rocket Diner","\u{1F680}",de("a",7,Bt(11)+32,1)),ki("hospital","the Hospital","\u{1F3E5}",de("a",6,Bt(12)+32,1)),ki("police","the Police Station","\u{1F693}",de("a",3,Bt(15)+32,-1)),ki("start","the Start Building","\u{1F3E0}",de("s",11,16,-1)),ki("pips","Pip's House","\u{1F382}",de("a",7,Bt(4)+32,1)),ki("toys","the Toy Shop","\u{1F9F8}",de("s",13,ie(5)+32,1)),ki("fire","the Fire Station","\u{1F692}",de("a",2,Bt(11)+32,-1)),ki("carWash","the Car Wash","\u{1FAE7}",de("s",10,ie(5)+32,1)),ki("school","the Driving School","\u{1F6A6}",de("s",11,ie(3)+32,-1)),ki("warehouse","the Warehouse","\u{1F4E6}",de("a",2,Bt(8)+32,-1)),ki("site","the Building Site","\u{1F3D7}\uFE0F",de("s",16,ie(7)+32,1))].map(r=>[r.id,r])),s0=["red","blue","green","yellow","purple","orange","pink","white"];Nf=SM()});function TM(r){let t=zs(r.shirt,r.pants,r.skin),e=o=>(Ui(o,.03),o),[,i,n]=t.head.children;if(r.hair!==void 0&&(i.material=Gt(r.hair,{roughness:.8}),n.visible=!1),r.curls)for(let[o,a]of[[-.2,-.1],[.2,-.1],[0,-.22],[-.12,.12],[.14,.1]])e(G(t.head,ui(.13,10,8),i.material,o,.3,a));if(r.bun&&e(G(t.head,ui(.17,12,10),i.material,0,.18,-.32)),r.chefHat&&e(G(t.head,Me(.3,.26,.42,14),Gt(16777215),0,.5,0)),r.glasses){let o=G(t.head,j(.46,.1,.05),Gt(1905968,{roughness:.2}),0,.02,.35);o.userData.noOutline=!0}if(r.helmet){let o=G(t.head,ui(.52,18,14),new Ri({color:12577279,transparent:!0,opacity:.35,roughness:.05}),0,.02,0);o.userData.noOutline=!0,o.castShadow=!1}let s=t.handR;if(r.carry==="suitcase"&&e(G(s,j(.5,.38,.16),Gt(9067058),0,-.24,0)),r.carry==="briefcase"&&e(G(s,j(.44,.3,.12),Gt(2106414),0,-.2,0)),r.carry==="handbag"&&e(G(s,j(.26,.22,.1),Gt(14240396),0,-.16,0)),r.carry==="ball"&&e(G(t.handL,ui(.2,12,10),Gt(16777215),0,-.18,.1)),r.carry==="guitar"){let o=e(G(t.body,j(.42,1,.14),Gt(2106414),0,.3,-.34));o.rotation.z=.25}return t}function AM(r){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#ffd21f",e.strokeStyle="#1d1530",e.lineWidth=8,e.beginPath(),e.arc(64,56,46,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.moveTo(50,96),e.lineTo(64,122),e.lineTo(78,96),e.closePath(),e.fill(),e.stroke(),e.font='56px "Segoe UI Emoji", "Apple Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(r,64,60);let i=new As(t);return i.colorSpace=si,i}var Of,ls,Sh,r0=wt(()=>{ee();ss();Of=[{id:"tina",name:"Tina",icon:"\u{1F9F3}",wants:["pier","tower","pond"],hello:"Take me to see the sights!",pitch:1.25,look:{shirt:16052708,pants:9225456,skin:14262899,hair:1905968,curls:!0,glasses:!0,carry:"suitcase"}},{id:"briefcase",name:"Mr. Briefcase",icon:"\u{1F4BC}",wants:["tower","police","hospital"],hello:"Big meeting, please hurry!",pitch:.85,rush:!0,look:{shirt:3817301,pants:3817301,skin:16767416,hair:5913640,carry:"briefcase"}},{id:"rose",name:"Grandma Rose",icon:"\u{1F475}",wants:["pond","diner"],hello:"Not too fast, dear!",pitch:1.05,rush:!1,look:{shirt:9063400,pants:5921390,skin:16769736,hair:14079708,bun:!0,carry:"handbag"}},{id:"pepe",name:"Chef Pepe",icon:"\u{1F468}\u200D\u{1F373}",wants:["diner","hotDog"],hello:"My soup is boiling!",pitch:.95,rush:!0,look:{shirt:16777215,pants:3817301,skin:15909526,hair:16777215,chefHat:!0}},{id:"max",name:"Max the musician",icon:"\u{1F3B8}",wants:["pier","pips"],hello:"My show starts soon!",pitch:1,look:{shirt:15217964,pants:2106414,skin:11565646,hair:16747039,carry:"guitar"}},{id:"kai",name:"Kai",icon:"\u26BD",wants:["pond","start"],hello:"To the park, please!",pitch:1.45,rush:!1,look:{shirt:3520602,pants:2915304,skin:15909526,kid:!0,carry:"ball"}},{id:"luna",name:"Luna",icon:"\u{1F469}\u200D\u{1F680}",wants:["pips"],hello:"I'm going to a space party!",pitch:1.5,rush:!1,look:{shirt:16777215,pants:16777215,skin:9067066,hair:1905968,kid:!0,helmet:!0}},{id:"nia",name:"Nurse Nia",icon:"\u{1FA7A}",wants:["hospital"],hello:"My shift starts soon!",pitch:1.15,rush:!0,look:{shirt:2078886,pants:2078886,skin:14262899,hair:3810328}}],ls={thanks:["Thank you, driver!","Keep the change!","What a great ride!","Thanks a bunch!"],wait:"Hey, wait for me!",hurry:"Coming, coming!",redLight:"Hey! That light was red!",pavement:"We're on the sidewalk!",crash:"Ouch! Careful!",hop:"Wheee\u2026 no, wait, don't do that!",rushGo:"GO GO GO!",rushCrash:["AAAH!","Ha ha, again!","Woo-hoo!"]};Sh=class{constructor(t,e){this.game=t,this.who=e,this.fig=TM(e.look),this.scale=e.look.kid?.68:.88,this.fig.root.scale.setScalar(this.scale),t.scene.add(this.fig.root),this.tex=AM(e.icon),this.icon=new jr(new sr({map:this.tex,depthTest:!1})),this.icon.scale.setScalar(1.6),this.icon.renderOrder=5,t.scene.add(this.icon),this.pos=new A,this.yaw=0,this.target=null,this.speed=2.6,this.ph=Math.random()*6,this.t=0,this.waving=!1,this.visible=!0,this.calling=!0}place(t,e,i){this.pos.set(t,0,e),this.yaw=i,this.target=null}walkTo(t,e,i=2.6){this.target={x:t,z:e},this.speed=i}get arrived(){return!this.target}show(t){this.visible=t,this.fig.root.visible=t,t||(this.icon.visible=!1)}update(t){this.t+=t;let e=this.fig,i=this.pos,n=!1;if(this.target){let a=this.target.x-i.x,l=this.target.z-i.z,h=Math.hypot(a,l),c=this.speed*t;h<=c?(i.x=this.target.x,i.z=this.target.z,this.target=null):(i.x+=a/h*c,i.z+=l/h*c,this.yaw=Math.atan2(a,l),n=!0)}i.y=Math.max(0,this.game.world.groundHeight(i.x,i.z));let s=1-Math.exp(-14*t),o=(a,l,h=0)=>{a.rotation.x+=(l-a.rotation.x)*s,a.rotation.z+=(h-a.rotation.z)*s};if(n){this.ph+=this.speed*t*2.4;let a=Math.sin(this.ph);o(e.legL,a*.8),o(e.legR,-a*.8),o(e.kneeL,Math.max(0,-Math.cos(this.ph))*.9),o(e.kneeR,Math.max(0,Math.cos(this.ph))*.9),o(e.armL,-a*.6,.12),o(e.armR,a*.6,-.12)}else o(e.legL,0),o(e.legR,0),o(e.kneeL,0),o(e.kneeR,0),o(e.armL,Math.sin(this.t*1.6)*.05,.12),this.waving?(o(e.armR,0,-2.6+Math.sin(this.t*9)*.35),o(e.elbowR,-.3)):(o(e.armR,-Math.sin(this.t*1.6)*.05,-.12),o(e.elbowR,-.2));e.body.position.y=.8+(n?Math.abs(Math.sin(this.ph))*.05:0),e.root.position.copy(i),e.root.rotation.y=this.yaw,this.icon.visible=this.visible&&this.waving&&this.calling,this.icon.position.set(i.x,i.y+2.9*(this.scale/.88)+Math.sin(this.t*3)*.15,i.z)}dispose(){this.game.scene.remove(this.fig.root),this.game.scene.remove(this.icon),this.icon.material.dispose(),this.tex.dispose()}}});function RM(r,t){return t==="a"?r<7?"G":r<8?"Y":"R":r<8?"R":r<15?"G":"Y"}var la,o0=wt(()=>{aa();la=class{constructor(t,e){this.game=t,this.taxi=e,this.events=[],this.inBox=!0,this.paveT=0,this.crashCD=0,this.hits=e.hits,this.bonks=e.bonks,this.grounded=!0,this.airT=0,this.lastAir=0}update(t){let e=this.taxi,i=this.events,n=e.pos;i.length=0,this.lastAir=0,this.crashCD-=t;let s=Math.hypot(e.vel.x,e.vel.z),o=n0(n.x,n.z);if(o&&!this.inBox&&s>2){let l=Math.abs(e.vel.z)>=Math.abs(e.vel.x)?"a":"s";RM(this.game.props.phase,l)==="R"&&i.push({type:"redLight",a:o.a,s:o.s})}if(this.inBox=!!o,e.grounded&&!o&&this.game.world.groundHeight(n.x,n.z)>.1&&s>1){let l=this.paveT;this.paveT+=t,this.paveT>.5&&Math.floor(this.paveT-.5)!==Math.floor(l-.5)&&i.push({type:"pavement"}),l<=.5&&this.paveT>.5&&i.push({type:"pavement"})}else this.paveT=0;(e.bonks!==this.bonks||e.hits!==this.hits&&e.hitSpeed>4)&&this.crashCD<=0&&(i.push({type:"crash"}),this.crashCD=1.5),this.bonks=e.bonks,this.hits=e.hits,this.grounded&&!e.grounded&&e.vy>8&&i.push({type:"hop"}),e.grounded?this.airT>0&&(this.lastAir=this.airT,this.airT=0):this.airT+=t,this.grounded=e.grounded}}});var CM,PM,IM,Th,a0=wt(()=>{ee();bi();CM=4.2,PM=2.4,IM=new A,Th=class{constructor(t,e){this.game=t,this.taxi=e,this.reset()}reset(){this.coins=0,this.near=new Map,this.cool=new Map,this.inPark=!1,this.parkCD=0,this.eek=new Map,this.t=0,this.skidAt=-9,this.drift=0}update(t,e,i){let n=this.taxi,s=this.game,o=n.pos,a=Math.abs(n.speed);this.t+=t,this.parkCD-=t;let l=s.props.cars;for(let c=0;c<l.length;c++){let u=l[c],d=Math.hypot(u.x-o.x,u.z-o.z);if(d>12){this.near.delete(c);continue}let f=this.near.get(c);!f&&d<CM&&d>PM&&a>15&&n.grounded&&!(this.cool.get(c)>this.t)?this.near.set(c,n.hits):f!==void 0&&d>7&&(n.hits===f&&(i("CLOSE ONE!",2),this.cool.set(c,this.t+4)),this.near.delete(c))}e.lastAir>.6&&i("BIG AIR!",3),n.events&&n.events.some(c=>c.type==="skid")&&(this.skidAt=this.t),this.t-this.skidAt<.15?this.drift+=t:(this.drift>1.5&&i("DRIFT!",2),this.drift=0);let h=o.x>Vt.x0+3&&o.x<Vt.x1-3&&o.z>Vt.z0+3&&o.z<Vt.z1-3;if(h&&!this.inPark&&this.parkCD<=0&&(i("SHORTCUT!",1),this.parkCD=6),this.inPark=h,a>8)for(let c of s.props.peds)Math.abs(c.x-o.x)>5||Math.abs(c.z-o.z)>5||this.eek.get(c)>this.t||(this.eek.set(c,this.t+3),s.fx.pop("EEK!",IM.set(c.x,2.6,c.z),"#ff9ecb",1.6))}}});var LM,Ah,Hs,Ff=wt(()=>{ee();LM=`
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
`,Ah=class{constructor(t){this.game=t,this.style=document.createElement("style"),this.style.textContent=LM,document.head.appendChild(this.style);let e=document.getElementById("hud");this.el=document.createElement("div"),this.el.id="m2hud",this.el.innerHTML=`<div class="timer hidden"><div class="clock"></div><div class="label"></div></div>
      <div class="fare"></div><div class="talk"></div><div class="card hidden"></div>`,e.appendChild(this.el);let i=n=>this.el.querySelector(n);this.timerEl=i(".timer"),this.clockEl=i(".clock"),this.labelEl=i(".label"),this.fareEl=i(".fare"),this.talkEl=i(".talk"),this.cardEl=i(".card"),this.map=document.createElement("canvas"),this.map.id="m2map",e.appendChild(this.map),this.mctx=this.map.getContext("2d"),this.talkT=0,this.lastSecs=-1,this.mapT=0}timer(t,e){if(t==null){this.timerEl.classList.add("hidden"),this.lastSecs=-1;return}this.timerEl.classList.remove("hidden");let i=Math.max(0,Math.ceil(t));i!==this.lastSecs&&(this.clockEl.textContent=`\u23F1 ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,this.clockEl.classList.toggle("warn",i<=10),i<=10&&i>0&&this.lastSecs>i&&this.game.audio.tone(i<=3?1046:880,.06,{type:"square",vol:.07}),this.lastSecs=i),this.labelEl.textContent!==e&&(this.labelEl.textContent=e)}fare(t){this.fareEl.innerHTML!==t&&(this.fareEl.innerHTML=t)}say(t,e,i=4.5){this.talkEl.innerHTML=`<span class="who" style="--c:${t.color}">${t.icon} ${t.name}:</span> ${e}`,this.talkEl.classList.add("on"),this.talkT=i,this.game.audio.speak(e,t.pitch||1,1)}card(t,e){if(!t){this.cardEl.classList.add("hidden");return}this.cardEl.innerHTML=t,this.cardEl.style.setProperty("--c",e||"#ff5a1f"),this.cardEl.classList.remove("hidden")}update(t,e){this.talkT>0&&(this.talkT-=t)<=0&&this.talkEl.classList.remove("on"),this.mapT-=t,this.mapT<=0&&(this.mapT=.1,this._drawMap(e))}_drawMap(t){let e=document.getElementById("minimap"),i=this.game.ui;if(!e||!i.mx)return;let n=this.map,s=this.mctx;(n.width!==e.width||n.height!==e.height)&&(n.width=e.width,n.height=e.height);let o=e.offsetLeft+e.clientLeft+"px",a=e.offsetTop+e.clientTop+"px",l=e.clientWidth+"px",h=e.clientHeight+"px";n.style.left!==o&&Object.assign(n.style,{left:o,top:a,width:l,height:h}),s.clearRect(0,0,n.width,n.height),t.route&&t.route.length>1&&(s.save(),s.lineCap="round",s.lineJoin="round",s.beginPath(),t.route.forEach((c,u)=>u?s.lineTo(i.mx(c.x),i.mz(c.z)):s.moveTo(i.mx(c.x),i.mz(c.z))),s.strokeStyle="#1d1530",s.lineWidth=4,s.stroke(),s.setLineDash([4,3]),s.lineDashOffset=-performance.now()/60,s.strokeStyle=t.routeColor,s.lineWidth=2.4,s.stroke(),s.restore());for(let c of t.pins){let u=i.mx(c.x),d=i.mz(c.z);s.globalAlpha=c.faded?.55:1,s.fillStyle=c.color,s.strokeStyle="#1d1530",s.lineWidth=2,s.beginPath(),c.shape==="flag"?s.rect(u-4.5,d-4.5,9,9):s.arc(u,d,5.5,0,7),s.fill(),s.stroke(),c.shape==="flag"&&(s.fillStyle="#1d1530",s.fillRect(u-4.5,d-4.5,4.5,4.5),s.fillRect(u,d,4.5,4.5)),s.globalAlpha=1}if(t.taxi){let c=i.mx(t.taxi.x),u=i.mz(t.taxi.z);s.fillStyle="#1d1530",s.fillRect(c-4,u-4,8,8),s.fillStyle="#f2cd37",s.fillRect(c-3,u-3,6,6)}}dispose(){this.el.remove(),this.map.remove(),this.style.remove()}},Hs=class{constructor(t,e,i){this.scene=t;let n=s=>new yt({color:e,transparent:!0,depthWrite:!1,blending:Es,side:mi,...s});this.group=new Wt,this.pillar=new tt(new xe(1.3,1.3,46,18,1,!0),n({opacity:.28})),this.pillar.position.y=23,this.ring=new tt(new Tl(i-.7,i,48).rotateX(-Math.PI/2),n({opacity:.75})),this.ring.position.y=.25,this.group.add(this.pillar,this.ring),this.group.visible=!1,t.add(this.group),this.t=0}set(t,e){this.group.position.set(t,0,e),this.group.visible=!0}hide(){this.group.visible=!1}update(t){this.t+=t,this.pillar.material.opacity=.2+Math.sin(this.t*4)*.08,this.ring.scale.setScalar(1+Math.sin(this.t*4)*.05)}dispose(){this.scene.remove(this.group);for(let t of[this.pillar,this.ring])t.geometry.dispose(),t.material.dispose()}}});var Rh,wi,Ch,Ph,Ih,xo,En,ha,ca,l0=wt(()=>{ee();oa();on();t0();aa();Bf();r0();o0();a0();Ff();Rh=3,wi={ring:8,timerMul:1.25,pickMin:300,pickMax:700,dropMin:400,dropMax:700,stopSpeed:1.5,stuntCap:25},Ch={name:"Dot",icon:"\u{1F4FB}",color:"#e0a800",pitch:1.3},Ph="#ffd21f",Ih="#35e06a",xo=new A,En=new A,ha=class ha extends zn{begin(){let t=this.game,e=new URLSearchParams(location.search);this.seed=ha.seed??(Number(e.get("seed"))||Math.random()*1e9|0),this.rnd=Ln(this.seed),this.taxi=new bh(t),this.taxi.place(as.x,as.z,as.yaw),this.hud=new Ah(t),this.pickBeacon=new Hs(t.scene,Ph,wi.ring),this.dropBeacon=new Hs(t.scene,Ih,wi.ring),this.rules=new la(t,this.taxi),this.stunts=new Th(t,this.taxi),this.passenger=null,this.leaving=[],this.fares=[],this.records=[],this.usedPlaces=new Set,this.usedPeople=new Set,this.rushAt=this.rnd()<.5?1:2,this.fareIdx=0,this.fare=null,this.total=0,this.pen=0,this.left=0,this.wasDriving=!1,this.route=null,this.routeT=0,this.lineCD=0,this.cardT=0,this.pickPos=new A,this.dropPos=new A,this._hookCar();let i=t.player;i.state==="drive"&&i.exitCar(),i.teleport(xo.set(as.px,.2,as.pz+1.5)),i.yaw=Math.PI,t.cam.yaw=0,t.cam.pitch=.3,t.cam.first=!0,this.stage="getIn",t.ui.showBanner("TAXI DASH","Hop in the taxi!",3.2,"#ffc91f"),t.ui.setWaypoint({pos:this.taxi.pos,label:"\u{1F695} Taxi",color:"#ffc91f"}),this.hud.say(Ch,"Taxi 7, come in! Pick up three passengers and get them where they need to go before the clock runs out!",6)}get driving(){let t=this.game.player;return t.state==="drive"&&t.car===this.taxi}get assist(){return this.game.assist||1}_hookCar(){let t=this.game.car,e=t.update,i=this.taxi,n=function(s,o){e.call(this,s,o),n.on&&i.update(s,o)};n.on=!0,t.update=n,this.hook={car:t,prev:e,fn:n}}_unhookCar(){let t=this.hook;t&&(t.fn.on=!1,t.car.update===t.fn&&(t.car.update=t.prev),this.hook=null)}update(t){let e=this.game,i=e.input;if(i.homePressed){e.missions.stop();return}this._vehicleKey(i),this.driving&&e.audio.engine(!0,this.taxi.speed,this.taxi.turbo),this.lineCD-=t,this.rules.update(t),this.passenger&&this.passenger.update(t);for(let n=this.leaving.length-1;n>=0;n--){let s=this.leaving[n];s.p.update(t),(s.t-=t)<=0&&(s.p.dispose(),this.leaving.splice(n,1))}this.pickBeacon.update(t),this.dropBeacon.update(t),this["_"+this.stage](t,i),this._updateRoute(t),this._fareHud(),this.hud.update(t,this._marks()),this.wasDriving=this.driving}_vehicleKey(t){let e=this.game,i=e.player,n=this.taxi;i.state!=="drive"&&(i.state==="ground"||i.state==="air")&&n.inReach(i.pos)&&(t.vehiclePressed&&!this.wasDriving?(i.enterCar(n),e.cam.yaw=n.yaw+Math.PI,e.cam.pitch=.3,e.cam.idle=1,e.audio.door(),e.ui.setDriving(!0),e.ui.setPrompt("")):e.ui.setPrompt("\u{1F695} Press <b>C</b> to drive the taxi!"))}_getIn(){this.driving&&this._startFare(0)}_startFare(t,e){let i=this.game,n=this.taxi;this.fareIdx=t,(!this.fares[t]||e==="reroll")&&(this.fares[t]=this._makeFare(t,n.pos));let s=this.fare=this.fares[t];this.cp={x:n.pos.x,z:n.pos.z,yaw:n.yaw},this.pen=0,this.broken={},this.stunts.reset(),this.hurried=!1,this.nearSaid=!1,this.passenger&&(this.passenger.dispose(),this.passenger=null);let o=this.passenger=new Sh(i,s.who);o.place(s.pick.px,s.pick.pz,Math.atan2(s.pick.x-s.pick.px,s.pick.z-s.pick.pz)),o.waving=!0,this.pickBeacon.set(s.pick.x,s.pick.z),this.dropBeacon.hide(),this.pickPos.set(s.pick.x,1.5,s.pick.z),this.dropPos.set(s.drop.x,1.5,s.drop.z),i.ui.setWaypoint({pos:this.pickPos,label:`${s.who.icon} ${s.who.name}`,color:Ph}),this.left=(20+s.pickDist/11)*wi.timerMul*this.assist,n.setBusy(!1),this.route=null,this.routeT=0,this.stage="toPickup",this.hud.say(Ch,t===0&&e!=="reroll"?`${s.who.name} is waiting at ${s.pick.name}. Follow the yellow arrow!`:`Passenger waiting: ${s.who.name}, at ${s.pick.name}!`)}_toPickup(t){let e=this.taxi,i=this.fare,n=this.passenger;this.left-=t,this.hud.timer(this.left,this.driving?`\u{1F64B} Pick up ${i.who.name}`:"\u{1F695} Get back in the taxi!"),n.arrived&&(n.waving=!0);let s=Math.hypot(e.pos.x-i.pick.x,e.pos.z-i.pick.z);this.fareIdx===0&&!this.nearSaid&&s<40&&this.driving&&(this.nearSaid=!0,this.hud.say(Ch,"Stop in the yellow circle. Honk the horn with B!")),this.driving&&s<wi.ring&&Math.abs(e.speed)<wi.stopSpeed?(this.stage="boarding",n.waving=!1,n.speed=2.6):this.left<=0&&this._fail("pickup")}_boarding(t,e){let i=this.game,n=this.taxi,s=this.fare,o=this.passenger;if(this.hud.timer(this.left,`\u{1F6AA} ${s.who.name} is getting in\u2026`),Math.abs(n.speed)>2||!this.driving){o.walkTo(s.pick.px,s.pick.pz),this.stage="toPickup",this.lineCD<=0&&this._say(s.who,ls.wait);return}e.hornPressed&&!this.hurried&&(this.hurried=!0,o.speed=5.5,this._say(s.who,ls.hurry)),n.door(En),o.walkTo(En.x,En.z,o.speed),Math.hypot(o.pos.x-En.x,o.pos.z-En.z)<.35&&this._board()}_board(){let t=this.game,e=this.taxi,i=this.fare;this.passenger.show(!1),t.audio.door(),e.setBusy(!0),this.left=(i.rush?8+i.dropDist/15:20+i.dropDist/10)*wi.timerMul*this.assist,this.pickBeacon.hide(),this.dropBeacon.set(i.drop.x,i.drop.z),t.ui.setWaypoint({pos:this.dropPos,label:`${i.drop.icon} ${i.drop.name.replace(/^the /,"")}`,color:Ih}),this.route=null,this.routeT=0,this.stage="toDropoff",i.rush?(t.ui.showBanner("\u{1F525} RUSH! \u{1F525}","No rules this time \u2014 GO GO GO!",3,"#ff5a1f"),t.audio.fanfare(),this._say(i.who,`${i.who.hello} ${i.drop.name}, fast! ${ls.rushGo}`,!0)):this._say(i.who,`${i.who.hello} ${i.drop.name}, please.`,!0),this.fareIdx<Rh-1&&!this.fares[this.fareIdx+1]&&(this.fares[this.fareIdx+1]=this._makeFare(this.fareIdx+1,i.drop))}_toDropoff(t){let e=this.taxi,i=this.fare;this.left-=t,this.hud.timer(this.left,this.driving?`${i.drop.icon} Take ${i.who.name} to ${i.drop.name}`:"\u{1F695} Get back in the taxi!");for(let s of this.rules.events)i.rush?this._rushEvent(s):this._ruleBroken(s);i.rush&&this.stunts.update(t,this.rules,(s,o)=>this._stunt(s,o));let n=Math.hypot(e.pos.x-i.drop.x,e.pos.z-i.drop.z);this.driving&&n<wi.ring&&Math.abs(e.speed)<wi.stopSpeed?this._payUp():this.left<=0&&this._fail("delivery")}_ruleBroken(t){let e=this.game,i=this.fare.who,n={redLight:3,pavement:1,crash:2,hop:1}[t.type];if(!n)return;this.pen+=n,this.broken[t.type]=(this.broken[t.type]||0)+1,t.type==="redLight"&&(this.left-=3,e.audio.tone(180,.35,{type:"square",vol:.12}));let s={redLight:"RED LIGHT!",pavement:"SIDEWALK!",crash:"OUCH!",hop:"NO HOPS!"}[t.type];e.fx.pop(`${s} -${n}`,xo.copy(this.taxi.pos).setY(this.taxi.pos.y+3.4),"#ff6b5e",2.6),this.lineCD<=0&&this._say(i,ls[t.type])}_rushEvent(t){t.type==="redLight"?this._stunt("WHOOSH!",1):t.type==="crash"&&this.lineCD<=0&&this._say(this.fare.who,ls.rushCrash[this.rnd()*ls.rushCrash.length|0])}_stunt(t,e){let i=this.game,n=Math.max(0,wi.stuntCap-this.stunts.coins),s=Math.min(e,n);this.stunts.coins+=s,i.fx.pop(s?`${t} +${s}`:t,xo.copy(this.taxi.pos).setY(this.taxi.pos.y+3.6),"#8fe39f",2.8),s&&i.audio.coin(4+s)}_payUp(){let t=this.game,e=this.taxi,i=this.fare,n=this.passenger,s=Math.floor(Math.max(0,this.left)/4),o=i.rush?this.stunts.coins:0,a=Math.max(3,10+s-this.pen)+o;this.total+=a,this.records.push({who:i.who,place:i.drop,tip:s,pen:this.pen,stunts:o,fare:a,rush:i.rush}),e.door(En),n.place(En.x,En.z,e.yaw-Math.PI/2),n.show(!0),n.calling=!1,n.walkTo(i.drop.px,i.drop.pz),e.setBusy(!1),t.audio.door(),t.audio.coin(10),t.fx.sparkle(xo.copy(e.pos).setY(2),16769357,24),t.fx.pop(`+${a} COINS!`,xo.copy(e.pos).setY(e.pos.y+3.6),"#ffe14d",3.2),this._say(i.who,ls.thanks[this.rnd()*ls.thanks.length|0],!0),this.dropBeacon.hide(),t.ui.setWaypoint(null),this.hud.timer(null),this.stage="alighting",this.alightT=0,this.route=null}_alighting(t){let e=this.passenger;this.alightT+=t,e.arrived&&(e.waving=!0),!(this.alightT<2.2)&&(this.leaving.push({p:e,t:6}),this.passenger=null,this.fareIdx<Rh-1?this._startFare(this.fareIdx+1):this._showResults())}_showResults(){let t=this.game,e=this.records,i=e.filter(a=>!a.rush).reduce((a,l)=>a+l.pen,0),n=e.filter(a=>a.rush).reduce((a,l)=>a+l.stunts,0),s=e.reduce((a,l)=>a+l.pen,0);this.stars=i===0&&n>=5?3:s<=5?2:1;let o=e.map((a,l)=>`<tr><td>${l+1}. ${a.who.icon} ${a.who.name} \u2192 ${a.place.icon}${a.rush?" \u{1F525}":""}</td><td class="n">10 + tip ${a.tip}${a.pen?` \u2212 ${a.pen}`:""}${a.stunts?` + stunts ${a.stunts}`:""}</td><td class="n">\u{1FA99} ${a.fare}</td></tr>`).join("");this.hud.card(`<h2>ALL DELIVERED!</h2><div class="stars">${"\u2B50".repeat(this.stars)}${"\u2606".repeat(3-this.stars)}</div><table>${o}</table><div class="total">Total: \u{1FA99} ${this.total}</div><div class="keys">Press <b>F</b> to finish</div>`,"#ffc91f"),t.fx.confetti(xo.copy(this.taxi.pos).setY(3)),t.audio.fanfare(),this.hud.say(Ch,this.stars===3?"Perfect driving, Taxi 7! Best cabbie in Brick City!":"Great job, Taxi 7! All passengers delivered!",5),this.stage="results",this.cardT=0}_results(t,e){this.cardT+=t,e.actionPressed&&this.cardT>.8&&this.win({stars:this.stars,coins:this.total})}_fail(t){let e=this.game,i=this.fare,n=this.passenger,s=this.taxi,o=t==="pickup"?`${i.who.name} took the bus!`:`${i.who.name} got out and walked!`,a=t==="pickup"?"Follow the yellow arrow. Stop inside the yellow ring.":"Use turbo (Shift) on long, straight roads!";t==="delivery"&&(s.door(En),n.place(En.x,En.z,s.yaw-Math.PI/2),n.show(!0)),n.waving=!1,n.calling=!1,n.walkTo(n.pos.x+Math.sin(s.yaw)*25,n.pos.z+Math.cos(s.yaw)*25,2.2),this.leaving.push({p:n,t:8}),this.passenger=null,s.setBusy(!1),this.pickBeacon.hide(),this.dropBeacon.hide(),e.ui.setWaypoint(null),this.hud.timer(null),this.route=null,this.hud.card(`<h2>OOPS!</h2><div>${o}</div><div class="hint">\u{1F4A1} ${a}</div><div class="keys">Press <b>F</b> to try again \xB7 <b>H</b> to stop</div>`,"#ff5a1f"),e.audio.tone(330,.25,{to:160,type:"triangle",vol:.18}),e.audio.speak(`Oops! ${o}`,1.2,1),this.stage="failed",this.failKind=t,this.cardT=0}_failed(t,e){this.cardT+=t,e.actionPressed&&this.cardT>.6&&this._retry()}_retry(){let t=this.game,e=this.taxi,i=t.player,n=this.cp;this.hud.card(null),e.place(n.x,n.z,n.yaw),this.driving||(i.state==="drive"&&i.exitCar(),i.enterCar(e),t.ui.setDriving(!0),t.ui.setPrompt("")),t.cam.yaw=e.yaw+Math.PI,t.cam.pitch=.3,t.cam.first=!0,this.rules=new la(t,e),this._startFare(this.fareIdx,this.failKind==="pickup"?"reroll":"again")}_makeFare(t,e){let i=t===this.rushAt,n=Of.filter(h=>!this.usedPeople.has(h.id)&&(i?h.rush===!0:!0));n.length||(n=Of.filter(h=>i?h.rush!==!1:!0));let s=n[this.rnd()*n.length|0];this.usedPeople.add(s.id);let o=this._choose(Nf,pr(e.x,e.z),wi.pickMin,wi.pickMax,!1);this.usedPlaces.add(o.s.id);let a=pr(o.s.x,o.s.z),l=this._choose(s.wants.map(h=>Eh[h]),a,wi.dropMin,wi.dropMax,!0)||this._choose(Object.values(Eh),a,wi.dropMin,wi.dropMax,!0)||this._choose(Nf,a,wi.dropMin,wi.dropMax,!1);return this.usedPlaces.add(l.s.id),{i:t,rush:i,who:s,pick:o.s,pickDist:o.d,drop:l.s,dropDist:l.d}}_choose(t,e,i,n,s){let o=l=>!this.usedPlaces.has(l.id)&&Math.hypot(l.x-as.x,l.z-as.z)>30,a=t.filter(o).map(l=>({s:l,d:e.distTo(l.x,l.z)}));for(let l=0;l<(s?1:5);l++){let h=i*(1-l*.2),c=n*(1+l*.3),u=a.filter(d=>d.d>=h&&d.d<=c);if(u.length)return u[this.rnd()*u.length|0]}return s||!a.length?null:a[this.rnd()*a.length|0]}_say(t,e,i){!i&&this.lineCD>0||(this.hud.say({name:t.name,icon:t.icon,color:"#2c7be8",pitch:t.pitch},e),this.lineCD=3)}_updateRoute(t){let e=this.stage,i=this.fare,n=e==="toDropoff"?i&&i.drop:e==="toPickup"||e==="boarding"?i&&i.pick:null;if(!n){this.route=null;return}(this.routeT-=t)>0&&this.route||(this.routeT=1,this.route=pr(this.taxi.pos.x,this.taxi.pos.z).pathTo(n.x,n.z))}_marks(){let t=this.stage,e=this.fare,i=[];if(e&&(t==="toPickup"||t==="boarding")&&i.push({x:e.pick.x,z:e.pick.z,color:Ph}),e&&t==="toDropoff"){i.push({x:e.drop.x,z:e.drop.z,color:Ih,shape:"flag"});let n=this.fares[this.fareIdx+1];n&&i.push({x:n.pick.x,z:n.pick.z,color:"#d8d4e4",faded:!0})}return{route:this.route,routeColor:t==="toDropoff"?Ih:Ph,pins:i,taxi:this.driving?null:this.taxi.pos}}_fareHud(){let t=this.stage,e=this.fare;if(t==="getIn"){this.hud.fare("\u{1F695} <b>Taxi Dash</b><br>Get in the taxi!");return}let n=`\u{1F695} <b>Fare ${Math.min(this.fareIdx+1,Rh)}/${Rh}</b>${e&&e.rush&&t==="toDropoff"?'<span class="rush">\u{1F525} RUSH</span>':""}<br>\u{1FA99} ${this.total}`;t==="toDropoff"&&(n+=e.rush?` <span class="plus">+${this.stunts.coins} stunts</span>`:this.pen?` <span class="minus">\u2212${this.pen}</span>`:""),this.hud.fare(n)}cleanup(){let t=this.game,e=t.player;this._unhookCar(),e.car===this.taxi&&(e.state==="drive"&&(e.exitCar(),t.ui.setDriving(!1)),e.car=t.car),t.ui.setWaypoint(null),t.ui.setPrompt(""),this.taxi.dispose(),this.hud.dispose(),this.pickBeacon.dispose(),this.dropBeacon.dispose(),this.passenger&&this.passenger.dispose();for(let i of this.leaving)i.p.dispose();this.passenger=null,this.leaving.length=0}};Tn(ha,"checkpoints",["start"]),Tn(ha,"seed",null);ca=ha});function Hf(r="#069d9f",t=null){let[e,i]=Te(256,256);t&&(i.fillStyle=t,i.fillRect(0,0,256,256)),i.translate(128,128);let n=(s,o)=>{for(let a=0;a<3;a++)i.save(),i.rotate(a*Math.PI/3),i.fillRect(-s/2,-o/2,s,o),i.restore()};return i.fillStyle=r,n(66,236),i.fillStyle="#ffffff",n(44,214),i.fillStyle=r,n(34,204),Ae(e,{repeat:!1})}function h0(r,t){let e=new Wt;e.name="hospital",r.add(e);let i=(_,C,E,T,R,M=!0)=>{let b=new tt(_,C);return b.position.set(E,T,R),b.castShadow=M,b.receiveShadow=!0,e.add(b),b},n=new xt({color:16185595}),s=new xt({color:DM}),o=new xt({color:12107978}),a=new xt({color:10475765}),l=(_,C)=>{let[E,T]=Te(512,256);T.fillStyle="#f6f8fb",T.fillRect(0,0,512,256);let R=512/_,M=256/C;for(let b=0;b<C;b++)for(let I=0;I<_;I++)T.fillStyle="#1d1530",T.fillRect(I*R+R*.2-2,b*M+M*.24-2,R*.6+4,M*.5+4),T.fillStyle=(I*7+b*3)%5?"#9fd8f5":"#d8f0ff",T.fillRect(I*R+R*.2,b*M+M*.24,R*.6,M*.5),T.fillStyle="rgba(255,255,255,0.5)",T.fillRect(I*R+R*.25,b*M+M*.28,R*.08,M*.42);return new xt({map:Ae(E,{repeat:!1})})},h=(_,C,E,T,R,M,b)=>{let I=E-_,L=T-C,D=(_+E)/2,U=(C+T)/2,H=l(M,b);i(new gt(I,R,L),[H,H,n,n,H,H],D,Gi+R/2,U),i(new gt(I+.5,.9,L+.5),s,D,Gi+4.4,U),i(new gt(I+.8,.7,L+.8),o,D,Gi+R+.35,U),t.addCollider(_,0,C,E,Gi+R+.7,T,!0)};h(di+13,ti+6,di+58,ti+58,14,8,3),h(di+30,ti+14,di+56,ti+50,27,6,6);let c=i(new te(13,4),new yt({map:Ci("HOSPITAL",{w:832,h:256,color:"#ffffff",stroke:"#0b5f63",bg:"#069d9f",size:170,italic:!1})}),di+12.7,Gi+11.4,ti+32,!1);c.rotation.y=-Math.PI/2;let u=new yt({map:Ci("H",{w:256,h:256,color:"#e8352c",stroke:"#ffffff",bg:"#ffffff",size:230,italic:!1})});for(let[_,C]of[[-9.5,u],[9.5,new yt({map:Hf("#069d9f","#ffffff")})]]){let E=i(new te(4,4),C,di+12.7,Gi+11.4,ti+32+_,!1);E.rotation.y=-Math.PI/2}let d=i(new xi(7,36).rotateX(-Math.PI/2),new xt({color:4936286}),di+43,Gi+27.75,ti+32,!1);d.renderOrder=1;let f=i(new te(6,6).rotateX(-Math.PI/2),new yt({map:Ci("H",{w:256,h:256,color:"#ffffff",stroke:"#4b525e",size:220,italic:!1}),transparent:!0}),di+43,Gi+27.8,ti+32,!1);f.renderOrder=2;let g=di+12.9;i(new gt(.3,4,8.4),s,g,Gi+2,ti+32);for(let _ of[-1,1])i(new gt(.36,3.4,3.7),a,g-.02,Gi+1.7,ti+32+_*1.95);let x=i(new te(8,1.4),new yt({map:Ci("EMERGENCY",{w:512,h:90,color:"#ffffff",stroke:"#8f1a14",bg:"#e8352c",size:74,italic:!1})}),di+2.3,Gi+6.3,ti+32,!1);x.rotation.y=-Math.PI/2,i(new gt(11,.5,18),n,di+7.6,Gi+5.2,ti+32),i(new gt(11.1,.3,18.1),s,di+7.6,Gi+5.6,ti+32);for(let _ of[-8,8])i(new xe(.28,.28,5,12),o,di+3,Gi+2.5,ti+32+_),t.addCollider(di+2.7,0,ti+32+_-.3,di+3.3,5,ti+32+_+.3);let[m,p]=Te(256,512);p.clearRect(0,0,256,512),p.strokeStyle="#ffffff",p.lineWidth=12,p.strokeRect(10,10,236,492),p.save(),p.translate(128,256),p.rotate(Math.PI),p.fillStyle="#ffffff",p.font='900 60px "Arial Black", sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillText("AMBU-",0,-34),p.fillText("LANCE",0,34),p.restore();let y=new yt({map:Ae(m,{repeat:!1}),transparent:!0,depthWrite:!1}),v=i(new te(3.4,8.2).rotateX(-Math.PI/2),y,tn.bay.x-.2,.03,tn.bay.z,!1);return v.renderOrder=1,{group:e}}var di,ti,Gi,DM,tn,Vf=wt(()=>{ee();bi();Is();jl(6,12);di=ie(6),ti=Bt(12),Gi=.2,DM=433567,tn={bay:{x:$t(6)+8.4,z:ti+32,yaw:Math.PI},door:{x:di+12.6,z:ti+32},nurses:[{x:di+2.6,z:ti+27},{x:di+2.6,z:ti+37}],front:{x:di+5,z:ti+32}}});function FM(){let[r,t]=Te(512,64);for(let e=0;e<16;e++)for(let i=0;i<2;i++)t.fillStyle=(e+i)%2?"#1d1530":"#f2cd37",t.fillRect(e*32,i*32,32,32);return Ae(r,{repeat:!1})}var c0,u0,zM,UM,kM,NM,Vs,BM,f0,OM,yo,PS,Lh,d0=wt(()=>{ee();uh();on();ss();Is();Vf();c0=16185595,u0=433567,zM=15912247,UM=2106414,kM=22,NM=28,Vs=[1.2,2.7],BM=2.9,f0=1.7,OM=3.6,yo=new A,PS=new A;Lh=class extends Ns{constructor(t){super(t.scene,t.world,t.props,t.fx,t.audio,c0,u0),this.game=t,this.siren=!1,this.flashT=0,this.nee=!1,this.neeT=0,this.smoothX=0,this.doors=0,this.doorsTo=0,this.in={moveX:0,moveY:0,sprint:!1,handbrake:!1,jumpPressed:!1,hornPressed:!1},this.setSiren(!1)}_build(){let t=this.root=new Wt,e=this.mA=Gt(c0,{roughness:.35}),i=this.mB=Gt(u0,{roughness:.4}),n=Gt(UM),s=Gt(7106152),o=Gt(1382173),a=Gt(11186877),l=Gt(zM),h=new Ri({color:10478574,transparent:!0,opacity:.45,roughness:.1}),c=this.body=oi(t,0,0,0);G(c,j(2.3,.75,5.2),i,0,.8,0),G(c,j(2.34,.3,.3),n,0,.5,2.6),G(c,j(2.34,.22,.2),o,0,.5,-2.62),G(c,j(2.24,.35,1.7),e,0,1.3,1.7),G(c,j(2.2,.16,1.5),e,0,2.5,1.35);for(let v of[-1,1])G(c,j(.12,1,.16),e,v*1.06,2,2.1),G(c,j(.12,1.1,.16),e,v*1.06,2,.62);let u=G(c,j(1.98,.95,.05),h,0,1.97,2.28);u.rotation.x=-.32,u.userData.noOutline=!0,u.castShadow=!1;for(let v of[-1,1]){let _=G(c,j(.05,.8,1.3),h,v*1.09,1.98,1.35);_.userData.noOutline=!0,_.castShadow=!1}G(c,j(1.7,.4,.5),n,0,1.55,1.1),G(c,j(1.9,.12,.5),o,0,1.62,2.1),G(c,j(1.5,.3,.1),o,0,.95,2.63);for(let v of[-1,1])G(c,Me(.17,.17,.12,14),new yt({color:9430770}),v*.86,.98,2.63).rotation.x=Math.PI/2,G(c,j(.3,.14,.06),new yt({color:16724016}),v*.95,1,-2.64).userData.noOutline=!0;let d=-.95,f=3.2,g=1.17,x=1.5;G(c,j(2.3,.08,f),a,0,g,d);for(let v of[-1,1]){let _=G(c,j(.08,x,f),e,v*1.12,g+x/2,d);_.name="side"}G(c,j(2.3,.08,f+.1),e,0,g+x,d),G(c,j(2.24,x,.08),e,0,g+x/2,d+f/2-.04),G(c,j(1,.9,.6),Gt(14673646),.55,g+.5,d+1.1),this.tex={checks:FM(),star:Hf("#069d9f")};let m=new yt({map:this.tex.checks}),p=new yt({map:this.tex.star,transparent:!0,depthWrite:!1});for(let v of[-1,1]){let _=new tt(new te(5,.26),m);_.position.set(v*1.165,1.28,-.02),_.rotation.y=v*Math.PI/2,_.renderOrder=1,c.add(_);let C=new tt(new te(1.2,1.2),p);C.position.set(v*1.172,2,-1),C.rotation.y=v*Math.PI/2,C.renderOrder=2,c.add(C),G(c,j(.02,.16,.5),o,v*1.17,1.6,-2).userData.noOutline=!0}G(c,j(2.1,.1,1.2),l,0,2.72,-1.6),G(c,j(2,.1,.3),l,0,2.63,1.6);for(let v of[-1,1])G(c,j(.1,.12,2.4),o,v*.75,2.82,-.5);for(let v of[.4,-.5,-1.3])G(c,j(1.7,.1,.1),o,0,2.86,v);this.blue=[],this.lampA=[],this.lampB=[];let y=(v,_,C,E,T=.5)=>{let R=new yt({color:1060954}),M=G(c,j(T,.2,.24),R,_,C,E);return M.userData.noOutline=!0,M.castShadow=!1,v.push(R),M};y(this.lampA,.55,2.7,1.75,.8),y(this.lampB,-.55,2.7,1.75,.8);for(let v of[-1,1])y(v>0?this.lampA:this.lampB,v*.95,2.86,-2.5),y(v>0?this.lampB:this.lampA,v*.95,2.86,.95);this.doorParts=[];for(let v of[-1,1]){let _=oi(c,v*1.12,0,-2.58),C=G(_,j(1.12,1.45,.08),e,-v*.56,g+.75,0);C.name="door";let E=G(_,j(.55,.4,.04),h,-v*.5,g+1.1,-.06);E.userData.noOutline=!0,E.castShadow=!1;let T=new tt(new te(.6,.6),p);T.position.set(-v*.52,g+.5,-.06),T.rotation.y=Math.PI,T.renderOrder=2,_.add(T),this.doorParts.push({hinge:_,s:v})}this.flames=[],this.wheels=[];for(let v of[-1,1])for(let _ of[1.65,-1.55]){let C=oi(t,v*1.02,.52,_),E=oi(C,0,0,0);G(E,Me(.52,.52,.42,16),n).rotation.z=Math.PI/2,G(E,Me(.24,.24,.46,10),s).rotation.z=Math.PI/2,G(E,j(.5,.12,.6),s),this.wheels.push({w:C,spin:E,front:_>0})}Ui(t,.04),this.scene.add(t),this.blob=new tt(new xi(1,20),new yt({color:0,transparent:!0,opacity:.32,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.blob.scale.set(1.8,3.2,1),this.blob.renderOrder=2,this.scene.add(this.blob)}get driving(){let t=this.game.player;return t.state==="drive"&&t.car===this}inReach(t){return Math.hypot(t.x-this.pos.x,t.z-this.pos.z)<6.5&&Math.abs(t.y-this.pos.y)<3.6}seat(t){return t.set(.42,.55+this.heave,1.35).applyQuaternion(this.root.quaternion).add(this.pos)}pushOut(t,e){let i=this.pos,n=Math.sin(this.yaw),s=Math.cos(this.yaw),o=t.x-i.x,a=t.z-i.z,l=o*s-a*n,h=o*n+a*s,c=t.y-i.y,u=Lt(l,-Vs[0],Vs[0]),d=Lt(h,-Vs[1],Vs[1]),f=Lt(c,0,BM);if((l-u)**2+(c-f)**2+(h-d)**2>=e*e)return null;let g=l,x=h;return Vs[0]+e-Math.abs(l)<Vs[1]+e-Math.abs(h)?g=(l<0?-1:1)*(Vs[0]+e):x=(h<0?-1:1)*(Vs[1]+e),t.x=i.x+g*s+x*n,t.z=i.z-g*n+x*s,{kind:"ambulance"}}setSiren(t){this.siren=t,this.neeT=0;let e=new lt(1060954);for(let i of[...this.lampA,...this.lampB])i.color.copy(e)}toggleSiren(){return this.setSiren(!this.siren),this.siren}rear(t,e=OM){return t.set(this.pos.x-Math.sin(this.yaw)*e,0,this.pos.z-Math.cos(this.yaw)*e)}side(t,e=2.2){return t.set(this.pos.x-Math.cos(this.yaw)*e,0,this.pos.z+Math.sin(this.yaw)*e)}openDoors(t){this.doorsTo=t?1:0}update(t,e){let i=this.speed,n=this.in;if(this.smoothX=e?Ne(this.smoothX,e.moveX,6,t):0,n.moveX=this.smoothX,n.moveY=e?e.moveY:0,n.sprint=e?e.sprint:!1,n.handbrake=e?e.handbrake:!1,n.jumpPressed=e?e.jumpPressed:!1,n.hornPressed=e?e.hornPressed:!1,super.update(t,e?n:null),this.speed>i&&n.moveY>.05&&i>=0){let h=1-.28*Lt((this.speed-i)/Math.max(this.speed,.01),0,1);this.vel.x*=h,this.vel.z*=h,this.speed*=h}let s=this.turbo?NM:kM;if(Math.abs(this.speed)>s){let h=s/Math.abs(this.speed);this.speed*=h,this.vel.x*=h,this.vel.z*=h}let o=Math.sin(this.yaw),a=Math.cos(this.yaw),l=!1;for(let h of[f0,-f0]){yo.set(this.pos.x+o*h,this.pos.y+1.4,this.pos.z+a*h);let c=yo.x,u=yo.z;this.world.collideSphere(yo,1.2).wall&&(this.pos.x+=yo.x-c,this.pos.z+=yo.z-u,l=!0,Math.sign(h)===Math.sign(this.speed)&&Math.abs(this.speed)>3&&(this.speed*=.5,this.vel.x*=.5,this.vel.z*=.5))}l&&this._place(),this.doors=Ne(this.doors,this.doorsTo,6,t);for(let h of this.doorParts)h.hinge.rotation.y=-h.s*this.doors*1.9;if(this.siren){this.flashT+=t;let h=this.flashT*3.2%1<.5;for(let c of this.lampA)c.color.setHex(h?3116031:1060954);for(let c of this.lampB)c.color.setHex(h?1060954:3116031);this.driving&&(this.neeT-=t)<=0&&(this.neeT=.55,this.nee=!this.nee,this.audio.tone(this.nee?780:560,.5,{type:"triangle",vol:.07,attack:.05}))}}dispose(){this.setSiren(!1),this.scene.remove(this.root),this.scene.remove(this.blob),this.tex.checks.dispose(),this.tex.star.dispose()}}});function HM(r,t=qf){for(let e of[.2,-.22]){vo(G(r,j(.5,.5,.08),Ei(t),0,.3,e));for(let i of[.18,.36]){let n=G(r,j(.5,.06,.1),Ei(g0),0,i,e);n.userData.noOutline=!0}}}function Wf(r,t,e,i){let n=G(r,j(.18,.06,.02),Ei(15217964),t,e,i);n.userData.noOutline=!0;let s=G(r,j(.06,.18,.02),Ei(15217964),t,e,i);s.userData.noOutline=!0}function VM(r,t){let[,e,i]=r.head.children;if(t.hair!==void 0&&(e.material=Gt(t.hair,{roughness:.8}),i.visible=!1),t.hat==="helmet"&&vo(G(r.head,ui(.43,18,12),Ei(t.helmetColor||15217964),0,.12,-.02,1,.9,1.02)),t.hat==="chefHat"&&vo(G(r.head,Me(.3,.26,.42,14),Ei(bo),0,.5,0)),t.hat==="cap"&&(e.material=Ei(t.capColor||bo),i.material=Ei(t.capColor||bo),i.visible=!0,Wf(e,0,.18,.33)),t.bun&&vo(G(r.head,ui(.17,12,10),e.material,0,.18,-.32)),t.glasses){let n=G(r.head,j(.46,.1,.05),Ei(1905968,{roughness:.2}),0,.02,.35);n.userData.noOutline=!0}t.vest&&HM(r.body,t.vest===!0?qf:t.vest),t.coat&&(vo(G(r.body,j(.56,.62,.5),Ei(16777215),0,.2,0)),Wf(r.body,.14,.4,.26)),t.apron&&vo(G(r.body,j(.46,.5,.08),Ei(t.apron),0,.18,.22))}function x0(r){let t=r.model;t.mA.color.set(Xf),t.mB.color.set(668771);let e=[],i=new Wt;t.body.add(i),e.push(i);for(let s of[.22,-.24]){let o=new tt(new gt(.52,.52,.08),Ei(qf));o.position.set(0,.28,s),i.add(o),Ui(o,.03);for(let a of[.16,.34]){let l=new tt(new gt(.52,.06,.1),Ei(g0));l.position.set(0,a,s),i.add(l)}}let n=new Wt;return Wf(n,0,0,0),n.position.set(0,.2,.36),t.head.children[1].add(n),e.push(n),()=>{for(let s of e)s.parent&&s.parent.remove(s)}}var bo,Xf,qf,g0,Gf,Ei,vo,_o,p0,m0,Gs,Dh,Ni,y0=wt(()=>{ee();ss();bo=16185595,Xf=433567,qf=12314891,g0=14673646,Gf=new Map,Ei=(r,t)=>{let e=r+JSON.stringify(t||0);return Gf.has(e)||Gf.set(e,Gt(r,t)),Gf.get(e)},vo=r=>(Ui(r,.03),r);_o=new $e,p0=new Je,m0=new Je,Gs=class{constructor(t,e){this.game=t,this.look=e,this.fig=zs(e.shirt,e.pants,e.skin||15909526),VM(this.fig,e),this.scale=(e.kid?.68:.88)*(e.scale||1),this.fig.root.scale.setScalar(this.scale),t.scene.add(this.fig.root),this.pos=new A,this.yaw=0,this.target=null,this.speed=2.8,this.ph=Math.random()*6,this.t=Math.random()*10,this.pose="stand",this.visible=!0,this.y=null,this.seat=null,this.onTop=null}place(t,e,i){this.pos.set(t,0,e),this.yaw=i,this.target=null,this.seat=null,this.onTop=null,this._groundY(),this._put()}walkTo(t,e,i=2.8){this.target={x:t,z:e},this.speed=i,this.pose="walk"}stop(){this.target=null,this.pose==="walk"&&(this.pose="stand")}get arrived(){return!this.target}show(t){this.visible=t,this.fig.root.visible=t}face(t,e){this.yaw=Math.atan2(t-this.pos.x,e-this.pos.z)}sitIn(t,e=-.42,i=1.35){this.seat={veh:t,dx:e,dz:i},this.target=null,this.pose="ride",this.show(!0)}leaveSeat(){this.seat=null}_groundY(){let t=this.game.world,e=t.groundHeight(this.pos.x,this.pos.z);this.pos.y=this.y!==null?this.y:Math.max(0,e)}_goal(t){let e=this.fig,i=this.t,n=1-Math.exp(-12*t),s=Math.sin(i*1.6)*.05,o=-s,a=.12,l=-.12,h=-.2,c=-.2,u=0,d=0,f=0,g=0,x=.8,m=0,p=0,y=this.pose;if(y==="walk"||y==="push"&&this.moving){let C=Math.sin(this.ph);u=C*.8,d=-C*.8,f=Math.max(0,-Math.cos(this.ph))*.9,g=Math.max(0,Math.cos(this.ph))*.9,s=-C*.6,o=C*.6,x=.8+Math.abs(C)*.05}y==="push"&&(s=o=-1.3,h=c=-.35,a=.25,l=-.25),y==="wave"&&(l=-2.6+Math.sin(i*9)*.35,o=0,c=-.3),y==="cheer"&&(a=2.5,l=-2.5,x=.8+Math.abs(Math.sin(i*7))*.3),y==="sit"&&(x=.42,u=d=-1.5,f=g=.9,s=o=-.4,h=c=-.9,m=Math.sin(i*.9)*.06),y==="belly"&&(x=.42,u=d=-1.5,f=g=.9,s=-.9,o=-.9,a=.35,l=-.35,h=c=-1.5,m=.12),y==="dizzy"&&(x=.42,u=d=-1.5,f=g=.9,s=-.5,o=-.5,m=Math.sin(i*2.2)*.25),(y==="ride"||y==="lie")&&(y==="ride"?(u=d=-1.45,f=g=1.15,s=o=-.8,h=c=-.7):(a=.25,l=-.25)),y==="kneel"&&(x=.5,u=-1.6,f=1.6,d=-.4,g=1.9,s=o=-.9,h=c=-.8,p=.25);let v=(C,E,T=null)=>{C.rotation.x+=(E-C.rotation.x)*n,T!==null&&(C.rotation.z+=(T-C.rotation.z)*n)};v(e.armL,s,a),v(e.armR,o,l),v(e.elbowL,h),v(e.elbowR,c),v(e.legL,u),v(e.legR,d),v(e.kneeL,f),v(e.kneeR,g),e.body.position.y+=(x-e.body.position.y)*n,e.body.rotation.x+=(p-e.body.rotation.x)*n,e.head.rotation.x+=(m-e.head.rotation.x)*n;let _=i%3.4<.12?.15:1.12;for(let C of e.eyes)C.scale.y+=(_-C.scale.y)*.5}update(t){if(this.t+=t,this.moving=!!this.rolling,this.rolling=!1,this.target){let e=this.target.x-this.pos.x,i=this.target.z-this.pos.z,n=Math.hypot(e,i),s=this.speed*t;n<=s?(this.pos.x=this.target.x,this.pos.z=this.target.z,this.target=null,this.pose==="walk"&&(this.pose="stand")):(this.pos.x+=e/n*s,this.pos.z+=i/n*s,this.yaw=Math.atan2(e,i),this.moving=!0)}this.ph+=(this.moving?this.speed:0)*t*2.4,this._groundY(),this._goal(t),this._put()}_put(){let t=this.fig.root,e=this.pos;if(this.seat){let{veh:i,dx:n,dz:s}=this.seat;t.position.set(n,.55,s).applyQuaternion(i.root.quaternion).add(i.pos),t.quaternion.copy(i.root.quaternion);return}if(this.onTop){let i=this.onTop;_o.set(-Math.PI/2,0,0),m0.setFromEuler(_o),t.position.copy(i.root.position),t.position.y+=i.top+.22,p0.setFromAxisAngle(ai.DEFAULT_UP,i.yaw),t.quaternion.copy(p0).multiply(m0),t.position.x+=Math.sin(i.yaw)*.8,t.position.z+=Math.cos(i.yaw)*.8;return}if(t.position.set(e.x,e.y,e.z),this.pose==="lie"){_o.set(-Math.PI/2,this.yaw,0,"YXZ"),t.quaternion.setFromEuler(_o),t.position.y+=.3;return}_o.set(0,this.yaw,0),t.quaternion.setFromEuler(_o)}dispose(){this.game.scene.remove(this.fig.root)}},Dh=class{constructor(t){this.game=t,this.root=new Wt;let e=Ei(bo),i=Ei(Xf),n=Ei(2106414);G(this.root,j(.72,.12,1.95),e,0,.72,0),G(this.root,j(.6,.1,.4),Ei(13625599),0,.82,-.7),G(this.root,j(.78,.08,2),i,0,.62,0);for(let s of[-.34,.34])for(let o of[-.8,.8])G(this.root,j(.05,.6,.05),i,s,.32,o),G(this.root,Me(.1,.1,.06,10),n,s,.1,o).rotation.z=Math.PI/2;for(let s of[-1,1])G(this.root,j(.05,.05,.5),i,s*.36,.72,-1.2);G(this.root,j(.78,.05,.05),i,0,.72,-1.42),Ui(this.root,.03),this.pos=new A,this.yaw=0,this.top=.82,this.lift=0,this.root.visible=!1,t.scene.add(this.root)}show(t){this.root.visible=t}set(t,e,i){this.pos.set(t,Math.max(0,this.game.world.groundHeight(t,e)),e),this.yaw=i,this._put()}_put(){this.root.position.set(this.pos.x,this.pos.y+this.lift,this.pos.z),this.root.rotation.set(0,this.yaw,0)}dispose(){this.game.scene.remove(this.root)}},Ni={sam:{name:"Sam",icon:"\u{1F691}",pitch:1.05,color:"#069d9f",look:{shirt:Xf,pants:668771,skin:14262899,hair:3810328,vest:!0}},patch:{name:"Dr. Patch",icon:"\u{1F469}\u200D\u2695\uFE0F",pitch:.95,color:"#e8352c",look:{shirt:16777215,pants:433567,skin:15909526,hair:4863014,coat:!0,glasses:!0}},nurse:{name:"Nurse",icon:"\u{1F489}",pitch:1.2,color:"#069d9f",look:{shirt:2078886,pants:2078886,skin:11565646,hair:1905968,hat:"cap",capColor:bo}},nurse2:{name:"Nurse",icon:"\u{1F489}",pitch:1.2,color:"#069d9f",look:{shirt:2078886,pants:2078886,skin:16769736,hair:14262823,hat:"cap",capColor:bo}}}});var _0,GM,Yf,v0,WM,XM,$f,qM,zh,b0=wt(()=>{ee();bi();_0=50,GM=3.1,Yf=new he,v0=new Je,WM=new A,XM=new A,$f=new lt,qM=new A(0,1,0),zh=class{constructor(t,e){this.game=t,this.props=t.props,this.amb=e,this.blocks=[],this.active=!1,this.extra=[];let i=this,n=this.props._updateCars;this.props._updateCars=function(s){i._before(),n.call(this,s),i._after(s)}}_before(){let t=this.active&&this.amb.siren&&this.amb.driving,e=this.amb,i=Math.sin(e.yaw),n=Math.cos(e.yaw),s=Math.abs(n)>.7?"a":Math.abs(i)>.7?"s":null;for(let o of this.props.cars){let a=null,l=o.L;if(t&&s){let h=o.x-e.pos.x,c=o.z-e.pos.z,u=h*i+c*n;if(u>-8&&u<_0)if(s==="a"===l.vert){let f=l.vert?$t(l.k):Pt(l.k),g=l.vert?e.pos.x:e.pos.z;Math.abs(f-g)<10&&(a="side")}else{let f=s==="a"?Pt(l.k):$t(l.k),g=s==="a"?e.pos.z:e.pos.x,x=s==="a"?e.pos.x:e.pos.z,m=(f-g)*Math.sign(s==="a"?n:i),y=((s==="a"?$t(Math.round((x-$t(0))/84)):Pt(Math.round((x-Pt(0))/84)))-o.p)*o.dir;m>-6&&m<_0&&y>9&&y<42&&(a="wait")}}if(!a)for(let h of this.blocks){let c=l.vert?h.x-o.x:h.z-o.z,u=l.vert?h.z-o.z:h.x-o.x;if(Math.abs(c)<9){let d=u*o.dir;d>-h.r&&d<h.r+14&&(a="wait")}}a?(o._m3max===void 0&&(o._m3max=o.max),o.max=0,o._m3side=a==="side"):o._m3max!==void 0&&(o.max=o._m3max,o._m3max=void 0,o._m3side=!1)}}_after(t){let e=this.props,i=e.cars,n=!1;i.forEach((s,o)=>{let a=s._m3side&&s.v<4?GM:0;if(s._m3off=s._m3off||0,s._m3off+=(a-s._m3off)*(1-Math.exp(-3*t)),s._m3off<.02&&!a&&(s._m3off=0,!s._m3was))return;s._m3was=s._m3off>.02;let l=Math.sign(s.lat||1)*s._m3off;s.L.vert?s.x=$t(s.L.k)+s.lat+l:s.z=Pt(s.L.k)+s.lat+l,v0.setFromAxisAngle(qM,s.h),Yf.compose(WM.set(s.x,-s.bump*.25,s.z),v0,XM.set(1+s.bump*.15,1-s.bump*.3,1+s.bump*.15)),e.carBody.setMatrixAt(o,Yf),e.carDetail.setMatrixAt(o,Yf),n=!0}),n&&(e.carBody.instanceMatrix.needsUpdate=!0,e.carDetail.instanceMatrix.needsUpdate=!0)}block(t,e,i){this.blocks.push({x:t,z:e,r:i});for(let n of this.props.cars){let s=n.L.vert?t-n.x:e-n.z,o=n.L.vert?e-n.z:t-n.x;if(Math.abs(s)<9&&Math.abs(o)<i+8){let a=o*n.dir>=0?-1:1;n.p+=a*(i+16)*n.dir,n.p=Math.max(n.L.lo+2,Math.min(n.L.hi-2,n.p))}}}unblock(){this.blocks.length=0}busier(t){let e=this.props;if(this.old||t<=1)return;let i=e.cars.length,n=Math.round(i*(t-1)),s=e.carBody,o=e.carDetail,a=h=>{let c=new Qn(h.geometry,h.material,i+n);return c.castShadow=h.castShadow,c.frustumCulled=!1,e.scene.add(c),c};this.old={body:s,detail:o,n0:i},e.carBody=a(s),e.carDetail=a(o);for(let h=0;h<i;h++)s.getColorAt(h,$f),e.carBody.setColorAt(h,$f);for(let h=0;h<n;h++){let c=e.cars[h*7%i],u={...c,p:Math.max(c.L.lo+10,Math.min(c.L.hi-10,c.p+40+h%5*15)),x:0,z:0,v:6,bump:0,honkT:0,dir:c.dir,_m3max:void 0,_m3off:0};e.cars.push(u),e.carBody.setColorAt(i+h,$f.set(u.color))}e.carBody.instanceColor.needsUpdate=!0,e.scene.remove(s),e.scene.remove(o);let l=e.shadowCasters.indexOf(s);l>=0&&(e.shadowCasters[l]=e.carBody),this.extra=e.cars.slice(i)}calm(){let t=this.props,e=this.old;if(!e)return;t.cars.length=e.n0,t.scene.remove(t.carBody),t.scene.remove(t.carDetail);let i=t.shadowCasters.indexOf(t.carBody);i>=0&&(t.shadowCasters[i]=e.body),t.carBody=e.body,t.carDetail=e.detail,t.scene.add(e.body),t.scene.add(e.detail),this.old=null}dispose(){this.calm(),this.unblock(),delete this.props._updateCars;for(let t of this.props.cars)t._m3max!==void 0&&(t.max=t._m3max,t._m3max=void 0),t._m3side=!1,t._m3off=0,t._m3was=!1}}});function Ws(r,t,e,i,n,s=YM){let o=oi(r,t,s,e);return o.rotation.y=i,n(o),Ui(o,.03),o}function M0(r,t,e){let i=(n,s,o)=>Ws(r,n,s,o,a=>{let l=G(a,j(2.6,.12,2.6),Fe(9081763),0,.55,0);l.rotation.x=-.42;for(let h of[-1.2,1.2])G(a,j(.1,1,2.4),Fe(5923440),h,.45,0)});return[i(t-6,e-3,.2),i(t-6,e+4,Math.PI+.2),Ws(r,t-3,e+.5,.3,n=>{for(let s of[-1.4,1.4])G(n,Me(.06,.06,1,8),Fe(13225686),s,.5,0);G(n,Me(.05,.05,3.2,8),Fe(15217964),0,1,0).rotation.z=Math.PI/2}),Ws(r,t+1.4,e-.4,.6,n=>{G(n,j(.5,.07,1.5),Fe(9063400),0,.16,0);for(let s of[-.2,.2])for(let o of[-.5,.5])G(n,Me(.08,.08,.06,8),Fe(16765471),s,.08,o).rotation.z=Math.PI/2})]}function w0(r,t,e,i){return[Ws(r,t,e,i,n=>{for(let s of[-.3,.3])G(n,j(.08,4.4,.08),Fe(16753183),s,.2,0).rotation.z=0;for(let s=0;s<8;s++)G(n,j(.6,.06,.06),Fe(16753183),0,-1.8+s*.5,0);n.children.forEach(s=>{s.position.y+=2.1}),n.rotation.z=1.35,n.position.y+=.1}),Ws(r,t+.4,e+2.4,0,n=>{G(n,Me(.3,.24,.45,12),Fe(2915304),0,.22,0),G(n,ns(.2,.02,6,14),Fe(13225686),0,.46,0)})]}function E0(r,t,e){let i=(n,s,o,a)=>Ws(r,n,s,o,l=>{for(let h of[-.55,.55]){let c=G(l,ns(.42,.06,6,18),Fe(1776415),h,.44,0);c.rotation.y=0}G(l,j(1.1,.07,.07),Fe(a),0,.62,0),G(l,j(.07,.45,.07),Fe(a),-.1,.7,0),G(l,j(.07,.5,.07),Fe(a),.5,.65,0),G(l,j(.5,.06,.06),Fe(2106414),-.1,.95,0),G(l,j(.5,.06,.06),Fe(2106414),.5,.98,0),l.rotation.z=1.25,l.position.y+=.05});return[i(t-1,e+1.6,.5,15217964),i(t+2.4,e-1.2,2.4,2915304)]}function S0(r,t,e){return[Ws(r,t-.6,e+2.2,0,i=>{G(i,j(2.6,.1,1.1),Fe(12156490),0,.7,0);for(let n of[-1.1,1.1])for(let s of[-.4,.4])G(i,j(.1,.7,.1),Fe(9067058),n,.35,s);G(i,Me(.28,.2,.12,12),Fe(16777215),-.6,.82,0),G(i,Me(.18,.18,.1,12),Fe(15217964),-.6,.9,0);for(let n=0;n<4;n++)G(i,Me(.06,.06,.3,8),Fe(11883306),.2+n*.22,.84,0).rotation.z=Math.PI/2})]}function T0(r,t,e){return[Ws(r,t+5,e+1,0,i=>{G(i,j(2.6,1,1.2),Fe(16748467),0,.5,0),G(i,j(3,.1,1.8),Fe(16777215),0,2.2,0);for(let n of[-1.2,1.2])G(i,Me(.06,.06,1.8,8),Fe(9081763),n,1.3,-.5)})]}var YM,Zf,Fe,Mo,wo,ua,A0=wt(()=>{bi();ss();Bf();YM=.2,Zf=new Map,Fe=r=>(Zf.has(r)||Zf.set(r,Gt(r,{roughness:.7})),Zf.get(r));Mo={light:16769736,tan:15909526,brown:11565646,dark:9067066},wo={skater:{shirt:9063400,pants:3817301,skin:Mo.light,hair:15230508,hat:"helmet",helmetColor:15222060},cleaner:{shirt:2923496,pants:3817301,skin:Mo.brown,hair:1905968,hat:"cap",capColor:2923496},champ:{shirt:15902404,pants:5913640,skin:Mo.tan,hair:5913640,scale:1.12,apron:16773852},cyclistA:{shirt:16765471,pants:2106414,skin:Mo.dark,hair:1905968,hat:"helmet",helmetColor:3520602},cyclistB:{shirt:15217964,pants:2106414,skin:Mo.light,hair:14262823,hat:"helmet",helmetColor:2915304},rider:{shirt:3520602,pants:2915304,skin:Mo.tan,hair:7031339}},ua=[{id:"skater",title:"Skater down!",icon:"\u{1F6F9}",intro:"A skater scraped a knee at {place}.",extraTime:30,places:[{label:"the skate spot in the park",stop:de("a",3,-180,1),spot:[{x:-108,z:-180}],decor:r=>M0(r,-100,-180)},{label:"the park's north path",stop:de("s",5,-20,1),spot:[{x:-20,z:-446}],decor:r=>M0(r,-14,-438)}],patients:[{who:"Zip the skater",pitch:1.4,look:wo.skater,pose:"sit",hurt:"Ow, ow! My knee!",thanks:"That feels better! Thanks!",treat:{type:"hold",secs:1.5,label:"Bandage the knee",icon:"\u{1FA79}"}}]},{id:"ladder",title:"Ladder tumble",icon:"\u{1FA9C}",intro:"A window cleaner slipped off a ladder at {place}.",places:[{label:"the warehouse",stop:de("a",2,Bt(8)+32,-1),spot:[{x:-221.6,z:Bt(8)+34}],decor:r=>w0(r,-222.4,Bt(8)+30.5,.1)},{label:"the fire station",stop:de("a",2,Bt(11)+32,-1),spot:[{x:-221.6,z:Bt(11)+36}],decor:r=>w0(r,-222.4,Bt(11)+31,.1)}],patients:[{who:"Wally the window cleaner",pitch:.9,look:wo.cleaner,pose:"sit",hurt:"Yikes, my ankle went all twisty!",thanks:"Much better! You are a star!",treat:{type:"hold",secs:2,label:"Splint the ankle",icon:"\u{1F9B6}"}}]},{id:"hotdogs",title:"Too many hot dogs!",icon:"\u{1F32D}",intro:"The hot-dog champion has a tummy ache at {place}.",places:[{label:"Frank's Hot Dog Hut",stop:de("s",10,8,-1),spot:[{x:5,z:-57}],decor:r=>S0(r,5,-60)},{label:"the park gate",stop:de("s",10,-14,-1),spot:[{x:-16,z:-57}],decor:r=>S0(r,-16,-60)}],patients:[{who:"Hungry Hugo",pitch:.85,look:wo.champ,pose:"belly",hurt:"I ate eleven hot dogs\u2026 ooooh.",thanks:"*BUUURP!* Oh! Much better!",treat:{type:"press",times:3,label:"Give some water",icon:"\u{1F4A7}"},burp:!0}]},{id:"bikes",title:"Bike bump",icon:"\u{1F6B2}",intro:"Two cyclists bumped into each other at {place}. Two patients!",places:[{label:"the street by the North Bridge",stop:de("s",6,262,-1),spot:[{x:250,z:Pt(6)-5.4},{x:246,z:Pt(6)-2.6}],decor:r=>E0(r,252,Pt(6)-4),block:{x:250,z:Pt(6),r:18}},{label:"the street near Pip's house",stop:de("s",4,262,-1),spot:[{x:250,z:Pt(4)-5.4},{x:246,z:Pt(4)-2.6}],decor:r=>E0(r,252,Pt(4)-4),block:{x:250,z:Pt(4),r:18}}],patients:[{who:"Bella the cyclist",pitch:1.2,look:wo.cyclistA,pose:"sit",hurt:"My elbow is scraped!",thanks:"Thank you, Medic!",treat:{type:"hold",secs:1.5,label:"Bandage the elbow",icon:"\u{1FA79}"}},{who:"Benny the cyclist",pitch:.95,look:wo.cyclistB,pose:"sit",hurt:"My helmet saved me, but my head is sore.",thanks:"Ahh, that is cool!",treat:{type:"press",times:2,label:"Ice pack",icon:"\u{1F9CA}"}}]},{id:"wheel",title:"Dizzy on the big wheel",icon:"\u{1F3A1}",intro:"Somebody got dizzy on the Ferris wheel at {place}.",night:!0,places:[{label:"the pier",stop:de("s",21,6,1),spot:[{x:10,z:895}],decor:r=>T0(r,12,894)},{label:"the pier",stop:de("s",21,-8,1),spot:[{x:-4,z:895}],decor:r=>T0(r,12,894)}],patients:[{who:"Dizzy Dora",pitch:1.15,look:wo.rider,pose:"dizzy",hurt:"Everything is spinning!",thanks:"It stopped spinning. Thank you!",treat:{type:"beat",times:3,label:"Breathe in\u2026 and out\u2026",icon:"\u{1F32C}\uFE0F"}}]}]});var $M,Uh,R0=wt(()=>{$M=`
#m3hud { position: absolute; inset: 0; pointer-events: none; color: #1d1530; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; }
#m3hud .left { position: absolute; left: 14px; top: 14px; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; max-width: calc(50vw - 180px); }
#m3hud .obj { padding: 8px 16px; border-radius: 16px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 21px; font-weight: 900; }
#m3hud .num { padding: 4px 12px; border-radius: 12px; background: #069d9f; color: #fff; border: 3px solid #1d1530; font-size: 17px; font-weight: 900; }
#m3hud .heart { position: absolute; left: 50%; top: 14px; transform: translateX(-50%); display: none; width: 300px; padding: 8px 14px 10px; border-radius: 18px; background: rgba(255,255,255,0.94); border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; }
#m3hud .heart.on { display: block; }
#m3hud .heart .top { display: flex; align-items: center; gap: 8px; font-size: 17px; font-weight: 900; }
#m3hud .heart .top .h { font-size: 26px; animation: m3beat 0.9s ease-in-out infinite; }
#m3hud .heart .bar { height: 18px; margin-top: 4px; border-radius: 9px; background: #e6e2ee; border: 3px solid #1d1530; overflow: hidden; }
#m3hud .heart .bar i { display: block; height: 100%; width: 100%; background: #35c46a; transition: width 0.2s linear; }
#m3hud .heart .bar i.mid { background: #ffc21f; } #m3hud .heart .bar i.low { background: #ff4d3f; animation: m3pulse 0.5s ease-in-out infinite alternate; }
#m3hud .smile { margin-left: auto; font-size: 22px; letter-spacing: 2px; display: none; }
#m3hud .smile.on { display: block; }
@keyframes m3beat { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.18); } }
@keyframes m3pulse { from { opacity: 1; } to { opacity: 0.55; } }
#m3hud .light { position: absolute; right: 14px; top: 322px; display: none; flex-direction: column; align-items: center; gap: 4px; padding: 8px 10px; border-radius: 16px; background: #20242e; border: 4px solid #1d1530; box-shadow: 0 4px 0 #1d1530; color: #fff; font-size: 14px; font-weight: 900; }
#m3hud .light.on { display: flex; }
#m3hud .light i { width: 26px; height: 26px; border-radius: 50%; background: #3a3f4c; }
#m3hud .light i.lit.r { background: #ff3b30; box-shadow: 0 0 14px #ff3b30; } #m3hud .light i.lit.y { background: #ffc21f; box-shadow: 0 0 14px #ffc21f; } #m3hud .light i.lit.g { background: #35e06a; box-shadow: 0 0 14px #35e06a; }
#m3hud .siren { position: absolute; left: 14px; bottom: 46px; padding: 6px 14px; border-radius: 14px; background: #3a3f4c; color: #fff; border: 4px solid #1d1530; box-shadow: 0 4px 0 #1d1530; font-size: 19px; font-weight: 900; }
#m3hud .siren.on { background: #2c7be8; animation: m3blue 0.6s steps(2) infinite; }
@keyframes m3blue { 0% { background: #2c7be8; } 50% { background: #ff4d3f; } }
#m3hud .speed { position: absolute; left: 14px; bottom: 92px; padding: 2px 12px; border-radius: 12px; background: rgba(29, 21, 48, 0.75); color: #fff; font-size: 19px; font-weight: 900; }
#m3hud .speed.fast { background: #ff4d3f; }
#m3hud .talk { max-width: 470px; padding: 10px 16px; border-radius: 18px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; opacity: 0; transform: translateY(-6px); transition: opacity 0.25s, transform 0.25s; font-size: 19px; font-weight: 900; line-height: 1.25; }
#m3hud .talk.on { opacity: 1; transform: none; }
#m3hud .talk b { color: var(--c, #069d9f); }
#m3hud .act { position: absolute; right: 26px; bottom: 70px; display: none; flex-direction: column; align-items: center; gap: 8px; }
#m3hud .act.on { display: flex; }
#m3hud .ring { width: 124px; height: 124px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: conic-gradient(#35c46a calc(var(--p) * 360deg), #fff 0); border: 5px solid #1d1530; box-shadow: 0 6px 0 #1d1530; }
#m3hud .ring span { width: 92px; height: 92px; border-radius: 50%; background: #fff; border: 4px solid #1d1530; display: flex; align-items: center; justify-content: center; font-size: 46px; }
#m3hud .act.beat .ring { transform: scale(var(--s)); }
#m3hud .act.beat.go .ring span { background: #bff5cf; }
#m3hud .act .lab { padding: 6px 18px; border-radius: 14px; background: #ffe14d; border: 4px solid #1d1530; box-shadow: 0 4px 0 #1d1530; font-size: 22px; font-weight: 900; }
#m3hud .act .lab b { color: #e8352c; }
#m3hud .toast { position: absolute; left: 50%; top: 106px; transform: translateX(-50%); padding: 8px 20px; border-radius: 14px; background: #ff5a1f; color: #fff; border: 4px solid #1d1530; font-size: 21px; font-weight: 900; opacity: 0; transition: opacity 0.2s; }
#m3hud .toast.on { opacity: 1; }
#m3hud .card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(560px, 90vw); padding: 18px 26px 20px; border-radius: 26px; background: rgba(255, 255, 255, 0.97); border: 5px solid #1d1530; box-shadow: 0 9px 0 #1d1530; text-align: center; font-size: 19px; font-weight: 900; }
#m3hud .card.hidden { display: none; }
#m3hud .card h2 { margin: 0 0 6px; font: italic 900 52px/1 Impact, "Arial Black", sans-serif; color: var(--c, #ff5a1f); -webkit-text-stroke: 3px #1d1530; paint-order: stroke fill; text-shadow: 0 5px 0 #1d1530; transform: rotate(-2deg); }
#m3hud .card .hint { margin: 10px 0; padding: 8px 12px; border-radius: 14px; background: #eef4ff; border: 2px dashed #9fb4d8; font-size: 17px; }
#m3hud .card table { width: 100%; border-collapse: collapse; font-size: 17px; }
#m3hud .card td { padding: 3px 4px; border-bottom: 2px dashed #d8d4e4; text-align: left; } #m3hud .card td.n { text-align: right; white-space: nowrap; }
#m3hud .card .stars { font-size: 46px; letter-spacing: 4px; color: #e0a800; } #m3hud .card .keys { margin-top: 12px; } #m3hud .card .keys b { color: #e8352c; }
#m3map { position: absolute; pointer-events: none; }
`,Uh=class{constructor(t){this.game=t,this._last={},this.talkT=0,this.toastT=0,this.mapT=0,this.queue=[],this.style=document.createElement("style"),this.style.textContent=$M,document.head.appendChild(this.style);let e=document.getElementById("hud");this.el=document.createElement("div"),this.el.id="m3hud",this.el.innerHTML=`<div class="left"><div class="obj"></div><div class="num"></div><div class="talk"></div></div>
      <div class="heart"><div class="top"><span class="h">\u2764\uFE0F</span><span class="who"></span><span class="smile"></span></div><div class="bar"><i></i></div></div>
      <div class="light"><i class="r"></i><i class="y"></i><i class="g"></i><span></span></div>
      <div class="speed"></div><div class="siren"></div>
      <div class="act"><div class="ring"><span></span></div><div class="lab"></div></div>
      <div class="toast"></div><div class="card hidden"></div>`,e.appendChild(this.el);let i=n=>this.el.querySelector(n);this.objEl=i(".obj"),this.numEl=i(".num"),this.heartEl=i(".heart"),this.whoEl=i(".who"),this.smileEl=i(".smile"),this.barEl=i(".bar i"),this.lightEl=i(".light"),this.lampEls={R:i(".light .r"),Y:i(".light .y"),G:i(".light .g")},this.lightTxt=i(".light span"),this.speedEl=i(".speed"),this.sirenEl=i(".siren"),this.talkEl=i(".talk"),this.actEl=i(".act"),this.ringEl=i(".ring"),this.iconEl=i(".ring span"),this.labEl=i(".lab"),this.toastEl=i(".toast"),this.cardEl=i(".card"),this.map=document.createElement("canvas"),this.map.id="m3map",e.appendChild(this.map),this.mctx=this.map.getContext("2d"),this.counter(""),this.objective(""),this.siren(!1),this.heart(null),this.light(null),this.act(null),this.speed(null)}_set(t,e,i){this._last[t]!==e&&(this._last[t]=e,i(e))}objective(t){this._set("obj",t||"",e=>{this.objEl.textContent=e?"\u{1F3AF} "+e:"",this.objEl.style.display=e?"":"none"})}counter(t){this._set("num",t||"",e=>{this.numEl.textContent=e,this.numEl.style.display=e?"":"none"})}heart(t,e="",i=null){this._set("hOn",t!==null,n=>this.heartEl.classList.toggle("on",n)),t!==null&&(this._set("hw",e,()=>{this.whoEl.textContent=e}),this._set("hb",Math.round(t),n=>{this.barEl.style.width=n+"%",this.barEl.className=n<25?"low":n<50?"mid":""}),this._set("hs",i===null?"":"\u{1F60A}".repeat(i)+"\u{1F61F}".repeat(3-i),n=>{this.smileEl.textContent=n,this.smileEl.classList.toggle("on",!!n)}))}siren(t){this._set("si",t,()=>{this.sirenEl.classList.toggle("on",t),this.sirenEl.textContent=t?"\u{1F6A8} Siren ON (R)":"\u{1F507} Siren off (R)"})}speed(t,e=0){if(this._set("spOn",t!==null,n=>{this.speedEl.style.display=n?"":"none"}),t===null)return;let i=e>0&&t>e;this._set("sp",Math.round(t)+"/"+e+i,()=>{this.speedEl.textContent=`${Math.round(t)} km/h${e?` \xB7 slow at red: ${e}`:""}`,this.speedEl.classList.toggle("fast",i)})}light(t,e){let i=t?t.state+Math.round(t.dist)+e:"";this._set("li",i,()=>{if(this.lightEl.classList.toggle("on",!!t),!!t){for(let n in this.lampEls)this.lampEls[n].classList.toggle("lit",n===t.state);this.lightTxt.textContent=t.state==="R"&&e?"SLOW!":Math.max(0,Math.round(t.dist))+" m"}})}say(t,e,i=4.5){this.talkEl.innerHTML=`<b style="--c:${t.color||"#069d9f"}">${t.icon} ${t.name}:</b> ${e}`,this.talkEl.classList.add("on"),this.talkT=i,this.game.audio.speak(e.replace(/\*/g,""),t.pitch||1,1)}toast(t,e="#ff5a1f",i=2.4){this.toastEl.textContent=t,this.toastEl.style.background=e,this.toastEl.classList.add("on"),this.toastT=i}act(t){this._set("aOn",!!t,e=>this.actEl.classList.toggle("on",e)),t&&(this.ringEl.style.setProperty("--p",t.p||0),this.ringEl.style.setProperty("--s",t.s||1),this.actEl.classList.toggle("beat",t.mode==="beat"),this.actEl.classList.toggle("go",!!t.go),this._set("aIc",t.icon,e=>{this.iconEl.textContent=e}),this._set("aLa",t.label,e=>{this.labEl.innerHTML=e}))}card(t,e){if(!t){this.cardEl.classList.add("hidden");return}this.cardEl.innerHTML=t,this.cardEl.style.setProperty("--c",e||"#ff5a1f"),this.cardEl.classList.remove("hidden")}update(t,e){this.talkT>0&&(this.talkT-=t)<=0&&this.talkEl.classList.remove("on"),this.toastT>0&&(this.toastT-=t)<=0&&this.toastEl.classList.remove("on"),this.mapT-=t,this.mapT<=0&&(this.mapT=.1,this._drawMap(e))}_drawMap(t){let e=document.getElementById("minimap"),i=this.game.ui;if(!e||!i.mx)return;let n=this.map,s=this.mctx;(n.width!==e.width||n.height!==e.height)&&(n.width=e.width,n.height=e.height);let o=e.offsetLeft+e.clientLeft+"px",a=e.offsetTop+e.clientTop+"px",l=e.clientWidth+"px",h=e.clientHeight+"px";n.style.left!==o&&Object.assign(n.style,{left:o,top:a,width:l,height:h}),s.clearRect(0,0,n.width,n.height),t.route&&t.route.length>1&&(s.save(),s.lineCap="round",s.lineJoin="round",s.beginPath(),t.route.forEach((c,u)=>u?s.lineTo(i.mx(c.x),i.mz(c.z)):s.moveTo(i.mx(c.x),i.mz(c.z))),s.strokeStyle="#1d1530",s.lineWidth=4,s.stroke(),s.setLineDash([4,3]),s.lineDashOffset=-performance.now()/60,s.strokeStyle=t.color,s.lineWidth=2.4,s.stroke(),s.restore());for(let c of t.pins){let u=i.mx(c.x),d=i.mz(c.z);s.fillStyle=c.color,s.strokeStyle="#1d1530",s.lineWidth=2,s.beginPath(),s.arc(u,d,7,0,7),s.fill(),s.stroke(),s.font='9px "Segoe UI Emoji", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillStyle="#000",s.fillText(c.icon,u,d+.5)}if(t.amb){let c=i.mx(t.amb.x),u=i.mz(t.amb.z);s.fillStyle="#1d1530",s.fillRect(c-4,u-4,8,8),s.fillStyle="#069d9f",s.fillRect(c-3,u-3,6,6)}}dispose(){this.el.remove(),this.map.remove(),this.style.remove()}}});var yi,fa,kh,Eo,ei,ZM,KM,Wi,JM,da,pa,C0=wt(()=>{ee();oa();on();Vf();aa();Df();Ff();d0();y0();b0();A0();R0();yi={sceneR:14,bayR:9,stopSpeed:1,heartBase:40,heartDiv:9,treat:30,careMul:.35,slowSiren:14,crash:6,crashHeart:8,leftDist:120},fa="#ff4d3f",kh="#35e06a",Eo="#069d9f",ei=tn.bay,ZM=new A(ei.x,1.5,ei.z),KM=new Set(["toScene","toHospital"]),Wi=new A,JM=new A,da=class da extends zn{static decorate(t){(t.landmarks||(t.landmarks={})).hospital=h0(t.scene,t.world)}begin(t){let e=this.game,i=new URLSearchParams(location.search),n=da.seed??(Number(i.get("seed"))||Math.random()*1e9|0);this.rnd=Ln(n),this.amb=new Lh(e),this.amb.place(ei.x,ei.z,ei.yaw),this.traffic=new zh(e,this.amb),this.rules=new co({car:this.amb,props:e.props,world:e.world},{tol:1.5}),this.hud=new Uh(e),this.beacon=new Hs(e.scene,fa,yi.sceneR-3),this.bayBeacon=new Hs(e.scene,kh,yi.bayR-1),this.sam=new Gs(e,Ni.sam.look),this.sam.sitIn(this.amb),this.sam.show(!0),this.nurses=[new Gs(e,Ni.nurse.look),new Gs(e,Ni.nurse2.look)],this.nurses.forEach((a,l)=>{let h=tn.nurses[l];a.place(h.x,h.z,-Math.PI/2)}),this.patch=new Gs(e,Ni.patch.look),this.patch.place(tn.front.x+1.8,tn.front.z,-Math.PI/2),this.undress=x0(e.player),this._hookCar(),this.records=[],this.pats=[],this.stretchers=[],this.decor=[],this.seq=null,this.route=null,this.routeT=0,this.heart=100,this.heartRate=0,this.comfort=3,this.aboard=!1,this.crashT=0,this.lineCD=0,this.sirenTold=0,this.wasDriving=!1,this.heli=null,this.nightOn=!1,this.retries=0,this.grab=null,this.loadAsk=null;let s=t&&t.startsWith("call")?Lt(parseInt(t.slice(4),10)-1,0,ua.length-1):0;if(this.callIdx=s,this.hud.heart(null),s>0){this._seatHero(),this._startCall(s);return}let o=e.player;o.state==="drive"&&o.exitCar(),o.teleport(Wi.set(ei.x+4.2,.4,ei.z-.5)),o.yaw=-Math.PI/2,e.cam.yaw=Math.PI/2+.5,e.cam.pitch=.3,e.cam.first=!0,this.stage="getIn",e.ui.showBanner("AMBULANCE RESCUE","Siren on, Medic!",3.2,Eo),e.ui.setWaypoint({pos:this.amb.pos,label:"\u{1F691} Ambulance",color:Eo}),this.hud.objective("Get in the ambulance (C)"),this.hud.say(Ni.patch,`Medic ${e.save.name||"friend"}, Brick City needs you! When someone gets hurt, you help them feel better and bring them here. Hop in!`,7)}get driving(){return this.amb.driving}get assist(){return this.game.assist||1}_hookCar(){let t=this.game.car,e=t.update,i=this.amb,n=function(s,o){e.call(this,s,o),n.on&&i.update(s,o)};n.on=!0,t.update=n,this.hook={car:t,prev:e,fn:n}}_unhookCar(){let t=this.hook;t&&(t.fn.on=!1,t.car.update===t.fn&&(t.car.update=t.prev),this.hook=null)}_seatHero(){let t=this.game,e=t.player,i=this.amb;e.state==="drive"&&e.exitCar(),e.enterCar(i),t.ui.setDriving(!0),t.ui.setPrompt(""),t.cam.yaw=i.yaw+Math.PI,t.cam.pitch=.3,t.cam.first=!0,this.sam.sitIn(i),i.frozen=!1}update(t){let e=this.game,i=e.input,n=this.amb;if(i.homePressed){e.missions.stop();return}if(this._vehicleKey(i),this.driving&&e.audio.engine(!0,n.speed,n.turbo),this.lineCD-=t,this.crashT-=t,this.sirenTold-=t,i.pressed&&i.pressed.has("KeyR")&&this.driving&&this.stage!=="failed"){let s=n.toggleSiren();e.audio.tone(s?880:520,.12,{vol:.15}),this.hud.toast(s?"SIREN ON!":"Siren off",s?"#2c7be8":"#5a6270",1.4)}this.hud.siren(n.siren),this.traffic.active=n.siren,KM.has(this.stage)&&this.driving?this._road(t):(this.hud.light(null),this.hud.speed(this.driving?Math.abs(n.speed)*3.6:null)),this["_"+this.stage](t,i),this.seq&&this.seq.next(t).done&&(this.seq=null),this.heli&&this._flyHeli(t);for(let s of this.nurses)s.update(t);this.sam.update(t),this.patch.update(t);for(let s of this.pats)s.person.update(t);this.beacon.update(t),this.bayBeacon.update(t),this._updateRoute(t),this.hud.update(t,this._marks()),this.wasDriving=this.driving}_vehicleKey(t){let e=this.game,i=e.player,n=this.amb;i.state!=="drive"&&(i.state==="ground"||i.state==="air")&&n.inReach(i.pos)&&this.stage!=="failed"&&this.stage!=="results"&&(t.vehiclePressed&&!this.wasDriving?(i.enterCar(n),e.cam.yaw=n.yaw+Math.PI,e.cam.pitch=.3,e.cam.idle=1,e.audio.door(),e.ui.setDriving(!0),e.ui.setPrompt("")):["care","wheel","handover","finale"].includes(this.stage)||e.ui.setPrompt("\u{1F691} Press <b>C</b> to get in the ambulance!"))}_road(t){let e=this.game,i=this.amb,n=Math.hypot(i.vel.x,i.vel.z)*3.6,s=this.rules.ahead(),o=i.siren&&s&&s.state!=="G"&&s.dist<45?yi.slowSiren*3.6:0;this.hud.light(s,i.siren),this.hud.speed(n,o);for(let a of this.rules.update(t))a.type==="redLight"&&(i.siren?n/3.6>yi.slowSiren&&this._bump("Slow down at red lights, even with the siren!","tooFast"):this.sirenTold<=0&&(this.sirenTold=8,this._radio(this.aboard?"Turn the siren on! Press R. Then you may go carefully through a red light.":"Press R for your siren, Medic!")));for(let a of i.events)(a.type==="bonk"||a.type==="hit")&&a.impact>yi.crash&&this.crashT<=0?(this.crashT=1.6,this.aboard?(this.heart=Math.max(0,this.heart-yi.crashHeart),this._bump("Ouch! Careful with the patient!","crash")):this.hud.toast("OOPS!","#ff5a1f",1.2)):a.type==="land"&&a.vy<-7&&this.aboard&&this.crashT<=0&&(this.crashT=1.2,this._bump("Soft landings, please!","land"))}_bump(t,e){this.hud.toast(t,"#ff5a1f"),this.aboard&&(this.comfort=Math.max(0,this.comfort-1),this.game.audio.tone(330,.25,{to:200,type:"triangle",vol:.16}),e==="tooFast"&&(this.lineCD=Math.max(this.lineCD,3)),this.lineCD<=0&&(this.lineCD=5,this.hud.say(Ni.sam,Be(this.rnd,["Easy does it, partner!","Whoa, gently!","Bumpy ride!"]),3)))}_radio(t,e=5){this.lineCD>0&&t.length>60||(this.hud.say(Ni.patch,t,e),this.lineCD=3)}_drain(t,e=1){return this.heart-=this.heartRate*e*t,this.heart<=0?(this.heart=0,this._fail("empty"),!0):!1}_getIn(){this.driving&&this._startCall(this.callIdx)}_startCall(t,e=!1){let i=this.game,n=ua[t],s=this.amb;this.callIdx=t,this.call=n,e&&this._clearScene(),e&&(s.place(ei.x,ei.z,ei.yaw),this._seatHero()),this.place=Be(this.rnd,n.places),this.stop=this.place.stop;let o=pr(ei.x,ei.z),a=o.distTo(this.stop.x,this.stop.z);if(this.heartT=(yi.heartBase+(n.extraTime||0)+2*a/yi.heartDiv)*this.assist,this.heart=100,this.heartRate=100/this.heartT,this.comfort=3,this.aboard=!1,this.pats=n.patients.map((l,h)=>{let c=this.place.spot[h]||this.place.spot[0],u=new Gs(i,l.look);return u.place(c.x,c.z,Math.atan2(this.stop.x-c.x,this.stop.z-c.z)),u.pose=l.pose,{def:l,person:u,phase:"check",k:0,beat:0}}),this.stretchers=this.pats.map(()=>new Dh(i)),this.decor=(this.place.decor?this.place.decor(i.scene):[]).filter(Boolean),this.traffic.unblock(),this.place.block){let l=this.place.block;this.traffic.block(l.x,l.z,l.r)}this.beacon.set(this.stop.x,this.stop.z),this.bayBeacon.hide(),s.openDoors(!1),s.frozen=!1,s.setSiren(!0),this.traffic.active=!0,this.pi=0,this.grab=null,this.seq=null,i.ui.setWaypoint({pos:this._stopV(),label:`\u271A ${n.icon} ${n.title}`,color:fa}),this.route=null,this.routeT=0,this.hud.objective(`Drive to ${this.place.label}`),this.hud.counter(`\u{1F691} Call ${t+1}/${ua.length}`),this.hud.heart(this.heart,n.patients.length>1?`${n.patients.length} patients`:n.patients[0].who,null),this.stage=this.driving?"toScene":"boardFirst",n.night&&!this.nightOn&&this._nightOn(),n.night?this.traffic.busier(1.4):this.traffic.calm(),this.hud.say(Ni.patch,n.intro.replace("{place}",this.place.label)+(t===0?" Turn on the siren with R, and follow the red arrow!":" Off you go!"),6.5),i.audio.tone(880,.16,{vol:.12}),i.audio.tone(1170,.22,{vol:.12,delay:.16})}_stopV(){return this._stopVec?this._stopVec.set(this.stop.x,1.5,this.stop.z):this._stopVec=new A(this.stop.x,1.5,this.stop.z)}_boardFirst(t){this.hud.objective("Get in the ambulance (C)"),!this._drain(t,.2)&&this.driving&&(this.stage="toScene",this.hud.objective(`Drive to ${this.place.label}`))}_toScene(t){let e=this.amb,i=Math.hypot(e.pos.x-this.stop.x,e.pos.z-this.stop.z);if(!this._drain(t)){if(this.hud.heart(this.heart,this._whoText(),null),this.driving)this.hud.objective(i<40?"Stop in the red ring":`Drive to ${this.place.label}`);else{if(this._leftBehind())return;this.hud.objective("Get back in the ambulance (C)")}i<yi.sceneR&&Math.hypot(e.vel.x,e.vel.z)<yi.stopSpeed&&this._arrive()}}_whoText(){return this.pats.length>1?`${this.pats.length} patients`:this.pats[0].def.who}_arrive(){let t=this.game,e=this.amb;e.frozen=!0,this.beacon.hide(),t.ui.setWaypoint(null),this.route=null,this.stage="getOut",t.audio.land(!1),this.hud.say(Ni.sam,"We're here! Get out with C. I'll get the stretcher ready.",4),this._objGetOut()}_objGetOut(){this.hud.objective("Get out (C) and go to the patient")}_getOut(t){this._drain(t,yi.careMul)||(this._stageHeart(),this.driving||(this._samOut(),this.stage="care"))}_stageHeart(){this.hud.heart(this.heart,this._whoText(),null)}_samOut(){let t=this.sam,e=this.amb;t.seat&&(t.leaveSeat(),e.side(Wi),t.place(Wi.x,Wi.z,0),t.walkTo(this.pats[0].person.pos.x+1.5,this.pats[0].person.pos.z+1.1,3.4))}_care(t,e){if(this._drain(t,yi.careMul)||this._leftBehind())return;this._stageHeart();let i=this.game.player.pos,n=this.pats[this.pi];if(!n)return;if(this.driving){this.hud.objective("Get out and help the patient (C)"),this.hud.act(null);return}let s=n.person,o=Math.hypot(i.x-s.pos.x,i.z-s.pos.z),a=n.def.treat;if(n.phase==="check"){this.hud.objective(`Check on ${n.def.who}`),o<3.4?(this.hud.act({icon:"\u{1FA7A}",label:"Press <b>F</b> to check",p:0}),e.actionPressed&&(n.phase="treat",s.face(i.x,i.z),this.game.fx.pop("\u{1F442}",Wi.set(s.pos.x,s.pos.y+2.4,s.pos.z),"#ffffff",2.4),this.hud.say({name:n.def.who,icon:"\u{1FA79}",color:"#e8352c",pitch:n.def.pitch},n.def.hurt,4.5))):(this.hud.act(null),this._pointTo(s.pos));return}if(this.hud.objective(a.label),o>4.2){this.hud.act(null),this._pointTo(s.pos),n.k=Math.max(0,n.k-t*.5);return}if(a.type==="hold")n.k=Lt(n.k+(e.action?t/a.secs:-t*.7),0,1),this.hud.act({icon:a.icon,label:`Hold <b>F</b>: ${a.label}`,p:n.k});else if(a.type==="press")e.actionPressed&&(n.k=Math.min(1,n.k+1/a.times),this.game.audio.tone(520+n.k*300,.1,{vol:.16})),this.hud.act({icon:a.icon,label:`Press <b>F</b>: ${a.label}`,p:n.k});else{n.beat+=t;let l=n.beat%2.2,h=.75+.35*Math.sin(Math.PI*Math.min(1,l/1.1)),c=l>.75&&l<1.45;e.actionPressed&&(c?(n.k=Math.min(1,n.k+1/a.times),this.game.audio.tone(660,.2,{vol:.16}),this.game.fx.sparkle(Wi.set(s.pos.x,s.pos.y+1.6,s.pos.z),10478574,8)):this.hud.toast("Wait for the green circle\u2026","#2c7be8",1.2)),this.hud.act({icon:c?"\u{1FAC1}":"\u{1F32C}\uFE0F",label:c?"Now! Press <b>F</b>":"Breathe in\u2026 and out\u2026",p:n.k,mode:"beat",s:h,go:c})}n.k>=1&&this._treated(n)}_pointTo(t){this.game.ui.setWaypoint({pos:JM.set(t.x,1.5,t.z).clone(),label:"\u{1F915}",color:fa})}_treated(t){let e=this.game;t.phase="done",this.heart=Math.min(100,this.heart+yi.treat),e.ui.setWaypoint(null),this.hud.act(null),e.audio.coin(8),e.fx.sparkle(Wi.set(t.person.pos.x,t.person.pos.y+1.6,t.person.pos.z),16748467,14),e.fx.pop("\u2764\uFE0F +",Wi.set(t.person.pos.x,t.person.pos.y+2.6,t.person.pos.z),"#ff8fb3",2.6),t.def.burp&&(e.audio.tone(130,.5,{to:60,type:"sawtooth",vol:.16}),e.fx.pop("BUUURP!",Wi.set(t.person.pos.x,t.person.pos.y+3,t.person.pos.z),"#b8f0c8",3)),this.hud.say({name:t.def.who,icon:"\u{1F60A}",color:"#2c9b5a",pitch:t.def.pitch},t.def.thanks,3.5),this.pi++,this.pi>=this.pats.length&&(this.seq=this._wheelSeq(),this.stage="wheel",this.hud.objective("Sam is getting the stretcher"))}_wheel(t){this._drain(t,yi.careMul)||this._leftBehind()||(this._stageHeart(),this.loadAsk&&this._askLoad())}*_wheelSeq(){let t=this.amb,e=this.sam,i=this.pats.length;t.openDoors(!0);for(let n=0;n<i;n++){let s=this.pats[n],o=this.stretchers[n],a=i>1&&n===i-1,l=t.rear(new A,3.9);for(e.walkTo(l.x,l.z,4.2);!e.arrived;)yield;if(o.lift=0,o.show(!0),o.set(l.x,l.z,Math.atan2(s.person.pos.x-l.x,s.person.pos.z-l.z)),n===0&&this.hud.say(Ni.sam,"I'll get the stretcher!",3),yield*this._roll(o,e,s.person.pos.x,s.person.pos.z,3,1.5),s.person.onTop=o,s.person.pose="lie",yield*this._wait(.6),e.pose="stand",a)this.grab={st:o,pt:s},yield*this._heroPush(o,s,l);else{let h=t.rear(new A,3.9);yield*this._roll(o,e,h.x,h.z,3,0)}n<i-1?yield*this._slideIn(o,s):yield*this._waitLoad(o,s)}t.openDoors(!1),this.hud.act(null),e.walkTo(...this._sideXZ(),3.4),yield*this._wait(.6),this.aboard=!0,this.stage="getBack",this.hud.heart(this.heart,this._whoText(),this.comfort),this.hud.objective("Get back in the ambulance (C)"),this.hud.say(Ni.sam,"All aboard! Let's go to the hospital!",3),this.driving&&(t.frozen=!1,this._depart())}_sideXZ(){return this.amb.side(Wi),[Wi.x,Wi.z]}*_wait(t){let e=0;for(;e<t;)e+=yield}*_roll(t,e,i,n,s,o){for(;;){let a=yield,l=i-t.pos.x,h=n-t.pos.z,c=Math.hypot(l,h);if(c<=o+.02){e.pose="stand";return}let u=Math.min(c-o,s*a),d=Math.atan2(l,h);t.set(t.pos.x+l/c*u,t.pos.z+h/c*u,d),e.pos.set(t.pos.x-Math.sin(d)*1.5,0,t.pos.z-Math.cos(d)*1.5),e.yaw=d,e.target=null,e.pose="push",e.rolling=!0}}*_heroPush(t,e,i){let n=this.game,s=this.amb,o=n.player;this.hud.objective("Grab the stretcher and push it to the ambulance");let a=!1;for(;;){let l=yield;if(a){let h=Math.abs(o.vel.x)+Math.abs(o.vel.z)>.5?Math.atan2(o.vel.x,o.vel.z):o.yaw;t.set(o.pos.x+Math.sin(h)*1.6,o.pos.z+Math.cos(h)*1.6,h);let c=s.rear(new A,3.9);if(this.game.ui.setWaypoint({pos:new A(c.x,1.5,c.z),label:"\u{1F6AA} back doors",color:Eo}),Math.hypot(t.pos.x-c.x,t.pos.z-c.z)<4){t.set(c.x,c.z,Math.atan2(s.pos.x-c.x,s.pos.z-c.z)),this.game.ui.setWaypoint(null);return}}else{let h=Math.hypot(o.pos.x-t.pos.x,o.pos.z-t.pos.z);o.state!=="drive"&&h<3.2?(this.hud.act({icon:"\u{1F6CF}\uFE0F",label:"Press <b>F</b> to grab the stretcher",p:0}),n.input.actionPressed&&(a=this.grab.held=!0,this.hud.act(null),n.audio.door())):this.hud.act(null)}}}*_waitLoad(t,e){let i=this.game,n=this.amb;for(this.hud.objective("Push the stretcher into the ambulance"),this.loadAsk={st:t,pt:e};this.loadAsk;)yield;yield*this._slideIn(t,e)}_askLoad(){let t=this.game,e=t.player,i=this.amb,n=this.loadAsk.st;if(e.state==="drive"){this.hud.act(null);return}let s=i.rear(new A,3.9);Math.hypot(e.pos.x-s.x,e.pos.z-s.z)<4.6?(this.hud.act({icon:"\u{1F691}",label:"Press <b>F</b> to push them in",p:0}),t.input.actionPressed&&(this.loadAsk=null,this.hud.act(null),t.ui.setWaypoint(null),t.audio.door())):(this.hud.act(null),this.game.ui.setWaypoint({pos:s.setY(1.5),label:"\u{1F691} back doors",color:Eo}))}*_slideIn(t,e){let i=this.amb,n=new A,s=i.rear(new A,3.9),o=new A;n.set(Math.sin(i.yaw),0,Math.cos(i.yaw)),o.set(i.pos.x-n.x*.7,0,i.pos.z-n.z*.7);let a=0;for(;a<1;){let l=yield;a=Math.min(1,a+l/1);let h=ao(a);t.lift=.55*h,t.set(Hi(s.x,o.x,h),Hi(s.z,o.z,h),Math.atan2(o.x-s.x,o.z-s.z))}t.show(!1),e.person.show(!1),this.game.audio.land(!1)}_getBack(t){this._drain(t,yi.careMul)||(this.hud.heart(this.heart,this._whoText(),this.comfort),this.driving&&this._depart())}_depart(){let t=this.amb;t.frozen=!1,this.sam.sitIn(t),this.hud.act(null),this.hud.objective("Take them to the hospital \u2014 smoothly!"),this.bayBeacon.set(ei.x,ei.z),this.game.ui.setWaypoint({pos:ZM,label:"\u{1F3E5} Hospital",color:kh}),this.route=null,this.routeT=0,this.stage="toHospital",this.traffic.unblock(),this.hud.say(Ni.patch,"Bring them to the hospital. Follow the green arrow!",4)}_toHospital(t){let e=this.amb,i=Math.hypot(e.pos.x-ei.x,e.pos.z-ei.z);if(!this._drain(t)){if(this.hud.heart(this.heart,this._whoText(),this.comfort),this.driving)this.hud.objective("Take them to the hospital \u2014 smoothly!");else{if(this._leftBehind())return;this.hud.objective("Get back in the ambulance (C)")}i<yi.bayR&&Math.hypot(e.vel.x,e.vel.z)<yi.stopSpeed&&this._handoverStart()}}_handoverStart(){let t=this.game,e=this.amb;e.frozen=!0,e.setSiren(!1),this.aboard=!1,this.bayBeacon.hide(),t.ui.setWaypoint(null),this.route=null,this.hud.objective(""),this.records.push({who:this._whoText(),heart:this.heart,comfort:this.comfort,icon:this.call.icon}),e.openDoors(!0),t.audio.fanfare(),t.fx.confetti(Wi.set(ei.x,3,ei.z),60),this.stage="handover",this.seq=this._handoverSeq()}_handover(){this.hud.heart(this.heart,this._whoText(),this.comfort)}*_handoverSeq(){let t=this.amb,e=tn.door;this.hud.say(Ni.nurse,"We'll take it from here. Thank you, Medic!",4);for(let i=0;i<this.pats.length;i++){let n=this.stretchers[i],s=this.pats[i],o=this.nurses[i%this.nurses.length],a=t.rear(new A,3.9);for(o.walkTo(a.x,a.z,4.5);!o.arrived;)yield;n.lift=0,n.set(a.x,a.z,Math.atan2(e.x-a.x,e.z-a.z)),n.show(!0),s.person.show(!0),s.person.onTop=n,s.person.pose="lie",yield*this._wait(.4),yield*this._roll(n,o,e.x,e.z,3,.4),n.show(!1),s.person.show(!1);let l=tn.nurses[i%2];o.walkTo(l.x,l.z,4)}t.openDoors(!1),yield*this._wait(.4),this._clearScene(),this.callIdx<ua.length-1?(t.frozen=!1,this._startCall(this.callIdx+1)):this._finaleStart()}_finaleStart(){let t=this.game;this.stage="finale",this.finT=0,this.boomT=0,this.hud.heart(null),this.hud.counter(""),this.nurses.forEach(e=>{e.pose="cheer"}),this.patch.pose="cheer",this.patch.place(tn.front.x,tn.front.z,-Math.PI/2),this.patch.pose="cheer",this.hud.say(Ni.patch,`You saved everybody! Brick City thanks you, Medic ${t.save.name||""}!`,5),t.ui.showBanner("LIFESAVER!","All patients are safe",4,Eo),t.audio.fanfare(),t.audio.cheer()}_finale(t){this.finT+=t,this.boomT-=t,this.boomT<=0&&(this.boomT=.7,this.game.fx.firework(Wi.set(tn.door.x+(Math.random()-.5)*30,32+Math.random()*16,tn.door.z+(Math.random()-.5)*40)),this.game.audio.firework&&this.game.audio.firework()),this.finT>4.5&&this._showResults()}_showResults(){let t=this.records,e=this.game,i=t.every(o=>o.heart>=40&&o.comfort===3),n=t.reduce((o,a)=>o+a.heart,0)/Math.max(1,t.length);this.stars=i?3:n>=25?2:1,this.coins=20+5*this.stars;let s=t.map(o=>`<tr><td>${o.icon} ${o.who}</td><td class="n">\u2764\uFE0F ${Math.round(o.heart)}%</td><td class="n">${"\u{1F60A}".repeat(o.comfort)}${"\u{1F61F}".repeat(3-o.comfort)}</td></tr>`).join("");this.hud.card(`<h2>LIFESAVER!</h2><div class="stars">${"\u2B50".repeat(this.stars)}${"\u2606".repeat(3-this.stars)}</div><table>${s}</table><div class="coins">\u{1FA99} +${this.coins}</div><div class="keys">Press <b>F</b> to finish</div>`,Eo),this.stage="results",this.cardT=0}_results(t,e){if(this.cardT+=t,e.actionPressed&&this.cardT>.8){let i=this.game.save;i.stickers=i.stickers||[],i.stickers.includes("lifesaver")||i.stickers.push("lifesaver"),this.win({stars:this.stars,coins:this.coins})}}_leftBehind(){let t=this.game.player.pos,e=this.amb;return Math.hypot(t.x-e.pos.x,t.z-e.pos.z)>yi.leftDist?(this._fail("left"),!0):!1}_fail(t){if(this.stage==="failed")return;let e=this.game,i={empty:["The air ambulance had to help this time.","Turn on the siren with R. Cars move out of your way!"],left:["Don't forget your ambulance!","Stay close to it while you help the patient."]}[t];this.amb.frozen=!0,this.seq=null,this.grab=null,this.loadAsk=null,this.aboard=!1,this.hud.act(null),e.ui.setWaypoint(null),this.route=null,this.beacon.hide(),this.bayBeacon.hide(),t==="empty"&&this._callHeli(),this.hud.card(`<h2>OOPS!</h2><div>${i[0]}</div><div class="hint">\u{1F4A1} ${i[1]}</div><div class="keys">Press <b>F</b> to try again \xB7 <b>H</b> to stop</div>`,"#ff5a1f"),e.audio.tone(330,.25,{to:160,type:"triangle",vol:.18}),e.audio.speak("Oops! "+i[0],1.2,1),this.stage="failed",this.cardT=0,this.retries++}_failed(t,e){this.cardT+=t,e.actionPressed&&this.cardT>.6&&(this.hud.card(null),this._removeHeli(),this._startCall(this.callIdx,!0))}_callHeli(){let t=new Wt,e=a=>new xt({color:a}),i=new tt(new je(1.6,14,10),e(16731455));i.scale.set(1,.8,1.6),t.add(i);let n=new tt(new gt(.4,.4,4),e(16777215));n.position.set(0,.2,-3.4),t.add(n);let s=new tt(new gt(8,.08,.4),e(2106414));s.position.y=1.5,t.add(s);let o=this.game.player.pos;t.position.set(o.x-70,30,o.z-40),t.rotation.y=Math.atan2(70,40),this.game.scene.add(t),this.heli={g:t,rotor:s,t:0}}_flyHeli(t){let e=this.heli;e.t+=t,e.g.position.x+=22*Math.sin(e.g.rotation.y)*t,e.g.position.z+=22*Math.cos(e.g.rotation.y)*t,e.rotor.rotation.y+=t*24,e.t>9&&this._removeHeli()}_removeHeli(){this.heli&&(this.game.scene.remove(this.heli.g),this.heli=null)}_clearScene(){for(let t of this.pats)t.person.dispose();for(let t of this.stretchers)t.dispose();for(let t of this.decor)t.parent&&t.parent.remove(t);this.pats=[],this.stretchers=[],this.decor=[],this.grab=null,this.loadAsk=null,this.seq=null,this.traffic.unblock(),this.hud.act(null)}_nightOn(){let t=this.game,e=t.sky.update;this.nightOn=!0,this.nightT=0,this.todBefore=t.sky.tod,t.sky.update=(i,...n)=>{this.nightT=Math.min(1,this.nightT+i/5),t.sky.tod=Hi(this.todBefore,.72,ao(this.nightT)),e.call(t.sky,i,...n)}}_nightOff(){if(!this.nightOn)return;let t=this.game;delete t.sky.update,t.sky.tod=this.todBefore,this.nightOn=!1}_updateRoute(t){let e=this.stage,i=e==="toScene"?this.stop:e==="toHospital"?ei:null;if(!i){this.route=null;return}(this.routeT-=t)>0&&this.route||(this.routeT=1,this.route=pr(this.amb.pos.x,this.amb.pos.z).pathTo(i.x,i.z))}_marks(){let t=this.stage,e=[];return t==="toScene"&&this.stop&&e.push({x:this.stop.x,z:this.stop.z,color:fa,icon:"\u271A"}),t==="toHospital"&&e.push({x:ei.x,z:ei.z,color:kh,icon:"H"}),{route:this.route,color:t==="toHospital"?kh:fa,pins:e,amb:this.driving?null:this.amb.pos}}cleanup(){let t=this.game,e=t.player;this._unhookCar(),this._nightOff(),this._removeHeli(),this.traffic.dispose(),e.car===this.amb&&(e.state==="drive"&&(e.exitCar(),t.ui.setDriving(!1)),e.car=t.car),t.ui.setWaypoint(null),t.ui.setPrompt(""),this._clearScene(),this.amb.dispose(),this.hud.dispose(),this.beacon.dispose(),this.bayBeacon.dispose(),this.sam.dispose(),this.patch.dispose();for(let i of this.nurses)i.dispose();this.undress(),e.setColors(t.save.shirt,t.save.pants)}};Tn(da,"checkpoints",["start","call2","call3","call4","call5"]),Tn(da,"seed",null);pa=da});var P0,I0=wt(()=>{P0=null});var L0,D0=wt(()=>{L0=null});var z0,U0=wt(()=>{z0=null});var k0,N0=wt(()=>{k0=null});var B0,O0=wt(()=>{B0=null});var F0,H0=wt(()=>{F0=null});var V0,G0=wt(()=>{V0=null});var W0,X0=wt(()=>{W0=null});var q0,Y0=wt(()=>{q0=null});var $0,Z0=wt(()=>{$0=null});var K0,J0=wt(()=>{K0=null});var Nh,Bh,j0=wt(()=>{Km();l0();C0();I0();D0();U0();N0();O0();H0();G0();X0();Y0();Z0();J0();Nh=[{id:"m1",kind:"mission",n:1,title:"Driving Lessons",icon:"\u{1F697}",color:"#35b85a",hero:"Learner {name}",start:"drivingSchool",requires:[],blurb:"Learn to go, stop and steer. Red means STOP!",cls:fo},{id:"m2",kind:"mission",n:2,title:"Taxi Dash",icon:"\u{1F695}",color:"#ffc91f",hero:"Cabbie {name}",start:"taxiRank",requires:["m1"],blurb:"Pick up three passengers and beat the clock.",cls:ca},{id:"m3",kind:"mission",n:3,title:"Ambulance Rescue",icon:"\u{1F691}",color:"#1fb8a6",hero:"Medic {name}",start:"hospital",requires:["m1"],blurb:"Answer five calls and rush patients to the hospital.",cls:pa},{id:"m4",kind:"mission",n:4,title:"Prisoner Transport",icon:"\u{1F693}",color:"#2c5fd6",hero:"Officer {name}",start:"policeStation",requires:["m1"],blurb:"Drive Rusty Rivers safely to Brick Rock Prison.",cls:P0},{id:"m5",kind:"mission",n:5,title:"The Great Escape",icon:"\u{1F3CD}\uFE0F",color:"#b0243a",hero:"Raven",start:"diner",requires:["m4"],blurb:"Free Rusty from the police van and sneak past the patrols.",cls:L0},{id:"m6",kind:"mission",n:6,title:"Jailbreak Patrol",icon:"\u{1F6A8}",color:"#e8352c",hero:"Officer {name}",start:"policeStation",requires:["m5"],blurb:"The villains broke out! Catch them before the bridges.",cls:z0},{id:"m7",kind:"mission",n:7,title:"Special Delivery",icon:"\u{1F4E6}",color:"#ff8a1f",hero:"Courier {name}",start:"warehouse",requires:["m1"],blurb:"Lift the gate and wheel boxes to shops all over town.",cls:k0},{id:"m8",kind:"mission",n:8,title:"Fire Rescue",icon:"\u{1F692}",color:"#d62b1f",hero:"Firefighter {name}",start:"fireStation",requires:["m1"],blurb:"Race to the fires and spray them out with your ladder hose.",cls:B0},{id:"sq-carwash",kind:"side",title:"Bubbles Car Wash",icon:"\u{1FAE7}",color:"#2c9be8",hero:"{name}",start:"carWash",requires:[],blurb:"Drive slowly through soap, brushes and dryers until your car sparkles.",cls:F0},{id:"sq-hotdog",kind:"side",title:"Frank's Hot Dog",icon:"\u{1F32D}",color:"#e8452c",hero:"{name}",start:"hotDog",requires:[],blurb:"Pick your toppings, eat up and run super fast!",cls:V0},{id:"sq-icecream",kind:"side",title:"Scoops Ice Cream",icon:"\u{1F366}",color:"#ff7eb6",hero:"{name}",start:"iceCream",requires:[],blurb:"Build a three-scoop cone and eat it before it melts!",cls:W0},{id:"sq-balloons",kind:"side",title:"Balloons for Pip",icon:"\u{1F388}",color:"#8a4be8",hero:"{name}",start:"balloons",requires:[],blurb:"Pick the right colours and carry them to Pip's party without popping.",cls:q0},{id:"sq-heli",kind:"side",title:"Sky Tour",icon:"\u{1F681}",color:"#2c7be8",hero:"Pilot {name}",start:"helipad",requires:[],blurb:"Fly the police helicopter through the sky hoops and land on the H.",cls:$0},{id:"sq-garbage",kind:"side",title:"Garbage Day",icon:"\u{1F5D1}\uFE0F",color:"#3f9a3c",hero:"{name}",start:"depot",requires:[],blurb:"Gus is sick and the city smells! Collect the stinky trash.",cls:K0}],Bh=Object.fromEntries(Nh.map(r=>[r.id,r]))});var jM,Oh,Q0=wt(()=>{ee();j0();kf();oa();jM=12,Oh=class{constructor(t){this.game=t,this.list=Nh,this.active=null,this.preview=null,this.unlockAll=/[?&]unlock=all\b/.test(location.search);for(let e of Nh)e.cls&&e.cls.decorate(t)}get save(){return this.game.save}get(t){return Bh[t]||null}progress(t){return this.save.progress&&this.save.progress[t]||null}isDone(t){let e=this.progress(t);return!!(e&&e.done)}isReady(t){return!!t.cls}isUnlocked(t){return this.unlockAll||t.requires.every(e=>this.isDone(e))}lockReason(t){let e=t.requires.filter(i=>!this.isDone(i)).map(i=>Bh[i].title);return e.length?`Finish ${e.join(" and ")} first!`:""}heroName(t){return t.hero.replace("{name}",this.save.name||"Hero").trim()}card(t){let e=this.progress(t.id);return{meta:t,locked:!this.isUnlocked(t),reason:this.lockReason(t),ready:this.isReady(t),done:!!(e&&e.done),stars:e&&e.stars||0,hero:this.heroName(t)}}start(t,e){let i=Bh[t];if(!i||!this.isUnlocked(i))return"locked";this.stop();let{ui:n}=this.game;if(i.cls)return this.active=new i.cls(this.game,i),this.active.begin(e||i.cls.checkpoints[0]),"started";let s=wh[i.start];return this.preview={meta:i,pos:new A(s.pos.x,1.5,s.pos.z),place:s},n.setWaypoint({pos:this.preview.pos,label:`${i.icon} ${i.title}`,color:i.color}),n.showBanner(i.title.toUpperCase(),`Coming soon! Follow the arrow to ${s.name}.`,4,i.color),this.game.audio.speak(`${i.title} is coming soon! Follow the arrow to see where it starts.`,1.1,1),"preview"}stop(){this.active&&(this.active._dispose(),this.active=null),this.preview&&(this.preview=null,this.game.ui.setWaypoint(null))}complete(t,{stars:e=1,coins:i=0}={}){let n=this.save,s=this.progress(t)||{};n.progress={...n.progress||{},[t]:{done:!0,stars:Math.max(s.stars||0,e)}},n.coins=(n.coins||0)+i,this.game.persist(),this.stop()}update(t){this.active&&this.active._tick(t);let e=this.preview;if(e){let i=this.game.player.pos;Math.hypot(i.x-e.pos.x,i.z-e.pos.z)<jM&&(this.game.ui.showBanner(e.place.name.toUpperCase(),`${e.meta.title} starts here soon!`,4,e.meta.color),this.game.audio.cheer(),this.preview=null,this.game.ui.setWaypoint(null))}}}});var ow=_g(()=>{ee();Zp();Kp();Qp();im();nm();sm();bi();vm();bm();Tm();Am();hh();uh();Fm();Q0();var ng=location.search.includes("test")?"brickcity.test":"brickcity.v1",sg={name:"",shirt:"#e8352c",pants:"#2c7be8",music:!0,voice:!0,quality:"Auto",time:"Day & Night",tut:0,progress:{},coins:20},It={...sg};try{Object.assign(It,JSON.parse(localStorage.getItem(ng)||"{}"))}catch{}var Gh=!1,xr=()=>{try{localStorage.setItem(ng,JSON.stringify(It))}catch{}Gh=!1},ed=document.getElementById("game"),en=new pl({canvas:ed,antialias:!0,powerPreference:"high-performance"});en.outputColorSpace=si;en.toneMapping=ea;en.toneMappingExposure=1;en.shadowMap.enabled=!0;en.shadowMap.type=zl;var Bn=new gl,Nn=new zi(62,1,.3,3200),rg=Math.min(8,en.capabilities.getMaxAnisotropy()),ii=new Yl(ed),Xe=new $l;Xe.musicOn=It.music;Xe.voiceOn=It.voice;var fn=new Jl(Bn,rg),yr=new lh(Bn,fn,rg),cn=new Ql(Bn),gr=new eh(Bn),ne=new sh(Bn,fn,gr,Xe,It.shirt,It.pants);ne.props=yr;var Xi=new rh(Nn,fn),un=new Ns(Bn,fn,yr,gr,Xe,It.shirt,It.pants);ne.car=un;var we=new fh(It),Jf={scene:Bn,camera:Nn,renderer:en,world:fn,props:yr,sky:cn,fx:gr,input:ii,audio:Xe,player:ne,cam:Xi,car:un,ui:we,get save(){return It},persist:()=>xr()},So=Jf.missions=new Oh(Jf),id={Low:{scale:.62,shadow:0,bloom:!1,px:95e4},Medium:{scale:.85,shadow:1024,bloom:!1,px:17e5},High:{scale:1,shadow:2048,bloom:!0,px:24e5}},cs="Medium",Un=null,jf=null,ma=0,Hh=0,Qf=2,Kf=0,td=!1,Vh=!1;function og(){let r=window.innerWidth,t=window.innerHeight,e=id[cs],i=Math.min(e.scale,Math.sqrt(e.px/(r*t)));en.setPixelRatio(i),en.setSize(r,t,!1),Un&&(Un.setPixelRatio(i),Un.setSize(r,t)),Nn.aspect=r/t,Nn.updateProjectionMatrix()}function mr(r){cs=r;let t=id[r];if(cn.setShadows(t.shadow),yr.setShadows(t.shadow>0),t.bloom&&!Un){let e=new vi(4,4,{type:Ki,samples:4});Un=new Wl(en,e),Un.addPass(new Xl(Bn,Nn)),jf=new oo(new it(256,256),.3,.55,.92),Un.addPass(jf),Un.addPass(new ql)}ma=0,Hh=0,Qf=1.5,og()}function QM(r){if(Qf>0){Qf-=r;return}if(It.quality!=="Auto"||kn!=="play"||document.hidden||r>.2||(ma+=r,Hh++,ma<3))return;let t=Hh/ma;ma=0,Hh=0,t<27?(Kf=0,cs==="High"?(Vh=!0,mr("Medium")):cs==="Medium"&&mr("Low")):cs==="High"&&t<45?(Vh=!0,mr("Medium")):t>56&&cs==="Medium"&&!td&&!Vh?++Kf>=3&&(td=!0,mr("High")):Kf=0}window.addEventListener("resize",og);mr(It.quality==="Auto"?"Medium":It.quality);var kn="menu",hs=0,ag=0,lg=0,Fh=0,Wh="menu",tg=()=>It.name||"friend",eg={moveX:0,moveY:0,lookX:0,lookY:0,mouseDX:0,mouseDY:0,jump:!1,jumpPressed:!1,sprint:!1,hornPressed:!1,vehiclePressed:!1},tw=new lt(861276),ew=new A,ga=[["Use <b>W A S D</b> or the <b>arrow keys</b> to walk!","Use W, A, S, D, or the arrow keys to walk!"],["Press <b>SPACE</b> to jump!","Press space to jump!"],["Hold <b>SHIFT</b> to run!","Hold shift to run!"],["Your car is parked by the kerb. Walk up to it and press <b>C</b> to drive!","Your car is parked by the kerb. Walk up to it and press C to drive!"]],ig=-1;function iw(r){if(It.tut>=ga.length){we.setHint("");return}ig!==It.tut&&(ig=It.tut,we.setHint(ga[It.tut][0]),Xe.speak(ga[It.tut][1],1.1,1),Fh=0),Fh+=r,[ag>12,!1,lg>1.2||Fh>20,ne.state==="drive"||Fh>40][It.tut]&&hg()}function hg(){It.tut++,Gh=!0,It.tut>=ga.length&&we.setHint("")}function cg(){we.setOptions({music:It.music,voice:It.voice,quality:It.quality==="Auto"?`Auto (${cs})`:It.quality,time:It.time})}function nd(){try{let r=ed.requestPointerLock();r&&r.catch&&r.catch(()=>{})}catch{}}function us(r){kn=r,we.show(r),ii.active=r==="play",r==="pause"&&(ii.releasePointer(),Xe.suspend(),cg(),xr()),r==="select"&&(ii.releasePointer(),Xe.init(),Xe.resume(),we.showSelect(So.list.map(t=>So.card(t)),It.coins)),r==="play"&&(Xe.init(),Xe.resume(),ug.getDelta())}we.onColors=()=>{ne.setColors(It.shirt,It.pants),un.setColors(It.shirt,It.pants),Gh=!0};we.onPlay=()=>{xr(),sd("menu")};function sd(r){Wh=r,us("select")}function nw(){we.showBanner("BRICK CITY",`Welcome, ${tg()}!`,3.5),It.tut>=ga.length&&Xe.speak(`Welcome to Brick City, ${tg()}!`,1.2,1)}we.onAdventures=()=>sd("pause");we.onSelectBack=()=>us(Wh==="pause"?"pause":"menu");we.onFreePlay=()=>{So.stop();let r=Wh==="menu";us("play"),nd(),r?nw():we.showBanner("FREE PLAY","Go anywhere you like!",2.5,"#8fe39f")};we.onPick=r=>{So.start(r)!=="locked"&&(us("play"),nd())};we.onLocked=r=>Xe.speak(r.reason,1.1,1);we.onResume=()=>{us("play"),nd()};we.onReset=()=>{It={...sg,music:It.music,voice:It.voice,quality:It.quality,time:It.time},xr(),location.reload()};we.onOption=r=>{if(r==="optMusic")It.music=!It.music,Xe.setMusic(It.music);else if(r==="optVoice")It.voice=!It.voice,Xe.voiceOn=It.voice;else if(r==="optQuality"){let t=["Auto","Low","Medium","High"];It.quality=t[(t.indexOf(It.quality)+1)%t.length],td=Vh=!1,mr(It.quality==="Auto"?"Medium":It.quality)}else if(r==="optFull")document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});else if(r==="optHome"){rd(),we.onResume();return}else if(r==="optTime"){let t=["Day & Night","Always Day","Always Night"];It.time=t[(t.indexOf(It.time)+1)%t.length]}cg(),xr()};ii.onUnlock=()=>{kn==="play"&&us("pause")};window.addEventListener("blur",()=>{kn==="play"&&us("pause")});window.addEventListener("beforeunload",xr);we.show("menu");var ug=new io;function rd(){ne.state==="drive"&&ne.exitCar(),ne.teleport(fn.spawn),ne.yaw=0,un.reset(),Xi.yaw=Math.PI,Xi.first=!0}function sw(r){let t=ne.state==="drive",e=!t&&(ne.state==="ground"||ne.state==="air")&&un.inReach(ne.pos);r&&t?(ne.exitCar(),Xe.door()):r&&e&&(ne.enterCar(un),Xi.yaw=un.yaw+Math.PI,Xi.pitch=.3,Xi.idle=1,Xe.door()),we.setPrompt(ne.state==="drive"?"":e?"\u{1F511} Press <b>C</b> to drive!":""),we.setDriving(ne.state==="drive")}function rw(r){hs+=r;let t=ne.pos.x,e=ne.pos.z;sw(ii.vehiclePressed),un.update(r,ii),ne.update(r,ii,Xi),ag+=Math.hypot(ne.pos.x-t,ne.pos.z-e),ii.sprint&&ne.state==="ground"&&ne.speed>11&&(lg+=r);for(let i of ne.events)i==="jump"&&It.tut===1&&hg();ne.events.length=0,Xi.update(r,ii,ne,gr.shake),Xe.engine(ne.state==="drive",un.speed,un.turbo),yr.update(r,hs,cn.night),Xe.wind(ne.speed),So.update(r),iw(r),we.update(r,hs,Nn,ne,un),ii.mutePressed&&Xe.setMuted(!Xe.muted),ii.homePressed&&(rd(),gr.pop("BACK TO START!",ew.copy(fn.spawn).setY(fn.spawn.y+2.5),"#7fd4ff",3),Xe.whoosh()),ii.pausePressed&&us("pause"),Gh&&hs%6<r&&xr()}function fg(r){let t=Math.min(r,.041666666666666664);ii.update();let e=kn==="pause"||kn==="select"&&Wh==="pause";if(kn==="play"?(rw(t),QM(r)):e||(hs+=t,Xi.yaw+=t*.22,Xi.idle=0,Xi.pitch=.22,ne.update(t,eg,Xi),ne.events.length=0,Xi.update(t,eg,ne,0),yr.update(t,hs,cn.night)),kn==="select"?(we.selectInput(t,ii.moveX,ii.moveY,ii.jumpPressed),ii.pausePressed&&we.onSelectBack()):kn==="pause"&&ii.pausePressed&&we.onResume(),!e){It.time==="Always Day"?cn.tod=.2:It.time==="Always Night"&&(cn.tod=.75),cn.update(t,ne.pos,Nn,hs);for(let[i,n]of fn.nightMats)i.emissiveIntensity=cn.night*n;ne.setNight(cn.night),fn.waterMat.color.set(3117014).lerp(tw,cn.night),fn.waterMat.normalMap.offset.set(hs*.004,hs*.0025),gr.update(t,Nn,en.domElement.height)}id[cs].bloom&&Un?(jf.strength=.22+cn.night*.5,Un.render()):en.render(Bn,Nn),ii.endFrame()}function dg(){requestAnimationFrame(dg),!window.__freeze&&fg(ug.getDelta())}dg();window.__game={scene:Bn,camera:Nn,renderer:en,world:fn,player:ne,cam:Xi,sky:cn,fx:gr,input:ii,audio:Xe,props:yr,car:un,ui:we,save:It,missions:So,g:Jf,setMode:us,openSelect:sd,applyQuality:mr,goHome:rd,get mode(){return kn},get quality(){return cs},step(r=1,t=1/60){for(let e=0;e<r;e++)fg(t)}}});ow();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
