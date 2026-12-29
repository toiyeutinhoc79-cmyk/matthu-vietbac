/* Điều phối ứng dụng: tài khoản, hành trình trò chơi, hộ chiếu, trang giới thiệu */
const Modal={
 open(html,cls=""){const m=$("#modal");$("#modalIn").innerHTML=html;m.querySelector(".mbox").className="mbox "+cls;m.classList.add("on");document.body.classList.add("lock");
  m.querySelectorAll("[data-close]").forEach(a=>a.addEventListener("click",()=>Modal.close()));const f=m.querySelector("input,button.btn");if(f&&matchMedia("(min-width:760px)").matches)setTimeout(()=>f.focus(),60)},
 close(){$("#modal").classList.remove("on");document.body.classList.remove("lock");if(Modal.onclose){const f=Modal.onclose;Modal.onclose=null;f()}}
};
const App={
 io:null,
 reveal(){if(!this.io)this.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");this.io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll(".rv:not(.in)").forEach(e=>this.io.observe(e))}
};
{
const LV=[[0,"Tân binh"],[50,"Liên lạc viên"],[120,"Trinh sát"],[200,"Hiệp sĩ Việt Bắc"]];
const level=xp=>{let i=0;LV.forEach((l,k)=>{if(xp>=l[0])i=k});const nx=LV[i+1];return{i,name:LV[i][1],next:nx,pct:nx?(xp-LV[i][0])/(nx[0]-LV[i][0])*100:100}};
const ROLE={hs:"Học sinh",gv:"Giáo viên",kh:"Du khách – người dân"};
const starRow=(n,max=3,cls="")=>`<span class="stars ${cls}">${[...Array(max)].map((_,i)=>`<i class="${i<n?"on":""}">${ic("star",cls==="big"?44:16)}</i>`).join("")}</span>`;
const initials=n=>String(n||"?").trim().split(/\s+/).slice(-2).map(w=>w[0]).join("").toUpperCase();

/* ---------- Tài khoản ---------- */
const userKey=u=>"mtvb_u_"+u.username;
const applyServer=p=>{if(!p)return;Object.entries(p).forEach(([k,o])=>{if(Rooms.byId(k)){st.badges[k]=Math.max(st.badges[k]||0,o.stars||0);return}if(o.stamped)st.done[k]=1;st.best[k]=Math.max(st.best[k]||0,o.stars||0);if(o.score)st.open[k]=1})};
const enterUser=(u,progress,fromGuest)=>{const guest=st;loadSt(userKey(u));
 const empty=!Object.keys(st.done).length&&!st.xp;if(fromGuest&&empty&&(Object.keys(guest.done).length||guest.xp)){["done","open","best","xp","hist","badges"].forEach(k=>st[k]=guest[k]);st.cart=st.cart.length?st.cart:guest.cart}
 applyServer(progress);save();header();Cart.badge();route()};
const header=()=>{const u=Store.user(),L=level(st.xp||0);
 $("#userChip").innerHTML=u?`<span class="av">${esc(initials(u.name))}</span><span class="un"><b>${esc(u.name.split(" ").slice(-1)[0])}</b><small>${L.name} · ${st.xp||0} XP</small></span>`:`${ic("user",18)}<span class="un"><b>Đăng nhập</b></span>`;
 $("#userChip").onclick=()=>u?location.hash="ho-chieu":auth("login");
 $("#sndBtn").innerHTML=ic(FX.muted()?"mute":"vol",20);$("#hello").textContent=u?`Chào ${u.name.split(" ").slice(-1)[0]}, ${L.name}!`:"Xin chào bạn!"};
App.header=header;
const auth=(tab="reg")=>{const local=Store.mode()==="local";
 Modal.open(`<div class="auth"><div class="ahead"><div class="amas">${$("#mascot svg").outerHTML}</div><div><h2>Chào mừng đến Mật thư Việt Bắc!</h2><p>Tạo tài khoản để lưu con dấu, điểm thưởng và nhận ưu đãi Trà Mật thư.</p></div></div>
 <div class="atabs"><button data-a="reg" class="${tab==="reg"?"on":""}">${ic("sparkle",18)} Đăng ký</button><button data-a="login" class="${tab==="login"?"on":""}">${ic("user",18)} Đăng nhập</button></div>
 <form id="fReg" class="${tab==="reg"?"":"hide"}" autocomplete="off"><label>Bạn là</label><div class="roles">${Object.entries(ROLE).map(([k,v],i)=>`<label class="ropt"><input type="radio" name="role" value="${k}" ${i?"":"checked"}>${ic(k==="hs"?"flame":k==="gv"?"flask":"pin",22)}<span>${v}</span></label>`).join("")}</div>
  <label for="rName">Họ và tên</label><input id="rName" required maxlength="60" placeholder="Nguyễn Văn An">
  <div class="two tight" id="rSch"><div><label for="rSchool">Trường</label><input id="rSchool" maxlength="80" placeholder="THCS …" value="${esc(CFG.school||"")}"></div><div><label for="rCls">Lớp</label><input id="rCls" maxlength="20" placeholder="8A"></div></div>
  <div class="two tight"><div><label for="rUser">Tên đăng nhập</label><input id="rUser" required autocapitalize="none" placeholder="an.nguyen8a"></div><div><label for="rPw">Mật khẩu</label><input id="rPw" type="password" required minlength="6" placeholder="ít nhất 6 kí tự"></div></div>
  <p class="note">Tên đăng nhập viết không dấu: chữ, số, dấu chấm. Ứng dụng chỉ lưu họ tên, trường, lớp; không hỏi số điện thoại hay email của học sinh.</p>
  <p class="err" id="rErr"></p><button class="btn big" style="width:100%">${ic("check",20)} Tạo tài khoản</button></form>
 <form id="fLog" class="${tab==="login"?"":"hide"}"><label for="lUser">Tên đăng nhập</label><input id="lUser" required autocapitalize="none"><label for="lPw">Mật khẩu</label><input id="lPw" type="password" required><p class="err" id="lErr"></p><button class="btn big" style="width:100%">${ic("arrow",20)} Đăng nhập</button><p class="note" style="text-align:center;margin-top:8px">Giáo viên phụ trách: <a href="#quan-tri">đăng nhập trang Quản trị</a></p></form>
 <div class="aguest"><button class="linkbtn" id="aGuest">Chơi thử không cần tài khoản</button></div>
 <p class="amode ${local?"":"ok"}">${ic(local?"shield":"cloud",16)} ${local?"Chế độ thử: tài khoản được lưu trên máy này. Khi nhóm kết nối Google Sheets, dữ liệu sẽ lưu vào bảng tính trong thư mục “DỰ ÁN KHỞI NGHIỆP”.":"Đã kết nối Google Sheets: tài khoản và tiến độ được lưu vào bảng tính của nhóm dự án."}</p></div>`,"wide");
 document.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{FX.play("click");document.querySelectorAll("[data-a]").forEach(x=>x.classList.toggle("on",x===b));$("#fReg").classList.toggle("hide",b.dataset.a!=="reg");$("#fLog").classList.toggle("hide",b.dataset.a!=="login")});
 document.querySelectorAll("[name=role]").forEach(r=>r.onchange=()=>{$("#rSch").style.display=r.value==="kh"?"none":"";FX.play("click")});
 $("#aGuest").onclick=()=>{try{localStorage.setItem("mtvb_guest_ok","1")}catch(e){}Modal.close();FX.say("Chào bạn! Mình là Búp Chè, cùng đi hành trình nhé!","happy")};
 const busy=(f,on)=>{const b=f.querySelector(".btn");b.disabled=on;b.classList.toggle("wait",on);let n=f.querySelector(".bnote");if(!n){n=document.createElement("p");n.className="note bnote";b.after(n)}n.textContent=on&&Store.mode()==="sheet"?"Đang lưu vào Google Sheets, vui lòng chờ vài giây…":""};
 $("#fReg").onsubmit=async e=>{e.preventDefault();busy(e.target,true);$("#rErr").textContent="";
  try{const r=await Store.register({username:$("#rUser").value,password:$("#rPw").value,name:$("#rName").value,role:ROLE[document.querySelector("[name=role]:checked").value],school:$("#rSchool").value,cls:$("#rCls").value});
   Modal.close();enterUser(r.user,null,true);FX.play("win");FX.confetti(90);FX.say(`Chào ${r.user.name.split(" ").slice(-1)[0]}! Tài khoản đã sẵn sàng.`,"happy")}
  catch(err){$("#rErr").textContent=err.message;FX.play("no")}busy(e.target,false)};
 $("#fLog").onsubmit=async e=>{e.preventDefault();busy(e.target,true);$("#lErr").textContent="";
  if(/^\s*admin\s*$/i.test($("#lUser").value)){try{await Admin.signIn($("#lUser").value.trim(),$("#lPw").value);Modal.close();FX.play("ok");if(location.hash==="#quan-tri")route();else location.hash="quan-tri"}catch(err){$("#lErr").textContent=err.message;FX.play("no")}busy(e.target,false);return}
  try{const r=await Store.login($("#lUser").value,$("#lPw").value);Modal.close();enterUser(r.user,r.progress,false);FX.play("ok");FX.say(`Mừng ${r.user.name.split(" ").slice(-1)[0]} quay lại!`,"happy")}
  catch(err){$("#lErr").textContent=err.message;FX.play("no")}busy(e.target,false)}};
const logout=()=>{Store.logout();loadSt("mtvb_guest");header();Cart.badge();toast("Đã đăng xuất");location.hash="gioi-thieu";route()};

/* ---------- Bản đồ hành trình ---------- */
const drawMap=()=>{const s=$("#mapSvg"),W=s.clientWidth,H=s.clientHeight;if(!W)return;
 const pt=o=>[30+o.x*(W-60),30+o.y*(H-60)];
 let hills="";for(let i=0;i<7;i++){const y=H*(.35+i*.11),a=(i%2?.08:.05);hills+=`<path d="M0 ${y} Q ${W*.25} ${y-40} ${W*.5} ${y-8} T ${W} ${y-20} V ${H} H 0Z" fill="#ffffff" opacity="${a}"/>`}
 const rows=[];for(let r=0;r<14;r++)for(let c=0;c<4;c++)rows.push(`<path d="M ${(c*W/4+r*13)%W} ${H*.62+r*9} q 8 -6 16 0" stroke="#7cc792" stroke-width="2" fill="none" opacity=".35"/>`);
 const d=S.map((o,i)=>{const[a,b]=pt(o);return(i?"L":"M")+a+" "+b}).join(" ");
 const nxt=S.find(o=>!st.done[o.id]);
 const pins=S.map((o,i)=>{const[a,b]=pt(o),ok=st.done[o.id],left=!!o.l,cur=nxt===o;
  return `<a href="#tram-${o.id}" aria-label="${esc(o.n)}" class="pin ${cur?"cur":""}">${cur?`<circle cx="${a}" cy="${b}" r="16" class="pulse" fill="none" stroke="#f2c94c" stroke-width="3"/>`:""}<circle cx="${a}" cy="${b+3}" r="16" fill="#00000033"/><circle cx="${a}" cy="${b}" r="16" fill="${ok?"#b8322a":"#e8d3a8"}" stroke="#fff" stroke-width="3"/><text x="${a}" y="${b+5}" text-anchor="middle" style="stroke:none;fill:${ok?"#fff":"#3b2a10"}">${ok?"✓":i+1}</text>${W>460?`<text x="${left?a-24:a+24}" y="${b+5}" text-anchor="${left?"end":"start"}">${esc(o.n.split(" – ")[0])}</text>`:""}</a>`}).join("");
 s.innerHTML=`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c6e43"/><stop offset="1" stop-color="#14432a"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>${hills}${rows.join("")}<path d="${d}" fill="none" stroke="#f2c94c" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" class="trailp"/>${pins}<text x="${W-14}" y="${H-12}" text-anchor="end" style="font-size:11px;opacity:.8">Sơ đồ minh họa, không theo tỉ lệ</text>`};
new ResizeObserver(drawMap).observe($("#mapSvg"));

const lvlBox=()=>{const L=level(st.xp||0);return `<div class="lvrow"><span class="lvb">${ic("trophy",18)} ${L.name}</span><b>${st.xp||0} XP</b>${L.next?`<span class="note" style="color:inherit;opacity:.85">còn ${L.next[0]-(st.xp||0)} XP lên ${L.next[1]}</span>`:""}</div><div class="xpbar"><i style="width:${L.pct}%"></i></div>`};
const renderHome=()=>{const n=count();$("#progBar").style.width=n/S.length*100+"%";$("#lvl").innerHTML=lvlBox();
 $("#progTxt").textContent=`Bạn đã có ${n}/${S.length} con dấu.`+(n>=4?" Đã mở ưu đãi 10% Trà Mật thư.":` Còn ${4-n} dấu nữa để nhận ưu đãi 10%.`);
 $("#cards").innerHTML=S.map((o,i)=>{const g=GAME[o.id],b=st.best[o.id]||0;return `<a class="st rv" href="#tram-${o.id}"><div class="sti"><img src="${o.img}" alt="${esc(o.n)}" loading="lazy"><span class="gbadge">${ic(g.icon,16)} ${g.name}</span>${st.done[o.id]?'<span class="stamp2">ĐÃ ĐẾN</span>':""}</div><div class="b"><div class="row"><b>Trạm ${i+1}</b>${starRow(b)}</div><h3>${esc(o.n)}</h3><span class="m">${ic("pin",14)} ${esc(o.p)}</span><div class="tags">${o.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div></div></a>`}).join("");App.reveal()};

/* ---------- Trạm: mật thư → trò chơi → kết quả ---------- */
const deep=sid=>{const a=Rooms.ALL.filter(x=>x.st===sid);return a.length?`<div class="deep"><b>${ic("book",18)} Học sâu hơn tại Phòng học</b>${a.map(x=>{const r=Rooms.roomOf(x);return `<a href="#${r}-${x.id}" class="${r}"><span>${ic(x.icon,20)}</span><span><small>${esc(x.topic)}</small>${esc(x.title)}</span>${ic("arrow",16)}</a>`}).join("")}</div>`:""};
let tok=0;
const renderTram=id=>{const i=S.findIndex(o=>o.id===id),o=S[i];if(!o){location.hash="ban-do";return}
 const g=GAME[o.id],my=++tok;Games.stop();
 $("#tram").innerHTML=`<a class="backl" href="#ban-do">${ic("back",18)} Về bản đồ</a>
 <div class="tgrid"><div class="tinfo"><div class="tph"><img src="${o.img}" alt="${esc(o.n)}"><span class="tno">Trạm ${i+1}/${S.length}</span></div><h1>${esc(o.n)}</h1><p class="m">${ic("pin",16)} ${esc(o.p)}</p><div class="tags" style="margin:8px 0 12px">${o.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div><p>${esc(o.story)}</p><button class="btn alt sm2 tqr" id="tramQr">${ic("qr",16)} Mã QR trạm này</button>${Memory.list.filter(m=>m.st===o.id).map(m=>`<a class="kulink" href="#ku-${m.id}">${ic("film",16)} Kho kí ức: ${esc(m.t)}</a>`).join("")}
  <div class="gcard">${ic(g.icon,28)}<div><b>${g.name}</b><span>${g.how}</span></div></div>${deep(o.id)}</div>
  <div><ol class="steps3" id="steps3">${["Giải mật thư","Chơi trò chơi","Nhận con dấu"].map((t,k)=>`<li data-s="${k}"><i>${k+1}</i>${t}</li>`).join("")}</ol><div class="gstage" id="gst"></div></div></div>`;
 const el=$("#gst"),step=k=>document.querySelectorAll("#steps3 li").forEach((l,j)=>{l.classList.toggle("on",j===k);l.classList.toggle("done",j<k)});
 const alive=()=>my===tok&&location.hash==="#tram-"+o.id;
 {const q=$("#tramQr");if(q)q.onclick=()=>QR.open("Trạm "+(i+1)+": "+o.n,[{t:"Trạm "+(i+1)+": "+o.n,s:o.p,u:QR.url("tram-"+o.id),c:"#123d22"}])}
 const focus=()=>{const r=$("#steps3").getBoundingClientRect();if(r.top<0||r.top>innerHeight*.45)$("#steps3").scrollIntoView({behavior:"smooth",block:"start"})};
 const intro=()=>{step(1);const b=st.best[o.id]||0;
  el.innerHTML=`<div class="gintro pop"><div class="gico">${ic(g.icon,46)}</div><h2>${g.name}</h2><p>${g.how}</p>${b?`<p>Kỷ lục của bạn: ${starRow(b)}</p>`:""}<button class="btn big" id="play">${ic("play",20)} ${b?"Chơi lại":"Bắt đầu chơi"}</button><button class="linkbtn" id="recip">${ic("mail",16)} Xem lại mật thư</button></div>`;
  $("#play").onclick=()=>{FX.play("open");FX.say(FX.pick(["Cố lên nào!","Tập trung nhé, bạn làm được!","Búp Chè cổ vũ bạn!"]),"happy");el.classList.add("playing");focus();Games.run(el,o,(sc,max,stars)=>{if(alive())result(sc,max,stars)})};
  $("#recip").onclick=()=>cipher()};
 const cipher=()=>{step(0);Games.cipher(el,o,h=>{if(!alive())return;st.open[o.id]=1;save();FX.confetti(50);intro()})};
 const result=(sc,max,stars)=>{el.classList.remove("playing");step(2);setTimeout(focus,50);
  if(stars==null){const r=max?sc/max:0;stars=r>=.9?3:r>=.6?2:r>=.3?1:0}
  const first=!st.done[o.id]&&stars>=2,prev=st.best[o.id]||0,lv0=level(st.xp||0).i;
  const xp=sc*5+stars*5+(first?20:0);st.xp=(st.xp||0)+xp;st.best[o.id]=Math.max(prev,stars);if(stars>=2)st.done[o.id]=1;
  st.hist.unshift({t:Date.now(),k:"game",d:`${o.n}: ${g.name} ${sc}/${max}, ${stars} sao`});st.hist=st.hist.slice(0,30);save();header();
  Store.progress({station:o.id,stationName:o.n,game:g.name,score:sc,max,stars,stamped:stars>=2});
  const msg=stars===3?"Hoàn hảo! Bạn là niềm tự hào của Việt Bắc!":stars===2?"Giỏi lắm! Bạn đã đủ điều kiện nhận dấu.":stars===1?"Gần được rồi! Chơi lại để đạt 2 sao nhé.":"Không sao cả, mỗi lần chơi là một lần nhớ bài!";
  const nx=S[(i+1)%S.length],n=count(),lvUp=level(st.xp).i>lv0;
  el.innerHTML=`<div class="gres pop"><h2>${stars>=2?"Hoàn thành trạm!":"Kết thúc lượt chơi"}</h2>${starRow(stars,3,"big")}<p class="rmsg">${msg}</p>
   <div class="rstat"><div><b>${sc}/${max}</b><span>điểm</span></div><div><b class="xpn">+${xp}</b><span>XP</span></div><div><b>${n}/${S.length}</b><span>con dấu</span></div></div>
   ${first?`<div class="bigstamp"><span>ĐÃ ĐẾN</span><small>${esc(o.n.split(" – ")[0])}</small></div>`:""}
   ${lvUp?`<p class="lvup">${ic("trophy",20)} Lên cấp: <b>${level(st.xp).name}</b>!</p>`:""}
   <details class="recap"><summary>${ic("bulb",18)} Ghi nhớ kiến thức của trạm</summary><ul>${o.qs.map(q=>`<li><span class="sub">${q[0]}</span> ${esc(q[1])} <b>${esc(q[2][q[3]])}</b></li>`).join("")}</ul></details>
   <div class="row" style="justify-content:center"><button class="btn alt" id="again">${ic("rotate",18)} Chơi lại</button><a class="btn tea" href="#tram-${nx.id}">Trạm tiếp: ${esc(nx.n.split(" – ")[0])} ${ic("arrow",18)}</a>${n>=4?`<a class="btn" href="#cua-hang">${ic("gift",18)} Dùng ưu đãi 10%</a>`:""}</div></div>`;
  $("#again").onclick=intro;
  if(stars>=2){FX.play("win");setTimeout(()=>FX.confetti(),200);if(first)setTimeout(()=>FX.play("stamp"),900)}else FX.play("lose");
  setTimeout(()=>FX.say(msg,stars>=2?"happy":"think"),400);
  if(first&&n===4)setTimeout(()=>FX.say("Bạn đã có 4 dấu: mở ưu đãi 10% Trà Mật thư!","happy"),3200);
  if(first&&n===8)setTimeout(()=>FX.say("8/8 dấu! Bạn là Hiệp sĩ Việt Bắc!","happy"),3200)};
 (st.open[o.id]||st.done[o.id])?intro():cipher()};

/* ---------- Hộ chiếu, hồ sơ ---------- */
const renderPass=()=>{const n=count(),u=Store.user(),L=level(st.xp||0),tot=S.reduce((a,o)=>a+(st.best[o.id]||0),0);
 $("#prof").innerHTML=`<div class="pcardx"><div class="av big">${u?esc(initials(u.name)):ic("user",34)}</div><div class="pinfo"><span class="kick dark">${u?esc(u.role||"Thành viên"):"Khách"}</span><h1>${u?esc(u.name):"Bạn đang chơi thử"}</h1><p class="m">${u?[u.school,u.cls?"Lớp "+u.cls:"","@"+u.username].filter(Boolean).map(esc).join(" · "):"Đăng ký để lưu con dấu lâu dài và nhận ưu đãi."}</p>${lvlBox()}</div>
  <div class="pnums"><div><b>${n}</b><span>con dấu</span></div><div><b>${tot}</b><span>ngôi sao</span></div><div><b>${st.xp||0}</b><span>XP</span></div></div></div>
  <div class="ranks">${LV.map((l,k)=>`<div class="${k<=L.i?"on":""}"><span>${ic(["leaf","mail","shield","trophy"][k],22)}</span><b>${l[1]}</b><small>${l[0]} XP</small></div>`).join("")}</div>`;
 $("#passTxt").textContent=`${n}/${S.length} con dấu. `+(n>=8?"Chúc mừng Hiệp sĩ Việt Bắc!":n>=4?"Đã mở ưu đãi 10% Trà Mật thư.":"Thu đủ 4 dấu để mở ưu đãi 10%.");
 $("#pass").innerHTML=S.map((o,i)=>`<a href="#tram-${o.id}" class="seal ${st.done[o.id]?"got":""}" style="--r:${(i%3-1)*7}deg">${st.done[o.id]?`<span class="sx">${ic("star",18)}</span><b>ĐÃ ĐẾN</b>`:`<b>Trạm ${i+1}</b>`}<small>${esc(o.n.split(" – ")[0])}</small>${starRow(st.best[o.id]||0)}</a>`).join("");
 $("#bdg").innerHTML=Rooms.ALL.map(a=>{const r=Rooms.roomOf(a),s=st.badges[a.id]||0;return `<a href="#${r}-${a.id}" class="badge3 ${r} ${s>=2?"got":""}"><span>${ic(a.icon,22)}</span><b>${esc(a.title)}</b><small>${r==="van"?"Ngữ văn":"GDCD"} · lớp ${a.g.replace(/ /g,", ")}</small>${starRow(s)}</a>`}).join("");
 const lt=st.story&&st.story.letter,notes=st.notes||{},nk=Object.keys(notes).filter(k=>notes[k]);
 $("#myWork").innerHTML=(st.poem||st.pledge||st.essay||lt||nk.length)?`<h2 style="margin-top:28px">Sản phẩm học tập của em</h2><div class="works">${st.poem?`<div><span class="kick dark">${ic("type",16)} Thơ lục bát</span><p class="poem">${esc(st.poem).replace(" / ","<br>")}</p><div class="wact"><button class="btn alt mini" data-sub="tho">${ic("sparkle",14)} Gửi triển lãm</button><button class="btn alt mini" data-sh="tho">${ic("gift",14)} Thẻ chia sẻ</button></div></div>`:""}${lt?`<div><span class="kick dark">${ic("mail",16)} Thư gửi anh Thành</span><p>${esc(lt)}</p><div class="wact"><button class="btn alt mini" data-sub="thu">${ic("sparkle",14)} Gửi triển lãm</button><button class="btn alt mini" data-sh="thu">${ic("gift",14)} Thẻ chia sẻ</button></div></div>`:""}${nk.map(k=>`<div><span class="kick dark">${ic("book",16)} ${esc((Rooms.byId(k.slice(2))||{title:"Bài viết"}).title)}</span><p>${esc(notes[k])}</p></div>`).join("")}${st.essay?`<div><span class="kick dark">${ic("file",16)} Đoạn văn nghị luận</span><p>${esc(st.essay)}</p><div class="wact"><button class="btn alt mini" data-sub="doanvan">${ic("sparkle",14)} Gửi triển lãm</button></div></div>`:""}${st.pledge?`<div><span class="kick dark">${ic("trophy",16)} Cam kết Công dân Việt Bắc</span><ul>${st.pledge.items.map(i=>`<li>${esc(i)}</li>`).join("")}</ul><p class="note">Kí tên: ${esc(st.pledge.name)}</p><div class="wact"><button class="btn alt mini" data-sh="camket">${ic("gift",14)} Thẻ chia sẻ</button></div></div>`:""}</div>`:"";
 const WK={tho:["Thơ lục bát của em",()=>String(st.poem).replace(" / ","\n")],thu:["Thư gửi anh Thành",()=>lt],doanvan:["Đoạn văn nghị luận",()=>st.essay],camket:["Cam kết Công dân Việt Bắc",()=>st.pledge.items.map(i=>"• "+i).join("\n")]};
 document.querySelectorAll("#myWork [data-sub]").forEach(b=>b.onclick=()=>Social.submit(b.dataset.sub,WK[b.dataset.sub][0],WK[b.dataset.sub][1]()));
 document.querySelectorAll("#myWork [data-sh]").forEach(b=>b.onclick=()=>Social.share({kick:"Sản phẩm học tập",title:WK[b.dataset.sh][0],body:WK[b.dataset.sh][1](),foot:Store.user()?Store.user().name.split(" ").slice(-1)[0]:""}));
 $("#cert").innerHTML=n>=8?`<div class="letter cert"><h2>${ic("trophy",28)} Chứng nhận Hiệp sĩ Việt Bắc</h2><p>${u?esc(u.name):"Bạn"} đã giải đủ 8 mật thư di sản Thái Nguyên. Đưa màn hình này tới quầy Trà Mật thư để nhận quà.</p></div>`:"";
 $("#hist").innerHTML=st.hist.length?st.hist.slice(0,10).map(h=>`<li>${ic(h.k==="order"?"bag":"star",18)}<span>${esc(h.d)}</span><small>${new Date(h.t).toLocaleString("vi-VN",{dateStyle:"short",timeStyle:"short"})}</small></li>`).join(""):`<li class="note">Chưa có hoạt động. Hãy bắt đầu ở trạm 1!</li>`;
 $("#profAct").innerHTML=(u?`<button class="btn alt" id="lo">${ic("logout",18)} Đăng xuất</button>`:`<button class="btn" id="li">${ic("user",18)} Đăng ký / Đăng nhập</button>`)+`<button class="btn alt" id="resetAll">${ic("trash",18)} Xóa tiến độ trên máy này</button>`;
 if(u)$("#lo").onclick=logout;else $("#li").onclick=()=>auth("reg");
 $("#resetAll").onclick=()=>{if(!confirm("Xóa toàn bộ con dấu và XP trên máy này?"))return;Object.assign(st,{done:{},open:{},best:{},xp:0,hist:[]});save();header();renderPass();toast("Đã xóa tiến độ")}};

/* ---------- Trang giới thiệu ---------- */
const countUp=el=>{const to=+el.dataset.to,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1100);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
let landDone=false;
const renderLanding=()=>{Live.render($("#live"));
 $("#ctaGo").innerHTML=`${ic("play",20)} ${count()?"Tiếp tục hành trình":"Bắt đầu hành trình"}`;$("#ctaShop").innerHTML=`${ic("bag",20)} Xem Trà Mật thư`;
 if(window.Social)Social.landing($("#engage"));
 if(landDone){App.reveal();return}landDone=true;
 $("#heroBoxes").innerHTML=`<div class="hphotos"><img class="q1" src="img/sp/tuiqua-1.jpg" alt="Túi quà Trà Thái Nguyên"><img class="q0" src="img/sp/tomnon-1.jpg" alt="Hộp Trà Tôm Nõn Thượng Hạng"><img class="q2" src="img/sp/dacsan-1.jpg" alt="Gói Trà Đặc sản Thái Nguyên"></div>`;
 $("#fl1").innerHTML=`<svg viewBox="0 0 40 48" width="44">${Games.BUD}</svg>`;$("#fl2").innerHTML=`<svg viewBox="0 0 40 48" width="34">${Games.BUD}</svg>`;$("#fl3").innerHTML=ic("star",26);
 const nq=S.reduce((a,o)=>a+o.qs.length,0)+Object.values(GAME).reduce((a,g)=>a+((g.qs||g.items||g.pairs||[]).length),0);
 $("#nums").innerHTML=[[S.length,"trạm mật thư tại di tích","pin"],[Object.keys(GAME).length,"trò chơi liên môn","play"],[Hoc.count(),"bài học liên môn lớp 6 – 9","list"],[Rooms.ALL.length,"hoạt động Ngữ văn – GDCD","book"],[nq,"câu hỏi và thử thách","bulb"],[Lab.count(),"mô phỏng Lịch sử – Địa lí","flask"],[PRODUCTS.length,"sản phẩm trà của nhóm","gift"]].map(n=>`<div>${ic(n[2],22)}<b data-to="${n[0]}">0</b><span>${n[1]}</span></div>`).join("");
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll("[data-to]").forEach(countUp);io.disconnect()}}));io.observe($("#nums"));
 const GC=["#b8322a","#7c3aed","#1d5c34","#2563eb","#d97706","#0f6b74","#65a30d","#c2410c"];
 $("#gshow").innerHTML=S.map((o,i)=>{const g=GAME[o.id];return `<a class="gtile rv" href="#tram-${o.id}" style="--c:${GC[i]};--d:${i*60}ms"><span class="gi">${ic(g.icon,28)}</span><b>${g.name}</b><span>Trạm ${i+1} · ${esc(o.n.split(" – ")[0])}</span>${st.done[o.id]?`<em>${ic("check",14)} Đã đến</em>`:""}</a>`}).join("");
 $("#roomPeek").innerHTML=[["hoc","#phong-hoc","list","Lộ trình 3 môn · lớp 6 – 9","#b8322a",Hoc.count()+" bài học 5 bước (Khởi động – Khám phá – Luyện tập – Vận dụng – Tổng kết) cho Ngữ văn, Lịch sử và Địa lí, GDCD, gắn với từng di sản Thái Nguyên"],["lab","#mo-phong","flask","Lịch sử – Địa lí","#2563eb",Lab.count()+" mô phỏng: Trái Đất, khí hậu, sông ngòi, biển đảo, dòng thời gian lịch sử địa phương"],["van","#ngu-van","book","Ngữ văn","#7c3aed",Rooms.VAN.length+" hoạt động: truyện tương tác lịch sử 4 chương, đọc sâu Cảnh khuya – Rằm tháng giêng, làm thơ lục bát, viết nghị luận, hướng dẫn viên nhí"],["cd","#gdcd","shield","Giáo dục công dân","#0f766e",Rooms.CD.length+" hoạt động: phiên tòa công dân, diễn đàn tranh biện, ứng xử tại di tích, chi tiêu và khởi nghiệp"]].map((x,i)=>`<a href="${x[1]}" class="rp rv" style="--c:${x[4]};--d:${i*90}ms"><span class="ai">${ic(x[2],30)}</span><b>${x[3]}</b><p>${esc(x[5])}</p><em>Vào học ${ic("arrow",16)}</em></a>`).join("");
 document.querySelectorAll(".who .ico").forEach(e=>e.innerHTML=ic(e.dataset.ic,26));
 $("#ticks").innerHTML=[["leaf","Chè sạch Thái Nguyên, thơm ngon, đậm đà"],["coin","100 g 30.000 đ · 200 g 60.000 đ · 500 g 150.000 đ"],["qr","Chuyển khoản mã VietQR có sẵn số tiền"],["gift","Hộp quà, túi quà sẵn để biếu tặng"]].map(t=>`<li>${ic(t[0],20)}${t[1]}</li>`).join("");
 $("#shopPeek").innerHTML=`<div class="ppeek">${["tomnon","tuiqua","dacsan","mini"].map(id=>{const p=Shop.P(id);return `<a href="#cua-hang" class="ppk"><img src="${p.ph[0]}" alt="${esc(p.name)}" loading="lazy"><span><b>${esc(p.name)}</b><small>Từ ${vnd(p.v[0][1])}</small></span></a>`}).join("")}</div>`;
 $("#loop").innerHTML=[["flame","Học","Giải mật thư, chơi 8 trò chơi liên môn, thí nghiệm mô phỏng."],["pin","Chơi","Du khách quét QR tại di tích, 3 – 5 phút một trạm."],["bag","Mua","Đủ 4 dấu giảm 10% khi mua Trà Thái Nguyên của nhóm."],["heart","Lan tỏa","Đại sứ chia sẻ mã giới thiệu, mời bạn bè cùng đi hành trình."]].map((l,i)=>`<div class="rv" style="--d:${i*90}ms"><span>${ic(l[0],28)}</span><b>${l[1]}</b><p>${l[2]}</p></div>`).join("");
 $("#contact").innerHTML=`Giáo viên hướng dẫn: ${esc(CFG.teacher||"…………")}<br>Nhóm khởi nghiệp năm học ${esc(CFG.teamYear||"2026 – 2027")}${CFG.school?`<br>Trường: ${esc(CFG.school)}`:""}<br>Zalo đặt hàng: ${CFG.zaloGroup?"nhóm “"+esc(CFG.zaloGroup)+"”":esc(CFG.zaloName||CFG.teacher||"")}${CFG.zalo?" · "+esc(CFG.zalo):""}<br><a href="#lan-toa" data-pto="lienhe">Quét mã Zalo, đặt quà số lượng</a>`;
 Promo.landing($("#promoLand"));Review.bar($("#reactLand"));Promo.wire($("#contact"));
 App.reveal()};

/* ---------- Cửa hàng ---------- */
let shopDone=false;
const renderShop=()=>{if(!shopDone){shopDone=true;
  $("#perks").innerHTML=[["coin","Từ 30.000 đ / 100 g"],["qr","Chuyển khoản VietQR"],["passport","Giảm 10% khi có 4 dấu"]].map(p=>`<span>${ic(p[0],18)} ${p[1]}</span>`).join("");
  $("#trust").innerHTML=[["leaf","Chè Thái Nguyên","Chè sạch, thơm ngon, đậm đà trọn vị."],["shield","Tem của trường","Mỗi sản phẩm dán tem Trà của "+esc(CFG.school||"nhà trường")+"."],["qr","Thanh toán dễ","Quét mã VietQR có sẵn số tiền, hoặc trả tiền mặt khi nhận."],["heart","Học sinh làm chủ","Nhóm học sinh tự bán hàng, học kinh doanh qua dự án."]].map(t=>`<div class="rv">${ic(t[0],28)}<b>${t[1]}</b><p>${t[2]}</p></div>`).join("");
  Promo.shopBar($("#shopBan"));Shop.render()}else App.reveal()};

/* ---------- Dự án ---------- */
$("#teamDA").innerHTML=Promo.team();
$("#bmc").innerHTML=BMC.map(b=>`<div class="${b[2]}"><h4>${b[0]}</h4>${esc(b[1])}</div>`).join("");
$("#crit").innerHTML=CR.map(c=>`<tr><td data-l="Tiêu chí">${c[0]}</td><td data-l="Điểm" class="n">${c[1]}</td><td data-l="Cần thể hiện">${c[2]}</td></tr>`).join("");
$("#road").innerHTML=RD.map(r=>`<tr><td data-l="Thời gian" style="white-space:nowrap">${r[0]}</td><td data-l="Việc">${r[1]}</td></tr>`).join("");
$("#dstore").innerHTML=[["user","Trang tính TaiKhoan","Thời gian, tên đăng nhập, họ tên, vai trò, trường, lớp, mã băm mật khẩu (không lưu mật khẩu gốc)."],["star","Trang tính TienDo","Mỗi lượt chơi: trạm, trò chơi, điểm, số sao, đã nhận dấu hay chưa. Thầy cô lọc theo lớp để theo dõi."],["bag","Trang tính DonHang","Mã đơn, khách hàng, số điện thoại, cách nhận, sản phẩm, tổng tiền, trạng thái để nhóm bán hàng xử lý."]].map(d=>`<div>${ic(d[0],24)}<b>${d[1]}</b><p>${d[2]}</p></div>`).join("")+`<p class="note" style="grid-column:1/-1">Bảng tính “Mật thư Việt Bắc – Dữ liệu ứng dụng” nằm trong thư mục Google Drive “DỰ ÁN KHỞI NGHIỆP”, kết nối qua Google Apps Script (xem HUONG-DAN.md). Trạng thái hiện tại: <b>${Store.mode()==="sheet"?"đã kết nối Google Sheets":"chế độ thử, lưu trên máy"}</b>.</p>`;

/* ---------- Điều hướng ---------- */
document.querySelectorAll("#tabs a").forEach(a=>a.insertAdjacentHTML("afterbegin",ic(a.dataset.i,20)));
$("#cartI").innerHTML=ic("cart",20);$("#dTitle").innerHTML=`${ic("bag",22)} Giỏ hàng`;$("#dClose").innerHTML=ic("x",22);$("#modal .mx").innerHTML=ic("x",22);
$("#sndBtn").onclick=()=>{const m=FX.toggle();header();toast(m?"Đã tắt âm thanh":"Đã bật âm thanh")};
$("#cartBtn").onclick=()=>Cart.open();$("#dClose").onclick=()=>Cart.close();$("#dback").onclick=()=>Cart.close();
document.addEventListener("keydown",e=>{if(e.key==="Escape"){Modal.close();Cart.close()}});
document.addEventListener("click",e=>{const a=e.target.closest("a[data-close]");if(a)Modal.close()});
const TIPS=["Vào Phòng học để làm thơ lục bát và thử kinh doanh Trà Mật thư!","Mẹo: giải mật thư bằng bảng A=1, B=2 … Z=26.","Đạt 2 sao ở mỗi trạm để nhận con dấu.","Đủ 4 dấu được giảm 10% khi mua trà!","Mua trà xong, quét mã VietQR là chuyển khoản được ngay.","Nước pha chè ngon nhất khoảng 80 – 85 °C."];
$("#mascot").onclick=()=>{FX.play("click");FX.say(FX.pick(TIPS),"think")};

const VIEWS=["gioi-thieu","ban-do","phong-hoc","mo-phong","ngu-van","gdcd","cua-hang","lan-toa","khao-sat","quan-tri","ho-chieu","du-an","kho-ki-uc","ma-qr"];
const roombar=()=>document.querySelectorAll(".roombar").forEach(b=>{const r=b.dataset.r;b.innerHTML=`<div class="rbin">${[["hoc","#phong-hoc","list","Lộ trình 3 môn"],["lab","#mo-phong","flask","Mô phỏng"],["van","#ngu-van","book","Ngữ văn"],["cd","#gdcd","shield","GDCD"]].map(x=>`<a href="${x[1]}" class="${x[0]} ${x[0]===r?"on":""}">${ic(x[2],18)}<span>${x[3]}</span></a>`).join("")}</div>`});
roombar();
let prevV="";
const route=()=>{let h=(location.hash||"#gioi-thieu").slice(1);if(h==="danh-gia"){history.replaceState(null,"","#cua-hang");h="cua-hang";setTimeout(()=>{const r=document.getElementById("revIn");if(r)r.scrollIntoView({behavior:"smooth",block:"start"})},700)}
 const v=h.startsWith("bai-")?"phong-hoc":h.startsWith("tram-")?"tram":h.startsWith("sim-")?"mo-phong":h.startsWith("van-")?"ngu-van":h.startsWith("cd-")?"gdcd":h.startsWith("ku-")?"kho-ki-uc":(VIEWS.includes(h)?h:"gioi-thieu");
 if(v!=="mo-phong")Lab.leave();if(v!=="ngu-van"&&v!=="gdcd")Rooms.leave();if(v!=="tram"){Games.stop();tok++}if(v!=="kho-ki-uc")Memory.leave();
 Modal.close();Cart.close();
 document.querySelectorAll(".view").forEach(e=>e.classList.toggle("on",e.id==="v-"+v));
 document.querySelectorAll("#tabs a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+(v==="tram"?"ban-do":(v==="ngu-van"||v==="gdcd"||v==="mo-phong")?"phong-hoc":v==="lan-toa"?"cua-hang":v==="ma-qr"?"kho-ki-uc":v)));
 if(v==="gioi-thieu")renderLanding();if(v==="ban-do"){renderHome();drawMap()}if(v==="tram")renderTram(h.slice(5));if(v==="cua-hang")renderShop();if(v==="ho-chieu")renderPass();if(v==="ma-qr"){QR.sheet($("#qrIn"));App.reveal()}if(v==="kho-ki-uc"){Memory.show($("#kuIn"),h.startsWith("ku-")?h.slice(3):null);App.reveal()}
 if(v==="quan-tri"){Admin.show($("#admIn"));App.reveal()}if(v==="khao-sat"){Survey.show($("#surIn"));App.reveal()}if(v==="lan-toa"){Promo.show(window._pgTo);window._pgTo=null;App.reveal()}if(v==="phong-hoc")Hoc.show(h.startsWith("bai-")?h.slice(4):null);if(v==="mo-phong")Lab.show(h.startsWith("sim-")?h.slice(4):null);if(v==="ngu-van")Rooms.show("van",h.startsWith("van-")?h.slice(4):null);if(v==="gdcd")Rooms.show("cd",h.startsWith("cd-")?h.slice(3):null);
 if((v!==prevV||v==="tram"||v==="phong-hoc"))window.scrollTo(0,0);prevV=v};
window.addEventListener("hashchange",route);

/* Khởi động */
const u0=Store.user();if(u0)loadSt(userKey(u0));
document.querySelectorAll("[data-school]").forEach(e=>e.textContent=CFG.school||"Trường THCS Vạn Xuân");
document.addEventListener("click",e=>{const a=e.target.closest("[data-jump]");if(!a)return;e.preventDefault();const go=()=>{const t=document.getElementById(a.dataset.jump);if(t)t.scrollIntoView({behavior:"smooth"})};if(location.hash!==a.getAttribute("href")){location.hash=a.getAttribute("href");setTimeout(go,120)}else go()});
const h0=location.hash;header();Cart.badge();route();Live.visit();
let seen=false;try{seen=localStorage.getItem("mtvb_guest_ok")==="1"}catch(e){}
if(!u0&&!seen&&!/^#(sim-|khao-sat|quan-tri|danh-gia|kho-ki-uc|ku-|ma-qr)/.test(h0))setTimeout(()=>auth("reg"),700);
}
