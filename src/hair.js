// Hairline, undercut, tapered locks, braids and gathered sections.
function hairStyle(h,p,chef){
 const k=lookValue(p,'hair'),c=dyes[p.dye],covered=chef||(p.hat&&p.hat!==4);
 if(k===11)return;
 if(k>=28){modernHair(h,{...p,hair:k},covered);return;}
 let short=[6,9,13,16,19,23,26,28].includes(k),curly=[1,8,15,19,24].includes(k);
 let length=[2,3,7,10,14,17,18,20,21,22,25,27].includes(k);
 const a=short?2.9:6;
 surface(h,c,38,17,(u,v)=>{
 const t=u*TAU,f=cos(t),line=.02+.55*f-.47*sin(t)**4+.055*cos(t*4);
 const lat=mix(line,1.569,v),r=cos(lat),off=a+(short?.8:2)*sin(20*t)*r;
 return [(77+off)*r*sin(t),(80+off)*sin(lat),(72+off)*r*f,tone(c,.87+.08*sin(20*t)+.1*v)]
 },hairMat);
 const lock=(pts,r,dark=1,ratio=.85)=>tube(h,tone(c,dark),pts,t=>.5+r*Math.pow(sin(PI*(.03+.965*t)),.53),hairMat,12,Math.max(9,Math.ceil(pts.length*3*detail)),ratio);
 const curl=(x,y,z,r,shade=1)=>ell(h,tone(c,shade),x,y,z,r,r*.98,r*.93,hairMat,12);
 const bun=(x,y,z,r,curls)=>{
 curl(x,y,z,r);
 for(let i=0;i<10;i++){
 const t=TAU*i/10;
 if(curls)curl(x+.81*r*sin(t),y+.79*r*cos(t),z+sin(5*i)*r*.47,r*.48,.86+.18*cos(t));
 else lock([[x+r*sin(t)*.85,y-r*.6,z+cos(t)*r*.82],[x+r*sin(t),y+r*.22,z+cos(t)*r],[x,y+r,z]],r*.27,.91+.11*cos(t))
 }};
 if(length||[4,5,12,15,24].includes(k)){
 const end=[2,10,17,25].includes(k)?-65:[3,14,18,21,27].includes(k)?-124:-44;
 loft(h,tone(c,.84),[[end-5,34,11,-39],[end+1,66,33,-40],[end+13,78,36,-42],[-26,83,60,-23],[15,83,65,-16],[51,67,54,-7],[77,21,20,0]],hairMat,26);
 if(end<-60)for(let i=-4;i<=4;i++)lock([[i*9,55,-43],[i*16,-11,-72+1.93*i*i],[i*17+6,end+31,-72+1.92*i*i],[i*15,end,-56+1.6*i*i]],15,1+.07*sin(i))
 }
 for(const z of sides){
 if(length&&![7,20,22].includes(k)){
 const end=[2,10,17,25].includes(k)?-63:-124;
 for(let j=0;j<3;j++){
 let wav=[3,14,18,25].includes(k)?11:1;
 lock([[z*25,72,8-j*20],[z*62,41,31-j*18],[z*76,0,24-j*18],[z*(78+wav),-35,19-j*22],[z*(76-wav*.6),end+14,21-j*18],[z*(65+wav),end,15-j*14]],17+j,.95+.11*j)
 }}
 if([1,4,5,7,12,20,24].includes(k))lock([[z*47,56,40],[z*65,23,47],[z*71,-3,38],[z*64,-20,42],[z*68,-37,40]],6)
 if(k===7||k===20||k===22){
 const count=k===22?7:5;
 for(let j=0;j<count;j++){
 let x=z*(69+sin(j*.8)*9),y=-22-j*17;
 if(k===20)curl(x,y,0,20-j,.91+.07*j);
 else{curl(x-5,y,0,14-j*.64);curl(x+5,y-7,1,14-j*.64,.91)}
 }
 const tie=group(h,z*64,-19-count*17,1);ell(tie,colors[p.color],0,0,0,12,6,12,cloth);ell(tie,c,0,-12,0,9,14,10,hairMat)
 }
 }
 if(covered&&k!==6&&k!==11){
 for(let i=-3;i<=3;i++)curl(i*16,29+3*cos(i*2),64-i*i*1.85,10)
 }
 if(!covered){
 if([1,5,12,24].includes(k)){
 if(k===12||k===24)for(const z of sides)bun(z*62,66,-22,27,k===24);
 else bun(k===1?-15:0,80,-25,k===1?37:30,k===1)
 }
 if(k===4||k===15||k===27){
 const side=k===27?-1:1;
 const tail=group(h,side*48,48,-46);
 ell(tail,c,0,0,0,29,29,27,hairMat);
 ell(tail,colors[p.color],side*10,2,-2,18,28,26,cloth);
 for(let j=0;j<5;j++){
 const z=-45+15*sin(j*2.9)+6*j;
 lock([[side*42,46,-46],[side*(81+j*4),56-j*4,z],[side*(106+j*3),10+j*3,z-16],[side*(99+j*6),-46,z-20],[side*(122+j*2),-78+j*5,z-9],[side*(103-j*3),-104+j*6,z]],17,.85+.097*j);
 }
 if(k===15)for(let i=0;i<18;i++)curl(102+14*sin(i*2),43-i*8,-62+cos(i)*12,19)
 }
 if(curly){
 const rows=k===19?2:3;
 for(let j=0;j<rows;j++){
 const n=14-j*3;
 for(let i=0;i<n;i++){
 let t=TAU*(i+j*.5)/n,r=(69-16*j),z=cos(t);
 curl(sin(t)*r,24+23*j+14*z+6*sin(8*i+2*j),z*(r-5),k===19?13:18+4*cos(i*4+j),.99+.12*sin(2*i+j))
 }}
 if(k===8||k===15)for(let i=-2;i<3;i++)curl(i*19,46+8*cos(3*i),59-3*i*i,17,1.14);
 }
 if([0,9,13,16,23,26].includes(k)){
 const dir=k===16?-1:1;
 if(k===9||k===23){
 for(let j=-2;j<=2;j++)lock([[j*9,48,53],[j*11,80,40],[j*14,94-4*Math.abs(j),18],[j*13+(k===9?6:0),117-8*Math.abs(j),k===9?2:-8]],14,1+.08*j)
 }else{
 for(let j=0;j<5;j++){
 const y=42+7*j+5*sin(j*2.65);
 lock([[dir*52,23+5*j,39-14*j],[dir*43,y+13,58-14*j],[dir*15,y+16,69-16*j],[dir*-23,y-6,65-15*j],[dir*(-55+5*sin(j*2)),y+1,43-13*j],[dir*(-68+9*sin(j*4)),y+12+9*cos(j*4),39-13*j]],16-j*.83,1+.06*sin(j*4));
 }
 if(k===0||k===26){
 lock([[15,65,21],[-2,77,22],[-18,88,16],[-14,101,12],[-4,104,11]],12,1.1);
 lock([[42,52,52],[41,66,42],[31,81,39],[15,88,33],[-4,85,36]],12,1.18);
 lock([[-8,47,66],[-24,41,71],[-43,38,62],[-58,42,52],[-69,56,38]],12,1.15);
 
 for(const z of sides)for(let i=0;i<3;i++)lock([[z*26,47-i*11,41],[z*61,48-i*20,42-i*10],[z*77,27-i*23,28],[z*91,37-i*27,18]],13,1.04-.09*i);
 lock([[27,56,53],[23,58,66],[6,39,73],[-11,32,72],[-21,38,67]],11,1.1)
 }
 if(k===26)for(let j=-3;j<=3;j++)lock([[j*15,44,-37],[j*24,3,-58],[j*25,-73,-46]],16)
 }
 }

 if(k===28){
 for(const z of sides){
  for(let i=0;i<3;i++)lock([[z*30,51-i*9,45-i*6],[z*49,38-i*10,40-i*8],[z*61,17-i*11,28-i*9],[z*60,-9-i*10,20-i*8]],8.8-i*.7,.92+.05*i);
  for(let i=0;i<3;i++)curl(z*56,22-13*i,33-6*i,8-i*.9,.9+.04*i)
 }
 for(let j=-2;j<=2;j++)lock([[j*10,49,54],[j*13,70,39],[j*16,83-2*Math.abs(j),17],[j*14,95-6*Math.abs(j),2]],13,1.04+.05*cos(j));
 lock([[-22,58,57],[-10,70,64],[5,78,61],[18,74,54],[31,64,45]],12,1.13);
 lock([[24,56,54],[16,69,63],[-1,77,61],[-17,72,56],[-29,61,47]],12,1.1);
 }
 if(k===29){
 for(const z of sides){
  lock([[z*8,90,9],[z*23,94,28],[z*39,87,40],[z*55,66,45],[z*64,33,34],[z*61,8,25]],16,1.08);
  lock([[z*5,87,7],[z*18,86,22],[z*32,78,33],[z*45,61,39],[z*53,36,31],[z*51,12,22]],14,1.01);
  for(let i=0;i<3;i++)lock([[z*22,72-i*2,47-9*i],[z*43,59-5*i,52-11*i],[z*61,35-7*i,45-11*i],[z*73,3-10*i,31-8*i]],13-i*.6,.95+.07*i)
 }
 for(let i=-2;i<=2;i++)curl(i*15,77-Math.abs(i)*3,47-i*i*2,14,1.04);
 for(const z of sides)for(let i=0;i<3;i++)curl(z*(45+6*i),53-12*i,31-6*i,11.5-i*1.2,.98+.05*i)
 }
 if(k===10||k===21||k===25){
 for(let i=-4;i<=4;i++)lock([[i*4,76,15],[i*12,56,58-1.6*i*i],[i*14,26+4*sin(2*i),73-1.5*i*i]],13,1+.1*cos(i))
 }else if(!curly&&![0,6,9,13,16,23,26,28,29].includes(k)){
 for(const z of sides)for(let i=0;i<3;i++){
 const mid=[3,14,17,18].includes(k)?0:21;
 lock([[mid,59,39-16*i],[mid+z*20,62+5*i,55-14*i],[z*50,45+5*i,57-12*i],[z*67,18,44-i*12],[z*(k===17?93:78),k===17?25:-20,19]],14,.98+.08*i)
 }
 }
 if(k===18)for(const z of sides)for(let i=0;i<6;i++)curl(z*(84+sin(i*1.6)*11),-18-17*i,23+13*cos(i*2),18,1+.12*cos(i*3));
 if(k===22)for(let i=-3;i<=3;i++)lock([[i*8,65,-40],[i*9,84,0],[i*12,68,43],[i*16,28,58-i*i*3]],10,1.08+.12*cos(i*2));
 if(k===14||k===18)for(const z of sides)for(let j=0;j<3;j++)lock([[z*53,43,33-j*11],[z*75,12,28-j*11],[z*85,-33,34-j*9],[z*69,-74,49-j*12],[z*84,-104,51-j*8],[z*73,-134,49-j*8]],13+j*2)
 }
}
// Men's trend cuts: dedicated scalp profiles and shaped 3D locks.
function modernHair(h,p,covered){
 const k=p.hair===28?14:p.hair===29?15:p.hair-30,c=dyes[p.dye],skin=skins[p.skin];
 const profiles=[ // base height at sides, front, back; shell thickness; texture; fade blend
 [ .36,.63,.24,3.8,1.3,.80], [.29,.58,.18,4.5,2,.75], [.44,.61,.32,3.1,.9,.95], [.10,.57,-.23,3.5,1.3,.92], [-.10,.54,-.22,1.6,.35,.30], [.21,.59,.09,2.7,.7,.70], [.08,.44,-.13,5.1,1.0,.38], [.16,.55,.01,4.6,1.1,.48], [.02,.67,-.10,4.9,1.0,.23], [-.16,.65,-.35,5.7,1.4,.15], [.19,.61,-.44,4.5,1.5,.75], [.23,.65,-.21,4.2,1.2,.65], [.33,.55,.23,3.1,1.1,.90], [.23,.60,.09,3.3,.65,.60], [.03,.56,-.11,3.7,1.3,.91], [.08,.49,-.13,5.1,1.2,.36] ];
 const [side,front,back,thick,tex,fade]=profiles[k];
 surface(h,c,56,24,(u,v)=>{
 const t=u*TAU,f=cos(t),s=sin(t),sideMix=1-Math.abs(f)**2;
 let line=side+(f>=0?(front-side):(back-side))*f*f;
 if(k===3||k===10)line+=.24*Math.exp(-(((Math.abs(f)-.12)/.35)**2))*sideMix;
 if(k===8)line+=.37*Math.exp(-((s/.19)**2))*Math.max(0,f);
 const lat=mix(line,1.568,v),r=cos(lat);
 const growth=fade?mix(.25,1,smooth(v/(k===2?.37:k===14?.22:.30))):1;
 const off=thick*growth+tex*(.55*sin(t*24)+.45*cos(t*13+v*7))*r*smooth(v/.12);
 const base=blend(tone(c,.85+.15*v+.045*sin(t*24)),skin,fade*.95*(1-smooth(v/(k===2?.37:k===14?.22:.30)))*(.25+.75*sideMix));
 return [(77+off)*r*s,(80+off)*sin(lat),(72+off)*r*f,base];
 },hairMat);
 const lock=(pts,r,shade=1,ratio=.83)=>tube(h,tone(c,shade),pts,t=>.5+r*Math.pow(sin(PI*(.03+.965*t)),.53),hairMat,12,Math.max(9,pts.length*3),ratio);
 const curl=(x,y,z,r,shade=1)=>ell(h,tone(c,shade),x,y,z,r,r*.94,r*.93,hairMat,12);
 if(covered){ // close, modest fringe only, so headwear stays above the hair
 if([0,1,6,7,8,15].includes(k))for(let i=-3;i<=3;i++)lock([[i*13,57,51-i*i*.7],[i*16,43,61-i*i*1.1],[i*16,34,65-i*i*1.3]],7,.96);return;
 }
 switch(k){
 case 0: // French crop: squared, short forward fringe
 for(let i=-4;i<=4;i++)lock([[i*9,85-1.6*i*i,-7],[i*13,75-i*i,33],[i*14,52,58-1.3*i*i],[i*14,36+Math.abs(i)*.6,67-1.5*i*i]],10,.98+.04*cos(i*2));break;
 case 1: // Textured crop: choppy, broken fringe and lifted crown
 for(let i=-4;i<=4;i++){const w=sin(i*2.7);lock([[i*8,84-i*i, -20],[i*12+4*w,91-i*i,14],[i*13-4*w,69+7*w,49-i*i],[i*14+4*w,35+9*w,69-i*i*1.5]],11+.9*w,1+.11*w); }break;
 case 2: // Mid taper: taller swept textured top
 for(let i=-3;i<=3;i++)lock([[i*12,56,58-i*i*2],[i*11+8,80,48],[i*10+12,101-i*i*2,16],[i*13+15,87-i*i*2,-20]],13,1+.06*sin(i*2));break;
 case 3: // Burst fade: rounded ear fade and rear crest
 for(let j=0;j<4;j++)for(let i=-2;i<=2;i++){const z=48-j*27;curl(i*(17-1.2*j),75+14*cos(j*.7)-i*i*3,z-i*i*1.1,14+2*cos(i+j),1+.08*sin(i*3+j));}
 for(let i=-2;i<=2;i++)lock([[i*14,72,-25],[i*19,46,-60],[i*17,13,-73],[i*13,-13,-71]],12,.93);break;
 case 4: // Buzz: close-cropped crown with fine grain, no voluminous locks.
 for(let j=0;j<5;j++){const lat=.38+j*.235,n=24-j*4;for(let i=0;i<n;i++){const t=TAU*(i+.35*j)/n;ell(h,tone(c,.85+.15*cos(i*7+j)),77.9*cos(lat)*sin(t),81.5*sin(lat),72.9*cos(lat)*cos(t),.67,.6,.67,hairMat,7)}}break;
 case 5: // Crew: clean compact top, slightly raised front
 for(let i=-3;i<=3;i++)lock([[i*11,77-i*i*1.8,-23],[i*13,87-i*i*1.7,13],[i*15,77-i*i,42],[i*15,62-i*i,53]],9,1+.03*cos(i));break;
 case 6: // Two block: rounded overlapping fringe, short underlayer
 for(let i=-4;i<=4;i++)lock([[i*9,86-i*i, -5],[i*12,82-i*i*.8,29],[i*14,57-i*i*.3,57-i*i],[i*15,28+Math.abs(i)*1.3,70-i*i*1.4]],14,.98+.065*cos(i));
 for(const z of sides)for(let i=0;i<2;i++)lock([[z*26,76,-14-i*12],[z*57,59,11-i*14],[z*73,26,17-i*15],[z*73,-3,9-i*14]],12,.92+.08*i);break;
 case 7: // Comma: asymmetrical hook across the forehead
 for(let i=0;i<4;i++)lock([[-28+i*12,88-i, -12],[-12+i*13,94-i*2,23],[16+i*11,77-i*4,51],[30+i*7,48-i*4,67],[18+i*6,26-i*2,73],[5+i*5,34-i,73]],12-i*.8,1.08-.04*i);
 for(let i=0;i<3;i++)lock([[-10,79,15-i*17],[-38,77,32-i*18],[-61,48,42-i*17],[-71,14,30-i*15]],12,.92+.06*i);break;
 case 8: // Curtains: pronounced middle part and two flowing wings
 for(const z of sides)for(let i=0;i<4;i++)lock([[z*(5+i*6),88-i*2,-10-i*11],[z*(22+i*9),91-i*5,27-i*12],[z*(44+i*9),72-i*5,52-i*12],[z*(60+i*5),38-i*3,45-i*11],[z*(72+i*3),13-i*4,26-i*12]],12+i*.45,1.04-.035*i);break;
 case 9: // Bro flow: longer, brushed back with soft ends
 for(const z of sides)for(let i=0;i<4;i++)lock([[z*(9+i*13),75-i*6,44-i*4],[z*(24+i*12),87-i*6,6],[z*(44+i*9),65-i*10,-39],[z*(61+i*4),25-i*11,-57],[z*(65+i*3),-21-i*4,-48]],13,1-.045*i);
 for(let i=-3;i<=3;i++)lock([[i*12,66,-34],[i*19,23,-65],[i*20,-28,-67],[i*17,-47,-51]],13,.93+.05*cos(i));break;
 case 10: // Modern mullet: textured crown, tight temples, longer nape
 for(let i=-3;i<=3;i++){lock([[i*10,66,48],[i*12,87-i*i,14],[i*13,89-i*i,-23],[i*15,58,-52]],13,1+.08*sin(i));lock([[i*13,57,-50],[i*18,16,-70],[i*21,-35,-74],[i*17,-59,-58]],14,.95+.05*cos(i*3));}break;
 case 11: // Warrior: sharper swept-back peaks and narrow nape
 for(let i=-3;i<=3;i++)lock([[i*12,62,54-i*i],[i*12,92-i*i,34],[i*10,105-i*i*2,-4],[i*12,80-i*i,-38],[i*15,39,-63]],13,1+.07*sin(i*2));
 for(let i=-2;i<=2;i++)lock([[i*14,59,-42],[i*17,18,-65],[i*13,-23,-58]],10,.95);break;
 case 12: // Broccoli: compact curls on top of a closely faded base
 for(let j=0;j<3;j++){const n=12-j*3,r=49-j*17;for(let i=0;i<n;i++){const t=TAU*(i+j*.5)/n;curl(sin(t)*r,66+j*14+4*cos(i*3),cos(t)*r+9,17+2.6*sin(i*4+j),1+.13*cos(i*3+j));}}break;
 case 13: // Ivy League: low, neat side-parted sweep
 for(let i=0;i<6;i++)lock([[38,63-i*3,48-i*13],[16,80-i*2,44-i*12],[-13,81-i*2,38-i*10],[-40,65-i*2,25-i*10],[-56,41-i*2,16-i*9]],10-i*.5,1.03+.025*cos(i));
 lock([[40,66,36],[47,73,3],[46,62,-30],[38,41,-48]],8,.9);break;
 case 14: // Low taper: uneven forward texture, soft temple transition.
 for(let j=0;j<3;j++)for(let i=-3;i<=3;i++){
 const w=sin(i*2.7+j*1.9),z=18-j*29;
 lock([[i*13,74-i*i*1.3,z-18],[i*13+7*w,86-i*i*1.4+j*2,z+2],[i*14-6*w,79-i*i*1.4,z+23],[i*14+4*w,49-i*i*.6+9*w,z+43]],10+1.6*w,.99+.10*w);
 }
 for(let i=0;i<4;i++)lock([[-37+i*22,77-i,42],[-24+i*20,80-i,57],[-9+i*19,61-2*i,66],[-18+i*19,42+i*2,69]],10.5,1.04-.03*i);break;
 case 15: // Korean perm: full, layered S-waves swept softly over the forehead.
 for(const sign of sides)for(let i=0;i<4;i++){
 const d=i*13,w=sin(i*1.6+sign);
 lock([[sign*(8+d*.38),86-i*2,-20-d*.25],[sign*(20+d*.60),88-i*3,12-d*.35],[sign*(39+d*.50),74-i*3,38-d*.55],[sign*(31+d*.70),57-i*3,58-d*.65],[sign*(49+d*.45),41-i*4,48-d*.65],[sign*(52+d*.38),27-i*4,38-d*.65]],14-.5*i,1.04+.045*w);
 }
 for(let i=0;i<5;i++){
 const x=-45+i*21,y=78-3*Math.abs(i-2),w=sin(1.9*i);
 lock([[x-12,80,-13],[x-8,95-4*Math.abs(i-2),13],[x+10,84,38],[x+17,62+4*w,59],[x+6,45+5*w,70],[x-9,38+5*w,71],[x-12,51+4*w,63]],15-.7*Math.abs(i-2),1.04+.05*w);
 }break;

 }
}

function headwear(h,p,chef){
 const k=p.hat,cap=group(h,0,25,-2),c=k===1?'#e98c18':k===5?colors[p.color]:'#343043';
 if(chef){
 loft(cap,white,[[-6,87,82,0],[11,90,84],[45,83,78],[73,6,7]],cloth);
 for(let i=-2;i<=2;i++)ell(cap,white,32*i,56-5*i*i,0,34,33,63,cloth)
 }else if(k===4){
 tube(h,'#292032',[[-82,-7,0],[-94,48,0],[-54,97,-2],[0,105,-4],[54,97,-2],[94,48,0],[82,-7,0]],6,0,10,30);
 for(const z of sides){ell(h,charcoal,z*85,-10,0,19,30,27);ell(h,colors[p.color],z*98,-10,0,13,23,22,metal)}
 }else{
 if(k===3)cap.rotation.y=PI;
 loft(cap,c,[[-6,84,81],[4,88,84],[26,84,80],[43,73,71],[59,54,55],[69,32,33],[73,.1,.1]],cloth,36);
 if(k===1){
 loft(cap,c,[[-10,86,83],[-7,91,88],[11,91,88],[15,88,86],[17,84,81]],cloth,48);
 for(let i=0;i<54;i++){const t=TAU*i/54;stitch(cap,tone(c,.84),[[90*sin(t),-6,88*cos(t)],[91*sin(t),8,88*cos(t)],[88*sin(t),14,86*cos(t)]],1.3)}
 }else if(k===5)loft(cap,c,[[-19,103,103],[-15,104,104],[8,84,82]],cloth,36);
 else{
 const brim=group(cap,0,-6,68);brim.rotation.x=.12;ell(brim,c,0,0,0,76,5,53,cloth,28);
 ell(cap,c,0,72,0,9,5,9);ell(cap,cream,0,20,82,21,10,4,cloth)
 }
 }
}

