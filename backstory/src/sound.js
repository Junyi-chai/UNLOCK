// ================= soundtrack: generated live, follows film time =================
function createSound(){
  let ctx=null,master,comp,musicBus,sfxBus,arpBus,dest,noiseW,noiseB,pad=null;
  let on=true;try{on=localStorage.getItem('backstory-sound')!=='off';}catch(e){}
  let lastT=-1,lastShot=-1,amb=null,ambKey='',nextStep=0,duckG=null;
  const BPM=92,SPB=60/BPM,STEP=SPB/4;
  const CH=[{p:[50,57,65],b:38},{p:[46,53,62],b:34},{p:[53,57,64],b:41},{p:[48,55,64],b:36}];
  const INT={open:.3,rewind:.5,globe:.62,extract:.55,refine:.78,make:.85,ship:.6,assemble:.95,end:.4};
  const hz=m=>440*Math.pow(2,(m-69)/12);
  const h=k=>{const s=Math.sin(k*91.7+13.1)*43758.5;return s-Math.floor(s);};
  function buf(kind){const n=ctx.sampleRate*2,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);let last=0;
    for(let i=0;i<n;i++){const w=Math.random()*2-1;if(kind==='brown'){last=(last+.02*w)/1.02;d[i]=last*3.5;}else d[i]=w;}return b;}
  function init(){
    if(ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
    ctx=new AC();comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=3;comp.attack.value=.01;comp.release.value=.25;
    master=ctx.createGain();master.gain.value=on?.9:0;
    duckG=ctx.createGain();duckG.gain.value=1;
    musicBus=ctx.createGain();musicBus.gain.value=.5;sfxBus=ctx.createGain();sfxBus.gain.value=.85;
    musicBus.connect(duckG);duckG.connect(comp);sfxBus.connect(comp);comp.connect(master);master.connect(ctx.destination);
    dest=ctx.createMediaStreamDestination();master.connect(dest);
    arpBus=ctx.createGain();arpBus.gain.value=.5;arpBus.connect(musicBus);
    const dl=ctx.createDelay(1);dl.delayTime.value=SPB*.75;const fb=ctx.createGain();fb.gain.value=.33;const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;
    arpBus.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(musicBus);
    noiseW=buf('white');noiseB=buf('brown');
    // pad: 3 notes x 2 detuned saws -> lowpass
    const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=500;f.Q.value=.7;const g=ctx.createGain();g.gain.value=0;f.connect(g);g.connect(musicBus);
    const oscs=[];for(let i=0;i<6;i++){const o=ctx.createOscillator();o.type='sawtooth';o.detune.value=(i%2?-7:7);const og=ctx.createGain();og.gain.value=.05;o.connect(og);og.connect(f);o.frequency.value=hz(CH[0].p[i>>1]);o.start();oscs.push(o);}
    pad={f,g,oscs};
    return true;
  }
  const now=()=>ctx.currentTime;
  function env(node,t,a,peak,d){node.gain.setValueAtTime(0,t);node.gain.linearRampToValueAtTime(peak,t+a);node.gain.exponentialRampToValueAtTime(.0001,t+a+d);}
  function tone(type,f0,f1,t,a,d,vol,bus=sfxBus,filt){const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+a+d);
    const g=ctx.createGain();env(g,t,a,vol,d);if(filt){const fl=ctx.createBiquadFilter();fl.type=filt[0];fl.frequency.value=filt[1];fl.Q.value=filt[2]||1;o.connect(fl);fl.connect(g);}else o.connect(g);g.connect(bus);o.start(t);o.stop(t+a+d+.05);}
  function noise(t,a,d,vol,type,f0,f1,q=1,brown=false,bus=sfxBus){const s=ctx.createBufferSource();s.buffer=brown?noiseB:noiseW;const fl=ctx.createBiquadFilter();fl.type=type;fl.Q.value=q;
    fl.frequency.setValueAtTime(f0,t);if(f1&&f1!==f0)fl.frequency.exponentialRampToValueAtTime(f1,t+a+d);const g=ctx.createGain();env(g,t,a,vol,d);s.connect(fl);fl.connect(g);g.connect(bus);s.start(t,Math.random());s.stop(t+a+d+.05);}
  // ---------- music step ----------
  function step(k,t,I,envKey){
    const p=k%16,c=CH[Math.floor(k/32)%4];
    if(k%32===0)pad.oscs.forEach((o,i)=>o.frequency.setTargetAtTime(hz(c.p[i>>1]),t,.25));
    if(p%2===0&&I>.25)tone('triangle',hz(c.b),hz(c.b),t,.005,.22,.16*(.6+I*.6),musicBus,['lowpass',600]);
    if((p===0||p===8)&&I>.45||(p%4===0&&I>.8)){tone('sine',130,42,t,.003,.28,.55*I,musicBus);}
    if(p%4===2&&I>.6)noise(t,.002,.05,.06,'highpass',7000,7000,.7,false,musicBus);
    if(I>.85&&p%2===1)noise(t,.002,.03,.025,'highpass',9000,9000,.7,false,musicBus);
    if(I>.55){const ns=[...c.p.map(n=>n+12),c.p[0]+24];const n=ns[(k*3+(k>>3))%ns.length];tone('triangle',hz(n),hz(n),t,.004,.16,.07*(I-.4),arpBus);}
    // ambience details
    if((envKey==='forest'||envKey==='farm')&&h(k)<.06){const f=2200+h(k+1)*1800;tone('sine',f,f*1.35,t,.01,.09,.05);tone('sine',f*1.1,f*.9,t+.11,.01,.08,.04);}
    if(envKey==='smelt'&&h(k)<.45)noise(t+h(k+3)*STEP,.001,.02+h(k+2)*.03,.09*h(k+4),'bandpass',2500+h(k+5)*3000,null,2);
    if(envKey==='polymer'&&h(k)<.5)noise(t,.001,.015,.05,'bandpass',4500,null,3);
  }
  // ---------- ambiences ----------
  function lfo(rate,depth,param){const o=ctx.createOscillator();o.frequency.value=rate;const g=ctx.createGain();g.gain.value=depth;o.connect(g);g.connect(param);o.start();return o;}
  function loopNoise(brown,type,f,q,vol,out){const s=ctx.createBufferSource();s.buffer=brown?noiseB:noiseW;s.loop=true;const fl=ctx.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=ctx.createGain();g.gain.value=vol;s.connect(fl);fl.connect(g);g.connect(out);s.start(0,Math.random()*1.5);return {s,fl,g};}
  function loopOsc(type,f,vol,out,filt){const o=ctx.createOscillator();o.type=type;o.frequency.value=f;const g=ctx.createGain();g.gain.value=vol;if(filt){const fl=ctx.createBiquadFilter();fl.type=filt[0];fl.frequency.value=filt[1];fl.Q.value=filt[2]||1;o.connect(fl);fl.connect(g);}else o.connect(g);g.connect(out);o.start();return {o,g};}
  function makeAmb(key){
    const out=ctx.createGain();out.gain.value=0;out.connect(sfxBus);const src=[];const add=x=>{src.push(x.s||x.o);return x;};
    switch(key){
      case 'open':add(loopNoise(false,'highpass',6000,.5,.03,out));{const x=add(loopOsc('sine',1320,.012,out));src.push(lfo(5,.01,x.g.gain));}break;
      case 'globe':{const x=add(loopNoise(false,'bandpass',1100,.8,.05,out));src.push(lfo(.15,500,x.fl.frequency));}break;
      case 'forest':case 'farm':case 'oil':{const x=add(loopNoise(true,'lowpass',key==='oil'?380:520,.6,.32,out));src.push(lfo(.12,260,x.fl.frequency));}break;
      case 'mine':case 'quarry':add(loopNoise(true,'lowpass',170,.7,.55,out));add(loopOsc('sawtooth',47,.06,out,['lowpass',220]));add(loopOsc('sawtooth',47.6,.05,out,['lowpass',220]));break;
      case 'smelt':case 'kiln':add(loopNoise(true,'bandpass',key==='kiln'?180:240,.5,.7,out));add(loopNoise(false,'highpass',5000,.5,.018,out));break;
      case 'mill':add(loopOsc('sawtooth',1150,.035,out,['bandpass',1200,5]));add(loopOsc('sawtooth',1156,.03,out,['bandpass',1200,5]));add(loopOsc('square',60,.04,out,['lowpass',200]));add(loopNoise(false,'bandpass',3200,1,.06,out));break;
      case 'polymer':add(loopOsc('square',98,.05,out,['lowpass',420]));{const x=add(loopOsc('sawtooth',196,.02,out,['lowpass',800]));src.push(lfo(3,.01,x.g.gain));}break;
      case 'spin':{const x=add(loopNoise(false,'bandpass',2600,2,.05,out));src.push(lfo(11,.03,x.g.gain));add(loopOsc('sawtooth',220,.025,out,['bandpass',660,3]));}break;
      case 'make':{const a=add(loopOsc('sine',660,.02,out));src.push(lfo(6,.015,a.g.gain));add(loopOsc('sine',990,.012,out));add(loopNoise(false,'bandpass',800,3,.03,out));}break;
      case 'ship':{const x=add(loopNoise(true,'lowpass',650,.5,.35,out));src.push(lfo(.11,.25,x.g.gain));add(loopNoise(false,'highpass',3500,.5,.015,out));}break;
      default:break;
    }
    out.gain.setTargetAtTime(1,now(),.25);
    return {stop(){out.gain.setTargetAtTime(0,now(),.2);const t=now()+1.2;src.forEach(s=>{try{s.stop(t);}catch(e){}});setTimeout(()=>out.disconnect(),1500);}};
  }
  // ---------- one-off events when film time crosses a moment ----------
  function cross(a,b,x){return a<x&&b>=x;}
  function events(ch,a,b){
    const t=now(),k=ch.kind,e=ch.env;
    if(k==='open'&&cross(a,b,.001)){tone('sine',900,2600,t,.01,.9,.05);}
    if(k==='open'&&cross(a,b,.3))noise(t,.6,1.2,.08,'bandpass',800,6000,1.5);
    if(k==='rewind'&&cross(a,b,.06)){tone('sawtooth',520,70,t,.02,1.1,.08,sfxBus,['lowpass',1800]);noise(t,.05,1.1,.12,'bandpass',4000,300,1.2);}
    if(k==='globe'){const n=ch.n||1;for(let i=0;i<n;i++){const x=.08+i/n*.62;if(cross(a,b,x)){const f=hz(81-(i%5)*2);tone('sine',f,f,t,.005,.5,.06);tone('sine',f*2,f*2,t,.005,.25,.02);}}}
    if(e==='forest'&&cross(a,b,.33)){tone('sawtooth',95,55,t,.3,1.4,.08,sfxBus,['bandpass',300,3]);noise(t,.2,1.3,.08,'bandpass',600,250,4);}
    if(e==='forest'&&cross(a,b,.71)){tone('sine',80,30,t,.005,.9,.6);noise(t,.005,.9,.35,'lowpass',500,120,.7,true);}
    if(e==='smelt'&&cross(a,b,.22))noise(t,.3,2.5,.12,'bandpass',900,500,1.2);
    if(k==='ship'&&cross(a,b,.06)){tone('sawtooth',73,73,t,.25,2.2,.06,sfxBus,['lowpass',500]);tone('sawtooth',110,110,t,.25,2.2,.045,sfxBus,['lowpass',600]);}
    if(k==='assemble'){const n=ch.n||1;for(let i=0;i<n;i++){const x=.05+i/n*.5+.27;if(cross(a,b,x)){tone('sine',200,90,t,.002,.18,.35);noise(t,.001,.05,.12,'bandpass',2500,null,2);}}}
    if(k==='end'&&cross(a,b,.001)){tone('sine',hz(38),hz(38),t,.01,3,.35);CH[0].p.forEach(m=>tone('triangle',hz(m+12),hz(m+12),t,.02,2.6,.05,musicBus));}
    if(k==='end')[.1,.18,.26].forEach(x=>{if(cross(a,b,x))tone('sine',1760,1760,t,.002,.12,.04);});
  }
  return {
    get stream(){return dest?dest.stream:null;},get on(){return on;},
    resume(){if(!init())return;if(ctx.state!=='running')ctx.resume();},
    setOn(v){on=v;try{localStorage.setItem('backstory-sound',v?'on':'off');}catch(e){}if(ctx)master.gain.setTargetAtTime(v?.9:0,now(),.08);},
    duck(v){if(ctx)duckG.gain.setTargetAtTime(v?.35:1,now(),.2);},
    stop(){if(!ctx)return;if(amb){amb.stop();amb=null;ambKey='';}pad.g.gain.setTargetAtTime(0,now(),.15);lastT=-1;lastShot=-1;},
    // called on every drawn frame
    update(T,playing,i,chs){
      if(!ctx||!chs.length)return;
      if(!playing){if(lastT>=0)this.stop();return;}
      const ch=chs[i];const key=ch.env||ch.kind;const I=INT[ch.kind]||.5;
      const jump=lastT<0||T<lastT||T-lastT>.5;
      if(jump){nextStep=Math.ceil(T/STEP);lastShot=-1;}
      if(i!==lastShot||key!==ambKey){if(amb)amb.stop();amb=makeAmb(key);ambKey=key;}
      pad.g.gain.setTargetAtTime(.9,now(),.4);
      pad.f.frequency.setTargetAtTime(260+I*1700,now(),.6);
      // whoosh before each cut
      if(!jump)for(const c of chs){if(c.t0>0&&cross(lastT,T,c.t0-.42))noise(now(),.3,.55,.18,'bandpass',300,3200,1.4);}
      {const b=(T-ch.t0)/ch.dur;if(!jump)events(ch,(lastT-ch.t0)/ch.dur,b);else if(T-ch.t0<.15)events(ch,-1e-6,b);}
      while(nextStep*STEP<T+.12){const st=nextStep*STEP;const at=now()+Math.max(0,st-T);step(nextStep,at,I,key);nextStep++;}
      lastT=T;lastShot=i;
    }
  };
}
