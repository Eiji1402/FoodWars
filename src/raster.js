// Orthographic depth renderer. Also works on PCs with disabled WebGL.
// Positions and normals come from the same Three.js hierarchy for all six views and live orbit.
const viewport=canvasOf(1,1),screen=viewport.getContext('2d'),normal=new T.Matrix3();
let vx=new Float32Array(25000),depth=new Float32Array(1),frame,pixels,ixW=0,ixH=0;
function layer(w,h){
 if(ixW!==w||ixH!==h){
 ixW=viewport.width=w;ixH=viewport.height=h;
 frame=screen.createImageData(w,h);pixels=frame.data;depth=new Float32Array(w*h)
 }else pixels.fill(0);
 depth.fill(-1e5)
}
function project(node,s,ox,oy){
 if(!node.visible)return;
 const e=node.matrixWorld.elements,F=normal.getNormalMatrix(node.matrixWorld).elements;
 for(const part of node.parts){
 const {a,ix,mat}=part;
 if(vx.length<a.length)vx=new Float32Array(a.length*2);
 const v=vx;
 for(let i=0,j=0;i<a.length;i+=9,j+=7){
 const x=a[i],y=a[i+1],z=a[i+2];
 v[j]=ox+s*(x*e[0]+y*e[4]+z*e[8]+e[12]);
 v[j+1]=oy-s*(x*e[1]+y*e[5]+z*e[9]+e[13]);
 v[j+2]=(x*e[2]+y*e[6]+z*e[10]+e[14]);
 const u=a[i+3],b=a[i+4],w=a[i+5];
 let nx=u*F[0]+b*F[3]+w*F[6],ny=u*F[1]+b*F[4]+w*F[7],nz=u*F[2]+b*F[5]+w*F[8];
 const len=1/Math.sqrt(nx*nx+ny*ny+nz*nz+.0000001);nx*=len;ny*=len;nz*=len;
 const fill=.5+.5*ny,L=Math.max(0,.35*nx+.72*ny+.60*nz);
 const edge=Math.max(0,.79*nx+.56*ny-.21*nz),rim=edge*edge*edge;
 const h=Math.max(0,.216*nx+.405*ny+.887*nz),h4=h*h*h*h,h8=h4*h4;
 let spec=(mat===metal?100:mat===eyeMat?36:mat===hairMat?35:mat===skinMat?10:5)*h8*h8;
 if(mat===metal)spec+=95*Math.max(0,-nx*ny);
 const k=.556+.26*fill+.35*L+(mat===skinMat?.067:0)+.1*Math.max(0,-nx);
 const glow=rim*(mat===hairMat?101:66)+spec;
 v[j+3]=a[i+6]*(k+.058)+glow;
 v[j+4]=a[i+7]*k+glow*.84;
 v[j+5]=a[i+8]*(k+.04-.067*L)+glow*.68;
 v[j+6]=nz
 }
 for(let i=0;i<ix.length;i+=3){
 const a=ix[i]*7,b=ix[i+1]*7,c=ix[i+2]*7;
 if(v[a+6]<-.1&&v[b+6]<-.1&&v[c+6]<-.1)continue;
 const x=v[a],y=v[a+1],bx=v[b],by=v[b+1],cx=v[c],cy=v[c+1];
 const ux=bx-x,uy=by-y,tx=cx-x,ty=cy-y,det=ux*ty-uy*tx;
 if(det>=-.00001)continue;
 const left=Math.max(0,Math.ceil(Math.min(x,bx,cx))),right=Math.min(ixW-1,Math.floor(Math.max(x,bx,cx)));
 const top=Math.max(0,Math.ceil(Math.min(y,by,cy))),bottom=Math.min(ixH-1,Math.floor(Math.max(y,by,cy)));
 if(right<left||bottom<top)continue;
 const du=ty/det,dv=-uy/det,za=v[a+2],z1=v[b+2]-za,z2=v[c+2]-za;
 for(let yy=top;yy<=bottom;yy++){
 let u=(left-x)*du-(yy-y)*tx/det,w=(left-x)*dv+(yy-y)*ux/det;
 for(let xx=left,r=yy*ixW+left;xx<=right;xx++,r++,u+=du,w+=dv){
 if(u<-.00001||w<-.00001||u+w>1.00001)continue;
 const z=za+u*z1+w*z2;if(z<=depth[r])continue;
 depth[r]=z;const j=4*r,k=1-u-w;
 let grain=0;
 if(mat===cloth||mat===fleece){
 let hash=Math.imul(xx,1597334677)^Math.imul(yy,3812015801);
 hash=Math.imul(hash^(hash>>>16),2246822519);
 grain=((hash&255)-128)*(mat===fleece?.155:.057)+(mat===cloth?(xx%3===0?2:-1):0)
 }
 pixels[j]=v[a+3]*k+u*v[b+3]+w*v[c+3]+grain;
 pixels[j+1]=v[a+4]*k+u*v[b+4]+w*v[c+4]+grain;
 pixels[j+2]=v[a+5]*k+u*v[b+5]+w*v[c+5]+grain;
 pixels[j+3]=255
 }
 }
 }
 }
 for(const child of node.children)project(child,s,ox,oy)
}
function present(root,width,height,s,x,y){
 layer(width,height);root.updateMatrixWorld(true);project(root,s,x,y);
 // Short-range ambient occlusion and cast shadows at clothing seams.
 const d=Math.max(1,Math.round(4*s)),b=d*width,k=d*2;
 const scan=[d,-d,b,-b,b+d,b-d,-b+d,-b-d,-b*2+d,-b*3+k,b*2,-k];
 for(let i=0;i<depth.length;i++){
 const z=depth[i];if(z===-1e5)continue;
 let a=0;
 for(let h=0;h<12;h++){
 const delta=depth[i+scan[h]]-z;
 if(delta>3&&delta<85)a+=Math.min(1,(delta-3)*.10)*(h===8||h===9?.038:.026)
 }
 if(a>0){const j=i*4;pixels[j]*=1-.8*a;pixels[j+1]*=1-a;pixels[j+2]*=1-.93*a}
 }
 screen.putImageData(frame,0,0);return viewport
}
