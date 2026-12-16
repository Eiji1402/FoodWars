import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync as read} from 'node:fs';
import * as T from './src/assets/three.module.min.js';
const original=read('worker.mjs','utf8').replace('hair:44','hair:28'); // original deployed V3 limit; same API source
const worker=(await import('data:text/javascript;base64,'+Buffer.from(original).toString('base64'))).default;
const document={createElement(){return {getContext(){return {createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}},putImageData(){}}}}}};
const {initial,person,wireState,lookValue,setLook,setExtras,extraList,rig,expression,lookLimits,hairChoices,validState}=Function('T','document',read('src/shared.js','utf8')+read('src/state.js','utf8').split('const key=')[0]+['model','raster','head','hair','wear'].map(f=>read('src/'+f+'.js','utf8')).join('\n')+';return {initial,person,wireState,lookValue,setLook,setExtras,extraList,rig,expression,lookLimits,hairChoices,validState}')(T,document);
const db=new DatabaseSync(':memory:');db.exec(read('schema.sql','utf8'));
const env={PAGE_ORIGIN:'https://test.invalid',TEAM_KEY:'a'.repeat(64),DB:{prepare(q){const st=db.prepare(q);return{bind(...params){return{async first(){return st.get(...params)}}},async first(){return st.get()}}}}};
const api=(method='GET',body)=>worker.fetch(new Request('https://test-worker.invalid/',{method,headers:{Origin:env.PAGE_ORIGIN,Authorization:'Bearer '+env.TEAM_KEY},body:body?JSON.stringify(body):undefined}),env);
const state=initial();let cases=0;
for(let i=0;i<252;i++){
 const p=person('QA');for(const [k,n] of Object.entries(lookLimits))setLook(p,k,k==='hair'?hairChoices[i%21]:(i*(k==='top'?5:1)+Math.floor(i/21))%n);p.skin=i%8;p.dye=i%12;p.hat=i%7===0?i%6:0;setExtras(p,i%2?[1,2,3,4,5,6,7,8,9]:[2,4,6]);
 for(const chef of [false,true]){const r=rig(p,chef,.72);expression(r.face,.7,.5);r.model.traverse(o=>{for(const part of o.parts){assert(!part.a.some(n=>!Number.isFinite(n)),JSON.stringify(p));}});cases++;}
 state.team[0]=p;const wire=wireState(state);assert(validState(wire));assert(wire.team[0].hair<28);assert.deepEqual(wireState(wire),wire);
 const res=await api('PUT',{rev:i,state:wire});assert.equal(res.status,200);const saved=await res.json();assert.deepEqual(saved.state,wire);const loaded=await(await api()).json();assert.deepEqual(loaded,saved);for(const k of Object.keys(lookLimits))assert.equal(lookValue(loaded.state.team[0],k),lookValue(p,k));assert.deepEqual(extraList(loaded.state.team[0]),extraList(p));
}
const old=initial();old.team[0].hair=42;assert.equal(lookValue(wireState(old).team[0],'hair'),42);assert.equal(wireState(old).team[0].hair,19);
console.log(`${cases} geometry builds, 252 old-worker save/load cycles, stable IDs and multi-accessory persistence passed.`);
