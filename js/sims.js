/* Phòng thí nghiệm Mô phỏng Lịch sử – Địa lí (lớp 6–9) */
const Lab=(()=>{
const R=[];let cur=null,tm=[];
const add=o=>R.push(o);
const g=id=>document.getElementById(id);
const v=id=>+g(id).value;
const every=(fn,ms)=>{const id=setInterval(fn,ms);tm.push(id);return id};
const stop=()=>{tm.forEach(clearInterval);tm=[]};
const vn=(n,d=0)=>Number(n).toLocaleString("vi-VN",{maximumFractionDigits:d,minimumFractionDigits:d});
const sl=(id,lab,min,max,step,val,c)=>`<div class="ctl"><div class="ctl-h"><label for="${id}" style="margin:0;font-size:15px">${lab}</label><b id="${id}V"></b></div><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" style="--c:${c||"#f2b31b"}"></div>`;
const seg=(id,opts,on)=>`<div class="seg" id="${id}">${opts.map((o,i)=>`<button type="button" data-i="${i}" class="${i===on?"on":""}">${o}</button>`).join("")}</div>`;
const stat=(lab,id,c)=>`<div class="stat"><span>${lab}</span><b id="${id}" style="color:${c||"#fcd34d"}"></b></div>`;
const onR=(id,fmt,fn)=>{const e=g(id);const u=()=>{g(id+"V").textContent=fmt(+e.value);fn&&fn(+e.value)};e.addEventListener("input",u);u()};
const setR=(id,val)=>{g(id).value=val;g(id).dispatchEvent(new Event("input"))};
const onSeg=(id,fn)=>{const w=g(id);w.querySelectorAll("button").forEach(b=>b.onclick=()=>{w.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));fn(+b.dataset.i)})};
const setSeg=(id,i)=>g(id).querySelectorAll("button").forEach((x,j)=>x.classList.toggle("on",j===i));
const T=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||15}" text-anchor="${o.a||"start"}"${o.f?` style="fill:${o.f}"`:""}${o.w?` font-weight="${o.w}"`:""}>${t}</text>`;
const SV=(inner,defs="")=>`<svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet" role="img"><defs>${defs}<marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${inner}</svg>`;
const stars=n=>{let s=7,o="";for(let i=0;i<n;i++){s=s*16807%2147483647;const x=s%600;s=s*16807%2147483647;const y=s%420;o+=`<circle cx="${x}" cy="${y}" r="${i%5?0.8:1.4}" fill="#fff" opacity="${i%3?.35:.7}"/>`}return o};
const svgPt=(svg,e)=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())};

/* Bản đồ Việt Nam giản lược (lon, lat) */
const pj=(lo,la)=>[+(115+(lo-101.5)*25.6).toFixed(1),+(10+(23.6-la)*25.6).toFixed(1)];
const pts=a=>a.map(p=>pj(p[0],p[1]).join(",")).join(" ");
const VN=[[102.14,22.4],[102.5,22.7],[103,22.6],[103.5,22.6],[104,22.8],[104.6,22.85],[105.3,23.3],[105.9,22.9],[106.7,22.8],[106.6,22.3],[107,21.8],[107.4,21.6],[108,21.55],[107.6,21.2],[106.8,20.7],[106.5,20.2],[106,19.9],[105.8,19.2],[105.9,18.6],[106.4,18],[106.7,17.4],[107.2,16.8],[108.2,16.1],[108.7,15.4],[109,14.5],[109.2,13.5],[109.3,12.8],[109.2,12.2],[109,11.4],[108.6,11.1],[107.9,10.7],[107.2,10.4],[106.8,10.3],[106.6,9.6],[106.2,9.3],[105.4,8.6],[104.8,8.6],[104.8,9.2],[105,9.9],[104.5,10.4],[105.1,10.9],[105.8,11],[106.2,11.5],[106.5,11.9],[107.5,12.3],[107.5,13],[107.6,14],[107.4,14.6],[107.7,15.3],[107.2,15.8],[106.7,16.4],[106.2,17.2],[105.6,17.9],[105.1,18.4],[104.5,18.8],[104,19.2],[104.6,19.7],[104.1,20],[103.4,20.4],[103,20.7],[102.8,21.3],[102.2,21.6],[101.8,22]];
const ISL=()=>{const hs=pj(112,16.5),ts=pj(114,10);const dots=(c,k)=>[[0,0],[9,-6],[16,4],[5,10],[-8,6]].slice(0,k).map(d=>`<circle cx="${c[0]+d[0]}" cy="${c[1]+d[1]}" r="2.6" fill="#facc15"/>`).join("");
 return dots(hs,4)+T(hs[0]-14,hs[1]+28,"QĐ Hoàng Sa (Việt Nam)",{s:13,f:"#fde68a"})+dots(ts,5)+T(ts[0]-40,ts[1]+28,"QĐ Trường Sa (Việt Nam)",{s:13,f:"#fde68a"})+T(400,290,"BIỂN ĐÔNG",{s:18,f:"#5b7bb0",w:800})};
const VNbase=()=>`<rect width="600" height="420" fill="#070e1b"/>${stars(40)}<polygon points="${pts(VN)}" fill="#22314d" stroke="#3d5278" stroke-width="1.5"/>`;

/* ===== LỚP 6 ===== */
add({id:"6-1",g:"6",n:"6.1 Trái Đất & Mùa",sub:"Chuyển động của Trái Đất quanh Mặt Trời, độ nghiêng trục và hiện tượng ngày đêm dài ngắn",t:"Trái Đất quay quanh Mặt Trời và các mùa",d:"Kéo thanh ngày trong năm hoặc bấm Chạy quỹ đạo; chuyển sang Cận cảnh để thấy tia sáng chiếu thẳng góc.",
init(stage,panel){let view=0,run=null;
 g("stageTop").innerHTML=`<div class="row"><button class="lbtn blue" id="v0">Toàn cảnh quỹ đạo</button><button class="lbtn" id="v1">Cận cảnh Trái Đất</button><button class="lbtn hot" id="run61">▶ Chạy quỹ đạo</button></div>`;
 g("stageBot").innerHTML=`<div class="leg"><span><i style="background:#fcd34d"></i>Tia sáng Mặt Trời</span><span><i style="background:#ef4444"></i>Vĩ độ quan sát</span><span><i style="background:#22c55e"></i>Điểm chiếu thẳng góc</span><span><i style="background:#38bdf8"></i>Trục Trái Đất</span></div>`;
 panel.innerHTML=`<div class="pc"><h3>Điều khiển Trái Đất & mùa</h3>${sl("d61","Ngày trong năm",1,365,1,173)}<div class="seg" id="q61" style="margin:-4px 0 14px">${[[80,"21/3 Xuân"],[173,"22/6 Hạ"],[266,"23/9 Thu"],[356,"22/12 Đông"]].map(q=>`<button type="button" data-d="${q[0]}">${q[1]}</button>`).join("")}</div>${sl("l61","Vĩ độ quan sát",-66,66,1,21,"#22c55e")}${sl("t61","Góc nghiêng trục Trái Đất",0,45,0.5,23.5,"#38bdf8")}</div>
 <div class="stats">${stat("Bán cầu Bắc","nb61")}${stat("Bán cầu Nam","sb61","#7dd3fc")}${stat("Độ dài ban ngày","dl61")}${stat("Độ dài ban đêm","nl61","#7dd3fc")}</div><div class="expl" id="ex61"></div>`;
 const dt=d=>{const x=new Date(2026,0,d);return x.getDate()+"/"+(x.getMonth()+1)};
 const SN=["Mùa xuân","Mùa hạ (nóng)","Mùa thu","Mùa đông (lạnh)"];
 const sea=d=>d>=80&&d<173?0:d>=173&&d<266?1:d>=266&&d<356?2:3;
 const hm=h=>{const m=Math.round(h*60);return `${Math.floor(m/60)} giờ ${m%60} phút`};
 const draw=()=>{const d=v("d61"),phi=v("l61"),tl=v("t61"),dec=tl*Math.sin(2*Math.PI*(d-80)/365),rad=Math.PI/180;
  const x=-Math.tan(phi*rad)*Math.tan(dec*rad),dl=x>=1?0:x<=-1?24:24*Math.acos(x)/Math.PI;
  const s=sea(d);g("nb61").textContent=tl<1?"Không có mùa":SN[s];g("sb61").textContent=tl<1?"Không có mùa":SN[(s+2)%4];g("dl61").textContent=hm(dl);g("nl61").textContent=hm(24-dl);
  const lat=`${vn(Math.abs(dec),1)}°${dec>=0?"B":"N"}`;
  g("ex61").innerHTML=`<b>Giải thích hiện tượng:</b> `+(tl<1?"Khi trục không nghiêng, Mặt Trời luôn chiếu thẳng góc ở Xích đạo: không có mùa, ngày dài bằng đêm quanh năm.":Math.abs(dec)<1?`Mặt Trời chiếu thẳng góc gần Xích đạo (${lat}). Hai nửa cầu nhận ánh sáng như nhau, ngày dài gần bằng đêm ở mọi nơi.`:`Mặt Trời chiếu thẳng góc tại ${lat}. Nửa cầu ${dec>0?"Bắc":"Nam"} ngả về phía Mặt Trời nên nhận nhiều nhiệt và ánh sáng hơn, ngày dài hơn đêm; nửa cầu ${dec>0?"Nam":"Bắc"} ngả ra xa nên là mùa lạnh.`)+(dl===24?" Tại vĩ độ quan sát đang có ngày địa cực: Mặt Trời không lặn.":dl===0?" Tại vĩ độ quan sát đang có đêm địa cực.":"");
  let o=`<rect width="600" height="420" fill="#050b17"/>${stars(70)}`;
  if(view===0){const cx=300,cy=210,rx=235,ry=118;
   o+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#38bdf8" stroke-opacity=".55" stroke-width="1.5"/>`;
   [[80,"21/3","#22c55e"],[173,"22/6","#f97316"],[266,"23/9","#a3e635"],[356,"22/12","#38bdf8"]].forEach(q=>{const th=Math.PI+2*Math.PI*(q[0]-173)/365,c=Math.cos(th),n=Math.sin(th);o+=`<circle cx="${cx+rx*c}" cy="${cy+ry*n}" r="6" fill="${q[2]}"/>`+T(cx+(rx-58)*c,cy+(ry-30)*n+5,q[1],{s:14,a:"middle",f:q[2]})});
   const th=Math.PI+2*Math.PI*(d-173)/365,ex=cx+rx*Math.cos(th),ey=cy+ry*Math.sin(th),ang=Math.atan2(cy-ey,cx-ex)*180/Math.PI;
   o+=`<circle cx="${cx}" cy="${cy}" r="80" fill="#fcd34d" opacity=".08"/><circle cx="${cx}" cy="${cy}" r="62" fill="#fcd34d" opacity=".12"/><circle cx="${cx}" cy="${cy}" r="48" fill="url(#sun)"/>`;
   o+=`<line x1="${cx+(ex-cx)*.24}" y1="${cy+(ey-cy)*.24}" x2="${ex-(ex-cx)*.13}" y2="${ey-(ey-cy)*.13}" stroke="#fcd34d" stroke-width="2" stroke-dasharray="4 6"/>`;
   o+=`<g transform="translate(${ex.toFixed(1)},${ey.toFixed(1)})"><circle r="25" fill="#0f2547"/><g clip-path="url(#ec)"><rect x="0" y="-27" width="27" height="54" fill="#3b82f6" transform="rotate(${ang.toFixed(1)})"/></g><g transform="rotate(${tl})"><line x1="0" y1="-40" x2="0" y2="40" stroke="#38bdf8" stroke-width="2.5"/><line x1="-25" y1="0" x2="25" y2="0" stroke="#fff" stroke-opacity=".6"/><circle cx="${(25*Math.cos(phi*rad)).toFixed(1)}" cy="${(-25*Math.sin(phi*rad)).toFixed(1)}" r="4" fill="#ef4444"/></g></g>`+T(ex,ey-48,dt(d),{s:15,a:"middle",f:"#fde68a"});
   o+=T(18,396,"Trục Trái Đất luôn nghiêng và giữ nguyên hướng khi quay quanh Mặt Trời",{s:14,f:"#94a3bd"});
  }else{const cx=300,cy=215,Rr=150;
   for(let y=75;y<=355;y+=35){const dy=y-cy;if(Math.abs(dy)<Rr){const xe=cx+Math.sqrt(Rr*Rr-dy*dy);o+=`<line x1="592" y1="${y}" x2="${(xe+8).toFixed(1)}" y2="${y}" stroke="#fcd34d" stroke-width="2" marker-end="url(#ar)"/>`}}
   o+=`<circle cx="${cx}" cy="${cy}" r="${Rr}" fill="#1d4ed8"/><g transform="rotate(${dec.toFixed(2)} ${cx} ${cy})">`;
   const ln=(la,col,w,lab)=>{const y=cy-Rr*Math.sin(la*rad),hw=Rr*Math.cos(la*rad);return `<line x1="${cx-hw}" y1="${y}" x2="${cx+hw}" y2="${y}" stroke="${col}" stroke-width="${w}"${col==="#fff"?' stroke-dasharray="5 5"':""}/>`+(lab?T(cx-hw-6,y+5,lab,{s:13,a:"end",f:col==="#fff"?"#cbd5e1":col}):"")};
   o+=`<line x1="${cx}" y1="${cy-Rr-32}" x2="${cx}" y2="${cy+Rr+32}" stroke="#38bdf8" stroke-width="3"/>`+ln(0,"#e2e8f0",2,"Xích đạo");
   if(tl>=1)o+=ln(tl,"#fff",1.2,"Chí tuyến Bắc")+ln(-tl,"#fff",1.2,"Chí tuyến Nam")+ln(90-tl,"#fff",1.2,"")+ln(tl-90,"#fff",1.2,"");
   o+=ln(phi,"#ef4444",3,"")+T(cx,cy-Rr-38,"Cực Bắc",{s:14,a:"middle",f:"#7dd3fc"})+`</g>`;
   o+=`<path d="M${cx} ${cy-Rr} A${Rr} ${Rr} 0 0 0 ${cx} ${cy+Rr} Z" fill="#020617" opacity=".62"/>`+T(cx-75,cy+Rr+30,"Đêm",{s:16,a:"middle",f:"#94a3bd"})+T(cx+75,cy+Rr+30,"Ngày",{s:16,a:"middle",f:"#fde68a"});
   o+=`<circle cx="${cx+Rr}" cy="${cy}" r="7" fill="#22c55e" stroke="#fff" stroke-width="2"/>`+T(cx+Rr+12,cy-14,"Thẳng góc: "+lat,{s:14,f:"#86efac"});
  }
  stage.innerHTML=SV(o,`<radialGradient id="sun"><stop offset="0" stop-color="#fffbe0"/><stop offset=".6" stop-color="#fcd34d"/><stop offset="1" stop-color="#f59e0b"/></radialGradient><clipPath id="ec"><circle r="25"/></clipPath>`)};
 onR("d61",d=>`Ngày ${d} (${dt(d)})`,draw);onR("l61",x=>`${Math.abs(x)}°${x>=0?"B":"N"}`,draw);onR("t61",x=>vn(x,1)+"°",draw);
 g("q61").querySelectorAll("button").forEach(b=>b.onclick=()=>setR("d61",b.dataset.d));
 const sv=i=>{view=i;g("v0").classList.toggle("blue",i===0);g("v1").classList.toggle("blue",i===1);draw()};g("v0").onclick=()=>sv(0);g("v1").onclick=()=>sv(1);
 g("run61").onclick=()=>{if(run){clearInterval(run);run=null;g("run61").textContent="▶ Chạy quỹ đạo";return}g("run61").textContent="❚❚ Tạm dừng";run=every(()=>{let d=v("d61")+2;if(d>365)d-=365;setR("d61",d)},60)};
}});

const CL=[["Hà Nội",[16.4,17,20.2,23.7,27.3,28.8,28.9,28.2,27.2,24.6,21.4,18.2],[18,26,44,90,188,240,288,318,265,130,43,23],"Nhiệt đới gió mùa, có mùa đông lạnh"],
["Thái Nguyên",[15.8,16.9,19.8,23.5,27.2,28.6,28.7,28.2,27.2,24.6,21.2,17.6],[25,35,60,120,230,300,350,360,250,140,50,20],"Nhiệt đới gió mùa, có mùa đông lạnh"],
["TP. Hồ Chí Minh",[25.8,26.7,27.9,28.9,28.3,27.5,27.1,27.1,26.8,26.7,26.4,25.7],[14,4,12,42,220,331,313,268,334,268,115,56],"Cận xích đạo: nóng quanh năm, hai mùa mưa – khô rõ rệt"],
["Sa Pa",[8.6,10,13.6,16.8,18.8,19.6,19.8,19.6,18.4,16.1,12.7,9.8],[63,87,110,203,343,432,460,454,312,215,98,51],"Nhiệt đới gió mùa vùng núi cao, mát mẻ quanh năm"]];
add({id:"6-2",g:"6",n:"6.2 Biểu đồ & Khí hậu",sub:"Đọc biểu đồ nhiệt độ và lượng mưa của các trạm khí tượng",t:"Biểu đồ nhiệt độ – lượng mưa",d:"Chọn trạm khí tượng để so sánh; cột xanh là lượng mưa, đường cam là nhiệt độ.",
init(stage,panel){let k=1,qi=0;
 g("stageBot").innerHTML=`<div class="leg"><span><i style="background:#38bdf8"></i>Lượng mưa (mm)</span><span><i style="background:#f97316"></i>Nhiệt độ (°C)</span><span>Số liệu trung bình nhiều năm, làm tròn</span></div>`;
 panel.innerHTML=`<div class="pc"><h3>Chọn trạm khí tượng</h3>${seg("s62",CL.map(c=>c[0]),k)}</div><div class="stats">${stat("Nhiệt độ TB năm","a62")}${stat("Biên độ nhiệt năm","b62")}${stat("Tổng lượng mưa năm","c62","#7dd3fc")}${stat("Mùa mưa (≥ 100 mm)","m62","#7dd3fc")}</div><div class="expl" id="k62"></div><div class="pc"><h3>Thử thách đọc biểu đồ</h3><p id="qq62"></p><div class="seg" id="qa62"></div><p class="fb" id="qf62" style="color:#cbd5e1"></p></div>`;
 const QS=[["Tháng nào có lượng mưa lớn nhất?",c=>c[2].indexOf(Math.max(...c[2]))],["Tháng nào có nhiệt độ cao nhất?",c=>c[1].indexOf(Math.max(...c[1]))],["Tháng nào lạnh nhất?",c=>c[1].indexOf(Math.min(...c[1]))]];
 const quiz=()=>{const c=CL[k],q=QS[qi%3],a=q[1](c);const o=[a,(a+4)%12,(a+8)%12].sort((x,y)=>x-y);g("qq62").textContent=q[0];g("qf62").textContent="";g("qa62").innerHTML=o.map(m=>`<button type="button" data-m="${m}">Tháng ${m+1}</button>`).join("");
  g("qa62").querySelectorAll("button").forEach(b=>b.onclick=()=>{const ok=+b.dataset.m===a;b.classList.add("on");g("qf62").textContent=ok?"Chính xác! Bấm câu tiếp theo.":`Chưa đúng: đáp án là tháng ${a+1}.`;if(ok){qi++;setTimeout(quiz,1300)}})};
 const draw=()=>{const c=CL[k],x0=62,x1=538,y0=36,y1=360,bw=(x1-x0)/12,yr=r=>y1-r/500*(y1-y0),yt=t=>y1-t/35*(y1-y0);
  let o=`<rect width="600" height="420" fill="#070e1b"/>`;
  for(let r=0;r<=500;r+=100)o+=`<line x1="${x0}" y1="${yr(r)}" x2="${x1}" y2="${yr(r)}" stroke="#22314d"/>`+T(x0-8,yr(r)+5,r,{s:13,a:"end",f:"#7dd3fc"});
  [0,10,20,30].forEach(t=>o+=T(x1+8,yt(t)+5,t,{s:13,f:"#fdba74"}));
  o+=T(x0-8,y0-14,"mm",{s:13,a:"end",f:"#7dd3fc"})+T(x1+8,y0-14,"°C",{s:13,f:"#fdba74"});
  c[2].forEach((r,i)=>{o+=`<rect x="${x0+i*bw+bw*.16}" y="${yr(r)}" width="${bw*.68}" height="${y1-yr(r)}" rx="3" fill="#38bdf8" opacity="${r>=100?1:.55}"/>`+T(x0+i*bw+bw/2,y1+22,"T"+(i+1),{s:13,a:"middle",f:"#94a3bd"})});
  o+=`<polyline points="${c[1].map((t,i)=>`${x0+i*bw+bw/2},${yt(t)}`).join(" ")}" fill="none" stroke="#f97316" stroke-width="3"/>`+c[1].map((t,i)=>`<circle cx="${x0+i*bw+bw/2}" cy="${yt(t)}" r="4.5" fill="#f97316" stroke="#070e1b" stroke-width="2"/>`).join("");
  o+=T(x0+8,y0+4,"Trạm "+c[0],{s:17,f:"#fff"});
  stage.innerHTML=SV(o);
  const avg=c[1].reduce((a,b)=>a+b,0)/12,tot=c[2].reduce((a,b)=>a+b,0),wet=c[2].map((r,i)=>r>=100?i+1:0).filter(Boolean);
  g("a62").textContent=vn(avg,1)+" °C";g("b62").textContent=vn(Math.max(...c[1])-Math.min(...c[1]),1)+" °C";g("c62").textContent=vn(tot)+" mm";g("m62").textContent=wet.length?`Tháng ${wet[0]} – ${wet[wet.length-1]}`:"Không rõ";
  g("k62").innerHTML=`<b>Kiểu khí hậu:</b> ${c[3]}. ${avg>=24&&Math.max(...c[1])-Math.min(...c[1])<5?"Biên độ nhiệt nhỏ, nhiệt độ cao quanh năm.":"Biên độ nhiệt lớn: mùa hạ nóng, mùa đông lạnh."}`;quiz()};
 onSeg("s62",i=>{k=i;draw()});draw();
}});

add({id:"6-3",g:"6",n:"6.3 Núi lửa, Động đất & Địa hình",sub:"Nội lực tạo nên núi lửa, động đất và các dạng địa hình",t:"Núi lửa, động đất và phân loại núi",d:"Chọn hiện tượng, kéo thanh điều khiển để quan sát sự thay đổi.",
init(stage,panel){let m=0,ph=0;
 panel.innerHTML=`<div class="pc"><h3>Chọn hiện tượng</h3>${seg("m63",["Núi lửa","Động đất","Độ cao núi"],0)}</div><div class="pc" id="c63"></div><div class="expl" id="e63"></div>`;
 const build=()=>{const c=g("c63");
  if(m===0){c.innerHTML=`<h3>Lò magma</h3>${sl("p63","Áp suất magma",0,100,1,45,"#f97316")}<div class="stats">${stat("Trạng thái","s63","#fb923c")}${stat("Nhiệt độ dung nham","t63")}</div>`;onR("p63",x=>x+"%",draw)}
  if(m===1){c.innerHTML=`<h3>Trận động đất</h3>${sl("p63","Độ lớn (thang Rích-te)",1,9,0.1,5.5,"#ef4444")}<div class="stats">${stat("Mức độ","s63","#f87171")}${stat("Năng lượng so với trận 5 độ","t63")}</div>`;onR("p63",x=>vn(x,1)+" độ",draw)}
  if(m===2){c.innerHTML=`<h3>Đo độ cao</h3>${sl("p63","Độ cao đỉnh núi (so với mực nước biển)",100,3200,10,1590,"#22c55e")}${sl("b63","Độ cao chân núi",0,1500,10,100,"#38bdf8")}<div class="stats">${stat("Độ cao tương đối","s63","#86efac")}${stat("Phân loại","t63")}</div>`;onR("b63",x=>vn(x)+" m",draw);onR("p63",x=>vn(x)+" m",draw)}};
 const draw=()=>{const p=v("p63");let o="";
  if(m===0){const er=p>=70;g("s63").textContent=p<40?"Núi lửa đang ngủ":er?"Đang phun trào":"Hoạt động, có dấu hiệu";g("t63").textContent="Khoảng 900 – 1 200 °C";
   g("e63").innerHTML=`<b>Cấu tạo:</b> lò magma ở sâu, ống phun dẫn magma lên miệng núi lửa. <b>Tác hại:</b> phá hủy nhà cửa, ô nhiễm không khí. <b>Lợi ích:</b> đất badan màu mỡ, khoáng sản, du lịch, năng lượng địa nhiệt.`;
   o=`<rect width="600" height="420" fill="${er?"#1c0f0a":"#0a1424"}"/><rect y="290" width="600" height="130" fill="#3b2a1e"/><rect y="350" width="600" height="70" fill="#2a1d14"/>`;
   const hot=`rgb(${200+p/2|0},${60+p|0},20)`;
   o+=`<ellipse cx="300" cy="372" rx="${90+p/4}" ry="32" fill="${hot}"/><rect x="292" y="128" width="16" height="246" fill="${hot}" opacity="${.35+p/160}"/>`;
   o+=`<path d="M150 292 L282 122 L318 122 L450 292 Z" fill="#57534e"/><path d="M282 122 L318 122 L450 292 L380 292Z" fill="#44403c"/><rect x="292" y="122" width="16" height="170" fill="${hot}" opacity="${.35+p/160}"/>`;
   if(er){const f=1+(ph%6)/40;o+=`<path d="M284 124 Q250 190 232 292 L262 292 Q276 200 296 126Z" fill="#f97316" opacity=".9"/><path d="M316 124 Q350 200 372 292 L402 292 Q370 190 318 124Z" fill="#ea580c" opacity=".9"/>`+[[300,80,38],[262,58,30],[340,52,34],[300,28,30],[230,30,22],[372,20,22]].map(c=>`<circle cx="${c[0]}" cy="${c[1]*f}" r="${c[2]*f}" fill="#57534e" opacity=".85"/>`).join("")+[[255,96],[352,100],[226,130],[380,140]].map((c,i)=>`<circle cx="${c[0]+(ph%4)*(i%2?3:-3)}" cy="${c[1]}" r="5" fill="#f97316"/>`).join("")}
   else if(p>=40)o+=`<path d="M300 116 q-10 -20 4 -38 q14 -18 -2 -36" fill="none" stroke="#a8a29e" stroke-width="6" opacity=".6"/>`;
   o+=`<line x1="320" y1="120" x2="470" y2="${er?150:110}" stroke="#cbd5e1"/>`+T(474,(er?150:110)+5,"Miệng núi lửa",{s:15})+`<line x1="308" y1="230" x2="470" y2="230" stroke="#cbd5e1"/>`+T(474,235,"Ống phun",{s:15})+`<line x1="${390+p/4}" y1="372" x2="470" y2="372" stroke="#cbd5e1"/>`+T(474,377,"Lò magma",{s:15})}
  if(m===1){const lv=p<3?["Rất nhẹ","Hầu như không cảm nhận được."]:p<5?["Nhẹ","Đồ vật rung nhẹ, ít gây hại."]:p<6?["Trung bình","Có thể làm nứt tường nhà yếu."]:p<7?["Mạnh","Gây hư hại trong phạm vi hẹp."]:p<8?["Rất mạnh","Phá hủy nghiêm trọng trên diện rộng."]:["Thảm họa","Tàn phá khủng khiếp, có thể gây sóng thần."];
   g("s63").textContent=lv[0];const e=Math.pow(31.6,p-5);g("t63").textContent=e>=1?"Gấp khoảng "+vn(e,e<10?1:0)+" lần":"Bằng khoảng 1/"+vn(1/e)+" lần";
   g("e63").innerHTML=`<b>${lv[0]}:</b> ${lv[1]} Mỗi khi tăng 1 độ Rích-te, năng lượng giải phóng tăng khoảng 32 lần. <b>Phòng tránh:</b> trú dưới gầm bàn chắc chắn, tránh xa cửa kính, ra chỗ trống khi rung ngừng.`;
   const sh=Math.max(0,p-3)*1.6*Math.sin(ph);
   o=`<rect width="600" height="420" fill="#0a1424"/><rect y="180" width="600" height="240" fill="#3b2a1e"/><rect y="270" width="600" height="150" fill="#2a1d14"/>`;
   for(let i=1;i<=Math.ceil(p);i++){const r=((i*26+ph*6)%(Math.ceil(p)*26+20));o+=`<circle cx="300" cy="330" r="${r}" fill="none" stroke="#f87171" stroke-width="2" opacity="${Math.max(0,.9-r/(Math.ceil(p)*26+20))}"/>`}
   [[110,0],[190,1],[410,1],[490,0]].forEach((h,i)=>{o+=`<g transform="translate(${h[0]} 180) rotate(${(i%2?sh:-sh).toFixed(1)})"><rect x="-22" y="-40" width="44" height="40" fill="${h[1]?"#e8d3a8":"#cbd5e1"}"/><path d="M-28 -40 L0 -64 L28 -40Z" fill="#b8322a"/><rect x="-6" y="-20" width="12" height="20" fill="#475569"/></g>`});
   o+=`<path d="M300 330 L306 318 L300 306" stroke="#facc15" fill="none" stroke-width="3"/><circle cx="300" cy="330" r="9" fill="#facc15"/><line x1="300" y1="322" x2="300" y2="186" stroke="#facc15" stroke-dasharray="5 5"/><circle cx="300" cy="180" r="7" fill="#ef4444" stroke="#fff" stroke-width="2"/>`+T(312,174,"Chấn tâm",{s:15})+T(316,352,"Chấn tiêu (lò động đất)",{s:15})}
  if(m===2){const b=v("b63"),pk=Math.max(p,b+10),rel=pk-b,y=h=>370-h*.095;
   g("s63").textContent=vn(rel)+" m";const cls=rel<200?"Đồi":pk<1000?"Núi thấp":pk<2000?"Núi trung bình":"Núi cao";g("t63").textContent=cls;
   g("e63").innerHTML=`<b>Độ cao tuyệt đối</b> tính từ mực nước biển; <b>độ cao tương đối</b> tính từ chân núi. Đồi có độ cao tương đối dưới 200 m. Núi cao trên 500 m so với mực nước biển: thấp dưới 1 000 m, trung bình 1 000 – 2 000 m, cao từ 2 000 m. Phan-xi-păng cao 3 143 m; dãy Tam Đảo ở Thái Nguyên cao khoảng 1 590 m.`;
   o=`<rect width="600" height="420" fill="#0a1a2e"/><rect y="370" width="600" height="50" fill="#1d4ed8"/>`+T(14,398,"Mực nước biển 0 m",{s:13,f:"#bfdbfe"});
   o+=`<rect x="0" y="${y(b)}" width="600" height="${370-y(b)}" fill="#365314"/><path d="M150 ${y(b)} C230 ${y(b)} 260 ${y(pk)} 300 ${y(pk)} C340 ${y(pk)} 370 ${y(b)} 450 ${y(b)}Z" fill="#4d7c0f"/><path d="M300 ${y(pk)} C340 ${y(pk)} 370 ${y(b)} 450 ${y(b)} L300 ${y(b)}Z" fill="#3f6212"/>`;
   if(pk>=2000)o+=`<path d="M282 ${y(pk)+10} Q300 ${y(pk)-2} 318 ${y(pk)+10} L300 ${y(pk)+24}Z" fill="#f1f5f9"/>`;
   o+=`<line x1="${y(3143)>0?40:40}" y1="${y(3143)}" x2="560" y2="${y(3143)}" stroke="#64748b" stroke-dasharray="4 6"/>`+T(556,y(3143)-6,"Phan-xi-păng 3 143 m",{s:13,a:"end",f:"#94a3bd"});
   o+=`<line x1="480" y1="370" x2="480" y2="${y(pk)}" stroke="#facc15" stroke-width="2.5" marker-start="url(#ar)" marker-end="url(#ar)"/><line x1="300" y1="${y(pk)}" x2="486" y2="${y(pk)}" stroke="#facc15" stroke-dasharray="3 4"/>`+T(490,(370+y(pk))/2,"Tuyệt đối",{s:14,f:"#fde68a"})+T(490,(370+y(pk))/2+18,vn(pk)+" m",{s:14,f:"#fde68a"});
   o+=`<line x1="120" y1="${y(b)}" x2="120" y2="${y(pk)}" stroke="#86efac" stroke-width="2.5" marker-start="url(#ar)" marker-end="url(#ar)"/><line x1="114" y1="${y(pk)}" x2="300" y2="${y(pk)}" stroke="#86efac" stroke-dasharray="3 4"/>`+T(112,(y(b)+y(pk))/2,"Tương đối",{s:14,a:"end",f:"#86efac"})+T(112,(y(b)+y(pk))/2+18,vn(rel)+" m",{s:14,a:"end",f:"#86efac"});
   o+=T(300,y(pk)-12,cls,{s:16,a:"middle",f:"#fff"})}
  stage.innerHTML=SV(o)};
 onSeg("m63",i=>{m=i;build()});build();every(()=>{if(m<2&&v("p63")>=(m?3:70)){ph++;draw()}},120);
}});

const LY=[["Vỏ Trái Đất","#a16207",190,182,"5 – 70 km","Rắn chắc","Tăng dần theo độ sâu, tối đa khoảng 1 000 °C","Mỏng nhất nhưng quan trọng nhất: nơi tồn tại sự sống và mọi hoạt động của con người."],
["Man-ti","#ea580c",182,108,"Gần 3 000 km","Quánh dẻo ở trên, rắn ở dưới","Khoảng 1 500 – 3 700 °C","Chiếm phần lớn thể tích Trái Đất; vật chất quánh dẻo chuyển động làm các mảng kiến tạo dịch chuyển."],
["Nhân ngoài","#f59e0b",108,56,"Khoảng 2 200 km","Lỏng","Khoảng 5 000 °C","Kim loại lỏng (sắt, niken) chuyển động tạo ra từ trường của Trái Đất."],
["Nhân trong","#fde047",56,0,"Bán kính khoảng 1 200 km","Rắn","Cao nhất, khoảng 5 000 °C trở lên","Chịu áp suất cực lớn nên vẫn ở trạng thái rắn dù rất nóng."]];
add({id:"6-4",g:"6",n:"6.4 Cấu tạo Trái Đất & Địa mảng",sub:"Các lớp cấu tạo bên trong Trái Đất và sự dịch chuyển của các mảng kiến tạo",t:"Cấu tạo bên trong Trái Đất",d:"Bấm vào từng lớp để xem đặc điểm; chuyển sang Địa mảng để quan sát hai mảng xô vào hoặc tách xa nhau.",
init(stage,panel){let m=0,sel=0,k=0,run=null;
 panel.innerHTML=`<div class="pc"><h3>Chế độ</h3>${seg("m64",["Cấu tạo bên trong","Địa mảng"],0)}</div><div id="c64"></div>`;
 const build=()=>{if(run){clearInterval(run);run=null}
  if(m===0){g("stageTop").innerHTML="";g("c64").innerHTML=`<div class="pc"><h3>Chọn lớp</h3>${seg("l64",LY.map(l=>l[0]),sel)}</div><div class="pc"><h3 id="n64" style="color:#fcd34d"></h3><div class="stats">${stat("Độ dày","a64")}${stat("Trạng thái","b64","#7dd3fc")}</div><p style="margin-top:8px" id="c64t"></p><p id="d64" style="color:#94a3bd"></p></div>`;onSeg("l64",i=>{sel=i;draw()})}
  else{g("stageTop").innerHTML=`<div class="row"><button class="lbtn hot" id="r64">▶ Chạy mô phỏng</button></div>`;g("c64").innerHTML=`<div class="pc"><h3>Kiểu chuyển động</h3>${seg("k64",["Xô vào nhau","Tách xa nhau"],k)}<div style="height:12px"></div>${sl("t64","Thời gian địa chất",0,100,1,40,"#f97316")}</div><div class="expl" id="e64"></div>`;
   onSeg("k64",i=>{k=i;draw()});onR("t64",x=>vn(x)+" triệu năm",draw);
   g("r64").onclick=()=>{if(run){clearInterval(run);run=null;g("r64").textContent="▶ Chạy mô phỏng";return}if(v("t64")>=100)setR("t64",0);g("r64").textContent="❚❚ Tạm dừng";run=every(()=>{const t=v("t64")+1;setR("t64",t);if(t>=100){clearInterval(run);run=null;g("r64").textContent="▶ Chạy lại"}},70)}}
  draw()};
 const draw=()=>{let o=`<rect width="600" height="420" fill="#070e1b"/>${stars(30)}`;
  if(m===0){const cx=215,cy=210,L=LY[sel];
   LY.forEach((l,i)=>{o+=`<circle cx="${cx}" cy="${cy}" r="${l[2]}" fill="${l[1]}" stroke="${i===sel?"#fff":"#0008"}" stroke-width="${i===sel?4:1}" data-l="${i}" style="cursor:pointer"/>`});
   o+=`<path d="M${cx} ${cy} L${cx+190} ${cy} A190 190 0 0 0 ${cx} ${cy-190}Z" fill="#070e1b" opacity=".001"/>`;
   const ly=[40,120,200,280];LY.forEach((l,i)=>{const r=(l[2]+l[3])/2,ang=-55+i*0,px=cx+r*Math.cos((-30+i*20)*Math.PI/180),py=cy+r*Math.sin((-30+i*20)*Math.PI/180);o+=`<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="440" y2="${ly[i]+80}" stroke="${i===sel?"#fff":"#64748b"}"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.5" fill="#fff"/>`+T(446,ly[i]+85,l[0],{s:16,f:i===sel?"#fcd34d":"#e6edf7"})});
   g("n64").textContent=L[0];g("a64").textContent=L[4];g("b64").textContent=L[5];g("c64t").textContent="Nhiệt độ: "+L[6];g("d64").textContent=L[7]}
  else{const t=v("t64"),cx=300;
   if(k===0){const h=t*1.5,sh=t*.6;
    o+=`<rect y="250" width="600" height="170" fill="#9a3412"/>`+T(300,400,"Man-ti (quánh dẻo)",{s:14,a:"middle",f:"#fed7aa"});
    o+=`<rect x="${20+sh}" y="200" width="${280-sh}" height="50" fill="#a16207"/><rect x="300" y="200" width="${280-sh}" height="50" fill="#78716c"/>`;
    o+=`<path d="M${200} 200 C 250 200 ${270} ${200-h} ${300} ${200-h} C ${330} ${200-h} ${350} 200 ${400} 200Z" fill="#57534e"/>`;
    if(h>60)o+=`<path d="M${300-12} ${200-h+10} L300 ${200-h} L${312} ${200-h+10}Z" fill="#f1f5f9"/>`;
    o+=`<line x1="${70+sh}" y1="170" x2="${170+sh}" y2="170" stroke="#facc15" stroke-width="4" marker-end="url(#ar)"/><line x1="${530-sh}" y1="170" x2="${430-sh}" y2="170" stroke="#facc15" stroke-width="4" marker-end="url(#ar)"/>`+T(120+sh,158,"Mảng Ấn Độ",{s:14,a:"middle"})+T(480-sh,158,"Mảng Á – Âu",{s:14,a:"middle"});
    g("e64").innerHTML=`<b>Hai mảng xô vào nhau:</b> lớp đá bị nén ép, uốn nếp và đẩy lên cao thành núi; thường kèm động đất. Ví dụ: mảng Ấn Độ xô vào mảng Á – Âu tạo nên dãy Hi-ma-lay-a. Sau ${vn(t)} triệu năm, núi cao khoảng ${vn(t*90)} m (mô phỏng).`}
   else{const gap=t*1.1;
    o+=`<rect width="600" height="200" fill="#0c2a44" y="60"/><rect y="250" width="600" height="170" fill="#9a3412"/>`+T(300,400,"Man-ti",{s:14,a:"middle",f:"#fed7aa"});
    o+=`<rect x="0" y="200" width="${300-gap}" height="50" fill="#475569"/><rect x="${300+gap}" y="200" width="${300-gap}" height="50" fill="#475569"/>`;
    o+=`<path d="M${300-gap} 250 Q300 ${215-t*.3} ${300+gap} 250Z" fill="#ef4444"/><path d="M${300-gap-30} 200 Q300 ${185-t*.35} ${300+gap+30} 200Z" fill="#64748b"/>`;
    o+=`<line x1="${230-gap}" y1="230" x2="${130-gap}" y2="230" stroke="#facc15" stroke-width="4" marker-end="url(#ar)"/><line x1="${370+gap}" y1="230" x2="${470+gap}" y2="230" stroke="#facc15" stroke-width="4" marker-end="url(#ar)"/>`+[0,1,2].map(i=>`<path d="M${290+i*10} 330 q-6 -30 0 -60" stroke="#fdba74" fill="none" stroke-width="2"/>`).join("")+T(300,90,"Đại dương",{s:15,a:"middle",f:"#7dd3fc"});
    g("e64").innerHTML=`<b>Hai mảng tách xa nhau:</b> magma từ man-ti trào lên lấp chỗ trống, nguội lại thành vỏ mới và tạo thành dãy núi ngầm (sống núi giữa đại dương). Ví dụ: sống núi giữa Đại Tây Dương; Đại Tây Dương rộng thêm vài cm mỗi năm.`}}
  stage.innerHTML=SV(o);
  if(m===0)stage.querySelectorAll("[data-l]").forEach(c=>c.addEventListener("click",e=>{e.stopPropagation();sel=+c.dataset.l;setSeg("l64",sel);draw()}))};
 onSeg("m64",i=>{m=i;build()});build();
}});

add({id:"6-5",g:"6",n:"6.5 Vòng tuần hoàn lớn của nước",sub:"Nước chuyển động liên tục giữa biển, không khí và đất liền",t:"Vòng tuần hoàn của nước",d:"Chọn vòng tuần hoàn lớn hoặc nhỏ, bấm vào từng giai đoạn để xem giải thích.",
init(stage,panel){let big=1,st5=0,t=0;
 const ST=[["Bốc hơi","Nắng làm nước biển, sông, hồ nóng lên và bốc hơi thành hơi nước bay lên cao."],["Ngưng tụ","Lên cao, hơi nước gặp lạnh ngưng tụ thành các hạt nước nhỏ li ti, tạo thành mây."],["Gió đưa mây","Gió thổi mây từ biển vào sâu trong đất liền."],["Mưa","Hạt nước trong mây lớn dần, nặng và rơi xuống thành mưa (hoặc tuyết)."],["Dòng chảy","Nước mưa chảy thành sông, suối hoặc thấm xuống thành nước ngầm rồi đổ về biển."]];
 panel.innerHTML=`<div class="pc"><h3>Loại vòng tuần hoàn</h3>${seg("b65",["Vòng tuần hoàn nhỏ","Vòng tuần hoàn lớn"],1)}<div style="height:12px"></div>${sl("t65","Nhiệt độ không khí",10,40,1,28,"#f97316")}</div><div class="pc"><h3>Các giai đoạn</h3><div class="seg" id="s65"></div></div><div class="expl" id="e65"></div><div class="stats">${stat("Tốc độ bốc hơi","v65")}${stat("Số giai đoạn","n65","#7dd3fc")}</div>`;
 const P1="M150 330 C150 260 150 190 160 120 C230 108 330 100 410 110 C430 150 440 200 450 250 C400 280 330 300 230 335",P0="M150 330 C150 260 150 190 160 120 C190 120 220 130 230 140 C232 200 230 260 228 330";
 const sts=()=>big?[0,1,2,3,4]:[0,1,3];
 const seg5=()=>{g("s65").innerHTML=sts().map((i,j)=>`<button type="button" data-i="${i}" class="${i===st5?"on":""}">${j+1}. ${ST[i][0]}</button>`).join("");g("s65").querySelectorAll("button").forEach(b=>b.onclick=()=>{st5=+b.dataset.i;seg5();text()})};
 const text=()=>{g("e65").innerHTML=`<b>${ST[st5][0]}:</b> ${ST[st5][1]} `+(big?"<br><b>Vòng lớn:</b> nước đi từ biển vào đất liền rồi quay về biển.":"<br><b>Vòng nhỏ:</b> nước bốc hơi từ biển rồi mưa ngay xuống biển.");g("n65").textContent=sts().length};
 const draw=()=>{const temp=v("t65"),sp=temp/28;t+=sp*0.004;
  let o=`<rect width="600" height="420" fill="url(#sky5)"/><circle cx="62" cy="62" r="${26+temp/4}" fill="#fcd34d"/><circle cx="62" cy="62" r="${40+temp/3}" fill="#fcd34d" opacity=".15"/>`;
  o+=`<path d="M0 330 Q120 320 250 334 L250 420 L0 420Z" fill="#1d4ed8"/><path d="M240 336 C300 300 340 250 400 200 L470 140 L520 190 C560 230 590 250 600 260 L600 420 L240 420Z" fill="#4d7c0f"/><path d="M470 140 L520 190 L600 260 L600 420 L470 420Z" fill="#3f6212"/><path d="M456 154 L470 140 L486 156 L470 168Z" fill="#f1f5f9"/>`;
  o+=`<path d="M450 252 C400 280 330 300 248 336" stroke="#38bdf8" stroke-width="6" fill="none" opacity="${big?.9:.25}"/><path d="M560 380 C480 380 360 370 260 372" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="6 6" fill="none" opacity="${big?.8:.2}"/>`;
  const cl=(x,y,s,dark)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="46" ry="22" fill="${dark?"#94a3b8":"#e2e8f0"}"/><circle cx="-18" cy="-12" r="20" fill="${dark?"#94a3b8":"#e2e8f0"}"/><circle cx="14" cy="-16" r="24" fill="${dark?"#94a3b8":"#f1f5f9"}"/></g>`;
  o+=cl(170,115,1,0);if(big)o+=cl(420,100,1.1,1);
  const rx=big?430:225,ry=big?140:150;for(let i=0;i<9;i++){const y=ry+((t*900+i*22)%110);o+=`<line x1="${rx-30+i*8}" y1="${y}" x2="${rx-34+i*8}" y2="${y+10}" stroke="#bfdbfe" stroke-width="2"/>`}
  o+=`<path id="pp" d="${big?P1:P0}" fill="none" stroke="#fde68a" stroke-width="1.5" stroke-dasharray="3 7" opacity=".6"/>`;
  stage.innerHTML=SV(o+`<g id="dots"></g>`+(big?T(400,410,"Nước ngầm",{s:13,f:"#bae6fd"})+T(320,296,"Sông",{s:14,f:"#bae6fd"}):"")+T(20,410,"Biển",{s:15,f:"#bfdbfe"})+T(110,230,"Bốc hơi",{s:14,a:"end",f:"#fde68a"})+(big?T(300,78,"Gió đưa mây vào đất liền →",{s:14,a:"middle",f:"#fde68a"}):""),`<linearGradient id="sky5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c4a6e"/><stop offset="1" stop-color="#155e75"/></linearGradient>`);
  const p=stage.querySelector("#pp"),L=p.getTotalLength();let d="";for(let i=0;i<14;i++){const q=p.getPointAtLength(((t+i/14)%1)*L);d+=`<circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="5" fill="#7dd3fc" stroke="#fff" stroke-width="1.5"/>`}stage.querySelector("#dots").innerHTML=d;
  g("v65").textContent=temp<18?"Chậm":temp<30?"Trung bình":"Nhanh"};
 onSeg("b65",i=>{big=i;if(!big&&(st5===2||st5===4))st5=0;seg5();text();draw()});onR("t65",x=>x+" °C");seg5();text();draw();every(draw,60);
}});

/* ===== LỚP 7 ===== */
const BI={ice:["Hoang mạc băng giá","#e2e8f0","Băng tuyết phủ quanh năm, gần như không có thực vật.","Châu Nam Cực, đảo Grơn-len"],tun:["Đài nguyên","#a8a29e","Mùa hạ ngắn, chỉ có rêu, địa y, cây bụi thấp.","Bắc Ca-na-đa, bắc LB Nga"],tai:["Rừng lá kim","#166534","Mùa đông dài, lạnh; rừng thông, linh sam.","Xi-bia (LB Nga), Ca-na-đa"],brd:["Rừng lá rộng ôn đới","#15803d","Khí hậu ôn hòa 4 mùa rõ rệt, rừng lá rộng rụng lá theo mùa.","Tây và Trung Âu, đông Hoa Kỳ"],stp:["Thảo nguyên","#a3a33a","Mưa ít, chủ yếu cỏ, cây bụi thưa.","Trung Á, đồng bằng Bắc Mỹ"],med:["Rừng cây bụi lá cứng","#65a30d","Hạ khô nóng, đông mưa; cây ô liu, cây bụi lá cứng.","Ven Địa Trung Hải"],des:["Hoang mạc","#d6a65a","Rất khô, lượng mưa dưới 250 mm, cây chịu hạn như xương rồng.","Xa-ha-ra, A-ta-ca-ma"],sav:["Xa van","#ca8a04","Có mùa khô kéo dài, đồng cỏ cao xen cây bụi, cây keo.","Đông Phi, Bra-xin"],trf:["Rừng nhiệt đới","#16a34a","Nóng, mưa theo mùa; rừng rậm nhiều tầng.","Việt Nam, Đông Nam Á, Ấn Độ"],rain:["Rừng mưa nhiệt đới","#14532d","Nóng ẩm quanh năm, mưa nhiều, rừng rậm xanh quanh năm.","Lưu vực A-ma-dôn, Công-gô"]};
add({id:"7-1",g:"7",n:"7.1 Đới cảnh quan thế giới",sub:"Tác động của vĩ độ, khoảng cách tới biển và dòng biển tới thảm thực vật",t:"Đới cảnh quan và nhân tố phân hóa khí hậu",d:"Bấm vào đất liền để di chuyển trạm khảo sát, bấm vào biển để đổi dòng biển.",
init(stage,panel){let cu=1;
 panel.innerHTML=`<div class="pc"><h3>3 nhân tố quy định đới cảnh quan</h3>${sl("la71","Vĩ độ địa lí",0,90,1,28,"#f2b31b")}${sl("ds71","Khoảng cách từ biển vào lục địa",0,100,1,45,"#38bdf8")}<p style="font-weight:700;margin:4px 0 6px">Dòng biển ven bờ</p>${seg("cu71",["Dòng nóng","Trung tính","Dòng lạnh"],cu)}</div><div class="pc"><div class="row" style="justify-content:space-between"><h3 style="margin:0;color:#e6edf7">Kiểu môi trường</h3><span class="badge2" id="b71"></span></div><div class="stats" style="margin-top:10px">${stat("Nhiệt độ TB năm","t71")}${stat("Lượng mưa năm","r71","#7dd3fc")}</div><p style="margin-top:10px" id="d71"></p><p id="x71" style="color:#94a3bd"></p></div>`;
 const RP=[[0,2300],[10,1800],[20,900],[28,350],[35,500],[45,800],[55,700],[65,450],[80,200],[90,100]];
 const rainLat=l=>{for(let i=1;i<RP.length;i++)if(l<=RP[i][0]){const a=RP[i-1],b=RP[i];return a[1]+(b[1]-a[1])*(l-a[0])/(b[0]-a[0])}return 100};
 const clim=(la,d)=>{let T=27-.62*Math.max(0,la-12)-2.5*d*(la>25?1:.3);T+=cu===0?2*(1-d):cu===2?-3*(1-d):0;let r=rainLat(la)*(1-.65*d);r*=cu===0?1+.4*(1-d):cu===2?1-.6*(1-d):1;return[T,Math.max(20,r)]};
 const bio=(T,r)=>T<-8?"ice":T<0?"tun":T<6?(r>=300?"tai":"tun"):r<250?"des":T>=22?(r>=1800?"rain":r>=900?"trf":r>=400?"sav":"des"):T>=14?(r>=900?"trf":r>=500?"med":"stp"):(r>=600?"brd":r>=350?"stp":"des");
 const ico=(k,x,y)=>{switch(k){case"rain":return `<rect x="${x-3}" y="${y-38}" width="6" height="38" fill="#422006"/><circle cx="${x}" cy="${y-46}" r="16" fill="#14532d"/><circle cx="${x-11}" cy="${y-36}" r="11" fill="#166534"/><circle cx="${x+11}" cy="${y-38}" r="11" fill="#15803d"/>`;
  case"trf":return `<rect x="${x-3}" y="${y-28}" width="6" height="28" fill="#422006"/><circle cx="${x}" cy="${y-36}" r="15" fill="#16a34a"/><circle cx="${x+9}" cy="${y-28}" r="9" fill="#15803d"/>`;
  case"sav":return `<rect x="${x-2}" y="${y-26}" width="4" height="26" fill="#422006"/><ellipse cx="${x}" cy="${y-28}" rx="20" ry="6" fill="#65a30d"/><path d="M${x-14} ${y} l3 -9 l3 9 M${x+10} ${y} l3 -9 l3 9" stroke="#eab308" stroke-width="2"/>`;
  case"des":return `<path d="M${x-22} ${y} Q${x} ${y-12} ${x+22} ${y}Z" fill="#e7c48a"/><rect x="${x-3}" y="${y-26}" width="6" height="22" rx="3" fill="#4d7c0f"/><rect x="${x+3}" y="${y-18}" width="7" height="4" rx="2" fill="#4d7c0f"/><rect x="${x+7}" y="${y-24}" width="4" height="9" rx="2" fill="#4d7c0f"/>`;
  case"med":return `<ellipse cx="${x}" cy="${y-9}" rx="15" ry="10" fill="#4d7c0f"/><ellipse cx="${x+12}" cy="${y-6}" rx="9" ry="6" fill="#65a30d"/>`;
  case"stp":return [-14,-4,6,16].map(d=>`<path d="M${x+d} ${y} l-3 -11 M${x+d} ${y} l0 -14 M${x+d} ${y} l3 -11" stroke="#bef264" stroke-width="1.8"/>`).join("");
  case"brd":return `<rect x="${x-3}" y="${y-24}" width="6" height="24" fill="#422006"/><circle cx="${x}" cy="${y-32}" r="15" fill="#22c55e"/><circle cx="${x-8}" cy="${y-26}" r="9" fill="#16a34a"/>`;
  case"tai":return `<rect x="${x-2}" y="${y-10}" width="4" height="10" fill="#422006"/><path d="M${x} ${y-44} L${x-12} ${y-10} L${x+12} ${y-10}Z" fill="#14532d"/><path d="M${x} ${y-50} L${x-8} ${y-28} L${x+8} ${y-28}Z" fill="#166534"/>`;
  case"tun":return `<ellipse cx="${x-8}" cy="${y-3}" rx="8" ry="4" fill="#84cc16" opacity=".7"/><ellipse cx="${x+8}" cy="${y-3}" rx="7" ry="3" fill="#a3a33a"/>`;
  default:return `<rect x="${x-16}" y="${y-10}" width="32" height="10" fill="#f8fafc"/><rect x="${x-8}" y="${y-18}" width="18" height="8" fill="#e2e8f0"/>`}};
 const draw=()=>{const la=v("la71"),d=v("ds71")/100,[Tm,r]=clim(la,d),k=bio(Tm,r),B=BI[k];
  const sk=Tm<0?"#1e293b":Tm<14?"#0c2a44":Tm<22?"#0c3b52":"#0e4a5c";
  let o=`<rect width="600" height="420" fill="${sk}"/>${Tm<0?[...Array(30)].map((_,i)=>`<circle cx="${(i*73)%600}" cy="${(i*47)%220}" r="2" fill="#fff" opacity=".6"/>`).join(""):""}`;
  const sea=cu===0?"#1e40af":cu===2?"#1e3a8a":"#1d4ed8";o+=`<rect x="0" y="232" width="150" height="188" fill="${sea}"/>`;
  o+=`<g style="cursor:pointer" id="sea71"><rect x="0" y="232" width="150" height="188" fill="transparent"/>`+[0,1,2].map(i=>`<path d="M20 ${280+i*40} q25 -12 50 0 t50 0" stroke="${cu===0?"#fb923c":cu===2?"#7dd3fc":"#93c5fd"}" fill="none" stroke-width="3"/>`).join("")+T(75,410,cu===0?"Dòng biển nóng":cu===2?"Dòng biển lạnh":"Biển trung tính",{s:14,a:"middle"})+`</g>`;
  for(let i=0;i<10;i++){const x0=150+i*45,dd=(i+.5)/10,c=clim(la,dd),kk=bio(c[0],c[1]);o+=`<rect x="${x0}" y="232" width="46" height="188" fill="${BI[kk][1]}" opacity=".55"/>`}
  o+=`<rect x="150" y="232" width="450" height="188" fill="#000" opacity=".25"/><line x1="150" y1="232" x2="600" y2="232" stroke="#fff" stroke-opacity=".3"/>`;
  for(let i=0;i<10;i++){const x=172+i*45,dd=(i+.5)/10,c=clim(la,dd);o+=ico(bio(c[0],c[1]),x,232)}
  const sx=150+d*450;o+=`<line x1="${sx}" y1="232" x2="${sx}" y2="150" stroke="#facc15" stroke-dasharray="4 4"/><circle cx="${sx}" cy="232" r="9" fill="#facc15" stroke="#fff" stroke-width="2"/>`+T(Math.min(Math.max(sx,140),460),140,`Trạm khảo sát (${B[0]})`,{s:15,a:"middle"});
  o+=T(16,30,`Vĩ độ ${la}°B · cách biển ${Math.round(d*100)}%`,{s:15,f:"#cbd5e1"})+T(160,300,"Ven biển",{s:13,f:"#e2e8f0"})+T(590,300,"Sâu trong lục địa",{s:13,a:"end",f:"#e2e8f0"});
  stage.innerHTML=SV(o);
  g("b71").textContent=B[0];g("t71").textContent=vn(Tm,0)+" °C";g("r71").textContent=vn(Math.round(r/10)*10)+" mm";g("d71").textContent=B[2];g("x71").textContent="Ví dụ: "+B[3];
  const svg=stage.querySelector("svg");svg.addEventListener("click",e=>{const p=svgPt(svg,e);if(p.y<232)return;if(p.x<150){cu=(cu+1)%3;setSeg("cu71",cu);draw()}else setR("ds71",Math.round((p.x-150)/4.5))})};
 onR("la71",x=>x+"°B",draw);onR("ds71",x=>x+"%"+(x<30?" (Ven biển)":x<70?" (Trung tâm)":" (Sâu nội địa)"),draw);onSeg("cu71",i=>{cu=i;draw()});
}});

const CT=[["Châu Á",44.4,4700,8849,"Ê-vơ-rét 8 849 m","Trường Giang (Dương Tử), khoảng 6 300 km","Phần lớn ở nửa cầu Bắc, tiếp giáp Bắc Băng Dương, Thái Bình Dương và Ấn Độ Dương.","Rộng và đông dân nhất thế giới. Việt Nam thuộc khu vực Đông Nam Á."],
["Châu Mỹ",42.0,1030,6961,"A-côn-ca-goa 6 961 m","A-ma-dôn, khoảng 6 400 km","Nằm hoàn toàn ở nửa cầu Tây, gồm Bắc Mỹ, Trung Mỹ và Nam Mỹ.","Rừng A-ma-dôn được gọi là “lá phổi xanh” của Trái Đất."],
["Châu Phi",30.3,1450,5895,"Ki-li-man-gia-rô 5 895 m","Nin, khoảng 6 650 km","Đường Xích đạo đi qua gần giữa châu lục.","Có hoang mạc Xa-ha-ra lớn nhất thế giới; dân số trẻ, tăng nhanh."],
["Châu Nam Cực",14.1,0,4892,"Vin-xơn 4 892 m","Không có sông, băng phủ quanh năm","Nằm gần như hoàn toàn trong vòng cực Nam.","Lạnh nhất thế giới, không có dân cư thường xuyên, chỉ có các trạm nghiên cứu khoa học."],
["Châu Âu",10.0,745,5642,"En-brút 5 642 m","Von-ga, khoảng 3 530 km","Ở nửa cầu Bắc, ngăn cách với châu Á bởi dãy U-ran.","Phần lớn khí hậu ôn đới, mức độ đô thị hóa cao."],
["Châu Đại Dương",8.5,45,4884,"Pun-cắc Gia-gia 4 884 m","Mơ-rây, khoảng 2 500 km","Gồm lục địa Ô-xtrây-li-a và các đảo, quần đảo ở Thái Bình Dương.","Châu lục nhỏ nhất; nhiều loài động vật độc đáo như căng-gu-ru."]];
add({id:"7-2",g:"7",n:"7.2 Khám phá các châu lục",sub:"So sánh diện tích, dân số và đỉnh núi cao nhất của 6 châu lục",t:"So sánh các châu lục",d:"Chọn tiêu chí so sánh; bấm vào một châu lục để xem thông tin chi tiết.",
init(stage,panel){let mt=0,sel=0;
 g("stageTop").innerHTML=seg("m72",["Diện tích","Dân số","Đỉnh núi cao nhất"],0);
 panel.innerHTML=`<div class="pc"><h3>Chọn châu lục</h3>${seg("c72",CT.map(c=>c[0].replace("Châu ","")),0)}</div><div class="pc"><h3 id="n72" style="color:#fcd34d"></h3><div class="stats">${stat("Diện tích","a72")}${stat("Dân số","p72","#7dd3fc")}${stat("Đỉnh cao nhất","h72")}${stat("Sông lớn","r72","#7dd3fc")}</div><p style="margin-top:10px" id="v72"></p><p id="f72" style="color:#94a3bd"></p></div><p class="note" style="color:#94a3bd">Số liệu làm tròn, tham khảo.</p>`;
 const draw=()=>{const key=[1,2,3][mt],max=Math.max(...CT.map(c=>c[key])),ord=CT.map((c,i)=>[c,i]).sort((a,b)=>b[0][key]-a[0][key]);
  const fmt=c=>mt===0?vn(c[1],1)+" triệu km²":mt===1?(c[2]?vn(c[2])+" triệu người":"Không có dân thường xuyên"):vn(c[3])+" m";
  let o=`<rect width="600" height="420" fill="#070e1b"/>`+T(20,34,["Diện tích (triệu km²)","Dân số (triệu người)","Độ cao đỉnh núi cao nhất (m)"][mt],{s:16,f:"#94a3bd"});
  ord.forEach(([c,i],j)=>{const y=62+j*58,w=Math.max(4,(c[key]/max)*300);o+=`<g data-c="${i}" style="cursor:pointer"><rect x="0" y="${y-6}" width="600" height="52" fill="${i===sel?"#f2b31b14":"transparent"}"/>`+T(20,y+24,c[0],{s:16,f:i===sel?"#fcd34d":"#e6edf7"})+`<rect x="170" y="${y+6}" width="${w}" height="26" rx="6" fill="${i===sel?"#f2b31b":"#335078"}"/>`+T(178+w,y+25,fmt(c),{s:14,f:"#cbd5e1"})+`</g>`});
  stage.innerHTML=SV(o);stage.querySelectorAll("[data-c]").forEach(e=>e.addEventListener("click",()=>{sel=+e.dataset.c;setSeg("c72",sel);draw()}));
  const c=CT[sel];g("n72").textContent=c[0];g("a72").textContent=vn(c[1],1)+" triệu km²";g("p72").textContent=c[2]?vn(c[2])+" triệu":"Không có dân thường xuyên";g("h72").textContent=c[4];g("r72").textContent=c[5];g("v72").textContent=c[6];g("f72").textContent=c[7]};
 onSeg("m72",i=>{mt=i;draw()});onSeg("c72",i=>{sel=i;draw()});draw();
}});

/* ===== LỚP 8 ===== */
const MR=[["Vùng núi Đông Bắc","#2563eb","Đồi núi thấp và 4 cánh cung lớn","Tả ngạn sông Hồng","Vòng cung (4 cánh cung)","Chủ yếu là đồi núi thấp, nổi bật với 4 cánh cung lớn mở rộng về phía bắc và đông, chụm lại ở Tam Đảo: Sông Gâm, Ngân Sơn, Bắc Sơn, Đông Triều. Hướng núi vòng cung tạo hành lang đón gió mùa Đông Bắc tràn sâu xuống đồng bằng.","Thái Nguyên nằm trong vùng núi Đông Bắc. Dãy Tam Đảo ở phía tây tỉnh, dưới chân là vùng chè La Bằng.",[[104.4,22.9],[105.3,23.3],[105.9,22.9],[106.7,22.8],[106.6,22.3],[107,21.8],[107.4,21.6],[106.8,21.2],[106,21.3],[105.4,21.4],[104.6,22]],[400,1300,900,1200,700,1000,500,800,300,150,20]],
["Vùng núi Tây Bắc","#dc2626","Cao nhất cả nước","Giữa sông Hồng và sông Cả","Tây Bắc – Đông Nam","Địa hình cao nhất nước ta với dãy Hoàng Liên Sơn, đỉnh Phan-xi-păng 3 143 m. Xen giữa các dãy núi là các cao nguyên đá vôi (Sơn La, Mộc Châu) và thung lũng sâu.","Đỉnh Phan-xi-păng được gọi là “Nóc nhà Đông Dương”.",[[102.14,22.4],[102.5,22.7],[103,22.6],[103.5,22.6],[104,22.8],[104.4,22.9],[104.6,22],[105.4,21.4],[105.3,20.6],[105.4,19.9],[104.9,19.4],[104,19.2],[104.6,19.7],[104.1,20],[103.4,20.4],[103,20.7],[102.8,21.3],[102.2,21.6],[101.8,22]],[1800,2600,3143,2200,1200,1500,1000,1700,800,1200,300]],
["Vùng núi Trường Sơn Bắc","#ea580c","Núi thấp, hẹp ngang","Từ phía nam sông Cả tới dãy Bạch Mã","Tây Bắc – Đông Nam","Gồm các dãy núi song song, so le; núi thấp, hai sườn không cân xứng, sườn đông hẹp và dốc. Các nhánh núi đâm ngang ra biển như dãy Hoành Sơn, Bạch Mã.","Dãy Bạch Mã là ranh giới tự nhiên quan trọng giữa hai miền khí hậu Bắc – Nam.",[[104,19.2],[104.9,19.4],[105.6,18.9],[105.9,18.6],[106.4,18],[106.7,17.4],[107.2,16.8],[108,16.2],[107.7,15.8],[107.2,15.8],[106.7,16.4],[106.2,17.2],[105.6,17.9],[105.1,18.4],[104.5,18.8]],[1500,2000,1400,1100,900,700,400,200,50,10,0]],
["Vùng núi Trường Sơn Nam","#059669","Núi và cao nguyên badan","Từ phía nam dãy Bạch Mã tới Đông Nam Bộ","Vòng cung, lưng lồi ra biển","Gồm các khối núi (Ngọc Linh 2 598 m) và các cao nguyên badan xếp tầng: Kon Tum, Plây Ku, Đắk Lắk, Mơ Nông, Lâm Viên, Di Linh. Sườn đông dốc, sườn tây thoải.","Đất badan màu mỡ thuận lợi trồng cà phê, hồ tiêu, chè.",[[107.2,15.8],[108,16.2],[108.7,15.4],[109,14.5],[109.2,13.5],[109.3,12.8],[109.2,12.2],[109,11.4],[108.6,11.1],[107.9,11],[107,11.3],[106.5,11.9],[107.5,12.3],[107.5,13],[107.6,14],[107.4,14.6],[107.7,15.3]],[600,700,800,700,900,1500,2000,1200,600,100,0]]];
const MRL=[[[106,22.6],[105.8,21.8],[105.6,21.5]],[[106.5,22.4],[106.1,21.8],[105.7,21.5]],[[106.8,22],[106.4,21.6],[105.8,21.4]],[[107.3,21.4],[106.6,21.2],[105.9,21.35]]];
add({id:"8-1",g:"8",n:"8.1 Địa hình 4 vùng núi Việt Nam",sub:"So sánh hướng núi, độ cao và lát cắt địa hình Đông Bắc, Tây Bắc, Trường Sơn Bắc và Trường Sơn Nam",t:"Bản đồ địa hình 4 vùng núi Việt Nam",d:"Bấm vào từng vùng núi trên bản đồ hoặc nút bên phải để so sánh.",
init(stage,panel){let sel=0;
 panel.innerHTML=`<div class="seg" id="s81">${MR.map((m,i)=>`<button type="button" data-i="${i}" class="${i?"":"on"}">${i+1}. ${m[0].replace("Vùng núi ","")}</button>`).join("")}</div><div class="pc"><div class="row" style="justify-content:space-between"><h3 id="n81" style="margin:0;font-size:20px;color:#7dd3fc"></h3><span class="badge2" id="b81" style="background:#78350f;color:#fde68a"></span></div><div class="stats" style="margin-top:12px">${stat("Giới hạn vị trí","g81","#fff")}${stat("Hướng núi chính","h81")}</div><p style="margin-top:12px" id="d81"></p><p id="l81" style="color:#86efac"></p></div><div class="pc"><h3>Lát cắt hình thái địa hình</h3><svg viewBox="0 0 320 150" id="pr81" style="width:100%;height:auto"></svg></div>`;
 const draw=()=>{let o=VNbase();
  MR.forEach((m,i)=>o+=`<polygon points="${pts(m[7])}" fill="${m[1]}" opacity="${i===sel?.95:.5}" stroke="${i===sel?"#fde047":"#0b1424"}" stroke-width="${i===sel?3:1}" data-r="${i}" style="cursor:pointer"/>`);
  MRL.forEach(a=>o+=`<polyline points="${pts(a)}" fill="none" stroke="#fde047" stroke-width="2.5" stroke-linecap="round" pointer-events="none"/>`);
  o+=`<polyline points="${pts([[103.2,22.4],[104.2,21.5],[105,20.8]])}" fill="none" stroke="#fde047" stroke-width="2.5" pointer-events="none"/><polyline points="${pts([[104.8,19],[105.8,18],[106.8,16.9]])}" fill="none" stroke="#fde047" stroke-width="2.5" pointer-events="none"/><path d="M${pj(108,15.6)} Q${pj(108.9,13.4)} ${pj(108.3,11.6)}" fill="none" stroke="#fde047" stroke-width="2.5" pointer-events="none"/>`;
  const lb=[[105.6,23.1,"1. Đông Bắc"],[101.2,21.0,"2. Tây Bắc"],[103.2,18.4,"3. Trường Sơn Bắc"],[104.3,13.2,"4. Trường Sơn Nam"]];lb.forEach((l,i)=>{const p=pj(l[0],l[1]);o+=T(p[0],p[1],l[2],{s:14,f:i===sel?"#fde047":"#e6edf7"})});
  const pf=pj(103.84,22.3);o+=`<path d="M${pf[0]} ${pf[1]-8} l6 10 h-12z" fill="#fff"/>`+T(pf[0]+8,pf[1]+6,"Phan-xi-păng",{s:12,f:"#fecaca"});
  const tn=pj(105.8,21.6);o+=`<circle cx="${tn[0]}" cy="${tn[1]}" r="6" fill="#b8322a" stroke="#fff" stroke-width="2"/>`+T(tn[0]+10,tn[1]+20,"Thái Nguyên",{s:13,f:"#fde68a"});
  stage.innerHTML=SV(o+ISL());stage.querySelectorAll("[data-r]").forEach(e=>e.addEventListener("click",()=>{sel=+e.dataset.r;setSeg("s81",sel);draw()}));
  const m=MR[sel];g("n81").textContent=(sel+1)+". "+m[0];g("b81").textContent=m[2];g("g81").textContent=m[3];g("h81").textContent=m[4];g("d81").textContent=m[5];g("l81").textContent=m[6];
  const P=m[8],x=i=>40+i*(270/(P.length-1)),y=h=>125-h/3200*105;let pr=`<rect width="320" height="150" fill="#0b1424"/>`;[0,1500,3000].forEach(h=>pr+=`<line x1="40" x2="310" y1="${y(h)}" y2="${y(h)}" stroke="#22314d"/><text x="36" y="${y(h)+4}" font-size="10" text-anchor="end" fill="#94a3bd">${vn(h)}m</text>`);
  pr+=`<path d="M40 125 ${P.map((h,i)=>`L${x(i)} ${y(h)}`).join(" ")} L310 125Z" fill="${m[1]}" opacity=".85"/><text x="40" y="143" font-size="10" fill="#94a3bd">Tây / Nội địa</text><text x="310" y="143" font-size="10" text-anchor="end" fill="#94a3bd">Đông / Ven biển</text>`;g("pr81").innerHTML=pr};
 onSeg("s81",i=>{sel=i;draw()});draw();
}});

const MO=["Miền Bắc rét đậm, vùng núi có thể có sương muối, băng giá.","Cuối đông: gió mùa Đông Bắc lạnh ẩm, mưa phùn ở Bắc Bộ.","Mưa phùn, nồm ẩm ở Bắc Bộ; Nam Bộ đang giữa mùa khô.","Thời kì chuyển tiếp; Tây Nguyên, Nam Bộ khô hạn cuối mùa.","Gió mùa Tây Nam bắt đầu; Nam Bộ và Tây Nguyên vào mùa mưa.","Gió Tây khô nóng (gió Lào) hoạt động mạnh ở Bắc Trung Bộ, Tây Bắc.","Mưa lớn ở Bắc Bộ và Nam Bộ; ven biển Trung Bộ khô nóng.","Bắc Bộ mưa nhiều nhất trong năm; mùa bão bắt đầu.","Bão, áp thấp nhiệt đới hoạt động mạnh ở Bắc Trung Bộ.","Mưa lớn, lũ lụt ở miền Trung.","Gió mùa Đông Bắc tràn về; miền Bắc vào mùa đông, Trung Bộ mưa lũ.","Miền Bắc rét; Nam Bộ khô, nhiều nắng."];
add({id:"8-2",g:"8",n:"8.2 Gió mùa Đông Bắc & Tây Nam",sub:"Hai mùa gió chính và ảnh hưởng tới khí hậu các vùng nước ta",t:"Gió mùa ở Việt Nam",d:"Kéo thanh tháng hoặc chọn mùa để xem hướng gió và ảnh hưởng.",
init(stage,panel){let off=0;
 panel.innerHTML=`<div class="pc"><h3>Thời gian</h3>${sl("mo82","Tháng",1,12,1,1,"#38bdf8")}${seg("s82",["Mùa đông (11 – 4)","Mùa hạ (5 – 10)"],0)}</div><div class="stats">${stat("Gió chính","g82")}${stat("Hướng","h82","#7dd3fc")}${stat("Nguồn gốc","o82")}${stat("Tính chất","t82","#7dd3fc")}</div><div class="expl" id="e82"></div>`;
 const win=m=>m>=11||m<=4;
 const draw=()=>{const m=v("mo82"),w=win(m);setSeg("s82",w?0:1);
  g("g82").textContent=w?"Gió mùa Đông Bắc":"Gió mùa Tây Nam";g("h82").textContent=w?"Đông Bắc":"Tây Nam (Bắc Bộ: Đông Nam)";g("o82").textContent=w?"Áp cao Xi-bia":"Ấn Độ Dương, Thái Bình Dương";g("t82").textContent=w?"Lạnh khô, cuối mùa lạnh ẩm":"Nóng ẩm, mưa nhiều";
  g("e82").innerHTML=`<b>Tháng ${m}:</b> ${MO[m-1]}<br>`+(w?"Gió mùa Đông Bắc gây mùa đông lạnh ở miền Bắc (từ dãy Bạch Mã trở ra). Phía nam chịu Tín phong Đông Bắc: Nam Bộ, Tây Nguyên khô; ven biển Trung Bộ có mưa.":"Gió mùa Tây Nam mang mưa lớn cho Nam Bộ, Tây Nguyên. Khi vượt dãy Trường Sơn, gió gây hiệu ứng phơn khô nóng (gió Lào) ở Bắc Trung Bộ.");
  let o=VNbase()+`<style>.wd{stroke-dasharray:14 10;stroke-dashoffset:${-off}}</style>`;
  const arr=(a,c,wd)=>`<path class="wd" d="M${a.map(p=>pj(p[0],p[1]).join(" ")).join(" L")}" fill="none" stroke="${c}" stroke-width="${wd||5}" stroke-linecap="round" marker-end="url(#ar)"/>`;
  if(w){o+=arr([[114,24],[109.5,22.6],[106.6,21.4]],"#38bdf8")+arr([[115,22.4],[110.5,20.8],[106.5,19.6]],"#38bdf8")+arr([[113.5,25.2],[108.5,24],[105.5,22.3]],"#38bdf8")+arr([[116,15],[112.5,14],[109.6,13.5]],"#a5f3fc",4)+arr([[116,12.5],[112.5,11.5],[109.6,11.6]],"#a5f3fc",4);
   const p=pj(111.5,24.6);o+=T(p[0],p[1],"Gió mùa Đông Bắc",{s:15,f:"#7dd3fc"});const q=pj(111.2,15.9);o+=T(q[0],q[1],"Tín phong Đông Bắc",{s:14,f:"#a5f3fc"})}
  else{o+=arr([[101.6,8.6],[104,9.6],[106.2,10.8]],"#f97316")+arr([[101.8,10.6],[104.4,11.8],[107,13]],"#f97316")+arr([[102.2,13.2],[104.6,14.6],[106.6,15.8]],"#f97316")+arr([[115.5,18.6],[110.5,19.6],[106.6,20.6]],"#fb923c",4)+arr([[103.2,17.2],[104.6,17.8],[106,18.4]],"#facc15",4);
   const p=pj(101.9,7.6);o+=T(p[0],p[1]+30,"Gió mùa Tây Nam",{s:15,f:"#fdba74"});const q=pj(110.5,20.2);o+=T(q[0],q[1]-8,"Gió Đông Nam",{s:14,f:"#fdba74"});const r=pj(102.6,16.6);o+=T(r[0]-6,r[1]+28,"Gió Tây khô nóng",{s:13,f:"#fde047"})}
  stage.innerHTML=SV(o+ISL())};
 onR("mo82",x=>"Tháng "+x,draw);onSeg("s82",i=>setR("mo82",i?7:1));every(()=>{off=(off+2)%48;const s=stage.querySelector("style");if(s)s.textContent=`.wd{stroke-dasharray:14 10;stroke-dashoffset:${-off}}`},50);
}});

const RV=[["Sông Hồng (Bắc Bộ)",[30,25,22,25,40,80,100,95,80,55,40,32],[6,10],"Lũ từ tháng 6 đến tháng 10, lên nhanh vì lưu vực hình nan quạt. Hệ thống đê ven sông giúp bảo vệ đồng bằng."],["Sông Thu Bồn (Trung Bộ)",[35,25,18,15,20,18,15,20,45,100,85,55],[9,12],"Sông ngắn, dốc; lũ vào thu – đông (tháng 9 đến 12), lên rất nhanh và đột ngột."],["Sông Mê Công (Nam Bộ)",[35,25,18,15,18,30,55,80,100,95,70,45],[7,11],"Lũ từ tháng 7 đến 11, lên chậm và rút chậm nhờ Biển Hồ (Cam-pu-chia) điều tiết. Người dân “sống chung với lũ”."]];
const MK=[[105.1,10.9],[105.8,11],[106,11.2],[106.3,11],[106.7,10.7],[106.8,10.3],[106.6,9.6],[106.2,9.3],[105.4,8.6],[104.8,8.6],[104.8,9.2],[105,9.9],[104.5,10.4]];
add({id:"8-3",g:"8",n:"8.3 Sông ngòi & Biến đổi khí hậu",sub:"Chế độ nước các hệ thống sông và nguy cơ nước biển dâng",t:"Chế độ nước sông và biến đổi khí hậu",d:"Chọn hệ thống sông để xem mùa lũ; kéo thanh nước biển dâng để thấy nguy cơ ngập ở Đồng bằng sông Cửu Long.",
init(stage,panel){let k=0;
 g("stageTop").innerHTML=seg("r83",RV.map(r=>r[0]),0);
 const mm=MK.map(p=>[(p[0]-104.4)*70+10,(11.3-p[1])*70+8]);
 panel.innerHTML=`<div class="pc"><h3>Nước biển dâng</h3>${sl("sl83","Mực nước biển dâng",0,100,5,30,"#38bdf8")}<div class="row" style="flex-wrap:nowrap;align-items:center"><svg viewBox="0 0 190 200" style="width:46%;height:auto;flex:none" id="mk83"></svg><div class="stats" style="grid-template-columns:minmax(0,1fr);flex:1">${stat("Diện tích ĐBSCL có nguy cơ ngập","p83","#7dd3fc")}${stat("Tác động","i83")}</div></div></div><div class="expl" id="e83"></div><div class="pc"><h3>Học sinh có thể làm gì?</h3><p>Tiết kiệm điện, nước; trồng cây; hạn chế túi ni-lông; tuyên truyền ứng phó với thiên tai ở địa phương.</p></div>`;
 const draw=()=>{const r=RV[k],x0=60,x1=560,y0=50,y1=360,bw=(x1-x0)/12;let o=`<rect width="600" height="420" fill="#070e1b"/>`+T(20,30,"Lưu lượng nước theo tháng (% so với tháng lũ lớn nhất)",{s:15,f:"#94a3bd"});
  [0,50,100].forEach(p=>o+=`<line x1="${x0}" x2="${x1}" y1="${y1-p/100*(y1-y0)}" y2="${y1-p/100*(y1-y0)}" stroke="#22314d"/>`+T(x0-8,y1-p/100*(y1-y0)+5,p,{s:13,a:"end",f:"#94a3bd"}));
  r[1].forEach((q,i)=>{const fl=i+1>=r[2][0]&&i+1<=r[2][1];o+=`<rect x="${x0+i*bw+bw*.14}" y="${y1-q/100*(y1-y0)}" width="${bw*.72}" height="${q/100*(y1-y0)}" rx="4" fill="${fl?"#f97316":"#38bdf8"}"/>`+T(x0+i*bw+bw/2,y1+22,"T"+(i+1),{s:13,a:"middle",f:"#94a3bd"})});
  o+=`<rect x="${x0+(r[2][0]-1)*bw}" y="${y0-6}" width="${(r[2][1]-r[2][0]+1)*bw}" height="${y1-y0+6}" fill="#f97316" opacity=".08"/>`+T(x0+((r[2][0]+r[2][1])/2-.5)*bw,y0+14,`Mùa lũ: tháng ${r[2][0]} – ${r[2][1]}`,{s:15,a:"middle",f:"#fdba74"});
  stage.innerHTML=SV(o);g("e83").innerHTML=`<b>${r[0]}:</b> ${r[3]}`;
  const s=v("sl83"),pc=s*.39,h=pc/100*190;g("p83").textContent="≈ "+vn(pc,1)+"%";g("i83").textContent=s<30?"Xâm nhập mặn tăng":s<70?"Mất đất trồng lúa":"Hàng triệu người bị ảnh hưởng";
  g("mk83").innerHTML=`<defs><clipPath id="mkc"><polygon points="${mm.map(p=>p.join(",")).join(" ")}"/></clipPath></defs><rect width="190" height="200" fill="#1d4ed8" opacity=".35"/><polygon points="${mm.map(p=>p.join(",")).join(" ")}" fill="#65a30d"/><rect x="0" y="${200-h}" width="190" height="${h}" fill="#38bdf8" opacity=".85" clip-path="url(#mkc)"/><text x="95" y="18" font-size="13" text-anchor="middle" fill="#e6edf7" font-weight="700">ĐBSCL</text>`};
 onSeg("r83",i=>{k=i;draw()});onR("sl83",x=>x+" cm",draw);
 g("e83").insertAdjacentHTML("afterend","");
 panel.querySelector(".pc").insertAdjacentHTML("beforeend",`<p class="note" style="color:#94a3bd">Theo kịch bản biến đổi khí hậu của Bộ Tài nguyên và Môi trường (2016), nếu nước biển dâng 100 cm, khoảng 39% diện tích ĐBSCL có nguy cơ bị ngập; các mức trung gian là ước lượng minh họa.</p>`);
}});

const SZ=[["Nội thủy",90,118,"#0369a1","Vùng nước phía trong đường cơ sở, tiếp giáp với bờ biển.","Chủ quyền hoàn toàn, tuyệt đối và đầy đủ như trên lãnh thổ đất liền."],["Lãnh hải",118,200,"#0284c7","Rộng 12 hải lí tính từ đường cơ sở. Ranh giới ngoài của lãnh hải là biên giới quốc gia trên biển.","Chủ quyền hoàn toàn, đầy đủ; tàu thuyền nước ngoài được qua lại không gây hại."],["Vùng tiếp giáp lãnh hải",200,282,"#0ea5e9","Rộng 12 hải lí phía ngoài lãnh hải (cách đường cơ sở 24 hải lí).","Kiểm soát để ngăn ngừa, xử lí vi phạm về hải quan, thuế, y tế, xuất nhập cảnh."],["Vùng đặc quyền kinh tế",282,590,"#38bdf8","Rộng 200 hải lí tính từ đường cơ sở.","Quyền chủ quyền về thăm dò, khai thác, bảo tồn tài nguyên; nước khác được tự do hàng hải, hàng không, đặt cáp và ống dẫn ngầm."],["Thềm lục địa",90,590,"#a16207","Đáy biển và lòng đất dưới đáy biển, kéo dài tự nhiên của lục địa, ít nhất 200 hải lí từ đường cơ sở (có thể tới 350 hải lí).","Quyền chủ quyền về thăm dò, khai thác tài nguyên thiên nhiên (dầu khí, khoáng sản)."]];
add({id:"8-4",g:"8",n:"8.4 Các vùng biển Việt Nam",sub:"Các vùng biển thuộc chủ quyền, quyền chủ quyền và quyền tài phán quốc gia của Việt Nam",t:"Các vùng biển của Việt Nam (lát cắt)",d:"Bấm vào từng vùng biển trên lát cắt để xem phạm vi và quyền của Việt Nam. Hình không theo tỉ lệ.",
init(stage,panel){let sel=1;
 panel.innerHTML=`<div class="seg" id="s84">${SZ.map((z,i)=>`<button type="button" data-i="${i}" class="${i===sel?"on":""}">${z[0]}</button>`).join("")}</div><div class="pc"><h3 id="n84" style="color:#7dd3fc;font-size:19px"></h3><p id="a84"></p><p id="b84" style="color:#fde68a"></p></div><div class="stats">${stat("Đường bờ biển","x1","#fff")}${stat("Diện tích vùng biển","x2","#fff")}${stat("1 hải lí","x3","#fff")}${stat("Hai quần đảo","x4","#fff")}</div><p class="note" style="color:#94a3bd">Căn cứ: Luật Biển Việt Nam năm 2012 và Công ước của Liên hợp quốc về Luật Biển năm 1982.</p>`;
 g("x1").textContent="Khoảng 3 260 km";g("x2").textContent="Khoảng 1 triệu km²";g("x3").textContent="= 1 852 m";g("x4").textContent="Hoàng Sa, Trường Sa";
 const draw=()=>{let o=`<rect width="600" height="420" fill="#0b2740"/><rect y="0" width="600" height="170" fill="#0a1a2e"/>`;
  SZ.slice(0,4).forEach((z,i)=>o+=`<rect x="${z[1]}" y="170" width="${z[2]-z[1]}" height="${120}" fill="${z[3]}" opacity="${i===sel?.95:.45}" data-z="${i}" style="cursor:pointer"/>`);
  o+=`<path d="M0 150 L90 150 L90 300 Q200 304 340 312 Q400 318 430 350 Q470 400 600 405 L600 420 L0 420Z" fill="#78350f" opacity="${sel===4?1:.65}" data-z="4" style="cursor:pointer"/><path d="M0 150 L90 150 L60 120 L0 120Z" fill="#4d7c0f"/><rect x="0" y="150" width="90" height="270" fill="#4d7c0f"/>`+T(14,190,"Đất liền",{s:15});
  o+=`<line x1="118" y1="110" x2="118" y2="300" stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 5"/>`+T(122,104,"Đường cơ sở",{s:14,f:"#fde047"});
  [[200,"12 hải lí"],[282,"24 hải lí"],[590,"200 hải lí"]].forEach(m=>o+=`<line x1="${m[0]}" y1="150" x2="${m[0]}" y2="300" stroke="#e2e8f0" stroke-opacity=".6"/>`+T(m[0]-4,145,m[1],{s:13,a:"end",f:"#cbd5e1"}));
  const lb=[[104,"Nội thủy",54,"middle"],[159,"Lãnh hải",236,"middle"],[241,"Tiếp giáp",236,"middle"],[436,"Vùng đặc quyền kinh tế",236,"middle"]];lb.forEach((l,i)=>{if(i===0)o+=`<line x1="104" y1="170" x2="104" y2="62" stroke="#cbd5e1"/>`;o+=T(l[0],l[2],l[1],{s:14,a:"middle",f:i===sel?"#fde047":"#fff"})});
  o+=T(470,372,"Thềm lục địa",{s:15,a:"middle",f:sel===4?"#fde047":"#fde68a"})+`<path d="M598 60 L520 60" stroke="#94a3bd" marker-end="url(#ar)"/>`+T(514,64,"Ra biển khơi",{s:13,a:"end",f:"#94a3bd"});
  stage.innerHTML=SV(o);stage.querySelectorAll("[data-z]").forEach(e=>e.addEventListener("click",()=>{sel=+e.dataset.z;setSeg("s84",sel);draw()}));
  const z=SZ[sel];g("n84").textContent=z[0];g("a84").textContent=z[4];g("b84").textContent="Quyền của Việt Nam: "+z[5]};
 onSeg("s84",i=>{sel=i;draw()});draw();
}});

/* ===== LỚP 9 ===== */
const ER=[["Trung du và miền núi Bắc Bộ","#059669",[[102.14,22.4],[102.5,22.7],[103,22.6],[103.5,22.6],[104,22.8],[104.6,22.85],[105.3,23.3],[105.9,22.9],[106.7,22.8],[106.6,22.3],[107,21.8],[107.4,21.6],[106.7,21],[106,21.2],[105.4,21.1],[105.2,20.5],[104.5,20.3],[104.1,20],[103.4,20.4],[103,20.7],[102.8,21.3],[102.2,21.6],[101.8,22]],[[26,34,40],[18,40,42],[14,43,43]],"Giàu khoáng sản (than, sắt, thiếc), thủy điện lớn; cây chè, dược liệu; du lịch sinh thái và văn hóa các dân tộc.","Thái Nguyên là trung tâm công nghiệp, giáo dục của vùng; nối với Hà Nội qua cao tốc Hà Nội – Thái Nguyên.","Vùng giàu tài nguyên, phát triển công nghiệp chế biến"],
["Đồng bằng sông Hồng","#dc2626",[[107.4,21.6],[107.6,21.2],[106.8,20.7],[106.5,20.2],[106,19.9],[105.6,20.2],[105.2,20.5],[105.4,21.1],[106,21.2],[106.7,21]],[[10,40,50],[5,42,53],[3,43,54]],"Đất phù sa màu mỡ, nguồn lao động đông, trình độ cao; Hà Nội là trung tâm chính trị, kinh tế, văn hóa của cả nước.","Cảng Hải Phòng, sân bay Nội Bài kết nối quốc tế; lan tỏa phát triển lên trung du miền núi.","Trung tâm chính trị, khoa học công nghệ"],
["Bắc Trung Bộ và Duyên hải miền Trung","#0284c7",[[105.2,20.5],[105.6,20.2],[106,19.9],[105.8,19.2],[105.9,18.6],[106.4,18],[106.7,17.4],[107.2,16.8],[108.2,16.1],[108.7,15.4],[109,14.5],[109.2,13.5],[109.3,12.8],[109.2,12.2],[109,11.4],[108.6,11.1],[108.3,11.6],[108.6,12.5],[108.9,13.5],[108.4,14.5],[107.7,15.3],[107.2,15.8],[106.7,16.4],[106.2,17.2],[105.6,17.9],[105.1,18.4],[104.5,18.8],[104,19.2],[104.6,19.7],[104.1,20],[104.5,20.3]],[[24,32,44],[16,36,48],[12,38,50]],"Kinh tế biển: cảng nước sâu, khai thác hải sản, du lịch biển đảo (Đà Nẵng, Nha Trang); di sản Huế, Hội An.","Hành lang kinh tế Đông – Tây nối với Lào, Thái Lan; cửa ngõ ra biển của Tây Nguyên.","Mạnh về kinh tế biển và du lịch"],
["Tây Nguyên","#d97706",[[107.7,15.3],[108.4,14.5],[108.9,13.5],[108.6,12.5],[108.3,11.6],[107.6,11.5],[107.2,11.8],[106.5,11.9],[107.5,12.3],[107.5,13],[107.6,14],[107.4,14.6]],[[48,16,36],[37,17,46],[32,20,48]],"Đất badan rộng lớn: cà phê, hồ tiêu, cao su, chè; thủy điện; rừng và du lịch sinh thái.","Liên kết với Đông Nam Bộ và Duyên hải miền Trung qua quốc lộ 14, 19 và các tuyến cao tốc.","Vùng chuyên canh cây công nghiệp lâu năm"],
["Đông Nam Bộ","#7c3aed",[[106.2,11.5],[106.5,11.9],[107.2,11.8],[107.6,11.5],[108.3,11.6],[108.6,11.1],[107.9,10.7],[107.2,10.4],[106.8,10.3],[106.7,10.7],[106.3,11],[106,11.2]],[[6,58,36],[5,48,47],[3,42,55]],"Vị trí trung tâm Đông Nam Á, thu hút vốn FDI lớn nhất cả nước; công nghiệp chế biến – chế tạo, dịch vụ tài chính, logistics hàng đầu.","Đầu tàu kinh tế; kết nối ĐBSCL và Tây Nguyên qua cao tốc, cảng Cái Mép – Thị Vải.","Đầu tàu kinh tế và công nghiệp công nghệ cao"],
["Đồng bằng sông Cửu Long","#0d9488",MK,[[40,26,34],[31,27,42],[25,30,45]],"Vựa lúa, thủy sản và trái cây lớn nhất cả nước; du lịch sông nước, miệt vườn.","Liên kết với TP. Hồ Chí Minh; chịu tác động mạnh của biến đổi khí hậu, xâm nhập mặn.","Vựa lúa và thủy sản của cả nước"]];
add({id:"9-1",g:"9",n:"9.1 Các vùng kinh tế Việt Nam",sub:"Bản đồ tương tác 6 vùng kinh tế – xã hội, cơ cấu GRDP và liên kết vùng",t:"Bản đồ 6 vùng kinh tế – xã hội Việt Nam",d:"Bấm chọn từng vùng trên bản đồ để xem thế mạnh, cơ cấu GRDP và liên kết vùng.",
init(stage,panel){let sel=0;
 panel.innerHTML=`<div class="seg" id="s91">${ER.map((r,i)=>`<button type="button" data-i="${i}" class="${i?"":"on"}">${i+1}. ${["TDMN Bắc Bộ","ĐB sông Hồng","BTB & DHMT","Tây Nguyên","Đông Nam Bộ","ĐBSCL"][i]}</button>`).join("")}</div><div class="pc"><div class="row" style="justify-content:space-between"><h3 id="n91" style="margin:0;font-size:19px;color:#c4b5fd"></h3><span class="badge2" id="b91" style="background:#78350f;color:#fde68a"></span></div></div><div class="pc"><h3>Mô phỏng chuyển dịch cơ cấu GRDP</h3>${sl("y91","Giai đoạn",0,2,0.05,1,"#f2b31b")}<div class="stack3" id="k91"></div><div class="leg" style="margin-top:8px;justify-content:space-between"><span><i style="background:#34d399"></i>Nông – lâm – thủy sản</span><span><i style="background:#fbbf24"></i>Công nghiệp – xây dựng</span><span><i style="background:#60a5fa"></i>Dịch vụ</span></div></div><div class="expl" id="e91"></div><p class="note" style="color:#94a3bd">Cơ cấu GRDP là số liệu xấp xỉ, minh họa xu hướng chuyển dịch.</p>`;
 const draw=()=>{let o=VNbase();ER.forEach((r,i)=>o+=`<polygon points="${pts(r[2])}" fill="${r[1]}" opacity="${i===sel?1:.55}" stroke="${i===sel?"#fde047":"#0b1424"}" stroke-width="${i===sel?3:1}" data-r="${i}" style="cursor:pointer"/>`);
  [[103.3,21.9,"1. TDMN Bắc Bộ"],[106.9,20.6,"2. ĐB sông Hồng"],[106.6,15.6,"3. BTB & DHMT"],[105.1,13.2,"4. Tây Nguyên"],[107.4,11.25,"5. Đông Nam Bộ"],[103.2,9.7,"6. ĐBSCL"]].forEach((l,i)=>{const p=pj(l[0],l[1]);o+=T(p[0],p[1],l[2],{s:13,f:i===sel?"#fde047":"#fff"})});
  const tn=pj(105.8,21.6);o+=`<circle cx="${tn[0]}" cy="${tn[1]}" r="5" fill="#b8322a" stroke="#fff" stroke-width="2"/>`;
  stage.innerHTML=SV(o+ISL());stage.querySelectorAll("[data-r]").forEach(e=>e.addEventListener("click",()=>{sel=+e.dataset.r;setSeg("s91",sel);draw()}));
  const r=ER[sel];g("n91").textContent=(sel+1)+". "+r[0];g("b91").textContent=r[6];g("e91").innerHTML=`<b>Thế mạnh nổi bật:</b> ${r[4]}<br><b>Liên kết vùng:</b> ${r[5]}`;bar()};
 const bar=()=>{const y=v("y91"),r=ER[sel][3],a=y<=1?r[0]:r[1],b=y<=1?r[1]:r[2],f=y<=1?y:y-1,s=[0,1,2].map(i=>a[i]+(b[i]-a[i])*f);
  g("k91").innerHTML=s.map((x,i)=>`<div style="flex-basis:${x}%;background:${["#34d399","#fbbf24","#60a5fa"][i]}">${x>=8?Math.round(x)+"%":""}</div>`).join("")};
 onR("y91",x=>x<.5?"Năm 2010":x<1.5?"Hiện nay":"Định hướng 2030",()=>{if(g("k91"))bar()});onSeg("s91",i=>{sel=i;draw()});draw();
}});

add({id:"9-2",g:"9",n:"9.2 Phát triển bền vững & BĐKH",sub:"Lựa chọn của con người ảnh hưởng thế nào tới môi trường và khí hậu",t:"Thành phố xanh: trò chơi phát triển bền vững",d:"Kéo các thanh lựa chọn để thay đổi thành phố; quan sát bầu trời, cây xanh và chỉ số bền vững.",
init(stage,panel){
 panel.innerHTML=`<div class="pc"><h3>Lựa chọn của thành phố</h3>${sl("re92","Điện từ năng lượng tái tạo",0,100,1,20,"#facc15")}${sl("fo92","Độ che phủ rừng",10,70,1,42,"#22c55e")}${sl("rc92","Rác thải được tái chế",0,100,1,20,"#38bdf8")}${sl("tr92","Đi lại bằng xe đạp, xe buýt",0,100,1,25,"#a78bfa")}</div><div class="stats">${stat("Chỉ số bền vững","sc92")}${stat("Mức phát thải","em92","#fca5a5")}</div><div class="expl" id="e92"></div>`;
 const draw=()=>{const re=v("re92"),fo=v("fo92"),rc=v("rc92"),tr=v("tr92"),sc=Math.round(.35*re+.25*(fo-10)/60*100+.2*rc+.2*tr),em=100-sc;
  g("sc92").textContent=sc+" / 100";g("em92").textContent=em>66?"Cao":em>40?"Trung bình":"Thấp";
  g("e92").innerHTML=`<b>${sc>=70?"Thành phố xanh!":sc>=45?"Đang tiến bộ.":"Cần thay đổi."}</b> Phát triển bền vững là đáp ứng nhu cầu hiện tại mà không làm tổn hại thế hệ tương lai, cân bằng 3 trụ cột: kinh tế, xã hội, môi trường. <b>Em có thể:</b> tắt điện khi không dùng, đi xe đạp, phân loại rác, dùng bao bì giấy tái chế như hộp Trà Mật thư.<br><span style="color:#94a3bd">Mô hình trò chơi minh họa, không phải số liệu dự báo.</span>`;
  const sk=`rgb(${Math.round(120-sc*.9)},${Math.round(110+sc*.6)},${Math.round(120+sc*1.1)})`;
  let o=`<rect width="600" height="420" fill="${sk}"/><circle cx="520" cy="70" r="30" fill="#fde68a" opacity="${.4+sc/170}"/>`;
  if(em>20)o+=[...Array(Math.round(em/12))].map((_,i)=>`<ellipse cx="${60+i*70}" cy="${60+(i%3)*18}" rx="60" ry="20" fill="#475569" opacity="${em/180}"/>`).join("");
  o+=`<rect y="330" width="600" height="90" fill="#3f6212"/>`;
  [[40,150],[100,210],[170,130],[240,180],[310,240],[380,160],[450,200]].forEach((b,i)=>{o+=`<rect x="${b[0]}" y="${330-b[1]}" width="58" height="${b[1]}" fill="${i%2?"#334155":"#475569"}"/>`+[...Array(Math.floor(b[1]/30))].map((_,j)=>`<rect x="${b[0]+10}" y="${330-b[1]+12+j*30}" width="12" height="12" fill="#fde68a" opacity=".7"/><rect x="${b[0]+34}" y="${330-b[1]+12+j*30}" width="12" height="12" fill="#fde68a" opacity=".5"/>`).join("");if(re>30&&i%2===0)o+=`<rect x="${b[0]+4}" y="${330-b[1]-8}" width="50" height="8" fill="#1e3a8a" stroke="#93c5fd"/>`});
  const ch=Math.round((100-re)/25);for(let i=0;i<ch;i++)o+=`<rect x="${525+i*16}" y="230" width="10" height="100" fill="#64748b"/><circle cx="${530+i*16}" cy="${215-i*6}" r="${12+i*3}" fill="#334155" opacity=".7"/>`;
  const wt=Math.round(re/25);for(let i=0;i<wt;i++){const x=500-i*0+i*26-wt*13+40,y=140;o+=`<line x1="${x}" y1="${y}" x2="${x}" y2="330" stroke="#e2e8f0" stroke-width="3"/>`+[0,120,240].map(a=>`<line x1="${x}" y1="${y}" x2="${x+22*Math.cos(a*Math.PI/180)}" y2="${y+22*Math.sin(a*Math.PI/180)}" stroke="#fff" stroke-width="3"/>`).join("")}
  const nt=Math.round((fo-10)/4);for(let i=0;i<nt;i++){const x=12+i*38%590,y=350+(i%2)*28;o+=`<rect x="${x-2}" y="${y-8}" width="4" height="12" fill="#422006"/><circle cx="${x}" cy="${y-14}" r="10" fill="#16a34a"/>`}
  const tb=Math.round((100-rc)/20);for(let i=0;i<tb;i++)o+=`<path d="M${300+i*18} 412 l8 -14 l8 14z" fill="#78716c"/>`;
  if(tr>40)o+=`<rect x="120" y="356" width="70" height="26" rx="6" fill="#facc15"/><circle cx="136" cy="384" r="6" fill="#111"/><circle cx="174" cy="384" r="6" fill="#111"/>`;
  o+=T(16,30,`Chỉ số bền vững: ${sc}/100`,{s:17,f:"#fff"});
  stage.innerHTML=SV(o)};
 ["re92","fo92","rc92","tr92"].forEach(id=>onR(id,x=>x+"%",draw));
}});

/* ===== LỊCH SỬ ===== */
add({id:"ls-1",g:"ls",n:"Dòng thời gian Việt Bắc",sub:"Lịch sử địa phương Thái Nguyên qua các mốc thời gian và di tích",t:"Trò chơi: sắp xếp dòng thời gian",d:"Chạm các sự kiện theo thứ tự từ xưa đến nay; mỗi sự kiện đúng sẽ xuất hiện trên trục thời gian.",
init(stage,panel){let pick=[];
 panel.innerHTML=`<div class="pc"><h3>Chọn sự kiện xảy ra sớm nhất</h3><div class="pool" id="pool"></div><div class="row"><button class="lbtn" id="tlR">↺ Làm lại</button><span class="fb" id="tlM" style="color:#cbd5e1;margin:0"></span></div></div><div class="pc"><h3>Trợ lý Mật thư</h3><div class="chat"><div class="msgs" id="msgs"><div class="msg ai">Chào bạn! Hỏi mình về một di tích, ví dụ “ATK là gì?”, “Dương Tự Minh”, “trà Tân Cương”.</div></div><form class="row" id="chatF"><input id="chatI" placeholder="Nhập câu hỏi…" style="flex:1 1 160px" autocomplete="off"><button class="lbtn blue">Hỏi</button></form></div><p class="note" style="color:#94a3bd;margin-top:8px">Bản mẫu trả lời từ dữ liệu 8 trạm; khi triển khai có thể nối với mô hình AI và kê khai theo thể lệ.</p></div>`;
 const X=y=>y<1500?40+(y-500)/1000*150:250+(y-1930)/95*320;
 const draw=()=>{let o=`<rect width="600" height="420" fill="#070e1b"/><line x1="30" y1="230" x2="200" y2="230" stroke="#94a3bd" stroke-width="3"/><line x1="240" y1="230" x2="580" y2="230" stroke="#94a3bd" stroke-width="3"/><path d="M204 222 l8 16 M214 222 l8 16" stroke="#94a3bd" stroke-width="2"/>`+T(40,258,"500",{s:13,f:"#94a3bd"})+T(190,258,"1500",{s:13,a:"end",f:"#94a3bd"})+T(250,258,"1930",{s:13,f:"#94a3bd"})+T(570,258,"2025",{s:13,a:"end",f:"#94a3bd"})+T(20,36,"Trục thời gian (đoạn sau phóng to thế kỉ XX – XXI)",{s:14,f:"#94a3bd"});
  pick.forEach((e,i)=>{const x=X(e[0]),up=i%2===0,y=up?190-(i%4===0?0:56):270+(i%4===1?0:56);o+=`<line x1="${x}" y1="230" x2="${x}" y2="${up?y+6:y-18}" stroke="#f2b31b"/><circle cx="${x}" cy="230" r="7" fill="#f2b31b"/>`+T(Math.min(Math.max(x,60),540),y,e[0]===1100?"TK XII":e[0],{s:16,a:"middle",f:"#fcd34d"})+T(Math.min(Math.max(x,90),510),y+18,e[1].length>34?e[1].slice(0,32)+"…":e[1],{s:12,a:"middle",f:"#cbd5e1"})});
  if(!pick.length)o+=T(300,330,"Chọn sự kiện ở bảng bên để bắt đầu",{s:16,a:"middle",f:"#64748b"});
  stage.innerHTML=SV(o);
  const left=EV.filter(e=>!pick.includes(e)),sh=left.slice().sort((a,b)=>(a[1].length*7%5)-(b[1].length*7%5));
  g("pool").innerHTML=sh.map(e=>`<button type="button" data-y="${e[0]}">${esc(e[1])}</button>`).join("")||"<p>Hoàn thành!</p>";
  g("pool").querySelectorAll("button").forEach(b=>b.onclick=()=>{const e=EV.find(x=>x[0]==b.dataset.y);if(left.every(x=>x[0]>=e[0])){pick.push(e);g("tlM").textContent=pick.length===EV.length?"Hoàn thành dòng thời gian!":"Đúng thứ tự."}else g("tlM").textContent="Còn sự kiện xảy ra sớm hơn, thử lại.";draw()})};
 g("tlR").onclick=()=>{pick=[];g("tlM").textContent="";draw()};draw();
 g("chatF").addEventListener("submit",e=>{e.preventDefault();const q=g("chatI").value.trim();if(!q)return;const m=g("msgs");const ad=(c,t)=>{const d=document.createElement("div");d.className="msg "+c;d.textContent=t;m.appendChild(d);m.scrollTop=m.scrollHeight};ad("me",q);g("chatI").value="";
  const nz=s=>s.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/gi,"d").toLowerCase();const w=nz(q).split(/\s+/).filter(x=>x.length>1);let best=null,sc=0;
  S.forEach(o=>{const h=nz(o.n+" "+o.p+" "+o.story),s=w.filter(x=>h.includes(x)).length;if(s>sc){sc=s;best=o}});
  ad("ai",best?`${best.story} Mở Trạm ${S.indexOf(best)+1} trên Hành trình để giải mật thư nhé.`:"Mình chưa có dữ liệu cho câu này. Bạn thử hỏi về ATK, Khuôn Mánh, Đền Đuổm, Đền Mục, Chùa Hang, Bảo tàng, đồi chè hoặc hồ Núi Cốc nhé.")});
}});

const GR=[["6","Lớp 6"],["7","Lớp 7"],["8","Lớp 8"],["9","Lớp 9"],["ls","Lịch sử"]];
const show=(id,force)=>{if(!id||!R.find(r=>r.id===id))id=cur||(st.lab&&R.find(r=>r.id===st.lab)?st.lab:"6-1");
 if(id===cur&&!force)return;stop();cur=id;st.lab=id;save();const s=R.find(r=>r.id===id);
 g("grades").innerHTML=GR.map(x=>`<button type="button" data-g="${x[0]}" class="${x[0]===s.g?"on":""}">${x[1]} (${R.filter(r=>r.g===x[0]).length})</button>`).join("");
 g("grades").querySelectorAll("button").forEach(b=>b.onclick=()=>{location.hash="sim-"+R.find(r=>r.g===b.dataset.g).id});
 g("subt").innerHTML=R.filter(r=>r.g===s.g).map(r=>`<button type="button" data-s="${r.id}" class="${r.id===id?"on":""}">${r.n}</button>`).join("");
 g("subt").querySelectorAll("button").forEach(b=>b.onclick=()=>{location.hash="sim-"+b.dataset.s});
 g("labSub").textContent=s.sub;g("simT").textContent=s.t;g("simD").textContent=s.d;
 ["stageTop","stageBot","panel","stage"].forEach(k=>g(k).innerHTML="");
 try{s.init(g("stage"),g("panel"))}catch(e){g("stage").innerHTML=`<p style="padding:20px">Không tải được mô phỏng: ${esc(e.message)}</p>`;console.error(e)}};
g("simReset").onclick=()=>show(cur,true);
return{show,leave(){stop();cur=null},count:()=>R.length};
})();
