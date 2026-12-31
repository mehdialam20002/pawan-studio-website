
"use strict";
/* ---------- Setup SQL (run once in the Supabase SQL Editor) ---------- */
var SETUP_SQL = [
"-- Pawan Studio CMS setup. Paste this in the Supabase dashboard > SQL Editor and click Run.",
"-- Safe to run again: it will not duplicate content or overwrite your edits.",
"-- Admin login email is pawandewri@gmail.com. If the admin user will use a different",
"-- email, change that email in every policy below before running.",
"create extension if not exists pgcrypto;",
"create table if not exists public.site_settings (",
"  id int primary key default 1,",
"  hero_title text, hero_subtitle text, hero_image text, hero_cta1 text, hero_cta2 text,",
"  about_title text, about_text text, whatsapp text, phone text, email text,",
"  address text, timings text, instagram text, youtube text,",
"  seo_title text, seo_description text, og_image text,",
"  constraint one_row check (id = 1)",
");",
"create table if not exists public.classes (",
"  id uuid primary key default gen_random_uuid(),",
"  title text not null, description text, image_url text,",
"  visible boolean default true, sort_order int default 0, created_at timestamptz default now()",
");",
"create table if not exists public.services (",
"  id uuid primary key default gen_random_uuid(),",
"  title text not null, category text default 'Studio Service', description text, image_url text,",
"  visible boolean default true, sort_order int default 0, created_at timestamptz default now()",
");",
"create table if not exists public.gallery (",
"  id uuid primary key default gen_random_uuid(),",
"  image_url text not null, caption text, category text,",
"  visible boolean default true, sort_order int default 0, created_at timestamptz default now()",
");",
"create table if not exists public.faqs (",
"  id uuid primary key default gen_random_uuid(),",
"  question text not null, answer text,",
"  visible boolean default true, sort_order int default 0, created_at timestamptz default now()",
");",
"create table if not exists public.enquiries (",
"  id uuid primary key default gen_random_uuid(),",
"  name text, class_name text, mode text, message text,",
"  created_at timestamptz default now()",
");",
"",
"-- Row Level Security: the public can only read. Only the admin email above can",
"-- change content or read enquiries, even if someone else creates an account.",
"alter table public.site_settings enable row level security;",
"alter table public.classes enable row level security;",
"alter table public.services enable row level security;",
"alter table public.gallery enable row level security;",
"alter table public.faqs enable row level security;",
"alter table public.enquiries enable row level security;",
"",
"drop policy if exists \"public read\" on public.site_settings;",
"create policy \"public read\" on public.site_settings for select using (true);",
"drop policy if exists \"admin write\" on public.site_settings;",
"create policy \"admin write\" on public.site_settings for all to authenticated using ((auth.jwt() ->> 'email') = 'pawandewri@gmail.com') with check ((auth.jwt() ->> 'email') = 'pawandewri@gmail.com');",
"drop policy if exists \"public read\" on public.classes;",
"create policy \"public read\" on public.classes for select using (true);",
"drop policy if exists \"admin write\" on public.classes;",
"create policy \"admin write\" on public.classes for all to authenticated using ((auth.jwt() ->> 'email') = 'pawandewri@gmail.com') with check ((auth.jwt() ->> 'email') = 'pawandewri@gmail.com');",
"drop policy if exists \"public read\" on public.services;",
"create policy \"public read\" on public.services for select using (true);",
"drop policy if exists \"admin write\" on public.services;",
"create policy \"admin write\" on public.services for all to authenticated using ((auth.jwt() ->> 'email') = 'pawandewri@gmail.com') with check ((auth.jwt() ->> 'email') = 'pawandewri@gmail.com');",
"drop policy if exists \"public read\" on public.gallery;",
"create policy \"public read\" on public.gallery for select using (true);",
"drop policy if exists \"admin write\" on public.gallery;",
"create policy \"admin write\" on public.gallery for all to authenticated using ((auth.jwt() ->> 'email') = 'pawandewri@gmail.com') with check ((auth.jwt() ->> 'email') = 'pawandewri@gmail.com');",
"drop policy if exists \"public read\" on public.faqs;",
"create policy \"public read\" on public.faqs for select using (true);",
"drop policy if exists \"admin write\" on public.faqs;",
"create policy \"admin write\" on public.faqs for all to authenticated using ((auth.jwt() ->> 'email') = 'pawandewri@gmail.com') with check ((auth.jwt() ->> 'email') = 'pawandewri@gmail.com');",
"drop policy if exists \"public enquiry\" on public.enquiries;",
"create policy \"public enquiry\" on public.enquiries for insert with check (true);",
"drop policy if exists \"admin read enquiries\" on public.enquiries;",
"create policy \"admin read enquiries\" on public.enquiries for select to authenticated using ((auth.jwt() ->> 'email') = 'pawandewri@gmail.com');",
"drop policy if exists \"admin delete enquiries\" on public.enquiries;",
"create policy \"admin delete enquiries\" on public.enquiries for delete to authenticated using ((auth.jwt() ->> 'email') = 'pawandewri@gmail.com');",
"",
"-- Storage bucket for photo uploads (public read, admin upload)",
"insert into storage.buckets (id, name, public) values ('site-images','site-images',true)",
"  on conflict (id) do nothing;",
"drop policy if exists \"public read images\" on storage.objects;",
"create policy \"public read images\" on storage.objects for select using (bucket_id='site-images');",
"drop policy if exists \"admin upload images\" on storage.objects;",
"create policy \"admin upload images\" on storage.objects for insert to authenticated with check (bucket_id='site-images' and (auth.jwt() ->> 'email') = 'pawandewri@gmail.com');",
"drop policy if exists \"admin update images\" on storage.objects;",
"create policy \"admin update images\" on storage.objects for update to authenticated using (bucket_id='site-images' and (auth.jwt() ->> 'email') = 'pawandewri@gmail.com') with check (bucket_id='site-images' and (auth.jwt() ->> 'email') = 'pawandewri@gmail.com');",
"drop policy if exists \"admin delete images\" on storage.objects;",
"create policy \"admin delete images\" on storage.objects for delete to authenticated using (bucket_id='site-images' and (auth.jwt() ->> 'email') = 'pawandewri@gmail.com');",
"",
"-- Starting content (real business data). Each block only runs while its table is empty.",
"insert into public.site_settings (id,hero_title,hero_subtitle,hero_image,hero_cta1,hero_cta2,about_title,about_text,whatsapp,phone,email,address,timings,instagram,youtube,seo_title,seo_description,og_image)",
"values (1,'Learn Music',",
"'Guitar, keyboard, ukulele and singing classes at Pawan Studio, Sector 24 Rohini. Join at the studio, learn online from home, or take home tuition.',",
"'/assets/img-88ff25c9d5ac.webp','Enquire on WhatsApp','Explore Classes','About Pawan Studio',",
"'Pawan Studio is in Sector 24, Rohini, Delhi. Guitar, keyboard, ukulele and singing are taught here. Pawan is a guitarist and vocalist who also performs live. Every student gets personal attention, with individual classes available alongside group classes.',",
"'917982240042','9560662406','pawandewri@gmail.com',",
"'A119, Neelkanth Apartments, Deep Vihar, Sector 24, Rohini, Delhi - 110042',",
"'Open seven days a week, 10 AM–10 PM. All age groups are welcome, with no upper age limit. Trial classes are available.',",
"'https://www.instagram.com/pawandewri.singer','https://www.youtube.com/@dewripawan',",
"'Pawan Studio | Guitar, Keyboard, Ukulele and Singing Classes in Rohini, Delhi',",
"'Music classes in Sector 24, Rohini, open 10 AM–10 PM for all age groups with no upper age limit, trial classes and 25 years of teaching experience. Guitar, keyboard, ukulele and vocal classes, online and offline. Karaoke practice studio also available. WhatsApp 7982240042.',",
"'/assets/img-88ff25c9d5ac.webp') on conflict (id) do nothing;",
"",
"insert into public.classes (title,description,image_url,sort_order)",
"select * from (values",
"('Guitar Classes','Acoustic guitar for beginners and beyond. Chords, strumming and playing your favourite songs, step by step.','/assets/img-ac70e04f205f.webp',1),",
"('Keyboard Classes','Keyboard foundations from the basics. Notes, chords and rhythm, explained clearly as you learn to play songs.','/assets/img-a92678463110.webp',2),",
"('Ukulele Classes','A small instrument that is quick to learn. A great first instrument for beginners and children.','/assets/img-e7697d7c1959.webp',3),",
"('Vocal / Singing Classes','Breathing, pitch and voice practice, working on the songs you love to sing.','/assets/img-47aa2d92360b.webp',4)",
") as v(title,description,image_url,sort_order)",
"where not exists (select 1 from public.classes);",
"",
"insert into public.services (title,category,description,image_url,sort_order)",
"select * from (values",
"('Studio Classes','Learning Option','Learn in person at our Sector 24, Rohini studio. Individual and group classes are both available.','',1),",
"('Online Live Classes','Learning Option','Live classes from home. Join from anywhere in Delhi or beyond, individually or in a group.','',2),",
"('Home Tuition','Learning Option','The teacher comes to your home. Convenient for children, available in and around Rohini.','',3),",
"('Karaoke Practice Studio','Studio Service','A studio for singing practice. Play your track, sing on the mic and practise without hesitation.','/assets/img-c1d4140ad9cd.webp',4),",
"('Solo Live Performance','Studio Service','Solo live singing with guitar for small events.','/assets/img-a3877ea821af.webp',5),",
"('Duo Live Performance','Studio Service','Duo performances for birthdays and get-togethers, with guitar and karaoke.','/assets/img-a3877ea821af.webp',6)",
") as v(title,category,description,image_url,sort_order)",
"where not exists (select 1 from public.services);",
"",
"insert into public.gallery (image_url,caption,category,sort_order)",
"select * from (values",
"('/assets/img-88ff25c9d5ac.webp','Studio Session','Studio',1),",
"('/assets/img-81a2cf00624e.webp','Pawan Dewri with his guitar','Performance',2),",
"('/assets/img-ac70e04f205f.webp','Guitar Classes','Classes',3),",
"('/assets/img-c1d4140ad9cd.webp','Karaoke Studio','Studio',4),",
"('/assets/img-a92678463110.webp','Keyboard Classes','Classes',5),",
"('/assets/img-a3877ea821af.webp','Live Performances','Performance',6),",
"('/assets/img-e7697d7c1959.webp','Ukulele Classes','Classes',7),",
"('/assets/img-47aa2d92360b.webp','Vocal Classes','Classes',8),('/assets/pawan-photo2-hd.jpg','Pawan Dewri','Studio',9)",
") as v(image_url,caption,category,sort_order)",
"where not exists (select 1 from public.gallery);",
"",
"insert into public.faqs (question,answer,sort_order)",
"select * from (values",
"('Where is Pawan Studio?','In Sector 24, Rohini, Delhi. Full address: A119, Neelkanth Apartments, Deep Vihar, Sector 24, Rohini, Delhi - 110042.',1),",
"('Which music classes do you offer?','Guitar, keyboard, ukulele and vocal (singing) classes, from beginners onwards.',2),",
"('Do you offer online music classes?','Yes, online live classes are available. You can also learn at the studio or take home tuition.',3),",
"('Are individual and group classes both available?','Yes, one-to-one individual classes and group classes are both available. Choose what suits you best.',4),",
"('Can beginners join?','Yes, we teach from the very beginning. If you already know some music, your class continues from there.',5),",
"('What are the fees?','Fees depend on the class and mode. Online, studio and home tuition are priced differently. For exact fees, please WhatsApp 7982240042.',6),",
"('Is karaoke practice available?','Yes, the karaoke studio is available for singing practice. Please WhatsApp to book.',7),",
"('Can I book a live performance for an event?','Yes, solo and duo live performances can be booked for small events. Please WhatsApp with your date and details.',8),",
"('When is the studio open?','The studio is open seven days a week, 10 AM–10 PM, for all age groups with no upper age limit. Trial classes are available, backed by 25 years of teaching experience. For exact timings, please call 9560662406 or WhatsApp us.',9)",
") as v(question,answer,sort_order)",
"where not exists (select 1 from public.faqs);",
  "create table if not exists public.site_visits (id int primary key check (id = 1), visit_count bigint not null default 0, updated_at timestamptz not null default now());",
  "insert into public.site_visits (id, visit_count) values (1, 0) on conflict (id) do nothing;",
  "alter table public.site_visits enable row level security;",
  "create or replace function public.get_visit_count() returns bigint language sql security definer set search_path = public as $$ select visit_count from public.site_visits where id = 1 $$;",
  "create or replace function public.increment_visit_count() returns bigint language sql security definer set search_path = public as $$ update public.site_visits set visit_count = visit_count + 1, updated_at = now() where id = 1 returning visit_count $$;",
  "revoke all on table public.site_visits from anon, authenticated;",
  "grant select on table public.site_visits to authenticated;",
  "drop policy if exists \"admin read visits\" on public.site_visits;",
  "create policy \"admin read visits\" on public.site_visits for select to authenticated using ((auth.jwt() ->> 'email') in ('mehdialam2002@gmail.com', 'pawandewri@gmail.com'));",
  "grant execute on function public.get_visit_count() to anon, authenticated;",
  "grant execute on function public.increment_visit_count() to anon, authenticated;",
].join("\n");

/* ---------- Confirm modal ---------- */
var confirmCb=null;
function askConfirm(title,text,cb){
  $("confirmTitle").textContent=title; $("confirmText").textContent=text; confirmCb=cb;
  $("confirmBg").classList.add("open");
}
$("confirmNo").onclick=function(){$("confirmBg").classList.remove("open");confirmCb=null;};
$("confirmYes").onclick=function(){$("confirmBg").classList.remove("open");if(confirmCb)confirmCb();confirmCb=null;};

/* ---------- Routing ---------- */
var wasAdmin=false;
var recoveryMode=false,recoveryError="";
(function(){try{var h=new URLSearchParams(location.hash.replace(/^#/,""));var q=new URLSearchParams(location.search);if(["recovery","invite"].includes(h.get("type"))||["recovery","invite"].includes(q.get("type")))recoveryMode=true;if(h.get("error"))recoveryError=h.get("error_description")||h.get("error");}catch(e){}})();
function route(){
  var admin=recoveryMode||!!recoveryError||location.hash==="#admin"||location.hash.indexOf("#admin/")===0;
  document.body.classList.toggle("admin-mode",admin);
  if(admin){hideServicePage();setBadge();renderAdmin();if(!wasAdmin)window.scrollTo(0,0);wasAdmin=true;return;}
  wasAdmin=false;
  var slug=location.hash.indexOf("#/")===0?location.hash.slice(2).replace(/\/$/,""):null;
  if(slug&&PAGES[slug]){showServicePage(slug);return;}
  var wasPage=!!window.__psPage;
  hideServicePage();
  if(location.hash&&location.hash.length>1&&location.hash!=="#top"){
    var el=document.getElementById(location.hash.slice(1));
    if(el){el.scrollIntoView();return;}
  }
  if(wasPage||location.hash==="#top"||!location.hash)window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
$("viewSiteLink").onclick=function(){location.hash="#top";};
$("logoutBtn").onclick=function(){
  if(sb&&sbUser)sb.auth.signOut();
  sbUser=null;previewMode=false;setBadge();renderAdmin();toast("You have been logged out.");
};

/* ---------- Admin screens ---------- */
var adminTab="overview";
var editing=null; // {table, id|null}

function renderAdmin(){
  if(recoveryMode||recoveryError){renderRecovery();return;}
  if(!sb&&!previewMode)return SUPABASE_CONFIG.url?renderSetupSql():renderSetup();
  if(sb&&!previewMode&&dbState==="unknown"){
    $("adminBody").innerHTML='<div class="login-card"><h2>Connecting to Supabase...</h2><p style="color:var(--muted)">Checking the database, one moment.</p></div>';
    loadFromSupabase().then(function(){setBadge();renderAdmin();});
    return;
  }
  if(sb&&!previewMode&&(dbState==="missing"||dbState==="error"))return renderSetupSql();
  if(sb&&!sbUser&&!previewMode)return renderLogin();
  renderDashboard();
}

function renderSetupSql(){
  var ref=(SUPABASE_CONFIG.url.match(/https:\/\/([^.]+)\.supabase\.co/)||[])[1]||"";
  var dash="https://supabase.com/dashboard/project/"+ref;
  var head=!sb
    ? '<h2>One Step Left: Run the Setup SQL</h2><p class="sub" style="color:var(--muted);margin-bottom:20px">Supabase project <b>'+esc(SUPABASE_CONFIG.url)+'</b> is connected in the website code. The database tables still need the one-time SQL below. If this screen stays after running it, check your internet connection and reload the page.</p>'
    : dbState==="error"
    ? '<h2>Supabase Is Connected, Database Check Failed</h2><p class="sub" style="color:var(--muted);margin-bottom:20px">The project <b>'+esc(SUPABASE_CONFIG.url)+'</b> is connected, but the database could not be read just now. Check your internet and try again. If the tables were never created, run the setup SQL below once.</p>'
    : '<h2>One Step Left: Run the Setup SQL</h2><p class="sub" style="color:var(--muted);margin-bottom:20px">Supabase project <b>'+esc(SUPABASE_CONFIG.url)+'</b> is connected to this website. The database tables are not created yet, so admin saving cannot work until the SQL below is run once. It takes about two minutes and is safe to run again.</p>';
  $("adminBody").innerHTML=
  '<div class="login-card" style="max-width:760px">'+head+
  '<ol class="steps">'+
  '<li><b>Copy the SQL</b> with the button below.</li>'+
  '<li><b>Open the SQL Editor:</b> <a href="'+dash+'/sql/new" target="_blank" rel="noopener">supabase.com/dashboard</a> (project <b>'+esc(ref)+'</b>), paste the SQL and click <b>Run</b>. This creates all tables, security policies, photo storage and the starting content.</li>'+
  '<li><b>Create the admin user:</b> In <a href="'+dash+'/auth/users" target="_blank" rel="noopener">Authentication, then Users, then Add user</a>, create the user with email <b>pawandewri@gmail.com</b> and a strong password, and tick auto-confirm if shown. Only this email can save changes. If a different email will be used, change it in the SQL policies before running the SQL.</li>'+
  '<li><b>Turn off public sign-ups:</b> In Authentication, then Providers, then Email, switch off new user sign-ups, so strangers cannot create accounts.</li>'+
  '<li><b>Come back here</b> and click the check button. The login screen will open, and saving will be live.</li>'+
  '</ol>'+
  '<div class="field"><label>Setup SQL</label><textarea class="sql-box" id="sqlBox3" readonly>'+esc(SETUP_SQL)+'</textarea></div>'+
  '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-maroon" id="copySql3" type="button">Copy SQL</button>'+
  '<button class="btn btn-wa" id="recheckBtn" type="button">I Ran the SQL, Check Again</button></div>'+
  '<p id="recheckMsg" style="margin-top:14px;font-weight:600"></p>'+
  '<div class="divider">or</div>'+
  '<button class="btn btn-outline" id="previewBtn3" type="button" style="width:100%">Preview the Dashboard (nothing will be saved)</button>'+
  '</div>';
  $("copySql3").onclick=function(){
    var box=$("sqlBox3");box.select();
    if(navigator.clipboard)navigator.clipboard.writeText(box.value).then(function(){toast("SQL copied. Paste it in the Supabase SQL Editor and click Run.");});
    else{document.execCommand("copy");toast("SQL copied.");}
  };
  $("recheckBtn").onclick=function(){
    if(!sb){location.reload();return;}
    var btn=$("recheckBtn");btn.disabled=true;btn.textContent="Checking...";
    loadFromSupabase().then(function(ok){
      setBadge();
      if(ok){toast("Database is ready. Now log in as admin.");renderAdmin();}
      else{btn.disabled=false;btn.textContent="I Ran the SQL, Check Again";
        $("recheckMsg").textContent="Tables are still not visible. Please run the full SQL in the Supabase SQL Editor, wait a few seconds, then check again.";
        toast("Tables not found yet. Please run the setup SQL.",true);}
    });
  };
  $("previewBtn3").onclick=function(){previewMode=true;setBadge();renderAdmin();toast("Preview mode is on. Changes will not be saved.");};
}

function renderSetup(){
  $("adminBody").innerHTML=
  '<div class="login-card" style="max-width:760px">'+
  '<h2>Admin Setup: Connect Supabase</h2>'+
  '<p class="sub" style="color:var(--muted);margin-bottom:20px">The website is live. To edit content from the admin panel, connect the Supabase database once. Follow the steps below; it takes about 5 minutes.</p>'+
  '<ol class="steps">'+
  '<li><b>Create a Supabase project:</b> <a href="https://supabase.com" target="_blank" rel="noopener">supabase.com</a> create a free account and a new project (name: pawan-studio).</li>'+
  '<li><b>Run the SQL:</b> Open the <b>SQL Editor</b> in your project, copy the SQL below, paste it and click <b>Run</b>. This creates all tables, security policies and the starting content.</li>'+
  '<li><b>Create the admin user:</b> In <b>Authentication → Users → Add user</b>, enter the admin email and password. This is the login for the admin panel.</li>'+
  '<li><b>Paste the keys here:</b> Copy the Project URL and anon public key from <b>Project Settings → API</b>, paste them below and click Connect.</li>'+
  '</ol>'+
  '<div class="field"><label>Setup SQL</label><textarea class="sql-box" id="sqlBox" readonly>'+esc(SETUP_SQL)+'</textarea></div>'+
  '<button class="btn btn-maroon btn-sm" id="copySql" type="button">Copy SQL</button>'+
  '<div class="divider">Then paste your keys</div>'+
  '<form id="connectForm">'+
  '<div class="field"><label for="sbUrl">Supabase Project URL</label><input id="sbUrl" placeholder="https://abcdefgh.supabase.co" required></div>'+
  '<div class="field"><label for="sbKey">Anon Public Key</label><input id="sbKey" placeholder="eyJhbGciOi..." required></div>'+
  '<button class="btn btn-wa" type="submit" style="width:100%">Connect</button>'+
  '<p style="font-size:13.5px;color:var(--muted);margin-top:12px">Note: connecting here runs the admin for this session. To make it permanent for every visitor, both keys must be added to SUPABASE_CONFIG in the website code. Share the keys and we will add them. The anon key is public; security comes from the database policies.</p>'+
  '</form>'+
  '<div class="divider">or</div>'+
  '<button class="btn btn-outline" id="previewBtn" type="button" style="width:100%">Preview the Dashboard (nothing will be saved)</button>'+
  '<p style="font-size:13.5px;color:var(--muted);margin-top:10px">In preview you can test every edit option. Changes show on the website for this session only and are not saved to the database.</p>'+
  '</div>';
  $("copySql").onclick=function(){
    var box=$("sqlBox");box.select();
    if(navigator.clipboard)navigator.clipboard.writeText(box.value).then(function(){toast("SQL copied. Paste it in the Supabase SQL Editor.");});
    else{document.execCommand("copy");toast("SQL copied.");}
  };
  $("connectForm").onsubmit=function(e){
    e.preventDefault();
    var url=$("sbUrl").value.trim().replace(/\/$/,""),key=$("sbKey").value.trim();
    if(!initSupabase(url,key)){toast("Could not connect. Please check the URL and key.",true);return;}
    loadFromSupabase().then(function(ok){
      setBadge();
      if(ok){toast("Supabase connected. Now log in as admin.");renderAdmin();}
      else{sb=null;setBadge();toast("No data from the database. Did you run the SQL? Please check the tables.",true);}
    });
  };
  $("previewBtn").onclick=function(){previewMode=true;setBadge();renderAdmin();toast("Preview mode is on. Changes will not be saved.");};
}


function renderRecovery(){
  var body=$("adminBody"); if(!body)return;
  if(recoveryError){
    body.innerHTML='<div class="admin-card" style="max-width:460px;margin:0 auto"><h2>Reset link expired</h2><p class="sub">'+esc(recoveryError)+' Request a fresh password reset link below.</p><form id="recoveryResendForm"><div class="field"><label for="recoveryEmail">Admin email</label><input id="recoveryEmail" type="email" autocomplete="email" required></div><p id="recoveryMsg" class="form-msg" role="status"></p><button class="btn" id="recoveryResendBtn" type="submit" style="width:100%">Resend reset link</button></form><p style="text-align:center;margin-top:14px"><a href="#admin" id="recoveryLogin">Back to admin login</a></p></div>';
    $("recoveryResendForm").onsubmit=async function(ev){ev.preventDefault();var email=$("recoveryEmail").value.trim();var msg=$("recoveryMsg");var btn=$("recoveryResendBtn");if(!sb){msg.textContent="Supabase is not connected yet.";return;}btn.disabled=true;btn.textContent="Sending...";var r=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});btn.disabled=false;btn.textContent="Resend reset link";msg.textContent=r.error?r.error.message:"Reset link sent. Check your email and open the link to set a new password.";};
  }else{
    body.innerHTML='<div class="admin-card" style="max-width:460px;margin:0 auto"><h2>Set a new password</h2><p class="sub">Choose a new password for '+(sbUser&&sbUser.email?esc(sbUser.email):"your admin account")+'.</p><form id="recoveryForm"><div class="field"><label for="newPass">New password</label><input id="newPass" type="password" autocomplete="new-password" minlength="8" required></div><div class="field"><label for="confirmPass">Confirm new password</label><input id="confirmPass" type="password" autocomplete="new-password" minlength="8" required></div><p id="recoveryMsg" class="form-msg" role="status"></p><button class="btn" id="recoveryBtn" type="submit" style="width:100%">Set new password</button></form><p style="text-align:center;margin-top:14px"><a href="#admin" id="recoveryLogin">Back to admin login</a></p></div>';
    $("recoveryForm").onsubmit=async function(ev){ev.preventDefault();var p1=$("newPass").value,p2=$("confirmPass").value;var msg=$("recoveryMsg");var btn=$("recoveryBtn");if(p1.length<8){msg.textContent="Password must be at least 8 characters.";return;}if(p1!==p2){msg.textContent="Passwords do not match.";return;}if(!sb){msg.textContent="Supabase is not connected yet.";return;}btn.disabled=true;btn.textContent="Saving...";var r=await sb.auth.updateUser({password:p1});if(r.error){btn.disabled=false;btn.textContent="Set new password";msg.textContent=r.error.message+" If this link has expired, go back to admin login and request a fresh reset link.";return;}recoveryMode=false;recoveryError="";try{history.replaceState(null,"",location.pathname+"#admin");}catch(e){}toast("Password updated. You are signed in.");renderAdmin();};
  }
  var back=$("recoveryLogin"); if(back)back.onclick=function(ev){ev.preventDefault();recoveryMode=false;recoveryError="";try{history.replaceState(null,"",location.pathname+"#admin");}catch(e){}renderLogin();};
}
function renderLogin(){
  $("adminBody").innerHTML=
  '<div class="login-card"><h2>Admin Login</h2>'+
  '<p style="color:var(--muted);margin-bottom:20px">Log in with the admin email created in Supabase (pawandewri@gmail.com) and its password.</p>'+
  '<form id="loginForm">'+
  '<div class="field"><label for="liEmail">Email</label><input id="liEmail" type="email" autocomplete="username" required></div>'+
  '<div class="field"><label for="liPass">Password</label><input id="liPass" type="password" autocomplete="current-password" required></div>'+
  '<button class="btn btn-maroon" type="submit" id="loginBtn" style="width:100%">Log In</button></form>'+
  '<p id="loginMsg" style="margin-top:14px;font-weight:600"></p>'+
  '<p style="margin-top:16px"><a href="#" id="forgotLink">Forgot password?</a></p>'+
  '<div class="divider">or</div>'+
  '<button class="btn btn-outline" id="previewBtn2" type="button" style="width:100%">Preview Dashboard (nothing will be saved)</button></div>';
  $("loginForm").onsubmit=function(e){
    e.preventDefault();
    var btn=$("loginBtn");btn.disabled=true;btn.textContent="Logging in...";
    sb.auth.signInWithPassword({email:$("liEmail").value.trim(),password:$("liPass").value}).then(function(r){
      btn.disabled=false;btn.textContent="Log In";
      if(r.error){
        $("loginMsg").textContent=/invalid login credentials/i.test(r.error.message)
          ?"Login failed. Either the password is wrong, or the admin user pawandewri@gmail.com has not been created in Supabase yet (Authentication, then Users, then Add user). Create that user once, then log in here."
          :"Login failed: "+r.error.message;
        toast("Login failed: "+r.error.message,true);return;}
      sbUser=r.data.user;loadFromSupabase().then(function(){setBadge();renderAdmin();});
      toast("Welcome! The admin dashboard is open.");
    });
  };
  $("forgotLink").onclick=function(e){
    e.preventDefault();
    var email=$("liEmail").value.trim();
    if(!email){toast("Enter your email first, then click password reset.",true);return;}
    sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname}).then(function(r){
      toast(r.error?("Reset email could not be sent: "+r.error.message):"Password reset email sent.",!!r.error);
    });
  };
  $("previewBtn2").onclick=function(){previewMode=true;setBadge();renderAdmin();};
}

/* ---------- Dashboard ---------- */
var TABS=[
  ["overview","Overview"],["hero","Hero & About"],["classes","Music Classes"],
  ["services","Services"],["gallery","Gallery"],["faqs","FAQ"],
  ["seo","SEO Settings"],["contact","Contact & CTA"],["enquiries","Enquiries"],["flash","Flash Message"],["setup","Supabase Setup"]
];
function renderDashboard(){
  var side=TABS.map(function(t){
    return '<button data-tab="'+t[0]+'" class="'+(adminTab===t[0]?"active":"")+'">'+t[1]+'</button>';
  }).join("");
  $("adminBody").innerHTML='<div class="admin-shell"><aside class="admin-side">'+side+'</aside><div class="admin-main" id="adminMain"></div></div>';
  document.querySelectorAll("[data-tab]").forEach(function(b){
    b.onclick=function(){adminTab=b.getAttribute("data-tab");editing=null;renderDashboard();};
  });
  var m=$("adminMain");
  if(editing)return renderEditForm(m);
  if(adminTab==="flash")return renderSettingsForm(m,"Flash Message","Homepage par dikhne wala bada message.",[["flash_enabled","Flash dikhao (on/off)","check"],["flash_text","Badi line","text"],["flash_subtext","Chhoti line","text"],["flash_font_size","Font size (20 se 110)","number"],["flash_seconds","Kitne second dikhe (1 se 15)","number"]]);if(adminTab==="overview")return renderOverview(m);
  if(adminTab==="hero")return renderSettingsForm(m,"Hero & About","Edit the top of the homepage and the About section here.",[
    ["hero_title","Hero heading","text"],["hero_subtitle","Hero description","textarea"],
    ["hero_image","Hero photo (URL or upload)","image"],["hero_cta1","First button text","text"],
    ["hero_cta2","Second button text","text"],["about_title","About heading","text"],
    ["about_text","About text","textarea"]]);
  if(adminTab==="seo")return renderSettingsForm(m,"SEO Settings","The title and description shown in Google search. Saving applies them to the page.",[
    ["seo_title","SEO title","text"],["seo_description","Meta description","textarea"],
    ["og_image","Share image (WhatsApp/Facebook preview)","image"]]);
  if(adminTab==="contact")return renderSettingsForm(m,"Contact & CTA","Change a number and every WhatsApp and call button updates automatically.",[
    ["whatsapp","WhatsApp number (with 91)","text"],["phone","Call number","text"],
    ["email","Email","text"],["address","Full address","textarea"],
    ["timings","Opening days / timing","text"],["instagram","Instagram link","text"],
    ["youtube","YouTube link","text"]]);
  if(adminTab==="classes")return renderList(m,"classes","Music Classes","Guitar, keyboard, ukulele and vocal. You can also add a new class.");
  if(adminTab==="services")return renderList(m,"services","Services","Learning options (studio, online, home tuition) and studio services (karaoke, performance).");
  if(adminTab==="gallery")return renderList(m,"gallery","Gallery","Gallery photos for the website. Upload a photo or paste an image URL.");
  if(adminTab==="faqs")return renderList(m,"faqs","FAQ","Frequently asked questions. The order number controls the sequence.");
  if(adminTab==="enquiries")return renderEnquiries(m);
  if(adminTab==="setup")return renderSetupTab(m);
}

function renderOverview(m){
  var mode=previewMode&&!sbUser
    ? '<p class="note-line" style="margin:0 0 20px">Preview mode is on. Changes here show for this session only. Connect Supabase and log in to save permanently.</p>'
    : '<p class="note-line" style="margin:0 0 20px;background:#e4f4ea">Supabase is live. Anything you save here appears on the website right away.</p>';
  m.innerHTML="<h2>Dashboard Overview</h2><p class='sub'>Manage all website content from here, no code needed.</p>"+mode+
  '<div class="stat-grid">'+
  '<div class="stat"><b>'+DATA.classes.length+'</b><span>Karaoke Studio and Music Classes</span></div>'+
  '<div class="stat"><b>'+DATA.services.length+'</b><span>Services</span></div>'+
  '<div class="stat"><b>'+DATA.gallery.length+'</b><span>Gallery Photos</span></div>'+
  '<div class="stat"><b>'+DATA.faqs.length+'</b><span>FAQs</span></div></div>'+
  '<div style="margin:22px 0;border-top:1px solid var(--line);padding-top:20px">'+
  '<h3 style="font-size:20px;margin-bottom:10px">Admin Health Check</h3>'+
  '<ul style="list-style:none;padding:0;margin:0;display:grid;gap:8px;font-size:15px">'+
  '<li>'+(sb&&dbState==="ready"?"✅ Database connected. Classes, services and settings are loading from Supabase.":"⚠️ Database is not loading right now. Check the internet connection and reload.")+'</li>'+
  '<li>'+(sbUser?"✅ Logged in as "+esc(sbUser.email||"admin")+". Saving is live.":"⚠️ Not logged in with Supabase. In preview mode, changes are not saved.")+'</li>'+
  '<li id="healthGallery">Checking gallery photos...</li>'+
  '<li id="healthBucket">Checking photo upload storage...</li>'+'<li id="healthVisits">Checking website visits...</li>'+
  '</ul></div>'+
  '<p style="color:var(--muted);font-size:14.5px">Enquiries arrive on WhatsApp. Enquiries from the website form also appear in the Enquiries tab when Supabase is connected.</p>'+
  '<div style="margin-top:22px;border-top:1px solid var(--line);padding-top:20px">'+
  '<h3 style="font-size:20px;margin-bottom:6px">Test Save</h3>'+
  '<p style="color:var(--muted);font-size:14.5px;margin-bottom:14px">Saves the current website settings to Supabase without changing anything, to confirm admin saving is working.</p>'+
  '<button class="btn btn-maroon" id="testSaveBtn" type="button">Test Save to Supabase</button>'+
  '<p id="testSaveMsg" style="margin-top:12px;font-weight:600"></p></div>';
  $("testSaveBtn").onclick=function(){
    var btn=$("testSaveBtn"),msg=$("testSaveMsg");
    if(!sb||!sbUser){msg.textContent="Log in with the Supabase admin user first. In preview mode nothing is saved.";toast("Test save needs a Supabase login.",true);return;}
    btn.disabled=true;btn.textContent="Saving...";msg.textContent="";
    sb.from("site_settings").upsert(settingsPayload()).select().then(function(r){
      btn.disabled=false;btn.textContent="Test Save to Supabase";
      if(r.error){msg.textContent="Save failed: "+r.error.message;toast("Test save failed: "+r.error.message,true);}
      else{msg.textContent="Save successful. The database accepted the write at "+new Date().toLocaleTimeString("en-IN")+". Admin saving is live.";
        toast("Test save successful. Admin saving is live.");}
    });
  };
  if(sb){
    if(sb.rpc)sb.rpc("get_visit_count").then(function(r){var e=$("healthVisits");if(e)e.textContent=(!r.error&&r.data!=null)?("Website visits: "+Number(Array.isArray(r.data)?r.data[0]:r.data).toLocaleString("en-IN")):"Website visits: counter not set up yet";});sb.from("gallery").select("id",{count:"exact",head:true}).then(function(r){
      var el=$("healthGallery");if(!el)return;
      el.textContent=r.error
        ?"⚠️ Gallery table could not be read: "+r.error.message
        :(r.count>0
          ?"✅ Gallery has "+r.count+" photo(s) saved in the database."
          :"⚠️ Gallery table is empty in the database, so the website is showing its built-in photos. Add photos in the Gallery tab to manage them from here.");
    });
    sb.storage.getBucket("site-images").then(function(r){
      var el=$("healthBucket");if(!el)return;
      el.textContent=!r.error&&r.data
        ?"✅ Photo upload storage (site-images bucket) is ready."
        :"⚠️ Photo upload storage is not set up yet (site-images bucket missing). Create a public bucket named site-images in Supabase Storage, or run the setup SQL from the Supabase Setup tab. Image URLs still work meanwhile.";
    }).catch(function(){
      var el=$("healthBucket");if(el)el.textContent="⚠️ Photo upload storage could not be checked right now.";
    });
  }else{
    var hg=$("healthGallery"),hb=$("healthBucket");
    if(hg)hg.textContent="⚠️ Gallery check needs a Supabase connection.";
    if(hb)hb.textContent="⚠️ Photo upload check needs a Supabase connection.";
  }
}

var FIELDS={
  classes:[["title","Class name","text"],["description","Description","textarea"],["image_url","Photo (URL or upload)","image"],["sort_order","Order number","number"],["visible","Show on website","check"]],
  services:[["title","Service name","text"],["category","Category (Learning Option / Studio Service)","text"],["description","Description","textarea"],["image_url","Photo (URL or upload)","image"],["sort_order","Order number","number"],["visible","Show on website","check"]],
  gallery:[["image_url","Photo (URL or upload)","image"],["caption","Caption","text"],["category","Category","text"],["sort_order","Order number","number"],["visible","Show on website","check"]],
  faqs:[["question","Question","text"],["answer","Answer","textarea"],["sort_order","Order number","number"],["visible","Show on website","check"]]
};
function itemTitle(table,it){return it.title||it.question||it.caption||"(untitled)";}
function itemSub(table,it){return it.description||it.answer||it.category||"";}

function renderList(m,table,title,sub){
  var rows=sorted(DATA[table]).map(function(it){
    return '<div class="item-row">'+(it.image_url?'<img loading="lazy" decoding="async" src="'+esc(it.image_url)+'" alt="">':"")+
    '<div class="grow"><b>'+esc(itemTitle(table,it))+(it.visible===false?' <span class="badge badge-off">Hidden</span>':"")+'</b><small>'+esc(itemSub(table,it))+'</small></div>'+
    '<div class="item-actions"><button class="btn btn-outline btn-sm" data-edit="'+esc(it.id)+'">Edit</button>'+
    '<button class="btn btn-danger btn-sm" data-del="'+esc(it.id)+'">Delete</button></div></div>';
  }).join("");
  m.innerHTML="<h2>"+title+"</h2><p class='sub'>"+sub+"</p>"+(rows||"<p>Nothing here yet.</p>")+
  '<button class="btn btn-maroon" id="addBtn" style="margin-top:10px">+ Add New</button>';
  $("addBtn").onclick=function(){editing={table:table,id:null};renderDashboard();};
  m.querySelectorAll("[data-edit]").forEach(function(b){b.onclick=function(){editing={table:table,id:b.getAttribute("data-edit")};renderDashboard();};});
  m.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){
    var id=b.getAttribute("data-del");
    var it=DATA[table].filter(function(x){return String(x.id)===String(id);})[0];
    askConfirm("Delete this item?",'"'+itemTitle(table,it)+'" will be removed from the website. This cannot be undone.',function(){
      deleteItem(table,id);
    });
  };});
}

function fieldHtml(key,label,type,val){
  if(type==="textarea")return '<div class="field full"><label>'+label+'</label><textarea name="'+key+'">'+esc(val||"")+"</textarea></div>";
  if(type==="check")return '<div class="field"><label class="switch-row"><input type="checkbox" name="'+key+'"'+(val!==false?" checked":"")+"> "+label+"</label></div>";
  if(type==="image")return '<div class="field full"><label>'+label+'</label><input name="'+key+'" value="'+esc(val||"")+'" placeholder="https://... or assets/photo.webp">'+
    '<input type="file" accept="image/*" data-upload="'+key+'" style="margin-top:8px;min-height:44px">'+
    (val?'<img loading="lazy" decoding="async" src="'+esc(val)+'" alt="" style="width:150px;height:105px;object-fit:cover;border-radius:9px;margin-top:9px">':"")+"</div>";
  return '<div class="field"><label>'+label+'</label><input name="'+key+'" type="'+type+'" value="'+esc(val==null?"":val)+'"></div>';
}
function wireUploads(form){
  form.querySelectorAll("[data-upload]").forEach(function(inp){
    inp.onchange=function(){
      var file=inp.files[0];if(!file)return;
      if(file.size>5*1024*1024){toast("That photo is larger than 5MB. Please choose a smaller photo.",true);return;}
      if(!sb||!sbUser){toast("Photo upload needs a Supabase login. In preview, paste an image URL instead.",true);return;}
      var path=Date.now()+"-"+file.name.replace(/[^\w.\-]/g,"_");
      toast("Uploading photo...");
      function doUpload(retried){
        sb.storage.from("site-images").upload(path,file).then(function(r){
          if(r.error&&!retried&&/bucket not found/i.test(r.error.message||"")&&sb.storage.createBucket){
            sb.storage.createBucket("site-images",{public:true}).then(function(){doUpload(true);});
            return;
          }
          if(r.error){
            toast(/bucket not found/i.test(r.error.message||"")
              ?"Photo storage is not set up yet. In Supabase, open Storage and create a public bucket named site-images, or run the setup SQL from the Supabase Setup tab. Until then, paste an image URL instead."
              :"Upload failed: "+r.error.message,true);
            return;}
          var pub=sb.storage.from("site-images").getPublicUrl(path);
          form.querySelector('[name="'+inp.getAttribute("data-upload")+'"]').value=pub.data.publicUrl;
          toast("Photo uploaded. Now click Save.");
        });
      }
      doUpload(false);
    };
  });
}
function readForm(form,fields){
  var out={};
  fields.forEach(function(f){
    var el=form.querySelector('[name="'+f[0]+'"]');if(!el)return;
    if(f[2]==="check")out[f[0]]=el.checked;
    else if(f[2]==="number")out[f[0]]=parseInt(el.value,10)||0;
    else out[f[0]]=el.value.trim();
  });
  return out;
}

function renderEditForm(m){
  var table=editing.table,fields=FIELDS[table];
  var it=editing.id?DATA[table].filter(function(x){return String(x.id)===String(editing.id);})[0]:{};
  m.innerHTML="<h2>"+(editing.id?"Edit Item":"Add New Item")+"</h2><p class='sub'>Saving shows it on the website right away.</p>"+
  '<form id="editForm"><div class="form-grid">'+fields.map(function(f){return fieldHtml(f[0],f[1],f[2],it?it[f[0]]:undefined);}).join("")+"</div>"+
  '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px"><button class="btn btn-maroon" type="submit" id="saveBtn">Save</button>'+
  '<button class="btn btn-outline" type="button" id="backBtn">Back</button></div></form>';
  wireUploads($("editForm"));
  $("backBtn").onclick=function(){editing=null;renderDashboard();};
  $("editForm").onsubmit=function(e){
    e.preventDefault();
    var payload=readForm(e.target,fields);
    saveItem(table,editing.id,payload,$("saveBtn"));
  };
}

function renderSettingsForm(m,title,sub,fields){
  m.innerHTML="<h2>"+title+"</h2><p class='sub'>"+sub+"</p>"+
  '<form id="setForm"><div class="form-grid">'+fields.map(function(f){return fieldHtml(f[0],f[1],f[2],DATA.settings[f[0]]);}).join("")+"</div>"+
  '<button class="btn btn-maroon" type="submit" id="saveBtn" style="margin-top:8px">Save</button></form>';
  wireUploads($("setForm"));
  $("setForm").onsubmit=function(e){
    e.preventDefault();
    var payload=readForm(e.target,fields);
    var btn=$("saveBtn");
    Object.assign(DATA.settings,payload);renderPublic();
    if(sb&&sbUser){
      btn.disabled=true;btn.textContent="Saving...";
      sb.from("site_settings").upsert(settingsPayload()).select().then(function(r){
        btn.disabled=false;btn.textContent="Save";
        toast(r.error?("Save failed: "+r.error.message):"Saved. The website has been updated.",!!r.error);
      });
    }else toast("Updated in preview. Log in with Supabase to save to the database.");
  };
}

/* ---------- CRUD (Supabase real, preview session-only) ---------- */
function saveItem(table,id,payload,btn){
  if(sb&&sbUser){
    btn.disabled=true;btn.textContent="Saving...";
    var q=id?sb.from(table).update(payload).eq("id",id).select():sb.from(table).insert(payload).select();
    q.then(function(r){
      btn.disabled=false;btn.textContent="Save";
      if(r.error){toast("Save failed: "+r.error.message,true);return;}
      toast("Saved. The website has been updated.");
      editing=null;loadFromSupabase().then(renderDashboard);
    });
  }else{
    if(id){var it=DATA[table].filter(function(x){return String(x.id)===String(id);})[0];Object.assign(it,payload);}
    else{DATA[table].push(Object.assign({id:"preview-"+Date.now()},payload));}
    renderPublic();editing=null;renderDashboard();
    toast("Updated in preview. Log in with Supabase to save to the database.");
  }
}
function deleteItem(table,id){
  if(sb&&sbUser){
    sb.from(table).delete().eq("id",id).then(function(r){
      if(r.error){toast("Delete failed: "+r.error.message,true);return;}
      toast("Deleted.");loadFromSupabase().then(renderDashboard);
    });
  }else{
    DATA[table]=DATA[table].filter(function(x){return String(x.id)!==String(id);});
    renderPublic();renderDashboard();toast("Deleted in preview.");
  }
}

function renderEnquiries(m){
  m.innerHTML="<h2>Enquiries</h2><p class='sub'>Enquiries from the website form. The same message also goes to WhatsApp.</p><div id='enqList'>Loading...</div>";
  if(!sb||!sbUser){
    $("enqList").innerHTML="<p>A Supabase login is needed to view enquiries here. Until then, enquiries keep arriving directly on WhatsApp 7982240042.</p>";
    return;
  }
  sb.from("enquiries").select("*").order("created_at",{ascending:false}).limit(100).then(function(r){
    if(r.error){$("enqList").innerHTML="<p>Could not load: "+esc(r.error.message)+"</p>";return;}
    enquiries=r.data||[];
    $("enqList").innerHTML=enquiries.length?enquiries.map(function(en){
      return '<div class="enq-row"><b>'+esc(en.name||"")+'</b> · '+esc(en.class_name||"")+' · '+esc(en.mode||"")+
      '<br><small>'+esc(new Date(en.created_at).toLocaleString("en-IN"))+'</small>'+
      (en.message?'<p style="margin-top:6px">'+esc(en.message)+"</p>":"")+"</div>";
    }).join(""):"<p>No enquiries yet.</p>";
  });
}

function renderSetupTab(m){
  m.innerHTML="<h2>Supabase Setup</h2><p class='sub'>SQL for the database tables and security policies. Run it once for a new project.</p>"+
  '<div class="field"><label>Setup SQL</label><textarea class="sql-box" id="sqlBox2" readonly>'+esc(SETUP_SQL)+'</textarea></div>'+
  '<button class="btn btn-maroon btn-sm" id="copySql2">Copy SQL</button>'+
  '<p style="margin-top:18px;color:var(--muted);font-size:14.5px">This website is connected to Supabase project <b>'+esc(SUPABASE_CONFIG.url)+'</b>. The SQL above only needs to run once for a new project, and running it again is safe: it does not duplicate content or overwrite edits.</p>';
  $("copySql2").onclick=function(){
    var box=$("sqlBox2");box.select();
    if(navigator.clipboard)navigator.clipboard.writeText(box.value).then(function(){toast("SQL copied.");});
    else{document.execCommand("copy");toast("SQL copied.");}
  };
}

/* ---------- Service pages (one page per service, SEO plan) ---------- */
var SITE="https://www.thepawanstudio.in";
var PAGES={
"guitar-classes-rohini":{
 name:"Guitar Classes in Rohini",serviceType:"Guitar Classes",
 title:"Guitar Classes in Rohini, Delhi | Pawan Studio Sector 24",
 meta:"Learn guitar in Sector 24, Rohini with group, individual, online and home tuition options. Beginners welcome. WhatsApp Pawan Studio to enquire.",
 h1:"Guitar Classes in Rohini, Delhi",
 img:"/assets/img-ac70e04f205f.webp",alt:"Guitar classes in Rohini, Delhi at Pawan Studio Sector 24",
 wa:"Hi Pawan Studio, I would like to join guitar classes. Please share fees and timings.",
 intro:"Looking for guitar classes in Rohini? At Pawan Studio in Sector 24, you learn acoustic guitar step by step, from holding the guitar correctly to playing complete songs with confidence. Classes are for children, students and adults, and complete beginners are welcome. If you already play a little, your class continues from your level, so no time is wasted repeating what you know. You can learn at the studio in a group, take individual one-to-one classes for faster progress, join live online from home, or take home tuition in Rohini. The studio is open seven days a week, 10 AM–10 PM, for all age groups with no upper age limit. Trial classes are available, backed by 25 years of teaching experience. Fees depend on the class type and mode, so please WhatsApp us and we will share exact fees and available timings.",
 learn:["Correct posture, hand position and finger exercises","Open chords, chord changes and smooth transitions","Strumming patterns for Hindi and English songs","Rhythm, timing and playing along with a song","Barre chords and fingerstyle basics as you progress","Playing your favourite songs from start to finish"],
 options:["Group guitar classes at the Sector 24 studio","Individual one-to-one classes for personal attention","Live online guitar classes from home","Home tuition in and around Rohini"],
 faqs:[
  ["I have never played guitar. Can I join?","Yes. Most students start from zero. Your first classes cover the basics slowly, and you start playing simple songs early."],
  ["Do I need my own guitar to start?","It helps to have your own guitar for practice at home. If you are buying your first guitar, ask us on WhatsApp and we will guide you on what to look for."],
  ["Are guitar classes available for kids in Rohini?","Yes, children can join guitar classes at the studio, online, or through home tuition in Rohini. Please WhatsApp us with the age of your child."],
  ["What are the guitar class fees?","Fees depend on group, individual, online or home tuition. Please WhatsApp 7982240042 for exact fees and timings."],
  ["When are guitar classes held?","The studio is open seven days a week, 10 AM–10 PM, for all age groups with no upper age limit. Trial classes are available, backed by 25 years of teaching experience. Please call or WhatsApp to confirm a batch time that suits you."]],
 related:["online-music-classes","home-music-tuition-rohini","singing-classes-rohini"]},
"keyboard-classes-rohini":{
 name:"Keyboard Classes in Rohini",serviceType:"Keyboard Classes",
 title:"Keyboard Classes in Rohini, Delhi | Pawan Studio",
 meta:"Keyboard classes in Sector 24, Rohini for beginners and learners. Studio, online and home tuition options. WhatsApp to enquire.",
 h1:"Keyboard Classes in Rohini, Delhi",
 img:"/assets/img-a92678463110.webp",alt:"Keyboard classes in Rohini, Delhi at Pawan Studio",
 wa:"Hi Pawan Studio, I would like to join keyboard classes. Please share fees and timings.",
 intro:"Keyboard is one of the best instruments to understand music, and our keyboard classes in Rohini make it simple and enjoyable from the first lesson. At Pawan Studio, Sector 24, you learn notes, finger position and rhythm in a clear order, then move to chords and full songs with both hands. Classes suit children starting music for the first time, students who want a strong base, and adults who always wanted to play. Choose group classes at the studio, individual one-to-one classes, live online classes from home, or home tuition in Rohini. The studio is open seven days a week, 10 AM–10 PM, for all age groups with no upper age limit. Trial classes are available, backed by 25 years of teaching experience. For exact fees and batch timings, please message us on WhatsApp.",
 learn:["Notes, keys and correct finger numbering","Scales and finger exercises for both hands","Chords, chord progressions and accompaniment","Rhythm patterns and playing with a beat","Reading simple notation and song structures","Playing Hindi and English songs on the keyboard"],
 options:["Group keyboard classes at the Sector 24 studio","Individual one-to-one classes at your pace","Live online keyboard classes from home","Home tuition in and around Rohini"],
 faqs:[
  ["Is keyboard good for a complete beginner?","Yes. The keyboard is a very good first instrument because the notes are clearly laid out. We start from the basics, so no music background is needed."],
  ["Do you teach piano style playing?","We teach keyboard foundations, chords and songs. The finger technique you learn also helps if you later move to a piano."],
  ["Can my child learn keyboard at home?","Yes, home tuition is available in Rohini, and live online classes are also an option. WhatsApp us to check availability in your area."],
  ["What are the keyboard class fees?","Fees depend on the mode you choose. Please WhatsApp 7982240042 and we will share exact fees and timings."],
  ["What age can children start keyboard classes?","Children who can sit and focus for a class can start. Please tell us your child's age on WhatsApp and we will suggest the right option."]],
 related:["online-music-classes","home-music-tuition-rohini","guitar-classes-rohini"]},
"ukulele-classes-rohini":{
 name:"Ukulele Classes in Rohini",serviceType:"Ukulele Classes",
 title:"Ukulele Classes in Rohini, Delhi | Pawan Studio",
 meta:"Learn ukulele in Rohini, Delhi with simple step by step classes. Online and studio options available. WhatsApp to enquire.",
 h1:"Ukulele Classes in Rohini, Delhi",
 img:"/assets/img-e7697d7c1959.webp",alt:"Ukulele classes in Rohini, Delhi at Pawan Studio",
 wa:"Hi Pawan Studio, I would like to join ukulele classes. Please share fees and timings.",
 intro:"The ukulele is small, friendly and quick to learn, which makes it a favourite first instrument for children and adults. In our ukulele classes in Rohini, you learn your first chords in the early lessons and start strumming real songs very soon. Classes at Pawan Studio, Sector 24, are relaxed and step by step, so you never feel rushed. You can join a group class at the studio, take individual classes, learn live online from anywhere, or take home tuition in Rohini. Ukulele is also a great way to build rhythm and confidence before moving to guitar. The studio is open seven days a week, 10 AM–10 PM, for all age groups with no upper age limit. Trial classes are available, backed by 25 years of teaching experience. WhatsApp us for fees and timings.",
 learn:["Holding, tuning and caring for your ukulele","First chords and easy chord changes","Strumming patterns for popular songs","Rhythm and singing while you play","Fingerpicking basics as you improve","A growing list of songs you can play fully"],
 options:["Group ukulele classes at the Sector 24 studio","Individual one-to-one classes","Live online ukulele classes from home","Home tuition in and around Rohini"],
 faqs:[
  ["Is ukulele easier than guitar for beginners?","For most beginners, yes. It has four strings and soft nylon strings, so chords feel easier on the fingers and progress is quick."],
  ["Can children learn ukulele?","Yes, the small size makes ukulele very suitable for children. It is often their first step into music."],
  ["Do you offer online ukulele classes?","Yes, live online classes are available, along with studio classes and home tuition in Rohini."],
  ["What are the ukulele class fees?","Fees depend on group, individual, online or home tuition. Please WhatsApp 7982240042 for exact fees."],
  ["I want to learn guitar later. Will ukulele help?","Yes. Rhythm, chord changes and strumming from ukulele carry over well when you move to guitar."]],
 related:["guitar-classes-rohini","online-music-classes","singing-classes-rohini"]},
"singing-classes-rohini":{
 name:"Singing and Vocal Classes in Rohini",serviceType:"Singing and Vocal Classes",
 title:"Singing and Vocal Classes in Rohini, Delhi | Pawan Studio",
 meta:"Singing and vocal classes in Sector 24, Rohini. Group, individual, online and home tuition options. WhatsApp to enquire.",
 h1:"Singing and Vocal Classes in Rohini, Delhi",
 img:"/assets/img-47aa2d92360b.webp",alt:"Singing and vocal classes in Rohini, Delhi at Pawan Studio",
 wa:"Hi Pawan Studio, I would like to join singing classes. Please share fees and timings.",
 intro:"Good singing is a skill anyone can build with the right practice. In our singing and vocal classes in Rohini, you work on breath control, pitch and voice clarity, then apply everything to the songs you love. Pawan Studio in Sector 24 welcomes complete beginners who sing only at home, students preparing to perform, and anyone who wants to sing with more confidence. You can learn in a group, take individual one-to-one vocal classes, join live online, or take home tuition in Rohini. Students can also practise in our karaoke studio to get comfortable with a mic. The studio is open seven days a week, 10 AM–10 PM, for all age groups with no upper age limit. Trial classes are available, backed by 25 years of teaching experience. WhatsApp us for fees and timings.",
 learn:["Breathing technique and voice warm ups","Pitch accuracy and singing in tune","Scale practice and vocal range building","Clear pronunciation and expression","Singing with track, karaoke and live guitar","Confidence to sing in front of others"],
 options:["Group singing classes at the Sector 24 studio","Individual vocal classes for focused training","Live online singing classes from home","Home tuition in and around Rohini"],
 faqs:[
  ["I think my voice is not good. Can I still learn singing?","Yes. Singing improves with correct practice. We start from your current level and build pitch, breath and confidence step by step."],
  ["Do you teach Hindi film songs?","Yes, classes work on songs students enjoy, including Hindi film songs, along with the technique behind them."],
  ["Can I practise singing on a mic?","Yes. Our karaoke practice studio in Rohini is available for mic practice. Please WhatsApp to book a time."],
  ["What are the singing class fees?","Fees depend on group, individual, online or home tuition. Please WhatsApp 7982240042 for exact fees and timings."],
  ["Are online singing classes effective?","Yes, live online classes work well for vocal training, with exercises, corrections and song practice in every session."]],
 related:["karaoke-studio-rohini","online-music-classes","live-music-performance-delhi"]},
"karaoke-studio-rohini":{
 name:"Karaoke Practice Studio in Rohini",serviceType:"Karaoke Practice Studio",
 title:"Karaoke Practice Studio in Rohini, Delhi | Pawan Studio",
 meta:"Karaoke singing practice studio in Sector 24, Rohini. Book your practice time on WhatsApp. Open seven days.",
 h1:"Karaoke Practice Studio in Rohini, Delhi",
 img:"/assets/img-c1d4140ad9cd.webp",alt:"Karaoke practice studio in Rohini, Delhi at Pawan Studio",
 wa:"Hi Pawan Studio, I would like to book the karaoke practice studio. Please share details.",
 intro:"Want to practise singing properly, with a mic and your favourite tracks, without worrying about disturbing anyone at home? The karaoke practice studio at Pawan Studio, Sector 24 Rohini, is made for exactly that. Book a time, play your track, and sing freely on the mic. It is perfect for singing students who want extra practice, anyone preparing for a performance or a family function, and friends who simply love singing together. Practising on a mic builds real confidence, because you hear your voice the way an audience hears it. The studio is open seven days a week, 10 AM–10 PM, for all age groups with no upper age limit. Trial classes are available, backed by 25 years of teaching experience. To book your karaoke practice time, message us on WhatsApp and we will confirm your slot and share the details.",
 learn:["Singing on a mic with proper track setup","Solo practice at your own pace","Practice with a friend or duet partner","Rehearsal before a stage performance","Trying new songs before you perform them","Building stage confidence in a relaxed space"],
 options:["Book a practice slot on WhatsApp","Solo or with a friend","Open seven days a week","Combine with singing classes if you wish"],
 faqs:[
  ["How do I book the karaoke studio?","Simply WhatsApp 7982240042 with the day and time you prefer. We will confirm your slot and share the booking details."],
  ["Can I bring a friend for karaoke practice?","Yes, you can practise solo or with a friend. Duet practice is welcome."],
  ["I am a beginner singer. Can I use the studio?","Yes. The studio is for practice, so beginners are welcome. If you want guidance, you can also ask about singing classes."],
  ["What does karaoke practice cost?","Please WhatsApp us for the current charges and available timings. We will confirm everything there."],
  ["Where is the karaoke studio?","At Pawan Studio, A119, Neelkanth Apartments, Deep Vihar, Sector 24, Rohini, Delhi 110042."]],
 related:["singing-classes-rohini","live-music-performance-delhi","guitar-classes-rohini"]},
"live-music-performance-delhi":{
 name:"Solo and Duo Live Performance in Delhi",serviceType:"Live Music Performance",
 title:"Solo and Duo Live Music Performance in Delhi | Pawan Studio",
 meta:"Book solo or duo live guitar and singing performance for small events in Delhi. WhatsApp Pawan Studio to enquire.",
 h1:"Solo and Duo Live Music Performance in Delhi",
 img:"/assets/img-a3877ea821af.webp",alt:"Solo and duo live music performance in Delhi by Pawan Studio",
 wa:"Hi Pawan Studio, I would like to book a live performance for my event. Please share details.",
 intro:"Live music changes the mood of any gathering. Pawan Studio offers solo and duo live performances in Delhi for birthdays, family get-togethers, small programs and musical evenings. A solo performance brings live singing with guitar, warm and personal. A duo performance adds more energy with guitar and karaoke, covering old favourites and new songs your guests will enjoy and sing along to. Pawan is a guitarist and vocalist based in Sector 24, Rohini, and performs across Delhi for small events. Tell us your date, venue and the kind of music you like, and we will plan the performance with you. To enquire, WhatsApp us with your event details.",
 learn:["Solo live singing with guitar","Duo performance with guitar and karaoke","Old favourites to new popular songs","Music for birthdays and get-togethers","Small programs and musical evenings","Song requests discussed before the event"],
 options:["Solo performance for intimate gatherings","Duo performance for a fuller sound","Events in Rohini and across Delhi","Enquire on WhatsApp with your date"],
 faqs:[
  ["What type of events do you perform at?","Birthdays, family get-togethers, small programs and musical evenings. Share your event details on WhatsApp and we will confirm."],
  ["What is the difference between solo and duo?","Solo is live singing with guitar. Duo adds a second performer with guitar and karaoke, giving a bigger sound and more song variety."],
  ["Can we request specific songs?","Yes. Tell us the songs or the style you like when you enquire, and the performance can be planned around your guests."],
  ["How do I book a performance?","WhatsApp 7982240042 with your date, venue and event type. We will reply with availability and details."],
  ["Do you travel outside Rohini for events?","Performances are available in Rohini and across Delhi for small events. Please share your venue location when you enquire."]],
 related:["karaoke-studio-rohini","singing-classes-rohini","guitar-classes-rohini"]},
"online-music-classes":{
 name:"Online Music Classes",serviceType:"Online Music Classes",
 title:"Online Music Classes | Guitar, Keyboard, Ukulele and Singing",
 meta:"Live online music classes for guitar, keyboard, ukulele and singing. Learn from home with Pawan Studio, Rohini. WhatsApp to enquire.",
 h1:"Online Music Classes, Live From Home",
 img:"/assets/img-a92678463110.webp",alt:"Online music classes for guitar keyboard ukulele and singing",
 wa:"Hi Pawan Studio, I would like to join online music classes. Please share fees and timings.",
 intro:"No travel, no fixed location, just live classes from your home. Pawan Studio offers live online music classes for guitar, keyboard, ukulele and singing, taught personally by the teacher, not recorded videos. Every online class is interactive: you play or sing, get corrections on the spot, and know exactly what to practise before the next class. Online classes suit students in Delhi and anywhere in India, busy professionals, and children who learn better at home. You can choose individual one-to-one classes for full attention or group classes to learn with others. All you need is your instrument and a phone or laptop with internet. WhatsApp us to ask about fees and timings for your class.",
 learn:["Live guitar classes with chord and strumming guidance","Live keyboard classes with notes, chords and songs","Live ukulele classes, quick and beginner friendly","Live singing classes with pitch and voice training","Personal corrections in every single class","Clear practice plan after each session"],
 options:["Individual one-to-one online classes","Group online classes","Learn from anywhere in India","Studio and home tuition also available in Rohini"],
 faqs:[
  ["Are the online classes live or recorded?","All classes are live and interactive. The teacher listens, corrects and guides you in real time."],
  ["What do I need for online music classes?","Your instrument, a phone, tablet or laptop, and a stable internet connection. For singing classes, just your voice and a quiet corner."],
  ["Which classes are available online?","Guitar, keyboard, ukulele and singing classes are all available online, for beginners and beyond."],
  ["What are the online class fees?","Fees depend on the class and whether you choose group or individual. Please WhatsApp 7982240042 for exact fees."],
  ["Can I switch from online to studio classes later?","Yes. If you are in Rohini, you can move between online, studio and home tuition as your schedule changes."]],
 related:["guitar-classes-rohini","singing-classes-rohini","home-music-tuition-rohini"]},
"home-music-tuition-rohini":{
 name:"Home Music Tuition in Rohini",serviceType:"Home Music Tuition",
 title:"Home Music Tuition in Rohini, Delhi | Pawan Studio",
 meta:"Home music tuition in Rohini for guitar, keyboard, ukulele and singing. WhatsApp Pawan Studio to check availability in your area.",
 h1:"Home Music Tuition in Rohini, Delhi",
 img:"/assets/img-81a2cf00624e.webp",alt:"Home music tuition in Rohini, Delhi by Pawan Studio",
 wa:"Hi Pawan Studio, I would like home music tuition in Rohini. Please share fees and availability.",
 intro:"Learning at home is the most comfortable way to start music, especially for children. With home music tuition in Rohini from Pawan Studio, the teacher comes to your home for guitar, keyboard, ukulele or singing classes. There is no travel, no waiting, and the class happens in a familiar space where students relax and learn faster. Parents can easily see the progress, and class times can be planned around school and family routines. Home tuition is available in Sector 24, Deep Vihar and nearby areas of Rohini. Availability depends on your location and preferred time, so please WhatsApp us your area and the class you want, and we will confirm fees and timings.",
 learn:["Guitar tuition at home, chords to full songs","Keyboard tuition at home, notes to both hands","Ukulele tuition at home, fun for young beginners","Singing tuition at home, pitch and confidence","One-to-one attention in every class","Practice guidance parents can follow up on"],
 options:["Teacher visits your home in Rohini","Individual classes for full attention","Times planned around school and work","Studio and online options also available"],
 faqs:[
  ["Which areas in Rohini do you cover for home tuition?","Home tuition is available in Sector 24, Deep Vihar and nearby Rohini areas. WhatsApp us your location to confirm availability."],
  ["Which instruments can be learnt at home?","Guitar, keyboard, ukulele and singing are all available as home tuition."],
  ["Is home tuition good for children?","Yes. Children learn comfortably at home, parents can observe, and there is no travel time."],
  ["What are the home tuition fees?","Fees depend on the class and your location. Please WhatsApp 7982240042 with your area for exact fees."],
  ["What if a class needs to be rescheduled?","Please inform us on WhatsApp in advance and we will plan the class at another suitable time."]],
 related:["guitar-classes-rohini","keyboard-classes-rohini","online-music-classes"]}
};
function pageSchema(slug,p){
  var url=SITE+"/"+slug+"/";
  return {"@context":"https://schema.org","@graph":[
   {"@type":"Service","name":p.name,"serviceType":p.serviceType,"url":url,
    "provider":{"@type":"MusicSchool","name":"Pawan Studio","telephone":"+91-9560662406","url":SITE+"/",
     "address":{"@type":"PostalAddress","streetAddress":"A119, Neelkanth Apartments, Deep Vihar, Sector 24, Rohini","addressLocality":"Delhi","postalCode":"110042","addressCountry":"IN"}},
    "areaServed":{"@type":"Place","name":"Rohini, Delhi"}},
   {"@type":"FAQPage","mainEntity":p.faqs.map(function(f){return {"@type":"Question","name":f[0],"acceptedAnswer":{"@type":"Answer","text":f[1]}};})},
   {"@type":"BreadcrumbList","itemListElement":[
     {"@type":"ListItem","position":1,"name":"Home","item":SITE+"/"},
     {"@type":"ListItem","position":2,"name":p.name,"item":url}]}]};
}
function setMeta(name,content,prop){
  var el=prop?document.querySelector('meta[property="'+name+'"]'):document.querySelector('meta[name="'+name+'"]');
  if(el)el.setAttribute("content",content);
}
function showServicePage(slug){
  var p=PAGES[slug];if(!p)return false;
  window.__psPage=slug;
  document.body.classList.add("page-mode");
  document.title=p.title;
  setMeta("description",p.meta);
  setMeta("og:title",p.title,true);setMeta("og:description",p.meta,true);
  setMeta("og:url",SITE+"/"+slug+"/",true);
  var can=document.querySelector('link[rel="canonical"]');if(can)can.setAttribute("href",SITE+"/"+slug+"/");
  var old=$("pageSchema");if(old)old.remove();
  var sc=document.createElement("script");sc.type="application/ld+json";sc.id="pageSchema";
  sc.textContent=JSON.stringify(pageSchema(slug,p));document.head.appendChild(sc);
  var related=p.related.map(function(r){
    return '<a href="#/'+r+'"><img src="'+esc(PAGES[r].img)+'" alt="'+esc(PAGES[r].alt)+'" loading="lazy" width="1920" height="1200"><span class="rel-body"><b>'+esc(PAGES[r].name)+'</b><span>'+esc(PAGES[r].meta)+'</span></span></a>';}).join("");
  var stripItems=(slug==="karaoke-studio-rohini"||slug==="live-music-performance-delhi")
    ?[["Open 7 Days","Call or WhatsApp to book"],["Sector 24, Rohini","Easy to reach in Delhi"],["Book on WhatsApp","Share your date and details"],["Pawan Studio","Classes, karaoke and live music"]]
    :[["Open 7 Days","Call or WhatsApp for timings"],["Sector 24, Rohini","Studio classes in Delhi"],["Group + Individual","Learn the way you like"],["Studio · Online · Home","Three ways to learn"]];
  var stripIcons=[
   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 5.9M18.5 15.4c1.7.7 2.7 2.2 3.1 4.6"/></svg>',
   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'];
  var strip=stripItems.map(function(it,i){return "<div>"+stripIcons[i]+"<b>"+it[0]+"</b><span>"+it[1]+"</span></div>";}).join("");
  $("servicePage").innerHTML=
  '<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="#top">Home</a> / '+esc(p.name)+'</nav>'+
  '<div class="page-hero"><div class="page-hero-grid"><div>'+
  '<p class="eyebrow2">Pawan Studio, Sector 24 Rohini</p><h1>'+esc(p.h1)+'</h1>'+
  '<p class="page-intro">'+esc(p.intro)+'</p>'+
  '<div class="page-ctas"><a class="btn btn-wa" target="_blank" rel="noopener" href="'+waLink(p.wa)+'">Enquire on WhatsApp →</a>'+
  '<a class="btn btn-outline" href="tel:+919560662406">Call 95606 62406</a></div>'+
  '<div class="page-trust"><span>Open 7 Days</span><span>Beginners Welcome</span><span>Sector 24, Rohini</span></div></div>'+
  '<div class="page-photo-wrap"><img loading="lazy" decoding="async" class="page-photo" src="'+esc(p.img)+'" alt="'+esc(p.alt)+'" width="1920" height="1200">'+
  '<div class="page-photo-card"><span class="hc-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></span>'+
  '<span><b>'+esc(p.name)+'</b><span>Pawan Studio, Sector 24 Rohini · Open 7 days</span></span></div></div>'+
  '</div><div class="page-strip">'+strip+'</div></div></div>'+
  '<section class="block"><div class="wrap"><div class="page-cols">'+
  '<div class="page-box"><h2>What You Will Learn</h2><ul class="ticklist">'+p.learn.map(function(t){return "<li>"+esc(t)+"</li>";}).join("")+'</ul></div>'+
  '<div class="page-box"><h2>Ways to Learn</h2><ul class="ticklist">'+p.options.map(function(t){return "<li>"+esc(t)+"</li>";}).join("")+'</ul>'+
  '<p style="margin-top:16px">Fees depend on the class and mode. For exact fees and timings, please ask on WhatsApp. The studio is open seven days a week, 10 AM–10 PM, for all age groups with no upper age limit. Trial classes are available, backed by 25 years of teaching experience.</p>'+
  '<a class="btn btn-maroon" target="_blank" rel="noopener" href="'+waLink(p.wa)+'">Ask Fees on WhatsApp</a></div>'+
  '</div></div></section>'+
  '<section class="block alt" style="border:0"><div class="wrap"><div class="sec-head"><p class="eyebrow2">Watch Us</p><h2>See Us on Instagram</h2>'+
  '<p>Class, karaoke and performance reels are on <b>@pawandewri.singer</b>.</p></div>'+
  '<p><a class="btn btn-outline" href="https://www.instagram.com/pawandewri.singer" target="_blank" rel="noopener">Watch Reels on Instagram →</a> '+
  '<a class="btn btn-outline" href="https://www.youtube.com/@dewripawan" target="_blank" rel="noopener">YouTube @dewripawan</a></p>'+
  '</div></section>'+
  '<section class="block"><div class="wrap"><div class="sec-head"><p class="eyebrow2">FAQ</p><h2>Questions About '+esc(p.name.replace(" in Rohini","").replace(" in Delhi",""))+'</h2></div>'+
  '<div class="faq">'+p.faqs.map(function(f){return "<details><summary>"+esc(f[0])+'</summary><p class="ans">'+esc(f[1])+"</p></details>";}).join("")+'</div></div></section>'+
  '<section class="block" style="padding-top:0"><div class="wrap"><div class="visit-line">'+
  '<p><b>Visit Pawan Studio</b><br>A119, Neelkanth Apartments, Deep Vihar, Sector 24, Rohini, Delhi 110042<br>Open seven days a week. WhatsApp 79822 40042, Call 95606 62406.</p>'+
  '<a class="btn btn-outline" href="https://www.google.com/maps/dir/?api=1&destination=A119%20Neelkanth%20Apartments%20Deep%20Vihar%20Sector%2024%20Rohini%20Delhi%20110042" target="_blank" rel="noopener">Get Directions</a></div>'+
  '<div class="sec-head" style="margin-top:44px"><h2>Explore More at Pawan Studio</h2></div>'+
  '<div class="related">'+related+'</div>'+
  '<p style="margin-top:26px"><a class="page-link" href="#top">← Back to Home</a></p>'+
  '</div></section>';
  window.scrollTo({top:0,behavior:'instant'});
  return true;
}
function hideServicePage(){
  if(!window.__psPage)return;
  window.__psPage=null;
  document.body.classList.remove("page-mode");
  var old=$("pageSchema");if(old)old.remove();
  var can=document.querySelector('link[rel="canonical"]');if(can)can.setAttribute("href",SITE+"/");
  document.title=DATA.settings.seo_title||document.title;
  setMeta("description",DATA.settings.seo_description||"");
  setMeta("og:title","Pawan Studio | Music Classes in Rohini, Delhi",true);
  setMeta("og:url",SITE+"/",true);
}

/* ---------- Public interactions ---------- */
$("hamb").onclick=function(){
  var nav=$("mobileNav"),open=nav.classList.toggle("open");
  $("hamb").setAttribute("aria-expanded",open);
};
document.querySelectorAll("#mobileNav a").forEach(function(a){
  a.onclick=function(){$("mobileNav").classList.remove("open");$("hamb").setAttribute("aria-expanded","false");};
});
/* Classes dropdown: desktop click toggle (hover/focus handled in CSS) */
(function(){
  var wrap=$("navPages"),btn=$("navPagesBtn");
  if(wrap&&btn){
    btn.onclick=function(e){
      e.stopPropagation();
      var open=wrap.classList.toggle("open");
      btn.setAttribute("aria-expanded",open);
    };
    wrap.querySelectorAll(".nav-pages-menu a").forEach(function(a){
      a.onclick=function(){wrap.classList.remove("open");wrap.classList.add("force-close");btn.setAttribute("aria-expanded","false");if(document.activeElement)document.activeElement.blur();};
    });
    wrap.addEventListener("mouseleave",function(){wrap.classList.remove("force-close");});
    document.addEventListener("click",function(e){
      if(!wrap.contains(e.target)){wrap.classList.remove("open");btn.setAttribute("aria-expanded","false");}
    });
    document.addEventListener("keydown",function(e){
      if(e.key==="Escape"){wrap.classList.remove("open");btn.setAttribute("aria-expanded","false");}
    });
  }
  var mBtn=$("mobilePagesBtn"),mPages=$("mobilePages");
  if(mBtn&&mPages){
    mBtn.onclick=function(){
      var open=mPages.classList.toggle("open");
      mBtn.setAttribute("aria-expanded",open);
    };
  }
  /* Mark the current class inside both Classes menus */
  function markCurrentPage(){
    var hash=location.hash,onPage=hash.indexOf("#/")===0;
    document.querySelectorAll(".nav-pages-menu a,.mobile-pages a").forEach(function(a){
      if(a.getAttribute("href")===hash)a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    });
    if(btn)btn.classList.toggle("active",onPage);
  }
  window.addEventListener("hashchange",markCurrentPage);
  markCurrentPage();
})();
$("enquiryForm").onsubmit=function(e){
  e.preventDefault();
  var name=$("enqName").value.trim(),cls=$("enqClass").value,mode=$("enqMode").value,msg=$("enqMsg").value.trim();
  var text="Hi Pawan Studio, I would like to know more about your classes.\nName: "+name+"\nClass: "+cls+"\nMode: "+mode+(msg?"\nMessage: "+msg:"");
  if(sb&&dbState==="ready"){sb.from("enquiries").insert({name:name,class_name:cls,mode:mode,message:msg}).then(function(){});}
  window.open(waLink(text),"_blank");
};

/* ---------- Boot ---------- */
renderPublic();
if(initSupabase(SUPABASE_CONFIG.url,SUPABASE_CONFIG.anonKey)){if(sb&&sb.auth&&sb.auth.onAuthStateChange){sb.auth.onAuthStateChange(function(event,session){if(event==="PASSWORD_RECOVERY"||(recoveryMode&&event==="SIGNED_IN")){recoveryMode=true;recoveryError="";if(session)sbUser=session.user;route();}});}
  sb.auth.getSession().then(function(r){
    if(r.data&&r.data.session)sbUser=r.data.session.user;
    return loadFromSupabase();
  }).then(function(){
    setBadge();
    if(document.body.classList.contains("admin-mode"))renderAdmin();
  });
}
route();
