/* Kangaroo Fresh Mart - storefront. Uses kfm-config.js, kfm-data.js, kfm-core.js (window.KFM), kfm-shell.js (window.KFMUI). */
(function(){
"use strict";
var U=window.KFMUI,$=U.$,esc=U.esc,LS=window.localStorage;
U.initPage();

/* ================= text ================= */
var S={
 tag:["Fresh every morning. Hop in.","প্রতিদিন সকালে তাজা। ভেতরে আসুন।"],
 open:["Open now","এখন খোলা"],closed:["Closed now","এখন বন্ধ"],btn:["Open the shop","দোকান খুলুন"],skip:["Skip","এড়িয়ে যান"],
 free:["Free delivery over ","ফ্রি ডেলিভারি "],freeS:["","এর বেশি অর্ডারে"],
 h1a:["Market-fresh","বাজারের তাজা"],h1c:["at your door.","আপনার দরজায়।"],
 lead:["Order from over 300 everyday items. We pick them this morning, pack them with care and bring them to you the same day.","৩০০’র বেশি নিত্যপণ্য থেকে বেছে নিন। আমরা সকালে তুলি, যত্নে প্যাক করি, আর একই দিনে আপনার কাছে পৌঁছে দিই।"],
 search:["Search","খুঁজুন"],hph:["Search tomato, milk, rohu…","টমেটো, দুধ, রুই খুঁজুন…"],
 sph:["Search products","পণ্য খুঁজুন"],
 stampA:["Fresh","তাজা"],stampB:["today","আজকের"],stampC:["picked 6 am","সকাল ৬টায় তোলা"],
 f1:["items in stock","পণ্য আছে"],f2:["delivery in about","ডেলিভারি প্রায়"],f2v:["60 min","৬০ মিনিট"],f3:["free delivery over","ফ্রি ডেলিভারি"],
 shopH:["Walk the aisles","চলুন বাজার ঘুরি"],shopP:["Pick a category, search, or sort by price. Add to your basket and check out in under a minute.","ক্যাটাগরি বেছে নিন, খুঁজুন বা দাম অনুযায়ী সাজান। ঝুড়িতে নিন, এক মিনিটেই অর্ডার করুন।"],
 s1:["Featured","বাছাই করা"],s2:["Price: low to high","দাম: কম থেকে বেশি"],s3:["Price: high to low","দাম: বেশি থেকে কম"],s4:["Name A–Z","নাম অনুযায়ী"],s5:["Biggest deals","সেরা অফার"],
 more:["Show more","আরও দেখুন"],none:["Nothing found","কিছু পাওয়া যায়নি"],noneP:["Try another word or pick a different aisle.","অন্য শব্দ লিখুন বা অন্য ক্যাটাগরি দেখুন।"],
 sold:["Sold out","শেষ"],add:["Add","নিন"],
 dealsH:["Deals this week","এই সপ্তাহের অফার"],dealsP:["Family favourites at a lower price while stock lasts.","স্টক থাকা পর্যন্ত পরিচিত পণ্যে কম দাম।"],
 howH:["From our shelf to your door","আমাদের তাক থেকে আপনার দরজায়"],
 st1:["Choose","বেছে নিন"],st1p:["Fill your basket with fresh items. Pick a size where there is a choice.","ঝুড়িতে তাজা পণ্য নিন। যেখানে সাইজ আছে সেখানে পছন্দ করুন।"],
 st2:["Pay your way","আপনার মতো পরিশোধ"],st2p:["Send money with bKash or Nagad and enter the TrxID, or pay cash or card on delivery.","বিকাশ বা নগদে টাকা পাঠিয়ে TrxID দিন, অথবা ডেলিভারিতে ক্যাশ/কার্ডে দিন।"],
 st3:["We deliver","আমরা পৌঁছে দিই"],st3p:["We confirm your order, pack it fresh and bring it to your door. Track it under My orders.","আমরা অর্ডার নিশ্চিত করি, তাজা প্যাক করি আর দরজায় পৌঁছে দিই। ‘আমার অর্ডার’-এ ট্র্যাক করুন।"],
 cpH:["Codes that save","সাশ্রয়ের কোড"],cpP:["Tap a code to copy it, then paste it in your basket.","কোডে ট্যাপ করে কপি করুন, তারপর ঝুড়িতে বসান।"],
 off:["off","ছাড়"],min:["on orders over","অর্ডারে, ন্যূনতম"],copy:["Copy","কপি"],copied:["Code copied","কোড কপি হয়েছে"],
 revH:["What neighbours say","প্রতিবেশীরা যা বলেন"],revP:["Reviews are checked by our team before they appear.","রিভিউ আমাদের টিম দেখে তারপর প্রকাশ হয়।"],
 revEmpty:["No reviews yet. Be the first to tell us how we did.","এখনও কোনো রিভিউ নেই। প্রথম রিভিউটি আপনিই দিন।"],
 rfH:["Share your experience","আপনার অভিজ্ঞতা জানান"],rn:["Your name","আপনার নাম"],rc:["How was your order?","আপনার অর্ডার কেমন ছিল?"],rfb:["Send review","রিভিউ পাঠান"],rfOk:["Thank you. We will publish it after a quick check.","ধন্যবাদ। যাচাই করে প্রকাশ করা হবে।"],
 faqH:["Questions, answered","প্রশ্ন ও উত্তর"],
 vH:["Come say hello","আসুন, দেখা হোক"],hrs:["Opening hours","খোলার সময়"],chatB:["Chat","চ্যাট"],callB:["Call","কল"],
 basketT:["Your basket","আপনার ঝুড়ি"],empty:["Your basket is empty","ঝুড়ি খালি"],emptyP:["Add something fresh and it will show up here.","তাজা কিছু নিন, এখানে দেখা যাবে।"],keep:["Keep shopping","কেনাকাটা চালিয়ে যান"],
 remove:["Remove","সরান"],sub:["Subtotal","সাবটোটাল"],disc:["Discount","ছাড়"],dlv:["Delivery","ডেলিভারি"],tip:["Rider tip","রাইডার টিপ"],total:["Total","মোট"],
 freeLeft:["Add {x} more for free delivery","ফ্রি ডেলিভারির জন্য আরও {x} যোগ করুন"],freeGot:["You get free delivery","আপনি ফ্রি ডেলিভারি পাচ্ছেন"],
 cpPh:["Coupon code","কুপন কোড"],apply:["Apply","প্রয়োগ"],cpBad:["That code does not work for this basket","এই কোডটি এই ঝুড়িতে কাজ করছে না"],cpOk:["Coupon applied","কুপন লাগানো হয়েছে"],
 checkout:["Checkout","চেকআউট"],
 c1:["Your details","আপনার তথ্য"],c2:["Payment","পেমেন্ট"],c3:["Review and place","দেখে অর্ডার দিন"],
 name:["Full name","পুরো নাম"],phone:["Phone","ফোন"],email:["Email (optional)","ইমেইল (ঐচ্ছিক)"],addr:["Delivery address","ডেলিভারির ঠিকানা"],note:["Note for us (optional)","আমাদের জন্য নোট (ঐচ্ছিক)"],
 mDel:["Delivery","ডেলিভারি"],mExp:["Express","এক্সপ্রেস"],mPick:["Pickup","পিকআপ"],mDelS:["Chosen time","নির্বাচিত সময়"],mExpS:["About 60 min","প্রায় ৬০ মিনিট"],mPickS:["From the shop","দোকান থেকে"],
 today:["Today","আজ"],tmr:["Tomorrow","আগামীকাল"],day:["Day","দিন"],slot:["Time","সময়"],
 next:["Continue","এগিয়ে যান"],back:["Back","পেছনে"],place:["Place order","অর্ডার দিন"],
 eName:["Please enter your name.","আপনার নাম লিখুন।"],ePhone:["Enter a valid phone number.","সঠিক ফোন নম্বর দিন।"],eAddr:["Enter your delivery address.","ডেলিভারির ঠিকানা লিখুন।"],
 eTrx:["Enter the TrxID or reference from your payment.","পেমেন্টের TrxID বা রেফারেন্স লিখুন।"],eTrxF:["TrxID should be 8–14 letters or numbers.","TrxID ৮–১৪টি অক্ষর বা সংখ্যা হবে।"],eTrxD:["This TrxID was already used on another order.","এই TrxID আগের অর্ডারে ব্যবহার হয়েছে।"],
 sendTo:["Send money to","এই নম্বরে টাকা পাঠান"],amount:["Amount","পরিমাণ"],trx:["TrxID / reference","TrxID / রেফারেন্স"],from:["Sent from (number)","যে নম্বর থেকে পাঠিয়েছেন"],
 payHint:["Pay when your order arrives.","অর্ডার পৌঁছালে পরিশোধ করুন।"],
 scan:["Scan to visit our website","ওয়েবসাইট দেখতে স্ক্যান করুন"],rcpB:["Receipt","রিসিট"],
 placed:["Order placed","অর্ডার হয়েছে"],placedP:["We will confirm it shortly. Keep your order number.","শীঘ্রই নিশ্চিত করব। অর্ডার নম্বরটি রাখুন।"],
 wa:["Send on WhatsApp","হোয়াটসঅ্যাপে পাঠান"],print:["Print receipt","রসিদ প্রিন্ট"],done:["Done","শেষ"],track:["Track order","অর্ডার ট্র্যাক"],
 ordT:["My orders","আমার অর্ডার"],ordNone:["No orders on this device yet.","এই ডিভাইসে এখনও কোনো অর্ডার নেই।"],
 Pending:["Placed","গৃহীত"],Paid:["Paid","পরিশোধিত"],Delivered:["Delivered","ডেলিভার্ড"],Cancelled:["Cancelled","বাতিল"],
 items:["items","পণ্য"],view:["View basket","ঝুড়ি দেখুন"],ann:["Free delivery over ","ফ্রি ডেলিভারি "],
 saleW:["Sale","সেল"],added:["Added to basket","ঝুড়িতে যোগ হয়েছে"],
 ago:["Ask us anything","যেকোনো প্রশ্ন করুন"]
};
function s(k,v){var a=S[k];var r=a?a[U.lang==="bn"?1:0]:k;if(v)for(var x in v)r=r.replace("{"+x+"}",v[x]);return r}
var UNITS={kg:["per kg","প্রতি কেজি"],dozen:["per dozen","প্রতি ডজন"],l:["per litre","প্রতি লিটার"],bunch:["per bunch","প্রতি আঁটি"],pack:["per pack","প্রতি প্যাক"],pc:["each","প্রতিটি"],g500:["per 500 g","প্রতি ৫০০ গ্রাম"]};
var FAQ=[
 ["How fast is delivery?","ডেলিভারি কত দ্রুত?","Express delivery arrives in about 60 minutes. Standard delivery arrives in the time slot you choose.","এক্সপ্রেস ডেলিভারি প্রায় ৬০ মিনিটে পৌঁছায়। সাধারণ ডেলিভারি আপনার বেছে নেওয়া সময়ে আসে।"],
 ["What does delivery cost?","ডেলিভারি চার্জ কত?","Delivery is free above the amount shown in your basket. Below that there is a small flat fee. Pickup is always free.","ঝুড়িতে দেখানো পরিমাণের বেশি হলে ডেলিভারি ফ্রি। এর কম হলে সামান্য নির্দিষ্ট চার্জ। পিকআপ সবসময় ফ্রি।"],
 ["How do I pay with bKash or Nagad?","বিকাশ বা নগদে কীভাবে দেব?","Choose the wallet at checkout, send the exact total to the number shown, then type the TrxID. We check it before we confirm.","চেকআউটে ওয়ালেট বেছে নিন, দেখানো নম্বরে পুরো টাকা পাঠান, তারপর TrxID লিখুন। নিশ্চিত করার আগে আমরা যাচাই করি।"],
 ["Can I pay on delivery?","ডেলিভারিতে পেমেন্ট করা যায়?","Yes. Cash and card on delivery or pickup are both available.","হ্যাঁ। ডেলিভারি বা পিকআপে ক্যাশ ও কার্ড দুটোই চলে।"],
 ["What if something is not fresh?","কিছু তাজা না হলে?","Message us in chat or on WhatsApp with a photo the same day. We will replace it or refund you.","একই দিনে ছবিসহ চ্যাট বা হোয়াটসঅ্যাপে জানান। আমরা বদলে দেব বা টাকা ফেরত দেব।"],
 ["Why do some prices have sizes?","কিছু পণ্যে সাইজ কেন?","Fish, some fruit and packed goods come in small, medium and big. The price on the card changes with the size you pick.","মাছ, কিছু ফল ও প্যাকেটজাত পণ্য ছোট, মাঝারি ও বড় হয়। সাইজ বদলালে দামও বদলায়।"]
];
var HOW_SLOTS=[[9,12],[12,15],[15,18],[18,21]];
function nm(p){return U.lang==="bn"&&p.bn?p.bn:p.en}
function money(n){return (CONFIG.currency||"৳")+Math.round(n).toLocaleString("en-US")}
function jget(k,d){try{var v=JSON.parse(LS.getItem(k));return v==null?d:v}catch(e){return d}}
function jset(k,v){try{LS.setItem(k,JSON.stringify(v))}catch(e){}}

/* ================= catalogue ================= */
var CATS=KFM_CATS.slice(),CATS_BASE=KFM_CATS.length,PRODUCTS=[],PM={},PK=new Set(),SEL={},PHM={};
var HUE={all:150,veg:135,fruit:28,meat:350,dairy:200,pantry:42,snacks:18,spices:8,bakery:34,frozen:195,household:215,personal:285,baby:330};
function hue(c){return HUE[c]==null?150:HUE[c]}
function rebuild(st){
 st=st||{};var ov=st.products||{};CATS.length=CATS_BASE;
 (st.cats||[]).forEach(function(c){if(c&&c.k&&c.en&&!CATS.some(function(x){return x.k===c.k}))CATS.push({k:c.k,en:c.en,bn:c.bn||c.en,e:c.e||"🛒"})});
 if(!CATS.some(function(c){return c.k===cat}))cat="all";
 PRODUCTS.length=0;for(var k in PM)delete PM[k];
 KFM_PRODUCTS.forEach(function(b){var o=ov[b.id]||{};if(o.hidden||o.deleted)return;var p=Object.assign({},b);
  ["p","old","stock","en","bn","img"].forEach(function(f){if(o[f]!==undefined&&o[f]!==null&&o[f]!=="")p[f]=o[f]});
  if(o.old===0)p.old=undefined;if(o.photo&&!o.img)p.img="ph:"+b.id+"@"+o.photo;PRODUCTS.push(p)});
 (st.custom||[]).forEach(function(c){if(c&&c.en&&!c.hidden){var p=Object.assign({u:"pc",e:"🛒",bn:c.en,cat:"pantry"},c);if(c.photo)p.img="ph:"+c.id+"@"+c.photo;if(c.szm==="pack")p.pk=1;else if(c.szm==="size")p.sizes=1;PRODUCTS.push(p)}});
 PRODUCTS.forEach(function(p){PM[p.id]=p});
 PK.clear();CONFIG.packIds.split(/\s+/).forEach(function(x){PK.add(x)});
 (CONFIG.sizedIds+" "+CONFIG.packIds).split(/\s+/).forEach(function(id){if(PM[id])PM[id].sizes=1});
 PRODUCTS.forEach(function(p){if(p.pk){p.sizes=1;PK.add(p.id)}});
 PRODUCTS.forEach(function(p){if(p.sizes)for(var z in CONFIG.sizes){var k2=p.id+"|"+z,x=PK.has(p.id)?CONFIG.packX[z]:CONFIG.sizes[z].x;
  PM[k2]=Object.assign({},p,{id:k2,base:p.id,sz:z,p:Math.round(p.p*x),old:p.old?Math.round(p.old*x):undefined})}});
 PRODUCTS.forEach(function(p){p.base=p.id});
 Object.keys(cart).forEach(function(k){if(!PM[k])delete cart[k]});saveCart();
}
function vOf(p){return p.sizes?PM[p.id+"|"+(SEL[p.id]||"m")]:p}

/* ================= cart ================= */
var cart=jget("kfm_cart",{}),coupon="";
function saveCart(){jset("kfm_cart",cart)}
function cnt(){var n=0;for(var k in cart)n+=cart[k];return n}
function offerOn(){var o=CONFIG.offer;return o&&+o.pct>0&&(!o.end||new Date(o.end+"T23:59:59")>=new Date())}
function cdisc(sub){var c=CONFIG.coupons&&CONFIG.coupons[coupon],d=0;if(c&&sub>=(c.min||0))d=Math.min(sub,c.pct?Math.round(sub*c.pct/100):c.off);var o=offerOn()?Math.round(sub*CONFIG.offer.pct/100):0;return Math.max(d,o)}
var co={mode:"Delivery",tip:0};
function totals(){var sub=0;for(var k in cart)if(PM[k])sub+=PM[k].p*cart[k];var disc=cdisc(sub),pick=co.mode==="Pickup";
 var fee=pick?0:(sub-disc>=CONFIG.freeOver?0:CONFIG.deliveryFee);if(co.mode==="Express")fee+=CONFIG.expressFee;
 return{sub:sub,disc:disc,fee:fee,tip:co.tip||0,pick:pick,total:Math.max(0,sub-disc+fee+(co.tip||0)),cnt:cnt()}}
function setQty(k,n){if(!PM[k])return;if(n<=0)delete cart[k];else cart[k]=Math.min(n,99);saveCart();refreshCard(PM[k].base||k);drawBasket();badge()}

/* ================= pictures ================= */
function pic(p){var h='<span class="em" aria-hidden="true">'+(p.e||"🛒")+'</span>',im=p.img;
 if(im){if(im.indexOf("ph:")===0){var id=im.slice(3);var u=PHM[id];if(u)h+='<img src="'+u+'" alt="" loading="lazy">';else{h+='<img alt="" data-ph="'+esc(id)+'" hidden>';KFM.photo(id.split("@")[0]).then(function(d){if(d){PHM[id]=d;document.querySelectorAll('img[data-ph="'+id+'"]').forEach(function(e){e.src=d;e.hidden=false})}}).catch(function(){})}}
 else h+='<img src="'+(/^(https?:|data:)/.test(im)?im:"images/"+esc(im))+'" alt="" loading="lazy" onerror="this.remove()">'}
 return h}
function tileStyle(p){return '--h:'+hue(p.cat);}

/* ================= cards ================= */
function actHtml(k,p){var q=cart[k]||0;if(p.stock===0&&!q)return '<span class="mut">'+s("sold")+'</span>';
 return q?'<span class="step"><button data-dec="'+esc(k)+'" aria-label="−">−</button><span>'+q+'</span><button data-inc="'+esc(k)+'" aria-label="+">+</button></span>':'<button class="add" data-add="'+esc(k)+'" aria-label="'+s("add")+' '+esc(nm(p))+'">+</button>'}
function cardHtml(p,mini){var v=vOf(p),k=v.id,pct=v.old&&v.old>v.p?Math.round((v.old-v.p)/v.old*100):0,u=UNITS[p.u]||[p.u||"",p.u||""];
 var sz=p.sizes?'<div class="sz" role="group">'+Object.keys(CONFIG.sizes).map(function(z){return '<button data-sz="'+esc(p.id)+'|'+z+'" class="'+((SEL[p.id]||"m")===z?"on":"")+'">'+esc(CONFIG.sizes[z][U.lang==="bn"?"bn":"en"])+'</button>'}).join("")+'</div>':"";
 return '<article class="pc" data-card="'+esc(p.id)+'"><div class="tile" style="'+tileStyle(p)+'">'+pic(p)+(pct?'<span class="off">-'+pct+'%</span>':"")+(p.stock===0?'<span class="sold">'+s("sold")+'</span>':"")+'</div>'
 +'<div class="bd"><h3>'+esc(nm(p))+'</h3><span class="un">'+esc(u[U.lang==="bn"?1:0])+'</span>'+sz+'<div class="buy"><span class="price">'+money(v.p)+(v.old&&v.old>v.p?'<s>'+money(v.old)+'</s>':"")+'</span>'+actHtml(k,v)+'</div></div></article>'}
function refreshCard(id){document.querySelectorAll('[data-card="'+id+'"]').forEach(function(el){var p=PM[id];if(!p)return;var t=document.createElement("div");t.innerHTML=cardHtml(p);var n=t.firstChild;el.replaceWith(n)})}

/* ================= shop grid ================= */
var cat="all",q="",sortBy="s1",limit=24;
var TAGS={veg:"vegetable sobji সবজি",fruit:"ফল fruit",meat:"মাছ মাংস fish meat",dairy:"দুধ ডিম milk egg"};
function hit(p,w){if(!w)return true;var hay=((p.en||"")+" "+(p.bn||"")+" "+(p.g||"")+" "+p.id).toLowerCase();return w.toLowerCase().split(/\s+/).every(function(x){return hay.indexOf(x)>-1})}
function list(){var a=PRODUCTS.filter(function(p){return(cat==="all"||p.cat===cat)&&hit(p,q)});
 if(sortBy==="s2")a.sort(function(x,y){return vOf(x).p-vOf(y).p});else if(sortBy==="s3")a.sort(function(x,y){return vOf(y).p-vOf(x).p});
 else if(sortBy==="s4")a.sort(function(x,y){return nm(x).localeCompare(nm(y))});
 else if(sortBy==="s5")a.sort(function(x,y){return(y.old?(y.old-y.p)/y.old:0)-(x.old?(x.old-x.p)/x.old:0)});
 return a}
function renderGrid(){var a=list(),g=$("grid");
 g.innerHTML=a.length?a.slice(0,limit).map(function(p){return cardHtml(p)}).join(""):'<div class="empty"><b>'+s("none")+'</b>'+s("noneP")+'</div>';
 var m=$("more");m.hidden=a.length<=limit;m.textContent=s("more")+" ("+(a.length-limit)+")"}
function renderAisles(){$("aisles").innerHTML=CATS.map(function(c){return '<button class="aisle'+(c.k===cat?" on":"")+'" role="tab" aria-selected="'+(c.k===cat)+'" data-cat="'+esc(c.k)+'"><i style="--h:'+hue(c.k)+';background:linear-gradient(145deg,hsl('+hue(c.k)+' 75% 90%),hsl('+hue(c.k)+' 65% 78%))">'+(c.e||"🛒")+'</i>'+esc(U.lang==="bn"&&c.bn?c.bn:c.en)+'</button>'}).join("")}
function renderDeals(){var a=PRODUCTS.filter(function(p){return p.old&&p.old>p.p&&p.stock!==0}).slice(0,12);
 $("deals").hidden=!a.length;$("drow").innerHTML=a.map(cardHtml).join("")}
var HERO={},HDEF=["mango","tomato","milk","eggs","apple","rohu"],HPH={};
function heroLayer(i,sl,p){var e=esc(p&&p.e||"🛒");
 if(sl.photo){var key="hero"+(i+1)+"@"+sl.photo,u=HPH[key];
  if(u)return '<span class="crp'+(sl.fit==="contain"?" fit":"")+'"><img src="'+u+'" alt=""></span>';
  KFM.photo("hero"+(i+1)).then(function(d){if(d){HPH[key]=d;document.querySelectorAll('[data-hp="'+key+'"]').forEach(function(x){x.innerHTML='<img src="'+d+'" alt="">'})}}).catch(function(){});
  return '<span class="crp'+(sl.fit==="contain"?" fit":"")+'" data-hp="'+key+'">'+e+'</span>'}
 if(sl.img&&/^https?:\/\//i.test(sl.img))return '<span class="crp'+(sl.fit==="contain"?" fit":"")+'" data-e="'+e+'"><img src="'+esc(sl.img)+'" alt="" loading="lazy" onerror="this.parentNode.textContent=this.parentNode.dataset.e"></span>';
 if(p&&p.img){var m=pic(p);return '<span class="crp'+(sl.fit==="contain"?" fit":"")+'">'+m+'</span>'}
 return e}
function renderHero(){
 var sl=HERO.slots||[],pick=[];
 for(var i=0;i<6;i++){var x=sl[i]||{},p=PM[x.id||HDEF[i]]&&PM[x.id||HDEF[i]].base!==undefined?PM[PM[x.id||HDEF[i]].base]:PM[x.id||HDEF[i]];
  if(!p){for(var j=0;j<PRODUCTS.length;j++)if(pick.every(function(q){return q.p!==PRODUCTS[j]})){p=PRODUCTS[j];break}}
  if(p)pick.push({p:p,s:x,i:i})}
 $("crate").innerHTML=pick.map(function(o){var p=o.p,v=vOf(p),u=(UNITS[p.u]||["",""])[0].replace("per ","/");
  return '<button class="cr" type="button" data-hero="'+esc(v.id)+'" style="background:linear-gradient(145deg,hsl('+hue(p.cat)+' 80% 88%),hsl('+hue(p.cat)+' 70% 72%))" aria-label="'+s("add")+' '+esc(nm(p))+'">'+heroLayer(o.i,o.s,p)+'<span class="tag">'+money(v.p)+u+'</span></button>'}).join("");
 var bx=document.querySelector(".crate-box");if(bx)bx.style.setProperty("--ct",JSON.stringify(HERO.title||"KANGAROO FRESH MART"));
 $("hchips").innerHTML=CATS.filter(function(c){return c.k!=="all"}).slice(0,7).map(function(c){return '<a class="chip" href="#shop" data-cat="'+esc(c.k)+'">'+esc(U.lang==="bn"&&c.bn?c.bn:c.en)+'</a>'}).join("");
 $("facts").innerHTML='<div><b>'+PRODUCTS.length+'+</b>'+s("f1")+'</div><div><b>'+s("f2v")+'</b>'+s("f2")+'</div><div><b>'+money(CONFIG.freeOver)+'</b>'+s("f3")+'</div>';
 var sg=HERO.stamp||{};$("stamp").hidden=!!HERO.stampOff;$("stamp").innerHTML='<span>'+esc(sg.a||s("stampA"))+'<br>'+esc(sg.b||s("stampB"))+'<small>'+esc(sg.c||s("stampC"))+'</small></span>'}
function renderStatic(){
 var set=function(id,k){var e=$(id);if(e)e.textContent=s(k)};
 [["gTag","tag"],["gBtn","btn"],["gateSkip","skip"],["h1a","h1a"],["h1c","h1c"],["lead","lead"],["hsb","search"],["shopH","shopH"],["shopP","shopP"],["dealsH","dealsH"],["dealsP","dealsP"],["howH","howH"],["cpH","cpH"],["cpP","cpP"],["revH","revH"],["revP","revP"],["rfH","rfH"],["rfb","rfb"],["faqH","faqH"],["vH","vH"],["dTitle","basketT"],["odT","ordT"],["vChat","chatB"],["fql","sph"],["hql","sph"]].forEach(function(x){set(x[0],x[1])});
 $("hq").placeholder=s("hph");$("fq").placeholder=s("sph");$("rn").placeholder=s("rn");$("rc").placeholder=s("rc");
 $("sort").innerHTML=["s1","s2","s3","s4","s5"].map(function(k){return '<option value="'+k+'"'+(k===sortBy?" selected":"")+'>'+s(k)+'</option>'}).join("");
 $("steps").innerHTML=[1,2,3].map(function(i){return '<li><h3>'+s("st"+i)+'</h3><p>'+s("st"+i+"p")+'</p></li>'}).join("");
 $("faqL").innerHTML=FAQ.map(function(f,i){return '<details'+(i===0?" open":"")+'><summary>'+esc(U.lang==="bn"?f[1]:f[0])+'</summary><p>'+esc(U.lang==="bn"?f[3]:f[2])+'</p></details>'}).join("");
 $("gFree").textContent=s("free")+money(CONFIG.freeOver)+s("freeS");
 $("mbG").textContent=s("view");
 renderVisit();renderCoupons();renderReviews();renderAnn()}
function renderAnn(){var a=$("ann"),t=offerOn()?'<b>'+esc(CONFIG.offer.label||s("saleW"))+'</b>'+CONFIG.offer.pct+'% '+s("off"):(CONFIG.announce?esc(CONFIG.announce):s("ann")+money(CONFIG.freeOver));a.innerHTML=t;a.hidden=false}
function renderVisit(){var open=U.isOpen();
 $("vA").textContent=CONFIG.address||"";
 var o=$("vOpen");o.className="open"+(open?"":" off");o.lastChild.textContent=open?s("open"):s("closed");
 $("vWa").href="https://wa.me/"+CONFIG.whatsapp;$("vPh").href="tel:+"+CONFIG.whatsapp;$("vMap").href=U.mapUrl();$("vMap").textContent=U.lang==="bn"?"রুট দেখুন":"Directions";$("vPh").textContent=s("callB")+" "+(CONFIG.phone||"");
 $("hours").innerHTML='<h3>'+s("hrs")+'</h3><div><span>'+(U.lang==="bn"?"প্রতিদিন":"Every day")+'</span><b>'+esc(CONFIG.hours)+'</b></div><div><span>'+s("mExp")+'</span><b>+'+money(CONFIG.expressFee)+'</b></div><div><span>'+s("dlv")+'</span><b>'+money(CONFIG.deliveryFee)+' / '+s("free")+money(CONFIG.freeOver)+'</b></div>';
 var d=$("gDot");d.className="dot"+(open?"":" off");$("gOpen").textContent=open?s("open"):s("closed");$("gHrs").textContent=CONFIG.hours}
function renderCoupons(){var c=CONFIG.coupons||{},k=Object.keys(c);$("cpSec").hidden=!k.length;
 $("cps").innerHTML=k.map(function(n){var x=c[n];return '<div class="cp"><div><b>'+(x.pct?x.pct+"% "+s("off"):money(x.off)+" "+s("off"))+'</b><small>'+s("min")+" "+money(x.min||0)+'</small></div><button type="button" data-copy="'+esc(n)+'">'+esc(n)+'</button></div>'}).join("")}
function renderReviews(){var r=CONFIG.reviews||[];
 $("revs").innerHTML=r.length?r.map(function(x){var t=(U.lang==="bn"&&x.bn)?x.bn:(x.en||x.comment||"");return '<div class="rev"><div class="stars" aria-label="'+(+x.r||5)+'/5">'+"★".repeat(+x.r||5)+"☆".repeat(5-(+x.r||5))+'</div><p>'+esc(t)+'</p><b>'+esc(x.n||x.name||"")+'</b></div>'}).join(""):'<div class="rev"><p class="mut">'+s("revEmpty")+'</p></div>'}

/* ================= basket drawer ================= */
function open(el){$("scrim").classList.add("on");el.classList.add("on");el.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeAll(){["drawer","co","od"].forEach(function(i){var e=$(i);e.classList.remove("on");e.setAttribute("aria-hidden","true")});$("scrim").classList.remove("on");document.body.style.overflow=""}
function openBasket(){drawBasket();open($("drawer"))}
function drawBasket(){var keys=Object.keys(cart).filter(function(k){return PM[k]}),T=totals(),b=$("dBody"),f=$("dFoot");
 if(!keys.length){b.innerHTML='<div class="empty" style="padding:60px 8px"><b>'+s("empty")+'</b>'+s("emptyP")+'</div>';f.innerHTML='<button class="btn block" data-close>'+s("keep")+'</button>';return}
 var left=CONFIG.freeOver-(T.sub-T.disc),pc=Math.min(100,Math.max(0,(T.sub-T.disc)/CONFIG.freeOver*100));
 b.innerHTML='<div class="free">'+(left>0?s("freeLeft",{x:money(left)}):s("freeGot"))+'<div class="meter"><i style="width:'+pc+'%"></i></div></div>'
 +keys.map(function(k){var p=PM[k],base=PM[p.base||k]||p,u=(UNITS[p.u]||["",""])[U.lang==="bn"?1:0];
  return '<div class="ci"><div class="th" style="background:hsl('+hue(p.cat)+' 70% 88%)">'+pic(p)+'</div><div><b>'+esc(nm(p))+(p.sz?" · "+esc(CONFIG.sizes[p.sz][U.lang==="bn"?"bn":"en"]):"")+'</b><small>'+money(p.p)+' · '+esc(u)+'</small><br><button class="rm" data-rm="'+esc(k)+'">'+s("remove")+'</button></div><span class="step"><button data-dec="'+esc(k)+'" aria-label="−">−</button><span>'+cart[k]+'</span><button data-inc="'+esc(k)+'" aria-label="+">+</button></span></div>'}).join("");
 f.innerHTML='<form class="cpn" id="cpf"><input class="in" id="cpi" placeholder="'+esc(s("cpPh"))+'" value="'+esc(coupon)+'" autocomplete="off"><button class="btn ghost sm" type="submit">'+s("apply")+'</button></form>'
 +'<div class="sum"><div><span>'+s("sub")+'</span><span>'+money(T.sub)+'</span></div>'+(T.disc?'<div><span>'+s("disc")+'</span><span>−'+money(T.disc)+'</span></div>':"")+'<div><span>'+s("dlv")+'</span><span>'+(T.fee?money(T.fee):(U.lang==="bn"?"ফ্রি":"Free"))+'</span></div><div class="tot"><span>'+s("total")+'</span><span>'+money(T.total)+'</span></div></div>'
 +'<button class="btn block" id="goCo">'+s("checkout")+'</button>';
 $("cpf").onsubmit=function(e){e.preventDefault();var c=$("cpi").value.trim().toUpperCase();if(!c){coupon="";drawBasket();return}var d=CONFIG.coupons&&CONFIG.coupons[c];if(!d||T.sub<(d.min||0)){U.toast(s("cpBad"));return}coupon=c;U.toast(s("cpOk"));drawBasket()};
 $("goCo").onclick=function(){openCheckout()}}
function badge(){var n=cnt(),T=totals();var b=$("cartN");b.textContent=n;b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump");
 $("mbT").textContent=n+" "+(n===1&&U.lang!=="bn"?"item":s("items"))+" · "+money(T.sub-T.disc);$("mbar").classList.toggle("on",n>0)}

/* ================= checkout ================= */
var step=1,F={name:"",phone:"",email:"",addr:"",note:"",day:0,slot:0,pay:"",trx:"",from:""},PA=[],lastOrder=null;
function payList(){PA=PAY.filter(function(m){return m.on!==false&&!/X/.test(m.num||m.info||"")&&(m.type!=="gateway"||m.url)});return PA}
function me(){return jget("kfm_me",{})}
function openCheckout(){if(!cnt())return;var m=me();["name","phone","email","addr"].forEach(function(k){if(m[k]&&!F[k])F[k]=m[k]});payList();if(!F.pay||!PA.some(function(x){return x.k===F.pay}))F.pay=PA[0]?PA[0].k:"";step=1;closeAll();drawCo();open($("co"))}
function slots(day){var h=new Date().getHours()+1;return HOW_SLOTS.map(function(x,i){return{i:i,l:fmt(x[0])+" – "+fmt(x[1]),ok:day===1||x[1]>h}})}
function fmt(h){var ap=h>=12?"pm":"am";return((h+11)%12+1)+" "+ap}
function drawCo(){var T=totals(),b=$("coB");$("coT").textContent=[s("c1"),s("c2"),s("c3")][step-1];
 var prog='<div class="prog">'+[1,2,3].map(function(i){return '<i class="'+(i<=step?"on":"")+'"></i>'}).join("")+'</div>';
 if(step===1){
  var sl=slots(F.day);if(!sl[F.slot]||!sl[F.slot].ok){var f=sl.filter(function(x){return x.ok})[0];if(f)F.slot=f.i;else{F.day=1;F.slot=0;sl=slots(1)}}
  b.innerHTML=prog+'<div class="seg">'+[["Delivery","mDel","mDelS"],["Express","mExp","mExpS"],["Pickup","mPick","mPickS"]].map(function(m){return '<button type="button" data-mode="'+m[0]+'" class="'+(co.mode===m[0]?"on":"")+'">'+s(m[1])+'<small>'+s(m[2])+'</small></button>'}).join("")+'</div>'
  +'<div class="two"><label class="f">'+s("name")+'<input class="in" id="fn" autocomplete="name" value="'+esc(F.name)+'"></label><label class="f">'+s("phone")+'<input class="in" id="fp" type="tel" inputmode="tel" autocomplete="tel" value="'+esc(F.phone)+'"></label></div>'
  +'<label class="f">'+s("email")+'<input class="in" id="fe" type="email" autocomplete="email" value="'+esc(F.email)+'"></label>'
  +(co.mode==="Pickup"?'':'<label class="f">'+s("addr")+'<textarea class="in" id="fa" rows="2" autocomplete="street-address">'+esc(F.addr)+'</textarea></label>')
  +(co.mode==="Express"?'':'<div class="two"><label class="f">'+s("day")+'<select class="in" id="fd"><option value="0"'+(F.day===0?" selected":"")+'>'+s("today")+'</option><option value="1"'+(F.day===1?" selected":"")+'>'+s("tmr")+'</option></select></label><label class="f">'+s("slot")+'<select class="in" id="fs">'+sl.map(function(x){return '<option value="'+x.i+'"'+(x.i===F.slot?" selected":"")+(x.ok?"":" disabled")+'>'+x.l+'</option>'}).join("")+'</select></label></div>')
  +'<label class="f">'+s("note")+'<textarea class="in" id="fx" rows="2">'+esc(F.note)+'</textarea></label><div class="err" id="err"></div><button class="btn block" id="n1">'+s("next")+'</button>';
  b.querySelectorAll("[data-mode]").forEach(function(x){x.onclick=function(){grab();co.mode=x.dataset.mode;drawCo()}});
  var fd=$("fd");if(fd)fd.onchange=function(){grab();F.day=+fd.value;drawCo()};
  $("n1").onclick=function(){grab();var e=$("err");
   if(!F.name.trim())return e.textContent=s("eName");if(!/^[0-9+\s-]{8,24}$/.test(F.phone.trim()))return e.textContent=s("ePhone");if(co.mode!=="Pickup"&&!F.addr.trim())return e.textContent=s("eAddr");step=2;drawCo()}}
 else if(step===2){var m=curPay();
  b.innerHTML=prog+'<div class="pays">'+PA.map(function(x){return '<button type="button" class="pay'+(x.k===F.pay?" on":"")+'" data-pay="'+x.k+'">'+(x.logo?'<img src="'+esc(x.logo)+'" alt="" onerror="this.outerHTML=\'<span class=pi>'+esc(x.en.charAt(0))+'</span>\'">':'<span class="pi">'+esc(x.en.charAt(0))+'</span>')+'<span><b>'+esc(U.lang==="bn"?x.bn:x.en)+'</b></span></button>'}).join("")+'</div>'
  +payExtra(m,T)+'<div class="seg" id="tips" style="grid-template-columns:repeat(4,1fr)">'+[0,20,50,100].map(function(v){return '<button type="button" data-tip="'+v+'" class="'+(co.tip===v?"on":"")+'">'+(v?"+"+money(v):"—")+'<small>'+s("tip")+'</small></button>'}).join("")+'</div>'
  +'<div class="err" id="err"></div><div class="row2"><button class="btn ghost" id="bk">'+s("back")+'</button><button class="btn" id="n2">'+s("next")+'</button></div>';
  b.querySelectorAll("[data-pay]").forEach(function(x){x.onclick=function(){grab();F.pay=x.dataset.pay;drawCo()}});
  b.querySelectorAll("[data-tip]").forEach(function(x){x.onclick=function(){grab();co.tip=+x.dataset.tip;drawCo()}});
  $("bk").onclick=function(){grab();step=1;drawCo()};
  $("n2").onclick=function(){grab();var e=$("err"),needs=m&&(m.type==="wallet"||m.type==="bank"||m.type==="gateway");
   if(needs){var id=F.trx.trim();if(!id)return e.textContent=s("eTrx");if(m.type==="wallet"&&!/^[A-Za-z0-9]{8,14}$/.test(id))return e.textContent=s("eTrxF");
    if(jget("kfm_orders",[]).some(function(h){return h.trx&&h.trx.toUpperCase()===id.toUpperCase()}))return e.textContent=s("eTrxD")}step=3;drawCo()}}
 else{var m2=curPay(),lines=Object.keys(cart).filter(function(k){return PM[k]});
  b.innerHTML=prog+'<div class="sum">'+lines.map(function(k){var p=PM[k];return '<div><span>'+cart[k]+' × '+esc(nm(p))+(p.sz?" · "+esc(CONFIG.sizes[p.sz][U.lang==="bn"?"bn":"en"]):"")+'</span><span>'+money(p.p*cart[k])+'</span></div>'}).join("")
  +'<div style="border-top:1px dashed var(--line);padding-top:8px"><span>'+s("sub")+'</span><span>'+money(T.sub)+'</span></div>'+(T.disc?'<div><span>'+s("disc")+'</span><span>−'+money(T.disc)+'</span></div>':"")+'<div><span>'+s("dlv")+' ('+esc(co.mode)+')</span><span>'+(T.fee?money(T.fee):(U.lang==="bn"?"ফ্রি":"Free"))+'</span></div>'+(T.tip?'<div><span>'+s("tip")+'</span><span>'+money(T.tip)+'</span></div>':"")+'<div class="tot"><span>'+s("total")+'</span><span>'+money(T.total)+'</span></div></div>'
  +'<div class="payinfo"><b>'+esc(F.name)+'</b> · '+esc(F.phone)+(co.mode==="Pickup"?"":'<br>'+esc(F.addr))+'<br>'+(co.mode==="Express"?s("mExpS"):esc(dayName()+", "+slots(F.day)[F.slot].l))+'<br>'+esc(m2?(U.lang==="bn"?m2.bn:m2.en):"")+(F.trx?" · "+esc(F.trx):"")+'</div>'
  +'<div class="err" id="err"></div><div class="row2"><button class="btn ghost" id="bk">'+s("back")+'</button><button class="btn" id="n3">'+s("place")+'</button></div>';
  $("bk").onclick=function(){step=2;drawCo()};$("n3").onclick=place}}
function dayName(){return F.day===0?s("today"):s("tmr")}
function curPay(){return PA.filter(function(x){return x.k===F.pay})[0]||null}
function payExtra(m,T){if(!m)return "";
 if(m.type==="wallet")return '<div class="payinfo">'+s("sendTo")+' <b>'+esc(U.lang==="bn"?m.bn:m.en)+'</b><big>'+esc(m.num)+'</big>'+s("amount")+': <b>'+money(T.total)+'</b></div><div class="two"><label class="f">'+s("trx")+'<input class="in" id="ft" autocomplete="off" value="'+esc(F.trx)+'"></label><label class="f">'+s("from")+'<input class="in" id="ff" inputmode="tel" value="'+esc(F.from)+'"></label></div>';
 if(m.type==="bank")return '<div class="payinfo">'+esc(m.info)+'<br>'+s("amount")+': <b>'+money(T.total)+'</b></div><label class="f">'+s("trx")+'<input class="in" id="ft" value="'+esc(F.trx)+'"></label>';
 if(m.type==="gateway")return '<div class="payinfo"><a class="btn mango sm" target="_blank" rel="noopener" href="'+esc((m.url||"").replace("{amount}",T.total))+'">'+esc(U.lang==="bn"?m.bn:m.en)+' · '+money(T.total)+'</a></div><label class="f">'+s("trx")+'<input class="in" id="ft" value="'+esc(F.trx)+'"></label>';
 return '<div class="payinfo">'+s("payHint")+'</div>'}
function grab(){var g=function(i){var e=$(i);return e?e.value:null},set=function(k,i){var v=g(i);if(v!==null)F[k]=v};
 set("name","fn");set("phone","fp");set("email","fe");set("addr","fa");set("note","fx");set("trx","ft");set("from","ff");var s2=g("fs");if(s2!==null)F.slot=+s2}
function place(){var T=totals();if(!T.cnt)return;var m=curPay(),needs=m&&(m.type==="wallet"||m.type==="bank"||m.type==="gateway"),btn=$("n3");btn.disabled=true;
 var no="KFM-"+Date.now().toString(36).slice(-5).toUpperCase(),keys=Object.keys(cart).filter(function(k){return PM[k]}).slice(0,70);
 var lines=keys.map(function(k){var p=PM[k];return cart[k]+" × "+p.en+(p.sz?" – "+CONFIG.sizes[p.sz].en:"")+" ("+(UNITS[p.u]||[p.u])[0]+") = "+money(p.p*cart[k])});
 var modeTxt=co.mode==="Pickup"?"Pickup from store":(co.mode==="Express"?"Express delivery":"Delivery"),when=co.mode==="Express"?"Express (about 60 min)":(F.day===0?"Today ":"Tomorrow ")+slots(F.day)[F.slot].l;
 var iso=new Date().toISOString(),payName=m?m.en:"";
 var o={type:"order",orderno:no,time:iso,name:F.name.trim().slice(0,120),email:F.email.trim().slice(0,160),phone:F.phone.trim(),mode:modeTxt,address:T.pick?"":F.addr.trim().slice(0,400),when:when.slice(0,80),payment:payName,trxid:needs?F.trx.trim().slice(0,80):"",paidfrom:(F.from||"").slice(0,40),items:lines.join("\n").slice(0,5900),total:T.total,discount:T.disc,tip:T.tip,coupon:coupon,note:(F.note||"").slice(0,400)};
 var rc={no:no,time:iso,mode:modeTxt,name:o.name,pay:payName,trx:o.trxid,sub:T.sub,disc:T.disc,fee:T.fee,tip:T.tip,total:T.total,when:when,lines:keys.map(function(k){var p=PM[k];return{q:cart[k],n:nm(p)+(p.sz?" – "+CONFIG.sizes[p.sz][U.lang==="bn"?"bn":"en"]:""),amt:p.p*cart[k]}})};
 var p1=KFM.addOrder(o);
 Promise.resolve(p1).then(function(){
  jset("kfm_me",{name:o.name,phone:o.phone,email:o.email,addr:F.addr});
  try{KFM.addCustomer({name:o.name,phone:o.phone,email:o.email,address:o.address,time:iso})}catch(e){}
  var h=jget("kfm_orders",[]);h.unshift({no:no,time:iso,trx:o.trxid,total:T.total,rc:rc,status:"Pending"});jset("kfm_orders",h.slice(0,25));
  lastOrder=rc;cart={};saveCart();coupon="";co.tip=0;F.trx="";F.from="";F.note="";renderGrid();renderDeals();badge();drawBasket();doneView(rc)
 }).catch(function(){btn.disabled=false;$("err").textContent=U.lang==="bn"?"অর্ডার পাঠানো যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।":"Could not send your order. Check your connection and try again."})}
function rcParts(d){var L=function(a,b){return a+" ".repeat(Math.max(1,34-a.length-b.length))+b},h=[],r=[];
 h.push("KANGAROO FRESH MART","Order "+d.no,new Date(d.time).toLocaleString([],{dateStyle:"short",timeStyle:"short"}),d.mode,d.when);
 r.push("--------------------------------");
 d.lines.forEach(function(l){r.push(L(l.q+" × "+l.n,money(l.amt)))});r.push("--------------------------------",L("Subtotal",money(d.sub)));
 if(d.disc)r.push(L("Discount","-"+money(d.disc)));r.push(L("Delivery",d.fee?money(d.fee):"Free"));if(d.tip)r.push(L("Rider tip",money(d.tip)));
 r.push(L("TOTAL",money(d.total)),"","Paid by: "+d.pay+(d.trx?" · "+d.trx:""));return{head:h.join("\n"),body:r.join("\n")}}
function rcText(d){var p=rcParts(d);return p.head+"\n"+p.body}
/* QR: scanning it opens receipt.html on the phone with this exact receipt inside */
function b64(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function rcUrl(d){var base=location.href.replace(/[#?].*$/,"").replace(/[^\/]*$/,"")+"receipt.html#";
 var o={n:d.no,t:d.time,m:d.mode,w:d.when,c:d.name,p:d.pay,x:d.trx,l:d.lines.map(function(l){return[l.q,l.n,l.amt]}),s:d.sub,d:d.disc,f:d.fee,k:d.tip,T:d.total},u=base+b64(o);
 if(u.length>900){o.p="";o.l=o.l.map(function(l){return[l[0],l[1].slice(0,16),l[2]]});u=base+b64(o)}
 if(u.length>1500){o.l=[[d.lines.length,"items",d.sub]];u=base+b64(o)}return u}
function qrSvg(text){try{var q=qrcode(0,"L");q.addData(text);q.make();return q.createSvgTag({cellSize:4,margin:12,scalable:true})}catch(e){return ""}}
function doneView(d){$("coT").textContent=s("placed");var P=rcParts(d),qr=kfmSiteUrl()?qrSvg(kfmSiteUrl()):"";
 $("coB").innerHTML='<div class="done"><div class="ok"><svg viewBox="0 0 24 24" class="ic"><path d="M5 13l4 4L19 7"/></svg></div><h3>'+s("placed")+'</h3><div class="ono">'+esc(d.no)+'</div><p class="mut">'+s("placedP")+'</p></div>'
 +'<div class="rcpt" id="rcp"><div class="rh"><pre>'+esc(P.head)+'</pre>'+(qr?'<figure class="qr">'+qr+'<figcaption>'+s("scan")+'</figcaption></figure>':"")+'</div><pre class="rb">'+esc(P.body)+'</pre>'+'</div>'
 +'<div class="row2" style="flex-wrap:wrap"><a class="btn mango" id="dWa" target="_blank" rel="noopener">'+s("wa")+'</a><button class="btn ghost" id="dPr">'+s("print")+'</button></div><div class="row2" style="margin-top:10px"><button class="btn ghost" id="dTr">'+s("track")+'</button><button class="btn" data-close>'+s("done")+'</button></div>';
 $("dWa").href="https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(rcText(d));
 $("dPr").onclick=function(){var w=window.open("","_blank","width=440,height=700");if(!w)return;w.document.write('<meta name=viewport content="width=device-width"><div style="font:14px/1.5 monospace;padding:16px;max-width:420px"><div style="display:flex;justify-content:space-between;gap:12px"><pre style="margin:0;white-space:pre-wrap">'+esc(P.head)+'</pre><div style="width:110px;flex:none">'+qr+'</div></div><pre style="margin:0;white-space:pre-wrap">'+esc(P.body)+'</pre>'+'</div>');w.document.close();w.focus();setTimeout(function(){w.print()},300)};
 $("dTr").onclick=function(){closeAll();openOrders()}}

/* ================= my orders ================= */
var STAT_ORDER=["Pending","Paid","Delivered"];
function openOrders(){drawOrders();open($("od"));checkStatus()}
function drawOrders(){var h=jget("kfm_orders",[]);
 $("odB").innerHTML=h.length?h.map(function(o){var st=o.status||"Pending",i=Math.max(0,STAT_ORDER.indexOf(st));
  return '<div class="ord"><div class="top"><b>'+esc(o.no)+'</b><span class="st '+esc(st)+'">'+esc(S[st]?s(st):st)+'</span></div><small class="mut">'+new Date(o.time).toLocaleString()+' · '+money(o.total)+'</small>'+(o.note?'<p style="margin:8px 0 0">'+esc(o.note)+'</p>':"")+(o.rc?'<button class="btn ghost sm" style="margin-top:10px" data-rcv="'+esc(o.no)+'">'+s("rcpB")+'</button>':"")
  +(st==="Cancelled"?"":'<div class="track">'+STAT_ORDER.map(function(x,j){return '<i class="'+(j<=i?"on":"")+'"></i>'}).join("")+'</div>')+'</div>'}).join(""):'<p class="mut">'+s("ordNone")+'</p>'}
function checkStatus(){var h=jget("kfm_orders",[]);if(!h.length||!KFM.statuses)return;
 KFM.statuses(h.map(function(x){return x.no})).then(function(r){var ch=false;h.forEach(function(o){var v=r[o.no];if(v&&v.s&&(v.s!==o.status||(v.n||"")!==(o.note||""))){o.status=v.s;o.note=v.n||"";ch=true}});if(ch){jset("kfm_orders",h);if($("od").classList.contains("on"))drawOrders()}}).catch(function(){})}

/* ================= events ================= */
var gate=$("gate");
function enter(){if(!gate||gate.classList.contains("up"))return;gate.classList.add("up");document.body.classList.remove("gated");try{sessionStorage.setItem("kfm_in","1")}catch(e){}setTimeout(function(){gate.style.display="none"},1100)}
if(gate&&!document.documentElement.classList.contains("entered")){document.body.classList.add("gated");$("gateGo").focus&&$("gateGo").focus({preventScroll:true})}
$("gateGo").onclick=enter;$("gateSkip").onclick=enter;
gate.querySelectorAll("[data-gl]").forEach(function(b){b.classList.toggle("on",b.dataset.gl===U.lang);b.onclick=function(){U.setLang(b.dataset.gl)}});
var ty;gate.addEventListener("touchstart",function(e){ty=e.touches[0].clientY},{passive:true});gate.addEventListener("touchend",function(e){if(ty-e.changedTouches[0].clientY>50)enter()});
gate.addEventListener("wheel",function(e){if(e.deltaY>10)enter()},{passive:true});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){if(gate&&!gate.classList.contains("up")&&getComputedStyle(gate).display!=="none")enter();else closeAll()}});

document.addEventListener("click",function(e){var t=e.target.closest("[data-add],[data-inc],[data-dec],[data-sz],[data-cat],[data-rm],[data-hero],[data-copy],[data-close],[data-rcv]");if(!t)return;
 if(t.dataset.add){setQty(t.dataset.add,1);U.toast(s("added"))}
 else if(t.dataset.inc)setQty(t.dataset.inc,(cart[t.dataset.inc]||0)+1);
 else if(t.dataset.dec)setQty(t.dataset.dec,(cart[t.dataset.dec]||0)-1);
 else if(t.dataset.rm)setQty(t.dataset.rm,0);
 else if(t.dataset.sz){var a=t.dataset.sz.split("|");SEL[a[0]]=a[1];refreshCard(a[0])}
 else if(t.dataset.hero){setQty(t.dataset.hero,(cart[t.dataset.hero]||0)+1);U.toast(s("added"))}
 else if(t.dataset.copy){try{navigator.clipboard.writeText(t.dataset.copy)}catch(x){}U.toast(s("copied")+": "+t.dataset.copy)}
 else if(t.dataset.rcv){var oo=jget("kfm_orders",[]).filter(function(x){return x.no===t.dataset.rcv})[0];if(oo&&oo.rc){closeAll();doneView(oo.rc);open($("co"))}}
 else if(t.dataset.close!==undefined)closeAll();
 else if(t.dataset.cat){cat=t.dataset.cat;limit=24;renderAisles();renderGrid();if(t.tagName==="A")setTimeout(function(){$("shop").scrollIntoView({behavior:"smooth"})},0)}});
$("scrim").onclick=closeAll;$("dClose").onclick=closeAll;
document.addEventListener("click",function(e){if(e.target.id==="cartBtn"||e.target.closest("#cartBtn"))openBasket();if(e.target.closest("#ordBtn"))openOrders()});
$("mbar").onclick=openBasket;
$("fq").oninput=function(){q=this.value;limit=24;renderGrid()};
$("sort").onchange=function(){sortBy=this.value;renderGrid()};
$("more").onclick=function(){limit+=24;renderGrid()};
$("hs").onsubmit=function(e){e.preventDefault();q=$("hq").value;$("fq").value=q;cat="all";limit=24;renderAisles();renderGrid();$("shop").scrollIntoView({behavior:"smooth"})};
$("rform").onsubmit=function(e){e.preventDefault();var b=$("rfb");b.disabled=true;
 Promise.resolve(KFM.addReview({name:$("rn").value.trim().slice(0,80),rating:+$("rr").value,comment:$("rc").value.trim().slice(0,800),time:new Date().toISOString(),type:"review"})).then(function(){$("rform").reset();U.toast(s("rfOk"))}).catch(function(){U.toast("!")}).then(function(){b.disabled=false})};
$("vChat").onclick=function(){window.KFMChat&&KFMChat.open()};
addEventListener("scroll",function(){$("fabUp").classList.toggle("show",scrollY>900)},{passive:true});
$("fabUp").onclick=function(){scrollTo({top:0,behavior:"smooth"})};

/* hero word swap */
var WORDS=[["vegetables","সবজি"],["fruit","ফল"],["fish","মাছ"],["dairy","দুধ-ডিম"],["groceries","বাজার"]],wi=0;
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)setInterval(function(){var e=$("swap");e.style.transition="opacity .2s, transform .2s";e.style.opacity=0;e.style.transform="translateY(-.15em)";setTimeout(function(){wi=(wi+1)%WORDS.length;e.textContent=WORDS[wi][U.lang==="bn"?1:0];e.style.transform="translateY(.15em)";requestAnimationFrame(function(){e.style.opacity=1;e.style.transform="none"})},210)},2600);

/* ================= store sync ================= */
function applyStore(st){var x=st.settings||{};
 ["deliveryFee","freeOver","expressFee","openHour","closeHour"].forEach(function(k){if(x[k]!==undefined&&x[k]!=="")CONFIG[k]=+x[k]});
 ["whatsapp","phone","address","hours"].forEach(function(k){if(x[k])CONFIG[k]=x[k]});
 ["facebook","instagram","tiktok","youtube","x","telegram"].forEach(function(k){if(x[k]!==undefined)CONFIG.social[k]=x[k]});
 HERO=st.hero||{};CONFIG.announce=x.announce||"";CONFIG.offer=st.offer||null;if(st.coupons)CONFIG.coupons=st.coupons;CONFIG.reviews=st.reviews||CONFIG.reviews||[];
 var pm=function(k){return PAY.filter(function(m){return m.k===k})[0]};
 if(x.nagad){CONFIG.nagad=x.nagad;pm("nagad").num=x.nagad}
 ["bkash","rocket","upay"].forEach(function(k){if(x[k]&&pm(k))pm(k).num=x[k]});
 if(x.bank&&pm("bank"))pm("bank").info=x.bank;
 var cp=PAY.filter(function(m){return m.type==="gateway"})[0];if(cp&&x.cardPayUrl)cp.url=x.cardPayUrl;
 rebuild(st);payList();U.fill();fullRender()}
function fullRender(){renderStatic();renderHero();renderAisles();renderGrid();renderDeals();drawBasket();badge();U.apply();gate.querySelectorAll("[data-gl]").forEach(function(b){b.classList.toggle("on",b.dataset.gl===U.lang)});
 if($("co").classList.contains("on")&&step<4&&lastOrder===null)drawCo()}
U.onLang=function(){WORDS[wi]&&($("swap").textContent=WORDS[wi][U.lang==="bn"?1:0]);fullRender()};
KFM.onStore(applyStore);
rebuild({});payList();fullRender();
try{var qs=new URLSearchParams(location.search);if(qs.get("q")){q=qs.get("q");$("fq").value=q;renderGrid()}if(qs.has("orders"))setTimeout(openOrders,400)}catch(e){}
KFM.start();setTimeout(checkStatus,1500);setInterval(checkStatus,45000);
document.addEventListener("visibilitychange",function(){if(!document.hidden)checkStatus()});

/* for the chat module */
window.KFMShop={products:function(){return PRODUCTS},price:function(id){var p=PM[PM[id]&&PM[id].sizes?id+"|m":id];return p?p.p:null},name:nm,unit:function(p){return (UNITS[p.u]||[p.u||"",p.u||""])[U.lang==="bn"?1:0]},money:money,
 orders:function(){return jget("kfm_orders",[])},openProduct:function(id){closeAll();var p=PM[id];if(!p)return;q=nm(p);$("fq").value=q;cat="all";renderAisles();renderGrid();$("shop").scrollIntoView({behavior:"smooth"})},pic:pic,hue:hue};
})();
