const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./babylon-OsZUAeS7.js","./rolldown-runtime-BpQH8Ho1.js","./mmd-qR8NzYir.js"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-BpQH8Ho1.js";import{$ as t,B as n,Bt as r,D as i,E as a,Et as o,Ft as s,H as c,Ht as l,I as u,It as d,K as f,L as p,Mt as m,Ot as h,Q as g,R as _,Rt as v,S as y,Tt as b,U as x,Ut as S,V as C,Vt as w,Wt as T,X as E,Z as D,_ as O,a as k,at as ee,b as te,c as ne,cn as A,d as re,dn as j,dt as M,f as N,g as ie,ht as ae,i as oe,it as P,l as se,ln as F,m as ce,nt as le,p as ue,pn as I,pt as de,q as fe,rt as pe,s as me,st as he,u as ge,un as _e,ut as ve,v as ye,y as be,z as xe}from"./babylon-OsZUAeS7.js";import{a as Se,c as Ce,d as we,f as Te,i as Ee,l as De,n as Oe,r as ke,s as Ae,u as je}from"./mmd-qR8NzYir.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var L=new class{buf=[];listeners=[];max=5e3;bridge=null;setBridge(e){this.bridge=e}info(e){this.log(`info`,e)}warn(e){this.log(`warn`,e)}error(e){this.log(`error`,e)}_lastSig=``;_lastSigAt=0;_lastSigCount=0;log(e,t){let n=String(t).slice(0,2e3),r=Date.now();{let t=e+`|`+n;if(t===this._lastSig&&r-this._lastSigAt<1e3){this._lastSigCount++;let e=this.buf[this.buf.length-1];if(e&&e.msg.startsWith(n)){e.msg=n+`（1s 内重复 ×${this._lastSigCount}）`,this.scheduleNotify();return}}this._lastSig=t,this._lastSigAt=r,this._lastSigCount=1}let i=new Date().toLocaleTimeString(`en-GB`,{hour12:!1}),a={time:i,level:e,msg:n};this.buf.push(a),this.buf.length>this.max&&this.buf.shift();let o=e===`error`?`color:#ff5c7a`:e===`warn`?`color:#ffc266`:`color:#8a90a5`;this.bridge||console.log(`%c[${e.toUpperCase()}] ${a.msg}`,o),this.queueAppend(`[${i}][${e.toUpperCase()}] ${a.msg}`),this.scheduleNotify()}appendQueue=[];appendTimer=null;queueAppend(e){this.bridge&&(this.appendQueue.push(e),!this.appendTimer&&(this.appendTimer=setTimeout(()=>{this.appendTimer=null;let e=this.appendQueue;if(this.appendQueue=[],e.length)try{let t=this.bridge;if(typeof t.appendLogBatch==`function`)t.appendLogBatch(e.join(`
`));else for(let t of e)this.bridge?.appendLog(t)}catch{}},100)))}notifyScheduled=!1;scheduleNotify(){if(this.notifyScheduled)return;this.notifyScheduled=!0;let e=()=>{this.notifyScheduled=!1;let e=this.snapshot();this.listeners.forEach(t=>t(e))},t=globalThis.requestAnimationFrame;typeof t==`function`?t(e):setTimeout(e,100)}snapshot(){return[...this.buf]}count(){return this.buf.length}clear(){this.buf=[],this.listeners.forEach(e=>e([]))}exportText(){return this.buf.map(e=>`[${e.time}][${e.level.toUpperCase()}] ${e.msg}`).join(`
`)||`(empty)`}onChange(e){this.listeners.push(e)}installGlobalHooks(){window.addEventListener(`error`,e=>{let t=e.message||`unknown error`,n=e.filename?` @ ${e.filename.split(`/`).pop()}:${e.lineno}`:``;this.error(`JS Error: ${t}${n}`),this.maybeSaveCrashLog(t+n)}),window.addEventListener(`unhandledrejection`,e=>{let t=e.reason,n=t instanceof Error?`${t.message}\n${t.stack??``}`:String(t);this.error(`Unhandled Rejection: ${n}`),this.maybeSaveCrashLog(n)})}lastCrashSaveAt=0;lastCrashSig=``;maybeSaveCrashLog(e){let t=Date.now();if(!(e===this.lastCrashSig&&t-this.lastCrashSaveAt<6e4)&&!(t-this.lastCrashSaveAt<3e3)){this.lastCrashSaveAt=t,this.lastCrashSig=e;try{this.bridge?.saveCrashLog(this.exportText())}catch{}}}};function Me(e){let r=new le(e,!0,{stencil:!0,antialias:!0,alpha:!0,preserveDrawingBuffer:!1,powerPreference:`high-performance`,doNotHandleContextLost:!0},!0),i=new s(r);i.clearColor=new F(.04,.05,.09,1),i.ambientColor=new A(.2,.2,.24);let a=new pe(`cam`,-Math.PI/2,1.32,38,new I(0,10,0),i);a.attachControl(e,!0),a.lowerRadiusLimit=1.5,a.upperRadiusLimit=160,a.minZ=.1,a.wheelDeltaPercentage=.01,a.pinchDeltaPercentage=.008,a.panningSensibility=80,a.inertia=.9,a.fov=.8;let o=new D(`hemi`,new I(.2,1,.1),i);o.intensity=.7,o.groundColor=new A(.18,.18,.22),o.specular=new A(0,0,0);let u=new x(`dir`,new I(-.4,-1,.45),i);u.position=new I(25,45,25),u.intensity=1.2,u.autoUpdateExtends=!1,u.autoCalcShadowZBounds=!1;let d=new c(2048,u);d.usePercentageCloserFiltering=!0,d.filteringQuality=c.QUALITY_MEDIUM,d.bias=.01,d.normalBias=.05,d.frustumEdgeFalloff=.1;let f=P.CreateGround(`ground`,{width:240,height:240,subdivisions:1},i);f.position.y=-.02,f.receiveShadows=!0,f.isPickable=!1;let p=new k(`gGrid`,i);p.mainColor=new A(.09,.1,.16),p.lineColor=new A(.42,.36,.95),p.gridRatio=2,p.majorUnitFrequency=8,p.minorUnitVisibility=.4,p.opacity=.98,p.backFaceCulling=!1,p.useHorizonFade=!0,p.useMultiScale=!0,p.gridRatio=4,p.minorUnitVisibility=.22,p.gridThicknessModifier=.8;let m=new t(`gChecker`,i);m.diffuseTexture=Ne(i),m.specularColor=new A(.03,.03,.03);let h=new t(`gSolid`,i);h.diffuseColor=new A(.11,.12,.19),h.specularColor=new A(.04,.04,.05);let g=new t(`gStudio`,i);g.diffuseColor=new A(.86,.87,.91),g.specularColor=new A(.25,.25,.28);let _=new t(`gCarpet`,i);_.diffuseColor=new A(.47,.33,.27),_.specularColor=new A(.05,.04,.04);let v=new t(`gGrass`,i);v.diffuseColor=new A(.2,.41,.16),v.specularColor=new A(.07,.1,.06);let y=new t(`gReflect`,i);y.diffuseColor=new A(.3,.33,.4),y.specularColor=new A(.85,.87,.92),y.specularPower=128,f.material=p;let b=P.CreateBox(`skybox`,{size:400},i),S=new oe(`skyMat`,i);S.backFaceCulling=!1,S.inclination=.7,S.azimuth=.25,S.luminance=1.4,S.turbidity=4,S.rayleigh=.9,S.mieCoefficient=.005,S.mieDirectionalG=.82,b.material=S,b.infiniteDistance=!0;let C=new E(i,6);C.xAxis.setEnabled(!1),C.yAxis.setEnabled(!1),C.zAxis.setEnabled(!1);let w=new re(`dp`,!0,i,[a]);w.samples=4,w.fxaaEnabled=!1,w.bloomEnabled=!1,w.bloomThreshold=.82,w.bloomWeight=.4,w.bloomScale=.5,w.bloomKernel=48;let T=i.imageProcessingConfiguration;T.toneMappingEnabled=!0,T.toneMappingType=l.TONEMAPPING_ACES,T.exposure=1,T.contrast=1,T.vignetteEnabled=!1;let O=new n(i);return i.skipPointerMovePicking=!0,O.usePointerToAttachGizmos=!1,O.positionGizmoEnabled=!1,O.rotationGizmoEnabled=!1,O.scaleGizmoEnabled=!1,O.attachableMeshes=null,r.runRenderLoop(()=>i.render()),function(){try{let v=localStorage.getItem(`mmd_fps_cap`),c=v===null||v===``?90:Number(v);c>0&&isFinite(c)&&Hf({scene:i},c)}catch(e){}}(),window.addEventListener(`resize`,()=>r.resize()),L.info(`Scene ready (Babylon ${le.Version}, ${r.webGLVersion>=2?`WebGL2`:`WebGL1`})`),{engine:r,scene:i,canvas:e,camera:a,dirLight:u,hemiLight:o,shadows:d,pipeline:w,gizmo:O,ground:f,groundMatGrid:p,groundMatChecker:m,groundMatSolid:h,groundMatStudio:g,groundMatCarpet:_,groundMatGrass:v,groundMatReflect:y,skybox:b,skyMat:S,axes:C}}function Ne(e){let t=new g(`checker`,{width:512,height:512},e,!0),n=t.getContext();for(let e=0;e<8;e++)for(let t=0;t<8;t++)n.fillStyle=(t+e)%2==0?`#1a1e2e`:`#222840`,n.fillRect(t*64,e*64,64,64);return t.update(),t.wrapU=M.WRAP_ADDRESSMODE,t.wrapV=M.WRAP_ADDRESSMODE,t.uScale=20,t.vScale=20,t}var Pe=null,Fe=null,Ie={black:[.02,.02,.035],gray:[.34,.35,.4],navy:[.05,.08,.22],wine:[.17,.04,.1],teal:[.03,.15,.15],white:[.82,.83,.86]},Le={hdr_day:`sky/hdr_day.jpg`,hdr_sunset:`sky/hdr_sunset.jpg`,hdr_night:`sky/hdr_night.jpg`,hdr_studio:`sky/hdr_studio.jpg`},Re={wood:[`ground/wood.jpg`,.55,6],marble:[`ground/marble.jpg`,.18,8],concrete:[`ground/concrete.jpg`,.9,10],grass_tex:[`ground/grass.jpg`,1,8],carpet_tex:[`ground/carpet.jpg`,1,8]},ze=new Map,Be=new Map,Ve=new Map;function He(e,t){let n=Be.get(t);if(n)return n;let r=ze.get(t);return r||(r=new te(Le[t],e.scene,256,!1,!1),r.coordinatesMode=f.TEXTURE_SKYBOX_MODE,ze.set(t,r)),n=new p(`skyHDR_`+t,e.scene),n.backFaceCulling=!1,n.reflectionTexture=r,n.albedoColor=new A(0,0,0),n.reflectivityColor=new A(1,1,1),n.microSurface=1,n.disableLighting=!0,n.emissiveColor=new A(0,0,0),Be.set(t,n),L.info(`HDR sky material created: `+t),n}function Ue(e,t){let n=Ve.get(t);if(n)return n;let r=Re[t];if(!r)throw Error(`Unknown ground texture style: `+t);let[i,a,o]=r,s=new M(i,e.scene),c=Xe(e);return s.uScale=s.vScale=Math.max(1,Math.round(c/o)),n=new p(`gTex_`+t,e.scene),n.albedoTexture=s,n.metallic=0,n.roughness=a,n.backFaceCulling=!1,Ve.set(t,n),L.info(`Ground texture material created: `+t+` (tile `+o+`m)`),n}function We(e){let t=Xe(e);for(let[e,n]of Ve){let r=Re[e]?.[2]||8,i=n.albedoTexture;i&&(i.uScale=i.vScale=Math.max(1,Math.round(t/r)))}}function Ge(e,t){Pe=t===`none`?null:t,Ke(e),L.info(`Scene background → `+t)}function Ke(e){let t=e.scene;if(Pe&&Ie[Pe]){e.skybox.setEnabled(!1);let n=Ie[Pe];t.clearColor=new F(n[0],n[1],n[2],1)}else e.skybox.isEnabled()||e.skybox.setEnabled(!0),Fe&&Le[Fe]?e.skybox.material=He(e,Fe):e.skybox.material=e.skyMat,t.clearColor=new F(.04,.05,.09,1)}function qe(e,t,n){let{skybox:r,skyMat:i,scene:a}=e;if(Pe=null,Fe=t,n.classList.remove(`sky-gradient`),Le[t]){let n=He(e,t);r.setEnabled(!0),r.material=n,a.environmentTexture=n.reflectionTexture,a.clearColor=new F(.04,.05,.09,1),L.info(`Sky HDR → `+t+` (IBL on)`);return}if(a.environmentTexture&&=null,r.material!==i&&(r.material=i),t===`gradient`){r.setEnabled(!1),a.clearColor=new F(0,0,0,0),n.classList.add(`sky-gradient`);return}r.isEnabled()||r.setEnabled(!0),a.clearColor=new F(.04,.05,.09,1),t===`noon`?(i.inclination=.66,i.azimuth=.25,i.luminance=1.35,i.turbidity=5,i.rayleigh=1):t===`sunset`?(i.inclination=.02,i.azimuth=.4,i.luminance=.85,i.turbidity=14,i.rayleigh=2.6):t===`night`?(i.inclination=-.4,i.azimuth=.3,i.luminance=.16,i.turbidity=3,i.rayleigh=.4):t===`day`?(i.inclination=.74,i.azimuth=.22,i.luminance=1.55,i.turbidity=3,i.rayleigh=.7,i.mieCoefficient=.004):t===`studio`?(i.inclination=.5,i.azimuth=.2,i.luminance=2.4,i.turbidity=2,i.rayleigh=.25,i.mieCoefficient=.002,i.mieDirectionalG=.7):t===`dawn`?(i.inclination=.12,i.azimuth=.32,i.luminance=.95,i.turbidity=10,i.rayleigh=3,i.mieCoefficient=.006):t===`cloudy`&&(i.inclination=.55,i.azimuth=.25,i.luminance=1.2,i.turbidity=20,i.rayleigh=.5,i.mieCoefficient=.01,i.mieDirectionalG=.6)}function Je(e,t){e.mirrorTexture&&mn(e,!1),e.ground.setEnabled(t!==`none`),t===`grid`?e.ground.material=e.groundMatGrid:t===`checker`?e.ground.material=e.groundMatChecker:t===`solid`?e.ground.material=e.groundMatSolid:t===`studio`?e.ground.material=e.groundMatStudio:t===`carpet`?e.ground.material=e.groundMatCarpet:t===`grass`?e.ground.material=e.groundMatGrass:t===`reflect`?e.ground.material=e.groundMatReflect:Re[t]&&(e.ground.material=Ue(e,t))}function Ye(e,t){let n=Math.max(20,Math.min(4e3,Number.isFinite(t)?t:240)),r=n/240;e.ground.scaling.x=r,e.ground.scaling.z=r,e.ground.scaling.y=1,We(e),L.info(`Ground size → `+n+` (scale `+r.toFixed(2)+`×)`)}function Xe(e){return Math.round(240*(e.ground.scaling.x||1))}function Ze(e){let{scene:t,dirLight:n,ground:r,skybox:i}=e,a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=!1;for(let e of t.meshes){if(!e.isEnabled()||e===r||e===i||e.name.startsWith(`skybox`))continue;let t,n;try{let r=e.getHierarchyBoundingVectors();t=r.min,n=r.max}catch{continue}Number.isFinite(t.x)&&Number.isFinite(n.x)&&(a=Math.min(a,t.x),c=Math.max(c,n.x),o=Math.min(o,t.y),l=Math.max(l,n.y),s=Math.min(s,t.z),u=Math.max(u,n.z),d=!0)}if(!d)return;let f=c-a,p=l-o,m=u-s,h=Math.sqrt(f*f+p*p+m*m);if(!Number.isFinite(h)||h<=0)return;let g=(a+c)/2,_=(o+l)/2,v=(s+u)/2,y=n.direction.clone().normalize();n.position=new I(g,_,v).subtract(y.scale(h)),n.shadowMinZ=h*.2,n.shadowMaxZ=h*2;let b=h*.625+1;n.orthoLeft=-b,n.orthoRight=b,n.orthoTop=b,n.orthoBottom=-b,L.info(`Shadow frustum → diag=`+h.toFixed(1)+` (ortho ±`+b.toFixed(1)+`, z `+(h*.2).toFixed(1)+`~`+(h*2).toFixed(1)+`)`)}function Qe(e,t){let n=Math.min(window.devicePixelRatio||1,3);e.engine.setHardwareScalingLevel(1/(n*t)),L.info(`Resolution scale ${t} (hw scaling ${e.engine.getHardwareScalingLevel().toFixed(2)})`)}function $e(e,t,n){let{scene:r}=e;t?(r.fogMode=s.FOGMODE_EXP2,r.fogDensity=n,r.fogColor=new A(.55,.62,.8)):r.fogMode=s.FOGMODE_NONE}function et(e,t){for(let n of e.scene.materials)n.wireframe=t}function tt(e,t,n=650){let r=e.camera,i={alpha:r.alpha,beta:r.beta,radius:r.radius,target:r.target.clone()},a=performance.now(),o=e=>1-(1-e)**3,s=()=>{let e=Math.min(1,(performance.now()-a)/n),c=o(e);t.alpha!==void 0&&(r.alpha=i.alpha+(t.alpha-i.alpha)*c),t.beta!==void 0&&(r.beta=i.beta+(t.beta-i.beta)*c),t.radius!==void 0&&(r.radius=i.radius+(t.radius-i.radius)*c),t.target&&r.setTarget(I.Lerp(i.target,t.target,c)),e<1&&requestAnimationFrame(s)};requestAnimationFrame(s)}function nt(e,t,n,r){let i=n>.1?n:20,a=r;switch(t){case`front`:tt(e,{alpha:-Math.PI/2,beta:1.45,radius:i*2,target:a.clone()});break;case`side`:tt(e,{alpha:0,beta:1.45,radius:i*2,target:a.clone()});break;case`closeup`:tt(e,{alpha:-Math.PI/2+.3,beta:1.35,radius:i*.65,target:a.add(new I(0,i*.34,0))});break;case`full`:tt(e,{alpha:-Math.PI/2,beta:1.35,radius:i*3.7,target:a.clone()});break;case`top`:tt(e,{alpha:-Math.PI/2,beta:.28,radius:i*2.6,target:a.clone()});break;case`low`:tt(e,{alpha:-Math.PI/2,beta:1.95,radius:i*1.6,target:a.add(new I(0,i*.3,0))})}L.info(`Camera preset: ${t}`)}var rt=null,it=0,at=[],ot=[],st=null;function ct(e,t,n,r){let i=new A(.6,.75,1);try{let e=JSON.parse(r||`{}`);i=new A(e.r??.6,e.g??.75,e.b??1)}catch{}t?(rt||=new x(`rim`,new I(.3,-.4,-1),e.scene),rt.direction=new I(.3,-.4,-1).normalize(),rt.intensity=n,it=n,rt.diffuse=i,rt.specular=i,rt.setEnabled(!0)):rt&&rt.setEnabled(!1),L.info(`Rim light → `+t)}function lt(e){let t=Math.max(0,Number.isFinite(e)?e:0);rt&&rt.isEnabled()&&(rt.intensity=it*(1+t));for(let e=0;e<at.length;e++){let n=at[e];n&&!n.isDisposed()&&(n.intensity=(ot[e]??n.intensity)*(1+t))}}function ut(e,t,n,r){let i=e.pipeline;if(i.depthOfFieldEnabled=t,t)try{let e=i.depthOfField;e&&(e.focusDistance!==void 0&&(e.focusDistance=n),e.fStop!==void 0&&(e.fStop=Math.max(.1,r)),e.focalLength!==void 0&&(e.focalLength=50))}catch{}L.info(`DOF → `+t)}var dt=null;function ft(e,t,n){if(t)dt||(dt=new N(`motionBlur`,e.scene,1,e.camera),dt.motionBlurSamples=32),dt.motionStrength=Math.max(.1,Math.min(2,n));else if(dt){try{dt.dispose(e.camera)}catch{}dt=null}L.info(`Motion blur → `+t+(t?` (strength=`+n.toFixed(2)+`)`:``))}var pt=null,mt=null;function ht(e,t,n){if(t){if(!pt){mt=me.CreateDefaultMesh(`volLightMesh`,e.scene);let t=e.dirLight.direction.clone().normalize().scale(-1);mt.position=t.scale(150),mt.isPickable=!1,mt.infiniteDistance=!0,pt=new me(`volLight`,.5,e.camera,mt,48),pt.decay=.92,pt.weight=.15,pt.density=.85}pt.exposure=Math.max(.02,Math.min(.5,.12*n))}else if(pt){try{pt.dispose(e.camera)}catch{}if(pt=null,mt){try{mt.dispose()}catch{}mt=null}}L.info(`Volumetric light → `+t)}var gt=null,_t=null,vt=null;function yt(e,t){let n=e.scene;if(t){if(vt===t&&gt)return;_t||=n.environmentTexture,gt&&=(gt.dispose(),null),gt=new te(t,n,256,!1,!1),n.environmentTexture=gt,vt=t,L.info(`Environment map → `+t)}else gt&&=(gt.dispose(),null),n.environmentTexture=_t||null,_t=null,vt=null,L.info(`Environment map → off (restored)`)}function bt(e,t,n,r,i){let a=e.pipeline;a.depthOfFieldEnabled=t,t&&a.depthOfField&&(a.depthOfField.focalLength=Math.max(1,n),a.depthOfField.fStop=Math.max(.1,r),a.depthOfField.focusDistance=Math.max(.1,i)),L.info(`DepthOfField(enhanced) → `+t)}var xt=null;function St(e,t,n){if(t)xt||=new ge(`lensFlare`,{edge_blur:0,grain_amount:0,chromatic_aberration:0,distortion:0,blur_noise:!1},e.scene,1,[e.camera]),xt.highlightsGain=Math.max(0,Math.min(3,n*3)),xt.highlightsThreshold=.6;else if(xt){try{xt.dispose()}catch{}xt=null}L.info(`Lens flare → `+t)}function Ct(e,t){e.pipeline.fxaaEnabled=t,L.info(`FXAA → `+t)}var wt=null,Tt={sharpen:ce.SharpenKernel,emboss:ce.EmbossKernel,edge:ce.EdgeDetect0Kernel,blur:ce.GaussianKernel};function Et(e,t,n){if(t){let t=Tt[n]||Tt.sharpen;if(wt&&wt.name===`conv_`+n){wt.kernel=t;return}wt&&=(wt.dispose(),null),wt=new ce(`conv_`+n,t,1,e.camera),L.info(`Convolution → on (`+n+`)`)}else wt&&(wt.dispose(),wt=null,L.info(`Convolution → off`))}function Dt(e,t){let n=e.scene.imageProcessingConfiguration,r={neutral:{temp:0,tint:0,contrast:1,exposure:1,sh:[0,0,0],mid:[0,0,0],hi:[0,0,0]},warm:{temp:-34,tint:4,contrast:1.1,exposure:1.04,sh:[8,6,-4],mid:[4,2,-2],hi:[-2,2,8]},cool:{temp:36,tint:-6,contrast:1.14,exposure:1,sh:[-6,2,12],mid:[-2,0,6],hi:[-4,-2,2]},vintage:{temp:-20,tint:-12,contrast:.94,exposure:1.06,sh:[6,4,-6],mid:[-4,-2,-4],hi:[-6,-4,10]},cinema:{temp:-8,tint:2,contrast:1.22,exposure:1,sh:[-8,4,16],mid:[0,0,0],hi:[10,4,-8]},dusk:{temp:-16,tint:18,contrast:1.16,exposure:.98,sh:[14,-4,10],mid:[6,-2,4],hi:[6,4,-4]},night:{temp:52,tint:-10,contrast:1.18,exposure:.94,sh:[-10,6,22],mid:[-4,2,12],hi:[-6,-2,6]},noir:{temp:0,tint:0,contrast:1.3,exposure:1.02,sh:[-100,-100,-100],mid:[0,0,0],hi:[-100,-100,-100]}}[t];if(!r){L.warn(`Look preset unknown: `+t);return}en(!0);let i=Zt(e);n.colorCurvesEnabled=!0,i.shadowsHue=r.sh[0],i.shadowsSaturation=r.sh[1],i.shadowsDensity=r.sh[2],i.midtonesHue=r.mid[0],i.midtonesSaturation=r.mid[1],i.midtonesDensity=r.mid[2],i.highlightsHue=r.hi[0],i.highlightsSaturation=r.hi[1],i.highlightsDensity=r.hi[2],n.contrast=r.contrast,n.exposure=r.exposure,kt(e,r.temp,r.tint),L.info(`Look preset → `+t)}function Ot(e,t,n){kt(e,t,n),L.info(`White balance → T`+Math.round(t)+` G`+Math.round(n))}function kt(e,t,n){let r=e.scene.imageProcessingConfiguration,i=Math.max(-100,Math.min(100,t)),a=Math.max(-100,Math.min(100,n));r.whiteBalanceEnabled=!0,r.temperature=6500+i*31,r.tint=a}function At(e,t,n,r,i){let a=Zt(e);en(!0),e.scene.imageProcessingConfiguration.colorCurvesEnabled=!0;let o=Math.max(-100,Math.min(100,n)),s=Math.max(-100,Math.min(100,r)),c=Math.max(-100,Math.min(100,i));t===`shadows`?(a.shadowsHue=o,a.shadowsSaturation=s,a.shadowsDensity=c):t===`midtones`?(a.midtonesHue=o,a.midtonesSaturation=s,a.midtonesDensity=c):(a.highlightsHue=o,a.highlightsSaturation=s,a.highlightsDensity=c),L.info(`Color grading `+t+` → H`+Math.round(o)+` S`+Math.round(s)+` D`+Math.round(c))}var jt=null,Mt=null,Nt=17;function Pt(e,t){let n=[],r=1/(e-1);for(let i=0;i<e;i++)for(let a=0;a<e;a++)for(let o=0;o<e;o++){let[e,s,c]=t(o*r,a*r,i*r),l=e=>Math.round(Math.max(0,Math.min(1,e))*4095);n.push(l(e)+` `+l(s)+` `+l(c))}return n.join(`
`)}function Ft(e,t,n,r){let i=.2126*e+.7152*t+.0722*n;return[i+(e-i)*r,i+(t-i)*r,i+(n-i)*r]}function It(e,t,n,r){return[(e-.5)*r+.5,(t-.5)*r+.5,(n-.5)*r+.5]}var Lt=e=>Math.max(0,Math.min(1,e));function Rt(e,t){let n=e.scene.imageProcessingConfiguration;if(!t||t===`none`){if(n.colorGradingEnabled=!1,jt){try{jt.dispose()}catch{}jt=null}Mt&&=(URL.revokeObjectURL(Mt),null),L.info(`Color LUT → none`);return}let r={"teal-orange":(e,t,n)=>{let r=.2126*e+.7152*t+.0722*n,i=Lt(1-r*2),a=Lt(r*2-1),[o,s,c]=Ft(e,t,n,.92);return o+=a*.1,s+=a*.02,c-=a*.1,o-=i*.06,s+=i*.015,c+=i*.12,It(o,s,c,1.1)},"sepia-lux":(e,t,n)=>{let r=.393*e+.769*t+.189*n,i=.349*e+.686*t+.168*n,a=.272*e+.534*t+.131*n,o=1-Lt(1-(.2126*r+.7152*i+.0722*a)*1.6)*.18;return[r*o,i*o,a*o]},"neon-noir":(e,t,n)=>{let r=.2126*e+.7152*t+.0722*n,i=Lt(1-r*2.2),[a,o,s]=Ft(e,t,n,1.15);return a-=i*.1,o-=i*.05,s+=i*.26,a+=Lt(r*2-1)*.12,s-=Lt(r*2-1)*.06,It(a,o,s,1.18)},cyberpunk:(e,t,n)=>{let r=.2126*e+.7152*t+.0722*n,[i,a,o]=Ft(e,t,n,1.22),s=Lt(1-r*2),c=Lt(r*2-1);return i+=s*.16,o+=s*.2,i+=c*.12,o+=c*.14,a-=(s+c)*.03,It(i,a,o,1.14)},"sunset-film":(e,t,n)=>{let[r,i,a]=Ft(e,t,n,.98);return r+=.09,i+=.035,a-=.045,[r*.94+.045,i*.94+.042,a*.94+.05]},arctic:(e,t,n)=>{let r=.2126*e+.7152*t+.0722*n,[i,a,o]=Ft(e,t,n,.88);i-=.055,a+=.012,o+=.085;let s=Lt(r*2-1);return i+=s*.05,a+=s*.06,o+=s*.09,It(i,a,o,1.08)},"faded-mint":(e,t,n)=>{let[r,i,a]=Ft(e,t,n,.72);return r-=.02,i+=.045,a+=.025,[r*.9+.062,i*.9+.068,a*.9+.062]},"candy-pop":(e,t,n)=>{let[r,i,a]=Ft(e,t,n,1.38);return r=r*.86+.12,i=i*.86+.12,a=a*.86+.13,It(r,i,a,1.06)},"bleach-bypass":(e,t,n)=>{let r=.2126*e+.7152*t+.0722*n,[i,a,o]=Ft(e,t,n,1.45);return It(r*.45+i*.55,r*.45+a*.55,r*.45+o*.55,1.32)}}[t];if(!r){L.warn(`Color LUT unknown: `+t);return}let i=Pt(Nt,r);Mt&&=(URL.revokeObjectURL(Mt),null);let a=new Blob([i],{type:`text/plain`});Mt=URL.createObjectURL(a);let s=Mt;if(jt){try{jt.dispose()}catch{}jt=null}o(()=>import(`./babylon-OsZUAeS7.js`).then(e=>e.o).then(r=>{if(s===Mt)try{jt=new r.ColorGradingTexture(s,e.scene),n.colorGradingTexture=jt,n.colorGradingEnabled=!0,L.info(`Color LUT → `+t+` (17³)`)}catch(e){L.error(`Color LUT build failed: `+e)}}),__vite__mapDeps([0,1]),import.meta.url)}function zt(e,t){let n=Math.max(0,Math.min(100,t))/100,r=Zt(e);if(n<=.001){r.shadowsHue=0,r.shadowsSaturation=0,r.highlightsHue=0,r.highlightsSaturation=0,L.info(`Color split → off`);return}en(!0),e.scene.imageProcessingConfiguration.colorCurvesEnabled=!0,r.shadowsHue=-34*n,r.shadowsSaturation=42*n,r.highlightsHue=26*n,r.highlightsSaturation=38*n,L.info(`Color split → `+Math.round(t))}function Bt(e,t,n,r,i,o,s,c){let l=new a(`extra_`+at.length,new I(t,n,r),e.scene);l.intensity=i,l.diffuse=new A(o,s,c),l.specular=new A(o,s,c),at.push(l),ot.push(i),L.info(`Point light #`+at.length+` added`)}function Vt(e){for(let e of at)try{e.dispose()}catch{}at=[],ot=[],L.info(`Extra lights cleared`)}function Ht(e,t){let n=[e.groundMatGrid,e.groundMatChecker,e.groundMatSolid,e.groundMatStudio,e.groundMatCarpet,e.groundMatGrass];for(let e of n)try{let f=e.isFrozen;e.unfreeze(),e.specularColor=t?new A(.4,.4,.45):new A(.04,.04,.05),f&&e.freeze()}catch{}L.info(`Ground reflection → `+t)}var Ut=[],Wt=null,Gt=250,Kt=e=>Math.round(e*1e4)/1e4;function qt(e,t){let n=e.camera,r=t===void 0?!Wt:t;if(r&&!Wt){Ut=[];let t=0;Wt=e.scene.onBeforeRenderObservable.add(()=>{let e=performance.now();e-t<Gt||(t=e,Ut.push({alpha:Kt(n.alpha),beta:Kt(n.beta),radius:Kt(n.radius)}),Ut.length>400&&Ut.shift())}),L.info(`Camera path recording started`)}else if(!r&&Wt){try{e.scene.onBeforeRenderObservable.remove(Wt)}catch{}Wt=null,Ut.push({alpha:Kt(n.alpha),beta:Kt(n.beta),radius:Kt(n.radius)}),L.info(`Camera path recorded: `+Ut.length+` keyframes`)}return!!Wt}function Jt(){return Ut.length}function Yt(e,t,n){st&&(st.cancel=!0);let r=[];try{r=JSON.parse(t||`[]`)}catch{r=[]}if(!r.length&&Ut.length&&(r=Ut),!r.length){L.warn(`Camera path empty (record first with recordCameraPath)`);return}let i=e.camera;if(r.length===1){let e=r[0];e.alpha!==void 0&&(i.alpha=e.alpha),e.beta!==void 0&&(i.beta=e.beta),e.radius!==void 0&&(i.radius=e.radius),L.info(`Camera path set (1 point)`);return}let a={cancel:!1};st=a;let o=performance.now(),s=e=>e<.5?2*e*e:1-(-2*e+2)**2/2,c=()=>{if(a.cancel)return;let e=Math.min(1,(performance.now()-o)/(n*1e3)),t=r.length-1,l=e*t,u=Math.min(t-1,Math.floor(l)),d=l-u,f=r[u],p=r[u+1]||r[u],m=s(d);f.alpha!==void 0&&p.alpha!==void 0&&(i.alpha=f.alpha+(p.alpha-f.alpha)*m),f.beta!==void 0&&p.beta!==void 0&&(i.beta=f.beta+(p.beta-f.beta)*m),f.radius!==void 0&&p.radius!==void 0&&(i.radius=f.radius+(p.radius-f.radius)*m),e<1&&requestAnimationFrame(c)};requestAnimationFrame(c),L.info(`Camera path started (`+r.length+` pts, `+n+`s)`)}var Xt=null;function Zt(e){let t=e.scene.imageProcessingConfiguration;return t.colorCurves||(t.colorCurves=new S,t.colorCurvesEnabled=!0),t.colorCurves}var Qt=!1;function $t(){return Qt}function en(e){Qt=e}function tn(e,t){Zt(e).globalSaturation=Math.max(-100,Math.min(100,t)),L.info(`Saturation → `+t)}function nn(e,t){Zt(e).globalHue=Math.max(-Math.PI,Math.min(Math.PI,t)),L.info(`Hue shift → `+t.toFixed(2))}function rn(e,t,n){let r=e.scene.imageProcessingConfiguration;r.vignetteEnabled=t,t&&(r.vignetteWeight=Math.max(0,n),r.vignetteColor=new F(0,0,0,0),r.vignetteBlendMode=l.VIGNETTEMODE_MULTIPLY),L.info(`Vignette → `+t+` x`+n.toFixed(1))}function an(e,t,n){let r=e.pipeline;r.chromaticAberrationEnabled=t,t&&r.chromaticAberration&&(r.chromaticAberration.aberrationAmount=Math.max(0,n)),L.info(`Chromatic aberration → `+t)}function on(e,t,n){let r=e.pipeline;r.sharpenEnabled=t,t&&r.sharpen&&(r.sharpen.edgeAmount=Math.max(0,n),r.sharpen.colorAmount=1),L.info(`Sharpen → `+t)}function sn(e,t,n){let r=e.pipeline;r.grainEnabled=t,t&&r.grain&&(r.grain.intensity=Math.max(0,n),r.grain.animated=!0),L.info(`Grain → `+t)}function cn(e,t,n){t?(Xt||(Xt=new se(`ssao`,e.scene,{ssaoRatio:.75,blurRatio:.5},[e.camera]),Xt.radius=.6,Xt.samples=8,Xt.expensiveBlur=!1),Xt.totalStrength=Math.max(0,n)):Xt&&=(Xt.dispose(),null),L.info(`SSAO → `+t)}function ln(e,t){let n=e.shadows,r=n.getShadowMap(),i=r&&r.renderList?r.renderList.slice():[];n.dispose();let a=new c(t,e.dirLight);a.usePercentageCloserFiltering=!0,a.filteringQuality=c.QUALITY_MEDIUM,a.bias=.01,a.normalBias=.05,a.frustumEdgeFalloff=.1,e.shadows=a;let o=a.getShadowMap();if(o&&o.renderList)for(let e of i)o.renderList.push(e);for(let t of e.scene.materials)try{t.markDirty(!0)}catch{}L.info(`Shadow quality → `+t+`px (`+i.length+` casters)`)}function un(e,t,n){e.pipeline.bloomThreshold=Math.max(0,t),e.pipeline.bloomKernel=Math.round(Math.max(16,Math.min(128,n))),L.info(`Bloom fine → th=`+t.toFixed(2)+` kernel=`+Math.round(n))}function dn(e,t){let n=e.scene.imageProcessingConfiguration;t===`off`?n.toneMappingEnabled=!1:(n.toneMappingEnabled=!0,n.toneMappingType=t===`film`?l.TONEMAPPING_ACES:l.TONEMAPPING_KHR_PBR_NEUTRAL),L.info(`Tone mapping style → `+t)}var fn=null;function pn(e){let t=[],n=e=>{t.indexOf(e)<0&&e.isEnabled()&&t.push(e)};for(let t of e.scene.meshes)if(t!==e.ground&&t!==e.skybox&&!(t.name===`stage`||t.name.startsWith(`stage`))&&t.isEnabled()){n(t);for(let e of t.getChildMeshes())n(e)}return n(e.skybox),t}function mn(e,n,r){let i=e.ground;if(n){if(!e.mirrorTexture){let n=new _(`groundMirror`,{width:512,height:512},e.scene,!0);n.mirrorPlane=new d(0,-1,0,0),n.adaptiveBlurKernel=16,n.level=.85,e.mirrorTexture=n;let r=new t(`gMirror`,e.scene);r.reflectionTexture=n,r.diffuseColor=new A(.1,.11,.17),r.specularColor=new A(.25,.25,.3),e.groundMatMirror=r}e.preMirrorGroundMat||=i.material,r=r.filter(k=>k===e.skybox||!!G.current&&(k===G.current.mesh||G.current.mesh.getChildMeshes().indexOf(k)>=0)),r&&r.length&&(e.mirrorTexture.renderList=r),i.material=e.groundMatMirror}else e.mirrorTexture&&(e.mirrorTexture.renderList=[],i.material=e.preMirrorGroundMat||e.groundMatGrid,e.preMirrorGroundMat=null);L.info(`Ground mirror → `+n)}function hn(e,t,n){if(t){fn&&fn.dispose(),fn=new ne(`ssrPipe`,e.scene,[e.camera]);let t=n===`high`?{maxSteps:200,step:1,smooth:!0}:n===`mid`?{maxSteps:100,step:2,smooth:!0}:{maxSteps:50,step:4,smooth:!1};fn.maxSteps=t.maxSteps,fn.step=t.step,fn.enableSmoothReflections=t.smooth,fn.thickness=1,fn.selfCollisionNumSkip=2,fn.reflectivityThreshold=.05,fn.blurDispersionStrength=.03,fn.roughnessFactor=.15,fn.maxDistance=60}else fn&&=(fn.dispose(),null);L.info(`SSR → `+t+` (`+n+`)`)}var gn=2,_n=[{sky:`#c8d6e4`,horizon:`#6e7f92`,ground:`#1d2530`,blob:{x:.5,y:.74,r:.42,color:`rgba(255,255,255,0.95)`},hot:{x:.44,y:.8,r:.1,color:`rgba(255,255,255,1)`},bounce:{y:.1,color:`rgba(120,140,165,0.35)`}},{sky:`#8fa2b8`,horizon:`#3c4756`,ground:`#0c1016`,blob:{x:.52,y:.78,r:.22,color:`rgba(255,255,255,1)`},hot:{x:.47,y:.82,r:.055,color:`rgba(255,255,255,1)`},bounce:{y:.08,color:`rgba(90,105,125,0.28)`}},{sky:`#e6ddc8`,horizon:`#8d8272`,ground:`#2b2620`,blob:{x:.5,y:.72,r:.48,color:`rgba(255,250,238,0.98)`},hot:{x:.45,y:.78,r:.13,color:`rgba(255,253,246,1)`},bounce:{y:.12,color:`rgba(150,138,118,0.35)`}}],vn=new Map;function yn(e,t){let n=(t>=0&&t<=2?t:0)|0,r=vn.get(n);if(r)return r;let i=_n[n],a=new g(`fx_wetSphere_${n}`,{width:512,height:512},e,!0),o=a.getContext(),s=o.createLinearGradient(0,512,0,0);if(s.addColorStop(0,i.ground),s.addColorStop(.48,i.horizon),s.addColorStop(1,i.sky),o.fillStyle=s,o.fillRect(0,0,512,512),i.bounce){let e=(1-i.bounce.y)*512,t=o.createLinearGradient(0,512,0,e);t.addColorStop(0,i.bounce.color),t.addColorStop(1,`rgba(0,0,0,0)`),o.fillStyle=t,o.fillRect(0,e,512,512-e)}let c=i.blob.x*512,l=(1-i.blob.y)*512,u=i.blob.r*512,d=o.createRadialGradient(c,l,0,c,l,u);if(d.addColorStop(0,i.blob.color),d.addColorStop(.55,`rgba(255,255,255,0.28)`),d.addColorStop(1,`rgba(255,255,255,0)`),o.fillStyle=d,o.fillRect(0,0,512,512),i.hot){let e=i.hot.x*512,t=(1-i.hot.y)*512,n=i.hot.r*512,r=o.createRadialGradient(e,t,0,e,t,n);r.addColorStop(0,i.hot.color),r.addColorStop(.35,`rgba(255,255,255,0.75)`),r.addColorStop(1,`rgba(255,255,255,0)`),o.fillStyle=r,o.fillRect(0,0,512,512)}return a.update(!1),a.hasAlpha=!1,a.gammaSpace=!1,vn.set(n,a),a}function bn(e,t,n){let r=e;if(r.sphereTexture===void 0&&r.sphereTextureBlendMode===void 0)return;if(r._fxSphereBackup===void 0&&(r._fxSphereBackup={tex:r.sphereTexture??null,mode:typeof r.sphereTextureBlendMode==`number`?r.sphereTextureBlendMode:gn,mult:(r.sphereTextureMultiplicativeColor??new F(1,1,1,1)).clone(),add:(r.sphereTextureAdditiveColor??new F(0,0,0,0)).clone()}),t<=.001){xn(e);return}let i=r.getScene?r.getScene():null;if(!i)return;let a=Math.max(.02,Math.min(1.5,t));r.sphereTexture=yn(i,n),r.sphereTextureBlendMode=gn,r.sphereTextureMultiplicativeColor=new F(a,a,a,1),r.sphereTextureAdditiveColor=new F(0,0,0,0)}function xn(e){let t=e,n=t._fxSphereBackup;n&&(t.sphereTexture=n.tex,t.sphereTextureBlendMode=n.mode,t.sphereTextureMultiplicativeColor=n.mult,t.sphereTextureAdditiveColor=n.add)}var Sn=e(((e,t)=>{(function(n,r){typeof e==`object`&&t!==void 0?r(e):typeof define==`function`&&define.amd?define([`exports`],r):(n=typeof globalThis<`u`?globalThis:n||self,r(n.fastUniqueNumbers={}))})(e,(function(e){var t=function(e){return function(t){var n=e(t);return t.add(n),n}},n=function(e){return function(t,n){return e.set(t,n),n}},r=2**53-1,i=536870912,a=i*2,o=function(e,t){return function(n){var o=t.get(n),s=o===void 0?n.size:o<a?o+1:0;if(!n.has(s))return e(n,s);if(n.size<i){for(;n.has(s);)s=Math.floor(Math.random()*a);return e(n,s)}if(n.size>r)throw Error(`Congratulations, you created a collection of unique numbers which uses all available integers!`);for(;n.has(s);)s=Math.floor(Math.random()*r);return e(n,s)}},s=new WeakMap,c=o(n(s),s);e.addUniqueNumber=t(c),e.generateUniqueNumber=c}))}))(),Cn=((e,t,n,r)=>i=>{let a=t(i);return t=>{let i=e(t);t.addEventListener(`message`,(({data:e})=>{let{id:t}=e;if(t!==null&&i.has(t)){let{reject:n,resolve:r}=i.get(t);i.delete(t),e.error===void 0?r(e.result):n(Error(e.error.message))}})),r(t)&&t.start();let o=(e,r=null,a=[])=>new Promise((o,s)=>{let c=n(i);i.set(c,{reject:s,resolve:o}),r===null?t.postMessage({id:c,method:e},a):t.postMessage({id:c,method:e,params:r},a)}),s=(e,n,r=[])=>{t.postMessage({id:null,method:e,params:n},r)},c={};for(let[e,t]of Object.entries(a))c={...c,[e]:t({call:o,notify:s})};return{...c}}})((e=>t=>{if(e.has(t))return e.get(t);let n=new Map;return e.set(t,n),n})(new WeakMap),(e=>t=>({...t,connect:({call:t})=>async()=>{let{port1:n,port2:r}=new MessageChannel,i=await t(`connect`,{port:n},[n]);return e.set(r,i),r},disconnect:({call:t})=>async n=>{let r=e.get(n);if(r===void 0)throw Error(`The given port is not connected.`);await t(`disconnect`,{portId:r})},isSupported:({call:e})=>()=>e(`isSupported`)}))(new WeakMap),Sn.generateUniqueNumber,e=>typeof e.start==`function`),wn=e(((e,t)=>{function n(e){if(Array.isArray(e))return e}t.exports=n,t.exports.__esModule=!0,t.exports.default=t.exports})),Tn=e(((e,t)=>{function n(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}t.exports=n,t.exports.__esModule=!0,t.exports.default=t.exports})),En=e(((e,t)=>{function n(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}t.exports=n,t.exports.__esModule=!0,t.exports.default=t.exports})),Dn=e(((e,t)=>{var n=En();function r(e,t){if(e){if(typeof e==`string`)return n(e,t);var r={}.toString.call(e).slice(8,-1);return r===`Object`&&e.constructor&&(r=e.constructor.name),r===`Map`||r===`Set`?Array.from(e):r===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?n(e,t):void 0}}t.exports=r,t.exports.__esModule=!0,t.exports.default=t.exports})),On=e(((e,t)=>{function n(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}t.exports=n,t.exports.__esModule=!0,t.exports.default=t.exports})),kn=e(((e,t)=>{var n=wn(),r=Tn(),i=Dn(),a=On();function o(e,t){return n(e)||r(e,t)||i(e,t)||a()}t.exports=o,t.exports.__esModule=!0,t.exports.default=t.exports})),An=e(((e,t)=>{function n(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)}t.exports=n,t.exports.__esModule=!0,t.exports.default=t.exports})),jn=e(((e,t)=>{function n(e){"@babel/helpers - typeof";return t.exports=n=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},t.exports.__esModule=!0,t.exports.default=t.exports,n(e)}t.exports=n,t.exports.__esModule=!0,t.exports.default=t.exports})),Mn=e(((e,t)=>{var n=jn().default;function r(e,t){if(n(e)!=`object`||!e)return e;var r;if(typeof Symbol<`u`&&(r=e[Symbol.toPrimitive])!==void 0){var i=r.call(e,t||`default`);if(n(i)!=`object`)return i;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}t.exports=r,t.exports.__esModule=!0,t.exports.default=t.exports})),Nn=e(((e,t)=>{var n=jn().default,r=Mn();function i(e){var t=r(e,`string`);return n(t)==`symbol`?t:t+``}t.exports=i,t.exports.__esModule=!0,t.exports.default=t.exports})),Pn=e(((e,t)=>{var n=Nn();function r(e,t){for(var r=0;r<t.length;r++){var i=t[r];i.enumerable=i.enumerable||!1,i.configurable=!0,`value`in i&&(i.writable=!0),Object.defineProperty(e,n(i.key),i)}}function i(e,t,n){return t&&r(e.prototype,t),n&&r(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}t.exports=i,t.exports.__esModule=!0,t.exports.default=t.exports})),Fn=e(((e,t)=>{(function(n,r){typeof e==`object`&&t!==void 0?r(e,kn(),An(),Pn()):typeof define==`function`&&define.amd?define([`exports`,`@babel/runtime/helpers/slicedToArray`,`@babel/runtime/helpers/classCallCheck`,`@babel/runtime/helpers/createClass`],r):(n=typeof globalThis<`u`?globalThis:n||self,r(n.automationEvents={},n._slicedToArray,n._classCallCheck,n._createClass))})(e,(function(e,t,n,r){var i=function(e,t,n){return{endTime:t,insertTime:n,type:`exponentialRampToValue`,value:e}},a=function(e,t,n){return{endTime:t,insertTime:n,type:`linearRampToValue`,value:e}},o=function(e,t){return{startTime:t,type:`setValue`,value:e}},s=function(e,t,n){return{duration:n,startTime:t,type:`setValueCurve`,values:e}},c=function(e,t,n){var r=n.startTime,i=n.target,a=n.timeConstant;return i+(t-i)*Math.exp((r-e)/a)},l=function(e){return e.type===`exponentialRampToValue`},u=function(e){return e.type===`linearRampToValue`},d=function(e){return l(e)||u(e)},f=function(e){return e.type===`setValue`},p=function(e){return e.type===`setValueCurve`},m=function(e,t,n,r){var i=e[t];return i===void 0?r:d(i)||f(i)?i.value:p(i)?i.values[i.values.length-1]:c(n,m(e,t-1,i.startTime,r),i)},h=function(e,t,n,r,i){return n===void 0?[r.insertTime,i]:d(n)?[n.endTime,n.value]:f(n)?[n.startTime,n.value]:p(n)?[n.startTime+n.duration,n.values[n.values.length-1]]:[n.startTime,m(e,t-1,n.startTime,i)]},g=function(e){return e.type===`cancelAndHold`},_=function(e){return e.type===`cancelScheduledValues`},v=function(e){return g(e)||_(e)?e.cancelTime:l(e)||u(e)?e.endTime:e.startTime},y=function(e,t,n,r){var i=r.endTime,a=r.value;return n===a?a:0<n&&0<a||n<0&&a<0?n*(a/n)**+((e-t)/(i-t)):e<i?n:a},b=function(e,t,n,r){var i=r.endTime,a=r.value;return n+(e-t)/(i-t)*(a-n)},x=function(e,t){var n=Math.floor(t);if(n===t)return e[n];var r=Math.ceil(t);return(1-(t-n))*e[n]+(1-(r-t))*e[r]},S=function(e,t){var n=t.duration,r=t.startTime,i=t.values;return x(i,(e-r)/n*(i.length-1))},C=function(e,t,n){for(var r=e.length,i=Math.max(1,Math.floor(n/t*r))+1,a=e instanceof Float32Array?new Float32Array(i):e.slice(0,i),o=0;o<i;o+=1){var s=o/(i-1)*n/t*(r-1);a[o]=x(e,s)}return a},w=function(e){return e.type===`setTarget`};e.AutomationEventList=function(){function e(t){n(this,e),this._automationEvents=[],this._currenTime=0,this._defaultValue=t}return r(e,[{key:Symbol.iterator,value:function(){return this._automationEvents[Symbol.iterator]()}},{key:`add`,value:function(e){var t=v(e);if(g(e)||_(e)){var n=this._automationEvents.findIndex(function(n){return _(e)&&p(n)?n.startTime+n.duration>=t:v(n)>=t}),r=this._automationEvents[n];if(n!==-1&&(this._automationEvents=this._automationEvents.slice(0,n)),g(e)){var c=this._automationEvents[this._automationEvents.length-1];if(r!==void 0&&d(r)){if(c!==void 0&&w(c))throw Error(`The internal list is malformed.`);var f=c===void 0?r.insertTime:p(c)?c.startTime+c.duration:v(c),m=c===void 0?this._defaultValue:p(c)?c.values[c.values.length-1]:c.value,h=l(r)?y(t,f,m,r):b(t,f,m,r),x=l(r)?i(h,t,this._currenTime):a(h,t,this._currenTime);this._automationEvents.push(x)}if(c!==void 0&&w(c)&&this._automationEvents.push(o(this.getValue(t),t)),c!==void 0&&p(c)&&c.startTime+c.duration>t){var S=t-c.startTime;this._automationEvents[this._automationEvents.length-1]=s(C(c.values,c.duration,S),c.startTime,S)}}}else{var T=this._automationEvents.findIndex(function(e){return v(e)>t}),E=T===-1?this._automationEvents[this._automationEvents.length-1]:this._automationEvents[T-1];if(E!==void 0&&p(E)&&v(E)+E.duration>t)return!1;var D=l(e)?i(e.value,e.endTime,this._currenTime):u(e)?a(e.value,t,this._currenTime):e;if(T===-1)this._automationEvents.push(D);else{if(p(e)&&t+e.duration>v(this._automationEvents[T]))return!1;this._automationEvents.splice(T,0,D)}}return!0}},{key:`flush`,value:function(e){var t=this._automationEvents.findIndex(function(t){return v(t)>e});if(t>1){var n=this._automationEvents.slice(t-1),r=n[0];w(r)&&n.unshift(o(m(this._automationEvents,t-2,r.startTime,this._defaultValue),r.startTime)),this._automationEvents=n}}},{key:`getValue`,value:function(e){if(this._automationEvents.length===0)return this._defaultValue;var n=this._automationEvents.findIndex(function(t){return v(t)>e}),r=this._automationEvents[n],i=(n===-1?this._automationEvents.length:n)-1,a=this._automationEvents[i];if(a!==void 0&&w(a)&&(r===void 0||!d(r)||r.insertTime>e))return c(e,m(this._automationEvents,i-1,a.startTime,this._defaultValue),a);if(a!==void 0&&f(a)&&(r===void 0||!d(r)))return a.value;if(a!==void 0&&p(a)&&(r===void 0||!d(r)||a.startTime+a.duration>e))return e<a.startTime+a.duration?S(e,a):a.values[a.values.length-1];if(a!==void 0&&d(a)&&(r===void 0||!d(r)))return a.value;if(r!==void 0&&l(r)){var o=t(h(this._automationEvents,i,a,r,this._defaultValue),2),s=o[0],g=o[1];return y(e,s,g,r)}if(r!==void 0&&u(r)){var _=t(h(this._automationEvents,i,a,r,this._defaultValue),2),x=_[0],C=_[1];return b(e,x,C,r)}return this._defaultValue}}])}(),e.createCancelAndHoldAutomationEvent=function(e){return{cancelTime:e,type:`cancelAndHold`}},e.createCancelScheduledValuesAutomationEvent=function(e){return{cancelTime:e,type:`cancelScheduledValues`}},e.createExponentialRampToValueAutomationEvent=function(e,t){return{endTime:t,type:`exponentialRampToValue`,value:e}},e.createLinearRampToValueAutomationEvent=function(e,t){return{endTime:t,type:`linearRampToValue`,value:e}},e.createSetTargetAutomationEvent=function(e,t,n){return{startTime:t,target:e,timeConstant:n,type:`setTarget`}},e.createSetValueAutomationEvent=o,e.createSetValueCurveAutomationEvent=s}))}))(),In=()=>new DOMException(``,`AbortError`),Ln=e=>(t,n,[r,i,a],o)=>{e(t[i],[n,r,a],e=>e[0]===n&&e[1]===r,o)},Rn=e=>(t,n,r)=>{let i=[];for(let e=0;e<r.numberOfInputs;e+=1)i.push(new Set);e.set(t,{activeInputs:i,outputs:new Set,passiveInputs:new WeakMap,renderer:n})},zn=e=>(t,n)=>{e.set(t,{activeInputs:new Set,passiveInputs:new WeakMap,renderer:n})},Bn=new WeakSet,Vn=new WeakMap,Hn=new WeakMap,Un=new WeakMap,Wn=new WeakMap,Gn=new WeakMap,Kn=new WeakMap,qn=new WeakMap,Jn=new WeakMap,Yn={construct(){return Yn}},Xn=e=>{try{new new Proxy(e,Yn)}catch{return!1}return!0},Zn=/^import(?:(?:[\s]+[\w]+|(?:[\s]+[\w]+[\s]*,)?[\s]*\{[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?(?:[\s]*,[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?)*[\s]*}|(?:[\s]+[\w]+[\s]*,)?[\s]*\*[\s]+as[\s]+[\w]+)[\s]+from)?(?:[\s]*)("([^"\\]|\\.)+"|'([^'\\]|\\.)+')(?:[\s]*);?/,Qn=(e,t)=>{let n=[],r=e.replace(/^[\s]+/,``),i=r.match(Zn);for(;i!==null;){let e=i[1].slice(1,-1),a=i[0].replace(/([\s]+)?;?$/,``).replace(e,new URL(e,t).toString());n.push(a),r=r.slice(i[0].length).replace(/^[\s]+/,``),i=r.match(Zn)}return[n.join(`;`),r]},$n=e=>{if(e!==void 0&&!Array.isArray(e))throw TypeError(`The parameterDescriptors property of given value for processorCtor is not an array.`)},er=e=>{if(!Xn(e))throw TypeError(`The given value for processorCtor should be a constructor.`);if(e.prototype===null||typeof e.prototype!=`object`)throw TypeError(`The given value for processorCtor should have a prototype.`)},tr=(e,t,n,r,i,a,o,s,c,l,u,d,f)=>{let p=0;return(m,h,g={credentials:`omit`})=>{let _=u.get(m);if(_!==void 0&&_.has(h))return Promise.resolve();let v=l.get(m);if(v!==void 0){let e=v.get(h);if(e!==void 0)return e}let y=a(m),b=y.audioWorklet===void 0?i(h).then(([e,t])=>{let[r,i]=Qn(e,t);return n(`${r};((a,b)=>{(a[b]=a[b]||[]).push((AudioWorkletProcessor,global,registerProcessor,sampleRate,self,window)=>{${i}
})})(window,'_AWGS')`)}).then(()=>{let e=f._AWGS.pop();if(e===void 0)throw SyntaxError();r(y.currentTime,y.sampleRate,()=>e(class{},void 0,(e,n)=>{if(e.trim()===``)throw t();let r=Jn.get(y);if(r!==void 0){if(r.has(e))throw t();er(n),$n(n.parameterDescriptors),r.set(e,n)}else er(n),$n(n.parameterDescriptors),Jn.set(y,new Map([[e,n]]))},y.sampleRate,void 0,void 0))}):Promise.all([i(h),Promise.resolve(e(d,d))]).then(([[e,t],n])=>{let r=p+1;p=r;let[i,a]=Qn(e,t),l=`${i};((AudioWorkletProcessor,registerProcessor)=>{${a}
})(${n?`AudioWorkletProcessor`:`class extends AudioWorkletProcessor {__b=new WeakSet();constructor(){super();(p=>p.postMessage=(q=>(m,t)=>q.call(p,m,t?t.filter(u=>!this.__b.has(u)):t))(p.postMessage))(this.port)}}`},(n,p)=>registerProcessor(n,class extends p{${n?``:`__c = (a) => a.forEach(e=>this.__b.add(e.buffer));`}process(i,o,p){${n?``:`i.forEach(this.__c);o.forEach(this.__c);this.__c(Object.values(p));`}return super.process(i.map(j=>j.some(k=>k.length===0)?[]:j),o,p)}}));registerProcessor('__sac${r}',class extends AudioWorkletProcessor{process(){return !1}})`,u=new Blob([l],{type:`application/javascript; charset=utf-8`}),d=URL.createObjectURL(u);return y.audioWorklet.addModule(d,g).then(()=>{if(s(y))return y;let e=o(y);return e.audioWorklet.addModule(d,g).then(()=>e)}).then(e=>{if(c===null)throw SyntaxError();try{new c(e,`__sac${r}`)}catch{throw SyntaxError()}}).finally(()=>URL.revokeObjectURL(d))});return v===void 0?l.set(m,new Map([[h,b]])):v.set(h,b),b.then(()=>{let e=u.get(m);e===void 0?u.set(m,new Set([h])):e.add(h)}).finally(()=>{let e=l.get(m);e!==void 0&&e.delete(h)}),b}},nr=(e,t)=>{let n=e.get(t);if(n===void 0)throw Error(`A value with the given key could not be found.`);return n},rr=(e,t)=>{let n=Array.from(e).filter(t);if(n.length>1)throw Error(`More than one element was found.`);if(n.length===0)throw Error(`No element was found.`);let[r]=n;return e.delete(r),r},ir=(e,t,n,r)=>{let i=nr(e,t),a=rr(i,e=>e[0]===n&&e[1]===r);return i.size===0&&e.delete(t),a},ar=e=>nr(Kn,e),or=e=>{if(Bn.has(e))throw Error(`The AudioNode is already stored.`);Bn.add(e),ar(e).forEach(e=>e(!0))},sr=e=>`port`in e,cr=e=>{if(!Bn.has(e))throw Error(`The AudioNode is not stored.`);Bn.delete(e),ar(e).forEach(e=>e(!1))},lr=(e,t)=>{!sr(e)&&t.every(e=>e.size===0)&&cr(e)},ur=(e,t,n,r,i,a,o,s,c,l,u,d,f)=>{let p=new WeakMap;return(m,h,g,_,v)=>{let{activeInputs:y,passiveInputs:b}=a(h),{outputs:x}=a(m),S=s(m),C=a=>{let s=c(h),l=c(m);if(a){let t=ir(b,m,g,_);e(y,m,t,!1),!v&&!d(m)&&n(l,s,g,_),f(h)&&or(h)}else{let e=r(y,m,g,_);t(b,_,e,!1),!v&&!d(m)&&i(l,s,g,_);let n=o(h);if(n===0)u(h)&&lr(h,y);else{let e=p.get(h);e!==void 0&&clearTimeout(e),p.set(h,setTimeout(()=>{u(h)&&lr(h,y)},n*1e3))}}};return l(x,[h,g,_],e=>e[0]===h&&e[1]===g&&e[2]===_,!0)?(S.add(C),u(m)?e(y,m,[g,_,C],!0):t(b,_,[m,g,C],!0),!0):!1}},dr=e=>(t,n,[r,i,a],o)=>{let s=t.get(r);s===void 0?t.set(r,new Set([[i,n,a]])):e(s,[i,n,a],e=>e[0]===i&&e[1]===n,o)},fr=e=>(t,n)=>{let r=e(t,{channelCount:1,channelCountMode:`explicit`,channelInterpretation:`discrete`,gain:0});n.connect(r).connect(t.destination);let i=()=>{n.removeEventListener(`ended`,i),n.disconnect(r),r.disconnect()};n.addEventListener(`ended`,i)},pr={channelCount:2,channelCountMode:`max`,channelInterpretation:`speakers`,fftSize:2048,maxDecibels:-30,minDecibels:-100,smoothingTimeConstant:.8},mr=(e,t,n,r,i,a)=>class extends e{constructor(e,n){let o=i(e),s=r(o,{...pr,...n}),c=a(o)?t():null;super(e,!1,s,c),this._nativeAnalyserNode=s}get fftSize(){return this._nativeAnalyserNode.fftSize}set fftSize(e){this._nativeAnalyserNode.fftSize=e}get frequencyBinCount(){return this._nativeAnalyserNode.frequencyBinCount}get maxDecibels(){return this._nativeAnalyserNode.maxDecibels}set maxDecibels(e){let t=this._nativeAnalyserNode.maxDecibels;if(this._nativeAnalyserNode.maxDecibels=e,!(e>this._nativeAnalyserNode.minDecibels))throw this._nativeAnalyserNode.maxDecibels=t,n()}get minDecibels(){return this._nativeAnalyserNode.minDecibels}set minDecibels(e){let t=this._nativeAnalyserNode.minDecibels;if(this._nativeAnalyserNode.minDecibels=e,!(this._nativeAnalyserNode.maxDecibels>e))throw this._nativeAnalyserNode.minDecibels=t,n()}get smoothingTimeConstant(){return this._nativeAnalyserNode.smoothingTimeConstant}set smoothingTimeConstant(e){this._nativeAnalyserNode.smoothingTimeConstant=e}getByteFrequencyData(e){this._nativeAnalyserNode.getByteFrequencyData(e)}getByteTimeDomainData(e){this._nativeAnalyserNode.getByteTimeDomainData(e)}getFloatFrequencyData(e){this._nativeAnalyserNode.getFloatFrequencyData(e)}getFloatTimeDomainData(e){this._nativeAnalyserNode.getFloatTimeDomainData(e)}},hr=(e,t)=>e.context===t,gr=(e,t,n)=>()=>{let r=new WeakMap,i=async(i,a)=>{let o=t(i);return hr(o,a)||(o=e(a,{channelCount:o.channelCount,channelCountMode:o.channelCountMode,channelInterpretation:o.channelInterpretation,fftSize:o.fftSize,maxDecibels:o.maxDecibels,minDecibels:o.minDecibels,smoothingTimeConstant:o.smoothingTimeConstant})),r.set(a,o),await n(i,a,o),o};return{render(e,t){let n=r.get(t);return n===void 0?i(e,t):Promise.resolve(n)}}},_r=e=>{try{e.copyToChannel(new Float32Array(1),0,-1)}catch{return!1}return!0},vr=()=>new DOMException(``,`IndexSizeError`),yr=e=>{e.getChannelData=(t=>n=>{try{return t.call(e,n)}catch(e){throw e.code===12?vr():e}})(e.getChannelData)},br={numberOfChannels:1},xr=(e,t,n,r,i,a,o,s)=>{let c=null;return class l{constructor(l){if(i===null)throw Error(`Missing the native OfflineAudioContext constructor.`);let{length:u,numberOfChannels:d,sampleRate:f}={...br,...l};c===null&&(c=new i(1,1,44100));let p=r!==null&&t(a,a)?new r({length:u,numberOfChannels:d,sampleRate:f}):c.createBuffer(d,u,f);if(p.numberOfChannels===0)throw n();return typeof p.copyFromChannel==`function`?t(_r,()=>_r(p))||s(p):(o(p),yr(p)),e.add(p),p}static[Symbol.hasInstance](t){return typeof t==`object`&&!!t&&Object.getPrototypeOf(t)===l.prototype||e.has(t)}}},Sr=-34028234663852886e22,Cr=34028234663852886e22,wr=e=>Bn.has(e),Tr={buffer:null,channelCount:2,channelCountMode:`max`,channelInterpretation:`speakers`,loop:!1,loopEnd:0,loopStart:0,playbackRate:1},Er=(e,t,n,r,i,a,o,s)=>class extends e{constructor(e,r){let s=a(e),c={...Tr,...r},l=i(s,c),u=o(s),d=u?t():null;super(e,!1,l,d),this._audioBufferSourceNodeRenderer=d,this._isBufferNullified=!1,this._isBufferSet=c.buffer!==null,this._nativeAudioBufferSourceNode=l,this._onended=null,this._playbackRate=n(this,u,l.playbackRate,Cr,Sr)}get buffer(){return this._isBufferNullified?null:this._nativeAudioBufferSourceNode.buffer}set buffer(e){if(this._nativeAudioBufferSourceNode.buffer=e,e!==null){if(this._isBufferSet)throw r();this._isBufferSet=!0}}get loop(){return this._nativeAudioBufferSourceNode.loop}set loop(e){this._nativeAudioBufferSourceNode.loop=e}get loopEnd(){return this._nativeAudioBufferSourceNode.loopEnd}set loopEnd(e){this._nativeAudioBufferSourceNode.loopEnd=e}get loopStart(){return this._nativeAudioBufferSourceNode.loopStart}set loopStart(e){this._nativeAudioBufferSourceNode.loopStart=e}get onended(){return this._onended}set onended(e){let t=typeof e==`function`?s(this,e):null;this._nativeAudioBufferSourceNode.onended=t;let n=this._nativeAudioBufferSourceNode.onended;this._onended=n!==null&&n===t?e:n}get playbackRate(){return this._playbackRate}start(e=0,t=0,n){if(this._nativeAudioBufferSourceNode.start(e,t,n),this._audioBufferSourceNodeRenderer!==null&&(this._audioBufferSourceNodeRenderer.start=n===void 0?[e,t]:[e,t,n]),this.context.state!==`closed`){or(this);let e=()=>{this._nativeAudioBufferSourceNode.removeEventListener(`ended`,e),wr(this)&&cr(this)};this._nativeAudioBufferSourceNode.addEventListener(`ended`,e)}}stop(e=0){this._nativeAudioBufferSourceNode.stop(e),this._audioBufferSourceNodeRenderer!==null&&(this._audioBufferSourceNodeRenderer.stop=e)}},Dr=(e,t,n,r,i)=>()=>{let a=new WeakMap,o=null,s=null,c=async(c,l)=>{let u=n(c),d=hr(u,l);return d||(u=t(l,{buffer:u.buffer,channelCount:u.channelCount,channelCountMode:u.channelCountMode,channelInterpretation:u.channelInterpretation,loop:u.loop,loopEnd:u.loopEnd,loopStart:u.loopStart,playbackRate:u.playbackRate.value}),o!==null&&u.start(...o),s!==null&&u.stop(s)),a.set(l,u),d?await e(l,c.playbackRate,u.playbackRate):await r(l,c.playbackRate,u.playbackRate),await i(c,l,u),u};return{set start(e){o=e},set stop(e){s=e},render(e,t){let n=a.get(t);return n===void 0?c(e,t):Promise.resolve(n)}}},Or=e=>`playbackRate`in e,kr=e=>`frequency`in e&&`gain`in e,Ar=e=>`offset`in e,jr=e=>!(`frequency`in e)&&`gain`in e,Mr=e=>`detune`in e&&`frequency`in e&&!(`gain`in e),Nr=e=>`pan`in e,Pr=e=>nr(Vn,e),Fr=e=>nr(Un,e),Ir=(e,t)=>{let{activeInputs:n}=Pr(e);n.forEach(n=>n.forEach(([n])=>{t.includes(e)||Ir(n,[...t,e])}));let r=Or(e)?[e.playbackRate]:sr(e)?Array.from(e.parameters.values()):kr(e)?[e.Q,e.detune,e.frequency,e.gain]:Ar(e)?[e.offset]:jr(e)?[e.gain]:Mr(e)?[e.detune,e.frequency]:Nr(e)?[e.pan]:[];for(let e of r){let n=Fr(e);n!==void 0&&n.activeInputs.forEach(([e])=>Ir(e,t))}wr(e)&&cr(e)},Lr=e=>{Ir(e.destination,[])},Rr=(e,t,n,r,i,a,o,s)=>class extends e{constructor(e,n){let r=a(e),c=o(r),l=i(r,n,c),u=c?t(s):null;super(e,!1,l,u),this._isNodeOfNativeOfflineAudioContext=c,this._nativeAudioDestinationNode=l}get channelCount(){return this._nativeAudioDestinationNode.channelCount}set channelCount(e){if(this._isNodeOfNativeOfflineAudioContext)throw r();if(e>this._nativeAudioDestinationNode.maxChannelCount)throw n();this._nativeAudioDestinationNode.channelCount=e}get channelCountMode(){return this._nativeAudioDestinationNode.channelCountMode}set channelCountMode(e){if(this._isNodeOfNativeOfflineAudioContext)throw r();this._nativeAudioDestinationNode.channelCountMode=e}get maxChannelCount(){return this._nativeAudioDestinationNode.maxChannelCount}},zr=e=>{let t=new WeakMap,n=async(n,r)=>{let i=r.destination;return t.set(r,i),await e(n,r,i),i};return{render(e,r){let i=t.get(r);return i===void 0?n(e,r):Promise.resolve(i)}}},Br=(e,t,n,r,i,a,o,s)=>(c,l)=>{let u=l.listener,{forwardX:d,forwardY:f,forwardZ:p,positionX:m,positionY:h,positionZ:g,upX:_,upY:v,upZ:y}=u.forwardX===void 0?(()=>{let d=new Float32Array(1),f=t(l,{channelCount:1,channelCountMode:`explicit`,channelInterpretation:`speakers`,numberOfInputs:9}),p=o(l),m=!1,h=[0,0,-1,0,1,0],g=[0,0,0],_=()=>{if(m)return;m=!0;let e=r(l,256,9,0);e.onaudioprocess=({inputBuffer:e})=>{let t=[a(e,d,0),a(e,d,1),a(e,d,2),a(e,d,3),a(e,d,4),a(e,d,5)];t.some((e,t)=>e!==h[t])&&(u.setOrientation(...t),h=t);let n=[a(e,d,6),a(e,d,7),a(e,d,8)];n.some((e,t)=>e!==g[t])&&(u.setPosition(...n),g=n)},f.connect(e)},v=e=>t=>{t!==h[e]&&(h[e]=t,u.setOrientation(...h))},y=e=>t=>{t!==g[e]&&(g[e]=t,u.setPosition(...g))},b=(t,r,a)=>{let o=n(l,{channelCount:1,channelCountMode:`explicit`,channelInterpretation:`discrete`,offset:r});o.connect(f,0,t),o.start(),Object.defineProperty(o.offset,"defaultValue",{get(){return r}});let u=e({context:c},p,o.offset,Cr,Sr);return s(u,`value`,e=>()=>e.call(u),e=>t=>{try{e.call(u,t)}catch(e){if(e.code!==9)throw e}_(),p&&a(t)}),u.cancelAndHoldAtTime=(e=>p?()=>{throw i()}:(...t)=>{let n=e.apply(u,t);return _(),n})(u.cancelAndHoldAtTime),u.cancelScheduledValues=(e=>p?()=>{throw i()}:(...t)=>{let n=e.apply(u,t);return _(),n})(u.cancelScheduledValues),u.exponentialRampToValueAtTime=(e=>p?()=>{throw i()}:(...t)=>{let n=e.apply(u,t);return _(),n})(u.exponentialRampToValueAtTime),u.linearRampToValueAtTime=(e=>p?()=>{throw i()}:(...t)=>{let n=e.apply(u,t);return _(),n})(u.linearRampToValueAtTime),u.setTargetAtTime=(e=>p?()=>{throw i()}:(...t)=>{let n=e.apply(u,t);return _(),n})(u.setTargetAtTime),u.setValueAtTime=(e=>p?()=>{throw i()}:(...t)=>{let n=e.apply(u,t);return _(),n})(u.setValueAtTime),u.setValueCurveAtTime=(e=>p?()=>{throw i()}:(...t)=>{let n=e.apply(u,t);return _(),n})(u.setValueCurveAtTime),u};return{forwardX:b(0,0,v(0)),forwardY:b(1,0,v(1)),forwardZ:b(2,-1,v(2)),positionX:b(6,0,y(0)),positionY:b(7,0,y(1)),positionZ:b(8,0,y(2)),upX:b(3,0,v(3)),upY:b(4,1,v(4)),upZ:b(5,0,v(5))}})():u;return{get forwardX(){return d},get forwardY(){return f},get forwardZ(){return p},get positionX(){return m},get positionY(){return h},get positionZ(){return g},get upX(){return _},get upY(){return v},get upZ(){return y}}},Vr=e=>`context`in e,Hr=e=>Vr(e[0]),Ur=(e,t,n,r)=>{for(let t of e)if(n(t)){if(r)return!1;throw Error(`The set contains at least one similar element.`)}return e.add(t),!0},Wr=(e,t,[n,r],i)=>{Ur(e,[t,n,r],e=>e[0]===t&&e[1]===n,i)},Gr=(e,[t,n,r],i)=>{let a=e.get(t);a===void 0?e.set(t,new Set([[n,r]])):Ur(a,[n,r],e=>e[0]===n,i)},Kr=e=>`inputs`in e,qr=(e,t,n,r)=>{if(Kr(t)){let i=t.inputs[r];return e.connect(i,n,0),[i,n,0]}return e.connect(t,n,r),[t,n,r]},Jr=(e,t,n)=>{for(let r of e)if(r[0]===t&&r[1]===n)return e.delete(r),r;return null},Yr=(e,t,n)=>rr(e,e=>e[0]===t&&e[1]===n),Xr=(e,t)=>{if(!ar(e).delete(t))throw Error(`Missing the expected event listener.`)},Zr=(e,t,n)=>{let r=nr(e,t),i=rr(r,e=>e[0]===n);return r.size===0&&e.delete(t),i},Qr=(e,t,n,r)=>{Kr(t)?e.disconnect(t.inputs[r],n,0):e.disconnect(t,n,r)},R=e=>nr(Hn,e),$r=e=>nr(Wn,e),ei=e=>qn.has(e),ti=e=>!Bn.has(e),ni=(e,t)=>new Promise(n=>{if(t!==null)n(!0);else{let t=e.createScriptProcessor(256,1,1),r=e.createGain(),i=e.createBuffer(1,2,44100),a=i.getChannelData(0);a[0]=1,a[1]=1;let o=e.createBufferSource();o.buffer=i,o.loop=!0,o.connect(t).connect(e.destination),o.connect(r),o.disconnect(r),t.onaudioprocess=r=>{let i=r.inputBuffer.getChannelData(0);Array.prototype.some.call(i,e=>e===1)?n(!0):n(!1),o.stop(),t.onaudioprocess=null,o.disconnect(t),t.disconnect(e.destination)},o.start()}}),ri=(e,t)=>{let n=new Map;for(let t of e)for(let e of t){let t=n.get(e);n.set(e,t===void 0?1:t+1)}n.forEach((e,n)=>t(n,e))},ii=e=>`context`in e,ai=e=>{let t=new Map;e.connect=(e=>(n,r=0,i=0)=>{let a=ii(n)?e(n,r,i):e(n,r),o=t.get(n);return o===void 0?t.set(n,[{input:i,output:r}]):o.every(e=>e.input!==i||e.output!==r)&&o.push({input:i,output:r}),a})(e.connect.bind(e)),e.disconnect=(n=>(r,i,a)=>{if(n.apply(e),r===void 0)t.clear();else if(typeof r==`number`)for(let[e,n]of t){let i=n.filter(e=>e.output!==r);i.length===0?t.delete(e):t.set(e,i)}else if(t.has(r)){if(i===void 0)t.delete(r);else{let e=t.get(r);if(e!==void 0){let n=e.filter(e=>e.output!==i&&(e.input!==a||a===void 0));n.length===0?t.delete(r):t.set(r,n)}}}for(let[n,r]of t)r.forEach(t=>{ii(n)?e.connect(n,t.output,t.input):e.connect(n,t.output)})})(e.disconnect)},oi=(e,t,n,r)=>{let{activeInputs:i,passiveInputs:a}=Fr(t),{outputs:o}=Pr(e),s=ar(e),c=o=>{let s=R(e),c=$r(t);if(o){let t=Zr(a,e,n);Wr(i,e,t,!1),!r&&!ei(e)&&s.connect(c,n)}else{let t=Yr(i,e,n);Gr(a,t,!1),!r&&!ei(e)&&s.disconnect(c,n)}};return Ur(o,[t,n],e=>e[0]===t&&e[1]===n,!0)?(s.add(c),wr(e)?Wr(i,e,[n,c],!0):Gr(a,[e,n,c],!0),!0):!1},si=(e,t,n,r)=>{let{activeInputs:i,passiveInputs:a}=Pr(t),o=Jr(i[r],e,n);return o===null?[ir(a,e,n,r)[2],!1]:[o[2],!0]},ci=(e,t,n)=>{let{activeInputs:r,passiveInputs:i}=Fr(t),a=Jr(r,e,n);return a===null?[Zr(i,e,n)[1],!1]:[a[2],!0]},li=(e,t,n,r,i)=>{let[a,o]=si(e,n,r,i);if(a!==null&&(Xr(e,a),o&&!t&&!ei(e)&&Qr(R(e),R(n),r,i)),wr(n)){let{activeInputs:e}=Pr(n);lr(n,e)}},ui=(e,t,n,r)=>{let[i,a]=ci(e,n,r);i!==null&&(Xr(e,i),a&&!t&&!ei(e)&&R(e).disconnect($r(n),r))},di=(e,t)=>{let n=Pr(e),r=[];for(let i of n.outputs)Hr(i)?li(e,t,...i):ui(e,t,...i),r.push(i[0]);return n.outputs.clear(),r},fi=(e,t,n)=>{let r=Pr(e),i=[];for(let a of r.outputs)a[1]===n&&(Hr(a)?li(e,t,...a):ui(e,t,...a),i.push(a[0]),r.outputs.delete(a));return i},pi=(e,t,n,r,i)=>{let a=Pr(e);return Array.from(a.outputs).filter(e=>e[0]===n&&(r===void 0||e[1]===r)&&(i===void 0||e[2]===i)).map(n=>(Hr(n)?li(e,t,...n):ui(e,t,...n),a.outputs.delete(n),n[0]))},mi=(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)=>class extends l{constructor(t,r,i,a){super(i),this._context=t,this._nativeAudioNode=i;let o=u(t);d(o)&&!0!==n(ni,()=>ni(o,h))&&ai(i),Hn.set(this,i),Kn.set(this,new Set),t.state!==`closed`&&r&&or(this),e(this,a,i)}get channelCount(){return this._nativeAudioNode.channelCount}set channelCount(e){this._nativeAudioNode.channelCount=e}get channelCountMode(){return this._nativeAudioNode.channelCountMode}set channelCountMode(e){this._nativeAudioNode.channelCountMode=e}get channelInterpretation(){return this._nativeAudioNode.channelInterpretation}set channelInterpretation(e){this._nativeAudioNode.channelInterpretation=e}get context(){return this._context}get numberOfInputs(){return this._nativeAudioNode.numberOfInputs}get numberOfOutputs(){return this._nativeAudioNode.numberOfOutputs}connect(e,n=0,s=0){if(n<0||n>=this._nativeAudioNode.numberOfOutputs)throw i();let l=m(u(this._context));if(f(e)||p(e))throw a();if(Vr(e)){let i=R(e);try{let t=qr(this._nativeAudioNode,i,n,s),r=ti(this);(l||r)&&this._nativeAudioNode.disconnect(...t),this.context.state!==`closed`&&!r&&ti(e)&&or(e)}catch(e){throw e.code===12?a():e}return t(this,e,n,s,l)&&ri(c([this],e),r(l)),e}let d=$r(e);if(d.name===`playbackRate`&&d.maxValue===1024)throw o();try{this._nativeAudioNode.connect(d,n),(l||ti(this))&&this._nativeAudioNode.disconnect(d,n)}catch(e){throw e.code===12?a():e}oi(this,e,n,l)&&ri(c([this],e),r(l))}disconnect(e,t,n){let r,o=m(u(this._context));if(e===void 0)r=di(this,o);else if(typeof e==`number`){if(e<0||e>=this.numberOfOutputs)throw i();r=fi(this,o,e)}else{if(t!==void 0&&(t<0||t>=this.numberOfOutputs)||Vr(e)&&n!==void 0&&(n<0||n>=e.numberOfInputs))throw i();if(r=pi(this,o,e,t,n),r.length===0)throw a()}for(let e of r)ri(c([this],e),s)}},hi=(e,t,n,r,i,a,o,s,c,l,u,d,f)=>(p,m,h,g=null,_=null)=>{let v=h.value,y=new Fn.AutomationEventList(v),b=m?r(y):null,x={get defaultValue(){return v},get maxValue(){return g===null?h.maxValue:g},get minValue(){return _===null?h.minValue:_},get value(){return h.value},set value(e){h.value=e,x.setValueAtTime(e,p.context.currentTime)},cancelAndHoldAtTime(e){if(typeof h.cancelAndHoldAtTime==`function`)b===null&&y.flush(p.context.currentTime),y.add(i(e)),h.cancelAndHoldAtTime(e);else{let t=Array.from(y).pop();b===null&&y.flush(p.context.currentTime),y.add(i(e));let n=Array.from(y).pop();h.cancelScheduledValues(e),t!==n&&n!==void 0&&(n.type===`exponentialRampToValue`?h.exponentialRampToValueAtTime(n.value,n.endTime):n.type===`linearRampToValue`?h.linearRampToValueAtTime(n.value,n.endTime):n.type===`setValue`?h.setValueAtTime(n.value,n.startTime):n.type===`setValueCurve`&&h.setValueCurveAtTime(n.values,n.startTime,n.duration))}return x},cancelScheduledValues(e){return b===null&&y.flush(p.context.currentTime),y.add(a(e)),h.cancelScheduledValues(e),x},exponentialRampToValueAtTime(e,t){if(e===0||!Number.isFinite(t)||t<0)throw RangeError();let n=p.context.currentTime;return b===null&&y.flush(n),Array.from(y).length===0&&(y.add(l(v,n)),h.setValueAtTime(v,n)),y.add(o(e,t)),h.exponentialRampToValueAtTime(e,t),x},linearRampToValueAtTime(e,t){let n=p.context.currentTime;return b===null&&y.flush(n),Array.from(y).length===0&&(y.add(l(v,n)),h.setValueAtTime(v,n)),y.add(s(e,t)),h.linearRampToValueAtTime(e,t),x},setTargetAtTime(e,t,n){return b===null&&y.flush(p.context.currentTime),y.add(c(e,t,n)),h.setTargetAtTime(e,t,n),x},setValueAtTime(e,t){return b===null&&y.flush(p.context.currentTime),y.add(l(e,t)),h.setValueAtTime(e,t),x},setValueCurveAtTime(e,t,n){let r=e instanceof Float32Array?e:new Float32Array(e);if(d!==null&&d.name===`webkitAudioContext`){let e=t+n,i=p.context.sampleRate,a=Math.ceil(t*i),o=Math.floor(e*i),s=o-a,c=new Float32Array(s);for(let e=0;e<s;e+=1){let o=(r.length-1)/n*((a+e)/i-t),s=Math.floor(o),l=Math.ceil(o);c[e]=s===l?r[s]:(1-(o-s))*r[s]+(1-(l-o))*r[l]}b===null&&y.flush(p.context.currentTime),y.add(u(c,t,n)),h.setValueCurveAtTime(c,t,n);let l=o/i;l<e&&f(x,c[c.length-1],l),f(x,r[r.length-1],e)}else b===null&&y.flush(p.context.currentTime),y.add(u(r,t,n)),h.setValueCurveAtTime(r,t,n);return x}};return n.set(x,h),t.set(x,p),e(x,b),x},gi=e=>({replay(t){for(let n of e)if(n.type===`exponentialRampToValue`){let{endTime:e,value:r}=n;t.exponentialRampToValueAtTime(r,e)}else if(n.type===`linearRampToValue`){let{endTime:e,value:r}=n;t.linearRampToValueAtTime(r,e)}else if(n.type===`setTarget`){let{startTime:e,target:r,timeConstant:i}=n;t.setTargetAtTime(r,e,i)}else if(n.type===`setValue`){let{startTime:e,value:r}=n;t.setValueAtTime(r,e)}else if(n.type===`setValueCurve`){let{duration:e,startTime:r,values:i}=n;t.setValueCurveAtTime(i,r,e)}else throw Error(`Can't apply an unknown automation.`)}}),_i=(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y)=>class extends m{constructor(t,n){super(t,n),this._nativeContext=t,this._audioWorklet=e===void 0?void 0:{addModule:(t,n)=>e(this,t,n)}}get audioWorklet(){return this._audioWorklet}createAnalyser(){return new t(this)}createBiquadFilter(){return new i(this)}createBuffer(e,t,r){return new n({length:t,numberOfChannels:e,sampleRate:r})}createBufferSource(){return new r(this)}createChannelMerger(e=6){return new a(this,{numberOfInputs:e})}createChannelSplitter(e=6){return new o(this,{numberOfOutputs:e})}createConstantSource(){return new s(this)}createConvolver(){return new c(this)}createDelay(e=1){return new u(this,{maxDelayTime:e})}createDynamicsCompressor(){return new d(this)}createGain(){return new f(this)}createIIRFilter(e,t){return new p(this,{feedback:t,feedforward:e})}createOscillator(){return new h(this)}createPanner(){return new g(this)}createPeriodicWave(e,t,n={disableNormalization:!1}){return new _(this,{...n,imag:t,real:e})}createStereoPanner(){return new v(this)}createWaveShaper(){return new y(this)}decodeAudioData(e,t,n){return l(this._nativeContext,e).then(e=>(typeof t==`function`&&t(e),e),e=>{throw typeof n==`function`&&n(e),e})}},vi={Q:1,channelCount:2,channelCountMode:`max`,channelInterpretation:`speakers`,detune:0,frequency:350,gain:0,type:`lowpass`},yi=(e,t,n,r,i,a,o,s)=>class extends e{constructor(e,r){let c=a(e),l=i(c,{...vi,...r}),u=o(c),d=u?n():null;super(e,!1,l,d),this._Q=t(this,u,l.Q,Cr,Sr),this._detune=t(this,u,l.detune,1200*Math.log2(Cr),-1200*Math.log2(Cr)),this._frequency=t(this,u,l.frequency,e.sampleRate/2,0),this._gain=t(this,u,l.gain,40*Math.log10(Cr),Sr),this._nativeBiquadFilterNode=l,s(this,1)}get detune(){return this._detune}get frequency(){return this._frequency}get gain(){return this._gain}get Q(){return this._Q}get type(){return this._nativeBiquadFilterNode.type}set type(e){this._nativeBiquadFilterNode.type=e}getFrequencyResponse(e,t,n){try{this._nativeBiquadFilterNode.getFrequencyResponse(e,t,n)}catch(e){throw e.code===11?r():e}if(e.length!==t.length||t.length!==n.length)throw r()}},bi=(e,t,n,r,i)=>()=>{let a=new WeakMap,o=async(o,s)=>{let c=n(o),l=hr(c,s);return l||(c=t(s,{Q:c.Q.value,channelCount:c.channelCount,channelCountMode:c.channelCountMode,channelInterpretation:c.channelInterpretation,detune:c.detune.value,frequency:c.frequency.value,gain:c.gain.value,type:c.type})),a.set(s,c),l?(await e(s,o.Q,c.Q),await e(s,o.detune,c.detune),await e(s,o.frequency,c.frequency),await e(s,o.gain,c.gain)):(await r(s,o.Q,c.Q),await r(s,o.detune,c.detune),await r(s,o.frequency,c.frequency),await r(s,o.gain,c.gain)),await i(o,s,c),c};return{render(e,t){let n=a.get(t);return n===void 0?o(e,t):Promise.resolve(n)}}},xi=(e,t)=>(n,r)=>{let i=t.get(n);if(i!==void 0)return i;let a=e.get(n);if(a!==void 0)return a;try{let i=r();return i instanceof Promise?(e.set(n,i),i.catch(()=>!1).then(r=>(e.delete(n),t.set(n,r),r))):(t.set(n,i),i)}catch{return t.set(n,!1),!1}},Si={channelCount:1,channelCountMode:`explicit`,channelInterpretation:`speakers`,numberOfInputs:6},Ci=(e,t,n,r,i)=>class extends e{constructor(e,a){let o=r(e),s=n(o,{...Si,...a}),c=i(o)?t():null;super(e,!1,s,c)}},wi=(e,t,n)=>()=>{let r=new WeakMap,i=async(i,a)=>{let o=t(i);return hr(o,a)||(o=e(a,{channelCount:o.channelCount,channelCountMode:o.channelCountMode,channelInterpretation:o.channelInterpretation,numberOfInputs:o.numberOfInputs})),r.set(a,o),await n(i,a,o),o};return{render(e,t){let n=r.get(t);return n===void 0?i(e,t):Promise.resolve(n)}}},Ti={channelCount:6,channelCountMode:`explicit`,channelInterpretation:`discrete`,numberOfOutputs:6},Ei=(e,t,n,r,i,a)=>class extends e{constructor(e,o){let s=r(e),c=n(s,a({...Ti,...o})),l=i(s)?t():null;super(e,!1,c,l)}},Di=(e,t,n)=>()=>{let r=new WeakMap,i=async(i,a)=>{let o=t(i);return hr(o,a)||(o=e(a,{channelCount:o.channelCount,channelCountMode:o.channelCountMode,channelInterpretation:o.channelInterpretation,numberOfOutputs:o.numberOfOutputs})),r.set(a,o),await n(i,a,o),o};return{render(e,t){let n=r.get(t);return n===void 0?i(e,t):Promise.resolve(n)}}},Oi=e=>(t,n,r)=>e(n,t,r),ki=e=>(t,n)=>{let r=e(t,{buffer:null,channelCount:2,channelCountMode:`max`,channelInterpretation:`speakers`,loop:!1,loopEnd:0,loopStart:0,playbackRate:1});return r.buffer=t.createBuffer(1,2,44100),r.loop=!0,r.connect(n),r.start(),()=>{r.stop(),r.disconnect(n)}},Ai={channelCount:2,channelCountMode:`max`,channelInterpretation:`speakers`,offset:1},ji=(e,t,n,r,i,a,o)=>class extends e{constructor(e,o){let s=i(e),c=r(s,{...Ai,...o}),l=a(s),u=l?n():null;super(e,!1,c,u),this._constantSourceNodeRenderer=u,this._nativeConstantSourceNode=c,this._offset=t(this,l,c.offset,Cr,Sr),this._onended=null}get offset(){return this._offset}get onended(){return this._onended}set onended(e){let t=typeof e==`function`?o(this,e):null;this._nativeConstantSourceNode.onended=t;let n=this._nativeConstantSourceNode.onended;this._onended=n!==null&&n===t?e:n}start(e=0){if(this._nativeConstantSourceNode.start(e),this._constantSourceNodeRenderer!==null&&(this._constantSourceNodeRenderer.start=e),this.context.state!==`closed`){or(this);let e=()=>{this._nativeConstantSourceNode.removeEventListener(`ended`,e),wr(this)&&cr(this)};this._nativeConstantSourceNode.addEventListener(`ended`,e)}}stop(e=0){this._nativeConstantSourceNode.stop(e),this._constantSourceNodeRenderer!==null&&(this._constantSourceNodeRenderer.stop=e)}},Mi=(e,t,n,r,i)=>()=>{let a=new WeakMap,o=null,s=null,c=async(c,l)=>{let u=n(c),d=hr(u,l);return d||(u=t(l,{channelCount:u.channelCount,channelCountMode:u.channelCountMode,channelInterpretation:u.channelInterpretation,offset:u.offset.value}),o!==null&&u.start(o),s!==null&&u.stop(s)),a.set(l,u),d?await e(l,c.offset,u.offset):await r(l,c.offset,u.offset),await i(c,l,u),u};return{set start(e){o=e},set stop(e){s=e},render(e,t){let n=a.get(t);return n===void 0?c(e,t):Promise.resolve(n)}}},Ni=e=>t=>(e[0]=t,e[0]),Pi={buffer:null,channelCount:2,channelCountMode:`clamped-max`,channelInterpretation:`speakers`,disableNormalization:!1},Fi=(e,t,n,r,i,a)=>class extends e{constructor(e,o){let s=r(e),c={...Pi,...o},l=n(s,c),u=i(s)?t():null;super(e,!1,l,u),this._isBufferNullified=!1,this._nativeConvolverNode=l,c.buffer!==null&&a(this,c.buffer.duration)}get buffer(){return this._isBufferNullified?null:this._nativeConvolverNode.buffer}set buffer(e){if(this._nativeConvolverNode.buffer=e,e===null&&this._nativeConvolverNode.buffer!==null){let e=this._nativeConvolverNode.context;this._nativeConvolverNode.buffer=e.createBuffer(1,1,e.sampleRate),this._isBufferNullified=!0,a(this,0)}else this._isBufferNullified=!1,a(this,this._nativeConvolverNode.buffer===null?0:this._nativeConvolverNode.buffer.duration)}get normalize(){return this._nativeConvolverNode.normalize}set normalize(e){this._nativeConvolverNode.normalize=e}},Ii=(e,t,n)=>()=>{let r=new WeakMap,i=async(i,a)=>{let o=t(i);return hr(o,a)||(o=e(a,{buffer:o.buffer,channelCount:o.channelCount,channelCountMode:o.channelCountMode,channelInterpretation:o.channelInterpretation,disableNormalization:!o.normalize})),r.set(a,o),Kr(o)?await n(i,a,o.inputs[0]):await n(i,a,o),o};return{render(e,t){let n=r.get(t);return n===void 0?i(e,t):Promise.resolve(n)}}},Li=(e,t)=>(n,r,i)=>{if(t===null)throw Error(`Missing the native OfflineAudioContext constructor.`);try{return new t(n,r,i)}catch(t){throw t.name===`SyntaxError`?e():t}},Ri=()=>new DOMException(``,`DataCloneError`),zi=e=>{let{port1:t,port2:n}=new MessageChannel;return new Promise(r=>{let i=()=>{n.onmessage=null,t.close(),n.close(),r()};n.onmessage=()=>i();try{t.postMessage(e,[e])}catch{}finally{i()}})},Bi=(e,t,n,r,i,a,o,s,c,l,u)=>(d,f)=>{let p=o(d)?d:a(d);if(i.has(f)){let e=n();return Promise.reject(e)}try{i.add(f)}catch{}return t(c,()=>c(p))?p.decodeAudioData(f).then(n=>(zi(f).catch(()=>{}),t(s,()=>s(n))||u(n),e.add(n),n)):new Promise((t,n)=>{let i=async()=>{try{await zi(f)}catch{}},a=e=>{n(e),i()};try{p.decodeAudioData(f,n=>{typeof n.copyFromChannel!=`function`&&(l(n),yr(n)),e.add(n),i().then(()=>t(n))},e=>{a(e===null?r():e)})}catch(e){a(e)}})},Vi=(e,t,n,r,i,a,o,s)=>(c,l)=>{let u=t.get(c);if(u===void 0)throw Error(`Missing the expected cycle count.`);let d=s(a(c.context));if(u===l){if(t.delete(c),!d&&o(c)){let t=r(c),{outputs:a}=n(c);for(let n of a)if(Hr(n))e(t,r(n[0]),n[1],n[2]);else{let e=i(n[0]);t.connect(e,n[1])}}}else t.set(c,u-l)},Hi={channelCount:2,channelCountMode:`max`,channelInterpretation:`speakers`,delayTime:0,maxDelayTime:1},Ui=(e,t,n,r,i,a,o)=>class extends e{constructor(e,s){let c=i(e),l={...Hi,...s},u=r(c,l),d=a(c),f=d?n(l.maxDelayTime):null;super(e,!1,u,f),this._delayTime=t(this,d,u.delayTime),o(this,l.maxDelayTime)}get delayTime(){return this._delayTime}},Wi=(e,t,n,r,i)=>a=>{let o=new WeakMap,s=async(s,c)=>{let l=n(s),u=hr(l,c);return u||(l=t(c,{channelCount:l.channelCount,channelCountMode:l.channelCountMode,channelInterpretation:l.channelInterpretation,delayTime:l.delayTime.value,maxDelayTime:a})),o.set(c,l),u?await e(c,s.delayTime,l.delayTime):await r(c,s.delayTime,l.delayTime),await i(s,c,l),l};return{render(e,t){let n=o.get(t);return n===void 0?s(e,t):Promise.resolve(n)}}},Gi=e=>(t,n,r,i)=>e(t[i],e=>e[0]===n&&e[1]===r),Ki=e=>`delayTime`in e,qi=(e,t,n)=>function r(i,a){let o=Vr(a)?a:n(e,a);if(Ki(o))return[];if(i[0]===o)return[i];if(i.includes(o))return[];let{outputs:s}=t(o);return Array.from(s).map(e=>r([...i,o],e[0])).reduce((e,t)=>e.concat(t),[])},Ji={attack:.003,channelCount:2,channelCountMode:`clamped-max`,channelInterpretation:`speakers`,knee:30,ratio:12,release:.25,threshold:-24},Yi=(e,t,n,r,i,a,o,s)=>class extends e{constructor(e,i){let c=a(e),l=r(c,{...Ji,...i}),u=o(c),d=u?n():null;super(e,!1,l,d),this._attack=t(this,u,l.attack),this._knee=t(this,u,l.knee),this._nativeDynamicsCompressorNode=l,this._ratio=t(this,u,l.ratio),this._release=t(this,u,l.release),this._threshold=t(this,u,l.threshold),s(this,.006)}get attack(){return this._attack}get channelCount(){return this._nativeDynamicsCompressorNode.channelCount}set channelCount(e){let t=this._nativeDynamicsCompressorNode.channelCount;if(this._nativeDynamicsCompressorNode.channelCount=e,e>2)throw this._nativeDynamicsCompressorNode.channelCount=t,i()}get channelCountMode(){return this._nativeDynamicsCompressorNode.channelCountMode}set channelCountMode(e){let t=this._nativeDynamicsCompressorNode.channelCountMode;if(this._nativeDynamicsCompressorNode.channelCountMode=e,e===`max`)throw this._nativeDynamicsCompressorNode.channelCountMode=t,i()}get knee(){return this._knee}get ratio(){return this._ratio}get reduction(){return typeof this._nativeDynamicsCompressorNode.reduction.value==`number`?this._nativeDynamicsCompressorNode.reduction.value:this._nativeDynamicsCompressorNode.reduction}get release(){return this._release}get threshold(){return this._threshold}},Xi=(e,t,n,r,i)=>()=>{let a=new WeakMap,o=async(o,s)=>{let c=n(o),l=hr(c,s);return l||(c=t(s,{attack:c.attack.value,channelCount:c.channelCount,channelCountMode:c.channelCountMode,channelInterpretation:c.channelInterpretation,knee:c.knee.value,ratio:c.ratio.value,release:c.release.value,threshold:c.threshold.value})),a.set(s,c),l?(await e(s,o.attack,c.attack),await e(s,o.knee,c.knee),await e(s,o.ratio,c.ratio),await e(s,o.release,c.release),await e(s,o.threshold,c.threshold)):(await r(s,o.attack,c.attack),await r(s,o.knee,c.knee),await r(s,o.ratio,c.ratio),await r(s,o.release,c.release),await r(s,o.threshold,c.threshold)),await i(o,s,c),c};return{render(e,t){let n=a.get(t);return n===void 0?o(e,t):Promise.resolve(n)}}},Zi=()=>new DOMException(``,`EncodingError`),Qi=e=>t=>new Promise((n,r)=>{if(e===null){r(SyntaxError());return}let i=e.document.head;if(i===null)r(SyntaxError());else{let a=e.document.createElement(`script`),o=new Blob([t],{type:`application/javascript`}),s=URL.createObjectURL(o),c=e.onerror,l=()=>{e.onerror=c,URL.revokeObjectURL(s)};e.onerror=(t,n,i,a,o)=>{if(n===s||n===e.location.href&&i===1&&a===1)return l(),r(o),!1;if(c!==null)return c(t,n,i,a,o)},a.onerror=()=>{l(),r(SyntaxError())},a.onload=()=>{l(),n()},a.src=s,a.type=`module`,i.appendChild(a)}}),$i=e=>class{constructor(e){this._nativeEventTarget=e,this._listeners=new WeakMap}addEventListener(t,n,r){if(n!==null){let i=this._listeners.get(n);i===void 0&&(i=e(this,n),typeof n==`function`&&this._listeners.set(n,i)),this._nativeEventTarget.addEventListener(t,i,r)}}dispatchEvent(e){return this._nativeEventTarget.dispatchEvent(e)}removeEventListener(e,t,n){let r=t===null?void 0:this._listeners.get(t);this._nativeEventTarget.removeEventListener(e,r===void 0?null:r,n)}},ea=e=>(t,n,r)=>{Object.defineProperties(e,{currentFrame:{configurable:!0,get(){return Math.round(t*n)}},currentTime:{configurable:!0,get(){return t}}});try{return r()}finally{e!==null&&(delete e.currentFrame,delete e.currentTime)}},ta=e=>async t=>{try{let e=await fetch(t);if(e.ok)return[await e.text(),e.url]}catch{}throw e()},na={channelCount:2,channelCountMode:`max`,channelInterpretation:`speakers`,gain:1},ra=(e,t,n,r,i,a)=>class extends e{constructor(e,o){let s=i(e),c=r(s,{...na,...o}),l=a(s),u=l?n():null;super(e,!1,c,u),this._gain=t(this,l,c.gain,Cr,Sr)}get gain(){return this._gain}},ia=(e,t,n,r,i)=>()=>{let a=new WeakMap,o=async(o,s)=>{let c=n(o),l=hr(c,s);return l||(c=t(s,{channelCount:c.channelCount,channelCountMode:c.channelCountMode,channelInterpretation:c.channelInterpretation,gain:c.gain.value})),a.set(s,c),l?await e(s,o.gain,c.gain):await r(s,o.gain,c.gain),await i(o,s,c),c};return{render(e,t){let n=a.get(t);return n===void 0?o(e,t):Promise.resolve(n)}}},aa=e=>t=>{let n=e(t);if(n.renderer===null)throw Error(`Missing the renderer of the given AudioNode in the audio graph.`);return n.renderer},oa=e=>t=>e.get(t)??0,sa=e=>t=>{let n=e(t);if(n.renderer===null)throw Error(`Missing the renderer of the given AudioParam in the audio graph.`);return n.renderer},ca=()=>new DOMException(``,`InvalidStateError`),la=e=>t=>{let n=e.get(t);if(n===void 0)throw ca();return n},ua=(e,t)=>n=>{let r=e.get(n);if(r!==void 0)return r;if(t===null)throw Error(`Missing the native OfflineAudioContext constructor.`);return r=new t(1,1,44100),e.set(n,r),r},da=e=>t=>{let n=e.get(t);if(n===void 0)throw Error(`The context has no set of AudioWorkletNodes.`);return n},fa=()=>new DOMException(``,`InvalidAccessError`),pa=e=>{e.getFrequencyResponse=(t=>(n,r,i)=>{if(n.length!==r.length||r.length!==i.length)throw fa();return t.call(e,n,r,i)})(e.getFrequencyResponse)},ma={channelCount:2,channelCountMode:`max`,channelInterpretation:`speakers`},ha=(e,t,n,r,i,a)=>class extends e{constructor(e,o){let s=r(e),c=i(s),l={...ma,...o},u=t(s,c?null:e.baseLatency,l),d=c?n(l.feedback,l.feedforward):null;super(e,!1,u,d),pa(u),this._nativeIIRFilterNode=u,a(this,1)}getFrequencyResponse(e,t,n){return this._nativeIIRFilterNode.getFrequencyResponse(e,t,n)}},ga=(e,t,n,r,i,a,o,s,c,l,u)=>{let d=l.length,f=s;for(let s=0;s<d;s+=1){let d=n[0]*l[s];for(let t=1;t<i;t+=1){let r=f-t&c-1;d+=n[t]*a[r],d-=e[t]*o[r]}for(let e=i;e<r;e+=1)d+=n[e]*a[f-e&c-1];for(let n=i;n<t;n+=1)d-=e[n]*o[f-n&c-1];a[f]=l[s],o[f]=d,f=f+1&c-1,u[s]=d}return f},_a=(e,t,n,r)=>{let i=n instanceof Float64Array?n:new Float64Array(n),a=r instanceof Float64Array?r:new Float64Array(r),o=i.length,s=a.length,c=Math.min(o,s);if(i[0]!==1){for(let e=0;e<o;e+=1)a[e]/=i[0];for(let e=1;e<s;e+=1)i[e]/=i[0]}let l=new Float32Array(32),u=new Float32Array(32),d=t.createBuffer(e.numberOfChannels,e.length,e.sampleRate),f=e.numberOfChannels;for(let t=0;t<f;t+=1){let n=e.getChannelData(t),r=d.getChannelData(t);l.fill(0),u.fill(0),ga(i,o,a,s,c,l,u,0,32,n,r)}return d},va=(e,t,n,r,i)=>(a,o)=>{let s=new WeakMap,c=null,l=async(l,u)=>{let d=null,f=t(l),p=hr(f,u);if(u.createIIRFilter===void 0?d=e(u,{buffer:null,channelCount:2,channelCountMode:`max`,channelInterpretation:`speakers`,loop:!1,loopEnd:0,loopStart:0,playbackRate:1}):p||(f=u.createIIRFilter(o,a)),s.set(u,d===null?f:d),d!==null){if(c===null){if(n===null)throw Error(`Missing the native OfflineAudioContext constructor.`);let e=new n(l.context.destination.channelCount,l.context.length,u.sampleRate);c=(async()=>(await r(l,e,e.destination),_a(await i(e),u,a,o)))()}let e=await c;return d.buffer=e,d.start(0),d}return await r(l,u,f),f};return{render(e,t){let n=s.get(t);return n===void 0?l(e,t):Promise.resolve(n)}}},ya=(e,t,n,r,i,a)=>o=>(s,c)=>{let l=e.get(s);if(l===void 0){if(!o&&a(s)){let e=r(s),{outputs:a}=n(s);for(let n of a)if(Hr(n))t(e,r(n[0]),n[1],n[2]);else{let t=i(n[0]);e.disconnect(t,n[1])}}e.set(s,c)}else e.set(s,l+c)},ba=e=>t=>e!==null&&t instanceof e,xa=e=>t=>e!==null&&typeof e.AudioNode==`function`&&t instanceof e.AudioNode,Sa=e=>t=>e!==null&&typeof e.AudioParam==`function`&&t instanceof e.AudioParam,Ca=(e,t)=>n=>e(n)||t(n),wa=e=>t=>e!==null&&t instanceof e,Ta=e=>e!==null&&e.isSecureContext,Ea=(e,t,n,r,i,a)=>class extends n{constructor(n,a){super(n),this._nativeContext=n,Gn.set(this,n),r(n)&&i.set(n,new Set),this._destination=new e(this,a),this._listener=t(this,n),this._onstatechange=null}get currentTime(){return this._nativeContext.currentTime}get destination(){return this._destination}get listener(){return this._listener}get onstatechange(){return this._onstatechange}set onstatechange(e){let t=typeof e==`function`?a(this,e):null;this._nativeContext.onstatechange=t;let n=this._nativeContext.onstatechange;this._onstatechange=n!==null&&n===t?e:n}get sampleRate(){return this._nativeContext.sampleRate}get state(){return this._nativeContext.state}},Da=e=>{let t=new Uint32Array([1179011410,40,1163280727,544501094,16,131073,44100,176400,1048580,1635017060,4,0]);try{let n=e.decodeAudioData(t.buffer,()=>{});return n!==void 0&&(n.catch(()=>{}),!0)}catch{}return!1},Oa=(e,t)=>(n,r,i)=>{let a=new Set;return n.connect=(i=>(o,s=0,c=0)=>{let l=a.size===0;if(t(o))return i.call(n,o,s,c),e(a,[o,s,c],e=>e[0]===o&&e[1]===s&&e[2]===c,!0),l&&r(),o;i.call(n,o,s),e(a,[o,s],e=>e[0]===o&&e[1]===s,!0),l&&r()})(n.connect),n.disconnect=(e=>(r,o,s)=>{let c=a.size>0;if(r===void 0)e.apply(n),a.clear();else if(typeof r==`number`){e.call(n,r);for(let e of a)e[1]===r&&a.delete(e)}else{t(r)?e.call(n,r,o,s):e.call(n,r,o);for(let e of a)e[0]===r&&(o===void 0||e[1]===o)&&(s===void 0||e[2]===s)&&a.delete(e)}let l=a.size===0;c&&l&&i()})(n.disconnect),n},z=(e,t,n)=>{let r=t[n];r!==void 0&&r!==e[n]&&(e[n]=r)},B=(e,t)=>{z(e,t,`channelCount`),z(e,t,`channelCountMode`),z(e,t,`channelInterpretation`)},ka=e=>typeof e.getFloatTimeDomainData==`function`,Aa=e=>{e.getFloatTimeDomainData=t=>{let n=new Uint8Array(t.length);e.getByteTimeDomainData(n);let r=Math.max(n.length,e.fftSize);for(let e=0;e<r;e+=1)t[e]=(n[e]-128)*.0078125;return t}},ja=(e,t)=>(n,r)=>{let i=n.createAnalyser();if(B(i,r),!(r.maxDecibels>r.minDecibels))throw t();return z(i,r,`fftSize`),z(i,r,`maxDecibels`),z(i,r,`minDecibels`),z(i,r,`smoothingTimeConstant`),e(ka,()=>ka(i))||Aa(i),i},Ma=e=>e===null?null:e.hasOwnProperty(`AudioBuffer`)?e.AudioBuffer:null,V=(e,t,n)=>{let r=t[n];r!==void 0&&r!==e[n].value&&(e[n].value=r)},Na=e=>{e.start=(t=>{let n=!1;return(r=0,i=0,a)=>{if(n)throw ca();t.call(e,r,i,a),n=!0}})(e.start)},Pa=e=>{e.start=(t=>(n=0,r=0,i)=>{if(typeof i==`number`&&i<0||r<0||n<0)throw RangeError(`The parameters can't be negative.`);t.call(e,n,r,i)})(e.start)},Fa=e=>{e.stop=(t=>(n=0)=>{if(n<0)throw RangeError(`The parameter can't be negative.`);t.call(e,n)})(e.stop)},Ia=(e,t,n,r,i,a,o,s,c,l,u)=>(d,f)=>{let p=d.createBufferSource();return B(p,f),V(p,f,`playbackRate`),z(p,f,`buffer`),z(p,f,`loop`),z(p,f,`loopEnd`),z(p,f,`loopStart`),t(n,()=>n(d))||Na(p),t(r,()=>r(d))||c(p),t(i,()=>i(d))||l(p,d),t(a,()=>a(d))||Pa(p),t(o,()=>o(d))||u(p,d),t(s,()=>s(d))||Fa(p),e(d,p),p},La=e=>e===null?null:e.hasOwnProperty(`AudioContext`)?e.AudioContext:e.hasOwnProperty(`webkitAudioContext`)?e.webkitAudioContext:null,Ra=(e,t)=>(n,r,i)=>{let a=n.destination;if(a.channelCount!==r)try{a.channelCount=r}catch{}i&&a.channelCountMode!==`explicit`&&(a.channelCountMode=`explicit`),a.maxChannelCount===0&&Object.defineProperty(a,"maxChannelCount",{value:r});let o=e(n,{channelCount:r,channelCountMode:a.channelCountMode,channelInterpretation:a.channelInterpretation,gain:1});return t(o,`channelCount`,e=>()=>e.call(o),e=>t=>{e.call(o,t);try{a.channelCount=t}catch(e){if(t>a.maxChannelCount)throw e}}),t(o,`channelCountMode`,e=>()=>e.call(o),e=>t=>{e.call(o,t),a.channelCountMode=t}),t(o,`channelInterpretation`,e=>()=>e.call(o),e=>t=>{e.call(o,t),a.channelInterpretation=t}),Object.defineProperty(o,"maxChannelCount",{get:()=>a.maxChannelCount}),o.connect(a),o},za=e=>e===null?null:e.hasOwnProperty(`AudioWorkletNode`)?e.AudioWorkletNode:null,Ba=(e,t)=>e===null?512:Math.max(512,Math.min(16384,2**Math.round(Math.log2(e*t)))),Va=(e,t)=>{let n=e.createBiquadFilter();return B(n,t),V(n,t,`Q`),V(n,t,`detune`),V(n,t,`frequency`),V(n,t,`gain`),z(n,t,`type`),n},Ha=(e,t)=>(n,r)=>{let i=n.createChannelMerger(r.numberOfInputs);return e!==null&&e.name===`webkitAudioContext`&&t(n,i),B(i,r),i},Ua=e=>{let t=e.numberOfOutputs;Object.defineProperty(e,"channelCount",{get:()=>t,set:e=>{if(e!==t)throw ca()}}),Object.defineProperty(e,"channelCountMode",{get:()=>`explicit`,set:e=>{if(e!==`explicit`)throw ca()}}),Object.defineProperty(e,"channelInterpretation",{get:()=>`discrete`,set:e=>{if(e!==`discrete`)throw ca()}})},Wa=(e,t)=>{let n=e.createChannelSplitter(t.numberOfOutputs);return B(n,t),Ua(n),n},Ga=(e,t,n,r,i)=>(a,o)=>{if(a.createConstantSource===void 0)return n(a,o);let s=a.createConstantSource();return B(s,o),V(s,o,`offset`),t(r,()=>r(a))||Pa(s),t(i,()=>i(a))||Fa(s),e(a,s),s},Ka=(e,t)=>(e.connect=t.connect.bind(t),e.disconnect=t.disconnect.bind(t),e),qa=(e,t,n,r)=>(i,{offset:a,...o})=>{let s=i.createBuffer(1,2,44100),c=t(i,{buffer:null,channelCount:2,channelCountMode:`max`,channelInterpretation:`speakers`,loop:!1,loopEnd:0,loopStart:0,playbackRate:1}),l=n(i,{...o,gain:a}),u=s.getChannelData(0);return u[0]=1,u[1]=1,c.buffer=s,c.loop=!0,e(i,c),r(Ka({get bufferSize(){},get channelCount(){return l.channelCount},set channelCount(e){l.channelCount=e},get channelCountMode(){return l.channelCountMode},set channelCountMode(e){l.channelCountMode=e},get channelInterpretation(){return l.channelInterpretation},set channelInterpretation(e){l.channelInterpretation=e},get context(){return l.context},get inputs(){return[]},get numberOfInputs(){return c.numberOfInputs},get numberOfOutputs(){return l.numberOfOutputs},get offset(){return l.gain},get onended(){return c.onended},set onended(e){c.onended=e},addEventListener(...e){return c.addEventListener(e[0],e[1],e[2])},dispatchEvent(...e){return c.dispatchEvent(e[0])},removeEventListener(...e){return c.removeEventListener(e[0],e[1],e[2])},start(e=0){c.start.call(c,e)},stop(e=0){c.stop.call(c,e)}},l),()=>c.connect(l),()=>c.disconnect(l))},Ja=(e,t)=>(n,r)=>{let i=n.createConvolver();if(B(i,r),r.disableNormalization===i.normalize&&(i.normalize=!r.disableNormalization),z(i,r,`buffer`),r.channelCount>2||(t(i,`channelCount`,e=>()=>e.call(i),t=>n=>{if(n>2)throw e();return t.call(i,n)}),r.channelCountMode===`max`))throw e();return t(i,`channelCountMode`,e=>()=>e.call(i),t=>n=>{if(n===`max`)throw e();return t.call(i,n)}),i},Ya=(e,t)=>{let n=e.createDelay(t.maxDelayTime);return B(n,t),V(n,t,`delayTime`),n},Xa=e=>(t,n)=>{let r=t.createDynamicsCompressor();if(B(r,n),n.channelCount>2||n.channelCountMode===`max`)throw e();return V(r,n,`attack`),V(r,n,`knee`),V(r,n,`ratio`),V(r,n,`release`),V(r,n,`threshold`),r},Za=(e,t)=>{let n=e.createGain();return B(n,t),V(n,t,`gain`),n},Qa=e=>(t,n,r)=>{if(t.createIIRFilter===void 0)return e(t,n,r);let i=t.createIIRFilter(r.feedforward,r.feedback);return B(i,r),i};function $a(e,t){let n=t[0]*t[0]+t[1]*t[1];return[(e[0]*t[0]+e[1]*t[1])/n,(e[1]*t[0]-e[0]*t[1])/n]}function eo(e,t){return[e[0]*t[0]-e[1]*t[1],e[0]*t[1]+e[1]*t[0]]}function to(e,t){let n=[0,0];for(let r=e.length-1;r>=0;--r)n=eo(n,t),n[0]+=e[r];return n}var no=(e,t,n,r)=>(i,a,{channelCount:o,channelCountMode:s,channelInterpretation:c,feedback:l,feedforward:u})=>{let d=Ba(a,i.sampleRate),f=l instanceof Float64Array?l:new Float64Array(l),p=u instanceof Float64Array?u:new Float64Array(u),m=f.length,h=p.length,g=Math.min(m,h);if(m===0||m>20)throw r();if(f[0]===0)throw t();if(h===0||h>20)throw r();if(p[0]===0)throw t();if(f[0]!==1){for(let e=0;e<h;e+=1)p[e]/=f[0];for(let e=1;e<m;e+=1)f[e]/=f[0]}let _=n(i,d,o,o);_.channelCount=o,_.channelCountMode=s,_.channelInterpretation=c;let v=[],y=[],b=[];for(let e=0;e<o;e+=1){v.push(0);let e=new Float32Array(32),t=new Float32Array(32);e.fill(0),t.fill(0),y.push(e),b.push(t)}_.onaudioprocess=e=>{let t=e.inputBuffer,n=e.outputBuffer,r=t.numberOfChannels;for(let e=0;e<r;e+=1){let r=t.getChannelData(e),i=n.getChannelData(e);v[e]=ga(f,m,p,h,g,y[e],b[e],v[e],32,r,i)}};let x=i.sampleRate/2;return Ka({get bufferSize(){return d},get channelCount(){return _.channelCount},set channelCount(e){_.channelCount=e},get channelCountMode(){return _.channelCountMode},set channelCountMode(e){_.channelCountMode=e},get channelInterpretation(){return _.channelInterpretation},set channelInterpretation(e){_.channelInterpretation=e},get context(){return _.context},get inputs(){return[_]},get numberOfInputs(){return _.numberOfInputs},get numberOfOutputs(){return _.numberOfOutputs},addEventListener(...e){return _.addEventListener(e[0],e[1],e[2])},dispatchEvent(...e){return _.dispatchEvent(e[0])},getFrequencyResponse(t,n,r){if(t.length!==n.length||n.length!==r.length)throw e();let i=t.length;for(let e=0;e<i;e+=1){let i=-Math.PI*(t[e]/x),a=[Math.cos(i),Math.sin(i)],o=$a(to(p,a),to(f,a));n[e]=Math.sqrt(o[0]*o[0]+o[1]*o[1]),r[e]=Math.atan2(o[1],o[0])}},removeEventListener(...e){return _.removeEventListener(e[0],e[1],e[2])}},_)},ro=e=>e===null?null:e.hasOwnProperty(`OfflineAudioContext`)?e.OfflineAudioContext:e.hasOwnProperty(`webkitOfflineAudioContext`)?e.webkitOfflineAudioContext:null,io=(e,t,n,r,i,a)=>(o,s)=>{let c=o.createOscillator();return B(c,s),V(c,s,`detune`),V(c,s,`frequency`),s.periodicWave===void 0?z(c,s,`type`):c.setPeriodicWave(s.periodicWave),t(n,()=>n(o))||Pa(c),t(r,()=>r(o))||a(c,o),t(i,()=>i(o))||Fa(c),e(o,c),c},ao=e=>(t,n)=>{let r=t.createPanner();return r.orientationX===void 0?e(t,n):(B(r,n),V(r,n,`orientationX`),V(r,n,`orientationY`),V(r,n,`orientationZ`),V(r,n,`positionX`),V(r,n,`positionY`),V(r,n,`positionZ`),z(r,n,`coneInnerAngle`),z(r,n,`coneOuterAngle`),z(r,n,`coneOuterGain`),z(r,n,`distanceModel`),z(r,n,`maxDistance`),z(r,n,`panningModel`),z(r,n,`refDistance`),z(r,n,`rolloffFactor`),r)},oo=(e,t,n,r,i,a,o,s,c,l)=>(u,{coneInnerAngle:d,coneOuterAngle:f,coneOuterGain:p,distanceModel:m,maxDistance:h,orientationX:g,orientationY:_,orientationZ:v,panningModel:y,positionX:b,positionY:x,positionZ:S,refDistance:C,rolloffFactor:w,...T})=>{let E=u.createPanner();if(T.channelCount>2||T.channelCountMode===`max`)throw o();B(E,T);let D={channelCount:1,channelCountMode:`explicit`,channelInterpretation:`discrete`},O=n(u,{...D,channelInterpretation:`speakers`,numberOfInputs:6}),k=r(u,{...T,gain:1}),ee=r(u,{...D,gain:1}),te=r(u,{...D,gain:0}),ne=r(u,{...D,gain:0}),A=r(u,{...D,gain:0}),re=r(u,{...D,gain:0}),j=r(u,{...D,gain:0}),M=i(u,256,6,1),N=a(u,{...D,curve:new Float32Array([1,1]),oversample:`none`}),ie=[g,_,v],ae=[b,x,S],oe=new Float32Array(1);M.onaudioprocess=({inputBuffer:e})=>{let t=[c(e,oe,0),c(e,oe,1),c(e,oe,2)];t.some((e,t)=>e!==ie[t])&&(E.setOrientation(...t),ie=t);let n=[c(e,oe,3),c(e,oe,4),c(e,oe,5)];n.some((e,t)=>e!==ae[t])&&(E.setPosition(...n),ae=n)},Object.defineProperty(te.gain,"defaultValue",{get:()=>0}),Object.defineProperty(ne.gain,"defaultValue",{get:()=>0}),Object.defineProperty(A.gain,"defaultValue",{get:()=>0}),Object.defineProperty(re.gain,"defaultValue",{get:()=>0}),Object.defineProperty(j.gain,"defaultValue",{get:()=>0});let P={get bufferSize(){},get channelCount(){return E.channelCount},set channelCount(e){if(e>2)throw o();k.channelCount=e,E.channelCount=e},get channelCountMode(){return E.channelCountMode},set channelCountMode(e){if(e===`max`)throw o();k.channelCountMode=e,E.channelCountMode=e},get channelInterpretation(){return E.channelInterpretation},set channelInterpretation(e){k.channelInterpretation=e,E.channelInterpretation=e},get coneInnerAngle(){return E.coneInnerAngle},set coneInnerAngle(e){E.coneInnerAngle=e},get coneOuterAngle(){return E.coneOuterAngle},set coneOuterAngle(e){E.coneOuterAngle=e},get coneOuterGain(){return E.coneOuterGain},set coneOuterGain(e){if(e<0||e>1)throw t();E.coneOuterGain=e},get context(){return E.context},get distanceModel(){return E.distanceModel},set distanceModel(e){E.distanceModel=e},get inputs(){return[k]},get maxDistance(){return E.maxDistance},set maxDistance(e){if(e<0)throw RangeError();E.maxDistance=e},get numberOfInputs(){return E.numberOfInputs},get numberOfOutputs(){return E.numberOfOutputs},get orientationX(){return ee.gain},get orientationY(){return te.gain},get orientationZ(){return ne.gain},get panningModel(){return E.panningModel},set panningModel(e){E.panningModel=e},get positionX(){return A.gain},get positionY(){return re.gain},get positionZ(){return j.gain},get refDistance(){return E.refDistance},set refDistance(e){if(e<0)throw RangeError();E.refDistance=e},get rolloffFactor(){return E.rolloffFactor},set rolloffFactor(e){if(e<0)throw RangeError();E.rolloffFactor=e},addEventListener(...e){return k.addEventListener(e[0],e[1],e[2])},dispatchEvent(...e){return k.dispatchEvent(e[0])},removeEventListener(...e){return k.removeEventListener(e[0],e[1],e[2])}};return d!==P.coneInnerAngle&&(P.coneInnerAngle=d),f!==P.coneOuterAngle&&(P.coneOuterAngle=f),p!==P.coneOuterGain&&(P.coneOuterGain=p),m!==P.distanceModel&&(P.distanceModel=m),h!==P.maxDistance&&(P.maxDistance=h),g!==P.orientationX.value&&(P.orientationX.value=g),_!==P.orientationY.value&&(P.orientationY.value=_),v!==P.orientationZ.value&&(P.orientationZ.value=v),y!==P.panningModel&&(P.panningModel=y),b!==P.positionX.value&&(P.positionX.value=b),x!==P.positionY.value&&(P.positionY.value=x),S!==P.positionZ.value&&(P.positionZ.value=S),C!==P.refDistance&&(P.refDistance=C),w!==P.rolloffFactor&&(P.rolloffFactor=w),(ie[0]!==1||ie[1]!==0||ie[2]!==0)&&E.setOrientation(...ie),(ae[0]!==0||ae[1]!==0||ae[2]!==0)&&E.setPosition(...ae),l(Ka(P,E),()=>{k.connect(E),e(k,N,0,0),N.connect(ee).connect(O,0,0),N.connect(te).connect(O,0,1),N.connect(ne).connect(O,0,2),N.connect(A).connect(O,0,3),N.connect(re).connect(O,0,4),N.connect(j).connect(O,0,5),O.connect(M).connect(u.destination)},()=>{k.disconnect(E),s(k,N,0,0),N.disconnect(ee),ee.disconnect(O),N.disconnect(te),te.disconnect(O),N.disconnect(ne),ne.disconnect(O),N.disconnect(A),A.disconnect(O),N.disconnect(re),re.disconnect(O),N.disconnect(j),j.disconnect(O),O.disconnect(M),M.disconnect(u.destination)})},so=e=>(t,{disableNormalization:n,imag:r,real:i})=>{let a=r instanceof Float32Array?r:new Float32Array(r),o=i instanceof Float32Array?i:new Float32Array(i),s=t.createPeriodicWave(o,a,{disableNormalization:n});if(Array.from(r).length<2)throw e();return s},co=(e,t,n,r)=>e.createScriptProcessor(t,n,r),lo=(e,t)=>(n,r)=>{let i=r.channelCountMode;if(i===`clamped-max`)throw t();if(n.createStereoPanner===void 0)return e(n,r);let a=n.createStereoPanner();return B(a,r),V(a,r,`pan`),Object.defineProperty(a,"channelCountMode",{get:()=>i,set:e=>{if(e!==i)throw t()}}),a},uo=(e,t,n,r,i,a)=>{let o=16385,s=new Float32Array([1,1]),c=Math.PI/2,l={channelCount:1,channelCountMode:`explicit`,channelInterpretation:`discrete`},u={...l,oversample:`none`},d=(e,t,i,a)=>{let d=new Float32Array(o),f=new Float32Array(o);for(let e=0;e<o;e+=1){let t=e/16384*c;d[e]=Math.cos(t),f[e]=Math.sin(t)}let p=n(e,{...l,gain:0}),m=r(e,{...u,curve:d}),h=r(e,{...u,curve:s}),g=n(e,{...l,gain:0}),_=r(e,{...u,curve:f});return{connectGraph(){t.connect(p),t.connect(h.inputs===void 0?h:h.inputs[0]),t.connect(g),h.connect(i),i.connect(m.inputs===void 0?m:m.inputs[0]),i.connect(_.inputs===void 0?_:_.inputs[0]),m.connect(p.gain),_.connect(g.gain),p.connect(a,0,0),g.connect(a,0,1)},disconnectGraph(){t.disconnect(p),t.disconnect(h.inputs===void 0?h:h.inputs[0]),t.disconnect(g),h.disconnect(i),i.disconnect(m.inputs===void 0?m:m.inputs[0]),i.disconnect(_.inputs===void 0?_:_.inputs[0]),m.disconnect(p.gain),_.disconnect(g.gain),p.disconnect(a,0,0),g.disconnect(a,0,1)}}},f=(e,i,a,d)=>{let f=new Float32Array(o),p=new Float32Array(o),m=new Float32Array(o),h=new Float32Array(o),g=8192;for(let e=0;e<o;e+=1)if(e>g){let t=(e-g)/8192*c;f[e]=Math.cos(t),p[e]=Math.sin(t),m[e]=0,h[e]=1}else{let t=e/8192*c;f[e]=1,p[e]=0,m[e]=Math.cos(t),h[e]=Math.sin(t)}let _=t(e,{channelCount:2,channelCountMode:`explicit`,channelInterpretation:`discrete`,numberOfOutputs:2}),v=n(e,{...l,gain:0}),y=r(e,{...u,curve:f}),b=n(e,{...l,gain:0}),x=r(e,{...u,curve:p}),S=r(e,{...u,curve:s}),C=n(e,{...l,gain:0}),w=r(e,{...u,curve:m}),T=n(e,{...l,gain:0}),E=r(e,{...u,curve:h});return{connectGraph(){i.connect(_),i.connect(S.inputs===void 0?S:S.inputs[0]),_.connect(v,0),_.connect(b,0),_.connect(C,1),_.connect(T,1),S.connect(a),a.connect(y.inputs===void 0?y:y.inputs[0]),a.connect(x.inputs===void 0?x:x.inputs[0]),a.connect(w.inputs===void 0?w:w.inputs[0]),a.connect(E.inputs===void 0?E:E.inputs[0]),y.connect(v.gain),x.connect(b.gain),w.connect(C.gain),E.connect(T.gain),v.connect(d,0,0),C.connect(d,0,0),b.connect(d,0,1),T.connect(d,0,1)},disconnectGraph(){i.disconnect(_),i.disconnect(S.inputs===void 0?S:S.inputs[0]),_.disconnect(v,0),_.disconnect(b,0),_.disconnect(C,1),_.disconnect(T,1),S.disconnect(a),a.disconnect(y.inputs===void 0?y:y.inputs[0]),a.disconnect(x.inputs===void 0?x:x.inputs[0]),a.disconnect(w.inputs===void 0?w:w.inputs[0]),a.disconnect(E.inputs===void 0?E:E.inputs[0]),y.disconnect(v.gain),x.disconnect(b.gain),w.disconnect(C.gain),E.disconnect(T.gain),v.disconnect(d,0,0),C.disconnect(d,0,0),b.disconnect(d,0,1),T.disconnect(d,0,1)}}},p=(e,t,n,r,a)=>{if(t===1)return d(e,n,r,a);if(t===2)return f(e,n,r,a);throw i()};return(t,{channelCount:r,channelCountMode:o,pan:s,...c})=>{if(o===`max`)throw i();let l=e(t,{...c,channelCount:1,channelCountMode:o,numberOfInputs:2}),u=n(t,{...c,channelCount:r,channelCountMode:o,gain:1}),d=n(t,{channelCount:1,channelCountMode:`explicit`,channelInterpretation:`discrete`,gain:s}),{connectGraph:f,disconnectGraph:m}=p(t,r,u,d,l);Object.defineProperty(d.gain,"defaultValue",{get:()=>0}),Object.defineProperty(d.gain,"maxValue",{get:()=>1}),Object.defineProperty(d.gain,"minValue",{get:()=>-1});let h={get bufferSize(){},get channelCount(){return u.channelCount},set channelCount(e){u.channelCount!==e&&(g&&m(),{connectGraph:f,disconnectGraph:m}=p(t,e,u,d,l),g&&f()),u.channelCount=e},get channelCountMode(){return u.channelCountMode},set channelCountMode(e){if(e===`clamped-max`||e===`max`)throw i();u.channelCountMode=e},get channelInterpretation(){return u.channelInterpretation},set channelInterpretation(e){u.channelInterpretation=e},get context(){return u.context},get inputs(){return[u]},get numberOfInputs(){return u.numberOfInputs},get numberOfOutputs(){return u.numberOfOutputs},get pan(){return d.gain},addEventListener(...e){return u.addEventListener(e[0],e[1],e[2])},dispatchEvent(...e){return u.dispatchEvent(e[0])},removeEventListener(...e){return u.removeEventListener(e[0],e[1],e[2])}},g=!1;return a(Ka(h,l),()=>{f(),g=!0},()=>{m(),g=!1})}},fo=(e,t,n,r,i,a,o)=>(s,c)=>{let l=s.createWaveShaper();if(a!==null&&a.name===`webkitAudioContext`&&s.createGain().gain.automationRate===void 0)return n(s,c);B(l,c);let u=c.curve===null||c.curve instanceof Float32Array?c.curve:new Float32Array(c.curve);if(u!==null&&u.length<2)throw t();z(l,{curve:u},`curve`),z(l,c,`oversample`);let d=null,f=!1;return o(l,`curve`,e=>()=>e.call(l),t=>n=>(t.call(l,n),f&&(r(n)&&d===null?d=e(s,l):!r(n)&&d!==null&&(d(),d=null)),n)),i(l,()=>{f=!0,r(l.curve)&&(d=e(s,l))},()=>{f=!1,d!==null&&(d(),d=null)})},po=(e,t,n,r,i)=>(a,{curve:o,oversample:s,...c})=>{let l=a.createWaveShaper(),u=a.createWaveShaper();B(l,c),B(u,c);let d=n(a,{...c,gain:1}),f=n(a,{...c,gain:-1}),p=n(a,{...c,gain:1}),m=n(a,{...c,gain:-1}),h=null,g=!1,_=null,v={get bufferSize(){},get channelCount(){return l.channelCount},set channelCount(e){d.channelCount=e,f.channelCount=e,l.channelCount=e,p.channelCount=e,u.channelCount=e,m.channelCount=e},get channelCountMode(){return l.channelCountMode},set channelCountMode(e){d.channelCountMode=e,f.channelCountMode=e,l.channelCountMode=e,p.channelCountMode=e,u.channelCountMode=e,m.channelCountMode=e},get channelInterpretation(){return l.channelInterpretation},set channelInterpretation(e){d.channelInterpretation=e,f.channelInterpretation=e,l.channelInterpretation=e,p.channelInterpretation=e,u.channelInterpretation=e,m.channelInterpretation=e},get context(){return l.context},get curve(){return _},set curve(n){if(n!==null&&n.length<2)throw t();if(n===null)l.curve=n,u.curve=n;else{let e=n.length,t=new Float32Array(e+2-e%2),r=new Float32Array(e+2-e%2);t[0]=n[0],r[0]=-n[e-1];let i=Math.ceil((e+1)/2),a=(e+1)/2-1;for(let o=1;o<i;o+=1){let s=o/i*a,c=Math.floor(s),l=Math.ceil(s);t[o]=c===l?n[c]:(1-(s-c))*n[c]+(1-(l-s))*n[l],r[o]=c===l?-n[e-1-c]:-((1-(s-c))*n[e-1-c])-(1-(l-s))*n[e-1-l]}t[i]=e%2==1?n[i-1]:(n[i-2]+n[i-1])/2,l.curve=t,u.curve=r}_=n,g&&(r(_)&&h===null?h=e(a,d):h!==null&&(h(),h=null))},get inputs(){return[d]},get numberOfInputs(){return l.numberOfInputs},get numberOfOutputs(){return l.numberOfOutputs},get oversample(){return l.oversample},set oversample(e){l.oversample=e,u.oversample=e},addEventListener(...e){return d.addEventListener(e[0],e[1],e[2])},dispatchEvent(...e){return d.dispatchEvent(e[0])},removeEventListener(...e){return d.removeEventListener(e[0],e[1],e[2])}};return o!==null&&(v.curve=o instanceof Float32Array?o:new Float32Array(o)),s!==v.oversample&&(v.oversample=s),i(Ka(v,p),()=>{d.connect(l).connect(p),d.connect(f).connect(u).connect(m).connect(p),g=!0,r(_)&&(h=e(a,d))},()=>{d.disconnect(l),l.disconnect(p),d.disconnect(f),f.disconnect(u),u.disconnect(m),m.disconnect(p),g=!1,h!==null&&(h(),h=null)})},mo=()=>new DOMException(``,`NotSupportedError`),ho={numberOfChannels:1},go=(e,t,n,r,i)=>class extends e{constructor(e,n,i){let a;if(typeof e==`number`&&n!==void 0&&i!==void 0)a={length:n,numberOfChannels:e,sampleRate:i};else if(typeof e==`object`)a=e;else throw Error(`The given parameters are not valid.`);let{length:o,numberOfChannels:s,sampleRate:c}={...ho,...a},l=r(s,o,c);t(Da,()=>Da(l))||l.addEventListener(`statechange`,(()=>{let e=0,t=n=>{this._state===`running`&&(e>0?(l.removeEventListener(`statechange`,t),n.stopImmediatePropagation(),this._waitForThePromiseToSettle(n)):e+=1)};return t})()),super(l,s),this._length=o,this._nativeOfflineAudioContext=l,this._state=null}get length(){return this._nativeOfflineAudioContext.length===void 0?this._length:this._nativeOfflineAudioContext.length}get state(){return this._state===null?this._nativeOfflineAudioContext.state:this._state}startRendering(){return this._state===`running`?Promise.reject(n()):(this._state=`running`,i(this.destination,this._nativeOfflineAudioContext).finally(()=>{this._state=null,Lr(this)}))}_waitForThePromiseToSettle(e){this._state===null?this._nativeOfflineAudioContext.dispatchEvent(e):setTimeout(()=>this._waitForThePromiseToSettle(e))}},_o={channelCount:2,channelCountMode:`max`,channelInterpretation:`speakers`,detune:0,frequency:440,periodicWave:void 0,type:`sine`},vo=(e,t,n,r,i,a,o)=>class extends e{constructor(e,o){let s=i(e),c={..._o,...o},l=n(s,c),u=a(s),d=u?r():null,f=e.sampleRate/2;super(e,!1,l,d),this._detune=t(this,u,l.detune,153600,-153600),this._frequency=t(this,u,l.frequency,f,-f),this._nativeOscillatorNode=l,this._onended=null,this._oscillatorNodeRenderer=d,this._oscillatorNodeRenderer!==null&&c.periodicWave!==void 0&&(this._oscillatorNodeRenderer.periodicWave=c.periodicWave)}get detune(){return this._detune}get frequency(){return this._frequency}get onended(){return this._onended}set onended(e){let t=typeof e==`function`?o(this,e):null;this._nativeOscillatorNode.onended=t;let n=this._nativeOscillatorNode.onended;this._onended=n!==null&&n===t?e:n}get type(){return this._nativeOscillatorNode.type}set type(e){this._nativeOscillatorNode.type=e,this._oscillatorNodeRenderer!==null&&(this._oscillatorNodeRenderer.periodicWave=null)}setPeriodicWave(e){this._nativeOscillatorNode.setPeriodicWave(e),this._oscillatorNodeRenderer!==null&&(this._oscillatorNodeRenderer.periodicWave=e)}start(e=0){if(this._nativeOscillatorNode.start(e),this._oscillatorNodeRenderer!==null&&(this._oscillatorNodeRenderer.start=e),this.context.state!==`closed`){or(this);let e=()=>{this._nativeOscillatorNode.removeEventListener(`ended`,e),wr(this)&&cr(this)};this._nativeOscillatorNode.addEventListener(`ended`,e)}}stop(e=0){this._nativeOscillatorNode.stop(e),this._oscillatorNodeRenderer!==null&&(this._oscillatorNodeRenderer.stop=e)}},yo=(e,t,n,r,i)=>()=>{let a=new WeakMap,o=null,s=null,c=null,l=async(l,u)=>{let d=n(l),f=hr(d,u);return f||(d=t(u,{channelCount:d.channelCount,channelCountMode:d.channelCountMode,channelInterpretation:d.channelInterpretation,detune:d.detune.value,frequency:d.frequency.value,periodicWave:o===null?void 0:o,type:d.type}),s!==null&&d.start(s),c!==null&&d.stop(c)),a.set(u,d),f?(await e(u,l.detune,d.detune),await e(u,l.frequency,d.frequency)):(await r(u,l.detune,d.detune),await r(u,l.frequency,d.frequency)),await i(l,u,d),d};return{set periodicWave(e){o=e},set start(e){s=e},set stop(e){c=e},render(e,t){let n=a.get(t);return n===void 0?l(e,t):Promise.resolve(n)}}},bo={channelCount:2,channelCountMode:`clamped-max`,channelInterpretation:`speakers`,coneInnerAngle:360,coneOuterAngle:360,coneOuterGain:0,distanceModel:`inverse`,maxDistance:1e4,orientationX:1,orientationY:0,orientationZ:0,panningModel:`equalpower`,positionX:0,positionY:0,positionZ:0,refDistance:1,rolloffFactor:1},xo=(e,t,n,r,i,a,o)=>class extends e{constructor(e,s){let c=i(e),l=n(c,{...bo,...s}),u=a(c),d=u?r():null;super(e,!1,l,d),this._nativePannerNode=l,this._orientationX=t(this,u,l.orientationX,Cr,Sr),this._orientationY=t(this,u,l.orientationY,Cr,Sr),this._orientationZ=t(this,u,l.orientationZ,Cr,Sr),this._positionX=t(this,u,l.positionX,Cr,Sr),this._positionY=t(this,u,l.positionY,Cr,Sr),this._positionZ=t(this,u,l.positionZ,Cr,Sr),o(this,1)}get coneInnerAngle(){return this._nativePannerNode.coneInnerAngle}set coneInnerAngle(e){this._nativePannerNode.coneInnerAngle=e}get coneOuterAngle(){return this._nativePannerNode.coneOuterAngle}set coneOuterAngle(e){this._nativePannerNode.coneOuterAngle=e}get coneOuterGain(){return this._nativePannerNode.coneOuterGain}set coneOuterGain(e){this._nativePannerNode.coneOuterGain=e}get distanceModel(){return this._nativePannerNode.distanceModel}set distanceModel(e){this._nativePannerNode.distanceModel=e}get maxDistance(){return this._nativePannerNode.maxDistance}set maxDistance(e){this._nativePannerNode.maxDistance=e}get orientationX(){return this._orientationX}get orientationY(){return this._orientationY}get orientationZ(){return this._orientationZ}get panningModel(){return this._nativePannerNode.panningModel}set panningModel(e){this._nativePannerNode.panningModel=e}get positionX(){return this._positionX}get positionY(){return this._positionY}get positionZ(){return this._positionZ}get refDistance(){return this._nativePannerNode.refDistance}set refDistance(e){this._nativePannerNode.refDistance=e}get rolloffFactor(){return this._nativePannerNode.rolloffFactor}set rolloffFactor(e){this._nativePannerNode.rolloffFactor=e}},So=(e,t,n,r,i,a,o,s,c,l)=>()=>{let u=new WeakMap,d=null,f=async(f,p)=>{let m=null,h=a(f),g={channelCount:h.channelCount,channelCountMode:h.channelCountMode,channelInterpretation:h.channelInterpretation},_={...g,coneInnerAngle:h.coneInnerAngle,coneOuterAngle:h.coneOuterAngle,coneOuterGain:h.coneOuterGain,distanceModel:h.distanceModel,maxDistance:h.maxDistance,panningModel:h.panningModel,refDistance:h.refDistance,rolloffFactor:h.rolloffFactor},v=hr(h,p);if(`bufferSize`in h?m=r(p,{...g,gain:1}):v||(h=i(p,{..._,orientationX:h.orientationX.value,orientationY:h.orientationY.value,orientationZ:h.orientationZ.value,positionX:h.positionX.value,positionY:h.positionY.value,positionZ:h.positionZ.value})),u.set(p,m===null?h:m),m!==null){if(d===null){if(o===null)throw Error(`Missing the native OfflineAudioContext constructor.`);let e=new o(6,f.context.length,p.sampleRate),r=t(e,{channelCount:1,channelCountMode:`explicit`,channelInterpretation:`speakers`,numberOfInputs:6});r.connect(e.destination),d=(async()=>{let t=await Promise.all([f.orientationX,f.orientationY,f.orientationZ,f.positionX,f.positionY,f.positionZ].map(async(t,r)=>{let i=n(e,{channelCount:1,channelCountMode:`explicit`,channelInterpretation:`discrete`,offset:+(r===0)});return await s(e,t,i.offset),i}));for(let e=0;e<6;e+=1)t[e].connect(r,0,e),t[e].start(0);return l(e)})()}let e=await d,a=r(p,{...g,gain:1});await c(f,p,a);let u=[];for(let t=0;t<e.numberOfChannels;t+=1)u.push(e.getChannelData(t));let h=[u[0][0],u[1][0],u[2][0]],v=[u[3][0],u[4][0],u[5][0]],y=r(p,{...g,gain:1}),b=i(p,{..._,orientationX:h[0],orientationY:h[1],orientationZ:h[2],positionX:v[0],positionY:v[1],positionZ:v[2]});a.connect(y).connect(b.inputs[0]),b.connect(m);for(let t=128;t<e.length;t+=128){let e=[u[0][t],u[1][t],u[2][t]],n=[u[3][t],u[4][t],u[5][t]];if(e.some((e,t)=>e!==h[t])||n.some((e,t)=>e!==v[t])){h=e,v=n;let o=t/p.sampleRate;y.gain.setValueAtTime(0,o),y=r(p,{...g,gain:0}),b=i(p,{..._,orientationX:h[0],orientationY:h[1],orientationZ:h[2],positionX:v[0],positionY:v[1],positionZ:v[2]}),y.gain.setValueAtTime(1,o),a.connect(y).connect(b.inputs[0]),b.connect(m)}}return m}return v?(await e(p,f.orientationX,h.orientationX),await e(p,f.orientationY,h.orientationY),await e(p,f.orientationZ,h.orientationZ),await e(p,f.positionX,h.positionX),await e(p,f.positionY,h.positionY),await e(p,f.positionZ,h.positionZ)):(await s(p,f.orientationX,h.orientationX),await s(p,f.orientationY,h.orientationY),await s(p,f.orientationZ,h.orientationZ),await s(p,f.positionX,h.positionX),await s(p,f.positionY,h.positionY),await s(p,f.positionZ,h.positionZ)),Kr(h)?await c(f,p,h.inputs[0]):await c(f,p,h),h};return{render(e,t){let n=u.get(t);return n===void 0?f(e,t):Promise.resolve(n)}}},Co={disableNormalization:!1},wo=(e,t,n,r)=>class i{constructor(i,a){let o=e(t(i),r({...Co,...a}));return n.add(o),o}static[Symbol.hasInstance](e){return typeof e==`object`&&!!e&&Object.getPrototypeOf(e)===i.prototype||n.has(e)}},To=(e,t)=>(n,r,i)=>(e(r).replay(i),t(r,n,i)),Eo=(e,t,n)=>async(r,i,a)=>{let o=e(r);await Promise.all(o.activeInputs.map((e,o)=>Array.from(e).map(async([e,s])=>{let c=await t(e).render(e,i),l=r.context.destination;!n(e)&&(r!==l||!n(r))&&c.connect(a,s,o)})).reduce((e,t)=>[...e,...t],[]))},Do=(e,t,n)=>async(r,i,a)=>{let o=t(r);await Promise.all(Array.from(o.activeInputs).map(async([t,r])=>{let o=await e(t).render(t,i);n(t)||o.connect(a,r)}))},Oo=(e,t,n,r)=>i=>e(Da,()=>Da(i))?Promise.resolve(e(r,r)).then(e=>{if(!e){let e=n(i,512,0,1);i.oncomplete=()=>{e.onaudioprocess=null,e.disconnect()},e.onaudioprocess=()=>i.currentTime,e.connect(i.destination)}return i.startRendering()}):new Promise(e=>{let n=t(i,{channelCount:1,channelCountMode:`explicit`,channelInterpretation:`discrete`,gain:0});i.oncomplete=t=>{n.disconnect(),e(t.renderedBuffer)},n.connect(i.destination),i.startRendering()}),ko=e=>(t,n)=>e.set(t,n),Ao=(e,t,n,r,i,a,o,s)=>(c,l)=>n(c).render(c,l).then(()=>Promise.all(Array.from(r(l)).map(e=>n(e).render(e,l)))).then(()=>i(l)).then(n=>(typeof n.copyFromChannel==`function`?t(a,()=>a(n))||s(n):(o(n),yr(n)),e.add(n),n)),jo={channelCount:2,channelCountMode:`explicit`,channelInterpretation:`speakers`,pan:0},Mo=(e,t,n,r,i,a)=>class extends e{constructor(e,o){let s=i(e),c=n(s,{...jo,...o}),l=a(s),u=l?r():null;super(e,!1,c,u),this._pan=t(this,l,c.pan)}get pan(){return this._pan}},No=(e,t,n,r,i)=>()=>{let a=new WeakMap,o=async(o,s)=>{let c=n(o),l=hr(c,s);return l||(c=t(s,{channelCount:c.channelCount,channelCountMode:c.channelCountMode,channelInterpretation:c.channelInterpretation,pan:c.pan.value})),a.set(s,c),l?await e(s,o.pan,c.pan):await r(s,o.pan,c.pan),Kr(c)?await i(o,s,c.inputs[0]):await i(o,s,c),c};return{render(e,t){let n=a.get(t);return n===void 0?o(e,t):Promise.resolve(n)}}},Po=e=>()=>{if(e===null)return!1;try{new e({length:1,sampleRate:44100})}catch{return!1}return!0},Fo=(e,t)=>async()=>{if(e===null)return!0;if(t===null)return!1;let n=new Blob([`class A extends AudioWorkletProcessor{process(i){this.port.postMessage(i,[i[0][0].buffer])}}registerProcessor("a",A)`],{type:`application/javascript; charset=utf-8`}),r=new t(1,128,44100),i=URL.createObjectURL(n),a=!1,o=!1;try{await r.audioWorklet.addModule(i);let t=new e(r,`a`,{numberOfOutputs:0}),n=r.createOscillator();t.port.onmessage=()=>a=!0,t.onprocessorerror=()=>o=!0,n.connect(t),n.start(0),await r.startRendering(),await new Promise(e=>setTimeout(e))}catch{}finally{URL.revokeObjectURL(i)}return a&&!o},Io=(e,t)=>()=>{if(t===null)return Promise.resolve(!1);let n=new t(1,1,44100),r=e(n,{channelCount:1,channelCountMode:`explicit`,channelInterpretation:`discrete`,gain:0});return new Promise(e=>{n.oncomplete=()=>{r.disconnect(),e(n.currentTime!==0)},n.startRendering()})},Lo={channelCount:2,channelCountMode:`max`,channelInterpretation:`speakers`,curve:null,oversample:`none`},Ro=(e,t,n,r,i,a,o)=>class extends e{constructor(e,t){let s=i(e),c=n(s,{...Lo,...t}),l=a(s)?r():null;super(e,!0,c,l),this._isCurveNullified=!1,this._nativeWaveShaperNode=c,o(this,1)}get curve(){return this._isCurveNullified?null:this._nativeWaveShaperNode.curve}set curve(e){if(e===null)this._isCurveNullified=!0,this._nativeWaveShaperNode.curve=new Float32Array([0,0]);else{if(e.length<2)throw t();this._isCurveNullified=!1,this._nativeWaveShaperNode.curve=e}}get oversample(){return this._nativeWaveShaperNode.oversample}set oversample(e){this._nativeWaveShaperNode.oversample=e}},zo=(e,t,n)=>()=>{let r=new WeakMap,i=async(i,a)=>{let o=t(i);return hr(o,a)||(o=e(a,{channelCount:o.channelCount,channelCountMode:o.channelCountMode,channelInterpretation:o.channelInterpretation,curve:o.curve,oversample:o.oversample})),r.set(a,o),Kr(o)?await n(i,a,o.inputs[0]):await n(i,a,o),o};return{render(e,t){let n=r.get(t);return n===void 0?i(e,t):Promise.resolve(n)}}},Bo=()=>typeof window>`u`?null:window,Vo=(e,t)=>n=>{n.copyFromChannel=(r,i,a=0)=>{let o=e(a),s=e(i);if(s>=n.numberOfChannels)throw t();let c=n.length,l=n.getChannelData(s),u=r.length;for(let e=o<0?-o:0;e+o<c&&e<u;e+=1)r[e]=l[e+o]},n.copyToChannel=(r,i,a=0)=>{let o=e(a),s=e(i);if(s>=n.numberOfChannels)throw t();let c=n.length,l=n.getChannelData(s),u=r.length;for(let e=o<0?-o:0;e+o<c&&e<u;e+=1)l[e+o]=r[e]}},Ho=e=>t=>{t.copyFromChannel=(n=>(r,i,a=0)=>{let o=e(a),s=e(i);if(o<t.length)return n.call(t,r,s,o)})(t.copyFromChannel),t.copyToChannel=(n=>(r,i,a=0)=>{let o=e(a),s=e(i);if(o<t.length)return n.call(t,r,s,o)})(t.copyToChannel)},Uo=e=>(t,n)=>{let r=n.createBuffer(1,1,44100);t.buffer===null&&(t.buffer=r),e(t,`buffer`,e=>()=>{let n=e.call(t);return n===r?null:n},e=>n=>e.call(t,n===null?r:n))},Wo=(e,t)=>(n,r)=>{r.channelCount=1,r.channelCountMode=`explicit`,Object.defineProperty(r,"channelCount",{get:()=>1,set:()=>{throw e()}}),Object.defineProperty(r,"channelCountMode",{get:()=>`explicit`,set:()=>{throw e()}});let i=n.createBufferSource();t(r,()=>{let e=r.numberOfInputs;for(let t=0;t<e;t+=1)i.connect(r,0,t)},()=>i.disconnect(r))},Go=(e,t,n)=>e.copyFromChannel===void 0?e.getChannelData(n)[0]:(e.copyFromChannel(t,n),t[0]),Ko=e=>{if(e===null)return!1;let t=e.length;return t%2==0?e[t/2-1]+e[t/2]!==0:e[Math.floor(t/2)]!==0},qo=(e,t,n,r)=>{let i=e;for(;!i.hasOwnProperty(t);)i=Object.getPrototypeOf(i);let{get:a,set:o}=Object.getOwnPropertyDescriptor(i,t);Object.defineProperty(e,t,{get:n(a),set:r(o)})},Jo=e=>({...e,channelCount:e.numberOfOutputs}),Yo=e=>{let{imag:t,real:n}=e;return t===void 0?n===void 0?{...e,imag:[0,0],real:[0,0]}:{...e,imag:Array.from(n,()=>0),real:n}:n===void 0?{...e,imag:t,real:Array.from(t,()=>0)}:{...e,imag:t,real:n}},Xo=(e,t,n)=>{try{e.setValueAtTime(t,n)}catch(r){if(r.code!==9)throw r;Xo(e,t,n+1e-7)}},Zo=e=>{let t=e.createBufferSource();t.start();try{t.start()}catch{return!0}return!1},Qo=e=>{let t=e.createBufferSource();t.buffer=e.createBuffer(1,1,44100);try{t.start(0,1)}catch{return!1}return!0},$o=e=>{let t=e.createBufferSource();t.start();try{t.stop()}catch{return!1}return!0},es=e=>{let t=e.createOscillator();try{t.start(-1)}catch(e){return e instanceof RangeError}return!1},ts=e=>{let t=e.createBuffer(1,1,44100),n=e.createBufferSource();n.buffer=t,n.start(),n.stop();try{return n.stop(),!0}catch{return!1}},ns=e=>{let t=e.createOscillator();try{t.stop(-1)}catch(e){return e instanceof RangeError}return!1},rs=e=>{e.start=(t=>(n=0,r=0,i)=>{let a=e.buffer,o=a===null?r:Math.min(a.duration,r);a!==null&&o>a.duration-.5/e.context.sampleRate?t.call(e,n,0,0):t.call(e,n,o,i)})(e.start)},is=(e,t)=>{let n=t.createGain();e.connect(n);let r=(t=>()=>{t.call(e,n),e.removeEventListener(`ended`,r)})(e.disconnect);e.addEventListener(`ended`,r),Ka(e,n),e.stop=(t=>{let r=!1;return(i=0)=>{if(r)try{t.call(e,i)}catch{n.gain.setValueAtTime(0,i)}else t.call(e,i),r=!0}})(e.stop)},as=(e,t)=>n=>{let r={value:e};return Object.defineProperties(n,{currentTarget:r,target:r}),typeof t==`function`?t.call(e,n):t.handleEvent.call(e,n)},os=Ln(Ur),ss=dr(Ur),cs=Gi(rr),ls=new WeakMap,us=oa(ls),ds=xi(new Map,new WeakMap),fs=Bo(),ps=ja(ds,vr),ms=aa(Pr),hs=Eo(Pr,ms,ei),gs=gr(ps,R,hs),H=la(Gn),_s=ro(fs),U=wa(_s),vs=new WeakMap,ys=$i(as),bs=La(fs),xs=ba(bs),Ss=xa(fs),Cs=Sa(fs),ws=za(fs),Ts=mi(Rn(Vn),ur(os,ss,qr,cs,Qr,Pr,us,ar,R,Ur,wr,ei,ti),ds,ya(qn,Qr,Pr,R,$r,wr),vr,fa,mo,Vi(qr,qn,Pr,R,$r,H,wr,U),qi(vs,Pr,nr),ys,H,xs,Ss,Cs,U,ws),Es=mr(Ts,gs,vr,ps,H,U),Ds=new WeakSet,Os=Ma(fs),ks=Ni(new Uint32Array(1)),As=Vo(ks,vr),js=Ho(ks),Ms=xr(Ds,ds,mo,Os,_s,Po(Os),As,js),Ns=fr(Za),Ps=Do(ms,Fr,ei),Fs=Oi(Ps),Is=Ia(Ns,ds,Zo,Qo,$o,es,ts,ns,rs,Uo(qo),is),Ls=To(sa(Fr),Ps),Rs=Dr(Fs,Is,R,Ls,hs),zs=hi(zn(Un),vs,Wn,gi,Fn.createCancelAndHoldAutomationEvent,Fn.createCancelScheduledValuesAutomationEvent,Fn.createExponentialRampToValueAutomationEvent,Fn.createLinearRampToValueAutomationEvent,Fn.createSetTargetAutomationEvent,Fn.createSetValueAutomationEvent,Fn.createSetValueCurveAutomationEvent,bs,Xo),Bs=Er(Ts,Rs,zs,ca,Is,H,U,as),Vs=Rr(Ts,zr,vr,ca,Ra(Za,qo),H,U,hs),Hs=bi(Fs,Va,R,Ls,hs),Us=ko(ls),Ws=yi(Ts,zs,Hs,fa,Va,H,U,Us),Gs=Oa(Ur,Ss),Ks=Ha(bs,Wo(ca,Gs)),qs=Ci(Ts,wi(Ks,R,hs),Ks,H,U),Js=Ei(Ts,Di(Wa,R,hs),Wa,H,U,Jo),Ys=Ga(Ns,ds,qa(Ns,Is,Za,Gs),es,ns),Xs=ji(Ts,zs,Mi(Fs,Ys,R,Ls,hs),Ys,H,U,as),Zs=Ja(mo,qo),Qs=Fi(Ts,Ii(Zs,R,hs),Zs,H,U,Us),$s=Ui(Ts,zs,Wi(Fs,Ya,R,Ls,hs),Ya,H,U,Us),ec=Xa(mo),tc=Yi(Ts,zs,Xi(Fs,ec,R,Ls,hs),ec,mo,H,U,Us),nc=ra(Ts,zs,ia(Fs,Za,R,Ls,hs),Za,H,U),rc=no(fa,ca,co,mo),ic=Oo(ds,Za,co,Io(Za,_s)),ac=va(Is,R,_s,hs,ic),oc=ha(Ts,Qa(rc),ac,H,U,Us),sc=Br(zs,Ks,Ys,co,mo,Go,U,qo),cc=new WeakMap,lc=Ea(Vs,sc,ys,U,cc,as),uc=io(Ns,ds,es,ts,ns,is),dc=vo(Ts,zs,uc,yo(Fs,uc,R,Ls,hs),H,U,as),fc=ki(Is),pc=fo(fc,ca,po(fc,ca,Za,Ko,Gs),Ko,Gs,bs,qo),mc=ao(oo(qr,ca,Ks,Za,co,pc,mo,Qr,Go,Gs)),hc=xo(Ts,zs,mc,So(Fs,Ks,Ys,Za,mc,R,_s,Ls,hs,ic),H,U,Us),gc=wo(so(vr),H,new WeakSet,Yo),_c=lo(uo(Ks,Wa,Za,pc,mo,Gs),mo),vc=Mo(Ts,zs,_c,No(Fs,_c,R,Ls,hs),H,U),yc=Ro(Ts,ca,pc,zo(pc,R,hs),H,U,Us),bc=Ta(fs),xc=ea(fs),Sc=ua(new WeakMap,_s),Cc=bc?tr(ds,mo,Qi(fs),xc,ta(In),H,Sc,U,ws,new WeakMap,new WeakMap,Fo(ws,_s),fs):void 0,wc=Ca(xs,U),Tc=_i(Cc,Es,Ms,Bs,Ws,qs,Js,Xs,Qs,Bi(Ds,ds,Ri,Zi,new WeakSet,H,wc,_r,Da,As,js),$s,tc,nc,oc,lc,dc,hc,gc,vc,yc),Ec=da(cc),Dc=go(Tc,ds,ca,Li(mo,_s),Ao(Ds,ds,ms,Ec,ic,_r,As,js)),Oc=(e,t,n)=>{let r=new Dc(e.numberOfChannels,Math.round(n*e.sampleRate),e.sampleRate),i=r.createBiquadFilter(),a=r.createBufferSource();return i.frequency.value=240,i.type=`lowpass`,a.buffer=e,a.connect(i).connect(r.destination),a.start(0,t,n),r.startRendering().then(e=>({channelData:e.getChannelData(0),sampleRate:e.sampleRate}))},kc=Cn({analyze:({call:e})=>async(...t)=>{let[n,r,i]=t,a=typeof r==`number`?r:0,{channelData:o,sampleRate:s}=await Oc(n,a,typeof i==`number`?i:n.duration-a),c=typeof r==`object`?r:typeof i==`object`?i:t[3]??null;return e(`analyze`,{channelData:o,sampleRate:s,...c===null?c:{tempoSettings:c}},[o.buffer])},guess:({call:e})=>async(...t)=>{let[n,r,i]=t,a=typeof r==`number`?r:0,{channelData:o,sampleRate:s}=await Oc(n,a,typeof i==`number`?i:n.duration-a),c=typeof r==`object`?r:typeof i==`object`?i:t[3]??null;return e(`guess`,{channelData:o,sampleRate:s,...c===null?c:{tempoSettings:c}},[o.buffer])}}),Ac=((e,t)=>{let n=null;return()=>{if(n!==null)return n;let r=new Blob([t],{type:`application/javascript; charset=utf-8`}),i=URL.createObjectURL(r);return n=e(i),setTimeout(()=>URL.revokeObjectURL(i)),n}})(e=>kc(new Worker(e)),`(()=>{var e={455(e,t){!function(e){"use strict";var t=function(e){return function(t){var r=e(t);return t.add(r),r}},r=function(e){return function(t,r){return e.set(t,r),r}},n=void 0===Number.MAX_SAFE_INTEGER?9007199254740991:Number.MAX_SAFE_INTEGER,o=536870912,s=2*o,a=function(e,t){return function(r){var a=t.get(r),c=void 0===a?r.size:a<s?a+1:0;if(!r.has(c))return e(r,c);if(r.size<o){for(;r.has(c);)c=Math.floor(Math.random()*s);return e(r,c)}if(r.size>n)throw new Error("Congratulations, you created a collection of unique numbers which uses all available integers!");for(;r.has(c);)c=Math.floor(Math.random()*n);return e(r,c)}},c=new WeakMap,i=r(c),u=a(i,c),l=t(u);e.addUniqueNumber=l,e.generateUniqueNumber=u}(t)}};const t={};function r(n){const o=t[n];if(void 0!==o)return o.exports;const s=t[n]={exports:{}};return e[n].call(s.exports,s,s.exports,r),s.exports}(()=>{"use strict";const e=-32603,t=-32602,n=-32601,o=(e,t)=>Object.assign(new Error(e),{status:t}),s=t=>o('The handler of the method called "'.concat(t,'" returned an unexpected result.'),e),a=(t,r)=>async({data:{id:a,method:c,params:i}})=>{const u=r[c];try{if(void 0===u)throw(e=>o('The requested method called "'.concat(e,'" is not supported.'),n))(c);const r=void 0===i?u():u(i);if(void 0===r)throw(t=>o('The handler of the method called "'.concat(t,'" returned no required result.'),e))(c);const l=r instanceof Promise?await r:r;if(null===a){if(void 0!==l.result)throw s(c)}else{if(void 0===l.result)throw s(c);const{result:e,transferables:r=[]}=l;t.postMessage({id:a,result:e},r)}}catch(e){const{message:r,status:n=-32603}=e;t.postMessage({error:{code:n,message:r},id:a})}};var c=r(455);const i=new Map,u=(e,r,n)=>({...r,connect:({port:t})=>{t.start();const n=e(t,r),o=(0,c.generateUniqueNumber)(i);return i.set(o,()=>{n(),t.close(),i.delete(o)}),{result:o}},disconnect:({portId:e})=>{const r=i.get(e);if(void 0===r)throw(e=>o('The specified parameter called "portId" with the given value "'.concat(e,'" does not identify a port connected to this worker.'),t))(e);return r(),{result:null}},isSupported:async()=>{if(await new Promise(e=>{const t=new ArrayBuffer(0),{port1:r,port2:n}=new MessageChannel;r.onmessage=({data:t})=>e(null!==t),n.postMessage(t,[t])})){const e=n();return{result:e instanceof Promise?await e:e}}return{result:!1}}}),l=(e,t,r=()=>!0)=>{const n=u(l,t,r),o=a(e,n);return e.addEventListener("message",o),()=>e.removeEventListener("message",o)},h=(e,t,r)=>{const n=e.length,o=[];let s=!1;for(let a=0;a<n;a+=1)e[a]>t?s=!0:s&&(s=!1,o.push(a-1),a+=r/4-1);return s&&o.push(n-1),o},d=(e,t,r)=>{const n=(e=>{let t=0;const r=e.length;for(let n=0;n<r;n+=1)e[n]>t&&(t=e[n]);return t})(e),o=.3*n;let s=[],a=n-.05*n;if(n>.25)for(;s.length<30&&a>=o;)s=h(e,a,t),a-=.05*n;const c=(e=>{const t=[];return e.forEach((r,n)=>{const o=Math.min(e.length-n,10);for(let s=1;s<o;s+=1){const o=e[n+s]-r;t.some(e=>e.interval===o&&(e.peaks.push(r),!0))||t.push({interval:o,peaks:[r]})}}),t})(s),i=((e,t,r={})=>{var n,o;const s=Math.max(0,null!==(n=r.maxTempo)&&void 0!==n?n:180),a=Math.max(0,null!==(o=r.minTempo)&&void 0!==o?o:90),c=[];return e.forEach(e=>{let r=60/(e.interval/t);for(;r<a;)r*=2;for(;r>s;)r/=2;if(r<a)return;let n=!1,o=e.peaks.length;c.forEach(t=>{if(t.tempo===r&&(t.score+=e.peaks.length,t.peaks=[...t.peaks,...e.peaks],n=!0),t.tempo>r-.5&&t.tempo<r+.5){const n=2*Math.abs(t.tempo-r);o+=(1-n)*t.peaks.length,t.score+=(1-n)*e.peaks.length}}),n||c.push({peaks:e.peaks,score:o,tempo:r})}),c})(c,t,r);return i.sort((e,t)=>t.score-e.score),i},p=(e,t,r)=>{const n=d(e,t,r);if(0===n.length)throw new Error("The given channelData does not contain any detectable beats.");return n[0].tempo},f=(e,t,r)=>{const n=d(e,t,r);if(0===n.length)throw new Error("The given channelData does not contain any detectable beats.");const{peaks:o,tempo:s}=n[0],a=Math.round(s),c=60/a;o.sort((e,t)=>e-t);let i=o[0]/t;for(;i>c;)i-=c;return{bpm:a,offset:i,tempo:s}};l(self,{analyze:({channelData:e,sampleRate:t,tempoSettings:r})=>({result:p(e,t,r)}),guess:({channelData:e,sampleRate:t,tempoSettings:r})=>({result:f(e,t,r)})})})()})();`),jc=(...e)=>Ac().guess(...e),Mc=!1,Nc=.5,Pc=0,Fc=0,Ic=``,Lc=null,Rc=0,zc=-1;async function Bc(e,t,n){Vc(),Mc=!0;let r=!1;if(n&&n!==Ic){L.info(`Beat sync: analyzing `+n);try{let e=new AudioContext;try{let t=await fetch(n);if(!t.ok)throw Error(`fetch `+t.status);let i=await jc(await e.decodeAudioData(await t.arrayBuffer()));Pc=Math.max(30,Math.min(300,i.bpm)),Fc=Math.max(0,Number.isFinite(i.offset)?i.offset:0),Ic=n,r=!0,L.info(`Beat sync: `+Pc.toFixed(0)+` BPM (offset `+Fc.toFixed(2)+`s)`)}finally{e.close()}}catch(e){L.warn(`Beat sync analyze failed: `+e)}}else n&&n===Ic&&Pc>0&&(r=!0);return r?(zc=-1,Rc=0,Lc=e.scene.onBeforeRenderObservable.add(()=>{if(!Mc)return;if(Pc<=0){lt(0);return}let e=t(),n=60/Pc;if(e>=Fc&&Number.isFinite(e)){let t=Math.floor((e-Fc)/n);t!==zc&&(zc=t,Rc=1)}Rc*=.94,lt(Rc*Nc)}),{tempo:Pc}):(Mc=!0,n||L.warn(`Beat sync: 没有已加载的音频（请先在动作面板加载音频）`),null)}function Vc(){if(Mc=!1,Lc){try{Lc.remove()}catch{}Lc=null}Rc=0,lt(0),L.info(`Beat sync off`)}function Hc(){return Mc?Rc:0}function Uc(e){Nc=Math.max(0,Math.min(1,Number.isFinite(e)?e:.5))}var Wc={length:.55,width:.45,density:1,slack:.15,structuralStiff:.85,shearStiff:.55,bendingStiff:.12,pressure:0,mass:1,damping:.96,airViscosity:.25,gravity:1,shrinking:0,wind:.3,windAngle:90,windTurbulence:1.2,windGust:.35,vortex:0,updraft:0,collide:1,friction:.55,thickness:.25,collideIter:3,selfCollide:!1,selfDistance:1,color:`#8B1E3F`,sheen:8,doubleSided:!0,material:`custom`};function Gc(){return{...Wc}}var Kc=[{id:`silk`,label:`丝绸`,patch:{structuralStiff:.55,shearStiff:.22,bendingStiff:.03,mass:.55,damping:.975,airViscosity:.35,friction:.3,pressure:0,shrinking:.02,sheen:90}},{id:`cotton`,label:`棉布`,patch:{structuralStiff:.85,shearStiff:.55,bendingStiff:.12,mass:1,damping:.96,airViscosity:.25,friction:.55,pressure:0,shrinking:0,sheen:8}},{id:`denim`,label:`牛仔`,patch:{structuralStiff:.92,shearStiff:.72,bendingStiff:.38,mass:1.85,damping:.955,airViscosity:.3,friction:.85,pressure:0,shrinking:0,sheen:6}},{id:`leather`,label:`皮革`,patch:{structuralStiff:.95,shearStiff:.88,bendingStiff:.62,mass:2.4,damping:.945,airViscosity:.28,friction:.8,pressure:0,shrinking:0,sheen:46}},{id:`rubber`,label:`橡胶`,patch:{structuralStiff:.62,shearStiff:.14,bendingStiff:.3,mass:1.3,damping:.985,airViscosity:.45,friction:.9,pressure:.1,shrinking:.04,sheen:60}},{id:`wool`,label:`羊毛`,patch:{structuralStiff:.7,shearStiff:.4,bendingStiff:.08,mass:1.45,damping:.968,airViscosity:.4,friction:.7,pressure:.22,shrinking:0,sheen:4}},{id:`lining`,label:`缝纫衬`,patch:{structuralStiff:.88,shearStiff:.8,bendingStiff:.2,mass:.8,damping:.965,airViscosity:.3,friction:.6,pressure:0,shrinking:.05,sheen:14}}];function qc(e,t){let n=Kc.find(e=>e.id===t);return n?{...e,...n.patch,material:t}:{...e,material:`custom`}}var Jc=class{scene;opts;cols=12;rows=18;segW=0;segL=0;height=0;scaleUnits=1;pos=new Float32Array;normals=new Float32Array;indices=new Uint32Array;spheres=new Float32Array(16);mesh=null;mat=null;Ammo=null;softWorld=null;softBody=null;matStruct=null;matBend=null;swCfg=null;swDispatcher=null;swBroadphase=null;swSolver=null;swSoftSolver=null;degraded=!1;tmpPos=null;tmpForce=null;tmpGrav=null;simTime=0;anchor={px:0,py:0,pz:0,rx:1,ry:0,rz:0,scaleH:20};prevAnchor=null;broken=!1;constructor(e,t){this.scene=e,this.opts={...Wc,...t}}static PHYS_KEYS=new Set([`structuralStiff`,`shearStiff`,`bendingStiff`,`pressure`,`mass`,`damping`,`airViscosity`,`gravity`,`shrinking`,`wind`,`windAngle`,`windTurbulence`,`windGust`,`vortex`,`updraft`,`collide`,`friction`,`thickness`,`collideIter`,`selfCollide`,`selfDistance`,`sheen`,`doubleSided`,`slack`]);getAmmo(){if(this.Ammo)return this.Ammo;try{let e=this.scene.getPhysicsEngine()?.getPhysicsPlugin();this.Ammo=e?.bjsAMMO??null}catch{this.Ammo=null}return this.Ammo}setPhysics(e){let t=(e,t,n,r)=>{let i=Number(e);return Number.isFinite(i)?Math.max(t,Math.min(n,i)):r},n=this.opts;e.structuralStiff!==void 0&&(n.structuralStiff=t(e.structuralStiff,0,1,n.structuralStiff)),e.shearStiff!==void 0&&(n.shearStiff=t(e.shearStiff,0,1,n.shearStiff)),e.bendingStiff!==void 0&&(n.bendingStiff=t(e.bendingStiff,0,1,n.bendingStiff)),e.pressure!==void 0&&(n.pressure=t(e.pressure,0,1,n.pressure)),e.mass!==void 0&&(n.mass=t(e.mass,.1,5,n.mass)),e.damping!==void 0&&(n.damping=t(e.damping,.8,.999,n.damping)),e.airViscosity!==void 0&&(n.airViscosity=t(e.airViscosity,0,1,n.airViscosity)),e.gravity!==void 0&&(n.gravity=t(e.gravity,0,3,n.gravity)),e.shrinking!==void 0&&(n.shrinking=t(e.shrinking,0,.3,n.shrinking)),e.wind!==void 0&&(n.wind=t(e.wind,0,2,n.wind)),e.windAngle!==void 0&&(n.windAngle=t(e.windAngle,0,360,n.windAngle)),e.windTurbulence!==void 0&&(n.windTurbulence=t(e.windTurbulence,.2,5,n.windTurbulence)),e.windGust!==void 0&&(n.windGust=t(e.windGust,0,1,n.windGust)),e.vortex!==void 0&&(n.vortex=t(e.vortex,0,1,n.vortex)),e.updraft!==void 0&&(n.updraft=t(e.updraft,0,1,n.updraft)),e.collide!==void 0&&(n.collide=t(e.collide,.5,1.6,n.collide)),e.friction!==void 0&&(n.friction=t(e.friction,0,1,n.friction)),e.thickness!==void 0&&(n.thickness=t(e.thickness,0,1,n.thickness)),e.collideIter!==void 0&&(n.collideIter=Math.round(t(e.collideIter,1,8,n.collideIter))),e.selfCollide!==void 0&&(n.selfCollide=!!e.selfCollide),e.selfDistance!==void 0&&(n.selfDistance=t(e.selfDistance,.2,2,n.selfDistance)),e.sheen!==void 0&&(n.sheen=t(e.sheen,1,200,n.sheen),this.mat&&(this.mat.specularPower=n.sheen)),e.doubleSided!==void 0&&(n.doubleSided=!!e.doubleSided,this.mat&&(this.mat.backFaceCulling=!n.doubleSided)),e.slack!==void 0&&(n.slack=t(e.slack,0,1,n.slack)),this.applyConfig()}setStructure(e){let t=!1;if(e.length!==void 0&&e.length!==this.opts.length&&(this.opts.length=Yc(e.length),t=!0),e.width!==void 0&&e.width!==this.opts.width&&(this.opts.width=Yc(e.width),t=!0),e.density!==void 0&&e.density!==this.opts.density&&(this.opts.density=Math.max(.3,Math.min(3,e.density)),t=!0),e.slack!==void 0&&e.slack!==this.opts.slack&&(this.opts.slack=Math.max(0,Math.min(1,e.slack)),t=!0),e.color!==void 0&&e.color!==this.opts.color&&(this.opts.color=e.color,this.mat&&(this.mat.diffuseColor=A.FromHexString(Xc(e.color)),this.mat.emissiveColor=A.FromHexString(Xc(e.color)).scale(.22))),e.material!==void 0&&(this.opts=qc(this.opts,e.material)),t&&this.mesh){let e=this.anchor;this.rebuild(),this.writePinPositions(e),this.syncMesh()}}build(e){this.height=Math.max(.1,e.scaleH),this.anchor=e,this.rebuild()}rebuild(){this.disposeSoftBody(),this.disposeMesh();let e=this.height;this.scaleUnits=e/20;let t=e*.45*(.4+this.opts.width*1.2),n=e*.5*(.4+this.opts.length*1.2),r=e*.034;this.cols=Math.max(8,Math.min(24,Math.round(t/r*Math.sqrt(this.opts.density)))),this.rows=Math.max(10,Math.min(36,Math.round(n/r*Math.sqrt(this.opts.density)))),this.segW=t/(this.cols-1),this.segL=n/(this.rows-1);let i=this.cols*this.rows;this.pos=new Float32Array(i*3),this.normals=new Float32Array(i*3);let a=1-this.opts.slack*.12;for(let e=0;e<this.rows;e++)for(let t=0;t<this.cols;t++){let n=(e*this.cols+t)*3;this.pos[n]=this.anchor.px+this.anchor.rx*(t-(this.cols-1)/2)*this.segW*a,this.pos[n+1]=this.anchor.py-e*this.segL*a,this.pos[n+2]=this.anchor.pz+this.anchor.rz*(t-(this.cols-1)/2)*this.segW*a}this.degraded=!0;let o=this.getAmmo();if(o)try{this.ensureSoftWorld(o),this.createSoftBody(o),this.degraded=!1}catch(e){L.warn(`cloth-softbody: btSoftBody 创建失败，降级静态展示 — `+e),this.disposeSoftBody(),this.degraded=!0}else L.warn(`cloth-softbody: Ammo 不可用（Havok 或物理未初始化），布料降级为静止展示`);this.buildMesh(),this.prevAnchor=null}ensureSoftWorld(e){if(this.softWorld)return;this.swCfg=new e.btSoftBodyRigidBodyCollisionConfiguration,this.swDispatcher=new e.btCollisionDispatcher(this.swCfg),this.swBroadphase=new e.btDbvtBroadphase,this.swSolver=new e.btSequentialImpulseConstraintSolver,this.swSoftSolver=new e.btDefaultSoftBodySolver,this.softWorld=new e.btSoftRigidDynamicsWorld(this.swDispatcher,this.swBroadphase,this.swSolver,this.swCfg,this.swSoftSolver);let t=this.softWorld.getWorldInfo();this.tmpGrav=new e.btVector3(0,-98*this.opts.gravity,0),this.tmpPos=new e.btVector3,this.tmpForce=new e.btVector3,t.set_m_gravity(this.tmpGrav),t.set_air_density(1.2)}createSoftBody(e){let{cols:t,rows:n}=this,r=this.softWorld.getWorldInfo(),i=new e.btSoftBody(r,0,null,null);this.softBody=i,this.matStruct=i.appendMaterial(),this.matBend=i.appendMaterial();let a=new e.btVector3;for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=(e*t+n)*3;a.setValue(this.pos[r],this.pos[r+1],this.pos[r+2]),i.appendNode(a,1)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let a=e*t+r;r+1<t&&i.appendLink(a,a+1,this.matStruct,!0),e+1<n&&i.appendLink(a,a+t,this.matStruct,!0)}for(let e=0;e<n-1;e++)for(let n=0;n<t-1;n++){let r=e*t+n;i.appendLink(r,r+t+1,this.matStruct,!0),i.appendLink(r+1,r+t,this.matStruct,!0)}for(let e=0;e<n-1;e++)for(let n=0;n<t-1;n++){let r=e*t+n,a=r+1,o=r+t,s=o+1;i.appendFace(r,a,s,this.matStruct),i.appendFace(r,s,o,this.matStruct)}i.generateBendingConstraints(2,this.matBend),i.setTotalMass(this.opts.mass,!1);for(let e=0;e<t;e++)i.setMass(e,0);this.applyConfig(),this.softWorld.addSoftBody(i,1,-1),e.destroy(a)}applyConfig(){if(!this.softBody)return;let e=this.softBody.get_m_cfg(),t=this.opts;e.set_kDP((1-t.damping)*.5),e.set_kDG(t.airViscosity*.01),e.set_kLF(.01),e.set_kPR(t.pressure*50),e.set_kVCF(1),e.set_piterations(5),e.set_viterations(5),e.set_diterations(5),e.set_citerations(3),e.set_collisions(t.selfCollide?15:0),this.matStruct&&(this.matStruct.set_m_kLST(t.structuralStiff),this.matStruct.set_m_kAST(t.shearStiff),this.matStruct.set_m_kVST(1)),this.matBend&&(this.matBend.set_m_kLST(t.bendingStiff),this.matBend.set_m_kAST(0),this.matBend.set_m_kVST(0)),this.softWorld&&this.tmpGrav&&(this.tmpGrav.setValue(0,-98*t.gravity,0),this.softWorld.getWorldInfo().set_m_gravity(this.tmpGrav))}buildMesh(){let{cols:e,rows:n}=this,r=e*n,i=new Float32Array(this.pos);this.indices=new Uint32Array((e-1)*(n-1)*6);let a=0;for(let t=0;t<n-1;t++)for(let n=0;n<e-1;n++){let r=t*e+n,i=r+1,o=r+e,s=o+1;this.indices[a++]=r,this.indices[a++]=o,this.indices[a++]=i,this.indices[a++]=i,this.indices[a++]=o,this.indices[a++]=s}let o=new Float32Array(r*2);for(let t=0;t<n;t++)for(let r=0;r<e;r++){let i=t*e+r;o[i*2]=r/(e-1),o[i*2+1]=1-t/(n-1)}let s=new de(`clothSim`,this.scene),c=new h;c.positions=i,c.indices=this.indices,c.uvs=o,h.ComputeNormals(i,this.indices,this.normals),c.normals=this.normals,c.applyToMesh(s,!0);let l=A.FromHexString(Xc(this.opts.color)),u=new t(`clothSimMat`,this.scene);u.diffuseColor=l,u.specularColor=new A(.05,.05,.05),u.specularPower=this.opts.sheen,u.emissiveColor=l.scale(.22),u.backFaceCulling=!this.opts.doubleSided,s.alwaysSelectAsActiveMesh=!0,s.material=u,this.mesh=s,this.mat=u}frame(e,t){if(!this.mesh)return;if(this.anchor=t,this.broken&&this.softReset(t),!(e>0)||this.degraded){this.writePinPositions(t),this.syncMesh(),this.prevAnchor={...t};return}let n=Math.max(1/240,Math.min(e,1/30));if(!this.Ammo||!this.softBody){this.writePinPositions(t),this.syncMesh();return}this.writePinPositions(t,n),this.applyForces(),this.softWorld.stepSimulation(n,10,1/120),this.simTime+=n,this.readBack();for(let e=0;e<this.opts.collideIter;e++)this.collideSpheres();this.syncMesh();let r=this.cols*this.rows,i=[0,(this.cols-1)*3,(r-this.cols)*3,(r-1)*3,(r/2|0)*3];for(let e of i)if(!Number.isFinite(this.pos[e])||!Number.isFinite(this.pos[e+1])||!Number.isFinite(this.pos[e+2])){this.broken=!0;break}this.prevAnchor={...t}}writePinPositions(e,t=0){let{cols:n}=this,r=this.Ammo,i=this.softBody&&r?this.softBody.get_m_nodes():null,a=0,o=0,s=0;t>0&&this.prevAnchor&&(a=(e.px-this.prevAnchor.px)/t,o=(e.py-this.prevAnchor.py)/t,s=(e.pz-this.prevAnchor.pz)/t);for(let t=0;t<n;t++){let r=(t-(n-1)/2)*this.segW,c=e.px+e.rx*r,l=e.py,u=e.pz+e.rz*r,d=t*3;if(this.pos[d]=c,this.pos[d+1]=l,this.pos[d+2]=u,i){let e=i.at(t);e.get_m_x().setValue(c,l,u),e.get_m_v().setValue(a,o,s)}}}applyForces(){let e=this.opts,t=this.softBody;if(!t)return;let n=this.cols*this.rows,r=e.windTurbulence,i=e.windGust,a=1-i+i*(.6+.4*Math.sin(this.simTime*1.7*r))+i*.25*Math.sin(this.simTime*3.9*r+1.3),o=e.windAngle*Math.PI/180,s=e.wind*a*this.height*2.2,c=Math.cos(o)*s,l=Math.sin(o)*s,u=e.wind*a*this.height*.35,d=e.updraft*this.height*3.5,f=e.vortex*this.height*2.6,p=this.anchor.px,m=this.anchor.pz,h=this.tmpForce;if(e.wind>.001){h.setValue(c,u,l);for(let e=this.cols;e<n;e++)t.addAeroForceToNode(h,e)}if(f>.001)for(let e=this.cols;e<n;e++){let n=e*3,r=this.pos[n]-p,i=this.pos[n+2]-m,a=Math.hypot(r,i)||1;h.setValue(-i/a*f*.02,0,r/a*f*.02),t.addForce(h,e)}if(d>.001){h.setValue(0,d*.02,0);for(let e=this.cols;e<n;e++)t.addForce(h,e)}}readBack(){let e=this.softBody.get_m_nodes(),t=e.size();for(let n=0;n<t;n++){let t=e.at(n).get_m_x(),r=n*3;this.pos[r]=t.x(),this.pos[r+1]=t.y(),this.pos[r+2]=t.z()}}collideSpheres(){let e=this.pos,t=this.cols*this.rows,n=this.opts.thickness*this.scaleUnits*.35;for(let r=0;r<4;r++){let i=r*4,a=this.spheres[i+3];if(a<=0)continue;let o=a*this.opts.collide+n,s=this.spheres[i],c=this.spheres[i+1],l=this.spheres[i+2];for(let n=this.cols;n<t;n++){let t=n*3,r=e[t]-s,i=e[t+1]-c,a=e[t+2]-l,u=r*r+i*i+a*a;if(u>=o*o||u<1e-12)continue;let d=Math.sqrt(u),f=(o-d)/d;e[t]+=r*f,e[t+1]+=i*f,e[t+2]+=a*f}}}syncMesh(){let e=this.mesh;e&&(e.updateVerticesData(v.PositionKind,this.pos),h.ComputeNormals(this.pos,this.indices,this.normals),e.updateVerticesData(v.NormalKind,this.normals))}softReset(e){let t=1-this.opts.slack*.12;for(let n=0;n<this.rows;n++)for(let r=0;r<this.cols;r++){let i=(n*this.cols+r)*3;this.pos[i]=e.px+e.rx*(r-(this.cols-1)/2)*this.segW*t,this.pos[i+1]=e.py-n*this.segL*t,this.pos[i+2]=e.pz+e.rz*(r-(this.cols-1)/2)*this.segW*t}if(this.softBody){let e=this.softBody.get_m_nodes();for(let t=0;t<e.size();t++){let n=t*3,r=e.at(t);r.get_m_x().setValue(this.pos[n],this.pos[n+1],this.pos[n+2]),r.get_m_v().setValue(0,0,0)}}this.broken=!1}disposeSoftBody(){let e=this.Ammo;if(e)try{this.softBody&&this.softWorld&&this.softWorld.removeSoftBody(this.softBody),this.softBody&&e.destroy(this.softBody)}catch{}this.softBody=null,this.matStruct=null,this.matBend=null}disposeSoftWorld(){let e=this.Ammo;if(this.disposeSoftBody(),e&&this.softWorld)try{e.destroy(this.softWorld),e.destroy(this.swSolver),e.destroy(this.swSoftSolver),e.destroy(this.swBroadphase),e.destroy(this.swDispatcher),e.destroy(this.swCfg),e.destroy(this.tmpGrav),e.destroy(this.tmpPos),e.destroy(this.tmpForce)}catch{}this.softWorld=null,this.swSolver=null,this.swSoftSolver=null,this.swBroadphase=null,this.swDispatcher=null,this.swCfg=null,this.tmpGrav=null,this.tmpPos=null,this.tmpForce=null}disposeMesh(){try{this.mesh?.dispose()}catch{}try{this.mat?.dispose()}catch{}this.mesh=null,this.mat=null}dispose(){this.disposeSoftWorld(),this.disposeMesh()}snapshot(){return{...this.opts}}};function Yc(e){return Math.max(0,Math.min(1,Number.isFinite(e)?e:0))}function Xc(e){return/^#[0-9a-fA-F]{6}$/.test(e)?e:`#8B1E3F`}var Zc={structuralStiff:.85,shearStiff:.55,bendingStiff:.22,ringStiff:.6,ringLink:!0,stiffness:.75,mass:1,damping:.93,airViscosity:.25,gravity:1,shrinking:0,substeps:3,wind:.25,windAngle:90,windTurbulence:1.9,windGust:.4,vortex:0,updraft:0,useExternalWind:!0,collide:1,friction:.5,thickness:.2,collideIter:4,selfCollide:!1,selfDistance:1,material:`custom`},Qc=[{id:`silk`,label:`丝绸`,patch:{structuralStiff:.55,shearStiff:.2,bendingStiff:.05,ringStiff:.35,mass:.55,damping:.975,airViscosity:.35,friction:.25,shrinking:.03}},{id:`cotton`,label:`棉布`,patch:{structuralStiff:.85,shearStiff:.55,bendingStiff:.22,ringStiff:.6,mass:1,damping:.93,airViscosity:.25,friction:.5,shrinking:0}},{id:`denim`,label:`牛仔`,patch:{structuralStiff:.92,shearStiff:.75,bendingStiff:.45,ringStiff:.78,mass:1.9,damping:.925,airViscosity:.3,friction:.8,shrinking:0}},{id:`leather`,label:`皮革`,patch:{structuralStiff:.95,shearStiff:.88,bendingStiff:.68,ringStiff:.85,mass:2.4,damping:.918,airViscosity:.28,friction:.75,shrinking:0}},{id:`chiffon`,label:`雪纺`,patch:{structuralStiff:.45,shearStiff:.15,bendingStiff:.03,ringStiff:.28,mass:.4,damping:.985,airViscosity:.42,friction:.18,shrinking:0}},{id:`wool`,label:`毛呢`,patch:{structuralStiff:.72,shearStiff:.42,bendingStiff:.3,ringStiff:.52,mass:1.5,damping:.945,airViscosity:.38,friction:.65,shrinking:0}},{id:`lining`,label:`缝纫衬`,patch:{structuralStiff:.88,shearStiff:.8,bendingStiff:.25,ringStiff:.72,mass:.8,damping:.94,airViscosity:.3,friction:.55,shrinking:.05}}];function $c(e,t){let n=Qc.find(e=>e.id===t);return n?{...e,...n.patch,material:t}:{...e,material:`custom`}}function el(){return{...Zc}}var tl=/(スカート|ペチコート|コート|裾|すそ|スソ|skirt|petticoat|coat|hem|dress|apron|frill|sk|裙|下摆|衣摆)/i,nl=/(止め|影|シャドウ|shadow|rigid|_stop|stop_|dummy|ダミー|ik|IK|target|ターゲット|op|回転付与|移動付与|translate|旋回|捩り|ねじり|捻り|twist|bend|捩)/i;function rl(e){if(!tl.test(e)||nl.test(e))return null;let t=e.match(/\d+/g),n=e.match(/[A-Za-z]+/g)||[],r=``;for(let e of n)/^(skirt|coat|petticoat)$/i.test(e)||(r=e.toUpperCase());r||(/[左右]/.test(e)?r=/左/.test(e)?`L`:`R`:/[前後]/.test(e)&&(r=/前/.test(e)?`F`:`B`)),r||=`M`;let i=t&&t.length?Number(t[t.length-1]):-1;return{chain:r,level:i}}var il=class{bones=[];opts;acc=null;pos=new Float32Array;prev=new Float32Array;bind=new Float32Array;cI=new Int32Array;cJ=new Int32Array;cRest=new Float32Array;cK=new Float32Array;cCount=0;spheres=new Float32Array(24);sphereCount=0;simTime=0;built=!1;broken=!1;vtmp=null;constructor(e={}){this.opts={...Zc,...e}}isReady(){return this.built}boneCount(){return this.bones.length}chainCount(){return this.bones.reduce((e,t)=>Math.max(e,t.chain+1),0)}static PHYS_KEYS=new Set([`structuralStiff`,`shearStiff`,`bendingStiff`,`ringStiff`,`stiffness`,`mass`,`damping`,`airViscosity`,`gravity`,`shrinking`,`substeps`,`wind`,`windAngle`,`windTurbulence`,`windGust`,`vortex`,`updraft`,`collide`,`friction`,`thickness`,`collideIter`,`selfDistance`]);setOptions(e){let t=(e,t,n,r)=>{let i=Number(e);return Number.isFinite(i)?Math.max(t,Math.min(n,i)):r},n=this.opts,r=!1;if(e.stiffness!==void 0&&(n.stiffness=t(e.stiffness,.2,1,n.stiffness),r=!0),e.structuralStiff!==void 0&&(n.structuralStiff=t(e.structuralStiff,0,1,n.structuralStiff),r=!0),e.shearStiff!==void 0&&(n.shearStiff=t(e.shearStiff,0,1,n.shearStiff),r=!0),e.bendingStiff!==void 0&&(n.bendingStiff=t(e.bendingStiff,0,1,n.bendingStiff),r=!0),e.ringStiff!==void 0&&(n.ringStiff=t(e.ringStiff,0,1,n.ringStiff),r=!0),e.ringLink!==void 0){let t=!!e.ringLink;if(t!==n.ringLink&&(n.ringLink=t,this.built&&this.acc)){this.buildConstraints(this.acc);return}}if(e.mass!==void 0&&(n.mass=t(e.mass,.1,5,n.mass)),e.damping!==void 0&&(n.damping=t(e.damping,.8,.999,n.damping)),e.airViscosity!==void 0&&(n.airViscosity=t(e.airViscosity,0,1,n.airViscosity)),e.gravity!==void 0&&(n.gravity=t(e.gravity,0,3,n.gravity)),e.shrinking!==void 0&&(n.shrinking=t(e.shrinking,0,.3,n.shrinking)),e.substeps!==void 0&&(n.substeps=Math.round(t(e.substeps,1,6,n.substeps))),e.wind!==void 0&&(n.wind=t(e.wind,0,2,n.wind)),e.windAngle!==void 0&&(n.windAngle=t(e.windAngle,0,360,n.windAngle)),e.windTurbulence!==void 0&&(n.windTurbulence=t(e.windTurbulence,.2,5,n.windTurbulence)),e.windGust!==void 0&&(n.windGust=t(e.windGust,0,1,n.windGust)),e.vortex!==void 0&&(n.vortex=t(e.vortex,0,1,n.vortex)),e.updraft!==void 0&&(n.updraft=t(e.updraft,0,1,n.updraft)),e.useExternalWind!==void 0&&(n.useExternalWind=!!e.useExternalWind),e.collide!==void 0&&(n.collide=t(e.collide,.5,1.6,n.collide),this.built&&this.acc&&this.vtmp&&this.buildSpheres(this.acc,this.vtmp)),e.friction!==void 0&&(n.friction=t(e.friction,0,1,n.friction)),e.thickness!==void 0&&(n.thickness=t(e.thickness,0,1,n.thickness)),e.collideIter!==void 0&&(n.collideIter=Math.round(t(e.collideIter,1,8,n.collideIter))),e.selfCollide!==void 0&&(n.selfCollide=!!e.selfCollide),e.selfDistance!==void 0&&(n.selfDistance=t(e.selfDistance,.2,2,n.selfDistance)),e.material!==void 0){let t=$c(n,e.material);Object.assign(n,t),r=!0}r&&this.rebuildConstraintWeights()}setRingLink(e){this.opts.ringLink!==e&&(this.opts.ringLink=e,this.built&&this.acc&&this.buildConstraints(this.acc))}pickSkirtBonesGeometric(e){let t=e.count();if(t<4)return[];let n=new I(0,0,0),r=1/0,i=-1/0,a=new Float32Array(t);for(let o=0;o<t;o++){if(!e.getWorldPos(o,n)){a[o]=NaN;continue}a[o]=n.y,n.y<r&&(r=n.y),n.y>i&&(i=n.y)}if(!Number.isFinite(r)||i<=r)return[];let o=i-r,s=r+o*.56,c=/(腕|手|指|足|脚|腿|ひざ|膝|ankle|wrist|hand|fing|foot|leg|knee|toe|肩|首|頭|head|neck|ch|eye|髪|hair|mouth|歯|舌)/i,l=[];for(let n=0;n<t;n++){if(!Number.isFinite(a[n])||a[n]>s)continue;let t=e.name(n);t&&!c.test(t)&&l.push(n)}if(l.length<3)return[];let u=new Map;for(let t of l){let n=e.parentIndex(t);n<0||(u.has(n)||u.set(n,[]),u.get(n).push(t))}let d=[],f=0;for(let[,n]of u){if(n.length<3)continue;n.sort((e,t)=>a[t]-a[e]);let r=`G`+f++;for(let e=0;e<n.length;e++)d.push({idx:n[e],chain:r,level:0});for(let i=0;i<n.length;i++){let o=n[i],s=1;for(let n=0;n<8;n++){let n=-1;for(let r=0;r<t;r++)if(e.parentIndex(r)===o&&!c.test(e.name(r))&&Number.isFinite(a[r])){if(n>=0){n=-1;break}n=r}if(n<0)break;d.push({idx:n,chain:r,level:s++}),o=n}}}return d}build(e,t){this.acc=e,this.vtmp=t;let n=e.count(),r=[];for(let t=0;t<n;t++){let n=rl(e.name(t));n&&r.push({idx:t,...n})}if(r.length<3){let t=this.pickSkirtBonesGeometric(e);t.length>=3&&(r=t,L.info(`Body cloth: 名字未命中，改用几何识别 → `+r.length+` 根`))}if(r.length<3)return this.reset(),0;let i=new Set(r.map(e=>e.idx)),a=new Map,o=[];for(let t of r){let n=e.parentIndex(t.idx);i.has(n)||o.push(t.idx)}for(let t of o){let n=[t];for(a.set(t,0);n.length;){let t=n.shift(),i=a.get(t)??0;for(let o of r)e.parentIndex(o.idx)===t&&(a.set(o.idx,i+1),n.push(o.idx))}}let s=new Map,c=0,l=new Map;o.forEach((e,t)=>l.set(e,t));let u=new Map;for(let t of r){if(a.get(t.idx)===void 0)continue;let n=t.idx;for(;;){let t=e.parentIndex(n);if(!i.has(t))break;n=t}let r=l.get(n)??0,o=t.chain===`M`?`AUTO`+r:t.chain;s.has(o)||s.set(o,c++),u.set(t.idx,s.get(o))}let d=new Map;for(let e of r){let t=u.get(e.idx),n=a.get(e.idx);t!==void 0&&n!==void 0&&(d.has(t)||d.set(t,[]),d.get(t).push({idx:e.idx,level:n}))}let f=[];for(let[n,r]of d){r.sort((e,t)=>e.level-t.level);let i=r[r.length-1].level||1;for(let a of r){let o=r.length>1?a.level/i:0,s=e.parentIndex(a.idx),c=1;try{if(e.getWorldPos(a.idx,t)){let n=t.x,r=t.y,i=t.z;e.getWorldPos(s,t)&&(c=Math.max(1e-4,Math.hypot(n-t.x,r-t.y,i-t.z)))}}catch{}f.push({idx:a.idx,chain:n,level:a.level,t:o,restLen:c,fixed:a.level===0})}}if(f.length<3)return this.reset(),0;this.bones=f;let p=f.length;this.pos=new Float32Array(p*3),this.prev=new Float32Array(p*3),this.bind=new Float32Array(p*3),this._scx=new Float32Array(p),this._scy=new Float32Array(p),this._scz=new Float32Array(p),this._sct=new Uint8Array(p);{let e=[],t=f[0].chain;e.push(0);for(let n=1;n<p;n++)f[n].chain!==t&&(e.push(n),t=f[n].chain);e.push(p),this.chainBounds=e}for(let n=0;n<p;n++)e.getWorldPos(f[n].idx,t)&&(this.pos[n*3]=t.x,this.pos[n*3+1]=t.y,this.pos[n*3+2]=t.z,this.bind[n*3]=t.x,this.bind[n*3+1]=t.y,this.bind[n*3+2]=t.z);return this.prev.set(this.pos),this.buildConstraints(e),this.buildSpheres(e,t),this.built=!0,f.length}buildConstraints(e){let t=this.bones,n=t.length,r=[],i=[],a=[],o=new Map;t.forEach((e,t)=>o.set(e.idx,t));for(let o=0;o<n;o++)for(let s=0;s<n;s++)o!==s&&e.parentIndex(t[s].idx)===t[o].idx&&(r.push(o),i.push(s),a.push(0));let s=new Map;for(let e=0;e<n;e++){let n=t[e].chain;s.has(n)||s.set(n,[]),s.get(n).push(e)}if(this.opts.ringLink){let e=[...s.keys()].sort((e,t)=>e-t),n=Math.max(...t.map(e=>e.level));for(let o=1;o<=n;o++){let c=e.map(e=>{let r=s.get(e),i=o/n,a=-1,c=1/0;for(let e of r){let n=Math.abs(t[e].t-i);n<c&&(c=n,a=e)}return c<=.34?a:null});if(c.filter(e=>e!==null).length<2)continue;let l=0,u=0;for(let e=0;e<c.length;e++){let t=c[e],n=c[(e+1)%c.length];t!==null&&n!==null&&t!==n&&(l+=Math.hypot(this.bind[t*3]-this.bind[n*3],this.bind[t*3+1]-this.bind[n*3+1],this.bind[t*3+2]-this.bind[n*3+2]),u++)}l=u>0?l/u:0;for(let t=0;t<c.length;t++){let n=c[t],o=c[(t+1)%c.length];if(n===null||o===null||n===o)continue;let u=Math.hypot(this.bind[n*3]-this.bind[o*3],this.bind[n*3+1]-this.bind[o*3+1],this.bind[n*3+2]-this.bind[o*3+2]);if(l>0&&u>l*2.2)continue;r.push(n),i.push(o),a.push(1);let d=s.get(e[(t+1)%c.length]),f=d.indexOf(o),p=f>=0&&f+1<d.length?d[f+1]:void 0;p!==void 0&&p!==n&&(r.push(n),i.push(p),a.push(2))}}}this.cCount=r.length,this.cI=new Int32Array(r),this.cJ=new Int32Array(i),this._kind=new Uint8Array(a),this.cK=new Float32Array(this.cCount),this.cRest=new Float32Array(this.cCount);for(let e=0;e<this.cCount;e++){let t=this.cI[e]*3,n=this.cJ[e]*3;this.cRest[e]=Math.hypot(this.bind[t]-this.bind[n],this.bind[t+1]-this.bind[n+1],this.bind[t+2]-this.bind[n+2])}this.rebuildConstraintWeights(),this.buildSolveOrder(n)}buildSolveOrder(e){let t=[];for(let e=0;e<this.cCount;e++)this._kind[e]===0&&t.push(e);let n=new Int32Array(e).fill(-1),r=[];for(let e of t){let t=this.cI[e],i=this.cJ[e],a=n[t],o=n[i],s=0;for(;s===a||s===o;)s++;r[s]===void 0&&(r[s]=[]),r[s].push(e),n[t]=s,n[i]=s}this.gsColorCount=r.length,this.gsColorOff=new Int32Array(r.length+1);let i=0;for(let e=0;e<r.length;e++)i+=r[e].length;this.gsIdx=new Int32Array(i);let a=0;for(let e=0;e<r.length;e++){this.gsColorOff[e]=a;for(let t of r[e])this.gsIdx[a++]=t}this.gsColorOff[r.length]=a;let o=[];for(let e=0;e<this.cCount;e++)this._kind[e]!==0&&o.push(e);this.jacIdx=new Int32Array(o),this.jacCount=o.length,this._jdx=new Float32Array(e),this._jdy=new Float32Array(e),this._jdz=new Float32Array(e),this._jdw=new Float32Array(e)}gsIdx=new Int32Array;gsColorOff=new Int32Array(1);gsColorCount=0;jacIdx=new Int32Array;jacCount=0;rebuildConstraintWeights(){if(this._kind.length!==this.cCount)return;let e=this.opts,t=(.25+e.stiffness*.75)*(1+e.shrinking*1.6);for(let n=0;n<this.cCount;n++){let r=this._kind[n],i;switch(r){case 0:i=e.structuralStiff;break;case 1:i=e.ringStiff;break;case 2:i=e.shearStiff;break;case 3:i=e.bendingStiff;break;default:i=.5}this.cK[n]=i*t}}_kind=new Uint8Array;buildSpheres(e,t){let n=e.modelHeight(),r=0,i=(e,t,n,i)=>{r>=6||(this.spheres[r*4]=e,this.spheres[r*4+1]=t,this.spheres[r*4+2]=n,this.spheres[r*4+3]=i,r++)},a=0,o=0,s=0,c=0;for(let n of this.bones)n.fixed&&e.getWorldPos(n.idx,t)&&(a+=t.x,o+=t.y,s+=t.z,c++);c>0&&(a/=c,o/=c,s/=c,i(a,o-n*.045,s,n*.085*this.opts.collide),i(a+n*.055,o-n*.14,s,n*.062*this.opts.collide),i(a-n*.055,o-n*.14,s,n*.062*this.opts.collide)),this.sphereCount=r}frame(e,t){if(!this.built||!this.acc||!this.vtmp)return;let n=this.acc,r=this.vtmp,i=this.bones.length;this._pinX.length!==i&&(this._pinX=new Float32Array(i),this._pinY=new Float32Array(i),this._pinZ=new Float32Array(i));for(let e=0;e<i;e++){if(!this.bones[e].fixed)continue;let t=e*3;n.getWorldPos(this.bones[e].idx,r)?(this.pos[t]=r.x,this.pos[t+1]=r.y,this.pos[t+2]=r.z,this.prev[t]=r.x,this.prev[t+1]=r.y,this.prev[t+2]=r.z,this._pinX[e]=r.x,this._pinY[e]=r.y,this._pinZ[e]=r.z):(this.pos[t]=this._pinX[e],this.pos[t+1]=this._pinY[e],this.pos[t+2]=this._pinZ[e])}if(this.broken){for(let e=0;e<i;e++){let t=e*3;this.bones[e].fixed||(this.pos[t]=this.bind[t],this.pos[t+1]=this.bind[t+1],this.pos[t+2]=this.bind[t+2])}this.prev.set(this.pos),this.broken=!1}let a=Math.max(1/240,Math.min(e>0?e:1/60,1/30)),o=Math.max(1,Math.round(this.opts.substeps)),s=a/o;for(let e=0;e<o;e++)this.substep(s,t);this.simTime+=a;for(let e=0;e<i;e++){if(this.bones[e].fixed)continue;let t=e*3;r.set(this.pos[t],this.pos[t+1],this.pos[t+2]);try{n.setWorldPos(this.bones[e].idx,r)}catch{}}for(let e of[0,i/2|0,i-1]){let t=e*3;if(!Number.isFinite(this.pos[t])||!Number.isFinite(this.pos[t+1])||!Number.isFinite(this.pos[t+2])){this.broken=!0;break}}}substep(e,t){let n=this.bones.length,r=this.pos,i=this.prev,a=this.acc?this.acc.modelHeight():20,o=this.opts,s=1/Math.max(.05,o.mass),c=-a*6.5*o.gravity*s,l=o.damping**(e*60),u=Math.max(0,o.airViscosity)*.02,d=o.wind*a*1.6*s,f,p,m;if(o.useExternalWind)f=t.x*d,p=t.y*d,m=t.z*d;else{let e=o.windAngle*Math.PI/180;f=Math.cos(e)*d,m=Math.sin(e)*d,p=.06*d}let h=1+o.windGust*Math.sin(this.simTime*1.9),g=o.windTurbulence*.35,_=0,v=0,y=0;if(o.vortex!==0||o.updraft!==0){for(let e=0;e<n;e++)_+=this.bind[e*3],y+=this.bind[e*3+1],v+=this.bind[e*3+2];_/=n,y/=n,v/=n}for(let t=0;t<n;t++){if(this.bones[t].fixed)continue;let n=t*3,d=(r[n]-i[n])*l,b=(r[n+1]-i[n+1])*l,x=(r[n+2]-i[n+2])*l;if(u>0){let e=1-Math.min(.5,u);d*=e,b*=e,x*=e}i[n]=r[n],i[n+1]=r[n+1],i[n+2]=r[n+2];let S=f*h,C=p*h,w=m*h;if(g>0){let e=n*.37+this.simTime*5.3;S+=f*g*Math.sin(e),C+=p*g*Math.sin(e*1.7+1.1),w+=m*g*Math.cos(e*.9)}if(o.updraft!==0){let e=Math.max(0,1-(r[n+1]-y)/(a*.5));C+=o.updraft*a*1.2*e*s}if(o.vortex!==0){let e=r[n]-_,t=r[n+2]-v,i=Math.hypot(e,t)||1,c=o.vortex*a*.9*s;S+=-t/i*c,w+=e/i*c}r[n]+=d+S*e*e,r[n+1]+=b+(c+C)*e*e,r[n+2]+=x+w*e*e}let b=o.collideIter;for(let e=0;e<b;e++)this.solve(),this.pinFixed();o.collide&&this.collide(),o.selfCollide&&this.selfCollidePass(),this.pinFixed()}solve(){this.solveStructural(),this.solveJacobi()}solveStructural(){if(this.cCount===0)return;let e=this.pos,t=this.bones;for(let n=0;n<this.gsColorCount;n++){let r=this.gsColorOff[n],i=this.gsColorOff[n+1];for(let n=r;n<i;n++){let r=this.gsIdx[n];if(this._kind[r]!==0)continue;let i=this.cI[r],a=this.cJ[r],o=i*3,s=a*3,c=e[s]-e[o],l=e[s+1]-e[o+1],u=e[s+2]-e[o+2],d=Math.sqrt(c*c+l*l+u*u),f=this.cRest[r];if(d<=f||d<1e-9)continue;let p=(d-f)/d*.5*this.cK[r];c*=p,l*=p,u*=p;let m=t[i].fixed,h=t[a].fixed;!m&&!h?(e[o]+=c,e[o+1]+=l,e[o+2]+=u,e[s]-=c,e[s+1]-=l,e[s+2]-=u):m?h||(e[s]-=c*2,e[s+1]-=l*2,e[s+2]-=u*2):(e[o]+=c*2,e[o+1]+=l*2,e[o+2]+=u*2)}}}solveJacobi(){if(this.jacCount===0)return;let e=this.pos,t=this.bones,n=t.length,r=this._jdx,i=this._jdy,a=this._jdz,o=this._jdw;r.fill(0),i.fill(0),a.fill(0),o.fill(0);let s=!1;for(let n=0;n<this.jacCount;n++){let c=this.jacIdx[n],l=this.cI[c],u=this.cJ[c],d=l*3,f=u*3,p=e[f]-e[d],m=e[f+1]-e[d+1],h=e[f+2]-e[d+2],g=Math.sqrt(p*p+m*m+h*h),_=this.cRest[c];if(g<=_||g<1e-9)continue;let v=(g-_)/g*this.cK[c];p*=v,m*=v,h*=v;let y=t[l].fixed,b=t[u].fixed;y||(r[l]+=p,i[l]+=m,a[l]+=h,o[l]+=1,s=!0),b||(r[u]-=p,i[u]-=m,a[u]-=h,o[u]+=1,s=!0)}if(s)for(let t=0;t<n;t++){let n=o[t];if(n<=0)continue;let s=.5/Math.sqrt(n),c=t*3;e[c]+=r[t]*s,e[c+1]+=i[t]*s,e[c+2]+=a[t]*s}}_jdx=new Float32Array;_jdy=new Float32Array;_jdz=new Float32Array;_jdw=new Float32Array;pinFixed(){let e=this.pos;for(let t=0;t<this.bones.length;t++){if(!this.bones[t].fixed)continue;let n=t*3;e[n]=this._pinX[t],e[n+1]=this._pinY[t],e[n+2]=this._pinZ[t]}}_pinX=new Float32Array;_pinY=new Float32Array;_pinZ=new Float32Array;collide(){if(this.sphereCount<=0)return;let e=this.pos,t=this.prev,n=this.bones.length,r=this.opts,i=r.thickness,a=Math.min(.98,Math.max(0,r.friction));for(let r=0;r<this.sphereCount;r++){let o=r*4,s=this.spheres[o+3]+i;if(s<=0)continue;let c=this.spheres[o],l=this.spheres[o+1],u=this.spheres[o+2];for(let r=0;r<n;r++){if(this.bones[r].fixed)continue;let n=r*3,i=e[n]-c,o=e[n+1]-l,d=e[n+2]-u,f=i*i+o*o+d*d;if(f>=s*s||f<1e-12)continue;let p=Math.sqrt(f),m=(s-p)/p;if(e[n]+=i*m,e[n+1]+=o*m,e[n+2]+=d*m,a>0&&(t[n]+=i*m*a,t[n+1]+=o*m*a,t[n+2]+=d*m*a),a>.05){let r=1-a*.35;t[n]=e[n]*(1-r)+t[n]*r,t[n+1]=e[n+1]*(1-r)+t[n+1]*r,t[n+2]=e[n+2]*(1-r)+t[n+2]*r}}}}selfCollidePass(){let e=this.bones.length;if(e<6)return;let t=this.pos,n=this.opts.selfDistance;if(n<=0)return;let r=this._scx,i=this._scy,a=this._scz;r.fill(0),i.fill(0),a.fill(0);let o=this._sct;o.fill(0);let s=this.chainBounds;if(s){for(let e=0;e<s.length-1;e++){let c=s[e],l=s[e+1];for(let e=c;e<l;e++)if(!this.bones[e].fixed)for(let s=e+3;s<l;s++){if(this.bones[s].fixed)continue;let c=e*3,l=s*3,u=t[l]-t[c],d=t[l+1]-t[c+1],f=t[l+2]-t[c+2],p=u*u+d*d+f*f;if(p>=n*n||p<1e-12)continue;let m=Math.sqrt(p),h=(n-m)/m*.5;u*=h,d*=h,f*=h,r[e]-=u,i[e]-=d,a[e]-=f,o[e]=1,r[s]+=u,i[s]+=d,a[s]+=f,o[s]=1}}for(let n=0;n<e;n++){if(!o[n])continue;let e=n*3;t[e]+=r[n],t[e+1]+=i[n],t[e+2]+=a[n]}}}_scx=new Float32Array;_scy=new Float32Array;_scz=new Float32Array;_sct=new Uint8Array;chainBounds=null;reset(){this.bones=[],this.pos=new Float32Array,this.prev=new Float32Array,this.bind=new Float32Array,this._scx=new Float32Array,this._scy=new Float32Array,this._scz=new Float32Array,this._sct=new Uint8Array,this.chainBounds=null,this.gsIdx=new Int32Array,this.gsColorOff=new Int32Array(1),this.gsColorCount=0,this.jacIdx=new Int32Array,this.jacCount=0,this._jdx=new Float32Array,this._jdy=new Float32Array,this._jdz=new Float32Array,this._jdw=new Float32Array,this.cCount=0,this._kind=new Uint8Array,this.built=!1}dispose(){this.reset(),this.acc=null,this.vtmp=null}},al=`
attribute vec3 position;
attribute vec3 normal;
attribute vec2 uv;
attribute vec4 matricesIndices;
attribute vec4 matricesWeights;

uniform mat4 world;
uniform mat4 viewProjection;
uniform mat4 mBones[NUM_BONES];

varying vec3 vRestPos;
varying vec3 vNormalW;
varying vec3 vWorldPos;
varying vec2 vUV;

void main(void) {
  // 用带 mesh/父节点变换的 bind-pose 坐标作为流体场坐标。
  // 旧版直接使用 position（各子网格自己的局部空间），腿/脸/身体的
  // 平移、缩放、父节点不同会让同一套噪声在不同部位表现成完全不同的块。
  // world * position 仍然是 bind-pose，不含骨骼动画，所以不会跟着动作漂移，
  // 但所有身体部位共享一致的模型/世界尺度。
  vRestPos = (world * vec4(position, 1.0)).xyz;
  vUV = uv;
  // GPU 蒙皮：Babylon 自动把 skeleton 的骨骼矩阵绑到 mBones（材质无关）。
  mat4 boneT = mBones[int(matricesIndices.x)] * matricesWeights.x
             + mBones[int(matricesIndices.y)] * matricesWeights.y
             + mBones[int(matricesIndices.z)] * matricesWeights.z
             + mBones[int(matricesIndices.w)] * matricesWeights.w;
  vec4 wp = world * boneT * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vec3 nL = (boneT * vec4(normal, 0.0)).xyz;
  vNormalW = normalize(mat3(world) * nL);
  gl_Position = viewProjection * wp;
}
`,ol=`
#ifdef GL_OES_standard_derivatives
#extension GL_OES_standard_derivatives : enable
#endif
precision highp float;

varying vec3 vRestPos;
varying vec3 vNormalW;
varying vec3 vWorldPos;
varying vec2 vUV;

uniform sampler2D diffuseTex;
uniform float uAlpha;

uniform vec3 uLightDir;
uniform vec3 uLightColor;
uniform vec3 uAmbient;
uniform vec3 uCameraPos;

// ---- 41 个 FLUID 参数 ----
uniform float uSurfaceFluid;
uniform float uFluidViscosity;
uniform float uFluidGloss;
uniform float uFluidBead;
uniform float uFluidRill;
uniform float uFluidWeb;
uniform float uFluidDrip;
uniform float uFluidBridge;
uniform float uFluidFoam;
uniform float uFluidMilk;
uniform float uFluidTrail;
uniform float uFluidFlow;
uniform float uFluidIride;
uniform float uFluidContact;
uniform float uFluidRivulet;
uniform float uFluidSheet;
uniform float uFluidSplash;
uniform float uFluidSalt;
uniform float uFluidDew;
uniform float uFluidStiff;
uniform float uFluidSeed;
uniform float uFluidFlush; // 皮肤潮红（独立于湿身可用）
// ---- 【v2.0.26 新增 20 个】语义见 fluid-shell.ts 的 ShellParams 注释 ----
uniform float uFluidOpacity;      // 液体不透明度
uniform float uFluidTint;         // 乳白色温偏移
uniform float uFluidContrast;     // 液岛/间隙对比
uniform float uFluidPatchSize;    // 斑块尺寸
uniform float uFluidPatchEdge;    // 斑块边缘锐度
uniform float uFluidFineBead;     // 细珠密度
uniform float uFluidStretch;      // 纵向拉伸
uniform float uFluidGap;          // 液岛间距
uniform float uFluidSlowFlow;     // 慢流动速率
uniform float uFluidWave;         // 流动波纹幅度
uniform float uFluidShear;        // 液面横向剪切
uniform float uFluidPulse;        // 呼吸脉动
uniform float uFluidThickness;    // 液层厚度感
uniform float uFluidGrain;        // 表面颗粒感
uniform float uFluidSheen;        // 柔光绒面
uniform float uFluidCaustic;      // 液下焦散亮纹
uniform float uFluidBubble;       // 内部气泡
uniform float uFluidBacklight;    // 背光透射
uniform float uFluidIridesce2;    // 第二层油膜
uniform float uFluidSeedScale;    // 种子空间尺度
uniform float uTime;
uniform float uDebug; // 调试：1=输出品红确认shader生效

// ====== 辅助函数（逐行移植 nodes.js，哈希改用浮点版兼容 GLSL ES 1.00）======

// 浮点哈希 → vec3[-1,1]（兼容 GLSL 1.00，无需 uint/位运算）
vec3 hash33(vec3 p) {
  return vec3(
    fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453),
    fract(sin(dot(p, vec3(269.5, 183.3, 246.1))) * 43758.5453),
    fract(sin(dot(p, vec3(113.5, 271.9, 124.6))) * 43758.5453)
  ) * 2.0 - 1.0;
}

// Perlin 梯度噪声 → 约 [-1,1]
float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(dot(hash33(i + vec3(0.0,0.0,0.0)), f - vec3(0.0,0.0,0.0)),
            dot(hash33(i + vec3(1.0,0.0,0.0)), f - vec3(1.0,0.0,0.0)), u.x),
        mix(dot(hash33(i + vec3(0.0,1.0,0.0)), f - vec3(0.0,1.0,0.0)),
            dot(hash33(i + vec3(1.0,1.0,0.0)), f - vec3(1.0,1.0,0.0)), u.x), u.y),
    mix(mix(dot(hash33(i + vec3(0.0,0.0,1.0)), f - vec3(0.0,0.0,1.0)),
            dot(hash33(i + vec3(1.0,0.0,1.0)), f - vec3(1.0,0.0,1.0)), u.x),
        mix(dot(hash33(i + vec3(0.0,1.0,1.0)), f - vec3(0.0,1.0,1.0)),
            dot(hash33(i + vec3(1.0,1.0,1.0)), f - vec3(1.0,1.0,1.0)), u.x), u.y),
    u.z);
}

// Cellular union：3x3x3=27 球取 max 并集，返回 vec3(mask, 归一化深度 t, 加权半径)
vec3 rz_union(vec3 p, vec3 s, float rBase, float aa) {
  vec3 base = floor(p);
  vec3 f = p - base;
  float mask = 0.0;
  float numT = 0.0;
  float numR = 0.0;
  float den = 0.0;
  for (int k = -1; k <= 1; k++) {
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec3 o = vec3(float(i), float(j), float(k));
        vec3 h = hash33(base + o + s) * 0.5 + 0.5;
        vec3 pt = o + mix(vec3(0.12), vec3(0.88), h);
        float d = length(pt - f);
        float hr = fract(h.x * 7.13 + h.y * 3.71 + h.z * 5.29);
        float ri = rBase * mix(0.55, 1.60, hr);
        float gate = smoothstep(0.5, 1.5, ri / aa);
        float m = (1.0 - smoothstep(ri - aa, ri, d)) * gate;
        mask = max(mask, m);
        den += m;
        numT += m * clamp(d / max(ri, 1e-4), 0.0, 1.0);
        numR += m * ri;
      }
    }
  }
  float inv = 1.0 / max(den, 1e-4);
  return vec3(mask, numT * inv, numR * inv);
}

// 世界空间高度场 → 法线扰动
vec3 bump_world(float strength, float height, vec3 normal, vec3 worldPos) {
  vec3 dpdx_pos = dFdx(worldPos);
  vec3 dpdy_pos = dFdy(worldPos);
  float dhdx = dFdx(height) / max(length(dpdx_pos), 1e-8);
  float dhdy = dFdy(height) / max(length(dpdy_pos), 1e-8);
  vec3 perturbed = normalize(normal) - strength
      * (dhdx * normalize(cross(dpdy_pos, normal)) - dhdy * normalize(cross(normal, dpdx_pos)));
  return normalize(perturbed);
}

vec3 hsv_to_rgb(vec3 hsv) {
  vec4 K = vec4(1.0, 2.0/3.0, 1.0/3.0, 3.0);
  vec3 p = abs(fract(hsv.xxx + K.xyz) * 6.0 - K.www);
  return hsv.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), hsv.y);
}

void main(void) {
  vec4 tex = texture2D(diffuseTex, vUV);
  vec3 albedo = tex.rgb;
  float alpha = tex.a * uAlpha;

  vec3 n = normalize(vNormalW);
  vec3 v = normalize(uCameraPos - vWorldPos);
  if (dot(n, v) < 0.0) n = -n;
  vec3 l = normalize(uLightDir);
  vec3 sun = uLightColor;
  vec3 amb = uAmbient;
  float shadow = 1.0;

  float ndl = max(dot(n, l), 0.0);
  // rz_wet_color 的初值 = 带光照的基础色（albedo * (amb + sun*ndl)）
  vec3 wetColor = albedo * (amb + sun * ndl);

  // ================= FLUID 块（逐行移植 slots.js）=================
  if (uSurfaceFluid > 0.001) {
    float wetVisc = clamp(uFluidViscosity, 0.0, 1.0);
    float wetGloss = max(uFluidGloss, 0.0);
    float wetBead = max(uFluidBead, 0.0);
    float wetRill = max(uFluidRill, 0.0);
    float wetWeb = max(uFluidWeb, 0.0);
    float wetDrip = max(uFluidDrip, 0.0);
    float wetBridge = max(uFluidBridge, 0.0);
    float wetFoam = max(uFluidFoam, 0.0);
    float wetMilk = max(uFluidMilk, 0.0);
    float wetTrail = max(uFluidTrail, 0.0);
    float wetFlow = max(uFluidFlow, 0.0);
    float wetIride = max(uFluidIride, 0.0);
    float wetContact = max(uFluidContact, 0.0);
    float wetRivulet = max(uFluidRivulet, 0.0);
    float wetSheet = max(uFluidSheet, 0.0);
    float wetSplash = max(uFluidSplash, 0.0);
    float wetSalt = max(uFluidSalt, 0.0);
    float wetDew = max(uFluidDew, 0.0);
    float wetStiff = max(uFluidStiff, 0.0);

    vec3 wp = vRestPos;
    float seed = uFluidSeed;

    // Coat Weight：补丁状液膜，绝非均匀壳
    float dampA = noise3(wp * 0.85) * 0.5 + 0.5;
    float dampB = noise3(wp * 2.6 + vec3(4.3, 1.7, 8.1)) * 0.5 + 0.5;
    float damp = mix(0.45, 1.0, smoothstep(0.24, 0.76, dampA * 0.62 + dampB * 0.38));
    float wetBase = clamp(uSurfaceFluid * damp, 0.0, 1.0);

    // 一个像素在 rest 空间的尺寸（世界单位）
    // 屏幕像素足迹必须用蒙皮后的世界坐标计算；
    // 用 bind-pose 局部坐标会让不同大小的子网格得到不同频率上限。
    float pxWorld = max(max(length(dFdx(vWorldPos)), length(dFdy(vWorldPos))), 1e-6);

    vec3 seedCell = vec3(seed * 37.7, seed * 61.3, seed * 23.1);
    vec3 seedPhase = vec3(seed * 0.3171, seed * 0.7187, seed * 0.2113);

    float tFlow = uTime * mix(0.7, 0.18, wetVisc);
    float wetAmt = wetBase;

    // 成片出现：低频场决定哪里成池
    float clumpA = noise3(wp * 1.05 + seedPhase + vec3(0.0, tFlow * 0.10, 0.0)) * 0.5 + 0.5;
    float clump = smoothstep(0.26, 0.68, clumpA);

    // Mass 频率：粘度越高越稀（大块），并按像素足迹封顶
    float massFreq = min(mix(3.2, 1.5, wetVisc) / max(sqrt(wetBead), 0.05),
                         1.0 / (pxWorld * 20.0));

    // 域扭曲：球还是球，空间不是球 → 映出来的块不是正圆
    float warpFreq = massFreq * mix(3.0, 2.4, wetVisc);
    vec3 warpQ = wp * warpFreq + seedPhase * 4.7;
    float warpAmp = mix(0.17, 0.27, wetVisc);
    vec3 warpShape = (
      vec3(
        noise3(warpQ),
        noise3(warpQ + vec3(5.2, 1.3, 8.7)),
        noise3(warpQ + vec3(9.1, 3.7, 2.3))
      )
    ) * warpAmp;

    float dripJitter = 0.0;
    if (wetDrip > 0.001) {
      dripJitter = wetDrip * 0.10 * sin(tFlow * 2.6 + wp.y * 4.0 + seedPhase.y * 4.3)
                 * noise3(wp * 3.0 + seedPhase * 1.3);
    }
    vec3 massQ = wp * massFreq + warpShape + vec3(0.0, dripJitter, 0.0);

    float massAA = pxWorld * massFreq * (1.0 + warpAmp * (warpFreq / massFreq));

    float sizeA = noise3(wp * mix(2.2, 1.3, wetVisc) + seedPhase * 1.7) * 0.5 + 0.5;
    float sizeB = noise3(wp * mix(4.6, 2.8, wetVisc) + vec3(6.1, 2.3, 9.7) + seedPhase * 2.3) * 0.5 + 0.5;
    float sizeF = clamp(sizeA * 0.66 + sizeB * 0.34, 0.0, 1.0);
    float massR = mix(0.30, 0.56, wetVisc) * mix(0.72, 1.0, sizeF) * clump * clamp(wetBead, 0.5, 3.0);

    vec3 mb = rz_union(massQ, seedCell, massR, massAA);
    float massMask = mb.x;
    float massT = mb.y;
    float massRW = mb.z / massFreq;
    // 弯液面：1 - t³（厚流体顶面平、边缘急起），不是抛物线
    float massCap = 1.0 - massT * massT * massT;

    // ---- Runs：液体留下的细流（沿 y 拉伸的噪声 contour）----
    float filMask = 0.0;
    float runField = 0.0;
    float filW = 0.0;
    float hollowMask = 0.0;
    if (wetRill > 0.001 || wetTrail > 0.001 || wetRivulet > 0.001) {
      float filFreq = min(mix(1.6, 0.85, wetVisc), 1.0 / (pxWorld * 7.0));
      float wobX = noise3(vec3(wp.x, wp.y * 0.9, wp.z) * 0.55 + seedPhase) * 0.18;
      float wobZ = noise3(vec3(wp.x, wp.y * 0.9, wp.z) * 0.55 + seedPhase * 2.9 + vec3(5.3, 1.1, 7.9)) * 0.18;
      vec3 flowQ = wp * filFreq * 0.9 + seedPhase * 1.9;
      vec3 warpFlow = vec3(
        noise3(flowQ),
        noise3(flowQ + vec3(3.3, 6.1, 2.7)),
        noise3(flowQ + vec3(7.9, 4.1, 5.5))
      ) * 0.35;
      vec3 runBase = vec3(wp.x + wobX, wp.y * 0.30 + tFlow, wp.z + wobZ) * filFreq;
      float runA = noise3(runBase + vec3(warpFlow.x, 0.0, warpFlow.z) * 1.3 + seedPhase * 0.6) * 0.5 + 0.5;
      float runB = noise3(vec3(runBase.x, runBase.y * 2.17, runBase.z) * 2.17
                       + vec3(7.3, 1.9, 5.1) + vec3(warpFlow.x, 0.0, warpFlow.z) * 1.9) * 0.5 + 0.5;
      float run = runA * 0.70 + runB * 0.30;
      float runT = mix(0.62, 0.56, wetVisc);
      float runW = mix(0.040, 0.100, wetVisc) * clamp(wetRill, 0.5, 2.0);
      float runPx = max(runW / pxWorld, 1.0);
      float segF = smoothstep(0.20, 0.62,
                   noise3(vec3(wp.x * 0.5, wp.y * 0.95 + tFlow * 0.55, wp.z * 0.5) + seedPhase * 5.3) * 0.5 + 0.5);
      float runPxNow = runPx * mix(0.15, 1.7, segF);
      runField = clamp(runPxNow * fwidth(run), 1e-5, 0.35);
      filMask = (1.0 - smoothstep(runField * 0.5, runField, abs(run - runT)))
                  * wetVisc * clump * clamp(wetRill, 0.0, 2.0);
      filW = 2.0 * runPxNow * pxWorld;
    }

    // 沟壑积聚：折痕处 normal 变化最快 = 凹陷
    float curvGate = smoothstep(0.10, 0.30, length(fwidth(n)));
    if (wetRill > 0.001) {
      float aniCurv = 0.5 + 0.5 * noise3(wp * 0.35 + seedPhase * 0.9);
      hollowMask = curvGate * aniCurv * clamp(wetRill, 0.0, 2.0);
    }
    float dropMask = clamp(massMask + filMask + hollowMask, 0.0, 1.0) * wetAmt;

    // 冷凝晨露：高密低幅微珠
    float dewMask = 0.0;
    if (wetDew > 0.001) {
      float dewFreq = min(mix(18.0, 30.0, wetVisc), 1.0 / (pxWorld * 4.0));
      vec3 dwQ = wp * dewFreq + seedPhase * 1.9;
      float dwCell = hash33(floor(dwQ)).x * 0.5 + 0.5;
      float dwD = 0.5 + 0.5 * noise3(dwQ * 1.7 + seedPhase * 6.1);
      float dwP = smoothstep(0.55, 0.95, dwCell * 0.7 + dwD * 0.3);
      dewMask = wetDew * dwP * wetAmt;
    }
    float dropMaskB = clamp(dropMask + dewMask * 0.35, 0.0, 1.0);

    float sheetScale = mix(1.0, 1.55, clamp(wetSheet, 0.0, 1.0));
    float surfaceContact = clamp(wetContact, 0.5, 2.0);
    float contactH = mix(0.70, 1.30, (surfaceContact - 0.5) / 1.5);

    // 弯液面高度场（世界单位）
    float dropH = massCap * massRW * 0.42 * sheetScale * contactH
                + filMask * filW * 0.30;
    // 滴落动画：珠子随时间一伸一缩
    float dripLift = 1.0 + wetDrip * 0.35
                   * (0.5 + 0.5 * sin(tFlow * 2.4 + wp.y * 5.0 + seedPhase.y * 3.1));
    // 弹性膨胀：Q 弹胶体呼吸
    float stiffLift = 1.0 + wetStiff * 0.30
                   * (0.5 + 0.5 * sin(tFlow * 3.1 + massQ.y * 2.2 + seedPhase.x * 5.3)) * dropMaskB;
    float dropHeff = dropH * dripLift * stiffLift;

    // Coat Normal：从高度场 bump
    vec3 coatN = bump_world(mix(0.85, 1.35, wetVisc), dropHeff, n, wp);
    float coatNdV = max(dot(coatN, v), 0.0);
    vec3 coatH = normalize(l + v);
    float coatNdH = max(dot(coatN, coatH), 0.0);

    // ---- 网状粘丝 / 弹性桥（F² 二阶最近细胞场）----
    float webMask = 0.0;
    float bridgeMask = 0.0;
    if (wetWeb > 0.001 || wetBridge > 0.001) {
      float webFreq = min(mix(7.0, 4.5, wetVisc) * mix(1.0, 1.7, wetWeb),
                        1.0 / (pxWorld * 6.0));
      vec3 wQ = wp * webFreq + seedPhase * 3.3;
      vec3 wI = floor(wQ);
      vec3 wF = fract(wQ);
      float gw1 = 1e10;
      float gw2 = 1e10;
      for (int gz = -1; gz <= 1; gz++) {
        for (int gy = -1; gy <= 1; gy++) {
          for (int gx = -1; gx <= 1; gx++) {
            vec3 wN = vec3(float(gx), float(gy), float(gz));
            vec3 wP = hash33(wI + wN) * 0.5 + 0.5;
            vec3 dvec = wN + wP - wF;
            float wD = dot(dvec, dvec);
            if (wD < gw1) { gw2 = gw1; gw1 = wD; }
            else if (wD < gw2) { gw2 = wD; }
          }
        }
      }
      float dist1 = sqrt(gw1);
      float dist2 = sqrt(gw2);
      float strand = exp(-16.0 * (dist2 - dist1));
      webMask = strand * clump * wetAmt * wetWeb;
      float close = 1.0 - smoothstep(0.0, 0.42, dist2 * 3.0);
      float midpoint = exp(-9.0 * (dist2 - dist1));
      bridgeMask = close * midpoint * wetBridge * wetAmt;
    }

    // 白水泡沫：湿层边缘高频噪声弹出
    float foamMask = 0.0;
    if (wetFoam > 0.001) {
      float foamNoise = 0.5 + 0.5 * noise3(wp * mix(9.0, 5.0, wetVisc) + seedPhase * 4.1
                                         + vec3(9.0, 3.0, 7.0) * fract(tFlow * 0.5));
      foamMask = wetFoam * dropMask * smoothstep(0.72, 0.95, foamNoise);
    }

    // 湿区暗化（珠子之间的皮肤）
    float skinWet = clamp(wetAmt - dropMask, 0.0, 1.0);
    float wetDarken = mix(1.0, 0.84, smoothstep(0.05, 0.65, skinWet));
    albedo = albedo * wetDarken;
    wetColor = wetColor * wetDarken;

    // 高黏度乳白胶体：象牙白微暖
    float viscousProfile = smoothstep(0.22, 0.86, wetVisc);
    vec3 milk = mix(vec3(0.96, 0.925, 0.86), vec3(0.975, 0.945, 0.885), viscousProfile);
    float milkAmt = mix(0.50, 1.0, wetVisc) * dropMaskB * wetMilk
                  * mix(1.0, 1.38, clump * wetVisc);

    // Coat specular：Fresnel(N·H) + Blinn-Phong
    float specF = 0.04 + 0.96 * pow(1.0 - coatNdH, 5.0);
    float coatSpec = pow(coatNdH, mix(220.0, 26.0, wetVisc) / max(wetGloss, 0.05));
    // 动漫大水珠高光：更亮更集中
    float animeSpec = pow(coatNdH, mix(512.0, 120.0, wetVisc) / max(wetGloss, 0.05))
                    * clamp(wetGloss * 1.2, 0.0, 3.0);
    wetColor = wetColor
        + coatSpec * specF * sun * shadow * wetAmt * mix(5.0, 9.0, wetVisc)
        + animeSpec * dropMask * sun * shadow * (0.6 + 0.4 * wetAmt);

    // 掠射边缘反射
    float rimF = 0.04 + 0.96 * pow(1.0 - coatNdV, 5.0);
    wetColor = wetColor + rimF * (sun * shadow + amb) * wetAmt * 0.55;

    // 珠内乳白散射
    wetColor = wetColor + milk * milkAmt * (sun * shadow * 0.62 + amb * 0.75);

    // 暖色内部 SSS
    float sssIn = milk * clump * smoothstep(0.15, 0.75, wetVisc);
    wetColor = wetColor
      + sssIn * milkAmt * pow(1.0 - coatNdV, 1.6) * (amb * 0.55 + sun * shadow * 0.35) * 0.72;

    // 半透明（珠缘最薄处发光）
    float thin = pow(1.0 - coatNdV, 2.0);
    wetColor = wetColor + milk * thin * milkAmt * (sun * shadow + amb) * 0.75;

    // 背光穿透
    float backLit = max(-dot(coatN, l), 0.0);
    wetColor = wetColor + milk * backLit * milkAmt * 0.9;

    // 网状粘丝上色
    if (webMask > 0.005) {
      vec3 webSheen = (milk * 0.55 + vec3(1.0)) * webMask;
      wetColor = wetColor
        + webSheen * (pow(coatNdH, 96.0) * sun * shadow * 1.3 + amb * 0.9);
    }
    // 弹性粘液颈
    if (bridgeMask > 0.005) {
      wetColor = wetColor
        + milk * bridgeMask * (pow(coatNdH, 200.0) * sun * shadow * 1.5 + amb * 1.2);
    }
    // 白水飞沫
    if (foamMask > 0.005) {
      vec3 foamIvory = mix(milk, vec3(1.0), 0.55);
      wetColor = wetColor + foamIvory * foamMask * (sun * shadow * 1.1 + amb * 0.7);
    }

    // 湿润尾迹
    if (wetTrail > 0.001) {
      float trailPulse = 0.5 + 0.5 * sin(tFlow * 2.1 + wp.y * 3.0 + seedPhase.y * 2.7);
      float trailMask = wetTrail * smoothstep(0.0, 0.5, runField)
                    * mix(0.25, 0.9, trailPulse) * clump * wetAmt;
      if (trailMask > 0.005) {
        wetColor = wetColor
          + milk * trailMask * (pow(coatNdH, 220.0) * sun * shadow * 0.9 + amb * 0.6);
      }
    }
    // 流光
    if (wetFlow > 0.001) {
      vec3 flowQ0 = wp * mix(3.5, 2.0, wetVisc) + seedPhase * 2.2
                 + vec3(0.0, 0.7, 0.0) * fract(tFlow * 0.8);
      float flowBand = 0.5 + 0.5 * noise3(flowQ0);
      float flowMask = wetFlow * smoothstep(0.55, 0.92, flowBand) * clump * wetAmt;
      if (flowMask > 0.005) {
        wetColor = wetColor
          + (milk * 0.7 + vec3(1.0)) * flowMask * (pow(coatNdH, 120.0) * sun * shadow + amb * 0.9);
      }
    }
    // 油膜彩虹
    if (wetIride > 0.001) {
      vec3 irQ = wp * mix(6.0, 3.5, wetVisc) + seedPhase * 2.7;
      float irHue = fract(noise3(irQ) * 0.5 + 0.5 + tFlow * 0.02 + wp.y * 0.15);
      vec3 irRGB = hsv_to_rgb(vec3(irHue, 0.85, 1.0));
      float irMask = wetIride * dropMaskB * clump * wetAmt;
      if (irMask > 0.005) {
        wetColor = wetColor + irRGB * irMask * (sun * shadow * 0.9 + amb * 0.6);
      }
    }
    // 蜿蜒细流
    if (wetRivulet > 0.001) {
      float rxWob = noise3(vec3(wp.x * 1.4, wp.y * 1.1 + tFlow * 0.4, wp.z * 1.4) + seedPhase * 3.8);
      float rvMask = wetRivulet * smoothstep(0.0, 0.45, runField)
                 * (0.4 + 0.6 * (0.5 + 0.5 * rxWob)) * clump * wetAmt;
      if (rvMask > 0.005) {
        wetColor = wetColor
          + milk * rvMask * (pow(coatNdH, 150.0) * sun * shadow * 1.1 + amb * 0.8);
      }
    }
    // 边缘水花
    if (wetSplash > 0.001) {
      float spNoise = 0.5 + 0.5 * noise3(wp * mix(14.0, 9.0, wetVisc) + seedPhase * 5.1
                                        + vec3(4.0, 2.0, 6.0) * fract(tFlow * 0.7));
      float spMask = wetSplash * dropMaskB * smoothstep(0.78, 0.97, spNoise) * wetAmt;
      if (spMask > 0.005) {
        vec3 spIvory = mix(milk, vec3(1.0), 0.5);
        wetColor = wetColor + spIvory * spMask * (sun * shadow + amb * 0.8);
      }
    }
    // 盐渍结晶
    if (wetSalt > 0.001) {
      float saNoise = 0.5 + 0.5 * noise3(wp * mix(20.0, 12.0, wetVisc) + seedPhase * 6.3
                                        + vec3(3.0, 7.0, 5.0));
      float saMask = wetSalt * dropMaskB * smoothstep(0.80, 0.97, saNoise) * wetAmt;
      if (saMask > 0.005) {
        wetColor = wetColor + vec3(0.985, 0.955, 0.90) * saMask * (amb * 1.0 + sun * shadow * 0.3);
      }
    }
    // 晨露柔光
    if (dewMask > 0.005) {
      wetColor = wetColor
        + milk * dewMask * (pow(coatNdH, 260.0) * sun * shadow * 0.8 + amb * 0.7);
    }
  }
  // ================= END FLUID =================

  // 皮肤潮红：低频噪声门控的充血色，独立于湿身开关可用（0 = 无效果）
  if (uFluidFlush > 0.001) {
    float flN = noise3(vRestPos * 2.2 + vec3(13.7, 7.1, 3.3)) * 0.5 + 0.5;
    float flMask = smoothstep(0.30, 0.80, flN) * clamp(uFluidFlush, 0.0, 2.0) * 0.5;
    vec3 flushTint = vec3(1.18, 0.86, 0.80);
    wetColor = mix(wetColor, wetColor * flushTint + vec3(0.045, 0.0, 0.0) * (amb + sun * ndl), clamp(flMask, 0.0, 1.0));
  }

  // 调试模式：输出品红，确认 shader 确实在跑
  if (uDebug > 0.5) {
    gl_FragColor = vec4(1.0, 0.0, 1.0, 1.0);
    return;
  }

  gl_FragColor = vec4(wetColor, alpha);
}
`,sl=`surfaceFluid.fluidViscosity.fluidGloss.fluidBead.fluidRill.fluidWeb.fluidDrip.fluidBridge.fluidFoam.fluidMilk.fluidTrail.fluidFlow.fluidIride.fluidContact.fluidRivulet.fluidSheet.fluidSplash.fluidSalt.fluidDew.fluidStiff.fluidFlush.fluidOpacity.fluidTint.fluidContrast.fluidPatchSize.fluidPatchEdge.fluidFineBead.fluidStretch.fluidGap.fluidSlowFlow.fluidWave.fluidShear.fluidPulse.fluidThickness.fluidGrain.fluidSheen.fluidCaustic.fluidBubble.fluidBacklight.fluidIridesce2.fluidSeedScale`.split(`.`),cl={semen:{surfaceFluid:1,fluidViscosity:.92,fluidGloss:1,fluidBead:2,fluidRill:1,fluidWeb:.42,fluidDrip:.22,fluidBridge:.3,fluidFoam:.25,fluidMilk:1,fluidTrail:.3,fluidFlow:.35,fluidIride:0,fluidContact:1,fluidRivulet:.2,fluidSheet:.45,fluidSplash:.25,fluidSalt:0,fluidDew:0,fluidStiff:.24,fluidFlush:.35,fluidOpacity:.8,fluidTint:1.25,fluidContrast:1,fluidPatchSize:1.15,fluidPatchEdge:1,fluidFineBead:1.35,fluidStretch:1,fluidGap:0,fluidSlowFlow:0,fluidWave:0,fluidShear:0,fluidPulse:0,fluidThickness:1.1,fluidGrain:0,fluidSheen:.5,fluidCaustic:0,fluidBubble:0,fluidBacklight:1,fluidIridesce2:0,fluidSeedScale:1},water:{surfaceFluid:1,fluidViscosity:.2,fluidGloss:1.5,fluidBead:.8,fluidRill:1,fluidWeb:0,fluidDrip:.8,fluidBridge:0,fluidFoam:.1,fluidMilk:.1,fluidTrail:0,fluidFlow:0,fluidIride:0,fluidContact:.8,fluidRivulet:0,fluidSheet:0,fluidSplash:0,fluidSalt:0,fluidDew:0,fluidStiff:0,fluidFlush:0,fluidOpacity:.3,fluidTint:.85,fluidContrast:1.35,fluidPatchSize:1.25,fluidPatchEdge:1.4,fluidFineBead:1.5,fluidStretch:.7,fluidGap:.25,fluidSlowFlow:1.6,fluidWave:1.3,fluidShear:.1,fluidPulse:0,fluidThickness:.7,fluidGrain:.35,fluidSheen:.35,fluidCaustic:.45,fluidBubble:.1,fluidBacklight:1.4,fluidIridesce2:0,fluidSeedScale:1},sweat:{surfaceFluid:1,fluidViscosity:.5,fluidGloss:1,fluidBead:.6,fluidRill:.8,fluidWeb:.2,fluidDrip:.4,fluidBridge:.1,fluidFoam:.2,fluidMilk:.3,fluidTrail:0,fluidFlow:0,fluidIride:0,fluidContact:1,fluidRivulet:0,fluidSheet:0,fluidSplash:0,fluidSalt:0,fluidDew:.3,fluidStiff:0,fluidFlush:0,fluidOpacity:.45,fluidTint:.9,fluidContrast:1.15,fluidPatchSize:.75,fluidPatchEdge:1.1,fluidFineBead:1.7,fluidStretch:.5,fluidGap:0,fluidSlowFlow:1.2,fluidWave:1.1,fluidShear:.05,fluidPulse:.08,fluidThickness:.6,fluidGrain:.25,fluidSheen:.6,fluidCaustic:.15,fluidBubble:0,fluidBacklight:1.1,fluidIridesce2:0,fluidSeedScale:1},off:{surfaceFluid:0,fluidViscosity:.8,fluidGloss:1,fluidBead:1,fluidRill:1,fluidWeb:0,fluidDrip:0,fluidBridge:0,fluidFoam:0,fluidMilk:1,fluidTrail:0,fluidFlow:0,fluidIride:0,fluidContact:1,fluidRivulet:0,fluidSheet:0,fluidSplash:0,fluidSalt:0,fluidDew:0,fluidStiff:0,fluidFlush:0,fluidOpacity:.6,fluidTint:1,fluidContrast:1,fluidPatchSize:1,fluidPatchEdge:1,fluidFineBead:1,fluidStretch:1,fluidGap:0,fluidSlowFlow:1,fluidWave:1,fluidShear:0,fluidPulse:0,fluidThickness:1,fluidGrain:0,fluidSheen:.5,fluidCaustic:0,fluidBubble:0,fluidBacklight:1,fluidIridesce2:0,fluidSeedScale:1}},ll=!1;function ul(e){ll||=(w.ShadersStore.fluidVertexShader=al,w.ShadersStore.fluidFragmentShader=ol,!0)}var dl=class extends ee{params={...cl.semen};debugOn=!1;seed;_fallbackTex=null;constructor(e,t,n,r){ul(r);let i=Math.max(16,Math.min(r,200));if(super(e,t,{vertex:`fluidVertexShader`,fragment:`fluidFragmentShader`},{attributes:[`position`,`normal`,`uv`,`matricesIndices`,`matricesWeights`],uniforms:[`world`,`viewProjection`,`mBones`,`uTime`,`uAlpha`,`uCameraPos`,`uLightDir`,`uLightColor`,`uAmbient`,`uDebug`,`uFluidSeed`,...sl.map(e=>`u`+e[0].toUpperCase()+e.slice(1))],samplers:[`diffuseTex`],defines:[`NUM_BONES=`+i],needAlphaBlending:!1}),this.seed=Math.random()*256,this.params.fluidSeed=this.seed,this.setVector3(`uLightDir`,new I(-.4,-1,.45).normalize()),this.setVector3(`uLightColor`,new I(1,.96,.92)),this.setVector3(`uAmbient`,new I(.35,.36,.42)),this.setFloat(`uAlpha`,1),this.setFloat(`uDebug`,0),this.setFloat(`uFluidSeed`,this.seed),n)this.setTexture(`diffuseTex`,n);else{let e=new Uint8Array([255,255,255,255]),n=ve.CreateRGBATexture(e,1,1,t,!1,!1,M.NEAREST_SAMPLINGMODE);this._fallbackTex=n,this.setTexture(`diffuseTex`,n)}for(let e of Object.keys(this.params))this.pushParam(e,this.params[e]);this.onBindObservable.add(()=>{let e=this.getEffect();if(e){for(let t of Object.keys(this.params))e.setFloat(`u`+t[0].toUpperCase()+t.slice(1),this.params[t]);e.setFloat(`uDebug`,+!!this.debugOn)}})}setDebug(e){this.debugOn=e,this.setFloat(`uDebug`,+!!e)}getCompileError(){try{let e=this.getEffect();if(e&&typeof e.getCreationError==`function`)return e.getCreationError()||null}catch{}return null}pushParam(e,t){let n=`u`+e[0].toUpperCase()+e.slice(1);this.setFloat(n,t)}setParam(e,t){e in this.params&&(this.params[e]=t,this.pushParam(e,t))}getParams(){return{...this.params}}setPreset(e){let t=cl[e]||cl.semen,n=(this.params.surfaceFluid||0)<=.001,r=(t.surfaceFluid||0)>.001;for(let e of Object.keys(t))this.params[e]=t[e],this.pushParam(e,t[e]);r&&n&&(this.seed=Math.random()*256,this.params.fluidSeed=this.seed,this.setFloat(`uFluidSeed`,this.seed))}updateTime(e,t){this.setFloat(`uTime`,t);let n=e.activeCamera;n&&this.setVector3(`uCameraPos`,n.globalPosition)}dispose(e,t,n){try{if(this._fallbackTex){try{this.setTexture(`diffuseTex`,null)}catch{}this._fallbackTex.dispose()}}catch{}this._fallbackTex=null,super.dispose(e,t,n)}},W=e=>Math.max(0,Math.min(1,e)),fl=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function pl(e){let t=W(e.fluidViscosity),n=W(e.fluidMilk);return W((t*.62+n*.38)**.82)}function ml(e,t,n){let r=W(e.fluidViscosity),i=W(e.fluidGloss/2),a=pl(e),o=W(e.fluidFlush/2),s=W(e.fluidIride),c=W(e.fluidSalt),l=W(e.fluidDew),u=W(e.surfaceFluid??0)>.001&&(r>.001||a>.001)?Math.max(t,.85):t,d=fl(e.fluidOpacity,1),f=fl(e.fluidTint,1),p=fl(e.fluidContrast,1),m=fl(e.fluidThickness,1),h=fl(e.fluidSheen,.5),g=fl(e.fluidBacklight,1),_=fl(e.fluidBubble,0),v=W((u*(.42+.42*a)+n*.12)*Math.max(m,0)*(1+(p-1)*.15)),y=W((u*(.38+.4*a)+W(h)*.1*u+W(_)*.06*u)*Math.max(g,.2)),b=W(e.fluidWeb),x=W(e.fluidFoam),S=W(e.fluidSplash),C=fl(e.fluidSeedScale,1),w=W((b*.1+x*.12+S*.07)*u*(.9+(C-1)*.1)),T=.965,E=.93,D=.862;s>.001&&(T+=s*.02,E-=s*.01,D+=s*.035);let O=c*.5+l*.6;O>.001&&(T-=O*.035,E-=O*.012,D+=O*.03);let k=f-1;Math.abs(k)>.001&&(T+=k*.04,E+=k*.005,D-=k*.055);let ee=W(fl(e.fluidIridesce2,0));ee>.001&&(T-=ee*.03,E+=ee*.025,D-=ee*.015);let te=W(fl(e.fluidContact,1)),ne=W(fl(e.fluidSheet,.45)),A=W(fl(e.fluidStiff,.24)),re=W(fl(e.fluidGrain,0)),j=W(fl(e.fluidCaustic,0)),M=W(fl(e.fluidSlowFlow,1)),N=Math.max(6,(8+(1-r)*60)*(.6+i*.6)*(.85+W(d)*.3)*(.8+te*.3)*(1.1-ne*.25)*(.85+A*.3)*(1+re*.25)*(.92+M*.1)),ie=(.55+i*.75)*Math.max(g,.3)*(.85+te*.25)*(1+j*.35)*(1-re*.2),ae=.98,oe=.952,P=.906;return s>.001&&(ae+=s*.01,oe-=s*.015,P+=s*.04),O>.001&&(ae-=O*.03,oe-=O*.01,P+=O*.04),Math.abs(k)>.001&&(ae+=k*.02,oe+=k*.002,P-=k*.03),{coat:v,sheen:W(y+w),sheenColor:[T,E,D],specColor:[ae,oe,P],specPower:N,specGain:ie,flush:o,milk:a}}var hl=`fluidShell`,gl=`
precision highp float;

attribute vec3 position;
attribute vec3 normal;

#include<bonesDeclaration>

uniform mat4 world;
uniform mat4 viewProjection;   // 蒙皮后的位置（已是世界空间）只需再乘它

varying vec3 vRest;
varying vec3 vNormalW;
varying vec3 vPosW;

void main(void) {
  // 用带 mesh/父节点变换的 bind-pose 坐标作为流体场坐标。
  // 旧版直接使用 position：不同身体子网格各自的局部空间尺度不同，
  // 会造成腿上的斑块巨大、脸上几乎看不到。world * position 不包含骨骼动画，
  // 因此场仍然锁在模型上，同时让脸/腿/身体共享一致的尺度。
  vRest = (world * vec4(position, 1.0)).xyz;

  mat4 finalWorld = world;
  #include<bonesVertex>                   // 蒙皮：把 finalWorld 换成骨骼加权结果

  // 【致命 bug 修复点】这里必须用蒙皮后的位置乘视图投影矩阵。
  //
  // 原写法是 worldViewProjection * position —— 直接拿 bind-pose 顶点算裁剪
  // 坐标，等于把整个骨骼动画**完全跳过**。结果：
  //   · 模型被摆成非绑定姿势时，壳层仍渲染在**绑定姿势**上
  //   · 四肢、裙摆被摆开的位置与壳层对不上 → 壳层像一圈张开的壳罩在原处
  //   · 用户看到的正是「衣服炸起来」——不是衣服被改了，是壳层错位成了
  //     一圈比身体大得多的白色几何，视觉上就像裙子炸开
  //
  // bonesVertex 已经把骨骼加权结果写进 finalWorld，所以正确做法是
  // viewProjection * finalWorld * position。注意这里不能再乘一次 world：
  // bonesVertex 产出的 finalWorld 已经是 **世界空间** 矩阵。
  vec4 skinnedPos = finalWorld * vec4(position, 1.0);
  vPosW = skinnedPos.xyz;
  gl_Position = viewProjection * skinnedPos;

  // 法线同样走蒙皮矩阵（bone 加权后近似刚体分段，用它变换法线足够）
  vNormalW = normalize((finalWorld * vec4(normal, 0.0)).xyz);
}
`,_l=`
precision highp float;

varying vec3 vRest;
varying vec3 vNormalW;
varying vec3 vPosW;

uniform float uAmount;     // 覆盖
uniform float uVisc;       // 粘稠
uniform float uMilk;       // 乳白度
uniform float uBead;       // 珠放大
uniform float uGloss;      // 光泽
uniform float uRill;       // 细流
uniform float uSheet;      // 薄层铺展
uniform float uContact;    // 表面张力
uniform float uSeed;       // 随机种子
uniform float uTime;       // 场景时间
uniform vec3  uLightDir;   // 模型空间主光
uniform vec3  uAmb;        // 环境色
uniform vec3  uEye;        // 相机位置（世界）
// 【v2.0.25 新接入】原先这 6 个在壳层路径上完全没接
uniform float uDrip;       // 滴落下坠
uniform float uWeb;        // 网状粘丝
uniform float uBridge;     // 粘稠桥接
uniform float uStiff;      // 弹性膨胀
uniform float uFoam;       // 泡沫
uniform float uFlush;      // 温度泛红

// ── 【v2.0.26 新增 20 个】──
uniform float uOpacity;    // 液体不透明度(倍率,1=中性)
uniform float uTint;       // 乳白色温(倍率,1=中性)
uniform float uContrast;   // 液岛/间隙对比(倍率,1=中性)
uniform float uPatchSize;  // 斑块尺寸(倍率,1=中性)
uniform float uPatchEdge;  // 斑块边缘锐度(倍率,1=中性)
uniform float uFineBead;   // 细珠密度(倍率,1=中性)
uniform float uStretch;    // 纵向拉伸(倍率,1=中性)
uniform float uGap;        // 液岛间距(强度,0=中性)
uniform float uSlowFlow;   // 慢流动速率(倍率,1=中性)
uniform float uWave;       // 流动波纹幅度(倍率,1=中性)
uniform float uShear;      // 液面横向剪切(强度,0=中性)
uniform float uPulse;      // 呼吸脉动(强度,0=中性)
uniform float uThickness;  // 液层厚度感(倍率,1=中性)
uniform float uGrain;      // 表面颗粒感(强度,0=中性)
uniform float uSheen;      // 柔光绒面(强度,0.5=中性)
uniform float uCaustic;    // 液下焦散亮纹(强度,0=中性)
uniform float uBubble;     // 内部气泡(强度,0=中性)
uniform float uBacklight;  // 背光透射(倍率,1=中性)
uniform float uIridesce2;  // 第二层油膜(强度,0=中性)
uniform float uSeedScale;  // 种子空间尺度(倍率,1=中性)

// ── PCG 整数哈希（Reze _hash33 的 GLSL 改写）──
// 用整数位运算而非 fract(sin())，移动端 GPU 上快得多也更稳。
vec3 hash33(vec3 p) {
  uvec3 h = uvec3(ivec3(floor(p)) + ivec3(32768));
  h = h * uvec3(1664525u, 1013904223u, 2654435761u);
  h = (h.yzx ^ h) * uvec3(2246822519u, 3266489917u, 668265263u);
  h = h ^ (h >> uvec3(16u));
  uvec3 hm = h & uvec3(16777215u);
  return vec3(hm) * (2.0 / 16777216.0) - 1.0;
}

// ── 三维 value noise（Reze _noise3）──
// 标量版：取 vec3 版的一个分量。
float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(dot(hash33(i + vec3(0.0,0.0,0.0)), f - vec3(0.0,0.0,0.0)),
          dot(hash33(i + vec3(1.0,0.0,0.0)), f - vec3(1.0,0.0,0.0)), u.x),
      mix(dot(hash33(i + vec3(0.0,1.0,0.0)), f - vec3(0.0,1.0,0.0)),
          dot(hash33(i + vec3(1.0,1.0,0.0)), f - vec3(1.0,1.0,0.0)), u.x), u.y),
    mix(
      mix(dot(hash33(i + vec3(0.0,0.0,1.0)), f - vec3(0.0,0.0,1.0)),
          dot(hash33(i + vec3(1.0,0.0,1.0)), f - vec3(1.0,0.0,1.0)), u.x),
      mix(dot(hash33(i + vec3(0.0,1.0,1.0)), f - vec3(0.0,1.0,1.0)),
          dot(hash33(i + vec3(1.0,1.0,1.0)), f - vec3(1.0,1.0,1.0)), u.x), u.y),
    u.z);
}

// ── 【v2.0.26 性能优化】三通道噪声：一次采样出 3 个**互相独立**的标量场 ──
//
// 为什么能省：hash33 本来就返回 vec3，但旧写法到处 dot(hash33(i), f - corner)
// 只取了一个分量方向 —— 一次采样 8 次 hash33，拿到的是 1 个标量。
// 三个不同坐标的 noise3 → 24 次 hash33 才能拿到 3 个标量。
//
// 这里改成：把 hash33 的三个分量都用上（每个分量走一条独立的插值），
// 一次调用（仍 8 次 hash33）拿到 3 个标量场，等于 **3 倍吞吐**。
//
// 关键前提：三个分量必须真正独立。hash33 的 x/y/z 是三个不同的大数乘子
// 再异或，本身就互不相关 —— 但**必须在最后乘 3 个不同的常数**再返回，
// 否则各方向的分量会同步（表现为斑块分布变得规整、有网格感）。
// 这就是下面三条常数的用途，不要把它们改成同一个值。
vec3 noise3v(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  vec3 g000 = hash33(i + vec3(0.0,0.0,0.0)); vec3 f000 = f - vec3(0.0,0.0,0.0);
  vec3 g100 = hash33(i + vec3(1.0,0.0,0.0)); vec3 f100 = f - vec3(1.0,0.0,0.0);
  vec3 g010 = hash33(i + vec3(0.0,1.0,0.0)); vec3 f010 = f - vec3(0.0,1.0,0.0);
  vec3 g110 = hash33(i + vec3(1.0,1.0,0.0)); vec3 f110 = f - vec3(1.0,1.0,0.0);
  vec3 g001 = hash33(i + vec3(0.0,0.0,1.0)); vec3 f001 = f - vec3(0.0,0.0,1.0);
  vec3 g101 = hash33(i + vec3(1.0,0.0,1.0)); vec3 f101 = f - vec3(1.0,0.0,1.0);
  vec3 g011 = hash33(i + vec3(0.0,1.0,1.0)); vec3 f011 = f - vec3(0.0,1.0,1.0);
  vec3 g111 = hash33(i + vec3(1.0,1.0,1.0)); vec3 f111 = f - vec3(1.0,1.0,1.0);
  // 三路并行走同一个三线性插值核（逐分量运算，寄存器友好）
  vec3 x00 = mix(g000 * f000, g100 * f100, u.x);
  vec3 x10 = mix(g010 * f010, g110 * f110, u.x);
  vec3 x01 = mix(g001 * f001, g101 * f101, u.x);
  vec3 x11 = mix(g011 * f011, g111 * f111, u.x);
  vec3 y0 = mix(x00, x10, u.y);
  vec3 y1 = mix(x01, x11, u.y);
  vec3 r = mix(y0, y1, u.z);
  // 逐轴不同常数：打破通道相关性（改这几个数会改变斑块分布形态）
  return r * vec3(2.71, 3.17, 4.13);
}

// ── 【v2.0.26 关键实测数据】noise3v 各通道的**真实取值范围** ──
//
// 这个常数是**实验室实测标定**出来的，不是推导出来的，不要凭直觉改。
//
// 起因：uBubble / uCaustic / uGrain 三个新参数第一版全部"看不见效果"，
// 排查发现是把噪声阈值按 ±1 的标准差直觉设的，而实际分布远窄于此。
//
// 实测方法（shader 实验室）：在片元着色器里直接输出 abs(noise3v(p).x / 2.71)，
// 取球面中心区域 300×350 像素统计：
//     min 0.000   max 0.486   mean 0.091
//     p50 0.067   p90 0.212   p95 0.259   p99 0.349
//
// 也就是说 |归一化噪声| **最大只到 0.49**，p99 才 0.35。
// 原因：value noise 是三线性插值 —— 每格的 g 是 ±1 随机，但 f 是到格点的差
// （格点处为 0），整个场的期望值被"拉向 0"。所以它天然是一个窄分布。
//
// 结论（后续所有基于噪声做阈值/窄带的地方都必须遵守）：
//   · 想取"极值点"（如气泡中心）→ 阈值放在 0.30 ~ 0.49 这一段
//   · 想取"中间段"（如焦散亮纹）→ 用归一化后的 0.5 附近，带宽 ≤ 0.15
//   · 千万别写 smoothstep(0.55, 0.92, abs(n)) —— 那个区间里根本没有样本
//
// NOISE_SPAN 是实测最大值，用于把归一化噪声重新拉伸到 [0,1] 满量程。
#define NOISE_SPAN 0.50

// ── 球并集（Reze _rz_union）──
// 9 格邻域里每格一颗球，半径由格哈希随机 0.55..1.60 倍 —— 逐球随机尺寸
// 是治「均匀点阵」的关键：每格一颗、颗颗一样大才是壁纸。
// 返回 (覆盖率, 归一化深度 t, 加权半径)。
// 深度用「覆盖率加权平均」而不是「最近那颗」：最近关系在中轴线上换人，
// 读数会跳，画出来就是池子内部劈开一道黑缝。
vec3 rzUnion(vec3 p, vec3 s, float rBase, float aa) {
  vec3 base = floor(p);
  vec3 f = p - base;
  float mask = 0.0;
  float numT = 0.0;
  float numR = 0.0;
  float den = 0.0;
  for (int k = -1; k <= 1; k++) {
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec3 o = vec3(float(i), float(j), float(k));
        vec3 h = hash33(base + o + s) * 0.5 + 0.5;
        vec3 pt = o + mix(vec3(0.12), vec3(0.88), h);
        float d = length(pt - f);
        float hr = fract(h.x * 7.13 + h.y * 3.71 + h.z * 5.29);
        float ri = rBase * mix(0.55, 1.60, hr);
        // 亚像素门限：一颗比半像素还小的球要诚实地淡出，而不是每格点一个点
        float gate = smoothstep(0.5, 1.5, ri / aa);
        float m = (1.0 - smoothstep(ri - aa, ri, d)) * gate;
        mask = max(mask, m);
        den += m;
        numT += m * clamp(d / max(ri, 1e-4), 0.0, 1.0);
        numR += m * ri;
      }
    }
  }
  float inv = 1.0 / max(den, 1e-4);
  return vec3(mask, numT * inv, numR * inv);
}

void main(void) {
  // 没有覆盖 → 整层不可见（一个分支，零成本）
  if (uAmount < 0.001) discard;

  float wetVisc = clamp(uVisc, 0.0, 1.0);
  float wetBead = max(uBead, 0.0);
  float wetGloss = max(uGloss, 0.0);
  float wetRill = max(uRill, 0.0);
  float seed = uSeed;

  // ── 场坐标：模型局部（bind-pose）坐标 ──
  vec3 wp = vRest;

  // ── 补水膜：斑驳，绝不是一层均匀壳 ──
  //
  // 【v2.0.26 性能优化】原先 dampA/dampB 是两次独立的 noise3（各 8 次 hash33）。
  // 现在用一次 noise3v 拿 3 个独立通道，dampA 取 x、dampB 取 y —— 省一次完整采样。
  // 同时频率从 0.85/2.6 收到 0.62/1.45：damp 只影响**低频**的"哪里干哪里湿"，
  // 降频后单个噪声格子跨更多世界长度，等于变相"隔像素共享"，计算密度不变但
  // 相邻像素的采样点更集中在同一格内 —— 观感不变（smoothstep 保形状）。
  vec3 dampN = noise3v(wp * 0.62);
  float dampA = dampN.x * 0.5 + 0.5;
  float dampB = dampN.y * 0.5 + 0.5;
  float damp = mix(0.45, 1.0, smoothstep(0.24, 0.76, dampA * 0.62 + dampB * 0.38));

  // ── 【v2.0.26】呼吸脉动 uPulse：整片湿区的低频胀缩 ──
  // 强度型参数（0 中性）。作用是让"液层"读起来有存活感，
  // 幅度刻意压到 ±8% —— 再大就不像液体而像在闪烁。
  float pulseK = 1.0 + (sin(uTime * 0.72 + seed * 1.3) * 0.5 + 0.5 - 0.5) * uPulse * 0.16;
  float wetBase = clamp(uAmount * damp * pulseK, 0.0, 1.0);

  // ── 一个像素有多大（世界单位）──
  // 决定一颗珠在屏幕上还存不存在；下面所有频率都要对它取上限。
  // 抗锯齿/频率上限用蒙皮后的世界空间像素足迹，避免
  // 不同子网格的局部缩放把同一套液滴尺寸放大或缩小。
  float pxWorld = max(max(length(dFdx(vPosW)), length(dFdy(vPosW))), 1e-6);

  // ── 种子分两处花：格哈希（重排特征点）与平滑场（挪噪声格）──
  // 【v2.0.26】新增 uSeedScale：整体缩放种子的空间尺度。>1 = 每次随机
  // 得到**更不同**的布局（种子被放大后噪声格偏移更多），<1 = 变化更微妙。
  vec3 seedCell = vec3(seed * 37.7, seed * 61.3, seed * 23.1) * uSeedScale;
  vec3 seedPhase = vec3(seed * 0.3171, seed * 0.7187, seed * 0.2113) * uSeedScale;

  // ── 流动：粘稠度是油门（水在流、胶在渗）──
  // 粘稠档（wetVisc→1）时 reze 原值只有 0.18，实际观感接近静止 —— 用户反馈
  // 「能不能让这个液体慢慢的动起来」。这里抬高了低速端（0.18→0.34）并给整体
  // 一个基础流速，让稠液也有明显的蠕动感，而不是一块印上去的花纹。
  // 粘度仍然是决定性的：0.34（稠，缓慢蠕动）↔ 0.9（稀，快速下淌）。
  //
  // 【v2.0.26】uSlowFlow 是**全局慢放/快进**：1.0 中性，0.2 几乎静滞，2.0 明显加速。
  // 用途是用户想「慢慢流动」时可以把所有动态参数保留、只把整体速度压下来，
  // 而不用同时动 viscosity（那会连带改斑块形态）。
  //
  // 【v3.0.14】uSlowFlow 命中 0 时**彻底静止**。用户反馈「不要流动效果了」，
  // 而旧的 0.2 仍然在缓慢蠕动（"几乎静滞"终究还是动）。现在取 0 就是硬静止：
  // tFlow 恒为 0 —— 成片场不再漂移、细流不再沿 y 下淌、桥接丝不再摆动，
  // 整片液块冻死在当前形态上。看下面 tFlow 的用法：它只出现在各处的噪声采样
  // 坐标里，归零即等于「采样场不随时间变化」，形态完全由 seed 决定。
  float tFlow = uTime * mix(0.90, 0.34, wetVisc) * max(uSlowFlow, 0.0);
  // uTime 在别处还有用途（uPulse 呼吸、caustic 焦散、dropH 相位），
  // 但它们的强度参数默认都是 0，静止态下不会漏出动态。

  // ── 成片出现：格子是均匀的，均匀铺满就是壁纸 ──
  // 低频场决定哪几块皮肤上有东西 —— 有积成一滩的地方，也有干着的地方。
  // 它作用在**半径**上而不是乘进遮罩：只淡化的点阵仍然是点阵，
  // 缩半径才能让斑块之间真正接近没有。池子也跟着往下飘，比细流慢 ——
  // 一滩液在皮肤上待一会儿、一边慢慢往下爬，直到找到一条细流才离开。
  // 系数从 0.10 提到 0.22：这是"液体在慢慢动"最直观的一项（整滩的位置在挪），
  // 但仍然远低于细流速度，否则看起来像整片花纹在滚动 = 会动的壁纸。
  // 【v2.0.26】uWave 缩放这个幅度（1.0 中性）。
  float clumpA = noise3(wp * 0.88 + seedPhase + vec3(0.0, tFlow * 0.22 * uWave, 0.0)) * 0.5 + 0.5;
  // 【v2.0.26】uContrast 收放 smoothstep 区间：>1 = 更窄的过渡带 = 边界更硬、
  // 液岛与干皮肤分得更开；<1 = 更宽 = 更糊。默认 1.0 时与原 0.26/0.68 等价。
  //
  // 【v3.0.14】成片阈值整体下移，把「有液 vs 干皮肤」的覆盖率从约 26% 抬到约 60%。
  // 用户反馈「身上看着太少了，就几块」。根因就在这行：clump 决定的是**面积占比**
  // （哪里成池、哪里是干皮），原来 mix(0.34,0.20)/mix(0.60,0.74) 在 contrast=1 时
  // 落到 0.27/0.67，噪声分布下大约只有四分之一表面积成池。
  // 现在把两端各下移 0.10：既保留「有不长的地方」（否则整片糊满 = 变成白色紧身衣），
  // 又让液块数量与总面积明显增加。
  // 注意：这里动的是**覆盖率**，不是**每块大小** —— 块大小仍由下面的 massR 控制，
  // 两者叠加才是最终观感。所以"加量"要同时动这两处，只动一处会只变多不变大（或反之）。
  //
  // 【v3.0.26 二次下移】用户继续反馈「腿上的太少了」。低频 clump 场在全身的分布
  // 是随机的：躯干命中高值区、腿恰好落在低值区时，观感就是「身上有、腿上光」。
  // 与其加部位特判（按 y 加权 = 不可控的黑魔法，模型一旋转/缩放就错），不如把
  // 整体覆盖率再抬一档 —— 腿作为全身最大表面积区域受益最明显。两端再下移：
  //   contrast=1 时 smoothstep(0.115, 0.545)，对比 v3.0.14 的 (0.17, 0.57)，
  //   覆盖率约再抬 15~20 个百分点；防「糊成一片」的防线不在这里 —— 在 stiff /
  //   bridge（半径侧，见 semen 预设说明），两路分开配平互不拖累。
  //
  // 【v3.0.29 三次下移】用户继续要求「脸上腿上都多加点，要多点」。v3.0.26 后
  //   contrast=1 的实际阈值落在 (0.115, 0.545)：约 45% 面积完全成池、11% 全干。
  //   本轮把两端再压：contrast=1 时落到 (0.085, 0.48) —— 全覆盖面积 →52%，
  //   干区 →8%，平均覆盖约再抬 8~12 个百分点。脸面积小命中高值区概率本就
  //   不低，腿作为最大表面积区域受益最大。防糊防线依旧在 stiff(0.24)/
  //   bridge(0.30)（半径侧），本轮两处都不动，只动覆盖率。
  float clumpLo = mix(0.14, 0.03, clamp(uContrast * 0.5, 0.0, 1.0));
  float clumpHi = mix(0.40, 0.56, clamp(uContrast * 0.5, 0.0, 1.0));
  float clump = smoothstep(clumpLo, clumpHi, clumpA);

  // ── 质量：是若干滩，不是一把珠 ──
  // 粘稠流体不是喷雾状的小圆珠，是少量的大块 —— 所以频率随粘稠度**下降**。
  // 频率还要对像素足迹取上限（这正是「有是有就一层还看不见」的解法）：
  // 一格没到 ~20px 就把格放大，直到一个「块」在屏幕上站得住。
  // 【v2.0.26】uPatchSize 是这一项的**正向旋钮**：>1 直接放大斑块（频率除以它），
  // 让用户不必通过"降低粘稠度"来得到大块（那会连带改乳白度与流动速度）。
  // 注意依旧是"频率越低 → 块越大"，所以除了 patchSize 是除法。
  float massFreq = min(mix(3.2, 1.5, wetVisc) / (max(sqrt(wetBead), 0.05) * max(uPatchSize, 0.05)),
                       1.0 / (pxWorld * 20.0));

  // ── 域扭曲：球还是球，空间不是球，所以映出来的块不是圆的 ──
  // 频率必须贴着「格频率」而不是贴着「块自己的尺寸」：变化太慢的扭曲在一个块上
  // 是常数 —— 常数位移只是平移，等于把同一个圆搬了个地方，正是要修的那个 bug。
  // 要让边界被掰弯，扭曲必须在**一个块之内**就有可观变化。
  //
  // 【v2.0.26 性能优化】原先这里 3 次 noise3 = 24 次 hash33。
  // 现在一次 noise3v 拿到 3 个独立通道 —— 直接省 2/3。
  // 这是本次优化里单点收益最大的一处。
  float warpFreq = massFreq * mix(3.0, 2.4, wetVisc);
  vec3 warpQ = wp * warpFreq + seedPhase * 4.7;
  float warpAmp = mix(0.17, 0.27, wetVisc);
  vec3 warpShape = noise3v(warpQ) * warpAmp;

  // ── 【v2.0.26】液面横向剪切 uShear ──
  // 强度型。稠液在斜面上会整体往一侧滑 —— 在采样坐标的 x/z 上做一个
  // 随时间单调推进的位移。与"往下淌"（y 上加 tFlow）配合，得到斜向流动感。
  // 用 x 与 z 反号，避免变成"整个世界在平移"（那是廉价感）。
  vec3 shearOff = vec3(tFlow * 0.13 * uShear, 0.0, -tFlow * 0.09 * uShear);

  // ── 【v2.0.26】纵向拉伸 uStretch ──
  // 倍率型。把采样坐标的 y **压缩**（除以 stretch）等价于把场在 y 方向拉长，
  // 得到"液滴被重力拉成椭圆"的读感。这是域层面的拉伸，不是屏幕空间的缩放，
  // 所以模型怎么转、镜头怎么动，拉伸方向始终跟着模型自身的 y 轴。
  float stretchK = max(uStretch, 0.05);
  vec3 massQs = vec3(wp.x, wp.y / stretchK, wp.z) * massFreq;

  vec3 massQ = massQs + warpShape + shearOff;

  // ── 抗锯齿带宽：一格有多少像素，场在一个像素里就变多少 ──
  // 域扭曲额外添了一份梯度，所以要把它算进去，否则边缘会起毛。
  // 【v2.0.26】uPatchEdge 缩放带宽：>1 = 更宽的抗锯齿带 = 边缘更柔和；
  // <1 = 更窄 = 边缘更锐利（但也更容易出现锯齿，这是用户自己的选择）。
  float massAA = pxWorld * massFreq * (1.0 + warpAmp * (warpFreq / massFreq)) * max(uPatchEdge, 0.05);

  // ── 半径：两个平滑场定「多大、哪里成池」，逐块尺寸交给球自己 ──
  //
  // 【v2.0.26 性能优化 + 新参数】原先 sizeA/sizeB 是两次独立的 noise3。
  // 现在一次 noise3v 拿两通道；且这两个场都是**低频**量（决定"这一片是大滩还是小滩"），
  // 频率各自下调一档，靠 mix 权重保形状。
  // uFineBead 缩放第二路（高频那路）的权重：>1 = 更多尺寸参差 = 更碎的细珠感。
  vec3 sizeN = noise3v(wp * mix(1.85, 1.10, wetVisc) + seedPhase * 1.7);
  float sizeA = sizeN.x * 0.5 + 0.5;
  float sizeB = sizeN.y * 0.5 + 0.5;
  float fineBeadW = clamp(0.34 * uFineBead, 0.0, 1.0);
  float sizeF = clamp(sizeA * (1.0 - fineBeadW) + sizeB * fineBeadW, 0.0, 1.0);
  // 基准半径（格单位）：0.5 格量级才能让邻格球并起来。
  // 【v2.0.26】uGap 从覆盖侧收半径：间隙留大 → 半径缩小 → 液岛之间真正断得开。
  //
  // 【v3.0.14】基准半径上调（0.30..0.56 → 0.38..0.68），配合上面 clump 阈值下移，
  // 一起把「就几块」变成「块多且厚」。只提覆盖率会让块变密但每块仍偏小，
  // 只提半径会让块变大但数量不变 —— 用户要的「多一点」是两者同时。
  // 上限刻意不到 0.72：再大邻格会全部并起来糊成整片，失去「一坨一坨」的形态。
  //
  // 【v3.0.26】基准 0.38..0.68 → 0.40..0.70（+0.02，仍留 0.02 安全边距）：
  //   「腿上的太少」的另一半配平 —— 覆盖率（clump）抬了，块半径只给微量跟涨，
  //   避免只变多不变大。大幅度的半径侧旋钮交给预设里的 bead（1.5→1.8），
  //   它同时驱动壳层 massR 与材质层液滴数量（见 seedDropBlobs 的 count 公式），
  //   两条路径一步到位。
  float massR = mix(0.40, 0.70, wetVisc) * mix(0.72, 1.0, sizeF)
              * clump * clamp(wetBead, 0.5, 3.0)
              * (1.0 - clamp(uGap, 0.0, 2.0) * 0.22);

  // ── 【v2.0.25 接入】弹性膨胀 uStiff：整体把半径顶大 ──
  // 稠液表面张力大，一坨会"鼓"起来而不是摊平。
  // 强度从 1.55 收到 1.32：实验室实测 1.55 会把所有斑块糊成一整片
  // （半径顶太大 → 邻格全部并起来 → 失去"一片一片"）。
  massR *= mix(1.0, 1.32, uStiff);

  // ── 【v2.0.25 接入】粘稠桥接 uBridge：把近邻的球并成不规则大块 ──
  // 稠液会拉丝、会连成一片。做法是在采样坐标上加一个低频位移，
  // 让原本分开的格子互相"够得着"。位移量从 0.30 收到 0.16 —— 同理，
  // 太大就不是"桥接"而是"融合成一坨"了。
  vec3 massQb = massQ + noise3(massQ * 0.55 + seedPhase * 3.1) * vec3(0.16) * uBridge;
  vec3 mb = rzUnion(massQb, seedCell, massR, massAA);
  float massMask = mb.x;
  float massT = mb.y;
  float massRW = mb.z / massFreq;

  // 1 - t³ 而不是 1 - t²：稠液的顶面是平的、边缘才猛地立起来（弯液面）。
  // 抛物线是个透镜 —— 透镜正是旧版读成「水珠」而不是「糊」的另一半原因。
  float massCap = 1.0 - massT * massT * massT;

  // ── 细流：流痕是横着变化快、顺着变化慢的场 ──
  // 也就是沿 y 拉长的噪声。遮罩取该场的**等值线**而不是阈值区：
  // 等值线天生是细的，宽度直接用世界单位定，从任何距离看粗细都一样。
  //
  // 【v2.0.26 性能优化】原先这一块有 7 次 noise3（wobX/wobZ/flowQ×3/runA/runB/segF）。
  // 现在：wobX+wobZ 合并成一次 noise3v 的两个通道 → 1 次；
  //       warpFlow 用一次 noise3v 的三通道 → 1 次；
  //       runA+runB 合并（同坐标不同 y 缩放，本就是同一条河的上下游）→ 1 次；
  //       segF 复用 runA 的另一个通道 → 0 次。
  // 合计 7 次 → 3 次，省掉 4 次完整采样。
  float filMask = 0.0;
  float filW = 0.0;
#ifdef V_RILL
  if (wetRill > 0.001) {
    float filFreq = min(mix(1.6, 0.85, wetVisc), 1.0 / (pxWorld * 7.0));
    vec3 wobN = noise3v(vec3(wp.x, wp.y * 0.9, wp.z) * 0.55 + seedPhase);
    float wobX = wobN.x * 0.18;
    float wobZ = wobN.y * 0.18;
    vec3 flowQ = wp * filFreq * 0.9 + seedPhase * 1.9;
    vec3 warpFlow = noise3v(flowQ) * 0.35;
    // +tFlow 出现在 y 上就是重力：整个采样场往下滑，读作沿皮肤往下淌；
    // 它绝不进 x/z —— 细流沿自己的河道走，不会一边流一边横移。
    vec3 runBase = vec3(wp.x + wobX, wp.y * 0.30 + tFlow, wp.z + wobZ) * filFreq;
    // runA/runB：同一条河道的两个尺度。用 noise3v 一次拿两个通道，
    // 第二路把 y 再压缩 2.17 倍（长波+短波叠加），保持原有"粗细相间"的观感。
    vec3 runN = noise3v(vec3(runBase.x, runBase.y * 2.17, runBase.z) * 1.4
                        + vec3(warpFlow.x, 0.0, warpFlow.z) * 1.6 + seedPhase * 0.6);
    float run = (runN.x * 0.5 + 0.5) * 0.70 + (runN.y * 0.5 + 0.5) * 0.30;
    // 等值线刻意避开 0.5：单八度噪声在格点上恰为 0，0.5 等值线会把格点串成一张网
    float runT = mix(0.62, 0.56, wetVisc);
    float runW = mix(0.040, 0.100, wetVisc) * clamp(wetRill, 0.5, 2.0);
    // 分段：有的一段粗、有的一段细。用 runN.z（第三个独立通道）承担。
    float segF = smoothstep(0.20, 0.62, runN.z * 0.5 + 0.5);
    // 「一条细流有多宽」必须是个**世界宽度**：等值线的带宽 = 宽度 ÷ |梯度|。
    // fwidth(run) 就是 |梯度| 在一个像素里的读数（场单位/像素），所以
    //   runField = (世界宽度) × (场梯度每世界单位) = (runW/pxWorld) × fwidth(run)
    // 这个乘积与 pxWorld 无关 —— 拉远拉近，细流在屏幕上粗细不变。
    // 之前我把它换成了「解析梯度」反而丢掉了 pxWorld，带宽直接饱和到上限，
    // 结果整片皮肤被刷成亮的（横纹台阶就是这么来的）。
    float runPx = max(runW / pxWorld, 1.0);
    float gradPerPx = fwidth(run);           // 场单位 / 像素
    float runField = clamp(runPx * gradPerPx, 1e-5, 0.30);
    runField *= mix(0.15, 1.7, segF);        // 分段：有的一段粗、有的一段细
    filMask = (1.0 - smoothstep(runField * 0.5, runField, abs(run - runT)))
              * wetVisc * clump * clamp(wetRill, 0.0, 2.0);
    filW = 2.0 * runW;
  }

#endif // V_RILL
  float webMask = 0.0;
#ifdef V_WEB
  // ── 【v2.0.25 接入】网状粘丝 uWeb：相邻液岛之间的拉丝 ──
  // 稠液拉起来会成丝。做法是在液岛之间的**间隙**里加一层细网：
  // 用一张高频场的等值线，只在「有湿膜但没有液岛」的地方显现。
  // 这样网丝永远长在液岛之间，不会飘到干皮肤上。
  //
  // 【v2.0.26 性能优化】webA/webB 两次 noise3 → 一次 noise3v 两通道。
  if (uWeb > 0.001) {
    vec3 webQ = wp * mix(2.6, 4.2, wetVisc) + seedPhase * 2.1;
    // 三维场的等值线在表面切出来就是一张网
    vec3 webN = noise3v(webQ);
    vec3 webN2 = noise3v(webQ * 2.3 + vec3(3.7, 1.3, 8.9));
    float webF = (webN.x * 0.5 + 0.5) * 0.68 + (webN2.y * 0.5 + 0.5) * 0.32;
    float webW = 0.020 * clamp(pxWorld * 40.0, 0.6, 2.4);
    // 只在液岛的"外围环带"上显形：液岛边缘内 0.25、外 0.35 这一段
    float ring = smoothstep(0.0, 0.55, massMask) * (1.0 - smoothstep(0.55, 1.0, massMask));
    webMask = (1.0 - smoothstep(webW * 0.5, webW, abs(webF - 0.5)))
            * ring * uWeb * wetBase * 1.4;
  }

#endif // V_WEB
  float dropMask = clamp(massMask + filMask + webMask, 0.0, 1.0) * wetBase;

  float foamMask = 0.0;
#ifdef V_FOAM
  // ── 【v2.0.25 接入】泡沫 uFoam：液岛边缘的细密气泡 ──
  // 稠液搅拌/流淌会带起细小气泡。用极高频场在液岛边缘打一层细碎亮点。
  // 频率必须对像素足迹取上限，否则远处会变成一片噪声砂。
  //
  // 【v2.0.26 性能优化】foamA/foamB 两次 noise3 → 一次 noise3v 两通道。
  if (uFoam > 0.001) {
    float foamFreq = min(mix(9.0, 6.0, wetVisc), 1.0 / (pxWorld * 3.0));
    vec3 foamN = noise3v(wp * foamFreq + seedPhase * 4.3);
    vec3 foamN2 = noise3v(wp * foamFreq * 2.7 + vec3(2.1, 7.3, 4.9));
    float foamF = (foamN.x * 0.5 + 0.5) * 0.60 + (foamN2.y * 0.5 + 0.5) * 0.40;
    float edge = smoothstep(0.30, 0.85, massMask);
    foamMask = smoothstep(0.62, 0.92, foamF) * edge * uFoam * wetBase * 0.55;
  }

#endif // V_FOAM
  float bubbleMask = 0.0;
#ifdef V_BUBBLE
  // ── 【v2.0.26】内部气泡 uBubble ──
  // 与 uFoam 的区别：uFoam 亮在**边缘**（表面的碎泡），uBubble 亮在**内部**
  // （悬浮在液层里的气泡，透光后在中心形成亮圆）。
  // 做法：把同一片高频噪声「反相」—— 取低值区而不是高值区，
  // 再乘 massCap^2（中心的液最厚、气泡最清晰），只在液岛实心处显现。
  if (uBubble > 0.001) {
    // 气泡的**个体尺寸**由像素足迹决定（不能用固定世界频率，
    // 否则远处的气泡小到 1 个像素，直接消失/闪）。
    float bubFreq = 1.0 / max(pxWorld * 5.0, 1e-5);
    vec3 bubN = noise3v(wp * bubFreq + seedPhase * 7.7);
    // ⚠️【实测踩坑 2 / 3 / 4】阈值必须按**实测分布**定，不能凭直觉。
    //   坑 2：noise3v 的 x 通道带 2.71 放大常数 → 不归一则 abs 恒大于阈值。
    //   坑 3：写 smoothstep(0.55, 0.92, abs(bubC)) 全黑 —— 实测 abs 的
    //         p99 才 0.349、max 0.486，0.55 以上一个样本都没有。
    //   坑 4：改成 (0.20, 0.36) 后仍然看不清。把三个乘子**分通道可视化**才定位到：
    //         液岛因子 G 均值 0.95、厚度因子 B 均值 0.43，都够；
    //         但气泡因子 R 均值只有 0.041 —— R 是瓶颈，三者同时达标仅 2.85% 像素。
    //   最终：阈值下移到实测 p50~p95 段 (0.10~0.26)，覆盖约 40% 液岛面积，
    //   再靠频率控制单个气泡的尺寸 —— 这才是"散布若干气泡"的正确构造方式。
    //   坑 5（真凶）：最后把 bubbleMask 的四个乘子逐一实测，才发现是**厚度因子**
    //         卡死了可见度 —— massCap² 的实测 p50 仅 **0.176**（p90 才 0.78）。
    //         即液岛有一半面积的厚度因子不到 0.18，气泡噪声再亮也被压到 0.02 量级。
    //         原写 massCap² 是想「只在最厚处显气泡」，但 massCap 本身已经是
    //         「1 - t³「 的弯液面剖面，平方等于二次惩罚，把中薄液区直接判死。
    //         改为 mix(massCap, massCap², 0.25)：保留「厚处更清晰」的倾向，
    //         但不再把中薄区清零 —— 气泡本来在薄液层里也该看得见。
    float bubC = abs(bubN.x / 2.71);
    float bubF = smoothstep(0.10, 0.26, bubC);
    float bubThick = mix(massCap, massCap * massCap, 0.25);
    bubbleMask = bubF * smoothstep(0.45, 0.95, massMask)
               * bubThick * uBubble * wetBase;
  }
#endif // V_BUBBLE

  // ── 薄层铺展：把已有液岛擀平（不新增格子）──
  float sheetScale = mix(1.0, 1.55, clamp(uSheet, 0.0, 1.0));
  float surfaceContact = clamp(uContact, 0.5, 2.0);
  // 表面张力：>1 更圆更凸，<1 更平贴
  float contactH = mix(0.70, 1.30, (surfaceContact - 0.5) / 1.5);

  // 高度用世界单位，所以凸起强度是真实坡度，拉远也不会塌平。
  // 【v2.0.26】uThickness 是高度场的整体倍率：>1 液层更厚、凸起更明显；
  // <1 更薄更贴皮肤（像一层水膜而不是一坨胶）。
  float dropH = (massCap * massRW * 0.42 * sheetScale * contactH + filMask * filW * 0.30)
              * max(uThickness, 0.0);

  // 平滑法线（后续多处共用，且要与 kou/shetou 等零件口径一致）
  vec3 n_ref = normalize(vNormalW);

  // ── 液层法线：从高度场反推真实世界空间坡度 ──
  //
  // ⚠️ 【v2.0.25 修复「胸口一闪一闪」】
  //   旧写法：coatN = normalize(vNormalW - vec3(dFdx(dropH), dFdy(dropH), 0.0) * 40.0)
  //
  //   坐标系混用 —— dFdx/dFdy(dropH) 是高度场沿**屏幕 x/y** 的导数，却被当成
  //   **世界 x/y** 方向的坡度，直接从世界空间法线里减掉。相机一转、模型一动，
  //   「屏幕 x」对应的世界方向就完全变样，这个法线每帧都在乱跳。
  //
  //   后果被下面那行高次幂放大到肉眼可见：
  //     coatSpec = pow(ndh, mix(220, 26, visc) / gloss)
  //   ndh 只要抖 0.01，pow(·,220) 就能从 0.1 跳到 0.9。法线一抖，高光整片闪一下
  //   —— 胸口是全身最平最宽、高光最强的面，所以那里最明显。你截不到屏，正因为
  //   它是**逐帧随机抖动**而不是静态瑕疵。
  //
  //   正确做法：分别在屏幕 x/y 方向上取「世界位置」与「高度」的导数，两者相除
  //   得到**世界空间里的真实坡度**（dH/dWorld），再沿对应切向合成法线。
  //   这样相机怎么转、模型怎么动，算出的世界坡度都一致，高光就稳了。
  //
  //   另一个稳定性来源：给法线加一个**上界混合**（见下），使高光在极端掠射角
  //   下也不会因为 pow 的敏感性而跳变。
  float dhx = dFdx(dropH);
  float dhy = dFdy(dropH);
  vec3  dpdxW = dFdx(vPosW);
  vec3  dpdyW = dFdy(vPosW);
  float lenX  = max(length(dpdxW), 1e-6);
  float lenY  = max(length(dpdyW), 1e-6);
  // 世界空间坡度向量：量纲 = 高度 / 世界长度
  vec3 slopeW = (dpdxW / lenX) * (dhx / lenX)
              + (dpdyW / lenY) * (dhy / lenY);
  // 去掉法线方向分量（坡度只该在切平面里）
  slopeW -= n_ref * dot(n_ref, slopeW);
  // 系数从 40.0 降到 6.0：旧值是「屏幕单位」时代的量级，换世界单位后 6.0
  // 已能得到同样明显的凸起观感，且不再抖动。
  vec3 coatNraw = normalize(n_ref - slopeW * mix(0.85, 1.35, wetVisc) * 6.0);
  // 再和基础法线做一次小比例混合：把极端梯度的影响压住。
  // 这是「高光稳」的第二道保险 —— 即便某帧导数尖了一下，最多只影响 35%。
  vec3 coatN = normalize(mix(n_ref, coatNraw, 0.90));

  // ── 【v2.0.26】表面颗粒感 uGrain ──
  // 强度型。液面干涸/结晶/混入杂质时会有细砂质感。做法是在液层法线上
  // 叠一层**极高频**的微扰 —— 只扰动法线、不扰动高度，所以不会改变斑块轮廓。
  //
  // ⚠️ 【实测踩坑】颗粒感**不能**用固定的世界频率。
  //   第一版写的是 grainFreq = min(26.0, 1/(pxWorld*1.8))，min 取到 26：
  //   半径 1 的球在 480px 上，一个噪声格只有 ~1.5px —— **像素比噪声格还大**，
  //   高频被完全混叠掉，采到的就是噪声的平均值（≈0）。量化出来 diff 只有 3/255。
  //   正确做法：频率**直接由像素足迹决定**，让一个噪声格在屏幕上稳定占 2~3px。
  //   这样拉远拉近颗粒粗细都不变，也不会混叠。
  //
  // 颜色层与法线层用同一张噪声（只取不同通道），保证颗粒的位置对齐 ——
  // 否则会出现"亮斑和凹坑是两套独立噪声"，看着像脏而不是像颗粒。
  vec3 coatNg = coatN;
  float grainShade = 0.0;
#ifdef V_GRAIN

  if (uGrain > 0.001) {
    float grainFreq = 1.0 / max(pxWorld * 2.6, 1e-5);
    vec3 grainN = noise3v(wp * grainFreq + seedPhase * 9.3);
    // 归一化到满量程（通道放大 + 实测分布拉伸，见 NOISE_SPAN 说明）
    vec3 grainC = grainN / vec3(2.71, 3.17, 4.13) / NOISE_SPAN;
    // 只取切平面内的分量，避免把法线整体推向某个方向
    vec3 grainTan = grainC - n_ref * dot(n_ref, grainC);
    coatNg = normalize(coatN + grainTan * clamp(uGrain, 0.0, 2.0) * 0.30);
    // 颜色层：z 通道（与上面切向用的 x/y 独立）→ 细密明暗
    grainShade = grainC.z * clamp(uGrain, 0.0, 2.0) * 0.5;
  }
#endif // V_GRAIN

  // ── 湿区变暗：在珠与珠**之间**的皮肤上 ──
  // 液膜让光进到皮肤里再从别处散掉，湿皮肤读起来更暗。珠子本身要排除在外。
  // 力度刻意温和：这块乘在已经打光后的颜色上，和 toon 阴影带叠起来容易糊成近黑。
  float skinWet = clamp(wetBase - dropMask, 0.0, 1.0);
  float wetDarken = mix(1.0, 0.86, smoothstep(0.05, 0.65, skinWet));

  vec3 coatNfinal = coatNg;
#ifdef V_DRIP
  // ── 【v2.0.25 接入】滴落 uDrip：把液岛沿重力方向拉长 ──
  // 稠液挂在皮肤上会往下坠。这里用**世界向上的 y 分量**给它一个非对称坡度：
  // 液岛下缘更厚、上缘更薄，读起来就是"正在往下淌"。
  //
  // 关键：必须用**世界坐标**判方向（模型可能被旋转），并且只在部分液岛上生效
  // （低频场选）—— 全身一起坠会像整块皮肤在倾斜变形，而不是液体在流。
  if (uDrip > 0.001) {
    // 【v2.0.26 性能优化】dripSel 复用 dampN.z（第三个此前闲置的通道）——
    // 它本来就是低频、逐像素平滑的场，且与 damp 用的 x/y 独立，直接省一次采样。
    float dripSel = dampN.z * 0.5 + 0.5;
    float dripAmt = smoothstep(0.38, 0.82, dripSel) * uDrip;
    // 世界 y 方向的向下坡度：法线在 y 上偏移，视觉就是液面朝下鼓出
    float gravBias = clamp(-n_ref.y, -1.0, 1.0);
    coatNfinal = normalize(coatNfinal - vec3(0.0, 1.0, 0.0)
                * (0.55 * dripAmt * (0.6 + 0.4 * gravBias)));
  }
#endif // V_DRIP

  // ── 视角与光照 ──
  vec3 v = normalize(uEye - vPosW);
  vec3 n = n_ref;
  float ndv = max(dot(coatNfinal, v), 0.0);
  vec3 l = normalize(uLightDir);
  vec3 h = normalize(l + v);
  float ndh = max(dot(coatNfinal, h), 0.0);
  float amb = dot(uAmb, vec3(0.3333));
  float sun = max(dot(n, l), 0.0) * 0.7 + 0.30;   // 主光 + 柔和补光

  // ── 乳白胶体：越稠越接近象牙白的半透稠实 ──
  float viscousProfile = smoothstep(0.22, 0.86, wetVisc);
  // 象牙白/米白：带一点温暖乳黄，不是纯白 —— 才像稠液而不是牛奶/白漆。
  vec3 milk = mix(vec3(0.96, 0.925, 0.86), vec3(0.975, 0.945, 0.885), viscousProfile);
  // 【v2.0.26】uTint 色温：1.0 中性 → 0 偏冷蓝白 → 2 偏暖象牙黄。
  // 与 uMilk（乳白"浓度"）正交：tint 只改"色调"，不改"多白"。
  //
  // 【实测修正】只改 milk 向量是**不够的**—— 实验室量化显示 diff 仅 1/255。
  // 原因：milk 只喂给 col 里的乳白散射项，而最终色主要由 base / islandTint 决定。
  // 正确做法是让 tint 同时作用在三处：milik 向量、合成底色 base、液岛色 islandTint。
  // 用同一个 tintRGB 乘子，保证"整体偏暖/偏冷"而不是局部偏色。
  float tintW = clamp(uTint, 0.0, 2.0) - 1.0;
  vec3 tintRGB = vec3(1.0, 1.0, 1.0);
  if (abs(tintW) > 0.001) {
    // 【实测修正】幅度从 0.085/0.012/0.115 提到 0.22/0.03/0.30：
    // 原值下 R-B 只动 0.57（肉眼几乎不可辨），现在才有明确的"暖/冷"读感。
    tintRGB = clamp(vec3(1.0 + tintW * 0.22, 1.0 + tintW * 0.03, 1.0 - tintW * 0.30), 0.0, 1.6);
    milk = clamp(milk * tintRGB, 0.0, 1.0);
  }
  vec3 iride2Add = vec3(0.0);
#ifdef V_IRIDESCE2
  // 【v2.0.26】第二层油膜 uIridesce2：在主彩虹相位上再叠一层偏移彩虹，
  // 用视角与液面高度的组合当相位 —— 读起来是"薄膜有两层、互相干涉"。
  // 【壳层专属】材质层无法做角度相关的彩虹（见 fluid-layers.ts 的说明）。
  if (uIridesce2 > 0.001) {
    float phase2 = ndv * 6.5 + dropH * 22.0 + uTime * 0.25;
    iride2Add = vec3(sin(phase2), sin(phase2 + 2.094), sin(phase2 + 4.188))
              * 0.5 + 0.5;
    // 【实测修正】原幅度 0.16 时 diff 仅 5/255（灰度下尤其看不出）。
    // 提到 0.34 —— 油膜彩虹本来就是"彩色偏移"，幅度小家子气就白加了。
    iride2Add = (iride2Add - 0.5) * uIridesce2 * 0.34;
  }
#endif // V_IRIDESCE2
  // 粘稠度定「多乳白」，不定「是否乳白」；clump 让厚池更奶白更不透。
  float milkAmt = mix(0.50, 1.0, wetVisc) * dropMask * uMilk
                * mix(1.0, 1.38, clump * wetVisc);

  vec3 col = vec3(0.0);
  // ── 【v2.0.26 架构级重构】把 col 拆成两个累加器 ──
  //
  // 背景（探针实测）：原来只用一个 「col「 累加器，13 个加法项全往里倒，
  // 液岛内的实测分布是 mean 0.917 / **p50 1.000** —— 一半以上像素早就饱和。
  // 后果是 bubble / foam / caustic / sheen / iridesce2 / grain 这些后加的
  // **加法型**细节全部撞在饱和墙上：bubble=2.0 与 0.0 的最终图只差 5 个像素。
  //
  // 拆法（按物理属性分，不是按参数分）：
  //   · 「spec「 —— 高光/菲涅尔/泛光。**本来就是窄而亮的瓣**，允许它自己爆掉，
  //                但不许它吃掉整个像素的余量。它叠加时走"加在已有亮部之上"，
  //                饱和是合理的（真实世界里水面高光也是纯白）。
  //   · 「col「  —— 漫散射/次表面/透光/绒面/焦散/气泡。这是**有物理上限**的量
  //                （能量守恒：散射出去的光不可能超过入射光），所以它天然
  //                应该被规范化到一个 [0,1] 的"漫散射预算"里。
  //
  // 这样拆分后，气泡这类细节加在 「col「 上就不会被高光顶掉；
  // 而高光该亮还是亮 —— 两边互不挤占。
  vec3 spec = vec3(0.0);

  // ── 膜高光 ──
  // 菲涅尔算在 N·H 上（高光瓣真正待的地方）。
  // 乘数从 mix(5,9) 收到 mix(1.2,2.2)：那个量级是预乘时代的产物，
  // 非预乘后 5~9 倍直接把整层打爆成纯白。
  // 高光只落在液岛上（dropMask），不落在液岛之间的湿皮肤上 —— 湿皮肤是"发暗"的。
  float specF = 0.04 + 0.96 * pow(1.0 - ndh, 5.0);
  float coatSpec = pow(ndh, mix(220.0, 26.0, wetVisc) / max(wetGloss, 0.05));
  float animeSpec = pow(ndh, mix(512.0, 120.0, wetVisc) / max(wetGloss, 0.05))
                  * clamp(wetGloss * 1.2, 0.0, 3.0);
  // 【v2.0.26】uContrast 也收放高光的对比：>1 时液岛高光更"跳"，
  // 与斑块边缘的硬化保持一致（否则边缘硬了但高光还是糊的，观感会分裂）。
  float specContrast = mix(0.80, 1.35, clamp(uContrast * 0.5, 0.0, 1.0));
  spec += coatSpec * specF * sun * dropMask * mix(1.2, 2.2, wetVisc) * specContrast;
  spec += animeSpec * dropMask * sun * (0.6 + 0.4 * wetBase) * 0.9 * specContrast;

  // 掠射反光：让皮肤从远处看就是湿的。
  // 力度收着给 —— 球体边缘的掠射角会让这一项冲到接近 1，画出来皮肤轮廓挂一圈白环。
  // 而且它乘的是 wetBase（覆盖区里到处为 1），给大了就是整片白，所以系数很保守。
  float rimF = 0.04 + 0.30 * pow(1.0 - ndv, 4.0);
  // 【v2.0.26】rim 归入 col（它是宽域的"整体发亮"，不是窄高的光瓣）——
  // 归到 spec 会让液岛轮廓一圈饱和，反而盖住气泡。
  col += rimF * (sun + amb) * wetBase * dropMask * 0.75;

  // ── 【v2.0.26】柔光绒面 uSheen ──
  // 强度型（0.5 中性）。与高光的区别：高光是**方向性**的（跟着 light/half 向量），
  // 绒光是**各向同性**的（只看 1-ndv），所以它在整个液面均匀铺一层柔和的亮，
  // 不会随视角扫出光斑。稠液表面那层"油润的哑光"就靠它。
  //
  // 【实测修正】原系数 0.34 时 diff 仅 2/255（视觉上等于没有）。
  // 提到 1.05 后仍偏弱 → 再抬到 1.6，并且把作用面从"只在液岛"扩展到
  // "液岛 + 液岛之间的薄膜"：真实的绒面感主要就在薄液膜上最明显，
  // 液岛中心本来就被乳白散射占满了。
  float sheenK = clamp(uSheen, 0.0, 2.0);
  col += (pow(1.0 - ndv, 3.0) * 0.5 + 0.06) * sheenK
       * (sun * 0.55 + amb * 0.85) * (dropMask * 0.85 + wetBase * 0.55) * 1.6;

#ifdef V_CAUSTIC
  // ── 【v2.0.26】液下焦散亮纹 uCaustic ──
  // 强度型。【壳层专属】光穿过液层在皮肤上汇聚成亮纹 —— 用一张低频场
  // 沿时间缓慢漂移，再叠到高光上。只加在液岛内部（dropMask）且在薄处更强，
  // 因为厚处光被吸收掉了。
  if (uCaustic > 0.001) {
    float cauF = min(mix(3.4, 2.2, wetVisc), 1.0 / (pxWorld * 5.0));
    vec3 cauN = noise3v(wp * cauF + vec3(tFlow * 0.28, tFlow * 0.12, tFlow * 0.20));
    // 归一化：去掉通道放大常数后，|噪声| 落在 0~0.49（见 NOISE_SPAN 实测说明）。
    // 这里不用它取"中间段"（那需要满量程），而是直接用实测范围定窄带：
    // 实测中位数 0.067 → 亮纹中心取在 0.01 附近，带宽用 p50~p90 这一段，
    // 得到的是一条条有间隔的亮纹，而不是整片发亮。
    float cauA = abs(cauN.x / 2.71 - 0.010);
    float cauBand = 1.0 - smoothstep(0.055, 0.16, cauA);
    float thinK = 1.0 - clamp(massCap, 0.0, 1.0) * 0.55;   // 薄处更强
    col += milk * cauBand * thinK * clamp(uCaustic, 0.0, 2.0)
         * dropMask * (sun * 0.62 + amb * 0.50) * 1.15;
  }

#endif // V_CAUSTIC
  // 珠内乳白散射（Blender 的 Subsurface 近似）：按珠子比例加回暖白
  col += milk * milkAmt * (sun * 0.62 + amb * 0.75);
  // 内部次表面：厚池更奶浊，珠缘更透亮、中心更实白
  vec3 sssIn = milk * clump * smoothstep(0.15, 0.75, wetVisc);
  col += sssIn * milkAmt * pow(1.0 - ndv, 1.6) * (amb * 0.55 + sun * 0.35) * 0.72;

  // 半透：珠体在薄处发光，最薄处是边缘 —— 这条就是「不是不透明」的卖点
  float thin = pow(1.0 - ndv, 2.0);
  col += milk * thin * milkAmt * (sun + amb) * 0.75;

  // 背光透过珠体
  // 【v2.0.26】强度由 uBacklight 独立控制（1.0 中性）—— 逆光下想让液层
  // "透亮起来"只需要抬这一项，不必动乳白度（那会连带改不透明度）。
  float backLit = max(-dot(coatNfinal, l), 0.0);
  col += milk * backLit * milkAmt * 0.9 * max(uBacklight, 0.0);

  // ── 【v2.0.25 接入】泡沫 uFoam 的视觉：细碎亮斑 ──
  col += milk * foamMask * (sun + amb) * 0.85;

#ifdef V_BUBBLE
  // ── 【v2.0.26】内部气泡 uBubble 的视觉：液层内部的透亮小圆 ──
  // 与 uFoam 的区别：uFoam 亮在**边缘**（表面的碎泡），uBubble 亮在**内部**
  // （悬浮在液层里的气泡，透光后在中心形成亮圆）。
  //
  // 【五轮调参的血泪记录，全部是"看不见效果"】
  //   坑 1-4：噪声阈值/频率/作用面（见上方 bubbleMask 的计算处注释），
  //          探针实测 bubbleMask 本身完全正常（液岛内 frac>0.05 ≈ 21%）。
  //   坑 5：把 bubbleMask 的乘子逐一实测，发现厚度因子 massCap² 的 p50 仅 0.18
  //        —— 已改为 mix(massCap, massCap², 0.25) 放宽。
  //   坑 6（**真正的根因**）：用探针把 「col「（累加器）单独输出，实测液岛内
  //        **mean 0.917 / p50 1.000** —— col 在液岛内部早就被前面十几项乳白
  //        散射顶到 1.0 饱和了。bubble 加进去 0.14 的平均贡献，落到
  //        「outCol「 上只剩 0.0003，因为**根本没有余量**。
  //
  //        这个坑不只见于 bubble：foam / caustic / sheen / iridesce2 / grain
  //        这些**加法型**细节层全都在同一个饱和区里被吃掉。所以修法不是继续
  //        调 bubble 的系数（那只会让它更早撞墙），而是**重构累加器的组织方式**
  //        （见上方把 col 拆成 spec + col 的说明，以及下方 col 的预算归一化）。
  col += milk * bubbleMask * (sun * 0.75 + amb) * 1.9;
  // 气泡中心额外给一点纯白（模拟气-液界面的全反射），让"一个一个"更清晰
  col += vec3(1.0) * bubbleMask * bubbleMask * wetBase * 0.55;
#endif // V_BUBBLE

  // ── 合成 ──
  // 液层自身颜色：偏乳白微暖（象牙白），并与"湿区变暗"相乘。
  // 非预乘下这个色就是最终叠加色 —— 要够白才读得出"乳白斑块"，
  // 但也不能纯白（否则在浅色皮肤上就没边界了）。
  //
  // 【v2.0.25 加浓的教训】第一次直接把 base 0.90→0.965、alpha 上限 0.90→0.94，
  // 结果整层糊成一片纯白、斑块消失（shader 实验室实测截图确认）。
  // 原因：base 提亮 + alpha 提高会**同时**压缩"液岛/间隙"的对比。
  // 正确做法是**只提 alpha、不提 base** —— 让液层更厚实（更不透）但保留色差。
  // 现在 base 保持 0.92（比 0.90 略提、几乎不动），浓度全靠 alpha 拉。
  vec3 base = vec3(0.920, 0.898, 0.862) * wetDarken * tintRGB;
  // 液岛额外提亮：岛内亮、膜外暗，对比才出得来。
  vec3 islandTint = mix(vec3(1.0), milk, 0.35);
  //
  // ── 【v2.0.26 架构级修正】col 的预算归一化（为什么必须做）──
  //
  // 问题（探针实测）：原来的单一 「col「 累加器在液岛内部的分布是
  //     mean 0.917 / **p50 1.000**
  // —— 一半以上像素在**加法层全部加完之前**就已经越过 1.0。
  // 后果：bubble / foam / caustic / sheen / iridesce2 / grain 这些后加的
  // 加法型细节全部撞在饱和墙上，无论系数怎么调，最终色纹丝不动
  // （实测 bubble=2.0 与 0.0 的最终图只差 5 个像素，max 10/255）。
  //
  // 修法分两步，缺一不可：
  //   ① 结构上把高光拆出去（见顶部 「vec3 spec「 的说明）——
  //      高光本来就是窄而亮的瓣，让它自己饱和是合理的，但不该占用漫散射的余量。
  //   ② 数值上给 「col「 一个**显式预算**：漫散射是能量守恒量，物理上不可能
  //      超过入射光，所以把它规范化到 [0, BUDGET] 是本来就应该做的事。
  //      用 「x / (1 + x/B)「 而不是 min(x, B)：min 会把超出的一整段压成一个点
  //      （信息全丢，细节层直接消失）；这个分式在 x→∞ 时**单调收敛到 B**
  //      但**处处保留梯度** —— 气泡的亮圆就是靠这段梯度活下来的。
  //
  // BUDGET 取 1.05 的道理：col 正常量级在 0.6~0.9（液岛典型漫散射），
  // 落到 0.6/(1+0.6/1.05) ≈ 0.39 ~ 0.9/(1+0.857) ≈ 0.48 —— 大约压到一半。
  // 压缩掉的亮度由 alpha 的提亮补回来（液层整体更实、更不透明），
  // 观感上不是"变暗"，而是"变成一块有内部结构的乳白固体"—— 正是想要的效果。
  vec3 colC = col / (1.0 + col / 1.05);
  vec3 outCol = base * (0.34 + 0.26 * sun) + colC
              + islandTint * dropMask * 0.24 + spec;
  // 【v2.0.26】颗粒感的颜色层：只作用在液岛上，且是"围绕原色的微小扰动"，
  // 所以既不会把液岛打亮也不会打暗，只让它读起来不再是光滑的塑料面。
  outCol += vec3(grainShade) * 0.14 * dropMask;
  // 【v2.0.26】第二层油膜叠加到最终色上（乘 dropMask，只作用在液岛上）
  outCol += iride2Add * dropMask;

  // ── 【v2.0.25 接入】温度泛红 uFlush：湿区皮肤透出暖红 ──
  // 运动/发热时皮肤会泛红。只在**湿区**加（干皮肤保持原样），
  // 而且只加在液岛之间的薄膜上 —— 液岛本身是乳白的不该被染红。
  if (uFlush > 0.001) {
    float flushMask = clamp(wetBase - dropMask * 0.6, 0.0, 1.0);
    vec3 flushCol = vec3(1.0, 0.42, 0.36);
    outCol = mix(outCol, outCol * flushCol * 1.35, flushMask * uFlush * 0.55);
  }

  // 不透明度：**液岛为主，湿膜为辅**。
  //
  // 这是「一片一片」的成败所在：早期版本让整个湿区（wetBase）都盖上一层灰，
  // 结果斑块和背景对比不够，看起来像"整片皮肤刷了层白漆"而不是"一片片糊上去"。
  // 现在液岛（dropMask）拿绝大部分不透明度，湿膜只给很轻的一层。
  //
  // 【v2.0.25 加浓】只提 alpha，不提 base（见合成处的教训）。
  // 系数 0.42+0.46 → 0.50+0.44，湿膜 0.16 → 0.20，上限 0.90 → 0.92。
  // 这都是"厚一点"的温和增量，不会再糊成一片。
  // 注意不要直接拉满 1.0 —— 完全盖住就变成"白色贴纸"，失去液体感。
  //
  // 非预乘输出（配合 ALPHA_COMBINE），alpha 就是真实透明度。
  //
  // 【v2.0.26】uOpacity 是这里的**总倍率**（1.0 中性）：
  //   >1 → 更实、更不透（逼近"厚涂"）；<1 → 更透（皮肤透出来更多）。
  //   上限从硬编码 0.92 改成 0.92*opacity 后再夹到 0.97 —— 保留"永远不会
  //   100% 盖死"这条底线（那样就变成白色贴纸了），但允许用户推到很高的实度。
  float thickBoost = mix(1.0, 1.08, wetVisc);   // 越稠越不透明
  float opacityK = clamp(uOpacity, 0.0, 2.0);
  float islandA = clamp(dropMask * (0.50 + 0.44 * uMilk) * thickBoost * opacityK, 0.0, 1.0);
  float filmA = clamp((wetBase - dropMask) * 0.20 * uMilk * opacityK, 0.0, 1.0);
  float alpha = clamp(islandA * 0.95 + filmA, 0.0, 1.0);
  // 上限随 opacity 松到 0.97（绝对上限），保证任何档位都留一丝皮肤
  alpha = min(alpha, mix(0.92, 0.97, clamp((opacityK - 1.0) * 0.5, 0.0, 1.0)));

  if (alpha < 0.004) discard;

  // 输出**非预乘**颜色：材质侧 alphaMode = ALPHA_COMBINE（2），
  // 混合式是 src*srcAlpha + dst*(1-srcAlpha)。
  gl_FragColor = vec4(outCol, alpha);
}
`,vl=!1;function yl(){vl||=(r.ShadersStore.fluidShellVertexShader=gl,r.ShadersStore.fluidShellFragmentShader=_l,!0)}function bl(e,t,n,r,i,a){let o=e=>Math.max(0,Math.min(1,e)),s=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,c=(e,t)=>Math.max(0,Math.min(2,s(e,t)));return{amount:o(t),visc:o(n),milk:pl(e),bead:Math.max(0,e.fluidBead??1),gloss:Math.max(0,(e.fluidGloss??0)/100),rill:Math.max(0,e.fluidRill??0),sheet:o(e.fluidSheet??0),contact:Math.max(.5,Math.min(2,e.fluidContact??1)),seed:r,lightDir:i,amb:a,drip:o(e.fluidDrip??0),web:o(e.fluidWeb??0),bridge:o(e.fluidBridge??0),stiff:o(e.fluidStiff??0),foam:o(e.fluidFoam??0),flush:o(e.fluidFlush??0),opacity:c(e.fluidOpacity,1),tint:c(e.fluidTint,1),contrast:c(e.fluidContrast,1),patchSize:c(e.fluidPatchSize,1),patchEdge:c(e.fluidPatchEdge,1),fineBead:c(e.fluidFineBead,1),stretch:c(e.fluidStretch,1),gap:c(e.fluidGap,0),slowFlow:c(e.fluidSlowFlow,1),wave:c(e.fluidWave,1),shear:c(e.fluidShear,0),pulse:c(e.fluidPulse,0),thickness:c(e.fluidThickness,1),grain:c(e.fluidGrain,0),sheen:c(e.fluidSheen,.5),caustic:c(e.fluidCaustic,0),bubble:c(e.fluidBubble,0),backlight:c(e.fluidBacklight,1),iridesce2:c(e.fluidIridesce2,0),seedScale:Math.max(.05,Math.min(4,s(e.fluidSeedScale,1)))}}var xl=class{scene;entries=[];lastSig=``;_on=!1;_time=0;constructor(e){this.scene=e,yl()}get on(){return this._on&&this.entries.length>0}get shellCount(){return this.entries.length}build(e){let t=e.map(e=>e.uniqueId).join(`,`);if(!(t===this.lastSig&&this.entries.length>0)){this.dispose(),this.lastSig=t;for(let t of e)try{if((t.getTotalVertices?t.getTotalVertices():0)<=0){L.warn(`[FLUID] 壳层跳过空网格 "`+t.name+`"（verts=0，非真实皮肤几何）`);continue}let e=t.clone(t.name+`__fluidShell`,null,!0);if(!e)continue;e._isFluidShell=!0,t.skeleton&&(e.skeleton=t.skeleton),e.isPickable=!1,e.doNotSyncBoundingInfo=!0,e.infiniteDistance=!1,e.renderOutline=!1,e.receiveShadows=!1,e.alwaysSelectAsActiveMesh=!0,e._mmdMeshPhantomProperty=!1,e.alphaIndex=80;let n=this.makeMaterial(t,t.name+`__fluidShellMat`);if(!n){try{e.dispose(!1,!1)}catch{}continue}e.material=n,e.setEnabled(!1),this.entries.push({src:t,shell:e,mat:n})}catch{}}}makeMaterial(e,t){try{let n=new ee(t,this.scene,hl,{attributes:[`position`,`normal`,`matricesIndices`,`matricesWeights`],uniforms:`world.viewProjection.uAmount.uVisc.uMilk.uBead.uGloss.uRill.uSheet.uContact.uSeed.uTime.uLightDir.uAmb.uEye.uDrip.uWeb.uBridge.uStiff.uFoam.uFlush.uOpacity.uTint.uContrast.uPatchSize.uPatchEdge.uFineBead.uStretch.uGap.uSlowFlow.uWave.uShear.uPulse.uThickness.uGrain.uSheen.uCaustic.uBubble.uBacklight.uIridesce2.uSeedScale.boneSampler.boneTextureInfo`.split(`.`),samplers:[`boneSampler`],needAlphaBlending:!0,needAlphaTesting:!1}),r=e.numBoneInfluencers??(this.scene.getEngine().getCaps().maxVertexAttribs>=8?4:2);return n.defines=[`#define BONES`,`#define BONETEXTURE`,`#define NUM_BONE_INFLUENCERS `+r,`#define BonesPerMesh `+Math.max(1,r),...this.variantDefines()],n.onBindObservable.add(()=>{let t=e.skeleton,r=n._activeEffect;if(t&&r)try{let n=t.getTransformMatrixTexture(e);r.setTexture(`boneSampler`,n),r.setFloat2(`boneTextureInfo`,t._textureWidth,t._textureHeight)}catch{}}),n.alphaMode=2,n.backFaceCulling=e.material?.backFaceCulling??!0,n.disableDepthWrite=!0,n.needAlphaBlending=()=>!0,n.transparencyMode=2,n.separateCullingPass=!1,n.zOffset=-2,n}catch{return null}}apply(e){this._variantParams=e;for(let t of this.entries)this.pushParams(t.mat,e);let t=this.variantSignature(e);t!==this._variantSig&&(this._variantSig=t,this.rebuildMaterials(e))}pushParams(e,t){e.setFloat(`uAmount`,t.amount),e.setFloat(`uVisc`,t.visc),e.setFloat(`uMilk`,t.milk),e.setFloat(`uBead`,t.bead),e.setFloat(`uGloss`,t.gloss),e.setFloat(`uRill`,t.rill),e.setFloat(`uSheet`,t.sheet),e.setFloat(`uContact`,t.contact),e.setFloat(`uSeed`,t.seed),e.setFloat(`uTime`,this._time),e.setFloat(`uDrip`,t.drip),e.setFloat(`uWeb`,t.web),e.setFloat(`uBridge`,t.bridge),e.setFloat(`uStiff`,t.stiff),e.setFloat(`uFoam`,t.foam),e.setFloat(`uFlush`,t.flush),e.setFloat(`uOpacity`,t.opacity),e.setFloat(`uTint`,t.tint),e.setFloat(`uContrast`,t.contrast),e.setFloat(`uPatchSize`,t.patchSize),e.setFloat(`uPatchEdge`,t.patchEdge),e.setFloat(`uFineBead`,t.fineBead),e.setFloat(`uStretch`,t.stretch),e.setFloat(`uGap`,t.gap),e.setFloat(`uSlowFlow`,t.slowFlow),e.setFloat(`uWave`,t.wave),e.setFloat(`uShear`,t.shear),e.setFloat(`uPulse`,t.pulse),e.setFloat(`uThickness`,t.thickness),e.setFloat(`uGrain`,t.grain),e.setFloat(`uSheen`,t.sheen),e.setFloat(`uCaustic`,t.caustic),e.setFloat(`uBubble`,t.bubble),e.setFloat(`uBacklight`,t.backlight),e.setFloat(`uIridesce2`,t.iridesce2),e.setFloat(`uSeedScale`,t.seedScale),e.setVector3(`uLightDir`,t.lightDir),e.setColor3(`uAmb`,new A(t.amb,t.amb*.99,t.amb*1.02));let n=this.scene.activeCamera;e.setVector3(`uEye`,n?n.globalPosition:I.Zero())}_variantSig=``;setVariantParams(e){this._variantParams=e,this._variantSig=this.variantSignature(e)}_variantParams=null;variantDefines(){let e=this._variantParams,t=[];if(!e)return[`#define V_WEB`,`#define V_FOAM`,`#define V_BUBBLE`,`#define V_GRAIN`,`#define V_CAUSTIC`,`#define V_IRIDESCE2`,`#define V_DRIP`,`#define V_FLUSH`,`#define V_RILL`];let n=e=>e>.001;return n(e.web)&&t.push(`#define V_WEB`),n(e.foam)&&t.push(`#define V_FOAM`),n(e.bubble)&&t.push(`#define V_BUBBLE`),n(e.grain)&&t.push(`#define V_GRAIN`),n(e.caustic)&&t.push(`#define V_CAUSTIC`),n(e.iridesce2)&&t.push(`#define V_IRIDESCE2`),n(e.drip)&&t.push(`#define V_DRIP`),n(e.flush)&&t.push(`#define V_FLUSH`),n(e.rill)&&t.push(`#define V_RILL`),t}variantSignature(e){let t=e=>e>.001?`1`:`0`;return t(e.web)+t(e.foam)+t(e.bubble)+t(e.grain)+t(e.caustic)+t(e.iridesce2)+t(e.drip)+t(e.flush)+t(e.rill)}rebuildMaterials(e){for(let t of this.entries)try{let n=t.mat,r=this.makeMaterial(t.src,n.name);if(!r)continue;t.shell.material=r,t.mat=r,this.pushParams(r,e),n.dispose()}catch{}}setOn(e){this._on=e;for(let t of this.entries)t.shell.setEnabled(e)}setTime(e){this._time=e;for(let t of this.entries)t.mat.setFloat(`uTime`,e)}dispose(){for(let e of this.entries){try{e.shell.dispose(!1,!1)}catch{}try{e.mat.dispose()}catch{}}this.entries=[],this.lastSig=``}},Sl=[[`eye`,[`白目`,`目影`,`二重`,`睫`,`まつげ`,`まゆ`,`眉`,`目`,`瞳`,`眼`,`eye`,`iris`,`pupil`,`lash`,`brow`]],[`face`,[`顔`,`颜`,`顏`,`脸`,`臉`,`かお`,`face`,`舌`,`tongue`,`牙`,`牙齿`,`齿`,`歯`,`teeth`,`tooth`,`口腔`,`口内`,`mouth`,`嘴`,`唇`,`歯茎`,`gums`]],[`hair`,[`前髪`,`後髪`,`髪`,`髮`,`頭髪`,`もみあげ`,`アホ毛`,`ヘア`,`头发`,`前发`,`后发`,`长发`,`短发`,`发丝`,`刘海`,`辫`,`马尾`,`hair`,`ahoge`,`bang`]],[`cloth_smooth`,`服.衣.裙.裤.スカート.ワンピ.リボン.袖.靴.鞋.帽.飾.饰.带.绳.纱.巾.布.背球.腰花.花蕊.体操服.體操服.腿包.足袋.手套.手袋.尾巴.尾飾.披肩.后小披肩.小披肩.肩掛け.ショール.ストール.外套.风衣.斗篷.内搭.背心.吊带.围巾.胸罩.内衣.项链.手镯.徽章.眼镜.腰带.皮带.项圈.耳环.耳饰.和服.浴衣.水手服.制服.泳衣.泳装.礼服.旗袍.马甲.大衣.羽绒.棉衣.丝袜.袜裤.连衣.连裤.银饰.金饰.宝石.珍珠.水晶.钢.铁.银.金.skirt.dress.ribbon.sleeve.shoes.shirt.short.boot.hat.cloth.accessor.trigger.jacket.coat.uniform.swimsuit.hoodie.sweater.vest.apron.bloomers.underwear.panty.panties.corset.stocking.tights.leggings.sock.socks.glove.gloves.belt.necklace.earring.bracelet.armor.weapon.sword.ring.chain.badge.brooch.goggle.mask.sunglasses.cloak.robe.kimono.yukata.sailor.maid.collar.cape.shawl.poncho.sandal.slipper.scarf.tie.いふく.うわぎ.したぎ.くつした.めがね.いれもの.メイド.セーラー.エプロン.マント.スカーフ.マフラー.ネクタイ.ネックレス.イヤリング.ブレスレット.ベルト.パンツ.ブラ.パンテ.コート.ジャケ.シャツ.水着.制服.手袋.鎧.武器.しっぽ.翼.角.かんざし.ピアス.指輪.ゆびわ.ゆかた.わふく.ウエディング.ドレス.コスプレ.バッジ.メダル.メタル.てつ.はがね.gold.silver.platinum`.split(`.`)],[`metal`,[`金属`,`メタル`,`metal`,`earring`,`耳环`,`耳環`]],[`body`,`皮肤.皮膚.肌肤.肌膚.肌色.素体.素體.素肌.生肌.生身.身体.身體.全身.胴体.胴體.躯干.躯體.體肌.肉色.肤色.上半身.下半身.裸体.裸體.裸.美肌.白肌.脸.臉.顔.颜.顏.头.頭.头部.頭部.脸部.臉部.足.脚.腳.腿.腳部.足部.腿部.腕.臂.手臂.手.手指.肩.肩膀.背.背部.胸.胸部.腹.腹部.腰.腰部.臀.臀部.膝.膝盖.肘.手肘.踝.脚踝.脚跟.掌.掌心.太もも.ふくらはぎ.かかと.足首.手首.skin.body.face.head.bdy.hada.karada.hadairo.arm\\b.arms.leg\\b.legs.foot\\b.feet.hand\\b.hands.finger.fingers.shoulder.chest.waist.hip\\b.thigh.knee.elbow.ankle.neck\\b.limb.torso.head\\b.肌.はだ.はだいろ.からだ.からだいろ.素肌.生肌.生身.すはだ.かお.顔.あたま.頭.どうたい.胴.手足.うで.あし.ひざ.ひじ.かた.せなか.むね.おなか.こし.おしり.had.fce.fcp.fhp.yanbai.bai2.baise`.split(`.`)]];function Cl(e){let t=(e||``).toLowerCase();if(!t)return null;for(let[e,n]of Sl)for(let r of n)if(r.endsWith(`\\b`)){if(new RegExp(r).test(t))return e}else if(t.includes(r))return e;return null}var wl=[[`eye`,[`eye`,`eyes`,`iris`,`pupil`,`sclera`,`retina`,`cornea`,`lash`,`lashes`,`eyelash`,`brow`,`eyebrow`,`hitomi`,`目`,`眼`,`瞳`,`睫`,`眉`,`まつげ`,`まゆ`,`ひとみ`]],[`hair`,[`hair`,`bangs`,`bang`,`ahoge`,`ponytail`,`twintail`,`sidelock`,`髪`,`髮`,`发`,`ヘア`,`もみあげ`,`アホ毛`]],[`face`,[`face`,`head`,`skull`,`chin`,`mouth`,`tongue`,`teeth`,`tooth`,`lip`,`顔`,`颜`,`臉`,`头`,`頭`,`口`,`舌`,`歯`,`牙`,`かお`,`あたま`]],[`cloth_smooth`,`cloth.clothes.clothing.clothwear.dress.skirt.shirt.pant.pants.panty.panties.skirt.sock.socks.shoe.shoes.boot.boots.glove.gloves.sleeve.collar.belt.tie.scarf.hat.cap.coat.jacket.cape.cloak.robe.armor.accessory.accessories.uniform.swimsuit.bikini.bra.inner.outer.wear.fabric.textile.ribbon.frill.lace.zipper.button.stocking.stockings.tights.legging.leggings.hoodie.sweater.vest.apron.tail.wing.wings.tail.wing.horn.earring.earrings.necklace.bracelet.ring.earring.badge.brooch.chain.pendant.服.衣.装.裙.裤.袜.鞋.靴.帽.饰.带.绳.纱.巾.布.披.挂.尾.翼.角.镯.链.扣.いふく.うわぎ.したぎ.くつ.くつした.めがね.かんざし.スカート.シャツ.パンツ.ブラ.コート.ドレス.リボン.ボタン.チャック.ファスナー.ソックス.ストッキング.ネクタイ`.split(`.`)],[`metal`,[`metal`,`metallic`,`steel`,`iron`,`gold`,`silver`,`platinum`,`chrome`,`brass`,`bronze`,`copper`,`合金`,`金属`,`金`,`银`,`銅`,`メタル`,`てつ`,`はがね`]],[`body`,`body.skin.nude.naked.flesh.limb.limbs.torso.arm.arms.leg.legs.thigh.thighs.calf.shin.foot.feet.hand.hands.finger.fingers.neck.nape.chest.breast.breasts.bust.waist.hip.hips.belly.back.shoulder.shoulders.butt.buttock.crotch.groin.knee.knees.elbow.ankle.wrist.palm.sole.heel.face.head.scalp.ear.ears.nose.navel.皮肤.皮膚.肌肤.肌.素体.素肌.生肌.生身.身体.胴体.躯干.裸.肉色.肤色.脸.臉.颜.顔.头.頭.足.脚.腿.腕.臂.手.指.掌.肩.背.胸.乳.腹.腰.胯.臀.膝.肘.踝.跟.颈.项.脖.鼻.はだ.からだ.すはだ.かお.あたま.どうたい.うで.あし.ひざ.ひじ.かた.せなか.むね.おなか.こし.おしり.かかと.あしくび.てくび.ゆび.すあし`.split(`.`)]],Tl=new Set(`mat,material,mtl,mesh,obj,object,node,group,grp,geo,geometry,surf,surface,part,poly,shape,model,tex,texture,map,image,img,shader,shd,lod,lod0,lod1,lod2,lod3,hi,low,lo,mid,alpha,trans,transparent,opaque,blend,cut,cutout,_,-,.,`.split(`,`));function El(e){return e.toLowerCase().replace(/\.[a-z0-9]{1,6}$/gi,``).split(/[_\-\s.()\[\]{}#,;|/\\]+/).map(e=>e.trim()).filter(e=>e.length>0)}function Dl(e){let t=El(e||``);if(t.length===0)return null;for(let[e,n]of wl)for(let r of t)if(!Tl.has(r)&&!/^\d+$/.test(r)){for(let t of n)if(t&&r===t)return e}for(let[e,n]of wl)for(let r of t)if(!Tl.has(r)&&!/^\d+$/.test(r)&&!(r.length<3)){for(let t of n)if(!(t.length<3)&&r.includes(t))return e}return null}function Ol(e){return Cl(e)||Dl(e)}var kl=new Set([`body`,`face`]),Al=[`舌`,`tongue`,`牙`,`齿`,`歯`,`teeth`,`tooth`,`口腔`,`口内`,`mouth`,`嘴`,`唇`,`歯茎`,`gums`];function jl(e){let t=(e||``).toLowerCase();if(t.includes(`__fluidshell`))return!1;let n=Ol(e);return n===null||!kl.has(n)?!1:!Al.some(e=>t.includes(e))}function Ml(e){return Ol(e)??`null(未识别)`}function Nl(e){if(!e)return!1;try{if(typeof e.isAnimationPaused==`function`)return!!e.isAnimationPaused();if(typeof e._animationPaused==`boolean`)return e._animationPaused;if(typeof e.animationPaused==`boolean`)return e.animationPaused}catch{}return!1}function Pl(e,t){return e&&!t?1:0}var Fl=[`前髪`,`後髪`,`髪`,`髮`,`頭髪`,`もみあげ`,`アホ毛`,`ヘア`,`毛`,`头发`,`前发`,`后发`,`发丝`,`刘海`,`辫`,`马尾`,`hair`,`ahoge`,`bang`],Il=[`スカート`,`裙`,`skirt`],Ll=[`胸`,`乳`,`むね`,`おっぱい`,`bust`,`breast`,`mune`,`oppai`];function Rl(e){let t=String(e??``).toLowerCase();for(let e of Fl)if(t.includes(e))return`hair`;for(let e of Il)if(t.includes(e))return`skirt`;for(let e of Ll)if(t.includes(e))return`bust`;return`other`}function zl(e,t,n,r,i){let a=+!!i.hair;for(let n=0;n<t.length;n++)e[t[n]]=a;let o=+!!i.skirt;for(let t=0;t<n.length;t++)e[n[t]]=o;let s=+!!i.bust;for(let t=0;t<r.length;t++)e[r[t]]=s}var Bl={"figure-matte":{label:`奶白手办（哑光）`,diffuseMix:.62,diffuseTarget:[.94,.92,.9],diffuseGain:1.04,emissive:[.1,.07,.05],emissiveIntensity:.85,specular:[.16,.16,.16],specularPower:12,alpha:1,rimRecommended:!0},"figure-gloss":{label:`奶白手办（油亮）`,diffuseMix:.58,diffuseTarget:[.93,.91,.89],diffuseGain:1.06,emissive:[.12,.09,.07],emissiveIntensity:.95,specular:[.46,.46,.48],specularPower:68,alpha:1,rimRecommended:!0},"silicone-satin":{label:`哑光硅胶`,diffuseMix:.54,diffuseTarget:[.88,.86,.85],diffuseGain:.98,emissive:[.07,.05,.04],emissiveIntensity:.6,specular:[.12,.12,.13],specularPower:9,alpha:1,rimRecommended:!0},"silicone-oily":{label:`油亮硅胶`,diffuseMix:.48,diffuseTarget:[.86,.84,.83],diffuseGain:1.02,emissive:[.09,.06,.05],emissiveIntensity:.72,specular:[.58,.58,.6],specularPower:96,alpha:1,rimRecommended:!0},"resin-clear":{label:`透明树脂`,diffuseMix:.7,diffuseTarget:[.9,.93,.96],diffuseGain:1.14,emissive:[.16,.17,.19],emissiveIntensity:1.25,specular:[.72,.74,.78],specularPower:140,alpha:1,rimRecommended:!0},jade:{label:`玉质`,diffuseMix:.66,diffuseTarget:[.72,.86,.76],diffuseGain:1,emissive:[.06,.15,.09],emissiveIntensity:.8,specular:[.34,.4,.36],specularPower:52,alpha:1,rimRecommended:!0},wax:{label:`蜡质`,diffuseMix:.6,diffuseTarget:[.96,.92,.82],diffuseGain:1.02,emissive:[.14,.11,.06],emissiveIntensity:1,specular:[.2,.19,.16],specularPower:14,alpha:1,rimRecommended:!0},"skin-real":{label:`真实皮肤`,diffuseMix:.18,diffuseTarget:[.96,.83,.76],diffuseGain:1.02,emissive:[.05,.02,.015],emissiveIntensity:.45,specular:[.13,.12,.11],specularPower:28,alpha:1,rimRecommended:!1},"skin-baby":{label:`婴儿肌`,diffuseMix:.28,diffuseTarget:[.98,.87,.82],diffuseGain:1.06,emissive:[.07,.03,.02],emissiveIntensity:.55,specular:[.17,.16,.15],specularPower:22,alpha:1,rimRecommended:!1},porcelain:{label:`冷白瓷`,diffuseMix:.58,diffuseTarget:[.97,.96,.97],diffuseGain:1.08,emissive:[.06,.06,.08],emissiveIntensity:.7,specular:[.52,.53,.58],specularPower:110,alpha:1,rimRecommended:!0},amber:{label:`琥珀半透`,diffuseMix:.64,diffuseTarget:[.94,.76,.48],diffuseGain:1.05,emissive:[.22,.12,.03],emissiveIntensity:1.15,specular:[.4,.34,.24],specularPower:86,alpha:1,rimRecommended:!0}},Vl=null,Hl=1;function Ul(){return Vl}function Wl(e,t,n){if(!t||t===`off`||!Bl[t])return ql(n),Vl=null,L.info(`Look preset → off`),!0;let r=Bl[t];Vl=t;for(let e of n)try{Gl(e,r)}catch(t){L.warn(`Look apply failed on `+e.name+`: `+t)}return L.info(`Look preset → `+t+` (`+r.label+`), `+n.length+` mats`),!0}function Gl(e,t){Kl(e);let n=Hl,r=Math.max(0,Math.min(1,t.diffuseMix*n)),i=1+(t.diffuseGain-1)*n,a=e._lookBaseDiffuse,o=new A(Math.min(1,(a.r*(1-r)+t.diffuseTarget[0]*r)*i),Math.min(1,(a.g*(1-r)+t.diffuseTarget[1]*r)*i),Math.min(1,(a.b*(1-r)+t.diffuseTarget[2]*r)*i)),s=t.emissiveIntensity*n,c=e._lookBaseEmissive,l=new A(Math.min(1,c.r+t.emissive[0]*s),Math.min(1,c.g+t.emissive[1]*s),Math.min(1,c.b+t.emissive[2]*s)),u=e._lookBaseSpecular,d=e._lookBaseSpecularPower,f=Math.max(0,Math.min(1,n)),p=new A(Math.min(1,u.r*(1-f)+t.specular[0]*f),Math.min(1,u.g*(1-f)+t.specular[1]*f),Math.min(1,u.b*(1-f)+t.specular[2]*f)),m=Math.max(1,d*(1-f)+t.specularPower*f);e.diffuseColor=o,e.emissiveColor=l,e.specularColor=p,e.specularPower=m;let h=e._lookBaseAlpha??1;e.alpha=t.alpha<1?Math.max(0,Math.min(1,h*(1-n)+t.alpha*n)):h,e._lookApplied=!0}function Kl(e){e._lookBaseDiffuse===void 0&&(e._lookBaseDiffuse=e.diffuseColor.clone()),e._lookBaseEmissive===void 0&&(e._lookBaseEmissive=e.emissiveColor.clone()),e._lookBaseSpecular===void 0&&(e._lookBaseSpecular=e.specularColor.clone()),e._lookBaseSpecularPower===void 0&&(e._lookBaseSpecularPower=e.specularPower),e._lookBaseAlpha===void 0&&(e._lookBaseAlpha=e.alpha)}function ql(e){for(let t of e)if(t._lookApplied)try{t._lookBaseDiffuse&&(t.diffuseColor=t._lookBaseDiffuse.clone()),t._lookBaseEmissive&&(t.emissiveColor=t._lookBaseEmissive.clone()),t._lookBaseSpecular&&(t.specularColor=t._lookBaseSpecular.clone()),t._lookBaseSpecularPower!==void 0&&(t.specularPower=t._lookBaseSpecularPower),t._lookBaseAlpha!==void 0&&(t.alpha=t._lookBaseAlpha),t._lookApplied=!1}catch{}}function Jl(e){L.info(`Look apply all → `+e)}function Yl(e){Hl=Math.max(0,Math.min(2,e)),L.info(`Look strength → `+Hl.toFixed(2))}var Xl=null;function Zl(e,t,n,r){let i=e.scene;if(!t){if(Xl){try{Xl.dispose()}catch{}Xl=null,L.info(`Skin rim glow → off`)}return}let a=Math.max(0,Math.min(1,r)),o=new A(1,1-a*.38,1-a*.58);Xl||=new x(`lookRim`,new I(0,-.35,1),i),Xl.diffuse=o,Xl.specular=new A(0,0,0),Xl.intensity=Math.max(0,Math.min(3,n)),Xl.shadowEnabled=!1,L.info(`Skin rim glow → `+n.toFixed(2)+` warmth=`+a.toFixed(2))}function Ql(e){let t=Bl[e];return t?t.rimRecommended?{"resin-clear":{intensity:1.35,warmth:.45},jade:{intensity:1.1,warmth:.3},amber:{intensity:1.25,warmth:.85},wax:{intensity:1.05,warmth:.75},porcelain:{intensity:.95,warmth:.2},"figure-matte":{intensity:.85,warmth:.55},"figure-gloss":{intensity:.9,warmth:.55}}[e]??{intensity:.9,warmth:.5}:{intensity:.25,warmth:.35}:{intensity:0,warmth:0}}var $l=[{id:`manual`,label:`手动打光`,envIntensity:1,ambienceColor:[.54,.61,.69],ambienceIntensity:1,shadowRamp:[{pos:0,color:[1,1,1]},{pos:.2,color:[0,0,0]}],shadowStrength:.65,shadowThreshold:.3,highlightRamp:[{pos:.28,color:[0,0,0]},{pos:.3,color:[1,.8459,.2121]},{pos:.32,color:[1,1,1]}],highlightStrength:1,highlightSoftness:.5,rimRamp:[{pos:.05,color:[1,1,1]},{pos:.06,color:[1,.8714,.6172]},{pos:.1,color:[0,0,0]}],rimStrength:.8,hueShift:0,saturation:1,brightness:1,roughness:.35,roughnessExponent:2,emissionIntensity:.3,specularColor:[.46,.46,.48],transparency:0},{id:`lazy-blue`,label:`懒人·偏蓝阴影`,envIntensity:.85,ambienceColor:[.42,.5,.68],ambienceIntensity:1.05,shadowRamp:[{pos:0,color:[1,1,1]},{pos:.2,color:[0,0,0]}],shadowStrength:.72,shadowThreshold:.3,highlightRamp:[{pos:.28,color:[0,0,0]},{pos:.3,color:[1,.8459,.2121]},{pos:.32,color:[1,1,1]}],highlightStrength:1,highlightSoftness:.5,rimRamp:[{pos:.05,color:[1,1,1]},{pos:.06,color:[1,.8714,.6172]},{pos:.1,color:[0,0,0]}],rimStrength:.8,hueShift:-25,saturation:1.05,brightness:.98,roughness:.35,roughnessExponent:2,emissionIntensity:.28,specularColor:[.42,.45,.54],transparency:0},{id:`lazy-red`,label:`懒人·偏红阴影`,envIntensity:.85,ambienceColor:[.68,.5,.44],ambienceIntensity:1.05,shadowRamp:[{pos:0,color:[1,1,1]},{pos:.2,color:[0,0,0]}],shadowStrength:.72,shadowThreshold:.3,highlightRamp:[{pos:.28,color:[0,0,0]},{pos:.3,color:[1,.8459,.2121]},{pos:.32,color:[1,1,1]}],highlightStrength:1,highlightSoftness:.5,rimRamp:[{pos:.05,color:[1,1,1]},{pos:.06,color:[1,.8714,.6172]},{pos:.1,color:[0,0,0]}],rimStrength:.85,hueShift:18,saturation:1.08,brightness:1,roughness:.35,roughnessExponent:2,emissionIntensity:.32,specularColor:[.52,.44,.4],transparency:0}],eu=null,tu=1,nu={},ru=[],iu=null,au=null;function ou(){return eu}function su(e,t){nu[e]=t}function cu(){for(let e of Object.keys(nu))delete nu[e]}function lu(e,t){if(!e.length)return[0,0,0];let n=Math.max(0,Math.min(1,t));if(n<=e[0].pos)return e[0].color.slice();let r=e[e.length-1];if(n>=r.pos)return r.color.slice();for(let t=0;t<e.length-1;t++){let r=e[t],i=e[t+1];if(n>=r.pos&&n<=i.pos){let e=i.pos-r.pos;if(e<=1e-6)return i.color.slice();let t=(n-r.pos)/e;return[r.color[0]+(i.color[0]-r.color[0])*t,r.color[1]+(i.color[1]-r.color[1])*t,r.color[2]+(i.color[2]-r.color[2])*t]}}return r.color.slice()}function uu(e,t,n){let r=Math.max(e,t,n),i=Math.min(e,t,n),a=(r+i)/2,o=r-i;if(o<1e-9)return[0,0,a];let s=a>.5?o/(2-r-i):o/(r+i),c;return c=r===e?((t-n)/o+(t<n?6:0))/6:r===t?((n-e)/o+2)/6:((e-t)/o+4)/6,[c,s,a]}function du(e,t,n){let r=n;return r<0&&(r+=1),r>1&&--r,r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*(2/3-r)*6:e}function fu(e,t,n){if(t<1e-9)return[n,n,n];let r=n<.5?n*(1+t):n+t-n*t,i=2*n-r;return[du(i,r,e+1/3),du(i,r,e),du(i,r,e-1/3)]}function pu(e,t,n,r){let[i,a,o]=uu(e[0],e[1],e[2]);return fu((i+t/360+1)%1,Math.max(0,Math.min(1,a*n)),Math.max(0,Math.min(1,o*r)))}function mu(e,t,n){let r=e-t,i=1+n*8,a=1/(1+Math.exp(-r*i));return Math.max(0,Math.min(1,1-a))}function hu(e,t){return Math.max(0,Math.min(1,Math.max(0,Math.min(1,e))**+Math.max(.1,t)))}function gu(e){let t=nu,n=(e,n)=>t[e]===void 0?n:t[e];return{...e,envIntensity:n(`envIntensity`,e.envIntensity),ambienceIntensity:n(`ambienceIntensity`,e.ambienceIntensity),shadowStrength:n(`shadowStrength`,e.shadowStrength),shadowThreshold:n(`shadowThreshold`,e.shadowThreshold),highlightStrength:n(`highlightStrength`,e.highlightStrength),highlightSoftness:n(`highlightSoftness`,e.highlightSoftness),rimStrength:n(`rimStrength`,e.rimStrength),hueShift:n(`hueShift`,e.hueShift),saturation:n(`saturation`,e.saturation),brightness:n(`brightness`,e.brightness),roughness:n(`roughness`,e.roughness),roughnessExponent:n(`roughnessExponent`,e.roughnessExponent),emissionIntensity:n(`emissionIntensity`,e.emissionIntensity),transparency:n(`transparency`,e.transparency)}}function _u(e){e._figBaseDiffuse===void 0&&(e._figBaseDiffuse=e.diffuseColor.clone()),e._figBaseEmissive===void 0&&(e._figBaseEmissive=e.emissiveColor.clone()),e._figBaseSpecular===void 0&&(e._figBaseSpecular=e.specularColor.clone()),e._figBaseSpecularPower===void 0&&(e._figBaseSpecularPower=e.specularPower),e._figBaseAlpha===void 0&&(e._figBaseAlpha=e.alpha),e._figHasDiffuseTexture===void 0&&(e._figHasDiffuseTexture=!!e.diffuseTexture),e.ambientColor&&e._figBaseAmbient===void 0&&(e._figBaseAmbient=e.ambientColor.clone())}function vu(e){for(let t of e)if(t._figApplied)try{t._figBaseDiffuse&&(t.diffuseColor=t._figBaseDiffuse.clone()),t._figBaseEmissive&&(t.emissiveColor=t._figBaseEmissive.clone()),t._figBaseSpecular&&(t.specularColor=t._figBaseSpecular.clone()),t._figBaseSpecularPower!==void 0&&(t.specularPower=t._figBaseSpecularPower),t._figBaseAlpha!==void 0&&(t.alpha=t._figBaseAlpha),t.ambientColor&&t._figBaseAmbient&&(t.ambientColor=t._figBaseAmbient.clone()),t._figApplied=!1}catch{}}function yu(e,t,n){_u(e);let r=Math.max(0,Math.min(2,n)),i=e._figBaseDiffuse,a=!!e._figHasDiffuseTexture,o=i.b,s=mu(o,t.shadowThreshold,t.highlightSoftness),c=lu(t.shadowRamp,s*t.shadowStrength),l=1-(1-(c[0]+c[1]+c[2])/3)*.3*r,u=hu(o,t.roughnessExponent),d=(1-u)*t.highlightStrength*r,f=lu(t.highlightRamp,d),p=.04+.06*Math.min(1,t.rimStrength),m=Math.max(.05,Math.min(.06,.05+.01*u*r*(p/.1))),h=lu(t.rimRamp,m),g=Math.min(.22,.12*t.rimStrength*r),_=t.hueShift,v=t.saturation,y=t.brightness,b=a?1:i.r,x=a?1:i.g,S=a?1:i.b,C=b*l*y,w=x*l*y,T=S*l*y;C=C*(1-g)+(C*.5+h[0]*.5)*g,w=w*(1-g)+(w*.5+h[1]*.5)*g,T=T*(1-g)+(T*.5+h[2]*.5)*g;let E=[C,w,T];if(E=pu(E,_,v,1),Math.abs(_)>.5){let e=.1*Math.min(1,Math.abs(_)/45)*Math.max(.2,r);_<0?(E[0]=Math.max(0,E[0]-e),E[1]=Math.max(0,E[1]-e*.3),E[2]=Math.min(1,E[2]+e*.85)):(E[0]=Math.min(1,E[0]+e*.85),E[1]=Math.max(0,E[1]+e*.15),E[2]=Math.max(0,E[2]-e))}let D=e._figBaseSpecular,O=Math.max(0,Math.min(1,r)),k=(D.r+D.g+D.b)/3,ee=.28*Math.max(0,Math.min(1,r)),te=Math.max(ee,k),ne=.92,re=[Math.min(ne,t.specularColor[0]*te*(1+f[0]*.5)),Math.min(ne,t.specularColor[1]*te*(1+f[1]*.5)),Math.min(ne,t.specularColor[2]*te*(1+f[2]*.5))];re=pu(re,_,v,1);let j=e._figBaseSpecularPower??32,M=8+(1-Math.max(0,Math.min(1,t.roughness)))*120,N=Math.max(1,j*(1-O)+M*O),ie=e._figBaseEmissive,ae=Math.min(.1,t.emissionIntensity*r*.25),oe=h[0]*.35+.01,P=h[1]*.25+.005,se=h[2]*.15+.002,F=[Math.min(1,ie.r+oe*ae),Math.min(1,ie.g+P*ae),Math.min(1,ie.b+se*ae)];F=pu(F,_,v,y),e.diffuseColor=new A(Math.max(0,Math.min(1,E[0])),Math.max(0,Math.min(1,E[1])),Math.max(0,Math.min(1,E[2]))),e.specularColor=new A(Math.max(0,Math.min(1,re[0])),Math.max(0,Math.min(1,re[1])),Math.max(0,Math.min(1,re[2]))),e.specularPower=N,e.emissiveColor=new A(F[0],F[1],F[2]);let ce=e._figBaseAlpha??1;e.alpha=t.transparency>.001?Math.max(.05,Math.min(1,ce*(1-t.transparency*r))):ce,e._figApplied=!0}function bu(e,t,n,r=tu){let i=$l.find(e=>e.id===t);if(!t||t===`off`||!i){if(vu(n),eu=null,Tu(e,!1,0,0),au!==null){try{e.scene.environmentIntensity=au}catch{}au=null}return L.info(`Figure shading → off`),!0}let a=gu(i);tu=Math.max(0,Math.min(2,r)),eu=t;let o=0;for(let e of n)try{yu(e,a,tu),o++}catch(t){L.warn(`Figure shading failed on `+e.name+`: `+t)}ru=n;try{let t=e.scene;t.environmentTexture&&(au===null&&(au=t.environmentIntensity),t.environmentIntensity=a.envIntensity)}catch{}return Tu(e,!0,a.rimStrength*tu,a.hueShift),L.info(`Figure shading → `+i.label+`, `+o+` mats, strength=`+tu.toFixed(2)+`, hue=`+a.hueShift),!0}function xu(e){tu=Math.max(0,Math.min(2,e))}function Su(){return tu}function Cu(e){L.info(`Figure apply all → `+e)}function wu(e,t){if(!eu)return;let n=t??ru;if(!n.length)return;let r=$l.find(e=>e.id===eu);if(!r)return;let i=gu(r);for(let e of n)try{yu(e,i,tu)}catch{}try{let t=e.scene;t.environmentTexture&&(t.environmentIntensity=i.envIntensity)}catch{}Tu(e,!0,i.rimStrength*tu,i.hueShift)}function Tu(e,t,n,r){let i=e.scene;if(!t||n<=0){if(iu){try{iu.dispose()}catch{}iu=null,L.info(`Figure rim → off`)}return}let a=pu([1,.8714,.6172],r,1,1);iu||=new x(`figRim`,new I(0,-.35,1),i),iu.diffuse=new A(a[0],a[1],a[2]),iu.specular=new A(0,0,0),iu.intensity=Math.max(0,Math.min(3,n)),iu.shadowEnabled=!1,L.info(`Figure rim → `+n.toFixed(2)+` hue=`+r)}function Eu(){return $l.map(e=>({id:e.id,label:e.label}))}function Du(e){let t=$l.find(t=>t.id===e);return t?{envIntensity:t.envIntensity,ambienceIntensity:t.ambienceIntensity,shadowStrength:t.shadowStrength,shadowThreshold:t.shadowThreshold,highlightStrength:t.highlightStrength,highlightSoftness:t.highlightSoftness,rimStrength:t.rimStrength,hueShift:t.hueShift,saturation:t.saturation,brightness:t.brightness,roughness:t.roughness,roughnessExponent:t.roughnessExponent,emissionIntensity:t.emissionIntensity,transparency:t.transparency}:null}function Ou(e,t){if(!t||!e||!Array.isArray(e.materials))return!1;try{return e.materials.indexOf(t)!==-1}catch{return!1}}var ku=e=>e-Math.floor(e),Au=500;function ju(e){return e?._isFluidShell===!0||e?._isBodyUvDecalShell===!0}var G=new class e{kit;runtime;vmdLoader;audioPlayer;mmdCamera;models=[];impls=new Map;nextId=1;_havok=null;_physicsBackend=`havok`;_physSubstepTarget=1/180;_physSubstepMax=6;currentModelId=-1;motionName=null;cameraMotionApplied=!1;hasPhysics=!1;_warnedNoModel=!1;get motionDurationSec(){try{let e=this.runtime.animationDuration;return Number.isFinite(e)?e:0}catch{return 0}}init(e,t){this.kit=e;let{scene:n}=e,r=Te.SharedMaterialBuilder;r&&(r.alphaEvaluationResolution=128,L.info(`Material builder: alphaEvaluationResolution 512→128 (load speed)`));let i;if(this._physicsBackend=`havok`,t)try{(n.getPhysicsEngine()?.getPhysicsPlugin()?.name??``)===`MmdAmmoJSPlugin`?(i=new Se(n),this._physicsBackend=`ammo`,L.info(`MmdAmmoPhysics attached (Bullet, MMD native spring joints)`)):(i=new Ee(n),i.angularLimitClampThreshold=15*Math.PI/180,L.info(`MmdPhysics attached (Havok, angularLimitClamp=15°)`)),this.hasPhysics=!0}catch(e){L.error(`Physics init failed: `+e)}else L.warn(`Physics unavailable: engine not initialized`);this.runtime=new Oe(n,i),this.runtime.register(n),this.runtime.onAnimationTickObservable.add(()=>this._onAnimTick()),this._loopMot=!0,this._autoPlay=!0,this._lastRuntimeHandle=null,this._lastRuntimeModel=null;try{let v=localStorage.getItem(`mmd_loop`);v!==null&&(this._loopMot=v===`1`);let a=localStorage.getItem(`mmd_autoplay`);a!==null&&(this._autoPlay=a===`1`)}catch{}this.vmdLoader=new we(n),this.audioPlayer=new Ce(n),this.runtime.setAudioPlayer(this.audioPlayer)?.catch?.(e=>L.warn(`setAudioPlayer failed: `+e)),this.mmdCamera=new ke(`mmdCamera`,new I(0,10,0),n),this.mmdCamera.minZ=.1,n.onBeforeRenderObservable.add(()=>{this.syncPhysicsStates()}),L.info(`MmdRuntime registered`)}async _prefetchTextures(e){let t=/\.(png|jpg|jpeg|bmp|gif|webp|tga|spa|sph)$/i,n=[];try{let r=await fetch(e,{method:`GET`});if(!r.ok)return;let i=await r.text();n=Array.from(i.matchAll(/href="([^"?]+)"/gi)).map(e=>decodeURIComponent(e[1].split(`/`).pop()||``)).filter(e=>t.test(e))}catch{}if(n.length===0)return;let r=performance.now(),i=0,a=0;await Promise.all(Array.from({length:Math.min(8,n.length)},async()=>{for(;a<n.length;){let t=n[a++];try{let n=await fetch(e+encodeURIComponent(t),{cache:`force-cache`});n.ok&&(await n.arrayBuffer(),i++)}catch{}}})),L.info(`Texture prefetch: ${i}/${n.length} in ${Math.round(performance.now()-r)}ms`)}async loadModel(e){let{scene:t,shadows:n}=this.kit;L.info(`Import model: ${e}`);let r=e.lastIndexOf(`/`),i=e.slice(0,r+1),a=e.slice(r+1);await this._prefetchTextures(i);let o=t.textures.length,s=await u.ImportMeshAsync(void 0,i,a,t),c=s.meshes[0];if(!c)throw Error(`No root mesh in file`);let l=this.nextId++,d=e.split(`/`).pop()||`model${l}`,f=d;try{f=decodeURIComponent(d)}catch{L.warn(`loadModel: invalid percent-encoding in filename, keeping raw name: ${d}`)}c.name=`${f}#${l}`;let p=[];c.getChildMeshes(!1).forEach(e=>{e instanceof b&&p.push(e)});for(let e of p)n.addShadowCaster(e,!1);n.addShadowCaster(c,!1),c.receiveShadows=!0;let m=this.runtime.createMmdModel(c,{materialProxyConstructor:Ae,trimMetadata:!1}),h=c.metadata,g=Math.max(0,t.textures.length-o),_=[],v=0;try{if(h?.textures)for(let e of h.textures){let t=e?.relativePath??e?.name??String(e);t&&typeof t==`string`&&_.push(t.split(/[\\/]/).pop()||t)}v=h?.bones?.length??m.runtimeBones?.length??0}catch{}let y=null,x=c.skeleton;if(x)try{y=new fe(x,c,t,!1,2,{displayMode:fe.DISPLAY_LINES,displayOptions:{showLocalAxes:!0,localAxesSize:.08}}),this.hardenSkeletonViewer(y,!1)}catch(e){L.warn(`skeleton viewer create failed: `+e),y=null}y&&this.applyIKVisualTo(y,this.ikVisualWanted);let S={id:l,name:f,path:e,root:e.slice(0,e.lastIndexOf(`/`)+1),meshCount:s.meshes.length,textureCount:g,morphCount:h?.morphs?.length??0,boneCount:v};this.models.push(S),this.impls.set(l,{mesh:c,model:m,viewer:y,boneCount:v,groupIdx:{hair:[],skirt:[],bust:[]}}),this.buildPhysGroups(l),this.currentModelId=l,this.rejudgeFluidCompat(),this.resetDropBlobs(),this.invalidateMatCache(),this._warnedNoModel=!1,this._lastDiagSig=``;try{let e=this.skinGlowOn||this.skinWetValue>.001||this.skinSweatValue>.001;this.fluidOn?this.applyFluidToModel(m):e&&this.applySkinLayers(),this.clothEnabled&&this.ensureCloth(),this.clothBodyEnabled&&this.ensureBonesCloth()}catch{}try{this.fixTransparentClothDepth()}catch{}L.info(`Model "${f}": ${S.meshCount} meshes, ${g} textures, ${v} bones`);try{let e=c.metadata,t=e?.rigidBodies?.length??-1,n=e?.joints?.length??-1;t===0?L.warn(`Physics: 该模型刚性体 0 个 —— 物理开关即使打开也不会有任何摆动（模型未做物理刚体）`):t>0?L.info(`Physics: ${t} rigid bodies, ${n} joints (engine ${this.hasPhysics?`ready`:`UNAVAILABLE`})`):L.warn(`Physics: 读不到 metadata.rigidBodies（模型结构异常，物理可能不生效）`)}catch{}try{this.syncPhysicsStates()}catch{}try{this._applyDampingBoost()}catch(e){L.warn(`damping boost failed: `+e)}return{...S,textureCount:g,_textures:_}}removeModel(e){let t=this.impls.get(e);if(!t)return L.warn(`removeModel: id ${e} not found in impls`),!1;e===this._compositeOwnerId&&this._clearComposite();let n=t.mesh.getChildMeshes();this.fluidTargets=this.fluidTargets.filter(e=>{if(e.mesh===t.mesh||n.includes(e.mesh)){try{e.fluidMat.dispose()}catch{}return!1}return!0});try{this.runtime.destroyMmdModel(t.model)}catch(e){L.warn(`destroyMmdModel failed (continuing to dispose mesh): `+e)}try{t.viewer?.dispose()}catch(e){L.warn(`skeleton viewer dispose failed: `+e)}try{let ms=[t.mesh,...t.mesh.getDescendants()],sk=new Set;for(let m of ms){if(m.morphTargetManager)try{m.morphTargetManager.dispose()}catch{}if(m.skeleton)sk.add(m.skeleton)}for(let k of sk)try{k.dispose()}catch{}}catch(e){L.warn(`morph/skeleton dispose failed: `+e)}try{let{shadows:e}=this.kit;for(let n of t.mesh.getDescendants())n instanceof b&&e.removeShadowCaster(n,!1);e.removeShadowCaster(t.mesh,!1)}catch(e){L.warn(`removeShadowCaster failed: `+e)}let r=this.currentModelId===e;if(r){try{this.fluidShell?.dispose()}catch{}this._shellSig=-1}try{t.mesh.dispose(!1,!0)}catch(e){L.error(`mesh.dispose failed: `+e)}this.sweatTargets=this.sweatTargets.filter(e=>Ou(this.kit.scene,e.mat));try{let e=t.mesh.name;for(let n of this.kit.scene.meshes.slice())if(n!==t.mesh&&n.name.startsWith(e+`.`))try{n.dispose(!1,!0)}catch{}}catch{}return this.impls.delete(e),this.invalidateMatCache(),this.models=this.models.filter(t=>t.id!==e),r&&(this.currentModelId=this.models[0]?.id??-1,this.rejudgeFluidCompat(),this.resetDropBlobs(),this.disposeCloth(),this.clothEnabled&&this.currentModelId>=0&&this.ensureCloth(),this.disposeBonesCloth(),this.clothBodyEnabled&&this.currentModelId>=0&&this.ensureBonesCloth(),this.currentModelId>=0&&(this.skinSweatValue>.001||this.skinWetValue>.001)&&this.applySkinLayers()),L.info(`Model #${e} removed`),!0}selectModel(e){if(this.impls.has(e)&&e!==this.currentModelId){try{this.fluidShell?.dispose()}catch{}this._shellSig=-1,this.currentModelId=e,this.rejudgeFluidCompat(),this.resetDropBlobs(),this.disposeCloth(),this.clothEnabled&&this.ensureCloth(),this.disposeBonesCloth(),this.clothBodyEnabled&&this.ensureBonesCloth(),this.invalidateMatCache(),(this.skinSweatValue>.001||this.skinWetValue>.001)&&this.applySkinLayers()}}rejudgeFluidCompat(){let e=this.impls.get(this.currentModelId)?.boneCount??0;this.fluidCompat=e>Au,this.fluidCompat&&L.warn(`[FLUID] 当前模型骨骼 `+e+` > 500（模型就绪时判定）：FLUID 液滴 shader 装不下，恒走材质层兼容湿身`)}get current(){let e=this.impls.get(this.currentModelId);return e?{mesh:e.mesh,model:e.model,viewer:e.viewer}:null}modelBounds(e=!1){let t=this.current;if(!t)return{height:20,center:new I(0,10,0)};let n=t.mesh,r=n.position,i=n.scaling,a=this.currentModelId+`|`+r.x+`,`+r.y+`,`+r.z+`|`+i.x+`,`+i.y+`,`+i.z;if(!e&&a===this._boundsSig&&this._boundsCache)return{height:this._boundsCache.height,center:this._boundsCache.center.clone()};let o=n.getHierarchyBoundingVectors(),s=Math.max(.1,o.max.y-o.min.y),c=o.min.add(o.max).scale(.5);return this._boundsSig=a,this._boundsCache={height:s,center:c.clone()},{height:s,center:c}}_boundsSig=``;_boundsCache=null;async loadMotion(e){let t=this.current;if(!t)throw Error(`no model`);let n=`motion_`+Date.now();L.info(`Loading motion: ${e.map(e=>e.split(`/`).pop()).join(`, `)}`);let r=await this.vmdLoader.loadAsync(n,e);this._baseMotionAnim=r,this._baseMotionName=e.map(e=>e.split(`/`).pop()).join(`+`),this._compositeOwnerId=this.currentModelId,this._clearComposite();let i=t.model.createRuntimeAnimation(r),a=this._lastRuntimeHandle,o=this._lastRuntimeModel;return t.model.setRuntimeAnimation(i),this._lastRuntimeHandle=i,this._lastRuntimeModel=t.model,a!=null&&a!==i&&this._dropRuntimeHandle(a,o||t.model),this.motionName=this._baseMotionName,this._cancelRestart(),this._autoPlay&&this._restartAnim(),this.motionName}_clearComposite(){this._blendSpan=null,this._composite=null;let e=this._compositeOwnerId>=0?this.impls.get(this._compositeOwnerId):null;if(this._compositeHandle!==null&&e)try{e.model.destroyRuntimeAnimation(this._compositeHandle)}catch{}this._compositeHandle=null}async loadCameraMotion(e){let t=`cam_`+Date.now(),n=await this.vmdLoader.loadAsync(t,e),r=this.mmdCamera.createRuntimeAnimation(n);this.mmdCamera.setRuntimeAnimation(r),this.cameraMotionApplied||=(this.runtime.addAnimatable(this.mmdCamera),this.kit.scene.activeCamera=this.mmdCamera,!0),L.info(`Camera motion applied`)}disableCameraMotion(){this.cameraMotionApplied&&=(this.runtime.removeAnimatable(this.mmdCamera),this.kit.scene.activeCamera=this.kit.camera,!1)}clearMotion(){this._cancelRestart(),this._playReq=!1,this.runtime.pauseAnimation();let e=this.current;if(e){this._clearComposite();let t=e.model;try{t.setRuntimeAnimation(null)}catch(e){L.warn(`clearMotion setRuntimeAnimation(null): `+e)}try{let e=this._lastRuntimeHandle;e!=null&&t.destroyRuntimeAnimation(e)}catch{}this._lastRuntimeHandle=null,this._lastRuntimeModel=null}return this._baseMotionAnim=null,this._baseMotionName=``,this.motionName=null,L.info(`Motion cleared (v3.0.89)`),JSON.stringify({ok:!0})}_dropRuntimeHandle(e,t){if(e!=null)try{t.destroyRuntimeAnimation(e)}catch{}}_cancelRestart(){this._restartSeq=(this._restartSeq||0)+1,this._loopRestarting=!1}_onAnimTick(){if(!this._loopMot||this._loopRestarting||!this._playReq)return;let e=this.runtime,t=e._animationFrameTimeDuration;e._animationPaused&&t>0&&e._currentFrameTime>=t-.5&&this._restartAnim()}_restartAnim(){if(this._loopRestarting)return;this._loopRestarting=!0;let e=this.runtime,t=this._restartSeq=(this._restartSeq||0)+1;try{let n=e.seekAnimation(0,!0);n&&typeof n.then==`function`?n.then(()=>{this._restartSeq===t&&this._doPlay()}).catch(()=>{this._restartSeq===t&&(this._loopRestarting=!1)}):this._doPlay()}catch(e){this._loopRestarting=!1}}_doPlay(){this._loopRestarting=!1,this._playReq=!0;let e=this.runtime.playAnimation();e&&typeof e.then==`function`?e.then(()=>this.syncPhysicsStates()).catch(()=>this.syncPhysicsStates()):this.syncPhysicsStates(),this.syncPhysicsNextFrame()}play(){let e=this.runtime,t=e._animationFrameTimeDuration;t>0&&e._currentFrameTime>=t-.5&&e._currentFrameTime>.5?this._restartAnim():this._doPlay()}setMotionLoop(e){this._loopMot=!!e;try{localStorage.setItem(`mmd_loop`,this._loopMot?`1`:`0`)}catch{}try{this.audioPlayer.loop=this._loopMot}catch{}return JSON.stringify({ok:!0,loop:this._loopMot})}setMotionAutoplay(e){this._autoPlay=!!e;try{localStorage.setItem(`mmd_autoplay`,this._autoPlay?`1`:`0`)}catch{}return JSON.stringify({ok:!0,autoplay:this._autoPlay})}pause(){this._cancelRestart(),this._playReq=!1,this.runtime.pauseAnimation(),this.syncPhysicsStates()}stop(){this._cancelRestart(),this._playReq=!1,this.runtime.pauseAnimation();try{this.runtime.seekAnimation(0,!0)}catch{}this.syncPhysicsStates()}afterSeekSync(){this.syncPhysicsStates()}syncPhysicsNextFrame(){try{this.kit.scene.onAfterRenderObservable.addOnce(()=>this.syncPhysicsStates())}catch{}}seek(e){this._playReq=!1,this._cancelRestart();try{this.runtime.seekAnimation(Math.max(0,e)*30,!0)}catch{}this.afterSeekSync()}setSpeed(e){try{this.runtime.timeScale=e}catch{}}currentTimeSec(){try{let e=this.runtime.currentTime;return Number.isFinite(e)?e:0}catch{return 0}}physicsWanted=!0;physGroups={hair:!0,skirt:!0,bust:!0};isAnimationPaused(){return Nl(this.runtime)}syncPhysicsStates(){let e=this.isAnimationPaused(),t=Pl(this.physicsWanted,e);for(let e of this.impls.values()){let n=e.model.rigidBodyStates;n&&(n.fill(t),t===1&&zl(n,e.groupIdx.hair,e.groupIdx.skirt,e.groupIdx.bust,this.physGroups));let r=e.model.ikSolverStates;r&&!this.ikWanted&&r.fill(0)}}buildPhysGroups(e){let t=this.impls.get(e);if(t)try{let e=t.model.runtimeBones;if(!Array.isArray(e))return;for(let n of e){let e=n?.rigidBodyIndices;if(!e||e.length===0)continue;let r=Rl(n.name);r===`hair`?t.groupIdx.hair.push(...e):r===`skirt`?t.groupIdx.skirt.push(...e):r===`bust`&&t.groupIdx.bust.push(...e)}(t.groupIdx.hair.length||t.groupIdx.skirt.length||t.groupIdx.bust.length)&&L.info(`Physics groups: hair ${t.groupIdx.hair.length}, skirt ${t.groupIdx.skirt.length}, bust ${t.groupIdx.bust.length} bodies`)}catch{}}setPhysicsEnabled(e){this.physicsWanted=e,this.syncPhysicsStates();let t=this.isAnimationPaused();L.info(`Physics ${e?`ON`:`OFF`} (effective ${Pl(e,t)===1} @${t?`paused`:`playing`})`)}get physicsEffective(){return Pl(this.physicsWanted,this.isAnimationPaused())===1}ikWanted=!0;setIkEnabled(e){this.ikWanted=!!e,this.syncIkStates(),L.info(`IK ${e?`ON`:`OFF`}`)}syncIkStates(){let e=+!!this.ikWanted;for(let t of this.impls.values()){let n=t.model.ikSolverStates;n&&n.fill(e)}}physicsReset(){let e=0;for(let t of this.impls.values())try{let n=t.model;typeof n.initializePhysics==`function`?(n.initializePhysics(),e++):typeof n.resetPhysics==`function`?(n.resetPhysics(),e++):typeof n.physicsReset==`function`&&(n.physicsReset(),e++)}catch(e){L.warn(`physicsReset failed: `+e)}e===0?L.warn(`physicsReset: no compatible API on MmdModel`):L.info(`Physics reset x${e}`)}_applyDampingBoost(){let e=this.kit.scene.getPhysicsEngine();if(!e)return;let t=e,n=t.getBodies?.()??t.getImpostors?.()??[];if(!n||n.length===0){L.warn(`[DampingBoost] no physics bodies found`);return}let r=new Set;for(let e of this.impls.values())for(let t of e.groupIdx.bust)r.add(t);let i=r.size>0,a=0,o=0,s=0;for(let e=0;e<n.length;e++)try{let t=n[e],c=t.getMotionType?.();if(c!==void 0&&c!==2){a++;continue}let l=i&&r.has(e),u=l?.55:.3;typeof t.setLinearDamping==`function`&&t.setLinearDamping(.15),typeof t.setAngularDamping==`function`&&t.setAngularDamping(u),l&&s++,o++,a++}catch{}L.info(`[DampingBoost] ${this._physicsBackend}: 已处理 ${a} 个刚体, bust extra=${s} (lin=0.15 ang=0.3, bustAng=0.55)`);try{let e=this.current?.mesh?.metadata?.rigidBodies;if(e&&e.length){let t=0;for(let n of e)(n.physicsMode??0)!==0&&t++;L.info(`[Physics] 刚体构成：物理驱动 ${t} / 骨骼跟随 ${e.length-t}（共 ${e.length}）`)}}catch{}}cloth=null;clothObserver=null;clothBoneIdx=-1;clothPelvisIdx=-1;clothChestIdx=-1;clothEnabled=!1;clothAnchorTag=`neck`;clothOpts=Gc();_clothBoneM=_e.Identity();_clothWorldM=_e.Identity();_clothAnchor={px:0,py:0,pz:0,rx:1,ry:0,rz:0,scaleH:20};clothEnable(e){this.clothEnabled!==!!e&&(this.clothEnabled=!!e,e?this.currentModelId>=0&&this.impls.has(this.currentModelId)&&this.ensureCloth():this.disposeCloth(),L.info(`Cloth sim `+(e?`enabled`:`disabled`)))}clothAnchor(e){let t=[`head`,`neck`,`waist`,`arml`,`armr`].includes(e)?e:`neck`;if(!(t===this.clothAnchorTag&&this.cloth)&&(this.clothAnchorTag=t,this.clothBoneIdx=-1,this.cloth)){let e=this.resolveAnchor(!0);e&&this.cloth.frame(0,e)}}static CLOTH_STRUCT_KEYS=new Set([`length`,`width`,`density`,`slack`,`color`,`material`]);clothSet(t,n){let r=String(t);if(r===`color`&&typeof n==`string`){this.clothOpts.color=n,this.cloth?.setStructure({color:n});return}if(r===`material`&&typeof n==`string`){this.clothOpts.material=n,this.cloth?.setStructure({material:n});return}let i=Number(n);if(Number.isFinite(i)){if(e.CLOTH_STRUCT_KEYS.has(r)){this.clothOpts[r]=i,this.cloth?.setStructure({[r]:i});return}if(!Jc.PHYS_KEYS.has(r)){L.warn(`clothSet: unknown key `+r);return}this.clothOpts[r]=i,this.cloth?.setPhysics({[r]:i})}}clothState(){return JSON.stringify({enabled:this.clothEnabled,anchor:this.clothAnchorTag,...this.clothOpts})}ensureCloth(){if(!(this.currentModelId>=0&&this.impls.get(this.currentModelId)))return;this.disposeCloth();let e=this.resolveAnchor(!0),t=this.heightOf(),n=e??{px:0,py:t*.85,pz:0,rx:1,ry:0,rz:0,scaleH:t};n.scaleH=t,this.cloth=new Jc(this.kit.scene,this.clothOpts),this.cloth.build(n),this.ensureClothObserver(),L.info(`Cloth sim built (`+this.clothAnchorTag+`)`)}disposeCloth(){this.clothObserver&&=(this.clothObserver.remove(),null),this.cloth&&=(this.cloth.dispose(),null)}ensureClothObserver(){if(this.clothObserver)return;let e=this.kit.scene;this.clothObserver=e.onBeforeRenderObservable.add(()=>{if(!this.cloth||!this.clothEnabled)return;let t=e.getEngine().getDeltaTime()/1e3,n=this.resolveAnchor(!1);n&&(this.updateClothSpheres(),this.cloth.frame(t,n))})}resolveAnchor(e){let t=this.currentModelId>=0?this.impls.get(this.currentModelId):void 0;if(!t)return null;let n=t.model.runtimeBones;if(!n||!n.length)return null;if(e||this.clothBoneIdx===-1){let e={head:[/(^|[^a-z])(head|atama|頭|头)([^a-z]|$)/i],neck:[/(^|[^a-z])(neck|kubi|首|颈)([^a-z]|$)/i],waist:[/(下半身|腰|waist|hip|lower.?body)/i],arml:[/(左腕|左手首|wrist.?l|hand.?l|arm.?l|左.?arm)/i],armr:[/(右腕|右手首|wrist.?r|hand.?r|arm.?r|右.?arm)/i]},t=[`head`,`neck`,`waist`],r=[...e[this.clothAnchorTag]?[this.clothAnchorTag]:[`neck`],...t.filter(e=>e!==this.clothAnchorTag)];outer:{for(let t of r){let r=e[t];if(r)for(let e=0;e<n.length;e++){let t=String(n[e].name||``);if(r.some(e=>e.test(t))){this.clothBoneIdx=e;break outer}}}for(let e=0;e<n.length;e++){let t=String(n[e].name||``);if(/上半身|upper.?body|胴体/.test(t)){this.clothBoneIdx=e;break}}}this.clothBoneIdx<0&&(this.clothBoneIdx=-2),this.clothPelvisIdx=-1,this.clothChestIdx=-1;for(let e=0;e<n.length;e++){let t=String(n[e].name||``);if(this.clothPelvisIdx<0&&/下半身|waist|hip|腰/.test(t)){this.clothPelvisIdx=e;continue}this.clothChestIdx<0&&/上半身|chest|upper.?body|胴体/.test(t)&&(this.clothChestIdx=e)}}if(this.clothBoneIdx<0)return null;let r=n[this.clothBoneIdx];if(!r||!r.worldMatrix||r.worldMatrix.length<16)return null;let i=t.mesh.computeWorldMatrix(!0);_e.FromArrayToRef(r.worldMatrix,0,this._clothBoneM),i.multiplyToRef(this._clothBoneM,this._clothWorldM);let a=this._clothWorldM.m,o=a[0],s=a[1],c=a[2],l=Math.hypot(o,s,c)||1,u=this._clothAnchor;return u.px=a[12],u.py=a[13],u.pz=a[14],u.rx=o/l,u.ry=s/l,u.rz=c/l,u.scaleH=this.cloth?this.heightOf():20,u}heightOf(){let{height:e}=this.modelBounds();return e>.1?e:20}updateClothSpheres(){if(!this.cloth)return;let e=this.currentModelId>=0?this.impls.get(this.currentModelId):void 0,t=e?e.model.runtimeBones:void 0;if(this.cloth.spheres.fill(0),!e||!t)return;let n=this.heightOf(),r=e.mesh.computeWorldMatrix(!0),i=(e,n,i)=>{if(e<0||e>=t.length)return;let a=t[e].worldMatrix;if(!a||a.length<16)return;_e.FromArrayToRef(a,0,this._clothBoneM),r.multiplyToRef(this._clothBoneM,this._clothWorldM);let o=this._clothWorldM.m;this.cloth.spheres[i]=o[12],this.cloth.spheres[i+1]=o[13],this.cloth.spheres[i+2]=o[14],this.cloth.spheres[i+3]=n};i(this.clothPelvisIdx,n*.11,0),i(this.clothChestIdx,n*.1,4)}bcloth=null;bclothObserver=null;clothBodyEnabled=!1;bodyClothOpts=el();clothBodyBoneCount=0;clothBodyEnable(e){this.clothBodyEnabled!==!!e&&(this.clothBodyEnabled=!!e,e?this.currentModelId>=0&&this.ensureBonesCloth():this.disposeBonesCloth(),L.info(`Body cloth `+(e?`enabled`:`disabled`)))}clothBodySet(e,t){let n=String(e);if(n===`ringLink`){this.bodyClothOpts.ringLink=!!t,this.bcloth?.setRingLink(this.bodyClothOpts.ringLink);return}if(n===`material`&&typeof t==`string`){this.bodyClothOpts.material=t,this.bcloth?.setOptions(this.bodyClothOpts);return}if(n===`selfCollide`||n===`useExternalWind`){this.bodyClothOpts[n]=!!t,this.bcloth?.setOptions(this.bodyClothOpts);return}let r=Number(t);if(Number.isFinite(r)){if(!il.PHYS_KEYS.has(n)){L.warn(`clothBodySet: unknown key `+n);return}this.bodyClothOpts[n]=r,this.bcloth?.setOptions(this.bodyClothOpts)}}clothBodyRescan(){return this.clothBodyEnabled?(this.ensureBonesCloth(),this.clothBodyBoneCount):0}clothBodyState(){return JSON.stringify({enabled:this.clothBodyEnabled,bones:this.clothBodyBoneCount,...this.bodyClothOpts})}ensureBonesCloth(){let e=this.currentModelId>=0?this.impls.get(this.currentModelId):void 0;if(!e)return;this.disposeBonesCloth();let t=e.model.runtimeBones;if(!t||!t.length)return;let n=this.heightOf(),r=this.makeBoneAccessor(t,e.mesh,n),i=new I(0,0,0),a=new il(this.bodyClothOpts),o=a.build(r,i);if(this.clothBodyBoneCount=o,o===0){a.dispose(),L.info(`Body cloth: no skirt bones recognized on this model`);return}this.bcloth=a,this.ensureBonesClothObserver(),L.info(`Body cloth built: ${o} skirt bones, ${a.chainCount()} chains`)}disposeBonesCloth(){this.bclothObserver&&=(this.bclothObserver.remove(),null),this.bcloth&&=(this.bcloth.dispose(),null)}ensureBonesClothObserver(){if(this.bclothObserver)return;let e=this.kit.scene;this.bclothObserver=e.onBeforeRenderObservable.add(()=>{if(!this.bcloth||!this.clothBodyEnabled)return;let t=e.getEngine().getDeltaTime()/1e3,n=.35*Math.sin(this.sweatTime*.31);this.bcloth.frame(t,{x:Math.sin(n),y:.06,z:Math.cos(n)})})}makeBoneAccessor(e,t,n){let r=this,i=t=>String(e[t].name||``),a=t=>{let n=e[t].worldMatrix;return n&&n.length>=16?n:null},o=-1,s=null,c=()=>{let e=r.kit.scene.getEngine().frameId;e!==o&&(s=t.computeWorldMatrix(!0),o=e)};return{count:()=>e.length,name:t=>t>=0&&t<e.length?i(t):``,parentIndex:t=>{if(t<0||t>=e.length)return-1;let n=e[t].parentBone?.index;return typeof n==`number`?n:-1},modelHeight:()=>n,getWorldPos:(n,i)=>{if(n<0||n>=e.length)return!1;let o=a(n);if(!o)return!1;_e.FromArrayToRef(o,0,r._clothBoneM),c(),(s??t.computeWorldMatrix(!0)).multiplyToRef(r._clothBoneM,r._clothWorldM);let l=r._clothWorldM.m;return i.set(l[12],l[13],l[14]),!0},setWorldPos:(n,i)=>{if(n<0||n>=e.length)return;let a=e[n];typeof a.setWorldTranslation==`function`&&(c(),(s??t.computeWorldMatrix(!0)).invertToRef(r._clothInvM),I.TransformCoordinatesToRef(i,r._clothInvM,r._clothTmpV),a.setWorldTranslation(r._clothTmpV))}}}_clothInvM=_e.Identity();_clothTmpV=new I(0,0,0);skinGlowOn=!1;skinWetValue=0;skinSphereValue=0;skinSphereKind=0;fluidGlowValue=0;fluidGlowSync=!1;skinSweatValue=0;skinViscosity=.6;fluidBumpSeed=Math.random()*256;fluidShell=null;_shellSig=-1;sweatTargets=[];skinFlowObserver=null;sweatTime=0;skinRepaintAccum=0;_matCacheAll=null;_matCacheSkin=null;_matCacheSig=``;_matCacheVersion=0;_matMatchCache=new Map;invalidateMatCache(){this._matCacheAll=null,this._matCacheSkin=null,this._matCacheSig=``,this._matCacheVersion++,this._matMatchCache.clear()}skinMaterials(e=!1,t=!1){let n=e&&(t||!this.fluidForceAll),r=(n?`skin`:`all`)+`|`+this._matCacheVersion,i=n?this._matCacheSkin:this._matCacheAll;if(r===this._matCacheSig&&i)return i;let a=[],o=new Set,s=[];for(let[e,t]of this.impls){if(this.accessoryIds.has(e))continue;let n=[t.mesh,...t.mesh.getChildMeshes()];for(let e of n){if(ju(e))continue;let t=e.material;if(t?.subMaterials)for(let n of t.subMaterials)n&&!o.has(n)&&(o.add(n),s.push({mat:n,name:n.name||``,meshName:e.name||``}));else t&&!o.has(t)&&(o.add(t),s.push({mat:t,name:t.name||``,meshName:e.name||``}))}}if(!n){let e=s.map(e=>e.mat);return this._matCacheAll=e,this._matCacheSig=r,e}let c=this.allowFallback(s.map(e=>e.name));for(let e of s)this.isSkinMaterial(e.name,c,e.meshName)&&a.push(e.mat);return this._matCacheSkin=a,this._matCacheSig=r,a}buildFluidDropTexture(e){let t=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,n=t(e.fluidPatchSize,1),r=t(e.fluidBead,1.5),i=t(e.fluidMilk,1),a=[n.toFixed(2),r.toFixed(2),i.toFixed(2),t(e.fluidPatchEdge,1).toFixed(2),t(e.fluidRill,1).toFixed(2),t(e.fluidStretch,1).toFixed(2),t(e.fluidGap,0).toFixed(2),t(e.fluidFineBead,1.35).toFixed(2),t(e.fluidOpacity,1).toFixed(2),t(e.fluidGrain,0).toFixed(2),t(e.fluidCaustic,0).toFixed(2),t(e.fluidSheet,.45).toFixed(2),t(e.fluidContact,1).toFixed(2),t(e.fluidStiff,.24).toFixed(2),t(e.fluidShear,0).toFixed(2),this.fluidBumpSeed.toFixed(1)].join(`|`);if(!this.fluidDropTex||a!==this.fluidDropTexSig){let t=this.fluidDropTex;t&&setTimeout(()=>{try{t.dispose()}catch{}},2e3),this.fluidDropTex=null;let i=new g(`fluidDrops`,{width:512,height:512},this.kit.scene,!1);this.fluidDropTex=i,this.fluidDropTexSig=a,this.seedDropBlobs(e,512,r,n),L.info(`[FLUID] 材质层液滴图初始化：`+this.dropBlobs.length+` 斑块 / patchSize=`+Math.max(.35,n).toFixed(2)),this.paintDropBlobs(e,this.fluidDropTex)}return this.fluidDropTex}seedDropStrands(e,t,n){let r=Math.round(7+t*4),i=[];for(let t=0;t<r;t++){let a=(t+.5)/r*e+(Math.random()-.5)*e*.14,o=-e*(.05+Math.random()*.1),s=e*(1.05+Math.random()*.1);i.push({x0:a,y0:o,x1:a+(Math.random()-.5)*e*.3,y1:s,bow1:(Math.random()-.5)*e*.1,bow2:(Math.random()-.5)*e*.22,width:.6+Math.random()*.8,phase:Math.random()*Math.PI*2+n*1.2})}this.dropStrands=i}strandPoint(e,t){let n=e.x0+e.bow1,r=e.y0+(e.y1-e.y0)*.34,i=e.x1+e.bow2,a=e.y0+(e.y1-e.y0)*.68,o=1-t,s=o*o*o,c=3*o*o*t,l=3*o*t*t,u=t*t*t;return{x:s*e.x0+c*n+l*i+u*e.x1,y:s*e.y0+c*r+l*a+u*e.y1}}strandTangent(e,t){let n=e.x0+e.bow1,r=e.y0+(e.y1-e.y0)*.34,i=e.x1+e.bow2,a=e.y0+(e.y1-e.y0)*.68,o=1-t,s=3*o*o,c=6*o*t,l=3*t*t,u=s*(n-e.x0)+c*(i-n)+l*(e.x1-i),d=s*(r-e.y0)+c*(a-r)+l*(e.y1-a),f=Math.hypot(u,d)||1;return{x:u/f,y:d/f}}seedDropBlobs(e,t,n,r){let i=e=>Math.max(0,Math.min(1,e));this.dropBlobSize=t;let a=Math.max(.35,r),o=a**1.2,s=Math.round(Math.max(30,Math.min(240,n*110/o))),c=i(e.fluidViscosity),l=t*.032*a*(1+c*.45),u=i(e.fluidDrip),d=i(e.fluidFlow),f=i(e.fluidRivulet),p=this.viscositySpeedFactor(c);this.seedDropStrands(t,d,u);let m=this.dropStrands,h=[];for(let e=0;e<s;e++){let n=.1+c*.14,r=Math.random(),i=r<n,a=!i&&r<n+.2,o,s,g,_,v,y=-1,b=0;if(a||!m.length)o=Math.random()*t,s=Math.random()*t,g=(7+u*15+Math.random()*4)*p,_=(Math.random()-.5)*(4+d*12)*p,v=1+u*.9;else{let n=0;if(m.length>1){let e=0;for(let t of m)e+=t.width;let t=Math.random()*e;for(let e=0;e<m.length;e++){if(t-=m[e].width,t<=0){n=e;break}n=e}}let r=m[n],i=n/Math.max(1,m.length);b=(e*.618033988749895%1+i)%1,b**=1.25;let a=this.strandPoint(r,b),c=t*.018*r.width*(1-b*.45);o=a.x+(Math.random()-.5)*c,s=a.y+(Math.random()-.5)*c;let l=this.strandTangent(r,b),h=(7+u*15+f*10+Math.random()*4)*p;g=l.y*h,_=l.x*h+(Math.random()-.5)*(6+d*20)*p,v=1+u*.9+Math.abs(l.y)*.3,y=n}let x;i?x=1+Math.random()**.6*1.4:a?x=.25+Math.random()*.35:(x=.55+Math.random()**.7*.6,x*=1+(1-b)*.28,x*=1+b**6*1.2),h.push({x:o,y:s,r:l*x,vx:_,vy:g,stretch:v,phase:Math.random()*Math.PI*2,strand:y,tInStrand:b,isCore:i})}this.dropBlobs=h,this.dropFilaments=[]}paintDropBlobs(e,t){let n=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,r=e=>Math.max(0,Math.min(1,e)),i=this.dropBlobSize||512,a=t.getContext(),o=n(e.fluidMilk,1),s=r(e.fluidViscosity),c=this.viscositySpeedFactor(s),l=n(e.fluidOpacity,1);a.clearRect(0,0,i,i),a.fillStyle=`#000000`,a.fillRect(0,0,i,i);let u=.58+Math.max(0,Math.min(1,l))*.34,d=Math.max(.3,Math.min(2,n(e.fluidPatchEdge,1))),f=Math.max(.34,Math.min(.86,u*(.78+o*.22)*(.86+d*.14))),p=r(n(e.fluidRill,1)),m=Math.max(.4,Math.min(2.2,n(e.fluidStretch,1))),h=r(n(e.fluidGap,0)),g=r(n(e.fluidFineBead,1.35)),_=r(n(e.fluidGrain,0)),v=r(n(e.fluidCaustic,0)),y=r(n(e.fluidSheet,.45)),b=Math.max(0,Math.min(2,n(e.fluidContact,1))),x=r(n(e.fluidStiff,.24)),S=r(n(e.fluidShear,0));for(let e of this.dropBlobs){let t,n;e.isCore?(t=Math.min(.94,f*1.32),n=[1,.72,.42,.18,0]):e.strand<0?(t=f*.62,n=[1,.46,.18,.05,0]):(t=f*.92,n=[1,.6,.28,.09,0]),Math.abs(b-1)>.01&&(n=n.map((e,t)=>t===0?e:Math.max(0,Math.min(1,e*(1+(b-1)*(.55+t*.15))))));let r=e.r*1*(1-h*.38)*(1+y*.3),o=1+(e.stretch*m-1)*(1-x*.9),s=S*i*.09*(e.y/i-.5),c=e.x+s,l=a.createRadialGradient(c,e.y,0,c,e.y,r);if(l.addColorStop(0,`rgba(255,247,228,${t*n[0]})`),l.addColorStop(.38,`rgba(255,247,228,${t*n[1]})`),l.addColorStop(.66,`rgba(251,243,222,${t*n[2]})`),l.addColorStop(.86,`rgba(247,239,218,${t*n[3]})`),l.addColorStop(1,`rgba(245,237,216,0)`),a.save(),a.translate(c,e.y),a.scale(1,o),a.translate(-c,-e.y),a.fillStyle=l,a.beginPath(),a.arc(c,e.y,r,0,Math.PI*2),a.fill(),a.restore(),p>.05&&r>3){let t=Math.max(1,Math.round(p*3));a.save(),a.beginPath(),a.arc(c,e.y,r*.92,0,Math.PI*2),a.clip(),a.strokeStyle=`rgba(255,247,228,${.2*p})`,a.lineWidth=Math.max(1,r*.05);for(let n=0;n<t;n++){let i=((n+.5)/t-.5)*r*1.1;a.beginPath(),a.moveTo(c+i,e.y-r*o*1.1),a.lineTo(c+i*.82,e.y+r*o*1.1),a.stroke()}a.restore()}if(v>.05&&e.isCore&&r>5){let t=(e.x*.731+e.y*.517)%(Math.PI*2),n=r*(.16+t/(Math.PI*2)*.2),i=c+Math.cos(t)*r*.38,s=e.y+Math.sin(t)*r*.38*o,l=a.createRadialGradient(i,s,0,i,s,n);l.addColorStop(0,`rgba(255,252,240,${.3*v})`),l.addColorStop(1,`rgba(255,252,240,0)`),a.save(),a.globalCompositeOperation=`lighter`,a.beginPath(),a.arc(i,s,n,0,Math.PI*2),a.fillStyle=l,a.fill(),a.restore()}if(g>.05&&r>4){let n=Math.round(g*5);for(let i=0;i<n;i++){let n=i*2.399963+(e.x+e.y)*.013,s=r*(1.02+i*37%23/23*.28),l=c+Math.cos(n)*s,u=e.y+Math.sin(n)*s*o,d=r*.09;a.beginPath(),a.fillStyle=`rgba(255,247,228,${t*.45})`,a.arc(l,u,d,0,Math.PI*2),a.fill()}}}if(_>.05){let e=Math.round(120+_*380);a.save(),a.globalCompositeOperation=`source-atop`;for(let t=0;t<e;t++){let e=t*2654435761>>>0,n=(e>>>8^t*40503)>>>0,r=e%1024/1024*i,o=n%1024/1024*i,s=.6+n%17/17*1.1,c=.05+_*.16;a.beginPath(),a.fillStyle=`rgba(255,247,228,${c})`,a.arc(r,o,s,0,Math.PI*2),a.fill()}a.restore()}let C=n(e.fluidBridge,0),w=this.dropBlobs.length;if(C>.02&&w>1){let e=i*(.1+C*.16),t=i*(.004+C*.0075),n=[];for(let e of this.dropFilaments){if(e.a>=w||e.b>=w)continue;let t=this.dropBlobs[e.a],r=this.dropBlobs[e.b];Math.hypot(r.x-t.x,r.y-t.y)/e.bornLen<=3&&n.push(e)}this.dropFilaments=n;let r=new Set;for(let e of this.dropFilaments)r.add(Math.min(e.a,e.b)+`-`+Math.max(e.a,e.b));let o=Array(w).fill(0);for(let e of this.dropFilaments)o[e.a]++,o[e.b]++;let s=new Map;for(let e=0;e<w;e++){let t=this.dropBlobs[e];if(t.strand<0)continue;let n=s.get(t.strand);n?n.push(e):s.set(t.strand,[e])}for(let t of s.values()){t.sort((e,t)=>this.dropBlobs[e].tInStrand-this.dropBlobs[t].tInStrand);for(let n=0;n+1<t.length&&!(this.dropFilaments.length>=600);n++){let i=t[n],a=t[n+1];if(o[i]>=2||o[a]>=2)continue;let s=this.dropBlobs[i],c=this.dropBlobs[a],l=Math.min(i,a)+`-`+Math.max(i,a);if(r.has(l))continue;let u=Math.hypot(c.x-s.x,c.y-s.y);if(u<.001||u>e*.8)continue;r.add(l),o[i]++,o[a]++;let d=Math.abs(c.y-s.y)>Math.abs(c.x-s.x);this.dropFilaments.push({a:i,b:a,bornLen:Math.max(1,u),sag:d?.1+Math.random()*.22:-(.08+Math.random()*.14),cross:!1})}}a.lineCap=`round`;for(let n of this.dropFilaments){let r=this.dropBlobs[n.a],i=this.dropBlobs[n.b],o=i.x-r.x,s=i.y-r.y,c=Math.hypot(o,s),l=c/n.bornLen,u=1/Math.sqrt(l);if(u<.3)continue;let d=1-Math.min(1,(c-n.bornLen*.5)/e),p=t*(.5+d*.8)*u,m=f*d*(.34+C*.5)*u,h=c*n.sag*Math.min(2,l),g=(r.x+i.x)/2,_=(r.y+i.y)/2+h;if(a.strokeStyle=`rgba(255,247,228,${m})`,a.lineWidth=p,a.beginPath(),a.moveTo(r.x,r.y),a.quadraticCurveTo(g,_,i.x,i.y),a.stroke(),l>1.6){let e=p*.42;a.strokeStyle=`rgba(255,247,228,${m*.55})`,a.lineWidth=e,a.beginPath(),a.moveTo((r.x+g)/2,(r.y+_)/2),a.quadraticCurveTo(g,_,(g+i.x)/2,(_+i.y)/2),a.stroke()}}}if(C>.02){let t=i*(.004+C*.0075),n=r(e.fluidViscosity),o=1.5+(1-n)*13,s=.55+n*.85;a.lineCap=`round`;for(let e=0;e<w;e++){let n=this.dropBlobs[e],r=Math.hypot(n.vx,n.vy);if(r<o)continue;let i=Math.min(1,(r-o)/(o*1.6)),c=n.r*(1.1+i*1.9)*s,l=-n.vx/(r||1),u=-n.vy/(r||1),d=n.x+l*c,p=n.y+u*c,m=a.createLinearGradient(n.x,n.y,d,p),h=f*.26*(.35+C*.5);m.addColorStop(0,`rgba(255,247,228,${h})`),m.addColorStop(.55,`rgba(255,247,228,${h*.34})`),m.addColorStop(1,`rgba(249,241,220,0)`),a.strokeStyle=m,a.lineWidth=t*(.55+i*1.1),a.beginPath(),a.moveTo(n.x,n.y);let g=-u,_=l,v=c*.22;a.quadraticCurveTo((n.x+d)/2+g*v,(n.y+p)/2+_*v,d,p),a.stroke()}}if(s<.85){let e=Math.round((1-s)*200),t=13*c,n=21*c,r=e=>(e%i+i)%i;for(let o=0;o<e;o++){let e=ku(Math.sin(o*12.9898)*43758.5453),s=ku(Math.sin(o*78.233)*12345.6789),c=r(e*i+this.sweatTime*t),l=r(s*i+this.sweatTime*n),u=1.2+ku(Math.sin(o*3.71)*999.1)*2.6;a.fillStyle=`rgba(255,250,242,${.3+ku(Math.sin(o*5.19))*.4})`,a.beginPath(),a.arc(c,l,u,0,Math.PI*2),a.fill()}}t.update(!1),this.deriveNormalMap()}deriveNormalMap(){let e=this.fluidDropTex;if(e)try{this.fluidNormalTex||=new g(`fluidNormals`,{width:256,height:256},this.kit.scene,!1);let t=this.dropBlobSize||512,n=e.getContext().getImageData(0,0,t,t),r=new Float32Array(65536),i=t/256;for(let e=0;e<256;e++){let a=Math.min(t-1,e*i|0);for(let o=0;o<256;o++){let s=Math.min(t-1,o*i|0);r[e*256+o]=n.data[(a*t+s)*4]/255}}let a=this.fluidNormalTex.getContext(),o=a.createImageData(256,256);for(let e=0;e<256;e++){let t=(e+256-1)%256*256,n=(e+1)%256*256,i=e*256;for(let e=0;e<256;e++){let a=(e+256-1)%256,s=(r[i+(e+1)%256]-r[i+a])*5,c=(r[n+e]-r[t+e])*5,l=1/Math.sqrt(s*s+c*c+1),u=(i+e)*4;o.data[u]=Math.round((-s*l*.5+.5)*255),o.data[u+1]=Math.round((-c*l*.5+.5)*255),o.data[u+2]=Math.round((l*.5+.5)*255),o.data[u+3]=255}}a.putImageData(o,0,0),this.fluidNormalTex.update(!1)}catch{}}viscositySpeedFactor(e){return 1-Math.max(0,Math.min(1,e))*.93}resetDropBlobs(){let e=this.fluidDropTex;e&&setTimeout(()=>{try{e.dispose()}catch{}},2e3),this.fluidDropTex=null,this.fluidDropTexSig=``;let t=this.fluidNormalTex;t&&setTimeout(()=>{try{t.dispose()}catch{}},2e3),this.fluidNormalTex=null,this.dropBlobs=[],this.dropStrands=[],this.dropFilaments=[]}applySkinLayers(){let t=this.skinGlowOn,n=this.skinWetValue,r=this.skinSweatValue;if(this.impls.size===0)return;let i=this.fluidParams,a=ml(i,r,n),o=(i.surfaceFluid??0)>.001&&((i.fluidViscosity??0)>.001||(i.fluidMilk??0)>.001)?Math.max(r,.85):r;this._lookSigCache=this._lookSig(i),this._lookCache=a;let s=this.skinMaterials(!0),c=this.sweatTargets;c.length=0;for(let l of s){let s=l;try{s._origDiffuseColor===void 0&&(s._origDiffuseColor=s.diffuseColor.clone(),s._origEmissiveColor=s.emissiveColor.clone(),s._origSpecularColor=s.specularColor.clone(),s._origSpecularPower=s.specularPower);let l=s._origDiffuseColor,u=s._origEmissiveColor,d=s._origSpecularColor,f=s._origSpecularPower,p=t?Math.min(1,l.r*1.06):l.r,m=l.g,h=t?l.b*.97:l.b;if(a.coat>.001){let t=i.fluidOpacity,n=typeof t==`number`&&Number.isFinite(t)?t:1,r=this.fluidCompat?e.COAT_CAP_COMPAT:e.COAT_CAP_SHELL,o=Math.min(r,a.coat*(.72+Math.max(0,Math.min(1,n))*.28));p=Math.min(1,p*(1-o)+.965*o),m=Math.min(1,m*(1-o)+.93*o),h=Math.min(1,h*(1-o)+.862*o)}if(a.flush>.001&&o>.001){let e=a.flush*o*.16;p=Math.min(1,p+e*1),m=Math.min(1,m+e*.12),h=Math.min(1,h+e*.1)}s.diffuseColor=new A(p,m,h);let g=d.clone(),_=f;if(n>.001&&(g=g.scale(1+n*1.2),_=Math.max(8,_*(1-n*.7))),o>.001){let e=a.specGain*Math.min(1,.55+r*.45);g=new A(a.specColor[0]*e,a.specColor[1]*e,a.specColor[2]*e),_=a.specPower}s.specularColor=g,s.specularPower=Math.max(6,_);let v=u.r,y=u.g,b=u.b;if(t){let e=1+this._sssBoost;v+=.045*e,y+=.012*e,b+=.008*e}if(n>.001){let e=n*.05;v+=e,y+=e,b+=e*1.1}if(a.sheen>.001){let e=this.fluidCompat?a.sheen*.1:a.sheen;if(v+=e*a.sheenColor[0],y+=e*a.sheenColor[1],b+=e*a.sheenColor[2],a.flush>.001){let e=a.flush*o*.1;v+=e*1,y+=e*.1,b+=e*.08}}let x=this._fluidGlowPulse();x>.001&&(v+=x*.9,y+=x*.95,b+=x*1),s.emissiveColor=new A(v,y,b),this.attachDropTexture(s,a.sheen,i),this.skinSphereValue>.001?bn(s,this.skinSphereValue,this.skinSphereKind):xn(s),o>.001&&c.push({mat:s,seed:Math.random()*Math.PI*2,base:s.emissiveColor.clone()})}catch{}}this.syncShell(r),this.ensureSkinFlow()}syncShell(e){this.fluidShell||=new xl(this.kit.scene);let t=this.fluidShell,n=e>.001;if(this.fluidCompat){this._shellSig!==-2&&(t.dispose(),this._shellSig=-2);return}let r=n?this.skinMeshes():[],i=0;for(let e of r)i=i*31+e.uniqueId|0;n||(i=-1);let a=this.fluidParams,o=this.shellLightDir(),s=bl(a,e,this.skinViscosity,this.fluidBumpSeed,o,.3+this.skinWetValue*.15);if(i!==this._shellSig){if(t.dispose(),this._shellSig=i,!n)return;if(r.length===0){this.current?L.warn(`[FLUID] 没找到皮肤材质 → 湿身壳层建不出来。材质名：`+this.allMaterialNames().join(`, `)):this._warnedNoModel||(this._warnedNoModel=!0,L.warn(`[FLUID] 尚无模型，湿身壳层待模型加载后重建`));return}t.setVariantParams(s),t.build(r),L.info(`[FLUID] 湿身壳层：皮肤网格 `+r.length+` 个 → 壳层 `+t.shellCount+` 层`);for(let e of r)try{let t=e.getBoundingInfo().boundingBox,n=t.minimumWorld,r=t.maximumWorld,i=e.getTotalVertices?e.getTotalVertices():-1;L.info(`[FLUID][壳层] "`+e.name+`" verts=`+i+` bbox=[`+n.x.toFixed(2)+`,`+n.y.toFixed(2)+`,`+n.z.toFixed(2)+`]~[`+r.x.toFixed(2)+`,`+r.y.toFixed(2)+`,`+r.z.toFixed(2)+`] size=[`+(r.x-n.x).toFixed(2)+`,`+(r.y-n.y).toFixed(2)+`,`+(r.z-n.z).toFixed(2)+`]`)}catch{}let e=new Set(r);for(let t of this.impls.values())for(let n of[t.mesh,...t.mesh.getChildMeshes()])if(!e.has(n)&&!ju(n))try{let e=n.getBoundingInfo().boundingBox,t=e.minimumWorld,r=e.maximumWorld,i=n.getTotalVertices?n.getTotalVertices():-1;L.info(`[FLUID][壳层·跳过] "`+n.name+`" verts=`+i+` size=[`+(r.x-t.x).toFixed(2)+`,`+(r.y-t.y).toFixed(2)+`,`+(r.z-t.z).toFixed(2)+`]`)}catch{}}n&&r.length!==0&&(t.apply(s),t.setOn(!0))}allMaterialNames(){return this.skinMaterials(!1).map(e=>e.name||`(unnamed)`)}shellLightDir(){let e=this.kit.scene.lights;for(let t of e){let e=t;if(e.direction&&(!e.isEnabled||e.isEnabled())){let t=e.direction.clone();if(t.lengthSquared()<1e-6)continue;return t.normalize().scale(-1)}}return new I(-.4,.8,.45).normalize()}skinMeshes(){let e=[],t=this.allowFallback(this.allMaterialNames());for(let n of this.impls.values())for(let r of[n.mesh,...n.mesh.getChildMeshes()]){if(ju(r)||(r.getTotalVertices?r.getTotalVertices():0)<=0)continue;let n=r.material,i=[];if(n?.subMaterials)for(let e of n.subMaterials)i.push(e?.name||``);else n&&i.push(n.name||``);let a=i.length>0?i:[r.name||``];a.length>0&&a.every(e=>this.isSkinMaterial(e,t,r.name||``))&&e.push(r)}let n=new Set(e.map(e=>e.uniqueId));for(let t of this.bigBodyMeshes())n.has(t.uniqueId)||(n.add(t.uniqueId),e.push(t));return e}bigBodyMeshes(){let t=[];for(let n of this.impls.values()){let r=[n.mesh,...n.mesh.getChildMeshes()];for(let n of r){if(ju(n))continue;let r=n.material,i=[];if(r?.subMaterials)for(let e of r.subMaterials)i.push(e?.name||``);else r&&i.push(r.name||``);let a=i.map(e=>(e||``).toLowerCase()).filter(Boolean);if(!a.some(t=>e.SKIN_NEVER.test(t)||e.FALLBACK_DENY.test(t)||e.SKIN_EXCLUDE.test(t))&&!a.some(e=>Cl(e)===`metal`))try{(n.getTotalVertices?n.getTotalVertices():0)>=1500&&t.push(n)}catch{}}}return t}setSkinGlow(e){this.skinGlowOn!==e&&(this.skinGlowOn=e,this.applySkinLayers(),L.info(`Skin glow → `+e))}_fluidGlowPulse(){let e=this.fluidGlowValue;if(e<=.001)return 0;if(this.fluidGlowSync)return e*(.12+.88*Hc());let t=(typeof performance<`u`?performance.now():Date.now())*.001,n=.5+e*1.9;return e*(.12+.88*(.5+.5*Math.sin(t*n*Math.PI*2)))}setSkinSphere(e,t){let n=Math.max(0,Math.min(100,e))/100,r=t===void 0?this.skinSphereKind:Math.max(0,Math.min(2,Math.round(t)));Math.abs(n-this.skinSphereValue)<1e-6&&r===this.skinSphereKind||(this.skinSphereValue=n,this.skinSphereKind=r,this.applySkinLayers(),L.info(`Skin sphere reflection → ${Math.round(n*100)}% (kind ${r})`))}setFluidGlow(e,t){let n=Math.max(0,Math.min(100,e))/100,r=t===void 0?this.fluidGlowSync:!!t;if(!(Math.abs(n-this.fluidGlowValue)<1e-6&&r===this.fluidGlowSync)){if(this.fluidGlowValue=n,this.fluidGlowSync=r,this.applySkinLayers(),n>.001)try{this.ensureSkinFlow()}catch{}L.info(`Fluid glow → ${Math.round(n*100)}% (${r?`beat sync`:`free`})`)}}accessoryId=-1;accessoryIds=new Set;accessoryAlphaWarnAt=0;_skeletonOf(e){let t=e.metadata;return t?.skeleton??e.skeleton??(t?.meshes??e.getChildMeshes()).map(e=>e.skeleton).find(e=>!!e)??null}attachModelToBone(e,t,n){let r=this.impls.get(e);if(!r)return L.warn(`Accessory: 附件模型不存在（id ${e}）`),{ok:!1,bone:``,msg:`附件模型不存在（id ${e}）`};let i=null,a=``;if(n!==void 0&&n>=0){let e=this.impls.get(n);e&&e.mesh!==r.mesh?(i=e.mesh,a=`#${n}`):L.warn(`Accessory: 指定的宿主 id ${n} 不可用（不存在或就是自己）`)}if(!i){let e=this.current;e&&e.mesh!==r.mesh&&(i=e.mesh,a=`#${this.currentModelId}`)}if(!i){for(let[e,t]of this.impls)if(t.mesh!==r.mesh){i=t.mesh,a=`#${e}`;break}}if(!i)return L.warn(`Accessory: 场景里没有其它模型可作宿主（请先加载角色模型）`),{ok:!1,bone:``,msg:`场景里没有其它模型可作宿主：请先加载角色模型`};let o=this._skeletonOf(i);if(!o||o.bones.length===0)return L.warn(`Accessory: 宿主骨架不可用`),{ok:!1,bone:``,msg:`宿主骨架不可用`};let s=null;if(t&&(s=o.bones.find(e=>e.name===t)??null),!s)for(let e of[`全ての親`,`センター`,`グルーブ`]){let t=o.bones.find(t=>t.name===e);if(t){s=t;break}}if(s||=o.bones.find(e=>!e.getParent())??o.bones[0]??null,!s)return L.warn(`Accessory: 宿主骨架里找不到可用骨骼`),{ok:!1,bone:``,msg:`宿主骨架里找不到可用骨骼`};try{return r.mesh.attachToBone(s,i),this.accessoryId=e,this.accessoryIds.add(e),L.info(`Accessory: 模型 ${e} 已挂到宿主 ${a} 的骨骼「${s.name}」`),{ok:!0,bone:s.name,msg:`已挂到宿主 ${a} 的「${s.name}」`}}catch(e){return L.warn(`Accessory attach failed: `+e),{ok:!1,bone:``,msg:`挂载失败：`+e}}}setAccessoryAlpha(e){let t=Math.max(0,Math.min(100,e))/100,n=this.impls.get(this.accessoryId);if(!n){let e=Date.now();e-this.accessoryAlphaWarnAt>3e3&&(this.accessoryAlphaWarnAt=e,L.warn(`Accessory alpha: 尚未挂载附件 —— 先在「已加载模型」列表点该行的 🔗`));return}let r=0;for(let e of[n.mesh,...n.mesh.getChildMeshes()]){let n=e.material?.subMaterials??(e.material?[e.material]:[]);for(let e of n){let n=e;typeof n.alpha==`number`&&(n.alpha=t,n.hasAlpha=t<.999,typeof n.markAsDirty==`function`&&n.markAsDirty(15),r++)}}L.info(`Accessory alpha → ${Math.round(t*100)}%（${r} 个材质）`)}detachAccessory(){let e=this.impls.get(this.accessoryId);if(!e)return{ok:!1,msg:`没有已挂载的附件`};try{let t=e.mesh;return typeof t.detachFromBone==`function`&&t.detachFromBone(!0),L.info(`Accessory: 模型 ${this.accessoryId} 已解除挂载`),this.accessoryIds.delete(this.accessoryId),this.accessoryId=-1,{ok:!0,msg:`已解除附件挂载`}}catch(e){return{ok:!1,msg:`解除失败：`+e}}}setSkinWet(e){let t=Math.max(0,Math.min(100,e))/100;Math.abs(t-this.skinWetValue)<1e-6||(this.skinWetValue=t,this.applySkinLayers(),L.info(`Skin wet → ${Math.round(this.skinWetValue*100)}%`))}setSkinSweat(e,t){let n=this.skinSweatValue>.001,r=Math.max(0,Math.min(100,e))/100,i=Math.max(0,Math.min(100,t))/100;if(!(Math.abs(r-this.skinSweatValue)<1e-6&&Math.abs(i-this.skinViscosity)<1e-6)){if(this.skinSweatValue=r,this.skinViscosity=i,n&&this.skinSweatValue<=.001){try{this.fluidShell?.dispose()}catch{}this._shellSig=-1}!n&&this.skinSweatValue>.001&&(this.fluidBumpSeed=Math.random()*256),this.applySkinLayers(),L.info(`Skin sweat → ${Math.round(this.skinSweatValue*100)}% (viscosity ${Math.round(this.skinViscosity*100)}%)`)}}applyFluidUvDrift(){if(!this.fluidCompat||!this.fluidOn||!this.fluidDropTex)return;let e=this.fluidParams,t=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,n=e=>Math.max(0,Math.min(1,e)),r=n(t(e.fluidSlowFlow,0)*.5),i=n(t(e.fluidWave,0)*.5),a=n(t(e.fluidPulse,0)*.5);if(r<.001&&i<.001)return;let o=this.sweatTime,s=this._repaintInterval,c=r*.005*(1+a*.45*Math.sin(o*1.4)),l=Math.sin(o*.9)*i*.006,u=this.fluidDropTex;u.vOffset-=c*s,u.uOffset+=l*s,u.uOffset>1?--u.uOffset:u.uOffset<-1&&(u.uOffset+=1),u.vOffset>1?--u.vOffset:u.vOffset<-1&&(u.vOffset+=1),this.fluidNormalTex&&(this.fluidNormalTex.uOffset=u.uOffset,this.fluidNormalTex.vOffset=u.vOffset)}ensureSkinFlow(){if(!(this.skinGlowOn||this.skinWetValue>.001||this.skinSweatValue>.001)){this.skinFlowObserver&&=(this.skinFlowObserver.remove(),null);let e=(this.fluidParams?.surfaceFluid??0)>.001;this.fluidDropTex&&!e&&this.resetDropBlobs(),this._perfReset();return}if(!this.skinFlowObserver){try{let e=this.kit.scene;this.skinFlowObserver=e.onBeforeRenderObservable.add(()=>{let t=e.getEngine().getDeltaTime()/1e3;this.sweatTime+=t,this._perfSample(t);try{this.fluidShell&&this.fluidShell.setTime(this.sweatTime)}catch{}if(this.skinRepaintAccum+=t,this.skinRepaintAccum>=this._repaintInterval){if(this.skinRepaintAccum=0,!(this.skinGlowOn||this.skinWetValue>.001||this.skinSweatValue>.001)){this.skinFlowObserver?.remove(),this.skinFlowObserver=null,this.resetDropBlobs();return}this.repaintSkinBase(),this.applyFluidUvDrift()}})}catch(e){L.warn(`Skin flow register failed: `+e)}this.reapplyLookPreset()}}repaintSkinBase(){let t=this.skinGlowOn,n=this.skinWetValue,r=this.skinSweatValue,i=this.fluidParams,a=(i.surfaceFluid??0)>.001&&((i.fluidViscosity??0)>.001||(i.fluidMilk??0)>.001)?Math.max(r,.85):r,o=this._lookSig(i);(o!==this._lookSigCache||!this._lookCache)&&(this._lookSigCache=o,this._lookCache=ml(i,r,n));let s=this._lookCache;for(let o of this.skinMaterials(!0)){let c=o;try{if(c._origSpecularColor===void 0)continue;let o=c._origDiffuseColor,l=c._origEmissiveColor,u=c._origSpecularColor,d=c._origSpecularPower,f=t?Math.min(1,o.r*1.06):o.r,p=o.g,m=t?o.b*.97:o.b;if(s.coat>.001){let t=i.fluidOpacity,n=typeof t==`number`&&Number.isFinite(t)?t:1,r=this.fluidCompat?e.COAT_CAP_COMPAT:e.COAT_CAP_SHELL,a=Math.min(r,s.coat*(.72+Math.max(0,Math.min(1,n))*.28));f=Math.min(1,f*(1-a)+.965*a),p=Math.min(1,p*(1-a)+.93*a),m=Math.min(1,m*(1-a)+.862*a)}if(s.flush>.001&&a>.001){let e=s.flush*a*.16;f=Math.min(1,f+e),p=Math.min(1,p+e*.12),m=Math.min(1,m+e*.1)}c.diffuseColor=new A(f,p,m);let h=u.clone(),g=d;if(n>.001&&(h=h.scale(1+n*1.2),g=Math.max(8,g*(1-n*.7))),a>.001){let e=s.specGain*Math.min(1,.55+r*.45);h=new A(s.specColor[0]*e,s.specColor[1]*e,s.specColor[2]*e),g=s.specPower}c.specularColor=h,c.specularPower=Math.max(6,g);let _=l.r,v=l.g,y=l.b;if(t){let e=1+this._sssBoost;_+=.045*e,v+=.012*e,y+=.008*e}if(n>.001){let e=n*.05;_+=e,v+=e,y+=e*1.1}if(s.sheen>.001){let e=this.fluidCompat?s.sheen*.1:s.sheen;if(_+=e*s.sheenColor[0],v+=e*s.sheenColor[1],y+=e*s.sheenColor[2],s.flush>.001){let e=s.flush*a*.1;_+=e,v+=e*.1,y+=e*.08}}let b=this._fluidGlowPulse();b>.001&&(_+=b*.9,v+=b*.95,y+=b*1),c.emissiveColor=new A(_,v,y),this.attachDropTexture(c,s.sheen,this.fluidParams),this.skinSphereValue>.001?bn(c,this.skinSphereValue,this.skinSphereKind):xn(c)}catch{}}this.reapplyLookPreset()}reapplyLookPreset(){let e=Ul();if(e&&e!==`off`&&this._lookMats.length)try{Wl(this.kit,e,this._lookMats)}catch(e){L.warn(`reapplyLookPreset failed: `+e)}}attachDropTexture(e,t,n){let r=e,i=(n.surfaceFluid??0)>.001;if(r._origEmissiveTexture===void 0&&(r._origEmissiveTexture=r.emissiveTexture??null),r._origBumpTexture===void 0&&(r._origBumpTexture=r.bumpTexture??null),i&&t>.001){let e=this.buildFluidDropTexture(n);if(e&&r.emissiveTexture!==e){r.emissiveTexture=e;let i=r,a=typeof n.fluidOpacity==`number`&&Number.isFinite(n.fluidOpacity)?Math.max(0,Math.min(1,n.fluidOpacity)):.6,o=this.fluidCompat?.62:1.15,s=this.fluidCompat?(.3+t*.12)*(.62+a*.62):(.52+t*.55)*(.62+a*.55);i.emissiveTextureIntensity=Math.min(o,s),i.useEmissiveAsIllumination=!1,this.fluidNormalTex&&r.bumpTexture!==this.fluidNormalTex&&(r.bumpTexture=this.fluidNormalTex,r.bumpTexture.level=1.4)}}else r.emissiveTexture!==r._origEmissiveTexture&&(r.emissiveTexture=r._origEmissiveTexture??null),r.bumpTexture!==r._origBumpTexture&&(r.bumpTexture=r._origBumpTexture??null)}fluidOn=!1;fluidForceAll=!1;fluidHairOn=!1;fluidCompat=!1;fluidParams={...cl.semen,fluidSeed:Math.random()*256};fluidDropTex=null;fluidDropTexSig=``;fluidNormalTex=null;dropBlobs=[];dropStrands=[];dropFilaments=[];dropBlobSize=512;_perfAccum=0;_perfFrames=0;_perfLowStreak=0;_perfHighStreak=0;_perfTier=0;_repaintInterval=.15;_lookSigCache=``;_lookCache=null;_lookSig(e){return[e.fluidViscosity,e.fluidGloss,e.fluidFlush,e.fluidBead,e.fluidRill,e.fluidContact,e.fluidSheet,e.fluidDrip,e.fluidStiff,e.fluidTrail,e.fluidFlow,e.fluidWeb,e.fluidBridge,e.fluidFoam,e.fluidMilk,e.fluidIride,e.fluidRivulet,e.fluidSplash,e.fluidSalt,e.fluidDew,e.fluidOpacity,e.fluidTint,e.fluidContrast,e.fluidPatchSize,e.fluidPatchEdge,e.fluidFineBead,e.fluidStretch,e.fluidGap,e.fluidSheen,e.fluidCaustic,e.fluidBubble,e.fluidBacklight,e.fluidIridesce2,e.fluidSeedScale,e.fluidThickness,e.fluidGrain,this.skinSweatValue,this.skinWetValue].join(`,`)}_perfSample(e){if(!(e>0)||e>.5||(this._perfAccum+=e,this._perfFrames++,this._perfAccum<1))return;let t=this._perfFrames/this._perfAccum;this._perfAccum=0,this._perfFrames=0,t<25?(this._perfLowStreak++,this._perfHighStreak=0):t>48?(this._perfHighStreak++,this._perfLowStreak=0):(this._perfLowStreak=0,this._perfHighStreak=0);let n=this._perfTier;this._perfLowStreak>=2&&this._perfTier<2?this._perfTier++:this._perfHighStreak>=3&&this._perfTier>0&&this._perfTier--,this._perfTier!==n&&this._applyPerfTier(t)}_applyPerfTier(e){this._repaintInterval=this._perfTier===0?.15:this._perfTier===1?.22:.32,L.info(`[PERF] 档位 → `+this._perfTier+`（实测 `+e.toFixed(1)+`fps；重涂 `+this._repaintInterval.toFixed(2)+`s）`)}_perfReset(){this._perfAccum=0,this._perfFrames=0,this._perfLowStreak=0,this._perfHighStreak=0,this._perfTier=0,this._repaintInterval=.15}fluidTargets=[];fluidObserver=null;static SKIN_INCLUDE=/(素体|肌|肌色|肌肤|皮膚|皮肤|裸|身体|全身|胴体|上半身|下半身|からだ|はだ|顔|颜|脸|頬|ほほ|(?:^|[^a-z])(?:skin|skinbody|face|body|bdy|hada|karada|head|yanbai|yanbai2|hadairo|fce|fcp|fhp)(?:[^a-z]|$))/i;static SKIN_EXCLUDE=/(hair|髪|髮|ヘア|bangs|eye|ehl|ebs|目|眼|瞳|eyebrow|eyelash|眉|睫|lace|dress|服|shoe|boot|靴|shoes|skirt|裙|panty|靴下|hir|tooth|歯|齿|牙|tongue|舌|clo|cloth|coat|jacket|shirt|pants|bra|pantie|swimsuit|水着|uniform|制服|glove|手袋|sock|ribbon|リボン|bow|蝶|accessory|アクセ|jewelry|宝石|earring|イヤリング|necklace|ネックレス|bracelet|ブレス|hat|帽|cape|マント|マフラー|coat|コート|ジャケ|シャツ|パンツ|ブラ|パンテ|armor|鎧|甲|weapon|武器|sword|刀|gun|銃|mecha|メカ|robot|ロボ|wing|翼|tail|しっぽ|horn|角|ear|耳|animal|獣|belt|ベルト|chain|チェーン|ring|schuh|衣|装|布|饰|褲|裤|袜|襪|带|帶|袖|鞋|包|圈|環|钥匙|锁|錠|头饰|髪飾|お守り|披肩|マント|stole|scarf|スカーフ|neck|ネック)/i;static SKIN_HAIR=/(hair|髪|髮|ヘア|bangs|カミ|かみ|かみのけ|髪の毛|毛髪|kami_?hair|前髪|まえがみ)/i;static SKIN_NEVER=/(eye|ehl|ebs|hitomi|目|眼|瞳|eyebrow|eyelash|mayu|眉|睫|tooth|歯|齿|牙|tongue|舌|liner|line_?eye|シロ|しろ_?め|shiro_?eye|白目|黒目|くろめ|インク|ink|まゆ|まつげ|まゆげ|マユ|マツゲ|リップ|唇|くちびる|口紅|マスカラ|mascara|アイシャドウ|アイライン|チーク|メイク|makeup)/i;static FALLBACK_DENY=/(裙|スカート|skirt|裤|パンツ|pants|short|短裤|靴|鞋|shoes|boot|服|衣|上着|下着|dress|shirt|blouse|袖|sleeve|coat|jacket|披肩|マント|stole|scarf|スカーフ|マフラー|领带|ネクタイ|tie|帽|hat|cap|头饰|髪飾|hair\s*acc|ネックレス|necklace|イヤリング|earring|ブレスレット|bracelet|钥匙|锁|錠|key|lock|圈|环|リング|ring|翼|wing|尾巴|しっぽ|tail|角|horn|武器|weapon|刀|sword|枪|gun|铳|盾|shield|armor|鎧|甲|belt|ベルト|手套|glove|手袋|袜|sock|靴下|panty|下着|bra|ribbon|リボン|リボン|蝴蝶结|bow|外套|风衣|斗篷|内搭|背心|吊带|围巾|胸罩|内衣|项链|手镯|徽章|眼镜|腰带|皮带|项圈|耳环|和服|浴衣|水手服|制服|メイド|セーラー|エプロン|apron|bloomers|stocking|tights|leggings|hoodie|sweater|vest|corset|underwear|shawl|poncho|sandal|slipper|sandalias|cloak|robe|kimono|yukata|sailor|maid|bustier|camisole|garter|袜裤|丝袜|連衣|一體|一体化|泳衣|泳装|礼服|洋装|旗袍|马甲|大衣|羽绒|棉衣|pvc|leather|皮革|金属|金属件|metal|gold|silver|chain|チェーン|ピアス|指輪|ゆびわ|かんざし|簪|かんざし|ヘッドホン|headphone|ゴーグル|goggle|マスク|mask|サングラス|sunglasses|ネクタイピン|カフス|ブローチ|brooch|バッジ|badge|メダル|medal)/i;static SKIN_STRONG=/(皮肤|皮膚|肌色|肌肤|肌|素体|体表|裸体|裸|身体|全身|胴体|上半身|下半身|からだ|はだ|顔|颜|脸|頬|ほほ|yanbai|bai2|baise|(?:^|[^a-z])(?:face|body|skin)(?:[^a-z]|$))/i;static SKIN_PART=/(?:^|[_\.\-\s])(?:head|face|neck|torso|body|leg|thigh|calf|shin|foot|feet|arm|hand)(?:[_\.\-\s]|\d|$)/i;static SKIN_PART_ZH=/^(?:头|頭|脸|顔|颈|脖子|躯干|身体|腿|大腿|小腿|胫|胫骨|脚|足|脚背|脚趾|手|手臂|胳膊)(?:[_\.\-\s]?\d*)?$/i;static SKIN_MESH_HINT=/(?:^|[_\.\-\s])(?:body|skin|face|head|neck|torso|leg|thigh|calf|shin|foot|feet|arm|hand)(?:[_\.\-\s]\w+|\d+|$)/i;static SKIN_MESH_ZH=/(?:身体|素体|躯干|上半身|下半身|大腿|小腿|脚背|脚趾|足部|手臂|手掌|头部|脸部|面部|身体皮肤)/i;isSkinMaterial(t,n=!1,r=``){let i=(t||``).toLowerCase();if(!i){if(!r)return!1;let t=r.toLowerCase();return!e.FALLBACK_DENY.test(t)&&!e.SKIN_NEVER.test(t)&&(e.SKIN_MESH_HINT.test(t)||e.SKIN_MESH_ZH.test(t))}if(i.includes(`__fluidshell`)||e.SKIN_NEVER.test(i))return!1;if(e.SKIN_HAIR.test(i))return this.fluidHairOn;if(/^(体|身体|胴体|素体|体表|からだ|はだ|肌|躯幹|躯干|body|skin|足|手|腕|指|腿|脚|太もも|ふくらはぎ|かかと|足首|手首|leg|foot|arm|hand)$/.test(i))return!0;if(e.FALLBACK_DENY.test(i))return!1;if(e.SKIN_STRONG.test(i))return!0;if(this.fluidForceAll)return!e.SKIN_EXCLUDE.test(i);if(jl(i))return!0;let a=Cl(i);if(a!==null&&a!==`body`&&a!==`face`)return!1;if(e.SKIN_PART.test(i)||e.SKIN_PART_ZH.test(i))return!0;if(e.SKIN_EXCLUDE.test(i))return!1;if(e.SKIN_INCLUDE.test(i))return!0;if(r){let t=r.toLowerCase();if(!e.FALLBACK_DENY.test(t)&&!e.SKIN_NEVER.test(t)&&(e.SKIN_MESH_HINT.test(t)||e.SKIN_MESH_ZH.test(t)))return!0}return n}noWhitelistSkinHit(t){return!t.some(t=>{let n=(t||``).toLowerCase();return!e.SKIN_NEVER.test(n)&&!e.FALLBACK_DENY.test(n)&&e.SKIN_STRONG.test(n)})}allowFallback(t){return this.noWhitelistSkinHit(t)?!t.some(t=>e.FALLBACK_DENY.test((t||``).toLowerCase())):!1}static COAT_CAP_COMPAT=.16;static COAT_CAP_SHELL=.72;static BUMP_UNSAFE=/(skirt|裙|dress|服|cloth|clo|布|衣|透明|alpha|hair|髪|髮|ヘア|eye|目|眼|ribbon|リボン|蝴蝶|bow|panty|下着|sock|袜|襪|shoe|靴|glove|手袋)/i;isSafeForDropTexture(t){try{let n=t,r=(n.name||``).toLowerCase();return!(e.BUMP_UNSAFE.test(r)||typeof n.alpha==`number`&&n.alpha<.999||typeof n.needAlphaBlending==`function`&&n.needAlphaBlending()||typeof n.needAlphaTesting==`function`&&n.needAlphaTesting()||n.hasAlpha===!0)}catch{return!1}}_lastDiagSig=``;logMaterialDiagnostics(e){try{let t=[],n=new Set;for(let r of[e,...e.getChildMeshes()]){if(ju(r))continue;let e=r.material;if(e?.subMaterials&&e.subMaterials.length>0)for(let i of e.subMaterials)i&&!n.has(i)&&(n.add(i),t.push({mat:i,name:i.name||``,meshName:r.name||``}));else e&&!n.has(e)&&(n.add(e),t.push({mat:e,name:e.name||``,meshName:r.name||``}))}let r=t.length+`|`+t.map(e=>e.name).join(`,`);if(r===this._lastDiagSig)return;this._lastDiagSig=r;let i=this.allowFallback(t.map(e=>e.name));L.info(`[FLUID][诊断] 共 `+t.length+` 个材质，皮肤判定模式=`+(i?`宽松兜底`:`白名单严格`));let a=[];for(let e of t){let t=e.mat,n=!1,r=!1;try{n=typeof t.needAlphaBlending==`function`&&t.needAlphaBlending()}catch{}try{r=typeof t.needAlphaTesting==`function`&&t.needAlphaTesting()}catch{}let o=this.isSkinMaterial(e.name,i,e.meshName),s=this.isSafeForDropTexture(e.mat);a.push(`"`+(e.name||`(unnamed)`)+`" skin=`+o+` preset=`+Ml(e.name)+` safe=`+s+` blend=`+n+` test=`+r+` alpha=`+(typeof t.alpha==`number`?t.alpha.toFixed(2):`?`)+` hasAlpha=`+(t.hasAlpha===!0)+` noLight=`+(t.disableLighting===!0))}L.info(`[FLUID][诊断] 明细：`+a.join(` | `))}catch{}}applyFluidToModel(t){let n=[...this.impls.values()].find(e=>e.model===t);if(!n){L.warn(`[FLUID] applyFluidToModel: impl not found`);return}this.fluidShaderCheckDone=!1;let r=n.mesh,i=this.kit.scene,a=n.boneCount??r.skeleton?.bones?.length??60;if(this.fluidCompat||a>Au){let e=this.fluidCompat;this.fluidCompat=!0,(!e||a>Au)&&L.warn(`[FLUID] 模型骨骼 `+a+` > 500，FLUID 液滴 shader 装不下，走材质层兼容湿身`),this.skinSweatValue=Math.max(this.skinSweatValue,.8),this.skinViscosity=Math.min(Math.max(this.skinViscosity,.6),1),this.logMaterialDiagnostics(r),this.applySkinLayers();let t=this.skinMaterials(!0).length;L.info(`[FLUID] 材质层湿身：命中皮肤材质 `+t+` 个（贴图只挂这些）`);try{window.AndroidBridge?.pushEvent(`fluidApplied`,JSON.stringify({ok:!0,compat:!0,applied:t,total:t,bones:a}))}catch{}return}this.fluidCompat=!1;let o=new Set(this.skinMeshes().map(e=>e.uniqueId)),s=[];for(let e of[r,...r.getChildMeshes()]){if(ju(e))continue;let t=e.material;t?.subMaterials&&t.subMaterials.length>0?t.subMaterials.forEach((t,n)=>{t&&s.push({mesh:e,mat:t,index:n,isMulti:!0})}):t&&s.push({mesh:e,mat:t,index:-1,isMulti:!1})}L.info(`[FLUID] applyFluidToModel: mesh=`+r.name+`, boneCount=`+a+`, totalMaterials=`+s.length+`, forceAll=`+this.fluidForceAll);let c=s.map(e=>e.mat.name||``),l=this.allowFallback(c);L.info(`[FLUID] 皮肤判定模式=`+(l?`宽松兜底(无白名单命中)`:`白名单严格(只作用皮肤)`));for(let e of s){let t=e.mat;L.info(`[FLUID]   "`+(t.name||`(unnamed)`)+`" → skin=`+this.isSkinMaterial(t.name||``,l))}let u=0;(e=>{for(let t of s){if(this.fluidTargets.find(e=>e.mesh===t.mesh&&e.subIndex===t.index)){u++;continue}let n=t.mat;if(e(t,n.name||``))try{let e=new dl(`fluid_`+t.mesh.uniqueId+`_`+t.index,i,n.diffuseTexture??null,a);for(let t of Object.keys(this.fluidParams))e.setParam(t,this.fluidParams[t]);let r=t.mesh.material;t.isMulti&&r?.subMaterials?r.subMaterials[t.index]=e:t.mesh.material=e,this.fluidTargets.push({mesh:t.mesh,subIndex:t.index,origMat:t.mat,fluidMat:e}),u++,L.info(`[FLUID]   ✓ applied FluidMaterial to "`+(n.name||`?`)+`"`)}catch(e){L.warn(`[FLUID]   ✗ FAILED "`+(n.name||`?`)+`": `+e)}}})((e,t)=>!o.has(e.mesh.uniqueId)&&this.isSkinMaterial(t,l,e.mesh.name||``)),u===0&&(L.warn(`[FLUID] 0 命中皮肤材质 → 不挂载（拒绝兜底挂到衣物上，避免裙子炸开）。材质名：`+c.join(`, `)),this.current?.model===t&&o.size===0&&setTimeout(()=>{this.current?.model!==t||!this.fluidOn||this.fluidParams.surfaceFluid<=.001||this.fluidTargets.length===0&&(L.info(`[FLUID] 首轮 0 命中 → 延迟重试一次皮肤材质识别`),this.invalidateMatCache(),this.applyFluidToModel(t))},180)),this.ensureFluidObserver(),this.invalidateMatCache(),L.info(`[FLUID] params: `+JSON.stringify(this.fluidParams)),L.info(`[FLUID] DONE: mixed-mesh material targets=`+u+`, totalTargets=`+this.fluidTargets.length+`, shellMeshes=`+o.size);try{let t=[];for(let n of s){let r=n.mat.name||``;if(!r||this.isSkinMaterial(r,l))continue;let i=r.toLowerCase();(e.FALLBACK_DENY.test(i)||e.SKIN_EXCLUDE.test(i))&&t.push(r)}t.length>0&&L.info(`[FLUID][衣物·已否决] `+t.length+` 个 → `+t.join(`, `))}catch{}try{window.AndroidBridge?.pushEvent(`fluidApplied`,JSON.stringify({ok:u>0||o.size>0,fallback:!1,applied:u,shells:o.size,total:s.length}))}catch{}}removeFluidFromModel(e){let t=[...this.impls.values()].find(t=>t.model===e);if(!t)return;let n=[];for(let e of this.fluidTargets)if(e.mesh===t.mesh||t.mesh.getChildMeshes().includes(e.mesh)){try{let t=e.mesh.material;e.subIndex>=0&&t?.subMaterials?t.subMaterials[e.subIndex]=e.origMat:e.mesh.material=e.origMat}catch{}try{e.fluidMat.dispose()}catch{}}else n.push(e);this.fluidTargets=n,this.invalidateMatCache(),this.fluidTargets.length===0&&this.fluidObserver&&(this.fluidObserver.remove(),this.fluidObserver=null)}setFluidForceAll(e){this.fluidForceAll=e,this.invalidateMatCache(),L.info(`[FLUID] forceAll=`+e),e&&!this.fluidCompat&&this.current&&(this.fluidShell&&this._shellSig>=0&&this.fluidShell.shellCount>0?this.applySkinLayers():this.fluidTargets.length===0&&this.applyFluidToModel(this.current.model))}setFluidHair(e){this.fluidHairOn!==e&&(this.fluidHairOn=e,this.invalidateMatCache(),L.info(`[FLUID] 全身湿身·含头发=`+e),(this.skinSweatValue>.001||this.skinWetValue>.001)&&this.applySkinLayers())}setFluidDebug(e){L.info(`[FLUID] debugMagenta=`+e+`, targets=`+this.fluidTargets.length);for(let t of this.fluidTargets)t.fluidMat.setDebug(e)}fluidClock=0;fluidShaderCheckDone=!1;ensureFluidObserver(){if(this.fluidObserver||this.fluidTargets.length===0)return;let e=this.kit.scene;this.fluidShaderCheckDone=!1,this.fluidObserver=e.onBeforeRenderObservable.add(()=>{if(this.fluidTargets.length===0)return;let t=e.getEngine().getDeltaTime()/1e3;this.fluidClock+=t;for(let t of this.fluidTargets)try{t.fluidMat.updateTime(e,this.fluidClock)}catch{}if(!this.fluidShaderCheckDone){let e=[],t=0;for(let n of this.fluidTargets){if(!n.fluidMat.getEffect())continue;t++;let r=n.fluidMat.getCompileError();r&&e.push(r)}e.length>0?(this.fluidShaderCheckDone=!0,this.fallbackFluidToEmissive(`[FLUID] shader 编译失败 x`+e.length+`: `+e[0].slice(0,200))):t===this.fluidTargets.length&&this.fluidTargets.length>0&&(this.fluidShaderCheckDone=!0)}})}removeFluidAll(){for(let e of this.fluidTargets){try{let t=e.mesh.material;e.subIndex>=0&&t?.subMaterials?t.subMaterials[e.subIndex]=e.origMat:e.mesh.material=e.origMat}catch{}try{e.fluidMat.dispose()}catch{}}this.fluidTargets=[],this.invalidateMatCache()}fallbackFluidToEmissive(e){L.error(e),this.removeFluidAll(),this.fluidOn=!1,this.skinSweatValue=Math.max(this.skinSweatValue,.6),this.skinViscosity=.8,this.applySkinLayers(),L.warn(`[FLUID] 已回退到材质级湿身（兼容模式，不依赖 shader）`);try{window.AndroidBridge?.pushEvent(`fluidApplied`,JSON.stringify({ok:!1,fallback:!0,applied:0,total:0,reason:e.slice(0,200)}))}catch{}}setFluidParam(e,t){if(!(e in this.fluidParams)){let t=Object.keys(this.fluidParams),n=t.filter(t=>t.startsWith(e.slice(0,4))||e.startsWith(t.slice(0,4))).slice(0,4);L.warn(`[FLUID] 未知参数名 "`+e+`"（已忽略）`+(n.length?`，是否想用：`+n.join(` / `):``)+`。可用参数共 `+t.length+` 个`);return}if(this.fluidParams[e]=t,e===`surfaceFluid`&&this.fluidParams.surfaceFluid<=.001){this.fluidOn=!1,this.removeFluidAll(),this.applySkinLayers();try{this.fluidShell?.dispose()}catch{}this._shellSig=-1,this.invalidateMatCache(),this.resetDropBlobs(),this.fluidShaderCheckDone=!1,L.info(`[FLUID] surfaceFluid=0 → 已完整还原原材质并清理湿身壳层`);return}if(this.fluidParams.surfaceFluid>.001){if(this.fluidOn=!0,this.fluidCompat)this.applySkinLayers();else if(this.current&&this.fluidShell&&this._shellSig>=0&&this.fluidShell.shellCount>0)this.applySkinLayers();else if(this.fluidTargets.length===0&&this.current)this.applyFluidToModel(this.current.model);else if(this.fluidTargets.length===0&&!this.current){this._warnedNoModel||(this._warnedNoModel=!0,L.warn(`[FLUID] 开启湿身但尚未加载模型（本次回放中的重复提示已合并）`));try{window.AndroidBridge?.pushEvent(`fluidApplied`,JSON.stringify({ok:!1,fallback:!1,applied:0,total:0,reason:`nomodel`}))}catch{}}}for(let n of this.fluidTargets)n.fluidMat.setParam(e,t);this.fluidTargets.length>0&&(this.skinSweatValue>.001||this.skinWetValue>.001)&&this.applySkinLayers()}getFluidParams(){return{...this.fluidParams}}setFluidPreset(e){let t=cl[e];if(!t){L.warn(`Unknown fluid preset: `+e);return}this.fluidParams={...t,fluidSeed:this.fluidParams.fluidSeed??Math.random()*256},this.fluidOn=(t.surfaceFluid||0)>.001;try{window.AndroidBridge?.pushEvent(`fluidPresetApplied`,JSON.stringify({preset:e,params:{...this.fluidParams}}))}catch{}for(let t of this.fluidTargets)t.fluidMat.setPreset(e);if(!this.fluidOn){this.removeFluidAll();try{this.fluidShell?.dispose()}catch{}this._shellSig=-1,this.invalidateMatCache(),this.resetDropBlobs(),L.info(`Fluid preset → `+e+`（已还原原材质）`);return}!this.fluidCompat&&this.current&&this.fluidShell&&this._shellSig>=0&&this.fluidShell.shellCount>0?(this.skinSweatValue=Math.max(this.skinSweatValue,.8),this.fluidBumpSeed=Math.random()*256,this.applySkinLayers()):!this.fluidCompat&&this.fluidTargets.length===0&&this.current?this.applyFluidToModel(this.current.model):(this.skinSweatValue=Math.max(this.skinSweatValue,.8),this.fluidBumpSeed=Math.random()*256,this.applySkinLayers()),L.info(`Fluid preset → `+e)}allMats(){return this.skinMaterials(!1)}matsMatching(e){let t=e.source+`|`+String(e.flags)+`|`+this._matCacheVersion,n=this._matMatchCache.get(t);if(n)return n;let r=this.allMats().filter(t=>t&&e.test(String(t.name||``)));return this._matMatchCache.set(t,r),r}setOutline(e,t,n){let r=[.02,.02,.03];try{let o=JSON.parse(t||`{}`);if(o&&typeof o==`object`)r=[Number(o.r)||0,Number(o.g)||0,Number(o.b)||0]}catch{}let w=Math.max(.1,Math.min(6,Number.isFinite(n)?n:1)),ms=[],seen=new Set();for(let t of this.impls.values())for(let i of t.mesh.getDescendants()){let t=i;if(t&&t.getScene)try{typeof t.disableEdgesRendering==`function`&&t.disableEdgesRendering();let o=t.material;if(o&&typeof o.outlineWidth==`number`&&!seen.has(o)){seen.add(o),o._mmdToonOrig||(o._mmdToonOrig={renderOutline:!!o.renderOutline,outlineWidth:o.outlineWidth,outlineColor:o.outlineColor?[o.outlineColor.r,o.outlineColor.g,o.outlineColor.b]:null,outlineAlpha:o.outlineAlpha}),ms.push(o)}}catch{}}let any=ms.some(o=>o._mmdToonOrig.renderOutline),face=/eye|mouth|mayu|brow|skinhi|skinalpha|shape|tooth|tongue|lash|眉|目|口|歯|舌|瞳|睫/i,c=0;for(let o of ms){if(e){let on=any?o._mmdToonOrig.renderOutline:!face.test(String(o.name||``));o.renderOutline=on,on&&(o.outlineWidth=w,o.outlineColor&&(o.outlineColor.r=r[0],o.outlineColor.g=r[1],o.outlineColor.b=r[2]),o.outlineAlpha=1,c++)}else o.renderOutline=!1}L.info(`Outline → `+e+` (`+c+` toon materials)`)}setSkinSSS(e){this._sssBoost=Math.max(0,Math.min(100,e))/100,this.applySkinLayers(),L.info(`Skin SSS → `+e)}_sssBoost=0;setLookPreset(e,t,n){Jl(t),Yl(n);let r=t?this.skinMaterials(!1):this.skinMaterials(!0,!0),i=Wl(this.kit,e,r);return this.applyLookRim(e),this._lookMats=r,i}applyLookRim(e){let t=Ql(e);if(this.kit){if(e===`off`||!t.intensity)try{Zl(this.kit,!1,0,0)}catch{}else try{Zl(this.kit,!0,t.intensity,t.warmth)}catch{}}}_lookMats=[];switchLookPreset(e,t,n){return ql(this._lookMats),this._lookMats=[],this.setLookPreset(e,t,n)}getLookPreset(){return Ul()??`off`}setFigureShade(e,t,n){if(!e||e===`off`){Cu(!1),xu(1);let e=this.skinMaterials(!0,!0),t=bu(this.kit,`off`,e,1);return this._figMats=[],t}Cu(t),xu(n);let r=t?this.skinMaterials(!1):this.skinMaterials(!0,!0),i=bu(this.kit,e,r,n);return this._figMats=r,i}_figMats=[];switchFigurePreset(e,t,n){return!e||e===`off`?this.setFigureShade(`off`,!1,1):(vu(this._figMats),this._figMats=[],this.setFigureShade(e,t,n))}refreshFigureShading(){if(this.kit)try{wu(this.kit,this._figMats)}catch(e){L.warn(`refreshFigureShading failed: `+e)}}getFigurePreset(){return ou()??`off`}setEyeHighlight(e,t){this._eyeHighlightOn=e,this._eyeSpeed=Math.max(.1,t),this.ensureMatFxObserver()}_eyeHighlightOn=!1;_eyeSpeed=1;setHairAniso(e,t){if(this._hairAniso=Math.max(0,Math.min(2,t)),e)for(let e of this.matsMatching(/(hair|hir|髪|髮|ヘア|头发)/i))try{e._origSpecularPower===void 0&&(e._origSpecularPower=e.specularPower),e.specularPower=Math.max(4,24*(1-this._hairAniso*.5))}catch{}else for(let e of this.matsMatching(/(hair|hir|髪|髮|ヘア|头发)/i))try{e._origSpecularPower!==void 0&&(e.specularPower=e._origSpecularPower)}catch{}L.info(`Hair aniso → `+e)}_hairAniso=1;static STOCKING_MAT_RE=/(タイツ|ストッキング|ニーハイ|ハイソックス|靴下|ソックス|くつした|丝袜|絲襪|袜|襪|stocking|tights|pantyhose|nylon|hosiery)/i;_stkMats=new Map;_stkBumpTex=null;_stkHit=-1;_stkLastOn=null;stockingFabricBump(){if(this._stkBumpTex&&this._stkBumpTex._texture)return this._stkBumpTex;let e=new g(`stocking_fabric_n`,{width:256,height:256},this.kit.scene,!0),t=e.getContext(),n=new Float32Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let r=Math.sin(t*Math.PI*2/10),i=Math.sin(e*Math.PI*2/10),a=Math.sin((t+e)*Math.PI*2/31),o=((t*2654435761^e*40503)>>>24)/255;n[e*256+t]=r*i*.8+a*.12+(o-.5)*.08}let r=t.createImageData(256,256),i=(e,t)=>n[(t+256)%256*256+(e+256)%256];for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=(i(t+1,e)-i(t-1,e))*2.2,a=(i(t,e+1)-i(t,e-1))*2.2,o=-n,s=-a,c=1,l=Math.sqrt(o*o+s*s+c*c);o/=l,s/=l,c/=l;let u=(e*256+t)*4;r.data[u]=(o*.5+.5)*255,r.data[u+1]=(s*.5+.5)*255,r.data[u+2]=(c*.5+.5)*255,r.data[u+3]=255}return t.putImageData(r,0,0),e.update(!1),e.wrapU=g.WRAP_ADDRESSMODE,e.wrapV=g.WRAP_ADDRESSMODE,this._stkBumpTex=e,e}setStockingEnhance(t,n,r,i,a=``){let o=this._stkHit,s=this._stkLastOn;this._stkHit=0,this._stkLastOn=t;for(let e of Array.from(this._stkMats.keys()))Ou(this.kit.scene,e)||this._stkMats.delete(e);let c=a?new RegExp(a.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),`i`):e.STOCKING_MAT_RE,l=this.matsMatching(c);if(!l.length){o!==0&&L.info(`[Stocking] 未识别到丝袜材质。模型材质名：`+this.allMaterialNames().join(`, `));return}let u=Math.max(0,Math.min(2,n)),d=Math.max(0,Math.min(2,r)),f=Math.max(0,Math.min(2,i));for(let e of l){if(!t){let t=this._stkMats.get(e);if(t){try{e.specularColor=t.specularColor??new A(0,0,0),e.specularPower=t.specularPower,e.bumpTexture=t.bumpTexture,e.emissiveFresnelParameters=t.emissiveFresnel}catch{}this._stkMats.delete(e)}continue}this._stkMats.has(e)||this._stkMats.set(e,{specularColor:e.specularColor?e.specularColor.clone():null,specularPower:e.specularPower,bumpTexture:e.bumpTexture??null,emissiveFresnel:e.emissiveFresnelParameters??null});try{if(e.specularColor=new A(.5*f,.52*f,.56*f),e.specularPower=48,u>.001&&!e.bumpTexture){let t=this.stockingFabricBump();t.uScale=14,t.vScale=14,t.level=u*.9,e.bumpTexture=t}if(d>.001&&!e.emissiveTexture){let t=new y;t.bias=.08,t.power=3.2,t.leftColor=A.Black(),t.rightColor=new A(.42*d,.44*d,.48*d),e.emissiveFresnelParameters=t}}catch(t){L.warn(`[Stocking] 应用失败 "`+(e.name||``)+`": `+t)}}let p=t?l.length:0;this._stkHit=p,(o!==p||s!==t)&&L.info(`[Stocking] `+(t?`增强 `:`还原 `)+l.length+` 材质: `+l.map(e=>e.name||`(unnamed)`).join(`, `))}getStockingHit(){return this._stkHit}listMaterials(){let e=[],t=new Set,n=new Set;for(let r of this.impls.values())for(let i of[r.mesh,...r.mesh.getChildMeshes()]){if(ju(i))continue;let r=i.material,a=r=>{if(!r||t.has(r))return;t.add(r);let a=r.name||`(unnamed)`;if(n.has(a))return;n.add(a);let o=(()=>{try{return this.isSkinMaterial(a,!1,i.name||``)}catch{return!1}})();e.push({name:a,mesh:i.name||``,skin:o})};if(r?.subMaterials)for(let e of r.subMaterials)a(e);else r&&a(r)}return JSON.stringify(e)}setClothingAlpha(e){let t=Math.max(0,Math.min(1,e));for(let e of this.matsMatching(/(dress|服|skirt|裙|coat|jacket|シャツ|blouse)/i))try{if(e.alpha=t,e.needAlphaBlending=t<.999,t<.999){let t=e;t._origForceDepthWrite===void 0&&(t._origForceDepthWrite=t.forceDepthWrite),t.forceDepthWrite=!0}else{let t=e;t.forceDepthWrite=t._origForceDepthWrite??!1}}catch{}L.info(`Clothing alpha → `+Math.round(t*100)+`%`),this.fixTransparentClothDepth()}fixTransparentClothDepth(){let e=0;for(let t of this.allMats())try{let n=t;if(n._depthWriteFixed)continue;let r=Cl(n.name||``);if(r!==`cloth_smooth`&&r!==`cloth_rough`||!(typeof n.needAlphaBlending==`function`?n.needAlphaBlending():n.needAlphaBlending||n.alpha!==void 0&&n.alpha<.999))continue;n.forceDepthWrite=!0,n._depthWriteFixed=!0,e++}catch{}e>0&&L.info(`Transparent cloth depth-write fix → `+e+` materials`)}setMaterialColor(e,t,n,r){let i=new RegExp(e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),`i`);for(let e of this.matsMatching(i))try{e.diffuseColor=new A(t,n,r)}catch{}L.info(`Material color "`+e+`" → `+[t,n,r].map(e=>e.toFixed(2)).join(`,`))}setNormalStrength(e){for(let t of this.allMats())try{t.bumpTexture&&(t.bumpTexture.level=e)}catch{}L.info(`Normal strength → `+e)}setEmissiveIntensity(e){let t=Math.max(0,Math.min(10,e));for(let e of this.allMats())try{e._origEmissiveColor===void 0&&(e._origEmissiveColor=e.emissiveColor.clone());let n=e._origEmissiveColor;e.emissiveColor=new A(n.r*t,n.g*t,n.b*t)}catch{}L.info(`Emissive → `+t)}matFxTime=0;matFxObserver=null;ensureMatFxObserver(){if(!this._eyeHighlightOn){this.matFxObserver&&=(this.matFxObserver.remove(),null),this._eyeMats=null;return}if(this.matFxObserver)return;let e=this.kit.scene,t=this.matsMatching(/(eye|ehl|ebs|目|眼)/i);this._eyeMats=t,L.info(`[FX] 眼睛高光：命中材质 `+t.length+` 个`),this.matFxObserver=e.onBeforeRenderObservable.add(()=>{if(this.matFxTime+=e.getEngine().getDeltaTime()/1e3,!this._eyeHighlightOn)return;let t=this._eyeMats;if(!t||!t.length)return;let n=.6+(.5+.5*Math.sin(this.matFxTime*this._eyeSpeed*4))*.8;for(let e of t)try{e._origEmissiveColor===void 0&&(e._origEmissiveColor=e.emissiveColor.clone());let t=e._origEmissiveColor;e.emissiveColor.set(t.r*n,t.g*n,t.b*n)}catch{}})}_eyeMats=null;_blendWeight=.5;_baseMotionAnim=null;_baseMotionName=``;_composite=null;_blendSpan=null;_compositeHandle=null;_compositeOwnerId=-1;setBlendWeight(e){this._blendWeight=Math.max(0,Math.min(1,Number.isFinite(e)?e:.5)),this._blendSpan&&(this._blendSpan.weight=this._blendWeight)}async blendMotion(e,t){let n=this.current;if(!n)return L.warn(`blendMotion: 没有已加载的模型`),``;let r=[];if(e&&e.trim())try{r=JSON.parse(e)}catch{return L.warn(`blendMotion: pathsJson 无法解析: `+String(e).slice(0,100)),``}let i=Math.max(0,Math.min(1,typeof t==`number`&&Number.isFinite(t)?t:this._blendWeight));this._blendWeight=i;let a=!!(this._composite&&this._blendSpan&&this._compositeHandle!==null);if(!Array.isArray(r)||r.length===0||!r[0])return a?(this._blendSpan.weight=i,L.info(`blendMotion weight -> `+i.toFixed(2)+` (live)`),this.motionName||``):(L.warn(`blendMotion: 未提供动作路径（请先点「加载混合动作」选择 VMD）`),``);try{let e=r.slice(),t=e.map(e=>e.split(`/`).pop()||e).join(`+`);L.info(`blendMotion loading: `+t+` w=`+i.toFixed(2));let o=await this.vmdLoader.loadAsync(`blend_`+Date.now(),e),s=this._baseMotionAnim??o,c;a?(c=this._composite,c.removeSpanFromIndex(1)):(this._clearComposite(),c=new je(`composite_`+Date.now()),c.addSpan(new De(s)),this._composite=c,this._compositeOwnerId=this.currentModelId);let l=new De(o,void 0,void 0,0,i);c.addSpan(l),this._blendSpan=l;let u=n.model.createRuntimeAnimation(c);if(n.model.setRuntimeAnimation(u),this._compositeHandle!==null)try{n.model.destroyRuntimeAnimation(this._compositeHandle)}catch{}return this._compositeHandle=u,this.motionName=(this._baseMotionName||`motion`)+` ⊕ `+t,L.info(`blendMotion composited: `+this.motionName),this.motionName}catch(e){return L.warn(`blendMotion failed: `+e),``}}setMotionFade(e){try{let t=this.runtime;typeof t.setAnimationFade==`function`?t.setAnimationFade(e):t.animationFade=e}catch{}}setBoneRotation(e,t,n,r){let i=this.current;if(!i)return;let a=i.model.runtimeBones;if(a){for(let i of a)if(i.name===e&&i.rotation){i.rotation.set(t,n,r);break}}}setPhysicsWeight(e,t){let n=t>.5;if(e===`hair`||e===`skirt`||e===`bust`){this.physGroups[e]=n,this.syncPhysicsStates(),L.info(`Physics weight [${e}] → ${n?`ON`:`OFF`} (weight ${t})`);return}this.setPhysicsEnabled(n),e!==`all`&&L.warn(`Physics weight: unknown group "${e}", treated as global`)}attachHavok(e){if(this._physicsBackend===`ammo`){L.info(`[SkirtStability] Ammo backend: skip Havok substep wrapper`);return}this._havok=e;let t=e.executeStep.bind(e);e.executeStep=(e,n)=>{let r=Math.max(1,Math.min(this._physSubstepMax,Math.round(e/this._physSubstepTarget))),i=e/r;for(let e=0;e<r;e++)t(i,n)},L.info(`[SkirtStability] executeStep wrapped: substep target=${(1/this._physSubstepTarget).toFixed(0)}Hz max=${this._physSubstepMax}`)}setSkirtStability(e){if(this._physicsBackend===`ammo`){L.info(`[SkirtStability] Ammo backend: fixed timestep handled by MmdAmmoJSPlugin`);return}if(!this._havok){L.warn(`[SkirtStability] Havok 不可用，忽略`);return}let t=Math.max(0,Math.min(2,Math.round(e)));this._physSubstepTarget=[1/180,1/360,1/540][t],this._physSubstepMax=10,L.info(`[SkirtStability] tier=${t} → substep target 1/${Math.round(1/this._physSubstepTarget)} (max ${this._physSubstepMax} per frame)`)}setIKVisual(e){this.showBones(e)}setMotionMirror(e){let t=this.current;t&&(t.mesh.scaling.x=e?-1:1,L.info(`Motion mirror → `+e))}jumpToKeyframe(e){try{this.runtime.seekAnimation(Math.max(0,e),!0)}catch{}this.afterSeekSync()}setMotionReverse(e){let t=this.runtime,n=t.timeScale||1;t.timeScale=e?-Math.abs(n||1):Math.abs(n||1)}morphNames(){let e=this.current;if(!e)return[];let t=[];try{let n=e.mesh.metadata;if(n?.morphs)for(let e of n.morphs)e?.name&&t.push(e.name)}catch{}if(!t.length)try{let n=e.model.morph.morphInfos;if(n)for(let e of n)t.push(e.name)}catch{}return t}setMorphWeight(e,t){let n=this.current;try{n?.model.morph.setMorphWeight(e,t)}catch(e){L.warn(`Morph set failed: `+e)}}resetMorphs(){let e=this.current;if(e)for(let t of this.morphNames())try{e.model.morph.setMorphWeight(t,0)}catch{}}ikVisualWanted=!1;hardenSkeletonViewer(e,t){try{let n=e;n._debugMesh?.setEnabled?.(t),n._localAxes?.setEnabled?.(t);let r=!!n._obs;if(t&&!r)try{n._bindObs?.()}catch{}else if(!t&&r){try{n.scene.onBeforeRenderObservable.remove(n._obs)}catch{}n._obs=null}if(n._isEnabled=t,!t){let e=n._utilityLayer?.utilityLayerScene?.meshes;if(Array.isArray(e))for(let t of e){let e=t;try{e.setEnabled?.(!1)}catch{}}}}catch(e){L.warn(`hardenSkeletonViewer failed: `+e)}}applyIKVisualTo(e,t){this.hardenSkeletonViewer(e,t)}showBones(e){this.ikVisualWanted=!!e;for(let t of this.impls.values())t.viewer&&this.hardenSkeletonViewer(t.viewer,!!e);L.info(`IK visual → `+(e?`on`:`off`)+` (`+this.impls.size+` model(s))`)}getIKVisual(){return this.ikVisualWanted}gestureObserver=null;setGestureEnabled(e){if(!e){this.gestureObserver&&=(this.gestureObserver.remove(),null);return}if(this.gestureObserver)return;let t=this.kit.scene;this.gestureObserver=t.onPointerObservable.add(()=>{if((t._inputManager?t._inputManager.pointerCount??0:0)>=3){let e=this.current;e&&(e.mesh.rotation.y+=.02)}}),L.info(`Gesture (3-finger rotate) enabled`)}setAudio(e){this.audioPlayer.source=e,L.info(`Audio set: ${e.split(`/`).pop()}`)}setVolume(e){this._lastVolume=e;try{this.audioPlayer.volume=e}catch{}}setAudioLoop(e){try{this.audioPlayer.loop=e}catch{}}registerShadow(e){this.kit.shadows.addShadowCaster(e,!1)}async duplicateModel(){let e=this.current;if(!e)return JSON.stringify({ok:!1,error:`no model`});let t=e.mesh.position.x,n=this.models.find(e=>e.id===this.currentModelId);if(!n)return JSON.stringify({ok:!1,error:`model info missing`});try{return await this.loadModel(n.path),this.setModelPos(`x`,t+3),L.info(`Model duplicated at x=`+(t+3)),JSON.stringify({ok:!0})}catch(e){return JSON.stringify({ok:!1,error:String(e).slice(0,200)})}}setModelVisible(e){let t=this.current;if(!t)return;let n=e===void 0?!t.mesh.isEnabled():e;t.mesh.setEnabled(n),L.info(`Model visible → `+n)}flipHeading(){let e=this.current;e&&(e.mesh.rotation.y+=Math.PI,L.info(`Heading flipped → `+Math.round(e.mesh.rotation.y*180/Math.PI)+`°`))}faceCloseup(){if(!this.current)return;let{height:e,center:t}=this.modelBounds(),n=this.kit.camera;n.setTarget(new I(t.x,t.y+e*.38,t.z)),n.radius=Math.max(1.5,e*.22),L.info(`Face closeup (h=`+e.toFixed(1)+`)`)}turntableObserver=null;setTurntable(e){if(!(e===void 0?this.turntableObserver==null:e)){this.turntableObserver&&=(this.turntableObserver.remove(),null),L.info(`Turntable → off`);return}if(this.turntableObserver)return;let t=this.kit.scene.onBeforeRenderObservable.add(()=>{let e=this.current;e&&(e.mesh.rotation.y+=.006)});this.turntableObserver={remove:()=>this.kit.scene.onBeforeRenderObservable.remove(t)},L.info(`Turntable → on`)}stepFrame(e){this.pause(),this.seek(this.currentTimeSec()+e/30)}abLoopObserver=null;abA=0;abB=0;abAMarked=!1;setAbLoop(e,t){if(!(t>e)){L.warn(`AB loop: need b > a`);return}if(this.abA=e,this.abB=t,this.abLoopObserver)return;let n=this.kit.scene.onBeforeRenderObservable.add(()=>{this.abB<=this.abA||this.currentTimeSec()>=this.abB&&this.seek(this.abA)});this.abLoopObserver={remove:()=>this.kit.scene.onBeforeRenderObservable.remove(n)},L.info(`AB loop set: `+e.toFixed(1)+`s ~ `+t.toFixed(1)+`s`)}clearAbLoop(){this.abLoopObserver&&=(this.abLoopObserver.remove(),null),this.abA=0,this.abB=0,this.abAMarked=!1,L.info(`AB loop cleared`)}markAbPoint(e){let t=this.currentTimeSec();return e===`a`?(this.abA=t,this.abAMarked=!0,L.info(`AB point A: `+t.toFixed(1)+`s`),{applied:!0}):!this.abAMarked||!(t>this.abA)?(L.warn(`AB point B invalid: set A first, and B must be after A`),{applied:!1}):(this.setAbLoop(this.abA,t),{applied:!0})}fadeOutStop(e=1500){let t=this.audioPlayer,n=t.volume||.9,r=this._lastVolume>0?this._lastVolume:.9,i=Date.now(),a=setInterval(()=>{let o=Math.min(1,(Date.now()-i)/Math.max(300,e));try{t.volume=n*(1-o)}catch{}if(o>=1){clearInterval(a),this.stop();try{t.volume=r}catch{}L.info(`Fade-out stop done`)}},60)}_muted=!1;_lastVolume=.9;toggleMute(){this._muted=!this._muted;let e=this.audioPlayer;try{this._muted?(this._lastVolume=e.volume||.9,e.volume=0):e.volume=this._lastVolume}catch{}return L.info(`Mute → `+this._muted),this._muted}modelMinY(){let e=this.current;if(!e)return 0;try{return e.mesh.getHierarchyBoundingVectors().min.y}catch{return 0}}setModelScale(e){let t=this.current;if(!t)return;let n=t.mesh.scaling,r=n.x===0?e:Math.sign(n.x)*e;t.mesh.scaling.set(r,e,e),L.info(`Model scale → `+e.toFixed(2))}setModelHeading(e){let t=this.current;t&&(t.mesh.rotation.y=e*Math.PI/180)}setModelPos(e,t){let n=this.current;n&&(n.mesh.position[e]=t)}listModelSummaries(){return this.models.map(e=>{let t=this.impls.get(e.id)?.mesh;return{id:e.id,name:e.name,current:e.id===this.currentModelId,visible:t?.isEnabled?t.isEnabled():!1,x:t?.position.x??0,y:t?.position.y??0,z:t?.position.z??0}})}meshOf(e){return this.impls.get(e)?.mesh}setModelPosById(e,t,n){let r=this.meshOf(e);r&&(r.position[t]=n)}getModelPosById(e){let t=this.meshOf(e);return t?{x:t.position.x,y:t.position.y,z:t.position.z}:null}setModelVisibleById(e,t){let n=this.meshOf(e);n&&(n.setEnabled(!!t),L.info(`Model #${e} visible → ${!!t}`))}groundModelById(e){let t=this.impls.get(e);if(t)try{t.mesh.computeWorldMatrix(!0);let n=t.mesh.getHierarchyBoundingVectors(!0).min.y;t.mesh.position.y-=n,L.info(`Model #${e} grounded (dy=${(-n).toFixed(2)})`)}catch(t){L.warn(`Model #${e} ground failed: ${t}`)}}resetModelPosById(e){let t=this.meshOf(e);t&&(t.position.x=0,t.position.y=0,t.position.z=0,L.info(`Model #${e} position reset`))}groundModel(){let e=this.current;if(!e)return;let t=this.modelMinY();e.mesh.position.y-=t,L.info(`Model grounded (dy=`+(-t).toFixed(2)+`)`)}setModelMirror(e){let t=this.current;if(!t)return;let n=t.mesh.scaling;t.mesh.scaling.x=(e?-1:1)*Math.abs(n.x||1),L.info(`Model mirror → `+e)}faceCamera(){let e=this.current;e&&(e.mesh.rotation.y=this.kit.camera.alpha+Math.PI/2,L.info(`Model facing camera`))}expressionPreset(e){let t=this.current;if(!t)return 0;let n=this.morphNames();if(!n.length)return 0;if(this.resetMorphs(),e===`neutral`)return n.length;let r={smile:/笑|にこ|ニコ|smile|happy|(^|_)s(ia)?o$/i,eyesClosed:/閉|瞑|blink|close|目を閉じ/i,angry:/怒|angry|いかり|機嫌/i,surprised:/驚|おどろ|surprise|びっくり/i}[e];if(!r)return 0;let i=0;for(let e of n)if(r.test(e))try{t.model.morph.setMorphWeight(e,.85),i++}catch{}return L.info(`Expression preset [`+e+`] matched `+i+` morphs`),i}stageDisc=null;stageObserver=null;setModelStage(e){let n=this.kit.scene;if(!e){this.stageDisc&&this.stageDisc.setEnabled(!1),this.stageObserver&&=(this.stageObserver.remove(),null);return}if(!this.stageDisc){let e=P.CreateDisc(`stage`,{radius:4,tessellation:72},n);e.rotation.x=Math.PI/2;let r=new t(`stageMat`,n);r.diffuseColor=new A(.28,.2,.55),r.emissiveColor=new A(.22,.14,.42),r.specularColor=new A(0,0,0),r.alpha=.45,e.material=r,e.isPickable=!1,e.receiveShadows=!1,this.stageDisc=e}if(this.stageDisc.setEnabled(!0),!this.stageObserver){let e=0;this.stageObserver=n.onBeforeRenderObservable.add(()=>{let t=this.current;if(!t||!this.stageDisc||!this.stageDisc.isEnabled())return;let n=t.mesh.position;if(this.stageDisc.position.set(n.x,n.y+.02,n.z),e++%15==0){let{height:e}=this.modelBounds(),t=Math.max(2.2,e*.38);Math.abs(this.stageDisc.scaling.x-t/4)>.05&&this.stageDisc.scaling.setAll(t/4)}})}L.info(`Model stage → on`)}resetAllTransforms(){let e=this.current;e&&(e.mesh.position.set(0,0,0),e.mesh.rotation.set(0,0,0),e.mesh.scaling.setAll(1),L.info(`All transforms reset`))}},Mu=new class{mode=`browser`;session=`s0`;bridge=null;browserTree=new Map;async init(e){if(this.bridge=e,e&&typeof e.isAndroid==`function`&&e.isAndroid()){this.mode=`android`,this.session=`native`,L.info(`VFS: Android native bridge mode`);return}if(`serviceWorker`in navigator)try{await navigator.serviceWorker.register(`./sw.js`),this.session=Math.random().toString(36).slice(2,8),L.info(`VFS: ServiceWorker virtual filesystem ready, session=`+this.session)}catch(e){L.error(`SW register failed: `+e)}}async putFiles(e){if(this.mode===`android`)return e.map(e=>e.name);let t=await navigator.serviceWorker.ready,n=e.map(e=>({path:e.webkitRelativePath||e.name,blob:e}));return new Promise((e,r)=>{let i=new MessageChannel;i.port1.onmessage=t=>{if(t.data?.ok){this.browserTree.clear();for(let e of n){this.browserTree.set(e.path,{name:e.path.split(`/`).pop()||e.path,isDir:!1,size:e.blob.size});let t=e.path.split(`/`);for(let e=1;e<t.length;e++){let n=t.slice(0,e).join(`/`);this.browserTree.set(n,{name:t[e-1],isDir:!0,size:0})}}e(n.map(e=>e.path))}else r(Error(`SW put failed`))},t.active?.postMessage({type:`PUT_FILES`,session:this.session,files:n},[i.port2])})}async list(e){if(this.mode===`android`&&this.bridge)try{let t=this.bridge.listDir(e);return JSON.parse(t)}catch(e){return L.error(`listDir failed: `+e),[]}let t=e===``?``:e.replace(/\/$/,``)+`/`,n=new Map;for(let[r,i]of this.browserTree){if(!r.startsWith(t)||r===e)continue;let a=r.slice(t.length),o=a.indexOf(`/`);o===-1?n.set(a,i):n.set(a.slice(0,o),{name:a.slice(0,o),isDir:!0,size:0})}return[...n.values()].sort((e,t)=>+!!t.isDir-!!e.isDir||e.name.localeCompare(t.name))}url(e){return this.mode===`android`?`/vfs`+e.split(`/`).map(encodeURIComponent).join(`/`):`vfs/`+this.session+`/`+e.split(`/`).map(encodeURIComponent).join(`/`)}get nativeFileManager(){return this.mode===`android`}storageRoots(){if(this.mode===`android`&&this.bridge)try{return JSON.parse(this.bridge.getStorageRoots())}catch{return[]}return[`/`]}defaultDir(e){if(this.mode===`android`&&this.bridge)try{return this.bridge.getDefaultDir(e)}catch{return`/`}return``}};function Nu(e){let t=new g(`fxDot`,{width:64,height:64},e,!1),n=t.getContext();n.clearRect(0,0,64,64);let r=n.createRadialGradient(32,32,1,32,32,32);return r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.45,`rgba(255,255,255,0.9)`),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,64,64),t.update(!1),t.hasAlpha=!0,t}function Pu(e,t=[1,1,1]){if(!e)return new A(t[0],t[1],t[2]);let n=/^#?([0-9a-f]{6})$/i.exec(e.trim());if(!n)return new A(t[0],t[1],t[2]);let r=parseInt(n[1],16);return new A((r>>16&255)/255,(r>>8&255)/255,(r&255)/255)}var K=new Set,Fu=null,Iu=0;function Lu(e){Fu||(Fu=()=>{let t=e.scene.getEngine().getDeltaTime()/1e3;Iu+=t;let n=Hc();for(let e of[...K])try{e(t,n)}catch{}},e.scene.onBeforeRenderObservable.add(Fu))}function Ru(e){!Fu||K.size>0||(e.scene.onBeforeRenderObservable.remove(Fu),Fu=null)}var q={ribbon:{color:void 0,width:void 0},sparks:{color:void 0,rate:void 0},flames:{where:void 0},threads:{color:void 0,width:void 0},blossoms:{color:void 0},eyes:{color:void 0},aura:{color:void 0,radius:void 0},circle:{color:void 0,radius:void 0}};function zu(){let e=G.current?.mesh;if(!e)return null;let t=e.metadata;return t?.skeleton??e.skeleton??(t?.meshes??e.getChildMeshes()).map(e=>e.skeleton).find(e=>!!e)??null}function Bu(e,t,n=8){let r=zu();if(!r)return[];let i=[];for(let t of e){let e=r.bones.find(e=>e.name===t);e&&!i.includes(e)&&i.push(e)}if(i.length===0&&t){for(let e of r.bones)if(t.test(e.name)&&(i.push(e),i.length>=n))break}return i.slice(0,n)}function Vu(e,t,n){let r=new m(n,e.getScene());return r.attachToBone(t,e),r}function Hu(){let e=zu();if(!e||e.bones.length===0)return null;for(let t of[`全ての親`,`センター`,`グルーブ`,`center`,`Center`,`Root`,`root`]){let n=e.bones.find(e=>e.name===t);if(n)return n}return e.bones.find(e=>!e.getParent())??e.bones[0]}function Uu(e){let t=Hu();if(!t)return null;let n=new m(`fx_char_anchor`,e.getScene());return n.attachToBone(t,e),n.computeWorldMatrix(!0),n}function Wu(e){try{let t=e.getHierarchyBoundingVectors(!0);return{groundY:t.min.y,height:Math.max(1,t.max.y-t.min.y)}}catch{return{groundY:0,height:20}}}function Gu(){return G.current?.mesh??null}var Ku=[],qu=[],Ju=[],Yu=!1;function Xu(e,n,r,i){let a=Pu(r,[.55,.85,1]),o=Math.max(.05,Math.min(1.2,i??.28));if(!n){Zu();return}r!==void 0&&(q.ribbon.color=r),i!==void 0&&(q.ribbon.width=i);let s=Gu();if(!s){L.warn(`Hand ribbon: 无模型，稍后随模型加载重建`),Yu=!0;return}Zu(),Yu=!0;let c=Bu([`左手首`,`右手首`,`左手捩`,`右手捩`,`左腕`,`右腕`,`左ひじ`,`右ひじ`,`左手`,`右手`,`hand_L`,`hand_R`,`LeftHand`,`RightHand`,`Left Wrist`,`Right Wrist`,`左手首.L`,`右手首.R`],/手首|手腕|手|wrist|hand/i,2);if(c.length===0){L.warn(`Hand ribbon: 未找到手部骨骼（已尝试标准名与模糊匹配），已跳过`);return}for(let n=0;n<c.length;n++)try{let r=Vu(s,c[n],`fx_ribbon_anchor_${n}`),i=new be(`fx_ribbon_${n}`,r,e.scene,o,36,!0),l=new t(`fx_ribbon_mat_${n}`,e.scene);l.disableLighting=!0,l.emissiveColor=a,l.diffuseColor=a,l.alpha=.85,l.alphaMode=f.ALPHA_ADD,l.backFaceCulling=!1,i.material=l,i.isPickable=!1,Ku.push(r),qu.push(i),Ju.push(l)}catch(e){L.warn(`Hand ribbon bone `+c[n].name+` failed: `+e)}L.info(`Hand ribbon → on（${qu.length} 条，颜色 ${r??`默认`}）`)}function Zu(){for(let e of qu)try{e.dispose()}catch{}qu=[];for(let e of Ju)try{e.dispose()}catch{}Ju=[];for(let e of Ku)try{e.dispose()}catch{}Ku=[]}var Qu=null,$u=[],ed=[],td=!1;function nd(e,t,n,r){if(!t){rd();return}n!==void 0&&(q.sparks.color=n),r!==void 0&&(q.sparks.rate=r),td=!0;let i=Gu();if(!i)return;rd(),td=!0;let a=Bu([`左手首`,`右手首`,`左指先`,`右指先`,`左中指１`,`右中指１`,`左手`,`右手`,`hand_L`,`hand_R`,`LeftHand`,`RightHand`],/手首|手腕|指先|手|wrist|hand|finger/i,2);if(a.length===0){L.warn(`Hand sparks: 未找到手部骨骼，已跳过`);return}let o=e.scene,s=Pu(n,[1,.82,.45]);for(let e=0;e<a.length;e++){let t=Vu(i,a[e],`fx_spark_anchor_${e}`);$u.push(t),ed.push(I.Zero())}let c=new O(`fx_hand_sparks`,320,o);c.particleTexture=Nu(o),c.emitter=new I(0,0,0),c.minEmitBox=new I(-.12,-.12,-.12),c.maxEmitBox=new I(.12,.12,.12),c.color1=new F(s.r,s.g,s.b,1),c.color2=new F(Math.min(1,s.r+.3),Math.min(1,s.g*.8+.2),s.b*.6,1),c.colorDead=new F(0,0,0,0),c.minSize=.04,c.maxSize=.14,c.minLifeTime=.25,c.maxLifeTime=.7,c.emitRate=Math.max(0,Math.min(400,r??60)),c.blendMode=O.BLENDMODE_ONEONE,c.gravity=new I(0,2,0),c.direction1=new I(-1,.4,-1),c.direction2=new I(1,1.6,1),c.minEmitPower=.6,c.maxEmitPower=2.2,c.updateSpeed=.016,c.start();let l=()=>{if($u.length===0)return;let e=0;$u.length>1&&(e=Math.random()<.5?0:1),$u[e].computeWorldMatrix(!0),ed[e].copyFrom($u[e].getAbsolutePosition()),c.emitter=ed[e]};K.add(l),Lu(e),c.__fxTick=l,Qu=c,L.info(`Hand sparks → on`)}function rd(){if(Qu){let e=Qu.__fxTick;e&&K.delete(e);try{Qu.dispose()}catch{}Qu=null}for(let e of $u)try{e.dispose()}catch{}$u.length=0,ed.length=0}var id=!1,ad=0,od=null,sd=`#ffd166`,cd=[];function ld(e,t=1){let n=e.scene,r=Math.max(1,Math.min(3,t));for(let e=0;e<r&&!(cd.length>=3);e++)try{let e=Math.random(),t=Pu(sd,[1,.82,.4]),r=new A(Math.min(1,t.r*(.7+e*.6)),Math.min(1,t.g*(.6+e*.5)),Math.min(1,t.b*(.9+(1-e)*.6))),i=Math.random()*Math.PI*2,a=10+Math.random()*10,o=new I(Math.cos(i)*a,20+Math.random()*12,Math.sin(i)*a),s=new O(`fx_firework`,260,n);s.particleTexture=Nu(n),s.emitter=o,s.createSphereEmitter(.25),s.color1=new F(r.r,r.g,r.b,1),s.color2=new F(1,1,1,1),s.colorDead=new F(0,0,0,0),s.minSize=.12,s.maxSize=.3,s.minLifeTime=.8,s.maxLifeTime=1.6,s.blendMode=O.BLENDMODE_ONEONE,s.gravity=new I(0,-14,0),s.minEmitPower=6,s.maxEmitPower=16,s.updateSpeed=.016,s.manualEmitCount=240,s.targetStopDuration=.05,s.disposeOnStop=!0,s.start(),cd.push(s),setTimeout(()=>{let e=cd.indexOf(s);e>=0&&cd.splice(e,1)},2600)}catch(e){L.warn(`Firework burst failed: `+e)}}function ud(e,t,n){if(n&&(sd=n),!t){id=!1,od&&=(K.delete(od),null);for(let e of cd.splice(0))try{e.dispose()}catch{}L.info(`Fireworks → off`);return}id=!0,ad=0,od||(od=t=>{id&&(ad-=t,ad<=0&&(ad=1.1+Math.random()*.9,ld(e,1)))},K.add(od),Lu(e)),L.info(`Fireworks → on（`+sd+`）`)}var dd=null,fd=[],pd=[],md=null;function hd(e,t,n){if(!t){gd(),L.info(`Candle flames → off`);return}n!==void 0&&(q.flames.where=n);let r=Gu();if(!r){L.warn(`Candle flames: 无模型，已跳过`);return}gd();let i=(n??`head`).toLowerCase(),a=Bu([],i===`hand`||i.includes(`手`)?/手首|指|hand|finger/i:/\u982d|头|頭頂|髪|hair|ahoge/i,6);if(a.length===0){L.warn(`Candle flames: 未匹配到骨骼（`+i+`），已跳过`);return}for(let e=0;e<a.length;e++)try{let t=Vu(r,a[e],`fx_flame_anchor_${e}`);fd.push(t),pd.push(I.Zero())}catch{}if(fd.length===0)return;let o=e.scene,s=new O(`fx_candle_flames`,400,o);s.particleTexture=Nu(o),s.emitter=pd[0]??I.Zero(),s.color1=new F(1,.72,.28,.95),s.color2=new F(1,.35,.12,.85),s.colorDead=new F(.4,.08,.02,0),s.minSize=.16,s.maxSize=.34,s.minLifeTime=.35,s.maxLifeTime=.8,s.emitRate=90,s.blendMode=O.BLENDMODE_ONEONE,s.gravity=new I(0,3.2,0),s.direction1=new I(-.25,1,-.25),s.direction2=new I(.25,1.6,.25),s.minEmitPower=.4,s.maxEmitPower=1.1,s.updateSpeed=.016,s.start(),dd=s;let c=0;md=e=>{if(fd.length===0||(c+=e,c<.05))return;c=0;for(let e=0;e<fd.length;e++)try{fd[e].computeWorldMatrix(!0),pd[e].copyFrom(fd[e].getAbsolutePosition())}catch{}let t=0;pd.length>1&&(t=Math.floor(Math.random()*pd.length)),s.emitter=pd[t]},K.add(md),Lu(e),L.info(`Candle flames → on（${fd.length} 处锚点）`)}function gd(){if(md&&=(K.delete(md),null),dd){try{dd.dispose()}catch{}dd=null}for(let e of fd)try{e.dispose()}catch{}fd=[],pd.length=0}var _d=[],vd=[],yd=null,bd=!1,xd=.22;function Sd(e,n,r,i){if(i!==void 0&&(xd=Math.max(.02,Math.min(1,i))),!n){Cd(),L.info(`Stage lights → off`);return}Cd(),bd=!0;let a=e.scene,o=Pu(r,[.75,.82,1]);for(let e=0;e<4;e++)try{let n=e/4*Math.PI*2,r=P.CreateCylinder(`fx_beam_${e}`,{height:46,diameterTop:.6,diameterBottom:12,tessellation:20,cap:de.NO_CAP},a);r.position=new I(Math.cos(n)*14,21,Math.sin(n)*14),r.rotation=new I(0,-n,0),r.rotation.z=-Math.atan2(14,41.4),r.isPickable=!1;let i=new t(`fx_beam_mat_${e}`,a);i.disableLighting=!0,i.emissiveColor=o,i.diffuseColor=o,i.specularColor=A.Black(),i.alpha=xd,i.alphaMode=f.ALPHA_ADD,i.backFaceCulling=!1,i.disableDepthWrite=!0,r.material=i,_d.push(r),vd.push(i)}catch(e){L.warn(`Stage beam failed: `+e)}if(_d.length===0){bd=!1;return}let s=0;yd=(e,t)=>{if(!bd)return;s+=e*.35;for(let e=0;e<_d.length;e++){let t=_d[e],n=e/_d.length*Math.PI*2+Math.sin(s)*.45;t.position.x=Math.cos(n)*14,t.position.z=Math.sin(n)*14,t.rotation.y=-n,t.rotation.z=-Math.atan2(14,41)}let n=Math.min(.7,xd*(1+t*.9));for(let e of vd)e.alpha=n},K.add(yd),Lu(e),L.info(`Stage lights → on（${_d.length} 束，强度 ${xd.toFixed(2)}）`)}function Cd(){yd&&=(K.delete(yd),null);for(let e of _d)try{e.dispose()}catch{}_d=[];for(let e of vd)try{e.dispose()}catch{}vd=[],bd=!1}var wd=null,Td=null,Ed=[],Dd=null,Od=new I(0,1,0),kd=new I,Ad=new j;function jd(e,t,n){n.subtractToRef(t,kd);let r=kd.length();r<1e-5||(kd.scaleInPlace(1/r),j.FromUnitVectorsToRef(Od,kd,Ad),e.rotationQuaternion?e.rotationQuaternion.copyFrom(Ad):e.rotationQuaternion=Ad.clone(),e.position.copyFrom(t).addInPlace(n).scaleInPlace(.5),e.scaling.y=r)}function Md(e,n,r,i){if(!n){Nd(),L.info(`Hand threads → off`);return}r!==void 0&&(q.threads.color=r),i!==void 0&&(q.threads.width=i);let a=Gu();if(!a){L.warn(`Hand threads: 无模型`);return}Nd();let o=Bu([`左手首`,`右手首`,`左手`,`右手`,`hand_L`,`hand_R`,`LeftHand`,`RightHand`],/手首|手|wrist|hand/i,2);if(o.length<2){L.warn(`Hand threads: 需要两只手各一根骨骼，只找到 `+o.length+` 根，已跳过`);return}let s=Math.max(.02,Math.min(.5,i??.07)),c=Pu(r,[.7,.9,1]);for(let e=0;e<2;e++)Ed.push(Vu(a,o[e],`fx_thread_anchor_${e}`));let l=P.CreateCylinder(`fx_hand_thread`,{height:1,diameterTop:s,diameterBottom:s,tessellation:8,cap:de.NO_CAP},e.scene);l.isPickable=!1,l.rotationQuaternion=j.Identity();let u=new t(`fx_hand_thread_mat`,e.scene);u.disableLighting=!0,u.emissiveColor=c,u.diffuseColor=c,u.alpha=.9,u.alphaMode=f.ALPHA_ADD,u.backFaceCulling=!1,u.disableDepthWrite=!0,l.material=u,wd=l,Td=u;let d=new I,p=new I;Dd=(e,t)=>{if(!(Ed.length<2)){for(let e of Ed)e.computeWorldMatrix(!0);d.copyFrom(Ed[0].getAbsolutePosition()),p.copyFrom(Ed[1].getAbsolutePosition()),jd(l,d,p),Td&&(Td.alpha=.75+t*.25)}},K.add(Dd),Lu(e),L.info(`Hand threads → on（`+o[0].name+` ↔ `+o[1].name+`）`)}function Nd(){if(Dd&&=(K.delete(Dd),null),wd){try{wd.dispose()}catch{}wd=null}if(Td){try{Td.dispose()}catch{}Td=null}for(let e of Ed)try{e.dispose()}catch{}Ed=[]}var Pd=null,Fd=[],Id=[],Ld=null;function Rd(e,t,n){if(!t){zd(),L.info(`Hand blossoms → off`);return}n!==void 0&&(q.blossoms.color=n);let r=Gu();if(!r){L.warn(`Hand blossoms: 无模型`);return}zd();let i=Bu([`左手首`,`右手首`,`左手`,`右手`,`hand_L`,`hand_R`],/手首|手|wrist|hand/i,2);if(i.length===0){L.warn(`Hand blossoms: 未找到手部骨骼，已跳过`);return}for(let e=0;e<i.length;e++)Fd.push(Vu(r,i[e],`fx_blossom_anchor_${e}`)),Id.push(I.Zero());let a=e.scene,o=Pu(n,[1,.68,.82]),s=new O(`fx_hand_blossoms`,260,a);s.particleTexture=Nu(a),s.emitter=Id[0],s.color1=new F(o.r,o.g,o.b,.95),s.color2=new F(Math.min(1,o.r),o.g*.75,o.b*.85,.85),s.colorDead=new F(o.r*.6,o.g*.3,o.b*.5,0),s.minSize=.14,s.maxSize=.34,s.minLifeTime=1.6,s.maxLifeTime=3.2,s.emitRate=26,s.blendMode=O.BLENDMODE_STANDARD,s.gravity=new I(0,-1.4,0),s.direction1=new I(-.6,.6,-.6),s.direction2=new I(.6,1.4,.6),s.minEmitPower=.3,s.maxEmitPower=.9,s.updateSpeed=.016,s.start(),Pd=s;let c=0;Ld=e=>{if(c+=e,!(c<.05)){c=0;for(let e=0;e<Fd.length;e++)try{Fd[e].computeWorldMatrix(!0),Id[e].copyFrom(Fd[e].getAbsolutePosition())}catch{}Id.length===1?s.emitter=Id[0]:s.emitter=Id[Math.random()<.5?0:1]}},K.add(Ld),Lu(e),L.info(`Hand blossoms → on`)}function zd(){if(Ld&&=(K.delete(Ld),null),Pd){try{Pd.dispose()}catch{}Pd=null}for(let e of Fd)try{e.dispose()}catch{}Fd=[],Id.length=0}var Bd=[],Vd=[],Hd=[],Ud=[],Wd=null,Gd=null,Kd=!1,qd=20,Jd=8,Yd=new I(0,1,0),Xd=new I(0,0,1),Zd=new I,Qd=new j;function $d(e,n,r){if(!n){ef(),L.info(`Laser eyes → off`);return}let i=Gu();if(!i){L.warn(`Laser eyes: 无模型`);return}ef();let a=Wu(i);qd=a.height;let o=Bu([`左目`,`右目`,`両目`,`左眼`,`右眼`,`eye_L`,`eye_R`,`LeftEye`,`RightEye`],/目|眼|eye/i,2),s=Bu([`頭`,`头`,`head`],/頭|head/i,1),c=o.length>0,l=c?o:s;if(l.length===0){L.warn(`Laser eyes: 既无眼部骨骼也无头骨，已跳过`);return}Kd=c,r!==void 0&&(q.eyes.color=r),Gd=Uu(i);let u=Pu(r,[1,.25,.25]),d=e.scene,p=new t(`fx_laser_mat`,d);p.disableLighting=!0,p.emissiveColor=u,p.diffuseColor=u,p.alpha=.85,p.alphaMode=f.ALPHA_ADD,p.backFaceCulling=!1,p.disableDepthWrite=!0,Hd.push(p);let m=Math.max(.14,a.height*.03);Jd=Math.max(3,a.height*.55);for(let e=0;e<l.length;e++)try{Ud.push(Vu(i,l[e],`fx_eye_anchor_${e}`));let t=P.CreateSphere(`fx_eye_orb_${e}`,{diameter:m,segments:10},d);t.isPickable=!1,t.material=p,Bd.push(t);let n=P.CreateCylinder(`fx_eye_beam_${e}`,{height:Jd,diameterTop:Math.max(.06,a.height*.014),diameterBottom:m*1.1,tessellation:12,cap:de.NO_CAP},d);n.rotationQuaternion=j.Identity(),n.isPickable=!1,n.material=p,Vd.push(n)}catch(e){L.warn(`Laser eye part failed: `+e)}Wd=(e,t)=>{Gd?Gd.getDirectionToRef(Xd,Zd):Zd.set(0,0,1);let n=Zd.x,r=Zd.y,i=Zd.z;j.FromUnitVectorsToRef(Yd,Zd,Qd);for(let e=0;e<Bd.length;e++){let a=Bd[e],o=Vd[e];if(!a)continue;let s=0,c=0,l=0;try{let t=Ud[e].getAbsolutePosition();s=t.x,c=t.y,l=t.z}catch{continue}Kd||(c-=qd*.045,s+=n*qd*.03,l+=i*qd*.03),a.position.set(s,c,l),a.scaling.setAll(.85+t*.6),o&&(o.position.set(s+n*Jd*.5,c+r*Jd*.5,l+i*Jd*.5),o.rotationQuaternion?o.rotationQuaternion.copyFrom(Qd):o.rotationQuaternion=Qd.clone(),o.scaling.x=o.scaling.z=.8+t*.7)}},K.add(Wd),Lu(e),L.info(`Laser eyes → on（${c?`眼骨`:`头骨兜底`}：${l.map(e=>e.name).join(`/`)}，身高 ${a.height.toFixed(1)}）`)}function ef(){Wd&&=(K.delete(Wd),null);for(let e of Bd)try{e.dispose()}catch{}Bd=[];for(let e of Vd)try{e.dispose()}catch{}Vd=[];for(let e of Hd)try{e.dispose()}catch{}Hd=[];for(let e of Ud)try{e.dispose()}catch{}if(Ud=[],Gd){try{Gd.dispose()}catch{}Gd=null}}var tf=null,nf=null,rf=null,af=null,of=10;function sf(e,n,r,i){if(!n){cf(),L.info(`Aura ring → off`);return}let a=Gu();if(!a){L.warn(`Aura ring: 无模型`);return}cf();let o=Uu(a);if(!o){L.warn(`Aura ring: 取不到根骨骼，已跳过`);return}r!==void 0&&(q.aura.color=r),i!==void 0&&(q.aura.radius=i);let s=Math.max(2,Math.min(20,i??6)),c=Pu(r,[.6,.85,1]),l=Wu(a);of=l.groundY+l.height*.5-o.getAbsolutePosition().y,af=o;let u=P.CreateTorus(`fx_aura_ring`,{diameter:s*2,thickness:s*.06,tessellation:48},e.scene);u.isPickable=!1;let d=new t(`fx_aura_mat`,e.scene);d.disableLighting=!0,d.emissiveColor=c,d.diffuseColor=c,d.alpha=.65,d.alphaMode=f.ALPHA_ADD,d.backFaceCulling=!1,d.disableDepthWrite=!0,u.material=d,tf=u,nf=d;let p=0;rf=(e,t)=>{if(p+=e,!tf)return;if(af){let e=af.getAbsolutePosition();tf.position.set(e.x,e.y+of,e.z)}tf.rotation.y=p*.6;let n=1+t*.06;tf.scaling.set(n,1,n),nf&&(nf.alpha=.5+t*.35)},K.add(rf),Lu(e),L.info(`Aura ring → on（半径 ${s}，腰高偏移 ${of.toFixed(2)}，身高 ${l.height.toFixed(1)}）`)}function cf(){if(rf&&=(K.delete(rf),null),tf){try{tf.dispose()}catch{}tf=null}if(nf){try{nf.dispose()}catch{}nf=null}if(af){try{af.dispose()}catch{}af=null}}var lf=null,uf=null,df=null,ff=null,pf=null,mf=0,hf=0;function gf(e){let t=new g(`fx_circle_tex`,{width:512,height:512},e,!0),n=t.getContext();n.clearRect(0,0,512,512),n.strokeStyle=`rgba(255,255,255,0.95)`,n.lineWidth=3;for(let e of[.92,.72,.5])n.beginPath(),n.arc(256,256,256*e,0,Math.PI*2),n.stroke();n.lineWidth=2;for(let e=0;e<48;e++){let t=e/48*Math.PI*2,r=e%4==0,i=235.52,a=256*(r?.78:.85);n.beginPath(),n.moveTo(256+Math.cos(t)*i,256+Math.sin(t)*i),n.lineTo(256+Math.cos(t)*a,256+Math.sin(t)*a),n.stroke()}let r=1337,i=()=>(r=r*1664525+1013904223&2147483647,r/2147483647);n.lineWidth=3;for(let e=0;e<10;e++){let t=e/10*Math.PI*2,r=133.12,a=256+Math.cos(t)*r,o=256+Math.sin(t)*r;n.beginPath(),n.moveTo(a,o);for(let e=0;e<3;e++)a+=(i()-.5)*256*.3,o+=(i()-.5)*256*.3,n.lineTo(a,o);n.stroke()}return t.update(!1),t.hasAlpha=!0,t}function _f(e,n,r,i){if(!n){vf(),L.info(`Summoning circle → off`);return}let a=Gu();if(!a){L.warn(`Summoning circle: 无模型`);return}vf();let o=Uu(a);if(!o){L.warn(`Summoning circle: 取不到根骨骼，已跳过`);return}mf=Wu(a).groundY,hf=a.getAbsolutePosition().y,pf=o,r!==void 0&&(q.circle.color=r),i!==void 0&&(q.circle.radius=i);let s=Math.max(2,Math.min(30,i??8)),c=Pu(r,[.55,.8,1]),l=P.CreateDisc(`fx_summon_circle`,{radius:s,tessellation:64},e.scene);l.rotation.x=Math.PI/2,l.isPickable=!1,df=gf(e.scene);let u=new t(`fx_summon_mat`,e.scene);u.disableLighting=!0,u.emissiveTexture=df,u.opacityTexture=df,u.diffuseColor=A.Black(),u.emissiveColor=c,u.alpha=.75,u.alphaMode=f.ALPHA_ADD,u.backFaceCulling=!1,u.disableDepthWrite=!0,l.material=u,lf=l,uf=u;let d=0;ff=(e,t)=>{if(d+=e,lf){if(pf){let e=pf.getAbsolutePosition(),t=Gu(),n=(t?t.getAbsolutePosition().y:hf)-hf;lf.position.set(e.x,mf+n+.06,e.z)}lf.rotation.y=d*.25,uf&&(uf.alpha=.5+t*.4)}},K.add(ff),Lu(e),L.info(`Summoning circle → on（半径 ${s}，地面 y=${mf.toFixed(2)}）`)}function vf(){if(ff&&=(K.delete(ff),null),lf){try{lf.dispose()}catch{}lf=null}if(uf){try{uf.dispose()}catch{}uf=null}if(df){try{df.dispose()}catch{}df=null}if(pf){try{pf.dispose()}catch{}pf=null}}var yf=null,bf=.7;function xf(e,t,n){if(n!==void 0&&(bf=Math.max(.05,Math.min(2.5,n))),!t){if(yf){try{yf.dispose()}catch{}yf=null}L.info(`Holy light → off`);return}if(yf){yf.intensity=bf;return}try{yf=new i(`fx_holy_light`,e.scene,{mainTextureFixedSize:512,blurKernelSize:24}),yf.intensity=bf,L.info(`Holy light → on（强度 `+bf.toFixed(2)+`）`)}catch(e){L.warn(`Holy light failed: `+e),yf=null}}function Sf(e){Zu(),rd(),ud(e,!1),gd(),Cd(),Nd(),zd(),ef(),cf(),vf(),xf(e,!1),Yu=!1,td=!1,Ru(e),L.info(`All FX → off`)}function Cf(e){let t=Yu,n=td,r=fd.length>0||dd!==null,i=Ed.length>0,a=Fd.length>0,o=Ud.length>0,s=tf!==null,c=lf!==null;Zu(),rd(),Nd(),zd(),ef(),cf(),vf(),t&&Xu(e,!0,q.ribbon.color,q.ribbon.width),n&&nd(e,!0,q.sparks.color,q.sparks.rate),r&&hd(e,!0,q.flames.where),i&&Md(e,!0,q.threads.color,q.threads.width),a&&Rd(e,!0,q.blossoms.color),o&&$d(e,!0,q.eyes.color),s&&sf(e,!0,q.aura.color,q.aura.radius),c&&_f(e,!0,q.circle.color,q.circle.radius),(t||n||r||i||a||o||s||c)&&Ru(e)}function wf(){return{ribbon:qu.length>0,sparks:Qu!==null,fireworks:id,flames:dd!==null,beams:_d.length>0,threads:wd!==null,blossoms:Pd!==null,eyes:Bd.length>0,aura:tf!==null,circle:lf!==null,holy:yf!==null}}async function Tf(e,t,n){let r=typeof t==`string`?t:Ef(t);if(Mu.mode===`android`&&Mu.bridge){if(n.startsWith(`image/`)){let t=Mu.bridge.saveToGallery(e,r,n);return L.info(`Saved to gallery: ${t}`),t||e}let t=Mu.bridge.saveAppFile(e,r)||e;return Mu.bridge.toast(`Saved: `+(t.split(`/`).pop()||t)),t}let i=document.createElement(`a`);return i.href=`data:${n};base64,${r}`,i.download=e,document.body.appendChild(i),i.click(),i.remove(),e}function Ef(e){let t=``,n=32768;for(let r=0;r<e.length;r+=n)t+=String.fromCharCode.apply(null,Array.from(e.subarray(r,r+n)));return btoa(t)}async function Df(e,t){let n=new Image;await new Promise((t,r)=>{n.onload=()=>t(),n.onerror=()=>r(Error(`watermark: image decode failed`)),n.src=e});let r=document.createElement(`canvas`);r.width=n.naturalWidth,r.height=n.naturalHeight;let i=r.getContext(`2d`);if(!i)return e;i.drawImage(n,0,0);let a=Math.max(18,Math.round(r.height*.032));i.font=`${a}px sans-serif`,i.textAlign=`right`,i.textBaseline=`bottom`;let o=r.width-a*.8,s=r.height-a*.8;return i.lineWidth=Math.max(2,a/10),i.strokeStyle=`rgba(0,0,0,0.55)`,i.strokeText(t,o,s),i.fillStyle=`rgba(255,255,255,0.82)`,i.fillText(t,o,s),r.toDataURL(`image/png`)}async function Of(e,t){let _pd=window.devicePixelRatio||1,_ph=e.engine.getHardwareScalingLevel();try{e.engine.setHardwareScalingLevel(1/Math.min(_pd,3))}catch{}try{let n=await T.CreateScreenshotAsync(e.engine,e.camera,{precision:1});if(t)try{n=await Df(n,t)}catch(e){L.warn(`Watermark failed, saving plain shot: `+e)}let r=n.split(`,`)[1];await Tf(`mmd-shot-${Date.now()}.png`,r,`image/png`),L.info(`Screenshot saved`)}catch(e){throw L.error(`Screenshot failed: `+e),e}finally{try{e.engine.setHardwareScalingLevel(_ph)}catch{}}}var kf=class{rec=null;chunks=[];recording=!1;start(e){if(this.recording)return;this._eng=e.engine,this._prevHsl=e.engine.getHardwareScalingLevel();try{e.engine.setHardwareScalingLevel(1/Math.min(window.devicePixelRatio||1,3))}catch{}let t=e.canvas.captureStream(60),_m=(()=>{try{let _a=G&&G.audioPlayer&&G.audioPlayer._audio;if(_a&&_a.captureStream&&_a.src){let _ac=_a.captureStream();for(let _t of _ac.getAudioTracks())t.addTrack(_t)}}catch{}return 0})(),n=[`video/webm;codecs=vp9`,`video/webm;codecs=vp8`,`video/webm`,`video/mp4`].find(e=>MediaRecorder.isTypeSupported(e))||``;this.chunks=[],this.rec=new MediaRecorder(t,n?{mimeType:n,videoBitsPerSecond:Math.round(Math.min(4e7,Math.max(8e6,(e.canvas.width||1920)*(e.canvas.height||1080)*6*(()=>{try{let v=Number(localStorage.getItem(`mmd_rec_quality`));return isFinite(v)&&v>0?v:1}catch{return 1}})())))}:void 0),this.rec.ondataavailable=e=>{e.data.size>0&&this.chunks.push(e.data)},this.rec.start(1e3),this.recording=!0,L.info(`Recording started (`+(n||`default`)+`)`)}async stop(){if(!this.recording||!this.rec)return;let e=this.rec,t=e.stream??null;return new Promise(n=>{let r=()=>{if(t)try{t.getTracks().forEach(e=>e.stop())}catch{}};e.onstop=async()=>{try{let t=new Blob(this.chunks,{type:e.mimeType||`video/webm`}),n=(e.mimeType||`video/webm`).includes(`mp4`)?`mp4`:`webm`,r=new Uint8Array(await t.arrayBuffer());await Tf(`mmd-rec-${Date.now()}.${n}`,r,t.type),L.info(`Recording saved`)}catch(e){L.error(`Recording save failed: `+e)}finally{r(),this.chunks=[],this.recording=!1,this.rec=null,this._prevHsl!==void 0&&this._eng&&this._eng.setHardwareScalingLevel(this._prevHsl),n()}};try{e.stop()}catch(e){L.error(`Recording stop failed: `+e),r(),this.chunks=[],this.recording=!1,this.rec=null,n()}})}},Af=null;r.ShadersStore.mmdInvertFragmentShader=`
precision highp float;
varying vec2 vUV;
uniform sampler2D textureSampler;
void main() {
  vec4 c = texture2D(textureSampler, vUV);
  gl_FragColor = vec4(1.0 - c.rgb, c.a);
}`;function jf(e,t){t&&!Af?(Af=new he(`mmdInvert`,`mmdInvert`,null,null,1,e.camera),L.info(`Invert filter → on`)):!t&&Af&&(Af.dispose(),Af=null,L.info(`Invert filter → off`))}var Mf=null;r.ShadersStore.mmdLetterboxFragmentShader=`
precision highp float;
varying vec2 vUV;
uniform sampler2D textureSampler;
void main() {
  // 上下各 12% 黑边（2.39:1 电影感）
  if (vUV.y < 0.12 || vUV.y > 0.88) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
  } else {
    gl_FragColor = texture2D(textureSampler, vUV);
  }
}`;function Nf(e,t){t&&!Mf?(Mf=new he(`mmdLetterbox`,`mmdLetterbox`,null,null,1,e.camera),L.info(`Letterbox → on`)):!t&&Mf&&(Mf.dispose(),Mf=null,L.info(`Letterbox → off`))}var Pf=!1,Ff=!1;function If(e){let t=e.scene.imageProcessingConfiguration;if(Pf||Ff){t.colorCurves||=new S;let e=t.colorCurves;Pf?(e.globalSaturation=-100,e.globalExposure=0,e.globalHue=0):(e.globalSaturation=-42,e.globalHue=8,e.globalExposure=.12),t.colorCurvesEnabled=!0}else{let e=$t();t.colorCurvesEnabled=e,e||t.colorCurves&&(t.colorCurves.globalSaturation=0,t.colorCurves.globalHue=0,t.colorCurves.globalExposure=0)}}function Lf(e,t){Pf=t,If(e),L.info(`Mono filter → `+t)}function Rf(e,t){Ff=t,If(e),L.info(`Retro filter → `+t)}var zf=null;function Bf(e,t){let n=e.scene;if(t&&!zf){let e=new xe(`spotFollow`,new I(0,14,-6),new I(0,-1,.4),Math.PI/5,.55,n);e.diffuse=new A(1,.93,.8),e.intensity=1.1,e.shadowEnabled=!1;let t=0,r=0,i=10,a=0,o=new I(0,-1,0),s=n.onBeforeRenderObservable.add(()=>{let n=G.current;if(n)try{if(t++%6==0){let e=n.mesh.getHierarchyBoundingVectors?.(),t=n.mesh.position;r=e?(e.min.x+e.max.x)/2+t.x:0,i=e?(e.min.y+e.max.y)/2:10,a=e?(e.min.z+e.max.z)/2+t.z:0}e.position.set(r,i+14,a-6),o.set(r-r,i-(i+14),a-(a-6)),o.normalize(),e.direction=o}catch{}});zf={light:e,obs:{remove:()=>n.onBeforeRenderObservable.remove(s)}},L.info(`Spotlight follow → on`)}else if(!t&&zf){try{zf.obs.remove()}catch{}try{zf.light.dispose()}catch{}zf=null,L.info(`Spotlight follow → off`)}}var Vf=null;function Hf(e,t){let n=e.scene.getEngine();if(Vf!==null){try{cancelAnimationFrame(Vf.raf)}catch{}try{clearInterval(Vf.raf)}catch{}Vf=null}n.stopRenderLoop();let r=Number(t);if(r>0&&isFinite(r)){let i=Math.max(10,Math.min(240,Math.round(r))),a=1e3/i-.15,o={raf:0,next:0},q=o,s=l=>{if(Vf!==q)return;if(l>=o.next){o.next+=a,o.next<=l&&(o.next=l+a);try{n.beginFrame();try{(()=>{try{if(G._playReq===!1&&window.__mmdDirty!==!0){let c=e.scene.activeCamera;if(c){let v=Array.from(c.getViewMatrix().m),k=window.__mmdCamKey;if(k&&k.length===v.length&&v.every((x,j)=>x===k[j]))return;window.__mmdCamKey=v}}}catch{}window.__mmdDirty=!1;e.scene.render()})()}finally{n.endFrame()}}catch{}}o.raf=requestAnimationFrame(s)};Vf=o,o.raf=requestAnimationFrame(s),L.info(`FPS cap → ${i} (rAF)`)}else n.runRenderLoop(()=>e.scene.render()),L.info(`FPS cap → unlimited`)}var __fpsUi=null,__fpsUiTimer=0;
function __fpsCapNow(){try{let v=localStorage.getItem(`mmd_fps_cap`);if(v===null||v===``)return 90;let n=Number(v);return isFinite(n)?Math.max(0,Math.round(n)):90}catch{return 90}}
function __fpsUiSync(cap){
  let n=Number(cap);if(!isFinite(n))n=__fpsCapNow();n=Math.max(0,Math.round(n));
  let u=__fpsUi;if(!u)return n;
  u.pillText.textContent=n>0?`FPS ${n}`:`FPS Unlimited`;
  u.pill.classList.toggle(`mmd-inf`,n===0);
  u.num.textContent=n>0?String(n):`∞`;
  u.unit.textContent=n>0?`FPS`:`Unlimited`;
  let sv=Math.max(15,Math.min(120,n>0?n:120));sv=Math.round(sv/5)*5;
  if(Number(u.range.value)!==sv)u.range.value=String(sv);
  for(let c of u.chips)c.classList.toggle(`mmd-on`,Number(c.getAttribute(`data-fps`))===n);
  return n;
}
function __fpsUiApply(n){
  n=Number(n);if(!isFinite(n))n=75;n=Math.max(0,Math.round(n));
  let api=window.MMDAPI;
  if(api&&typeof api.setFpsCap===`function`){try{api.setFpsCap(n);return __fpsUiSync(n)}catch(e){}}
  try{localStorage.setItem(`mmd_fps_cap`,String(n))}catch{}
  return __fpsUiSync(n);
}
function __fpsLiveRefresh(){
  let u=__fpsUi;if(!u||!u.panel.classList.contains(`mmd-open`))return;
  let txt=`Live -- FPS`;
  try{let api=window.MMDAPI;if(api&&typeof api.perf===`function`){let p=JSON.parse(api.perf());if(p&&isFinite(p.fps))txt=`Live ${Math.round(p.fps)} FPS`}}catch(e){}
  if(u.live.textContent!==txt)u.live.textContent=txt;
}
function __fpsUiToggle(open){
  let u=__fpsUi;if(!u)return;
  let on=open===void 0?!u.panel.classList.contains(`mmd-open`):!!open;
  u.panel.classList.toggle(`mmd-open`,on);
  if(on){__fpsUiSync(__fpsCapNow());__fpsLiveRefresh();if(!__fpsUiTimer)__fpsUiTimer=setInterval(__fpsLiveRefresh,500)}
  else if(__fpsUiTimer){clearInterval(__fpsUiTimer);__fpsUiTimer=0}
}
/* =====================================================================
 * MMD Studio+ Unified Control Panel
 * One floating control: FPS cap, quality, resolution, AA, shadows,
 * post effects, ShaderFX quick toggles, live performance stats.
 * Self-contained; speaks only to window.MMDAPI and window.ShaderFX.
 * ===================================================================== */
(function () {
  'use strict';
  try {
    if (window.__plusUiInstalled) return;
  } catch (e) { /* first run */ }
  window.__plusUiInstalled = true;

  var Z = 2147482990;          // below sfx (2147483000) so FX panel sits on top
  var LS = 'mmd_plus_cfg_v1';
  var ui = { cfg: {}, els: {}, statsTimer: null };
  var api = function () { return window.MMDAPI || null; };

  function cfg() { return ui.cfg; }
  function save() { try { localStorage.setItem(LS, JSON.stringify(ui.cfg)); } catch (e) {} }

  function loadCfg() {
    var d = { cap: null, dpr: 1, open: false, guard: false, guardTarget: 90, phys: true, skirt: 0 };
    try { var raw = localStorage.getItem(LS); if (raw) { var o = JSON.parse(raw); if (o) d = o; } } catch (e) {}
    ui.cfg = d;
    if (d.cap === null || d.cap === undefined) {
      // no saved panel config: adopt the app's current cap instead of forcing 90
      var cur = 90;
      try {
        var r = run('getFpsCap');
        if (r && typeof r === 'string') { var o2 = JSON.parse(r); if (o2 && isFinite(o2.fpsCap)) cur = Number(o2.fpsCap); }
      } catch (e) {}
      d.cap = cur;
    }
  }

  /* ---- AutoGuard: keep FPS >= target by auto-tuning DPR ---- */
  var GUARD = { rung: 1, samples: [], last: 0 };
  var DPR_RUNGS = [0.6, 0.7, 0.8, 0.9, 1.0, 1.15, 1.3];
  function guardRun() { return safe(function () { var p = JSON.parse(api().perf()); return p && isFinite(p.fps) ? p.fps : NaN; }); }
  function guardTick() {
    if (!ui.cfg.guard) return;
    var fps = guardRun();
    if (!isFinite(fps)) return;
    GUARD.samples.push(fps);
    if (GUARD.samples.length < 8) return;
    var avg = GUARD.samples.reduce(function (a, b) { return a + b; }, 0) / GUARD.samples.length;
    GUARD.samples = [];
    var t = Math.max(30, Math.min(120, Number(ui.cfg.guardTarget) || 90));
    var now = performance.now();
    if (now - GUARD.last < 3000) return;   // at most one change per 3s
    if (avg < t * 0.9 && GUARD.rung > 0) {
      GUARD.rung -= 1;
      GUARD.last = now;
      run('dpr', DPR_RUNGS[GUARD.rung]);
      setDprUi(DPR_RUNGS[GUARD.rung]);
    } else if (avg > t * 1.15 && GUARD.rung < DPR_RUNGS.length - 1) {
      GUARD.rung += 1;
      GUARD.last = now;
      run('dpr', DPR_RUNGS[GUARD.rung]);
      setDprUi(DPR_RUNGS[GUARD.rung]);
    }
  }
  function setDprUi(v) {
    // refresh DPR chip highlight + live value
    document.querySelectorAll('#ppu-dpr .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', Math.abs(Number(b.getAttribute('data-v')) - v) < 1e-6);
    });
    var e = ui.els;
    if (e.dprv) e.dprv.textContent = Math.round(v * 100) + '%';
  }

  function safe(fn) { try { return fn(); } catch (e) { return undefined; } }

  function toast(msg) {
    try {
      var b = window.AndroidBridge;
      if (b && b.toast) { b.toast(String(msg).slice(0, 160)); return; }
    } catch (e) {}
    try {
      var t = document.createElement('div');
      t.textContent = String(msg);
      t.style.cssText = 'position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:2147483600;' +
        'background:rgba(20,26,48,.96);border:1px solid rgba(120,140,255,.5);color:#dfe4ff;' +
        'padding:8px 14px;border-radius:12px;font:600 12px/1.2 system-ui,sans-serif;pointer-events:none;opacity:.95';
      document.body.appendChild(t);
      setTimeout(function () { try { t.remove(); } catch (e2) {} }, 1400);
    } catch (e3) {}
  }

  /* Pull native effect state into the FXST map + chip highlights. */
  function refreshFxState() {
    // The POST FX chips maintain state via FXST + click handlers; fxState
    // in the app returns stage-FX keys, not native post-effect keys, so we skip
    // the sync here to avoid false highlights. Refresh is only needed if a
    // future API exposes per-effect enabled state natively.
  }

  /* RAM helper: drop dead GPU buffers + unload unused textures, then report. */
  function ramClean() {
    safe(function () {
      var eng = window.__MMD && window.__MMD.engine;
      if (!eng) return;
      var cache = null;
      try { cache = eng.getLoadedTexturesCache && eng.getLoadedTexturesCache(); } catch (e) {}
      var scene = window.__MMD.scene;
      var alive = {};
      try {
        if (scene && scene.textures) scene.textures.forEach(function (t) { if (t) alive[t.uniqueId] = 1; });
      } catch (e) {}
      var before = 0, freed = 0;
      try {
        if (cache && cache.length) {
          before = cache.length;
          for (var i = cache.length - 1; i >= 0; i--) {
            var t = cache[i];
            if (!t) continue;
            if (alive[t.uniqueId]) continue;                 // still used by the scene
            if (t === scene.environmentTexture) continue;    // keep the IBL environment
            if (typeof t.dispose === 'function') {
              try { t.dispose(); freed++; } catch (e) {}
            }
          }
        }
      } catch (e) {}
      try { if (eng.releaseEffects) eng.releaseEffects(); } catch (e) {}
      console.log('[Plus] RAM clean: cache=' + before + ' freed=' + freed);
      toast('RAM cleaned' + (freed ? ' (' + freed + ' buffers)' : ''));
    });
  }

  /* ------------------------------------------------------------------ */
  function install() {
    if (typeof document === 'undefined' || !document.body) return false;
    if (document.getElementById('ppu-wrap')) { syncAll(); return true; }  // idempotent
    loadCfg();
    css();
    build();
    try { wire(); } catch (e) { console.error('[Plus] wire error:', e && e.stack || e); }
    syncAll();
    startStats();
    window.dispatchEvent(new CustomEvent('mmdplus-ready', { detail: {} }));
    return true;
  }

  /* ------------------------------------------------------------------ * CSS */
  function css() {
    var st = document.createElement('style');
    st.id = 'ppu-style';
    st.textContent = [
      '#ppu-wrap{position:fixed;z-index:' + Z + ';top:calc(env(safe-area-inset-top,0px) + 56px);right:10px;display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:none;max-width:calc(100vw - 20px)}',
      '#ppu-pill{pointer-events:auto;display:flex;align-items:center;gap:8px;height:44px;padding:0 14px;margin-left:auto;width:auto;border-radius:22px;',
      'border:1px solid rgba(130,145,255,.6);background:rgba(12,15,28,.9);color:#eef;font:700 12.5px/1 system-ui,sans-serif;',
      'box-shadow:0 4px 18px rgba(0,0,0,.5);touch-action:manipulation}',
      '#ppu-pill .ppu-dot{width:8px;height:8px;border-radius:50%;background:#7c86ff;box-shadow:0 0 8px #7c86ff}',
      '#ppu-pill.ppu-hot .ppu-dot{background:#ffd166;box-shadow:0 0 8px #ffd166}',
      '#ppu-sheet{pointer-events:auto;display:none;flex-direction:column;width:min(560px,calc(100vw - 20px));max-height:70vh;border-radius:20px;',
      'border:1px solid rgba(130,145,255,.45);background:rgba(13,16,30,.97);color:#e6e9ff;font:13px/1.4 system-ui,sans-serif;',
      'box-shadow:0 -8px 40px rgba(0,0,0,.7);backdrop-filter:blur(10px);overflow:hidden}',
      '#ppu-sheet.ppu-open{display:flex}',
      '#ppu-grab{height:22px;flex:none;cursor:pointer;display:flex;align-items:center;justify-content:center}',
      '#ppu-grab::before{content:"";width:44px;height:5px;border-radius:3px;background:rgba(160,170,230,.5)}',
      '#ppu-body{overflow-y:auto;padding:2px 14px 16px;-webkit-overflow-scrolling:touch}',
      '.ppu-sec{margin-top:12px}',
      '.ppu-sec>h4{margin:0 0 6px;font-size:11px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:#8f97c2}',
      '.ppu-row{display:flex;align-items:center;gap:10px;margin:6px 0;flex-wrap:wrap}',
      '.ppu-lbl{width:118px;flex:none;font-size:12px;color:#c3c9f5;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}',
      '.ppu-val{margin-left:auto;font-size:11px;color:#8f97c2;font-variant-numeric:tabular-nums;min-width:52px;text-align:right}',
      '.ppu-g{display:flex;gap:6px;flex:1;flex-wrap:wrap}',
      '.ppu-btn{pointer-events:auto;height:30px;padding:0 10px;border-radius:9px;border:1px solid rgba(120,130,220,.35);',
      'background:rgba(40,46,84,.7);color:#d6dbff;font:600 11.5px/1 system-ui,sans-serif;cursor:pointer;touch-action:manipulation}',
      '.ppu-btn.ppu-on{background:#6f78ff;border-color:#8d95ff;color:#fff;box-shadow:0 2px 8px rgba(111,120,255,.4)}',
      '.ppu-btn.ppu-tog{min-width:54px}',
      '.ppu-slider{flex:1;min-width:120px;height:22px;accent-color:#7c86ff;-webkit-appearance:none;appearance:none;background:transparent}',
      '.ppu-slider::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(90deg,#5b63e8,#9b7cff)}',
      '.ppu-slider::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;margin-top:-6px;border-radius:50%;background:#fff;border:3px solid #7c86ff}',
      '#ppu-stats{display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.04);',
      'font-size:11.5px;color:#c9d1ff;font-variant-numeric:tabular-nums}',
      '#ppu-stats b{display:block;font-size:15px;color:#fff;font-weight:800}',
      '.ppu-note{margin-top:8px;font-size:10.5px;line-height:1.5;color:#7f88b3}',
      '.ppu-hint{font-size:10.5px;color:#7f88b3;margin:4px 0 2px}' ,
      '#shfx-wrap .ppu-btn{background:rgba(70,90,200,.22);border-color:rgba(120,140,255,.4)}',
      '#shfx-wrap .ppu-btn.ppu-on{background:#5b7cfa;border-color:#8ba8ff}'
    ].join('');
    var h = document.head || document.documentElement;
    if (h) h.appendChild(st);
  }

  /* ------------------------------------------------------------------ * DOM */
  function el(tag, cls, html) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (html !== undefined) d.innerHTML = html;
    return d;
  }

  function build() {
    var wrap = el('div', '', '');
    wrap.id = 'ppu-wrap';

    // pill
    var pill = el('button', '', '');
    pill.id = 'ppu-pill';
    pill.type = 'button';
    pill.innerHTML = '<span class="ppu-dot"></span><span id="ppu-pill-txt">PERF</span>';
    wrap.appendChild(pill);

    // sheet
    var sheet = el('div', '', '');
    sheet.id = 'ppu-sheet';
    var grab = el('div', '', '');
    grab.id = 'ppu-grab';
    sheet.appendChild(grab);

    var body = el('div', '', '');
    body.id = 'ppu-body';
    sheet.appendChild(body);

    /* --- FPS --- */
    body.appendChild(sec('FPS LIMIT',
      '<div class="ppu-row">' +
        '<input id="ppu-fps" class="ppu-slider" type="range" min="15" max="240" step="5">' +
        '<span class="ppu-val" id="ppu-fps-v"></span>' +
      '</div>' +
      '<div class="ppu-row"><div class="ppu-g" id="ppu-fps-s">' +
        btns([['30','30'],['60','60'],['90','90'],['120','120'],['144','144'],['0','Unlimited']], 'ppu-fps-chip', null).innerHTML +
      '</div></div>'
    ));
    /* --- AutoGuard --- */
    body.appendChild(sec('AUTO PERFORMANCE GUARD',
      '<div class="ppu-row"><div class="ppu-lbl">Auto-tune resolution<br><span style="color:#7f88b3;font-size:10px">keeps FPS at target</span></div>' +
      '<div class="ppu-g" id="ppu-guard">' +
        btns([['1','ON'],['0','OFF']], 'ppu-guard', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Target</div><div class="ppu-g" id="ppu-guard-target">' +
        btns([['60','60'],['90','90'],['120','120']], 'ppu-guard-t', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">Drops DPR when FPS falls below target, raises it when there is headroom (1 step / 3s).</div>'
    ));
    body.appendChild(sec('QUALITY PRESET',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-q">' +
        btns([['low','Low'],['mid','Medium'],['high','High'],['ultra','Ultra'],['s24','S24'],['s24perf','S24 Perf']], 'ppu-q', null).innerHTML +
      '</div></div>'
    ));
    body.appendChild(sec('RESOLUTION (DPR)',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-dpr">' +
        btns([['0.5','50%'],['0.75','75%'],['1','100%'],['1.15','115%'],['1.33','133%'],['1.5','150%']], 'ppu-dpr', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">Lower = faster. On the S24, 75-100% keeps it smooth.</div>'
    ));
    body.appendChild(sec('ANTI-ALIASING',
      '<div class="ppu-row"><div class="ppu-lbl">MSAA (geometry)</div><div class="ppu-g" id="ppu-msaa">' +
        btns([['0','Off'],['2','2x'],['4','4x']], 'ppu-msaa', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">FXAA (screen)</div><div class="ppu-g" id="ppu-fxaa">' +
        btns([['1','On'],['0','Off']], 'ppu-fxaa', null).innerHTML +
      '</div></div>'
    ));
    body.appendChild(sec('SHADOWS',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-shadow">' +
        btns([['1024','Low'],['2048','Med'],['4096','High']], 'ppu-shadow', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Model casts shadow</div><div class="ppu-g" id="ppu-mshadow">' +
        btns([['1','On'],['0','Off']], 'ppu-mshadow', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Toon outline (hull)</div><div class="ppu-g" id="ppu-ol">' +
        btns([['1','On'],['0','Off']], 'ppu-ol', null).innerHTML +
      '</div></div>'
    ));

    /* --- Post effects (native) --- */
    body.appendChild(sec('POST EFFECTS',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-fx">' +
        btns([
          ['ssao','SSAO'],['bloom','Bloom'],['dof','DOF'],['mblur','Motion'],['vol','Volumetric'],
          ['flare','Lens Flare'],['chroma','ChromAberr'],['vign','Vignette'],['grain','Grain'],
          ['sharpen','Sharpen'],['ssr','SSR'],['gmirror','GroundMir'],['glow','Glow']
        ], 'ppu-fx', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Mirror Quality</div><div class="ppu-g" id="ppu-mirq">' +
        btns([['low','Low'],['mid','Med'],['high','High']], 'ppu-mirq', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-crazy-mirror">CRAZY MIRROR</button>' +
      '</div></div>'
    ));
    body.appendChild(sec('TONEMAP',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-tone">' +
        btns([['film','ACES'],['neutral','Neutral'],['off','Off']], 'ppu-tone', null).innerHTML +
      '</div></div>'
    ));

    /* --- PRESETS / one-touch looks --- */
    body.appendChild(sec('LOOKS (ONE TOUCH)',
      '<div class="ppu-row"><div class="ppu-lbl">Filter</div><div class="ppu-g" id="ppu-flt">' +
        btns([['neutral','Neutral'],['soft','Soft'],['vivid','Vivid'],['cinema','Cinema'],
              ['vintage','Vintage'],['night','Night']], 'ppu-flt', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Light</div><div class="ppu-g" id="ppu-lit">' +
        btns([['studio','Studio'],['stage','Stage'],['default','Default']], 'ppu-lit', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Style</div><div class="ppu-g" id="ppu-sty">' +
        btns([['anime-film','Anime'],['ray-style','Ray'],['cyber-neon','Cyber'],
              ['photoreal','Photo'],['pastel','Pastel']], 'ppu-sty', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Look</div><div class="ppu-g" id="ppu-look">' +
        btns([['neutral','Natural'],['warm','Warm'],['cool','Cool'],['dusk','Dusk'],
              ['vintage','Vintage'],['cinema','Cinema'],['noir','Noir']], 'ppu-look', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Sky / BG</div><div class="ppu-g" id="ppu-sky">' +
        btns([['day','Day'],['noon','Noon'],['sunset','Sunset'],['night','Night'],
              ['hdr_day','HDR Day'],['hdr_sunset','HDR Sunset'],['hdr_studio','HDR Studio']], 'ppu-sky', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Ground</div><div class="ppu-g" id="ppu-grd">' +
        btns([['grid','Grid'],['checker','Check'],['solid','Solid'],['studio','Studio'],
              ['carpet','Carpet'],['grass','Grass'],['reflect','Mirror'],['wood','Wood']], 'ppu-grd', null).innerHTML +
      '</div></div>'
    ));

    /* --- Physics --- */
    body.appendChild(sec('PHYSICS',
      '<div class="ppu-row"><div class="ppu-lbl">Physics simulation</div><div class="ppu-g" id="ppu-phys">' +
        btns([['1','On'],['0','Off']], 'ppu-phys', null).innerHTML +
      '</div>' +
      '<button type="button" class="ppu-btn" id="ppu-phys-reset">Reset</button>' +
      '</div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Skirt stability</div><div class="ppu-g" id="ppu-skirt">' +
        btns([['0','Standard'],['1','High'],['2','Ultra']], 'ppu-skirt', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Sim weight</div><div class="ppu-g" id="ppu-physw">' +
        btns([['all','All'],['hair','Hair'],['skirt','Skirt'],['bust','Bust']], 'ppu-physw', null).innerHTML +
      '</div>' +
      '<button type="button" class="ppu-btn" id="ppu-physw-off">Off</button>' +
      '</div>' +
      '<div class="ppu-hint">Reset re-initializes all rigid bodies &amp; springs (good after teleporting the model).</div>'
    ));

    /* --- Camera / scene quick row --- */
    body.appendChild(sec('CAMERA &SCENE',
      '<div class="ppu-row"><div class="ppu-lbl">Ground shadow</div><div class="ppu-g" id="ppu-gsh">' +
        btns([['1','On'],['0','Off']], 'ppu-gsh', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Fog</div><div class="ppu-g" id="ppu-fog">' +
        btns([['1','On'],['0','Off']], 'ppu-fog', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Exposure</div><div class="ppu-g">' +
        '<input id="ppu-exp" class="ppu-slider" type="range" min="0.4" max="2.4" step="0.05">' +
        '<span class="ppu-val" id="ppu-exp-v"></span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Auto-rotate</div><div class="ppu-g" id="ppu-rot">' +
        btns([['1','On'],['0','Off']], 'ppu-rot', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-cam-reset">Reset camera</button>' +
        '<button type="button" class="ppu-btn" id="ppu-gizmo">Gizmo</button>' +
        '<button type="button" class="ppu-btn" id="ppu-wire">Wireframe</button>' +
      '</div></div>'
    ));

    /* --- ShaderFX (MME-style post chain) --- */
    body.appendChild(sec('MME POST (SHADERFX)',
      '<div class="ppu-row"><div class="ppu-lbl">Global strength</div><div class="ppu-g">' +
        '<input id="ppu-sfx-str" class="ppu-slider" type="range" min="0" max="2" step="0.1" value="1">' +
        '<span class="ppu-val" id="ppu-sfx-str-v">1.0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g" id="ppu-sfx">' +
        btns([
          ['bloomSoft','Soft Bloom'],['crossFilter','Star Cross'],['filmGrade','Film Grade'],
          ['tonemap','ACES'],['chroma','Chroma'],['grain','Grain'],['crt','CRT'],
          ['outline','Outline'],['hsv','HSV'],['godrays','God Rays'],['nightvision','Night Vis'],
          ['analogtv','Analogue TV'],['oldfilm','Old Film'],['tiltshift','Tilt Shift'],
          ['hologram','Hologram'],['dreamy','Dreamy Glow'],['anamorphic','Anamorphic'],
          ['filmburn','Film Burn'],['vhs','VHS'],['glitch','Glitch'],
          ['lensdirt','Lens Dirt'],['bokeh','Bokeh Blur']
        ], 'ppu-sfx', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-sfx-open">Open FX panel</button>' +
        '<button type="button" class="ppu-btn" id="ppu-sfx-alloff">All off</button>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g" id="ppu-pclook">' +
        btns([['1','PC Look (one tap)']], 'ppu-pclook', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">PC Look = Soft Bloom + Film Grade + ACES tonemap (MME-style), the recommended staging look.</div>'
    ));


    /* --- Character / body FX --- */
    body.appendChild(sec('CHARACTER FX',
      '<div class="ppu-row"><div class="ppu-lbl">Skin glow</div><div class="ppu-g" id="ppu-skg">' +
        btns([['1','On'],['0','Off']], 'ppu-skg', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Skin wet</div><div class="ppu-g">' +
        '<input id="ppu-skw" class="ppu-slider" type="range" min="0" max="100" step="5" value="0">' +
        '<span class="ppu-val" id="ppu-skw-v">0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Skin sweat</div><div class="ppu-g">' +
        '<input id="ppu-sks" class="ppu-slider" type="range" min="0" max="100" step="5" value="0">' +
        '<span class="ppu-val" id="ppu-sks-v">0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Skin SSS</div><div class="ppu-g">' +
        '<input id="ppu-sss" class="ppu-slider" type="range" min="0" max="100" step="5" value="0">' +
        '<span class="ppu-val" id="ppu-sss-v">0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Rim light</div><div class="ppu-g" id="ppu-rim">' +
        btns([['1','On'],['0','Off']], 'ppu-rim', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Rim intensity</div><div class="ppu-g">' +
        '<input id="ppu-rimi" class="ppu-slider" type="range" min="0" max="3" step="0.1" value="0.9">' +
        '<span class="ppu-val" id="ppu-rimi-v">0.9</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Eye highlight</div><div class="ppu-g" id="ppu-eye">' +
        btns([['1','On'],['0','Off']], 'ppu-eye', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Hair anisotropy</div><div class="ppu-g" id="ppu-hair">' +
        btns([['1','On'],['0','Off']], 'ppu-hair', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Dissolve</div><div class="ppu-g" id="ppu-dis">' +
        btns([['1','On'],['0','Off']], 'ppu-dis', null).innerHTML +
        '<input id="ppu-dis-a" class="ppu-slider" type="range" min="0" max="1" step="0.05" value="0.5">' +
        '<span class="ppu-val" id="ppu-dis-v">0.50</span>' +
      '</div></div>'
    ));

    /* --- Atmosphere --- */
    body.appendChild(sec('ATMOSPHERE',
      '<div class="ppu-row"><div class="ppu-lbl">Particles</div><div class="ppu-g" id="ppu-part">' +
        btns([['none','Off'],['sakura','Sakura'],['snow','Snow'],['rain','Rain'],['firefly','Firefly'],
              ['ember','Ember'],['star','Star'],['ash','Ash'],['petal','Petal']], 'ppu-part', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Density</div><div class="ppu-g">' +
        '<input id="ppu-pden" class="ppu-slider" type="range" min="0.1" max="3" step="0.1" value="1">' +
        '<span class="ppu-val" id="ppu-pden-v">1.0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Head follow</div><div class="ppu-g" id="ppu-headf">' +
        btns([['1','On'],['0','Off']], 'ppu-headf', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Spot follow</div><div class="ppu-g" id="ppu-spotf">' +
        btns([['1','On'],['0','Off']], 'ppu-spotf', null).innerHTML +
      '</div></div>'
    ));

    /* --- Facial / Lip-sync --- */
    body.appendChild(sec('FACIAL & EXPRESSIONS',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-expr">' +
        btns([['neutral','Neutral'],['smile','Smile'],['eyesClosed','Eyes Closed'],
              ['angry','Angry'],['surprised','Surprised']], 'ppu-expr', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Expression intensity</div><div class="ppu-g">' +
        '<input id="ppu-expr-int" class="ppu-slider" type="range" min="0.1" max="1.5" step="0.05" value="1">' +
        '<span class="ppu-val" id="ppu-expr-int-v">1.00</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Morph weight</div><div class="ppu-g" id="ppu-morph-list">' +
        '<div class="ppu-hint">Loading morphs...</div>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Blink</div><div class="ppu-g" id="ppu-blink">' +
        btns([['1','On'],['0','Off']], 'ppu-blink', null).innerHTML +
        '<input id="ppu-blink-rate" class="ppu-slider" type="range" min="0" max="60" step="1" value="12">' +
        '<span class="ppu-val" id="ppu-blink-rate-v">12/min</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Audio-reactive</div><div class="ppu-g" id="ppu-audiorx">' +
        btns([['1','On'],['0','Off']], 'ppu-audiorx', null).innerHTML +
        '<input id="ppu-beat-str" class="ppu-slider" type="range" min="0" max="2" step="0.1" value="1">' +
        '<span class="ppu-val" id="ppu-beat-str-v">1.0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Emotion presets</div><div class="ppu-g" id="ppu-emotion">' +
        btns([['emo-cheerful','Cheerful'],['emo-shy','Shy'],['emo-angry','Angry'],
              ['emo-love','Love'],['emo-calm','Calm'],['emo-energy','Energy']], 'ppu-emotion', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">Intensity applies to expression presets. Morph weight sliders populate after loading morphNames from the model.</div>'
    ));

    /* --- Stage FX --- */
    body.appendChild(sec('STAGE FX',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-stage">' +
        btns([['stagelights','Stage Lights'],['ribbon','Hand Ribbon'],['sparks','Hand Sparks'],
              ['fireworks','Fireworks'],['candles','Candles'],['aura','Aura Ring'],
              ['circle','Summoning Circle'],['holy','Holy Light'],['laser','Laser Eyes'],
              ['threads','Hand Threads'],['blossoms','Hand Blossoms']], 'ppu-stage', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-fw-go">Trigger Fireworks</button>' +
        '<button type="button" class="ppu-btn" id="ppu-stage-off">All stage FX off</button>' +
      '</div></div>' +
      '<div class="ppu-hint">Hand effects need a loaded model; some need a model with MMD bones.</div>'
    ));

    /* --- Background & Lyrics --- */
    body.appendChild(sec('BACKGROUND & LYRICS',
      '<div class="ppu-row"><div class="ppu-lbl">Background</div><div class="ppu-g" id="ppu-bg">' +
        btns([['none','None'],['image','Image'],['video','Video']], 'ppu-bg', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">BG Opacity</div><div class="ppu-g">' +
        '<input id="ppu-bg-op" class="ppu-slider" type="range" min="0" max="100" step="1" value="100">' +
        '<span class="ppu-val" id="ppu-bg-op-v">100</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-bg-pick">Pick Image</button>' +
        '<button type="button" class="ppu-btn" id="ppu-bg-vid-pick">Pick Video</button>' +
        '<button type="button" class="ppu-btn" id="ppu-bg-clear">Clear BG</button>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Lyrics</div><div class="ppu-g">' +
        '<input id="ppu-lyrics" class="ppu-slider" type="range" min="0" max="100" step="1" value="0">' +
        '<span class="ppu-val" id="ppu-lyrics-v">0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-lyrics-set">Set Lyrics</button>' +
        '<button type="button" class="ppu-btn" id="ppu-lyrics-clear">Clear Lyrics</button>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Style</div><div class="ppu-g" id="ppu-lyrics-style">' +
        btns([['karaoke','Karaoke'],['scroll','Scroll'],['static','Static']], 'ppu-lyrics-style', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">Pick 4K image or video for background. Lyrics overlay supports karaoke (highlighted lines), scrolling, or static. Use progress slider for karaoke sync.</div>'
    ));

    /* --- Export & Recording --- */
    body.appendChild(sec('EXPORT & RECORDING',
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-screenshot">Screenshot</button>' +
        '<button type="button" class="ppu-btn" id="ppu-delayed-shot">Delayed Shot</button>' +
        '<button type="button" class="ppu-btn" id="ppu-record-start">Record Start</button>' +
        '<button type="button" class="ppu-btn" id="ppu-record-stop">Record Stop</button>' +
        '<button type="button" class="ppu-btn" id="ppu-export-model">Export Model</button>' +
        '<button type="button" class="ppu-btn" id="ppu-export-settings">Export Settings</button>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Volume</div><div class="ppu-g">' +
        '<input id="ppu-vol" class="ppu-slider" type="range" min="0" max="100" step="1" value="50">' +
        '<span class="ppu-val" id="ppu-vol-v">50</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Camera Path</div><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-record-camera">Record Cam Path</button>' +
        '<button type="button" class="ppu-btn" id="ppu-camera-path">Path Presets</button>' +
      '</div></div>' +
      '<div class="ppu-hint">Capture screenshots, record video, export models/presets. Volume control for audio-reactive effects.</div>'
    ));

    /* --- Motion --- */
    body.appendChild(sec('MOTION',
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-play">Play</button>' +
        '<button type="button" class="ppu-btn" id="ppu-pause">Pause</button>' +
        '<button type="button" class="ppu-btn" id="ppu-stop">Stop</button>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Speed</div><div class="ppu-g">' +
        '<input id="ppu-spd" class="ppu-slider" type="range" min="0.1" max="2.5" step="0.05" value="1">' +
        '<span class="ppu-val" id="ppu-spd-v">1.00</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Loop</div><div class="ppu-g" id="ppu-loop">' +
        btns([['1','On'],['0','Off']], 'ppu-loop', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Reverse</div><div class="ppu-g" id="ppu-rev">' +
        btns([['1','On'],['0','Off']], 'ppu-rev', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-step-b">-1 frame</button>' +
        '<button type="button" class="ppu-btn" id="ppu-step-f">+1 frame</button>' +
      '</div></div>'
    ));

    /* --- Camera presets --- */
    body.appendChild(sec('CAMERA PRESETS',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-camp">' +
        btns([['full','Full'],['front','Front'],['side','Side'],['closeup','Close-up'],
              ['top','Top'],['low','Low']], 'ppu-camp', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">FOV</div><div class="ppu-g">' +
        '<input id="ppu-fov" class="ppu-slider" type="range" min="20" max="100" step="1" value="46">' +
        '<span class="ppu-val" id="ppu-fov-v">46</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Turntable</div><div class="ppu-g" id="ppu-turn">' +
        btns([['1','On'],['0','Off']], 'ppu-turn', null).innerHTML +
      '</div></div>'
    ));

    /* --- RAM --- */
    body.appendChild(sec('RAM & MEMORY',
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-ram-clean">Clean RAM now</button>' +
        '<button type="button" class="ppu-btn" id="ppu-ram-auto">Auto-clean: --</button>' +
      '</div></div>' +
      '<div id="ppu-mem" class="ppu-hint">GPU textures: -- &nbsp;|&nbsp; JS heap: -- &nbsp;|&nbsp; VRAM: --</div>'
    ));

    /* --- Stats --- */
    body.appendChild(sec('LIVE',
      '<div id="ppu-stats">' +
        '<div><b id="ppu-fps-live">--</b>FPS</div>' +
        '<div><b id="ppu-draw">--</b>Draw calls</div>' +
        '<div><b id="ppu-tris">--</b>Triangles</div>' +
        '<div><b id="ppu-mesh">--</b>Active meshes</div>' +
      '</div>'
    ));
    wrap.appendChild(sheet);
    document.body.appendChild(wrap);

    ui.els = {
      wrap: wrap, pill: pill, sheet: sheet, body: body,
      fps: g('ppu-fps'), fpsv: g('ppu-fps-v'),
      live: g('ppu-fps-live'), draw: g('ppu-draw'), tris: g('ppu-tris'), mesh: g('ppu-mesh'),
      pix: g('ppu-pill-txt'), dot: pill.querySelector('.ppu-dot')
    };
  }

  function sec(title, html) {
    var s = el('div', 'ppu-sec');
    s.appendChild(el('h4', '', title));
    var w = el('div', '', '');
    w.innerHTML = html;
    s.appendChild(w);
    return s;
  }
  function g(id) { return document.getElementById(id); }
  function btns(pairs, cls, _) {
    var wrap = el('div');
    pairs.forEach(function (p) {
      var b = el('button', 'ppu-btn', p[1]);
      b.type = 'button';
      b.setAttribute('data-v', p[0]);
      b.setAttribute('data-cls', cls);
      wrap.appendChild(b);
    });
    return wrap;
  }
  function row(html) {
    var r = el('div', 'ppu-row');
    r.innerHTML = html;
    return r;
  }

  /* ------------------------------------------------------------------ * wiring */
  function wire() {
    var e = ui.els;
    e.pill.addEventListener('click', toggle);

    var fpsChips = document.querySelectorAll('#ppu-fps-s .ppu-btn');
    fpsChips.forEach(function (b) {
      b.addEventListener('click', function () {
        var v = Number(b.getAttribute('data-v'));
        ui.cfg.cap = v;
        doFps(v);
        save();
      });
    });
    e.fps.addEventListener('input', function () {
      ui.cfg.cap = Number(e.fps.value);
      doFps(ui.cfg.cap);
      save();
    });

    wireGrid('ppu-q', function (k) { run('qualityPreset', k); cfgMark('ppu-q', k); });
    wireGrid('ppu-dpr', function (v) { var n = Number(v); ui.cfg.dpr = n; run('dpr', n); cfgDpr(); save(); });
    wireGrid('ppu-msaa', function (v) { run('msaa', Number(v)); });
    wireGrid('ppu-fxaa', function (v) { run('fxaa', v === '1'); });
    wireGrid('ppu-shadow', function (v) { run('setShadowQuality', Number(v)); });
    wireGrid('ppu-mshadow', function (v) { run('setModelShadow', v === '1'); });
    wireGrid('ppu-ol', function (v) {
      var on = v === '1';
      run('setOutline', on, '{"r":0.03,"g":0.03,"b":0.03}', 1.5);
      document.querySelectorAll('#ppu-ol .ppu-btn').forEach(function (b2) {
        b2.classList.toggle('ppu-on', b2.getAttribute('data-v') === v);
      });
      ui.cfg.ol = on;
      save();
    });
    // AutoGuard wiring
    wireGrid('ppu-guard', function (v) {
      ui.cfg.guard = v === '1';
      GUARD.samples = [];
      if (ui.cfg.guard) { run('dpr', DPR_RUNGS[GUARD.rung]); }
      document.querySelectorAll('#ppu-guard .ppu-btn').forEach(function (b2) {
        b2.classList.toggle('ppu-on', b2.getAttribute('data-v') === v);
      });
      save();
    });
    wireGrid('ppu-guard-target', function (v) {
      ui.cfg.guardTarget = Number(v);
      save();
    });
    wireGrid('ppu-tone', function (v) { run('setToneMappingStyle', v); });

    /* LOOKS */
    wireGrid('ppu-flt', function (k) { run('applyFilterPreset', k); });
    wireGrid('ppu-lit', function (k) { run('applyLightPreset', k); });
    wireGrid('ppu-look', function (k) { run('setLookPreset', k); });
    wireGrid('ppu-sty', function (k) {
      run('setStylizedPreset', k);
      // the stylized presets also flip image-processing knobs; refresh those chips
      try { refreshFxState(); } catch (e) {}
    });
    wireGrid('ppu-sky', function (k) { run('sky', k); });
    wireGrid('ppu-grd', function (k) { run('ground', k); });

    /* PHYSICS */
    ui.phy = { phys: ui.cfg.phys !== false, skirt: Number(ui.cfg.skirt) || 0, weight: 'all' };
    var PHY = ui.phy;
    wireGrid('ppu-phys', function (v) {
      PHY.phys = v === '1';
      ui.cfg.phys = PHY.phys;
      run('physics', PHY.phys);
      run('setPhysicsWeight', 'all', PHY.phys ? 1 : 0);
      syncSkirt();
      save();
    });
    wireGrid('ppu-skirt', function (v) {
      PHY.skirt = Number(v);
      ui.cfg.skirt = PHY.skirt;
      syncSkirt();
      save();
    });
    function syncSkirt() {
      if (PHY.phys) run('setSkirtStability', PHY.skirt);
      else run('setSkirtStability', 0);
    }
    wireGrid('ppu-physw', function (g) {
      PHY.weight = g;
      run('setPhysicsWeight', g, g === 'all' ? 1 : 0.6);
    });
    g('ppu-physw-off').addEventListener('click', function () {
      run('setPhysicsWeight', 'all', 0);
      PHY.weight = 'all';
    });
    g('ppu-phys-reset').addEventListener('click', function () {
      run('physicsReset');
      toast('Physics reset');
    });

    /* CAMERA & SCENE */
    wireGrid('ppu-gsh', function (v) { run('groundShadow', v === '1'); });
    var FOG = { on: false };
    wireGrid('ppu-fog', function (v) {
      FOG.on = v === '1';
      run('fog', FOG.on, 0.2);
    });
    var expEl = g('ppu-exp'), expV = g('ppu-exp-v');
    if (expEl) expEl.addEventListener('input', function () {
      var v = Number(expEl.value);
      run('exposure', v);
      if (expV) expV.textContent = v.toFixed(2);
    });
    wireGrid('ppu-rot', function (v) { run('autoRotate', v === '1'); });
    g('ppu-cam-reset').addEventListener('click', function () { run('resetCamera'); });
    g('ppu-gizmo').addEventListener('click', function () {
      var on = !ui.gizmoOn;
      ui.gizmoOn = on;
      run('gizmo', on ? 'move' : 'off');
    });
    g('ppu-wire').addEventListener('click', function () {
      var on = !ui.wireOn;
      ui.wireOn = on;
      run('wireframe', on);
    });

    var fxmap = { ssao: null, bloom: null, dof: null, mblur: null, vol: null, flare: null,
                  chroma: null, vign: null, grain: null, sharpen: null, ssr: null, gmirror: null, glow: null };
    document.querySelectorAll('#ppu-fx .ppu-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-v');
        var on = !b.classList.contains('ppu-on');
        b.classList.toggle('ppu-on', on);
        fxApply(k, on);
      });
    });

    // Mirror quality selector
    var mirqState = { active: false, current: 'mid' };
    document.querySelectorAll('#ppu-mirq .ppu-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-v');
        var on = !b.classList.contains('ppu-on');
        b.classList.toggle('ppu-on', on);
        if (on && mirqState.active) {
          run('setMirrorQuality', k);
          mirqState.current = k;
        }
      });
    });

    // Track ground mirror state for mirror quality button
    var gmirrorActive = false;
    fxApply = (function (orig) {
      return function (k, on) {
        orig(k, on);
        if (k === 'gmirror') {
          gmirrorActive = on;
          if (on && mirqState.current !== 'mid') {
            run('setMirrorQuality', mirqState.current);
          }
        }
      };
    })(fxApply);

    // CRAZY MIRROR button
    var crazyBtn = document.getElementById('ppu-crazy-mirror');
    if (crazyBtn) {
      crazyBtn.addEventListener('click', function () {
        this.classList.toggle('ppu-on');
        run('crazyMirror');
      });
    }

    document.querySelectorAll('#ppu-sfx .ppu-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-v');
        var on = !b.classList.contains('ppu-on');
        b.classList.toggle('ppu-on', on);
        sfxEnable(id, on);
      });
    });
    /* ---- Character FX wiring ---- */
    wireGrid('ppu-skg', function (v) { run('skinGlow', v === '1'); });
    slide('ppu-skw', 'ppu-skw-v', 0, function (n) { run('skinWet', n); });
    slide('ppu-sks', 'ppu-sks-v', 0, function (n) { run('skinSweat', n, 60); });
    slide('ppu-sss', 'ppu-sss-v', 0, function (n) { run('setSkinSSS', n); });
    var RIM = { on: false, i: 0.9 };
    function rimApply() {
      run('setRimLight', RIM.on, RIM.i, '{"r":0.6,"g":0.75,"b":1}');
    }
    wireGrid('ppu-rim', function (v) { RIM.on = v === '1'; rimApply(); });
    slide('ppu-rimi', 'ppu-rimi-v', 1, function (n) { RIM.i = n; if (RIM.on) rimApply(); });
    wireGrid('ppu-eye', function (v) { run('setEyeHighlight', v === '1', 1); });
    wireGrid('ppu-hair', function (v) { run('setHairAniso', v === '1', 1); });
    var DIS = { on: false, a: 0.5 };
    function disApply() { run('setDissolve', DIS.on, DIS.a, 0.4); }
    wireGrid('ppu-dis', function (v) { DIS.on = v === '1'; disApply(); });
    slide('ppu-dis-a', 'ppu-dis-v', 2, function (n) { DIS.a = n; if (DIS.on) disApply(); });

    /* ---- Atmosphere wiring ---- */
    wireGrid('ppu-part', function (v) { run('setAmbientParticles', v); });
    slide('ppu-pden', 'ppu-pden-v', 1, function (n) { run('setParticleDensity', n); });
    wireGrid('ppu-headf', function (v) { run('setHeadFollow', v === '1'); });
    wireGrid('ppu-spotf', function (v) { run('setSpotlightFollow', v === '1'); });

    /* ---- Facial / Lip-sync wiring ---- */
    var EXPR = { on: 'neutral', intensity: 1 };
    wireGrid('ppu-expr', function (v) {
      EXPR.on = v;
      if (v !== 'neutral') { run('expressionPreset', v); run('morph', v, EXPR.intensity); }
      else { run('resetMorphs'); run('expressionPreset', 'neutral'); }
    });
    slide('ppu-expr-int', 'ppu-expr-int-v', 2, function (n) {
      EXPR.intensity = n;
      g('ppu-expr-int-v').textContent = n.toFixed(2);
      if (EXPR.on !== 'neutral') { run('morph', EXPR.on, n); }
    });
    var BLINK = { on: false, rate: 12, next: 0, morphs: [] };
    wireGrid('ppu-blink', function (v) { BLINK.on = v === '1'; });
    slide('ppu-blink-rate', 'ppu-blink-rate-v', 0, function (n) {
      BLINK.rate = Math.max(0, n);
      g('ppu-blink-rate-v').textContent = n + '/min';
    });
    function blinkTick() {
      if (!BLINK.on || BLINK.rate <= 0) return;
      var now = Date.now();
      if (now < BLINK.next) return;
      BLINK.next = now + Math.max(150, Math.round(60000 / Math.max(1, BLINK.rate)) * (0.7 + Math.random() * 0.9));
      if (!BLINK.morphs.length) {
        try { BLINK.morphs = JSON.parse(run('morphNames')); } catch (e) {}
      }
      var eyes = BLINK.morphs.filter(function (m) { return /閉|瞑|close|blink|eyes/i.test(m); });
      if (!eyes.length) eyes = BLINK.morphs.filter(function (m) { return /eye/i.test(m); });
      if (eyes.length) {
        run('morph', eyes[0], 0.95);
        setTimeout(function () { run('morph', eyes[0], 0); }, 80);
      }
    }
    // Build dynamic morph weight sliders
    var MORPH_CACHE = [];
    function buildMorphList() {
      run('morphNames'); // deferred via callback below handled in shaderfx/refresh
      if (MORPH_CACHE.length) return renderMorphList();
      // try immediately
      var names = run('morphNames');
      if (names && typeof names === 'string') {
        try { MORPH_CACHE = JSON.parse(names); renderMorphList(); } catch(e) {}
      }
    }
    function renderMorphList() {
      var container = g('ppu-morph-list');
      if (!container) return;
      var html = '';
      if (!MORPH_CACHE.length) { html = '<div class="ppu-hint">No morphs found (load a model)</div>'; }
      else {
        MORPH_CACHE.forEach(function(name, i) {
          html += '<div class="ppu-row"><div class="ppu-lbl" style="width:auto;max-width:120px">' +
            escapeHtml(name) + '</div>' +
            '<div class="ppu-g"><input id="ppu-morph-' + i + '" class="ppu-slider" type="range" min="0" max="1" step="0.01" value="0">' +
            '<span class="ppu-val" id="ppu-morph-v-' + i + '">0.00</span></div></div>';
        });
      }
      container.innerHTML = html;
      MORPH_CACHE.forEach(function(name, i) {
        var inp = g('ppu-morph-' + i);
        var lab = g('ppu-morph-v-' + i);
        if (!inp || !lab) return;
        inp.addEventListener('input', function () {
          var v = Number(inp.value);
          lab.textContent = v.toFixed(2);
          run('morph', name, v);
        });
      });
    }
    function escapeHtml(s) { return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
    wireGrid('ppu-audiorx', function (v) {
      run('setBeatSync', v === '1');
    });
    slide('ppu-beat-str', 'ppu-beat-str-v', 1, function (n) {
      run('setBeatStrength', n);
      g('ppu-beat-str-v').textContent = n.toFixed(1);
    });
    // Emotion presets
    wireGrid('ppu-emotion', function (v) {
      switch (v) {
        case 'emo-cheerful': run('expressionPreset','smile'); run('morph','smile',1); run('setToneMappingStyle','neutral'); run('applyFilterPreset','vivid'); break;
        case 'emo-shy': run('expressionPreset','eyesClosed'); run('morph','eyesClosed',0.8); run('applyFilterPreset','soft'); break;
        case 'emo-angry': run('expressionPreset','angry'); run('morph','angry',1); run('applyFilterPreset','cinema'); break;
        case 'emo-love': run('expressionPreset','smile'); run('morph','smile',0.7); run('applyFilterPreset','soft'); break;
        case 'emo-calm': run('expressionPreset','neutral'); run('resetMorphs'); run('applyFilterPreset','neutral'); break;
        case 'emo-energy': run('expressionPreset','surprised'); run('morph','surprised',1); run('applyFilterPreset','cinema'); break;
      }
    });

    // Global ShaderFX strength
    slide('ppu-sfx-str', 'ppu-sfx-str-v', 1, function (n) {
      safe(function () {
        if (!window.ShaderFX) return;
        window.ShaderFX.list().forEach(function (x) {
          if (x.enabled) { window.ShaderFX.setParam(x.id, 'strength', n); }
        });
      });
    });

    // Rebuild morph list when sheet opens (so morphNames is available)
    g('ppu-pill').addEventListener('click', function () {
      setTimeout(buildMorphList, 300);
    });
    var _origRefreshStats = refreshStats;
    refreshStats = function(force) {
      _origRefreshStats(force);
      blinkTick();
    };

    /* ---- Background & Lyrics wiring ---- */
    // Background
    wireGrid('ppu-bg', function (v) { safe(function() { window.__MMDplus.setBgMode(v); }); });
    slide('ppu-bg-op', 'ppu-bg-op-v', 0, function (n) { run('setBgOpacity', n / 100); });
    g('ppu-bg-pick').addEventListener('click', function () { pickFile('image/*', function (data) { run('setBgImage', data); }); });
    g('ppu-bg-vid-pick').addEventListener('click', function () { pickFile('video/*', function (data) { run('setBgVideo', data); }); });
    g('ppu-bg-clear').addEventListener('click', function () { run('clearBg'); });

    // Lyrics
    slide('ppu-lyrics', 'ppu-lyrics-v', 0, function (n) { run('setLyricsProgress', n / 100); });
    g('ppu-lyrics-set').addEventListener('click', function () { setLyricsPrompt(); });
    g('ppu-lyrics-clear').addEventListener('click', function () { run('clearLyrics'); });
    wireGrid('ppu-lyrics-style', function (v) { run('setLyricsMode', v); });

    function pickFile(accept, callback) {
      var input = document.createElement('input');
      input.type = 'file';
      input.accept = accept;
      input.onchange = function (e) {
        var file = e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (evt) { callback(evt.target.result); };
        reader.readAsDataURL(file);
      };
      input.click();
    }
    function setLyricsPrompt() {
      var text = prompt('Enter lyrics (one line per line):');
      if (text) run('setLyrics', text);
    }
    /* ---- Camera Path wiring ---- */
    g('ppu-record-camera').addEventListener('click', function () { run('recordCameraPath'); });
    g('ppu-camera-path').addEventListener('click', function () { run('cameraPathKeyframes'); });

    /* ---- Export & Recording wiring ---- */
    g('ppu-screenshot').addEventListener('click', function () { run('screenshot'); });
    g('ppu-delayed-shot').addEventListener('click', function () { run('delayedShot', 3); });
    g('ppu-record-start').addEventListener('click', function () { run('recordStart'); });
    g('ppu-record-stop').addEventListener('click', function () { run('recordStop'); });
    g('ppu-export-model').addEventListener('click', function () { run('exportModel'); });
    g('ppu-export-settings').addEventListener('click', function () { run('exportSettings'); });
    slide('ppu-vol', 'ppu-vol-v', 0, function (n) { run('volume', n / 100); });

    /* ---- Stage FX wiring (chips toggle individual effects) ---- */
    var STAGE = { stagelights:false, ribbon:false, sparks:false, fireworks:false, candles:false,
                  aura:false, circle:false, holy:false, laser:false, threads:false, blossoms:false };
    document.querySelectorAll('#ppu-stage .ppu-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-v');
        var on = !b.classList.contains('ppu-on');
        b.classList.toggle('ppu-on', on);
        STAGE[k] = on;
        stageApply(k, on);
      });
    });
    function stageApply(k, on) {
      try {
        switch (k) {
          case 'stagelights': run('setStageLights', on, '#bfd0ff', 0.6); break;
          case 'ribbon': run('setHandRibbon', on, '#8cc8ff', 0.28); break;
          case 'sparks': run('setHandSparks', on, '#ffd27a', 30); break;
          case 'fireworks': run('setFireworks', on, '#ffb0d0'); break;
          case 'candles': run('setCandleFlames', on, 'head'); break;
          case 'aura': run('setAuraRing', on, '#7ab8ff', 1.4); break;
          case 'circle': run('setSummoningCircle', on, '#a070ff', 2.4); break;
          case 'holy': run('setHolyLight', on, 0.7); break;
          case 'laser': run('setLaserEyes', on, '#ff3b3b'); break;
          case 'threads': run('setHandThreads', on, '#ff8ac0', 0.12); break;
          case 'blossoms': run('setHandBlossoms', on, '#ffb8d8'); break;
        }
      } catch (e) {}
    }
    g('ppu-fw-go').addEventListener('click', function () { run('triggerFireworks', 1); });
    g('ppu-stage-off').addEventListener('click', function () {
      document.querySelectorAll('#ppu-stage .ppu-btn').forEach(function (b) { b.classList.remove('ppu-on'); });
      Object.keys(STAGE).forEach(function (k) { STAGE[k] = false; stageApply(k, false); });
    });

    /* ---- Motion wiring ---- */
    g('ppu-play').addEventListener('click', function () { run('play'); });
    g('ppu-pause').addEventListener('click', function () { run('pause'); });
    g('ppu-stop').addEventListener('click', function () { run('stop'); });
    slide('ppu-spd', 'ppu-spd-v', 2, function (n) { run('speed', n); });
    wireGrid('ppu-loop', function (v) { run('loop', v === '1'); });
    wireGrid('ppu-rev', function (v) { run('setMotionReverse', v === '1'); });
    g('ppu-step-b').addEventListener('click', function () { run('stepFrame', -1); });
    g('ppu-step-f').addEventListener('click', function () { run('stepFrame', 1); });

    /* ---- Camera presets wiring ---- */
    wireGrid('ppu-camp', function (v) { run('camPreset', v); });
    slide('ppu-fov', 'ppu-fov-v', 0, function (n) { run('fov', n * Math.PI / 180); });
    wireGrid('ppu-turn', function (v) { run('setTurntable', v === '1'); });

    // RAM controls
    var ramAuto = true; ui.ramAuto = ramAuto; ui.ramDirty = 0;
    function markRamBtn() {
      var b = g('ppu-ram-auto');
      if (b) { b.textContent = 'Auto-clean: ' + (ui.ramAuto ? 'ON' : 'OFF'); b.classList.toggle('ppu-on', !!ui.ramAuto); }
    }
    markRamBtn();
    g('ppu-ram-clean').addEventListener('click', function () { ramClean(); refreshStats(true); });
    g('ppu-ram-auto').addEventListener('click', function () { ui.ramAuto = !ui.ramAuto; markRamBtn(); });

    g('ppu-sfx-open').addEventListener('click', function () { sfxOpen(); });
    // PC Look: one tap stages the MME-style chain + native film grade
    wireGrid('ppu-pclook', function (v) {
      applyPCLook(v === '1');
      document.querySelectorAll('#ppu-pclook .ppu-btn').forEach(function (b2) {
        b2.classList.toggle('ppu-on', b2.getAttribute('data-v') === v);
      });
    });
    function applyPCLook(on) {
      safe(function () {
        if (!window.ShaderFX) return;
        ['bloomSoft', 'filmGrade'].forEach(function (id) {
          window.ShaderFX.enable(id, on);
          if (on) { window.ShaderFX.setParam(id, 'strength', 0.8); }
        });
        window.ShaderFX.enable('tonemap', on);
      });
      // native film grading to match
      if (on) {
        run('setToneMappingStyle', 'film');
        run('bloom', true, 0.28);
        run('setSharpen', true, 0.25);
      } else {
        run('setToneMappingStyle', 'neutral');
        run('bloom', false, 0.4);
        run('setSharpen', false, 0.3);
      }
      // mirror ShaderFX enabled state onto the MME chips
      safe(function () {
        if (!window.ShaderFX) return;
        var on = {};
        window.ShaderFX.list().forEach(function (x) { on[x.id] = !!x.enabled; });
        document.querySelectorAll('#ppu-sfx .ppu-btn').forEach(function (b) {
          b.classList.toggle('ppu-on', !!on[b.getAttribute('data-v')]);
        });
      });
    }
    g('ppu-sfx-alloff').addEventListener('click', function () {
      document.querySelectorAll('#ppu-sfx .ppu-btn').forEach(function (b) { b.classList.remove('ppu-on'); });
      safe(function () { if (window.ShaderFX) window.ShaderFX.list().forEach(function (x) { window.ShaderFX.enable(x.id, false); }); });
    });

    // drag to dismiss: grabber swipe down
    var startY = 0, moved = false;
    g('ppu-grab').addEventListener('pointerdown', function (ev) { startY = ev.clientY; moved = false; });
    g('ppu-grab').addEventListener('pointermove', function (ev) {
      if (startY && ev.clientY - startY > 60) { moved = true; toggle(); startY = 0; }
    });
    g('ppu-grab').addEventListener('pointerup', function () { startY = 0; });
  }

  /* Range-slider helper: reads .value, shows a label, calls fn(number, rawString). */
  function slide(id, labelId, decimals, fn) {
    var input = g(id);
    if (!input) return;
    var lab = labelId ? g(labelId) : null;
    function show() {
      if (lab) lab.textContent = decimals ? Number(input.value).toFixed(decimals) : String(input.value);
    }
    input.addEventListener('input', function () { show(); fn(Number(input.value)); });
    show();
  }

  function wireGrid(sel, fn, multi) {
    var bs = document.querySelectorAll('#' + sel + ' .ppu-btn');
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        if (!multi) bs.forEach(function (x) { x.classList.toggle('ppu-on', x === b); });
        fn(b.getAttribute('data-v'), b);
      });
    });
  }

  function toggle() {
    var e = ui.els;
    var open = !e.sheet.classList.contains('ppu-open');
    e.sheet.classList.toggle('ppu-open', open);
    ui.cfg.open = open;
    save();
    if (open) { syncAll(); refreshStats(true); }
  }

  /* ------------------------------------------------------------------ * actions */
  function run(name) {
    var a = Array.prototype.slice.call(arguments, 1);
    return safe(function () { var A = api(); if (!A) return null; var f = A[name]; if (typeof f !== 'function') return null; return f.apply(A, a); });
  }
  function cfgMark(sel, val) {
    document.querySelectorAll('#' + sel + ' .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', b.getAttribute('data-v') === String(val));
    });
  }
  function doFps(v) {
    run('setFpsCap', v);
    var e = ui.els;
    e.fpsv.textContent = v > 0 ? v + ' FPS' : 'Unlimited';
    e.fps.value = Math.max(15, Math.min(240, v));
    document.querySelectorAll('#ppu-fps-s .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', Number(b.getAttribute('data-v')) === v);
    });
  }
  function cfgDpr() {
    cfgMark('ppu-dpr', ui.cfg.dpr);
  }

  var FXST = { ssao:false, bloom:false, dof:false, mblur:false, vol:false, flare:false,
               chroma:false, vign:false, grain:false, sharpen:false, ssr:false, gmirror:false, glow:false };
  function fxApply(k, on) {
    FXST[k] = on;
    try {
      switch (k) {
        case 'ssao': run('setSSAO', on, on ? 0.75 : 0); break;
        case 'bloom': run('bloom', on, 0.4); break;
        case 'dof': run('setDOF', on, on ? 12 : 10, on ? 1.2 : 0.5); break;
        case 'mblur': run('setMotionBlur', on, 0.3); break;
        case 'vol': run('setVolumetricLight', on, 0.3); break;
        case 'flare': run('setLensFlare', on, 0.3); break;
        case 'chroma': run('setChromaticAberration', on, 0.004); break;
        case 'vign': run('setVignette', on, 0.3); break;
        case 'grain': run('setGrain', on, 0.08); break;
        case 'sharpen': run('setSharpen', on, 0.4); break;
        case 'ssr': run('setSSR', on, 'mid'); break;
        case 'gmirror': run('setGroundMirror', on); break;
        case 'glow': run('setAgX', on, 0.5); break;
      }
    } catch (e) {}
  }

  function sfxEnable(id, on) {
    safe(function () {
      if (!window.ShaderFX) return;
      window.ShaderFX.enable(id, on);
      if (on) {
        // nicer defaults per effect
        try {
          switch (id) {
            case 'bloomSoft': window.ShaderFX.setParam(id, 'threshold', 0.62); window.ShaderFX.setParam(id, 'strength', 0.75); break;
            case 'filmGrade': window.ShaderFX.setParam(id, 'saturation', 1.08); window.ShaderFX.setParam(id, 'vignette', 0.22); break;
            case 'tonemap': window.ShaderFX.setParam(id, 'mix', 0.85); break;
          }
        } catch (e2) {}
      }
    });
  }
  function sfxOpen() { safe(function () { window.ShaderFX && window.ShaderFX.open(); }); }

  /* ------------------------------------------------------------------ * sync */
  function syncAll() {
    var c = ui.cfg;
    doFps(c.cap);
    cfgDpr();
    var e = ui.els;
    e.pill.classList.toggle('ppu-hot', false);
    // AutoGuard chips
    document.querySelectorAll('#ppu-guard .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', b.getAttribute('data-v') === (c.guard ? '1' : '0'));
    });
    document.querySelectorAll('#ppu-guard-target .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', Number(b.getAttribute('data-v')) === (Number(c.guardTarget) || 90));
    });
    if (c.ol) cfgMark('ppu-ol', 1);
    // physics state (persisted via cfg), chip index 1=ON when phys is true
    var phOn = ui.cfg.phys !== false;
    if (ui.phy) ui.phy.phys = phOn;
    document.querySelectorAll('#ppu-phys .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', b.getAttribute('data-v') === (phOn ? '1' : '0'));
    });
    document.querySelectorAll('#ppu-skirt .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', Number(b.getAttribute('data-v')) === (Number(ui.cfg.skirt) || 0));
    });
    // reflect native state
    refreshFxState();
  }

  /* ------------------------------------------------------------------ * stats */
  var last = { time: 0 };
  function startStats() {
    if (ui.statsTimer) return;
    ui.statsTimer = setInterval(function () {
      try { refreshStats(false); } catch (e) {}
      try { if (ui.cfg.guard) guardTick(); } catch (e2) {}
      try { ramTick(); } catch (e3) {}
    }, 700);
  }
  function refreshStats(force) {
    var now = performance.now();
    if (!force && now - last.time < 550) return;
    last.time = now;
    var p = run('perf');
    if (p && typeof p === 'string') {
      try {
        var o = JSON.parse(p);
        var e = ui.els;
        e.live.textContent = Math.round(o.fps || 0);
        e.draw.textContent = o.activeMeshes || 0;
        e.tris.textContent = (o.triangles ? (o.triangles / 1000).toFixed(0) + 'k' : '--');
        if (e.mesh && o.activeMeshes != null) e.mesh.textContent = o.activeMeshes;
      } catch (e2) {}
    }
    // memory readout
    safe(function () {
      var m = g('ppu-mem');
      if (!m) return;
      var parts = [];
      try {
        var eng = window.__MMD && window.__MMD.engine;
        if (eng && eng.getLoadedTexturesCache) parts.push('textures ' + eng.getLoadedTexturesCache().length);
      } catch (e) {}
      try {
        if (performance.memory) parts.push('heap ' + Math.round(performance.memory.usedJSHeapSize / 1048576) + ' MB');
      } catch (e) {}
      try {
        var gl = window.__MMD && window.__MMD.engine && (window.__MMD.engine._gl || window.__MMD.engine._glctx);
        if (gl && gl.getParameter) {
          var MB = 1048576;
          var rt = gl.getParameter(gl.RENDERER) || '';
          parts.push(String(rt).slice(0, 24));
        }
      } catch (e) {}
      m.textContent = parts.join('  |  ') || 'GPU stats unavailable';
    });
  }

  /* Periodic RAM hygiene: when the JS heap grows past its baseline or the texture
     cache accumulates dead entries, free what is no longer referenced. */
  var RAMB = { baseline: 0, last: 0 };
  function ramTick() {
    if (!ui.ramAuto) return;
    var now = performance.now();
    if (now - RAMB.last < 20000) return;   // at most one sweep every 20s
    RAMB.last = now;
    try {
      var eng = window.__MMD && window.__MMD.engine;
      if (!eng || !eng.getLoadedTexturesCache) return;
      var cache = eng.getLoadedTexturesCache();
      var scene = window.__MMD.scene;
      var alive = {};
      try { if (scene && scene.textures) scene.textures.forEach(function (t) { if (t) alive[t.uniqueId] = 1; }); } catch (e) {}
      var dead = 0;
      for (var i = 0; i < cache.length; i++) { var t = cache[i]; if (t && !alive[t.uniqueId]) dead++; }
      if (dead > 8) ramClean();
    } catch (e) {}
  }

  /* ------------------------------------------------------------------ * boot */
  // Exposed for the bundle's boot path (called right after the engine is ready).
  window.__installPlusUi = function () {
    try {
      if (!window.__plusUiMounted) { install(); window.__plusUiMounted = true; }
      else syncAll();
    } catch (e) { /* ignore */ }
    return true;
  };

  // Auto-install if running outside the bundle boot path (browser preview / standalone).
  function __auto() { try { if (!window.__plusUiMounted) window.__installPlusUi(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', __auto);
  else __auto();
})();

function __installFpsUi(){
  if(__fpsUi)return __fpsUi;
  if(typeof document===`undefined`||!document.body||!document.head)return null;
  let doc=document;
  if(!doc.getElementById(`mmd-fps-style`)){
    let st=doc.createElement(`style`);st.id=`mmd-fps-style`;
    st.textContent=`#mmd-fps-ui{position:fixed;top:100px;top:calc(env(safe-area-inset-top,0px) + 100px);right:10px;z-index:2147483000;display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:none;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#eef0ff;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
#mmd-fps-ui *{box-sizing:border-box}
#mmd-fps-pill{pointer-events:auto;height:34px;padding:0 12px;border-radius:17px;border:1px solid rgba(142,146,255,.55);background:rgba(14,17,32,.84);color:#eef0ff;font-family:inherit;font-size:12.5px;font-weight:700;letter-spacing:.2px;display:flex;align-items:center;gap:7px;box-shadow:0 2px 10px rgba(0,0,0,.35);touch-action:manipulation;cursor:pointer}
#mmd-fps-pill .mmd-dot{width:7px;height:7px;border-radius:50%;background:#7c86ff;box-shadow:0 0 6px #7c86ff}
#mmd-fps-pill.mmd-inf .mmd-dot{background:#ffd166;box-shadow:0 0 6px #ffd166}
#mmd-fps-panel{pointer-events:auto;display:none;width:252px;padding:12px;border-radius:16px;border:1px solid rgba(130,135,220,.45);background:rgba(15,18,34,.95);box-shadow:0 10px 28px rgba(0,0,0,.55)}
#mmd-fps-panel.mmd-open{display:block}
.mmd-fps-head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:4px}
.mmd-fps-title{font-size:13px;font-weight:700;color:#f2f3ff}
.mmd-fps-live{font-size:11px;color:#8f97c2;font-variant-numeric:tabular-nums}
.mmd-fps-big{display:flex;align-items:baseline;gap:6px;margin:2px 0 6px}
.mmd-fps-num{font-size:24px;font-weight:800;line-height:1;color:#fff;font-variant-numeric:tabular-nums}
.mmd-fps-unit{font-size:11px;color:#98a0cc}
#mmd-fps-range{-webkit-appearance:none;appearance:none;width:100%;height:26px;margin:0;background:transparent;touch-action:none;accent-color:#7c86ff}
#mmd-fps-range::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(90deg,#5b63e8,#9b7cff)}
#mmd-fps-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:20px;height:20px;margin-top:-7px;border-radius:50%;background:#fff;border:3px solid #7c86ff;box-shadow:0 1px 5px rgba(0,0,0,.45)}
.mmd-fps-ticks{display:flex;justify-content:space-between;font-size:10px;color:#7e86b0;margin:-2px 2px 8px}
.mmd-fps-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
.mmd-fps-chip{height:28px;border-radius:9px;border:1px solid rgba(120,126,200,.35);background:rgba(38,43,74,.75);color:#cfd4ff;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;padding:0}
.mmd-fps-chip.mmd-on{background:#6f78ff;border-color:#8d95ff;color:#fff;box-shadow:0 2px 8px rgba(111,120,255,.35)}
.mmd-fps-hint{margin-top:8px;font-size:10.5px;line-height:1.45;color:#858db8}
.mmd-fps-sub{margin-top:10px;font-size:10.5px;font-weight:700;letter-spacing:.3px;color:#9aa2c8;text-transform:none}
.mmd-q-grid,.mmd-dpr-grid,.mmd-rec-grid{margin-top:6px}
.mmd-q-grid{grid-template-columns:repeat(4,1fr)}
.mmd-dpr-grid{grid-template-columns:repeat(5,1fr)}
.mmd-rec-grid{grid-template-columns:repeat(3,1fr)}`;
    doc.head.appendChild(st);
  }
  let root=doc.createElement(`div`);root.id=`mmd-fps-ui`;
  let pill=doc.createElement(`button`);pill.id=`mmd-fps-pill`;pill.type=`button`;pill.setAttribute(`aria-label`,`FPS limit`);
  pill.innerHTML=`<span class="mmd-dot"></span><span id="mmd-fps-pill-text">FPS 75</span>`;
  let panel=doc.createElement(`div`);panel.id=`mmd-fps-panel`;
  panel.innerHTML=[
    `<div class="mmd-fps-head"><span class="mmd-fps-title">FPS limit</span><span class="mmd-fps-live" id="mmd-fps-live">Live -- FPS</span></div>`,
    `<div class="mmd-fps-big"><span class="mmd-fps-num" id="mmd-fps-num">75</span><span class="mmd-fps-unit" id="mmd-fps-unit">FPS</span></div>`,
    `<input id="mmd-fps-range" type="range" min="15" max="120" step="5" value="75" aria-label="FPS limit">`,
    `<div class="mmd-fps-ticks"><span>15</span><span>120</span></div>`,
    `<div class="mmd-fps-grid">`,
    `<button type="button" class="mmd-fps-chip" data-fps="30">30</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="45">45</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="60">60</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="75">75</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="90">90</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="100">100</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="120">120</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="0">Unlimited</button>`,
    `</div>`,
    `<div class="mmd-fps-sub">Quality preset</div>`,`<div class="mmd-fps-grid mmd-q-grid">`,...[[`low`,`Low`],[`mid`,`Medium`],[`high`,`High`],[`ultra`,`Ultra`]].map(([k,l])=>`<button type="button" class="mmd-fps-chip mmd-q" data-q="${k}">${l}</button>`),`</div>`,`<div class="mmd-fps-sub">Resolution (DPR)</div>`,`<div class="mmd-fps-grid mmd-dpr-grid">`,...[[`0.75`,`75%`],[`0.85`,`85%`],[`1`,`100%`],[`1.5`,`150%`],[`2`,`200%`]].map(([v,l])=>`<button type="button" class="mmd-fps-chip mmd-dpr" data-dpr="${v}">${l}</button>`),`</div>`,`<div class="mmd-fps-sub">Record quality</div>`,`<div class="mmd-fps-grid mmd-rec-grid">`,...[[`1`,`Standard`],[`1.5`,`High`],[`2.5`,`Max`]].map(([v,l])=>`<button type="button" class="mmd-fps-chip mmd-rec" data-rec="${v}">${l}</button>`),`</div>`,`<div class="mmd-fps-hint">Applies instantly · A low cap saves battery, high or unlimited suits export</div>`
  ].join(``);
  root.appendChild(pill);root.appendChild(panel);
  doc.body.appendChild(root);
  let range=panel.querySelector(`#mmd-fps-range`);
  let live=panel.querySelector(`#mmd-fps-live`);
  let num=panel.querySelector(`#mmd-fps-num`);
  let unit=panel.querySelector(`#mmd-fps-unit`);
  let pillText=pill.querySelector(`#mmd-fps-pill-text`);
  let chips=Array.from(panel.querySelectorAll(`.mmd-fps-chip`));
  __fpsUi={root,pill,panel,range,live,num,unit,pillText,chips};
  pill.addEventListener(`click`,e=>{e.stopPropagation();__fpsUiToggle()});
  range.addEventListener(`input`,()=>{let v=Number(range.value);if(isFinite(v))__fpsUiApply(v)});
  for(let c of chips)c.addEventListener(`click`,e=>{e.stopPropagation();let v=Number(c.getAttribute(`data-fps`));if(isFinite(v))__fpsUiApply(v)});
  let __qMark=(sel,attr,val)=>{for(let c of panel.querySelectorAll(sel))c.classList.toggle(`mmd-on`,String(c.getAttribute(attr))===String(val))};
  __fpsUi.lastQuality=(()=>{try{let v=localStorage.getItem(`mmd_quality_last`);return v||``}catch{return``}})();
  __qMark(`.mmd-q`,`data-q`,__fpsUi.lastQuality);
  __fpsUi.lastDpr=(()=>{try{return Number(localStorage.getItem(`mmd_dpr_last`))||0}catch{return 0}})();
  __qMark(`.mmd-dpr`,`data-dpr`,__fpsUi.lastDpr);
  for(let c of panel.querySelectorAll(`.mmd-q`))c.addEventListener(`click`,e=>{e.stopPropagation();let k=c.getAttribute(`data-q`);try{window.MMDAPI&&window.MMDAPI.qualityPreset(k);localStorage.setItem(`mmd_quality_last`,k)}catch{}__qMark(`.mmd-q`,`data-q`,k)});
  for(let c of panel.querySelectorAll(`.mmd-dpr`))c.addEventListener(`click`,e=>{e.stopPropagation();let v=Number(c.getAttribute(`data-dpr`));if(!isFinite(v))return;try{window.MMDAPI&&window.MMDAPI.dpr(v);localStorage.setItem(`mmd_dpr_last`,String(v))}catch{}__qMark(`.mmd-dpr`,`data-dpr`,v)});
  __fpsUi.lastRec=(()=>{try{return Number(localStorage.getItem(`mmd_rec_quality`))||1}catch{return 1}})();
  __qMark(`.mmd-rec`,`data-rec`,__fpsUi.lastRec);
  for(let c of panel.querySelectorAll(`.mmd-rec`))c.addEventListener(`click`,e=>{e.stopPropagation();let v=Number(c.getAttribute(`data-rec`));if(!isFinite(v)||v<=0)return;try{localStorage.setItem(`mmd_rec_quality`,String(v))}catch{}__qMark(`.mmd-rec`,`data-rec`,v)});
  let stop=e=>{e.stopPropagation()};
  for(let ev of [`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`touchstart`,`touchmove`,`touchend`,`mousedown`,`mousemove`,`mouseup`,`wheel`,`click`])root.addEventListener(ev,stop,{passive:true});
  doc.addEventListener(`pointerdown`,e=>{if(__fpsUi&&__fpsUi.panel.classList.contains(`mmd-open`)&&!__fpsUi.root.contains(e.target))__fpsUiToggle(false)},true);
  __fpsUiSync(__fpsCapNow());
  return __fpsUi;
}
var Uf=null,Wf=null;function Gf(e){if(Wf)return Wf;let t=new g(`ambientDot`,{width:64,height:64},e,!1),n=t.getContext();n.clearRect(0,0,64,64);let r=n.createRadialGradient(32,32,2,32,32,32);return r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.55,`rgba(255,255,255,0.85)`),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,64,64),t.update(!1),t.hasAlpha=!0,Wf=t,t}function Kf(e,t,n=1){if(t===`none`||!t){Uf&&(Uf.stop(),Uf.dispose(),Uf=null,L.info(`Ambient particles → off`));return}let r=Math.max(.1,Math.min(3,n)),i=e.scene;if(Uf&&Uf.name===`amb_`+t){Uf.emitRate=qf(t)*r;return}if(Uf&&=(Uf.stop(),Uf.dispose(),null),!ie.IsSupported){L.warn(`GPUParticleSystem not supported on this platform, ambient particles disabled`);return}let a=Gf(i),o=new ie(`amb_`+t,{capacity:5e3},i);if(o.particleTexture=a,o.emitter=new I(0,12,0),o.minEmitBox=new I(-22,4,-22),o.maxEmitBox=new I(22,8,22),o.blendMode=ie.BLENDMODE_STANDARD,t===`sakura`)o.color1=new F(1,.72,.82,.9),o.color2=new F(.98,.55,.7,.85),o.minSize=.22,o.maxSize=.55,o.minLifeTime=6,o.maxLifeTime=11,o.emitRate=qf(`sakura`)*r,o.direction1=new I(-1.2,-1.6,-1),o.direction2=new I(1.2,-.6,1),o.noiseStrength=new I(.3,.3,.3),o.gravity=new I(0,-1.1,0),o.minEmitPower=.4,o.maxEmitPower=.9;else if(t===`snow`)o.color1=new F(1,1,1,.85),o.color2=new F(.88,.93,1,.8),o.minSize=.08,o.maxSize=.28,o.minLifeTime=9,o.maxLifeTime=16,o.emitRate=qf(`snow`)*r,o.direction1=new I(-.8,-1,-.8),o.direction2=new I(.8,-.4,.8),o.noiseStrength=new I(.15,.15,.15),o.gravity=new I(0,-.7,0),o.minEmitPower=.2,o.maxEmitPower=.6;else if(t===`rain`)o.color1=new F(.65,.78,.95,.55),o.color2=new F(.55,.7,.9,.45),o.minSize=.035,o.maxSize=.07,o.minLifeTime=1.2,o.maxLifeTime=2.2,o.emitRate=qf(`rain`)*r,o.direction1=new I(-.3,-70,-.3),o.direction2=new I(.3,-50,.3),o.gravity=new I(0,-20,0),o.minEmitPower=1,o.maxEmitPower=1,o.minEmitBox=new I(-25,10,-25),o.maxEmitBox=new I(25,14,25);else if(t===`ember`)o.blendMode=ie.BLENDMODE_ADD,o.color1=new F(1,.72,.32,.95),o.color2=new F(1,.42,.18,.8),o.minSize=.05,o.maxSize=.16,o.minLifeTime=3,o.maxLifeTime=6.5,o.emitRate=qf(`ember`)*r,o.direction1=new I(-.3,.6,-.3),o.direction2=new I(.3,1.4,.3),o.gravity=new I(0,.35,0),o.minEmitPower=.2,o.maxEmitPower=.7,o.noiseStrength=new I(.35,.2,.35),o.minEmitBox=new I(-20,-1,-20),o.maxEmitBox=new I(20,2,20);else if(t===`star`)o.blendMode=ie.BLENDMODE_ADD,o.color1=new F(.95,.98,1,.9),o.color2=new F(.62,.78,1,.8),o.minSize=.06,o.maxSize=.22,o.minLifeTime=5,o.maxLifeTime=10,o.emitRate=qf(`star`)*r,o.direction1=new I(-.12,-.06,-.12),o.direction2=new I(.12,.06,.12),o.gravity=new I(0,0,0),o.minEmitPower=.05,o.maxEmitPower=.25,o.noiseStrength=new I(.15,.15,.15),o.minEmitBox=new I(-24,2,-24),o.maxEmitBox=new I(24,26,24);else if(t===`ash`)o.color1=new F(.72,.18,.18,.85),o.color2=new F(.42,.1,.1,.7),o.minSize=.06,o.maxSize=.2,o.minLifeTime=6,o.maxLifeTime=12,o.emitRate=qf(`ash`)*r,o.direction1=new I(-.4,-.5,-.4),o.direction2=new I(.4,-.15,.4),o.gravity=new I(0,-.5,0),o.minEmitPower=.1,o.maxEmitPower=.5,o.noiseStrength=new I(.4,.4,.4);else if(t===`petal`)o.color1=new F(1,.6,.78,.95),o.color2=new F(.92,.36,.6,.9),o.minSize=.3,o.maxSize=.7,o.minLifeTime=7,o.maxLifeTime=13,o.emitRate=qf(`petal`)*r,o.direction1=new I(-1.4,-1.4,-1.2),o.direction2=new I(1.4,-.5,1.2),o.gravity=new I(0,-1.3,0),o.minEmitPower=.4,o.maxEmitPower=1,o.noiseStrength=new I(.55,.2,.55);else if(t===`firefly`)o.blendMode=ie.BLENDMODE_ADD,o.color1=new F(.75,1,.45,.9),o.color2=new F(.55,.95,.85,.8),o.minSize=.07,o.maxSize=.2,o.minLifeTime=3.5,o.maxLifeTime=7,o.emitRate=qf(`firefly`)*r,o.direction1=new I(-.35,-.15,-.35),o.direction2=new I(.35,.25,.35),o.gravity=new I(0,0,0),o.minEmitPower=.1,o.maxEmitPower=.4,o.noiseStrength=new I(.5,.5,.5),o.minEmitBox=new I(-18,.4,-18),o.maxEmitBox=new I(18,6,18);else{o.dispose(),L.warn(`Unknown particle kind: `+t);return}o.start(),Uf=o,L.info(`Ambient particles → `+t+` (x`+r.toFixed(1)+`)`)}function qf(e){switch(e){case`sakura`:return 90;case`snow`:return 160;case`rain`:return 520;case`firefly`:return 30;case`ember`:return 70;case`star`:return 60;case`ash`:return 110;case`petal`:return 70;default:return 100}}var Jf=!1,Yf=null,Xf=null,Zf=null,Qf=null,$f=null,ep=null,tp=null,np=null,rp=[],ip=null,ap=-999,op=null,J=null;function sp(e){cp();let t=G.current;if(!t){ap=G.currentModelId;return}let n=e.scene;ip=new m(`ray_reflection_root`,n),ip.position.y=.1;for(let e of t.mesh.metadata.meshes)try{let t=e.createInstance(e.name+`_ray_reflect`);t.scaling.y*=-1,t.parent=ip,t.isPickable=!1,rp.push(t)}catch{}ap=G.currentModelId,L.info(`Ray reflections built: `+rp.length+` instances`)}function cp(){for(let e of rp)try{e.dispose()}catch{}if(rp=[],ip)try{ip.dispose()}catch{}ip=null}function lp(e){op||(op=()=>{Jf&&G.currentModelId!==ap&&sp(e)},e.scene.onBeforeRenderObservable.add(op))}function up(e){op&&=(e.scene.onBeforeRenderObservable.remove(op),null)}function dp(e,t){if(t===Jf)return;let n=e.scene,r=n.imageProcessingConfiguration,i=e.pipeline;if(t){J={hemiIntensity:e.hemiLight.intensity,dirIntensity:e.dirLight.intensity,exposure:r.exposure,contrast:r.contrast,toneMappingEnabled:r.toneMappingEnabled,toneMappingType:r.toneMappingType,vignetteEnabled:r.vignetteEnabled,vignetteWeight:r.vignetteWeight,bloomEnabled:i.bloomEnabled,bloomThreshold:i.bloomThreshold,bloomWeight:i.bloomWeight,bloomKernel:i.bloomKernel,chromaEnabled:i.chromaticAberrationEnabled,dofEnabled:i.depthOfFieldEnabled,grainEnabled:i.grainEnabled},e.hemiLight.intensity=.15,e.dirLight.intensity=.3;let t=Math.PI/180;Yf=new xe(`ray_key`,new I(-24,38,-30),new I(24,-26,30).normalize(),45*t,1.2,n),Yf.intensity=1.9,Yf.diffuse=new A(1,.95,.88),Qf=new c(512,Yf),Xf=new xe(`ray_rim_l`,new I(-28,28,28),new I(28,-14,-28).normalize(),100*t,1,n),Xf.intensity=.85,Xf.diffuse=new A(.55,.75,1),$f=new c(512,Xf),Zf=new xe(`ray_rim_r`,new I(28,24,28),new I(-28,-10,-28).normalize(),100*t,1,n),Zf.intensity=.6,Zf.diffuse=new A(1,.72,.55),ep=new c(512,Zf);let a=e=>{e.transparencyShadow=!0,e.usePercentageCloserFiltering=!0,e.forceBackFacesOnly=!0,e.filteringQuality=c.QUALITY_MEDIUM,e.frustumEdgeFalloff=.1,e.bias=.008,e.normalBias=.03};a(Qf),a($f),a(ep);let o=G.current;o&&(Qf.addShadowCaster(o.mesh),$f.addShadowCaster(o.mesh),ep.addShadowCaster(o.mesh)),e.ground.setEnabled(!1),tp=P.CreateGround(`ray_floor`,{width:300,height:300,subdivisions:1},n),tp.position.y=.05,tp.isPickable=!1,tp.receiveShadows=!0,np=new p(`ray_floor_mat`,n),np.roughness=.65,np.metallic=0,np.albedoColor=new A(.05,.05,.05),np.alpha=.6,tp.material=np,sp(e),lp(e),i.samples=4,i.bloomEnabled=!0,i.bloomThreshold=.85,i.bloomWeight=.22,i.bloomKernel=32,i.chromaticAberrationEnabled=!0,i.chromaticAberration.aberrationAmount=1,i.chromaticAberration.radialIntensity=1,i.depthOfFieldBlurLevel=ue.Medium,ut(e,!0,I.Distance(e.camera.position,new I(0,10,0)),5),i.grainEnabled=!1,i.fxaaEnabled=!0,r.toneMappingEnabled=!0,r.toneMappingType=l.TONEMAPPING_KHR_PBR_NEUTRAL,r.exposure=1.55,r.contrast=1.05,r.vignetteEnabled=!0,r.vignetteWeight=.5,r.vignetteStretch=.5,r.vignetteColor=new F(0,0,0,0),Jf=!0,L.info(`Ray style → on（showcase 三灯位 + 反光地板 + 镜像倒影）`)}else J&&=(e.hemiLight.intensity=J.hemiIntensity,e.dirLight.intensity=J.dirIntensity,r.exposure=J.exposure,r.contrast=J.contrast,r.toneMappingEnabled=J.toneMappingEnabled,r.toneMappingType=J.toneMappingType,r.vignetteEnabled=J.vignetteEnabled,r.vignetteWeight=J.vignetteWeight,i.bloomEnabled=J.bloomEnabled,i.bloomThreshold=J.bloomThreshold,i.bloomWeight=J.bloomWeight,i.bloomKernel=J.bloomKernel,i.chromaticAberrationEnabled=J.chromaEnabled,i.depthOfFieldEnabled=J.dofEnabled,i.grainEnabled=J.grainEnabled,null),cp(),up(e),Qf&&=(Qf.dispose(),null),$f&&=($f.dispose(),null),ep&&=(ep.dispose(),null),Yf&&=(Yf.dispose(),null),Xf&&=(Xf.dispose(),null),Zf&&=(Zf.dispose(),null),tp&&=(tp.dispose(),null),np&&=(np.dispose(),null),e.ground.setEnabled(!0),Jf=!1,L.info(`Ray style → off`)}var fp=null,pp=!1,mp=!1,hp=[1,1,1],gp=[0,0,0],_p=[1,1,1],vp=1,yp=1,bp=!0,xp=`
precision highp float;
varying vec2 vUV;
uniform sampler2D textureSampler;
uniform float uAgx;
uniform float uCdlOn;
uniform vec3 uSlope;
uniform vec3 uOffset;
uniform vec3 uPower;
uniform float uSat;
uniform float uStrength;

vec3 srgb2lin(vec3 c) { return pow(max(c, vec3(0.0)), vec3(2.2)); }
vec3 lin2srgb(vec3 c) { return pow(max(c, vec3(0.0)), vec3(1.0 / 2.2)); }

// AgX minimal（Blender 4.x 同源数学的简化版）：对比响应多项式
vec3 agxContrast(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.6145 * x4 * x + 31.7713 * x4
       + 6.2543 * x2 * x - 0.57055 * x2 + 0.0248823 * x + 0.29554;
}

// punchy look：轻微提饱和 + 冷高光（AgX 默认外观的近似）
vec3 agxLook(vec3 val) {
  const vec3 lw = vec3(0.2126, 0.7152, 0.0722);
  float luma = dot(val, lw);
  vec3 off = val - luma;
  return clamp(val * 1.06 + off * 0.6 - vec3(0.0, 0.0, 0.0006), 0.0, 1.0);
}

vec3 agxTonemap(vec3 val) {
  const mat3 m = mat3(
    0.842479062253094, 0.0423282422610123, 0.0423756549057051,
    0.0783847640628302, 0.878468636469772, 0.0788490078345042,
    0.0791103677907142, 0.0791458213380967, 0.87914242164358);
  const float min_ev = -12.47393;
  const float max_ev = 4.026069;
  val = m * max(val, vec3(1e-8));
  val = clamp(log2(val), min_ev, max_ev);
  val = (val - min_ev) / (max_ev - min_ev);
  val = agxContrast(val);
  val = agxLook(val);
  return val;
}

void main() {
  vec3 orig = texture2D(textureSampler, vUV).rgb;
  vec3 c = srgb2lin(orig);
  // ---- ASC CDL（调色在色调映射之前，与工业管线一致）----
  if (uCdlOn > 0.5) {
    c = clamp(pow(clamp(c * uSlope + uOffset, 0.0, 1.0), uPower), 0.0, 1.0);
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = clamp(vec3(l) + (c - vec3(l)) * uSat, 0.0, 1.0);
  }
  // ---- AgX 色调映射 ----
  if (uAgx > 0.5) {
    c = agxTonemap(c);
  }
  c = lin2srgb(c);
  gl_FragColor = vec4(mix(orig, c, uStrength), 1.0);
}
`;function Sp(e){return fp||(r.ShadersStore.cinemaFragmentShader=xp,fp=new he(`cinema`,`cinema`,[`uAgx`,`uCdlOn`,`uSlope`,`uOffset`,`uPower`,`uSat`,`uStrength`],null,1,e.camera),fp.onApply=e=>{e.setFloat(`uAgx`,+!!pp),e.setFloat(`uCdlOn`,+!!mp),e.setColor3(`uSlope`,new A(...hp)),e.setColor3(`uOffset`,new A(...gp)),e.setColor3(`uPower`,new A(..._p)),e.setFloat(`uSat`,vp),e.setFloat(`uStrength`,yp)},fp)}function Cp(e,t,n=1){let r=e.scene.imageProcessingConfiguration;t?(bp=r.toneMappingEnabled,bp&&(r.toneMappingEnabled=!1),Sp(e)):bp&&(r.toneMappingEnabled=!0),pp=t,yp=Math.max(0,Math.min(1,n)),L.info(`AgX tone mapping → `+t+(t?` (ACES suspended)`:` (ACES restored)`))}function wp(e,t,n,r,i,a){mp=t,hp=[Tp(n,0,2),Tp(n,0,2),Tp(n,0,2)],gp=[Tp(r,-.5,.5),Tp(r,-.5,.5),Tp(r,-.5,.5)],_p=[Tp(i,.5,2),Tp(i,.5,2),Tp(i,.5,2)],vp=Tp(a,0,2),(t||fp)&&Sp(e),L.info(`CDL → `+t+` (s`+n.toFixed(2)+` o`+r.toFixed(3)+` p`+i.toFixed(2)+` sat`+a.toFixed(2)+`)`)}function Tp(e,t,n){return Number.isFinite(e)?Math.max(t,Math.min(n,e)):t}function Ep(e,t,n){try{let r=e.shadows,i=r.getShadowMap(),a=i&&i.renderList?i.renderList.slice():[],o=2048;r.dispose();let s;if(t){let t=new C(o,e.dirLight),r=n===2?2:4;try{t.numCascades=r}catch{}t.lambda=.85,t.stabilizeCascades=!0,t.usePercentageCloserFiltering=!0,t.filteringQuality=c.QUALITY_MEDIUM,t.bias=.01,t.normalBias=.05,s=t,L.info(`Cascaded shadows → on (`+r+` cascades, `+a.length+` casters)`)}else s=new c(o,e.dirLight),s.usePercentageCloserFiltering=!0,s.filteringQuality=c.QUALITY_MEDIUM,s.bias=.01,s.normalBias=.05,s.frustumEdgeFalloff=.1,L.info(`Cascaded shadows → off (single map restored, `+a.length+` casters)`);e.shadows=s;let l=s.getShadowMap();if(l&&l.renderList)for(let e of a)l.renderList.push(e);for(let t of e.scene.materials)try{t.markDirty(!0)}catch{}}catch(e){L.error(`Cascaded shadows failed: `+(e instanceof Error?e.message:String(e)))}}var Dp=[],Op=null,kp=!1,Ap=0,jp=0;function Mp(e){let t=new g(`dissolveNoise`,{width:256,height:256},e.scene,!1),n=t.getContext(),r=n.createImageData(256,256),i=(e,t)=>{let n=e*374761393+t*668265263;return n=(n^n>>13)*1274126177,n^=n>>16,(n&65535)/65535},a=e=>e*e*(3-2*e),o=(e,t,n)=>{let r=e*n,o=t*n,s=Math.floor(r),c=Math.floor(o),l=a(r-s),u=a(o-c),d=i(s,c),f=i(s+1,c),p=i(s,c+1),m=i(s+1,c+1);return d+(f-d)*l+(p-d)*u+(d-f-p+m)*l*u};for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=t/256,i=e/256,a=o(n,i,12)*.65+o(n,i,28)*.25+o(n,i,60)*.1,s=Math.round(Tp(a,0,1)*255),c=(e*256+t)*4;r.data[c]=s,r.data[c+1]=s,r.data[c+2]=s,r.data[c+3]=255}return n.putImageData(r,0,0),t.update(!1),t.wrapU=M.WRAP_ADDRESSMODE,t.wrapV=M.WRAP_ADDRESSMODE,t}function Np(e){let t=[];for(let n of e.meshes){if(!(n instanceof de)||!n.isEnabled())continue;let e=n.name||``;e===`ground`||e===`skybox`||e.startsWith(`skybox`)||e===`volLightMesh`||e.startsWith(`gizmo`)||n.material&&t.push(n)}return t}function Pp(e,n,r,i){if(kp=n,Ap=Tp(r,0,1),jp=Tp(i,0,1),n){Op||=Mp(e);let n=new Set;for(let r of Np(e.scene)){let e=r.material;e&&!n.has(e)&&(e instanceof t||e instanceof p)&&(Dp.some(t=>t.mat===e)||Dp.push({mat:e,transparencyMode:e.transparencyMode??0,opacityTexture:e.opacityTexture??null,alphaCutOff:e.alphaCutOff??.5,emissiveTexture:e.emissiveTexture??null,emissiveColor:e.emissiveColor.clone()}),n.add(e))}Fp(),L.info(`Dissolve → on (amount `+Ap.toFixed(2)+`, glow `+jp.toFixed(2)+`, `+n.size+` materials)`)}else{for(let e of Dp)try{let t=e.mat;t.transparencyMode=e.transparencyMode,t.opacityTexture=e.opacityTexture,t.alphaCutOff=e.alphaCutOff,t.emissiveTexture=e.emissiveTexture,t.emissiveColor=e.emissiveColor.clone(),t.markDirty(!0)}catch{}if(Dp=[],Op){try{Op.dispose()}catch{}Op=null}L.info(`Dissolve → off (restored `+Dp.length+` materials)`)}}function Fp(){let e=Math.max(.001,Math.min(.999,Ap*.92+.02));for(let t of Dp)try{let n=t.mat;n.transparencyMode=ae.MATERIAL_ALPHATEST??1,n.opacityTexture=Op,Op&&(Op.getAlphaFromRGB=!0),n.alphaCutOff=e;let r=jp*.8;n.emissiveColor=new A(t.emissiveColor.r+r*1,t.emissiveColor.g+r*.42,t.emissiveColor.b+r*.1),n.markDirty(!0)}catch{}}function Ip(e,t,n){Ap=Tp(t,0,1),jp=Tp(n,0,1),kp&&Fp()}var Y=null,Lp=null,Rp=`dot`,zp=[1,.92,.8];function Bp(e,t){let n=new g(`gobo_`+t,{width:512,height:512},e.scene,!1),r=n.getContext();switch(r.fillStyle=`#000000`,r.fillRect(0,0,512,512),r.save(),r.translate(256,256),t){case`blinds`:r.fillStyle=`#ffffff`;for(let e=0;e<8;e++){let t=-256+(e*2+.4)*32;r.fillRect(-256,t,512,38.4)}break;case`star`:r.fillStyle=`#ffffff`,r.beginPath();for(let e=0;e<10;e++){let t=e%2==0?220.16:92.16,n=-Math.PI/2+e*Math.PI/5,i=Math.cos(n)*t,a=Math.sin(n)*t;e===0?r.moveTo(i,a):r.lineTo(i,a)}r.closePath(),r.fill();break;case`grid`:r.strokeStyle=`#ffffff`,r.lineWidth=23.04,r.strokeRect(-230.4,-230.4,460.8,460.8),r.beginPath();for(let e=1;e<=2;e++){let t=-230.4+460.8/3*e;r.moveTo(t,-230.4),r.lineTo(t,230.4),r.moveTo(-230.4,t),r.lineTo(230.4,t)}r.stroke();break;case`ring`:r.strokeStyle=`#ffffff`;for(let e=1;e<=4;e++)r.beginPath(),r.lineWidth=17.92,r.arc(0,0,256*(.2+e*.19),0,Math.PI*2),r.stroke();break;case`petals`:r.fillStyle=`#ffffff`;for(let e=0;e<8;e++)r.save(),r.rotate(e/8*Math.PI*2),r.beginPath(),r.ellipse(0,-140.8,33.28,97.28,0,0,Math.PI*2),r.fill(),r.restore();break;default:{let e=r.createRadialGradient(0,0,0,0,0,235.52);e.addColorStop(0,`#ffffff`),e.addColorStop(.55,`#ffffff`),e.addColorStop(1,`#000000`),r.fillStyle=e,r.beginPath(),r.arc(0,0,235.52,0,Math.PI*2),r.fill();break}}return r.restore(),n.update(!1),n}function Vp(e,t,n,r,i,a=7,o=15,s=9){if(t){let t=[1,.92,.8];try{let e=JSON.parse(r||`{}`);typeof e.r==`number`&&(t=[e.r,e.g,e.b])}catch{}if(zp=t,Y)Y.position=new I(a,o,s),Y.direction=new I(-a,1-o,-s).normalize();else{let t=new I(a,o,s);Y=new xe(`goboSpot`,t,new I(-a,1-o,-s).normalize(),Math.PI/5.2,3.2,e.scene),Y.intensity=Math.max(.05,i),Y.angle=Math.PI/5.2,Y.exponent=3.2,Y.shadowMinZ=.5,Y.shadowMaxZ=80}if(Y.diffuse=new A(t[0],t[1],t[2]),Y.specular=new A(t[0],t[1],t[2]),!Lp||Rp!==n){if(Lp){try{Lp.dispose()}catch{}Lp=null}Lp=Bp(e,n),Rp=n}Y.projectionTexture=Lp,Y.setEnabled(!0)}else Y&&Y.setEnabled(!1);L.info(`Gobo spotlight → `+t+` (`+n+`)`)}function Hp(e,t,n){if(Y){try{let e=JSON.parse(n||`{}`);typeof e.r==`number`&&(zp=[e.r,e.g,e.b])}catch{}Y.intensity=Math.max(.05,t),Y.diffuse=new A(zp[0],zp[1],zp[2]),Y.specular=new A(zp[0],zp[1],zp[2])}}var Up=null,Wp=-1,Gp=-1;function Kp(e){if(e===Gp&&Wp>=0)return Wp;Gp=e,Wp=-1;try{let t=G.impls.get(e)?.model?.runtimeBones;if(!t)return-1;for(let e of[`頭`,`head`,`Head`,`HEAD`])for(let n=0;n<t.length;n++)if(t[n]?.name===e)return Wp=n,n}catch{}return Wp}function qp(e,t,n=.14){if(t){if(Up)return;let t=e.scene.onBeforeRenderObservable.add(()=>{try{let t=G.currentModelId>=0?G.currentModelId:G.models[0]?.id??-1;if(t<0)return;let r=Kp(t);if(r<0)return;let i=G.impls.get(t)?.model?.runtimeBones?.[r]?.worldMatrix;if(!i||i.length<16)return;let a=new I(i[12],i[13],i[14]),o=e.camera,s=Tp(n,.02,.5),c=I.Lerp(o.target,a,s);o.setTarget(c)}catch{}});Up={scene:e.scene,handle:t}}else if(Up){try{Up.scene.onBeforeRenderObservable.remove(Up.handle)}catch{}Up=null}L.info(`Head-follow shot → `+t)}function Jp(e,t){let n=e.scene.imageProcessingConfiguration,r=e.pipeline,i=(e,t)=>{try{t()}catch(t){L.warn(`Preset `+e+` partial failure: `+t)}L.info(`Stylized preset → `+e)};try{dp(e,t===`ray-style`)}catch(e){L.warn(`Ray teardown failed: `+e)}switch(t){case`ray-style`:return i(t,()=>{}),`Ray 风：三灯位布光 + 暗色反光地板 + 镜像倒影（babylon-mmd showcase 配方）`;case`anime-film`:return i(t,()=>{Cp(e,!0,1),wp(e,!0,1.04,.005,1,1.08),r.bloomEnabled=!0,r.bloomThreshold=.86,r.bloomWeight=.28,r.bloomKernel=48,n.contrast=1.06,n.exposure=1.02}),`AgX + CDL 暖调 + 柔光晕（动画胶片质感）`;case`cyber-neon`:return i(t,()=>{Cp(e,!0,1),wp(e,!0,1.12,.012,.92,1.32),r.bloomEnabled=!0,r.bloomThreshold=.72,r.bloomWeight=.55,r.bloomKernel=64,r.grainEnabled=!0,r.grain&&(r.grain.intensity=12,r.grain.animated=!0),n.contrast=1.14,n.exposure=.98,n.vignetteEnabled=!0,n.vignetteWeight=1.6}),`AgX + 霓虹 CDL + 强光晕 + 颗粒暗角`;case`photoreal`:return i(t,()=>{Cp(e,!1),wp(e,!1,1,0,1,1),n.toneMappingEnabled=!0,n.toneMappingType=l.TONEMAPPING_ACES,r.bloomEnabled=!0,r.bloomThreshold=.9,r.bloomWeight=.22,r.bloomKernel=40,n.contrast=1.1,n.exposure=1,n.vignetteEnabled=!1}),`ACES + 写实对比（建议搭配 SSAO）`;case`pastel`:return i(t,()=>{Cp(e,!0,.85),wp(e,!0,.96,.03,1.12,.82),r.bloomEnabled=!0,r.bloomThreshold=.8,r.bloomWeight=.32,n.contrast=.96,n.exposure=1.1}),`AgX 柔化 + 低饱和提亮（清新平面感）`;case`ink-wash`:return i(t,()=>{Cp(e,!0,1),wp(e,!0,1.02,0,1,.16),r.bloomEnabled=!1,r.grainEnabled=!0,r.grain&&(r.grain.intensity=18,r.grain.animated=!0),n.contrast=1.24,n.exposure=1}),`AgX + 低饱和高对比 + 胶片颗粒（水墨）`;default:return i(`none`,()=>{Cp(e,!1),wp(e,!1,1,0,1,1),r.bloomEnabled=!1,r.grainEnabled=!1,n.vignetteEnabled=!1,n.contrast=1,n.exposure=1}),`已恢复默认画面`}}function Yp(e){kp&&Pp(e,!0,Ap,jp)}var Xp=null,X={x:0,y:0,z:0,scale:1,flipY:!1};function Zp(e){e.position.set(X.x,X.y,X.z),e.scaling.setAll(X.scale),e.rotation.x=X.flipY?Math.PI:0}async function Qp(e,t){$p(),X.x=0,X.y=0,X.z=0,X.scale=1,X.flipY=!1;let n=t.split(`/`).pop()||`splat`;L.info(`Loading splat stage: `+n);let r=new ye(`splat_stage`,t,e.scene);return Xp=r,Zp(r),await Promise.race([new Promise(e=>{let t=()=>{try{if(r.isReady()){e();return}}catch{e();return}setTimeout(t,100)};t()}),new Promise(e=>setTimeout(e,3e3))]),L.info(`Splat stage ready: `+n),n}function $p(){if(Xp){try{Xp.dispose()}catch{}Xp=null,L.info(`Splat stage cleared`)}}function em(e,t,n){X.x=e,X.y=t,X.z=n,Xp&&Xp.position.set(e,t,n)}function tm(e){X.scale=Math.max(.05,Math.min(20,Number.isFinite(e)?e:1)),Xp&&Xp.scaling.setAll(X.scale)}function nm(e){X.flipY=!!e,Xp&&(Xp.rotation.x=X.flipY?Math.PI:0)}function rm(){X.x=0,X.y=0,X.z=0,X.scale=1,X.flipY=!1,Xp&&Zp(Xp)}var Z=null,im=0,am=new WeakMap,om=new WeakSet,sm=.78;function cm(e){return(!Z||Z.isDisposed())&&(Z=new m(`stage_root`,e),Z.position.set(0,0,0),Z.scaling.setAll(1)),Z}async function lm(e,t){let{scene:n}=e,r=t.lastIndexOf(`/`),i=t.slice(0,r+1),a=t.slice(r+1),o=n.textures.length;L.info(`Import stage: `+t);let s=await u.ImportMeshAsync(void 0,i,a,n),c=s.meshes[0];if(!c)throw Error(`No root mesh in file`);let l=decodeURIComponent(a);c.name=`stage_`+im+++`_`+l,c.receiveShadows=!0;for(let e of c.getDescendants())e instanceof b&&(e.receiveShadows=!0);c.parent=cm(n);let d=um(c),f={name:l,meshCount:s.meshes.length,textureCount:Math.max(0,n.textures.length-o),total:ym()};return L.info(`Stage loaded: `+l+` (meshes=`+f.meshCount+`, textures=`+f.textureCount+`, total=`+f.total+`, overexposure-fixed=`+d+`)`),f}function um(e){let t=0;for(let n of fm(e)){let e=pm(n);for(let n of e)try{let e=n;e.applyAmbientColorToDiffuse===!0?(e.applyAmbientColorToDiffuse=!1,t++):e.applyAmbientColorToDiffuse===void 0&&e.ambientColor&&t++,e.ambientColor&&e.emissiveColor&&e.diffuseColor&&!am.has(n)&&am.set(n,{ambient:[e.ambientColor.r,e.ambientColor.g,e.ambientColor.b],emissive:[e.emissiveColor.r,e.emissiveColor.g,e.emissiveColor.b],diffuse:[e.diffuseColor.r,e.diffuseColor.g,e.diffuseColor.b]}),e.diffuseColor&&!om.has(n)&&(om.add(n),e.diffuseColor.r*=sm,e.diffuseColor.g*=sm,e.diffuseColor.b*=sm);let r=n;typeof r.outlineWidth==`number`&&r.outlineWidth>0&&(r.outlineWidth=0)}catch{}}return t}function dm(e,t){let n=Math.max(.2,Math.min(2,Number.isFinite(t)?t:1));if(Z){for(let e of vm())for(let t of fm(e))for(let e of pm(t)){let t=am.get(e);if(!t)continue;let r=e,i=e=>Math.max(0,Math.min(1,e*n));if(r.ambientColor&&(r.ambientColor.r=i(t.ambient[0]),r.ambientColor.g=i(t.ambient[1]),r.ambientColor.b=i(t.ambient[2])),r.emissiveColor&&(r.emissiveColor.r=i(t.emissive[0]),r.emissiveColor.g=i(t.emissive[1]),r.emissiveColor.b=i(t.emissive[2])),r.diffuseColor){let e=Math.max(0,Math.min(1,n*sm));r.diffuseColor.r=t.diffuse[0]*e,r.diffuseColor.g=t.diffuse[1]*e,r.diffuseColor.b=t.diffuse[2]*e}}L.info(`Stage brightness → `+n.toFixed(2))}}function fm(e){let t=[e];for(let n of e.getDescendants(!1))n instanceof b&&t.push(n);return t}function pm(e){let t=[];try{let n=e.material;if(n&&(t.push(n),Array.isArray(n.subMaterials)))for(let e of n.subMaterials)e&&t.push(e);let r=e.subMeshes;if(Array.isArray(r))for(let e of r){let n=e?.getMaterial?.();n&&t.push(n)}}catch{}return[...new Set(t)]}function mm(e,t,n){Z&&Z.position.set(e,t,n)}function hm(e){let t=Math.max(.05,Math.min(20,Number.isFinite(e)?e:1));Z&&Z.scaling.setAll(t)}function gm(){Z&&(Z.position.set(0,0,0),Z.scaling.setAll(1))}function _m(){if(Z){for(let e of vm()){let t=[e,...e.getDescendants(!1)].filter(e=>e instanceof b);for(let e=t.length-1;e>=0;e--)try{t[e].dispose(!1,!0)}catch{}}try{Z.dispose()}catch{}Z=null,L.info(`Stages cleared`)}}function vm(){return Z?Z.getChildMeshes():[]}function ym(){return vm().length}var bm={hemiIntensity:.7,hemiDiffuse:new A(1,1,1),hemiGround:new A(.18,.18,.22),dirIntensity:1.2,dirDiffuse:new A(1,1,1),clearColor:new F(.04,.05,.09,1),bloomThreshold:.82,bloomWeight:.35,bloomKernel:48},xm={neutral:{exposure:1,contrast:1,saturation:0,hue:0,bloom:[bm.bloomThreshold,bm.bloomWeight]},soft:{exposure:1.06,contrast:.92,saturation:-6,hue:0,bloom:[.68,.55]},vivid:{exposure:1.08,contrast:1.38,saturation:28,hue:0,bloom:[.86,.22],sharpen:.35},cinema:{exposure:1.02,contrast:1.28,saturation:-14,hue:0,bloom:[.9,.3],vignette:.42,grain:22,letterbox:!0},vintage:{exposure:1.02,contrast:1.12,saturation:-32,hue:8,bloom:[.75,.42],vignette:.58,grain:38},night:{exposure:.85,contrast:1.32,saturation:-18,hue:0,bloom:[.72,.62],vignette:.5,grain:15}};Object.keys(xm);function Sm(e,t){let n=xm[t];if(!n){L.warn(`applyFilterPreset: unknown id "`+t+`"`);return}let r=e.scene.imageProcessingConfiguration;r.exposure=n.exposure,r.contrast=n.contrast,tn(e,n.saturation),nn(e,n.hue),un(e,n.bloom[0],n.bloom[1]),rn(e,n.vignette!==void 0,n.vignette??0),an(e,n.aberration!==void 0,n.aberration??0),on(e,n.sharpen!==void 0,n.sharpen??0),sn(e,n.grain!==void 0,n.grain??0),Nf(e,n.letterbox===!0),L.info(`Filter preset → `+t)}var Cm={default:{hemiIntensity:bm.hemiIntensity,hemiDiffuse:bm.hemiDiffuse,hemiGround:bm.hemiGround,dirIntensity:bm.dirIntensity,dirDiffuse:bm.dirDiffuse,clearColor:bm.clearColor},studio:{hemiIntensity:1,hemiDiffuse:new A(1,1,1),hemiGround:new A(.35,.35,.38),dirIntensity:1.1,dirDiffuse:new A(1,.98,.95),clearColor:new F(.92,.92,.94,1)},stage:{hemiIntensity:.32,hemiDiffuse:new A(.55,.6,.9),hemiGround:new A(.05,.05,.1),dirIntensity:.85,dirDiffuse:new A(1,.94,.8),clearColor:new F(.05,.04,.11,1)},sunset:{hemiIntensity:.45,hemiDiffuse:new A(1,.72,.5),hemiGround:new A(.2,.1,.08),dirIntensity:1.15,dirDiffuse:new A(1,.6,.3),clearColor:new F(.85,.52,.32,1),fog:{density:.012,color:new A(.95,.6,.4)}},night:{hemiIntensity:.2,hemiDiffuse:new A(.4,.5,.85),hemiGround:new A(.02,.02,.05),dirIntensity:.4,dirDiffuse:new A(.6,.7,1),clearColor:new F(.02,.03,.07,1)},dawn:{hemiIntensity:.72,hemiDiffuse:new A(1,.9,.78),hemiGround:new A(.25,.22,.2),dirIntensity:.85,dirDiffuse:new A(1,.82,.72),clearColor:new F(.88,.85,.78,1)}};Object.keys(Cm);function wm(e,t){let n=Cm[t];if(!n){L.warn(`applyLightPreset: unknown id "`+t+`"`);return}let{scene:r}=e;e.hemiLight.intensity=n.hemiIntensity,e.hemiLight.diffuse=n.hemiDiffuse.clone(),e.hemiLight.groundColor=(n.hemiGround??bm.hemiGround).clone(),e.dirLight.intensity=n.dirIntensity,e.dirLight.diffuse=n.dirDiffuse.clone(),r.clearColor=n.clearColor.clone(),n.fog?(r.fogMode=s.FOGMODE_EXP2,r.fogDensity=n.fog.density,r.fogColor=n.fog.color.clone()):r.fogMode=s.FOGMODE_NONE,L.info(`Light preset → `+t)}var Tm=null;function Em(e,t){let n=(e||``).toLowerCase(),r=(t||``).toLowerCase(),i=n+` `+r;return/刻度|尺子|直尺|ruler|scale.?bar|measure/.test(i)?`ruler`:/淫紋|淫纹|紋|纹身|tattoo|inmon|刺青/.test(i)?`tattoo`:/繩|绳|rope|asanawa|網|網掛|束缚|捆/.test(i)?`rope`:/衣服|外套|裙|裤|襪|鞋|手套|披肩|衣|cloth|dress|skirt|shirt|coat/.test(i)?`cloth`:`unknown`}function Dm(e){return e?/[\\/]替换[\\/]/.test(e)||/\b替换\b/.test(e):!1}var Om=`鼻.牙.舌.口.嘴.唇.眼.目.眉.睫.耳.face.eye.eyewhite.eyebrow.eyelash.mouth.teeth.tongue.nose.lip.brow.lash.tooth.白目.表情.facial.shy.颜.顔.口腔.歯`.split(`.`),km=[`淫紋`,`淫纹`,`紋`,`纹身`,`刺青`,`刻印`,`刻印`,`inmon`,`tattoo`,`刻肚`,`刻度`,`ruler`,`stigma`,`呪`,`咒`];function Am(e){if(!e)return!1;let t=e.toLowerCase();return Om.some(e=>t.includes(e))}function jm(e){return e?(e.split(/[\\/]/).pop()||``).toLowerCase().includes(`inmon`):!1}function Mm(e){if(!e)return!1;let t=e.toLowerCase();return km.some(e=>t.includes(e))}var Nm=/bodyUvDecalMat|bodyUvDecal|bodyCanvas|bellyRuler|rulerPaper|rulerInk|bodySticker|blush|sweatSheen|fluidShell|stockingShell|pulseMat|fxFilter|glowMat/i;function Pm(e){return e?Nm.test(e):!1}function Fm(e,t,n=0){return Pm(e)||Am(e)?!1:!!(Dm(t)||jm(t)||Mm(e)&&n>0&&n<2e3)}function Im(e){let t=e?.diffuseTexture?.name;return typeof t==`string`?t:``}function Lm(e){let t=G.current;if(!t)return[];if(Tm&&Tm.root===t.mesh)return Tm.slots;let n=t.mesh,r=[],i=new Set,a=[];try{let e=n.metadata;e?.textures&&(a=e.textures.map(e=>e?.relativePath??e?.name??String(e)))}catch{}let o=new Map;for(let e of a){let t=e.split(/[\\/]/).pop()||``;t&&o.set(t.toLowerCase(),e)}let s=[n,...n.getChildMeshes(!1)],c=[];for(let e of s){if(e._isBodyUvDecalShell||e._isFluidShell||Nm.test(e.name??``))continue;let t=e.material,n=t?.subMaterials?[...t.subMaterials]:t?[t]:[],a=0,s={x:0,y:0,z:0};try{if(e instanceof b){a=e.getTotalVertices?.()??0;let t=e.getBoundingInfo().boundingBox;s={x:t.extendSize.x*2,y:t.extendSize.y*2,z:t.extendSize.z*2}}}catch{}for(let t of n){if(!t||i.has(t))continue;let n=t.name||``;if(!n)continue;let l=Im(t),u=``;if(l){let e=l.split(/[\\/]/).pop()?.split(`?`)[0]||``;u=o.get(e.toLowerCase())||e}if(!l)continue;if(!Fm(n,u,a)){c.push(n);continue}i.add(t);let d=Em(n,u),f=Dm(u);r.push({meshName:e.name||``,materialName:n,texturePath:u,kind:d,replaceable:f,vertexCount:a,size:s,material:t})}}let l={ruler:0,tattoo:1,rope:2,unknown:3,cloth:4};return r.sort((e,t)=>e.replaceable===t.replaceable?l[e.kind]===l[t.kind]?e.vertexCount-t.vertexCount:l[e.kind]-l[t.kind]:e.replaceable?-1:1),L.info(`decal-slot: 检出 ${r.length} 个真槽: `+(r.length?r.map(e=>`${e.materialName}(${e.kind}${e.replaceable?`,替换目录`:``})`).join(` `):`(无)`)+` ｜ 已排除 ${c.length} 个非涂鸦材质`+(c.length?`: ${c.slice(0,12).join(` `)}${c.length>12?` …`:``}`:``)),Tm={root:t.mesh,slots:r},r}function Rm(e){return e.map(e=>({materialName:e.materialName,meshName:e.meshName,texturePath:e.texturePath,kind:e.kind,replaceable:e.replaceable,vertexCount:e.vertexCount}))}function zm(){let e=G.current;if(!e)return[];let t=[];try{let n=e.mesh.metadata;if(n?.morphs)for(let e of n.morphs)e?.name&&t.push({name:e.name,type:e.type??1})}catch{}if(t.length===0)try{let n=e.model.morph.morphInfos;if(n)for(let e of n)t.push({name:e.name,type:e.type??1})}catch{}let n=[];for(let{name:e,type:r}of t){let t=Em(e,``);t!==`unknown`&&t!==`cloth`&&n.push({name:e,type:r,kind:t})}let r={ruler:0,tattoo:1,rope:2,cloth:3,unknown:4};return n.sort((e,t)=>r[e.kind]-r[t.kind]||e.name.localeCompare(t.name)),n}var Bm=new Map;function Vm(e,t){let n=t.trim().toLowerCase();return Lm(e).find(e=>e.materialName.trim().toLowerCase()===n)??null}function Hm(e,t,n,r){let i=Vm(e,t);if(!i)return{ok:!1,error:`未找到材质槽「${t}」`};let a=i.material;if(!a)return{ok:!1,error:`材质槽「${t}」无材质引用`};let o=Bm.get(i.materialName);if((!o||o.material!==a)&&(o={material:a,originalTexture:a.diffuseTexture,saved:{useAlphaFromDiffuseTexture:a.useAlphaFromDiffuseTexture,backFaceCulling:a.backFaceCulling,alpha:a.alpha,transparencyMode:a.transparencyMode,alphaMode:a.alphaMode,needDepthPrePass:a.needDepthPrePass,forceDepthWrite:a.forceDepthWrite},applied:null,url:``},Bm.set(i.materialName,o)),o.url!==n||!o.applied){if(o.applied)try{o.applied.dispose()}catch{}let t=new M(n,e,!1,!1,M.TRILINEAR_SAMPLINGMODE);t.wrapU=M.CLAMP_ADDRESSMODE,t.wrapV=M.CLAMP_ADDRESSMODE,t.hasAlpha=!0,t.onLoadObservable.addOnce(()=>{try{a.markAsDirty?.(5)}catch{}}),o.applied=t,o.url=n}a.diffuseTexture=o.applied,a.useAlphaFromDiffuseTexture=!0,r>=0&&(a.alpha=r),a.backFaceCulling=!1,a.transparencyMode=2,a.alphaMode=2,a.needDepthPrePass=!1,a.forceDepthWrite=!1;try{a.markAsDirty?.(5)}catch{}return L.info(`decal-slot: 「${i.materialName}」贴图 → ${n} (alpha=${r})`),{ok:!0}}function Um(e){let t=Bm.get(e);if(!t)return{ok:!1};let n=t.material;try{n.diffuseTexture=t.originalTexture;for(let e of Object.keys(t.saved))n[e]=t.saved[e];n.markAsDirty?.(5)}catch{}if(t.applied)try{t.applied.dispose()}catch{}return Bm.delete(e),L.info(`decal-slot: 「${e}」已还原原贴图`),{ok:!0}}function Wm(){for(let e of[...Bm.keys()]){let t=Bm.get(e);if(t){try{t.material.diffuseTexture=t.originalTexture;for(let e of Object.keys(t.saved))t.material[e]=t.saved[e];t.material.markAsDirty?.(5)}catch{}if(t.applied)try{t.applied.dispose()}catch{}}}Bm.clear(),Tm=null}var Gm=new Map;function Km(e){let t=e.trim(),n=new Set([t]);n.add(t.replace(/纹/g,`紋`)),n.add(t.replace(/紋/g,`纹`));let r=[];for(let e of n)for(let t of[`+↑`,`+↓`,`-↑`,`-↓`,`显`,`顯`,`+`,`-`])r.push(e+t);return r}function qm(e,t,n){let r=G.current;if(!r)return{ok:!1,mode:`none`};let i=e.trim();if(!i)return{ok:!1,mode:`none`};if(!t){let e=Gm.get(i);if(!e)return{ok:!0,mode:`none`};if(e.mode===`morph`)try{let t=r.model.morph;for(let{name:n,prev:r}of e.morphs)t.setMorphWeight?.(n,r)}catch{}else if(e.mat)try{e.mat.alpha=e.prevAlpha,e.prevVisible!==void 0&&(e.mat.isVisible=e.prevVisible),e.mat.markAsDirty?.(5)}catch{}return Gm.delete(i),L.info(`decal-slot: 「${i}」已收回（${e.mode}）`),{ok:!0,mode:e.mode}}if(Gm.has(i))return{ok:!0,mode:Gm.get(i).mode};try{let e=r.model.morph,t=[];for(let n of Km(i)){let r=e.getMorphWeight?e.getMorphWeight(n):NaN;if(Number.isFinite(r)){e.setMorphWeight?.(n,1),t.push({name:n,prev:r});break}}if(t.length>0)return Gm.set(i,{mode:`morph`,morphs:t}),L.info(`decal-slot: 「${i}」显形（morph ${t[0].name} ${t[0].prev} → 1）`),{ok:!0,mode:`morph`}}catch{}let a=n?Lm(n).find(e=>e.materialName.trim()===i):void 0;if(a){let e=a.material;if(e){let t=e.alpha,n=e.isVisible;try{e.alpha=1,e.isVisible=!0,e.markAsDirty?.(5)}catch{}return Gm.set(i,{mode:`alpha`,morphs:[],mat:e,prevAlpha:t,prevVisible:n}),L.info(`decal-slot: 「${i}」显形（材质 alpha ${t} → 1）`),{ok:!0,mode:`alpha`}}}return L.warn(`decal-slot: 「${i}」显形失败（无 morph 也无材质引用）`),{ok:!1,mode:`none`}}function Jm(e){return Gm.has(e.trim())}function Ym(){return[...Gm.keys()]}function Xm(){let e=G.current;for(let[t,n]of Gm)try{if(n.mode===`morph`&&e){let t=e.model.morph;for(let{name:e,prev:r}of n.morphs)t.setMorphWeight?.(e,r)}else n.mat&&(n.mat.alpha=n.prevAlpha,n.prevVisible!==void 0&&(n.mat.isVisible=n.prevVisible),n.mat.markAsDirty?.(5))}catch{}Gm.clear()}var Zm={cloth:`衣物`,shoe:`鞋履袜类`,accessory:`饰品`,rope:`绳缚`,decal:`贴花`,hair:`头发`,face:`五官`,skin:`皮肤`,other:`其他`},Qm=[`cloth`,`shoe`,`accessory`,`rope`,`decal`,`hair`,`face`,`skin`,`other`],$m=[`高跟鞋`,`靴`,`鞋`,`足袋`,`下駄`,`草履`,`ブーツ`,`shoe`,`boot`,`heel`,`sandal`,`sneaker`],eh=[`絲襪`,`丝袜`,`襪`,`袜`,`ソックス`,`ストッキング`,`靴下`,`stocking`,`sock`,`pantyhose`,`tights`],th=[`繩`,`绳`,`rope`,`asanawa`,`縄`,`なわ`,`網`,`绳结`,`繩結`,`縄結`,`紐結`,`結び`,`むすび`,`縛り`,`缚`,`首结`,`首結`,`胸结`,`胸結`,`腿结`,`腿結`,`腰结`,`腰結`],nh=`饰.飾.项链.項鏈.耳环.耳環.耳饰.戒指.手镯.手環.手链.手鏈.发饰.髮飾.发带.髮帶.头饰.頭飾.冠.冕.眼罩.口球.口枷.面罩.口罩.耳.尾.乳贴.乳貼.乳钉.乳釘.乳环.乳環.宝石.寶石.胸针.链子.鏈子.掛件.挂件.配件.徽章.手套.手袋.ミトン.グローブ.glove.mitten.アクセサリー.イヤリング.ネックレス.リング.ブレスレット.ヘアピン.カチューシャ.イヤホン.accessor.earring.necklace.ring.bracelet.tiara.crown.pin.badge.gem.jewel`.split(`.`),rh=[`淫纹`,`淫紋`,`inmon`,`纹身`,`紋身`,`tattoo`,`刺青`,`刻度`,`尺子`,`直尺`,`ruler`,`scale bar`,`measure`,`贴花`,`貼花`,`decal`,`花钿`,`花鈿`],ih=`衣服.外套.裙子.裙.裤子.裤.胸罩.胸带.胸饰.胸衣.衣.服.袖.披肩.斗篷.兔女郎.束胸.脖饰.脖环.腿饰.臂饰.围巾.衬衫.西装.制服.连衣裙.礼服.スカート.ワンピ.リボン.シャツ.ブラウス.ズボン.コート.ジャケット.ドレス.ネクタイ.マフラー.dress.skirt.shirt.blouse.coat.jacket.cloth.bra.panty.shorts.pants.ribbon.tie.scarf.sleeve.collar.cape.shawl`.split(`.`);function ah(e){let t=(e||``).trim();if(!t)return`other`;let n=t.toLowerCase();if(th.some(e=>n.includes(e.toLowerCase())))return`rope`;if(rh.some(e=>n.includes(e.toLowerCase())))return`decal`;if(eh.some(e=>n.includes(e.toLowerCase()))||$m.some(e=>n.includes(e.toLowerCase())))return`shoe`;if(nh.some(e=>n.includes(e.toLowerCase())))return`accessory`;if(ih.some(e=>n.includes(e.toLowerCase())))return`cloth`;let r=Cl(t);return r===`hair`?`hair`:r===`eye`||r===`face`?`face`:r===`body`?`skin`:r===`cloth_smooth`||r===`cloth_rough`?`cloth`:`other`}var oh=[`cloth`,`shoe`,`accessory`,`rope`,`decal`,`hair`,`other`],sh=/bodyUvDecalMat|bodyUvDecal|bodyCanvas|bellyRuler|rulerPaper|rulerInk|bodySticker|blush|sweatSheen|fluidShell|stockingShell|pulseMat|fxFilter|glowMat/i;function ch(){let e=G.current;if(!e)return[];if(uh===e.mesh&&lh.length>0)return lh;let t=[],n=new Set,r=e.mesh,i=[r,...r.getChildMeshes(!1)];for(let e of i){if(!e)continue;let r=e.name||``;if(e._isFluidShell||e._isBodyUvDecalShell||/__fluidshell|bellyRuler|bodyCanvas|bodyUvDecal/i.test(r))continue;let i=e.material,a=i?.subMaterials?[...i.subMaterials]:i?[i]:[];for(let e of a){if(!e||n.has(e))continue;n.add(e);let i=e.name||``;i&&(sh.test(i)||t.push({name:i,mesh:r,category:ah(i)}))}}return t.sort((e,t)=>Qm.indexOf(e.category)-Qm.indexOf(t.category)||e.name.localeCompare(t.name)),lh=t,uh=e.mesh,L.info(`material-control: 识别 ${t.length} 个材质 —— `+Qm.map(e=>{let n=t.filter(t=>t.category===e).length;return n>0?`${Zm[e]}×${n}`:``}).filter(Boolean).join(` `)),t}var lh=[],uh=null;function dh(){let e=ch(),t=[];for(let n of Qm){let r=e.filter(e=>e.category===n);r.length>0&&t.push({category:n,label:Zm[n],items:r})}return t}var fh=new Map,ph=new Map;function mh(e){return ph.has(e.trim().toLowerCase())}function hh(){return[...ph.keys()]}function gh(e,t){if(!G.current)return!1;let n=(e||``).trim().toLowerCase();if(!n)return!1;if(t){let e=ph.get(n);return!e||(bh(e),ph.delete(n),!0)}if(ph.has(n))return!0;let r=ch().find(e=>e.name.trim().toLowerCase()===n);if(!r)return!1;let i=_h(r);return i?(yh(i),ph.set(n,i),!0):!1}function _h(e){let t=vh(e.name);return t?{mat:t.mat,alpha:t.mat.alpha,needAlphaBlending:t.mat.needAlphaBlending,forceDepthWrite:t.mat.forceDepthWrite,matVisible:t.mat.isVisible,mesh:t.mesh,meshVisible:!t.mesh||t.mesh.isVisible}:null}function vh(e){let t=G.current;if(!t)return null;let n=(e||``).trim().toLowerCase(),r=t.mesh,i=[r,...r.getChildMeshes(!1)];for(let e of i){let t=e.material,r=t?.subMaterials?[...t.subMaterials]:t?[t]:[];for(let t of r){let r=t;if(r&&String(r.name??``).trim().toLowerCase()===n)return{mat:r,mesh:e}}}return null}function yh(e){let t=e.mat;try{t.alpha=0,t.needAlphaBlending=!0,e.matVisible!==void 0&&(t.isVisible=!1),t.markAsDirty?.(5)}catch{}}function bh(e){let t=e.mat;try{t.alpha=e.alpha,t.needAlphaBlending=e.needAlphaBlending,t.forceDepthWrite=e.forceDepthWrite,e.matVisible!==void 0&&(t.isVisible=e.matVisible),t.markAsDirty?.(5)}catch{}if(e.mesh&&e.meshVisible!==void 0)try{e.mesh.isVisible=e.meshVisible}catch{}}function xh(e){return fh.has(e)}function Sh(){return[...fh.keys()]}function Ch(e){if(!G.current)return L.warn(`material-control: 尚未加载模型`),0;if(fh.has(e))return fh.get(e).length;let t=Dh(e);if(t.length===0)return L.warn(`material-control: 分类「${Zm[e]}」下没有材质`),0;for(let e of t){let t=e.mat;try{e.alpha=t.alpha,e.needAlphaBlending=t.needAlphaBlending,e.forceDepthWrite=t.forceDepthWrite,e.matVisible=t.isVisible,t.alpha=0,t.needAlphaBlending=!0,e.matVisible!==void 0&&(t.isVisible=!1),t.markAsDirty?.(5)}catch{}}let n=new Set(t.map(e=>e.mat)),r=new Map;for(let e of t){let t=r.get(e.mesh)??[];t.push(e),r.set(e.mesh,t)}for(let[e,t]of r){let r=e.material,i=r?.subMaterials?[...r.subMaterials]:r?[r]:[];if(i.length>0&&i.every(e=>n.has(e))){for(let n of t)if(n.meshVisible!==void 0){try{e.isVisible=!1}catch{}break}}}return fh.set(e,t),L.info(`material-control: 关闭「${Zm[e]}」—— ${t.length} 个材质: `+t.slice(0,10).map(e=>e.mat.name).join(` `)+(t.length>10?` …`:``)),t.length}function wh(e){let t=fh.get(e);if(!t)return 0;for(let e of t){let t=e.mat;try{e.alpha!==void 0&&(t.alpha=e.alpha),e.needAlphaBlending!==void 0&&(t.needAlphaBlending=e.needAlphaBlending),e.forceDepthWrite!==void 0&&(t.forceDepthWrite=e.forceDepthWrite),e.matVisible!==void 0&&t.isVisible!==void 0&&(t.isVisible=e.matVisible),t.markAsDirty?.(5)}catch{}try{e.meshVisible!==void 0&&(e.mesh.isVisible=e.meshVisible)}catch{}}return fh.delete(e),L.info(`material-control: 打开「${Zm[e]}」—— 还原 ${t.length} 个材质`),t.length}function Th(e){if(fh.has(e))return{hidden:!1,count:wh(e)};let t=Ch(e);return{hidden:t>0,count:t}}function Eh(e){if(!e){let e=0;for(let t of[...fh.keys()])e+=wh(t);return{ok:!0,count:e}}let t=0;for(let e of oh)t+=Ch(e);return{ok:!0,count:t}}function Dh(e){let t=G.current;if(!t)return[];let n=[],r=new Set,i=t.mesh,a=[i,...i.getChildMeshes(!1)];for(let t of a){if(!t)continue;let i=t.name||``;if(t._isFluidShell||t._isBodyUvDecalShell||/__fluidshell|bellyRuler|bodyCanvas|bodyUvDecal/i.test(i))continue;let a=t.material,o=a?.subMaterials?[...a.subMaterials]:a?[a]:[];for(let i of o){if(!i||r.has(i))continue;let a=i.name||``;a&&!sh.test(a)&&ah(a)===e&&(r.add(i),n.push({mat:i,alpha:void 0,needAlphaBlending:void 0,forceDepthWrite:void 0,matVisible:void 0,mesh:t,meshVisible:t.isVisible}))}}return n}var Oh=[`cloth`,`shoe`,`accessory`];function kh(e){if(e){let e=0;for(let t of Oh)e+=wh(t);return{ok:!0,count:e}}let t=0;for(let e of Oh)t+=Ch(e);return t===0&&L.warn(`material-control: 未识别到衣物/鞋履/饰品材质`),{ok:t>0,count:t}}function Ah(){let e=Oh.some(e=>fh.has(e)),t=kh(e);return{ok:t.ok,visible:e,count:t.count}}function jh(){return!Oh.some(e=>fh.has(e))}function Mh(){return ch().map(e=>({name:e.name,mesh:e.mesh,isCloth:e.category===`cloth`||e.category===`shoe`||e.category===`accessory`}))}function Nh(){ph.clear(),fh.clear(),lh=[],uh=null}var Ph={foot:0,ankle:.039,knee:.285,crotch:.47,waist:.6,chest:.72,neck:.845,chin:.87,head:1};function Fh(e){let t=e.name??``;return!!(e._isBodyUvDecalShell||e._isFluidShell||/bellyRulerShell|bodyCanvasShell|fluidShell|bodyStickerShell|bodyUvDecalShell/i.test(t))}function Ih(e){return[e,...e.getChildMeshes()].filter(e=>e instanceof de).filter(e=>!Fh(e))}function Lh(e,t){let n=e.computeWorldMatrix(!0),r=t.computeWorldMatrix(!0).clone().invert().multiply(n).asArray();return{x:(e,t,n)=>r[0]*e+r[4]*t+r[8]*n+r[12],y:(e,t,n)=>r[1]*e+r[5]*t+r[9]*n+r[13],z:(e,t,n)=>r[2]*e+r[6]*t+r[10]*n+r[14]}}function Rh(e){let t=Ih(e);if(t.length===0)return null;let n=1/0,r=1/0,i=1/0,a=-1/0,o=-1/0,s=-1/0,c=0;for(let l of t){let t=l.getVerticesData(`position`);if(!t||t.length<3)continue;let u=Lh(l,e),d=l.getTotalVertices();for(let e=0;e<d;e++){let l=t[e*3],d=t[e*3+1],f=t[e*3+2],p=u.x(l,d,f),m=u.y(l,d,f),h=u.z(l,d,f);Number.isFinite(p)&&Number.isFinite(m)&&Number.isFinite(h)&&(p<n&&(n=p),m<r&&(r=m),h<i&&(i=h),p>a&&(a=p),m>o&&(o=m),h>s&&(s=h),c++)}}if(c<30)return null;let l=Math.max(.001,o-r),u=r,d=u+l*Ph.crotch,f=u+l*Ph.chest,p=[],m=[];for(let n of t){let t=n.getVerticesData(`position`);if(!t||t.length<3)continue;let r=Lh(n,e),i=n.getTotalVertices();for(let e=0;e<i;e++){let n=t[e*3],i=t[e*3+1],a=t[e*3+2],o=r.x(n,i,a),s=r.y(n,i,a),c=r.z(n,i,a);Number.isFinite(o)&&Number.isFinite(s)&&Number.isFinite(c)&&(s<d||s>f||(p.push(o),m.push(c)))}}let h=(n+a)/2,g=(i+s)/2,_=Math.max(a-n,s-i,.001);if(p.length>=16){let e=0,t=0;for(let n=0;n<p.length;n++)e+=p[n],t+=m[n];e/=p.length,t/=m.length;let n=0;for(let r=0;r<3;r++){let r=Array(p.length);for(let n=0;n<p.length;n++)r[n]=Math.hypot(p[n]-e,m[n]-t);let i=r.slice().sort((e,t)=>e-t);n=i[Math.min(i.length-1,Math.floor(i.length*.8))];let a=0,o=0,s=0;for(let e=0;e<p.length;e++)r[e]>n||(a+=p[e],o+=m[e],s++);if(s<8)break;let c=a/s,u=o/s,d=Math.hypot(c-e,u-t);if(e=c,t=u,d<l*5e-4)break}h=e,g=t;let r=p.map((e,t)=>Math.hypot(e-h,m[t]-g)).sort((e,t)=>e-t),i=r[Math.min(r.length-1,Math.floor(r.length*.9))];_=Math.max(.001,i*2)}let v=l/160;(!(v>.01)||v>.6)&&(v=.125);let y=e=>u+l*e;return{min:new I(n,r,i),max:new I(a,o,s),modelH:l,yFoot:u,yAnkle:y(Ph.ankle),yKnee:y(Ph.knee),yCrotch:y(Ph.crotch),yWaist:y(Ph.waist),yChest:y(Ph.chest),yNeck:y(Ph.neck),yChin:y(Ph.chin),yHead:y(Ph.head),cx:h,cz:g,spanXZ:_,vertCount:c,unitsPerCm:v}}function zh(e){let t=[e.skeleton,e.standardSkeleton,e.metadata?.skeleton];for(let e of t)if(e&&Array.isArray(e.bones)&&e.bones.length>0)return e;for(let t of e.getChildMeshes()){let e=t.skeleton;if(e&&Array.isArray(e.bones)&&e.bones.length>0)return e}return null}var Bh=[`body1`,`body2`,`body3`,`face1`,`ruler1`,`ruler2`,`ruler3`,`ruler4`],Vh={body1:{label:`身体模板 1`,file:`body_template_1.webp`,family:`body`},body2:{label:`身体模板 2`,file:`body_template_2.webp`,family:`body`},body3:{label:`身体模板 3`,file:`body_template_3.webp`,family:`body`},face1:{label:`脸部模板 1`,file:`face_template_1.webp`,family:`face`},ruler1:{label:`刻度表 1`,file:`ruler_1.webp`,family:`ruler`},ruler2:{label:`刻度表 2`,file:`ruler_2.webp`,family:`ruler`},ruler3:{label:`刻度表 3`,file:`ruler_3.webp`,family:`ruler`},ruler4:{label:`刻度表 4`,file:`ruler_4.webp`,family:`ruler`}};function Hh(){return{body1:{enabled:!1,alpha:.96},body2:{enabled:!1,alpha:.96},body3:{enabled:!1,alpha:.96},face1:{enabled:!1,alpha:.96},ruler1:{enabled:!1,alpha:.96},ruler2:{enabled:!1,alpha:.96},ruler3:{enabled:!1,alpha:.96},ruler4:{enabled:!1,alpha:.96}}}var Q={asset:`body1`,alpha:.96,enabled:!1,assets:Hh(),assets:Hh()},Uh={};function Wh(e,t=.96){return Math.max(.05,Math.min(1,typeof e==`number`&&Number.isFinite(e)?e:t))}function Gh(e){return`./decals/${e}`}function Kh(e){let t=[],n=e.material;if(n?.name&&t.push(String(n.name)),Array.isArray(n?.subMaterials))for(let e of n.subMaterials)e?.name&&t.push(String(e.name));return t}var qh=`舌.tongue.牙.齿.歯.teeth.tooth.歯茎.gums.口腔.口内.mouth.嘴.唇.lip.nose.鼻.ear.耳.eye.eyes.iris.pupil.sclera.retina.cornea.lash.eyelash.brow.eyebrow.hitomi.目.眼.瞳.睫.眉.まつげ.まゆ.ひとみ.白目.目影.hair.bangs.ahoge.ponytail.twintail.sidelock.髪.髮.ヘア.もみあげ.アホ毛.头发.前发.后发.发丝.刘海.cloth.clothes.dress.skirt.shirt.sleeve.collar.ribbon.jacket.coat.uniform.swimsuit.hoodie.sweater.vest.apron.bloomers.underwear.panty.panties.corset.stocking.tights.leggings.sock.socks.glove.gloves.belt.necklace.earring.bracelet.armor.weapon.sword.ring.chain.badge.brooch.goggle.mask.sunglasses.cloak.robe.kimono.yukata.sailor.maid.cape.shawl.poncho.sandal.slipper.scarf.tie.shoes.boot.hat.headband.headwear.headphone.headset.accessor.cover.case.pad.guard.gear.crown.tiara.surface.interface.outline.shadow.highlight.toon.服.衣.裙.裤.袖.靴.鞋.帽.飾.饰.带.绳.纱.巾.布.袜.手套.手袋.足袋.腰带.皮带.项圈.眼镜.和服.浴衣.水手服.制服.泳衣.泳装.礼服.旗袍.马甲.大衣.羽绒.棉衣.连衣.连裤.披肩.外套.风衣.斗篷.内搭.背心.吊带.围巾.胸罩.内衣.手镯.徽章.耳环.耳饰.体操服.體操服.手环.脚环.足环.腿环.指环.戒指.指輪.ゆびわ.臂环.腕环.手链.脚链.护腕.护膝.护腿.护手.肩甲.胸甲.背甲.腰封.背包.背带.手甲.足甲.指甲.胸花.胸针.头冠.花冠.冠.花.スカート.ワンピ.リボン.メイド.セーラー.エプロン.マント.コート.ジャケ.シャツ.水着.くつした.めがね.ゆかた.わふく.ドレス.コスプレ.ネックレス.イヤリング.ブレスレット.ベルト.手袋.鎧.武器.カバー.メタル.金属.metal.steel.iron.gold.silver.platinum`.split(`.`),Jh=`皮肤.皮膚.肌肤.肌膚.肌.肌色.素体.素體.素肌.生肌.生身.すはだ.はだ.はだいろ.からだ.からだいろ.身体.身體.全身.胴体.胴體.胴.躯干.躯體.上半身.下半身.裸体.裸體.裸足.裸.手足.足首.手首.かかと.太もも.ふくらはぎ.爪先.腹筋.美肌.白肌.足.脚.腳.腿.腕.臂.手.肩.背.胸.腹.腰.臀.膝.肘.踝.掌.踵.指`.split(`.`),Yh=[`脸`,`臉`,`顔`,`颜`,`顏`,`顔面`,`顏面`,`脸部`,`臉部`,`面部`,`头`,`頭`,`头部`,`頭部`,`かお`,`あたま`],Xh=`body.skin.hada.karada.hadairo.bdy.torso.limb.arm.arms.hand.hands.leg.legs.foot.feet.thigh.calf.chest.waist.hip.belly.shoulder.knee.elbow.ankle.finger.fingers.palm.heel`.split(`.`),Zh=[`face`,`head`,`kao`,`atama`,`forehead`,`forhead`,`cheek`];function Qh(e){return e.replace(/\.[a-z0-9]{1,6}$/,``).split(/[^a-z0-9]+/).filter(Boolean)}function $h(e){return Yh.some(t=>e.includes(t))?!0:Qh(e).some(e=>Zh.includes(e))}function eg(e){return $h(e)?!1:Jh.some(t=>e.includes(t))?!0:Qh(e).some(e=>Xh.includes(e))}function tg(e,t){let n=(e||``).toLowerCase();return!n||qh.some(e=>n.includes(e))?!1:t?$h(n):eg(n)}function ng(e){return tg(e,!0)}function rg(e){return tg(e,!1)}function ig(e,t,n){let r=e.subMeshes??[],i=e.material,a=n===`face`?ng:rg;if(!Array.isArray(r)||r.length===0)return Kh(e).some(a);for(let e of r){let n=Number(e.indexStart??0),r=n+Number(e.indexCount??0);if(t<n||t>=r)continue;let o=Number(e.materialIndex??0),s=i?.subMaterials?.[o]??i;return a(String(s?.name??``))}return!1}function ag(e){return[e,...e.getChildMeshes()].filter(e=>!(!(e instanceof de)||e._isBodyUvDecalShell||e._isFluidShell))}var og={u0:663/2048,u1:1385/2048,vTop:1-90/2048,vBottom:1-1926/2048},sg={lo:.42,hi:.7};function cg(e,t,n,r,i,a){for(let o of[t,n,r]){let t=Number(e[o*3+1]);if(t<i||t>a)return!1}return!0}function lg(e,t,n,r,i,a){let o=Math.max(1e-6,r-n),s=Math.max(1e-6,a-i),c=(e-n)/o,l=(t-i)/s;return[og.u0+c*(og.u1-og.u0),og.vBottom+l*(og.vTop-og.vBottom)]}function ug(e){return Uh[e]||(Uh[e]={shells:[],mat:null,texture:null,textureFile:``}),Uh[e]}function dg(e){let t=Uh[e];if(t){for(let e of t.shells)try{e.dispose()}catch{}if(t.shells=[],t.texture)try{t.texture.dispose()}catch{}if(t.texture=null,t.textureFile=``,t.mat)try{t.mat.dispose()}catch{}t.mat=null,delete Uh[e]}}function fg(e,n){let r=ug(n),i=Q.assets[n];if(!r.mat||r.mat.getScene()!==e){if(r.mat)try{r.mat.dispose()}catch{}r.mat=new t(`bodyUvDecalMat_${n}`,e),r.mat.diffuseColor.set(1,1,1),r.mat.emissiveColor.set(0,0,0),r.mat.specularPower=8,r.mat.backFaceCulling=!1,r.mat.disableDepthWrite=!0,r.mat.needDepthPrePass=!1,r.mat.useAlphaFromDiffuseTexture=!0,r.mat.transparencyMode=2,r.mat.zOffset=-2}return r.mat.alpha=i?.alpha??.96,r.mat}function pg(e,t){let n=Vh[t],r=ug(t),i=fg(e,t);if(!r.texture||r.textureFile!==n.file||r.texture.getScene()!==e){if(r.texture)try{r.texture.dispose()}catch{}r.textureFile=n.file,r.texture=new M(Gh(n.file),e,!0,!0,M.TRILINEAR_SAMPLINGMODE,()=>L.info(`body-uv-decal: texture loaded ${n.file}`),e=>L.warn(`body-uv-decal: texture load failed ${n.file}: ${String(e)}`)),r.texture.hasAlpha=!0,r.texture.wrapU=M.CLAMP_ADDRESSMODE,r.texture.wrapV=M.CLAMP_ADDRESSMODE}i.diffuseTexture=r.texture,i.alpha=Q.assets[t].alpha;for(let e of r.shells)e.material=i}function mg(e,t){dg(t);let n=G.current;if(!n)return!1;let r=n.mesh,i=zh(r);if(!i)return!1;let a=Vh[t],o=ag(r),s=ug(t),c=0,l=0,u=0,d=[],f=a.family===`ruler`,p=f?Rh(r):null,m=p?p.yFoot+p.modelH*sg.lo:0,g=p?p.yFoot+p.modelH*sg.hi:0;f&&(p?L.info(`body-uv-decal: [${t}] 刻度表腹部带 y=[${m.toFixed(3)}, ${g.toFixed(3)}] (身高 ${p.modelH.toFixed(3)}，占 ${(sg.lo*100).toFixed(0)}%~${(sg.hi*100).toFixed(0)}%)`):L.warn(`body-uv-decal: [${t}] 刻度表未能标定身体，退化为整张平铺`));for(let n of o){let r=n.getVerticesData(`position`),o=n.getVerticesData(`normal`),_=n.getVerticesData(`uv`),v=n.getVerticesData(`matricesIndices`),y=n.getVerticesData(`matricesWeights`),b=n.getIndices();if(!r||!o||!_||!v||!y||!b||n.getTotalVertices()<=0)continue;let x=Kh(n);for(let e of x)e&&!d.includes(e)&&d.push(e);let S=a.family===`face`?ng:rg;if(!x.some(S))continue;L.info(`body-uv-decal: [${t}/${a.family}] 命中皮肤 mesh="${n.name}" 材质=[${x.join(`, `)}]`);let C=new Map,w=[],T=[],E=[],D=[],O=[],k=[],ee=1/0,te=-1/0,ne=1/0,A=-1/0,re=0;if(f&&p){for(let e=0;e+2<b.length;e+=3){if(!ig(n,e,a.family))continue;let t=Number(b[e]),i=Number(b[e+1]),o=Number(b[e+2]);if(t!==i&&i!==o&&t!==o&&cg(r,t,i,o,m,g)){re++;for(let e of[t,i,o]){let t=_[e*2],n=_[e*2+1];t<ee&&(ee=t),t>te&&(te=t),n<ne&&(ne=n),n>A&&(A=n)}}}if(re===0)continue}for(let e=0;e+2<b.length;e+=3){if(!ig(n,e,a.family))continue;let t=Number(b[e]),i=Number(b[e+1]),s=Number(b[e+2]);if(t!==i&&i!==s&&t!==s&&!(f&&p&&!cg(r,t,i,s,m,g))){for(let e of[t,i,s]){if(C.has(e))continue;let t=w.length/3;if(C.set(e,t),w.push(r[e*3],r[e*3+1],r[e*3+2]),T.push(o[e*3],o[e*3+1],o[e*3+2]),f&&p){let[t,n]=lg(_[e*2],_[e*2+1],ee,te,ne,A);E.push(t,n)}else E.push(_[e*2],_[e*2+1]);for(let t=0;t<4;t++)D.push(v[e*4+t]),O.push(y[e*4+t])}k.push(C.get(t),C.get(i),C.get(s))}}if(k.length<3)continue;let j=new h;j.positions=w,j.normals=T,j.uvs=E,j.indices=k,j.matricesIndices=new Float32Array(D),j.matricesWeights=new Float32Array(O);let M=new de(`bodyUvDecalShell_${t}_${c}`,e);M._isBodyUvDecalShell=!0,j.applyToMesh(M),M.parent=n,M.skeleton=n.skeleton??i,M.isPickable=!1,M.hasVertexAlpha=!1,M.alwaysSelectAsActiveMesh=!0,M.alphaIndex=30,M.material=fg(e,t),s.shells.push(M),c++,l+=C.size,u+=k.length/3}return c===0?(dg(t),L.warn(`body-uv-decal: asset=${t} 未找到可贴附的 ${a.family} UV 三角形。本模型全部材质名=[${d.join(`, `)}]。若真皮肤材质名不含任何皮肤词，需把它加进 CJK_SKIN_HINT / EN_SKIN_SEGS；若它被误拦，需从 DECAL_HARD_DENY 里摘掉。`),!1):(pg(e,t),L.info(`body-uv-decal: built ${t} family=${a.family} shells=${c} verts=${l} tris=${u}`+(f&&p?`（已裁剪到腹部，占身高 ${(sg.lo*100).toFixed(0)}%~${(sg.hi*100).toFixed(0)}%）`:``)),!0)}function hg(){return Bh.some(e=>Q.assets[e].enabled)}function gg(e,t,n){return Vh[t]?(Q.assets[t].enabled=!!n,Q.enabled=hg(),Q.asset=t,n?G.current?mg(e,t)?{ok:!0}:{ok:!1,error:`资源 ${Vh[t].label} 没有找到可用 UV 网格`}:{ok:!1,silent:!0,error:`尚未加载模型，加载后自动贴上`}:(dg(t),L.info(`body-uv-decal: ${t} OFF`),{ok:!0})):{ok:!1,error:`未知贴花资源: ${t}`}}function _g(e,t,n){if(!Vh[t])return{ok:!1,error:`未知贴花资源: ${t}`};Q.assets[t].alpha=Wh(n,Q.assets[t].alpha);let r=Uh[t];return r?.mat&&(r.mat.alpha=Q.assets[t].alpha),r?.shells.length&&pg(e,t),{ok:!0}}function vg(e,t){for(let n of Bh)_g(e,n,t);return Q.alpha=Wh(t,Q.alpha),{ok:!0}}function yg(){for(let e of Bh)Q.assets[e].enabled=!1,dg(e);Q.enabled=!1,L.info(`body-uv-decal: ALL OFF`)}function bg(e,t){return t?gg(e,Q.asset,!0):(yg(),{ok:!0})}function xg(e){for(let e of Bh)dg(e);if(!hg()){Q.enabled=!1;return}let t=0;for(let n of Bh)Q.assets[n].enabled&&(mg(e,n)?t++:Q.assets[n].enabled=!1);Q.enabled=t>0,`${G.current?.mesh.uniqueId??-1}${t}`}function Sg(){let e=Hh();for(let t of Bh)e[t]={...Q.assets[t]};return{asset:Q.asset,alpha:Q.alpha,enabled:hg(),assets:e}}function Cg(){return JSON.stringify(Object.entries(Vh).map(([e,t])=>({id:e,...t})))}var wg={blush:.55,blushBody:.25,blushColor:1,sweat:.4,sweatShine:.45,shame:.5,tremble:.2,avert:.35,glow:.15,breathe:.3},Tg=[[1,.62,.68],[.92,.28,.24],[.78,.13,.22],[1,.45,.25],[.72,.28,.62]],Eg=!1,Dg={...wg},Og=[],kg=null,Ag=null,jg=null,Mg=null,Ng=null,Pg=/skin|body|face|肌|肤|顔|顔面|素体|裸/i,Fg=/丝袜|袜|裤|裙|衣|服|鞋|靴|手套|袖|带|披肩|外套|泳衣|制服|dress|skirt|shirt|coat|jacket|pants|shorts|shoe|boot|sock|stocking|leggings|glove|sleeve|cloth|uniform|swimsuit|underwear|hair|髪|眼|eye|眉|mouth|口|toon|影|shadow|spa|sph/i,Ig=/bodyCanvas|bellyRuler|rulerPaper|rulerInk|bodySticker|bodyUvDecal|blush|sweatSheen|fluidShell|stockingShell|pulseMat|fxFilter|glowMat/i;function Lg(e,n){if(!e||!(e instanceof t))return!1;let r=String(e.name??``);return Ig.test(r)||n&&Ig.test(n)||Fg.test(r)?!1:Pg.test(r)?!0:!Fg.test(n)&&/skin|body|face|肌|肤|素体|裸/i.test(n)}function Rg(e){let t=[],n=new Set,r=[e,...typeof e.getChildMeshes==`function`?e.getChildMeshes():[]];for(let e of r){if(!e||typeof e.getTotalVertices!=`function`)continue;let r=String(e.name??``);if(e._isFluidShell||e._isBodyUvDecalShell||Ig.test(r))continue;let i=e.material;if(!i)continue;let a=Array.isArray(i.subMaterials)?i.subMaterials:[i];for(let e of a)e&&!n.has(e)&&Lg(e,r)&&(n.add(e),t.push({mat:e,diffuse:(e.diffuseColor??new A(1,1,1)).clone(),emissive:(e.emissiveColor??new A(0,0,0)).clone(),specular:(e.specularColor??new A(0,0,0)).clone(),specularPower:Number(e.specularPower??64),alpha:Number(e.alpha??1),hasEmissiveFresnel:!!e.emissiveFresnelParameters,fresnelBias:e.emissiveFresnelParameters?.bias,fresnelPower:e.emissiveFresnelParameters?.power,fresnelColor:e.emissiveFresnelParameters?.color?.clone?.(),fresnelLeftColor:e.emissiveFresnelParameters?.leftColor?.clone?.(),fresnelRightColor:e.emissiveFresnelParameters?.rightColor?.clone?.()}))}return t}function zg(){let e=Tg[Math.max(0,Math.min(4,Math.round(Dg.blushColor)))]??Tg[1],t=Dg.shame,n=Math.min(1,Dg.blush*.75+t*.35),r=Math.min(1,Dg.blushBody*.75+t*.22),i=Math.min(1,Dg.sweat*.8+t*.25);for(let a of Og){let o=a.mat,s=/face|顔|顔面|头|頭/i.test(String(o.name??``)),c=s?n:r,l=a.diffuse.r+(e[0]-a.diffuse.r)*c,u=a.diffuse.g+(e[1]-a.diffuse.g)*c,d=a.diffuse.b+(e[2]-a.diffuse.b)*c;o.diffuseColor=new A(Math.max(0,Math.min(1,l)),Math.max(0,Math.min(1,u)),Math.max(0,Math.min(1,d)));let f=Dg.glow*(s?1:.6)+t*.1;if(o.emissiveColor=new A(Math.min(1,a.emissive.r+e[0]*.22*f),Math.min(1,a.emissive.g+e[1]*.1*f),Math.min(1,a.emissive.b+e[2]*.12*f)),i>.001){let t=Math.max(0,Math.min(1,Dg.sweatShine));o.specularPower=a.specularPower+(6-a.specularPower)*i*(.5+t*.5),o.specularColor=new A(Math.min(1,a.specular.r+(1-a.specular.r)*i*.85),Math.min(1,a.specular.g+(1-a.specular.g)*i*.85),Math.min(1,a.specular.b+(1-a.specular.b)*i*.85));try{let n=o.emissiveFresnelParameters;n&&(n.bias=.02+.18*i*(1-t),n.power=Math.max(.5,2.2-t*1.4),n.color=new F(1,1,1,1),n.leftColor=new F(1,1,1,1),n.rightColor=new F(e[0]*.35,e[1]*.3,e[2]*.32,1),n.isEnabled=!0)}catch{}}else o.specularPower=a.specularPower,o.specularColor=a.specular.clone()}Bg(t,i)}function Bg(e,t){let n=G.current;if(!n)return;let r=n.mesh;Mg=r;let i=Math.min(1,Dg.tremble+e*.45+t*.1),a=Math.min(1,Dg.avert+e*.35);jg||={x:r.position.x,y:r.position.y,z:r.position.z};try{let e=r.skeleton??r.standardSkeleton;if(e&&Array.isArray(e.bones)&&a>.001){let t=e.bones.find(e=>/頭|头|首|head/i.test(String(e?.name??``)));if(t&&typeof t.getRotationQuaternion==`function`&&(!Ng||Ng.bone!==t)){let e=t.getRotationQuaternion();Ng={bone:t,quat:e?e.clone():null}}}}catch{}if(!kg&&(Ag=r.getScene?.()??null,Ag)){let e=0;kg=Ag.onBeforeRenderObservable.add(()=>{try{let t=G.current;if(!t||!Eg)return;let n=t.mesh;if(!jg)return;e+=.06;let r=(Math.sin(e*11.3)*.6+Math.sin(e*7.1+1.3)*.4)*i,o=Math.sin(e*.9)*Dg.breathe*.5+Math.sin(e*1.7+.7)*Dg.breathe*.2,s=Math.max(.01,(n.getBoundingInfo?.()?.boundingBox?.extendSize?.y??10)*.02);n.position.x=jg.x+r*s*.16,n.position.y=jg.y+(r*s*.06+o*s*.1),n.position.z=jg.z+r*s*.1;let c=n.skeleton??n.standardSkeleton;if(c&&Array.isArray(c.bones)&&Ng){let e=Ng.bone,t=typeof e.getRotationQuaternion==`function`?e.getRotationQuaternion():null;if(t&&Ng.quat){let e=(a*.3+r*.035)*.5,n={x:0,y:Math.sin(e),z:0,w:Math.cos(e)},i=Ng.quat,o=i.x*n.w+i.y*n.z-i.z*n.y+i.w*n.x,s=-i.x*n.z+i.y*n.w+i.z*n.x+i.w*n.y,c=i.x*n.y-i.y*n.x+i.z*n.w+i.w*n.z,l=-i.x*n.x-i.y*n.y-i.z*n.z+i.w*n.w;t.x=o,t.y=s,t.z=c,t.w=l}}}catch{}})}}function Vg(){for(let e of Og){let t=e.mat;try{t.diffuseColor=e.diffuse.clone(),t.emissiveColor=e.emissive.clone(),t.specularColor=e.specular.clone(),t.specularPower=e.specularPower,t.alpha=e.alpha;let n=t.emissiveFresnelParameters;n&&(e.fresnelBias!==void 0&&(n.bias=e.fresnelBias),e.fresnelPower!==void 0&&(n.power=e.fresnelPower),e.fresnelColor&&(n.color=e.fresnelColor.clone()),e.fresnelLeftColor&&(n.leftColor=e.fresnelLeftColor.clone()),e.fresnelRightColor&&(n.rightColor=e.fresnelRightColor.clone()),n.isEnabled=e.hasEmissiveFresnel),t.__blushOriginal=!1,t.__blushOwned=!1}catch{}}if(Og=[],Mg&&jg)try{Mg.position.x=jg.x,Mg.position.y=jg.y,Mg.position.z=jg.z}catch{}if(jg=null,Mg=null,Ng)try{let e=Ng.bone.getRotationQuaternion?.();e&&Ng.quat&&(e.x=Ng.quat.x,e.y=Ng.quat.y,e.z=Ng.quat.z,e.w=Ng.quat.w)}catch{}if(Ng=null,kg&&Ag)try{Ag.onBeforeRenderObservable.remove(kg)}catch{}kg=null,Ag=null}var Hg={blush:[0,1],blushBody:[0,1],blushColor:[0,4],sweat:[0,1],sweatShine:[0,1],shame:[0,1],tremble:[0,1],avert:[0,1],glow:[0,1],breathe:[0,1]};function Ug(e,t,n){let r=Number(t);if(!Number.isFinite(r))return n;let i=Hg[e];return i?Math.max(i[0],Math.min(i[1],r)):r}function Wg(e,t={}){let n={...Dg};for(let e of Object.keys(Hg))t[e]!==void 0&&(n[e]=Ug(e,t[e],n[e]));if(Dg=n,Eg=!0,!G.current)return L.info(`blush-sweat: no model yet, will auto-apply on next load`),{ok:!1,silent:!0,error:`尚未加载模型，加载后自动生效`};let r=G.current.mesh;if(Og.length===0){Og=Rg(r);for(let e of Og)e.mat.__blushOriginal=!0;L.info(`blush-sweat: 命中皮肤材质 ${Og.length} 个: `+Og.map(e=>`"${e.mat.name}"`).slice(0,12).join(` `))}if(Og.length===0)return Eg=!1,{ok:!1,error:`没找到皮肤材质（可能是纯色/无标准材质的模型）`};try{zg()}catch(e){return L.warn(`blush-sweat: apply failed: `+e.message),{ok:!1,error:`应用失败：`+e.message}}return{ok:!0}}function Gg(){Eg=!1,Vg(),Dg={...wg}}function Kg(e){Vg(),Eg&&Wg(e,{})}function qg(){return{...Dg,on:Eg}}var Jg=new kf,Yg=!1,Xg=`none`,Zg=1;function Qg(e){return/^https?:\/\//.test(e)?e:Mu.mode===`android`?Mu.url(e):e.replace(/^\//,``)}function $(e,t){try{let n=window.AndroidBridge;n&&n.pushEvent(e,JSON.stringify(t??null))}catch{}}function $g(e){let t=e.camera,n=async()=>{let t;if(Yg){let e=G.models.find(e=>e.id===G.currentModelId),n=new Date;t=(e?e.name+` · `:``)+`${n.getFullYear()}/${n.getMonth()+1}/${n.getDate()}`}await Of(e,t)},r=()=>{try{let e=G.listModelSummaries().find(e=>e.current);$(`modelsChanged`,{currentId:e?.id??-1,currentName:e?.name??null})}catch{}},i={version(){return JSON.stringify({app:`MMD Studio`,web:`1.0.0`,babylon:le.Version,physics:G.hasPhysics,physicsEffective:G.physicsEffective})},async loadModel(t){try{let n=await G.loadModel(Qg(t));return $(`modelLoaded`,n),r(),e.mirrorTexture&&e.mirrorTexture.renderList&&e.mirrorTexture.renderList.length&&mn(e,!0,pn(e)),xg(e.scene),Kg(e.scene),Yp(e),Cf(e),Ze(e),JSON.stringify({ok:!0,...n})}catch(e){let t=e instanceof Error?e.stack||e.message:String(e);return L.error(`loadModel: `+t),$(`loadError`,{stage:`model`,message:t.slice(0,500)}),JSON.stringify({ok:!1,error:String(e).slice(0,300)})}},removeModel(t){let n=G.removeModel(t);return n?($(`modelRemoved`,{id:t}),r(),Wm(),Xm(),Nh(),xg(e.scene),Kg(e.scene)):$(`modelRemoveFailed`,{id:t}),{ok:n}},selectModel(t){G.selectModel(t),r(),Wm(),Xm(),Nh(),xg(e.scene),Kg(e.scene)},listModels(){return JSON.stringify(G.listModelSummaries())},setModelPosId(e,t,n){G.setModelPosById(e,t,n)},getModelPosId(e){return JSON.stringify(G.getModelPosById(e)??null)},setModelVisibleId(e,t){G.setModelVisibleById(e,t)},groundModelId(e){G.groundModelById(e)},resetModelPosId(e){G.resetModelPosById(e)},setBodyUvDecalOn(t){let n=bg(e.scene,!!t);return!n.ok&&!n.silent&&$(`bodyUvDecalError`,{message:n.error??`贴花贴附失败`}),n},setBodyUvDecalOff(){return yg(),{ok:!0}},setBodyUvDecalAssetOn(t,n){let r=gg(e.scene,t,!!n);return!r.ok&&!r.silent&&$(`bodyUvDecalError`,{message:r.error??`贴花贴附失败`}),r},setBodyUvDecalAssetAlpha(t,n){return _g(e.scene,t,n)},setBodyUvDecalAllAlpha(t){return vg(e.scene,t)},getBodyUvDecalParams(){return JSON.stringify(Sg())},getBodyUvDecalCatalog(){return Cg()},listDecalSlots(){return JSON.stringify(Rm(Lm(e.scene)))},listDecalMorphs(){return JSON.stringify(zm())},setDecalSlotTexture(t,n,r){return Hm(e.scene,t,n,r)},resetDecalSlot(e){return Um(e)},setDecalSlotVisible(t,n){return qm(t,!!n,e.scene)},isDecalSlotRevealed(e){return Jm(e)},revealedDecalSlots(){return JSON.stringify(Ym())},resetDecalSlotVisibility(){return Xm(),{ok:!0}},setClothesVisible(e){return kh(!!e)},toggleClothes(){return Ah()},getClothesVisible(){return jh()},listClothMaterials(){return JSON.stringify(Mh())},listAllMaterials(){return JSON.stringify(ch())},materialsByCategory(){return JSON.stringify({groups:dh(),hidden:Sh(),order:Qm,labels:Zm})},toggleMatCategory(e){let t=Th(e);return{ok:!0,hidden:t.hidden,count:t.count}},setMatCategoryHidden(e,t){return{ok:!0,count:t?Ch(e):wh(e)}},isMatCategoryHidden(e){return xh(e)},setAllMaterialsHidden(e){return Eh(!!e)},categorizeMaterial(e){return ah(e)},setMaterialVisible(e,t){return{ok:gh(e,!!t)}},isMaterialHidden(e){return mh(e)},hiddenMaterialNames(){return JSON.stringify(hh())},setBlushSweatOn(t){if(!t)return Gg(),{ok:!0};let n=Wg(e.scene,{});return!n.ok&&!n.silent&&$(`blushSweatError`,{message:n.error??`脸红/汗湿应用失败`}),n},setBlushSweatParam(t,n){let r={};r[t]=n;let i=Wg(e.scene,r);return!i.ok&&!i.silent&&$(`blushSweatError`,{message:i.error??`脸红/汗湿参数应用失败`}),i},getBlushSweatParams(){return JSON.stringify(qg())},listDecalSlotInfo(){return JSON.stringify(Rm(Lm(e.scene)))},resetAllDecalSlots(){return Wm(),{ok:!0}},async loadMotion(e){try{let t=JSON.parse(e),n=await G.loadMotion(t.map(Qg));return $(`motionLoaded`,{name:n,camera:!1}),G._autoPlay&&$(`playState`,{playing:!0}),JSON.stringify({ok:!0,name:n})}catch(e){return $(`loadError`,{stage:`motion`,message:String(e).slice(0,500)}),JSON.stringify({ok:!1,error:String(e).slice(0,300)})}},async loadCameraMotion(e){try{let t=JSON.parse(e);return await G.loadCameraMotion(t.map(Qg)),$(`motionLoaded`,{name:t.join(`,`),camera:!0}),JSON.stringify({ok:!0})}catch(e){return $(`loadError`,{stage:`camera`,message:String(e).slice(0,500)}),JSON.stringify({ok:!1,error:String(e).slice(0,300)})}},loadAudio(e){G.setAudio(Qg(e)),$(`audioLoaded`,{path:e})},clearMotion(){try{let e=G.clearMotion();return $(`playState`,{playing:!1}),e}catch(e){return JSON.stringify({ok:!1,error:String(e).slice(0,300)})}},clearCamera(){try{return G.disableCameraMotion(),$(`cameraCleared`,null),JSON.stringify({ok:!0})}catch(e){return JSON.stringify({ok:!1,error:String(e).slice(0,300)})}},play(){G.play(),$(`playState`,{playing:!0})},pause(){G.pause(),$(`playState`,{playing:!1})},stop(){G.stop(),$(`playState`,{playing:!1})},seek(e){G.seek(e)},speed(e){G.setSpeed(e)},physics(e){G.setPhysicsEnabled(e)},ik(e){G.setIkEnabled(e)},physicsReset(){G.physicsReset()},volume(e){G.setVolume(e)},loop(e){return G.setMotionLoop(e)},skinGlow(e){G.setSkinGlow(e)},skinWet(e){G.setSkinWet(e)},skinSweat(e,t){G.setSkinSweat(e,t)},skinSphere(e,t){G.setSkinSphere(e,t)},fluidGlow(e,t){G.setFluidGlow(e,t)},attachAccessory(e,t){return JSON.stringify(G.attachModelToBone(e,t))},setAccessoryAlpha(e){G.setAccessoryAlpha(e)},detachAccessory(){return JSON.stringify(G.detachAccessory())},setFluidParam(e,t){G.setFluidParam(e,t)},setFluidPreset(e){G.setFluidPreset(e)},getFluidParams(){return JSON.stringify(G.getFluidParams())},clothEnable(e){G.clothEnable(e)},clothAnchor(e){G.clothAnchor(e)},clothSet(e,t){G.clothSet(e,t)},clothQuery(){return G.clothState()},clothMaterials(){return JSON.stringify(Kc.map(e=>({id:e.id,label:e.label})))},clothMaterialParams(e){let t=Kc.find(t=>t.id===e);return JSON.stringify(t?t.patch:{})},clothDefaults(){return JSON.stringify(Gc())},clothBodyEnable(e){G.clothBodyEnable(e)},clothBodySet(e,t){G.clothBodySet(e,t)},clothBodyRescan(){return G.clothBodyRescan()},clothBodyQuery(){return G.clothBodyState()},clothBodyMaterials(){return JSON.stringify(Qc.map(e=>({id:e.id,label:e.label})))},clothBodyMaterialParams(e){let t=Qc.find(t=>t.id===e);return JSON.stringify(t?t.patch:{})},clothBodyDefaults(){return JSON.stringify(el())},setFluidForceAll(e){G.setFluidForceAll(e)},setFluidHair(e){G.setFluidHair(e)},setFluidDebug(e){G.setFluidDebug(e)},setOutline(e,t,n){G.setOutline(e,t,n)},setRimLight(t,n,r){ct(e,t,n,r)},setSkinSSS(e){G.setSkinSSS(e)},setEyeHighlight(e,t){G.setEyeHighlight(e,t)},setHairAniso(e,t){G.setHairAniso(e,t)},setClothingAlpha(e){G.setClothingAlpha(e)},setStockingEnhance(e,t,n,r,i){G.setStockingEnhance(e,t,n,r,i||``)},listMaterials(){return G.listMaterials()},getStockingHit(){return G.getStockingHit()},setMaterialColor(e,t,n,r){G.setMaterialColor(e,t,n,r)},setNormalStrength(e){G.setNormalStrength(e)},setEmissiveIntensity(e){G.setEmissiveIntensity(e)},setSkinLook(e,t,n){return G.switchLookPreset(e,t,n)},setSkinLookApplyAll(e){return G.switchLookPreset(G.getLookPreset(),e,1)},getSkinLook(){return G.getLookPreset()},setFigureShade(e,t,n){let r=!e||e===`off`,i=Number.isFinite(n)?Math.max(0,Math.min(1.5,n)):1;return r?(cu(),Cu(!1),G.switchFigurePreset(`off`,!1,1)):G.switchFigurePreset(e,t,i)},setFigureApplyAll(e){let t=G.getFigurePreset();return t===`off`?(Cu(!1),!0):G.switchFigurePreset(t,e,Su())},setFigureParam(e,t){return su(e,t),G.refreshFigureShading(),!0},setFigureParamBatch(e){try{let t=JSON.parse(e);for(let e of Object.keys(t))su(e,t[e]);G.refreshFigureShading()}catch(e){L.warn(`setFigureParamBatch: `+e)}return!0},clearFigureParams(){return cu(),G.refreshFigureShading(),!0},getFigureShade(){return G.getFigurePreset()},getFigureDefaults(e){return JSON.stringify(Du(e)??{})},listFigurePresets(){return JSON.stringify(Eu())},setSaturation(t){tn(e,t)},setHueShift(t){nn(e,t)},setVignette(t,n){rn(e,t,n)},setChromaticAberration(t,n){an(e,t,n)},setSharpen(t,n){on(e,t,n)},setGrain(t,n){sn(e,t,n)},setSSAO(t,n){cn(e,t,n)},setShadowQuality(t){ln(e,t)},setBloomFine(t,n){un(e,t,n)},setToneMappingStyle(t){dn(e,t)},setGroundMirror(t){mn(e,t,pn(e))},setSSR(t,n){hn(e,t,n===`high`?`high`:n===`low`?`low`:`mid`)},setAgX(t,n){Cp(e,t,n)},setCDL(t,n,r,i,a){wp(e,t,n,r,i,a)},setCascadedShadows(t,n){Ep(e,t,n)},setDissolve(t,n,r){Pp(e,t,n,r)},setDissolveParam(t,n){Ip(e,t,n)},setSpotGobo(t,n,r,i){Vp(e,t,n,r,i)},setSpotGoboParam(t,n){Hp(e,t,n)},setHeadFollow(t){qp(e,t)},setStylizedPreset(t){return Jp(e,t)},setLookPreset(t){Dt(e,t)},setWhiteBalance(t,n){Ot(e,t,n)},setColorGrading(t,n,r,i){At(e,t===`shadows`?`shadows`:t===`highlights`?`highlights`:`midtones`,n,r,i)},setColorLUT(t){Rt(e,t)},setColorSplit(t){zt(e,t)},setModelScale(e){G.setModelScale(e)},setModelHeading(e){G.setModelHeading(e)},setModelPos(e,t){G.setModelPos(e,t)},groundModel(){G.groundModel()},setModelMirror(e){G.setModelMirror(e)},faceCamera(){G.faceCamera()},expressionPreset(e){let t=G.expressionPreset(e);return JSON.stringify({ok:t>0,matched:t})},setModelStage(e){G.setModelStage(e)},resetAllTransforms(){G.resetAllTransforms()},modelMinY(){return G.modelMinY()},setBlendWeight(e){G.setBlendWeight(e)},async blendMotion(e,t){try{let n=await G.blendMotion(e,t);return n&&$(`motionLoaded`,{name:n,camera:!1}),JSON.stringify({ok:!!n,name:n})}catch(e){return JSON.stringify({ok:!1,error:String(e).slice(0,200)})}},setMotionFade(e){G.setMotionFade(e)},setBoneRotation(e,t,n,r){G.setBoneRotation(e,t,n,r)},setPhysicsWeight(e,t){G.setPhysicsWeight(e,t)},setSkirtStability(e){G.setSkirtStability(e)},setIKVisual(e){return G.setIKVisual(e),JSON.stringify({ok:!0,on:G.getIKVisual()})},getIKVisual(){return JSON.stringify({on:G.getIKVisual()})},setMotionMirror(e){G.setMotionMirror(e)},jumpToKeyframe(e){G.jumpToKeyframe(e)},setMotionReverse(e){G.setMotionReverse(e)},async loadSplat(t){try{let n=await Qp(e,Qg(t));return $(`splatLoaded`,{name:n}),JSON.stringify({ok:!0,name:n})}catch(e){return L.warn(`loadSplat: `+e),$(`loadError`,{stage:`splat`,message:String(e).slice(0,500)}),JSON.stringify({ok:!1,error:String(e).slice(0,300)})}},clearSplat(){return $p(),{ok:!0}},setSplatPose(e,t,n){em(e,t,n)},setSplatScale(e){tm(e)},setSplatFlipY(e){nm(e)},resetSplatPose(){rm()},async loadStage(t){try{let n=await lm(e,Qg(t));return $(`stageLoaded`,n),Ze(e),JSON.stringify({ok:!0,...n})}catch(e){return L.warn(`loadStage: `+e),$(`loadError`,{stage:`stage`,message:String(e).slice(0,500)}),JSON.stringify({ok:!1,error:String(e).slice(0,300)})}},clearStage(){return _m(),Ze(e),{ok:!0}},setStagePose(e,t,n){mm(e,t,n)},setStageScale(e){hm(e)},resetStagePose(){gm()},setStageBrightness(t){dm(e,Number(t))},async setBeatSync(t,n){if(n!==void 0&&Uc(n),!t)return Vc(),JSON.stringify({ok:!0,on:!1});let r=await Bc(e,()=>G.audioPlayer.currentTime,G.audioPlayer.source||``);return r?($(`beatInfo`,{bpm:r.tempo}),JSON.stringify({ok:!0,on:!0,bpm:r.tempo})):JSON.stringify({ok:!0,on:!0,bpm:0,note:`no audio or analyze failed`})},setBeatStrength(e){Uc(e)},applyFilterPreset(t){Sm(e,t)},applyLightPreset(t){wm(e,t)},startCameraPath(t,n){Yt(e,t,n)},setDOF(t,n,r){ut(e,t,n,r)},setMotionBlur(t,n){ft(e,t,n)},setVolumetricLight(t,n){ht(e,t,n)},setEnvironmentMap(t){yt(e,t)},setDepthOfField(t,n,r,i){bt(e,t,n,r,i)},setLensFlare(t,n){St(e,t,n)},setFXAA(t){Ct(e,t)},setConvolution(t,n){Et(e,t,n)},setLUT(t){Dt(e,{warm:`warm`,cool:`cool`,vintage:`vintage`,film:`cinema`,none:`neutral`,neutral:`neutral`}[t]||`neutral`)},addPointLight(t,n,r,i,a,o,s){Bt(e,t,n,r,i,a,o,s)},clearExtraLights(){Vt(e)},setGroundReflection(t){Ht(e,t)},async exportModel(){let t=G.current;if(!t)return JSON.stringify({ok:!1,error:`no model loaded`});try{let{GLTF2Export:n}=await o(async()=>{let{GLTF2Export:e}=await import(`./babylon-OsZUAeS7.js`).then(e=>e.t);return{GLTF2Export:e}},__vite__mapDeps([0,1]),import.meta.url),r=t.mesh,i=new Set([t.mesh]),a=e=>{let t=e.getChildMeshes?.()??[];for(let e of t)e._isFluidShell||e._isBodyUvDecalShell||(i.add(e),a(e))};a(t.mesh);let s=(await n.GLBAsync(e.scene,`mmd-export`,{shouldExportNode:e=>i.has(e),exportUnusedUVs:!0,shouldExportAnimation:()=>!0,removeNoopRootNodes:!1})).files[`mmd-export.glb`];if(!s||typeof s==`string`)throw Error(`glb blob missing`);let c=new Uint8Array(await s.arrayBuffer());return await Tf(`mmd-export-${Date.now()}.glb`,c,`model/gltf-binary`),$(`modelExported`,{ok:!0,format:`glb`,bytes:c.length}),L.info(`Model exported as GLB: ${c.length} bytes (${r.name})`),JSON.stringify({ok:!0,note:`glb exported`,bytes:c.length})}catch(e){L.warn(`GLB export failed, fallback to JSON metadata: `+e);try{let n={exportedAt:Date.now(),model:t?{name:t.mesh.name}:null,models:G.models,glbError:String(e).slice(0,120)};return await Tf(`mmd-export-${Date.now()}.json`,JSON.stringify(n,null,2),`application/json`),$(`modelExported`,{ok:!0,format:`json`}),JSON.stringify({ok:!0,note:`metadata exported (glb failed)`})}catch(e){return JSON.stringify({ok:!1,error:String(e).slice(0,200)})}}},async burstScreenshot(e,t){let r=Math.max(1,Math.min(20,Math.round(e)));for(let e=0;e<r;e++){try{await n()}catch{}e<r-1&&await new Promise(e=>setTimeout(e,t))}return $(`burstScreenshotDone`,{count:r}),JSON.stringify({ok:!0,count:r})},savePreset(t){try{let n={fluid:G.getFluidParams(),bg:{exposure:e.scene.imageProcessingConfiguration.exposure,contrast:e.scene.imageProcessingConfiguration.contrast}};return localStorage.setItem(`mmd_preset_`+t,JSON.stringify(n)),JSON.stringify({ok:!0})}catch(e){return JSON.stringify({ok:!1,error:String(e)})}},loadPreset(t){try{let n=localStorage.getItem(`mmd_preset_`+t);if(!n)return JSON.stringify({ok:!1,error:`not found`});let r=JSON.parse(n);if(r.fluid)for(let e of Object.keys(r.fluid))G.setFluidParam(e,r.fluid[e]);return r.bg&&(typeof r.bg.exposure==`number`&&(e.scene.imageProcessingConfiguration.exposure=r.bg.exposure),typeof r.bg.contrast==`number`&&(e.scene.imageProcessingConfiguration.contrast=r.bg.contrast)),JSON.stringify({ok:!0})}catch(e){return JSON.stringify({ok:!1,error:String(e)})}},listPresets(){let e=[];for(let t=0;t<localStorage.length;t++){let n=localStorage.key(t)||``;n.startsWith(`mmd_preset_`)&&e.push(n.slice(11))}return JSON.stringify(e)},setGesture(e){G.setGestureEnabled(e)},setSceneBackground(t){Ge(e,t)},setSpotlightFollow(t){Bf(e,t)},setAmbientParticles(t){Xg=t,Kf(e,t,Zg)},setParticleDensity(t){Zg=Math.max(.1,Math.min(3,t)),Xg!==`none`&&Kf(e,Xg,Zg)},setHandRibbon(t,n,r){return Xu(e,!!t,n,r),JSON.stringify({ok:!0,state:wf()})},setHandSparks(t,n,r){return nd(e,!!t,n,r),JSON.stringify({ok:!0,state:wf()})},setFireworks(t,n){return ud(e,!!t,n),JSON.stringify({ok:!0,state:wf()})},triggerFireworks(t){return ld(e,t??1),JSON.stringify({ok:!0})},setCandleFlames(t,n){return hd(e,!!t,n),JSON.stringify({ok:!0,state:wf()})},setStageLights(t,n,r){return Sd(e,!!t,n,r),JSON.stringify({ok:!0,state:wf()})},setHandThreads(t,n,r){return Md(e,!!t,n,r),JSON.stringify({ok:!0,state:wf()})},setHandBlossoms(t,n){return Rd(e,!!t,n),JSON.stringify({ok:!0,state:wf()})},setLaserEyes(t,n){return $d(e,!!t,n),JSON.stringify({ok:!0,state:wf()})},setAuraRing(t,n,r){return sf(e,!!t,n,r),JSON.stringify({ok:!0,state:wf()})},setSummoningCircle(t,n,r){return _f(e,!!t,n,r),JSON.stringify({ok:!0,state:wf()})},setHolyLight(t,n){return xf(e,!!t,n),JSON.stringify({ok:!0,state:wf()})},disposeAllFx(){return Sf(e),JSON.stringify({ok:!0})},fxState(){return JSON.stringify(wf())},setMonoFilter(t){Lf(e,t)},setInvertFilter(t){jf(e,t)},setRetroFilter(t){Rf(e,t)},setLetterbox(t){Nf(e,t)},setFpsCap(t){let n=Number(t);isFinite(n)||(n=0),n=Math.max(0,Math.round(n));try{localStorage.setItem(`mmd_fps_cap`,String(n))}catch{}Hf(e,n);try{__fpsUiSync(n)}catch{}return JSON.stringify({ok:!0,fpsCap:n})},getFpsCap(){try{let t=localStorage.getItem(`mmd_fps_cap`);return JSON.stringify({fpsCap:t===null||t===``?75:Number(t)})}catch{return JSON.stringify({fpsCap:75})}},async duplicateModel(){return G.duplicateModel()},setModelVisible(e){G.setModelVisible(e)},flipHeading(){G.flipHeading()},faceCloseup(){G.faceCloseup()},setTurntable(e){G.setTurntable(e)},setModelShadow(t){let n=G.current;if(!n)return;let r=n.mesh,i=e.shadows;try{if(t){i.addShadowCaster(r,!1);for(let e of r.getDescendants())e.getTotalVertices?.()&&i.addShadowCaster(e,!1)}else{i.removeShadowCaster(r);for(let e of r.getDescendants())i.removeShadowCaster(e)}}catch(e){L.warn(`setModelShadow: `+e)}},stepFrame(e){G.stepFrame(e)},setAbLoop(e,t){G.setAbLoop(e,t)},clearAbLoop(){G.clearAbLoop()},markAbPoint(e){let t=G.markAbPoint(e===`b`?`b`:`a`);return JSON.stringify(t)},fadeOutStop(e){G.fadeOutStop(e||1500)},toggleMute(){return JSON.stringify({ok:!0,muted:G.toggleMute()})},setWatermark(e){Yg=e},qualityPreset(e){let t={low:[[`msaa`,[0]],[`fxaa`,[!0]],[`dpr`,[.7]],[`setShadowQuality`,[1024]],[`setSSAO`,[!1,.7]],[`bloom`,[!1,.4]]],mid:[[`msaa`,[2]],[`fxaa`,[!1]],[`dpr`,[1]],[`setShadowQuality`,[2048]],[`setSSAO`,[!1,.7]],[`bloom`,[!1,.4]]],high:[[`msaa`,[4]],[`fxaa`,[!0]],[`dpr`,[1]],[`setShadowQuality`,[2048]],[`setSSAO`,[!0,.7]],[`bloom`,[!0,.4]]],ultra:[[`msaa`,[4]],[`fxaa`,[!1]],[`dpr`,[1.4]],[`setShadowQuality`,[4096]],[`setSSAO`,[!0,.9]],[`bloom`,[!0,.55]]],s24:[[`msaa`,[2]],[`fxaa`,[!1]],[`dpr`,[.85]],[`setShadowQuality`,[2048]],[`setSSAO`,[!1,.7]],[`bloom`,[!1,.4]]],s24perf:[[`msaa`,[2]],[`fxaa`,[!1]],[`dpr`,[.75]],[`setShadowQuality`,[2048]],[`setSSAO`,[!1,.7]],[`bloom`,[!1,.4]]]}[e];if(!t)return JSON.stringify({ok:!1,error:`unknown preset`});for(let[e,n]of t)try{s[e]?.(...n)}catch{}return JSON.stringify({ok:!0,preset:e})},resetAllSettings(){let e=[[`msaa`,[4]],[`fxaa`,[!0]],[`dpr`,[.85]],[`bloom`,[!1,.4]],[`exposure`,[1]],[`contrast`,[1]],[`toneMapping`,[!0]],[`fog`,[!1,.2]],[`ground`,[`grid`]],[`sky`,[`day`]],[`light`,[1.3,45]],[`groundShadow`,[!0]],[`skinGlow`,[!1]],[`skinWet`,[0]],[`skinSweat`,[0,60]],[`setSkinSSS`,[0]],[`skinSphere`,[0,0]],[`fluidGlow`,[0,!1]],[`setFluidParam`,[`surfaceFluid`,0]],[`speed`,[1]],[`volume`,[.9]],[`loop`,[!0]],[`physics`,[!0]],[`ik`,[!0]],[`fov`,[46*Math.PI/180]],[`autoRotate`,[!1]],[`setGroundMirror`,[!1]],[`setSSR`,[!1,`mid`]],[`setGroundReflection`,[!1]],[`setMotionBlur`,[!1,.3]],[`setDOF`,[!1,10,.5]],[`setLUT`,[`none`]],[`setVignette`,[!1,.4]],[`setChromaticAberration`,[!1,20]],[`setSharpen`,[!1,.3]],[`setGrain`,[!1,15]],[`setSSAO`,[!1,.7]],[`setMotionFade`,[0]],[`setMotionMirror`,[!1]],[`setMotionReverse`,[!1]],[`setSceneBackground`,[`none`]],[`setSpotlightFollow`,[!1]],[`setAmbientParticles`,[`none`]],[`setParticleDensity`,[1]],[`setMonoFilter`,[!1]],[`setInvertFilter`,[!1]],[`setRetroFilter`,[!1]],[`setLetterbox`,[!1]],[`setFpsCap`,[75]],[`setTurntable`,[!1]],[`setModelVisible`,[!0]],[`setLookPreset`,[`neutral`]],[`setWhiteBalance`,[0,0]],[`setColorGrading`,[`shadows`,0,0,0]],[`setColorGrading`,[`midtones`,0,0,0]],[`setColorGrading`,[`highlights`,0,0,0]],[`setColorLUT`,[`none`]],[`setColorSplit`,[0]],[`setSkinLook`,[`off`,!1,1]],[`setFigureShade`,[`off`,!1,1]],[`clearFigureParams`,[]],[`clothEnable`,[!1]],[`clothBodyEnable`,[!1]]];c.clear();for(let[t,n]of e)try{s[t]?.(...n)}catch{}try{localStorage.removeItem(`mmd_replay`)}catch{}return f(),JSON.stringify({ok:!0,applied:e.length})},async exportSettings(){try{let e={exportedAt:Date.now(),replay:JSON.parse(localStorage.getItem(`mmd_replay`)||`[]`)};return await Tf(`mmd-settings-${Date.now()}.json`,JSON.stringify(e,null,2),`application/json`),$(`settingsExported`,{ok:!0}),JSON.stringify({ok:!0})}catch(e){return JSON.stringify({ok:!1,error:String(e).slice(0,200)})}},async importSettings(e){try{let t=await fetch(Qg(e));if(!t.ok)throw Error(`HTTP `+t.status);let n=JSON.parse(await t.text()),r=Array.isArray(n)?n:n.replay;if(!Array.isArray(r))throw Error(`bad settings file`);let i=0;for(let e of r)try{e&&typeof e.name==`string`&&(s[e.name]?.(...Array.isArray(e.args)?e.args:[]),i++)}catch{}return $(`settingsImported`,{applied:i}),JSON.stringify({ok:!0,applied:i})}catch(e){return JSON.stringify({ok:!1,error:String(e).slice(0,200)})}},ground(t){Je(e,t)},sky(t){qe(e,t,document.body)},light(t,n){e.dirLight.intensity=t,e.hemiLight.intensity=Math.min(1,.7*Math.max(0,t)/1.2);let r=n*Math.PI/180;e.dirLight.direction=new I(-Math.sin(r),-1,Math.cos(r)).normalize()},groundShadow(t){e.ground.receiveShadows=t},setGroundSize(t){return Ye(e,Number(t)),JSON.stringify({ok:!0,size:Xe(e)})},getGroundSize(){return JSON.stringify({size:Xe(e)})},shadow(t){let n=e.shadows.getShadowMap();if(n){if(!t&&n.renderList)n.renderList.length&&(e._shadowList=n.renderList.slice()),n.renderList=[];else if(t){let t=e._shadowList;t&&(n.renderList=t)}}},msaa(t){e.pipeline.samples=t},fxaa(t){e.pipeline.fxaaEnabled=t},dpr(t){Qe(e,t)},bloom(t,n){e.pipeline.bloomEnabled=t,e.pipeline.bloomWeight=n},exposure(t){e.scene.imageProcessingConfiguration.exposure=t},contrast(t){e.scene.imageProcessingConfiguration.contrast=t},toneMapping(t){e.scene.imageProcessingConfiguration.toneMappingEnabled=t},fog(t,n){$e(e,t,n)},wireframe(t){et(e,t)},axes(t){e.axes.xAxis.setEnabled(t),e.axes.yAxis.setEnabled(t),e.axes.zAxis.setEnabled(t)},gizmo(t){let n=e.gizmo;n.positionGizmoEnabled=t===`move`,n.rotationGizmoEnabled=t===`rotate`,n.scaleGizmoEnabled=t===`scale`;let r=G.current;r&&t!==`off`?n.attachToMesh(r.mesh):n.attachToMesh(null)},resetTransform(){let e=G.current;e&&(e.mesh.position.set(0,0,0),e.mesh.rotation.set(0,0,0),e.mesh.scaling.setAll(1))},morphNames(){return JSON.stringify(G.morphNames())},morph(e,t){G.setMorphWeight(e,t)},resetMorphs(){G.resetMorphs()},camPreset(t){let{height:n,center:r}=G.modelBounds();nt(e,t,n,r)},resetCamera(){G.disableCameraMotion();let{height:t,center:n}=G.modelBounds();nt(e,`full`,t,n)},fov(e){t.fov=e},autoRotate(e){t.useAutoRotationBehavior=e},panLimit(e){t.upperBetaLimit=e?Math.PI/2-.02:Math.PI},focusTarget(t,n){let r=e.scene.pick(t,n);if(r?.pickedPoint){let{height:t}=G.modelBounds();tt(e,{target:r.pickedPoint,radius:Math.max(3,t*.6)},450)}},async screenshot(){try{return await n(),$(`screenshotSaved`,null),JSON.stringify({ok:!0})}catch(e){return $(`loadError`,{stage:`screenshot`,message:String(e).slice(0,300)}),JSON.stringify({ok:!1})}},async delayedShot(e){let t=Math.max(1,Math.min(30,Math.round(e||3)));await new Promise(e=>setTimeout(e,t*1e3));try{return await n(),$(`screenshotSaved`,null),JSON.stringify({ok:!0,delayed:t})}catch(e){return JSON.stringify({ok:!1,error:String(e).slice(0,200)})}},recordStart(){try{return Jg.start(e),$(`recordState`,{recording:!0}),JSON.stringify({ok:!0})}catch(e){return JSON.stringify({ok:!1,error:String(e)})}},async recordStop(){try{return await Jg.stop(),JSON.stringify({ok:!0})}catch(e){return JSON.stringify({ok:!1,error:String(e)})}finally{$(`recordState`,{recording:!1})}},perf(){let t=e.scene,n=G.current,r=n?n.mesh.skeleton?.bones?.length??0:0;return JSON.stringify({fps:Math.round(e.engine.getFps()),activeMeshes:t.getActiveMeshes().length,triangles:Math.round(t.getActiveIndices()/3),totalVertices:t.getTotalVertices(),bones:r})},state(){return JSON.stringify({models:G.models.map(e=>({id:e.id,name:e.name})),currentModelId:G.currentModelId,motion:G.motionName,duration:G.motionDurationSec,time:G.currentTimeSec(),cameraMotion:G.cameraMotionApplied,recording:Jg.recording})},appendLog(e){try{return L.info(`[Java] `+String(e)),JSON.stringify({ok:!0})}catch(e){return JSON.stringify({ok:!1,error:String(e)})}},cameraPathKeyframes(){return String(Jt())},deletePreset(e){try{return localStorage.removeItem(`mmd_preset_`+e),JSON.stringify({ok:!0})}catch(e){return JSON.stringify({ok:!1,error:String(e)})}},recordCameraPath(t){let n=qt(e,t===void 0?void 0:!!t);return JSON.stringify({ok:!0,recording:n})},
setBgImage(e){try{window.__MMDplus&&window.__MMDplus.setBgImage(e)}catch(e){L.warn(`setBgImage: `+e)}},
setBgVideo(e){try{window.__MMDplus&&window.__MMDplus.setBgVideo(e)}catch(e){L.warn(`setBgVideo: `+e)}},
setBgOpacity(e){try{window.__MMDplus&&window.__MMDplus.setBgOpacity(e)}catch(e){L.warn(`setBgOpacity: `+e)}},
clearBg(){try{window.__MMDplus&&window.__MMDplus.clearBg()}catch(e){L.warn(`clearBg: `+e)}},
setLyrics(e){try{window.__MMDplus&&window.__MMDplus.setLyrics(e)}catch(e){L.warn(`setLyrics: `+e)}},
setLyricsStyle(e){try{window.__MMDplus&&window.__MMDplus.setLyricsStyle(e)}catch(e){L.warn(`setLyricsStyle: `+e)}},
clearLyrics(){try{window.__MMDplus&&window.__MMDplus.clearLyrics()}catch(e){L.warn(`clearLyrics: `+e)}},
setLyricsProgress(e){try{window.__MMDplus&&window.__MMDplus.setLyricsProgress(e)}catch(e){L.warn(`setLyricsProgress: `+e)}},
setLyricsMode(e){try{window.__MMDplus&&window.__MMDplus.setLyricsMode(e)}catch(e){L.warn(`setLyricsMode: `+e)}},
setMirrorQuality(e){try{window.__MMDplusMirror&&window.__MMDplusMirror.setMirrorQuality(e)}catch(e){L.warn(`setMirrorQuality: `+e)}},
setGroundMirrorLevel(e){try{window.__MMDplusMirror&&window.__MMDplusMirror.setGroundMirrorLevel(e)}catch(e){L.warn(`setGroundMirrorLevel: `+e)}},
crazyMirror(){try{window.__MMDplusMirror&&window.__MMDplusMirror.crazyMirror()}catch(e){L.warn(`crazyMirror: `+e)}},
},a=`msaa.fxaa.dpr.bloom.exposure.contrast.toneMapping.fog.wireframe.ground.sky.light.groundShadow.setGroundSize.setHandRibbon.setHandSparks.setFireworks.setCandleFlames.setStageLights.setHandThreads.setHandBlossoms.setLaserEyes.setAuraRing.setSummoningCircle.setHolyLight.setStageBrightness.clothEnable.clothAnchor.clothSet.clothBodyEnable.clothBodySet.speed.volume.loop.physics.ik.setIKVisual.setMotionFade.setMotionMirror.setMotionReverse.setBeatStrength.applyFilterPreset.applyLightPreset.setBodyUvDecalAssetOn.setBodyUvDecalAllAlpha.setDecalSlotTexture.setClothesVisible.setMatCategoryHidden.setMaterialVisible.setDecalSlotVisible.setBlushSweatOn.setBlushSweatParam.setBgOpacity.clearBg.setLyrics.setLyricsStyle.clearLyrics.setLyricsProgress.setLyricsMode.setMirrorQuality.setGroundMirrorLevel.crazyMirror.fov.autoRotate.panLimit.setGroundMirror.setSSR.setGroundReflection.setMotionBlur.setDOF.setLUT.setSaturation.setHueShift.setVignette.setChromaticAberration.setSharpen.setGrain.setSSAO.setShadowQuality.setBloomFine.setToneMappingStyle.setVolumetricLight.setEnvironmentMap.setDepthOfField.setLensFlare.setFXAA.setConvolution.setLookPreset.setWhiteBalance.setColorGrading.setColorLUT.setColorSplit.setAgX.setCDL.setCascadedShadows.setDissolve.setSpotGobo.setHeadFollow.setStylizedPreset.setSceneBackground.setSpotlightFollow.setAmbientParticles.setParticleDensity.setMonoFilter.setInvertFilter.setRetroFilter.setLetterbox.setFpsCap.setWatermark`.split(`.`),s=i,c=new Map,l=null,u=!1,d=(e,t)=>e===`setFluidParam`||e===`clothSet`||e===`clothBodySet`?e+`:`+String(t[0]):e,f=()=>{l&&clearTimeout(l),l=setTimeout(()=>{l=null;try{localStorage.setItem(`mmd_replay`,JSON.stringify([...c.values()]))}catch{}},300)};for(let e of a){let t=s[e];typeof t==`function`&&(s[e]=(...n)=>(u||(c.set(d(e,n),{name:e,args:n}),f()),t(...n)))}try{if(!localStorage.getItem(`mmd_profile`)){u=!0;try{s.qualityPreset(`s24`)}finally{u=!1}localStorage.setItem(`mmd_profile`,`s24`),L.info(`S24 balanced profile applied (first run)`)}}catch{}try{let e=JSON.parse(localStorage.getItem(`mmd_replay`)||`[]`);if(Array.isArray(e)&&e.length){u=!0;let t=new Set([`setFluidForceAll`,`setFluidHair`,...new Set([`skinWet`,`skinSweat`,`setSkinSSS`,`skinGlow`,`skinSphere`,`fluidGlow`,`setSkinLook`,`setFigureParam`,`setFigureShade`,`setFluidParam`,`setFluidDebug`]),`setBellyRulerOn`,`setBellyRulerParam`,`setBodyStickerVisible`,`setBodyStickerParam`]);L.info(`Replaying `+e.length+` persisted settings…`);let n=0;for(let r of e)if(!t.has(r.name))try{s[r.name]?.(...Array.isArray(r.args)?r.args:[]),n++}catch{}u=!1,L.info(`Replayed `+n+`/`+e.length+` persisted settings`)}}catch{}for(let k in i)if(typeof i[k]===`function`){let f=i[k];i[k]=function(...a){window.__mmdDirty=!0;return f.apply(this,a)}}window.MMDAPI=i,window.__MMD={state:e,api:i,resolvePath:Qg,kit:e,scene:e.scene,pipeline:e.pipeline,shadows:e.shadows,engine:e.engine,camera:e.camera,dirLight:e.dirLight,hemiLight:e.hemiLight,models:G},window.__mmdReady=!0,$(`onReady`,{physics:G.hasPhysics})}var e_=new I(0,-98,0);async function t_(e){{let t=await n_(e);if(t.available)return t;L.warn(`Ammo 初始化失败，回退 Havok`)}return r_(e)}async function n_(e){try{let{MmdAmmoJSPlugin:t}=await o(async()=>{let{MmdAmmoJSPlugin:e}=await import(`./mmd-qR8NzYir.js`).then(e=>e.o);return{MmdAmmoJSPlugin:e}},__vite__mapDeps([2,1,0]),import.meta.url),n=await o(()=>import(`./mmd-qR8NzYir.js`).then(e=>e.t),__vite__mapDeps([2,1,0]),import.meta.url),r=new t(!0,await(n.default??n)(),null);e.enablePhysics(e_,r);try{let e=r;e.setFixedTimeStep?.(1/120),e.setMaxSteps?.(10),L.info(`Ammo fixed timestep → 1/120, maxSteps=10`)}catch(e){L.warn(`Ammo setFixedTimeStep failed: `+e)}return L.info(`MmdAmmoJSPlugin (Bullet) ready — gravity (0,-98,0), MMD native spring joints`),{available:!0,backend:`ammo`,havokPlugin:null}}catch(e){return L.error(`Ammo init failed: `+e),{available:!1,backend:`ammo`,havokPlugin:null}}}async function r_(e){try{let{HavokPlugin:t}=await o(async()=>{let{HavokPlugin:e}=await import(`./babylon-OsZUAeS7.js`).then(e=>e.o);return{HavokPlugin:e}},__vite__mapDeps([0,1]),import.meta.url),{default:n}=await o(async()=>{let{default:e}=await import(`./babylon-OsZUAeS7.js`).then(e=>e.n);return{default:e}},__vite__mapDeps([0,1]),import.meta.url),r=(await o(async()=>{let{default:e}=await import(`./babylon-OsZUAeS7.js`).then(e=>e.r);return{default:e}},__vite__mapDeps([0,1]),import.meta.url)).default,i=new t(!0,await n({locateFile:()=>r}));return e.enablePhysics(e_,i),L.info(`Havok physics engine ready — gravity (0,-98,0), substep 1/180, max 6/frame`),{available:!0,backend:`havok`,havokPlugin:i}}catch(e){return L.error(`Havok init failed: `+e),{available:!1,backend:`havok`,havokPlugin:null}}}function i_(e,t){try{window.AndroidBridge?.pushEvent(e,JSON.stringify(t??null))}catch{}}async function a_(){let e=document.getElementById(`render-canvas`),t=window.AndroidBridge??null;L.setBridge(t),L.installGlobalHooks(),L.info(`Boot: bridge=${t?`android`:`browser`}`),L.onChange(()=>{}),await Mu.init(t);let n=Me(e),r=await t_(n.scene);r.havokPlugin&&G.attachHavok(r.havokPlugin),G.init(n,r.available),$g(n),function(){try{__installPlusUi()}catch(e){L.warn(`Plus UI init failed: `+e)}}(),L.info(`MMD Studio booted (MMDAPI exposed)`)}a_().catch(e=>{let t=e instanceof Error?e.stack||e.message:String(e);L.error(`BOOT FATAL: `+t),i_(`onFatal`,{message:t.slice(0,800)})});
/* ---- MMD Studio+ Background & Lyrics Runtime ---- */
(function () {
  'use strict';

  var bgWrap = document.createElement('div');
  bgWrap.id = 'mmd-bg-wrap';
  bgWrap.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;';
  bgWrap.dataset.z = '0';
  document.body.appendChild(bgWrap);

  var lyricsWrap = document.createElement('div');
  lyricsWrap.id = 'mmd-lyrics-wrap';
  lyricsWrap.style.cssText = 'position:fixed;inset:0;z-index:2147483001;pointer-events:none;display:flex;align-items:center;justify-content:center;flex-direction:column;';
  document.body.appendChild(lyricsWrap);

  var bgImg = null, bgVid = null, bgMode = 'none', bgOpacity = 1;
  var lyricsText = '', lyricsMode = 'karaoke', lyricsProgress = 0;

  function setBgMode(mode) {
    bgMode = (mode === 'image' || mode === 'video') ? mode : 'none';
    updateBg();
    syncCanvasAlpha();
  }

  function syncCanvasAlpha() {
    try {
      var mmd = window.__MMD;
      if (!mmd || !mmd.scene) return;
      var scene = mmd.scene;
      if (bgMode === 'image' || bgMode === 'video') {
        scene.clearColor = new F(0, 0, 0, 0);
        document.body.style.background = 'transparent';
      } else {
        scene.clearColor = new F(.04, .05, .09, 1);
        document.body.style.background = '#0a0c14';
      }
    } catch (e) {
      console.warn('[Plus] syncCanvasAlpha failed:', e);
    }
  }

  function setBgImage(dataUrl) {
    bgMode = 'image';
    if (bgImg) { bgImg.src = dataUrl; }
    else {
      bgImg = document.createElement('img');
      bgImg.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
      bgImg.src = dataUrl;
      bgWrap.appendChild(bgImg);
    }
    if (bgVid) { bgVid.pause(); bgVid.style.display = 'none'; }
    if (bgImg) bgImg.style.display = 'block';
    updateBg();
    syncCanvasAlpha();
  }

  function setBgVideo(dataUrl) {
    bgMode = 'video';
    if (bgVid) { bgVid.src = dataUrl; bgVid.load(); }
    else {
      bgVid = document.createElement('video');
      bgVid.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
      bgVid.autoplay = true;
      bgVid.loop = true;
      bgVid.muted = true;
      bgVid.playsInline = true;
      bgVid.src = dataUrl;
      bgWrap.appendChild(bgVid);
    }
    if (bgImg) bgImg.style.display = 'none';
    if (bgVid) { bgVid.style.display = 'block'; bgVid.play().catch(function(){}); }
    updateBg();
    syncCanvasAlpha();
  }

  function setBgOpacity(v) {
    bgOpacity = Math.max(0, Math.min(1, Number(v) || 0));
    updateBg();
  }

  function clearBg() {
    bgMode = 'none';
    if (bgImg) bgImg.style.display = 'none';
    if (bgVid) { bgVid.pause(); bgVid.style.display = 'none'; }
    updateBg();
    syncCanvasAlpha();
  }

  function updateBg() {
    if (!bgWrap) return;
    if (bgMode === 'none') bgWrap.style.display = 'none';
    else { bgWrap.style.display = 'block'; bgWrap.style.opacity = String(bgOpacity); }
  }

  function setLyrics(text) {
    lyricsText = text || '';
    renderLyrics();
  }

  function setLyricsStyle(style) {
    setLyricsMode(style);
  }

  function setLyricsMode(mode) {
    lyricsMode = (mode === 'scroll' || mode === 'static') ? mode : 'karaoke';
    renderLyrics();
  }

  function setLyricsProgress(v) {
    lyricsProgress = Math.max(0, Math.min(1, Number(v) || 0));
    renderLyrics();
  }

  function clearLyrics() {
    lyricsText = '';
    renderLyrics();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderLyrics() {
    if (!lyricsWrap) return;
    if (!lyricsText) { lyricsWrap.innerHTML = ''; return; }
    var lines = lyricsText.split('\n').filter(function (l) { return l.trim(); });
    if (!lines.length) { lyricsWrap.innerHTML = ''; return; }

    var html = '';
    var hi = Math.floor(lyricsProgress * (lines.length - 1));
    lines.forEach(function (line, i) {
      var cls = 'mmd-lyric-line';
      if (lyricsMode === 'karaoke' && i === hi) cls += ' mmd-lyric-active';
      if (lyricsMode === 'scroll') cls += ' mmd-lyric-scroll';
      var op = (lyricsMode === 'karaoke' && i !== hi) ? '0.4' : '1';
      html += '<div class="' + cls + '" style="opacity:' + op + '">' + escapeHtml(line) + '</div>';
    });
    lyricsWrap.innerHTML = html;
  }

  window.__MMDplus = {
    setBgMode: setBgMode,
    setBgImage: setBgImage,
    setBgVideo: setBgVideo,
    setBgOpacity: setBgOpacity,
    clearBg: clearBg,
    setLyrics: setLyrics,
    setLyricsStyle: setLyricsStyle,
    setLyricsMode: setLyricsMode,
    setLyricsProgress: setLyricsProgress,
    clearLyrics: clearLyrics
  };

  var style = document.createElement('style');
  style.textContent = [
    '#mmd-lyrics-wrap{font:700 22px/1.5 system-ui,sans-serif;}',
    '.mmd-lyric-line{color:#fff;text-shadow:0 2px 8px #000,0 0 4px #4a90d9;white-space:pre-wrap;text-align:center;padding:4px 16px;border-radius:8px;background:rgba(0,0,0,0.3);margin:4px;transition:opacity .2s, transform .2s;max-width:92vw;}',
    '.mmd-lyric-active{color:#ffd166;text-shadow:0 2px 12px #ffd166,0 0 8px #ff8c00;transform:scale(1.05);background:rgba(255,209,102,0.2);}',
    '.mmd-lyric-scroll{animation:mmd-lyric-scroll 20s linear infinite;}',
    '@keyframes mmd-lyric-scroll{0%{transform:translateY(100vh);}100%{transform:translateY(-100vh);}}'
  ].join('');
  document.head.appendChild(style);
})();

/* ---- MMD Studio+ Mirror & Reflection Runtime ---- */
(function () {
  'use strict';

  // Mirror texture reference
  var mirrorTexture = null;
  var ssrQuality = 'mid';

  function setMirrorQuality(quality) {
    try {
      var mmd = window.__MMD;
      if (!mmd || !mmd.scene || !mmd.mirrorTexture) {
        console.log('[Mirror] Mirror not active, quality cannot be applied');
        return;
      }

      mirrorTexture = mmd.mirrorTexture;

      var res = quality === 'low' ? 256 : quality === 'high' ? 1024 : 512;
      var blurKernel = quality === 'low' ? 8 : quality === 'high' ? 32 : 16;
      var level = quality === 'low' ? 0.5 : quality === 'high' ? 0.9 : 0.85;

      if (mirrorTexture && mirrorTexture.renderList && mirrorTexture.renderList.length > 0) {
        var oldRenderList = mirrorTexture.renderList.slice();
        mirrorTexture.dispose();

        var newMirror = new _(`groundMirror`, {width: res, height: res}, mmd.scene, true);
        newMirror.mirrorPlane = new d(0, -1, 0, 0);
        newMirror.adaptiveBlurKernel = blurKernel;
        newMirror.level = level;
        newMirror.renderList = oldRenderList;

        mmd.mirrorTexture = newMirror;

        var ground = mmd.scene.getMeshByName('ground');
        if (ground && ground.material) {
          ground.material.reflectionTexture = newMirror;
        }

        console.log('[Mirror] Quality set to ' + quality + ' (' + res + 'px, blur=' + blurKernel + ')');
      }
    } catch (e) {
      console.warn('[Mirror] setMirrorQuality failed:', e);
    }
  }

  function setGroundMirrorLevel(level) {
    try {
      var mmd = window.__MMD;
      if (!mmd || !mmd.mirrorTexture) return;

      var clamped = Math.max(0, Math.min(1, Number(level) || 0));
      mmd.mirrorTexture.level = clamped;

      var ground = mmd.scene.getMeshByName('ground');
      if (ground && ground.material && ground.material.reflectionTexture) {
        ground.material.reflectionTexture.level = clamped;
      }

      console.log('[Mirror] Ground mirror level set to ' + clamped.toFixed(2));
    } catch (e) {
      console.warn('[Mirror] setGroundMirrorLevel failed:', e);
    }
  }

  function crazyMirror() {
    try {
      var api = window.MMDAPI;
      if (!api) return;

      console.log('[Mirror] Activating CRAZY MIRROR look...');

      // SSR high quality
      api.setSSR(true, 'high');
      ssrQuality = 'high';

      // Ground mirror at high quality
      api.setGroundMirror(true);

      // Boost bloom
      api.bloom(true, 0.5);

      // Rim light for edge highlights
      api.setRimLight(true, 1.8, '#4488ff');

      // Cinematic tone mapping
      api.setToneMappingStyle('film');

      // Color grading
      api.setColorGrading('shadows', -20, 15, 0);
      api.setColorGrading('highlights', 15, -5, 0);

      // Vignette
      api.setVignette(true, 0.5);

      // Chromatic aberration
      api.setChromaticAberration(true, 12);

      console.log('[Mirror] CRAZY MIRROR activated! SSR + Mirror + Bloom + Rim + Film + Color + Vignette + ChromAberr');
    } catch (e) {
      console.warn('[Mirror] crazyMirror failed:', e);
    }
  }

  window.__MMDplusMirror = {
    setMirrorQuality: setMirrorQuality,
    setGroundMirrorLevel: setGroundMirrorLevel,
    crazyMirror: crazyMirror
  };

  // Auto-initialize on scene ready
  var initCheck = setInterval(function() {
    if (window.__MMD && window.__MMD.scene) {
      clearInterval(initCheck);
      var ground = window.__MMD.scene.getMeshByName('ground');
      if (ground) {
        console.log('[Mirror] Mirror runtime ready');
      }
    }
  }, 500);

})();

/* ---- MMD Studio+ Expression & Morph Intensity Runtime ---- */
(function () {
  'use strict';
  window.__MMDplusExpr = {
    setExpressionIntensity: function (name, intensity) {
      try { window.MMDAPI.morph(name, Math.max(0, Math.min(1.5, intensity))); } catch (e) {}
    },
    setMorphWeightDirect: function (name, weight) {
      try { window.MMDAPI.morph(name, Math.max(0, Math.min(1, weight))); } catch (e) {}
    },
    getMorphNames: function () {
      try { return JSON.parse(window.MMDAPI.morphNames()); } catch (e) { return []; }
    },
    setBeatStrengthDirect: function (v) {
      try { window.MMDAPI.setBeatStrength(v); } catch (e) {}
    }
  };
})();
