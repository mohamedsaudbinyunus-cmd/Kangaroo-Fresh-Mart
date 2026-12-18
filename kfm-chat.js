/* KFM Inbox: customer <-> seller chat. Same file runs on index.html (customer widget) and admin.html (Inbox tab).
   Cloud: Firebase RTDB REST (chatMeta, chatMsgs). Local mode: same-browser localStorage. */
(function(){
"use strict";
var C=window.KFM_CONFIG||{},DB=(C.firebaseUrl||"").replace(/\/$/,""),cloud=!!DB,LS=window.localStorage;
var ADMIN=!!document.getElementById("tabs");
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function jget(k,d){try{var v=JSON.parse(LS.getItem(k));return v==null?d:v}catch(e){return d}}
function jset(k,v){try{LS.setItem(k,JSON.stringify(v))}catch(e){}}
function sget(k){try{return sessionStorage.getItem(k)||""}catch(e){return ""}}
function rid(n){var a=new Uint8Array(n),s="";(window.crypto||window.msCrypto).getRandomValues(a);for(var i=0;i<n;i++)s+="abcdefghijklmnopqrstuvwxyz0123456789"[a[i]%36];return s}
function ago(t){var d=(Date.now()-t)/1000;if(d<60)return "now";if(d<3600)return Math.floor(d/60)+"m";if(d<86400)return Math.floor(d/3600)+"h";return new Date(t).toLocaleDateString(undefined,{day:"numeric",month:"short"})}
function hm(t){return new Date(t).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})}
function money(n){try{return(window.CONFIG&&CONFIG.currency||"৳")+Number(n).toLocaleString("en-US")}catch(e){return "৳"+n}}
function catalog(){try{if(typeof PRODUCTS!=="undefined"&&PRODUCTS.length)return PRODUCTS}catch(e){}try{return KFM_PRODUCTS}catch(e){return[]}}
function pname(p){try{if(typeof nm==="function"&&!ADMIN)return nm(p)}catch(e){}return p.en||p.id}
function pprice(p){try{if(typeof PM!=="undefined"){var v=PM[p.sizes?p.id+"|m":p.id];if(v&&v.p!=null)return v.p}}catch(e){}return p.p}
var UN={kg:"per kg",dozen:"per dozen",l:"per litre",bunch:"per bunch",pack:"per pack",pc:"each",g:"per 500 g",half:"per half"};
function punit(p){return UN[p.u]||p.u||""}
var ICON={
 send:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
 pkg:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
 chat:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.6-.8L3 21l1.9-5.1A8.4 8.4 0 1 1 21 11.5z"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
 trash:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
 back:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>'};

/* ---------- data layer ---------- */
function tok(){return sget("kfm_tok")}
function url(p,auth){return DB+"/"+p+".json"+(auth&&tok()?"?auth="+encodeURIComponent(tok()):"")}
function walk(root,p,make){var parts=p.split("/").filter(Boolean),o=root;for(var i=0;i<parts.length;i++){if(o[parts[i]]==null||typeof o[parts[i]]!=="object"){if(!make)return undefined;o[parts[i]]={}}o=o[parts[i]]}return o}
var db={
 async get(p,auth){
  if(!cloud){var r=jget("kfmc_db",{}),o=walk(r,p,false);return o===undefined?null:o}
  var x=await fetch(url(p,auth),{cache:"no-store"});if(x.status===401&&auth&&window.KFM&&KFM.refresh){try{await KFM.refresh();x=await fetch(url(p,auth),{cache:"no-store"})}catch(e){}}
  if(!x.ok)throw new Error("HTTP "+x.status);return x.json()},
 async send(m,p,body,auth){
  if(!cloud){var r=jget("kfmc_db",{}),parts=p.split("/").filter(Boolean),last=parts.pop(),par=walk(r,parts.join("/"),true);
   if(m==="DELETE")delete par[last];else if(m==="POST"){var k="m"+Date.now().toString(36)+rid(4);par[last]=par[last]||{};par[last][k]=body}else if(m==="PATCH"){par[last]=Object.assign(par[last]||{},body)}else par[last]=body;jset("kfmc_db",r);return {}}
  var o={method:m,cache:"no-store",headers:{"Content-Type":"application/json"}};if(body!==undefined)o.body=JSON.stringify(body);
  var x=await fetch(url(p,auth),o);if(x.status===401&&auth&&window.KFM&&KFM.refresh){try{await KFM.refresh();x=await fetch(url(p,auth),o)}catch(e){}}
  if(!x.ok){var e=new Error(x.status===401||x.status===403?"PERMISSION":"HTTP "+x.status);e.status=x.status;throw e}return x.json()}};
function toArr(o){return Object.keys(o||{}).map(function(k){var m=o[k];m.id=k;return m}).sort(function(a,b){return (a.ts||0)-(b.ts||0)})}
function msgSummary(m){return(m.t==="p"?"Product: "+(m.pn||"")+(m.text?" - "+m.text:""):m.text||"").slice(0,120)}
function clean(m){var o={from:m.from,t:m.t==="p"?"p":"m",ts:Date.now(),text:String(m.text||"").slice(0,1000)};if(o.t==="p"){o.pid=String(m.pid||"").slice(0,60);o.pn=String(m.pn||"").slice(0,120);o.pp=+m.pp||0;o.pu=String(m.pu||"").slice(0,24)}return o}

/* ---------- shared CSS ---------- */
var css='.kc-b{box-sizing:border-box}.kc *{box-sizing:border-box}'
+'.kc-l{position:fixed;right:16px;bottom:84px;z-index:70;width:54px;height:54px;border-radius:50%;border:0;background:var(--g,#1d6a33);color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,.25);transition:transform .2s}.kc-l:hover{transform:scale(1.06)}'
+'.kc-bd{position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;border-radius:10px;background:#d6291d;color:#fff;font:700 12px/20px Inter,sans-serif;text-align:center;padding:0 5px;border:2px solid #fff}'
+'.kc-p{position:fixed;right:16px;bottom:84px;z-index:80;width:min(390px,calc(100vw - 24px));height:min(620px,calc(100dvh - 110px));background:var(--card,#fff);color:var(--ink,#1c2a1f);border:1px solid var(--line,#e4e8dc);border-radius:22px;box-shadow:0 30px 70px rgba(0,0,0,.28);display:none;flex-direction:column;overflow:hidden;font-family:Inter,"Hind Siliguri",system-ui,sans-serif}'
+'.kc-p.on{display:flex;animation:kcin .22s ease-out}@keyframes kcin{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}'
+'.kc-h{display:flex;align-items:center;gap:10px;padding:14px 14px;background:var(--g,#1d6a33);color:#fff}.kc-av{width:38px;height:38px;border-radius:50%;background:#fff;color:var(--g,#1d6a33);display:grid;place-items:center;font:800 13px Inter,sans-serif;flex:none}'
+'.kc-h b{display:block;font-size:15px}.kc-h small{opacity:.85;font-size:12px}.kc-h button{margin-left:auto;background:rgba(255,255,255,.18);border:0;color:#fff;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;cursor:pointer}'
+'.kc-m{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:8px;background:var(--bg,#fbfaf3)}'
+'.kc-r{max-width:84%;display:flex;flex-direction:column;gap:3px}.kc-r.me{align-self:flex-end;align-items:flex-end}.kc-r.ot{align-self:flex-start}'
+'.kc-bu{padding:9px 13px;border-radius:18px;font-size:14.5px;line-height:1.4;white-space:pre-wrap;word-break:break-word}.me .kc-bu{background:var(--g,#1d6a33);color:#fff;border-bottom-right-radius:6px}.ot .kc-bu{background:var(--card,#fff);border:1px solid var(--line,#e4e8dc);border-bottom-left-radius:6px}'
+'.kc-t{font-size:11px;opacity:.6;padding:0 4px}'
+'.kc-pc{display:flex;gap:10px;align-items:center;padding:8px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line,#e4e8dc);color:var(--ink,#1c2a1f);min-width:220px;text-align:left}.me .kc-pc{border-color:rgba(255,255,255,.4)}'
+'.kc-pi{width:46px;height:46px;border-radius:12px;overflow:hidden;background:var(--tint,#eef5e2);display:grid;place-items:center;flex:none;color:var(--g,#1d6a33)}.kc-pi .ph,.kc-pi .im{width:46px;height:46px}.kc-pi .ph{display:grid;place-items:center;background:none}.kc-pi svg{width:26px;height:26px}.kc-pi img{width:100%;height:100%;object-fit:cover}'
+'.kc-pc b{display:block;font-size:14px}.kc-pc small{opacity:.7;font-size:12.5px}.kc-pc button{margin-left:auto;border:1px solid var(--line,#ccc);background:transparent;color:inherit;border-radius:999px;padding:6px 12px;font:600 12px Inter,sans-serif;cursor:pointer}'
+'.kc-w{background:var(--tint,#eef5e2);border-radius:16px;padding:10px 12px;font-size:13.5px;line-height:1.4;align-self:stretch}'
+'.kc-f{border-top:1px solid var(--line,#e4e8dc);padding:10px;background:var(--card,#fff);display:flex;flex-direction:column;gap:8px}'
+'.kc-nm{display:flex;gap:8px}.kc-nm input,.kc-f textarea,.kc-sr{font:inherit;font-size:14.5px;border:1px solid var(--line,#d9dfd2);border-radius:14px;padding:9px 12px;background:var(--bg,#fff);color:inherit;outline:none;min-width:0}.kc-nm input{flex:1}.kc-nm input:focus,.kc-f textarea:focus,.kc-sr:focus{border-color:var(--g,#1d6a33)}'
+'.kc-row{display:flex;gap:8px;align-items:flex-end}.kc-f textarea{flex:1;resize:none;max-height:96px;height:42px}'
+'.kc-ib{width:42px;height:42px;border-radius:50%;border:1px solid var(--line,#d9dfd2);background:var(--card,#fff);color:var(--ink,#1c2a1f);display:grid;place-items:center;cursor:pointer;flex:none}.kc-ib.pr{background:var(--g,#1d6a33);color:#fff;border-color:transparent}.kc-ib:disabled{opacity:.5}'
+'.kc-at{display:flex;align-items:center;gap:6px}.kc-at .kc-pc{flex:1;min-width:0}.kc-at>button{border:0;background:transparent;color:inherit;cursor:pointer;opacity:.6}'
+'.kc-pk{position:absolute;inset:0;background:var(--card,#fff);display:none;flex-direction:column;z-index:3}.kc-pk.on{display:flex}.kc-pk .kc-h{background:var(--card,#fff);color:var(--ink,#1c2a1f);border-bottom:1px solid var(--line,#e4e8dc)}.kc-pk .kc-h button{background:var(--tint,#eef5e2);color:inherit}'
+'.kc-pk .kc-sr{margin:10px 12px 4px}.kc-pl{overflow-y:auto;padding:6px 12px 14px;display:flex;flex-direction:column;gap:6px}.kc-pl .kc-pc{cursor:pointer;width:100%}.kc-pl .kc-pc:hover{border-color:var(--g,#1d6a33)}'
+'@media(max-width:560px){.kc-p{right:8px;left:8px;width:auto;bottom:76px;height:calc(100dvh - 96px)}.kc-l{right:12px;bottom:78px}}'
+'@media(prefers-reduced-motion:reduce){.kc-p.on{animation:none}}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function prodCard(m,view){return '<div class="kc-pc"><span class="kc-pi">'+picOf(m.pid)+'</span><span style="min-width:0"><b>'+esc(m.pn)+'</b><small>'+esc(money(m.pp))+' '+esc(m.pu)+'</small></span>'+(view?'<button type="button" data-kview="'+esc(m.pid)+'">View</button>':'')+'</span></div>'}
function picOf(pid){try{var p=catalog().find(function(x){return x.id===pid});if(!p)return ICON.pkg;if(typeof pic==="function"&&!ADMIN)return pic(p.img,p.e,pname(p));if(window.KFM_ICON&&p.e)return '<span class="ph nf" data-e="'+esc(p.e)+'" style="width:46px;height:46px"></span>'}catch(e){}return ICON.pkg}
function bubble(m,mine,view){
 var h='<div class="kc-r '+(mine?"me":"ot")+'">';
 if(m.t==="p")h+=prodCard(m,view);
 if(m.text)h+='<div class="kc-bu">'+esc(m.text)+'</div>';
 return h+'<span class="kc-t">'+hm(m.ts)+'</span></div>'}
function pickerHTML(){return '<div class="kc-h"><b style="flex:1">Choose a product</b><button type="button" data-kpx aria-label="Close">'+ICON.x+'</button></div><input class="kc-sr" data-kpq placeholder="Search products" autocomplete="off"><div class="kc-pl" data-kpl></div>'}
function fillPicker(box,q,onPick){
 q=(q||"").toLowerCase().trim();var a=catalog().filter(function(p){return !q||((p.en||"")+" "+(p.bn||"")+" "+(p.g||"")+" "+p.id).toLowerCase().indexOf(q)>-1}).slice(0,40);
 var l=box.querySelector("[data-kpl]");l.innerHTML=a.map(function(p){return '<div class="kc-pc" data-pid="'+esc(p.id)+'" role="button" tabindex="0"><span class="kc-pi">'+picOf(p.id)+'</span><span style="min-width:0"><b>'+esc(pname(p))+'</b><small>'+esc(money(pprice(p)))+' '+esc(punit(p))+'</small></span></div>'}).join("")||'<p style="opacity:.6;padding:10px">No product found</p>';
 l.onclick=function(e){var c=e.target.closest("[data-pid]");if(!c)return;var p=catalog().find(function(x){return x.id===c.dataset.pid});if(p)onPick({pid:p.id,pn:pname(p),pp:pprice(p),pu:punit(p)})}}
function grow(t){t.style.height="42px";t.style.height=Math.min(96,t.scrollHeight)+"px"}

/* =================== CUSTOMER =================== */
function customer(){
 if(!$("up")&&!$("toast"))return;
 var cid=LS.getItem("kfmc_id");if(!cid||!/^[a-z0-9]{16,40}$/.test(cid)){cid=rid(24);try{LS.setItem("kfmc_id",cid)}catch(e){}}
 var name=LS.getItem("kfmc_name")||"",phone=LS.getItem("kfmc_phone")||"",att=null,msgs=[],open=false,sending=false;
 var seen=+(LS.getItem("kfmc_seen")||0);
 var root=document.createElement("div");root.className="kc";
 root.innerHTML='<button type="button" class="kc-l" id="kcL" aria-label="Chat with the seller">'+ICON.chat+'<span class="kc-bd" id="kcB" hidden></span></button>'
 +'<div class="kc-p" id="kcP" role="dialog" aria-label="Chat with the seller"><div class="kc-h"><span class="kc-av">KFM</span><span><b>Kangaroo Fresh Mart</b><small>Chat with the seller</small></span><button type="button" id="kcX" aria-label="Close chat">'+ICON.x+'</button></div>'
 +'<div class="kc-m" id="kcM"></div>'
 +'<div class="kc-f"><div class="kc-nm" id="kcNm"><input id="kcN" placeholder="Your name" maxlength="60" autocomplete="name"><input id="kcPh" placeholder="Phone (optional)" maxlength="20" inputmode="tel" autocomplete="tel"></div><div id="kcAt"></div>'
 +'<div class="kc-row"><button type="button" class="kc-ib" id="kcPkb" aria-label="Attach a product" title="Attach a product">'+ICON.pkg+'</button><textarea id="kcT" rows="1" maxlength="1000" placeholder="Write a message"></textarea><button type="button" class="kc-ib pr" id="kcS" aria-label="Send">'+ICON.send+'</button></div></div>'
 +'<div class="kc-pk" id="kcPk">'+pickerHTML()+'</div></div>';
 document.body.appendChild(root);
 var P=$("kcP"),M=$("kcM"),T=$("kcT"),L=$("kcL"),Bd=$("kcB");
 $("kcN").value=name;$("kcPh").value=phone;$("kcNm").style.display=name?"none":"flex";
 function welcome(){return '<div class="kc-w">Hello! Ask about any product, price, stock or delivery. You can attach a product from the shop and the seller will reply here.</div>'}
 function paint(){
  var h=welcome()+msgs.map(function(m){return bubble(m,m.from==="c",true)}).join("");
  var atEnd=M.scrollHeight-M.scrollTop-M.clientHeight<80;M.innerHTML=h;if(atEnd||!M._init){M.scrollTop=M.scrollHeight;M._init=1}
  $("kcAt").innerHTML=att?'<div class="kc-at">'+prodCard(att,false)+'<button type="button" id="kcAx" aria-label="Remove product">'+ICON.x+'</button></div>':"";
  var ax=$("kcAx");if(ax)ax.onclick=function(){att=null;paint()}}
 function unread(){return msgs.filter(function(m){return m.from==="a"&&m.ts>seen}).length}
 function badge(){var n=open?0:unread();Bd.hidden=!n;Bd.textContent=n>9?"9+":n}
 async function load(){try{var o=await db.get("chatMsgs/"+cid,false);var a=toArr(o);if(a.length!==msgs.length||(a.length&&a[a.length-1].id!==(msgs[msgs.length-1]||{}).id)){msgs=a;paint()}
   if(open){var last=msgs.length?msgs[msgs.length-1].ts:0;if(last>seen){seen=last;LS.setItem("kfmc_seen",String(seen))}}badge()}catch(e){}}
 function openP(pre){open=true;P.classList.add("on");L.style.display="none";if(pre&&pre.pid)att=pre;paint();load();setTimeout(function(){T.focus()},60);seen=Date.now()+1;LS.setItem("kfmc_seen",String(seen));badge()}
 function closeP(){open=false;P.classList.remove("on");L.style.display="";$("kcPk").classList.remove("on");badge()}
 L.onclick=function(){openP()};$("kcX").onclick=closeP;
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&open)closeP()});
 T.addEventListener("input",function(){grow(T)});
 T.addEventListener("keydown",function(e){if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}});
 $("kcS").onclick=send;
 $("kcPkb").onclick=function(){$("kcPk").classList.add("on");fillPicker($("kcPk"),"",pick);var q=$("kcPk").querySelector("[data-kpq]");q.value="";setTimeout(function(){q.focus()},50)};
 function pick(p){att=p;$("kcPk").classList.remove("on");paint();T.focus()}
 $("kcPk").querySelector("[data-kpx]").onclick=function(){$("kcPk").classList.remove("on")};
 $("kcPk").querySelector("[data-kpq]").oninput=function(){fillPicker($("kcPk"),this.value,pick)};
 M.addEventListener("click",function(e){var b=e.target.closest("[data-kview]");if(!b)return;var id=b.dataset.kview;try{if(typeof PM!=="undefined"&&PM[id]&&typeof openQV==="function"){if(innerWidth<560)closeP();openQV(id)}}catch(x){}});
 async function send(){
  if(sending)return;var text=T.value.trim();if(!text&&!att)return;
  var nn=$("kcN").value.trim(),pp=$("kcPh").value.trim();
  if(!name){if(!nn){$("kcN").focus();$("kcN").style.borderColor="#d6291d";return}name=nn;LS.setItem("kfmc_name",name);$("kcNm").style.display="none"}
  if(pp&&pp!==phone){phone=pp.slice(0,20);LS.setItem("kfmc_phone",phone)}
  var m=clean(Object.assign({from:"c",t:att?"p":"m",text:text},att||{}));
  sending=true;$("kcS").disabled=true;
  try{
   await db.send("POST","chatMsgs/"+cid,m,false);
   await db.send("PATCH","chatMeta/"+cid,{name:name.slice(0,60),phone:phone,last:m.ts,lastFrom:"c",lastText:msgSummary(m),created:jget("kfmc_created",0)||m.ts},false);
   if(!jget("kfmc_created",0))jset("kfmc_created",m.ts);
   T.value="";grow(T);att=null;await load();M.scrollTop=M.scrollHeight;
  }catch(e){M.insertAdjacentHTML("beforeend",'<div class="kc-w" style="background:#fde8e6">Message not sent. Please check your connection and try again.</div>');M.scrollTop=M.scrollHeight}
  sending=false;$("kcS").disabled=false}
 /* "Ask the seller" inside the product quick view */
 try{var _r=window.renderQV;if(typeof _r==="function"){window.renderQV=function(){_r.apply(this,arguments);try{var b=$("qvb"),id=window.QVid;if(b&&!b.querySelector("[data-kask]")){var x=document.createElement("button");x.type="button";x.className="pill";x.setAttribute("data-kask","1");x.style.cssText="margin:8px 8px 0 0";x.textContent="Ask the seller";b.appendChild(x);x.onclick=function(){var p=catalog().find(function(q){return q.id===id});try{$("qv").close()}catch(e){}if(p)openP({pid:p.id,pn:pname(p),pp:pprice(p),pu:punit(p)});else openP()}}}catch(e){}}}}catch(e){}
 load();setInterval(function(){if(document.hidden)return;load()},5000);
 window.KFMChat={open:openP,close:closeP}
}

/* =================== ADMIN INBOX =================== */
function adminInbox(){
 var cur="",metas=[],msgs=[],att=null,busy=false,filter="";
 var QUICK=["Yes, it is in stock.","Sorry, it is out of stock today.","We can deliver today.","Thank you for your message!"];
 function unreadOf(m){return m.lastFrom==="c"&&(m.last||0)>(m.adminSeen||0)}
 function setBadge(){var b=document.querySelector('#tabs button[data-t="inbox"]');if(!b)return;var n=metas.filter(unreadOf).length,s=b.querySelector(".nb");if(!s){s=document.createElement("span");s.className="nb";b.appendChild(s)}s.hidden=!n;s.textContent=n}
 async function loadMetas(){try{var o=await db.get("chatMeta",true);metas=Object.keys(o||{}).map(function(k){var m=o[k];m.id=k;return m}).sort(function(a,b){return(b.last||0)-(a.last||0)});setBadge();return true}catch(e){return e}}
 function layout(err){
  var m=$("main");
  m.innerHTML='<div class="card kc kc-ad"><div class="kc-adh"><h2 style="margin:0">Inbox</h2><input class="kc-sr" id="kiQ" placeholder="Search customers" value="'+esc(filter)+'"></div>'
  +(err?'<p class="mut" style="color:#b3261e">'+esc(err)+'</p>':"")
  +'<div class="kc-grid'+(cur?" open":"")+'"><div class="kc-lst" id="kiL"></div><div class="kc-thr" id="kiT"></div></div></div>';
  $("kiQ").oninput=function(){filter=this.value.toLowerCase();list()};
  list();thread()}
 function list(){
  var a=metas.filter(function(m){return !filter||((m.name||"")+" "+(m.phone||"")+" "+(m.lastText||"")).toLowerCase().indexOf(filter)>-1});
  $("kiL").innerHTML=a.map(function(m){var u=unreadOf(m);return '<button type="button" class="kc-li'+(m.id===cur?" on":"")+(u?" un":"")+'" data-cid="'+esc(m.id)+'"><span class="kc-lav">'+esc((m.name||"G").trim().charAt(0).toUpperCase())+'</span><span class="kc-lt"><b>'+esc(m.name||"Guest "+m.id.slice(0,4))+'</b><small>'+esc(m.lastText||"")+'</small></span><span class="kc-ld">'+ago(m.last||0)+(u?'<i></i>':"")+'</span></button>'}).join("")||'<p class="mut" style="padding:14px">No messages yet. When a customer writes from the shop, it appears here.</p>';
  $("kiL").onclick=function(e){var b=e.target.closest("[data-cid]");if(b)openChat(b.dataset.cid)}}
 function thread(){
  var T=$("kiT");if(!T)return;
  if(!cur){T.innerHTML='<div class="kc-empty">Select a conversation</div>';return}
  var meta=metas.find(function(x){return x.id===cur})||{};
  var ph=(meta.phone||"").replace(/[^0-9+]/g,"");
  T.innerHTML='<div class="kc-th"><button type="button" class="kc-ib kc-bk" id="kiBk" aria-label="Back">'+ICON.back+'</button><span><b>'+esc(meta.name||"Guest")+'</b><small>'+esc(meta.phone||"No phone given")+'</small></span><span class="kc-ac">'
  +(ph?'<a class="pill" href="tel:'+esc(ph)+'">Call</a><a class="pill" target="_blank" rel="noopener" href="https://wa.me/'+esc(ph.replace(/^\+/,"").replace(/^0/,"88"))+'">WhatsApp</a>':"")
  +'<button type="button" class="kc-ib" id="kiDel" aria-label="Delete conversation" title="Delete conversation">'+ICON.trash+'</button></span></div>'
  +'<div class="kc-m" id="kiM"></div><div class="kc-qk" id="kiQk">'+QUICK.map(function(q,i){return '<button type="button" data-q="'+i+'">'+esc(q)+'</button>'}).join("")+'</div>'
  +'<div class="kc-f"><div id="kiAt"></div><div class="kc-row"><button type="button" class="kc-ib" id="kiPkb" aria-label="Attach a product">'+ICON.pkg+'</button><textarea id="kiTx" rows="1" maxlength="1000" placeholder="Write a reply"></textarea><button type="button" class="kc-ib pr" id="kiS" aria-label="Send">'+ICON.send+'</button></div></div><div class="kc-pk" id="kiPk">'+pickerHTML()+'</div>';
  var Tx=$("kiTx");Tx.oninput=function(){grow(Tx)};Tx.onkeydown=function(e){if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();reply()}};
  $("kiS").onclick=reply;$("kiBk").onclick=function(){cur="";layout()};
  $("kiQk").onclick=function(e){var b=e.target.closest("[data-q]");if(b){Tx.value=QUICK[+b.dataset.q];grow(Tx);Tx.focus()}};
  $("kiPkb").onclick=function(){$("kiPk").classList.add("on");fillPicker($("kiPk"),"",function(p){att=p;$("kiPk").classList.remove("on");paintAtt()});var q=$("kiPk").querySelector("[data-kpq]");q.value="";q.oninput=function(){fillPicker($("kiPk"),this.value,function(p){att=p;$("kiPk").classList.remove("on");paintAtt()})}};
  $("kiPk").querySelector("[data-kpx]").onclick=function(){$("kiPk").classList.remove("on")};
  $("kiDel").onclick=async function(){if(!confirm("Delete this whole conversation?"))return;try{await db.send("DELETE","chatMsgs/"+cur,undefined,true);await db.send("DELETE","chatMeta/"+cur,undefined,true)}catch(e){alert("Could not delete: "+e.message);return}cur="";await loadMetas();layout()};
  $("kiM").onclick=function(e){var b=e.target.closest("[data-kview]");if(b){try{go("products")}catch(x){}}};
  paintMsgs(true);paintAtt()}
 function paintMsgs(force){var M=$("kiM");if(!M)return;var atEnd=M.scrollHeight-M.scrollTop-M.clientHeight<80;M.innerHTML=msgs.length?msgs.map(function(m){return bubble(m,m.from==="a",false)}).join(""):'<div class="kc-w">No messages yet.</div>';if(atEnd||force)M.scrollTop=M.scrollHeight}
 function paintAtt(){var a=$("kiAt");if(!a)return;a.innerHTML=att?'<div class="kc-at">'+prodCard(att,false)+'<button type="button" id="kiAx" aria-label="Remove">'+ICON.x+'</button></div>':"";var x=$("kiAx");if(x)x.onclick=function(){att=null;paintAtt()}}
 async function openChat(id){cur=id;att=null;msgs=[];layout();await loadMsgs(true);markSeen()}
 async function loadMsgs(force){if(!cur)return;try{var a=toArr(await db.get("chatMsgs/"+cur,false));if(force||a.length!==msgs.length){msgs=a;paintMsgs(force)}}catch(e){}}
 async function markSeen(){var m=metas.find(function(x){return x.id===cur});if(!m||!unreadOf(m))return;m.adminSeen=Date.now();try{await db.send("PATCH","chatMeta/"+cur,{adminSeen:m.adminSeen},true)}catch(e){}setBadge();list()}
 async function reply(){
  if(busy||!cur)return;var Tx=$("kiTx"),text=Tx.value.trim();if(!text&&!att)return;
  var m=clean(Object.assign({from:"a",t:att?"p":"m",text:text},att||{}));busy=true;$("kiS").disabled=true;
  try{await db.send("POST","chatMsgs/"+cur,m,true);await db.send("PATCH","chatMeta/"+cur,{last:m.ts,lastFrom:"a",lastText:msgSummary(m),adminSeen:m.ts},true);Tx.value="";grow(Tx);att=null;paintAtt();await loadMsgs(true);await loadMetas();list()}
  catch(e){alert(e.message==="PERMISSION"?"Blocked by Firebase rules. Publish the latest database.rules.json (see DATABASE-RULES.txt).":"Could not send: "+e.message)}
  busy=false;$("kiS").disabled=false}
 async function view(){var r=await loadMetas();layout(r===true?"":(r&&r.message==="HTTP 401"||r&&r.message==="HTTP 403"?"Firebase rules do not allow reading the inbox yet. Publish the latest database.rules.json (see DATABASE-RULES.txt), sign out and in again.":"Could not load the inbox: "+(r&&r.message)))}
 setInterval(async function(){if(document.hidden)return;var on=document.querySelector("#tabs button.on");var r=await loadMetas();if(on&&on.dataset.t==="inbox"&&r===true){list();if(cur){await loadMsgs(false);markSeen()}}},6000);
 var iv=setInterval(function(){var b=$("tabs")&&$("tabs").querySelector("button");if(b){clearInterval(iv);loadMetas()}},1500);
 var acss='.kc-ad{padding:14px}.kc-adh{display:flex;align-items:center;gap:12px;justify-content:space-between;flex-wrap:wrap;margin-bottom:10px}.kc-adh .kc-sr{max-width:260px;width:100%}'
 +'.kc-grid{display:grid;grid-template-columns:320px 1fr;gap:0;border:1px solid var(--line,#dfe7dc);border-radius:18px;overflow:hidden;height:min(640px,calc(100dvh - 230px));min-height:420px;background:var(--card,#fff)}'
 +'.kc-lst{overflow-y:auto;border-right:1px solid var(--line,#dfe7dc)}.kc-li{display:flex;gap:10px;align-items:center;width:100%;padding:12px;border:0;border-bottom:1px solid var(--line,#eee);background:transparent;color:inherit;text-align:left;cursor:pointer;font:inherit}.kc-li:hover,.kc-li.on{background:var(--tint,#eef5e2)}'
 +'.kc-lav{width:38px;height:38px;border-radius:50%;background:var(--g,#1d6a33);color:#fff;display:grid;place-items:center;font-weight:700;flex:none}.kc-lt{flex:1;min-width:0}.kc-lt b,.kc-lt small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kc-lt small{opacity:.65;font-size:12.5px}.kc-li.un .kc-lt b{font-weight:800}.kc-ld{font-size:11.5px;opacity:.7;display:flex;flex-direction:column;align-items:flex-end;gap:6px}.kc-ld i{width:10px;height:10px;border-radius:50%;background:#d6291d}'
 +'.kc-thr{position:relative;display:flex;flex-direction:column;min-width:0;min-height:0}.kc-thr .kc-m{min-height:0}.kc-empty{margin:auto;opacity:.6}.kc-th{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--line,#dfe7dc)}.kc-th small{display:block;opacity:.65}.kc-ac{margin-left:auto;display:flex;gap:6px;align-items:center}.kc-ac .pill{padding:7px 12px;font-size:13px;text-decoration:none}.kc-bk{display:none}'
 +'.kc-qk{display:flex;gap:6px;overflow-x:auto;padding:8px 10px 0;background:var(--card,#fff)}.kc-qk button{white-space:nowrap;border:1px solid var(--line,#d9dfd2);background:transparent;color:inherit;border-radius:999px;padding:6px 12px;font:600 12.5px Inter,sans-serif;cursor:pointer}'
 +'@media(max-width:760px){.kc-grid{grid-template-columns:1fr}.kc-grid .kc-thr{display:none}.kc-grid.open .kc-lst{display:none}.kc-grid.open .kc-thr{display:flex}.kc-bk{display:grid}.kc-ac .pill{display:none}}';
 var s2=document.createElement("style");s2.textContent=acss;document.head.appendChild(s2);
 window.KFMInbox={view:view}
}

if(ADMIN)adminInbox();else customer();
})();
