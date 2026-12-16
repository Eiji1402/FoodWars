import assert from "node:assert/strict";
import {DatabaseSync} from "node:sqlite";
import {readFileSync as read} from "node:fs";
import worker from "./worker.mjs";
const script=read('index.html','utf8').split('<script>\n\'use strict\';')[1].split('</script>')[0];
const {pickPair,validState,initial,person}=Function(script.split('const key=')[0]+';return {pickPair,validState,initial,person}')();
const db=new DatabaseSync(':memory:');
db.exec(read('schema.sql','utf8'));
const env={PAGE_ORIGIN:'https://test.invalid',TEAM_KEY:'a'.repeat(64),DB:{prepare(q){
const st=db.prepare(q);
return{bind(...params){return{async first(){return st.get(...params)}}},async first(){return st.get()}}
}}};
const api=(method='GET',body=null,token=env.TEAM_KEY,origin=env.PAGE_ORIGIN,query='')=>worker.fetch(new Request('https://worker.invalid/'+query,{method,headers:{Origin:origin,Authorization:'Bearer '+token},body:body?JSON.stringify(body):undefined}),env);
assert.equal((await api('OPTIONS')).status,204);
assert.equal((await api('GET',null,'x')).status,401);
assert.equal((await api('GET',null,env.TEAM_KEY,'https://evil.invalid')).status,403);
assert.deepEqual(await(await api()).json(),{rev:0,state:null});
const s=initial();assert(validState(s));assert.equal((await api('PUT',{rev:0,state:s})).status,200);
const [a,b]=await Promise.all([api().then(x=>x.json()),api().then(x=>x.json())]);
assert.deepEqual(a,b);a.state.team[0].name='Mika';b.state.team[1].name='Ria';
const results=await Promise.all([api('PUT',a),api('PUT',b)]);
assert.deepEqual(results.map(x=>x.status).sort(),[200,409]);
const cur=await(await api()).json();
assert.equal(cur.rev,2);
assert.equal((await api('GET',null,env.TEAM_KEY,env.PAGE_ORIGIN,'?rev=2')).status,204);
assert.equal((await api('PUT',{...cur,state:{}})).status,400);
for(let mode=0;mode<5;mode++){
 const x=await(await api()).json();x.state.mode=mode;x.draw=true;
 const y=await(await api('PUT',x)).json();
 assert.equal(y.state.log[0].mode,mode);assert.equal(y.state.log.length,mode+1);
 assert.deepEqual(y,await(await api()).json());
}
let tests=0;
for(let n=2;n<=49;n++){
 const st=initial();st.team=Array.from({length:n},(_,i)=>person('Name '+i));
 if(n>2)st.team.push({...person('Pause'),active:false});
 for(let rule=0;rule<3;rule++){
 st.rule=rule;st.used=[];st.log=[];
 let members=[];
 for(let i=0;i<100;i++){
 st.mode=i%5;let ids=pickPair(st).ids;assert.notEqual(ids[0],ids[1]);assert(!st.log[0].names.includes('Pause'));
 if(rule===1)for(const id of ids){assert(!members.includes(id));members.push(id);if(members.length===n)members=[]}
 if(rule===2&&i>0)assert.equal(ids.filter(id=>st.log[1].ids.includes(id)).length,Math.max(0,4-n));
 tests++
 }
 assert(validState(st))
 }
}
console.log(tests,'draws passed. SQLite checks passed: concurrent updates, sync, authentication, revision, 5 modes.')
