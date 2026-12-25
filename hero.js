/* Live simulators at the top of the simulators section: a robot arm, a radio signal and a solar panel. */
window.iqHero=(()=>{
const $=i=>document.getElementById(i),box=$('glS'),cv=box.querySelector('canvas'),c=cv.getContext('2d'),out=$('glR'),bar=$('glK'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const C={ink:'#1D3138',pri:'#0E5A6B',teal:'#2F8F9D',pale:'#8CC3CB',rose:'#D9707A',white:'#F6F3EC',grey:'#4B6470',land:'#A9C6CA'},PI=Math.PI;
let k='arm',on=false,vis=true,raf=0,W=0,H=0,last=0,t=0,ptr=null,used=false,ph=0,freq=2,dep=.7,sun=.3;const tip={x:0,y:0,set:false};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=x=>x*x*(3-2*x),near=(a,b,d,r=7)=>still?b:a+(b-a)*(1-Math.exp(-d*r));
const line=(pts,col,w,dash)=>{c.beginPath();pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash||[]);c.stroke();c.setLineDash([])};
const dot=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col;c.fill()},rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const word=(s,x,y,al='center')=>{c.direction='rtl';c.textAlign=al;c.font='700 14px Cairo,Tahoma,sans-serif';c.fillStyle=C.ink;c.fillText(s,x,y)};
const SIM={
arm(d){const g=H-84,a=Math.max(50,Math.min(g-90,(W-90)/2,170)),bx=W/2-a*.92,by=g-26,x1=bx+a*.9,x2=bx+a*1.75,y0=g-24;let tx,ty,hold=true,rest=null;
 if(ptr){tx=ptr.x;ty=ptr.y}else{const u=(t%5.6)/5.6,arc=q=>{const e=ease(clamp(q,0,1));tx=x1+(x2-x1)*e;ty=y0-Math.sin(e*PI)*a*.8};if(u<.5)arc(u/.42);else{arc(1-(u-.5)/.42);hold=false;rest=u<.72?[x2,1-clamp((u-.56)/.14,0,1)]:[x1,clamp((u-.74)/.14,0,1)]}}
 tx=Math.max(bx+12,tx);ty=clamp(ty,56,y0);let dx=tx-bx,dy=by-ty,D=Math.hypot(dx,dy),q=clamp(D,24,2*a-1)/(D||1);tx=bx+dx*q;ty=Math.min(y0,by-dy*q);
 if(!tip.set){tip.x=tx;tip.y=ty;tip.set=true}tip.x=near(tip.x,tx,d,ptr?9:22);tip.y=near(tip.y,ty,d,ptr?9:22);dx=tip.x-bx;dy=by-tip.y;D=clamp(Math.hypot(dx,dy),12,2*a-1);
 const bend=Math.acos(clamp(D*D/(2*a*a)-1,-1,1)),sh=Math.atan2(dy,dx)+bend/2,ex=bx+a*Math.cos(sh),ey=by-a*Math.sin(sh);
 rect(0,g,W,H-g,C.land);for(const x of[x1,x2])rect(x-24,g-5,48,5,C.grey);
 const cube=(x,y,o)=>{c.globalAlpha=o;rect(x-10,y,20,19,C.rose);c.globalAlpha=1};if(rest)cube(rest[0],y0,rest[1]);if(hold)cube(tip.x,tip.y,1);
 rect(bx-30,g-10,60,10,C.grey);rect(bx-15,g-28,30,20,C.grey);line([[bx,by],[ex,ey]],C.pri,20);line([[ex,ey],[tip.x,tip.y-14]],C.teal,14);line([[tip.x-13,tip.y+7],[tip.x-13,tip.y-6],[tip.x+13,tip.y-6],[tip.x+13,tip.y+7]],C.ink,4);
 for(const[x,y,r]of[[bx,by,12],[ex,ey,10],[tip.x,tip.y-14,7]]){dot(x,y,r,C.white);dot(x,y,r*.4,C.ink)}
 return`الكتف \u200e${Math.round(sh*180/PI)}°\u200e، الكوع \u200e${Math.round(180-bend*180/PI)}°\u200e`},
wave(d){const top=58,h=H-76-top,x0=16,w=W-124,n=Math.round(w/13);freq=near(freq,ptr?1+4*clamp((ptr.x-x0)/w,0,1):2.5+Math.sin(t*.5),d,5);dep=near(dep,ptr?1-.8*clamp((ptr.y-top)/h,0,1):.7+.25*Math.sin(t*.8),d,5);ph+=d*.75;
 const m1=top+h*.2,m2=top+h*.7,A=h*.17,E=h*.29,M=[],S=[],U=[],L=[];for(let i=0;i<=w;i+=1){const m=Math.sin(freq*2*PI*i/w-ph*freq),e=(1+dep*m)/(1+dep);M.push([x0+i,m1-A*m]);U.push([x0+i,m2-E*e]);L.push([x0+i,m2+E*e]);S.push([x0+i,m2-E*e*Math.sin(n*2*PI*i/w-ph*n)])}
 line([[x0,m1],[x0+w,m1]],C.land,2);line([[x0,m2],[x0+w,m2]],C.land,2);line(S,C.teal,2);line(U,C.rose,2.5,[6,6]);line(L,C.rose,2.5,[6,6]);line(M,C.pri,4);word('الرسالة',W-14,m1+5,'right');word('المرسلة',W-14,m2+5,'right');
 return`التردد \u200e${freq.toFixed(1)} kHz\u200e، عمق التضمين \u200e${Math.round(dep*100)}%\u200e`},
solar(d){const g=H-84,cx=W/2,rx=W*.43,ry=g-74,hf=Math.min(W*.1,42),py=g-44;sun=near(sun,ptr?clamp((ptr.x-(cx-rx))/(2*rx),.03,.97):.5-.44*Math.cos(t*.45),d,6);
 const sa=Math.acos(clamp(2*sun-1,-1,1)),sx=cx+rx*Math.cos(sa),sy=g-ry*Math.sin(sa)-6,arc=[];for(let i=0;i<=40;i++)arc.push([cx+rx*Math.cos(i/40*PI),g-ry*Math.sin(i/40*PI)-6]);line(arc,C.pale,2,[2,8]);
 const P=[[cx-W*.2,true,'متحرك'],[cx+W*.2,false,'ثابت']],R=[];for(const[x]of P)line([[sx,sy],[x,py]],C.white,3,[8,7]);dot(sx,sy,22,'rgba(255,255,255,.5)');dot(sx,sy,15,C.white);rect(0,g,W,H-g,C.land);
 for(const[x,mv,nm]of P){const lean=Math.atan2(sx-x,py-sy),tl=mv?clamp(lean,-PI/3,PI/3):0,v=Math.max(0,Math.cos(lean-tl));R.push(Math.round(v*100));line([[x,g],[x,py]],C.grey,8);c.save();c.translate(x,py);c.rotate(tl);rect(-hf,-9,hf*2,9,C.pri);for(let i=1;i<4;i++)rect(-hf+i*hf/2-1,-9,2,9,C.pale);c.restore();dot(x,py,6,C.white);word(nm,x,g+19);const bx=x+hf+14;rect(bx,g-50,9,50,C.white);rect(bx,g-50*v,9,50*v,mv?C.teal:C.rose)}
 return`ضوء المتحرك \u200e${R[0]}%\u200e، الثابت \u200e${R[1]}%\u200e`}};
function draw(now){raf=0;if(!on||!W||!H)return;const d=last?Math.min(.05,(now-last)/1e3):0;last=now;if(!still)t+=d;const r=Math.min(2,devicePixelRatio||1);c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,W,H);c.lineCap=c.lineJoin='round';const s=SIM[k](d),m=!used&&t%7>4?'حرّك إيدك على الشاشة وجرّب':s;if(out.textContent!==m)out.textContent=m;if(!still&&vis)go()}
function go(){if(!raf&&on)raf=requestAnimationFrame(draw)}
function size(){W=box.clientWidth;H=box.clientHeight;if(!W||!H)return;const r=Math.min(2,devicePixelRatio||1);cv.width=W*r;cv.height=H*r;tip.set=false;go()}
new ResizeObserver(size).observe(box);new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;last=0;if(vis)go()}).observe(box);
const put=e=>{const b=cv.getBoundingClientRect();ptr={x:e.clientX-b.left,y:e.clientY-b.top};used=true;go()},off=()=>{ptr=null;go()};
cv.addEventListener('pointerdown',put);cv.addEventListener('pointermove',put);for(const n of['pointerleave','pointercancel'])cv.addEventListener(n,off);cv.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')off()});
bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;k=b.dataset.h;ptr=null;for(const x of bar.children)x.setAttribute('aria-pressed',x===b);go()};
return{show(v){on=v;box.hidden=!v;last=0;if(v)size();else if(raf){cancelAnimationFrame(raf);raf=0}}}})();
