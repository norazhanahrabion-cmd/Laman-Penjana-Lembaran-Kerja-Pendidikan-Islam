/* Penukar Rumi ke Jawi (draf). Peraturan ringkas Ejaan Jawi yang Disempurnakan + kamus istilah. Perlu disemak guru. */
(function(){
var D={"sunat":"سنة","sunat-sunat":"سنة٢","disunatkan":"دسنتکن","allah": "الله", "nabi": "نبي", "rasul": "رسول", "rasulullah": "رسول الله", "muhammad": "محمد", "islam": "إسلام", "al": "ال", "al-fatihah": "الفاتحة", "fatihah": "فاتحة", "al-quran": "القرءان", "al-ikhlas": "الإخلاص", "as-samad": "الصمد", "al-ahad": "الأحد", "an-nas": "الناس", "insya-allah": "إن شاء الله", "as-saadiyah": "السعدية", "al-amin": "الأمين", "al-mahdi": "المهدي", "al-faruq": "الفاروق", "as-siddiq": "الصديق", "al-kafirun": "الکافرون", "al-asr": "العصر", "al-alim": "العليم", "al-hakim": "الحكيم", "al-karim": "الکريم", "at-takathur": "التکاثر", "al-qariah": "القارعة", "al-azim": "العظيم", "al-hamid": "الحميد", "al-qadr": "القدر", "at-tin": "التين", "al-malik": "الملك", "al-hasib": "الحسيب", "al-khattab": "الخطاب", "al-haram": "الحرام", "al-aqsa": "الأقصى", "ash-sharh": "الشرح", "ad-duha": "الضحى", "al-maun": "الماعون", "al-hadi": "الهادي", "al-adl": "العدل", "a'la": "الأعلى", "hai'at": "هيئة", "ab'ad": "أبعاد", "mus'ab": "مصعب", "ikhfa": "إخفاء", "iqra": "اقرأ", "hira": "حراء", "madinah": "مدينة", "asr": "عصر", "waqaf": "وقف", "tayammum": "تيمم", "bertajwid": "برتجويد", "itqan": "إتقان", "bersyaddah": "برشدة", "munfasil": "منفصل", "takathur": "تکاثر", "makkah": "مکة", "kafirun": "الکافرون", "nifaq": "نفاق", "aqabah": "عقبة", "jibril": "جبريل", "azim": "عظيم", "syafawi": "شفوي", "riqah": "رقعة", "mikail": "ميکائيل", "israfil": "إسرافيل", "izrail": "عزرائيل", "sharh": "شرح", "arid": "عارض", "lissukun": "للسکون", "tawilah": "طويلة", "adl": "عدل", "musa": "موسى", "ansar": "أنصار", "hamid": "حميد", "qadr": "قدر", "lailatulqadr": "ليلة القدر", "muttasil": "متصل", "layyin": "لين", "taurat": "التوراة", "taif": "طائف", "waw": "واو", "ghunnah": "غنة", "quraisy": "قريش", "halqi": "حلقي", "isa": "عيسى", "yathrib": "يثرب", "quba": "قباء", "khadijah": "خديجة", "aisyah": "عائشة", "rabbiyal": "ربي", "daud": "داود", "thaur": "ثور", "ummul": "أم", "nuh": "نوح", "bighunnah": "بغنة", "mithlain": "مثلين", "yaumul": "يوم", "raqib": "رقيب", "atid": "عتيد", "taawwuz": "تعوذ", "halimah": "حليمة", "umar": "عمر", "ibrahim": "إبراهيم", "uhud": "أحد", "dhamir": "ضمير", "kalimi": "کلمي", "lahab": "لهب", "aminah": "آمنة", "qubul": "قبل", "faruq": "فاروق", "uthman": "عثمان", "umair": "عمير", "maulidur": "مولد", "baath": "بعثة", "harfi": "حرفي", "innalillah": "إنا لله", "abdullah": "عبد الله", "abbas": "عباس", "hafazan": "حفظ", "qudrah": "قدرة", "allahu": "الله", "jahal": "جهل", "solli": "صل", "dinukum": "دينکم", "waliyadin": "ولي دين", "alhamdulillahi": "الحمد لله", "rabbil": "رب", "alamin": "العالمين", "iyyaka": "إياك", "naabudu": "نعبد", "mushaf": "مصحف", "alaq": "علق", "bismikallahumma": "بسمك اللهم", "ahya": "أحيا", "amut": "أموت", "mutajanisain": "متجانسين", "huwallahu": "هو الله", "sughra": "صغرى", "kubra": "کبرى", "hukmiyyah": "حکمية", "khazraj": "خزرج", "ghassan": "غسان", "tamim": "تميم", "hafsah": "حفصة", "mawlid": "مولد", "jaza": "جزاء", "ruqyah": "رقية", "muakkad": "مؤکد", "khattab": "خطاب", "affan": "عفان", "habsyah": "حبشة", "ihdinas": "اهدنا", "siratal": "الصراط", "mustaqim": "المستقيم", "dhuha": "ضحى", "hijaz": "حجاز", "kufah": "کوفة", "basrah": "بصرة", "takbiratul": "تکبيرة", "takbiratulihram": "تکبيرة الإحرام", "bertanwin": "برتنوين", "redha": "رضا", "mesjid": "مسجد", "masjidi": "مسجدي", "bermalas": "برمالس", "siapakah": "سياڤاکه", "apakah": "اڤاکه", "bagaimanakah": "باݢايماناکه", "berapakah": "براڤاکه", "kanak": "کانق", "abu": "أبو", "amin": "آمين", "as": "اس", "arab": "عرب", "hasib": "حسيب", "nasakh": "نسخ", "istiqamah": "استقامة", "munafik": "منافق", "takabbur": "تکبر"};
var RJ=window.JAWI_RJ||{};
var LET={A:'أ',B:'ب',C:'ج',D:'د',E:'ه',F:'و',G:'ز',H:'ح'};
var CONS={b:'ب',c:'چ',d:'د',f:'ف',g:'ݢ',h:'ه',j:'ج',k:'ک',l:'ل',m:'م',n:'ن',p:'ڤ',q:'ق',r:'ر',s:'س',t:'ت',v:'ۏ',w:'و',x:'كس',y:'ي',z:'ز',ng:'ڠ',ny:'ڽ',sy:'ش',kh:'خ',gh:'غ'};
var DI=['ng','ny','sy','kh','gh'];
function tok(w){var o=[],i=0;while(i<w.length){var c=w[i],d=w.substr(i,2);
  if(DI.indexOf(d)>=0&&!(d==='ng'&&0)){o.push({t:'C',s:d});i+=2;continue}
  if('aeiou'.indexOf(c)>=0){if(d==='ai'||d==='au'||d==='oi'){o.push({t:'V',s:d});i+=2;continue}o.push({t:'V',s:c});i++;continue}
  if(CONS[c]){o.push({t:'C',s:c});i++;continue}
  o.push({t:'X',s:c});i++}return o}
function conv(w){
  var k=tok(w),n=k.length,out='',nv=k.filter(function(x){return x.t==='V'}).length;
  var firstV=k.filter(function(x){return x.t==='V'})[0];
  for(var i=0;i<n;i++){var x=k[i],s=x.s,last=i===n-1;
    if(x.t==='X'){out+=s;continue}
    if(x.t==='C'){ if(s==='k'&&last)out+='ق';else out+=CONS[s];continue}
    if(s==='ai'){out+='اي';continue}
    if(s==='au'){out+='او';continue}
    if(s==='oi'){out+='اوي';continue}
    if(s==='i'){out+=(i===0?'اي':'ي');continue}
    if(s==='u'||s==='o'){out+=(i===0?'او':'و');continue}
    if(s==='e'){if(i===0)out+='ا';else if(last)out+='ي';continue}
    /* a */
    if(i===0){out+='ا';continue}
    if(last){ if(nv===2&&firstV&&firstV.s==='a')continue; out+='ا';continue}
    var n1=k[i+1],n2=k[i+2];
    if(n1.t==='V'){out+='ا';continue}
    if(n1.t==='C'&&n2&&n2.t==='V'){out+='ا';continue}
  }
  return out}
var cache={};
function word(w){
  if(w==='SAW')return 'ﷺ';
  if(w==='SWT')return 'سبحانه وتعالى';
  if(w==='AS')return 'عليه السلام';
  if(w.length===1&&LET[w])return LET[w];
  var lw=w.toLowerCase();
  if(D[lw]!==undefined)return D[lw];
  var k0=lw.replace(/'/g,'');
  if(RJ[k0]!==undefined)return RJ[k0];
  if(lw.indexOf('-')>0){var p=lw.split('-');
    if(p.length===2&&p[0]===p[1]&&p[0].length>1)return word(p[0])+'٢';
    return p.map(word).join('-')}
  if(/[؀-ۿ]/.test(w))return w;
  if(cache[lw]!==undefined)return cache[lw];
  return cache[lw]=conv(lw.replace(/'/g,''))}
window.rumiToJawi=function(text){
  return String(text).replace(/[A-Za-z][A-Za-z'\-]*[A-Za-z]|[A-Za-z]/g,function(m){return word(m)})};
window.JAWI_DICT=D;
window.jawiKnown=function(w){var l=String(w).toLowerCase().replace(/'/g,'');return D[l]!==undefined||RJ[l]!==undefined};
})();
