// Hairline, undercut, tapered locks, braids and gathered sections.
function hairStyle(h,p,chef){
 const k=p.hair,c=dyes[p.dye],covered=chef||(p.hat&&p.hat!==4);
 if(k===11)return;
 let short=[6,9,13,16,19,23,26].includes(k),curly=[1,8,15,19,24].includes(k);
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
 if(k===10||k===21||k===25){
 for(let i=-4;i<=4;i++)lock([[i*4,76,15],[i*12,56,58-1.6*i*i],[i*14,26+4*sin(2*i),73-1.5*i*i]],13,1+.1*cos(i))
 }else if(!curly&&![0,6,9,13,16,23,26].includes(k)){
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

