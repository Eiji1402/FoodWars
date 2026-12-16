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
