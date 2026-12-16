// Motion controller. IK end effectors are solved in common stage coordinates.
// Linear targets are smoothed independently so the heel remains planted.
function cachedPortrait(p){
 return cached('face.'+JSON.stringify(p),()=>{const image=new Image();image.src=thumb(p,'hair');return image})
}
function thumb(p,k){
 const n=group();detail=.72;
 let s=1.07,y=136;
 if(['hair','beard','glasses'].includes(k)){
 const face=makeHead(n,p);face.h.rotation.y=.095;expression(face,1,0);
 if([1,5,9,12,23,24,32,33,37,41,42].includes(lookValue(p,'hair'))){s=1.02;y=142}
 if([3,7,14,18,20,21,22,27].includes(lookValue(p,'hair'))){s=.95;y=99}
 }else{
 const chest=group(n);jacket(chest,p);s=1.52;y=188;
 for(const z of sides){
 const arm=makeArm(n,p,z);
 reach(arm,V(z*44,77,0),V(z*73,-11,12),V(z*.2,-.3,-1),z*2.9,0,.7);arm.palm.visible=false
 }
 }
 detail=1;
 return present(n,300,232,s,150,y).toDataURL()
}
function shadowAt(g,x,y,w,k=1){
 g.save();g.globalAlpha*=k;pool(g,x,y,w,8,'#551c09c0','#7e341966','#63261100');pool(g,x,y-1,w*.77,4,'#501805d9','#66271688','#68291600');g.restore()
}
let stampNow=0;
function bodyPose(a,time,i,mov,L,dir,u,age){
 const p=a.p,win=a.win,chef=!!(win&&result.mode===4),t=time+a.seed,s=a.s;
 const seconds=a.lastFrame==null?1:Math.min(.25,stampNow-a.lastFrame);
 a.lastFrame=stampNow;
 const easeValue=(key,val,rate=12)=>{
 if(!a.values)a.values=Object.create(null);
 let prev=a.values[key]??val;
 return a.values[key]=pref.calm?val:mix(prev,val,1-Math.exp(-seconds*rate))
 };
 const wave=mov==='wave'?L:0,talk=['talk','answer','point'].includes(mov)?L:0;
 const coffee=mov==='coffee'?L:0,clap=mov==='clap'?L:0;
 const dance=mov==='dance'?L:0,laugh=mov==='laugh'?L:0,bow=mov==='bow'?L:0,nap=mov==='nap'?L:0;
 const cheer=mov==='cheer'?L:0,surprise=['surprise','stretch'].includes(mov)?L:0;
 const beat=sin(t*5.2),breath=pref.calm?0:sin(t*2.04),nod=sin(u*5.35);
 let high=mov==='five'?(win?(pref.calm?1:ease(u,.17,.79)*(1-.96*pulse(u%7.5,4.14,4.83,6.42,7.17))):pulse(u,.21,.9,1.93,2.6)):0;
 const sip=coffee*pulse(u%7.5,3.2,4.06,4.73,5.56);
 if(!a.rig||chef!==a.rig.chef)a.rig=rig(p,chef,editing?1.19:hw?1:actors.length>10?.52:.73);
 const {model,root,hips,chest,face,legs,arms,cup}=a.rig;
 const tall=[1,1.025,1,.959][p.build],wide=[1,.98,1.058,.946][p.build];
 const air=run&&run.lift===i?run.height*99:0;
 model.rotation.x=.088;
 root.rotation.y=editing?turnNow:0;
 root.scale.set(wide,tall,1);
 const yaw=easeValue('yaw',editing?.07:dir*(.15+.12*high+.08*talk));
 const flex=easeValue('flex',bow*11+nap*6+talk*1.6*nod+dance*(6+5*beat)+laugh*(3+3*nod)+clap*1.5*nod);
 const hip=easeValue('hip',dir*(3+6*high)+dance*8*beat+breath*1.4);
 const tilt=easeValue('tilt',-dir*(.02+.055*high)+.09*dance*beat-.03*dir*wave);
 const base=158-flex;
 hips.position.set(hip,base,0);hips.rotation.y=yaw*.44;
 chest.position.set(hip,base+8+1.35*breath,0);chest.rotation.set(.16*bow,yaw,tilt,'YXZ');
 chest.scale.y=1+.009*breath;
 const headYaw=easeValue('look',editing?.085:dir*(.21+.28*high+.22*talk+.15*wave)+.045*sin(t*1.1));
 const lookUp=easeValue('pitch',-.15*high-.065*wave+.2*nap+.22*bow+.075*talk*nod-.04*laugh*nod+.09*sip);
 const roll=easeValue('roll',-tilt*.46+dir*(high*.114+wave*.15)+.04*talk*nod+nap*.24+.015*breath+.055*laugh*nod);
 const head=face.h;
 head.position.set(hip-tilt*118,base+202+breath*1.6-bow*8-nap*5,4+20*bow);
 head.rotation.set(lookUp,headYaw,roll,'YXZ');
 const blink=(time*(1+(i%5)*.021)+a.seed*1.7)%4.67;
 const o=pref.calm?1:1-pulse(blink,.012,.075,.105,.174);
 const joy=easeValue('joy',editing?.02:clamp(high*.99+wave*.82+clap*.78+cheer*.94+laugh*(.83+.16*nod)+coffee*.69-sip*.68+dance*.98+surprise*.74+talk*(.48+.38*sin(11*u))+(p.mouth===3?.46:0)));
 expression(face,Math.min(o,1-nap-high*(dir<0?.98:0)-laugh*.92-clap*pulse(u%3,.73,.85,1.28,1.48)),joy,mov==='wink'?L:0);
 const g=paint;
 g.save();g.translate(a.x,a.y);g.scale(s,s);
 pool(g,0,0,135,17,'#7434196e','#88412034','#86451700');
 for(const {z,ankle,shin,thigh,knee} of legs){
 const lift=easeValue('kick'+z,high*(dir<0&&z===1?1:0)+dance*Math.max(0,z*beat)*.49);
 const x=z*(34+(editing&&z===-1?17:0)+(win&&z===-1&&dir===1?22:0)+lift*56);
 ankle.position.set(x,88*lift,-40*lift);
 ankle.rotation.set(.44*lift,0,-z*.99*lift);
 const A=V(z*21,0,0).applyAxisAngle(Y,hips.rotation.y).add(hips.position),B=V(0,29,0).applyQuaternion(ankle.quaternion).add(ankle.position);
 const K=hinge(A,B,V(-z*.08-z*1.24*lift,-.5*lift,1),67,66);
 align(thigh,A,K);align(shin,K,B);knee.position.copy(K);
 const foot=ankle.position.clone().multiply(root.scale).applyQuaternion(root.quaternion);
 shadowAt(g,foot.x,-foot.z*.088+1,48,clamp(1-lift-air/43))
 }
 cup.visible=false;
 for(const arm of arms){
 const z=arm.z,inside=z===dir;
 const A=V(z*44,77,0).applyQuaternion(chest.quaternion).add(chest.position);
 let B=V(z*64+hip,152-flex,16),angle=-z*2.87,yawHand=z*.61,fold=.58;
 const to=(x,y,d,rotation,twist,grip,f)=>{
 if(f<=0)return;B.lerp(V(x,y,d),f);
 angle+=Math.atan2(sin(rotation-angle),cos(rotation-angle))*f;
 yawHand=mix(yawHand,twist,f);fold=mix(fold,grip,f)
 };
 if(mov!=='rest'&&mov!=='watch')to(hip+z*48,base+23,45,z*2.21,z*.40,.88,.94);
 if(inside)to(A.x+z*(62+6*sin(5*u)),A.y+46+4*cos(4*u),70,-z*(.42+.3*sin(7*u)),0,0,wave);
 if(inside)to(A.x+z*61,A.y-5+sin(5*u)*8,42,-z*1.3,0,.65,talk);
 if(inside&&coffee)to(z*(41-10*sip),219+74*sip,66+26*sip,-z*.13,z*.76,.91,coffee);
 if(!inside)to(hip+z*52,205,61,-z*.26,-z*.4,.93,high);
 if(run?.r.mode===3&&run.holder===i){
 to(hip+z*38,225,68,z*.9,-z*.62,.32,.94)
 }
 if(inside&&high>0){
 const mate=win?actors.find(o=>o.win&&o!==a):a.mate;
 const contact=mate?(mate.x-a.x)/2:z*122*s;
 const x=(contact/s-z*10.3)/wide;
 to(x,346/tall,42,z*.017,-z*1.24,0,high)
 }
 to(z*(10.3+18*(.5+.5*cos(u*10.4))),223+cos(5*u)*3,77,z*.035,-z*1.48,.06,clap);
 to(hip+z*99,293+15*beat,37,-z*.54,0,0,surprise+dance);
 to(hip+z*62,202+5*nod,51,-z*.51,z*.4,.93,cheer);
 const oldAngle=a.values['r'+z]??angle;
 angle=oldAngle+Math.atan2(sin(angle-oldAngle),cos(angle-oldAngle));
 const R=easeValue('r'+z,angle,19),tw=easeValue('tw'+z,yawHand,16),grip=easeValue('grip'+z,fold,19);
 for(const axis of ['x','y','z'])B[axis]=easeValue('p'+axis+z,B[axis],18);
 reach(arm,A,B,V(z*.87,-1,-.51),R,tw,grip,mov==='point');
 if(inside&&coffee>.25){
 cup.visible=true;cup.position.set(B.x-z*24,B.y+11,B.z+5);cup.rotation.set(-sip*.34,inside&&z===1?PI:0,0);
 cup.scale.setScalar(ease(coffee,.25,.85))
 }
 }
 // Re-render this model at display resolution, with extra samples for clean silhouettes.
 if(hw){
 try{hw.draw(model,a.x,a.y-air*s,s)}catch(error){softwareFallback(error)}
 }
 if(!hw){
 const scale=Math.min(2.27,Math.max(.32,s*(editing?1.64:canSplit?1.54:1.17))),w=Math.ceil(342*scale),height=Math.ceil(528*scale);
 if(!editing)cpuRequest(a,w,height,scale);
 const frame=!editing&&canSplit&&a.photo?a.photo:present(model,w,height,scale,w/2,height-10*scale);
 g.drawImage(frame,-w/(2*scale),10-height/scale-air,w/scale,height/scale);
 }
 g.restore();
 if(!win&&mov&&a.say&&time<a.until&&!run&&!editing&&L>.52&&age>=0)bubble(a.x,Math.max(21,a.y-s*465),a.say)
}

