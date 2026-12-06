// builds the Lagrangian copies: recoloured data, scoped CSS
const fs=require('fs'), path=require('path'), SRC='/home/user/unlock';
const MAP={'#a9bfb2':'#98989d','#eef3e2':'#f5f5f7','#e4eeb2':'#5eaeff','#f0a173':'#ffad5c','#1b3a2d':'#2c2c2e','#2f6b54':'#48484a','#4f9a6e':'#63c99a','#12291f':'#1d1d1f','#173628':'#2a2a2c','#c6d6cb':'#c7c7cc','#d5e2d6':'#d1d1d6'};
const RGBA=[[/rgba\(228,\s*238,\s*178,/g,'rgba(94,174,255,'],[/rgba\(18,\s*41,\s*31,/g,'rgba(29,29,31,'],[/rgba\(194,\s*98,\s*47,/g,'rgba(196,80,26,']];
const WORDS=[[/\(lime\)/g,'(blue)'],[/The lime part/g,'The blue part'],[/\bLime (atoms|arrows)\b/g,'Blue $1'],[/Lime: fibres/g,'Blue: fibres'],[/\(apricot\)/g,'(orange)']];
const recolor=s=>{ WORDS.forEach(([a,b])=>{ s=s.replace(a,b); }); s=s.replace(/(class=\\"wex\\"><h4><i>[^<]*<\/i>)([a-z])/g,(m,a,b)=>a+b.toUpperCase()); s=s.replace(/#[0-9a-fA-F]{6}\b/g,h=>MAP[h.toLowerCase()]||h); RGBA.forEach(([a,b])=>{ s=s.replace(a,b); }); return s; };
fs.mkdirSync('eng',{recursive:true});
for(const f of fs.readdirSync(SRC+'/eng')) if(f.endsWith('.js')) fs.writeFileSync('eng/'+f, recolor(fs.readFileSync(SRC+'/eng/'+f,'utf8')));
fs.copyFileSync(SRC+'/eng-expr.js','eng/expr.js');
// CSS: recolour, map the palette, scope every rule to #v-engineering
let css=recolor(fs.readFileSync(SRC+'/eng.css','utf8'))
  .replace(/#fbf1ea/g,'#fdf2ec').replace(/#e9f3e7/g,'#e8f1fc').replace(/#fffefa/g,'#fff').replace(/#f3f7ef/g,'#fff');
css=css.replace(/\/\*[\s\S]*?\*\//g,'');
const SC='#v-engineering';
function scope(src){ let out='', i=0;
  while(i<src.length){ const b=src.indexOf('{',i); if(b<0) break; const sel=src.slice(i,b).trim();
    // find matching brace
    let d=1,j=b+1; while(d&&j<src.length){ if(src[j]==='{') d++; else if(src[j]==='}') d--; j++; }
    const body=src.slice(b+1,j-1);
    if(sel.startsWith('@media')) out+=`${sel}{${scope(body)}}\n`;
    else if(sel.startsWith('@')) out+=`${sel}{${body}}\n`;
    else { const s=sel.split(',').map(x=>x.trim()).filter(x=>!/^\.(nav|footer|gb-art|gobeyond|gb-list|tp\.eng|mentor|msg|box)\b/.test(x)).map(x=>`${SC} ${x}`);
      if(s.length) out+=`${s.join(',')}{${body}}\n`; }
    i=j; }
  return out; }
css=scope(css);
fs.writeFileSync('eng-base.css',css);
console.log('css',css.length);
fs.writeFileSync('eng-lg.js',recolor(fs.readFileSync('eng-lg.js','utf8')));
