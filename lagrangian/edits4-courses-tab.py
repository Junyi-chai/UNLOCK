import json,sys
E=[
('<link rel="stylesheet" href="make-games.css">','<link rel="stylesheet" href="make-games.css">\n<link rel="stylesheet" href="eng-lg.css">\n<script src="eng-lg.js"></script>'),
('<a class="tab" role="tab" data-v="games" href="#games">Games</a>','<a class="tab" role="tab" data-v="courses" href="#courses">Courses</a><a class="tab" role="tab" data-v="games" href="#games">Games</a>'),
('    <section class="view" data-v="games" id="v-games" hidden>','    <section class="view" data-v="courses" id="v-courses" hidden></section>\n    <section class="view" data-v="games" id="v-games" hidden>'),
("'research','engineering','games'];","'research','engineering','courses','games'];"),
("engineering:'Engineering',games:'Games'};","engineering:'Engineering',courses:'Courses',games:'Games'};"),
("if(v==='games') window.U?.inits.games?.();","if(v==='games') window.U?.inits.games?.(); if(v==='courses') window.LgEng?.render();"),
("(#engineering\\/[a-z0-9\\/-]+)","(#courses\\/[a-z0-9\\/-]+)"),
("research:['Help me choose a research topic','How do I check my result is not an artefact?']};","research:['Help me choose a research topic','How do I check my result is not an artefact?'],\n    courses:['Which lesson should I start with?','Explain the hardest idea in this lesson another way']};"),
("      catalogue:eligibleComps()","      courses:window.LgEng?.context()||null,\n      catalogue:eligibleComps()"),
("Never invent links, sources or statistics.\n","""Never invent links, sources or statistics.
COURSES TAB: Lagrangian has a Courses tab of university-level engineering courses, Foundations first and then nine fields. Every lesson has full notes, worked examples, a live lab and marked questions; nothing is locked. "courses" in the data lists every lesson as "key | course | title", the lessons the student has done and the one on screen.
- If the student is reading a lesson, help with that lesson first.
- When a question touches a topic a lesson teaches, recommend it with a link written exactly as [Short lesson title](#courses/key), with a key from that list. Never invent a key. Link [the Courses tab](#courses) for the full list.
"""),
("and roadmaps, and open sections. Use them only","and roadmaps, and open sections and course lessons. Use them only"),
("    T('add_checklist_item',","""    T('open_lesson','Open an engineering lesson, or a whole course, in the Courses tab. Returns "ok".',{key:{type:'string',description:'A lesson key such as "foundations/calculus" from courses.lessons, or a course id such as "mechanical"'}},['key'],({key})=>{ key=String(key??'').replace(/^#?courses\\//,''); const L=window.LgEng; if(!L) throw new Error('The courses are not loaded'); const c=key.split('/')[0]; if(!L.has(key)&&!(L.context().lessons||[]).some(x=>x.startsWith(c+'/'))) throw new Error('Unknown lesson key'); location.hash='courses/'+key; did(`Opened ${L.has(key)?L.title(key):'Courses'}`); return 'ok'; }),
    T('add_checklist_item',"""),
("Write mathematics in LaTeX: $...$ inline and $$...$$ on its own line.\n\n${ctx()}","""Write mathematics in LaTeX: $...$ inline and $$...$$ on its own line.
Lagrangian also has a Courses tab of university-level engineering lessons. When the project needs theory that one of them teaches, link the lesson exactly as written below, and never invent a link.
${window.LgEng?.brief?.()||''}

${ctx()}"""),
("  window.addEventListener('hashchange',()=>{ if(S.screen==='dash') route(); });","""  window.addEventListener('hashchange',()=>{ if(S.screen==='dash') route(); });
  window.LgEng?.init({toast,confirm:confirmBox,state:()=>S,save,changed:()=>{}});"""),
]
src=open(sys.argv[1]).read()
for a,b in E:
    assert src.count(a)==1,(a[:80],src.count(a)); src=src.replace(a,b)
open(sys.argv[2],'w').write(src)
json.dump([{"old_text":a,"new_text":b} for a,b in E],open('edits4.json','w'))
print('ok',len(E))
