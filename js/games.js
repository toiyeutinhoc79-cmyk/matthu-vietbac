/* 8 trò chơi cho 8 trạm + bước giải mật thư */
const GAME={
 atk:{type:"bell",name:"Rung chuông vàng",icon:"bell",how:"5 câu hỏi, mỗi câu 15 giây. Trả lời liên tiếp đúng để giữ ngọn lửa chuỗi thắng!",
  qs:[["Lịch sử","ATK là viết tắt của cụm từ nào?",["An toàn khu","An toàn kho","Anh hùng tập kết","Ấp tân kinh"],0],
   ["Lịch sử","Từ 1946 đến 1954, ATK Định Hóa là gì?",["Trung tâm lãnh đạo cuộc kháng chiến chống thực dân Pháp","Kinh đô của nhà Lý","Khu công nghiệp gang thép","Vùng trồng lúa lớn nhất"],0],
   ["Lịch sử","Tại lán Tỉn Keo, cuối năm 1953 Bộ Chính trị quyết định mở chiến dịch nào?",["Chiến dịch Việt Bắc","Chiến dịch Biên giới","Chiến dịch Điện Biên Phủ","Chiến dịch Hồ Chí Minh"],2],
   ["Ngữ văn","“Tiếng suối trong như tiếng hát xa” mở đầu bài thơ nào Bác viết ở chiến khu Việt Bắc?",["Ngắm trăng","Cảnh khuya","Rằm tháng giêng","Nhớ rừng"],1],
   ["GDCD","Việc làm nào thể hiện lòng biết ơn khi đến thăm khu di tích ATK?",["Chạy nhảy, nói to","Lắng nghe thuyết minh, giữ gìn cảnh quan","Bẻ cây làm kỉ niệm","Vẽ lên tường lán"],1]]},
 denduom:{type:"tf",name:"Đúng hay sai nhanh tay",icon:"check",how:"45 giây cho 8 nhận định. Chạm Đúng hoặc Sai thật nhanh!",
  qs:[["Đền Đuổm thờ phò mã Dương Tự Minh.",1],["Dương Tự Minh là danh tướng thời nhà Trần.",0],["Đền Đuổm nằm dưới chân dãy núi Điểm Sơn.",1],["Dương Tự Minh được vua nhà Lý gả công chúa.",1],["Khắc tên lên tường di tích là cách lưu giữ kỉ niệm đẹp.",0],["Bảo vệ di tích là trách nhiệm của mọi người dân, kể cả học sinh.",1],["Đền Đuổm mới được xây dựng sau năm 2000.",0],["Đền Đuổm thờ Dương Tự Minh cùng hai công chúa Diên Bình và Thiều Dung.",1]]},
 khuonmanh:{type:"memory",name:"Lật thẻ ghép cặp",icon:"cards",how:"Lật 2 thẻ một lượt, tìm 6 cặp kiến thức khớp nhau với ít lượt nhất.",
  pairs:[["1941","Thành lập Trung đội Cứu quốc quân II"],["Khuôn Mánh","Xã Tràng Xá, Thái Nguyên"],["Võ Nhai","Núi đá vôi, nhiều hang động"],["ATK","An toàn khu"],["1946 – 1954","Trung ương làm việc tại ATK Định Hóa"],["544","Lý Bí lập nước Vạn Xuân"]]},
 chuahang:{type:"words",name:"Xếp chữ thành câu",icon:"type",how:"Chạm các thẻ chữ theo đúng thứ tự để ghép lại câu văn, câu thơ.",
  qs:[["Câu ca ngợi cảnh chùa Hang trong văn bia","Cỏ cây chen lá, đá chen hoa"],["Câu thơ mở đầu bài “Cảnh khuya” (Hồ Chí Minh)","Tiếng suối trong như tiếng hát xa"],["Tục ngữ về lòng biết ơn","Uống nước nhớ nguồn"]]},
 baotang:{type:"sort",name:"Phân loại di sản",icon:"grid",how:"Chọn từng thẻ rồi chạm vào giỏ đúng: di sản vật thể hay phi vật thể?",
  bins:["Di sản vật thể","Di sản phi vật thể"],items:[["Đền Đuổm",0],["Lán Tỉn Keo ở ATK",0],["Nhà sàn của người Tày",0],["Chùa Hang",0],["Hát Then, đàn tính",1],["Lễ hội Lồng tồng",1],["Nghề sao chè thủ công",1],["Truyền thuyết chàng Cốc, nàng Công",1]]},
 nuicoc:{type:"order",name:"Sắp xếp câu chuyện",icon:"list",how:"Chạm các đoạn truyện theo đúng thứ tự diễn biến của truyền thuyết hồ Núi Cốc.",
  items:["Chàng Cốc và nàng Công yêu thương nhau tha thiết","Đôi trẻ gặp nhiều trắc trở, bị chia lìa","Nàng Công khóc thương, nước mắt chảy thành dòng sông Công","Chàng Cốc đứng đợi, hóa thành núi Cốc","Sông Công ôm lấy núi Cốc, tạo nên hồ Núi Cốc thơ mộng"],note:"Thực tế, hồ Núi Cốc là hồ nhân tạo, hình thành khi đắp đập ngăn sông Công."},
 doiche:{type:"catch",name:"Hái chè Tân Cương",icon:"leaf",how:"30 giây! Chạm búp chè “một tôm hai lá” để hái. Tránh lá già và sâu nhé.",target:12},
 denmuc:{type:"wheel",name:"Vòng quay kiến thức",icon:"wheel",how:"Quay 5 lượt. Vòng quay chọn môn, bạn trả lời câu hỏi của môn đó. Ô “Sao may mắn” được cộng điểm ngay!"}
};

const Games=(()=>{
 let tm=[],live=false;
 const clr=()=>{tm.forEach(clearInterval);tm=[];live=false};
 const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const head=(g,extra="")=>`<div class="gbar"><span class="gname">${ic(g.icon,22)}${g.name}</span><span class="gstat" id="gs">${extra}</span></div><p class="ghow">${g.how}</p>`;
 const dots=(n,i,res)=>`<div class="gdots">${[...Array(n)].map((_,k)=>`<i class="${k<i?(res[k]?"ok":"no"):k===i?"cur":""}"></i>`).join("")}</div>`;
 const POOL=()=>{const p={};S.forEach(s=>s.qs.forEach(q=>(p[q[0]]=p[q[0]]||[]).push(q)));GAME.atk.qs.forEach(q=>(p[q[0]]=p[q[0]]||[]).push(q));return p};

 /* Bước 1: giải mật thư bằng bàn phím chữ */
 const cipher=(el,s,done)=>{const key=norm(s.key),words=s.key.split(" ");let got="",hints=0;
  const codes=words.map(w=>[...w].map(c=>c.charCodeAt(0)-64));
  const draw=()=>{let k=0;el.innerHTML=`<div class="letter env-in"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${ic("mail",22)} Mật thư số ${S.indexOf(s)+1}</h3><button class="chip" id="hint">${ic("bulb",16)} Gợi ý</button></div><p style="margin:10px 0">${esc(s.riddle)}</p>
   <div class="ciph">${codes.map(w=>`<div class="cw">${w.map(n=>{const ch=got[k];k++;return `<div class="cc"><b>${ch||""}</b><span>${n}</span></div>`}).join("")}</div>`).join("")}</div>
   <p class="note" style="color:inherit;opacity:.8">Khóa giải: A=1, B=2 … Z=26. Chạm chữ cái bên dưới.</p>
   <div class="kpad">${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(c=>`<button data-c="${c}">${c}<small>${c.charCodeAt(0)-64}</small></button>`).join("")}<button data-c="del" class="del">${ic("back",18)}</button></div></div>`;
   el.querySelectorAll(".kpad button").forEach(b=>b.onclick=()=>{const c=b.dataset.c;if(c==="del"){got=got.slice(0,-1);FX.play("click")}else if(got.length<key.length){got+=c;FX.play("click")}draw();
    if(got.length===key.length){if(got===key){FX.play("open");FX.say("Mở được mật thư rồi! Vào trò chơi thôi!","happy");setTimeout(()=>done(hints),700)}else{FX.bad("Chưa khớp mã, kiểm tra lại từng số nhé!");el.querySelector(".ciph").classList.add("shake");setTimeout(()=>{got="";draw()},700)}}});
   el.querySelector("#hint").onclick=()=>{let i=0;while(i<got.length&&got[i]===key[i])i++;got=key.slice(0,i+1);hints++;FX.say("Búp Chè mở giúp bạn một chữ nhé!","think");draw();if(got===key){FX.play("open");setTimeout(()=>done(hints),700)}}};
  draw()};

 /* Rung chuông vàng */
 const bell=(el,g,end)=>{const qs=g.qs;let i=0,sc=0,streak=0,res=[];
  const q1=()=>{if(i>=qs.length)return end(sc,qs.length);const q=qs[i];let t=15,lock=false;
   el.innerHTML=head(g,`${ic("flame",18)} <b id="stk">${streak}</b> · ${ic("star",18)} <b>${sc}</b>`)+dots(qs.length,i,res)+`<div class="qcard"><div class="ring"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" class="rbg"/><circle cx="22" cy="22" r="19" class="rfg" id="rfg"/></svg><b id="tt">15</b></div><span class="sub">${q[0]}</span><h3>${esc(q[1])}</h3><div class="opts">${q[2].map((o,j)=>`<button class="opt" data-j="${j}"><span class="ol">${"ABCD"[j]}</span>${esc(o)}</button>`).join("")}</div></div>`;
   const ans=j=>{if(lock)return;lock=true;clr();const ok=j===q[3];res.push(ok);el.querySelectorAll(".opt").forEach((b,k)=>{if(k===q[3])b.classList.add("ok");else if(k===j)b.classList.add("no")});
    if(ok){sc++;streak++;FX.good(streak>=3?`Chuỗi ${streak} câu đúng liên tiếp! Bùng cháy!`:null)}else{streak=0;FX.bad(j<0?"Hết giờ mất rồi! Câu sau nhanh tay hơn nhé.":null)}i++;setTimeout(q1,1500)};
   el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>ans(+b.dataset.j));live=true;
   tm.push(setInterval(()=>{t--;const e=el.querySelector("#tt");if(!e)return clr();e.textContent=t;el.querySelector("#rfg").style.strokeDashoffset=119.4*(1-t/15);if(t<=5)FX.play("tick");if(t<=0)ans(-1)},1000))};
  q1()};

 /* Đúng / Sai */
 const tf=(el,g,end0)=>{let fin=false;const end=(a,b)=>{if(fin)return;fin=true;end0(a,b)};const qs=shuf(g.qs);let i=0,sc=0,t=45,res=[];
  const draw=()=>{if(i>=qs.length||t<=0){clr();return end(sc,qs.length)}el.innerHTML=head(g,`${ic("clock",18)} <b id="tt">${t}s</b> · ${ic("star",18)} <b>${sc}</b>`)+dots(qs.length,i,res)+`<div class="tfcard" id="tfc"><span class="sub">Nhận định ${i+1}/${qs.length}</span><h3>${esc(qs[i][0])}</h3></div><div class="tfbtn"><button class="btn tfno" data-v="0">${ic("x",22)} Sai</button><button class="btn tfyes" data-v="1">${ic("check",22)} Đúng</button></div>`;
   let lock=false;el.querySelectorAll(".tfbtn button").forEach(b=>b.onclick=()=>{if(lock||!qs[i])return;lock=true;const ok=+b.dataset.v===qs[i][1];res.push(ok);const c=el.querySelector("#tfc");c.classList.add(ok?"flyok":"flyno");if(ok){sc++;FX.good()}else FX.bad(`Chưa đúng! Câu này ${qs[i][1]?"ĐÚNG":"SAI"} đấy.`);i++;setTimeout(draw,ok?450:1300)})};
  tm.push(setInterval(()=>{t--;const e=el.querySelector("#tt");if(e)e.textContent=t+"s";if(t<=5&&t>0)FX.play("tick");if(t<=0){FX.say("Hết giờ! Cùng xem kết quả nào.","think");clr();end(sc,qs.length)}},1000));draw()};

 /* Lật thẻ */
 const memory=(el,g,end)=>{const cards=shuf(g.pairs.flatMap((p,k)=>[{k,t:p[0],a:1},{k,t:p[1],a:0}]));let open=[],found=0,moves=0,busy=false;
  el.innerHTML=head(g,`${ic("rotate",18)} <b id="mv">0</b> lượt · ${ic("star",18)} <b id="fd">0</b>/6`)+`<div class="mem">${cards.map((c,i)=>`<button class="mc" data-i="${i}"><span class="fr">${ic("leaf",26)}</span><span class="bk ${c.a?"key":""}">${esc(c.t)}</span></button>`).join("")}</div>`;
  el.querySelectorAll(".mc").forEach(b=>b.onclick=()=>{if(busy||b.classList.contains("on")||b.classList.contains("done"))return;FX.play("flip");b.classList.add("on");open.push(b);
   if(open.length===2){moves++;el.querySelector("#mv").textContent=moves;const[a,c]=open.map(x=>cards[+x.dataset.i]);busy=true;
    if(a.k===c.k){setTimeout(()=>{open.forEach(x=>x.classList.add("done"));open=[];busy=false;found++;el.querySelector("#fd").textContent=found;FX.play("coin");FX.say(FX.pick(FX.GOOD),"happy");if(found===6)setTimeout(()=>end(6,6,moves<=9?3:moves<=13?2:1),700)},450)}
    else setTimeout(()=>{open.forEach(x=>x.classList.remove("on"));open=[];busy=false;if(moves%3===0)FX.say("Cố nhớ vị trí các thẻ đã lật nhé!","think")},900)}})};

 /* Xếp chữ */
 const words=(el,g,end)=>{let i=0,sc=0,tries=0,res=[];
  const q1=()=>{if(i>=g.qs.length)return end(sc,g.qs.length);const q=g.qs[i],ws=q[1].split(" ");let pool=shuf(ws.map((w,k)=>({w,k}))),line=[];if(pool.every((p,k)=>p.k===k))pool.reverse();
   const draw=()=>{el.innerHTML=head(g,`${ic("star",18)} <b>${sc}</b>`)+dots(g.qs.length,i,res)+`<div class="qcard"><span class="sub">Câu ${i+1}/${g.qs.length}</span><h3>${esc(q[0])}</h3><div class="wline" id="wl">${line.map((p,k)=>`<button class="wchip on" data-l="${k}">${esc(p.w)}</button>`).join("")||'<span class="note">Chạm thẻ chữ bên dưới…</span>'}</div><div class="wpool">${pool.map((p,k)=>`<button class="wchip" data-p="${k}">${esc(p.w)}</button>`).join("")}</div><div class="row"><button class="btn alt" id="wr">${ic("rotate",18)} Làm lại</button><button class="btn tea" id="wc" ${pool.length?"disabled":""}>${ic("check",18)} Kiểm tra</button></div></div>`;
    el.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{FX.play("click");line.push(pool.splice(+b.dataset.p,1)[0]);draw()});
    el.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{FX.play("click");pool.push(line.splice(+b.dataset.l,1)[0]);draw()});
    el.querySelector("#wr").onclick=()=>{pool=pool.concat(line);line=[];draw()};
    el.querySelector("#wc").onclick=()=>{if(line.map(p=>p.w).join(" ")===q[1]){if(!tries)sc++;res.push(!tries);tries=0;FX.good(`“${q[1]}” – chính xác!`);el.querySelector("#wl").classList.add("glow");i++;setTimeout(q1,1400)}else{tries++;FX.bad(tries>1?`Gợi ý: câu bắt đầu bằng “${ws[0]}”.`:null);el.querySelector("#wl").classList.add("shake");setTimeout(()=>el.querySelector("#wl")&&el.querySelector("#wl").classList.remove("shake"),500)}}};
   draw()};q1()};

 /* Phân loại */
 const sort=(el,g,end)=>{let items=shuf(g.items.map((x,k)=>({t:x[0],b:x[1],k}))),sel=null,sc=0,miss={},placed=[[],[]];
  const draw=()=>{el.innerHTML=head(g,`${ic("star",18)} <b>${sc}</b>/${g.items.length}`)+`<div class="spool">${items.map((x,k)=>`<button class="wchip ${sel===k?"sel":""}" data-k="${k}">${esc(x.t)}</button>`).join("")||'<span class="note">Đã phân loại xong!</span>'}</div><div class="bins">${g.bins.map((b,j)=>`<button class="bin" data-b="${j}"><b>${ic(j?"sparkle":"home",22)} ${b}</b><span>${placed[j].map(t=>`<i>${esc(t)}</i>`).join("")}</span></button>`).join("")}</div>`;
   el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{sel=+b.dataset.k;FX.play("click");draw()});
   el.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{if(sel==null){FX.say("Chọn một thẻ trước, rồi chạm vào giỏ nhé!","think");return}const x=items[sel],j=+b.dataset.b;
    if(x.b===j){if(!miss[x.k])sc++;placed[j].push(x.t);items.splice(sel,1);sel=null;FX.good(j?`Đúng! ${x.t} là di sản phi vật thể: tồn tại qua lời ca, nghề, lễ hội.`:`Đúng! ${x.t} là di sản vật thể: có hình khối, chạm vào được.`);draw();if(!items.length)setTimeout(()=>end(sc,g.items.length),900)}
    else{miss[x.k]=1;FX.bad("Chưa đúng giỏ! Thử nghĩ: có cầm, nắm, nhìn thấy hình khối được không?");b.classList.add("shake")}})};
  draw()};

 /* Sắp xếp thứ tự */
 const order=(el,g,end)=>{const it=g.items.map((t,k)=>({t,k}));let pool=shuf(it),done=[],mis=0;
  const draw=()=>{el.innerHTML=head(g,`${ic("x",18)} <b>${mis}</b> lần nhầm`)+`<div class="qcard"><ol class="ord">${done.map(x=>`<li class="in">${esc(x.t)}</li>`).join("")}${done.length<it.length?`<li class="next">Đoạn ${done.length+1} là…?</li>`:""}</ol><div class="opts">${pool.map((x,k)=>`<button class="opt" data-k="${k}">${esc(x.t)}</button>`).join("")}</div></div>`;
   el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const x=pool[+b.dataset.k];if(x.k===done.length){done.push(x);pool.splice(+b.dataset.k,1);FX.good();draw();if(!pool.length){FX.say(g.note,"think");setTimeout(()=>end(Math.max(0,it.length-mis),it.length),1600)}}else{mis++;FX.bad("Chưa phải đoạn này, câu chuyện diễn ra thế nào nhỉ?");b.classList.add("no");setTimeout(draw,700)}})};
  draw()};

 /* Hái chè */
 const catchG=(el,g,end)=>{let t=30,sc=0,bad=0,items=[],last=0,raf=0;
  el.innerHTML=head(g,`${ic("clock",18)} <b id="tt">30s</b> · ${ic("leaf",18)} <b id="sc">0</b>/${g.target}`)+`<div class="field" id="fd"><div class="hills"></div><div class="basket">${ic("bag",30)}</div></div><div class="leg2"><span><svg width="26" height="30" viewBox="0 0 40 48">${BUD}</svg> Búp chè: +1</span><span><svg width="26" height="30" viewBox="0 0 40 48">${OLD}</svg> Lá già: −1</span><span><svg width="26" height="26" viewBox="0 0 40 40">${BUG}</svg> Sâu: −1</span></div>`;
  const fd=el.querySelector("#fd");live=true;
  const spawn=()=>{const r=Math.random(),k=r<.62?"bud":r<.84?"old":"bug",d=document.createElement("button");d.className="fall "+k;d.innerHTML=`<svg viewBox="0 0 40 ${k==="bug"?40:48}">${k==="bud"?BUD:k==="old"?OLD:BUG}</svg>`;const o={d,k,x:Math.random()*85+2,y:-12,v:.18+Math.random()*.22+(30-t)*.006};d.style.left=o.x+"%";
   d.onpointerdown=e=>{e.preventDefault();if(o.hit)return;o.hit=1;d.classList.add("hit");if(k==="bud"){sc++;FX.play("coin");if(sc===g.target)FX.say("Đủ chỉ tiêu rồi! Hái thêm để được 3 sao!","happy");else if(sc%4===0)FX.say(FX.pick(["Tay hái thoăn thoắt!","Đúng chuẩn một tôm hai lá!","Giỏi như nghệ nhân chè!"]),"happy")}else{sc=Math.max(0,sc-1);bad++;FX.bad(k==="bug"?"Ối, con sâu! Không hái nhé.":"Lá già rồi, chỉ hái búp non thôi!")}el.querySelector("#sc").textContent=sc;setTimeout(()=>d.remove(),250)};
   fd.appendChild(d);items.push(o)};
  const loop=ts=>{if(!live)return;if(ts-last>620-(30-t)*8){spawn();last=ts}items.forEach(o=>{o.y+=o.v;o.d.style.top=o.y+"%"});items=items.filter(o=>{if(o.y>92||o.hit){if(!o.hit)o.d.remove();return false}return true});raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
  tm.push(setInterval(()=>{t--;const e=el.querySelector("#tt");if(!e){live=false;return clr()}e.textContent=t+"s";if(t<=5&&t>0)FX.play("tick");if(t<=0){live=false;cancelAnimationFrame(raf);clr();end(Math.min(sc,g.target+3),g.target+3,sc>=g.target+3?3:sc>=g.target?2:sc>=g.target/2?1:0)}},1000))};

 /* Vòng quay */
 const wheel=(el,g,end)=>{const SEG=[["Lịch sử","#b8322a"],["Ngữ văn","#2563eb"],["GDCD","#1d5c34"],["Địa lí","#d97706"],["GDĐP","#7c3aed"],["Sao may mắn","#f2b31b"]],pool=POOL();let spin=0,sc=0,rot=0,used=new Set(),res=[];
  const arc=(i)=>{const a0=(i*60-90)*Math.PI/180,a1=((i+1)*60-90)*Math.PI/180;return `M100 100 L${100+95*Math.cos(a0)} ${100+95*Math.sin(a0)} A95 95 0 0 1 ${100+95*Math.cos(a1)} ${100+95*Math.sin(a1)}Z`};
  const draw=()=>{el.innerHTML=head(g,`${ic("rotate",18)} Lượt <b>${Math.min(spin+1,5)}</b>/5 · ${ic("star",18)} <b>${sc}</b>`)+dots(5,spin,res)+`<div class="wheelw"><div class="ptr"></div><svg viewBox="0 0 200 200" id="wh" style="transform:rotate(${rot}deg)">${SEG.map((s,i)=>{const m=((i*60+30)-90)*Math.PI/180;return `<path d="${arc(i)}" fill="${s[1]}" stroke="#fff" stroke-width="2"/><text x="${100+60*Math.cos(m)}" y="${100+60*Math.sin(m)}" transform="rotate(${i*60+30} ${100+60*Math.cos(m)} ${100+60*Math.sin(m)})" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="800" fill="#fff">${s[0]}</text>`}).join("")}<circle cx="100" cy="100" r="16" fill="#fff"/><circle cx="100" cy="100" r="9" fill="#b8322a"/></svg></div><div class="row" style="justify-content:center"><button class="btn" id="sp">${ic("play",18)} Quay!</button></div><div id="wq"></div>`;
   el.querySelector("#sp").onclick=go};
  const go=()=>{const k=Math.floor(Math.random()*6);rot+=1440+(360-(k*60+30))-(rot%360);FX.play("spin");const w=el.querySelector("#wh");w.style.transition="transform 2.6s cubic-bezier(.2,.8,.2,1)";w.style.transform=`rotate(${rot}deg)`;el.querySelector("#sp").disabled=true;
   setTimeout(()=>{const s=SEG[k];if(k===5){sc++;res.push(true);FX.play("coin");FX.say("Sao may mắn! +1 điểm không cần trả lời!","happy");spin++;setTimeout(()=>spin>=5?end(sc,5):draw(),1500);return}
    const list=pool[s[0]].filter(q=>!used.has(q[1]));const q=list.length?list[Math.floor(Math.random()*list.length)]:pool[s[0]][0];used.add(q[1]);
    el.querySelector("#wq").innerHTML=`<div class="qcard"><span class="sub" style="color:${s[1]}">${s[0]}</span><h3>${esc(q[1])}</h3><div class="opts">${q[2].map((o,j)=>`<button class="opt" data-j="${j}"><span class="ol">${"ABCD"[j]}</span>${esc(o)}</button>`).join("")}</div></div>`;el.querySelector("#wq").scrollIntoView({behavior:"smooth",block:"nearest"});
    let lock=false;el.querySelectorAll("#wq .opt").forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const j=+b.dataset.j,ok=j===q[3];res.push(ok);el.querySelectorAll("#wq .opt").forEach((x,i)=>{if(i===q[3])x.classList.add("ok");else if(i===j)x.classList.add("no")});if(ok){sc++;FX.good()}else FX.bad();spin++;setTimeout(()=>spin>=5?end(sc,5):draw(),1500)})},2700)};
  draw()};

 const BUD='<path d="M20 46V24" stroke="#4d7c0f" stroke-width="3"/><path d="M20 26C9 24 5 14 8 6c8 2 12 10 12 20z" fill="#65a30d"/><path d="M20 30c11-2 15-12 12-20-8 2-12 10-12 20z" fill="#84cc16"/><path d="M20 22c-4-6-3-14 0-20 3 6 4 14 0 20z" fill="#bef264"/>';
 const OLD='<path d="M20 46V30" stroke="#57534e" stroke-width="3"/><path d="M20 32C4 30 2 12 8 4c14 4 16 18 12 28z" fill="#3f6212"/><path d="M12 14l6 12" stroke="#1a2e05" stroke-width="1.5"/><circle cx="14" cy="18" r="2.5" fill="#a16207"/>';
 const BUG='<ellipse cx="20" cy="22" rx="14" ry="8" fill="#a3e635"/><circle cx="9" cy="22" r="3" fill="#4d7c0f"/><circle cx="16" cy="22" r="3" fill="#4d7c0f"/><circle cx="23" cy="22" r="3" fill="#4d7c0f"/><circle cx="33" cy="19" r="6" fill="#65a30d"/><circle cx="35" cy="17" r="1.6" fill="#111"/>';
 const run=(el,s,end)=>{clr();const g=GAME[s.id];({bell,tf,memory,words,sort,order,catch:catchG,wheel})[g.type](el,g,end)};
 return{run,cipher,stop:clr,BUD};
})();
