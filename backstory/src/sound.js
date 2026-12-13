// ================= soundtrack v2: generated live, follows film time =================
// Calm score (warm pad, soft piano motif, low pulse in busy scenes), an ambience per scene,
// and one-off effects at the moments each shot declares in its `marks`.
export function createSound(){
  let ctx=null,master,comp,musicBus,sfxBus,keysBus,dest,noiseW,noiseB,pad=null,duckG=null,verbIn=null;
  let on=true;try{on=localStorage.getItem('backstory-sound')!=='off';}catch(e){}
  let lastT=-1,lastShot=-1,amb=null,ambKey='',nextStep=0;
  const BPM=78,SPB=60/BPM,STEP=SPB/4;
  // D major-ish, gentle: Dmaj9, Bm7, Gmaj7, A6sus
  const CH=[{p:[50,57,62,64],b:38},{p:[47,54,57,62],b:35},{p:[43,50,54,59],b:31},{p:[45,52,57,59],b:33}];
  const INT={intro:.2,explode:.4,globe:.45,hop:.5,extract:.45,refine:.6,make:.65,ship:.5,assemble:.7,end:.35};
  const hz=m=>440*Math.pow(2,(m-69)/12);
  const h=k=>{const s=Math.sin(k*91.7+13.1)*43758.5;return s-Math.floor(s);};
  function buf(kind,sec=2){const n=ctx.sampleRate*sec,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);let last=0;
    for(let i=0;i<n;i++){const w=Math.random()*2-1;if(kind==='brown'){last=(last+.02*w)/1.02;d[i]=last*3.5;}else d[i]=w;}return b;}
  function impulse(sec=2.6){const n=ctx.sampleRate*sec,b=ctx.createBuffer(2,n,ctx.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2);}return b;}
  function init(){
    if(ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
    ctx=new AC();comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=2.5;comp.attack.value=.02;comp.release.value=.3;
    master=ctx.createGain();master.gain.value=on?.9:0;duckG=ctx.createGain();
    musicBus=ctx.createGain();musicBus.gain.value=.55;sfxBus=ctx.createGain();sfxBus.gain.value=.8;keysBus=ctx.createGain();keysBus.gain.value=.6;
    const verb=ctx.createConvolver();verb.buffer=impulse();const vg=ctx.createGain();vg.gain.value=.35;verbIn=ctx.createGain();verbIn.connect(verb);verb.connect(vg);vg.connect(comp);
    keysBus.connect(musicBus);keysBus.connect(verbIn);musicBus.connect(duckG);duckG.connect(comp);sfxBus.connect(comp);
    const sfxSend=ctx.createGain();sfxSend.gain.value=.25;sfxBus.connect(sfxSend);sfxSend.connect(verbIn);
    comp.connect(master);master.connect(ctx.destination);dest=ctx.createMediaStreamDestination();master.connect(dest);
    noiseW=buf('white');noiseB=buf('brown');
    const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=600;f.Q.value=.5;const g=ctx.createGain();g.gain.value=0;f.connect(g);g.connect(musicBus);g.connect(verbIn);
    const oscs=[];for(let i=0;i<8;i++){const o=ctx.createOscillator();o.type=i<4?'sawtooth':'triangle';o.detune.value=(i%2?-6:6);const og=ctx.createGain();og.gain.value=i<4?.022:.05;o.connect(og);og.connect(f);o.frequency.value=hz(CH[0].p[i%4]);o.start();oscs.push(o);}
    const sl=ctx.createOscillator();sl.frequency.value=.07;const sg=ctx.createGain();sg.gain.value=220;sl.connect(sg);sg.connect(f.frequency);sl.start();
    pad={f,g,oscs};return true;
  }
  const now=()=>ctx.currentTime;
  function env(node,t,a,peak,d){node.gain.setValueAtTime(0,t);node.gain.linearRampToValueAtTime(peak,t+a);node.gain.exponentialRampToValueAtTime(.0001,t+a+d);}
  function tone(type,f0,f1,t,a,d,vol,bus=sfxBus,filt){const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+a+d);
    const g=ctx.createGain();env(g,t,a,vol,d);if(filt){const fl=ctx.createBiquadFilter();fl.type=filt[0];fl.frequency.value=filt[1];fl.Q.value=filt[2]||1;o.connect(fl);fl.connect(g);}else o.connect(g);g.connect(bus);o.start(t);o.stop(t+a+d+.05);}
  function noise(t,a,d,vol,type,f0,f1,q=1,brown=false,bus=sfxBus){const s=ctx.createBufferSource();s.buffer=brown?noiseB:noiseW;const fl=ctx.createBiquadFilter();fl.type=type;fl.Q.value=q;
    fl.frequency.setValueAtTime(f0,t);if(f1&&f1!==f0)fl.frequency.exponentialRampToValueAtTime(f1,t+a+d);const g=ctx.createGain();env(g,t,a,vol,d);s.connect(fl);fl.connect(g);g.connect(bus);s.start(t,Math.random());s.stop(t+a+d+.05);}
  function key(m,t,vol,len=1.6){const f=hz(m);tone('sine',f,f,t,.004,len,vol,keysBus);tone('triangle',f*2,f*2,t,.002,len*.35,vol*.18,keysBus,['lowpass',2400]);}
  // ---------- music ----------
  function step(k,t,I){
    if(!(k>=0))return;const p=k%16,c=CH[Math.floor(k/32)%4];
    if(k%32===0)pad.oscs.forEach((o,i)=>o.frequency.setTargetAtTime(hz(c.p[i%4]),t,.6));
    if(p===0)tone('sine',hz(c.b),hz(c.b),t,.04,SPB*3.6,.22,musicBus,['lowpass',300]);
    if(I>.55&&(p===0||p===8))tone('sine',110,45,t,.004,.32,.3*I,musicBus);
    if(I>.6&&p%4===2)noise(t,.002,.04,.025,'highpass',8000,8000,.7,false,musicBus);
    // a slow motif: one note every half bar, more notes when busier
    const every=I>.5?2:4;if(p%every===0){const ns=[c.p[1]+12,c.p[2]+12,c.p[3]+12,c.p[2]+24,c.p[0]+24];const n=ns[(k/every*3+(k>>4))%ns.length|0];if(h(k)<.55+I*.4)key(n,t,.06+I*.03,I>.5?1.1:2.2);}
  }
  // ---------- ambiences ----------
  function lfo(rate,depth,param){const o=ctx.createOscillator();o.frequency.value=rate;const g=ctx.createGain();g.gain.value=depth;o.connect(g);g.connect(param);o.start();return o;}
  function loopNoise(brown,type,f,q,vol,out){const s=ctx.createBufferSource();s.buffer=brown?noiseB:noiseW;s.loop=true;const fl=ctx.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=ctx.createGain();g.gain.value=vol;s.connect(fl);fl.connect(g);g.connect(out);s.start(0,Math.random()*1.5);return {s,fl,g};}
  function loopOsc(type,f,vol,out,filt){const o=ctx.createOscillator();o.type=type;o.frequency.value=f;const g=ctx.createGain();g.gain.value=vol;if(filt){const fl=ctx.createBiquadFilter();fl.type=filt[0];fl.frequency.value=filt[1];fl.Q.value=filt[2]||1;o.connect(fl);fl.connect(g);}else o.connect(g);g.connect(out);o.start();return {o,g};}
  function makeAmb(key){
    const out=ctx.createGain();out.gain.value=0;out.connect(sfxBus);const src=[];const add=x=>{src.push(x.s||x.o);return x;};
    switch(key){
      case 'intro':case 'explode':case 'assemble':case 'end':add(loopNoise(true,'lowpass',260,.5,.06,out));break;
      case 'globe':case 'hop':{const x=add(loopNoise(false,'bandpass',900,.7,.035,out));src.push(lfo(.12,400,x.fl.frequency));add(loopOsc('sine',55,.03,out));}break;
      case 'forest':case 'farm':{const x=add(loopNoise(true,'lowpass',600,.6,.28,out));src.push(lfo(.1,300,x.fl.frequency));}break;
      case 'oil':{const x=add(loopNoise(true,'lowpass',380,.6,.3,out));src.push(lfo(.09,200,x.fl.frequency));add(loopOsc('sawtooth',38,.03,out,['lowpass',160]));}break;
      case 'mine':case 'quarry':add(loopNoise(true,'lowpass',200,.7,.42,out));add(loopOsc('sawtooth',47,.045,out,['lowpass',200]));add(loopOsc('sawtooth',47.5,.04,out,['lowpass',200]));break;
      case 'smelt':case 'kiln':add(loopNoise(true,'bandpass',key==='kiln'?170:230,.5,.6,out));{const x=add(loopNoise(false,'highpass',5000,.5,.012,out));src.push(lfo(.4,.006,x.g.gain));}break;
      case 'mill':add(loopOsc('sawtooth',1150,.022,out,['bandpass',1200,6]));add(loopOsc('sawtooth',1157,.02,out,['bandpass',1200,6]));add(loopOsc('square',60,.03,out,['lowpass',180]));add(loopNoise(false,'bandpass',3000,1,.04,out));break;
      case 'polymer':add(loopOsc('square',98,.035,out,['lowpass',380]));{const x=add(loopOsc('sawtooth',196,.015,out,['lowpass',700]));src.push(lfo(3,.008,x.g.gain));}break;
      case 'spin':{const x=add(loopNoise(false,'bandpass',2600,2,.04,out));src.push(lfo(11,.025,x.g.gain));add(loopOsc('sawtooth',220,.018,out,['bandpass',660,3]));}break;
      case 'make':{const a=add(loopOsc('sine',660,.014,out));src.push(lfo(6,.01,a.g.gain));add(loopNoise(false,'bandpass',800,3,.025,out));add(loopOsc('sine',110,.03,out));}break;
      case 'sea':{const x=add(loopNoise(true,'lowpass',600,.5,.32,out));src.push(lfo(.1,.22,x.g.gain));add(loopNoise(false,'highpass',3500,.5,.012,out));}break;
      case 'land':case 'road':{add(loopNoise(true,'lowpass',320,.6,.3,out));add(loopOsc('sawtooth',62,.025,out,['lowpass',200]));const x=add(loopNoise(false,'bandpass',1400,.8,.03,out));src.push(lfo(.3,.015,x.g.gain));}break;
      case 'air':{add(loopNoise(false,'lowpass',900,.4,.12,out));add(loopNoise(true,'lowpass',180,.5,.3,out));add(loopOsc('sawtooth',140,.01,out,['bandpass',420,4]));}break;
      default:break;
    }
    out.gain.setTargetAtTime(1,now(),.3);
    return {stop(){out.gain.setTargetAtTime(0,now(),.25);const t=now()+1.4;src.forEach(s=>{try{s.stop(t);}catch(e){}});setTimeout(()=>out.disconnect(),1700);}};
  }
  // ---------- one-off effects ----------
  const FX={
    scan(t){tone('sine',700,2200,t,.02,1.4,.035);noise(t,.4,1.4,.04,'bandpass',2000,6000,2);},
    swell(t){noise(t,.9,1.4,.07,'bandpass',300,4000,1.2);tone('sine',hz(62),hz(74),t,.6,1.6,.04,keysBus);},
    whoosh(t){noise(t,.25,.6,.12,'bandpass',300,3000,1.3);},
    ping(t,i){const f=hz(81-(i%5)*3);tone('sine',f,f,t,.005,.7,.045,keysBus);tone('sine',f*2,f*2,t,.005,.3,.012,keysBus);},
    arrive(t){tone('sine',hz(74),hz(74),t,.005,.9,.05,keysBus);tone('sine',hz(81),hz(81),t+.09,.005,.9,.04,keysBus);},
    creak(t){tone('sawtooth',95,55,t,.3,1.4,.06,sfxBus,['bandpass',300,3]);noise(t,.2,1.3,.06,'bandpass',600,250,4);},
    thud(t){tone('sine',80,30,t,.005,.9,.5);noise(t,.005,.9,.3,'lowpass',500,120,.7,true);},
    pour(t){noise(t,.3,2.6,.1,'bandpass',900,500,1.2);},
    drip(t){tone('sine',1400,500,t,.002,.12,.05);},
    horn(t){tone('sawtooth',73,73,t,.3,2.2,.05,sfxBus,['lowpass',500]);tone('sawtooth',110,110,t,.3,2.2,.035,sfxBus,['lowpass',600]);},
    servo(t){tone('sawtooth',300,520,t,.05,.35,.018,sfxBus,['bandpass',900,4]);},
    clunk(t){tone('sine',190,85,t,.002,.2,.3);noise(t,.001,.05,.09,'bandpass',2500,null,2);},
    resolve(t){tone('sine',hz(38),hz(38),t,.02,3,.25);[50,57,62,66,69].forEach((m,i)=>key(m+12,t+i*.07,.045,2.8));},
    tick(t){tone('sine',1760,1760,t,.002,.12,.03,keysBus);},
  };
  const cross=(a,b,x)=>a<x&&b>=x;
  function events(ch,a,b){const t=now();(ch.marks||[]).forEach((m,i)=>{if(cross(a,b,m.t)&&FX[m.s])FX[m.s](t,i);});}
  return {
    get stream(){return dest?dest.stream:null;},get on(){return on;},
    resume(){if(!init())return;if(ctx.state!=='running')ctx.resume();},
    setOn(v){on=v;try{localStorage.setItem('backstory-sound',v?'on':'off');}catch(e){}if(ctx)master.gain.setTargetAtTime(v?.9:0,now(),.08);},
    duck(v){if(ctx)duckG.gain.setTargetAtTime(v?.4:1,now(),.25);},
    stop(){if(!ctx)return;if(amb){amb.stop();amb=null;ambKey='';}pad.g.gain.setTargetAtTime(0,now(),.2);lastT=-1;lastShot=-1;},
    update(T,playing,i,chs){
      if(!ctx||!chs.length||!Number.isFinite(T)||!chs[i])return;
      if(!playing){if(lastT>=0)this.stop();return;}
      const ch=chs[i];const key=ch.env||ch.kind;const I=INT[ch.kind]??.45;
      const jump=lastT<0||T<lastT||T-lastT>.5;
      if(jump){nextStep=Math.ceil(T/STEP);lastShot=-1;}
      if(i!==lastShot||key!==ambKey){if(amb)amb.stop();amb=makeAmb(key);ambKey=key;}
      pad.g.gain.setTargetAtTime(.8,now(),.6);pad.f.frequency.setTargetAtTime(420+I*1100,now(),.8);
      const b=(T-ch.t0)/ch.dur;if(!jump)events(ch,(lastT-ch.t0)/ch.dur,b);else if(T-ch.t0<.15)events(ch,-1e-6,b);
      while(nextStep*STEP<T+.12){const st=nextStep*STEP;step(nextStep,now()+Math.max(0,st-T),I);nextStep++;}
      lastT=T;lastShot=i;
    }
  };
}
