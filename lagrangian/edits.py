import json,sys
E=[
("""<a class="tab" role="tab" data-v="research" href="#research">Research Lab</a></div>""",
 """<a class="tab" role="tab" data-v="research" href="#research">Research Lab</a><a class="tab" role="tab" data-v="engineering" href="#engineering">Engineering</a></div>"""),
("""    <section class="view" data-v="research" id="v-research" hidden></section>""",
 """    <section class="view" data-v="research" id="v-research" hidden></section>
    <section class="view" data-v="engineering" id="v-engineering" hidden></section>"""),
("""<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">""",
 """<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="eng-lg.css">
<script src="eng-lg.js"></script>"""),
("""const VIEWS=['overview','roadmaps','study','competitions','checklist','chance','research'];""",
 """const VIEWS=['overview','roadmaps','study','competitions','checklist','chance','research','engineering'];"""),
("""chance:'Your chance',research:'Research Lab'};""","""chance:'Your chance',research:'Research Lab',engineering:'Engineering'};"""),
("""const curView=()=>{ const h=location.hash.slice(1); return VIEWS.includes(h)?h:'overview'; };""",
 """const curView=()=>{ const h=location.hash.slice(1).split('/')[0]; return VIEWS.includes(h)?h:'overview'; };"""),
("""if(v==='checklist') renderChecklist(); Ham.views(); }""","""if(v==='checklist') renderChecklist(); if(v==='engineering') window.LgEng?.render(); Ham.views(); }"""),
("""research:['Help me choose a research topic','How do I check my result is not an artefact?']};""",
 """research:['Help me choose a research topic','How do I check my result is not an artefact?'],
    engineering:['Which Engineering lesson should I start with?','Explain the hardest idea in this lesson another way']};"""),
("""      catalogue:eligibleComps()""","""      engineering:window.LgEng?.context()||null,
      catalogue:eligibleComps()"""),
("""Never invent links, sources or statistics.
""","""Never invent links, sources or statistics.
The Engineering tab holds university-level courses; "engineering" in the data lists every lesson as "key | course | title". When a question touches a topic one of them teaches, name the lesson so the student can go deeper.
"""),
("""and open sections. Use them only""","""and open sections and Engineering lessons. Use them only"""),
("""    T('add_checklist_item',""","""    T('open_lesson','Open an Engineering lesson, or a whole course, on screen. Returns "ok".',{key:{type:'string',description:'A lesson key such as "foundations/derivatives" from engineering.lessons, or a course id such as "mechanical"'}},['key'],({key})=>{ key=String(key??'').replace(/^#?engineering\\//,''); const L=window.LgEng; if(!L) throw new Error('The Engineering courses are not loaded'); const c=key.split('/')[0]; if(!L.has(key)&&!(L.context().lessons||[]).some(x=>x.startsWith(c+'/'))) throw new Error('Unknown lesson key'); location.hash='engineering/'+key; did(`Opened ${L.has(key)?L.title(key):'Engineering'}`); return 'ok'; }),
    T('add_checklist_item',"""),
("""  window.addEventListener('hashchange',()=>{ if(S.screen==='dash') route(); });""",
 """  window.addEventListener('hashchange',()=>{ if(S.screen==='dash') route(); });
  window.LgEng?.init({toast,confirm:confirmBox,state:()=>S,save,changed:()=>{}});
  if(!window.LgEng) addEventListener('load',()=>window.LgEng?.init({toast,confirm:confirmBox,state:()=>S,save,changed:()=>{}}));"""),
]
src=open(sys.argv[1]).read()
for a,b in E:
    assert src.count(a)==1,(a[:80],src.count(a)); src=src.replace(a,b)
open(sys.argv[2],'w').write(src)
json.dump([{"old_text":a,"new_text":b} for a,b in E],open('edits.json','w'))
print('ok',len(E))
