/* KHO KÍ ỨC VIỆT BẮC – những câu chuyện thời kháng chiến trên đất Thái Nguyên và chiến khu Việt Bắc
   - Mốc lịch sử đối chiếu với báo chí chính thống (VOV, Đại Đoàn Kết, Tiền Phong, SGK).
   - Video là video công khai trên YouTube (đài truyền hình, kênh giáo dục), mở ở thẻ mới.
     Giáo viên nên xem trước khi cho học sinh xem. Nếu một video bị gỡ, nút "Tìm thêm video" vẫn dùng được.
   - Tiến độ "đã khám phá" chỉ lưu trên máy (localStorage), không gửi đi đâu. */
const Memory=(()=>{
 const KEY="mtvb_kiuc";
 const yt=id=>"https://www.youtube.com/watch?v="+id;
 const ys=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
 const CAT={bac:"Bác Hồ ở Việt Bắc",hung:"Người anh hùng",tho:"Thơ ca kháng chiến",tri:"Uống nước nhớ nguồn"};
 const M=[
  {id:"khuonmanh",y:"15/9/1941",cat:"hung",t:"“Hùm xám” Khuôn Mánh",place:"Rừng Khuôn Mánh – xã Tràng Xá",img:"img/khuonmanh.jpg",st:"khuonmanh",
   s:"Giữa núi rừng Khuôn Mánh, ngày 15/9/1941, Trung đội Cứu quốc quân II được thành lập. Chỉ với vũ khí thô sơ, các chiến sĩ bám dân, bám rừng, vừa chiến đấu vừa tuyên truyền, bảo vệ căn cứ Bắc Sơn – Võ Nhai. Những trận đánh táo bạo khiến kẻ thù khiếp sợ, gọi các anh là “Hùm xám”.",
   y2:"Trung đội Cứu quốc quân II là một trong những tổ chức vũ trang tiền thân của Quân đội nhân dân Việt Nam. Sức mạnh không nằm ở súng đạn, mà ở lòng dân và ý chí của những người con quê hương.",
   q:"Vì sao một trung đội nhỏ, vũ khí thô sơ vẫn đứng vững giữa vòng vây kẻ thù?",
   act:"Hỏi ông bà, cha mẹ về một người lính trong gia đình hoặc thôn xóm em, ghi lại 3 điều em học được.",
   v:[["LUd4pmkQt6M","Những con hùm xám Võ Nhai (VTC)"],["86L71dK7_jo","Tu bổ, tôn tạo Di tích thành lập Đội Cứu quốc quân II"]],sq:"Trung đội Cứu quốc quân II Khuôn Mánh"},
  {id:"kimdong",y:"15/2/1943",cat:"hung",t:"Kim Đồng – người đội trưởng nhỏ tuổi",place:"Nà Mạ, Hà Quảng – Cao Bằng (chiến khu Việt Bắc)",
   s:"Nông Văn Dền (bí danh Kim Đồng), người dân tộc Nùng, là đội trưởng đầu tiên của Đội Nhi đồng cứu quốc ở làng Nà Mạ. Anh làm liên lạc, canh gác, đưa thư cho cán bộ cách mạng. Ngày 15/2/1943, khi đang làm nhiệm vụ, anh bị địch bắn và hi sinh khi mới khoảng 14 tuổi.",
   y2:"Tuổi nhỏ vẫn làm được việc lớn. Tên anh Kim Đồng được đặt cho Đội Thiếu niên Tiền phong Hồ Chí Minh đầu tiên và cho nhiều trường học, con đường trên khắp cả nước.",
   q:"Ở tuổi của em bây giờ, anh Kim Đồng đã làm gì cho đất nước? Em có thể làm gì cho quê hương hôm nay?",
   act:"Viết một lời hứa của em với Đội (một việc tốt em sẽ làm trong tuần này).",
   v:[["dp7mCYzpk_E","Kim Đồng – người thiếu niên dũng cảm (kể chuyện)"],["uwWNOE59p8c","Viếng mộ anh Kim Đồng ở Cao Bằng"]],sq:"anh hùng Kim Đồng Nà Mạ Cao Bằng"},
  {id:"canhkhuya",y:"1947",cat:"tho",t:"“Cảnh khuya” – người chưa ngủ",place:"Chiến khu Việt Bắc",img:"img/atk.jpg",st:"atk",
   po:["Tiếng suối trong như tiếng hát xa,","Trăng lồng cổ thụ bóng lồng hoa.","Cảnh khuya như vẽ người chưa ngủ,","Chưa ngủ vì lo nỗi nước nhà."],pa:"Hồ Chí Minh",
   s:"Những năm đầu kháng chiến chống thực dân Pháp, giữa núi rừng Việt Bắc, Bác Hồ viết bài thơ “Cảnh khuya”. Đêm rừng đẹp như tranh, nhưng người không ngủ, vì còn lo cho vận mệnh đất nước.",
   y2:"Bài thơ cho thấy sự hòa quyện giữa tâm hồn nghệ sĩ yêu thiên nhiên và tấm lòng người chiến sĩ luôn lo cho dân, cho nước.",
   q:"Câu thơ nào cho em thấy Bác vừa là nhà thơ, vừa là người chiến sĩ?",
   act:"Đọc thuộc bài thơ và vẽ một bức tranh “cảnh khuya” ở quê em.",
   v:[["WP8mTUgDn6c","Vẻ đẹp của bài thơ Cảnh khuya – Ngữ văn 8 (OLM)"]],sq:"Cảnh khuya Hồ Chí Minh ngâm thơ"},
  {id:"thuongbinh",y:"27/7/1947",cat:"tri",t:"Gốc đa Bàn Cờ và Ngày Thương binh đầu tiên",place:"Khu di tích 27/7 – xã Đại Phúc, tỉnh Thái Nguyên",
   s:"Chiều 27/7/1947, dưới gốc cây đa xóm Bàn Cờ (Đại Từ cũ, nay thuộc xã Đại Phúc), một cuộc mít tinh được tổ chức để kỉ niệm Ngày Thương binh lần thứ nhất. Tại đây, bức thư của Chủ tịch Hồ Chí Minh gửi Ban Thường trực Ban tổ chức được công bố, kêu gọi cả nước giúp đỡ thương binh. Năm 1955, ngày này được đổi thành Ngày Thương binh – Liệt sĩ.",
   y2:"Từ một gốc đa nhỏ ở Thái Nguyên, truyền thống “Uống nước nhớ nguồn” lan ra cả nước. Năm 2007, chân hương các anh hùng liệt sĩ từ nhiều nghĩa trang trên toàn quốc được rước về Khu di tích 27/7.",
   q:"Vì sao chúng ta phải biết ơn các thương binh, liệt sĩ khi đất nước đã hòa bình?",
   act:"Cùng lớp viết thư, làm thiệp hoặc thăm hỏi một gia đình thương binh, liệt sĩ ở địa phương.",
   v:[["lnJJK7zHRxA","Di tích 27/7 – Nơi cội nguồn tri ân (VNews)"],["C67ovfJnhZk","Khu di tích lịch sử 27-7 Đại Từ – Thái Nguyên"]],sq:"Khu di tích 27/7 Bàn Cờ Thái Nguyên"},
  {id:"ramthanggieng",y:"1948",cat:"tho",t:"“Rằm tháng giêng” – trăng trên dòng sông kháng chiến",place:"Chiến khu Việt Bắc",img:"img/nuicoc.jpg",
   po:["Rằm xuân lồng lộng trăng soi,","Sông xuân nước lẫn màu trời thêm xuân;","Giữa dòng bàn bạc việc quân,","Khuya về bát ngát trăng ngân đầy thuyền."],pa:"Hồ Chí Minh (Xuân Thủy dịch)",
   s:"Đầu năm 1948, giữa những ngày kháng chiến gian khổ, Bác cùng các đồng chí bàn việc quân trên một chiếc thuyền nhỏ ở chiến khu Việt Bắc. Đêm rằm tháng giêng, trăng sáng ngập dòng sông, Bác viết bài thơ chữ Hán “Nguyên tiêu”.",
   y2:"Giữa chiến tranh, Bác vẫn ung dung, lạc quan, tin vào ngày thắng lợi. Trăng không chỉ là cảnh đẹp mà còn là người bạn, là niềm tin của người chiến sĩ.",
   q:"Hình ảnh “trăng ngân đầy thuyền” gợi cho em cảm xúc gì về con người Bác?",
   act:"Tìm thêm một bài thơ về trăng của Bác và so sánh với bài này.",
   v:[],sq:"Rằm tháng giêng Nguyên tiêu Hồ Chí Minh"},
  {id:"choddon",y:"1946 – 1954",cat:"bac",t:"ATK Chợ Đồn – nơi chở che Trung ương",place:"ATK Chợ Đồn – tỉnh Thái Nguyên (trước đây thuộc Bắc Kạn)",
   s:"Cùng với ATK Định Hóa, ATK Chợ Đồn là một phần của “thủ đô kháng chiến”. Núi rừng hiểm trở và tấm lòng đồng bào các dân tộc đã che chở Bác Hồ và nhiều cơ quan Trung ương. Từ năm 2025, khi Bắc Kạn và Thái Nguyên hợp nhất, ATK Chợ Đồn trở thành di tích của tỉnh Thái Nguyên.",
   y2:"Không có lòng dân thì không có chiến khu. Những bản làng nghèo đã nuôi giấu cán bộ, giữ bí mật tuyệt đối, góp phần làm nên thắng lợi.",
   q:"Theo em, vì sao các cơ quan Trung ương chọn núi rừng Việt Bắc làm nơi đứng chân?",
   act:"Tìm trên bản đồ tỉnh Thái Nguyên mới vị trí ATK Định Hóa và ATK Chợ Đồn.",
   v:[["qaVkTTWPt_Y","ATK Chợ Đồn – Địa chỉ đỏ giáo dục truyền thống"],["Gw3VMoWdIKc","ATK Chợ Đồn – Khúc hùng ca trên chiến khu Việt Bắc"]],sq:"ATK Chợ Đồn"},
  {id:"natu",y:"28/3/1951",cat:"bac",t:"“Không có việc gì khó” – bài thơ tặng thanh niên xung phong",place:"Cầu Nà Cù, Nà Tu – xã Cẩm Giàng, tỉnh Thái Nguyên",
   po:["Không có việc gì khó","Chỉ sợ lòng không bền","Đào núi và lấp biển","Quyết chí ắt làm nên."],pa:"Hồ Chí Minh",
   s:"Đầu năm 1951, trên đường đi kiểm tra công tác cầu đường ở chiến khu Việt Bắc, Bác Hồ ghé thăm Liên phân đội Thanh niên xung phong 312 đang làm nhiệm vụ ở cầu Nà Cù (Nà Tu). Bác hỏi chuyện, động viên các đội viên và tặng bốn câu thơ trên.",
   y2:"Bốn câu thơ ngắn trở thành phương châm sống của bao thế hệ thanh niên: việc khó đến đâu cũng làm được nếu có ý chí bền bỉ. Đó cũng là tinh thần của người khởi nghiệp.",
   q:"Em đã từng làm được một việc khó nhờ kiên trì chưa? Hãy kể lại.",
   act:"Chép bốn câu thơ vào góc học tập và đặt cho mình một mục tiêu nhỏ trong tháng này.",
   v:[["4gx-bU_dkRU","Thăm Di tích Nà Tu"]],sq:"Bác Hồ tặng thơ thanh niên xung phong Nà Tu"},
  {id:"tinkeo",y:"6/12/1953",cat:"bac",t:"Lán Tỉn Keo và quyết định lịch sử",place:"Lán Tỉn Keo – xã Phú Đình, ATK Định Hóa",img:"img/atk.jpg",st:"atk",
   s:"Trong căn lán nhỏ bằng tre nứa trên đồi Tỉn Keo, ngày 6/12/1953, Bộ Chính trị họp dưới sự chủ trì của Chủ tịch Hồ Chí Minh và quyết định mở chiến dịch Điện Biên Phủ. Gần năm tháng sau, ngày 7/5/1954, chiến dịch toàn thắng, “lừng lẫy năm châu, chấn động địa cầu”.",
   y2:"Một quyết định ra đời ở núi rừng Thái Nguyên đã làm thay đổi vận mệnh dân tộc. ATK Định Hóa xứng đáng là “Thủ đô gió ngàn”.",
   q:"Vì sao nói Điện Biên Phủ là chiến thắng của cả dân tộc, không chỉ của bộ đội?",
   act:"Lập dòng thời gian từ 6/12/1953 đến 7/5/1954 với 3 mốc quan trọng.",
   v:[["jyA4mQ_S_lA","Bộ Chính trị quyết định mở Chiến dịch Điện Biên Phủ"],["_2PgCxAvFC0","Phóng sự: ATK in dấu chân Bác Hồ"]],sq:"lán Tỉn Keo quyết định chiến dịch Điện Biên Phủ"},
  {id:"vietbac",y:"10/1954",cat:"tho",t:"“Việt Bắc” – lời chia tay của người ở, người về",place:"Chiến khu Việt Bắc",img:"img/doiche.jpg",
   po:["Mình về mình có nhớ ta","Mười lăm năm ấy thiết tha mặn nồng."],pa:"Tố Hữu, “Việt Bắc” (trích)",
   s:"Tháng 10/1954, khi các cơ quan Trung ương rời chiến khu Việt Bắc về Hà Nội, nhà thơ Tố Hữu viết bài thơ “Việt Bắc”. Bài thơ như cuộc trò chuyện giữa người cán bộ về xuôi và đồng bào ở lại, nhắc lại mười lăm năm gắn bó, đồng cam cộng khổ.",
   y2:"Nghĩa tình cách mạng, nghĩa tình quân dân là cội nguồn sức mạnh. Nhớ Việt Bắc cũng là nhớ về cội nguồn, về những người đã cưu mang cách mạng.",
   q:"Vì sao người cán bộ về xuôi vẫn luôn nhớ về Việt Bắc?",
   act:"Phỏng vấn một người lớn tuổi ở quê em về kỉ niệm “nhớ nhất” của họ, ghi lại thành đoạn văn ngắn.",
   v:[["YaZSU0m1E5Q","Bài thơ Việt Bắc – Tố Hữu (ngâm thơ)"]],sq:"Việt Bắc Tố Hữu ngâm thơ"}
 ];
 let cat="all";
 const seen=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){return{}}};
 const mark=id=>{const s=seen();if(s[id])return;s[id]=1;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
 const speak=m=>{if(!("speechSynthesis" in window))return toast("Trình duyệt chưa hỗ trợ đọc to.");const ss=speechSynthesis;if(ss.speaking){ss.cancel();return}
  const u=new SpeechSynthesisUtterance([m.t,(m.po||[]).join(" "),m.s,"Ý nghĩa. "+m.y2].join(". "));u.lang="vi-VN";u.rate=.95;const vv=ss.getVoices().find(x=>/^vi/i.test(x.lang));if(vv)u.voice=vv;ss.speak(u)};
 const card=m=>{const done=seen()[m.id];return `<article class="ku rv ${done?"seen":""}" id="ku-${m.id}" data-c="${m.cat}">
  <div class="kuh">${m.img?`<img src="${m.img}" alt="" loading="lazy">`:""}<span class="kuy">${esc(m.y)}</span><span class="kuc">${esc(CAT[m.cat])}</span></div>
  <div class="kub"><h3>${esc(m.t)}</h3><p class="m">${ic("pin",14)} ${esc(m.place)}</p>
  ${m.po?`<blockquote class="kup">${m.po.map(esc).join("<br>")}<cite>${esc(m.pa)}</cite></blockquote>`:""}
  <p>${esc(m.s)}</p>
  <div class="kuy2"><b>${ic("bulb",16)} Ý nghĩa</b><p>${esc(m.y2)}</p></div>
  <details class="kud"><summary>${ic("chat",16)} Suy ngẫm và hành động</summary><p><b>Câu hỏi:</b> ${esc(m.q)}</p><p><b>Em hãy:</b> ${esc(m.act)}</p></details>
  <div class="kuv">${m.v.map(x=>`<a class="kvl" href="${yt(x[0])}" target="_blank" rel="noopener" data-m="${m.id}">${ic("play",16)} ${esc(x[1])}</a>`).join("")}<a class="kvl alt" href="${ys(m.sq)}" target="_blank" rel="noopener" data-m="${m.id}">${ic("link",16)} Tìm thêm video trên YouTube</a></div>
  <div class="row kua"><button class="btn alt sm2" data-say="${m.id}">${ic("vol",16)} Nghe kể</button>${m.st?`<a class="btn alt sm2" href="#tram-${m.st}">${ic("map",16)} Đến trạm</a>`:""}<button class="btn alt sm2" data-qr="${m.id}">${ic("qr",16)} Mã QR</button><button class="btn tea sm2" data-seen="${m.id}">${ic("check",16)} ${done?"Đã khám phá":"Em đã hiểu"}</button></div></div></article>`};
 const prog=()=>{const n=Object.keys(seen()).filter(k=>M.some(m=>m.id===k)).length;return `<div class="kprog"><b>${n}/${M.length}</b> câu chuyện em đã khám phá<i><em style="width:${n/M.length*100}%"></em></i></div>`};
 const draw=el=>{
  el.innerHTML=`<div class="band hero kuhero"><div class="wrap"><span class="kick">Kho kí ức Việt Bắc</span><h1>Những câu chuyện thời kháng chiến</h1><p>Mỗi di tích Thái Nguyên lưu giữ một kí ức. Đọc, nghe kể, xem video và cùng suy ngẫm: cha ông ta đã sống, chiến đấu và yêu nước như thế nào?</p><div id="kprog">${prog()}</div><a class="btn alt kuqr" href="#ma-qr">${ic("qr",18)} Bảng mã QR để in</a></div></div>
  <div class="band"><div class="wrap"><div class="row kchips">${[["all","Tất cả"],...Object.entries(CAT)].map(([k,t])=>`<button class="chip ${k===cat?"on":""}" data-cat="${k}">${t}</button>`).join("")}</div>
  <div class="kline">${M.map(card).join("")}</div>
  <p class="note kunote">${ic("shield",14)} Video do các đài truyền hình, kênh giáo dục đăng công khai trên YouTube, mở ở thẻ mới. Thầy cô nên xem trước khi cho học sinh xem. Mốc thời gian được đối chiếu với sách giáo khoa và báo chí chính thống.</p></div></div>`;
  filter(el);
  el.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{cat=b.dataset.cat;el.querySelectorAll("[data-cat]").forEach(x=>x.classList.toggle("on",x===b));filter(el)});
  el.querySelectorAll("[data-qr]").forEach(b=>b.onclick=()=>{const m=M.find(x=>x.id===b.dataset.qr),n=m.t.replace(/[“”"]/g,"");QR.open(n,[{t:"Đọc câu chuyện trong app",s:m.y+" · Kho kí ức",u:QR.url("ku-"+m.id),c:"#4a1a12"},m.v.length?{t:"Xem video: "+m.v[0][1],s:"Video YouTube",u:yt(m.v[0][0]),c:"#5a1410"}:null])});
  el.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>speak(M.find(m=>m.id===b.dataset.say)));
  el.querySelectorAll("[data-seen]").forEach(b=>b.onclick=()=>{mark(b.dataset.seen);b.closest(".ku").classList.add("seen");b.innerHTML=ic("check",16)+" Đã khám phá";$("#kprog").innerHTML=prog();if(window.FX&&FX.play)FX.play("ok");toast("Đã lưu vào Kho kí ức của em!")});
  el.querySelectorAll(".kvl").forEach(a=>a.addEventListener("click",()=>{mark(a.dataset.m);const c=a.closest(".ku");c.classList.add("seen");$("#kprog").innerHTML=prog()}));
 };
 const filter=el=>el.querySelectorAll(".ku").forEach(c=>c.style.display=cat==="all"||c.dataset.c===cat?"":"none");
 const show=(el,id)=>{draw(el);if(id){const c=document.getElementById("ku-"+id);if(c)setTimeout(()=>c.scrollIntoView({behavior:"smooth",block:"start"}),300)}};
 const leave=()=>{try{if("speechSynthesis" in window)speechSynthesis.cancel()}catch(e){}};
 return{show,leave,list:M};
})();
