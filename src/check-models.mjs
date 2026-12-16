import * as T from './assets/three.module.min.js';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const document={createElement(){return {getContext(){return {createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}},putImageData(){}}}}}};
const exec=Function('T','document',fs.readFileSync('../index.html','utf-8').split("'use strict';\n").at(-1).split('const key=')[0]+['model','raster','head','hair','wear'].map(f=>fs.readFileSync(f+'.js','utf-8')).join('\n')+';return {rig,initial,present,person,expression,randomize};')
const {rig,initial,present,person,expression,randomize}=exec(T,document);
let t=performance.now();
const list=initial().team.map(p=>rig(p,false,.87));
console.log('build',performance.now()-t);
t=performance.now()
for (let i=0;i<12;i++){
 for(const r of list){r.face.h.position.y=330;r.chest.position.y=174;r.root.rotation.y=i*.4;present(r.model,440,662,1.3,220,640)}
}
console.log('ms per six', (performance.now()-t)/12);
for(let i=0;i<140;i++){
 let p=randomize(person('QA'));p.hair=i%28;p.hat=i<28?0:i%6;p.beard=i%5;p.pants=i%6;p.top=i%12;p.shoe=i%5;
 const r=rig(p,i%17===0,.85);expression(r.face,.7,.5);
 let n=0;r.model.traverse(o=>{if(o.parts.length)n++});if(n>96)throw Error('node count '+n);r.model.traverse(o=>{for(const part of o.parts){if(part.a.some(n=>!Number.isFinite(n)))throw Error('nonfinite '+JSON.stringify(p))}})
}
console.log('140 mesh combinations OK')
