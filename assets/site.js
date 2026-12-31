
"use strict";
/* ============================================================
   SUPABASE CONFIG (connected 29 Dec 2026)
   Project: nppewqpsujfcouvkkikk
   The publishable key is public by design; security comes from
   Row Level Security policies (public can read, only a logged-in
   admin can write). Never put the service role / secret key here.
   One-time step still needed in the Supabase dashboard: run the
   setup SQL (Admin > the setup screen shows it with a Copy button)
   and create the admin user under Authentication > Users.
============================================================ */
var SUPABASE_CONFIG = {
  url: "https://nppewqpsujfcouvkkikk.supabase.co",
  anonKey: "sb_publishable_S0ujvvUz8_qLWADR6ag-cg_MUWkEFYQ"
};

/* ---------- Default content (real business data, shown until the database is connected) ---------- */
var DEFAULTS = {
  settings: {
    hero_title: "Learn Music",
    hero_subtitle: "Guitar, keyboard, ukulele and singing classes at the studio, online, or with home tuition. Book a trial class to get started.",
    hero_image: "/assets/img-88ff25c9d5ac.webp",
    hero_cta1: "Enquire on WhatsApp",
    hero_cta2: "Explore Classes",
    about_title: "About Pawan Studio",
    about_text: "Pawan Studio is in Sector 24, Rohini, Delhi. Guitar, keyboard, ukulele and singing are taught here. Pawan is a guitarist and vocalist who also performs live. Every student gets personal attention, with individual classes available alongside group classes.",
    whatsapp: "917982240042",
    phone: "9560662406",
    email: "pawandewri@gmail.com",
    address: "A119, Neelkanth Apartments, Deep Vihar, Sector 24, Rohini, Delhi – 110042, India",
    timings: "Open seven days a week, 10 AM–10 PM. All age groups are welcome, with no upper age limit. Trial classes are available.",
    instagram: "https://www.instagram.com/pawandewri.singer",
    youtube: "https://www.youtube.com/@dewripawan",
    seo_title: "Pawan Studio | Guitar, Keyboard, Ukulele and Singing Classes in Rohini, Delhi",
    seo_description: "Music classes in Sector 24, Rohini, open 10 AM–10 PM for all age groups with no upper age limit, trial classes and 25 years of teaching experience. Guitar, keyboard, ukulele and vocal classes, online and offline. Karaoke practice studio also available. WhatsApp 7982240042.",
    og_image: "/assets/img-88ff25c9d5ac.webp"
  },
  classes: [
    {id:"c1",title:"Guitar Classes",description:"Acoustic guitar for beginners and beyond. Chords, strumming and playing your favourite songs, step by step.",image_url:"/assets/img-ac70e04f205f.webp",visible:true,sort_order:1},
    {id:"c2",title:"Keyboard Classes",description:"Keyboard foundations from the basics. Notes, chords and rhythm, explained clearly as you learn to play songs.",image_url:"/assets/img-a92678463110.webp",visible:true,sort_order:2},
    {id:"c3",title:"Ukulele Classes",description:"A small instrument that is quick to learn. A great first instrument for beginners and children.",image_url:"/assets/img-e7697d7c1959.webp",visible:true,sort_order:3},
    {id:"c4",title:"Vocal / Singing Classes",description:"Breathing, pitch and voice practice, working on the songs you love to sing.",image_url:"/assets/img-47aa2d92360b.webp",visible:true,sort_order:4}
  ],
  services: [
    {id:"s1",title:"Studio Classes",category:"Learning Option",description:"Learn in person at our Sector 24, Rohini studio. Individual and group classes are both available.",image_url:"",visible:true,sort_order:1},
    {id:"s2",title:"Online Live Classes",category:"Learning Option",description:"Live classes from home. Join from anywhere in Delhi or beyond, individually or in a group.",image_url:"",visible:true,sort_order:2},
    {id:"s3",title:"Home Tuition",category:"Learning Option",description:"The teacher comes to your home. Convenient for children, available in and around Rohini.",image_url:"",visible:true,sort_order:3},
    {id:"s4",title:"Karaoke Practice Studio",category:"Studio Service",description:"A studio for singing practice. Play your track, sing on the mic and practise without hesitation.",image_url:"/assets/img-c1d4140ad9cd.webp",visible:true,sort_order:4},
    {id:"s5",title:"Solo Live Performance",category:"Studio Service",description:"Solo live singing with guitar for small events.",image_url:"/assets/img-a3877ea821af.webp",visible:true,sort_order:5},
    {id:"s6",title:"Duo Live Performance",category:"Studio Service",description:"Duo performances for birthdays and get-togethers, with guitar and karaoke.",image_url:"/assets/img-a3877ea821af.webp",visible:true,sort_order:6}
  ],
  gallery: [
    {id:"g1",image_url:"/assets/img-88ff25c9d5ac.webp",caption:"Studio Session",category:"Studio",visible:true,sort_order:1},
    {id:"g2",image_url:"/assets/img-81a2cf00624e.webp",caption:"Pawan Dewri with his guitar",category:"Performance",visible:true,sort_order:2},
    {id:"g3",image_url:"/assets/img-ac70e04f205f.webp",caption:"Guitar Classes",category:"Classes",visible:true,sort_order:3},
    {id:"g4",image_url:"/assets/img-c1d4140ad9cd.webp",caption:"Karaoke Studio",category:"Studio",visible:true,sort_order:4},
    {id:"g5",image_url:"/assets/img-a92678463110.webp",caption:"Keyboard Classes",category:"Classes",visible:true,sort_order:5},
    {id:"g6",image_url:"/assets/img-a3877ea821af.webp",caption:"Live Performances",category:"Performance",visible:true,sort_order:6},
    {id:"g7",image_url:"/assets/img-e7697d7c1959.webp",caption:"Ukulele Classes",category:"Classes",visible:true,sort_order:7},
    {id:"g8",image_url:"/assets/img-47aa2d92360b.webp",caption:"Vocal Classes",category:"Classes",visible:true,sort_order:8},
    {id:"g9",image_url:"/assets/pawan-photo2-hd.jpg",caption:"Pawan Dewri",category:"Studio",visible:true,sort_order:9},{id:"g10",image_url:"/assets/studio-1.jpg",caption:"Pawan Studio",category:"Studio",visible:true,sort_order:10},{id:"g11",image_url:"/assets/studio-2.jpg",caption:"Pawan Studio",category:"Studio",visible:true,sort_order:11},{id:"g12",image_url:"/assets/studio-3.jpg",caption:"Pawan Studio",category:"Studio",visible:true,sort_order:12},{id:"g13",image_url:"/assets/studio-4.jpg",caption:"Pawan Studio",category:"Studio",visible:true,sort_order:13}
  ],
  faqs: [
    {id:"f1",question:"Where is Pawan Studio?",answer:"In Sector 24, Rohini, Delhi. Full address: A119, Neelkanth Apartments, Deep Vihar, Sector 24, Rohini, Delhi – 110042, India.",visible:true,sort_order:1},
    {id:"f2",question:"Which music classes do you offer?",answer:"Guitar, keyboard, ukulele and vocal (singing) classes, from beginners onwards.",visible:true,sort_order:2},
    {id:"f3",question:"Do you offer online music classes?",answer:"Yes, online live classes are available. You can also learn at the studio or take home tuition.",visible:true,sort_order:3},
    {id:"f4",question:"Are individual and group classes both available?",answer:"Yes, one-to-one individual classes and group classes are both available. Choose what suits you best.",visible:true,sort_order:4},
    {id:"f5",question:"Can beginners join?",answer:"Yes, we teach from the very beginning. If you already know some music, your class continues from there.",visible:true,sort_order:5},
    {id:"f6",question:"What are the fees?",answer:"Fees depend on the class and mode. Online, studio and home tuition are priced differently. For exact fees, please WhatsApp 7982240042.",visible:true,sort_order:6},
    {id:"f7",question:"Is karaoke practice available?",answer:"Yes, the karaoke studio is available for singing practice. Please WhatsApp to book.",visible:true,sort_order:7},
    {id:"f8",question:"Can I book a live performance for an event?",answer:"Yes, solo and duo live performances can be booked for small events. Please WhatsApp with your date and details.",visible:true,sort_order:8},
    {id:"f9",question:"When is the studio open?",answer:"The studio is open seven days a week, 10 AM–10 PM, for all age groups with no upper age limit. Trial classes are available, backed by 25 years of teaching experience. For exact timings, please call 9560662406 or WhatsApp us.",visible:true,sort_order:9}
  ]
};
var DATA = JSON.parse(JSON.stringify(DEFAULTS));
var sb = null;            // Supabase client
var sbUser = null;        // logged in admin
var previewMode = false;  // session-only demo, nothing saved
var dbState = "unknown";  // unknown | ready | missing (SQL not run yet) | error
var enquiries = [];

function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function $(id){return document.getElementById(id);}
function toast(msg,isErr){var t=$("toast");t.textContent=msg;t.className="toast show"+(isErr?" err":"");clearTimeout(t._h);t._h=setTimeout(function(){t.className="toast";},4200);}
function waLink(msg){return "https://wa.me/"+DATA.settings.whatsapp.replace(/\D/g,"")+"?text="+encodeURIComponent(msg);}
function sorted(arr){return arr.slice().sort(function(a,b){return (a.sort_order||0)-(b.sort_order||0);});}
function fmtPhone(p){var d=String(p).replace(/\D/g,"").slice(-10);return d.length===10?d.slice(0,5)+" "+d.slice(5):p;}

/* ---------- Public rendering ---------- */
function renderPublic(){
  var s=DATA.settings;
  if(!window.__psPage)document.title=s.seo_title||document.title;
  var md=document.querySelector('meta[name="description"]'); if(md&&s.seo_description&&!window.__psPage)md.setAttribute("content",s.seo_description);
  $("heroTitle").innerHTML=esc(s.hero_title).replace(/(Singing)/,"<span class=\"u\">$1</span>");
  $("heroSubtitle").textContent=s.hero_subtitle;
  if(s.hero_image)$("heroImage").src=s.hero_image;
  $("heroCta1").textContent=s.hero_cta1||"Enquire on WhatsApp";
  $("heroCta2").textContent=s.hero_cta2||"Explore Classes";
  $("aboutTitle").textContent=s.about_title;
  $("aboutText").textContent=s.about_text;
  $("bizAddress").textContent=s.address;
  $("footAddress").textContent=s.address;
  $("bizTimings").textContent=s.timings&&!/\d/.test(s.timings)?s.timings.replace(/[\s\u00b7-]+$/,'')+" \u00b7 10 AM\u201310 PM":s.timings;
  $("bizPhone").textContent=fmtPhone(s.phone);
  $("bizPhone").href="tel:+91"+String(s.phone).replace(/\D/g,"").slice(-10);
  $("bizWhatsapp").textContent=fmtPhone(s.whatsapp);
  $("bizEmail").textContent=s.email; $("bizEmail").href="mailto:"+s.email;
  if(s.instagram)$("footInsta").href=s.instagram;
  if(s.youtube)$("footYt").href=s.youtube;
  document.querySelectorAll("[data-wa]").forEach(function(a){a.href=waLink(a.getAttribute("data-wa"));});

  var classIcons={
    guitar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    keyboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 5v8M12 5v8M16 5v8M3 13h18"/></svg>',
    ukulele:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9" cy="15" r="5.5"/><circle cx="9" cy="15" r="1.6"/><path d="M13 11L20 4M17.5 3.5h3v3"/></svg>',
    vocal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>'};
  var classTicks={
    guitar:["Chords, strumming and songs","Beginner friendly, step by step","Studio, online and home tuition"],
    keyboard:["Notes, chords and rhythm","Play songs with both hands","Studio, online and home tuition"],
    ukulele:["Quick and fun to learn","Great first instrument","Studio, online and home tuition"],
    vocal:["Pitch, breathing and voice practice","Your favourite songs","Studio, online and home tuition"]};
  function classKey(t){t=String(t).toLowerCase();return t.indexOf("keyboard")>-1||t.indexOf("piano")>-1?"keyboard":t.indexOf("ukulele")>-1?"ukulele":t.indexOf("vocal")>-1||t.indexOf("sing")>-1?"vocal":"guitar";}
  var classFallback={
    guitar:{img:"/assets/img-ac70e04f205f.webp",pos:"center 32%",sub:"Guitar · Rohini",
      desc:"Learn acoustic guitar step by step, from your first chords to playing complete songs with confidence."},
    keyboard:{img:"/assets/img-a92678463110.webp",pos:"center 45%",sub:"Keyboard · Rohini",
      desc:"Build strong keyboard foundations with notes, chords and rhythm, and learn to play songs with both hands."},
    ukulele:{img:"/assets/img-e7697d7c1959.webp",pos:"center 42%",sub:"Ukulele · Rohini",
      desc:"A small, friendly instrument that is quick to learn. Perfect as a first instrument for children and adults."},
    vocal:{img:"/assets/img-47aa2d92360b.webp",pos:"center 22%",sub:"Singing · Rohini",
      desc:"Train your voice with breathing, pitch and practice, working on the songs you love to sing."}};
  $("classesGrid").innerHTML=sorted(DATA.classes).filter(function(c){return c.visible!==false;}).map(function(c,i){
    var k=classKey(c.title),fb=classFallback[k];
    var img=(c.image_url&&String(c.image_url).trim())?c.image_url:fb.img;
    var desc=String(c.description||"").trim();
    if(desc.length<60||desc.indexOf(".")===-1)desc=fb.desc;
    return '<article class="class-card"><div class="class-photo">'+
      '<img src="'+esc(img)+'" alt="'+esc(c.title)+' in Rohini, Delhi at Pawan Studio" loading="lazy" width="1920" height="1200" style="object-position:'+fb.pos+'">'+
      '<span class="class-mode-chip">Studio · Online · Home</span></div>'+
      '<div class="class-body"><div class="class-title-row"><span class="class-ic">'+classIcons[k]+'</span>'+
      '<h3>'+esc(c.title)+'<small>'+fb.sub+'</small></h3></div><p>'+esc(desc)+'</p>'+
      '<ul class="class-ticks">'+classTicks[k].map(function(t){return "<li>"+t+"</li>";}).join("")+"</ul>"+
      '<div class="class-actions">'+
      '<a class="class-view" href="#/'+{guitar:"guitar-classes-rohini",keyboard:"keyboard-classes-rohini",ukulele:"ukulele-classes-rohini",vocal:"singing-classes-rohini"}[k]+'">View '+{guitar:"Guitar",keyboard:"Keyboard",ukulele:"Ukulele",vocal:"Singing"}[k]+' Classes →</a>'+
      '<a class="fee-link" target="_blank" rel="noopener" href="'+waLink("Hi Pawan Studio, please share the fees and timings for "+c.title+".")+'">Ask Fees on WhatsApp →</a></div></div></article>';
  }).join("")||'<p>Classes will be updated soon. Please ask on WhatsApp.</p>';

  var modes=sorted(DATA.services).filter(function(x){return x.visible!==false&&x.category==="Learning Option";});
  var modeFallback={
    studio:"Learn in person at our Sector 24, Rohini studio. Individual and group classes are both available.",
    online:"Live classes from home. Join from anywhere in Delhi or beyond, individually or in a group.",
    home:"The teacher comes to your home. Convenient for children, available in and around Rohini."};
  $("modesGrid").innerHTML=modes.map(function(m,i){
    var ml=/online/i.test(m.title)?'<a class="page-link" href="#/online-music-classes">Online Music Classes, full details →</a>':/home/i.test(m.title)?'<a class="page-link" href="#/home-music-tuition-rohini">Home Tuition in Rohini, full details →</a>':'<a class="page-link" href="#classes">See All Classes →</a>';
    var mdesc=String(m.description||"").trim();
    /* Only the exact first-seed placeholder lines are replaced; any real
       description saved from the admin panel is shown as written. */
    if(["Sector 24 Rohini individual group","Live from home","Teacher at home Rohini"].indexOf(mdesc)>-1)
      mdesc=/online/i.test(m.title)?modeFallback.online:/home/i.test(m.title)?modeFallback.home:modeFallback.studio;
    return '<div class="mode"><div class="num">'+(i+1)+'</div><h3>'+esc(m.title)+'</h3><p>'+esc(mdesc)+'</p>'+ml+'</div>';
  }).join("");

  $("galleryGrid").innerHTML=sorted(DATA.gallery).filter(function(g){return g.visible!==false;}).map(function(g){
    return '<figure><img src="'+esc(g.image_url)+'" alt="'+esc(g.caption||"Pawan Studio Rohini")+'" loading="lazy"><figcaption>'+esc(g.caption||"")+'</figcaption></figure>';
  }).join("");

  $("faqList").innerHTML=sorted(DATA.faqs).filter(function(f){return f.visible!==false;}).map(function(f){
    return '<details><summary>'+esc(f.question)+'</summary><p class="ans">'+esc(f.answer)+'</p></details>';
  }).join("");
}

/* ---------- Supabase ---------- */
function initSupabase(url,key){
  if(!url||!key||!window.supabase)return false;
  try{ sb=window.supabase.createClient(url,key); return true; }catch(e){ return false; }
}
function setBadge(){
  var b=$("connBadge");
  if(sb&&dbState==="missing"){b.textContent="Supabase connected · setup SQL pending";b.className="badge badge-preview";}
  else if(sb&&sbUser){b.textContent="Live · Supabase connected";b.className="badge badge-live";}
  else if(sb){b.textContent="Supabase connected · please log in";b.className="badge badge-live";}
  else if(previewMode){b.textContent="Preview mode · changes will not be saved";b.className="badge badge-preview";}
  else if(SUPABASE_CONFIG.url){b.textContent="Supabase setup pending";b.className="badge badge-preview";}
  else{b.textContent="Supabase not connected";b.className="badge badge-off";}
  $("logoutBtn").style.display=(sbUser||previewMode)?"":"none";
}
function loadFromSupabase(){
  if(!sb)return Promise.resolve(false);
  return Promise.all([
    sb.from("site_settings").select("*").eq("id",1).maybeSingle(),
    sb.from("classes").select("*").order("sort_order"),
    sb.from("services").select("*").order("sort_order"),
    sb.from("gallery").select("*").order("sort_order"),
    sb.from("faqs").select("*").order("sort_order")
  ]).then(function(r){
    var missing=r.some(function(x){return x.error&&/could not find the table|does not exist|schema cache/i.test(x.error.message||"");});
    var failed=r.some(function(x){return !!x.error;});
    if(missing){dbState="missing";renderPublic();cleanPublicWording();return false;}
    if(failed){dbState="error";renderPublic();cleanPublicWording();return false;}
    dbState="ready";
    if(r[0].data){Object.keys(r[0].data).forEach(function(k){
      if(r[0].data[k]!==null&&r[0].data[k]!=="")DATA.settings[k]=r[0].data[k];});}
    if(Array.isArray(r[1].data)&&r[1].data.length)DATA.classes=r[1].data;
    if(Array.isArray(r[2].data)&&r[2].data.length)DATA.services=r[2].data;
    /* Gallery table is still empty in Supabase: keep the built-in photos
       instead of blanking the gallery section. Once photos are added in
       the admin panel, the database rows take over automatically. */
    if(Array.isArray(r[3].data)&&r[3].data.length){DATA.gallery=r[3].data;if(!DATA.gallery.some(g=>String(g.image_url||'').includes('pawan-photo2-hd')))DATA.gallery.push({id:'g9',image_url:'/assets/pawan-photo2-hd.jpg',caption:'Pawan Dewri',category:'Studio',visible:true,sort_order:9},{id:"g10",image_url:"/assets/studio-1.jpg",caption:"Pawan Studio",category:"Studio",visible:true,sort_order:10},{id:"g11",image_url:"/assets/studio-2.jpg",caption:"Pawan Studio",category:"Studio",visible:true,sort_order:11},{id:"g12",image_url:"/assets/studio-3.jpg",caption:"Pawan Studio",category:"Studio",visible:true,sort_order:12},{id:"g13",image_url:"/assets/studio-4.jpg",caption:"Pawan Studio",category:"Studio",visible:true,sort_order:13});}
    if(Array.isArray(r[4].data)&&r[4].data.length){
      /* The first seed put placeholder FAQs in the database. Until real
         FAQs are saved from the admin panel, show the proper defaults. */
      var seedFaq={"Where is Pawan Studio?":"Sector 24 Rohini Delhi 110042",
        "Which classes?":"Guitar keyboard ukulele vocal","Online classes?":"Yes online live",
        "Fees?":"WhatsApp 7982240042","Open?":"Seven days call 9560662406"};
      var placeholderFaq=r[4].data.length<=5&&r[4].data.every(function(f){
        return seedFaq[String(f.question||"").trim()]===String(f.answer||"").trim();});
      if(!placeholderFaq)DATA.faqs=r[4].data;
    }
    renderPublic();cleanPublicWording(); return true;
  }).catch(function(){dbState="error";return false;});
}
var SETTINGS_KEYS=["hero_title","hero_subtitle","hero_image","hero_cta1","hero_cta2","about_title","about_text","whatsapp","phone","email","address","timings","instagram","youtube","seo_title","seo_description","og_image","flash_enabled","flash_text","flash_subtext","flash_font_size","flash_seconds"];
function settingsPayload(){
  var out={id:1};
  SETTINGS_KEYS.forEach(function(k){out[k]=DATA.settings[k]==null?"":DATA.settings[k];});
  return out;
}

/* 2026-12-31: clean CMS wording, New Year strip, real visit counter */
function cleanPublicWording(){try{var root=document.getElementById('publicSite')||document.body;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){if(/pa[i]d trial|Pawan Studio, Sector 24 Rohini|110042/i.test(n.nodeValue)){n.nodeValue=n.nodeValue.replace(/Pa[i]d trial/g,'Trial').replace(/pa[i]d trial/g,'trial').replace(/PA[I]D TRIAL/g,'TRIAL').replace(/at Pawan Studio, Sector 24 Rohini\./g,"at Pawan Studio.").replace(/Pawan Studio, Sector 24 Rohini\./g,"Pawan Studio.").replace(/(110042)(?!, India)/g,"$1, India").replace(/Pawan Studio, Sector 24 Rohini/g,"Pawan Studio").replace(/A119[\s\S]*?110042(?:, India)?/g,"A119, Neelkanth Apartments, Deep Vihar, Sector 24, Rohini, Delhi – 110042, India");}}var h=document.getElementById('heroTitle');if(h&&/Learn Guitar/i.test(h.textContent))h.textContent='Learn Music';var b=document.querySelector('.hero-badge');if(b&&b.lastChild)b.lastChild.nodeValue=' Karaoke Studio · Offline and Online Music Classes';}catch(e){}}
function initFlashPopup(){if(location.hash.indexOf("#admin")===0)return;var p=location.pathname;if(p!=="/"&&p.slice(-11)!=="/index.html")return;setTimeout(function(){var st=(window.DATA&&DATA.settings)||{};if(st.flash_enabled===false)return;var txt=st.flash_text||"Happy New Year!",sub=st.flash_subtext||"Wishing you a musical year ahead";var fs=parseInt(st.flash_font_size,10);if(!(fs>=20&&fs<=110))fs=68;var sec=parseInt(st.flash_seconds,10);if(!(sec>=1&&sec<=15))sec=3;var box=document.createElement("div");box.className="flash-popup";box.setAttribute("role","dialog");box.setAttribute("aria-label",txt);var stars=document.createElement("div");stars.className="flash-stars";stars.textContent="\u2728\u2728 \ud83c\udf89";var h=document.createElement("h2");h.textContent=txt;h.style.fontSize="clamp(30px,11vw,"+fs+"px)";var subEl=document.createElement("p");subEl.textContent=sub;var conf=document.createElement("div");conf.className="flash-confetti";conf.setAttribute("aria-hidden","true");var reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(!reduced){var cols=["#6d1024","#c9971c","#e8b64c","#a41635","#fff3d6"];for(var i=0;i<160;i++){var c=document.createElement("span");c.style.left=(Math.random()*100)+"%";c.style.background=cols[i%cols.length];c.style.animationDelay=(Math.random()*1.2)+"s";c.style.animationDuration=(2.2+Math.random()*1.8)+"s";c.style.transform="rotate("+(Math.random()*360)+"deg)";conf.appendChild(c);}}box.appendChild(conf);box.appendChild(stars);box.appendChild(h);box.appendChild(subEl);document.body.appendChild(box);var gone=false;function dismiss(){if(gone)return;gone=true;box.classList.add("flash-leaving");setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box);},650);}box.addEventListener("click",dismiss);setTimeout(dismiss,sec*1000);},1400);}function initVisitCounter(){var el=document.getElementById('visitCounter');if(!el)return;var host=location.hostname;var local=!host||host==='localhost'||host==='127.0.0.1'||host==='::1'||/\.github\.dev$/.test(host)||location.protocol==='file:';var admin=location.hash.indexOf('#admin')===0;var day=new Date(Date.now()+330*60000).toISOString().slice(0,10);var key='pawan-visit-'+day;var counted=false;try{counted=localStorage.getItem(key)==='1';}catch(e){}var fn=(local||admin||counted)?'get_visit_count':'increment_visit_count';var tries=0;(function attempt(){if(typeof sb==='undefined'||!sb||!sb.rpc){if(++tries<24)setTimeout(attempt,500);return;}sb.rpc(fn).then(function(r){if(r.error||r.data==null)return;var c=Array.isArray(r.data)?r.data[0]:r.data;if(c&&typeof c==='object')c=c.count||c.visit_count; c=Number(c);if(!isFinite(c))return;if(fn==='increment_visit_count'){try{localStorage.setItem(key,'1');}catch(e){}}el.textContent=c.toLocaleString('en-IN')+' visited';el.hidden=false;}).catch(function(){});})();}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',function(){cleanPublicWording();initFlashPopup();initVisitCounter();[600,1600,3200].forEach(function(t){setTimeout(cleanPublicWording,t);});});}else{cleanPublicWording();initFlashPopup();initVisitCounter();[600,1600,3200].forEach(function(t){setTimeout(cleanPublicWording,t);});}
