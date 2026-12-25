{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),KEY='iqeng-order-2';
/* ---- the six sections: details for the page, questions for the order ---- */
const file=['file','عندك ملف جاهز؟','pick',['إي، STL أو STEP أو 3MF','لا، عندي صورة أو رسمة','بس فكرة']],mat=['mat','الخامة','pick',['PLA+|داخل البيت','PETG|شمس ورطوبة','ABS|حرارة أعلى','ما أعرف|نختار لك']],dim=['dim','القياس التقريبي بالملم','dim'],qty=['qty','العدد','num'],col=['col','اللون','text','أبيض، أسود…'],lang=['lang','اللغة','pick',['عربي','إنكليزي','الاثنين']];
const SV={
design:{n:'تصميم قطعة',q:[['src','من شنو نبدي؟','pick',['صورة','رسمة ويا القياسات','قطعة مكسورة','فكرة']],dim,['use','القطعة شنو تسوي؟','text','تثبت راوتر عالحايط…'],['also','نطبعها هم؟','pick',['إي، تصميم وطباعة','لا، بس الملف']]]},
print:{n:'طباعة ملف جاهز',q:[file,mat,dim,qty,col]},
product:{n:'منتج معيّن',q:[['what','شنو المنتج؟','text','حامل موبايل للسيارة، علبة، مجسم…'],['ref','عندك صورة أو ملف؟','pick',['ملف جاهز','صورة','لا']],dim,qty,col]},
pcb:{n:'تصميم PCB والإلكترونيك',q:[['kind','شنو تحتاج؟','multi',['تصميم PCB','توصيل أردوينو','علبة للبورد']],['parts','القطع والحساسات','text','أردوينو UNO، حساس حرارة…'],['pow','مصدر الطاقة','pick',['بطارية','USB','محول','ما أعرف']]]},
sim:{n:'محاكي',q:[['topic','موضوع المشروع','text','جسر متحرك، شبكة فايبر…'],['vars','شنو يغيّر المستخدم؟','text','السرعة، الوزن، المسافة…'],lang,['three','شكل العرض','pick',['3D','رسم 2D','ما أعرف']]]},
web:{n:'موقع',q:[['kind','نوع الموقع','pick',['عرض أعمال','عرض منتجات','صفحة مشروع','شي ثاني']],['show','شنو ينعرض بيه؟','text','أعمالي وتفاصيلها…'],lang,['brand','عندك شعار وألوان؟','pick',['إي','لا، سووه لي']]]}};
/* ---- the three sections: k lists the kinds of order inside each, tools the things to try on its page ---- */
const GR={
pcb:{n:'تصميم PCB والإلكترونيك',t:'PCB وإلكترونيك',s:'بوردات إلكترونية ومشاريع أردوينو.',k:['pcb'],p:'نصمم البورد من فكرتك أو مخططك، ونوصل أردوينو والحساسات، ونطبع علبة على قياسه.',
 do:['تصميم بورد PCB','توصيل أردوينو وحساسات وشاشات','محركات وسيرفو','علبة مطبوعة للبورد'],need:['المشروع شنو يسوي','القطع اللي عندك أو تريدها','مصدر الطاقة: بطارية، USB، لو محول'],step:['تشرح المشروع والقطع','نرسم المخطط وتراجعه','نصمم البورد أو نوصل القطع','نجربه، وبعدها تستلمه'],
 tools:[['dBrd','افحص ملفات البورد'],['dBat','كم تشتغل البطارية']],
 ex:[['uno1.jpg','أردوينو وشاشة','ويا حامل بطاريات'],['uno2.jpg','أردوينو وحساسات','شاشة وحساس حرارة وحساس غاز'],['solar.jpg','لوح شمسي متحرك','قاعدة مطبوعة وأردوينو']]},
print:{n:'تصميم القطع والطباعة 3D',t:'قطع وطباعة 3D',s:'من فكرة أو صورة أو ملف، لقطعة بيدك.',k:['design','print','product'],p:'عندك فكرة أو ملف أو قطعة مكسورة؟ نصممها وتشوفها، وبعدها نطبعها. القطعة الوحدة لحد ‎225×225×265‎ ملم، والأكبر نقسمها ونركبها.',
 do:['تصميم من صورة أو رسمة أو قطعة مكسورة','علب وحوامل وقطع ميكانيكية','طباعة ملفك، قطعة وحدة أو كمية','قطع غيار وهدايا ومجسمات'],need:['ملف 3D، أو صورة، أو رسمة ويا القياسات','وين تنستخدم: شمس، حرارة، لو وزن','اللون والعدد'],step:['تدز الفكرة أو الملف','نصمم أو نفحص، وتشوف الشكل والسعر','نطبعها بعد موافقتك','توصلك، وتدفع عند الاستلام'],
 tools:[['dBox','صمم علبتك'],['dMat','اختار الخامة'],['dDir','اتجاه الطباعة'],['dTip','جهّز ملفك']],
 ex:[['printer.mp4','الطابعة وهي تشتغل','Elegoo Neptune 4 Pro'],['case.jpg','علبة جهاز','تصميم 3D'],['parts.jpg','قطع قبل التركيب','مسننات ومفاصل وقواعد'],['chassis.jpg','هيكل مشروع','مطبوع ومركب']]},
sim:{n:'المحاكيات والمواقع',t:'محاكيات ومواقع',s:'محاكي يشرح مشروعك، وموقع يعرض شغلك.',k:['sim','web'],p:'صفحة تغيّر بيها الأرقام وتشوف النتيجة تتحرك، أو موقع مرتب يعرض شغلك. على الموبايل والحاسبة.',
 do:['محاكي 3D أو رسم متحرك لمشروعك','موقع يعرض أعمالك أو منتجاتك','صفحة لمشروع التخرج','عربي وإنكليزي'],need:['موضوع المشروع أو الموقع','للمحاكي: المعادلات والأرقام','للموقع: الصور والنصوص والشعار'],step:['تشرح لنا الفكرة','نسوي نسخة أولى وتجربها','نعدل حسب ملاحظاتك','تستلم رابط يشتغل'],
 tools:[['dSim','جرّب محاكي'],['dWeb','شوف شكل موقعك']]}};
Object.setPrototypeOf(GR,null);/* earlier addresses still open the right section */
const OLD={__proto__:null,design:'print',product:'print',web:'sim'},grp=k=>Object.keys(GR).find(g=>GR[g].k.includes(k)),TL={};
const WK=[['bridge.jpg','جسر متحرك','مطبوع قطعة قطعة، ويا محركات وبطاريات'],['printer.mp4','الطابعة وهي تشتغل','Elegoo Neptune 4 Pro'],['parts.jpg','قطع قبل التركيب','مسننات ومفاصل وقواعد'],['chassis.jpg','هيكل مشروع','مطبوع ومركب، بمفاصل على سيرفو'],['solar.jpg','لوح شمسي متحرك','قاعدة ومسنن مطبوعين، وأردوينو'],['uno1.jpg','أردوينو وشاشة','ويا حامل بطاريات'],['uno2.jpg','أردوينو وحساسات','شاشة وحساس حرارة وحساس غاز'],['case.jpg','علبة جهاز','تصميم 3D'],['p-robot.webp','برغي','روبوت مكتب من تصميمنا، تصميم 3D']];
Object.setPrototypeOf(SV,null);/* an address such as #constructor is not a section */
const GOV=['بغداد','البصرة','نينوى','أربيل','السليمانية','دهوك','حلبجة','كركوك','صلاح الدين','ديالى','الأنبار','بابل','كربلاء','النجف','واسط','القادسية','المثنى','ذي قار','ميسان'];

/* ---- state: kept in this browser, and across a reload ---- */
let S={svc:'design',a:{},name:'',gov:'',day:'',note:'',bot:null,file:null};
/* text a visitor types or a file name carries: no control or direction-flipping characters, and a sane length */
const tidy=(s,n=200)=>String(s??'').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b\u202a-\u202e\u2060-\u206f\ufeff]/g,'').slice(0,n);
const ok=o=>{if(!o||typeof o!=='object'||!SV[o.svc])return null;const a={};for(const k in SV)if(o.a?.[k]&&typeof o.a[k]==='object'){a[k]={};for(const[i,,t]of SV[k].q){const v=o.a[k][i],many=t==='dim'||t==='multi';if(many){if(Array.isArray(v))a[k][i]=v.slice(0,12).map(x=>tidy(x))}else if(v!=null)a[k][i]=tidy(v)}}
 const f=o.file,F=f&&Array.isArray(f.dim)&&f.w&&typeof f.w==='object'?{name:tidy(f.name,80),dim:f.dim.slice(0,3).map(x=>+x||1),w:Object.fromEntries(['PLA+','PETG','ABS'].map(k=>[k,+f.w[k]||1]))}:null;
 return{svc:o.svc,a,name:tidy(o.name,60),gov:tidy(o.gov,30),day:/^\d{4}-\d\d-\d\d$/.test(o.day)?o.day:'',note:tidy(o.note,600),bot:o.bot&&typeof o.bot==='object'?o.bot:null,file:F}},save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
window.claude?.hot?.snapshot?.(()=>S);
const ans=()=>S.a[S.svc]||(S.a[S.svc]={});

/* on our own hosting each section has a real address (/print), so a search engine can list it; elsewhere it is #print */
const PG=document.documentElement.hasAttribute('data-pages'),TT=PG&&document.title.split('|').pop().trim(),KN=k=>k==='home'||!!GR[k]||!!OLD[k]||['work','order','check','faq'].includes(k),U=k=>PG?(k==='home'?'./':k):'#'+k;
const NM={work:'شغلنا',order:'الطلب',check:'افحص ملف 3D',faq:'أسئلة تتكرر'};
function here(){const h=location.hash.slice(1);if(!PG)return h;if(h&&KN(h)){history.replaceState(null,'',new URL(U(OLD[h]||h),document.baseURI));return h}const p=location.pathname.slice(new URL(document.baseURI).pathname.length).split('/')[0].replace(/\.html$/,'');return KN(p)?p:'home'}
function go(k){if(!PG){if(location.hash==='#'+k)route();else location.hash=k;return}const u=new URL(U(k),document.baseURI);if(u.pathname!==location.pathname)history.pushState(null,'',u);route()}
if(PG){addEventListener('popstate',()=>route());document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target)return;const u=new URL(a.href),b=new URL(document.baseURI);if(u.origin!==b.origin||!u.pathname.startsWith(b.pathname))return;const k=u.pathname.slice(b.pathname.length).replace(/(\.html|\/)$/,'')||'home';if(KN(k)){e.preventDefault();go(k)}})}
/* ---- pages: one address each ---- */
const pos={'uno1.jpg':'50% 0%','uno2.jpg':'50% 100%'};
const pics=l=>l.map(([f,n,p])=>`<figure>${f.endsWith('mp4')?`<div class="vid"><video src="img/${f}" poster="img/printer.jpg" muted loop playsinline preload="none"></video><button type="button">شغّل المقطع</button></div>`:`<img src="img/${f}" alt="${n}" loading="lazy"${pos[f]?` style="object-position:${pos[f]}"`:''}>`}<figcaption><b>${n}</b><span>${/^[A-Z]/.test(p)?`<bdi>${p}</bdi>`:p}</span></figcaption></figure>`).join('');
/* the printing card: two twisted abstract forms, built layer by layer like a print */
function art(){const form=(cx,by,H,R,n,tw,ph,N,lo,hi)=>{const M=60,col=s=>`rgb(${lo.map((a,i)=>Math.round(a+(hi[i]-a)*s)).join()})`,ring=i=>{const t=i/N,q=R*(.78+.22*Math.cos(t*2*Math.PI));return Array.from({length:M},(_,j)=>{const a=j/M*2*Math.PI,r=q*(1+.2*Math.cos(n*(a-ph-tw*t)));return[r*Math.cos(a),r*Math.sin(a)]})},at=(p,i)=>(cx+p[0]).toFixed(1)+' '+(by-H*i/N+p[1]*.36).toFixed(1);let o='',A=ring(0);
 for(let i=0;i<N;i++){const B=ring(i+1),D={};for(let j=0;j<M;j++){const k=(j+1)%M,dx=A[k][0]-A[j][0],dy=A[k][1]-A[j][1],l=Math.hypot(dx,dy)||1,nx=dy/l,ny=-dx/l;if(ny<-.2)continue;const s=Math.max(0,Math.min(10,Math.round((.42+.5*(ny*.75-nx*.65)-(i%2?.12:0))*10)));D[s]=(D[s]||'')+`M${at(A[j],i)}L${at(A[k],i)}L${at(B[k],i+1)}L${at(B[j],i+1)}Z`}
  for(const s in D)o+=`<path d="${D[s]}" fill="${col(s/10)}" stroke="${col(s/10)}" stroke-width=".7"/>`;o+=`<path d="M${B.map(p=>at(p,i+1)).join('L')}Z" fill="${col(i===N-1?1:.6)}"/>`;A=B}return o};
 return`<svg viewBox="0 0 400 300" aria-hidden="true"><ellipse cx="215" cy="262" rx="162" ry="30" fill="#1D3138" opacity=".14"/>${form(165,245,195,78,3,2.2,.5,34,[14,90,107],[140,195,203])}${form(305,262,90,44,4,-1.5,.3,16,[140,162,170],[246,243,236])}</svg>`}
$('boxes').innerHTML=Object.entries(GR).map(([k,v])=>`<a href="${U(k)}">${k==='print'?art():`<img src="img/${k==='pcb'?'pcb':'c-'+k}.webp" alt="">`}<div><h2>${v.n}</h2><p>${v.s}</p></div></a>`).join('');
$('tabs').innerHTML=Object.entries(GR).map(([k,v])=>`<a href="${U(k)}" data-t="${k}">${v.t}</a>`).join('');$('ph').innerHTML=pics(WK);
document.addEventListener('click',e=>{const b=e.target.closest('.vid button');if(!b)return;const v=b.previousElementSibling;if(v.paused){v.play().catch(()=>{});b.textContent='وقّف'}else{v.pause();b.textContent='شغّل المقطع'}});
let scene=null,cur='';
const li=a=>a.map(x=>`<li>${x}</li>`).join('');
const TOOLS=Object.values(GR).flatMap(g=>g.tools.map(t=>t[0]));
function tool(id){if(!cur||!GR[cur].tools.some(t=>t[0]===id))return;TL[cur]=id;for(const t of TOOLS)$(t).hidden=t!==id;for(const b of $('dTl').children)if(b.dataset.tool)b.setAttribute('aria-pressed',b.dataset.tool===id);if(id==='dSim'){bridge();fiber()}}
$('dTl').onclick=e=>{const b=e.target.closest('[data-tool]');if(b)tool(b.dataset.tool)};
function detail(k){const v=GR[k];cur=k;$('dT').textContent=v.n;$('dP').textContent=v.p;$('dDo').innerHTML=li(v.do);$('dNeed').innerHTML=li(v.need);$('dStep').innerHTML=v.step.map(x=>`<li><span>${x}</span></li>`).join('');$('dEx').hidden=!v.ex;$('dPics').className='pics'+(v.ex?.length===4?' four':'');$('dPics').innerHTML=v.ex?pics(v.ex):'';$('glP').src=`img/s-${k}.webp`;
 $('dTl').innerHTML=v.tools.map(([id,n])=>`<button type="button" data-tool="${id}">${n}</button>`).join('')+(k==='print'?`<a href="${U('check')}">افحص ملف 3D</a>`:'');tool(TL[k]||v.tools[0][0]);
 for(const t of $('tabs').children)t.dataset.t===k?t.setAttribute('aria-current','page'):t.removeAttribute('aria-current');film();play()}
/* the board section shows a clip of a real board, the simulators section runs live ones; printing keeps the printer */
function film(){const on=cur==='pcb',b=$('glV'),v=b.firstElementChild;$('gl').classList.toggle('film',on||cur==='sim');window.iqHero?.show(cur==='sim');$('gl').setAttribute('aria-label',on?'مقطع لوحة إلكترونية':cur==='sim'?'محاكيات حية تجربها بنفسك':'طابعة ثلاثية الأبعاد تطبع مثال من هذا القسم');b.hidden=!on;
 const t=x=>b.lastElementChild.textContent=x?'وقّف':'شغّل المقطع';if(!on){v.pause();return t(0)}if(!matchMedia('(prefers-reduced-motion:reduce)').matches)v.play().then(()=>t(1)).catch(()=>t(0))}
function play(){if(cur==='pcb'||cur==='sim')return;if(scene&&cur)scene.show(cur).then(()=>$('gl').classList.add('on')).catch(()=>{});else if(!scene&&window.iqReady&&cur)boot()}
function boot(){try{scene=iqScene($('gl'));window.iqS=scene;play()}catch(e){scene=null;$('gl').querySelector(':scope>canvas')?.remove();window.iqReady=0}}
window.iq3d=()=>{const s=document.createElement('script');s.src='scene.js';s.onload=()=>{window.iqReady=1;play()};document.body.append(s)};
{const t=document.createElement('script');t.src='lib/three.min.js';t.onload=()=>{iq3d();dispatchEvent(new Event('iq3d'))};document.body.append(t)}
function route(first){const h0=here(),h=OLD[h0]||h0,v=GR[h]?'svc':['work','order','check','faq'].includes(h)?h:'home';for(const s of document.querySelectorAll('[data-view]'))s.hidden=s.dataset.view!==v;for(const a of document.querySelectorAll('[data-nav]'))a.dataset.nav===(v==='svc'?'home':v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 if(v==='svc'){if(!GR[h].k.includes(S.svc)||OLD[h0])S.svc=SV[h0]&&OLD[h0]?h0:GR[h].k[0];detail(h)}else{cur='';film()}window.dispatchEvent(new CustomEvent('iqview',{detail:v}));if(v==='order'){form();out()}if(PG&&first!==true)document.title=(h==='home'||!KN(h)?'':(GR[h]?.n||NM[h])+' | ')+TT;if(first!==true){scrollTo(0,0);document.querySelector(`[data-view=${v}] h1`).focus({preventScroll:true})}}
if(!PG)addEventListener('hashchange',()=>route());else addEventListener('hashchange',()=>{if(KN(location.hash.slice(1)))route()});

/* ---- order form ---- */
const chips=(id,opts,val,multi)=>`<div class="ch" data-q="${id}"${multi?' data-m':''}>${opts.map((o,i)=>{const[a,b]=o.split('|');return`<button type="button" id="q-${id}-${i}" data-v="${a}" aria-pressed="${multi?(val||[]).includes(a):val===a}">${/^[A-Z]/.test(a)?`<bdi>${a}</bdi>`:a}${b?`<small>${b}</small>`:''}</button>`}).join('')}</div>`;
const field=([id,l,t,x])=>{const v=ans()[id];
 if(t==='pick'||t==='multi')return`<fieldset class="f w"><legend>${l}</legend>${chips(id,x,v,t==='multi')}</fieldset>`;
 if(t==='dim'){const d=v||[];return`<div class="f w"><span>${l}</span><div class="dim">${['طول','عرض','ارتفاع'].map((n,i)=>`<input id="q-dim-${i}" data-q="dim" data-i="${i}" inputmode="numeric" placeholder="${n}" maxlength="6" aria-label="${n} بالملم" value="${esc(d[i]||'')}">`).join('')}</div><small id="fit"></small></div>`}
 return`<div class="f${t==='text'&&id!=='col'?' w':''}"><label for="q-${id}">${l}</label><input id="q-${id}" data-q="${id}" maxlength="200" ${t==='num'?'inputmode="numeric"':''} placeholder="${x||''}" value="${esc(v||'')}"></div>`};
const OPT=['col','brand','also','three','pow'];let more=false;
function form(){const q=SV[S.svc].q,f=S.file&&['print','design','product'].includes(S.svc);
 $('form').innerHTML=`<fieldset class="f"><legend>القسم</legend><div class="ch">${Object.entries(GR).map(([k,v])=>`<button type="button" id="g-${k}" data-gr="${k}" aria-pressed="${v.k.includes(S.svc)}">${v.n}</button>`).join('')}</div></fieldset>`+(GR[grp(S.svc)].k.length>1?`<fieldset class="f"><legend>شنو تحتاج؟</legend><div class="ch">${GR[grp(S.svc)].k.map(k=>`<button type="button" id="k-${k}" data-svc="${k}" aria-pressed="${k===S.svc}">${SV[k].n}</button>`).join('')}</div></fieldset>`:'')+(f?`<div class="fc"><span><b>ملفك: <bdi>${esc(S.file.name)}</bdi></b><br>القياس والوزن ينضافون للرسالة</span><button type="button" id="rmf" data-rmf="1">شيله</button></div>`:'')+q.filter(x=>!OPT.includes(x[0])).map(field).join('')
 +`<div class="f"><label for="name">اسمك</label><input id="name" maxlength="60" data-s="name" autocomplete="name" value="${esc(S.name)}"></div><div class="f"><label for="gov">المحافظة</label><select id="gov" data-s="gov"><option value="">اختار</option>${GOV.map(g=>`<option${g===S.gov?' selected':''}>${g}</option>`).join('')}</select></div>`
 +`<details id="more"${more||S.day||S.note||OPT.some(k=>ans()[k])?' open':''}><summary>تفاصيل اختيارية</summary><div>${q.filter(x=>OPT.includes(x[0])).map(field).join('')}<div class="f"><label for="day">تحتاجه يوم</label><input type="date" id="day" data-s="day" value="${esc(S.day)}"></div><div class="f"><label for="note">ملاحظات</label><textarea id="note" maxlength="600" data-s="note" placeholder="أي شي لازم نعرفه">${esc(S.note)}</textarea></div></div></details>`;$('more').ontoggle=e=>more=e.target.open;fit()}
const num=s=>parseFloat(String(s||'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace('٫','.'))||0;
function fit(){const e=$('fit');if(!e)return;const d=(ans().dim||[]).map(num).filter(Boolean).sort((a,b)=>a-b);e.textContent=d.length<3?'ما تعرفه بالضبط؟ اكتب التقريبي.':(d[2]<=265&&d[1]<=225&&d[0]<=225)?'ينطبع قطعة وحدة.':'أكبر من الطابعة، نقسمه لقطع ونركبه.'}
$('form').onsubmit=e=>e.preventDefault();
$('form').oninput=$('form').onchange=e=>{const t=e.target,{q,i,s}=t.dataset;if(s)S[s]=t.value;else if(q==='dim'){const d=ans().dim||(ans().dim=[]);d[i]=t.value;fit()}else if(q)ans()[q]=t.value;out()};
$('form').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=b.id;if(b.dataset.rmf)S.file=null;else if(b.dataset.gr){if(grp(S.svc)!==b.dataset.gr)S.svc=GR[b.dataset.gr].k[0]}else if(b.dataset.svc)S.svc=b.dataset.svc;else{const w=b.parentElement,q=w.dataset.q,v=b.dataset.v,A=ans();if('m'in w.dataset){const l=A[q]||[];A[q]=l.includes(v)?l.filter(x=>x!==v):[...l,v]}else A[q]=A[q]===v?undefined:v}form();out();$(id)?.focus({preventScroll:true})};

/* ---- the message ---- */
function out(){const v=SV[S.svc],A=ans(),L=['السلام عليكم، أريد أطلب من موقعكم','',`القسم: ${GR[grp(S.svc)].n}`],miss=[];if(GR[grp(S.svc)].k.length>1)L.push(`المطلوب: ${v.n}`);
 const F=S.file&&['print','design','product'].includes(S.svc)?S.file:null;for(const[id,l,t]of v.q){if(F&&id==='dim')continue;let x=A[id];if(t==='dim'){x=(x||[]).filter(y=>y&&y.trim());x=x.length?'‎'+x.join('×')+'‎ ملم':''}else if(Array.isArray(x))x=x.join('، ');x=(x||'').trim();const n=l.replace('؟','').replace(' بالملم','');if(x)L.push(`${n.replace(/^عندك/,'عندي')}: ${x}`);else if(!['col','brand','also','three','pow'].includes(id))miss.push(n)}
 if(F)L.push(`الملف: ${F.name}`,`قياسه: ‎${F.dim.join('×')}‎ ملم`,`وزنه التقريبي: ${F.w[A.mat]||F.w['PLA+']} غم للقطعة`)
 L.push('');if(S.name.trim())L.push(`الاسم: ${S.name.trim()}`);else miss.push('اسمك');if(S.gov)L.push(`المحافظة: ${S.gov}`);else miss.push('المحافظة');if(S.day){const d=S.day.split('-');L.push(`أحتاجه يوم: ${+d[2]}/${+d[1]}/${d[0]}`)}if(S.note.trim())L.push(`ملاحظات: ${S.note.trim()}`);
 $('msg').textContent=L.join('\n').trim();$('miss').textContent=miss.length?`بعده ناقص: ${miss.join('، ')}.`:'كامل، ما ناقصه شي.';save()}
$('copy').onclick=async()=>{const m=$('msg');let done=false;try{await navigator.clipboard.writeText(m.textContent);done=true}catch{const r=document.createRange();r.selectNodeContents(m);const s=getSelection();s.removeAllRanges();s.addRange(r);try{done=document.execCommand('copy')}catch{}}$('copy').textContent=done?'انتسخت، روح للواتساب':'الرسالة محددة، انسخها';setTimeout(()=>$('copy').textContent='انسخ الرسالة',3500)};
$('clear').onclick=()=>{S={...S,file:null,a:{},name:'',gov:'',day:'',note:''};form();out()};

/* ---- simulator 1: bridge ---- */
let FS=1;const svgT=(x,y,s,c='#1D3138',z=17,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z*FS}" font-weight="800" text-anchor="${a}"${/[\u0600-\u06ff]/.test(s)?' direction="rtl"':''}>${s}</text>`;
function bridgeMath(L,m,c,a){const net=(m*L/2-c*4)/1000,now=Math.abs(net)*Math.cos(a*Math.PI/180);return{net,max:Math.abs(net),now}}
function bridge(){if(!$('bridge').clientWidth)return;FS=$('bridge').clientWidth<520?1.3:1;const L=+$('bL').value,m=+$('bM').value,c=+$('bC').value,a=+$('bA').value,r=bridgeMath(L,m,c,a);
 $('oL').textContent=L+' سم';$('oM').textContent=m+' غم';$('oC').textContent=c?c+' غم':'بدون';$('oA').textContent=a+'°';
 const px=215,py=212,len=70+L*7.2,ang=-a,cw=c?16+Math.cbrt(c)*3.6:0,far=px+len+6,bt=a>55?1:a/55,by=348-bt*0,boatX=(px+far)/2;
 $('bridge').innerHTML=`<rect width="720" height="420" fill="#DCEAEC"/><circle cx="610" cy="78" r="34" fill="#fff"/><path d="M0 250Q120 190 250 236T520 226T720 240V420H0Z" fill="#C3D9DB"/><rect y="318" width="720" height="102" fill="#7DB6C6"/><path d="M0 334q45-10 90 0t90 0 90 0 90 0 90 0 90 0 90 0 90 0V318H0Z" fill="#A5CFD9" opacity=".5"/>
 <g transform="translate(${boatX} ${by-6+(1-bt)*18}) scale(${.8+.25*bt})"><path d="M-46 0H46L32 24H-34Z" fill="#F6F3EC"/><path d="M-4 -4V-${Math.round(24+48*bt)}L30 -8Z" fill="#D9707A"/><rect x="-7" y="-${Math.round(26+50*bt)}" width="4" height="${Math.round(26+50*bt)}" fill="#35464F"/></g>
 <path d="M0 ${py-6}H${px-30}V420H0Z" fill="#C6BFB1"/><rect y="${py-10}" width="${px-22}" height="12" fill="#F2EFE8"/><path d="M${far} ${py-6}H720V420H${far}Z" fill="#C6BFB1"/><rect x="${far-2}" y="${py-10}" width="${722-far}" height="12" fill="#F2EFE8"/>
 <rect x="${px-26}" y="${py+4}" width="52" height="120" fill="#E4E0D8"/><rect x="${px-26}" y="${py+4}" width="16" height="120" fill="#CFCABF"/>
 <g transform="rotate(${ang} ${px} ${py})"><rect x="${px-52}" y="${py-10}" width="${len+52}" height="13" rx="2" fill="#2F8F9D"/><path d="${Array.from({length:Math.floor(len/34)},(_,i)=>`M${px+i*34+4} ${py-12}l17 -24l17 24`).join('')}M${px+20} ${py-36}H${px+Math.floor(len/34)*34-14}" fill="none" stroke="#0E5A6B" stroke-width="4" stroke-linejoin="round"/>${c?`<rect x="${px-46-cw/2}" y="${py+3}" width="${cw}" height="${cw}" rx="3" fill="#D9707A"/>`:''}</g>
 <rect x="${px-24}" y="${py-18}" width="48" height="36" rx="5" fill="#4B6470"/><circle cx="${px}" cy="${py}" r="9" fill="#F6F3EC"/><circle cx="${px}" cy="${py}" r="3" fill="#35464F"/>${svgT(px,py+42,'سيرفو','#1D3138',16)}
 ${a>3?`<path d="M${px+92} ${py}A92 92 0 0 0 ${px+92*Math.cos(a*Math.PI/180)} ${py-92*Math.sin(a*Math.PI/180)}" fill="none" stroke="#4B6470" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>`:''}`;
 const n=r.max*2,[cls,t]=r.max<.05?['ok','متوازن، أصغر سيرفو يكفي']:n<=1.8?['ok','SG90 يكفي']:n<=9.4?['ok','MG996R يكفي']:['bad','السيرفو وحده ما يكفي'];
 $('bR').className='res '+cls;$('bR').innerHTML=`<strong>${t}</strong><p>أعلى عزم ببداية الفتح: <bdi>${r.max.toFixed(2)}</bdi> كغم·سم، وبهاي الزاوية <bdi>${r.now.toFixed(2)}</bdi>. ${cls==='bad'?'زيد الثقل الموازن أو استخدم محرك ويا مسننات.':r.net<-.05?'الثقل الموازن أثقل من السطح، نقّصه.':''}</p>`;$('bGo').textContent=a>=60?'سكّر الجسر':'افتح الجسر'}
for(const i of['bL','bM','bC','bA'])$(i).oninput=()=>{cancelAnimationFrame(bAn);bridge()};
let bAn=0;$('bGo').onclick=()=>{const el=$('bA'),to=+el.value>=60?0:80,fr=+el.value;if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.value=to;return bridge()}cancelAnimationFrame(bAn);const t0=performance.now(),go=t=>{const k=Math.min(1,(t-t0)/1500),e=k*k*(3-2*k);el.value=fr+(to-fr)*e;bridge();if(k<1)bAn=requestAnimationFrame(go)};bAn=requestAnimationFrame(go)};

/* ---- simulator 2: fiber ---- */
const SPL={8:10.5,16:13.8,32:17.1,64:20.5};let spl=32;
const fiberMath=(d,s,c,w)=>{const f=d*.25,k=c*.3,l=w*.1;return{f,s:SPL[s],k,l,loss:f+SPL[s]+k+l,rx:3-(f+SPL[s]+k+l)}};
$('fS').innerHTML=Object.keys(SPL).map(s=>`<button type="button" id="sp-${s}" data-s="${s}">1:${s}</button>`).join('');
$('fS').onclick=e=>{const b=e.target.closest('button');if(b){spl=+b.dataset.s;fiber()}};
function fiber(){if(!$('fiber').clientWidth)return;FS=$('fiber').clientWidth<520?1.6:1;const d=+$('fD').value,c=+$('fC').value,w=+$('fW').value,r=fiberMath(d,spl,c,w);for(const b of $('fS').children)b.setAttribute('aria-pressed',+b.dataset.s===spl);
 $('oD').textContent=d+' كم';$('oN').textContent=c;$('oW').textContent=w;
 const y=p=>70+(5-p)*(250/37),x=[80,300,400,640],P=[3,3-(r.f*.8+(r.k+r.l)/2),0,r.rx];P[2]=P[1]-r.s;const col=r.rx>=-25?'#1F7F6B':r.rx>=-27?'#8A5A9B':'#C0394B',n2=v=>+v.toFixed(2),f=v=>'‎'+(v>0?'+':'')+n2(v);
 $('fiber').innerHTML=`<rect width="720" height="420" fill="#EDF4F4"/>${[0,-10,-20,-30].map(v=>`<path d="M70 ${y(v)}H690" stroke="#CFDCDE" stroke-width="1.5"/>${svgT(58,y(v)+5,v,'#54666D',14,'end')}`).join('')}
 <path d="M70 ${y(-27)}H690" stroke="#C0394B" stroke-width="2.5" stroke-dasharray="7 6"/>${svgT(FS>1?235:180,y(-27)-8,'أقل من هذا ما يشتغل','#A92F40',15)}
 <path d="M${x[0]} ${y(P[0])}L${x[1]} ${y(P[1])}L${x[2]} ${y(Math.max(-33,P[2]))}L${x[3]} ${y(Math.max(-33,P[3]))}V${y(-32)}H${x[0]}Z" fill="${col}" opacity=".16"/><path d="M${x[0]} ${y(P[0])}L${x[1]} ${y(P[1])}L${x[2]} ${y(Math.max(-33,P[2]))}L${x[3]} ${y(Math.max(-33,P[3]))}" fill="none" stroke="${col}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
 ${svgT(x[0]+44,y(P[0])-14,f(P[0]),'#1D3138',18)}${svgT(x[3]-(FS>1?34:4),y(Math.max(-33,P[3]))-16,f(P[3])+' dBm',col,24,'middle')}${svgT(x[2]+(FS>1?84:50),(y(P[1])+y(Math.max(-33,P[2])))/2-8,'السبلتر ‎-'+r.s,'#1D3138',16)}
 <path d="M112 360H322M378 360H600" stroke="#8CC3CB" stroke-width="5"/><g fill="#fff" stroke="#7E939B" stroke-width="2"><rect x="44" y="334" width="72" height="50" rx="6"/><path d="M322 360L378 334V386Z"/><rect x="600" y="340" width="70" height="40" rx="6"/></g>${[0,1,2].map(i=>`<circle cx="${56+i*14}" cy="346" r="3.5" fill="#1F7F6B"/>`).join('')}<circle cx="614" cy="352" r="4" fill="${col}"/><path d="M660 340V322M650 340V326" stroke="#7E939B" stroke-width="4" stroke-linecap="round"/>${svgT(80,373,'OLT','#1D3138',16)}${svgT(350,FS>1?411:402,'1:'+spl,'#1D3138',15)}${svgT(640,371,'ONT','#1D3138',14)}${svgT(217,FS>1?398:392,d+' كم فايبر','#54666D',15)}
 <circle r="6" fill="#0E5A6B"><animateMotion dur="1.5s" repeatCount="indefinite" path="M116 360H322"/></circle><circle r="${Math.max(1.5,5+(r.rx+15)*.22)}" fill="${col}"><animateMotion dur="1.5s" repeatCount="indefinite" path="M378 360H600"/></circle>`;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)$('fiber').pauseAnimations();
 const[cls,t]=r.rx>=-25?['ok','توصل زين']:r.rx>=-27?['mid','على الحافة']:['bad','ما توصل'];$('fR').className='res '+cls;$('fR').innerHTML=`<strong>${t}</strong><p>الفقد الكلي <bdi>${n2(r.loss)} dB</bdi>: السبلتر <bdi>${r.s}</bdi>، الفايبر <bdi>${n2(r.f)}</bdi>، الكونكترات <bdi>${n2(r.k)}</bdi>، اللحامات <bdi>${n2(r.l)}</bdi>.</p>`}
for(const i of['fD','fC','fW'])$(i).oninput=fiber;

let rz=0;addEventListener('resize',()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(()=>{bridge();fiber()})});
/* ---- what the adviser may use ---- */
window.iqSite={get file(){return S.file},set file(f){S.file=f&&{...f,name:tidy(f.name,80)};save()},get bot(){return S.bot},set bot(b){S.bot=b;save()},section:()=>cur?[cur,GR[cur].n]:null,name:k=>SV[k].n,fill(k,x,tip){S.svc=k;S.a[k]={...x};const own=S.note.split('\n').filter(l=>!l.startsWith('نبضة:')).join('\n').trim();S.note=[own,tip&&'نبضة: '+tip].filter(Boolean).join('\n');save();go('order')},go,fiber:fiberMath,
 /* open a tool on its page, with the numbers already in it */
 open(id,v){const g=Object.keys(GR).find(k=>GR[k].tools.some(t=>t[0]===id));go(g||id);if(!g)return;tool(id);if(v?.spl&&SPL[v.spl])spl=+v.spl;for(const k in v||{}){const e=/^[kfx][A-Z]$/.test(k)&&$(k);if(e){e.value=v[k];e.dispatchEvent(new Event('input'))}}const e=$(v?.fD?'fiber':id);e.scrollIntoView({block:v?.fD?'center':'start'})},
 ask(q){S.note=[S.note,'سؤال: '+tidy(q,200)].filter(Boolean).join('\n').slice(0,600);save()},box(w,d,h){window.dispatchEvent(new CustomEvent('iqbox',{detail:[w,d,h]}));go('print');tool('dBox');$('dBox').scrollIntoView({block:'start'})}};
/* ---- start ---- */
function start(d){let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch{}S=ok(d)||ok(o)||S;route(true);window.iqNabda?.boot();window.dispatchEvent(new Event('iqstart'))}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
}
