/* Lớp cộng đồng: Mật thư mỗi ngày (chuỗi ngày), Bảng vàng, Thẻ chia sẻ, Triển lãm tác phẩm */
const Social=(()=>{
 const K=Rooms.K;
 const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
 const today=()=>ymd(new Date()),yest=()=>{const d=new Date();d.setDate(d.getDate()-1);return ymd(d)};
 const first=n=>String(n||"").trim().split(/\s+/).slice(-1)[0]||"Bạn";
 const ls={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

 /* ---- Mật thư mỗi ngày ---- */
 const DQ=[["Ngữ văn","Truyền thuyết thường có đặc điểm nào?",["Kể về nhân vật, sự kiện lịch sử, có yếu tố kì ảo","Chỉ có con vật biết nói","Là chuyện cười hằng ngày","Luôn viết bằng thơ"],0],
  ["Ngữ văn","Thể thơ lục bát gồm các cặp câu có số chữ là:",["6 – 8","7 – 7","5 – 5","8 – 8"],0],
  ["Ngữ văn","Câu tục ngữ “Uống nước nhớ nguồn” khuyên ta điều gì?",["Biết ơn những người đi trước","Uống nước sạch","Đi tìm nguồn nước","Tiết kiệm nước"],0],
  ["Ngữ văn","Trong câu “Trăng lồng cổ thụ bóng lồng hoa”, từ nào được lặp lại?",["lồng","trăng","hoa","bóng"],0],
  ["Ngữ văn","Văn bản thuyết minh về một di tích cần nhất điều gì?",["Thông tin chính xác, khách quan","Nhiều chi tiết tưởng tượng","Chỉ bày tỏ cảm xúc","Càng dài càng tốt"],0],
  ["Ngữ văn","Bài thơ “Nguyên tiêu” (Rằm tháng giêng) được Bác Hồ viết bằng:",["Chữ Hán","Chữ Quốc ngữ","Tiếng Pháp","Chữ Nôm"],0],
  ["Ngữ văn","Ngày thơ Việt Nam được tổ chức vào dịp nào?",["Rằm tháng Giêng","Mùng 2 tháng 9","Tết Trung thu","Ngày 20 tháng 11"],0],
  ["GDCD","Thấy bạn khắc tên lên tường di tích, em nên:",["Nhắc nhở bạn, báo ban quản lí nếu cần","Khắc theo cho vui","Chụp ảnh đăng mạng chế giễu","Làm ngơ"],0],
  ["GDCD","Tiết kiệm là:",["Sử dụng hợp lí, đúng mức tiền của, thời gian, sức lực","Không bao giờ tiêu tiền","Mua thật nhiều khi rẻ","Dùng đồ của người khác"],0],
  ["GDCD","Người từ đủ bao nhiêu tuổi có thể bị xử phạt vi phạm hành chính?",["14 tuổi","10 tuổi","12 tuổi","20 tuổi"],0],
  ["GDCD","Tôn trọng sự đa dạng của các dân tộc thể hiện qua việc:",["Tìm hiểu, trân trọng phong tục, trang phục, tiếng nói các dân tộc","Chê cười trang phục lạ","Chỉ chơi với bạn cùng dân tộc","Bắt chước để trêu đùa"],0],
  ["GDCD","Trung thực là:",["Tôn trọng sự thật, dám nhận lỗi","Kể mọi bí mật cho người lạ","Nói dối để được khen","Giấu lỗi để khỏi bị phạt"],0],
  ["GDCD","Một ý tưởng kinh doanh tốt cần:",["Đáp ứng nhu cầu khách hàng và hợp pháp","Bắt chước y hệt người khác","Bán càng đắt càng tốt","Không cần tính chi phí"],0],
  ["GDCD","Lập luận nào là lập luận yếu?",["“Ai phản đối là không yêu quê hương”","“Dự án cần đánh giá tác động môi trường”","“Luật Di sản quy định vùng bảo vệ di tích”","“Nên khảo sát ý kiến người dân”"],0]];
 const pool=()=>[...S.flatMap(o=>o.qs),...DQ];
 const todays=()=>{const P=pool();let h=0;for(const c of today())h=(h*31+c.charCodeAt(0))>>>0;const r=()=>(h=(h*1103515245+12345)>>>0)/4294967296,out=[];while(out.length<3){const k=Math.floor(r()*P.length);if(!out.includes(k))out.push(k)}return out.map(k=>P[k])};
 const ds=()=>{if(!st.daily||typeof st.daily!=="object")st.daily={d:"",n:0,best:0};return st.daily};
 const streak=()=>{const d=ds();return d.d===today()||d.d===yest()?d.n:0};
 const doneToday=()=>ds().d===today();
 const daily=()=>{const qs=todays().map(q=>[q[1],q[2],q[3]||0,`Môn ${q[0]}. Đáp án: ${q[2][q[3]||0]}.`]),again=doneToday();
  Modal.open(`<div class="dhead"><span class="dfl">${ic("flame",30)}<b>${streak()}</b></span><div><span class="kick dark">Mật thư hôm nay · ${new Date().toLocaleDateString("vi-VN")}</span><h2>3 câu hỏi, 1 phút, giữ chuỗi ngày!</h2></div></div><div id="dst" class="gstage"></div>`,"wide");
  const el=$("#dst");K.mcq(el,qs,(sc,max)=>{let xp=0;const d=ds();
   if(!again){d.n=d.d===yest()?d.n+1:1;d.d=today();d.best=Math.max(d.best||0,d.n);xp=10+sc*5;st.xp=(st.xp||0)+xp;st.hist.unshift({t:Date.now(),k:"daily",d:`Mật thư hôm nay: ${sc}/${max}, chuỗi ${d.n} ngày`});st.hist=st.hist.slice(0,30);save();if(App.header)App.header();Store.progress({station:"daily",stationName:"Mật thư hôm nay",game:today(),score:sc,max,stars:sc>=3?3:sc>=2?2:sc,stamped:false})}
   el.innerHTML=`<div class="gres pop"><h2>${sc===max?"Trọn vẹn!":"Hoàn thành!"}</h2><div class="dbig">${ic("flame",54)}<b>${d.n}</b><span>ngày liên tiếp</span></div><div class="rstat"><div><b>${sc}/${max}</b><span>đúng</span></div><div><b class="xpn">+${xp}</b><span>XP</span></div><div><b>${d.best||d.n}</b><span>kỉ lục</span></div></div>${again?`<p class="note">Hôm nay em đã nhận XP rồi, lượt này là luyện tập. Mai quay lại nhé!</p>`:`<p class="rmsg">Mai quay lại để giữ chuỗi ${d.n+1} ngày nhé!</p>`}<div class="row" style="justify-content:center"><button class="btn alt" id="dsh">${ic("gift",18)} Tạo thẻ chia sẻ</button><button class="btn tea" data-close>Xong</button></div></div>`;
   el.querySelector("[data-close]").onclick=()=>Modal.close();el.querySelector("#dsh").onclick=()=>share({kick:"Mỗi ngày một mật thư",title:`Chuỗi ${d.n} ngày học di sản!`,body:`Hôm nay mình trả lời đúng ${sc}/${max} câu về Lịch sử, Địa lí, Ngữ văn, GDCD quê hương Thái Nguyên. Bạn có giữ được chuỗi như mình không?`,foot:first(Store.user()&&Store.user().name)});
   if(sc>=2){FX.play("win");FX.confetti(80)}else FX.play("lose");if(window.App&&App.refresh)App.refresh()},"Mật thư hôm nay")};
 const dailyCard=()=>`<div class="ecard daily"><div class="etop"><span class="dfl">${ic("flame",26)}<b>${streak()}</b></span><div><b>Mật thư hôm nay</b><span>${doneToday()?"Đã hoàn thành, mai quay lại nhé!":"3 câu hỏi mới mỗi ngày · +10 – 25 XP"}</span></div></div><div class="week">${[6,5,4,3,2,1,0].map(k=>{const d=new Date();d.setDate(d.getDate()-k);const n=streak(),on=doneToday()?k<n:(k>=1&&k<=n);return `<i class="${on?"on":""} ${k===0?"today":""}">${"CN T2 T3 T4 T5 T6 T7".split(" ")[d.getDay()]}</i>`}).join("")}</div><button class="btn tea" data-daily>${ic("play",18)} ${doneToday()?"Luyện thêm":"Mở mật thư"}</button></div>`;

 /* ---- Bảng vàng ---- */
 const pts=o=>10*(Object.values(o.best||{}).reduce((a,b)=>a+(+b||0),0)+Object.values(o.badges||{}).reduce((a,b)=>a+(+b||0),0));
 const localBoard=()=>{const acc=ls.get("mtvb_accounts",{}),people=[];
  Object.keys(acc).forEach(u=>{const o=ls.get("mtvb_u_"+u,null);if(o)people.push({name:first(acc[u].name),cls:acc[u].cls||"",pts:pts(o),me:Store.user()&&Store.user().username===u})});
  if(!Store.user()&&pts(st)>0)people.push({name:"Em (khách)",cls:"",pts:pts(st),me:true});
  return{people,src:"Xếp hạng các tài khoản trên thiết bị này"}};
 const board=async()=>{let r=null;try{r=await Store.board()}catch(e){}if(r&&r.people){const me=Store.user();r.people.forEach(p=>p.me=!!(me&&p.u===me.username));return{people:r.people,src:"Xếp hạng toàn bộ người chơi"}}return localBoard()};
 const classes=ps=>{const m={};ps.forEach(p=>{if(!p.cls)return;const k=p.cls.toUpperCase();m[k]=m[k]||{cls:k,pts:0,n:0};m[k].pts+=p.pts;m[k].n++});return Object.values(m).sort((a,b)=>b.pts-a.pts)};
 const boardCard=(el,lim=5)=>{el.innerHTML=`<div class="ecard board"><div class="etop"><span class="dfl gold">${ic("trophy",26)}</span><div><b>Bảng vàng</b><span>Điểm = tổng số sao × 10</span></div></div><div class="btabs"><button class="on" data-bt="p">Cá nhân</button><button data-bt="c">Theo lớp</button></div><div class="blist"><p class="note">Đang tải…</p></div></div>`;
  board().then(({people,src})=>{people.sort((a,b)=>b.pts-a.pts);const C=classes(people);let tab="p";
   const draw=()=>{const L=tab==="p"?people.slice(0,lim):C.slice(0,lim);el.querySelector(".blist").innerHTML=(L.length?`<ol>${L.map((p,k)=>`<li class="${p.me?"me":""}"><span class="rk r${k+1}">${k+1}</span><b>${esc(tab==="p"?p.name:"Lớp "+p.cls)}</b><em>${tab==="p"?esc(p.cls?"Lớp "+p.cls:""):p.n+" bạn"}</em><strong>${p.pts}</strong></li>`).join("")}</ol>`:`<p class="note">${tab==="p"?"Chưa có ai trên bảng. Hãy là người đầu tiên!":"Chưa có lớp nào. Khi đăng kí, ghi lớp để cùng lớp thi đua nhé."}</p>`)+`<p class="note">${src}. Chỉ hiện tên gọi và lớp.</p>`};
   el.querySelectorAll("[data-bt]").forEach(b=>b.onclick=()=>{tab=b.dataset.bt;el.querySelectorAll("[data-bt]").forEach(x=>x.classList.toggle("on",x===b));draw()});draw()})};

 /* ---- Thẻ chia sẻ (ảnh PNG 1080 × 1350) ---- */
 const wrap=(x,t,w)=>{const out=[];String(t).split("\n").forEach(par=>{let line="";par.split(/\s+/).forEach(wd=>{const tt=line?line+" "+wd:wd;if(x.measureText(tt).width>w&&line){out.push(line);line=wd}else line=tt});out.push(line)});return out};
 const share=async o=>{const c=document.createElement("canvas");c.width=1080;c.height=1350;const x=c.getContext("2d"),F='"Be Vietnam Pro",system-ui,sans-serif';
  const g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,"#f6e7c8");g.addColorStop(1,"#e4c994");x.fillStyle=g;x.fillRect(0,0,1080,1350);
  x.globalAlpha=.08;x.fillStyle="#1d5c34";for(let i=0;i<14;i++){x.beginPath();x.ellipse(80+i*77,1290-(i%3)*30,60,26,-.6,0,7);x.fill()}x.globalAlpha=1;
  x.strokeStyle="#1d5c34";x.lineWidth=6;x.setLineDash([22,14]);x.strokeRect(40,40,1000,1270);x.setLineDash([]);
  x.fillStyle="#1d5c34";x.fillRect(40,40,1000,150);x.fillStyle="#fff";x.font=`700 40px ${F}`;x.fillText("MẬT THƯ VIỆT BẮC",90,110);x.font=`400 28px ${F}`;x.fillText(o.kick||"Học di sản Thái Nguyên",90,160);
  x.fillStyle="#b8322a";x.beginPath();x.arc(930,115,52,0,7);x.fill();x.fillStyle="#fff";x.font=`700 26px ${F}`;x.textAlign="center";x.fillText("MẬT",930,108);x.fillText("THƯ",930,138);x.textAlign="left";
  x.fillStyle="#2a1a10";x.font=`800 76px ${F}`;let y=320;wrap(x,o.title||"",900).slice(0,4).forEach(l=>{x.fillText(l,90,y);y+=92});
  x.fillStyle="#b8322a";x.fillRect(90,y-30,140,8);y+=50;
  x.fillStyle="#3b2a1a";x.font=`400 40px ${F}`;const body=wrap(x,o.body||"",900);const fs=body.length>14?34:40;x.font=`400 ${fs}px ${F}`;wrap(x,o.body||"",900).slice(0,18).forEach(l=>{x.fillText(l,90,y);y+=fs*1.45});
  x.fillStyle="#1d5c34";x.font=`700 34px ${F}`;x.fillText(o.foot||"",90,1180);x.fillStyle="#5b4a36";x.font=`400 28px ${F}`;x.fillText("Học Sử, Văn, GDCD qua di sản Thái Nguyên",90,1240);
  const url=c.toDataURL("image/png");let file=null;try{const b=await new Promise(r=>c.toBlob(r,"image/png"));file=new File([b],"mat-thu-viet-bac.png",{type:"image/png"})}catch(e){}
  const can=file&&navigator.canShare&&navigator.canShare({files:[file]});
  Modal.open(`<h2>${ic("gift",22)} Thẻ chia sẻ của em</h2><img class="shareimg" src="${url}" alt="Thẻ chia sẻ"><div class="row" style="justify-content:center"><a class="btn" href="${url}" download="mat-thu-viet-bac.png">${ic("arrow",18)} Tải ảnh về</a>${can?`<button class="btn tea" id="shN">${ic("heart",18)} Chia sẻ ngay</button>`:""}</div><p class="note" style="text-align:center">Đăng ảnh lên trang lớp, nhóm Zalo để rủ bạn bè cùng chơi.</p>`,"wide");
  const b=$("#shN");if(b)b.onclick=async()=>{try{await navigator.share({files:[file],title:"Mật thư Việt Bắc",text:o.title||""})}catch(e){}};FX.play("open")};

 /* ---- Triển lãm tác phẩm ---- */
 const KIND={tho:"Thơ lục bát",thu:"Lá thư",doanvan:"Đoạn văn",camket:"Cam kết",thuyetminh:"Thuyết minh"};
 const SAMPLE=[{kind:"tho",title:"Định Hóa",text:"Ai về Định Hóa mà xem\nĐồi chè xanh mướt êm đềm sườn non\nSuối trong như hát véo von\nNhớ người năm ấy sắt son vì nhà.",author:"Bài mẫu của nhóm dự án",cls:""},
  {kind:"thu",title:"Thư gửi anh Thành",text:"Anh Thành kính mến! Ở bản mình đồi chè năm nay xanh lắm, bà Thoa đã tự đọc được thư anh rồi. Cả bản đang góp gạo cho mặt trận. Anh yên tâm đánh giặc nhé. Em của anh.",author:"Bài mẫu của nhóm dự án",cls:""},
  {kind:"doanvan",title:"Giữ gìn đồi chè Tân Cương",text:"Đồi chè Tân Cương không chỉ là sinh kế mà còn là niềm tự hào của người Thái Nguyên. Mỗi búp chè là công sức của bao thế hệ. Giữ gìn đồi chè là giữ gìn bản sắc quê hương. Em sẽ góp phần bằng cách giới thiệu chè quê mình tới bạn bè khắp nơi.",author:"Bài mẫu của nhóm dự án",cls:""}];
 const mine=()=>ls.get("mtvb_works_local",[]);
 const submit=(kind,title,text)=>{text=String(text||"").trim();if(!text){toast("Chưa có nội dung để gửi.");return}const u=Store.user();
  if(Store.mode()==="sheet"&&!u){toast("Hãy đăng nhập để gửi bài vào Triển lãm.");return}
  Modal.open(`<h2>${ic("sparkle",22)} Gửi vào Triển lãm tác phẩm</h2><div class="wcard"><span class="tag">${KIND[kind]||kind}</span><h3>${esc(title)}</h3><p class="poem">${esc(text).replace(/\n|\s\/\s/g,"<br>")}</p><em>${esc(u?first(u.name)+(u.cls?" · Lớp "+u.cls:""):"Khách")}</em></div><p class="note">Bài chỉ hiện tên gọi và lớp của em, sau khi thầy cô duyệt. Đừng ghi số điện thoại, địa chỉ nhà hay thông tin riêng tư trong bài.</p><div class="row" style="justify-content:flex-end"><button class="btn alt" data-close>Để sau</button><button class="btn tea" id="wsend">${ic("mail",18)} Gửi bài</button></div>`);
  $("#wsend").onclick=async()=>{$("#wsend").disabled=true;try{const r=await Store.submit({kind,title,content:text});
    const a=mine();a.unshift({t:Date.now(),kind,title,text,author:u?first(u.name):"Em",cls:u?u.cls:"",status:r?"Đã gửi, chờ thầy cô duyệt":"Lưu trên máy này"});ls.set("mtvb_works_local",a.slice(0,20));
    Modal.close();FX.good("Đã gửi bài! Cảm ơn tác giả nhí.");FX.confetti(60)}catch(e){$("#wsend").disabled=false;toast(e.message||"Chưa gửi được, thử lại sau nhé.")}}};
 const gallery=async el=>{el.innerHTML=`<p class="note">Đang tải triển lãm…</p>`;let w=null;try{w=await Store.works()}catch(e){}
  const own=mine(),pub=(w&&w.length)?w.map(x=>({kind:x.kind,title:x.title,text:x.content,author:first(x.author),cls:x.cls})):SAMPLE;
  el.innerHTML=`<div class="gal">${own.slice(0,3).map(x=>`<div class="wcard own"><span class="tag">${KIND[x.kind]||x.kind}</span><h3>${esc(x.title)}</h3><p class="poem">${esc(x.text).replace(/\n|\s\/\s/g,"<br>")}</p><em>${esc(x.author)} · ${esc(x.status)}</em></div>`).join("")}${pub.map(x=>`<div class="wcard"><span class="tag">${KIND[x.kind]||x.kind}</span><h3>${esc(x.title)}</h3><p class="poem">${esc(x.text).replace(/\n|\s\/\s/g,"<br>")}</p><em>${esc(x.author)}${x.cls?" · Lớp "+esc(x.cls):""}</em></div>`).join("")}</div><p class="note">${w&&w.length?"Tác phẩm đã được thầy cô duyệt.":"Chưa kết nối máy chủ hoặc chưa có bài được duyệt: đang hiển thị bài mẫu của nhóm dự án. Bài của em (viền xanh) chỉ hiện trên máy này cho tới khi được duyệt."}</p>`};

 /* ---- Gắn vào các trang ---- */
 const bindDaily=root=>root.querySelectorAll("[data-daily]").forEach(b=>b.onclick=()=>{FX.play("open");daily()});
 const hub=(r,el)=>{if(!el)return;el.innerHTML=`<section class="shelf"><div class="shh"><span class="shi" style="background:#b8322a">${ic("heart",22)}</span><div><h2>Cộng đồng Mật thư</h2><p>Mỗi ngày một mật thư, thi đua trên Bảng vàng${r==="van"?", trưng bày tác phẩm của các tác giả nhí":""}.</p></div></div><div class="engage">${dailyCard()}<div id="bdH"></div></div>${r==="van"?`<h3 class="galh">${ic("sparkle",20)} Triển lãm tác phẩm</h3><div id="galH"></div>`:""}</section>`;
  bindDaily(el);boardCard($("#bdH"));if(r==="van")gallery($("#galH"))};
 const landing=el=>{if(!el)return;el.innerHTML=`${window.Story?Story.feature("van"):""}<div class="engage three">${dailyCard()}<div id="bdL"></div><div class="ecard gal1"><div class="etop"><span class="dfl" style="background:#7c3aed">${ic("sparkle",26)}</span><div><b>Triển lãm tác phẩm</b><span>Thơ, thư, đoạn văn của học sinh</span></div></div><div id="galL" class="galmini"></div><a class="btn alt" href="#ngu-van">Xem triển lãm ${ic("arrow",18)}</a></div></div>`;
  bindDaily(el);boardCard($("#bdL"),4);const g=$("#galL");Store.works().catch(()=>null).then(w=>{const x=(w&&w[0])?{title:w[0].title,text:w[0].content,author:first(w[0].author)}:SAMPLE[0];g.innerHTML=`<p class="poem">${esc(x.text).replace(/\n|\s\/\s/g,"<br>")}</p><em>${esc(x.author)}</em>`})};
 return{daily,share,submit,gallery,hub,landing,boardCard,streak,pts};
})();
window.Social=Social;
