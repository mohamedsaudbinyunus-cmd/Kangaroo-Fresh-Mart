/* KFM Chat v2 - customer <-> shop chat.
   Same file runs on index.html (customer widget) and admin.html (Inbox tab).
   Cloud: Firebase RTDB REST (chatMeta, chatMsgs, chatSeen, chatTyping). Local mode: same-browser localStorage.
   Seen ticks, typing and order cards need the latest database.rules.json; without it chat still works. */
(function(){
"use strict";
var C=window.KFM_CONFIG||{},DB=(C.firebaseUrl||"").replace(/\/$/,""),cloud=!!DB,LS=window.localStorage;
var ADMIN=!!document.getElementById("tabs");
var $=function(i){return document.getElementById(i)};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
function jget(k,d){try{var v=JSON.parse(LS.getItem(k));return v==null?d:v}catch(e){return d}}
function jset(k,v){try{LS.setItem(k,JSON.stringify(v))}catch(e){}}
function sget(k){try{return sessionStorage.getItem(k)||""}catch(e){return ""}}
function rid(n){var a=new Uint8Array(n),s="";(window.crypto||window.msCrypto).getRandomValues(a);for(var i=0;i<n;i++)s+="abcdefghijklmnopqrstuvwxyz0123456789"[a[i]%36];return s}
function bn(){try{return window.KFMUI&&KFMUI.lang==="bn"}catch(e){return false}}
function L(en,b){return bn()&&b?b:en}
function ago(t){var d=(Date.now()-t)/1000;if(!t)return "";if(d<60)return L("now","এখন");if(d<3600)return Math.floor(d/60)+"m";if(d<86400)return Math.floor(d/3600)+"h";return new Date(t).toLocaleDateString(undefined,{day:"numeric",month:"short"})}
function hm(t){return new Date(t).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}
function dayLabel(t){var d=new Date(t),n=new Date(),y=new Date(Date.now()-864e5);if(d.toDateString()===n.toDateString())return L("Today","আজ");if(d.toDateString()===y.toDateString())return L("Yesterday","গতকাল");return d.toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"})}
function money(n){try{return(window.CONFIG&&CONFIG.currency||"৳")+Math.round(n).toLocaleString("en-US")}catch(e){return "৳"+n}}
function linkify(t){return esc(t).replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>')}

/* ---------- icons ---------- */
function svg(p,s){return '<svg viewBox="0 0 24 24" width="'+(s||20)+'" height="'+(s||20)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
var IC={send:svg('<path d="M22 2 11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>'),
 chat:svg('<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.6-.8L3 21l1.9-5.1A8.4 8.4 0 1 1 21 11.5z"/>',26),
 x:svg('<path d="M18 6 6 18M6 6l12 12"/>',18),plus:svg('<path d="M12 5v14M5 12h14"/>'),
 pkg:svg('<path d="M21 8 12 3 3 8v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/>'),
 rcpt:svg('<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6"/>'),
 smile:svg('<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>'),
 trash:svg('<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',17),back:svg('<path d="M15 18l-6-6 6-6"/>',18),
 phone:svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',18),
 tick:svg('<path d="M5 13l4 4L19 7"/>',13),tick2:svg('<path d="M2 13l4 4L16 7M10 15l2 2L22 7"/>',15),
 warn:svg('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',15)};

/* ---------- data layer (Firebase REST or local) ---------- */
function tok(){return sget("kfm_tok")}
function url(p,auth){return DB+"/"+p+".json"+(auth&&tok()?"?auth="+encodeURIComponent(tok()):"")}
function walk(root,p,make){var parts=p.split("/").filter(Boolean),o=root;for(var i=0;i<parts.length;i++){if(o[parts[i]]==null||typeof o[parts[i]]!=="object"){if(!make)return undefined;o[parts[i]]={}}o=o[parts[i]]}return o}
var db={
 async get(p,auth){
  if(!cloud){var r=jget("kfmc_db",{}),o=walk(r,p,false);return o===undefined?null:o}
  var x=await fetch(url(p,auth),{cache:"no-store"});
  if(x.status===401&&auth&&window.KFM&&KFM.refresh){try{await KFM.refresh();x=await fetch(url(p,auth),{cache:"no-store"})}catch(e){}}
  if(!x.ok){var e=new Error(x.status===401||x.status===403?"PERMISSION":"HTTP "+x.status);e.status=x.status;throw e}return x.json()},
 async send(m,p,body,auth){
  if(!cloud){var r=jget("kfmc_db",{}),parts=p.split("/").filter(Boolean),last=parts.pop(),par=walk(r,parts.join("/"),true);
   if(m==="DELETE")delete par[last];else if(m==="POST"){var k="m"+Date.now().toString(36)+rid(4);par[last]=par[last]||{};par[last][k]=body}else if(m==="PATCH"){par[last]=Object.assign(par[last]||{},body)}else par[last]=body;jset("kfmc_db",r);return {}}
  var o={method:m,cache:"no-store",headers:{"Content-Type":"application/json"}};if(body!==undefined)o.body=JSON.stringify(body);
  var x=await fetch(url(p,auth),o);
  if(x.status===401&&auth&&window.KFM&&KFM.refresh){try{await KFM.refresh();x=await fetch(url(p,auth),o)}catch(e){}}
  if(!x.ok){var e=new Error(x.status===401||x.status===403?"PERMISSION":"HTTP "+x.status);e.status=x.status;throw e}return x.json()}};
function toArr(o){return Object.keys(o||{}).map(function(k){var m=o[k];m.id=k;return m}).sort(function(a,b){return(a.ts||0)-(b.ts||0)})}
function summary(m){return(m.t==="p"?L("Product: ","পণ্য: ")+(m.pn||"")+(m.text?" - "+m.text:""):m.t==="o"?L("Order ","অর্ডার ")+(m.on||"")+(m.text?" - "+m.text:""):m.text||"").slice(0,120)}
function clean(m){var o={from:m.from,t:m.t==="p"||m.t==="o"?m.t:"m",ts:Date.now(),text:String(m.text||"").slice(0,1000)};
 if(o.t==="p"){o.pid=String(m.pid||"").slice(0,60);o.pn=String(m.pn||"").slice(0,120);o.pp=+m.pp||0;o.pu=String(m.pu||"").slice(0,24)}
 if(o.t==="o"){o.on=String(m.on||"").slice(0,40);o.ot=+m.ot||0}return o}
function plain(m){var x=Object.assign({},m);x.t="m";x.text=(m.t==="o"?L("Order ","অর্ডার ")+m.on+" ("+money(m.ot)+")":L("Product: ","পণ্য: ")+m.pn+" ("+money(m.pp)+")")+(m.text?"\n"+m.text:"");return clean(x)}

/* ---------- catalogue helpers (shop or admin) ---------- */
function catalog(){try{if(window.KFMShop)return KFMShop.products()}catch(e){}try{if(typeof PRODUCTS!=="undefined"&&PRODUCTS.length)return PRODUCTS}catch(e){}try{return KFM_PRODUCTS}catch(e){return[]}}
function pname(p){try{if(window.KFMShop)return KFMShop.name(p)}catch(e){}return p.en||p.id}
function pprice(p){try{if(window.KFMShop){var v=KFMShop.price(p.id);if(v!=null)return v}}catch(e){}try{if(typeof PM!=="undefined"){var x=PM[p.sizes?p.id+"|m":p.id];if(x&&x.p!=null)return x.p}}catch(e){}return p.p}
var UN={kg:["per kg","প্রতি কেজি"],dozen:["per dozen","প্রতি ডজন"],l:["per litre","প্রতি লিটার"],bunch:["per bunch","প্রতি আঁটি"],pack:["per pack","প্রতি প্যাক"],pc:["each","প্রতিটি"],g500:["per 500 g","প্রতি ৫০০ গ্রাম"]};
function punit(p){var u=UN[p.u];return u?u[bn()?1:0]:(p.u||"")}
function hue(c){var H={veg:135,fruit:28,meat:350,dairy:200,pantry:42,snacks:18,spices:8,bakery:34,frozen:195,household:215,personal:285,baby:330};return H[c]==null?150:H[c]}
function thumb(pid){var p=catalog().filter(function(x){return x.id===pid})[0];return '<span class="kc-pi" style="background:hsl('+hue(p&&p.cat)+' 70% 88%)">'+(p&&p.e?p.e:IC.pkg)+'</span>'}

/* ---------- shared CSS ---------- */
var css=`
.kc,.kc *{box-sizing:border-box}
.kc{--a:var(--leaf,#12713f);--d:var(--deep,#0a2a1f);--m:var(--mango,#ffb81c);--bg:var(--paper,#f6faf3);--cd:var(--card,#fff);--ik:var(--ink,#10201a);--ln:var(--line,#d5e2d3);--ti:var(--tint,#e9f2e6);font-family:var(--f-b,"Hind Siliguri",system-ui,sans-serif)}
.kc button{font:inherit}
.kc-l{position:fixed;right:18px;bottom:20px;z-index:90;display:flex;align-items:center;gap:10px;height:58px;padding:0 22px 0 18px;border-radius:999px;border:0;background:var(--m);color:#2b1c00;font-weight:800;cursor:pointer;box-shadow:0 14px 30px -10px rgba(0,0,0,.45);transition:transform .2s cubic-bezier(.3,1.6,.5,1)}
.kc-l:hover{transform:scale(1.05) rotate(-1deg)}
.kc-l::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:0 0 0 0 rgba(255,184,28,.7);animation:kcp 2.8s infinite}
@keyframes kcp{70%,100%{box-shadow:0 0 0 18px rgba(255,184,28,0)}}
.kc-bd{position:absolute;top:-4px;right:-2px;min-width:22px;height:22px;border-radius:11px;background:#e5432b;color:#fff;font:800 12px/22px sans-serif;text-align:center;padding:0 6px;border:2px solid var(--bg)}
.kc-pre{position:fixed;right:18px;bottom:90px;z-index:89;max-width:260px;background:var(--cd);color:var(--ik);border:1px solid var(--ln);border-radius:18px 18px 4px 18px;padding:12px 16px;box-shadow:0 18px 36px -12px rgba(0,0,0,.4);font-size:14.5px;cursor:pointer;animation:kcin .3s ease-out}
.kc-pre b{display:block;font-size:12.5px;color:var(--a);margin-bottom:2px}
.kc-p{position:fixed;right:18px;bottom:18px;z-index:95;width:min(410px,calc(100vw - 24px));height:min(660px,calc(100dvh - 36px));background:var(--bg);color:var(--ik);border:1px solid var(--ln);border-radius:26px;box-shadow:0 40px 80px -20px rgba(0,0,0,.55);display:none;flex-direction:column;overflow:hidden}
.kc-p.on{display:flex;animation:kcin .28s cubic-bezier(.2,.9,.2,1)}
@keyframes kcin{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}
.kc-h{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;background:linear-gradient(135deg,var(--d),#134d37);color:#fff;position:relative}
.kc-av{position:relative;width:44px;height:44px;border-radius:14px;background:var(--m);color:#2b1c00;display:grid;place-items:center;font:800 15px sans-serif;flex:none;overflow:hidden}
.kc-av img{width:100%;height:100%;object-fit:cover}
.kc-av i{position:absolute;right:-2px;bottom:-2px;width:13px;height:13px;border-radius:50%;background:#6dff9e;border:2px solid var(--d)}
.kc-av i.off{background:#ff9d8f}
.kc-h b{display:block;font-size:16px;line-height:1.2}
.kc-h small{display:block;opacity:.85;font-size:12.5px;min-height:1.2em}
.kc-hb{margin-left:auto;display:flex;gap:6px}
.kc-hb a,.kc-hb button{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.14);border:0;color:#fff;display:grid;place-items:center;cursor:pointer;text-decoration:none}
.kc-hb a:hover,.kc-hb button:hover{background:rgba(255,255,255,.28)}
.kc-m{flex:1;overflow-y:auto;padding:14px 12px 8px;display:flex;flex-direction:column;gap:3px;background:
 radial-gradient(circle at 20% 10%,color-mix(in srgb,var(--m) 10%,transparent),transparent 40%),var(--bg);scroll-behavior:smooth}
.kc-day{align-self:center;margin:10px 0 6px;font-size:12px;font-weight:700;color:var(--ik);opacity:.65;background:var(--ti);padding:3px 12px;border-radius:99px}
.kc-r{max-width:84%;display:flex;flex-direction:column;gap:2px;margin-top:6px}
.kc-r.g{margin-top:1px}
.kc-r.me{align-self:flex-end;align-items:flex-end}.kc-r.ot{align-self:flex-start}
.kc-bu{padding:9px 14px;border-radius:20px;font-size:15px;line-height:1.4;white-space:pre-wrap;word-break:break-word}
.kc-bu a{color:inherit;text-decoration:underline}
.me .kc-bu{background:var(--a);color:#fff;border-bottom-right-radius:6px}
.me.g .kc-bu{border-top-right-radius:6px}
.ot .kc-bu{background:var(--cd);border:1px solid var(--ln);border-bottom-left-radius:6px}
.ot.g .kc-bu{border-top-left-radius:6px}
.kc-t{font-size:11px;opacity:.65;padding:0 6px;display:flex;align-items:center;gap:3px}
.kc-t.seen{color:var(--a);opacity:1}
.kc-t.fail{color:#e5432b;opacity:1;cursor:pointer;font-weight:700}
.kc-r.pend{opacity:.6}
.kc-pc{display:flex;gap:10px;align-items:center;padding:9px;border-radius:18px;background:var(--cd);border:1px solid var(--ln);color:var(--ik);min-width:230px;text-align:left}
.me .kc-pc{border-color:color-mix(in srgb,var(--a) 50%,transparent)}
.kc-pi{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;flex:none;font-size:26px}
.kc-pc b{display:block;font-size:14.5px;line-height:1.25}.kc-pc small{opacity:.7;font-size:13px}
.kc-pc button,.kc-pc a{margin-left:auto;border:1.5px solid var(--ln);background:transparent;color:inherit;border-radius:999px;padding:6px 12px;font:700 12.5px sans-serif;cursor:pointer;text-decoration:none}
.kc-pc.ord .kc-pi{background:var(--ti);color:var(--a)}
.kc-w{background:var(--cd);border:1px solid var(--ln);border-radius:18px 18px 18px 6px;padding:14px 16px;font-size:14.5px;line-height:1.45;align-self:flex-start;max-width:92%}
.kc-w b{font-family:var(--f-d,inherit)}
.kc-tp{display:inline-flex;gap:4px;align-items:center;padding:12px 14px;background:var(--cd);border:1px solid var(--ln);border-radius:18px 18px 18px 6px;align-self:flex-start;margin-top:6px}
.kc-tp i{width:7px;height:7px;border-radius:50%;background:var(--a);opacity:.4;animation:kct 1.1s infinite}.kc-tp i:nth-child(2){animation-delay:.18s}.kc-tp i:nth-child(3){animation-delay:.36s}
@keyframes kct{40%{transform:translateY(-4px);opacity:1}}
.kc-tops{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}
.kc-tops button{border:1.5px solid var(--a);color:var(--a);background:transparent;border-radius:999px;padding:6px 13px;font-weight:700;font-size:13.5px;cursor:pointer;transition:all .15s}
.kc-tops button:hover{background:var(--a);color:#fff}
.kc-name{display:grid;gap:8px;margin-top:10px}
.kc-name input,.kc-sr,.kc-f textarea{font:inherit;font-size:15px;border:1.5px solid var(--ln);border-radius:14px;padding:10px 13px;background:var(--bg);color:var(--ik);outline:0;min-width:0;width:100%}
.kc-name input:focus,.kc-sr:focus,.kc-f textarea:focus{border-color:var(--a)}
.kc-btn{border:0;background:var(--a);color:#fff;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer}
.kc-f{border-top:1px solid var(--ln);padding:10px;background:var(--cd);position:relative}
.kc-row{display:flex;gap:6px;align-items:flex-end}
.kc-f textarea{flex:1;resize:none;max-height:110px;height:44px;border-radius:22px;padding:11px 16px}
.kc-ib{width:44px;height:44px;border-radius:50%;border:0;background:var(--ti);color:var(--ik);display:grid;place-items:center;cursor:pointer;flex:none;transition:transform .15s}
.kc-ib:hover{transform:scale(1.08)}
.kc-ib.pr{background:var(--a);color:#fff}.kc-ib:disabled{opacity:.45;pointer-events:none}
.kc-at{display:flex;align-items:center;gap:6px;margin-bottom:8px}.kc-at .kc-pc{flex:1;min-width:0}
.kc-at>button{border:0;background:transparent;color:inherit;cursor:pointer;opacity:.6}
.kc-pop{position:absolute;left:10px;right:10px;bottom:64px;background:var(--cd);border:1px solid var(--ln);border-radius:18px;box-shadow:0 20px 40px -12px rgba(0,0,0,.45);padding:8px;display:none;z-index:4}
.kc-pop.on{display:block;animation:kcin .18s}
.kc-pop.menu button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;background:transparent;color:inherit;padding:11px 12px;border-radius:12px;font-weight:700;cursor:pointer}
.kc-pop.menu button:hover{background:var(--ti)}
.kc-pop.emo{display:none;grid-template-columns:repeat(8,1fr);gap:2px;max-height:170px;overflow:auto}.kc-pop.emo.on{display:grid}
.kc-pop.emo button{border:0;background:transparent;font-size:22px;padding:5px 0;border-radius:8px;cursor:pointer}.kc-pop.emo button:hover{background:var(--ti)}
.kc-pk{position:absolute;inset:0;background:var(--cd);display:none;flex-direction:column;z-index:6}.kc-pk.on{display:flex;animation:kcin .2s}
.kc-pkh{display:flex;align-items:center;gap:10px;padding:14px 14px 6px}.kc-pkh b{flex:1;font-size:17px}
.kc-pkh button{border:0;background:var(--ti);width:34px;height:34px;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:inherit}
.kc-pk .kc-sr{margin:6px 14px 6px;width:auto}
.kc-pl{overflow-y:auto;padding:6px 14px 16px;display:flex;flex-direction:column;gap:7px}
.kc-pl .kc-pc{cursor:pointer;width:100%}.kc-pl .kc-pc:hover{border-color:var(--a)}
.kc-emp{opacity:.65;text-align:center;padding:24px 8px}
@media(max-width:560px){.kc-p{right:0;left:0;bottom:0;width:auto;height:100dvh;border-radius:0;border:0}.kc-l{right:14px;bottom:84px;height:54px;padding:0 16px}.kc-l span.tx{display:none}.kc-pre{bottom:150px;right:14px}}
@media(prefers-reduced-motion:reduce){.kc-l::after,.kc-p.on,.kc-tp i{animation:none}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* ---------- soft chime ---------- */
var actx=null;
function chime(){try{if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();var t=actx.currentTime;[660,880].forEach(function(f,i){var o=actx.createOscillator(),g=actx.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(0,t+i*.12);g.gain.linearRampToValueAtTime(.12,t+i*.12+.02);g.gain.exponentialRampToValueAtTime(.001,t+i*.12+.3);o.connect(g);g.connect(actx.destination);o.start(t+i*.12);o.stop(t+i*.12+.32)})}catch(e){}}
document.addEventListener("pointerdown",function(){try{if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}},{once:true});
var baseTitle=document.title,flashT;
function flash(n){clearInterval(flashT);if(!n){document.title=baseTitle;return}var on=false;flashT=setInterval(function(){on=!on;document.title=on?"("+n+") "+L("New message","নতুন বার্তা"):baseTitle},1200)}

/* ---------- shared pieces ---------- */
var EMO="😀 😃 😄 😁 😊 🙂 😉 😍 🥰 😘 😋 😎 🤗 🤔 😅 😂 🙏 👍 👌 👏 🙌 💪 ❤️ 💚 🔥 ⭐ 🎉 ✅ 🛒 🥭 🍅 🥛 🥚 🐟 🍎 🍌 🥕 🍞 📦 🛵 💳 🕐 📍 ☎️ 😢 😮 🙈".split(" ");
function prodCard(m,view){return '<div class="kc-pc">'+thumb(m.pid)+'<span style="min-width:0"><b>'+esc(m.pn)+'</b><small>'+esc(money(m.pp))+' '+esc(m.pu)+'</small></span>'+(view?'<button type="button" data-kview="'+esc(m.pid)+'">'+L("View","দেখুন")+'</button>':"")+'</div>'}
function ordCard(m,view){return '<div class="kc-pc ord"><span class="kc-pi">'+IC.rcpt+'</span><span style="min-width:0"><b>'+L("Order ","অর্ডার ")+esc(m.on)+'</b><small>'+esc(money(m.ot))+'</small></span>'+(view?'<button type="button" data-kord="'+esc(m.on)+'">'+L("Track","ট্র্যাক")+'</button>':"")+'</div>'}
function bubble(m,mine,view,o){o=o||{};
 var h='<div class="kc-r '+(mine?"me":"ot")+(o.group?" g":"")+(m.pending?" pend":"")+'">';
 if(m.t==="p")h+=prodCard(m,view);else if(m.t==="o")h+=ordCard(m,view);
 if(m.text)h+='<div class="kc-bu">'+linkify(m.text)+'</div>';
 if(!o.group||o.last){var tk="";if(mine&&o.ticks!==false){tk=m.failed?'<span class="kc-t fail" data-retry="'+esc(m.lid)+'">'+IC.warn+L("Not sent. Tap to retry","পাঠানো যায়নি। আবার চেষ্টা")+'</span>':m.pending?'<span class="kc-t">…</span>':null}
  h+=tk?tk:'<span class="kc-t'+(mine&&m.seen?" seen":"")+'">'+hm(m.ts)+(mine&&o.ticks!==false?(m.seen?IC.tick2:IC.tick):"")+'</span>'}
 return h+'</div>'}
function renderThread(msgs,mine,view,seenTs,ticks){var h="",day="";
 msgs.forEach(function(m,i){var d=new Date(m.ts).toDateString();if(d!==day){day=d;h+='<div class="kc-day">'+esc(dayLabel(m.ts))+'</div>'}
  var p=msgs[i-1],n=msgs[i+1],same=function(a,b){return a&&b&&a.from===b.from&&new Date(a.ts).toDateString()===new Date(b.ts).toDateString()&&Math.abs(b.ts-a.ts)<12e4&&a.t==="m"&&b.t==="m"};
  var mm=Object.assign({},m);if(mine(m)&&seenTs&&m.ts<=seenTs)mm.seen=true;
  h+=bubble(mm,mine(m),view,{group:same(p,m),last:!same(m,n),ticks:ticks})});return h}
function grow(t){t.style.height="44px";t.style.height=Math.min(110,t.scrollHeight)+"px"}
function pickerHTML(title,ph){return '<div class="kc-pkh"><b>'+title+'</b><button type="button" data-kpx aria-label="Close">'+IC.x+'</button></div><input class="kc-sr" data-kpq placeholder="'+esc(ph)+'" autocomplete="off"><div class="kc-pl" data-kpl></div>'}
function fillProducts(box,q,onPick){q=(q||"").toLowerCase().trim();
 var a=catalog().filter(function(p){return !q||((p.en||"")+" "+(p.bn||"")+" "+(p.g||"")+" "+p.id).toLowerCase().indexOf(q)>-1}).slice(0,40);
 var l=box.querySelector("[data-kpl]");l.innerHTML=a.length?a.map(function(p){return '<div class="kc-pc" data-pid="'+esc(p.id)+'" role="button" tabindex="0">'+thumb(p.id)+'<span style="min-width:0"><b>'+esc(pname(p))+'</b><small>'+esc(money(pprice(p)))+' '+esc(punit(p))+'</small></span></div>'}).join(""):'<div class="kc-emp">'+L("Nothing found","কিছু পাওয়া যায়নি")+'</div>';
 l.onclick=function(e){var c=e.target.closest("[data-pid]");if(!c)return;var p=catalog().filter(function(x){return x.id===c.dataset.pid})[0];if(p)onPick({t:"p",pid:p.id,pn:pname(p),pp:pprice(p),pu:punit(p)})}}
function fillOrders(box,onPick){var o=[];try{o=window.KFMShop?KFMShop.orders():[]}catch(e){}
 var l=box.querySelector("[data-kpl]");l.innerHTML=o.length?o.map(function(x){return '<div class="kc-pc ord" data-on="'+esc(x.no)+'" data-ot="'+(+x.total||0)+'" role="button" tabindex="0"><span class="kc-pi">'+IC.rcpt+'</span><span><b>'+esc(x.no)+'</b><small>'+esc(money(x.total))+' · '+new Date(x.time).toLocaleDateString()+'</small></span></div>'}).join(""):'<div class="kc-emp">'+L("No orders on this device yet.","এই ডিভাইসে এখনও কোনো অর্ডার নেই।")+'</div>';
 l.onclick=function(e){var c=e.target.closest("[data-on]");if(c)onPick({t:"o",on:c.dataset.on,ot:+c.dataset.ot})}}

/* =================== CUSTOMER =================== */
function customer(){
 var cid=LS.getItem("kfmc_id");if(!cid||!/^[a-z0-9]{16,40}$/.test(cid)){cid=rid(24);try{LS.setItem("kfmc_id",cid)}catch(e){}}
 var name=LS.getItem("kfmc_name")||"",phone=LS.getItem("kfmc_phone")||"",att=null,msgs=[],local=[],open=false,sending=false,seenAdmin=0,adminTyping=false,lastTyping=0,menuOn=false,emoOn=false;
 var seen=+(LS.getItem("kfmc_seen")||0),preShown=0;
 var root=document.createElement("div");root.className="kc";
 var CFG=window.CONFIG||{};
 root.innerHTML='<button type="button" class="kc-l" id="kcL" aria-label="'+L("Chat with us","আমাদের সাথে চ্যাট করুন")+'">'+IC.chat+'<span class="tx">'+L("Chat","চ্যাট")+'</span><span class="kc-bd" id="kcB" hidden></span></button>'
 +'<div class="kc-p" id="kcP" role="dialog" aria-label="Chat"><div class="kc-h"><span class="kc-av"><img src="icon-192.png" alt=""><i id="kcDot"></i></span><span><b>Kangaroo Fresh Mart</b><small id="kcSub"></small></span><span class="kc-hb"><a id="kcCall" href="#" aria-label="Call">'+IC.phone+'</a><button type="button" id="kcX" aria-label="Close chat">'+IC.x+'</button></span></div>'
 +'<div class="kc-m" id="kcM" aria-live="polite"></div>'
 +'<div class="kc-f"><div id="kcAt"></div><div class="kc-pop menu" id="kcMenu"><button type="button" data-act="p">'+IC.pkg+'<span>'+L("Ask about a product","পণ্য সম্পর্কে জিজ্ঞেস করুন")+'</span></button><button type="button" data-act="o">'+IC.rcpt+'<span>'+L("Share an order","অর্ডার শেয়ার করুন")+'</span></button></div><div class="kc-pop emo" id="kcEmo"></div>'
 +'<div class="kc-row"><button type="button" class="kc-ib" id="kcPlus" aria-label="'+L("Attach","সংযুক্ত করুন")+'">'+IC.plus+'</button><textarea id="kcT" rows="1" maxlength="1000" placeholder="'+L("Write a message","বার্তা লিখুন")+'" aria-label="'+L("Message","বার্তা")+'"></textarea><button type="button" class="kc-ib" id="kcEm" aria-label="Emoji">'+IC.smile+'</button><button type="button" class="kc-ib pr" id="kcS" aria-label="'+L("Send","পাঠান")+'">'+IC.send+'</button></div></div>'
 +'<div class="kc-pk" id="kcPk"></div></div>';
 document.body.appendChild(root);
 var P=$("kcP"),M=$("kcM"),T=$("kcT"),Lb=$("kcL"),Bd=$("kcB"),Pk=$("kcPk"),first=true;
 $("kcEmo").innerHTML=EMO.map(function(e){return '<button type="button">'+e+'</button>'}).join("");
 try{T.value=LS.getItem("kfmc_draft")||""}catch(e){}
 function sub(){var op=window.KFMUI?KFMUI.isOpen():true;$("kcDot").className=op?"":"off";
  $("kcSub").textContent=adminTyping?L("typing…","লিখছে…"):(op?L("Open now · we usually reply in minutes","এখন খোলা · সাধারণত কয়েক মিনিটে উত্তর দিই"):L("Closed now · we reply when we open","এখন বন্ধ · খুলে উত্তর দেব"));
  var ph=(CFG.whatsapp||"");$("kcCall").href="tel:+"+ph}
 function topics(){return '<div class="kc-tops"><button type="button" data-top="stock">'+L("Is it in stock?","স্টকে আছে?")+'</button><button type="button" data-top="deliv">'+L("Delivery time","ডেলিভারির সময়")+'</button><button type="button" data-top="offer">'+L("Offers and codes","অফার ও কোড")+'</button><button type="button" data-top="order">'+L("Where is my order?","আমার অর্ডার কোথায়?")+'</button></div>'}
 function welcome(){var h='<div class="kc-w"><b>'+L("Hi! Welcome to Kangaroo Fresh Mart.","হ্যালো! কাঙ্গারু ফ্রেশ মার্টে স্বাগতম।")+'</b><br>'+L("Ask about any product, price, stock or delivery. We reply here.","যেকোনো পণ্য, দাম, স্টক বা ডেলিভারি নিয়ে জিজ্ঞেস করুন। আমরা এখানেই উত্তর দেব।");
  if(!name)h+='<div class="kc-name"><input id="kcN" maxlength="60" placeholder="'+L("Your name","আপনার নাম")+'" autocomplete="name"><input id="kcPh" maxlength="20" inputmode="tel" placeholder="'+L("Phone (optional, for call-backs)","ফোন (ঐচ্ছিক)")+'" autocomplete="tel" value="'+esc(phone)+'"><button type="button" class="kc-btn" id="kcGo">'+L("Start chat","চ্যাট শুরু করুন")+'</button></div>';
  else h+=topics();return h+'</div>'}
 function all(){var ids={};var a=msgs.slice();local.forEach(function(l){a.push(l)});return a.sort(function(x,y){return x.ts-y.ts})}
 function paint(keep){var wasEnd=M.scrollHeight-M.scrollTop-M.clientHeight<90;
  M.innerHTML=welcome()+renderThread(all(),function(m){return m.from==="c"},true,seenAdmin)+(adminTyping?'<div class="kc-tp" aria-label="typing"><i></i><i></i><i></i></div>':"");
  if(wasEnd||first){M.scrollTop=M.scrollHeight;first=false}
  $("kcAt").innerHTML=att?'<div class="kc-at">'+(att.t==="o"?ordCard(att):prodCard(att,false))+'<button type="button" id="kcAx" aria-label="'+L("Remove","সরান")+'">'+IC.x+'</button></div>':"";
  var ax=$("kcAx");if(ax)ax.onclick=function(){att=null;paint()};sub()}
 function unread(){return msgs.filter(function(m){return m.from==="a"&&m.ts>seen}).length}
 function badge(){var n=open?0:unread();Bd.hidden=!n;Bd.textContent=n>9?"9+":n;flash(document.hidden?unread():0)}
 function markRead(){var last=msgs.length?msgs[msgs.length-1].ts:0;seen=Math.max(seen,last,Date.now());LS.setItem("kfmc_seen",String(seen));badge()}
 async function load(){
  try{var o=await db.get("chatMsgs/"+cid,false),a=toArr(o),prev=msgs.length,lastId=(msgs[msgs.length-1]||{}).id;
   var changed=a.length!==msgs.length||(a.length&&a[a.length-1].id!==lastId);
   if(changed){var newA=a.filter(function(m){return m.from==="a"&&m.ts>seen});msgs=a;local=local.filter(function(l){return !a.some(function(m){return m.ts>=l.ts-1&&m.from==="c"&&m.text===l.text&&m.t===l.t&&(m.pid||m.on||"")===(l.pid||l.on||"")})});
    if(prev&&newA.length&&!open){chime();preview(newA[newA.length-1])}else if(prev&&newA.length&&document.hidden)chime();
    paint()}
   if(open){markRead()}badge()}catch(e){}
  {try{var s=await db.get("chatSeen/"+cid,false);if(typeof s==="number"&&s!==seenAdmin){seenAdmin=s;paint()}}catch(e){}
   if(open){try{var t=await db.get("chatTyping/"+cid+"/a",false),on=typeof t==="number"&&Date.now()-t<6000;if(on!==adminTyping){adminTyping=on;paint()}}catch(e){}}}}
 function preview(m){if(Date.now()-preShown<4000)return;preShown=Date.now();var old=document.querySelector(".kc-pre");if(old)old.remove();var d=document.createElement("div");d.className="kc-pre";d.innerHTML='<b>Kangaroo Fresh Mart</b>'+esc(summary(m).slice(0,90));d.onclick=function(){d.remove();openP()};root.appendChild(d);setTimeout(function(){d.remove()},8000)}
 function openP(pre){open=true;P.classList.add("on");Lb.style.display="none";var pv=document.querySelector(".kc-pre");if(pv)pv.remove();if(pre&&(pre.pid||pre.on)){att=pre.pid?Object.assign({t:"p"},pre):pre}first=true;paint();load();markRead();setTimeout(function(){(name?T:$("kcN")||T).focus()},80)}
 function closeP(){open=false;P.classList.remove("on");Lb.style.display="";Pk.classList.remove("on");pop(0);badge()}
 function pop(w){menuOn=w==="m";emoOn=w==="e";$("kcMenu").classList.toggle("on",menuOn);$("kcEmo").classList.toggle("on",emoOn)}
 Lb.onclick=function(){openP()};$("kcX").onclick=closeP;
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&open){if(Pk.classList.contains("on"))Pk.classList.remove("on");else closeP()}});
 T.addEventListener("input",function(){grow(T);try{LS.setItem("kfmc_draft",T.value)}catch(e){}
  if(cloud&&name&&Date.now()-lastTyping>3000){lastTyping=Date.now();db.send("PUT","chatTyping/"+cid+"/c",Date.now(),false).catch(function(){})}});
 T.addEventListener("keydown",function(e){if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}});
 $("kcS").onclick=function(){send()};
 $("kcPlus").onclick=function(){pop(menuOn?0:"m")};$("kcEm").onclick=function(){pop(emoOn?0:"e")};
 $("kcEmo").onclick=function(e){var b=e.target.closest("button");if(!b)return;var s=T.selectionStart||T.value.length;T.value=T.value.slice(0,s)+b.textContent+T.value.slice(s);grow(T);T.focus();T.selectionStart=T.selectionEnd=s+b.textContent.length};
 $("kcMenu").onclick=function(e){var b=e.target.closest("[data-act]");if(!b)return;pop(0);showPicker(b.dataset.act)};
 function showPicker(kind){
  Pk.innerHTML=pickerHTML(kind==="p"?L("Choose a product","পণ্য বেছে নিন"):L("Choose an order","অর্ডার বেছে নিন"),L("Search products","পণ্য খুঁজুন"));Pk.classList.add("on");
  var pick=function(x){att=x;Pk.classList.remove("on");paint();T.focus()},q=Pk.querySelector("[data-kpq]");
  Pk.querySelector("[data-kpx]").onclick=function(){Pk.classList.remove("on")};
  if(kind==="p"){fillProducts(Pk,"",pick);q.oninput=function(){fillProducts(Pk,this.value,pick)};setTimeout(function(){q.focus()},60)}else{q.style.display="none";fillOrders(Pk,pick)}}
 M.addEventListener("click",function(e){
  var top=e.target.closest("[data-top]");if(top){var k=top.dataset.top;
   if(k==="stock"){showPicker("p");return}if(k==="order"){showPicker("o");return}
   T.value=k==="deliv"?L("What time can you deliver today?","আজ কখন ডেলিভারি দিতে পারবেন?"):L("Are there any offers or coupon codes right now?","এখন কি কোনো অফার বা কুপন কোড আছে?");grow(T);send();return}
  var go=e.target.closest("#kcGo");if(go){var n=$("kcN").value.trim();if(!n){$("kcN").focus();$("kcN").style.borderColor="#e5432b";return}name=n.slice(0,60);var p=$("kcPh").value.trim();if(p){phone=p.slice(0,20);LS.setItem("kfmc_phone",phone)}LS.setItem("kfmc_name",name);paint();T.focus();return}
  var rt=e.target.closest("[data-retry]");if(rt){var l=local.filter(function(x){return x.lid===rt.dataset.retry})[0];if(l){local=local.filter(function(x){return x!==l});deliver(l)}return}
  var v=e.target.closest("[data-kview]");if(v){try{if(window.KFMShop){if(innerWidth<560)closeP();KFMShop.openProduct(v.dataset.kview)}}catch(x){}return}
  var od=e.target.closest("[data-kord]");if(od){try{closeP();document.getElementById("ordBtn").click()}catch(x){}}});
 async function deliver(m){
  var lid=m.lid||("l"+rid(6));m.lid=lid;m.pending=true;m.failed=false;if(local.indexOf(m)<0)local.push(m);paint();
  var payload=clean(m);payload.ts=m.ts;
  try{
   try{await db.send("POST","chatMsgs/"+cid,payload,false)}catch(e){if(e.message==="PERMISSION"&&(m.t==="o"||m.t==="p")){payload=plain(m);payload.ts=m.ts;await db.send("POST","chatMsgs/"+cid,payload,false)}else throw e}
   await db.send("PATCH","chatMeta/"+cid,{name:name.slice(0,60),phone:phone,last:payload.ts,lastFrom:"c",lastText:summary(payload),created:jget("kfmc_created",0)||payload.ts},false);
   if(!jget("kfmc_created",0))jset("kfmc_created",payload.ts);
   m.pending=false;await load();local=local.filter(function(x){return x!==m});paint()
  }catch(e){m.pending=false;m.failed=true;paint()}}
 function send(){
  var text=T.value.trim();if(!text&&!att)return;
  if(!name){var n=$("kcN");if(n){n.focus();n.style.borderColor="#e5432b"}return}
  var m=Object.assign({from:"c",t:att?att.t:"m",text:text,ts:Date.now()},att||{});
  T.value="";grow(T);try{LS.removeItem("kfmc_draft")}catch(e){}att=null;pop(0);deliver(m);setTimeout(function(){M.scrollTop=M.scrollHeight},30)}
 sub();load();
 (function tick(){setTimeout(function(){if(!document.hidden)load();tick()},open?3000:6000)})();
 document.addEventListener("visibilitychange",function(){if(!document.hidden){flash(0);load()}});
 window.KFMChat={open:openP,close:closeP}
}

/* =================== ADMIN INBOX =================== */
function adminInbox(){
 var cur="",metas=[],msgs=[],att=null,busy=false,filter="",tab="all",seenUnread=-1,custTyping=false,lastTyp=0,emoOn=false;
 var QR0=[["In stock","Yes, it is in stock."],["Sold out","Sorry, it is out of stock today."],["Delivery today","We can deliver today. Please share your address."],["Thanks","Thank you for your message!"],["Payment","Please send the money to the number shown at checkout and share the TrxID."],["On the way","Your order is on the way. It will reach you shortly."],["Confirmed","Your order is confirmed. Thank you!"],["Sorry","Sorry for the trouble. We will fix this right away."]];
 function qrs(){return jget("kfm_qr",QR0)}
 function unreadOf(m){return m.lastFrom==="c"&&(m.last||0)>(m.adminSeen||0)}
 function setBadge(){var b=document.querySelector('#tabs button[data-t="inbox"]');if(!b)return;var n=metas.filter(unreadOf).length,s=b.querySelector(".nb");if(!s){s=document.createElement("span");s.className="nb";b.appendChild(s)}s.hidden=!n;s.textContent=n;
  if(seenUnread>=0&&n>seenUnread)chime();seenUnread=n;flash(document.hidden?n:0)}
 async function loadMetas(){try{var o=await db.get("chatMeta",true);metas=Object.keys(o||{}).map(function(k){var m=o[k];m.id=k;return m}).sort(function(a,b){return(b.last||0)-(a.last||0)});setBadge();return true}catch(e){return e}}
 function layout(err){
  var m=$("main");
  m.innerHTML='<div class="card kc kc-ad"><div class="kc-adh"><h2 style="margin:0">'+IC.chat.replace('width="26" height="26"','width="22" height="22"')+' Inbox</h2><div class="kc-ft"><button type="button" data-f="all" class="'+(tab==="all"?"on":"")+'">All</button><button type="button" data-f="un" class="'+(tab==="un"?"on":"")+'">Unread <b id="kiUn"></b></button></div><input class="kc-sr" id="kiQ" placeholder="Search customers" value="'+esc(filter)+'"></div>'
  +(err?'<p style="color:#b3261e">'+esc(err)+'</p>':"")
  +'<div class="kc-grid'+(cur?" open":"")+'"><div class="kc-lst" id="kiL"></div><div class="kc-thr" id="kiT"></div></div></div>';
  $("kiQ").oninput=function(){filter=this.value.toLowerCase();list()};
  m.querySelector(".kc-ft").onclick=function(e){var b=e.target.closest("[data-f]");if(!b)return;tab=b.dataset.f;layout()};
  list();thread()}
 function list(){
  var a=metas.filter(function(m){return(tab==="all"||unreadOf(m))&&(!filter||((m.name||"")+" "+(m.phone||"")+" "+(m.lastText||"")).toLowerCase().indexOf(filter)>-1)});
  var un=$("kiUn");if(un){var n=metas.filter(unreadOf).length;un.textContent=n?"("+n+")":""}
  $("kiL").innerHTML=a.length?a.map(function(m){var u=unreadOf(m);return '<button type="button" class="kc-li'+(m.id===cur?" on":"")+(u?" un":"")+'" data-cid="'+esc(m.id)+'"><span class="kc-lav" style="background:hsl('+(parseInt(m.id.slice(0,4),36)%360)+' 55% 38%)">'+esc((m.name||"G").trim().charAt(0).toUpperCase())+'</span><span class="kc-lt"><b>'+esc(m.name||"Guest "+m.id.slice(0,4))+'</b><small>'+(m.lastFrom==="a"?"You: ":"")+esc(m.lastText||"")+'</small></span><span class="kc-ld">'+ago(m.last||0)+(u?'<i></i>':"")+'</span></button>'}).join(""):'<div class="kc-emp">No conversations</div>';
  $("kiL").onclick=function(e){var b=e.target.closest("[data-cid]");if(b)openChat(b.dataset.cid)}}
 function thread(){
  var T=$("kiT");if(!T)return;
  if(!cur){T.innerHTML='<div class="kc-empty">'+IC.chat+'<p>Select a conversation</p></div>';return}
  var meta=metas.filter(function(x){return x.id===cur})[0]||{};
  var ph=(meta.phone||"").replace(/[^0-9+]/g,"");
  T.innerHTML='<div class="kc-th"><button type="button" class="kc-ib kc-bk" id="kiBk" aria-label="Back">'+IC.back+'</button><span class="kc-lav" style="background:hsl('+(parseInt(cur.slice(0,4),36)%360)+' 55% 38%)">'+esc((meta.name||"G").trim().charAt(0).toUpperCase())+'</span><span class="kc-tt"><b>'+esc(meta.name||"Guest")+'</b><small id="kiSub">'+esc(meta.phone||"No phone given")+(meta.created?" · since "+new Date(meta.created).toLocaleDateString():"")+'</small></span><span class="kc-ac">'
  +(ph?'<a class="pill" href="tel:'+esc(ph)+'">Call</a><a class="pill" target="_blank" rel="noopener" href="https://wa.me/'+esc(ph.replace(/^\+/,"").replace(/^0/,"88"))+'">WhatsApp</a>':"")
  +'<button type="button" class="kc-ib" id="kiDel" aria-label="Delete conversation" title="Delete conversation">'+IC.trash+'</button></span></div>'
  +'<div class="kc-m" id="kiM"></div><div class="kc-qk" id="kiQk"></div>'
  +'<div class="kc-f"><div id="kiAt"></div><div class="kc-pop emo" id="kiEmo"></div><div class="kc-row"><button type="button" class="kc-ib" id="kiPkb" aria-label="Attach a product">'+IC.pkg+'</button><button type="button" class="kc-ib" id="kiEm" aria-label="Emoji">'+IC.smile+'</button><textarea id="kiTx" rows="1" maxlength="1000" placeholder="Write a reply"></textarea><button type="button" class="kc-ib pr" id="kiS" aria-label="Send">'+IC.send+'</button></div></div><div class="kc-pk" id="kiPk"></div>';
  var Tx=$("kiTx");Tx.oninput=function(){grow(Tx);if(cloud&&Date.now()-lastTyp>3000){lastTyp=Date.now();db.send("PUT","chatTyping/"+cur+"/a",Date.now(),true).catch(function(){})}};
  Tx.onkeydown=function(e){if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();reply()}};
  $("kiEmo").innerHTML=EMO.map(function(e){return '<button type="button">'+e+'</button>'}).join("");
  $("kiEm").onclick=function(){emoOn=!emoOn;$("kiEmo").classList.toggle("on",emoOn)};
  $("kiEmo").onclick=function(e){var b=e.target.closest("button");if(!b)return;Tx.value+=b.textContent;grow(Tx);Tx.focus()};
  $("kiS").onclick=reply;$("kiBk").onclick=function(){cur="";layout()};
  drawQr();
  $("kiPkb").onclick=function(){var Pk=$("kiPk");Pk.innerHTML=pickerHTML("Choose a product","Search products");Pk.classList.add("on");var pick=function(p){att=p;Pk.classList.remove("on");paintAtt()};fillProducts(Pk,"",pick);var q=Pk.querySelector("[data-kpq]");q.oninput=function(){fillProducts(Pk,this.value,pick)};Pk.querySelector("[data-kpx]").onclick=function(){Pk.classList.remove("on")};setTimeout(function(){q.focus()},50)};
  $("kiDel").onclick=async function(){if(!confirm("Delete this whole conversation?"))return;try{await db.send("DELETE","chatMsgs/"+cur,undefined,true);await db.send("DELETE","chatMeta/"+cur,undefined,true);db.send("DELETE","chatSeen/"+cur,undefined,true).catch(function(){});db.send("DELETE","chatTyping/"+cur,undefined,true).catch(function(){})}catch(e){alert("Could not delete: "+e.message);return}cur="";await loadMetas();layout()};
  $("kiM").onclick=function(e){if(e.target.closest("[data-kview]")||e.target.closest("[data-kord]")){try{go(e.target.closest("[data-kord]")?"orders":"products")}catch(x){}}};
  paintMsgs(true);paintAtt()}
 function drawQr(){var q=$("kiQk");if(!q)return;var a=qrs();q.innerHTML=a.map(function(x,i){return '<button type="button" data-q="'+i+'" title="'+esc(x[1])+'">'+esc(x[0])+'</button>'}).join("")+'<button type="button" data-qadd class="add">+ Add</button>';
  q.onclick=function(e){var b=e.target.closest("[data-q]"),Tx=$("kiTx");if(b){Tx.value=qrs()[+b.dataset.q][1];grow(Tx);Tx.focus();return}
   if(e.target.closest("[data-qadd]")){var t=prompt("Quick reply text");if(!t)return;var l=prompt("Short button label",t.slice(0,14));var a=qrs();a.push([l||t.slice(0,14),t]);jset("kfm_qr",a);drawQr()}};
  q.oncontextmenu=function(e){var b=e.target.closest("[data-q]");if(!b)return;e.preventDefault();if(confirm("Remove this quick reply?")){var a=qrs();a.splice(+b.dataset.q,1);jset("kfm_qr",a);drawQr()}}}
 function paintMsgs(force){var M=$("kiM");if(!M)return;var atEnd=M.scrollHeight-M.scrollTop-M.clientHeight<80;
  M.innerHTML=(msgs.length?thread_(msgs):'<div class="kc-w">No messages yet.</div>')+(custTyping?'<div class="kc-tp"><i></i><i></i><i></i></div>':"");if(atEnd||force)M.scrollTop=M.scrollHeight}
 function thread_(a){return renderThread(a,function(m){return m.from==="a"},false,0,false)}
 function paintAtt(){var a=$("kiAt");if(!a)return;a.innerHTML=att?'<div class="kc-at">'+prodCard(att,false)+'<button type="button" id="kiAx" aria-label="Remove">'+IC.x+'</button></div>':"";var x=$("kiAx");if(x)x.onclick=function(){att=null;paintAtt()}}
 async function openChat(id){cur=id;att=null;msgs=[];custTyping=false;layout();await loadMsgs(true);markSeen()}
 async function loadMsgs(force){if(!cur)return;try{var a=toArr(await db.get("chatMsgs/"+cur,false));if(force||a.length!==msgs.length){msgs=a;paintMsgs(force)}}catch(e){}
  if(cloud&&cur){try{var t=await db.get("chatTyping/"+cur+"/c",false),on=typeof t==="number"&&Date.now()-t<6000;if(on!==custTyping){custTyping=on;paintMsgs(false)}}catch(e){}}}
 async function markSeen(){var m=metas.filter(function(x){return x.id===cur})[0];if(!m)return;
  db.send("PUT","chatSeen/"+cur,Date.now(),true).catch(function(){});
  if(!unreadOf(m))return;m.adminSeen=Date.now();try{await db.send("PATCH","chatMeta/"+cur,{adminSeen:m.adminSeen},true)}catch(e){}setBadge();list()}
 async function reply(){
  if(busy||!cur)return;var Tx=$("kiTx"),text=Tx.value.trim();if(!text&&!att)return;
  var m=clean(Object.assign({from:"a",t:att?"p":"m",text:text},att||{}));busy=true;$("kiS").disabled=true;
  try{await db.send("POST","chatMsgs/"+cur,m,true);await db.send("PATCH","chatMeta/"+cur,{last:m.ts,lastFrom:"a",lastText:summary(m),adminSeen:m.ts},true);db.send("PUT","chatSeen/"+cur,Date.now(),true).catch(function(){});Tx.value="";grow(Tx);att=null;paintAtt();await loadMsgs(true);await loadMetas();list()}
  catch(e){alert(e.message==="PERMISSION"?"Blocked by Firebase rules. Publish the latest database.rules.json (see DATABASE-RULES.txt).":"Could not send: "+e.message)}
  busy=false;$("kiS").disabled=false}
 async function view(){var r=await loadMetas();layout(r===true?"":(r&&(r.message==="PERMISSION")?"Firebase rules do not allow reading the inbox yet. Publish the latest database.rules.json (see DATABASE-RULES.txt), sign out and in again.":"Could not load the inbox: "+(r&&r.message)))}
 setInterval(async function(){if(document.hidden)return;var on=document.querySelector("#tabs button.on");var r=await loadMetas();if(on&&on.dataset.t==="inbox"&&r===true){list();if(cur){await loadMsgs(false);markSeen()}}},5000);
 setInterval(function(){var on=document.querySelector("#tabs button.on");if(!document.hidden&&cur&&on&&on.dataset.t==="inbox")loadMsgs(false)},2500);
 var iv=setInterval(function(){var b=$("tabs")&&$("tabs").querySelector("button");if(b){clearInterval(iv);loadMetas()}},1500);
 document.addEventListener("visibilitychange",function(){if(!document.hidden)flash(0)});
 var acss=`.kc-ad{padding:14px;--a:var(--g,#12713f)}.kc-adh{display:flex;align-items:center;gap:12px;justify-content:space-between;flex-wrap:wrap;margin-bottom:12px}.kc-adh h2{display:flex;gap:8px;align-items:center}.kc-adh .kc-sr{max-width:260px}
 .kc-ft{display:flex;gap:4px;background:var(--ti);padding:3px;border-radius:99px}.kc-ft button{border:0;background:transparent;padding:6px 14px;border-radius:99px;font-weight:700;cursor:pointer;color:inherit}.kc-ft button.on{background:var(--a);color:#fff}
 .kc-grid{display:grid;grid-template-columns:330px 1fr;border:1px solid var(--ln);border-radius:20px;overflow:hidden;height:min(680px,calc(100dvh - 230px));min-height:440px;background:var(--cd)}
 .kc-lst{overflow-y:auto;border-right:1px solid var(--ln)}.kc-li{display:flex;gap:11px;align-items:center;width:100%;padding:13px 14px;border:0;border-bottom:1px solid var(--ln);background:transparent;color:inherit;text-align:left;cursor:pointer;font:inherit}.kc-li:hover,.kc-li.on{background:var(--ti)}
 .kc-lav{width:40px;height:40px;border-radius:50%;color:#fff;display:grid;place-items:center;font-weight:800;flex:none}
 .kc-lt{flex:1;min-width:0}.kc-lt b,.kc-lt small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kc-lt small{opacity:.65;font-size:12.5px}.kc-li.un .kc-lt b,.kc-li.un .kc-lt small{font-weight:800;opacity:1}
 .kc-ld{font-size:11.5px;opacity:.7;display:flex;flex-direction:column;align-items:flex-end;gap:5px}.kc-ld i{width:10px;height:10px;border-radius:50%;background:var(--a)}
 .kc-thr{position:relative;display:flex;flex-direction:column;min-width:0;min-height:0}.kc-thr .kc-m{min-height:0}
 .kc-empty{margin:auto;opacity:.5;text-align:center}.kc-th{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--ln)}.kc-tt small{display:block;opacity:.65}.kc-ac{margin-left:auto;display:flex;gap:6px;align-items:center}
 .kc-ac .pill{padding:7px 12px;font-size:13px;text-decoration:none}.kc-bk{display:none}
 .kc-qk{display:flex;gap:6px;overflow-x:auto;padding:8px 10px 0;background:var(--cd)}.kc-qk button{white-space:nowrap;border:1.5px solid var(--ln);background:transparent;color:inherit;border-radius:999px;padding:6px 13px;font:700 12.5px sans-serif;cursor:pointer}.kc-qk button:hover{border-color:var(--a)}.kc-qk .add{border-style:dashed;opacity:.7}
 .kc-ad .kc-m{background:var(--bg)}.kc-ad .kc-pop{bottom:62px}
 @media(max-width:760px){.kc-grid{grid-template-columns:1fr}.kc-grid .kc-thr{display:none}.kc-grid.open .kc-lst{display:none}.kc-grid.open .kc-thr{display:flex}.kc-bk{display:grid}.kc-ac .pill{display:none}}`;
 var s2=document.createElement("style");s2.textContent=acss;document.head.appendChild(s2);
 window.KFMInbox={view:view}
}

if(ADMIN)adminInbox();else if(document.getElementById("top")||window.KFMUI)customer();
})();
