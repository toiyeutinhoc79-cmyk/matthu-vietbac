/* Thanh toán chuyển khoản bằng mã VietQR (chuẩn EMVCo của NAPAS).
   Mã được tạo ngay trên máy, có sẵn số tiền và nội dung chuyển khoản; không gửi dữ liệu đi đâu.
   Tài khoản nhận tiền khai báo trong config.js (mục bank). */
const Pay=(()=>{
 const B=()=>Object.assign({bin:"970418",acc:"",name:"",bankName:"BIDV"},(window.MTVB_CONFIG||{}).bank||{});
 const ok=()=>!!(B().acc&&B().bin&&typeof qrcode==="function");
 const f=(id,v)=>id+String(v.length).padStart(2,"0")+v;
 const crc=s=>{let c=0xFFFF;for(const b of new TextEncoder().encode(s)){c^=b<<8;for(let i=0;i<8;i++)c=c&0x8000?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,"0")};
 // Nội dung chuyển khoản: chỉ chữ không dấu, số và dấu cách để mọi ngân hàng đọc được
 const memo=t=>String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").replace(/[^A-Za-z0-9 ]/g," ").replace(/\s+/g," ").trim().slice(0,25);
 const payload=(amount,note)=>{const b=B(),a=Math.round(+amount||0),m=memo(note);
  let p=f("00","01")+f("01",a?"12":"11")+f("38",f("00","A000000727")+f("01",f("00",b.bin)+f("01",b.acc))+f("02","QRIBFTTA"))+f("53","704")+(a?f("54",String(a)):"")+f("58","VN")+(m?f("62",f("08",m)):"")+"6304";
  return p+crc(p)};
 const matrix=t=>{const q=qrcode(0,"M");q.addData(t);q.make();const n=q.getModuleCount(),m=[];for(let r=0;r<n;r++){m.push([]);for(let c=0;c<n;c++)m[r].push(q.isDark(r,c))}return m};
 const svg=(amount,note)=>{const m=matrix(payload(amount,note)),n=m.length,q=4;let d="";m.forEach((row,r)=>row.forEach((on,c)=>{if(on)d+=`M${c+q} ${r+q}h1v1h-1z`}));
  return `<svg class="vqr" viewBox="0 0 ${n+2*q} ${n+2*q}" role="img" aria-label="Mã VietQR chuyển khoản" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#0b2545"/></svg>`};
 // Ảnh PNG để khách lưu về máy rồi chọn "Quét mã từ ảnh" trong ứng dụng ngân hàng
 const png=(amount,note)=>{const b=B(),m=matrix(payload(amount,note)),n=m.length,cs=Math.floor(560/n),W=720,H=1010,x0=(W-n*cs)/2,y0=150;
  const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  x.fillStyle="#fff";x.fillRect(0,0,W,H);x.fillStyle="#0b2545";x.fillRect(0,0,W,110);
  x.fillStyle="#fff";x.textAlign="center";x.font="700 40px 'Be Vietnam Pro',sans-serif";x.fillText("VietQR · "+b.bankName,W/2,70);
  x.fillStyle="#0b2545";m.forEach((row,r)=>row.forEach((on,k)=>{if(on)x.fillRect(x0+k*cs,y0+r*cs,cs,cs)}));
  const yb=y0+n*cs+60;x.fillStyle="#b8322a";x.font="800 52px 'Be Vietnam Pro',sans-serif";x.fillText(vnd(amount),W/2,yb);
  x.fillStyle="#18231b";x.font="700 30px 'Be Vietnam Pro',sans-serif";x.fillText(b.name,W/2,yb+52);
  x.font="500 28px 'Be Vietnam Pro',sans-serif";x.fillText(b.bankName+" · "+b.acc,W/2,yb+94);x.fillText("Nội dung: "+memo(note),W/2,yb+134);
  return c.toDataURL("image/png")};
 return{ok,payload,svg,png,memo,bank:B};
})();
window.Pay=Pay;
