/* QUẢNG BÁ SẢN PHẨM: mùa quà, chọn quà, đặt số lượng, đại sứ lan tỏa (poster, bài đăng, mã giới thiệu), nhóm dự án và liên hệ Zalo */
const Promo=(()=>{
 const C=()=>window.MTVB_CONFIG||{};
 const TEAM_YEAR=()=>C().teamYear||"2026 – 2027";
 const TEACHER=()=>C().teacher||"Vũ Thị Dương Thùy";
 const ZNAME=()=>C().zaloName||TEACHER();
 /* Mùa bán hàng trong năm: [tháng, ngày, tên, sản phẩm gợi ý, lời mời] */
 const SEASONS=[
  [2,6,"Tết Đinh Mùi 2027","tuiqua","Quà tất niên, quà Tết: túi quà Trà Thái Nguyên và hộp Trà Tôm Nõn Thượng Hạng, sẵn để biếu. Đặt sớm để kịp giao trước 23 tháng Chạp."],
  [3,8,"Ngày Quốc tế Phụ nữ 8/3","tuiqua","Túi quà Trà Thái Nguyên kèm lời nhắn viết tay tặng mẹ, cô giáo, bạn gái."],
  [6,1,"Mùa du lịch hè","dacsan","Trà Đặc sản Thái Nguyên gói hút chân không: quà mang về sau chuyến tham quan."],
  [8,19,"Mùa thu Cách mạng","dacsan","Trà Đặc sản Thái Nguyên: quà mang về sau chuyến về nguồn ATK Định Hóa, Thủ đô gió ngàn."],
  [11,20,"Ngày Nhà giáo Việt Nam 20/11","tomnon","Hộp Trà Tôm Nõn Thượng Hạng: tri ân thầy cô bằng búp chè non nhất."]
 ];
 const TET=new Date(2027,1,6);
 const nextSeason=()=>{const now=new Date();now.setHours(0,0,0,0);let best=null;
  for(const y of [now.getFullYear(),now.getFullYear()+1])for(const s of SEASONS){const d=(s[2].startsWith("Tết")?TET:new Date(y,s[0]-1,s[1]));if(d>=now&&(!best||d<best.d))best={d,s}}
  return best};
 const days=d=>Math.max(0,Math.ceil((d-new Date())/864e5));
 const prod=id=>PRODUCTS.find(p=>p.id===id);

 /* ---------- Thẻ liên hệ: Zalo cô Thùy và nhóm ---------- */
 const zaloLink=()=>{const z=(C().zalo||"").replace(/\D/g,"");return z?"https://zalo.me/"+z:""};
 const gUrl=()=>/^https:\/\/zaloapp\.com\/qr\/g\/[A-Za-z0-9]+(\?src=qr)?$/.test(C().zaloGroupUrl||"")?C().zaloGroupUrl:"";
 const ZG=()=>C().zaloGroup||"";
 const contact=(compact)=>{const img=C().zaloImg,zl=zaloLink(),tel=(C().phone||"").replace(/\D/g,"");
  return `<div class="zc2 ${compact?"compact":""}"><div class="zc2h"><span class="kick">Liên hệ đặt trà · Tư vấn</span><h3>${ZG()?`Nhóm Zalo “${esc(ZG())}”`:esc(ZNAME())}</h3><p>Nhóm khởi nghiệp năm học ${esc(TEAM_YEAR())}${C().school?" · "+esc(C().school):""}</p></div>
   <div class="zc2b"><div class="zq2">${img?`<img src="${esc(img)}" alt="Mã QR Zalo ${esc(ZNAME())}">`:`<div class="zph">${ic("qr",54)}<span>Ảnh mã QR Zalo</span></div>`}<b>${ic("qr",14)} Quét bằng Zalo</b></div>
   <div class="zc2i"><div class="tchr"><span class="av">${esc(TEACHER().trim().split(/\s+/).pop().charAt(0))}</span><div><small>Giáo viên hướng dẫn</small><b>${esc(TEACHER())}</b></div></div>
    ${tel?`<a class="zcall" href="tel:${tel}">${ic("phone",22)}<span><small>Gọi đặt hàng</small><b>${esc(C().phone)}</b></span>${C().phoneName?`<em>${esc(C().phoneName)}</em>`:""}</a>`:""}${C().zalo?`<p class="zphone">${ic("chat",18)} Zalo: ${esc(C().zalo)}</p>`:""}
    <div class="zbtns">${gUrl()?`<a class="btn zbtn" href="${esc(gUrl())}" target="_blank" rel="noopener">${ic("users",18)} Tham gia nhóm Zalo</a>`:""}${zl?`<a class="btn zbtn" href="${zl}" target="_blank" rel="noopener">${ic("chat",18)} Nhắn Zalo</a>`:""}<a class="btn alt" href="#cua-hang">${ic("bag",18)} Xem trà</a></div></div></div>
   ${compact?"":`<p class="zc2n">${ic("users",16)} ${ZG()?"Vào nhóm Zalo để xem sản phẩm mới, đặt hàng, hỏi giá đặt số lượng hoặc mời nhóm đến giới thiệu tại trường, điểm du lịch.":"Quét mã bằng Zalo để nhắn tin đặt hàng."}</p>`}</div>`};

 /* ---------- Băng mùa quà (dùng ở trang chủ và cửa hàng) ---------- */
 const banner=()=>{const n=nextSeason();if(!n)return"";const p=prod(n.s[3]),dd=days(n.d);
  return `<div class="sbanner rv"><div class="sbart ${p.ph?"ph":""}">${Shop.pic(p)}</div><div class="sbtx"><span class="kick">Mùa quà sắp tới</span><h3>${esc(n.s[2])}</h3><p>${esc(n.s[4])}</p><div class="row"><a class="btn" href="#lan-toa" data-pg="${p.id}">${ic("gift",18)} Chọn quà ngay</a><a class="btn ghost" href="#lan-toa" data-pto="bulk">Đặt số lượng lớn</a></div></div><div class="sbcd"><b>${dd}</b><span>ngày nữa</span><small>${n.d.toLocaleDateString("vi-VN")}</small></div></div>`};

 /* ---------- Chọn quà trong 3 câu ---------- */
 const FIND=[["Bạn tặng ai?",[["Thầy cô","thayco"],["Ông bà, bố mẹ","tet"],["Bạn bè","ban"],["Khách phương xa","dulich"]]],
  ["Bạn muốn mua bao nhiêu chè?",[["100 g · 30.000 đ",0],["200 g · 60.000 đ",1],["500 g · 150.000 đ",2]]],
  ["Người nhận thích gì nhất?",[["Chè ngon, đậm vị","dam"],["Tiện mang theo","tien"],["Biếu tặng trang trọng","bieu"],["Hộp quà đẹp","dep"]]]];
 const LIKE={dam:["tomnon","dacsan"],tien:["mini","dacsan"],bieu:["tuiqua","tomnon"],dep:["tomnon","tuiqua"]};
 const finder=el=>{let k=0,ans=[];const q=()=>{if(k>=FIND.length)return res();const f=FIND[k];
   el.innerHTML=`<div class="fstep"><span class="sub">Câu ${k+1}/3</span><h3>${f[0]}</h3><div class="fopts">${f[1].map((o,i)=>`<button class="fopt" data-i="${i}">${esc(o[0])}</button>`).join("")}</div></div>`;
   el.querySelectorAll(".fopt").forEach(b=>b.onclick=()=>{FX.play("click");ans.push(f[1][+b.dataset.i][1]);k++;q()})};
  const res=()=>{const [occ,bud,like]=ans;const sc=p=>(p.occ.includes(occ)?2:0)+(LIKE[like].includes(p.id)?4-LIKE[like].indexOf(p.id):0);
   const top=PRODUCTS.slice().sort((a,b)=>sc(b)-sc(a)).slice(0,3);FX.play("coin");
   el.innerHTML=`<div class="fres"><span class="sub">Gợi ý dành cho bạn</span><div class="frow">${top.map((p,i)=>{const v=p.v[bud]||p.v[0];return `<div class="fpick ${i?"":"best"}">${i?"":`<b class="fbest">Hợp nhất</b>`}<div class="fart ${p.ph?"ph":""}">${Shop.pic(p)}</div><h4>${esc(p.name)}</h4><small>${esc(p.sub)}</small><span class="price sm">${vnd(v[1])} <small class="note">· ${esc(v[0])}</small></span><button class="btn mini tea" data-add="${p.id}" data-v="${p.v.indexOf(v)}">${ic("bag",16)} Thêm vào giỏ</button></div>`}).join("")}</div><button class="chip" id="fAgain">${ic("refresh",16)} Chọn lại</button></div>`;
   el.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>Shop.add({id:b.dataset.add,v:+b.dataset.v,qty:1},b));$("#fAgain").onclick=()=>{k=0;ans=[];q()}};
  q()};

 /* ---------- Đặt số lượng lớn ---------- */
 const TIERS=[[100,.15],[30,.10],[10,.05]];
 const tierOf=n=>{for(const t of TIERS)if(n>=t[0])return t[1];return 0};
 const bulk=el=>{const opts=PRODUCTS.map((p,i)=>`<option value="${p.id}" ${p.id==="tuiqua"?"selected":""}>${esc(p.sub)} – ${esc(p.name)}</option>`).join("");
  el.innerHTML=`<div class="bulk"><form id="bkF"><label for="bkP">Sản phẩm</label><select id="bkP">${opts}</select><label for="bkV">Khối lượng mỗi phần</label><select id="bkV"></select>
   <label for="bkN">Số phần (từ 10 phần)</label><div class="row"><input id="bkN" type="number" min="10" max="2000" value="30" inputmode="numeric"><input id="bkR" type="range" min="10" max="300" value="30" aria-label="Kéo chọn số lượng"></div>
   <label for="bkOrg">Đơn vị đặt (trường, công ty, homestay…)</label><input id="bkOrg" maxlength="80"><label for="bkPh">Số điện thoại liên hệ</label><input id="bkPh" inputmode="tel" placeholder="0912 345 678"><p class="fb" id="bkErr"></p>
   <button class="btn" id="bkGo" type="submit">${ic("send",18)} Gửi yêu cầu báo giá</button></form>
   <div class="bksum" id="bkSum"></div></div>`;
  const vs=()=>{const p=prod($("#bkP").value);$("#bkV").innerHTML=p.v.map((v,i)=>`<option value="${i}">${esc(v[0])} · ${vnd(v[1])}</option>`).join("")};
  const calc=()=>{const p=prod($("#bkP").value),v=p.v[+$("#bkV").value||0],n=Math.max(0,Math.min(2000,parseInt($("#bkN").value)||0)),logo=false,unit=v[1],sub=unit*n,r=tierOf(n),disc=Math.round(sub*r/1000)*1000,tot=sub-disc;
   $("#bkSum").innerHTML=`<div class="bkart ${p.ph?"ph":""}">${Shop.pic(p)}</div><h3>Báo giá dự kiến</h3><p><span>${n} × ${vnd(unit)}</span><b>${vnd(sub)}</b></p>${r?`<p class="ok"><span>Ưu đãi số lượng (−${r*100}%)</span><b>−${vnd(disc)}</b></p>`:`<p class="note">Từ 10 phần: giảm 5%; từ 30 phần: 10%; từ 100 phần: 15%.</p>`}<p class="tot"><span>Tạm tính</span><b>${vnd(tot)}</b></p><p class="note">Giá lẻ theo bảng báo giá; mức giảm theo số lượng là đề xuất của nhóm, cô phụ trách sẽ gọi xác nhận báo giá chính thức.</p>
    <div class="tiers">${[[10,5],[30,10],[100,15]].map(t=>`<span class="${n>=t[0]?"on":""}">${t[0]}+ phần<b>−${t[1]}%</b></span>`).join("")}</div>`;return{p,v,n,logo,sub,disc,tot}};
  vs();calc();$("#bkP").onchange=()=>{vs();calc()};$("#bkV").onchange=calc;$("#bkOrg").oninput=calc;
  $("#bkN").oninput=()=>{$("#bkR").value=Math.min(300,+$("#bkN").value||10);calc()};$("#bkR").oninput=()=>{$("#bkN").value=$("#bkR").value;calc()};
  $("#bkF").onsubmit=async e=>{e.preventDefault();const t=calc(),ph=$("#bkPh").value.replace(/[\s.]/g,"");
   if(t.n<10){$("#bkErr").textContent="Đặt số lượng lớn từ 10 phần trở lên.";return}if(!/^0\d{9}$/.test(ph)){$("#bkErr").textContent="Số điện thoại cần 10 chữ số, bắt đầu bằng 0.";return}if(!$("#bkOrg").value.trim()){$("#bkErr").textContent="Vui lòng nhập tên đơn vị đặt.";return}
   $("#bkErr").textContent="";$("#bkGo").disabled=true;
   try{const id=await Store.order({name:$("#bkOrg").value.trim(),phone:ph,way:"Báo giá số lượng",address:"",items:`${t.p.sub} – ${t.p.name} (${t.v[0]}) x${t.n}`,subtotal:t.sub,discount:t.disc,ship:0,total:t.tot,note:"Yêu cầu báo giá đặt số lượng lớn"+(st.ref?" · Mã giới thiệu "+st.ref:"")});
    FX.play("win");FX.confetti(60);Modal.open(`<div class="done"><div class="okc">${ic("check",44)}</div><h2>Đã gửi yêu cầu báo giá</h2><p>Mã yêu cầu <b>${esc(id)}</b>. Nhóm sẽ liên hệ số ${esc(ph)} để gửi báo giá chính thức.</p>${contact(true)}</div>`)}
   catch(err){$("#bkErr").textContent="Chưa gửi được: "+err.message}$("#bkGo").disabled=false}};

 /* ---------- Mã giới thiệu ---------- */
 const myCode=()=>{const u=Store.user();const base=(u?(u.name||"")+(u.id||u.cls||""):"")||st.cid||(st.cid=Math.random().toString(36).slice(2,8),save(),st.cid);let h=7;for(const c of base)h=(h*31+c.charCodeAt(0))%1679616;return "MT"+h.toString(36).toUpperCase().padStart(4,"0")};
 const validRef=c=>/^MT[A-Z0-9]{4}$/.test(String(c||"").toUpperCase());
 const link=()=>{const a=C().appUrl;if(a)return /claude\.ai\//.test(a)?a:a.split("#")[0].split("?")[0]+"?ref="+myCode()+"#cua-hang";let top=false;try{top=window.top===window}catch(_){}const u=location.href.split("#")[0].split("?")[0];return top&&u.startsWith("http")?u+"?ref="+myCode()+"#cua-hang":""};
 const readRef=()=>{try{const r=new URLSearchParams(location.search).get("ref");if(r&&validRef(r)&&r.toUpperCase()!==myCode()){st.ref=r.toUpperCase();save()}}catch(_){}};

 /* ---------- Poster quảng cáo ---------- */
 const THEMES={tet:{n:"Quà Tết",bg:"#8f1d1d",bg2:"#5e0f0f",fg:"#fff7e0",ac:"#f2c94c",kick:"QUÀ TẾT ĐINH MÙI 2027"},du:{n:"Du lịch",bg:"#0f5f4a",bg2:"#083b2e",fg:"#f2fff8",ac:"#a7f3d0",kick:"QUÀ DU LỊCH THÁI NGUYÊN"},tri:{n:"Tri ân",bg:"#e9d9bb",bg2:"#cdb48a",fg:"#2a1a10",ac:"#8f1d1d",kick:"TRI ÂN THẦY CÔ"},hoc:{n:"Học mà chơi",bg:"#1e3a8a",bg2:"#14245a",fg:"#eef2ff",ac:"#fbbf24",kick:"THƯỞNG TRÀ · GIẢI MẬT THƯ · HỌC DI SẢN"}};
 const SLOG=["Chè sạch – Thơm ngon – Đậm đà trọn vị.","Chè Thái Nguyên – Hương vị đất Việt.","Quà quê Thái Nguyên do chính học sinh bán.","Uống một chén trà, nhớ một trang sử."];
 const urlImg=src=>new Promise(r=>{if(!src)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
 const wrapT=(x,t,w)=>{const out=[];let line="";String(t).split(/\s+/).forEach(wd=>{const tt=line?line+" "+wd:wd;if(x.measureText(tt).width>w&&line){out.push(line);line=wd}else line=tt});if(line)out.push(line);return out};
 const poster=async o=>{const T=THEMES[o.th],p=prod(o.pid),F='"Be Vietnam Pro",system-ui,sans-serif';const c=document.createElement("canvas");c.width=1080;c.height=1350;const x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,T.bg);g.addColorStop(1,T.bg2);x.fillStyle=g;x.fillRect(0,0,1080,1350);
  x.globalAlpha=.08;x.fillStyle=T.ac;for(let i=0;i<9;i++){x.beginPath();x.arc(120*i+40,1300-((i*137)%220),160,0,7);x.fill()}x.globalAlpha=1;
  x.strokeStyle=T.ac;x.lineWidth=4;x.strokeRect(36,36,1008,1278);
  x.fillStyle=T.ac;x.font=`700 30px ${F}`;x.textAlign="center";x.fillText(T.kick,540,112);
  x.fillStyle=T.fg;x.font=`800 84px ${F}`;x.fillText("CHÈ THÁI NGUYÊN",540,210);x.font=`700 44px ${F}`;x.fillText("HƯƠNG VỊ ĐẤT VIỆT",540,284);
  {const ph=await urlImg(p.ph[0]);if(ph){const bx=300,by=306,bw=480,bh=556,r=26;x.save();x.shadowColor="rgba(0,0,0,.4)";x.shadowBlur=44;x.shadowOffsetY=20;x.beginPath();x.roundRect(bx,by,bw,bh,r);x.fillStyle="#fff";x.fill();x.restore();x.save();x.beginPath();x.roundRect(bx+10,by+10,bw-20,bh-20,r-8);x.clip();const s=Math.max((bw-20)/ph.width,(bh-20)/ph.height),w=ph.width*s,h=ph.height*s;x.drawImage(ph,bx+10+(bw-20-w)/2,by+10+(bh-20-h)/2,w,h);x.restore()}}
  x.fillStyle=T.ac;x.beginPath();x.arc(872,402,92,0,7);x.fill();x.fillStyle=T.bg2;x.font=`800 40px ${F}`;x.fillText(Math.round(p.v[0][1]/1000)+"K",872,400);x.font=`500 22px ${F}`;x.fillText("chỉ từ",872,362);x.fillText(p.v[0][0],872,434);
  x.fillStyle=T.fg;x.font=`800 50px ${F}`;x.fillText(p.name,540,912);x.font=`500 30px ${F}`;x.globalAlpha=.85;x.fillText(p.sub+" · "+p.tea,540,956);x.globalAlpha=1;
  x.font=`italic 500 34px ${F}`;let y=1006;wrapT(x,"“"+o.sl+"”",880).slice(0,2).forEach(l=>{x.fillText(l,540,y);y+=44});
  const zq=await urlImg(C().zaloImg);x.textAlign="left";
  x.fillStyle="#fff";x.fillRect(70,1080,940,222);
  const tx=310;if(zq){x.drawImage(zq,84,1090,202,202)}else{x.fillStyle="#0068ff";x.fillRect(84,1090,202,202);x.fillStyle="#fff";x.font=`800 40px ${F}`;x.fillText("Zalo",136,1204)}
  x.fillStyle="#1d2b22";x.font=`800 32px ${F}`;x.fillText(ZG()?"Quét mã vào nhóm Zalo":"Đặt trà qua Zalo",tx,1140);x.fillStyle="#b8322a";x.font=`800 36px ${F}`;x.fillText(ZG()?"“"+ZG()+"”":ZNAME()+(C().zalo?" · "+C().zalo:""),tx,1186);
  x.font=`500 24px ${F}`;x.fillStyle="#4b5b51";x.fillText("GV hướng dẫn: "+TEACHER(),tx,1230);x.fillText(C().phone?"Gọi đặt hàng: "+C().phone+(C().phoneName?" ("+C().phoneName+")":""):"Nhóm khởi nghiệp "+TEAM_YEAR(),tx,1262);x.fillStyle="#1d5c34";x.font=`700 24px ${F}`;x.fillText("Mã giới thiệu "+myCode()+": giảm 5% đơn đầu",tx,1292);
  return c};
 const studio=el=>{let th="tet",pid="tomnon",sl=SLOG[0],cv=null;
  el.innerHTML=`<div class="pstu"><div class="pctl"><label>1. Phong cách</label><div class="chips" id="psTh">${Object.entries(THEMES).map(([k,t])=>`<button class="chip ${k===th?"on":""}" data-th="${k}">${t.n}</button>`).join("")}</div>
   <label for="psP">2. Sản phẩm</label><select id="psP">${PRODUCTS.map(p=>`<option value="${p.id}" ${p.id===pid?"selected":""}>${esc(p.name)} · ${esc(p.sub)}</option>`).join("")}</select>
   <label>3. Khẩu hiệu</label><div class="slg" id="psS">${SLOG.map((s,i)=>`<button class="${i?"":"on"}" data-s="${i}">${esc(s)}</button>`).join("")}</div><input id="psC" maxlength="70" placeholder="Hoặc tự viết khẩu hiệu của em…">
   <div class="row" style="margin-top:14px"><button class="btn" id="psDl">${ic("download",18)} Tải poster</button><button class="btn alt" id="psSh">${ic("share",18)} Chia sẻ</button></div><p class="note">Ảnh 1080 × 1350, đúng khổ bài đăng Facebook, Zalo, Instagram. Mỗi poster in sẵn mã giới thiệu của em.</p></div>
   <div class="pprev"><img id="psImg" alt="Poster xem trước"><span class="ploading" id="psL">Đang vẽ…</span></div></div>`;
  const draw=async()=>{$("#psL").style.display="grid";cv=await poster({th,pid,sl});$("#psImg").src=cv.toDataURL("image/png");$("#psL").style.display="none"};
  el.querySelectorAll("[data-th]").forEach(b=>b.onclick=()=>{th=b.dataset.th;el.querySelectorAll("[data-th]").forEach(x=>x.classList.toggle("on",x===b));draw()});
  $("#psP").onchange=()=>{pid=$("#psP").value;draw()};
  el.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{sl=SLOG[+b.dataset.s];$("#psC").value="";el.querySelectorAll("[data-s]").forEach(x=>x.classList.toggle("on",x===b));draw()});
  let tm;$("#psC").oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{sl=$("#psC").value.trim()||SLOG[0];el.querySelectorAll("[data-s]").forEach(x=>x.classList.remove("on"));draw()},400)};
  $("#psDl").onclick=()=>{if(!cv)return;const a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download="poster-tra-thai-nguyen.png";document.body.appendChild(a);a.click();a.remove();amb("poster")};
  $("#psSh").onclick=()=>{if(!cv)return;cv.toBlob(async b=>{const f=new File([b],"tra-mat-thu.png",{type:"image/png"});
   if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:caption("tet")});amb("share")}catch(_){}}else{toast("Máy chưa hỗ trợ chia sẻ ảnh trực tiếp, em hãy tải poster rồi đăng nhé");}})};
  draw()};

 /* ---------- Bài đăng mẫu ---------- */
 const POSTS={tet:["Quà Tết","🧧 QUÀ TẾT ĐẬM VỊ THÁI NGUYÊN\nTrà Tôm Nõn Thượng Hạng hộp vàng cam, Trà Đặc sản gói hút chân không, túi quà xếp sẵn: sản phẩm của nhóm học sinh khởi nghiệp "+(C().school||"THCS")+".\n✅ Chè sạch – Thơm ngon – Đậm đà trọn vị\n✅ 100 g 30.000 đ · 200 g 60.000 đ · 500 g 150.000 đ\n✅ Chuyển khoản mã VietQR hoặc tiền mặt khi nhận"],
  thayco:["Tri ân thầy cô","🌿 TRI ÂN THẦY CÔ BẰNG BÚP CHÈ NGON NHẤT\nHộp Trà Tôm Nõn Thượng Hạng: búp non một tôm, nước xanh ánh vàng, hương cốm thơm lâu. Món quà nhỏ, tấm lòng lớn của học trò.\n💰 Chỉ từ 30.000 đ / 100 g"],
  dulich:["Quà du lịch","📍 ĐẾN THÁI NGUYÊN, MANG VỀ HƯƠNG CHÈ\nGhé ATK Định Hóa, hồ Núi Cốc, Đền Đuổm… quét mã mật thư, chơi trò chơi 3 phút, đủ 4 dấu được giảm 10% khi mua trà. Gói trà nhỏ, gói hút chân không gọn nhẹ, vừa túi xách."],
  hoc:["Mời bạn chơi","🔐 BẠN GIẢI ĐƯỢC MẬT THƯ NÀY KHÔNG?\n20-9-14 / 11-5-15\nGợi ý: A = 1, B = 2… Vào app Mật thư Việt Bắc để học Văn, Sử – Địa, GDCD qua 8 di tích Thái Nguyên, nhận dấu Hộ chiếu và ưu đãi trà."]};
 const caption=k=>{const L=link(),z=C().zalo;return `${POSTS[k][1]}\n\n${C().phone?"☎️ Gọi đặt hàng: "+C().phone+(C().phoneName?" ("+C().phoneName+")":"")+"\n":""}📲 Đặt trà qua ${ZG()?`nhóm Zalo “${ZG()}”${gUrl()?" – "+gUrl():""}`:`Zalo ${ZNAME()}${z?" – "+z:""}`}\n🎟️ Mã giới thiệu: ${myCode()} (giảm 5% đơn đầu)${L?"\n🔗 "+L:""}\n#MatThuVietBac #TraThaiNguyen #TanCuong #KhoiNghiepTHCS`};
 const posts=el=>{let k="tet";const draw=()=>{el.innerHTML=`<div class="chips">${Object.entries(POSTS).map(([id,p])=>`<button class="chip ${id===k?"on":""}" data-pk="${id}">${p[0]}</button>`).join("")}</div><pre class="out cap" id="capT"></pre><div class="row"><button class="btn tea" id="capCp">${ic("file",18)} Sao chép bài đăng</button>${navigator.share?`<button class="btn alt" id="capSh">${ic("share",18)} Chia sẻ</button>`:""}</div>`;
   $("#capT").textContent=caption(k);el.querySelectorAll("[data-pk]").forEach(b=>b.onclick=()=>{k=b.dataset.pk;FX.play("click");draw()});
   $("#capCp").onclick=()=>navigator.clipboard.writeText(caption(k)).then(()=>{toast("Đã sao chép, dán vào Facebook hoặc Zalo nhé");amb("copy")},()=>toast("Hãy bôi đen đoạn văn để sao chép"));
   if($("#capSh"))$("#capSh").onclick=()=>navigator.share({text:caption(k)}).then(()=>amb("share")).catch(()=>{})};draw()};

 /* ---------- Điểm Đại sứ ---------- */
 const amb=k=>{st.amb=st.amb||{};st.amb[k]=(st.amb[k]||0)+1;const n=Object.values(st.amb).reduce((a,b)=>a+b,0);st.xp=(st.xp||0)+5;
  if(n===3){st.ambBadge=Date.now();FX.confetti(70);FX.say("Em đã thành Đại sứ Trà Mật thư! Cảm ơn em đã lan tỏa quê hương.","yay")}save();const e=$("#ambN");if(e)e.innerHTML=ambHtml()};
 const ambHtml=()=>{const a=st.amb||{},n=Object.values(a).reduce((x,y)=>x+y,0);return `<div class="ambbar"><i style="width:${Math.min(100,n/3*100)}%"></i></div><p>${n>=3?`${ic("star",18)} <b>Đại sứ Trà Mật thư</b>: em đã lan tỏa ${n} lần.`:`Lan tỏa thêm <b>${3-n}</b> lần (tải poster, sao chép hay chia sẻ bài đăng) để nhận huy hiệu Đại sứ.`}</p>`};

 /* ---------- Hành trình sản phẩm ---------- */
 const JOURNEY=[["leaf","Hái chè","Búp chè non từ vùng chè Thái Nguyên, hái đúng độ một tôm hai lá."],["flame","Sao chè","Chè được sao khô giữ hương cốm, vị chát dịu, hậu ngọt."],["shield","Đóng gói","Cân theo gói 100 g, 200 g, 500 g; hút chân không hoặc cho vào hộp, túi quà; dán tem của trường."],["coin","Bán hàng","Học sinh nhận đơn; khách chuyển khoản bằng mã VietQR hoặc trả tiền mặt khi nhận."],["gift","Trao tay","Người nhận thưởng trà và được mời vào app học về di sản Thái Nguyên."]];
 const ROLES=[["flag","Trưởng nhóm","Điều phối kế hoạch, thuyết trình dự án"],["book","Nội dung học tập","Biên soạn mật thư, câu hỏi Văn, Sử – Địa, GDCD"],["image","Hình ảnh","Chụp ảnh sản phẩm, làm poster, video"],["share","Truyền thông","Quản lí trang Facebook, Zalo, video giới thiệu"],["coin","Bán hàng – tài chính","Nhận đơn, ghi sổ thu chi, chăm sóc khách"]];
 const team=()=>{const t=C().team&&C().team.length?C().team:null,ph=C().groupImg,CL=["#1d5c34","#2563eb","#b8322a","#d97706","#7c3aed"];
  return `<div class="tm2"><div class="tm2h"><span class="kick">Nhóm khởi nghiệp năm học ${esc(TEAM_YEAR())}</span><h3>Học sinh làm, học sinh bán, học sinh lan tỏa</h3><span class="tchip">${ic("star",14)} Giáo viên hướng dẫn: <b>${esc(TEACHER())}</b></span></div>
   <div class="tm2b ${ph?"hasph":""}"><div class="tm2p">${ph?`<img src="${esc(ph)}" alt="Nhóm khởi nghiệp năm học ${esc(TEAM_YEAR())}">`:`<div class="tm2ph">${ic("users",44)}<b>Ảnh nhóm khởi nghiệp</b><small>năm học ${esc(TEAM_YEAR())}</small></div>`}</div>
   <div class="tm2r">${(t||ROLES.map(r=>({role:r[1],job:r[2],i:r[0]}))).map((m,k)=>`<div class="tr2" style="--c:${CL[k%CL.length]}"><span class="ti">${ic(m.i||"user",22)}</span><div><b>${esc(m.role)}</b>${m.name?`<span>${esc(m.name)}</span>`:""}<small>${esc(m.job||"")}</small></div></div>`).join("")}</div></div></div>`};

 /* ---------- Trang Lan tỏa ---------- */
 let built=false;
 const show=(to)=>{const el=$("#promoIn");if(!built){built=true;const n=nextSeason();
  el.innerHTML=`<div class="band promohero"><div class="wrap"><a class="back" href="#cua-hang">${ic("arrow",16)} Cửa hàng Trà Mật thư</a><span class="kick">Lan tỏa Trà Mật thư</span><h1>Một món quà, ba niềm vui: <em>ngon</em>, <em>đẹp</em>, <em>có chuyện để kể</em></h1><p class="lead">Chọn quà trong 3 câu hỏi, đặt số lượng cho tập thể, hoặc trở thành Đại sứ: tự làm poster, bài đăng và chia sẻ mã giới thiệu của em.</p>
   <div class="pjump">${[["finder","gift","Chọn quà"],["bulk","users","Đặt số lượng"],["amb","share","Đại sứ lan tỏa"],["story","leaf","Hành trình chén trà"],["lienhe","chat","Liên hệ Zalo"]].map(x=>`<a href="#lan-toa" data-pto="${x[0]}">${ic(x[1],18)} ${x[2]}</a>`).join("")}</div></div></div>
   <div class="band"><div class="wrap">${banner()}</div></div>
   <div class="band soft" id="pg-finder"><div class="wrap"><div class="shead"><span class="kick dark">30 giây</span><h2>Chọn quà trong 3 câu hỏi</h2><p>Trả lời nhanh, ứng dụng gợi ý 3 sản phẩm hợp người nhận.</p></div><div class="finder" id="finder"></div></div></div>
   <div class="band" id="pg-bulk"><div class="wrap"><div class="shead"><span class="kick dark">Quà tặng tập thể</span><h2>Đặt số lượng cho trường, công ty, homestay</h2><p>Hội nghị, tri ân thầy cô, quà Tết khách hàng, quà lưu niệm cho đoàn tham quan: giảm đến 15% theo số lượng.</p></div><div id="bulkIn"></div></div></div>
   <div class="band kraftband" id="pg-amb"><div class="wrap"><div class="shead"><span class="kick dark">Đại sứ Trà Mật thư</span><h2>Em quảng bá, quê hương được biết đến</h2><p>Học sinh tự làm poster và bài đăng có mã giới thiệu riêng. Người mua nhập mã được giảm 5%, em được cộng điểm và nhận huy hiệu Đại sứ.</p></div>
    <div class="ambtop"><div class="refc"><span class="sub">Mã giới thiệu của em</span><b class="code" id="myRef">${myCode()}</b><div class="row"><button class="btn mini tea" id="cpRef">${ic("file",16)} Sao chép mã</button>${link()?`<button class="btn mini alt" id="cpLink">${ic("link",16)} Sao chép đường link</button>`:""}</div><div id="ambN">${ambHtml()}</div></div>
    <div class="refhow"><h4>Cách làm Đại sứ</h4><ol><li>Tạo poster hoặc chọn bài đăng mẫu bên dưới.</li><li>Đăng lên trang của lớp, nhóm Zalo gia đình (có sự đồng ý của bố mẹ).</li><li>Người mua nhập mã <b>${myCode()}</b> khi đặt hàng để được giảm 5%.</li></ol><p class="note">An toàn trên mạng: không đăng số điện thoại, địa chỉ nhà, trường lớp của em lên bài công khai.</p></div></div>
    <h3 class="sth">${ic("image",20)} Xưởng poster</h3><div id="studioIn"></div>
    <h3 class="sth">${ic("file",20)} Bài đăng mẫu</h3><div class="posts" id="postsIn"></div></div></div>
   <div class="band" id="pg-story"><div class="wrap"><div class="shead"><span class="kick dark">Minh bạch nguồn gốc</span><h2>Từ đồi chè đến tay người nhận</h2></div><div class="journey">${JOURNEY.map((j,i)=>`<div class="jst rv"><span class="jn">${i+1}</span>${ic(j[0],26)}<h4>${j[1]}</h4><p>${j[2]}</p></div>`).join("")}</div>
    <div class="seasons"><h3>Lịch mùa quà trong năm</h3><div class="srow">${SEASONS.map(s=>{const p=prod(s[3]);return `<a href="#lan-toa" class="sit ${n&&n.s===s?"on":""}" data-pg="${p.id}"><small>${s[0]===2&&s[2].startsWith("Tết")?"Tháng 1 – 2":s[1]+"/"+s[0]}</small><b>${esc(s[2])}</b><span>${esc(p.name)}</span></a>`}).join("")}</div></div></div></div>
   <div class="band soft" id="pg-lienhe"><div class="wrap two">${contact()}${team()}</div></div>`;
  finder($("#finder"));bulk($("#bulkIn"));studio($("#studioIn"));posts($("#postsIn"));wire(el);
  $("#cpRef").onclick=()=>navigator.clipboard.writeText(myCode()).then(()=>toast("Đã sao chép mã "+myCode()),()=>{});
  if($("#cpLink"))$("#cpLink").onclick=()=>navigator.clipboard.writeText(link()).then(()=>{toast("Đã sao chép đường link giới thiệu");amb("link")},()=>{})}
  if(to)setTimeout(()=>{const t=$("#pg-"+to);if(t)t.scrollIntoView({behavior:"smooth",block:"start"})},60)};
 const wire=root=>root.querySelectorAll("[data-pto],[data-pg]").forEach(a=>{if(a.dataset.w)return;a.dataset.w=1;a.addEventListener("click",e=>{const to=a.dataset.pto||(a.dataset.pg?"bulk":null);
   if(a.dataset.pg){window._pgPick=a.dataset.pg}
   if(location.hash==="#lan-toa"){e.preventDefault();show(a.dataset.pg?"finder":to)}else{window._pgTo=a.dataset.pg?"finder":to}
   if(a.dataset.pg){setTimeout(()=>{const s=$("#bkP");if(s){s.value=a.dataset.pg;s.dispatchEvent(new Event("change"))}},80)}})});
 const landing=el=>{if(!el)return;el.innerHTML=`${banner()}<div class="two lcontact">${contact(true)}<div class="ambcta"><span class="kick dark">Đại sứ lan tỏa</span><h3>Em cũng có thể bán trà cho quê hương</h3><p>Tạo poster 1 chạm, bài đăng mẫu và mã giới thiệu riêng: người mua giảm 5%, em nhận huy hiệu Đại sứ.</p><div class="row"><a class="btn" href="#lan-toa" data-pto="amb">${ic("share",18)} Làm poster ngay</a><a class="btn alt" href="#lan-toa" data-pto="finder">${ic("gift",18)} Chọn quà 30 giây</a></div></div></div>`;wire(el)};
 const shopBar=el=>{if(!el)return;el.innerHTML=banner();wire(el.closest(".band")||el)};
 readRef();
 return{show,landing,shopBar,contact,team,wire,myCode,validRef,caption,nextSeason};
})();
window.Promo=Promo;
document.addEventListener("click",e=>{const i=e.target.closest(".tm2b.hasph img");if(!i)return;Modal.open(`<img src="${i.getAttribute("src")}" alt="${i.alt}" style="width:100%;border-radius:14px">`)});
