const icons={
 face:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 9v1m8-1v1M8 15q4 5 8 0',
 hair:'M12 2C5 2 4 8 3 12l-2 4q2 3 6 3M12 2q8-1 9 10l2 4q-2 3-6 3M6 12q0 10 6 10t6-10Q13 11 12 7q-2 5-6 5Z',
 shirt:'M9 3Q12 8 15 3L22 6v5l-4-1v11H6V10l-4 1V6Z',
 specs:'M10 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0m12 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0M10 13q2-2 4 0M2 14l3-9h2m15 9-3-9h-2',
 cube:'M12 2 22 7.5V17L12 22 2 17V7.5ZM2 7.5 12 13l10-5.5M12 13v9M7 13v.2M12 7v.2M16 16v.2M19 12v.2',
 rotL:'M4 5v6h6M4 11a8 8 0 1 1 3 8',rotR:'M20 5v6h-6M20 11a8 8 0 1 0-3 8',
 home:'M3 10 12 3 21 10V21H15V14H9V21H3Z',team:'M15.5 21v-2a6 6 0 0 0-6-6H8a6 6 0 0 0-6 6v2 M12.5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4a3.5 3.5 0 0 1 0 7m1 3q5 1 5 7',history:'M3 11A9 9 0 1 1 5 18M3 5v6h6M12 7v5l4 2',
 sound:'M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 4Q26 12 19 20',mute:'M3 9H7L12 4V20L7 15H3ZM16 9l6 6m-6 0 6-6',
 settings:'M10 2h4l.7 2.8 2.2 1.3 2.7-.8 2 3.4-2 2.1v2.5l2 2.1-2 3.4-2.7-.8-2.2 1.3L14 22H10l-.7-2.7L7 18l-2.7.8-2-3.4 2-2.1v-2.5l-2-2.1 2-3.4 2.7.8 2.3-1.3ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',full:'M8 3H3v5M16 3h5v5M3 16v5h5m8 0h5v-5',shuffle:'M3 6h2q3 0 6 6t6 6h4m-3-3 3 3-3 3M3 18h2q2 0 4-3M13 9q2-3 4-3h4m-3-3 3 3-3 3',down:'M6 9l6 6 6-6',light:'M7 3h10v4H7ZM8 7 3 20h18L16 7M12 12v4',wheel:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 2v20M2 12h20M5 5l14 14m0-14L5 19',claw:'M12 2v7M8 21l-5-7 9-5 9 5-5 7M12 9v8',fire:'M9 10Q14 8 12 2Q24 12 18 19A8 8 0 0 1 5 10L8 6Z',chef:'M6 21H18V14C25 12 22 4 17 6Q12-2 7 6C1 4-1 13 6 14ZM6 17H18',fair:'M12 3v18M6 21h12M3 6h18M6 6 2 15q4 4 8 0ZM18 6l-4 9q4 4 8 0Z',cloud:'M6 19a5 5 0 0 1-.2-10A7 7 0 0 1 19 10a4.5 4.5 0 0 1-.5 9ZM9 13l2 2 4-4',monitor:'M2 4H22V18H2ZM12 18v3m-5 0h10',
 plus:'M4 12h16M12 4v16',close:'M5 5l14 14M5 19 19 5',check:'M4 12l5 5L20 6',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
 edit:'M4 15 16 3l5 5L9 20l-6 1ZM13 6l5 5',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',next:'M4 5l11 7-11 7ZM19 5v14',back:'M21 12H3m7-7-7 7 7 7'
};
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'}
const ib=(cmd,k,title,extra='')=>`<button type="button" class="ic ${extra}" data-do="${cmd}" title="${title}" aria-label="${title}">${icon(k)}</button>`;
const nav=(cmd,k,title)=>`<button data-do="${cmd}" class="${cmd==='lobby'?'selected':''}">${icon(k)}${title}</button>`;
$('#nav').innerHTML=nav('lobby','home','Lobby')+nav('team','team','Team')+nav('log','history','Verlauf');
$('#tools').innerHTML=ib('sound','sound','Effekte').replace('<button','<button id="sound"')+ib('settings','settings','Einstellungen');
$('#teamBtn').innerHTML=icon('team')+'<span>Team verwalten</span>';
const panel=$('#panel'),notice=$('#notice');
let expanded=false,draft,tab=1,tokenTimeout,sessionMode=0,sessionRule=1;
function toast(msg){
 const t=$('#toast');(panel.open?panel:document.body).append(t);t.textContent=msg;t.hidden=false;
 clearTimeout(tokenTimeout);tokenTimeout=setTimeout(()=>t.hidden=true,4400)
}
function picker(id,label,list,index,img){
 $('#'+id).innerHTML=`<span>${icon(img)}</span><span><label for="${id}sel">${label}</label><b>${list[index]}${icon('down')}</b></span><select id="${id}sel" ${run||!ready?'disabled':''}>${list.map((n,i)=>'<option '+(i===index?'selected':'')+'>'+n+'</option>').join('')}</select>`;
 $('#'+id+'sel').onchange=e=>{if(id==='modes')sessionMode=e.target.selectedIndex;else sessionRule=e.target.selectedIndex;controls();if(id==='rules')toast(hints[sessionRule])}
}
function controls(){
 picker('modes','Auslosung',modes,sessionMode,['light','wheel','claw','fire','chef'][sessionMode]);
 picker('rules','Spielregel',rules,sessionRule,'fair');
 $('#draw').innerHTML=run?icon('next')+'Überspringen':icon('shuffle')+(S.log.length||result?'Neu auslosen':'Duo auslosen');
 $('#draw').disabled=!ready||stale||actors.length<2;
 $('#roster').innerHTML=icon('team')+(ready?(S.demo?'Beispielteam · ':'')+S.team.filter(p=>p.active).length+' aktiv':'Team laden');
 status()
}
function showResult(){
 const row=$('#announcement'),r=result||(!run&&ready?S.log[0]:null);row.hidden=!r;
 $('.strip').classList.toggle('hasResult',!!r);notice.hidden=true;
 if(r){
 $('#eyebrow').textContent=r.sample?'Beispielduo':new Date(r.time).toDateString()===new Date().toDateString()?'Heute dran':'Zuletzt dran';
 $('#duo').textContent=r.names.join(' & ');$('#duo').classList.toggle('long',$('#duo').textContent.length>20)
 }
}
function refresh(){
 result=null;sessionMode=S.mode;sessionRule=S.rule;
 const list=ready?S.team.filter(p=>p.active):[];
 const latest=ready&&S.log[0];
 if(latest&&latest.ids.every(id=>list.some(p=>p.id===id)))result=latest;
 if(ready&&!latest&&S.demo&&list.length===6&&list[2].name==='Alex'&&list[3].name==='Lea'){
 result={sample:true,ids:[list[2].id,list[3].id],names:['Alex','Lea'],mode:0};
 }
 burst=performance.now()-1080;
 mount(list);showResult();controls();
 $('#empty').hidden=list.length>1;
 $('#empty').innerHTML=ready?'Zwei aktive Personen werden benötigt.<br><button data-do="team" class="primary">Team verwalten</button>':'Team verbinden …<br><button data-do="settings" class="outline">Einstellungen</button>';
}
function openPanel(title,content,wide=false){
 if(editing){leaveEditor();panel.close()}
 panel.className=wide?'wide':'';
 $('#content').innerHTML='<div class="pad"><div class="split top"><h2 id="headline">'+title+'</h2>'+ib('close','close','Schließen')+'</div>'+content+'</div>';
 if(wide){
 panel.close();document.body.classList.add('studioOpen');
 const pad=$('#content .pad'),title=$('#headline');
 $('.grid').firstElementChild.before(Object.assign(document.createElement('section'),{id:'viewer'}));
 $('#viewer').append(title,$('#studio'));$('.top').remove();
 pad.insertAdjacentHTML('afterbegin','<button id="returnTeam">'+icon('back')+'Zurück zum Team</button>');
 $('#returnTeam').onclick=team;panel.show();window.scrollTo(0,0);$('#nav .selected')?.classList.remove('selected');$('#nav [data-do=team]').classList.add('selected')
 }else{if(!panel.open)panel.showModal()}
 panel.scrollTop=0
}
function leaveEditor(){if(!editing)return;editing=false;turn=0;document.body.classList.remove('studioOpen');$('#nav .selected')?.classList.remove('selected');$('#nav [data-do=lobby]').classList.add('selected');panel.close();refresh()}
function closePanel(force=false){if(!force&&busy)return;leaveEditor();panel.close();if(cfg&&!force)poll()}
panel.oncancel=e=>{e.preventDefault();closePanel()};
panel.onclick=e=>{if(e.target===panel&&!editing)closePanel()};
function confirmBox(title,body,verb,ok,back){
 openPanel(title,'<div class="stack"><p class="copy">'+body+'</p><div class="row end"><button id="no">Abbrechen</button><button class="primary" id="yes">'+verb+'</button></div></div>');
 $('#yes').onclick=()=>!busy&&ok();$('#no').onclick=back||(()=>closePanel())
}
function avatarIcon(p){
 const src=readyArt?cached('icon'+JSON.stringify(p),()=>thumb(p,'hair')):'';
 return '<span class="face" style="background:'+colors[p.color]+'39"><img alt="" src="'+src+'"></span>'
}
function byName(name,p=null){
 if(!name||name.length>28){toast('Bitte einen Namen mit 1 bis 28 Zeichen eingeben.');return false}
 if(S.team.some(a=>a.id!==p?.id&&a.name.toLowerCase()===name.toLowerCase())){toast('Dieser Name ist bereits vergeben.');return false}
 return true
}
async function changed(s,message){
 if(await save(s)){leaveEditor();refresh();team();if(message)toast(message);return true}
}
function team(){
 if(!ready)return settings();
 openPanel('Team verwalten',`<div class="stack">
 ${S.demo?'<div class="note">Du siehst sechs Beispiele. Mit „Eigenes Team“ startest du mit einer leeren Liste.<button id="start">Eigenes Team</button></div>':''}
 <form class="row" id="add"><input aria-label="Name" name="newname" placeholder="Namen eingeben" autocomplete="off" maxlength="28" required><button class="primary">${icon('plus')}Hinzufügen</button></form>
 <div class="line"><p>${S.team.filter(p=>p.active).length} von ${S.team.length} aktiv</p><p>Für Abwesende auf „Aktiv“ tippen.</p></div>
 ${S.team.map((p,i)=>`<div class="member" data-i="${i}">${avatarIcon(p)}<button class="name ${p.active?'':'muted'}" data-act="edit">${esc(p.name)}</button><button class="chip ${p.active?'':'paused'}" data-act="toggle">${p.active?'Aktiv':'Pausiert'}</button>${ib('edit','edit','Avatar bearbeiten')}${ib('delete','trash','Entfernen','danger')}</div>`).join('')}
 <div class="row end"><button class="outline" data-do="close">Zur Lobby</button></div></div>`);
 if($('#start'))$('#start').onclick=()=>confirmBox('Eigenes Team starten?','Die sechs Beispiele und ihre Testziehungen werden entfernt.','Liste leeren',()=>changed({...S,team:[],log:[],used:[],demo:false}),team);
 $('#add').onsubmit=async e=>{
 e.preventDefault();let name=e.target.newname.value.trim();if(!byName(name))return;
 if(S.team.length>=100)return toast('Maximal 100 Teammitglieder.');
 const p=randomize(person(name));let s=clone(S);
 if(S.demo){s.demo=false;s.team=[];s.used=[];s.log=[]}
 s.team.push(p);if(await changed(s,S.demo?'Beispielteam ersetzt.':'Person hinzugefügt.'))$('#add input').focus()
 };
 if(S.demo){$('#add input').placeholder='Erster eigener Name';$('.note').firstChild.textContent='Der erste eigene Name ersetzt das Beispielteam und seine Testziehungen. '}
 $$('.member').forEach(el=>el.onclick=e=>{
 const b=e.target.closest('button');if(!b||busy)return;
 const i=+el.dataset.i,p=S.team[i],s=clone(S);s.demo=false;
 switch(b.dataset.act||b.dataset.do){
 case 'edit':editor(p);break;
 case 'toggle':s.team[i].active=!p.active;s.demo=S.demo;changed(s);break;
 case 'delete':confirmBox('Person entfernen?',esc(p.name)+' wird aus dem Team entfernt. Frühere Ziehungen bleiben im Verlauf.','Entfernen',()=>{s.team.splice(i,1);s.used=s.used.filter(x=>x!==p.id);changed(s)},team)
 }})
}
const labels={
 face:['Oval','Rund','Schmal','Markant'],eyes:['Klassisch','Wimpern','Entspannt','Groß','Strahlend'],brow:['Sanft','Kräftig','Schräg','Hoch'],mouth:['Lächeln','Breit','Schmunzeln','Grinsen'],
 hair:['Wellen','Afro-Puff','Bob','Lang','Zopf','Dutt','Kurz','Braids','Locken','Quiff','Pony','Glatze','Space Buns','Seitenscheitel','Wasserwellen','Lockenzopf','Slick Back','Flipped Bob','Lange Locken','Curly Fade','Bubble Braids','Gerader Pony','Doppelzopf','Iro','Afro Buns','Shag','Mullet','Seitenzopf','Taper Fade','Korean Perm','French Crop','Textured Crop','Mid Taper Fade','Burst Fade','Buzz Cut','Crew Cut','Korean Two Block','Korean Comma Hair','Curtains','Bro Flow','Modern Mullet','Warrior Cut','Broccoli Cut','Ivy League'],beard:['Glatt rasiert','Goatee','Vollbart','Schnurrbart','Langer Bart','3-Tage-Bart','7-Tage-Bart','Short Boxed Beard','Beardstache','Van Dyke'],
 top:['Hoodie','College Knit','Varsity','Overshirt','Puffer','Latzhose','Bomber','Print-Tee','Track Top','Zip-Hoodie','Denim','Retro-Tee','Business-Anzug','Double-Breasted Suit','Y2K Graphic Tee','Y2K Track Jacket','Oversized Graphic Tee','Smart Casual Blazer','Racing Jacket','Ribbed Knit','Smoking'],
 pants:['Jeans','Baggy','Cargo','Trackpants','Shorts','Wide Leg','Y2K Baggy Denim','Anzughose','Utility Cargo'],shoe:['Sneaker','Boots','Runner','High-Tops','Slip-ons','Loafer','Chunky Sneaker'],hat:['Keine','Beanie','Cap','Cap rückwärts','Kopfhörer','Bucket Hat'],glasses:['Keine','Rund','Eckig','Sonnenbrille','Gold','Aviator','Y2K Slim Shades','Rimless Metal','Bold Square','Browline','Sport Wrap','Soft Oval'],extra:['Keine','Creolen','Uhr','Crossbody','Goldkette','Sommersprossen','Ring','Armband','Ohrstecker','Silberkette'],mood:['Schlafmütze','Sportlich','Kaffeefan','Spaßvogel','Schüchtern','Hungrig','Tänzer','Chaot'],build:['Normal','Groß','Kräftig','Klein']};
const groups=[
 [['Hautfarbe','skin',skins],['Bart','beard'],['Gesichtsform','face'],['Augen','eyes'],['Brauen','brow'],['Mund','mouth'],['Statur','build']],
 [['Frisur','hair'],['Haarfarbe','dye',dyes]],
 [['Oberteil','top'],['Farbe','color',colors],['Hose','pants'],['Hosenfarbe','bottom',colors],['Schuhe','shoe'],['Schuhfarbe','sole',colors]],
 [['Kopfbedeckung','hat'],['Brille','glasses'],['Accessoire','extra'],['Persönlichkeit','mood']]];
function editor(p){
 draft=clone(p);turn=0;tab=1;expanded=false;result=null;
 openPanel('Avatar bearbeiten',`<div class="grid"><div class="scene" id="studio" title="Mit der Maus drehen · Doppelklick für die Vorderansicht"><i class="spark s1"></i><i class="spark s2"></i><button id="left" class="ic" aria-label="Nach links drehen">${icon('rotL')}</button><button id="right" class="ic" aria-label="Nach rechts drehen">${icon('rotR')}</button><button id="random">${icon('cube')}Zufallslook</button></div>
 <div class="card stack"><label>Name<input style="margin-top:7px" id="nick" value="${esc(p.name)}" maxlength="28"></label>
 <div class="tabs">${['Gesicht','Haare','Outfit','Extras'].map((t,i)=>'<button data-tab="'+i+'">'+icon(['face','hair','shirt','specs'][i])+t+'</button>').join('')}</div>
 <div id="options" class="stack"></div><div class="row end sep"><button id="cancel">Abbrechen</button><button id="keep" class="primary">${icon('check')}Speichern</button></div></div></div>`,true);
 mount([draft],true);options();
 const rotate=d=>turn+=d*PI/6;
 $('#left').onclick=()=>rotate(-1);$('#right').onclick=()=>rotate(1);
 const studio=$('#studio');let down=null;
 studio.onpointerdown=e=>{if(e.target===studio){down={x:e.clientX,origin:turn};studio.setPointerCapture(e.pointerId)}};
 studio.onpointermove=e=>{if(down)turn=down.origin+(e.clientX-down.x)*TAU/studio.clientWidth};
 studio.onpointerup=studio.onpointercancel=()=>{down=null};
 studio.ondblclick=e=>{if(e.target===studio)turn=0};
  $('#random').onclick=()=>{randomize(draft);turn=0;mount([draft],true);options()};
 $$('[data-tab]').forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;options()});
 $('#cancel').onclick=team;
 $('#keep').onclick=()=>{let name=$('#nick').value.trim();if(!byName(name,p))return;
 const s=clone(S);s.demo=false;s.team[s.team.findIndex(x=>x.id===p.id)]={...draft,name};changed(s,'Avatar gespeichert.')}
}
const outfitPresets=[['Y2K Street',14,6,6,15,6],['Y2K Racing',18,8,6,8,13],['Formal Suit',12,7,5,13,13],['Black Tie',20,7,5,15,15],['Modern Tailoring',13,7,5,7,7],['Smart Casual',17,7,5,2,14],['Clean Knit',19,5,5,4,7],['Track Style',15,3,6,0,15]];
function options(){
 $$('[data-tab]').forEach(b=>b.classList.toggle('selected',+b.dataset.tab===tab));
 const preset=tab===2?'<div><div class="caption">Komplett-Looks</div><div class="choices">'+outfitPresets.map((v,i)=>`<button data-preset="${i}">${v[0]}</button>`).join('')+'</div></div>':'';
 $('#options').innerHTML=preset+groups[tab].map(([title,k,palette])=>{
 const tiles=['hair','top','beard','glasses'].includes(k),vals=k==='hair'?hairChoices:Array.from({length:(palette||labels[k]).length},(_,i)=>i),current=lookLimits[k]?lookValue(draft,k):draft[k];
 const selected=i=>k==='extra'?i===0?extraList(draft).length===0:hasExtra(draft,i):current===i;
 return '<div><div class="caption">'+title+(k==='extra'?'<small>Mehrfachauswahl</small>':'')+(k==='hair'?'<small>21 Styles</small>':'')+'</div>'+(k==='hair'&&!hairChoices.includes(current)?'<p class="legacyNote">Deine bisherige Frisur bleibt erhalten, bis du eine neue auswählst.</p>':'')+'<div class="'+(palette?'swatches':tiles?'tiles lookTiles':'choices')+'">'+vals.map(i=>{const v=palette?title+' '+(i+1):labels[k][i];return `<button aria-label="${v}" title="${v}" data-opt="${k}" data-val="${i}" aria-pressed="${selected(i)}" class="${selected(i)?'selected':''}" ${palette?'style="background:'+palette[i]+'"':''}>${palette?'':tiles?'<img alt="" data-thumb="'+i+'"><span aria-hidden="true">'+icon('check')+'</span><small>'+v+'</small>':v}</button>`}).join('')+'</div></div>'}).join('');
 const apply=()=>{const scroll=window.scrollY;mount([draft],true);options();window.scrollTo(0,scroll)};
 $$('[data-opt]').forEach(b=>b.onclick=()=>{const k=b.dataset.opt,v=+b.dataset.val;if(k==='extra'){const a=extraList(draft);setExtras(draft,v===0?[]:a.includes(v)?a.filter(x=>x!==v):[...a,v]);}else if(lookLimits[k])setLook(draft,k,v);else draft[k]=v;if(k==='hair')draft.hat=0;if(k==='top')draft.color=originals[v]??draft.color;apply()});
 $$('[data-preset]').forEach(b=>b.onclick=()=>{const [,top,pants,shoe,color,bottom]=outfitPresets[+b.dataset.preset];setLook(draft,'top',top);setLook(draft,'pants',pants);setLook(draft,'shoe',shoe);draft.color=color;draft.bottom=bottom;apply()});
 thumbs()
}
function thumbs(){
 if(!readyArt)return;
 for(const el of $$('[data-thumb]')){const k=el.parentElement.dataset.opt,i=+el.dataset.thumb;
 const p={...draft,look7:{...draft.look7},hat:0,eyes:0,brow:0,mouth:0};setExtras(p,[]);setLook(p,'beard',0);setLook(p,'glasses',0);setLook(p,k,i);
 if(k==='top')p.color=originals[i]??(i===12||i===20?13:7);
 const cacheKey='v7mini'+[k,i,p.skin,p.dye,p.face,lookValue(p,'hair'),p.color].join(',');el.src=cached(cacheKey,()=>thumb(p,k));
 }
}
function historyView(){
 let counts={},pairs=new Map();
 for(const r of S.log){for(const id of r.ids)counts[id]=(counts[id]||0)+1;
 const k=r.ids.slice().sort().join(':');pairs.set(k,{count:(pairs.get(k)?.count||0)+1,names:r.names})}
 const best=[...pairs.values()].sort((a,b)=>b.count-a.count)[0];
 const fmt=new Intl.DateTimeFormat('de-DE',{dateStyle:'medium',timeStyle:'short'});
 openPanel('Verlauf',`<div class="stack"><div class="card stack"><div class="line"><h3>${S.log.length} Ziehungen</h3>${best?'<p>Häufigstes Duo: '+esc(best.names.join(' & '))+' ('+best.count+'×)</p>':''}</div>
 <div class="choices">${S.team.map(p=>'<span class="chip paused">'+esc(p.name)+' · '+(counts[p.id]||0)+'×</span>').join('')}</div></div>
 ${S.log.length?S.log.map(r=>'<div class="line card"><div class="copy"><h3>'+esc(r.names.join(' & '))+'</h3><small>'+modes[r.mode]+' · '+rules[r.rule]+'</small></div><p>'+fmt.format(r.time)+'</p></div>').join('')+'<button id="clear" class="danger">Verlauf und Rotation zurücksetzen</button>':'<p>Noch keine Ziehung. In der Lobby geht’s los.</p>'}</div>`);
 if($('#clear'))$('#clear').onclick=()=>confirmBox('Verlauf löschen?','Alle Ziehungen werden entfernt und die faire Rotation beginnt von vorn.','Löschen',async()=>{if(await save({...S,log:[],used:[]})){refresh();historyView()}},historyView)
}

function settings(){
 openPanel('Einstellungen',`<div class="stack">
 <div class="card stack"><div class="line"><h3>Team-Synchronisierung</h3><span class="chip ${online?'':'paused'}">${cfg?(online?'Verbunden':'Offline'):'Nur lokal'}</span></div>
 ${cfg?`<p class="copy">${esc(cfg.url)}<br>Änderungen werden bei geöffneter Lobby alle 8 Sekunden abgefragt. Alle mit Team-Schlüssel haben Schreibzugriff.</p><div class="actions"><button id="retry" class="outline">Aktualisieren</button><button id="invite" class="outline">Team-Link kopieren</button><button class="danger" id="disconnect">Gerät trennen</button></div><p>Den Team-Link vertraulich behandeln. Er enthält den Schlüssel.</p>`:
 `<p>Aktuell bleiben die Daten in diesem Browser. Zum Verbinden brauchst du die Adresse des eingerichteten FoodWars-Workers und den gemeinsamen Schlüssel.</p>
 <label>Server-Adresse<input id="url" type="url" autocomplete="off" placeholder="https://…workers.dev"></label>
 <label>Team-Schlüssel<input id="secret" type="password" autocomplete="off" placeholder="64 Zeichen" maxlength="64"></label>
 <p>Beim ersten Verbinden wird dieses Team in eine leere Datenbank übernommen. Ein vorhandenes Team wird geladen. Die lokale Kopie bleibt separat.</p>
 <div class="actions"><button id="connect" class="primary">Verbinden</button><button id="generate" class="outline">Schlüssel erzeugen</button></div>`}
 </div>
 <div class="card stack"><div class="line"><h3>Auf diesem Gerät</h3>${document.fullscreenEnabled?ib("full","full","Vollbild"):""}</div><p>3D-Darstellung · ${hw?'WebGL 2':canSplit?'Prozessor mit paralleler Berechnung':'Prozessor'}</p><label class="row"><input type="checkbox" id="reduce" ${pref.calm?'checked':''}>Bewegung reduzieren</label><label class="row"><input type="checkbox" id="audio" ${pref.quiet?'':'checked'}>Soundeffekte</label>
 <div class="actions"><button class="outline" id="export" ${ready?'':'disabled'}>Daten exportieren</button><button class="outline" id="import" ${ready?'':'disabled'}>Daten importieren</button><input id="load" type="file" accept=".json" hidden></div><p>Die Sicherung enthält Namen, Avatare und Verlauf, keinen Team-Schlüssel.</p></div></div>`);
 $('#reduce').onchange=e=>{pref.calm=e.target.checked;write('options',pref);status()};
 $('#audio').onchange=e=>{pref.quiet=!e.target.checked;write('options',pref);status();fx(.092)};
 if(!cfg){
 $('#generate').onclick=()=>{const el=$('#secret');el.value=(uid()+uid()+uid()).slice(0,64);el.type='text';el.select();toast('Diesen Schlüssel als TEAM_KEY beim Worker eintragen und sicher aufbewahren.')};
 $('#connect').onclick=()=>connect($('#url').value,$('#secret').value);
 }else{
 $('#disconnect').onclick=()=>{if(busy)return;cfg=null;rev=-1;online=false;ready=true;stale=false;S=local;write('link',null);version++;closePanel();refresh()};
 $('#retry').onclick=async()=>{await poll(true);settings();toast(online?'Stand geladen.':'Verbindung prüfen.')};
 $('#invite').onclick=async()=>{
 if(!location.protocol.startsWith('http'))return toast('Team-Link auf der veröffentlichten Seite erzeugen.');
 const link=location.origin+location.pathname+'#'+new URLSearchParams({fw:cfg.url,key:cfg.token});
 try{await navigator.clipboard.writeText(link);toast('Team-Link mit Schlüssel kopiert. Nur vertraulich teilen.')}catch{prompt('Vertraulicher Team-Link',link)}
 }
 }
 $('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));a.download='FoodWars-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
 $('#import').onclick=()=>$('#load').click();
 $('#load').onchange=async e=>{try{
 const file=e.target.files[0];if(!file)return;if(file.size>1300000)throw Error();
 const s=JSON.parse(await file.text());if(!validState(s))throw Error();
 confirmBox('Sicherung übernehmen?',(cfg?'Der gemeinsame Stand aller Geräte':'Der lokale Stand')+' wird durch '+s.team.length+' Personen und '+s.log.length+' Ziehungen ersetzt.','Ersetzen',async()=>{if(await save(s)){closePanel();refresh()}},settings)
 }catch{toast('Ungültige FoodWars-Sicherung.')}}
}
async function connect(url,token,invited=false){
 if(busy)return;
 if(location.protocol==='file:')return toast('Zum Verbinden bitte die veröffentlichte FoodWars-Seite öffnen.');
 let c;
 try{
 const u=new URL(url.trim());
 if(u.protocol!=='https:'||u.username||u.password||u.pathname!=='/'||u.search||u.hash||!/^[a-f0-9]{64}$/.test(token.trim()))throw Error();
 c={url:u.origin+'/',token:token.trim()}
 }catch{return toast('HTTPS-Serveradresse und 64-stelligen Hex-Schlüssel prüfen.')}
 busy=true;
 try{
 let d=await request(c);
 if(d.state===null&&invited)return toast('Dieser Team-Link führt zu einem leeren Server. Bitte zuerst über Einstellungen einrichten.');
 if(d.state===null)d=await request(c,{method:'PUT',body:JSON.stringify({rev:d.rev,state:wireState(local)})});
 cfg=c;write('link',c);ready=online=true;stale=false;S=d.state;rev=d.rev;version++;
 closePanel(true);refresh();toast('Team verbunden.')
 }catch(e){toast(e.code?e.message:'Keine Verbindung. Server, freigegebene Seitenadresse und Netzwerk prüfen.')}
 finally{busy=false}
}
document.addEventListener('click',async e=>{
 const cmd=e.target.closest('[data-do]')?.dataset.do;if(!cmd||busy)return;
 if(cmd==='sound'){pref.quiet=!pref.quiet;status();write('options',pref);fx(.136);return}
 if(cmd==='full'){closePanel();try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{toast('Vollbild hier nicht verfügbar.')}return}
 if(run){if(cmd==='draw')finish();else toast('Ziehung läuft. Du kannst sie überspringen.');return}
 if(cmd==='team')team();
 if(cmd==='settings')settings();
 if(cmd==='close')closePanel();
 if(cmd==='lobby'){if(editing){closePanel();return}if(result){result=null;showResult();layout();controls()}else if(cfg)poll(true);else act()}
 if(cmd==='log')ready?historyView():settings();
 if(cmd==='draw'&&ready){
 const s=clone(S);s.mode=sessionMode;s.rule=sessionRule;fx(.06);
 if(await save(s,true))startShow(S.log[0])
 }
});
const observer=new ResizeObserver(()=>fit());observer.observe($('#stage'));
const oldMount=mount;
mount=function(list,edit){oldMount(list,edit);observer.disconnect();observer.observe(stage)};
let lastWidth=innerWidth;
window.addEventListener('resize',()=>{
 if(!editing&&!run&&lastWidth!==innerWidth)mount(actors.map(a=>a.p));else fit();
 lastWidth=innerWidth
});
document.addEventListener('visibilitychange',()=>poll());
window.addEventListener('storage',e=>{if(e.key===key+'local'&&!cfg){local=read('local',local);if(!panel.open&&!run&&validState(local)){S=local;refresh()}else toast('Daten in anderem Tab geändert. Seite neu laden.')}});
$('#stage').addEventListener('click',e=>{if(e.target!==stage||run||pref.calm)return;const box=stage.getBoundingClientRect();const a=actors.find(a=>Math.abs(a.x-e.clientX+box.left)<a.s*108&&a.y>e.clientY-box.top&&a.y-430*a.s<e.clientY-box.top);if(a){if(result){result=null;layout();showResult()}trigger(a,'wave',0,a.x>W/2?-1:1,'Hallo!',2.6);fx(.08)}});
readyArt=true;requestAnimationFrame(tick);
 document.addEventListener('keydown',e=>{if(editing&&e.key==='Escape')closePanel()});
 refresh();
const invite=new URLSearchParams(location.hash.slice(1));
if(invite.has('fw')&&invite.has('key')){
 try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 const url=invite.get('fw'),token=invite.get('key');
 if(url!==cfg?.url||token!==cfg?.token)confirmBox('Team beitreten?','Team-Server: '+esc(url)+'<br>Nur verbinden, wenn du den Absender und die Adresse kennst. Deine lokale Liste bleibt separat.','Beitreten',()=>connect(url,token,true))
}
if(cfg)poll();setInterval(()=>poll(),8000);

