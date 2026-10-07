import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V as S,W as C,X as w,Y as T,Z as E,_ as D,a as O,at as k,b as A,c as j,ct as M,dt as N,et as P,f as ee,g as F,h as I,i as te,it as L,j as ne,k as R,l as z,lt as B,m as re,n as ie,nt as ae,o as oe,ot as se,p as ce,q as le,r as ue,rt as de,s as V,st as fe,t as pe,tt as me,ut as H,v as he,w as ge,x as U,y as _e,z as W}from"./Dragon-7yeHsMKC.js";var ve={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},ye=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},be=new c(-1,1,1,-1,0,1),xe=new class extends D{constructor(){super(),this.setAttribute(`position`,new a([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new a([0,2,0,0,2,0],2))}},Se=class{constructor(e){this._mesh=new W(xe,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,be)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Ce=class extends ye{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fe.clone(e.uniforms),this.material=new _({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Se(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},we=class extends ye{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Te=class extends ye{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ee=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new M);this._width=n.width,this._height=n.height,t=new N(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:R}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ce(ve),this.copyPass.material.blending=0,this.timer=new L}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}we!==void 0&&(r instanceof we?n=!0:r instanceof Te&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new M);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},De=class extends ye{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Oe={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},ke=class e extends ye{constructor(e,t=1,r,i){super(),this.strength=t,this.radius=r,this.threshold=i,this.resolution=e===void 0?new M(256,256):new M(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new N(a,o,{type:R,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new N(a,o,{type:R,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new N(a,o,{type:R,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),a=Math.round(a/2),o=Math.round(o/2)}let s=Oe;this.highPassUniforms=fe.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new M(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fe.clone(ve.uniforms),this.blendMaterial=new _({uniforms:this.copyUniforms,vertexShader:ve.vertexShader,fragmentShader:ve.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new n,this._fsQuad=new Se(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new M(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new _({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new M(.5,.5)},direction:{value:new M(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new _({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ke.BlurDirectionX=new M(1,0),ke.BlurDirectionY=new M(0,1);var Ae=[{cap:1,px:220,size:1,orbs:14,shards:300},{cap:.65,px:190,size:.95,orbs:12,shards:200},{cap:.4,px:150,size:.82,orbs:10,shards:120}],je={aura:900,breath:300,fire:1200},Me=14,Ne=12,Pe=16,Fe=-1e6,Ie=new B(0,1,0),Le={},G=e=>e>0?e<1?e:1:0;function Re(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ze(e=128){let t=Re(97),n=e=>{let n=new Float32Array(e*e);for(let e=0;e<n.length;e++)n[e]=t();return n},i=(e,t,n,r)=>{let i=n*t,a=r*t,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s;c=c*c*(3-2*c),l=l*l*(3-2*l);let u=(o%t+t)%t,d=(s%t+t)%t,f=(u+1)%t,p=(d+1)%t,m=e[d*t+u],h=e[d*t+f],g=e[p*t+u],_=e[p*t+f];return m+(h-m)*c+(g-m)*l+(m-h-g+_)*c*l},a=(e,t,n)=>{let r=G((n-e)/(t-e));return r*r*(3-2*r)},o=n(5),s=n(11),c=n(23),u=new Uint8ClampedArray(e*e*4);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=(t*e+n)*4;u[r+3]=255;let l=(n+.5)/e*2-1,d=(t+.5)/e*2-1,f=l*l+d*d;if(f>=1)continue;let p=(n+.5)/e,m=(t+.5)/e,h=.55*i(o,5,p,m)+.3*i(s,11,p,m)+.15*i(c,23,p,m),g=(1-f)*(1-f);u[r]=255*G(g*(.25+1.1*a(.2,.85,h))),u[r+1]=255*Math.exp(-f*5)*(1-f),u[r+2]=255*G(g**.75*(.4+.8*a(.15,.9,h)))}let d;if(typeof document<`u`){let t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`),r=n.createImageData(e,e);r.data.set(u),n.putImageData(r,0,0),d=new he(t)}else d=new r(new Uint8Array(u.buffer),e,e),d.magFilter=l,d.minFilter=f,d.generateMipmaps=!0,d.needsUpdate=!0;return d.wrapS=d.wrapT=A,d}var Be=class{constructor(e,t,n,r,i=!1){this.cap=e,this.stride=t,this.array=new Float32Array(e*t);for(let i=0;i<e;i++)this.array[i*t+n]=Fe,this.array[i*t+r]=1;this.buffer=i?new ne(this.array,t):new m(this.array,t),this.buffer.setUsage(b),this.cursor=0,this.start=0,this.count=0,this.alive=0,this._ra={start:0,count:0},this._rb={start:0,count:0}}next(){let e=this.cursor;return this.cursor=e+1===this.cap?0:e+1,this.count===0&&(this.start=e),this.count<this.cap&&this.count++,e*this.stride}flush(){let e=this.count;if(!e)return;this.count=0;let t=this.buffer.updateRanges,n=this.stride,r=this._ra;if(t.length||e>=this.cap)t.length=0,r.start=0,r.count=this.array.length,t.push(r);else{let i=this.start+e;r.start=this.start*n,r.count=(Math.min(i,this.cap)-this.start)*n,t.push(r),i>this.cap&&(this._rb.start=0,this._rb.count=(i-this.cap)*n,t.push(this._rb))}this.buffer.needsUpdate=!0}};function Ve(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=e.next(),m=e.array;m[p]=t,m[p+1]=n,m[p+2]=r,m[p+3]=i,m[p+4]=a,m[p+5]=o,m[p+6]=s,m[p+7]=c,m[p+8]=l,m[p+9]=u,m[p+10]=d,m[p+11]=f,s+c>e.alive&&(e.alive=s+c)}var He=`
  uniform float uTime;
  uniform float uKill;
  uniform float uViewH;
  uniform float uMaxPx;
  uniform float uDrag;
  uniform vec3 uAcc;
  uniform float uGain;
  uniform vec2 uNear;
  attribute vec4 aVel;
  attribute vec4 aPar;
  attribute float aAlpha;
  varying vec4 vCol;
  varying vec2 vRot;
`,Ue=`
  float age = uTime - aVel.w;
  float t = age / aPar.x;
  vCol = vec4(0.0);
  vRot = vec2(1.0, 0.0);
  if (aVel.w < uKill || t < 0.0 || t >= 1.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
`,We=`
  ${He}
  uniform float uTurb;
  uniform vec3 uColor;
  uniform float uOcc;
  void main() {
    ${Ue}
    float seed = aPar.w;
    vec3 p = position + aVel.xyz * ((1.0 - exp(-uDrag * age)) / uDrag) + 0.5 * uAcc * age * age;
    p += uTurb * age * vec3(sin(age * 1.9 + seed * 37.0), 0.6 * sin(age * 1.4 + seed * 19.0), cos(age * 1.6 + seed * 27.0));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = mix(aPar.y, aPar.z, 1.0 - (1.0 - t) * (1.0 - t));
    float px = size * uViewH * projectionMatrix[1][1] * 0.5 / max(-mv.z, 0.01);
    float env = smoothstep(0.0, 0.14, t) * (1.0 - smoothstep(0.35, 1.0, t));
    float a = aAlpha * uGain * env * smoothstep(uNear.x, uNear.y, -mv.z) * smoothstep(0.75, 2.5, px);
    gl_PointSize = a > 0.0008 ? min(px, uMaxPx * MAXK) : 0.0;
    float ang = seed * 6.2832 + age * (seed - 0.5) * 1.3;
    vRot = vec2(cos(ang), sin(ang));
    vCol = vec4(uColor * a, a * uOcc);
  }
`,Ge=`
  uniform sampler2D uMap;
  uniform vec4 uChan;
  varying vec4 vCol;
  varying vec2 vRot;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    c = vec2(c.x * vRot.x - c.y * vRot.y, c.x * vRot.y + c.y * vRot.x) + 0.5;
    gl_FragColor = vCol * dot(texture2D(uMap, c), uChan);
  }
`,Ke=`
  ${He}
  varying float vE;
  void main() {
    vE = 0.0;
    ${Ue}
    float ember = step(1.5, aPar.w);
    float seed = fract(aPar.w);
    float drag = uDrag * (1.0 - 0.7 * ember);
    vec3 p = position + aVel.xyz * ((1.0 - exp(-drag * age)) / drag) + 0.5 * uAcc * (1.0 + ember) * age * age;
    p += age * (0.45 + 0.9 * ember) * vec3(sin(age * 8.0 + seed * 41.0), sin(age * 6.5 + seed * 23.0), cos(age * 7.3 + seed * 31.0));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = ember > 0.5 ? aPar.y : mix(aPar.y, aPar.z, pow(t, 0.55));
    float px = size * uViewH * projectionMatrix[1][1] * 0.5 / max(-mv.z, 0.01);

    // flame ramp (kept moderate: the stream overlaps itself a lot, bloom does the rest)
    vec3 c = mix(vec3(3.0, 1.9, 0.6), vec3(2.4, 0.75, 0.1), smoothstep(0.0, 0.12, t));
    c = mix(c, vec3(1.3, 0.22, 0.02), smoothstep(0.1, 0.34, t));
    c = mix(c, vec3(0.55, 0.08, 0.02), smoothstep(0.3, 0.6, t));
    c = mix(c, vec3(0.03, 0.022, 0.02), smoothstep(0.55, 0.85, t));
    float env = smoothstep(0.0, 0.04, t) * (1.0 - smoothstep(0.6, 1.0, t));
    float occ = smoothstep(0.5, 0.85, t) * 0.4;
    vec3 ce = mix(vec3(5.0, 2.6, 0.8), vec3(1.6, 0.35, 0.05), t) * (0.65 + 0.35 * sin(uTime * 30.0 + seed * 60.0));
    c = mix(c, ce * 2.2, ember);
    env = mix(env, smoothstep(0.0, 0.05, t) * (1.0 - t), ember);
    occ *= 1.0 - ember;

    // a stream aimed at (or away from) the camera stacks far more sprites per pixel: dim it so it can't white out
    float head = abs(dot(normalize(mat3(modelViewMatrix) * aVel.xyz + 1e-5), normalize(mv.xyz + 1e-5)));
    head *= head;
    float vis = aAlpha * env * smoothstep(uNear.x, uNear.y, -mv.z) * smoothstep(0.5, 2.0, px) * (1.0 - 0.6 * head * head);
    gl_PointSize = vis > 0.0008 ? min(px, uMaxPx * MAXK) : 0.0;
    float ang = seed * 6.2832 + age * (seed - 0.5) * 3.0;
    vRot = vec2(cos(ang), sin(ang));
    vE = ember;
    vCol = vec4(c * vis * uGain, vis * occ);
  }
`,qe=`
  uniform sampler2D uMap;
  varying vec4 vCol;
  varying vec2 vRot;
  varying float vE;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    c = vec2(c.x * vRot.x - c.y * vRot.y, c.x * vRot.y + c.y * vRot.x) + 0.5;
    vec4 s = texture2D(uMap, c);
    gl_FragColor = vCol * mix(s.b, s.g, vE);
  }
`,Je=`
  uniform float uTime;
  uniform float uViewH;
  uniform float uMaxPx;
  uniform float uGain;
  attribute float aSeed;
  varying float vA;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float px = (0.5 + 0.35 * fract(aSeed * 7.31)) * uViewH * projectionMatrix[1][1] * 0.5 / max(-mv.z, 0.01);
    float flick = 0.7 + 0.3 * sin(uTime * (1.7 + aSeed * 2.3) + aSeed * 40.0);
    vA = uGain * flick * smoothstep(0.5, 2.0, -mv.z) * smoothstep(1.0, 3.0, px);
    gl_PointSize = vA > 0.001 ? min(px, uMaxPx * 0.45) : 0.0;
  }
`,Ye=`
  uniform vec3 uColor;
  varying float vA;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d2 = dot(c, c) * 4.0;
    float halo = max(1.0 - d2, 0.0);
    halo *= halo * halo;
    float core = exp(-d2 * 28.0);
    gl_FragColor = vec4((uColor * (halo * 0.55 + core * 3.0) + core * 1.2) * vA, 0.0);
  }
`,Xe=`
  uniform float uTime;
  uniform float uKill;
  uniform float uGrav;
  attribute vec3 aBary;
  attribute vec4 aOrg;
  attribute vec4 aVel;
  attribute vec4 aSpin;
  attribute vec4 aShape;
  varying vec3 vBary;
  varying vec3 vN;
  varying vec3 vV;
  varying float vA;
  vec3 rotAxis(vec3 v, vec3 k, float a) {
    float c = cos(a);
    float s = sin(a);
    return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
  }
  void main() {
    float age = uTime - aOrg.w;
    vBary = aBary;
    vN = vec3(0.0, 0.0, 1.0);
    vV = vec3(0.0, 0.0, 1.0);
    vA = 0.0;
    if (aOrg.w < uKill || age < 0.0 || age > aShape.w) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    vec3 lp = position;
    lp.x += lp.y * (aShape.z - 0.5) * 0.9;
    lp.xy *= aShape.xy;
    lp *= aVel.w;
    float ang = aSpin.w * age + aShape.z * 6.2832;
    lp = rotAxis(lp, aSpin.xyz, ang);
    vN = rotAxis(vec3(0.0, 0.0, 1.0), aSpin.xyz, ang);
    vec3 wp = aOrg.xyz + aVel.xyz * ((1.0 - exp(-0.4 * age)) / 0.4) + vec3(0.0, -0.5 * uGrav * age * age, 0.0) + lp;
    wp = (modelMatrix * vec4(wp, 1.0)).xyz;
    vV = cameraPosition - wp;
    vA = smoothstep(0.0, 0.04, age) * (1.0 - smoothstep(aShape.w * 0.45, aShape.w, age));
    gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  }
`,Ze=`
  uniform vec3 uLight;
  uniform float uGain;
  varying vec3 vBary;
  varying vec3 vN;
  varying vec3 vV;
  varying float vA;
  void main() {
    vec3 v = normalize(vV);
    vec3 n = normalize(vN);
    float ndv = dot(n, v);
    n *= ndv < 0.0 ? -1.0 : 1.0;
    float fres = pow(1.0 - abs(ndv), 3.0);
    float e = min(min(vBary.x, vBary.y), vBary.z);
    float edge = 1.0 - smoothstep(0.0, fwidth(e) * 1.6 + 0.015, e);
    float glint = pow(max(dot(reflect(-v, n), uLight), 0.0), 24.0);
    vec3 col = vec3(0.62, 0.84, 1.0) * (0.05 + fres * 0.8 + edge * 1.6) + vec3(0.9, 0.96, 1.0) * glint * 3.0;
    gl_FragColor = vec4(col * vA * uGain, 1.0);
  }
`;function Qe(e,t,n,r,i){return new _({uniforms:{...e,...t},defines:{MAXK:i.toFixed(2)},vertexShader:n,fragmentShader:r,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205})}function $e(e,t,n){let r=new D;r.setAttribute(`position`,new g(e.buffer,3,0)),r.setAttribute(`aVel`,new g(e.buffer,4,3)),r.setAttribute(`aPar`,new g(e.buffer,4,7)),r.setAttribute(`aAlpha`,new g(e.buffer,1,11));let i=new d(r,t);return i.frustumCulled=!1,i.renderOrder=n,i.visible=!1,i}var et=class{constructor({tier:e=0}={}){this.group=new h,this.group.name=`ParticleFX`,this.tier=Math.max(0,Math.min(Ae.length-1,e|0)),this.T=Ae[this.tier],this._ringScale=this.T.cap,this.clock=0,this.pixelRatio=1,this.sprite=ze();let t=typeof window<`u`?window.innerHeight*Math.min(window.devicePixelRatio||1,2):900;this.uniforms={uTime:{value:0},uKill:{value:-1e5},uViewH:{value:t},uMaxPx:{value:this.T.px}};let n=this.uniforms,r=e=>Math.max(32,Math.round(e*this.T.cap));this.auraRing=new Be(r(je.aura),Ne,6,7),this.auraColor=new U(.74,.86,1),this.auraMat=Qe(n,{uMap:{value:this.sprite},uChan:{value:new H(1,0,0,0)},uDrag:{value:1.4},uAcc:{value:new B(0,.3,0)},uTurb:{value:.22},uGain:{value:1},uColor:{value:this.auraColor.clone()},uOcc:{value:.85},uNear:{value:new M(.8,3.2)}},We,Ge,.8),this.aura=$e(this.auraRing,this.auraMat,3),this.breathRing=new Be(r(je.breath),Ne,6,7),this.breathMat=Qe(n,{uMap:{value:this.sprite},uChan:{value:new H(1,0,0,0)},uDrag:{value:2.4},uAcc:{value:new B(0,.25,0)},uTurb:{value:.32},uGain:{value:1},uColor:{value:new U(.82,.9,1)},uOcc:{value:1},uNear:{value:new M(.6,2.4)}},We,Ge,.85),this.breath=$e(this.breathRing,this.breathMat,4),this.fireRing=new Be(r(je.fire),Ne,6,7),this.fireMat=Qe(n,{uMap:{value:this.sprite},uDrag:{value:1.2},uAcc:{value:new B(0,4,0)},uGain:{value:.3},uNear:{value:new M(1,4)}},Ke,qe,.85),this.fire=$e(this.fireRing,this.fireMat,5);let i=Re(41);this.orbPos=new Float32Array(42);let a=new Float32Array(Me);this.orbData=[];for(let e=0;e<Me;e++)a[e]=i(),this.orbData.push({u:.03+e/Me*.47+i()*.03,ph:i()*Math.PI*2,w:(.45+i()*.6)*(i()<.5?-1:1),r:.7+i()*.9,lag:5+i()*4});let o=new D;this.orbAttr=new F(this.orbPos,3).setUsage(b),o.setAttribute(`position`,this.orbAttr),o.setAttribute(`aSeed`,new F(a,1)),o.setDrawRange(0,this.T.orbs),this.orbMat=new _({uniforms:{uTime:n.uTime,uViewH:n.uViewH,uMaxPx:n.uMaxPx,uGain:{value:0},uColor:{value:new U(.16,.55,1)}},vertexShader:Je,fragmentShader:Ye,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}),this.orbs=new d(o,this.orbMat),this.orbs.frustumCulled=!1,this.orbs.renderOrder=6,this.orbs.visible=!1,this._orbGain=0,this._orbSnap=!0,this.shardRing=new Be(this.T.shards,Pe,3,15,!0);let s=new D;s.setAttribute(`position`,new F(new Float32Array([-.5,-.35,0,.55,-.2,0,0,.6,0]),3)),s.setAttribute(`aBary`,new F(new Float32Array([1,0,0,0,1,0,0,0,1]),3));let c=this.shardRing.buffer;s.setAttribute(`aOrg`,new g(c,4,0)),s.setAttribute(`aVel`,new g(c,4,4)),s.setAttribute(`aSpin`,new g(c,4,8)),s.setAttribute(`aShape`,new g(c,4,12)),this.shardMat=new _({uniforms:{uTime:n.uTime,uKill:n.uKill,uGrav:{value:9},uGain:{value:1},uLight:{value:new B(.35,.8,.5).normalize()}},vertexShader:Xe,fragmentShader:Ze,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:2}),this.shards=new p(s,this.shardMat,this.shardRing.cap),this.shards.frustumCulled=!1,this.shards.renderOrder=7,this.shards.visible=!1,this.group.add(this.aura,this.breath,this.fire,this.orbs,this.shards),this.materials=[this.auraMat,this.breathMat,this.fireMat,this.orbMat,this.shardMat],this._rings=[this.auraRing,this.breathRing,this.fireRing,this.shardRing],this._ringObjs=[this.aura,this.breath,this.fire,this.shards],this._head=new B,this._prevHead=new B,this._headF=new B(0,0,1),this._headVel=new B,this._mouth=new B,this._mouthPrev=new B,this._mouthDir=new B(0,0,1),this._nosL=new B,this._nosR=new B,this._nosMid=new B,this._side=new B(1,0,0),this._hup=new B(0,1,0),this._bt=new B,this._bn=new B,this._bb=new B,this._v=new B,this._c1=new B,this._c2=new B,this._warm=new U(1,.72,.5),this._prev=new Float32Array,this._prevOk=!1,this._headOk=!1,this._prox=0,this._auraAcc=0,this._fireAcc=0,this._emberAcc=0,this._wispAcc=0,this._puffLeft=0,this._puffRate=0,this._puffStr=0}setPixelRatio(e){this.pixelRatio=e>0?e:1,this.uniforms.uMaxPx.value=this.T.px*this.pixelRatio}setViewportHeight(e){e>0&&(this.uniforms.uViewH.value=e)}setTier(e){this.tier=Math.max(0,Math.min(Ae.length-1,e|0)),this.T=Ae[this.tier],this.uniforms.uMaxPx.value=this.T.px*this.pixelRatio,this.orbs.geometry.setDrawRange(0,this.T.orbs)}puff(e=1){let t=Math.max(0,Math.min(3,e));if(!t)return;let n=Math.round((30+Math.random()*15)*Math.min(t,2.5)*Math.min(this.T.cap,this._ringScale));this._puffLeft=Math.min(this._puffLeft+n,Math.floor(this.breathRing.cap*.45)),this._puffRate=this._puffLeft/.3,this._puffStr=Math.max(this._puffStr,t)}burstShards(e,t,{count:n=220,speed:r=14,spread:i=.9,size:a=1}={}){let o=this.shardRing,s=Math.min(o.cap,Math.round(n*Math.min(this.T.cap,this._ringScale)));if(s<=0||!e)return;let c=this._c1;t?c.copy(t):c.set(0,0,1),c.lengthSq()<1e-8&&c.set(0,0,1),c.normalize();let l=this._c2.crossVectors(c,Math.abs(c.y)<.9?Ie:this._v.set(1,0,0)).normalize(),u=this._v.crossVectors(l,c),d=Math.cos(Math.min(Math.PI*.95,Math.max(.01,i))),f=2*a,p=o.array,m=this.clock;for(let t=0;t<s;t++){let t=1-Math.random()*(1-d),n=Math.sqrt(Math.max(0,1-t*t)),i=Math.random()*Math.PI*2,s=Math.cos(i)*n,h=Math.sin(i)*n,g=c.x*t+l.x*s+u.x*h,_=c.y*t+l.y*s+u.y*h,v=c.z*t+l.z*s+u.z*h,y=Math.sqrt(Math.random())*f,b=Math.random()*Math.PI*2,x=(l.x*Math.cos(b)+u.x*Math.sin(b))*y,S=(l.y*Math.cos(b)+u.y*Math.sin(b))*y,C=(l.z*Math.cos(b)+u.z*Math.sin(b))*y,w=r*(.35+.65*Math.random()),T=Math.random()*2-1,E=Math.random()*2-1,D=Math.random()*2-1,O=Math.hypot(T,E,D)||1;T/=O,E/=O,D/=O;let k=1.1+Math.random()*.5,A=o.next();p[A]=e.x+x,p[A+1]=e.y+S,p[A+2]=e.z+C,p[A+3]=m,p[A+4]=g*w+x*1.2,p[A+5]=_*w+S*1.2,p[A+6]=v*w+C*1.2,p[A+7]=a*(.12+Math.random()**2*.55),p[A+8]=T,p[A+9]=E,p[A+10]=D,p[A+11]=(3+Math.random()*11)*(Math.random()<.5?-1:1),p[A+12]=.5+Math.random()*.8,p[A+13]=.6+Math.random()*1.6,p[A+14]=Math.random(),p[A+15]=k,m+k>o.alive&&(o.alive=m+k)}o.flush(),this.shards.visible=!0}clear(){this.uniforms.uKill.value=this.clock;for(let e of this._rings)e.alive=0;for(let e of this._ringObjs)e.visible=!1;this._puffLeft=0,this._puffStr=0,this._auraAcc=this._fireAcc=this._emberAcc=this._wispAcc=0,this._prevOk=!1,this._headOk=!1,this._orbSnap=!0}update(e,t,n=Le){n||=Le,e=e>0?Math.min(e,.1):0,this.clock+=e;let r=this.clock;this.uniforms.uTime.value=r;let i=r-Math.max(r-e,this.uniforms.uKill.value),a=e>1e-5?1/e:0,o=n.dragon,s=!!(o&&o.P&&o.P.length>3),c=G(n.aura||0),l=G(n.proximity||0),u=s?G(n.fire||0):0,d=Math.min(this.T.cap,this._ringScale);if(this._prox+=(l-this._prox)*(1-Math.exp(-e*4)),s){this._sampleHead(o,e,a),this._auraAcc+=c*(40+100*l)*d*e;let t=Math.floor(this._auraAcc);this._auraAcc-=t,t>0&&this._spawnAura(Math.min(t,14),o,i,a,l),this._puffLeft>0&&(t=Math.min(this._puffLeft,Math.max(1,Math.ceil(this._puffRate*e))),this._puffLeft-=t,this._spawnBreath(t,i,this._puffStr,!1),this._puffLeft<=0&&(this._puffStr=0));let r=G(n.breath||0);if(this._wispAcc+=r*14*d*e,t=Math.floor(this._wispAcc),this._wispAcc-=t,t>0&&this._spawnBreath(Math.min(t,4),i,.6+.6*this._prox,!0),u>0){this._fireAcc+=450*u*d*e,this._emberAcc+=36*u*d*e;let t=Math.floor(this._fireAcc),n=Math.floor(this._emberAcc);this._fireAcc-=t,this._emberAcc-=n,t+n>0&&this._spawnFire(Math.min(t,40),Math.min(n,4),i,u)}else this._fireAcc=this._emberAcc=0;this._storeSpine(o.P)}else this._headOk=!1,this._prevOk=!1,this._puffLeft=0,this._puffStr=0;let f=this._prox;this.auraMat.uniforms.uGain.value=1+.7*f,this.breathMat.uniforms.uGain.value=1+.3*f,this.auraMat.uniforms.uColor.value.copy(this.auraColor).lerp(this._warm,u*.35),this._updateOrbs(e,r,s?o:null,s?n.orbs??1:0);let p=this._rings,m=this._ringObjs;for(let e=0;e<p.length;e++)p[e].flush(),m[e].visible=p[e].alive>r}_sampleHead(e,t,n){let r=e.P,i=e.headPos||r[0],a=this._headF;if(e.headForward?a.copy(e.headForward):a.subVectors(r[0],r[2]),a.lengthSq()<1e-10&&a.set(0,0,1),a.normalize(),this._head.copy(i),this._headOk&&n>0){let e=this._v.subVectors(i,this._prevHead).multiplyScalar(n);e.lengthSq()>3600&&e.set(0,0,0),this._headVel.lerp(e,1-Math.exp(-t*14))}else this._headVel.set(0,0,0);this._prevHead.copy(i);let o=this._side.crossVectors(a,Ie);o.lengthSq()<1e-6&&o.set(1,0,0),o.normalize();let s=this._hup.crossVectors(o,a).normalize();this._mouthPrev.copy(this._mouth),typeof e.getMouth==`function`?(e.getMouth(this._mouth,this._mouthDir),this._mouthDir.lengthSq()<1e-10&&this._mouthDir.copy(a),this._mouthDir.normalize()):(this._mouth.copy(i).addScaledVector(a,2.2).addScaledVector(s,-.2),this._mouthDir.copy(a)),this._headOk||this._mouthPrev.copy(this._mouth),typeof e.getNostrils==`function`?e.getNostrils(this._nosL,this._nosR):(this._nosL.copy(i).addScaledVector(a,1.77).addScaledVector(s,.58).addScaledVector(o,-.33),this._nosR.copy(i).addScaledVector(a,1.77).addScaledVector(s,.58).addScaledVector(o,.33)),this._nosMid.addVectors(this._nosL,this._nosR).multiplyScalar(.5),this._headOk=!0}_storeSpine(e){let t=e.length;this._prev.length!==t*3&&(this._prev=new Float32Array(t*3));let n=this._prev;for(let r=0;r<t;r++){let t=e[r];n[r*3]=t.x,n[r*3+1]=t.y,n[r*3+2]=t.z}this._prevOk=!0}_spawnAura(e,t,n,r,i){let a=this.auraRing,o=t.P,s=o.length,c=t.radius,l=this._prev,u=this._prevOk&&l.length===s*3&&r>0,d=Math.max(2,Math.floor((s-2)*.85)),f=.12+.18*i,p=this._headVel,m=this._head,h=this.T.size,g=this.clock;for(let t=0;t<e;t++){let e=Math.random()*n,t,i,s,_=0,v=0,y=0,b,x=Math.random()*2-1,S=Math.random()*2-1,C=Math.random()*2-1;if(Math.random()<f)t=m.x,i=m.y,s=m.z,_=p.x,v=p.y,y=p.z,b=.9+Math.random()*.5;else{let e=1+Math.floor(Math.random()**1.6*d),n=o[e],a=o[e-1],f=o[e+1],p=f.x-a.x,m=f.y-a.y,h=f.z-a.z,g=Math.hypot(p,m,h)||1;p/=g,m/=g,h/=g;let w=x*p+S*m+C*h;if(x-=p*w,S-=m*w,C-=h*w,t=n.x,i=n.y,s=n.z,u){let t=e*3;_=(n.x-l[t])*r,v=(n.y-l[t+1])*r,y=(n.z-l[t+2])*r,_*_+v*v+y*y>3600&&(_=v=y=0)}b=(c?c[e]:.5)*(1+Math.random()*.3)}let w=Math.hypot(x,S,C);w<1e-4&&(x=0,S=1,C=0,w=1),x/=w,S/=w,C/=w;let T=.12+Math.random()*.25;Ve(a,t+x*b-_*e,i+S*b-v*e,s+C*b-y*e,_*.55+x*T,v*.55+S*T+.1,y*.55+C*T,g-e,1.6+Math.random()*1.6,.7*h*(.8+Math.random()*.4),2.2*h*(.8+Math.random()*.4),Math.random(),.05+Math.random()*.07)}}_spawnBreath(e,t,n,r){let i=this.breathRing,a=this._headF,o=this._headVel,s=this._nosMid,c=this.T.size,l=this.clock,u=Math.max(.3,n),d=(r?.6:1)*(1+.4*Math.max(0,u-1)),f=r?.7:1+.35*Math.max(0,u-1),p=r?.1:.25*Math.min(1.15,Math.max(.6,u));for(let n=0;n<2;n++){let r=n?this._nosR:this._nosL,u=r.x-s.x,m=r.y-s.y,h=r.z-s.z,g=Math.hypot(u,m,h);g>1e-4&&(u/=g,m/=g,h/=g);for(let n=0;n<e;n++){let e=Math.random()*t,n=(Math.random()-.5)*.9,s=(Math.random()-.5)*.9,g=(Math.random()-.5)*.9;Ve(i,r.x-o.x*e+n*.08,r.y-o.y*e+s*.08,r.z-o.z*e+g*.08,(a.x*1.8+u*.3+n)*d+o.x*.75,(a.y*1.8-.6+m*.3+s)*d+o.y*.75,(a.z*1.8+h*.3+g)*d+o.z*.75,l-e,1.4+Math.random()*.6,.25*c*f*(.8+Math.random()*.4),1.6*c*f*(.75+Math.random()*.5),Math.random(),p*(.7+Math.random()*.4))}}}_spawnFire(e,t,n,r){let i=this.fireRing,a=this._mouth,o=this._mouthPrev,s=this._mouthDir,c=this._headVel,l=this._c1.crossVectors(s,Ie);l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize();let u=this._c2.crossVectors(l,s).normalize(),d=this.T.size,f=.75+.25*r,p=this.clock;for(let m=0,h=e+t;m<h;m++){let t=m>=e,h=Math.random(),g=h*n,_=Math.sqrt(Math.random())*.176*(t?2.2:1),v=Math.random()*Math.PI*2,y=Math.cos(v)*_,b=Math.sin(v)*_,x=s.x+l.x*y+u.x*b,S=s.y+l.y*y+u.y*b,C=s.z+l.z*y+u.z*b,w=Math.hypot(x,S,C)||1;x/=w,S/=w,C/=w;let T=(12+Math.random()*5)*f*(t?.55+Math.random()*.35:1),E=Math.random();Ve(i,a.x+(o.x-a.x)*h,a.y+(o.y-a.y)*h,a.z+(o.z-a.z)*h,x*T+c.x*.8,S*T+c.y*.8,C*T+c.z*.8,p-g,t?.9+E*.8:.4+E*.35,t?(.07+E*.08)*d:.3*d*(.8+Math.random()*.4),t?0:2.6*d*(.75+Math.random()*.4),t?2+Math.random():Math.random(),t?1:(.55+.45*r)*(.8+Math.random()*.4))}}_basis(e,t){let n=e.P,r=this._bt.subVectors(n[t+1],n[t-1]),i=r.length();if(i<1e-6?r.set(0,0,-1):r.multiplyScalar(1/i),e.Nm&&e.B&&e.Nm[t]&&e.B[t])this._bn.copy(e.Nm[t]),this._bb.copy(e.B[t]);else{let e=this._bb.crossVectors(r,Ie);e.lengthSq()<1e-6&&e.set(1,0,0),e.normalize(),this._bn.crossVectors(e,r).normalize()}}_updateOrbs(e,t,n,r){if(this._orbGain+=(G(r)-this._orbGain)*(1-Math.exp(-e*2.5)),this.orbMat.uniforms.uGain.value=this._orbGain,this.orbs.visible=this._orbGain>.003,!n){this._orbSnap=!0;return}let i=n.P,a=i.length,o=n.radius,s=this.orbPos,c=this.T.orbs,l=this._orbSnap;for(let r=0;r<c;r++){let c=this.orbData[r],u=c.u+.05*Math.sin(t*.21+c.ph),d=Math.max(1,Math.min(a-2,Math.round(u*(a-1))));this._basis(n,d);let f=this._bn,p=this._bb,m=this._bt,h=i[d],g=c.ph+t*c.w,_=Math.cos(g),v=Math.sin(g),y=(o?o[d]:.5)*1.6+c.r+.3*Math.sin(t*.7+c.ph*3),b=.5*Math.sin(t*.37+c.ph*2),x=h.x+(f.x*_+p.x*v)*y+m.x*b,S=h.y+(f.y*_+p.y*v)*y+m.y*b,C=h.z+(f.z*_+p.z*v)*y+m.z*b,w=r*3;if(l)s[w]=x,s[w+1]=S,s[w+2]=C;else{let t=1-Math.exp(-e*c.lag);s[w]+=(x-s[w])*t,s[w+1]+=(S-s[w+1])*t,s[w+2]+=(C-s[w+2])*t}}this._orbSnap=!1,this.orbAttr.needsUpdate=!0}dispose(){for(let e of[this.aura,this.breath,this.fire,this.orbs,this.shards])e.geometry.dispose();this.shards.dispose();for(let e of this.materials)e.dispose();this.sprite.dispose()}},tt=`
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
float fbm(vec3 p) {
  float f = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    f += a * snoise(p);
    p = p * 2.03 + vec3(1.7, 9.2, 3.1);
    a *= 0.5;
  }
  return f;
}
float fbm3(vec3 p) {
  float f = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    f += a * snoise(p);
    p = p * 2.07 + vec3(1.7, 9.2, 3.1);
    a *= 0.5;
  }
  return f;
}
`,nt={uTime:{value:0},uFlash:{value:0},uFlashX:{value:.5},uCalm:{value:0}};function rt(e,t=512){let n=new N(t,t,{depthBuffer:!1});n.texture.wrapS=n.texture.wrapT=T;let r=new E,i=new c(-1,1,1,-1,0,1);r.add(new W(new s(2,2),new _({depthTest:!1,vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
          varying vec2 vUv;
          ${tt}
          // seamless tiling: blend four shifted copies
          float sfbm(vec2 uv, float f, float z) {
            float a = fbm(vec3(uv * f, z));
            float b = fbm(vec3((uv - vec2(1.0, 0.0)) * f, z));
            float c = fbm(vec3((uv - vec2(0.0, 1.0)) * f, z));
            float d = fbm(vec3((uv - vec2(1.0, 1.0)) * f, z));
            return mix(mix(a, b, uv.x), mix(c, d, uv.x), uv.y);
          }
          void main() {
            float a = sfbm(vUv, 3.0, 0.0) + 0.5 * sfbm(vUv, 7.0, 3.0);
            float b = sfbm(vUv, 4.0, 7.0) + 0.5 * sfbm(vUv, 9.0, 11.0);
            float c = sfbm(vUv, 14.0, 19.0);
            gl_FragColor = vec4(a * 0.6 + 0.5, b * 0.6 + 0.5, c * 0.7 + 0.5, 1.0);
          }`})));let a=e.getRenderTarget();return e.setRenderTarget(n),e.render(r,i),e.setRenderTarget(a),n.texture}var it=`
  uniform sampler2D uNoise; uniform float uTime; uniform float uFlash; uniform float uFlashX; uniform float uCalm;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    float h = uv.y; // 0 = horizon → 1 = top
    vec3 col = mix(vec3(0.07, 0.115, 0.2), vec3(0.012, 0.024, 0.05), smoothstep(0.0, 0.9, h));
    // two drifting cloud layers from the baked noise
    float n1 = texture2D(uNoise, uv * vec2(1.6, 0.9) + vec2(uTime * 0.004, 0.0)).r;
    float n2 = texture2D(uNoise, uv * vec2(3.1, 1.7) + vec2(uTime * 0.009, 0.13)).g;
    float n = n1 * 0.7 + n2 * 0.45 - 0.2;
    float cloud = smoothstep(0.3, 0.78, n) * mix(1.0, 0.6, uCalm);
    // moon glow behind the clouds, upper left
    float m = exp(-distance(uv * vec2(1.6, 1.0), vec2(0.62, 0.72)) * 5.0);
    vec3 cloudCol = mix(vec3(0.07, 0.11, 0.19), vec3(0.52, 0.66, 0.88), clamp(m * 1.6 + n * 0.4, 0.0, 1.0));
    col += vec3(0.35, 0.5, 0.8) * m * 0.45;
    col = mix(col, cloudCol, cloud * 0.9);
    // lightning lights the clouds around uFlashX
    float fl = uFlash * (0.25 + exp(-abs(uv.x - uFlashX) * 6.0) * 1.6);
    col += vec3(0.55, 0.72, 1.0) * fl * (0.2 + cloud);
    // mist band at the horizon
    col += vec3(0.16, 0.26, 0.42) * exp(-h * 9.0) * 0.9;
    gl_FragColor = vec4(col, 1.0);
    #include <fog_fragment>
  }`,at=`
  uniform sampler2D uNoise; uniform float uTime; uniform float uFlash;
  varying vec2 vUv; varying vec3 vWorld;
  void main() {
    vec2 uv = vWorld.xz * vec2(0.02, 0.045);
    float a = texture2D(uNoise, uv + vec2(uTime * 0.01, uTime * 0.016)).b;
    float b = texture2D(uNoise, uv * 1.7 - vec2(uTime * 0.013, uTime * 0.008)).b;
    float w = a * b;
    float far = smoothstep(-15.0, -110.0, vWorld.z);
    vec3 col = mix(vec3(0.006, 0.014, 0.03), vec3(0.04, 0.07, 0.13), far);
    // moon glints and blue crests
    float glint = pow(smoothstep(0.42, 0.62, w), 3.0);
    col += vec3(0.35, 0.6, 1.0) * glint * (0.6 + far * 1.4);
    col += vec3(0.45, 0.65, 1.0) * uFlash * 0.25;
    gl_FragColor = vec4(col, 1.0);
    #include <fog_fragment>
  }`,ot=`
  uniform sampler2D uNoise; uniform float uTime; uniform float uFlash; uniform float uOpacity; uniform float uSeed;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv - 0.5;
    float n = texture2D(uNoise, vUv * vec2(1.2, 0.7) + vec2(uSeed + uTime * 0.006, uSeed * 0.37)).r;
    float d = length(p * vec2(1.0, 2.2));
    float dens = smoothstep(0.5, 0.1, d - (n - 0.5) * 0.55) * smoothstep(0.3, 0.6, n);
    float lit = smoothstep(-0.3, 0.4, p.y + (n - 0.5));
    vec3 col = mix(vec3(0.06, 0.09, 0.15), vec3(0.38, 0.5, 0.7), lit);
    col += vec3(0.6, 0.75, 1.0) * uFlash * (0.3 + lit) * 0.8;
    float a = dens * uOpacity;
    if (a < 0.004) discard;
    gl_FragColor = vec4(col, a);
    #include <fog_fragment>
  }`,st=`
  #include <fog_pars_vertex>
  varying vec2 vUv; varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }`;function ct(e,t={},n={}){let r=fe.merge([ce.fog]);return Object.assign(r,nt,t),new _({uniforms:r,vertexShader:st,fragmentShader:`#include <common>
#include <fog_pars_fragment>
`+e,fog:!1,...n})}var lt=class{constructor({tier:e=0}={}){this.group=new h,this.noise={value:null};let t=new y(130,130,150,40,1,!0,Math.PI*.5+.35,Math.PI-.7);t.translate(0,61,0),this.sky=new W(t,ct(it,{uNoise:this.noise},{depthWrite:!1,side:1})),this.sky.position.set(0,-14,-4),this.sky.renderOrder=-20;let n=new s(300,140,1,1);n.rotateX(-Math.PI/2),this.sea=new W(n,ct(at,{uNoise:this.noise})),this.sea.position.set(0,-14,-68),this.group.add(this.sky,this.sea),this.clouds=[],(e>=2?[[-14,2,-70,70,22,.55],[12,-4,-34,46,12,.45]]:[[-14,2,-70,70,22,.55],[18,8,-52,54,16,.42],[12,-4,-34,46,12,.45],[-10,-7,-18,40,9,.35]]).forEach(([e,t,n,r,i,a],o)=>{let c=ct(ot,{uNoise:this.noise,uOpacity:{value:a},uSeed:{value:o*.31}},{transparent:!0,depthWrite:!1}),l=new W(new s(r,i),c);l.position.set(e,t,n),l.renderOrder=-10+o,this.clouds.push(l),this.group.add(l)})}bake(e){this.noise.value=rt(e)}};function ut(e=160,t=0,n=1){let r=[],{rx:i,ry:a,cy:o,n:s}=j;for(let c=0;c<e;c++){let l=c/e*Math.PI*2,u=Math.cos(l),d=Math.sin(l);r.push(new B(Math.sign(u)*Math.abs(u)**(2/s)*i*n,Math.sign(d)*Math.abs(d)**(2/s)*a*n+o,t))}return r}var dt=`
varying vec2 vP;
void main() {
  vP = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,ft=`
uniform float uTime;
uniform float uOpacity;
uniform float uIntact;
uniform vec4 uHits[4];
uniform vec4 uScreen; // rx, ry, cy, n
varying vec2 vP;
void main() {
  vec2 p = vP - vec2(0.0, uScreen.z);
  float e = pow(pow(abs(p.x / uScreen.x), uScreen.w) + pow(abs(p.y / uScreen.y), uScreen.w), 1.0 / uScreen.w);
  float edge = smoothstep(0.9, 1.0, e) * 0.1;
  float sheen = 0.035 * smoothstep(0.9, 0.0, e) * (0.6 + 0.4 * sin(vP.x * 0.08 + uTime * 0.2));
  float rip = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 h = uHits[i];
    if (h.z <= 0.001) continue;
    float d = distance(vP, h.xy);
    float rr = d - h.w;
    float ring = (0.5 + 0.5 * sin(rr * 2.4 - uTime * 7.0)) * exp(-max(rr, 0.0) * 0.3) * smoothstep(-0.3, 0.8, rr);
    rip += ring * h.z * 0.5 + exp(-max(rr, 0.0) * 1.4) * h.z * 0.8;
  }
  vec3 col = vec3(0.45, 0.75, 1.0) * ((edge + sheen) * uIntact + rip);
  gl_FragColor = vec4(col * uOpacity, 1.0);
}`,pt=class{constructor({tier:t=0}={}){this.group=new h;let r=oe(77),i=new e;i.moveTo(-260,-120),i.lineTo(260,-120),i.lineTo(260,140),i.lineTo(-260,140),i.closePath(),i.holes.push(new x(ut(160).reverse().map(e=>new M(e.x,e.y)))),this.wall=new W(new P(i,1),new S({color:`#05070b`})),this.wall.position.z=j.z,this.group.add(this.wall);let o=new _e(ut(100,j.z+.06),!0);this.rimMat=new n({color:new U(`#79c4ff`).multiplyScalar(2)}),this.rim=new W(new se(o,t>=2?160:260,.08,6,!0),this.rimMat),this.group.add(this.rim),this.hits=Array.from({length:4},()=>new H(0,0,0,0));let c=new e(ut(160).map(e=>new M(e.x,e.y)));this.membrane=new W(new P(c,1),new _({uniforms:{uTime:{value:0},uOpacity:{value:1},uIntact:{value:1},uHits:{value:this.hits},uScreen:{value:new H(j.rx,j.ry,j.cy,j.n)}},vertexShader:dt,fragmentShader:ft,transparent:!0,depthWrite:!1,blending:2})),this.membrane.position.z=j.z+.02,this.membrane.renderOrder=5,this.group.add(this.membrane);let l=new S({color:`#05070c`}),f=new W(new I(84,10,15),l);f.position.set(0,-11,7.5),this.group.add(f);let m=new W(new s(130,90),new S({color:`#030406`}));m.rotation.x=-Math.PI/2,m.position.set(0,V.baseY-.6,40),this.group.add(m);let g=t>=2?14:t===1?18:V.rows,y=[],b=[];for(let e=0;e<g;e++){let t=V.z0+e*V.rowStep,n=V.baseY+e*V.rise,i=18+e*.55;for(let e=-i;e<=i;e+=.78){if(Math.abs(Math.abs(e)-9.5)<.9)continue;let i=t+e*e*.0035;y.push([e,n,i]),r()<.78&&b.push([e+(r()-.5)*.22,n+(r()-.5)*.2,i+(r()-.5)*.15,r()])}}let C=new v,w=new p(new I(.66,.95,.16),new S({color:`#3d0c15`}),y.length);y.forEach(([e,t,n],r)=>w.setMatrixAt(r,C.makeTranslation(e,t+.5,n+.32)));let T=new S({color:`#07090d`});T.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        float rimA = pow(1.0 - saturate(abs(dot(normal, normalize(vViewPosition)))), 2.5);
        totalEmissiveRadiance += vec3(0.25, 0.45, 0.85) * rimA * 0.5;`)};let E=new me(.3,10,6);E.scale(.95,.75,.55);let k=new me(.18,10,8);k.scale(1,1.2,1.05);let A=new p(E,T,b.length),N=new p(k,T,b.length),ee=new u,F=new B,te=new B(0,0,1),L=new B;b.forEach(([e,t,n,r],i)=>{A.setMatrixAt(i,C.makeTranslation(e,t+.72,n+.1));let a=(r-.5)*.3;ee.setFromAxisAngle(te,a),F.set(.85+r*.3,.85+r*7.13%1*.35,.9+r*.2),N.setMatrixAt(i,C.compose(L.set(e+a*.2,t+1.12+r*.08,n+.08),ee,F))}),this.group.add(w,A,N);let ne=[],R=[];for(let e=0;e<g;e++){let t=V.z0+e*V.rowStep,n=V.baseY+e*V.rise+.05;for(let e of[-1,1])ne.push(e*9.5,n,t+.32),R.push(3.2,1.6,.45)}for(let[e,t,n]of[[-24,-4,13],[24,-4,13],[-30,2,30],[30,2,30]])ne.push(e,t,n),R.push(.4,3,.9);let z=new D;z.setAttribute(`position`,new a(ne,3)),z.setAttribute(`color`,new a(R,3)),this.aisle=new d(z,new le({size:.32,map:O(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:2})),this.group.add(this.aisle),this.intact=1,this._intactTarget=1}setIntact(e){this._intactTarget=+!!e}shatterNow(){this.intact=0,this._intactTarget=0}update(e,t,n,r=0){this.intact+=(this._intactTarget-this.intact)*(1-Math.exp(-e*(this._intactTarget>this.intact?.8:6)));let i=this.membrane.material.uniforms;i.uTime.value=t,i.uIntact.value=this.intact;for(let t=0;t<this.hits.length;t++){let r=n[t];r?this.hits[t].set(r.x,r.y,r.strength*(.35+this.intact*.65),r.radius):this.hits[t].z=Math.max(0,this.hits[t].z-e*2.5)}this.rimMat.color.set(`#79c4ff`).multiplyScalar(2*(1+r*.6)*(.6+this.intact*.4))}},mt=.8,ht=.2,gt=3,K=`"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace`,q=`Michroma, "Arial Black", sans-serif`,_t=[`400 40px Michroma`,`400 20px "JetBrains Mono"`,`500 20px "JetBrains Mono"`],vt=[{dots:760,lat:7,lon:12,circle:96,rings:3,ringSeg:160,arcs:7,arcSeg:48,arcRad:5,atmo:[48,32],wallSeg:48,emblem:512,panel:1024,face:768,beam:32,aniso:4},{dots:560,lat:6,lon:12,circle:72,rings:3,ringSeg:128,arcs:6,arcSeg:40,arcRad:4,atmo:[40,24],wallSeg:36,emblem:512,panel:768,face:640,beam:24,aniso:2},{dots:380,lat:5,lon:8,circle:48,rings:2,ringSeg:96,arcs:4,arcSeg:28,arcRad:3,atmo:[28,18],wallSeg:24,emblem:384,panel:512,face:448,beam:16,aniso:1}],yt=new U(`#7cc6ff`),bt=new B(1e4,1e4,1e4),xt=new H,St=e=>e<0?0:e>1?1:e,Ct=(e,t,n)=>{let r=St((n-e)/(t-e));return r*r*(3-2*r)},wt=e=>1-(1-e)*(1-e)*(1-e);function Tt(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Et=`
float gauss(float x) {
  return exp(-x * x);
}`,Dt=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}`,Ot=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,kt=`
varying vec2 vP;
void main() {
  vP = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;function J(e,t,n,r={}){return new _({uniforms:e,vertexShader:t,fragmentShader:n,transparent:!0,depthWrite:!1,blending:2,...r})}function At(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function jt(e,t,n){let r=new he(e);return t&&(r.colorSpace=w),r.anisotropy=n,r}function Mt(e,t){`letterSpacing`in e&&(e.letterSpacing=`${t}px`)}function Y(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}function X(e,t,n,r,i){e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()}function Nt(e,t,n,r,i,a=9){X(e,t,n,r,i);let o=Math.atan2(i-n,r-t);e.beginPath(),e.moveTo(r-Math.cos(o-.45)*a,i-Math.sin(o-.45)*a),e.lineTo(r,i),e.lineTo(r-Math.cos(o+.45)*a,i-Math.sin(o+.45)*a),e.stroke()}function Z(e,t,n,r,i,a,o=`left`,s=0){e.font=i,e.fillStyle=a,e.textAlign=o,e.textBaseline=`middle`,Mt(e,s),e.fillText(t,n,r),Mt(e,0)}function Pt(e,t,n,r,i,a){for(let[o,s,c,l]of[[t,n,1,1],[r,n,-1,1],[t,i,1,-1],[r,i,-1,-1]])e.beginPath(),e.moveTo(o,s+l*a),e.lineTo(o,s),e.lineTo(o+c*a,s),e.stroke()}function Ft(e,t,n,r){e.beginPath(),e.moveTo(t,n-r),e.lineTo(t+r,n),e.lineTo(t,n+r),e.lineTo(t-r,n),e.closePath(),e.fill()}var Q={line:`rgba(150,210,255,0.9)`,soft:`rgba(150,210,255,0.5)`,faint:`rgba(150,210,255,0.2)`,text:`#d6eeff`,dim:`rgba(160,205,240,0.72)`,warn:`rgba(255,178,132,0.95)`};function It(){let e=At(64,64),t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.22,`rgba(255,255,255,0.55)`),n.addColorStop(.55,`rgba(255,255,255,0.12)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new he(e)}var Lt=1024;function Rt(e){e.lineWidth=2,e.strokeStyle=Q.line,Y(e,60,104,904,428,12),e.stroke(),e.strokeStyle=Q.soft,X(e,60,144,964,144);for(let t=0;t<3;t++)e.beginPath(),e.arc(86+t*22,124,6,0,Math.PI*2),e.stroke();Y(e,160,113,560,22,11),e.stroke(),Z(e,`https://app.target.io/account/settings`,178,124,`400 14px ${K}`,Q.dim,`left`,1),X(e,250,144,250,532);for(let t=0;t<7;t++)e.fillStyle=t===2?Q.soft:Q.faint,e.fillRect(80,172+t*46,80+t*37%70,11);e.fillStyle=`rgba(214,238,255,0.7)`,e.fillRect(284,172,300,20),e.fillStyle=Q.faint;for(let t=0;t<4;t++)e.fillRect(284,210+t*22,340-t*53%120,9);e.strokeStyle=Q.soft,Y(e,284,320,340,36,6),e.stroke(),Y(e,284,368,340,36,6),e.stroke(),Z(e,`user@target.io`,298,338,`400 16px ${K}`,Q.dim,`left`,1),Z(e,`••••••••••`,298,387,`400 16px ${K}`,Q.dim,`left`,3),e.fillStyle=`rgba(124,198,255,0.26)`,Y(e,284,422,150,38,6),e.fill(),e.strokeStyle=Q.line,e.stroke(),Z(e,`SIGN IN`,359,441,`500 15px ${K}`,Q.text,`center`,3),e.strokeStyle=Q.soft,Y(e,676,172,256,230,10),e.stroke(),e.beginPath(),e.arc(804,230,32,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(804,222,11,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(804,252,18,Math.PI*1.12,Math.PI*1.88),e.stroke(),Z(e,`id: 1042`,804,296,`400 15px ${K}`,Q.dim,`center`,1),Z(e,`role: user`,804,324,`500 16px ${K}`,Q.text,`center`,1),e.fillStyle=Q.faint,e.fillRect(724,354,160,8),e.fillRect(744,372,120,8),e.fillStyle=`rgba(214,238,255,0.9)`,e.beginPath(),e.moveTo(470,446),e.lineTo(470,476),e.lineTo(478,469),e.lineTo(484,482),e.lineTo(489,480),e.lineTo(483,467),e.lineTo(494,467),e.closePath(),e.fill()}function zt(e,t,n,r,i){let a=n-i/2;e.beginPath(),e.moveTo(t,a),e.lineTo(t+r/2,a+i*.14),e.bezierCurveTo(t+r/2,a+i*.62,t+r*.22,a+i*.86,t,a+i),e.bezierCurveTo(t-r*.22,a+i*.86,t-r/2,a+i*.62,t-r/2,a+i*.14),e.closePath()}function Bt(e){e.strokeStyle=Q.line,e.lineWidth=2.5,zt(e,160,316,156,200),e.stroke(),e.lineWidth=1.5,e.strokeStyle=Q.soft,zt(e,160,316,120,156),e.stroke(),Z(e,`WAF`,160,300,`400 26px ${q}`,Q.text,`center`,2),Z(e,`EDGE`,160,338,`400 13px ${K}`,Q.dim,`center`,4),e.strokeStyle=Q.soft,e.setLineDash([6,8]),X(e,664,112,664,532),e.setLineDash([]),[[`GET`,`/assets/app.js`,`HIT`],[`POST`,`/login?u=' OR 1=1--`,`BLOCK`],[`GET`,`/api/v2/me`,`PASS`],[`GET`,`/..%2f..%2fetc/passwd`,`BLOCK`],[`PUT`,`/api/v2/orders/77`,`PASS`],[`GET`,`/admin`,`CHALLENGE`]].forEach(([t,n,r],i)=>{let a=136+i*66,o=r===`BLOCK`;Z(e,t,290,a,`500 15px ${K}`,Q.text,`left`,1),Z(e,n,352,a,`400 15px ${K}`,o?Q.warn:Q.dim,`left`,0),e.lineWidth=1.8,o?(e.strokeStyle=Q.warn,X(e,584,a,652,a),X(e,656,a-8,672,a+8),X(e,672,a-8,656,a+8),Z(e,`BLOCKED`,692,a,`500 14px ${K}`,Q.warn,`left`,3)):(e.strokeStyle=Q.soft,Nt(e,584,a,880,a),Z(e,r,964,a,`500 14px ${K}`,Q.text,`right`,3))})}function Vt(e){e.lineWidth=1.8,e.strokeStyle=Q.soft,Z(e,`CLIENTS`,70,214,`400 13px ${K}`,Q.dim,`left`,4);for(let t=0;t<3;t++)Nt(e,70,250+t*70,294,290+t*30);e.lineWidth=2.5,e.strokeStyle=Q.line,Y(e,300,250,200,130,10),e.stroke(),Z(e,`GATEWAY`,400,300,`400 19px ${q}`,Q.text,`center`,2),Z(e,`RATE 1.2K/S`,400,340,`400 13px ${K}`,Q.dim,`center`,2),[[`GET`,`/v2/users/{id}`,``],[`POST`,`/v2/orders`,``],[`PATCH`,`/v2/users/{id}/role`,`AUTHZ ?`],[`GET`,`/v2/admin/export`,`NO AUTHZ`],[`DELETE`,`/v2/sessions`,``]].forEach(([t,n,r],i)=>{let a=136+i*92;e.lineWidth=1.6,e.strokeStyle=Q.faint,e.beginPath(),e.moveTo(500,315),e.bezierCurveTo(560,315,550,a,606,a),e.stroke(),e.lineWidth=2,e.strokeStyle=r?Q.warn:Q.soft,r&&e.setLineDash([7,6]),Y(e,610,a-24,354,48,8),e.stroke(),e.setLineDash([]),Z(e,t,628,a,`500 15px ${K}`,Q.text,`left`,1),Z(e,n,706,a,`400 15px ${K}`,Q.dim,`left`,0),r&&Z(e,r,964,a-36,`500 12px ${K}`,Q.warn,`right`,3)})}function Ht(e,t,n,r){e.beginPath(),e.arc(t,n,22*r,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(t,n,8*r,0,Math.PI*2),e.stroke(),X(e,t+22*r,n,t+96*r,n),X(e,t+76*r,n,t+76*r,n+16*r),X(e,t+90*r,n,t+90*r,n+22*r)}function Ut(e){Z(e,`AUTHORIZATION: BEARER`,62,114,`400 13px ${K}`,Q.dim,`left`,4),e.lineWidth=2,e.strokeStyle=Q.soft,Y(e,60,130,904,118,10),e.stroke(),Z(e,`eyJhbGciOiJSUzI1NiIsImtpZCI6ImsxIn0`,82,160,`400 18px ${K}`,`rgba(214,238,255,0.8)`,`left`,1),Z(e,`.eyJzdWIiOiIxMDQyIiwicm9sZSI6InVzZXIifQ`,82,190,`500 18px ${K}`,`#ffffff`,`left`,1),Z(e,`.kX9vQ2c3LWF1dGgtc2lnbmF0dXJlLXJzMjU2`,82,220,`400 18px ${K}`,Q.dim,`left`,1),[[`HEADER`,[`"alg": "RS256"`,`"typ": "JWT"`,`"kid": "k1"`]],[`PAYLOAD`,[`"sub": "1042"`,`"role": "user"`,`"scope": "read"`]],[`SIGNATURE`,[]]].forEach(([t,n],r)=>{let i=60+r*312;Z(e,t,i+2,286,`500 13px ${K}`,Q.dim,`left`,4),e.strokeStyle=r===1?Q.line:Q.soft,e.lineWidth=r===1?2.2:1.6,Y(e,i,302,280,200,10),e.stroke(),n.forEach((t,n)=>Z(e,t,i+22,344+n*44,`400 17px ${K}`,n===1&&r===1?`#ffffff`:Q.text,`left`,0))}),e.strokeStyle=Q.line,e.lineWidth=2.4,Ht(e,724,372,1),Z(e,`RS256 · VALID`,824,450,`500 15px ${K}`,Q.text,`center`,3)}function Wt(e,t,n,r,i){let a=r/2,o=r*.16;e.strokeStyle=Q.line,e.beginPath(),e.ellipse(t,n,a,o,0,0,Math.PI*2),e.stroke(),X(e,t-a,n,t-a,n+i),X(e,t+a,n,t+a,n+i),e.beginPath(),e.ellipse(t,n+i,a,o,0,0,Math.PI),e.stroke(),e.strokeStyle=Q.soft;for(let r=1;r<=2;r++)e.beginPath(),e.ellipse(t,n+i*r/3,a,o,0,0,Math.PI),e.stroke()}function Gt(e){e.lineWidth=2.2,Wt(e,170,150,190,290),e.fillStyle=`rgba(214,238,255,0.85)`;for(let t=0;t<3;t++)e.beginPath(),e.arc(236,222+t*97,4,0,Math.PI*2),e.fill();let t=[360,450,590,730];[`ID`,`USER`,`ROLE`,`EMAIL`].forEach((n,r)=>Z(e,n,t[r],128,`500 14px ${K}`,Q.text,`left`,3)),e.fillStyle=Q.soft,e.fillRect(344,146,620,2),[[`1001`,`admin`,`owner`,`a•••@target.io`],[`1002`,`j.doe`,`user`,`j•••@mail.com`],[`1042`,`guest`,`user`,`g•••@mail.com`],[`1043`,`svc-api`,`service`,`—`],[`1044`,`m.lee`,`user`,`m•••@mail.com`],[`1045`,`audit`,`read-only`,`—`]].forEach((n,r)=>{let i=172+r*42;r===0&&(e.fillStyle=`rgba(124,198,255,0.12)`,e.fillRect(344,i-18,620,36)),n.forEach((n,a)=>Z(e,n,t[a],i,`400 15px ${K}`,r===0?`#ffffff`:Q.dim,`left`,0)),e.fillStyle=Q.faint,e.fillRect(344,i+20,620,1)}),e.strokeStyle=Q.soft,e.lineWidth=1.6,Y(e,344,444,620,44,8),e.stroke(),Z(e,`SELECT id, role FROM users WHERE id = $1;`,364,466,`400 15px ${K}`,Q.text,`left`,1)}var Kt=[{label:`CLIENT`,tag:`BROWSER · HTTPS`,status:`● SESSION ACTIVE   TLS 1.3   200 OK`,x:-4.5,y:4.6,draw:Rt},{label:`CDN/WAF`,tag:`EDGE · RULESET`,status:`● 1,204 REQ/S   38 BLOCKED   CACHE 92%`,x:4.5,y:2.6,draw:Bt},{label:`API GATEWAY`,tag:`REST · /V2`,status:`● 5 ROUTES   AUTHZ PARTIAL   P95 41 MS`,x:-3.5,y:5.2,draw:Vt},{label:`AUTH SERVICE`,tag:`OAUTH2 · JWT`,status:`● TOKEN VALID   EXP 14:59   SCOPE READ`,x:4,y:3,draw:Ut},{label:`DATABASE`,tag:`PRIMARY · RW`,status:`● REPLICA SYNCED   3 NODES   WAL OK`,x:-2,y:4.2,draw:Gt}];function qt(e,t){let n=Kt[t],r=e.getContext(`2d`),i=e.width/Lt;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,e.width,e.height),r.setTransform(i,0,0,i,0,0),r.lineCap=`round`,r.lineJoin=`round`,Z(r,`L${t+1}`,48,52,`400 20px ${q}`,Q.dim,`left`,2),Z(r,n.label,104,52,`500 32px ${K}`,Q.text,`left`,6),Z(r,n.tag,976,52,`400 15px ${K}`,Q.dim,`right`,4),r.fillStyle=Q.soft,r.fillRect(48,82,928,2),r.fillStyle=Q.line,r.fillRect(48,80,56,6),n.draw(r),r.fillStyle=Q.faint,r.fillRect(48,546,928,1.5),Z(r,n.status,48,566,`400 14px ${K}`,Q.dim,`left`,3),Z(r,`0${t+1} / 05`,976,566,`400 14px ${K}`,Q.dim,`right`,3)}function Jt(e){let t=e.getContext(`2d`),n=e.width,r=n/512;t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation=`source-over`,t.fillStyle=`#000`,t.fillRect(0,0,n,n),t.setTransform(r,0,0,r,0,0),t.globalCompositeOperation=`lighter`,t.lineCap=`round`,t.lineJoin=`round`,t.shadowColor=`#ff0000`,t.shadowBlur=14*r,t.strokeStyle=`#ff0000`,t.lineWidth=3,t.beginPath(),t.arc(256,200,150,0,Math.PI*2),t.stroke(),t.lineWidth=2;for(let e=0;e<48;e++){let n=e/48*Math.PI*2,r=e%4==0?158:162;X(t,256+Math.cos(n)*r,200+Math.sin(n)*r,256+Math.cos(n)*170,200+Math.sin(n)*170)}t.strokeStyle=`rgb(110,0,0)`,t.lineWidth=1.5,t.beginPath(),t.arc(256,200,128,0,Math.PI*2),t.stroke(),t.strokeStyle=`#ff0000`,t.lineWidth=13,t.beginPath(),t.moveTo(212,206),t.lineTo(212,168),t.arc(256,168,44,Math.PI,0),t.lineTo(300,206),t.stroke(),t.fillStyle=`rgb(70,0,0)`,Y(t,190,200,132,98,14),t.fill(),t.lineWidth=6,t.stroke(),t.fillStyle=`#ff0000`,t.beginPath(),t.arc(256,238,13,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(248,242),t.lineTo(264,242),t.lineTo(268,276),t.lineTo(244,276),t.closePath(),t.fill(),t.shadowBlur=8*r,t.shadowColor=`#00ff00`,Z(t,`ACCESS CONTROL`,256,414,`500 30px ${K}`,`#00ff00`,`center`,8),t.shadowBlur=0,Z(t,`AUTHORIZED PRINCIPALS ONLY`,256,452,`400 15px ${K}`,`rgb(0,150,0)`,`center`,4),t.shadowBlur=8*r,t.shadowColor=`#0000ff`,Z(t,`ACCESS DENIED`,256,414,`500 30px ${K}`,`#0000ff`,`center`,8),t.shadowBlur=0,Z(t,`403 · FORBIDDEN`,256,452,`400 15px ${K}`,`rgb(0,0,170)`,`center`,6),t.globalCompositeOperation=`source-over`}var $=480,Yt=1090;function Xt(e,t,n,r,i,a,o=0){e.font=`${n} ${i}px ${r}`,Mt(e,o);let s=e.measureText(t).width;return Mt(e,0),s>a?Math.floor(i*a/s):i}function Zt(e){let t=e.getContext(`2d`),n=e.width/$;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e.width,e.height),t.setTransform(n,0,0,n,0,0),t.lineCap=`square`,t.strokeStyle=`rgba(150,210,255,0.3)`,t.lineWidth=1.5,t.strokeRect(24,24,432,1042),t.strokeStyle=`rgba(190,232,255,0.85)`,t.lineWidth=3,Pt(t,24,24,456,1066,34),t.fillStyle=`rgba(160,215,255,0.8)`,Ft(t,$/2,236,6),Z(t,`RANK · 01`,$/2,284,`500 19px ${K}`,`rgba(160,205,240,0.8)`,`center`,10);let r=Xt(t,`#1`,400,q,230,$*.78);t.font=`400 ${r}px ${q}`,t.textAlign=`center`,t.textBaseline=`middle`;let i=t.createLinearGradient(0,452-r*.5,0,452+r*.5);i.addColorStop(0,`rgba(124,198,255,0.55)`),i.addColorStop(.45,`#ffffff`),i.addColorStop(.55,`#e4f4ff`),i.addColorStop(1,`rgba(124,198,255,0.7)`),t.shadowColor=`rgba(120,200,255,0.85)`,t.shadowBlur=34*n,t.fillStyle=i,t.fillText(`#1`,$/2,452),t.shadowBlur=0,t.lineWidth=1.6,t.strokeStyle=`rgba(255,255,255,0.6)`,t.strokeText(`#1`,$/2,450.5),t.fillStyle=`rgba(150,210,255,0.75)`,t.fillRect($*.2,602,$*.6,2),Ft(t,$*.2,603,5),Ft(t,$*.8,603,5);let a=Xt(t,`IRAQ`,400,q,62,$*.74,18);t.shadowColor=`rgba(120,200,255,0.6)`,t.shadowBlur=16*n,Z(t,`IRAQ`,249,680,`400 ${a}px ${q}`,`#e8f6ff`,`center`,18),t.shadowBlur=0,Z(t,`NATIONAL RANK`,244,750,`500 ${Xt(t,`NATIONAL RANK`,500,K,22,$*.8,8)}px ${K}`,`rgba(170,215,245,0.85)`,`center`,8),t.strokeStyle=`rgba(150,210,255,0.35)`,t.lineWidth=1.5,X(t,$/2,812,$/2,968);for(let e=0;e<5;e++)X(t,$/2-8,830+e*32,248,830+e*32);t.fillStyle=`rgba(160,215,255,0.7)`,Ft(t,$/2,992,5)}var Qt=`
uniform float uTime;
uniform float uOpacity;
uniform float uViewH;
uniform vec3 uHead;
attribute float aSize;
attribute float aKind;
attribute float aPhase;
attribute float aLand;
varying float vA;
varying float vKind;
varying float vPing;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vec4 mv = viewMatrix * world;
  vec3 n = normalize(normalMatrix * position);
  float front = smoothstep(-0.3, 0.3, dot(n, normalize(-mv.xyz)));
  vec3 dh = world.xyz - uHead;
  float near = exp(-dot(dh, dh) * 0.05);
  float size = aSize;
  float a;
  vPing = 0.0;
  if (aKind < 0.5) {
    a = mix(0.12, 1.0, front) * mix(0.28, 1.0, aLand) * (0.7 + 0.3 * sin(uTime * 1.6 + aPhase * 6.2832));
  } else {
    float c = fract(uTime * ${ht.toFixed(3)} + aPhase) * 1.5;
    float e = aKind - 1.0;
    float dc = abs(c - e);
    if (e < 0.5) dc = min(dc, 1.5 - c);
    vPing = exp(-dc * dc * 40.0);
    a = mix(0.25, 1.0, front) * (0.55 + vPing);
    size *= 1.0 + vPing * 0.9;
  }
  a *= 1.0 + near * 1.6;
  size *= 1.0 + near * 0.7;
  vA = a * uOpacity;
  vKind = aKind;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = vA < 0.004 ? 0.0 : clamp(size * uViewH * projectionMatrix[1][1] * 0.5 / max(-mv.z, 0.1), 0.0, 56.0);
}`,$t=`
${Et}
varying float vA;
varying float vKind;
varying float vPing;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float m;
  vec3 col;
  if (vKind < 0.5) {
    m = 1.0 - smoothstep(0.25, 1.0, r);
    col = vec3(0.42, 0.72, 1.0);
  } else {
    float core = 1.0 - smoothstep(0.1, 0.42, r);
    float ring = gauss((r - 0.55 - vPing * 0.3) * 9.0) * (0.35 + vPing);
    m = core + ring;
    col = mix(vec3(0.5, 0.8, 1.0), vec3(1.0), core * 0.6) * (1.0 + vPing * 1.5);
  }
  m *= vA;
  if (m < 0.003) discard;
  gl_FragColor = vec4(col * m, 1.0);
}`,en=`
uniform float uOpacity;
varying float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vec3 n = normalize(normalMatrix * position);
  vA = mix(0.04, 0.26, smoothstep(-0.2, 0.3, dot(n, normalize(-mv.xyz)))) * uOpacity;
  gl_Position = projectionMatrix * mv;
}`,tn=`
varying float vA;
void main() {
  gl_FragColor = vec4(vec3(0.32, 0.62, 1.0) * vA, 1.0);
}`,nn=`
attribute float aSpeed;
varying float vU;
varying float vSpeed;
void main() {
  vU = uv.x;
  vSpeed = aSpeed;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,rn=`
uniform float uTime;
uniform float uOpacity;
varying float vU;
varying float vSpeed;
void main() {
  float d = fract(sign(vSpeed) * vU - uTime * abs(vSpeed));
  float tail = pow(d, 7.0);
  float head = pow(d, 80.0);
  vec3 col = vec3(0.32, 0.62, 1.0) * (0.12 + tail * 0.9) + vec3(0.9, 0.97, 1.0) * head * 2.2;
  gl_FragColor = vec4(col * uOpacity, 1.0);
}`,an=`
attribute float aArc;
varying float vT;
varying float vArc;
void main() {
  vT = uv.x;
  vArc = aArc;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,on=`
uniform float uTime;
uniform float uOpacity;
varying float vT;
varying float vArc;
void main() {
  float c = fract(uTime * ${ht.toFixed(3)} + vArc) * 1.5;
  float d = vT - c;
  float trail = d < 0.0 ? exp(d * 6.0) * 0.55 : 0.0;
  float head = exp(-d * d * 900.0);
  float live = 1.0 - smoothstep(1.15, 1.5, c);
  vec3 col = vec3(0.35, 0.68, 1.0) * (0.07 + trail * live) + vec3(1.0) * head * 1.4;
  gl_FragColor = vec4(col * uOpacity, 1.0);
}`,sn=`
varying vec3 vN;
varying vec3 vV;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,cn=`
uniform float uOpacity;
varying vec3 vN;
varying vec3 vV;
void main() {
  float f = clamp(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
  vec3 col = vec3(0.25, 0.55, 1.0) * (pow(f, 3.0) * 0.5 + 0.018);
  gl_FragColor = vec4(col * uOpacity, 1.0);
}`,ln=`
uniform float uTime;
uniform float uOpacity;
uniform float uDenied;
uniform vec2 uHalf;
uniform vec4 uRip[4];
uniform vec4 uShatter;
uniform vec3 uPress;
uniform vec3 uEmblemRect;
uniform sampler2D uEmblem;
varying vec2 vP;
${Dt}
${Et}
float hexDist(vec2 p) {
  p = abs(p);
  return max(dot(p, vec2(0.5, 0.8660254)), p.x);
}
void main() {
  const float CELL = 1.15;
  const vec2 S = vec2(1.0, 1.7320508);
  vec2 uv = vP / CELL;
  vec2 a = mod(uv, S) - 0.5 * S;
  vec2 b = mod(uv - 0.5 * S, S) - 0.5 * S;
  vec2 gv = dot(a, a) < dot(b, b) ? a : b;
  vec2 id = uv - gv;
  vec2 cellP = id * CELL;
  // exact integer cell key (centres sit on a (0.5, 0.866) lattice) so per-cell hashes never speckle
  vec2 key = floor(id * vec2(2.0, 1.1547005) + 0.5);
  float e = 0.5 - hexDist(gv);
  float line = 1.0 - smoothstep(0.018, 0.04 + fwidth(e) * 1.5, e);

  float burn = 0.0;
  if (uShatter.w > 0.5) {
    float age = max(uTime - uShatter.z, 0.0);
    float k = min(age / 0.7, 1.0);
    float rad = 42.0 * (1.0 - (1.0 - k) * (1.0 - k));
    float dd = distance(cellP, uShatter.xy) + (hash12(key * 1.7) - 0.5) * 4.0 - rad;
    if (dd < 0.0) discard;
    burn = exp(-dd * 0.9) * (0.7 + 0.6 * hash12(floor(vP * 5.0) + floor(uTime * 20.0)));
  }

  vec2 q = abs(vP) / uHalf;
  float yN = vP.y / uHalf.y;
  float side = 1.0 - smoothstep(0.8, 1.0, q.x);
  float vert = (1.0 - smoothstep(0.35, 1.0, yN)) * smoothstep(-1.0, -0.96, yN);
  float base = exp(-(yN + 1.0) * 9.0);
  float h = hash12(key);
  float tw = step(0.965, hash12(key + floor(uTime * 1.3 + h * 5.0)));
  float scanY = mod(uTime * 3.5, uHalf.y * 2.0 + 12.0) - uHalf.y - 6.0;
  float scan = gauss((vP.y - scanY) * 0.5);

  float rip = 0.0;
  float flash = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 R = uRip[i];
    float age = uTime - R.z;
    if (R.w <= 0.0 || age < 0.0 || age > 2.4) continue;
    float k = 1.0 - age / 2.4;
    rip += gauss((distance(cellP, R.xy) - age * 13.0) * 0.7) * R.w * k * k;
    flash += exp(-distance(vP, R.xy) * 0.35) * exp(-age * 5.0) * R.w;
  }
  float press = exp(-dot(cellP - uPress.xy, cellP - uPress.xy) * 0.035) * uPress.z;

  vec3 icy = vec3(0.3, 0.62, 1.0);
  float grid = (0.15 + 0.5 * base) * vert * side;
  vec3 col = icy * line * grid * 0.55;
  col += icy * (tw * 0.1 + scan * (line * 0.5 + 0.035)) * vert * side;
  col += vec3(0.55, 0.85, 1.0) * (rip + press * 0.8) * (line * 2.2 + 0.16) * side;
  col += vec3(0.8, 0.95, 1.0) * flash * (line * 1.5 + 0.45);
  col += mix(vec3(0.4, 0.85, 1.0), vec3(1.0), clamp(burn, 0.0, 1.0)) * burn * (line * 2.0 + 0.7);
  col += icy * base * 0.3 * side;

  vec2 euv = (vP - uEmblemRect.xy) / (uEmblemRect.z * 2.0) + 0.5;
  float inE = step(0.0, euv.x) * step(euv.x, 1.0) * step(0.0, euv.y) * step(euv.y, 1.0);
  vec3 em = texture2D(uEmblem, clamp(euv, 0.0, 1.0)).rgb * inE;
  col += mix(vec3(0.55, 0.85, 1.3), vec3(1.6, 0.25, 0.18), uDenied) * em.r * 0.9;
  col += vec3(0.5, 0.8, 1.1) * em.g * (1.0 - uDenied) * 0.85;
  col += vec3(1.5, 0.3, 0.2) * em.b * uDenied;
  gl_FragColor = vec4(col * uOpacity, 1.0);
}`,un=`
uniform sampler2D uMap;
uniform float uOpacity;
uniform float uTime;
uniform float uGlitch;
uniform float uSeed;
uniform vec2 uSize;
varying vec2 vUv;
${Dt}
${Et}
float sdRound(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  vec2 p = (vUv - 0.5) * uSize;
  float d = sdRound(p, uSize * 0.5 - 0.08, 0.42);
  float inside = 1.0 - smoothstep(-0.015, 0.015, d);
  float edge = exp(-abs(d) * 30.0);
  float inner = exp(min(d, 0.0) * 2.4) * inside;
  vec2 uv = vUv;
  float g = uGlitch;
  float flick = 1.0;
  if (g > 0.002) {
    float tt = floor(uTime * 26.0);
    float h = hash12(vec2(floor(uv.y * 28.0), tt + uSeed));
    uv.x += (h - 0.5) * 0.12 * g * step(0.62, h);
    float blk = hash12(vec2(floor(uv.y * 6.0), tt * 1.3 + uSeed));
    uv.y += (blk - 0.5) * 0.02 * g * step(0.8, blk);
    flick = 1.0 + (hash12(vec2(tt, uSeed)) - 0.35) * 0.9 * g;
  }
  vec4 tex = texture2D(uMap, uv);
  vec3 content = tex.rgb * tex.a;
  if (g > 0.002) {
    vec4 tr = texture2D(uMap, uv + vec2(0.008 * g, 0.0));
    vec4 tb = texture2D(uMap, uv - vec2(0.008 * g, 0.0));
    content = vec3(tr.r * tr.a, content.g, tb.b * tb.a);
  }
  float scan = gauss((vUv.y - fract(uTime * 0.18 + uSeed * 0.37)) * 26.0) * 0.35;
  float sheen = gauss((vUv.x - vUv.y * 0.55 - 0.15) * 7.0) * 0.05;
  vec3 icy = vec3(0.32, 0.62, 1.0);
  vec3 col = content * (1.15 + scan) * flick * inside;
  col += icy * (edge * 1.5 + inner * 0.16 + sheen * inside) * (1.0 + g * 1.5);
  col += icy * scan * 0.06 * inside;
  float a = 0.4 * inside;
  col += vec3(0.012, 0.03, 0.055) * a;
  gl_FragColor = vec4(col, a) * uOpacity;
}`,dn=`
attribute float aT;
attribute float aSeed;
varying float vT;
varying float vSeed;
void main() {
  vT = aT;
  vSeed = aSeed;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,fn=`
uniform float uTime;
uniform float uOpacity;
varying float vT;
varying float vSeed;
void main() {
  float d = fract(vT * 1.5 - uTime * 0.55 + vSeed);
  vec3 col = vec3(0.32, 0.62, 1.0) * (0.1 + pow(d, 14.0) * 1.6);
  gl_FragColor = vec4(col * uOpacity, 1.0);
}`,pn=`
attribute float aFace;
varying vec3 vWorld;
varying vec3 vLocal;
varying float vFace;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  vLocal = position;
  vFace = aFace;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,mn=`
uniform float uOpacity;
uniform float uTime;
uniform float uGuard;
uniform sampler2D uMap;
uniform vec3 uDims; // base half-width, top half-width, shaft height
varying vec3 vWorld;
varying vec3 vLocal;
varying float vFace;
${Et}
void main() {
  // guarded normalize: an edge-on face gives a zero cross product, and a NaN would smear through bloom
  vec3 n = cross(dFdx(vWorld), dFdy(vWorld));
  n *= inversesqrt(max(dot(n, n), 1e-20));
  vec3 v = normalize(cameraPosition - vWorld);
  if (dot(n, v) < 0.0) n = -n;
  float ndv = clamp(dot(n, v), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 4.0);
  vec3 r = reflect(-v, n);
  float sky = smoothstep(-0.1, 0.6, r.y);
  float streak = smoothstep(0.82, 1.0, 0.5 + 0.5 * sin(r.y * 7.0 + r.x * 2.5 + uTime * 0.12));
  vec3 col = vec3(0.006, 0.011, 0.02);
  col += vec3(0.03, 0.06, 0.11) * sky;
  col += vec3(0.25, 0.5, 0.95) * fres * (0.35 + uGuard * 0.35);
  col += vec3(0.4, 0.7, 1.0) * streak * 0.035;
  col += vec3(0.1, 0.25, 0.55) * exp(-vLocal.y * 0.7) * (0.45 + uGuard * 0.3);
  float fv = vLocal.y / uDims.z;
  vec2 fuv = vec2(vLocal.x / (2.0 * mix(uDims.x, uDims.y, fv) * 0.97) + 0.5, fv);
  vec4 t = texture2D(uMap, clamp(fuv, 0.0, 1.0));
  float inF = vFace * step(0.0, fuv.x) * step(fuv.x, 1.0) * step(fv, 1.0);
  float sweep = gauss((fuv.y + fuv.x * 0.35 - mod(uTime * 0.2, 2.4) + 0.5) * 9.0);
  col += t.rgb * t.a * inF * (1.05 + uGuard * 0.45 + sweep * 1.4);
  gl_FragColor = vec4(col, 1.0) * uOpacity;
}`,hn=`
uniform float uOpacity;
uniform float uTime;
uniform float uGuard;
varying vec2 vP;
${Et}
void main() {
  float r = length(vP);
  float ang = atan(vP.y, vP.x);
  float ring1 = gauss((r - 3.2) * 9.0);
  float ring2 = gauss((r - 4.3) * 14.0) * 0.6;
  float f = fract((ang + uTime * 0.12) * 9.5493);
  float ticks = smoothstep(0.55, 0.65, f) * (1.0 - smoothstep(0.85, 0.95, f)) * smoothstep(4.6, 4.7, r) * (1.0 - smoothstep(5.0, 5.1, r));
  float pool = exp(-r * 0.55) * 0.22;
  float outer = 1.0 - smoothstep(5.6, 7.0, r);
  vec3 col = vec3(0.32, 0.64, 1.0) * ((ring1 * 1.5 + ring2 + ticks * 0.5) * (1.0 + uGuard * 0.8) + pool) * outer;
  gl_FragColor = vec4(col * uOpacity, 1.0);
}`,gn=`
varying vec3 vN;
varying vec3 vV;
varying float vY;
varying float vU;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = -mv.xyz;
  vY = position.y;
  vU = uv.x;
  gl_Position = projectionMatrix * mv;
}`,_n=`
uniform float uOpacity;
uniform float uTime;
uniform float uGuard;
uniform float uHeight;
varying vec3 vN;
varying vec3 vV;
varying float vY;
varying float vU;
void main() {
  float f = abs(dot(normalize(vN), normalize(vV)));
  float h = clamp(vY / uHeight, 0.0, 1.0);
  float k = f * f * pow(1.0 - h, 1.6) * smoothstep(0.0, 1.5, vY);
  float streaks = 0.8 + 0.2 * sin(vU * 43.98 + uTime * 0.6);
  vec3 col = vec3(0.3, 0.6, 1.0) * k * 0.09 * streaks * (1.0 + uGuard * 0.6);
  gl_FragColor = vec4(col * uOpacity, 1.0);
}`,vn=class{constructor({tier:e=0}={}){this.tier=Math.max(0,Math.min(2,e|0));let t=vt[this.tier];this.group=new h,this.group.name=`SetPieces`,this.active=null,this._time=0,this._warm=gt,this._warming=!1,this._tmp=new B,this._uViewH={value:900},this._setViewH=e=>{e.getCurrentViewport(xt),xt.w>0&&(this._uViewH.value=xt.w)},this._renderables=[];let n=Tt(1212);this.globeCenter=new B().fromArray(z.globe.pos),this.globeRadius=z.globe.radius;let r=z.monument;this.monumentTop=new B(r.pos[0],r.pos[1]+r.height,r.pos[2]),this._buildGlobe(t,n),this._buildBarrier(t),this._buildLayers(t),this._buildMonument(t),this._list=[{name:`globe`,group:this.globe.root,fade:0,target:0,update:this._updateGlobe.bind(this),hidden:null},{name:`barrier`,group:this.barrier.root,fade:0,target:0,update:this._updateBarrier.bind(this),hidden:this._barrierHidden.bind(this)},{name:`layers`,group:this.layers.root,fade:0,target:0,update:this._updateLayers.bind(this),hidden:null},{name:`monument`,group:this.monument.root,fade:0,target:0,update:this._updateMonument.bind(this),hidden:null}],this.props={};for(let e of this._list)this.props[e.name]=e,this.group.add(e.group);this.group.traverse(e=>{(e.isMesh||e.isPoints||e.isLine||e.isSprite)&&this._renderables.push(e)}),this._setCulling(!1),this._paintAll()}_buildGlobe(e,t){let n=z.globe.radius,r=new h;r.position.copy(this.globeCenter);let i=new h;i.rotation.set(.12,0,.36);let s=new h,c=new h;i.add(s),r.add(i,c);let l={uTime:{value:0},uOpacity:{value:0},uViewH:this._uViewH,uHead:{value:new B().copy(bt)}},u=e.dots,f=[],p=[],m=[],g=[],_=[],v=[],y=[],b=Math.PI*(3-Math.sqrt(5));for(let e=0;e<u;e++){let r=1-2*(e+.5)/u,i=Math.sqrt(1-r*r),a=e*b,o=new B(Math.cos(a)*i,r,Math.sin(a)*i),s=Math.asin(r),c=Math.atan2(o.z,o.x),l=Ct(.2,.45,Math.sin(c+.6)*Math.cos(s*2.1-.3)+.55*Math.sin(c*2.3-s*1.7+1.9)+.35*Math.cos(c*4.1+s*3.3-.7)-Math.max(0,Math.abs(s)-1.05)*2.5);f.push(o.x*n,o.y*n,o.z*n),p.push(l>.5?.13:.075),m.push(0),g.push(t()),_.push(l),y.push(o),l>.5&&Math.abs(s)<1&&v.push(e)}let x=[];for(let r=0;r<e.arcs&&v.length>1;r++){let i=0,o=0,s=0;for(let e=0;e<60&&(i=v[Math.floor(t()*v.length)],o=v[Math.floor(t()*v.length)],s=y[i].angleTo(y[o]),!(s>.6&&s<1.9));e++);if(!(s>.05))continue;let c=y[i],l=y[o],u=Math.sin(s),d=[];for(let e=0;e<=24;e++){let t=e/24,r=1+(.06+.2*s/Math.PI)*Math.sin(Math.PI*t),i=new B().addScaledVector(c,Math.sin((1-t)*s)/u).addScaledVector(l,Math.sin(t*s)/u).normalize().multiplyScalar(n*r);d.push(i)}let h=r/e.arcs+t()*.08,b=new se(new _e(d),e.arcSeg,.035,e.arcRad,!1);b.setAttribute(`aArc`,new a(new Float32Array(b.attributes.position.count).fill(h),1)),x.push(b);for(let[e,t]of[[c,1],[l,2]])f.push(e.x*n*1.01,e.y*n*1.01,e.z*n*1.01),p.push(.5),m.push(t),g.push(h),_.push(1)}let S=new D;S.setAttribute(`position`,new a(f,3)),S.setAttribute(`aSize`,new a(p,1)),S.setAttribute(`aKind`,new a(m,1)),S.setAttribute(`aPhase`,new a(g,1)),S.setAttribute(`aLand`,new a(_,1));let C=new d(S,J(l,Qt,$t));C.onBeforeRender=this._setViewH;let w=[],T=e.circle;for(let t=1;t<=e.lat;t++){let r=-Math.PI/2+t*Math.PI/(e.lat+1),i=Math.sin(r)*n,a=Math.cos(r)*n;for(let e=0;e<T;e++){let t=e/T*Math.PI*2,n=(e+1)/T*Math.PI*2;w.push(Math.cos(t)*a,i,Math.sin(t)*a,Math.cos(n)*a,i,Math.sin(n)*a)}}let E=T>>1;for(let t=0;t<e.lon;t++){let r=t/e.lon*Math.PI*2,i=Math.cos(r),a=Math.sin(r);for(let e=0;e<E;e++){let t=-Math.PI/2+e/E*Math.PI,r=-Math.PI/2+(e+1)/E*Math.PI;w.push(i*Math.cos(t)*n,Math.sin(t)*n,a*Math.cos(t)*n,i*Math.cos(r)*n,Math.sin(r)*n,a*Math.cos(r)*n)}}let O=new D;O.setAttribute(`position`,new a(w,3));let A=new o(O,J(l,en,tn));if(s.add(A,C),x.length){let e=new W(ie(x),J(l,an,on));x.forEach(e=>e.dispose()),s.add(e)}let j=[[1.24,-.35,0,.25,.05],[1.38,.55,.6,0,-.037],[1.52,.12,0,-.5,.028]].slice(0,e.rings).map(([t,r,i,o,s])=>{let c=new k(n*t,.024,4,e.ringSeg);return c.rotateX(Math.PI/2+r),c.rotateY(i),c.rotateZ(o),c.setAttribute(`aSpeed`,new a(new Float32Array(c.attributes.position.count).fill(s),1)),c}),M=new W(ie(j),J(l,nn,rn));j.forEach(e=>e.dispose()),c.add(M);let N=new W(new me(n*1.015,e.atmo[0],e.atmo[1]),J(l,sn,cn));r.add(N),this.globe={root:r,spin:s,rings:c,u:l}}_buildBarrier(e){let t=z.barrier,r=t.width/2,i=t.height/2;this._bend=2.4;let a=new h;a.position.set(0,t.cy,t.z);let o=new s(t.width,t.height,e.wallSeg,1),c=o.attributes.position;for(let e=0;e<c.count;e++){let t=c.getX(e)/r;c.setZ(e,-this._bend*t*t)}o.computeBoundingSphere();let l=At(e.emblem,e.emblem),u=new he(l);u.anisotropy=e.aniso,this.rips=Array.from({length:4},()=>new H(0,0,-100,0));let d={uTime:{value:0},uOpacity:{value:0},uDenied:{value:0},uHalf:{value:new M(r,i)},uRip:{value:this.rips},uShatter:{value:new H(0,0,0,0)},uPress:{value:new B(0,0,0)},uEmblemRect:{value:new B(0,.4,3.5)},uEmblem:{value:u}},f=new W(o,J(d,kt,ln,{side:2,forceSinglePass:!0})),p=-6-t.cy,m=i,g=[-1,1].map(e=>{let t=new I(.14,m-p,.14);return t.translate(e*(r+.1),(m+p)/2,-this._bend),t}),_=new n({color:new U(0,0,0),transparent:!0,depthWrite:!1,blending:2,fog:!1}),v=new W(ie(g),_);g.forEach(e=>e.dispose()),a.add(f,v),this.barrier={root:a,wall:f,pylons:v,pylonMat:_,u:d,emblemCanvas:l,emblemTex:u,hw:r,hh:i,rip:0,denied:0,kick:0,shatterT:-1,broken:!1}}_buildLayers(e){let t=z.layers,n=new h,r=e.panel,i=Math.round(r*t.height/t.width),c={uTime:{value:0}},l=[];this._gates=[],Kt.forEach((a,o)=>{let u=At(r,i),d=jt(u,!0,e.aniso),f={uMap:{value:d},uOpacity:{value:0},uTime:c.uTime,uGlitch:{value:0},uSeed:{value:o*17.31+3.7},uSize:{value:new M(t.width,t.height)}},p=new _({uniforms:f,vertexShader:Ot,fragmentShader:un,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:2,forceSinglePass:!0}),m=new W(new s(t.width,t.height),p),h=t.z[o];m.position.set(a.x,a.y,h),m.rotation.y=-a.x*.02,n.add(m),l.push({mesh:m,u:f,canvas:u,tex:d,x:a.x,y:a.y,z:h,glitch:0});let g=a.x<0?1:-1;this._gates.push(new B(a.x+g*(t.width/2+3.2),a.y,h))});let u=[],d=[],f=[];for(let e=0;e<l.length-1;e++){let t=l[e],n=l[e+1],r=(t.x+n.x)/2;for(let i of[-.9,.9]){u.push(r+i,t.y-2.2,t.z+.05,r+i,n.y-2.2,n.z-.05),d.push(0,1);let a=(e*.37+(i>0?.5:0))%1;f.push(a,a)}}let p=new D;p.setAttribute(`position`,new a(u,3)),p.setAttribute(`aT`,new a(d,1)),p.setAttribute(`aSeed`,new a(f,1));let m={uTime:c.uTime,uOpacity:{value:0}},g=new o(p,J(m,dn,fn));n.add(g),this.layers={root:n,panels:l,links:g,lu:m,shared:c,pw:r,ph:i}}_buildMonument(e){let t=z.monument,r=new h;r.position.fromArray(t.pos);let i=new h;r.add(i);let o=t.width/2,c=o*.8125,l=.9,d=.72,f=t.height,p=f-1.1,m=[[-o,0,l],[o,0,l],[o,0,-.9],[-o,0,-.9]].map(e=>new B(...e)),g=[[-c,p,d],[c,p,d],[c,p,-.72],[-c,p,-.72]].map(e=>new B(...e)),v=new B(0,f,0),b=[],x=[],S=(e,...t)=>t.forEach(t=>{b.push(t.x,t.y,t.z),x.push(e)});for(let e=0;e<4;e++){let t=(e+1)%4;S(+(e===0),m[e],m[t],g[t],m[e],g[t],g[e]),S(0,g[e],g[t],v)}let C=new D;C.setAttribute(`position`,new a(b,3)),C.setAttribute(`aFace`,new a(x,1));let w=e.face,T=At(w,Math.round(w*Yt/$)),E=jt(T,!0,e.aniso),O={uOpacity:{value:0},uTime:{value:0},uGuard:{value:0},uMap:{value:E},uDims:{value:new B(o,c,p)}},k=new W(C,new _({uniforms:O,vertexShader:pn,fragmentShader:mn,transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));k.renderOrder=-1;let A=new B(0,1,0),j=new u,M=new B,N=[],P=(e,t)=>{M.subVectors(t,e);let n=M.length(),r=new y(.035,.035,n,6,1,!0);r.deleteAttribute(`normal`),r.deleteAttribute(`uv`),r.applyQuaternion(j.setFromUnitVectors(A,M.normalize())),r.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),N.push(r)};for(let e=0;e<4;e++){let t=(e+1)%4;P(m[e],g[e]),P(g[e],g[t]),P(g[e],v),P(m[e],m[t])}let ee=new n({color:new U(0,0,0),transparent:!0,depthWrite:!1,blending:2,fog:!1}),F=new W(ie(N),ee);N.forEach(e=>e.dispose());let I=new ae(new de({map:It(),color:new U(0,0,0),transparent:!0,depthWrite:!1,blending:2,fog:!1}));I.position.copy(v),i.add(k,F,I);let te={uOpacity:{value:0},uTime:O.uTime,uGuard:O.uGuard},L=new W(new s(14,14),J(te,kt,hn));L.rotation.x=-Math.PI/2,L.position.y=.05;let ne=new y(3.6,2.7,22,e.beam,1,!0);ne.translate(0,11,0);let R={uOpacity:{value:0},uTime:O.uTime,uGuard:O.uGuard,uHeight:{value:22}},re=new W(ne,J(R,gn,_n));r.add(L,re),this.monument={root:r,rise:i,body:k,bu:O,edges:F,edgeMat:ee,faceCanvas:T,faceTex:E,glow:I,ring:L,ru:te,beam:re,beamU:R,guard:0}}_paintAll(){Jt(this.barrier.emblemCanvas),this.barrier.emblemTex.needsUpdate=!0,this.layers.panels.forEach((e,t)=>{qt(e.canvas,t),e.tex.needsUpdate=!0}),Zt(this.monument.faceCanvas),this.monument.faceTex.needsUpdate=!0}async paint(){if(typeof document<`u`&&document.fonts)try{await Promise.race([Promise.all(_t.map(e=>document.fonts.load(e))),new Promise(e=>setTimeout(e,2500))])}catch{}this._paintAll(),this._warm=Math.max(this._warm,2),this._setCulling(!1)}_setCulling(e){for(let t=0;t<this._renderables.length;t++)this._renderables[t].frustumCulled=e}setActive(e){e&&!this.props[e]&&(e=null),this.active=e||null;for(let e of this._list)e.target=+(e.name===this.active)}update(e,t,n){this._time=t;let r=n&&n.dragonHead?n.dragonHead:bt,i=e/mt,a=this._warm>0;this._warming=a,a&&(this._warm--,this._warm===0&&this._setCulling(!0));for(let n=0;n<this._list.length;n++){let o=this._list[n];o.fade<o.target?o.fade=Math.min(o.target,o.fade+i):o.fade>o.target&&(o.fade=Math.max(o.target,o.fade-i));let s=o.fade>.001;o.group.visible=s||a,s||a?o.update(e,t,s?o.fade*o.fade*(3-2*o.fade):0,r):o.hidden&&o.hidden()}}_updateGlobe(e,t,n,r){let i=this.globe;i.spin.rotation.y=t*.1,i.rings.rotation.y=-t*.03,i.root.scale.setScalar(.9+.1*n),i.u.uTime.value=t,i.u.uOpacity.value=n,i.u.uHead.value.copy(r)}_updateBarrier(e,t,n,r){let i=this.barrier,a=i.u;a.uTime.value=t,a.uOpacity.value=n,i.denied=Math.max(0,i.denied-e/1.3);let o=Math.sin(t*53)>-.3?1:.3;a.uDenied.value=Ct(0,.35,i.denied)*o,i.kick*=Math.exp(-e*4);let s=r.x-i.root.position.x,c=r.y-i.root.position.y,l=s/i.hw,u=r.z-(i.root.position.z-this._bend*l*l),d=+(Math.abs(s)<i.hw+2&&Math.abs(c)<i.hh+2);a.uPress.value.set(s,c,(1-Ct(1,7,Math.abs(u)))*d),i.shatterT>=0&&t-i.shatterT>1.1&&(i.broken=!0,i.wall.visible=!1);let f=(i.broken?.35+(Math.sin(t*31)>.6?.25:0):1)*(1+i.kick*1.5);i.pylonMat.color.copy(yt).multiplyScalar(2.2*n*f)}_barrierHidden(){let e=this.barrier;(e.broken||e.shatterT>=0||e.denied>0)&&this.barrierReset()}_updateLayers(e,t,n,r){let i=this.layers;i.shared.uTime.value=t,i.lu.uOpacity.value=n;let a=i.panels.length,o=z.layers.width/2,s=z.layers.height/2;for(let c=0;c<a;c++){let l=i.panels[c],u=St((n-c*.07)/(1-(a-1)*.07));u=u*u*(3-2*u),l.mesh.visible=u>.001||this._warming,l.mesh.position.z=l.z-(1-u)*3.5,l.mesh.position.y=l.y+Math.sin(t*.6+c*1.3)*.12,l.u.uOpacity.value=u;let d=Math.max(Math.abs(r.x-l.x)-o,0),f=Math.max(Math.abs(r.y-l.y)-s,0),p=r.z-l.z,m=1-Ct(1.5,5,Math.sqrt(d*d+f*f+p*p));l.glitch+=(m-l.glitch)*(1-Math.exp(-e*(m>l.glitch?18:3))),l.u.uGlitch.value=l.glitch<.003?0:l.glitch}}_updateMonument(e,t,n,r){let i=this.monument,a=z.monument;i.rise.position.y=-(1-wt(n))*2.5;let o=r.x-a.pos[0],s=r.z-a.pos[2],c=(1-Ct(4.5,11,Math.sqrt(o*o+s*s)))*(r.y<this.monumentTop.y+6?1:.5);i.guard+=(c-i.guard)*(1-Math.exp(-e*4)),i.bu.uTime.value=t,i.bu.uGuard.value=i.guard,i.bu.uOpacity.value=n,i.body.material.depthWrite=n>.6,i.ru.uOpacity.value=n,i.beamU.uOpacity.value=n,i.edgeMat.color.copy(yt).multiplyScalar((1.6+.25*Math.sin(t*1.7)+i.guard*1.2)*n),i.glow.material.color.copy(yt).multiplyScalar((1.4+i.guard)*n),i.glow.scale.setScalar(2.4+.3*Math.sin(t*2)+i.guard)}barrierImpact(e,t=1){let n=this.barrier;if(n.broken||n.shatterT>=0)return;let r=this._tmp.copy(e);n.wall.updateWorldMatrix(!0,!1),n.wall.worldToLocal(r),n.u.uRip.value[n.rip].set(r.x,r.y,this._time,t),n.rip=(n.rip+1)%4,n.denied=1,n.kick=Math.max(n.kick,t)}barrierShatter(e){let t=this.barrier;if(t.broken||t.shatterT>=0)return;let n=this._tmp.copy(e);t.wall.updateWorldMatrix(!0,!1),t.wall.worldToLocal(n),t.shatterT=this._time,t.u.uShatter.value.set(n.x,n.y,this._time,1),t.u.uRip.value[t.rip].set(n.x,n.y,this._time,2),t.rip=(t.rip+1)%4,t.kick=2}barrierReset(){let e=this.barrier;e.broken=!1,e.shatterT=-1,e.denied=0,e.kick=0,e.wall.visible=!0,e.u.uShatter.value.set(0,0,0,0),e.u.uDenied.value=0;for(let t of e.u.uRip.value)t.set(0,0,-100,0)}layerGates(){return this._gates}},yn=class extends ke{constructor(...e){super(...e),this.scale=.5}setSize(e,t){super.setSize(Math.max(64,Math.round(e*this.scale)),Math.max(64,Math.round(t*this.scale)))}},bn=1.6,xn=[{maxPr:1.75,samples:4,bloom:.5,fur:1},{maxPr:1.1,samples:0,bloom:.42,fur:.62},{maxPr:.9,samples:0,bloom:.34,fur:.5}],Sn={uniforms:{tDiffuse:{value:null},uTime:{value:0},uExposure:{value:1},uWarm:{value:0},uVignette:{value:1},uGrain:{value:.045},uAberration:{value:.02},uFlash:{value:0},uFade:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime, uExposure, uWarm, uVignette, uGrain, uAberration, uFlash, uFade;
    varying vec2 vUv;
    vec3 RRTAndODTFit(vec3 v) {
      vec3 a = v * (v + 0.0245786) - 0.000090537;
      vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
      return a / b;
    }
    vec3 aces(vec3 color) {
      const mat3 inM = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
      const mat3 outM = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
      color *= uExposure / 0.6;
      return clamp(outM * RRTAndODTFit(inM * color), 0.0, 1.0);
    }
    vec3 toSRGB(vec3 c) {
      return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
    }
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 c = vUv - 0.5;
      float r2 = dot(c, c);
      vec2 off = c * r2 * uAberration;
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      col = mix(col, col * vec3(1.35, 0.92, 0.62) + vec3(0.02, 0.008, 0.0), uWarm);
      col = aces(col);
      col *= mix(1.0, smoothstep(0.95, 0.15, r2 * 2.2), uVignette * 0.85);
      col = toSRGB(col);
      col += (hash(vUv * 931.0 + fract(uTime * 17.0)) - 0.5) * uGrain;
      col = mix(col, vec3(0.93, 0.97, 1.0), uFlash);
      col *= 1.0 - uFade;
      gl_FragColor = vec4(col, 1.0);
    }`};function Cn(e){let t=new E,n=new _({side:1,vertexShader:`varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
      varying vec3 vD;
      void main(){
        vec3 d = normalize(vD);
        vec3 c = mix(vec3(0.02,0.03,0.05), vec3(0.16,0.25,0.42), smoothstep(-0.3, 0.6, d.y));
        c += vec3(0.8,0.9,1.0) * pow(max(dot(d, normalize(vec3(-0.3, 0.45, -0.85))), 0.0), 24.0) * 3.5;
        c += vec3(0.25,0.45,0.8) * pow(max(dot(d, vec3(0.0,0.1,-1.0)), 0.0), 3.0) * 0.5;
        gl_FragColor = vec4(c, 1.0);
      }`});t.add(new W(new me(10,32,16),n));let r=new ee(e),i=r.fromScene(t,.02);return r.dispose(),i.texture}var wn=class{constructor(e,{tier:n=0}={}){this.tier=n;let r=xn[n],a=new re({canvas:e,antialias:!1,stencil:!1,powerPreference:`high-performance`});a.toneMapping=0,a.outputColorSpace=w,this.renderer=a,this.basePr=Math.min(window.devicePixelRatio||1,r.maxPr),this.renderScale=1,a.setPixelRatio(this.basePr);let o=new E;o.fog=new i(`#0e1828`,.0062),o.environment=Cn(a),this.scene=o,this.camera=new C(40,1,.1,600),this.camera.position.set(0,2,46),this.screenWorld=new lt({tier:n}),this.screenWorld.bake(a),this.theater=new pt({tier:n}),this.sets=new vn({tier:n}),this.dragon=new pe({tier:n,scale:bn}),this.fx=new et({tier:n}),o.add(this.screenWorld.group,this.theater.group,this.sets.group,this.dragon.group,this.fx.group),this.key=new ge(`#bcd6ff`,2.6),this.key.position.set(-14,22,-30),this.fill=new ge(`#5f8fd0`,.8),this.fill.position.set(12,6,40),this.hemi=new t(`#3a5784`,`#05070b`,.55),o.add(this.key,this.fill,this.hemi);let s=new N(4,4,{type:R,samples:r.samples});this.composer=new Ee(a,s),this.composer.addPass(new De(o,this.camera)),this.bloom=new yn(new M(256,256),.8,.55,.9),this.bloom.scale=r.bloom,this.composer.addPass(this.bloom),this.final=new Ce(Sn),this.composer.addPass(this.final),this.dragon.setFurDensity(r.fur),this.state={flash:0,whiteFlash:0,bloom:.8,exposure:1,warm:0,fade:0,lightningRate:.1,calm:0},this._flashT=0,this._flashStrength=1,this._nextFlash=4,this.onThunder=null,this.time=0,this._hits=[],this._hitPool=Array.from({length:4},()=>({x:0,y:0,strength:0,radius:0})),this.resize()}get pixelRatio(){return this.basePr*this.renderScale}setTier(e){if(e=Math.max(0,Math.min(xn.length-1,e)),e===this.tier)return!1;this.tier=e;let t=xn[e];for(let e of[this.composer.renderTarget1,this.composer.renderTarget2])e.samples!==t.samples&&(e.samples=t.samples,e.dispose());return this.bloom.scale=t.bloom,this.dragon.setFurDensity(t.fur),this.fx.setTier&&this.fx.setTier(e),this.basePr=Math.min(window.devicePixelRatio||1,t.maxPr),this.resize(!0),!0}setRenderScale(e){e=Math.max(.5,Math.min(1,e)),!(Math.abs(e-this.renderScale)<.02)&&(this.renderScale=e,this.resize())}resize(e=!1){let t=this.renderer.domElement,n=t.clientWidth||window.innerWidth,r=t.clientHeight||window.innerHeight,i=this.pixelRatio;(e||n!==this._w||r!==this._h||i!==this._pr)&&(this._w=n,this._h=r,this._pr=i,this.renderer.setPixelRatio(i),this.renderer.setSize(n,r,!1),this.composer.setPixelRatio(i),this.composer.setSize(n,r),this.camera.aspect=n/r,this.camera.updateProjectionMatrix(),this.fx.setPixelRatio&&this.fx.setPixelRatio(i),this.fx.setViewportHeight&&this.fx.setViewportHeight(r*i))}lightning(e=1){this._flashT=1e-4,this._flashStrength=e,nt.uFlashX.value=.2+Math.random()*.6,this.onThunder&&this.onThunder(e,e>1.2?.12:.35+Math.random()*.65)}_updateLightning(e){let t=this.state;this._nextFlash-=e,this._nextFlash<=0&&(t.lightningRate>0&&this.lightning(.5+Math.random()*.6),this._nextFlash=3+Math.random()*(1/Math.max(t.lightningRate,.02)));let n=0;if(this._flashT>0){this._flashT+=e;let t=this._flashT;n=Math.exp(-t*9)+.7*Math.exp(-(((t-.18)*14)**2))+.4*Math.exp(-(((t-.42)*10)**2)),n*=this._flashStrength,t>1.2&&(this._flashT=0)}t.flash=n}_screenHits(){let e=this.dragon.P,t=this.dragon.radius,n=this._hits;n.length=0;for(let r=0;r<e.length-1&&n.length<4;r++){let i=e[r].z-j.z,a=e[r+1].z-j.z;if(i*a<=0&&i!==a){let o=i/(i-a),s=this._hitPool[n.length];s.x=e[r].x+(e[r+1].x-e[r].x)*o,s.y=e[r].y+(e[r+1].y-e[r].y)*o,s.strength=1,s.radius=t[r]*1.05,n.push(s),r+=6}}return n}render(e){this.time+=e;let t=this.time,n=this.state;this._updateLightning(e),nt.uTime.value=t,nt.uFlash.value=n.flash,nt.uCalm.value=n.calm,ue.uTime.value=t,this.key.intensity=2.6+n.flash*3.5,te.uRimStrength.value=.5+n.flash*.7,this.camera.updateMatrixWorld(),ue.uLightDir.value.copy(this.key.position).normalize().transformDirection(this.camera.matrixWorldInverse),this.theater.update(e,t,this._screenHits(),n.flash),this.bloom.strength=n.bloom;let r=this.final.uniforms;r.uTime.value=t,r.uExposure.value=n.exposure,r.uWarm.value=n.warm,r.uFlash.value=n.whiteFlash,r.uFade.value=n.fade,this.composer.render(e)}};export{bn as DRAGON_SCALE,xn as TIERS,wn as World};