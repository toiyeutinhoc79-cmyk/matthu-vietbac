/* PHIẾU KHẢO SÁT KHÁCH HÀNG (khoảng 1 phút)
   - Không hỏi họ tên, số điện thoại, địa chỉ: an toàn cho học sinh.
   - Kết quả lưu vào trang tính KhaoSat; số liệu tổng hợp là số thật, dùng cho hồ sơ dự thi.
   - Góp ý chỉ được đưa sang mục Đánh giá khi người trả lời đồng ý, và vẫn chờ cô duyệt. */
const SURVEY=[
 {k:"who",t:"Bạn là",o:["Học sinh","Phụ huynh","Thầy cô","Du khách","Người dân địa phương"]},
 {k:"tried",t:"Bạn đã dùng thử",o:["Trà của nhóm","App Mật thư Việt Bắc","Cả trà và app"]},
 {k:"taste",t:"Hương vị trà",o:["1","2","3","4","5"],star:1,need:"tea"},
 {k:"pack",t:"Bao bì đẹp, hợp làm quà",o:["1","2","3","4","5"],star:1,need:"tea"},
 {k:"price",t:"Giá 30.000 đ / 100 g chè",o:["Rẻ","Hợp lí","Hơi cao","Cao"],need:"tea"},
 {k:"easy",t:"App dễ sử dụng",o:["1","2","3","4","5"],star:1,need:"app"},
 {k:"learn",t:"Qua app, bạn biết thêm về di tích Thái Nguyên",o:["Biết thêm nhiều","Biết thêm một chút","Chưa biết thêm"],need:"app"},
 {k:"buy",t:"Bạn có muốn mua trà hoặc giới thiệu app cho người khác",o:["Chắc chắn có","Có thể","Chưa"]},
 {k:"box",t:"Mẫu hộp mới bạn thích nhất",o:["Đỏ son (Tết)","Xanh ngọc (Tri ân)","Hồng sen (8/3, 20/10)","Màu giấy kraft (du lịch)","Giữ hộp vàng cam hiện tại"]}
];
const Survey=(()=>{
 const need=(q,tried)=>!q.need||!tried||tried==="Cả trà và app"||(q.need==="tea"?tried==="Trà của nhóm":tried==="App Mật thư Việt Bắc");
 const avg=(m)=>{let n=0,s=0;for(const[k,v]of Object.entries(m||{})){const x=+k;if(x>=1&&x<=5){n+=v;s+=x*v}}return n?(s/n).toFixed(1):"–"};
 /* Bảng tổng hợp kết quả thật */
 const stats=async el=>{if(!el)return;let r=null;try{r=await Store.surveyStats()}catch(e){}
  if(!r){const n=Store.mySurveys().length;el.innerHTML=`<p class="note">Số liệu chung của mọi người sẽ hiện ở đây khi app kết nối Google Sheets. Máy này đã gửi ${n} phiếu.</p>`;return}
  if(!r.total){el.innerHTML=`<p class="note">Chưa có phiếu nào. Kết quả sẽ hiện khi có người trả lời.</p>`;return}
  const bar=(q)=>{const m=r.counts[q.k]||{},tot=Object.values(m).reduce((a,b)=>a+b,0)||1;return `<div class="sq"><h4>${esc(q.t)}${q.star?` <small>trung bình ${avg(m)} / 5</small>`:""}</h4>${q.o.map(o=>{const c=m[o]||0;return `<div class="sbar"><span class="${q.star?"sst":""}">${q.star?"★".repeat(+o):esc(o)}</span><i><em style="width:${c/tot*100}%"></em></i><b>${c}</b></div>`}).join("")}</div>`};
  el.innerHTML=`<p class="stot"><b>${r.total}</b> phiếu trả lời thật</p><div class="sgrid">${SURVEY.map(bar).join("")}</div>`};
 const show=el=>{let a={};
  const draw=()=>{const qs=SURVEY.filter(q=>need(q,a.tried)),done=qs.filter(q=>a[q.k]).length;
   el.innerHTML=`<div class="band surhero"><div class="wrap"><span class="kick">Khảo sát 1 phút</span><h1>Bạn thấy trà và app thế nào?</h1><p class="lead">Ý kiến của bạn giúp nhóm học sinh ${esc((window.MTVB_CONFIG||{}).school||"")} làm sản phẩm tốt hơn. Phiếu không hỏi họ tên, số điện thoại.</p><div class="prog"><i style="width:${done/qs.length*100}%"></i></div><p class="note">${done}/${qs.length} câu</p></div></div>
   <div class="band"><div class="wrap"><form class="surf" id="surF">${qs.map((q,i)=>`<fieldset class="sq1 ${a[q.k]?"ok":""}"><legend><span>${i+1}</span>${esc(q.t)}</legend><div class="sopts ${q.star?"star":""}">${q.o.map(o=>`<button type="button" class="${a[q.k]===o?"on":""}" data-q="${q.k}" data-v="${esc(o)}">${q.star?"★":esc(o)}${q.star?`<small>${o}</small>`:""}</button>`).join("")}</div></fieldset>`).join("")}
    <fieldset class="sq1"><legend><span>${qs.length+1}</span>Góp ý thêm cho nhóm (không bắt buộc)</legend><textarea id="surC" rows="3" maxlength="400" placeholder="Bạn thích điều gì? Nhóm nên sửa gì?">${esc(a.comment||"")}</textarea>
    <label class="ck"><input type="checkbox" id="surOk" ${a.ok?"checked":""}> Đồng ý cho nhóm đăng góp ý này lên mục Đánh giá (ẩn danh, sau khi cô duyệt)</label></fieldset>
    <p class="fb" id="surE"></p><button class="btn big" id="surGo">${ic("send",20)} Gửi phiếu khảo sát</button></form></div></div>
   <div class="band soft"><div class="wrap"><div class="shead"><span class="kick dark">Kết quả</span><h2>Mọi người đã trả lời</h2></div><div id="surS"></div></div></div>`;
   el.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{a[b.dataset.q]=b.dataset.v;FX.play("click");const y=window.scrollY;a.comment=$("#surC").value;a.ok=$("#surOk").checked;draw();window.scrollTo(0,y)});
   $("#surF").onsubmit=async e=>{e.preventDefault();a.comment=$("#surC").value.trim();a.ok=$("#surOk").checked;const miss=qs.filter(q=>!a[q.k]);
    if(miss.length){$("#surE").textContent="Bạn còn "+miss.length+" câu chưa chọn (câu "+(qs.indexOf(miss[0])+1)+").";return}
    if(/(\d[\s.]?){9,}/.test(a.comment)){$("#surE").textContent="Vui lòng không ghi số điện thoại trong góp ý.";return}
    $("#surGo").disabled=true;const ans={};qs.forEach(q=>ans[q.k]=a[q.k]);
    try{await Store.survey({answers:ans,comment:a.comment});
     const st5=+(ans.taste||ans.easy||0);
     if(a.ok&&a.comment.length>=10&&st5)try{await Store.review({name:ans.who,about:ans.tried==="App Mật thư Việt Bắc"?"app":"tra",stars:st5,content:a.comment})}catch(_){}
     FX.play("win");FX.confetti(70);FX.say&&FX.say("Cảm ơn bạn đã góp ý cho nhóm!","happy");
     el.querySelector("#surF").outerHTML=`<div class="done"><div class="okc">${ic("check",44)}</div><h2>Cảm ơn bạn đã trả lời!</h2><p>Ý kiến của bạn đã được ghi lại. Mời bạn xem trà của nhóm hoặc chơi tiếp hành trình.</p><div class="row" style="justify-content:center"><a class="btn" href="#cua-hang">Xem trà</a><a class="btn alt" href="#ban-do">Chơi hành trình</a><button class="btn alt" id="surAgain">Phiếu cho người tiếp theo</button></div></div>`;
     $("#surAgain").onclick=()=>{a={};draw();window.scrollTo(0,0)};stats($("#surS"))}
    catch(err){$("#surE").textContent="Chưa gửi được: "+err.message;$("#surGo").disabled=false}};
   stats($("#surS"))};
  draw()};
 return{show,stats};
})();
window.Survey=Survey;
