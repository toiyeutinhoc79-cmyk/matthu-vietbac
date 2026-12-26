/* CẤU HÌNH KẾT NỐI GOOGLE SHEETS
   Sau khi triển khai Apps Script (xem HUONG-DAN.md), dán đường link Web App vào sheetUrl.
   Để trống: ứng dụng lưu tài khoản và tiến độ ngay trên máy (chế độ thử). */
window.MTVB_CONFIG={
  sheetUrl:"https://script.google.com/macros/s/AKfycbz2u80thUTdAjiVoTxKnkshVKpx1jemPz98EAmNpZPW4nssJXClu8HEw8O4aZGlBKe_7Q/exec",
  appUrl:"https://matthu-vietbac.vercel.app/", // website chính thức của app (in trên poster, mã QR, nút chia sẻ)
  zalo:"",                         // số Zalo nhận đơn hàng, ví dụ "0912 345 678" (có số thì hiện nút "Nhắn Zalo")
  zaloName:"Vũ Thị Dương Thùy",    // tên tài khoản Zalo hiển thị trên thẻ liên hệ và poster
  zaloImg:"img/zalo.png",          // ảnh mã QR Zalo
  zaloGroup:"KINH DOANH TRÀ",      // tên nhóm Zalo trên mã QR
  zaloGroupUrl:"https://zaloapp.com/qr/g/ifaljfuagp8b9fh12jjh?src=qr", // link mời vào nhóm (đọc từ mã QR)
  school:"Trường THCS Vạn Xuân 1", // tên trường (theo logo trên hộp, túi trà)
  phone:"097 2825351",             // số điện thoại đặt hàng (in trên bảng báo giá)
  phoneName:"Thùy",
  packPrice:{hop:20000,tui:10000}, // giá bao bì đề xuất cộng thêm: hộp quà, túi quà (gói chè đã gồm trong giá)
  bank:{                           // tài khoản nhận chuyển khoản, dùng để tạo mã VietQR có sẵn số tiền
    bin:"970418",                  // mã ngân hàng BIDV theo NAPAS
    bankName:"BIDV",
    bankFull:"Ngân hàng TMCP Đầu tư và Phát triển Việt Nam",
    acc:"8950242290",
    name:"VU THI DUONG THUY"
  },
  teacher:"Vũ Thị Dương Thùy",     // giáo viên hướng dẫn
  teamYear:"2026 – 2027",          // năm học của nhóm khởi nghiệp
  groupImg:"img/nhom.jpg",         // ảnh nhóm khởi nghiệp
  team:[]                          // thành viên (tùy chọn): [{name:"…", role:"Trưởng nhóm", job:"…"}]
};
/* Khi app chạy trên website riêng, các nút chia sẻ, poster, mã giới thiệu tự dùng địa chỉ của website đó */
(function(c){try{if(window.top===window&&/^https?:$/.test(location.protocol)&&!/(^|\.)claude|^localhost$|^127\./.test(location.hostname))c.appUrl=location.origin+location.pathname.replace(/index\.html$/,"")}catch(e){}})(window.MTVB_CONFIG);
