const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)],esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=x=>JSON.parse(JSON.stringify(x));
const modes=['Spotlight','Glücksrad','Greifautomat','Hot Potato','Kochmützen'],rules=['Reiner Zufall','Faire Rotation','Wiederholungsschutz'],hints=['Alle Aktiven haben die gleiche Chance.','Alle kommen einmal dran. Bei ungerader Zahl startet die zweite Person eine neue Runde.','Die zuletzt Gezogenen setzen möglichst eine Runde aus.'];
const colors=['#ff741b','#c4a0f8','#226f63','#ffce46','#f9f2d9','#343145','#6684bc','#886245','#e35454','#94c690','#eda6c8','#6b754a','#88cfde','#394665','#b5a796','#28282d'];
const skins=['#ffe2c5','#ffc699','#edaa74','#d38b56','#bd7347','#9e5e3b','#78412c','#542e23'], dyes=['#241925','#44261f','#6c3e29','#af5225','#c99652','#ffda86','#d6c6b7','#fcf0dc','#a43b49','#9e74c9','#2b6073','#e6889f'];
// V7 appearance: stable IDs, stored alongside the legacy worker-compatible fields.
const hairChoices=[28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,2,3,4,5,7];
const lookLimits={hair:44,beard:10,glasses:12,top:21,pants:9,shoe:7};
const fallback={hair:[6,0,10,0,6,23,6,6,13,13,13,16,26,16,19,13],beard:[1,2,2,3,1],glasses:[3,2,4,2,4,3,1],top:[3,3,7,8,7,3,6,1,3],pants:[5,5,2],shoe:[4,2]};
const oldLimits={hair:28,beard:5,glasses:5,top:12,pants:6,shoe:5};
function lookValue(p,k){const v=p.look7?.[k];return Number.isInteger(v)&&v>=0&&v<lookLimits[k]?v:p[k]}
function setLook(p,k,v){if(!Number.isInteger(v)||v<0||v>=lookLimits[k])return;p.look7={...(p.look7&&typeof p.look7==='object'&&!Array.isArray(p.look7)?p.look7:{}),[k]:v};p[k]=v<oldLimits[k]?v:fallback[k][v-oldLimits[k]];}
function extraList(p){const a=p.look7?.extras;return Array.isArray(a)?[...new Set(a.filter(x=>Number.isInteger(x)&&x>=1&&x<=9))].slice(0,9):p.extra?[p.extra]:[];}
function hasExtra(p,k){return extraList(p).includes(k)}
function setExtras(p,a){p.look7={...(p.look7&&typeof p.look7==='object'&&!Array.isArray(p.look7)?p.look7:{}),extras:[...new Set(a.filter(x=>Number.isInteger(x)&&x>=1&&x<=9))]};p.extra=p.look7.extras.find(x=>x<=5)||0;}
function wireState(s){const out=clone(s);for(const p of out.team){for(const k of Object.keys(lookLimits)){const v=lookValue(p,k);if(p[k]>=oldLimits[k]||p.look7?.[k]!==undefined)setLook(p,k,v)}if(p.look7?.extras!==undefined)setExtras(p,extraList(p));}return out}
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join('');
function person(name,opts={}){return {...Object.fromEntries(Object.keys(sizes).map(k=>[k,0])),active:true,id:uid(),name,skin:1,dye:1,bottom:13,sole:4,...opts}}
function randomize(p){delete p.look7;for(const [k,n] of Object.entries(sizes))p[k]=rand(n);setLook(p,'hair',hairChoices[rand(hairChoices.length)]);
 for(const k of ['hat','extra','beard','glasses'])if(rand(4))p[k]=0;
 if(rand(4))p.dye=rand(7);return p}
function initial(){return {v:1,mode:0,rule:1,demo:true,used:[],log:[],team:[
 person('Mira',{hair:1,skin:3,dye:0,top:2,color:1,bottom:7,extra:1,mood:5,eyes:1}),
 person('Ben',{hair:8,beard:2,hat:1,glasses:1,top:3,color:2,bottom:7,build:2,mood:2}),
 person('Alex',{glasses:1,bottom:6,mood:3}),
 person('Lea',{hair:4,dye:2,top:1,color:1,bottom:14,eyes:1,extra:1,mood:1}),
 person('Noah',{hair:6,beard:2,hat:2,dye:3,color:4,top:4,pants:2,bottom:5,mood:7}),
 person('Kim',{hair:2,dye:0,skin:1,top:5,color:11,bottom:11,extra:1,eyes:2,mood:6})
]}}
const key='fw.3.'+location.pathname;
let persistent=true;
function read(k,d){try{return JSON.parse(localStorage.getItem(key+k))??d}catch{return d}}
function write(k,v){try{localStorage.setItem(key+k,JSON.stringify(v))}catch{persistent=false}}
let pref=read('options',{quiet:true,calm:matchMedia('(prefers-reduced-motion: reduce)').matches}),local=read('local',null);
if(!validState(local))local=initial();else local=wireState(local);
write('local',local);
let cfg=read('link',null),S=local,rev=-1,ready=!cfg,online=false,busy=false,polling=false,version=0,stale=false;
function status(){
 $('#cloud').innerHTML=icon(cfg?'cloud':'monitor')+(cfg?(online?'Team synchron':'Team offline'):(persistent?'Nur lokal':'Ungespeichert'));
 $('#cloud').className=cfg?(online?'ok':'bad'):persistent?'':'bad';
 document.body.classList.toggle('calm',pref.calm);
 $('#sound').innerHTML=icon(pref.quiet?'mute':'sound');
 $('#sound').title=pref.quiet?'Effekte einschalten':'Effekte ausschalten';
 $('#sound').setAttribute('aria-label',$('#sound').title);
}
async function request(c,opts={},r=-1){
 const res=await fetch(c.url+(r<0?'':'?rev='+r),{...opts,headers:{Authorization:'Bearer '+c.token,'Content-Type':'application/json'},redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)});
 if(res.status===204)return null;
 if(!res.ok)throw Object.assign(Error(({400:'Daten abgelehnt. Bitte die Version des FoodWars-Workers prüfen.',401:'Team-Schlüssel prüfen.',409:'Jemand hat inzwischen gespeichert. Stand wird neu geladen.',503:'Server-Konfiguration prüfen.'})[res.status]||'Serverfehler '+res.status),{code:res.status});
 const data=await res.json();
 if(!Number.isSafeInteger(data.rev)||!(data.state===null||validState(data.state)))throw Error('Ungültige Teamdaten.');
 return data
}
async function save(s,draw=false){
 s=wireState(s);
 if(stale){toast('Bitte zuerst die Teamdaten aktualisieren.');return false}if(busy||!ready)return false;
 if(!validState(s))return toast('Bitte Eingaben prüfen.'),false;
 busy=true;let done=false;
 try{
 if(cfg){
 const info=await request(cfg,{method:'PUT',body:JSON.stringify({rev,state:s,draw})});
 rev=info.rev;online=true;S=info.state;
 }else{
 if(draw)pickPair(s);
 local=S=s;write('local',S);if(!persistent)toast('Browserspeicher gesperrt. Bitte Daten exportieren.');
 }
 version++;done=true;
 }catch(e){online=false;toast(e.code?e.message:'Speichern fehlgeschlagen. Verbindung und Stand prüfen.');if(e.code===409){stale=true;closePanel(true)}}
 finally{busy=false;status();if(!done&&!$('#panel').open)poll(true)}
 return done
}
async function poll(force=false){
 if(!cfg||busy||polling||run||(!force&&(document.hidden||$('#panel').open)))return;
 polling=true;const c=cfg,v=version;
 try{
 let d=await request(c,{},rev);
 if(v!==version||busy||c!==cfg||run||(!force&&$('#panel').open))return;
 online=true;stale=false;
 if(d?.state){const newDraw=ready&&d.state.log[0]?.time!==S.log[0]?.time;rev=d.rev;S=d.state;ready=true;version++;refresh();if(newDraw&&S.log[0]&&S.log[0].ids.every(id=>actors.some(a=>a.p.id===id)))startShow(S.log[0])}
 }catch{if(v===version&&c===cfg)online=false}
 finally{polling=false;status()}
}

