// ================= Backstory film engine v2 =================
// Every shot is a pure function of its local time, so films can be scrubbed, cross-faded and recorded.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {MeshSurfaceSampler} from 'three/addons/math/MeshSurfaceSampler.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {MATS,PROV} from './data.js';
import {LAND_B64} from './land.js';
import {gcDist,chainEdges,storyStats} from './graph.js';
export {createSound} from './sound.js';

const TAU=Math.PI*2;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const sstep=(a,b,t)=>{t=clamp((t-a)/(b-a));return t*t*(3-2*t);};
const eio=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;};
const eout=t=>1-Math.pow(1-clamp(t),3);
const esine=t=>.5-.5*Math.cos(Math.PI*clamp(t));
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hash2(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const a=hash2(xi,yi),b=hash2(xi+1,yi),c=hash2(xi,yi+1),d=hash2(xi+1,yi+1);return lerp(lerp(a,b,u),lerp(c,d,u),v);}
function fbm(x,y,o=4){let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*vnoise(x*f,y*f);a*=.5;f*=2;}return s;}
const col=h=>new THREE.Color(h);
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const ACC='#0071e3';

// ---------- procedural textures ----------
const TX={};
function canvasTex(key,w,h,fn,srgb=true,repeat=true){if(TX[key])return TX[key];const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g,w,h);
  const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(repeat)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;TX[key]=t;return t;}
function pixels(g,w,h,f){const im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;const c=f(x,y);im.data[i]=c[0];im.data[i+1]=c[1];im.data[i+2]=c[2];im.data[i+3]=c[3]??255;}g.putImageData(im,0,0);}
const woodTex=()=>canvasTex('wood',512,512,(g,w,h)=>pixels(g,w,h,(x,y)=>{const n=fbm(x/140,y/14,4);const ring=.5+.5*Math.sin((x/w*22+n*6)*Math.PI);const v=196+ring*36-n*40+hash2(x,y)*8;return[v,v*.9,v*.8];}));
const brushTex=()=>canvasTex('brush',512,512,(g,w,h)=>pixels(g,w,h,(x,y)=>{const v=120+fbm(x/400,y/1.2,3)*110+hash2(x,y)*20;return[v,v,v];}),false);
const weaveTex=()=>canvasTex('weave',256,256,(g,w,h)=>pixels(g,w,h,(x,y)=>{const a=((x>>2)+(y>>2))%2;const s=a?Math.sin(x*1.6):Math.sin(y*1.6);const v=200+s*28+hash2(x,y)*16;return[v,v,v];}));
const speckTex=()=>canvasTex('speck',256,256,(g,w,h)=>pixels(g,w,h,(x,y)=>{const v=235-(hash2(x,y)<.02?60:0)-fbm(x/30,y/30,2)*18;return[v,v,v];}));
const dotTex=()=>canvasTex('dot',64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,31);r.addColorStop(0,'#fff');r.addColorStop(.4,'rgba(255,255,255,.9)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);},true,false);
const groundTex=(key,a,b)=>canvasTex(key,512,512,(g,w,h)=>{const A=col(a),B=col(b);pixels(g,w,h,(x,y)=>{const n=fbm(x/60,y/60,5);const c=A.clone().lerp(B,n);const s=.9+hash2(x,y)*.2;return[c.r*255*s,c.g*255*s,c.b*255*s];});});

// ---------- materials & geometry ----------
function partMaterial(p,opts={}){
  const m=MATS[p.material]||MATS.other;const c=col(p.color||m.color);
  const prm={color:c,roughness:m.rough,metalness:m.metal,envMapIntensity:1};
  let mat;
  if(m.glass)mat=new THREE.MeshPhysicalMaterial({...prm,transmission:.92,thickness:.4,roughness:.04,ior:1.5,transparent:true});
  else if(['ceramic','plastic','paint'].includes(p.material))mat=new THREE.MeshPhysicalMaterial({...prm,clearcoat:.9,clearcoatRoughness:.12,map:p.material==='ceramic'?speckTex():null});
  else if(p.material==='fabric'||p.material==='leather')mat=new THREE.MeshPhysicalMaterial({...prm,sheen:1,sheenRoughness:.6,sheenColor:c.clone().lerp(col('#fff'),.4),map:weaveTex()});
  else mat=new THREE.MeshStandardMaterial(prm);
  if(p.material==='wood'||p.material==='paper')mat.map=woodTex();
  if(m.metal>.5){mat.roughnessMap=brushTex();mat.roughness=Math.max(.35,m.rough*1.6);}
  if(opts.clip){mat.clippingPlanes=[opts.clip];mat.side=THREE.DoubleSide;}
  return mat;
}
function partGeometry(p){
  const s=p.size,sides=p.sides|0;
  switch(p.shape){
    case 'box':{const r=Math.min(s[0],s[1],s[2])*.12;return new RoundedBoxGeometry(s[0],s[1],s[2],4,r);}
    case 'cylinder':return new THREE.CylinderGeometry(s[0],s[2]||s[0],s[1],sides>=3?sides:64);
    case 'cone':return new THREE.ConeGeometry(s[0],s[1],sides>=3?sides:64);
    case 'sphere':{const g=new THREE.SphereGeometry(1,64,40);g.scale(s[0],s[1]||s[0],s[2]||s[0]);return g;}
    case 'capsule':return new THREE.CapsuleGeometry(s[0],Math.max(.01,s[1]),12,40);
    case 'torus':return new THREE.TorusGeometry(s[0],s[1],24,80,(p.arc||360)*Math.PI/180);
    case 'tube':{const R=s[0],h=s[1],r=Math.min(s[2]||R*.85,R*.97);return new THREE.LatheGeometry([[r,-h/2],[R,-h/2],[R,h/2],[r,h/2],[r,-h/2]].map(a=>new THREE.Vector2(a[0],a[1])),72);}
    case 'cup':{const R=s[0],h=s[1],w=R*.09;return new THREE.LatheGeometry([[0,0],[R*.9,0],[R,R*.1],[R,h],[R-w*.5,h+w*.15],[R-w,h],[R-w,w*1.4],[0,w*1.4]].map(a=>new THREE.Vector2(a[0],a[1])),96);}
    default:return new THREE.BoxGeometry(s[0],s[1],s[2]);
  }
}
function buildModel(parts,opts={}){
  const g=new THREE.Group();const items=[];const box=new THREE.Box3();
  for(const p of parts){
    const mesh=new THREE.Mesh(partGeometry(p),partMaterial(p,opts));
    mesh.position.set(...p.pos);if(p.rot)mesh.rotation.set(...p.rot.map(d=>d*Math.PI/180));
    mesh.castShadow=mesh.receiveShadow=true;mesh.updateMatrixWorld(true);
    box.union(new THREE.Box3().setFromObject(mesh));items.push({mesh,part:p});
  }
  let size=box.getSize(V()),c=box.getCenter(V());
  const inner=new THREE.Group();inner.add(...items.map(i=>i.mesh));
  const lie=size.y>3.2*Math.max(size.x,size.z);
  const pose=new THREE.Group();pose.add(inner);let k;
  if(lie){k=3.3/size.y;inner.scale.setScalar(k);inner.position.set(-c.x*k,-c.y*k,-c.z*k);
    pose.rotation.set(0,.5,Math.PI/2-.12);pose.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(pose);pose.position.y=-bb.min.y;size=bb.getSize(V()).divideScalar(k);}
  else{k=2.2/Math.max(size.x,size.y,size.z,1e-3);inner.position.set(-c.x*k,-box.min.y*k,-c.z*k);inner.scale.setScalar(k);}
  g.add(pose);g.updateMatrixWorld(true);
  const height=size.y*k;const center=V(0,height/2,0);
  const qi=new THREE.Quaternion();inner.getWorldQuaternion(qi);const qinv=qi.clone().invert();
  for(const it of items){
    it.home=it.mesh.position.clone();it.homeRot=it.mesh.rotation.clone();
    const bb=new THREE.Box3().setFromObject(it.mesh);it.worldCenter=bb.getCenter(V());it.halfH=bb.getSize(V()).y/2;it.size=bb.getSize(V());
    it.homeW=inner.localToWorld(it.home.clone());it.off=it.worldCenter.clone().sub(it.homeW);
    let d=it.worldCenter.clone().sub(center);if(d.length()<.05)d.set(0,1,0);d.normalize();d.y+=.25;d.normalize();
    it.dir=d;it.ldir=d.clone().applyQuaternion(qinv);it.upL=V(0,1,0).applyQuaternion(qinv);
  }
  return {group:g,inner,items,k,height,radius:Math.max(size.x,size.z)*k/2,lie};
}
function fit(model){const s=new THREE.Box3().setFromObject(model.group).getBoundingSphere(new THREE.Sphere());return {r:Math.max(.6,s.radius),c:s.center};}
function placeWorld(model,it,originW){it.mesh.position.copy(model.inner.worldToLocal(originW.clone()));}
function explodeAt(model,amt,spin=1){const inv=1/model.k;
  model.items.forEach((it,i)=>{const d=it.ldir;const dist=amt*(1+.3*((i*7)%5)/5);
    it.mesh.position.set(it.home.x+d.x*dist*inv,it.home.y+d.y*dist*inv,it.home.z+d.z*dist*inv);
    it.mesh.rotation.set(it.homeRot.x+amt*spin*.35*Math.sin(i+1),it.homeRot.y+amt*spin*.5*Math.cos(i*2+1),it.homeRot.z+amt*spin*.25*Math.sin(i*3));});}

// ---------- scene kits ----------
function cam(fov=35){return new THREE.PerspectiveCamera(fov,16/9,.05,6000);}
function look(c,p,t){c.position.copy(p);c.lookAt(t);}
function orbit(c,target,ang,dist,h){c.position.set(target.x+Math.sin(ang)*dist,target.y+h,target.z+Math.cos(ang)*dist);c.lookAt(target);}
function shadowLight(color,int,pos,size=10,res=2048){const d=new THREE.DirectionalLight(color,int);d.position.set(...pos);d.castShadow=true;d.shadow.mapSize.set(res,res);
  const c=d.shadow.camera;c.left=c.bottom=-size;c.right=c.top=size;c.near=.5;c.far=pos[1]*4+60;d.shadow.bias=-.0004;d.shadow.normalBias=.02;return d;}
function sweepGeo(width,pts,segX=2){ // floor that curves up into a wall (cyclorama)
  const pos=[],uv=[],idx=[];const n=pts.length;
  for(let i=0;i<n;i++)for(let j=0;j<=segX;j++){pos.push(-width/2+width*j/segX,pts[i][1],pts[i][0]);uv.push(j/segX,i/(n-1));}
  for(let i=0;i<n-1;i++)for(let j=0;j<segX;j++){const a=i*(segX+1)+j,b=a+1,c=a+segX+1,d=c+1;idx.push(a,c,b,b,c,d);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
function studio(E,{bg='#f2f3f6',floor='#eceef2',dark=false,key=3.2}={}){
  const scene=new THREE.Scene();scene.background=col(bg);scene.environment=E.env;scene.environmentIntensity=dark?.35:.9;
  const pts=[];for(let i=0;i<=24;i++){const z=lerp(30,-6,i/24);pts.push([z,0]);}for(let i=1;i<=16;i++){const a=i/16*Math.PI/2;pts.push([-6-Math.sin(a)*8,8-Math.cos(a)*8]);}pts.push([-14,40]);
  const cyc=new THREE.Mesh(sweepGeo(80,pts),new THREE.MeshStandardMaterial({color:col(floor),roughness:.95,metalness:0}));cyc.receiveShadow=true;scene.add(cyc);
  scene.fog=new THREE.Fog(bg,24,60);
  scene.add(new THREE.HemisphereLight(dark?'#8aa4ff':'#ffffff',dark?'#05060a':'#c9cdd6',dark?.25:.9));
  const k=shadowLight('#ffffff',dark?key*.8:key,[4,9,6],6);scene.add(k);
  const rim=new THREE.DirectionalLight(dark?'#5b8cff':'#cfe2ff',dark?3:1.4);rim.position.set(-6,5,-7);scene.add(rim);
  return {scene,key:k,rim};
}
function outdoor(E,{elev=18,azim=150,turb=6,ray=1.6,mie=.006,fogC='#c9d6e3',fogN=40,fogF=420,hemi=['#dfe9ff','#4a5a3a',1.1],sunI=3.2,sunC='#fff1dc',expo=.62,size=40}={}){
  const scene=new THREE.Scene();const sky=new Sky();sky.scale.setScalar(5000);const u=sky.material.uniforms;
  u.turbidity.value=turb;u.rayleigh.value=ray;u.mieCoefficient.value=mie;u.mieDirectionalG.value=.82;
  const phi=THREE.MathUtils.degToRad(90-elev),th=THREE.MathUtils.degToRad(azim);const sunDir=new THREE.Vector3().setFromSphericalCoords(1,phi,th);u.sunPosition.value.copy(sunDir);
  scene.add(sky);scene.fog=new THREE.Fog(fogC,fogN,fogF);scene.environment=E.env;scene.environmentIntensity=.35;
  scene.add(new THREE.HemisphereLight(hemi[0],hemi[1],hemi[2]));
  const s=shadowLight(sunC,sunI,[sunDir.x*60,Math.max(8,sunDir.y*60),sunDir.z*60],size);scene.add(s);scene.add(s.target);
  return {scene,sun:s,sunDir,expo};
}
function terrain(size,seg,hfn,cfn,tex){
  const g=new THREE.PlaneGeometry(size,size,seg,seg);g.rotateX(-Math.PI/2);const p=g.attributes.position;const cols=[];
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const y=hfn(x,z);p.setY(i,y);const c=cfn(x,z,y);cols.push(c.r,c.g,c.b);}
  g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));g.computeVertexNormals();
  if(tex){const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*size/8,uv.getY(i)*size/8);}
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.97,map:tex||null}));m.receiveShadow=true;return m;
}
function particles(n,size,color,add=false){
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(n*3),3));
  const m=new THREE.PointsMaterial({size,color:col(color),map:dotTex(),transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending});
  const pts=new THREE.Points(g,m);pts.frustumCulled=false;return pts;}
function std(c,r=.7,m=0,extra={}){return new THREE.MeshStandardMaterial({color:col(c),roughness:r,metalness:m,...extra});}
function glow(c,i=3){return new THREE.MeshStandardMaterial({color:col('#000'),emissive:col(c),emissiveIntensity:i,roughness:1});}
function shade(o,cast=true,rec=true){o.traverse(x=>{if(x.isMesh){x.castShadow=cast;x.receiveShadow=rec;}});return o;}

// trees
function conifer(){const g=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.08,.14,1.2,7),std('#5b3f2c',1));tr.position.y=.6;g.add(tr);
  for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(1-i*.2,1.3,9),std('#2f5530',.9));c.position.y=1.2+i*.62;g.add(c);}return g;}
function mergeGroup(g){ // group -> single geometry with vertex colors for instancing
  const geos=[];g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh){const x=o.geometry.clone().toNonIndexed();x.applyMatrix4(o.matrixWorld);const c=o.material.color;const n=x.attributes.position.count;const cs=new Float32Array(n*3);for(let i=0;i<n;i++){cs[i*3]=c.r;cs[i*3+1]=c.g;cs[i*3+2]=c.b;}x.setAttribute('color',new THREE.BufferAttribute(cs,3));x.deleteAttribute('uv');geos.push(x);}});
  let total=0;geos.forEach(x=>total+=x.attributes.position.count);const P=new Float32Array(total*3),N=new Float32Array(total*3),C=new Float32Array(total*3);let o=0;
  for(const x of geos){P.set(x.attributes.position.array,o*3);N.set(x.attributes.normal.array,o*3);C.set(x.attributes.color.array,o*3);o+=x.attributes.position.count;}
  const out=new THREE.BufferGeometry();out.setAttribute('position',new THREE.BufferAttribute(P,3));out.setAttribute('normal',new THREE.BufferAttribute(N,3));out.setAttribute('color',new THREE.BufferAttribute(C,3));return out;}
function broadleaf(){const g=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.1,.17,1.8,7),std('#6b5240',1));tr.position.y=.9;g.add(tr);
  const r=rng(4);for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.IcosahedronGeometry(.7+r()*.35,1),std('#4a7a34',.9));s.position.set((r()-.5)*1.2,2.1+r()*1.1,(r()-.5)*1.2);g.add(s);}return g;}
function forestInstances(geo,n,place,tint){const m=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95}),n);const m4=new THREE.Matrix4();
  for(let i=0;i<n;i++){const [p,s,ry]=place(i);m4.compose(p,new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry,0)),V(s,s*(.9+hash2(i,3)*.4),s));m.setMatrixAt(i,m4);m.setColorAt(i,col('#ffffff').lerp(col(tint),hash2(i,7)*.5));}
  m.castShadow=true;m.receiveShadow=true;return m;}

// ---------- globe ----------
const LAND=(()=>{const bin=atob(LAND_B64);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u;})();
function isLand(lat,lon){const r=Math.min(179,Math.max(0,Math.floor(89.5-lat+.5)));let c=Math.floor(lon+180);c=((c%360)+360)%360;const i=r*360+c;return (LAND[i>>3]>>(7-(i&7)))&1;}
function ll2v(lat,lon,r=1){const la=lat*Math.PI/180,lo=lon*Math.PI/180;return V(r*Math.cos(la)*Math.sin(lo),r*Math.sin(la),r*Math.cos(la)*Math.cos(lo));}
let _earth=null;
function earthTextures(){
  if(_earth)return _earth;
  const W=2048,H=1024;
  // smooth land mask from the 1-degree grid
  const m=document.createElement('canvas');m.width=360;m.height=180;const mg=m.getContext('2d');const mi=mg.createImageData(360,180);
  for(let r=0;r<180;r++)for(let c=0;c<360;c++){const i=r*360+c;const v=(LAND[i>>3]>>(7-(i&7)))&1;const k=i*4;mi.data[k]=mi.data[k+1]=mi.data[k+2]=v*255;mi.data[k+3]=255;}
  mg.putImageData(mi,0,0);
  const big=document.createElement('canvas');big.width=W;big.height=H;const bg=big.getContext('2d',{willReadFrequently:true});bg.imageSmoothingEnabled=true;bg.filter='blur(5px)';bg.drawImage(m,0,0,W,H);
  const md=bg.getImageData(0,0,W,H).data;
  const shelf=document.createElement('canvas');shelf.width=W;shelf.height=H;const sg=shelf.getContext('2d',{willReadFrequently:true});sg.filter='blur(22px)';sg.drawImage(m,0,0,W,H);const sd=sg.getImageData(0,0,W,H).data;
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const im=g.createImageData(W,H);
  const r=document.createElement('canvas');r.width=W;r.height=H;const rg=r.getContext('2d');const rim=rg.createImageData(W,H);
  const deep=col('#0a2546'),mid=col('#14497a'),sh=col('#2a7aa8');
  for(let y=0;y<H;y++){const lat=90-y/H*180;const al=Math.abs(lat);
    for(let x=0;x<W;x++){const i=(y*W+x)*4;const n=fbm(x/90,y/90,5),n2=fbm(x/25+40,y/25,3);
      const land=md[i]/255+(n-.5)*.35>.5;let cc;
      if(land){
        const dry=clamp(1-Math.abs(al-24)/14)*clamp((n2-.35)*2.2);const cold=sstep(55,72,al);
        cc=col('#3d6b2e').lerp(col('#6f8a3c'),n*.8).lerp(col('#c9a66b'),dry).lerp(col('#8a8f7a'),cold*.7);
        cc.lerp(col('#eef3f6'),clamp(sstep(60,78,al)+(n-.5)*.5));
        cc.multiplyScalar(.85+n2*.3);
      }else{const s=sd[i]/255;cc=deep.clone().lerp(mid,clamp(n*.6+.2)).lerp(sh,Math.pow(s,1.6)*.8);cc.lerp(col('#dfe8ee'),clamp(sstep(70,84,al)+(n-.5)*.3)*.9);}
      im.data[i]=cc.r*255;im.data[i+1]=cc.g*255;im.data[i+2]=cc.b*255;im.data[i+3]=255;
      const rv=land?235:150;rim.data[i]=rim.data[i+1]=rim.data[i+2]=rv;rim.data[i+3]=255;}}
  g.putImageData(im,0,0);rg.putImageData(rim,0,0);
  const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;
  const rough=new THREE.CanvasTexture(r);
  // clouds
  const cl=document.createElement('canvas');cl.width=1024;cl.height=512;const cg=cl.getContext('2d');const ci=cg.createImageData(1024,512);
  for(let y=0;y<512;y++)for(let x=0;x<1024;x++){const n=fbm(x/70,y/45,5);const a=clamp((n-.52)*3.2);const i=(y*1024+x)*4;ci.data[i]=ci.data[i+1]=ci.data[i+2]=255;ci.data[i+3]=a*235;}
  cg.putImageData(ci,0,0);const clouds=new THREE.CanvasTexture(cl);clouds.colorSpace=THREE.SRGBColorSpace;
  _earth={map,rough,clouds};return _earth;
}
function makeEarth(){
  const T=earthTextures();const g=new THREE.Group();
  const e=new THREE.Mesh(new THREE.SphereGeometry(1,128,96),new THREE.MeshStandardMaterial({map:T.map,roughnessMap:T.rough,roughness:1,metalness:0}));g.add(e);
  const cl=new THREE.Mesh(new THREE.SphereGeometry(1.012,96,72),new THREE.MeshStandardMaterial({map:T.clouds,transparent:true,depthWrite:false,roughness:1,opacity:.5}));g.add(cl);g.userData.clouds=cl;
  const atm=new THREE.Mesh(new THREE.SphereGeometry(1.09,96,72),new THREE.ShaderMaterial({transparent:true,side:THREE.BackSide,depthWrite:false,blending:THREE.AdditiveBlending,
    uniforms:{sun:{value:V(1,.3,.6).normalize()}},
    vertexShader:'varying vec3 vN;varying vec3 vW;void main(){vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:'uniform vec3 sun;varying vec3 vN;varying vec3 vW;void main(){vec3 v=normalize(cameraPosition-vW);float r=1.-abs(dot(v,vN));float i=pow(smoothstep(.0,1.,r),3.)*1.1;float lit=.25+.75*smoothstep(-.3,.5,dot(normalize(vW),sun));gl_FragColor=vec4(vec3(.35,.6,1.)*i*lit,1.);}'}));
  g.add(atm);g.userData.atm=atm;
  return g;
}
function stars(n=2500,r=300){const p=[];const R=rng(3);for(let i=0;i<n;i++){const v=V(R()-.5,R()-.5,R()-.5).normalize().multiplyScalar(r*(1+R()*.3));p.push(v.x,v.y,v.z);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));return new THREE.Points(g,new THREE.PointsMaterial({size:1.1,color:'#b9c6ee',map:dotTex(),transparent:true,depthWrite:false,sizeAttenuation:true,fog:false}));}
function arcPoints(a,b,lift=1){const va=ll2v(a.lat,a.lon),vb=ll2v(b.lat,b.lon);const ang=va.angleTo(vb);const h=(.015+ang*.11)*lift;const pts=[];const q=new THREE.Quaternion().setFromUnitVectors(va,vb);
  for(let i=0;i<=64;i++){const s=i/64;const d=va.clone().applyQuaternion(new THREE.Quaternion().slerp(q,s));pts.push(d.multiplyScalar(1.004+h*Math.sin(Math.PI*s)));}return new THREE.CatmullRomCurve3(pts);}
function arcMesh(curve,color,r=.004){const geo=new THREE.TubeGeometry(curve,128,r,8,false);const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:col(color),transparent:true,toneMapped:false}));m.userData.total=geo.index.count;geo.setDrawRange(0,0);return m;}
function setArc(m,t,reverse=false){const per=8*6;const n=Math.floor(clamp(t)*128)*per;if(reverse)m.geometry.setDrawRange(m.userData.total-n,n);else m.geometry.setDrawRange(0,n);}
function marker(color='#ffffff'){const g=new THREE.Group();const d=new THREE.Mesh(new THREE.CircleGeometry(.008,24),new THREE.MeshBasicMaterial({color:col(color),toneMapped:false}));const ring=new THREE.Mesh(new THREE.RingGeometry(.012,.016,40),new THREE.MeshBasicMaterial({color:col(color),transparent:true,toneMapped:false,side:THREE.DoubleSide}));g.add(d,ring);g.userData.ring=ring;return g;}
function placeOn(o,lat,lon,r=1.003){const v=ll2v(lat,lon,r);o.position.copy(v);o.lookAt(v.clone().multiplyScalar(2));}

// ================= shots =================
// each returns {scene,camera,theme,bloom,expo,update(t,T),labels?(t),marks?}
function posterCanvas(story){const c=document.createElement('canvas');c.width=900;c.height=1100;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,1100);gr.addColorStop(0,'#1c1f26');gr.addColorStop(1,'#101217');g.fillStyle=gr;g.fillRect(0,0,900,1100);
  g.fillStyle=story.tint||ACC;g.beginPath();g.arc(450,560,250,0,TAU);g.fill();
  g.fillStyle='#ffffff';g.font='600 76px -apple-system,"SF Pro Display",Inter,system-ui,sans-serif';g.textAlign='center';g.fillText(story.object.name,450,960);return c;}
function photoPixels(src,n){const c=document.createElement('canvas');const ar=src.width/src.height;const w=Math.round(Math.sqrt(n*ar)),h=Math.round(n/w);c.width=w;c.height=h;
  const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,w,h);return {w,h,data:g.getImageData(0,0,w,h).data};}
function samplePoints(model,n){const out=[];let total=0;const areas=model.items.map(it=>{const s=it.size;const a=s.x*s.y+s.y*s.z+s.x*s.z+.002;total+=a;return a;});const v=V();
  model.items.forEach((it,i)=>{const cnt=Math.max(8,Math.round(n*areas[i]/total));const s=new MeshSurfaceSampler(it.mesh).build();for(let k=0;k<cnt;k++){s.sample(v);v.applyMatrix4(it.mesh.matrixWorld);out.push(v.x,v.y,v.z);}});return out;}

function shotIntro(E,st,photo){
  const {scene}=studio(E,{bg:'#0b0d12',floor:'#12151c',dark:true,key:2.4});const model=buildModel(st.parts);scene.add(model.group);model.items.forEach(it=>{it.mesh.material.transparent=true;});
  const src=photo||posterCanvas(st);const cv=src instanceof HTMLCanvasElement?src:(()=>{const c=document.createElement('canvas');c.width=src.width;c.height=src.height;c.getContext('2d').drawImage(src,0,0);return c;})();
  const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;const ar=cv.width/cv.height;const ph=2,pw=ph*ar;
  const card=new THREE.Group();const plane=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),new THREE.MeshBasicMaterial({map:tex,transparent:true}));
  const back=new THREE.Mesh(new RoundedBoxGeometry(pw+.12,ph+.12,.03,3,.04),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.4,transparent:true}));back.position.z=-.02;back.castShadow=true;
  card.add(back,plane);card.position.set(0,1.35,.6);scene.add(card);
  const scan=new THREE.Mesh(new THREE.PlaneGeometry(pw+.5,.018),new THREE.MeshBasicMaterial({color:'#4da3ff',transparent:true,toneMapped:false}));scan.position.z=.02;card.add(scan);
  const N=E.low?3000:7000;const px=photoPixels(cv,N);const cnt=px.w*px.h;const target=samplePoints(model,cnt);
  const P=new Float32Array(cnt*3),C=new Float32Array(cnt*3),S=new Float32Array(cnt*3),T=new Float32Array(cnt*3),D=new Float32Array(cnt);const r=rng(11);
  for(let i=0;i<cnt;i++){const x=i%px.w,y=(i/px.w)|0;S[i*3]=(x/px.w-.5)*pw;S[i*3+1]=1.35+(.5-y/px.h)*ph;S[i*3+2]=.62;
    const c=new THREE.Color().setRGB(px.data[i*4]/255,px.data[i*4+1]/255,px.data[i*4+2]/255,THREE.SRGBColorSpace);C[i*3]=c.r;C[i*3+1]=c.g;C[i*3+2]=c.b;D[i]=(1-y/px.h)*.5+r()*.3;
    const j=(i*3)%target.length;T[i*3]=target[j];T[i*3+1]=target[j+1];T[i*3+2]=target[j+2];}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(P,3));pg.setAttribute('color',new THREE.BufferAttribute(C,3));
  const pts=new THREE.Points(pg,new THREE.PointsMaterial({size:.07,vertexColors:true,map:dotTex(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));pts.frustumCulled=false;scene.add(pts);
  const c=cam(30);const F=fit(model);const tgt=V(0,1.15,0);
  return {scene,camera:c,theme:'dark',bloom:[.7,.85,.5],marks:[{t:.02,s:'scan'},{t:.36,s:'swell'}],update(t,TT){
    const sweep=sstep(.04,.34,t);scan.position.y=ph/2-sweep*ph;scan.material.opacity=t<.36?1:0;
    card.rotation.y=Math.sin(TT*.4)*.08-.05;card.position.y=1.35+Math.sin(TT*.9)*.03;
    const lift=sstep(.32,.8,t);plane.material.opacity=back.material.opacity=1-sstep(.32,.5,t);card.visible=t<.52;
    for(let i=0;i<cnt;i++){const k=eio((lift-D[i]*.5)/.5);const sw=Math.sin(k*Math.PI)*.45;
      P[i*3]=lerp(S[i*3],T[i*3],k)+sw*Math.sin(i*1.7);P[i*3+1]=lerp(S[i*3+1],T[i*3+1],k)+sw*.5*Math.cos(i*.9);P[i*3+2]=lerp(S[i*3+2],T[i*3+2],k)+sw*Math.cos(i*1.3);}
    pg.attributes.position.needsUpdate=true;pts.visible=t>.3;pts.material.opacity=1-sstep(.82,.96,t);
    const show=sstep(.72,.94,t);model.items.forEach(it=>{it.mesh.material.opacity=show;it.mesh.visible=show>.01;});
    model.group.rotation.y=lerp(-.4,.5,esine(t));const k2=sstep(.55,1,t);tgt.set(0,lerp(1.15,F.c.y,k2),0);orbit(c,tgt,lerp(-.15,.35,esine(t)),lerp(5.6,F.r*3.1+1,k2),lerp(.5,F.r*.7+.4,k2));
  }};
}
function shotExplode(E,st){
  const {scene}=studio(E);const model=buildModel(st.parts);scene.add(model.group);
  const c=cam(32);const F=fit(model);const sp=Math.max(.5,F.r*.55);
  return {scene,camera:c,theme:'light',bloom:[.2,.92],marks:[{t:.1,s:'whoosh'}],update(t,TT){
    const e=eio(sstep(.08,.6,t));model.group.position.y=e*sp*.45;explodeAt(model,e*sp);model.group.rotation.y=lerp(.3,-.5,esine(t));
    const bs=new THREE.Box3().setFromObject(model.group).getBoundingSphere(new THREE.Sphere());const rr=Math.max(.6,bs.radius);
    orbit(c,bs.center,lerp(.5,-.25,esine(t)),rr*3+1,rr*.5+.3);
  },labels(t){if(t<.5)return[];const out=[];const seen=new Set();
    for(const it of model.items){if(seen.has(it.part.name))continue;seen.add(it.part.name);const p=new THREE.Box3().setFromObject(it.mesh).getCenter(V());
      out.push({p,text:it.part.name,sub:(MATS[it.part.material]||MATS.other).label,a:sstep(.5,.64,t)});}return out.slice(0,10);}};
}
function globeScene(){const scene=new THREE.Scene();scene.background=col('#02040a');scene.add(stars());
  const sunL=new THREE.DirectionalLight('#ffffff',2.1);scene.add(sunL);scene.add(new THREE.AmbientLight('#3a4a7a',.35));
  const earth=makeEarth();scene.add(earth);scene.userData.labelSpace=earth;return {scene,earth,sunL};}
function shotGlobe(E,st,stats){
  const {scene,earth,sunL}=globeScene();const S=st.stages;const edges=stats.edges.slice().reverse();
  const arcs=edges.map(([a,b])=>{const m=arcMesh(arcPoints(S[a],S[b]),'#8fc3ff',.0045);earth.add(m);return m;});
  const mk=[];const seen={};S.forEach((s,i)=>{const k=s.lat.toFixed(1)+','+s.lon.toFixed(1);if(seen[k]!==undefined){mk[seen[k]].names.push(s);return;}seen[k]=mk.length;
    const m=marker(s.kind==='extract'?'#ffd27a':'#ffffff');placeOn(m,s.lat,s.lon);earth.add(m);mk.push({m,names:[s],v:ll2v(s.lat,s.lon,1.004),i});});
  const last=S[S.length-1];const startDir=ll2v(last.lat,last.lon).normalize();
  const ex=S.filter(s=>s.kind==='extract');const endDir=ex.reduce((a,s)=>a.add(ll2v(s.lat,s.lon)),V()).normalize();if(endDir.length()<.1)endDir.copy(startDir);
  const q1=new THREE.Quaternion().setFromUnitVectors(startDir,endDir);const n=Math.max(1,arcs.length);const c=cam(32);
  sunL.position.copy(startDir.clone().applyAxisAngle(V(0,1,0),.9).multiplyScalar(10).add(V(0,4,0)));earth.userData.atm.material.uniforms.sun.value.copy(sunL.position).normalize();
  return {scene,camera:c,theme:'dark',bloom:[.55,.6,.45],n,marks:arcs.map((_,i)=>({t:.12+i/n*.62,s:'ping'})),update(t,TT){
    arcs.forEach((a,i)=>{const t0=.1+i/n*.62;setArc(a,sstep(t0,t0+.18,t),true);});
    mk.forEach(m=>{m.m.userData.ring.scale.setScalar(1+.4*Math.sin(TT*4+m.i));});
    earth.userData.clouds.rotation.y=TT*.01;
    const k=eio(sstep(.04,.92,t));const dir=startDir.clone().applyQuaternion(new THREE.Quaternion().slerp(q1,k));const d=lerp(3.1,3.9,Math.sin(k*Math.PI))+lerp(.3,0,t);
    c.position.copy(dir.multiplyScalar(d)).add(V(0,.3,0));c.lookAt(0,0,0);
  },labels(t){const out=[];const cd=c.position.clone().normalize();
    mk.forEach(m=>{const vis=m.v.clone().normalize().dot(cd);if(vis<.4)return;out.push({p:m.v.clone(),text:m.names[0].place,sub:m.names.filter(s=>s.kind==='extract').map(s=>(MATS[s.material]||MATS.other).label).join(', ')||null,a:sstep(.06,.2,t)*sstep(.4,.65,vis),dot:true});});return out;}};
}
function shotHop(E,from,to,km,mode){
  const {scene,earth,sunL}=globeScene();const curve=arcPoints(from,to,1.2);const arc=arcMesh(curve,'#ffffff',.0035);earth.add(arc);
  const ma=marker('#ffd27a'),mb=marker('#ffffff');placeOn(ma,from.lat,from.lon);placeOn(mb,to.lat,to.lon);earth.add(ma,mb);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.009,16,12),new THREE.MeshBasicMaterial({color:'#ffffff',toneMapped:false}));earth.add(head);
  const trail=particles(60,.03,'#8fc3ff',true);earth.add(trail);const tp=trail.geometry.attributes.position.array;
  const mid=curve.getPoint(.5).normalize();sunL.position.copy(mid.clone().applyAxisAngle(V(0,1,0),.7).multiplyScalar(10).add(V(0,3,0)));earth.userData.atm.material.uniforms.sun.value.copy(sunL.position).normalize();
  const c=cam(34);const ang=curve.getPoint(0).angleTo(curve.getPoint(1));const zoom=clamp(2.4+ang*1.1,2.5,3.9);
  return {scene,camera:c,theme:'dark',bloom:[.6,.6,.45],marks:[{t:.08,s:'whoosh'},{t:.86,s:'arrive'}],update(t,TT){
    const k=eio(sstep(.08,.86,t));setArc(arc,k);const p=curve.getPoint(Math.max(.001,k));head.position.copy(p);head.visible=t>.08&&t<.92;
    for(let i=0;i<60;i++){const q=curve.getPoint(Math.max(0,k-i*.004));tp[i*3]=q.x;tp[i*3+1]=q.y;tp[i*3+2]=q.z;}trail.geometry.attributes.position.needsUpdate=true;trail.material.opacity=head.visible?.7:0;
    mb.userData.ring.scale.setScalar(1+.5*sstep(.85,1,t)+.2*Math.sin(TT*5));earth.userData.clouds.rotation.y=TT*.01;
    const follow=curve.getPoint(clamp(k*.85+.07)).normalize();const dir=mid.clone().lerp(follow,.55).normalize();
    c.position.copy(dir.multiplyScalar(zoom)).add(V(0,.15,0));c.lookAt(follow.clone().multiplyScalar(.3));
  },labels(t){const cd=c.position.clone().normalize();const out=[];
    if(ll2v(from.lat,from.lon).dot(cd)>.3)out.push({p:ll2v(from.lat,from.lon,1.004),text:from.place,a:1-sstep(.7,.9,t),dot:true});
    if(ll2v(to.lat,to.lon).dot(cd)>.3)out.push({p:ll2v(to.lat,to.lon,1.004),text:to.place,a:sstep(.6,.85,t),dot:true});return out;},
  counter:t=>Math.round(km*eio(sstep(.08,.86,t))).toLocaleString()+' km'+(mode?' by '+mode:'')};
}

// ----- raw materials -----
function shotForest(E,s){
  const conif=/cedar|pine|spruce|fir|larch|conifer/i.test(s.title+' '+s.detail+' '+s.stat);
  const O=outdoor(E,{elev:14,azim:200,turb:5,ray:1.2,fogC:'#cdd8cf',fogN:20,fogF:180,hemi:['#e6f0ff','#3a4a2a',1],sunI:3.4,sunC:'#ffe0b8',size:22});const scene=O.scene;
  const H=(x,z)=>fbm(x*.03+3,z*.03+1)*7-3+Math.max(0,-z-20)*.25;
  scene.add(terrain(260,180,H,(x,z,y)=>col('#41612c').lerp(col('#7b7a46'),clamp(fbm(x*.1,z*.1)-.2)).lerp(col('#556b2f'),clamp(y/6)),groundTex('moss','#5a6a3a','#3b4f28')));
  const tg=mergeGroup(conif?conifer():broadleaf());const n=E.low?500:1100;const r=rng(5);const pos=[];
  for(let i=0;i<n*3&&pos.length<n;i++){const x=(r()-.5)*220,z=(r()-.5)*220;if(Math.hypot(x,z-2)<4.5||Math.hypot(x+4,z-10)<6)continue;pos.push([x,z,.8+r()*.9,r()*6]);}
  scene.add(forestInstances(tg,pos.length,i=>[V(pos[i][0],H(pos[i][0],pos[i][1])-.1,pos[i][1]),pos[i][2]*1.4,pos[i][3]],conif?'#86a45a':'#a2b85a'));
  // grass tufts
  const gg=new THREE.ConeGeometry(.04,.5,3);gg.translate(0,.25,0);const ng=E.low?1500:4000;const grass=new THREE.InstancedMesh(gg,std('#6d8a3a',1),ng);const m4=new THREE.Matrix4();
  for(let i=0;i<ng;i++){const x=(r()-.5)*24,z=(r()-.5)*24+4;m4.compose(V(x,H(x,z)-.02,z),new THREE.Quaternion().setFromEuler(new THREE.Euler((r()-.5)*.5,r()*6,(r()-.5)*.5)),V(1,.6+r(),1));grass.setMatrixAt(i,m4);grass.setColorAt(i,col('#ffffff').lerp(col('#c9b56a'),r()*.6));}
  scene.add(grass);
  const hero=conif?conifer():broadleaf();hero.scale.setScalar(2.2);shade(hero);const hy=H(0,2);const pivot=new THREE.Group();pivot.position.set(0,hy+.35,2);hero.position.y=-.35;pivot.add(hero);scene.add(pivot);
  const stump=new THREE.Mesh(new THREE.CylinderGeometry(.27,.32,.4,12),std('#e3c08e',.8));stump.position.set(0,hy+.18,2);shade(stump);scene.add(stump);
  const dust=particles(700,.16,'#d8c8a2');scene.add(dust);const dp=dust.geometry.attributes.position.array;const dr=[];for(let i=0;i<2100;i++)dr.push(r());
  const leaves=particles(300,.08,conif?'#3f6a32':'#7a9a3a');scene.add(leaves);const lp=leaves.geometry.attributes.position.array;
  const c=cam(34);
  return {scene,camera:c,theme:'light',expo:.6,bloom:[.15,.95],marks:[{t:.3,s:'creak'},{t:.66,s:'thud'}],update(t,TT){
    const f=sstep(.3,.68,t);pivot.rotation.z=-f*f*1.5;const imp=sstep(.66,1,t);
    for(let i=0;i<700;i++){const a=dr[i*3]*TAU,rad=dr[i*3+1]*5*eout(imp)+.3;dp[i*3]=4+Math.cos(a)*rad;dp[i*3+1]=hy+.1+Math.sin(Math.PI*clamp(imp*1.2-dr[i*3+2]*.2))*dr[i*3+2]*2.2;dp[i*3+2]=2+Math.sin(a)*rad*.7;}
    dust.geometry.attributes.position.needsUpdate=true;dust.material.opacity=imp>0?(1-imp)*.7:0;
    for(let i=0;i<300;i++){const ph=(dr[i*5%2100]+TT*.08)%1;lp[i*3]=(dr[(i*7)%2100]-.5)*14+Math.sin(TT+i)*.5;lp[i*3+1]=hy+8-ph*8;lp[i*3+2]=(dr[(i*11)%2100]-.5)*10+2;}
    leaves.geometry.attributes.position.needsUpdate=true;leaves.material.opacity=.8;
    const e=esine(t);look(c,V(lerp(-12,-6,e),hy+lerp(3.5,1.6,e),lerp(15,9.5,e)),V(lerp(0,2,e),hy+lerp(4,1.6,e),2));
  }};
}
function pitScene(E,{ore,top,sides,water,dig,trucks,o}){
  const O=outdoor(E,o);const scene=O.scene;const steps=10,R0=22,step=1.8,hh=1.4;const prof=[new THREE.Vector2(0,-steps*hh-.01)];
  for(let i=steps;i>=0;i--){const r=R0-i*step;prof.push(new THREE.Vector2(r-step*.62,-i*hh),new THREE.Vector2(r,-i*hh+(i?hh*.92:0)));}prof.push(new THREE.Vector2(R0+120,0));
  const pg=new THREE.LatheGeometry(prof,sides);pg.scale(1.3,1,1);const p=pg.attributes.position;const cs=[];const oc=col(ore),tc=col(top);
  for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i),z=p.getZ(i);const n=fbm(x*.15,z*.15+y,3);const cc=tc.clone().lerp(oc,clamp(-y/(steps*hh)*1.3)).multiplyScalar(.8+n*.4);
    if(Math.hypot(x/1.3,z)>R0+3)cc.copy(tc).multiplyScalar(.85+n*.3);cs.push(cc.r,cc.g,cc.b);}
  pg.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));pg.computeVertexNormals();
  const pit=new THREE.Mesh(pg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,side:THREE.DoubleSide,map:groundTex('rock2','#f2eee8','#cfc8be')}));pit.receiveShadow=true;scene.add(pit);
  const r=rng(9);const tr=[];
  if(trucks)for(let i=0;i<7;i++){const g=new THREE.Group();const y=std('#f2b705',.5,.1),dk=std('#1d1d1f',.6);
    const chassis=new THREE.Mesh(new RoundedBoxGeometry(2.2,.5,1.2,2,.08),y);chassis.position.y=.75;const bed=new THREE.Mesh(new RoundedBoxGeometry(1.5,.7,1.3,2,.06),std(ore,1));bed.position.set(-.3,1.35,0);
    const cab=new THREE.Mesh(new RoundedBoxGeometry(.55,.55,1,2,.06),dk);cab.position.set(.75,1.3,0);g.add(chassis,bed,cab);
    for(const [wx,wz] of [[-.7,.6],[-.7,-.6],[.7,.6],[.7,-.6]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.35,16),dk);w.rotation.x=Math.PI/2;w.position.set(wx,.42,wz);g.add(w);}
    g.scale.setScalar(1.7);shade(g);scene.add(g);tr.push(g);}
  let boom,arm;
  if(dig){const ex=new THREE.Group();const y=std('#f2b705',.5),dk=std('#2b2b2b',.8);
    const t1=new THREE.Mesh(new RoundedBoxGeometry(2.8,.6,2.2,2,.1),dk);t1.position.y=.3;const body=new THREE.Mesh(new RoundedBoxGeometry(2.2,1.1,1.8,2,.12),y);body.position.y=1.15;
    boom=new THREE.Group();boom.position.set(.9,1.5,0);const bm=new THREE.Mesh(new RoundedBoxGeometry(3,.35,.4,2,.08),y);bm.position.x=1.5;boom.add(bm);
    arm=new THREE.Group();arm.position.x=3;const am=new THREE.Mesh(new RoundedBoxGeometry(2.2,.28,.32,2,.06),y);am.position.x=1.1;arm.add(am);const bk=new THREE.Mesh(new RoundedBoxGeometry(.8,.6,.9,2,.08),dk);bk.position.x=2.2;arm.add(bk);boom.add(arm);
    ex.add(t1,body,boom);shade(ex);const lv=4,rr=R0-lv*step+step*.4;ex.position.set(rr*1.3*.7,-lv*hh,rr*.7);ex.rotation.y=Math.PI*.75;scene.add(ex);}
  if(water){const w=new THREE.Mesh(new THREE.CircleGeometry(R0-steps*step+1.5,sides),new THREE.MeshStandardMaterial({color:'#3f9e9a',roughness:.05,metalness:.4}));w.rotation.x=-Math.PI/2;w.scale.set(1.3,1,1);w.position.y=-steps*hh+.4;scene.add(w);}
  const rub=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.5,0),std('#ffffff',1),E.low?150:400);const m4=new THREE.Matrix4();
  for(let i=0;i<rub.count;i++){const a=r()*1.2-.6,rad=R0+3+r()*6;const sc=.4+r()*1.8;m4.compose(V(Math.cos(a)*rad*1.3,sc*.15,Math.sin(a)*rad),new THREE.Quaternion().setFromEuler(new THREE.Euler(r()*3,r()*3,r()*3)),V(sc,sc*.7,sc));rub.setMatrixAt(i,m4);rub.setColorAt(i,oc.clone().multiplyScalar(.6+r()*.6));}
  shade(rub);scene.add(rub);
  const dust=particles(160,1.4,'#efe4d0');scene.add(dust);const dp=dust.geometry.attributes.position.array;const dr=[];for(let i=0;i<1500;i++)dr.push(r());
  const c=cam(36);
  return {scene,camera:c,theme:'light',expo:.85,bloom:[.12,.95],update(t,TT){
    tr.forEach((g,i)=>{const lvl=2+i;const rad=R0-lvl*step+step*.32;const a=TT*.1*(i%2?1:-1)+i*.9;g.position.set(Math.cos(a)*rad*1.3,-lvl*hh,Math.sin(a)*rad);g.rotation.y=-a+(i%2?-Math.PI/2:Math.PI/2);});
    if(boom){const cy=(TT*.4)%1;boom.rotation.z=lerp(.35,-.2,esine(Math.sin(cy*TAU)*.5+.5));arm.rotation.z=lerp(-1.3,-.4,Math.sin(cy*TAU+1)*.5+.5);}
    for(let i=0;i<160;i++){const ph=(dr[i*3]+TT*.04)%1;dp[i*3]=(dr[i*3+1]-.5)*50+ph*8;dp[i*3+1]=-12+ph*10;dp[i*3+2]=(dr[i*3+2]-.5)*40;}dust.geometry.attributes.position.needsUpdate=true;dust.material.opacity=.12;
    const e=esine(t);const a=lerp(1.05,.35,e);const d=lerp(44,30,e);look(c,V(Math.cos(a)*d,lerp(11,20,e),Math.sin(a)*d),V(0,lerp(-4,-10,e),0));
  }};
}
const shotMine=(E,s,m)=>pitScene(E,{ore:m.ore||'#8c5a3c',top:'#b19c80',sides:72,trucks:true,o:{elev:22,azim:120,turb:8,ray:1,fogC:'#d9cdb8',fogN:60,fogF:400,hemi:['#fff3e0','#6a5040',1],size:45}});
const shotQuarry=(E,s)=>pitScene(E,{ore:s.material==='glass'||s.material==='silicon'?'#e9dcbc':'#efe9dd',top:'#8e9a70',sides:56,water:true,dig:true,trucks:true,o:{elev:20,azim:140,turb:4,ray:1.4,fogC:'#dfe6ea',fogN:60,fogF:420,size:45}});
function shotOil(E){
  const O=outdoor(E,{elev:5,azim:250,turb:10,ray:3,mie:.012,fogC:'#e8b48a',fogN:30,fogF:300,hemi:['#ffd7b0','#6a4a30',.8],sunI:3,sunC:'#ffb070',size:30});const scene=O.scene;
  const H=(x,z)=>Math.sin(x*.05+z*.02)*1.4+fbm(x*.02,z*.02)*4;scene.add(terrain(300,150,H,(x,z,y)=>col('#c99a62').lerp(col('#e6c08a'),clamp(y/5)),groundTex('sand','#e0bb85','#c29563')));
  const jacks=[];const r=rng(21);
  for(let i=0;i<16;i++){const g=new THREE.Group();const x=(i%5)*11-22+r()*4,z=Math.floor(i/5)*-13+4+r()*4;g.position.set(x,H(x,z),z);g.rotation.y=r()*.6-.3;
    const m=std(i%4?'#26292f':'#c0392b',.5,.4);const base=new THREE.Mesh(new RoundedBoxGeometry(3.4,.35,1,2,.05),m);base.position.y=.17;
    const a1=new THREE.Mesh(new THREE.BoxGeometry(.18,2.6,.18),m);a1.position.set(0,1.4,.32);a1.rotation.x=-.12;const a2=a1.clone();a2.position.z=-.32;a2.rotation.x=.12;
    const beam=new THREE.Group();beam.position.y=2.7;beam.add(new THREE.Mesh(new RoundedBoxGeometry(4.2,.32,.3,2,.05),m));
    const head=new THREE.Mesh(new THREE.CylinderGeometry(.85,.85,.4,24,1,false,-Math.PI/2,Math.PI),m);head.rotation.x=Math.PI/2;head.position.x=2.1;beam.add(head);
    const cw=new THREE.Mesh(new RoundedBoxGeometry(.8,.8,.5,2,.08),m);cw.position.x=-1.9;beam.add(cw);
    const rod=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,2.4,6),std('#aaa',.3,1));rod.position.set(2.95,1.3,0);
    g.add(base,a1,a2,beam,rod);shade(g);scene.add(g);jacks.push({beam,ph:r()*6});}
  const c=cam(32);
  return {scene,camera:c,theme:'light',expo:.55,bloom:[.3,.85],update(t,TT){jacks.forEach(j=>{j.beam.rotation.z=Math.sin(TT*1.5+j.ph)*.26;});
    const e=esine(t);look(c,V(lerp(16,3,e),lerp(4,2.4,e),lerp(16,10,e)),V(lerp(0,-3,e),2.2,-4));}};
}
function shotFarm(E,s){
  const rubber=s.material==='rubber';const O=outdoor(E,{elev:28,azim:160,turb:7,ray:1.5,fogC:rubber?'#b9c8b4':'#dfe2cc',fogN:20,fogF:200,hemi:['#f4fff0','#3e4a2c',1.1],size:25});const scene=O.scene;
  scene.add(terrain(240,60,(x,z)=>fbm(x*.03,z*.03)*.8,(x,z)=>col(rubber?'#5a4a32':'#8a7556').lerp(col('#6b5a3e'),fbm(x*.2,z*.2)),groundTex('soil','#7d6a4c','#5e4d36')));
  const r=rng(31);const tree=rubber?(()=>{const g=new THREE.Group();const t=new THREE.Mesh(new THREE.CylinderGeometry(.18,.24,4,8),std('#8a8172',1));t.position.y=2;g.add(t);
    for(let i=0;i<5;i++){const s2=new THREE.Mesh(new THREE.IcosahedronGeometry(1.3,1),std('#2f5a2b',.9));s2.position.set((r()-.5)*1.6,4.6+r(),(r()-.5)*1.6);g.add(s2);}return g;})():(()=>{const g=new THREE.Group();
    const t=new THREE.Mesh(new THREE.CylinderGeometry(.04,.06,.8,5),std('#5d4b33',1));t.position.y=.4;g.add(t);for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(.32,1),std('#55703a',.9));b.position.set((r()-.5)*.5,.8+r()*.4,(r()-.5)*.5);g.add(b);}
    if(s.material==='fabric')for(let i=0;i<6;i++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(.09,1),std('#fbfaf5',1));b.position.set((r()-.5)*.7,.75+r()*.6,(r()-.5)*.7);g.add(b);}return g;})();
  const tg=mergeGroup(tree);const sp=rubber?3.6:1.3;const pos=[];for(let row=-14;row<14;row++)for(let k=-22;k<22;k++){if(rubber&&row===0&&Math.abs(k)<2)continue;pos.push([k*sp+(r()-.5)*.3,row*sp*1.4,.85+r()*.3]);}
  scene.add(forestInstances(tg,pos.length,i=>[V(pos[i][0],0,pos[i][1]),pos[i][2],r()*6],'#a8c06a'));
  let drip,fill;
  if(rubber){const ht=new THREE.Mesh(new THREE.CylinderGeometry(.36,.44,6,16),std('#8d8576',.9));ht.position.y=3;shade(ht);scene.add(ht);
    const cut=new THREE.Mesh(new THREE.TorusGeometry(.385,.03,8,48,Math.PI*1.2),std('#f6f3ea',.3));cut.position.y=1.6;cut.rotation.set(Math.PI/2+.3,0,0);scene.add(cut);
    const cup=new THREE.Mesh(new THREE.CylinderGeometry(.2,.14,.25,24,1,true),std('#222',.4,0,{side:THREE.DoubleSide}));cup.position.set(0,1.02,.48);scene.add(cup);
    fill=new THREE.Mesh(new THREE.CylinderGeometry(.19,.14,.2,24),std('#fbf8ee',.2));fill.position.copy(cup.position);scene.add(fill);
    drip=new THREE.Mesh(new THREE.SphereGeometry(.04,12,10),std('#fbf8ee',.1));scene.add(drip);}
  const c=cam(rubber?30:36);
  return {scene,camera:c,theme:'light',expo:.6,bloom:[.12,.95],marks:rubber?[.2,.4,.6,.8].map(x=>({t:x,s:'drip'})):[],update(t,TT){
    if(drip){const ph=(t*5)%1;drip.position.set(0,1.45-ph*.35,.46);drip.scale.setScalar(ph<.1?ph*10:1);fill.scale.y=.2+t*.8;fill.position.y=.94+fill.scale.y*.1;}
    const e=esine(t);if(rubber)look(c,V(lerp(5,1.6,e),lerp(3.4,1.6,e),lerp(6,2.6,e)),V(0,lerp(2.4,1.3,e),0));else look(c,V(lerp(-14,-4,e),lerp(6,1.8,e),lerp(12,5,e)),V(0,.6,0));}};
}

// ----- processing -----
const MOLTEN_FS=`uniform float uT;varying vec2 vU;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
void main(){vec2 p=vU*6.+vec2(0.,-uT*1.5);float v=n(p)*.6+n(p*2.3+uT*.4)*.3+n(p*5.)*.1;vec3 c=mix(vec3(1.,.28,.02),vec3(1.,.8,.4),smoothstep(.35,.8,v));gl_FragColor=vec4(c*1.7,1.);}`;
function molten(){return new THREE.ShaderMaterial({uniforms:{uT:{value:0}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:MOLTEN_FS,toneMapped:false});}
function foundry(E,bg='#0b0a0c'){const scene=new THREE.Scene();scene.background=col(bg);scene.fog=new THREE.Fog(bg,8,40);scene.environment=E.env;scene.environmentIntensity=.25;
  scene.add(new THREE.HemisphereLight('#3a3f55','#100c0a',.6));const floor=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshStandardMaterial({color:'#1b1917',roughness:.55,metalness:.4,map:groundTex('conc','#3a3836','#262422')}));
  floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  for(let i=0;i<6;i++){const col_=new THREE.Mesh(new THREE.BoxGeometry(.6,12,.6),std('#2a2c33',.6,.6));col_.position.set(-12+i*5,6,-9);scene.add(col_);}
  const beam=new THREE.Mesh(new THREE.BoxGeometry(34,.8,.8),std('#2a2c33',.6,.6));beam.position.set(0,9,-9);scene.add(beam);return scene;}
function shotSmelt(E,s,m){
  const metal=col(m.color);const scene=foundry(E);
  const glowL=new THREE.PointLight('#ff6a1f',60,20,1.6);glowL.position.set(0,2.5,1);scene.add(glowL);const key=new THREE.DirectionalLight('#8fa6ff',1.6);key.position.set(-6,8,6);scene.add(key);const rimL=new THREE.DirectionalLight('#ffd2a8',1.4);rimL.position.set(4,6,-8);scene.add(rimL);
  const cru=new THREE.Group();cru.position.set(-2.8,3.3,0);const cm=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[1,0],[1.15,.2],[1.2,1.8],[1.05,1.8],[.95,.25],[0,.25]].map(a=>new THREE.Vector2(a[0],a[1])),48),std('#6b625c',.45,.7));cm.position.y=-.9;cru.add(cm);
  const mtop=new THREE.Mesh(new THREE.CircleGeometry(.98,48),molten());mtop.rotation.x=-Math.PI/2;mtop.position.y=-.15;cru.add(mtop);scene.add(cru);
  const streamM=molten();const stream=new THREE.Mesh(new THREE.CylinderGeometry(.08,.13,1,16,1,true),streamM);scene.add(stream);
  const ings=[];for(let i=0;i<8;i++){const x=-1.3+i*1.1;const mo=new THREE.Mesh(new RoundedBoxGeometry(.95,.42,1.7,2,.05),std('#2a2624',.4,.7));mo.position.set(x,.21,0);mo.receiveShadow=true;scene.add(mo);
    const ing=new THREE.Mesh(new RoundedBoxGeometry(.75,.3,1.4,2,.06),new THREE.MeshStandardMaterial({color:'#ffb347',emissive:'#ff6a14',emissiveIntensity:2,roughness:.25,metalness:.9,roughnessMap:brushTex()}));ing.position.set(x,.43,0);scene.add(ing);ings.push(ing);}
  const sparks=particles(900,.05,'#ffb055',true);sparks.material.toneMapped=false;sparks.material.color.multiplyScalar(3);scene.add(sparks);const sp=sparks.geometry.attributes.position.array;const r=rng(41);const sr=[];for(let i=0;i<2700;i++)sr.push(r());
  const heat=particles(200,.6,'#ff8a3a',true);heat.material.opacity=.06;scene.add(heat);const hp=heat.geometry.attributes.position.array;
  const c=cam(34);
  return {scene,camera:c,theme:'dark',expo:1,bloom:[.6,.75,.4],marks:[{t:.24,s:'pour'}],update(t,TT){
    streamM.uniforms.uT.value=mtop.material.uniforms.uT.value=TT;
    const pour=sstep(.06,.26,t);cru.rotation.z=-pour*1.1;const ang=-pour*1.1;
    const cur=clamp((t-.24)/.64)*8;const idx=Math.min(7,Math.floor(cur));const tx=-1.3+idx*1.1;const land=V(tx,.5,0);
    const fx=-1.3+clamp(cur-.5,0,7)*1.1;cru.position.x=lerp(-2.8,fx-1.3,sstep(.2,.3,t));const lip=V(cru.position.x+Math.cos(ang)*1.18-Math.sin(ang)*.9,3.3+Math.sin(ang)*1.18+Math.cos(ang)*.9,0);land.x=lip.x;
    stream.visible=t>.22&&t<.9;const mid=lip.clone().add(land).multiplyScalar(.5);stream.position.copy(mid);const dv=land.clone().sub(lip);stream.scale.y=dv.length();stream.quaternion.setFromUnitVectors(V(0,1,0),dv.normalize().negate());
    ings.forEach((g,i)=>{const fill=clamp(cur-i);g.scale.y=Math.max(.02,fill);g.position.y=.28+.15*fill;const cool=clamp((t-(.26+i*.08))/.55);g.material.emissiveIntensity=fill>0?(1-cool)*2.4:0;g.material.color.copy(col('#ffb347').lerp(metal,cool));g.visible=fill>.01;});
    glowL.intensity=50+Math.sin(TT*23)*6+Math.sin(TT*7)*8;glowL.position.x=tx;
    for(let i=0;i<900;i++){const ph=(sr[i*3]+TT*.9)%1;const a=sr[i*3+1]*TAU;const v=1.3+sr[i*3+2]*2.2;sp[i*3]=tx+Math.cos(a)*v*ph;sp[i*3+1]=.6+v*ph*1.5-6*ph*ph;sp[i*3+2]=Math.sin(a)*v*ph;}
    sparks.geometry.attributes.position.needsUpdate=true;sparks.material.opacity=stream.visible?1:0;
    for(let i=0;i<200;i++){const ph=(sr[i]+TT*.15)%1;hp[i*3]=tx+(sr[i+300]-.5)*2;hp[i*3+1]=.5+ph*4;hp[i*3+2]=(sr[i+600]-.5)*2;}heat.geometry.attributes.position.needsUpdate=true;
    const e=esine(t);look(c,V(lerp(7,3.5,e),lerp(3.5,1.7,e),lerp(8,5,e)),V(lerp(-1,2,e),1.1,0));
  }};
}
function shotMill(E){
  const scene=foundry(E,'#1c1a18');scene.fog=new THREE.Fog('#1c1a18',10,45);const key=shadowLight('#fff1db',3,[4,10,6],8);scene.add(key);scene.add(new THREE.HemisphereLight('#ffe9cc','#2a2018',.7));
  for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(2.2,.08,.5),glow('#fff3dc',2));l.position.set(-4+i*4,7,0);scene.add(l);}
  const table=new THREE.Mesh(new RoundedBoxGeometry(18,.9,2.4,2,.05),std('#5d6168',.4,.7));table.position.y=.45;shade(table);scene.add(table);
  const rollers=[];for(let i=0;i<16;i++){const ro=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,2.2,16),std('#9aa0a8',.3,1));ro.rotation.x=Math.PI/2;ro.position.set(-8+i*1.1,.95,0);scene.add(ro);rollers.push(ro);}
  const saw=new THREE.Group();saw.position.set(0,1.7,0);const disc=new THREE.Mesh(new THREE.CylinderGeometry(1.35,1.35,.04,96),new THREE.MeshStandardMaterial({color:'#d0d5dc',metalness:1,roughness:.3,roughnessMap:brushTex()}));disc.rotation.x=Math.PI/2;const blade=new THREE.Group();saw.add(blade);blade.add(disc);
  for(let i=0;i<40;i++){const tooth=new THREE.Mesh(new THREE.ConeGeometry(.06,.16,3),disc.material);const a=i/40*TAU;tooth.position.set(Math.cos(a)*1.4,Math.sin(a)*1.4,0);tooth.rotation.z=a-Math.PI/2;blade.add(tooth);}
  const guard=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,.5,48,1,true,0,Math.PI),std('#f2b705',.5));guard.rotation.x=Math.PI/2;guard.rotation.y=Math.PI/2;guard.position.y=.05;saw.add(guard);scene.add(saw);
  const wm=new THREE.MeshStandardMaterial({color:'#e8c896',map:woodTex(),roughness:.7});const bark=std('#5a3e2b',1);
  const endTex=canvasTex('rings',256,256,(g)=>{g.fillStyle='#e6c08c';g.fillRect(0,0,256,256);for(let i=0;i<20;i++){g.strokeStyle=i%2?'#c79a62':'#d8ad74';g.lineWidth=3;g.beginPath();g.arc(128+Math.sin(i)*3,128,i*6.4,0,TAU);g.stroke();}},true,false);
  const log=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,7,24),[bark,new THREE.MeshStandardMaterial({map:endTex}),new THREE.MeshStandardMaterial({map:endTex})]);log.rotation.z=Math.PI/2;shade(log);scene.add(log);
  const planks=[];for(let i=0;i<5;i++){const p=new THREE.Mesh(new RoundedBoxGeometry(7,.18,1.05,1,.03),wm);shade(p);scene.add(p);planks.push(p);}
  const dust=particles(700,.05,'#f0d8a8',true);dust.material.opacity=.8;scene.add(dust);const dp=dust.geometry.attributes.position.array;const r=rng(51);const dr=[];for(let i=0;i<2100;i++)dr.push(r());
  const c=cam(34);
  return {scene,camera:c,theme:'dark',expo:.95,bloom:[.35,.8],update(t,TT){blade.rotation.z=-TT*16;
    rollers.forEach(ro=>ro.rotation.y=TT*3);const feed=lerp(-6,4,eio(sstep(.05,.85,t)));const logLen=clamp(-(feed-3.5),0,7);
    log.visible=logLen>.05;log.scale.y=logLen/7;log.position.set(-logLen/2,1.6,0);const pl=clamp(feed+3.5,0,7);
    planks.forEach((p,i)=>{p.visible=pl>.05;p.scale.x=pl/7;const sep=sstep(.6,.95,t);p.position.set(pl/2,1.6+(i-2)*.2*(1+sep*1.4),(i-2)*.05*sep*9);});
    for(let i=0;i<700;i++){const ph=(dr[i*3]+TT*1.6)%1;dp[i*3]=-ph*2.4*dr[i*3+1];dp[i*3+1]=1.6+ph*2*dr[i*3+2]-ph*ph;dp[i*3+2]=(dr[i*3+1]-.5)*ph*2.6;}
    dust.geometry.attributes.position.needsUpdate=true;dust.visible=log.visible&&pl>0;
    const e=esine(t);look(c,V(lerp(-5.5,3.8,e),lerp(3,2.2,e),lerp(6.5,5.4,e)),V(lerp(-1,1,e),1.4,0));}};
}
function shotKiln(E,s,m,st){
  const scene=foundry(E,'#120a07');const heat=new THREE.PointLight('#ff7b2e',40,16,1.3);heat.position.set(0,2.4,-4);scene.add(heat);
  const arch=new THREE.Mesh(new THREE.CylinderGeometry(3,3,26,48,1,true,Math.PI/2,Math.PI),new THREE.MeshStandardMaterial({color:'#7a3f26',roughness:1,side:THREE.BackSide,emissive:'#ff5a14',emissiveIntensity:.0,map:canvasTex('brick',256,256,(g)=>{g.fillStyle='#8a4a2e';g.fillRect(0,0,256,256);g.strokeStyle='#4a2416';g.lineWidth=4;for(let y=0;y<256;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(256,y);g.stroke();for(let x=(y/32)%2*32;x<256;x+=64){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+32);g.stroke();}}})}));
  arch.rotation.x=Math.PI/2;arch.position.set(0,0,-8);arch.material.map.repeat.set(6,10);scene.add(arch);
  const glowStrip=new THREE.Mesh(new THREE.PlaneGeometry(5,8),new THREE.MeshBasicMaterial({color:'#ff7a2a',transparent:true,opacity:.35,toneMapped:false,blending:THREE.AdditiveBlending,depthWrite:false}));glowStrip.position.set(0,2,-8);scene.add(glowStrip);
  const it=st.parts.find(p=>p.material===s.material)||st.parts[0];const cart=new THREE.Group();scene.add(cart);const items=[];
  const raw=col(s.material==='graphite'?'#555a60':'#d9c8ae');const fin=col(it.color||(MATS[s.material]||MATS.other).color);
  for(let z=0;z<6;z++)for(let x=-1;x<=1;x++){const deck=new THREE.Mesh(new RoundedBoxGeometry(1.3,.14,1.3,1,.03),std('#a89b8e',1));deck.position.set(x*1.5,.5,-z*2.6);cart.add(deck);
    const mat=new THREE.MeshStandardMaterial({color:raw.clone(),roughness:.5,emissive:'#ff5a14',emissiveIntensity:0});
    if(s.material==='graphite'){for(let k=0;k<9;k++){const rod=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.2,10),mat);rod.rotation.z=Math.PI/2;rod.position.set(x*1.5,.62+(k%3)*.09,-z*2.6+(Math.floor(k/3)-1)*.25);cart.add(rod);}}
    else{const g=it.shape==='cup'?partGeometry({...it,size:[.42,.95,.42]}):new THREE.CylinderGeometry(.35,.3,.8,32);const mesh=new THREE.Mesh(g,mat);mesh.position.set(x*1.5,it.shape==='cup'?.57:.97,-z*2.6);cart.add(mesh);}
    items.push({m:mat,z});}
  const c=cam(40);
  return {scene,camera:c,theme:'dark',expo:1,bloom:[.9,.55,.6],update(t,TT){cart.position.z=lerp(-2,10,t);
    items.forEach(o=>{const wz=-o.z*2.6+cart.position.z;const inH=clamp(1-Math.abs(wz+6)/6);const passed=clamp((wz+3)/6);o.m.emissiveIntensity=inH*2.2;o.m.color.copy(raw.clone().lerp(fin,passed));});
    heat.intensity=34+Math.sin(TT*9)*4+Math.sin(TT*3.1)*5;glowStrip.material.opacity=.3+Math.sin(TT*5)*.05;
    const e=esine(t);look(c,V(lerp(.8,-.6,e),lerp(2,1.4,e),lerp(5.5,3.2,e)),V(0,.9,-8));}};
}
function shotPolymer(E,s,m,st){
  const pc=col((st.parts.find(p=>p.material===s.material)||{}).color||m.color);const {scene}=studio(E,{bg:'#e9edf2',floor:'#dfe4ea'});
  const steel=new THREE.MeshStandardMaterial({color:'#c4cad3',metalness:1,roughness:.3,roughnessMap:brushTex()});
  const hopper=new THREE.Mesh(new THREE.CylinderGeometry(1.2,.25,1.8,48,1,true),new THREE.MeshStandardMaterial({color:'#c4cad3',metalness:1,roughness:.3,side:THREE.DoubleSide}));hopper.position.set(-3,3.3,0);scene.add(hopper);
  const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,7,48,1,true,0,Math.PI*1.3),new THREE.MeshStandardMaterial({color:'#c4cad3',metalness:1,roughness:.3,side:THREE.DoubleSide}));barrel.rotation.z=Math.PI/2;barrel.rotation.x=-.9;barrel.position.set(0,2,0);shade(barrel);scene.add(barrel);
  const bands=[];for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.TorusGeometry(.5,.07,12,48),new THREE.MeshStandardMaterial({color:'#333',emissive:'#ff5a14',emissiveIntensity:0,roughness:.5}));b.rotation.y=Math.PI/2;b.position.set(-2+i*1.1,2,0);scene.add(b);bands.push(b);}
  const pts=[];for(let i=0;i<=240;i++){const u=i/240;pts.push(V(-3.4+u*6.8,Math.cos(u*TAU*10)*.3,Math.sin(u*TAU*10)*.3));}
  const sg=new THREE.Group();sg.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),480,.06,8),steel));const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,6.8,16),steel);shaft.rotation.z=Math.PI/2;sg.add(shaft);sg.position.set(0,2,0);scene.add(sg);
  const melt=new THREE.Mesh(new THREE.CylinderGeometry(.33,.33,1,32),new THREE.MeshPhysicalMaterial({color:pc,roughness:.2,clearcoat:1}));melt.rotation.z=Math.PI/2;scene.add(melt);
  const ribbon=new THREE.Mesh(new RoundedBoxGeometry(1,.14,.55,1,.04),new THREE.MeshPhysicalMaterial({color:pc,roughness:.25,clearcoat:1}));shade(ribbon);scene.add(ribbon);
  const n=E.low?300:700;const pel=new THREE.InstancedMesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshPhysicalMaterial({color:pc,roughness:.3,clearcoat:.8}),n);scene.add(pel);const r=rng(61);const pr=[];for(let i=0;i<n*3;i++)pr.push(r());const m4=new THREE.Matrix4();
  const c=cam(34);
  return {scene,camera:c,theme:'light',expo:.9,bloom:[.15,.97],update(t,TT){sg.rotation.x=TT*3;bands.forEach((b,i)=>{b.material.emissiveIntensity=sstep(.1+i*.08,.3+i*.08,t)*2;});
    for(let i=0;i<n;i++){const ph=(pr[i*3]+TT*.35)%1;m4.makeTranslation(-3+(pr[i*3+1]-.5)*1.6*(1-ph),6.2-ph*4.4,(pr[i*3+2]-.5)*1.6*(1-ph));pel.setMatrixAt(i,m4);}pel.instanceMatrix.needsUpdate=true;
    const f=sstep(.1,.7,t);melt.scale.y=Math.max(.01,f*6);melt.position.set(-3.2+f*3,2,0);const out=sstep(.55,1,t);ribbon.visible=out>0;ribbon.scale.x=Math.max(.01,out*7);ribbon.position.set(3.5+out*3.5,1.15,0);
    const e=esine(t);look(c,V(lerp(-6,6,e),lerp(4.5,3.2,e),lerp(8.5,7.5,e)),V(lerp(-2,2,e),2,0));}};
}
function shotSpin(E,s,m,st){
  const fc=col((st.parts.find(p=>p.material===s.material)||{}).color||m.color);const {scene}=studio(E,{bg:'#efebe5',floor:'#e5dfd6'});const spools=[];
  const frame=new THREE.Mesh(new RoundedBoxGeometry(12,.3,3.6,2,.05),std('#8a9098',.4,.7));frame.position.y=.6;shade(frame);scene.add(frame);
  const top=new THREE.Mesh(new RoundedBoxGeometry(12,.2,.4,2,.05),std('#8a9098',.4,.7));top.position.set(0,3.6,-.8);scene.add(top);
  for(let i=0;i<18;i++){const g=new THREE.Group();g.position.set((i%9)*1.3-5.2,1.35,Math.floor(i/9)*-1.6+.8);const core=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,1.5,12),std('#9a7a58',.6));
    const yarn=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,1,32),new THREE.MeshPhysicalMaterial({color:fc,roughness:1,sheen:1,sheenColor:col('#ffffff'),map:weaveTex()}));g.add(core,yarn);shade(g);scene.add(g);
    const thr=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,2.2,4),new THREE.MeshBasicMaterial({color:fc}));thr.position.set(g.position.x,2.6,g.position.z-.4);thr.rotation.x=.35;scene.add(thr);spools.push({g,yarn});}
  const fl=particles(500,.15,'#ffffff');fl.material.opacity=.6;scene.add(fl);const fp=fl.geometry.attributes.position.array;const r=rng(71);const fr=[];for(let i=0;i<1500;i++)fr.push(r());
  const c=cam(34);
  return {scene,camera:c,theme:'light',bloom:[.2,.9],update(t,TT){spools.forEach((s2,i)=>{s2.g.rotation.y=TT*(9+i%3);const k=.25+t*.75;s2.yarn.scale.set(k,k*.9+.1,k);});
    for(let i=0;i<500;i++){const ph=(fr[i*3]+TT*.08)%1;fp[i*3]=(fr[i*3+1]-.5)*14;fp[i*3+1]=5-ph*3.5;fp[i*3+2]=(fr[i*3+2]-.5)*6;}fl.geometry.attributes.position.needsUpdate=true;
    const e=esine(t);look(c,V(lerp(-6,4.5,e),lerp(3.2,2.2,e),lerp(6.5,5.5,e)),V(0,1.4,-.3));}};
}

// ----- making: parts formed on a CNC bed -----
function shotMake(E,st,s){
  const ids=s&&s.parts&&s.parts.length?s.parts:st.parts.map(p=>p.id);const {scene}=studio(E,{bg:'#0d1016',floor:'#151922',dark:true,key:2.6});
  const plane=new THREE.Plane(V(0,-1,0),0);const model=buildModel(st.parts,{clip:plane});scene.add(model.group);
  const sel=model.items.filter(it=>ids.includes(it.part.id));const rest=model.items.filter(it=>!ids.includes(it.part.id));
  rest.forEach(it=>{it.mesh.material=new THREE.MeshBasicMaterial({color:'#2b4a7a',wireframe:true,transparent:true,opacity:.2});});
  sel.forEach(it=>{const e=new THREE.LineSegments(new THREE.EdgesGeometry(it.mesh.geometry,25),new THREE.LineBasicMaterial({color:'#4da3ff',transparent:true,opacity:.4}));it.mesh.add(e);});
  const bed=new THREE.Mesh(new RoundedBoxGeometry(4.6,.16,4.6,2,.04),std('#20262f',.35,.6));bed.position.y=-.08;shade(bed);scene.add(bed);
  const gantry=new THREE.Group();const al=std('#c9ced6',.3,.9);for(const x of [-2.3,2.3]){const p=new THREE.Mesh(new THREE.BoxGeometry(.18,4,.18),al);p.position.set(x,2,0);gantry.add(p);}
  const bar=new THREE.Mesh(new THREE.BoxGeometry(4.8,.22,.26),al);bar.position.y=3.9;gantry.add(bar);const head=new THREE.Mesh(new RoundedBoxGeometry(.45,.6,.45,2,.06),std('#1d1d1f',.4));head.position.y=3.5;gantry.add(head);
  const beamM=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1,8),new THREE.MeshBasicMaterial({color:'#7cc4ff',toneMapped:false}));beamM.material.color.multiplyScalar(4);gantry.add(beamM);shade(gantry);scene.add(gantry);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.006,6,128),new THREE.MeshBasicMaterial({color:'#7cc4ff',toneMapped:false}));ring.material.color.multiplyScalar(3);ring.rotation.x=Math.PI/2;scene.add(ring);
  const sparks=particles(300,.035,'#9fd2ff',true);sparks.material.toneMapped=false;scene.add(sparks);const sp=sparks.geometry.attributes.position.array;const r=rng(5);const sr=[];for(let i=0;i<900;i++)sr.push(r());
  const top=model.height+.05;const c=cam(32);const F=fit(model);
  return {scene,camera:c,theme:'dark',expo:1,bloom:[1,.45,.5],update(t,TT){
    const h=lerp(-.02,top,eio(sstep(.05,.88,t)));plane.constant=h;const on=t>.04&&t<.9;ring.visible=beamM.visible=on;ring.position.y=h;ring.scale.setScalar(model.radius*1.15+.2);
    const a=TT*5;const hx=Math.cos(a)*model.radius*.9,hz=Math.sin(a)*model.radius*.9;gantry.position.z=hz;head.position.x=hx;beamM.position.set(hx,(3.5+h)/2,0);beamM.scale.y=Math.max(.01,3.5-h);
    for(let i=0;i<300;i++){const ph=(sr[i*3]+TT*1.2)%1;const an=sr[i*3+1]*TAU;sp[i*3]=hx+Math.cos(an)*ph*.8;sp[i*3+1]=h+ph*.6-ph*ph*1.2;sp[i*3+2]=hz+Math.sin(an)*ph*.8;}sparks.geometry.attributes.position.needsUpdate=true;sparks.visible=on;
    model.group.rotation.y=0;const an=lerp(.8,-.35,esine(t));orbit(c,V(0,F.c.y,0),an,lerp(F.r*3.4+1.6,F.r*2.9+1.3,t),lerp(F.r*.7+.8,F.r+1,t));}};
}

// ----- transport -----
const OCEAN_VS=`uniform float uT;varying vec3 vW;varying vec3 vN;
vec3 gw(vec2 d,float A,float L,float S,vec3 p,inout vec3 T,inout vec3 B){float k=6.2831/L;float c=sqrt(9.8/k);vec2 dn=normalize(d);float f=k*(dot(dn,p.xz)-c*uT*S);float a=A;
 T+=vec3(-dn.x*dn.x*(a*k*sin(f)),dn.x*(a*k*cos(f)),-dn.x*dn.y*(a*k*sin(f)));B+=vec3(-dn.x*dn.y*(a*k*sin(f)),dn.y*(a*k*cos(f)),-dn.y*dn.y*(a*k*sin(f)));
 return vec3(dn.x*(a*cos(f)),a*sin(f),dn.y*(a*cos(f)));}
void main(){vec3 p=(modelMatrix*vec4(position,1.)).xyz;vec3 T=vec3(1,0,0),B=vec3(0,0,1);vec3 q=p;
 q+=gw(vec2(1.,.3),.45,26.,1.,p,T,B);q+=gw(vec2(.7,1.),.3,15.,1.,p,T,B);q+=gw(vec2(-.4,.9),.15,8.,1.,p,T,B);q+=gw(vec2(.2,-1.),.07,4.,1.,p,T,B);
 vN=normalize(cross(B,T));vW=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`;
const OCEAN_FS=`uniform vec3 uSun;uniform vec3 uSky;uniform vec3 uDeep;uniform vec3 uFog;varying vec3 vW;varying vec3 vN;
void main(){vec3 v=normalize(cameraPosition-vW);vec3 n=normalize(vN);float fr=pow(1.-max(dot(n,v),0.),5.)*.9+.04;vec3 r=reflect(-v,n);
 float sp=pow(max(dot(r,normalize(uSun)),0.),220.)*6.;vec3 c=mix(uDeep,uSky,fr)+vec3(1.,.9,.75)*sp;float foam=smoothstep(.55,.9,vW.y);c=mix(c,vec3(.9),foam*.25);
 float d=length(cameraPosition-vW);c=mix(c,uFog,smoothstep(60.,420.,d));gl_FragColor=vec4(c,1.);}`;
function waveH(x,z,T){let y=0;const W=[[1,.3,.45,26],[.7,1,.3,15],[-.4,.9,.15,8],[.2,-1,.07,4]];for(const [dx,dz,A,L] of W){const l=Math.hypot(dx,dz);const k=TAU/L;const c=Math.sqrt(9.8/k);y+=A*Math.sin(k*((dx*x+dz*z)/l-c*T));}return y;}
function shotShip(E,s){
  const O=outdoor(E,{elev:9,azim:235,turb:5,ray:2.2,mie:.008,fogC:'#e3c9ad',fogN:80,fogF:600,hemi:['#ffe3c6','#203048',.9],sunI:3.2,sunC:'#ffd0a0',size:30});const scene=O.scene;
  const og=new THREE.PlaneGeometry(1200,1200,E.low?160:280,E.low?160:280);og.rotateX(-Math.PI/2);
  const ocean=new THREE.Mesh(og,new THREE.ShaderMaterial({uniforms:{uT:{value:0},uSun:{value:O.sunDir.clone()},uSky:{value:col('#c9b8a8')},uDeep:{value:col('#0b2a45')},uFog:{value:col('#e3c9ad')}},vertexShader:OCEAN_VS,fragmentShader:OCEAN_FS}));
  ocean.frustumCulled=false;scene.add(ocean);
  const ship=new THREE.Group();const sh=new THREE.Shape();sh.moveTo(-12,0);sh.lineTo(9,0);sh.quadraticCurveTo(13.5,.3,14.2,3.2);sh.lineTo(-12.4,3.2);sh.lineTo(-12,0);
  const hull=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:4.4,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:2}),[std('#1f2329',.5,.3),std('#a32a22',.6)]);hull.position.set(0,-1.6,-2.2);ship.add(hull);
  const boot=new THREE.Mesh(new THREE.BoxGeometry(25.6,.7,4.6),std('#a32a22',.6));boot.position.set(.5,-1.2,0);ship.add(boot);
  const br=new THREE.Group();const bw=new THREE.Mesh(new RoundedBoxGeometry(2.4,4.2,4.4,2,.08),std('#f1f1ee',.5));bw.position.y=3.6;br.add(bw);
  for(let i=0;i<3;i++){const w=new THREE.Mesh(new THREE.BoxGeometry(2.42,.22,4.42),glow('#ffe6b0',1.4));w.position.y=2.6+i*1;br.add(w);}
  const fun=new THREE.Mesh(new THREE.CylinderGeometry(.45,.55,2,16),std('#1d1d1f',.5));fun.position.set(-.4,6.4,0);br.add(fun);br.position.x=-10.2;ship.add(br);
  const pal=['#0071e3','#a32a22','#c27c0e','#1f6f5c','#d9d9d9','#5b3fa0','#e0703a','#30343c','#2d8bd4'];const r=rng(81);
  const cont=new THREE.InstancedMesh(new RoundedBoxGeometry(1.9,.8,.86,1,.03),std('#ffffff',.6,.2),14*5*5);let k=0;const m4=new THREE.Matrix4();
  for(let x=0;x<14;x++)for(let y=0;y<5;y++)for(let z=0;z<5;z++){if(y>=3&&r()<.3)continue;m4.makeTranslation(-7.4+x*1.96,2.05+y*.82,-1.78+z*.89);cont.setMatrixAt(k,m4);cont.setColorAt(k,col(pal[(r()*pal.length)|0]));k++;}
  cont.count=k;ship.add(cont);shade(ship);scene.add(ship);O.sun.target=ship;
  const wake=particles(500,.6,'#ffffff');wake.material.opacity=.55;scene.add(wake);const wp=wake.geometry.attributes.position.array;const wr=[];for(let i=0;i<1500;i++)wr.push(r());
  const c=cam(34);
  return {scene,camera:c,theme:'light',expo:.55,bloom:[.35,.85],marks:[{t:.05,s:'horn'}],update(t,TT){ocean.material.uniforms.uT.value=TT;const sx=lerp(-16,16,t);
    ship.position.set(sx,waveH(sx,0,TT)*.5+.15,0);ship.rotation.z=(waveH(sx+6,0,TT)-waveH(sx-6,0,TT))*.03;ship.rotation.x=Math.sin(TT*.7)*.02;
    for(let i=0;i<500;i++){const ph=(wr[i*3]+TT*.25)%1;wp[i*3]=sx-12-ph*30;wp[i*3+1]=waveH(sx-12-ph*30,0,TT)+.2;wp[i*3+2]=(wr[i*3+1]-.5)*(3+ph*10);}wake.geometry.attributes.position.needsUpdate=true;
    const e=esine(t);look(c,V(sx+lerp(-34,18,e),lerp(5,13,e),lerp(36,30,e)),V(sx,2.5,0));}};
}
function shotRoad(E){
  const O=outdoor(E,{elev:12,azim:210,turb:6,ray:1.8,fogC:'#d6dbe0',fogN:40,fogF:420,hemi:['#e8f0ff','#4a5a3a',1],sunI:3.2,size:30});const scene=O.scene;
  const H=(x,z)=>Math.abs(z)<9?0:fbm(x*.02,z*.02)*10*sstep(9,40,Math.abs(z));
  scene.add(terrain(600,180,H,(x,z,y)=>col('#5d7a3a').lerp(col('#a3a05a'),fbm(x*.03,z*.03)),groundTex('field','#7b8a4a','#5b6b38')));
  const road=new THREE.Mesh(new THREE.PlaneGeometry(600,10),std('#3a3d42',.85));road.rotation.x=-Math.PI/2;road.position.y=.03;road.receiveShadow=true;scene.add(road);
  const dash=new THREE.InstancedMesh(new THREE.PlaneGeometry(3,.18),new THREE.MeshBasicMaterial({color:'#e9e9e9'}),120);const m4=new THREE.Matrix4();for(let i=0;i<120;i++){m4.makeRotationX(-Math.PI/2);m4.setPosition(-300+i*5,.04,0);dash.setMatrixAt(i,m4);}scene.add(dash);
  const truck=new THREE.Group();const cab=new THREE.Mesh(new RoundedBoxGeometry(2.4,2.8,2.5,2,.2),std(ACC,.35,.2));cab.position.set(6.4,1.9,0);
  const glass=new THREE.Mesh(new THREE.BoxGeometry(.05,1,2.1),std('#1d2733',.05,.8));glass.position.set(7.62,2.5,0);
  const box=new THREE.Mesh(new RoundedBoxGeometry(10,3,2.6,2,.08),std('#f4f5f7',.5));box.position.set(0,2.2,0);truck.add(cab,glass,box);
  for(const x of [-3.5,-2.3,3.5,6.8])for(const z of [-1.2,1.2]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.45,20),std('#16181c',.8));w.rotation.x=Math.PI/2;w.position.set(x,.55,z);truck.add(w);}
  shade(truck);truck.position.z=-2.4;scene.add(truck);O.sun.target=truck;
  const r=rng(3);const tg=mergeGroup(broadleaf());const pos=[];for(let i=0;i<500;i++){const x=(r()-.5)*560;const z=(r()<.5?-1:1)*(12+r()*80);pos.push([x,z]);}
  scene.add(forestInstances(tg,pos.length,i=>[V(pos[i][0],H(pos[i][0],pos[i][1]),pos[i][1]),1.2+hash2(i,1)*.8,hash2(i,2)*6],'#9fb85a'));
  const c=cam(30);
  return {scene,camera:c,theme:'light',expo:.6,bloom:[.15,.95],update(t,TT){const x=lerp(-40,40,t);truck.position.x=x;truck.position.y=Math.sin(TT*13)*.015;
    const e=esine(t);look(c,V(x+lerp(-22,16,e),lerp(2.5,7,e),lerp(14,18,e)),V(x+2,1.8,-2.4));}};
}
function shotAir(E){
  const O=outdoor(E,{elev:22,azim:180,turb:2,ray:.8,mie:.003,fogC:'#cfe0f5',fogN:200,fogF:1600,hemi:['#ffffff','#b8c8e0',1.4],sunI:3.4,size:40});const scene=O.scene;
  const cl=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,2),std('#ffffff',1),E.low?700:1600);const m4=new THREE.Matrix4();const r=rng(17);
  for(let i=0;i<cl.count;i++){const cx=(r()-.5)*900,cz=(r()-.5)*600;const s=4+r()*10;m4.compose(V(cx,-18+r()*4,cz),new THREE.Quaternion(),V(s*1.6,s*.6,s));cl.setMatrixAt(i,m4);}
  cl.receiveShadow=true;scene.add(cl);
  const plane=new THREE.Group();const white=std('#f4f5f7',.35,.2);const fus=new THREE.Mesh(new THREE.CapsuleGeometry(1.1,10,12,24),white);fus.rotation.z=Math.PI/2;plane.add(fus);
  const wing=new THREE.Mesh(new RoundedBoxGeometry(3,.22,16,2,.08),white);wing.position.x=.5;plane.add(wing);const tail=new THREE.Mesh(new RoundedBoxGeometry(1.4,.16,5,2,.06),white);tail.position.x=-5.2;plane.add(tail);
  const fin=new THREE.Mesh(new RoundedBoxGeometry(1.8,2.6,.18,2,.06),std(ACC,.35));fin.position.set(-5.2,1.6,0);plane.add(fin);
  for(const z of [-3.5,3.5]){const en=new THREE.Mesh(new THREE.CylinderGeometry(.5,.45,1.8,20),std('#c9ced6',.3,.8));en.rotation.z=Math.PI/2;en.position.set(1,-.6,z);plane.add(en);}
  shade(plane);scene.add(plane);O.sun.target=plane;
  const c=cam(32);
  return {scene,camera:c,theme:'light',expo:.55,bloom:[.25,.9],update(t,TT){const x=lerp(-30,30,t);plane.position.set(x,Math.sin(TT*.6)*.3,0);plane.rotation.x=Math.sin(TT*.4)*.04;
    const e=esine(t);look(c,V(x+lerp(-18,12,e),lerp(2,-3,e),lerp(20,16,e)),V(x,0,0));}};
}

// ----- assembly: a robot arm builds the object part by part -----
function robotArm(){
  const white=std('#f4f5f7',.35,.1),dark=std('#2a2d33',.5,.3),blue=std(ACC,.35,.1);const L1=1.7,L2=1.6;
  const base=new THREE.Group();base.add(new THREE.Mesh(new THREE.CylinderGeometry(.55,.65,.35,40),dark));
  const turret=new THREE.Group();turret.position.y=.35;base.add(turret);const tb=new THREE.Mesh(new THREE.CylinderGeometry(.45,.5,.6,40),white);tb.position.y=.3;turret.add(tb);
  const ringB=new THREE.Mesh(new THREE.TorusGeometry(.46,.035,10,48),blue);ringB.rotation.x=Math.PI/2;ringB.position.y=.62;turret.add(ringB);
  const sh=new THREE.Group();sh.position.y=.75;turret.add(sh);const j1=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.62,32),dark);j1.rotation.x=Math.PI/2;sh.add(j1);
  const up=new THREE.Mesh(new RoundedBoxGeometry(L1,.34,.4,3,.14),white);up.position.x=L1/2;sh.add(up);
  const el=new THREE.Group();el.position.x=L1;sh.add(el);const j2=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.52,32),dark);j2.rotation.x=Math.PI/2;el.add(j2);
  const fo=new THREE.Mesh(new RoundedBoxGeometry(L2,.26,.32,3,.11),white);fo.position.x=L2/2;el.add(fo);
  const wr=new THREE.Group();wr.position.x=L2;el.add(wr);const j3=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.4,24),dark);j3.rotation.x=Math.PI/2;wr.add(j3);
  const hand=new THREE.Group();wr.add(hand);const palm=new THREE.Mesh(new RoundedBoxGeometry(.18,.28,.3,2,.05),blue);palm.position.x=.14;hand.add(palm);
  const f1=new THREE.Mesh(new RoundedBoxGeometry(.22,.05,.06,1,.02),dark),f2=f1.clone();hand.add(f1,f2);
  shade(base);
  return {base,turret,sh,el,wr,hand,f1,f2,L1,L2,shoulderY:.35+.75,
    reach(local,grip){ // local: target tip position relative to base, gripper pointing down
      const yaw=Math.atan2(local.z,local.x);this.turret.rotation.y=-yaw;const rr=Math.hypot(local.x,local.z)-.5;const hh=local.y+.5-this.shoulderY;
      let d=Math.min(Math.hypot(rr,hh),this.L1+this.L2-.02);d=Math.max(d,.3);
      const a=Math.atan2(hh,rr)+Math.acos(clamp((this.L1*this.L1+d*d-this.L2*this.L2)/(2*this.L1*d),-1,1));const b=-(Math.PI-Math.acos(clamp((this.L1*this.L1+this.L2*this.L2-d*d)/(2*this.L1*this.L2),-1,1)));
      this.sh.rotation.z=a;this.el.rotation.z=b;this.wr.rotation.z=-(a+b)-Math.PI/2;const g=.12*(1-grip)+.05;this.f1.position.set(.3,0,g);this.f2.position.set(.3,0,-g);}};
}
function shotAssemble(E,st,s){
  const {scene}=studio(E);const model=buildModel(st.parts);scene.add(model.group);
  const ids=s&&s.parts&&s.parts.length?s.parts:null;
  const order=model.items.slice().sort((a,b)=>a.worldCenter.y-b.worldCenter.y);
  // parts already in place (made earlier) vs placed by the robot here
  const moving=ids?order.filter(it=>ids.includes(it.part.id)):order;const all=moving.length?moving:order;
  const arm=robotArm();const armPos=V(-2.6,0,-.6);arm.base.position.copy(armPos);arm.base.scale.setScalar(1.1);scene.add(arm.base);
  const tray=new THREE.Mesh(new RoundedBoxGeometry(4.4,.1,1.1,2,.04),std('#d8dce3',.5,.2));tray.position.set(-.2,.05,1.9);tray.receiveShadow=true;scene.add(tray);
  const slots=all.map((it,i)=>V(-2+((i+.5)/all.length)*3.6,.1,1.9));
  const n=all.length;const dur=Math.min(20,3+n*1.25);const per=(1-.12-.12)/n;
  const c=cam(34);const F=fit(model);const tgt=V(-.8,Math.max(.6,F.c.y),.5);
  const marks=all.map((_,i)=>({t:.1+per*(i+.82),s:'clunk'})).concat(all.map((_,i)=>({t:.1+per*(i+.15),s:'servo'})));
  return {scene,camera:c,theme:'light',dur,bloom:[.2,.92],marks,update(t,TT){
    let tipW=V(armPos.x+1.2,2.2,armPos.z+.8),grip=0;
    all.forEach((it,i)=>{const s0=.1+per*i,s1=s0+per;const u=(t-s0)/per;const startW=slots[i].clone().add(V(0,it.halfH,0)).sub(it.off);const homeW=it.homeW;
      let originW;if(u<=.32){originW=startW;}else if(u>=.85){originW=homeW;}else{const k=eio((u-.32)/.53);const a=startW,b=homeW;const lift=Math.max(.6,model.height-it.worldCenter.y+.5);
        originW=V(lerp(a.x,b.x,k),lerp(a.y,b.y,k)+Math.sin(k*Math.PI)*lift,lerp(a.z,b.z,k));}
      placeWorld(model,it,originW);it.mesh.rotation.copy(it.homeRot);
      if(u>=0&&u<1){const topNow=originW.clone().add(it.off).add(V(0,it.halfH+.03,0));const topStart=startW.clone().add(it.off).add(V(0,it.halfH+.03,0));
        if(u<.22){const k=eio(u/.22);const prev=i?all[i-1].homeW.clone().add(all[i-1].off).add(V(0,all[i-1].halfH+.35,0)):tipW;tipW=prev.clone().lerp(topStart.clone().add(V(0,.3,0)),k);}
        else if(u<.32){tipW=topStart.clone().add(V(0,.3*(1-eio((u-.22)/.1)),0));grip=eio((u-.22)/.1);}
        else if(u<.85){tipW=topNow;grip=1;}else{grip=1-eio((u-.85)/.1);tipW=topNow.clone().add(V(0,eio((u-.85)/.15)*.35,0));}}});
    if(t>=.1+per*n){const k=eio((t-(.1+per*n))/.1);tipW=tipW.clone().lerp(V(armPos.x+1.4,2.6,armPos.z+.6),k);}
    arm.reach(tipW.clone().sub(armPos).divideScalar(1.1),grip);
    model.group.rotation.y=0;orbit(c,tgt,lerp(.55,.15,esine(t)),lerp(7.2,6.4,t)+F.r*.6,lerp(2.4,1.9,t)+F.r*.3);
  }};
}
function shotFinale(E,st,stats){
  const {scene,key}=studio(E,{bg:'#f5f5f7'});const model=buildModel(st.parts);scene.add(model.group);
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(1.8,1.8,.06,96),new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.25,clearcoat:1}));disc.position.y=-.03;disc.receiveShadow=true;scene.add(disc);model.group.position.y=.0;
  const c=cam(30);const F=fit(model);const D=F.r*3.1+1.4;const tgt=V(-D*.2,F.c.y,0);disc.scale.setScalar(Math.max(.8,F.r*.9));
  return {scene,camera:c,theme:'light',dur:7,bloom:[.15,.95],marks:[{t:.01,s:'resolve'},{t:.2,s:'tick'},{t:.28,s:'tick'},{t:.36,s:'tick'}],update(t){const ry=.2+t*1.1;model.group.rotation.y=ry;disc.rotation.y=ry;key.position.x=lerp(6,-2,t);
    look(c,V(D*.1,F.c.y+F.r*.55+.3,D),tgt);}};
}

// =============== engine ===============
const SF='-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter",system-ui,sans-serif';
const KLABEL={intro:'Scan',explode:'Parts',globe:'The trail',hop:'On the move',extract:'Raw material',refine:'Processing',make:'Making',ship:'Shipping',assemble:'Assembly',use:'Today',end:'Today'};
const words=s=>String(s||'').trim().split(/\s+/).filter(Boolean).length;
export function createFilm(view,{low=false}={}){
  const W=low?960:1280,H=low?540:720;
  const gl=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
  gl.setPixelRatio(1);gl.setSize(W,H,false);gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;gl.toneMapping=THREE.ACESFilmicToneMapping;gl.localClippingEnabled=true;
  const rt=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,samples:low?0:4});
  const composer=new EffectComposer(gl,rt);composer.setPixelRatio(1);composer.setSize(W,H);
  const rp=new RenderPass(new THREE.Scene(),cam());composer.addPass(rp);const bloom=new UnrealBloomPass(new THREE.Vector2(W/2,H/2),.3,.4,.9);composer.addPass(bloom);composer.addPass(new OutputPass());
  const pm=new THREE.PMREMGenerator(gl);const env=pm.fromScene(new RoomEnvironment(),.04).texture;
  view.width=W;view.height=H;const ctx=view.getContext('2d');const E={gl,env,low};
  let shots=[],T=0,dur=0,playing=false,last=0,story=null,stats=null,onTime=()=>{},onEnd=()=>{};
  function disposeScene(s){s.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());});}
  function readT(s){return words(s.title)*.32+words(s.detail)*.3+1.6;} // seconds to take in the on-screen text
  function load(st,photo){
    shots.forEach(s=>disposeScene(s.scene));shots=[];story=st;stats=storyStats(st);
    const S=st.stages;const add=(sh,meta,base)=>{Object.assign(sh,meta);sh.base=Math.max(sh.dur||0,base||0,readT(sh));sh.dur=sh.base;shots.push(sh);};
    add(shotIntro(E,st,photo),{kind:'intro',title:st.object.name,tag:st.object.kind,detail:st.object.summary},6.5);
    add(shotExplode(E,st),{kind:'explode',title:'What it’s made of',tag:st.parts.length+' parts',detail:'Every part, and the material it came from.'},4+st.parts.length*.45);
    add(shotGlobe(E,st,stats),{kind:'globe',title:'The trail',tag:stats.km.toLocaleString()+' km',detail:`Traced back from you to ${stats.raws} raw material${stats.raws===1?'':'s'} in ${stats.places} place${stats.places===1?'':'s'}.`},4.5+stats.edges.length*.7);
    const edges=stats.edges;const pred=i=>{const e=edges.filter(x=>x[1]===i);return e.length?S[e[0][0]]:null;};
    let hops=0,assembled=false;
    S.forEach((s,i)=>{if(s.kind==='use')return;const m=MATS[s.material]||MATS.other;
      const p=pred(i);if(p&&s.kind!=='ship'&&hops<8){const km=gcDist(p,s);if(km>400){const mode=km>2500&&(km>5000||!sameLandmass(p,s))?'sea':'road';
        add(shotHop(E,p,s,Math.round(km/10)*10,mode),{kind:'hop',title:`${short(p.place)} to ${short(s.place)}`,detail:'',tag:'',stat:(Math.round(km/10)*10).toLocaleString()+' km',from:p.place,to:s.place,mode},3.4+Math.min(2.4,km/6000));hops++;}}
      let sh=null,base=5.5;
      if(s.kind==='extract')sh={forest:shotForest,mine:shotMine,quarry:shotQuarry,oil:shotOil,farm:shotFarm}[m.cls](E,s,m);
      else if(s.kind==='refine')sh={smelt:shotSmelt,mill:shotMill,kiln:shotKiln,polymer:shotPolymer,spin:shotSpin}[m.proc](E,s,m,st);
      else if(s.kind==='make'){sh=shotMake(E,st,s);base=5+Math.min(6,(s.parts||st.parts).length*.5);}
      else if(s.kind==='assemble'){sh=shotAssemble(E,st,s);assembled=true;}
      else if(s.kind==='ship'){sh=s.mode==='air'?shotAir(E):s.mode==='sea'?shotShip(E,s):shotRoad(E);base=5;}
      if(!sh)return;
      add(sh,{kind:s.kind,env:s.kind==='extract'?m.cls:s.kind==='refine'?m.proc:s.kind==='ship'?(s.mode||'land'):null,stage:s,title:s.title,place:s.place,prov:s.prov,detail:s.detail,stat:s.stat},base);
    });
    if(!assembled)add(shotAssemble(E,st,null),{kind:'assemble',title:'Put together',detail:'Every piece comes home.'},0);
    const use=S[S.length-1];add(shotFinale(E,st,stats),{kind:'end',stage:use,title:st.object.name,place:use.place,detail:use.detail,stat:use.stat},7);
    retime(null);T=0;
    shots.forEach(s=>{try{s.update(0,0);gl.compile(s.scene,s.camera);}catch(e){console.warn(e);}});
    draw();return chapters();
  }
  function short(p){return String(p).split(',')[0].trim();}
  function sameLandmass(a,b){ // rough: walk the great circle and see if it stays on land
    let sea=0;for(let i=1;i<20;i++){const s=i/20;const va=ll2v(a.lat,a.lon),vb=ll2v(b.lat,b.lon);const q=new THREE.Quaternion().setFromUnitVectors(va,vb);const d=va.clone().applyQuaternion(new THREE.Quaternion().slerp(q,s));
      const lat=Math.asin(d.y)*180/Math.PI,lon=Math.atan2(d.x,d.z)*180/Math.PI;if(!isLand(lat,lon))sea++;}return sea<4;}
  function retime(fn){let acc=0;shots.forEach((s,i)=>{s.dur=fn?Math.max(s.base,fn(s,i)):s.base;s.t0=acc;acc+=s.dur;});dur=acc;}
  function chapters(){return shots.map((s,i)=>({i,from:s.from,to:s.to,mode:s.mode,t0:s.t0,dur:s.dur,kind:s.kind,env:s.env||null,marks:s.marks||[],n:s.n||0,title:s.title,place:s.place||'',prov:s.prov||null,detail:s.detail||'',stat:s.stat||'',tag:s.tag||''}));}
  function shotAt(t){for(let k=0;k<shots.length;k++)if(t<shots[k].t0+shots[k].dur)return k;return shots.length-1;}
  const v3=V();
  function pill(x,y,text,bg,fg,size,weight=500){ctx.font=`${weight} ${size}px ${SF}`;const w=ctx.measureText(text).width+size*1.3,h=size*1.8;ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(x,y-h/2,w,h,h/2);ctx.fill();ctx.fillStyle=fg;ctx.textBaseline='middle';ctx.fillText(text,x+size*.65,y+1);return w;}
  function wrap(text,maxW){const ws=String(text).split(/\s+/);const out=[];let cur='';for(const w of ws){const t=cur?cur+' '+w:w;if(ctx.measureText(t).width>maxW&&cur){out.push(cur);cur=w;}else cur=t;}if(cur)out.push(cur);return out;}
  function overlay(i,lt,sh,alpha){
    const S=W/1280;const light=sh.theme==='light';const ink=light?'#1d1d1f':'#ffffff',ink2=light?'rgba(29,29,31,.62)':'rgba(255,255,255,.72)';
    const a=Math.min(sstep(0,.12,lt),1-sstep(.92,1,lt))*alpha;if(a<=0)return;
    // soft scrim at the bottom
    const sg=ctx.createLinearGradient(0,H*.55,0,H);sg.addColorStop(0,light?'rgba(245,245,247,0)':'rgba(0,0,0,0)');sg.addColorStop(1,light?'rgba(245,245,247,.82)':'rgba(0,0,0,.6)');
    ctx.globalAlpha=a;ctx.fillStyle=sg;ctx.fillRect(0,H*.55,W,H*.45);
    ctx.textBaseline='alphabetic';const bx=56*S;
    ctx.font=`500 ${15*S}px ${SF}`;ctx.fillStyle=ink2;ctx.fillText(`${KLABEL[sh.kind]||''}  ${i+1} of ${shots.length}`,bx,50*S);
    if(sh.kind==='end'){endCard(lt,a,ink,ink2);ctx.globalAlpha=1;return;}
    if(sh.kind==='hop'){ctx.font=`600 ${40*S}px ${SF}`;ctx.fillStyle=ink;ctx.fillText(sh.title,bx,H-96*S);ctx.font=`300 ${30*S}px ${SF}`;ctx.fillStyle=ink2;ctx.fillText(sh.counter(lt),bx,H-52*S);}
    else{
      const rise=(1-eout(sstep(0,.2,lt)))*18*S;ctx.font=`500 ${18*S}px ${SF}`;const dl=sh.detail?wrap(sh.detail,W*.5):[];
      let y=H-48*S-(dl.length?dl.length*27*S+14*S:0);
      ctx.fillStyle=ink2;dl.forEach((l,k)=>ctx.fillText(l,bx,H-48*S-(dl.length-1-k)*27*S+rise));
      ctx.font=`600 ${46*S}px ${SF}`;ctx.fillStyle=ink;const tl=wrap(sh.title,W*.6).slice(0,2);
      tl.forEach((l,k)=>ctx.fillText(l,bx,y-(tl.length-1-k)*52*S+rise));
      let px=bx;const py=y-(tl.length-1)*52*S-64*S+rise;
      if(sh.place){px+=pill(px,py,sh.place,light?'rgba(0,0,0,.06)':'rgba(255,255,255,.16)',ink,15*S)+8*S;}
      if(sh.prov&&PROV[sh.prov])pill(px,py,PROV[sh.prov].label,light?'#ffffff':'rgba(255,255,255,.92)',PROV[sh.prov].c,15*S,600);
      if(!sh.place&&sh.tag)pill(px,py,sh.tag,light?'rgba(0,0,0,.06)':'rgba(255,255,255,.16)',ink,15*S);
      if(sh.stat){ctx.font=`300 ${36*S}px ${SF}`;ctx.textAlign='right';ctx.fillStyle=ink;ctx.fillText(sh.stat,W-56*S,H-48*S+rise);ctx.textAlign='left';}
    }
    if(sh.labels){const L=sh.labels(lt);const M=sh.scene.userData.labelSpace;const items=[];
      for(const l of L){v3.copy(l.p);if(M)v3.applyMatrix4(M.matrixWorld);v3.project(sh.camera);if(v3.z>1||Math.abs(v3.x)>1.1||Math.abs(v3.y)>1.1)continue;
        const x=(v3.x*.5+.5)*W,y=(-v3.y*.5+.5)*H;const right=l.dot?true:x>W*.5;items.push({l,x,y,right,oy:y-(l.dot?16:40)*S});}
      // keep labels from overlapping: per side, sort by height and push apart
      for(const side of [true,false]){const g=items.filter(o=>o.right===side).sort((p,q)=>p.oy-q.oy);for(let k=1;k<g.length;k++)if(g[k].oy-g[k-1].oy<26*S)g[k].oy=g[k-1].oy+26*S;}
      ctx.textBaseline='middle';
      for(const o of items){const {l,x,y}=o;const dx=(l.dot?16:54)*S*(o.right?1:-1);const ox=x+dx,oy=o.oy;ctx.globalAlpha=clamp(l.a)*a;
        ctx.strokeStyle=light?'rgba(29,29,31,.45)':'rgba(255,255,255,.7)';ctx.lineWidth=1.2*S;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(ox,oy);ctx.lineTo(ox+(o.right?6:-6)*S,oy);ctx.stroke();
        ctx.fillStyle=light?'#1d1d1f':'#fff';ctx.beginPath();ctx.arc(x,y,3*S,0,TAU);ctx.fill();
        ctx.font=`600 ${15*S}px ${SF}`;const w=ctx.measureText(l.text).width;let sub=l.sub||'';ctx.font=`400 ${14*S}px ${SF}`;const w2=sub?ctx.measureText(sub).width+6*S:0;
        let tx=o.right?ox+10*S:ox-10*S-w-w2;tx=Math.max(8*S,Math.min(W-8*S-w-w2,tx));
        ctx.font=`600 ${15*S}px ${SF}`;ctx.fillStyle=light?'#1d1d1f':'#fff';ctx.textAlign='left';ctx.fillText(l.text,tx,oy);
        if(sub){ctx.font=`400 ${14*S}px ${SF}`;ctx.fillStyle=light?'rgba(29,29,31,.6)':'rgba(255,255,255,.7)';ctx.fillText(sub,tx+w+6*S,oy);}}}
    ctx.globalAlpha=1;
  }
  function endCard(lt,a,ink,ink2){const S=W/1280;const bx=72*S;ctx.textBaseline='alphabetic';
    ctx.font=`600 ${68*S}px ${SF}`;ctx.fillStyle=ink;const tl=wrap(story.object.name,W*.42).slice(0,2);tl.forEach((l,k)=>ctx.fillText(l,bx,H*.3+k*72*S));
    const base=H*.3+tl.length*72*S+20*S;const items=[[stats.km.toLocaleString(),'kilometres travelled'],[String(stats.places),stats.places===1?'place':'places'],[String(stats.raws),stats.raws===1?'raw material':'raw materials']];
    items.forEach(([n,l],k)=>{const y=base+k*66*S;const kA=sstep(.15+k*.08,.3+k*.08,lt);ctx.globalAlpha=a*kA;const rise=(1-kA)*14*S;
      ctx.font=`300 ${50*S}px ${SF}`;ctx.fillStyle=ink;ctx.fillText(n,bx,y+rise);const w=ctx.measureText(n).width;ctx.font=`500 ${17*S}px ${SF}`;ctx.fillStyle=ink2;ctx.fillText(l,bx+w+12*S,y+rise-4*S);});
    ctx.globalAlpha=a*sstep(.5,.65,lt);ctx.font=`500 ${14*S}px ${SF}`;ctx.fillStyle=ink2;ctx.fillText('Traced from a photo with Backstory',bx,H-40*S);}
  const FADE=.8;
  function renderShot(sh,lt,lT){gl.toneMappingExposure=sh.expo??1;const b=sh.bloom||[.2,.9,.4];bloom.strength=b[0];bloom.threshold=b[1];bloom.radius=b[2]??.4;
    sh.update(clamp(lt),lT);rp.scene=sh.scene;rp.camera=sh.camera;composer.render();}
  function draw(){
    if(!shots.length)return;const i=shotAt(T);const sh=shots[i];const lt=(T-sh.t0)/sh.dur;
    renderShot(sh,lt,T-sh.t0);ctx.globalAlpha=1;ctx.drawImage(gl.domElement,0,0,W,H);
    // cross-fade from the previous shot
    const into=T-sh.t0;let fadeA=1;
    if(i>0&&into<FADE/2){const p=shots[i-1];const k=.5+into/FADE;fadeA=k;ctx.globalAlpha=1-k;renderShot(p,(T-p.t0)/p.dur,T-p.t0);ctx.drawImage(gl.domElement,0,0,W,H);ctx.globalAlpha=1;}
    else if(i<shots.length-1&&sh.t0+sh.dur-T<FADE/2){const nx=shots[i+1];const k=.5-(sh.t0+sh.dur-T)/FADE;ctx.globalAlpha=k;renderShot(nx,(T-nx.t0)/nx.dur,Math.max(0,T-nx.t0));ctx.drawImage(gl.domElement,0,0,W,H);ctx.globalAlpha=1;}
    const vg=ctx.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,H*1.05);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,sh.theme==='light'?'rgba(0,0,0,.12)':'rgba(0,0,0,.35)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
    overlay(i,lt,sh,1);
    onTime(T,dur,i);
  }
  function frame(now){if(!playing)return;const dt=Math.min(.1,(now-last)/1000);last=now;T+=dt;if(T>=dur){T=dur-.001;playing=false;draw();onEnd();return;}draw();requestAnimationFrame(frame);}
  return {load,chapters,
    retime(fn){const k=shotAt(T),lt=shots[k]?(T-shots[k].t0)/shots[k].dur:0;retime(fn);T=shots[k]?shots[k].t0+lt*shots[k].dur:0;draw();return chapters();},
    get duration(){return dur;},get time(){return T;},get playing(){return playing;},get stats(){return stats;},
    play(){if(!shots.length||playing)return;if(T>=dur-.01)T=0;playing=true;last=performance.now();requestAnimationFrame(frame);},
    pause(){playing=false;},seek(t){T=clamp(t,0,Math.max(0,dur-.001));draw();},
    set onTime(f){onTime=f;},set onEnd(f){onEnd=f;},canvas:view,W,H,
    snapshot(t){const keep=T;T=t;draw();const c=document.createElement('canvas');c.width=480;c.height=270;c.getContext('2d').drawImage(view,0,0,480,270);T=keep;draw();return c.toDataURL('image/jpeg',.75);}
  };
}
