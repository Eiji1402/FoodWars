// WebGL2 renderer. Each part is attached to a joint in the Three.js hierarchy.
// One indexed draw per character. The last pass evaluates short-range depth occlusion.
const glSurface=canvasOf(1,1);
const vertexSource=`#version 300 es
precision highp float;
layout(location=0) in vec3 point;
layout(location=1) in vec3 norm;
layout(location=2) in vec3 color;
layout(location=3) in vec2 info;
uniform mat4 bone[96];
uniform vec4 proj;
out vec3 N;
out vec3 tint;
out vec3 local;
flat out int kind;
void main(){
 mat4 M=bone[int(info.x)];
 if(M[3].w<0.5){gl_Position=vec4(3.,3.,3.,1.);return;}
 vec3 xyz=(M*vec4(point,1.)).xyz;
 mat3 B=mat3(M);
 N=normalize(transpose(inverse(B))*norm);
 tint=color;
 local=vec3(length(B[0]),length(B[1]),length(B[2]))*point;
 kind=int(info.y);
 gl_Position=vec4(proj.xy+xyz.xy*proj.zw,-xyz.z/260.,1.);
}`;
const fragmentSource=`#version 300 es
precision highp float;
in vec3 N;
in vec3 tint;
in vec3 local;
flat in int kind;
out vec4 outColor;
float grain(vec3 p){
 vec3 r=fract(p*vec3(.1031,.1030,.0973));
 r+=dot(r,r.yxz+33.33);
 return fract((r.x+r.y)*r.z)-.5;
}
void main(){
 vec3 n=normalize(N);
 float sky=.5+.5*n.y;
 float key=max(0.,dot(n,vec3(.35,.72,.60)));
 float edge=pow(max(0.,dot(n,vec3(.79,.56,-.21))),3.);
 float gloss=pow(max(0.,dot(n,vec3(.216,.405,.887))),16.);
 float spec=gloss*(kind==3?100.:kind==4?36.:kind==2?35.:kind==5?10.:5.);
 float k=.556+.26*sky+.35*key+.1*max(0.,-n.x);
 if(kind==5)k+=.067;
 float shine=edge*(kind==2?101.:66.)+spec;
 float grainValue=0.;
 if(kind==1||kind==6){
 grainValue=grain(floor(local*1.1))*(kind==6?38.:13.);
 grainValue+=2.6*sin(local.x*2.7+sin(local.y*2.)*1.4+local.z*.82);
 }
 vec3 rgb=tint*(k+vec3(.063,0.,.04-.067*key))+shine*vec3(1.,.84,.68)+grainValue;
 outColor=vec4(rgb/255.,1.);
}`;
const quadSource=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(uv*2.-1.,0.,1.);
}`;
const shadeSource=`#version 300 es
precision highp float;
in vec2 uv;
uniform highp sampler2D col;
uniform highp sampler2D dep;
uniform vec2 stepSize;
out vec4 outColor;
void main(){
 vec4 rgb=texture(col,uv);
 if(rgb.a<.01){outColor=vec4(0.);return;}
 float z=texture(dep,uv).r;
 float ao=0.;
 for(int i=0;i<14;i++){
 float angle=float(i)*2.39996;
 vec2 dir=vec2(cos(angle),sin(angle));
 vec2 delta=(i>10?vec2(.55,1.)*(float(i)-8.):dir*(.66+.107*float(i)));
 float diff=(z-texture(dep,uv+delta*stepSize).r)*520.;
 ao+=smoothstep(3.,13.,diff)*(1.-smoothstep(48.,86.,diff))*(i>10?.038:.026);
 }
 outColor=vec4(rgb.rgb*(1.-ao*vec3(.78,1.,.96)),rgb.a);
}`;
function setupHardware(){
 const gl=glSurface.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'high-performance'});
 if(!gl||gl.getParameter(gl.MAX_VERTEX_UNIFORM_VECTORS)<396)return null;
 const program=(vert,frag)=>{
 const pr=gl.createProgram();
 for(const [kind,text] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
 const sh=gl.createShader(kind);gl.shaderSource(sh,text);gl.compileShader(sh);
 if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
 gl.attachShader(pr,sh);gl.deleteShader(sh)
 }
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));return pr
 };
 const geom=program(vertexSource,fragmentSource),post=program(quadSource,shadeSource);
 const fb=gl.createFramebuffer(),albedo=gl.createTexture(),depthTex=gl.createTexture(),cache=new Map();
 const uniform=(p,k)=>gl.getUniformLocation(p,k);
 const palette=uniform(geom,'bone[0]'),proj=uniform(geom,'proj'),step=uniform(post,'stepSize');
 gl.useProgram(post);gl.uniform1i(uniform(post,'col'),0);gl.uniform1i(uniform(post,'dep'),1);
 const max=Math.min(6000,gl.getParameter(gl.MAX_TEXTURE_SIZE));let validated=false;
 function begin(){
 if(gl.isContextLost())throw Error('Grafik-Kontext verloren');
 const w=Math.min(max,canvas.width),h=Math.min(max,canvas.height);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 if(w!==glSurface.width||h!==glSurface.height){
 glSurface.width=w;glSurface.height=h;
 for(const [tex,point,internal,format,type] of [[albedo,gl.COLOR_ATTACHMENT0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE],[depthTex,gl.DEPTH_ATTACHMENT,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT]]){
 gl.bindTexture(gl.TEXTURE_2D,tex);
 for(const a of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.NEAREST);
 for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE);
 gl.texImage2D(gl.TEXTURE_2D,0,internal,w,h,0,format,type,null);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,point,gl.TEXTURE_2D,tex,0)
 }
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('3D frame unavailable')
 }
 gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.useProgram(geom);
 for(const [m,data] of cache)if(!actors.some(a=>a.rig?.model===m&&a.inView)){
 gl.deleteBuffer(data.vbo);gl.deleteBuffer(data.ibo);gl.deleteVertexArray(data.vao);cache.delete(m)
 }
 }
 function batch(model){
 const nodes=[],va=[],ia=[];
 model.traverse(o=>{
 if(!o.parts.length)return;
 const index=nodes.length;nodes.push(o);
 for(const {a,ix,mat} of o.parts){
 let base=va.length/11;
 for(let i=0;i<a.length;i+=9)va.push(a[i],a[i+1],a[i+2],a[i+3],a[i+4],a[i+5],a[i+6],a[i+7],a[i+8],index,mat);
 for(let i=0;i<ix.length;i++)ia.push(base+ix[i])
 }
 });
 if(nodes.length>96)throw Error('Joint limit');
 const vao=gl.createVertexArray(),vbo=gl.createBuffer(),ibo=gl.createBuffer();
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(va),gl.STATIC_DRAW);
 for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===3?2:3,gl.FLOAT,false,44,12*i)}
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ia),gl.STATIC_DRAW);
 const out={nodes,vao,vbo,ibo,count:ia.length,pal:new Float32Array(16*nodes.length)};cache.set(model,out);return out
 }
 function draw(model,x,y,s){
 const {nodes,vao,count,pal}=cache.get(model)||batch(model);
 model.updateMatrixWorld(true);
 nodes.forEach((o,i)=>{
 pal.set(o.matrixWorld.elements,i*16);
 for(let n=o;n;n=n.parent)if(!n.visible){pal[i*16+15]=0;break}
 });
 gl.bindVertexArray(vao);gl.uniformMatrix4fv(palette,false,pal);gl.uniform4f(proj,x*2/W-1,1-y*2/H,2*s/W,2*s/H);
 gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,0)
 }
 function end(){
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.bindVertexArray(null);gl.useProgram(post);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,albedo);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,depthTex);
 gl.uniform2f(step,4*(actors[0]?.s||1)/W,4*(actors[0]?.s||1)/H);
 gl.drawArrays(gl.TRIANGLES,0,3);
 if(!validated){if(gl.getError()!==gl.NO_ERROR)throw Error("3D-Ausgabe fehlgeschlagen");validated=true}
 }
 return {begin,draw,end}
}
let hw=null;
try{hw=setupHardware()}catch(error){console.warn(error)}
function softwareFallback(error){console.warn(error);hw=null;glSurface.remove()}

