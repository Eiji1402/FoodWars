const shade=c=>tone(c,.72);
function shoe(n,p,z){
 const k=p.shoe,upper=k===1?blend(colors[p.bottom],'#853c1b',.36):k===4?colors[p.color]:k===2?blend(colors[p.color],cream,.36):cream,sole=colors[p.sole],trim=p.top===4?'#5c563c':colors[p.color],boot=k===1||k===3;
 const shoe=group(n);shoe.rotation.y=.60*z;shoe.scale.set(1.04,1.15,1.12);
 // Sculpted toe box, outsole, raised tongue, heel collar, piping, laces.
 loft(shoe,sole,[[0,24,39,9],[1.3,27,42,10],[4,28,43,10],[9,27.8,43,10],[11,26,41,10]],0,25);
 loft(shoe,upper,[[9,26.8,42,10],[14,27,41,10],[19,26,39,9],[24,24,37,8],[28,22,32,3],[34,21,24,0],[boot?45:37,20,20,-2],[boot?47:38,13,16,-2]],cloth,24);
 loft(shoe,k===1?'#50372b':upper,[[boot?40:32,22,23,-2],[boot?45:36,22.3,22.5,-2],[boot?48:38,20,20,-2]],cloth);
 const edge=k===1?'#523526':blend(sole,'#b48460',.38);
 loop(shoe,edge,0,9,10,27.2,42.6,1,cloth,PI/2);
 if(k!==4){
 for(let j=0;j<4;j++){
 let y=23+4*j,f=42-5.1*j;
 tube(shoe,k===1?cream:trim,[[-12,y-1,f-4],[-6,y+.8,f],[5,y+.8,f],[12,y-1,f-4]],2.04,cloth,7,6)
 }
 for(const v of sides){
 const x=v*25;
 tube(shoe,trim,[[x*.8,13,33],[x,17,21],[x*.98,24,11],[x*.89,31,2]],k===2?4:2.4,cloth,8);
 if(k===3||k===0)tube(shoe,trim,[[x*.99,12,22],[x*1.03,18,11],[x*.92,27,0]],2,cloth,7);
 }
 }
 if(k===2)ell(shoe,trim,0,11,-29,22,8,7,cloth)
}
function makeLeg(root,p,z){
 const skin=skins[p.skin],trouser=colors[p.bottom],k=p.pants,short=k===4,bag=k===1||k===2||k===5;
 const leg=group(root),thigh=group(leg),shin=group(leg),ankle=group(leg),knee=group(leg),w=bag?30:26;
 // The anatomical segments run under the garments and overlap at each joint.
 for(const b of [thigh,shin])loft(b,skin,[[0,15,16],[.52,16,16],[1,14,15]],skinMat,10);
 ell(knee,short?skin:trouser,0,0,0,short?17:w-.42,short?17:21,short?18:27.5,short?skinMat:cloth,16);
 loft(thigh,trouser,[[-.16,29,25],[0,31,31],[.26,w+4,32],[.65,w+1,28],[.86,w+.4,28],[.98,w+.7,28],[1.08,w-1,26],[1.08,.04,.04]],cloth);
 if(short){
 loft(shin,cream,[[.31,16,17],[.37,17,18],[.43,16.9,18],[1.05,15.5,17]],cloth);
 loft(shin,colors[p.color],[[.42,17,18.3],[.49,17,18.3]],cloth)
 }else{
 const width=k===3?19:w-1;
 loft(shin,trouser,[[-.11,w-1,26],[0,w,28],[.11,w+.62,28],[.19,w,26],[.55,w,26],[.58,width+1,27],[.6,width-1,24],[.65,width,25],[.71,width-1,24]],cloth,20,([x,y,z],a,i)=>[x,y+(i>=5?.013*sin(a+1.3*i):0),z]);
 loft(shin,k===0?blend(trouser,cream,.32):tone(trouser,1.08),[[.585,width+.3,26],[.61,width+2.6,27.6],[.764,width+2.6,27.6],[.79,width+1,26],[.79,.04,.04]],cloth,20);
 loft(shin,cream,[[.64,17,17],[1.12,15.6,16.8]],cloth);
 if(k===3)for(const part of [thigh,shin])loft(part,cream,[[0,3,3,7,z*(part===thigh?28:25)],[.75,3,3,7,z*(part===thigh?25:20)]],cloth,8);
 }
 if(k===2){
 const pouch=group(thigh,z*24,.6,14);pouch.rotation.y=z*.61;
 loft(pouch,trouser,[[-.24,13,8],[-.2,17,11],[.21,17,11],[.24,14,9]],cloth,12);
 loft(pouch,shade(trouser),[[-.25,17,12],[-.12,17,13]],cloth,12)
 }
 shoe(ankle,p,z);
 return {thigh,shin,knee,ankle,z}
}
function jacket(root,p,chef=false){
 const top=p.top,col=colors[p.color],skin=skins[p.skin],pull=top===0||top===9||top===4;
 const vest=top===2||top===3||top===4||top===6||top===10,tee=top===7||top===11;
 const f=top===4?fleece:cloth,sh=shade(col),rib=blend(col,white,.16);
 const size=top===4?1.09:1;
 // Torso, neck and underlayer are continuous from waist to jaw.
 loft(root,skin,[[-18,33,23],[30,39,32],[77,41,28],[95,25,24],[102,23,21],[142,23,21],[142,.1,.1]],skinMat);
 const body=group(root);body.scale.x=size;
 const fc=top===5?cream:col;
 loft(body,fc,[[-17,50,37],[-14,54,41],[1,55,43],[7,53,42],[13,56,44],[22,56,44],[51,50,40],[70,55,40],[83,54,38],[91,44,34],[97,30,30],[99,20,21]],f,32,([x,y,z],t,i)=>[x,y+(i===4?3*sin(3*t):0),z]);
 if(top!==5){
 loft(body,top===4?cream:tone(col,.94),[[-18,51,38],[-16,55,42],[-3,55,43],[0,54,42]],cloth,30);
 if(top===1||top===2||top===6){
 for(let i=0;i<34;i++){const t=TAU*i/34;stitch(body,rib,[[54*sin(t),-12,41*cos(t)],[55*sin(t),-3,43*cos(t)]],.82)}
 }
 }
 const collar=pull?col:top===5?cream:rib;
 if(pull){
 ell(body,top===4?'#493430':col,0,86,-23,58,27,35,cloth,22);
 for(const z of sides)tube(body,top===4?'#493430':col,[[0,86,33],[z*24,96,26],[z*45,101,5],[z*46,100,-18],[z*22,98,-35]],12,cloth,12);
 }else loft(body,collar,[[89,32,30],[94,35,32],[104,32,30],[106,25,24]],cloth,27);
 if(vest||top===9||top===8){
 const tank=top===4?'#38282b':top===8||top===9?sh:cream,w=top===9||top===8?1.2:20;
 loft(body,tank,[[-15,w,3,42],[12,w-1,4,43],[51,w-1,4,40],[82,w+2,5,37],[98,w+4,6,30]],cloth);
 for(const z of sides){
 tube(body,top===4?cream:tone(col,1.06),[[z*w,-9,41],[z*w,21,43],[z*w,54,38],[z*(w+1),82,36],[z*30,94,23]],3.3,cloth);
 if(top===3||top===10){
 const collar=group(body,z*28,84,36);collar.rotation.z=z*.46;
 ell(collar,tone(col,1.16),0,0,0,11,19,4,cloth);
 }
 if(vest&&z===1){
 const pocket=group(body,32,48,33);pocket.rotation.y=.44;
 loomPocket(pocket,top===4?'#65593c':sh,12,14);
 ell(pocket,gold,0,7,5,2,2,2,metal,8)
 }
 }
 if(vest)for(let y=2;y<85;y+=19)ell(body,top===2?cream:gold,-w,y,45-y*.063,2.4,2.4,2.4,metal,8)
 }
 if(pull){
 for(const z of sides){
 tube(body,cream,[[z*16,92,44],[z*16,80,45],[z*18,64,46],[z*20,53,46]],2.6,cloth);
 ell(body,cream,z*20,52,46,3.8,4.7,3.6,cloth,9)
 }
 if(top===0){
 loft(body,tone(col,1.03),[[2,31,6,41],[4,36,8,41],[12,35,9,41],[29,23,8,41],[31,22,7,41]],cloth);
 for(const z of sides)stitch(body,rib,[[z*32,7,44],[z*20,28,46],[z*10,29,46]],1.25)
 }}
 if(top===0||top===1||top===9){
 for(let i=0;i<36;i++){
 const a=i/36*TAU;
 stitch(body,tone(col,1.14),[[53*sin(a),-12,41*cos(a)],[55*sin(a),-3,43*cos(a)]],.67)
 }
 }
 if(top===5||chef){
 const c=chef?'#fffbf5':col;
 loft(body,c,[[-19,56,46],[5,57,47],[20,57,48],[43,49,46],[59,47,45],[61,46,44]],cloth);
 loomPocket(group(body,0,31,47),chef?col:shade(col),20,15);
 for(const z of sides){
 tube(body,c,[[z*27,45,38],[z*29,78,36],[z*36,94,19],[z*34,97,-16],[z*32,80,-31],[z*25,36,-38]],8,cloth,12);
 ell(body,gold,z*28,55,41,4,4,4,metal,10)
 }}
 if(top===7||top===11){
 ell(body,top===7?white:shade(col),0,51,42,22,22,3,cloth,22);
 for(const z of sides)ell(body,top===7?col:cream,z*7,55,45,2.2,4,1);
 tube(body,top===7?col:cream,[[-9,48,45],[0,42,46],[9,48,45]],1.6)
 }
 if(top===8||top===11)for(const z of sides)tube(body,cream,[[z*30,94,17],[z*47,80,22],[z*52,63,12]],2.4,cloth);
 if(top===2||p.extra===3){
 tube(body,p.extra===3?charcoal:cream,[[38,96,29],[23,72,48],[0,49,53],[-33,12,47],[-59,-6,26]],5,cloth,10);
 const bag=group(body,-55,-7,31);bag.rotation.z=-.42;loomPocket(bag,p.extra===3?charcoal:cream,17,25)
 }
 if(p.extra===4)tube(body,gold,[[-28,95,34],[-21,63,44],[0,48,56],[21,63,44],[28,95,34]],2.8,metal);
 if(top===1)for(let i=-5;i<=5;i++){
 const x=i*7,d=Math.sqrt(1-(x/54)**2);
 stitch(body,tone(col,1.10),[[x,0,42*d],[x,16,44*d],[x,51,40*d],[x,80,39*d]],1.15)
 }
}
function loomPocket(o,c,w,h){
 loft(o,c,[[-h,w*.78,3],[-h*.86,w,5],[h*.94,w,5],[h,w*.92,4]],cloth,16);
 stitch(o,blend(c,white,.3),[[-w*.94,h*.7,2],[0,h*.68,5],[w*.94,h*.7,2]],.94)
}

function makeArm(root,p,z){
 const k=p.top,skin=skins[p.skin],c=k===5?cream:colors[p.color],f=k===4?fleece:cloth;
 const tee=k===7||k===11,w=tee?14:k===4?25:22;
 const bicep=group(root),forearm=group(root),elbow=group(root),palm=group(root);
 for(const part of [bicep,forearm])loft(part,skin,[[-.1,13,13],[0,14,14],[.5,13,13],[1.11,11,11],[1.11,.04,.04]],skinMat,13);
 loft(bicep,c,[[-.29,.1,.1],[-.2,17,17],[-.06,22,22],[.1,24,24],[.31,23,23],[.5,22,22],[tee?.58:.93,tee?21:w,tee?21:w],[tee?.62:1.04,tee?17:w,tee?17:w],[tee?.62:1.04,.04,.04]],f,18);
 ell(elbow,tee?skin:c,0,0,0,w,w,w,tee?skinMat:f,14);
 if(!tee){
 loft(forearm,c,[[-.05,w,w],[.2,w+1,w+.3],[.34,w-1,w-.5],[.49,w+1,w+1],[.61,w,w],[.69,w-2,w-2],[.76,w-1,w-1],[.81,17,17]],f,18);
 loft(forearm,tone(c,.92),[[.76,16,16],[.8,18,18],[.97,16,16],[1,14,14],[1,.04,.04]],cloth,18);
 if(k===2||k===6||k===8)loft(forearm,cream,[[.83,18.3,18.3],[.87,17.8,17.8]],cloth);
 }
 if(p.extra===2&&z===-1){
 loft(forearm,charcoal,[[.91,17,17],[1.03,17,17]],0);
 ell(forearm,gold,0,.98,17,8,.113,4,metal)
 }
 // Separate thumb, four knuckles and movable finger joints. Local +Y is the finger direction.
 ell(palm,skin,0,10,0,14.4,17,10.6,skinMat,16);
 const fingers=[];
 for(let i=0;i<4;i++){
 const x=(i-1.5)*6.8,len=[21,24,23,17.4][i],kn=group(palm,z*x,17,0),tip=group(kn,0,len*.52,0);
 ell(kn,skin,0,len*.26,0,3.98,len*.32+2,4.52,skinMat,9);
 ell(tip,skin,0,len*.22,0,3.7,len*.30+1.4,4.2,skinMat,9);
 fingers.push({kn,tip,x})
 }
 palm.scale.set(1.12,1.08,1.1);const thumb=group(palm,-z*9,8,2);
 tube(thumb,skin,[[0,0,0],[-z*4,5,2],[-z*8,11,5]],t=>6-t*1.6,skinMat,9);
 ell(thumb,skin,-z*8,11,5,4.4,4.4,4.4,skinMat,9);
 return {z,bicep,forearm,elbow,palm,thumb,fingers}
}
function mug(root){
 const cup=group(root);
 loft(cup,cream,[[-15,12,12],[-12,16,16],[12,17,17],[15,16,16],[15,14,14]],0,22);
 ell(cup,'#64301b',0,14,0,14.6,.6,14.6,0,18);
 loop(cup,cream,0,15,0,15.7,15.7,1.3,0,PI/2);loop(cup,cream,-17,0,0,9,10,2.4);
 return cup
}
function rig(p,chef=false,lod=1){
 detail=lod;
 const model=group(),root=group(model),hips=group(root),chest=group(root);
 const face=makeHead(root,p,chef);
 const skin=skins[p.skin],pants=colors[p.bottom];
 ell(hips,skin,0,1,0,41,17,22,skinMat);
 loft(hips,pants,[[-22,22,10],[-18,38,19],[-13,47,24],[-6,52,28],[0,53,33],[14,52,35],[22,49,34]],cloth,28);
 loft(hips,'#573426',[[7,53,37],[16,52,37]],cloth,24);
 ell(hips,gold,0,11,37,8,5.6,2,metal,12);
 
 jacket(chest,p,chef);
 const legs=sides.map(z=>makeLeg(root,p,z)),arms=sides.map(z=>makeArm(root,p,z)),cup=mug(root);cup.visible=false;
 detail=1;
 return {model,root,hips,chest,face,legs,arms,cup,chef}
}
function hinge(a,b,pole,lenA,lenB){
 const vec=b.clone().sub(a),d=Math.max(.01,vec.length());vec.normalize();
 const v=pole.clone().addScaledVector(vec,-vec.dot(pole)).normalize();
 const u=clamp((lenA**2-lenB**2+d*d)/(2*d),.14*d,.86*d);
 return a.clone().addScaledVector(vec,u).addScaledVector(v,Math.sqrt(Math.max(0,lenA*lenA-u*u)))
}
function reach(arm,A,B,pole,angle,yaw,fold,point=false){
 const {z,bicep,elbow,forearm,palm,thumb,fingers}=arm;
 const P=hinge(A,B,pole,58,56);
 align(bicep,A,P);elbow.position.copy(P);align(forearm,P,B);
 palm.position.copy(B);palm.rotation.set(.16*fold,yaw,angle,'ZXY');
 thumb.rotation.z=z*fold*(-1.16);
 for(const [i,{kn,tip,x}] of fingers.entries()){
 const grip=point&&i===0?0:fold;
 kn.rotation.z=-z*.026*x*(1-grip);kn.rotation.x=grip*1.26;tip.rotation.x=grip*1.41
 }
}

