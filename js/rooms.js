/* Góc Ngữ văn và Góc GDCD: hoạt động bám chương trình GDPT 2018, cấp THCS, gắn với di sản Thái Nguyên */
const Rooms=(()=>{
 const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const say=(ok,t)=>ok?FX.good(t):FX.bad(t);
 const nextBtn=(el,label,fn)=>{el.insertAdjacentHTML("beforeend",`<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn tea" id="nx">${label} ${ic("arrow",18)}</button></div>`);el.querySelector("#nx").onclick=fn;el.querySelector("#nx").scrollIntoView({behavior:"smooth",block:"nearest"})};
 const words=s=>s.trim().split(/\s+/).filter(Boolean);

 /* ---- Bộ máy hoạt động dùng chung ---- */
 // Trắc nghiệm có giải thích: [câu hỏi, [phương án], đáp án, giải thích]
 const mcq=(el,qs0,done,title="Câu hỏi")=>{const qs=qs0.map(q=>{const o=shuf(q[1].map((t,k)=>({t,k})));return[q[0],o.map(x=>x.t),o.findIndex(x=>x.k===q[2]),q[3]]});let i=0,sc=0;const q1=()=>{if(i>=qs.length)return done(sc,qs.length);const q=qs[i];
   el.innerHTML=`<div class="qcard"><span class="sub">${title} · ${i+1}/${qs.length}</span><h3>${esc(q[0])}</h3><div class="opts">${q[1].map((o,j)=>`<button class="opt" data-j="${j}"><span class="ol">${"ABCD"[j]}</span>${esc(o)}</button>`).join("")}</div></div>`;
   let lock=false;el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const j=+b.dataset.j,ok=j===q[2];el.querySelectorAll(".opt").forEach((x,k)=>{if(k===q[2])x.classList.add("ok");else if(k===j)x.classList.add("no")});if(ok)sc++;say(ok);
    el.querySelector(".qcard").insertAdjacentHTML("beforeend",`<p class="expl2 ${ok?"ok":""}">${ic("bulb",18)}<span>${esc(q[3])}</span></p>`);nextBtn(el,i+1<qs.length?"Câu tiếp":"Tiếp tục",()=>{i++;q1()})})};q1()};
 // Phân loại vào 2 giỏ: items=[[nội dung, giỏ, giải thích]]
 const sortB=(el,bins,items,done,title)=>{let left=shuf(items.map((x,k)=>({t:x[0],b:x[1],w:x[2],k}))),sel=null,sc=0,miss={},placed=[[],[]];
  const draw=()=>{el.innerHTML=`<div class="qcard"><span class="sub">${title}</span><p class="note">Chạm một thẻ, rồi chạm vào ô đúng.</p><div class="spool">${left.map((x,k)=>`<button class="wchip ${sel===k?"sel":""}" data-k="${k}">${esc(x.t)}</button>`).join("")||'<span class="note">Đã phân loại xong!</span>'}</div><div class="bins">${bins.map((b,j)=>`<button class="bin" data-b="${j}"><b>${ic(j?"sparkle":"check",20)} ${b}</b><span>${placed[j].map(t=>`<i>${esc(t)}</i>`).join("")}</span></button>`).join("")}</div></div>`;
   el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{sel=+b.dataset.k;FX.play("click");draw()});
   el.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{if(sel==null){FX.say("Chọn một thẻ trước nhé!","think");return}const x=left[sel],j=+b.dataset.b;
    if(x.b===j){if(!miss[x.k])sc++;placed[j].push(x.t);left.splice(sel,1);sel=null;FX.good(x.w);draw();if(!left.length)setTimeout(()=>done(sc,items.length),1200)}else{miss[x.k]=1;FX.bad(x.w?"Chưa đúng. Gợi ý: "+x.w:null);b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),500)}})};draw()};
 // Ghép đôi: pairs=[[vế trái, vế phải, ý nghĩa]]
 const match=(el,pairs,done,title)=>{const L=shuf(pairs.map((p,k)=>({t:p[0],k}))),R=shuf(pairs.map((p,k)=>({t:p[1],k})));let sel=null,ok={},miss=0;
  const draw=()=>{el.innerHTML=`<div class="qcard"><span class="sub">${title}</span><p class="note">Chạm vế đầu ở cột trái, rồi chạm vế sau phù hợp ở cột phải.</p><div class="mt"><div>${L.map(x=>`<button class="wchip ${ok[x.k]?"on":""} ${sel===x.k?"sel":""}" data-l="${x.k}" ${ok[x.k]?"disabled":""}>${esc(x.t)}</button>`).join("")}</div><div>${R.map(x=>`<button class="wchip ${ok[x.k]?"on":""}" data-r="${x.k}" ${ok[x.k]?"disabled":""}>${esc(x.t)}</button>`).join("")}</div></div><div class="mlog">${pairs.filter((p,k)=>ok[k]).map(p=>`<p>${ic("check",16)}<span><b>${esc(p[0])} ${esc(p[1])}</b>: ${esc(p[2])}</span></p>`).join("")}</div></div>`;
   el.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{sel=+b.dataset.l;FX.play("click");draw()});
   el.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{if(sel==null){FX.say("Chọn vế đầu ở cột trái trước nhé!","think");return}const k=+b.dataset.r;
    if(k===sel){ok[k]=1;sel=null;FX.good(pairs[k][2]);draw();if(Object.keys(ok).length===pairs.length)setTimeout(()=>done(Math.max(0,pairs.length-miss),pairs.length),1300)}else{miss++;FX.bad("Chưa khớp, đọc lại cả câu xem có hợp nghĩa không?");b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),500)}})};draw()};
 // Thẻ tình huống Nên / Không nên: cards=[[tình huống, đúng?, giải thích]]
 const swipe=(el,cards,done,title)=>{const cs=shuf(cards);let i=0,sc=0;
  const draw=()=>{if(i>=cs.length)return done(sc,cs.length);const c=cs[i];
   el.innerHTML=`<div class="gdots">${cs.map((_,k)=>`<i class="${k<i?"ok":k===i?"cur":""}"></i>`).join("")}</div><div class="tfcard" id="tfc"><span class="sub">${title} · ${i+1}/${cs.length}</span><h3>${esc(c[0])}</h3></div><div class="tfbtn"><button class="btn tfno" data-v="0">${ic("x",22)} Không nên</button><button class="btn tfyes" data-v="1">${ic("check",22)} Nên làm</button></div>`;
   el.querySelectorAll(".tfbtn button").forEach(b=>b.onclick=()=>{const ok=(+b.dataset.v===1)===c[1];if(ok)sc++;say(ok);el.querySelectorAll(".tfbtn button").forEach(x=>x.disabled=true);
    el.querySelector("#tfc").insertAdjacentHTML("beforeend",`<p class="expl2 ${ok?"ok":""}">${ic(c[1]?"check":"x",18)}<span><b>${c[1]?"Nên làm.":"Không nên."}</b> ${esc(c[2])}</span></p>`);nextBtn(el,i+1<cs.length?"Tình huống tiếp":"Tiếp tục",()=>{i++;draw()})})};draw()};
 // Sắp thứ tự
 const order=(el,items,done,title)=>{const it=items.map((t,k)=>({t,k}));let pool=shuf(it),ok=[],mis=0;if(pool.every((p,k)=>p.k===k))pool.reverse();
  const draw=()=>{el.innerHTML=`<div class="qcard"><span class="sub">${title}</span><ol class="ord">${ok.map(x=>`<li class="in">${esc(x.t)}</li>`).join("")}${ok.length<it.length?`<li class="next">Phần ${ok.length+1} là…?</li>`:""}</ol><div class="opts">${pool.map((x,k)=>`<button class="opt" data-k="${k}">${esc(x.t)}</button>`).join("")}</div></div>`;
   el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const x=pool[+b.dataset.k];if(x.k===ok.length){ok.push(x);pool.splice(+b.dataset.k,1);FX.good();draw();if(!pool.length)setTimeout(()=>done(Math.max(0,it.length-mis),it.length),900)}else{mis++;FX.bad("Chưa đúng thứ tự, nghĩ xem phần nào nên đứng trước?");b.classList.add("no");setTimeout(draw,700)}})};draw()};
 // Nối các bước: steps=[fn(el,next)]
 const seq=(steps)=>(el,done)=>{let k=0,S1=0,M=0;const go=()=>{if(k>=steps.length)return done(S1,M);const f=steps[k];el.innerHTML="";f(el,(s,m)=>{S1+=s;M+=m;k++;go()},k+1,steps.length)};go()};
 const card=(el,html,label,next)=>{el.innerHTML=`<div class="qcard reading">${html}</div>`;nextBtn(el,label,next)};

 /* ---- Lục bát: thanh điệu và vần ---- */
 const TONE_T=/[̣́̉̃]/;
 const clean=w=>w.toLowerCase().replace(/[^\p{L}]/gu,"");
 const tone=w=>TONE_T.test(w.normalize("NFD"))?"T":"B";
 const rhyme=w=>{let s=clean(w).normalize("NFD").replace(/[̣̀́̃̉]/g,"").normalize("NFC");
  const m=s.match(/^(ngh|ng|nh|ch|gh|gi|kh|ph|qu|th|tr|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)/);if(m){const r=s.slice(m[0].length);s=r||s.slice(1)}
  if(/^u[âêyơ]/.test(s)||/^o[aăe]/.test(s))s=s.slice(1);if(s[0]==="y")s="i"+s.slice(1);return s};
 const sylls=line=>words(line).map(clean).filter(Boolean);
 const checkLB=(l1,l2)=>{const a=sylls(l1),b=sylls(l2),r={a,b,cnt:a.length===6&&b.length===8,law:false,rh:false};
  if(r.cnt){r.law=tone(a[1])==="B"&&tone(a[3])==="T"&&tone(a[5])==="B"&&tone(b[1])==="B"&&tone(b[3])==="T"&&tone(b[5])==="B"&&tone(b[7])==="B";r.rh=rhyme(a[5])===rhyme(b[5])}return r};

 /* ---- Nghe đọc (giọng tiếng Việt của máy, nếu có) ---- */
 const speak=t=>{if(!("speechSynthesis" in window)){toast("Máy này chưa hỗ trợ đọc thành tiếng");return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="vi-VN";u.rate=.9;const v=speechSynthesis.getVoices().find(v=>/^vi/i.test(v.lang));if(v)u.voice=v;else toast("Máy chưa có giọng đọc tiếng Việt, có thể đọc chưa chuẩn");speechSynthesis.speak(u)};

 /* ================= GÓC NGỮ VĂN ================= */
 const POEM=["Tiếng suối trong như tiếng hát xa,","Trăng lồng cổ thụ, bóng lồng hoa.","Cảnh khuya như vẽ người chưa ngủ,","Chưa ngủ vì lo nỗi nước nhà."];
 const VAN=[
 {id:"v1",g:"6",icon:"book",title:"Truyền thuyết chàng Cốc – nàng Công",topic:"Ngữ văn 6 · Truyện truyền thuyết",st:"nuicoc",
  goals:["Nhận biết yếu tố kì ảo và yếu tố gắn với địa danh, sự thật trong truyện truyền thuyết.","Nêu được chủ đề, tình cảm của nhân dân gửi gắm trong truyện."],
  run:seq([
   (el,next)=>card(el,`<span class="sub">Đọc văn bản</span><h3>Sự tích núi Cốc, sông Công (kể tóm tắt)</h3><p>Ngày xưa, ở vùng Đại Từ có chàng Cốc và nàng Công yêu thương nhau tha thiết. Nhưng đôi trẻ gặp nhiều trắc trở và bị chia lìa. Nàng Công thương nhớ, khóc mãi, nước mắt chảy thành dòng sông Công. Chàng Cốc đứng đợi người yêu, lâu dần hóa thành núi Cốc. Từ đó, dòng sông ngày đêm ôm lấy chân núi như không muốn rời xa.</p><p class="note">Ngày nay, sông Công và núi Cốc là địa danh có thật. Hồ Núi Cốc được hình thành khi con người đắp đập ngăn dòng sông Công.</p>`,"Bắt đầu phân tích",()=>next(0,0)),
   (el,next)=>sortB(el,["Yếu tố kì ảo, tưởng tượng","Gắn với địa danh, sự thật"],[
    ["Nước mắt nàng Công chảy thành dòng sông",0,"Nước mắt hóa thành sông là chi tiết tưởng tượng, kì ảo."],
    ["Chàng Cốc đứng đợi, hóa thành núi",0,"Người hóa thành núi là chi tiết kì ảo quen thuộc trong truyền thuyết."],
    ["Dòng sông ngày đêm ôm lấy chân núi như còn thương nhớ",0,"Đây là hình ảnh tưởng tượng, gợi tình cảm thủy chung."],
    ["Sông Công là con sông có thật ở Thái Nguyên",1,"Truyền thuyết thường gắn với địa danh có thật."],
    ["Núi Cốc là ngọn núi có thật bên hồ",1,"Địa danh có thật giúp người nghe tin vào câu chuyện."],
    ["Hồ Núi Cốc do con người đắp đập ngăn sông tạo nên",1,"Đây là sự thật: hồ Núi Cốc là hồ nhân tạo."]],next,"Phân loại chi tiết"),
   (el,next)=>mcq(el,[
    ["Truyện chàng Cốc – nàng Công giải thích điều gì?",["Nguồn gốc tên gọi sông Công, núi Cốc","Vì sao có mùa mưa, mùa khô","Cách trồng và chế biến chè","Vì sao người Tày hát Then"],0,"Nhiều truyền thuyết địa danh giải thích nguồn gốc tên gọi sông, núi, vùng đất."],
    ["Đâu là đặc điểm của truyện truyền thuyết?",["Kể về nhân vật, sự kiện gắn với lịch sử, địa danh; thường có yếu tố kì ảo","Chỉ kể về loài vật nhằm khuyên răn con người","Là bài thơ có vần, có nhịp","Kể việc có thật, hoàn toàn không có tưởng tượng"],0,"Truyền thuyết gắn với lịch sử, địa danh và có yếu tố kì ảo; truyện kể về loài vật để khuyên răn là truyện ngụ ngôn."],
    ["Câu chuyện thể hiện tình cảm nào của nhân dân?",["Trân trọng tình yêu thủy chung và yêu mến quê hương","Chê trách người hay khóc","Ca ngợi sự giàu có","Khuyên mọi người rời bỏ quê hương"],0,"Qua hình ảnh sông ôm lấy núi, nhân dân gửi gắm tình yêu thủy chung và tình cảm với quê hương."]],next,"Đọc hiểu")])},
 {id:"v2",g:"6",icon:"type",title:"Xưởng thơ lục bát quê chè",topic:"Ngữ văn 6 · Thơ lục bát",st:"doiche",
  goals:["Nhận biết số tiếng, luật bằng – trắc và cách gieo vần của thơ lục bát.","Tập làm một cặp lục bát về quê hương Thái Nguyên."],
  run:seq([
   (el,next)=>card(el,`<span class="sub">Luật thơ lục bát</span><h3>Câu sáu chữ (lục) – câu tám chữ (bát)</h3><ul class="rules"><li><b>Số tiếng:</b> câu lục 6 tiếng, câu bát 8 tiếng.</li><li><b>Thanh điệu:</b> tiếng thứ 2 – 4 – 6 theo luật <span class="tB">Bằng</span> – <span class="tT">Trắc</span> – <span class="tB">Bằng</span>; câu bát thêm tiếng thứ 8 là thanh bằng.</li><li><b>Vần:</b> tiếng thứ 6 câu lục hiệp vần với tiếng thứ 6 câu bát.</li><li><span class="tB">Bằng</span>: không dấu, dấu huyền. <span class="tT">Trắc</span>: sắc, hỏi, ngã, nặng.</li></ul><div class="lbdemo">${lbChips("Đồi chè nối tiếp đồi chè","Búp non tay hái, nắng hè còn vương")}</div>`,"Thử điền vần",()=>next(0,0)),
   (el,next)=>mcq(el,[
    ["Chọn tiếng đúng luật: “Ai về thăm đất Thái Nguyên / Chè thơm nước biếc ngọt ___ dịu êm”",["ngon","hiền","mát","thơm"],1,"“hiền” mang vần “iên”, hiệp vần với “Nguyên”, lại là thanh bằng đúng vị trí tiếng thứ 6."],
    ["Chọn tiếng đúng luật: “Đồi chè nối tiếp đồi chè / Búp non tay hái, nắng ___ còn vương”",["mai","sớm","hè","vàng"],2,"“hè” hiệp vần “e” với “chè”. “vàng” cũng là thanh bằng nhưng không cùng vần."],
    ["Chọn tiếng đúng luật: “Đêm rằm tiếng tính ngân vang / Lời Then mời bạn ghé ___ bản làng”",["thăm","sang","qua","về"],1,"“sang” hiệp vần “ang” với “vang”."],
    ["Trong câu lục, tiếng thứ 2, 4, 6 theo luật nào?",["Bằng – Trắc – Bằng","Trắc – Bằng – Trắc","Bằng – Bằng – Bằng","Không có luật"],0,"Luật B – T – B giúp câu thơ lục bát có nhịp nhàng, êm ái."]],next,"Điền vần"),
   (el,next)=>{el.innerHTML=`<div class="qcard"><span class="sub">Sáng tác</span><h3>Viết một cặp lục bát về Thái Nguyên</h3><p class="note">Gợi ý đề tài: đồi chè, hồ Núi Cốc, ATK, hát Then, thầy cô, bạn bè. Máy sẽ kiểm tra số tiếng, luật bằng – trắc và vần.</p><label for="lb1">Câu lục (6 tiếng)</label><input id="lb1" placeholder="Ví dụ: Ai về thăm đất Thái Nguyên"><label for="lb2">Câu bát (8 tiếng)</label><input id="lb2" placeholder="Ví dụ: Chè thơm nước biếc ngọt hiền dịu êm"><div id="lbv" class="lbdemo"></div><ul class="checks" id="lbc"></ul><div class="row" style="margin-top:10px"><button class="btn tea" id="lbok">${ic("check",18)} Nộp bài thơ</button><button class="btn alt" id="lbsay">${ic("vol",18)} Nghe đọc</button></div></div>`;
    const upd=()=>{const a=$("#lb1").value,b=$("#lb2").value,r=checkLB(a,b);$("#lbv").innerHTML=(a||b)?lbChips(a,b):"";
     $("#lbc").innerHTML=[[r.cnt,`Đủ số tiếng (câu lục ${r.a.length}/6, câu bát ${r.b.length}/8)`],[r.law,"Đúng luật bằng – trắc ở tiếng 2, 4, 6 (và 8)"],[r.rh,`Hiệp vần tiếng 6 – 6${r.cnt?` (“${r.a[5]}” – “${r.b[5]}”)`:""}`]].map(c=>`<li class="${c[0]?"ok":""}">${ic(c[0]?"check":"x",16)}${c[1]}</li>`).join("");return r};
    ["lb1","lb2"].forEach(i=>$("#"+i).oninput=upd);upd();
    $("#lbsay").onclick=()=>speak($("#lb1").value+". "+$("#lb2").value);
    $("#lbok").onclick=()=>{const r=upd();const s=[r.cnt,r.law,r.rh].filter(Boolean).length;if(!$("#lb1").value.trim()){FX.say("Viết thử câu lục trước nhé!","think");return}
     if(s===3){FX.good("Đúng luật lục bát rồi! Em là nhà thơ nhí!");FX.confetti(60)}else FX.bad(s?"Gần được rồi! Xem lại các mục chưa đạt nhé.":"Chưa đúng luật, đọc lại phần luật thơ rồi sửa nhé.");
     st.poem=$("#lb1").value.trim()+" / "+$("#lb2").value.trim();save();
     el.querySelector(".qcard").insertAdjacentHTML("beforeend",`<p class="expl2 ${s===3?"ok":""}">${ic("gift",18)}<span>Bài thơ đã lưu vào hộ chiếu. Em có thể chép bài thơ lên thiệp, tặng kèm túi trà biếu thầy cô, người thân.</span></p>`);
     $("#lbok").disabled=true;nextBtn(el,"Xem kết quả",()=>next(s,3))}}])},
 {id:"v3",g:"7",icon:"cards",title:"Tục ngữ, ca dao: lời ông cha",topic:"Ngữ văn 7 · Tục ngữ",st:"denmuc",
  goals:["Hiểu đặc điểm của tục ngữ: ngắn gọn, có vần, nhịp, đúc kết kinh nghiệm.","Hiểu nghĩa và vận dụng tục ngữ vào ứng xử với di sản, quê hương."],
  run:seq([
   (el,next)=>match(el,[["Uống nước","nhớ nguồn","Biết ơn cội nguồn, những người đi trước."],["Ăn quả","nhớ kẻ trồng cây","Hưởng thành quả phải nhớ ơn người làm ra nó."],["Tấc đất","tấc vàng","Đất đai quý như vàng, cần trân trọng, giữ gìn."],["Có công mài sắt","có ngày nên kim","Kiên trì, bền bỉ thì sẽ thành công."],["Lá lành","đùm lá rách","Đùm bọc, giúp đỡ nhau lúc khó khăn."],["Chè Thái","gái Tuyên","Câu nói dân gian khen chè Thái Nguyên ngon, con gái Tuyên Quang đẹp."]],next,"Ghép vế tục ngữ, câu nói dân gian"),
   (el,next)=>mcq(el,[
    ["Tục ngữ là gì?",["Câu nói ngắn gọn, có vần, nhịp, đúc kết kinh nghiệm của nhân dân","Bài thơ dài kể chuyện lịch sử","Truyện kể có yếu tố kì ảo","Lời bài hát của người Tày"],0,"Tục ngữ ngắn gọn, hàm súc, dễ nhớ, đúc kết kinh nghiệm về tự nhiên, lao động và con người."],
    ["Câu “Một cây làm chẳng nên non / Ba cây chụm lại nên hòn núi cao” khuyên điều gì?",["Đoàn kết tạo nên sức mạnh","Nên trồng nhiều cây trên núi","Một mình làm việc sẽ nhanh hơn","Không nên leo núi"],0,"Hình ảnh “ba cây chụm lại” là ẩn dụ cho sự đoàn kết."],
    ["Khi đến ATK Định Hóa, việc làm nào thể hiện tinh thần “Ăn quả nhớ kẻ trồng cây”?",["Tìm hiểu công lao của thế hệ cha ông, giữ gìn di tích","Khắc tên lên cột lán để làm kỉ niệm","Chỉ chụp ảnh rồi về","Bẻ cây trong khu di tích"],0,"Biết ơn là hiểu, trân trọng và giữ gìn những gì cha ông để lại."]],next,"Hiểu nghĩa")])},
 {id:"v4",g:"7 8",icon:"sparkle",title:"“Cảnh khuya”: săn biện pháp tu từ",topic:"Ngữ văn 7 – 8 · Thơ, biện pháp tu từ",st:"atk",
  goals:["Nhận biết biện pháp so sánh, điệp ngữ và tác dụng trong thơ.","Cảm nhận tâm hồn nghệ sĩ và tấm lòng yêu nước của Bác qua bài thơ viết ở Việt Bắc."],
  run:seq([
   (el,next)=>{const P=[["trong như tiếng hát xa",0,"So sánh tiếng suối với tiếng hát: âm thanh thiên nhiên trở nên gần gũi, có hồn."],["lồng cổ thụ, bóng lồng",2,"Điệp từ “lồng” tạo hình ảnh trăng, cây, hoa quấn quýt, lung linh nhiều tầng."],["như vẽ",0,"So sánh cảnh khuya với bức tranh: vẻ đẹp hài hòa, thơ mộng."],["chưa ngủ,</span><br><span class=\"pl\" data-p=\"3\">Chưa ngủ",2,"Điệp ngữ nối tiếp “chưa ngủ” chuyển từ tâm hồn nghệ sĩ sang nỗi lo việc nước."]];
    const DEV=["So sánh","Nhân hóa","Điệp từ, điệp ngữ","Ẩn dụ"];let found={},sc=0,miss={},cur=null;
    const html=()=>{let t=POEM.map(l=>`<span class="pl">${esc(l)}</span>`).join("<br>");
     t=t.replace("trong như tiếng hát xa",`<mark data-p="0">trong như tiếng hát xa</mark>`).replace("lồng cổ thụ, bóng lồng",`<mark data-p="1">lồng cổ thụ, bóng lồng</mark>`).replace("như vẽ",`<mark data-p="2">như vẽ</mark>`).replace(/chưa ngủ,<\/span><br><span class="pl">Chưa ngủ/,`<mark data-p="3">chưa ngủ,</mark></span><br><span class="pl"><mark data-p="3">Chưa ngủ</mark>`);return t};
    const draw=()=>{el.innerHTML=`<div class="qcard"><span class="sub">Cảnh khuya – Hồ Chí Minh (1947, chiến khu Việt Bắc)</span><div class="poem">${html()}</div><div class="row"><button class="chip" id="rd">${ic("vol",16)} Nghe đọc</button><span class="note">Chạm vào từng cụm từ được tô màu, rồi chọn biện pháp tu từ.</span></div><div id="pick"></div><div class="mlog">${P.map((p,k)=>found[k]?`<p>${ic("check",16)}<span>${esc(p[2])}</span></p>`:"").join("")}</div></div>`;
     el.querySelectorAll("mark").forEach(m=>{const k=+m.dataset.p;if(found[k])m.classList.add("done");if(cur===k)m.classList.add("cur");m.onclick=()=>{if(found[k])return;cur=k;FX.play("click");draw()}});
     $("#rd").onclick=()=>speak(POEM.join(" "));
     if(cur!=null)$("#pick").innerHTML=`<p><b>Cụm từ này dùng biện pháp gì?</b></p><div class="row">${DEV.map((d,j)=>`<button class="chip" data-d="${j}">${d}</button>`).join("")}</div>`;
     el.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const j=+b.dataset.d;if(j===P[cur][1]){found[cur]=1;if(!miss[cur])sc++;FX.good(P[cur][2]);cur=null;draw();if(Object.keys(found).length===P.length)nextBtn(el,"Tiếp tục",()=>next(sc,P.length))}else{miss[cur]=1;FX.bad("Chưa đúng. Có từ “như” hay từ nào lặp lại không?");b.classList.add("shake")}})};draw()},
   (el,next)=>mcq(el,[
    ["“Cảnh khuya” được viết theo thể thơ nào?",["Thất ngôn tứ tuyệt (4 câu, mỗi câu 7 chữ)","Lục bát","Thơ tự do","Song thất lục bát"],0,"Bài thơ có 4 câu, mỗi câu 7 chữ, gieo vần ở cuối câu 1, 2, 4: xa – hoa – nhà."],
    ["Bài thơ ra đời trong hoàn cảnh nào?",["Năm 1947, ở chiến khu Việt Bắc, những năm đầu kháng chiến chống Pháp","Năm 1975, khi đất nước thống nhất","Năm 1930, ở nước ngoài","Năm 2000, ở Hà Nội"],0,"Bác viết “Cảnh khuya” năm 1947 tại chiến khu Việt Bắc."],
    ["Hai câu thơ cuối cho thấy điều gì ở Bác?",["Tâm hồn nghệ sĩ hòa quyện với tấm lòng lo cho vận mệnh đất nước","Bác bị mất ngủ vì trời lạnh","Bác muốn vẽ tranh","Bác buồn vì nhớ nhà"],0,"“Chưa ngủ” vì say cảnh đẹp, rồi “chưa ngủ vì lo nỗi nước nhà”: nghệ sĩ và chiến sĩ hòa làm một."]],next,"Đọc hiểu")])},
 {id:"v5",g:"8 9",icon:"file",title:"Viết đoạn nghị luận: Vì sao phải giữ gìn di tích?",topic:"Ngữ văn 8 – 9 · Nghị luận xã hội",st:"chuahang",
  goals:["Phân biệt lí lẽ và bằng chứng trong văn nghị luận.","Viết đoạn văn nghị luận có câu chủ đề, lí lẽ, bằng chứng và lời kêu gọi."],
  run:seq([
   (el,next)=>sortB(el,["Lí lẽ (lập luận, nhận định)","Bằng chứng (sự việc, số liệu cụ thể)"],[
    ["Di tích là chứng tích sống động giúp thế hệ trẻ hiểu lịch sử dân tộc.",0,"Đây là nhận định khái quát, tức là lí lẽ."],
    ["Tại lán Tỉn Keo (ATK Định Hóa), cuối năm 1953 Bộ Chính trị quyết định mở chiến dịch Điện Biên Phủ.",1,"Có địa điểm, thời gian, sự kiện cụ thể: đó là bằng chứng."],
    ["Nếu không được giữ gìn, di tích sẽ xuống cấp và mất dần giá trị.",0,"Đây là lập luận về hậu quả, thuộc lí lẽ."],
    ["Bảo tàng Văn hóa các dân tộc Việt Nam ở Thái Nguyên trưng bày di sản của 54 dân tộc.",1,"Một sự thật cụ thể, có số liệu: bằng chứng."],
    ["Giữ gìn di tích cũng là giữ nguồn lực để phát triển du lịch quê hương.",0,"Đây là lí lẽ về ý nghĩa kinh tế."],
    ["Trên vách đá ở nhiều hang động có những vết khắc tên, vẽ bậy của du khách.",1,"Hiện tượng có thể quan sát, kiểm chứng: bằng chứng."]],next,"Lí lẽ hay bằng chứng?"),
   (el,next)=>order(el,["Câu chủ đề: nêu vấn đề cần bàn","Lí lẽ 1 kèm bằng chứng","Lí lẽ 2 kèm bằng chứng","Mở rộng: phê phán hành vi xâm hại di tích","Kết đoạn: khẳng định và kêu gọi hành động"],next,"Sắp xếp bố cục đoạn văn nghị luận"),
   (el,next)=>{const H=["Giữ gìn di tích lịch sử là trách nhiệm của mỗi học sinh.","Thứ nhất,","Chẳng hạn,","Bên cạnh đó,","Thế nhưng, vẫn còn","Vì vậy, mỗi chúng ta hãy"];
    el.innerHTML=`<div class="qcard"><span class="sub">Luyện viết</span><h3>Viết đoạn văn (khoảng 100 – 150 chữ): Vì sao phải giữ gìn di tích quê hương?</h3><p class="note">Chạm gợi ý để chèn từ nối. Máy chỉ kiểm tra hình thức để em tự sửa; thầy cô vẫn là người chấm nội dung.</p><div class="row hints">${H.map((h,i)=>`<button class="chip" data-h="${i}">${esc(h)}</button>`).join("")}</div><textarea id="nl" rows="7" placeholder="Viết đoạn văn của em ở đây…"></textarea><ul class="checks" id="nlc"></ul><div class="row"><button class="btn tea" id="nlok">${ic("check",18)} Nộp và tự đánh giá</button></div></div>`;
    const T=$("#nl");el.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>{T.value+=(T.value&&!/\s$/.test(T.value)?" ":"")+H[+b.dataset.h]+" ";T.focus();upd()});
    const KEY=/(ATK|Tỉn Keo|Định Hóa|Đuổm|Khuôn Mánh|chùa Hang|Chùa Hang|bảo tàng|Bảo tàng|Núi Cốc|Tân Cương|đền Mục|Đền Mục|Phú Đình|di tích)/;
    const upd=()=>{const t=T.value,n=words(t).length,first=t.split(/[.!?]/)[0]||"";
     const C=[[n>=80,`Độ dài: ${n} chữ (nên từ 80 chữ trở lên)`],[/di tích|di sản/i.test(first),"Câu đầu là câu chủ đề nói về di tích, di sản"],[/(Thứ nhất|Bên cạnh đó|Hơn nữa|Ngoài ra|Mặt khác|Bởi vì|Vì thế|Vì vậy|Do đó)/i.test(t),"Có từ ngữ liên kết các lí lẽ"],[/(Chẳng hạn|Ví dụ|như|\d{3,4})/.test(t)&&KEY.test(t),"Có bằng chứng cụ thể (tên di tích, sự kiện, năm)"],[/(hãy|cần|nên|mỗi chúng ta|mỗi người)/i.test(t.split(/[.!?]/).slice(-3).join(" ")),"Kết đoạn có lời kêu gọi hành động"]];
     $("#nlc").innerHTML=C.map(c=>`<li class="${c[0]?"ok":""}">${ic(c[0]?"check":"x",16)}${c[1]}</li>`).join("");return C.filter(c=>c[0]).length};
    T.oninput=upd;upd();
    $("#nlok").onclick=()=>{const s=upd();if(words(T.value).length<20){FX.say("Viết thêm vài câu nữa nhé, em làm được!","think");return}
     if(s>=4)FX.good(`Đoạn văn đạt ${s}/5 tiêu chí, rất tốt!`);else FX.bad(`Mới đạt ${s}/5 tiêu chí, bổ sung các mục còn thiếu nhé!`);st.essay=T.value.slice(0,1200);save();$("#nlok").disabled=true;nextBtn(el,"Xem kết quả",()=>next(s,5))}}])},
 {id:"v6",g:"9",icon:"pin",title:"Hướng dẫn viên nhí: thuyết minh di tích",topic:"Ngữ văn 9 · Văn bản thông tin, nói và nghe",st:"baotang",
  goals:["Viết bài giới thiệu ngắn về một di tích: vị trí, lịch sử, giá trị, lời mời.","Luyện nói trước người nghe trong khoảng 1 phút, rõ ràng, tự tin."],
  run:seq([
   (el,next)=>mcq(el,[
    ["Bài thuyết minh giới thiệu di tích cần ưu tiên điều gì?",["Thông tin chính xác, khách quan, có nguồn","Kể chuyện tưởng tượng thật hấp dẫn","Bày tỏ cảm xúc là chính","Càng dài càng tốt"],0,"Văn bản thông tin, thuyết minh cần chính xác, rõ ràng, khách quan."],
    ["Thứ tự hợp lí khi giới thiệu một di tích cho du khách là:",["Chào – tên, vị trí – lịch sử – giá trị – lời mời, lưu ý","Lời mời – lịch sử – chào","Giá trị – chào – vị trí","Chỉ cần đọc tên di tích"],0,"Đi từ khái quát đến cụ thể, kết thúc bằng lời mời và lưu ý khi tham quan."],
    ["Khi nói trước du khách, điều nào nên làm?",["Nói rõ, nhìn người nghe, dùng cử chỉ phù hợp","Nhìn xuống đất và đọc thật nhanh","Nói nhỏ để không làm phiền ai","Dùng nhiều tiếng lóng cho vui"],0,"Giọng rõ, giao tiếp bằng mắt và cử chỉ giúp người nghe dễ theo dõi."]],next,"Kiến thức"),
   (el,next)=>{el.innerHTML=`<div class="qcard"><span class="sub">Thực hành</span><h3>Viết lời giới thiệu khoảng 1 phút</h3><label for="tmS">Chọn di tích</label><select id="tmS">${S.map(o=>`<option value="${o.id}">${esc(o.n)}</option>`).join("")}</select><div class="src" id="tmSrc"></div><textarea id="tm" rows="7" placeholder="Xin chào các bạn! Hôm nay mình xin giới thiệu…"></textarea><ul class="checks" id="tmc"></ul><div class="row"><button class="btn alt" id="tmSay">${ic("vol",18)} Nghe máy đọc</button><button class="btn alt" id="tmT">${ic("clock",18)} Tập nói 60 giây</button><button class="btn tea" id="tmOk">${ic("check",18)} Nộp bài</button></div></div>`;
    const T=$("#tm"),src=()=>{const o=S.find(x=>x.id===$("#tmS").value);$("#tmSrc").innerHTML=`${ic("bulb",16)} <span><b>Tư liệu:</b> ${esc(o.story)} <i>(${esc(o.p)})</i></span>`;return o};
    const upd=()=>{const o=src(),t=T.value,n=words(t).length,key=norm(o.n.split(" – ")[0]).slice(0,6);
     const C=[[norm(t).includes(key),"Nêu tên di tích"],[/(nằm ở|thuộc|tọa lạc|ở xã|ở phường|tại )/i.test(t),"Nêu vị trí"],[/(\d{3,4}|thế kỉ|thế kỷ|năm )/i.test(t),"Có mốc thời gian, sự kiện lịch sử"],[/(ý nghĩa|giá trị|là nơi|biểu tượng|niềm tự hào)/i.test(t),"Nêu giá trị, ý nghĩa"],[/(mời|hãy đến|ghé thăm|hãy ghé|lưu ý|nhớ giữ)/i.test(t),"Có lời mời hoặc lưu ý khi tham quan"]];
     $("#tmc").innerHTML=C.map(c=>`<li class="${c[0]?"ok":""}">${ic(c[0]?"check":"x",16)}${c[1]}</li>`).join("")+`<li class="${n>=80&&n<=200?"ok":""}">${ic("clock",16)}${n} chữ, nói khoảng ${Math.round(n/2.2)} giây (nên 40 – 90 giây)</li>`;return C.filter(c=>c[0]).length};
    $("#tmS").onchange=upd;T.oninput=upd;upd();$("#tmSay").onclick=()=>speak(T.value||"Bạn hãy viết lời giới thiệu trước nhé.");
    let tt=null;$("#tmT").onclick=()=>{if(tt){clearInterval(tt);tt=null;$("#tmT").innerHTML=`${ic("clock",18)} Tập nói 60 giây`;return}let s=60;FX.play("open");tt=setInterval(()=>{s--;const b=$("#tmT");if(!b){clearInterval(tt);return}b.innerHTML=`${ic("clock",18)} Còn ${s} giây (chạm để dừng)`;if(s<=5&&s>0)FX.play("tick");if(s<=0){clearInterval(tt);tt=null;b.innerHTML=`${ic("clock",18)} Tập nói 60 giây`;FX.say("Hết 1 phút! Em nói trôi chảy chứ?","happy")}},1000)};
    $("#tmOk").onclick=()=>{const s=upd();if(words(T.value).length<25){FX.say("Viết thêm vài câu để đủ khoảng 1 phút nhé!","think");return}if(tt)clearInterval(tt);
     if(s>=4)FX.good("Bài giới thiệu rất chuẩn, em sẵn sàng làm hướng dẫn viên!");else FX.bad(`Đạt ${s}/5 tiêu chí, bổ sung thêm nhé!`);$("#tmOk").disabled=true;nextBtn(el,"Xem kết quả",()=>next(s,5))}}])}
 ];
 function lbChips(a,b){const A=sylls(a),B=sylls(b);const row=(arr,law)=>`<div class="lbrow">${arr.map((w,i)=>{const p=i+1,t=tone(w),need=law[p];return `<span class="sy ${t} ${need?(need===t?"hit":"bad"):""} ${(p===6)?"rh":""}"><b>${esc(w)}</b><small>${p}${need?" · "+(need==="B"?"B":"T"):""}</small></span>`}).join("")}</div>`;
  return row(A,{2:"B",4:"T",6:"B"})+row(B,{2:"B",4:"T",6:"B",8:"B"})}

 /* ================= GÓC GDCD ================= */
 const CD=[
 {id:"g1",g:"7",icon:"shield",title:"Ứng xử văn minh tại di tích",topic:"GDCD 7 · Bảo tồn di sản văn hóa",st:"chuahang",
  goals:["Nêu được khái niệm và các loại di sản văn hóa (vật thể, phi vật thể).","Phân biệt hành vi bảo vệ và xâm hại di sản; thực hiện việc làm phù hợp lứa tuổi."],
  run:seq([
   (el,next)=>swipe(el,[
    ["Khắc tên mình lên vách đá trong chùa Hang để làm kỉ niệm.",false,"Khắc, vẽ lên di tích là làm hư hại di sản, vi phạm pháp luật về di sản văn hóa."],
    ["Mang rác về đúng nơi quy định sau khi dã ngoại ở hồ Núi Cốc.",true,"Giữ vệ sinh là cách đơn giản nhất để bảo vệ cảnh quan."],
    ["Trèo lên bệ thờ ở đền Đuổm để chụp ảnh cho đẹp.",false,"Không gian thờ tự cần được tôn trọng; trèo lên bệ thờ là thiếu văn hóa và có thể làm hỏng di tích."],
    ["Mặc trang phục lịch sự, nói khẽ khi vào đền Mục.",true,"Ứng xử lịch sự thể hiện sự tôn kính với di tích và người đến lễ."],
    ["Thấy người lấy trộm đồ ở di tích, báo ngay cho ban quản lí hoặc công an.",true,"Báo cho cơ quan có thẩm quyền là trách nhiệm của công dân khi thấy hành vi xâm hại di sản."],
    ["Mở tủ kính, cầm thử hiện vật trong bảo tàng cho biết.",false,"Hiện vật dễ hỏng; chỉ ngắm, chụp ảnh khi được phép, không chạm vào."],
    ["Quay video giới thiệu hát Then, đàn tính đăng lên lớp học trực tuyến.",true,"Giới thiệu di sản phi vật thể giúp nhiều người biết và yêu quý di sản."],
    ["Mua đồ lưu niệm là đồ cổ được đào trộm từ di tích.",false,"Mua bán hiện vật đào trộm là tiếp tay cho hành vi chiếm đoạt di sản."],
    ["Hỏi ý kiến trước khi quay phim nghi lễ của người dân trong lễ hội.",true,"Tôn trọng chủ thể văn hóa là điều cần thiết khi tìm hiểu di sản phi vật thể."]],next,"Nên hay không nên?"),
   (el,next)=>mcq(el,[
    ["Di sản văn hóa gồm những loại nào?",["Di sản văn hóa vật thể và di sản văn hóa phi vật thể","Chỉ gồm các ngôi chùa cổ","Chỉ gồm các bài hát dân ca","Chỉ gồm đồ vật trong bảo tàng"],0,"Di sản vật thể (di tích, hiện vật…) và phi vật thể (tiếng nói, lễ hội, nghề thủ công, nghệ thuật trình diễn…)."],
    ["Hành vi nào bị pháp luật nghiêm cấm?",["Chiếm đoạt, làm hư hại, mua bán trái phép di sản văn hóa","Tham quan di tích vào ngày lễ","Học hát Then","Chụp ảnh ở nơi được phép"],0,"Luật Di sản văn hóa nghiêm cấm chiếm đoạt, làm hư hại, mua bán trái phép di sản."],
    ["Học sinh THCS có thể làm gì để bảo tồn di sản?",["Tìm hiểu, giới thiệu di sản và nhắc nhở mọi người ứng xử văn minh","Chờ lớn lên mới làm","Để việc đó cho ban quản lí","Chỉ đọc sách, không cần làm gì"],0,"Những việc nhỏ như tìm hiểu, giới thiệu, giữ gìn vệ sinh, nhắc nhở bạn bè đều góp phần bảo tồn di sản."]],next,"Kiến thức")])},
 {id:"g2",g:"7 8",icon:"heart",title:"Tự hào truyền thống quê hương Thái Nguyên",topic:"GDCD 7 – 8 · Tự hào truyền thống quê hương, dân tộc",st:"atk",
  goals:["Nêu được một số truyền thống tốt đẹp của quê hương Thái Nguyên.","Thực hiện việc làm giữ gìn, phát huy truyền thống."],
  run:seq([
   (el,next)=>match(el,[["Yêu nước, cách mạng","ATK Định Hóa, trung tâm lãnh đạo kháng chiến","ATK là nơi Bác Hồ và Trung ương làm việc 1946 – 1954."],["Cần cù lao động","Nghề trồng và sao chè Tân Cương","Người làm chè cần mẫn tạo nên đặc sản nổi tiếng."],["Văn hóa dân gian","Hát Then, đàn tính của người Tày, Nùng","Thực hành Then được UNESCO ghi danh năm 2019."],["Uống nước nhớ nguồn","Lễ hội đền Đuổm tưởng nhớ Dương Tự Minh","Nhân dân thờ phụng người có công giữ đất."],["Đoàn kết các dân tộc","Kinh, Tày, Nùng, Dao, Sán Dìu… cùng chung sống","Nhiều dân tộc gắn bó, xây dựng quê hương."],["Hiếu học","Thái Nguyên là trung tâm đào tạo lớn của vùng núi phía Bắc","Nhiều trường đại học, cao đẳng tập trung tại Thái Nguyên."]],next,"Ghép truyền thống với ví dụ"),
   (el,next)=>mcq(el,[
    ["Biểu hiện nào thể hiện lòng tự hào về truyền thống quê hương?",["Tìm hiểu, giữ gìn và phát huy truyền thống tốt đẹp","Chê phong tục cũ là lạc hậu","Khoe trên mạng nhưng không tìm hiểu","Cho rằng truyền thống là việc của người lớn"],0,"Tự hào phải đi cùng hành động: tìm hiểu, giữ gìn, phát huy."],
    ["Việc làm nào phù hợp với học sinh để phát huy truyền thống quê hương?",["Giới thiệu chè Thái Nguyên, di tích quê mình với bạn bè, du khách","Từ chối tham gia hoạt động tại di tích","Chỉ thích văn hóa nước ngoài","Bỏ rác bừa bãi khi đi lễ hội"],0,"Dự án Mật thư Việt Bắc chính là một cách học sinh phát huy truyền thống quê hương."]],next,"Vận dụng")])},
 {id:"g3",g:"8 9",icon:"user",title:"Tôn trọng sự đa dạng và khoan dung",topic:"GDCD 8 – 9 · Tôn trọng sự đa dạng của các dân tộc; Khoan dung",st:"baotang",
  goals:["Thể hiện thái độ tôn trọng sự đa dạng văn hóa của các dân tộc.","Biết ứng xử khoan dung, lắng nghe, tha thứ trong tình huống hằng ngày."],
  run:seq([(el,next)=>mcq(el,[
    ["Bạn mới chuyển đến là người Dao, nói tiếng phổ thông chưa sõi và bị vài bạn trêu. Em nên…",["Nhắc các bạn tôn trọng và chủ động giúp bạn mới hòa nhập","Cười theo cho vui","Lờ đi vì không phải việc của mình","Bắt chước giọng bạn"],0,"Tôn trọng sự khác biệt về ngôn ngữ, văn hóa giúp mọi người cùng hòa nhập."],
    ["Dịp lễ, bạn người Tày mặc trang phục truyền thống đến lớp. Cách ứng xử phù hợp là…",["Khen và hỏi bạn ý nghĩa hoa văn trên áo","Nói trang phục đó lỗi thời","Chụp ảnh chế giễu đăng mạng","Không nói chuyện với bạn"],0,"Tò mò tích cực và lời khen giúp tìm hiểu, trân trọng văn hóa các dân tộc."],
    ["Du khách nước ngoài vô tình đi giày vào khu vực cần bỏ giày ở đền. Em nên…",["Nhẹ nhàng giải thích phong tục và chỉ chỗ để giày","Quát to cho họ sợ","Mặc kệ","Quay video đăng mạng phê phán"],0,"Khoan dung là thông cảm với người chưa biết, góp ý tế nhị."],
    ["Bạn trong nhóm vô tình làm hỏng mẫu hộp trà, đã thành thật xin lỗi. Em sẽ…",["Tha thứ và cùng bạn làm lại","Đòi bạn đền gấp đôi","Kể xấu bạn với cả lớp","Không cho bạn làm cùng nữa"],0,"Khoan dung là biết tha thứ khi người khác nhận ra lỗi và sửa chữa."],
    ["Vì sao cần tôn trọng sự đa dạng của các dân tộc?",["Mỗi dân tộc có bản sắc riêng, cùng làm nên nền văn hóa Việt Nam thống nhất trong đa dạng","Vì các dân tộc giống hệt nhau","Vì luật bắt buộc mặc trang phục dân tộc","Vì chỉ dân tộc đa số mới quan trọng"],0,"Việt Nam có 54 dân tộc; tôn trọng sự đa dạng là nền tảng của khối đoàn kết dân tộc."]],next,"Xử lí tình huống")])},
 {id:"g4",g:"6 7 8",icon:"scale",title:"Kế hoạch chi tiêu chuyến đi ATK",topic:"GDCD 6 – 8 · Tiết kiệm; Quản lí tiền; Lập kế hoạch chi tiêu",st:"atk",
  goals:["Phân biệt khoản cần thiết và khoản mong muốn.","Lập kế hoạch chi tiêu hợp lí, có để dành tiết kiệm."],
  run:seq([(el,next)=>{const B=250000,IT=[["Vé xe buýt khứ hồi",40000,1],["Cơm trưa",35000,1],["Nước uống",15000,1],["Áo mưa mỏng",20000,1],["Trà sữa",35000,0],["Móc khóa lưu niệm",30000,0],["Hộp Trà Mật thư làm quà cho bà",55000,0],["Bánh kẹo ăn vặt",30000,0],["Mũ lưỡi trai mới",60000,0]];let on={};
    const draw=()=>{const spent=IT.reduce((a,x,k)=>a+(on[k]?x[1]:0),0),save1=B-spent,needAll=IT.every((x,k)=>!x[2]||on[k]),need=IT.reduce((a,x,k)=>a+(on[k]&&x[2]?x[1]:0),0),want=spent-need;
     el.innerHTML=`<div class="qcard"><span class="sub">Ngân sách của em: ${vnd(B)}</span><h3>Chọn các khoản chi cho chuyến tham quan ATK Định Hóa</h3><p class="note">Gợi ý: chọn đủ khoản <b>cần thiết</b>, không vượt ngân sách, để dành ít nhất 10% tiết kiệm.</p><div class="budget">${IT.map((x,k)=>`<button class="bitem ${on[k]?"on":""}" data-k="${k}"><span>${ic(on[k]?"check":"plus",16)} ${x[0]}</span><b>${vnd(x[1])}</b></button>`).join("")}</div>
      <div class="bbar"><i class="n" style="width:${Math.min(100,need/B*100)}%"></i><i class="w" style="width:${Math.min(100,want/B*100)}%"></i><i class="s" style="width:${Math.max(0,save1/B*100)}%"></i></div><div class="bleg"><span class="n">Cần thiết ${vnd(need)}</span><span class="w">Mong muốn ${vnd(want)}</span><span class="s">${save1>=0?"Tiết kiệm "+vnd(save1):"Vượt "+vnd(-save1)}</span></div>
      <ul class="checks">${[[needAll,"Đủ các khoản cần thiết"],[save1>=0,"Không vượt ngân sách"],[save1>=B*.1,"Để dành tiết kiệm ít nhất 10% ("+vnd(B*.1)+")"]].map(c=>`<li class="${c[0]?"ok":""}">${ic(c[0]?"check":"x",16)}${c[1]}</li>`).join("")}</ul><div class="row"><button class="btn tea" id="bok">${ic("check",18)} Chốt kế hoạch</button></div></div>`;
     el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;on[k]=!on[k];FX.play(on[k]?"coin":"click");draw()});
     $("#bok").onclick=()=>{const s=[needAll,save1>=0,save1>=B*.1].filter(Boolean).length;if(s===3)FX.good("Kế hoạch chi tiêu rất hợp lí, em đã biết tiết kiệm!");else FX.bad(!needAll?"Còn thiếu khoản cần thiết, như vé xe hay cơm trưa!":save1<0?"Vượt ngân sách mất rồi, bớt khoản mong muốn nhé!":"Thử để dành thêm một chút tiết kiệm nhé!");
      if(s<3)return;$("#bok").disabled=true;nextBtn(el,"Tiếp tục",()=>next(3,3))}};draw()},
   (el,next)=>mcq(el,[
    ["Khoản nào là “mong muốn” chứ không phải “cần thiết” trong chuyến đi?",["Trà sữa","Vé xe","Cơm trưa","Nước uống"],0,"Khoản mong muốn có thể bớt khi thiếu tiền; khoản cần thiết thì phải ưu tiên."],
    ["Lập kế hoạch chi tiêu giúp em điều gì?",["Chủ động, không thiếu hụt và tạo thói quen tiết kiệm","Tiêu hết tiền nhanh hơn","Không cần quan tâm giá cả","Vay tiền bạn dễ hơn"],0,"Kế hoạch chi tiêu giúp cân đối thu – chi và hình thành thói quen tiết kiệm."]],next,"Kiến thức")])},
 {id:"g5",g:"9",icon:"bag",title:"Gian hàng khởi nghiệp Trà Mật thư",topic:"GDCD 9 · Quyền tự do kinh doanh, nghĩa vụ nộp thuế; Tiêu dùng thông minh",st:"doiche",
  goals:["Hiểu quyền tự do kinh doanh và nghĩa vụ nộp thuế của công dân.","Tính được doanh thu, chi phí, lợi nhuận; biết tiêu dùng thông minh khi mua sản phẩm."],
  run:seq([(el,next)=>{let q=60,pr=95000;const VC=35000+8000+2000,FC=600000;
    el.innerHTML=`<div class="qcard"><span class="sub">Mô phỏng kinh doanh</span><h3>Nhóm em bán hộp Trà Mật thư 100 g trong hội chợ trường</h3><div class="biz"><div><label for="bp">Giá bán mỗi hộp: <b id="bpv"></b></label><input type="range" id="bp" min="40000" max="150000" step="5000" value="${pr}"><label for="bq">Số hộp bán được: <b id="bqv"></b></label><input type="range" id="bq" min="0" max="150" step="5" value="${q}"></div><table class="spec" id="bzt"></table></div>
     <p class="note">Số liệu giả định để học tập. Khi kinh doanh thật, nhóm cần người đủ điều kiện đăng kí kinh doanh và thực hiện nghĩa vụ thuế theo quy định hiện hành.</p><div class="row"><button class="btn tea" id="bzok">${ic("check",18)} Chốt phương án</button></div></div>`;
    let pf=0;const upd=()=>{const rev=q*pr,cost=FC+q*VC,be=Math.ceil(FC/Math.max(1,pr-VC));pf=rev-cost;$("#bpv").textContent=vnd(pr);$("#bqv").textContent=q;
     $("#bzt").innerHTML=`<tr><th>Chi phí mỗi hộp</th><td>${vnd(VC)} <small class="note">(chè 35.000, hộp in 8.000, mật thư, QR 2.000)</small></td></tr><tr><th>Chi phí cố định</th><td>${vnd(FC)} <small class="note">(thiết kế, in mẫu, trang trí gian hàng)</small></td></tr><tr><th>Doanh thu</th><td><b>${vnd(rev)}</b></td></tr><tr><th>Tổng chi phí</th><td>${vnd(cost)}</td></tr><tr><th>Lợi nhuận</th><td><b class="${pf>=0?"pos":"neg"}">${pf>=0?"":"−"}${vnd(Math.abs(pf))}</b></td></tr><tr><th>Điểm hòa vốn</th><td>${pr>VC?be+" hộp":"không hòa vốn được vì giá bán thấp hơn chi phí mỗi hộp"}</td></tr>`};
    $("#bp").oninput=e=>{pr=+e.target.value;upd()};$("#bq").oninput=e=>{q=+e.target.value;upd()};upd();
    $("#bzok").onclick=()=>{if(pf>0&&pr<=130000){FX.good("Có lãi với giá bán hợp lí, phương án khả thi!");$("#bzok").disabled=true;nextBtn(el,"Tiếp tục",()=>next(2,2))}else FX.bad(pf<=0?"Đang lỗ! Thử tăng số hộp bán hoặc điều chỉnh giá.":"Giá cao quá, khách khó mua. Thử giá hợp lí hơn nhé!")}},
   (el,next)=>mcq(el,[
    ["Quyền tự do kinh doanh là gì?",["Công dân được kinh doanh những ngành nghề pháp luật không cấm, theo quy định của pháp luật","Muốn bán gì cũng được, không cần tuân theo luật","Chỉ doanh nghiệp nhà nước mới được kinh doanh","Học sinh được tự đăng kí doanh nghiệp không cần người lớn"],0,"Tự do kinh doanh luôn đi cùng việc tuân thủ pháp luật: ngành nghề, đăng kí, thuế…"],
    ["Thuế do công dân nộp được dùng để làm gì?",["Xây trường học, đường sá, bệnh viện, bảo vệ đất nước…","Chia cho người nộp thuế","Chỉ để trả lương cho người thu thuế","Không dùng vào việc gì"],0,"Thuế là nguồn thu chính của ngân sách nhà nước, phục vụ lợi ích chung."],
    ["Khi mua một hộp chè, dấu hiệu nào cho thấy em tiêu dùng thông minh?",["Xem nhãn: cơ sở sản xuất, ngày đóng gói, hạn dùng, giá phù hợp","Chọn hộp to nhất","Mua vì quảng cáo nói “rẻ nhất”","Không cần xem nhãn"],0,"Tiêu dùng thông minh: tìm hiểu thông tin sản phẩm, so sánh giá, ưu tiên nguồn gốc rõ ràng."],
    ["Vì sao hộp Trà Mật thư ghi rõ nguồn gốc vùng chè?",["Để người mua yên tâm và thể hiện trách nhiệm của người bán","Để hộp nặng hơn","Vì cho đẹp, không có ý nghĩa","Để tăng giá gấp đôi"],0,"Minh bạch thông tin là trách nhiệm của người kinh doanh và là quyền của người tiêu dùng."]],next,"Kiến thức")])},
 {id:"g6",g:"9",icon:"trophy",title:"Cam kết Công dân Việt Bắc",topic:"GDCD 9 · Tích cực tham gia hoạt động cộng đồng",st:"khuonmanh",
  goals:["Nhận biết các hoạt động cộng đồng phù hợp với học sinh.","Lập cam kết hành động cụ thể vì di sản quê hương."],
  run:seq([(el,next)=>{const A=["Giới thiệu một di tích quê hương cho 3 người bạn","Nhặt rác tại di tích, công viên mỗi tháng một lần","Học một làn điệu dân ca hoặc hát Then","Hướng dẫn du khách quét mã mật thư tại di tích","Viết bài, làm video về di sản đăng trên trang của lớp","Dùng hộp trà làm hộp bút, hạn chế rác thải nhựa","Tham gia lễ hội truyền thống với thái độ văn minh"];let on={};
    const draw=()=>{const n=Object.values(on).filter(Boolean).length,u=Store.user();
     el.innerHTML=`<div class="qcard"><span class="sub">Chọn ít nhất 3 việc em cam kết làm trong năm học</span><div class="budget">${A.map((a,k)=>`<button class="bitem ${on[k]?"on":""}" data-k="${k}"><span>${ic(on[k]?"check":"plus",16)} ${a}</span></button>`).join("")}</div><label for="pgN">Kí tên</label><input id="pgN" value="${esc(u?u.name:"")}" placeholder="Họ và tên"><div class="row" style="margin-top:12px"><button class="btn tea" id="pgok" ${n<3?"disabled":""}>${ic("check",18)} Kí cam kết (${n}/3)</button></div></div>`;
     el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{on[+b.dataset.k]=!on[+b.dataset.k];FX.play("click");const nm=$("#pgN").value;draw();$("#pgN").value=nm});
     $("#pgok").onclick=()=>{const nm=$("#pgN").value.trim();if(!nm){FX.say("Em kí tên vào cam kết nhé!","think");return}st.pledge={name:nm,items:A.filter((a,k)=>on[k]),t:Date.now()};save();FX.play("stamp");FX.confetti(80);
      el.innerHTML=`<div class="pledge pop"><span class="kick dark">Giấy cam kết</span><h2>Công dân Việt Bắc</h2><p>Em <b>${esc(nm)}</b> cam kết:</p><ul>${st.pledge.items.map(i=>`<li>${ic("check",16)} ${esc(i)}</li>`).join("")}</ul><p class="note">Kí ngày ${new Date().toLocaleDateString("vi-VN")}. Cam kết được lưu trong Hộ chiếu Việt Bắc.</p><div class="pseal">${ic("star",28)}</div></div>`;nextBtn(el,"Hoàn thành",()=>next(3,3))}};draw()}])}
 ];

 /* ---- Giao diện phòng học ---- */
 const ALL=[...VAN,...CD];
 const KIND={v1:"lib",v2:"skill",v3:"skill",v4:"lib",v5:"skill",v6:"skill",g1:"case",g2:"case",g3:"case",g4:"econ",g5:"econ",g6:"case"};
 ALL.forEach(a=>{if(!a.kind)a.kind=KIND[a.id]||"skill"});
 // Các tệp khác (story.js, deep.js) đăng kí thêm hoạt động vào phòng: Rooms.add("van",[...])
 const add=(r,acts,front)=>{const L=r==="van"?VAN:CD;(front?acts.slice().reverse():acts).forEach(a=>{if(ALL.some(x=>x.id===a.id))return;if(front)L.unshift(a);else L.push(a);ALL.push(a)})};
 const SHELF={van:[["story","Truyện tương tác lịch sử","Em hóa thân thành người liên lạc nhỏ ở ATK. Mỗi lựa chọn mở ra một kết cục và một bài học.","flame"],["lib","Thư viện đọc sâu","Chạm vào từng câu thơ, câu chuyện để khám phá từ ngữ, nghệ thuật, cảm nhận; trả lời câu hỏi ba mức độ.","book"],["skill","Xưởng kĩ năng","Làm thơ lục bát, viết đoạn nghị luận, thuyết minh như hướng dẫn viên nhí.","type"]],
  cd:[["court","Phiên tòa công dân","Em làm thẩm phán nhí: xem hồ sơ, xác định loại vi phạm và trách nhiệm pháp lí.","scale"],["forum","Diễn đàn tranh biện","Phân biệt lập luận vững và lập luận cảm tính, rồi bỏ phiếu và nêu lí do của mình.","list"],["case","Tình huống ứng xử","Ứng xử văn minh ở di tích, tự hào truyền thống, khoan dung với khác biệt.","shield"],["econ","Kinh tế và khởi nghiệp","Lập kế hoạch chi tiêu, thử điều hành gian hàng Trà Mật thư.","bag"]]};
 const byId=id=>ALL.find(a=>a.id===id);
 const ROOM={van:{list:VAN,view:"ngu-van",el:"#vanIn",name:"Góc Ngữ văn",color:"#7c3aed",lead:"Đọc hiểu truyền thuyết, thơ, tục ngữ; luyện viết nghị luận và thuyết minh về chính di sản Thái Nguyên.",icon:"book"},
  cd:{list:CD,view:"gdcd",el:"#cdIn",name:"Góc Giáo dục công dân",color:"#0f766e",lead:"Xử lí tình huống ứng xử tại di tích, tự hào truyền thống, lập kế hoạch chi tiêu và thử làm kinh doanh như một công dân có trách nhiệm.",icon:"shield"}};
 const roomOf=a=>VAN.includes(a)?"van":"cd";
 let grade="all";
 const starRow=n=>`<span class="stars">${[0,1,2].map(i=>`<i class="${i<n?"on":""}">${ic("star",16)}</i>`).join("")}</span>`;
 const cardA=(a,r,R)=>{const s=S.find(x=>x.id===a.st);return `<a class="act rv" href="#${r==="van"?"van":"cd"}-${a.id}" style="--c:${R.color}"><span class="ai">${ic(a.icon,26)}</span><span class="tag">${esc(a.topic)}</span><h3>${esc(a.title)}</h3><p>${esc(a.goals[0])}</p><div class="row" style="margin-top:auto"><span class="m">${ic("pin",14)} ${esc(s?s.n.split(" – ")[0]:"Việt Bắc")}</span>${starRow(st.badges[a.id]||0)}</div></a>`};
 const list=r=>{const R=ROOM[r],done=R.list.filter(a=>st.badges[a.id]).length,F=window.Story&&Story.feature?Story.feature(r):"";
  const vis=R.list.filter(a=>grade==="all"||a.g.split(" ").includes(grade));
  $(R.el).innerHTML=`<div class="rhero" style="--c:${R.color}"><div><span class="kick">${ic(R.icon,16)} Phòng học liên môn</span><h1>${R.name}</h1><p>${R.lead}</p><div class="rprog"><b>${done}/${R.list.length}</b> hoạt động đã làm<i><em style="width:${done/R.list.length*100}%"></em></i></div></div><div class="rart">${ic(R.icon,96)}</div></div>
   ${F}
   <div class="chips" style="margin:18px 0">${[["all","Tất cả lớp"],["6","Lớp 6"],["7","Lớp 7"],["8","Lớp 8"],["9","Lớp 9"]].map(g=>`<button class="chip ${grade===g[0]?"on":""}" data-g="${g[0]}">${g[1]}</button>`).join("")}</div>
   ${SHELF[r].map(sh=>{const xs=vis.filter(a=>a.kind===sh[0]);if(!xs.length)return "";return `<section class="shelf"><div class="shh"><span class="shi" style="background:${R.color}">${ic(sh[3],22)}</span><div><h2>${sh[1]}</h2><p>${sh[2]}</p></div><b class="shn">${xs.filter(a=>st.badges[a.id]).length}/${xs.length}</b></div><div class="acts">${xs.map(a=>cardA(a,r,R)).join("")}</div></section>`}).join("")}
   <div id="hubX"></div>
   <p class="note" style="margin-top:16px">Hoạt động bám theo yêu cầu cần đạt của Chương trình GDPT 2018 môn Ngữ văn và Giáo dục công dân cấp THCS; tên chủ đề lấy theo sách giáo khoa hiện hành. Thầy cô đối chiếu với bộ sách trường đang dùng. Truyện tương tác là truyện hư cấu dựa trên bối cảnh lịch sử có thật.</p>`;
  document.querySelectorAll(R.el+" [data-g]").forEach(b=>b.onclick=()=>{grade=b.dataset.g;FX.play("click");list(r)});
  if(window.Social&&Social.hub)Social.hub(r,$("#hubX"));App.reveal()};
 let tok=0;
 const open=(r,id)=>{const R=ROOM[r],a=byId(id);if(!a)return list(r);const my=++tok,i=R.list.indexOf(a),nx=R.list[(i+1)%R.list.length],s=S.find(x=>x.id===a.st);
  $(R.el).innerHTML=`<a class="backl" href="#${R.view}">${ic("back",18)} Về ${R.name}</a><div class="ahead2" style="--c:${R.color}"><span class="aico">${ic(a.icon,34)}</span><div><span class="tag">${esc(a.topic)}</span><h1>${esc(a.title)}</h1>${s?`<a class="m" href="#tram-${s.id}">${ic("pin",14)} Gắn với trạm: ${esc(s.n)}</a>`:""}</div></div>
   ${(()=>{const G=`<div class="goal"><b>${ic("check",18)} Yêu cầu cần đạt</b><ul>${a.goals.map(g=>`<li>${esc(g)}</li>`).join("")}</ul>${st.badges[a.id]?`<p>Kết quả tốt nhất: ${starRow(st.badges[a.id])}</p>`:""}</div>`;return a.kind==="story"?`<div class="tgrid wide"><div class="gstage" id="rst"></div>${G}</div>`:`<div class="tgrid">${G}<div class="gstage" id="rst"></div></div>`})()}`;
  const el=$("#rst");
  const intro=()=>{el.innerHTML=`<div class="gintro pop"><div class="gico" style="background:${R.color}">${ic(a.icon,46)}</div><h2>${esc(a.title)}</h2><p>${esc(a.goals.join(" "))}</p><button class="btn big" id="rgo">${ic("play",20)} ${st.badges[a.id]?"Làm lại":"Bắt đầu"}</button></div>`;
   $("#rgo").onclick=()=>{FX.play("open");a.run(el,(sc,max)=>{if(my!==tok)return;finish(a,sc,max,el,r,nx)});const t=$("#rst").getBoundingClientRect();if(t.top<0||t.top>innerHeight*.5)$("#rst").scrollIntoView({behavior:"smooth",block:"start"})}};intro()};
 const finish=(a,sc,max,el,r,nx)=>{const ratio=max?sc/max:0,stars=ratio>=.9?3:ratio>=.6?2:ratio>=.3?1:0,first=!st.badges[a.id]&&stars>=2,xp=sc*3+stars*5+(first?15:0);
  st.badges[a.id]=Math.max(st.badges[a.id]||0,stars);st.xp=(st.xp||0)+xp;st.hist.unshift({t:Date.now(),k:"room",d:`${a.title}: ${sc}/${max}, ${stars} sao`});st.hist=st.hist.slice(0,30);save();if(window.App&&App.header)App.header();
  Store.progress({station:a.id,stationName:a.title,game:a.topic,score:sc,max,stars,stamped:false});
  const msg=stars===3?"Xuất sắc! Em đã nắm chắc bài học.":stars===2?"Làm tốt lắm! Em đã đạt yêu cầu.":stars===1?"Cố thêm chút nữa nhé, làm lại sẽ tốt hơn!":"Không sao, đọc lại phần giải thích rồi thử lại nhé!";
  el.innerHTML=`<div class="gres pop"><h2>${stars>=2?"Hoàn thành!":"Kết thúc hoạt động"}</h2><span class="stars big">${[0,1,2].map(i=>`<i class="${i<stars?"on":""}">${ic("star",44)}</i>`).join("")}</span><p class="rmsg">${msg}</p><div class="rstat"><div><b>${sc}/${max}</b><span>điểm</span></div><div><b class="xpn">+${xp}</b><span>XP</span></div><div><b>${ALL.filter(x=>st.badges[x.id]>=2).length}/${ALL.length}</b><span>huy hiệu</span></div></div>${first?`<div class="bigstamp" style="border-color:${ROOM[r].color};color:${ROOM[r].color}"><span>${r==="van"?"NGỮ VĂN":"GDCD"}</span><small>${esc(a.title)}</small></div>`:""}
   <div class="row" style="justify-content:center"><button class="btn alt" id="ragain">${ic("rotate",18)} Làm lại</button><a class="btn tea" href="#${r==="van"?"van":"cd"}-${nx.id}">Hoạt động tiếp ${ic("arrow",18)}</a></div></div>`;
  $("#ragain").onclick=()=>open(r,a.id);if(stars>=2){FX.play("win");FX.confetti()}else FX.play("lose");setTimeout(()=>FX.say(msg,stars>=2?"happy":"think"),400)};
 const show=(r,id)=>{tok++;Object.keys(ROOM).forEach(k=>{if(k!==r)$(ROOM[k].el).innerHTML=""});if("speechSynthesis" in window)speechSynthesis.cancel();id?open(r,id):list(r)};
 const leave=()=>{tok++;Object.values(ROOM).forEach(R=>$(R.el).innerHTML="");if("speechSynthesis" in window)speechSynthesis.cancel()};
 return{show,leave,byId,VAN,CD,ALL,ROOM,roomOf,add,K:{shuf,mcq,sortB,match,swipe,order,seq,card,nextBtn,words,speak,say,starRow}};
})();
