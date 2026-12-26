/* TRANG QUẢN TRỊ (#quan-tri)
   Đăng nhập bằng tên và mật khẩu quản trị. Máy chủ Apps Script kiểm tra mật khẩu, nên mã nguồn công khai không chứa mật khẩu.
   Thông tin đăng nhập chỉ giữ trong phiên (đóng tab là thoát). */
const Admin=(()=>{
 const KEY="mtvb_admin";let cred=null,data=null,tab="don",only=true;
 try{cred=JSON.parse(sessionStorage.getItem(KEY))}catch(e){}
 const ST=["Mới","Chờ xác nhận chuyển khoản","Đã nhận tiền","Đang giao","Đã giao","Đã hủy"];
 const tm=x=>{const d=new Date(x);return isNaN(d)?"":d.toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit",year:"numeric"})};
 const req=(action,o)=>Store.admin(action,Object.assign({adminUser:cred.u,adminPass:cred.p},o||{}));
 let root=null;
 const login=(msg)=>{root.innerHTML=`<div class="band admhero"><div class="wrap"><span class="kick">Dành cho giáo viên phụ trách</span><h1>Trang quản trị</h1><p class="lead">Xem đơn hàng, duyệt đánh giá, bài của học sinh và số liệu khảo sát.</p></div></div>
  <div class="band"><div class="wrap"><form class="admlog" id="admF" autocomplete="off"><div class="admic">${ic("shield",30)}</div><h2>Đăng nhập quản trị</h2>
  ${Store.mode()!=="sheet"?`<p class="note">Trang quản trị chỉ dùng được trên website đã kết nối Google Sheets: <a href="${esc((window.MTVB_CONFIG||{}).appUrl||"")}#quan-tri" target="_blank" rel="noopener">mở website</a>.</p>`:""}
  <label for="admU">Tên đăng nhập</label><input id="admU" required autocapitalize="none" value="">
  <label for="admP">Mật khẩu</label><input id="admP" type="password" required>
  <p class="err" id="admE">${esc(msg||"")}</p><button class="btn big" style="width:100%" ${Store.mode()!=="sheet"?"disabled":""}>${ic("arrow",20)} Đăng nhập</button>
  <p class="note">Nhập sai 5 lần, trang tạm khóa 10 phút. Đóng tab trình duyệt là tự đăng xuất.</p></form></div></div>`;
  $("#admF").onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector(".btn");b.disabled=true;$("#admE").textContent="Đang kiểm tra…";
   cred={u:$("#admU").value.trim(),p:$("#admP").value};
   try{await req("adminLogin");sessionStorage.setItem(KEY,JSON.stringify(cred));FX.play("ok");load()}
   catch(err){cred=null;$("#admE").textContent=err.message;FX.play("no");b.disabled=false}}};
 const card=(n,t,s,c)=>`<div class="admst" style="--c:${c}"><b>${n}</b><span>${t}</span>${s?`<small>${s}</small>`:""}</div>`;
 const draw=()=>{const s=data.stats,r=s.roles||{};
  const tabs=[["don","Đơn hàng",s.pending],["dg","Đánh giá",s.reviewsWait],["tp","Bài học sinh",s.worksWait],["tk","Tài khoản",0],["ks","Khảo sát",0]];
  root.innerHTML=`<div class="band admhero"><div class="wrap"><div class="admtop"><div><span class="kick">Trang quản trị</span><h1>Xin chào cô ${esc((window.MTVB_CONFIG||{}).phoneName||"")}</h1><p class="lead">Số liệu thật từ Google Sheets, cập nhật lúc ${tm(new Date())}.</p></div>
   <div class="row"><button class="btn alt" id="admR">${ic("refresh",18)} Làm mới</button>${data.sheetUrl?`<a class="btn alt" href="${esc(data.sheetUrl)}" target="_blank" rel="noopener">${ic("grid",18)} Mở bảng tính</a>`:""}<button class="btn alt" id="admX">${ic("logout",18)} Đăng xuất</button></div></div>
   <div class="admgrid">${s.visits!=null?card(s.visits,"Lượt truy cập",(s.visitors||0)+" máy khác nhau","#0e7490"):""}${card(s.accounts,"Tài khoản",Object.entries(r).map(([k,v])=>k+": "+v).join(" · "),"#1d5c34")}${card(s.orders,"Đơn hàng",s.pending+" đơn chờ xử lí","#b8322a")}${card(vnd(s.revenue),"Đã nhận tiền","đơn đã nhận tiền, đang giao, đã giao","#d97706")}
   ${card(s.plays,"Lượt chơi trạm",s.stamps+" con dấu đã trao","#2563eb")}${card(s.surveys,"Phiếu khảo sát","","#7c3aed")}${card(s.reviewsWait+s.worksWait,"Chờ duyệt",s.reviewsWait+" đánh giá · "+s.worksWait+" bài","#0f766e")}${card(s.likes+" / "+s.shares,"Thích / chia sẻ","","#be185d")}</div></div></div>
   <div class="band"><div class="wrap"><div class="admtabs">${tabs.map(([k,t,n])=>`<button class="${tab===k?"on":""}" data-t="${k}">${t}${n?` <em>${n}</em>`:""}</button>`).join("")}</div><div id="admB"></div></div></div>`;
  $("#admR").onclick=()=>load();$("#admX").onclick=()=>{sessionStorage.removeItem(KEY);cred=null;data=null;login("Đã đăng xuất.")};
  root.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{tab=b.dataset.t;FX.play("click");draw()});
  body()};
 const sel=(sheet,id,cur,opts)=>`<select data-set="${sheet}" data-id="${esc(id)}">${opts.map(o=>`<option ${o===cur?"selected":""}>${o}</option>`).join("")}${opts.includes(cur)||!cur?"":`<option selected>${esc(cur)}</option>`}</select>`;
 const okBtns=(sheet,id,ok)=>`<div class="row admok"><span class="apill ${ok==="Có"?"g":ok==="Không"?"r":"y"}">${ok==="Có"?"Đang hiện":ok==="Không"?"Đã ẩn":"Chờ duyệt"}</span>${ok!=="Có"?`<button class="btn sm2" data-ap="${sheet}" data-id="${esc(id)}" data-v="Có">${ic("check",16)} Duyệt, cho hiện</button>`:""}${ok!=="Không"?`<button class="btn alt sm2" data-ap="${sheet}" data-id="${esc(id)}" data-v="Không">Ẩn</button>`:""}</div>`;
 const body=()=>{const el=$("#admB");const wait=o=>o.ok!=="Có"&&o.ok!=="Không";
  if(tab==="don"){const L=data.orders.filter(o=>!only||o.status==="Mới"||o.status==="Chờ xác nhận chuyển khoản");
   el.innerHTML=`<label class="ck"><input type="checkbox" id="admOnly" ${only?"checked":""}> Chỉ hiện đơn chờ xử lí</label>${L.length?`<div class="admlist">${L.map(o=>`<div class="admit"><div class="admh"><b>${esc(o.id)}</b><span>${tm(o.at)}</span>${sel("DonHang",o.id,o.status,ST)}</div>
    <p><b>${esc(o.name||"Khách")}</b>${o.phone?` · <a href="tel:${esc(o.phone.replace(/\D/g,""))}">${esc(o.phone)}</a>`:""} · ${esc(o.way||"")}${o.address?" · "+esc(o.address):""}</p><p>${esc(o.items)}</p><p class="admtot">${vnd(o.total)}${o.note?` <small>${esc(o.note)}</small>`:""}</p></div>`).join("")}</div>`:`<p class="empty2">Không có đơn ${only?"chờ xử lí":"nào"}.</p>`}`;
   $("#admOnly").onchange=e=>{only=e.target.checked;body()}}
  if(tab==="dg"){const L=data.reviews.slice().sort((a,b)=>wait(b)-wait(a));el.innerHTML=L.length?`<div class="admlist">${L.map(o=>`<div class="admit"><div class="admh"><b>${esc(o.name)}</b><span>${tm(o.at)} · về ${esc(o.about)}</span><span class="stars">${"★".repeat(o.stars)}${"☆".repeat(5-o.stars)}</span></div><p>${esc(o.content)}</p>${okBtns("DanhGia",o.id,o.ok)}</div>`).join("")}</div>`:`<p class="empty2">Chưa có đánh giá nào.</p>`}
  if(tab==="tp"){const L=data.works.slice().sort((a,b)=>wait(b)-wait(a));el.innerHTML=L.length?`<div class="admlist">${L.map(o=>`<div class="admit"><div class="admh"><b>${esc(o.title||o.kind)}</b><span>${esc(o.author)} · lớp ${esc(o.cls)} · ${tm(o.at)}</span></div><p class="pre">${esc(o.content)}</p>${okBtns("TacPham",o.id,o.ok)}</div>`).join("")}</div>`:`<p class="empty2">Chưa có bài nào học sinh gửi.</p>`}
  if(tab==="tk"){el.innerHTML=data.accounts.length?`<p class="note">${data.stats.accounts} tài khoản, hiện 60 tài khoản mới nhất.</p><div class="admtbl"><table><tr><th>Họ tên</th><th>Vai trò</th><th>Trường · Lớp</th><th>Tên đăng nhập</th><th>Ngày tạo</th></tr>${data.accounts.map(a=>`<tr><td>${esc(a.name)}</td><td>${esc(a.role)}</td><td>${esc(a.school)}${a.cls?" · "+esc(a.cls):""}</td><td>${esc(a.user)}</td><td>${tm(a.at)}</td></tr>`).join("")}</table></div>`:`<p class="empty2">Chưa có tài khoản nào.</p>`}
  if(tab==="ks"){el.innerHTML=`<div id="admKs"></div>`;Survey.stats($("#admKs"))}
  el.querySelectorAll("[data-set]").forEach(s=>s.onchange=()=>set(s.dataset.set,s.dataset.id,s.value));
  el.querySelectorAll("[data-ap]").forEach(b=>b.onclick=()=>set(b.dataset.ap,b.dataset.id,b.dataset.v))};
 const set=async(sheet,id,value)=>{try{await req("adminSet",{sheet,id,value});toast("Đã lưu: "+value);FX.play("ok");
   const L=sheet==="DonHang"?data.orders:sheet==="DanhGia"?data.reviews:data.works;const o=L.find(x=>String(x.id)===String(id));if(o){if(sheet==="DonHang")o.status=value;else o.ok=value}
   load(true)}catch(err){toast(err.message);FX.play("no")}};
 const load=async(quiet)=>{if(!quiet)root.innerHTML=`<div class="band"><div class="wrap"><p class="note" style="text-align:center;padding:60px 0">Đang tải số liệu từ Google Sheets…</p></div></div>`;
  try{data=await req("adminData");draw()}catch(err){if(/mật khẩu|khóa|Chưa đặt/i.test(err.message)){sessionStorage.removeItem(KEY);cred=null;login(err.message)}else{if(data)draw();toast("Chưa tải được: "+err.message)}}};
 /* Đăng nhập từ ô đăng nhập chung của app (tên Admin) */
 const signIn=async(u,p)=>{cred={u,p};try{await req("adminLogin");sessionStorage.setItem(KEY,JSON.stringify(cred))}catch(err){cred=null;throw err}};
 const show=el=>{root=el;if(cred&&Store.mode()==="sheet")load();else login()};
 return{show,signIn};
})();
window.Admin=Admin;
