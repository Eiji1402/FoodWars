const canvas=$('#people'),paint=canvas.getContext('2d'),effects=$('#fx'),ctx=effects.getContext('2d');
let actors=[],editing=false,turn=0,run=null,result=null,W,H,dpr,stage=$('#stage'),ticks=0,last=0,actionAt=0,viewId=0,turnNow=0,readyArt=false,burst=-1e5,sceneTime=0;
function fit(){
 W=stage.clientWidth;H=stage.clientHeight;if(!W||!H)return;
 dpr=Math.min(Math.max(hw?1.84:1.55,devicePixelRatio||1),2,2700/W,5600/H);
 for(const [el,c] of [[canvas,paint],[effects,ctx]]){
 if(el.width!==Math.round(W*dpr))el.width=Math.round(W*dpr);if(el.height!==Math.round(H*dpr))el.height=Math.round(H*dpr);c.setTransform(dpr,0,0,dpr,0,0);c.imageSmoothingQuality='high'
 }
 layout()
}
function gridCount(n,width){return width<720?Math.min(n,width>=340?3:2):Math.min(n,Math.max(6,Math.floor(width/166)))}
function layout(){
 const floor=$('#shadows');floor.replaceChildren();
 let n=actors.length;if(!n)return;
 let cols=editing?1:gridCount(n,W),rows=Math.ceil(n/cols);
 let ordered=actors.slice();const wins=result?.ids.map(id=>ordered.find(a=>a.p.id===id));
 if(wins?.length===2&&wins.every(Boolean)){
 const rest=actors.filter(a=>!wins.includes(a));rest.splice(rows===1?Math.floor((n-2)/2):Math.max(0,Math.floor((cols-2)/2)),0,...wins);ordered=rest
 }
 const rowH=H/rows;stage.style.setProperty('--unit',rowH+'px');
 for(let row=1;row<=rows&&rows>1;row++){
 const board=document.createElement('div');board.className='riser';
 board.style.top=(row*rowH-32-rowH*.105)+'px';board.style.height=(rowH*.105+30)+'px';floor.append(board)
 }
 ordered.forEach((a,i)=>{
 const row=Math.floor(i/cols),count=Math.min(n-row*cols,cols),slot=W/count;
 let scale=Math.min((rowH-(rows===1?Math.max(49,H*.14):31))/506,slot/228),x=W/2+(i%cols-(count-1)*.5)*Math.min(slot,scale*272),y=(row+1)*rowH-(rows===1?Math.max(47,H*.143):32);
 const isWinner=!!wins?.includes(a);
 if(editing){scale=Math.min(W/408,H/([1,5,9,23,24].includes(lookValue(a.p,'hair'))?(a.p.build===1?617:601):582));y=H*.84;x=W*.5}
 else if(n===6&&rows===1){
 const points=[.112,.257,.42,.58,.751,.895];x=W*points[i];scale=Math.min(H/628,W/1540);
 if(H<390)scale=Math.min(scale,(H-51)/468);
 }else if(rows===1&&n<=4){scale=Math.min(scale,H/586)}
 if(!editing&&wins?.length===2&&isWinner){
 const z=wins[0]===a?-1:1;
 const mid=W/2-(cols%2?Math.min(slot,scale*272)/2:0);
 x=mid+z*scale*Math.min(124,slot/scale*.5);
 if(rows===1&&n===6)x=W/2+z*scale*126
 }
 a.x=x;a.y=y;a.s=scale;a.row=row;a.index=i;a.win=isWinner;
 a.tag.style.maxWidth=Math.max(24,slot-3)+'px';a.tag.classList.toggle('winner',isWinner);a.tag.classList.toggle('tiny',slot<105||rows>1);
 a.tag.style.display=editing?'none':'';a.tag.style.left=x+'px';a.tag.style.top=y+Math.max(5,Math.min(11,scale*10))+'px'
 })
}
function mount(list,edit=false){
 releaseOld();++viewId;$('#labels').replaceChildren();actors=[];editing=edit;turnNow=turn;stage=edit?$('#studio'):$('#stage');
 for(const el of [$('#shadows'),canvas,...(hw?[glSurface]:[]),$('#labels'),effects])stage.append(el);
 if(!edit){
 let columns=gridCount(list.length,stage.clientWidth||innerWidth)||1,rows=Math.ceil(list.length/columns);
 stage.style.setProperty('--min',rows>1?Math.max(395,rows*Math.max(191,Math.min(392,stage.clientWidth*.3))+15)+'px':'0px');
 stage.classList.toggle('many',rows>1)
 }
 for(const [i,p] of list.entries()){
 const a={p,seed:i*1.833,tag:document.createElement('button'),rig:null};
 actors.push(a);a.tag.className='tag';a.tag.textContent=p.name;a.tag.title=p.name+' bearbeiten';a.tag.onclick=()=>!run&&editor(p);
 $('#labels').append(a.tag)
 }
 fit();sceneTime=ticks;actionAt=ticks+(result?5.8:1.67);
}
function light(x,y,s,g=paint){
 g.save();g.globalCompositeOperation='screen';g.translate(x,y);
 const height=Math.min(y+2,s*560);
 const l=g.createLinearGradient(-130*s,0,130*s,0);
 ['#ffcf3200','#ffd73c36','#ffe476a1','#fff996aa','#fed34135','#ffc54900'].forEach((v,i)=>l.addColorStop(i/5,v));
 g.fillStyle=l;g.beginPath();g.moveTo(-43*s,-height);g.lineTo(43*s,-height);g.lineTo(183*s,4);g.lineTo(-183*s,4);g.fill();
 g.filter='none';pool(g,0,-height*.7,s*103,height*.8,'#ffec5490','#ffde3440','#ffd23200');g.restore();
 g.save();g.translate(x,y-1);g.scale(s,s);pool(g,0,0,150,29,'#fffbb0ed','#ffdf32c9','#ffd24800');
 g.shadowColor='#fed92c';g.shadowBlur=15;ring(g,0,0,99,13,'#fffba7',9);ring(g,0,0,98,12,'#fffde5',4);g.restore()
}
function trigger(a,action,delay=0,side=1,say='',duration=3.1){
 Object.assign(a,{action,begin:ticks+delay,until:ticks+delay+duration,side,say})
}
let pairNo=0;
function act(){
 if(!actors.length||editing||pref.calm||run)return;
 const list=actors.filter(a=>!a.win&&!(ticks<a.until)).sort((a,b)=>a.index-b.index);
 if(!list.length)return;
 const choices=list.filter((a,i)=>list[i+1]?.row===a.row&&list[i+1].x-a.x<283*a.s);
 if(choices.length&&pairNo%3!==2){
 const a=choices[rand(choices.length)],b=list[list.indexOf(a)+1],k=pairNo%7;
 const pair=[
 ['talk','answer','Pasta?','Gerne!'],['five','five','',''],['wave','wave','',''],['dance','dance','',''],['point','laugh','Du bist dran!','Ich?'],['bow','bow','',''],['coffee','coffee','','']
 ][k];const delta=k===1?0:k===0?.85:.34;
 trigger(a,pair[0],0,1,pair[2]);trigger(b,pair[1],delta,-1,pair[3]);a.mate=b;b.mate=a
 }else{
 const a=list[rand(list.length)];const m=rand(2)?a.p.mood:rand(11);
 trigger(a,['nap','stretch','coffee','laugh','wave','talk','dance','surprise','wink','point','bow'][m],0,a.x>W/2?-1:1,['Zzz …','','','','','Pizza?','','','','',''][m])
 }
 pairNo++
}
function pose(a,time,i){
 const p=a.p,g=paint,seed=a.seed,stageT=time-sceneTime,t=time+seed,age=time-(a.begin??-50);
 const focus=run?.focus.includes(i),win=a.win,sign=win?(result.ids[0]===p.id?1:-1):(a.side||1),endTime=(performance.now()-burst)/1000;
 let mov='',u=0,L=1,dir=a.index%2===0?1:-1;
 if(!pref.calm){
 if(editing){mov='wave';u=(stageT+.78)%8;L=(.965+.035*sin(2.4*u))*(1-pulse(u,4.24,5.1,6.65,7.61))}
 else if(run){mov=focus?'surprise':'watch';u=t;L=1;dir=run.holder===i?dir:Math.sign((actors[run.holder]?.x||a.x)-a.x)}
 else if(win){mov='five';u=endTime;L=1;dir=sign}
 else if(result&&!(age>=0&&time<a.until)){mov=['wave','coffee','clap','laugh','cheer','clap'][a.index%6];u=endTime+seed*.1;dir=a.index===1&&actors.length>3?-1:a.x>W/2?-1:1;L=.982+.018*sin(t*2.35)}
 else if(age>=0&&time<a.until){mov=a.action;dir=sign;u=age;L=pulse(age,0,.42,a.until-a.begin-.46,a.until-a.begin)}
 else if(stageT<3.42){mov=['wave','coffee','talk','answer','laugh','clap'][a.index%6];L=1-ease(stageT,2.7,3.42);u=stageT+.42}
 else{mov=['pocket','coffee','pocket','rest','pocket','rest'][a.index%6];L=1;u=t}
 }else if(win){mov='five';dir=sign;u=1.5}
 bodyPose(a,time,i,mov,L,dir,u,age)
}
function bubble(x,y,label){
 const c=ctx;c.save();c.font='900 14px Nunito, sans-serif';let width=c.measureText(label).width+24;
 x=Math.max(width/2+3,Math.min(W-width/2-3,x));c.fillStyle='#fffcf6';c.beginPath();c.roundRect(x-width/2,y-15,width,30,16);c.fill();c.fillStyle='#381c31';c.textAlign='center';c.fillText(label,x,y+5);c.restore()
}
function stamp(kind,x,y,s,r=0){
 const c=ctx;
 c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);c.lineWidth=.043;c.lineCap='round';
 function oval(x,y,w,h,color){c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fillStyle=color;c.fill();c.strokeStyle='#4a251f';c.stroke()}
 if(kind==='hat'){
 oval(0,0,.4,.32,'white');oval(-.33,.06,.265,.255,'white');oval(.33,.06,.265,.255,'white');
 c.fillStyle='white';c.fillRect(-.37,.04,.74,.53);c.strokeRect(-.37,.285,.74,.26);
 }else if(kind==='claw'){
 c.strokeStyle='#443243';c.lineWidth=.079;c.beginPath();c.moveTo(0,-50);c.lineTo(0,0);c.stroke();
 for(const i of sides){c.beginPath();c.moveTo(0,0);c.lineTo(i*.49,.361);c.lineTo(i*.341,.76);c.stroke()}
 oval(0,0,.217,.217,'#ff952e')
 }else if(kind==='cup'){oval(.355,.053,.257,.219,'#fff6ee');c.fillStyle=white;c.fillRect(-.38,-.24,.77,.663);c.strokeRect(-.38,-.24,.77,.663);oval(0,-.214,.387,.11,'#8f5036')}
 else{oval(0,0,.523,.384,'#ffb94b');for(const i of sides)oval(i*.174,-.042,.035,.057,ink);oval(0,.119,.048,.067,'#ae4520')}
 c.restore()
}
function wheelFace(c,a,r){
 c.save();c.translate(r*.795,0);c.rotate(PI/2);c.scale(r*.00152,r*.00152);oval(c,0,0,105,105,'#fffaf3');c.drawImage(cachedPortrait(a.p),-126,-98,252,195);c.restore()
}
function wheel(q,idx){
 const n=actors.length,c=ctx,R=Math.min(W*.414,H*.355);let step=2*PI/n;
 c.save();c.fillStyle='#30132899';c.fillRect(0,0,W,H);c.translate(W/2,H*.555);c.save();c.rotate(-PI/2-step*(idx+.5)-6*PI*(1-q)**3);
 for(let i=0;i<n;i++){
 c.beginPath();c.moveTo(0,0);c.arc(0,0,R,0,step);c.fillStyle=['#ffd384','#dcb8ff','#bde5cd','#ffab85','#ffeab7','#c2d5ff'][i%6];c.fill();
 c.strokeStyle=white;c.lineWidth=2;c.stroke();c.save();c.rotate(step/2);
 if(n<=12)wheelFace(c,actors[i],R);c.fillStyle=ink;c.textAlign='right';c.textBaseline='middle';c.font='1000 '+Math.min(22,Math.max(8,step*R*.4))+'px Nunito';c.fillText(actors[i].p.name,(n<=12?.586:.93)*R,0,R*(n<=12?.383:.69));c.restore();c.rotate(step)
 }
 c.restore();c.beginPath();c.arc(0,0,R,0,PI*2);c.lineWidth=7;c.strokeStyle=white;c.stroke();
 c.fillStyle='#ff6514';c.beginPath();c.arc(0,0,R*.159,0,PI*2);c.fill();c.stroke();c.beginPath();c.moveTo(-18,-R-13);c.lineTo(18,-R-13);c.lineTo(0,-R+23);c.closePath();c.fill();c.stroke();c.restore()
}
function playDraw(){
 const elapsed=(performance.now()-run.begin)/1000,r=run.r,duration=pref.calm?.25:r.mode===1?6.6:5.2;
 if(elapsed>=duration){finish();return}
 const q=elapsed/duration*2,round=Math.floor(q),phase=q-round,n=actors.length,idx=actors.findIndex(a=>a.p.id===r.ids[round]),start=actors.findIndex(a=>a.p.id===r.ids[0]);
 const path=(1-phase)**2*(n+4),k=(idx+Math.floor(path))%n,cur=actors[k],prev=actors[(k+1)%n],f=path%1;
 run.holder=k;run.lift=-1;run.focus=phase>.72||r.mode===0?[k]:[];if(round===1&&r.mode!==1)run.focus.push(start);
 if(k!==run.old){run.old=k;fx(.027)}
 if(pref.calm)return;
 const s=cur.s*100,x=cur.x+(prev.x-cur.x)*f,y=cur.y+(prev.y-cur.y)*f;
 if(r.mode===1)wheel(phase,idx);
 if(r.mode===2){
 const drop=Math.min(1,Math.max(0,(phase-.64)*6));
 run.height=phase>.81?.32*sin((phase-.81)*PI/.19):0;
 if(phase>.81)run.lift=idx;
 stamp('claw',x,Math.max(7,y-s*(4.68-.71*drop+run.height)),s*.94)
 }
 if(r.mode===3)stamp('potato',x,y-s*(2.14+sin(f*PI)*1.48),s*.87,2*PI*f);
 if(r.mode===4)stamp('hat',x,Math.max(12,y-s*3.93)-sin(f*PI)*.38*s,s*1.079,sin(elapsed*9)*.21);
 if(round===1&&r.mode===4){const first=actors[start];stamp('hat',first.x,Math.max(s*.31,first.y-first.s*396),first.s*99)}
 if(r.mode===3){$('#notice').textContent=(round?r.names[0]+'  ·  ':'')+'Heiße Kartoffel!  '+Math.ceil(3*(1-phase));return}
 if(round!==run.round){run.round=round;$('#notice').textContent=round?'1. '+r.names[0]+'   ·   Wer kommt dazu?':'Wer ist zuerst dran?'}
}
function startShow(r){
 for(const a of actors){a.say='';a.until=0;a.mate=null}
 result=null;run={r,focus:[],begin:performance.now()};if(r.mode===1&&actors.length<=12)actors.forEach(a=>cachedPortrait(a.p));showResult();layout();$('#notice').hidden=false;$('#notice').textContent='Es geht los …';controls();fx(.092)
}
function finish(){
 if(!run)return;
 result=run.r;run=null;burst=performance.now();actionAt=ticks+5.25;layout();fx(.31);controls();showResult();
 if(!pref.calm){(hw?glSurface:canvas).animate([{opacity:.06},{opacity:1}],{duration:270,easing:'ease-out'});$('#announcement').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:420})}
}
function celebrate(){
 const t=(performance.now()-burst)/1000;
 const pair=actors.filter(a=>a.win);if(pair.length!==2)return;
 const [a,b]=pair,x0=(a.x+b.x)*.5,y0=a.y-a.s*391;
 const phase=t%7.5;
 const strength=pref.calm?1:t<.78?0:1-pulse(phase,3.34,4.23,6.92,7.23);
 if(strength&&result.mode!==4){
 ctx.save();ctx.translate(x0,y0);ctx.scale(a.s,a.s);ctx.globalAlpha=strength;
 const tones=['#ff8b0a','#ffda2e','#da40a2','#fffcee','#ff6406','#bb53cf','#fff24a'];
 for(let k=0;k<15;k++){
 const angle=(k-7)*.177,r=30+((k*47)%64)+(pref.calm?0:sin(2.42*t+k)*3);
 ctx.save();ctx.rotate(angle);ctx.translate(0,-r);ctx.rotate(.31*sin(k));ctx.fillStyle=tones[k%7];
 ctx.shadowColor='#fff7c0';ctx.shadowBlur=4;
 const sz=3+(k*7)%8;
 ctx.fillRect(-sz*.49,-sz,sz,sz*1.86);ctx.restore()
 }ctx.restore()
 }
 if(t>3.2||pref.calm)return;
 for(let i=0;i<102;i++){
 const k=t-.72;if(k<0)return;const x=x0+sin(93*i)*k*.245*W,y=a.y-a.s*362+H*(-k*(.19+.41*((37*i)%100/100))+.48*k*k);
 ctx.save();ctx.translate(x,y);ctx.rotate(i+t*5);ctx.fillStyle=colors[i%13];ctx.fillRect(0,0,6,12*cos(t*6+i));ctx.restore()
 }}

function tick(now){
 requestAnimationFrame(tick);
 if(!readyArt||document.hidden||now-last<(pref.calm&&!run?175:hw?14:22))return;
 ticks+=Math.min(.22,(now-last)/1000);last=now;stampNow=now/1000;
 if(!W||!H||($('#panel').open&&!editing))return;
 const box=stage.getBoundingClientRect();
 for(const a of actors)a.inView=editing||(a.y+box.top>-15&&a.y+box.top-505*a.s<innerHeight+15);
 
 ctx.clearRect(0,0,W,H);paint.clearRect(0,0,W,H);
 if(hw)try{hw.begin()}catch(error){softwareFallback(error)}
 turnNow=pref.calm?turn:mix(turnNow,turn,.32);
 if(ticks>actionAt){act();actionAt=ticks+3.89}
 if(run)playDraw();
 for(const [i,a] of actors.entries()){
 if(a.inView&&(a.win||(run?.r.mode===0&&run.focus.includes(i))))light(a.x,a.y,a.s)
 }
 for(const [i,a] of actors.entries())if(a.inView&&!a.win)pose(a,pref.calm?1:ticks,i);
 if(result){for(const [i,a] of actors.entries())if(a.inView&&a.win)pose(a,pref.calm?1:ticks,i);celebrate()}
 if(hw)try{hw.end()}catch(error){softwareFallback(error)}
}
let audio;
function fx(length){
 if(pref.quiet)return;
 try{
 audio??=new AudioContext();audio.resume();
 const buffer=audio.createBuffer(1,Math.floor(length*audio.sampleRate),audio.sampleRate),a=buffer.getChannelData(0);
 for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*.24*(1-i/a.length)**3;
 const f=audio.createBiquadFilter();f.frequency.value=length>.15?4700:1600;
 const b=audio.createBufferSource();b.buffer=buffer;b.connect(f);f.connect(audio.destination);b.start()
 }catch{}
}
