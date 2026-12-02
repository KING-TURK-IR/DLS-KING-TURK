const panel=document.getElementById('detail-panel');
const title=document.getElementById('detail-title');
const intro=document.getElementById('detail-intro');
const sections={
 dls26:['DLS 2026','بخش اختصاصی نسخه ۲۰۲۶؛ آماده اضافه شدن راهنماها، اطلاعات و محتوای جدید.'],
 dls19:['DLS 2019','بازگشت به نسخه کلاسیک و خاطره‌انگیز دریم لیگ.'],
 tutorials:['آموزش‌ها','راهنماها و ترفندهای بازی در این قسمت قرار می‌گیرند.'],
 kits:['کیت و لوگو','گالری طرح لباس و نشان تیم‌ها در نسخه‌های بعدی اضافه می‌شود.'],
 players:['بازیکنان و تیم‌ها','اطلاعات بازیکنان و تیم‌های محبوب در این بخش قرار می‌گیرد.'],
 settings:['تنظیمات','نسخه برنامه: 1.0.0 · حالت فعلی: آفلاین']
};
function openSection(key){
 if(key==='home'){panel.hidden=true;document.querySelectorAll('[data-nav]').forEach(x=>x.classList.toggle('active',x.dataset.nav==='home'));window.scrollTo({top:0,behavior:'smooth'});return;}
 const data=sections[key]||sections.settings;title.textContent=data[0];intro.textContent=data[1];panel.hidden=false;
 document.querySelectorAll('[data-nav]').forEach(x=>x.classList.toggle('active',x.dataset.nav===key));
 panel.scrollIntoView({behavior:'smooth',block:'start'});
}
document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>openSection(el.dataset.go)));
document.querySelectorAll('[data-nav="home"]').forEach(el=>el.addEventListener('click',()=>openSection('home')));
document.getElementById('back-home').addEventListener('click',()=>openSection('home'));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
