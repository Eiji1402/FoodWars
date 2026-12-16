function makeHead(root,p,chef=false){
 const h=group(root),skin=skins[p.skin],hair=dyes[p.dye],eyes=[],brows=[];
 h.scale.set([1,1.052,.96,1.06][p.face],[1,.968,1.05,.974][p.face],1);
 const jaw=t=>1+.075*Math.max(0,-t/80);
 const plane=(x,y)=>72*Math.sqrt(Math.max(.02,1-(x/(77*jaw(y)))**2-(y/80)**2));
 const S=rgb(skin);
 ell(h,skin,0,0,0,77,80,72,skinMat,38,(x,y,z)=>{
 x*=jaw(y);
 const blush=z>0?Math.exp(-((Math.abs(x)-43)**2/225+(y+29)**2/142))*.62:0;
 const shade=1-.12*ease(y,16,68);
 return [x,y,z,blend(tone(S,shade),p.skin>4?'#b23f38':'#fa644c',blush)]
 });
 for(const sign of sides){
 const ear=group(h,sign*74,-21,-1);ear.rotation.y=sign*.41;
 ell(ear,skin,0,0,0,16,19,12,skinMat);
 ell(ear,blend(skin,'#bc5235',.29),sign*2,0,9,8,11,3,skinMat);
 if(hasExtra(p,1)){loop(ear,gold,sign*4,-20,7,7,11,2.1,metal);ell(ear,gold,sign*4,-12,9,3,3,3,metal,8)}
 if(hasExtra(p,8))ell(ear,'#e2e8ef',sign*3,-8,12,3,3,2,metal,9);
 if(hasExtra(p,5))for(let k=0;k<4;k++){const x=sign*(34+5*k),y=-27+3*sin(k*2);ell(h,tone(skin,.62),x,y,plane(x,y),1.46,1.46,1.46,0,7)}
 const x=[27,26,25,26,29][p.eyes]*sign;
 const eye=group(h,x,-9,plane(x,-9)+1);eye.rotation.y=.31*sign;
 const w=[6.5,6.6,6.1,7.8,7.1][p.eyes],r=[10.2,10.6,8.2,12.4,11.8][p.eyes];
 ell(eye,'#210f1b',0,0,0,w,r,4.7,eyeMat,14);
 ell(eye,'#fff8ed',-1.6,4,4.1,1.72,2.07,1.1,0,8);
 ell(eye,'#ad6859',1.8,-5,3.83,.9,1.04,.7,0,7);
 if([1,4].includes(p.eyes)){
 for(let i=0;i<2;i++)tube(eye,charcoal,[[sign*(4-i*3),5+2*i,1],[sign*(7-i*3),6+2*i,1],[sign*(10-i*3),9+2*i,1]],t=>2.1-t*1.36)
 }
 const squint=group(h,x,-9,plane(x,-9)+1);squint.rotation.y=eye.rotation.y;
 tube(squint,charcoal,[[-9,-2,-.3],[-5,2,1],[0,3.5,1.7],[5,2,1],[9,-2,-.3]],t=>1.35+sin(t*PI)*1.02);
 eyes.push({eye,squint});
 const brow=group(h,x,[12,12,13,16][p.brow],plane(x,14)+2);
 brow.rotation.y=sign*.33;
 tube(brow,p.dye>=5?'#794535':tone(hair,.66),[[-13,0,-1],[-7,3,0],[1,4.5,1],[8,3,0],[13,1,-1]],t=>1+[2.6,4.3,1.45,2][p.brow]*Math.pow(sin(PI*t),.55),hairMat);
 if(p.brow===2)brow.rotation.z=.35*sign;
 brows.push(brow);
 }
 ell(h,blend(skin,'#fc7f56',.12),0,-20,69,5.2,4.3,4.2,skinMat,11);
 // Mouth follows the jaw surface, including the open smile.
 const mouth=group(h,0,-36,plane(0,-36)+1.8);mouth.rotation.x=.45;
 mouth.scale.x=[1,1.15,.88,1.06][p.mouth];
 const grin=group(mouth),smiling=group(mouth);
 tube(smiling,'#491921',[[-12,2,-1],[-8,-2,0],[0,-4,1],[8,-2,0],[12,p.mouth===2?5:2,-1]],t=>1.4+sin(t*PI)*.92);
 surface(grin,'#521322',22,9,(u,v)=>{
 const x=2*u-1,span=Math.sqrt(Math.max(.001,1-x*x)),low=6-19*span;
 return [14*x,mix(low,5+1.6*x*x,v),1.85-x*x+.5*sin(v*PI)]
 },0,true);
 ell(grin,'#fff7e2',0,3.25,2.5,10.8,2.36,1.05,0,16);
 ell(grin,'#ff746f',0,-8.32,2.24,7.57,3.25,1.32,0,14);
 if(lookValue(p,'beard'))facialHair(h,{...p,beard:lookValue(p,'beard')},plane);
 const glasses=lookValue(p,'glasses');
 if(glasses>=5)fashionGlasses(h,glasses);
 else if(glasses){
 const col=['',charcoal,'#633827','#211923','#e49d38'][p.glasses];
 for(const sign of sides){
 const f=group(h,sign*29,-8,76);
 f.rotation.y=sign*.12;
 if(p.glasses===2||p.glasses===3){
 const path=[[-23,9,0],[-21,15,0],[-15,17,0],[15,17,0],[22,15,0],[23,7,0],[21,-12,0],[16,-16,0],[-16,-16,0],[-21,-12,0],[-23,9,0]];
 tube(f,col,path,2.77,metal,9,35);
 if(p.glasses===3)surface(f,'#2b2232',16,8,(u,v)=>[44*(u-.5),31*(v-.5),1-3*(u-.5)**2],metal,true)
 }else loop(f,col,0,0,0,22.7,22.4,p.glasses===4?1.7:2.86,metal);
 tube(h,col,[[sign*51,-3,73],[sign*60,-2,64],[sign*75,0,18],[sign*78,-7,-4]],2.56,metal)
 }
 tube(h,col,[[-7,-5,78],[0,-1,80],[7,-5,78]],2.72,metal)
 }
 hairStyle(h,p,chef);
 if(chef||p.hat)headwear(h,p,chef);
 return {h,eyes,brows,grin,smiling}
}
function expression(face,open,joy,wink=0){
 face.eyes.forEach(({eye,squint},i)=>{let a=clamp(open-(i?wink:0));eye.visible=a>.18;eye.scale.y=Math.max(.08,a);squint.visible=!eye.visible});
 face.brows.forEach(b=>b.userData.base??=b.position.y);
 for(const b of face.brows)b.position.y=b.userData.base+joy*3;
 face.grin.visible=joy>.16;face.smiling.visible=!face.grin.visible;face.grin.scale.y=.25+.85*joy
}
function facialHair(h,p,plane){
 const c=tone(dyes[p.dye],.89),kind=p.beard;
 if(kind>=5){modernBeard(h,p,plane,c,kind);return;}
 if(kind!==3){
 const extent=kind===1?.55:1.73,deep=kind===4?24:kind===1?4:8;
 surface(h,c,36,14,(u,v)=>{
 const a=(u-.5)*extent*2,t=Math.abs(a)/extent;
 const upper=kind===1?-54+9*t:-51+51*Math.pow(t,1.28);
 const phi=mix(-1.64,Math.asin(upper/80),v);
 const r=cos(phi),y=80*sin(phi),d=4+3*sin(v*PI);
 return [(77*1.05+d)*r*sin(a),y-deep*(1-v)**2,(72+d)*r*cos(a)+1.4,tone(c,.98+.04*cos(a*33)+.09*v)]
 },hairMat,true);
 for(let i=-8;i<=8;i++){
 const a=extent*i/8,ph=kind===1?-.93:Math.asin((-51+51*(Math.abs(i)/8)**1.28)/80);
 const pts=Array.from({length:5},(_,k)=>{
 let v=k/4,b=mix(ph-.04,-1.47,v),t=a+.027*sin(v*PI);
 return [86*cos(b)*sin(t),81*sin(b)-deep*v*v,78*cos(b)*cos(t)]
 });
 tube(h,tone(c,.92+.09*sin(i*7)),pts,t=>.5+3*sin(t*PI),hairMat,6,6)
 }
 }
 for(const z of sides){
 const points=[[1,-25],[9,-24],[17,-27],[23,-28],[28,-25]].map(([x,y])=>[z*x,y,plane(x,y)+4.9]);
 tube(h,c,points,t=>1.5+5.55*Math.pow(sin(PI*t),.7),hairMat,10,12)
 }
}


// New eyewear shapes: independently curved frames with fitted bridge and temples.
function fashionGlasses(h,k){
 const config={5:[24,18,2.1,'#aa8048','aviator','#39323b'],6:[23,12,2.5,'#26222b','rect','#403540'],7:[24,17,1.25,'#b9b2b4','rect',null],8:[25,19,3.8,'#2c2028','square',null],9:[23,19,1.6,'#a97a40','brow',null],10:[25,13,3.2,'#645263','wrap','#413446'],11:[24,19,2.4,'#b9a17c','oval',null]}[k];
 const [w,ht,r,c,shape,tint]=config;
 for(const sign of sides){const f=group(h,sign*29,-8,77);f.rotation.y=sign*.15;
 const edge=t=>{let x=sin(t),y=cos(t);if(['rect','square','brow','wrap'].includes(shape)){const q=shape==='rect'||shape==='wrap'?.38:.58;x=Math.sign(x)*Math.abs(x)**q;y=Math.sign(y)*Math.abs(y)**q}if(shape==='aviator')x*=.79+.21*(y+1)/2;return [w*x,ht*y,-(shape==='wrap'?5:1.6)*x*x]};
 const pts=Array.from({length:25},(_,i)=>edge(i/24*TAU));tube(f,c,pts,r,metal,8,32);
 if(tint)surface(f,tint,28,8,(u,v)=>{const a=edge(u*TAU);return [a[0]*v,a[1]*v,a[2]*v*v+.3]},metal,true);
 if(shape==='brow')tube(f,'#2d242b',Array.from({length:13},(_,i)=>edge(-PI/2+i/12*PI)),3.6,cloth,8,18);
 if(k===7)for(const x of [-w+2,w-2])ell(f,c,x,3,1,2,2,2,metal,8);
 tube(h,c,[[sign*(29+w),-4,75],[sign*63,-3,58],[sign*75,-2,18],[sign*79,-9,-3]],r,metal);
 }
 tube(h,c,[[-7,-6,79],[0,-2,81],[7,-6,79]],r,metal);if(k===5)tube(h,c,[[-8,6,78],[0,9,80],[8,6,78]],1.6,metal);
}
function modernBeard(h,p,plane,c,k){
 const skin=skins[p.skin],stubble=k===5||k===6,extent=k===9?.83:1.65;
 if(k!==8){
 surface(h,c,38,17,(u,v)=>{const a=(u-.5)*extent*2,t=Math.abs(a)/extent;const upper=k===9?-54+8*t:-47+43*t**1.5;const phi=mix(-1.48,Math.asin(upper/80),v);const y=80*sin(phi),rr=cos(phi),d=stubble?1.1:k===7?4.5:3.5;const x=(77*(1+.075*Math.max(0,-y/80))+d)*rr*sin(a);return [x,y-(k===7?5:0)*(1-v)**2,(72+d)*rr*cos(a)+.9,stubble?blend(skin,c,(k===5?.21:.40)*(.7+.3*sin(47*a+v*28)**2)):tone(c,.93+.12*sin(25*a+v*7))]},hairMat,true);
 if(stubble)for(let j=0;j<6;j++)for(let i=-13;i<=13;i++){const a=i/13*extent,upper=-47+43*(Math.abs(i)/13)**1.5,b=mix(-1.4,Math.asin(upper/80),j/6),x=82*cos(b)*sin(a),y=80*sin(b);ell(h,blend(skin,c,k===5?.55:.72),x,y,73*cos(b)*cos(a)+.9,.55,.65,.55,hairMat,7)}
 }
 // Moustache contours: slim for stubble, bold for beardstache, pointed for Van Dyke.
 for(const sign of sides){const pts=[[1,-25],[9,-24],[17,-26],[24,-28],[k===8?32:27,k===8?-23:-27]].map(([x,y])=>[sign*x,y,plane(x,y)+2.5]);tube(h,stubble?blend(skin,c,k===5?.28:.52):c,pts,t=>.5+(k===8?5:k===5?1.7:k===6?2.7:4.7)*sin(PI*t)**.7,hairMat,9,12)}
 if(k===9){for(const sign of sides)tube(h,c,[[sign*15,-44,plane(15,-44)+2],[sign*12,-59,plane(12,-59)+4],[0,-77,28],[0,-89,17]],t=>2+7*sin(PI*t),hairMat,9,12)}
 if(k===8){surface(h,blend(skin,c,.42),28,10,(u,v)=>{let a=(u-.5)*3.1,b=mix(-1.48,-.78+.62*Math.abs(u-.5)*2,v),y=80*sin(b);return [81*cos(b)*sin(a),y,73*cos(b)*cos(a)+1]},hairMat,true)}
}
