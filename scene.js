/* The printer in the first screen: it prints whatever service is chosen. */
window.iqScene=(box,onDone)=>{
const T=THREE;T.ColorManagement.legacyMode=false;
const gl=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
gl.outputEncoding=T.sRGBEncoding;gl.localClippingEnabled=true;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
gl.setPixelRatio(Math.min(devicePixelRatio||1,2));box.append(gl.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(28,1,10,2000);cam.up.set(0,0,1);
sc.add(new T.HemisphereLight(0xffffff,0x8fa3ad,.72));
const sun=new T.DirectionalLight(0xfff6ea,.92);sun.position.set(-110,-130,220);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-130,right:130,top:130,bottom:-130,near:20,far:520});sun.shadow.bias=-.0008;sun.shadow.normalBias=.4;sc.add(sun);
const rim=new T.DirectionalLight(0x8fc0ea,.35);rim.position.set(160,90,90);sc.add(rim);
const plane=new T.Plane(new T.Vector3(0,0,-1),0);

/* materials and shape helpers */
const std=(c,r=.55,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function plastic(c,r=.55){const m=std(c,r);m.side=T.DoubleSide;
 m.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;varying vec3 vON;varying vec3 vZd;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=(modelMatrix*vec4(position,1.)).xyz;vON=normalize(mat3(modelMatrix)*normal);vZd=normalize((viewMatrix*vec4(0.,0.,1.,0.)).xyz);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vO;varying vec3 vON;varying vec3 vZd;').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nfloat side=1.-smoothstep(.3,.7,abs(vON.z));normal=normalize(normal+vZd*side*.3*(1.-smoothstep(.7,1.9,fwidth(vO.z*5.2)))*sin(vO.z*5.2));')};
 return m}
const WH=()=>plastic(0xF6F3EC),YL=()=>plastic(0x2F8F9D),BL=()=>plastic(0x3E86C6,.45),blk=std(0x35464F,.6),steel=std(0xaab3bb,.35,.6);
const sh=o=>{o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});return o};
const rr=(w,h,r)=>{const s=new T.Shape(),a=-w/2,b=-h/2,q=Math.PI/2;s.moveTo(a+r,b);s.lineTo(a+w-r,b);s.absarc(a+w-r,b+r,r,-q,0);s.lineTo(a+w,b+h-r);s.absarc(a+w-r,b+h-r,r,0,q);s.lineTo(a+r,b+h);s.absarc(a+r,b+h-r,r,q,2*q);s.lineTo(a,b+r);s.absarc(a+r,b+r,r,2*q,3*q);return s};
const slot=(w,h,r,x=0,y=0)=>new T.Path(rr(w,h,r).getPoints(6).map(p=>new T.Vector2(p.x+x,p.y+y)).reverse());
const hole=(r,x,y)=>{const p=new T.Path();p.absarc(x,y,r,0,Math.PI*2,true);return p};
const ex=(s,d,m,b=.6)=>{const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:2,curveSegments:20});g.translate(0,0,b);return new T.Mesh(g,m)};
const bx=(w,d,h,m)=>new T.Mesh(new T.BoxGeometry(w,d,h),m);
const cy=(r,h,m,n=32)=>{const g=new T.CylinderGeometry(r,r,h,n);g.rotateX(Math.PI/2);return new T.Mesh(g,m)};
const at=(o,x,y,z,a=0,b=0,c=0)=>{o.position.set(x,y,z);o.rotation.set(a,b,c);return o};
const poly=a=>new T.Shape(a.map(p=>new T.Vector2(p[0],p[1])));
const G=(...a)=>{const g=new T.Group();g.add(...a);return g};

/* one object per service: {o, after(t) → keeps moving?} */
const make={
print(){const m=WH(),b=rr(92,58,7),u=rr(92,62,7);for(const x of[-30,30]){b.holes.push(hole(4.2,x,-12));u.holes.push(hole(4.2,x,8))}u.holes.push(slot(26,12,5.8,0,8));
 const g=[ex(b,7,m),at(ex(u,7,m),0,29,31,Math.PI/2)];for(const x of[-14.5,14.5])g.push(at(ex(poly([[0,0],[36,0],[0,36]]),6,m),x-3,23,6,Math.PI/2,-Math.PI/2,0));
 return{o:G(...g),turn:.5}},
design(){const m=BL(),w=rr(94,70,8);w.holes.push(slot(87,63,5));const g=G(ex(rr(94,70,8),4,m),at(ex(w,30,m),0,0,3));
 for(const x of[-1,1])for(const y of[-1,1])g.add(at(cy(4,26,m),x*38,y*26,16));for(const x of[-22,0,22])g.add(at(bx(14,1.2,7,blk),x,-35,18));
 const l=rr(94,70,8);for(let i=0;i<6;i++)l.holes.push(slot(4,34,1.9,-25+i*10,0));const lid=at(ex(l,3.4,WH()),0,34,66,-1.05);g.add(lid);
 const wire=new T.Group(),lm=new T.LineBasicMaterial({color:0x0E5A6B});g.traverse(q=>{if(q.isMesh&&q.geometry.type!=='BoxGeometry'){q.updateMatrixWorld(true);const e=new T.LineSegments(new T.EdgesGeometry(q.geometry,24),lm);e.applyMatrix4(q.matrixWorld);wire.add(e)}});
 return{o:g,wire,turn:.45}},
async product(){const d=await(await fetch('barghi.json')).json(),k=.0165,g=new T.Group(),dec=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
 for(const q of d){const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(Float32Array.from(dec(q.p,Int16Array),v=>v*k),3));ge.setIndex(new T.BufferAttribute(dec(q.i,Uint16Array),1));const n=ge.toNonIndexed();n.computeVertexNormals();
  const P=n.attributes.position.array,N=n.attributes.normal.array,M=new Float32Array(N.length),mp=new Map();
  for(let i=0;i<P.length;i+=3){const s=P[i].toFixed(2)+P[i+1].toFixed(2)+P[i+2].toFixed(2);(mp.get(s)||mp.set(s,[]).get(s)).push(i)}
  for(const L of mp.values())for(const i of L){let a=0,b=0,c=0;for(const j of L)if(N[i]*N[j]+N[i+1]*N[j+1]+N[i+2]*N[j+2]>.82){a+=N[j];b+=N[j+1];c+=N[j+2]}const h=Math.hypot(a,b,c)||1;M[i]=a/h;M[i+1]=b/h;M[i+2]=c/h}
  n.setAttribute('normal',new T.BufferAttribute(M,3));g.add(new T.Mesh(n,q.c===0x1f4e9e?BL():q.c===0xf7b81b?YL():WH()))}
 return{o:g,turn:.3}},
pcb(){const g=new T.Group(),pc=rr(112,84,5);for(const x of[-1,1])for(const y of[-1,1]){pc.holes.push(hole(3,x*49,y*35));g.add(at(cy(4.6,12,steel,6),x*49,y*35,6))}
 g.add(at(ex(pc,3,std(0x15706b,.5),.2),0,0,12));const cu=std(0xC4DAD5,.35,.6),tr=(x,y,w,h)=>g.add(at(bx(w,h,.5,cu),x,y,15.2));
 for(let i=0;i<6;i++){tr(-8+i*5,22-i*1.2,1.1,16-i*2);tr(-26+i*2.4,-22-i*2.2,1.1,18-i*1.6)}for(let i=0;i<4;i++){tr(26,-2+i*4,20,1.1);tr(-30,4+i*4,16,1.1)}
 g.add(at(bx(26,26,4.5,blk),4,2,17.2));for(let i=0;i<8;i++)for(const s of[-1,1])g.add(at(bx(1.2,3.4,1,steel),-6.5+i*3,2+s*14.4,15.6),at(bx(3.4,1.2,1,steel),4+s*14.4,-8.5+i*3,15.6));
 g.add(at(bx(18,20,13,steel),-49,20,21.5),at(bx(46,5,10,blk),12,35.5,20),at(bx(46,5,10,blk),12,-35.5,20));for(const y of[-14,-26])g.add(at(cy(5.4,12,std(0xc9ced3,.35,.5)),-40,y,21));
 const L=[0xD9707A,0x8E7CC3,0x4FB58C].map((c,i)=>{const m=std(c,.35);m.emissive=new T.Color(c);m.emissiveIntensity=.05;g.add(at(cy(3,5,m),44,-14+i*13,17.5));return m});
 return{o:g,turn:.45,after:t=>{L.forEach((m,i)=>m.emissiveIntensity=t<4.2?(Math.floor(t*3)%3===i?1:.08):.9);return t<4.3}}},
sim(){const W=WH(),Y=YL(),g=new T.Group();g.add(at(ex(rr(132,74,6),4,plastic(0x9BBBA5)),0,0,0),at(bx(34,74.4,1,BL()),0,0,4.3));
 for(const s of[-1,1]){for(const y of[-15,15])g.add(at(bx(8,5,40,W),s*22,y,24),at(bx(8,5,40,W),s*56,y,24));g.add(at(bx(44,5,4,W),s*39,-15,24),at(bx(44,5,4,W),s*39,15,24),at(bx(48,38,4,W),s*42,0,44))}
 const lv=[-1,1].map(s=>{const p=new T.Group();p.add(at(bx(18,34,4,Y),-s*9,0,0));for(const y of[-16,16])p.add(at(bx(18,1.6,5,W),-s*9,y,4));p.position.set(s*18,0,44);g.add(p);return p});
 const boat=G(ex(poly([[-5,-10],[5,-10],[5,3],[0,12],[-5,3]]),5,W,.5),at(bx(6,7,5,Y),0,-4,7));boat.position.set(0,-24,5);g.add(boat);
 return{o:g,turn:.42,after:t=>{const e=x=>x<0?0:x>1?1:x*x*(3-2*x),k=e((t-.2)/1.6);lv[0].rotation.y=-k*1.15;lv[1].rotation.y=k*1.15;boat.position.y=-24+48*e((t-1.6)/2.4);return t<4.2}}},
web(){const W=WH(),g=new T.Group(),p=new T.Group();p.add(ex(rr(116,78,6),6,W));const f=6;p.add(at(ex(rr(116,12,5),1.6,plastic(0x4B6470)),0,33,f));[0xD9707A,0x8E7CC3,0x4FB58C].forEach((c,i)=>p.add(at(cy(2,1.6,std(c)),-50+i*7,33,f+2)));
 p.add(at(ex(rr(106,28,3),1.8,YL()),0,10,f),at(ex(rr(40,5,2),1.6,blk),27,15,f+1.6),at(ex(rr(26,4,1.8),1.6,blk),34,6,f+1.6));for(let i=0;i<3;i++)p.add(at(ex(rr(33,24,3),1.8,i===1?BL():plastic(0xd8d2c4)),-36.5+i*36.5,-20,f));
 at(p,0,0,42,Math.PI/2-.16);g.add(p,at(ex(rr(80,44,6),5,plastic(0x4B6470)),0,3,0));return{o:g,turn:.35}}};

/* the printer */
const fr=std(0x93A4AB,.5,.25),dk=std(0x74868E,.6,.1);
const bed=new T.Group(),spin=new T.Group();bed.add(at(ex(rr(168,150,6),5,dk),0,0,-7),at(ex(rr(158,140,4),1.4,std(0x5A6C75,.85),.2),0,0,-2));
for(let i=-3;i<=3;i++)bed.add(at(bx(150,.35,.1,fr),0,i*20,-.55),at(bx(.35,132,.1,fr),i*22,0,-.55));sh(bed);bed.add(spin);sc.add(bed);
const base=sh(G(at(bx(232,30,16,dk),0,36,-20),at(bx(26,190,12,dk),0,0,-22)));sc.add(base);
for(const s of[-1,1])sc.add(sh(G(at(bx(13,13,196,fr),s*106,36,78),at(cy(2.2,188,steel),s*94,36,78))));sc.add(sh(at(bx(226,14,12,fr),0,36,180)));
const beam=sh(G(bx(206,9,13,fr),at(bx(16,20,24,dk),-99,0,0),at(bx(16,20,24,dk),99,0,0)));sc.add(beam);
const brass=std(0xB4BEC4,.3,.6),tip=new T.CylinderGeometry(4,.9,6,20);tip.rotateX(Math.PI/2);
const head=sh(G(at(new T.Mesh(tip,brass),0,0,3),at(cy(5,4,brass,6),0,0,8),at(bx(30,28,34,dk),0,4,27),at(bx(30.4,3,7,std(0x8CC3CB,.5)),0,-10,37),at(cy(8,1,fr),0,-10.4,22,Math.PI/2),at(bx(22,12,12,dk),0,24,27)));sc.add(head);
const floor=new T.Mesh(new T.PlaneGeometry(900,900),new T.ShadowMaterial({opacity:.16}));floor.position.z=-28.2;floor.receiveShadow=true;sc.add(floor);

let cur=null,top=60,H=0,mode='idle',t0=0,want=0,drag=null,raf=0,rot=0,vis=true,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PT=4.6,PARK=118;
const pose=(h,x,y)=>{plane.constant=h;head.position.set(x,0,h);beam.position.set(0,36,h+27);bed.position.y=y;if(cur?.wire)cur.wire.visible=mode!=='rest'||true};
const draw=()=>gl.render(sc,cam);
function tick(now){raf=0;const t=(now-t0)/1e3;let go=false;
 if(mode==='print'){const k=Math.min(1,t/PT);H=k*top;const s=t*2.1,tri=2*Math.abs(2*(s-Math.floor(s+.5)))-1;pose(H,tri*42,Math.sin(t*5.3)*9);go=true;if(k>=1){mode='park';t0=now}}
 else if(mode==='park'){const k=Math.min(1,t/.9),e=1-(1-k)**3;pose(top+.5+(Math.max(PARK,top+14)-top)*e,60*e,Math.sin(PT*5.3)*9*(1-e));plane.constant=1e3;go=true;if(k>=1){mode='after';t0=now;onDone?.()}}
 else if(mode==='after'){go=!!cur?.after?.(t);if(!go)mode='rest'}
 if(Math.abs(want-rot)>.002){rot+=(want-rot)*.18;go=true}spin.rotation.z=rot;draw();if(go&&vis)raf=requestAnimationFrame(tick)}
const wake=()=>{if(!raf&&vis)raf=requestAnimationFrame(tick)};
function size(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;gl.setSize(w,h);cam.aspect=w/h;const f=Math.tan(14*Math.PI/180),d=Math.max(136/f,136/(f*cam.aspect));const v=new T.Vector3(.36,-1,.42).normalize().multiplyScalar(d*1.02);cam.position.set(v.x,v.y+10,v.z+70);cam.lookAt(0,10,70);cam.updateProjectionMatrix();draw()}
const ro=new ResizeObserver(size);ro.observe(box);
const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)wake()});io.observe(box);
const c=gl.domElement;c.style.touchAction='pan-y';
c.addEventListener('pointerdown',e=>{drag=[e.clientX,want];c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',e=>{if(drag){want=drag[1]+(e.clientX-drag[0])*.011;wake()}});for(const n of['pointerup','pointercancel'])c.addEventListener(n,()=>drag=null);
let ask=0;const kept={};
async function show(k,fast){const me=++ask;const m=kept[k]||(kept[k]=await make[k]());if(me!==ask)return;
 spin.clear();cur=m;if(!m.ready){m.o.traverse(q=>{if(q.isMesh){q.castShadow=q.receiveShadow=true;q.material.clippingPlanes=[plane];q.material.clipShadows=true}});const b=new T.Box3().setFromObject(m.o);m.top=b.max.z;m.ready=1}
 m.after?.(0);spin.add(m.o);if(m.wire)spin.add(m.wire);top=m.top;rot=want=m.turn;if(fast||still){pose(1e3,60,0);head.position.z=Math.max(PARK,top+14);beam.position.z=head.position.z+27;mode='rest';m.after?.(9);onDone?.();spin.rotation.z=rot;draw()}else{mode='print';t0=performance.now();wake()}}
size();return{show,turn:d=>{want+=d;wake()},shot:async k=>{await show(k,1);const h=[...bed.children.filter(c=>c!==spin),...sc.children.filter(c=>c!==bed&&c!==floor&&!c.isLight)],f=[];h.forEach(o=>o.visible=false);floor.position.z=-.05;const p=cam.position.clone(),b=new T.Box3().setFromObject(spin),m=b.getCenter(new T.Vector3()),r=b.getSize(new T.Vector3()).length()/2;const A=cam.aspect;gl.setSize(800,600);cam.aspect=4/3;cam.position.copy(new T.Vector3(.42,-1,.5).normalize().multiplyScalar(r*3.5).add(m));cam.lookAt(m);cam.updateProjectionMatrix();draw();const u=c.toDataURL('image/webp',.9);h.forEach(o=>o.visible=true);floor.position.z=-28.2;size();return u},canvas:c}};
