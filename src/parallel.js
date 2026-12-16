// On computers without WebGL2, render actors concurrently using the same mesh data.
// Geometry travels once per outfit. Subsequent frames contain only joint transforms.
const cpuPool=[];
let workerURL=null,canSplit=!!(window.Worker&&window.OffscreenCanvas);
function rasterWorker(){
 const viewport=new OffscreenCanvas(1,1),screen=viewport.getContext('2d'),
 normal={getNormalMatrix:m=>({elements:m.normal})};
 const metal=3,eyeMat=4,hairMat=2,skinMat=5,cloth=1,fleece=6;
 let vx=new Float32Array(25000),depth=new Float32Array(1),frame,pixels,ixW=0,ixH=0;
 const models=new Map();
 self.onmessage=({data})=>{
 const {id,geometry,matrices,w,h,s,reset}=data;
 if(reset){models.clear();return}
 if(geometry){
 const children=geometry.map((parts,i)=>({parts,children:[],matrixWorld:{}}));
 models.set(id,{children,parts:[],matrixWorld:{elements:[],normal:[]},visible:true,updateMatrixWorld(){}})
 }
 const root=models.get(id);
 for(let i=0;i<root.children.length;i++){
 const node=root.children[i],at=26*i;node.visible=matrices[at]===1;
 node.matrixWorld.elements=matrices.subarray(at+1,at+17);
 node.matrixWorld.normal=matrices.subarray(at+17,at+26)
 }
 const image=present(root,w,h,s,w/2,h-10*s).transferToImageBitmap();
 self.postMessage({image,id},[image])
 }
}
function stopSplit(){
 canSplit=false;
 for(const item of cpuPool)item?.worker.terminate();cpuPool.length=0;
 if(workerURL)URL.revokeObjectURL(workerURL)
}
function releaseOld(){
 for(const a of actors)a.photo?.close();
 for(const item of cpuPool)item?.worker.postMessage({reset:true})
}
let serial=0;
function cpuRequest(a,w,h,s){
 if(!canSplit||a.pending)return;
 try{
 if(!workerURL){
 const f=rasterWorker.toString();
 const source=[f.slice(f.indexOf('{')+1,f.lastIndexOf('}')),layer.toString(),project.toString(),present.toString()].join('\n');
 workerURL=URL.createObjectURL(new Blob([source],{type:'text/javascript'}))
 }
 const index=a.seed===0?0:Math.round(a.seed/1.833)%Math.min(6,Math.max(2,(navigator.hardwareConcurrency||4)-1));
 if(!cpuPool[index]){
 const worker=new Worker(workerURL),entry=cpuPool[index]={worker,waiting:new Map()};
 worker.onerror=()=>stopSplit();
 worker.onmessage=({data})=>{
 const {id,image}=data,owner=entry.waiting.get(id);entry.waiting.delete(id);
 if(!owner||owner.serial!==id||!actors.includes(owner)){image.close();return}
 owner.photo?.close();owner.photo=image;owner.pending=false
 }
 }
 let geometry;
 if(a.built!==a.rig){
 a.serial=++serial;a.built=a.rig;a.nodes=[];
 a.rig.model.traverse(o=>{if(o.parts.length)a.nodes.push(o)});
 geometry=a.nodes.map(o=>o.parts)
 }
 a.rig.model.updateMatrixWorld(true);
 const matrices=new Float32Array(a.nodes.length*26);
 a.nodes.forEach((o,j)=>{
 const offset=j*26;
 matrices[offset]=1;
 for(let n=o;n;n=n.parent)if(!n.visible){matrices[offset]=0;break}
 matrices.set(o.matrixWorld.elements,offset+1);
 matrices.set(normal.getNormalMatrix(o.matrixWorld).elements,offset+17)
 });
 const worker=cpuPool[index];worker.waiting.set(a.serial,a);a.pending=true;
 worker.worker.postMessage({id:a.serial,geometry,matrices,w,h,s},[matrices.buffer])
 }catch(error){stopSplit()}
}
