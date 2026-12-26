/* Số liệu thật: ghi lượt truy cập (mỗi máy 1 lần/ngày) và hiện khung "App đang được dùng thật" từ Google Sheets */
const Live=(()=>{
 const dev=()=>{let d=localStorage.getItem("mtvb_dev");if(!d){d=Math.random().toString(36).slice(2,12);try{localStorage.setItem("mtvb_dev",d)}catch(e){}}return d};
 const day=()=>new Date().toLocaleDateString("sv",{timeZone:"Asia/Ho_Chi_Minh"});
 let data=null,wait=null;
 const visit=()=>{if(Store.mode()!=="sheet")return;try{if(localStorage.getItem("mtvb_visit")===day())return;localStorage.setItem("mtvb_visit",day())}catch(e){return}
  Store.visit(dev()).catch(()=>{try{localStorage.removeItem("mtvb_visit")}catch(e){}})};
 const get=()=>wait||(wait=Store.publicStats().then(d=>{data=d&&d.ok!==false&&typeof d.visits==="number"?d:null;return data}).catch(()=>null));
 const fmt=n=>Number(n||0).toLocaleString("vi-VN");
 const render=async el=>{if(!el)return;if(Store.mode()!=="sheet"){el.innerHTML="";return}
  const d=await get();if(!d){el.innerHTML="";return}
  const it=[["eye",d.visits,"lượt truy cập",d.today?fmt(d.today)+" lượt hôm nay":""],["users",d.visitors,"máy đã dùng app",""],["user",d.accounts,"tài khoản đăng kí",""],["flag",d.plays,"lượt chơi trạm",d.stamps?fmt(d.stamps)+" con dấu đã trao":""],["bag",d.orders,"đơn Trà Mật thư",d.delivered?fmt(d.delivered)+" đơn đã giao":""],["star",d.reviews,"đánh giá của khách",""],["check",d.surveys,"phiếu khảo sát",""]].filter(x=>x[1]>0);
  if(!it.length){el.innerHTML="";return}
  const since=d.since?new Date(d.since).toLocaleDateString("vi-VN"):"";
  el.innerHTML=`<div class="live rv in"><div class="liveh"><span class="ldot"></span><b>App đang được dùng thật</b><small>Số liệu đếm tự động từ Google Sheets${since?", tính từ "+since:""}</small></div><div class="lgrid">${it.map(x=>`<div class="lit">${ic(x[0],20)}<b>${fmt(x[1])}</b><span>${x[2]}</span>${x[3]?`<small>${x[3]}</small>`:""}</div>`).join("")}</div></div>`};
 return{visit,render};
})();
window.Live=Live;
