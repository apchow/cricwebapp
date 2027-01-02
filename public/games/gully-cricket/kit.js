// Shared 3D game kit. Every game loads three.js, assets.js, then this file. Global: K
window.K=(()=>{
const T=THREE,K={maxRatio:2,calm:matchMedia('(prefers-reduced-motion:reduce)').matches,V:(x=0,y=0,z=0)=>new T.Vector3(x,y,z)};
// Plain structure only. Every game dresses these parts in its own <style>: see "theme" there.
const css=`:root{--ink:#201a16;--fg:#fff;--card:#201a16;--pri:#f2b705;--onpri:#201a16;--alt:#54483f;--onalt:#fff;--hi:#f2b705;--shade:#120d0a;--r:6px;--head:"Sign";--ui:"UI"}
*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;background:var(--shade);color:var(--fg);color-scheme:dark;font:600 17px/1.4 var(--ui),"Sign",system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}
#view{position:fixed;inset:0;width:100%;height:100%;display:block}button{font:inherit;color:inherit;border:0;cursor:pointer;min-height:44px;min-width:44px}button:disabled{opacity:.45;cursor:default}button:focus-visible{outline:3px solid #fff;outline-offset:2px;box-shadow:0 0 0 2px #000}[hidden]{display:none!important}
.hud{position:fixed;inset:10px 12px auto;display:flex;flex-wrap:wrap;align-items:flex-start;gap:8px;pointer-events:none;z-index:2}.hud button{pointer-events:auto}.hud .gap{flex:1}
.chip{background:var(--card);color:var(--fg);padding:7px 13px 5px;border-radius:var(--r);min-height:44px;display:inline-flex;align-items:center;gap:6px}.chip.gold{font-size:24px;line-height:1}.ico{width:46px;height:46px;padding:0!important;justify-content:center}.ico svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.ico .f{fill:currentColor}.ico.off .w{display:none}.ico:not(.off) .x{display:none}
.panel{position:fixed;inset:0;display:grid;place-items:safe end center;padding:16px 16px max(20px,3vh);z-index:5;overflow:auto;touch-action:pan-y}.panel>div{width:min(440px,100%);text-align:center;background:var(--card);color:var(--fg);border-radius:var(--r);padding:20px 20px 16px;position:relative}.panel.solid{background:color-mix(in srgb,var(--shade) 72%,transparent);place-items:safe center}
@media(orientation:landscape){.panel:not(.solid){place-items:safe center end;padding:16px 5vw 16px 16px}.panel:not(.solid)>div{width:min(410px,46vw)}}
.panel h1,.panel h2{font-family:var(--head),"Sign",system-ui,sans-serif;font-size:clamp(40px,11vw,58px);line-height:1;margin:0 0 10px;font-weight:800;text-wrap:balance}.panel h2{font-size:36px}.panel p{margin:0 0 14px;text-wrap:pretty}.panel small{display:block;margin-top:10px;font-size:14.5px;opacity:.86}
.btn{background:var(--pri);color:var(--onpri);font-size:21px;line-height:1.2;padding:12px 18px 10px;border-radius:var(--r);width:100%;margin:0 0 10px}.btn:active{transform:translateY(3px)}.btn.alt{background:var(--alt);color:var(--onalt);font-size:18px}
.stats{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;margin:0 0 16px}.stats b{display:block;font-size:30px;line-height:1.15;color:var(--hi)}
@media(max-height:460px){.panel>div{padding:12px 16px 8px}.panel h1{font-size:38px;margin-bottom:6px}.panel p{margin-bottom:9px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}`;
document.head.insertAdjacentHTML('afterbegin','<style>'+css+'</style>');
K.icon={sound:'<svg viewBox="0 0 24 24"><path class="f" d="M3 9v6h4l5 4V5L7 9z"/><path class="w" d="M16 8.5a5 5 0 010 7M18.8 6a9 9 0 010 12"/><path class="x" d="M16 9.5l5 5m0-5l-5 5"/></svg>',pause:'<svg viewBox="0 0 24 24"><path class="f" stroke="none" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>'};
// turn a HUD button into an icon button: K.ico('pause','pause','Pause')
K.ico=(id,k,label)=>{const b=document.getElementById(id);b.classList.add('ico');b.innerHTML=K.icon[k];b.setAttribute('aria-label',label);return b};
// --- surfaces: drawn in code, seamless, laid in metres. A second, much larger sample hides the repeat ---
const surf={},rng=n=>()=>(n=(n*16807)%2147483647)/2147483647;
function tile(kind){if(surf[kind])return surf[kind];const N=512,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),R=rng(kind.length*977+13),g=(v,a=1)=>`rgba(${v},${v},${v},${a})`;x.fillStyle=g(128);x.fillRect(0,0,N,N);
  const wrap=(px,py,r,f)=>{for(const a of[0,-N,N])for(const b of[0,-N,N])if(px+a>-r&&px+a<N+r&&py+b>-r&&py+b<N+r)f(px+a,py+b)};
  const blot=(n,r0,r1,d,a)=>{for(let i=0;i<n;i++){const r=r0+R()*(r1-r0),v=128+(R()-.5)*2*d|0;wrap(R()*N,R()*N,r,(X,Y)=>{const q=x.createRadialGradient(X,Y,0,X,Y,r);q.addColorStop(0,g(v,a));q.addColorStop(1,g(v,0));x.fillStyle=q;x.fillRect(X-r,Y-r,2*r,2*r)})}};
  const grit=(n,r0,r1,d)=>{for(let i=0;i<n;i++){const r=r0+R()*(r1-r0);x.fillStyle=g(128+(R()-.5)*2*d|0,.75);const k=3+R()*3|0,t=R()*6;wrap(R()*N,R()*N,r,(X,Y)=>{x.beginPath();for(let q=0;q<k;q++)x.lineTo(X+Math.cos(t+q/k*6.28)*r,Y+Math.sin(t+q/k*6.28)*r);x.fill()})}};
  if(kind==='road'){blot(40,40,130,26,.5);grit(5200,.8,3.1,62)}
  else if(kind==='paver'){ // running-bond bricks, 8 x 16, each its own shade
    const w=N/8,h=N/16;for(let j=0;j<16;j++)for(let i=0;i<8;i++){const X=i*w+(j%2?w/2:0),v=128+(R()-.5)*52|0,t=(R()-.5)*16|0;for(const q of[0,-N]){x.fillStyle='#3c3c3c';x.fillRect(X+q,j*h,w,h);x.fillStyle=`rgb(${v+t},${v},${v-t})`;x.beginPath();x.roundRect(X+q+2,j*h+2,w-4,h-4,3);x.fill();x.fillStyle=g(215,.28);x.fillRect(X+q+4,j*h+3,w-8,1.6);x.fillStyle=g(30,.25);x.fillRect(X+q+4,j*h+h-5,w-8,1.6)}}grit(2600,.5,1.7,48);blot(16,40,110,26,.28)}
  else if(kind==='wood'){for(let i=0;i<240;i++){const y=R()*N,a=1+R()*4|0,p=2+R()*7;x.strokeStyle=g(128+(R()-.5)*76|0,.5);x.lineWidth=.8+R()*2.4;x.beginPath();for(let X=0;X<=N;X+=8)x.lineTo(X,y+Math.sin(X/N*6.2832*a)*p);x.stroke()}}
  else if(kind==='grass'){blot(70,20,70,42,.5);for(let i=0;i<2600;i++){const v=128+(R()-.5)*80|0,X=R()*N,Y=R()*N;x.strokeStyle=g(v,.6);x.lineWidth=1.3;x.beginPath();x.moveTo(X,Y);x.lineTo(X+(R()-.5)*8,Y-4-R()*7);x.stroke()}}
  else{blot(90,16,90,24,.5);grit(1500,.5,1.5,26)} // plaster: also the faint grain on every model
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return surf[kind]=t}
K.fade={value:0}; // metres from the camera inside which instanced scenery is dithered away (0 = off)
const skin=(m,kind,size,amt,fade)=>{const u={uF:fade?K.fade:{value:0},uT:{value:null},uM:{value:null},uS:{value:1/size},uA:{value:amt}};m.onBeforeCompile=s=>{u.uT.value??=tile(kind);u.uM.value??=tile('plaster');Object.assign(s.uniforms,u);
  s.vertexShader='varying vec3 vSp;varying vec3 vSn;varying vec2 vSc;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvSc=vec2(0.);\n#ifdef USE_INSTANCING\nvSc=vec2(gl_Position.w,1.);\n#endif').replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 sp=vec4(transformed,1.);vec3 sn=vec3(normal);\n#ifdef USE_INSTANCING\nsp=instanceMatrix*sp;sn=mat3(instanceMatrix)*sn;\n#endif\nvSp=sp.xyz;vSn=sn;');
  s.fragmentShader='uniform sampler2D uT,uM;uniform float uS,uA,uF;varying vec3 vSp;varying vec3 vSn;varying vec2 vSc;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(vSc.y>.5&&vSc.x<uF&&mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*2.,4.)>.5)discard;\n{vec3 a=abs(vSn);vec2 q=(a.y>a.x&&a.y>a.z)?vSp.xz:a.x>a.z?vSp.zy:vSp.xy;vec3 k=texture2D(uT,q*uS).rgb*2.;float w=texture2D(uM,q.yx*.083+.31).g*2.;diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.86)*mix(vec3(1.),k*mix(1.,w,1.3),uA);}')};m.customProgramCacheKey=()=>'skin';return m};
// K.surf('road'|'paver'|'wood'|'grass'|'plaster', colour, metresPerTile, strength)
K.surf=(kind,color,size=3,amt=1,o={})=>skin(new T.MeshStandardMaterial({color,roughness:.92,...o}),kind,size,amt);
// --- scene: K.start({sky,fog:[near,far],fov,sun:[x,y,z],sunPower,ambient,shadow}) ---
K.start=(o={})=>{
  const canvas=document.createElement('canvas');canvas.id='view';document.body.prepend(canvas);
  const r=K.renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  r.shadowMap.enabled=o.shadow!==false;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=o.exposure||1.05;
  const s=K.scene=new T.Scene();s.background=new T.Color(o.sky||'#9fd8f0');if(o.fog)s.fog=new T.Fog(o.sky||'#9fd8f0',...o.fog);
  const c=K.camera=new T.PerspectiveCamera(o.fov||50,1,.1,400);
  if(o.top){ // painted sky: horizon colour (same as the fog) up to o.top, with a soft glow round the sun
    const raw=h=>{const n=parseInt(h.slice(1),16);return new T.Vector3((n>>16)/255,(n>>8&255)/255,(n&255)/255)};
    const u={a:{value:raw(o.sky)},b:{value:raw(o.top)},g:{value:raw(o.glow||o.sky)},d:{value:new T.Vector3(...(o.glowAt||o.sun||[8,16,6])).normalize()}};
    const dome=new T.Mesh(new T.SphereGeometry(200,24,16),new T.ShaderMaterial({uniforms:u,side:T.BackSide,depthWrite:false,depthTest:false,fog:false,toneMapped:false,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}',fragmentShader:'uniform vec3 a,b,g,d;varying vec3 v;void main(){vec3 n=normalize(v);float h=smoothstep(.01,.42,n.y);vec3 c=mix(a,b,h);c=mix(c,g,pow(max(dot(n,d),0.),5.)*.75);gl_FragColor=vec4(c,1.);}'}));
    dome.frustumCulled=false;dome.renderOrder=-10;s.add(dome);K.dome=dome}
  {const e=new T.Scene(),mk=(y,h,col)=>{const m=new T.Mesh(new T.CylinderGeometry(9,9,h,16,1,true),new T.MeshBasicMaterial({color:col,side:T.BackSide}));m.position.y=y;e.add(m)};e.background=new T.Color(o.top||o.sky||'#9fd8f0');mk(1.5,4,o.sky||'#ffe2b8');mk(-5,9,o.hemiGround||'#8a6a5a');
    const pm=new T.PMREMGenerator(r),env=pm.fromScene(e,.03).texture;pm.dispose();for(const k of['shiny','glass','clear']){kinds[k].envMap=env;kinds[k].envMapIntensity=o.reflect??.9}}
  K.hemi=new T.HemisphereLight(o.hemiSky||'#ffffff',o.hemiGround||'#8a6a8a',o.ambient??1.7);s.add(K.hemi);
  const d=K.sun=new T.DirectionalLight(o.sunColor||'#fff1d8',o.sunPower??2.6),b=o.shadowSize||22;d.position.set(...(o.sun||[8,16,6]));d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-b,right:b,top:b,bottom:-b,near:1,far:90});d.shadow.bias=-.0006;d.shadow.normalBias=.03;s.add(d,d.target);
  const fit=()=>{K.w=innerWidth;K.h=innerHeight;r.setPixelRatio(Math.min(devicePixelRatio||1,K.maxRatio));r.setSize(K.w,K.h,false);c.aspect=K.w/K.h;c.updateProjectionMatrix();K.portrait=K.h>K.w;K.onresize?.()};
  K.fit=fit;addEventListener('resize',fit);fit();return K};
// keep the sun's shadow box centred on a moving player
K.sunFollow=p=>{const q=K.sun._o||(K.sun._o=K.sun.position.clone());K.sun.position.copy(p).add(q);K.sun.target.position.copy(p)};
// --- models ---
const lib={},kinds={matte:skin(new T.MeshStandardMaterial({vertexColors:true,roughness:.86}),'plaster',2.2,.55,true),shiny:new T.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.25}),glow:new T.MeshBasicMaterial({vertexColors:true}),glass:new T.MeshStandardMaterial({vertexColors:true,roughness:.15,metalness:.1}),clear:new T.MeshStandardMaterial({vertexColors:true,roughness:.1,transparent:true,opacity:.42,depthWrite:false})};
K.mats=kinds;
const kindOf=m=>({'*':'glow','!':'shiny','%':'glass','~':'clear'})[m.name.slice(-1)]||'matte';
function bake(meshes){const by={};for(const m of meshes){const g=m.geometry.clone();g.deleteAttribute('uv');g.applyMatrix4(m.matrix);const c=m.material.color,n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3));(by[kindOf(m.material)]??=[]).push(g)}
  const o=new T.Group();for(const k in by){const me=new T.Mesh(by[k].length>1?T.BufferGeometryUtils.mergeGeometries(by[k]):by[k][0],kinds[k]);me.castShadow=k!=='glow'&&k!=='clear';me.receiveShadow=k!=='glow';o.add(me)}return o}
K.load=async()=>{
  if(window.SIGN_FONTS){const buf=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer;await Promise.all(SIGN_FONTS.map((b,i)=>new FontFace('Sign',buf(b),{weight:'100 900',unicodeRange:i?'U+0-CFF,U+2000-20B8,U+20BA-2FFF':'U+C80-CFF,U+200C-200D,U+20B9'}).load().then(f=>document.fonts.add(f)).catch(()=>{})));window.SIGN_FONTS=null}
  const bin=Uint8Array.from(atob(window.LIBRARY_GLB),c=>c.charCodeAt(0)).buffer;window.LIBRARY_GLB=null;
  const g=await new T.GLTFLoader().parseAsync(bin,'');g.scene.updateMatrixWorld(true);
  for(const root of[...g.scene.children]){const nm=root.userData.name||root.name,own=[],parts=[];
    const isPart=o=>(o.userData.name||o.name).startsWith(nm+'.')||(o.name.startsWith(nm)&&o.name!==nm&&o.parent===root&&!/^.*_\d+$/.test(o.name));
    if(root.isMesh){const m=root.clone(false);m.matrix.identity();own.push(m)}
    for(const ch of root.children){if((ch.userData.name||'').includes('.'))parts.push(ch);else if(ch.isMesh){ch.updateMatrix();own.push(ch)}}
    const out=bake(own);out.name=nm;
    for(const p of parts){const ms=[];if(p.isMesh){const m=p.clone(false);m.matrix.identity();ms.push(m)}p.children.forEach(c=>{if(c.isMesh){c.updateMatrix();ms.push(c)}});const b=bake(ms);b.name='part:'+p.userData.name.split('.')[1];b.position.copy(p.position);out.add(b)}
    lib[nm]=out}
  K.names=Object.keys(lib);return K};
// K.get('auto') -> Group facing +Z, feet on y=0, with .parts.wheel_f etc.
K.get=(n,o={})=>{if(!lib[n])throw Error('No model called '+n);const g=lib[n].clone(true);g.parts={};g.children.forEach(c=>{if(c.name.startsWith('part:'))g.parts[c.name.slice(5)]=c});if(o.scale)g.scale.setScalar(o.scale);if(o.at)g.position.set(...o.at);if(o.ry)g.rotation.y=o.ry;if(o.shadow===false)g.traverse(m=>m.castShadow=false);if(o.parent)o.parent.add(g);else if(o.add!==false)K.scene.add(g);return g};
// K.many('tree_pink',[{at:[x,y,z],ry,scale}]) -> instanced scenery, cheap for large counts
K.many=(n,list,o={})=>{const root=new T.Group(),d=new T.Object3D();lib[n].updateMatrixWorld(true);lib[n].traverse(m=>{if(!m.isMesh)return;const im=new T.InstancedMesh(m.geometry,m.material,list.length);im.castShadow=o.shadow!==false&&m.castShadow;im.receiveShadow=m.receiveShadow;list.forEach((e,i)=>{d.position.set(...e.at);d.rotation.set(0,e.ry||0,0);d.scale.setScalar(e.scale||1);d.updateMatrix();im.setMatrixAt(i,d.matrix.clone().multiply(m.matrixWorld))});im.computeBoundingSphere();root.add(im)});if(n.startsWith('shop_')&&o.signs!==false)root.add(K.signs(list,{...o,parent:null}));K.scene.add(root);return root};
// --- painted shop boards. Kannada first, then English, as real boards here are laid out ---
const BOARD=[['ಬೆಂಗಳೂರು ದರ್ಶಿನಿ','BENGALURU DARSHINI','#7d1f1f','#f6c445','#fff3d6'],['ಶ್ರೀ ಲಕ್ಷ್ಮಿ ಕಾಪಿ ಸೆಂಟರ್','SRI LAKSHMI COPIES','#f0b72f','#7d1f1f','#2b1a12'],['ಚಹಾ ಅಂಗಡಿ','CHAI ANGADI','#17594a','#f6e3b4','#f6c445'],['ಹೂವಿನ ಅಂಗಡಿ','FLOWER SHOP','#f3e6c8','#b02a55','#1f5a3c'],['ಹಣ್ಣಿನ ರಸ','FRESH JUICE','#d95b1f','#fff3d6','#ffe08a'],['ಮೊಬೈಲ್ ರಿಪೇರಿ','MOBILE REPAIR','#1f4b7a','#ffffff','#f6c445'],['ನಮ್ಮ ಬೇಕರಿ','NAMMA BAKERY','#f6d9c4','#8a2f2f','#8a2f2f'],['ದೋಸೆ ಕ್ಯಾಂಪ್','DOSE CAMP','#1e6b3a','#fbe7a8','#ffffff'],['ಟೈಲರ್','TAILOR, ALL ALTERATIONS','#3a2b55','#f2c9d6','#f6c445'],['ಔಷಧಿ ಅಂಗಡಿ','MEDICALS','#ffffff','#14734a','#b3261e'],['ಪುಸ್ತಕದ ಅಂಗಡಿ','BOOK SHOP','#e9dcc0','#1f3f66','#a3341f'],['ಕಿರಾಣಿ ಅಂಗಡಿ','PROVISION STORES','#8a2f2f','#fff3d6','#f6c445']];
let boardMat;function boards(){if(boardMat)return boardMat;const W=1024,H=1680,h=H/12,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),R=rng(77);
  BOARD.forEach(([kn,en,bg,fg,line],i)=>{const y=i*h;x.save();x.beginPath();x.rect(0,y,W,h);x.clip();x.fillStyle=bg;x.fillRect(0,y,W,h);
    for(let k=0;k<70;k++){x.strokeStyle=R()<.5?'rgba(0,0,0,.035)':'rgba(255,255,255,.05)';x.lineWidth=2+R()*7;const Y=y+R()*h;x.beginPath();x.moveTo(R()*W*.6,Y);x.lineTo(W*(.4+R()*.6),Y+R()*4-2);x.stroke()} // brush marks
    x.strokeStyle=line;x.lineWidth=5;x.strokeRect(12,y+11,W-24,h-22);x.lineWidth=2;x.strokeRect(21,y+20,W-42,h-40);x.fillStyle=line;for(const X of[46,W-46]){x.beginPath();x.moveTo(X,y+h/2-20);x.lineTo(X+13,y+h/2);x.lineTo(X,y+h/2+20);x.lineTo(X-13,y+h/2);x.fill()}
    const put=(s,px,Y,col,max,sh)=>{x.font=`800 ${px}px "Sign",system-ui,sans-serif`;let w=x.measureText(s).width;if(w>max){px*=max/w;x.font=`800 ${px}px "Sign",system-ui,sans-serif`}x.textAlign='center';x.textBaseline='alphabetic';if(sh){x.fillStyle='rgba(0,0,0,.28)';x.fillText(s,W/2+3,Y+3)}x.fillStyle=col;x.fillText(s,W/2,Y)};
    put(kn,52,y+66,fg,W-170,1);put(en,28,y+h-29,en==='SRI LAKSHMI COPIES'?'#4a1212':line,W-190);
    for(let k=0;k<26;k++){x.fillStyle=`rgba(60,40,25,${.05+R()*.09})`;const X=R()*W,w=2+R()*5;x.fillRect(X,y,w,h*(.2+R()*.7))}x.restore()}); // rain streaks
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return boardMat=new T.MeshStandardMaterial({map:t,roughness:.7,emissive:'#fff',emissiveMap:t,emissiveIntensity:.1})}
let boardN=0;
// K.signs([{at,ry,scale,sign}]) uses the same placements as the shops themselves; one draw call for all of them
K.signs=(list,o={})=>{const d=new T.Object3D(),gs=list.map(e=>{const g=new T.PlaneGeometry(4.36,.58),i=(e.sign??boardN++*5+(boardN>>2))%12,u=g.attributes.uv;for(let k=0;k<4;k++)u.setY(k,1-(i+(1-u.getY(k)))/12);g.translate(0,2.76,2.637);d.position.set(...e.at);d.rotation.set(0,e.ry||0,0);d.scale.setScalar(e.scale||1);d.updateMatrix();return g.applyMatrix4(d.matrix)});
  const m=new T.Mesh(T.BufferGeometryUtils.mergeGeometries(gs),boards());m.receiveShadow=true;if(o.parent!==null)(o.parent||K.scene).add(m);return m};
// K.wires([[x,y,z],...]) strings three sagging cables between poles
K.wires=(ps,o={})=>{const v=[];for(let i=0;i+1<ps.length;i++)for(const off of[-.62,0,.62]){const[a,b]=[ps[i],ps[i+1]],N=10,P=t=>[a[0]+(b[0]-a[0])*t+(o.along==='x'?0:off),a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*(o.sag||.75)*(1+off*.2),a[2]+(b[2]-a[2])*t+(o.along==='x'?off:0)];for(let k=0;k<N;k++)v.push(...P(k/N),...P((k+1)/N))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));const m=new T.LineSegments(g,new T.LineBasicMaterial({color:o.color||'#2a2322'}));m.frustumCulled=false;(o.parent||K.scene).add(m);return m};
K.mat=(c,o={})=>skin(new T.MeshStandardMaterial({color:c,roughness:.88,...o}),'plaster',2.2,.5);
K.box=(w,h,d,c,at=[0,0,0],o={})=>{const m=new T.Mesh(o.round?new T.RoundedBoxGeometry(w,h,d,3,o.round):new T.BoxGeometry(w,h,d),typeof c==='string'?K.mat(c,o.mat):c);m.position.set(...at);m.castShadow=o.cast??true;m.receiveShadow=true;if(o.add!==false)(o.parent||K.scene).add(m);return m};
K.ground=(w,d,c,y=0,o={})=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),typeof c==='string'?K.mat(c,o.mat):c);m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;if(o.at)m.position.set(...o.at);K.scene.add(m);return m};
// --- people and animals ---
K.walk=(p,t,sp=1)=>{const a=Math.sin(t*9*sp)*.7*Math.min(1,sp);for(const[k,s]of[['leg_l',1],['leg_r',-1],['arm_l',-1],['arm_r',1]])if(p.parts[k])p.parts[k].rotation.x=a*s;for(let i=0;i<4;i++)if(p.parts['leg'+i])p.parts['leg'+i].rotation.x=a*(i===0||i===3?1:-1)};
K.idle=(p,t,k=0)=>{if(K.calm)return;if(p.parts.head)p.parts.head.rotation.y=Math.sin(t*.9+k)*.25;if(p.parts.arm_l)p.parts.arm_l.rotation.x=Math.sin(t*1.7+k)*.06;if(p.parts.tail)p.parts.tail.rotation.z=Math.sin(t*4+k)*.35};
K.wave=(p,t)=>{p.parts.arm_r.rotation.z=2.7+Math.sin(t*9)*.3};
K.sit=p=>{p.parts.leg_l.rotation.x=p.parts.leg_r.rotation.x=-1.45;p.parts.arm_l.rotation.x=p.parts.arm_r.rotation.x=-.9};
// --- motion: K.tween(mesh.position,{y:2},.3,{ease,delay,done}) ---
const tw=[];K.ease={out:t=>1-(1-t)**3,in:t=>t**3,io:t=>t<.5?4*t**3:1-(-2*t+2)**3/2,back:t=>1+2.7*(t-1)**3+1.7*(t-1)**2,lin:t=>t};
K.tween=(o,to,d,p={})=>{const e={o,to,d:d||.001,t:-(p.delay||0),f:p.ease||K.ease.out,done:p.done};tw.push(e);return e};K.stop=e=>{const i=tw.indexOf(e);if(i>=0)tw.splice(i,1)};
K.after=(s,f)=>K.tween({},{},s,{done:f});
const bits=[],pool=[];let bitGeo;
K.burst=(p,c='#fff',n=12,o={})=>{if(K.calm)n=Math.min(n,4);bitGeo??=new T.IcosahedronGeometry(1,0);for(let i=0;i<n;i++){if(bits.length>160)return;const m=pool.pop()||new T.Mesh(bitGeo,new T.MeshBasicMaterial());m.material.color.set(Array.isArray(c)?c[i%c.length]:c);m.position.copy(p);m.scale.setScalar((o.size||.08)*(.6+Math.random()));m.v=K.V((Math.random()-.5)*2,Math.random()*1.4+.4,(Math.random()-.5)*2).multiplyScalar(o.speed||2.6);m.life=m.max=(o.life||.7)*(.7+Math.random()*.6);m.g=o.gravity??7;bits.push(m);K.scene.add(m)}};
let sh=0;K.shake=a=>{if(!K.calm)sh=Math.max(sh,a)};
// --- text in the world ---
K.text=(s,o={})=>{const c=document.createElement('canvas'),x=c.getContext('2d'),f='800 64px "Sign",system-ui,sans-serif';x.font=f;const w=Math.ceil(x.measureText(s).width)+(o.bg?56:24);c.width=w;c.height=96;x.font=f;x.textAlign='center';x.textBaseline='middle';if(o.bg){x.fillStyle=o.bg;x.beginPath();x.roundRect(2,4,w-4,88,12);x.fill();x.strokeStyle=o.color||'#fff';x.globalAlpha=.75;x.lineWidth=3;x.beginPath();x.roundRect(9,11,w-18,74,7);x.stroke();x.globalAlpha=1}else{x.lineWidth=14;x.lineJoin='round';x.strokeStyle='#201712';x.strokeText(s,w/2,57)}x.fillStyle=o.color||'#fff';x.fillText(s,w/2,57);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const h=o.size||.5;
  if(o.flat){const m=new T.Mesh(new T.PlaneGeometry(h*w/96,h),new T.MeshBasicMaterial({map:t,transparent:true}));return m}
  const sp=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:o.depth??false}));sp.scale.set(h*w/96,h,1);sp.renderOrder=9;return sp};
K.pop=(s,p,c='#ffc21a',size=.6)=>{const t=K.text(s,{color:c,size});t.position.copy(p);K.scene.add(t);K.tween(t.position,{y:p.y+1.3},1.1);K.tween(t.material,{opacity:0},.5,{delay:.6,done:()=>{K.scene.remove(t);t.material.map.dispose();t.material.dispose()}})};
// --- sound: small synth, no files ---
let ac;K.mute=false;K.audio=()=>{if(!ac)try{ac=new(window.AudioContext||webkitAudioContext)()}catch{}ac?.resume()};
K.beep=(f,d=.1,w=0,type='square',v=.05,to)=>{if(K.mute||!ac)return;const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)};
K.noise=(d=.2,v=.1,freq=900,w=0)=>{if(K.mute||!ac)return;const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.value=freq;g.gain.value=v;s.buffer=b;s.connect(f).connect(g).connect(ac.destination);s.start(ac.currentTime+w)};
K.sfx={coin(){K.beep(780,.07);K.beep(1170,.14,.07)},good(){K.beep(520,.08);K.beep(660,.08,.08);K.beep(880,.16,.16)},bad(){K.beep(190,.25,0,'sawtooth',.06,90)},hit(){K.noise(.25,.25,700);K.beep(110,.2,0,'sawtooth',.06,60)},tap(){K.beep(420,.05,0,'triangle',.07)},horn(){K.beep(392,.12,0,'square',.05);K.beep(494,.18,.13,'square',.05)},whoosh(){K.noise(.18,.1,1800)}};
// --- input: K.onTap((x,y,event)=>{}), K.key('arrowleft',fn), K.pick(x,y,objects) ---
K.onTap=f=>document.getElementById('view').addEventListener('pointerdown',e=>{K.audio();f(e.clientX,e.clientY,e)});
const keys={};K.down={};K.key=(k,f)=>k.split(' ').forEach(n=>keys[n==='space'?' ':n]=f);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();K.down[k]=true;if(keys[k]&&!e.repeat&&!(k===' '&&e.target.tagName==='BUTTON')){e.preventDefault();keys[k]()}});addEventListener('keyup',e=>K.down[e.key.toLowerCase()]=false);addEventListener('blur',()=>K.down={});
const ray=new T.Raycaster();K.pick=(x,y,os)=>{ray.setFromCamera(new T.Vector2(x/K.w*2-1,1-y/K.h*2),K.camera);const h=ray.intersectObjects(os,true)[0];if(!h)return null;let o=h.object;while(o&&!os.includes(o))o=o.parent;return{object:o,point:h.point}};
// world position -> screen pixels, for HTML labels
K.screen=p=>{const v=p.clone().project(K.camera);return{x:(v.x+1)/2*K.w,y:(1-v.y)/2*K.h,behind:v.z>1}};
// --- HTML panels: K.panel({title,body,buttons:[['Play',fn]],big,solid}) replaces any open panel ---
K.close=()=>document.querySelectorAll('.panel').forEach(p=>p.remove());
K.panel=({title,body='',note='',buttons=[],big,solid})=>{K.close();const d=document.createElement('div');d.className='panel'+(solid?' solid':'');d.innerHTML=`<div>${big?'<h1>':'<h2>'}${title}${big?'</h1>':'</h2>'}${body}<div class="bs"></div>${note?`<small>${note}</small>`:''}</div>`;buttons.forEach(([t,f,alt],i)=>{const b=document.createElement('button');b.className='btn'+(alt?' alt':'');b.textContent=t;b.onclick=()=>{K.audio();K.sfx.tap();f()};d.querySelector('.bs').append(b);if(!i)setTimeout(()=>b.focus({preventScroll:true}))});document.body.append(d);return d};
K.stats=a=>`<div class="stats">${a.map(([v,l])=>`<div><b>${v}</b>${l}</div>`).join('')}</div>`;
// --- saving (falls back silently when storage is blocked) ---
K.saved=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};K.save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
// --- main loop: K.loop((dt,t)=>{}). K.paused stops your function but keeps drawing ---
K.paused=false;K.loop=f=>{let last=performance.now(),t=0,slow=0,n=0;const go=now=>{requestAnimationFrame(go);
  // slow phone: after a second and a half of heavy frames, draw fewer pixels (2 -> 1.5 -> 1 -> .75)
  if(!document.hidden&&now-last<250){slow+=now-last;if(++n===60){if(slow/n>26&&K.maxRatio>.75&&K.autoQuality!==false){K.maxRatio=Math.min(K.maxRatio,devicePixelRatio||1);K.maxRatio=K.maxRatio>1.5?1.5:K.maxRatio>1?1:.75;K.fit()}slow=n=0}}
  const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;if(!K.paused){t+=dt;
  for(let i=tw.length-1;i>=0;i--){const e=tw[i];if(!e)continue;e.t+=dt;if(e.t<0)continue;if(!e.from){e.from={};for(const k in e.to)e.from[k]=e.o[k]}const u=Math.min(1,e.t/e.d),v=e.f(u);for(const k in e.to)e.o[k]=e.from[k]+(e.to[k]-e.from[k])*v;if(u>=1){tw.splice(tw.indexOf(e),1);e.done?.()}}
  for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.life-=dt;if(b.life<=0){K.scene.remove(b);pool.push(b);bits.splice(i,1);continue}b.v.y-=b.g*dt;b.position.addScaledVector(b.v,dt);b.scale.multiplyScalar(1-dt*1.3)}
  f(dt,t)}
  const ox=sh?(Math.random()-.5)*sh:0,oy=sh?(Math.random()-.5)*sh:0;K.camera.position.x+=ox;K.camera.position.y+=oy;K.renderer.render(K.scene,K.camera);K.camera.position.x-=ox;K.camera.position.y-=oy;sh=Math.max(0,sh-dt*1.6)};requestAnimationFrame(go)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)K.onhide?.()});
return K})();
