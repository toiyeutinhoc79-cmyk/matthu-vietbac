/* Cửa hàng Trà Mật thư: sản phẩm thật của nhóm, chi tiết, giỏ hàng, đặt hàng và thanh toán VietQR */
const OCC={tet:"Quà Tết",thayco:"Tri ân thầy cô",dulich:"Quà du lịch",ban:"Tặng bạn bè"};
const LINES={all:"Tất cả",hop:"Hộp quà",goi:"Gói chè",tui:"Túi quà"};
const BREW=[["cup","Tráng ấm, chén bằng nước sôi cho nóng đều."],["scale","Cho 5 – 7 g chè (khoảng 1 thìa đầy) vào ấm."],["thermo","Rót nước 80 – 85 °C, tráng nhanh rồi đổ đi để chè “thức dậy”."],["clock","Rót nước lần hai, hãm 2 – 3 phút rồi rót ra chén. Pha được 3 – 4 nước."]];
const SCHOOL_TEA=(window.MTVB_CONFIG||{}).school||"Trường THCS Vạn Xuân";
/* Giá theo Bảng báo giá chè Thái Nguyên của nhóm: 100 g 30.000 đ · 200 g 60.000 đ · 500 g 150.000 đ */
const PRICE=[["100 g",30000],["200 g",60000],["500 g",150000]];
/* Giá bao bì đề xuất (cộng thêm vào giá chè), cô sửa trong config.js mục packPrice */
const PACKP=Object.assign({hop:20000,tui:10000},(window.MTVB_CONFIG||{}).packPrice||{});
const PACKN={hop:"Hộp quà",tui:"Túi quà"};
const PRODUCTS=[
 {id:"tomnon",name:"Trà Tôm Nõn Thượng Hạng",sub:"Hộp quà vàng cam",line:"hop",tea:"Chè tôm nõn Thái Nguyên",pack:"Hộp giấy cứng màu vàng cam, in cành hoa chè và đồi chè",notes:"Búp non một tôm, cánh nhỏ săn đều, nước xanh ánh vàng, hương cốm thơm lâu",tags:["Ảnh thật","Quà biếu"],occ:["tet","thayco","dulich"],ph:["img/sp/tomnon-1.jpg","img/sp/tomnon-2.jpg","img/sp/tomnon-4.jpg","img/sp/tomnon-3.jpg"],story:`Hộp vàng cam in cành hoa chè trắng nở trên nền đồi chè lượn sóng, gắn tem Trà của ${SCHOOL_TEA}. Bên trong là chè tôm nõn, loại búp non nhất, hợp để biếu tặng dịp Tết và tri ân thầy cô.`},
 {id:"dacsan",name:"Trà Đặc sản Thái Nguyên",sub:"Gói hút chân không giữ hương",line:"goi",tea:"Chè xanh Thái Nguyên",pack:"Gói nhôm hút chân không (gói vàng hoặc gói xanh), dán tem trường",notes:"Cánh chè xanh, săn; nước xanh trong, vị chát dịu, hậu ngọt. Gói hút chân không giữ hương lâu",tags:["Ảnh thật","Bán chạy"],occ:["tet","dulich","ban"],ph:["img/sp/dacsan-1.jpg","img/sp/dacsan-2.jpg","img/sp/dacsan-3.jpg","img/sp/show-1.jpg"],story:`Chè xanh Thái Nguyên được đóng gói hút chân không để giữ trọn hương cốm. Mỗi gói dán tem Trà của ${SCHOOL_TEA}.`},
 {id:"tuiqua",name:"Túi quà Trà Thái Nguyên",sub:"Túi xách sẵn để biếu tặng",line:"tui",tea:"Chè xanh đặc sản Thái Nguyên",pack:"Túi giấy in hình ấm trà, đồi chè (túi xanh hoặc túi đỏ “Trà Xanh”), có quai xách",notes:"Túi quà in ấm trà và đồi chè, xếp sẵn các gói trà, mang đi biếu ngay",tags:["Ảnh thật","Quà Tết"],occ:["tet","thayco","dulich"],ph:["img/sp/tuiqua-1.jpg","img/sp/tuiqua-2.jpg","img/sp/tuiqua-3.jpg"],story:"Túi giấy in ấm trà, đồi chè, xếp sẵn các gói trà Thái Nguyên. Có túi xanh và túi đỏ “Trà Xanh” để khách chọn theo dịp."},
 {id:"mini",name:"Trà xanh gói nhỏ",sub:"Gói mini, pha vừa một ấm",line:"goi",tea:"Chè xanh Thái Nguyên",pack:"Gói nhôm nhỏ in chữ “Trà” đỏ",notes:"Gói nhỏ pha vừa một ấm, tiện mang theo, mời khách, tặng kèm hội nghị",tags:["Ảnh thật"],occ:["ban","dulich"],ph:["img/sp/mini-1.jpg","img/sp/mini-2.jpg","img/sp/show-2.jpg"],story:"Gói trà nhỏ vừa một ấm, hợp để mời khách dùng thử tại điểm di tích, hội chợ, hoặc tặng kèm trong các buổi hội nghị, ngoại khóa."}
].map(p=>{const k=p.line==="hop"||p.line==="tui"?p.line:null,add=k?PACKP[k]:0;return Object.assign(p,{real:1,pk:k?[PACKN[k],add]:null,v:PRICE.map(([w,c])=>[w,c+add])})});
/* Mẫu hộp mới phối màu từ hộp Trà Tôm Nõn thật, chưa sản xuất: khách bình chọn mẫu sẽ in thử */
const NEWBOX=[["hop-tet","Hộp Tết đỏ son","Chữ và hoa văn ánh vàng, hợp làm quà Tết."],["hop-trian","Hộp Tri ân xanh ngọc","Dành cho Ngày Nhà giáo 20/11."],["hop-hong","Hộp Hồng sen","Tặng mẹ, tặng cô dịp 8/3, 20/10."],["hop-kraft","Hộp màu giấy kraft","Mộc mạc, hợp làm quà du lịch."]];
const ADDON=0,SHIP=25000,FREESHIP=300000;

const Shop=(()=>{
 let line="all",occ=null,cur=null,vi=0,qty=1;
 const P=id=>PRODUCTS.find(p=>p.id===id);
 const pic=(p,cls="")=>p?`<img class="pph ${cls}" src="${p.ph[0]}" alt="${esc(p.name)}" loading="lazy">`:"";
 const price=p=>p.v[0][1];
 const card=p=>`<article class="pcard rv" data-id="${p.id}"><div class="pimg photo">${p.tags.map(t=>`<span class="ptag ${t==="Ảnh thật"?"real":""}">${t}</span>`).join("")}<img src="${p.ph[0]}" alt="${esc(p.name)}" loading="lazy">${p.ph[1]?`<img class="alt" src="${p.ph[1]}" alt="" loading="lazy">`:""}</div><div class="pbody"><span class="m">${esc(p.sub)}</span><h3>${esc(p.name)}</h3><p class="pn">${esc(p.notes)}</p><div class="row" style="justify-content:space-between;margin-top:auto"><span class="price">Từ ${vnd(price(p))}<small>${p.pk?"100 g + "+p.pk[0].toLowerCase():"/ 100 g"}</small></span><button class="btn tea sm" data-quick="${p.id}" aria-label="Thêm ${esc(p.name)} vào giỏ">${ic("plus",18)}</button></div></div></article>`;
 const list=()=>PRODUCTS.filter(p=>(line==="all"||p.line===line)&&(!occ||p.occ.includes(occ)));
 const grid=()=>{const a=list();$("#pgrid").innerHTML=a.map(card).join("")||`<p class="note">Không có sản phẩm phù hợp.</p>`;$("#pcount").textContent=a.length+" sản phẩm";
  document.querySelectorAll(".pcard").forEach(c=>c.addEventListener("click",e=>{if(e.target.closest("[data-quick]"))return;open(c.dataset.id)}));
  document.querySelectorAll("[data-quick]").forEach(b=>b.onclick=e=>{e.stopPropagation();add({id:b.dataset.quick,v:0,qty:1},b)});App.reveal()};
 const render=()=>{
  $("#shopHero").innerHTML=`<div class="phero"><img class="p1" src="img/sp/tuiqua-1.jpg" alt="Túi quà Trà Thái Nguyên"><img class="p0" src="img/sp/tomnon-1.jpg" alt="Hộp Trà Tôm Nõn Thượng Hạng"><img class="p2" src="img/sp/dacsan-1.jpg" alt="Gói Trà Đặc sản Thái Nguyên"></div>`;
  $("#lines").innerHTML=Object.entries(LINES).map(([k,v])=>`<button class="chip ${k===line?"on":""}" data-l="${k}">${v}</button>`).join("");
  $("#occs").innerHTML=Object.entries(OCC).map(([k,v])=>`<button class="chip ${k===occ?"on":""}" data-o="${k}">${ic("gift",15)} ${v}</button>`).join("");
  document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{line=b.dataset.l;FX.play("click");render()});
  document.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{occ=occ===b.dataset.o?null:b.dataset.o;FX.play("click");render()});
  $("#brew").innerHTML=BREW.map((b,i)=>`<div class="rv"><span class="bi">${ic(b[0],26)}</span><b>Bước ${i+1}</b><p>${b[1]}</p></div>`).join("");
  $("#priceTab").innerHTML=`<div class="ptab"><table><thead><tr><th>Khối lượng</th><th>Giá bán</th></tr></thead><tbody>${PRICE.map(r=>`<tr><td>${r[0]}</td><td><b>${vnd(r[1])}</b></td></tr>`).join("")}</tbody></table><table class="pkt"><thead><tr><th>Bao bì</th><th>Cộng thêm</th></tr></thead><tbody><tr><td>Hộp quà Tôm Nõn</td><td><b>+${vnd(PACKP.hop)}</b></td></tr><tr><td>Túi quà xách tay</td><td><b>+${vnd(PACKP.tui)}</b></td></tr><tr><td>Gói hút chân không, gói nhỏ</td><td>Đã gồm</td></tr></tbody></table><p class="note">Giá chè theo bảng báo giá của nhóm; giá bao bì là giá đề xuất.</p><p class="m">Chè sạch · Thơm ngon · Đậm đà trọn vị</p>${CFG.phone?`<a class="btn tea" href="tel:${esc(CFG.phone.replace(/\D/g,""))}">${ic("phone",18)} Gọi đặt hàng ${esc(CFG.phone)}${CFG.phoneName?" ("+esc(CFG.phoneName)+")":""}</a>`:""}</div><button class="pboard" id="pBoard"><img src="img/sp/bang-gia.jpg" alt="Bảng báo giá Chè Thái Nguyên của ${esc(SCHOOL_TEA)}" loading="lazy"><span>${ic("image",16)} Xem bảng báo giá</span></button>`;
  $("#pBoard").onclick=()=>Modal.open(`<img src="img/sp/bang-gia.jpg" alt="Bảng báo giá Chè Thái Nguyên" style="width:100%;border-radius:12px">`,"wide");
  const G=[["show-1","dacsan","Trà Đặc sản Thái Nguyên"],["tomnon-2","tomnon","Mở hộp Trà Tôm Nõn"],["tuiqua-2","tuiqua","Túi quà xếp sẵn"],["tuiqua-3","tuiqua","Túi đỏ “Trà Xanh”"],["mini-2","mini","Gói trà nhỏ"],["dacsan-2","dacsan","Gói vàng, gói xanh"]];
  $("#realGal").innerHTML=G.map(g=>`<button class="rgi" data-open="${g[1]}"><img src="img/sp/${g[0]}.jpg" alt="${esc(g[2])}" loading="lazy"><span>${esc(g[2])}</span></button>`).join("");
  document.querySelectorAll("#realGal [data-open]").forEach(b=>b.onclick=()=>open(b.dataset.open));
  newBox();grid();if(window.Review)Review.render($("#revIn"))};
 /* Bình chọn mẫu hộp mới: kết quả chung lấy từ Google Sheets (người đã đăng nhập), không cộng số ảo */
 const newBox=async()=>{const el=$("#mauMoi");if(!el)return;let map=null;try{map=await Store.tally("mau-hop")}catch(e){}
  const mine=st.boxVote;
  el.innerHTML=`<div class="nbg">${NEWBOX.map(b=>`<figure class="nb ${mine===b[0]?"on":""}"><button class="nbi" data-zoom="${b[0]}"><img src="img/mau/${b[0]}.jpg" alt="${esc(b[1])}" loading="lazy"><span class="ptag">Mẫu đề xuất</span></button><figcaption><b>${esc(b[1])}</b><small>${esc(b[2])}</small><button class="btn nbv ${mine===b[0]?"tea":"alt"}" data-bv="${b[0]}">${ic(mine===b[0]?"check":"heart",16)} ${mine===b[0]?"Bạn đã chọn":"Bình chọn"}${map?` · ${map[b[0]]||0}`:""}</button></figcaption></figure>`).join("")}</div>
   <p class="note">Ảnh phối màu từ hộp Trà Tôm Nõn thật của nhóm, chưa sản xuất. ${map?"Số bên cạnh nút là số bình chọn thật đã ghi trên Google Sheets.":"Mỗi máy chọn một mẫu; khi app kết nối Google Sheets, số bình chọn chung của mọi người sẽ hiện ở đây."} Mẫu được chọn nhiều nhất, nhóm sẽ in thử.</p>`;
  el.querySelectorAll("[data-zoom]").forEach(b=>b.onclick=()=>{const x=NEWBOX.find(n=>n[0]===b.dataset.zoom);Modal.open(`<img src="img/mau/${x[0]}.jpg" alt="${esc(x[1])}" style="width:100%;max-width:520px;display:block;margin:0 auto;border-radius:12px"><p class="note" style="text-align:center">${esc(x[1])} · mẫu đề xuất, chưa sản xuất</p>`)});
  el.querySelectorAll("[data-bv]").forEach(b=>b.onclick=async()=>{const id=b.dataset.bv;st.boxVote=id;save();FX.play("coin");
   if(Store.mode()==="sheet"){if(Store.user()){try{await Store.vote({topic:"mau-hop",choice:id,reason:""});toast("Đã ghi bình chọn của bạn")}catch(e){toast("Chưa gửi được: "+e.message)}}else toast("Đăng nhập để bình chọn được tính vào kết quả chung")}else toast("Đã lưu lựa chọn của bạn");newBox()})};

 /* Chi tiết sản phẩm */
 const open=id=>{cur=P(id);if(!cur)return;vi=0;qty=1;FX.play("click");const p=cur;
  Modal.open(`<div class="pd"><div class="pdl gal"><div class="galm"><img id="galM" src="${p.ph[0]}" alt="${esc(p.name)}"></div><div class="galt">${p.ph.map((u,i)=>`<button class="${i?"":"on"}" data-g="${i}"><img src="${u}" alt="Ảnh ${i+1}" loading="lazy"></button>`).join("")}</div><p class="note" style="text-align:center">Ảnh thật sản phẩm của nhóm</p></div>
  <div class="pdr"><span class="m">${esc(p.sub)}</span><h2>${esc(p.name)}</h2><div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}${p.occ.map(o=>`<span class="tag alt">${OCC[o]}</span>`).join("")}</div>
   <p class="price big" id="pdp"></p><p class="note" id="pdbk"></p><p>${esc(p.notes)}.</p>
   <label>Khối lượng</label><div class="row" id="pdv">${p.v.map((v,i)=>`<button class="chip ${i?"":"on"}" data-v="${i}">${v[0]} · ${vnd(v[1])}</button>`).join("")}</div>
   <div class="row" style="margin-top:12px"><div class="qty lg"><button id="qm" aria-label="Bớt">${ic("minus",18)}</button><b id="qv">1</b><button id="qp" aria-label="Thêm">${ic("plus",18)}</button></div><button class="btn tea" id="pdadd">${ic("cart",18)} Thêm vào giỏ</button><button class="btn" id="pdbuy">Mua ngay</button></div>
   <div class="tabs2" id="pdt">${["Câu chuyện sản phẩm","Thông tin","Thông số","Cách pha"].map((t,i)=>`<button class="${i?"":"on"}" data-t="${i}">${t}</button>`).join("")}</div><div id="pdc" class="pdc"></div></div></div>`,"wide");
  document.querySelectorAll(".galt [data-g]").forEach(b=>b.onclick=()=>{$("#galM").src=p.ph[+b.dataset.g];document.querySelectorAll(".galt button").forEach(x=>x.classList.toggle("on",x===b))});
  const tab=i=>{document.querySelectorAll("#pdt button").forEach((b,k)=>b.classList.toggle("on",k===i));const w=p.v[vi][0];
   $("#pdc").innerHTML=[`<p>${esc(p.story)}</p><p class="note">Sản phẩm của nhóm khởi nghiệp ${esc(SCHOOL_TEA)}.</p>`,
    `<ul class="inbox">${[["leaf",`${esc(p.tea)} – ${esc(w)}`],["gift",esc(p.pack)],["shield","Tem nhãn Trà của "+esc(SCHOOL_TEA)],["cup","Hướng dẫn pha trà ngon (xem thẻ Cách pha)"]].map(r=>`<li>${ic(r[0],20)}<span>${r[1]}</span></li>`).join("")}</ul>`,
    `<table class="spec"><tr><th>Loại chè</th><td>${esc(p.tea)}</td></tr><tr><th>Khối lượng</th><td>${esc(w)}</td></tr><tr><th>Bao bì</th><td>${esc(p.pack)}</td></tr><tr><th>Bảo quản</th><td>Nơi khô ráo, tránh ánh nắng; đậy kín sau khi mở</td></tr><tr><th>Nguồn chè</th><td>Vùng chè Thái Nguyên</td></tr><tr><th>Đơn vị</th><td>Nhóm khởi nghiệp ${esc(SCHOOL_TEA)}</td></tr></table>`,
    `<ol class="brew">${BREW.map(b=>`<li>${ic(b[0],18)}<span>${b[1]}</span></li>`).join("")}</ol>`][i]};
  document.querySelectorAll("#pdt button").forEach(b=>b.onclick=()=>tab(+b.dataset.t));
  const upd=()=>{$("#pdp").textContent=vnd(p.v[vi][1]*qty);$("#pdbk").textContent=p.pk?`Chè ${p.v[vi][0]}: ${vnd(PRICE[vi][1])} + ${p.pk[0]}: ${vnd(p.pk[1])} (giá bao bì đề xuất) = ${vnd(p.v[vi][1])}`:"Giá theo bảng báo giá, đã gồm bao bì gói.";$("#qv").textContent=qty;tab(+document.querySelector("#pdt .on").dataset.t)};
  document.querySelectorAll("#pdv [data-v]").forEach(b=>b.onclick=()=>{vi=+b.dataset.v;document.querySelectorAll("#pdv .chip").forEach(x=>x.classList.toggle("on",x===b));FX.play("click");upd()});
  $("#qm").onclick=()=>{qty=Math.max(1,qty-1);upd()};$("#qp").onclick=()=>{qty=Math.min(50,qty+1);upd()};
  $("#pdadd").onclick=()=>add({id:p.id,v:vi,qty},$("#pdadd"));$("#pdbuy").onclick=()=>{add({id:p.id,v:vi,qty});Modal.close();Cart.open()};upd()};

 /* Giỏ hàng */
 const valid=l=>{const p=P(l.id);return p&&!l.custom&&p.v[l.v]};
 const clean=()=>{const n=st.cart.length;st.cart=st.cart.filter(valid);st.cart.forEach(l=>l.wrap=false);if(st.cart.length!==n)save()};
 const lineInfo=l=>{const p=P(l.id);return{name:p.name,v:p.v[l.v][0]+(p.pk?" + "+p.pk[0].toLowerCase():""),price:p.v[l.v][1],p}};
 const add=(l,btn)=>{clean();l.key=l.key||Date.now().toString(36)+Math.random().toString(36).slice(2,5);l.wrap=false;const same=st.cart.find(x=>x.id===l.id&&x.v===l.v);if(same)same.qty+=l.qty;else st.cart.push(l);save();Cart.badge();FX.play("coin");toast("Đã thêm vào giỏ hàng");
  if(btn){const r=btn.getBoundingClientRect(),t=$("#cartBtn").getBoundingClientRect(),f=document.createElement("div");f.className="fly";f.innerHTML=ic("leaf",22);f.style.left=r.left+r.width/2+"px";f.style.top=r.top+"px";document.body.appendChild(f);requestAnimationFrame(()=>{f.style.transform=`translate(${t.left-r.left-r.width/2+10}px,${t.top-r.top}px) scale(.4)`;f.style.opacity=".2"});setTimeout(()=>{f.remove();$("#cartBtn").classList.add("bump");setTimeout(()=>$("#cartBtn").classList.remove("bump"),400)},700)}};
 const totals=(way)=>{clean();const items=st.cart.map(l=>Object.assign({l},lineInfo(l)));const sub=items.reduce((a,x)=>a+x.price*x.l.qty,0);const pass=count()>=4,ref=!pass&&st.ref&&Promo.validRef(st.ref)&&st.ref!==Promo.myCode(),disc=pass?Math.round(sub*.1/1000)*1000:ref?Math.round(sub*.05/1000)*1000:0;const ship=way==="Giao tận nơi"&&sub-disc<FREESHIP&&sub>0?SHIP:0;return{items,sub,disc,dlab:pass?"Ưu đãi Hộ chiếu (−10%)":"Mã giới thiệu "+st.ref+" (−5%)",ship,total:sub-disc+ship}};
 return{render,open,add,lineInfo,totals,P,pic,clean,newBox};
})();

const Cart={
 badge(){Shop.clean();const n=st.cart.reduce((a,l)=>a+l.qty,0);const b=$("#cartN");b.textContent=n;b.style.display=n?"grid":"none"},
 open(){const d=$("#drawer");d.classList.add("on");this.draw();FX.play("click")},
 close(){$("#drawer").classList.remove("on")},
 draw(){const t=Shop.totals("Giao tận nơi"),el=$("#drawerIn");
  if(!t.items.length){el.innerHTML=`<div class="empty">${ic("bag",48)}<h3>Giỏ hàng đang trống</h3><p>Chọn hộp quà, gói chè hoặc túi quà Trà Thái Nguyên của nhóm.</p><a class="btn tea" href="#cua-hang" data-close-drawer>Xem sản phẩm</a></div>`}
  else{const left=Math.max(0,FREESHIP-(t.sub-t.disc));
   el.innerHTML=`<div class="ship"><span>${left?`Mua thêm <b>${vnd(left)}</b> để được miễn phí giao hàng`:`${ic("truck",18)} Đơn hàng được miễn phí giao hàng!`}</span><i><em style="width:${Math.min(100,(t.sub-t.disc)/FREESHIP*100)}%"></em></i></div>
   <ul class="cl">${t.items.map(x=>`<li><div class="th">${Shop.pic(x.p)}</div><div><b>${esc(x.name)}</b><span class="m">${esc(x.v)} · ${vnd(x.price)}</span><div class="row" style="justify-content:space-between;margin-top:6px"><div class="qty"><button data-q="${x.l.key}" data-d="-1" aria-label="Bớt">${ic("minus",16)}</button><b>${x.l.qty}</b><button data-q="${x.l.key}" data-d="1" aria-label="Thêm">${ic("plus",16)}</button></div><span class="price sm">${vnd(x.price*x.l.qty)}</span><button class="icbtn" data-rm="${x.l.key}" aria-label="Xóa">${ic("trash",18)}</button></div></div></li>`).join("")}</ul>
   <div class="sum"><p><span>Tạm tính</span><b>${vnd(t.sub)}</b></p>${t.disc?`<p class="ok"><span>${ic("passport",16)} ${esc(t.dlab)}</span><b>−${vnd(t.disc)}</b></p>`:`<p class="note">Có từ 4 con dấu Hộ chiếu Việt Bắc: giảm 10%. Bạn đang có ${count()} dấu.</p>`}<p class="tot"><span>Tổng cộng</span><b>${vnd(t.sub-t.disc)}</b></p><button class="btn" id="goCk" style="width:100%">Tiến hành đặt hàng ${ic("arrow",18)}</button></div>`;
   el.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{const l=st.cart.find(x=>x.key===b.dataset.q);l.qty+=+b.dataset.d;if(l.qty<=0)st.cart=st.cart.filter(x=>x!==l);save();FX.play("click");this.badge();this.draw()});
   el.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{st.cart=st.cart.filter(x=>x.key!==b.dataset.rm);save();this.badge();this.draw()});
   $("#goCk").onclick=()=>{this.close();this.checkout()}}
  el.querySelectorAll("[data-close-drawer]").forEach(a=>a.onclick=()=>this.close())},
 checkout(){const u=Store.user(),bank=Pay.ok();
  Modal.open(`<div class="ck2"><h2>${ic("bag",26)} Đặt hàng Trà Thái Nguyên</h2><div class="two"><form id="ckF"><label for="cName">Họ tên người nhận</label><input id="cName" required value="${esc(u?u.name:"")}"><label for="cPhone">Số điện thoại</label><input id="cPhone" inputmode="tel" required placeholder="0912 345 678"><label>Cách nhận hàng</label><div class="way">${[["Nhận tại trường","home"],["Nhận tại điểm di tích","pin"],["Giao tận nơi","truck"]].map((w,i)=>`<label class="wopt"><input type="radio" name="way" value="${w[0]}" ${i?"":"checked"}>${ic(w[1],20)}<span>${w[0]}</span></label>`).join("")}</div><div id="addrW" style="display:none"><label for="cAddr">Địa chỉ giao hàng</label><input id="cAddr"></div>
   <label>Hình thức thanh toán</label><div class="way pway">${(bank?[["ck","Chuyển khoản mã VietQR","qr"]]:[]).concat([["tm","Tiền mặt khi nhận hàng","coin"]]).map((w,i)=>`<label class="wopt"><input type="radio" name="pay" value="${w[0]}" ${i?"":"checked"}>${ic(w[2],20)}<span>${w[1]}</span></label>`).join("")}</div>
   <label for="cRef">Mã giới thiệu của Đại sứ (nếu có, giảm 5%)</label><input id="cRef" maxlength="6" placeholder="MT…" value="${esc(st.ref||"")}" style="text-transform:uppercase"><label for="cNote">Ghi chú (giờ nhận, lời nhắn…)</label><textarea id="cNote" rows="2"></textarea><p class="fb" id="ckErr" style="color:var(--wax)"></p><button class="btn" style="width:100%;margin-top:6px" id="ckGo">Xác nhận đặt hàng</button></form><div class="sumbox" id="ckSum"></div></div></div>`,"wide");
  const pay=()=>document.querySelector("[name=pay]:checked").value;
  const sum=()=>{const way=document.querySelector("[name=way]:checked").value,t=Shop.totals(way);$("#addrW").style.display=way==="Giao tận nơi"?"block":"none";
   $("#ckSum").innerHTML=`<h3>Đơn hàng của bạn</h3>${t.items.map(x=>`<p><span>${esc(x.name)} × ${x.l.qty}<br><small class="m">${esc(x.v)}</small></span><b>${vnd(x.price*x.l.qty)}</b></p>`).join("")}<hr><p><span>Tạm tính</span><b>${vnd(t.sub)}</b></p>${t.disc?`<p class="ok"><span>${esc(t.dlab)}</span><b>−${vnd(t.disc)}</b></p>`:""}<p><span>Phí giao hàng</span><b>${t.ship?vnd(t.ship):"Miễn phí"}</b></p><p class="tot"><span>Thanh toán</span><b>${vnd(t.total)}</b></p><p class="note">${pay()==="ck"?"Sau khi bấm Xác nhận, mã VietQR có sẵn số tiền sẽ hiện ra để bạn quét bằng ứng dụng ngân hàng.":"Bạn trả tiền mặt khi nhận hàng."}</p>`;$("#ckGo").textContent=pay()==="ck"?"Xác nhận và lấy mã thanh toán":"Xác nhận đặt hàng";return t};
  document.querySelectorAll("[name=way],[name=pay]").forEach(r=>r.onchange=sum);$("#cRef").oninput=()=>{const v=$("#cRef").value.trim().toUpperCase();if(Promo.validRef(v)&&v!==Promo.myCode()){st.ref=v;save()}else if(!v){delete st.ref;save()}sum()};sum();
  $("#ckF").onsubmit=async e=>{e.preventDefault();const phone=$("#cPhone").value.replace(/[\s.]/g,""),way=document.querySelector("[name=way]:checked").value,pm=pay();
   if(!/^0\d{9}$/.test(phone)){$("#ckErr").textContent="Số điện thoại cần 10 chữ số, bắt đầu bằng 0.";return}if(way==="Giao tận nơi"&&$("#cAddr").value.trim().length<8){$("#ckErr").textContent="Vui lòng nhập địa chỉ giao hàng đầy đủ.";return}
   const t=sum(),items=t.items.map(x=>`${x.name} (${x.v}) x${x.l.qty}`).join("; ");$("#ckGo").disabled=true;$("#ckGo").textContent="Đang gửi đơn…";
   const pl=pm==="ck"?"Chuyển khoản VietQR":"Tiền mặt khi nhận";
   try{const id=await Store.order({name:$("#cName").value.trim(),phone,way,address:$("#cAddr").value.trim(),items,subtotal:t.sub,discount:t.disc,ship:t.ship,total:t.total,pay:pm,note:("Thanh toán: "+pl+". "+$("#cNote").value.trim()+(st.ref?" · Mã giới thiệu "+st.ref:"")).trim()});
    const o={id,name:$("#cName").value.trim(),phone,way,addr:$("#cAddr").value.trim(),t,pl,memo:"MTVB "+id};
    o.txt=`ĐƠN TRÀ THÁI NGUYÊN – Mã ${id}\nKhách: ${o.name} – ${phone}\nNhận: ${way}${o.addr?" – "+o.addr:""}\n${t.items.map(x=>`- ${x.name} (${x.v}) x${x.l.qty}: ${vnd(x.price*x.l.qty)}`).join("\n")}\nThanh toán: ${vnd(t.total)} – ${pl}${pm==="ck"?"\nNội dung CK: "+Pay.memo(o.memo):""}`;
    st.hist.unshift({t:Date.now(),k:"order",d:`Đặt đơn ${id}: ${vnd(t.total)}`});st.cart=[];save();Cart.badge();
    if(pm==="ck")this.pay(o);else this.done(o,false)}
   catch(err){$("#ckErr").textContent="Chưa gửi được đơn: "+err.message;$("#ckGo").disabled=false;$("#ckGo").textContent="Thử lại"}}},
 /* Bước thanh toán: mã VietQR có sẵn số tiền và nội dung */
 pay(o){const b=Pay.bank(),amt=o.t.total,memo=Pay.memo(o.memo);FX.play("coin");
  const cp=(v,l)=>`<button class="icbtn cp" data-cp="${esc(v)}" aria-label="Sao chép ${l}">${ic("file",16)}</button>`;
  Modal.open(`<div class="pay"><span class="kick">Bước cuối · Thanh toán</span><h2>Quét mã VietQR để chuyển khoản</h2>
   <div class="payg"><div class="pqr">${Pay.svg(amt,o.memo)}<span class="vqb">${ic("qr",16)} VietQR · ${esc(b.bankName)}</span></div>
   <div class="pinfo"><p class="amt"><small>Số tiền</small>${vnd(amt)}</p>
    <dl><dt>Ngân hàng</dt><dd>${esc(b.bankName)}${b.bankFull?`<small>${esc(b.bankFull)}</small>`:""}</dd><dt>Chủ tài khoản</dt><dd>${esc(b.name)}</dd><dt>Số tài khoản</dt><dd><b>${esc(b.acc)}</b>${cp(b.acc,"số tài khoản")}</dd><dt>Nội dung</dt><dd><b>${esc(memo)}</b>${cp(memo,"nội dung")}</dd><dt>Mã đơn</dt><dd>${esc(o.id)}</dd></dl>
    <ol class="psteps"><li>Mở ứng dụng ngân hàng, chọn <b>Quét mã QR</b>.</li><li>Đang xem trên điện thoại? Bấm <b>Lưu ảnh mã QR</b>, rồi trong ứng dụng ngân hàng chọn <b>Quét từ ảnh</b>.</li><li>Kiểm tra số tiền ${vnd(amt)} và tên ${esc(b.name)}, rồi xác nhận chuyển.</li></ol></div></div>
   <div class="row" style="justify-content:center;margin-top:14px"><button class="btn" id="paid">${ic("check",18)} Tôi đã chuyển khoản</button><a class="btn tea" id="dlq" download="VietQR-${esc(o.id)}.png">${ic("download",18)} Lưu ảnh mã QR</a><button class="btn alt" id="payLater">Trả tiền mặt khi nhận</button></div>
   <p class="note" style="text-align:center">Ứng dụng không tự đọc được tài khoản ngân hàng. Cô ${esc(CFG.teacher||"phụ trách")} sẽ đối chiếu nội dung <b>${esc(memo)}</b> trong sao kê và gọi xác nhận đơn cho bạn.</p></div>`,"wide");
  try{$("#dlq").href=Pay.png(amt,o.memo)}catch(e){$("#dlq").style.display="none"}
  document.querySelectorAll("[data-cp]").forEach(x=>x.onclick=()=>navigator.clipboard.writeText(x.dataset.cp).then(()=>toast("Đã sao chép"),()=>toast("Không sao chép được")));
  $("#paid").onclick=()=>{this.mark(o.id,"Khách báo đã chuyển khoản");this.done(o,true)};
  $("#payLater").onclick=()=>{this.mark(o.id,"Đổi sang tiền mặt khi nhận");o.pl="Tiền mặt khi nhận";o.txt=o.txt.replace(/Chuyển khoản VietQR[\s\S]*$/,"Tiền mặt khi nhận");this.done(o,false)}},
 mark(id,s){try{const a=JSON.parse(localStorage.getItem("mtvb_orders")||"[]"),x=a.find(r=>r.id===id);if(x){x.payStatus=s;localStorage.setItem("mtvb_orders",JSON.stringify(a))}}catch(e){}},
 /* Thông báo đặt hàng thành công kèm số tiền */
 done(o,ck){FX.play("win");FX.confetti();const tel=(CFG.phone||"").replace(/\D/g,"");
  Modal.open(`<div class="done"><div class="okc">${ic("check",44)}</div><h2>Đăng ký đặt hàng thành công!</h2>
   <p class="amt2"><small>${ck?"Số tiền bạn đã chuyển khoản":"Số tiền cần thanh toán khi nhận hàng"}</small>${vnd(o.t.total)}</p>
   <p>Mã đơn <b>${esc(o.id)}</b> · ${o.t.items.reduce((a,x)=>a+x.l.qty,0)} sản phẩm · ${esc(o.way)}</p>
   <p class="pst ${ck?"wait":""}">${ic(ck?"clock":"coin",18)} ${ck?"Chờ cô "+esc(CFG.teacher?CFG.teacher.split(" ").pop():"phụ trách")+" xác nhận đã nhận tiền":"Thanh toán tiền mặt khi nhận hàng"}</p>
   <p class="m">${Store.mode()==="sheet"?"Đơn đã được lưu vào bảng tính Google của nhóm.":"Bản xem thử: đơn được lưu trên máy này."} Nhóm bán hàng sẽ gọi xác nhận qua số ${esc(o.phone)}.</p>
   <pre class="out" id="oTxt"></pre><div class="row" style="justify-content:center"><button class="btn tea" id="cpO">${ic("file",18)} Sao chép đơn</button>${tel?`<a class="btn alt" href="tel:${tel}">${ic("phone",18)} Gọi ${esc(CFG.phone)}</a>`:""}<a class="btn alt" href="#ban-do" data-close>Chơi tiếp hành trình</a></div></div>`);$("#oTxt").textContent=o.txt;
  if(FX.say)FX.say(ck?"Cảm ơn bạn! Đơn trà đã được ghi nhận.":"Đặt hàng thành công, cảm ơn bạn!","happy");
  $("#cpO").onclick=()=>navigator.clipboard.writeText(o.txt).then(()=>toast("Đã sao chép đơn"),()=>toast("Không sao chép được, hãy bôi đen để chép"))}
};
