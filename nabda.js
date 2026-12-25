/* نبضة: the adviser. It reads a whole sentence, asks only for what is missing, does the sums itself and answers from nabda.json. No outside service. */
{
const $=i=>document.getElementById(i),W=window.iqSite;
const face=`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 12V6" stroke="#1D3138" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="5" r="3.4" fill="#D9707A"/><rect x="5" y="22" width="6" height="12" rx="3" fill="#8CC3CB"/><rect x="53" y="22" width="6" height="12" rx="3" fill="#8CC3CB"/><rect x="10" y="11" width="44" height="33" rx="14" fill="#0E5A6B"/><rect x="15" y="17" width="34" height="21" rx="9.5" fill="#EDF4F4"/><g class="nbe"><circle cx="25" cy="26" r="3.2" fill="#1D3138"/><circle cx="39" cy="26" r="3.2" fill="#1D3138"/></g><path d="M27.500 31.500q4.500 3.600 9 0" fill="none" stroke="#1D3138" stroke-width="2.200" stroke-linecap="round"/><path d="M18 62V53a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v9Z" fill="#2F8F9D"/><path class="nbp" d="M21 55h6l2.500-5 4 9 2.500-4h7" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
$('nbB').innerHTML=face;$('nbS').innerHTML=face;
const ic=d=>`<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${d}</svg>`;
const I={box:ic('<path d="M4 9l10-5 10 5v11l-10 5-10-5ZM4 9l10 5 10-5M14 14v11"/>'),hook:ic('<path d="M6 3v22M6 9h9v6a4 4 0 0 0 8 0v-3"/>'),gear:ic('<circle cx="14" cy="14" r="7"/><circle cx="14" cy="14" r="2.500"/><path d="M14 3v4M14 21v4M3 14h4M21 14h4M6.200 6.200l2.900 2.900M18.900 18.900l2.900 2.900M21.800 6.200l-2.900 2.900M9.100 18.900l-2.900 2.900"/>'),fig:ic('<circle cx="14" cy="8" r="4"/><path d="M6 25c0-7 3-10 8-10s8 3 8 10Z"/>'),any:ic('<path d="M5 20c4-14 7 4 10-6s6-3 8-6"/>')};

/* ---- what it knows ---- */
const MAT={'PLA+':'زينة للأغراض داخل البيت، قوية وشكلها مرتب.',PETG:'تتحمل الشمس والرطوبة أكثر من PLA+.',ABS:'تتحمل حرارة أعلى، لحد حوالي 100 درجة.'};
const norm=s=>String(s).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْـ]/g,'').replace(/گ/g,'ك').replace(/چ/g,'ج').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/٫/g,'.').replace(/\s+/g,' ').trim().toLowerCase().replace(/(^|\s)(ال|بال|لل|ل|ب|و)?(?:موتور|ماطور)/g,'$1$2محرك').replace(/(^|\s)(ال|بال|لل|ل|ب|و)?بوكس/g,'$1$2علبه').replace(/(^|\s)(ال|بال|لل|ل|ب|و)?اي?سبي(?= |$)/g,'$1esp32').replace(/سايت/g,'موقع');
const NO=/سلاح|اسلحه|مسدس|بندقي|رصاص(?!ي)|طلق(?:ه|ات)(?:\s|$)|سبطان|شاجور|اخمص|ak-?47|\bm16\b|كلاشن|كاتم|متفجر|قنبل|عبوه ناسف|خنجر|رشاش(?!\S*\s+(?:ال)?(?:ماي|مي|مياه|زراع|سقي|صبغ|حديق|عطر))|سكين قتال|حربه بندق|(?:مجسم|اريد|سوولي|نموذج|طبع\S*) (?:ال)?سيف(?:\s|$)|زناد|ايرسوفت|airsoft|glock|pistol|rifle|weapon|\bguns?\b/,TOOL=/(?:مسدس|gun)\s+(?:ال)?(?:شمع|سليكون|صمغ|حراري|هواء|صبغ|لحام)|(?:glue|heat|hot|spray|solder\w*)\s+gun/g;
const armed=t=>NO.test(t.replace(TOOL,' '));

/* ---- reading a sentence: every answer it already holds ---- */
const PRE='(?:^|\\s)(?:و|ف)?(?:بال|عال|لل|ال|ب|ل|ع|م)?',w=x=>new RegExp(PRE+'(?:'+x+')'),any=(t,L)=>L.find(([,x])=>x.test(t))?.[0];
const SHAPE=[['مجسم',w('مجسم|تمثال|شخصي|فيكر|ميدالي|تحف|درع|figure|keychain')],['حامل أو تعليگة',w('حامل|حوامل|تعليك|علاك|علاق|حمال|ستاند|شماع|مسند|قاعد|holder|stand|hook|mount')],['علبة أو غطاء',w('علب|صندوق|صناديق|غطا|اغطي|كفر|هيكل|منظم|box|case|cover|enclosure')],['مسنن أو قطعة تتحرك',w('مسنن|ترس|تروس|مفصل|بكر|gear')]];
const PLACE=[['car',w('سيار|دشبول|تبلون')],['hot',/(?<!حساس )(?:ال|لل|بال)?حرار|فرن|طباخ|سخان|عادم|يم المحرك|قرب محرك/],['wet',w('ماي(?:\\s|$)|رطب|رطوب|حمام|مغسل|مسبح|حوض')],['sun',w('شمس|برا(?:\\s|$)|بره(?:\\s|$)|سطح|حديق|خارج|طارم')],['in',w('بيت|غرف|مكتب|صال|داخل|ميز|طاول|حايط|حائط|جدار')]];
const COLOR=[['أبيض','ابيض|بيض'],['أسود','اسود|سود'],['رمادي','رمادي|رصاصي|فضي'],['أزرق','ازرق|زرك|زرق'],['أحمر','احمر|حمر'],['أخضر','اخضر|خضر'],['أصفر','اصفر|صفر'],['برتقالي','برتقالي'],['بني','بني(?:\\s|$)'],['وردي','وردي'],['بنفسجي','بنفسجي'],['شفاف','شفاف']].map(([n,x])=>[n,w(x)]);
const JOB=[['soil',w('تربه|سقي|يسقي|ري(?:\\s|$)|نبات|زرع')],['temp',w('حرار|يقيس رطوب|درجه|dht')],['dist',w('مساف|حركه|عائق|عوائق|التراسونيك|pir')],['gas',w('غاز|دخان')],['rfid',w('بطاقه|كارت|بصم|rfid')],['light',w('ضوه|ضوء|اضاء|انار|ليد|عتمه')],['move',w('سيرفو|محرك|محركات|دينمو|ماطور|يحرك|باب|ذراع|روبوت|سياره')],['lcd',w('شاش|يعرض|lcd|oled')]];
const NUM={'ثلاث':3,'اربع':4,'خمس':5,'ست':6,'سبع':7,'ثمان':8,'تسع':9,'عشر':10},THING='[كق]طع|نسخ|حب|علب|حوامل|مسننات|ميدالي|مجسمات|اغطي|هداي';
const UN=u=>!u?0:/^(?:سم|سا|سن|cm)/.test(u)?10:/^(?:ان|in|")/.test(u)?25.4:/^(?:متر|m$)/.test(u)?1000:1,U0='(سم|سانتيمتر|سانتي|سانت|سنتي|cm|ملم|مليمتر|ملي|mm|انج|انش|inch|"|متر)',NB='(\\d+(?:\\.\\d+)?)',SEP='\\s*(?:[x×*]|في(?=\\s)|\\sب(?=\\s?\\d)|\\s-\\s)\\s*';
const DIM=new RegExp(NB+'\\s*'+U0+'?'+SEP+NB+'\\s*'+U0+'?(?:'+SEP+NB+'\\s*'+U0+'?)?'),ONE=new RegExp(NB+'\\s*'+U0+'(?!\\s*امبير)(?=[\\s،,.؟?]|$)');
function dims(t){let m=t.match(DIM);if(m){const n=[m[1],m[3],m[5]].filter(Boolean).map(Number),k=UN(m[6]||m[4]||m[2]);if(Math.max(...n)>0)return{n,k}}
 const L=['طول','عرض','ارتفاع|سمك|عمق'].map(x=>t.match(new RegExp('(?:'+x+')\\S{0,2}\\s+'+NB+'\\s*'+U0+'?')));if(L.filter(Boolean).length>1){const u=L.map(x=>UN(x?.[2])).find(Boolean)||0;return{n:L.filter(Boolean).map(x=>+x[1]),k:u}}
 m=t.match(ONE);return m?{n:[+m[1]],k:UN(m[2])}:null}
/* sizes with no unit: in a free sentence small numbers can only be centimetres */
function size(t,asked){const d=dims(t);if(!d)return null;let guess=0,k=d.k;if(!k){k=1;if(!asked&&Math.max(...d.n)<=40){k=10;guess=1}}const a=d.n.map(x=>Math.round(x*k)).filter(x=>x>0&&x<5000);return a.length?{a,guess}:null}
function many(t){let m=t.match(new RegExp('(?:^|\\s)و?(\\d{1,4})\\s+(?:'+THING+')'))||t.match(/عدد\S*\s+(\d{1,4})/);if(m)return String(+m[1]);if(/[كق]طعتين|نسختين|علبتين|حاملين|(?:^|\s)(?:ثنين|اثنين) (?:منها|بس)/.test(t))return'2';m=t.match(new RegExp('(?:^|\\s)و?(ثلاث|اربع|خمس|ست|سبع|ثمان|تسع|عشر)[هت]?ا?\\s+(?:'+THING+')'));if(m)return String(NUM[m[1]]);if(/(?:[كق]طعه|نسخه|حبه) وحده|(?:^|\s)وحده بس/.test(t))return'1'}
const MINE='(?:عند\\S*|من|ويا\\S*|ادز\\S*|ارسل\\S*|اكو)\\s+(?:\\S+\\s+)?';
function read(t,asked){const o={},z=size(t,asked),kg=t.match(/(\d+(?:\.\d+)?)\s*(?:كيلو|كغ|كغم|kg)/);
 o.shape=any(t,SHAPE);o.place=any(t,PLACE);o.color=any(t,COLOR);o.qty=many(t);if(z){o.size=z.a;o.guess=z.guess}
 o.load=/بدون وزن|ما تشيل/.test(t)?'no':kg?(+kg[1]>=2?'heavy':'light'):/ثقيل|يحتك|تحتك|تتحرك|يتحرك/.test(t)||o.shape==='مسنن أو قطعة تتحرك'?'heavy':/خفيف/.test(t)?'light':undefined;
 if(!/(?:ما عندي|بدون|ماكو) (?:اي )?ملف/.test(t)&&/ملف|\bstl\b|\bstep\b|\b3mf\b|\bobj\b/.test(t))o.src='file';else if(new RegExp(MINE+'(?:ال)?صور').test(t))o.src='photo';else if(new RegExp(MINE+'(?:ال)?(?:رسم|سكيج)').test(t))o.src='sketch';else if(/انكسر|مكسور/.test(t))o.src='broken';else if(/بس فكره|فكره بس/.test(t))o.src='idea';
 o.mat=/petg|بيتج|بي تي جي/.test(t)?'PETG':/\babs\b|اي بي اس/.test(t)?'ABS':/\bpla\b|بي ال اي/.test(t)?'PLA+':undefined;
 const j=JOB.filter(([,x])=>x.test(t)).map(x=>x[0]);if(j.length)o.job=j;
 o.net=/بدون (?:نت|انترنت)|يشتغل وحده/.test(t)?'no':/موبايل|تلفون|واي ?فاي|wifi|بلوتوث|انترنت|تطبيق|esp/.test(t)?'yes':undefined;o.pow=/بطاري/.test(t)?'بطارية':/usb/.test(t)?'USB':/محول|كهرباء/.test(t)?'محول':undefined;o.perm=/pcb|بورد مطبوع/.test(t)?'pcb':/للتجربه|نسخه وحده/.test(t)?'one':undefined;
 const d3=/3d|ثلاثي/.test(t),d2=/منحن|رسم بياني|2d|معادل/.test(t);o.move=d3&&d2?'both':d3?'3D':d2?'رسم 2D':undefined;const ar=/عربي/.test(t),en=/ان[كج]ليزي/.test(t);o.lang=ar&&en?'الاثنين':ar?'عربي':en?'إنكليزي':undefined;
 o.wkind=/منتج|متجر|محل|بضاع|مطعم/.test(t)?'عرض منتجات':/تخرج|مشروع/.test(t)?'صفحة مشروع':/اعمال|شغلي|معرض/.test(t)?'عرض أعمال':undefined;
 for(const k in o)if(o[k]===undefined)delete o[k];return o}
/* which of the jobs a sentence is about: the strongest word wins, not the first in a list */
const KIND=[['web',5,/موقع(?!\s*كم)|ويب|website|متجر الكتروني/],['sim',5,/محاك|simulat/],['part',4,w('علب|صندوق|حامل|حوامل|تعليك|علاك|ستاند|غطا|مسنن|ترس|هيكل|منظم|مجسم|تمثال|ميدالي|كفر|شماع|مقبض|درع|عتله|[كق]اعده')],['file',4,/ملف|\bstl\b|\b3mf\b/],['elec',4,/اردوينو|arduino|esp|حساس|سيرفو|دائره|الكترون|بورد|pcb|ليد|بلوتوث|دينمو|سقي|ريلاي/],['broken',3,/انكسر|مكسور|كسر|بديل|قطعه غيار|ضاع/],['gift',2,/هديه|شخصيه/],['elec',2,/يقيس|يكشف|يطفي|يفتح|اوتوماتيك/],['project',2,/مشروع|تخرج|جامع/],['home',1,/بيت|مطبخ|مكتب|قاعد|[كق]طع|اطبع|طباع/]];
function kindOf(t,min=0){const S={};for(const[k,n,x]of KIND)if(x.test(t))S[k]=(S[k]||0)+n;const r=read(t);if(r.job)S.elec=(S.elec||0)+2*r.job.length+(/جهاز|نظام|يطلع|ينبه/.test(t)?2:0);if(S.part&&S.elec&&!/pcb|دائر|تصميم بورد/.test(t))S.part+=2;if(S.file&&S.elec)S.file-=3;if(!S.part&&(r.size||r.mat||r.color))S.home=(S.home||0)+2;const k=Object.keys(S).sort((a,b)=>S[b]-S[a])[0];if(S[k]<min)return;return k==='part'?(S.broken?'broken':S.file?'file':S.gift||r.shape==='مجسم'?'gift':'piece'):k}

/* ---- the sums ---- */
const LOADS=[[/esp/,160,'ESP32 ويا واي فاي'],[/روبوت|محركين|سياره/,900,'روبوت بمحركين'],[/سيرفو/,350,'أردوينو وسيرفو'],[/اردوينو|حساس|شاش/,80,'حساس وشاشة']],E12=[10,12,15,18,22,27,33,39,47,56,68,82],n1=x=>x<10?Math.round(x*10)/10:Math.round(x),LTR=x=>'\u200e'+x+'\u200e';
function sums(t,q){let m;
 if(/بطاري/.test(t)||/mah/.test(t)){const cap=t.match(/(\d{3,5})\s*(?:mah|ملي امبير ساعه|مللي|ملي|امبير ساعه)/),rest=cap?t.replace(cap[0],' '):t,ma=rest.match(/(\d{1,4})\s*(?:ma\b|ملي امبير|مللي|ملي)/);if(cap){const L=LOADS.find(l=>l[0].test(rest)),i=ma?+ma[1]:L?.[1];if(!i)return{t:`بطارية ${cap[1]} تشغّل حساس وشاشة حوالي ${n1(cap[1]*.8/80)} ساعة، وESP32 ويا واي فاي حوالي ${n1(cap[1]*.8/160)}. گول لي شنو تشغّل وأحسبها.`,go:['dBat',{kC:cap[1]}]};const h=cap[1]*.8/i;return{t:`حوالي ${h>=48?n1(h/24)+' يوم':h>=1?n1(h)+' ساعة':Math.round(h*60)+' دقيقة'}.\nالحسبة: ${LTR(cap[1]+' × 0.8 ÷ '+i)}${ma?'':`، واعتبرت ${L[2]} ياخذ حوالي ${i} ملي أمبير`}.`,go:['dBat',{kC:cap[1],kI:i}]}}}
 if(/مقاوم/.test(t)&&/ليد|led/.test(t)){m=t.match(/(\d+(?:\.\d+)?)\s*(?:فولت|v\b)/);const v=m?+m[1]:5;if(v<3)return{t:'الليد العادي يحتاج فولتية أعلى من 2 فولت، فهذا المصدر ما يكفيه.'};if(v>12)return{t:'فوق 12 فولت المقاومة تحمى، فاختيارها يعتمد على الليد نفسه. اكتب نوعه بالطلب ونحسبها.'};const x=(v-2)/.015;let R=0;for(let d=1;!R;d*=10)R=E12.map(e=>e*d).find(e=>e>=x-.5)||0;return{t:`لليد الأحمر العادي على ${v} فولت: مقاومة ${R} أوم.\nالحسبة: ${LTR(`(${v} − 2) ÷ 0.015 = ${Math.round(x)}`)}، وناخذ أقرب قيمة أكبر منها.${v<=5?' الأزرق والأبيض ياخذون فولتية أعلى، وهاي أمينة إلهم هم.':''}`}}
 if((m=t.match(/(\d+(?:\.\d+)?)\s*(ملي )?(?:امبير|amp|a\b)/))&&/عرض|سمك|خط|مسار|trace/.test(t)&&/بورد|pcb|خط|مسار|trace/.test(t)){const I=+m[1]*(m[2]?.001:1);if(I>0&&I<=20){const mm=Math.pow(I/(.048*Math.pow(10,.44)),1/.725)/1.378*.0254;return{t:`لتيار ${m[1]} ${m[2]?'ملي ':''}أمبير: الخط ${Math.max(.15,mm).toFixed(2)} ملم على الأقل، على وجه البورد وبنحاس عادي.\nخليه أعرض إذا أكو مجال، لأنه يحمى أقل.`,go:['dBrd']}}}
 if(/فايبر|سبلتر|splitter|gpon|\bont\b|ليف/.test(t)){const km=t.match(/(\d+(?:\.\d+)?)\s*(?:كم|كيلو|km)/),sp=t.match(/(?:1\s*[:/]\s*|سبلتر\S*\s+(?:1\s*[:/]\s*)?|splitter\s+)(8|16|32|64)\b/);if(km||sp){const d=Math.min(60,km?+km[1]:4),s=sp?+sp[1]:32,r=W.fiber(d,s,4,4),z=Math.round(r.rx*10)/10;return{t:`${z>=-25?'يوصل زين':z>=-27?'على الحافة':'ما يوصل'}: القراءة حوالي ${LTR(z+' dBm')}.\nاعتبرت ${km?'':'المسافة 4 كم، و'}${sp?'':'السبلتر 1:32، و'}4 كونكترات و4 لحامات، والإرسال 3 dBm.`,go:d<=20?['dSim',{fD:d,fC:4,fW:4,spl:s}]:null}}}
 if(q&&/طبع|يلحك|تلحك|يكفي|اكبر من/.test(t)){const z=size(t);if(z&&z.a.length>1){const a=z.a.length===3?z.a:[...z.a,1];return{t:(fits(a)?'إي، تنطبع قطعة وحدة.':'أكبر من الطابعة كقطعة وحدة، فنقسمها ونركبها.')+` القياس ${LTR(z.a.join('×'))} ملم، والطابعة ${LTR('225×225×265')}.`+(z.guess?' اعتبرت الأرقام سانتي.':'')}}}}

/* ---- the answers, kept in nabda.json so they can be edited without touching the code ---- */
let KB=[],IDF={};const STOP=new Set('شنو هو هي هاي هذا هذه اني انت انتو اريد احتاج ممكن على من في عن الى او لو ما هل و يا اذا بس كلش هسه عندي عندكم اكو تكدر تكدرون اكدر يصير شي ويا بيها بيه مال مالت لي كم لازم تقريبا اخلي شلون يطلع يعني تسوون شسوي شوكت شنهو منو شكد هم كل ابي تره'.split(' '));
const stem=x=>{let y=x.replace(/([^\d])\1+/g,'$1').replace(/^[وف](?=\S{4})/,'').replace(/^(?:بال|عال|لل|ال)(?=\S{3})/,'').replace(/^[بل](?=\S{4})/,'');return y.replace(/(?:ات|ين|ون|ها|هم|كم|يه|ه|ي)$/,m=>y.length-m.length>=3?'':m)},toks=s=>norm(s).split(/[^\u0621-\u064aa-z0-9.+-]+/).filter(x=>x&&!STOP.has(x)).map(stem).filter(Boolean);
const near1=(a,b)=>{if(a===b)return 1;if(Math.min(a.length,b.length)<4||a.length===b.length&&a.length<6||Math.abs(a.length-b.length)>1||/\d/.test(a+b))return 0;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return 0;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1?.85:0};
function learn(j){KB=(j.answers||[]).filter(x=>x&&typeof x.q==='string'&&typeof x.a==='string').map(x=>({...x,P:[x.q,...(x.k||[])].map(toks).filter(p=>p.length)}));const n={};let N=0;for(const e of KB)for(const p of e.P){N++;for(const k of new Set(p))n[k]=(n[k]||0)+1}IDF={};for(const k in n)IDF[k]=Math.log(1+N/n[k])*(COMMON.has(k)?.25:1)}
/* words in half the questions say little about which one it is */
const COMMON=new Set('القطعه قطعه شي طباعه تطبعون الطباعه ينطبع مشروع الطلب احسن اختار البورد بورد الموقع يشتغل تشتغل يحتاج بالبيت البيت المحاكي'.split(' ').map(x=>stem(x)));
const top=()=>Math.log(1+KB.length*6);
function find(s){const z=norm(s).replace(/[؟?!.]/g,'').trim(),same=KB.find(e=>[e.q,...(e.k||[])].some(p=>norm(p).replace(/[؟?!.]/g,'').trim()===z));if(same)return[{e:same,s:1}];const Q=[...new Set(toks(s))];if(!Q.length)return[];const qw=Q.map(x=>{let b=IDF[x]?1:0,v=IDF[x]||0;if(!b)for(const k in IDF){const m=near1(x,k);if(m>b){b=m;v=IDF[k]}}return v||top()*.42}),QQ=qw.reduce((a,b)=>a+b,0);
 return KB.map(e=>{let best=0;for(const p of e.P){let hit=0,all=0;for(const k of p){const v=IDF[k];all+=v;let m=0;for(const x of Q)m=Math.max(m,near1(x,k));hit+=v*m}best=Math.max(best,hit/Math.sqrt(all*QQ))}return{e,s:best}}).map(x=>{const c=Q.filter(q=>x.e.P.some(p=>p.some(k=>near1(q,k)))).length/Q.length;return c<.5?{...x,s:x.s*.7}:x}).filter(x=>x.s>.3).sort((a,b)=>b.s-a.s)}
fetch('nabda.json').then(r=>r.json()).then(learn).catch(()=>{});
const ASK=/[؟?]|(?:^|\s)(?:شنو|شكد|بيش|بكم|شلون|ليش|هل|شوكت|منو|وين|فرق|ينفع|تتحمل|يتحمل|توصلون|عندكم|اكدر|تسوون|تطبعون|لازم|شسوي)(?:\s|$)|(?:^|\s)ما (?:ي|ت|د)(?!شيل)\S{2,}|يرجف|يهز|خربان|مشكله|وصلت|^(?:يا|كم|يصير) |كم (?:متر|فولت|واط|كيلو|ساعه|طبقه|يوم|سنه)/,WANT=/(?:^|\s)(?:اريد|احتاج|ابي|سوولي|تسوولي|سوي لي|صممولي|اطبع)/;
const GO={dBox:'صمم علبتك',dMat:'قارن الخامات',dDir:'جرّب اتجاه الطباعة',dTip:'جهّز ملفك',dBrd:'افحص ملفات البورد',dBat:'حاسبة البطارية',dSim:'جرّب المحاكي',dWeb:'شوف شكل موقعك',check:'افحص ملفك',work:'شوف شغلنا',faq:'أسئلة تتكرر',order:'روح للطلب'};
/* what the visitor described, without the words of asking */
const LEAD=/^(?:اريد|احتاج|ابي|ممكن|سوولي|تسوولي|سوي|لي|هلو|مرحبا|لو|سمحتوا|رجاء|من|فضلكم|عندي|تسوون|تكدرون|هم)$/,BARE=/^(?:محاكي|موقع|ويب|قطعه|علبه|حامل|مجسم|مشروع|دائره|شي|ملف|محاكيات)$/;
const plain=s=>{const a=s.trim().replace(/[؟?!.]+$/,'').split(/\s+/);while(a.length&&LEAD.test(norm(a[0])))a.shift();return a.length===1&&BARE.test(norm(a[0]))?'':a.join(' ')};
const CHAIN={part:['shape','src','place','load','size','color','qty'],elec:['job','net','pow','perm'],sim:['topic','move','lang'],web:['wkind','show','lang']};
const N={
start:{t:'هلا بيك، آني نبضة. اكتب شنو تحتاج بجملة وحدة، وأسألك عن الناقص بس. وهم أحسب وأجاوب على أسئلتك.',ph:'مثلاً: علبة سودة 10×6×3 سم',o:()=>{const c=W.section();return[...(c?[[`ساعدني بقسم ${c[1]}`,'sec-'+c[0]]]:[]),['انكسرت عندي قطعة','broken'],['شي للبيت أو المكتب','home'],['هدية أو مجسم','gift'],['عندي ملف 3D','file'],['مشروع تخرج','project'],['دائرة أو أردوينو','elec'],['محاكي','sim'],['موقع','web'],['ما أعرف','unsure']]}},
unsure:{t:'بسيطة. بالنهاية شنو تريد تستلم؟',o:[['قطعة ألزمها بيدي','home'],['دائرة تشتغل','elec'],['صفحة تنفتح بالموبايل','page']]},
page:{t:'الصفحة شنو تسوي؟',o:[['تعرض شغلي أو معلومات','web'],['تحسب وتتحرك حسب الأرقام','sim']]},
parts:{t:'تمام. شنو عندك هسه؟',o:[['ملف 3D جاهز','file'],['قطعة مكسورة','broken'],['صورة أو فكرة','broken0'],['أريد هدية أو مجسم','gift']]},
project:{t:'حلو. أول شي نبدي بيه لمشروعك، شنو؟',o:[['هيكل أو قطع مطبوعة','broken0'],['الإلكترونيك','elec'],['محاكي يشرح الفكرة','sim'],['موقع للمشروع','web']]},
shape:{t:'أي شكل أقرب للي ببالك؟',o:[['علبة أو غطاء','علبة أو غطاء',I.box,/علب|غطا|صندوق/],['حامل أو تعليگة','حامل أو تعليگة',I.hook,/حامل|تعليك|حمال|ستاند/],['مسنن أو قطعة تتحرك','مسنن أو قطعة تتحرك',I.gear,/مسنن|يتحرك|مفصل/],['مجسم','مجسم',I.fig,/مجسم|شخصي/],['شكل ثاني','شكل ثاني',I.any]],free:1,ph:'أو اوصف الشكل'},
src:{t:'شنو عندك منها؟',o:[['ملف 3D جاهز','file',0,/ملف|stl/],['صورة','photo',0,/صور/],['رسمة ويا القياسات','sketch',0,/رسم/],['القطعة المكسورة نفسها','broken',0,/مكسور|كطع|قطع/],['بس الفكرة','idea',0,/فكر|ماكو|ما عندي/]]},
place:{t:'وين راح تنستخدم؟ على هذا أختار لك الخامة.',o:[['داخل البيت','in',0,/بيت|داخل|غرف|مكتب/],['بالشمس أو برا','sun',0,/شمس|برا|سطح|حديق/],['مكان رطب','wet',0,/ماي|رطب|حمام|مطبخ/],['داخل السيارة','car',0,/سيار/],['قرب محرك أو حرارة','hot',0,/حرار|محرك|حار/]]},
load:{t:'تشيل وزن، أو تتحرك وتحتك؟',o:[['لا','no',0,/^لا/],['وزن خفيف','light',0,/خفيف/],['وزن ثقيل أو حركة','heavy',0,/ثقيل|تتحرك|حرك|احتك/]]},
size:{t:'شگد القياس؟ اكتب الطول والعرض والارتفاع بالملم.\nالسانتي الواحد 10 ملم.',o:[['ما أعرف هسه','?',0,/ما (?:اعرف|ادري|متاكد)|مدري|بعدين/]],ph:'100 × 60 × 40',size:1},
color:{t:'أي لون؟',o:['أبيض','أسود','رمادي','أزرق','أحمر','اختاروا لي'].map(c=>[c,c]),free:1,ph:'أو اكتب لون ثاني'},
qty:{t:'كم قطعة تحتاج؟',o:[['وحدة','1'],['2','2'],['5','5'],['10','10']],num:1,ph:'أو اكتب العدد'},
job:{t:'المشروع شنو يسوي؟ اختار كل اللي ينطبق، وبعدها كمّل.',multi:1,o:[['يقيس حرارة أو رطوبة','temp',0,/حرار|رطوب/],['يقيس مسافة أو يكشف حركة','dist',0,/مساف|حرك/],['يكشف غاز أو دخان','gas',0,/غاز|دخان/],['يحرك شي','move',0,/يحرك|سيرفو|محرك|دينمو/],['يعرض على شاشة','lcd',0,/شاش/],['يسقي أو يقيس رطوبة تربة','soil',0,/ترب|سقي/],['يفتح ببطاقة','rfid',0,/بطاق/],['ضوه يشتغل وحده','light',0,/ضو|ليد/],['شي ثاني','other']]},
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
function sizeOf(s){const t=norm(s),z=size(t,1);if(z)return z.a.slice(0,3);const cm=/سم|سان|cm/.test(t);return(t.match(/\d+(?:\.\d+)?/g)||[]).map(x=>Math.round(parseFloat(x)*(cm?10:1))).filter(x=>x>0).slice(0,3)}
const fits=a=>{const s=[...a].sort((x,y)=>x-y);return s[2]<=265&&s[1]<=225};
function advise(){const d=B.d,r=[],why=[];let k,x={},tip='';
 if(B.c==='part'){const rec=pickMat(d),m=d.mat||rec,fig=d.shape==='مجسم';k=d.src==='file'?'print':d.home||fig?'product':'design';
  const src={file:'ملف 3D جاهز',photo:'صورة',sketch:'رسمة ويا القياسات',broken:'القطعة المكسورة',idea:'فكرة'}[d.src],dim=Array.isArray(d.size)?d.size:null,what=d.say||d.shape||'';
  r.push(['القسم',W.name(k)]);if(d.shape)r.push(['الشكل',d.shape]);if(d.say)r.push(['وصفك',d.say]);r.push(['عندك',src],['الخامة',m]);r.push(['القياس',dim?'‎'+dim.join('×')+'‎ ملم':'نحدده وياك']);r.push(['اللون',d.color],['العدد',d.qty]);
  why.push(`${m}: ${MAT[m]}`);if(m!==rec&&['PLA+','PETG','ABS'].indexOf(m)<['PLA+','PETG','ABS'].indexOf(rec))why.push(`اخترت ${m}، بس لهذا المكان ${rec} أأمن.`);if(d.place==='car')why.push('السيارة بصيفنا تحمى هواي، وPLA+ تلين بيها.');if(d.place==='hot')why.push('إذا الحرارة أعلى من 100، گول لنا قبل، لأن خاماتنا ما تناسبها.');
  if(d.load==='heavy')why.push('لأن عليها وزن أو حركة، نزيد سمك الجدار ونطبعها بالاتجاه الأقوى.');if(d.shape==='علبة أو غطاء')why.push('للغطاء نترك فراغ حوالي 0.3 ملم حتى يركب وما يضغط.');if(d.shape==='مسنن أو قطعة تتحرك')why.push('بين القطع المتحركة نترك فراغ حوالي 0.3 ملم حتى ما تلزق.');if(d.shape==='حامل أو تعليگة')why.push('الحامل نطبعه نايم على جنبه، حتى الوزن ما يفتح الطبقات.');if(dim?.length===3)why.push(fits(dim)?'تنطبع قطعة وحدة.':'أكبر من الطابعة، نقسمها ونركبها.');if(!dim)why.push('للقياس: صوّر القطعة ويمها مسطرة، ونحدده منها.');if(d.src==='idea')why.push('نبدي بتصميم بسيط، تشوفه وتعدل عليه قبل الطباعة.');
  const D=dim?dim.map(String):undefined,use=[what,{in:'داخل البيت',sun:'بالشمس',wet:'مكان رطب',car:'داخل السيارة',hot:'قرب حرارة'}[d.place],d.load==='heavy'?'عليها وزن أو حركة':d.load==='light'?'وزن خفيف':''].filter(Boolean).join('، ');
  if(k==='print')x={file:'إي، STL أو STEP أو 3MF',mat:m,dim:D,qty:d.qty,col:d.color};else if(k==='design')x={src:{photo:'صورة',sketch:'رسمة ويا القياسات',broken:'قطعة مكسورة',idea:'فكرة'}[d.src],dim:D,use,also:'إي، تصميم وطباعة'};else x={what:what||'مجسم',ref:d.src==='photo'?'صورة':'لا',dim:D,qty:d.qty,col:d.color};
  tip=`الخامة المقترحة ${m}`+(k==='print'?`، ${use}`:k==='design'?`، اللون ${d.color}، العدد ${d.qty}`:`، ${use.split('، ').filter(u=>u!==what).join('، ')}`)+(d.load==='heavy'?'، جدار أسمك':'')}
 else if(B.c==='elec'){k='pcb';const j=d.job||[],esp=d.net==='yes',P=[];if(j.includes('temp'))P.push('حساس DHT22');if(j.includes('dist'))P.push('حساس HC-SR04 للمسافة، أو PIR للحركة');if(j.includes('gas'))P.push('حساس MQ-2');if(j.includes('move'))P.push('سيرفو أو محرك ويا درايفر');if(j.includes('lcd'))P.push('شاشة LCD 16×2');if(j.includes('soil'))P.push('حساس رطوبة تربة ومضخة صغيرة ويا ريلاي');if(j.includes('rfid'))P.push('قارئ بطاقات RC522');if(j.includes('light'))P.push('حساس ضوه LDR');const bd=esp?'ESP32':'Arduino UNO';
  r.push(['القسم',W.name(k)],['البورد',bd]);if(P.length)r.push(['القطع',P.join('، ')]);if(d.say)r.push(['وصفك',d.say]);r.push(['التغذية',d.pow],['التنفيذ',d.perm==='pcb'?'تصميم PCB':'توصيل أسلاك']);
  why.push(esp?'ESP32 بيه واي فاي وبلوتوث، والرام مالته حوالي 520 كيلوبايت، فيتحمل صفحة تحكم.':'Arduino UNO يكفي للحساسات والمحركات البسيطة. الرام مالته 2 كيلوبايت، فإذا تريد إنترنت أو صور، ESP32 أحسن.');if(j.includes('move'))why.push('المحرك ياخذ تغذية وحده، مو من البورد.');if(esp&&j.includes('dist'))why.push('ESP32 يشتغل على 3.3 فولت ومخرج HC-SR04 هو 5 فولت، فنضيف مقاومتين حتى ما يتأذى.');if(esp&&j.includes('gas'))why.push('مخرج MQ-2 يوصل 5 فولت، فنقسمه بمقاومتين قبل ESP32.');if(j.includes('rfid'))why.push('قارئ RC522 تغذيته 3.3 فولت، مو 5.');if(j.includes('soil'))why.push('المضخة تغذيتها وحدها وبعيدة عن البورد، والحساس السعوي يعيش أطول من أبو السنّين.');if(j.includes('gas'))why.push('هذا للمشاريع والتعليم، مو بديل عن جهاز إنذار معتمد.');if(d.perm==='pcb')why.push('نجرب الدائرة بالأسلاك أول، وبعدها نصمم الـ PCB، حتى ما نعيد البورد.','الـ PCB أرتب وأثبت إذا الشي يبقى أو يتكرر.');
  x={kind:[d.perm==='pcb'?'تصميم PCB':'توصيل أردوينو'],parts:[bd,...P].join('، '),pow:d.pow};tip=d.say||''}
 else if(B.c==='sim'){k='sim';const v=d.move==='both'?'3D':d.move;r.push(['القسم',W.name(k)],['الموضوع',d.topic],['العرض',d.move==='both'?'3D ويا منحنيات':v],['اللغة',d.lang]);why.push(d.move==='رسم 2D'?'للحسابات والمنحنيات، الرسم 2D أوضح وأسرع على الموبايل.':'للأشياء اللي تتحرك، الـ 3D يخلي الفكرة تنفهم من أول نظرة.','جهّز المعادلات أو القيم، ودزها ويا الرسالة.');x={topic:d.topic,three:v,lang:d.lang};tip=d.move==='both'?'يريد 3D ويا منحنيات':''}
 else{k='web';r.push(['القسم',W.name(k)],['النوع',d.wkind],['المحتوى',d.show],['اللغة',d.lang]);why.push('جهّز الصور والنصوص والشعار إذا موجود، وتشوف نسخة تجريبية قبل النشر.');x={kind:d.wkind,show:d.show,lang:d.lang}}
 for(const q in x)if(x[q]===undefined||x[q]==='')delete x[q];return{k,r,why,x,tip}}

/* ---- the talk ---- */
const fresh=()=>({log:[],n:'',c:'',d:{},pick:[],act:[]});let B=fresh(),H=[];
const say=(t,who='b')=>B.log.push([who,t]),keep=()=>{W.bot={B:{...B,log:B.log.slice(-60)},H:H.slice(-12)}},mark=s=>{H.push(JSON.stringify(B));B.act=[];if(s)say(s,'u')};
const SL={shape:'الشكل',src:'عندك',place:'المكان',load:'الوزن',size:'القياس',color:'اللون',qty:'العدد',mat:'الخامة',job:'المشروع',net:'التحكم',pow:'التغذية',perm:'التنفيذ',topic:'الموضوع',move:'العرض',lang:'اللغة',wkind:'النوع',show:'المحتوى'};
const nm=(k,v)=>k==='size'?LTR(v.join('×'))+' ملم':k==='job'?v.map(x=>N.job.o.find(o=>o[1]===x)?.[0]).filter(Boolean).join('، '):k==='mat'?v:(typeof N[k]?.o==='object'&&N[k].o.find(o=>o[1]===v)?.[0])||v;
const list=ks=>ks.map(k=>`${SL[k]}: ${nm(k,B.d[k])}`).join('\n');
/* take from a sentence what this kind of order asks about; the names of what changed come back */
function absorb(r){const d=B.d,got=[];for(const k of[...(CHAIN[B.c]||[]),...(B.c==='part'?['mat']:[])])if(r[k]!==undefined&&JSON.stringify(d[k])!==JSON.stringify(r[k])){d[k]=r[k];got.push(k)}return got}
function ask(n){B.n=n;B.pick=n==='job'&&Array.isArray(B.d.job)?[...B.d.job]:[];if(n!=='end')say(N[n].t)}
function next(){const n=CHAIN[B.c].find(q=>B.d[q]===undefined);if(n)ask(n);else{ask('end');say('خلصنا. هذا اللي أنصحك بيه:')}}
function begin(k,text){const d=B.d,r=text?read(norm(text)):{},own=text&&plain(text);if(own&&own.length>3&&!['انكسرت عندي قطعة','ملف 3D','مشروع تخرج'].includes(own))d.say=own;
 if(k.startsWith('sec-')){const s=k.slice(4);k={print:'parts',pcb:'elec',sim:'page'}[s]||'unsure'}
 if(N[k])return ask(k);
 if(k==='elec'||k==='sim'||k==='web'){B.c=k;if(k==='sim'&&d.say){d.topic=d.say;delete d.say}if(k==='web'&&d.say){d.show=d.say;delete d.say}}
 else{B.c='part';if(k==='file')d.src='file',d.shape=d.shape||'';if(k==='gift'){d.shape='مجسم';d.place='in';d.load='no'}if(k==='home')d.home=1;if(k==='broken')d.src='broken'}
 if(text){const got=absorb(r).filter(x=>x!=='src'||k!=='broken');if(got.length)say('فهمت عليك:\n'+list(got));note(r);if(B.c==='part'&&d.say){d.say=bare(d.say);if(!d.say)delete d.say}}next()}
/* the description without the size, colour and count: those have their own lines and may change later */
function bare(s){const a=s.split(/\s+/),z=a.map(norm),t=z.join(' '),cut=[];for(const x of[DIM,ONE,new RegExp('(?:^|\\s)و?(?:\\d{1,4}|ثلاث|اربع|خمس|ست|سبع|ثمان|تسع|عشر)[هت]?\\s+(?:[كق]طع|نسخ|حب)\\S*'),/[كق]طعتين|نسختين|عدد\S*\s+\d+/]){const m=t.match(x);if(m)cut.push([m.index+(m[0][0]===' '?1:0),m.index+m[0].length])}let i=0;return a.filter((_,n)=>{const p=i,e=i+z[n].length;i=e+1;return!cut.some(c=>p<c[1]&&e>c[0])&&!any(z[n],COLOR)&&!/^(?:ال)?لون\S*$|^بلون$/.test(z[n])}).join(' ').trim()}
/* things worth saying about a size */
function note(r){if(!r.size||B.c!=='part')return;if(r.guess)say('اعتبرت الأرقام سانتي. إذا قصدك ملم، اكتبها ويا كلمة ملم.');if(r.size.length===3)say(fits(r.size)?'تنطبع قطعة وحدة.':'أكبر من الطابعة، عادي، نقسمها ونركبها.')}
function take(v,label){const n=B.n;mark(label);if(['start','unsure','page','project','parts'].includes(n))begin(v);else{B.d[n]=v;if(n==='size'&&Array.isArray(v)){if(v.length===3)say(fits(v)?'زين، تنطبع قطعة وحدة.':'هذا أكبر من الطابعة، عادي، نقسمها ونركبها.');if(Math.max(...v)<20)say(`يعني أكبر ضلع ${Math.max(...v)} ملم. إذا قصدك سانتي، اكتب مثلاً: ${Math.max(...v)} سم.`)}next()}draw()}
const act=(id,v)=>{if(GO[id])B.act.push(['go',id,v||null])};
function answer(e){say(e.a);if(e.go)act(e.go)}
/* back to the open question after a side answer */
function resume(){const n=B.n;if(n&&n!=='start'&&n!=='end'&&N[n])say(N[n].t)}
function text(s){s=s.trim().slice(0,300);if(!s)return;const t=norm(s),n=B.n,q=N[n];
 if(armed(t)){mark(s);say('الأسلحة وقطعها ومجسماتها ما نسويها. إذا عندك شي ثاني، آني حاضر.');return draw()}
 if(/^(?:رجوع|ارجع)$/.test(t)&&H.length)return $('nbU').onclick();if(/^(?:من جديد|نبدي من جديد|امسح)$/.test(t))return $('nbR').onclick();
 const isQ=ASK.test(t),r=read(t,q?.size),K=find(s),best=K[0]?.s||0,sum=sums(t,isQ);
 if(sum){mark(s);say(sum.t);if(sum.go)act(...sum.go);resume();return draw()}
 if(q&&(!isQ||best<.4&&t.split(' ').length<4)){const m=(typeof q.o==='function'?[]:q.o).find(o=>o[3]?.test(t)||norm(o[0])===t);
  if(q.size&&!m){const a=sizeOf(s);if(a.length){const g=absorbRest(r,'size');return take(a,s,g)}}
  if(q.num){const a=t.match(/^\D{0,12}(\d+)\D{0,8}$/),v=r.qty||(a&&+a[1]>0?String(+a[1]):'');if(v)return take(v,s)}
  if(r[n]!==undefined&&!q.multi){absorbRest(r,n);return take(r[n],s)}
  if(m&&!q.multi){absorbRest(r,n);return take(m[1],s)}}
 if(B.c&&!isQ){const h=JSON.stringify(B),got=absorb(r);if(got.length){H.push(h);B.act=[];say(s,'u');say('تمام، صارت:\n'+list(got));note(r);if(n==='end'||B.d[n]!==undefined)next();else resume();return draw()}}
 /* a question: the answer first, then back to the order */
 if(best>=(isQ?.55:n==='start'?.62:.74)&&!(!isQ&&['start','unsure','parts','project','page'].includes(n)&&kindOf(t,WANT.test(t)?0:3))){mark(s);answer(K[0].e);resume();return draw()}
 if(n==='start'||n==='unsure'||n==='parts'||n==='project'||n==='page'){const k=kindOf(t);if(k&&(!isQ||WANT.test(t)||kindOf(t,4)&&/تسوون|تكدرون|تصممون|تطبعون|تصنعون/.test(t))){mark(s);begin(k,s);return draw()}
  if(isQ||best>.36)return lost(s,K);mark(s);B.d.say=plain(s);say('فهمت الفكرة، وأكتبها بالطلب. بس حتى أدلك صح:');ask('unsure');return draw()}
 if(q?.multi&&!isQ){mark(s);B.d.say=[B.d.say,plain(s)].filter(Boolean).join('، ');B.pick=[...new Set([...B.pick,...(r.job||[])])];say('تمام، سجلتها. اختار اللي ينطبق واضغط كمّل.');return draw()}
 if(q?.free&&!isQ)return take(s,s);
 if(n==='end'&&!isQ&&/غير|بدل|عدل/.test(t)){mark(s);say('شنو تريد تغيّر؟ اكتبها مثل: اللون أزرق، أو العدد 3.');return draw()}
 lost(s,K)}
function absorbRest(r,n){const x={...r};delete x[n];if(B.c)absorb(x)}
/* no sure answer: say so, offer the nearest questions, and carry the question to a person */
function lost(s,K){mark(s);const L=K.slice(0,3).filter(x=>x.s>.36);say(L.length?'ما متأكد من قصدك. تقصد وحدة من هاي؟':'ما عندي جواب أكيد لهذا، وما أريد أخمّن. أگدر أكتب سؤالك برسالة الطلب، ويجاوبك شخص.');for(const x of L)B.act.push(['kb',x.e.q]);B.act.push(['ask',plain(s)||s]);draw()}

function draw(scroll=true){const L=$('nbL');L.textContent='';for(const[w,t]of B.log){const p=document.createElement('p');p.className=w;p.textContent=t;L.append(p)}
 const O=$('nbO');O.textContent='';const q=N[B.n];
 for(const[k,v,x]of B.act||[]){const e=k==='kb'&&KB.find(e=>e.q===v),g=k==='go'&&Object.hasOwn(GO,v);if(!e&&!g&&k!=='ask')continue;const b=document.createElement('button');b.type='button';b.className='act';b.textContent=k==='kb'?v:g?GO[v]:'اكتب سؤالي بالطلب';b.onclick=()=>{if(g){W.open(v,x);return shut()}mark(k==='kb'?v:'اكتب سؤالي بالطلب');if(k==='kb')answer(e);else{W.ask(v);say('انكتب بالملاحظات. كمّل طلبك، أو دز الرسالة مثل ما هي.');act('order')}resume();draw()};O.append(b)}
 if(B.n==='end'){const a=advise(),c=document.createElement('div');c.className='sum';const h=document.createElement('h3');h.textContent='اختيار نبضة لك';const dl=document.createElement('dl');for(const[k,v]of a.r){const x=document.createElement('dt'),y=document.createElement('dd');x.textContent=k;y.textContent=v;y.dir=/[\u0600-\u06ff]/.test(v)?'rtl':'ltr';dl.append(x,y)}const w=document.createElement('p');w.className='why';w.textContent=a.why.join('\n');const b=document.createElement('button');b.type='button';b.className='btn';b.id='nbG';b.textContent='حطها بخانة الطلب';b.onclick=()=>{W.fill(a.k,a.x,a.tip);shut()};b.className='go';c.append(h,dl,w);L.append(c);O.append(b);const tip=document.createElement('p');tip.className='tip';tip.textContent='تريد تغيّر شي؟ اكتبه، مثل: خليها سودة، أو 3 قطع.';O.append(tip)}
 else if(q){for(const o of typeof q.o==='function'?q.o():q.o){const b=document.createElement('button');b.type='button';if(o[2])b.innerHTML=o[2];b.append(o[0]);if(q.multi){const on=B.pick.includes(o[1]);b.setAttribute('aria-pressed',on);b.onclick=()=>{B.pick=on?B.pick.filter(x=>x!==o[1]):[...B.pick,o[1]];draw(false)}}else b.onclick=()=>take(o[1],o[0]);O.append(b)}
  if(q.multi){const b=document.createElement('button');b.type='button';b.className='go';b.textContent='كمّل';b.disabled=!B.pick.length;b.style.opacity=B.pick.length?1:.45;b.onclick=()=>take([...B.pick],q.o.filter(o=>B.pick.includes(o[1])).map(o=>o[0]).join('، '));O.append(b)}}
 $('nbT').placeholder=B.n==='end'?'مثلاً: خليها سودة':q?.ph||'اكتب جوابك أو سؤالك';$('nbU').hidden=!H.length;keep();if(scroll){const last=L.querySelector('.sum');L.scrollTop=last?last.offsetTop-L.offsetTop-60:L.scrollHeight}}
function open(){$('nbP').hidden=false;$('nb').hidden=true;if(!B.log.length)ask('start');draw();if(matchMedia('(min-width:700px)').matches)$('nbT').focus()}
function shut(){$('nbP').hidden=true;$('nb').hidden=false;$('nbH').hidden=true}
$('nbB').onclick=$('nbH').onclick=open;$('nbX').onclick=()=>{shut();$('nbB').focus()};$('nbU').onclick=()=>{const p=H.pop();if(p){B=JSON.parse(p);draw()}};$('nbR').onclick=()=>{B=fresh();H=[];ask('start');draw()};
$('nbF').onsubmit=e=>{e.preventDefault();const i=$('nbT'),v=i.value;i.value='';text(v)};$('nbP').onkeydown=e=>{if(e.key==='Escape'){shut();$('nbB').focus()}};
function boot(){const o=W.bot,b=o?.B;if(!b||!Array.isArray(b.log)||!(b.n==='start'||Object.hasOwn(N,b.n)||b.n==='end'&&Object.hasOwn(CHAIN,b.c)))return;if(b.c&&!Object.hasOwn(CHAIN,b.c)||!b.d||typeof b.d!=='object')return;B={...fresh(),...b,log:b.log.filter(x=>Array.isArray(x)&&typeof x[1]==='string').map(x=>[x[0]==='u'?'u':'b',x[1].slice(0,900)]),act:Array.isArray(b.act)?b.act.filter(Array.isArray).slice(0,6):[],pick:Array.isArray(b.pick)?b.pick:[]};H=Array.isArray(o.H)?o.H.filter(x=>typeof x==='string'):[]}
window.iqNabda={withFile(f){B=fresh();H=[];B.c='part';B.d={src:'file',shape:'',size:f.dim.map(String)};say(`قريت ملفك ${f.name}. كم سؤال وأختار لك الخامة.`);next();open()},boot,norm,sizeOf,pickMat,fits,read,find,learn};boot();
}
