/* MÃ QR TRONG APP – tạo ngay trên máy (thư viện qrcode.js), không gửi dữ liệu đi đâu.
   - Mỗi trạm, mỗi câu chuyện Kho kí ức có mã QR riêng dẫn thẳng tới trang đó.
   - Trang #ma-qr: bảng tất cả mã QR để in, dán tại di tích, lớp học, quầy trà. */
const QR=(()=>{
 const base=()=>{const a=(window.MTVB_CONFIG||{}).appUrl||"";return (/^https?:\/\//.test(a)&&!/claude\.ai\//.test(a)?a:location.href).split("#")[0].split("?")[0]};
 const url=h=>base()+(h?"#"+h:"");
 const mx=t=>{const q=qrcode(0,"M");q.addData(t);q.make();const n=q.getModuleCount(),m=[];for(let r=0;r<n;r++){m.push([]);for(let c=0;c<n;c++)m[r].push(q.isDark(r,c))}return m};
 const svg=(t,col="#123d22")=>{const m=mx(t),n=m.length,q=3;let d="";m.forEach((row,r)=>row.forEach((on,c)=>{if(on)d+=`M${c+q} ${r+q}h1v1h-1z`}));
  return `<svg class="qrs" viewBox="0 0 ${n+2*q} ${n+2*q}" role="img" aria-label="Mã QR" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="${col}"/></svg>`};
 const wrapTxt=(x,s,w)=>{const o=[];let l="";String(s).split(" ").forEach(k=>{const t=l?l+" "+k:k;if(x.measureText(t).width>w&&l){o.push(l);l=k}else l=t});if(l)o.push(l);return o};
 // Ảnh PNG có tiêu đề để tải về, in hoặc gửi Zalo
 const png=(t,title,sub,col="#123d22")=>{const m=mx(t),n=m.length,cs=Math.floor(520/n),W=640,x0=Math.round((W-n*cs)/2),y0=190,c=document.createElement("canvas"),x=c.getContext("2d");
  x.font="800 34px 'Be Vietnam Pro',sans-serif";const L=wrapTxt(x,title,W-60).slice(0,2);const H=y0+n*cs+150+(L.length-1)*40;c.width=W;c.height=H;
  x.fillStyle="#fff";x.fillRect(0,0,W,H);x.fillStyle=col;x.fillRect(0,0,W,150);x.textAlign="center";x.fillStyle="#f3efe2";
  x.font="700 22px 'Be Vietnam Pro',sans-serif";x.fillText("MẬT THƯ VIỆT BẮC · QUÉT ĐỂ KHÁM PHÁ",W/2,48);x.font="800 34px 'Be Vietnam Pro',sans-serif";L.forEach((l,i)=>x.fillText(l,W/2,96+i*40));
  x.fillStyle=col;m.forEach((row,r)=>row.forEach((on,k)=>{if(on)x.fillRect(x0+k*cs,y0+(L.length-1)*40+r*cs,cs,cs)}));
  x.fillStyle="#55625a";x.font="600 22px 'Be Vietnam Pro',sans-serif";const yb=y0+(L.length-1)*40+n*cs+50;x.fillText(sub||"",W/2,yb);x.font="500 18px 'Be Vietnam Pro',sans-serif";x.fillText(t.length>60?t.slice(0,57)+"…":t,W/2,yb+40);
  return c.toDataURL("image/png")};
 const slug=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/gi,"d").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase();
 // Cửa sổ mã QR: một hoặc nhiều mã (ví dụ: trang câu chuyện + video)
 const open=(title,items)=>{const it=items.filter(Boolean);
  Modal.open(`<h2>${ic("qr",22)} ${esc(title)}</h2><div class="qrm">${it.map((o,i)=>`<figure class="qrf">${svg(o.u,o.c)}<figcaption><b>${esc(o.t)}</b><small>${esc(o.u)}</small></figcaption><div class="row qrb"><button class="btn tea sm2" data-dl="${i}">${ic("download",16)} Tải ảnh</button><button class="btn alt sm2" data-cp="${i}">${ic("link",16)} Sao chép link</button></div></figure>`).join("")}</div>
  <p class="note">Mở camera điện thoại hoặc Zalo để quét. Có thể in ảnh này dán tại di tích, góc lớp học hoặc trên hộp trà.</p><div class="row"><a class="btn alt" href="#ma-qr" data-close>${ic("grid",18)} Xem bảng mã QR để in</a><button class="btn" data-close>Đóng</button></div>`,"qrbox");
  const m=$("#modalIn");
  m.querySelectorAll("[data-dl]").forEach(b=>b.onclick=()=>{const o=it[+b.dataset.dl],a=document.createElement("a");a.href=png(o.u,o.t,o.s||title,o.c);a.download="ma-qr-"+slug(o.t)+".png";document.body.appendChild(a);a.click();a.remove();toast("Đã tải ảnh mã QR")});
  m.querySelectorAll("[data-cp]").forEach(b=>b.onclick=()=>{const u=it[+b.dataset.cp].u;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast("Đã sao chép link"),()=>prompt("Sao chép link:",u))})};
 // Bảng mã QR để in
 const sheet=el=>{const ST=S.map((o,i)=>({t:"Trạm "+(i+1)+": "+o.n,s:o.p,u:url("tram-"+o.id),c:"#123d22"}));
  const KU=(typeof Memory!=="undefined"?Memory.list:[]).map(m=>({t:m.t.replace(/[“”"]/g,""),s:m.y+" · Kho kí ức",u:url("ku-"+m.id),c:"#4a1a12"}));
  const VD=(typeof Memory!=="undefined"?Memory.list:[]).filter(m=>m.v.length).map(m=>({t:m.v[0][1],s:"Video · "+m.t.replace(/[“”"]/g,""),u:"https://www.youtube.com/watch?v="+m.v[0][0],c:"#5a1410"}));
  const MAIN=[{t:"App Mật thư Việt Bắc",s:"Trang chủ",u:url(""),c:"#123d22"},{t:"Kho kí ức Việt Bắc",s:"9 câu chuyện kháng chiến",u:url("kho-ki-uc"),c:"#4a1a12"},{t:"Mua Trà Mật thư",s:"Cửa hàng của nhóm",u:url("cua-hang"),c:"#5a1410"},{t:"Đánh giá sản phẩm",s:"Gửi cảm nhận của bạn",u:url("danh-gia"),c:"#3d2c00"}];
  const grp=(k,h,d,arr)=>`<section class="qrg" data-g="${k}"><h2>${h}</h2><p class="m noprint">${d}</p><div class="qrgrid">${arr.map((o,i)=>`<figure class="qrc">${svg(o.u,o.c)}<figcaption><b>${esc(o.t)}</b><small>${esc(o.s)}</small></figcaption><button class="btn alt sm2 noprint" data-g="${k}" data-i="${i}">${ic("download",15)} Tải ảnh</button></figure>`).join("")}</div></section>`;
  const G={main:MAIN,tram:ST,ku:KU,vd:VD};
  el.innerHTML=`<div class="band hero noprint"><div class="wrap"><span class="kick">Bảng mã QR</span><h1>Quét là học, quét là đi</h1><p>Mỗi mã dẫn thẳng tới một trạm, một câu chuyện hoặc một video. In và dán tại di tích, lớp học, quầy trà, hoặc tải ảnh gửi Zalo.</p>
   <div class="row qrtool"><button class="chip on" data-f="all">Tất cả</button><button class="chip" data-f="main">App</button><button class="chip" data-f="tram">8 trạm</button><button class="chip" data-f="ku">Kho kí ức</button><button class="chip" data-f="vd">Video</button><button class="btn" id="qrPrint">${ic("file",18)} In bảng mã QR</button><a class="btn alt" href="ma-qr-8-tram.pdf" target="_blank" rel="noopener" download>${ic("download",18)} Tải bản in A4 cho 8 trạm (PDF)</a></div></div></div>
   <div class="band"><div class="wrap qrsheet"><p class="qrhead">Mật thư Việt Bắc · Học Sử – Địa, Văn, GDCD qua di sản Thái Nguyên · ${esc(base().replace(/^https?:\/\//,"").replace(/\/$/,""))}</p>
   ${grp("main","Mã QR chính","Dán ở quầy bán trà, bảng tin của lớp, trên tờ rơi.",MAIN)}
   ${grp("tram","Mã QR 8 trạm di tích","Dán tại từng điểm di tích: du khách quét, giải mật thư và nhận dấu trong 3 – 5 phút.",ST)}
   ${grp("ku","Mã QR Kho kí ức","Dán trong lớp học hoặc phòng truyền thống: học sinh quét để đọc, nghe kể câu chuyện kháng chiến.",KU)}
   ${grp("vd","Mã QR video tư liệu","Quét để mở video trên YouTube. Thầy cô nên xem trước video.",VD)}</div></div>`;
  let f="all";const apply=()=>el.querySelectorAll(".qrg").forEach(s=>s.style.display=f==="all"||s.dataset.g===f?"":"none");
  el.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{f=b.dataset.f;el.querySelectorAll("[data-f]").forEach(x=>x.classList.toggle("on",x===b));apply()});
  el.querySelectorAll("button[data-g]").forEach(b=>b.onclick=()=>{const o=G[b.dataset.g][+b.dataset.i],a=document.createElement("a");a.href=png(o.u,o.t,o.s,o.c);a.download="ma-qr-"+slug(o.t)+".png";document.body.appendChild(a);a.click();a.remove();toast("Đã tải ảnh mã QR")});
  $("#qrPrint").onclick=()=>window.print()};
 return{svg,png,url,open,sheet};
})();
window.QR=QR;
