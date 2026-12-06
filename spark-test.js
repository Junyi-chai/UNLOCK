/* Smoke test for Spark games: node spark-test.js [subject]
   Plays every game with random input on a fake canvas and fails if any game throws, never scores, or produces a broken score. */
global.window=global;
require('./spark.js');
['math','physics','chem','bio'].forEach(s=>{try{require('./spark-'+s+'.js')}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e}});
const grad={addColorStop(){}};
const ctx=new Proxy({},{get:(t,k)=>k in t?t[k]:k==='measureText'?()=>({width:60}):/Gradient|Pattern/.test(String(k))?()=>grad:()=>{},set:(t,k,v)=>{t[k]=v;return true}});
const only=process.argv[2];let fail=0;const ids=new Set();
for(const g of SPARK.games){
  if(only&&g.subject!==only)continue;
  try{
    for(const f of ['id','subject','title','skill','how'])if(typeof g[f]!=='string'||!g[f])throw new Error('missing '+f);
    if(ids.has(g.id))throw new Error('duplicate id');ids.add(g.id);
    if(!SPARK.SUBJECTS[g.subject])throw new Error('unknown subject '+g.subject);
    let top=0,ended=0;
    for(let trial=0;trial<6;trial++){
      const G=SPARK.makeG(g);
      for(let i=0;i<5000&&!G.done;i++){
        if(Math.random()<.3){G.pointer.x=Math.random()*960;G.pointer.y=56+Math.random()*484}
        G.pointer.down=Math.random()<.5;if(Math.random()<.2)G.tap={x:G.pointer.x,y:G.pointer.y};
        for(const k of ['left','right','up','down','space','1','2','3','4'])G.keys[k]=Math.random()<.15;
        SPARK.step(G,g,1/60,ctx);
        if(!Number.isFinite(G.score)||!Number.isFinite(G.lives))throw new Error('score or lives is not a number');
      }
      top=Math.max(top,G.score);ended+=G.done;
    }
    if(!top)throw new Error('random play never scored: can the player score at all?');
    console.log('ok  ',g.subject.padEnd(8),g.id.padEnd(22),'best random score',top,'| ended',ended+'/6');
  }catch(e){fail++;console.log('FAIL',g.subject,g.id,'\n    ',e.stack.split('\n').slice(0,3).join('\n     '))}
}
console.log(fail?fail+' game(s) failed':'all '+(only||'')+' games passed');process.exit(fail?1:0);
