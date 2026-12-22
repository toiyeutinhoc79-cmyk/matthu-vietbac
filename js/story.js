/* Truyện tương tác "Người liên lạc nhỏ ở ATK": truyện hư cấu dựa trên bối cảnh lịch sử có thật.
   Mỗi chương là một hoạt động của Góc Ngữ văn; lựa chọn của em bồi đắp 4 phẩm chất. */
const Story=(()=>{
 const K=Rooms.K;
 const VAL=[["dung","Dũng cảm","flame","#dc2626"],["trung","Trung thực","check","#2563eb"],["nhan","Nhân ái","heart","#db2777"],["trach","Trách nhiệm","shield","#16a34a"]];
 const ss=()=>{if(!st.story||typeof st.story!=="object")st.story={};const s=st.story;s.cv=s.cv||{};s.ch=s.ch||{};return s};
 const tot=()=>{const t={dung:0,trung:0,nhan:0,trach:0};Object.values(ss().cv).forEach(v=>Object.keys(t).forEach(k=>t[k]+=v[k]||0));return t};
 const nm=()=>ss().who==="nhan"?"Nhàn":"Tòng";

 /* ---- Cảnh vẽ bằng SVG ---- */
 let gid=0;
 const rnd=s=>()=>(s=(s*9301+49297)%233280)/233280;
 const hill=(y,a,ph,c)=>{let d=`M0,180 L0,${y}`;for(let x=0;x<=320;x+=16)d+=` L${x},${(y+a*Math.sin(x/52+ph)+a*.45*Math.sin(x/21+ph*2)).toFixed(1)}`;return `<path d="${d} L320,180Z" fill="${c}"/>`};
 const house=(x,y,lit)=>`<g transform="translate(${x},${y})"><g stroke="#2a1a10" stroke-width="2.4">${[4,18,32,46].map(p=>`<line x1="${p}" y1="22" x2="${p}" y2="40"/>`).join("")}</g><rect x="0" y="18" width="50" height="5" fill="#5b3a22"/><rect x="4" y="6" width="42" height="13" fill="#7a5233"/><polygon points="-6,8 25,-14 56,8" fill="#3f2a18"/><rect x="18" y="9" width="12" height="8" fill="${lit?"#fcd34d":"#2a1a10"}" class="${lit?"glow":""}"/></g>`;
 const tree=(x,y,s,c)=>`<path d="M${x},${y} l${-7*s},${16*s} h${14*s}z M${x},${y+7*s} l${-9*s},${18*s} h${18*s}z" fill="${c}"/>`;
 const flag=(x,y)=>`<g transform="translate(${x},${y})"><line x1="0" y1="0" x2="0" y2="52" stroke="#e5e7eb" stroke-width="2"/><g class="wave"><rect x="1" y="1" width="30" height="20" fill="#da251d"/><polygon points="16,5 17.6,9.6 22.4,9.6 18.5,12.5 20,17 16,14.2 12,17 13.5,12.5 9.6,9.6 14.4,9.6" fill="#ffcd00"/></g></g>`;
 const bike=(x,y,d)=>`<g class="bike" style="animation-delay:${d}s"><g transform="translate(${x},${y})"><circle cx="0" cy="10" r="5" fill="none" stroke="#1c1917" stroke-width="1.6"/><circle cx="18" cy="10" r="5" fill="none" stroke="#1c1917" stroke-width="1.6"/><path d="M0,10 L8,2 L18,10 M8,2 L14,2" stroke="#1c1917" stroke-width="1.6" fill="none"/><rect x="2" y="-8" width="14" height="10" rx="2" fill="#a16207"/><rect x="4" y="-14" width="10" height="7" rx="2" fill="#ca8a04"/><circle cx="-4" cy="-6" r="3" fill="#1c1917"/><path d="M-4,-3 L-2,10" stroke="#1c1917" stroke-width="2"/></g></g>`;
 const scene=k=>{const id="sg"+(++gid),r=rnd(k.length*97+7);
  const P={suoi:{sky:["#0b1533","#2b3f73"],moon:1,stars:1,hills:["#1e3a5f","#15304d","#0e2238"],stream:1,trees:"#0b1a2c"},
   nhasan:{sky:["#1a1f4a","#5b4a8a"],moon:1,stars:1,hills:["#2d3b63","#1f2b4a"],house:1,trees:"#151f38"},
   doiche:{sky:["#fef3c7","#fdba74"],sun:1,hills:["#9cc97a","#6aa651","#3f7d3a"],tea:1},
   rung:{sky:["#0f2e1d","#1f5135"],stars:1,moon:1,hills:["#173d27","#0f2e1d"],trees:"#0a2015",house:1,fog:1},
   lop:{indoor:1},
   duong:{sky:["#fb923c","#7c2d12"],sun:1,hills:["#8a3412","#5b2110","#3b170b"],road:1},
   co:{sky:["#fde68a","#fb923c"],sun:1,hills:["#65a30d","#3f6212"],flag:1,fire:1},
   nay:{sky:["#bae6fd","#f0f9ff"],sun:1,hills:["#86efac","#4ade80","#16a34a"],tea:1,flag:1,house:1}}[k]||{sky:["#1e293b","#334155"]};
  if(P.indoor)return `<svg viewBox="0 0 320 180" class="vsvg" aria-hidden="true"><defs><radialGradient id="${id}l"><stop offset="0" stop-color="#fde68a" stop-opacity=".9"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient></defs><rect width="320" height="180" fill="#2a1a10"/><rect x="0" y="0" width="320" height="180" fill="#3b2416" opacity=".7"/><rect x="40" y="24" width="150" height="70" rx="3" fill="#163d2a" stroke="#5b3a22" stroke-width="5"/><text x="56" y="56" fill="#e7f5ec" font-size="17" font-family="serif">a  ă  â  b  c</text><text x="56" y="80" fill="#e7f5ec" font-size="14" font-family="serif" opacity=".85">i tờ … Việt Bắc</text><circle cx="232" cy="96" r="70" fill="url(#${id}l)" class="flick"/><rect x="180" y="118" width="130" height="10" fill="#5b3a22"/><path d="M226,118 q6,-20 12,0z" fill="#fef3c7" opacity=".7"/><path d="M229,104 q3,-10 6,0 q-3,8 -6,0z" fill="#f59e0b" class="flick"/><rect x="224" y="112" width="16" height="7" rx="3" fill="#a16207"/>${[60,104,148].map((x,i)=>`<g fill="#120a05"><circle cx="${x}" cy="${136-i%2*4}" r="12"/><rect x="${x-17}" y="${146-i%2*4}" width="34" height="40" rx="12"/></g>`).join("")}</svg>`;
  let s=`<svg viewBox="0 0 320 180" class="vsvg" aria-hidden="true"><defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.sky[0]}"/><stop offset="1" stop-color="${P.sky[1]}"/></linearGradient><radialGradient id="${id}m"><stop offset=".35" stop-color="#fffbe6"/><stop offset="1" stop-color="#fffbe6" stop-opacity="0"/></radialGradient></defs><rect width="320" height="180" fill="url(#${id}s)"/>`;
  if(P.stars)for(let i=0;i<34;i++)s+=`<circle cx="${(r()*320).toFixed(0)}" cy="${(r()*80).toFixed(0)}" r="${(r()*1.1+.3).toFixed(1)}" fill="#fff" class="tw" style="animation-delay:${(r()*3).toFixed(1)}s"/>`;
  if(P.moon)s+=`<circle cx="252" cy="38" r="34" fill="url(#${id}m)" opacity=".55"/><circle cx="252" cy="38" r="14" fill="#fff8d6"/>`;
  if(P.sun)s+=`<circle cx="70" cy="${k==="duong"?96:44}" r="${k==="duong"?26:18}" fill="#fff3c4" opacity=".9"/>`;
  (P.hills||[]).forEach((c,i)=>{s+=hill(86+i*24,9+i*3,i*1.7+k.length,c);if(P.trees&&i===0)for(let x=8;x<320;x+=22+r()*14)s+=tree(x,70+r()*18,.9+r()*.5,P.trees)});
  if(P.house)s+=house(k==="nay"?232:200,k==="nay"?96:104,k!=="nay");
  if(P.tea)for(let j=0;j<4;j++)for(let x=-10+j*9;x<330;x+=20)s+=`<ellipse cx="${x}" cy="${142+j*11}" rx="11" ry="5.5" fill="${["#2f6b2c","#3a7d33","#2a5f27","#357530"][j]}"/>`;
  if(P.stream)s+=`<path d="M0,160 C60,148 120,172 180,158 S280,150 320,162 L320,180 L0,180Z" fill="#2e5a9c"/><g class="shim" stroke="#cfe3ff" stroke-width="1.2" opacity=".8">${[0,1,2,3,4].map(i=>`<line x1="${30+i*62}" y1="${166+i%2*5}" x2="${48+i*62}" y2="${166+i%2*5}"/>`).join("")}</g><circle cx="120" cy="170" r="4" fill="#fff8d6" opacity=".7"/>`;
  if(P.road)s+=`<path d="M-10,180 C80,150 150,150 220,126 S300,110 330,108" stroke="#d6a56a" stroke-width="16" fill="none" opacity=".9"/>${bike(40,140,0)}${bike(120,128,1.2)}${bike(200,112,2.4)}`;
  if(P.flag)s+=flag(k==="nay"?150:200,k==="nay"?54:62);
  if(P.fire)s+=`<g transform="translate(100,140)"><path d="M-14,22 L14,22 L0,-14z" fill="#f97316" class="flick"/><path d="M-8,22 L8,22 L0,0z" fill="#fde047" class="flick"/></g>`;
  if(P.fog)s+=`<rect x="0" y="96" width="320" height="16" fill="#e2f3e8" opacity=".12" class="fog"/><rect x="-40" y="122" width="300" height="12" fill="#e2f3e8" opacity=".1" class="fog" style="animation-delay:2s"/>`;
  return s+"</svg>"};

 /* ---- Nhân vật ---- */
 const AV={tong:{sk:"#e8b98a",h:"#1c1917",sh:"#1e3a8a"},nhan:{sk:"#f0c49a",h:"#1c1917",sh:"#3730a3",br:1,sc:"#be123c"},me:{sk:"#e0ac7e",h:"#1c1917",sh:"#1e1b4b",sc:"#111827",bun:1},
  ong:{sk:"#d9a273",h:"#e5e7eb",sh:"#78350f",bd:1},la:{sk:"#c99872",h:"#1c1917",sh:"#57534e",hat:"#a16207",shade:1},ba:{sk:"#dba778",h:"#d1d5db",sh:"#713f12",bun:1},thoa:{sk:"#dba778",h:"#9ca3af",sh:"#4c1d95",sc:"#312e81",bun:1},
  thanh:{sk:"#d8a373",h:"#1c1917",sh:"#4d7c0f",hat:"#65a30d"},co:{sk:"#f2c9a0",h:"#1c1917",sh:"#f5f5f4",long:1},tb:{sk:"#d49a6a",h:"#1c1917",sh:"#1f2937",sc:"#1e3a8a"}};
 const NAME={me:"Mẹ",ong:"Bác Lường",la:"Người lạ",ba:"Bà Sáu",thoa:"Bà Thoa",thanh:"Anh Thành",co:"Cô giáo Hiền",tb:"Bác trưởng bản"};
 const av=(k,z=64)=>{const a=AV[k]||AV.tong;return `<svg viewBox="0 0 64 64" width="${z}" height="${z}" class="avs" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#fff7ea"/>${a.long?`<rect x="17" y="22" width="30" height="26" rx="8" fill="${a.h}"/>`:""}${a.br?`<path d="M44,30 q8,10 2,22" stroke="${a.h}" stroke-width="5" fill="none" stroke-linecap="round"/>`:""}<path d="M10,64 q2,-18 22,-18 q20,0 22,18z" fill="${a.sh}"/><rect x="28" y="38" width="8" height="8" fill="${a.sk}"/><circle cx="32" cy="28" r="13" fill="${a.sk}"/>
  <path d="M19,27 q1,-14 13,-14 q12,0 13,14 q-5,-7 -13,-7 q-8,0 -13,7z" fill="${a.h}"/>${a.bun?`<circle cx="32" cy="13" r="5" fill="${a.h}"/>`:""}${a.sc?`<path d="M18,22 q14,-12 28,0 l1,4 q-15,-9 -30,0z" fill="${a.sc}"/>`:""}${a.hat?`<ellipse cx="32" cy="19" rx="${a.shade?22:17}" ry="5" fill="${a.hat}"/><path d="M22,19 q10,-14 20,0z" fill="${a.hat}"/>`:""}
  <circle cx="27" cy="29" r="1.6" fill="#1c1917"/><circle cx="37" cy="29" r="1.6" fill="#1c1917"/>${a.shade?`<rect x="19" y="21" width="26" height="6" fill="#000" opacity=".25"/><path d="M27,36 h10" stroke="#1c1917" stroke-width="1.4"/>`:`<path d="M27,35 q5,4 10,0" stroke="#7c2d12" stroke-width="1.6" fill="none" stroke-linecap="round"/>`}${a.bd?`<path d="M22,33 q10,16 20,0 q-2,10 -10,12 q-8,-2 -10,-12z" fill="#f3f4f6"/>`:""}</svg>`};

 /* ---- Kịch bản ---- */
 const CH=[
  {id:"s1",title:"Tiếng suối trong đêm",g:"6 7 8 9",goals:["Nhận biết phép so sánh trong câu thơ “Tiếng suối trong như tiếng hát xa”.","Biết giữ bí mật, tự bảo vệ và báo tin cho người có trách nhiệm khi gặp người lạ đáng ngờ.","Hiểu vì sao Định Hóa trở thành An toàn khu (ATK) của cuộc kháng chiến."],
   b:[{s:"nhasan",cap:"Một bản nhỏ ở Định Hóa, Thái Nguyên · năm 1947"},
    {n:"Từ cuối năm 1946, nhiều cơ quan của Trung ương lặng lẽ chuyển lên núi rừng Việt Bắc. Định Hóa trở thành An toàn khu, người dân gọi tắt là ATK."},
    {w:"me",t:"{n} này, mấy hôm nay có các chú cán bộ ở lán bên kia đồi. Con không được kể với người lạ, nghe chưa?"},
    {w:"P",t:"Sao lại phải giấu hả mẹ? Các chú tốt thế cơ mà."},
    {w:"me",t:"Chính vì các chú làm việc lớn cho cả nước. Giặc mà biết chỗ thì cả cuộc kháng chiến gặp nguy. Giữ bí mật cũng là đánh giặc đấy con."},
    {c:"{n} trả lời mẹ thế nào?",o:[{t:"Con hứa! Con sẽ giữ kín như bưng.",v:{trach:1},r:"Mẹ mỉm cười: “Ngoan lắm. Lời hứa là thứ phải giữ bằng cả việc làm.”"},{t:"Con muốn được giúp các chú nhiều hơn nữa cơ!",v:{dung:1},r:"Mẹ xoa đầu: “Có việc cho con đây. Tối nay xuống suối lấy nước cho lán bên đồi nhé.”"}]},
    {s:"suoi",cap:"Bên suối, đêm trăng"},
    {n:"Đêm ấy trăng sáng vằng vặc. Xuống suối lấy nước, {n} gặp bác Lường, người già nhất bản, đang ngồi nghe suối chảy."},
    {w:"ong",t:"Tối qua có một ông cụ cán bộ đi ngang, đứng nghe suối lâu lắm, rồi khẽ đọc: “Tiếng suối trong như tiếng hát xa”. Hay quá cháu nhỉ!"},
    {q:"Câu thơ “Tiếng suối trong như tiếng hát xa” dùng biện pháp tu từ nào?",o:["So sánh","Nhân hóa","Hoán dụ","Nói quá"],a:0,e:"Từ “như” nối tiếng suối với tiếng hát: đó là phép so sánh. Lấy âm thanh của con người tả âm thanh thiên nhiên làm núi rừng trở nên gần gũi, có hồn. Câu thơ mở đầu bài “Cảnh khuya” Bác Hồ viết ở chiến khu Việt Bắc năm 1947."},
    {w:"ong",t:"Thơ hay là vì người viết thương cảnh, thương người. Cháu chịu khó học chữ, sau này cũng viết được."},
    {n:"Trên đường về, có tiếng chân lạ. Một người đàn ông đội nón rộng vành, kéo sụp xuống mặt, chặn đường {n}."},
    {w:"la",t:"Này cháu bé, chú đi tìm người quen. Mấy ông cán bộ dưới xuôi lên ở lán nào nhỉ? Chỉ cho chú, chú cho kẹo."},
    {c:"{n} sẽ làm gì?",o:[
     {t:"Chỉ đường cho chú ấy, chắc là người quen thật.",g:-1,r:"Người lạ cười nhạt rồi đi thẳng về phía đồi. {n} chợt thấy lạnh gáy…",e:"Không được! Người lạ hỏi nơi ở của cán bộ là dấu hiệu đáng ngờ. Thật thà là đức tính tốt, nhưng không có nghĩa là kể mọi điều cho người có thể là kẻ xấu."},
     {t:"Lễ phép nói “Cháu không biết ạ”, rồi chạy về báo bác trưởng bản.",g:1,v:{trach:1,dung:1},r:"Đêm đó, đội tự vệ âm thầm theo dõi người lạ. Lán cán bộ chuyển đi trước khi trời sáng.",e:"Chính xác! Em giữ bí mật, vẫn lễ phép, và báo cho người có trách nhiệm. Đó là cách một công dân nhỏ bảo vệ cộng đồng."},
     {t:"Bỏ chạy thật nhanh, không nói gì với ai.",g:0,r:"{n} về tới nhà, tim đập thình thịch, nhưng không ai biết có người lạ đang dò hỏi.",e:"Em tránh được nguy hiểm, nhưng không báo cho người lớn thì kẻ lạ vẫn có thể tìm đến lán. Báo tin là trách nhiệm."}]},
    {s:"nhasan",cap:"Sáng hôm sau"},
    {w:"tb",t:"Bản ta cần những người liên lạc nhanh nhẹn, kín miệng. Từ nay cháu nhận việc đưa thư nhé. Nhớ: không bao giờ kể với người lạ."},
    {w:"P",t:"Cháu xin nhận ạ!"}],
   learn:["Câu thơ “Tiếng suối trong như tiếng hát xa” dùng phép so sánh, gợi âm thanh trong trẻo, gần gũi của núi rừng Việt Bắc.","Giữ bí mật cho kháng chiến là một cách yêu nước. Trung thực không có nghĩa là kể mọi điều cho người lạ có ý xấu.","Gặp người lạ hỏi điều đáng ngờ: lễ phép từ chối, rời đi và báo ngay cho người lớn có trách nhiệm."]},
  {id:"s2",title:"Lá thư trong gùi chè",g:"6 7 8 9",goals:["Biết về chiến dịch Việt Bắc thu đông 1947.","Giải mật thư bằng bảng chữ cái A = 1 … Z = 26.","Phân biệt trung thực với đồng đội và giữ bí mật với kẻ thù; biết dũng cảm nhận lỗi."],
   b:[{s:"nhasan",cap:"Định Hóa · tháng 10 năm 1947"},
    {n:"Tháng 10 năm 1947, thực dân Pháp mở cuộc tấn công lớn lên Việt Bắc, hòng tiêu diệt cơ quan đầu não kháng chiến."},
    {w:"tb",t:"{n}, cháu mang lá thư này tới tổ du kích ở lán bên kia núi. Thư có mật mã, gấp lắm."},
    {c:"Giấu lá thư ở đâu cho an toàn?",o:[
     {t:"Kẹp dưới lớp búp chè trong gùi, như đi hái chè bình thường.",g:1,v:{trach:1},e:"Khéo lắm! Việc hằng ngày của trẻ em vùng chè là tấm áo ngụy trang tốt nhất."},
     {t:"Cầm trên tay cho khỏi quên.",g:-1,e:"Lá thư cầm tay rất dễ bị phát hiện, bị giật mất hoặc ướt mưa."},
     {t:"Nhét vào túi áo ngực.",g:0,e:"Cũng được, nhưng nếu bị khám người thì lộ ngay. Gùi chè tự nhiên hơn nhiều."}]},
    {s:"doiche",cap:"Đồi chè"},
    {n:"Giữa đồi chè, {n} gặp bà Sáu bị trẹo chân, gánh sắn đổ tung tóe ra đường."},
    {c:"Thư đang gấp. {n} làm gì?",o:[
     {t:"Dừng lại vài phút, đỡ bà ngồi, nhặt sắn giúp bà rồi đi tiếp.",g:1,v:{nhan:2},e:"Em vừa nhân ái vừa biết tính toán: giúp nhanh rồi đi tiếp. Lòng tốt thường được đền đáp theo cách không ngờ."},
     {t:"Chào bà rồi chạy tiếp, việc của mình quan trọng hơn.",g:0,v:{trach:1},e:"Em có trách nhiệm với lá thư, nhưng bỏ mặc người già gặp nạn thì chưa trọn tình. Có cách nào vừa giúp vừa không lỡ việc?"}]},
    {w:"ba",t:"Cháu ngoan quá. Đường cái có lính đồn đang chặn khám đấy, cháu đi lối mòn sau rặng tre, vừa nhanh vừa an toàn.",need:"nhan"},
    {n:"Ra tới đường cái, {n} thấy lính đồn đang chặn hỏi. May có đàn trâu đi ngang, {n} nép theo đàn trâu mà lọt qua, suýt làm rơi cả gùi.",not:"nhan"},
    {s:"rung",cap:"Lán du kích trong rừng"},
    {w:"thanh",t:"Anh là Thành, tổ du kích. Tay anh đang băng, em giải giúp anh mật mã này nhé: mỗi số là thứ tự một chữ cái, A = 1, B = 2 …"},
    {code:"3-8-21-25-5-14 / 8-21-15-14-7",ans:"chuyen huong",e:"C-H-U-Y-E-N / H-U-O-N-G: “CHUYỂN HƯỚNG”. Tổ du kích phải đổi đường hành quân. Đây cũng là cách giải mật thư ở các trạm của ứng dụng!"},
    {w:"thanh",t:"Giỏi lắm! Trên đường đi, có ai để ý thấy em không?"},
    {c:"Lúc vội, {n} đã làm rơi gùi, vài lá chè văng ra trước mặt một người lạ. {n} trả lời anh Thành:",o:[
     {t:"Kể thật hết mọi chuyện, kể cả lúc làm rơi gùi.",g:1,v:{trung:2},e:"Trung thực với đồng đội giúp tổ du kích đánh giá đúng nguy cơ và kịp chuyển lán. Trung thực với người cùng chiến tuyến, giữ bí mật với kẻ thù: hai điều không hề mâu thuẫn."},
     {t:"“Không sao đâu anh, chẳng có gì cả.”",g:-1,e:"Giấu lỗi vì sợ bị trách có thể đẩy cả tổ vào nguy hiểm. Dũng cảm nhận lỗi cũng là trung thực."}]},
    {w:"thanh",t:"Cảm ơn em. Tối nay tổ sẽ chuyển lán. Nhờ những người liên lạc nhỏ như em mà giặc mãi không tìm ra cơ quan đầu não."},
    {q:"Trong câu chuyện này, trung thực được hiểu đúng nhất là gì?",o:["Nói đúng sự thật với người có trách nhiệm, dám nhận lỗi của mình","Kể mọi điều mình biết cho bất kì ai hỏi","Chỉ nói thật khi chắc chắn không bị trách mắng","Nói dối để mọi người yên lòng"],a:0,e:"Trung thực là tôn trọng sự thật, dám nhận lỗi (GDCD 6). Trung thực không có nghĩa là tiết lộ bí mật cho kẻ xấu."},
    {n:"Cuối năm 1947, chiến dịch Việt Bắc thắng lợi. Cơ quan đầu não kháng chiến được bảo vệ an toàn, Việt Bắc được gọi là “mồ chôn giặc Pháp”."}],
   learn:["Thu đông 1947, thực dân Pháp tấn công lên Việt Bắc nhưng thất bại; cơ quan đầu não kháng chiến được bảo vệ an toàn.","Trung thực với đồng đội, dám nhận lỗi; giữ bí mật với kẻ thù.","Nhân ái và trách nhiệm có thể đi cùng nhau khi biết sắp xếp việc gấp, việc cần."]},
  {id:"s3",title:"Lớp học dưới ánh đèn dầu",g:"6 7 8 9",goals:["Biết phong trào Bình dân học vụ xóa nạn mù chữ.","Thuyết phục người khác bằng lí lẽ cụ thể và tình cảm; viết đúng chính tả.","Tôn trọng, khoan dung với người học chậm; góp ý tế nhị."],
   b:[{s:"lop",cap:"Lớp Bình dân học vụ · tối mùa đông 1948"},
    {n:"Từ năm 1945, phong trào Bình dân học vụ lan khắp cả nước: người biết chữ dạy người chưa biết chữ. Ở bản, lớp học mở vào buổi tối, dưới ngọn đèn dầu."},
    {w:"co",t:"Bác Hồ dạy: “Một dân tộc dốt là một dân tộc yếu”. Tối nay {n} giúp cô kèm bà Thoa nhé."},
    {w:"thoa",t:"Bà già rồi, học chữ làm gì nữa cháu ơi. Mắt kém, tay run…"},
    {c:"{n} động viên bà Thoa thế nào?",o:[
     {t:"“Bà ơi, biết chữ thì bà tự đọc được thư anh Thành gửi về, không phải nhờ ai nữa!”",g:1,v:{nhan:1,trach:1},e:"Em nói trúng điều bà mong nhất: tự đọc thư của con cháu. Thuyết phục bằng lợi ích cụ thể và bằng tình cảm là cách nói hiệu quả."},
     {t:"“Bà không đi học là bị phạt đấy ạ.”",g:-1,e:"Dọa nạt khiến người học sợ hãi, ngại đến lớp. Tôn trọng và khích lệ mới giữ chân được người học."},
     {t:"“Thôi bà nghỉ cũng được ạ.”",g:0,e:"Em tôn trọng bà, nhưng bỏ cuộc dễ quá. Một lời động viên đúng lúc có thể đổi cả cuộc đời người khác."}]},
    {w:"thoa",t:"Thế thì bà học! Bà đọc, cháu viết giúp bà mấy chữ gửi anh Thành nhé."},
    {q:"Bà Thoa đọc: “Mẹ vẫn khỏe, con yên tâm đánh giặc”. Câu nào {n} viết đúng chính tả?",o:["Mẹ vẫn khỏe, con yên tâm đánh giặc.","Mẹ vẫn khỏe, con iên tâm đánh dặc.","Mẹ vẩn khỏe, con yên tâm đánh giặt.","Mẹ vẫn khõe, con yên tăm đánh giặc."],a:0,e:"Chú ý: “yên tâm” viết với y; “giặc” viết gi và kết thúc bằng c; “vẫn” mang dấu ngã. Viết đúng chính tả là tôn trọng người đọc."},
    {q:"Từ “bình dân” trong “Bình dân học vụ” có nghĩa là gì?",o:["Người dân thường, đông đảo","Bình yên, yên ổn","Người dân miền núi","Học sinh nhỏ tuổi"],a:0,e:"“Bình dân” là từ Hán Việt, chỉ người dân thường. Bình dân học vụ là phong trào học chữ cho toàn dân."},
    {c:"Một bạn trong lớp chế giễu bà Thoa đọc chậm. {n} sẽ:",o:[
     {t:"Nhắc nhẹ bạn: ai cũng chậm khi mới học, rồi rủ bạn cùng kèm bà.",g:1,v:{nhan:1,dung:1},e:"Em bảo vệ người yếu thế mà không gây xung đột, lại biến người chê thành người giúp. Đó là tôn trọng và khoan dung."},
     {t:"Cười theo cho vui.",g:-1,e:"Cười chê khiến người khác tổn thương và bỏ học. Tôn trọng người khác là chuẩn mực tối thiểu."},
     {t:"Mắng bạn thật to trước cả lớp.",g:0,v:{dung:1},e:"Em dũng cảm bênh vực, nhưng mắng to làm lớp căng thẳng, bạn kia càng cố chấp. Góp ý riêng, nhẹ nhàng thì hiệu quả hơn."}]},
    {n:"Ba tháng sau, bà Thoa tự đọc được lá thư đầu tiên. Bà khóc, rồi cười, rồi đọc to cho cả bản cùng nghe."}],
   learn:["Phong trào Bình dân học vụ (từ năm 1945): người biết chữ dạy người chưa biết chữ, cả nước cùng xóa nạn mù chữ.","Muốn thuyết phục, hãy nói vào điều người nghe quan tâm, bằng tình cảm và lí lẽ cụ thể.","Tôn trọng, khoan dung: không chê cười người học chậm; góp ý riêng, tế nhị."]},
  {id:"s4",title:"Đêm Tỉn Keo, đường ra mặt trận",g:"6 7 8 9",fin:1,goals:["Biết quyết định mở chiến dịch Điện Biên Phủ được đưa ra tại Tỉn Keo, Định Hóa.","Hiểu mối quan hệ giữa tiền tuyến và hậu phương.","Viết một lá thư ngắn đủ bố cục: mở đầu, nội dung, kết thúc."],
   b:[{s:"rung",cap:"Tỉn Keo, Phú Đình, Định Hóa · tháng 12 năm 1953"},
    {n:"Tháng 12 năm 1953, tại lán Tỉn Keo (xã Phú Đình, Định Hóa), Bộ Chính trị họp và quyết định mở chiến dịch Điện Biên Phủ."},
    {n:"Cả Việt Bắc dồn sức cho tiền tuyến. {n} giờ đã mười sáu tuổi."},
    {w:"tb",t:"Huyện cần dân công đẩy xe đạp thồ gạo ra mặt trận, mỗi xe chở hàng trăm cân. Nhưng đồi chè, nương lúa cũng cần người: lương thực là để nuôi quân."},
    {c:"{n} chọn con đường nào?",o:[
     {t:"Xin đi dân công, đẩy xe thồ gạo ra mặt trận.",g:1,v:{dung:2},r:"{n} cùng đoàn xe thồ băng rừng, vượt dốc, đi đêm nghỉ ngày.",e:"Hàng chục vạn dân công đã góp sức cho chiến dịch Điện Biên Phủ. Lòng dũng cảm của em là một phần của chiến thắng."},
     {t:"Ở lại cùng mẹ chăm đồi chè, tăng gia sản xuất nuôi quân.",g:1,v:{trach:2},r:"{n} cùng mẹ và các cô chú trong bản thức khuya dậy sớm, chè và gạo nối nhau lên đường.",e:"“Hậu phương cũng là mặt trận.” Không có hậu phương vững thì tiền tuyến không đánh lâu dài được. Lựa chọn của em cũng quan trọng như ra trận."}]},
    {s:"duong",cap:"Đường ra mặt trận"},
    {n:"Đêm đêm, những đoàn xe thồ, đoàn dân công nối nhau lặng lẽ đi về phía Tây Bắc."},
    {q:"Chiến dịch Điện Biên Phủ toàn thắng vào ngày nào?",o:["7/5/1954","19/12/1946","2/9/1945","30/4/1975"],a:0,e:"Ngày 7/5/1954, chiến dịch Điện Biên Phủ toàn thắng, buộc Pháp kí Hiệp định Giơ-ne-vơ. Quyết định mở chiến dịch được đưa ra tại Tỉn Keo, Định Hóa."},
    {w:"thoa",t:"{n} ơi, bà tự viết được thư cho anh Thành rồi! Cháu cũng viết vài dòng gửi anh ấy đi."},
    {write:"Viết một lá thư ngắn (ít nhất 40 chữ) gửi anh Thành ở mặt trận.",checks:["Có lời xưng hô, chào hỏi","Kể một tin ở hậu phương (bản làng, đồi chè, lớp học…)","Có lời động viên anh","Có lời chúc và kí tên"],model:"Anh Thành kính mến! Em là {n} đây. Ở bản mình, đồi chè năm nay xanh lắm, bà Thoa đã tự đọc được thư anh rồi. Cả bản đang góp gạo, góp xe đạp thồ cho mặt trận. Anh cứ yên tâm đánh giặc, hậu phương đã có chúng em. Chúc anh mạnh khỏe, mau ngày chiến thắng trở về! Em của anh, {n}."},
    {s:"co",cap:"Ngày 7 tháng 5 năm 1954"},
    {n:"Tin thắng trận Điện Biên Phủ truyền về. Cả bản đốt lửa, đánh chiêng. Ít lâu sau, anh Thành gửi thư về: “Đọc thư em, anh thấy như được về bản mình.”"},
    {s:"nay",cap:"ATK Định Hóa hôm nay"},
    {n:"Hơn bảy mươi năm sau, em đứng giữa Khu di tích quốc gia đặc biệt ATK Định Hóa. Đồi chè vẫn xanh. Mỗi hộp Trà Mật thư em làm ra mang tiếp câu chuyện ấy tới mọi người."}],
   learn:["Tháng 12/1953, tại Tỉn Keo (Phú Đình, Định Hóa), Bộ Chính trị quyết định mở chiến dịch Điện Biên Phủ; ngày 7/5/1954 chiến dịch toàn thắng.","Tiền tuyến và hậu phương gắn bó: mỗi người góp sức theo cách của mình.","Một lá thư cần đủ mở đầu (xưng hô, chào), nội dung (kể, động viên) và kết thúc (chúc, kí tên)."]}];

 const END={dung:["Người con gan dạ của núi rừng","Em đi qua đêm tối, đồn giặc và dốc núi mà không lùi bước. Dũng cảm của em là dũng cảm có suy nghĩ: biết khi nào cần tiến, khi nào cần giữ bí mật."],
  trung:["Ngọn đèn ngay thẳng","Em dám nói thật, dám nhận lỗi, nhờ vậy đồng đội tin em tuyệt đối. Trung thực của em sáng như ngọn đèn dầu trong lớp học năm ấy."],
  nhan:["Trái tim Việt Bắc","Em dừng lại vì một bà cụ trẹo chân, vì một người học chậm bị chê cười. Ở đâu có em, ở đó con người được nâng đỡ."],
  trach:["Người giữ lửa hậu phương","Em giữ lời hứa, làm tròn việc được giao, chăm đồi chè nuôi quân. Những việc lặng thầm của em làm nên chiến thắng."]};
 const top=()=>{const t=tot();return Object.keys(t).sort((a,b)=>t[b]-t[a])[0]};

 /* ---- Bộ máy kể chuyện ---- */
 const meter=(cv,bump)=>VAL.map(v=>`<span class="vm ${bump&&bump[v[0]]?"bump":""}" style="--c:${v[3]}" title="${v[1]}">${ic(v[2],15)}<b>${(tot()[v[0]]||0)+(cv[v[0]]||0)}</b><i>${v[1]}</i></span>`).join("");
 const pickWho=(el,go)=>{el.innerHTML=`<div class="vn"><div class="vscene">${scene("suoi")}<div class="vcap">Người liên lạc nhỏ ở ATK</div></div><div class="vwho"><h3>Em muốn nhập vai ai?</h3><p class="note">Truyện hư cấu dựa trên bối cảnh lịch sử có thật ở ATK Định Hóa (1947 – 1954). Lựa chọn của em sẽ bồi đắp 4 phẩm chất và quyết định kết cục của truyện.</p><div class="whos">${[["tong","Tòng","Cậu bé người Tày, nhanh nhẹn, thích leo núi"],["nhan","Nhàn","Cô bé người Tày, hái chè giỏi, mê học chữ"]].map(w=>`<button class="whob" data-w="${w[0]}">${av(w[0],84)}<b>${w[1]}</b><span>${w[2]}</span></button>`).join("")}</div></div></div>`;
  el.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{ss().who=b.dataset.w;save();FX.play("open");go()})};
 const play=(el,ch,done)=>{const n=nm(),sub=t=>String(t).replace(/\{n\}/g,n);let i=0,sc=0,max=0,cv={dung:0,trung:0,nhan:0,trach:0},cap="",scn="nhasan",timer=null;
  const shell=()=>{el.innerHTML=`<div class="vn"><div class="vtop"><span>${ic("flame",15)} Chương ${CH.indexOf(ch)+1}/4 · ${esc(ch.title)}</span><div class="vmeter" id="vmeter">${meter(cv)}</div></div><div class="vscene" id="vscene">${scene(scn)}<div class="vcap" id="vcap">${esc(cap)}</div></div><div class="vbox" id="vbox"></div></div>`};
  const bumpV=v=>{if(!v)return;Object.keys(v).forEach(k=>cv[k]+=v[k]);const m=el.querySelector("#vmeter");if(m)m.innerHTML=meter(cv,v)};
  const box=()=>el.querySelector("#vbox");
  const typer=(p,t,cb)=>{clearInterval(timer);let k=0;p.textContent="";const fast=matchMedia("(prefers-reduced-motion: reduce)").matches;if(fast){p.textContent=t;cb&&cb();return}
   timer=setInterval(()=>{k+=2;p.textContent=t.slice(0,k);if(k%8===0)FX.play("tick");if(k>=t.length){clearInterval(timer);timer=null;cb&&cb()}},22);return()=>{clearInterval(timer);timer=null;p.textContent=t;cb&&cb()}};
  const say1=(who,t)=>{const isP=who==="P",name=who?(isP?n:NAME[who]):"";const B=box();
   B.innerHTML=`<div class="vline ${who?"":"narr"} ${isP?"me":""}">${who?`<span class="vav">${av(isP?ss().who:who,58)}</span>`:`<span class="vav nar">${ic("book",24)}</span>`}<div class="vtx">${who?`<b>${esc(name)}</b>`:`<b class="nb">Lời kể</b>`}<p id="vtt"></p></div></div><button class="vnext" id="vnx">Chạm để tiếp ${ic("arrow",16)}</button>`;
   const skip=typer(B.querySelector("#vtt"),sub(t));B.onclick=()=>{if(timer){skip();return}B.onclick=null;FX.play("click");step()}};
  const feedback=(ok,o,label)=>{const B=box();B.onclick=null;B.insertAdjacentHTML("beforeend",`${o.r?`<p class="vres">${esc(sub(o.r))}</p>`:""}${o.e?`<p class="expl2 ${ok>0?"ok":ok<0?"":"mid"}">${ic(ok>0?"check":ok<0?"x":"bulb",18)}<span>${esc(sub(o.e))}</span></p>`:""}<div class="row" style="justify-content:flex-end"><button class="btn tea" id="vgo">${label||"Tiếp tục"} ${ic("arrow",18)}</button></div>`);B.querySelector("#vgo").onclick=e=>{e.stopPropagation();step()};B.querySelector("#vgo").scrollIntoView({behavior:"smooth",block:"nearest"})};
  const step=()=>{clearInterval(timer);timer=null;if(i>=ch.b.length)return endCh();const b=ch.b[i++];
   if(b.need&&!(cv[b.need]>0))return step();if(b.not&&cv[b.not]>0)return step();
   if(b.s){scn=b.s;cap=b.cap||"";const sc0=el.querySelector("#vscene");sc0.classList.remove("fade");void sc0.offsetWidth;sc0.innerHTML=scene(scn)+`<div class="vcap">${esc(cap)}</div>`;sc0.classList.add("fade");FX.play("flip");return step()}
   if(b.n)return say1(null,b.n);if(b.w)return say1(b.w,b.t);
   if(b.c){const graded=b.o.some(o=>o.g!=null);if(graded)max++;const B=box();const os=K.shuf(b.o);B.onclick=null;
    B.innerHTML=`<div class="vq"><b>${ic("sparkle",18)} ${esc(sub(b.c))}</b><div class="vopts">${os.map((o,j)=>`<button class="vopt" data-j="${j}">${esc(sub(o.t))}</button>`).join("")}</div></div>`;
    B.querySelectorAll(".vopt").forEach(x=>x.onclick=e=>{e.stopPropagation();const o=os[+x.dataset.j];B.querySelectorAll(".vopt").forEach(y=>{y.disabled=true;if(y!==x)y.classList.add("dim")});x.classList.add("pick");
     const g=o.g==null?1:o.g;if(graded&&g>0)sc++;if(g>0)FX.good();else if(g<0)FX.bad();else{FX.play("click");FX.say("Chưa trọn vẹn, đọc gợi ý nhé!","think")}bumpV(o.v);feedback(graded?g:1,o)});return}
   if(b.q){max++;const B=box();B.onclick=null;const o=K.shuf(b.o.map((t,k)=>({t,k})));B.innerHTML=`<div class="vq"><b>${ic("bulb",18)} ${esc(sub(b.q))}</b><div class="vopts two">${o.map((x,j)=>`<button class="vopt" data-j="${j}">${esc(x.t)}</button>`).join("")}</div></div>`;
    B.querySelectorAll(".vopt").forEach(x=>x.onclick=e=>{e.stopPropagation();const ok=o[+x.dataset.j].k===b.a;B.querySelectorAll(".vopt").forEach((y,j)=>{y.disabled=true;if(o[j].k===b.a)y.classList.add("ok");else if(y===x)y.classList.add("no")});if(ok)sc++;K.say(ok);feedback(ok?1:-1,{e:b.e})});return}
   if(b.code){max++;const B=box();B.onclick=null;let tries=0;
    B.innerHTML=`<div class="vq"><b>${ic("mail",18)} Giải mật thư</b><div class="vcode">${b.code.split(" / ").map(w=>`<span>${w.split("-").map(x=>`<i>${x}</i>`).join("")}</span>`).join("")}</div><details class="vkey"><summary>Bảng tra A = 1 … Z = 26</summary><div>${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((c,k)=>`<span><b>${c}</b>${k+1}</span>`).join("")}</div></details><div class="row"><input id="vci" class="inp" placeholder="Gõ lời giải (không cần dấu)" autocomplete="off"><button class="btn" id="vcb">${ic("check",18)} Kiểm tra</button></div></div>`;
    const chk=()=>{const v=norm(B.querySelector("#vci").value);if(!v)return;if(v===norm(b.ans)){sc+=tries<2?1:0;FX.good("Giải mã thành công!");B.querySelector("#vcb").disabled=true;feedback(1,{e:b.e})}else{tries++;FX.bad(tries>=2?"Gợi ý: chữ đầu là C, có hai từ.":"Chưa đúng, tra lại bảng chữ cái nhé!");if(tries>=3){B.querySelector("#vcb").disabled=true;feedback(-1,{e:b.e})}}};
    B.querySelector("#vcb").onclick=e=>{e.stopPropagation();chk()};B.querySelector("#vci").onkeydown=e=>{if(e.key==="Enter")chk()};return}
   if(b.write){max+=2;const B=box();B.onclick=null;const saved=ss().letter||"";
    B.innerHTML=`<div class="vq"><b>${ic("type",18)} ${esc(sub(b.write))}</b><textarea id="vwt" class="inp" rows="6" placeholder="Anh Thành kính mến! …">${esc(saved)}</textarea><div class="note" id="vwc">0 chữ</div><div class="checks">${b.checks.map((c,k)=>`<label><input type="checkbox" data-c="${k}"> ${esc(c)}</label>`).join("")}</div><div class="row" style="justify-content:flex-end"><button class="btn tea" id="vws">${ic("mail",18)} Gửi thư</button></div></div>`;
    const ta=B.querySelector("#vwt"),wc=()=>B.querySelector("#vwc").textContent=K.words(ta.value).length+" chữ (cần ít nhất 40)";ta.oninput=wc;wc();
    B.querySelector("#vws").onclick=e=>{e.stopPropagation();const w=K.words(ta.value).length,c=B.querySelectorAll("[data-c]:checked").length;if(w<10){FX.say("Viết thêm vài câu nữa nhé, anh Thành đang chờ thư!","think");return}
     const p=(w>=40?1:0)+(c>=3?1:0);sc+=p;ss().letter=ta.value.trim();save();if(p===2)FX.good("Lá thư thật cảm động!");else FX.say(w<40?"Thư hơi ngắn, lần sau viết dài hơn nhé!":"Đối chiếu lại các ý cần có nhé!","think");
     bumpV({nhan:1});B.querySelectorAll("input,textarea,#vws").forEach(x=>x.disabled=true);
     feedback(p===2?1:0,{e:"Thư gợi ý: "+b.model});if(window.Social)box().insertAdjacentHTML("afterbegin",`<div class="row" style="margin-bottom:8px"><button class="btn alt mini" id="vsub">${ic("sparkle",16)} Gửi thư vào Triển lãm</button></div>`),box().querySelector("#vsub").onclick=e2=>{e2.stopPropagation();Social.submit("thu","Thư gửi anh Thành",ss().letter)}};return}
   step()};
  const endCh=()=>{const s=ss();const prev=s.cv[ch.id]||{};const keep=Object.values(cv).reduce((a,b)=>a+b,0)>=Object.values(prev).reduce((a,b)=>a+b,0);if(keep)s.cv[ch.id]=cv;s.ch[ch.id]=1;save();
   const B=box();B.onclick=null;const fin=ch.fin&&CH.every(c=>s.ch[c.id]);const E=END[top()];
   B.innerHTML=`<div class="vlearn pop"><h3>${ic("bulb",22)} Điều em học được</h3><ul>${ch.learn.map(t=>`<li>${esc(t)}</li>`).join("")}</ul><div class="vmeter big">${meter({})}</div>
    ${fin?`<div class="vend"><span>Kết cục của em</span><b>${esc(E[0])}</b><p>${esc(E[1])}</p><button class="btn alt mini" id="vshare">${ic("gift",16)} Tạo thẻ chia sẻ</button></div>`:ch.fin?`<p class="note">Hoàn thành cả 4 chương để mở kết cục riêng của em.</p>`:""}
    <div class="row" style="justify-content:flex-end"><button class="btn tea" id="vdone">Xem kết quả chương ${ic("arrow",18)}</button></div></div>`;
   if(fin){FX.confetti(120);const sh=B.querySelector("#vshare");if(sh)sh.onclick=()=>window.Social&&Social.share({kick:"Người liên lạc nhỏ ở ATK",title:E[0],body:E[1],foot:`${n} · ${VAL.map(v=>v[1]+" "+tot()[v[0]]).join(" · ")}`})}
   B.querySelector("#vdone").onclick=()=>done(sc,max);B.scrollIntoView({behavior:"smooth",block:"nearest"})};
  shell();step()};
 const start=(el,ch,done)=>{if(!ss().who)pickWho(el,()=>play(el,ch,done));else play(el,ch,done)};

 /* ---- Đăng kí vào Góc Ngữ văn ---- */
 Rooms.add("van",CH.map((ch,k)=>({id:ch.id,g:ch.g,icon:["flame","mail","book","star"][k],kind:"story",title:`Chương ${k+1}: ${ch.title}`,topic:"Truyện tương tác · Sử – Văn – GDCD",st:"atk",goals:ch.goals,run:(el,done)=>start(el,ch,done)})),true);

 const next=()=>CH.find(c=>!ss().ch[c.id])||CH[0];
 const feature=r=>{const s=ss(),nd=CH.filter(c=>s.ch[c.id]).length,nx=next();
  return `<a class="vfeat rv" href="#van-${nx.id}"><div class="vfa">${scene(nd>=4?"nay":nx.id==="s2"?"doiche":nx.id==="s3"?"lop":nx.id==="s4"?"duong":"suoi")}</div><div class="vfb"><span class="kick">${ic("flame",15)} Truyện tương tác lịch sử · Mới</span><h2>Người liên lạc nhỏ ở ATK</h2><p>${r==="cd"?"Mỗi lựa chọn rèn một phẩm chất: Dũng cảm, Trung thực, Nhân ái, Trách nhiệm. Bài học GDCD đặt trong câu chuyện có thật của quê hương.":"Nhập vai cậu bé Tòng hoặc cô bé Nhàn, đưa thư, giải mật mã, dạy chữ, ra mặt trận. 4 chương, nhiều kết cục."}</p><div class="vdots">${CH.map((c,k)=>`<i class="${s.ch[c.id]?"on":""}">${k+1}</i>`).join("")}</div><span class="btn tea">${ic("play",18)} ${nd===0?"Bắt đầu chương 1":nd>=4?"Chơi lại từ đầu":"Chơi tiếp chương "+(CH.indexOf(nx)+1)}</span></div></a>`};
 return{feature,scene,av,tot,VAL,CH,END,top,done:()=>CH.filter(c=>ss().ch[c.id]).length};
})();
window.Story=Story;
