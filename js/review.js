/* ĐÁNH GIÁ CỦA KHÁCH HÀNG, LƯỢT THÍCH, LƯỢT CHIA SẺ
   Chỉ hiển thị số liệu và lời đánh giá THẬT:
   - Đánh giá khách gửi được lưu vào trang tính DanhGia với trạng thái "Chưa"; cô ghi "Có" ở cột Duyệt thì mới hiện công khai.
   - Lượt thích (mỗi máy một lần) và lượt chia sẻ được đếm trong trang tính TuongTac.
   - Khi chưa kết nối Google Sheets: không hiện con số chung, chỉ hiện lựa chọn của chính máy này. */
const Review=(()=>{
 const C=()=>window.MTVB_CONFIG||{};
 const dev=()=>{let d=localStorage.getItem("mtvb_dev");if(!d){d=Math.random().toString(36).slice(2,12);try{localStorage.setItem("mtvb_dev",d)}catch(e){}}return d};
 const me=()=>{try{return JSON.parse(localStorage.getItem("mtvb_react")||"{}")}catch(e){return{}}};
 const setMe=o=>{try{localStorage.setItem("mtvb_react",JSON.stringify(o))}catch(e){}};
 const stars=n=>`<span class="stars" aria-label="${n} sao">${[1,2,3,4,5].map(i=>`<i class="${i<=n?"on":""}">★</i>`).join("")}</span>`;
 const shareUrl=()=>C().appUrl||location.href.split("#")[0];

 /* Thanh Thích · Chia sẻ */
 const bar=async el=>{if(!el)return;let n=null;try{n=await Store.reactions()}catch(e){}
  const m=me();
  el.innerHTML=`<div class="react"><button class="rbtn ${m.like?"on":""}" data-rk="like">${ic("heart",20)}<span>${m.like?"Bạn đã thích":"Thích app"}</span>${n?`<b>${n.like}</b>`:""}</button><button class="rbtn" data-rk="share">${ic("share",20)}<span>Chia sẻ app</span>${n?`<b>${n.share}</b>`:""}</button>
   <small class="note">${n?"Số lượt thích và chia sẻ thật, đếm trên Google Sheets.":"Số lượt chung sẽ hiện khi app kết nối Google Sheets."}</small></div>`;
  el.querySelector('[data-rk="like"]').onclick=async()=>{const m=me();if(m.like){toast("Bạn đã thích app rồi, cảm ơn bạn!");return}m.like=1;setMe(m);FX.play("coin");try{await Store.react("like",dev())}catch(e){}FX.say&&FX.say("Cảm ơn bạn đã thích app!","happy");bar(el)};
  el.querySelector('[data-rk="share"]').onclick=async()=>{const url=shareUrl(),text="Mật thư Việt Bắc: học Sử, Văn, GDCD qua di sản Thái Nguyên và mua Chè Thái Nguyên của nhóm học sinh "+(C().school||"");let ok=false;
   if(navigator.share){try{await navigator.share({title:"Mật thư Việt Bắc",text,url});ok=true}catch(e){}}
   else{try{await navigator.clipboard.writeText(text+"\n"+url);toast("Đã sao chép đường link, dán vào Zalo, Facebook nhé");ok=true}catch(e){toast("Không sao chép được")}}
   if(ok){try{await Store.react("share",dev())}catch(e){}bar(el)}}};

 /* Danh sách đánh giá và biểu mẫu */
 const card=r=>`<article class="rv1 ${r.mine?"mine":""} ${r.zalo?"zl":""}">${r.img?`<img class="rvimg" src="${esc(r.img)}" alt="Ảnh khách gửi" loading="lazy">`:""}<div class="rvh">${r.stars?stars(r.stars):""}${r.zalo?`<span class="tag zt">${ic("chat",13)} Qua nhóm Zalo</span>`:""}<span class="tag ${r.about==="App"||r.about==="app"?"":"alt"}">${r.about==="App"||r.about==="app"?"Về app":"Về trà"}</span></div><p>“${esc(r.content)}”</p><small>${esc(r.name||"Khách hàng")}${r.at?" · "+new Date(r.at).toLocaleDateString("vi-VN"):""}${r.zalo?" · khách mua thật":""}${r.mine?" · <b>Chờ cô duyệt, chỉ bạn thấy</b>":""}</small></article>`;
 const render=async el=>{if(!el)return;let list=null;try{list=await Store.reviews()}catch(e){}
  const zl=(C().zaloReviews||[]).map(r=>Object.assign({zalo:1},r)),mine=Store.myReviews().filter(r=>r.mine),all=(list||[]).concat(zl),rated=all.filter(r=>r.stars),avg=rated.length?rated.reduce((a,r)=>a+r.stars,0)/rated.length:0,fs=C().firstSales;
  el.innerHTML=`<div class="revtop"><div class="revsum">${all.length?`<b>${rated.length?avg.toFixed(1):all.length}</b>${rated.length?stars(Math.round(avg)):""}<span>${all.length} phản hồi thật của khách${rated.length?` · ${rated.length} lượt chấm sao`:""}</span>`:`<b>–</b>${stars(0)}<span>Chưa có đánh giá được duyệt.<br>Hãy là người đầu tiên chia sẻ cảm nhận!</span>`}</div><div id="reactShop"></div></div>
   ${fs?`<div class="sales1">${ic("check",20)}<div><b>Những đơn hàng thật đầu tiên</b><span>Từ ${esc(fs.from)} đến ${esc(fs.to)}: ${fs.paid} lượt khách chuyển khoản thành công, tổng ${vnd(fs.paidSum)}${fs.booked?`; ${fs.booked} đơn đặt qua app, ${vnd(fs.bookedSum)}, trả khi nhận hàng`:""}. Đối chiếu biên lai ngân hàng và tin nhắn đặt hàng trong nhóm Zalo.</span></div></div>`:""}<div class="revg"><div class="revl">${mine.map(card).join("")}${all.map(card).join("")||(!mine.length?`<p class="empty2">${ic("chat",28)}<span>Đánh giá của khách hàng thật sẽ hiện ở đây sau khi cô phụ trách duyệt.</span></p>`:"")}</div>
   <form class="revf" id="revF"><h3>Viết cảm nhận của bạn</h3><label>Bạn đánh giá về</label><div class="way pway"><label class="wopt"><input type="radio" name="rab" value="tra" checked>${ic("leaf",20)}<span>Sản phẩm trà</span></label><label class="wopt"><input type="radio" name="rab" value="app">${ic("play",20)}<span>Trải nghiệm app</span></label></div>
    <label>Số sao</label><div class="starpick" id="rvS">${[1,2,3,4,5].map(i=>`<button type="button" data-s="${i}" aria-label="${i} sao">★</button>`).join("")}</div>
    <label for="rvT">Cảm nhận (10 – 400 kí tự)</label><textarea id="rvT" rows="3" maxlength="400" placeholder="Trà có vị thế nào? Em thích trò chơi, bài học nào trong app?"></textarea>
    <label for="rvN">Tên hiển thị (không bắt buộc)</label><input id="rvN" maxlength="40" placeholder="Ví dụ: Cô Lan, phụ huynh lớp 7A">
    <p class="note">Không ghi số điện thoại, địa chỉ. Học sinh chỉ ghi tên gọi và lớp. Đánh giá được cô phụ trách duyệt trước khi hiện công khai.</p>
    <p class="fb" id="rvE"></p><button class="btn" id="rvGo">${ic("send",18)} Gửi đánh giá</button></form></div>`;
  bar($("#reactShop"));
  let sv=0;const paint=()=>el.querySelectorAll("#rvS button").forEach(b=>b.classList.toggle("on",+b.dataset.s<=sv));
  el.querySelectorAll("#rvS button").forEach(b=>b.onclick=()=>{sv=+b.dataset.s;FX.play("click");paint()});
  $("#revF").onsubmit=async e=>{e.preventDefault();const t=$("#rvT").value.trim();
   if(!sv){$("#rvE").textContent="Bạn chọn số sao giúp nhóm nhé.";return}if(t.length<10){$("#rvE").textContent="Cảm nhận cần ít nhất 10 kí tự.";return}
   if(/(\d[\s.]?){9,}/.test(t)){$("#rvE").textContent="Vui lòng không ghi số điện thoại trong đánh giá.";return}
   $("#rvGo").disabled=true;$("#rvE").textContent="";
   try{await Store.review({name:$("#rvN").value.trim().slice(0,40),about:document.querySelector("[name=rab]:checked").value,stars:sv,content:t});
    if(Store.mode()==="sheet"){const a=Store.myReviews();a.unshift({mine:1,name:$("#rvN").value.trim(),about:document.querySelector("[name=rab]:checked").value,stars:sv,content:t,at:new Date().toISOString()});try{localStorage.setItem("mtvb_reviews",JSON.stringify(a.slice(0,10)))}catch(_){}}
    FX.play("win");FX.confetti(50);toast("Cảm ơn bạn! Đánh giá sẽ hiện sau khi cô duyệt.");render(el)}
   catch(err){$("#rvE").textContent="Chưa gửi được: "+err.message;$("#rvGo").disabled=false}}};
 return{render,bar};
})();
window.Review=Review;
