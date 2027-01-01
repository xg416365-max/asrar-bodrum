
const EPS={"1": "ZOta4FBnQkc", "2": "8YHcky0zF3U", "3": "dhPf872h4sY", "4": "bWL_-I-knp4", "5": "rZfA7jFgEvg", "6": "q7aQqv8ymwU", "7": "Dmzv0BFFFfA", "8": "Twgk3YkpAvE", "9": "nOyik-0bw4I", "10": "O8C-8H7cp5o", "11": "j6q9KcbWd_g", "12": "NN1HsSduOq4", "13": "6RNj-stRzq8", "14": "fArq4-8OlnQ", "15": "YZGijlhUKns", "16": "71dwnH9hf8g", "17": "YAhpoAurjsc", "18": "6ROgLotUWl0", "19": "zlGmzj-ce_Y", "20": "qFKJOQIFCUo", "21": "0rGgdN0xRzE", "22": "rQUlCCTdA4U", "23": "0VLJefENak0", "24": "UA6afiU13yU", "25": "yo61x0S_MF8", "26": "CQPO66rARG4", "27": "atCJqRsQb-s", "28": "jBr539_rLms", "29": "kvtpQtTjvH4", "30": "HzM8Dj-Bhok"};
const CLIPS=[["الإعلان الثاني للحلقة 30 مترجم", "ترجمة فصحى كاملة: أراس أخوك", "https://drive.google.com/drive/folders/1k7D9BFLYFkR21gzrEsIXX-HtDwVNH15R", "assets/clips/c1.jpg"], ["تحدي ترتيب الأكل مع الطاقم 1", "الطاقم كله يقيّم الأكل من 1 إلى 10", "https://drive.google.com/drive/folders/1a1-LZW6xiwz4Px1DlNx8nsw2p8lT6HCc", "assets/clips/c2.jpg"], ["تحدي ترتيب الأكل مع الطاقم 2", "المانتي والتشي كفتة والحكم النهائي", "https://drive.google.com/drive/folders/1a1-LZW6xiwz4Px1DlNx8nsw2p8lT6HCc", "assets/clips/c3.jpg"], ["عيد ميلاد سيلا مع الطاقم", "احتفال الطاقم كله بسيلا", "https://drive.google.com/drive/folders/1a1-LZW6xiwz4Px1DlNx8nsw2p8lT6HCc", "assets/clips/c4.jpg"], ["الطاقم يغني في السيارة", "غناء وضحك جماعي في الكواليس", "https://drive.google.com/drive/folders/1a1-LZW6xiwz4Px1DlNx8nsw2p8lT6HCc", "assets/clips/c5.jpg"], ["مقلب السحر وانتقام ليلى", "مقابلة جيرين أيرك مترجمة بالكامل", "https://drive.google.com/drive/folders/1ue9mXFwASsSPkdv3TZKKJs66okht93A7", "assets/clips/c6.jpg"], ["أسئلة سريعة مع تيومان", "مقابلة آتا ياشات مترجمة", "https://drive.google.com/drive/folders/1ue9mXFwASsSPkdv3TZKKJs66okht93A7", "assets/clips/c7.jpg"]];
const EMBED={"1": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e01/?serv=0", "2": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e02/?serv=0", "3": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e03/?serv=0", "4": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e04/?serv=0", "5": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e05/?serv=0", "6": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e06/?serv=0", "7": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e07/?serv=0", "8": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e08/?serv=0", "9": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e09/?serv=0", "10": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e10/?serv=0", "11": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e11/?serv=0", "12": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e12/?serv=0", "13": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e13/?serv=0", "14": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e14/?serv=0", "15": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e15/?serv=0", "16": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e16/?serv=0", "17": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e17/?serv=0", "18": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e18/?serv=0", "19": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e19/?serv=0", "20": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e20/?serv=0", "21": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e21/?serv=0", "22": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e22/?serv=0", "23": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e23/?serv=0", "24": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e24/?serv=0", "25": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e25/?serv=0", "26": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e26/?serv=0", "27": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e27/?serv=0", "28": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e28/?serv=0", "29": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e29/?serv=0", "30": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e30/?serv=0", "31": "https://w.anaplayer.online/albaplayer/daha-17-2026-s01e31/?serv=0"};
const SERIES=(window.SERIES&&(window.SERIES.episodes||window.SERIES))||[];
const DUB={};SERIES.forEach(function(e){if(!e)return;var k=(e.number!=null?e.number:e.n);if(k!=null)DUB[Number(k)]=e});
const DUB_MAX=155;
const SOURCES=(window.SOURCES||{});
function sourcesFor(n){
  if(SOURCES[n]&&SOURCES[n].length) return SOURCES[n];
  if(EMBED[n]) return [{label: "سيرفر ١", url: EMBED[n]}];
  return [];
}
function playerFrame(url,n){
  return `<iframe src="${url}" title="الحلقة ${n}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="no-referrer" loading="lazy"></iframe>`;
}
function setServer(i){
  const list=sourcesFor(curEp);
  if(!list[i]) return;
  document.querySelectorAll('#epServers button').forEach(function(b,k){b.classList.toggle('on',k===i)});
  document.getElementById('epPlayer').innerHTML=playerFrame(list[i].url,curEp);
  document.getElementById('epFallback').innerHTML='<span>المشغّل مش فاتح عندك؟ <a href="'+list[i].url+'" target="_blank" rel="noopener noreferrer">افتح الحلقة '+curEp+' في تاب جديد</a></span>';
}

function dlUrl(u){
 const m=/vidsonic\.net\/e\/([A-Za-z0-9]+)/.exec(u||'');
 return m?'https://vidsonic.net/d/'+m[1]:'';
}
function renderDl(n,url){
 const d=document.getElementById('dubDownload');const h=dlUrl(url);
 if(h){d.innerHTML='<a class="btn dlbtn" href="'+h+'" target="_blank" rel="noopener noreferrer">تحميل الحلقة '+n+'</a>';d.classList.remove('hidden');}
 else{d.innerHTML='';d.classList.add('hidden');}
}
function dubServers(n){
 const e=DUB[n];if(!e||!e.servers)return [];
 return e.servers.filter(function(s){return s&&s.embed&&s.frameable!==false&&(s.status===undefined||s.status==='ok'||s.status===200)})
  .map(function(s){return {label:s.name,url:s.embed}});
}
function renderDub(){
 let h='';
 for(let i=1;i<=DUB_MAX;i++){
  const list=dubServers(i),out=list.length===0;
  const art = i<=30 ? posterSm(i) : 'assets/bg/hero.jpg';
  h+='<div class="card glass dubcard'+(out?' out':'')+'" data-dub="'+i+'" role="button" tabindex="0">'+
     '<img class="bg'+(i<=30?'':' dim')+'" src="'+art+'" alt="الحلقة '+i+'" loading="lazy" decoding="async">'+
     '<div class="num">'+i+'</div><b>الحلقة '+i+'</b><p>'+(out?'لسه منزلتش':list.length+' سيرفر')+'</p></div>';
 }
 document.getElementById('dubGrid').innerHTML=h;
}
renderDub();
let curDub=1;

let loadSlow=null;
function clearLoadHint(){clearTimeout(loadSlow);loadSlow=null;const el=document.getElementById('dubLoad');if(el)el.classList.add('hidden');const sw=document.getElementById('dubServers');if(sw)sw.querySelectorAll('button').forEach(function(b){b.classList.remove('hint')});}
function startLoadHint(){
 clearLoadHint();
 const el=document.getElementById('dubLoad');if(!el)return;
 el.textContent='الحلقة بتتحمّل…';el.classList.remove('hidden');el.classList.remove('slow');
 loadSlow=setTimeout(function(){
  if(el.classList.contains('hidden'))return;
  el.textContent='السيرفر بطيء… جرّب السيرفر التاني';
  el.classList.add('slow');
  const sw=document.getElementById('dubServers');
  if(sw){const b=sw.querySelectorAll('button');if(b.length>1)b[1].classList.add('hint');}
 },30000);
}
function openDub(n){
 if(n<1||n>DUB_MAX)return;
 curDub=n;show('dubPage');
 document.getElementById('dubTitle').textContent='الحلقة '+n+' — المدبلجة';
 document.getElementById('dubPrev').style.visibility=n>1?'visible':'hidden';
 document.getElementById('dubNext').style.visibility=n<DUB_MAX?'visible':'hidden';
 const list=dubServers(n),sw=document.getElementById('dubServers'),pw=document.getElementById('dubPlayer'),no=document.getElementById('dubNotOut'),fb=document.getElementById('dubFallback');
 document.getElementById('dubNotOutNum').textContent=n;
 if(list.length){
  sw.innerHTML=list.map(function(x,i){return '<button data-dubsrv="'+i+'"'+(i===0?' class="on"':'')+'>'+x.label+'</button>'}).join('');
  sw.classList.remove('hidden');
  pw.classList.remove('hidden');
  pw.innerHTML=playerFrame(list[0].url,n);
  pw.onpointerdown=clearLoadHint;
  startLoadHint();
  no.classList.add('hidden');
  renderDl(n,list[0].url);
  fb.innerHTML='<span>المشغّل مش فاتح عندك؟ <a href="'+list[0].url+'" target="_blank" rel="noopener noreferrer">افتح الحلقة '+n+' في تاب جديد</a></span>';
 }else{
  sw.classList.add('hidden');sw.innerHTML='';
  pw.innerHTML='';pw.classList.add('hidden');
  clearLoadHint();
  no.classList.remove('hidden');
  renderDl(n,'');
  fb.innerHTML='';
 }
 window.scrollTo({top:0,behavior:'smooth'});
}
function setDubServer(i){
 const list=dubServers(curDub);if(!list[i])return;
 document.querySelectorAll('#dubServers button').forEach(function(b,k){b.classList.toggle('on',k===i)});
 document.getElementById('dubPlayer').innerHTML=playerFrame(list[i].url,curDub);
 startLoadHint();
 document.getElementById('dubFallback').innerHTML='<span>المشغّل مش فاتح عندك؟ <a href="'+list[i].url+'" target="_blank" rel="noopener noreferrer">افتح الحلقة '+curDub+' في تاب جديد</a></span>';
}

let curEp=30;
function clipCard(c){return `<div class="clip glass"><img src="${c[3]}" alt="${c[0]}" loading="lazy"><div class="play">▶</div><div class="tag">أسرار بودروم</div><div class="in"><h3>${c[0]}</h3><p>${c[1]}</p><a class="btn" href="https://www.facebook.com/daha17ar" target="_blank" rel="noopener noreferrer">شاهد المقطع على صفحتنا</a></div></div>`}
document.getElementById('clipGrid').innerHTML=CLIPS.map(clipCard).join('');
document.getElementById('homeClips').innerHTML=CLIPS.slice(0,4).map(clipCard).join('');
document.getElementById('epClips').innerHTML=CLIPS.slice(0,3).map(clipCard).join('');
const POSTERS={"1": "assets/posters/1.jpg", "2": "assets/posters/2.jpg", "3": "assets/posters/3.jpg", "4": "assets/posters/4.jpg", "5": "assets/posters/5.jpg", "6": "assets/posters/6.jpg", "7": "assets/posters/7.jpg", "8": "assets/posters/8.jpg", "9": "assets/posters/9.jpg", "10": "assets/posters/10.jpg", "11": "assets/posters/11.jpg", "12": "assets/posters/12.jpg", "13": "assets/posters/13.jpg", "14": "assets/posters/14.jpg", "15": "assets/posters/15.jpg", "16": "assets/posters/16.jpg", "17": "assets/posters/17.jpg", "18": "assets/posters/18.jpg", "19": "assets/posters/19.jpg", "20": "assets/posters/20.jpg", "21": "assets/posters/21.jpg", "22": "assets/posters/22.jpg", "23": "assets/posters/23.jpg", "24": "assets/posters/24.jpg", "25": "assets/posters/25.jpg", "26": "assets/posters/26.jpg", "27": "assets/posters/27.jpg", "28": "assets/posters/28.jpg", "29": "assets/posters/29.jpg", "30": "assets/posters/30.jpg"};
function poster(n){return POSTERS[n]}
function posterSm(n){return 'assets/posters/'+n+'.jpg'}
function renderEps(){
 const q=document.getElementById('q').value.trim();let h='';
 for(let i=1;i<=31;i++){if(q&&!String(i).includes(q))continue;
 const art = i<=30 ? posterSm(i) : 'assets/bg/hero.jpg';
 const sub = i===31 ? 'النسخة التركية — بدون دبلجة' : (i===30?'الأحد 20 ديسمبر':'إعلان الحلقة الرسمي');
 h+=`<div class="card glass" data-ep="${i}" role="button" tabindex="0"><img class="bg" src="${art}" alt="بوستر الحلقة ${i}" loading="lazy"><div class="num">${i}</div><b>الحلقة ${i}</b><p>${sub}</p></div>`}
 document.getElementById('epGrid').innerHTML=h||'<p>لا توجد نتائج</p>';
}
renderEps();
function openEp(n){curEp=n;show('epPage');
 document.getElementById('epTitle').textContent=n===31?'الحلقة 31 — النسخة التركية':'الحلقة '+n+' من مسلسل ما زلت في 17';
 document.getElementById('epPoster').src=n<=30?poster(n):'assets/bg/hero.jpg';
 document.getElementById('epNum').textContent=n;
 document.getElementById('mEp').textContent=n;
 const kind=document.querySelector('#epPage .u-gold');
 if(kind) kind.textContent=n===31?'النسخة التركية بالترجمة العربية — مش المدبلجة':'إعلان الحلقة الرسمي من Kanal D';
 document.getElementById('prevEp').style.visibility=n>1?'visible':'hidden';
 document.getElementById('nextEp').style.visibility=n<31?'visible':'hidden';
 const list=sourcesFor(n);
 const sw=document.getElementById('epServers');
 const pw=document.getElementById('epPlayer');
 if(list.length){
   sw.innerHTML=list.map(function(x,i){return '<button data-srv="'+i+'"'+(i===0?' class="on"':'')+'>'+x.label+'</button>'}).join('');
   sw.classList.remove('hidden');
   pw.style.display='grid';
   pw.innerHTML=playerFrame(list[0].url,n);
   document.getElementById('epFallback').innerHTML='<span>المشغّل مش فاتح عندك؟ <a href="'+list[0].url+'" target="_blank" rel="noopener noreferrer">افتح الحلقة '+n+' في تاب جديد</a></span>';
 }else{
   sw.classList.add('hidden');sw.innerHTML='';
   pw.style.display='none';pw.innerHTML='';
   document.getElementById('epFallback').innerHTML='<span>الحلقة الكاملة مش مرفوعة على الموقع لسه. الإعلان الرسمي تحت.</span>';
 }
 const trTitle=document.querySelector('#epPage .pfsub');
 if(EPS[n]){
  document.getElementById('epTrailer').innerHTML=`<iframe src="https://www.youtube.com/embed/${EPS[n]}" title="إعلان الحلقة ${n} الرسمي" loading="lazy" sandbox="allow-scripts allow-same-origin allow-presentation" allow="encrypted-media; picture-in-picture; fullscreen"></iframe>`;
  if(trTitle) trTitle.style.display='';
 }else{
  document.getElementById('epTrailer').innerHTML='';
  if(trTitle) trTitle.style.display='none';
 }
 document.getElementById('epInfo').textContent=n===31
  ?'الحلقة 31 هي الحلقة الأخيرة من الموسم، عُرضت على Kanal D يوم الأحد 27 ديسمبر 2026. النسخة المدبلجة بالعربية لسه ما نزلتش على أي موقع، وهنضيفها هنا أول ما تنزل.'
  :n===30
  ?'شبنم تقول لتيومان: أراس أخوك، وأراس يهدد عائلة أكايا بالماضي. العرض الأحد 7 مساءً القاهرة و8 مساءً السعودية. هذا إعلان الحلقة الرسمي من Kanal D.'
  :'هذا إعلان الحلقة '+n+' الرسمي من Kanal D، وتجد مقاطعها المترجمة وكواليسها ونظرياتها في أسرار بودروم وصفحتنا على فيسبوك.';
 window.scrollTo({top:0,behavior:'smooth'});
}
function copyCaption(){
 const t=`لمشاهدة الحلقة ${curEp} من مسلسل ما زلت في 17 اكتب في التعليقات تم وتوجه إلى الرابط في التعليقات\n#ما_زلت_في_17 #اسرار_بودروم #Daha17`;
 if(navigator.clipboard)navigator.clipboard.writeText(t);alert('اتنسخ الكابشن');
}
function show(id,btn){
 ['home','eps','dub','dubPage','clips','more','epPage'].forEach(x=>document.getElementById(x).classList.toggle('hidden',x!==id));
 document.body.classList.remove('nav-open');if(btn){document.querySelectorAll('nav button').forEach(b=>b.classList.remove('on'));btn.classList.add('on')}
}
const target=new Date('2026-12-20T19:00:00+02:00');
function tick(){let d=Math.max(0,target-new Date());let s=Math.floor(d/1000);
 const v=[[Math.floor(s/86400),'يوم'],[Math.floor(s/3600)%24,'ساعة'],[Math.floor(s/60)%60,'دقيقة'],[s%60,'ثانية']];
 document.getElementById('count').innerHTML=v.map(x=>`<div><b>${x[0]}</b>${x[1]}</div>`).join('');}
tick();setInterval(tick,1000);

document.addEventListener('click',function(e){
  var el=e.target.closest?e.target.closest('[data-act],[data-show],[data-ep],[data-srv],[data-dub],[data-dubsrv]'):null;
  if(!el) return;
  if(el.dataset.dub!==undefined){ openDub(Number(el.dataset.dub)); return; }
  if(el.dataset.dubsrv!==undefined){ setDubServer(Number(el.dataset.dubsrv)); return; }
  if(el.dataset.ep!==undefined){ openEp(Number(el.dataset.ep)); return; }
  if(el.dataset.srv!==undefined){ setServer(Number(el.dataset.srv)); return; }
  if(el.dataset.show!==undefined){ show(el.dataset.show, el.closest('nav')?el:null); return; }
  var a=el.dataset.act;
  if(a==='menu-toggle'){ document.body.classList.toggle('nav-open'); }
  else if(a==='menu-close'){ document.body.classList.remove('nav-open'); }
  else if(a==='copy-caption'){ copyCaption(); }
  else if(a==='prev-ep'){ openEp(curEp-1); }
  else if(a==='next-ep'){ openEp(curEp+1); }
  else if(a==='dub-prev'){ openDub(curDub-1); }
  else if(a==='dub-next'){ openDub(curDub+1); }
});
document.addEventListener('keydown',function(e){
  if(e.key!=='Enter'&&e.key!==' ') return;
  var el=e.target.closest?e.target.closest('[data-ep]'):null;
  if(el){ e.preventDefault(); openEp(Number(el.dataset.ep)); }
});
document.getElementById('q').addEventListener('input',renderEps);
