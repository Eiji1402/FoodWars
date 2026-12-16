// Shared data contract for the browser and the team API
const sizes={skin:8,face:4,eyes:5,brow:4,mouth:4,hair:28,dye:12,beard:5,top:12,color:16,pants:6,bottom:16,shoe:5,sole:16,hat:6,glasses:5,extra:6,mood:8,build:4};
function validState(s){
 const id=x=>typeof x==='string'&&/^[a-zA-Z0-9-]{1,48}$/.test(x);
 const name=x=>typeof x==='string'&&x.trim()===x&&x.length>0&&x.length<=28&&!/[\x00-\x1F]/.test(x);
 const num=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;
 return s?.v===1&&typeof s.demo==='boolean'&&num(s.mode,5)&&num(s.rule,3)&&Array.isArray(s.team)&&s.team.length<=100&&
 s.team.every(p=>p&&id(p.id)&&name(p.name)&&typeof p.active==='boolean'&&Object.entries(sizes).every(([k,n])=>num(p[k],n)))&&
 new Set(s.team.map(p=>p.id)).size===s.team.length&&new Set(s.team.map(p=>p.name.toLowerCase())).size===s.team.length&&
 Array.isArray(s.used)&&s.used.length<=100&&s.used.every(x=>id(x)&&s.team.some(p=>p.id===x))&&new Set(s.used).size===s.used.length&&Array.isArray(s.log)&&s.log.length<=2000&&s.log.every(r=>r&&Number.isSafeInteger(r.time)&&r.time>0&&r.time<8640000000000000&&num(r.mode,5)&&num(r.rule,3)&&Array.isArray(r.ids)&&r.ids.length===2&&r.ids.every(id)&&r.ids[0]!==r.ids[1]&&Array.isArray(r.names)&&r.names.length===2&&r.names.every(name));
}
function rand(n){
 const u=new Uint32Array(1), limit=4294967296-4294967296%n;
 do {crypto.getRandomValues(u)}while(u[0]>=limit);
 return u[0]%n
}
function pickPair(s){
 const pool=s.team.filter(p=>p.active).map(p=>p.id);
 if(pool.length<2)throw Error('Mindestens zwei Personen aktivieren.');
 const pair=[],last=s.log[0]?.ids||[];
 for(let i=0;i<2;i++){
  let options=pool.filter(x=>!pair.includes(x));
  if(s.rule===1){
   if(pool.every(x=>s.used.includes(x)))s.used=[];
   options=options.filter(x=>!s.used.includes(x));
  }else if(s.rule===2){
   const fresh=options.filter(x=>!last.includes(x));
   if(fresh.length)options=fresh
  }
  const who=options[rand(options.length)];pair.push(who);
  if(s.rule===1)s.used.push(who);
 }
 const r={ids:pair,names:pair.map(id=>s.team.find(p=>p.id===id).name),time:Date.now(),mode:s.mode,rule:s.rule};
 s.log.unshift(r);s.log.length=Math.min(2000,s.log.length);return r
}

// FoodWars – Cloudflare Worker. One D1 database, one team.
export default {
 async fetch(req,env){
  const origin=req.headers.get('Origin');
  const headers={'Content-Type':'application/json','Cache-Control':'no-store','Vary':'Origin'};
  const send=(data,status=200)=>new Response(data==null?null:JSON.stringify(data),{status,headers});
  if(!origin||origin!==env.PAGE_ORIGIN||origin==='null')return send({error:'Origin'},403);
  Object.assign(headers,{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization,content-type','Access-Control-Allow-Methods':'GET,PUT,OPTIONS','Access-Control-Max-Age':'3600'});
  if(req.method==='OPTIONS')return send(null,204);
  if(!env.DB||!/^[a-f0-9]{64}$/.test(env.TEAM_KEY||''))return send({error:'Konfiguration prüfen'},503);
  const a=req.headers.get('Authorization')||'';
  const expected='Bearer '+env.TEAM_KEY;
  let diff=expected.length^a.length;
  for(let i=0;i<expected.length;i++)diff|=expected.charCodeAt(i)^a.charCodeAt(i);
  if(diff)return send({error:'Team-Schlüssel ungültig'},401);
  try{
   if(req.method==='GET'){
    const row=await env.DB.prepare('SELECT rev, payload FROM foodwars WHERE id=1').first();
    if(!row)return send({error:'Datenbank initialisieren'},503);
    if(new URL(req.url).searchParams.get('rev')===String(row.rev))return send(null,204);
    return send({rev:row.rev,state:JSON.parse(row.payload)});
   }
   if(req.method!=='PUT')return send({},405);
   if(Number(req.headers.get('Content-Length'))>1300000)return send({},413);
   const {rev,state,draw}=await req.json();
   if(!Number.isSafeInteger(rev)||!validState(state))return send({},400);
   if(draw)pickPair(state);
   const payload=JSON.stringify(state);
   if(new TextEncoder().encode(payload).length>1300000)return send({},413);
   const saved=await env.DB.prepare('UPDATE foodwars SET payload=?, rev=rev+1 WHERE id=1 AND rev=? RETURNING rev').bind(payload,rev).first();
   if(!saved)return send({error:'Veralteter Stand'},409);
   return send({rev:saved.rev,state});
  }catch{return send({error:'Anfrage oder D1-Konfiguration prüfen'},400)}
 }
}
