// Shared 3D Photorealistic Rendering Backbone & Game Kit. Global: K
window.K=(()=>{
const T=THREE,K={maxRatio:matchMedia('(pointer:coarse)').matches?1.5:2,calm:matchMedia('(prefers-reduced-motion:reduce)').matches,V:(x=0,y=0,z=0)=>new T.Vector3(x,y,z)};
// Plain structure only. Every game dresses these parts in its own <style>: see "theme" there.
const css=`:root{--ink:#201a16;--fg:#fff;--card:#201a16;--pri:#f2b705;--onpri:#201a16;--alt:#54483f;--onalt:#fff;--hi:#f2b705;--shade:#120d0a;--r:6px;--head:"Sign";--ui:"UI"}
*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;background:var(--shade);color:var(--fg);color-scheme:dark;font:600 17px/1.4 var(--ui),"Sign",system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}
#view{position:fixed;inset:0;width:100%;height:100%;display:block}
#fxFlash{position:fixed;inset:0;pointer-events:none;z-index:4;opacity:0;transition:opacity .06s ease-out}
button{font:inherit;color:inherit;border:0;cursor:pointer;min-height:44px;min-width:44px}button:disabled{opacity:.45;cursor:default}button:focus-visible{outline:3px solid #fff;outline-offset:2px;box-shadow:0 0 0 2px #000}[hidden]{display:none!important}
.hud{position:fixed;inset:10px 12px auto;display:flex;flex-wrap:wrap;align-items:flex-start;gap:8px;pointer-events:none;z-index:2}.hud button{pointer-events:auto}.hud .gap{flex:1}
.chip{background:var(--card);color:var(--fg);padding:7px 13px 5px;border-radius:var(--r);min-height:44px;display:inline-flex;align-items:center;gap:6px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}.chip.gold{font-size:24px;line-height:1}.ico{width:46px;height:46px;padding:0!important;justify-content:center}.ico svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.ico .f{fill:currentColor}.ico.off .w{display:none}.ico:not(.off) .x{display:none}
.panel{position:fixed;inset:0;display:grid;place-items:safe end center;padding:16px 16px max(20px,3vh);z-index:5;overflow:auto;touch-action:pan-y}.panel>div{width:min(440px,100%);text-align:center;background:var(--card);color:var(--fg);border-radius:var(--r);padding:20px 20px 16px;position:relative;box-shadow:0 22px 56px rgba(0,0,0,.52)}.panel.solid{background:color-mix(in srgb,var(--shade) 72%,transparent);place-items:safe center;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
@media(orientation:landscape){.panel:not(.solid){place-items:safe center end;padding:16px 5vw 16px 16px}.panel:not(.solid)>div{width:min(410px,46vw)}}
.panel h1,.panel h2{font-family:var(--head),"Sign",system-ui,sans-serif;font-size:clamp(40px,11vw,58px);line-height:1;margin:0 0 10px;font-weight:800;text-wrap:balance}.panel h2{font-size:36px}.panel p{margin:0 0 14px;text-wrap:pretty}.panel small{display:block;margin-top:10px;font-size:14.5px;opacity:.86}
.btn{background:var(--pri);color:var(--onpri);font-size:21px;line-height:1.2;padding:12px 18px 10px;border-radius:var(--r);width:100%;margin:0 0 10px;transition:transform .08s ease,filter .12s ease}.btn:hover{filter:brightness(1.06)}.btn:active{transform:translateY(3px)}.btn.alt{background:var(--alt);color:var(--onalt);font-size:18px}
.stats{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;margin:0 0 16px}.stats b{display:block;font-size:30px;line-height:1.15;color:var(--hi)}
@media(max-height:460px){.panel>div{padding:12px 16px 8px}.panel h1{font-size:38px;margin-bottom:6px}.panel p{margin-bottom:9px}}
@keyframes kIn{from{opacity:0}to{opacity:1}}@keyframes kUp{from{transform:translateY(14px)}to{transform:none}}.panel{animation:kIn .2s ease-out}.panel>div{animation:kUp .24s ease-out}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}`;
document.head.insertAdjacentHTML('afterbegin','<style>'+css+'</style>');
K.icon={sound:'<svg viewBox="0 0 24 24"><path class="f" d="M3 9v6h4l5 4V5L7 9z"/><path class="w" d="M16 8.5a5 5 0 010 7M18.8 6a9 9 0 010 12"/><path class="x" d="M16 9.5l5 5m0-5l-5 5"/></svg>',pause:'<svg viewBox="0 0 24 24"><path class="f" stroke="none" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>'};
K.ico=(id,k,label)=>{const b=document.getElementById(id);b.classList.add('ico');b.innerHTML=K.icon[k];b.setAttribute('aria-label',label);return b};

// =============================================================================
// 1. PROCEDURAL 3-MAP PBR GENERATOR (Albedo + Sobel Normal Map + Roughness Map)
// =============================================================================
const surf={},pbrCache={},rng=n=>()=>(n=(n*16807)%2147483647)/2147483647;
function heightToNormal(srcCanvas,strength=2.2){
  const N=srcCanvas.width,sx=srcCanvas.getContext('2d').getImageData(0,0,N,N).data;
  const out=document.createElement('canvas');out.width=out.height=N;
  const ox=out.getContext('2d'),img=ox.createImageData(N,N),d=img.data;
  const h=(x,y)=>sx[(((y+N)%N)*N+((x+N)%N))*4]/255;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const tl=h(x-1,y-1),t=h(x,y-1),tr=h(x+1,y-1),l=h(x-1,y),r=h(x+1,y),bl=h(x-1,y+1),b=h(x,y+1),br=h(x+1,y+1);
    const dx=(tr+2*r+br-tl-2*l-bl)*strength,dy=(bl+2*b+br-tl-2*t-tr)*strength,dz=1;
    const inv=1/Math.hypot(dx,dy,dz),idx=(y*N+x)*4;
    d[idx]=((-dx*inv)*.5+.5)*255|0;d[idx+1]=((-dy*inv)*.5+.5)*255|0;d[idx+2]=((dz*inv)*.5+.5)*255|0;d[idx+3]=255;
  }
  ox.putImageData(img,0,0);
  const nt=new T.CanvasTexture(out);nt.wrapS=nt.wrapT=T.RepeatWrapping;nt.anisotropy=8;return nt;
}
function tile(kind){
  if(surf[kind])return surf[kind];
  const N=512,c=document.createElement('canvas'),rc=document.createElement('canvas');
  c.width=c.height=rc.width=rc.height=N;
  const x=c.getContext('2d'),rx=rc.getContext('2d'),R=rng(kind.length*977+13),g=(v,a=1)=>`rgba(${v},${v},${v},${a})`;
  x.fillStyle=g(128);x.fillRect(0,0,N,N);
  rx.fillStyle=g(215);rx.fillRect(0,0,N,N);
  const wrap=(ctx,px,py,r,f)=>{for(const a of[0,-N,N])for(const b of[0,-N,N])if(px+a>-r&&px+a<N+r&&py+b>-r&&py+b<N+r)f(ctx,px+a,py+b)};
  const blot=(ctx,n,r0,r1,d,a)=>{for(let i=0;i<n;i++){const r=r0+R()*(r1-r0),v=128+(R()-.5)*2*d|0;wrap(ctx,R()*N,R()*N,r,(ct,X,Y)=>{const q=ct.createRadialGradient(X,Y,0,X,Y,r);q.addColorStop(0,g(v,a));q.addColorStop(1,g(v,0));ct.fillStyle=q;ct.fillRect(X-r,Y-r,2*r,2*r)})}};
  const grit=(n,r0,r1,d)=>{for(let i=0;i<n;i++){const r=r0+R()*(r1-r0);x.fillStyle=g(128+(R()-.5)*2*d|0,.82);const k=3+R()*3|0,t=R()*6;wrap(x,R()*N,R()*N,r,(ct,X,Y)=>{ct.beginPath();for(let q=0;q<k;q++)ct.lineTo(X+Math.cos(t+q/k*6.28)*r,Y+Math.sin(t+q/k*6.28)*r);ct.fill()})}};
  if(kind==='road'){
    blot(x,52,36,140,32,.52);
    // Polished tire-wear tracks + damp glossy asphalt patches in roughnessMap
    for(const tx of[N*.22,N*.78]){
      const gr=x.createLinearGradient(tx-42,0,tx+42,0);gr.addColorStop(0,g(128,0));gr.addColorStop(.5,g(98,.28));gr.addColorStop(1,g(128,0));x.fillStyle=gr;x.fillRect(tx-42,0,84,N);
      const rg=rx.createLinearGradient(tx-42,0,tx+42,0);rg.addColorStop(0,g(215,0));rg.addColorStop(.5,g(110,.65));rg.addColorStop(1,g(215,0));rx.fillStyle=rg;rx.fillRect(tx-42,0,84,N);
    }
    // Subtle reflective rain-puddle / oil sheen spots
    for(let i=0;i<6;i++){const r=28+R()*55;wrap(rx,R()*N,R()*N,r,(ct,X,Y)=>{const q=ct.createRadialGradient(X,Y,0,X,Y,r);q.addColorStop(0,g(48,.75));q.addColorStop(1,g(215,0));ct.fillStyle=q;ct.fillRect(X-r,Y-r,2*r,2*r)})}
    x.strokeStyle=g(68,.38);x.lineWidth=1.6;for(let i=0;i<8;i++){let px=R()*N,py=R()*N;x.beginPath();x.moveTo(px,py);for(let k=0;k<6;k++){px+=(R()-.5)*34;py+=12+R()*24;x.lineTo(px,py)}x.stroke()}
    grit(6800,.7,3.1,72);
  }
  else if(kind==='paver'){
    const w=N/8,h=N/16;
    rx.fillStyle=g(245);rx.fillRect(0,0,N,N);
    for(let j=0;j<16;j++)for(let i=0;i<8;i++){const X=i*w+(j%2?w/2:0),v=128+(R()-.5)*58|0,t=(R()-.5)*22|0;for(const q of[0,-N]){
      x.fillStyle='#24201e';x.fillRect(X+q,j*h,w,h);
      x.fillStyle=`rgb(${v+t},${v},${v-t})`;x.beginPath();x.roundRect(X+q+2.5,j*h+2.5,w-5,h-5,3);x.fill();
      x.fillStyle=g(236,.38);x.fillRect(X+q+4,j*h+3,w-8,2.2);x.fillStyle=g(20,.36);x.fillRect(X+q+4,j*h+h-5.4,w-8,2.2);
      rx.fillStyle=g(145+(R()-.5)*40|0);rx.beginPath();rx.roundRect(X+q+3,j*h+3,w-6,h-6,3);rx.fill();
    }}
    grit(3200,.5,1.7,54);blot(x,20,38,110,30,.32);
  }
  else if(kind==='wood'){
    rx.fillStyle=g(150);rx.fillRect(0,0,N,N);
    for(let i=0;i<280;i++){const y=R()*N,a=1+R()*4|0,p=2+R()*7;x.strokeStyle=g(128+(R()-.5)*84|0,.56);x.lineWidth=.8+R()*2.6;x.beginPath();for(let X=0;X<=N;X+=8)x.lineTo(X,y+Math.sin(X/N*6.2832*a)*p);x.stroke()}
    x.fillStyle=g(48,.48);rx.fillStyle=g(245);for(let y=0;y<N;y+=N/4){x.fillRect(0,y,N,3);rx.fillRect(0,y,N,4)}
  }
  else if(kind==='grass'){
    blot(x,86,18,74,48,.55);rx.fillStyle=g(230);rx.fillRect(0,0,N,N);
    for(let i=0;i<3400;i++){const v=128+(R()-.5)*90|0,X=R()*N,Y=R()*N;x.strokeStyle=g(v,.68);x.lineWidth=1.4;x.beginPath();x.moveTo(X,Y);x.lineTo(X+(R()-.5)*9,Y-4-R()*8);x.stroke()}
  }
  else{blot(x,100,16,95,28,.52);grit(1900,.5,1.6,32)}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;
  const rTex=new T.CanvasTexture(rc);rTex.wrapS=rTex.wrapT=T.RepeatWrapping;rTex.anisotropy=8;
  const nTex=heightToNormal(c,kind==='paver'?3.2:kind==='road'?2.4:1.6);
  pbrCache[kind]={albedo:t,normal:nTex,roughness:rTex};
  return surf[kind]=t;
}
K.pbr=kind=>{tile(kind);return pbrCache[kind]};

K.fade={value:0};
K.rimColor={value:new T.Color('#ffd6a0')};
K.rimPower={value:0.24};
K.aoStrength={value:0.28};
K.skyTime={value:0};

// World-textured PBR shader with ground-contact AO, roughness variation & stylized Fresnel rim
const skin=(m,kind,size,amt,fade,relief=0)=>{
  const u={uF:fade?K.fade:{value:0},uT:{value:null},uM:{value:null},uN:{value:null},uNS:{value:relief},uS:{value:1/size},uA:{value:amt},uRimC:K.rimColor,uRimP:K.rimPower,uAO:K.aoStrength,uRMod:{value:kind==='road'?.34:kind==='paver'?.28:kind==='wood'?.26:.14}};
  m.onBeforeCompile=s=>{
    u.uT.value??=tile(kind);u.uM.value??=tile('plaster');u.uN.value??=pbrCache[kind].normal;Object.assign(s.uniforms,u);
    s.vertexShader='varying vec3 vSp;varying vec3 vSn;varying vec2 vSc;varying float vWy;\n'+
      s.vertexShader
        .replace('#include <project_vertex>','#include <project_vertex>\nvSc=vec2(0.);\n#ifdef USE_INSTANCING\nvSc=vec2(gl_Position.w,1.);\n#endif')
        .replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 sp=vec4(transformed,1.);vec3 sn=vec3(normal);\n#ifdef USE_INSTANCING\nsp=instanceMatrix*sp;sn=mat3(instanceMatrix)*sn;\n#endif\nvSp=sp.xyz;vSn=normalize(sn);vWy=(modelMatrix*sp).y;');
    s.fragmentShader='uniform sampler2D uT,uM,uN;uniform float uS,uA,uF,uRimP,uAO,uRMod,uNS;uniform vec3 uRimC;varying vec3 vSp;varying vec3 vSn;varying vec2 vSc;varying float vWy;\n'+
      s.fragmentShader
        .replace('#include <color_fragment>','#include <color_fragment>\nif(vSc.y>.5&&vSc.x<uF&&mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*2.,4.)>.5)discard;\nfloat kRough=0.5;\n{vec3 a=abs(vSn);vec2 q=(a.y>a.x&&a.y>a.z)?vSp.xz:a.x>a.z?vSp.zy:vSp.xy;vec3 k=texture2D(uT,q*uS).rgb*2.;float w=texture2D(uM,q.yx*.083+.31).g*2.;kRough=clamp(k.g*.5,0.,1.);vec3 sat=mix(vec3(dot(diffuseColor.rgb,vec3(.299,.587,.114))),diffuseColor.rgb,1.08);float gAO=mix(1.-uAO,1.,smoothstep(0.0,0.85,max(0.0,vWy)));diffuseColor.rgb=sat*mix(vec3(1.),k*mix(1.,w,1.12),uA)*gAO;}')
        .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(uNS>0.){vec3 a=abs(vSn);bool ty=a.y>a.x&&a.y>a.z,tx=a.x>a.z;vec2 q=ty?vSp.xz:tx?vSp.zy:vSp.xy;vec2 e=(texture2D(uN,q*uS).xy*2.-1.)*uNS*smoothstep(45.,8.,length(vViewPosition));vec3 o=ty?vec3(e.x,0.,e.y):tx?vec3(0.,e.y,e.x):vec3(e.x,e.y,0.);normal=normalize(normal+(viewMatrix*vec4(o,0.)).xyz);}')
        .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(kRough-.5)*uRMod,0.12,0.98);')
        .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{vec3 vN=normalize(normal);vec3 vV=normalize(vViewPosition);float fres=pow(1.-clamp(abs(dot(vN,vV)),0.,1.),2.5);float upBias=smoothstep(-.25,.85,vSn.y+.38);totalEmissiveRadiance+=uRimC*fres*upBias*uRimP;}');
  };
  m.customProgramCacheKey=()=>'skin3_'+kind+'_'+(fade?1:0);
  return m;
};

// Clean buttery PBR shader for sculpted characters, vehicles, animals & foliage
const studioMat=(m,fade=false)=>{
  const u={uF:fade?K.fade:{value:0},uRimC:K.rimColor,uRimP:K.rimPower};
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,u);
    s.vertexShader='varying vec3 vSn;varying vec2 vSc;\n'+
      s.vertexShader
        .replace('#include <project_vertex>','#include <project_vertex>\nvSc=vec2(0.);\n#ifdef USE_INSTANCING\nvSc=vec2(gl_Position.w,1.);\n#endif')
        .replace('#include <begin_vertex>','#include <begin_vertex>\nvec3 sn=vec3(normal);\n#ifdef USE_INSTANCING\nsn=mat3(instanceMatrix)*sn;\n#endif\nvSn=normalize(sn);');
    s.fragmentShader='uniform float uF,uRimP;uniform vec3 uRimC;varying vec3 vSn;varying vec2 vSc;\n'+
      s.fragmentShader
        .replace('#include <color_fragment>','#include <color_fragment>\nif(vSc.y>.5&&vSc.x<uF&&mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*2.,4.)>.5)discard;\ndiffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.299,.587,.114))),diffuseColor.rgb,1.08);')
        .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{vec3 vN=normalize(normal);vec3 vV=normalize(vViewPosition);float fres=pow(1.-clamp(abs(dot(vN,vV)),0.,1.),2.4);float upBias=smoothstep(-.2,.9,vSn.y+.42);totalEmissiveRadiance+=uRimC*fres*upBias*uRimP*1.2;}');
  };
  m.customProgramCacheKey=()=>'studio2_'+(fade?1:0);
  return m;
};

// K.surf now attaches real Sobel normalMap + roughnessMap for physically-based micro-specular lighting!
K.surf=(kind,color,size=3,amt=1,o={})=>{
  const mat=new T.MeshStandardMaterial({
    color,
    roughness:kind==='road'?.78:kind==='paver'?.82:.88,
    ...o
  });
  return skin(mat,kind,size,amt,false,kind==='paver'?.5:kind==='road'?.32:.25);
};

// --- soft contact blob shadow ---
let blobMat;
K.blob=(r=1,op=.34,parent)=>{
  if(!blobMat){
    const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
    const g=x.createRadialGradient(32,32,4,32,32,30);
    g.addColorStop(0,'rgba(18,10,6,.72)');g.addColorStop(.55,'rgba(18,10,6,.28)');g.addColorStop(1,'rgba(18,10,6,0)');
    x.fillStyle=g;x.fillRect(0,0,64,64);
    const t=new T.CanvasTexture(c);
    blobMat=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  }
  const m=new T.Mesh(new T.PlaneGeometry(r*2,r*2),op===.34?blobMat:Object.assign(blobMat.clone(),{opacity:op/.34}));
  m.rotation.x=-Math.PI/2;m.position.y=.025;m.renderOrder=1;
  if(parent)parent.add(m);
  return m;
};

let flashEl;
K.flash=(col='#fff',dur=.22,op=.32)=>{
  if(K.calm)return;
  if(!flashEl){flashEl=document.createElement('div');flashEl.id='fxFlash';document.body.append(flashEl)}
  flashEl.style.background=col;flashEl.style.transition='none';flashEl.style.opacity=op;
  requestAnimationFrame(()=>{flashEl.style.transition=`opacity ${dur}s ease-out`;flashEl.style.opacity=0});
};

// =============================================================================
// 2. MULTI-PASS HDR POST-PROCESSING BACKBONE (Selective Bloom + ACES + LUT + Grain)
// =============================================================================
let postPipe=null;
K.post={
  enabled:true,
  bloom:.2,
  threshold:1,
  exposure:1.08,
  grain:.022,
  vignette:.26,
  saturation:1.08,
  contrast:1.04,
  set(o={}){Object.assign(K.post,o);postPipe?.sync()}
};
function initPost(r,w,h){
  const isGL2=r.capabilities.isWebGL2;
  const rtOpts={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat};
  const rtScene=new T.WebGLRenderTarget(w,h,{...rtOpts,samples:isGL2?4:0});
  const bw=Math.max(2,w>>2),bh=Math.max(2,h>>2);
  const rtA=new T.WebGLRenderTarget(bw,bh,rtOpts);
  const rtB=new T.WebGLRenderTarget(bw,bh,rtOpts);
  const fsCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const fsGeo=new T.PlaneGeometry(2,2);
  const vsh='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';

  // Pass 1: Bright-pass extraction with soft knee
  const mExtract=new T.ShaderMaterial({
    uniforms:{tDiff:{value:null},uThresh:{value:K.post.threshold}},
    vertexShader:vsh,
    fragmentShader:`uniform sampler2D tDiff;uniform float uThresh;varying vec2 vUv;
    void main(){
      vec3 c=texture2D(tDiff,vUv).rgb;
      float l=max(c.r,max(c.g,c.b));
      float k=smoothstep(uThresh-.18,uThresh+.35,l);
      gl_FragColor=vec4(c*k,1.);
    }`
  });
  // Pass 2 & 3: Separable 9-tap Gaussian blur
  const mBlur=new T.ShaderMaterial({
    uniforms:{tDiff:{value:null},uDir:{value:new T.Vector2(1/bw,0)}},
    vertexShader:vsh,
    fragmentShader:`uniform sampler2D tDiff;uniform vec2 uDir;varying vec2 vUv;
    void main(){
      vec3 s=texture2D(tDiff,vUv).rgb*0.227027;
      s+=texture2D(tDiff,vUv+uDir*1.3846).rgb*0.316216;
      s+=texture2D(tDiff,vUv-uDir*1.3846).rgb*0.316216;
      s+=texture2D(tDiff,vUv+uDir*3.2308).rgb*0.070270;
      s+=texture2D(tDiff,vUv-uDir*3.2308).rgb*0.070270;
      gl_FragColor=vec4(s,1.);
    }`
  });
  // Pass 4: Filmic ACES Composite + Bloom + Split-Tone Cinema Grade + Vignette + Micro Grain
  const mComp=new T.ShaderMaterial({
    uniforms:{
      tScene:{value:rtScene.texture},tBloom:{value:rtA.texture},
      uBloom:{value:K.post.bloom},uExp:{value:K.post.exposure},
      uGrain:{value:K.post.grain},uVig:{value:K.post.vignette},
      uSat:{value:K.post.saturation},uCon:{value:K.post.contrast},uTime:K.skyTime
    },
    vertexShader:vsh,
    fragmentShader:`uniform sampler2D tScene,tBloom;uniform float uBloom,uExp,uGrain,uVig,uSat,uCon,uTime;varying vec2 vUv;
    vec3 aces(vec3 x){return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.,1.);}
    float rand(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    void main(){
      vec2 d=vUv-0.5;
      float r2=dot(d,d);
      // subtle optical lens dispersion at outer corners
      vec2 ca=d*r2*0.0045;
      vec3 col=vec3(
        texture2D(tScene,vUv+ca).r,
        texture2D(tScene,vUv).g,
        texture2D(tScene,vUv-ca).b
      );
      vec3 bloom=texture2D(tBloom,vUv).rgb;
      col+=bloom*uBloom;
      col*=uExp;
      col=aces(col);
      // subtle cinema split-toning (warm golden highlights, cool shadows)
      float luma=dot(col,vec3(.299,.587,.114));
      col+=mix(vec3(-.012,-.004,.018),vec3(.018,.008,-.008),smoothstep(.15,.85,luma));
      // saturation & gentle S-curve contrast
      col=mix(vec3(luma),col,uSat);
      col=(col-0.5)*uCon+0.5;
      // optical vignette + fine camera grain
      col*=1.-r2*uVig*1.6;
      col+=(rand(vUv*800.+fract(uTime))-.5)*uGrain;
      gl_FragColor=vec4(pow(max(col,0.),vec3(1./2.2)),1.);
    }`
  });
  const fsMesh=new T.Mesh(fsGeo,mExtract),fsScene=new T.Scene();fsScene.add(fsMesh);
  const pipe={
    rtScene,rtA,rtB,
    sync(){
      mExtract.uniforms.uThresh.value=K.post.threshold;
      mComp.uniforms.uBloom.value=K.post.bloom;
      mComp.uniforms.uExp.value=K.post.exposure;
      mComp.uniforms.uGrain.value=K.calm?0:K.post.grain;
      mComp.uniforms.uVig.value=K.post.vignette;
      mComp.uniforms.uSat.value=K.post.saturation;
      mComp.uniforms.uCon.value=K.post.contrast;
    },
    resize(nw,nh){
      const pr=r.getPixelRatio(),rw=Math.max(2,nw*pr|0),rh=Math.max(2,nh*pr|0);
      rtScene.setSize(rw,rh);
      const nbw=Math.max(2,rw>>2),nbh=Math.max(2,rh>>2);
      rtA.setSize(nbw,nbh);rtB.setSize(nbw,nbh);
      pipe.bw=nbw;pipe.bh=nbh;
    },
    bw,bh,
    render(scene,cam){
      r.setRenderTarget(rtScene);r.render(scene,cam);
      // Extract bright highlights
      fsMesh.material=mExtract;mExtract.uniforms.tDiff.value=rtScene.texture;
      r.setRenderTarget(rtA);r.render(fsScene,fsCam);
      // Separable Gaussian blur H -> V (2 iterations for silky wide halation)
      fsMesh.material=mBlur;
      for(let i=0;i<2;i++){
        mBlur.uniforms.tDiff.value=rtA.texture;mBlur.uniforms.uDir.value.set((i?2.2:1.2)/pipe.bw,0);
        r.setRenderTarget(rtB);r.render(fsScene,fsCam);
        mBlur.uniforms.tDiff.value=rtB.texture;mBlur.uniforms.uDir.value.set(0,(i?2.2:1.2)/pipe.bh);
        r.setRenderTarget(rtA);r.render(fsScene,fsCam);
      }
      // Final filmic composite to screen
      fsMesh.material=mComp;
      r.setRenderTarget(null);r.render(fsScene,fsCam);
    }
  };
  return pipe;
}

// --- atmospheric drifting dust motes / petals / fireflies ---
let motes;
function addMotes(scene,isNight){
  if(K.calm)return;
  const N=56,pos=new Float32Array(N*3),col=new Float32Array(N*3),c=new T.Color();
  const pal=isNight?['#ffcf70','#ffe6a3','#8cb8ff']:['#ffe8b0','#ffc2d8','#fff5d6'];
  for(let i=0;i<N;i++){
    pos[i*3]=(Math.random()-.5)*28;pos[i*3+1]=.7+Math.random()*6.5;pos[i*3+2]=(Math.random()-.5)*28;
    c.set(pal[i%pal.length]);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b;
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));
  const cv=document.createElement('canvas');cv.width=cv.height=32;const cx=cv.getContext('2d');
  const gr=cx.createRadialGradient(16,16,2,16,16,15);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.5,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');
  cx.fillStyle=gr;cx.fillRect(0,0,32,32);
  const m=new T.Points(g,new T.PointsMaterial({size:isNight?.14:.16,map:new T.CanvasTexture(cv),vertexColors:true,transparent:true,opacity:isNight?.65:.5,depthWrite:false,blending:T.AdditiveBlending}));
  m.frustumCulled=false;scene.add(m);motes={m,pos,N,isNight};
}

// =============================================================================
// 3. PHYSICAL SKY, HDR IBL ENVIRONMENT & 3-POINT LIGHTING RIG
// =============================================================================
K.setEnvironment=tex=>{
  if(!K.renderer||!K.scene)return;
  const pm=new T.PMREMGenerator(K.renderer);
  const env=pm.fromEquirectangular(tex).texture;
  pm.dispose();
  K.scene.environment=env;
  for(const k of['shiny','glass','clear','smooth'])kinds[k].envMap=env;
};

K.start=(o={})=>{
  const canvas=document.createElement('canvas');canvas.id='view';document.body.prepend(canvas);
  const r=K.renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  r.shadowMap.enabled=o.shadow!==false;r.shadowMap.type=T.PCFSoftShadowMap;
  // Keep linear HDR values into the post-processing pipeline; ACES runs in compositor!
  r.toneMapping=K.post.enabled?T.NoToneMapping:T.ACESFilmicToneMapping;
  r.toneMappingExposure=o.exposure||1.06;
  K.post.exposure=o.exposure||1.06;
  const s=K.scene=new T.Scene();s.background=new T.Color(o.sky||'#9fd8f0');if(o.fog)s.fog=new T.Fog(o.sky||'#9fd8f0',...o.fog);
  const c=K.camera=new T.PerspectiveCamera(o.fov||50,1,.1,400);
  K.rimColor.value.set(o.rimColor||o.sunColor||'#ffd6a0');
  K.rimPower.value=o.rimPower??0.22;
  K.aoStrength.value=o.ao??0.28;
  let isNight=false;
  const makeSkyMat=(skyHex,topHex,glowHex,sunVec,nightFlag)=>new T.ShaderMaterial({
    uniforms:{
      a:{value:new T.Color(skyHex)},b:{value:new T.Color(topHex)},g:{value:new T.Color(glowHex)},
      d:{value:new T.Vector3(...sunVec).normalize()},uT:K.skyTime,uNight:{value:nightFlag?1.0:0.0}
    },
    side:T.BackSide,depthWrite:false,depthTest:false,fog:false,toneMapped:false,
    vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}',
    fragmentShader:`uniform vec3 a,b,g,d;uniform float uT,uNight;varying vec3 v;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
    void main(){
      vec3 n=normalize(v);
      float h=smoothstep(.0,.48,n.y);
      vec3 c=mix(a,b,h);
      float sunDot=max(dot(n,d),0.);
      c=mix(c,g*1.35,pow(sunDot,4.2)*.82);
      if(uNight<.5){
        float disc=smoothstep(.9960,.9990,sunDot);
        c+=g*disc*2.2;
        if(n.y>.03){
          vec2 uv=n.xz/(n.y+.18)*1.35+vec2(uT*.012,uT*.004);
          float cl=noise(uv)*0.62+noise(uv*2.3+4.1)*0.28+noise(uv*4.8-1.7)*0.10;
          float mask=smoothstep(.52,.78,cl)*smoothstep(.03,.20,n.y)*smoothstep(.88,.32,n.y);
          vec3 clCol=mix(vec3(1.,.95,.88),g*1.25,.6);
          c=mix(c,clCol,mask*.46);
        }
      } else if(n.y>.05){
        vec2 st=floor(n.xz/(n.y+.35)*145.);
        float sh=hash(st);
        if(sh>.991){float tw=.55+.45*sin(uT*2.8+sh*90.);c+=vec3(1.1,1.15,1.3)*tw*smoothstep(.05,.25,n.y);}
        vec2 uv=n.xz/(n.y+.25)*1.2+vec2(uT*.008,0.);
        float cl=noise(uv)*0.6+noise(uv*2.1)*0.4;
        c=mix(c,a*1.22,smoothstep(.58,.82,cl)*smoothstep(.05,.25,n.y)*.24);
      }
      gl_FragColor=vec4(c,1.);
    }`
  });
  if(o.top){
    const tc=new T.Color(o.top);isNight=(tc.r*.3+tc.g*.59+tc.b*.11)<0.09;
    const dome=new T.Mesh(new T.SphereGeometry(200,32,20),makeSkyMat(o.sky,o.top,o.glow||o.sky,o.glowAt||o.sun||[8,16,6],isNight));
    dome.frustumCulled=false;dome.renderOrder=-10;s.add(dome);K.dome=dome;
  }
  // Bake the physical sky + sun + ground bounce into a true HDR PMREM environment map!
  {
    const e=new T.Scene();
    e.add(new T.Mesh(new T.SphereGeometry(20,24,16),makeSkyMat(o.sky||'#ffe2b8',o.top||o.sky||'#6fa9cf',o.glow||o.sunColor||'#fff5dc',o.sun||[8,16,6],isNight)));
    const gr=new T.Mesh(new T.SphereGeometry(19,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),new T.MeshBasicMaterial({color:o.hemiGround||'#8a6a5a',side:T.BackSide}));
    e.add(gr);
    const pm=new T.PMREMGenerator(r),env=pm.fromScene(e,.02).texture;pm.dispose();
    s.environment=env;
    for(const k of['shiny','glass','clear','smooth'])kinds[k].envMap=env;
  }
  // 3-Point Lighting Rig: Key Sun + Hemisphere GI + Warm/Cool Opposite Bounce Fill
  K.hemi=new T.HemisphereLight(o.hemiSky||'#ffffff',o.hemiGround||'#8a6a8a',(o.ambient??1.6)*.88);s.add(K.hemi);
  const sunPos=o.sun||[8,16,6];
  const d=K.sun=new T.DirectionalLight(o.sunColor||'#fff1d8',o.sunPower??2.7),b=o.shadowSize||22;
  d.position.set(...sunPos);d.castShadow=true;d.shadow.mapSize.set(2048,2048);
  Object.assign(d.shadow.camera,{left:-b,right:b,top:b,bottom:-b,near:1,far:90});d.shadow.bias=-.0005;d.shadow.normalBias=.035;s.add(d,d.target);
  K.bounce=new T.DirectionalLight(isNight?'#5674b8':'#ffcf9e',isNight?.42:.58);
  K.bounce.position.set(-sunPos[0]*.8,Math.max(4,sunPos[1]*.35),-sunPos[2]*.8);s.add(K.bounce);
  addMotes(s,isNight);
  postPipe=initPost(r,innerWidth||800,innerHeight||600);
  const fit=()=>{K.w=innerWidth;K.h=innerHeight;r.setPixelRatio(Math.min(devicePixelRatio||1,K.maxRatio));r.setSize(K.w,K.h,false);c.aspect=K.w/K.h;c.updateProjectionMatrix();postPipe?.resize(K.w,K.h);K.portrait=K.h>K.w;K.onresize?.()};
  K.fit=fit;addEventListener('resize',fit);fit();return K};
K.sunFollow=p=>{const q=K.sun._o||(K.sun._o=K.sun.position.clone());K.sun.position.copy(p).add(q);K.sun.target.position.copy(p)};

// =============================================================================
// 4. PHYSICAL PBR MATERIALS & DROP-IN HIGH-POLY GLB LOADER BACKBONE
// =============================================================================
const lib={},kinds={
  matte:skin(new T.MeshStandardMaterial({vertexColors:true,roughness:.84}),'plaster',2.2,.46,true),
  smooth:studioMat(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.56,metalness:.04,sheen:.35,sheenRoughness:.65,envMapIntensity:.55}),true),
  shiny:new T.MeshPhysicalMaterial({vertexColors:true,roughness:.18,metalness:.36,clearcoat:1.0,clearcoatRoughness:.06,envMapIntensity:1.4}),
  glow:new T.MeshBasicMaterial({vertexColors:true}),
  glass:new T.MeshPhysicalMaterial({vertexColors:true,roughness:.04,metalness:.12,ior:1.5,reflectivity:.95,clearcoat:1.0,envMapIntensity:1.6}),
  clear:new T.MeshPhysicalMaterial({vertexColors:true,roughness:.06,transparent:true,opacity:.42,depthWrite:false,ior:1.45,envMapIntensity:1.3})
};
K.mats=kinds;
const kindOf=m=>({'*':'glow','!':'shiny','%':'glass','~':'clear'})[m.name.slice(-1)]||'matte';
function bake(meshes){const by={};for(const m of meshes){const g=m.geometry.clone();g.deleteAttribute('uv');g.applyMatrix4(m.matrix);const c=m.material.color,n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3));(by[kindOf(m.material)]??=[]).push(g)}
  const o=new T.Group();for(const k in by){const me=new T.Mesh(by[k].length>1?T.BufferGeometryUtils.mergeGeometries(by[k]):by[k][0],kinds[k]);me.castShadow=k!=='glow'&&k!=='clear';me.receiveShadow=k!=='glow';o.add(me)}return o}

// Drop-in external high-poly photorealistic GLB loader (preserves baked PBR textures & skeletal animations!)
K.loadGLB=async(url,name,o={})=>{
  const gltf=await new T.GLTFLoader().loadAsync(url);
  const root=gltf.scene;
  root.traverse(m=>{if(m.isMesh){m.castShadow=o.shadow!==false;m.receiveShadow=true;if(m.material&&K.scene?.environment){m.material.envMapIntensity=o.envIntensity??1.15}}});
  if(o.scale)root.scale.setScalar(o.scale);
  root.animations=gltf.animations||[];
  if(name)lib[name]=root;
  return root;
};

// =============================================================================
// 5. SCULPTED STYLIZED CHARACTERS, AUTO, COW, DOG & LUSH BENGALURU TREES
// =============================================================================
function sculptGroup(buckets){
  const g=new T.Group();
  for(const k in buckets){
    const arr=buckets[k];if(!arr.length)continue;
    const geo=arr.length>1?T.BufferGeometryUtils.mergeGeometries(arr):arr[0];
    const me=new T.Mesh(geo,kinds[k]);
    me.castShadow=k!=='glow'&&k!=='clear';me.receiveShadow=k!=='glow';
    g.add(me);
  }
  return g;
}
function addGeo(buckets,kind,geo,col,pos,rot,scl,gradBot){
  const g=geo.index?geo.toNonIndexed():geo.clone();
  g.deleteAttribute('uv');
  const m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(...(rot||[0,0,0])),p=new T.Vector3(...(pos||[0,0,0])),s=new T.Vector3(...(scl||[1,1,1]));
  q.setFromEuler(e);m.compose(p,q,s);g.applyMatrix4(m);
  const pa=g.attributes.position,n=pa.count,a=new Float32Array(n*3),cTop=new T.Color(col),cBot=gradBot?new T.Color(gradBot):null;
  let yMin=1e9,yMax=-1e9;
  if(cBot){for(let i=0;i<n;i++){const y=pa.getY(i);if(y<yMin)yMin=y;if(y>yMax)yMax=y}}
  const tmp=new T.Color();
  for(let i=0;i<n;i++){
    if(cBot&&yMax>yMin){tmp.copy(cBot).lerp(cTop,(pa.getY(i)-yMin)/(yMax-yMin));a.set([tmp.r,tmp.g,tmp.b],i*3)}
    else a.set([cTop.r,cTop.g,cTop.b],i*3);
  }
  g.setAttribute('color',new T.BufferAttribute(a,3));
  (buckets[kind]??=[]).push(g);
}

function buildPerson(cfg){
  const root=new T.Group(),body={};
  const sk=cfg.skin||'#c98656',skD=cfg.skinD||'#a96a3e',top=cfg.top,topD=cfg.topD||top,leg=cfg.leg,shoe=cfg.shoe||'#2a2220',hair=cfg.hair||'#1d1716';
  const pts=[new T.Vector2(.01,.72),new T.Vector2(.19,.74),new T.Vector2(.21,.84),new T.Vector2(.18,.98),new T.Vector2(.23,1.22),new T.Vector2(.24,1.33),new T.Vector2(.12,1.38),new T.Vector2(.07,1.42)];
  const torso=new T.LatheGeometry(pts,16);torso.scale(1.06,1,.74);
  addGeo(body,'smooth',torso,top,[0,0,0],null,null,topD);
  addGeo(body,'smooth',new T.CylinderGeometry(.205,.21,.055,16),cfg.belt||'#2c221e',[0,.84,0],null,[1.06,1,.76]);
  addGeo(body,'smooth',new T.TorusGeometry(.105,.028,8,16),cfg.collar||top,[0,1.36,.01],[Math.PI/2,0,0],[1.1,.85,1]);
  if(cfg.saree){
    addGeo(body,'smooth',new T.CapsuleGeometry(.065,.46,6,10),cfg.saree,[0,1.12,.14],[0,0,-.56],[1,1,.45],cfg.sareeD||cfg.saree);
    addGeo(body,'smooth',new T.CylinderGeometry(.22,.26,.42,16),cfg.leg,[0,.56,0],null,[1.02,1,.82],cfg.sareeD||cfg.leg);
  }
  if(cfg.pack){
    addGeo(body,'smooth',new T.RoundedBoxGeometry(.34,.42,.18,3,.05),cfg.pack,[0,1.08,-.23],null,null,'#8f2424');
    addGeo(body,'smooth',new T.RoundedBoxGeometry(.24,.18,.07,2,.03),'#f2b705',[0,.97,-.33]);
    for(const sx of[-.14,.14])addGeo(body,'smooth',new T.CapsuleGeometry(.024,.32,4,8),'#3b2a26',[sx,1.12,.14],[.15,0,0]);
  }
  if(cfg.police){
    for(const sx of[-.22,.22])addGeo(body,'shiny',new T.BoxGeometry(.1,.025,.06),'#242830',[sx,1.37,0]);
    addGeo(body,'shiny',new T.CylinderGeometry(.032,.032,.015,10),'#f6c445',[.09,1.22,.175],[Math.PI/2,0,0]);
  }
  if(cfg.stripe){
    addGeo(body,'glow',new T.BoxGeometry(.34,.05,.02),'#e8f8ff',[0,1.14,.185]);
    addGeo(body,'glow',new T.BoxGeometry(.34,.05,.02),'#e8f8ff',[0,1.14,-.185]);
  }
  root.add(sculptGroup(body));

  const hd={};
  addGeo(hd,'smooth',new T.CylinderGeometry(.068,.078,.11,12),sk,[0,.05,0],null,null,skD);
  addGeo(hd,'smooth',new T.SphereGeometry(.195,18,14),sk,[0,.25,0],null,[.93,1.07,.95],skD);
  for(const sx of[-.175,.175])addGeo(hd,'smooth',new T.SphereGeometry(.042,10,8),sk,[sx,.24,-.01],null,[.6,1.1,.8]);
  addGeo(hd,'smooth',new T.SphereGeometry(.028,8,8),sk,[0,.23,.185],null,[.85,.9,1.2]);
  for(const sx of[-.068,.068]){
    addGeo(hd,'smooth',new T.SphereGeometry(.032,10,8),'#ffffff',[sx,.265,.162],null,[1.05,1.12,.55]);
    addGeo(hd,'shiny',new T.SphereGeometry(.021,10,8),'#1b1412',[sx,.265,.178],null,[1,1.05,.55]);
    addGeo(hd,'glow',new T.SphereGeometry(.008,6,6),'#ffffff',[sx+.009,.274,.188]);
    addGeo(hd,'smooth',new T.CapsuleGeometry(.011,.042,4,6),hair,[sx,.318,.168],[0,0,Math.PI/2+(sx>0?-.12:.12)]);
  }
  if(cfg.stache){
    for(const sx of[-.038,.038])addGeo(hd,'smooth',new T.CapsuleGeometry(.018,.045,4,8),hair,[sx,.188,.182],[0,0,Math.PI/2+(sx>0?-.28:.28)]);
  }else{
    addGeo(hd,'smooth',new T.CapsuleGeometry(.009,.042,4,6),'#7a3a2e',[0,.176,.176],[0,0,Math.PI/2]);
  }
  if(cfg.glasses){
    for(const sx of[-.068,.068])addGeo(hd,'shiny',new T.TorusGeometry(.044,.008,6,16),'#d4af37',[sx,.265,.186]);
    addGeo(hd,'shiny',new T.BoxGeometry(.05,.009,.009),'#d4af37',[0,.268,.186]);
  }
  if(cfg.style==='helmet'){
    addGeo(hd,'shiny',new T.SphereGeometry(.228,18,14),cfg.helmet||'#f26a1b',[0,.28,-.01],null,[1.02,1.04,1.05]);
    addGeo(hd,'glass',new T.CylinderGeometry(.215,.215,.11,16,1,false,-1.1,2.2),'#18222e',[0,.26,.045]);
  }else if(cfg.style==='cap'){
    addGeo(hd,'smooth',new T.SphereGeometry(.206,16,12,0,Math.PI*2,0,Math.PI*.58),cfg.cap||'#1d3d6e',[0,.28,0],null,[.98,1.02,1.02]);
    addGeo(hd,'smooth',new T.CylinderGeometry(.17,.19,.028,14,1,false,-.9,1.8),cfg.cap||'#1d3d6e',[0,.33,.15],[.14,0,0],[1.05,1,1.15]);
    if(cfg.police)addGeo(hd,'shiny',new T.SphereGeometry(.024,8,8),'#f6c445',[0,.37,.195]);
  }else if(cfg.style==='bun'){
    addGeo(hd,'smooth',new T.SphereGeometry(.205,16,12,0,Math.PI*2,0,Math.PI*.62),hair,[0,.27,-.015],null,[.97,1.04,1.02]);
    addGeo(hd,'smooth',new T.SphereGeometry(.105,12,10),hair,[0,.23,-.21]);
    addGeo(hd,'smooth',new T.TorusGeometry(.095,.026,8,16),'#fffaf0',[0,.23,-.19],[.2,0,0]);
    for(const sx of[-.175,.175])addGeo(hd,'shiny',new T.SphereGeometry(.022,8,8),'#f6c445',[sx,.18,-.01]);
  }else if(cfg.style==='uncle'){
    addGeo(hd,'smooth',new T.TorusGeometry(.16,.055,8,16,Math.PI*1.35),hair,[0,.31,-.02],[Math.PI/2,0,Math.PI*.82]);
  }else{
    addGeo(hd,'smooth',new T.SphereGeometry(.205,16,12,0,Math.PI*2,0,Math.PI*.58),hair,[0,.275,-.01],null,[.98,1.05,1.02]);
    addGeo(hd,'smooth',new T.SphereGeometry(.105,12,10),hair,[.04,.41,.07],null,[1.3,.65,.9]);
    if(cfg.band)addGeo(hd,'smooth',new T.TorusGeometry(.19,.022,6,18),cfg.band,[0,.34,0],[Math.PI/2,0,0],[.98,1.02,1]);
  }
  const headG=sculptGroup(hd);headG.name='part:head';headG.position.set(0,1.42,0);root.add(headG);

  for(const [nm,sx]of[['arm_l',-.33],['arm_r',.33]]){
    const a={};
    addGeo(a,'smooth',new T.SphereGeometry(.078,10,8),top,[0,0,0]);
    addGeo(a,'smooth',new T.CapsuleGeometry(.066,.18,6,10),top,[0,-.13,0],null,null,topD);
    addGeo(a,'smooth',new T.CapsuleGeometry(.052,.22,6,10),cfg.longSleeve?top:sk,[0,-.35,0],null,null,cfg.longSleeve?topD:skD);
    addGeo(a,'smooth',new T.SphereGeometry(.056,10,8),cfg.glove||sk,[0,-.52,0],null,[.9,1.05,1.1]);
    const ag=sculptGroup(a);ag.name='part:'+nm;ag.position.set(sx,1.33,0);root.add(ag);
  }
  for(const [nm,sx]of[['leg_l',-.12],['leg_r',.12]]){
    const l={};
    addGeo(l,'smooth',new T.CapsuleGeometry(.082,.44,6,10),leg,[0,-.31,0]);
    if(cfg.pads)addGeo(l,'smooth',new T.RoundedBoxGeometry(.16,.34,.11,2,.03),'#f8f5ee',[0,-.46,.07]);
    addGeo(l,'smooth',new T.RoundedBoxGeometry(.14,.10,.26,3,.04),shoe,[0,-.70,.05]);
    addGeo(l,'smooth',new T.BoxGeometry(.145,.028,.265),'#f2ece0',[0,-.745,.05]);
    const lg=sculptGroup(l);lg.name='part:'+nm;lg.position.set(sx,.76,0);root.add(lg);
  }
  return root;
}

function buildTree(isPink){
  const b={},R=rng(isPink?401:709);
  const bark='#5c4030',barkD='#3a251a';
  addGeo(b,'smooth',new T.CylinderGeometry(.17,.30,2.35,10),bark,[0,1.15,0],null,null,barkD);
  const boughs=[[0,.48,0,1.5,.11,.16],[2.1,.52,.1,1.35,.10,.15],[4.1,.46,-.1,1.4,.10,.15],[5.5,.38,.05,1.2,.09,.13]];
  for(const[ang,tilt,dy,len,r1,r2]of boughs){
    const cx=Math.cos(ang)*len*.42,cz=Math.sin(ang)*len*.42;
    addGeo(b,'smooth',new T.CylinderGeometry(r1,r2,len,8),bark,[cx,2.05+dy+len*.32,cz],[Math.sin(ang)*tilt,0,-Math.cos(ang)*tilt],null,barkD);
  }
  const topC=isPink?'#ffc9e0':'#82cc52',midC=isPink?'#ea72a6':'#449448',botC=isPink?'#a63868':'#215734';
  const puffs=[
    [0,3.85,0,1.18],[.88,3.42,.48,.92],[-.92,3.45,.42,.95],[.45,3.48,-.86,.90],[-.68,3.38,-.76,.88],
    [1.22,3.02,-.28,.78],[-1.18,3.08,-.15,.80],[.15,3.15,1.12,.82],[-.22,3.08,-1.10,.76],
    [.62,3.95,.32,.74],[-.58,3.92,-.25,.72],[.25,4.18,-.18,.68],[-.35,3.68,.78,.72],[.82,3.65,-.55,.70],
    [0,3.12,0,.95],[.98,2.95,.68,.62],[-.98,2.95,.62,.62],[.45,2.98,-1.05,.62]
  ];
  for(const[px,py,pz,r]of puffs){
    const cHi=py>3.6?topC:midC;
    addGeo(b,'smooth',new T.SphereGeometry(r,11,9),cHi,[px,py,pz],[0,R()*6,0],[1.14,.78,1.14],botC);
  }
  if(isPink){
    for(let i=0;i<14;i++){
      const a=R()*6.28,d=.45+R()*1.35;
      addGeo(b,'smooth',new T.CircleGeometry(.06+R()*.05,6),'#ffa8cc',[Math.cos(a)*d,.02,Math.sin(a)*d],[-Math.PI/2,0,R()*6]);
    }
  }
  return sculptGroup(b);
}

function buildAuto(){
  const root=new T.Group(),b={};
  const grn='#147a43',grnD='#0b4f2b',yel='#f7bd16',yelD='#cc8e08',blk='#22201e',chr='#d4dce2';
  // Automotive clearcoat green body shell + nose fairing
  addGeo(b,'shiny',new T.RoundedBoxGeometry(1.26,.54,2.15,3,.10),grn,[0,.56,-.06],null,null,grnD);
  addGeo(b,'shiny',new T.RoundedBoxGeometry(1.06,.56,.62,3,.14),grn,[0,.60,.96],null,null,grnD);
  for(const sx of[-.635,.635])addGeo(b,'shiny',new T.BoxGeometry(.02,.08,1.75),yel,[sx,.76,-.18]);
  addGeo(b,'smooth',new T.RoundedBoxGeometry(1.24,.28,1.35,3,.06),yel,[0,.96,-.42],null,null,yelD);
  addGeo(b,'smooth',new T.RoundedBoxGeometry(1.28,.18,1.98,4,.08),yel,[0,1.74,-.16],null,null,yelD);
  for(const[px,pz]of[[-.54,.72],[.54,.72],[-.56,-.22],[.56,-.22],[-.56,-1.05],[.56,-1.05]]){
    addGeo(b,'shiny',new T.CylinderGeometry(.026,.026,.88,8),blk,[px,1.32,pz]);
  }
  addGeo(b,'glass',new T.BoxGeometry(.96,.52,.04),'#2b4557',[0,1.26,.86],[-.22,0,0]);
  addGeo(b,'shiny',new T.BoxGeometry(1.04,.05,.06),blk,[0,1.52,.80]);
  addGeo(b,'shiny',new T.BoxGeometry(1.04,.05,.06),blk,[0,1.00,.92]);
  for(const sx of[-.34,.34]){
    addGeo(b,'shiny',new T.CylinderGeometry(.11,.12,.09,14),chr,[sx,.68,1.26],[Math.PI/2,0,0]);
    addGeo(b,'glow',new T.SphereGeometry(.088,10,8),'#fff8d6',[sx,.68,1.30],null,[1,1,.4]);
    addGeo(b,'glow',new T.BoxGeometry(.10,.05,.04),'#ff9922',[sx*1.32,.80,1.24]);
  }
  for(const sx of[-.44,.44])addGeo(b,'glow',new T.BoxGeometry(.14,.08,.04),'#ff3b30',[sx,.58,-1.14]);
  addGeo(b,'shiny',new T.CylinderGeometry(.035,.035,1.22,8),chr,[0,.34,-1.18],[0,0,Math.PI/2]);
  addGeo(b,'smooth',new T.TorusGeometry(.19,.07,8,16),blk,[0,.56,-1.18]);
  addGeo(b,'smooth',new T.RoundedBoxGeometry(1.02,.18,.48,2,.04),'#7a1c1c',[0,.64,-.62]);
  addGeo(b,'smooth',new T.RoundedBoxGeometry(1.02,.46,.14,2,.04),'#691616',[0,.90,-.86]);
  addGeo(b,'shiny',new T.BoxGeometry(.12,.14,.10),'#e6b83a',[.34,.98,.64]);
  addGeo(b,'shiny',new T.CylinderGeometry(.02,.02,.52,8),blk,[0,.96,.68],[0,0,Math.PI/2]);
  for(const sx of[-.66,.66])addGeo(b,'shiny',new T.RoundedBoxGeometry(.10,.07,.04,2,.015),blk,[sx,1.24,.82]);
  root.add(sculptGroup(b));

  for(const[nm,pos]of[['wheel_f',[0,.27,1.02]],['wheel_l',[-.6,.27,-.62]],['wheel_r',[.6,.27,-.62]]]){
    const w={};
    addGeo(w,'smooth',new T.TorusGeometry(.18,.085,10,18),'#1e1d1c',[0,0,0],[0,Math.PI/2,0]);
    addGeo(w,'shiny',new T.CylinderGeometry(.12,.12,.11,12),chr,[0,0,0],[0,0,Math.PI/2]);
    const wg=sculptGroup(w);wg.name='part:'+nm;wg.position.set(...pos);root.add(wg);
  }
  return root;
}

function buildCow(){
  const root=new T.Group(),b={};
  const cr='#f7efe2',crD='#d8c7ae',br='#8c4e2a';
  addGeo(b,'smooth',new T.CapsuleGeometry(.36,.82,10,16),cr,[0,.92,0],[Math.PI/2,0,0],[.95,1,1.02],crD);
  addGeo(b,'smooth',new T.SphereGeometry(.26,12,10),cr,[0,1.24,.36],null,[.85,.95,1.1],crD);
  addGeo(b,'smooth',new T.SphereGeometry(.28,12,10),br,[.16,.96,-.12],null,[.9,.85,1.2]);
  addGeo(b,'smooth',new T.SphereGeometry(.22,12,10),br,[-.18,1.02,.28],null,[.85,.85,1.05]);
  addGeo(b,'smooth',new T.TorusGeometry(.24,.04,8,16),'#c92a2a',[0,1.08,.56],[.35,0,0]);
  addGeo(b,'shiny',new T.SphereGeometry(.055,10,8),'#f2be22',[0,.84,.68]);
  root.add(sculptGroup(b));

  const hd={};
  addGeo(hd,'smooth',new T.SphereGeometry(.21,14,12),cr,[0,.02,.04],null,[.92,.95,1.25],crD);
  addGeo(hd,'smooth',new T.RoundedBoxGeometry(.22,.16,.22,3,.06),'#e8a898',[0,-.04,.26]);
  for(const sx of[-.05,.05])addGeo(hd,'smooth',new T.SphereGeometry(.022,6,6),'#5c352d',[sx,-.03,.36]);
  for(const sx of[-.14,.14]){
    addGeo(hd,'smooth',new T.SphereGeometry(.034,8,8),'#ffffff',[sx,.06,.16]);
    addGeo(hd,'shiny',new T.SphereGeometry(.024,8,8),'#1b1412',[sx,.06,.182]);
    addGeo(hd,'smooth',new T.CapsuleGeometry(.04,.14,6,8),br,[sx*1.55,.06,-.02],[0,0,sx>0?-1.1:1.1],[1,1,.5]);
    addGeo(hd,'smooth',new T.TorusGeometry(.12,.025,6,12,1.6),'#e8dec8',[sx*.85,.20,-.02],[0,sx>0?-.5:.5,sx>0?-.3:Math.PI+.3]);
  }
  const hg=sculptGroup(hd);hg.name='part:head';hg.position.set(0,1.18,.78);root.add(hg);

  for(const[nm,pos]of[['leg0',[-.24,.6,.5]],['leg1',[.24,.6,.5]],['leg2',[-.24,.6,-.5]],['leg3',[.24,.6,-.5]]]){
    const l={};
    addGeo(l,'smooth',new T.CapsuleGeometry(.072,.44,6,10),cr,[0,-.26,0],null,null,crD);
    addGeo(l,'smooth',new T.CylinderGeometry(.068,.075,.09,10),'#2b221e',[0,-.55,0]);
    const lg=sculptGroup(l);lg.name='part:'+nm;lg.position.set(...pos);root.add(lg);
  }
  const tl={};
  addGeo(tl,'smooth',new T.CapsuleGeometry(.026,.46,6,8),cr,[0,-.26,-.05],[.22,0,0]);
  addGeo(tl,'smooth',new T.SphereGeometry(.055,8,8),br,[0,-.52,-.11],null,[.8,1.5,.8]);
  const tg=sculptGroup(tl);tg.name='part:tail';tg.position.set(0,1.16,-.72);root.add(tg);
  return root;
}

function buildDog(){
  const root=new T.Group(),b={};
  const fur='#cf8d4a',furD='#a3652b',cr='#f5dfc0';
  addGeo(b,'smooth',new T.CapsuleGeometry(.17,.42,8,14),fur,[0,.42,0],[Math.PI/2,0,0],[.92,1,1],furD);
  addGeo(b,'smooth',new T.SphereGeometry(.14,10,8),cr,[0,.42,.22]);
  addGeo(b,'smooth',new T.TorusGeometry(.125,.022,6,14),'#d93829',[0,.49,.28],[.4,0,0]);
  root.add(sculptGroup(b));

  const hd={};
  addGeo(hd,'smooth',new T.SphereGeometry(.135,12,10),fur,[0,.03,.03],null,[.95,.95,1.1],furD);
  addGeo(hd,'smooth',new T.CapsuleGeometry(.055,.09,6,8),cr,[0,-.02,.15],[Math.PI/2,0,0]);
  addGeo(hd,'shiny',new T.SphereGeometry(.028,8,8),'#1e1715',[0,-.005,.21]);
  for(const sx of[-.068,.068]){
    addGeo(hd,'smooth',new T.SphereGeometry(.022,8,8),'#ffffff',[sx,.055,.11]);
    addGeo(hd,'shiny',new T.SphereGeometry(.016,8,8),'#1b1412',[sx,.055,.124]);
    addGeo(hd,'smooth',new T.ConeGeometry(.045,.13,8),furD,[sx*1.45,.11,-.02],[.2,0,sx>0?-.45:.45]);
  }
  const hg=sculptGroup(hd);hg.name='part:head';hg.position.set(0,.566,.374);root.add(hg);

  for(const[nm,pos]of[['leg0',[-.115,.288,.24]],['leg1',[.115,.288,.24]],['leg2',[-.115,.288,-.24]],['leg3',[.115,.288,-.24]]]){
    const l={};
    addGeo(l,'smooth',new T.CapsuleGeometry(.042,.20,6,8),fur,[0,-.13,0],null,null,furD);
    addGeo(l,'smooth',new T.SphereGeometry(.045,8,6),cr,[0,-.25,.02],null,[1,.7,1.2]);
    const lg=sculptGroup(l);lg.name='part:'+nm;lg.position.set(...pos);root.add(lg);
  }
  const tl={};
  addGeo(tl,'smooth',new T.CapsuleGeometry(.022,.22,6,8),fur,[0,.08,-.08],[-.8,0,0]);
  const tg=sculptGroup(tl);tg.name='part:tail';tg.position.set(0,.557,-.346);root.add(tg);
  return root;
}

function enhanceLibrary(){
  lib.man=buildPerson({top:'#2b78a8',topD:'#1d567c',leg:'#2a3345',collar:'#e6f2fa',shoe:'#2b2625'});
  lib.woman=buildPerson({top:'#cf326c',topD:'#991f4d',leg:'#8a1c4a',saree:'#f5c142',sareeD:'#c48a14',style:'bun',skin:'#c47f50',skinD:'#a06238',shoe:'#592a1e'});
  lib.student=buildPerson({top:'#eb9c26',topD:'#bf7712',leg:'#2d4870',collar:'#fff7e6',pack:'#cf332b',shoe:'#e6e0d4'});
  lib.uncle=buildPerson({top:'#f5eedc',topD:'#d6cbb2',leg:'#4a4642',hair:'#b8bcc2',style:'uncle',stache:true,glasses:true,skin:'#c27f52',skinD:'#9e623a',shoe:'#4a3222'});
  lib.batter=buildPerson({top:'#f7f3e8',topD:'#dcd5c2',leg:'#f2ede0',collar:'#1d6b42',style:'cap',cap:'#1b4275',pads:true,glove:'#f7f3e8',shoe:'#2c3d59'});
  lib.bowler=buildPerson({top:'#1c8c58',topD:'#12613b',leg:'#223342',collar:'#f6c445',band:'#f6c445',shoe:'#d94136'});
  lib.rider=buildPerson({top:'#f2651f',topD:'#bd460e',leg:'#282c36',style:'helmet',helmet:'#f2651f',longSleeve:true,stripe:true,glove:'#242220',shoe:'#1f1d1c'});
  lib.police=buildPerson({top:'#c7a96f',topD:'#9c804c',leg:'#b89a60',belt:'#3b2416',style:'cap',cap:'#b89a60',police:true,stache:true,shoe:'#1a1817'});
  lib.tree_pink=buildTree(true);
  lib.tree_green=buildTree(false);
  lib.auto=buildAuto();
  lib.cow=buildCow();
  lib.dog=buildDog();
}

K.load=async()=>{
  if(window.SIGN_FONTS){const buf=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer;await Promise.all(SIGN_FONTS.map((b,i)=>new FontFace('Sign',buf(b),{weight:'100 900',unicodeRange:i?'U+0-CFF,U+2000-20B8,U+20BA-2FFF':'U+C80-CFF,U+200C-200D,U+20B9'}).load().then(f=>document.fonts.add(f)).catch(()=>{})));window.SIGN_FONTS=null}
  const bin=Uint8Array.from(atob(window.LIBRARY_GLB),c=>c.charCodeAt(0)).buffer;window.LIBRARY_GLB=null;
  const g=await new T.GLTFLoader().parseAsync(bin,'');g.scene.updateMatrixWorld(true);
  for(const root of[...g.scene.children]){const nm=root.userData.name||root.name,own=[],parts=[];
    if(root.isMesh){const m=root.clone(false);m.matrix.identity();own.push(m)}
    for(const ch of root.children){if((ch.userData.name||'').includes('.'))parts.push(ch);else if(ch.isMesh){ch.updateMatrix();own.push(ch)}}
    const out=bake(own);out.name=nm;
    for(const p of parts){const ms=[];if(p.isMesh){const m=p.clone(false);m.matrix.identity();ms.push(m)}p.children.forEach(c=>{if(c.isMesh){c.updateMatrix();ms.push(c)}});const b=bake(ms);b.name='part:'+p.userData.name.split('.')[1];b.position.copy(p.position);out.add(b)}
    lib[nm]=out}
  enhanceLibrary();
  K.names=Object.keys(lib);return K};

K.get=(n,o={})=>{if(!lib[n])throw Error('No model called '+n);const g=lib[n].clone(true);g.parts={};g.children.forEach(c=>{if(c.name.startsWith('part:'))g.parts[c.name.slice(5)]=c});if(o.scale)g.scale.setScalar(o.scale);if(o.at)g.position.set(...o.at);if(o.ry)g.rotation.y=o.ry;if(o.shadow===false)g.traverse(m=>m.castShadow=false);if(o.parent)o.parent.add(g);else if(o.add!==false)K.scene.add(g);return g};
K.many=(n,list,o={})=>{const root=new T.Group(),d=new T.Object3D();lib[n].updateMatrixWorld(true);lib[n].traverse(m=>{if(!m.isMesh)return;const im=new T.InstancedMesh(m.geometry,m.material,list.length);im.castShadow=o.shadow!==false&&m.castShadow;im.receiveShadow=m.receiveShadow;list.forEach((e,i)=>{d.position.set(...e.at);d.rotation.set(0,e.ry||0,0);d.scale.setScalar(e.scale||1);d.updateMatrix();im.setMatrixAt(i,d.matrix.clone().multiply(m.matrixWorld))});im.computeBoundingSphere();root.add(im)});if(n.startsWith('shop_')&&o.signs!==false)root.add(K.signs(list,{...o,parent:null}));K.scene.add(root);return root};

// --- painted shop boards ---
const BOARD=[['ಬೆಂಗಳೂರು ದರ್ಶಿನಿ','BENGALURU DARSHINI','#7d1f1f','#f6c445','#fff3d6'],['ಶ್ರೀ ಲಕ್ಷ್ಮಿ ಕಾಪಿ ಸೆಂಟರ್','SRI LAKSHMI COPIES','#f0b72f','#7d1f1f','#2b1a12'],['ಚಹಾ ಅಂಗಡಿ','CHAI ANGADI','#17594a','#f6e3b4','#f6c445'],['ಹೂವಿನ ಅಂಗಡಿ','FLOWER SHOP','#f3e6c8','#b02a55','#1f5a3c'],['ಹಣ್ಣಿನ ರಸ','FRESH JUICE','#d95b1f','#fff3d6','#ffe08a'],['ಮೊಬೈಲ್ ರಿಪೇರಿ','MOBILE REPAIR','#1f4b7a','#ffffff','#f6c445'],['ನಮ್ಮ ಬೇಕರಿ','NAMMA BAKERY','#f6d9c4','#8a2f2f','#8a2f2f'],['ದೋಸೆ ಕ್ಯಾಂಪ್','DOSE CAMP','#1e6b3a','#fbe7a8','#ffffff'],['ಟೈಲರ್','TAILOR, ALL ALTERATIONS','#3a2b55','#f2c9d6','#f6c445'],['ಔಷಧಿ ಅಂಗಡಿ','MEDICALS','#ffffff','#14734a','#b3261e'],['ಪುಸ್ತಕದ ಅಂಗಡಿ','BOOK SHOP','#e9dcc0','#1f3f66','#a3341f'],['ಕಿರಾಣಿ ಅಂಗಡಿ','PROVISION STORES','#8a2f2f','#fff3d6','#f6c445']];
let boardMat;function boards(){if(boardMat)return boardMat;const W=1024,H=1680,h=H/12,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),R=rng(77);
  BOARD.forEach(([kn,en,bg,fg,line],i)=>{const y=i*h;x.save();x.beginPath();x.rect(0,y,W,h);x.clip();x.fillStyle=bg;x.fillRect(0,y,W,h);
    const sg=x.createLinearGradient(0,y,0,y+h);sg.addColorStop(0,'rgba(0,0,0,.22)');sg.addColorStop(.28,'rgba(255,255,255,.06)');sg.addColorStop(1,'rgba(0,0,0,.12)');x.fillStyle=sg;x.fillRect(0,y,W,h);
    for(let k=0;k<70;k++){x.strokeStyle=R()<.5?'rgba(0,0,0,.035)':'rgba(255,255,255,.05)';x.lineWidth=2+R()*7;const Y=y+R()*h;x.beginPath();x.moveTo(R()*W*.6,Y);x.lineTo(W*(.4+R()*.6),Y+R()*4-2);x.stroke()}
    x.strokeStyle=line;x.lineWidth=5;x.strokeRect(12,y+11,W-24,h-22);x.lineWidth=2;x.strokeRect(21,y+20,W-42,h-40);x.fillStyle=line;for(const X of[46,W-46]){x.beginPath();x.moveTo(X,y+h/2-20);x.lineTo(X+13,y+h/2);x.lineTo(X,y+h/2+20);x.lineTo(X-13,y+h/2);x.fill()}
    const put=(s,px,Y,col,max,sh)=>{x.font=`800 ${px}px "Sign",system-ui,sans-serif`;let w=x.measureText(s).width;if(w>max){px*=max/w;x.font=`800 ${px}px "Sign",system-ui,sans-serif`}x.textAlign='center';x.textBaseline='alphabetic';if(sh){x.fillStyle='rgba(0,0,0,.32)';x.fillText(s,W/2+3,Y+3)}x.fillStyle=col;x.fillText(s,W/2,Y)};
    put(kn,52,y+66,fg,W-170,1);put(en,28,y+h-29,en==='SRI LAKSHMI COPIES'?'#4a1212':line,W-190);
    for(let k=0;k<24;k++){x.fillStyle=`rgba(60,40,25,${.04+R()*.08})`;const X=R()*W,w=2+R()*5;x.fillRect(X,y,w,h*(.2+R()*.7))}x.restore()});
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return boardMat=new T.MeshStandardMaterial({map:t,roughness:.52,metalness:.08,emissive:'#fff',emissiveMap:t,emissiveIntensity:.18})}
let boardN=0;
K.signs=(list,o={})=>{const d=new T.Object3D(),gs=list.map(e=>{const g=new T.PlaneGeometry(4.36,.58),i=(e.sign??boardN++*5+(boardN>>2))%12,u=g.attributes.uv;for(let k=0;k<4;k++)u.setY(k,1-(i+(1-u.getY(k)))/12);g.translate(0,2.76,2.637);d.position.set(...e.at);d.rotation.set(0,e.ry||0,0);d.scale.setScalar(e.scale||1);d.updateMatrix();return g.applyMatrix4(d.matrix)});
  const m=new T.Mesh(T.BufferGeometryUtils.mergeGeometries(gs),boards());m.receiveShadow=true;if(o.parent!==null)(o.parent||K.scene).add(m);return m};
K.wires=(ps,o={})=>{const v=[];for(let i=0;i+1<ps.length;i++)for(const off of[-.62,0,.62]){const[a,b]=[ps[i],ps[i+1]],N=10,P=t=>[a[0]+(b[0]-a[0])*t+(o.along==='x'?0:off),a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*(o.sag||.75)*(1+off*.2),a[2]+(b[2]-a[2])*t+(o.along==='x'?off:0)];for(let k=0;k<N;k++)v.push(...P(k/N),...P((k+1)/N))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));const m=new T.LineSegments(g,new T.LineBasicMaterial({color:o.color||'#2a2322'}));m.frustumCulled=false;(o.parent||K.scene).add(m);return m};
K.mat=(c,o={})=>skin(new T.MeshStandardMaterial({color:c,roughness:.86,...o}),'plaster',2.2,.46);
K.box=(w,h,d,c,at=[0,0,0],o={})=>{const m=new T.Mesh(o.round?new T.RoundedBoxGeometry(w,h,d,3,o.round):new T.BoxGeometry(w,h,d),typeof c==='string'?K.mat(c,o.mat):c);m.position.set(...at);m.castShadow=o.cast??true;m.receiveShadow=true;if(o.add!==false)(o.parent||K.scene).add(m);return m};
K.ground=(w,d,c,y=0,o={})=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),typeof c==='string'?K.mat(c,o.mat):c);m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;if(o.at)m.position.set(...o.at);K.scene.add(m);return m};
// --- people and animals ---
K.walk=(p,t,sp=1)=>{const a=Math.sin(t*9*sp)*.7*Math.min(1,sp);for(const[k,s]of[['leg_l',1],['leg_r',-1],['arm_l',-1],['arm_r',1]])if(p.parts[k])p.parts[k].rotation.x=a*s;for(let i=0;i<4;i++)if(p.parts['leg'+i])p.parts['leg'+i].rotation.x=a*(i===0||i===3?1:-1)};
K.idle=(p,t,k=0)=>{if(K.calm)return;if(p.parts.head)p.parts.head.rotation.y=Math.sin(t*.9+k)*.25;if(p.parts.arm_l)p.parts.arm_l.rotation.x=Math.sin(t*1.7+k)*.06;if(p.parts.tail)p.parts.tail.rotation.z=Math.sin(t*4+k)*.35};
K.wave=(p,t)=>{p.parts.arm_r.rotation.z=2.7+Math.sin(t*9)*.3};
K.sit=p=>{p.parts.leg_l.rotation.x=p.parts.leg_r.rotation.x=-1.45;p.parts.arm_l.rotation.x=p.parts.arm_r.rotation.x=-.9};
// --- motion ---
const tw=[];K.ease={out:t=>1-(1-t)**3,in:t=>t**3,io:t=>t<.5?4*t**3:1-(-2*t+2)**3/2,back:t=>1+2.7*(t-1)**3+1.7*(t-1)**2,lin:t=>t};
K.tween=(o,to,d,p={})=>{const e={o,to,d:d||.001,t:-(p.delay||0),f:p.ease||K.ease.out,done:p.done};tw.push(e);return e};K.stop=e=>{const i=tw.indexOf(e);if(i>=0)tw.splice(i,1)};
K.after=(s,f)=>K.tween({},{},s,{done:f});
const bits=[],pool=[];let bitGeo;
K.burst=(p,c='#fff',n=12,o={})=>{if(K.calm)n=Math.min(n,4);bitGeo??=new T.IcosahedronGeometry(1,0);for(let i=0;i<n;i++){if(bits.length>180)return;const m=pool.pop()||new T.Mesh(bitGeo,new T.MeshBasicMaterial());m.material.color.set(Array.isArray(c)?c[i%c.length]:c);m.position.copy(p);m.scale.setScalar((o.size||.08)*(.6+Math.random()));m.v=K.V((Math.random()-.5)*2,Math.random()*1.4+.4,(Math.random()-.5)*2).multiplyScalar(o.speed||2.6);m.life=m.max=(o.life||.7)*(.7+Math.random()*.6);m.g=o.gravity??7;bits.push(m);K.scene.add(m)}};
let sh=0,hstop=0;
K.shake=a=>{if(!K.calm)sh=Math.max(sh,a)};
K.hitstop=s=>{if(!K.calm)hstop=Math.max(hstop,s||.055)};
K.vibe=ms=>{if(!K.mute&&!K.calm&&navigator.vibrate)try{navigator.vibrate(ms||15)}catch{}};
// --- text in the world ---
K.text=(s,o={})=>{const c=document.createElement('canvas'),x=c.getContext('2d'),f='800 64px "Sign",system-ui,sans-serif';x.font=f;const w=Math.ceil(x.measureText(s).width)+(o.bg?56:24);c.width=w;c.height=96;x.font=f;x.textAlign='center';x.textBaseline='middle';if(o.bg){x.fillStyle=o.bg;x.beginPath();x.roundRect(2,4,w-4,88,12);x.fill();x.strokeStyle=o.color||'#fff';x.globalAlpha=.75;x.lineWidth=3;x.beginPath();x.roundRect(9,11,w-18,74,7);x.stroke();x.globalAlpha=1}else{x.lineWidth=14;x.lineJoin='round';x.strokeStyle='#201712';x.strokeText(s,w/2,57)}x.fillStyle=o.color||'#fff';x.fillText(s,w/2,57);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const h=o.size||.5;
  if(o.flat){const m=new T.Mesh(new T.PlaneGeometry(h*w/96,h),new T.MeshBasicMaterial({map:t,transparent:true}));return m}
  const sp=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:o.depth??false}));sp.scale.set(h*w/96,h,1);sp.renderOrder=9;return sp};
K.pop=(s,p,c='#ffc21a',size=.6)=>{const t=K.text(s,{color:c,size});t.position.copy(p);K.scene.add(t);K.tween(t.position,{y:p.y+1.3},1.1);K.tween(t.material,{opacity:0},.5,{delay:.6,done:()=>{K.scene.remove(t);t.material.map.dispose();t.material.dispose()}})};
// --- sound ---
let ac;K.mute=false;K.audio=()=>{if(!ac)try{ac=new(window.AudioContext||webkitAudioContext)()}catch{}ac?.resume()};
K.beep=(f,d=.1,w=0,type='square',v=.05,to)=>{if(K.mute||!ac)return;const jit=.97+Math.random()*.06,t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f*jit,t);if(to)o.frequency.exponentialRampToValueAtTime(to*jit,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)};
K.noise=(d=.2,v=.1,freq=900,w=0)=>{if(K.mute||!ac)return;const b=ac.createBuffer(1,Math.max(1,ac.sampleRate*d|0),ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.value=freq;g.gain.value=v;s.buffer=b;s.connect(f).connect(g).connect(ac.destination);s.start(ac.currentTime+w)};
K.sfx={
  coin(){K.beep(780,.07,0,'triangle',.06);K.beep(1175,.14,.065,'triangle',.055)},
  good(){K.beep(523,.08,0,'triangle',.06);K.beep(659,.08,.075,'triangle',.06);K.beep(880,.18,.15,'triangle',.065)},
  six(){K.beep(523,.08,0,'triangle',.07);K.beep(659,.08,.07,'triangle',.07);K.beep(784,.1,.14,'triangle',.07);K.beep(1046,.24,.22,'sine',.075);K.vibe(28)},
  bad(){K.beep(190,.25,0,'sawtooth',.06,90);K.vibe(30)},
  hit(){K.noise(.25,.26,700);K.beep(115,.22,0,'sawtooth',.065,55);K.vibe(40)},
  tap(){K.beep(440,.045,0,'triangle',.065)},
  horn(){K.beep(392,.11,0,'square',.045);K.beep(494,.18,.12,'square',.05);K.beep(784,.11,0,'triangle',.025)},
  whoosh(){K.noise(.16,.09,1900)},
  creak(){K.beep(160,.08,0,'sawtooth',.028,125);K.noise(.06,.04,1200)},
  sizzle(){K.noise(.14,.055,3400);K.beep(1480,.07,0,'sine',.025,1680)}
};
// --- input ---
const swipes=[];let swPt=null,swUsed=false;
K.onSwipe=f=>{
  swipes.push(f);if(swipes.length>1)return;
  const el=document.getElementById('view');
  el.addEventListener('pointerdown',e=>{K.audio();swPt={x:e.clientX,y:e.clientY,t:performance.now()};swUsed=false});
  el.addEventListener('pointermove',e=>{
    if(!swPt||swUsed)return;
    const dx=e.clientX-swPt.x,dy=e.clientY-swPt.y;
    if(Math.hypot(dx,dy)>28){swUsed=true;const dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');swipes.forEach(fn=>fn(dir,e))}
  });
  addEventListener('pointerup',()=>{swPt=null});addEventListener('pointercancel',()=>{swPt=null});
};
K.onTap=f=>document.getElementById('view').addEventListener('pointerdown',e=>{K.audio();if(swipes.length){const sx=e.clientX,sy=e.clientY;const up=u=>{removeEventListener('pointerup',up);if(!swUsed&&Math.hypot(u.clientX-sx,u.clientY-sy)<26)f(sx,sy,e)};addEventListener('pointerup',up)}else f(e.clientX,e.clientY,e)});
const keys={};K.down={};K.key=(k,f)=>k.split(' ').forEach(n=>keys[n==='space'?' ':n]=f);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();K.down[k]=true;if(keys[k]&&!e.repeat&&!(k===' '&&e.target.tagName==='BUTTON')){e.preventDefault();keys[k]()}});addEventListener('keyup',e=>K.down[e.key.toLowerCase()]=false);addEventListener('blur',()=>K.down={});
const ray=new T.Raycaster();K.pick=(x,y,os)=>{ray.setFromCamera(new T.Vector2(x/K.w*2-1,1-y/K.h*2),K.camera);const h=ray.intersectObjects(os,true)[0];if(!h)return null;let o=h.object;while(o&&!os.includes(o))o=o.parent;return{object:o,point:h.point}};
K.screen=p=>{const v=p.clone().project(K.camera);return{x:(v.x+1)/2*K.w,y:(1-v.y)/2*K.h,behind:v.z>1}};
K.close=()=>document.querySelectorAll('.panel').forEach(p=>p.remove());
K.panel=({title,body='',note='',buttons=[],big,solid})=>{K.close();const d=document.createElement('div');d.className='panel'+(solid?' solid':'');d.innerHTML=`<div>${big?'<h1>':'<h2>'}${title}${big?'</h1>':'</h2>'}${body}<div class="bs"></div>${note?`<small>${note}</small>`:''}</div>`;buttons.forEach(([t,f,alt],i)=>{const b=document.createElement('button');b.className='btn'+(alt?' alt':'');b.textContent=t;b.onclick=()=>{K.audio();K.sfx.tap();f()};d.querySelector('.bs').append(b);if(!i)setTimeout(()=>b.focus({preventScroll:true}))});document.body.append(d);return d};
K.stats=a=>`<div class="stats">${a.map(([v,l])=>`<div><b>${v}</b>${l}</div>`).join('')}</div>`;
K.saved=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};K.save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};

// --- main loop with HDR multi-pass post-processing + adaptive quality ---
K.paused=false;K.loop=f=>{let last=performance.now(),t=0,slow=0,n=0;const go=now=>{requestAnimationFrame(go);
  if(!document.hidden&&now-last<250){slow+=now-last;if(++n===60){if(slow/n>28&&K.autoQuality!==false){if(K.maxRatio>.75){K.maxRatio=Math.min(K.maxRatio,devicePixelRatio||1);K.maxRatio=K.maxRatio>1.5?1.5:K.maxRatio>1?1:.75;K.fit()}else if(K.post.enabled){K.post.enabled=false;K.renderer.toneMapping=T.ACESFilmicToneMapping}}slow=n=0}}
  const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
  if(!K.paused){
    K.skyTime.value+=dt;
    if(motes){
      const pa=motes.m.geometry.attributes.position,arr=pa.array;
      for(let i=0;i<motes.N;i++){
        arr[i*3]+=Math.sin(K.skyTime.value*.7+i)*dt*.18;
        arr[i*3+1]+=(motes.isNight?Math.sin(K.skyTime.value*1.3+i*2)*.12:-.24)*dt;
        if(arr[i*3+1]<.3)arr[i*3+1]=6.8;
      }
      pa.needsUpdate=true;
    }
    if(hstop>0){hstop=Math.max(0,hstop-dt)}
    else{
      t+=dt;
      for(let i=tw.length-1;i>=0;i--){const e=tw[i];if(!e)continue;e.t+=dt;if(e.t<0)continue;if(!e.from){e.from={};for(const k in e.to)e.from[k]=e.o[k]}const u=Math.min(1,e.t/e.d),v=e.f(u);for(const k in e.to)e.o[k]=e.from[k]+(e.to[k]-e.from[k])*v;if(u>=1){tw.splice(tw.indexOf(e),1);e.done?.()}}
      for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.life-=dt;if(b.life<=0){K.scene.remove(b);pool.push(b);bits.splice(i,1);continue}b.v.y-=b.g*dt;b.position.addScaledVector(b.v,dt);b.scale.multiplyScalar(1-dt*1.3)}
      f(dt,t);
    }
  }
  const ox=sh?(Math.random()-.5)*sh:0,oy=sh?(Math.random()-.5)*sh:0;
  K.camera.position.x+=ox;K.camera.position.y+=oy;
  if(K.post.enabled&&postPipe){postPipe.render(K.scene,K.camera)}else{K.renderer.render(K.scene,K.camera)}
  K.camera.position.x-=ox;K.camera.position.y-=oy;
  sh=Math.max(0,sh-dt*1.6)};requestAnimationFrame(go)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)K.onhide?.()});
return K})();
