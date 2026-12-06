import json,sys
E=[
("""  const fmt=x=>x.replace(/\\*\\*(.+?)\\*\\*/g,'<b>$1</b>')""",
 """  const fmt=x=>x.replace(/\\[([^\\]\\n]+)\\]\\((#engineering\\/[a-z0-9\\/-]+)\\)/g,'<a class="lnk-eng" href="$2">$1</a>').replace(/\\*\\*(.+?)\\*\\*/g,'<b>$1</b>')"""),
("""The Engineering tab holds university-level courses; "engineering" in the data lists every lesson as "key | course | title". When a question touches a topic one of them teaches, name the lesson so the student can go deeper.
""",
 """ENGINEERING TAB: Lagrangian has an Engineering tab of university-level courses, Foundations first and then nine fields. Every lesson has full notes, worked examples, a live lab and marked questions; nothing is locked, and a short test lets a student skip what they already know. "engineering" in the data lists every lesson as "key | course | title", the lessons the student has done and the one on screen.
- If the student is reading a lesson, help with that lesson first.
- When a question touches a topic a lesson teaches, recommend it with a link written exactly as [Short lesson title](#engineering/key), with a key from that list. Never invent a key. Link [the Engineering tab](#engineering) for the full list.
"""),
("""I know your profile, roadmaps, checklist, pipeline and chance model,""",
 """I know your profile, roadmaps, checklist, pipeline, chance model and the Engineering courses,"""),
("""own line.

${ctx()}""",
 """own line.
Lagrangian also has an Engineering tab of university-level lessons. When the project needs theory that one of them teaches, link the lesson exactly as written below, and never invent a link.
${window.LgEng?.brief?.()||''}

${ctx()}"""),
]
src=open(sys.argv[1]).read()
for a,b in E:
    assert src.count(a)==1,(a[:80],src.count(a)); src=src.replace(a,b)
open(sys.argv[2],'w').write(src)
json.dump([{"old_text":a,"new_text":b} for a,b in E],open('edits2.json','w'))
print('ok',len(E))
