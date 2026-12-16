// FoodWars • indexed surface modeller. World units are relative to the 440-unit character.
const {PI,sin,cos}=Math, TAU=2*PI,sides=[-1,1],ink='#301e26',white='#fff9ec',gold='#ecaa43';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b)),mix=(a,b,t)=>a+(b-a)*t,smooth=x=>clamp(x)**2*(3-2*clamp(x)),ease=(x,start,end)=>smooth((x-start)/(end-start)),pulse=(x,a,b,c,d)=>ease(x,a,b)*(1-ease(x,c,d));
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Y=V(0,1,0),Z=V(0,0,1),X=V(1,0,0);
const canvasOf=(w,h)=>{const l=document.createElement('canvas');l.width=w;l.height=h;return l};
const mats=new Map();
function cached(key,make){if(mats.has(key))return mats.get(key);let v=make();mats.set(key,v);if(mats.size>256)mats.delete(mats.keys().next().value);return v}
const rgb=c=>Array.isArray(c)?c:[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
function tone(c,f){return rgb(c).map(n=>clamp(n*f,0,255))}
function blend(a,b,t){const B=rgb(b);return rgb(a).map((v,i)=>mix(v,B[i],t))}
function group(o,x=0,y=0,z=0){const n=new T.Group();n.position.set(x,y,z);n.parts=[];if(o)o.add(n);return n}
let detail=1;
function surface(o,c,n,m,fn,mat=0,open=false){
 const u=n+1,v=m+1,N=u*v,a=new Float32Array(N*9),ix=new Uint32Array(6*n*m);
 const data={a,ix,mat},color=rgb(c);
 let k=0;
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
 const h=i+j*u,r=9*h,pt=fn(i/n,j/m,i,j);
 a[r]=pt[0];a[r+1]=pt[1];a[r+2]=pt[2];a.set(pt[3]||color,r+6);
 if(i<n&&j<m){ix[k++]=h;ix[k++]=h+1;ix[k++]=h+u;ix[k++]=h+u;ix[k++]=h+1;ix[k++]=h+u+1}
 }
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
 const h=i+j*u,r=9*h,l=i?r-9:(open?r:r+9*(n-1)),p=i<n?r+9:(open?r:r-9*(n-1)),d=j?r-9*u:r,b=j<m?r+9*u:r;
 const ax=a[p]-a[l],ay=a[p+1]-a[l+1],az=a[p+2]-a[l+2],bx=a[b]-a[d],by=a[b+1]-a[d+1],bz=a[b+2]-a[d+2];
 let x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx,L=Math.hypot(x,y,z)||1;
 a[r+3]=x/L;a[r+4]=y/L;a[r+5]=z/L
 }
 o.parts.push(data);return data
}
function ell(o,c,x,y,z,w,h,d,mat=0,res=14,distort){
 const n=Math.max(7,Math.round(res*detail)),m=Math.max(5,Math.round(n*.68));
 return surface(o,c,n,m,(a,b)=>{
 const t=(b-.5)*(PI-.002),r=cos(t),X=w*r*sin(a*TAU),Y=h*sin(t),Z=d*r*cos(a*TAU);
 if(distort)return distort(X,Y,Z,a,b);
 return [X+x,Y+y,Z+z]
 },mat)
}
// Profile rows contain y, width, depth and optional sagittal / lateral offsets.
function loft(o,c,rows,mat=0,n=22,deform){
 return surface(o,c,Math.max(9,Math.round(n*detail)),rows.length-1,(a,b,i,j)=>{
 const [y,w,d,z=0,x=0]=rows[j],t=TAU*a;
 const point=[x+w*sin(t),y,z+d*cos(t)];
 return deform?deform(point,t,j):point
 },mat)
}
function tube(o,c,pts,radius,mat=0,n=9,steps,ratio=1){
 const points=pts.map(p=>V(...p)),curve=new T.CatmullRomCurve3(points,false,'catmullrom',.45);
 const m=steps||Math.max(3,Math.round((pts.length-1)*3*detail)),frames=[];
 let u;
 for(let j=0;j<=m;j++){
 const t=j/m,p=curve.getPoint(t),axis=curve.getTangent(t);
 if(!u)u=V().crossVectors(axis,Math.abs(axis.z)>.93?Y:Z).normalize();
 u=u.clone().addScaledVector(axis,-u.dot(axis)).normalize();
 const v=V().crossVectors(u,axis).normalize(),r=typeof radius==='function'?radius(t):radius;
 frames.push([p,u.clone().multiplyScalar(r),v.multiplyScalar(r*ratio)])
 }
 return surface(o,c,Math.max(6,Math.round(n*detail)),m,(t,b,i,j)=>{
 const [p,u,v]=frames[j],S=sin(t*TAU),C=cos(t*TAU);
 return [p.x+u.x*S+v.x*C,p.y+u.y*S+v.y*C,p.z+u.z*S+v.z*C]
 },mat)
}
function loop(o,c,x,y,z,w,h,r,mat=0,ang=0){
 const pts=[];for(let i=0;i<=16;i++){const t=TAU*i/16;pts.push([x+w*sin(t),y+h*cos(t)*cos(ang),z+h*cos(t)*sin(ang)])}
 return tube(o,c,pts,r,mat,7,Math.round(30*detail))
}
function stitch(o,c,pts,r=1.1){return tube(o,c,pts,r,1,6,pts.length+2)}
function align(o,a,b){
 o.position.copy(a);const dir=V().subVectors(b,a);o.scale.y=dir.length();o.quaternion.setFromUnitVectors(Y,dir.normalize())
}
const cloth=1,hairMat=2,metal=3,eyeMat=4,skinMat=5,fleece=6;
const originals=[0,1,1,2,4,11,8,0,12,1,6,3];
const cream='#fff2dd',charcoal='#211620';
function oval(g,x,y,w,h,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.abs(w),Math.abs(h),0,0,PI*2);g.fill()}
function gradient(g,x,y,r,...stops){const b=g.createRadialGradient(x,y,0,x,y,r);stops.forEach((s,i)=>b.addColorStop(i/(stops.length-1),s));return b}
function pool(g,x,y,w,h,...stops){g.save();g.translate(x,y);g.scale(w,h);oval(g,0,0,1,1,gradient(g,0,0,1,...stops));g.restore()}
function ring(g,x,y,w,h,c,lw){g.beginPath();g.ellipse(x,y,w,h,0,0,2*PI);g.strokeStyle=c;g.lineWidth=lw;g.stroke()}

