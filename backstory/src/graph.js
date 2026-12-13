// supply-chain helpers shared by the page and the film engine
export function gcDist(a,b){const R=6371,la1=a.lat*Math.PI/180,la2=b.lat*Math.PI/180,dl=(b.lon-a.lon)*Math.PI/180,dp=la2-la1;
  const h=Math.sin(dp/2)**2+Math.cos(la1)*Math.cos(la2)*Math.sin(dl/2)**2;return 2*R*Math.asin(Math.min(1,Math.sqrt(h)));}
// ---------- supply-chain graph ----------
export function chainEdges(stages){
  const edges=[];const heads={};
  stages.forEach((s,i)=>{
    if(s.kind==='extract'){heads[s.material+'#'+i]=i;return;}
    if(s.kind==='refine'){let key=null;for(const k in heads){if(k.split('#')[0]===s.material&&(key===null||heads[k]>heads[key]))key=k;}
      if(key===null)for(const k in heads){if(key===null||heads[k]>heads[key])key=k;}
      if(key!==null){edges.push([heads[key],i]);heads[key]=i;}else if(i>0)edges.push([i-1,i]);return;}
    const keys=Object.keys(heads);if(keys.length){for(const k of keys){if(heads[k]!==i)edges.push([heads[k],i]);delete heads[k];}}else if(i>0)edges.push([i-1,i]);
    heads['main#'+i]=i;});
  return edges.filter(([a,b])=>a!==b);
}
export function storyStats(story){
  const st=story.stages;const edges=chainEdges(st);let km=0;for(const [a,b] of edges)km+=gcDist(st[a],st[b]);
  const places=new Set(st.map(s=>s.place.split(',').pop().trim().toLowerCase()));
  return {km:Math.round(km/100)*100,places:places.size,steps:st.length,raws:st.filter(s=>s.kind==='extract').length,edges};
}

