/* Pages around the order: the file check, the battery sum and the questions. */
{
const $=i=>document.getElementById(i),C=window.iqCheck,W=window.iqSite;
/* ---- file check ---- */
const ERR={cad:'ملفات STEP وأمثالها نستلمها، بس المعاينة هنا لـ STL و 3MF و OBJ. دزه بالواتساب ونفحصه لك.',type:'هذا النوع ما ينفتح هنا. اختار STL أو 3MF أو OBJ.',big:'الملف ثقيل على المتصفح. دزه بالواتساب ونفحصه لك.',bad:'الملف فارغ أو خربان. صدّره من جديد وجرّب مرة ثانية.'};
let P=null,name='',busy=false;
const r1=x=>x>=100?Math.round(x):Math.round(x*10)/10;
function show(){const M=C.measure(P),d=C.ROT[M.best].map(([a])=>M.dim[a]),fit=C.fits(M.dim),bad=C.open(P),G=Object.entries(C.DENS).map(([k,v])=>[k,C.weigh(M.V,M.A,v)]),g=G[0][1],rg=x=>x<5?`${Math.max(1,Math.floor(x))} إلى ${Math.ceil(x*1.15)}`:`${Math.round(x*.88)} إلى ${Math.round(x*1.12)}`,mx=Math.max(...M.dim);
 $('chk').hidden=$('cNote').hidden=false;$('cN').textContent=name;$('cV').className='ver'+(fit?'':' bad');$('cV').textContent=mx<5?'تأكد من وحدة القياس':fit?'ينطبع قطعة وحدة':'أكبر من الطابعة، نقسمه لقطع ونركبه';
 const D=[['القياس',`‎${d.map(r1).join(' × ')}‎ ملم`],['الحجم',`${r1(M.V/1000)} سم³`],...G.map(([k,x])=>[`الوزن بـ ${k}`,`حوالي ${rg(x)} غم`])];$('cD').textContent='';for(const[k,v]of D){const a=document.createElement('dt'),b=document.createElement('dd');a.textContent=k;b.textContent=v;$('cD').append(a,b)}
 const t=[];if(bad)t.push(`بالملف فتحات أو حافات مكسورة (${bad}). نحاول نصلحها قبل الطباعة، والوزن هنا ممكن يفرق.`);else if(bad===0)t.push('المجسم مغلق وسليم.');t.push(M.over>.04?'بيه أجزاء معلقة، يحتاج دعامات بالطباعة.':'ينطبع بدون دعامات تقريباً، بالوضع المعروض.');if(M.base<30)t.push('القاعدة صغيرة، نزيد لها حافة حتى ما تنقلع.');if(Math.min(...M.dim)<.8)t.push('أكو سمك أقل من 0.8 ملم، ممكن ما يطلع.');
 $('cT').innerHTML=t.map(x=>`<li>${x}</li>`).join('');const odd=mx<5||mx>1200;$('cU').hidden=!odd;if(odd)$('cUb').innerHTML=(mx<5?[['متر',1000],['إنج',25.4],['سانتي',10]]:[['مايكرون',.001],['هو فعلاً هيچ',1]]).map(([n,k])=>`<button type="button" data-k="${k}">${n}</button>`).join('');
 last={name,dim:d.map(x=>Math.round(x)||1),w:Object.fromEntries(G.map(([k,x])=>[k,Math.max(1,Math.round(x))]))};try{C.viewer($('cv')).show(P,M,fit)}catch{}}
let last=null;
async function load(f){if(busy)return;busy=true;$('cE').hidden=true;$('dropT').textContent='دا أقرا الملف…';await new Promise(r=>setTimeout(r,30));try{P=await C.read(f);name=f.name.slice(0,80);show();$('chk').scrollIntoView({block:'start',behavior:'smooth'})}catch(e){$('cE').hidden=false;$('cE').textContent=ERR[e.message]||ERR.bad;$('chk').hidden=$('cNote').hidden=true}$('dropT').textContent='اختار ملفك أو اسحبه هنا';busy=false}
$('fin').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)load(f)};
for(const n of['dragenter','dragover'])$('drop').addEventListener(n,e=>{e.preventDefault();$('drop').classList.add('on')});for(const n of['dragleave','drop'])$('drop').addEventListener(n,e=>{e.preventDefault();$('drop').classList.remove('on')});$('drop').addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(f)load(f)});
$('cUb').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k;if(k===1)return $('cU').hidden=true;C.scale(P,k);show()};
addEventListener('iq3d',()=>box());
$('demo').onclick=()=>{if(!window.THREE)return;/* a small wall bracket, built here */
 const T=THREE,s=new T.Shape([[0,0],[70,0],[70,6],[34,6],[6,34],[6,60],[0,60]].map(p=>new T.Vector2(...p))),h=new T.Path();h.absarc(18,14,4.5,0,7,true);s.holes.push(h);P=new T.ExtrudeGeometry(s,{depth:40,bevelEnabled:false,curveSegments:24}).attributes.position.array.slice();name='مثال: حامل للحايط';show();$('chk').scrollIntoView({block:'start',behavior:'smooth'})};
$('vI').onclick=()=>C.viewer($('cv')).zoom(.8);$('vO').onclick=()=>C.viewer($('cv')).zoom(1.25);$('vR').onclick=()=>C.viewer($('cv')).spin(.8);
const use=()=>{W.file=last;return last};
$('cGo').onclick=()=>{const f=use();W.fill('print',{file:'إي، STL أو STEP أو 3MF',dim:f.dim.map(String)},'')};$('cNb').onclick=()=>window.iqNabda.withFile(use());

const hint=v=>$('nbH').hidden=v!=='home';addEventListener('iqview',e=>hint(e.detail));hint(document.querySelector('.view-p[data-view]:not([hidden]),[data-view]:not([hidden])')?.dataset.view);

/* ---- box designer: sizes are the inside, walls 2 mm ---- */
const PRE=[['أردوينو UNO',75,60,30],['ESP32',62,36,22],['راسبيري باي',93,64,30],['قياسي',0,0,0]];$('bP').innerHTML=PRE.map(([n],i)=>`<button type="button" data-i="${i}">${n}</button>`).join('');
let bx=null,first=true;const on=i=>$(i).getAttribute('aria-pressed')==='true';
function solid(w,d,r,holes,z,t){const T=THREE,rr=(P,w,d,r)=>{const x=w/2,y=d/2;P.moveTo(-x+r,-y);P.lineTo(x-r,-y);P.absarc(x-r,-y+r,r,-Math.PI/2,0);P.lineTo(x,y-r);P.absarc(x-r,y-r,r,0,Math.PI/2);P.lineTo(-x+r,y);P.absarc(-x+r,y-r,r,Math.PI/2,Math.PI);P.lineTo(-x,-y+r);P.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5);return P},s=rr(new T.Shape(),w,d,r);for(const[a,b,q,cx,cy]of holes){const o=rr(new T.Path(),a,b,q),pts=o.getPoints(8).map(p=>new T.Vector2(p.x+cx,p.y+cy));s.holes.push(new T.Path(pts))}const g=new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:8}),f=g.index?g.toNonIndexed():g;f.translate(0,0,z);return f.attributes.position.array}
function box(){const w=+$('bW').value,d=+$('bD').value,h=+$('bH').value,lid=on('bL'),ven=on('bV'),W2=w+4,D2=d+4,out=[W2,D2,h+2+(lid?2:0)],fit=C.fits(out),can=!!window.THREE;let g=0,q,M;bx={in:[w,d,h],out,lid,ven};
 if(can){const L=[solid(W2,D2,4,[],0,2),solid(W2,D2,4,[[w,d,2,0,0]],2,h)];
 if(lid){const H=[];if(ven){const n=Math.max(2,Math.min(9,Math.floor(w*.6/7))),l=d*.5;for(let i=0;i<n;i++)H.push([3,l,1.45,(i-(n-1)/2)*7,0])}L.push(solid(W2,D2,4,H,h+2+Math.max(14,h*.55),2))}
 const n=L.reduce((s,x)=>s+x.length,0);q=new Float32Array(n);let o=0;for(const x of L){q.set(x,o);o+=x.length}
 M=C.measure(q);g=C.weigh(M.V,M.A,1.24);M.best=0}
 for(const[i,v]of[['W',w],['D',d],['H',h]])$('ob'+i).textContent=v+' ملم';$('bV').hidden=!lid;for(const b of $('bP').children){const p=PRE[b.dataset.i];b.setAttribute('aria-pressed',p[1]?p[1]===w&&p[2]===d&&p[3]===h:!PRE.some(p=>p[1]===w&&p[2]===d&&p[3]===h))}
 $('bR').innerHTML=`<strong>${can?`حوالي ${Math.max(1,Math.round(g))} غم PLA+`:'‎'+out.join('×')+'‎ ملم'}</strong><p>من برّه ‎${out.join('×')}‎ ملم، وسمك الجدار 2 ملم. ${fit?'تنطبع بدون تقسيم.':'أكبر من الطابعة، نقسمها.'}</p>`;
 if(can&&!$('dBox').hidden)try{C.viewer($('bv')).show(q,M,fit,!first);first=false}catch{}}
for(const i of['bW','bD','bH'])$(i).oninput=box;$('bP').onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=PRE[b.dataset.i];if(p[1]){$('bW').value=p[1];$('bD').value=p[2];$('bH').value=p[3]}else $('bW').focus();box()};
for(const i of['bL','bV'])$(i).onclick=()=>{$(i).setAttribute('aria-pressed',!on(i));box()};
$('bv').onclick=e=>{const b=e.target.closest('[data-bv]');if(!b)return;const v=C.viewer($('bv'));b.dataset.bv==='0'?v.zoom(.8):b.dataset.bv==='1'?v.zoom(1.25):v.spin(.8)};
$('bGo').onclick=()=>{W.file=null;W.fill('design',{src:'فكرة',dim:bx.out.map(String),use:`علبة${bx.lid?' بغطاء':' مفتوحة'}${bx.lid&&bx.ven?' وفتحات تهوية':''}، من الداخل ‎${bx.in.join('×')}‎ ملم`,also:'إي، تصميم وطباعة'},'')};
new MutationObserver(()=>{if(!$('dBox').hidden)box()}).observe($('dBox'),{attributes:true,attributeFilter:['hidden']});box();

/* ---- website preview ---- */
const WK={'عرض أعمال':['شغلي قدامك','شوف الأعمال',['مشروع أول','مشروع ثاني','مشروع ثالث']],'عرض منتجات':['منتجاتنا وتفاصيلها','شوف المنتجات',['منتج أول','منتج ثاني','منتج ثالث']],'صفحة مشروع':['مشروع التخرج مالتنا','جرّب المحاكي',['الفكرة','القطع','النتائج']]},WC=[['بترولي','#0E5A6B'],['كحلي','#27406F'],['أخضر','#2F6B4F'],['عنابي','#7B2F48']];
let wk='عرض أعمال',wc=0,wb=false;$('wK').innerHTML=Object.keys(WK).map(k=>`<button type="button">${k}</button>`).join('');$('wC').innerHTML=WC.map(([n,c],i)=>`<button type="button" data-i="${i}"><i style="background:${c}"></i>${n}</button>`).join('');
const PIC=['<path d="M16 58 44 26l20 22 12-12 26 22Z" fill="currentColor" opacity=".55"/><circle cx="88" cy="22" r="8" fill="currentColor" opacity=".35"/>','<rect x="36" y="16" width="46" height="42" rx="6" fill="currentColor" opacity=".5"/><path d="M36 30h46" stroke="#fff" stroke-width="3"/>','<path d="M20 54V38h16v16zM46 54V24h16v30zM72 54V14h16v40z" fill="currentColor" opacity=".5"/>'];
function web(){const[t,b,l]=WK[wk],v=$('wv'),nm=$('wN').value.trim()||'اسم موقعك';v.className=wb?'':'mob';v.style.setProperty('--w',WC[wc][1]);v.innerHTML=`<div class="wh"><span></span><i>الرئيسية&nbsp; تواصل</i></div><div class="wt"><b></b><span>${b}</span></div><div class="wg">${l.map((x,i)=>`<div><svg viewBox="0 0 118 72" aria-hidden="true"><rect width="118" height="72" fill="#EAF0F1"/>${PIC[i]}</svg>${x}</div>`).join('')}</div><div class="wf">واتساب، إنستغرام</div>`;v.querySelector('.wh span').textContent=nm;v.querySelector('.wt b').textContent=t;
 for(const x of $('wK').children)x.setAttribute('aria-pressed',x.textContent===wk);for(const x of $('wC').children)x.setAttribute('aria-pressed',+x.dataset.i===wc);for(const x of $('wS').children)x.setAttribute('aria-pressed',(x.dataset.s==='1')===wb)}
$('wN').oninput=web;$('wK').onclick=e=>{const b=e.target.closest('button');if(b){wk=b.textContent;web()}};$('wC').onclick=e=>{const b=e.target.closest('button');if(b){wc=+b.dataset.i;web()}};$('wS').onclick=e=>{const b=e.target.closest('button');if(b){wb=b.dataset.s==='1';web()}};
$('wGo').onclick=()=>{const n=$('wN').value.trim();W.fill('web',{kind:wk,show:`${n?`اسمه ${n}، و`:''}اللون ${WC[wc][0]}`},'')};web();

/* ---- battery ---- */
const EX=[['حساس وشاشة',80],['أردوينو وسيرفو',350],['ESP32 واي فاي',160],['روبوت بمحركين',900]];$('kE').innerHTML=EX.map(([n,v])=>`<button type="button" data-v="${v}">${n}</button>`).join('');
function bat(){const c=+$('kC').value,i=+$('kI').value,h=c*.8/i;$('okC').textContent=`${c} mAh`;$('okI').textContent=`${i} mA`;for(const b of $('kE').children)b.setAttribute('aria-pressed',+b.dataset.v===i);const t=h>=48?`حوالي ${Math.round(h/24)} يوم`:h>=1?`حوالي ${h<10?Math.round(h*10)/10:Math.round(h)} ساعة`:`حوالي ${Math.round(h*60)} دقيقة`;$('kR').innerHTML=`<strong>${t}</strong><p>${c} × 0.8 ÷ ${i}. ${h<2?'قليل. زيد السعة، أو نطفي الحساسات من ما نحتاجها.':h>24?'زين لمشروع يبقى شغال وحده.':'زين للعرض والتجربة.'}</p>`}
$('kC').oninput=$('kI').oninput=bat;$('kE').onclick=e=>{const b=e.target.closest('button');if(b){$('kI').value=b.dataset.v;bat()}};bat();

/* ---- questions ---- */
$('fq').innerHTML=[['شگد السعر؟','حسب الوزن والخامة، ونگوله لك قبل ما نبدي. إذا عندك ملف، افحصه بالموقع ويطلع الوزن التقريبي.'],['ما عندي ملف، شنو أسوي؟','دز صورة أو رسمة باليد ويا القياسات. نصمم القطعة، تشوفها، وبعد موافقتك نطبعها.'],['شنو الملفات اللي تستلموها؟','STL و 3MF و STEP و OBJ. الأفضل STEP إذا تريد نعدل على التصميم.'],['أي خامة تناسبني؟','داخل البيت PLA+، بالشمس أو الرطوبة PETG، وللحرارة الأعلى ABS. ومحتار؟ اسأل نبضة.'],['أگدر أطلب قطعة وحدة؟','إي، قطعة وحدة أو كمية.'],['شگد أكبر قياس؟','225×225×265 ملم للقطعة الوحدة. الأكبر نقسمه لقطع ونركبها.'],['ليش تبين خطوط على القطعة؟','الطباعة تصير طبقة فوق طبقة، فتبقى خطوط خفيفة. الاتجاه وسمك الطبقة يقللون منها.'],['شلون الدفع والتوصيل؟','التوصيل لكل العراق، والقطع المطبوعة تدفع ثمنها عند الاستلام.'],['ملفي يبقى خاص؟','فحص الملف يصير بمتصفحك وما ينرفع. توصلنا نسخة بس إذا أنت دزيتها بالواتساب.'],['تسوون مشاريع تخرج؟','نسوي القطع والهيكل والإلكترونيك والمحاكي، ونشرح لك شلون تشتغل حتى تگدر تناقشها.']].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
}
