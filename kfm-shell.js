/* Shared by every page: theme, language, header, footer, helpers. */
(function(){
"use strict";
var LS=window.localStorage;
function sget(k,d){try{var v=LS.getItem(k);return v==null?d:v}catch(e){return d}}
function sset(k,v){try{LS.setItem(k,v)}catch(e){}}
var K=window.KFMUI={};
K.$=function(i){return document.getElementById(i)};
K.esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
K.sget=sget;K.sset=sset;
K.lang=sget("kfm_lang","en")==="bn"?"bn":"en";

/* ---- text ---- */
var T={
 shop:["Shop","দোকান"],deals:["Deals","অফার"],how:["How it works","কীভাবে কাজ করে"],visit:["Visit us","আমাদের ঠিকানা"],
 about:["About","আমাদের কথা"],delivery:["Delivery","ডেলিভারি"],recipes:["Recipes","রেসিপি"],tips:["Fresh tips","তাজা টিপস"],contact:["Contact","যোগাযোগ"],
 basket:["Basket","ঝুড়ি"],orders:["My orders","আমার অর্ডার"],
 fabout:["Fresh food, fair prices, friendly faces. Brookfield, Victoria, Australia.","তাজা খাবার, ন্যায্য দাম, হাসিমুখ সেবা। ব্রুকফিল্ড, ভিক্টোরিয়া, অস্ট্রেলিয়া।"],
 explore:["Explore","দেখুন"],help:["Help","সহায়তা"],follow:["Follow us","আমাদের সাথে থাকুন"],
 rights:["All rights reserved.","সর্বস্বত্ব সংরক্ষিত।"],
 chat:["Chat with us","আমাদের সাথে চ্যাট করুন"]
};
K.T=T;
K.t=function(k){var a=T[k];return a?a[K.lang==="bn"?1:0]:k};
K.tr=function(en,bn){return K.lang==="bn"&&bn?bn:en};
K.apply=function(root){(root||document).querySelectorAll("[data-i]").forEach(function(e){var a=T[e.dataset.i];if(a)e.textContent=a[K.lang==="bn"?1:0]});
 (root||document).querySelectorAll("[data-bn]").forEach(function(e){if(!e.dataset.en)e.dataset.en=e.textContent;e.textContent=K.lang==="bn"?e.dataset.bn:e.dataset.en});
 (root||document).querySelectorAll("[data-ph]").forEach(function(e){var a=T[e.dataset.ph];if(a)e.placeholder=a[K.lang==="bn"?1:0]})};

/* ---- theme ---- */
var th=sget("kfm_theme","");if(th)document.documentElement.dataset.theme=th;
K.toggleTheme=function(){var d=document.documentElement.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");var n=d==="dark"?"light":"dark";document.documentElement.dataset.theme=n;sset("kfm_theme",n)};

/* ---- icons ---- */
var I={
 bag:'<path d="M6 7h12l1.2 13H4.8L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
 moon:'<path d="M21 13.5A8.5 8.5 0 1 1 10.5 3a7 7 0 0 0 10.5 10.5z"/>',
 box:'<path d="M21 8 12 3 3 8v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
 up:'<path d="M12 19V5M5 12l7-7 7 7"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 check:'<path d="M5 13l4 4L19 7"/>',
 chat:'<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.6-.8L3 21l1.9-5.1A8.4 8.4 0 1 1 21 11.5z"/>',
 phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'
};
K.ic=function(n,cls){return '<svg class="ic '+(cls||"")+'" viewBox="0 0 24 24" aria-hidden="true">'+I[n]+'</svg>'};
var SOC={
 facebook:"M9.1 23.7v-8H6.6v-3.7h2.5v-1.6c0-4.1 1.8-6 5.9-6 .4 0 .9 0 1.3.1v3.4h-1.4c-1.7 0-2.1.8-2.1 2v2.1h3.5l-.5 3.7h-3v8z",
 instagram:"M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-9.7a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z",
 x:"M18.2 2.3h3.3l-7.2 8.3 8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.8L1.2 2.3H8l4.7 6.2zm-1.2 17.5h1.8L7 4.2H5z",
 telegram:"M9.8 15.7l-.4 5.6c.6 0 .9-.3 1.2-.6l2.9-2.7 6 4.4c1.1.6 1.9.3 2.2-1l3.9-18.3c.4-1.6-.6-2.3-1.7-1.9L1.3 9.9c-1.5.6-1.5 1.5-.3 1.9l5.8 1.8L20.3 5.2c.6-.4 1.2-.2.7.2z",
 tiktok:"M16.6 2h-3.3v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.2 6.2 0 1 0 5.3 6.2V8.7a7.9 7.9 0 0 0 4.6 1.5V6.9a4.6 4.6 0 0 1-4.6-4.9z",
 youtube:"M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6z",
 whatsapp:"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.4 4.7 2 .8 2.8.9 3.8.7.6-.1 1.8-.7 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3zM12 21.8a9.9 9.9 0 0 1-5-1.4l-3.6.9 1-3.5A9.8 9.8 0 1 1 12 21.8zM12 0a12 12 0 0 0-10.3 18L0 24l6.2-1.6A12 12 0 1 0 12 0z"
};
K.social=function(c){var h="";["facebook","instagram","x","telegram","tiktok","youtube"].forEach(function(k){var u=c.social&&c.social[k];if(u)h+='<a href="'+K.esc(u)+'" target="_blank" rel="noopener" aria-label="'+k+'"><svg viewBox="0 0 24 24"><path d="'+SOC[k]+'"/></svg></a>'});
 if(c.whatsapp)h+='<a href="https://wa.me/'+K.esc(c.whatsapp)+'" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="'+SOC.whatsapp+'"/></svg></a>';return h};

/* ---- open-now ---- */
K.mapUrl=function(){return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent((window.CONFIG||{}).address||"")};
K.isOpen=function(){var c=window.CONFIG||{},h=new Date().getHours()+new Date().getMinutes()/60;return h>=(c.openHour==null?8:c.openHour)&&h<(c.closeHour==null?22:c.closeHour)};

/* ---- toast ---- */
var tt;K.toast=function(m){var e=K.$("toast");if(!e){e=document.createElement("div");e.id="toast";e.className="toast";e.setAttribute("role","status");document.body.appendChild(e)}e.textContent=m;e.classList.add("on");clearTimeout(tt);tt=setTimeout(function(){e.classList.remove("on")},2400)};

/* ---- header / footer ---- */
var page=(location.pathname.split("/").pop()||"index.html").toLowerCase();
var isHome=page===""||page==="index.html";
function link(href,key){var on=page===href.split("#")[0].toLowerCase()&&(!/#/.test(href)||isHome&&0);return '<a class="l'+(on&&!/#/.test(href)?" on":"")+'" href="'+href+'" data-i="'+key+'">'+T[key][0]+'</a>'}
K.build=function(){
 var C=window.CONFIG||{};
 var hd=document.createElement("header");hd.className="top";
 hd.innerHTML='<div class="wrap nav"><a class="brand" href="index.html"><img src="icon-192.png" alt="" width="40" height="40"><span>Kangaroo Fresh Mart</span></a>'
  +link("index.html#shop","shop")+link("index.html#deals","deals")+link("about.html","about")+link("delivery.html","delivery")+link("recipes.html","recipes")+link("contact.html","contact")
  +'<span class="langsw" role="group" aria-label="Language"><button type="button" data-lg="en">EN</button><button type="button" data-lg="bn">বাং</button></span>'
  +'<button class="iconbtn" id="thm" type="button" aria-label="Dark mode">'+K.ic("moon")+'</button>'
  +'<button class="iconbtn" id="ordBtn" type="button" aria-label="My orders">'+K.ic("box")+'</button>'
  +'<button class="cartbtn" id="cartBtn" type="button" aria-label="Open basket">'+K.ic("bag")+'<span class="t" data-i="basket">Basket</span><span class="n" id="cartN">0</span></button></div>';
 document.body.insertBefore(hd,document.body.firstChild);
 var an=document.createElement("div");an.className="ann";an.id="ann";an.hidden=true;document.body.insertBefore(an,hd);
 var ft=document.createElement("footer");ft.className="f";ft.id="visit-f";
 ft.innerHTML='<div class="wrap"><div class="fg"><div><a class="brand" href="index.html"><img src="icon-192.png" alt="" width="40" height="40"><span>Kangaroo Fresh Mart</span></a><p data-i="fabout"></p><div class="soc" id="soc"></div></div>'
  +'<div><h4 data-i="explore">Explore</h4><a href="index.html#shop" data-i="shop"></a><a href="index.html#deals" data-i="deals"></a><a href="recipes.html" data-i="recipes"></a><a href="tips.html" data-i="tips"></a></div>'
  +'<div><h4 data-i="help">Help</h4><a href="about.html" data-i="about"></a><a href="delivery.html" data-i="delivery"></a><a href="contact.html" data-i="contact"></a><a href="index.html#faq">FAQ</a></div>'
  +'<div><h4 data-i="follow">Follow us</h4><a id="fph" href="#"></a><a id="fwa" href="#">WhatsApp</a></div></div>'
  +'<div class="copy"><span>&copy; '+new Date().getFullYear()+' Kangaroo Fresh Mart. <span data-i="rights"></span></span><span id="fadr"></span></div></div>';
 document.body.appendChild(ft);
 hd.querySelectorAll("[data-lg]").forEach(function(b){b.classList.toggle("on",b.dataset.lg===K.lang);b.onclick=function(){K.setLang(b.dataset.lg)}});
 K.$("thm").onclick=K.toggleTheme;
 K.fill();K.apply();
 if(!isHome){var n=0;try{var c=JSON.parse(LS.getItem("kfm_cart")||"{}");for(var k in c)n+=c[k]}catch(e){}K.$("cartN").textContent=n;K.$("cartBtn").onclick=function(){location.href="index.html#shop"};K.$("ordBtn").onclick=function(){location.href="index.html?orders#shop"}}
 document.documentElement.lang=K.lang;
};
K.fill=function(){var C=window.CONFIG||{};var s=K.$("soc");if(s)s.innerHTML=K.social(C);var p=K.$("fph");if(p){p.textContent=C.phone||"";p.href="tel:+"+(C.whatsapp||"")}var w=K.$("fwa");if(w)w.href="https://wa.me/"+(C.whatsapp||"");var a=K.$("fadr");if(a)a.textContent=C.address||""};
K.setLang=function(l){K.lang=l;sset("kfm_lang",l);document.documentElement.lang=l;document.querySelectorAll("[data-lg]").forEach(function(b){b.classList.toggle("on",b.dataset.lg===l)});K.apply();if(K.onLang)K.onLang(l)};

/* ---- reveal-free, progressive: pages just call KFMUI.build() ---- */
K.initPage=function(){K.build();if("serviceWorker"in navigator&&location.protocol.indexOf("http")===0)navigator.serviceWorker.register("sw.js").catch(function(){})};
})();
