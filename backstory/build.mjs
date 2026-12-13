import * as esbuild from 'esbuild';
const THREE='https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const threeExternal={name:'three-cdn',setup(b){b.onResolve({filter:/^three$/},()=>({path:THREE,external:true}));}};
const common={bundle:true,format:'esm',minify:true,target:'es2022',legalComments:'none',plugins:[threeExternal],logLevel:'info'};
await esbuild.build({...common,entryPoints:['src/engine.js'],outfile:'backstory-engine.js'});
await esbuild.build({...common,entryPoints:['src/entry.js'],outfile:'backstory-lg.js'});
