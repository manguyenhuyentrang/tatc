/* Phần 2: Hồ sơ, Hộp thư tống đạt */
var REC_STATS = { title: 'Tổng quan hồ sơ', stats: [{ value: '06', label: 'Đơn đã nộp' }, { value: '02', label: 'Vụ án tham gia' }, { value: '01', label: 'Vụ việc tham gia' }] };
var REC_MENU = [[
  { icon: 'file', label: 'Danh sách đơn và tiến trình', description: 'Đơn khởi kiện, yêu cầu và các đơn khác' /* v274 */, count: '06' },
  { icon: 'message', label: 'Hòa giải, đối thoại', description: 'Vụ việc đang hòa giải trước khi thụ lý' },
  { icon: 'upload', label: 'Giao nộp tài liệu, chứng cứ', description: 'Giao nộp bổ sung tài liệu, chứng cứ' },
  { icon: 'shield', label: 'Đăng ký người bảo vệ', description: 'Người bảo vệ quyền và lợi ích hợp pháp của đương sự' }], [ /* v186: chọn C – sau Giao nộp */
  { icon: 'scale', label: 'Vụ án, vụ việc của tôi', description: 'Dân sự, hôn nhân và gia đình, kinh doanh thương mại...', count: '02' }, /* v275 */
  { icon: 'briefcase', label: 'Vụ việc phục hồi phá sản' /* v276 */, description: 'Phục hồi, phá sản doanh nghiệp, hợp tác xã', count: '01' },
  { icon: 'wallet', label: 'Nghĩa vụ tài chính', description: 'Tạm ứng án phí, lệ phí, chi phí tố tụng' /* v277 */ }]];
/* 03/11/2026: bỏ khối "Tổng quan hồ sơ" (số lượng hồ sơ); số đếm vẫn ở từng dòng chức năng */
/* 03/11/2026 (v138): mỗi chức năng 1 dòng, biểu tượng nét thay bằng ô minh họa tròn (như ô Dịch vụ trực tuyến ở Trang chủ); giữ 2 nhóm, mô tả, số hồ sơ, mũi tên */
/* v278 (chọn C, mục 5 cách 3, mục 6 = banAn): mỗi mục một biểu tượng riêng, sát nghĩa; khóa theo tên mới (v275, v276) */
var REC_ILLO = { 'Danh sách đơn và tiến trình': 'traCuuHoSo', 'Hòa giải, đối thoại': 'hoaGiai', 'Giao nộp tài liệu, chứng cứ': 'chungCu', 'Đăng ký người bảo vệ': 'nguoiBaoVe', 'Vụ án, vụ việc của tôi': 'canCongLy', 'Vụ việc phục hồi phá sản': 'banAn', 'Nghĩa vụ tài chính': 'taiChinh' };
var REC_MENU_IL = REC_MENU.map(function (g) { return g.map(function (x) { return Object.assign({}, x, { illustration: REC_ILLO[x.label], count: null }); }); }); /* v139: bỏ số lượng hồ sơ; v140: mỗi chức năng 1 thẻ riêng, bỏ mũi tên > */
/* 03/11/2026 (v144, phương án A): lưới 2 cột × 3 hàng, thẻ cao – ô minh họa 56px trên, tên 16/22, mô tả tối đa 3 dòng; thẻ giãn lấp màn */
function RecordsScr(p) {
  /* v196 (chọn A · Danh sách dòng); v202: dòng "Danh sách đơn và tiến trình" mở rộng để chọn loại đơn (tên + số đơn), chọn loại → danh sách đơn của loại đó */
  var mo = React.useState(false);
  return Main('records', 'Theo dõi vụ án, vụ việc', h('div', { className: 'rn-groups' }, REC_MENU.map(function (g, i) {
    return h('div', { key: i, className: 'rn-list', role: 'group', 'aria-label': i ? 'Vụ án, vụ việc và nghĩa vụ' : 'Đơn và thủ tục' }, g.map(function (x, j) {
      var ex = i === 0 && j === 0;
      var row = h('button', { key: x.label, type: 'button', className: 'rn-row' + (ex ? ' rn-row-ex' : ''), 'aria-expanded': ex ? mo[0] : undefined, onClick: ex ? function () { mo[1](!mo[0]); } : undefined },
        h('span', { className: 'tp-illo-circle rn-row-ic' }, h(T.Illustration, { name: REC_ILLO[x.label] })),
        h('span', { className: 'rn-row-tx' }, h('b', null, x.label), h('small', null, x.description)), h(T.Icon, { name: ex ? 'chevronDown' : 'chevronRight', className: ex && mo[0] ? 'rn-xoay' : '' }));
      if (!ex) return row;
      return h(F, { key: x.label }, row, mo[0] ? h('ul', { className: 'rn-sub', role: 'list', 'aria-label': 'Chọn loại đơn' }, QD_KIND.map(function (k) {
        return h('li', { key: k[0] }, h('button', { type: 'button', className: 'rn-sub-it', 'data-pt-go': 'appK_' + k[0] }, h('span', null, k[1]), h('span', { className: 'qk-cnt tp-num' }, qdDem(k[0]))));
      })) : null);
    }));
  })));
}
function Records(variant) { return h(RecordsScr, { variant: variant }); }

function Search(ph, count) { return h(T.SearchToolbar, { placeholder: ph, count: count, sortLabel: 'Mới nhất' }); }
var APPS = [
  { kind: 'Đơn khởi kiện', code: 'DS-2026-0021', codeLabel: 'Mã hồ sơ', status: 'Chờ ký số', statusTone: 'warning', title: 'Tranh chấp hợp đồng mua bán', meta: ['Hoàng Dương · Công ty An Phú'], note: ['pen', 'Thực hiện ký số trước khi gửi đơn'], date: 'Tiếp nhận: 22-10-2026' },
  { kind: 'Đơn khởi kiện', code: 'TN-20261020-0012', codeLabel: 'Mã hồ sơ', status: 'Đã gửi đơn', statusTone: 'info', title: 'Tranh chấp hợp đồng vay tài sản', meta: ['Hoàng Dương · Trần Văn Bình'], note: ['clock', 'Yêu cầu bổ sung tài liệu · Hạn bổ sung: 26-10-2026'], date: 'Tiếp nhận: 20-10-2026' }];
function Note(n) { return h('p', { className: 'tp-hs-note' + (n[2] ? '' : ' tp-hs-note-warning') }, h(T.Icon, { name: n[0] }), n[1]); }
function Cards(list) { return list.map(function (r, i) { return h(T.RecordCard, Object.assign({ key: i, court: COURT1, onClick: noop }, r), r.note ? Note(r.note) : null); }); }
function Applications(sv) {
  return Sub('Danh sách đơn và tiến trình', h(F, null,
    h(T.Tabs, { label: 'Loại đơn', items: [{ key: 'a', label: 'Đơn khởi kiện', count: 2 }, { key: 'b', label: 'Đơn yêu cầu việc dân sự', count: 1 }, { key: 'c', label: 'Đơn yêu cầu phá sản, phục hồi', count: 1 }, { key: 'd', label: 'Đơn phản tố, yêu cầu độc lập', count: 1 }] }),
    Filt(Search('Tìm số tiếp nhận, mã vụ án…', '2 đơn', sv)), Cards(APPS)), null, [{ icon: 'plus', label: 'Nộp đơn mới' }]);
}
function Timeline(cur, curSub, prev, prevSub) { return h(T.Timeline, { steps: [{ title: cur, date: curSub, state: 'current' }, { title: prev, date: prevSub, state: 'done' }] }); }
/* Chi tiết đơn (03/11/2026): thiết kế lại theo web – xem DonChiTiet */
function AppDetail() { return h(DonChiTiet); }
var MEDI = [
  { code: 'HG-2026-0018', status: 'Đang hòa giải', statusTone: 'warning', title: 'Tranh chấp quyền sử dụng đất', meta: ['Hoàng Dương · Lê Văn Hòa'], note: ['calendar', 'Lịch hòa giải: 26-10-2026 08:30', 'info'], date: 'Tiếp nhận: 18-10-2026' },
  { code: 'HG-2026-0009', status: 'Hòa giải thành', statusTone: 'success', title: 'Tranh chấp hợp đồng dân sự', meta: ['Hoàng Dương · Phạm Minh Đức'], date: 'Tiếp nhận: 09-10-2026' }];
function Mediation() {
  return Sub('Hòa giải, đối thoại', h(F, null, Filt(h(T.Tabs, { variant: 'chip', label: 'Sắp xếp', items: [{ key: 'a', label: 'Mặc định' }, { key: 'b', label: 'Hạn gần nhất' }, { key: 'c', label: 'Mới nhất' }, { key: 'd', label: 'Mã hồ sơ' }] }), P('2 hồ sơ', 'ph-muted')), Cards(MEDI)));
}
function MediationDetail() {
  return Sub('Chi tiết hòa giải, đối thoại', h(F, null, Head('Đang hòa giải', 'warning', 'HG-2026-0018', 'Tranh chấp quyền sử dụng đất'),
    Sec(1, 'Thông tin chung', Rows([['Mã hồ sơ', 'HG-2026-0018', 1], ['Tòa án', COURT1], ['Trạng thái', 'Đã gửi đơn'], ['Tình trạng giải quyết', 'Đang hòa giải'], ['Tư cách tham gia tố tụng', 'Người khởi kiện'], ['Ngày tiếp nhận hoặc thụ lý', '18-10-2026', 1], ['Hạn thực hiện', 'Lịch hòa giải: 26-10-2026 08:30', 1]]), true),
    Sec(2, 'Tiến trình hồ sơ', Timeline('Đang hòa giải', 'Lịch hòa giải: 26-10-2026 08:30', 'Tiếp nhận hồ sơ', '18-10-2026 · ' + COURT1)),
    Sec(3, 'Chức năng liên quan', h(T.Button, { variant: 'secondary', block: true, icon: 'message' }, 'Chức năng hòa giải, đối thoại'), true)));
}
var EVI_STEPS = ['Hồ sơ, tài liệu', 'Xem lại và ký số']; /* v1135: gộp Hồ sơ + Tài liệu */ /* v362: tên bước theo web giao-nop-chung-cu/index.tsx:23-25 */
/* Giao nộp tài liệu, chứng cứ (03/11/2026): khung Soạn đơn (header + thanh tiến trình, khối 100%); chọn hồ sơ bằng danh sách dòng; tài liệu dùng chung thẻ Tài liệu của bước 5 */
var EVI_HS = [{ id: 'a', code: 'DS-2026-0012', name: 'Tranh chấp hợp đồng vay tài sản', desc: 'Sơ thẩm · ' + COURT1 + ' · Thụ lý 15-10-2026' }, { id: 'b', code: 'DS-2026-0018', name: 'Tranh chấp hợp đồng mua bán tài sản', desc: 'Sơ thẩm · Tạm đình chỉ · ' + COURT1 + ' · Thụ lý 12-10-2026' }];
var EVI = { ky: false }; /* GN 1.25 (03-12): giữ trạng thái đã ký khi quay lại không sửa */
/* GN 1.5, 1.6, 1.7 (03-12): chọn hồ sơ kiểu Bước 1 Soạn đơn khởi kiện (thẻ chọn, chọn xong thu gọn + "Đổi hồ sơ"); chưa chọn sẵn; Tiếp theo khi chưa chọn báo lỗi;
   ô tìm lọc theo mã, tên, Tòa án; trạng thái đang tải, lỗi tải, chưa có vụ án */
function EviChon(p) { /* v1135: gộp bước Hồ sơ + Tài liệu vào bước 1 "Hồ sơ, tài liệu"; hồ sơ chọn bằng bảng từ đáy (v1134), khối riêng như bước 2 cũ */
  p = p || {};
  var v = React.useState(p.v0 || ''), q = React.useState(p.q0 || ''), loi = React.useState(!!p.loi0), anchor = React.useRef(null), host = useHost(anchor), mo = React.useState(!!p.q0);
  var va = EVI_HS.filter(function (x) { return x.id === v[0]; })[0];
  var kq = khongDau(q[0].trim()), loc = EVI_HS.filter(function (x) { return !kq || khongDau(x.code + ' ' + x.name + ' ' + x.desc).indexOf(kq) >= 0; });
  var ds = p.tt === 'tai' ? VaTai('Đang tải danh sách vụ án…')
    : p.tt === 'loi' ? h(T.EmptyState, { variant: 'center', icon: 'alert', title: 'Không tải được danh sách vụ án.', actionLabel: 'Thử lại', actionIcon: 'swap', onAction: noop, className: 'nv-err' })
    : p.tt === 'rong' ? h(IbEmpty1, { icon: 'folder', title: 'Bạn chưa có vụ án nào đang trong giai đoạn giải quyết để giao nộp tài liệu, chứng cứ.' }) : null;
  var loiEl = loi[0] && !v[0] ? h('p', { className: 'q2-err', role: 'alert' }, h(T.Icon, { name: 'alert' }), 'Vui lòng chọn hồ sơ, vụ án cần giao nộp.') : null;
  var moTa = P('Chỉ hiển thị hồ sơ còn trong giai đoạn được giao nộp chứng cứ.', 'ph-muted');
  var sec = p.tt ? h('section', { className: 'ph-s1-sec' }, Hd('Hồ sơ, vụ án nhận tài liệu', 1), moTa, ds)
    : h('section', { className: 'ph-s1-sec gnbs' }, h('span', { ref: anchor, hidden: true }),
      h('div', { className: 'ph-s1-hrow' }, Hd('Hồ sơ, vụ án nhận tài liệu', 1), va ? h('button', { type: 'button', className: 'ph-s1-doi', onClick: function () { q[1](''); mo[1](true); } }, h(T.Icon, { name: 'pen' }), 'Đổi hồ sơ') : null),
      va ? h('ul', { className: 'tp-menu2-group tp-menu2-illos ph-proc2 ph-proc2-cards ph-proc2-gon ph-proc2-lv', 'aria-label': 'Hồ sơ, vụ án nhận tài liệu' }, h('li', null, h('div', { className: 'tp-menu2-item' }, h('span', { className: 'tp-menu2-text' }, h('span', null, h('span', { className: 'ph-lv-code' }, va.code), va.name), h('small', null, va.desc))))) : null,
      va ? null : h(T.SelectField, { label: 'Hồ sơ, vụ án nhận tài liệu', placeholder: 'Chọn hồ sơ, vụ án nhận tài liệu', open: mo[0], error: loiEl ? 'x' : undefined, onClick: function () { q[1](''); mo[1](true); } }),
      loiEl,
      mo[0] && host ? h(LvSheet, { host: host, title: 'Hồ sơ, vụ án nhận tài liệu', onClose: function () { mo[1](false); },
        top: h('div', { className: 'gnbs-top' }, moTa, h('div', { className: 'fx-search' }, Tf('Tìm hồ sơ', { icon: 'search', placeholder: 'Tìm theo mã hồ sơ, tên vụ án, Tòa án', value: q[0], onChange: function (e) { q[1](e.target.value); }, onClear: function () { q[1](''); } }))) },
        loc.length ? h(LvRows, { label: 'Hồ sơ, vụ án nhận tài liệu', the: true, cur: v[0], items: loc.map(function (x) { return { id: x.id, code: x.code, name: x.name, desc: x.desc }; }), onPick: function (id) { if (id !== v[0]) EVI.ky = false; v[1](id); loi[1](false); mo[1](false); } })
          : h('p', { className: 'ph-lv-empty' }, 'Không có hồ sơ khớp «' + q[0] + '».')) : null);
  var bs0 = p.nhap ? EVI_NHAP : p.err === 'dong' ? [{ k: 1, tep: 'sao-ke-chuyen-khoan.pdf', ten: '', loai: '' }] : [];
  var tl = p.tt ? null : p.tai ? FCard('Tài liệu, chứng cứ', VaTai('Đang tải thông tin vụ án…'), true)
    : h(TaiLieuCard, { gn: true, kt: p.err === 'dong', tepLoi: p.tepLoi, title: 'Tài liệu, chứng cứ', desc: 'Định dạng PDF, JPG, PNG, DOCX · tối đa 10MB/tệp.', bat: [], bb0: {}, bs0: bs0, onDoi: function () { EVI.ky = false; },
        cuoi: p.err === 'rong' ? h('div', { className: 'q5s-loi-in' }, h('p', { className: 'q2-err', role: 'alert' }, h(T.Icon, { name: 'alert' }), 'Vui lòng chọn ít nhất một tài liệu để giao nộp.')) : null });
  var nx = Btn(h(F, null, 'Tiếp theo', h(T.Icon, { name: 'chevronRight' })), 'primary', v[0] ? { 'data-pt-go': 'evidence3' } : { className: 'gn-tiep', onClick: function () { loi[1](true); } });
  return Wz({ title: 'Giao nộp tài liệu, chứng cứ', steps: EVI_STEPS, n: 1, last: nx, cls: 'gn-mot', body: h(F, null, h('div', { className: 'tp-sec-card gn-hs-blk' }, sec), tl,
    p.nhap ? h(DqSnack, { t: 'Đã tải lại bản nháp giao nộp đã lưu.' }) : null) });
}
function Evidence1() { return h(EviChon); }
/* GN 03-12: 1.11 đang tải; 1.12–1.16 tài liệu như Nộp đơn khởi kiện; 1.15 lỗi khi Tiếp theo; 1.28 Lưu nháp ở header; 1.29 nạp lại bản nháp */
var EVI_NHAP = [{ k: 1, tep: 'sao-ke-chuyen-khoan.pdf', ten: 'Sao kê chuyển khoản', loai: 'Bản sao có chứng thực' }, { k: 2, tep: 'hop-dong-uy-quyen-23.pdf', ten: 'Hợp đồng ủy quyền', loai: 'Bản chính' }];
function EviTL(p) { return h(EviChon, Object.assign({ v0: 'a' }, p)); } /* v1135: phần Tài liệu nằm ở bước 1, hồ sơ đã chọn */
function Evidence2(err) { return h(EviTL, { err: err ? (err === true ? 'rong' : err) : null }); }
var CASES = [
  { kind: 'Dân sự', caseNo: 'DS-2026-0012', codeLabel: 'Mã vụ án', status: 'Đang giải quyết', statusTone: 'info', title: 'Tranh chấp hợp đồng vay tài sản', meta: ['Nguyên đơn · Sơ thẩm'], note: ['calendar', 'Phiên tòa: 28-10-2026 14:00', 'info'], date: 'Thụ lý: 15-10-2026', cur: 2, starred: true },
  { kind: 'Dân sự', caseNo: 'DS-2026-0018', codeLabel: 'Mã vụ án', status: 'Tạm đình chỉ', statusTone: 'warning', title: 'Tranh chấp hợp đồng mua bán tài sản', meta: ['Bị đơn · Sơ thẩm'], date: 'Thụ lý: 12-10-2026', cur: 1 }];
var STAGES = ['Thụ lý', 'Chuẩn bị xét xử', 'Xét xử', 'Kết thúc'];
function Cases(sv) {
  return Sub('Vụ án của tôi', h(F, null,
    h(T.EventCard, { day: '28', month: 'T10', kind: 'Phiên tòa sắp diễn ra', title: 'Vụ án DS-2026-0012', lines: [{ icon: 'clock', text: '28-10-2026 14:00' }], actions: [{ label: 'Xem vụ án', primary: true }] }),
    Filt(Search('Tìm mã vụ án, tên vụ án, mã đơn…', '2 vụ án', sv)),
    CASES.map(function (c, i) { return h(T.CaseCard, Object.assign({ key: i, court: COURT1, onStar: noop, onClick: noop }, c), c.note ? Note(c.note) : null, h(T.CaseProgress, { steps: STAGES, current: c.cur })); })));
}
/* Chi tiết vụ án (03/11/2026): thiết kế lại theo web – xem VuAnChiTiet */
function CaseDetail() { return h(VuAnChiTiet); }
function Proceedings() {
  return Sub('Vụ việc của tôi', h(F, null, Filt(Search('Tìm mã vụ việc, doanh nghiệp, MST…', '1 hồ sơ')),
    Cards([{ kind: 'Phá sản', code: 'PS-2026-0001', codeLabel: 'Mã hồ sơ', status: 'Đang giải quyết', statusTone: 'info', title: 'Công ty TNHH Thương mại Minh Phát', meta: ['MST: 0100000123', 'Tư cách tham gia: Chủ nợ'], date: 'Tiếp nhận: 15-10-2026' }])));
}
/* v251 (04/11/2026): Thông tin vụ việc theo UI chi tiết đơn khởi kiện – thay ở v308 */
/* v308 (11/11/2026): Chi tiết vụ việc phục hồi phá sản theo khung Chi tiết vụ án (phần đầu: mã · loại, tên, trạng thái + vai trò, dải cấp xét xử; 8 tab cùng thứ tự).
   Dữ liệu mẫu theo thẻ PS-2026-0001; nội dung riêng của phục hồi, phá sản chưa có nguồn để trong [ngoặc vuông]. Không có nút "Tạo đơn liên quan" (chưa có danh mục đơn cho vụ việc phá sản). */
var PS_TABS = [{ key: 'info', label: 'Thông tin chung' }, { key: 'don', label: 'Đơn trong vụ việc' }, { key: 'stages', label: 'Các cấp xét xử' }, { key: 'hearings', label: 'Lịch phiên tòa' }, { key: 'docs', label: 'Văn bản tống đạt' }, { key: 'evidence', label: 'Tài liệu, chứng cứ' }, { key: 'judgments', label: 'Bản án/Quyết định' }, { key: 'process', label: 'Lịch sử vụ việc' }];
function ProceedingDetail() {
  var ten = 'Yêu cầu mở thủ tục phá sản Công ty TNHH Thương mại Minh Phát', soTL = h('span', { className: 'tp-num' }, '[Số thụ lý]');
  return h(DtScreen, { title: 'Chi tiết vụ việc', tabLabel: 'Nội dung chi tiết vụ việc', tabs: PS_TABS, pre: null, headCls: 'dt-head-don', foot: function (t) { return t === 'info' ? h(PsTaoVb) : null; }, /* v395: Tạo văn bản (UC-115) */
    meta: h(F, null, h('span', { className: 'tp-num' }, 'PS-2026-0001'), ' · Phá sản'), name: ten,
    badges: h(F, null, h(T.StatusBadge, { tone: 'info', icon: false }, 'Đang giải quyết'), h('span', { className: 'dt-role' }, 'Tư cách của bạn: ', h('b', null, 'Chủ nợ'))),
    headExtra: h(T.CaseProgress, { label: 'Cấp xét xử', steps: ['Thụ lý', 'Sơ thẩm', 'Phúc thẩm'], current: 1 }),
    render: function (t) {
      if (t === 'info') return h(F, null,
        FCard('Các bên trong vụ việc', h(F, null, h('p', { className: 'dm-meta' }, '1 chủ nợ · 1 tổ chức, doanh nghiệp bị yêu cầu'),
          h(NvCall, { tone: 'warning', icon: 'lock' }, 'Một số thông tin của đương sự khác được ẩn nhằm bảo vệ dữ liệu cá nhân.'), /* v597: ghi chú ẩn thông tin – khung cảnh báo đầu khối (PA A) */
          h(DtParty, { tat: 'CN', ten: 'Hoàng Dương', ban: true, vt: 'Chủ nợ', rows: [['Số CCCD', h('span', { className: 'tp-num' }, '001090012345')], ['Người đại diện/ủy quyền', '—'], ['Địa chỉ', 'Số 8 Phạm Hùng, Phường Từ Liêm, Thành phố Hà Nội']] }),
          h(DtParty, { tat: 'DN', ten: 'Công ty TNHH Thương mại Minh Phát', vt: 'Tổ chức, doanh nghiệp bị yêu cầu', rows: [['Mã số thuế', h('span', { className: 'tp-num' }, '0100000123')], ['Người đại diện theo pháp luật', '—'], ['Địa chỉ', '—']] })), true),
        FCard('Tòa án và hội đồng xét xử', RvKV([['Tòa án đang giải quyết', COURT1], ['Thẩm phán/HĐXX', '—'], ['Cấp xét xử hiện tại', 'Sơ thẩm'], ['Số thụ lý giai đoạn hiện tại', soTL], ['Ngày thụ lý giai đoạn hiện tại', '15-10-2026']]), true),
        FCard('Định danh và tình trạng vụ việc', RvKV([['Mã định danh', h('span', { className: 'tp-num' }, 'PS-2026-0001')], ['Loại vụ việc', 'Phá sản'], ['Trạng thái vụ việc', 'Đang giải quyết'], ['Tình trạng', 'Đã mở thủ tục phá sản'], ['Tên vụ việc', ten]]), true),
        FCard('Nghĩa vụ tài chính', h('button', { type: 'button', className: 'vk-link', 'data-pt-go': 'finance' }, 'Xem nghĩa vụ tài chính', h(T.Icon, { name: 'chevronRight' })), true),
        FCard('Đơn gốc của bạn', h('button', { type: 'button', className: 'dt-link-row', 'data-pt-go': 'psDonDetail' }, h('span', null, h('b', null, 'Đơn yêu cầu mở thủ tục phá sản'), h('small', { className: 'tp-num' }, 'TN-20261008-0004')), h('span', { className: 'dt-link-t' }, 'Xem đơn', h(T.Icon, { name: 'chevronRight' }))), true));
      if (t === 'don') return FCard('Đơn trong vụ việc', h('ul', { className: 'qd-list dt-qc' },
        DonThe2({ loai: 'Đơn yêu cầu mở thủ tục phá sản', t: 'Yêu cầu mở thủ tục phá sản', tt: ['Đã thụ lý', 'success'], go: 'psDonDetail', rows: [['Loại đơn', 'Đơn yêu cầu mở thủ tục phá sản'], ['Mã tiếp nhận', h('span', { className: 'tp-num' }, 'TN-20261008-0004')], ['Ngày gửi', '08-10-2026']] })), true);
      if (t === 'stages') return h(F, null,
        FCard('Sơ thẩm · Đang giải quyết', RvKV([['Tòa án', COURT1], ['Số thụ lý', soTL], ['Ngày thụ lý', '15-10-2026'], ['Thẩm phán', '—'], ['Kết quả', '—']]), true),
        FCard('Phúc thẩm · Chưa phát sinh', P('Thông tin cấp phúc thẩm sẽ hiển thị khi vụ việc được thụ lý phúc thẩm.', 'ph-muted'), true));
      if (t === 'hearings') return FCard('Lịch phiên tòa', P('[Lịch phiên họp, hội nghị chủ nợ của vụ việc]', 'ph-muted'), true);
      if (t === 'docs') return FCard('Văn bản tống đạt từ Tòa án', VbCards([{ t: 'Quyết định mở thủ tục phá sản', so: '[Số quyết định]', tg: '20-10-2026', moi: true, viec: { btns: [['Đề nghị xem xét lại QĐ mở / không mở thủ tục phá sản', 'xxl1']] } }, { t: 'Thông báo thụ lý đơn yêu cầu mở thủ tục phá sản', so: '[Số thông báo]', tg: '15-10-2026' }]), true);
      if (t === 'evidence') return FCard('Tài liệu, chứng cứ đã giao nộp · 2 tài liệu', h(F, null,
        h('p', { className: 'dt-grp-t' }, 'Nộp kèm đơn yêu cầu · 08-10-2026'), DtDocs([['Đơn yêu cầu mở thủ tục phá sản', 'Bản chính · Đã nộp lúc 08-10-2026 09:12'], ['Tài liệu chứng minh khoản nợ đến hạn', 'Bản sao có chứng thực · Đã nộp lúc 08-10-2026 09:12']], DOC_THE),
        h(T.Button, { variant: 'tint', icon: 'upload', className: 'ph-co-add', 'data-pt-go': 'evidence2' }, 'Giao nộp tài liệu, chứng cứ')), true);
      if (t === 'judgments') return FCard('Bản án/Quyết định', h(F, null,
        DtDocs([['Quyết định mở thủ tục phá sản', 'Ban hành ngày 20-10-2026 · ' + COURT1]], DOC_THE),
        h('button', { type: 'button', className: 'vk-link', 'data-pt-go': 'tl1' }, 'Yêu cầu cấp trích lục quyết định', h(T.Icon, { name: 'chevronRight' }))), true);
      return LsG1([['Quyết định mở thủ tục phá sản', '20-10-2026', 'Số [Số quyết định]'], ['Thông báo thụ lý đơn yêu cầu mở thủ tục phá sản', '15-10-2026', 'Số [Số thông báo] · ' + COURT1]]);
    } });
}
var FIN = { amountLabel: 'Còn phải nộp · 2 khoản', amount: '4.500.000 ₫', subs: [{ label: 'Quá hạn hoặc còn ≤ 3 ngày', value: '1 khoản' }, { label: 'Đã nộp · 1 khoản', value: '300.000 ₫' }] };
var FEES = [
  { kind: 'Chi phí tố tụng', status: 'Chưa nộp', amount: '1.500.000 ₫', title: 'Chi phí xem xét, thẩm định tại chỗ', code: 'TB-2026-0018', caseCode: 'DS-2026-0018', court: COURT1, deadline: '29-10-2026', remain: 'Còn 3 ngày', tone: 'warning' },
  { kind: 'Tạm ứng án phí sơ thẩm', status: 'Chưa nộp', amount: '3.000.000 ₫', title: 'Tạm ứng án phí vụ án dân sự', code: 'TB-2026-0012', caseCode: 'DS-2026-0012', court: COURT1, deadline: '30-10-2026', remain: 'Còn 4 ngày' }];
function Finance(variant) {
  return Sub('Nghĩa vụ tài chính', h(F, null, h(T.StatSummary, Object.assign({ variant: variant }, FIN)),
    h(T.Tabs, { label: 'Nhóm khoản', items: [{ key: 'a', label: 'Phải nộp', count: 2 }, { key: 'b', label: 'Đã nộp, được miễn', count: 2 }] }),
    Filt(Search('Mã thông báo, số văn bản, mã hồ sơ…', '2 khoản')),
    FEES.map(function (f, i) { return h(T.FinanceCard, Object.assign({ key: i }, f)); })));
}
function FinanceDetail() {
  return Sub('Chi tiết nghĩa vụ tài chính', h(F, null, h(T.FinanceCard, FEES[0]),
    Sec(1, 'Thông tin khoản phải nộp', h(F, null, Rows([['Loại khoản', 'Chi phí tố tụng'], ['Hồ sơ, vụ án', 'DS-2026-0018', 1], ['Tòa án', COURT1], ['Trạng thái', 'Chưa nộp'], ['Hạn nộp', '29-10-2026', 1]]),
      h(T.Notice, { icon: 'clock' }, 'Còn 3 ngày. Kiểm tra thông tin trong thông báo nộp tiền của Tòa án.')), true)));
}

/* ---------- Hộp thư tống đạt ---------- */
/* Hộp thư tống đạt – sửa theo ảnh mẫu (02/11/2026): tab sát mép, ô tìm + nút Lọc + nút đổi kiểu xem, dòng "20 văn bản" + Mới nhất; mỗi dòng thư: biểu tượng văn bản theo loại, thời gian (chấm đỏ nếu chưa đọc), Tòa án, tên văn bản (đậm nếu chưa đọc), hạn xử lý + nhãn còn hạn; nút Đánh dấu và Lưu trữ bên phải */
var MAIL = [
  { from: COURT1, time: '28-10-2026 08:15', title: 'Biên bản phiên họp kiểm tra việc giao nộp tài liệu, chứng cứ', deadline: '03-11-2026', remain: 'Còn 1 ngày', tone: 'warning', ic: 'g' },
  { from: 'Tòa án nhân dân khu vực 2 - Hà Nội', time: '28-10-2026 07:30', title: 'Thông báo về phiên họp hòa giải', deadline: '28-10-2026', remain: 'Đã quá hạn', tone: 'danger', unread: true, starred: true, ic: 'o' },
  { from: 'Tòa án nhân dân thành phố Hà Nội', time: '27-10-2026 16:20', title: 'Giấy xác nhận đã nhận tài liệu, chứng cứ', ic: 'n' },
  { from: COURT1, time: '27-10-2026 14:05', title: 'Quyết định đưa vụ án ra xét xử', deadline: '05-11-2026', remain: 'Còn 6 ngày', tone: 'success', starred: true, ic: 'r' },
  { from: 'Tòa án nhân dân khu vực 2 - Hà Nội', time: '26-10-2026 10:45', title: 'Giấy mời tham gia phiên họp đối thoại', deadline: '30-10-2026', remain: 'Hạn hôm nay', tone: 'warning', ic: 'n' },
  { from: 'Tòa án nhân dân thành phố Hà Nội', time: '26-10-2026 09:10', title: 'Thông báo kết quả xử lý đơn yêu cầu', ic: 'o' },
  { from: COURT1, time: '25-10-2026 15:30', title: 'Bản án hành chính sơ thẩm', deadline: '02-11-2026', remain: 'Còn 3 ngày', tone: 'warning', ic: 'r' },
  { from: 'Tòa án nhân dân khu vực 2 - Hà Nội', time: '24-10-2026 11:20', title: 'Biên bản giao nhận văn bản tố tụng', ic: 'g' },
  { from: 'Tòa án nhân dân thành phố Hà Nội', time: '23-10-2026 16:40', title: 'Quyết định tạm đình chỉ giải quyết vụ án', deadline: '27-10-2026', remain: 'Đã quá hạn', tone: 'danger', ic: 'r' },
  { from: COURT1, time: '22-10-2026 14:30', title: 'Thông báo nộp tiền tạm ứng án phí', deadline: '30-10-2026', remain: 'Hạn hôm nay', tone: 'warning', ic: 'o' }];
function MailRow(p) {
  var m = p.m, st = React.useState(!!m.starred);
  return h('li', { className: 'ph-mail2-it' + (m.unread ? ' ph-mail2-unread' : '') },
    h('button', { type: 'button', className: 'ph-mail2-hit', 'aria-label': (m.unread ? 'Chưa đọc. ' : '') + m.title }),
    h('span', { className: 'ph-mail2-ic ph-mail2-ic-' + m.ic, 'aria-hidden': 'true' }, h(T.Icon, { name: 'file' })),
    h('div', { className: 'ph-mail2-main' },
      h('p', { className: 'ph-mail2-time' }, m.unread ? h('i', { className: 'ph-mail2-dot', 'aria-hidden': 'true' }) : null, m.time),
      h('p', { className: 'ph-mail2-from' }, m.from),
      h('p', { className: 'ph-mail2-title' }, m.title),
      m.deadline ? h('p', { className: 'ph-mail2-due' }, h(T.Icon, { name: 'clock' }), 'Hạn xử lý: ' + m.deadline, h(T.StatusBadge, { tone: m.tone || 'neutral', icon: false }, m.remain)) : null),
    h('div', { className: 'ph-mail2-act' },
      h('button', { type: 'button', className: 'ph-mail2-btn' + (st[0] ? ' ph-mail2-on' : ''), 'aria-pressed': st[0], 'aria-label': 'Đánh dấu quan trọng', onClick: function () { st[1](!st[0]); } }, h(T.Icon, { name: 'star' })),
      h('button', { type: 'button', className: 'ph-mail2-btn', 'aria-label': 'Lưu trữ' }, h(T.Icon, { name: 'archive' }))));
}
/* ===== 03/11/2026: Hộp thư tống đạt – hoàn thiện theo web /hop-thu (screens/hop-thu/index.tsx, khoi-theo-nhom.tsx). Dữ liệu mẫu, ngày tham chiếu 02-11-2026.
   Danh sách (phương án C đã chọn): thư mục Hộp thư / Quan trọng / Đã lưu trữ (số đếm như web: chưa đọc, quan trọng, lưu trữ); ô tìm + Lọc (bảng từ đáy: Theo hồ sơ, Nhãn văn bản, Tình trạng đọc,
   Khoảng thời gian, Tòa án) + Đổi kiểu xem; dòng số văn bản + Sắp xếp (bảng từ đáy, 3 cách như web); "Đang lọc: … — n văn bản" + Xóa lọc; thẻ văn bản; tự tải thêm 10 văn bản khi cuộn; trạng thái trống theo thư mục.
   Chi tiết: nhãn + số hiệu, Tải xuống / In / Quan trọng / Lưu trữ; đơn vị ban hành, người ký, mã đơn; trích yếu; khung xem văn bản; khối theo nhóm (10 kiểu như web) hoặc khối "Xem hồ sơ";
   tài liệu đính kèm; dải chữ ký số; ghi nhận lần mở đầu. ===== */
var KV2 = 'Tòa án nhân dân khu vực 2 - Hà Nội', TPHN = 'Tòa án nhân dân thành phố Hà Nội';
var IB_TODAY = new Date(2026, 10, 2);
/* nhãn văn bản (LOAI_VAN_BAN_NHOM_META – danh sách thật lấy từ API danh mục biểu mẫu) */
var IB_NHAN = [['THONG_BAO', 'Thông báo'], ['QUYET_DINH', 'Quyết định'], ['BAN_AN', 'Bản án'], ['BIEN_BAN', 'Biên bản'], ['GIAY_XAC_NHAN', 'Giấy xác nhận'], ['GIAYMOI_TT', 'Giấy mời, triệu tập'], ['DON_YEUCAU', 'Đơn, yêu cầu']];
var IB_NHAN_TEN = {}; IB_NHAN.forEach(function (x) { IB_NHAN_TEN[x[0]] = x[1]; });
/* 03/11/2026: bộ màu nhãn Trầm của design system – mã nhãn → số màu (token tag-N, tag-N-text, tag-N-bg) */
var IB_MAU = { THONG_BAO: 3, QUYET_DINH: 8, BAN_AN: 10, BIEN_BAN: 6, GIAY_XAC_NHAN: 5, GIAYMOI_TT: 9, DON_YEUCAU: 2, NH_HC: 7, NH_HG: 4, NH_DS: 13, KHONG_VAN_BAN: 15, CHUA_XAC_DINH: 11 };
function ibTag(nh) { return IB_MAU[nh] ? ' ib-tag tp-tag-' + IB_MAU[nh] : ''; }
var IB_HS = [['DS-2026-0018', 'Tranh chấp hợp đồng mua bán tài sản'], ['DS-2026-0012', 'Tranh chấp quyền sử dụng đất'], ['HG-2026-0018', 'Hòa giải tranh chấp hợp đồng thuê nhà'], ['HC-2026-0003', 'Khiếu kiện quyết định hành chính'], ['DS-2026-0021', 'Tranh chấp hợp đồng vay tài sản']];
var IB_TOA = [COURT1, KV2, TPHN];
/* mỗi văn bản: t tên, so số hiệu, nh nhãn, from, time, va mã hồ sơ, doc đã đọc, star, han (dd-mm-yyyy), nhom (khối theo nhóm), dk tệp đính kèm */
var IB = [
  { t: 'Biên bản phiên họp kiểm tra việc giao nộp tài liệu, chứng cứ', so: '[Số biên bản]', nh: 'BIEN_BAN', from: COURT1, time: '28-10-2026 08:15', va: 'DS-2026-0018', doc: false, han: '03-11-2026', nhom: 'bo-sung', dk: true },
  { t: 'Thông báo về phiên họp hòa giải', so: '[Số thông báo]', nh: 'THONG_BAO', from: KV2, time: '28-10-2026 07:30', va: 'HG-2026-0018', star: true, han: '01-11-2026', nhom: 'hoa-giai' },
  { t: 'Giấy xác nhận đã nhận tài liệu, chứng cứ', so: '[Số giấy xác nhận]', nh: 'GIAY_XAC_NHAN', from: TPHN, time: '27-10-2026 16:20', va: 'DS-2026-0012', doc: true },
  { t: 'Quyết định đưa vụ án ra xét xử', so: '[Số quyết định]', nh: 'QUYET_DINH', from: COURT1, time: '27-10-2026 14:05', va: 'DS-2026-0012', doc: false, star: true, han: '08-11-2026', nhom: 'lich-phien', dk: true },
  { t: 'Giấy mời tham gia phiên họp đối thoại', so: 'MG-DS-1376-100000000001', nh: 'GIAYMOI_TT', from: KV2, time: '26-10-2026 10:45', va: 'HG-2026-0018', doc: true, han: '04-11-2026', nhom: 'lich-phien-tt' },
  { t: 'Thông báo kết quả xử lý đơn yêu cầu', so: '[Số thông báo]', nh: 'THONG_BAO', from: TPHN, time: '26-10-2026 09:10', va: 'DS-2026-0021', doc: false },
  { t: 'Bản án hành chính sơ thẩm', so: '[Số bản án]', nh: 'BAN_AN', from: COURT1, time: '25-10-2026 15:30', va: 'HC-2026-0003', doc: true, han: '04-11-2026', nhom: 'ban-an', dk: true },
  { t: 'Biên bản giao nhận văn bản tố tụng', so: '[Số biên bản]', nh: 'BIEN_BAN', from: KV2, time: '24-10-2026 11:20', va: 'DS-2026-0018', doc: true },
  { t: 'Quyết định áp dụng biện pháp khẩn cấp tạm thời', so: '03/2026/QĐ-BPKCTT', nh: 'QUYET_DINH', from: TPHN, time: '23-10-2026 16:40', va: 'DS-2026-0021', doc: true, nhom: 'bpkctt' },
  { t: 'Thông báo nộp tiền tạm ứng án phí', so: '[Số thông báo]', nh: 'THONG_BAO', from: COURT1, time: '22-10-2026 14:30', va: 'DS-2026-0018', han: '02-11-2026', nhom: 'nop-tien' },
  { t: 'Thông báo thụ lý vụ án', so: '[Số thông báo]', nh: 'THONG_BAO', from: COURT1, time: '20-10-2026 09:00', va: 'DS-2026-0021', doc: true, nhom: 'thu-ly' },
  { t: 'Thông báo về việc đề nghị cho ý kiến', so: '[Số thông báo]', nh: 'THONG_BAO', from: TPHN, time: '18-10-2026 15:10', va: 'DS-2026-0012', doc: true, han: '07-11-2026', nhom: 'ykien-phanhoi' },
  { t: 'Quyết định công nhận sự thỏa thuận của các đương sự', so: '[Số quyết định]', nh: 'QUYET_DINH', from: KV2, time: '15-10-2026 10:30', va: 'HG-2026-0018', doc: true, nhom: 'quyet-dinh' },
  { t: 'Thông báo kháng cáo', so: '[Số thông báo]', nh: 'THONG_BAO', from: TPHN, time: '12-10-2026 14:00', va: 'HC-2026-0003', doc: true, han: '10-11-2026', nhom: 'phan-hoi' },
  { t: 'Giấy triệu tập đương sự', so: '[Số giấy triệu tập]', nh: 'GIAYMOI_TT', from: COURT1, time: '10-10-2026 08:40', va: 'DS-2026-0018', doc: true },
  { t: 'Đơn yêu cầu của đương sự khác', so: '[Số văn bản]', nh: 'DON_YEUCAU', from: KV2, time: '08-10-2026 16:15', va: 'HG-2026-0018', doc: true },
  { t: 'Biên bản lấy lời khai của đương sự', so: '[Số biên bản]', nh: 'BIEN_BAN', from: TPHN, time: '05-10-2026 09:30', va: 'DS-2026-0012', doc: true, dk: true },
  { t: 'Thông báo về việc chuyển hồ sơ vụ án', so: '[Số thông báo]', nh: 'THONG_BAO', from: TPHN, time: '01-10-2026 10:00', va: 'DS-2026-0021', doc: true },
  { t: 'Quyết định phân công Thẩm phán giải quyết vụ án', so: '[Số quyết định]', nh: 'QUYET_DINH', from: COURT1, time: '28-09-2026 14:20', va: 'DS-2026-0018', doc: true },
  { t: 'Giấy xác nhận đã nhận đơn khởi kiện', so: '[Số giấy xác nhận]', nh: 'GIAY_XAC_NHAN', from: COURT1, time: '25-09-2026 08:05', va: 'DS-2026-0018', doc: true }];
IB.forEach(function (m) { m.arch = false; m.can = !!(m.nhom && m.han); });
function ibNgay(s) { var p = s.split(' ')[0].split('-'); return new Date(+p[2], +p[1] - 1, +p[0]); }
function ibCon(m) { return m.han ? Math.round((ibNgay(m.han) - IB_TODAY) / 86400000) : null; }
function ibDem(m) { var c = ibCon(m); if (c == null) return null; return { text: c < 0 ? 'Đã quá hạn' : c === 0 ? 'Hạn hôm nay' : 'Còn ' + c + ' ngày', muc: c <= 1 ? 'qua' : c <= 3 ? 'sap' : 'an', con: c }; }
function ibChip(m) { return !m.doc ? ['Chưa đọc', 'danger'] : m.can ? ['Cần hành động', 'warning'] : ['Đã đọc', 'neutral']; }
var IB_KHOANG = [['all', 'Mọi thời gian', 'mọi thời gian'], ['7', '7 ngày gần nhất', '7 ngày gần nhất'], ['30', '30 ngày gần nhất', '30 ngày gần nhất'], ['90', '90 ngày gần nhất', '90 ngày gần nhất'], ['nam', 'Trong năm nay', 'năm nay'], ['custom', 'Khoảng tùy chọn…', 'khoảng tùy chọn']];
var IB_SAP = [['new', 'Ngày gửi mới nhất', 'Mới nhất'], ['old', 'Ngày gửi cũ nhất', 'Cũ nhất'], ['deadline', 'Thời hạn xử lý gần nhất', 'Hạn gần nhất']];
var IB_LOC0 = { hs: '', nhan: '', doc: 'all', khoang: 'all', tu: '', den: '', toa: 'all' };
var IB_UI = { folder: 'inbox', loc: IB_LOC0, sap: 'new' }; /* giữ bộ lọc khi mở chi tiết rồi quay lại */
function ibIso(s) { var p = s.split(' ')[0].split('-'); return p[2] + '-' + p[1] + '-' + p[0]; }
function ibLocDs(loc, q, folder) {
  var kq = khongDau(q.trim());
  return IB.filter(function (m) {
    if (folder === 'archive' ? !m.arch : m.arch) return false;
    if (folder === 'starred' && !m.star) return false;
    if (loc.hs && m.va !== loc.hs) return false;
    if (loc.nhan && m.nh !== loc.nhan) return false;
    if (loc.doc === 'unread' && m.doc) return false;
    if (loc.doc === 'read' && !m.doc) return false;
    if (loc.toa !== 'all' && m.from !== loc.toa) return false;
    var d = ibNgay(m.time);
    if (loc.khoang === 'nam' && d.getFullYear() !== IB_TODAY.getFullYear()) return false;
    if (/^\d+$/.test(loc.khoang) && (IB_TODAY - d) / 86400000 > +loc.khoang) return false;
    if (loc.khoang === 'custom') { var iso = ibIso(m.time); if (loc.tu && iso < loc.tu) return false; if (loc.den && iso > loc.den) return false; }
    if (kq && khongDau([m.t, m.so, m.from, m.va, IB_NHAN_TEN[m.nh]].join(' ')).indexOf(kq) < 0) return false;
    return true;
  });
}
function ibSapXep(ds, sap) {
  var k = function (m) { return ibNgay(m.time).getTime() + (+m.time.slice(11, 13)) * 3600000 + (+m.time.slice(14, 16)) * 60000; };
  return ds.slice().sort(function (a, b) {
    if (sap === 'old') return k(a) - k(b);
    if (sap === 'deadline') { var x = a.han ? ibNgay(a.han).getTime() : Infinity, y = b.han ? ibNgay(b.han).getTime() : Infinity; return x === y ? k(b) - k(a) : x - y; }
    return k(b) - k(a);
  });
}
function ibTomTat(loc) {
  var r = [];
  if (loc.khoang !== 'all') { if (loc.khoang === 'custom') { if (loc.tu || loc.den) r.push((loc.tu ? loc.tu.split('-').reverse().join('-') : '…') + ' – ' + (loc.den ? loc.den.split('-').reverse().join('-') : '…')); } else r.push(IB_KHOANG.filter(function (x) { return x[0] === loc.khoang; })[0][2]); }
  if (loc.toa !== 'all') r.push(loc.toa);
  if (loc.hs) r.push(loc.hs);
  if (loc.nhan) r.push(IB_NHAN_TEN[loc.nhan].toLowerCase());
  if (loc.doc && loc.doc !== 'all') r.push(loc.doc === 'unread' ? 'chưa đọc' : 'đã đọc'); /* v211 */
  return r;
}
/* ô chọn mở bảng chọn xếp chồng (dùng trong bảng Lọc)
   đối chiếu 3C.1 (21/11/2026): trên 10 mục thì có ô tìm (không phân biệt dấu), tiêu đề "Chọn …", không khớp "Không có mục khớp «…»." (quy ước mobile); moSan/q0: màn demo mở sẵn bảng chọn */
function IbPick(p) {
  var o = React.useState(false), q = React.useState(''), cur = p.items.filter(function (x) { return x.id === p.v; })[0];
  React.useEffect(function () { if (p.moSan) { var t = setTimeout(function () { q[1](p.q0 || ''); o[1](true); }, 50); return function () { clearTimeout(t); }; } }, []);
  var nhieu = p.items.length > 10, kq = khongDau(q[0].trim()), loc = p.items.filter(function (x) { return !kq || khongDau(x.name).indexOf(kq) >= 0; });
  return h(F, null, h(T.SelectField, { label: p.label, labelVisible: true, value: cur ? cur.name : undefined, placeholder: p.placeholder, open: o[0], onClick: function () { q[1](''); o[1](true); } }),
    o[0] ? h(LvSheet, { host: p.host, title: nhieu ? 'Chọn ' + p.label.charAt(0).toLowerCase() + p.label.slice(1) : p.label, onClose: function () { o[1](false); },
      top: nhieu ? h('div', { className: 'fx-search' }, Tf('Tìm', { icon: 'search', placeholder: 'Nhập để tìm', value: q[0], onChange: function (e) { q[1](e.target.value); }, onClear: function () { q[1](''); } })) : null },
      loc.length ? h(LvRows, { label: p.label, cur: p.v, items: loc, onPick: function (id) { p.onPick(id); o[1](false); } }) : h('p', { className: 'ph-lv-empty' }, 'Không có mục khớp «' + q[0] + '».')) : null);
}
/* 03/11/2026: tách 2 bảng từ đáy theo ảnh người dùng gửi – nút Lọc → "Bộ lọc hộp thư" (Hồ sơ, vụ án · Tòa án ban hành · Thời gian gửi; Nhập lại | Áp dụng);
   nút ô lưới → "Phân loại thư" (Trạng thái đọc, Nhãn văn bản: biểu tượng / chấm màu nhãn + tên + số đếm + nút tròn; dòng đang chọn nền đỏ nhạt, chữ đậm; Áp dụng) */
function IbLocSheet(p) {
  var l = React.useState(p.loc), v = l[0], set = function (k, x) { var n = Object.assign({}, v); n[k] = x; l[1](n); };
  return h(LvSheet, { host: p.host, title: 'Bộ lọc hộp thư', onClose: p.onClose,
    foot: h(F, null, h(T.Button, { variant: 'secondary', onClick: function () { l[1](Object.assign({}, v, { doc: 'all', hs: '', toa: 'all', khoang: 'all', tu: '', den: '' })); } }, 'Nhập lại'), h(T.Button, { onClick: function () { p.onApply(v); } }, 'Áp dụng')) },
    h('div', { className: 'ib-loc' },
      h('div', null, h('p', { className: 'sf-h' }, 'Trạng thái đọc'), h('div', { className: 'sf-grid', role: 'radiogroup', 'aria-label': 'Trạng thái đọc' }, [['all', 'Tất cả'], ['unread', 'Chưa đọc'], ['read', 'Đã đọc']].map(function (o) {
        var on = v.doc === o[0];
        return h('button', { key: o[0], type: 'button', role: 'radio', 'aria-checked': on, className: 'ib-chip2' + (on ? ' ib-chip2-on' : ''), onClick: function () { set('doc', o[0]); } }, o[1], o[0] === 'unread' && p.chuaDoc ? h('span', { className: 'ib-chip2-n tp-num' }, p.chuaDoc) : null);
      }))), /* v211: trạng thái đọc vào bộ lọc */
      h(IbPick, { host: p.host, label: 'Hồ sơ, vụ án', v: v.hs, onPick: function (x) { set('hs', x); }, items: [{ id: '', name: 'Tất cả' }].concat(IB_HS.map(function (x) { return { id: x[0], name: x[0] + ' · ' + x[1] }; })) }),
      h(IbPick, { host: p.host, label: 'Tòa án ban hành', v: v.toa, onPick: function (x) { set('toa', x); }, items: [{ id: 'all', name: 'Tất cả' }].concat(IB_TOA.map(function (x) { return { id: x, name: x }; })) }),
      h(IbPick, { host: p.host, label: 'Thời gian gửi', v: v.khoang, onPick: function (x) { set('khoang', x); }, items: IB_KHOANG.map(function (x) { return { id: x[0], name: x[1] }; }) }),
      v.khoang === 'custom' ? h('div', { className: 'ib-loc-2' },
        Tf('Từ ngày', { labelVisible: true, type: 'date', value: v.tu, max: v.den || undefined, onChange: function (e) { set('tu', e.target.value); } }),
        Tf('Đến ngày', { labelVisible: true, type: 'date', value: v.den, min: v.tu || undefined, onChange: function (e) { set('den', e.target.value); } })) : null));
}
var IB_NHAN_AZ = IB_NHAN.slice().sort(function (a, b) { return a[1].localeCompare(b[1], 'vi'); });
/* đối chiếu 3B.1 (21/11/2026): số bằng 0 thì không hiện (thư mục, nhãn – web index.tsx:464, 520-524) */
function IbPlRow(p) {
  return h('li', null, h('button', { type: 'button', role: 'radio', 'aria-checked': p.on, className: 'ib-pl-it' + (p.on ? ' ib-pl-on' : ''), onClick: p.onPick },
    p.dot ? h('i', { className: 'ib-pl-dot' + ibTag(p.dot), 'aria-hidden': 'true' }) : h(T.Icon, { name: p.icon }),
    h('span', { className: 'ib-pl-t' }, p.label), p.n ? h('span', { className: 'ib-pl-n tp-num' }, p.n) : null));
}
/* 03/11/2026 (v120): bảng Phân loại thư = nhóm Thư mục (Hộp thư / Quan trọng / Đã lưu trữ, có số đếm) + nhóm Nhãn văn bản; trạng thái đọc ra màn chính (chip) */
var IB_FD = [['inbox', 'Hộp thư', 'mail'], ['starred', 'Quan trọng', 'star'], ['archive', 'Đã lưu trữ', 'archive']];
function ibDemFd() { return { inbox: IB.filter(function (m) { return !m.arch && !m.doc; }).length, starred: IB.filter(function (m) { return !m.arch && m.star; }).length, archive: IB.filter(function (m) { return m.arch; }).length }; }
/* đối chiếu 3B.1 (21/11/2026): chọn bất kỳ thư mục nào thì bỏ chọn nhãn (web index.tsx:439-444 setNhan(null)); các bộ lọc khác giữ nguyên */
function IbPlSheet(p) {
  var l = React.useState(p.loc), v = l[0], set = function (k, x) { var n = Object.assign({}, v); n[k] = x; l[1](n); }, fd = React.useState(p.folder), dem = ibDemFd();
  var nenNh = ibLocDs(Object.assign({}, v, { nhan: '' }), '', fd[0]);
  return h(LvSheet, { host: p.host, title: 'Phân loại thư', onClose: p.onClose, foot: h(T.Button, { block: true, onClick: function () { p.onApply(v, fd[0]); } }, 'Áp dụng') },
    h('div', { className: 'ib-pl' },
      h('p', { className: 'ib-pl-h' }, 'Thư mục'),
      h('ul', { className: 'ib-pl-list', role: 'radiogroup', 'aria-label': 'Thư mục' }, IB_FD.map(function (x) {
        return h(IbPlRow, { key: x[0], on: fd[0] === x[0], label: x[1], icon: x[2], n: dem[x[0]], onPick: function () { fd[1](x[0]); set('nhan', ''); } });
      })),
      h('p', { className: 'ib-pl-h ib-pl-h2' }, 'Nhãn văn bản'),
      h('ul', { className: 'ib-pl-list', role: 'radiogroup', 'aria-label': 'Nhãn văn bản' },
        [h(IbPlRow, { key: 'all', on: !v.nhan, label: 'Tất cả nhãn', icon: 'file', n: nenNh.length, onPick: function () { set('nhan', ''); } })].concat(IB_NHAN_AZ.map(function (x) {
          return h(IbPlRow, { key: x[0], on: v.nhan === x[0], label: x[1], dot: x[0], n: nenNh.filter(function (m) { return m.nh === x[0]; }).length, onPick: function () { set('nhan', x[0]); } });
        })))));
}
var IB_RONG = { inbox: ['Chưa có văn bản tống đạt', 'Các thông báo, quyết định, giấy triệu tập từ Tòa án sẽ được gửi vào đây.'], starred: ['Chưa có văn bản quan trọng', 'Đánh dấu ★ một văn bản để ghim vào đây.'], archive: ['Mục lưu trữ trống', 'Văn bản bạn lưu trữ sẽ được chuyển vào đây, không bị xóa khỏi hệ thống.'] };
/* v256 (05/11/2026, chọn A): nhấn giữ thẻ 0,5 giây để vào chế độ chọn – ô vuông (checkbox) đầu thẻ, thẻ đã chọn nền xám; trong chế độ chọn bấm thẻ để tick / bỏ tick */
/* v283 (09/11/2026, chọn D có sửa): thông tin vụ án trên thẻ thư – [tên vụ án, hoặc tên đơn nếu tống đạt cho đơn chưa thụ lý; vai trò; số thụ lý; ngày thụ lý] theo mã hồ sơ (dữ liệu mẫu) */
var IB_VA = { 'DS-2026-0012': ['Tranh chấp hợp đồng vay tài sản', 'Nguyên đơn', '12/2026/TLST-DS', '15-10-2026'], 'DS-2026-0018': ['Tranh chấp hợp đồng mua bán tài sản', 'Bị đơn', '18/2026/TLST-DS', '02-10-2026'],
  'DS-2026-0021': ['Đơn khởi kiện – Tranh chấp hợp đồng dịch vụ', 'Người khởi kiện', null, null], 'HC-2026-0003': ['Khiếu kiện quyết định hành chính về đất đai', 'Người khởi kiện', '[Số thụ lý]', '05-10-2026'], 'HG-2026-0018': ['Đơn khởi kiện – Tranh chấp quyền sử dụng đất', 'Người khởi kiện', null, null] };
function IbVaInfo(m) { var v = IB_VA[m.va]; if (!v) return h('small', null, m.from + ' · ' + m.time);
  /* v285: dòng trên bỏ vai trò; ô xám hiển thị liền, đủ thông tin: Số TL - Ngày - Tên vụ án - Vai trò; đơn chưa thụ lý: Tên đơn - Vai trò */
  return h(F, null, h('small', null, m.from + ' · Tống đạt ' + m.time.split(' ')[0]),
    h('p', { className: 'ib-va' }, v[2] ? h(F, null, 'Số TL ', h('span', { className: 'tp-num' }, v[2]), ' - ', h('span', { className: 'tp-num' }, v[3]), ' - ') : null, v[0], ' - ', h('b', null, v[1]))); }
/* v539: thẻ văn bản = thẻ v536 (3B.4 người dùng giữ nguyên: nút Quan trọng / Lưu trữ, nhấn giữ chọn nhiều) + nội dung 3B.3 đã duyệt:
   chip Chưa đọc / Cần hành động / Đã đọc (ibChip); tên kèm " · {số hiệu}"; kẹp giấy khi có tệp đính kèm; thời gian gửi DD-MM-YYYY HH:mm */
function MailCard(p) {
  var m = p.m, dem = ibDem(m), chip = ibChip(m), arch = p.folder === 'archive', chon = p.sel !== undefined;
  var tm = React.useRef(null), held = React.useRef(false), xy = React.useRef(null);
  var huy = function () { clearTimeout(tm.current); };
  var va = IB_VA[m.va];
  return h('li', { className: 'ib-c ibk' + (m.doc ? '' : ' ib-un') + (chon ? ' ib-chon' : '') + (p.sel ? ' ib-chon-on' : '') },
    h('button', { type: 'button', className: 'ph-mail2-hit', role: chon ? 'checkbox' : undefined, 'aria-checked': chon ? !!p.sel : undefined, 'aria-label': (chon ? 'Chọn: ' : chip[0] + '. ') + m.t, 'data-pt-go': chon ? undefined : 'mailDetail',
      onPointerDown: function (e) { if (chon || !p.onHold) return; held.current = false; xy.current = [e.clientX, e.clientY]; tm.current = setTimeout(function () { held.current = true; p.onHold(m); }, 500); },
      onPointerMove: function (e) { if (xy.current && Math.abs(e.clientX - xy.current[0]) + Math.abs(e.clientY - xy.current[1]) > 10) huy(); },
      onPointerUp: huy, onPointerLeave: huy, onPointerCancel: huy, onContextMenu: function (e) { e.preventDefault(); },
      onClickCapture: function (e) {
        if (held.current) { held.current = false; e.preventDefault(); e.stopPropagation(); return; }
        if (chon) { e.preventDefault(); e.stopPropagation(); p.onTick(m); return; }
        var k = IB.indexOf(m); window.__ibSel = k; window.__ibTuDs = k;
      } }),
    chon ? h('span', { className: 'ib-ck', 'aria-hidden': 'true' }, p.sel ? h(T.Icon, { name: 'check' }) : null) : null,
    h('div', { className: 'ib-c-h' }, /* 11-12: chỉ thư chưa đọc có nhãn */ !m.doc ? h(T.StatusBadge, { tone: chip[1], icon: false, className: chip[1] === 'danger' ? 'ib-dadoc' : 'ht-chip' }, chip[0]) : null, h('span', { className: 'vk-tag' + ibTag(m.nh) }, IB_NHAN_TEN[m.nh]), /* 11-12: bỏ mã hồ sơ */
      h('span', { className: 'ib-c-act' },
        h('button', { type: 'button', className: 'ph-mail2-btn' + (m.star ? ' ph-mail2-on' : ''), 'aria-pressed': !!m.star, 'aria-label': 'Đánh dấu quan trọng', onClick: function () { m.star = !m.star; if (p.onDoi) p.onDoi(); } }, h(T.Icon, { name: 'star' })),
        h('button', { type: 'button', className: 'ph-mail2-btn' + (arch ? ' ph-mail2-on' : ''), 'aria-label': arch ? 'Bỏ lưu trữ' : 'Lưu trữ', 'data-pt-go': 'snack:' + (arch ? 'Đã đưa văn bản trở lại Hộp thư.' : 'Đã lưu trữ văn bản.'), onClickCapture: function () { m.arch = !arch; if (p.onDoi) p.onDoi(); } }, h(T.Icon, { name: 'archive' })))),
    h('b', null, h('span', { className: 'ibk-t-tx' }, m.t, m.so ? h('span', { className: 'tp-num' }, ' · ' + m.so) : null)),
    h('small', null, m.from + ' · Tống đạt ', h('span', { className: 'tp-num' }, m.time)),
    /* 11-12 PA G: khối vụ án – tư cách · tên vụ án; Số TL - ngày */
    va ? h('div', { className: 'ibk-g' },
      h('p', { className: 'ibk-g-ten' }, va[1] + ' · ' + va[0]),
      va[2] ? h('p', { className: 'ibk-g-so' }, 'Số TL ', h('span', { className: 'tp-num' }, va[2]), ' - ', h('span', { className: 'tp-num' }, va[3])) : null) : null,
    /* 11-12: bỏ khối việc cần làm + hạn xử lý trên thẻ thư */ null);
}

/* v345 (HT-W05): loại việc cần làm trên thẻ thư = tên việc đầu tiên của khối theo nhóm (nhãn nút lấy từ trường `ten` của BE – dữ liệu mẫu) */
function ibViec(m) { var k = IB_KHOI[m.nhom]; return m.can && k && k.b.length ? k.b[0][0] : null; }
function ibDueRow(m, dem) {
  var v = ibViec(m);
  var han = h('span', { className: 'ib-c-hxl' }, h(T.Icon, { name: 'clock' }), 'Hạn xử lý: ', h('b', { className: 'ib-c-hxl-d' }, m.han));
  var chip = h('span', { className: 'ib-due ib-due-' + dem.muc }, dem.text);
  if (!v) return h('div', { className: 'ib-c-due ib-c-due2' }, han, chip);
  return h('div', { className: 'ib-c-due ibv-a' }, h('p', { className: 'ibv-a-t' }, v), h('div', { className: 'ib-c-due2 ibv-c-r' }, han, chip));
}
/* 03/11/2026 (v136): trạng thái trống Hộp thư (không tìm thấy / thư mục trống) – ở giữa màn theo ảnh mẫu, màu theo design system */
function IbEmpty(p) {
  return h('div', { className: 'ib-empty', role: 'status' }, h('span', { className: 'ib-empty-ico', 'aria-hidden': 'true' }, h(T.Icon, { name: p.icon || 'mail' })),
    h('h2', null, p.title), p.text ? h('p', null, p.text) : null /* v313: không có câu phụ thì bỏ dòng trống */, p.action ? h(T.Button, { variant: 'secondary', size: 'sm', className: 'ib-empty-act', onClick: p.onAction }, p.action) : null);
}
function InboxScr(p) {
  p = p || {};
  var fd = React.useState(IB_UI.folder), lc = React.useState(IB_UI.loc), sx = React.useState(IB_UI.sap), q = React.useState(''), sh = React.useState(null), n = React.useState(10), tai = React.useState(false), rr = React.useState(0);
  var anchor = React.useRef(null), host = useHost(anchor), end = React.useRef(null);
  IB_UI.folder = fd[0]; IB_UI.loc = lc[0]; IB_UI.sap = sx[0];
  var ds = ibSapXep(ibLocDs(lc[0], q[0], fd[0]), sx[0]), hien = ds.slice(0, n[0]), tt = (fd[0] !== 'inbox' ? [IB_FD.filter(function (x) { return x[0] === fd[0]; })[0][1].toLowerCase()] : []).concat(ibTomTat(lc[0])), soLoc = [lc[0].doc !== 'all', !!lc[0].hs, lc[0].toa !== 'all', lc[0].khoang !== 'all'].filter(Boolean).length, locOn = soLoc > 0, plOn = fd[0] !== 'inbox' || !!lc[0].nhan;
  var nenDoc = ibLocDs(Object.assign({}, lc[0], { doc: 'all' }), q[0], fd[0]), chuaDoc = nenDoc.filter(function (m) { return !m.doc; }).length;
  var coLoc = tt.length > 0 || !!q[0].trim();
  React.useEffect(function () { n[1](10); }, [fd[0], lc[0], sx[0], q[0]]);
  React.useEffect(function () { /* tự tải thêm 10 văn bản khi cuộn tới cuối danh sách */
    var el = end.current; if (!el || n[0] >= ds.length || typeof IntersectionObserver === 'undefined') return;
    var ob = new IntersectionObserver(function (e) { if (e[0].isIntersecting && !tai[0]) { tai[1](true); setTimeout(function () { n[1](function (x) { return x + 10; }); tai[1](false); }, 700); } });
    ob.observe(el); return function () { ob.disconnect(); };
  }, [n[0], ds.length, tai[0]]);
  var doi = function () { rr[1](rr[0] + 1); };
  /* v256: chế độ chọn nhiều thư – chon[0] = danh sách thư đã tick (null = không ở chế độ chọn); bảng thao tác tự mở mỗi lần tick, đóng bảng vẫn ở chế độ chọn */
  var chon = React.useState(null);
  /* v257 (chọn H): bỏ bảng thao tác – chỉ còn "Đánh dấu đã đọc" trên thanh ghim đáy thay thanh điều hướng */
  var chonGiu = function (m) { chon[1]([m]); };
  var chonTick = function (m) { var c = chon[0] || [], i = c.indexOf(m), n2 = i >= 0 ? c.filter(function (x) { return x !== m; }) : c.concat([m]); if (!n2.length) { chon[1](null); return; } chon[1](n2); };
  var chonLam = function (f, msg) { var c = chon[0] || []; c.forEach(f); chon[1](null); doi(); if (window.__ptSnack) window.__ptSnack(msg.replace('{n}', c.length)); };
  var sapCur = IB_SAP.filter(function (x) { return x[0] === sx[0]; })[0];
  /* 03/11/2026 (v136): không có văn bản phù hợp – ở giữa màn: biểu tượng, tiêu đề, mô tả, nút Xóa bộ lọc (xóa từ khóa, bộ lọc, nhãn, trạng thái đọc; thư mục về Hộp thư) */
  var rong = coLoc ? ['Không có văn bản phù hợp', 'Vui lòng điều chỉnh bộ lọc hoặc từ khóa tìm kiếm.'] : IB_RONG[fd[0]];
  var xoaLoc = function () { q[1](''); lc[1](IB_LOC0); fd[1]('inbox'); };
  var ct = h(F, null, h('span', { ref: anchor, hidden: true }),
    /* 03/11/2026 (v121): ô tìm + hàng trạng thái đọc / Sắp xếp cố định khi cuộn */
    h('div', { className: 'ib-stick' },
    h('div', { className: 'ph-ibar' },
      h('div', { className: 'fx-search' }, Tf('Tìm văn bản', { icon: 'search', placeholder: 'Tìm số hiệu, loại, tòa án, hồ sơ…', value: q[0], onChange: function (e) { q[1](e.target.value); }, onClear: function () { q[1](''); } })),
      h('button', { type: 'button', className: 'ph-ibar-btn' + (plOn ? ' ib-loc-on' : ''), 'aria-label': plOn ? 'Phân loại thư (đang lọc)' : 'Phân loại thư', onClick: function () { sh[1]('pl'); } }, h(T.Icon, { name: 'grid' }))),
    /* 03/11/2026 (v121): bỏ dòng "Đang lọc: … — n văn bản" + Xóa lọc; điều kiện lọc báo bằng chấm đỏ trên nút Bộ lọc / Phân loại thư */
    /* 03/11/2026 (v120): thay dòng "20 văn bản" – trái: chip trạng thái đọc (phương án B), phải: Sắp xếp */
    /* v211 (04/11/2026): như Danh sách đơn – trái: Sắp xếp, phải: nút "Bộ lọc" (số điều kiện đang lọc); trạng thái đọc chuyển vào bảng Bộ lọc; nút Phân loại thư (nhãn văn bản) vẫn bên phải ô tìm */
    h('div', { className: 'ib-docrow st-row sf-row' },
      h('button', { type: 'button', className: 'ph-ibar-sort ib-sort2', 'aria-label': 'Sắp xếp: ' + sapCur[2], onClick: function () { sh[1]('sap'); } }, h(T.Icon, { name: 'sortDesc' }), sapCur[2]),
      h('span', { className: 'sf-sp' }),
      h('button', { type: 'button', className: 'sf-pill' + (locOn ? ' sf-on' : ''), 'aria-label': locOn ? 'Bộ lọc, đang lọc ' + soLoc + ' điều kiện' : 'Bộ lọc', onClick: function () { sh[1]('loc'); } }, h(T.Icon, { name: 'filter' }), 'Bộ lọc', locOn ? h('span', { className: 'sf-badge tp-num', 'aria-hidden': 'true' }, soLoc) : null))),
    p.loi ? h(T.EmptyState, { variant: 'center', icon: 'alert', title: 'Không tải được hộp thư.', text: 'Mã lỗi: [mã lỗi]', actionLabel: 'Thử lại', actionIcon: 'swap', onAction: noop, className: 'nv-err' }) /* v345 (HT-W06) */
    : ds.length ? h('ul', { className: 'ib-cardlist' }, hien.map(function (m) { return h(MailCard, { key: m.so + '|' + m.t + '|' + m.time, m: m, folder: fd[0], onDoi: doi, sel: chon[0] ? chon[0].indexOf(m) >= 0 : undefined, onHold: chonGiu, onTick: chonTick }); }),
      n[0] < ds.length ? h('li', { ref: end, className: 'ph-loadmore ib-more', role: 'status' }, h('span', { className: 'tp-spinner', 'aria-hidden': 'true' }), h('span', null, 'Đang tải thêm văn bản…'))
        : ds.length > 10 ? h('li', { className: 'ib-het' }, 'Đã hiển thị hết ' + ds.length + ' văn bản') : null)
      : h(IbEmpty, { title: rong[0], text: rong[1], action: coLoc ? 'Xóa bộ lọc' : null, onAction: xoaLoc }),
    sh[0] === 'pl' && host ? h(IbPlSheet, { host: host, loc: lc[0], folder: fd[0], onClose: function () { sh[1](null); }, onApply: function (v, f) { lc[1](v); fd[1](f); sh[1](null); } }) : null,
    sh[0] === 'loc' && host ? h(IbLocSheet, { host: host, loc: lc[0], folder: fd[0], chuaDoc: chuaDoc, onClose: function () { sh[1](null); }, onApply: function (v) { lc[1](v); sh[1](null); } }) : null,
    sh[0] === 'sap' && host ? h(LvSheet, { host: host, title: 'Sắp xếp', onClose: function () { sh[1](null); } }, h(LvRows, { label: 'Sắp xếp', cur: sx[0], items: IB_SAP.map(function (x) { return { id: x[0], name: x[1] }; }), onPick: function (id) { sx[1](id); sh[1](null); } })) : null);
  /* v257: cùng khung với Main (AppBar · Body · thanh đáy) để danh sách không bị dựng lại khi vào/ra chế độ chọn */
  return h(Phone, { cls: 'ph-main' }, h(T.AppBar, { variant: 'page', title: 'Hộp thư tống đạt' }), h(Body, { cls: 'tp-sheet' }, ct),
    chon[0] ? h('div', { className: 'ib-chon-bar', role: 'toolbar', 'aria-label': 'Thao tác với văn bản đã chọn' },
      h('button', { type: 'button', className: 'tp-icon-btn', 'aria-label': 'Bỏ chọn', onClick: function () { chon[1](null); } }, h(T.Icon, { name: 'x' })),
      h('b', { role: 'status' }, 'Đã chọn ' + chon[0].length + ' văn bản'),
      h(T.Button, { size: 'sm', icon: 'check', onClick: function () { chonLam(function (m) { m.doc = true; }, 'Đã đánh dấu đã đọc {n} văn bản.'); } }, 'Đánh dấu đã đọc')) : Nav('inbox'));
}
function Inbox() { return h(InboxScr); }

/* ----- Chi tiết văn bản: khối theo nhóm (CAU_HINH_NHOM của web) ----- */
var IB_NHOM = {
  'nop-tien': ['Khoản phải nộp', 'wallet'], 'bo-sung': ['Yêu cầu sửa đổi, bổ sung hồ sơ', 'filePlus'], 'lich-phien': ['Lịch phiên', 'calendar'], 'lich-phien-tt': ['Lịch phiên', 'calendar'],
  'ban-an': ['Bản án, quyết định', 'scale'], 'phan-hoi': ['Yêu cầu trả lời', 'message'], 'thu-ly': ['Thông báo thụ lý', 'file'], 'hoa-giai': ['Hòa giải, đối thoại', 'swap'],
  bpkctt: ['Biện pháp khẩn cấp tạm thời', 'shield'], 'ykien-phanhoi': ['Ý kiến, phản hồi', 'message'], 'quyet-dinh': ['Quyết định', 'checkCircle'] };
/* facts, phòng họp, nút hành động [nhãn, đích] (nhãn nút trên web lấy từ trường `ten` của BE – ở đây là dữ liệu mẫu) */
var IB_KHOI = {
  'nop-tien': { f: [['Loại khoản', 'Tạm ứng án phí phúc thẩm'], ['Số tiền', '300.000 đồng'], ['Mã thông báo nộp tiền', 'TB-2026-0030', 1], ['Tình trạng', 'Chưa nộp']], b: [['Nộp tạm ứng án phí', 'finance']] }, /* đối chiếu 2A.1 / 2A.3 */
  'bo-sung': { f: [['Nội dung yêu cầu', 'Thiếu hoặc sai thông tin Người khởi kiện'], ['Hạn bổ sung', '03-11-2026']], b: [['Sửa đổi, bổ sung đơn khởi kiện', 'sub1'], ['Bổ sung tài liệu, chứng cứ', 'evidence1']] },
  'lich-phien': { f: [['Loại phiên', 'Phiên tòa'], ['Thời gian', '10-11-2026 08:00'], ['Hình thức', 'Trực tiếp và trực tuyến'], ['Địa điểm', 'Phòng xử án số 1, ' + COURT1]], ph: [['Đường dẫn', 'https://phonghop.toaan.gov.vn/p/ds20260012'], ['Mã phòng', '4815 2026', 1], ['Mật khẩu', 'TA2026', 1]], b: [['Xác nhận tham dự', 'attendReply'], ['Xem lịch phiên tòa', 'calPersonal']] },
  'lich-phien-tt': { f: [['Loại phiên', 'Phiên đối thoại'], ['Thời gian', '06-11-2026 14:00'], ['Hình thức', 'Trực tuyến']], ph: [['Đường dẫn', 'https://phonghop.toaan.gov.vn/p/hg20260018'], ['Mã phòng', '2207 1846', 1], ['Mật khẩu', 'HG0018', 1]], b: [['Xác nhận tham dự', 'attendReplyOnline'], ['Xem lịch phiên họp', 'calPersonal']] },
  'ban-an': { f: [['Số bản án', '[Số bản án]', 1], ['Ngày tuyên án', '25-10-2026']], b: [['Nộp đơn kháng cáo', ''], ['Yêu cầu cấp trích lục / bản sao', 'tl1']] },
  'phan-hoi': { f: [['Việc có thể làm', 'Nộp văn bản ý kiến về kháng cáo']], b: [['Nộp ý kiến về kháng cáo', '']] },
  'thu-ly': { f: [['Số thụ lý', '120/2026/TLST-DS', 1], ['Ngày thụ lý', '20-10-2026'], ['Vụ án', 'DS-2026-0021', 1], ['Tư cách của bạn', 'Người khởi kiện']], b: [['Xem vụ án', 'caseDetail']], vo: true },
  'hoa-giai': { f: [['Nội dung', 'Mời tham gia phiên hòa giải tranh chấp hợp đồng thuê nhà'], ['Thời gian', '05-11-2026 08:30'], ['Địa điểm', 'Phòng hòa giải số 2, ' + KV2]], b: [['Trả lời lựa chọn hòa giải', ''], ['Chọn hòa giải viên', '']] },
  bpkctt: { f: [['Nội dung', 'Áp dụng biện pháp phong tỏa tài khoản của bị đơn'], ['Tình trạng', 'Đang có hiệu lực']], b: [], vo: true }, /* v345 (HT-M05) */
  'ykien-phanhoi': { f: [['Số thụ lý', '98/2026/TLST-DS', 1], ['Ngày thụ lý', '10-10-2026'], ['Vụ án', 'DS-2026-0012', 1], ['Tư cách của bạn', 'Người có quyền lợi, nghĩa vụ liên quan']], b: [['Gửi ý kiến, phản hồi', ''], ['Xem vụ án', 'caseDetail']] },
  'quyet-dinh': { f: [['Số quyết định', '[Số quyết định]', 1], ['Ngày ban hành', '15-10-2026'], ['Nội dung', 'Công nhận sự thỏa thuận của các đương sự'], ['Tình trạng', 'Có hiệu lực pháp luật']], b: [], vo: true } }; /* v345 (HT-M05) */
function IbKhoi(m, thay) {
  var cf = IB_NHOM[m.nhom], k = IB_KHOI[m.nhom], dem = ibDem(m), het = dem && dem.con < 0, khoa = het || thay;
  return h('section', { className: 'ph-blk ib-khoi' },
    h('div', { className: 'ib-khoi-h' }, h('h3', null, cf[0])), /* v131: bỏ ô biểu tượng ở tiêu đề khối theo nhóm */
    Rows(k.f),
    k.ph ? h('div', { className: 'ib-phong' }, h('p', null, 'Phòng họp trực tuyến'), Rows(k.ph)) : null,
    dem ? h('p', { className: 'ib-han' + (het ? ' ib-han-qua' : '') }, h(T.Icon, { name: 'clock' }), 'Hạn: ' + m.han.split('-').join('-') + ' · ' + (het ? 'đã quá ' + (-dem.con) + ' ngày' : dem.con === 0 ? 'hết hạn hôm nay' : 'còn ' + dem.con + ' ngày'))
      : k.vo ? h('p', { className: 'ib-han' }, h(T.Icon, { name: 'clock' }), 'Hạn: Vô thời hạn') : null,
    het ? h('p', { className: 'ib-het-han' }, 'Đã hết hạn — công dân không thể thực hiện. Vui lòng liên hệ Tòa án để được hướng dẫn.') : null,
    thay ? h('p', { className: 'ib-het-han' }, 'Văn bản này đã được thay thế bởi văn bản tống đạt mới hơn.') : null, /* v345 (HT-W13) */
    k.b.length ? h('div', { className: 'ib-khoi-b' }, k.b.map(function (b, i) {
      return h(T.Button, { key: b[0], block: true, variant: 'secondary', disabled: !!khoa, /* v132: mọi nút trong khối theo nhóm dùng nền trắng (secondary) */ 'data-pt-go': khoa ? undefined : b[1] || undefined }, b[0]);
    })) : null);
}
/* 03/11/2026 (v129): thẻ tên tệp – biểu tượng tệp, tên (v133: bỏ dòng định dạng · dung lượng), nút Xem (màn xem tệp) + Tải xuống; thay khung xem trực tiếp văn bản */
/* tệp mẫu không mở được (bản số hóa lỗi) – để xem trạng thái lỗi */
var IB_LOI_TEP = { 'Danh-sach-tai-lieu.pdf': 1 };
/* đối chiếu 3D.1 / 3C.1 (21/11/2026): Tải xuống không thông báo khi thành công (tệp lỗi mẫu → thanh lỗi "Không tải được tệp."); Xem tệp không xem trực tiếp được → màn "định dạng chưa xem được" */
function IbFile(name, meta) {
  return h('div', { key: name, className: 'ib-file' }, h('span', { className: 'ib-file-ic', 'aria-hidden': 'true' }, h(T.Icon, { name: 'file' })),
    h('span', { className: 'ib-file-t' }, h('b', { className: 'tp-num' }, name), meta ? h('small', null, meta) : null),
    h('button', { type: 'button', className: 'ib-file-b', 'aria-label': 'Xem ' + name, 'data-pt-go': IB_LOI_TEP[name] ? 'attachmentErr' : htXemDuoc(name) ? 'attachment' : 'attachmentKhongXem', onClickCapture: function () { window.__ibFile = name; } }, h(T.Icon, { name: 'eye' })),
    h('button', { type: 'button', className: 'ib-file-b ht-tai-b', 'aria-label': 'Tải xuống ' + name, onClick: function () { htTaiTep(name); } }, h(T.Icon, { name: 'download' })));
}
/* v345: gợi ý khi văn bản không có việc cần làm (web layCta – index.tsx:1528-1587) */
var IB_CTA = { bosung: ['Tòa án yêu cầu bổ sung tài liệu cho hồ sơ.', 'Bổ sung hồ sơ', 'appDetail'], anphi: ['Cần nộp tạm ứng án phí theo thông báo.', 'Thanh toán tạm ứng án phí', 'snack:Chức năng thanh toán đang được triển khai.'],
  trieu: ['Bạn được triệu tập tham gia phiên làm việc.', 'Xem chi tiết hồ sơ', 'appDetail'], ketqua: ['Bạn có thể yêu cầu cấp trích lục hoặc bản sao văn bản này.', 'Yêu cầu cấp trích lục / bản sao', 'tl1'],
  hs: ['Xem chi tiết hồ sơ liên quan đến văn bản này.', 'Xem hồ sơ', 'appDetail'] };
function MailDetailScr(p) {
  p = p || {};
  var i = p.i != null ? p.i : window.__ibSel, m = i >= 1000 ? IB_X[i - 1000] : IB[i || 0], rr = React.useState(0), /* v246: chỉ số từ 1000 = văn bản trong tab Văn bản tống đạt của chi tiết đơn */ moLan = { current: m.moLan || (m.moLan = m.doc ? '28-10-2026 09:02' : '02-11-2026 09:15') };
  var giu = !!p.giu; /* v345 (HT-W07): mở từ Việc cần làm (nộp tạm ứng án phí, bổ sung hồ sơ) – xem nhưng không ghi nhận đã đọc */
  React.useEffect(function () { if (!giu && !p.loi) m.doc = true; }, []); /* mở văn bản = ghi nhận đã đọc */
  var doi = function () { rr[1](rr[0] + 1); };
  if (p.loi) return Sub('Văn bản tống đạt', h(T.EmptyState, { variant: 'center', icon: 'alert', title: 'Không tải được văn bản.', actionLabel: 'Thử lại', actionIcon: 'swap', onAction: noop, className: 'nv-err' })); /* v345 (HT-W06) */
  var daDoc = m.doc && !giu, ngay = m.time.slice(0, 10).split('-').join('-'), gio = m.time.slice(11, 16);
  var cta = IB_CTA[p.cta || 'hs'];
  return Sub('Văn bản tống đạt', h(F, null,
    /* 03/11/2026 (v127): gộp khối tiêu đề + khối đơn vị ban hành thành 1 (phương án A): nhãn + số hiệu + nút Quan trọng / Lưu trữ (biểu tượng, như C) → tên → Tòa án · người ký (không biểu tượng) → Đơn liên quan */
    h('section', { className: 'ph-blk ib-dh ib-dh2' },
      h('div', { className: 'ib-c-h' }, h('span', { className: 'vk-tag' + ibTag(m.nh) }, IB_NHAN_TEN[m.nh]), h('span', { className: 'ib-so tp-num' }, m.so),
        h('span', { className: 'ib-c-act' },
          h('button', { type: 'button', className: 'ph-mail2-btn' + (m.star ? ' ph-mail2-on' : ''), 'aria-pressed': !!m.star, 'aria-label': 'Đánh dấu quan trọng', onClick: function () { m.star = !m.star; doi(); } }, h(T.Icon, { name: 'star' })),
          h('button', { type: 'button', className: 'ph-mail2-btn' + (m.arch ? ' ph-mail2-on' : ''), 'aria-pressed': !!m.arch, 'aria-label': m.arch ? 'Bỏ lưu trữ' : 'Lưu trữ', 'data-pt-go': 'snack:' + (m.arch ? 'Đã đưa văn bản trở lại Hộp thư.' : 'Đã lưu trữ văn bản.'), onClickCapture: function () { m.arch = !m.arch; doi(); } }, h(T.Icon, { name: 'archive' })))),
      h('h1', null, m.t),
      h('p', { className: 'ib-from2' }, h('b', null, m.from), h('small', null, 'Người ký ', h('strong', null, 'Nguyễn Văn An'), ' (Thẩm phán) · ' + ngay)),
      h('p', { className: 'ib-ty' }, '[Trích yếu văn bản]'), /* v345 (HT-W09): trích yếu (trường trichYeu) */
      h('p', { className: 'ib-hsl' }, 'Hồ sơ:', h('button', { type: 'button', className: 'ib-hs-pill tp-num', 'aria-label': 'Mở đơn ĐKK-2026-000123', 'data-pt-go': 'appDetail' }, 'ĐKK-2026-000123'), h('button', { type: 'button', className: 'ib-hs-pill tp-num', 'aria-label': 'Mở vụ án ' + m.va, 'data-pt-go': 'caseDetail' }, m.va)),
      p.noFile ? h('p', { className: 'ib-nofile' }, h(T.Icon, { name: 'info' }), 'Bản số hóa của văn bản đang được chuẩn bị. Trường hợp chưa sẵn sàng, Tòa án sẽ tống đạt bản giấy theo quy định.') /* v345 (HT-W10) */
        : IbFile(m.so.replace(/\//g, '-') + '.pdf')),
    p.viec ? h('section', { className: 'ph-blk ib-khoi' }, /* v345 (HT-W14): có việc cần làm nhưng không thuộc nhóm nào */
      p.viec === 'het' ? h(F, null, h('p', { className: 'ib-han ib-han-qua' }, h(T.Icon, { name: 'clock' }), 'Đã hết hạn nộp: 30-10-2026'), h('p', { className: 'ib-het-han' }, 'Đã hết hạn — công dân không thể thực hiện. Vui lòng liên hệ Tòa án để được hướng dẫn.')) : null,
      h('p', { className: 'ib-viec-h' }, '[Tên tình trạng] — việc bạn có thể làm:'),
      h('div', { className: 'ib-khoi-b' }, h(T.Button, { block: true, variant: 'secondary', disabled: p.viec === 'het' }, '[Tên việc 1]'), h(T.Button, { block: true, variant: 'secondary', disabled: p.viec === 'het' }, '[Tên việc 2]')))
    : m.nhom ? IbKhoi(m, p.thay)
    : h('section', { className: 'ph-blk ib-cta' }, h('p', null, cta[0]), h(T.Button, { block: true, variant: 'secondary', 'data-pt-go': p.khongHs ? 'snack:Không xác định được hồ sơ liên quan.' : cta[2] }, cta[1])), /* v345 (HT-W15) */
    m.dk ? Blk('Tài liệu đính kèm', h('div', { className: 'ib-files' }, IbFile('Phu-luc-01.pdf'), IbFile('Danh-sach-tai-lieu.pdf'))) : null,
    h('section', { className: 'ph-blk ib-kyso' }, /* v345 (HT-W11, HT-W12); v346: 3 dòng chữ nhỏ có biểu tượng trong khối trắng (PA B) */
      h('p', { className: 'ib-ks-r' }, h(T.Icon, { name: 'checkCircle' }), h('span', null, 'Đã ký số bởi ', h('b', null, m.from), ' · CKS hợp lệ')),
      h('p', { className: 'ib-ks-r ib-ks-g' }, h(T.Icon, { name: 'send' }), h('span', null, 'Tống đạt điện tử ', h('b', { className: 'tp-num' }, ngay + ' ' + gio))),
      daDoc ? h('p', { className: 'ib-ks-r ib-ks-g' }, h(T.Icon, { name: 'eye' }), h('span', null, 'Bạn đã mở văn bản này lần đầu lúc ', h('b', { className: 'tp-num' }, moLan.current), '. Thông tin này được ghi nhận và gửi về Tòa án.')) : null)));
}
function MailDetail() { return h(MailDetailScr); }

/* 03/11/2026 (v131): màn xem tệp PDF (nút Xem trên thẻ tên tệp) – tên tệp ở header, nút Tải xuống; trang PDF cuộn dọc + số trang.
   Không mở được bản số hóa: thông báo theo câu chữ của web + nút Tải xuống */
function PdfPage(n) {
  return h('div', { key: n, className: 'pdf-page' }, n === 1 ? h(F, null, h('p', { className: 'pdf-qh' }, 'TÒA ÁN NHÂN DÂN KHU VỰC 1 - HÀ NỘI'), h('p', { className: 'pdf-cq' }, 'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM'), h('p', { className: 'pdf-tt' }, 'QUYẾT ĐỊNH'), h('i'), h('i'), h('i')) : null,
    h('i'), h('i'), h('i'), h('i'), h('i'), h('i'), h('i'), h('span', { className: 'pdf-no tp-num' }, n + ' / 2'));
}
/* đối chiếu 3D.1 (21/11/2026): nút Tải xuống đầu màn xem tệp hoạt động (tải tệp, không thông báo khi thành công) */
function Attachment() {
  var name = window.__ibFile || '[Số quyết định].pdf';
  return Sub(name, h('div', { className: 'pdf-view' }, PdfPage(1), PdfPage(2)), null, [{ icon: 'download', label: 'Tải xuống', onClick: function () { htTaiTep(name); } }]);
}
/* đối chiếu 3D.1 (21/11/2026): Tải xuống không thông báo khi thành công */
function AttachmentErr() {
  var name = window.__ibFile || 'Danh-sach-tai-lieu.pdf';
  return Sub(name, h('div', { className: 'pdf-err' }, h(T.Icon, { name: 'file' }), h('p', null, 'Không mở được bản số hóa. Vui lòng thử tải xuống hoặc liên hệ Tòa án.'),
    h(T.Button, { variant: 'secondary', icon: 'download', className: 'ht-tai-b', onClick: function () { htTaiTep(name, true); } }, 'Tải xuống')));
}

/* ===== 03/11/2026: Chi tiết đơn, Chi tiết vụ án, Giao nộp tài liệu, chứng cứ – thiết kế lại theo web (/quan-ly-don/:id – quan-ly-don/chi-tiet.tsx; /vu-an/:id – vu-an/chi-tiet.tsx; /giao-nop-chung-cu – giao-nop-chung-cu/index.tsx) và design system đã chốt (khối 100%, nhãn trái – giá trị phải, bảng từ đáy, Ký số như bước 7). Dữ liệu mẫu. ===== */
/* khung màn chi tiết: header trắng + dải đầu trang (mã, tiêu đề, nhãn trạng thái) + thanh tab cuộn ngang + nội dung theo tab */
function DtScreen(o) {
  var tab = React.useState(o.tab0 || o.tabs[0].key); /* v207: mở sẵn tab */
  return h(Phone, { cls: 'ph-hd' }, h(T.AppBar, { variant: 'plain', title: o.title, onBack: noop }),
    h(Body, { cls: 'ph-plain ph-steps dt-body' },
      h('section', { className: 'dt-head' + (o.headCls ? ' ' + o.headCls : '') }, o.meta && !o.ttTren ? h('p', { className: 'dt-meta' }, o.meta) : null, o.badges && o.ttTren ? h('div', { className: 'dt-badges' }, o.badges) : null, h('h1', null, o.name), o.badges && !o.ttTren ? h('div', { className: 'dt-badges' }, o.badges) : null, o.meta && o.ttTren ? h('p', { className: 'dt-meta' }, o.meta) : null, o.headExtra || null), /* ttTren: trạng thái đặt trên tên đơn, dòng mã · ngày (nếu có) đặt dưới tên đơn */
      o.pre ? h('section', { className: 'dt-pre' }, o.pre) : null, /* v245: khối nhắc việc đặt trước thanh tab */
      h('div', { className: 'dt-tabs' }, h(T.Tabs, { label: o.tabLabel, value: tab[0], onChange: tab[1], items: o.tabs })),
      o.top || null,
      o.render(tab[0], tab[1])),
    o.foot ? o.foot(tab[0]) : null); /* v243: thanh nút ghim cuối màn theo tab */
}
/* dòng tài liệu / văn bản: tên đậm, dòng phụ, nút xem chỉ biểu tượng */
/* v244: o.tai = thêm nút tải về (biểu tượng) bên phải nút xem */
/* v351: nút Xem mở màn xem tệp (không xem trực tiếp trong màn) */
function DtDocs(list, o) {
  return h('ul', { className: 'ph-ky dt-docs' + (o && o.the ? ' dt-docs-the' : '') }, list.map(function (d) {
    return h('li', { key: d[0] + (d[1] || '') }, h('div', null, h('b', null, d[0]), d[1] ? h('small', null, d[1]) : null), d[2] || null, XemTep(tepTen(d)),
      o && o.tai ? IcoBtn('download', 'Tải về ' + d[0], 'snack:Đã tải về ' + (d[1] || d[0]).split(' · ')[0]) : null);
  }));
}
/* hộp việc cần làm (vàng): biểu tượng + nội dung + hạn + nút */
/* v233 (04/11/2026): khối việc cần làm ở chi tiết – chọn B: banner đỏ nhạt thương hiệu (như dải "đơn cần bạn xử lý"), hình chuông bên trái, tiêu đề + mô tả, hạn dạng pill vàng đậm, các nút cùng hàng */
/* v245: khối nhắc việc gọn (chọn E1) – tiêu đề + hạn bên trái, 1 nút bên phải; nền vàng nhạt viền mảnh, không viền màu trái */
function DtTodoGon(o) {
  return h('section', { className: 'tdg', role: 'status' }, h('div', { className: 'tdg-b' }, h('b', null, o.t), o.han ? h('small', null, o.han + (o.con ? ' · ' : ''), o.con ? h('strong', null, o.con) : null) : null), o.btn || null);
}
/* v252 (05/11/2026): khối hành động gắn với đơn ở đầu màn chi tiết đơn (như mẫu "Yêu cầu bổ sung tài liệu").
   o.t tên việc · o.han dòng nhỏ · o.con phần đậm · o.tone: 'warning' (việc có hạn, mặc định) | 'neutral' (hành động tùy chọn, thông tin) | 'danger' (quá hạn, bị trả lại)
   o.btn {l, go, v, ic, dis} nút chính bên phải · o.more [{l, go}] hành động phụ: nút mũi tên xuống mở bảng chọn từ đáy (tiêu đề = tên việc)
   o.two [{l, go, v}] khi không xác định được nút chính: 2 nút chia đôi ở hàng dưới · nhãn dài hiện một phần + "…" (đủ chữ ở title, aria-label) · không hiện dòng mô tả */
/* v351 (QLD2-W04): b.khoa = lý do khóa – nút mờ có biểu tượng khóa, bấm báo lý do; tone "info" (xanh) */
/* v352 (QLD3-W02, W04): thêm o.note (dòng lý do khóa dưới nút) và o.dong (nút X đóng khối); v351: b.khoa, tone info */
function DtViec(o) {
  var sh = React.useState(false), an = React.useState(false), anchor = React.useRef(null), host = useHost(anchor);
  if (an[0]) return null;
  var bt = function (b) { return h(T.Button, { key: b.l, size: 'sm', variant: b.v || 'primary', icon: b.ic, disabled: b.dis, title: b.l, 'aria-label': b.l + (b.khoa ? ', đang bị khóa: ' + b.khoa : ''), 'aria-disabled': b.khoa ? true : undefined, className: b.khoa ? 'q2-khoa' : undefined, 'data-pt-go': b.dis ? undefined : b.khoa ? 'snack:' + b.khoa : b.go }, b.khoa ? h(T.Icon, { name: 'lock' }) : null, h('span', { className: 'tdv-lb' }, b.l)); };
  return h('section', { className: 'tdg tdv tdv-' + (o.tone || 'warning') + (o.dong ? ' q3-dong' : ''), role: 'status' }, h('span', { ref: anchor, hidden: true }),
    o.dong ? h('button', { type: 'button', className: 'q3-x', 'aria-label': 'Đóng thông báo', onClick: function () { an[1](true); } }, h(T.Icon, { name: 'x' })) : null,
    h('div', { className: 'tdg-b' }, h('b', null, o.t), o.han || o.con ? h('small', null, o.han || null, o.han && o.con ? ' · ' : null, o.con ? h('strong', null, o.con) : null) : null),
    o.btn ? h('div', { className: 'tdv-acts' }, bt(o.btn), o.more ? h(T.Button, { size: 'sm', variant: 'secondary', icon: 'chevronDown', className: 'tdv-more', 'aria-label': 'Hành động khác', 'aria-haspopup': 'dialog', onClick: function () { sh[1](true); } }) : null) : null,
    o.two ? h('div', { className: 'tdv-two' }, o.two.map(bt)) : null,
    o.note ? h('p', { className: 'q3-note' }, o.note) : null,
    sh[0] && host ? h(LvSheet, { host: host, title: o.t, onClose: function () { sh[1](false); } }, h('ul', { className: 'ph-lvr' }, o.more.map(function (m) {
      return h('li', { key: m.l }, h('button', { type: 'button', className: 'ph-lvr-it', 'data-pt-go': m.go }, h('span', { className: 'ph-lvr-tx' }, h('span', { className: 'ph-lvr-t' }, m.l)), h(T.Icon, { name: 'chevronRight' })));
    }))) : null);
}
function DtTodo(o) {
  return h('section', { className: 'ckb tdB dt-todo', role: 'status' }, h('span', { className: 'qbx-ic', 'aria-hidden': 'true' }, h(T.Illustration, { name: 'nhacViec' })),
    h('div', { className: 'tdB-b' }, h('b', null, o.t), o.d ? h('p', null, o.d) : null, o.han ? h('span', { className: 'tdB-pill' }, h(T.Icon, { name: 'clock' }), o.han) : null,
      o.btns ? h('div', { className: 'tdB-btns' }, o.btns) : null));
}
/* thẻ đương sự: ô chữ tắt, tên, vai trò (+ "Bạn"), thông tin nhãn trái – giá trị phải */
/* v232: mỗi đương sự luôn đủ nhãn Số CCCD (tổ chức: Mã số thuế) · Điện thoại · Địa chỉ (như web: CCCD/MST, ĐT, địa chỉ luôn hiện); thiếu → '-'; nhãn khác giữ sau */
function DtParty(p) {
  var rows = p.rows || [], std = [/tổ chức|công ty|ủy ban|ubnd|sở |chi cục/i.test(p.vt + ' ' + p.ten) ? 'Mã số thuế' : 'Số CCCD', 'Điện thoại', 'Địa chỉ'];
  var get = function (l) { var r = rows.filter(function (x) { return x[0] === l; })[0]; return r ? r[1] : null; };
  if (std[0] === 'Số CCCD' && !get('Số CCCD')) ['Số hộ chiếu', 'Số CMND'].some(function (l) { if (get(l)) { std[0] = l; return true; } return false; }); /* v696: giấy tờ là hộ chiếu/CMND thì không chèn dòng Số CCCD trống */
  var full = std.map(function (l) { return [l, get(l)]; }).concat(rows.filter(function (x) { return std.indexOf(x[0]) < 0; }));
  /* v234: kiểu thẻ chứng thư – dòng vai trò nhỏ ở trên, tên đậm, nhãn "Bạn" bên phải; nhãn – giá trị thẳng cột, căn trái */
  /* v612 (Chi tiết vụ án, p.vtNhan): tên + nhãn "Bạn" cùng hàng bên trái, vai trò thành nhãn kiểu "Bạn" bên phải */
  var dau = p.vtNhan ? h('div', { className: 'sk-ct-h dt-party-vt' }, h('b', null, p.ten, p.ban ? h(T.StatusBadge, { tone: 'info', icon: false }, 'Bạn') : null), h(T.StatusBadge, { tone: 'info', icon: false, title: p.vt }, p.vt))
    : h('div', { className: 'sk-ct-h' }, h('div', null, h('small', null, p.vt), h('b', null, p.ten)), p.ban ? h(T.StatusBadge, { tone: 'info', icon: false }, 'Bạn') : null);
  var dl = h('dl', { className: 'sk-dl ct-dl' }, full.map(function (r) { return h(F, { key: r[0] }, h('dt', null, r[0]), h('dd', null, vd(r[1]))); }));
  if (p.vtNhan) return h(DtPartyGon, { p: p, dl: p.them ? h(F, null, dl, p.them) : dl }); /* v696: p.them – nội dung thêm dưới bảng thông tin */ /* v621 (27/11/2026, PA 2 kiểu 1): Chi tiết vụ án – thẻ gọn, chạm mở rộng tại chỗ */
  return h('div', { className: 'sk-ct ctp dt-party' }, dau, dl);
}
/* v621: thẻ đương sự gọn – hàng 1 họ tên + "Bạn", hàng 2 tư cách chữ xám nhỏ; chạm mở/thu thông tin ngay dưới (mặc định thu, p.mo để mở sẵn) */
function DtPartyGon(o) {
  var p = o.p, mo = React.useState(!!p.mo);
  var ten = h('span', { className: 'dpg-ten' }, h('span', { className: 'dpg-tr' }, h('b', null, p.ten), p.ban ? h(T.StatusBadge, { tone: 'info', icon: false }, 'Bạn') : null), h('small', { className: 'dpg-vt', title: p.vt }, p.vt));
  /* v623: thẻ của bạn luôn hiện đủ thông tin, không thu gọn, không mũi tên */
  if (p.ban) return h('div', { className: 'sk-ct ctp dt-party dpg dpg-ban dpg-mo' }, h('div', { className: 'dpg-h dpg-h-tinh' }, ten), h('div', { className: 'dpg-b' }, o.dl));
  return h('div', { className: 'sk-ct ctp dt-party dpg' + (mo[0] ? ' dpg-mo' : '') },
    h('button', { type: 'button', className: 'dpg-h', 'aria-expanded': mo[0], 'aria-label': (mo[0] ? 'Thu gọn thông tin ' : 'Xem thông tin ') + p.ten, onClick: function () { mo[1](!mo[0]); } }, ten, h(T.Icon, { name: 'chevronRight' })),
    mo[0] ? h('div', { className: 'dpg-b' }, o.dl) : null);
}
/* nhóm đơn liên quan có thể tạo (theo web TaoDonLienQuan) */
var DT_TAO = [
  ['Đơn liên quan đến khởi kiện', 'Bổ sung, sửa đổi, rút đơn và các điều chỉnh yêu cầu khởi kiện', [['Bổ sung tài liệu cho hồ sơ', 'bs1'], ['Sửa đổi, bổ sung đơn theo yêu cầu của Tòa án', 'sd1'], ['Thay đổi, rút một phần yêu cầu khởi kiện', 'tr1'], ['Yêu cầu rút đơn khởi kiện', 'rd1']]],
  ['Đơn liên quan biện pháp khẩn cấp tạm thời', 'Áp dụng biện pháp khẩn cấp tạm thời', [['Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời', 'bp1']]],
  ['Đơn liên quan án phí, lệ phí, chi phí tố tụng', 'Miễn, giảm tạm ứng án phí, lệ phí khi có thông báo của Tòa án', [['Đề nghị miễn, giảm tạm ứng án phí', 'mg1']]],
  ['Đơn yêu cầu khác', 'Sao gửi tài liệu, chứng cứ và các yêu cầu khác', [['Sao gửi tài liệu, chứng cứ cho đương sự khác', 'sg0']]]];
/* v242 (04/11/2026): khối "Tạo đơn liên quan" → nút "Tạo đơn liên quan đến vụ việc"; bấm nút mở bảng từ đáy "Chọn loại đơn cần tạo"
   (chọn C3 + D3): tên nhóm ngắn, mỗi nhóm một khối nền xám, mỗi dòng = biểu tượng tờ đơn + huy hiệu hành động màu theo nhóm + tên loại đơn; bấm dòng mở màn soạn */
var TAO_NGAN = ['Khởi kiện', 'Biện pháp khẩn cấp', 'Án phí, lệ phí', 'Yêu cầu khác'], TAO_MAU = ['do', 'xanh', 'vang', 'luc'];
var TAO_IC = { bs1: 'filePlus', evidence2: 'filePlus', sd1: 'pen', tr1: 'swap', rd1: 'logout', bp1: 'shield', mg1: 'wallet', sg1: 'send' };
/* v603 (25/11/2026): ô biểu tượng A2 – vuông 40px bo 12, nền/chữ theo bảng màu nhãn; màu M1: khởi kiện tag-9, khẩn cấp tag-2, án phí tag-3, yêu cầu khác tag-10 */
var TAO_TAG = { do: 9, xanh: 2, vang: 3, luc: 10 };
function TaoTile(ic, mau) { var n = TAO_TAG[mau] || 10; return h('span', { className: 'tc4-ic', 'aria-hidden': 'true', style: { background: 'var(--tag-' + n + '-bg)', color: 'var(--tag-' + n + '-text)' } }, h(T.Icon, { name: ic || 'file' })); }
function TaoIc(id, gi) {
  return h('span', { className: 'td3 td-' + TAO_MAU[gi], 'aria-hidden': 'true' },
    h('svg', { viewBox: '0 0 40 40', className: 'td3-doc' }, h('path', { d: 'M9 4h15l7 7v23a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', className: 'td3-p' }), h('path', { d: 'M24 4v7h7', className: 'td3-f' }),
      h('path', { d: 'M12 16h12M12 21h14M12 26h8', className: 'td3-l' })),
    h('span', { className: 'td3-b' }, h(T.Icon, { name: TAO_IC[id] })));
}
/* v243 (04/11/2026): nút ghim ở thanh cuối màn khi đang ở tab Danh sách đơn – chọn tab là luôn thấy nút, không phải cuộn */
/* v350 (QLD1-W05): loại đơn đã nộp ít nhất 1 lần (p.lai: sd | tr | bp) → hộp xác nhận nộp thêm trước khi mở màn soạn */
function DtTaoDon(p) {
  p = p || {};
  var o = React.useState(false), anchor = React.useRef(null), host = useHost(anchor), lai = p.lai || ['sd'], DI = { sd1: 'appLaiSd', tr1: 'appLaiTr', bp1: 'appLaiBp' };
  return h(T.ActionBar, null, h('div', { className: 'tao-wrap tao-bar' }, h('span', { ref: anchor, hidden: true }),
    h(T.Button, { block: true, variant: 'tint', icon: 'plus', onClick: function () { o[1](true); } }, 'Tạo đơn liên quan đến vụ việc')),
    o[0] && host ? h(LvSheet, { host: host, title: 'Chọn loại đơn cần tạo', onClose: function () { o[1](false); } },
      h('div', { className: 'tc3 tc4' }, DT_TAO.map(function (g, i) { /* v603: PA A – dòng phẳng, ô biểu tượng A2, màu M1 */
        return h('section', { key: g[0] }, h('p', { className: 'tc-gh' }, TAO_NGAN[i]), h('ul', { className: 'tc3-l' }, g[2].map(function (x) {
          var go = DI[x[1]] && lai.indexOf(x[1].slice(0, 2)) >= 0 ? DI[x[1]] : x[1];
          return h('li', { key: x[1] }, h('button', { type: 'button', className: 'tc3-it', 'data-pt-go': go }, TaoTile(TAO_IC[x[1]], TAO_MAU[i]), h('span', { className: 'tc-t' }, x[0]), h(T.Icon, { name: 'chevronRight', className: 'tc4-cv' })));
        })));
      }))) : null);
}

/* ---------- Chi tiết đơn (6 tab) ---------- */
var DON_TABS = [{ key: 'tt', label: 'Thông tin chung' }, { key: 'ds', label: 'Danh sách đơn' }, { key: 'tl', label: 'Tài liệu chứng cứ' }, { key: 'vb', label: 'Văn bản tống đạt' }, { key: 'ls', label: 'Lịch sử' }]; /* v247: bỏ tab Hòa giải đối thoại */
/* v247: lịch sử đơn – dữ liệu mẫu theo ảnh, ngày và Tòa án khớp đơn đang xem: [tên, thời điểm, mã tống đạt, nhãn trạng thái, màu nhãn] */
var DT_LS = [
  ['Thông báo yêu cầu sửa đổi, bổ sung đơn khởi kiện', '20-10-2026 16:02:21', 'TD-26-DS-0005', 'Yêu cầu sửa đổi, bổ sung đơn', 'cam'],
  ['Thông báo chuyển đơn khởi kiện', '20-10-2026 15:50:20', 'TD-25-DS-0004', 'Đã chuyển Tòa án khác', 'cam'],
  ['Giấy xác nhận đã nhận đơn khởi kiện', '20-10-2026 15:43:59', 'TD-24-DS-0003', 'Tòa án đã nhận đơn', 'xanh'],
  ['Thông báo nộp tiền tạm ứng chi phí tố tụng', '20-10-2026 15:14:41', 'TD-04-DS-0001', 'Chờ nộp tạm ứng chi phí tố tụng', 'cam'],
  ['Ngày nộp đơn', '20-10-2026 14:09:20'],
  ['Tạo đơn', '20-10-2026 14:09:07']]; /* v240 (04/11/2026): bỏ số lượng ở tab chi tiết đơn khởi kiện */
/* 03/11/2026 (v146): nhận p để vẽ các tình huống khác của đơn (chờ ký số, đã thụ lý, trả lại đơn, tạm ứng án phí) – xem s5.js */
/* v241 (04/11/2026): thẻ đơn trong tab Danh sách đơn – đồng bộ kiểu thẻ ở màn Danh sách đơn (chọn A): trạng thái trên cùng, tên đơn đậm, nhãn – giá trị; đơn nháp có khối Việc cần làm */
/* v350 (QLD1-W04): đơn đã nộp có dòng "Xem đơn" – bấm thẻ mở tệp đơn; nháp bổ sung hồ sơ mở trình tự Bổ sung, sửa đổi hồ sơ (bs1) */
var DT_DONS = [
  { loai: 'Đơn khởi kiện · ban đầu', t: 'Tranh chấp hợp đồng vay tài sản', tt: ['Đã gửi đơn', 'info'], ma: 'TN-20261020-0012', ngay: ['Ngày gửi', '20-10-2026'], file: 'Don-khoi-kien-TN-20261020-0012.pdf' },
  { loai: 'Đơn sửa đổi, bổ sung', t: 'Sửa đổi, bổ sung đơn theo yêu cầu của Tòa án', tt: ['Đã gửi', 'info'], ma: 'TN-20261022-0031', ngay: ['Ngày gửi', '22-10-2026 14:20'], file: 'Don-sua-doi-bo-sung-TN-20261022-0031.pdf' },
  { loai: 'Đơn bổ sung', t: 'Bổ sung tài liệu cho hồ sơ', tt: ['Bản nháp', 'neutral'], ma: null, ngay: ['Lưu nháp', '22-10-2026 10:15'], go: 'bs1' }
];
function DtDonThe(d) {
  return h('li', { key: d.t, className: 'qd-c qc' },
    d.go ? h('button', { type: 'button', className: 'ph-mail2-hit', 'aria-label': 'Tiếp tục soạn: ' + d.t, 'data-pt-go': d.go })
      : d.file ? h('button', { type: 'button', className: 'ph-mail2-hit', 'aria-label': 'Xem đơn: ' + d.t, 'data-pt-go': 'attachment', onClickCapture: function () { window.__ibFile = d.file; } }) : null,
    h('div', { className: 'qc-top' }, h(T.StatusBadge, { tone: d.tt[1], icon: false }, d.tt[0])),
    h('div', { className: 'qc-th' }, h('b', { className: 'qc-t' }, d.t)),
    h('dl', { className: 'qc-ben' }, [['Loại đơn', d.loai], ['Mã tiếp nhận', h('span', { className: 'tp-num' }, vd(d.ma))], d.ngay].map(function (r) { return h('div', { key: r[0] }, h('dt', null, r[0]), h('dd', null, r[1])); })),
    d.file ? h('div', { className: 'q1-xem' }, h(T.Icon, { name: 'eye' }), 'Xem đơn') : null,
    d.go ? h('div', { className: 'qd-c-f qc-vk vkx-box' }, h('p', { className: 'qc-vk-h vkx-h' }, 'Việc cần làm'), h('ul', { className: 'qc-vk-l' },
      h('li', { className: 'vk-card vka vkx vkx-none' }, h('button', { type: 'button', className: 'vka-b', 'data-pt-go': d.go }, h('span', { className: 'vka-tx' }, h('b', null, 'Tiếp tục soạn'), h('small', null, 'Không có thời hạn')))))) : null);
}
/* v246 (04/11/2026): tab Văn bản tống đạt – nhiều văn bản, thẻ cùng kiểu Hộp thư tống đạt (chọn F1, bỏ hạn xử lý): nhãn loại màu + số văn bản; chưa xem = chấm đỏ + chữ đậm; Tòa án · ngày giờ; bấm thẻ mở chi tiết văn bản. Dữ liệu mẫu 3 văn bản */
var DT_VB = [
  { nh: 'THONG_BAO', t: 'Thông báo yêu cầu sửa đổi, bổ sung đơn khởi kiện', so: '[Số thông báo]', tg: '22-10-2026 09:30', moi: true },
  { nh: 'THONG_BAO', t: 'Thông báo về việc nhận đơn khởi kiện', so: '[Số thông báo]', tg: '21-10-2026 15:10' },
  { nh: 'GIAY_XAC_NHAN', t: 'Giấy xác nhận đã nhận đơn khởi kiện trực tuyến', so: '[Số giấy xác nhận]', tg: '21-10-2026 08:15' }];
/* bấm thẻ mở màn chi tiết văn bản đúng văn bản đó (IB_X, chỉ số 1000+); xem xong thẻ hết chấm đỏ */
var IB_X = DT_VB.map(function (v) { return { t: v.t, so: v.so, nh: v.nh, from: COURT1, time: v.tg.replace(/\//g, '-'), doc: !v.moi }; });
function DtVbThe(v, i) {
  var x = IB_X[i], moi = !x.doc;
  return h('li', { key: v.so + '|' + i, className: 'ib-c' + (moi ? ' ib-un' : '') },
    h('button', { type: 'button', className: 'ph-mail2-hit', 'aria-label': (moi ? 'Chưa xem. ' : '') + v.t, 'data-pt-go': 'mailDetail', onClickCapture: function () { window.__ibSel = 1000 + i; } }),
    h('div', { className: 'ib-c-h' }, h('span', { className: 'vk-tag' + ibTag(v.nh) }, IB_NHAN_TEN[v.nh]), h('span', { className: 'vk-code tp-num' }, v.so)),
    h('b', null, moi ? h('i', { className: 'ib-dot', 'aria-hidden': 'true' }) : null, v.t),
    h('small', null, COURT1 + ' · ' + v.tg));
}
/* v248: nhóm mốc lịch sử theo ngày + tên thứ trong tuần */
function lsThu(d) { var p = d.split('/'); return ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][new Date(+p[2], +p[1] - 1, +p[0]).getDay()]; }
function lsNhom(list) { var g = []; list.forEach(function (x) { var d = x[1].split(' ')[0], c = g.filter(function (y) { return y.ngay === d; })[0]; if (!c) g.push(c = { ngay: d, l: [] }); c.l.push(x); }); return g; }
/* ===== v251 (04/11/2026): thành phần dùng chung khi áp UI đơn khởi kiện cho các đơn khác và các chức năng (vụ án, vụ việc, hòa giải, nghĩa vụ tài chính, người bảo vệ) ===== */
var DOC_THE = { tai: true, the: true }; /* tài liệu: mỗi tài liệu 1 thẻ + nút tải về */
/* ---- 1. thẻ văn bản tống đạt kiểu Hộp thư, dùng chung ---- */
function vbNh(t) { return /^Quyết định/.test(t) ? 'QUYET_DINH' : /^Bản án/.test(t) ? 'BAN_AN' : /^Biên bản/.test(t) ? 'BIEN_BAN' : /^Giấy (mời|triệu tập)/.test(t) ? 'GIAYMOI_TT' : /^Giấy/.test(t) ? 'GIAY_XAC_NHAN' : 'THONG_BAO'; }
function vbReg(v) { var i = -1; IB_X.forEach(function (x, k) { if (x.so === v.so && x.t === v.t) i = k; }); if (i < 0) { IB_X.push({ t: v.t, so: v.so, nh: v.nh || vbNh(v.t), from: v.from || COURT1, time: v.tg.replace(/\//g, '-'), doc: !v.moi }); i = IB_X.length - 1; } return i; }
function VbCards(list) {
  return h('ul', { className: 'vb1' }, list.map(function (v) {
    var i = vbReg(v), x = IB_X[i], moi = !x.doc;
    return h('li', { key: v.so + v.t, className: 'ib-c' + (moi ? ' ib-un' : '') },
      h('button', { type: 'button', className: 'ph-mail2-hit', 'aria-label': (moi ? 'Chưa xem. ' : '') + v.t, 'data-pt-go': 'mailDetail', onClickCapture: function () { window.__ibSel = 1000 + i; } }),
      h('div', { className: 'ib-c-h' }, h('span', { className: 'vk-tag' + ibTag(x.nh) }, IB_NHAN_TEN[x.nh]), h('span', { className: 'vk-code tp-num' }, v.so)),
      h('b', null, moi ? h('i', { className: 'ib-dot', 'aria-hidden': 'true' }) : null, v.t),
      h('small', null, x.from + ' · ' + v.tg + (v.soHoa === 'chua' ? ' · Chưa có bản số hóa' : '')), /* v348 (HG-W03) */
      v.viec ? VbViec(v.viec) : null);
  }));
}
/* v1146: hành động gắn với văn bản (theo web) – hạn bên trái, nút bên phải; nhiều nút hoặc nút dài thì nút xuống hàng riêng, chia đều */
function VbViec(o) {
  var btns = o.btns || [], col = btns.length > 1 || btns.some(function (b) { return b[0].length > 14; });
  return h('div', { className: 'vbv' + (col ? ' vbv-col' : '') + (o.het ? ' vbv-qua' : '') + (btns.length ? '' : ' vbv-only') },
    o.han ? h('span', { className: 'gvb-han' }, h(T.Icon, { name: 'clock' }), o.han) : null,
    btns.length ? h('div', { className: 'vbv-n' }, btns.map(function (b) { return Btn(b[0], b[2] || 'primary', { key: b[0], size: 'sm', 'data-pt-go': b[1] }); })) : null);
}
/* ---- 2. dòng thời gian G1 dùng chung: [tên, 'dd/mm/yyyy[ hh:mm:ss]', dòng phụ, nhãn, màu] – không có giờ thì bỏ cột giờ ---- */
function LsG1(list) { /* v440: theo ảnh người dùng – một danh sách liền, không tiêu đề nhóm ngày; cột trái giờ:phút:giây đậm, ngày dd/mm/yyyy bên dưới */
  var all = []; lsNhom(list).forEach(function (n) { n.l.forEach(function (x) { all.push([x, n.ngay]); }); });
  return h('section', { className: 'tp-sec-card tp-sec-open ls-card' }, h('div', { className: 'tp-sec-body' }, h('ol', { className: 'g1' }, all.map(function (o, i) {
    var x = o[0], tg = x[1].split(' ')[1];
    return h('li', { key: x[0] + x[1], className: (i === 0 ? 'g1-now' : '') + (tg ? ' g1-2' : ' g1-nt') },
      tg ? h('time', { className: 'g1-t2 tp-num' }, h('b', null, tg), h('small', null, o[1])) : null,
      h('span', { className: 'g1-dot', 'aria-hidden': 'true' }), h('div', { className: 'g1-c' + (x[5] ? ' g1-cx' : '') }, h('b', null, x[0]), x[2] ? h('small', null, x[2]) : null, x[3] ? h('span', { className: 'ls-pill ls-pill-' + (x[4] || 'cam') }, x[3]) : null), x[5] ? h('span', { className: 'g1-x' }, IcoBtn('eye', 'Xem ' + x[0], x[5])) : null);
  }))));
}
/* ---- 3. thẻ đơn kiểu A dùng chung (rows tùy chọn, Việc cần làm chỉ khi nháp) ---- */
function DonThe2(d) {
  return h('li', { key: d.t + d.loai, className: 'qd-c qc' },
    d.go ? h('button', { type: 'button', className: 'ph-mail2-hit', 'aria-label': 'Xem đơn: ' + d.t, 'data-pt-go': d.go }) : null,
    h('div', { className: 'qc-top' }, h(T.StatusBadge, { tone: d.tt[1], icon: false }, d.tt[0])),
    h('div', { className: 'qc-th' }, h('b', { className: 'qc-t' }, d.t)),
    h('dl', { className: 'qc-ben' }, d.rows.map(function (r) { return h('div', { key: r[0] }, h('dt', null, r[0]), h('dd', null, vd(r[1]))); })),
    d.nhap ? h('div', { className: 'qd-c-f qc-vk vkx-box' }, h('p', { className: 'qc-vk-h vkx-h' }, 'Việc cần làm'), h('ul', { className: 'qc-vk-l' },
      h('li', { className: 'vk-card vka vkx vkx-none' }, h('button', { type: 'button', className: 'vka-b', 'data-pt-go': d.go }, h('span', { className: 'vka-tx' }, h('b', null, 'Tiếp tục soạn'), h('small', null, 'Không có thời hạn')))))) : null);
}
/* ---- 4. nút ghim "Tạo đơn liên quan" + bảng chọn C3/D3 dùng chung (p.snack: chưa có luồng – bấm báo đang phát triển; p.hl: nhóm làm nổi bật; p.open: mở sẵn) ---- */
function TaoBtn(p) {
  var o = React.useState(!!p.open), anchor = React.useRef(null), host = useHost(anchor), hlRef = React.useRef(null);
  React.useEffect(function () { if (!o[0] || !p.hl || !host) return; var t = setTimeout(function () { var e = hlRef.current, b = e && e.closest('.tp-dlg-body'); if (e && b) b.scrollTop = e.offsetTop - 8; }, 80); return function () { clearTimeout(t); }; }, [o[0], host]);
  return h(T.ActionBar, null, h('div', { className: 'tao-wrap tao-bar' }, h('span', { ref: anchor, hidden: true }),
    h(T.Button, Object.assign({ block: true, variant: 'tint', icon: 'plus' }, p.snack ? { 'data-pt-go': 'snack:' + p.snack } : { onClick: function () { o[1](true); } }), p.nhan || 'Tạo đơn liên quan đến vụ việc')),
    o[0] && host ? h(LvSheet, { host: host, title: p.tieuDe || 'Chọn loại đơn cần tạo', onClose: function () { o[1](false); } },
      h('div', { className: 'tc3 tc4' }, p.groups.map(function (g) { /* v603: PA A/A2/M1 */
        var hl = p.hl === g[0];
        return h('section', { key: g[0], ref: hl ? hlRef : undefined, className: hl ? 'tc3-hl' : null }, h('p', { className: 'tc-gh' }, g[0], hl ? h('span', { className: 'tc3-hl-t' }, ' · Nộp đơn đề nghị hoãn phiên tòa tại đây') : null), h('ul', { className: 'tc3-l' }, g[2].map(function (x) {
          return h('li', { key: x[0] }, h('button', { type: 'button', className: 'tc3-it' + (x[4] ? ' tc3-khoa' : ''), disabled: !!x[4], 'data-pt-go': x[4] ? undefined : x[1] }, TaoTile(x[2], g[1]), x[3] || x[4] ? h('span', { className: 'tc-tx' }, h('span', { className: 'tc-t' }, x[0]), x[3] ? h('small', { className: 'tc-gd' }, x[3]) : null, x[4] ? h('small', { className: 'tc-ly' }, x[4]) : null) /* v583 (1.27): nhãn giai đoạn, lý do khóa */ : h('span', { className: 'tc-t' }, x[0]), x[4] ? null : h(T.Icon, { name: 'chevronRight', className: 'tc4-cv' })));
        })));
      }))) : null);
}
function DonChiTiet(p) {
  p = p || {};
  /* v350 (QLD1-W13): lỗi tải chi tiết / không tìm thấy đơn (Thử lại + Quay lại); lỗi tải tab Danh sách đơn, Tài liệu, Văn bản */
  if (p.loi) return h(Phone, { cls: 'ph-hd' }, h(T.AppBar, { variant: 'plain', title: 'Chi tiết đơn', onBack: noop }), h(Body, { cls: 'ph-plain dt-body' },
    h('div', { className: 'q1-err' }, h(T.EmptyState, { variant: 'center', icon: 'alert', title: p.loi === 'ko' ? 'Không tìm thấy đơn này.' : 'Không tải được chi tiết đơn.', className: 'nv-err' }),
      /* v643 (G06-023, G06-024): bỏ nút Quay lại – quay về bằng ‹ trên thanh tiêu đề */
      p.loi === 'ko' ? null : h('div', { className: 'q1-err-b' }, h(T.Button, { size: 'sm', variant: 'secondary', icon: 'swap' }, 'Thử lại')))));
  var tabLoi = function (t) { return h(T.EmptyState, { variant: 'center', icon: 'alert', title: t, actionLabel: 'Thử lại', actionIcon: 'swap', onAction: noop, className: 'nv-err' }); };
  var chamVb = DT_VB.some(function (v, i) { return !IB_X[i].doc; }); /* v350 (QLD1-W10) */
  var yc = p.yc !== undefined ? p.yc : !p.viec && p.top === undefined ? 'con' : null; /* v350 (QLD1-W02): đơn đang có yêu cầu bổ sung */
  return h(DtScreen, { title: 'Chi tiết đơn', tabLabel: 'Nội dung chi tiết đơn', tabs: donTabs(chamVb), tab0: p.tab0, headCls: 'dt-head-don', /* v231: tên đơn 16px */
    foot: function (t) { return t === 'ds' && !p.tabLoi ? h(DtTaoDon, { lai: p.lai }) : null; }, /* v243 */
    meta: p.meta || h(F, null, h('span', { className: 'tp-num' }, 'TN-20261020-0012'), ' · Ngày tạo 20-10-2026'),
    name: p.name || 'Đơn khởi kiện – Tranh chấp hợp đồng vay tài sản',
    badges: p.badges || h(F, null, h(T.StatusBadge, { tone: 'info', icon: false }, 'Đã gửi đơn'), h(T.StatusBadge, { tone: 'warning', icon: false }, 'Yêu cầu bổ sung tài liệu')),
    /* v245 (04/11/2026): khối "Yêu cầu bổ sung tài liệu" rút gọn (chọn E1, bỏ viền màu trái) và đặt trước thanh tab; các biến thể truyền top riêng giữ nguyên chỗ cũ */
    /* v252: mọi biến thể đưa hành động gắn với đơn lên khối đầu màn (p.viec); p.top chỉ còn là nội dung đầu tab */
    pre: p.viec ? h(DtViec, p.viec) : p.top !== undefined ? null : h(DtViec, { t: 'Yêu cầu bổ sung tài liệu', han: 'Hạn 26-10-2026', con: 'còn 3 ngày', btn: { l: 'Bổ sung tài liệu', go: 'bs1' } }), /* v350 (QLD1-W01) */
    top: p.top !== undefined ? p.top : null,
    render: function (t, setT) {
      if (t === 'tt') return h(F, null,
        p.kq ? KqGiaiQuyet(p.kq) : null, p.kn ? h(KnVanBan, { het: p.kn === 'het' }) : null, p.vuAn ? VuAnKhoi() : null, /* v350 (QLD1-W06, W07, W08) */
        FCard('Các bên trong đơn', h(F, null,
          h(DtParty, { tat: 'NK', ten: 'Hoàng Dương', ban: true, vt: 'Người khởi kiện · Cá nhân', rows: [['Số CCCD', h('span', { className: 'tp-num' }, '001090012345')], ['Điện thoại', '0912345678'], ['Địa chỉ', 'Số 8 Phạm Hùng, Phường Từ Liêm, Thành phố Hà Nội']] }),
          h(DtParty, { tat: 'BK', ten: 'Trần Văn Bình', vt: 'Người bị kiện · Cá nhân', rows: [['Địa chỉ', 'Số 12 Trần Thái Tông, Phường Cầu Giấy, Thành phố Hà Nội']] }),
          /* v237: demo người bị kiện là tổ chức (Mã số thuế, người đại diện theo pháp luật) và người có quyền lợi, nghĩa vụ liên quan */
          h(DtParty, { tat: 'BK', ten: 'Công ty TNHH Thương mại An Phú', vt: 'Người bị kiện · Tổ chức', rows: [['Mã số thuế', h('span', { className: 'tp-num' }, '0105987654')], ['Điện thoại', '024 3766 8899'], ['Địa chỉ', 'Số 45 Nguyễn Chí Thanh, Phường Láng, Thành phố Hà Nội'], ['Người đại diện theo pháp luật', 'Nguyễn Văn Phúc · Giám đốc']] }),
          h(DtParty, { tat: 'LQ', ten: 'Lê Thị Hoa', vt: 'Người có quyền lợi, nghĩa vụ liên quan · Cá nhân', rows: [['Số CCCD', h('span', { className: 'tp-num' }, '001192034567')], ['Điện thoại', '0987654321'], ['Địa chỉ', 'Số 3 ngõ 15 Duy Tân, Phường Cầu Giấy, Thành phố Hà Nội']] })), true),
        FCard('Nội dung yêu cầu', h(DtNoiDung, { kieu: p.nd || 'nhap' }), true), /* v238 */
        FCard('Tòa án xử lý đơn', RvKV([['Tòa án xử lý đơn', COURT1], ['Thẩm phán phụ trách', '—'], ['Số thụ lý', '—'], ['Mã vụ án', '—']]), true),
        FCard('Thông tin đơn và hồ sơ pháp lý', RvKV([['Số tiếp nhận', h('span', { className: 'tp-num' }, 'TN-20261020-0012')], ['Lĩnh vực', 'Dân sự'], ['Hình thức nộp', 'Trực tuyến qua Cổng DVTP'], ['Ngày tạo', '20-10-2026'], ['Ngày gửi', '20-10-2026'], ['Tòa tiếp nhận', '—'], ['Tài liệu đính kèm', '3 tài liệu'], ['Vụ án liên quan', '—'], ['Loại đơn', 'Đơn khởi kiện']]), true),
        p.tamUng ? h(TamUngKhoi, { tre: p.tamUng === 'tre' }) : null); /* v350 (QLD1-W08) */
      if (t === 'ds') return p.tabLoi ? tabLoi('Không tải được danh sách đơn.') : FCard('Danh sách đơn trong vụ việc', h('ul', { className: 'qd-list dt-qc' }, DT_DONS.map(DtDonThe)), true); /* v241; v243: nút tạo đơn ghim ở thanh cuối màn (foot) */
      if (t === 'tl') return p.tabLoi ? tabLoi('Không tải được danh sách tài liệu.') : h(F, null, yc ? h(TlYeuCau, { het: yc === 'het', files: yc === 'files' }) : null,
        /* v244 (04/11/2026): bỏ chữ "Nộp ngày" ở tiêu đề (chỉ thứ + ngày), bỏ nút "Tải lên tài liệu bổ sung", thêm nút tải về bên phải nút xem */
        FCard('Thứ Ba, 20-10-2026', DtDocs([['Đơn khởi kiện', 'don-khoi-kien.pdf · PDF'], ['Hợp đồng vay tài sản', 'hop-dong-vay.pdf · Bản sao có chứng thực'], ['Giấy nhận tiền', 'giay-nhan-tien.jpg · Bản chính']], { tai: true, the: true }), true)); /* v249: mỗi tài liệu 1 thẻ */
      if (t === 'vb') return p.tabLoi ? tabLoi('Không tải được văn bản tống đạt.') : FCard('Văn bản tống đạt từ Tòa án', h('ul', { className: 'vb1' }, DT_VB.map(DtVbThe)), true); /* v246 */
      /* v247 (04/11/2026): bỏ tab Hòa giải đối thoại; tab Lịch sử bỏ tiêu đề khối và nút thu gọn/mở rộng, dòng thời gian theo ảnh mẫu (chấm đỏ, tên, ngày giờ, mã tống đạt · Tòa án, nhãn trạng thái) */
      /* v248 (04/11/2026): dòng thời gian kiểu G1 – ngày làm tiêu đề nhóm, giờ:phút đậm ở cột trái (giây nhỏ bên dưới), chấm nhỏ trên đường dọc (mốc mới nhất chấm đỏ, mốc cũ chấm rỗng xám), bên phải tên + mã · Tòa án + nhãn trạng thái (giữ màu cam/xanh) */
      var dsLs = []; lsNhom(DT_LS).forEach(function (g) { g.l.forEach(function (x) { dsLs.push([x, g.ngay]); }); }); /* v440: theo ảnh người dùng */
      return h('section', { className: 'tp-sec-card tp-sec-open ls-card' }, h('div', { className: 'tp-sec-body' }, h('ol', { className: 'g1' }, dsLs.map(function (o, i) {
        var x = o[0], tg = x[1].split(' ')[1];
        return h('li', { key: x[0] + x[1], className: 'g1-2' + (i === 0 ? ' g1-now' : '') }, h('time', { className: 'g1-t2 tp-num' }, h('b', null, tg), h('small', null, o[1])),
          h('span', { className: 'g1-dot', 'aria-hidden': 'true' }), h('div', { className: 'g1-c' }, h('b', null, x[0]),
            x[2] ? h('small', null, h('span', { className: 'tp-num' }, x[2]), ' · ' + COURT1) : null, x[3] ? h('span', { className: 'ls-pill ls-pill-' + x[4] }, x[3]) : null));
      }))));
    } });
}

/* ---------- Chi tiết vụ án (8 tab) ---------- */
var VA_TABS = [{ key: 'info', label: 'Thông tin chung' }, { key: 'don', label: 'Đơn trong vụ án' }, { key: 'stages', label: 'Các cấp xét xử' }, { key: 'judgments', label: 'Bản án, quyết định' }, { key: 'hearings', label: 'Lịch phiên tòa' }, { key: 'docs', label: 'Văn bản tống đạt' }, { key: 'evidence', label: 'Tài liệu, chứng cứ' }, { key: 'process', label: 'Lịch sử vụ án' }]; /* v637 câu 1 PA A: Bản án, quyết định ngay sau Các cấp xét xử */
/* 03/11/2026 (v149): nhận p.top (banner tạm đình chỉ / GĐT, TT) – xem s5.js */
/* v251 (04/11/2026): áp UI chi tiết đơn khởi kiện – tab không số, tên 16px, khối nhắc (p.top) trước tab, đơn dạng thẻ + nút ghim Tạo đơn liên quan (tab Đơn), văn bản kiểu Hộp thư, tài liệu dạng thẻ có xem + tải về, lịch sử nhóm theo ngày */
/* v539 (đối chiếu web, người dùng duyệt 21–22/11): đầu màn 4C.1 (ô viết tắt, mã + sao chép chỉ dấu tích, loại án, nhãn trạng thái + tình trạng, Tư cách của bạn, Xem bản án/quyết định đình chỉ → tab Bản án/Quyết định), màn đang tải / lỗi;
   tab Thông tin chung theo 2A.1 (nút chức năng dòng khung viền cuối khối Các bên đương sự, bỏ "Xem nghĩa vụ tài chính") và 2A.2 (khối việc + 2 dòng khung viền);
   các tab khác, khối nhắc (p.top), Tạo đơn liên quan giữ nguyên bản gốc – không áp 4C.2–4F.4 (người dùng: không sửa màn Chi tiết vụ án nữa) */
/* v583 (24-11-2026, phiên fork – ca F sheet 1 Vụ án): các tab theo web (1.18–1.42), banner gợi ý trước thanh tab (1.20), chấm "Có mục mới" ở tab Đơn / Văn bản tống đạt,
   tab Bản án/Quyết định chỉ hiện khi có văn bản (1.21), bảng Chọn loại đơn cần tạo có nhãn giai đoạn và loại bị khóa (1.27) */
function VuAnChiTiet(p) {
  p = p || {};
  var va = vaChon(p.ma), tb = React.useState(function () { var t = p.tab0 || window.__vaTabVe || 'info'; window.__vaTabVe = null; return t; }); /* demo TL R97 */
  if (p.tai) return h(Phone, { cls: 'ph-hd' }, h(T.AppBar, { variant: 'plain', title: 'Chi tiết vụ án', onBack: noop }), h(Body, { cls: 'ph-plain dt-body' },
    p.tai === 'loading' ? VaTai('Đang tải chi tiết vụ án…') : VaLoi('Không tải được chi tiết vụ án.', null)));
  var moTab = function (t) { tb[1](t); setTimeout(function () { var b = document.querySelector('.pt-phone .ph-body'), x = b && b.querySelector('.dt-tabs'); if (b && x) b.scrollTop += x.getBoundingClientRect().top - b.getBoundingClientRect().top; }, 30); };
  var cham = { don: !!p.ycdl, docs: p.docs !== 'empty' && !(p.tabTai && p.tab0 === 'docs') };
  var tabs = VA_TABS.filter(function (t) { return !(p.noJudg && t.key === 'judgments'); }).map(function (t) {
    return cham[t.key] ? { key: t.key, label: h(F, null, t.label, h('i', { className: 'va4-tdot', role: 'img', 'aria-label': 'Có mục mới' })) } : t;
  });
  var ban = vaThBan(vaTh(p, va)); /* v637 câu 4 PA B: banner một dòng trước thanh tab */
  var pre = ban || p.top || p.goiY ? h(F, null, ban, p.top || null, p.goiY ? vaGoiYs(p.goiY) : null) : null;
  return h(VaDt, { tab: tb[0], setTab: tb[1], tabs: tabs,
    head: h(VaHead, { va: va, vaiTro: p.vaiTro, banAn: p.banAn, onBanAn: function () { moTab('judgments'); } }),
    pre: pre, viec: vaViecCt(p, va), /* v1230 */
    foot: tb[0] === 'don' && vaTaoG(p).some(function (g) { return g[2].some(function (x) { return !x[4]; }); }) /* v1186: khóa hết thì ẩn nút */ ? h(TaoBtn, { groups: vaTaoG(p), hl: p.noiBat === 'hoan-phien' ? 'Đơn yêu cầu khác' : null, open: p.noiBat === 'hoan-phien' || !!p.taoMo }) : null,
    render: function (t) { return VaTab5(p, va, t); } });
}

/* ---------- Giao nộp tài liệu, chứng cứ: bước 3 Xem lại và ký số + kết quả (theo web) ---------- */
/* GN 03-12: 1.21 đang tạo / lỗi tạo biên bản; 1.24 quá 19 tài liệu; 1.25 giữ đã ký; 1.26 bỏ Ghi chú; 1.27 cần tích cam đoan; 1.31 đang gửi / lỗi gửi */
function EviKy(p) {
  p = p || {};
  var ky = React.useState(!!p.daKy || EVI.ky), sh = React.useState(false), cd = React.useState(!!p.cd0), anchor = React.useRef(null), host = useHost(anchor), da = ky[0];
  function daKy() { EVI.ky = true; ky[1](true); }
  var soTl = p.bb === 'qua' ? 20 : 2, du = da && cd[0] && !p.bb;
  var tlMau = [['Sao kê chuyển khoản', 'sao-ke-chuyen-khoan.pdf'], ['Tin nhắn trao đổi', 'tin-nhan.png']];
  for (var i = 3; i <= soTl; i++) tlMau.push(['[Tài liệu ' + i + ']', 'tai-lieu-' + i + '.pdf']); /* 1.24: liệt kê đủ 20 tài liệu */
  var tlDs = h('ol', { className: 'dt-num' }, tlMau.map(function (x, j) { return h('li', { key: j }, h('b', null, x[0]), h('small', null, x[1])); }));
  var kyRows = laTC() ? h(KyTcRows, { tep: ['bien-ban-giao-nhan.pdf', 'sao-ke-chuyen-khoan.pdf', 'tin-nhan.png'], onXong: daKy })
    : h('li', null, h('span', { className: 'ph-ky-no' }, '1'), h('div', null, h('b', null, 'Hoàng Dương'), h('small', null, 'Người giao nộp'), da ? h('small', { className: 'ph-ky-da' }, KY_LUC) : null),
      da ? h(T.StatusBadge, { tone: 'success', icon: 'badgeCheck' }, 'Đã ký') : h(T.Button, { size: 'sm', icon: 'pen', className: 'ph-ky-btn', onClick: function () { sh[1](true); } }, 'Ký số'));
  var bbBody = p.bb === 'tao' ? VaTai('Đang tạo biên bản…')
    : p.bb === 'loi' ? h('div', { className: 'gn-bb-loi' }, h('p', { className: 'kytc-loi', role: 'alert' }, h(T.Icon, { name: 'alert' }), 'Không tạo được biên bản.'), h(T.Button, { size: 'sm', variant: 'secondary', icon: 'swap' }, 'Thử lại'))
    : h(F, null, h('ul', { className: 'ph-ky' },
        h('li', null, h('div', null, h('b', null, 'Biên bản giao nhận tài liệu, chứng cứ')), IcoBtn('eye', 'Xem biên bản')), p.bb === 'qua' ? null : kyRows),
      p.bb === 'qua' ? h('p', { className: 'kytc-ban', role: 'status' }, h(T.Icon, { name: 'alert' }), h('span', null, 'Mỗi lần giao nộp chỉ ký số được tối đa 19 tài liệu — vui lòng bớt tài liệu ở bước trước.'))
        : da ? null : P('Cần ký số một lần cho biên bản và ' + soTl + ' tài liệu đính kèm trước khi giao nộp.', 'ph-muted dt-small'));
  var last = p.gui === 'dang' ? h(T.Button, { variant: 'primary', loading: true, disabled: true }, 'Đang gửi…')
    : Btn('Ký số và giao nộp', 'primary', du ? (p.gui === 'loi' ? { onClick: function () { if (window.__ptSnackLoi) window.__ptSnackLoi('Giao nộp tài liệu, chứng cứ thất bại.'); } } : { 'data-pt-go': 'replace:evidenceOk' })
      : { disabled: true, title: 'Cần có tài liệu, tích cam đoan và ký số đủ trước khi giao nộp' });
  return Wz({ title: 'Giao nộp tài liệu, chứng cứ', steps: EVI_STEPS, n: 2, quayLai: 'evidence1Chon', body: h(F, null, h('span', { ref: anchor, hidden: true }),
    FCard('Phiếu giao nộp', RvKV([['Hồ sơ, vụ án', h(F, null, h('span', { className: 'tp-num' }, 'DS-2026-0012'), ' · Tranh chấp hợp đồng vay tài sản')], ['Tòa án nhận', COURT1], ['Giai đoạn', 'Sơ thẩm'], ['Người giao nộp', 'Nguyên đơn'], ['Hình thức', (laTC() ? 'Ký số tổ chức' : 'Ký số cá nhân') + ' · nộp trực tuyến']]), true),
    FCard('Tài liệu giao nộp · ' + soTl, tlDs, true),
    FCard('Biên bản giao nhận', h(F, null, Lead('Hệ thống tự lập, cần ký số trước khi giao nộp.'), bbBody), true, da ? 'signed' : 'unsigned'),
    h('div', { className: 'ph-commit' }, h(T.Checkbox, { label: 'Tôi cam đoan tài liệu, chứng cứ giao nộp là trung thực, bản điện tử đúng với bản gốc và chịu trách nhiệm trước pháp luật về tính hợp pháp của tài liệu.', checked: cd[0], onChange: function (e) { cd[1](e.target.checked); } })),
    sh[0] && host ? ReactDOM.createPortal(h(KySheet, { tep: ['bien-ban-giao-nhan.pdf', 'sao-ke-chuyen-khoan.pdf', 'tin-nhan.png'], onClose: function () { sh[1](false); }, onKy: function () { sh[1](false); daKy(); } }), host) : null),
    last: last });
}
function Evidence3() { return h(EviKy); }
function EvidenceOk() {
  return h(Phone, { cls: 'ph-ok' },
    h(Body, { cls: 'ph-ok-b' },
      h('div', { className: 'ph-success' }, h('span', { className: 'ph-success-ico' }, h(T.Icon, { name: 'checkCircle' })), h('h2', null, 'Đã giao nộp 2 tài liệu'),
        P(h(F, null, 'Biên nhận điện tử số ', h('b', null, 'BN-2026-0105'), ' cho hồ sơ DS-2026-0012 đã gửi vào Hộp thư tống đạt. Thư ký Tòa án sẽ kiểm tra và xác nhận trong thời hạn [số ngày] ngày làm việc.'), 'ph-muted')),
      h('div', { className: 'ph-pd-warn dt-todo' }, h(T.Icon, { name: 'alert' }), h('div', null, h('p', null, h('b', null, 'Còn nghĩa vụ sao gửi cho đương sự khác')),
        h('p', { className: 'dt-todo-d' }, 'Theo Khoản 5 Điều 96 Bộ luật Tố tụng dân sự, người giao nộp tài liệu, chứng cứ phải sao gửi bản sao cho các đương sự khác. Nghĩa vụ chỉ hoàn tất khi đủ mọi đương sự phải nhận — Cổng theo dõi thủ tục người nhận.')))),
    h('div', { className: 'ph-col ph-ok-foot' }, Btn('Sao gửi cho đương sự khác', 'primary', { 'data-pt-go': 'sg1' }), Btn('Về chi tiết vụ án', 'secondary', { 'data-pt-go': 'reset:records,cases,caseDetail' }), Btn('Giao nộp tiếp', 'secondary', { 'data-pt-go': 'replace:evidence2', onClick: function () { EVI.ky = false; } })));
}
/* v238 (04/11/2026): khối "Nội dung yêu cầu" ở chi tiết đơn theo 2 cách nhập ở bước 4 Soạn đơn – nhap: Cách nhập + nội dung đã nhập (thu gọn ~5 dòng, Xem đầy đủ / Thu gọn) + bản in đơn hệ thống tạo (đã ký số); file: Cách nhập + thẻ tệp đơn có sẵn (tên tài liệu, tệp · dung lượng, loại tài liệu, Đã ký số, Xem / Tải về) + ghi chú */
var DT_ND = ['Ngày 05-01-2026, tôi cho ông Trần Văn Bình vay 500.000.000 đồng, có hợp đồng vay tài sản và giấy nhận tiền do ông Bình ký. Hạn trả nợ là ngày 05-07-2026, lãi suất 0,8%/tháng.', 'Đến hạn, ông Bình chỉ trả 100.000.000 đồng tiền gốc. Tôi đã nhiều lần yêu cầu nhưng ông Bình không trả phần còn lại và tiền lãi.', 'Yêu cầu Tòa án giải quyết:', '1. Buộc ông Trần Văn Bình trả 400.000.000 đồng tiền gốc còn nợ;', '2. Buộc ông Trần Văn Bình trả tiền lãi chậm trả tính từ ngày 06-07-2026 đến ngày xét xử sơ thẩm.'];
function DtNoiDung(p) {
  var mo = React.useState(false);
  if (p.kieu === 'file') return h('div', { className: 'nd-v' },
    /* v375: bỏ dòng "Cách nhập nội dung: Tải đơn có sẵn" */
    h('div', { className: 'nd-file nd-file-g' },
      h('div', { className: 'nd-file-tx' }, h('b', null, 'Đơn khởi kiện tự soạn'), h('small', null, 'don-khoi-kien-nguyen-minh-an.pdf · 1,2 MB')),
      h('div', { className: 'nd-file-b' }, IcoBtn('eye', 'Xem đơn'), IcoBtn('download', 'Tải về'))));
  return h('div', { className: 'nd-v' },
    /* v375: bỏ dòng "Cách nhập nội dung: Nhập thông tin" */
    h('div', { className: 'nd-text' + (mo[0] ? ' nd-open' : '') }, DT_ND.map(function (x, i) { return h('p', { key: i }, x); })),
    h('button', { type: 'button', className: 'vk-link nd-more', onClick: function () { mo[1](!mo[0]); } }, mo[0] ? 'Thu gọn' : 'Xem đầy đủ', h(T.Icon, { name: 'chevronDown', className: mo[0] ? 'nd-up' : undefined })),
    h('div', { className: 'nd-file nd-file-in' }, h('span', { className: 'nd-file-ic', 'aria-hidden': 'true' }, 'PDF'),
      h('div', { className: 'nd-file-tx' }, h('b', null, 'Bản in đơn khởi kiện'), h('small', null, 'Hệ thống tạo từ nội dung đã nhập · don-khoi-kien-TN-20261020-0012.pdf'), h(T.StatusBadge, { tone: 'success', icon: false }, 'Đã ký số')),
      h('div', { className: 'nd-file-b' }, IcoBtn('eye', 'Xem bản in đơn'))));
}
