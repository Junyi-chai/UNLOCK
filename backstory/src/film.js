// ================= Backstory film engine =================
// Every shot is a pure function of time, so the film can be scrubbed and recorded.
const TAU = Math.PI*2;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const sstep=(a,b,t)=>{t=clamp((t-a)/(b-a));return t*t*(3-2*t);};
const eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const eout=t=>1-Math.pow(1-t,3);
const eback=t=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2);};
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hash2(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const a=hash2(xi,yi),b=hash2(xi+1,yi),c=hash2(xi,yi+1),d=hash2(xi+1,yi+1);return lerp(lerp(a,b,u),lerp(c,d,u),v);}
function fbm(x,y,o=4){let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*vnoise(x*f,y*f);a*=.5;f*=2;}return s;}
const col=h=>new THREE.Color(h);

// ---------- shared textures ----------
let _dotTex,_woodTex,_grain;
function dotTex(){if(_dotTex)return _dotTex;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
  const r=g.createRadialGradient(32,32,0,32,32,30);r.addColorStop(0,'#fff');r.addColorStop(.55,'#fff');r.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=r;g.beginPath();g.arc(32,32,30,0,TAU);g.fill();_dotTex=new THREE.CanvasTexture(c);return _dotTex;}
function woodTex(){if(_woodTex)return _woodTex;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  const im=g.createImageData(256,256);for(let y=0;y<256;y++)for(let x=0;x<256;x++){const n=fbm(x/90,y/9,3);const ring=.5+.5*Math.sin((x/256*14+n*5)*TAU/2);
  const v=200+ring*40-n*30;const i=(y*256+x)*4;im.data[i]=v;im.data[i+1]=v*.93;im.data[i+2]=v*.86;im.data[i+3]=255;}
  g.putImageData(im,0,0);_woodTex=new THREE.CanvasTexture(c);_woodTex.colorSpace=THREE.SRGBColorSpace;_woodTex.wrapS=_woodTex.wrapT=THREE.RepeatWrapping;return _woodTex;}
function grainCanvas(){if(_grain)return _grain;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const im=g.createImageData(256,256);
  const r=rng(7);for(let i=0;i<im.data.length;i+=4){const v=r()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255;}g.putImageData(im,0,0);_grain=c;return c;}

// ---------- materials & part geometry ----------
function partMaterial(p,opts={}){
  const m=MATS[p.material]||MATS.other;const c=col(p.color||m.color);
  const prm={color:c,roughness:m.rough,metalness:m.metal,envMapIntensity:1.1};
  let mat;
  if(m.glass){mat=new THREE.MeshPhysicalMaterial({...prm,transparent:true,opacity:.42,roughness:.04,clearcoat:1});}
  else if(p.material==='ceramic'||p.material==='plastic'||p.material==='paint'){mat=new THREE.MeshPhysicalMaterial({...prm,clearcoat:.8,clearcoatRoughness:.15});}
  else mat=new THREE.MeshStandardMaterial(prm);
  if(p.material==='wood'||p.material==='paper'&&false){mat.map=woodTex();}
  if(opts.clip){mat.clippingPlanes=[opts.clip];mat.side=THREE.DoubleSide;}
  return mat;
}
function partGeometry(p){
  const s=p.size,sides=p.sides|0;
  switch(p.shape){
    case 'box':{const r=Math.min(s[0],s[1],s[2])*.12;return new RoundedBoxGeometry(s[0],s[1],s[2],3,r);}
    case 'cylinder':return new THREE.CylinderGeometry(s[0],s[2]||s[0],s[1],sides>=3?sides:48);
    case 'cone':return new THREE.ConeGeometry(s[0],s[1],sides>=3?sides:48);
    case 'sphere':{const g=new THREE.SphereGeometry(1,48,32);g.scale(s[0],s[1]||s[0],s[2]||s[0]);return g;}
    case 'capsule':return new THREE.CapsuleGeometry(s[0],Math.max(.01,s[1]),10,32);
    case 'torus':return new THREE.TorusGeometry(s[0],s[1],20,64,(p.arc||360)*Math.PI/180);
    case 'tube':{const R=s[0],h=s[1],r=Math.min(s[2]||R*.85,R*.97);const pts=[new THREE.Vector2(r,-h/2),new THREE.Vector2(R,-h/2),new THREE.Vector2(R,h/2),new THREE.Vector2(r,h/2),new THREE.Vector2(r,-h/2)];return new THREE.LatheGeometry(pts,64);}
    case 'cup':{const R=s[0],h=s[1],w=R*.09;const pts=[[0,0],[R*.92,0],[R,R*.08],[R,h],[R-w,h],[R-w,w*1.4],[0,w*1.4]].map(a=>new THREE.Vector2(a[0],a[1]));return new THREE.LatheGeometry(pts,72);}
    default:return new THREE.BoxGeometry(s[0],s[1],s[2]);
  }
}
// build normalised model: fits in ~2.2 units, base at y=0
function buildModel(parts,opts={}){
  const g=new THREE.Group();const items=[];
  const box=new THREE.Box3();
  for(const p of parts){
    const geo=partGeometry(p);
    const mesh=new THREE.Mesh(geo,partMaterial(p,opts));
    mesh.position.set(...p.pos);
    if(p.rot)mesh.rotation.set(...p.rot.map(d=>d*Math.PI/180));
    mesh.castShadow=mesh.receiveShadow=true;
    mesh.updateMatrixWorld(true);
    const b=new THREE.Box3().setFromObject(mesh);box.union(b);
    g.add(mesh);items.push({mesh,part:p});
  }
  let size=box.getSize(new THREE.Vector3()),c=box.getCenter(new THREE.Vector3());
  const inner=new THREE.Group();inner.add(...items.map(i=>i.mesh));
  const lie=size.y>3.2*Math.max(size.x,size.z);
  const pose=new THREE.Group();pose.add(inner);
  let k;
  if(lie){ // long thin things (pencils, pens, rulers) lie down at a slight angle
    k=3.3/size.y;inner.scale.setScalar(k);inner.position.set(-c.x*k,-c.y*k,-c.z*k);
    pose.rotation.set(0,.5,Math.PI/2-.12);pose.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(pose);pose.position.y=-bb.min.y;size=bb.getSize(new THREE.Vector3()).divideScalar(k);
  }else{k=2.2/Math.max(size.x,size.y,size.z,1e-3);inner.position.set(-c.x*k,-box.min.y*k,-c.z*k);inner.scale.setScalar(k);}
  g.add(pose);
  g.updateMatrixWorld(true);
  const height=size.y*k;
  const center=new THREE.Vector3(0,height/2,0);
  for(const it of items){
    it.home=it.mesh.position.clone();it.homeRot=it.mesh.rotation.clone();
    const wp=new THREE.Box3().setFromObject(it.mesh).getCenter(new THREE.Vector3());
    it.worldCenter=wp;
    let d=wp.clone().sub(center);if(d.length()<.05)d.set(0,1,0);
    d.normalize();d.y+=.25;d.normalize();
    it.dir=d; // world-space explode direction
    const qi=new THREE.Quaternion();inner.getWorldQuaternion(qi);it.ldir=d.clone().applyQuaternion(qi.clone().invert());it.upL=new THREE.Vector3(0,1,0).applyQuaternion(qi.clone().invert()); // in part space
  }
  return {group:g,inner,items,k,height,radius:Math.max(size.x,size.z)*k/2,lie};
}
function explodeAt(model,amt,spin=1){
  const inv=1/model.k;
  model.items.forEach((it,i)=>{
    const d=it.ldir;const dist=amt*(1.1+.35*((i*7)%5)/5);
    it.mesh.position.set(it.home.x+d.x*dist*inv,it.home.y+d.y*dist*inv,it.home.z+d.z*dist*inv);
    it.mesh.rotation.set(it.homeRot.x+amt*spin*.6*Math.sin(i+1),it.homeRot.y+amt*spin*.9*Math.cos(i*2+1),it.homeRot.z+amt*spin*.4*Math.sin(i*3));
  });
}

// ---------- scene helpers ----------
function baseScene(bg,fogNear,fogFar,env){
  const s=new THREE.Scene();s.background=col(bg);if(fogFar)s.fog=new THREE.Fog(bg,fogNear,fogFar);
  if(env)s.environment=env;return s;
}
function sun(scene,color,int,pos,shadow=true){
  const d=new THREE.DirectionalLight(color,int);d.position.set(...pos);
  if(shadow){d.castShadow=true;d.shadow.mapSize.set(1024,1024);const c=d.shadow.camera;c.left=c.bottom=-14;c.right=c.top=14;c.near=1;c.far=80;d.shadow.bias=-.0008;}
  scene.add(d);return d;
}
function terrain(size,seg,hfn,cfn){
  const g=new THREE.PlaneGeometry(size,size,seg,seg);g.rotateX(-Math.PI/2);
  const p=g.attributes.position;const cols=[];
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const y=hfn(x,z);p.setY(i,y);const c=cfn(x,z,y);cols.push(c.r,c.g,c.b);}
  g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));
  const ng=g.toNonIndexed();ng.computeVertexNormals();
  const m=new THREE.Mesh(ng,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95}));
  m.receiveShadow=true;return m;
}
function skyDome(top,bottom,horizonY=0){
  const g=new THREE.SphereGeometry(400,32,16);const p=g.attributes.position;const cs=[];const a=col(top),b=col(bottom);
  for(let i=0;i<p.count;i++){const t=clamp((p.getY(i)/400-horizonY)*1.6+.15);const c=b.clone().lerp(a,Math.pow(t,.7));cs.push(c.r,c.g,c.b);}
  g.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));
  return new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}));
}
// particle cloud whose positions are a function of time
function particles(n,size,color,blending=THREE.NormalBlending){
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(n*3),3));
  const m=new THREE.PointsMaterial({size,color:col(color),map:dotTex(),transparent:true,depthWrite:false,blending,alphaTest:.01});
  const pts=new THREE.Points(g,m);pts.frustumCulled=false;return pts;
}
function cam(fov=40){return new THREE.PerspectiveCamera(fov,16/9,.05,900);}
function look(c,px,py,pz,tx,ty,tz){c.position.set(px,py,pz);c.lookAt(tx,ty,tz);}

// ---------- globe ----------
const LAND=(()=>{let b64=LAND_B64;const bin=atob(b64);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u;})();
function isLand(lat,lon){const r=Math.min(179,Math.max(0,Math.floor(89.5-lat+.5)));let c=Math.floor(lon+180);c=((c%360)+360)%360;const i=r*360+c;return (LAND[i>>3]>>(7-(i&7)))&1;}
function ll2v(lat,lon,r=1){const la=lat*Math.PI/180,lo=lon*Math.PI/180;return new THREE.Vector3(r*Math.cos(la)*Math.sin(lo),r*Math.sin(la),r*Math.cos(la)*Math.cos(lo));}
function gcDist(a,b){const R=6371,la1=a.lat*Math.PI/180,la2=b.lat*Math.PI/180,dl=(b.lon-a.lon)*Math.PI/180,dp=la2-la1;
  const h=Math.sin(dp/2)**2+Math.cos(la1)*Math.cos(la2)*Math.sin(dl/2)**2;return 2*R*Math.asin(Math.min(1,Math.sqrt(h)));}
function makeGlobe({dot='#2440f0',ocean=null,dotSize=.014,step=1.15}={}){
  const g=new THREE.Group();const pos=[];
  for(let lat=-88;lat<=88;lat+=step){const n=Math.max(1,Math.round(360*Math.cos(lat*Math.PI/180)/step));
    for(let i=0;i<n;i++){const lon=-180+i*360/n;if(isLand(lat,lon)){const v=ll2v(lat,lon,1.002);pos.push(v.x,v.y,v.z);}}}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  const pts=new THREE.Points(geo,new THREE.PointsMaterial({size:dotSize,color:col(dot),map:dotTex(),transparent:true,alphaTest:.3,depthWrite:true}));
  g.add(pts);
  if(ocean){g.add(new THREE.Mesh(new THREE.SphereGeometry(.995,64,48),new THREE.MeshBasicMaterial({color:col(ocean)})));}
  return g;
}
function arcCurve(a,b){
  const va=ll2v(a.lat,a.lon),vb=ll2v(b.lat,b.lon);const ang=va.angleTo(vb);const h=.04+ang*.22;const pts=[];
  for(let i=0;i<=48;i++){const s=i/48;const v=new THREE.Vector3().copy(va).lerp(vb,s);
    // slerp
    const q=new THREE.Quaternion().setFromUnitVectors(va,vb);const qs=new THREE.Quaternion().slerp(q,s);const d=va.clone().applyQuaternion(qs);
    pts.push(d.multiplyScalar(1+h*Math.sin(Math.PI*s)));}
  return new THREE.CatmullRomCurve3(pts);
}
function arcMesh(curve,color,r=.006){
  const geo=new THREE.TubeGeometry(curve,96,r,6,false);
  const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:col(color),transparent:true}));
  m.userData.total=geo.index.count;geo.setDrawRange(0,0);return m;
}
function setArc(m,t,reverse=false){
  const segs=96,per=6*6;const n=Math.floor(clamp(t)*segs)*per;
  if(reverse)m.geometry.setDrawRange(m.userData.total-n,n);else m.geometry.setDrawRange(0,n);
}

// ---------- supply-chain graph ----------
function chainEdges(stages){
  const edges=[];const heads={};// material -> last stage index
  stages.forEach((s,i)=>{
    if(s.kind==='extract'){heads[s.material+'#'+i]=i;s._stream=s.material+'#'+i;return;}
    if(s.kind==='refine'){
      // continue the most recent stream of same material, else latest head
      let key=null;for(const k in heads){if(k.split('#')[0]===s.material&&(key===null||heads[k]>heads[key]))key=k;}
      if(key===null){for(const k in heads){if(key===null||heads[k]>heads[key])key=k;}}
      if(key!==null){edges.push([heads[key],i]);heads[key]=i;}
      return;
    }
    // make / assemble / ship / use: merge all open heads, or previous stage
    const keys=Object.keys(heads);
    if(keys.length){for(const k of keys){if(heads[k]!==i)edges.push([heads[k],i]);delete heads[k];}}
    else if(i>0)edges.push([i-1,i]);
    heads['main#'+i]=i;
  });
  return edges.filter(([a,b])=>a!==b);
}
function storyStats(story){
  const st=story.stages;const edges=chainEdges(st);let km=0;
  for(const [a,b] of edges){km+=gcDist(st[a],st[b]);}
  const places=new Set(st.map(s=>s.place.split(',').pop().trim().toLowerCase()));
  const raws=st.filter(s=>s.kind==='extract').length;
  return {km:Math.round(km/100)*100,places:places.size,steps:st.length,raws,edges};
}

// =============== shots ===============
function posterCanvas(story){
  const c=document.createElement('canvas');c.width=768;c.height=960;const g=c.getContext('2d');
  g.fillStyle=story.tint||'#2440f0';g.fillRect(0,0,768,960);
  g.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<14;i++){g.beginPath();g.arc(384,520,60+i*42,0,TAU);g.lineWidth=2;g.strokeStyle='rgba(255,255,255,.18)';g.stroke();}
  g.fillStyle='#fff';g.font='900 120px "Big Shoulders Display", sans-serif';g.textAlign='center';
  const words=story.object.name.toUpperCase().split(' ');let y=300;for(const w of words){g.fillText(w,384,y);y+=118;}
  return c;
}
function photoPixels(src,n){
  const c=document.createElement('canvas');const ar=src.width/src.height;const w=Math.round(Math.sqrt(n*ar)),h=Math.round(n/w);
  c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,w,h);return {w,h,data:g.getImageData(0,0,w,h).data,ar};
}
function samplePoints(model,n){
  const out=[];let total=0;const areas=model.items.map(it=>{const b=new THREE.Box3().setFromObject(it.mesh).getSize(new THREE.Vector3());const a=b.x*b.y+b.y*b.z+b.x*b.z+.002;total+=a;return a;});
  const v=new THREE.Vector3();
  model.items.forEach((it,i)=>{const cnt=Math.max(8,Math.round(n*areas[i]/total));const s=new MeshSurfaceSampler(it.mesh).build();
    for(let k=0;k<cnt;k++){s.sample(v);v.applyMatrix4(it.mesh.matrixWorld);out.push(v.x,v.y,v.z);}});
  return out;
}

function shotOpen(E,story,photo){
  const scene=baseScene('#0b0f1e',8,40,E.env);
  scene.add(new THREE.HemisphereLight('#c9d3ff','#0b0f1e',.6));sun(scene,'#ffffff',2.2,[4,8,5]);
  const model=buildModel(story.parts);scene.add(model.group);
  model.items.forEach(it=>{it.mesh.material.transparent=true;});
  const floor=new THREE.Mesh(new THREE.CircleGeometry(6,64),new THREE.MeshStandardMaterial({color:'#11162b',roughness:.9}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  // photo plane
  const src=photo||posterCanvas(story);const tex=new THREE.CanvasTexture(src instanceof HTMLCanvasElement?src:(()=>{const c=document.createElement('canvas');c.width=src.width;c.height=src.height;c.getContext('2d').drawImage(src,0,0);return c;})());
  tex.colorSpace=THREE.SRGBColorSpace;
  const ar=src.width/src.height;const ph=1.9,pw=ph*ar;
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide}));
  plane.position.set(0,1.25,.4);scene.add(plane);
  const frame=new THREE.Mesh(new THREE.PlaneGeometry(pw+.08,ph+.08),new THREE.MeshBasicMaterial({color:'#f4f6fb',transparent:true}));frame.position.set(0,1.25,.395);scene.add(frame);
  const scan=new THREE.Mesh(new THREE.PlaneGeometry(pw+.3,.012),new THREE.MeshBasicMaterial({color:'#8fa2ff',transparent:true,blending:THREE.AdditiveBlending}));scan.position.z=.41;scene.add(scan);
  // particles from photo pixels -> model surface
  const N=E.low?2600:5200;const px=photoPixels(src,N);const cnt=px.w*px.h;
  const target=samplePoints(model,cnt);
  const pts=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({size:.028,vertexColors:true,map:dotTex(),transparent:true,depthWrite:false,alphaTest:.05}));
  const P=new Float32Array(cnt*3),C=new Float32Array(cnt*3),S=new Float32Array(cnt*3),D=new Float32Array(cnt);
  const r=rng(11);
  for(let i=0;i<cnt;i++){const x=i%px.w,y=(i/px.w)|0;S[i*3]=(x/px.w-.5)*pw;S[i*3+1]=1.25+(.5-y/px.h)*ph;S[i*3+2]=.42;
    const c=new THREE.Color().setRGB(px.data[i*4]/255,px.data[i*4+1]/255,px.data[i*4+2]/255,THREE.SRGBColorSpace);C[i*3]=c.r;C[i*3+1]=c.g;C[i*3+2]=c.b;D[i]=(1-y/px.h)*.55+r()*.25;}
  pts.geometry.setAttribute('position',new THREE.BufferAttribute(P,3));pts.geometry.setAttribute('color',new THREE.BufferAttribute(C,3));pts.frustumCulled=false;scene.add(pts);
  const T=new Float32Array(cnt*3);for(let i=0;i<cnt;i++){const j=(i*3)%(target.length);T[i*3]=target[j];T[i*3+1]=target[j+1];T[i*3+2]=target[j+2];}
  const c=cam(36);
  return {scene,camera:c,dur:7,update(t){
    const sweep=sstep(0,.32,t);scan.position.y=1.25+ph/2-sweep*ph;scan.material.opacity=t<.34?.95:0;
    const lift=sstep(.3,.78,t);
    plane.material.opacity=frame.material.opacity=1-sstep(.3,.5,t);
    plane.position.z=.4-lift*.3;frame.position.z=plane.position.z-.005;
    for(let i=0;i<cnt;i++){
      const k=eio(clamp((lift-D[i]*.55)/.45));
      const sw=Math.sin(k*Math.PI)*.6;
      const sx=S[i*3],sy=S[i*3+1],sz=S[i*3+2]+(sweep>((1.25+ph/2-sy)/ph)?.02:0);
      P[i*3]=lerp(sx,T[i*3],k)+sw*Math.sin(i*1.7);P[i*3+1]=lerp(sy,T[i*3+1],k)+sw*.4*Math.cos(i*.9);P[i*3+2]=lerp(sz,T[i*3+2],k)+sw*Math.cos(i*1.3);
    }
    pts.geometry.attributes.position.needsUpdate=true;
    pts.material.opacity=1-sstep(.8,.95,t);
    const show=sstep(.7,.92,t);model.items.forEach(it=>{it.mesh.material.opacity=show;it.mesh.visible=show>.01;});
    model.group.rotation.y=t*1.2;
    const a=lerp(-.25,.55,eio(t)),d=lerp(4.4,5.2,t);look(c,Math.sin(a)*d,lerp(1.4,2.1,t),Math.cos(a)*d,0,1.15,0);
  }};
}

function shotRewind(E,story){
  const scene=baseScene('#0d1226',10,40,E.env);
  scene.add(new THREE.HemisphereLight('#dfe5ff','#0d1226',.7));sun(scene,'#fff4e6',2.4,[5,9,4]);
  const rim=new THREE.DirectionalLight('#5b74ff',2.2);rim.position.set(-6,3,-5);scene.add(rim);
  const model=buildModel(story.parts);scene.add(model.group);
  const floor=new THREE.Mesh(new THREE.CircleGeometry(8,64),new THREE.MeshStandardMaterial({color:'#121833',roughness:.85}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const grid=new THREE.PolarGridHelper(6,16,10,64,'#2a3770','#1d2753');grid.position.y=.002;scene.add(grid);
  const c=cam(38);
  const lift=new THREE.Vector3(0,.6,0);
  return {scene,camera:c,dur:6.5,model,update(t){
    const e=eio(sstep(.08,.75,t));
    model.group.position.y=e*.6;
    explodeAt(model,e*1.25);
    model.group.rotation.y=-t*1.6;
    const a=lerp(.6,-.5,eio(t)),d=lerp(4.8,6.4,e);look(c,Math.sin(a)*d,lerp(1.7,2.6,e),Math.cos(a)*d,0,1.2+e*.5,0);
  },labels(t){
    if(t<.45)return[];const out=[];const seen=new Set();
    for(const it of model.items){const key=it.part.name;if(seen.has(key))continue;seen.add(key);
      const p=new THREE.Box3().setFromObject(it.mesh).getCenter(new THREE.Vector3());
      out.push({p,text:it.part.name,sub:(MATS[it.part.material]||MATS.other).label,a:sstep(.45,.62,t)*(1-sstep(.95,1,t))});}
    return out.slice(0,9);
  }};
}

function shotGlobe(E,story,stats){
  const scene=new THREE.Scene();scene.background=col('#060914');
  const globe=makeGlobe({dot:'#6f86ff',ocean:'#0a1030',dotSize:.016});scene.add(globe);
  // stars
  const sp=[];const r=rng(3);for(let i=0;i<1500;i++){const v=new THREE.Vector3(r()-.5,r()-.5,r()-.5).normalize().multiplyScalar(60+r()*40);sp.push(v.x,v.y,v.z);}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
  scene.add(new THREE.Points(sg,new THREE.PointsMaterial({size:.25,color:'#8a96c8',map:dotTex(),transparent:true,depthWrite:false})));
  // halo
  const halo=new THREE.Mesh(new THREE.SphereGeometry(1.06,64,48),new THREE.ShaderMaterial({transparent:true,side:THREE.BackSide,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 n;void main(){float i=pow(.72-dot(n,vec3(0,0,1.)),3.);gl_FragColor=vec4(.35,.45,1.,1.)*i;}'}));
  scene.add(halo);
  const st=story.stages;const edges=stats.edges.slice().reverse();
  const arcs=edges.map(([a,b],i)=>{const m=arcMesh(arcCurve(st[a],st[b]),i===0?'#ffffff':'#ffb35c',.0055);globe.add(m);return {m,a,b};});
  const markers=[];const seen={};
  st.forEach((s,i)=>{const k=s.lat.toFixed(1)+','+s.lon.toFixed(1);if(seen[k]!==undefined){markers[seen[k]].names.push(s);return;}
    seen[k]=markers.length;const v=ll2v(s.lat,s.lon,1.004);
    const ring=new THREE.Mesh(new THREE.RingGeometry(.012,.02,32),new THREE.MeshBasicMaterial({color:s.kind==='extract'?'#ffb35c':'#ffffff',side:THREE.DoubleSide,transparent:true}));
    ring.position.copy(v);ring.lookAt(v.clone().multiplyScalar(2));globe.add(ring);
    markers.push({v,ring,names:[s],i});});
  const c=cam(34);
  const n=arcs.length||1;
  // camera path: last place -> centroid of origins
  const last=st[st.length-1];const ex=st.filter(s=>s.kind==='extract');
  const startDir=ll2v(last.lat,last.lon).normalize();
  const endDir=ex.reduce((acc,s)=>acc.add(ll2v(s.lat,s.lon)),new THREE.Vector3()).normalize();
  if(endDir.length()<.1)endDir.copy(startDir);
  const q0=new THREE.Quaternion(),q1=new THREE.Quaternion().setFromUnitVectors(startDir,endDir);
  return {scene,camera:c,dur:Math.min(11,6+n*.55),update(t,T){
    arcs.forEach((a,i)=>{const t0=.08+i/n*.62;setArc(a.m,sstep(t0,t0+.2,t),true);});
    markers.forEach(m=>{m.ring.scale.setScalar(1+.35*Math.sin(T*4+m.i));});
    const k=eio(sstep(.05,.9,t));const q=q0.clone().slerp(q1,k);const dir=startDir.clone().applyQuaternion(q);
    const d=lerp(2.2,3.2,Math.sin(k*Math.PI))+lerp(.4,0,t);
    const up=new THREE.Vector3(0,1,0);c.up.copy(up);
    c.position.copy(dir.clone().multiplyScalar(d)).add(new THREE.Vector3(0,.35,0));c.lookAt(0,0,0);
    globe.rotation.y=0;
  },labels(t){
    const out=[];const cd=c.position.clone().normalize();
    markers.forEach(m=>{const vis=m.v.clone().normalize().dot(cd);if(vis<.35)return;
      out.push({p:m.v.clone(),text:m.names[0].place,sub:m.names.map(s=>s.kind==='extract'?(MATS[s.material]||MATS.other).label:null).filter(Boolean).join(', ')||null,a:sstep(.1,.25,t)*sstep(.35,.6,vis),dot:true});});
    return out;
  }};
}

// ----- extract scenes -----
function shotForest(E,s,mat){
  const scene=baseScene('#c7d4c4',14,70,E.env);scene.add(skyDome('#7fa4c4','#e9dcc3'));
  scene.add(new THREE.HemisphereLight('#dfe9ff','#3b4a2a',.9));sun(scene,'#ffe2b8',2.6,[12,16,6]);
  const H=(x,z)=>fbm(x*.04+3,z*.04+1)*6-2.5+Math.max(0,-z-10)*.15;
  scene.add(terrain(140,90,H,(x,z,y)=>col('#4d6b34').lerp(col('#8a8a52'),clamp(y/4))));
  const trunkG=new THREE.CylinderGeometry(.09,.16,1,6);trunkG.translate(0,.5,0);
  const leafG=new THREE.ConeGeometry(.9,2.6,7);leafG.translate(0,2.3,0);
  const n=E.low?380:700;const r=rng(5);
  const trunks=new THREE.InstancedMesh(trunkG,new THREE.MeshStandardMaterial({color:'#5a3e2b',roughness:1,flatShading:true}),n);
  const leaves=new THREE.InstancedMesh(leafG,new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.9,flatShading:true}),n);
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),sv=new THREE.Vector3(),pv=new THREE.Vector3();
  let k=0;while(k<n){const x=(r()-.5)*110,z=(r()-.5)*110;if(Math.hypot(x,z-2)<3.2)continue;const sc=.7+r()*.9;
    pv.set(x,H(x,z)-.05,z);q.setFromEuler(new THREE.Euler(0,r()*6,0));sv.set(sc,sc*(1+r()*.5),sc);m4.compose(pv,q,sv);
    trunks.setMatrixAt(k,m4);leaves.setMatrixAt(k,m4);leaves.setColorAt(k,col('#2f5a2c').lerp(col('#6f8f3a'),r()*.7));k++;}
  trunks.castShadow=leaves.castShadow=true;scene.add(trunks,leaves);
  // hero tree
  const hero=new THREE.Group();const ht=new THREE.Mesh(new THREE.CylinderGeometry(.22,.34,4.2,8),new THREE.MeshStandardMaterial({color:'#7a4b30',roughness:.9,flatShading:true}));ht.position.y=2.1;
  const hl=new THREE.Mesh(new THREE.ConeGeometry(1.7,4.6,9),new THREE.MeshStandardMaterial({color:'#3d6a33',roughness:.9,flatShading:true}));hl.position.y=5.2;
  hero.add(ht,hl);hero.traverse(o=>o.castShadow=true);const hy=H(0,2);hero.position.set(0,hy,2);scene.add(hero);
  const stump=new THREE.Mesh(new THREE.CylinderGeometry(.3,.36,.35,8),new THREE.MeshStandardMaterial({color:'#d9b07c',flatShading:true}));stump.position.set(0,hy+.17,2);scene.add(stump);
  const dust=particles(500,.12,'#d8c39a');scene.add(dust);const dp=dust.geometry.attributes.position.array;const dr=[];for(let i=0;i<500;i++)dr.push(r(),r(),r());
  const c=cam(40);
  return {scene,camera:c,update(t){
    const f=sstep(.32,.72,t);const fall=f*f;hero.rotation.z=-fall*1.45;hero.position.y=hy+.32;
    const imp=sstep(.7,1,t);
    for(let i=0;i<500;i++){const a=dr[i*3]*TAU,rad=dr[i*3+1]*3.5*eout(imp)+.3;dp[i*3]=3+Math.cos(a)*rad;dp[i*3+1]=hy+.1+Math.sin(Math.PI*clamp(imp*1.3-dr[i*3+2]*.3))*dr[i*3+2]*1.6;dp[i*3+2]=2+Math.sin(a)*rad*.7;}
    dust.geometry.attributes.position.needsUpdate=true;dust.material.opacity=imp>0?(1-imp)*.8:0;
    const e=eio(t);look(c,lerp(-9,-5.5,e),lerp(5.5,2.4,e)+hy,lerp(12,8,e),lerp(0,1.5,e),hy+lerp(3,1.2,e),2);
  }};
}
function shotMine(E,s,mat){return pitScene(E,{ore:mat.ore||'#8c5a3c',top:'#b39a78',sides:56,sky:['#86a9cf','#f1dcc0'],bg:'#d9c3a5',trucks:true});}
function pitScene(E,o){
  const ore=o.ore;
  const scene=baseScene(o.bg,20,90,E.env);scene.add(skyDome(o.sky[0],o.sky[1]));
  scene.add(new THREE.HemisphereLight('#fff1dd','#5a4030',1));sun(scene,'#fff0d6',2.8,[14,22,8]);
  const steps=9,R0=16,step=1.5,hh=1.1;const prof=[new THREE.Vector2(0,-steps*hh-.01)];
  for(let i=steps;i>=0;i--){const r=R0-i*step;prof.push(new THREE.Vector2(r-step*.7,-i*hh),new THREE.Vector2(r,-i*hh+(i?hh*.9:0)));}
  prof.push(new THREE.Vector2(R0+40,0));
  const pitG=new THREE.LatheGeometry(prof,o.sides);pitG.scale(1.25,1,1);
  const cs=[];const p=pitG.attributes.position;const oc=col(ore),top=col(o.top);
  for(let i=0;i<p.count;i++){const y=p.getY(i);const n=hash2(Math.round(p.getX(i)*3),Math.round(p.getZ(i)*3));const c=top.clone().lerp(oc,clamp(-y/(steps*hh)*1.2)).multiplyScalar(.85+n*.25);cs.push(c.r,c.g,c.b);}
  pitG.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));
  const pit=new THREE.Mesh(pitG.toNonIndexed(),new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1,side:THREE.DoubleSide}));
  pit.geometry.computeVertexNormals();pit.receiveShadow=true;scene.add(pit);
  // haul trucks
  const trucks=[];for(let i=0;i<(o.trucks?6:2);i++){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(1.1,.5,.6),new THREE.MeshStandardMaterial({color:'#f2b705',roughness:.6}));b.position.y=.45;
    const bed=new THREE.Mesh(new THREE.BoxGeometry(.8,.4,.62),new THREE.MeshStandardMaterial({color:oc,roughness:1,flatShading:true}));bed.position.set(-.1,.85,0);
    const cab=new THREE.Mesh(new THREE.BoxGeometry(.3,.35,.5),new THREE.MeshStandardMaterial({color:'#222',roughness:.4}));cab.position.set(.5,.85,0);
    g.add(b,bed,cab);g.traverse(o=>o.castShadow=true);scene.add(g);trucks.push(g);}
  // ore rubble
  const rubG=new THREE.IcosahedronGeometry(.35,0);const nR=E.low?160:320;const rub=new THREE.InstancedMesh(rubG,new THREE.MeshStandardMaterial({color:'#ffffff',flatShading:true,roughness:1}),nR);
  const r=rng(9);const m4=new THREE.Matrix4();
  for(let i=0;i<nR;i++){const a=r()*1.4-.7,rad=R0+2+r()*5;const sc=.4+r()*1.6;m4.compose(new THREE.Vector3(Math.cos(a)*rad*1.25,sc*.15,Math.sin(a)*rad),new THREE.Quaternion().setFromEuler(new THREE.Euler(r()*3,r()*3,r()*3)),new THREE.Vector3(sc,sc*.7,sc));
    rub.setMatrixAt(i,m4);rub.setColorAt(i,oc.clone().multiplyScalar(.7+r()*.6));}
  rub.castShadow=true;scene.add(rub);
  if(o.water){const w=new THREE.Mesh(new THREE.CircleGeometry(R0-steps*step+1.2,o.sides),new THREE.MeshStandardMaterial({color:'#4fb2ad',roughness:.08,metalness:.3}));w.rotation.x=-Math.PI/2;w.scale.set(1.25,1,1);w.position.y=-steps*hh+.35;scene.add(w);}
  let arm=null,boom=null,ex=null;
  if(o.dig){ex=new THREE.Group();const yel=new THREE.MeshStandardMaterial({color:'#f2b705',roughness:.5});const dark=new THREE.MeshStandardMaterial({color:'#2b2b2b',roughness:.8});
    const tr=new THREE.Mesh(new THREE.BoxGeometry(2.2,.5,1.8),dark);tr.position.y=.25;const body=new THREE.Mesh(new THREE.BoxGeometry(1.8,.9,1.4),yel);body.position.y=.95;
    boom=new THREE.Group();boom.position.set(.7,1.2,0);const bm=new THREE.Mesh(new THREE.BoxGeometry(2.4,.28,.3),yel);bm.position.x=1.2;boom.add(bm);
    arm=new THREE.Group();arm.position.x=2.4;const am=new THREE.Mesh(new THREE.BoxGeometry(1.8,.22,.26),yel);am.position.x=.9;arm.add(am);
    const bucket=new THREE.Mesh(new THREE.BoxGeometry(.6,.5,.7),dark);bucket.position.x=1.8;arm.add(bucket);boom.add(arm);
    ex.add(tr,body,boom);ex.traverse(q=>q.castShadow=true);const lv=4,rr=R0-lv*step+step*.4;ex.position.set(rr*1.25*.7,-lv*hh,rr*.7);ex.rotation.y=Math.PI*.75;scene.add(ex);}
  const dust=particles(400,.5,'#e3cfae');scene.add(dust);const dp=dust.geometry.attributes.position.array;const dr=[];for(let i=0;i<1200;i++)dr.push(r());
  const c=cam(42);
  return {scene,camera:c,update(t,T){
    trucks.forEach((g,i)=>{const lvl=2+i;const rad=R0-lvl*step+step*.35;const a=T*.12*(i%2?1:-1)+i*1.1;g.position.set(Math.cos(a)*rad*1.25,-lvl*hh,Math.sin(a)*rad);g.rotation.y=-a+(i%2?-Math.PI/2:Math.PI/2);});
    for(let i=0;i<400;i++){const ph=(dr[i*3]+T*.05)%1;dp[i*3]=(dr[i*3+1]-.5)*40+ph*6;dp[i*3+1]=-8+ph*10;dp[i*3+2]=(dr[i*3+2]-.5)*30;}
    dust.geometry.attributes.position.needsUpdate=true;dust.material.opacity=.25;
    if(arm){const cy=(T*.45)%1;boom.rotation.z=lerp(.35,-.25,Math.sin(cy*TAU)*.5+.5);arm.rotation.z=lerp(-1.4,-.4,Math.sin(cy*TAU+1)*.5+.5);}
    const e=eio(t);const a=lerp(.9,.2,e);const d=lerp(34,22,e);look(c,Math.cos(a)*d,lerp(26,12,e),Math.sin(a)*d,0,lerp(-6,-7,e),0);
  }};
}
function shotQuarry(E,s,mat){
  return pitScene(E,{ore:s.material==='glass'||s.material==='silicon'?'#e9dcbc':'#efe9dd',top:'#8f9a72',sides:5,sky:['#9fb8d0','#eef0ea'],bg:'#dfe6ea',water:true,dig:true});
}
function shotOil(E,s,mat){
  const scene=baseScene('#e8b98a',20,100,E.env);scene.add(skyDome('#3c4f8a','#f0a66b',-.02));
  scene.add(new THREE.HemisphereLight('#ffd7b0','#6a4a30',.9));sun(scene,'#ffc58a',2.4,[-20,8,-6]);
  const H=(x,z)=>fbm(x*.03,z*.03)*3;scene.add(terrain(200,80,H,(x,z,y)=>col('#c79a62').lerp(col('#e2bd86'),clamp(y/3))));
  const jacks=[];const r=rng(21);
  for(let i=0;i<14;i++){const g=new THREE.Group();const x=(i%5)*9-18+r()*3,z=Math.floor(i/5)*-10+4+r()*3;g.position.set(x,H(x,z),z);g.rotation.y=r()*.6;
    const m=new THREE.MeshStandardMaterial({color:i%3?'#22252c':'#b3261e',roughness:.6,metalness:.3});
    const base=new THREE.Mesh(new THREE.BoxGeometry(3.2,.3,.9),m);base.position.y=.15;
    const post=new THREE.Mesh(new THREE.BoxGeometry(.25,2.4,.25),m);post.position.set(0,1.3,.3);const post2=post.clone();post2.position.z=-.3;
    const beam=new THREE.Group();beam.position.y=2.5;const bb=new THREE.Mesh(new THREE.BoxGeometry(4,.3,.3),m);beam.add(bb);
    const head=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,.35,16,1,false,0,Math.PI),m);head.rotation.x=Math.PI/2;head.rotation.z=Math.PI/2;head.position.x=2;beam.add(head);
    const rod=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,2.2,6),new THREE.MeshStandardMaterial({color:'#999'}));rod.position.set(2.75,1.2,0);
    g.add(base,post,post2,beam,rod);g.traverse(o=>o.castShadow=true);scene.add(g);jacks.push({beam,ph:r()*6});}
  const c=cam(38);
  return {scene,camera:c,update(t,T){
    jacks.forEach(j=>{j.beam.rotation.z=Math.sin(T*1.6+j.ph)*.28;});
    const e=eio(t);look(c,lerp(14,4,e),lerp(5,3,e),lerp(16,11,e),lerp(0,-2,e),2,-4);
  }};
}
function shotFarm(E,s,mat){
  const rubber=s.material==='rubber';
  const scene=baseScene(rubber?'#9fb59a':'#d8dcc0',10,60,E.env);scene.add(skyDome('#8fb3d6','#eaf0dc'));
  scene.add(new THREE.HemisphereLight('#f4fff0','#3e4a2c',1));sun(scene,'#fff0d0',2.5,[10,18,8]);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:rubber?'#5b4a32':'#8a7556',roughness:1}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
  const r=rng(31);const n=rubber?220:600;
  const tG=rubber?new THREE.CylinderGeometry(.18,.24,4,7):new THREE.CylinderGeometry(.05,.07,.8,5);tG.translate(0,rubber?2:.4,0);
  const lG=rubber?new THREE.IcosahedronGeometry(1.6,0):new THREE.IcosahedronGeometry(.55,0);lG.translate(0,rubber?4.6:1,0);
  const trunks=new THREE.InstancedMesh(tG,new THREE.MeshStandardMaterial({color:rubber?'#8a8172':'#5d4b33',flatShading:true}),n);
  const leaves=new THREE.InstancedMesh(lG,new THREE.MeshStandardMaterial({color:'#fff',flatShading:true,roughness:.9}),n);
  const m4=new THREE.Matrix4();const sp=rubber?3.4:1.5;let i=0;
  for(let row=-10;row<10&&i<n;row++)for(let k=-15;k<15&&i<n;k++){if(row===0&&Math.abs(k)<2&&rubber)continue;const x=k*sp+(r()-.5)*.3,z=row*sp*1.3;const sc=.8+r()*.4;
    m4.compose(new THREE.Vector3(x,0,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,r()*6,0)),new THREE.Vector3(sc,sc,sc));trunks.setMatrixAt(i,m4);leaves.setMatrixAt(i,m4);leaves.setColorAt(i,col(rubber?'#2e5a2a':'#55703a').lerp(col('#7f9b45'),r()*.6));i++;}
  trunks.count=leaves.count=i;trunks.castShadow=leaves.castShadow=true;scene.add(trunks,leaves);
  let bolls=null;
  if(!rubber&&s.material==='fabric'){const bG=new THREE.IcosahedronGeometry(.12,1);bolls=new THREE.InstancedMesh(bG,new THREE.MeshStandardMaterial({color:'#fbfaf5',roughness:1}),i*3);let k=0;
    for(let j=0;j<i;j++){trunks.getMatrixAt(j,m4);const p=new THREE.Vector3().setFromMatrixPosition(m4);for(let q=0;q<3;q++){const mm=new THREE.Matrix4().makeTranslation(p.x+(r()-.5)*.6,.85+r()*.4,p.z+(r()-.5)*.6);bolls.setMatrixAt(k++,mm);}}
    scene.add(bolls);}
  // hero: tapped tree with latex dripping into cup
  let drip=null,cupFill=null;
  if(rubber){const ht=new THREE.Mesh(new THREE.CylinderGeometry(.35,.42,6,10),new THREE.MeshStandardMaterial({color:'#8d8576',roughness:.9,flatShading:true}));ht.position.set(0,3,0);ht.castShadow=true;scene.add(ht);
    const cut=new THREE.Mesh(new THREE.TorusGeometry(.37,.03,6,32,Math.PI*1.2),new THREE.MeshStandardMaterial({color:'#f6f3ea'}));cut.position.set(0,1.6,0);cut.rotation.set(Math.PI/2+.3,0,0);scene.add(cut);
    const cup=new THREE.Mesh(new THREE.CylinderGeometry(.18,.13,.22,16,1,true),new THREE.MeshStandardMaterial({color:'#2b2b2b',side:THREE.DoubleSide}));cup.position.set(0,1.05,.45);scene.add(cup);
    cupFill=new THREE.Mesh(new THREE.CylinderGeometry(.17,.13,.2,16),new THREE.MeshStandardMaterial({color:'#fbf8ee',roughness:.3}));cupFill.position.copy(cup.position);scene.add(cupFill);
    drip=new THREE.Mesh(new THREE.SphereGeometry(.035,8,8),new THREE.MeshStandardMaterial({color:'#fbf8ee',roughness:.2}));scene.add(drip);}
  const c=cam(rubber?34:40);
  return {scene,camera:c,update(t,T){
    if(drip){const ph=(T*1.4)%1;drip.position.set(0,1.45-ph*.35,.42);drip.scale.setScalar(ph<.1?ph*10:1);cupFill.scale.y=.2+t*.8;cupFill.position.y=1.05-.1+cupFill.scale.y*.1;}
    const e=eio(t);
    if(rubber)look(c,lerp(6,1.6,e),lerp(4,1.6,e),lerp(7,2.6,e),0,lerp(2.5,1.3,e),0);
    else look(c,lerp(-12,-4,e),lerp(7,2.2,e),lerp(12,6,e),0,.6,0);
  }};
}

// ----- refine scenes -----
function shotSmelt(E,s,mat){
  const metal=col(mat.color);
  const scene=baseScene('#0b0a0c',6,34,E.env);
  scene.add(new THREE.HemisphereLight('#3a3a50','#100c0a',.5));
  const glow=new THREE.PointLight('#ff6a1f',40,18,1.6);glow.position.set(0,3,0);scene.add(glow);
  const key=sun(scene,'#9fb0ff',.8,[-6,8,6],false);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:'#1a1715',roughness:.8,metalness:.2}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  // crucible
  const cru=new THREE.Group();cru.position.set(-2.6,3.2,0);
  const cg=new THREE.LatheGeometry([[0,0],[1,0],[1.15,.2],[1.2,1.8],[1.05,1.8],[.95,.25],[0,.25]].map(a=>new THREE.Vector2(a[0],a[1])),40);cg.translate(0,-.9,0);
  const cm=new THREE.Mesh(cg,new THREE.MeshStandardMaterial({color:'#3b3532',roughness:.6,metalness:.5}));cru.add(cm);
  const melt=new THREE.Mesh(new THREE.CircleGeometry(.98,40),new THREE.MeshBasicMaterial({color:'#ffcf6b'}));melt.rotation.x=-Math.PI/2;melt.position.y=.75;cru.add(melt);
  scene.add(cru);
  const stream=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,1,12),new THREE.MeshBasicMaterial({color:'#ffd27a'}));scene.add(stream);
  // moulds
  const molds=[];for(let i=0;i<7;i++){const x=-1.4+i*1.15;const mo=new THREE.Mesh(new THREE.BoxGeometry(.95,.4,1.6),new THREE.MeshStandardMaterial({color:'#2a2624',roughness:.5,metalness:.6}));mo.position.set(x,.2,0);mo.receiveShadow=true;scene.add(mo);
    const ing=new THREE.Mesh(new THREE.BoxGeometry(.75,.3,1.35),new THREE.MeshStandardMaterial({color:'#ffb347',emissive:'#ff7a1a',emissiveIntensity:1.5,roughness:.3,metalness:.8}));ing.position.set(x,.43,0);scene.add(ing);molds.push(ing);}
  const sparks=particles(600,.06,'#ffb055',THREE.AdditiveBlending);scene.add(sparks);const sp=sparks.geometry.attributes.position.array;const r=rng(41);const sr=[];for(let i=0;i<1800;i++)sr.push(r());
  const c=cam(40);
  return {scene,camera:c,update(t,T){
    const pour=sstep(.08,.3,t);cru.rotation.z=-pour*1.15;
    const lipX=-2.6+Math.cos(-pour*1.15)*1.15+.2,lipY=3.2+Math.sin(-pour*1.15)*-1+.9-pour*.5;
    const cur=clamp((t-.25)/.62)*7;const idx=Math.min(6,Math.floor(cur));const tx=-1.4+idx*1.15;
    stream.visible=t>.2&&t<.9;const sx=lerp(lipX,tx,.5),sy=(lipY+.5)/2;stream.position.set(lerp(lipX,tx,.6),sy,0);stream.scale.y=Math.max(.1,lipY-.5);
    stream.rotation.z=Math.atan2(tx-lipX,lipY-.5)*.6;
    molds.forEach((m,i)=>{const fill=clamp(cur-i);m.scale.y=Math.max(.02,fill);m.position.y=.28+.15*fill;
      const cool=clamp((t-(.25+i*.09))/.6);m.material.emissiveIntensity=fill>0?(1-cool)*1.6:0;m.material.color.copy(col('#ffb347').lerp(metal,cool));m.visible=fill>.01;});
    glow.intensity=35+Math.sin(T*23)*4+Math.sin(T*7)*6;
    for(let i=0;i<600;i++){const ph=(sr[i*3]+T*.9)%1;const a=sr[i*3+1]*TAU;const v=1.2+sr[i*3+2]*2;sp[i*3]=tx+Math.cos(a)*v*ph;sp[i*3+1]=.6+v*ph*1.4-4.9*ph*ph*1.2;sp[i*3+2]=Math.sin(a)*v*ph;}
    sparks.geometry.attributes.position.needsUpdate=true;sparks.material.opacity=t>.25&&t<.9?.9:0;
    const e=eio(t);look(c,lerp(6,4,e),lerp(3.2,1.8,e),lerp(7.5,5,e),lerp(-.5,1.4,e),1.1,0);
  }};
}
function shotMill(E,s,mat){
  const scene=baseScene('#2a2622',10,40,E.env);
  scene.add(new THREE.HemisphereLight('#ffe9cc','#2a2018',.9));sun(scene,'#fff1db',2.2,[4,10,6]);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:'#4a4038',roughness:.9}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const table=new THREE.Mesh(new THREE.BoxGeometry(16,.9,2.2),new THREE.MeshStandardMaterial({color:'#5d6168',roughness:.5,metalness:.6}));table.position.y=.45;table.receiveShadow=true;scene.add(table);
  // saw
  const saw=new THREE.Group();saw.position.set(0,1.6,0);
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,.04,64),new THREE.MeshStandardMaterial({color:'#c9ced6',metalness:1,roughness:.25}));disc.rotation.x=Math.PI/2;saw.add(disc);
  for(let i=0;i<32;i++){const tooth=new THREE.Mesh(new THREE.ConeGeometry(.07,.18,3),disc.material);const a=i/32*TAU;tooth.position.set(Math.cos(a)*1.36,Math.sin(a)*1.36,0);tooth.rotation.z=a-Math.PI/2;saw.add(tooth);}
  scene.add(saw);
  const wm=new THREE.MeshStandardMaterial({color:'#e2c08f',map:woodTex(),roughness:.7});
  const bark=new THREE.MeshStandardMaterial({color:'#5a3e2b',roughness:1,flatShading:true});
  const log=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,7,14),[bark,wm,wm]);log.rotation.z=Math.PI/2;log.castShadow=true;scene.add(log);
  const planks=[];for(let i=0;i<5;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(7,.16,1),wm);p.castShadow=true;scene.add(p);planks.push(p);}
  const dust=particles(500,.05,'#e8cf9e');scene.add(dust);const dp=dust.geometry.attributes.position.array;const r=rng(51);const dr=[];for(let i=0;i<1500;i++)dr.push(r());
  const c=cam(38);
  return {scene,camera:c,update(t,T){
    saw.rotation.z=-T*14;
    const feed=lerp(-6,4,eio(sstep(.05,.85,t)));
    // log before blade, planks after
    const cutX=0;const logLen=clamp(cutX-(feed-3.5),0,7);
    log.visible=logLen>.05;log.scale.y=logLen/7;log.position.set(cutX-logLen/2,1.5,0);
    const pl=clamp((feed+3.5)-cutX,0,7);
    planks.forEach((p,i)=>{p.visible=pl>.05;p.scale.x=pl/7;const sep=sstep(.6,.95,t);p.position.set(cutX+pl/2,1.5+(i-2)*.2*(1+sep*1.2),(i-2)*.05*sep*8);});
    for(let i=0;i<500;i++){const ph=(dr[i*3]+T*1.5)%1;dp[i*3]=-ph*2*(dr[i*3+1]);dp[i*3+1]=1.6+ph*1.8*dr[i*3+2]-ph*ph;dp[i*3+2]=(dr[i*3+1]-.5)*ph*2.4;}
    dust.geometry.attributes.position.needsUpdate=true;dust.material.opacity=(log.visible&&pl>0)?.85:0;
    const e=eio(t);look(c,lerp(-5,3.5,e),lerp(3.2,2.4,e),lerp(6,5.2,e),lerp(-1,1,e),1.4,0);
  }};
}
function shotKiln(E,s,mat,story){
  const scene=baseScene('#140c08',4,30,E.env);
  scene.add(new THREE.HemisphereLight('#6a4a3a','#0d0806',.6));
  const heat=new THREE.PointLight('#ff7b2e',30,14,1.4);heat.position.set(0,2.2,-2);scene.add(heat);
  const arch=new THREE.Mesh(new THREE.CylinderGeometry(3,3,22,40,1,true,-Math.PI/2,Math.PI),new THREE.MeshStandardMaterial({color:'#6e3a24',roughness:1,side:THREE.BackSide,emissive:'#3a1206',emissiveIntensity:.6}));
  arch.rotation.x=Math.PI/2;arch.position.set(0,0,-6);scene.add(arch);
  // brick pattern via instanced bricks along arch walls (cheap: box rows)
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(6,22),new THREE.MeshStandardMaterial({color:'#2a1a12',roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.z=-6;scene.add(floor);
  // carts with items
  const it=story.parts.find(p=>p.material===s.material)||story.parts[0];
  const items=[];const cart=new THREE.Group();scene.add(cart);
  const raw=col(s.material==='graphite'?'#555a60':'#d8c7ae');const fin=col(it.color||(MATS[s.material]||MATS.other).color);
  for(let z=0;z<5;z++)for(let x=-1;x<=1;x++){
    const deck=new THREE.Mesh(new THREE.BoxGeometry(1.3,.12,1.3),new THREE.MeshStandardMaterial({color:'#9b8f84',roughness:1}));deck.position.set(x*1.5,.5,-z*2.6);cart.add(deck);
    const g=s.material==='graphite'?new THREE.CylinderGeometry(.04,.04,1.2,8):(it.shape==='cup'?partGeometry({...it,size:[.42,.95,.42]}):new THREE.CylinderGeometry(.35,.3,.8,24));
    const m=new THREE.MeshStandardMaterial({color:raw.clone(),roughness:.6,emissive:'#ff5a14',emissiveIntensity:0});
    if(s.material==='graphite'){for(let k=0;k<9;k++){const rod=new THREE.Mesh(g,m);rod.rotation.z=Math.PI/2;rod.position.set(x*1.5,.62+(k%3)*.09,-z*2.6+(Math.floor(k/3)-1)*.25);cart.add(rod);}}
    else{const mesh=new THREE.Mesh(g,m);mesh.position.set(x*1.5,s.material==='graphite'?.6:.56+(it.shape==='cup'?0:.4),-z*2.6);cart.add(mesh);}
    items.push({m,z});}
  const c=cam(44);
  return {scene,camera:c,update(t,T){
    cart.position.z=lerp(-1,9,t);
    items.forEach(o=>{const wz=-o.z*2.6+cart.position.z;const inHeat=clamp(1-Math.abs(wz+4)/6);const passed=clamp((wz+2)/6);
      o.m.emissiveIntensity=inHeat*1.8;o.m.color.copy(raw.clone().lerp(fin,passed));});
    heat.intensity=26+Math.sin(T*9)*3+Math.sin(T*3.1)*4;
    const e=eio(t);look(c,lerp(.5,-.8,e),lerp(1.9,1.4,e),lerp(5,3.2,e),0,.8,-6);
  }};
}
function shotPolymer(E,s,mat,story){
  const pc=col((story.parts.find(p=>p.material===s.material)||{}).color||mat.color);
  const scene=baseScene('#e9edf3',10,50,E.env);
  scene.add(new THREE.HemisphereLight('#ffffff','#8d96a8',1.1));sun(scene,'#ffffff',2,[6,12,8]);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshStandardMaterial({color:'#d5dbe5',roughness:.6}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const steel=new THREE.MeshStandardMaterial({color:'#c4cad3',metalness:1,roughness:.3});
  const hopper=new THREE.Mesh(new THREE.CylinderGeometry(1.2,.25,1.8,32,1,true),new THREE.MeshStandardMaterial({color:'#c4cad3',metalness:1,roughness:.3,side:THREE.DoubleSide}));hopper.position.set(-3,3.2,0);scene.add(hopper);
  const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,7,32,1,true,0,Math.PI*1.4),new THREE.MeshStandardMaterial({color:'#c4cad3',metalness:1,roughness:.3,side:THREE.DoubleSide}));barrel.rotation.z=Math.PI/2;barrel.rotation.x=-.9;barrel.position.set(0,2,0);barrel.castShadow=true;scene.add(barrel);
  const pts=[];for(let i=0;i<=200;i++){const u=i/200;pts.push(new THREE.Vector3(-3.4+u*6.8,Math.cos(u*TAU*9)*.3,Math.sin(u*TAU*9)*.3));}
  const screw=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),400,.06,6),steel);const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,6.8,16),steel);shaft.rotation.z=Math.PI/2;
  const sg=new THREE.Group();sg.add(screw,shaft);sg.position.set(0,2,0);scene.add(sg);
  const melt=new THREE.Mesh(new THREE.CylinderGeometry(.33,.33,1,24),new THREE.MeshStandardMaterial({color:pc,roughness:.25}));melt.rotation.z=Math.PI/2;scene.add(melt);
  const ribbon=new THREE.Mesh(new THREE.BoxGeometry(1,.12,.5),new THREE.MeshStandardMaterial({color:pc,roughness:.3}));scene.add(ribbon);
  const n=E.low?250:500;const pel=new THREE.InstancedMesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshStandardMaterial({color:pc,roughness:.35}),n);scene.add(pel);
  const r=rng(61);const pr=[];for(let i=0;i<n*3;i++)pr.push(r());const m4=new THREE.Matrix4();
  const c=cam(38);
  return {scene,camera:c,update(t,T){
    sg.rotation.x=T*3;
    for(let i=0;i<n;i++){const ph=(pr[i*3]+T*.35)%1;const x=-3+(pr[i*3+1]-.5)*1.6*(1-ph),y=6-ph*4.2,z=(pr[i*3+2]-.5)*1.6*(1-ph);m4.makeTranslation(x,y,z);pel.setMatrixAt(i,m4);}
    pel.instanceMatrix.needsUpdate=true;
    const f=sstep(.1,.7,t);melt.scale.y=Math.max(.01,f*6);melt.position.set(-3.2+f*3,2,0);
    const out=sstep(.55,1,t);ribbon.visible=out>0;ribbon.scale.x=Math.max(.01,out*7);ribbon.position.set(3.4+out*3.5,1.1,0);
    const e=eio(t);look(c,lerp(-6,6,e),lerp(5,3.4,e),lerp(8,7,e),lerp(-2,2,e),2,0);
  }};
}
function shotSpin(E,s,mat,story){
  const fc=col((story.parts.find(p=>p.material===s.material)||{}).color||mat.color);
  const scene=baseScene('#efe9e1',10,50,E.env);
  scene.add(new THREE.HemisphereLight('#ffffff','#9a8f80',1.1));sun(scene,'#fff4e6',2,[6,12,8]);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshStandardMaterial({color:'#cfc6b8',roughness:.9}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const spools=[];
  for(let i=0;i<14;i++){const g=new THREE.Group();g.position.set((i%7)*1.3-3.9,1.2,Math.floor(i/7)*-1.6);
    const core=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,1.4,12),new THREE.MeshStandardMaterial({color:'#8a6a48'}));
    const yarn=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,1,24),new THREE.MeshStandardMaterial({color:fc,roughness:1}));
    g.add(core,yarn);g.traverse(o=>o.castShadow=true);scene.add(g);
    const thr=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,3,4),new THREE.MeshBasicMaterial({color:fc}));thr.position.set(g.position.x,3.4,g.position.z);scene.add(thr);
    spools.push({g,yarn});}
  const fluff=particles(400,.18,'#fbf8f2');scene.add(fluff);const fp=fluff.geometry.attributes.position.array;const r=rng(71);const fr=[];for(let i=0;i<1200;i++)fr.push(r());
  const c=cam(40);
  return {scene,camera:c,update(t,T){
    spools.forEach((s,i)=>{s.g.rotation.y=T*(8+i%3);const k=.25+t*.75;s.yarn.scale.set(k,k*.9+.1,k);});
    for(let i=0;i<400;i++){const ph=(fr[i*3]+T*.1)%1;fp[i*3]=(fr[i*3+1]-.5)*12;fp[i*3+1]=4.8-ph*3;fp[i*3+2]=(fr[i*3+2]-.5)*6;}
    fluff.geometry.attributes.position.needsUpdate=true;fluff.material.opacity=.5;
    const e=eio(t);look(c,lerp(-5,4,e),lerp(3,2,e),lerp(6,5,e),0,1.4,-.8);
  }};
}

function shotMake(E,story,s){
  const ids=s&&s.parts&&s.parts.length?s.parts:story.parts.map(p=>p.id);
  const scene=baseScene('#0c1124',8,40,E.env);
  scene.add(new THREE.HemisphereLight('#c9d3ff','#0c1124',.7));sun(scene,'#ffffff',2.2,[5,9,6]);
  const rim=new THREE.DirectionalLight('#5b74ff',2);rim.position.set(-5,4,-6);scene.add(rim);
  const plane=new THREE.Plane(new THREE.Vector3(0,-1,0),0);
  const model=buildModel(story.parts,{clip:plane});scene.add(model.group);
  const sel=model.items.filter(it=>ids.includes(it.part.id));const rest=model.items.filter(it=>!ids.includes(it.part.id));
  rest.forEach(it=>{it.mesh.material=new THREE.MeshBasicMaterial({color:'#2a3770',wireframe:true,transparent:true,opacity:.25});});
  // ghost edges for selected parts
  sel.forEach(it=>{const e=new THREE.LineSegments(new THREE.EdgesGeometry(it.mesh.geometry,25),new THREE.LineBasicMaterial({color:'#6f86ff',transparent:true,opacity:.35}));it.mesh.add(e);});
  const tt=new THREE.Mesh(new THREE.CylinderGeometry(1.9,1.9,.08,64),new THREE.MeshStandardMaterial({color:'#1a2142',roughness:.4,metalness:.4}));tt.position.y=-.04;tt.receiveShadow=true;scene.add(tt);
  const grid=new THREE.GridHelper(30,60,'#24305f','#18204a');grid.position.y=-.08;scene.add(grid);
  const laser=new THREE.Mesh(new THREE.RingGeometry(.05,2.1,64),new THREE.MeshBasicMaterial({color:'#7d93ff',transparent:true,opacity:.22,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));laser.rotation.x=-Math.PI/2;scene.add(laser);
  const edge=new THREE.Mesh(new THREE.TorusGeometry(2.1,.008,6,96),new THREE.MeshBasicMaterial({color:'#b9c5ff'}));edge.rotation.x=Math.PI/2;scene.add(edge);
  const top=model.height+.05;
  const c=cam(36);
  return {scene,camera:c,update(t){
    const h=lerp(-.02,top,eio(sstep(.05,.85,t)));plane.constant=h;laser.position.y=edge.position.y=h;laser.visible=edge.visible=t<.88;
    model.group.rotation.y=t*2.4;
    const a=lerp(.9,-.3,eio(t)),d=lerp(5.2,4.4,t);look(c,Math.sin(a)*d,lerp(1.4,2.4,t),Math.cos(a)*d,0,model.height*.5,0);
  }};
}

function shotShip(E,s){
  const scene=baseScene('#d7c4b0',30,170,E.env);scene.add(skyDome('#4c6aa8','#f3c79c',-.03));
  scene.add(new THREE.HemisphereLight('#ffe3c6','#203048',.9));const sl=sun(scene,'#ffd8a8',2.6,[-30,18,-10]);
  const S=180,seg=E.low?60:90;const og=new THREE.PlaneGeometry(S,S,seg,seg);og.rotateX(-Math.PI/2);
  const base=og.attributes.position.array.slice();const ocean=new THREE.Mesh(og,new THREE.MeshStandardMaterial({color:'#1d4b78',roughness:.25,metalness:.15,flatShading:true}));ocean.receiveShadow=true;scene.add(ocean);
  const wave=(x,z,T)=>Math.sin(x*.18+T*1.1)*.35+Math.sin(z*.23+T*.8+x*.05)*.28+Math.sin((x+z)*.5+T*2)*.08;
  // ship
  const ship=new THREE.Group();
  const sh=new THREE.Shape();sh.moveTo(-9,0);sh.lineTo(7,0);sh.quadraticCurveTo(10.5,.2,11,2.4);sh.lineTo(-9.4,2.4);sh.lineTo(-9,0);
  const hull=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:3.4,bevelEnabled:false}),[new THREE.MeshStandardMaterial({color:'#20232a',roughness:.6}),new THREE.MeshStandardMaterial({color:'#b3261e',roughness:.6})]);
  hull.position.set(0,-1.1,-1.7);ship.add(hull);
  const stripe=new THREE.Mesh(new THREE.BoxGeometry(19.6,.5,3.44),new THREE.MeshStandardMaterial({color:'#b3261e'}));stripe.position.set(.4,-.9,0);ship.add(stripe);
  const bridge=new THREE.Mesh(new THREE.BoxGeometry(1.8,3.2,3.2),new THREE.MeshStandardMaterial({color:'#f1f1ee',roughness:.5}));bridge.position.set(-7.6,2.9,0);ship.add(bridge);
  const pal=['#2440f0','#b3261e','#c27c0e','#1f6f5c','#d9d9d9','#6b3fa0','#e0703a','#30343c'];const r=rng(81);
  const box=new THREE.BoxGeometry(1.5,.62,.66);const nC=12*4*5;const cont=new THREE.InstancedMesh(box,new THREE.MeshStandardMaterial({roughness:.7}),nC);let k=0;const m4=new THREE.Matrix4();
  for(let x=0;x<12;x++)for(let y=0;y<4;y++)for(let z=0;z<5;z++){if(y===3&&r()<.35)continue;m4.makeTranslation(-5.6+x*1.55,1.62+y*.64,-1.36+z*.68);cont.setMatrixAt(k,m4);cont.setColorAt(k,col(pal[(r()*pal.length)|0]));k++;}
  cont.count=k;ship.add(cont);ship.traverse(o=>{o.castShadow=true;});scene.add(ship);
  sl.target=ship;
  const c=cam(38);
  return {scene,camera:c,update(t,T){
    const p=og.attributes.position.array;for(let i=0;i<p.length;i+=3){p[i+1]=wave(base[i],base[i+2],T);}og.attributes.position.needsUpdate=true;og.computeVertexNormals();
    const sx=lerp(-10,12,t);ship.position.set(sx,wave(sx,0,T)*.6+.2,0);ship.rotation.z=Math.sin(T*.9)*.025;ship.rotation.x=Math.sin(T*.7)*.03;
    ocean.position.x=0;
    const e=eio(t);look(c,sx+lerp(-22,10,e),lerp(3,8,e),lerp(18,16,e),sx,1.5,0);
  }};
}

function shotAssemble(E,story){
  const scene=baseScene('#e9ecf3',10,40,E.env);
  scene.add(new THREE.HemisphereLight('#ffffff','#b9c0d0',1));const sl=sun(scene,'#ffffff',2.4,[4,9,5]);
  const model=buildModel(story.parts);scene.add(model.group);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.18}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.4,1.43,96),new THREE.MeshBasicMaterial({color:'#2440f0',transparent:true}));ring.rotation.x=-Math.PI/2;ring.position.y=.003;scene.add(ring);
  const n=model.items.length;const c=cam(36);
  return {scene,camera:c,dur:Math.min(8,5+n*.25),update(t){
    model.items.forEach((it,i)=>{const t0=.05+i/n*.5;const k=eback(clamp((t-t0)/.3));const amt=(1-k)*1.6;
      const d=it.ldir,inv=1/model.k;const up=it.upL;it.mesh.position.set(it.home.x+(d.x*amt+up.x*(1-k)*.6)*inv,it.home.y+(d.y*amt+up.y*(1-k)*.6)*inv,it.home.z+(d.z*amt+up.z*(1-k)*.6)*inv);
      it.mesh.rotation.set(it.homeRot.x+(1-k)*1.2,it.homeRot.y+(1-k)*2,it.homeRot.z);});
    ring.scale.setScalar(1+sstep(.75,1,t)*.5);ring.material.opacity=1-sstep(.75,1,t);
    model.group.rotation.y=t*1.4-.6;
    const a=lerp(-.4,.5,eio(t)),d=lerp(6,4.6,eio(t));look(c,Math.sin(a)*d,lerp(2.6,1.7,t),Math.cos(a)*d,0,model.height*.48,0);
  }};
}
function shotEnd(E,story){
  const scene=baseScene('#2440f0',10,40,E.env);
  scene.add(new THREE.HemisphereLight('#ffffff','#1a2fb8',1.1));sun(scene,'#ffffff',2.6,[4,9,6]);
  const model=buildModel(story.parts);scene.add(model.group);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.28}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const c=cam(34);
  return {scene,camera:c,dur:6,update(t){model.group.rotation.y=t*2;look(c,1.2,1.7,5.6,-1.5,model.height*.5,0);}};
}

// =============== engine ===============
function createFilm(view,{low=false}={}){
  const W=low?960:1280,H=low?540:720;
  const gl=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  gl.setPixelRatio(1);gl.setSize(W,H,false);gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;
  gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.05;gl.localClippingEnabled=true;
  const pm=new THREE.PMREMGenerator(gl);const env=pm.fromScene(new RoomEnvironment(),.04).texture;
  view.width=W;view.height=H;const ctx=view.getContext('2d');
  const E={gl,env,low};
  let shots=[],T=0,dur=0,playing=false,last=0,story=null,onTime=()=>{},onEnd=()=>{},stats=null;
  function disposeScene(s){s.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());}});}
  function load(st,photo){
    shots.forEach(s=>disposeScene(s.scene));shots=[];story=st;stats=storyStats(st);
    const S=st.stages;const add=(sh,meta)=>{sh.dur=sh.dur||meta.dur||5;Object.assign(sh,meta);shots.push(sh);};
    add(shotOpen(E,st,photo),{kind:'open',title:st.object.name,tag:st.object.kind,detail:st.object.summary});
    add(shotRewind(E,st),{kind:'rewind',title:'Rewind',tag:st.parts.length+' parts',detail:'Take it apart and follow every piece back to where it started.'});
    add(shotGlobe(E,st,stats),{kind:'globe',n:stats.edges.length,title:'The trail',tag:stats.km.toLocaleString()+' km',detail:'Traced backwards from you to '+stats.raws+' raw material'+(stats.raws===1?'':'s')+'.'});
    const ext=S.filter(s=>s.kind==='extract').slice(0,4),ref=S.filter(s=>s.kind==='refine').slice(0,4);
    const ordered=S.filter(s=>(s.kind==='extract'&&ext.includes(s))||(s.kind==='refine'&&ref.includes(s))||s.kind==='make'||s.kind==='ship');
    let makes=0,ships=0;
    for(const s of ordered){const m=MATS[s.material]||MATS.other;let sh=null;
      if(s.kind==='extract'){sh={forest:shotForest,mine:shotMine,quarry:shotQuarry,oil:shotOil,farm:shotFarm}[m.cls](E,s,m);}
      else if(s.kind==='refine'){sh={smelt:shotSmelt,mill:shotMill,kiln:shotKiln,polymer:shotPolymer,spin:shotSpin}[m.proc](E,s,m,st);}
      else if(s.kind==='make'){if(makes++>=2)continue;sh=shotMake(E,st,s);}
      else if(s.kind==='ship'){if(s.mode!=='sea'||ships++)continue;sh=shotShip(E,s);}
      add(sh,{kind:s.kind,env:s.kind==='extract'?m.cls:s.kind==='refine'?m.proc:null,stage:s,title:s.title,place:s.place,prov:s.prov,detail:s.detail,stat:s.stat,dur:s.kind==='make'?6:5.2});}
    const asm=S.find(s=>s.kind==='assemble');
    add(shotAssemble(E,st),{kind:'assemble',n:st.parts.length,stage:asm,title:asm?asm.title:'Put together',place:asm?asm.place:'',prov:asm?asm.prov:null,detail:asm?asm.detail:'Every piece comes home.'});
    const use=S[S.length-1];
    add(shotEnd(E,st),{kind:'end',stage:use,title:st.object.name,place:use.place,detail:use.detail,stat:use.stat});
    shots.forEach(s=>{s.base=s.dur;});retime(null);T=0;
    // compile everything once so playback doesn't stutter
    shots.forEach(s=>{try{s.update(0,0);gl.compile(s.scene,s.camera);}catch(e){console.warn(e);}});
    draw();return chapters();
  }
  function retime(fn){let acc=0;shots.forEach((s,i)=>{s.dur=fn?Math.max(s.base,fn(s,i)):s.base;s.t0=acc;acc+=s.dur;});dur=acc;}
  function chapters(){return shots.map((s,i)=>({i,t0:s.t0,dur:s.dur,kind:s.kind,env:s.env||null,n:s.n||0,title:s.title,place:s.place||'',prov:s.prov||null,detail:s.detail||'',stat:s.stat||''}));}
  const KLABEL={open:'Scan',rewind:'Rewind',globe:'Trail',extract:'Raw material',refine:'Processing',make:'Making',ship:'Shipping',assemble:'Assembly',end:'Today'};
  function shotAt(t){let i=shots.length-1;for(let k=0;k<shots.length;k++){if(t<shots[k].t0+shots[k].dur){i=k;break;}}return i;}
  const v3=new THREE.Vector3();
  function pill(x,y,text,bg,fg,rot=0,size=22){
    ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.font=`500 ${size}px "Instrument Sans", sans-serif`;
    const w=ctx.measureText(text).width+size*1.3,h=size*1.75;ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(0,-h/2,w,h,h/2);ctx.fill();
    ctx.fillStyle=fg;ctx.textBaseline='middle';ctx.fillText(text,size*.65,1);ctx.restore();return w;
  }
  function wrap(text,maxW){const words=String(text).split(/\s+/);const lines=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=w;}else cur=t;}if(cur)lines.push(cur);return lines;}
  function overlay(i,lt,sh){
    const lb=H*.075;ctx.fillStyle='#000';ctx.fillRect(0,0,W,lb);ctx.fillRect(0,H-lb,W,lb);
    const S=W/1280;const inA=sstep(0,.12,lt),outA=1-sstep(.9,1,lt);const a=Math.min(inA,outA);
    // top bar: chapter + kind
    ctx.font=`600 ${16*S}px "Instrument Sans", sans-serif`;ctx.fillStyle='rgba(255,255,255,.75)';ctx.textBaseline='middle';
    ctx.fillText(String(i+1).padStart(2,'0')+' / '+String(shots.length).padStart(2,'0'),28*S,lb/2);
    ctx.textAlign='right';ctx.fillText('BACKSTORY',W-28*S,lb/2);ctx.textAlign='left';
    if(sh.kind==='end'){endCard(lt);return;}
    ctx.globalAlpha=a;
    const bx=44*S;let by=lb+56*S;
    pill(bx,by,KLABEL[sh.kind]||'',sh.kind==='rewind'?'#ffffff':'#2440f0',sh.kind==='rewind'?'#000':'#fff',0,17*S);
    // big title
    const rise=(1-eout(sstep(0,.18,lt)))*40*S;
    ctx.font=`900 ${86*S}px "Big Shoulders Display", sans-serif`;ctx.fillStyle='#fff';ctx.textBaseline='alphabetic';
    const lines=wrap(String(sh.title).toUpperCase(),W*.58);let ty=by+100*S+rise;
    ctx.save();ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=24*S;
    lines.slice(0,2).forEach((l,k)=>{ctx.fillText(l,bx-4*S,ty+k*80*S);});ctx.restore();
    ty+=(Math.min(2,lines.length)-1)*80*S;
    let px=bx;const py=ty+46*S;
    if(sh.place){px+=pill(px,py,sh.place,'#000','#fff',-.04,19*S)+10*S;}
    if(sh.prov&&PROV[sh.prov]){pill(px,py+4*S,PROV[sh.prov].label,'#fff',PROV[sh.prov].c,.05,17*S);}
    if(sh.tag&&!sh.place){pill(px,py,sh.tag,'#000','#fff',-.04,19*S);}
    // detail bottom-left
    if(sh.detail){ctx.font=`500 ${21*S}px "Instrument Sans", sans-serif`;const dl=wrap(sh.detail,W*.46);const dy=H-lb-30*S-(dl.length-1)*28*S;
      ctx.fillStyle='rgba(0,0,0,.42)';ctx.beginPath();ctx.roundRect(bx-18*S,dy-34*S,W*.46+36*S,dl.length*28*S+30*S,14*S);ctx.fill();
      ctx.fillStyle='#fff';dl.forEach((l,k)=>ctx.fillText(l,bx,dy+k*28*S));}
    if(sh.stat){ctx.font=`900 ${44*S}px "Big Shoulders Display", sans-serif`;ctx.textAlign='right';ctx.fillStyle='#fff';ctx.save();ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=18*S;
      ctx.fillText(String(sh.stat).toUpperCase(),W-44*S,H-lb-34*S);ctx.restore();ctx.textAlign='left';}
    ctx.globalAlpha=1;
    // 3D labels
    if(sh.labels){const L=sh.labels(lt);ctx.textBaseline='middle';
      for(const l of L){v3.copy(l.p);if(sh.kind==='globe')v3.applyMatrix4(sh.scene.children[0].matrixWorld);v3.project(sh.camera);if(v3.z>1)continue;
        const x=(v3.x*.5+.5)*W,y=(-v3.y*.5+.5)*H;ctx.globalAlpha=clamp(l.a);
        const ox=x+(l.dot?14:40)*S,oy=y-(l.dot?14:30)*S;
        ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=1.5*S;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(ox,oy);ctx.stroke();
        ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,3.5*S,0,TAU);ctx.fill();
        const w=pill(ox,oy,l.text,'rgba(255,255,255,.95)','#000',0,15*S);
        if(l.sub)pill(ox+w+6*S,oy,l.sub,'#2440f0','#fff',0,13*S);}
      ctx.globalAlpha=1;}
  }
  function endCard(lt){
    const S=W/1280;const a=sstep(0,.15,lt);ctx.globalAlpha=a;const bx=56*S;
    ctx.font=`900 ${112*S}px "Big Shoulders Display", sans-serif`;ctx.fillStyle='#fff';ctx.textBaseline='alphabetic';
    const lines=wrap(story.object.name.toUpperCase(),W*.42);lines.slice(0,3).forEach((l,k)=>ctx.fillText(l,bx,H*.3+k*100*S));
    const base=H*.3+Math.min(3,lines.length)*100*S;
    const items=[[stats.km.toLocaleString(),'km travelled'],[String(stats.places),'places'],[String(stats.raws),'raw materials']];
    items.forEach(([n,l],k)=>{const y=base+k*70*S;const rise=(1-eout(sstep(.1+k*.08,.4+k*.08,lt)))*30*S;ctx.globalAlpha=a*sstep(.1+k*.08,.3+k*.08,lt);
      ctx.font=`900 ${56*S}px "Big Shoulders Display", sans-serif`;ctx.fillText(n,bx,y+rise);const w=ctx.measureText(n).width;
      ctx.font=`500 ${20*S}px "Instrument Sans", sans-serif`;ctx.fillText(l,bx+w+14*S,y+rise-6*S);});
    ctx.globalAlpha=a*sstep(.5,.7,lt);pill(bx,H-H*.075-46*S,'Traced from a photo by Backstory','#000','#fff',-.03,17*S);
    ctx.globalAlpha=1;
  }
  function wipe(t){ // slanted band covering cuts
    for(const s of shots){if(!s.t0)continue;const d=t-s.t0;if(Math.abs(d)<.42){const k=(d+.42)/.84;const x=lerp(-W*.7,W*1.3,eio(k));
      ctx.fillStyle='#2440f0';ctx.beginPath();ctx.moveTo(x-W*.45,0);ctx.lineTo(x+W*.25,0);ctx.lineTo(x+W*.05,H);ctx.lineTo(x-W*.65,H);ctx.fill();
      ctx.fillStyle='#fff';ctx.save();ctx.translate(x-W*.2,H/2);ctx.rotate(-.27);ctx.font=`900 ${60*W/1280}px "Big Shoulders Display", sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText((s.kind==='globe'?'BACKWARDS':s.kind==='end'?'TODAY':(KLABEL[s.kind]||'').toUpperCase()),0,0);ctx.restore();}}
  }
  function draw(){
    if(!shots.length)return;const i=shotAt(T);const sh=shots[i];const lt=clamp((T-sh.t0)/sh.dur);
    sh.update(lt,T-sh.t0);gl.render(sh.scene,sh.camera);
    ctx.drawImage(gl.domElement,0,0,W,H);
    // vignette + grain
    const vg=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.95);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.38)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
    ctx.globalAlpha=.07;const gc=grainCanvas();const ox=-(Math.random()*256)|0,oy=-(Math.random()*256)|0;
    for(let x=ox;x<W;x+=256)for(let y=oy;y<H;y+=256)ctx.drawImage(gc,x,y);ctx.globalAlpha=1;
    overlay(i,lt,sh);wipe(T);
    onTime(T,dur,i);
  }
  function frame(now){if(!playing)return;const dt=Math.min(.1,(now-last)/1000);last=now;T+=dt;if(T>=dur){T=dur-.001;playing=false;draw();onEnd();return;}draw();requestAnimationFrame(frame);}
  return {
    load,chapters,retime(fn){const f=dur?T/dur:0;const k=shotAt(T),lt=shots[k]?(T-shots[k].t0)/shots[k].dur:0;retime(fn);T=shots[k]?shots[k].t0+lt*shots[k].dur:f*dur;draw();return chapters();},get duration(){return dur;},get time(){return T;},get playing(){return playing;},get stats(){return stats;},
    play(){if(!shots.length||playing)return;if(T>=dur-.01)T=0;playing=true;last=performance.now();requestAnimationFrame(frame);},
    pause(){playing=false;},seek(t){T=clamp(t,0,Math.max(0,dur-.001));draw();},
    set onTime(f){onTime=f;},set onEnd(f){onEnd=f;},canvas:view,W,H,
    snapshot(t){const keep=T;T=t;draw();const c=document.createElement('canvas');c.width=320;c.height=180;c.getContext('2d').drawImage(view,0,0,320,180);T=keep;draw();return c.toDataURL('image/jpeg',.72);}
  };
}

// ---------- hero globe ----------
function createHero(canvas,origins,home){
  const gl=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});gl.setPixelRatio(Math.min(2,devicePixelRatio));
  const scene=new THREE.Scene();const globe=makeGlobe({dot:'#2440f0',dotSize:.017,step:1.2});scene.add(globe);
  const back=new THREE.Mesh(new THREE.SphereGeometry(.99,64,48),new THREE.MeshBasicMaterial({color:'#dfe4f2'}));globe.add(back);
  const arcs=origins.map((o,i)=>{const m=arcMesh(arcCurve(o,home),'#000000',.0022);globe.add(m);return m;});
  origins.forEach(o=>{const v=ll2v(o.lat,o.lon,1.004);const d=new THREE.Mesh(new THREE.CircleGeometry(.016,20),new THREE.MeshBasicMaterial({color:'#000'}));d.position.copy(v);d.lookAt(v.clone().multiplyScalar(2));globe.add(d);});
  const hv=ll2v(home.lat,home.lon,1.006);const hm=new THREE.Mesh(new THREE.CircleGeometry(.03,24),new THREE.MeshBasicMaterial({color:'#2440f0'}));hm.position.copy(hv);hm.lookAt(hv.clone().multiplyScalar(2));globe.add(hm);
  const c=new THREE.PerspectiveCamera(30,1,.1,20);c.position.set(0,.2,4.2);c.lookAt(0,0,0);
  let mx=0,my=0,tx=0,ty=0,run=false,t0=performance.now();
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){const r=canvas.getBoundingClientRect();gl.setSize(r.width,r.height,false);c.aspect=r.width/Math.max(1,r.height);c.updateProjectionMatrix();}
  function draw(now){const T=(now-t0)/1000;mx+=(tx-mx)*.05;my+=(ty-my)*.05;
    globe.rotation.y=(rm?0:T*.07)+mx*.5+.9;globe.rotation.x=.35+my*.25;
    arcs.forEach((m,i)=>{const ph=rm?1:((T*.22+i/arcs.length)%1.25);setArc(m,ph>1?1:ph);m.material.opacity=ph>1?1-(ph-1)*4:1;});
    gl.render(scene,c);}
  function loop(now){if(!run)return;draw(now);requestAnimationFrame(loop);}
  size();addEventListener('resize',size);
  addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;});
  new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!run){run=true;requestAnimationFrame(loop);}else if(!v)run=false;}).observe(canvas);
  draw(performance.now());
}
