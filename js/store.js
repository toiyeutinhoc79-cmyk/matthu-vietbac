/* Tài khoản và lưu trữ: Google Sheets (qua Apps Script) hoặc lưu trên máy */
const CFG=window.MTVB_CONFIG||{};
const Store=(()=>{
 const remote=/^https:\/\/script\.google(usercontent)?\.com\//.test(CFG.sheetUrl||"")&&(()=>{try{return window.top===window}catch(e){return false}})(); // trong khung xem của Claude: lưu trên máy
 const ls={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
 const hash=async(u,p)=>{const s="mtvb|"+u+"|"+p;if(window.crypto&&crypto.subtle){const h=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,"0")).join("")}let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return "x"+h.toString(16)};
 const call=async(action,payload)=>{const r=await fetch(CFG.sheetUrl,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(Object.assign({action},payload))});const j=await r.json();if(!j.ok)throw new Error(j.error||"Máy chủ báo lỗi");return j};
 let user=ls.get("mtvb_session",null);
 const ACC="mtvb_accounts";
 const pub=u=>({username:u.username,name:u.name,role:u.role,school:u.school||"",cls:u.cls||""});
 const check=i=>{const u=String(i.username||"").trim().toLowerCase();if(!/^[a-z0-9_.]{3,30}$/.test(u))throw new Error("Tên đăng nhập 3–30 kí tự: chữ không dấu, số, dấu chấm hoặc gạch dưới.");if(String(i.password||"").length<6)throw new Error("Mật khẩu cần ít nhất 6 kí tự.");return u};
 return{
  mode:()=>remote?"sheet":"local",
  user:()=>user,
  async register(i){const u=check(i);if(!String(i.name||"").trim())throw new Error("Vui lòng nhập họ tên.");const h=await hash(u,i.password);const info={username:u,name:i.name.trim().slice(0,60),role:i.role,school:(i.school||"").slice(0,80),cls:(i.cls||"").slice(0,20)};
   if(remote){const j=await call("register",Object.assign({hash:h},info));user=Object.assign(pub(j.user),{h})}
   else{const a=ls.get(ACC,{});if(a[u])throw new Error("Tên đăng nhập này đã có người dùng.");a[u]=Object.assign({h,created:new Date().toISOString()},info);ls.set(ACC,a);user=Object.assign(pub(info),{h})}
   ls.set("mtvb_session",user);return{user,progress:null}},
  async login(name,pw){const u=String(name||"").trim().toLowerCase();const h=await hash(u,pw);
   if(remote){const j=await call("login",{username:u,hash:h});user=Object.assign(pub(j.user),{h});ls.set("mtvb_session",user);return{user,progress:j.progress||null}}
   const a=ls.get(ACC,{});if(!a[u]||a[u].h!==h)throw new Error("Sai tên đăng nhập hoặc mật khẩu.");user=Object.assign(pub(a[u]),{h});ls.set("mtvb_session",user);return{user,progress:null}},
  logout(){user=null;ls.set("mtvb_session",null)},
  async progress(rec){if(!user||!remote)return;try{await call("progress",Object.assign({username:user.username,hash:user.h},rec))}catch(e){console.warn(e)}},
  async board(){if(!remote)return null;return(await call("board",{}))},
  async vote(o){if(!remote||!user)return null;return call("vote",Object.assign({username:user.username,hash:user.h},o))},
  async votes(t){if(!remote)return null;return(await call("votes",{topic:t})).counts},
  async submit(o){if(!remote)return null;if(!user)throw new Error("Hãy đăng nhập để gửi bài.");return call("submit",Object.assign({username:user.username,hash:user.h},o))},
  async tally(t){if(!remote)return null;return(await call("votes",{topic:t})).map||{}},
  async review(o){if(remote)return(await call("review",o)).id;const a=ls.get("mtvb_reviews",[]);const id="DG"+Date.now().toString().slice(-6);a.unshift(Object.assign({id,at:new Date().toISOString(),mine:1},o));ls.set("mtvb_reviews",a);return id},
  async reviews(){if(!remote)return null;return(await call("reviews",{})).reviews},
  myReviews(){return ls.get("mtvb_reviews",[])},
  async react(kind,device){if(!remote)return null;return call("react",{kind,device})},
  async visit(device){if(!remote)return null;return call("visit",{device})},
  async publicStats(){if(!remote)return null;return call("publicStats",{})},
  async reactions(){if(!remote)return null;return call("reactions",{})},
  async survey(o){if(remote)return call("survey",{answers:JSON.stringify(o.answers),comment:o.comment});const a=ls.get("mtvb_survey",[]);a.unshift(Object.assign({at:new Date().toISOString()},o));ls.set("mtvb_survey",a);return 1},
  mySurveys(){return ls.get("mtvb_survey",[])},
  async surveyStats(){if(!remote)return null;return call("surveyStats",{})},
  async admin(action,o){if(!remote)throw new Error("Trang quản trị chỉ dùng trên website đã kết nối Google Sheets.");return call(action,o)},
  async works(){if(!remote)return null;return(await call("works",{})).works},
  async order(o){if(remote){const j=await call("order",Object.assign({username:user?user.username:""},o));return j.orderId}const a=ls.get("mtvb_orders",[]);const id="MT"+Date.now().toString().slice(-6);a.push(Object.assign({id,at:new Date().toISOString(),username:user?user.username:""},o));ls.set("mtvb_orders",a);return id}
 };
})();
