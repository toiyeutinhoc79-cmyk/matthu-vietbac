/**
 * MẬT THƯ VIỆT BẮC – Máy chủ lưu dữ liệu bằng Google Sheets
 * Cách dùng: dán mã này vào script.google.com, bấm Triển khai > Ứng dụng web (Thực thi: Tôi; Truy cập: Bất kỳ ai).
 * Không cần chạy setup(): bảng tính tự tạo trong thư mục DỰ ÁN KHỞI NGHIỆP ở lần dùng đầu tiên.
 */
const FOLDER_ID = '136bq4XKU3ka2JvTPsjXdUpvG7nBDuK3M';           // thư mục "DỰ ÁN KHỞI NGHIỆP"
const FILE_NAME = 'Mật thư Việt Bắc – Dữ liệu ứng dụng';
/* TRANG QUẢN TRỊ (#quan-tri trên website)
   Cô điền mật khẩu vào ADMIN_PASS NGAY TRONG trình soạn thảo Apps Script.
   KHÔNG điền mật khẩu vào bản Code.gs trên GitHub: kho GitHub công khai, ai cũng đọc được. */
const ADMIN_USER = 'admin';   // tên đăng nhập (không phân biệt chữ hoa, chữ thường)
const ADMIN_PASS = '';        // ← điền mật khẩu quản trị ở đây, trong Apps Script
const SHEETS = {
  TaiKhoan: ['Thời gian', 'Tên đăng nhập', 'Họ tên', 'Vai trò', 'Trường', 'Lớp', 'Mã băm mật khẩu'],
  TienDo:   ['Thời gian', 'Tên đăng nhập', 'Mã trạm', 'Tên trạm', 'Trò chơi', 'Điểm', 'Điểm tối đa', 'Số sao', 'Đã nhận dấu'],
  DonHang:  ['Thời gian', 'Mã đơn', 'Tên đăng nhập', 'Khách hàng', 'Số điện thoại', 'Cách nhận', 'Địa chỉ', 'Sản phẩm', 'Tạm tính', 'Giảm giá', 'Phí giao', 'Thanh toán', 'Ghi chú', 'Trạng thái', 'Đã nhận (đ)', 'Ngày nhận tiền', 'Hình thức nhận'],
  ThuChi:   ['Thời gian', 'Mã', 'Ngày', 'Loại', 'Khoản mục', 'Nội dung', 'Số tiền (đ)', 'Hình thức', 'Mã đơn'],
  TacPham:  ['Thời gian', 'Mã', 'Tên đăng nhập', 'Tác giả', 'Lớp', 'Loại', 'Tiêu đề', 'Nội dung', 'Duyệt'],
  BinhChon: ['Thời gian', 'Tên đăng nhập', 'Chủ đề', 'Lựa chọn', 'Lí do'],
  DanhGia:  ['Thời gian', 'Mã', 'Tên hiển thị', 'Đánh giá về', 'Số sao', 'Nội dung', 'Duyệt'],
  TuongTac: ['Thời gian', 'Loại', 'Mã máy'],
  TruyCap:  ['Thời gian', 'Ngày', 'Mã máy'],
  KhaoSat:  ['Thời gian', 'Đối tượng', 'Đã dùng thử', 'Hương vị trà', 'Bao bì', 'Giá', 'App dễ dùng', 'Biết thêm di tích', 'Mua, giới thiệu', 'Mẫu hộp thích', 'Góp ý']
};

/** Chạy MỘT LẦN: tạo bảng tính trong thư mục DỰ ÁN KHỞI NGHIỆP và các trang tính. */
function setup() {
  let folder;
  try { folder = DriveApp.getFolderById(FOLDER_ID); } catch (e) { folder = DriveApp.getRootFolder(); } // không mở được thư mục thì để ở Drive của tôi
  const found = folder.getFilesByName(FILE_NAME);
  let ss;
  if (found.hasNext()) {
    ss = SpreadsheetApp.open(found.next());
  } else {
    ss = SpreadsheetApp.create(FILE_NAME);
    DriveApp.getFileById(ss.getId()).moveTo(folder);
  }
  Object.keys(SHEETS).forEach(function (name) {
    const head = SHEETS[name];
    const sh = ss.getSheetByName(name) || ss.insertSheet(name);
    sh.getRange(1, 1, 1, head.length).setValues([head])
      .setFontWeight('bold').setBackground('#1d5c34').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.autoResizeColumns(1, head.length);
  });
  ss.getSheets().forEach(function (sh) {
    if (!SHEETS[sh.getName()] && ss.getSheets().length > 1) ss.deleteSheet(sh);
  });
  PropertiesService.getScriptProperties().setProperty('SS_ID', ss.getId());
  Logger.log('Đã tạo bảng tính: ' + ss.getUrl());
}

function doGet() { ensure_(); return out_({ ok: true, service: 'Mật thư Việt Bắc', ready: true }); }

/** Tự tạo bảng tính nếu chưa có (hoặc bảng cũ đã bị xóa). */
function ensure_() {
  const id = PropertiesService.getScriptProperties().getProperty('SS_ID');
  if (id) { try { SpreadsheetApp.openById(id); return id; } catch (e) {} }
  setup();
  return PropertiesService.getScriptProperties().getProperty('SS_ID');
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const body = JSON.parse(e.postData.contents);
    return out_(Object.assign({ ok: true }, handle_(body)));
  } catch (err) {
    return out_({ ok: false, error: String(err && err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

function handle_(b) {
  const u = String(b.username || '').trim().toLowerCase();
  if (String(b.action).indexOf('admin') === 0) return admin_(b);
  switch (b.action) {
    case 'register': {
      if (!/^[a-z0-9_.]{3,30}$/.test(u)) throw new Error('Tên đăng nhập không hợp lệ.');
      if (!/^[0-9a-fx]{6,64}$/.test(String(b.hash))) throw new Error('Dữ liệu mật khẩu không hợp lệ.');
      if (findUser_(u)) throw new Error('Tên đăng nhập này đã có người dùng.');
      sheet_('TaiKhoan').appendRow([new Date(), u, clean_(b.name, 60), clean_(b.role, 20), clean_(b.school, 80), clean_(b.cls, 20), String(b.hash)]);
      return { user: { username: u, name: b.name, role: b.role, school: b.school, cls: b.cls } };
    }
    case 'login': {
      const f = findUser_(u);
      if (!f || String(f[6]) !== String(b.hash)) throw new Error('Sai tên đăng nhập hoặc mật khẩu.');
      return { user: { username: u, name: f[2], role: f[3], school: f[4], cls: f[5] }, progress: progress_(u) };
    }
    case 'progress': {
      auth_(u, b.hash);
      sheet_('TienDo').appendRow([new Date(), u, clean_(b.station, 20), clean_(b.stationName, 60), clean_(b.game, 40),
        Number(b.score) || 0, Number(b.max) || 0, Number(b.stars) || 0, b.stamped ? 'Có' : 'Chưa']);
      return {};
    }
    case 'load': {
      auth_(u, b.hash);
      return { progress: progress_(u) };
    }
    case 'order': {
      const id = 'MT' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyMMddHHmmss');
      sheet_('DonHang').appendRow([new Date(), id, u, clean_(b.name, 60), clean_(b.phone, 20), clean_(b.way, 40), clean_(b.address, 160),
        clean_(b.items, 1000), Number(b.subtotal) || 0, Number(b.discount) || 0, Number(b.ship) || 0, Number(b.total) || 0, clean_(b.note, 300), b.pay === 'ck' ? 'Chờ xác nhận chuyển khoản' : 'Mới']);
      return { orderId: id };
    }
    case 'board': {
      // Điểm Bảng vàng = tổng số sao tốt nhất ở mỗi trạm/hoạt động × 10. Chỉ trả tên gọi và lớp.
      const acc = sheet_('TaiKhoan').getDataRange().getValues(), info = {};
      for (let i = 1; i < acc.length; i++) info[String(acc[i][1]).toLowerCase()] = { name: String(acc[i][2]).trim().split(/\s+/).pop(), cls: String(acc[i][5] || '') };
      const v = sheet_('TienDo').getDataRange().getValues(), best = {};
      for (let i = 1; i < v.length; i++) {
        const k = String(v[i][1]) + '|' + String(v[i][2]);
        best[k] = Math.max(best[k] || 0, Number(v[i][7]) || 0);
      }
      const pts = {};
      Object.keys(best).forEach(function (k) { const user = k.split('|')[0]; pts[user] = (pts[user] || 0) + best[k] * 10; });
      const people = Object.keys(pts).filter(function (x) { return info[x]; })
        .map(function (x) { return { u: x, name: info[x].name, cls: info[x].cls, pts: pts[x] }; })
        .sort(function (a, b) { return b.pts - a.pts; }).slice(0, 100);
      return { people: people };
    }
    case 'vote': {
      auth_(u, b.hash);
      const sh = sheet_('BinhChon'), v = sh.getDataRange().getValues(), topic = clean_(b.topic, 20);
      const row = [new Date(), u, topic, clean_(b.choice, 30), clean_(b.reason, 500)];
      for (let i = 1; i < v.length; i++) if (String(v[i][1]) === u && String(v[i][2]) === topic) { sh.getRange(i + 1, 1, 1, 5).setValues([row]); return {}; }
      sh.appendRow(row);
      return {};
    }
    case 'votes': {
      const v = sheet_('BinhChon').getDataRange().getValues(), C = ['Đồng ý', 'Không đồng ý', 'Còn phân vân'], n = [0, 0, 0], map = {};
      for (let i = 1; i < v.length; i++) if (String(v[i][2]) === String(b.topic)) { const c = String(v[i][3]), k = C.indexOf(c); if (k >= 0) n[k]++; map[c] = (map[c] || 0) + 1; }
      return { counts: n, map: map };
    }
    case 'review': {
      // Khách viết đánh giá: lưu với trạng thái "Chưa"; chỉ hiện khi cô ghi "Có" ở cột Duyệt
      const stars = Math.max(1, Math.min(5, Number(b.stars) || 0)), text = clean_(b.content, 400);
      if (text.length < 10) throw new Error('Nội dung đánh giá quá ngắn.');
      const id = 'DG' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyMMddHHmmss');
      sheet_('DanhGia').appendRow([new Date(), id, clean_(b.name, 40) || 'Khách hàng', b.about === 'app' ? 'App' : 'Trà', stars, text, 'Chưa']);
      return { id: id };
    }
    case 'reviews': {
      const v = sheet_('DanhGia').getDataRange().getValues(), w = [];
      for (let i = v.length - 1; i >= 1 && w.length < 60; i--) if (String(v[i][6]).trim() === 'Có')
        w.push({ at: v[i][0], name: String(v[i][2]), about: String(v[i][3]), stars: Number(v[i][4]) || 0, content: String(v[i][5]) });
      return { reviews: w };
    }
    case 'react': {
      // Lượt thích (mỗi máy tính một lần) và lượt chia sẻ thật
      const kind = b.kind === 'share' ? 'share' : 'like', dev = clean_(b.device, 20), sh = sheet_('TuongTac');
      if (kind === 'like') { const v = sh.getDataRange().getValues(); for (let i = 1; i < v.length; i++) if (v[i][1] === 'like' && String(v[i][2]) === dev) return {}; }
      sh.appendRow([new Date(), kind, dev]);
      return {};
    }
    case 'survey': {
      // Phiếu khảo sát: không có họ tên, số điện thoại
      const a = JSON.parse(b.answers || '{}'), K = ['who', 'tried', 'taste', 'pack', 'price', 'easy', 'learn', 'buy', 'box'];
      if (!a.who || !a.tried) throw new Error('Phiếu chưa đủ câu trả lời.');
      sheet_('KhaoSat').appendRow([new Date()].concat(K.map(function (k) { return clean_(a[k] || '', 40); })).concat([clean_(b.comment, 400)]));
      return {};
    }
    case 'surveyStats': {
      const v = sheet_('KhaoSat').getDataRange().getValues(), K = ['who', 'tried', 'taste', 'pack', 'price', 'easy', 'learn', 'buy', 'box'], c = {};
      K.forEach(function (k) { c[k] = {}; });
      for (let i = 1; i < v.length; i++) K.forEach(function (k, j) { const x = String(v[i][j + 1]); if (x) c[k][x] = (c[k][x] || 0) + 1; });
      return { total: Math.max(0, v.length - 1), counts: c };
    }
    case 'visit': {
      // Lượt truy cập thật: mỗi máy ghi tối đa 1 dòng mỗi ngày (trình duyệt tự giới hạn), không lưu thông tin cá nhân
      const dev = clean_(b.device, 20); if (!dev) return {};
      sheet_('TruyCap').appendRow([new Date(), Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd'), dev]);
      CacheService.getScriptCache().remove('pub');
      return {};
    }
    case 'publicStats': {
      // Số liệu công khai, chỉ là các con số đếm từ bảng tính, không có tên hay số điện thoại
      const c = CacheService.getScriptCache(), hit = c.get('pub'); if (hit) return JSON.parse(hit);
      const tc = rows_('TruyCap'), td = rows_('TienDo'), od = rows_('DonHang'), dg = rows_('DanhGia'), tt = rows_('TuongTac');
      const dv = {}; tc.forEach(function (r) { dv[String(r[2])] = 1; });
      const today = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
      const first = tc.length ? tc[0][0] : null;
      const o = { visits: tc.length, visitors: Object.keys(dv).length, today: tc.filter(function (r) { return String(r[1]) === today; }).length,
        since: first, accounts: rows_('TaiKhoan').length, plays: td.length, stamps: td.filter(function (r) { return r[8] === 'Có'; }).length,
        orders: od.filter(function (r) { return String(r[13]) !== 'Đã hủy'; }).length, delivered: od.filter(function (r) { return String(r[13]) === 'Đã giao'; }).length,
        reviews: dg.filter(function (r) { return String(r[6]).trim() === 'Có'; }).length, surveys: rows_('KhaoSat').length,
        likes: tt.filter(function (r) { return r[1] === 'like'; }).length, shares: tt.filter(function (r) { return r[1] === 'share'; }).length };
      c.put('pub', JSON.stringify(o), 300);
      return o;
    }
    case 'reactions': {
      const v = sheet_('TuongTac').getDataRange().getValues(); let like = 0, share = 0;
      for (let i = 1; i < v.length; i++) { if (v[i][1] === 'like') like++; else if (v[i][1] === 'share') share++; }
      return { like: like, share: share };
    }
    case 'submit': {
      auth_(u, b.hash);
      const f = findUser_(u), id = 'TP' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyMMddHHmmss');
      sheet_('TacPham').appendRow([new Date(), id, u, clean_(f[2], 60), clean_(f[5], 20), clean_(b.kind, 20), clean_(b.title, 80), clean_(b.content, 2000), 'Chưa']);
      return { id: id };
    }
    case 'works': {
      // Chỉ trả các bài thầy cô đã ghi "Có" ở cột Duyệt
      const v = sheet_('TacPham').getDataRange().getValues(), w = [];
      for (let i = v.length - 1; i >= 1 && w.length < 30; i--) if (String(v[i][8]).trim() === 'Có')
        w.push({ author: String(v[i][3]).trim().split(/\s+/).pop(), cls: String(v[i][4]), kind: String(v[i][5]), title: String(v[i][6]), content: String(v[i][7]) });
      return { works: w };
    }
  }
  throw new Error('Yêu cầu không hợp lệ.');
}

/* ---------- Quản trị ---------- */
function adminAuth_(b) {
  if (!ADMIN_PASS) throw new Error('Chưa đặt mật khẩu quản trị: mở Apps Script, điền ADMIN_PASS rồi triển khai phiên bản mới.');
  const cache = CacheService.getScriptCache(), fails = Number(cache.get('adm_fail') || 0);
  if (fails >= 5) throw new Error('Nhập sai quá 5 lần. Trang quản trị tạm khóa 10 phút.');
  if (String(b.adminUser || '').trim().toLowerCase() !== ADMIN_USER || String(b.adminPass || '') !== ADMIN_PASS) {
    cache.put('adm_fail', String(fails + 1), 600);
    throw new Error('Sai tên đăng nhập hoặc mật khẩu quản trị.');
  }
  cache.remove('adm_fail');
}
function rows_(name) { return sheet_(name).getDataRange().getValues().slice(1); }
function admin_(b) {
  adminAuth_(b);
  if (b.action === 'adminLogin') return {};
  if (b.action === 'adminSet') {
    // Đổi trạng thái đơn hàng, duyệt đánh giá, duyệt bài học sinh
    const T = { DonHang: { col: 14, ok: ['Mới', 'Chờ xác nhận chuyển khoản', 'Đã nhận tiền', 'Đang giao', 'Đã giao', 'Đã hủy'] },
                DanhGia: { col: 7, ok: ['Có', 'Chưa', 'Không'] }, TacPham: { col: 9, ok: ['Có', 'Chưa', 'Không'] } }[b.sheet];
    if (!T || T.ok.indexOf(b.value) < 0) throw new Error('Thao tác không hợp lệ.');
    const sh = sheet_(b.sheet), v = sh.getDataRange().getValues();
    for (let i = 1; i < v.length; i++) if (String(v[i][1]) === String(b.id)) {
      sh.getRange(i + 1, T.col).setValue(b.value);
      if (b.sheet === 'DonHang') {
        // Chuyển sang "Đã nhận tiền / Đang giao / Đã giao" mà chưa ghi tiền: tự ghi đủ số tiền của đơn. Hủy đơn: xóa khoản thu.
        head_('DonHang');
        const r = sh.getRange(i + 1, 1, 1, 17).getValues()[0];
        if (b.value === 'Đã hủy') { sh.getRange(i + 1, 15, 1, 3).setValues([['', '', '']]); cashOrder_(r, 0); }
        else if (PAID.indexOf(b.value) >= 0 && !Number(r[14])) {
          const amt = Number(r[11]) || 0, way = String(v[i][13]) === 'Chờ xác nhận chuyển khoản' ? 'Chuyển khoản' : 'Tiền mặt', day = day_();
          if (amt) { sh.getRange(i + 1, 15, 1, 3).setValues([[amt, day, way]]); cashOrder_(r, amt, way, day); }
        }
      }
      return { saved: true };
    }
    throw new Error('Không tìm thấy mã ' + b.id + '.');
  }
  if (b.action === 'adminPay') {
    // Cập nhật khoản tiền đã nhận của một đơn hàng (số tiền, hình thức, ngày nhận)
    const amt = money_(b.amount), sh = head_('DonHang'), v = sh.getDataRange().getValues();
    for (let i = 1; i < v.length; i++) if (String(v[i][1]) === String(b.id)) {
      const way = METHODS.indexOf(b.method) >= 0 ? b.method : 'Chuyển khoản', day = day_(b.date);
      sh.getRange(i + 1, 15, 1, 3).setValues([[amt || '', amt ? day : '', amt ? way : '']]);
      if (amt && (String(v[i][13]) === 'Mới' || String(v[i][13]) === 'Chờ xác nhận chuyển khoản')) sh.getRange(i + 1, 14).setValue('Đã nhận tiền');
      cashOrder_(v[i], amt, way, day);
      return { saved: true };
    }
    throw new Error('Không tìm thấy mã ' + b.id + '.');
  }
  if (b.action === 'adminCash') {
    // Ghi một khoản thu hoặc chi khác (mua chè, bao bì, in tem, vận chuyển…)
    const amt = money_(b.amount);
    if (!amt) throw new Error('Số tiền phải lớn hơn 0.');
    const kind = b.kind === 'Chi' ? 'Chi' : 'Thu', id = 'TC' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyMMddHHmmss') + Math.floor(Math.random() * 90 + 10);
    head_('ThuChi').appendRow([new Date(), id, day_(b.date), kind, clean_(b.cat || 'Khác', 40), clean_(b.content, 200), amt, METHODS.indexOf(b.method) >= 0 ? b.method : 'Tiền mặt', '']);
    return { saved: true, id: id };
  }
  if (b.action === 'adminCashDel') {
    const sh = head_('ThuChi'), v = sh.getDataRange().getValues();
    for (let i = 1; i < v.length; i++) if (String(v[i][1]) === String(b.id)) {
      if (String(v[i][8])) throw new Error('Khoản này gắn với đơn ' + v[i][8] + ': hãy sửa ở thẻ Đơn hàng.');
      sh.deleteRow(i + 1); return { saved: true };
    }
    throw new Error('Không tìm thấy khoản ' + b.id + '.');
  }
  if (b.action !== 'adminData') throw new Error('Yêu cầu không hợp lệ.');
  const tc = rows_('TruyCap'), dvs = {}; tc.forEach(function (r) { dvs[String(r[2])] = 1; });
  const acc = rows_('TaiKhoan'), od = rows_('DonHang'), dg = rows_('DanhGia'), tp = rows_('TacPham'), td = rows_('TienDo'), tt = rows_('TuongTac');
  const roles = {}; acc.forEach(function (r) { roles[r[3]] = (roles[r[3]] || 0) + 1; });
  head_('DonHang'); const tcx = rows_('ThuChi');
  let revenue = 0, expense = 0, pending = 0, due = 0;
  tcx.forEach(function (r) { if (String(r[3]) === 'Chi') expense += Number(r[6]) || 0; else revenue += Number(r[6]) || 0; });
  od.forEach(function (r) { const st = String(r[13]); if (st === 'Mới' || st === 'Chờ xác nhận chuyển khoản') pending++;
    if (st !== 'Đã hủy') due += Math.max(0, (Number(r[11]) || 0) - (Number(r[14]) || 0)); });
  const last = function (a, n, f) { return a.slice(-n).reverse().map(f); };
  return {
    sheetUrl: SpreadsheetApp.openById(ensure_()).getUrl(),
    stats: { visits: tc.length, visitors: Object.keys(dvs).length, accounts: acc.length, roles: roles, orders: od.length, pending: pending, revenue: revenue, expense: expense, due: due, money: true, plays: td.length,
      stamps: td.filter(function (r) { return r[8] === 'Có'; }).length, surveys: rows_('KhaoSat').length,
      reviewsWait: dg.filter(function (r) { return String(r[6]).trim() !== 'Có' && String(r[6]).trim() !== 'Không'; }).length,
      worksWait: tp.filter(function (r) { return String(r[8]).trim() !== 'Có' && String(r[8]).trim() !== 'Không'; }).length,
      likes: tt.filter(function (r) { return r[1] === 'like'; }).length, shares: tt.filter(function (r) { return r[1] === 'share'; }).length },
    orders: last(od, 80, function (r) { return { at: r[0], id: r[1], user: r[2], name: r[3], phone: String(r[4]), way: r[5], address: r[6], items: r[7], total: Number(r[11]) || 0, note: r[12], status: String(r[13]), paid: Number(r[14]) || 0, paidAt: day_(r[15], true), paidBy: String(r[16] || '') }; }),
    cash: last(tcx, 200, function (r) { return { at: r[0], id: r[1], day: day_(r[2], true), kind: String(r[3]), cat: String(r[4]), content: String(r[5]), amount: Number(r[6]) || 0, method: String(r[7]), order: String(r[8] || '') }; }),
    reviews: last(dg, 80, function (r) { return { at: r[0], id: r[1], name: r[2], about: r[3], stars: Number(r[4]) || 0, content: r[5], ok: String(r[6]).trim() }; }),
    works: last(tp, 60, function (r) { return { at: r[0], id: r[1], author: r[3], cls: r[4], kind: r[5], title: r[6], content: String(r[7]).slice(0, 600), ok: String(r[8]).trim() }; }),
    accounts: last(acc, 60, function (r) { return { at: r[0], user: r[1], name: r[2], role: r[3], school: r[4], cls: r[5] }; })
  };
}

/* ---- Sổ thu chi ---- */
const PAID = ['Đã nhận tiền', 'Đang giao', 'Đã giao'];
const METHODS = ['Chuyển khoản', 'Tiền mặt'];
function money_(x) { const n = Math.round(Number(String(x == null ? '' : x).replace(/[^\d]/g, '')) || 0); if (n > 100000000) throw new Error('Số tiền quá lớn.'); return n; }
/** Ngày dạng dd/MM/yyyy. Nhận chuỗi yyyy-mm-dd từ ô chọn ngày; để trống là hôm nay. */
function day_(x, keep) {
  if (x instanceof Date) return Utilities.formatDate(x, 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy');
  const s = String(x == null ? '' : x).trim(), m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return m[3] + '/' + m[2] + '/' + m[1];
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(s)) return s;
  return keep ? s : Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy');
}
/** Bổ sung tiêu đề cột mới cho trang tính đã có từ trước (ví dụ 3 cột tiền của DonHang). */
function head_(name) {
  const sh = sheet_(name), h = SHEETS[name], cur = sh.getRange(1, 1, 1, h.length).getValues()[0];
  if (cur.join('|') !== h.join('|')) sh.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold').setBackground('#1d5c34').setFontColor('#ffffff');
  return sh;
}
/** Mỗi đơn có tối đa một dòng "Thu – Bán trà" trong ThuChi, luôn khớp với số tiền đã nhận của đơn. */
function cashOrder_(r, amt, way, day) {
  const sh = head_('ThuChi'), v = sh.getDataRange().getValues(), id = String(r[1]);
  let row = 0; for (let i = 1; i < v.length; i++) if (String(v[i][8]) === id) { row = i + 1; break; }
  if (!amt) { if (row) sh.deleteRow(row); return; }
  const line = [new Date(), 'TC' + id, day || day_(), 'Thu', 'Bán trà', clean_('Đơn ' + id + ' · ' + (r[3] || 'Khách') + ' · ' + r[7], 200), amt, way || 'Chuyển khoản', id];
  if (row) sh.getRange(row, 1, 1, line.length).setValues([line]); else sh.appendRow(line);
}

function sheet_(name) {
  const ss = SpreadsheetApp.openById(ensure_());
  let sh = ss.getSheetByName(name);
  if (!sh && SHEETS[name]) { sh = ss.insertSheet(name); sh.getRange(1, 1, 1, SHEETS[name].length).setValues([SHEETS[name]]).setFontWeight('bold').setBackground('#1d5c34').setFontColor('#ffffff'); sh.setFrozenRows(1); }
  return sh;
}
function findUser_(u) {
  const v = sheet_('TaiKhoan').getDataRange().getValues();
  for (let i = 1; i < v.length; i++) if (String(v[i][1]).toLowerCase() === u) return v[i];
  return null;
}
function auth_(u, h) {
  const f = findUser_(u);
  if (!f || String(f[6]) !== String(h)) throw new Error('Phiên đăng nhập không hợp lệ, hãy đăng nhập lại.');
}
function progress_(u) {
  const v = sheet_('TienDo').getDataRange().getValues(), p = {};
  for (let i = 1; i < v.length; i++) {
    if (String(v[i][1]) !== u) continue;
    const k = String(v[i][2]), o = p[k] || { score: 0, stars: 0, stamped: false };
    o.score = Math.max(o.score, Number(v[i][5]) || 0);
    o.stars = Math.max(o.stars, Number(v[i][7]) || 0);
    o.stamped = o.stamped || v[i][8] === 'Có';
    p[k] = o;
  }
  return p;
}
/** Chống chèn công thức vào bảng tính và giới hạn độ dài. */
function clean_(s, n) {
  s = String(s == null ? '' : s).slice(0, n || 100);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
