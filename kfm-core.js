/* Shared by index.html and admin.html. Cloud = Firebase Realtime Database REST API. Local = this browser's storage. */
(function(){
const C=window.KFM_CONFIG||{},DB=(C.firebaseUrl||"").replace(/\/$/,""),cloud=!!DB,LS=localStorage;
const bc="BroadcastChannel"in window?new BroadcastChannel("kfm"):null;
const jget=(k,d)=>{try{const v=JSON.parse(LS.getItem(k));return v==null?d:v}catch(e){return d}};
const jset=(k,v)=>{try{LS.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
let token=sessionStorage.getItem("kfm_tok")||"";
const url=(p,auth)=>DB+"/"+p+".json"+(auth&&token?"?auth="+encodeURIComponent(token):"");
async function req(m,p,body,auth,retry){const r=await fetch(url(p,auth),{method:m,cache:"no-store",headers:{"Content-Type":"application/json"},body:body===undefined?undefined:JSON.stringify(body)});
 if(r.status===401&&auth&&!retry&&sessionStorage.getItem("kfm_rt")){await K.refresh();return req(m,p,body,auth,1)}
 if(!r.ok){const e=new Error(r.status===401||r.status===403?"PERMISSION":"HTTP "+r.status);e.status=r.status;throw e}return r.json()}
const list=o=>Object.keys(o||{}).map(k=>Object.assign({id:k},o[k]));
const subs=[];let last="";
const K={mode:cloud?"cloud":"local",
 cache:()=>jget("kfmx_store",{}),
 async store(){if(!cloud)return jget("kfmx_store",{});const s=(await req("GET","store"))||{};jset("kfmx_store",s);return s},
 async saveStore(s){s.updated=Date.now();if(cloud)await req("PUT","store",s,true);jset("kfmx_store",s);bc&&bc.postMessage("store")},
 onStore(f){subs.push(f)},
 start(){const fire=async()=>{try{const s=await K.store(),j=JSON.stringify(s);if(j!==last){last=j;subs.forEach(f=>f(s))}}catch(e){}};
  fire();if(cloud){setInterval(fire,8000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)fire()})}
  else{bc&&(bc.onmessage=fire);addEventListener("storage",e=>{if(e.key==="kfmx_store"||e.key==="kfmx_ph")fire()})}},
 async photo(id){if(cloud)return req("GET","photos/"+id);return jget("kfmx_ph",{})[id]||null},
 async putPhoto(id,d){if(cloud)await req("PUT","photos/"+id,d,true);else{const p=jget("kfmx_ph",{});p[id]=d;jset("kfmx_ph",p)}bc&&bc.postMessage("store")},
 async addOrder(o){o=Object.assign({status:"Pending",created:Date.now()},o);if(cloud)return req("POST","orders",o);const a=jget("kfmx_orders",[]);o.id="L"+Date.now();a.push(o);jset("kfmx_orders",a)},
 async addCustomer(c){c=Object.assign({created:Date.now()},c);delete c.type;if(cloud)return req("POST","customers",c);const a=jget("kfmx_cust",[]);c.id="C"+Date.now();a.push(c);jset("kfmx_cust",a)},
  async customers(){if(cloud)return list(await req("GET","customers",undefined,true));return jget("kfmx_cust",[])},
  async notes(){if(cloud)return (await req("GET","customerNotes",undefined,true))||{};return jget("kfmx_cnotes",{})},
  async setNote(k,t){k=String(k).replace(/[.#$\[\]\/]/g,"_");if(cloud)return t?req("PUT","customerNotes/"+encodeURIComponent(k),{t:t,u:Date.now()},true):req("DELETE","customerNotes/"+encodeURIComponent(k),undefined,true);const m=jget("kfmx_cnotes",{});if(t)m[k]={t:t};else delete m[k];jset("kfmx_cnotes",m)},
  async orders(){if(cloud)return list(await req("GET","orders",undefined,true));return jget("kfmx_orders",[])},
 async setOrder(id,patch){if(cloud)return req("PATCH","orders/"+id,patch,true);const a=jget("kfmx_orders",[]),o=a.find(x=>x.id===id);if(o)Object.assign(o,patch);jset("kfmx_orders",a)},
 async setStatus(no,s,n){const v={s,n:n||"",t:Date.now()};if(cloud)return req("PUT","orderStatus/"+encodeURIComponent(no),v,true);const m=jget("kfmx_ost",{});m[no]=v;jset("kfmx_ost",m)},
 async statuses(nos){if(!cloud){const m=jget("kfmx_ost",{}),r={};nos.forEach(n=>{if(m[n])r[n]=m[n]});return r}const r={};await Promise.all(nos.slice(0,20).map(async n=>{try{const v=await req("GET","orderStatus/"+encodeURIComponent(n));if(v&&v.s)r[n]=v}catch(e){}}));return r},
 async addReview(r){r=Object.assign({created:Date.now()},r);if(cloud)return req("POST","reviewsPending",r);const a=jget("kfmx_revp",[]);r.id="R"+Date.now();a.push(r);jset("kfmx_revp",a)},
 async pending(){if(cloud)return list(await req("GET","reviewsPending",undefined,true));return jget("kfmx_revp",[])},
 async delPending(id){if(cloud)return req("DELETE","reviewsPending/"+id,undefined,true);jset("kfmx_revp",jget("kfmx_revp",[]).filter(x=>x.id!==id))},
 isAdmin:()=>cloud?!!token:sessionStorage.getItem("kfm_admin")==="1",
 async login(a,b){
  if(!cloud){if(!C.localPin)throw new Error("Set localPin in kfm-config.js first");if(a!==C.localPin)throw new Error("Wrong PIN");sessionStorage.setItem("kfm_admin","1");return}
  const r=await fetch((C.identityUrl||"https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword")+"?key="+encodeURIComponent(C.apiKey||"x"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:a,password:b,returnSecureToken:true})});
  const d=await r.json();if(!r.ok||!d.idToken)throw new Error("Wrong email or password");
  token=d.idToken;sessionStorage.setItem("kfm_tok",token);sessionStorage.setItem("kfm_rt",d.refreshToken||"");setTimeout(K.refresh,Math.max(60,(+d.expiresIn||3600)-120)*1000)},
 async refresh(){const rt=sessionStorage.getItem("kfm_rt");if(!rt||!cloud)return;try{const r=await fetch((C.tokenUrl||"https://securetoken.googleapis.com/v1/token")+"?key="+encodeURIComponent(C.apiKey||"x"),{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"grant_type=refresh_token&refresh_token="+encodeURIComponent(rt)});const d=await r.json();if(d.id_token){token=d.id_token;sessionStorage.setItem("kfm_tok",token);setTimeout(K.refresh,3000*1000)}}catch(e){}},
 logout(){token="";sessionStorage.clear()}
};
window.KFM=K;
})();