/* نبضة: the adviser. It works from the rules written here, with no outside service. */
{
const $=i=>document.getElementById(i),W=window.iqSite;
const face=`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 12V6" stroke="#1D3138" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="5" r="3.4" fill="#D9707A"/><rect x="5" y="22" width="6" height="12" rx="3" fill="#8CC3CB"/><rect x="53" y="22" width="6" height="12" rx="3" fill="#8CC3CB"/><rect x="10" y="11" width="44" height="33" rx="14" fill="#0E5A6B"/><rect x="15" y="17" width="34" height="21" rx="9.5" fill="#EDF4F4"/><g class="nbe"><circle cx="25" cy="26" r="3.2" fill="#1D3138"/><circle cx="39" cy="26" r="3.2" fill="#1D3138"/></g><path d="M27.500 31.500q4.500 3.600 9 0" fill="none" stroke="#1D3138" stroke-width="2.200" stroke-linecap="round"/><path d="M18 62V53a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v9Z" fill="#2F8F9D"/><path class="nbp" d="M21 55h6l2.500-5 4 9 2.500-4h7" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
$('nbB').innerHTML=face;$('nbS').innerHTML=face;
const ic=d=>`<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${d}</svg>`;
const I={box:ic('<path d="M4 9l10-5 10 5v11l-10 5-10-5ZM4 9l10 5 10-5M14 14v11"/>'),hook:ic('<path d="M6 3v22M6 9h9v6a4 4 0 0 0 8 0v-3"/>'),gear:ic('<circle cx="14" cy="14" r="7"/><circle cx="14" cy="14" r="2.500"/><path d="M14 3v4M14 21v4M3 14h4M21 14h4M6.200 6.200l2.900 2.900M18.900 18.900l2.900 2.900M21.800 6.200l-2.900 2.900M9.100 18.900l-2.900 2.900"/>'),fig:ic('<circle cx="14" cy="8" r="4"/><path d="M6 25c0-7 3-10 8-10s8 3 8 10Z"/>'),any:ic('<path d="M5 20c4-14 7 4 10-6s6-3 8-6"/>')};

/* ---- what it knows ---- */
const MAT={'PLA+':'زينة للأغراض داخل البيت، قوية وشكلها مرتب.',PETG:'تتحمل الشمس والرطوبة أكثر من PLA+.',ABS:'تتحمل حرارة أعلى، لحد حوالي 100 درجة.'};
const norm=s=>String(s).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْـ]/g,'').replace(/گ/g,'ك').replace(/چ/g,'ج').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).toLowerCase();
const FAQ=[
[/سعر|بيش|شكد|كلف|تكلف|بكم/,'السعر حسب الوزن والخامة، ونگوله لك قبل ما نبدي. كمّل وياي حتى تكون تفاصيلك جاهزة للتسعير.'],
[/توصيل|توصل|محافظ|يوصل/,'التوصيل لكل العراق.'],
[/دفع|ادفع|فلوس|زين كاش|ماستر/,'القطع المطبوعة تدفع ثمنها عند الاستلام. المواقع والمحاكيات، نتفق عليها بالواتساب.'],
[/واتساب|رقم|اتصال|احجي ويا|انسان|بشر/,'الواتساب: 07863114780، أو رسالة إنستغرام على iqe.ng.'],
[/شكد يطول|شوكت|مده|يوم يخلص|وقت/,'المدة تختلف حسب القطعة. اكتب بالطلب اليوم اللي تحتاجه بيه، ونگول لك إذا نلحق.'],
[/فرق.*(خام|ماد)|شنو (الخام|pla|petg|abs)|انواع الخام/,'عندنا ثلاث خامات:\nPLA+ للأغراض داخل البيت.\nPETG للشمس والرطوبة.\nABS للحرارة الأعلى.'],
[/stl|step|3mf|صيغ|امتداد/,'الملفات اللي نطبع منها: STL و STEP و 3MF. ما عندك ملف؟ صورة ويا القياسات تكفي.'],
[/افحص|فحص.*ملف|وزن.*ملف/,'بالموقع أكو "افحص ملفك": تختار ملفك، ويطلع القياس والوزن التقريبي وإذا ينطبع.'],
[/جيربر|gerber|kicad|easyeda|ملفات? ?(ال)?بورد/i,'بقسم PCB أكو فحص لملفات البورد: تختار ملف Gerber، ويطلع القياس والطبقات والثقوب وإذا ناقص شي.'],
[/سري|خصوص|احد يشوف|تنشر/,'فحص الملف يصير بمتصفحك، وما ينرفع. ملفك توصلنا نسخته بس إذا أنت دزيته بالواتساب.'],
[/اكبر|حجم.*طابع|كياس الطابع|قياس الطابع/,'القطعة الوحدة لحد 225×225×265 ملم. الأكبر نقسمها ونركبها.'],
[/شكرا|عاشت|ممنون|تسلم/,'تدلل.']];
const NO=/سلاح|مسدس|بندقي|رصاص|كلاشن|كاتم|متفجر|قنبل|عبوه ناسف|gun|weapon/;
const KIND=[['web',/موقع|ويب|website|صفحه|متجر/],['sim',/محاك|محاكي|simulat/],['elec',/اردوينو|arduino|esp|حساس|سيرفو|دائره|الكترون|بورد|pcb|ليد|بلوتوث|دينمو/],['file',/ملف|stl|step|3mf/],['broken',/انكسر|مكسور|كسر|بديل|قطعه غيار|ضاعت|ضايع/],['gift',/هديه|مجسم|تمثال|شخصيه|ميدالي|روبوت/],['project',/مشروع|تخرج|جامع/],['home',/بيت|مطبخ|حامل|تعليك|علبه|منظم|مكتب|حمال|غطاء|قاعد|مسنن/]];
const CHAIN={part:['shape','src','place','load','size','color','qty'],elec:['job','net','pow','perm'],sim:['topic','move','lang'],web:['wkind','show','lang']};
const N={
start:{t:'هلا بيك، آني نبضة. شنو تريد تسوي؟\nاكتبها بكلامك، أو اختار:',ph:'مثلاً: حامل للراوتر',o:()=>{const c=W.section();return[...(c?[[`ساعدني بقسم ${c[1]}`,'sec-'+c[0]]]:[]),['انكسرت عندي قطعة','broken'],['شي للبيت أو المكتب','home'],['هدية أو مجسم','gift'],['عندي ملف 3D','file'],['مشروع تخرج','project'],['دائرة أو أردوينو','elec'],['محاكي','sim'],['موقع','web'],['ما أعرف','unsure']]}},
unsure:{t:'بسيطة. بالنهاية شنو تريد تستلم؟',o:[['قطعة ألزمها بيدي','home'],['دائرة تشتغل','elec'],['صفحة تنفتح بالموبايل','page']]},
page:{t:'الصفحة شنو تسوي؟',o:[['تعرض شغلي أو معلومات','web'],['تحسب وتتحرك حسب الأرقام','sim']]},
parts:{t:'تمام. شنو عندك هسه؟',o:[['ملف 3D جاهز','file'],['قطعة مكسورة','broken'],['صورة أو فكرة','broken0'],['أريد هدية أو مجسم','gift']]},
project:{t:'حلو. أول شي نبدي بيه لمشروعك، شنو؟',o:[['هيكل أو قطع مطبوعة','broken0'],['الإلكترونيك','elec'],['محاكي يشرح الفكرة','sim'],['موقع للمشروع','web']]},
shape:{t:'أي شكل أقرب للي ببالك؟',o:[['علبة أو غطاء','علبة أو غطاء',I.box,/علب|غطا|صندوق/],['حامل أو تعليگة','حامل أو تعليگة',I.hook,/حامل|تعليك|حمال|ستاند/],['مسنن أو قطعة تتحرك','مسنن أو قطعة تتحرك',I.gear,/مسنن|يتحرك|مفصل/],['مجسم','مجسم',I.fig,/مجسم|شخصي/],['شكل ثاني','شكل ثاني',I.any]],free:1,ph:'أو اوصف الشكل'},
src:{t:'شنو عندك منها؟',o:[['ملف 3D جاهز','file',0,/ملف|stl/],['صورة','photo',0,/صور/],['رسمة ويا القياسات','sketch',0,/رسم/],['القطعة المكسورة نفسها','broken',0,/مكسور|كطع|قطع/],['بس الفكرة','idea',0,/فكر|ماكو|ما عندي/]]},
place:{t:'وين راح تنستخدم؟ على هذا أختار لك الخامة.',o:[['داخل البيت','in',0,/بيت|داخل|غرف|مكتب/],['بالشمس أو برا','sun',0,/شمس|برا|سطح|حديق/],['مكان رطب','wet',0,/ماي|رطب|حمام|مطبخ/],['داخل السيارة','car',0,/سيار/],['قرب محرك أو حرارة','hot',0,/حرار|محرك|حار/]]},
load:{t:'تشيل وزن، أو تتحرك وتحتك؟',o:[['لا','no',0,/^لا/],['وزن خفيف','light',0,/خفيف/],['وزن ثقيل أو حركة','heavy',0,/ثقيل|تتحرك|حرك|احتك/]]},
size:{t:'شگد القياس؟ اكتب الطول والعرض والارتفاع بالملم.\nالسانتي الواحد 10 ملم.',o:[['ما أعرف هسه','?']],ph:'100 × 60 × 40',size:1},
color:{t:'أي لون؟',o:['أبيض','أسود','رمادي','أزرق','أحمر','اختاروا لي'].map(c=>[c,c]),free:1,ph:'أو اكتب لون ثاني'},
qty:{t:'كم قطعة تحتاج؟',o:[['وحدة','1'],['2','2'],['5','5'],['10','10']],num:1,ph:'أو اكتب العدد'},
job:{t:'المشروع شنو يسوي؟ اختار كل اللي ينطبق، وبعدها كمّل.',multi:1,o:[['يقيس حرارة أو رطوبة','temp',0,/حرار|رطوب/],['يقيس مسافة أو يكشف حركة','dist',0,/مساف|حرك/],['يكشف غاز أو دخان','gas',0,/غاز|دخان/],['يحرك شي','move',0,/يحرك|سيرفو|محرك|دينمو/],['يعرض على شاشة','lcd',0,/شاش/],['شي ثاني','other']]},
net:{t:'تتحكم بيه أو تشوف قراءته من الموبايل؟',o:[['إي، من الموبايل','yes',0,/اي|نعم|موبايل|واي|بلوتوث/],['لا، يشتغل وحده','no',0,/لا|وحده/]]},
pow:{t:'شلون يتغذى؟',o:[['بطارية','بطارية',0,/بطاري/],['USB','USB',0,/usb/],['محول','محول',0,/محول|كهرب/],['ما أعرف','ما أعرف',0,/ما اعرف|مدري/]]},
perm:{t:'نسخة وحدة للتجربة، لو شي ثابت ويتكرر؟',o:[['نسخة وحدة','one',0,/وحد|تجرب/],['ثابت أو أكثر من نسخة','pcb',0,/ثابت|اكثر|دائم/]]},
topic:{t:'شنو موضوع المشروع؟ اكتبه بسطر.',o:[],free:1,ph:'مثلاً: شبكة فايبر للبيوت'},
move:{t:'شنو تريد يبين بالمحاكي؟',o:[['جهاز أو آلة تتحرك','3D',0,/جهاز|اله|تتحرك|3d/],['منحنيات وحسابات','رسم 2D',0,/منحن|حساب|معادل|2d/],['الاثنين','both',0,/اثنين/]]},
lang:{t:'بأي لغة؟',o:[['عربي','عربي',0,/عربي/],['إنكليزي','إنكليزي',0,/انكليزي|انجليزي/],['الاثنين','الاثنين',0,/اثنين/]]},
wkind:{t:'الموقع شنو يسوي؟',o:[['يعرض أعمالي','عرض أعمال',0,/اعمال|شغل/],['يعرض منتجات','عرض منتجات',0,/منتج|متجر/],['صفحة لمشروع','صفحة مشروع',0,/مشروع|تخرج/],['شي ثاني','شي ثاني']]},
show:{t:'شنو تريد ينعرض بيه؟ اكتبه بسطر.',o:[],free:1,ph:'مثلاً: صور أعمالي ورقمي'}};

/* ---- the advice ---- */
const pickMat=d=>d.place==='hot'||d.place==='car'?'ABS':d.place==='sun'||d.place==='wet'?'PETG':'PLA+';
function sizeOf(s){const t=norm(s),cm=/سم|سان|cm/.test(t),n=(t.match(/\d+(?:[.٫]\d+)?/g)||[]).map(x=>Math.round(parseFloat(x.replace('٫','.'))*(cm?10:1))).filter(x=>x>0);return n.slice(0,3)}
const fits=a=>{const s=[...a].sort((x,y)=>x-y);return s[2]<=265&&s[1]<=225};
function advise(){const d=B.d,r=[],why=[];let k,x={},tip='';
 if(B.c==='part'){const m=pickMat(d),fig=d.shape==='مجسم';k=d.src==='file'?'print':d.home||fig?'product':'design';
  const src={file:'ملف 3D جاهز',photo:'صورة',sketch:'رسمة ويا القياسات',broken:'القطعة المكسورة',idea:'فكرة'}[d.src],dim=Array.isArray(d.size)?d.size:null,what=d.say||d.shape||'';
  r.push(['القسم',W.name(k)]);if(d.shape)r.push(['الشكل',d.shape]);if(d.say)r.push(['وصفك',d.say]);r.push(['عندك',src],['الخامة',m]);r.push(['القياس',dim?'‎'+dim.join('×')+'‎ ملم':'نحدده وياك']);r.push(['اللون',d.color],['العدد',d.qty]);
  why.push(`${m}: ${MAT[m]}`);if(d.place==='car')why.push('السيارة بصيفنا تحمى هواي، وPLA+ تلين بيها.');if(d.place==='hot')why.push('إذا الحرارة أعلى من 100، گول لنا قبل، لأن خاماتنا ما تناسبها.');
  if(d.load==='heavy')why.push('لأن عليها وزن أو حركة، نزيد سمك الجدار ونطبعها بالاتجاه الأقوى.');if(d.shape==='علبة أو غطاء')why.push('للغطاء نترك فراغ حوالي 0.3 ملم حتى يركب وما يضغط.');if(d.shape==='مسنن أو قطعة تتحرك')why.push('بين القطع المتحركة نترك فراغ حوالي 0.3 ملم حتى ما تلزق.');if(d.shape==='حامل أو تعليگة')why.push('الحامل نطبعه نايم على جنبه، حتى الوزن ما يفتح الطبقات.');if(dim?.length===3)why.push(fits(dim)?'تنطبع قطعة وحدة.':'أكبر من الطابعة، نقسمها ونركبها.');if(!dim)why.push('للقياس: صوّر القطعة ويمها مسطرة، ونحدده منها.');if(d.src==='idea')why.push('نبدي بتصميم بسيط، تشوفه وتعدل عليه قبل الطباعة.');
  const D=dim?dim.map(String):undefined,use=[what,{in:'داخل البيت',sun:'بالشمس',wet:'مكان رطب',car:'داخل السيارة',hot:'قرب حرارة'}[d.place],d.load==='heavy'?'عليها وزن أو حركة':d.load==='light'?'وزن خفيف':''].filter(Boolean).join('، ');
  if(k==='print')x={file:'إي، STL أو STEP أو 3MF',mat:m,dim:D,qty:d.qty,col:d.color};else if(k==='design')x={src:{photo:'صورة',sketch:'رسمة ويا القياسات',broken:'قطعة مكسورة',idea:'فكرة'}[d.src],dim:D,use,also:'إي، تصميم وطباعة'};else x={what:what||'مجسم',ref:d.src==='photo'?'صورة':'لا',dim:D,qty:d.qty,col:d.color};
  tip=`الخامة المقترحة ${m}`+(k==='print'?`، ${use}`:k==='design'?`، اللون ${d.color}، العدد ${d.qty}`:`، ${use.split('، ').filter(u=>u!==what).join('، ')}`)+(d.load==='heavy'?'، جدار أسمك':'')}
 else if(B.c==='elec'){k='pcb';const j=d.job||[],esp=d.net==='yes',P=[];if(j.includes('temp'))P.push('حساس DHT22');if(j.includes('dist'))P.push('حساس HC-SR04 للمسافة، أو PIR للحركة');if(j.includes('gas'))P.push('حساس MQ-2');if(j.includes('move'))P.push('سيرفو أو محرك ويا درايفر');if(j.includes('lcd'))P.push('شاشة LCD 16×2');const bd=esp?'ESP32':'Arduino UNO';
  r.push(['القسم',W.name(k)],['البورد',bd]);if(P.length)r.push(['القطع',P.join('، ')]);if(d.say)r.push(['وصفك',d.say]);r.push(['التغذية',d.pow],['التنفيذ',d.perm==='pcb'?'تصميم PCB':'توصيل أسلاك']);
  why.push(esp?'ESP32 بيه واي فاي وبلوتوث، والرام مالته حوالي 520 كيلوبايت، فيتحمل صفحة تحكم.':'Arduino UNO يكفي للحساسات والمحركات البسيطة. الرام مالته 2 كيلوبايت، فإذا تريد إنترنت أو صور، ESP32 أحسن.');if(j.includes('move'))why.push('المحرك ياخذ تغذية وحده، مو من البورد.');if(esp&&j.includes('dist'))why.push('ESP32 يشتغل على 3.3 فولت ومخرج HC-SR04 هو 5 فولت، فنضيف مقاومتين حتى ما يتأذى.');if(j.includes('gas'))why.push('هذا للمشاريع والتعليم، مو بديل عن جهاز إنذار معتمد.');if(d.perm==='pcb')why.push('نجرب الدائرة بالأسلاك أول، وبعدها نصمم الـ PCB، حتى ما نعيد البورد.','الـ PCB أرتب وأثبت إذا الشي يبقى أو يتكرر.');
  x={kind:[d.perm==='pcb'?'تصميم PCB':'توصيل أردوينو'],parts:[bd,...P].join('، '),pow:d.pow};tip=d.say||''}
 else if(B.c==='sim'){k='sim';const v=d.move==='both'?'3D':d.move;r.push(['القسم',W.name(k)],['الموضوع',d.topic],['العرض',d.move==='both'?'3D ويا منحنيات':v],['اللغة',d.lang]);why.push(d.move==='رسم 2D'?'للحسابات والمنحنيات، الرسم 2D أوضح وأسرع على الموبايل.':'للأشياء اللي تتحرك، الـ 3D يخلي الفكرة تنفهم من أول نظرة.','جهّز المعادلات أو القيم، ودزها ويا الرسالة.');x={topic:d.topic,three:v,lang:d.lang};tip=d.move==='both'?'يريد 3D ويا منحنيات':''}
 else{k='web';r.push(['القسم',W.name(k)],['النوع',d.wkind],['المحتوى',d.show],['اللغة',d.lang]);why.push('جهّز الصور والنصوص والشعار إذا موجود، وتشوف نسخة تجريبية قبل النشر.');x={kind:d.wkind,show:d.show,lang:d.lang}}
 for(const q in x)if(x[q]===undefined||x[q]==='')delete x[q];return{k,r,why,x,tip}}

/* ---- the talk ---- */
const fresh=()=>({log:[],n:'',c:'',d:{},pick:[]});let B=fresh(),H=[];
const say=(t,who='b')=>B.log.push([who,t]),keep=()=>{W.bot={B,H:H.slice(-12)}};
function ask(n){B.n=n;B.pick=[];if(n!=='end')say(N[n].t)}
function next(){const ch=CHAIN[B.c],n=ch.find(q=>B.d[q]===undefined);if(n)ask(n);else{ask('end');say('خلصنا. هذا اللي أنصحك بيه:')}}
function begin(k,text){const d=B.d;if(text&&text.length>3&&!['انكسرت عندي قطعة','عندي ملف 3D','مشروع تخرج'].includes(text))d.say=text;
 if(k.startsWith('sec-')){const s=k.slice(4);k={print:'parts',pcb:'elec',sim:'page'}[s]||'unsure'}
 if(N[k])return ask(k);
 if(k==='elec'||k==='sim'||k==='web'){B.c=k;if(k==='sim'&&d.say){d.topic=d.say;delete d.say}if(k==='web'&&d.say){d.show=d.say;delete d.say}return next()}
 B.c='part';if(k==='file')d.src='file',d.shape=d.shape||'';if(k==='gift'){d.shape='مجسم';d.place='in';d.load='no'}if(k==='home')d.home=1;if(k==='broken')d.src='broken';
 if(d.say&&k!=='gift'){const m=N.shape.o.find(o=>o[3]?.test(norm(d.say)));if(m)d.shape=m[1]}next()}
function take(v,label){const n=B.n;H.push(JSON.stringify(B));say(label,'u');if(['start','unsure','page','project','parts'].includes(n))begin(v);else{B.d[n]=v;if(n==='size'&&Array.isArray(v)&&v.length===3)say(fits(v)?'زين، تنطبع قطعة وحدة.':'هذا أكبر من الطابعة، عادي، نقسمها ونركبها.');next()}draw()}
function text(s){s=s.trim().slice(0,300);if(!s)return;const t=norm(s),n=B.n,q=N[n];
 if(NO.test(t)){H.push(JSON.stringify(B));say(s,'u');say('الأسلحة وقطعها ما نسويها. إذا عندك شي ثاني، آني حاضر.');return draw()}
 if(q){const m=(typeof q.o==='function'?[]:q.o).find(o=>o[3]?.test(t)||norm(o[0])===t);
  if(q.size){const a=sizeOf(s);if(a.length)return take(a.length===3?a:a,s)}
  if(q.num){const a=t.match(/\d+/);if(a&&+a[0]>0)return take(String(+a[0]),s)}
  if(m&&!q.multi)return take(m[1],s)}
 const f=FAQ.find(f=>f[0].test(t));if(f){H.push(JSON.stringify(B));say(s,'u');say(f[1]);if(q&&n!=='start')say(q.t);return draw()}
 if(n==='start'){const k=KIND.find(k=>k[1].test(t));H.push(JSON.stringify(B));say(s,'u');if(k)begin(k[0],s);else{B.d.say=s;say('فهمت الفكرة، وأكتبها بالطلب. بس حتى أدلك صح:');ask('unsure')}return draw()}
 if(q?.multi){H.push(JSON.stringify(B));say(s,'u');B.d.say=[B.d.say,s].filter(Boolean).join('، ');const g=q.o.filter(o=>o[3]?.test(t)).map(o=>o[1]);B.pick=[...new Set([...B.pick,...g])];say('تمام، سجلتها. اختار اللي ينطبق واضغط كمّل.');return draw()}
 if(q?.free)return take(s,s);
 H.push(JSON.stringify(B));say(s,'u');if(n==='end')say('إذا تريد تغيّر شي، اضغط رجوع. وإذا تمام، حطها بخانة الطلب.');else say('ما فهمتها زين. اختار من الأجوبة الموجودة، أو اضغط رجوع.');draw()}

function draw(scroll=true){const L=$('nbL');L.textContent='';for(const[w,t]of B.log){const p=document.createElement('p');p.className=w;p.textContent=t;L.append(p)}
 const O=$('nbO');O.textContent='';const q=N[B.n];
 if(B.n==='end'){const a=advise(),c=document.createElement('div');c.className='sum';const h=document.createElement('h3');h.textContent='اختيار نبضة لك';const dl=document.createElement('dl');for(const[k,v]of a.r){const x=document.createElement('dt'),y=document.createElement('dd');x.textContent=k;y.textContent=v;y.dir=/[\u0600-\u06ff]/.test(v)?'rtl':'ltr';dl.append(x,y)}const w=document.createElement('p');w.className='why';w.textContent=a.why.join('\n');const b=document.createElement('button');b.type='button';b.className='btn';b.id='nbG';b.textContent='حطها بخانة الطلب';b.onclick=()=>{W.fill(a.k,a.x,a.tip);shut()};b.className='go';c.append(h,dl,w);L.append(c);O.append(b)}
 else if(q){for(const o of typeof q.o==='function'?q.o():q.o){const b=document.createElement('button');b.type='button';if(o[2])b.innerHTML=o[2];b.append(o[0]);if(q.multi){const on=B.pick.includes(o[1]);b.setAttribute('aria-pressed',on);b.onclick=()=>{B.pick=on?B.pick.filter(x=>x!==o[1]):[...B.pick,o[1]];draw(false)}}else b.onclick=()=>take(o[1],o[0]);O.append(b)}
  if(q.multi){const b=document.createElement('button');b.type='button';b.className='go';b.textContent='كمّل';b.disabled=!B.pick.length;b.style.opacity=B.pick.length?1:.45;b.onclick=()=>take([...B.pick],q.o.filter(o=>B.pick.includes(o[1])).map(o=>o[0]).join('، '));O.append(b)}}
 $('nbT').placeholder=q?.ph||'اكتب جوابك أو سؤالك';$('nbU').hidden=!H.length;keep();if(scroll){const last=L.querySelector('.sum');L.scrollTop=last?last.offsetTop-L.offsetTop-60:L.scrollHeight}}
function open(){$('nbP').hidden=false;$('nb').hidden=true;if(!B.log.length)ask('start');draw();if(matchMedia('(min-width:700px)').matches)$('nbT').focus()}
function shut(){$('nbP').hidden=true;$('nb').hidden=false;$('nbH').hidden=true}
$('nbB').onclick=$('nbH').onclick=open;$('nbX').onclick=()=>{shut();$('nbB').focus()};$('nbU').onclick=()=>{const p=H.pop();if(p){B=JSON.parse(p);draw()}};$('nbR').onclick=()=>{B=fresh();H=[];ask('start');draw()};
$('nbF').onsubmit=e=>{e.preventDefault();const i=$('nbT'),v=i.value;i.value='';text(v)};$('nbP').onkeydown=e=>{if(e.key==='Escape'){shut();$('nbB').focus()}};
function boot(){const o=W.bot;if(o?.B?.log&&(o.B.n==='end'||N[o.B.n])){B=o.B;H=o.H||[]}}
window.iqNabda={withFile(f){B=fresh();H=[];B.c='part';B.d={src:'file',shape:'',size:f.dim.map(String)};say(`قريت ملفك ${f.name}. كم سؤال وأختار لك الخامة.`);next();open()},boot,norm,sizeOf,pickMat,fits};boot();
}
