/* Dữ liệu và hàm dùng chung */
const S=[
{id:"atk",n:"ATK Định Hóa",p:"Xã Phú Đình, tỉnh Thái Nguyên",x:.22,y:.12,img:"img/atk.jpg",tags:["Lịch sử","Ngữ văn","GDCD"],
 story:"ATK (An toàn khu) là trung tâm lãnh đạo cuộc kháng chiến chống thực dân Pháp. Từ 1946 đến 1954, Chủ tịch Hồ Chí Minh cùng các cơ quan Trung ương Đảng, Chính phủ làm việc tại đây. Gần đó có đồi Tỉn Keo, đèo De, núi Hồng.",
 riddle:"Lán nhỏ trên đồi, nơi quyết định một chiến dịch làm nên lịch sử năm 1953–1954.",key:"TIN KEO",
 qs:[["Lịch sử","Từ 1946 đến 1954, ATK Định Hóa là gì?",["Trung tâm lãnh đạo cuộc kháng chiến chống Pháp","Kinh đô của nhà Lý","Khu công nghiệp gang thép"],0],
 ["Lịch sử","Tại lán Tỉn Keo (Phú Đình), cuối năm 1953 Bộ Chính trị quyết định mở chiến dịch nào?",["Chiến dịch Biên giới","Chiến dịch Điện Biên Phủ","Chiến dịch Hồ Chí Minh"],1],
 ["Ngữ văn","“Tiếng suối trong như tiếng hát xa” mở đầu bài thơ nào Bác viết ở chiến khu Việt Bắc?",["Cảnh khuya","Ngắm trăng","Nhớ rừng"],0]]},
{id:"khuonmanh",n:"Rừng Khuôn Mánh",p:"Xã Tràng Xá, tỉnh Thái Nguyên",x:.84,y:.2,l:1,img:"img/khuonmanh.jpg",tags:["Lịch sử","Địa lí"],
 story:"Rừng Khuôn Mánh (nay thuộc xã Tràng Xá, tỉnh Thái Nguyên; trước đây thuộc huyện Võ Nhai) là nơi ra đời Trung đội Cứu quốc quân II năm 1941, một trong những tổ chức vũ trang tiền thân của Quân đội Nhân dân Việt Nam.",
 riddle:"Huyện vùng cao phía đông bắc, núi đá vôi trùng điệp, nơi trung đội Cứu quốc quân II ra đời.",key:"VO NHAI",
 qs:[["Lịch sử","Đơn vị vũ trang nào được thành lập tại rừng Khuôn Mánh năm 1941?",["Trung đội Cứu quốc quân II","Đội Việt Nam Tuyên truyền Giải phóng quân","Đội du kích Ba Tơ"],0],
 ["Địa lí","Địa hình nổi bật của vùng Võ Nhai là gì?",["Đồng bằng phù sa","Núi đá vôi nhiều hang động","Cồn cát ven biển"],1],
 ["GDCD","Người dân nuôi giấu, che chở bộ đội thể hiện phẩm chất nào?",["Đoàn kết, yêu nước","Ích kỷ","Thờ ơ"],0]]},
{id:"denduom",n:"Đền Đuổm",p:"Xã Phú Lương, tỉnh Thái Nguyên",x:.5,y:.32,img:"img/denduom.jpg",tags:["Lịch sử","GDĐP","GDCD"],
 story:"Đền Đuổm nằm dưới chân núi Điểm Sơn (nay thuộc xã Phú Lương, tỉnh Thái Nguyên), được xây từ thời Lý, thờ phò mã Dương Tự Minh cùng hai vợ là công chúa Diên Bình và Thiều Dung.",
 riddle:"Triều đại đã gả công chúa cho Dương Tự Minh, người giữ yên vùng biên viễn phía bắc.",key:"NHA LY",
 qs:[["Lịch sử","Dương Tự Minh là danh tướng của triều đại nào?",["Nhà Lý","Nhà Nguyễn","Nhà Hồ"],0],
 ["GDĐP","Đền Đuổm thờ Dương Tự Minh cùng ai?",["Hai công chúa Diên Bình và Thiều Dung","Hai Bà Trưng","Bà Triệu"],0],
 ["GDCD","Hành vi nào đúng khi tham quan đền?",["Khắc tên lên cột","Ăn mặc lịch sự, giữ trật tự, không xả rác","Leo lên bệ thờ chụp ảnh"],1]]},
{id:"baotang",n:"Bảo tàng Văn hóa các dân tộc Việt Nam",p:"Trung tâm tỉnh Thái Nguyên",x:.56,y:.62,l:1,sn:"Bảo tàng Dân tộc",img:"img/baotang.jpg",tags:["GDĐP","Ngữ văn"],
 story:"Bảo tàng xây dựng năm 1960 ở trung tâm tỉnh Thái Nguyên, trưng bày di sản văn hóa của 54 dân tộc Việt Nam. Hát Then, đàn tính của người Tày, Nùng là nét đặc sắc của Việt Bắc.",
 riddle:"Lời hát nghi lễ của người Tày, Nùng, Thái, được UNESCO ghi danh năm 2019.",key:"THEN",
 qs:[["GDĐP","Bảo tàng giới thiệu di sản văn hóa của bao nhiêu dân tộc Việt Nam?",["54","45","64"],0],
 ["GDĐP","Nhạc cụ thường đi cùng hát Then là gì?",["Đàn tính","Đàn bầu","Đàn T'rưng"],0],
 ["GDCD","Giữ gìn bản sắc dân tộc, học sinh có thể làm gì?",["Chê cười trang phục dân tộc","Tìm hiểu, giới thiệu văn hóa quê hương với bạn bè","Không quan tâm"],1]]},
{id:"chuahang",n:"Chùa Hang",p:"Phường Linh Sơn, tỉnh Thái Nguyên",x:.8,y:.46,l:1,img:"img/chuahang.jpg",tags:["Địa lí","Ngữ văn","GDCD"],
 story:"Chùa Hang được dựng trong hang núi, nay thuộc phường Linh Sơn, tỉnh Thái Nguyên. Văn bia trong chùa ca ngợi cảnh núi cao, “cỏ cây chen lá, đá chen hoa”.",
 riddle:"Ngôi chùa không xây giữa đồng, mà nép trong lòng núi đá.",key:"HANG",
 qs:[["Địa lí","Chùa Hang được dựng ở đâu?",["Trong hang núi đá","Trên đảo giữa hồ","Trên đỉnh núi tuyết"],0],
 ["Ngữ văn","“Cỏ cây chen lá, đá chen hoa” dùng biện pháp tu từ nổi bật nào?",["Điệp từ","Hoán dụ","Nói quá"],0],
 ["GDCD","Ở nơi thờ tự, cách ứng xử văn minh là:",["Nói to, chen lấn","Nhẹ nhàng, tôn trọng, giữ vệ sinh","Đốt nhiều vàng mã"],1]]},
{id:"doiche",n:"Đồi chè Tân Cương – La Bằng",p:"Xã Tân Cương · Xã Đại Phúc (La Bằng)",x:.3,y:.72,img:"img/doiche.jpg",tags:["Địa lí","Ngữ văn","GDĐP"],
 story:"Thái Nguyên nổi tiếng với chè Tân Cương (xã Tân Cương) và vùng chè La Bằng (xã Đại Phúc) dưới chân Tam Đảo. Câu ca dao “Chè Thái, gái Tuyên” nói về đặc sản của vùng đất này.",
 riddle:"Vùng chè nức tiếng gần trung tâm tỉnh, tên gọi như một “cương vực mới”.",key:"TAN CUONG",
 qs:[["Ngữ văn","Câu ca dao nào nói về chè Thái Nguyên?",["Chè Thái, gái Tuyên","Gió đưa cành trúc la đà","Đường vô xứ Nghệ quanh quanh"],0],
 ["Địa lí","Cây chè ở Thái Nguyên phát triển chủ yếu trên dạng địa hình nào?",["Đồi trung du","Bãi bồi ven biển","Cao nguyên đá"],0],
 ["GDCD","Khi mua chè, người tiêu dùng có trách nhiệm nên:",["Chọn sản phẩm có nguồn gốc rõ ràng","Chọn hàng rẻ nhất, không cần nguồn gốc","Mua hàng không nhãn mác"],0]]},
{id:"nuicoc",n:"Hồ Núi Cốc",p:"Xã Đại Phúc, tỉnh Thái Nguyên",x:.12,y:.48,img:"img/nuicoc.jpg",tags:["Ngữ văn","Địa lí","GDCD"],
 story:"Hồ Núi Cốc (xã Đại Phúc, tỉnh Thái Nguyên) là hồ nhân tạo trên sông Công. Tên hồ gắn với truyền thuyết tình yêu chàng Cốc và nàng Công.",
 riddle:"Nàng hóa thành dòng sông, chàng hóa thành núi; tên dòng sông là tên nàng.",key:"CONG",
 qs:[["Ngữ văn","Hồ Núi Cốc gắn với truyền thuyết về ai?",["Chàng Cốc và nàng Công","Sơn Tinh và Thủy Tinh","Thánh Gióng"],0],
 ["Địa lí","Hồ Núi Cốc được tạo nên bằng cách nào?",["Đắp đập ngăn sông Công","Miệng núi lửa cũ","Nước biển dâng"],0],
 ["GDCD","Việc làm nào giúp bảo vệ môi trường hồ?",["Xả rác xuống hồ","Mang rác về đúng nơi quy định","Bẻ cây làm kỷ niệm"],1]]},
{id:"denmuc",n:"Đền Mục – Lý Nam Đế",p:"Phường Vạn Xuân, tỉnh Thái Nguyên",x:.62,y:.9,img:"img/denmuc.jpg",tags:["Lịch sử","GDCD"],
 story:"Đền thờ Lý Nam Đế (Đền Mục) nay thuộc phường Vạn Xuân, tỉnh Thái Nguyên (trước đây thuộc thị xã Phổ Yên). Theo tài liệu địa phương, Lý Bí quê ở thôn Cổ Pháp, Tiên Phong. Năm 544 ông lên ngôi, đặt quốc hiệu Vạn Xuân.",
 riddle:"Quốc hiệu mong đất nước bền vững muôn mùa xuân, đặt năm 544.",key:"VAN XUAN",
 qs:[["Lịch sử","Năm 544, Lý Bí lên ngôi và đặt quốc hiệu là gì?",["Vạn Xuân","Đại Cồ Việt","Văn Lang"],0],
 ["Lịch sử","Lý Bí khởi nghĩa đánh đuổi quân xâm lược nào?",["Nhà Lương","Nhà Minh","Quân Nguyên"],0],
 ["GDCD","Câu tục ngữ thể hiện truyền thống tưởng nhớ người có công:",["Uống nước nhớ nguồn","Nước chảy đá mòn","Ăn cây nào rào cây ấy"],0]]}
];
{const O=["atk","denduom","khuonmanh","chuahang","baotang","nuicoc","doiche","denmuc"];S.sort((a,b)=>O.indexOf(a.id)-O.indexOf(b.id))}
const EV=[[544,"Lý Bí lập nước Vạn Xuân"],[1100,"Thời Lý: Dương Tự Minh giữ yên biên cương phía bắc (thế kỷ XII)"],[1941,"Thành lập Trung đội Cứu quốc quân II ở Khuôn Mánh"],[1947,"Bác Hồ ở chiến khu Việt Bắc, viết “Cảnh khuya”"],[1953,"Quyết định mở chiến dịch Điện Biên Phủ tại Tỉn Keo"],[1960,"Xây dựng Bảo tàng Văn hóa các dân tộc ở Thái Nguyên"],[2019,"UNESCO ghi danh Thực hành Then"]];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>s.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/gi,"d").toUpperCase().replace(/[^A-Z]/g,"");
const vnd=n=>n.toLocaleString("vi-VN")+" đ";
var st={};let STKEY="mtvb_guest";
const freshSt=()=>({done:{},open:{},best:{},xp:0,cart:[],lab:null,hist:[],badges:{}});
const loadSt=k=>{STKEY=k;let o={};try{o=JSON.parse(localStorage.getItem(k)||"{}")||{}}catch(e){}st=Object.assign(freshSt(),o);if(!Array.isArray(st.cart))st.cart=[];if(!Array.isArray(st.hist))st.hist=[]};
const save=()=>{try{localStorage.setItem(STKEY,JSON.stringify(st))}catch(e){}};
loadSt("mtvb_guest");
const toast=t=>{const e=$("#toast");e.textContent=t;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),2200)};
const count=()=>S.filter(s=>st.done[s.id]).length;
const enc=k=>k.split(" ").map(w=>[...w].map(c=>c.charCodeAt(0)-64).join("-")).join("  /  ");
const BMC=[["Đối tác chính","Hộ trồng chè, cơ sở chè Thái Nguyên; ban quản lý di tích; nhà trường, Đoàn Đội","t2"],["Hoạt động chính","Biên soạn mật thư, câu hỏi liên môn; đóng gói, chụp ảnh sản phẩm; vận hành app và điểm QR; bán hàng tại trường, hội chợ, di tích","t2"],["Giải pháp giá trị","Học sinh: học Sử, Văn, GDCD, GDĐP qua trò chơi tại chỗ. Du khách: 5 phút hiểu một di tích, không cần tải app. Người trồng chè: thêm kênh bán, câu chuyện cho sản phẩm","t2"],["Quan hệ khách hàng","Hộ chiếu tích dấu, ưu đãi khi đủ dấu; nhóm Zalo “KINH DOANH TRÀ”; mã giới thiệu của Đại sứ","" ],["Phân khúc khách hàng","Học sinh THCS và phụ huynh; du khách đến Thái Nguyên; người mua quà đặc sản","t2"],["Kênh","QR tại di tích; Zalo, Facebook trường; gian hàng hội chợ, Festival Trà","" ],["Cơ cấu chi phí","Nhập chè, bao bì (hộp, túi, gói hút chân không), tem trường, in bảng QR, tên miền và lưu trữ web (có thể miễn phí), quà tặng","w"],["Dòng doanh thu","Bán chè theo bảng giá (100 g 30.000 đ, 200 g 60.000 đ, 500 g 150.000 đ), hộp quà, túi quà; về sau: gói học trải nghiệm cho trường. Trích một phần lợi nhuận cho quỹ khuyến học, tu bổ di tích","w"]];
const CR=[["Sự cần thiết, đối tượng, tác động",20,"Số liệu khảo sát HS và du khách: bao nhiêu em biết 8 di tích? bao nhiêu khách mua chè làm quà?"],["Tính khả thi, tiềm năng",20,"Bảng chi phí 1 hộp trà; thỏa thuận với 1 HTX chè; kế hoạch mở rộng sang di tích khác (Ba Bể, Thái Hải, Căng Bá Vân)"],["Tính mới, sáng tạo",30,"Bán trà gắn với bài học di sản; mật thư theo truyền thống Đội; nội dung liên môn theo bài học địa phương"],["Sản phẩm minh chứng, hồ sơ",15,"App chạy thật, ảnh và video sản phẩm thật, bảng báo giá, video 3 phút, ảnh nhóm tự chụp có ghi nguồn"],["Năng lực, đóng góp đội",15,"Mỗi em phụ trách rõ: nội dung Sử, nội dung Văn GDCD, hình ảnh – truyền thông, lập trình, bán hàng thử"]];
const RD=[["Tháng 12/2026","Khảo sát 50 HS và 30 du khách; chụp ảnh di tích; viết 8 mật thư; chụp ảnh, quay video sản phẩm trà"],["Trước 31/12/2026","Hoàn thiện hồ sơ theo Phụ lục 01, nộp xét chọn cấp tỉnh"],["01–02/2027","Bán thử tại trường và hội chợ Tết; ghi số đơn, phản hồi; sửa app"],["03–04/2027","Chuẩn bị Vòng Bán kết, Chung kết nếu được chọn"]];
